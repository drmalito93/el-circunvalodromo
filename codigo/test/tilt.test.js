import test from 'node:test'
import assert from 'node:assert/strict'
import {wheelAngle,wheelTurn,TiltWheel} from '../src/tilt.js'
import {Controls} from '../src/controls.js'
import {phrases} from '../src/spanish.js'
import {steeringChoice} from '../src/touch.js'

const near=(a,b,text)=>assert.ok(Math.abs(a-b)<1e-6,`${text}: ${a} is not ${b}`)

test('the phone steers toward its lower edge however the picture is turned',()=>{
  // Upright portrait, then flat on a table: the right edge goes down.
  near(wheelAngle(90,0,0),0,'upright')
  near(wheelAngle(0,20,0),20,'flat')
  near(wheelAngle(0,20,180),-20,'flat and upside down')
  // Sideways with the top of the phone on the left, its top edge rises
  // when the picture's right edge drops. The other way round it falls.
  near(wheelAngle(20,-60,90),20,'top on the left')
  near(wheelAngle(-20,60,-90),20,'top on the right')
  near(wheelAngle(-20,60,270),20,'top on the right, counted the other way')
  // Leaning the screen back or forward is not steering.
  for(const lean of [-85,-60,-30,-5])near(wheelAngle(0,lean,90),0,'lean '+lean)
})
test('a level phone goes straight and full lock comes before the picture flips',()=>{
  assert.equal(wheelTurn(.9),0)
  assert.equal(Math.abs(wheelTurn(-.9)),0)
  assert.equal(wheelTurn(18),1)
  assert.equal(wheelTurn(-50),-1)
  assert.ok(wheelTurn(9)>.4&&wheelTurn(9)<.55)
})
test('the wheel needs permission and a sensor that answers',async t=>{
  const saved=[globalThis.window,globalThis.DeviceOrientationEvent]
  t.after(()=>{[globalThis.window,globalThis.DeviceOrientationEvent]=saved})
  const target=globalThis.window=new EventTarget()
  const tell=(beta,gamma)=>target.dispatchEvent(Object.assign(new Event('deviceorientation'),{beta,gamma}))
  let turn=0
  const wheel=new TiltWheel(value=>{turn=value})
  globalThis.DeviceOrientationEvent=undefined
  assert.equal(await wheel.start(),'missing')
  globalThis.DeviceOrientationEvent={requestPermission:async()=>'denied'}
  assert.equal(await wheel.start(),'denied')
  globalThis.DeviceOrientationEvent={requestPermission:async()=>'granted'}
  let started=wheel.start()
  await new Promise(resolve=>setTimeout(resolve))
  // A browser without the sensor sends one empty event.
  tell(null,null)
  tell(0,40)
  assert.equal(await started,null)
  assert.equal(turn,1)
  wheel.stop()
  tell(0,-40)
  assert.equal(turn,0)
  globalThis.DeviceOrientationEvent={}
  started=wheel.start()
  tell(null,null)
  assert.equal(await started,'missing')
})
test('the question is available in Spanish',()=>{
  for(const [,text] of steeringChoice('tilt').matchAll(/>([^<>]*[a-z][^<>]*)</g))assert.ok(phrases[text],text)
})
test('fixed buttons steer like keys, the other two like a stick',()=>{
  const read=touch=>Controls.prototype.read.call({keys:new Set(),pending:0,touch:{gas:0,brake:0,hand:false,...touch}})
  assert.deepEqual([read({turn:-1,buttons:true})].map(a=>[a.turn,a.analog]),[[-1,false]])
  assert.deepEqual([read({turn:.4,buttons:false})].map(a=>[a.turn,a.analog]),[[.4,true]])
})
