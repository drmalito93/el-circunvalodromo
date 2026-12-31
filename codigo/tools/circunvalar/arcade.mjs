// Checks that Arcade driving is not the quicker way round, for anybody. The
// driver of the races laps a circuit through a keyboard, a gamepad and a
// steering wheel, in Simulation and in Arcade, trying harder and harder until
// the car no longer stays on the road. Prints the best lap of each. Run again after
// touching src/arcade.js or the physics:
// VITE_STAGE=circunvalar node tools/circunvalar/arcade.mjs [circuit] [car,car] [--wet]
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads'
import {availableParallelism} from 'node:os'
import {cars} from '../../src/cars/index.js'
import {Vehicle} from '../../src/physics.js'
import {weatherProfiles} from '../../src/climate.js'
import {circuits,raceOf} from '../../src/circunvalar/circuits.js'
import {RaceField} from '../../src/racing/field.js'
import {clamp} from '../../src/stages.js'

const devices=['keyboard','pad','wheel'],modes=['simulation','arcade']
const efforts=Array.from({length:13},(_,i)=>.65+.05*i)
const args=process.argv.slice(2).filter(a=>!a.startsWith('--'))
const circuit=args[0]||'circuito-parque'
// By name, or a share of the whole garage, as 1/4.
const [part,parts]=(args[1]||'').split('/').map(Number)
const names=parts?cars.filter((c,i)=>i%parts===part-1).map(c=>c.id):(args[1]||'renault-4-lider,renault-logan,chevrolet-swift-twincam,mazda-mx5,bmw-2002').split(',')

// The same intentions through each device. Keys are only up or down, and
// nobody taps them more than some ten times a second.
function hands(device){
  let next=0,held={turn:0,gas:0,brake:0}
  return (v,input)=>{
    if(device==='wheel')return input
    const c=v.spec,want=input.turn*c.maxSteer
    if(device==='pad'){
      const x=clamp(want/Math.min(c.maxSteer,.048+25/(42+v.u*v.u)),-1,1),a=Math.abs(x)
      return {...input,wheel:false,turn:Math.sign(x)*(-.45+Math.sqrt(.2025+2.2*a))/1.1}
    }
    if(v.elapsed>=next){
      next=v.elapsed+.09
      const miss=want-v.aim
      held={turn:Math.abs(miss)>.012?Math.sign(miss):Math.abs(want)>.02?held.turn*(Math.sign(held.turn)===Math.sign(want)):0,
        gas:+(input.gas>.45),brake:+(input.brake>.3)}
    }
    return {...input,...held,analog:false,wheel:false}
  }
}
function lap(car,track,climate,device,driving,strength){
  const field=new RaceField(track,[{car,livery:car.livery}],{climate,seed:4,strength,spread:0}),[d]=field.drivers
  const through=hands(device),{v}=d
  let out=0,n=0
  v.advance=(input,settings,dt)=>Vehicle.prototype.advance.call(v,through(v,input),{...settings,driving},dt)
  d.wait=0
  while(d.done===null&&n<120*900&&!d.saved){
    field.advance(null);n++
    const p=v.track.sample(v.s)
    if(Math.abs(v.offset)-(v.offset<0?p.left:p.right)>.1)out++
  }
  return d.done===null||out>120?null:d.done
}
if(!isMainThread){
  parentPort.on('message',({name,device,driving})=>{
    const track=raceOf(circuits.find(c=>c.id===workerData.circuit),1),car=cars.find(c=>c.id===name)
    const climate=weatherProfiles[workerData.wet?'avenueShower':'circunvalar']
    const laps=[]
    // Two efforts in a row off the road, after a clean one: no need to go on.
    for(const e of efforts){
      laps.push(lap(car,track,climate,device,driving,e))
      if(laps.some(Boolean)&&!laps.at(-1)&&!laps.at(-2))break
    }
    const clean=laps.filter(Boolean)
    parentPort.postMessage({name,device,driving,laps,best:clean.length?Math.min(...clean):null})
  })
}else{
  const jobs=names.flatMap(name=>devices.flatMap(device=>modes.map(driving=>({name,device,driving})))),rows=[]
  await Promise.all(Array.from({length:availableParallelism()},()=>new Promise((done,fail)=>{
    const w=new Worker(new URL(import.meta.url),{workerData:{circuit,wet:process.argv.includes('--wet')}})
    const give=()=>{const job=jobs.shift();job?w.postMessage(job):(w.terminate(),done())}
    w.on('message',m=>{rows.push(m);give()}).on('error',fail)
    give()
  })))
  const best=(name,device,driving)=>rows.find(r=>r.name===name&&r.device===device&&r.driving===driving)
  console.log(circuit.padEnd(28),devices.flatMap(d=>modes.map(m=>(d.slice(0,3)+'·'+m.slice(0,3)).padStart(9))).join(''))
  for(const name of names)console.log(name.padEnd(28),devices.flatMap(d=>modes.map(m=>(best(name,d,m).best?.toFixed(2)??'—').padStart(9))).join(''))
  if(process.argv.includes('--laps'))for(const r of rows)console.log(r.name,r.device,r.driving,r.laps.map(l=>l?.toFixed(1)??'—').join(' '))
}
