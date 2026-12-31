import {contactSounds,splashSounds} from './impactSound.js'
import {LoadBaySound,loadKnock,hatchGap,hatchContact} from './loadBaySound.js'
import {AirBrakeSound} from './airBrakeSound.js'
import {ExhaustBrakeSound} from './exhaustBrakeSound.js'
import {fetchRecordings,loadVoices} from './recordings.js'

const clamp=x=>Math.max(0,Math.min(1,x))
const clamp1=x=>Math.max(-1,Math.min(1,x))
const scatter=()=>Math.random()*2-1

// A pair of mics fixed on a verge. Only the approaching source changes
// pitch. The weather, torrent and reflected field stay around the listener.
export function perspective(mic,rate=1){
  if(!mic)return {gain:1,pan:0,hz:21000,source:rate,echo:1,delay:0,front:0}
  const {distance:d,radial,front,pan}=mic
  const gain=1.48/(1+(d/10)**1.39)**.78
  return {gain,pan:.72*pan,hz:1740+11700/(1+(d/17)**1.44),
    source:rate*343/(343-radial),delay:d/(343*rate),front,
    echo:Math.min(1.11,1.3*Math.sqrt(gain))}
}

// Direction of the inlet sound relative to the engine.
// The exhaust still leaves at the back on all cars. Looking across
// the 1100's luggage lid puts two bulkheads between the mic and the inlet.
function enginePosition(field,cam,profile,mic,lid){
  field.inlet=1
  field.tone=1
  field.pipe=1
  field.vent=1
  if(!profile.rearEngine||cam==='engine')return
  if(cam===1){
    field.inlet=.36
    field.tone=.54
    field.pipe=.83
    field.vent=.29
  }else if(cam===0){
    field.inlet=1.16
    field.tone=.91
    field.pipe=1.06
    field.vent=.84
  }else{
    const facing=mic?-field.front:.77
    const opening=clamp(lid/.46)
    field.inlet=(.57+.31*facing)/(.57+.31*field.front)*(1+.15*opening)
    field.tone=1+.19*facing+.17*opening
    field.vent=1+.46*facing
  }
}

export class Sound {
  constructor(lean=0){this.lean=lean;this.ctx=null;this.level=.72;this.muted=false;this.running=false}

  // One local PCM file serves gameplay and offline highlights. If an
  // interrupted fetch fails, the next user gesture can request it again.
  prepare(){
    if(this.voices||this.raw)return Promise.resolve()
    return this.pending??=fetchRecordings()
      .then(data=>this.install(data))
      .catch(error=>console.warn('Game sound unavailable',error))
      .finally(()=>{this.pending=null})
  }

  install(raw){
    if(this.voices)return
    if(!this.ctx){this.raw=raw;return}
    this.raw=null
    try {
      this.voices=loadVoices(this,raw)
      const clips=this.voices.clips
      this.tyre=clips.tyre
      this.clunk=clips.clunk
      this.crash=clips.crash
    }catch(error){console.warn('Game sound unavailable',error)}
  }

  unlock(offline=null){
    if(!this.ctx){
      const Context=globalThis.AudioContext||globalThis.window?.AudioContext||globalThis.window?.webkitAudioContext
      if(!offline&&!Context)return
      const ctx=this.ctx=offline||new Context()
      this.master=ctx.createGain()
      this.master.gain.value=this.muted?0:this.level
      // Catch exceptional peaks (a collision at full volume). Keep the
      // normal range linear so a rising exhaust cannot modulate the rain.
      const safety=ctx.createWaveShaper()
      safety.curve=Float32Array.from({length:4097},(_,i)=>{
        const x=i/2048-1
        return Math.abs(x)<=.81?x:Math.sign(x)*(.81+.17*Math.tanh((Math.abs(x)-.81)/.17))
      })
      this.master.connect(safety).connect(ctx.destination)
      this.bus=ctx.createGain();this.bus.gain.value=0
      this.cabin=this.filter('lowpass',5500,.1)
      this.bus.connect(this.cabin).connect(this.master)

      // Only compress the vehicle and its reflections. The stereo roof
      // recording enters downstream alongside the other ambient sounds.
      this.vehicleBus=ctx.createGain()
      const limiter=ctx.createDynamicsCompressor()
      limiter.threshold.value=-12;limiter.ratio.value=5
      limiter.attack.value=.004;limiter.release.value=.15;limiter.knee.value=9
      const softClip=ctx.createWaveShaper()
      softClip.curve=Float32Array.from({length:2049},(_,i)=>.95*Math.tanh((i/1024-1)*1.25))
      softClip.oversample='2x'
      const rumbleCut=this.filter('highpass',24,.05)
      this.vehicleBus.connect(rumbleCut).connect(limiter).connect(softClip).connect(this.bus)
      this.direct=ctx.createGain()
      this.air=this.filter('lowpass',21000,.11)
      this.direct.connect(this.air)
      this.stereo=ctx.createStereoPanner?.()
      if(this.stereo)this.air.connect(this.stereo).connect(this.vehicleBus)
      else this.air.connect(this.vehicleBus)
      this.ignition=ctx.createGain()
      this.engineBus=ctx.createGain()
      this.engineBus.connect(this.ignition).connect(this.direct)
      this.roadBus=ctx.createGain();this.roadBus.connect(this.direct)
      // Loud air valves join after the limiter, which would hold them down and
      // duck the engine with them. They still follow the volume of the road.
      this.valveBus=ctx.createGain();this.valveBus.connect(this.bus)
      this.weatherBus=ctx.createGain()
      const ambient=ctx.createGain()
      ambient.gain.value=1.42
      this.weatherBus.connect(ambient).connect(this.bus)
      this.mix(this.settings)
      this.echo=this.reflections()
      this.pipe=this.filter('lowpass',660,1)
      const body=this.filter('peaking',154,.9)
      body.gain.value=1.6
      this.pipe.connect(body).connect(this.engineBus)
      this.inlet=this.filter('lowpass',1800,.5)
      this.inlet.connect(this.engineBus)
      if(this.raw)this.install(this.raw)
    }
    if(!offline&&!this.voices&&!this.pending)this.prepare()
    if(!offline&&(this.ctx.state==='suspended'||this.ctx.state==='interrupted'))this.ctx.resume().catch(()=>{})
  }

