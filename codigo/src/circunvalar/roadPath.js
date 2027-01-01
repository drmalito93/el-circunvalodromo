import {roads as ridge} from './roads.js'
import {roads as north} from './norte.js'
import {roads as calera} from './calera.js'
import {roads as septima} from './septima.js'
import {roads as yerbabuena} from './yerbabuena.js'
import {roads as tocancipa} from './tocancipa.js'
import {routes} from './route.js'
import {profiles} from './profiles.js'
import {levels} from './pista.js'
import {mends,turns} from './turns.js'

// A hill stage strings together pieces of real roads: [['CHO',14962,9095],
// ['VER',10831,4914]] leaves Colombia 86, turns off at Las Monas and climbs
// El Verjón. Each piece names a road, where the stage joins it and where it
// leaves, in metres along its axis. Driven backwards when the second is lower.
//
// S and N are the two carriageways of the avenue, southbound and northbound,
// in metres of norte-sur and sur-norte.
const roads={...ridge,...north,...calera,...septima,...yerbabuena,...tocancipa}
const avenue={S:'norte-sur',N:'sur-norte'}
const before=226
const decode=text=>Uint8Array.from(atob(text),c=>c.charCodeAt(0))
const wrap=a=>a-2*Math.PI*Math.round(a/(2*Math.PI))
export const fields=['x','y','z','heading','left','right','bank']

const unpacked=new Map()
// Columns of one sample per metre, with heights above the sea.
export function road(name){
  if(!unpacked.has(name)){
    const r=mend(name,avenue[name]?carriageway(name):hillRoad(name))
    if(tolls[name])gates.set(r,tolls[name])
    unpacked.set(name,r)
  }
  return unpacked.get(name)
}
// Where a road runs into another, its own measurements give way to the shape
// of the junction: height in mm and lean in 1/500, from the given station.
function mend(name,r){
  for(const [start,rises,leans] of mends[name]??[])rises.forEach((v,k)=>{
    const i=start+k-r.first
    r.y[i]+=v/1000
    r.bank[i]+=leans[k]/500
  })
  return r
}
function hillRoad(name){
  const {origin,step,count,data,surfaces}=roads[name],bytes=new Int8Array(decode(data).buffer)
  // Positions in 2 mm are second differences, the other columns first ones.
  const column=(k,scale)=>{
    const out=new Float64Array(count)
    for(let i=0,v=step[k]??0,a=origin[k];i<count;i++){
      const d=bytes[k*count+i]
      if(k>2)a+=d
      else if(i)a+=v+=d
      out[i]=a*scale
    }
    return out
  }
  const [x,y,z,wide,bank]=[.002,.002,.002,.05,.002].map((scale,k)=>column(k,scale))
  return {first:0,x,y,z,left:wide,right:wide,bank,heading:bearings(x,z),surfaces}
}
function carriageway(name){
  const id=avenue[name],{origin,path,altitude}=routes.find(r=>r.id===id)
  const data=new DataView(decode(path).buffer),built=new DataView(decode(profiles[id]).buffer)
  const count=data.byteLength/8+1,at=[...origin],columns=at.map(v=>new Float64Array(count).fill(v))
  for(let i=1;i<count;i++)for(let k=0;k<4;k++)columns[k][i]=at[k]+=data.getInt16(8*(i-1)+2*k,true)
  const [x,z,y,heading]=columns,row=read=>Float64Array.from({length:count},(_,i)=>read(5*i))
  const base=altitude+(levels[id]??0),rise=row(i=>built.getInt16(i+3,true)*.001)
  return {first:-before,x:x.map(v=>v/100),z:z.map(v=>v/100),y:y.map((v,i)=>base+v/1000+rise[i]),
    heading:heading.map(v=>v/1e5),left:row(i=>built.getUint8(i)*.05),right:row(i=>built.getUint8(i+1)*.05),
    bank:row(i=>built.getInt8(i+2)*.002),surfaces:[[-before,'asphalt']]}
}
// 0 points towards -z and grows clockwise.
function bearings(x,z){
  const n=x.length,out=new Float64Array(n)
  for(let i=0;i<n;i++){
    const a=Math.max(0,i-1),b=Math.min(n-1,i+1),h=Math.atan2(x[b]-x[a],z[a]-z[b])
    out[i]=i?out[i-1]+wrap(h-out[i-1]):h
  }
  return out
}

// The toll at Patios has an island on the axis. The line moves into the lane
// on the right, whichever way it is driven, and back over 75 m.
const tolls={CAL:5871},gates=new Map(),lane=2.12
function passGate(p,along,way){
  const d=Math.abs(along)
  if(d>=75)return p
  const u=Math.min(1,(75-d)/55),off=lane*u*u*(3-2*u),drift=u<1?-Math.sign(along)*way*lane*6*u*(1-u)/55:0
  p.x+=Math.cos(p.heading)*off;p.z+=Math.sin(p.heading)*off;p.y+=p.bank*off
  p.left+=off;p.right-=off
  if(d<22)p.left=p.right=1.7
  p.heading+=Math.atan(drift)
  return p
}
// One sample of a road as seen when driving it in the given direction.
function spot(r,s,way){
  const n=r.x.length,at=Math.max(0,Math.min(n-1,s-r.first)),i=Math.min(n-2,Math.floor(at)),t=at-i,p={}
  for(const k of fields)p[k]=r[k][i]+(r[k][i+1]-r[k][i])*t
  if(way<0)Object.assign(p,{heading:p.heading+Math.PI,left:p.right,right:p.left,bank:-p.bank})
  p.slope=way*(r.y[i+1]-r.y[i])
  return gates.has(r)?passGate(p,s-gates.get(r),way):p
}
const kindAt=(r,s)=>r.surfaces.findLast(([from])=>from<=s)?.[1]??r.surfaces[0][1]

