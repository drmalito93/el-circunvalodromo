import {test} from 'node:test'
import assert from 'node:assert/strict'
import {WheelSetup,WheelReader,knownProfile,hatWay,setupSteps,usbIds} from '../src/wheel.js'
import {ForceWheel,HandForce,level,lights} from '../src/forceWheel.js'
import {Controls} from '../src/controls.js'
import {Vehicle,neutralInput,stepSize} from '../src/physics.js'
import {RallyTape} from '../src/replay.js'
import {cars} from '../src/cars/index.js'
import {stages} from '../src/stages.js'
import {driverInput} from '../tools/pilot.js'

const g29='G29 Driving Force Racing Wheel (Vendor: 046d Product: c24f)',gt='Driving Force GT (Vendor: 046d Product: c29a)'
const pad=(id=gt,axes=[0,1,1,1],n=16)=>({id,mapping:'',index:0,axes:[...axes],buttons:Array.from({length:n},()=>({pressed:false,value:0}))})
const dynamics=cars[0].dynamics,road=stages[0]

test('the setup learns a wheel with its own axis order, inverted pedals and buttons',()=>{
  const p=pad(gt,[0,1,1,-1]),setup=new WheelSetup([p])
  const move=(axis,...values)=>values.forEach(v=>{p.axes[axis]=v;setup.watch([p])})
  move(0,-.05,-.1,-.2);assert.equal(setup.step,'gas')
  move(0,-.4,0)
  assert.equal(setup.step,'gas')
  move(3,-.5,0,1);assert.equal(setup.step,'gas','not before the pedal comes back')
  move(3,.4,-1);assert.equal(setup.step,'brake')
  move(1,.5,-1,0,1);assert.equal(setup.step,'up')
  for(let i=0;!setup.done;i++){
    if(setup.step==='hand'){setup.next([p]);continue}
    p.buttons[i].pressed=true;setup.watch([p]);p.buttons[i].pressed=false;setup.watch([p])
  }
  const {profile}=setup
  assert.deepEqual(profile.turn,{pad:gt,axis:0,sign:-1})
  assert.deepEqual(profile.gas,{pad:gt,axis:3,rest:-1,full:1})
  assert.deepEqual(profile.brake,{pad:gt,axis:1,rest:1,full:-1})
  assert.equal(profile.buttons.hand,undefined)
  assert.equal(Object.keys(profile.buttons).length,setupSteps.length-4)
  p.axes=[-.5,1,1,1]
  const now=new WheelReader().read([p],profile)
  assert.deepEqual([now.turn,now.gas,now.brake],[.5,1,0])
})
test('two pedals on one centred axis can both be learned',()=>{
  const p=pad(gt,[0,0]),setup=new WheelSetup([p])
  const move=(axis,...values)=>values.forEach(v=>{p.axes[axis]=v;setup.watch([p])})
  move(0,.3);move(1,-.6,-.95,0);move(1,.6,.95,0)
  assert.equal(setup.step,'up')
  assert.deepEqual([setup.profile.gas.full,setup.profile.brake.full],[-.95,.95])
})
test('a G29 is known in Chromium and a pedal that never reported stays up',()=>{
  assert.deepEqual(usbIds('046d-c24f-G29'),{vendor:0x46d,product:0xc24f})
  assert.equal(knownProfile(gt,true),null)
  assert.equal(knownProfile(g29,false),null)
  const profile=knownProfile(g29,true),p=pad(g29,[0,0,0,0,0,0,0,0,0,0],25),reader=new WheelReader()
  assert.equal(reader.read([p],profile).gas,0)
  p.axes=[.25,1,-1,0,0,1,0,0,0,9/7]
  const now=reader.read([p],profile)
  assert.deepEqual([now.turn,now.gas,now.brake],[.25,1,0])
  reader.presses([p],profile)
  p.buttons[4].pressed=true;p.axes[9]=-1
  assert.deepEqual(reader.presses([p],profile).sort(),['ArrowUp','KeyE'])
  assert.deepEqual(reader.presses([p],profile),[])
  assert.equal(hatWay({axes:Array(9).fill(0).concat(9/7)}),null)
})
test('the wheel takes over only when moved and gives way to the keyboard',()=>{
  const listeners={},p=pad(g29,[.2,1,1,0,0,1,0,0,0,9/7],25)
  globalThis.window={addEventListener:(name,f)=>{listeners[name]=f}}
  Object.defineProperty(globalThis,'navigator',{configurable:true,value:{getGamepads:()=>pads}})
  let pads=[p]
  const seen=[],c=new Controls(code=>seen.push(code))
  c.wheels={[g29]:knownProfile(g29,true)}
  c.poll();assert.equal(c.device,'keyboard');assert.equal(c.read().wheel,undefined)
  p.axes[0]=.3;c.poll()
  const a=c.read();assert.equal(c.device,'wheel');assert.deepEqual([a.turn,a.wheel,a.gas],[.3,true,0])
  listeners.keydown({code:'KeyD',target:{},preventDefault(){}})
  c.poll();assert.equal(c.device,'keyboard');assert.equal(c.read().turn,1)
  p.axes[0]=.5;c.poll();assert.equal(c.device,'wheel')
  pads=[];c.poll();assert.equal(c.device,'keyboard');assert.ok(seen.includes('Blur'))
})
test('a real wheel keeps full lock at speed, answers in proportion and replays the same',()=>{
  const v=new Vehicle(road,dynamics)
  v.u=25
  for(let i=0;i<60;i++)v.advance({...neutralInput(),turn:.1,analog:true,wheel:true},{})
  assert.ok(Math.abs(v.steer-.1*dynamics.maxSteer)<.004,v.steer)
  const tape=new RallyTape(),w=new Vehicle(road,dynamics)
  tape.advance(w,{...neutralInput(),turn:.1,analog:true},{});tape.advance(w,{...neutralInput(),turn:.1,analog:true,wheel:true},{})
  assert.equal(tape.chapters[0].inputs.length,2)
})

