import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Vehicle,neutralInput} from '../src/physics.js'
import {cars} from '../src/cars/index.js'
import {RallyTape,TapeReader} from '../src/replay.js'
import {stages} from '../src/stages.js'
import {point} from '../src/world/core.js'
import {build} from './stageWorld.js'

const track=stages.find(t=>t.id==='dobrogea')
const w=build(track),half=track.width/2

test('the approach to the lagoon stays above water with a clear road and both verges',()=>{
  let coast=false
  for(let s=0;s<track.length;s+=.7){
    const p=track.sample(s)
    for(const k of [-1,0,1]){
      const q=point(p,k*half)
      const y=w.ground(q.x,q.z)
      assert.ok(y<q.y-.035&&y>w.waterLevel)
    }
    const shore=point(p,-263)
    if(s>2900&&w.ground(shore.x,shore.z)<w.waterLevel)coast=true
  }
  assert.ok(coast)
  for(const p of w.firs)assert.ok(p.y>w.waterLevel)
})

test('bales sit clear of the course and can be knocked away and rewound individually',()=>{
  assert.ok(w.bales.length>20)
  for(const b of w.bales){
    assert.ok(w.nearest(b.x,b.z).d>half+b.radius+1)
    assert.ok(w.course.objects[b.id].parts?.length)
  }
  const car=new Vehicle(track,cars[0].dynamics,undefined,w.course)
  const tape=new RallyTape()
  car.recover(283.1)
  car.yaw=-38.22*Math.PI/180
  car.u=21
  for(const tyre of car.tyres)tyre.speed=21
  car.gear=3
  car.rpm=car.wheelRpm(car.u,3)
  for(let i=0;i<330;i++)tape.advance(car,neutralInput())
  const id=car.wreckage.find(o=>w.course.objects[o.id].material==='bale')?.id
  assert.ok(id!=null&&car.cleared.has(id))
  const piece=w.course.objects[id].parts[0],reader=new TapeReader(tape)
  const read=()=>piece.mesh.geometry.attributes.position.array.slice(piece.start,piece.end)
  const seek=tick=>{
    const v=reader.atTick(tick)
    w.moveProps(v.wreckage,v.debris)
    return read()
  }
  const start=read(),thrown=seek(128)
  assert.ok(thrown.every(Number.isFinite))
  assert.notDeepEqual(thrown,start)
  assert.deepEqual(seek(1),start)
  assert.deepEqual(seek(128),thrown)
  assert.deepEqual(seek(0),start)
})

test('the harvest, gardens and village respect the verge and the vineyard boundary',()=>{
  assert.ok(w.sunflowers.count>35000&&w.sunflowers.clearance>half+2.9)
  assert.ok(w.buildings.length>=11)
  assert.ok(w.vines.pieces.length>600)
  for(const post of w.vines.pieces){
    assert.ok(w.nearest(post.x,post.z).d>half+6)
    assert.ok(post.parts.length>1&&post.mass>0)
  }
  for(const t of w.firs)assert.equal(w.vines.inside(t.x,t.z),false)
  for(const g of w.course.crowd.groups)for(const home of g.homes){
    assert.equal(w.vines.inside(home.x,home.z),false)
  }
})

test('the foliage, posts and wire move and rewind together after crossing vineyard rows',()=>{
  const v=new Vehicle(track,cars[0].dynamics,undefined,w.course)
  v.recover(2051.3)
  v.yaw=43.85*Math.PI/180
  v.u=21
  v.gear=3
  for(const t of v.tyres)t.speed=v.u
  v.rpm=v.wheelRpm(v.u,3)
  const tape=new RallyTape()
  for(let i=0;i<283;i++)tape.advance(v,neutralInput())
  const rows=w.vines.pieces.filter(o=>v.cleared.has(o.id))
  assert.ok(rows.length>=5&&rows.length<30)
  assert.ok(v.speed<65&&v.offset>15)
  const posts=rows[0].parts
  assert.ok(posts.some(p=>p.mesh.name.startsWith('Vineyard')))
  assert.ok(posts.some(p=>!p.mesh.name.startsWith('Vineyard')))
  const reader=new TapeReader(tape)
  const seek=tick=>{
    const f=reader.atTick(tick)
    w.moveProps(f.wreckage,f.debris)
    return posts.map(({mesh,start,end})=>mesh.geometry.attributes.position.array.slice(start,end))
  }
  const start=seek(0),flying=seek(202)
  for(const [i,p] of flying.entries()){
    assert.ok(p.every(Number.isFinite))
    assert.notDeepEqual(p,start[i])
  }
  assert.deepEqual(seek(1),start)
  assert.deepEqual(seek(202),flying)
  assert.deepEqual(seek(0),start)
})
