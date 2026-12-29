import {Vector4} from 'three'
import {CrashEffects} from './fragments.js'
import {Ghost} from './ghost.js'
import {SteadyEye} from './fieldCamera.js'
import {LensBloom} from './lenses.js'
import {RoadsideProbe} from './world/probe.js'
import {Spray} from './weather.js'
import {detailSteps} from './graphics.js'
import {overlaps} from './rivalCar.js'
import {placeCar} from './photography.js'

const rank=['minimum','low','medium','high','ultra']
const atMost=(level,cap)=>rank[Math.min(rank.indexOf(level),rank.indexOf(cap))]
// The road is drawn twice per frame, so both halves give up what costs most:
// the post-processing, the puddle mirror and the farthest scenery.
export function splitDetail(detail,strain=0){
  const cap=strain?'low':'medium'
  return {...detail,effects:atMost(detail.effects,'medium'),plants:atMost(detail.plants,cap),
    distance:atMost(detail.distance,cap),reflections:atMost(detail.reflections,'low'),
    shadows:detail.shadows==='high'?'medium':detail.shadows}
}
// In CSS pixels from the bottom left corner, as WebGL counts. First driver
// first: on the left, or on top.
export function panes(width,height,stacked){
  const w=stacked?width:Math.floor(width/2),h=stacked?Math.floor(height/2):height
  return stacked?[{x:0,y:height-h,w,h},{x:0,y:0,w,h}]:[{x:0,y:0,w,h},{x:width-w,y:0,w,h}]
}

// What belongs to one driver and not to the stage.
const owned=['car','ext','cam','steady','chaseHeading','lastMode','lastShoulder','lastShot','wasFalling','frame','spray','crash','halos','probe','stageCar']
const take=from=>Object.fromEntries(owned.map(name=>[name,from[name]]))

