import test from 'node:test'
import assert from 'node:assert/strict'
import {own} from '../src/variant.js'
import {Vehicle,neutralInput} from '../src/physics.js'
import {cars} from '../src/cars/index.js'
import {weatherProfiles} from '../src/climate.js'

const skip=!own&&'only in El Circunvalódromo'
const road=(slope=0,bank=0)=>({andes:true,surface:'asphalt',width:1200,length:1e5,splits:[],
  sample:s=>({x:0,y:0,z:-s,s,slope,bank,heading:0,curvature:0,left:600,right:600})})
const start=(car,state,track=road())=>Object.assign(new Vehicle(track,car.dynamics,weatherProfiles.circunvalar),state)
const drive=(v,seconds,input,each,gears='automatic')=>{
  for(let i=0;i<seconds*120;i++){v.advance({...neutralInput(),...(typeof input==='function'?input(v):input)},{transmission:gears});each?.(v)}
  return v
}
const slip=v=>Math.abs(Math.atan2(v.v,Math.abs(v.u)))*180/Math.PI
const named=id=>cars.find(car=>car.id===id)

test('braking hard in a bend taken with the keys does not spin any car',{skip},()=>{
  for(const car of cars){
    const v=start(car,{u:20,gear:3});let most=0
    drive(v,1,{turn:1,gas:.3})
    drive(v,2.5,{turn:1,brake:1},v=>{if(v.u>4)most=Math.max(most,slip(v))})
    assert.ok(most<20,`${car.id} ${most.toFixed(0)}°`)
  }
})
test('steering into a slide started with the handbrake brings the car back',{skip},()=>{
  for(const id of ['renault-logan','bmw-2002','renault-18','mercedes-w123']){
    const v=start(named(id),{u:60/3.6,gear:2});let most=0
    drive(v,.17,{turn:1});drive(v,.43,{turn:1,hand:true})
    drive(v,2.5,v=>({turn:Math.sign(v.v)*(slip(v)>4),gas:.35}),v=>{most=Math.max(most,slip(v))})
    assert.ok(most>12&&most<40&&slip(v)<6,`${id} ${most.toFixed(0)}° then ${slip(v).toFixed(0)}°`)
    assert.ok(v.u>8)
  }
})
test('a slide at walking pace fades away instead of stopping dead',{skip},()=>{
  const v=start(named('renault-logan'),{u:3,v:3,gear:2})
  drive(v,.1,{});assert.ok(v.v>1.2)
  drive(v,.9,{});assert.ok(Math.abs(v.v)<.15)
})
test('a car crawls round a tight corner without wobbling and stands still on a slope',{skip},()=>{
  for(const car of cars){
    const v=start(car,{u:2,gear:1}),rates=[]
    drive(v,1.5,{turn:1,gas:.12})
    drive(v,1,{turn:1,gas:.12},v=>rates.push(v.rate/v.u))
    assert.ok(Math.max(...rates)<Math.min(...rates)*1.25,`${car.id} ${Math.min(...rates)} ${Math.max(...rates)}`)
    const parked=drive(start(car,{},road(.08,.05)),3,{brake:.9,hand:1},null,'manual')
    assert.ok(Math.abs(parked.offset)<.1&&Math.abs(parked.yaw)<.02&&Math.abs(parked.s)<.4,`${car.id} ${parked.offset} ${parked.yaw} ${parked.s}`)
  }
})
test('cars reach the top speed their power allows and stop in a believable distance',{skip},()=>{
  // Works figures: MX-5 185 km/h, Swift GTi 182, 300 D 150 (automatic).
  for(const [id,low,high] of [['mazda-mx5',178,195],['chevrolet-swift-twincam',168,190],['mercedes-w123',147,158]]){
    const v=drive(start(named(id),{u:38,gear:4}),70,{gas:1})
    assert.ok(v.speed>low&&v.speed<high,`${id} ${v.speed}`)
  }
  for(const id of ['renault-logan','mazda-mx5','chevrolet-aveo']){
    const v=start(named(id),{u:100/3.6,gear:4}),from=v.s
    for(let i=0;i<900&&v.u>0;i++)v.advance({...neutralInput(),brake:1})
    assert.ok(v.s-from>42&&v.s-from<54,`${id} ${v.s-from}`)
  }
})
test('front-wheel drive cars still turn in, and the Swift puts its power down in third',{skip},()=>{
  // Lateral pull after a second on the key at 80 km/h, off the gas.
  for(const [id,least] of [['chevrolet-swift-twincam',1.02],['renault-logan',.87],['chevrolet-corsa',.92]]){
    const v=start(named(id),{u:80/3.6,gear:3});let pull=0
    drive(v,.5,{turn:1});drive(v,.75,{turn:1},v=>pull+=v.rate*v.u/9.81/90,'manual')
    assert.ok(pull>least,`${id} ${pull.toFixed(2)} g`)
  }
  const v=start(named('chevrolet-swift-twincam'),{u:75/3.6,gear:3});let spin=0
  drive(v,.5,{turn:1},null,'manual')
  drive(v,1.5,{turn:1,gas:1},v=>{for(const t of v.tyres)if(t.front)spin=Math.max(spin,(t.speed-t.vx)/t.vx)},'manual')
  assert.ok(spin<.11,`${(spin*100).toFixed(0)} %`)
})
