import {clamp} from './stages.js'

// The score of NO VECI. Fast driving earns points all the time, and each car
// passed earns more the closer it was. Passes raise a multiplier that fades
// without new ones. A crash ends the run: the points start again from zero.
export const patience=8,topMultiplier=10
export const grades=[
  {gap:.55,points:300,raise:.5,name:'Shaved it!'},
  {gap:1.1,points:150,raise:.25,name:'Close pass'},
  {gap:3,points:50,raise:.1,name:'Pass'}
]
const pace=50
export class HesiScore{
  constructor(best=0){
    this.best=best
    this.runs=[]
    this.reset()
  }
  reset(){
    this.points=0
    this.multiplier=1
    this.left=0
    this.count=0
    this.close=0
    this.seen=null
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
    const crashed=t.hits>this.hits||v.impactCount>this.knocks||v.excursion&&!this.off
    this.hits=t.hits;this.knocks=v.impactCount;this.off=!!v.excursion
    const passes=t.passes.filter(pass=>pass.id>this.seen)
    if(passes.length)this.seen=passes.at(-1).id
    if(crashed||v.retired){
      const run=this.end()
      if(run)events.push({kind:'crash',...run})
      return events
    }
    if(v.speed>pace&&!v.excursion)this.points+=dt*(v.speed-pace)*.5*this.multiplier
    if(this.left>0&&(this.left-=dt)<=0){this.left=0;this.multiplier=1}
    for(const pass of passes){
      if(pass.speed<pace)continue
      const grade=grades.find(g=>pass.gap<g.gap)
      if(!grade)continue
      const points=Math.round(grade.points*clamp(pass.speed/80,.6,2)*(pass.oncoming?1.5:1)*this.multiplier/5)*5
      this.points+=points
      this.multiplier=Math.min(topMultiplier,+(this.multiplier+grade.raise).toFixed(2))
      this.left=patience
      this.count++
      if(grade!==grades[2])this.close++
      events.push({kind:'pass',points,name:grade.name,oncoming:pass.oncoming,close:grade!==grades[2]})
    }
    return events
  }
  end(){
    const points=Math.round(this.points),run={points,count:this.count,close:this.close,record:points>this.best}
    if(run.record)this.best=points
    this.points=0;this.multiplier=1;this.left=0;this.count=0;this.close=0
    if(points<1)return null
    this.runs.push(run)
    return run
  }
}
