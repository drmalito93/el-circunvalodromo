import {clamp} from './stages.js'

// The heavy motor follows sprung movement and impacts. The light motor
// carries tread chatter, breakaway and steering kickback. Unsupported
// controllers simply leave this path disabled.
export function rumble(v,strength){
  const rolling=clamp(v.speed/25,0,1)
  let rough=0
  for(const t of v.tyres)rough+=clamp(Math.abs(t.stroke)*.1,0,.135)
  const hit=Math.max(v.bump,v.impact)
  const heavy=hit*.91+rolling*(Math.abs(v.shake)*.84+v.lockup*.18+v.wheelSlip*.092+v.scrape*.45)
  const light=hit*.4+rolling*(v.gravel*.047+Math.abs(v.feedback)*.013+rough+.29*v.scrub+.18*v.puddle)
  return {duration:76,startDelay:0,strongMagnitude:clamp(heavy*strength,0,1),weakMagnitude:clamp(light*strength,0,1)}
}
export class WheelFeedback{
  constructor(){this.until=0}
  input(pad,v,level,time){
    const motor=pad?.vibrationActuator
    if(!level||!motor?.playEffect||time<this.until||this.unsupported===motor)return
    this.until=time+50
    const effect=rumble(v,level)
    if(Math.max(effect.strongMagnitude,effect.weakMagnitude)<.025)return
    try{
      this.last=motor
      motor.playEffect('dual-rumble',effect)?.catch(()=>{this.unsupported=motor})
    }catch{this.unsupported=motor}
  }
  clear(){
    try{this.last?.reset?.()?.catch(()=>{})}catch{}
    this.last=null
    this.until=0
  }
}
