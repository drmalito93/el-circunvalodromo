import {clamp} from './stages.js'
import {smooth} from './surface.js'
import {logitech} from './wheel.js'
import {pidLayout,PidMotor,standard,filters as others} from './pidWheel.js'
import {hidppWheels,speaksHidpp,HidppMotor} from './hidppWheel.js'

// Force feedback over WebHID. Most direct drive wheels follow the USB
// standard, which is in pidWheel.js. Logitech wheels have the classic command set. They take
// seven-byte reports with no driver in between, which works from
// Chrome, Edge and Opera on a computer. The G920 and the G923 for Xbox
// speak another one, in hidppWheel.js.
const forced={0xc29a:'Driving Force GT',0xc24f:'G29',0xc29b:'G27',0xc299:'G25',0xc266:'G923'}
// Until told otherwise, any of them can start up as a plain Driving Force.
const plain=0xc294,playstation=0xc260,g923=0xc267
export const nativeModes={
  dfgt:['Driving Force GT',0x03,0x01,0],g29:['G29',0x05,0x01,0x01],g27:['G27',0x04,0x01,0]
}
export const canForce=()=>!!globalThis.navigator?.hid&&globalThis.isSecureContext!==false
const filters=[...Object.keys({...forced,...hidppWheels}).map(Number),plain,playstation,g923].map(productId=>({vendorId:logitech,productId})).concat(others)

export const level=force=>clamp(Math.round(128-127*force),1,255)
export const lights=share=>(1<<clamp(Math.floor((share-.72)/.055)+1,0,5))-1

