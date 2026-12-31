// Fastest believable time for each stage, for server/limits.js. A point
// mass laps the centreline with more grip, power and road than any car here.
// Usage: VITE_STAGE=circunvalar node tools/circunvalar/limits.mjs
import {writeFile} from 'node:fs/promises'
import {stages} from '../../src/stages.js'
import {own} from '../../src/variant.js'
import {cars} from '../../src/cars/index.js'
import {circuits} from '../../src/circunvalar/circuits.js'
import {recordKey,timesKey} from '../../src/timing.js'

const grip=10.8,brakes=11,power=100,top=56,launch=6
const limits={stages:{},cars:cars.map(car=>timesKey(car).slice('times.'.length))}
// `round` laps a closed circuit: at speed over the line, and into the next lap.
function measure(t,round=false){
  const n=Math.floor(t.length),v=new Float64Array(n+1)
  for(let s=0;s<=n;s++){
    // Average the bend over 20 m and let the car use the width of the road.
    let bend=0
    for(let k=-10;k<=10;k++)bend+=t.sample(round?s+k:Math.min(n,Math.max(0,s+k))).curvature/21
    const radius=1/Math.max(1e-6,Math.abs(bend))+t.width/2
    v[s]=Math.min(top,Math.sqrt(grip*radius))
  }
  if(!round)v[0]=0
  let time=0
  for(let pass=round?0:1;pass<2;pass++){
    if(round)v[0]=v[n]=Math.min(v[0],v[n])
    for(let s=n;s>0;s--)v[s-1]=Math.min(v[s-1],Math.sqrt(v[s]**2+2*brakes))
    time=0
    for(let s=0;s<n;s++){
      v[s+1]=Math.min(v[s+1],Math.sqrt(v[s]**2+2*Math.min(launch,power/Math.max(1,v[s]))))
      time+=2/(v[s]+v[s+1])
    }
  }
  // The same lap as a ceiling for speed, in km/h every 25 m.
  const ceiling=[]
  for(let s=0;s<n;s+=25)ceiling.push(Math.ceil(3.6*Math.max(...v.slice(s,s+26))))
  return {length:t.length,width:t.width,fastest:Math.round(time*900),ceiling:ceiling.join(' ')}
}
for(const t of stages.filter(t=>!t.roam))limits.stages[recordKey(t)]=measure(t)
const laps=own?Object.fromEntries(circuits.map(t=>[t.id,measure(t,true)])):null
await writeFile(new URL('../../server/limits.js',import.meta.url),
  '// Written by tools/circunvalar/limits.mjs. Run it again when a stage or a car changes.\n'+
  'export const limits='+JSON.stringify(limits,null,1)+'\n')
if(laps)await writeFile(new URL('../../server/lapLimits.js',import.meta.url),
  '// Written by tools/circunvalar/limits.mjs. Run it again when a circuit changes.\n'+
  'export const lapLimits='+JSON.stringify(laps,null,1)+'\n')
for(const [id,s] of Object.entries({...limits.stages,...laps}))console.log(id,s.fastest/1000,'s',(s.length*3.6e3/s.fastest).toFixed(0),'km/h')
