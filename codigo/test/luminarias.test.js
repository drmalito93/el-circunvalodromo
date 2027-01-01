import test from 'node:test'
import assert from 'node:assert/strict'
import {own} from '../src/variant.js'
import {weatherProfiles} from '../src/climate.js'

const skip=!own
const land=skip?null:await import('../src/circunvalar/luminarias.js')
const close=(list,x,z,far)=>list.some(p=>Math.hypot(p.x-x,p.z-z)<far)

for(const name of ['bogota','calera','septima','yerbabuena','tocancipa','norte'])
  test('lanterns and green lights are where the map has them: '+name,{skip},async()=>{
    const {survey}=await import('../tools/circunvalar/luminarias.mjs'),{poles,signals}=survey(name)
    for(const [x,z] of land.lamps[name].added)assert(close(poles,x/100,z/100,.1),`no pole at ${x/100}, ${z/100}`)
    assert.equal(land.signals[name].length,signals.length)
    for(const [x,z] of land.signals[name])assert(close(signals,x/100,z/100,.1),`no traffic light at ${x/100}, ${z/100}`)
  })

test('lamps come on at sunset, and one descent keeps its evening',{skip},async()=>{
  const {lampPower,lampsAlong}=await import('../src/circunvalar/streetLamps.js')
  const {signalsAlong}=await import('../src/circunvalar/signals.js')
  const {routeReach}=await import('../src/circunvalar/survey.js')
  const {stages,hillStages}=await import('../src/stages.js')
  const dusk=weatherProfiles.avenueDusk,find=id=>[...stages,...hillStages].find(t=>t.id===id)
  assert(lampPower({track:{id:'sur-norte'},climate:dusk})>.85)
  assert.equal(lampPower({track:{id:'lasmonas-bogota'},climate:dusk}),dusk.street)
  for(const [id,lamps,lights] of [['sur-norte',500,100],['caro-calle92',600,100],['calera-patios',100,0],['guatavita-guasca',10,0]]){
    const track=find(id),route=routeReach(track)
    assert(lampsAlong(track,route,track.datum).list.length>=lamps,id)
    assert(signalsAlong(track,route,track.datum).length>=lights,id)
  }
  const quiet=find('lasmonas-bogota')
  assert.equal(lampsAlong(quiet,routeReach(quiet),quiet.datum).arms.length,0)
})
