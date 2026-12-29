// The fastest believable speed of each car at the two cameras, for
// server/trapLimits.js. Each car enters the straight faster than its bend
// allows and stays flat out, on the same slopes but with no bends or lean, so
// the driving does not matter. Some room is left for a push or a bug.
// Usage: VITE_STAGE=circunvalar node tools/circunvalar/radares.mjs
import {writeFile} from 'node:fs/promises'
import {stages} from '../../src/stages.js'
import {cars} from '../../src/cars/index.js'
import {Vehicle} from '../../src/physics.js'
import {timesKey} from '../../src/timing.js'
import {traps} from '../../src/trapRules.js'
import {driverInput} from '../pilot.js'

const before=650,entries=[30,38],gears=[3,4],room=1.08
const limits={}
for(const [id,trap] of Object.entries(traps)){
  const track={...stages.find(t=>t.id===id)},{sample}=track,list=limits[trap.way]={}
  track.sample=s=>({...sample(s),curvature:0,bank:0})
  for(const car of cars){
    // The box may drop to first when the car is set down at speed, so take
    // the best of several starts.
    let top=0
    for(const entry of entries)for(const gear of gears){
      const v=new Vehicle(track,car.dynamics)
      v.recover(trap.s-before)
      v.u=entry;v.gear=gear
      let best=0
      for(let i=0;v.s<trap.s&&i<120*40&&!v.excursion;i++){v.advance({...driverInput(v,60),gas:1,brake:0});best=v.speed}
      if(v.s>=trap.s&&!v.excursion)top=Math.max(top,best)
    }
    if(!top)throw new Error(car.id+' did not arrive')
    list[timesKey(car).slice('times.'.length)]=Math.round(top*10*room)
  }
}
await writeFile(new URL('../../server/trapLimits.js',import.meta.url),
  '// Written by tools/circunvalar/radares.mjs, in tenths of km/h. Run it again when a car changes.\n'+
  'export const trapLimits='+JSON.stringify(limits,null,1)+'\n')
for(const [way,list] of Object.entries(limits))for(const [car,top] of Object.entries(list))console.log(way,car,top/10)
