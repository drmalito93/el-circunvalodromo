import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {CENTRE,DOOR,DrivingMirrors,EVERYTHING,rearSlope,SCENERY} from '../src/rearview.js'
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
  const scene=new T.Scene(),road=new T.Group()
  scene.add(root,road)
  const state={target:{},captures:[],rear:false}
  const world={rearView(value){state.rear=value}}
  const renderer={
    shadowMap:{autoUpdate:true},
    getRenderTarget:()=>state.target,
    setRenderTarget(target){state.target=target},
    clear(){assert.equal(this.shadowMap.autoUpdate,false)},
    render(stage,camera){
      assert.equal(scene,stage)
      // Either the scenery without the car, or the car without the scenery.
      assert.equal(root.visible,!state.rear)
      assert.equal(road.visible,state.rear)
      state.captures.push([camera,state.target])
    }
  }
  return {mirrors,renderer,scene,world,ext,state,frame,road}
}

test('the door and centre glass reflect different rays from their own suspended mount',()=>{
  const {mirrors,renderer,scene,world,ext,state,frame}=hardware()
  const original=state.target
  mirrors.capture(renderer,scene,world,ext,EVERYTHING,4600)
  assert.equal(state.captures.length,3)
  assert.equal(state.captures[0][1],mirrors.scenery.target)
  assert.equal(state.captures[0][0].far,4600)
  assert.notEqual(mirrors.centre.target.texture,mirrors.door.target.texture)
  assert.equal(state.target,original)
  assert.ok(!state.rear&&!ext.root.visible&&renderer.shadowMap.autoUpdate)
  for(const [i,name] of ['centre','door'].entries()){
    const [eye,target]=state.captures[i+1]
    assert.equal(target,mirrors[name].target)
    const {point,down,out=0,fov}=ext.mirrors[name]
    assert.ok(frame.worldToLocal(eye.position.clone()).distanceTo(new T.Vector3(...point))<1e-10)
    const ray=eye.getWorldDirection(new T.Vector3()).applyQuaternion(frame.getWorldQuaternion(new T.Quaternion()).invert())
    assert.ok(ray.z>.94&&Math.abs(ray.y+Math.sin(down))<1e-10)
    assert.ok(Math.abs(Math.atan2(-ray.x,ray.z)-out)<1e-10)
    assert.equal(eye.fov,fov)
  }
  mirrors.dispose()
})

test('views alternate, cuts refresh both, and an interrupted draw restores the camera and car state',()=>{
  const {mirrors,renderer,scene,world,ext,state,road}=hardware()
  let last=Infinity
  for(const quality of ['high','medium','low','minimum','visor']){
    const frames=Array.from({length:97},(_,i)=>mirrors.pass(i,quality,false))
    assert.equal(frames[0],EVERYTHING)
    const after=frames.slice(1),count=k=>after.filter(v=>v===k).length
    // No frame has to draw two of them, and the road is refreshed the most.
    assert.ok(after.every(v=>[0,SCENERY,CENTRE,DOOR].includes(v)))
    assert.ok(count(CENTRE)>0&&Math.abs(count(CENTRE)-count(DOOR))<2)
    assert.ok(count(SCENERY)>count(DOOR)*2&&count(SCENERY)<last)
    last=count(SCENERY)
    assert.equal(mirrors.pass(7,quality,true),EVERYTHING)
  }
  const original=state.target
  renderer.shadowMap.autoUpdate=false
  renderer.render=()=>{throw new Error('test interruption')}
  assert.throws(()=>mirrors.capture(renderer,scene,world,ext,SCENERY,380),/test interruption/)
  assert.throws(()=>mirrors.capture(renderer,scene,world,ext,DOOR,380),/test interruption/)
  assert.equal(state.target,original)
  assert.ok(!ext.root.visible&&!renderer.shadowMap.autoUpdate&&!state.rear&&road.visible&&scene.matrixWorldAutoUpdate)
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
    mirrors.capture(renderer,scene,world,ext,DOOR,380)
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

test('each glass finds the same point of the road in the wide picture as in a picture of its own',()=>{
  const {mirrors,renderer,scene,world,ext,frame}=hardware()
  mirrors.capture(renderer,scene,world,ext,EVERYTHING,4600)
  const wide=mirrors.scenery.eye
  for(const m of [wide,mirrors.centre.eye,mirrors.door.eye])m.updateMatrixWorld()
  for(const name of ['centre','door']){
    const {eye,rear}=mirrors[name],{point}=ext.mirrors[name]
    const {rearRay:{value:turn},rearAside:{value:aside},rearFrame:{value:f}}=rear
    for(const u of [-.9,-.2,.6])for(const v of [-.9,-.3]){
      const ray=new T.Vector3(u,v,1).applyMatrix3(turn)
      if(ray.y>-.02)continue
      const met=ray.clone().multiplyScalar(-point[1]/ray.y).add(new T.Vector3(...point))
      const place=frame.localToWorld(met.clone())
      const own=place.clone().project(eye)
      assert.ok(Math.abs(own.x-u)<1e-6&&Math.abs(own.y-v)<1e-6)
      const slope=rearSlope(ray,aside,point[1]),shared=place.project(wide)
      assert.ok(Math.abs((slope.x-f.x)*f.z-(shared.x*.5+.5))<1e-6)
      assert.ok(Math.abs((slope.y-f.y)*f.w-(shared.y*.5+.5))<1e-6)
      // And it is inside the picture, so the glass has no blind strip.
      assert.ok(Math.abs(shared.x)<1&&Math.abs(shared.y)<1)
    }
  }
  const {width,height}=mirrors.scenery.target
  ext.mirrors.frame.position.y-=.02
  mirrors.capture(renderer,scene,world,ext,SCENERY,4600)
  assert.deepEqual([mirrors.scenery.target.width,mirrors.scenery.target.height],[width,height])
  mirrors.dispose()
})