// The line through a junction, as a cubic between the two axes. Both are left
// early enough for a turn of about this radius.
const tight=11,shortest=7,longest=26
function corner(a,b,s,t,first){
  let best
  for(let more=0;more<=16;more+=2){
    const c=cut(a,b,s,t,first,more)
    if(!best||c.sharpest<best.sharpest-.004)best=c
    if(best.sharpest<1/9)break
  }
  return best
}
function cut(a,b,s,t,first,more){
  const A=spot(a.road,s,a.way),B=spot(b.road,t,b.way),turn=wrap(B.heading-A.heading)
  const angle=Math.min(Math.abs(turn),2.8)
  const gap=Math.hypot(A.x-B.x,A.z-B.z)
  const back=Math.max(shortest,gap,Math.min(longest,tight*Math.tan(angle/2)))+more
  // A whole number of metres after the first piece begins.
  const from=first+Math.round(s-a.way*back-first)
  const curve=lead=>{
    const start=spot(a.road,from,a.way),end=spot(b.road,t+b.way*(back+lead),b.way)
    end.heading=start.heading+wrap(end.heading-start.heading)
    const swing=Math.max(.05,Math.abs(end.heading-start.heading)),chord=Math.hypot(end.x-start.x,end.z-start.z)
    const reach=Math.min(.9*chord,4/3*Math.tan(swing/4)*chord/(2*Math.sin(Math.min(1.5,swing/2))))
    const px=[start.x,start.x+Math.sin(start.heading)*reach,end.x-Math.sin(end.heading)*reach,end.x]
    const pz=[start.z,start.z-Math.cos(start.heading)*reach,end.z+Math.cos(end.heading)*reach,end.z]
    const bez=(p,u)=>(1-u)**3*p[0]+3*u*(1-u)**2*p[1]+3*u*u*(1-u)*p[2]+u**3*p[3],line=[]
    let run=0
    for(let i=0;i<=400;i++){
      const x=bez(px,i/400),z=bez(pz,i/400)
      if(i)run+=Math.hypot(x-line[i-1].x,z-line[i-1].z)
      line.push({x,z,run})
    }
    return {start,end,line,run,lead}
  }
  // Join the second road where the turn measures a whole number of metres.
  let lo=0,hi=2.5
  const goal=Math.ceil(curve(lo).run+.02)
  for(let i=0;i<40;i++){
    const mid=(lo+hi)/2
    if(curve(mid).run<goal)lo=mid
    else hi=mid
  }
  const {start,end,line,run,lead}=curve(lo),points=[],key=a.name+':'+Math.round(s)+(a.way>0?'+':'-')+b.name+':'+Math.round(t)+(b.way>0?'+':'-')
  const measured=turns[key]
  for(let i=1,j=0;i<goal;i++){
    while(line[j+1].run<i*run/goal)j++
    const p=line[j],q=line[j+1],f=(i*run/goal-p.run)/(q.run-p.run),u=i/goal,h=u*u*(3-2*u)
    points.push({x:p.x+(q.x-p.x)*f,z:p.z+(q.z-p.z)*f,heading:Math.atan2(q.x-p.x,p.z-q.z),
      y:start.y*(1-h)+end.y*h+run*(u*(1-u)**2*start.slope-u*u*(1-u)*end.slope),
      left:start.left+(end.left-start.left)*u,right:start.right+(end.right-start.right)*u,bank:start.bank+(end.bank-start.bank)*h,
      ...measured&&{y:measured[i-1][0],left:measured[i-1][1],right:measured[i-1][2],bank:measured[i-1][3]}})
  }
  let sharpest=0
  for(let i=2;i<points.length;i++)sharpest=Math.max(sharpest,Math.abs(wrap(points[i].heading-points[i-2].heading))/2)
  return {key,points,sharpest,leave:from,join:t+b.way*(back+lead)}
}

// Samples a metre apart from the first piece's start to the last one's end.
export function stringRoads(path){
  const pieces=path.map(([name,from,to])=>({name,road:road(name),from,to,way:to<from?-1:1}))
  const rows=[],surfaces=[],joints=[],marks=[]
  let from=pieces[0].from
  pieces.forEach((a,i)=>{
    const b=pieces[i+1],turn=b&&corner(a,b,a.to,b.from,from),end=turn?turn.leave:a.to
    marks.push([rows.length,a.name,from,a.way])
    const count=Math.floor((end-from)*a.way+1e-6)
    if(count<0)throw Error('Piece too short: '+a.name)
    for(let k=0;k<=count;k++){
      const s=from+k*a.way,kind=kindAt(a.road,s)
      if(kind!==surfaces.at(-1)?.[1])surfaces.push([rows.length,kind])
      rows.push(spot(a.road,s,a.way))
    }
    if(turn){
      joints.push([rows.length,turn.points.length,turn.key])
      rows.push(...turn.points)
      from=turn.join
    }
  })
  for(let i=1;i<rows.length;i++)rows[i].heading=rows[i-1].heading+wrap(rows[i].heading-rows[i-1].heading)
  return {rows,surfaces,joints,marks}
}
// How far a road runs.
export const reach=name=>{
  const r=road(name)
  return [r.first,r.first+r.x.length-1]
}
