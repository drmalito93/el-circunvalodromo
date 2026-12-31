import test from 'node:test'
import assert from 'node:assert/strict'
import {hillStages} from '../src/stages.js'
import {build} from './stageWorld.js'
import {remoteStands} from '../src/world/copse.js'
import {land} from '../src/circunvalar/fields.js'

// Height of the ground as drawn, straight from its triangles.
function drawn(meshes){
  const size=32,cells=new Map()
  for(const m of meshes){
    const {position:p,index}=m
    for(let f=0;f<index.length;f+=3){
      const t=[0,1,2].map(k=>3*index[f+k]),xs=t.map(a=>p[a]/size),zs=t.map(a=>p[a+2]/size)
      for(let i=Math.floor(Math.min(...xs));i<=Math.max(...xs);i++)for(let j=Math.floor(Math.min(...zs));j<=Math.max(...zs);j++){
        const key=i*65536+j
        if(!cells.has(key))cells.set(key,[])
        cells.get(key).push([p,...t])
      }
    }
  }
  return (x,z)=>{
    let top=-Infinity
    for(const [p,a,b,c] of cells.get(Math.floor(x/size)*65536+Math.floor(z/size))??[]){
      const bx=p[b]-p[a],bz=p[b+2]-p[a+2],cx=p[c]-p[a],cz=p[c+2]-p[a+2],area=bx*cz-bz*cx,dx=x-p[a],dz=z-p[a+2]
      if(Math.abs(area)<1e-6)continue
      const s=(dx*cz-dz*cx)/area,t=(bx*dz-bz*dx)/area
      if(s>-.001&&t>-.001&&s+t<1.001)top=Math.max(top,p[a+1]+s*(p[b+1]-p[a+1])+t*(p[c+1]-p[a+1]))
    }
    return top
  }
}

// Run with VITE_STAGE=circunvalar.
for(const id of ['virgen-viejo','choachi-4','viejo-colombia86','guatavita-guasca'])test(id+': trees and cattle stand on the ground that is drawn',{skip:!hillStages.length},()=>{
  const w=build(hillStages.find(t=>t.id===id)),{cover}=w.survey
  const top=drawn(w.survey.meshes.filter(m=>m.tier==='ground'||m.tier==='far'))
  for(const [name,list] of [['near',w.firs],['far',remoteStands(w).flat()],['cattle',w.herd]]){
    const gaps=list.map(t=>t.y-top(t.x,t.z)).filter(Number.isFinite).sort((a,b)=>a-b)
    assert.ok(gaps.length>list.length*.9,`${name}: only ${gaps.length} of ${list.length} over drawn ground`)
    const high=gaps.filter(g=>g>1).length
    assert.ok(high<=gaps.length*.004,`${name}: ${high} of ${gaps.length} in the air, up to ${gaps.at(-1)}`)
  }
  assert.ok(w.herd.length>30)
  for(const {x,z} of w.herd){
    assert.equal(cover(x,z),land.pasture)
    assert.ok(w.nearest(x,z).d>9)
  }
  assert.ok(w.firs.every(t=>cover(t.x,t.z)<land.potato),'a tree among the crops')
})
