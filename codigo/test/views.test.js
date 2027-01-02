import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,DirectionalLight, Object3D, PerspectiveCamera, BufferAttribute, Vector2, Vector3} from 'three'
import {Controls} from '../src/controls.js'
import {lookBack} from '../src/lookBack.js'
import {Course} from '../src/scenery.js'
import {shadowWindow} from '../src/daylight.js'
import {RallyRenderer} from '../src/render.js'
import {DrivingMirrors} from '../src/rearview.js'
import {cars} from '../src/cars/index.js'
import {Vehicle, neutralInput} from '../src/physics.js'
import {stages} from '../src/stages.js'
import {selectView,insideMode,perch} from '../src/drivingViews.js'

function install(t,key,value) {
  const saved = Object.getOwnPropertyDescriptor(globalThis,key)
  Object.defineProperty(globalThis,key,{value,configurable:true})
  t.after(() => {
    if (saved) Object.defineProperty(globalThis,key,saved)
    else delete globalThis[key]
  })
}

test('keys support held pedals, single shifts, individual camera presses and loss of focus', t => {
  const events = new EventTarget()
  install(t,'window',events)
  const actions = []
  const controller = new Controls(code => actions.push(code))
  const key = (code,repeat=false) => events.dispatchEvent(Object.assign(new Event('keydown'),{code,repeat}))
  key('ArrowUp')
  key('KeyA')
  key('KeyE')
  key('KeyE',true)
  assert.deepEqual(controller.read(),{...neutralInput(),gas:1,turn:-1,shift:1,simple:true})
  assert.equal(controller.read().shift,0)
  for (let i=0; i<3; i++) {
    key('KeyC')
    key('KeyC',true)
    events.dispatchEvent(Object.assign(new Event('keyup'),{code:'KeyC'}))
  }
  assert.equal(actions.filter(k=>k==='KeyC').length,3)
  key('KeyX')
  assert.ok(controller.lookingBack)
  events.dispatchEvent(Object.assign(new Event('keyup'),{code:'KeyX'}))
  assert.ok(!controller.lookingBack)
  key('KeyX')
  events.dispatchEvent(new Event('blur'))
  assert.ok(!controller.lookingBack)
  assert.deepEqual(controller.read(),{...neutralInput(),simple:true})
})

test('a standard controller supplies analog input and disconnect clears its held state', t => {
  const events = new EventTarget()
  install(t,'window',events)
  const pad = {
    index: 1, mapping: 'standard', axes: [.545],
    buttons: Array.from({length:16},()=>({pressed:false,value:0}))
  }
  install(t,'navigator',{getGamepads:()=>[null,pad]})
  const actions = []
  const controller = new Controls(code=>actions.push(code))
  pad.buttons[2].pressed = true
  pad.buttons[7].value = .7
  pad.axes[3] = .71
  controller.poll()
  controller.poll()
  assert.deepEqual(actions,['KeyC'])
  const input = controller.read()
  assert.equal(input.gas,.7)
  assert.equal(input.analog,true)
  assert.ok(controller.lookingBack)
  assert.ok(Math.abs(input.turn-.5) < 1e-6)
  events.dispatchEvent(Object.assign(new Event('gamepaddisconnected'),{gamepad:pad}))
  assert.equal(actions.at(-1),'Blur')
  assert.ok(!controller.lookingBack)
  // Arcade on Auto waits for the next key before it takes over from the pad.
  assert.deepEqual(controller.read(),{...neutralInput(),simple:false})
  events.dispatchEvent(Object.assign(new Event('keydown'),{code:'KeyW'}))
  assert.equal(controller.read().simple,true)
})

test('stage hints follow deliberate input including the controller camera, recovery and restart buttons',t=>{
  const events=new EventTarget(),actions=[]
  const pad={index:0,mapping:'standard',axes:[.08,0,0,0],
    buttons:Array.from({length:16},()=>({pressed:false,value:0}))}
  install(t,'window',events)
  install(t,'navigator',{getGamepads:()=>[pad]})
  const input=new Controls(code=>actions.push(code))
  const key=code=>events.dispatchEvent(Object.assign(new Event('keydown'),{code}))
  key('ArrowUp')
  input.poll()
  assert.equal(input.device,'arrows')
  key('KeyC')
  assert.equal(input.device,'arrows')
  pad.buttons[7].value=.65
  input.poll()
  assert.equal(input.device,'pad')
  key('KeyW')
  input.poll()
  assert.equal(input.device,'keyboard')
  for(const [index,code] of [[2,'KeyC'],[3,'Backspace'],[8,'KeyR'],[9,'Escape'],[4,'KeyQ'],[5,'KeyE']]){
    const previous=actions.length
    pad.buttons[index].pressed=true
    input.poll();input.poll()
    assert.equal(input.device,'pad')
    assert.deepEqual(actions.slice(previous),[code])
    pad.buttons[index].pressed=false
    input.poll()
  }
  events.dispatchEvent(Object.assign(new Event('gamepaddisconnected'),{gamepad:pad}))
  assert.equal(input.device,'keyboard')
})