// Newer Logitech wheels also have reports for other uses.
const classicReport=device=>{
  const own=device.collections.filter(c=>c.usagePage===undefined||c.usagePage===1)
  return (own.length?own:device.collections).flatMap(c=>c.outputReports||[])
    .filter(r=>![0x10,0x11,0x12,0x30].includes(r.reportId)).sort((a,b)=>(a.reportId||0)-(b.reportId||0))[0]
}
export class ForceWheel{
  constructor(hid=globalThis.navigator?.hid){
    this.hid=hid
    this.device=null
    this.sign=1
    // Nothing is sent until a test has shown which way the motor turns.
    this.trusted=false
    this.last=null
    hid?.addEventListener?.('disconnect',e=>{if(e.device===this.device)this.forget()})
    hid?.addEventListener?.('connect',()=>this.resume())
  }
  get ready(){return !!this.device?.opened}
  // Logitech wheels take the rotation from the game, the others from their own
  // program or a switch.
  get turns(){return !this.motor||!!this.motor.geared}
  forget(){this.motor?.end?.();this.device=null;this.motor=null;this.trusted=false;this.busy=false;this.waiting=null;this.last=null;this.leds=null;this.onChange?.()}
  // A wheel allowed on an earlier visit needs no question.
  async resume(){
    if(!this.hid||this.device)return this.ready
    try{return await this.open(await this.hid.getDevices())==='ready'}catch{return false}
  }
  // Call it straight from a click or a key: the browser shows its own list.
  async ask(){
    let list
    try{list=await this.hid.requestDevice({filters})}catch{return 'failed'}
    if(!list.length)return 'none'
    const console=list.find(d=>d.vendorId===logitech&&d.productId===g923)
    return console?this.leaveConsole(console):this.open(list)
  }
  // A G923 for PlayStation starts out as if a console were listening.
  async leaveConsole(device){
    try{
      if(!device.opened)await device.open()
      await device.sendReport(0x30,Uint8Array.of(0xf8,9,7,1,1,0,0))
    }catch{if(!device.opened)return 'busy'}
    return 'mode'
  }
  async open(list){
    const takes=d=>d.vendorId===logitech&&!!classicReport(d)
    const device=list.find(d=>forced[d.productId]&&takes(d))
    if(!device){
      const talker=list.find(speaksHidpp)
      if(talker)return this.openTalker(talker)
      if(list.some(d=>d.vendorId===logitech&&hidppWheels[d.productId]))return 'failed'
      const other=list.find(d=>standard(d)&&pidLayout(d))
      if(other)return this.openStandard(other)
      if(list.some(standard))return 'noForce'
      this.plain=list.find(d=>d.productId===plain&&takes(d))
      return this.plain?'plain':list.some(d=>d.productId===playstation)?'playstation':'failed'
    }
    if(this.device===device&&device.opened)return 'ready'
    try{if(!device.opened)await device.open()}catch{return 'busy'}
    const report=classicReport(device)
    this.report=report.reportId||0
    this.size=Math.max(7,Math.ceil((report.items||[]).reduce((n,item)=>n+(item.reportSize||0)*(item.reportCount||0),0)/8))
    this.device=device
    this.busy=false;this.waiting=null;this.last=null;this.leds=null
    // The wheel's own centring spring would fight the road.
    await this.command(0xf5)
    await this.command(0x13)
    if(this.degrees)await this.turnRange(this.degrees)
    this.onChange?.()
    return 'ready'
  }
  async openTalker(device){
    if(this.device===device&&device.opened)return 'ready'
    try{if(!device.opened)await device.open()}catch{return 'busy'}
    const motor=new HidppMotor(device)
    let ready=false
    try{ready=await motor.begin(this.degrees)}catch{/* It left or is in use. */}
    if(!ready){motor.end();return 'failed'}
    return this.take(device,motor)
  }
  async openStandard(device){
    if(this.device===device&&device.opened)return 'ready'
    try{if(!device.opened)await device.open()}catch{return 'busy'}
    const motor=new PidMotor(device,pidLayout(device))
    try{if(!await motor.begin())return 'failed'}catch{return 'failed'}
    return this.take(device,motor)
  }
  take(device,motor){
    this.device=device
    this.motor=motor
    this.busy=false;this.waiting=null;this.last=null;this.leds=null
    this.onChange?.()
    return 'ready'
  }
  // The wheel then leaves the USB port for a moment and comes back as itself.
  async goNative(kind){
    const device=this.plain,mode=nativeModes[kind]
    if(!device||!mode)return false
    try{
      if(!device.opened)await device.open()
      const id=classicReport(device)?.reportId||0
      await device.sendReport(id,Uint8Array.of(0xf8,0x0a,0,0,0,0,0))
      await device.sendReport(id,Uint8Array.of(0xf8,0x09,mode[1],mode[2],mode[3],0,0))
    }catch{/* It may leave before it answers. */}
    this.plain=null
    return true
  }
  async command(...bytes){
    if(!this.ready||this.motor)return false
    const data=new Uint8Array(this.size);data.set(bytes)
    try{await this.device.sendReport(this.report,data);return true}catch{return false}
  }
  turnRange(degrees){
    this.degrees=degrees
    if(this.motor)return this.motor.range?.(degrees).catch(()=>{})
    return this.command(0xf8,0x81,degrees&255,degrees>>8)
  }
  // `force` runs from -1 to 1 and a positive one turns the wheel right. Only
  // the newest value waits while the wheel takes the one before.
  push(force){
    if(!this.ready)return
    this.turn(clamp(force,-1,1)*this.sign)
  }
  turn(force){
    // The classic wheels know 127 steps each way, the others many more.
    const x=this.motor?Math.round(force*2000):level(force)
    if(x===this.last)return
    this.last=x
    this.queue('force',()=>this.motor?this.motor.force(force):x===128?this.command(0x13):this.command(0x11,0x08,x,0x80))
  }
  revs(share){
    const leds=lights(share)
    if(!this.ready||this.motor||leds===(this.leds||0)||![0xc24f,0xc29b,0xc266].includes(this.device.productId))return
    this.leds=leds
    this.queue('leds',()=>this.command(0xf8,0x12,leds))
  }
  queue(kind,job){
    this.waiting={...this.waiting,[kind]:job}
    if(!this.busy)this.drain()
  }
  async drain(){
    this.busy=true
    const {device}=this
    while(this.waiting&&this.device===device){
      const batch=Object.values(this.waiting)
      this.waiting=null
      for(const job of batch)try{await job()}catch{/* A wheel that left. */}
    }
    if(this.device===device)this.busy=false
  }
  stop(){
    if(!this.ready)return
    if(this.last!==null)this.turn(0)
    this.revs(0)
  }
  // A page that is closing gets no second chance to let go of the wheel.
  release(){
    this.waiting=null
    if(!this.ready)return
    this.last=null
    if(this.motor){(this.motor.let?this.motor.let():this.motor.force(0))?.catch(()=>{});return}
    this.command(0x13)
    this.command(0xf8,0x12,0)
  }
  // Nudge the wheel and see which way it goes. This settles the direction for
  // each model instead of trusting a table. `read` gives the position, -1 to 1.
  async test(read,wait=ms=>new Promise(done=>setTimeout(done,ms))){
    if(!this.ready)return 'failed'
    const nudge=async force=>{
      const from=read()
      this.turn(force)
      await wait(260)
      const by=read()-from
      this.turn(0)
      await wait(320)
      return by
    }
    let right=0,left=0
    // A direct drive base needs far less than the gears of a small wheel.
    for(const force of !this.turns?[.1,.2,.35,.5]:[.3,.5]){
      right=await nudge(force)
      left=await nudge(-force)
      if(Math.abs(right-left)>.012)break
    }
    if(Math.abs(right-left)<=.012)return 'still'
    this.sign=right>left?1:-1
    this.trusted=true
    return 'ready'
  }
}

