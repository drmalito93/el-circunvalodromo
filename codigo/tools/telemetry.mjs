import {Vehicle,neutralInput,stepSize} from '../src/physics.js'
import {cars} from '../src/cars/index.js'
import {stages,clamp} from '../src/stages.js'
import {localWeather} from '../src/climate.js'
const setups={'--gordini':'1300-807','--r100':'1300-r100','--break':'1300-break'}
const spec=(cars.find(car=>car.id===setups[process.argv.find(arg=>setups[arg])])||cars[0]).dynamics
const straight={width:7,sample:()=>({bank:0,slope:0,curvature:0}),surface:'asphalt',length:1e4,splits:[]}
const gas={...neutralInput(),gas:1},brake={...neutralInput(),brake:1}
function bench(surface,wetness){
  const road={...straight,surface}
  const car=new Vehicle(road,spec,{...localWeather(road),wetness})
  const results={surface,wetness}
  let rpm=0,slip=0,last=1
  const byTime=[]
  for(let i=0;i<120/stepSize;i++){
    car.advance(gas)
    if(i>10&&car.gear!==last){
      byTime.push([car.time,car.speed,rpm].map((v,i)=>+v.toFixed(i===0?2:i===1?1:0)))
      last=car.gear
    }
    if(car.speed>=80&&!results.t80)results.t80=+car.time.toFixed(2)
    if(car.speed>=100&&!results.t100)results.t100=+car.time.toFixed(2)
    slip=Math.max(car.wheelSlip,slip)
    rpm=car.rpm
  }
  results.top=+car.speed.toFixed(1)
  results.slip=+slip.toFixed(3)
  results.shifts=byTime
  const stop=new Vehicle(road,spec,{...localWeather(road),wetness})
  stop.u=100/3.6;stop.gear=4
  for(let i=0;i<10/stepSize&&stop.u>.01;i++)stop.advance(brake)
  results.stop=[+stop.s.toFixed(2),+stop.time.toFixed(2),+stop.u.toFixed(3)]
  console.log(JSON.stringify(results))
}
if(!process.argv.includes('--drive'))for(const s of ['asphalt','gravel'])for(const wet of [0,1])bench(s,wet)
if(!process.argv.includes('--bench'))for(const track of stages){
  const results={stage:track.id}
  const car=new Vehicle(track,spec)
  const speed=+(process.argv[2]||0)||14
  const dt=stepSize
  let offset=0,ay=0,roll=0,steer=0,shock=0,wet=0,bumps=0,hits=0,skid=0,first,spray=0
  while(!car.finished&&car.time<340){
    const p=track.sample(car.s+Math.max(3,car.u*.42)),look=track.sample(car.s+car.u*1.41)
    const desired=Math.min(speed,Math.sqrt(4.65/Math.max(.0005,Math.abs(p.curvature),Math.abs(look.curvature))))
    const y=clamp(16*p.curvature-5*car.yaw-.48*car.offset,-1,1)
    car.advance({...neutralInput(),analog:true,turn:y,gas:clamp((desired-car.u)*.7,0,1),brake:clamp((car.u-desired)*.65,0,1)})
    if(car.impact>0){hits++;first??=Math.round(car.s)}
    offset=Math.max(offset,Math.abs(car.offset));ay=Math.max(ay,Math.abs(car.ay));roll=Math.max(roll,Math.abs(car.view.roll))
    steer=Math.max(steer,Math.abs(car.steer));skid=Math.max(skid,car.slip)
    shock=Math.max(shock,Math.abs(car.shake));bumps=car.bumpCount
    wet+=(car.puddle||0)*dt
    if(car.puddle>.28)spray+=dt
  }
  console.log([track.id,car.time,car.s,offset,ay,roll,steer,skid,shock,bumps,wet,spray,hits,first].map(v=>v?.toFixed?+v.toFixed(3):v))
}
