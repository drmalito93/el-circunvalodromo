import test from 'node:test'
import assert from 'node:assert/strict'
import {Vehicle,neutralInput,stepSize} from '../src/physics.js'
import {stages} from '../src/stages.js'
import {cars} from '../src/cars/index.js'
const spec=cars[0].dynamics
const straight={width:6,length:10000,surface:'asphalt',splits:[],sample:()=>({bank:0,slope:0,curvature:0})}
const gas={...neutralInput(),gas:1}

test('holding the throttle on the line spins the motor, never the tyres or clock',()=>{
  const ready=new Vehicle(straight,spec)
  for(let i=0;i<360;i++)ready.stage(1,stepSize)
  assert.ok(ready.rpm>2600&&ready.rpm<3200)
  assert.equal(ready.time,0)
  assert.equal(ready.speed,0)
  assert.equal(ready.s,0)
  assert.ok(ready.tyres.every(t=>t.speed===0))
  const idle=new Vehicle(straight,spec)
  for(let i=0;i<68;i++){
    ready.advance(gas)
    idle.advance(gas)
  }
  assert.ok(ready.speed>idle.speed+1)
  assert.ok(idle.rpm>idle.wheelRpm(idle.u,1)+500)
})

test('engaged clutch follows mean half shaft speed despite unequal traction',()=>{
  const v=new Vehicle(stages[1],spec)
  let split=false,flare=0
  for(let i=0;i<510;i++){
    const prev=v.rpm
    v.advance(gas,{transmission:'manual'})
    const l=v.tyres[0].speed,r=v.tyres[2].speed
    if(Math.abs(l-r)>2&&v.rpm>3000){
      split=true
      assert.ok(Math.abs(v.rpm-v.wheelRpm((l+r)*.5,v.gear))<1e-4)
    }
    flare=Math.max(flare,Math.abs(prev-v.rpm))
  }
  assert.ok(split)
  assert.ok(flare<115,'peak rpm change per physics tick '+flare)
})

test('a held manual gear reaches the limiter, an upshift unloads the shafts and restores drive',()=>{
  const v=new Vehicle(straight,spec)
  const manual={transmission:'manual'}
  let cuts=0
  for(let i=0;i<900;i++){
    v.advance(gas,manual)
    if(v.limiting)cuts++
    assert.ok(v.rpm<spec.redline+250)
  }
  assert.ok(cuts>0)
  const high=v.rpm
  v.advance({...gas,shift:1},manual)
  assert.equal(v.gear,2)
  assert.equal(v.shaftForce,0)
  for(let i=0;i<54;i++)v.advance(gas,manual)
  assert.ok(v.rpm<high-700)
  assert.ok(v.shaftForce>100)
})
