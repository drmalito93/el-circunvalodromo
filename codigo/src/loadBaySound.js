// The return is fed by the actual road and engine signals. No synthetic
// tone, free-running noise or microphone from outside the car enters it.
const limit=x=>Math.min(1,Math.max(0,x))
const soundSpeed=343

// A rectangular estimate of the two longest axial modes. The face of
// the sloping hatch is sampled at the midpoint of the backlight. The
// upholstery keeps these low-Q, with extra damping at an unsealed hatch.
export function bayResponse({front,back,width,listener,axle}){
  const length=back-front
  const [x,z]=listener
  const path=[]
  for(const side of [-1,1]){
    const source=side*axle[0],along=axle[1]
    const direct=Math.hypot(source-x,along-z)
    // First return from the tailgate, then the side window. Only
    // use excess path length, since the dry signal has already arrived.
    const extra=Math.hypot(side*width-source-x,2*back-along-z)-direct
    path.push(extra/soundSpeed)
  }
  return {longitudinal:soundSpeed/(2*length),transverse:soundSpeed/(2*width),path}
}

export class LoadBaySound{
  constructor(s,shape){
    const c=s.ctx
    const response=bayResponse(shape)
    const sum=c.createGain()
    const engine=c.createGain()
    // Send only the running engine through. Sump damage and engine
    // failure silence it at the same instant as the direct ignition bus.
    engine.gain.value=.54
    s.ignition.connect(engine).connect(sum)
    s.roadBus.connect(sum)
    const body=(hz,q)=>{
      const filter=s.filter('bandpass',hz,q),mix=c.createGain()
      mix.gain.value=0
      sum.connect(filter).connect(mix).connect(s.direct)
      return mix.gain
    }
    this.length=body(response.longitudinal,2.38)
    this.width=body(response.transverse,1.63)

    if(c.createDelay&&c.createStereoPanner){
      const reflect=c.createGain()
      reflect.gain.value=0
      sum.connect(s.filter('highpass',171,.1)).connect(s.filter('lowpass',2160,.13)).connect(reflect)
      this.returns=reflect.gain
      for(const [i,t] of response.path.entries()){
        const delay=c.createDelay(.04),pan=c.createStereoPanner()
        delay.delayTime.value=t
        pan.pan.value=i?.71:-.71
        reflect.connect(delay).connect(pan).connect(s.direct)
      }
    }
  }

  update(set,inside,gap){
    if(!inside&&!this.active)return
    this.active=inside
    set(this.length,inside?.49*(1-.79*gap):0,.036)
    set(this.width,inside?.32*(1-.38*gap):0,.036)
    if(this.returns)set(this.returns,inside?.092*(1-.63*gap):0,.024)
  }
}

export const hatchGap=c=>limit(((c?.trunk||0)-.007)/.094)

// Short parts of the recorded latch release, cut before packing the bank.
export function gateClips(clips){
  return {trim:clips.loose,catch:clips.catch,shut:clips.strike}
}

// One sound from the latch per crossing even if both rear tyres meet
// the same joint on adjacent physics ticks or in different video frames.
export function loadKnock(s,e,gap,pan,delay,inside){
  const bank=s.voices?.gate
  if(!bank||!e||e.front||e.level<.154||e.time-s.lastLoadKnock<.083)return
  s.lastLoadKnock=e.time
  const scale=inside?1:.24
  const impact=limit((e.level-.14)*2.34)
  s.hit(bank.trim,scale*impact*.212,1.23-.23*impact,delay+.018,.46*pan)
  if(gap>.13)s.hit(bank.catch,scale*impact*.236*gap,.92+.28*gap,delay+.073,.28*pan)
}

export function hatchContact(s,v,inside){
  const {trunkStop,trunkSpeed}=v.condition
  if(s.voices?.gate&&trunkStop!==s.lastStop&&trunkStop>=0&&v.elapsed-trunkStop<.16){
    const level=limit(trunkSpeed*1.52)
    s.hit(s.voices.gate.shut,(inside?.39:.24)*level,1.26-.26*level,0,.09)
  }
  s.lastStop=trunkStop
}
