// Air brakes of a bus or a truck, synthesised: no recording is used. The
// pressure in the tank is followed from the pedal and the engine speed, so each
// sound comes when the real valve would open.
//  - apply: the foot valve lets air into the line, a short low hiss.
//  - release: the line empties through the valve, longer after a hard stop.
//  - purge: at 125 psi the governor stops the compressor. The dryer spits its
//    water at once and then dry air blows back through it for a few seconds.
//  - clutch: the servo that helps the pedal empties as the pedal comes up, a
//    high whistling hiss right after each change of gear.
//  - park: the hand valve empties the spring brakes at once.
//  - pump: the compressor on the engine, heard while the tank fills.
// `airBrakes` in the sound of a car is how loud they are: 1.45 for a bus, 2
// for a heavy truck, which blows bigger chambers through bare pipes.
export const rate=32000,tau=Math.PI*2
export const cutIn=100,cutOut=125
const clamp=x=>Math.max(0,Math.min(1,x))

export function random(seed){
  let a=seed
  return ()=>{
    a=a+0x6D2B79F5|0
    let t=Math.imul(a^a>>>15,1|a)
    t=t+Math.imul(t^t>>>7,61|t)^t
    return ((t^t>>>14)>>>0)/2147483648-1
  }
}
// Noise through a resonance whose pitch follows the pressure, plus the rush
// above it. `hz` and `level` are functions of time in seconds.
export function hiss(seconds,seed,hz,level,{q=1.1,rush=.5,clack=0}={}){
  const n=Math.round(seconds*rate),out=new Float32Array(n),next=random(seed)
  let low=0,band=0,slow=0,peak=0
  for(let i=0;i<n;i++){
    const t=i/rate,x=next(),f=2*Math.sin(Math.PI*Math.min(5000,hz(t))/rate)
    low+=f*band
    band+=f*(x-low-band/q)
    slow+=.45*(x-slow)
    // The body of the valve knocks as it opens.
    const knock=clack*Math.exp(-t/.007)*(Math.sin(tau*410*t)+.6*Math.sin(tau*1130*t))
    out[i]=(band+rush*(x-slow))*level(t)+knock
  }
  const fade=Math.round(.012*rate)
  for(let i=0;i<fade;i++)out[n-1-i]*=i/fade
  for(const v of out)peak=Math.max(peak,Math.abs(v))
  return out.map(v=>v*.82/peak)
}
const open=(t,rise)=>1-Math.exp(-t/rise)
// The narrow port of the clutch servo sings over its own hiss: a high tone
// that drops with the pressure and wavers with the flow.
export function whistle(clip,hz,level,octave=0){
  const next=random(83)
  let phase=0,drift=0,breath=0,peak=0
  const out=clip.map((v,i)=>{
    const t=i/rate
    drift+=.004*(next()-drift);breath+=.02*(next()-breath)
    phase+=tau*hz(t)*(1+1.2*drift)/rate
    return v+.42*level(t)*(1+3*breath)*(Math.sin(phase)+octave*Math.sin(2*phase))*Math.min(1,(clip.length-i)/(.012*rate))
  })
  for(const v of out)peak=Math.max(peak,Math.abs(v))
  return out.map(v=>v*.82/peak)
}
export function airClips(){
  // A single cylinder that draws and pushes once per turn, eight turns long.
  const turns=8,n=Math.round(turns*rate/12.5),pump=new Float32Array(n),next=random(77)
  let soft=0,peak=0
  for(let lap=0;lap<2;lap++)for(let i=0;i<n;i++){
    const turn=i*turns/n%1,push=Math.exp(-(((turn-.3)/.09)**2)),draw=Math.exp(-(((turn-.75)/.14)**2))
    soft+=.12*(next()-soft)
    pump[i]=push*Math.sin(tau*turn*9)*.55+soft*(1.6*push+.9*draw)
  }
  for(const v of pump)peak=Math.max(peak,Math.abs(v))
  return {
    apply:hiss(.24,11,t=>1250+900*t,t=>open(t,.022)*Math.exp(-t/.07),{q:1.3,rush:.22}),
    release:hiss(.95,23,t=>1500+2300*Math.exp(-t/.16),t=>open(t,.004)*(Math.exp(-t/.13)+.16*Math.exp(-t/.34)),{q:1.2,rush:.62,clack:.35}),
    purge:hiss(3.2,37,t=>1000+2300*Math.exp(-t/.12)+900*open(t,.5),
      t=>open(t,.002)*(Math.exp(-t/.13)+.3*Math.exp(-t/.42)+.11*open(t,.2)*Math.exp(-t/1.1)*(1+.18*Math.sin(tau*23*t))),{q:1.4,rush:.75,clack:1.1}),
    clutch:whistle(hiss(.8,61,t=>3300+1700*Math.exp(-t/.16),t=>open(t,.008)*(Math.exp(-t/.15)+.12*Math.exp(-t/.3)),{q:1.6,rush:.7,clack:.06}),
      t=>4300+1500*Math.exp(-t/.2),t=>open(t,.02)*Math.exp(-t/.19)),
    // The servo of the DT 466 trucks: a short blow whose whistle and its octave
    // drop from 1,640 Hz, as measured in a recording of one.
    servo:whistle(hiss(.42,67,t=>2900+900*Math.exp(-t/.06),t=>open(t,.006)*(Math.exp(-t/.075)+.1*Math.exp(-t/.16)),{q:1.1,rush:.95,clack:.12}),
      t=>1290+350*Math.exp(-t/.09),t=>1.5*open(t,.006)*Math.exp(-t/.085),1),
    park:hiss(1.7,53,t=>1150+2700*Math.exp(-t/.3),t=>open(t,.003)*(Math.exp(-t/.3)+.12*Math.exp(-t/.6)),{q:1.1,rush:.75,clack:1.5}),
    pump:pump.map(v=>v*.7/peak)
  }
}

