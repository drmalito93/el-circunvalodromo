import {riverCourse} from './bicaz.js'
import * as T from 'three'
import {clamp,point,noise,mix,smooth} from './core.js'

// The spur on the far side of the timing control drops into the next
// valley. Work in road axes so the entire tree line is rooted on that
// bank. Neither slope reaches the graded approach to the finish.
export function oppositeBank(track){
  const end=track.sample(track.length)
  const sin=Math.sin(end.heading),cos=Math.cos(end.heading)
  return (x,z,h)=>{
    const dx=x-end.x,dz=z-end.z
    const ahead=dx*sin-dz*cos
    if(ahead<108)return h
    const d=dx*cos+dz*sin
    const wave=11*noise(.061*d,.33)-5
    const knoll=25+7.6*noise(.035*d,.024*ahead)
    const rise=smooth(111,157,ahead+wave)*(1-smooth(184,238,ahead))
    const cover=1-smooth(85,300,Math.abs(d))
    const drop=smooth(185,417,ahead)
    return h+cover*(knoll*rise-drop*(61+14*noise(.011*d,.008*ahead)))
  }
}

// Road distance, offset from the gravel, level relative to the stage start.
// The crossing is oblique. Upstream the burn runs parallel to the forestry
// road, drops past the culverts and then turns into the ravine on the left.
const course=[
  [807,92,-8],[826,64,-12],[839,42,-16.46],[850,36,-17.64],
  [864,24,-19.74],[879,26,-21.04],[891,18,-22.94],[898,19,-23.25],
  [916,12.4,-24.83],[926,13.8,-25.15],[939,12,-25.89],[949,10.3,-26.12],
  [959,9.3,-26.22],[969,10.4,-26.59],[981,11.1,-26.94],[996,9.6,-27.17],
  [1009,12.8,-27.99],[1019,9.5,-28.25],[1025,6.85,-28.42],[1030,0,-28.68],
  [1035,-8.6,-28.91],[1045,-13.7,-29.3],[1060,-12.3,-29.94],[1075,-13.8,-30.83],
  [1089,-17.2,-31.32],[1102,-15.5,-31.85],[1129,-13.95,-32.62],[1144,-18.5,-33.16],
  [1166,-16.2,-34.64],[1181,-21,-35.31],[1197,-37,-36.64],[1206,-62,-38.1],
  [1190,-101,-41.32]
]
const key=(x,z)=>Math.floor(x/16)*32768+Math.floor(z/16)
const creeks=new WeakMap()
export function creekCourse(track){
  if(creeks.has(track))return creeks.get(track)
  const gorge=track.id==='bicaz'
  const path=gorge?riverCourse(track):course
  const curve=new T.CatmullRomCurve3(path.map(([s,d,y])=>{
    const p=point(track.sample(s),d)
    p.y=y
    return p
  }))
  const rows=[],tiles=new Map()
  const n=Math.ceil(curve.getLength()/.69)
  const points=curve.getSpacedPoints(n)
  let length=0
  for(let i=0;i<=n;i++){
    const p=points[i],prev=points[Math.max(0,i-1)],next=points[Math.min(n,i+1)]
    if(i)length+=prev.distanceTo(p)
    const a=next.x-prev.x,b=next.z-prev.z,inv=1/Math.hypot(a,b)
    const radius=gorge?3.1+1.62*noise(p.x*.056,p.z*.046)+.39*noise(p.x*.22,p.z*.29):1.61+.82*noise(p.x*.081,p.z*.1)+.56*noise(p.x*.22,p.z*.29)
    const row={x:p.x,y:p.y,z:p.z,radius,length,dx:-b*inv,dz:a*inv,steep:(prev.y-next.y)*inv}
    rows.push(row)
    if(i===n)continue
    for(let x=p.x-32;x<=p.x+32;x+=16)for(let z=p.z-32;z<=p.z+32;z+=16){
      const k=key(x,z)
      if(!tiles.has(k))tiles.set(k,[])
      tiles.get(k).push(i)
    }
  }
  function nearest(x,z){
    const choices=tiles.get(key(x,z))
    if(!choices)return
    let best=28*28,m=-1,t=0
    for(const i of choices){
      const a=rows[i],b=rows[i+1],dx=b.x-a.x,dz=b.z-a.z
      const u=clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz))
      const q=(x-a.x-u*dx)**2+(z-a.z-u*dz)**2
      if(q<best){best=q;m=i;t=u}
    }
    if(m<0)return
    const a=rows[m],b=rows[m+1]
    return {d:Math.sqrt(best),y:mix(a.y,b.y,t),radius:mix(a.radius,b.radius,t),length:a.length+t*(b.length-a.length),
      flowX:mix(a.dz,b.dz,t),flowZ:-mix(a.dx,b.dx,t),steep:mix(a.steep,b.steep,t)}
  }
  function channel(x,z,old,road){
    const p=nearest(x,z)
    if(!p||p.d>24)return old
    const end=smooth(0,21,Math.min(p.length,length-p.length))
    const rock=noise(x*.79,z*.83)-.5
    // Break the waterline where clinker and loose stones reach the bank.
    const shelf=p.d-p.radius+.53*rock+.5*(noise(x*.48,z*.39)-.5)
    // Alternate shallow riffles with deeper basins, keeping the bank and
    // the water level at the bridge unchanged. The car uses this same bed.
    const hollow=gorge?.59*smooth(0,2.77,-shelf)*smooth(.24,.79,noise(p.length*.023,15.2)):0
    const wet=p.y-.47-hollow+.16*rock+.5*smooth(-1.26,.24,shelf)
    const bank=wet+Math.max(0,shelf)*(.51+.19*rock+.36*noise(x*.22,z*.23))
    const y=mix(bank,old,smooth(.5,18,shelf))
    const bridge=smooth(-3.2,-.8,Math.min(road.s-track.bridge[0],track.bridge[1]-road.s))
    const free=road.d-track.width*.5
    const cut=Math.max(bridge,smooth(1.59,4.55,free))
    const bed=mix(old,y,end*cut)
    const limit=road.y-.095-.94*bridge
    return mix(Math.min(limit,bed),bed,smooth(1.65,4.58,free))
  }
  const [a,b]=track.bridge
  const centre=track.sample((a+b)*.5),angle=centre.heading
  function clear(x,z){
    if(!tiles.has(key(x,z)))return false
    const q=nearest(x,z)
    if(q&&q.d<q.radius+.34)return true
    const u=x-centre.x,v=z-centre.z
    return Math.abs(u*Math.sin(angle)-v*Math.cos(angle))<(b-a)/2+1.86&&
      Math.abs(u*Math.cos(angle)+v*Math.sin(angle))<track.width*.5+3.68
  }
  const creek={rows,nearest,channel,clear}
  creeks.set(track,creek)
  return creek
}

