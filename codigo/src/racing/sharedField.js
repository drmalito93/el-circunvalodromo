import {RaceField,placeCar} from './field.js'
import {Vehicle,stepSize} from '../physics.js'
import {gridPlace,raceOf} from '../circunvalar/circuits.js'
import {clamp} from '../stages.js'

// The field of a live race with a friend. Both computers drive the four
// rivals on the same clock and from the same start, so they agree but for what
// the two people do to them. Where they don't, the host is right: it says
// where its rivals were, and the guest compares that with its own memory of
// the same moment and moves its rivals over little by little.
const every=6,memory=80
const keys=['s','offset','yaw','u','v','rate']
const turn=a=>Math.atan2(Math.sin(a),Math.cos(a))
const round=x=>Math.round(x*1000)/1000
export class SharedField extends RaceField{
  // `friend` is {name,car,pose(time),result()}: the car as last heard of, and
  // {ms,laps} or {out} once it is over.
  constructor(track,entries,options,{side,friend,tell=()=>{}}){
    super(track,entries,options)
    Object.assign(this,{side,friend,tell,steps:0,heardAt:-1})
    const quiet=options.course&&Object.assign(Object.create(options.course),{crowd:null})
    const v=new Vehicle(raceOf(track.base,options.laps+1),friend.car.dynamics,options.climate,quiet,friend.car.livery)
    const place=gridPlace(track,entries.length+(side==='host'?1:0))
    placeCar(v,place.s,place.offset)
    this.others=[{v,driver:{id:'friend',name:friend.name,car:friend.car,laps:[]},done:null,away:false}]
    for(const d of this.drivers)d.past=[]
  }
  get host(){return this.side==='host'}
  get time(){return this.steps*stepSize}
  // Nothing plays a live race again, so the tape needs no copy.
  fork(){return this}
  // The grid idles as long as each browser took to load. The race itself
  // starts the same for both.
  advance(player,dt=stepSize){
    if(!this.steps)this.tick=0
    const other=this.hear(),pose=other.done===null&&!other.out?this.friend.pose(this.time):null
    other.away=!pose
    if(pose){
      const {v}=other
      Object.assign(v,{s:pose.s,offset:pose.offset,yaw:pose.yaw,u:pose.speed,v:0,rate:0,steer:pose.steer,brake:pose.brake,field:null,excursion:null})
    }
    super.advance(player,dt)
    this.steps++
    if(this.steps%every===0)for(const d of this.drivers){
      d.past.push([this.time,...keys.map(k=>d.v[k])])
      if(d.past.length>memory)d.past.shift()
    }
    if(this.host)for(const d of this.drivers)if(d.done!==null&&!d.told){d.told=true;this.tell(d.id,Math.round(d.done*1000),d.laps.map(t=>Math.round(t*1000)))}
  }
  hear(){
    const [other]=this.others,result=this.friend.result()
    other.out=result?.out?'Left the race':''
    other.done=result?.ms?result.ms/1000:null
    if(result?.laps)other.driver.laps=result.laps.map(ms=>ms/1000)
    return other
  }
  standings(player){
    this.hear()
    return super.standings(player)
  }
  report(){
    return {at:round(this.time),cars:this.drivers.map(d=>d.gone||d.v.excursion?null:[...keys.map(k=>round(d.v[k])),round(d.shift)])}
  }
  correct({at,cars}={}){
    if(this.host||!Number.isFinite(at)||at<=this.heardAt||!Array.isArray(cars))return
    // Reports that came through the site are old and few, so each says more.
    const share=clamp((at-this.heardAt)*4,.15,1)
    this.heardAt=at
    this.drivers.forEach((d,i)=>{
      const told=cars[i],{past,v}=d
      if(d.gone||!Array.isArray(told)||told.length!==keys.length+1||!told.every(Number.isFinite))return
      const n=past.findIndex(row=>row[0]>=at-1e-6)
      if(n<0)return
      const b=past[n],a=past[n-1]??b,f=b===a?1:clamp((at-a[0])/(b[0]-a[0]),0,1)
      const gap=keys.map((k,j)=>told[j]-(a[j+1]+(b[j+1]-a[j+1])*f))
      gap[2]=turn(gap[2])
      if(Math.abs(gap[0])>18||v.excursion||v.field&&Math.abs(gap[1])>3){
        const {lights,elapsed}=v,s=clamp(v.s+gap[0],v.track.entryLimit,v.track.length-2)
        placeCar(v,s,clamp(told[1],-6,6))
        Object.assign(v,{lights,elapsed,u:clamp(told[3],-5,70)})
        d.past=[];d.shift=told[6]
        return
      }
      const move=gap.map(g=>g*share)
      keys.forEach((k,j)=>{v[k]+=move[j]})
      d.shift+=(told[6]-d.shift)*share
      for(const row of past)move.forEach((m,j)=>{row[j+1]+=m})
    })
  }
  // The host saw one of the rivals finish.
  home(i,ms,laps){
    const d=this.drivers[i]
    if(this.host||!d||!Number.isFinite(ms))return
    d.done=ms/1000;d.sure=true
    if(Array.isArray(laps)&&laps.every(Number.isFinite))d.laps=laps.map(t=>t/1000)
  }
}
