import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera,Vector3} from 'three'
import {SteadyEye} from '../src/fieldCamera.js'

const dt=1/60,car=new Vector3(10,2,-40)
const run=(eye,ground,seat,offset,steps)=>{
  const poses=[]
  for(let i=0;i<steps;i++){
    const camera=new PerspectiveCamera(45)
    camera.position.copy(car).add(offset);camera.lookAt(car)
    eye.follow(camera,car,ground,seat,dt)
    poses.push(camera)
  }
  return poses
}
test('the camera glides when the car leaves the road',()=>{
  const eye=new SteadyEye(),road=new Vector3(0,2,6),fall=new Vector3(4,4,9)
  const poses=[...run(eye,'road',2,road,5),...run(eye,'falling',2,fall,100)]
  for(let i=1;i<poses.length;i++){
    assert.ok(poses[i].position.distanceTo(poses[i-1].position)<.12,`step ${i}`)
    assert.ok(poses[i].quaternion.angleTo(poses[i-1].quaternion)<.03,`turn ${i}`)
  }
  assert.ok(poses.at(-1).position.distanceTo(car.clone().add(fall))<1e-6)
})
test('a new view or a recovery cuts at once',()=>{
  const eye=new SteadyEye(),far=new Vector3(0,2,6),near=new Vector3(0,1,.5)
  run(eye,'road',2,far,3)
  assert.ok(run(eye,'verge',1,near,1)[0].position.distanceTo(car.clone().add(near))<1e-9)
  car.x+=50
  assert.ok(run(eye,'road',1,far,1)[0].position.distanceTo(car.clone().add(far))<1e-9)
})
