import {test} from 'node:test'
import assert from 'node:assert/strict'
import {cars,inLivery} from '../src/cars/index.js'
import {raidPickup as rally} from '../src/cars/raid/index.js'
import {weighRaid} from '../src/cars/raid/setup.js'
import {pickup} from '../src/cars/lineup.js'
import {Vehicle,neutralInput} from '../src/physics.js'
import {stages} from '../src/stages.js'
import {engineTorque,linkDrive,prepareDrive,selectDrive} from '../src/driveline.js'
import {lineKey,timesKey} from '../src/timing.js'
import {forkVehicle} from '../src/replay.js'

const spec=rally.dynamics,stock=pickup.dynamics
const straight={length:30000,width:9,sample:()=>({bank:0,slope:0,curvature:0}),splits:[]}
const make=(c=spec,surface='asphalt',wetness=0)=>
  new Vehicle({...straight,surface},c,{rain:0,wetness})
const gas={...neutralInput(),gas:1}
const close=(actual,expected,tol=1e-8)=>assert.ok(Math.abs(actual-expected)<tol,`${actual} vs ${expected}`)

test('the competition Papuc owns its records and all three crews use the same setup',()=>{
  assert.equal(cars.find(c=>c.id==='1304-r'),rally)
  assert.equal(rally.liveries.length,3)
  assert.notEqual(timesKey(rally),timesKey(pickup))
  for(const entry of rally.liveries){
    const c=inLivery(rally,entry.id)
    assert.equal(c.dynamics,spec)
    assert.equal(c.livery,entry)
    assert.equal(c.headlights.length,6)
    for(const stage of stages){
      assert.equal(lineKey(c,stage),lineKey(rally,stage))
      assert.notEqual(lineKey(c,stage),lineKey(pickup,stage))
    }
  }
  assert.ok(pickup.liveries.every(e=>!e.raid&&e.headlights.length===2))
})

test('the K4M RS reaches 133 PS at 6750 and 160 Nm at 4400 with an independent fuel load',()=>{
  const power=rpm=>engineTorque(rpm,spec.torque)*rpm*Math.PI/(30*735.49875)
  close(power(6750),133)
  close(engineTorque(4400,spec.torque),160)
  for(let rpm=0;rpm<=spec.redline;rpm+=5){
    assert.ok(power(rpm)<=133.001)
    assert.ok(engineTorque(rpm,spec.torque)<=160)
  }
  const empty=weighRaid(0),full=weighRaid(50)
  close(full.mass-empty.mass,.743*50)
  close(spec.mass-stock.mass,109.5)
  assert.ok(full.frontShare<spec.frontShare&&spec.frontShare<empty.frontShare)
  assert.ok(spec.frontShare<stock.frontShare&&spec.cgHeight>stock.cgHeight&&spec.inertia>stock.inertia)
  assert.ok(spec.suspension.jounce>stock.suspension.jounce&&spec.suspension.droop>stock.suspension.droop)
  assert.equal(weighRaid(55,0).mass,full.mass-150)
})

test('the three plate packs redistribute tread speed without adding energy or locking the centre solid',()=>{
  const v=make()
  const mass=spec.wheelInertia/spec.wheelRadius**2
  for(const speeds of [[31,15,12,10],[4,4,0,0],[-10,1,6,-3],[3,3,3,3],[.006,.003,.008,.01]]){
    const wheels=speeds.map(speed=>({speed}))
    const d=v.drive
    prepareDrive(v,mass,1/360)
    d.feed=d.limit=0
    const sum=()=>wheels.reduce((v,t)=>v+t.speed,0)
    const energy=()=>wheels.reduce((v,t)=>v+t.speed*t.speed,0)
    const difference=()=>wheels[0].speed+wheels[1].speed-wheels[2].speed-wheels[3].speed
    const before=sum(),old=energy(),delta=difference()
    linkDrive(d,...wheels)
    close(sum(),before)
    assert.ok(energy()<=old+1e-10)
    if(Math.abs(delta)>1){
      assert.ok(Math.abs(difference())<Math.abs(delta))
      assert.ok(Math.abs(difference())>Math.abs(delta)*.8)
    }
    for(const i of [0,2])assert.ok(Math.abs(wheels[i].speed-wheels[i+1].speed)<=Math.abs(speeds[i]-speeds[i+1])+1e-12)
  }
})

test('the centre carrier reads all four wheels and the hydraulic lever disconnects only the rear axle',()=>{
  const v=make()
  const wheels=[14,16,8,10].map(speed=>({speed}))
  prepareDrive(v,spec.wheelInertia/spec.wheelRadius**2,1/240)
  const d=v.drive
  d.omega=12*d.ratio
  d.feed=0;d.limit=1
  linkDrive(d,...wheels)
  close(d.sum,0)
  v.u=27
  assert.equal(selectDrive(v,false),'4x4')
  assert.equal(selectDrive(v,true),'front')
  assert.equal(selectDrive(v,false),'4x4')
  v.recover(0)
  assert.equal(v.view.fourWheelDrive,true)
  for(let t=0;t<760;t++)v.advance(gas)
  assert.ok(v.speed>60&&v.view.fourWheelDrive)
  const replay=forkVehicle(v)
  for(const car of [v,replay]){
    for(let i=0;i<38;i++)car.advance({...gas,hand:true})
    assert.equal(car.view.fourWheelDrive,false)
    assert.ok(car.tyres[0].speed>car.tyres[1].speed+3)
    for(let i=0;i<145;i++)car.advance(gas)
    assert.equal(car.view.fourWheelDrive,true)
  }
  assert.equal(replay.u,v.u)
  assert.equal(replay.rpm,v.rpm)
  assert.deepEqual(replay.tyres.map(t=>t.speed),v.tyres.map(t=>t.speed))
})

test('both axles launch in reverse or forward on the wet road and on loose gravel',()=>{
  for(const [surface,wet] of [['asphalt',.94],['gravel',0]])for(const gear of [1,-1]){
    const v=make(spec,surface,wet)
    v.gear=gear
    for(let tick=0;tick<110;tick++)v.advance(gas,{transmission:'manual'})
    for(const t of v.tyres)assert.ok(t.fx*gear>100)
    assert.equal(v.view.fourWheelDrive,true)
  }
})

test('short gearing reaches fifth without turning the rally pickup into a lightweight car',()=>{
  const v=make()
  while(v.speed<100&&v.time<20)v.advance(gas)
  assert.ok(v.time>10&&v.time<11.4)
  assert.equal(v.gear,3)
  while(v.time<75)v.advance(gas)
  assert.ok(v.speed>165&&v.speed<180)
  assert.equal(v.gear,5)
  assert.ok(v.drive.coupled&&v.rpm<spec.redline)
})
