import test from 'node:test'
import assert from 'node:assert/strict'
import {Group} from 'three'
import {PopUps} from '../src/cars/bogota/popups.js'

const make=()=>{
  const lids=new Group(),lamps=new Group()
  return {lids,lamps,rig:new PopUps([.735,-1.435,.5,.142],lids,lamps)}
}
test('the lids travel both ways on the clock they are given and hold still in a pause',()=>{
  const {rig,lids,lamps}=make()
  rig.follow(false,10)
  assert.equal(rig.open,0)
  let last=0
  for(let t=10;t<10.5;t+=.05){
    rig.follow(true,t+.05)
    assert.ok(rig.open>last&&rig.open<1)
    last=rig.open
  }
  rig.follow(true,10.5)
  const held=rig.open
  rig.follow(false,10.5)
  assert.equal(rig.open,held)
  for(let t=10.6;t<11.6;t+=.1)rig.follow(true,t)
  assert.equal(rig.open,1)
  assert.equal(lids.rotation.x,.5)
  assert.equal(lamps.position.y,.142)
  rig.follow(false,11.7)
  assert.ok(rig.open<1&&rig.open>0)
  for(let t=11.8;t<12.7;t+=.1)rig.follow(false,t)
  assert.equal(rig.open,0)
  assert.equal(Math.abs(lids.position.y)+Math.abs(lids.position.z),0)
})
test('without a clock, or after a cut either way, the lids are already where the switch says',()=>{
  const {rig}=make()
  rig.follow(true)
  assert.equal(rig.open,1)
  rig.follow(false,5)
  assert.equal(rig.open,0)
  rig.follow(true,40)
  assert.equal(rig.open,1)
  rig.follow(false,12)
  assert.equal(rig.open,0)
})