const report=reportId=>({outputReports:[{reportId,items:[{reportSize:8,reportCount:7}]}]})
function device(productId){
  return {vendorId:0x46d,productId,opened:false,collections:[report(0)],sent:[],
    async open(){this.opened=true},async sendReport(id,data){this.sent.push([...data])}}
}
const rest=()=>new Promise(done=>setTimeout(done))
test('Force Feedback speaks the classic Logitech commands',async()=>{
  const d=device(0xc24f),wheel=new ForceWheel({getDevices:async()=>[d],requestDevice:async()=>[d]})
  wheel.degrees=900
  assert.equal(await wheel.resume(),true)
  assert.deepEqual(d.sent,[[0xf5,0,0,0,0,0,0],[0x13,0,0,0,0,0,0],[0xf8,0x81,0x84,3,0,0,0]])
  d.sent.length=0
  wheel.push(.5);wheel.push(.6);wheel.push(-1);await rest()
  assert.deepEqual(d.sent,[[0x11,8,level(.5),0x80,0,0,0],[0x11,8,255,0x80,0,0,0]],'only the newest one waits')
  d.sent.length=0
  wheel.revs(1);wheel.stop();await rest()
  assert.deepEqual(d.sent.at(-1),[0xf8,0x12,0,0,0,0,0])
  assert.ok(d.sent.some(x=>x[0]===0x13))
  assert.deepEqual([level(0),level(1),level(-1),level(9)],[128,1,255,1])
  assert.deepEqual([lights(.5),lights(.73),lights(1)],[0,1,31])
  d.sent.length=0;wheel.release();await rest()
  assert.equal(d.sent[0][0],0x13)
})
test('the test finds the direction of the motor, or that it has no power',async()=>{
  for(const way of [1,-1,0]){
    const d=device(0xc29a),wheel=new ForceWheel({getDevices:async()=>[d]})
    let at=0
    const send=d.sendReport
    d.sendReport=async function(id,data){await send.call(this,id,data);if(data[0]===0x11)at+=way*(128-data[2])/800}
    await wheel.resume()
    assert.equal(wheel.trusted,false)
    assert.equal(await wheel.test(()=>at,rest),way?'ready':'still')
    assert.equal(wheel.trusted,!!way)
    if(way)assert.equal(wheel.sign,way)
    assert.equal(d.sent.at(-1)[0],0x13)
  }
})
test('basic and PlayStation modes are told apart, and the mode change is sent',async()=>{
  const d=device(0xc294),wheel=new ForceWheel({requestDevice:async()=>[d]})
  assert.equal(await wheel.ask(),'plain')
  assert.equal(await wheel.goNative('dfgt'),true)
  assert.deepEqual(d.sent,[[0xf8,0x0a,0,0,0,0,0],[0xf8,9,3,1,0,0,0]])
  assert.equal(await new ForceWheel({requestDevice:async()=>[device(0xc260)]}).ask(),'playstation')
  assert.equal(await new ForceWheel({requestDevice:async()=>[]}).ask(),'none')
})
test('the road pulls the wheel back to centre and a loose wheel settles',()=>{
  // A small wheel with the motor of a G29 and its friction, let go at speed.
  for(const speed of [8,12]){
    const v=new Vehicle(road,dynamics),hands=new HandForce()
    for(let i=0;i<120*40&&v.u<speed-.3;i++)v.advance(driverInput(v,speed),{})
    const lock=450*Math.PI/180,inertia=.045,h=stepSize/8
    let angle=.6,rate=0,force=0,late=0,most=0
    for(let i=0;i<120*4;i++){
      // The motor hears from the game 60 times a second, one frame late.
      if(i%2===0){force=late;late=hands.next(v,{turn:angle/lock,strength:.7,road:0},i*stepSize,1/60)}
      for(let n=0;n<8;n++){
        rate+=(2.1*force-.03*rate)/inertia*h
        rate=Math.sign(rate)*Math.max(0,Math.abs(rate)-.12/inertia*h)
        angle+=rate*h
      }
      v.advance({...neutralInput(),turn:angle/lock,gas:.2,analog:true,wheel:true},{})
      if(i>360)most=Math.max(most,Math.abs(angle))
    }
    assert.ok(most<.3,speed+' '+most)
    assert.ok(Math.abs(rate)<1.5,speed+' keeps swinging '+rate)
  }
})
