import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {stages} from '../src/stages.js'
import {localWeather} from '../src/climate.js'
import {Details,point} from '../src/world/core.js'
import {makeGround} from '../src/world/terrain.js'
import {makeCrossing} from '../src/world/stream.js'
import {waterSound} from '../src/world/cindrel.js'
import {readStones} from '../src/world/stone.js'
import {makeForestry} from '../src/world/forestry.js'
import {makeBuildings} from '../src/world/buildings.js'
import {bedSample,jointHeight} from '../src/surface.js'
import {vergeMaterial,railSections} from '../src/edges.js'
import {Vehicle} from '../src/physics.js'
import {followRoad} from '../src/suspension.js'
import {cars} from '../src/cars/index.js'

const track=stages[1]
const [a,b]=track.bridge
const read=name=>readStones(readFileSync(new URL('../public/topography/'+name+'.bin',import.meta.url)).buffer)

test('the forest road and abutments clear the banks and the stream drains downhill',()=>{
  const models=[]
  const w={track,forest:true,gravel:true,climate:localWeather(track),put:m=>models.push(m)}
  makeGround(w)
  const {rows}=w.creek
  assert.ok(rows.at(-1).length>510)
  for(const p of rows){
    if(p.length>22&&rows.at(-1).length-p.length>22){
      assert.ok(w.ground(p.x,p.z)<p.y-.18)
      assert.ok(w.creek.clear(p.x,p.z))
    }
    assert.ok(p.steep>=0)
  }
  for(let s=0;s<track.length;s+=.24){
    const road=track.sample(s)
    for(const d of [-track.width*.5,-1,0,1,track.width*.5]){
      const p=point(road,d)
      const clearance=p.y-w.ground(p.x,p.z)
      assert.ok(clearance>.043,'Intrusion at '+s+' m, '+d+' m')
      if(s>=a&&s<=b)assert.ok(clearance>.61)
    }
  }
  for(const side of [-1,1]){
    for(let s=a;s<=b;s++)assert.equal(vergeMaterial({s,track,rails:railSections(track)},side),'steel')
  }
  assert.equal(w.plots.sites.filter(p=>p.kind==='cabin').length,6)
  assert.equal(w.plots.sites.filter(p=>p.kind==='stack').length,21)
  for(const p of w.plots.sites){
    assert.ok(w.plots.clear(p.x,p.z))
    for(const d of [-1.25,1.25])for(const l of [-2.4,2.4]){
      const y=w.ground(p.x+d*p.u+l*p.v,p.z+d*p.v-l*p.u)
      assert.ok(Math.abs(y-p.y)<.03,'Unsupported logs at '+p.s)
    }
  }
  models.length=0
  w.stones=read('stone')
  w.wood=read('wood')
  assert.equal(w.wood.length,2)
  w.details=new Details(w)
  makeCrossing(w)
  makeForestry(w)
  w.rand=()=>.4
  makeBuildings(w)
  w.details.finish()
  const bridge=models.find(m=>m.name.includes('bridge'))
  const stream=models.find(m=>m.name.includes('stream'))
  assert.ok(bridge.castShadow&&stream.receiveShadow)
  for(const m of models){
    assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
    if(m.isInstancedMesh)assert.ok(m.instanceMatrix.array.every(Number.isFinite))
  }
})

test('expansion joints act on each axle and the wet wheel paths compact independently',()=>{
  const car=new Vehicle(track,cars[0].dynamics)
  const touch=s=>{
    car.s=s
    followRoad(car,track.sample(s),1/120)
    return car.tyres.map(t=>t.road)
  }
  const station=a-car.spec.wheelbase*.5
  const raised=touch(station)
  car.track={...track,bridge:null}
  const flat=touch(station)
  for(let i=0;i<4;i++)assert.ok(Math.abs((raised[i]-flat[i])-(i%2?0:.014))<1e-8)
  for(const s of [a,b]){
    assert.ok(jointHeight(track,s)>.012&&jointHeight(track,s+.147)<0)
    assert.equal(jointHeight(track,s+1),0)
  }
  let diff=0
  for(let s=0;s<130;s+=.5){
    touch(s)
    for(const t of car.tyres){
      const station=s+(t.front?.5:-.5)*car.spec.wheelbase
      const ground=bedSample(station,t.arm,track.width*.5,true)
      assert.ok(Number.isFinite(ground.trace))
      assert.ok(Math.abs((1-.135*ground.rut)-t.loose)<1e-8)
    }
    diff=Math.max(diff,Math.abs(car.tyres[0].loose-car.tyres[2].loose))
  }
  assert.ok(diff>.04)
})

test('stream crosses the stereo field under the bridge and all eight tyre strikes are counted',()=>{
  const car=new Vehicle(track,cars[0].dynamics)
  const at=s=>waterSound({s,track})
  assert.ok(at(948).right>2*at(948).left)
  assert.ok(at(1060).left>2*at(1060).right)
  assert.ok(Math.abs(at(1030).left-at(1030).right)<.01)
  assert.deepEqual(at(315),{left:0,right:0})
  car.recover(a-2)
  car.u=31
  for(let i=0;car.s<b+2;i++){
    car.elapsed=i/120
    followRoad(car,track.sample(car.s),1/120)
    car.s+=car.u/120
  }
  const events=car.knocks.filter(x=>x?.joint).sort((a,b)=>a.time-b.time)
  assert.equal(events.length,8)
  for(const i of [0,4]){
    assert.ok(events[i].front&&!events[i+2].front)
    assert.ok(Math.abs((events[i+2].time-events[i].time)*car.u-car.spec.wheelbase)<.01)
  }
})
