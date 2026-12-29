import test from 'node:test'
import assert from 'node:assert/strict'
import {bogota} from '../src/cars/bogota/index.js'
import {headroom} from '../src/fieldCamera.js'

test('the camera steps back from buses and trucks, and only from them',()=>{
  for(const {id,chase,dynamics} of bogota){
    const big=dynamics.halfLength>2.7
    assert.equal(chase.distance>12,big,id)
    // The lights over the road start at 4.6 m; speed adds up to .18.
    assert.ok(chase.height+.18<4.6,id)
    assert.ok(chase.height>(big?3.8:1.6),id)
  }
})
test('the camera passes under the low bridge without a jump',()=>{
  assert.ok(headroom(-174,86.7,-2744,4.43)<3.5)
  assert.equal(headroom(-174,86.7,-2744,2.1),2.1)
  assert.equal(headroom(-174,95,-2744,4.43),4.43)
  let last=headroom(-134,86.7,-2744,4.43)
  assert.equal(last,4.43)
  for(let x=-134;x>=-174;x--){
    const h=headroom(x,86.7,-2744,4.43)
    assert.ok(last-h<.08);last=h
  }
})
