import {clamp} from './stages.js'

// The Logitech G920 and the G923 for Xbox. They speak HID++, the language of
// Logitech's mice and keyboards: every part of the device is a numbered
// feature that is asked for by name, and each order gets an answer. The
// force feedback is feature 0x8123, which keeps effects in slots.
export const hidppWheels={0xc262:'G920',0xc26e:'G923'}
const long=0x11,veryLong=0x12,wired=0xff,caller=0x0b,failed=0xff
const forceFeature=0x8123
const resetAll=1,download=2,setRange=6,setGain=8
const constant=0,spring=6,play=0x80

const reports=c=>[...(c.outputReports||[]),...(c.children||[]).flatMap(reports)]
export const speaksHidpp=device=>!!hidppWheels[device.productId]&&device.collections.flatMap(reports).some(r=>r.reportId===long)
const two=n=>[n>>8&255,n&255]

export class HidppMotor{
  // Its gears and its motor are those of a G29.
  geared=true
  constructor(device,patience=400){
    Object.assign(this,{device,patience,feature:null,slot:0,asked:[]})
    this.hear=e=>this.answer(e)
  }
  async begin(degrees){
    this.device.addEventListener('inputreport',this.hear)
    // Feature 0 is the list of all the others.
    this.feature=(await this.call(0,0,two(forceFeature)))?.[0]||null
    if(!this.feature)return false
    await this.call(this.feature,resetAll)
    await this.call(this.feature,setGain,[255,255,0,0])
    // At rest the wheel centres itself with a spring, which would fight the road.
    const none=new Array(18).fill(0);none[1]=spring|play
    await this.call(this.feature,download,none)
    if(degrees)await this.range(degrees)
    this.slot=(await this.call(this.feature,download,this.effect(0)))?.[0]||0
    return this.slot>0
  }
  end(){this.device.removeEventListener('inputreport',this.hear)}
  // Slot, kind, endless duration, no delay and the force. No fading.
  effect(force){return [this.slot,constant|play,0,0,0,0,...two(Math.round(clamp(force,-1,1)*32767)),0,0,0,0,0,0]}
  range(degrees){return this.call(this.feature,setRange,two(clamp(degrees,180,900)))}
  // The answer sets the pace, so that orders never pile up in the wheel.
  force(x){return this.call(this.feature,download,this.effect(x),60)}
  // For a page that is closing, which cannot wait for an answer.
  let(){return this.send(this.feature,download,this.effect(0))}
  send(feature,action,values=[]){
    const big=values.length>16,data=new Uint8Array(big?63:19)
    data.set([wired,feature,action<<4|caller,...values])
    return this.device.sendReport(big?veryLong:long,data)
  }
  // The values of the answer, or null if the wheel refused or kept quiet.
  call(feature,action,values,patience=this.patience){
    return new Promise((settle,fail)=>{
      const ask={feature,action:action<<4|caller,done:result=>{
        clearTimeout(timer)
        this.asked=this.asked.filter(a=>a!==ask)
        settle(result)
      }}
      const timer=setTimeout(()=>ask.done(null),patience)
      this.asked.push(ask)
      this.send(feature,action,values).catch(e=>{fail(e);ask.done(null)})
    })
  }
  answer({reportId,data}){
    if(reportId!==long&&reportId!==veryLong)return
    const [,feature,action,...values]=new Uint8Array(data.buffer,data.byteOffset,data.byteLength)
    const refused=feature===failed
    const ask=this.asked.find(a=>refused?a.feature===action&&a.action===values[0]:a.feature===feature&&a.action===action)
    ask?.done(refused?null:values)
  }
}
