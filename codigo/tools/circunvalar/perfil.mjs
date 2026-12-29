// Measures the road each stage runs on, over the ground written by mod.py:
// where its edges are, how it leans and how far it sits from the axis.
// Run: VITE_STAGE=circunvalar node tools/circunvalar/perfil.mjs
import {writeFileSync} from 'node:fs'
const out=new URL('../../src/circunvalar/profiles.js',import.meta.url)
writeFileSync(out,'export const profiles={}\n')
const {stages}=await import('../../src/stages.js')
const {build}=await import('../../test/stageWorld.js')
const {trackWalls}=await import('../../src/circunvalar/scene.js')
const {crown}=await import('../../src/surface.js')
const {routes}=await import('../../src/circunvalar/route.js')

const smoothed=(list,span)=>list.map((_,i)=>{
  let sum=0,weight=0
  for(let k=-6;k<=6;k++){
    const v=list[i+k]
    if(v===undefined)continue
    const g=Math.exp(-((k/span)**2))
    sum+=v*g;weight+=g
  }
  return sum/weight
})
// Bridge the few places without asphalt under the axis.
function filled(list){
  let last=list.find(v=>v!==null)??0
  return list.map((v,i)=>{
    if(v!==null)return last=v
    const j=list.findIndex((q,k)=>k>i&&q!==null)
    return j<0?last:last=last+(list[j]-last)/(j-i+1)
  })
}

const packed={}
// Hill stages are strung from these roads and carry no profile of their own.
for(const track of stages.filter(s=>routes.some(r=>r.id===s.id))){
  const world=build(track,false),{ground,course}=world,{traffic}=course
  trackWalls(world)
  const rows=[]
  for(let s=-226;s<=track.length+226;s++)rows.push(track.sample(s))
  const place=(p,d)=>[p.x+Math.cos(p.heading)*d,p.z+Math.sin(p.heading)*d]
  const height=(p,d)=>{
    const [x,z]=place(p,d),y=ground(x,z)-p.y-crown(d)
    return traffic(x,z)&&Math.abs(y)<1.2?y:null
  }
  const levels=rows.map(p=>{
    const list=[-2.5,-2,-1.5,-1,-.5,0,.5,1,1.5,2,2.5].map(d=>[d,height(p,d)]).filter(q=>q[1]!==null)
    if(list.length<7)return null
    const n=list.length,md=list.reduce((a,q)=>a+q[0],0)/n,my=list.reduce((a,q)=>a+q[1],0)/n
    const lean=list.reduce((a,[d,y])=>a+(d-md)*(y-my),0)/list.reduce((a,[d])=>a+(d-md)**2,0)
    return [my-lean*md,lean]
  })
  const rise=smoothed(filled(levels.map(q=>q&&q[0])),1.6),lean=smoothed(filled(levels.map(q=>q&&q[1])),2)
  const walls=(x,z,y)=>(course.near(x,z)||[]).some(o=>{
    const dx=x-o.x,dz=z-o.z
    return o.y<y+1.4&&o.y+o.h>y+.1&&Math.abs(dx*o.co+dz*o.si)<o.a+.25&&Math.abs(dz*o.co-dx*o.si)<o.b+.25
  })
  const reach=side=>{
    const raw=rows.map((p,i)=>{
      let d=1.2
      for(;d<6.3;d+=.1){
        const y=height(p,side*d)
        if(y===null||Math.abs(y-rise[i]-lean[i]*side*d)>.045||walls(...place(p,side*d),p.y+rise[i]))break
      }
      return d-.1
    })
    return raw.map((_,i)=>Math.min(...raw.slice(Math.max(0,i-1),i+2)))
  }
  const left=reach(-1),right=reach(1),data=new DataView(new ArrayBuffer(rows.length*5))
  rows.forEach((_,i)=>{
    data.setUint8(5*i,Math.round(left[i]*20));data.setUint8(5*i+1,Math.round(right[i]*20))
    data.setInt8(5*i+2,Math.round(Math.max(-.25,Math.min(.25,lean[i]))*500))
    data.setInt16(5*i+3,Math.round(rise[i]*1000),true)
  })
  packed[track.id]=Buffer.from(data.buffer).toString('base64')
  const q=(list,...at)=>{const l=[...list].sort((a,b)=>a-b);return at.map(f=>l[Math.floor(f*(l.length-1))].toFixed(2)).join(' ')}
  console.log(track.id,'rise',q(rise,0,.02,.5,.98,1),'lean',q(lean,0,.5,1),'left',q(left,0,.05,.5,1),'right',q(right,0,.05,.5,1))
}
writeFileSync(out,'// Measured by tools/circunvalar/perfil.mjs.\nexport const profiles='+JSON.stringify(packed)+'\n')
