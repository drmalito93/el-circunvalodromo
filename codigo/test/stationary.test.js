import test from 'node:test'
import assert from 'node:assert/strict'
import {Vehicle,neutralInput} from '../src/physics.js'
import {enterLeg,legReport} from '../src/damage.js'
import {stages} from '../src/stages.js'
import {cars} from '../src/cars/index.js'

function steady(vehicle,input=neutralInput()){
  const {s,offset,heave,roll,pitch,odometer}=vehicle
  const hubs=vehicle.wheelDrop.slice()
  const camber=vehicle.tyres.map(t=>t.camber)
  const close=(a,b)=>assert.ok(Math.abs(a-b)<.00001,`${a} drifted from ${b}`)
  for(let i=0;i<240;i++){
    vehicle.advance(input,{transmission:'manual'})
    assert.equal(vehicle.speed,0)
    close(vehicle.shake,0)
    close(vehicle.heave,heave)
    close(vehicle.ride.pitch,pitch)
    close(vehicle.ride.roll,roll)
    for(let j=0;j<4;j++){
      close(vehicle.wheelDrop[j],hubs[j])
      close(vehicle.tyres[j].camber,camber[j])
    }
  }
  assert.equal(vehicle.s,s)
  assert.equal(vehicle.offset,offset)
  assert.equal(vehicle.odometer,odometer)
}

test('all stage grids start in equilibrium and still respond to throttle',()=>{
  for(const track of stages)for(const car of cars){
    const v=new Vehicle(track,car.dynamics)
    assert.equal(v.elapsed,0)
    steady(v)
    const {pitch}=v
    const gas={...neutralInput(),gas:1}
    for(let i=0;i<120;i++)v.advance(gas)
    assert.ok(v.speed>1)
    assert.ok(Math.abs(v.ride.pitch-pitch)>.001)
  }
})

test('stopping after a launch settles on the road and releases again',()=>{
  for(const car of cars){
    const v=new Vehicle(stages[0],car.dynamics)
    const gas={...neutralInput(),gas:1},brake={...neutralInput(),brake:1,hand:true}
    for(let i=0;i<165;i++)v.advance(gas)
    for(let i=0;i<720;i++)v.advance(brake,{transmission:'manual'})
    assert.ok(v.s>0)
    steady(v,brake)
    for(let i=0;i<120;i++)v.advance(gas)
    assert.ok(v.speed>1)
  }
})

test('a recovery and a carried flat tyre settle without a false landing or a repair',()=>{
  const car=cars[0]
  const v=new Vehicle(stages[0],car.dynamics)
  v.recover(v.damage[0].s-v.spec.wheelbase*.5)
  steady(v)
  assert.equal(v.bumpCount,0)
  v.condition.corners[0].air=.05
  const next=new Vehicle(stages[1],car.dynamics)
  const before=next.wheelDrop[0]
  enterLeg(next,legReport(v))
  assert.ok(next.wheelDrop[0]<before-.03)
  steady(next)
  next.recover(180)
  steady(next)
  assert.equal(next.condition.corners[0].air,.05)
  assert.equal(next.bumpCount,0)
})
