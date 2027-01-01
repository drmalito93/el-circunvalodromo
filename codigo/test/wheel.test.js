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

test('a handbrake can be a lever on its own USB device and pulls in proportion',()=>{
  const lever=pad('USB Handbrake (Vendor: 1209 Product: 0001)',[0,-1,0],2),wheel=pad(gt),pads=[wheel,lever]
  const known={turn:{pad:gt,axis:0,sign:1},gas:{pad:gt,axis:3,rest:1,full:-1},brake:{pad:gt,axis:1,rest:1,full:-1},buttons:{up:{pad:gt,button:4},hand:{pad:gt,button:1}}}
  const setup=new WheelSetup(pads,known,'hand')
  const move=(...values)=>values.forEach(v=>{lever.axes[1]=v;setup.watch(pads)})
  wheel.axes[0]=.6;setup.watch(pads);assert.equal(setup.done,false,'the wheel does not count')
  move(-.5,.2)
  // Some levers click at the end of their travel.
  lever.buttons[0].pressed=true;move(.9);lever.buttons[0].pressed=false
  assert.equal(setup.done,false)
  move(0,-.98)
  assert.equal(setup.done,true)
  assert.deepEqual(setup.profile.buttons,{up:{pad:gt,button:4},hand:{pad:lever.id,axis:1,rest:-1,full:.9}})
  assert.equal(known.buttons.hand.button,1)
  const reader=new WheelReader(),at=v=>{lever.axes[1]=v;return reader.read(pads,setup.profile).hand}
  assert.deepEqual([at(-1),at(.9)],[0,1]);assert.ok(Math.abs(at(-.05)-.5)<.01)
  // A button still works, and a load cell that uses little of its scale too.
  const again=new WheelSetup(pads,known,'hand');lever.buttons[1].pressed=true
  assert.equal(again.watch(pads),true);assert.deepEqual(again.profile.buttons.hand,{pad:lever.id,button:1})
  lever.buttons[1].pressed=false;lever.axes[1]=0
  const cell=new WheelSetup(pads,known,'hand')
  for(const v of [.1,.3,.1,.01]){lever.axes[1]=v;cell.watch(pads)}
  assert.deepEqual(cell.profile.buttons.hand,{pad:lever.id,axis:1,rest:0,full:.3})
  const stop=hand=>{
    const v=new Vehicle(road,dynamics);v.u=20
    for(let i=0;i<120;i++)v.advance({...neutralInput(),hand},{})
    return v.u
  }
  assert.equal(stop(true),stop(1));assert.equal(stop(false),stop(0))
  assert.ok(stop(1)<stop(.25)&&stop(.25)<stop(0))
})
// A G920 that answers as the HID++ force feedback does, and remembers.
function talker({productId=0xc262,mute=false,gone=false,index=9}={}){
  const heard=new Set(),d={vendorId:0x46d,productId,opened:false,slots:[],orders:[],open:async()=>{d.opened=true},
    collections:[{usagePage:1,outputReports:[]},{usagePage:0xff43,outputReports:[{reportId:0x11},{reportId:0x12}]}],
    addEventListener:(name,f)=>heard.add(f),removeEventListener:(name,f)=>heard.delete(f),heard,
    async sendReport(reportId,data){
      assert.equal(data.length,reportId===0x12?63:19)
      const [to,feature,action,...v]=data,reply=new Uint8Array(data.length),say=(...x)=>reply.set([to,...x])
      assert.equal(to,0xff)
      d.orders.push([feature,action>>4,...v.slice(0,8)])
      if(mute)return
      if(feature===0)say(0,action,v[0]===0x81&&v[1]===0x23&&!gone?index:0)
      else if(action>>4===2){
        const slot=v[0]||d.slots.push(0)
        d.slots[slot-1]=v
        say(feature,action,slot)
      }else if(action>>4===8)say(0xff,feature,action,5)
      else say(feature,action)
      setTimeout(()=>heard.forEach(f=>f({reportId,data:new DataView(reply.buffer)})))
    }}
  return d
}
const g920='Logitech G HUB G920 Driving Force Racing Wheel USB (Vendor: 046d Product: c262)'
test('a G920 and a G923 for Xbox take a constant force over HID++',async()=>{
  for(const productId of [0xc262,0xc26e]){
    const d=talker({productId}),wheel=new ForceWheel({requestDevice:async()=>[d],getDevices:async()=>[d]})
    wheel.degrees=900
    assert.equal(await wheel.ask(),'ready')
    assert.equal(wheel.turns,true)
    assert.equal(d.slots.length,2)
    assert.deepEqual(d.slots[0].slice(0,18),[0,0x86,...Array(16).fill(0)],'its own spring is off')
    assert.ok(d.orders.some(o=>o[1]===6&&o[2]===3&&o[3]===132),'900 degrees')
    const settle=()=>new Promise(done=>setTimeout(done,15)),now=()=>d.slots[1].slice(6,8)
    wheel.push(.5);wheel.push(.7);wheel.push(-1);await settle()
    assert.deepEqual(d.slots[1].slice(0,8),[2,0x80,0,0,0,0,0x80,1]);assert.equal(d.slots.length,2)
    wheel.push(1);await settle();assert.deepEqual(now(),[0x7f,0xff])
    wheel.turnRange(540);await settle();assert.deepEqual(d.orders.at(-1).slice(0,4),[9,6,2,28])
    wheel.revs(1);wheel.stop();await settle();assert.deepEqual(now(),[0,0])
    wheel.push(.5);await settle();wheel.release();assert.deepEqual(now(),[0,0])
    wheel.forget();assert.equal(d.heard.size,0)
  }
  for(const o of [{mute:true},{gone:true},{left:true}]){
    const d=talker(o),wheel=new ForceWheel({requestDevice:async()=>[d]})
    if(o.left)d.sendReport=async()=>{throw Error('left')}
    assert.equal(await wheel.ask(),'failed');assert.equal(wheel.ready,false);assert.equal(d.heard.size,0)
  }
})
test('the pedals and paddles of a G920 are known',()=>{
  assert.equal(knownProfile(g920,false),null)
  const profile=knownProfile(g920,true),p=pad(g920,[0,0,0,0,0,0,0,0,0,9/7],18),reader=new WheelReader()
  assert.deepEqual([reader.read([p],profile).gas,reader.read([p],profile).brake],[0,0])
  p.axes=[-.5,-1,1,0,0,-1,0,0,0,9/7]
  const now=reader.read([p],profile)
  assert.deepEqual([now.turn,now.gas,now.brake],[-.5,1,0],'the clutch is not a brake')
  reader.presses([p],profile);p.buttons[4].pressed=true
  assert.deepEqual(reader.presses([p],profile),['KeyE'])
})
test('a strong motor with some delay does not swing the wheel from side to side',()=>{
  for(const car of cars.filter(c=>c.dynamics.mass>1700||c===cars[0])){
    const v=new Vehicle(road,car.dynamics),hands=new HandForce(),queue=[0,0]
    for(let i=0;i<120*40&&v.u<15.7;i++)v.advance(driverInput(v,16),{})
    const lock=450*Math.PI/180,h=stepSize/8
    let angle=.4,rate=0,force=0,most=0
    for(let i=0;i<120*5;i++){
      if(i%2===0){force=queue.shift();queue.push(hands.next(v,{turn:angle/lock,strength:.7,road:0,strong:true},i*stepSize,1/60))}
      for(let n=0;n<8;n++){
        rate+=(4.5*force-.02*rate)/.04*h
        rate=Math.sign(rate)*Math.max(0,Math.abs(rate)-.06/.04*h)
        angle+=rate*h
      }
      v.advance({...neutralInput(),turn:angle/lock,gas:.2,analog:true,wheel:true},{})
      if(i>400)most=Math.max(most,Math.abs(rate))
    }
    assert.ok(most<1.5,car.id+' '+most)
  }
})
test('no bus or lorry pins the motor, and the cars keep their own weight',()=>{
  for(const car of cars){
    const v=new Vehicle(road,car.dynamics),forces=[],loads=[]
    for(let i=0;i<120*25;i++){
      v.advance(driverInput(v,16),{})
      forces.push(Math.abs(v.handLoad));loads.push(Math.abs(v.feedback))
    }
    const high=a=>a.sort((x,y)=>x-y)[Math.floor(.99*a.length)]
    assert.ok(high(forces)<15.9,car.id+' '+high(forces))
    if(car.dynamics.mass<1800)assert.equal(high(forces),high(loads),car.id)
  }
})

