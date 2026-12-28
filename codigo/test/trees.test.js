import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Color,Vector3,Matrix4,Euler,Group} from 'three'
import {readCrowns} from '../src/world/conifers.js'
import {bakeCanopy} from '../src/world/canopy.js'
import {alpinePine} from '../src/world/krummholz.js'
import {treeLocations,treeCapacity} from '../src/world/woodland.js'
import {makeGround} from '../src/world/terrain.js'
import {rangeSampler,mountainSampler} from '../src/world/relief.js'
import {build} from './stageWorld.js'
import {makeFurniture} from '../src/world/furniture.js'
import {Details} from '../src/world/core.js'
import {stages} from '../src/stages.js'
import {localWeather,sunVector} from '../src/climate.js'

const raw=readFileSync(new URL('../public/topography/crowns.bin',import.meta.url))
const local=readFileSync(new URL('../public/topography/stand.bin',import.meta.url))
const trees=readCrowns(raw.buffer,local.buffer)

test('fourteen tree meshes fit all four directions in the distant tree atlas',()=>{
  assert.equal(trees.length,14)
  for(const tree of trees){
    assert.ok(tree.wood.index.count+tree.crown.index.count<1500*3)
    for(const g of [tree.wood,tree.crown]){
      const {uv,position}=g.attributes
      for(const field of Object.values(g.attributes))assert.ok(field.array.every(Number.isFinite))
      if(g===tree.crown)assert.ok(uv.array.every(v=>v>=0&&v<=1))
      for(const i of g.index.array){
        assert.ok(i<position.count)
        assert.ok(Math.max(Math.abs(position.getX(i)),Math.abs(position.getZ(i)))<.49*tree.aspect)
        assert.ok(position.getY(i)>-.12&&position.getY(i)<1.26)
      }
    }
  }
})

test('the sun projects a long shadow down the slope while soft root shade stays put',()=>{
  const track=stages[2],light=sunVector(track)
  const t={x:0,y:0,z:0,h:18,width:18,kind:0,trunk:new Color(),pigment:new Color()}
  const downslope=rise=>bakeCanopy({track,trees,ground:x=>x*rise},new Map([[0,[t]]]))
  const level=downslope(0),hill=downslope(.36)
  const u=-.78*t.h/light[1]
  assert.ok(level.sample(0,0)>.55&&level.sample(9,8)<.01)
  assert.ok(level.sample(light[0]*u,light[2]*u,1)>.56)
  assert.ok(level.sample(-light[0]*u,-light[2]*u,1)<.01)
  assert.ok(hill.sample(light[0]*u,light[2]*u,1)<.18)
  assert.equal(hill.sample(0,0),level.sample(0,0))
})

test('low branches and trunks leave the stage clear where bends double back',()=>{
  const matrix=new Matrix4(),p=new Vector3()
  for(const track of stages.slice(1)){
    const w=build(track)
    const {forest,beds}=w
    const half=track.width*.5
    let count=0
    for(const list of beds.values())for(const t of list){
      count++
      const n=w.nearest(t.x,t.z)
      assert.ok(n.d>half+1,'trunk at '+n.s)
      const specimen=trees[t.kind]
      if(!specimen||n.s<0||n.s>track.length||n.d>half+Math.max(t.width,t.depth)*.69)continue
      matrix.makeRotationFromEuler(new Euler(0,t.a,t.lean,'YXZ'))
      matrix.scale(new Vector3(t.width,t.h,t.depth))
      matrix.setPosition(t.x,t.y,t.z)
      for(const section of [specimen.wood,specimen.crown]){
        const position=section.attributes.position
        for(const i of new Set(section.index.array)){
          p.fromBufferAttribute(position,i).applyMatrix4(matrix)
          if(p.y<n.y-1.6||p.y>n.y+4)continue
          const edge=w.nearest(p.x,p.z)
          if(p.y<edge.y-.18||p.y>edge.y+2.55)continue
          assert.ok(edge.d>half,'branch at '+edge.s+' on '+track.id)
        }
      }
    }
    assert.equal(treeCapacity(beds),count)
    if(w.steppe)assert.ok(count>900&&count<6100,'open steppe with pockets of trees')
    else assert.ok(count>(forest||w.gorge?21000:7000),track.id+' tree count '+count)
    if(forest){
      // The opposite slope should break up the low sun but leave enough
      // sky around the tips for the gantry to be legible in silhouette.
      const eye=track.sample(track.length-89)
      const angles=[]
      for(const row of beds.values())for(const t of row){
        const x=t.x-eye.x,z=t.z-eye.z
        const along=x*Math.sin(eye.heading)-z*Math.cos(eye.heading)
        const side=x*Math.cos(eye.heading)+z*Math.sin(eye.heading)
        if(along<210||along>336||Math.abs(side)>along*.08)continue
        angles.push(Math.atan2(t.y+t.h-2-eye.y,along)*180/Math.PI)
        assert.ok(Math.abs(w.ground(t.x,t.z)-t.y)<.029)
      }
      assert.ok(angles.filter(a=>a>11).length>12)
      assert.ok(Math.max(...angles)<17)
    }
    const {map}=bakeCanopy(w,beds)
    assert.ok(map.image.width<=4096&&map.image.height<=4096)
  }
})

test('Bâlea dwarf pine, treeline and canopy use the same terrain with clear road and water',()=>{
  const track=stages[0],pine=alpinePine(trees[9])
  const read=name=>readFileSync(new URL('../public/topography/'+name+'.bin',import.meta.url))
  const survey=rangeSampler(read('balea').buffer,track.startAltitude)
  survey.land=read('balea-land')
  survey.incise=mountainSampler(read('balea-relief').buffer)
  const w={track,survey,pine,trees,alpine:true,forest:false,group:new Group(),
    climate:localWeather(track),put(){},buildings:[],sightLines:[]}
  makeGround(w)
  w.details=new Details(w)
  makeFurniture(w)
  const beds=treeLocations(w)
  const {map,sample}=bakeCanopy(w,beds)
  assert.ok(map.image.data.length>0)
  const sites=[...beds.values()].flat()
  const low=sites.filter(t=>t.kind===15)
  assert.ok(low.length>1800&&low.every(t=>t.h<2.1))
  assert.ok(sites.filter(t=>t.h>6).length>850)
  assert.ok(pine.aspect>1.8&&pine.foot<.08)
  const v=new Vector3()
  for(const g of [pine.wood,pine.crown]){
    for(let i=0;i<g.attributes.position.count;i++){
      v.fromBufferAttribute(g.attributes.position,i)
      assert.ok(Math.hypot(v.x,v.z)<pine.aspect*.5&&v.y<1.17)
    }
  }
  for(const t of sites){
    assert.ok(t.h<4||t.y+track.startAltitude<1792)
    assert.ok(Math.abs(w.ground(t.x,t.z)-t.y)<.02)
    assert.ok(!w.cascade.clear(t.x,t.z))
    const near=w.nearest(t.x,t.z)
    assert.ok(near.d>track.width*.5+1)
    if(t.kind===15){
      const edge=near.d-track.width*.5
      assert.ok(edge>Math.max(t.width,t.depth)*pine.aspect*.5)
    }
  }
  assert.ok(low.some(t=>sample(t.x,t.z)>.4))
})
