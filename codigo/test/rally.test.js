import {test} from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {own} from '../src/variant.js'
import {rallyStages,stages,unlockStages,zoneStages} from '../src/stages.js'
import {eventPhoto} from '../src/itinerary.js'
import {localWeather} from '../src/climate.js'
import {phrases} from '../src/spanish.js'
import {surfaceName} from '../src/surface.js'
import {cars} from '../src/cars/index.js'
import {Vehicle} from '../src/physics.js'
import {driverInput} from '../tools/pilot.js'
import {build} from './stageWorld.js'

// Run with VITE_STAGE=circunvalar.
const rally=own?rallyStages:[]
test('Rally Frailejones has five legs of its own',{skip:!own},()=>{
  assert.deepEqual(rally.map(t=>t.id),['rally-paramo','rally-camino-viejo','rally-guadalupe','rally-canelazo','rally-parque'])
  for(const t of rally){
    assert.ok(stages.includes(t))
    assert.ok(!zoneStages.flat().includes(t)&&!unlockStages.includes(t),t.id)
    assert.match(eventPhoto(t),new RegExp(t.id))
    assert.ok(existsSync(new URL('../public/circunvalar/stages/'+t.id+'.webp',import.meta.url)),t.id+' has no photograph')
    assert.ok(phrases[localWeather(t).name],localWeather(t).name)
  }
  assert.deepEqual(rally.map(surfaceName),['mixed','mixed','asphalt','asphalt','asphalt'])
})
for(const track of rally)test(track.name+' can be driven from start to finish',()=>{
  const world=build(track),v=new Vehicle(track,cars.find(car=>car.id==='renault-4-lider').dynamics,undefined,world.course)
  for(let i=0;i<120*1800&&!v.finished&&!v.retired;i++)v.advance(driverInput(v,16))
  assert.ok(v.finished,'stopped at '+Math.round(v.s))
  assert.equal(v.impactCount,0)
})