/** What the valves do between two moments. Returns [cue, force] pairs. */
export class AirSystem{
  constructor(){this.tank=112;this.filling=true;this.line=0;this.peak=0;this.low=0;this.held=false;this.rest=0;this.pressed=false}
  step({brake=0,rpm=0,handbrake=false,clutch=0},dt){
    const cues=[]
    this.rest=Math.max(0,this.rest-dt)
    // A new press, or one that goes clearly deeper than before.
    this.low=Math.min(this.low,brake)
    if(brake>this.low+.07&&!this.peak){
      this.tank-=brake*3.4
      this.peak=brake
      cues.push(['apply',clamp(.35+brake)])
    }
    if(this.peak){
      if(brake>this.peak){
        this.tank-=(brake-this.peak)*3.4
        this.peak=brake
      }
      if(brake<this.peak*.45){
        this.tank-=1.2*this.peak
        if(this.peak>.12)cues.push(['release',clamp(.25+.75*this.peak)])
        this.peak=0
        this.low=brake
      }
    }
    // `clutch` counts down the seconds left of a change of gear.
    if(clutch>.15)this.pressed=true
    else if(this.pressed&&clutch<.1){
      this.pressed=false
      this.tank-=.8
      cues.push(['clutch',1])
    }
    if(handbrake&&!this.held&&!this.rest){
      cues.push(['park',1])
      this.tank-=5
      this.rest=2.2
    }
    this.held=handbrake
    this.tank=Math.max(65,this.tank)
    if(this.filling){
      this.tank+=dt*rpm/1500*1.5
      if(this.tank>=cutOut){this.tank=cutOut;this.filling=false;cues.push(['purge',1])}
    }else if(this.tank<cutIn)this.filling=true
    return cues
  }
}

export class AirBrakeSound{
  constructor(sound){
    this.sound=sound
    this.system=new AirSystem()
    this.clips=Object.fromEntries(Object.entries(airClips()).map(([name,data])=>{
      const clip=sound.ctx.createBuffer(1,data.length,rate)
      clip.getChannelData(0).set(data)
      return [name,clip]
    }))
    this.pump=sound.loop(this.clips.pump,sound.engineBus,sound.renderTime??sound.ctx.currentTime)
    this.time=null
  }
  quiet(set){set(this.pump.gain,0,.02);this.time=null}
  // The valves hang under the floor by the front axle, and the dryer further back.
  update(set,vehicle,cam,field,loud=1,servo='clutch'){
    const {sound,system}=this,inside=cam===0,now=vehicle.elapsed??0
    const dt=this.time===null?0:now-this.time
    this.time=now
    // After a jump in a replay the pedal is wherever it is: no valve moved.
    if(dt<0||dt>.5){system.peak=0;system.pressed=false;system.held=!!vehicle.handbrake;return}
    const place=(inside?.62:cam===1?.8:1),big=loud>1?+loud:1
    for(const [cue,force] of system.step(vehicle,dt)){
      const level={apply:.22,release:.88,purge:1,park:1.1,clutch:.6}[cue]
      sound.hit(this.clips[cue==='clutch'?servo:cue],level*force*place*big,(cue==='release'?1.06-.12*force:1)*(1-.125*Math.min(.8,big-1)),0,cue==='purge'?.2:cue==='clutch'?-.05:-.12,big>1?sound.valveBus:undefined)
    }
    // The compressor turns at half the speed of the engine.
    set(this.pump.rate,Math.max(.3,vehicle.rpm/120/12.5)*(field?.source??1),.03)
    set(this.pump.gain,system.filling&&!vehicle.condition?.failure?(inside?.085:.06)*Math.sqrt(big):0,.06)
  }
}
