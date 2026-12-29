import {clamp} from './stages.js'
import {grades,patience,pace,cruise,passPoints,raise,leastPoints,mostPasses,passFields} from './hesiRules.js'
export {patience,topMultiplier,grades} from './hesiRules.js'

// The score of NO VECI. Fast driving earns points all the time, and each car
// passed earns more the closer it was. Passes raise a multiplier that fades
// without new ones. A crash ends the run: the points start again from zero.
// The multiplier earns a cheer at each of these.
const combos=[2,3,5,7,10]
// Seconds between cheers for single passes, and between knocks of one crash.
const breath=2.5,settle=3
// A wreck: closing on a car faster than this, in m/s, or hitting anything else this hard.
const wreckSpeed=7,wreckImpact=.6
export class HesiScore{
  constructor(best=0){
    this.best=best
    this.runs=[]
    this.reset()
  }
  reset(){
    this.clear()
    this.seen=null
    this.clock=0;this.cheered=-Infinity;this.struck=-Infinity;this.wrecked=false
  }
  clear(){
    this.points=0;this.multiplier=1;this.left=0;this.count=0;this.close=0
    this.time=0;this.log=[]
  }
  // A new car on the road, after a restart or at the end of the avenue.
  board(v){
    this.hits=v.traffic?.hits??0
    this.knocks=v.impactCount
    this.off=!!v.excursion
    this.seen=v.traffic?.serial??0
    this.at=v.elapsed
  }
  // Returns what just happened, for the HUD: passes and the end of a run.
  update(v){
    const events=[],dt=clamp(v.elapsed-this.at,0,.25),t=v.traffic
    this.at=v.elapsed
    this.clock+=dt
    const hit=t.hits>this.hits,crashed=hit||v.impactCount>this.knocks||v.excursion&&!this.off
    this.hits=t.hits;this.knocks=v.impactCount;this.off=!!v.excursion
    const passes=t.passes.filter(pass=>pass.id>this.seen)
    if(passes.length)this.seen=passes.at(-1).id
    if(crashed||v.retired){
      const run=this.end(),heavy=v.retired||hit&&t.force>wreckSpeed||v.impact>wreckImpact
      const again=this.clock-this.struck>settle
      if(again)this.wrecked=false
      // One crash is several knocks. It speaks once, or twice if it gets worse.
      if(run?.points>=leastPoints||again||heavy&&!this.wrecked){
        events.push({kind:'crash',points:0,record:false,...run,heavy})
        this.wrecked=heavy
      }
      this.struck=this.clock
      return events
    }
    this.time+=dt
    if(!v.excursion)this.points+=dt*cruise(v.speed)*this.multiplier
    if(this.left>0&&(this.left-=dt)<=0){this.left=0;this.multiplier=1}
    for(const pass of passes){
      const speed=Math.round(pass.speed)
      if(speed<pace)continue
      const grade=grades.find(g=>pass.gap<g.gap)
      if(!grade)continue
      const points=passPoints(grade,speed,pass.oncoming,this.multiplier)
      if(this.log.length<mostPasses*passFields)this.log.push(Math.round(this.time*10),speed,grades.indexOf(grade),pass.oncoming?1:0)
      const before=this.multiplier
      this.points+=points
      this.multiplier=raise(this.multiplier,grade)
      this.left=patience
      this.count++
      if(grade!==grades[2])this.close++
      const combo=combos.some(n=>before<n&&this.multiplier>=n)
      const cheer=combo||(grade===grades[0]||pass.oncoming&&grade===grades[1])&&this.clock-this.cheered>breath
      if(cheer)this.cheered=this.clock
      events.push({kind:'pass',cheer,points,name:grade.name,oncoming:pass.oncoming,close:grade!==grades[2]})
    }
    return events
  }
  end(){
    const points=Math.round(this.points),run={points,count:this.count,close:this.close,record:points>this.best,seconds:Math.ceil(this.time),log:this.log}
    if(run.record)this.best=points
    this.clear()
    if(points<1)return null
    this.runs.push(run)
    return run
  }
}
