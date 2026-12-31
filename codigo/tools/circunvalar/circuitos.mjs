// Fits the axis of each racing circuit to the road of the web version and
// measures it, as perfil.mjs does for the stages.
// Run: python3 circuitos.py <pista.zip> lineas.json, then
//      VITE_STAGE=circunvalar node tools/circunvalar/circuitos.mjs lineas.json
// To take a hairpin tighter, on the circuits as they are, name it with the
// metres where the new bend leaves and joins the axis, and its radius:
//      VITE_STAGE=circunvalar node tools/circunvalar/circuitos.mjs horquilla javeriana,1662,1716,5.5 …
import {readFileSync,writeFileSync} from 'node:fs'
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads'
const {circuitTrack}=await import('../../src/circunvalar/circuits.js')
const {build}=await import('../../test/stageWorld.js')
const {trackWalls}=await import('../../src/circunvalar/scene.js')
const {crown}=await import('../../src/surface.js')
const again=process.argv[2]==='horquilla',lines=again?null:JSON.parse(readFileSync(process.argv[2]??workerData.file))

const mod=(i,n)=>(i%n+n)%n
const smoothed=(list,span)=>list.map((_,i)=>{
  let sum=0,weight=0
  for(let k=-Math.ceil(2.5*span);k<=2.5*span;k++){
    const g=Math.exp(-((k/span)**2));sum+=list[mod(i+k,list.length)]*g;weight+=g
  }
  return sum/weight
})
const median=(list,r)=>list.map((_,i)=>Array.from({length:2*r+1},(_,k)=>list[mod(i+k-r,list.length)]).sort((a,b)=>a-b)[r])
// A point every metre around a closed line, a whole number of them.
function resample(points,span){
  const run=[0]
  points.forEach((p,i)=>{const q=points[(i+1)%points.length];run.push(run[i]+Math.hypot(q[0]-p[0],q[1]-p[1]))})
  const total=run.at(-1),n=Math.round(total),out=[]
  for(let i=0,j=0;i<n;i++){
    const s=i*total/n
    while(run[j+1]<s)j++
    const f=(s-run[j])/(run[j+1]-run[j]),a=points[j],b=points[(j+1)%points.length]
    out.push(a.map((v,k)=>v+(b[k]-v)*f))
  }
  const columns=[0,1,2].map(k=>smoothed(out.map(p=>p[k]),k===2?4:span))
  return out.map((_,i)=>columns.map(c=>c[i]))
}
const base64=view=>Buffer.from(view.buffer).toString('base64')
function pack(id,points,profile=null){
  const n=points.length,altitude=Math.round(points[0][2]*10)/10
  const units=points.map(([x,z,y])=>[Math.round(x*100),Math.round(z*100),Math.round((y-altitude)*1000)])
  const path=new DataView(new ArrayBuffer(6*(n-1))),built=new DataView(new ArrayBuffer(5*n))
  for(let i=1;i<n;i++)for(let k=0;k<3;k++)path.setInt16(6*(i-1)+2*k,units[i][k]-units[i-1][k],true)
  for(let i=0;i<n;i++){
    const {left=3.5,right=3.5,lean=0,rise=0}=profile?.[i]??{}
    built.setUint8(5*i,Math.round(left*20));built.setUint8(5*i+1,Math.round(right*20))
    built.setInt8(5*i+2,Math.round(Math.max(-.25,Math.min(.25,lean))*500));built.setInt16(5*i+3,Math.round(rise*1000),true)
  }
  const widths=(profile??[{left:4,right:4}]).map(p=>p.left+p.right).sort((a,b)=>a-b)
  return {id,length:n,altitude,width:Math.round(widths[widths.length>>1]*10)/10,origin:units[0],path:base64(path),profile:base64(built)}
}
function survey(route){
  const track=survey.last=circuitTrack(route,0),world=build(track,false),{ground,course}=world,{traffic}=course
  trackWalls(world)
  const rows=track.points.slice(0,-1),n=rows.length
  const place=(p,d)=>[p.x+Math.cos(p.heading)*d,p.z+Math.sin(p.heading)*d]
  const height=(p,d)=>{
    const [x,z]=place(p,d),y=ground(x,z)-p.y-crown(d)
    return traffic(x,z)&&Math.abs(y)<1.5?y:null
  }
  const levels=rows.map(p=>{
    const list=[-2.5,-2,-1.5,-1,-.5,0,.5,1,1.5,2,2.5].map(d=>[d,height(p,d)]).filter(q=>q[1]!==null)
    if(list.length<7)return null
    const m=list.length,md=list.reduce((a,q)=>a+q[0],0)/m,my=list.reduce((a,q)=>a+q[1],0)/m
    const lean=list.reduce((a,[d,y])=>a+(d-md)*(y-my),0)/list.reduce((a,[d])=>a+(d-md)**2,0)
    return [my-lean*md,lean]
  })
  const missing=levels.flatMap((q,i)=>q?[]:[i])
  const filled=k=>levels.map((q,i)=>{
    if(q)return q[k]
    let a=1,b=1
    while(!levels[mod(i-a,n)])a++
    while(!levels[mod(i+b,n)])b++
    return (levels[mod(i-a,n)][k]*b+levels[mod(i+b,n)][k]*a)/(a+b)
  })
  const rise=smoothed(filled(0),1.6),lean=smoothed(filled(1),2)
  const wall=(x,z,y)=>(course.near(x,z)||[]).some(o=>{
    const dx=x-o.x,dz=z-o.z
    return o.y<y+1.4&&o.y+o.h>y+.1&&Math.abs(dx*o.co+dz*o.si)<o.a+.25&&Math.abs(dz*o.co-dx*o.si)<o.b+.25
  })
  // A hairpin through a junction may use all of the open tarmac.
  const tight=rows.map((_,i)=>Array.from({length:25},(_,k)=>Math.abs(rows[mod(i+k-12,n)].curvature)).some(c=>c>1/11))
  const reach=side=>rows.map((p,i)=>{
    let d=.6
    for(;d<(tight[i]?10:6.3);d+=.1){
      const y=height(p,side*d)
      if(y===null||Math.abs(y-rise[i]-lean[i]*side*d)>.06||wall(...place(p,side*d),p.y+rise[i]))break
    }
    return d-.1
  })
  // Tarmac that goes on past the edge of the lap: a side road to close off.
  const open=(i,d)=>{
    const p=rows[i],side=Math.sign(d)
    return [.4,1.2,2.2,3.4].every(m=>{const [x,z]=place(p,d+side*m);return traffic(x,z)&&Math.abs(ground(x,z)-p.y-rise[i]-lean[i]*d)<.8})
  }
  return {track,rise,lean,left:reach(-1),right:reach(1),missing,open}
}
// Runs of open edge, as [from, to, side]. Where another part of the lap
// carries on beyond it, nothing is closed.
function closures(track,open){
  const rows=track.points.slice(0,-1),n=rows.length,list=[]
  const lap=(i,x,z)=>rows.some((q,j)=>{
    const far=Math.abs(i-j),dx=x-q.x,dz=z-q.z
    if(Math.min(far,n-far)<25||Math.abs(dx)>9||Math.abs(dz)>9||Math.abs(q.y-rows[i].y)>2.5)return false
    const along=dx*Math.sin(q.heading)-dz*Math.cos(q.heading),d=dx*Math.cos(q.heading)+dz*Math.sin(q.heading)
    return Math.abs(along)<1.5&&d>-q.left-1.6&&d<q.right+1.6
  })
  for(const side of [-1,1]){
    let run=null
    for(let i=0;i<=n+3;i++){
      const p=rows[i%n],d=side<0?-p.left:p.right
      // The inside of a hairpin stays clear.
      const free=i<n&&p.curvature*side<1/14&&open(i,d)&&!lap(i,p.x+Math.cos(p.heading)*(d+side*.6),p.z+Math.sin(p.heading)*(d+side*.6))
      if(free){if(run&&i-run[1]<=3)run[1]=i;else{if(run)list.push(run);run=[i,i,side]}}
    }
    if(run)list.push(run)
  }
  return list.filter(([a,b])=>b-a>=4)
}
const spans=list=>{const out=[];for(const i of list){if(out.length&&i-out.at(-1)[1]<4)out.at(-1)[1]=i;else out.push([i,i])}return out.map(a=>a.join('-')).join(' ')}
const q=(list,...at)=>{const l=[...list].sort((a,b)=>a-b);return at.map(f=>l[Math.floor(f*(l.length-1))].toFixed(2)).join(' ')}
function fit(id,line){
  let points=resample(line,2.5)
  for(let pass=0;pass<5;pass++){
    const {track,left,right,rise}=survey(pack(id,points))
    // Move into the middle of the road, but no further than half a lane at a time.
    const move=smoothed(median(left.map((l,i)=>Math.max(-1.6,Math.min(1.6,(Math.min(5,right[i])-Math.min(5,l))/2))),5),5)
    // Where the circuit doubles back at a junction, swing out into the open road.
    const swing=smoothed(track.points.slice(0,-1).map((p,i)=>{
      const c=p.curvature,room=(c>0?left:right)[i]
      return Math.abs(c)>1/9&&room>4?-Math.sign(c)*Math.min(2,(9-1/Math.abs(c))):0
    }),5).map((v,i)=>v+move[i])
    points=resample(track.points.slice(0,-1).map((p,i)=>[p.x+Math.cos(p.heading)*swing[i],p.z+Math.sin(p.heading)*swing[i],p.y+track.datum+rise[i]]),2)
  }
  const {rise,lean,left,right,missing,open}=survey(pack(id,points))
  // The seam between two pieces of road is not an edge: carry on across it.
  const seams=new Set(missing.flatMap(i=>[-3,-2,-1,0,1,2,3].map(k=>mod(i+k,rise.length))))
  // Where the circuit passes over itself, the ground under the wheels belongs
  // to whichever level is nearest. Neither road is any narrower for it.
  const here=survey.last.points,n=rise.length
  for(let i=0;i<n;i++)for(let j=i+60;j<Math.min(n,i+n-60);j++){
    const a=here[i],b=here[j]
    if(Math.abs(a.x-b.x)<13&&Math.abs(a.z-b.z)<13&&Math.hypot(a.x-b.x,a.z-b.z)<13&&Math.abs(a.y-b.y)>2.5)seams.add(i).add(j)
  }
  rise.forEach((_,i)=>{if(Math.min(left[i],right[i])<1.2)seams.add(i)})
  const across=list=>list.map((v,i)=>{
    let a=i,b=i
    while(seams.has(a))a=mod(a-1,list.length)
    while(seams.has(b))b=mod(b+1,list.length)
    return a===i?v:Math.min(list[a],list[b])
  })
  const calm=raw=>{const list=across(raw);return list.map((_,i)=>Math.min(...[-1,0,1].map(k=>list[mod(i+k,list.length)])))}
  const inner=(v,c)=>c>1/12?Math.min(v,.75/c):v
  const l=calm(left).map((v,i)=>inner(v,-here[i].curvature)),r=calm(right).map((v,i)=>inner(v,here[i].curvature)),route=pack(id,points,l.map((v,i)=>({left:v,right:r[i],lean:lean[i],rise:rise[i]})))
  const measured=circuitTrack(route,0)
  route.closed=closures(measured,open)
  console.log(id,'open edges',route.closed.map(c=>c.join(',')).join(' '))
  const track=circuitTrack(route,0),tight=track.points.reduce((a,p)=>Math.abs(p.curvature)>Math.abs(a.curvature)?p:a)
  console.log(id,route.length,'m, width',route.width,'left',q(l,0,.02,.5,1),'right',q(r,0,.02,.5,1),'rise',q(rise,0,.5,1),'lean',q(lean,0,.5,1),
    'tightest',(1/Math.abs(tight.curvature)).toFixed(1),'m at',tight.s,'no road',spans(missing),'narrow',spans(l.flatMap((v,i)=>v+r[i]<4.2?[i]:[])))
  return route
}
// Swaps the bend between two points of a finished circuit for two straights
// and an arc. Only that piece is measured again; the rest keeps its numbers.
function tighten(old,from,to,radius){
  const rows=circuitTrack(old,0).points.slice(0,-1),a=rows[from],b=rows[to],turn=Math.sign(wrap(b.heading-a.heading)||1)
  const side=p=>[Math.cos(p.heading)*turn,Math.sin(p.heading)*turn],ahead=p=>[Math.sin(p.heading),-Math.cos(p.heading)]
  // The centre lies one radius inside both arms.
  const [n1,n2,d1,d2]=[side(a),side(b),ahead(a),ahead(b)],p1=[a.x+n1[0]*radius,a.z+n1[1]*radius],p2=[b.x+n2[0]*radius,b.z+n2[1]*radius]
  const t=((p2[0]-p1[0])*d2[1]-(p2[1]-p1[1])*d2[0])/(d1[0]*d2[1]-d1[1]*d2[0]),c=[p1[0]+d1[0]*t,p1[1]+d1[1]*t]
  const back=(p2[0]-c[0])*d2[0]+(p2[1]-c[1])*d2[1]
  if(t<0||back<0)throw Error(old.id+': the arc does not fit, '+t.toFixed(1)+' '+back.toFixed(1))
  const sweep=Math.abs(rows.slice(from+1,to+1).reduce((sum,p,i)=>sum+wrap(p.heading-rows[from+i].heading),0)),bend=[]
  for(let q=0;q<t;q+=.5)bend.push([a.x+d1[0]*q,a.z+d1[1]*q])
  for(let k=0,m=Math.ceil(sweep*radius/.25);k<=m;k++){
    const g=k/m*sweep*turn,co=Math.cos(g),si=Math.sin(g),x=-n1[0]*radius,z=-n1[1]*radius
    bend.push([c[0]+x*co-z*si,c[1]+x*si+z*co])
  }
  for(let q=back;q>0;q-=.5)bend.push([b.x-d2[0]*q,b.z-d2[1]*q])
  const run=[0];bend.forEach((p,i)=>{if(i)run.push(run[i-1]+Math.hypot(p[0]-bend[i-1][0],p[1]-bend[i-1][1]))})
  const m=Math.round(run.at(-1)),fresh=[]
  for(let i=0,j=0;i<m;i++){
    const q=i*run.at(-1)/m;while(run[j+1]<q)j++
    const f=(q-run[j])/(run[j+1]-run[j]),height=a.y+(b.y-a.y)*i/m
    fresh.push([bend[j][0]+(bend[j+1][0]-bend[j][0])*f,bend[j][1]+(bend[j+1][1]-bend[j][1])*f,height+old.altitude])
  }
  const keep=p=>[p.x,p.z,p.y+old.altitude]
  let points=[...rows.slice(0,from).map(keep),...fresh,...rows.slice(to).map(keep)]
  const less=to-from-m,edge=4,first=from-edge,last=from+m+edge,inside=i=>i>=first&&i<=last
  // Round off the corners where the pieces meet.
  const soft=[0,1].map(k=>smoothed(points.map(p=>p[k]),1.2))
  points=points.map((p,i)=>inside(i)?[soft[0][i],soft[1][i],p[2]]:p)
  let made
  for(let pass=0;pass<4;pass++){
    made=survey(pack(old.id,points))
    points=points.map((p,i)=>inside(i)?[p[0],p[1],p[2]+made.rise[i]]:p)
  }
  const {track,lean,left,right,open}=survey(pack(old.id,points)),here=track.points
  const inner=(v,c)=>c>1/12?Math.min(v,.75/c):v,calm=(list,i)=>Math.min(list[i-1],list[i],list[i+1])
  const route=pack(old.id,points,points.map((_,i)=>{
    if(!inside(i)){const p=rows[i<from?i:i+less];return {left:p.left,right:p.right,lean:p.bank,rise:0}}
    return {left:inner(calm(left,i),-here[i].curvature),right:inner(calm(right,i),here[i].curvature),lean:lean[i],rise:0}
  }))
  route.closed=[...old.closed.filter(([p,q])=>q<first||p>to+edge).map(([p,q,side])=>p>from?[p-less,q-less,side]:[p,q,side]),
    ...closures(circuitTrack(route,0),open).filter(([p,q])=>q>=first&&p<=last)].sort((a,b)=>a[2]-b[2]||a[0]-b[0])
  console.log(old.id,'from',old.length,'to',route.length,'m, centre',c.map(v=>v.toFixed(1)).join(' '),'closed',JSON.stringify(route.closed.filter(([p,q])=>q>=first&&p<=last)))
  for(let i=first;i<=last;i+=4)console.log(i,left[i].toFixed(1),right[i].toFixed(1),(1/here[i].curvature).toFixed(1),points[i][2].toFixed(2))
  return route
}
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
const write=routes=>writeFileSync(new URL('../../src/circunvalar/circuitRoutes.js',import.meta.url),
  '// Written by tools/circunvalar/circuitos.mjs, from the circuits of the Assetto Corsa track.\nexport const circuitRoutes=[\n'+routes.map(r=>JSON.stringify(r)).join(',\n')+'\n]\n')
if(again){
  const {circuitRoutes}=await import('../../src/circunvalar/circuitRoutes.js'),routes=[...circuitRoutes]
  for(const job of process.argv.slice(3)){
    const [id,...at]=job.split(','),i=routes.findIndex(r=>r.id===id)
    routes[i]=tighten(routes[i],...at.map(Number))
  }
  write(routes)
}else if(!isMainThread)parentPort.postMessage(fit(workerData.id,lines[workerData.id]))
else{
  const routes=await Promise.all(Object.keys(lines).map(id=>new Promise((done,fail)=>
    new Worker(new URL(import.meta.url),{workerData:{id,file:process.argv[2]},argv:[process.argv[2]]}).on('message',done).on('error',fail))))
  write(routes)
}
