import {cars,inLivery} from '../src/cars/index.js'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {treeShape} from '../src/world/branches.js'
import {bedSample,hollowDepth,roadHeight,roadWater} from '../src/surface.js'
import {makeLampRig} from '../src/world/lamps.js'
import {stages} from '../src/stages.js'
import {localWeather} from '../src/climate.js'
import {layby} from '../src/title.js'
import {Spray} from '../src/weather.js'
import {Vehicle} from '../src/physics.js'

test('all tree variants fit in the atlas and have bounded close geometry',()=>{
  for(let i=0;i<8;i++){
    const {wood,crown,aspect}=treeShape(i)
    assert.ok(wood.index.count+crown.index.count<1500*3)
    for(const g of [wood,crown]){
      for(const b of Object.values(g.attributes))assert.ok(b.array.every(Number.isFinite))
      g.computeBoundingBox()
      const {min,max}=g.boundingBox
      assert.ok(min.x> -aspect*.48&&max.x<aspect*.48)
      assert.ok(min.z> -aspect*.48&&max.z<aspect*.48)
      assert.ok(min.y>-.12&&max.y<1.26)
      assert.ok(g.index.array.every(v=>v<g.attributes.position.count))
    }
  }
})

test('surface relief repeats and water settles in lower areas only',()=>{
  for(const t of stages){
    const wet=localWeather(t).wetness
    let ponds=0,samples=0
    for(let s=0;s<t.length;s+=3.8)for(let d=-3;d<3;d+=.3){
      const params=[s,d,t.width*.5,t.surface==='gravel']
      const a=bedSample(...params)
      assert.deepEqual(a,bedSample(...params))
      assert.equal(a.height,roadHeight(d,s,params[2],params[3]))
      assert.ok(a.height>-.09&&a.height<.075)
      const water=roadWater(a.level,wet)
      assert.ok(water>=0&&water<=1)
      if(water>.5)ponds++
      samples++
    }
    if(wet>.5)assert.ok(ponds>samples*.02&&ponds<samples*.4)
    else {
      assert.equal(ponds,0)
      assert.equal(roadWater(1,wet),wet)
      assert.equal(roadWater(.4,wet),0)
    }
    for(const h of t.potholes){
      const centre=hollowDepth(h,h.d,h.s,t.surface==='gravel')
      assert.equal(centre.depth,h.depth)
      assert.equal(hollowDepth(h,h.d+h.a*2,h.s,true).depth,0)
    }
  }
})

test('lamp projector follows yaw, grade and suspension pitch',()=>{
  const rig={climate:localWeather(stages[1])}
  makeLampRig(rig)
  const car=new T.Object3D()
  car.position.set(-77,84,301)
  car.rotation.set(.04,-1.47,.038,'YXZ')
  rig.aimLights(.15,car,{pitch:.034,roll:.07,heave:.047,brake:1},2,true)
  const u=rig.lampUniforms
  const beam=new T.Vector3(.548,.635,-2.015)
  const point=beam.clone()
  point.y-=.442
  point.applyEuler(new T.Euler(.034,0,-.07))
  point.y+=.442+.047
  point.applyQuaternion(car.quaternion).add(car.position).applyMatrix4(u.lampFrame.value)
  assert.ok(point.distanceTo(beam)<1e-10)
  const hub=new T.Vector3(.655,.29,1.22)
  const stable=hub.clone().applyQuaternion(car.quaternion).add(car.position).applyMatrix4(u.axleFrame.value)
  assert.ok(stable.distanceTo(hub)<1e-10)
  assert.ok(u.tailPower.value>1)
  rig.aimLights(.15,car,{brake:0},2,false)
  assert.equal(u.tailPower.value,0)
  assert.equal(u.lampPower.value,0)
})

test('light reflections and tyre shadows follow the model even on a paint change',()=>{
  const rig={climate:localWeather(stages[1])},shell=new T.Object3D()
  makeLampRig(rig)
  const u=rig.lampUniforms
  for(const car of cars)for(const e of car.liveries){
    const c=inLivery(car,e.id)
    rig.fitLighting(c,shell)
    const lights=c.headlights.filter(([x])=>x>0)
    assert.deepEqual(u.headPosition.value.toArray(),lights[0])
    assert.deepEqual(u.innerSpot.value.toArray(),lights[1]||lights[0])
    assert.deepEqual(u.outerSpot.value.toArray(),lights[2]||lights[0])
    assert.equal(u.spotWeights.value.toArray().filter(Boolean).length,lights.length)
    assert.equal(u.contactDims.value.x,c.dynamics.track/2)
    assert.equal(u.contactDims.value.y,c.dynamics.wheelbase/2)
    rig.aimLights(.016,shell,{brake:0},2,true)
    assert.deepEqual(u.tailPosition.value.toArray(),c.rearLights.tail)
    rig.aimLights(.016,shell,{brake:1,gear:-1,condition:{lamps:9}},2,true)
    assert.deepEqual(u.tailPosition.value.toArray(),c.rearLights.stop)
    assert.deepEqual(u.reversePosition.value.toArray(),c.rearLights.reverse)
    assert.deepEqual(u.bulbsOn.value.toArray(),[0,1,1,0])
  }
})

test('liaison camera remains clear and the road is continuous behind the car',()=>{
  const t=layby()
  for(let a=.392;a<=.69;a+=.003){
    assert.ok(t.clearView(-Math.sin(a)*9.74,-Math.cos(a)*9.74))
  }
  for(const s of [-4.4,-4.4-.94/.049,0]){
    const a=t.sample(s-.01),b=t.sample(s+.01)
    assert.ok(Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)<.021)
  }
})

test('spray stays in world space, dissipates and clears between runs',()=>{
  const scene=new T.Scene(),car=new T.Group()
  const spray=new Spray(scene,localWeather(stages[1]),{track:1.312,wheelbase:2.441})
  const v=new Vehicle(stages[1],cars[0].dynamics)
  const eye=new T.PerspectiveCamera(),sun=new T.Vector3(-3,4,0)
  const step=()=>spray.update(car,v,2,1/60,{width:1280,height:720},eye,sun,false,'medium')
  v.u=19
  for(const t of v.tyres)t.vx=t.speed=v.u
  for(let i=0;i<5;i++)step()
  assert.ok(spray.next>0)
  assert.ok(spray.flecks.written>0)
  v.u=0;car.position.set(1e3,0,0)
  for(const t of v.tyres)t.vx=t.speed=0
  for(let i=0;i<90;i++)step()
  assert.ok(spray.items.every(i=>i.age>=1&&i.p.x<20))
  assert.equal(spray.flecks.mesh.visible,false)
  spray.clear()
  assert.equal(spray.next,0)
  assert.equal(spray.flecks.mesh.geometry.instanceCount,0)
  assert.ok(spray.variation.array.every(k=>k===0))
  spray.dispose()
  assert.equal(scene.children.length,0)
})
