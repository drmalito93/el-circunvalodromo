import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {DrivingMirrors} from '../src/rearview.js'
import {MirrorDetail} from '../src/world/mirrorDetail.js'
import {doorOptics} from '../src/cars/dacia1300/mirrorMount.js'
import {weatherGlass} from '../src/cars/dacia1300/mirrorGlass.js'
import {freshCondition} from '../src/damage.js'

function hardware(){
  const mirrors=new DrivingMirrors(true)
  const root=new T.Group(),frame=new T.Group()
  root.visible=false
  root.position.set(6,-2,31)
  root.rotation.set(.16,.42,.04)
  frame.position.y=.033
  frame.rotation.set(.07,0,.048)
  root.add(frame)
  const centre={point:[0,1.245,-.177],down:.075,fov:11}
  const door={point:[-.852,1.04,-.608],out:.2,down:.12,fov:18}
  const ext={root,mirrors:{frame,centre,door}}
  const scene=new T.Scene()
  scene.add(root)
  const state={target:{},captures:[],rear:false}
  const world={rearView(value){state.rear=value}}
  const renderer={
    shadowMap:{autoUpdate:true},
    getRenderTarget:()=>state.target,
    setRenderTarget(target){state.target=target},
    clear(){assert.equal(this.shadowMap.autoUpdate,false)},
    render(stage,camera){
      assert.equal(scene,stage)
      assert.ok(root.visible&&state.rear)
      state.captures.push([camera,state.target])
    }
  }
  return {mirrors,renderer,scene,world,ext,state,frame}
}

test('the door and centre glass reflect different rays from their own suspended mount',()=>{
  const {mirrors,renderer,scene,world,ext,state,frame}=hardware()
  const original=state.target
  mirrors.capture(renderer,scene,world,ext,3,4600)
  assert.equal(state.captures.length,2)
  assert.notEqual(mirrors.centre.target.texture,mirrors.door.target.texture)
  assert.equal(state.target,original)
  assert.ok(!state.rear&&!ext.root.visible&&renderer.shadowMap.autoUpdate)
  for(const [i,name] of ['centre','door'].entries()){
    const [eye,target]=state.captures[i]
    assert.equal(target,mirrors[name].target)
    const {point,down,out=0,fov}=ext.mirrors[name]
    assert.ok(frame.worldToLocal(eye.position.clone()).distanceTo(new T.Vector3(...point))<1e-10)
    const ray=eye.getWorldDirection(new T.Vector3()).applyQuaternion(frame.getWorldQuaternion(new T.Quaternion()).invert())
    assert.ok(ray.z>.94&&Math.abs(ray.y+Math.sin(down))<1e-10)
    assert.ok(Math.abs(Math.atan2(-ray.x,ray.z)-out)<1e-10)
    assert.equal(eye.far,4600)
    assert.equal(eye.fov,fov)
  }
  mirrors.dispose()
})

test('views alternate, cuts refresh both, and an interrupted draw restores the camera and car state',()=>{
  const {mirrors,renderer,scene,world,ext,state}=hardware()
  for(const quality of ['high','medium','low']){
    const frames=Array.from({length:32},(_,i)=>mirrors.pass(i,quality,false))
    assert.ok(frames.includes(1)&&frames.includes(2))
    assert.equal(frames[0],3)
    assert.equal(frames.slice(1).includes(3),false)
    assert.equal(mirrors.pass(7,quality,true),3)
  }
  const original=state.target
  renderer.shadowMap.autoUpdate=false
  renderer.render=()=>{throw new Error('test interruption')}
  assert.throws(()=>mirrors.capture(renderer,scene,world,ext,1,380),/test interruption/)
  assert.equal(state.target,original)
  assert.ok(!ext.root.visible&&!renderer.shadowMap.autoUpdate&&!state.rear)
  mirrors.dispose()
})

