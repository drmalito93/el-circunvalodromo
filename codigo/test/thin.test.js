import assert from 'node:assert/strict'
import test from 'node:test'
import {takeThin} from '../src/circunvalar/thin.js'

// Quads standing along x: [length, height, base]
const strip=quads=>{
  const position=[],index=[]
  for(const [long,high,y] of quads){
    const v=position.length/3
    position.push(0,y,0,long,y,0,long,y+high,0,0,y+high,0)
    index.push(v,v+1,v+2,v,v+2,v+3)
  }
  return {position:new Float32Array(position),index:new Uint16Array(index)}
}

test('kerbs leave the long reach, walls and poles keep it',()=>{
  const kerbs=Array.from({length:100},()=>[2.4,.17,0]),wall=[8,3,0],pole=[.2,7,0]
  const {position,index}=strip([...kerbs,wall,pole]),split=takeThin({tier:'ground',sheet:'b',position},index)
  assert.equal(split.thin.length,600)
  assert.deepEqual(split.rest,[...index.slice(600)])
})

test('the ground itself and small groups are never split',()=>{
  const {position,index}=strip(Array.from({length:100},()=>[2.4,.17,0]))
  assert.equal(takeThin({tier:'ground',sheet:'a',position},index),null)
  assert.equal(takeThin({tier:'mark',sheet:'b',position},index),null)
  assert.equal(takeThin({tier:'near',sheet:'b',position},index.slice(0,60)),null)
})
