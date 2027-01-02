import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {hillStages} from '../src/stages.js'
import {build} from './stageWorld.js'
import {growLawn} from '../src/circunvalar/pasto.js'

function stage(id){
  const w=build(hillStages.find(t=>t.id===id))
  growLawn(w)
  return w
}
const lawnOf=w=>w.group.children.find(o=>o.name==='Close grass')
function camera(w,s){
  const p=w.track.sample(s),q=w.track.sample(s+10),c=new T.PerspectiveCamera()
  c.position.set(p.x,p.y+1.2,p.z)
  c.lookAt(q.x,q.y+1.2,q.z)
  c.updateMatrixWorld()
  return c
}

// Run with VITE_STAGE=circunvalar.
test('close grass reaches the edge of the road and keeps off asphalt and concrete',{skip:!hillStages.length},()=>{
  const w=stage('calera-guasca'),mesh=lawnOf(w)
  // A verge of grass on both sides, and a strip of concrete laid along the left one.
  for(const [s,least] of [[12000,40],[16000,15]]){
    // Only a few cells are sown per frame after a jump.
    for(let i=0;i<400;i++)w.updateLawn(camera(w,s),'high')
    const {place}=mesh.geometry.attributes,n=mesh.geometry.instanceCount
    assert.ok(mesh.visible&&n>2000&&n<place.count,`${s}: ${n} tufts`)
    let beside=0
    for(let i=0;i<n;i++){
      const x=place.getX(i),z=place.getZ(i),near=w.nearest(x,z),off=near.d-w.track.edge(near.s,near.lateral)
      assert.ok(off>0,`${s}: a tuft ${off} m from the asphalt`)
      assert.ok(!w.survey.slab(x,z),`${s}: a tuft on concrete`)
      assert.ok(Math.abs(place.getY(i)-w.ground(x,z))<.01)
      if(off<.8)beside++
    }
    assert.ok(beside>least,`${s}: only ${beside} tufts beside the road`)
  }
  assert.ok((()=>{const p=w.track.sample(16004),q=w.track.sample(16005),x=q.x-p.x,z=q.z-p.z;return w.survey.slab(p.x+z*4.5,p.z-x*4.5)})(),'the concrete strip is known')
  w.updateLawn(camera(w,12000),'low')
  assert.equal(mesh.visible,false)
})

test('Las Monas keeps its own look',{skip:!hillStages.length},()=>assert.equal(lawnOf(stage('lasmonas-bogota')),undefined))
