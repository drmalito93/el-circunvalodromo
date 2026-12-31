// Exhaust brake of a diesel, synthesised: no recording is used. With the
// butterfly shut, each cylinder squeezes its gases through the slit that is
// left: a hoarse blow that beats at the firing rate and climbs with the revs.
// The air cylinder that moves the butterfly gives a short spit at each end.
import {rate,hiss,random} from './airBrakeSound.js'

// Two firings per turn, as in any four-stroke four. With more cylinders the
// same loop runs faster.
export const blowRpm=2000
const firing=2*blowRpm/60
export function blowClip(){
  const beats=64,n=Math.round(beats*rate/firing),out=new Float32Array(n),next=random(149)
  // No two cylinders leave the same gap in the pipe.
  const strength=[1,.8,1.1,.88]
  let soft=0,peak=0
  for(let lap=0;lap<2;lap++)for(let i=0;i<n;i++){
    const at=i*beats/n,k=Math.floor(at),t=at-k,push=strength[k%4]*Math.min(1,t/.12)*Math.exp(-Math.max(0,t-.12)*2.6)
    soft+=.42*(next()-soft)
    out[i]=soft*(.3+push)+.2*push*Math.sin(2*Math.PI*t)
  }
  for(const v of out)peak=Math.max(peak,Math.abs(v))
  return out.map(v=>v*.82/peak)
}
export const valveClips=()=>({
  shut:hiss(.22,157,t=>1900+1300*Math.exp(-t/.04),t=>(1-Math.exp(-t/.004))*Math.exp(-t/.05),{q:1.2,rush:.4,clack:.5}),
  open:hiss(.4,163,t=>1500+2100*Math.exp(-t/.09),t=>(1-Math.exp(-t/.003))*(Math.exp(-t/.075)+.1*Math.exp(-t/.16)),{q:1.1,rush:.6,clack:.4})
})

export class ExhaustBrakeSound{
  constructor(sound){
    this.sound=sound
    const {ctx}=sound,buffer=data=>{
      const clip=ctx.createBuffer(1,data.length,rate)
      clip.getChannelData(0).set(data)
      return clip
    }
    this.clips=Object.fromEntries(Object.entries(valveClips()).map(([name,data])=>[name,buffer(data)]))
    // The pipe and the valve do not change size with the revs: fixed filters.
    let dest=sound.engineBus
    if(ctx.createBiquadFilter){
      dest=ctx.createGain()
      for(const [hz,q,level] of [[210,1.3,1],[480,1.5,1.15],[1150,1.2,.62]]){
        const band=sound.filter('bandpass',hz,q),gain=ctx.createGain()
        gain.gain.value=level
        dest.connect(band).connect(gain).connect(sound.engineBus)
      }
    }
    this.blow=sound.loop(buffer(blowClip()),dest,sound.renderTime??ctx.currentTime)
    this.closed=null
  }
  quiet(set){set(this.blow.gain,0,.02);this.closed=null}
  update(set,vehicle,cam,field,cylinders=4){
    const shut=vehicle.shut||0,inside=cam===0,place=inside?.7:cam===1?.62:1.04-.3*(field.front||0)
    const closed=this.closed?shut>.4:shut>.6
    if(this.closed!==null&&closed!==this.closed)this.sound.hit(this.clips[closed?'shut':'open'],(closed?.2:.3)*place,1,0,-.1)
    this.closed=closed
    set(this.blow.rate,field.source*Math.max(.3,vehicle.rpm/blowRpm*cylinders/4),.02)
    set(this.blow.gain,1.1*shut*Math.min(1.1,.25+.75*vehicle.rpm/(vehicle.spec?.exhaustBrake?.rated??3200))*place*(field.pipe??1),.03)
  }
}
