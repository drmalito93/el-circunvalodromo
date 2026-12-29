import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {itinerary,roadSurvey,eventPhoto,distance} from '../src/itinerary.js'
import {paceNotes,stages} from '../src/stages.js'
import {stagesScreen,loadingScreen,previewLivery,controlsFooter} from '../src/menus.js'
import {cars,inLivery,stepLivery} from '../src/cars/index.js'
import {localWeather} from '../src/climate.js'

test('all route previews use playable footage for the selected paint and stage',()=>{
  const photos=new Set()
  for(const base of cars)for(const entry of base.liveries){
    const c=inLivery(base,entry.id)
    const menus=[false,true].map(full=>stagesScreen(full,{},c))
    for(const [i,t] of stages.entries()){
      const src=eventPhoto(t,c)
      // The Circunvalar test stage has a single preview for all liveries.
      assert.ok(src.endsWith(t.id==='circunvalar'?'circunvalar/photo.webp':t.id+'-'+entry.id+'.webp'))
      photos.add(src)
      const bytes=readFileSync(new URL('../public'+src,import.meta.url))
      assert.equal(bytes.toString('ascii',8,12),'WEBP')
      assert.equal(bytes.toString('ascii',12,16),'VP8 ')
      assert.equal(bytes.readUInt16LE(26),1920)
      assert.equal(bytes.readUInt16LE(28),1080)
      assert.ok(loadingScreen(t,i,c).includes(src))
      for(const html of menus){
        assert.ok(html.includes(src))
        assert.ok(html.includes('data-act="stage:'+i+'"'))
        assert.ok(html.replaceAll('\u00a0',' ').includes(t.name)&&html.includes(t.region))
      }
    }
    assert.ok(menus[1].includes(distance(stages.reduce((m,t)=>m+t.length,0))))
  }
  assert.equal(photos.size,cars.reduce((n,c)=>n+c.liveries.length,0)*(stages.length-1)+1)
})

test('the route plan preserves the distance and orientation between any two points',()=>{
  for(const t of stages){
    const r=itinerary(t)
    for(let s=0;s<t.length;s+=13){
      const start=t.points[s],q=t.points[Math.min(s+128,t.length)]
      const a=r.map(s),b=r.map(q.s)
      const expected=r.scale*Math.hypot(start.x-q.x,start.z-q.z)
      const actual=Math.hypot(a.x-b.x,a.y-b.y)
      assert.ok(Math.abs(expected-actual)<.15)
      assert.ok(a.x>=10&&a.x<=410&&a.y>=10&&a.y<=60)
      const delta=t.points[Math.min(s+1,t.length)].y-start.y
      const next=r.profile(s+1).y-r.profile(s).y
      assert.ok(delta*next<=0)
    }
    assert.equal(r.map(0).y,r.map(t.length).y)
    assert.ok(r.map(0).x<r.map(t.length).x)
    assert.equal(r.sections[0].altitude,t.startAltitude)
    assert.equal(r.sections.at(-1).altitude,t.startAltitude+t.elevation)
    assert.deepEqual(r.sections.map(p=>p.s),[0,...t.splits,t.length])
    assert.deepEqual(r.sections.map(p=>p.gate),['Start','Split 1','Split 2','Finish'])
    assert.ok(roadSurvey(t).includes(localWeather(t).name))
  }
})

test('the elevation cursor uses the real pace notes and clamps at timing gates',()=>{
  const t=stages[0],r=itinerary(t)
  assert.equal(r.hairpins.length,5)
  for(const n of t.notes){
    const point=r.location(n.s+n.len*.32)
    assert.equal(point.corner,(n.hairpin?'Hairpin':n.severity)+' '+n.dir)
    assert.ok(point.label.includes(point.corner))
    assert.equal(point.grade,Math.round(t.sample(point.s).slope*100))
  }
  assert.deepEqual(r.location(-12),r.sections[0])
  assert.deepEqual(r.location(1e6),r.sections.at(-1))
  assert.equal(r.sections[2].label,'Split 2')
  const hairpin=t.notes.find(n=>n.hairpin)
  assert.equal(r.location(hairpin.s).label,'Hairpin right')
})

test('stage livery control follows the active entry without resetting the route preview',()=>{
  const number={}
  const photos=stages.map(t=>({dataset:{of:t.id}})),tiles=stages.map(t=>({dataset:{of:t.id}}))
  const ui={
    querySelectorAll(selector){assert.ok(['.stageShots img','.tileShot'].includes(selector));return selector==='.tileShot'?tiles:photos},
    querySelector(selector){assert.equal(selector,'.entryLine span:last-child');return number}
  }
  for(const entry of cars){
    let car=entry
    for(const paint of entry.liveries){
      for(const full of [true,false]){
        const dial=controlsFooter('stages',full,car)
        const change=car.liveries.length>1
        assert.equal(dial.includes('Previous livery'),change)
        assert.equal(dial.includes('Next livery'),change)
        if(change)assert.ok(dial.includes(paint.name))
      }
      previewLivery(ui,car)
      assert.equal(number.textContent,'#'+paint.number)
      assert.deepEqual(photos.map(img=>img.src),stages.map(track=>eventPhoto(track,car)))
      assert.deepEqual(tiles,photos)
      car=stepLivery(car,1)
    }
    assert.equal(car,entry)
  }
})

test('changing-radius bends agree with their steering, map and pace notes',()=>{
  let linked=0,tightens=0,opens=0
  for(const t of stages){
    for(const n of t.notes){
      if(!n.apex)continue
      const curv=f=>Math.abs(t.sample(n.s+n.len*f).curvature)
      const late=curv(.74)>curv(.26)
      assert.equal(late,n.apex>0)
      const peak=1/Math.max(...t.points.slice(n.s,n.s+n.len+1).map(p=>Math.abs(p.curvature)))
      assert.ok(Math.abs(peak/n.radius-1)<.021,'rated radius at '+n.s)
      for(let s=n.s+2;s<n.s+n.len-1;s++){
        const headingRate=(t.points[s+1].heading-t.points[s-1].heading)*.5
        assert.ok(Math.abs(t.points[s].curvature-headingRate)<.0014)
      }
      if(!n.modifier)continue
      assert.equal(n.modifier,late?'Tightens':'Opens')
      assert.ok(itinerary(t).location(n.s+10).label.includes(n.modifier))
      if(late)tightens++
      else opens++
      const pair=paceNotes(t,n.s-11,23)
      if(pair.length===2&&pair[1].severity<=2)linked++
    }
  }
  assert.ok(tightens>=3&&opens>=3&&linked>0)
})
