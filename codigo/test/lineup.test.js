import test from 'node:test'
import assert from 'node:assert/strict'
import {cars,inLivery} from '../src/cars/index.js'
import {sport,eleven,pickup} from '../src/cars/lineup.js'
import {weigh} from '../src/mass.js'
import {Vehicle,neutralInput} from '../src/physics.js'
import {engineTorque,linkDrive,selectDrive} from '../src/driveline.js'
import {strike} from '../src/damage.js'
import {forkVehicle} from '../src/replay.js'
import {solveRide} from '../src/runningGear.js'
import {lineKey,timesKey} from '../src/timing.js'
import {stages} from '../src/stages.js'
const paved={length:20000,surface:'asphalt',width:10,sample:()=>({bank:0,slope:0,curvature:0}),splits:[]}
const make=(c,surface='asphalt')=>new Vehicle({...paved,surface},c.dynamics,{rain:0,wetness:0})
const gas={...neutralInput(),gas:1}
const near=(x,y,tol=1e-8)=>assert.ok(Math.abs(x-y)<tol,`${x} vs ${y}`)
const newCars=[sport,eleven,pickup]

test('three new timing classes, independent paint, mass distribution and rated power',()=>{
  assert.equal(new Set(cars.map(c=>c.id)).size,cars.length)
  const paints=cars.flatMap(c=>c.liveries.map(e=>e.id))
  assert.equal(new Set(paints).size,paints.length)
  for(const [i,c] of newCars.entries()){
    const s=c.dynamics
    assert.ok(cars.includes(c))
    for(const paint of c.liveries){
      const car=inLivery(c,paint.id)
      assert.equal(car.dynamics,s)
      assert.equal(car.id,c.id)
      assert.equal(lineKey(c,stages[0]),lineKey(car,stages[0]))
      assert.equal(car.livery.family,s.loads.key)
    }
    const full=weigh(s.loads.key,50,0)
    near(full.mass,[900,760,1080][i])
    near(full.frontShare,[.589,.375,600/1080][i])
    assert.equal(s.wheelbase,[2.24,2.27,2.675][i])
    const rpm=[5500,5500,5000][i]
    near(engineTorque(rpm,s.torque)*rpm*Math.PI/30,[65*735.49875,53*735.49875,50000][i])
    assert.equal(engineTorque([3300,3000,2500][i],s.torque),[100,81,115][i])
  }
})

