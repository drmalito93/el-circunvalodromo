import {test} from 'node:test'
import assert from 'node:assert/strict'
import {BoxGeometry,Group,Mesh,MeshBasicMaterial,Texture,WebGLRenderTarget} from 'three'
import {CarCache} from '../src/carCache.js'

function observe(...items){
  let calls=0
  for(const item of items)item.addEventListener('dispose',()=>calls++)
  return ()=>calls
}
test('garage keeps recent choices and releases only unshared assets, including late workshop fittings',async()=>{
  const models=new CarCache(3)
  const glass=new WebGLRenderTarget(128,64).texture,sky=new Texture()
  const axle=new BoxGeometry(),alloy=new MeshBasicMaterial()
  const entries=Array.from({length:5},()=>({
    exterior:()=>{const root=new Group();root.add(new Mesh(axle,alloy));return {root}},
    cockpit:()=>({scene:new Group().add(new Mesh(new BoxGeometry(),new MeshBasicMaterial({map:glass,envMap:sky})))})
  }))
  const shared=observe(glass,sky,axle,alloy)
  const choose=async i=>{
    const pair=await models.load(entries[i])
    models.select(entries[i],pair)
    return pair
  }
  const first=await choose(0),second=await choose(1)
  const bay=new Group(),panel=new Mesh(new BoxGeometry(),new MeshBasicMaterial({map:new Texture()}))
  bay.add(panel,panel.clone())
  second[0].root.add(bay)
  const fittings=observe(panel.material,panel.material.map,panel.geometry)
  const mirror=second[1].scene.children[0]
  const window=observe(mirror.geometry,mirror.material)
  await choose(2)
  assert.equal(await choose(0),first)
  await choose(3)
  assert.equal(fittings(),3)
  assert.equal(window(),2)
  assert.equal(await choose(0),first)
  assert.notEqual(await choose(1),second)
  assert.equal(shared(),0)
  assert.equal(models.models.size,3)
})
test('a failed load can be retried without losing the car being driven',async()=>{
  const garage=new CarCache(1),entry={cockpit:()=>({scene:new Group()}),exterior:()=>({root:new Group()})}
  const picked=await garage.load(entry)
  garage.select(entry,picked)
  let attempts=0
  const another={...entry,exterior:async()=>{if(!attempts++)throw Error('load failed');return entry.exterior()}}
  await assert.rejects(garage.load(another),/load failed/)
  assert.equal(await garage.load(entry),picked)
  assert.ok((await garage.load(another))[0].root.isGroup)
})