// Sum the audible length of the channel on each side of the listener.
// The same spline feeds graphics and sound. Flow is louder at rapids, and
// crosses the stereo image under the car rather than at a fixed cue time.
export function waterSound(v){
  const silent={left:0,right:0}
  if(!v.track?.bridge)return silent
  const gorge=v.track.id==='bicaz'
  if(gorge?v.s<960:v.s<685||v.s>1350)return silent
  const {rows}=creekCourse(v.track)
  const f=v.excursion,p=v.track.sample(v.s)
  const q=f?f.location:v.field?{...v.field,y:v.field.y+1.08}:point(p,v.offset||0,1.08)
  const heading=v.field?.heading??(p.heading+(v.yaw||0))
  const axis=f?new T.Vector3(1,0,0).applyQuaternion(f.rotation):null
  const dx=axis?.x??Math.cos(heading),dz=axis?.z??Math.sin(heading)
  let l=0,r=0
  for(let i=2;i<rows.length;i+=5){
    const a=rows[i]
    const x=a.x-q.x,z=a.z-q.z
    const dist=x*x+z*z+(a.y-q.y)**2
    if(dist>48**2)continue
    const h=(8+Math.min(11,a.steep*81))*(1-dist/(48**2))**2/(dist+14)
    const right=.5+.46*(x*dx+z*dz)/Math.sqrt(dist+1)
    l+=h*(1-right)
    r+=h*right
  }
  return {left:Math.sqrt(l)*.72,right:Math.sqrt(r)*.72}
}