test('looking back follows a tilted car and both interior views use the rear glass',()=>{
  const c=new PerspectiveCamera(),car=new Object3D()
  car.position.set(-68,31,5)
  car.rotation.set(.16,-1.7,-.12,'YXZ')
  assert.equal(lookBack(0),lookBack(3))
  assert.ok(lookBack(0).rearCabin)
  for(const entry of cars){
    const v=new Vehicle(stages[0],entry.dynamics)
    v.pitch=.021
    v.roll=-.037
    for(const mode of [0,1,3]){
      lookBack(mode).place(c,car,v)
      const direction=c.getWorldDirection(new Vector3()).applyQuaternion(car.quaternion.clone().invert())
      assert.ok(direction.z>.96)
      const local=car.worldToLocal(c.position.clone())
      // The Sport's cabin sits further aft of its own axle midpoint.
      const seat=local.z-perch(entry.dynamics.loads?.key).driver[2]
      assert.ok(Math.abs(local.x)<.1&&local.y>1)
      if(mode===1)assert.ok(local.z>(entry.pickup?2.36:2))
      else if(entry.pickup)assert.ok(local.z>.07&&local.z<.22,'the cab lens must be forward of the bed and its headboard')
      else assert.ok(seat>(entry.rearEngine?.29:.34)&&seat<.49)
    }
  }
})

test('the reverse chase lens retracts before a wall and extends once it is broken',()=>{
  const course=new Course(()=>0),world={course,ground:course.ground}
  const prop=course.box({x:0,y:0,z:-3.24},6,.36,4,0,'concrete')
  const c=new PerspectiveCamera(),car=new Object3D()
  const v=new Vehicle(stages[1],cars[3].dynamics,undefined,course)
  lookBack(2).place(c,car,v,world)
  assert.ok(c.position.z> -3&&c.position.z<-.4)
  v.cleared.add(prop.id)
  lookBack(2).place(c,car,v,world)
  assert.ok(c.position.z< -5)
  assert.ok(c.getWorldDirection(new Vector3()).z>.95)
})

test('all four views can be selected individually or cycled, both onboard seats sound inside',()=>{
  assert.deepEqual([0,1,2,3].map(i=>selectView('KeyC',i)),[1,2,3,0])
  assert.deepEqual([1,2,3,4].map(i=>selectView('Digit'+i,0)),[0,1,2,3])
  assert.equal(selectView('Digit5',0),null)
  assert.deepEqual([0,1,2,3].map(insideMode),[0,1,2,0])
})

test('cockpit, hood, chase and shoulder cameras move between distinct positions without moving the car', () => {
  // Run the real camera placement logic. Stub only the browser/GPU drawing
  // and scene assets, leaving the Three.js transforms and vehicle intact.
  const car = cars[0], vehicle = new Vehicle(stages[0],car.dynamics)
  vehicle.recover(180)
  const body = new Object3D(), seen = [], reflected = [], captures = []
  const mirrors=new DrivingMirrors(false)
  const scene=new Scene()
  scene.add(body)
  const optics={frame:body,centre:{point:[0,1.25,-.17],down:.078,fov:12.5},
    door:{point:[-.836,1.045,-.605],down:.12,out:.198,fov:18.5}}
  const cam = new PerspectiveCamera(60,16/9,.13,1500)
  const renderer = Object.assign(Object.create(RallyRenderer.prototype),{
    car, cam, mirrors, scene, frame:0, quality:'high',
    ext:{root:body,mirrors:optics,update(){}}, marker:new Object3D(),
    world:{update(){},reflect(r,c,s){reflected.push([c===cam,s])},rearView(active){captures.push(active)}},
    cockpit:{update(view){seen.push(view)}},
    illumination:{sample(){return vehicle.climate}},
    roadAhead:new Vector3(),sun:new DirectionalLight(),sunVector:new Vector3(-90,120,65),
    dust:{geometry:{attributes:{position:new BufferAttribute(new Float32Array(9),3)}}},
    r:{shadowMap:{},getRenderTarget(){return null},setRenderTarget(){},render(){},clear(){},clearDepth(){}}
  })
  renderer.aimSun=shadowWindow(renderer.sun,renderer.sunVector,new Vector2())
  const positions = []
  const before = vehicle.view
  for (const mode of [0,1,2,3,0]) {
    renderer.draw(vehicle,mode,1/60)
    assert.deepEqual(reflected[positions.length],[true,vehicle.s])
    assert.equal(body.visible,mode===1||mode===2)
    const position = body.worldToLocal(cam.position.clone())
    assert.ok(position.toArray().every(Number.isFinite))
    assert.ok(cam.projectionMatrix.elements.every(Number.isFinite))
    positions.push(position)
  }
  assert.deepEqual(seen.map(v=>v.shoulder),[false,true,false])
  assert.deepEqual(captures,[true,false,true,false,true,false])
  const [cockpit,hood,chase,shoulder,returned] = positions
  assert.ok(Math.abs(shoulder.x)<.09 && shoulder.y>1.21 && shoulder.z>cockpit.z+.35)
  assert.ok(cockpit.x < 0 && cockpit.y > 1)
  assert.ok(hood.z < cockpit.z && hood.y < cockpit.y)
  assert.ok(chase.z > 3 && chase.y > cockpit.y)
  assert.ok(cockpit.distanceTo(returned) < 1e-6)
  let back
  renderer.ext.update=view=>{back=view.rearCabin}
  renderer.draw(vehicle,2,1/60,1,lookBack(0))
  assert.ok(back&&body.visible)
  assert.ok(body.worldToLocal(cam.position.clone()).z>.35)
  renderer.draw(vehicle,0,1/60)
  assert.ok(!back&&!body.visible)
  assert.ok(cockpit.distanceTo(body.worldToLocal(cam.position.clone()))<1e-6)
  mirrors.dispose()
  assert.deepEqual(vehicle.view,before)
  renderer.draw(vehicle,2,1/60,1,lookBack(2))
  vehicle.yaw+=1.2
  renderer.draw(vehicle,2,1/60)
  assert.ok(Math.abs(renderer.chaseHeading-stages[0].sample(vehicle.s).heading-vehicle.yaw)<1e-4)
})
