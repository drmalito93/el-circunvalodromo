import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {stitchTiles} from '../src/world/tileEdges.js'
import {plantBatch,setPlantView} from '../src/world/plantVisibility.js'
import {shadeWindow} from '../src/world/shadow.js'

function attributes(x,z){
  return {
    pos:[x,x*x-z*z,z],norm:[2*x,1,-2*z],col:[x*.5,z*.5,.75],
    uv:[x*2,z*4],yard:[2*x,3*x,4*z,5*z]
  }
}

function tiles(shared){
  const patches=new Map(),key=(i,j)=>4096*j+i
  // The centre square has a finer neighbour on each of its four sides.
  const steps=[2,4,8,8,1,2,1,8,4]
  const groups=[]
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){
    const n=steps[j*3+i],id=shared?0:j*3+i
    const batch=groups[id]??={pos:[],norm:[],col:[],uv:[],yard:[],idx:[]}
    patches.set(key(i,j),{i,j,n,base:batch.pos.length/3,batch})
    for(let v=0;v<=n;v++)for(let u=0;u<=n;u++){
      for(const [name,values] of Object.entries(attributes(i+u/n,j+v/n)))batch[name].push(...values)
    }
  }
  stitchTiles(patches,key)
  return groups
}

for(const shared of [false,true])test('terrain stitches all four sides with '+(shared?'shared':'separate')+' buffers',()=>{
  let area=0
  const edges=new Map()
  function segment(a,b){
    const first=a<b
    const key=first?a+'-'+b:b+'-'+a
    const pair=edges.get(key)??[0,0]
    pair[+first]++
    edges.set(key,pair)
  }
  for(const batch of tiles(shared)){
    const {pos,idx}=batch
    for(let i=0;i<pos.length/3;i++){
      const expected=attributes(pos[i*3],pos[i*3+2])
      for(const [key,values] of Object.entries(expected)){
        const len=values.length
        assert.deepEqual(batch[key].slice(i*len,(i+1)*len),values)
      }
    }
    const point=i=>[pos[3*idx[i]],pos[3*idx[i]+2]]
    for(let i=0;i<idx.length;i+=3){
      const a=point(i),b=point(i+1),c=point(i+2)
      const twice=(b[1]-a[1])*(c[0]-a[0])-(b[0]-a[0])*(c[1]-a[1])
      assert.ok(twice>0,'every triangle must face up')
      area+=twice*.5
      for(const [p,q] of [[a,b],[b,c],[c,a]]){
        if(p.some((u,k)=>u===q[k]&&(u===0||u===3)))continue
        segment(p,q)
      }
    }
  }
  assert.equal(area,9)
  for(const [edge,pair] of edges)assert.deepEqual(pair,[1,1],edge)
})

test('all near plant materials follow the same eye between block uploads and preset changes',()=>{
  const w={},camera=new T.PerspectiveCamera(),views=[]
  for(const transparent of [false,true]){
    const mat=new T.MeshBasicMaterial({transparent})
    const shader={...T.ShaderLib.basic,uniforms:{}}
    const batch=plantBatch(w,null,mat,transparent?33:70,20)
    mat.onBeforeCompile(shader)
    views.push(shader.uniforms.plantView.value)
    assert.equal(shader.uniforms.plantRange.value,batch.range)
    assert.match(shader.vertexShader,/distanceToPlant>=end/)
    if(transparent)assert.match(shader.fragmentShader,/diffuseColor.a\*=stemCover/)
    else assert.match(shader.vertexShader,/transformed.y\*stemCover/)
    mat.dispose()
  }
  for(const [quality,scale] of [['low',.55],['medium',.8],['high',1]]){
    camera.position.set(1+scale,4,-33)
    assert.equal(setPlantView(w,camera,quality),scale)
    for(const eye of views)assert.deepEqual(eye.toArray(),[1+scale,4,-33,scale])
  }
})

test('lamp and canopy material hooks share one directional shadow fade, excluding the garage',()=>{
  const w={shadowCentre:new T.Vector2(.5,.5),track:{}}
  const shader={uniforms:{},fragmentShader:T.ShaderLib.lambert.fragmentShader}
  shadeWindow(shader,w)
  shadeWindow(shader,w)
  assert.equal(shader.uniforms.shadowCentre.value,w.shadowCentre)
  assert.equal(shader.fragmentShader.split('float nearShade').length,2)
  const garage={uniforms:{},fragmentShader:T.ShaderLib.lambert.fragmentShader}
  shadeWindow(garage,{...w,track:{layby:true}})
  assert.equal(garage.fragmentShader,T.ShaderLib.lambert.fragmentShader)
})