test('engaging the front coupling matches the axles without locking either differential or adding energy',()=>{
  for(const values of [[8,6,12,16],[-8,-5,2,-1],[0,1,1,0]]){
    const t=values.map(speed=>({speed}))
    const d={ratio:12,omega:0,limit:0,feed:0,invI:1,massForward:1,massReverse:1,forward:1,reverse:1,sum:0}
    linkDrive(d,...t)
    const [a,b,c,e]=t.map(t=>t.speed)
    near(a+b,c+e)
    near(a-b,values[0]-values[1]);near(c-e,values[2]-values[3])
    near(a+b+c+e,values.reduce((s,n)=>s+n))
    assert.ok(a*a+b*b+c*c+e*e<=values.reduce((s,n)=>s+n*n,0)+1e-10)
  }
})
test('drive reaches the correct tyres on launches, in reverse and after a replay fork',()=>{
  for(const [c,road,front,rear] of [[sport,'asphalt',true,false],[eleven,'asphalt',false,true],
    [pickup,'gravel',true,true],[pickup,'asphalt',false,true]]){
    for(const gear of [1,-1]){
      const v=make(c,road)
      v.gear=gear
      for(let i=0;i<80;i++)v.advance(gas,{transmission:'manual'})
      for(const wheel of v.tyres)assert.equal(wheel.fx*gear>80,wheel.front?front:rear,c.id+' '+road+' '+gear)
      assert.equal(v.view.fourWheelDrive,front&&rear)
      const other=forkVehicle(v)
      for(let i=0;i<600;i++){v.advance(gas);other.advance(gas)}
      assert.equal(other.u,v.u)
      assert.equal(other.drive.coupled,v.drive.coupled)
      if(gear===1)assert.ok(v.speed>40&&!v.view.fourWheelDrive)
    }
  }
})
test('Papuc driver waits for speed match and releases four wheel drive for handbrake and high speed',()=>{
  const v=make(pickup,'gravel')
  v.tyres[1].speed=8
  assert.equal(selectDrive(v,false),'rear')
  v.tyres[1].speed=0
  assert.equal(selectDrive(v,false),'4x4')
  v.u=10;assert.equal(selectDrive(v,false),'4x4')
  v.u=12;assert.equal(selectDrive(v,false),'rear')
  v.u=10;assert.equal(selectDrive(v,false),'rear')
  v.u=8;assert.equal(selectDrive(v,false),'4x4')
  assert.equal(selectDrive(v,true),'rear')
})
test('swing axle camber changes independently, the pickup carries both wheels on a live axle',()=>{
  for(const c of [eleven,pickup]){
    const v=make(c)
    v.tyres[1].road=.076
    for(let i=0;i<7;i++)solveRide(v,paved.sample(),1/120)
    const l=v.tyres[1].camber,r=v.tyres[3].camber
    if(c===pickup)near(l,r)
    else assert.ok(Math.abs(l-r)>.055)
  }
})
test('rear impacts reach the 1100 S engine, front impacts reach the other two power units',()=>{
  for(const c of newCars)for(const side of [-1,1]){
    const v=make(c),engine=(side>0)===!!c.rearEngine
    strike(v,{x:0,y:.35,z:side*1.94,nz:-side,closing:15,delta:14,material:'rock'})
    for(const key of ['radiator','motor','sump','gearbox'])assert.equal(v.condition[key]>0,engine,c.id+' '+key)
  }
})
test('standing kilometre, speed in top and fuel use for the three new classes',()=>{
  for(const [i,c] of newCars.entries()){
    const v=make(c)
    while(v.time<55&&v.s<1000)v.advance(gas)
    near(v.time,[37.6,39.3,39.8][i],1.2)
    while(v.time<117)v.advance(gas)
    near(v.speed,[153,145,132][i],4)
    assert.equal(v.gear,c.dynamics.ratios.length)
    assert.ok(v.spec.mass<c.dynamics.mass&&v.spec.frontShare>c.dynamics.frontShare)
  }
})

test('the shortened 1410 Sport has its own class, times set on the 2.44 m car stay in storage',()=>{
  const before={id:sport.id}
  assert.notEqual(timesKey(sport),timesKey(before))
  for(const t of stages)assert.notEqual(lineKey(sport,t),lineKey(before,t))
  assert.equal(timesKey(inLivery(sport,'sprint')),timesKey(sport))
})

test('1100 S uses installed power, a longer final and distinct class times for the revised tune',()=>{
  const t=stages[0],before={id:eleven.id}
  assert.notEqual(timesKey(eleven),timesKey(before))
  assert.notEqual(lineKey(eleven,t),lineKey(before,t))
  assert.equal(timesKey(inLivery(eleven,'argedava')),timesKey(eleven))
  for(const entry of cars.filter(c=>!c.dynamics.timingClass))
    assert.equal(timesKey(entry),'times.'+entry.id)
  const running=make(eleven)
  const solo=make({...eleven,dynamics:{...eleven.dynamics,...weigh('eleven',18,75)}})
  const sportRun=make(sport)
  near(running.spec.finalDrive,33/8)
  const to100=v=>{
    while(v.time<29&&v.speed<100)v.advance(gas)
    return v.time
  }
  const elapsed=to100(running)
  near(elapsed,18.1,.5)
  assert.ok(elapsed>to100(sportRun)+1.2)
  while(solo.time<60&&solo.s<1000)solo.advance(gas)
  near(solo.time,37.8,.85)
  for(let rpm=900;rpm<6500;rpm+=20)
    assert.ok(engineTorque(rpm,running.spec.torque)*rpm*Math.PI/30<=53.01*735.49875)
})
