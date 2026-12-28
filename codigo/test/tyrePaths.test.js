import {test} from 'node:test'
import assert from 'node:assert/strict'
import {TyrePaths} from '../src/world/tyrePaths.js'
import {Vehicle} from '../src/physics.js'
import {cars} from '../src/cars/index.js'
import {stages} from '../src/stages.js'
import {followRoad} from '../src/suspension.js'

function rig(stage){
  const paths=new TyrePaths()
  const v=new Vehicle(stages[stage],cars[0].dynamics)
  const move=(s,dt=.08)=>{
    v.s=s;v.elapsed+=dt
    // Each synthetic sample represents a wheel settled at the new point.
    for(const t of v.tyres)t.initialized=false
    followRoad(v,v.track.sample(s),0)
    paths.update(v.s,v.view)
  }
  function tap(s,tyre=0){
    const idx=4*((Math.round(s*10)&1023)+tyre*1024)
    const [x,birth,scuff,spray]=paths.data.subarray(idx,idx+4)
    return {x,birth,scuff,spray}
  }
  v.u=16
  for(const t of v.tyres)t.speed=t.vx=16
  return {paths,v,move,tap}
}
test('all four traces follow the loaded tyre patches on wet gravel and cross a texture seam',()=>{
  const {v,paths,move,tap}=rig(1)
  v.offset=.08
  move(100)
  move(101.6)
  move(103.2)
  move(104.8)
  for(let i=0;i<4;i++){
    for(const s of [102.3,102.4,102.5]){
      const {x,birth,scuff,spray}=tap(s,i)
      assert.ok(Math.abs(x-.08-v.tyres[i].arm)<1e-5)
      assert.ok(scuff>.38&&spray>.31)
      assert.ok(birth>0&&birth<=v.elapsed)
    }
  }
  assert.ok(tap(102.5,1).birth>tap(102.5).birth)
  paths.dispose()
})
test('locking just the rear pair leaves rubber on dry asphalt, with no liquid trail',()=>{
  const {v,paths,move,tap}=rig(2)
  for(const t of v.tyres)if(!t.front)t.speed=0
  move(100)
  move(103.2)
  for(let i=0;i<4;i++){
    const {birth,scuff,spray}=tap(101.6,i)
    assert.ok(birth>=0)
    assert.equal(spray,0)
    if(v.tyres[i].front)assert.equal(scuff,0)
    else assert.ok(scuff>.85)
  }
  paths.dispose()
})
test('a recovery has no connecting line, and reusing a road section clears old traces in either direction',()=>{
  const {paths,move,v,tap}=rig(1)
  move(64);move(66)
  assert.ok(tap(66).birth>0)
  v.recover(80);move(80)
  assert.ok(tap(72).birth<0)
  for(let s=81;s<140;s++)move(s)
  assert.ok(tap(168.4).birth<0)
  for(let s=139;s>102;s--)move(s)
  assert.ok(tap(66).birth<0)
  move(100);move(98)
  assert.ok(tap(100).birth>=0)
  v.elapsed=0;move(0)
  assert.ok(tap(100).birth<0)
  paths.dispose()
})