// Steering torque from the front tyres, in the driver's hands. The physics
// already carries the self-aligning torque, the way it fades as the front
// lets go, and the tug of every bump. This adds the friction of the column
// and a little of the road, and fits the lot to a small motor.
const fullTorque=8
// The motor hears about the road a frame or two late, which on its own makes
// a loose wheel swing wider each time. Looking slightly ahead and resisting
// quick movement stops that, as the friction of a real column does.
const lead=.03,damping=.12
// A direct drive motor is far stronger and has no gears to hold it back. It
// needs no help with small forces, so it gets a straighter curve, and it is
// slowed down sooner. Otherwise the wheel swings from side to side by itself.
const direct={full:15,limit:.8,quick:60},geared={full:fullTorque,limit:.5,quick:28}
// Whatever the motor, a wheel that swings back and forth on its own has more
// force than its delay allows. Three quick swings in a row ease the pull.
const swing=2.5,swift=.45,least=.35
export class HandForce{
  constructor(){this.reset()}
  reset(){this.angle=null;this.torque=null;this.rate=0;this.hit=0;this.knocks=null;this.ease=1;this.swings=0;this.side=0;this.since=0}
  settle(dt){
    this.since+=dt
    this.ease=Math.min(1,this.ease+dt*.06)
    const side=Math.abs(this.rate)>swing?Math.sign(this.rate):0
    if(side&&side!==this.side){
      this.swings=this.side&&this.since<swift?this.swings+1:0
      this.side=side;this.since=0
      if(this.swings>=3)this.ease=Math.max(least,this.ease*.8)
    }
    return this.ease
  }
  next(v,{turn,degrees=900,strength=.7,road=.5,strong=false},time,dt){
    const motor=strong?direct:geared
    const angle=turn*degrees*Math.PI/360
    if(this.angle!==null&&dt>0)this.rate+=((angle-this.angle)/dt-this.rate)*(1-Math.exp(-dt*motor.quick))
    this.angle=angle
    if(this.knocks!==null&&v.impactCount>this.knocks)this.hit=clamp(v.impact,.15,1)*(v.hitSide||(v.impactCount%2?1:-1))
    this.knocks=v.impactCount
    this.hit*=Math.exp(-dt*9)
    const rising=this.torque===null||!(dt>0)?0:clamp((v.handLoad-this.torque)/dt*lead,-3,3)
    this.torque=v.handLoad
    const pull=this.settle(dt)*Math.tanh((v.handLoad+rising)/motor.full)
    const rolling=smooth(.5,8,Math.abs(v.u))
    const rough=clamp((v.gravel||0)*.1+(v.scrape||0)*.12+(v.lockup||0)*.09+(v.scrub||0)*.05,0,.22)*rolling
    const texture=rough*Math.sin(time*2*Math.PI*13)*(.6+.4*Math.sin(time*2*Math.PI*3.7))
    const drag=clamp(this.rate*damping,-motor.limit,motor.limit)
    const force=strength*(pull-drag)+road*strength*(texture+.6*this.hit)
    // The gears of a small wheel swallow the faintest forces.
    return clamp(force+(strong?0:.03*Math.tanh(force/.12)*(strength>0)),-1,1)
  }
}
