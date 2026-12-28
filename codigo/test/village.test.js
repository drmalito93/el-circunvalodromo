import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as file} from 'node:fs'
import * as T from 'three'
import {stages} from '../src/stages.js'
import {localWeather} from '../src/climate.js'
import {Details,random} from '../src/world/core.js'
import {makeGround} from '../src/world/terrain.js'
import {makeFurniture} from '../src/world/furniture.js'
import {makeBuildings} from '../src/world/buildings.js'
import {rangeSampler} from '../src/world/relief.js'
import {readStones} from '../src/world/stone.js'
import {makeLampRig} from '../src/world/lamps.js'

const data=name=>file(new URL('../public/topography/'+name+'.bin',import.meta.url))
const track=stages[2],survey=rangeSampler(data('apuseni').buffer,track.startAltitude)
survey.land=data('apuseni-land')
const meshes=[]
const yards=readStones(data('yard').buffer)
const w={track,survey,yards,alpine:false,forest:false,group:new T.Group(),climate:localWeather(track),
  buildings:[],sightLines:[],cables:{run(){}},rand:random(track.length+961),put:m=>meshes.push(m)}
makeLampRig(w)
makeGround(w)
w.details=new Details(w)
makeFurniture(w)
// Isolate the village meshes from timing lines, course markers and arches.
w.details=new Details(w)
meshes.length=0
makeBuildings(w)
w.details.finish()
const {sites}=w.hamlet
const gap=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
const radius=p=>Math.hypot(p.a,p.b)

test('the plateau survey agrees with the road and sites have usable foundations',()=>{
  assert.equal(survey.land.byteLength,640*640*2)
  let error=0,n=0
  for(let s=0;s<track.length;s+=11){
    const road=track.sample(s)
    error+=(survey(road.x,road.z)-road.y)**2
    n++
  }
  assert.ok(Math.sqrt(error/n)<7)
  assert.equal(w.buildings.length,69)
  for(const [i,p] of sites.entries()){
    assert.ok(w.nearest(p.x,p.z).d>radius(p)+7)
    for(const q of sites.slice(i+1))assert.ok(gap(p,q)>radius(p)+radius(q)+1.2)
    assert.ok(w.hamlet.clear(p.x,p.z))
    for(const x of [-p.a,p.a])for(const z of [-p.b,p.b]){
      const h=w.ground(p.x+p.cos*x-p.sin*z,p.z+p.sin*x+p.cos*z)
      assert.ok(Math.abs(h-p.y)<.31,'foundation at '+p.s)
    }
  }
})

test('farm entrances lead to a door without crossing wells, signs or neighbouring buildings',()=>{
  assert.equal(sites.filter(p=>p.present).length,33)
  assert.ok(sites.filter(p=>p.well).length>8)
  for(const p of sites){
    if(!p.present)continue
    for(const q of w.sightLines)assert.ok(gap(q,p.entry)>4.2)
    const lane=p.traces[1]
    const grade=(p.y-track.sample(p.gs).y)/lane.span
    assert.ok(Math.abs(grade)<.17)
    assert.ok(lane.span>3.6)
    const toPath=q=>{
      const t=T.MathUtils.clamp((q.x-lane.x)*lane.u+(q.z-lane.z)*lane.v,0,lane.span)
      return gap(q,{x:lane.x+lane.u*t,z:lane.z+lane.v*t})
    }
    for(const q of sites){
      if(q!==p)assert.ok(toPath(q)>radius(q)+2.5)
      if(q.well)assert.ok(toPath(q.well)>2.94)
    }
    const a=lane.x+.5*lane.u*lane.span,b=lane.z+.5*lane.v*lane.span
    const [cross,weight]=w.hamlet.features(a,b)
    assert.ok(w.hamlet.clear(a,b)&&Math.abs(cross)<.01&&weight>.97)
    if(p.well)assert.ok(w.hamlet.clear(p.well.x,p.well.z))
  }
})

test('village meshwork and scans keep clear of the actual stage, including bends',()=>{
  assert.equal(yards.length,5)
  for(const [i,scan] of yards.entries()){
    const s=i%3,t=i<3?0:1
    for(const j of scan.idx){
      const u=scan.uv[j*2]*3,v=scan.uv[j*2+1]*2
      assert.ok(u>=s-.001&&u<=s+1.001&&v>=t-.001&&v<=t+1.001)
    }
  }
  const matrix=new T.Matrix4(),v=new T.Vector3()
  let closest=Infinity,count=0
  for(const m of meshes){
    const pos=m.geometry.attributes.position
    assert.ok(pos.array.every(Number.isFinite))
    if(m.isInstancedMesh)count+=m.count
    for(let i=0;i<(m.isInstancedMesh?m.count:1);i++){
      if(m.isInstancedMesh)m.getMatrixAt(i,matrix)
      for(let j=0;j<pos.count;j++){
        v.fromBufferAttribute(pos,j)
        if(m.isInstancedMesh)v.applyMatrix4(matrix)
        closest=Math.min(closest,w.nearest(v.x,v.z).d)
      }
    }
  }
  assert.ok(count>=175)
  assert.ok(closest>track.width*.5+.97)
})
