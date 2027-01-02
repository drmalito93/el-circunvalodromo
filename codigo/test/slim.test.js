import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,Mesh,MeshBasicMaterial,Scene,SphereGeometry} from 'three'
import {SlimCabin,thinned,solidLayer,glassLayer} from '../src/slim.js'

const layer=(o,n)=>!!(o.layers.mask&1<<n)
function cabin(){
  const scene=new Scene(),driver=new Group(),dash=new Mesh(new SphereGeometry(.15,48,32),new MeshBasicMaterial())
  driver.name='Driver'
  const helmet=new Mesh(new SphereGeometry(.15,48,32),new MeshBasicMaterial())
  const glass=new Mesh(new SphereGeometry(.15,8,8),new MeshBasicMaterial({transparent:true}))
  driver.add(helmet);scene.add(driver,dash,glass)
  return {scene,helmet,dash,glass}
}
test('close points join, and no triangle is left without its three corners',()=>{
  const g=new SphereGeometry(.15,64,48),kept=thinned(g.index.array,g.attributes,.015)
  assert.ok(kept.length>300&&kept.length<g.index.count*.7)
  assert.equal(kept.length%3,0)
  for(let i=0;i<kept.length;i+=3)assert.equal(new Set(kept.slice(i,i+3)).size,3)
  assert.ok(Math.max(...kept)<g.attributes.position.count)
})
test('only the crew gets lighter, and leaving the headset gives every triangle back',()=>{
  const {scene,helmet,dash}=cabin(),full=helmet.geometry,plain=dash.geometry,slim=new SlimCabin({scene})
  assert.ok(helmet.geometry.index.count<full.index.count)
  assert.equal(helmet.geometry.attributes.position,full.attributes.position)
  assert.equal(dash.geometry,plain)
  slim.restore()
  assert.equal(helmet.geometry,full)
})
test('the glass goes after the road, also when it appears along the way',()=>{
  const {scene,dash,glass}=cabin(),slim=new SlimCabin({scene})
  slim.sort()
  assert.deepEqual([layer(dash,solidLayer),layer(dash,glassLayer)],[true,false])
  assert.deepEqual([layer(glass,solidLayer),layer(glass,glassLayer)],[false,true])
  dash.material.transparent=true
  slim.sort()
  assert.deepEqual([layer(dash,solidLayer),layer(dash,glassLayer)],[false,true])
  // The page still sees all of it.
  assert.ok(layer(dash,0)&&layer(glass,0))
})
