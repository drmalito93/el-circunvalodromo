// Measures the ground under every junction the hill stages turn at, once
// filo.py has written the roads. Between the axes of two roads there is
// nothing to go by but the surface itself.
// Run: VITE_STAGE=circunvalar node tools/circunvalar/filo.mjs
import {writeFileSync} from 'node:fs'
const out=new URL('../../src/circunvalar/turns.js',import.meta.url)
writeFileSync(out,'export const turns={},mends={}\n')
const {hillStages}=await import('../../src/stages.js')
const {build}=await import('../../test/stageWorld.js')
const {crown}=await import('../../src/surface.js')
const {trackWalls}=await import('../../src/circunvalar/scene.js')

const smoothed=(list,span)=>list.map((_,i)=>{
  let sum=0,weight=0
  for(let k=-6;k<=6;k++)if(list[i+k]!==undefined){
    const g=Math.exp(-((k/span)**2))
    sum+=list[i+k]*g;weight+=g
  }
  return sum/weight
})
const turns={},mends={},{road}=await import('../../src/circunvalar/roadPath.js')
const place=(p,d)=>[p.x+Math.cos(p.heading)*d,p.z+Math.sin(p.heading)*d]
// Height and sideways lean of the ground under one row.
const lie=(ground,p)=>{
  const list=[-2,-1.5,-1,-.5,0,.5,1,1.5,2].map(d=>[d,ground(...place(p,d))-crown(d)]),my=list.reduce((a,[,y])=>a+y,0)/list.length
  const lean=list.reduce((a,[d,y])=>a+d*(y-my),0)/list.reduce((a,[d])=>a+d*d,0)
  return [my,Math.max(-.25,Math.min(.25,lean))]
}
// Roads were surveyed on their own. Around a junction, up to where they agree
// with the ground again, keep the difference.
const about=90,done=new Set()
function compare(ground,datum,name,at){
  // Both ways through one junction mend it once.
  if(done.has(name+at))return
  done.add(name+at)
  const r=road(name),from=Math.max(r.first,at-about),to=Math.min(r.first+r.x.length-1,at+about),rows=[]
  if((mends[name]??[]).some(([s,list])=>at>=s&&at<s+list.length))return
  for(let s=from;s<=to;s++){
    const i=s-r.first,p={x:r.x[i],z:r.z[i],heading:r.heading[i]},[y,lean]=lie(ground,p)
    rows.push([y+datum-r.y[i],lean-r.bank[i]])
  }
  // Ruts and joints in the surface are not the road's own height.
  const usual=[...rows].sort((a,b)=>a[0]-b[0])[rows.length>>1][0],plain=Math.abs(usual)<.03?usual:0
  const dy=smoothed(rows.map(q=>Math.abs(q[0])>1?0:q[0]-plain),1.5),lean=smoothed(rows.map(q=>Math.abs(q[0])>1?0:q[1]),2)
  const off=dy.map((v,i)=>Math.abs(v)>.02||Math.abs(lean[i])>.012),a=off.indexOf(true),b=off.lastIndexOf(true)
  if(a<0)return
  const lo=Math.max(0,a-3),hi=Math.min(rows.length,b+4),worst=Math.max(...dy.map(Math.abs))
  ;(mends[name]??=[]).push([from+lo,dy.slice(lo,hi).map(v=>Math.round(v*1000)),lean.slice(lo,hi).map(v=>Math.round(v*500))])
  console.log('mended',name,from+lo,'to',from+hi-1,'worst',worst.toFixed(3),'far',rows.filter(q=>Math.abs(q[0])>1).length)
}
for(const track of hillStages){
  if(track.joints.every(([,,key])=>turns[key]))continue
  const world=build(track,false),{ground,course}=world
  trackWalls(world)
  for(const [s0,count,key] of track.joints){
    if(turns[key])continue
    for(const [,name,at] of key.matchAll(/([A-Z]+\d?):(-?\d+)[+-]/g))compare(ground,track.datum,name,+at)
    // Ten metres of either road on both sides, so the ends blend in.
    const rows=Array.from({length:count+20},(_,i)=>track.sample(s0-10+i))
    const fit=rows.map(p=>lie(ground,p))
    const y=smoothed(fit.map(q=>q[0]),1.5),lean=smoothed(fit.map(q=>q[1]),2)
    const blocked=(x,z,h)=>(course.near(x,z)||[]).some(o=>{
      const dx=x-o.x,dz=z-o.z
      return o.y<h+1.4&&o.y+o.h>h+.1&&Math.abs(dx*o.co+dz*o.si)<o.a+.25&&Math.abs(dz*o.co-dx*o.si)<o.b+.25
    })
    const reach=side=>rows.map((p,i)=>{
      let d=1
      for(;d<4.6;d+=.1){
        const [x,z]=place(p,side*d)
        if(!course.traffic(x,z)||Math.abs(ground(x,z)-y[i]-lean[i]*side*d-crown(d))>.07||blocked(x,z,y[i]))break
      }
      return d-.1
    }).map((_,i,raw)=>Math.min(...raw.slice(Math.max(0,i-1),i+2)))
    const left=reach(-1),right=reach(1),r=(v,n)=>Math.round(v*n)/n
    turns[key]=Array.from({length:count},(_,i)=>i+10).map(i=>[r(track.datum+y[i],1000),r(left[i],20),r(right[i],20),r(lean[i],500)])
    const off=rows.slice(10,-10).filter(p=>!course.traffic(p.x,p.z)).length
    const steep=Math.max(...y.slice(1).map((v,i)=>Math.abs(v-y[i])))
    console.log(track.id,key,count,'m, off the road',off,'steepest',steep.toFixed(2),'step in',(y[9]-rows[9].y).toFixed(3),'out',(y.at(-10)-rows.at(-10).y).toFixed(3),
      'narrowest',Math.min(...left.slice(10,-10)).toFixed(1),Math.min(...right.slice(10,-10)).toFixed(1),'radius',(1/Math.max(...rows.map(p=>Math.abs(p.curvature)))).toFixed(1))
  }
}
writeFileSync(out,'// Measured by tools/circunvalar/filo.mjs: height, width to the left and to the right,\n// and lean, for each metre between two roads.\nexport const turns='+JSON.stringify(turns).replaceAll('],"','],\n"')+'\nexport const mends='+JSON.stringify(mends)+'\n')