test('small foliage proxies restore visibility, preserve instance data and release shared geometry once',()=>{
  const detail=new MirrorDetail()
  const main=new T.BoxGeometry(),proxy=new T.PlaneGeometry()
  const material=new T.MeshBasicMaterial()
  const [leaves,other,hidden,needles]=Array.from({length:4},()=>new T.InstancedMesh(main,material,3))
  const matrix=leaves.instanceMatrix
  hidden.visible=false
  let freed=0
  proxy.addEventListener('dispose',()=>freed++)
  detail.register(leaves,proxy)
  detail.register(other,proxy)
  detail.register(hidden,null)
  detail.register(needles,null)
  detail.enter()
  assert.equal(leaves.geometry,proxy)
  assert.equal(leaves.instanceMatrix,matrix)
  assert.ok(!hidden.visible&&!needles.visible)
  detail.leave()
  assert.equal(leaves.geometry,main)
  assert.ok(!hidden.visible&&needles.visible)
  detail.dispose()
  assert.equal(freed,1)
  main.dispose()
  material.dispose()
})

test('rain and the left tyre wet only the outer glass, its hinge stays anchored through a replay',()=>{
  const plane=new T.MeshBasicMaterial()
  const mount=new T.Group()
  mount.position.set(-.527,-.101,-.568)
  mount.rotation.set(.065,.51,-.059)
  const anchor=()=>mount.localToWorld(new T.Vector3(.139,-.098,.009))
  const start=anchor(),rest=mount.quaternion.clone()
  const update=weatherGlass(plane,mount),shader={uniforms:{},fragmentShader:'#include <map_fragment>'}
  plane.onBeforeCompile(shader)
  const {value}=shader.uniforms.mirrorState
  update({rain:.86,rainClock:2})
  assert.equal(value.x,.86)
  assert.equal(value.y,2)
  update({film:{water:[0,0,1,1]}})
  assert.equal(value.x,0)
  const condition=freshCondition()
  condition.corners[0].mirror=.63
  update({condition,film:{water:[1,0,0,0]}})
  assert.ok(value.x>0&&value.z===.63)
  assert.ok(anchor().distanceTo(start)<1e-8)
  assert.ok(mount.quaternion.angleTo(rest)>.4)
  update({})
  assert.ok(value.length()===0&&mount.quaternion.equals(rest))
  assert.ok(anchor().distanceTo(start)<1e-8)
  plane.dispose()
})

test('swapping pickup and saloon preserves horizontal view, scales droplets and reuses the mirror feed',()=>{
  const {mirrors,renderer,scene,world,ext}=hardware()
  const texture=mirrors.door.target.texture
  const views=[]
  for(const pickup of [false,true,false]){
    const lens=doorOptics(pickup),{width,height,pixels,fov,pin}=lens
    Object.assign(ext.mirrors.door,{pixels,aspect:width/height,fov})
    mirrors.capture(renderer,scene,world,ext,2,380)
    const {eye,target}=mirrors.door
    assert.deepEqual([target.width,target.height],pixels)
    assert.equal(target.texture,texture)
    assert.equal(eye.aspect,width/height)
    assert.equal(eye.fov,fov)
    views.push(1/eye.projectionMatrix.elements[0])
    const material=new T.MeshBasicMaterial(),housing=new T.Group()
    const update=weatherGlass(material,housing,lens)
    const shader={uniforms:{},fragmentShader:'#include <map_fragment>'}
    material.onBeforeCompile(shader)
    assert.deepEqual(shader.uniforms.silverSize.value.toArray(),[width,height])
    const condition=freshCondition()
    condition.corners[0].mirror=.72
    update({rain:1,condition})
    const hinge=new T.Vector3(...pin)
    assert.ok(housing.localToWorld(hinge.clone()).distanceTo(hinge)<1e-8)
    material.dispose()
  }
  assert.equal(views[0],views[2])
  assert.ok(Math.abs(views[1]-views[0])<.025)
  mirrors.dispose()
})