// The second driver of a split screen. The first one uses the renderer as it
// is; for the other half, this lends the renderer another car and camera.
export class SplitView{
  constructor(view,stacked){
    this.view=view
    this.stacked=stacked
    this.strain=0
    this.pane={width:1,height:1}
  }
  async load(car){
    const exterior=await car.exterior(),{view}=this
    this.dispose()
    const cam=view.cam.clone()
    this.second={car,ext:exterior,cam,steady:new SteadyEye(),probe:new RoadsideProbe(),frame:0,chaseHeading:null}
  }
  // The half's shape decides the lens, not the window's.
  fit(width,height){
    this.panes=panes(width,height,this.stacked)
    const {w,h}=this.panes[0]
    if(this.second){
      this.second.cam.aspect=w/h
      this.second.cam.updateProjectionMatrix()
    }
    return w/h
  }
  // After the stage is ready and before its shaders are compiled.
  prepare(){
    const {view,second}=this,{scene,world,climate}=view
    if(this.world!==world){
      this.world=world
      this.paths=[world.paths,world.paths?.twin()]
      second.spray?.dispose();second.crash?.dispose();second.halos?.dispose()
      second.spray=new Spray(scene,climate,second.car.dynamics)
      second.crash=new CrashEffects(scene,world)
      second.halos=new LensBloom(scene,second.car)
      second.stageCar=second.car
    }
    second.cam.far=view.cam.far
    second.cam.layers.mask=view.cam.layers.mask
    second.ext.prepareStage?.()
    scene.add(second.ext.root)
    if(!this.ghosts){
      // Two cars in the same place: each driver sees the other one's outline.
      this.ghosts=[new Ghost(second.ext,second.car.dynamics),new Ghost(view.ext,view.car.dynamics)]
      for(const ghost of this.ghosts)scene.add(ghost.root)
    }
  }
  lend(work){
    const {view}=this,mine=take(view)
    Object.assign(view,this.second)
    try{work()}finally{
      Object.assign(this.second,take(view))
      Object.assign(view,mine)
    }
  }
  forEach(work){
    work(0)
    this.lend(()=>work(1))
  }
  // A new start, or a car put back on the road.
  reset(which=null){
    const {view}=this
    this.forEach(i=>{
      if(which!==null&&which!==i)return
      view.spray.clear()
      this.paths[i]?.clear()
      view.chaseHeading=null
      view.frame=0
    })
  }
  ease(realTime){
    const {view}=this
    if(!view.adapts)return view.scalePixels(1)
    const {budget}=view
    view.scalePixels(detailSteps[budget.observe(realTime,view.frameLimit,view.preset!=='auto')])
    if(view.preset==='auto'&&budget.short>2&&!this.strain){
      budget.short=0
      this.strain=1
      view.easeScenery()
    }
  }
  draw(lanes,dt,shake,realTime=0){
    const {view,second,pane}=this,{r,world}=view
    this.ease(realTime)
    const bodies=[view.ext.root,second.ext.root],halos=[view.halos,second.halos]
    const outs=[view.ext,second.ext].map(ext=>(ext.lampsOut??1)>.4)
    const viewport=r.getViewport(this.viewport??=new Vector4())
    r.setScissorTest(true)
    try{
      this.forEach(i=>{
        const {vehicle,mode,shot,result}=lanes[i],other=lanes[1-i],body=bodies[1-i],ghost=this.ghosts[i]
        const {x,y,w,h}=this.panes[i]
        r.setViewport(x,y,w,h);r.setScissor(x,y,w,h)
        pane.width=Math.round(w*r.getPixelRatio());pane.height=Math.round(h*r.getPixelRatio())
        world.follow(this.paths[i])
        world.fitLighting(view.car,view.ext.root)
        this.showOther(lanes[i],other.vehicle,body,ghost)
        this.ghosts[1-i].root.visible=false
        this.follower=!!i
        this.other={vehicle:other.vehicle,body,halos:halos[1-i],out:outs[1-i]}
        // A car that has finished stands still, and so does its spray.
        view.draw(vehicle,shot?2:mode,result?0:dt,shake,shot)
      })
    }finally{
      r.setScissorTest(false)
      r.setViewport(viewport)
      world.follow(this.paths[0])
    }
  }
  // The lamps of the other car shine towards whoever is looking.
  aside(camera){
    const {vehicle,body,halos,out}=this.other
    if(body.visible)halos.update(body,camera,this.view.climate.wetness,vehicle.view,2,vehicle.lights&&out)
    else halos.group.visible=false
  }
  showOther({vehicle,car,mode,shot},other,body,ghost){
    const lost=other.excursion||vehicle.excursion,back=vehicle.s-other.s
    // A car right behind would also hide the road from the trailing camera.
    const blocking=!shot&&mode===2&&back>0&&back<car.chase.distance+other.spec.halfLength+.8&&Math.abs(other.offset-vehicle.offset)<2.2
    const near=!lost&&(blocking||overlaps(vehicle,other,other.spec))
    placeCar(body,other)
    body.visible=!near&&Math.abs(other.s-vehicle.s)<900
    const {s,offset,yaw,steer,brake}=other,{roll,pitch,heave}=other.view
    ghost.update(vehicle,near?{s,offset,yaw,steer,brake,roll,pitch,heave}:null,true,!shot&&mode!==2)
    if(!ghost.root.visible)return
    placeCar(ghost.root,other)
    ghost.uniforms.fade.value=Math.min(.45,ghost.uniforms.fade.value)
  }
  dispose(){
    const {second,view}=this
    this.ghosts?.forEach(ghost=>ghost.dispose())
    this.ghosts=null
    if(this.world&&this.world===view.world){
      this.paths[1]?.dispose()
      view.world.fitLighting(view.car,view.ext.root)
    }
    this.world=null
    if(!second)return
    second.spray?.dispose();second.crash?.dispose();second.halos?.dispose();second.probe.dispose()
    second.ext.root.removeFromParent()
    // Pictures are shared with other cars. Shapes are not.
    second.ext.root.traverse(o=>{
      o.geometry?.dispose()
      for(const material of [o.material].flat())material?.dispose()
    })
    this.second=null
  }
}
