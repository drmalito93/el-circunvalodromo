import test from 'node:test'
import assert from 'node:assert/strict'
import {Matrix4,Object3D,PerspectiveCamera,Vector3} from 'three'
import {setDepth,straighten,carryOn,headsetDetail} from '../src/vr.js'
import {HeadsetPads} from '../src/vrInput.js'
import {visibleRows} from '../src/vrPanel.js'
import {presets} from '../src/detail.js'

const near=(a,b,slack=1e-6)=>assert.ok(Math.abs(a-b)<slack,`${a} is not ${b}`)

test('each scene gets its own depth without touching the lens', () => {
  const lens=new PerspectiveCamera(97,.9,.1,1000),wanted=new PerspectiveCamera(97,.9,.03,12)
  setDepth(lens.projectionMatrix,.03,12)
  wanted.projectionMatrix.elements.forEach((n,i)=>near(lens.projectionMatrix.elements[i],n))
})

test('centring takes the place and bearing of the head, and keeps its tilt', () => {
  const head=new Object3D()
  head.position.set(1.2,.3,-2)
  head.rotation.set(-.4,.9,.1,'YXZ')
  head.updateMatrix()
  const seen=straighten(head.matrix).multiply(head.matrix)
  near(new Vector3().setFromMatrixPosition(seen).length(),0)
  const ahead=new Vector3(0,0,-1).transformDirection(seen)
  near(ahead.x,0)
  near(ahead.y,Math.sin(-.4))
  assert.ok(ahead.z<0)
})

test('the car carries on between two steps of the physics', () => {
  const car=new Object3D()
  car.rotation.y=-Math.PI/2
  near(carryOn(car,{u:20,v:0,rate:.5},.005),.0025)
  near(car.position.x,.1)
  near(car.position.z,0)
  // Heading grows to the right, against the angle of Three.js.
  near(new Vector3(0,0,-1).applyQuaternion(car.quaternion).z,Math.sin(.0025))
  const still=new Object3D()
  assert.equal(carryOn(still,{u:20,excursion:{}},.005),0)
  near(still.position.length(),0)
})

test('flat picture effects stay out of the headset, and Auto draws less', () => {
  const chosen=headsetDetail(presets.ultra,false)
  assert.equal(chosen.effects,'medium')
  assert.equal(chosen.reflections,'low')
  assert.equal(chosen.plants,'ultra')
  assert.equal(headsetDetail(presets.high,true).plants,'medium')
  assert.equal(headsetDetail(presets.high,true,1).plants,'low')
  assert.deepEqual(headsetDetail(presets.minimum,true),presets.minimum)
})

const pad=(handedness,{down=[],axes=[0,0,0,0]}={})=>({handedness,gamepad:{axes,
  buttons:Array.from({length:6},(_,i)=>({pressed:down.includes(i),value:+down.includes(i)}))}})

test('the triggers are pedals on the road and choose in the menus', () => {
  const pads=new HeadsetPads()
  pads.read([pad('left'),pad('right')],true,0)
  assert.deepEqual(pads.read([pad('left',{axes:[0,0,-1,0]}),pad('right',{down:[0,4]})],true,10),[])
  assert.deepEqual(pads.input,{gas:1,brake:0,turn:-1,hand:true})
  // Still held as the pause menu opens: it must not choose anything.
  assert.deepEqual(pads.read([pad('left'),pad('right',{down:[0,5]})],true,20),['Escape'])
  assert.deepEqual(pads.read([pad('left'),pad('right',{down:[0]})],false,30),[])
  assert.equal(pads.input.gas,0)
  pads.read([pad('right')],false,40)
  assert.deepEqual(pads.read([pad('right',{down:[0]})],false,50),['Enter'])
})

test('a stick held in a menu moves once, waits and then repeats', () => {
  const pads=new HeadsetPads(),down=[pad('left',{axes:[0,0,0,1]})]
  assert.deepEqual(pads.read(down,false,0),['ArrowDown'])
  assert.deepEqual(pads.read(down,false,200),[])
  assert.deepEqual(pads.read(down,false,430),['ArrowDown'])
  assert.deepEqual(pads.read(down,false,500),[])
  assert.deepEqual(pads.read(down,false,580),['ArrowDown'])
})

test('a long menu shows the rows around the chosen one', () => {
  const rows=Array.from({length:12},(_,i)=>({on:i===10}))
  assert.deepEqual([visibleRows(rows,6).from,visibleRows(rows,6).rows.length],[6,6])
  assert.deepEqual([visibleRows(rows.slice(0,3),6).from,visibleRows(rows.slice(0,3),6).rows.length],[0,3])
})
