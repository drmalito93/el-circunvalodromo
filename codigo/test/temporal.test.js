import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Matrix4,Object3D,PerspectiveCamera,Vector4} from 'three'
import {FrameHistory} from '../src/temporal.js'
import {rollingMotion} from '../src/drivingViews.js'

const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8, x+' does not match '+y)
const check=(x,y)=>x.toArray().forEach((a,i)=>near(a,y.toArray()[i]))
function setup(){
  const camera=new PerspectiveCamera(66,16/9,.05,4800)
  camera.setViewOffset(1512,900,33,57,1280,720)
  camera.position.set(5,2,7)
  const car=new Object3D()
  car.position.set(5,1,1)
  car.updateMatrixWorld()
  return {camera,car,frames:new FrameHistory()}
}

test('a stopped car keeps a centred lens through rest, launch, braking and reverse',()=>{
  const {camera,car,frames}=setup()
  const lens=camera.projectionMatrix.clone()
  assert.equal(rollingMotion(),0)
  assert.equal(rollingMotion(.2),0)
  near(rollingMotion(-3.4),.5)
  assert.equal(rollingMotion(7),1)
  for(const mode of [0,1,2,3]){
    const body=mode===0||mode===3?null:car
    let prevX=0,prevY=0
    for(const speed of [0,0,1,3.4,8,-8,-2,0,...Array(12).fill(0)]){
      const source=speed>2?960:1280
      frames.start(camera,mode,1280,720,body,false,source,source*9/16,rollingMotion(speed))
      const [x,y]=[8,9].map(i=>(camera.projectionMatrix.elements[i]-lens.elements[i])*.5)
      const delta=frames.uniforms.shutterJitter.value
      near(delta.x,prevX-x)
      near(delta.y,prevY-y)
      if(speed===0)assert.ok(camera.projectionMatrix.equals(lens))
      else assert.ok(Math.hypot(x,y)>0)
      frames.complete(camera,mode,body)
      prevX=x
      prevY=y
    }
  }
  frames.dispose()
})

test('the shutter restores the asymmetric lens and cuts history when a viewpoint changes',()=>{
  const {camera,car,frames}=setup()
  const original=camera.projectionMatrix.clone()
  const sample=(mode,width,height,use,cut=false)=>{
    frames.start(camera,mode,width,height,car,cut)
    assert.equal(frames.uniforms.activeHistory.value,use)
    check(camera.projectionMatrix.clone().multiply(camera.projectionMatrixInverse),new Matrix4())
    assert.equal(frames.before.width,width)
    assert.equal(frames.after.height,height)
    const p=camera.projectionMatrix.elements
    assert.ok(Math.abs(p[8]-original.elements[8])*width<1)
    assert.ok(Math.abs(p[9]-original.elements[9])*height<1)
    if(!use)check(camera.projectionMatrix,original)
    const image=frames.after.texture
    frames.complete(camera,mode,car)
    assert.equal(frames.before.texture,image)
    check(camera.projectionMatrix,original)
    check(camera.projectionMatrixInverse,original.clone().invert())
  }
  sample(2,1280,720,false)
  for(let i=0;i<15;i++)sample(2,1280,720,true)
  sample(2,1366,768,false)
  sample(1,1366,768,false)
  sample(1,1366,768,false,true)
  camera.position.z-=20
  sample(1,1366,768,false)
  camera.rotation.y+=.36
  sample(1,1366,768,false)
  sample(1,1366,768,true)
  frames.dispose()
})

test('moving body panels and stationary scenery reproject to their own previous pixels',()=>{
  const {camera,car,frames}=setup()
  frames.start(camera,2,1280,720,car)
  const prev=camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse)
  const panel=new Vector4(.6,.4,2,1)
  const road=new Vector4(2,-2,-18,1)
  const oldPanel=panel.clone().applyMatrix4(car.matrixWorld).applyMatrix4(prev)
  const oldRoad=road.clone().applyMatrix4(prev)
  frames.complete(camera,2,car)
  camera.position.z-=.35
  camera.rotation.y=.03
  car.position.x-=.4
  car.rotation.y=.12
  frames.start(camera,2,1280,720,car)
  const u=frames.uniforms
  assert.ok(u.activeHistory.value&&u.seeCar.value)
  const eye=panel.clone().applyMatrix4(car.matrixWorld).applyMatrix4(camera.matrixWorldInverse)
  check(eye.clone().applyMatrix4(u.eyeToBody.value),panel)
  check(eye.clone().applyMatrix4(u.bodyPrevious.value),oldPanel)
  check(road.applyMatrix4(camera.matrixWorldInverse).applyMatrix4(u.worldPrevious.value),oldRoad)
  frames.complete(camera,2,car)
  frames.dispose()
})

test('the shutter uses both bumper overhangs and drops history on a car swap',()=>{
  const {camera,car,frames}=setup()
  const pickup=new Object3D()
  pickup.userData.shutterBounds=new Vector4(1.07,1.7,-2.35,2.48)
  for(const [object,reuse] of [[car,false],[car,true],[pickup,false],[pickup,true],[car,false]]){
    frames.start(camera,2,1280,720,object)
    const u=frames.uniforms
    assert.equal(u.activeHistory.value,reuse)
    check(u.bodyBounds.value,object===pickup?pickup.userData.shutterBounds:new Vector4(.926,1.53,-2.21,2.31))
    frames.complete(camera,2,object)
  }
  frames.dispose()
})