  filter(type,hz,q){
    const f=this.ctx.createBiquadFilter()
    f.type=type;f.frequency.value=hz;f.Q.value=q
    return f
  }

  reflections(){
    const c=this.ctx
    if(!c.createDelay||!c.createStereoPanner)return
    // Three unequal, progressively darker paths. No feedback loop and no
    // pitch shift from modulating delay times while the car is passing a wall.
    return [[.031,.81,2950],[.062,-.79,1870],[.137,.22,1270]].map(([dt,pan,hz])=>{
      const delay=c.createDelay(.2),send=c.createGain(),p=c.createStereoPanner()
      delay.delayTime.value=dt;p.pan.value=pan;send.gain.value=0
      this.ignition.connect(delay)
      this.roadBus.connect(delay)
      delay.connect(this.filter('lowpass',hz,.3)).connect(send).connect(p).connect(this.vehicleBus)
      return send.gain
    })
  }

  loop(buffer,dest,start=0,offset=0){
    const c=this.ctx,src=c.createBufferSource(),gain=c.createGain()
    src.buffer=buffer;src.loop=true;gain.gain.value=0
    src.connect(gain).connect(dest);src.start(start,offset)
    return {gain:gain.gain,rate:src.playbackRate}
  }

  hit(buffer,level,pitch,delay=0,pan=0,dest=this.roadBus,variation=.053){
    if(!buffer||this.muted||!this.level||level<=0)return
    const c=this.ctx,src=c.createBufferSource(),g=c.createGain()
    src.buffer=buffer;src.playbackRate.value=pitch*(variation?1+variation*scatter():1)*(this.field?.source??1)
    g.gain.value=level;src.connect(g)
    if(pan&&c.createStereoPanner){
      const side=c.createStereoPanner()
      side.pan.value=pan
      g.connect(side).connect(dest)
    }else g.connect(dest)
    if(this.impulses){
      this.impulses.add(src)
      src.onended=()=>this.impulses.delete(src)
    }
    src.start((this.renderTime??c.currentTime)+delay/(this.speed??1)+(this.field?.delay??0))
  }

  mix(settings={}){
    for(const channel of ['engine','road','weather','valve']){
      const gain=this[channel+'Bus'].gain
      const value=settings[(channel==='valve'?'road':channel)+'Volume']??1
      if(this.running)gain.setTargetAtTime(value,this.ctx.currentTime,.018)
      else {
        gain.cancelScheduledValues?.(this.ctx.currentTime)
        gain.value=value
      }
    }
  }

  set(muted,level,settings){
    this.muted=muted;this.level=level;this.settings=settings
    if(this.master){
      this.master.gain.setTargetAtTime(muted?0:level,this.ctx.currentTime,.01)
      this.mix(settings)
    }
  }

  // The garage stays audible with the engine off. Replay speed, Doppler,
  // distance delays and the vehicle low-pass must not carry into the garage.
  latch(cue){
    const clip=this.voices?.clips[cue]
    if(!this.ctx||this.muted||!this.level||!clip)return
    const c=this.ctx,src=c.createBufferSource(),g=c.createGain()
    src.buffer=clip
    g.gain.value=(cue.startsWith('lift')?.275:.425)*(this.settings?.roadVolume??1)
    src.connect(g).connect(this.master)
    src.start()
  }

