import {cues} from './soundBank.js'
import {SynthEngine} from './engineSynth.js'

const ramp=(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a)))
const intake=new Set(['followers','valveTrain','ram','mechanical','twins'])

// Match the differential input to the average tread speed on its two
// outputs. A locked front axle must go quiet even while the car slides.
function outputSpeed(v){
  const [lf,lr,rf,rr]=v.tyres
  const axle=v.spec.driven
  const speed=axle==='4x4'&&v.drive.coupled?(lf.speed+lr.speed+rf.speed+rr.speed)*.25:
    axle==='rear'||(axle==='4x4'&&!v.spec.centreDiff&&v.spec.mainAxle!=='front')?(lr.speed+rr.speed)*.5:(lf.speed+rf.speed)*.5
  return Math.abs(speed)*v.spec.finalDrive/(2*Math.PI*v.spec.wheelRadius)
}

// Each recording has been retimed in crank angle. All sources start on
// the same audio sample and follow one common firing rate (rpm / 30 Hz).
export function powertrain(sound,clips,start){
  const engine=[]
  for(const [name,[,,firings]] of Object.entries(cues)){
    if(!firings)continue
    const clip=clips[name],air=intake.has(name)
    const rpm=30*firings/clip.duration
    const voice=sound.loop(clip,air?sound.inlet:sound.pipe,start)
    voice.rate.value=875/rpm
    engine.push({...voice,rpm,name,air})
  }
  const weights={},own={}
  const gears=sound.loop(clips.gears,sound.engineBus,start)
  function drive(set,v,crank,load,cam,shift,field,profile,startFade=1){
    const interior=cam===0,hood=cam===1
    const race=!!(profile.twinCarbs||profile.sixteenValve)
    const sport=profile.weber?1:profile.sixteenValve?.64:race?.75:profile.rearEngine?.17:0
    const pickup=v.spec.pickup
    const idle=ramp(crank,920,1450)
    const lower=ramp(crank,1200,2030)
    const mid=ramp(crank,1670,3250)
    const upper=ramp(crank,3290,5060)
    const high=ramp(crank,3950,6100)
    const onCam=ramp(crank,2390,4480)
    // Loud induction masks the quiet tappets on a throttle blip. Keep
    // them on the idle and cruise bands where the recorded timbre fits.
    const valve=(1-.70*load)*(1-.47*shift)*(profile.rearEngine?1.19:pickup?.78:1)
    const throttle=.39+.61*load
    const coast=(1-load)*ramp(crank,2100,3860)*(1-shift)
    // Let the exhaust keep its low orders as the intakes open up.
    // The extra inlet on the twin-carb cars comes in under load.
    weights.tickover=.76*(1-idle)**.63
    weights.advance=(.18+.47*idle)*(1-lower)**.65
    weights.road=(.29*idle+.5*lower)*(1-.91*mid)*(1-.98*upper)
    weights.hard=.79*mid*(1-upper)**.67*(1-.46*coast)
    weights.pull=.78*upper**.73*(1-.36*coast)*(1-.46*sport*high)
    weights.liftOff=.52*coast
    weights.followers=valve*.156*(1-ramp(crank,1070,1610))
    weights.valveTrain=valve*.104*idle*(1-ramp(crank,1940,3100))
    weights.ram=(.19+.32*load+.15*sport)*lower*(1-onCam)**.75
    weights.mechanical=(.29+.29*load+.16*sport)*mid*(1-.86*high)
    weights.twins=(.08+.77*sport)*throttle*(.21*upper+.79*high)
    const pipe=(hood?.58:interior?.79:1.04-.35*field.front)*field.pipe*(pickup?1.11:1)
      *(1+.72*(v.condition?.exhaust||0))
    const inlet=(hood?1.31:interior?.78:.47+.39*field.front)*field.inlet*(pickup&&!race?.72:1)
    const volume=startFade*(1-.31*shift)*(.57+.36*load+.152*mid)
    // An engine with its own synthesis replaces the recorded layers.
    const synth=profile.synth&&(own[profile.synth]??=new SynthEngine(sound,profile.synth))
    for(const id in own)if(own[id]!==synth)own[id].quiet(set)
    synth?.drive(set,Math.max(50,v.rpm),v.gas,load,cam,shift,field,startFade,v.condition?.exhaust)
    for(const voice of engine){
      set(voice.rate,field.source*crank/voice.rpm,.018)
      set(voice.gain,synth?0:weights[voice.name]*volume*(voice.air?inlet:pipe),voice.name==='followers'||voice.name==='valveTrain'?.012:.028)
    }

    // Gear mesh follows shaft speed, even when the clutch is released.
    const shaft=outputSpeed(v)
    const reverse=v.gear<0
    set(gears.rate,field.source*Math.min(3.2,.21+shaft*(reverse?.096:.03)),.023)
    set(gears.gain,ramp(shaft,.55,9.3)*(reverse?.174:.027+.056*load+.021*sport)
      *(pickup?1.23:1)*(1+1.14*(v.condition?.gearbox||0))
      *(interior?1:hood?.69:.36)*(1-.7*shift),.038)
  }
  return {engine,drive}
}