// A cutting opens into a dell, then a short exposed traverse. Steep banks
// change sides where the road wraps round a spur.
const cuts=[
  [0,31,.08],[88,182,-.46],[224,358,.55],[380,464,.06],[515,635,.64],
  [695,762,-.14],[810,917,-.69],[919,993,-.29],[1038,1179,.58],
  [1200,1316,.92],[1347,1418,.46],[1452,1551,-.04],
  [1590,1658,.59],[1690,1785,-.63],[1805,1837,.04],
  [1855,1945,.65],[1954,2010,.26],[2030,2134,-.14],[2170,2224,-.75],
  [2281,2426,.09],[2457,2556,.39],[2590,2692,-.12],
  [2721,2798,-.52],[2837,2906,.31],[2927,2997,-.44],
  [3021,3118,-.04],[3150,3248,-.55],[3272,3343,.02]
]
export function cutting(s,lateral,offset){
  let grade=0
  for(const [a,b,g] of cuts){
    if(s<a-52)break
    if(s>b+52)continue
    grade+=g*smooth(-52,4,Math.min(s-a,b-s))
  }
  const up=Math.sign(lateral)*grade
  return up*Math.min(offset,12+Math.max(0,offset-12)*.36)*(up>0?1.26:.73)
}

// Level loading bays cut into the slope. The logs, cabins and vegetation
// all use the same local planes, including on the inside of a corner.
export function forestSites(track){
  const stacks=[[57,-1],[94,-1],[331,1],[342,1],[674,-1],[1096,1],[1126,1],
    [1534,-1],[1615,-1],[1625,-1],[1840,1],[2100,-1],[2114,-1],[2276,-1],
    [2501,1],[2614,-1],[2626,-1],[2788,1],[2961,1],[3072,1],[3085,1]]
  const cabins=[[117,-1],[949,-1],[1514,-1],[2090,1],[2653,-1],[3044,1]]
  const sites=[],cells=new Map()
  for(const kind of ['stack','cabin'])for(const [s,k] of kind==='stack'?stacks:cabins){
    const stack=kind==='stack',side=k*(stack?7.53:15.2)
    const p=track.sample(s),pos=point(p,side)
    const x=pos.x,z=pos.z,y=p.y+side*p.bank*.29+(stack?-.088:.29)
    const u=Math.cos(p.heading),v=Math.sin(p.heading)
    const width=stack?2.54:7.18,length=stack?3.96:7.85
    const site={s,x,z,y,u,v,side,width,length,kind,heading:p.heading}
    sites.push(site)
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
      const code=key(x+i*16,z+j*16)
      if(!cells.has(code))cells.set(code,[])
      cells.get(code).push(site)
    }
  }
  function border(site,x,z){
    const a=x-site.x,b=z-site.z
    const lat=Math.abs(a*site.u+b*site.v)-site.width
    const along=Math.abs(a*site.v-b*site.u)-site.length
    return Math.max(lat,along)
  }
  function clear(x,z,room=0){
    const group=cells.get(key(x,z))
    if(group)for(const site of group)if(border(site,x,z)<room)return true
    return false
  }
  function height(x,z,h,road){
    const group=cells.get(key(x,z))
    if(!group)return h
    const edge=road.d-track.width*.5
    if(edge<=1.17)return h
    let best=0,level=0
    for(const site of group){
      const b=border(site,x,z)
      const pad=smooth(1.17,2.1,edge)*(1-smooth(.11,4.52,b))
      if(pad>best){best=pad;level=site.y}
    }
    return mix(h,level,best)
  }
  return {sites,clear,height}
}