// A wheel that follows the USB standard, with a memory of what it was told.
const u=n=>0x0f0000+n
const item=(usages,reportSize,logicalMaximum,o={})=>({usages,reportSize,reportCount:1,logicalMinimum:0,logicalMaximum,isArray:false,isConstant:false,...o})
const array=(usages,min=1)=>item(usages,8,usages.length,{isArray:true,logicalMinimum:min})
const shared={sort:list=>[...list].reverse()}
function standard({vendorId=0x346e,productId=2,mix=x=>x,full=false,flags=1}={}){
  const effects=[0x26,0x27,0x30,0x31,0x40,0x41].map(u)
  const d={vendorId,productId,opened:false,on:false,sent:[],got:[],collections:[{usagePage:1,usage:4,
    outputReports:[
      {reportId:1,items:[item([u(0x22)],8,40),array(mix(effects)),item([u(0x50)],16,32767),item([u(0x54)],16,32767),item([u(0x52)],8,255),item([u(0x53)],8,8),
        item([0x010030,0x010031],1,flags,{reportCount:2}),item([u(0x56)],1,flags),item([],5,0,{isConstant:true}),
        item([0x0a0001,0x0a0002],16,35999,{reportCount:2})]},
      {reportId:4,items:[item([u(0x22)],8,40),item([u(0x70)],16,10000),item([u(0x72)],16,10000)]},
      {reportId:5,items:[item([u(0x22)],8,40),item([u(0x70)],16,10000,{logicalMinimum:-10000})]},
      {reportId:10,items:[item([u(0x22)],8,40),array(mix([u(0x79),u(0x7a),u(0x7b)])),item([u(0x7c)],8,255)]},
      {reportId:12,items:[array(mix([0x97,0x98,0x99,0x9a,0x9b,0x9c].map(u)))]},{reportId:13,items:[item([u(0x7e)],8,255)]}],
    featureReports:[
      {reportId:17,items:[array(mix(effects)),item([u(0x3b)],10,511),item([],6,0,{isConstant:true})]},
      {reportId:18,items:[item([u(0x22)],8,40),array(mix([u(0x8c),u(0x8d),u(0x8e)])),item([u(0xac)],16,65535)]},
      {reportId:19,items:[item([u(0x80)],16,65535),item([u(0x83)],8,255),item([u(0xa9)],1,1)]}]}],
    async open(){this.opened=true},
    async sendReport(id,data){this.sent.push([id,...data])},
    async sendFeatureReport(id,data){this.got.push([id,...data])},
    async receiveFeatureReport(id){return new DataView(Uint8Array.from(id===18?[18,full?0:3,full?2:1,0,0]:[id,0,0,40,1]).buffer)}}
  return d
}
test('every maker of standard wheels stays within the same safe torque',async()=>{
  agent('Macintosh')
  // Vendor, product, torque of the motor.
  for(const [vendorId,productId,torque] of [[0x16d0,0x0d5f,32],[0x16d0,0x0d61,17],[0x16d0,0x9999,35],[0x0483,0xa355,20],[0x3416,0x0301,5],[0x3416,0x0302,12],[0x2433,0xf300,27]]){
    const d=standard({vendorId,productId}),wheel=new ForceWheel({requestDevice:async()=>[d]})
    assert.equal(await wheel.ask(),'ready')
    d.sent.length=0;wheel.push(1);await rest()
    const x=(d.sent[0][2]|d.sent[0][3]<<8)/10000*torque
    assert.ok(x>4.4&&x<4.51,vendorId+' '+x)
  }
  const other=standard({vendorId:0x0483,productId:1})
  assert.equal(await new ForceWheel({requestDevice:async()=>[other]}).ask(),'failed')
  // A wheel that can only switch its motor on, like the VRS.
  const vrs=standard({vendorId:0x0483,productId:0xa355})
  vrs.collections[0].outputReports.find(r=>r.reportId===12).items=[array([u(0x97)])]
  assert.equal(await new ForceWheel({requestDevice:async()=>[vrs]}).ask(),'ready')
  assert.deepEqual(vrs.sent.filter(x=>x[0]===12),[[12,1]])
})
test('a G923 for PlayStation leaves console mode and then answers like a G29',async()=>{
  const c=device(0xc267),wheel=new ForceWheel({requestDevice:async()=>[c]})
  c.sendReport=async(id,data)=>{c.sent.push([id,...data])}
  assert.equal(await wheel.ask(),'mode')
  assert.deepEqual(c.sent,[[0x30,0xf8,9,7,1,1,0,0]])
  const d=device(0xc266);d.collections=[{usagePage:0xff43,outputReports:[{reportId:0x11,items:[]}]},{usagePage:1,...report(0)}]
  const ids=[],send=d.sendReport;d.sendReport=function(id,data){ids.push(id);return send.call(this,id,data)}
  const after=new ForceWheel({requestDevice:async()=>[d]})
  assert.equal(await after.ask(),'ready')
  d.sent.length=0;after.push(1);after.revs(1);await rest()
  assert.deepEqual(d.sent,[[0x11,8,1,0x80,0,0,0],[0xf8,0x12,31,0,0,0,0]])
  assert.deepEqual([...new Set(ids)],[0])
})
const agent=text=>Object.defineProperty(globalThis,'navigator',{configurable:true,value:{userAgent:text}})
test('Moza and PXN get a constant force by the USB standard, also from a shuffled Windows description',async()=>{
  for(const [name,options] of [['Macintosh',{}],['Windows NT 10.0',{mix:shared.sort,flags:0}]]){
    agent(name)
    const d=standard(options),wheel=new ForceWheel({requestDevice:async()=>[d]})
    assert.equal(await wheel.ask(),'ready')
    assert.deepEqual(d.sent.filter(x=>x[0]===12),[[12,4],[12,3],[12,1]],'reset, stop, enable')
    assert.deepEqual(d.got,[[17,1,0,0]])
    const effect=d.sent.find(x=>x[0]===1)
    assert.deepEqual(effect,[1,3,1,255,255,0,0,255,0,4,9000&255,9000>>8,0,0])
    assert.deepEqual(d.sent.at(-1),[10,3,1,1])
    d.sent.length=0
    wheel.push(1);await rest();wheel.push(-1);await rest();wheel.stop();await rest()
    const newton=d.sent.map(x=>[x[0],x[1],(x[2]|x[3]<<8)<<16>>16])
    assert.deepEqual(newton,[[5,3,5000],[5,3,-5000],[5,3,0]],'half of a 9 N m base')
    d.sent.length=0;wheel.turnRange(540);wheel.revs(1);await rest()
    assert.deepEqual(d.sent,[],'no Logitech commands')
    wheel.push(.4);await rest();d.sent.length=0;wheel.release();await rest()
    assert.deepEqual(d.sent,[[5,3,0,0]])
    wheel.push(.4);await rest();assert.equal(d.sent.length,2,'works again after the tab returns')
  }
})
test('a standard wheel learns its direction gently and says when it cannot help',async()=>{
  agent('Macintosh')
  const d=standard({vendorId:0x11ff,productId:0x3245}),wheel=new ForceWheel({getDevices:async()=>[d]})
  let at=0,strongest=0
  const send=d.sendReport
  d.sendReport=async function(id,data){
    await send.call(this,id,data)
    if(id===5){const x=((data[1]|data[2]<<8)<<16>>16)/10000;at-=x*.3;strongest=Math.max(strongest,Math.abs(x))}
  }
  assert.equal(await wheel.resume(),true)
  assert.equal(await wheel.test(()=>at,rest),'ready')
  assert.equal(wheel.sign,-1);assert.ok(strongest<=.11)
  assert.equal(await new ForceWheel({requestDevice:async()=>[standard({full:true})]}).ask(),'failed')
  const mute={...standard(),collections:[{outputReports:[]}]}
  assert.equal(await new ForceWheel({requestDevice:async()=>[mute]}).ask(),'noForce')
})
