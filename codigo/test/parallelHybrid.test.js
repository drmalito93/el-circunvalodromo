import test from 'node:test'
import assert from 'node:assert/strict'
import {cars} from '../src/cars/index.js'
import {Vehicle} from '../src/physics.js'
import {forkVehicle} from '../src/replay.js'

const bus=cars.find(c=>c.dynamics.electricStart),skip=!bus
const road=(slope=0)=>({id:'pan',andes:true,surface:'asphalt',length:1e5,width:12,splits:[],
  sample:s=>({x:0,y:slope*s,z:-s,s,slope,bank:0,heading:0,curvature:0,left:6,right:6})})
const input=o=>({gas:0,brake:0,turn:0,hand:false,shift:0,analog:true,wheel:true,...o})
const start=slope=>Object.assign(new Vehicle(road(slope),bus.dynamics),{s:4000})
const run=(v,seconds,o,each)=>{for(let i=0;i<seconds*120;i++){v.advance(input(o));each?.(v)}return v}

test('the bus waits with its diesel off and sets off on 120 kW of electricity up to 20 km/h',{skip},()=>{
  assert.deepEqual(bus.dynamics.electricStart,{torque:800,power:120,upTo:20})
  for(const gas of [.3,1]){
    const v=start()
    for(let i=0;i<120;i++)v.stage(gas,1/120)
    assert.equal(v.rpm,0)
    let joined=0
    run(v,25,{gas},v=>{
      if(v.speed<19.9&&!joined)assert.equal(v.rpm,0,`${v.speed} km/h`)
      if(v.drive.diesel)joined||=v.speed
    })
    assert.ok(joined>=20&&joined<25,`the diesel joins at ${joined} km/h`)
    assert.ok(v.speed>30&&v.rpm>=bus.dynamics.idle,`${v.speed} km/h`)
  }
})
test('the diesel goes out as the bus brakes for a stop and starts again without a jerk',{skip},()=>{
  const v=run(start(),20,{gas:1})
  while(v.speed>.5)v.advance(input({brake:.4}))
  run(v,2,{brake:.4})
  assert.equal(v.drive.diesel,false);assert.equal(v.rpm,0)
  let last=v.u,jerk=0
  run(v,15,{gas:.6},v=>{if(v.speed>18&&v.speed<26&&!v.shiftWait)jerk=Math.max(jerk,last-v.u);last=v.u})
  assert.ok(jerk<.02,`loses ${jerk} m/s in one step`)
})
test('on electricity it climbs a steep street, reverses and keeps to one start',{skip},()=>{
  assert.ok(run(start(.15),8,{gas:1}).u>1.5)
  assert.ok(run(start(),4,{brake:1}).u<-1)
  // At a steady 20 km/h or so the diesel does not come and go.
  const v=run(start(),8,{gas:.5})
  let turns=0,was=v.drive.diesel
  run(v,40,{},v=>{v.u=Math.min(v.u,5.8)})
  for(let i=0;i<120*40;i++){v.advance(input({gas:v.speed<20?.5:0}));turns+=v.drive.diesel!==was;was=v.drive.diesel}
  assert.ok(turns<6,`${turns} starts and stops`)
})
test('a copy of the bus drives the same',{skip},()=>{
  const v=run(start(),3,{gas:1}),copy=forkVehicle(v)
  run(copy,6,{gas:1});run(v,6,{gas:1})
  assert.equal(copy.u,v.u);assert.equal(copy.rpm,v.rpm);assert.equal(copy.drive.shaft,v.drive.shaft)
})
