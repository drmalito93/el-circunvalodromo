import {clearAir,horizonRange} from './circunvalar/horizonte.js'
import {CarCache} from './carCache.js'
import {graphicsContext} from './boot.js'
import {DrivingMirrors} from './rearview.js'
import {GaragePanels} from './garagePanels.js'
import {GarageLamps} from './garageLamps.js'
import {lightWorkshop} from './workshopLight.js'
import {followFall,headroom,liftEye,SteadyEye} from './fieldCamera.js'
import {CrashEffects} from './fragments.js'
import {perch,shoulderView,insideMode} from './drivingViews.js'
import {windscreenBand} from './visibility.js'
import * as T from 'three'
import {lightingMap} from './lightingMap.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { spectatorLibrary } from './world/spectatorView.js'
import { createWorld } from './world/index.js'
import { loadRange } from './world/relief.js'
import { stoneLibrary } from './world/stone.js'
import { woodLibrary } from './world/forestry.js'
import { yardLibrary } from './world/yards.js'
import { crownLibrary } from './world/conifers.js'
import { Spray } from './weather.js'
import { Drizzle } from './rain.js'
import { LensBloom } from './lenses.js'
import { TitleScene } from './title.js'
import {AvenueCover} from './circunvalar/title.js'
import { Optics } from './optics.js'
import { clamp } from './stages.js'
import { localWeather,sunVector } from './climate.js'
import { Daylight,shadowWindow } from './daylight.js'
import { rearStudy,frameSubject,placeCar } from './photography.js'
import { Still } from './still.js'
import { RallyDirector } from './director.js'
import { TapeReader,ticksPerSecond } from './replay.js'
import { FrameBudget,worldScale } from './graphics.js'
import {detailFor,strained,pixelBudget,shadowSize} from './detail.js'
import {phone,pocket,standalone,largestPicture} from './phone.js'
import {own} from './variant.js'
import { Ghost,ghostLayer } from './ghost.js'
import { RivalCar } from './rivalCar.js'
import {FieldView} from './racing/fieldView.js'
import { TrafficView,trafficLibrary } from './trafficView.js'
import { SplitView,splitDetail } from './splitView.js'
import {headsetDetail,carryOn} from './vr.js'
import {RoadsideProbe,reflectionLayer} from './world/probe.js'

