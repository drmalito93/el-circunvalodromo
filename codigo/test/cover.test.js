import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {bend,relief,unpackCover} from '../src/circunvalar/title.js'

const file=await readFile(new URL('../public/circunvalar/titulo.bin',import.meta.url))
const {place,distances}=unpackCover(file.buffer.slice(file.byteOffset,file.byteOffset+file.length))

test('the picture of the cover reaches the edges of tall and wide windows',()=>{
  const [left,low]=bend(0,0),[right,high]=bend(1,1),deg=180/Math.PI
  assert.ok(left*deg<=-61.9&&right*deg>=39.9&&low*deg<=-46.9&&high*deg>=46.9)
  assert.ok(Math.abs(bend(.5,.5)[1])<1e-9)
})

test('the car of the cover stands on the road in front of the camera',()=>{
  assert.equal(distances.length,place.ancho*place.alto)
  const p=relief(place,distances).attributes.position,[x,,z]=place.ojo
  assert.ok(Math.abs(Math.hypot(x,z)-6)<.01)
  // The point that the camera sees on the ground beneath the middle of the car.
  const near=[]
  for(let i=0;i<p.count;i++)if(Math.hypot(p.getX(i),p.getZ(i))<.9)near.push(p.getY(i))
  assert.ok(near.length>20)
  for(const y of near)assert.ok(Math.abs(y)<.08,'road at '+y)
})

test('the towers stay far behind the car',()=>{
  const p=relief(place,distances).attributes.position
  let far=0
  for(let i=0;i<p.count;i++)if(Math.hypot(p.getX(i),p.getY(i),p.getZ(i))>300)far++
  assert.ok(far>p.count*.3)
})
