import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {WetMirror,waterLayer} from '../src/world/wetMirror.js'
import {reflectionLayer} from '../src/world/probe.js'
import {stages} from '../src/stages.js'

const V=T.Vector3
function view(track,s,height=1.28){
  const cam=new T.PerspectiveCamera(62,16/9,.06,4600)
  const p=track.sample(s),ahead=track.sample(s+9)
  cam.position.set(p.x,p.y+height,p.z)
  cam.lookAt(ahead.x,ahead.y+.45,ahead.z)
  cam.rotateZ(.047)
  cam.projectionMatrix.elements[8]=.32
  cam.projectionMatrix.elements[9]=-.11
  cam.updateMatrixWorld()
  return cam
}

test('the water image stays registered to the road through banks, crests and lens shifts',()=>{
  for(const track of stages.slice(0,2)){
    const mirror=new WetMirror(track)
    for(let s=0;s<track.length-16;s+=7.3){
      const cam=view(track,s)
      assert.equal(mirror.prepare(cam,s),1)
      const {plane,eye,project}=mirror
      const position=cam.position.clone().addScaledVector(plane.normal,-2*plane.distanceToPoint(cam.position))
      assert.ok(eye.position.distanceTo(position)<1e-9)
      const inverse=eye.projectionMatrix.clone().multiply(eye.projectionMatrixInverse)
      inverse.elements.forEach((v,i)=>assert.ok(Math.abs(v-+(i%5===0))<1e-8))
      for(const depth of [3,7,13]){
        const ground=plane.projectPoint(new V(.76,-.8,-depth).applyMatrix4(cam.matrixWorld),new V())
        const pixel=ground.clone().project(cam),uv=ground.clone().applyMatrix4(project)
        assert.ok(Math.abs(uv.x-(.5-.43*pixel.x))<1e-8)
        assert.ok(Math.abs(uv.y-(.5+.43*pixel.y))<1e-8)
        assert.ok(Math.abs(ground.clone().project(eye).z+1)<1e-7)
        assert.ok(ground.clone().addScaledVector(plane.normal,-.13).project(eye).z< -1)
        assert.ok(ground.addScaledVector(plane.normal,.25).project(eye).z> -1)
      }
    }
  }
})

test('each frame captures once with its own matrix, skips invalid views and restores the renderer',()=>{
  const track=stages[0],mirror=new WetMirror(track),initial={}
  const w={scene:new T.Scene(),captureTrees(value){this.called=value}}
  const car=new T.Group(),panel=new T.Mesh()
  car.add(panel)
  let captures=0,fail=false
  const r={autoClear:false,shadowMap:{autoUpdate:true},xr:{enabled:true},
    getDrawingBufferSize:s=>s.set(1680,1050),extensions:{has:()=>true},
    target:initial,getRenderTarget(){return this.target},setRenderTarget(t){this.target=t},
    render(scene,eye){
      captures++
      assert.equal(scene,w.scene)
      assert.equal(eye,mirror.eye)
      assert.ok(eye.layers.isEnabled(reflectionLayer)&&eye.layers.isEnabled(waterLayer))
      assert.ok(!eye.layers.isEnabled(0)&&eye.layers.test(panel.layers))
      assert.ok(!this.xr.enabled&&!this.shadowMap.autoUpdate&&w.called&&this.autoClear)
      assert.equal(this.target.texture,mirror.uniforms.roadReflection.value)
      if(fail)throw Error('capture interrupted')
    }}
  const restored=()=>{
    assert.equal(r.target,initial)
    assert.ok(!w.called&&!r.autoClear&&r.xr.enabled&&r.shadowMap.autoUpdate)
  }
  const {roadMatrix,reflectionStrength}=mirror.uniforms
  for(let i=0;i<30;i++){
    const s=55+i*.23,before=roadMatrix.value.clone()
    mirror.capture(r,w,view(track,s),s,'high',car)
    assert.equal(captures,i+1)
    assert.equal(reflectionStrength.value,1)
    assert.ok(roadMatrix.value.equals(mirror.project))
    assert.ok(!before.equals(roadMatrix.value))
    assert.ok(roadMatrix.value.elements.every(Number.isFinite))
    restored()
    mirror.reset()
    assert.equal(reflectionStrength.value,0)
  }
  assert.equal(mirror.target.width,736)
  assert.equal(mirror.target.height,460)
  mirror.capture(r,w,view(track,63,-.2),63,'high',car)
  assert.equal(reflectionStrength.value,0)
  mirror.capture(r,w,view(track,63),63,'low',car)
  assert.equal(captures,30)
  assert.equal(reflectionStrength.value,0)
  mirror.capture(r,w,view(track,63,.18),63,'medium',car)
  assert.ok(reflectionStrength.value>0&&reflectionStrength.value<1)
  assert.equal(mirror.target.width,416)
  fail=true
  assert.throws(()=>mirror.capture(r,w,view(track,64),64,'high',car),/interrupted/)
  assert.equal(reflectionStrength.value,0)
  restored()
  mirror.dispose()
  assert.equal(mirror.uniforms.roadReflection.value,null)
})
