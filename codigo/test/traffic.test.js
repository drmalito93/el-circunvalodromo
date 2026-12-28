import test from 'node:test'
import assert from 'node:assert/strict'
import {own} from '../src/variant.js'
import {stages} from '../src/stages.js'
import {Vehicle,stepSize,neutralInput} from '../src/physics.js'
import {cars} from '../src/cars/index.js'
import {Traffic,models} from '../src/traffic.js'
import {HesiScore} from '../src/hesi.js'
import {RallyTape,TapeReader} from '../src/replay.js'
import {driverInput} from '../tools/pilot.js'

// VITE_STAGE=circunvalar node --test test/traffic.test.js
const only={skip:!own&&'Only the Bogotá build has traffic'}
const road=id=>stages.find(t=>t.id===id)
function setOff(id='norte-sur',other='sur-norte',at=20,options={}){
  const track=road(id),v=new Vehicle(track,cars[0].dynamics)
  v.recover(at)
  v.traffic=new Traffic(track,road(other),{seed:7,...options})
  v.traffic.populate(v)
  return v
}
const apart=(a,b)=>Math.abs(a.s-b.s)-models[a.model].halfLength-models[b.model].halfLength

test('traffic keeps moving without running into itself, in both directions',only,()=>{
  for(const at of [20,5600,6500,7500]){
    const v=setOff('norte-sur','sur-norte',at,{density:'high'}),t=v.traffic
    let worst=Infinity,moving=0,samples=0
    for(let i=0;i<120*90;i++){
      // Watch from above, with no driver on the road to dodge.
      v.s+=13*stepSize;v.excursion??={}
      t.advance(v,stepSize)
      if(i%60)continue
      const on=t.cars.filter(c=>c.active)
      for(const a of on){
        samples++;moving+=a.u>3
        for(const b of on)if(a.id<b.id&&a.flow===b.flow&&Math.abs(a.offset-b.offset)<models[a.model].halfWidth+models[b.model].halfWidth)worst=Math.min(worst,apart(a,b))
      }
    }
    assert(worst>0,`cars overlap by ${-worst} m from ${at}`)
    assert(moving/samples>.85,`only ${moving/samples} of the traffic moves from ${at}`)
  }
})
test('on the shared two-way road each flow keeps to its own right',only,()=>{
  const v=setOff('norte-sur','sur-norte',6700),t=v.traffic
  for(let i=0;i<120*40;i++){v.s+=10*stepSize;v.u=10;v.offset=t.lane(0,v.s,0);t.advance(v,stepSize)}
  const near=t.cars.filter(c=>c.active&&t.shared(c.flow,c.s))
  assert(near.some(c=>c.flow===1)&&near.some(c=>c.flow===0))
  for(const c of near)assert(c.offset>.8,`flow ${c.flow} at ${c.offset}`)
  // Seen from the driver, the other flow comes the opposite way on the left.
  const car=near.find(c=>c.flow===1),p=t.pose(car),q=t.flows[0].sample(t.focus[0])
  assert(Math.cos(p.heading-q.heading)<.9)
})
test('hitting a car costs speed, dents both and ends the NO VECI run',only,()=>{
  const v=setOff(),t=v.traffic
  t.cars.forEach((c,i)=>{c.active=i===0;c.wait=1e9})
  Object.assign(t.cars[0],{flow:0,s:60,lane:0,offset:0,u:5,pace:5,model:0,hurt:0,yaw:0,w:0,signal:0})
  t.lane=()=>0
  v.u=20
  const score=new HesiScore()
  score.board(v);score.points=1234;score.at=v.elapsed
  let ended
  for(let i=0;i<400&&!ended;i++){v.advance(neutralInput());ended=score.update(v).find(e=>e.kind==='crash')}
  assert(ended,'no crash')
  assert(ended.points>=1234)
  assert.equal(score.points,0)
  assert.equal(score.best,ended.points)
  assert(v.u<17&&v.u>5,`speed after ${v.u}`)
  assert(t.cars[0].u>8,`the other car got ${t.cars[0].u}`)
  assert(v.condition.strikes.length)
})
test('a close pass scores more than a wide one and lifts the multiplier',only,()=>{
  const run=gap=>{
    const v=setOff(),t=v.traffic
    t.cars.forEach((c,i)=>{c.active=i===0;c.wait=1e9})
    const wide=models[0].halfWidth+v.spec.halfWidth+gap
    Object.assign(t.cars[0],{flow:0,s:50,lane:0,offset:wide,u:8,pace:8,model:0,hurt:0,yaw:0,w:0,signal:0,met:true,gap:Infinity})
    t.lane=()=>wide
    const score=new HesiScore();score.board(v)
    const events=[]
    for(let i=0;i<120*8;i++){v.s+=22*stepSize;v.u=22;v.offset=0;v.elapsed+=stepSize;t.advance(v,stepSize);events.push(...score.update(v))}
    return {events,score}
  }
  const close=run(.4),wide=run(1.8)
  assert.equal(close.events.length,1);assert.equal(wide.events.length,1)
  assert(close.events[0].points>3*wide.events[0].points)
  assert.equal(close.score.multiplier,1.5)
})
test('a replay meets the same traffic',only,()=>{
  const v=setOff(),tape=new RallyTape()
  for(let i=0;i<120*25;i++)tape.advance(v,driverInput(v,14),{})
  const again=new TapeReader(tape).atTick(tape.tick)
  assert.notEqual(again.traffic,v.traffic)
  assert.equal(again.s,v.s)
  assert.deepEqual(again.traffic.cars,v.traffic.cars)
})
