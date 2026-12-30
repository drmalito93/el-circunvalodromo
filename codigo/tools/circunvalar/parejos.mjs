// Measures what each car's tyres hold, dry and wet, and drives it round the
// Monserrate circuit the way the rivals of a race do. The lap time says which
// cars are evenly matched. Run again after adding a car or changing one:
// VITE_STAGE=circunvalar node tools/circunvalar/parejos.mjs
import {writeFileSync} from 'node:fs'
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads'
import {availableParallelism} from 'node:os'
const {cars}=await import('../../src/cars/index.js')
const {Vehicle}=await import('../../src/physics.js')
const {weatherProfiles}=await import('../../src/climate.js')
const {circuits,raceOf}=await import('../../src/circunvalar/circuits.js')
const {RaceField}=await import('../../src/racing/field.js')
const {carPace}=await import('../../src/racing/carPace.js')

const pan={id:'pan',andes:true,surface:'asphalt',length:1e5,width:12,splits:[],
  sample:s=>({x:0,y:0,z:-s,s,slope:0,bank:0,heading:0,curvature:0,left:6,right:6})}
const input=o=>({gas:0,brake:0,turn:0,hand:false,shift:0,analog:true,wheel:true,...o})
function grip(car,climate){
  const start=u=>Object.assign(new Vehicle(pan,car.dynamics,climate),{u,gear:3})
  let side=0,stop=0
  const v=start(17)
  for(let i=0;i<720;i++){
    v.advance(input({turn:Math.min(1,i/700),gas:v.u<17?.6:0}))
    if(i>60)side=Math.max(side,v.u*v.rate)
  }
  for(const brake of [.4,.55,.7,.85,1]){
    const v=start(25);let t=0
    while(v.u>8&&t<9){v.advance(input({brake}));t+=1/120}
    stop=Math.max(stop,17/t)
  }
  return [side,stop]
}
// A clean lap decides. Whoever runs wide is given less to work with.
function lap(car,climate,row){
  const track=raceOf(circuits.find(c=>c.id==='circuito-monserrate'),1)
  for(let round=0;round<5;round++){
    carPace[car.id]=row
    const field=new RaceField(track,[{car,livery:car.livery}],{climate,seed:4}),[d]=field.drivers
    let wideOf=0,n=0
    d.wait=0
    while(d.done===null&&n<120*900&&(!d.saved||round===4)){
      field.advance(null);n++
      const p=d.v.track.sample(d.v.s),out=Math.abs(d.v.offset)-(d.v.offset<0?p.left:p.right)
      if(out>.1)wideOf++
    }
    if(d.done!==null&&(round===4||wideOf<180))return [d.done,row]
    const k=climate.wetness?2:0
    row=row.map((v,i)=>i===k||i===k+1?v*.95:v)
  }
  return [null,row]
}
if(!isMainThread){
  parentPort.on('message',i=>{
    const car=cars[i],{circunvalar:dry,avenueShower:wet}=weatherProfiles
    let row=[...grip(car,dry),...grip(car,wet),0]
    const [time,first]=lap(car,dry,row),[rain,second]=lap(car,wet,first)
    parentPort.postMessage({i,row:[...second.slice(0,4),time],rain})
  })
}else{
  const rows=[],workers=Math.min(4,availableParallelism());let next=0
  await Promise.all(Array.from({length:workers},()=>new Promise((done,fail)=>{
    const w=new Worker(new URL(import.meta.url)),give=()=>next<cars.length?w.postMessage(next++):(w.terminate(),done())
    w.on('message',m=>{rows.push({...m,car:cars[m.i]});give()}).on('error',fail)
    give()
  })))
  rows.sort((a,b)=>a.row[4]-b.row[4])
  for(const r of rows)console.log(r.car.id.padEnd(30),r.row.map(v=>v?.toFixed(2)).join(' '),'rain',r.rain?.toFixed(1))
  writeFileSync(new URL('../../src/racing/carPace.js',import.meta.url),
    '// Written by tools/circunvalar/parejos.mjs, quickest first: grip in bends and\n// under braking, dry and then wet, and the lap of the Monserrate circuit.\nexport const carPace={\n'+
    rows.map(r=>`  '${r.car.id}':[${r.row.map(v=>+(v??999).toFixed(2)).join(',')}]`).join(',\n')+'\n}\n')
}
