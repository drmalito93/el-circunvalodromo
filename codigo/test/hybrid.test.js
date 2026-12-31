import test from 'node:test'
import assert from 'node:assert/strict'
import {cars} from '../src/cars/index.js'
import {Vehicle} from '../src/physics.js'
import {forkVehicle} from '../src/replay.js'

const car=cars.find(c=>c.dynamics.hybrid),skip=!car
const road=(slope=0)=>({id:'pan',andes:true,surface:'asphalt',length:1e5,width:12,splits:[],
  sample:s=>({x:0,y:slope*s,z:-s,s,slope,bank:0,heading:0,curvature:0,left:6,right:6})})
const input=o=>({gas:0,brake:0,turn:0,hand:false,shift:0,analog:true,wheel:true,...o})
const start=slope=>Object.assign(new Vehicle(road(slope),car.dynamics),{s:4000})
const run=(v,seconds,o,each)=>{for(let i=0;i<seconds*120;i++){v.advance(input(o));each?.(v)}return v}

test('the hybrid waits in silence and leaves on its battery',{skip},()=>{
  const v=start()
  for(let i=0;i<120;i++)v.stage(0,1/120)
  assert.equal(v.rpm,0)
  run(v,8,{gas:.25},v=>assert.equal(v.rpm,0))
  assert.ok(v.speed>8,`${v.speed} km/h`)
})
test('the hybrid matches the times measured in Bogotá, in a single gear',{skip},()=>{
  const v=start(),at={}
  let clock=0
  run(v,60,{gas:1},v=>{
    clock+=1/120
    for(const k of [80,100,120])if(v.speed>=k)at[k]??=clock
    assert.equal(v.gear,1)
  })
  // Published here: 11.9 s to 100 km/h, 7.2 s from 80 to 120 and 183 km/h.
  assert.ok(Math.abs(at[100]-11.9)<.8,`0-100 km/h in ${at[100]} s`)
  assert.ok(Math.abs(at[120]-at[80]-7.2)<.8,`80-120 km/h in ${at[120]-at[80]} s`)
  assert.ok(v.speed>176&&v.speed<188,`top speed ${v.speed}`)
  assert.ok(v.rpm>4800&&v.rpm<=car.dynamics.redline)
})
test('braking fills the battery and the petrol engine stops in town',{skip},()=>{
  const v=start()
  run(v,14,{gas:1})
  const low=v.drive.hybrid.charge
  run(v,4,{brake:.35})
  assert.ok(v.drive.hybrid.charge>low)
  while(v.speed>.5)v.advance(input({brake:.4}))
  v.drive.hybrid.charge=.6
  run(v,4,{})
  assert.equal(v.rpm,0)
})
test('the hybrid climbs, reverses and holds a steep street',{skip},()=>{
  assert.ok(run(start(.2),6,{gas:1}).u>4)
  assert.ok(run(start(),3,{brake:1}).u<-4)
  assert.ok(Math.abs(run(start(.15),4,{}).u)<.1)
})
test('a copy of the hybrid keeps its own battery and drives the same',{skip},()=>{
  const v=run(start(),6,{gas:1}),copy=forkVehicle(v)
  const charge=v.drive.hybrid.charge
  run(copy,3,{gas:1})
  assert.equal(v.drive.hybrid.charge,charge)
  run(v,3,{gas:1})
  assert.equal(copy.u,v.u);assert.equal(copy.rpm,v.rpm)
})
test('the hybrid keeps its front wheels from spinning on loose ground',{skip},()=>{
  const v=Object.assign(new Vehicle({...road(),surface:'gravel'},car.dynamics),{s:4000})
  let spin=0
  run(v,5,{gas:1},v=>{spin=Math.max(spin,v.tyres[0].speed-v.u,v.tyres[2].speed-v.u)})
  assert.ok(v.speed>30,`${v.speed} km/h`)
  assert.ok(spin<4,`${spin} m/s of wheelspin`)
})