  ui(cue){
    const clip=this.voices?.clips[cue]
    if(!clip||this.muted||!this.level)return
    const c=this.ctx,src=c.createBufferSource(),g=c.createGain()
    src.buffer=clip
    // Clock and stopwatch bypass the moving car, including slow replay.
    const clock=cue==='count'||cue==='green'
    g.gain.value=clock?.49:cue==='watch'?.42:cue==='confirm'?.194:.158
    if(cue==='green')src.playbackRate.value=1.28
    src.connect(g).connect(this.master)
    src.start()
  }

  stop(){
    if(!this.ctx||!this.running)return
    this.running=false
    for(const src of this.impulses||[])src.stop(this.ctx.currentTime+.036)
    this.impulses?.clear()
    this.bus.gain.setTargetAtTime(0,this.ctx.currentTime,.014)
  }

  update(vehicle,profile,cam,mic=null,rate=1){
    if(!this.ctx||!this.voices)return
    const field=this.field=perspective(mic,rate)
    enginePosition(field,cam,profile,mic,vehicle.condition?.trunk||0)
    const workshop=cam==='engine'
    if(workshop)cam=1
    const t=this.renderTime??this.ctx.currentTime
    const {rpm,gas,gear,impact,clutch=0,bump=0}=vehicle
    const inside=cam===0,hood=cam===1
    const set=(p,x,d=.035)=>p.setTargetAtTime(x,t,d)
    this.speed=rate
    if(this.direct){
      set(this.direct.gain,field.gain,.018)
      set(this.air.frequency,field.hz,.022)
      if(this.stereo)set(this.stereo.pan,clamp1(field.pan+this.lean),.016)
    }
    if(!this.running){
      this.impulses??=new Set()
      this.lastHit=impact;this.lastGear=gear;this.lastBump=vehicle.bumpCount
      this.lastSwipe=vehicle.wiper?.strokes
      this.lastCrash=vehicle.impactCount
      this.lastSplashTime=vehicle.elapsed
      this.lastRack=vehicle.carrier?.releasedAt
      this.lastStop=vehicle.condition?.trunkStop
      this.lastLoadKnock=-Infinity
      this.lastStrike=vehicle.condition?.serial||0;this.lastScreen=vehicle.condition?.screen||0
      this.turns=[NaN,NaN,NaN,NaN]
      this.lastGas=gas
      this.lastFailure=vehicle.condition?.failure
      this.running=true;set(this.bus.gain,1,.025)
      this.keyTurn=workshop?t:-Infinity
      if(workshop){
        const starter=profile.twinCarbs||profile.rearEngine||profile.sixteenValve?'fire':'start'
        this.hit(this.voices.clips[starter],.67,1,0,0,this.engineBus,0)
      }
    }
    const damage=vehicle.condition
    const bay=profile.loadBay,open=bay?hatchGap(damage):0
    const seated=inside&&!!bay
    if(seated&&!this.bay&&this.direct&&this.ctx.createBiquadFilter)this.bay=new LoadBaySound(this,bay)
    this.bay?.update(set,seated,open)
    if(this.ignition){
      // A stalled vehicle still has tyre noise and the roof keeps drumming.
      const failed=damage?.failure
      set(this.ignition.gain,failed?clamp(rpm/Math.max(800,vehicle.spec.idle*1.35))*.66:1,.025)
      if(failed&&!this.lastFailure){
        this.hit(this.clunk,.38,.72,.01,-.19)
        this.hit(this.tyre,.16,.71,.12,-.19)
      }
      this.lastFailure=failed
    }
    const competition=!!(profile.twinCarbs||profile.sixteenValve)
    const rev=competition?clamp((rpm-1060)/5720):clamp((rpm-850)/4800)
    const shift=clamp((clutch-.015)/.08)
    const load=gas*(1-.88*shift)*(vehicle.limiting||rpm>(vehicle.spec?.redline||5650)?.22:1)
    // Valve and exhaust samples already contain small fluctuations in
    // timing and level. The simulation alone drives their common pitch.
    const crank=Math.max(50,rpm*profile.cylinders*.25)
    const startFade=workshop?clamp((t-this.keyTurn-.53)*1.44+gas):1
    this.voices.drive(set,vehicle,crank,load,cam,shift,mic,field,profile,open,startFade)
    if(!mic&&vehicle.wiper?.strokes>this.lastSwipe)this.voices.wipe(vehicle,cam)
    if(this.echo){
      const wooded=vehicle.track.id==='santa',wall=vehicle.track.id==='balea'
      const side=clamp((vehicle.offset+4)/8)
      const space=(inside?.57:hood?.84:1)*field.echo
      const roof=vehicle.cover||0
      if(vehicle.track.id==='bicaz'){
        // A wide bend lets the longer paths die out. In the narrows the
        // close wall changes ear as the car crosses the stream.
        const s=vehicle.s
        const reach=clamp((s-1030)/159)*clamp((2920-s)/189)
        const near=clamp((s-97)/115)*clamp((541-s)/110)
        const stone=reach+near
        const r=.41*near+reach*clamp((s-1934)/70)
        set(this.echo[0],space*(.054+.165*r+.056*stone*side+.339*roof),.048)
        set(this.echo[1],space*(.049+.167*(stone-r)+.05*stone*(1-side)+.311*roof),.073)
        set(this.echo[2],space*(.036+.126*stone+.155*roof),.133)
      }else{
        set(this.echo[0],space*(wall?.11+side*.14+roof*.38:wooded?.107+side*.049:.041),.053)
        set(this.echo[1],space*(wall?.049+roof*.29:wooded?.111-side*.041:.034),.083)
        set(this.echo[2],space*(wall?.092+roof*.21:wooded?.059:.026),.144)
      }
    }
    set(this.cabin.frequency,inside?4190+open*1290:hood?10200:mic?10100:6900,.085)
    // A shut exhaust brake muffles the pipe.
    set(this.pipe.frequency,(profile.exhaustHz+590*rev+1470*load+755)*profile.warmth*(1-.5*(vehicle.shut||0)))
    set(this.inlet.frequency,(1240+1810*rev+2540*load)*field.tone*(profile.weber?1.54:competition?1.27:1))
    if(!damage?.failure&&!profile.diesel&&this.lastGas>.44&&gas<=.44&&rev>.49&&!shift){
      const level=(competition?.213:.096)*(.62+.38*rev)*(inside?.77:1)
      this.hit(this.voices.clips.overrun,level,1.02,.04,-.18,this.pipe)
    }
    if(this.lastGear!==gear){
      const clips=this.voices.clips
      this.hit(gear<this.lastGear?clips.lever:clips.shift,inside?.41:.184,1,0,.24,this.engineBus)
      this.hit(this.tyre,inside?.126:.088,1.24,.148,0,this.engineBus)
    }
    if(profile.airBrakes)(this.airBrakes??=new AirBrakeSound(this)).update(set,vehicle,cam,field,profile.airBrakes,profile.airServo)
    else this.airBrakes?.quiet(set)
    if(vehicle.spec?.exhaustBrake)(this.exhaustBrake??=new ExhaustBrakeSound(this)).update(set,vehicle,cam,field,profile.cylinders)
    else this.exhaustBrake?.quiet(set)
    if(vehicle.bumpCount>this.lastBump){
      // Play each axle's own contact and preserve spacing when a slow video
      // frame straddles two or more strikes.
      const events=vehicle.knocks||[]
      const first=Math.max(this.lastBump,vehicle.bumpCount-Math.max(events.length,1))
      const begin=events[first%events.length]?.time??0
      for(let i=first;i<vehicle.bumpCount;i++){
        const e=events[i%events.length]
        const pan=(e?.side??vehicle.bumpSide??0)*(inside?.55:.35)
        const intensity=e?.level??vehicle.bumpLevel??bump
        const delay=e?Math.max(0,Math.min(.15,e.time-begin)):0
        if(bay)loadKnock(this,e,open,pan,delay,inside)
        if(e?.joint){
          this.hit(this.voices.clips.joint,intensity*.44,e.front?1.32:1.04,delay,pan)
          this.hit(this.clunk,intensity*.241,e.front?1.77:1.56,delay+.011,pan)
        }else{
          this.hit(this.tyre,intensity*.86,e?.front?1.04:.88,delay,pan)
          this.hit(e?.front?this.clunk:this.voices.clips.drop,intensity*.226,1.35,.027+delay,pan)
        }
      }
    }
    splashSounds(this,vehicle,inside,mic)
    if(bay&&damage)hatchContact(this,vehicle,inside)
    if(damage)contactSounds(this,vehicle,inside,mic)
    else if(vehicle.impactCount>this.lastCrash||impact>this.lastHit+.14){
      const pan=vehicle.hitSide*.58,level=Math.max(.19,impact)
      this.hit(this.crash,level,vehicle.contactSurface==='steel'?1.23:.86,0,pan)
      this.hit(this.tyre,level*.49,.74,.075,pan)
      if(vehicle.contactSurface==='steel')this.hit(this.clunk,level*.55,1.8,.048,pan)
    }
    this.lastGas=gas;this.lastCrash=vehicle.impactCount;this.lastSwipe=vehicle.wiper?.strokes
    this.lastHit=impact;this.lastGear=gear;this.lastBump=vehicle.bumpCount
  }
}
