import {circuits,raceOf,gridPlace} from '../circunvalar/circuits.js'
import {RaceField,placeCar} from './field.js'
import {paceOf} from './pace.js'
import {hours,weathers} from './skies.js'
import {rivalries,mostLaps} from './rules.js'
import {SharedField} from './sharedField.js'
import {inLivery} from '../cars/index.js'

// "Circuitos de Carreras": what the driver picks, who lines up, and the story
// of one race. main.js owns the screens.
export const grid=6
export const lapChoices=Array.from({length:mostLaps},(_,i)=>i+1)
export {rivalries}
// How the rivals drive. `strength` is the share of the grip they use, `spread`
// how far they are from each other. Past 1 they only spin, so the hardest ones
// get a better car instead (`extra`).
export const levels={easy:{strength:.6,spread:1.4},medium:{strength:.85},hard:{strength:1},expert:{strength:1,spread:.7,extra:.05}}
export function readPick(saved={}){
  const one=(list,value,other)=>list.includes(value)?value:other
  return {circuit:one(circuits.map(c=>c.id),saved.circuit,circuits[0].id),laps:one(lapChoices,saved.laps,2),
    hour:one(hours,saved.hour,'morning'),weather:one(weathers,saved.weather,'clear'),rivals:one(rivalries,saved.rivals,'even'),
    level:one(Object.keys(levels),saved.level,'medium')}
}
export const circuitOf=pick=>circuits.find(c=>c.id===pick.circuit)
export function turnPick(pick,what,step){
  const list={circuit:circuits.map(c=>c.id),laps:lapChoices,hour:hours,weather:weathers,rivals:rivalries,level:Object.keys(levels)}[what]
  return {...pick,[what]:list[(list.indexOf(pick[what])+step+list.length)%list.length]}
}
// The cars that lap closest to this one, measured by the same driver in all.
export function matched(car,fleet,count=grid-1){
  const mine=Math.log(paceOf(car).lap)
  return fleet.filter(c=>c.id!==car.id).map(c=>({car:c,gap:Math.abs(Math.log(paceOf(c).lap)-mine)}))
    .sort((a,b)=>a.gap-b.gap).slice(0,count).map(entry=>entry.car)
}
// Five rivals, front of the grid first, no two dressed alike if it can be helped.
export function lineUp(car,fleet,rivals,random=Math.random,count=grid-1,worn=car.livery.id){
  if(rivals==='same'){
    const paints=(car.liveries??[car.livery]).filter(l=>l.id!==worn)
    const pool=paints.length?paints:[car.livery]
    const from=Math.floor(random()*pool.length)
    return Array.from({length:count},(_,i)=>inLivery(car,pool[(from+i)%pool.length].id))
  }
  const cars=matched(car,fleet,count)
  for(let i=cars.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1));[cars[i],cars[j]]=[cars[j],cars[i]]
  }
  return cars.map(c=>{const list=c.liveries??[c.livery];return inLivery(c,list[Math.floor(random()*list.length)].id)})
}
export class Cup{
  // `people` share the last places of the grid. With a `room` both computers
  // must line up the same cars, so its name decides instead of chance.
  constructor(pick,car,fleet,{people=1,room=''}={}){
    this.people=people
    this.room=room
    this.pick=pick
    this.circuit=circuitOf(pick)
    this.track=raceOf(this.circuit,pick.laps)
    this.car=car
    let luck=[...room].reduce((n,c)=>(n*31+c.charCodeAt(0))%2147483647,7)
    const random=room?()=>(luck=luck*16807%2147483647)/2147483647:Math.random
    this.rivals=lineUp(car,fleet,pick.rivals,random,grid-people,room?null:car.livery.id)
    this.seed=1+Math.floor(random()*9999)
  }
  // The driver starts at the back, with everybody to pass.
  board(vehicle,climate,course,shared=null){
    const place=gridPlace(this.track,shared?.side==='host'?grid-2:grid-1)
    placeCar(vehicle,place.s,place.offset)
    vehicle.traffic=this.line(climate,course,shared)
    this.laps=0
    this.over=false
  }
  line(climate,course,shared=null){
    const options={climate,course,laps:this.pick.laps,seed:this.seed+(shared?.round??this.round),...levels[this.pick.level]}
    this.round++
    const entries=this.rivals.map(car=>({car,livery:car.livery}))
    return this.field=shared?new SharedField(this.track,entries,options,shared):new RaceField(this.track,entries,options)
  }
  round=0
  // Order, lap and the distance in seconds to the cars around.
  status(vehicle){
    const rows=vehicle.traffic.standings(vehicle),at=rows.findIndex(row=>row.you),me=rows[at]
    const gap=other=>other&&(other.done!==null?null:Math.abs(other.s-me.s)/Math.max(8,(other.v.u+vehicle.u)/2))
    return {rows,place:at+1,lap:Math.min(this.track.laps,Math.max(1,1+Math.floor(vehicle.s/this.circuit.length))),
      ahead:rows[at-1]&&{name:rows[at-1].driver.name,gap:gap(rows[at-1])},behind:rows[at+1]&&{name:rows[at+1].driver.name,gap:gap(rows[at+1])}}
  }
}
// The quickest lap of a list of times at the line.
export const bestLap=times=>times.length?Math.min(...times.map((t,i)=>t-(times[i-1]??0))):null
