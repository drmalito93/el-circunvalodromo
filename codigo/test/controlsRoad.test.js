import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {stages} from '../src/stages.js'
import {liaisonLength} from '../src/liaison.js'
import {point} from '../src/world/core.js'
import {makeGround} from '../src/world/terrain.js'
import {rangeSampler,mountainSampler} from '../src/world/relief.js'
import {localWeather} from '../src/climate.js'
import {build} from './stageWorld.js'

function terrain(track){
  if(track.id==='circunvalar')return build(track)
  const read=id=>readFileSync(new URL('../public/topography/'+id+'.bin',import.meta.url))
  const {id}=track,forest=id==='santa',alpine=id==='balea'
  const survey=forest?null:rangeSampler(read(id).buffer,track.startAltitude)
  if(survey)survey.land=read(id+'-land')
  if(alpine)survey.incise=mountainSampler(read(id+'-relief').buffer)
  const w={track,survey,alpine,forest,gravel:forest,climate:localWeather(track),put(){}}
  makeGround(w)
  return w
}
// circunvalar.test.js covers the avenue, whose road is part of its ground.
for(const track of stages.filter(s=>!s.andes))test(track.name+' has a clear continuous road out of sight before and after timing',()=>{
  const w=terrain(track),half=track.width/2
  for(const [s,sign] of [[0,-1],[track.length,1]]){
    const p=track.sample(s)
    let last=p
    for(let i=1;i<=liaisonLength;i++){
      const segment=track.sample(s+sign*i)
      assert.ok(Math.abs(Math.hypot(segment.x-last.x,segment.z-last.z)-1)<(track.datum?.02:1e-6))
      assert.ok(Math.abs(last.heading-segment.heading)<(track.datum?.065:.035))
      assert.ok(Math.abs(last.slope-segment.slope)<.009)
      for(const d of [-half,0,half]){
        const v=point(segment,d)
        assert.ok(w.ground(v.x,v.z)<v.y-.047)
        assert.ok(Math.abs(w.nearest(v.x,v.z).s-segment.s)<(track.datum?.6:.25))
      }
      last=segment
    }
    const eye=point(p,0,2.4)
    for(const d of [-half,0,half]){
      const end=point(last,d)
      let blocked=false
      for(let f=.01;f<.99;f+=.01){
        const q=eye.clone().lerp(end,f)
        if(w.ground(q.x,q.z)>q.y+.12){blocked=true;break}
      }
      assert.ok(blocked,'A view from '+s+' can see the edge of the road')
    }
  }
})
