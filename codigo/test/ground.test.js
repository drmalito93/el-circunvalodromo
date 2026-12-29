import test from 'node:test'
import assert from 'node:assert/strict'
import {stages} from '../src/stages.js'
import {cars} from '../src/cars/index.js'
import {Vehicle,neutralInput} from '../src/physics.js'
import {groundAt,surfaceAt,surfaceName} from '../src/surface.js'
import {forkVehicle} from '../src/replay.js'

const road=(...surfaces)=>({...stages.find(t=>t.andes),surfaces})
const dry={wetness:0,rain:0,air:12,wind:1}

test('a stage reports the surface under each metre',()=>{
  const track=road([0,'asphalt'],[400,'cement'],[600,'gravel'],[900,'rock'])
  assert.deepEqual([-50,0,399,400,700,2000].map(s=>surfaceAt(track,s)),['asphalt','asphalt','asphalt','cement','gravel','rock'])
  assert.equal(groundAt(track,300).loose,0)
  assert.equal(groundAt(track,700).loose,1)
  assert.equal(groundAt(track,600).loose,.5)
  for(let s=560;s<640;s+=.5)assert.ok(Math.abs(groundAt(track,s+.5).loose-groundAt(track,s).loose)<=.3)
  assert.equal(surfaceName(track),'mixed')
  assert.equal(surfaceName(road([0,'gravel'],[90,'rock'])),'gravel')
  assert.equal(surfaceName(road([0,'cement'],[90,'asphalt'])),'asphalt')
  assert.equal(surfaceName(stages[0]),stages[0].surface)
})

function stop(track,at){
  const v=new Vehicle(track,cars[0].dynamics,dry)
  v.s=at;v.u=20
  const from=v.s
  for(let i=0;i<120*12&&v.u>.5;i++)v.advance({...neutralInput(),brake:1})
  return v.s-from
}
test('braking tyres dig into dirt, and stop there about as soon as on asphalt',()=>{
  const at=300,asphalt=stop(road([0,'asphalt']),at),cement=stop(road([0,'cement']),at),gravel=stop(road([0,'gravel']),at)
  assert.ok(cement>asphalt&&cement<asphalt*1.1,`${asphalt} ${cement}`)
  assert.ok(gravel>asphalt*.9&&gravel<asphalt*1.12,`${asphalt} ${gravel}`)
  // The gravel stages of the original game keep their longer stops.
  const original=stop({...stages.find(t=>t.andes),surfaces:undefined,surface:'gravel'},at)
  assert.ok(original>gravel*1.08,`${original} ${gravel}`)
})
test('a copy of the car keeps its own ground',()=>{
  const v=new Vehicle(road([0,'gravel']),cars[0].dynamics,dry)
  v.advance(neutralInput())
  assert.notEqual(forkVehicle(v).tyres[0].ground,v.tyres[0].ground)
})
