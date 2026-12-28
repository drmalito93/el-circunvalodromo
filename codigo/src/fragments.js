import {fragments} from './fragmentMesh.js'
import {coolingPack} from './cars/cooling.js'
import {RiverSpray} from './riverSpray.js'
import {radiatorPlume} from './damage.js'
import * as T from 'three'
import {random} from './noise.js'
import {clamp} from './stages.js'
import {placeCar} from './photography.js'
import {mistField} from './weather.js'

const V=T.Vector3,g=9.81
const zinc=[0x817773,0xd1c7b6,0x35312d,0x5d5d59]
const chips=[0x4c3a2a,0x92745b,0x544736,0x322c25]
const straw=[0xffd77e,0xffe986,0xbc8947,0x956027]
const reflectors=[0xd4c9ad,0xe9e3da,0xb3160c,0x383731]
const pine=[0xffd49a,0x947352,0xb89062,0x795335]
const clear=[0xf1fffa,0xb9dbdb,0xd2d0c3,0x80a1a5]
const garnet=[0x610601,0xd72806,0x9f1004,0xff8821]
const signed=rand=>rand()*2-1

// A deterministic piecewise ballistic path is cheap to rewind in the
// director. Only sample ground while building the path, never per frame.
function arc(origin,velocity,life,ground,bounce){
  const flights=[]
  let start=0,p=origin.clone(),u=velocity.clone()
  for(let n=0;n<4;n++){
    const flight={start,p:p.clone(),u:u.clone()}
    flights.push(flight)
    let t=.004
    while(start+t<life){
      const x=p.x+u.x*t,z=p.z+u.z*t
      const floor=ground(x,z)+.01
      const h=p.y+(u.y-g*.5*t)*t
      if(h<=floor&&u.y<g*t){
        t=Math.max(.001,t-(h-floor)/(u.y-g*t))
        p.addScaledVector(u,t)
        p.y=ground(p.x,p.z)+.01
        start+=t
        u.y=(g*t-u.y)*bounce
        u.x*=.54;u.z*=.54
        break
      }
      t+=clamp((h-floor)*.064,.023,.14)
    }
    if(start===flight.start)break
    if(n===3||u.y<.34){
      flights.push({start,p:p.clone(),u:new V(),rest:true})
      break
    }
  }
  return flights
}
export function eventFrame(event,track){
  const frame=new T.Object3D()
  placeCar(frame,event,track)
  const origin=new V(event.x,event.y,event.z).applyQuaternion(frame.quaternion).add(frame.position)
  const change=new V(event.nx,event.ny,event.nz).applyQuaternion(frame.quaternion)
  const v=new V(event.v||0,0,-event.u).applyQuaternion(frame.quaternion)
  if(event.point){
    origin.copy(event.point)
    if(event.point.normal)change.copy(event.point.normal)
    if(event.point.velocity)v.copy(event.point.velocity)
  }
  return {origin,change,v,frame}
}
export function splinters(event,track,terrain){
  const {origin,change,v}=eventFrame(event,track)
  const road=track.sample(event.s),dx=Math.sin(road.heading),dz=-Math.cos(road.heading)
  const floor=(x,z)=>{
    const ex=x-road.x,ez=z-road.z
    const cross=ez*dx-ex*dz
    if(terrain&&(event.point?.outside||Math.abs(cross)>track.width*.5+.63))return terrain(x,z)
    return road.y+road.slope*(ex*dx+ez*dz)+road.bank*cross
  }
  const rand=random(13141*event.id+Math.round(event.at*120))
  const bale=event.material==='bale',post=event.material==='post'
  const wood=event.material==='wood'||event.material==='tree'||event.material==='timber'||bale
  const metal=event.material==='steel'||event.material==='sign'
  const glass=event.glass
  const pieces=[]
  const amount=Math.max(0,Math.floor(event.stress*30+(event.breakaway?(post?6:bale?52:34):0)+(glass?25:0)+event.delta))
  for(let i=0;i<Math.min(amount,95);i++){
    const optic=glass&&i<25
    const spark=!optic&&metal&&rand()<.52
    const pick=optic?(event.z<0?clear:garnet):metal?zinc:bale?straw:post?reflectors:wood?pine:chips
    const chip=new T.Color(pick[Math.floor(rand()*pick.length)])
    const size=.007+(spark?.006:optic?.027:wood?.097:.043)*rand()**2
    const radius=new V(size*(wood?1.95:1),size*(.15+rand()*.32),size*(.34+rand()*.47))
    if(optic)radius.set(size,.0008+size*.034,size*.64)
    else if(bale)radius.set(size*1.52,.0016,.0023)
    else if(wood)radius.set(size*1.61,size*.12,size*.225)
    else if(metal)radius.y*=.41
    else radius.multiplyScalar(.72)
    const p=origin.clone().add(new V(signed(rand)*.15,signed(rand)*.115,signed(rand)*.19))
    const vel=v.clone().multiplyScalar(rand()*.54)
    const throwSpeed=Math.min(9,1+.54*event.delta+(event.breakaway?.15*event.closing:0))
    vel.addScaledVector(change,throwSpeed*(rand()-.49))
    vel.x+=signed(rand)*throwSpeed*.93;vel.z+=signed(rand)*throwSpeed*.65
    vel.y+=.31+rand()*(2.45+throwSpeed*.43)
    if(spark)vel.multiplyScalar(1.7)
    const life=spark?.094+rand()*.32:2.55+rand()*2.46
    const flights=arc(p,vel,life,floor,spark?.57:optic?.53:.29)
    pieces.push({radius,chip,spark,optic,life,flights,spin:31*rand()+8})
  }
  return pieces
}

