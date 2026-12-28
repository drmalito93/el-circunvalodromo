import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Vehicle,neutralInput} from '../src/physics.js'
import {cars} from '../src/cars/index.js'
import {RallyTape,TapeReader} from '../src/replay.js'
import {personalSpace} from '../src/scatter.js'
import {stages} from '../src/stages.js'
import {build} from './stageWorld.js'

const track=stages.find(t=>t.id==='apuseni')
const w=build(track),half=track.width/2
function launch(s=115,kph=80,angle=-38,x=-.27){
  const v=new Vehicle(track,cars[0].dynamics,undefined,w.course)
  v.recover(s);v.offset=Math.sign(angle)*(half+x);v.yaw=angle*Math.PI/180;v.u=kph/3.6
  for(const t of v.tyres)t.speed=v.u
  v.gear=3;v.rpm=v.wheelRpm(v.u,3)
  return v
}
test('a working car can drive far into a field and steer back under power',()=>{
  // Exit of the sweeper below the upper hamlet. Leave early enough to
  // pass through the meadow between the last gate and the fence.
  const start=2112,v=launch(start,46,26),ctl=neutralInput()
  ctl.gas=.58;ctl.analog=true
  let peak=0
  for(let i=0;i<9*120;i++){
    ctl.turn=Math.min(.35,Math.max(-.52,-v.yaw*.82-v.offset*.065))
    v.advance(ctl)
    peak=Math.max(peak,Math.abs(v.offset))
    if(peak>9&&!v.field)break
  }
  assert.ok(peak>19&&v.s>start+80&&v.speed>44)
  assert.ok(!v.field&&!v.excursion)
  assert.equal(v.condition.serial,0)
  assert.equal(v.penalty,0)
})

test('crossing the finish out in the field does not register a time',()=>{
  for(const side of [-1,1]){
    const v=launch(track.length-1.6,42,.01*side,3)
    for(let i=0;i<80;i++)v.advance(neutralInput())
    assert.ok(v.field.missed)
    assert.ok(!v.finished&&v.s<track.length)
    v.recover(track.length-5)
    assert.ok(!v.field&&!v.finished)
  }
})

test('roadside contact uses the position of bales, timing poles, buildings and trees',()=>{
  for(const [s,k,a,loose,fixed] of [[7,52,-26,'bale','timber'],[61,49,32,'wood','concrete'],[81,78,-68,'wood','tree']]){
    const v=launch(s,k,a)
    for(let i=0;i<292;i++)v.advance(neutralInput())
    assert.ok(v.wreckage.some(o=>w.course.objects[o.id].material===loose))
    assert.ok(v.condition.events.some(o=>o.material===fixed&&o.delta>5))
    assert.ok(v.speed<2)
  }
})

test('a sign and fence detach, then a rock hits the floor and a well stops the car, with exact rewind',()=>{
  const v=launch(64,72,31),tape=new RallyTape(),snapshots=[]
  for(let i=0;i<385;i++){
    tape.advance(v,neutralInput())
    if(i===12||i===53||i===240||i===384)
      snapshots.push([tape.tick,structuredClone([v.field,v.wreckage,v.debris,v.condition])])
  }
  const broken=v.wreckage.map(o=>w.course.objects[o.id])
  assert.deepEqual(broken.map(o=>o.material),['sign','wood','wood'])
  assert.ok(v.condition.events.some(e=>e.material==='rock'))
  assert.ok(v.condition.events.some(e=>e.material==='stone'&&e.delta>13))
  assert.ok(v.speed<1&&broken.every(o=>o.parts.length>0&&v.cleared.has(o.id)))
  const read=()=>broken.flatMap(o=>o.parts.flatMap(({mesh,start,end})=>{
    const a=mesh.geometry.attributes
    return [a.position,a.normal].filter(Boolean).map(attr=>attr.array.slice(start,end))
  }))
  const initial=read(),reader=new TapeReader(tape)
  const draw=state=>w.moveProps(state.wreckage,state.debris)
  draw(v)
  const resting=read()
  assert.notDeepEqual(resting,initial)
  assert.ok(resting.every(a=>a.every(Number.isFinite)))
  for(const [tick,saved] of snapshots.reverse()){
    const seek=reader.atTick(tick)
    assert.deepEqual(structuredClone([seek.field,seek.wreckage,seek.debris,seek.condition]),saved)
    draw(seek)
  }
  draw(reader.atTick(0))
  assert.deepEqual(read(),initial)
  draw(reader.atTick(tape.tick))
  assert.deepEqual(read(),resting)
  v.recover(65)
  assert.equal(v.cleared.size,broken.length)
  const fresh=launch(64,72,31)
  draw(fresh)
  assert.deepEqual(read(),initial)
  assert.equal(fresh.cleared.size,0)
})

test('leaving the road in Mărișel scatters the group without touching car physics and rewinds exactly',()=>{
  const car=launch(134.2,46.08,-.4*180/Math.PI,-half)
  const twin=launch(134.2,46.08,-.4*180/Math.PI,-half)
  twin.audience=undefined
  const tape=new RallyTape(),saved=new Map()
  assert.ok(w.course.crowd.people.length>30)
  const q=w.course.crowd.groups.find(g=>g.s===148)
  for(let i=0;i<285;i++){
    if(i===210){
      car.recover(106);twin.recover(106)
      tape.mark(car)
    }
    tape.advance(car,neutralInput());twin.advance(neutralInput())
    if([1,76,121,168,272].includes(tape.tick))saved.set(tape.tick,structuredClone(car.audience))
    const b=track.sample(car.s)
    const x=car.field?.x??b.x+car.offset*Math.cos(b.heading)
    const z=car.field?.z??b.z+car.offset*Math.sin(b.heading)
    assert.ok(car.audience.every(a=>Math.hypot(a.x-x,a.z-z)>=personalSpace-1e-6))
    assert.equal(car.speed,twin.speed)
    assert.equal(car.s,twin.s)
    assert.equal(car.condition.serial,twin.condition.serial)
  }
  assert.deepEqual(car.condition,twin.condition)
  assert.ok(q.ids.every(i=>saved.get(121)[i].walked>2.8))
  const reader=new TapeReader(tape)
  for(const tick of [168,1,121,272,76,168]){
    assert.deepEqual(reader.atTick(tick).audience,saved.get(tick))
  }
})

test('the plateau pasture fences follow the ground, leave the stage clear and break on impact',()=>{
  const rails=w.hamlet.rails.posts
  assert.ok(rails.length>275)
  for(const p of rails){
    assert.ok(w.nearest(p.x,p.z).d>half+2)
    assert.ok(Math.abs(w.ground(p.x,p.z)-p.y)<.01)
    assert.ok(!w.hamlet.clear(p.x,p.z,.7))
  }
  const v=launch(2951,74,-34)
  for(let i=0;i<165;i++)v.advance(neutralInput())
  const loose=v.wreckage.map(o=>w.course.objects[o.id])
  assert.ok(loose.some(o=>o.material==='wood'&&o.parts?.length&&v.cleared.has(o.id)))
})
