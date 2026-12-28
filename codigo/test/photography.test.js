import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {cameraRay,pupil} from '../src/film.js'
import {Still,exposePose,samples,bodyTargets,obstacles,compositions,focusPlane} from '../src/still.js'
import {OrbitShot,frameSubject} from '../src/photography.js'
import {sightLines} from '../src/world/linesOfSight.js'
import {Details,random} from '../src/world/core.js'
import {makeGround} from '../src/world/terrain.js'
import {makeFurniture} from '../src/world/furniture.js'
import {localWeather} from '../src/climate.js'
import {stages} from '../src/stages.js'
import {cars} from '../src/cars/index.js'
import {Vehicle} from '../src/physics.js'
import {Spray} from '../src/weather.js'

const spec=cars[0].dynamics
test('a shifted, tilted lens holds the focal plane stationary across the entire pupil',()=>{
  const camera=new T.PerspectiveCamera(36,16/9,.13,1500)
  const shot=new OrbitShot({frameX:.68,frameY:.41,height:.87,roll:-9.75,focal:63})
  const body=new T.Group()
  body.rotation.y=1.38
  body.position.set(6,123,-740)
  shot.place(camera,body)
  camera.updateProjectionMatrix();frameSubject(camera,shot)
  camera.updateMatrixWorld()
  const focus=camera.position.distanceTo(shot.target)
  const near=shot.target.clone().project(camera)
  const distant=shot.target.clone().lerp(camera.position,-20)
  const initial=distant.clone().project(camera)
  let spread=0
  for(let i=0;i<samples;i++){
    const c=camera.clone(),ray=cameraRay(i,shot.focal,1.4,125)
    pupil(c,ray,focus,1920,1080)
    c.updateMatrixWorld()
    const projected=shot.target.clone().project(c)
    assert.ok(Math.abs((near.x-projected.x)*960-ray.pixelX)<1e-8)
    assert.ok(Math.abs((near.y-projected.y)*540-ray.pixelY)<1e-8)
    spread=Math.max(spread,distant.clone().project(c).distanceTo(initial)*540)
  }
  assert.ok(spread>4)
  assert.ok(focusPlane(7,1)<7&&focusPlane(7,2)>7)
})

test('temporal samples are symmetric and independent of display refresh',()=>{
  const total={lensX:0,lensY:0,time:0,pixelX:0,pixelY:0}
  for(let i=0;i<samples;i++){
    const r=cameraRay(i,50,2,30)
    assert.ok(Math.abs(r.time)<1/60)
    assert.ok(Math.hypot(r.lensX,r.lensY)<=.0125)
    assert.ok(Math.abs(r.pixelX)<.5&&Math.abs(r.pixelY)<.5)
    for(const k of Object.keys(total))total[k]+=r[k]
    const frozen=cameraRay(i,50,0,0)
    assert.equal(frozen.time,0)
    assert.equal(Math.hypot(frozen.lensX,frozen.lensY),0)
  }
  assert.deepEqual(Object.values(total),[0,0,0,0,0])
})

test('exposure moves only the photographic pose, including any independently locked wheels',()=>{
  const v=new Vehicle(stages[0],spec)
  v.recover(1344)
  v.u=18;v.v=2;v.rate=.481
  v.tyres[0].speed=16;v.tyres[2].speed=22
  const pose=new T.Group(),view=v.view
  const before=JSON.stringify(v.view)
  exposePose(v,view,pose,.006)
  assert.equal(view.wheelSpin[1],0)
  assert.equal(view.wheelSpin[3],0)
  assert.equal(view.wheelSpin[0],16*.006/spec.wheelRadius)
  assert.ok(view.wheelSpin[2]>view.wheelSpin[0])
  assert.ok(pose.position.distanceTo(new T.Vector3(.012,0,-.108))<1e-8)
  assert.ok(pose.rotation.y<0)
  assert.equal(before,JSON.stringify(v.view))
})

test('automatic presets see around the actual start boards in the forest',()=>{
  const t=stages[1]
  const w={track:t,group:new T.Group(),put(m){this.group.add(m)},forest:true,gravel:true,
    climate:localWeather(t),rand:random(42),sightLines:[],range:365}
  makeGround(w)
  w.details=new Details(w)
  makeFurniture(w)
  w.details.finish()
  const blocked=sightLines(w),v=new Vehicle(t,spec),car=new T.Group()
  const camera=new T.PerspectiveCamera(46,16/9,.13,1500)
  const shot=new Still(false)
  const place=s=>{
    v.recover(s)
    const p=t.sample(s)
    car.position.set(p.x,p.y+.012,p.z)
    car.rotation.set(Math.atan(p.slope),-p.heading,Math.atan(p.bank),'YXZ')
  }
  place(17)
  const side=new OrbitShot(compositions[2])
  side.place(camera,car,v,w)
  assert.ok(obstacles(camera.position,bodyTargets(car,spec),blocked)>0)
  for(const s of [0,5,9,15,17,20,53]){
    place(s)
    for(let i=0;i<compositions.length;i++){
      shot.setPose(i)
      shot.place(camera,car,v,{ground:w.ground,blocked})
      const score=obstacles(camera.position,bodyTargets(car,spec),blocked)
      assert.equal(score,0,'stage '+s+', camera '+i)
    }
  }
})

test('switching directly from a cockpit to a still preserves the water wake',()=>{
  const v=new Vehicle(stages[1],spec)
  const car=new T.Group(),camera=new T.PerspectiveCamera()
  const sun=new T.Vector3(1,.7,.5),canvas={width:1280,height:720}
  const wake=new Spray(new T.Scene(),v.climate,v.spec)
  v.u=23
  for(const t of v.tyres)Object.assign(t,{wet:1,water:.76,vx:23,speed:23,loose:.23,normal:1})
  for(let i=0;i<20;i++){
    car.position.z-=v.u/60
    wake.update(car,v,0,1/60,canvas,camera,sun,true,'high')
  }
  const time=wake.flecks.clock,n=wake.flecks.written
  assert.ok(n>600&&!wake.flecks.mesh.visible)
  for(let i=0;i<samples;i++)wake.update(car,v,2,0,canvas,camera,sun,true,'high')
  assert.ok(wake.flecks.mesh.visible)
  assert.equal(wake.flecks.written,n)
  assert.equal(wake.flecks.clock,time)
  wake.dispose()
})