// A warm radiator leak condenses into a moving plume. The stream is
// pushed back along the direction of travel and thins as the water runs out.
function vapour(scene,map){
  const uniforms={cloud:{value:map},soot:{value:0}}
  const shader=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms,
    vertexShader:`
      varying vec3 cloudUV;
      varying float strength;
      void main(){
        vec4 centre=modelViewMatrix*vec4(instanceMatrix[3].xyz,1.);
        centre.xy+=position.xy*instanceMatrix[0].x;
        cloudUV=vec3(uv,instanceMatrix[0].y);
        strength=instanceMatrix[0].z;
        gl_Position=projectionMatrix*centre;
      }
    `,
    fragmentShader:`
      varying vec3 cloudUV;
      varying float strength;
      uniform sampler2D cloud;
      uniform float soot;
      void main(){
        vec2 uv=cloudUV.xy-.5;
        float a=texture2D(cloud,uv*.47+cloudUV.z).r;
        float b=texture2D(cloud,uv*1.6-.61*cloudUV.z).r;
        float w=clamp(.84-dot(uv,uv)*3.65,0.,1.);
        float density=smoothstep(.15,.83,a*.81+.36*b)*strength*w;
        gl_FragColor=vec4(mix(vec3(.74,.76,.78),vec3(.039,.032,.026),soot),density);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})
  const mesh=new T.InstancedMesh(new T.PlaneGeometry(),shader,42)
  mesh.frustumCulled=false;mesh.visible=false
  mesh.name='Steam from radiator'
  mesh.renderOrder=2
  scene.add(mesh)
  return mesh
}
export class CrashEffects{
  constructor(scene,world){
    this.world=world
    this.parts=fragments(scene,'chip',480)
    this.lenses=fragments(scene,'glass',128)
    this.sparks=fragments(scene,'spark',256)
    this.batches=[this.parts,this.lenses,this.sparks]
    this.map=mistField()
    this.steam=vapour(scene,this.map)
    if(world.course?.stream)this.river=new RiverSpray(scene,this.map)
    this.cache=new WeakMap()
    this.axis=new V(1,0,0)
    this.speed=new V()
    this.emission=new V()
    this.slipstream=new V()
    this.pose=new T.Object3D()
  }
  update(vehicle,car,shutter=0){
    this.river?.update(vehicle.excursion?.splashes,vehicle.elapsed+shutter)
    const c=vehicle.condition,parts=this.parts,sparks=this.sparks,pose=this.pose
    this.steam.visible=false
    for(const batch of this.batches){batch.visible=false;batch.count=0}
    if(!c||!c.serial&&!c.radiator)return
    const now=vehicle.elapsed+shutter
    for(const k of c.events){
      const age=now-k.at
      if(age<0||age>5.02)continue
      if(!this.cache.has(k))this.cache.set(k,splinters(k,vehicle.track,this.world.ground))
      const pieces=this.cache.get(k)
      for(const d of pieces){
        if(age>=d.life)continue
        const batch=d.spark?sparks:d.optic?this.lenses:parts
        if(batch.count===batch.instanceMatrix.count)continue
        const legs=d.flights
        let j=0
        while(j+1<legs.length&&legs[j+1].start<=age)j++
        const at=legs[j],t=age-at.start
        pose.position.copy(at.p)
        if(!at.rest){
          pose.position.addScaledVector(at.u,t)
          pose.position.y-=g*.5*t*t
        }
        const fade=clamp((d.life-age)*(d.spark?9:2),0,1)
        if(d.spark){
          this.speed.copy(at.u);this.speed.y-=g*t
          const width=(.0015+d.radius.x*.185)*fade
          pose.scale.set(clamp(this.speed.length()*.007,.013,.21)*fade,width,width)
          pose.quaternion.setFromUnitVectors(this.axis,this.speed.normalize())
        }else{
          const a=at.rest?0:age*d.spin
          pose.rotation.set(a*.712,d.spin+a,a*.428)
          pose.scale.copy(d.radius).multiplyScalar(fade)
          if(at.rest)pose.position.y+=d.radius.y*.9-.0092
          batch.setColorAt(batch.count,d.chip)
        }
        pose.updateMatrix()
        batch.setMatrixAt(batch.count++,pose.matrix)
      }
    }
    for(const batch of this.batches)if(batch.count){
      batch.visible=true;batch.instanceMatrix.needsUpdate=true
      if(batch.instanceColor)batch.instanceColor.needsUpdate=true
    }
    const smoke=clamp((c.temperature-114)/25,0,1)*clamp(c.motor*1.7,0,1)
    const amount=radiatorPlume(vehicle,shutter)+smoke
    if(amount<.03)return
    const steam=this.steam
    steam.visible=true
    steam.material.uniforms.soot.value=smoke
    const core=coolingPack(vehicle.spec)
    const source=c.rupture
    const side=source?clamp(source.x,core.x-.28,core.x+.28):core.cap
    const age=Math.max(0,now-(source?.at??0))
    const speed=Math.hypot(vehicle.u,vehicle.v)
    const exit=this.emission.set(side,core.vent,core.z)
    exit.applyQuaternion(car.quaternion).add(car.position)
    const air=this.slipstream.set(-vehicle.v,0,vehicle.u).applyQuaternion(car.quaternion)
    const matrix=pose.matrix
    // Birth times are evenly spaced in simulation time. Multiplying the
    // clock by road speed made every puff jump when the driver shifted.
    for(let i=0;i<steam.count;i++){
      const dt=(i/steam.count+age*.862)%1
      const spread=.039+dt*.264
      const wind=dt*dt/(dt+.088)*.76
      pose.position.copy(exit).addScaledVector(air,wind)
      pose.position.x+=spread*Math.sin(i*12.764+dt*1.94)
      pose.position.y+=dt*(1.68+Math.sin(i)*.408)+dt*dt*.58
      pose.position.z+=spread*Math.cos(i*10.4-1.42*dt)
      matrix.identity().setPosition(pose.position)
      matrix.elements[0]=.103+1.246*dt+speed*wind*.13
      matrix.elements[1]=.055*now+i*.048
      const dispersal=Math.max(0,1-dt*(1+.075*speed))
      matrix.elements[2]=dt>age*.862?0:Math.min(.29,.384*amount)*dispersal*Math.min(1,11*dt)
      steam.setMatrixAt(i,matrix)
    }
    steam.instanceMatrix.needsUpdate=true
  }
  dispose(){
    for(const mesh of [...this.batches,this.steam]){
      mesh.removeFromParent();mesh.geometry.dispose();mesh.material.dispose();mesh.dispose()
    }
    this.river?.dispose()
    this.map.dispose()
  }
}
