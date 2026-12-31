import {test} from 'node:test'
import assert from 'node:assert/strict'
import {own} from '../src/variant.js'
import {stages,rallyStages,zoneStages} from '../src/stages.js'
import {zones,cuts} from '../src/circunvalar/zones.js'
import {placesOf} from '../src/circunvalar/places.js'
import {stagesScreen,stageRows} from '../src/menus.js'
import {phrases} from '../src/spanish.js'
import {roamScreen} from '../src/roamMenu.js'
import {legs} from '../src/roads.js'
import {firstCar} from '../src/cars/index.js'

test('every zone lists its stages, in order, and no stage twice',{skip:!own},()=>{
  assert.deepEqual(zoneStages.map(rows=>rows.map(t=>t.id)),zones.map(zone=>zone.stages))
  const all=zones.flatMap(zone=>zone.stages)
  assert.equal(new Set(all).size,all.length)
  assert.deepEqual(stages.slice(0,all.length).map(t=>t.id),all)
  for(const zone of zones)assert.ok(phrases[zone.name],zone.name+' has no Spanish name')
})
test('a cut follows the road of its run from its own start',{skip:!own},()=>{
  for(const {id,of,from,to} of cuts){
    const track=stages.find(t=>t.id===id),whole=stages.find(t=>t.id===of)
    assert.equal(track.length,to-from)
    assert.equal(track.points.length,track.length+1)
    assert.ok(Math.abs(track.points[0].y)<(from?1e-9:.1),id+' starts at its own height')
    // The run-up and the run-out are road too.
    for(const s of [-200,-20,0,track.length/2,track.length,track.length+200]){
      const a=track.sample(s),b=whole.sample(s+from)
      assert.ok(Math.hypot(a.x-b.x,a.z-b.z)<1e-6&&Math.abs(a.y+track.datum-b.y-whole.datum)<1e-6,`${id} at ${s}`)
      assert.equal(a.s,s)
    }
    for(const s of [0,track.length])assert.ok(Math.abs(track.sample(s).curvature)<.03,`${id} times its line in a bend at ${s}`)
    for(const n of track.notes)assert.ok(n.s>0&&n.s+n.len<=track.length)
  }
})
test('the time trial shows one zone, the rally its own legs',{skip:!own},()=>{
  const rows=html=>[...html.matchAll(/class="specialStage"/g)].length
  zones.forEach((zone,i)=>assert.equal(rows(stagesScreen(false,{},firstCar,i)),zone.stages.length))
  assert.equal(rows(stagesScreen(true,{},firstCar)),rallyStages.length)
  assert.equal(stageRows(true),rallyStages)
  assert.ok(!stagesScreen(true,{},firstCar).includes('zone:'))
})
test('each checkpoint of Free Roam leaves road ahead, and names the same place both ways',{skip:!own},()=>{
  for(const pair of [['norte-sur','sur-norte'],['calle92-caro','caro-calle92']]){
    const [south,north]=pair.map(way=>({way,track:stages.find(t=>t.id===way),list:placesOf(way)}))
    for(const {track,list} of [south,north]){
      assert.equal(list[0].s,0)
      for(const {id,s} of list)assert.ok(s<track.length-1000,id)
    }
    for(const {id,s} of south.list){
      const back=north.list.find(place=>place.id===id)
      if(!back)continue
      const a=south.track.sample(s),b=north.track.sample(back.s)
      assert.ok(Math.hypot(a.x-b.x,a.z-b.z)<260,id)
    }
  }
})
test('NO VECI and Free Roam both leave room for the map',{skip:!own},()=>{
  for(const [mode,track] of [['free',stages.find(t=>t.id==='norte-sur')],['hesi',stages.find(t=>t.id==='sur-norte')],['hesi',legs(stages)[2]],...['free','hesi'].map(mode=>[mode,stages.find(t=>t.id==='calle92-caro')])]){
    const html=roamScreen({pick:{mode,way:track.id,sky:'stage',level:'normal'},track,car:firstCar,last:legs(stages).length})
    assert.ok(html.includes('class="mapLayer"')&&html.includes('class="mapWindow"'),mode+' '+track.id)
    assert.ok(!html.includes('undefined'),mode+' '+track.id)
    if(track.land)assert.match(html,/Septimazo, northbound/)
  }
})
test('the pages with roads of Curva Ciega link to it',{skip:!own},()=>{
  const link='href="https://curvaciega.heyanabelle.com"',page=(mode,track)=>roamScreen({pick:{mode,way:track.id,sky:'stage',level:'normal'},track,car:firstCar,last:5})
  assert.ok(page('hesi',legs(stages)[0]).includes(link))
  assert.ok(!page('hesi',stages.find(t=>t.id==='sur-norte')).includes(link))
  const at=id=>zones.findIndex(zone=>zone.id===id)
  assert.ok(stagesScreen(false,{},firstCar,at('choachi')).includes(link))
  assert.ok(stagesScreen(true,{},firstCar).includes(link))
  assert.ok(!stagesScreen(false,{},firstCar,at('norte')).includes(link))
})