const V=T.Vector3
const lampsShine=body=>(body.lampsOut??1)>.4
const headTilt=new T.Quaternion(),headAngles=new T.Euler()
function lights(scene,garage=false){
  const sun=new T.DirectionalLight(garage?0xffefda:0xffe6be,garage?2.45:2.55)
  sun.position.set(-90,120,65)
  const l=garage?4:40
  Object.assign(sun.shadow.camera,{near:1,far:garage?16:300,left:-l,right:l,top:l,bottom:-l})
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.mapSize.setScalar(garage?1536:2048);sun.shadow.normalBias=garage?.0019:1.04*(2*l/sun.shadow.mapSize.x);sun.shadow.bias=garage?-.000004:-.000075
  sun.castShadow=true
  scene.add(sun,sun.target,new T.HemisphereLight(0xfffbef,0x8c8172,garage?1.03:1.55))
  return sun
}
const maps={bicaz:'/env/fields.hdr',dobrogea:'/env/steppe.hdr',balea:'/env/rainfront.hdr',santa:'/env/autumn.hdr',apuseni:'/env/fields.hdr',circunvalar:'/env/fields.hdr'}
const cache=new Map()
function lighting(id){
  if(!cache.has(id)){
    cache.set(id,lightingMap(maps[id]||maps.circunvalar).then(tex=>{
      tex.mapping=T.EquirectangularReflectionMapping
      return tex
    }))
  }
  return cache.get(id)
}
function studio(environment){
  const scene=new T.Scene()
  scene.environment=environment;scene.environmentIntensity=.72
  scene.background=new T.Color('#293039')
  scene.fog=new T.FogExp2(0x252a30,.026)
  const key=scene.userData.key=lights(scene,true);key.position.set(-3,6,-3)
  const rim=scene.userData.rim=new T.DirectionalLight(0xcfe8ff,3.8)
  rim.position.set(1,1,1.8);scene.add(rim)
  const lift=scene.userData.lift=new T.Group()
  scene.add(lift)
  const service=scene.userData.service=new T.DirectionalLight(0xfff2d9,1.16)
  service.position.set(1,-2,-3)
  service.visible=false
  scene.add(service)
  const concrete=new T.MeshStandardMaterial({color:0x32383b,metalness:.08,roughness:.71})
  const footprint=scene.userData.footprint=new T.Vector2()
  concrete.onBeforeCompile=shader=>{
    shader.uniforms.axles={value:footprint}
    shader.vertexShader='varying vec2 bay;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      bay=position.xy;
      #include <begin_vertex>
    `)
    shader.fragmentShader='varying vec2 bay;uniform vec2 axles;\n'+shader.fragmentShader
      .replace('#include <opaque_fragment>',`
      vec2 side=abs(bay);
      vec2 tyre=side-axles;
      vec2 patchDistance=max(abs(tyre)-vec2(.061,.079),0.);
      float contact=dot(patchDistance*vec2(23.,10.),patchDistance*vec2(23.,10.));
      vec2 skirt=max(side-vec2(.584,1.58),0.)*vec2(2.51,1.68);
      float dark=exp(-dot(skirt,skirt));
      float shade=exp(-dot(tyre,tyre)*15.9);
      float occlusion=(1.-.84*dark)*(1.-.85*shade)*(1.-.99*exp(-contact));
      outgoingLight*=occlusion;
      #include <opaque_fragment>
    `)
  }
  const floor=new T.Mesh(new T.PlaneGeometry(200,200),concrete)
  floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;lift.add(floor)
  for(const r of [2.78,2.82]){
    const ring=new T.Mesh(new T.RingGeometry(r,r+.011,140),new T.MeshBasicMaterial({color:0xc2cbca,transparent:true,opacity:.22}))
    ring.rotation.x=-Math.PI/2;ring.position.y=.003;lift.add(ring)
  }
  return scene
}

// A level orthographic camera sees the floor edge-on. Draw the contact
// gradient on the rear cyclorama without skewing the measured profile.
function backdrop(){
  const uniforms={halfSpan:{value:1.22},extent:{value:2.17}}
  const material=new T.ShaderMaterial({
    uniforms,depthWrite:false,toneMapped:false,
    vertexShader:`
      varying vec2 at;
      void main(){
        at=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 at;
      uniform float halfSpan,extent;
      void main(){
        float u=abs(at.x);
        float y=at.y;
        float floorLight=1.-smoothstep(.0,.38,y);
        float glow=exp(-.27*at.x*at.x-.74*(y-.74)*(y-.74));
        float contact=exp(-pow(abs(u-halfSpan)/.205,2.)-pow(abs(y)/.024,2.));
        float shade=exp(-pow(u/extent,4.)-pow(abs(y)/.064,2.));
        vec3 c=vec3(.018,.024,.033)+glow*vec3(.058,.071,.085)+floorLight*.036;
        gl_FragColor=vec4(c*(1.-.86*shade)*(1.-.96*contact),1.);
        #include <colorspace_fragment>
      }`
  })
  const mesh=new T.Mesh(new T.PlaneGeometry(80,40),material)
  mesh.visible=false
  mesh.renderOrder=-2
  return mesh
}

export class RallyRenderer {
  constructor(canvas,light=false){
    const context=graphicsContext(canvas,light||phone)
    const r=this.r=new T.WebGLRenderer({canvas,context,alpha:true})
    // Asking a program how it went makes the page wait for it.
    r.debug.checkShaderErrors=!standalone
    // A phone gets the simple cover and studio, and smaller pictures.
    this.light=light||pocket
    // The cover of the avenue is a single picture in relief, so phones get it too.
    this.plainCover=own?light:this.light
    if(pocket)r.capabilities.maxTextureSize=Math.min(r.capabilities.maxTextureSize,largestPicture())
    r.autoClear=false;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05
    r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
    this.cam=new T.PerspectiveCamera(63,1,.13,1500)
    this.cam.layers.enable(ghostLayer)
    this.steady=new SteadyEye()
    this.mirrors=new DrivingMirrors(r.extensions.has('EXT_color_buffer_float'),pocket?0:4)
    const pm=new T.PMREMGenerator(r), room=new RoomEnvironment()
    this.studio=studio(pm.fromScene(room,.032).texture)
    this.wall=backdrop()
    this.studio.add(this.wall)
    this.ready=light||pocket?Promise.resolve():lighting('santa').then(t=>{this.env=t})
    this.title=own?new AvenueCover():new TitleScene()
    pm.dispose();room.dispose()
    this.fleet=new CarCache(light||pocket?1:3)
    this.probe=new RoadsideProbe()
    this.budget=new FrameBudget()
    this.adaptive='auto';this.frameLimit=0;this.share=1
    this.strain=0
    this.orbit=0;this.orbitY=0;this.zoom=1;this.frame=0
    this.drag=null;this.lastInteraction=-10
    this.headlamps=false;this.garageClock=0;this.garageSteer=0;this.lampsMoving=0
    canvas.addEventListener('pointerdown',e=>{
      if(!this.garage)return
      if(this.fixed&&this.fixed!==4&&this.fixed<6)this.setAngle(0,true)
      this.drag=[e.clientX,e.clientY]; canvas.setPointerCapture(e.pointerId)
    })
    canvas.addEventListener('pointermove',e=>{
      if(!this.drag)return
      if(this.fixed>=6){
        const sign=this.fixed===7?-1:1
        this.orbit+=(e.clientX-this.drag[0])*.008*sign
        this.orbitY=clamp(this.orbitY+(e.clientY-this.drag[1])*.006,-.59,.48)
      }else if(this.fixed===4){
        this.orbit=clamp(this.orbit+(e.clientX-this.drag[0])*.002,-.5,.5)
        this.orbitY=clamp(this.orbitY+(e.clientY-this.drag[1])*.002,-.33,.32)
      }else{
        this.orbit+=(e.clientX-this.drag[0])*.009;this.orbitY=clamp(this.orbitY+(e.clientY-this.drag[1])*.007,-.23,.77)
      }
      this.drag=[e.clientX,e.clientY];this.lastInteraction=performance.now()/1000
    })
    canvas.addEventListener('lostpointercapture',()=>{this.drag=null})
    canvas.addEventListener('wheel',e=>{
      if(this.garage){e.preventDefault();this.zoom=clamp(this.zoom+e.deltaY*.00082,this.fixed>=6?.38:.74,1.37)}
    },{passive:false})
    this.resize()
  }
  resize(preset=this.preset||'high',frame=null){
    this.preset=preset
    this.budget.reset()
    this.share=1
    let detail=detailFor(preset,this.custom,this.strain)
    if(this.split)detail=splitDetail(detail)
    if(this.vr)detail=headsetDetail(detail,preset==='auto')
    this.base=detail
    const quality=detail.effects
    this.easeScenery()
    // The headset owns the size of its picture until it is taken off.
    if(this.vr){
      this.quality=quality
      this.r.shadowMap.enabled=detail.shadows!=='off'
      return this.fitShadow()
    }
    const width=frame?.width??innerWidth,height=frame?.height??innerHeight
    this.quality=quality
    this.aspect=this.split?this.split.fit(Math.max(1,width),Math.max(1,height)):Math.max(1,width)/Math.max(1,height)
    this.r.setPixelRatio(this.pixelRatio=frame?1:Math.min(window.devicePixelRatio,Math.sqrt(pixelBudget[detail.resolution]/(width*height)),detail.resolution==='ultra'?2:1.6))
    this.r.setSize(Math.max(1,width),Math.max(1,height),false)
    this.cam.aspect=this.aspect;this.cam.updateProjectionMatrix()
    this.title.dirty=true
    this.cockpit?.resize(this.aspect)
    this.r.shadowMap.enabled=detail.shadows!=='off'
    this.fitShadow()
  }
  // Under strain Auto thins out the scenery without touching any shader.
  easeScenery(){
    if(this.vr)this.detail=headsetDetail(this.base,this.preset==='auto',this.vr.strain,this.vr.cut)
    else if(this.split)this.detail=splitDetail(this.base,this.split.strain)
    else this.detail=strained(this.base,this.preset==='auto'?Math.min(2,this.strain):0)
  }
  scalePixels(share){
    if(share===this.share||this.vr)return
    this.share=share
    this.r.setPixelRatio(this.pixelRatio*share)
  }
  // Left alone, High and Ultra keep the resolution the player picked.
  get adapts(){
    return this.adaptive==='on'||this.adaptive!=='off'&&(this.preset==='auto'||this.quality!=='high')
  }
  // Without the effects pass the whole picture changes size, before anything
  // is drawn. Looking back keeps the size, and photos and films use it all.
  fitPixels(realTime,shot){
    if(this.vr||this.split||this.quality==='high')return
    if(!this.adapts||shot?.film)return this.scalePixels(1)
    const step=shot&&!shot.broadcast?this.budget.step:this.budget.observe(realTime,this.frameLimit,true)
    const w=innerWidth*this.pixelRatio,h=innerHeight*this.pixelRatio
    this.scalePixels(worldScale(step,Math.max(w,h),Math.min(w,h)))
  }
  fitShadow(){
    const {sun,base}=this,size=shadowSize[base.shadows]
    if(!sun||!size||sun.shadow.mapSize.x===size)return
    const {shadow}=sun,{camera}=shadow
    shadow.mapSize.setScalar(size)
    shadow.normalBias=1.04*(camera.right-camera.left)/size
    shadow.map?.dispose()
    shadow.map=null
    this.frame=0
  }
  async setCar(car){
    if(this.car===car)return
    const [pair]=await Promise.all([this.fleet.load(car),this.ready])
    const [exterior,cockpit]=pair
    this.ext?.root.removeFromParent()
    this.ghost?.dispose()
    this.ghost=null
    if(this.title.exterior===this.ext){
      this.title.exterior=null
      this.title.model=null
    }
    this.fleet.select(car,pair)
    this.ext=exterior;this.cockpit=cockpit;this.car=car
    this.cockpit.scene.environment=this.env
    this.cockpit.scene.environmentIntensity=.48
    this.cockpit.resize(this.aspect)
    this.cockpit.setMirror(this.mirrors.centre.target.texture,this.mirrors.door.target.texture,this.mirrors)
  }
  // The other car of a live race. Pass nothing to take it off the road.
  async setRival(car=null){
    if(this.rival?.car===car)return
    const turn=this.rivalTurn=(this.rivalTurn||0)+1
    this.rival?.dispose()
    this.rival=null
    if(!car)return
    const body=this.light?null:await car.exterior()
    if(turn!==this.rivalTurn)return
    this.rival=new RivalCar(car,body,body||this.ext)
    if(this.scene)this.rival.addTo(this.scene)
  }
  // The other cars of a race on a circuit, as {car}. Pass nothing to clear them.
  async setField(entries=null){
    const turn=this.fieldTurn=(this.fieldTurn||0)+1
    this.field?.dispose()
    this.field=null
    if(!entries)return
    const next=new FieldView(entries,{light:this.light||pocket,own:this.ext,ownCar:this.car})
    await next.load()
    if(turn!==this.fieldTurn)return next.dispose()
    this.field=next
    if(this.scene)this.scene.add(next.root)
  }
  // City traffic, for the events that have it. Call it before race().
  async setTraffic(on=false){
    this.cityLibrary=on?await trafficLibrary():null
    if(on)return
    this.city?.dispose()
    this.city=null
  }
  // Two drivers on one screen. Pass no car to go back to a single view.
  async setSplit(car=null,stacked=false){
    this.split?.dispose()
    this.split=null
    if(car){
      const split=new SplitView(this,stacked)
      await split.load(car)
      this.split=split
    }
    this.resize()
  }
  async cover(){
    if(this.plainCover){
      this.showroom()
      this.garage=false
      this.ext.setFinish?.()
      this.title.dirty=true
      return
    }
    this.garage=false
    if(!this.light&&this.r.extensions.has('EXT_color_buffer_float'))this.optics??=new Optics(this.r)
    await this.title.show(this.r,this.ext,this.car,this.env,this.optics,this.quality)
  }
  drawCover(dt){
    this.scalePixels(1)
    if(!this.plainCover)return this.title.draw(this.r,this.aspect,dt)
    // Same driveable car, without allocating a second world for the menu.
    if(!this.title.dirty&&!this.title.photo)return
    const cam=this.coverCam??=new T.PerspectiveCamera(26,1,.05,30)
    const a=this.aspect,wide=a>1.05
    const length=this.car.pickup?7.54:6.88
    cam.position.set(-5.09,1.52,-8.19)
    cam.lookAt(0,.68,0)
    cam.fov=2*T.MathUtils.radToDeg(Math.atan(Math.max(wide?length/a:5.54/a,3.98)/19.35))
    cam.setViewOffset(a,1,wide?-.178*a:-.015*a,wide?.032:-.11,a,1)
    this.studioFrame(cam)
    this.title.dirty=this.title.photo=false
  }
  still(){
    return new Still(!!this.optics&&this.quality==='high')
  }
  director(tape){
    return new RallyDirector(tape,this.world)
  }
  // Restore spray and contact marks from a brief run-up to the requested
  // instant. No rendered frames are needed to lay down the tyre tracks.
  preroll(tape,end){
    this.frame=0
    this.chaseHeading=null
    this.spray.clear()
    this.world.paths?.clear()
    const reader=new TapeReader(tape),car=new T.Object3D()
    const start=Math.max(end-ticksPerSecond*3,tape.start,tape.cuts.findLast(t=>t<=end)??0)
    const post=!!this.optics&&this.quality==='high'
    let last=start
    for(let i=start;i<=end;i=Math.min(end,i+(end-i>144?10:4))){
      const v=reader.atTick(i)
      this.world.paths?.update(v.s,v.view)
      if(i>end-156){
        placeCar(car,v)
        this.spray.update(car,v,0,(i-last)/ticksPerSecond,this.r.domElement,this.cam,this.sunVector,post,this.quality)
      }
      if(i===end)break
      last=i
    }
    this.spray.flecks.uniforms.drift.value.set(0,0,0)
  }
  prepareStudio(){
    if(this.light)return
    return this.workshopLight??=lightWorkshop(this.studio).catch(e=>{
      console.warn('Using the neutral inspection lights',e)
    })
  }
  showroom(keepAngle=false){
    this.garage=true
    if(!keepAngle||(this.fixed===8&&!this.car.estate&&!this.car.pickup)){
      this.panels=new GaragePanels()
      this.fixed=0;this.orbit=-.82;this.orbitY=.015;this.zoom=1;this.pan=0
    }
    if(!keepAngle)this.headlamps=false
    this.ext.setFinish?.(null,0,0,this.headlamps)
    this.lastInteraction=performance.now()/1000
    this.studio.add(this.ext.root)
    this.studio.userData.footprint.set(this.car.dynamics.track/2,this.car.dynamics.wheelbase/2)
    this.ext.root.visible=true;this.ext.root.position.set(0,-.002,0);this.ext.root.rotation.set(0,0,0)

    this.big=this.car.dynamics.halfLength>2.7?this.measure():null
    this.garageSteer=this.fixed?0:.12
    // Without a clock, retractable lamps go straight to where they belong.
    this.ext.update({...this.garagePose,rainClock:undefined})
    this.ext.update(this.garagePose)
    this.drawGarage(0)
  }
  // Buses and trucks do not fit in the frames of a car. Their size, with the
  // mirrors and the load, sets how far back and how high the garage looks.
  measure(){
    const box=new T.Box3(),part=new T.Box3()
    this.ext.root.updateWorldMatrix(true,true)
    this.ext.root.traverseVisible(m=>{
      // Glass is inside the body; beams of light and glows are not part of it.
      if(!m.isMesh||[m.material].flat().some(x=>x.transparent))return
      if(!m.geometry.boundingBox)m.geometry.computeBoundingBox()
      box.union(part.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld))
    })
    const {min,max}=box
    return {tall:max.y,length:max.z-min.z,width:2*Math.max(max.x,-min.x),middle:(min.z+max.z)/2,tail:max.z}
  }
  get garagePose(){
    return {...this.panels.pose,steer:this.garageSteer,lights:this.headlamps,rainClock:this.garageClock,occupied:false}
  }
  switchLamps(){
    // The car on show may have stood still for a while: bring its clock up to date.
    this.ext.update(this.garagePose)
    this.headlamps=!this.headlamps
    this.ext.setFinish?.(null,0,0,this.headlamps)
    this.ext.update(this.garagePose)
    this.lampsMoving=1
  }
  setAngle(angle,keep=false){
    this.fixed=angle
    this.panels.select(angle)
    this.pan=0
    if(!keep)this.orbit=[-.82,0,-Math.PI*.5,Math.PI,0,Math.PI-25.6979*Math.PI/180,2.52,Math.PI*.5,Math.PI+.248][angle]
    this.orbitY=keep?-.145:0
    this.zoom=1
    this.lastInteraction=performance.now()/1000
    this.garageSteer=0
    this.ext.update(this.garagePose)
    document.querySelectorAll('.angles button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.act==='angle:'+angle)))
  }
  studioFrame(cam){
    if(this.vr)return
    this.shineLamps(cam)
    this.r.clear()
    if(this.optics&&this.quality==='high')this.optics.drawInterior(this.r,this.studio,cam,true)
    else this.r.render(this.studio,cam)
  }
  // The glow of the lamps of the car on show, for whichever camera is on it.
  shineLamps(cam){
    const on=!!this.garage&&this.headlamps
    if(on&&this.lampShow?.car!==this.car.livery){
      this.lampShow?.dispose()
      this.lampShow=new GarageLamps(this.studio,this.car)
    }
    this.lampShow?.update(this.ext.root,cam,on&&lampsShine(this.ext),this.fixed!==7)
  }
  serviceView(state){
    const engine=this.fixed===6
    const cam=this.serviceCamera??=new T.PerspectiveCamera(42,1,.022,30)
    const a=this.orbit
    const pose=this.panels.pose,open=pose.open
    this.ext.update({...state,...pose,underside:!engine,lights:this.headlamps,rainClock:this.garageClock,occupied:false})
    cam.aspect=this.aspect
    const dpr=Math.max(1,1.36/this.aspect)
    const elev=engine?clamp(1.075+this.orbitY,.46,1.53):clamp(1.32+this.orbitY,.69,1.555)
    const bearing=a-Math.PI
    const {rearEngine,pickup}=this.car
    const distance=engine?((rearEngine?1.67:1.88)+.76*(1-open))*dpr*this.zoom:
      Math.max(this.big?this.big.width*1.7:3.82,(this.big?this.big.length*1.75:pickup?7.88:7.27)/this.aspect)*this.zoom
    const radius=distance*Math.cos(elev)
    const target=engine?new V(.029,pickup?.79:.711,(rearEngine?1.476:pickup?-1.587:-1.46)+this.pan):
      new V(.02,.261,(this.big?.middle??.052)+this.pan)
    cam.position.set(Math.sin(a)*radius,distance*Math.sin(elev)*(engine?1:-1),-Math.cos(a)*radius).add(target)
    cam.up.set(0,1,0)
    if(!engine)cam.up.set(Math.sin(bearing),0,-Math.cos(bearing))
    cam.lookAt(target)
    cam.setViewOffset(this.aspect*1000,1000,(engine?-27:this.aspect>1.3?-62:-38)*this.aspect,engine?6:9,this.aspect*1000,1000)
    cam.updateProjectionMatrix()
    this.studioFrame(cam)
  }
  cargoView(){
    const cam=this.cargoCamera??=new T.PerspectiveCamera(42,1,.022,30)
    const pose=this.panels.pose,open=pose.gate
    this.ext.update(this.garagePose)
    cam.aspect=this.aspect
    // At full framing keep the lid visible. As we get closer the target
    // follows the opening down to the load floor, clear of the controls.
    const detail=clamp((1-this.zoom)*1.95,0,1)*open
    const truck=this.car.pickup
    const a=this.orbit,elevation=truck?clamp(.61+.174*detail+this.orbitY,.08,1.344):clamp(.17+.084*detail+this.orbitY,-.12,.555)
    const distance=(truck?3.46+.085*open:3.69-.08*open)*Math.max(1,1.38/this.aspect)*this.zoom
    const radius=distance*Math.cos(elevation)
    const target=truck?new V(this.pan,.913-.146*detail,1.442+.067*open):
      new V(this.pan,.978+.114*open-.298*detail,1.726+.068*detail)
    cam.position.set(Math.sin(a)*radius,distance*Math.sin(elevation),-Math.cos(a)*radius).add(target)
    cam.lookAt(target)
    cam.updateProjectionMatrix()
    this.studioFrame(cam)
  }
  drawGarage(dt,state=null){
    if(this.vr)return
    this.scalePixels(1)
    this.garageClock+=dt
    this.lampsMoving=Math.max(0,this.lampsMoving-dt)
    // Lids, lamps and turning beacons need a new pose on every picture.
    const moving=this.panels.advance(dt,this.garageSound)||this.headlamps||this.lampsMoving>0
    const {key,rim,lift,photo,room,neutral}=this.studio.userData
    const engine=this.fixed===6,below=this.fixed===7
    this.studio.environmentIntensity=below?.36:engine?.42:.653
    key.position.set(...(below?[-2,-3.6,.6]:engine?[-1.8,4,1.3]:[-3,6,-3]))
    key.intensity=below?3.5:engine?2.36:2.45
    rim.intensity=below?.43:engine?1.35:3.64
    lift.visible=!below
    this.studio.userData.service.visible=this.fixed===7
    this.wall.visible=this.fixed>0&&this.fixed<4
    if(room){
      lift.visible=false
      room.visible=!below&&!this.wall.visible
      this.studio.environment=room.visible?photo:neutral
      if(room.visible){
        this.studio.environmentIntensity=engine?.93:1.04
        key.position.set(3.92,5.61,-2.36)
        key.intensity=engine?2.16:1.88
        rim.position.set(-3.3,1.66,1.7)
        rim.intensity=engine?1.52:1.07
      }else rim.position.set(1,1,1.8)
    }
    if(this.fixed===8){
      key.position.set(-2.12,1.79,4.3)
      key.intensity=1.58;rim.intensity=.61
      return this.cargoView()
    }
    if(this.fixed>=6)return this.serviceView(state)
    if(moving)this.ext.update(this.garagePose)
    if(this.fixed===5){
      const {big}=this,shot=this.bootView??=rearStudy()
      Object.assign(shot,rearStudy(),big&&{height:big.tall*.46,pan:big.tail-1.6,radius:big.tall*1.75,elevation:7,angle:30,roll:0})
      const cam=this.cam
      shot.place(cam,this.ext.root)
      const adapt=Math.min(1,this.aspect/.99)*(this.car.estate?.923:this.car.pickup?.845:this.car.rearEngine?1.04:1)
      cam.fov=2*Math.atan(Math.tan(cam.fov*Math.PI/360)*this.zoom/adapt)*180/Math.PI
      cam.aspect=this.aspect
      cam.updateProjectionMatrix()
      this.studioFrame(cam)
      return
    }
    if(this.fixed===4){
      const car=this.cockpit
      const c=this.inside??=new T.PerspectiveCamera(48,1,.022,6)
      // A cab with a wall behind the seats is seen from between them.
      c.position.set(...(this.car.cabView??[.244,.152,.55]))
      c.rotation.set(-.468+this.orbitY,this.orbit,0,'YXZ')
      c.fov=clamp(2*Math.atan(.696/this.aspect)*180/Math.PI,43.5,78)*this.zoom
      c.aspect=this.aspect;c.updateProjectionMatrix()
      car.scene.environment=this.env
      car.scene.environmentIntensity=.51
      car.scene.background=this.env
      car.scene.backgroundBlurriness=.026
      car.scene.backgroundIntensity=.64
      car.lightCabin?.(new V(-2,3,-2),2.13,new T.Color(0xfff9f2),1.58)
      car.update({steeringAngle:.274,shake:0,lights:this.headlamps,rainClock:this.garageClock})
      car.mirror.visible=false
      if(car.outside)car.outside.visible=false
      this.r.clear()
      if(this.optics&&this.quality==='high')this.optics.drawInterior(this.r,car.scene,c)
      else this.r.render(car.scene,c)
      car.mirror.visible=true
      if(car.outside)car.outside.visible=true
      car.scene.background=null
      return
    }
    if(this.fixed){
      const truck=this.car.pickup
      const {big}=this,side=this.fixed===2,middle=big&&side?big.middle:0,away=big?big.length/2+3:6
      const h=(big?Math.max(big.tall*1.32,(side?big.length*1.16:big.width*1.2)/this.aspect):
        Math.max(truck?2.54:2.35,(side?(truck?5.72:5.4):2.55)/this.aspect))*this.zoom
      const x=h*this.aspect*.5
      const c=this.ortho??=new T.OrthographicCamera()
      Object.assign(c,{left:-x,right:x,top:h*.5,bottom:-h*.5,near:.1,far:away*2+4})
      c.position.set(Math.sin(this.orbit)*away,big?big.tall*.48:truck?.768:.68,middle-Math.cos(this.orbit)*away)
      c.lookAt(0,c.position.y,middle);c.updateProjectionMatrix()
      this.wall.quaternion.copy(c.quaternion)
      this.wall.position.set(-Math.sin(this.orbit)*(away-2),.0,Math.cos(this.orbit)*(away-2))
      const {halfSpan,extent}=this.wall.material.uniforms
      halfSpan.value=(side?this.car.dynamics.wheelbase:this.car.dynamics.track)*.5
      extent.value=side?(big?big.length*.5:truck?2.413:this.car.rearEngine?2.022:2.16):1.02
      this.shineLamps(c)
      this.r.clear();this.r.render(this.studio,c)
      return
    }
    if(!this.drag&&performance.now()/1000-this.lastInteraction>4)this.orbit+=dt*.10
    const a=this.orbit,theta=.19+this.orbitY
    const {big}=this,middle=big?.middle??0
    const cam=this.cam, d=(big?5.1+big.length*.85:this.car.pickup?8.405:this.car.rearEngine?7.41:7.8)*Math.max(1,1.53/this.aspect)*this.zoom
    cam.position.set(Math.sin(a)*d*Math.cos(theta),.84+Math.sin(theta)*d,middle-Math.cos(a)*d*Math.cos(theta))
    cam.fov=30;cam.lookAt(0,big?big.tall*.42:this.car.pickup?.632:.55,middle);cam.updateProjectionMatrix()
    this.studioFrame(cam)
  }
  async race(track,climate=localWeather(track),step=()=>{}){
    step('files')
    if(pocket)this.title.rest?.()
    this.garage=false;this.chaseHeading=null;this.frame=0
    this.budget.reset()
    // Auto may settle for a lower preset between two stages.
    if(this.preset==='auto'&&this.strain>2)this.resize()
    const {textures}=this.base
    if(this.track!==track||this.climate!==climate||this.textures!==textures){
      this.textures=textures
      this.climate=climate
      this.world?.dispose?.()
      this.city?.dispose()
      this.city=null
      this.sun?.shadow.dispose()
      this.crash?.dispose()
      this.spray?.dispose();this.drizzle?.dispose();this.halos?.dispose()
      const scene=this.scene=new T.Scene()
      const forest=track.id==='santa'
      scene.fog=new T.FogExp2(climate.fog,climate.density)
      scene.background=scene.fog.color
      const [lightMap,elevation,stones,wood,trees,yards,faces]=await Promise.all([
        this.light?this.studio.environment:lighting(track.id),loadRange(track),stoneLibrary(),forest?woodLibrary():null,
        crownLibrary(),track.id==='apuseni'?yardLibrary():null,track.layby?null:spectatorLibrary()
      ])
      step('world')
      if(pocket)await new Promise(resolve=>setTimeout(resolve))
      scene.environment=lightMap
      // Past the hills lies the rest of Bogotá, where a stage has it.
      const horizon=elevation?.horizon
      scene.fog.density=clearAir(climate,horizon)
      this.cam.far=horizon?horizonRange:elevation?4600:1500
      this.mirrorFar=horizon?horizonRange:elevation?4600:380
      scene.environmentIntensity=climate.environment
      this.cockpit.scene.environment=scene.environment
      this.cockpit.scene.environmentIntensity=.24
      this.sun=lights(scene)
      this.fitShadow()
      this.sun.intensity=climate.sun
      this.sun.color.set(climate.sunColor)
      this.sunVector=new V(...sunVector(track))
      const bounce=scene.children.find(o=>o.isHemisphereLight)
      bounce.layers.enable(reflectionLayer)
      this.sun.layers.enable(reflectionLayer)
      bounce.color.set(climate.sky)
      bounce.groundColor.set(climate.ground)
      bounce.intensity=climate.bounce
      if(this.r.extensions.has('EXT_color_buffer_float'))this.optics??=new Optics(this.r)
      this.illumination=new Daylight(track,climate,scene,this.sun,bounce)
      this.world=createWorld(scene,track,this.illumination.live,{survey:elevation,stones,wood,trees,yards,faces,textures,weld:standalone});this.track=track
      this.aimSun=shadowWindow(this.sun,this.sunVector,this.world.shadowCentre)
      this.roadAhead=new V()
      // Image decoding finishes before the timed countdown begins.
      step('pictures')
      await this.world.ready
      this.world.prepare(this.r)
      this.spray=new Spray(scene,climate,this.car.dynamics)
      this.crash=new CrashEffects(scene,this.world)
      this.halos=null
      this.drizzle=climate.rain?new Drizzle(scene,climate,false,track):null
    }
    if(!this.halos||this.stageCar!==this.car){
      this.halos?.dispose()
      this.stageCar=this.car
      this.world.fitLighting(this.car,this.ext.root)
      this.halos=new LensBloom(this.scene,this.car)
    }
    this.cockpit.scene.environment=this.scene.environment
    this.cockpit.scene.environmentIntensity=.24
    this.ext.prepareStage?.()
    this.spray.clear()
    this.scene.add(this.ext.root)
    if(this.ghost){
      this.ghost.root.visible=false
      this.scene.add(this.ghost.root)
    }
    this.rival?.addTo(this.scene)
    if(this.field)this.scene.add(this.field.root)
    if(this.cityLibrary){
      this.city??=new TrafficView(this.cityLibrary,this.world,climate,64,!pocket)
      this.scene.add(this.city.root)
    }
    this.split?.prepare()
    const drawn=[this.scene.uuid,this.ext.root.uuid,this.quality,this.rival?.ghost.root.uuid,this.city?.root.uuid,this.field?.root.uuid,this.split?.second.ext.root.uuid].join()
    if(own&&this.warmed!==drawn){
      this.warmed=drawn
      step('shaders')
      await this.warm()
    }
  }
  // Shaders, pictures and shapes reach the graphics card the first time they
  // are drawn. Without this, each new corner of a stage costs a pause.
  async warm(){
    const {r,scene,cam}=this,indoor=this.cockpit.scene
    const post=!!this.optics&&this.quality==='high'
    const target=this.vr?.twins?.practice??(post?this.optics.sceneBuffer:null),old=r.getRenderTarget()
    // The programs depend on the kind of target, not on its size.
    r.setRenderTarget(target)
    const compiled=[r.compileAsync(scene,cam),r.compileAsync(indoor,this.cockpit.camera)]
    r.setRenderTarget(old)
    await Promise.all(compiled)
    // A phone has little memory to spare, so its shapes load as they come.
    if(phone||scene!==this.scene)return
    const hidden=[],loose=[]
    for(const root of [scene,indoor])root.traverse(o=>{
      if(!o.visible){hidden.push(o);o.visible=true}
      if(o.frustumCulled&&(o.isMesh||o.isPoints||o.isLine)){loose.push(o);o.frustumCulled=false}
    })
    const clip=new T.Vector4()
    r.getScissor(clip)
    const cut=r.getScissorTest()
    try{
      if(!target){r.setScissor(0,0,1,1);r.setScissorTest(true)}
      r.setRenderTarget(target)
      r.render(scene,cam)
      r.render(indoor,this.cockpit.camera)
    }finally{
      r.setRenderTarget(old)
      r.setScissor(clip);r.setScissorTest(cut)
      for(const o of hidden)o.visible=false
      for(const o of loose)o.frustumCulled=true
    }
  }
  draw(vehicle,requested,dt,shake=1,shot=null,realTime=dt,pace=null,{duel=false,rival=null}={}){
    const {vr}=this
    // Between two of its frames there is nowhere to draw for a headset.
    if(vr&&!vr.live)return
    this.fitPixels(realTime,shot)
    const falling=!!vehicle.excursion
    // Our version stays in the chosen view when the car leaves the road.
    if(falling&&(shot?shot.broadcast:!own)){requested=2;shot=null}
    const shoulder=requested===shoulderView,mode=insideMode(requested)
    const cut=shoulder!==this.lastShoulder||!own&&this.wasFalling!==falling
    this.wasFalling=falling
    const {track,yaw}=vehicle,s=track.circuit?track.at(vehicle.s):vehicle.s,{cam:c,r,split}=this,canvas=vr?.pane??split?.pane??r.domElement
    const car=this.ext.root,root=car.position
    let p=placeCar(car,vehicle),drift=0
    if(vr){
      const {x,y,z}=root
      drift=carryOn(car,vehicle,vr.ahead)
      p={...p,x:p.x+root.x-x,y:p.y+root.y-y,z:p.z+root.z-z}
    }
    if(pace&&!this.ghost&&this.ext.silhouette){
      this.ghost=new Ghost(this.ext,this.car.dynamics)
      this.scene.add(this.ghost.root)
    }
    this.ghost?.update(vehicle,!duel&&(falling||vehicle.field)?null:pace,duel,mode!==2)
    this.rival?.update(vehicle,rival,dt,this.climate.wetness,mode!==2)
    const heading=p.heading+yaw+drift
    const slope=car.rotation.x,roll=car.rotation.z
    const view=vehicle.view
    view.lapStart=vehicle.s-s
    const lamps=vehicle.lights??true
    const vel=clamp(vehicle.speed/130,0,1)
    const glance=clamp(vehicle.rate*.063+.108*Math.atan2(vehicle.v,Math.max(3,Math.abs(vehicle.u))),-.106,.106)*shake
    const rumble=vehicle.impact*Math.sin(vehicle.elapsed*76)*.067+
      (vehicle.scrape||0)*Math.sin(vehicle.elapsed*123)*.006
    const jounce=vehicle.shake*.061+vehicle.bump*Math.sin(vehicle.elapsed*78)*.012
    const vibration=(rumble+vehicle.heave*1.16+jounce)*shake
    car.visible=mode!==0

    this.roadAhead.set(root.x+Math.sin(heading)*13,root.y,root.z-Math.cos(heading)*13)
    const refresh=this.aimSun(this.roadAhead,!this.frame)
    if(this.chaseHeading==null||this.lastMode!==2||this.lastShot)this.chaseHeading=heading
    if(mode===2&&shot)shot.place(c,car,vehicle,this.world,shake)
    else if(falling)followFall(c,vehicle,this.world)
    else if(mode===2){
      // The trailing camera follows a blend of the body and the direction
      // of travel. A slide reveals the outside flank, without a sudden spin.
      const slip=Math.atan2(vehicle.v,Math.max(3,Math.abs(vehicle.u)))
      // After a crash the last crawl has no direction worth following.
      const travel=own?Math.min(1,Math.hypot(vehicle.u,vehicle.v)/6):1
      const follow=heading+.59*slip*travel
      this.chaseHeading+=Math.atan2(Math.sin(follow-this.chaseHeading),Math.cos(follow-this.chaseHeading))*(1-Math.exp(-4.86*dt))
      const theta=this.chaseHeading,d=this.car.chase.distance+vel*.3
      const back=track.sample(s-d)
      const x=p.x-Math.sin(theta)*d,z=p.z+Math.cos(theta)*d
      const left=Math.cos(back.heading),across=Math.sin(back.heading)
      const lateral=(x-back.x)*left+(z-back.z)*across,limit=track.width*.5+.26
      const correction=vehicle.field?0:clamp(lateral,-limit,limit)-lateral
      const camber=(lateral+correction)*back.bank
      const height=headroom(x,back.y,z,this.car.chase.height+vel*.18)
      c.position.set(x+left*correction,back.y+camber+height+vibration*.58,z+across*correction)
      if(vehicle.field){
        c.position.y=p.y+height+vibration*.58
        const open=c.position.y
        liftEye(c.position,new V(p.x,p.y+.83,p.z),this.world,.65)
        if(own)c.position.y=open+this.steady.raise(c.position.y-open,dt)
      }
      const lead=clamp(heading-theta,-.42,.42)*.54
      const target=theta+lead
      const leadY=vehicle.field?clamp(vehicle.field.grade*2.35,-.73,.45):p.slope*3.4
      c.lookAt(p.x+Math.sin(target)*3.4,p.y+(this.car.chase.aim??1.13)+leadY+vel*.11,p.z-Math.cos(target)*3.4)
      c.rotateZ((roll*.23-view.roll*.24+rumble*.074)*shake)
      c.fov=45+vel*6
    }else{
      const hood=mode===1
      const {origin,rail:mount}=perch(vehicle.spec.loads?.key)
      const local=hood?new V(...this.car.hood.eye):new V(...origin)
      if(!hood){
        if(shoulder)local.set(local.x+mount.x,local.y+mount.y,local.z+mount.z)
        else local.x+=.02
      }
      c.position.copy(local.applyQuaternion(car.quaternion).add(root))
      c.position.y+=vibration
      const look=hood?this.car.hood.tilt:shoulder?mount.pitch:.048
      c.rotation.set(slope-look+view.pitch*(hood||shoulder?.88:.51)*shake+vibration*.28,
        -heading-(hood?0:shoulder?mount.yaw:glance)+jounce*.087*vehicle.bumpSide*shake,
        roll-view.roll*(hood||shoulder?.91:.64)*shake,'YXZ')
      if(falling)c.quaternion.copy(car.quaternion).multiply(headTilt.setFromEuler(headAngles.set(-look,hood||!shoulder?0:-mount.yaw,0)))
      c.fov=shoulder?mount.fov:(hood?62:58)+vel*3
    }
    // Narrow desktop panes still need enough horizontal field to see both
    // edges of the car. Avoid a change to the physics or cockpit near plane.
    if(!shot&&c.aspect<1.05) c.fov+=Math.min(26,38*(1.05-c.aspect))
    this.field?.update(vehicle,dt,this.climate,mode)
    this.city?.update(vehicle.traffic,c,view.rainClock)
    if(own){
      if(shot)this.steady.forget()
      else this.steady.follow(c,root,falling?'falling':vehicle.field?'verge':'road',requested,dt)
    }
    c.updateProjectionMatrix()
    const film=shot?.film
    if(film)shot.expose(c,car,vehicle,view,r.domElement)
    else if(shot)frameSubject(c,shot)
    const daylight=this.illumination.sample(s,view.rainClock)
    view.rearCabin=!!shot?.rearCabin
    const {reflections}=this.detail??={reflections:this.quality}
    // The stage moves on once per picture, with the first of the two halves.
    // Retractable lamps light the road once they are out.
    const shine=lamps&&lampsShine(this.ext)
    this.world.update(s,split?.follower?0:dt,c,this.detail,car,view,mode,shine)
    let reflection=null
    // Six more pictures in one frame would be felt as a stop in a headset
    // that draws on its own, so there they are taken once per stage.
    if((car.visible||shoulder&&this.quality!=='low')&&this.probe)
      reflection=vr&&standalone&&this.frame?this.probe.target.texture:
        this.probe.capture(r,this.scene,this.world,root,reflections,!this.frame||cut||mode!==this.lastMode)
    const alone=!!vr&&standalone,blank=alone&&!vr.mirrors
    const rearPass=mode||blank?0:this.mirrors.pass(this.frame,alone?'visor':reflections,cut||this.lastMode!==mode)
    if(blank&&!mode&&!(this.frame&&this.blank))this.mirrors.blank(r,this.scene.fog.color.clone().multiplyScalar(.3))
    this.blank=blank
    if((car.visible||rearPass)&&this.probe){
      const soil=.21+.86*view.film.rear
      this.ext.setFinish?.(reflection,this.climate.wetness,soil,lamps,view.cover)
    }
    this.ext.update(view,!!rearPass)
    this.crash?.update(vehicle,car,film?shot.ray.time:0)
    this.drizzle?.update(c,dt,this.quality,r,car,vehicle,shine,film?shot.ray:null,shot?.broadcast,this.world.lamps)
    if(split||vr)this.drizzle?.uniforms.screen.value.set(canvas.width,canvas.height)
    this.halos?.update(car,c,this.climate.wetness,view,mode,lamps&&lampsShine(this.ext))
    split?.aside(c)
    const post=!!this.optics&&this.quality==='high'
    this.spray?.update(car,vehicle,mode,dt,canvas,c,this.sunVector,post,this.quality)
    if(this.spray){
      const mist=this.spray.flecks
      mist.uniforms.shutter.value=film ? .0025 : .0128
      if(film)mist.uniforms.seconds.value+=shot.ray.time
    }
    // Leaving the headset's picture half drawn and coming back costs it dearly.
    if(rearPass&&alone)this.mirrors.capture(r,this.scene,this.world,this.ext,rearPass,Math.min(160,this.mirrorFar))
    const waterTier=this.adapts&&!film?this.budget.step:0
    if(!falling&&Math.abs(vehicle.offset)<track.width*.5+4)this.world.reflect(r,c,s,reflections,car,waterTier,mode===2)
    // The cockpit pass hides the car. Reuse its stable scenery shadow map
    // until the light frustum moves. Chase mode needs a new car shadow each frame.
    r.shadowMap.autoUpdate=refresh||mode!==0||this.lastMode!==mode
    if(post){
      if(cut||mode!==this.lastMode)this.budget.restart()
      const level=this.adapts&&(!shot||shot.broadcast)?this.budget.observe(realTime,this.frameLimit):0
      if(this.preset==='auto'&&this.budget.short>2&&this.strain<3){
        this.budget.short=0
        this.strain++
        this.easeScenery()
        this.onStrain?.(this.strain)
      }
      const band=!mode&&this.cropCabin!==false&&!vehicle.spec.fullScreen&&vehicle.spec.loads?.key!=='renault4'?windscreenBand(shoulder,this.aspect,glance):null
      this.optics.draw(r,this.scene,c,this.sun,daylight,{
        vehicle,mode,focus:shot?.focus||0,aperture:shot?.aperture,car:mode?car:null,dt,blur:this.blur,band,level,
        reset:!!film||!this.frame||cut||shot!==this.lastShot,film
      })
      this.spray.draw(r,c,this.optics.frames.before.texture)
      if(film)film.add(r,c)
    }
    else if(vr)vr.road(mode,shoulder,c.layers.mask)
    else { r.clear();r.render(this.scene,c) }
    r.shadowMap.autoUpdate=true
    if(!mode){
      // Draw the two small views after the road has updated the sun's
      // shadow map. This also covers a single paused frame after seeking.
      if(rearPass&&!alone)this.mirrors.capture(r,this.scene,this.world,this.ext,rearPass,this.mirrorFar,true)
      if(this.cockpit.lightCabin){
        const forest=track.id==='santa',climate=daylight
        const light=this.sunVector.clone().applyQuaternion(car.quaternion.clone().invert())
        const roof=view.cover||0
        this.cockpit.lightCabin(light,climate.sun*.89*(1-.88*roof),this.sun.color,climate.bounce*(forest?.87:1.04)*(1-.69*roof),
          {car,climate,reflection,shadow:r.shadowMap.enabled?this.sun.shadow:null})
        this.cockpit.scene.environmentRotation.y=heading
      }
      this.cockpit.update({...view,track,s,shoulder,occupied:shoulder||this.hands!==false,
        aspect:vr?16/9:this.aspect,shake,lateral:vehicle.ay,forward:vehicle.ax,shakeSpeed:vehicle.shake,look:glance,
        background:this.quality==='high'?this.optics?.frames.before:null})
      if(vr)vr.cabin()
      else if(this.optics&&this.quality==='high')this.optics.drawInterior(r,this.cockpit.scene,this.cockpit.camera)
      else{r.clearDepth();r.render(this.cockpit.scene,this.cockpit.camera)}
    }
    this.lastShoulder=shoulder;this.lastMode=mode;this.lastShot=shot;this.frame++
  }
}
