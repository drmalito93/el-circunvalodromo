import {copyDebris,copyBox} from './debris.js'
import {copyExcursion} from './excursion.js'
import {copyCondition} from './damage.js'
import {stepSize} from './physics.js'
import {MomentLog} from './moments.js'
import {clamp} from './stages.js'

// Retain the solver's exact input at 120 Hz, including analog values. A
// sparse set of checkpoints keeps arbitrary seeks cheap and deterministic.
// The director and the compact personal best line use 15 Hz landmarks.
export const ticksPerSecond=Math.round(1/stepSize)
const span=ticksPerSecond*2
const landmark=8
const snapshot=o=>Object.assign(Object.create(Object.getPrototypeOf(o)),o)
export function forkVehicle(v){
  const copy=snapshot(v)
  copy.spec={...v.spec}
  copy.condition=copyCondition(v.condition)
  copy.audience=v.audience?.map(a=>({...a}))
  copy.debris=copyDebris(v.debris)
  copy.carrier=v.carrier?{...v.carrier,body:v.carrier.body?copyBox(v.carrier.body):null}:null
  copy.field=v.field?{...v.field}:null
  copy.excursion=copyExcursion(v.excursion)
  if(v.traffic)copy.traffic=v.traffic.fork()
  copy.drive={...v.drive,...(v.drive.hybrid&&{hybrid:{...v.drive.hybrid}})}
  copy.ride={...v.ride}
  copy.wiper=snapshot(v.wiper)
  copy.film=snapshot(v.film)
  copy.film.arch=v.film.arch.slice()
  copy.film.water=v.film.water.slice()
  copy.film.surges=v.film.surges.slice()
  // Contact is a reference into the immutable list of holes. Retain its
  // identity across a seek so a wheel cannot hit the same lip twice.
  copy.tyres=v.tyres.map(t=>({...t,bed:{...t.bed},cut:{...t.cut},ground:{...t.ground},trail:t.trail?.slice()}))
  for(const name of ['splits','knocks','wheelDrop','wheelSpin','wheelSteer','waterByWheel'])
    copy[name]=v[name].slice()
  return copy
}
function pose(v,tick){
  return {s:v.s,offset:v.offset,yaw:v.yaw,u:v.u,v:v.v,penalty:v.penalty,tick,outside:!!(v.excursion||v.field),
    roll:v.roll+v.kickRoll,pitch:v.pitch+v.kickPitch,heave:v.heave,steer:v.steer,brake:v.brake}
}
function same(a,b){
  return a&&a.gas===b.gas&&a.brake===b.brake&&a.turn===b.turn&&
    a.hand===b.hand&&a.shift===b.shift&&a.analog===b.analog&&a.wheel===b.wheel&&a.simple===b.simple
}
function before(list,tick){
  let lo=0,hi=list.length
  while(lo+1<hi){
    const mid=(lo+hi)>>1
    if(list[mid].tick>tick)hi=mid
    else lo=mid
  }
  return lo
}

export class RallyTape{
  constructor(seconds=1800){
    this.limit=Math.max(2,seconds)*ticksPerSecond
    this.chapters=[]
    this.trace=[]
    this.tick=0
    this.topSpeed=0
    this.moments=new MomentLog(ticksPerSecond)
    this.cuts=[]
  }
  get start(){return this.chapters[0]?.tick??0}
  get duration(){return this.tick*stepSize}
  get available(){return (this.tick-this.start)*stepSize}
  mark(car){
    const head=this.chapters.at(-1)
    if(!head||head.state.penalty!==car.penalty)this.moments.reset(car)
    if(head&&head.state.penalty!==car.penalty)this.cuts.push(this.tick)
    if(head?.tick===this.tick)this.chapters.pop()
    this.chapters.push({tick:this.tick,state:forkVehicle(car),inputs:[]})
    if(this.trace.at(-1)?.tick===this.tick)this.trace.pop()
    this.trace.push(pose(car,this.tick))
    // Bound a forgotten tab or an unusually long drive. A normal stage
    // fits in the buffer many times over. Drop only complete chapters.
    if(this.tick-this.start>this.limit){
      while(this.chapters.length>1&&this.tick-this.chapters[1].tick>=this.limit)
        this.chapters.shift()
      const first=before(this.trace,this.start)
      if(first)this.trace.splice(0,first)
      this.cuts=this.cuts.filter(t=>t>=this.start)
      this.moments.trim(this.start)
    }
  }
  advance(v,input,settings={}){
    if(v.finished||v.retired)return
    let block=this.chapters.at(-1)
    if(!block||this.tick-block.tick>=span||block.state.lights!==v.lights||block.state.choke!==v.choke||
        block.state.wiper.mode!==v.wiper.mode||block.state.penalty!==v.penalty){
      this.mark(v)
      block=this.chapters.at(-1)
    }
    const last=block.inputs.at(-1)
    if(!same(last,input)||last.sensitivity!==settings.sensitivity||last.transmission!==settings.transmission||last.driving!==settings.driving){
      block.inputs.push({...input,tick:this.tick,sensitivity:settings.sensitivity,transmission:settings.transmission,driving:settings.driving})
    }
    // At the finish the solver clips the last movement to the line.
    // Keep the preceding tick so interpolation never brakes the ghost
    // early to account for the unused fraction of that last step.
    const approach=v.track.length-v.s<.8&&this.trace.at(-1)?.tick!==this.tick?pose(v,this.tick):null
    v.advance(input,settings)
    if(v.finished&&approach)this.trace.push(approach)
    this.tick++
    this.topSpeed=Math.max(this.topSpeed,v.speed)
    this.moments.observe(v,this.tick)
    if(block.state.penalty!==v.penalty)this.mark(v)
    else if(this.tick%landmark===0||v.finished)this.trace.push(pose(v,this.tick))
  }
  sample(tick){
    if(!this.trace.length)return null
    const n=before(this.trace,tick),a=this.trace[n],b=this.trace[n+1]
    if(!b||a.penalty!==b.penalty)return a
    const f=clamp((tick-a.tick)/(b.tick-a.tick),0,1)
    const value=k=>a[k]+(b[k]-a[k])*f
    const angle=b.yaw-a.yaw
    return {s:value('s'),offset:value('offset'),u:value('u'),v:value('v'),penalty:a.penalty,
      yaw:a.yaw+Math.atan2(Math.sin(angle),Math.cos(angle))*f,tick}
  }
}

export class TapeReader{
  constructor(tape){
    this.tape=tape
    this.tick=-1
  }
  atTick(tick){
    const tape=this.tape
    if(!tape.chapters.length)return null
    tick=clamp(Math.round(tick),tape.start,tape.tick)
    const block=tape.chapters[before(tape.chapters,tick)]
    if(this.chapter!==block||this.tick>tick){
      this.chapter=block
      this.tick=block.tick
      this.vehicle=forkVehicle(block.state)
      this.index=0
    }
    const events=block.inputs
    while(this.tick<tick){
      if(events[this.index+1]?.tick<=this.tick)this.index++
      const e=events[this.index]
      this.vehicle.advance(e,e)
      this.tick++
    }
    return this.vehicle
  }
  at(seconds){return this.atTick(seconds*ticksPerSecond)}
}
