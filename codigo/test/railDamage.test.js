import {test} from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera,Texture,Vector3} from 'three'
import {stages,stagePoint} from '../src/stages.js'
import {Vehicle,neutralInput} from '../src/physics.js'
import {cars} from '../src/cars/index.js'
import {RallyTape,TapeReader} from '../src/replay.js'
import {loadRail,clearance,railAt} from '../src/railDamage.js'
import {makeBarriers} from '../src/world/barriers.js'
import {followFall} from '../src/fieldCamera.js'

const track=stages[0],spec=cars[0].dynamics
function approach(angle,s=91){
  const v=new Vehicle(track,spec)
  v.recover(s)
  v.offset=-(track.width/2-.27)
  v.yaw=-angle*Math.PI/180
  v.u=80/3.6;v.gear=3;v.rpm=v.wheelRpm(v.u,3)
  for(const t of v.tyres)t.speed=v.u
  return v
}
test('a sideswipe bows a beam and a more direct blow opens a real gap',()=>{
  const scrape=approach(9),v=approach(35)
  for(let i=0;i<60;i++)for(const car of [scrape,v])car.advance(neutralInput())
  assert.ok(scrape.barriers.length)
  assert.ok(scrape.barriers.every(k=>!k.open))
  assert.equal(scrape.excursion,null)
  const k=v.barriers.find(k=>k.open)
  assert.ok(k&&v.excursion)
  assert.equal(clearance(v,railAt(v,k.seam,-1),k.seam),Infinity)
  assert.equal(clearance(v,railAt(v,k.seam,-1),k.seam+k.span+.3),0)
  assert.ok(v.condition.events.some(k=>k.breakaway))
  const state=v.condition
  v.recover(v.s)
  assert.equal(v.condition,state)
  assert.equal(v.excursion,null)
  assert.equal(v.barriers[0],k)
})
test('concrete anchors protect the gallery and short waterfall crossing',()=>{
  const v=approach(44)
  for(const [s,k] of [[track.gallery[0]+5,-1],[track.falls,1]]){
    assert.equal(loadRail(v,railAt(v,s,k),s,250000,0),null)
    assert.equal(v.barriers.at(-1).open,false)
  }
})
test('the terrain solver conserves a finite pose, a timed recovery leaves the car damaged and rewinding restores it',()=>{
  const v=approach(42),tape=new RallyTape(),cam=new PerspectiveCamera()
  const snapshots=[]
  const input=neutralInput()
  let deepest=0
  for(let i=0;i<920;i++){
    tape.advance(v,input)
    const f=v.excursion
    if(!f)continue
    deepest=Math.max(deepest,f.drop)
    if(i%30===0){
      assert.ok(Math.abs(f.rotation.length()-1)<1e-8)
      followFall(cam,v)
      assert.ok(Number.isFinite(cam.position.length()+cam.fov))
      snapshots.push([tape.tick,structuredClone(f)])
    }
  }
  assert.ok(deepest>18)
  assert.equal(v.penalty,5)
  assert.ok(!v.excursion&&v.condition.strikes.length)
  const reader=new TapeReader(tape)
  for(const [tick,pose] of snapshots.reverse()){
    const seek=reader.atTick(tick)
    assert.deepEqual(structuredClone(seek.excursion),pose)
  }
  assert.equal(reader.atTick(0).barriers.length,0)
  assert.equal(reader.atTick(tape.tick).barriers[0].open,true)
})
test('the break moves steel, bolts and supports, can rewind and cannot bridge the open seam',()=>{
  const v=approach(35),meshes=[]
  const w={track,texture:()=>new Texture(),put:m=>meshes.push(m),ground:()=>0,range:265}
  makeBarriers(w)
  const original=meshes.map(m=>m.geometry.attributes.position.array.slice())
  const affected=new Set()
  loadRail(v,railAt(v,91,-1),91,72200,0)
  const k=v.barriers[0]
  w.moveRails(v.barriers,1.52)
  const q=stagePoint(track,k.seam,-track.width*.5-1.27,.66)
  const point=new Vector3(q.x,q.y,q.z)
  const a=new Vector3(),b=new Vector3()
  for(const [i,m] of meshes.entries()){
    const g=m.geometry,attr=g.attributes.position
    if(!attr.array.some((x,j)=>x!==original[i][j]))continue
    affected.add(m.name)
    assert.ok(g.attributes.normal.array.every(Number.isFinite))
    if(m.name!=='Zinc barrier')continue
    const idx=g.index.array
    for(let n=0;n<idx.length;n+=3)for(let j=0;j<3;j++){
      a.fromBufferAttribute(attr,idx[n+j])
      b.fromBufferAttribute(attr,idx[n+(j+1)%3])
      assert.ok(a.distanceTo(b)<2.6)
      assert.ok(a.distanceTo(point)>3.4)
    }
  }
  assert.deepEqual([...affected].sort(),['Guardrail posts','Splice bolts','Zinc barrier'])
  w.moveRails([],0)
  for(const [i,m] of meshes.entries())assert.deepEqual(m.geometry.attributes.position.array,original[i])
})
