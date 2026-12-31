// The blow-off valve of a turbo, synthesised: no recording is used. The valve
// snaps open, the air rushes out and its pitch falls with the pressure.
import {rate,hiss,whistle} from './airBrakeSound.js'

const open=(t,rise)=>1-Math.exp(-t/rise)
export const blowOffClip=()=>whistle(
  hiss(.72,211,t=>2100+2700*Math.exp(-t/.17),t=>open(t,.006)*(Math.exp(-((t/.2)**1.6))+.13*Math.exp(-t/.22)),{q:1.5,rush:.6,clack:.16}),
  t=>1750+1500*Math.exp(-t/.15),t=>.55*open(t,.015)*Math.exp(-t/.14),.3)

export class BlowOffSound{
  constructor(sound){
    const data=blowOffClip()
    this.sound=sound
    this.clip=sound.ctx.createBuffer(1,data.length,rate)
    this.clip.getChannelData(0).set(data)
  }
  // It sits by the intercooler, ahead of the driver. A half-filled pipe gives
  // a shorter and higher blow.
  blow(force,cam,front=0){
    const place=cam===0?1.2:cam===1?1.1:.82+.18*front
    this.sound.hit(this.clip,.72*force**.8*place,1.16-.16*force,0,.12,undefined,.03)
  }
}
