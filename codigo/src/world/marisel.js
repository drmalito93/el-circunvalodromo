import {clamp,point,mix,smooth,noise} from './core.js'

// Landmarks are tied to the road by chainage, setback, building profile,
// rotation off the road and distance along the verge to the gate. A missing
// gate denotes an outbuilding, reached from a neighbouring courtyard.
// The parish, two farm clearings and upper hamlets have distinct footprints.
const lots=[
  [61,-24,'gallery',-13,5], [77,-32,'loft',-66],
  [89,17,'dairy',17,-6], [84,34,'stable',-61],
  [127,26,'lime',-21,6], [111,37,'loft',12],
  [121,-19,'timber',18,-3],
  [176,-25,'church',16,0], [205,-42,'loft',-8],
  [188,19,'glazed',-11,-7], [210,22,'barn',12],
  [246,31,'gallery',29,-7], [251,17,'loft',-60],
  [258,-18,'lime',-7,-3], [276,-25,'barn',31],
  [318,-30,'stable',-13,2], [333,-44,'timber',-42],
  [358,63,'loft',-10],
  [548,-29,'barn',15,-9], [593,65,'loft',-12],
  [625,22,'timber',-16,-1], [648,29,'stable',22],
  [668,-18,'glazed',13,8], [692,-33,'barn',-52],
  [724,25,'dairy',28,8], [740,44,'gallery',-30],
  [775,-18,'lime',-17,-5], [791,-29,'loft',20],
  [860,48,'barn',-29], [993,-59,'loft',12],
  [1094,19,'stable',-22,-5], [1127,32,'timber',1,5],
  [1166,-27,'gallery',-8,3], [1186,-18,'loft',27],
  [1226,-19,'dairy',9,-5], [1248,-28,'stable',69],
  [1342,53,'loft',18], [1534,62,'barn',-7],
  [1592,26,'timber',23,6], [1616,24,'loft',41],
  [1672,-19,'gallery',-8,-4], [1690,-30,'barn',-58],
  [1711,22,'stable',-7,-7], [1723,36,'lime',-30],
  [1775,17,'glazed',9,1], [1793,24,'loft',64],
  [1819,-27,'timber',31,-2], [1806,-38,'barn',9],
  [1855,-20,'lime',-7,1],
  [1897,27,'dairy',19,7], [1915,40,'stable',-38],
  [1936,-28,'barn',-10,3], [1945,-44,'gallery',24],
  [2007,61,'loft',-26], [2100,-31,'timber',-28,8],
  [2168,56,'stable',-11],
  [2238,23,'glazed',22,4], [2240,38,'barn',-30],
  [2281,-17,'dairy',-8,-3], [2296,-33,'loft',11],
  [2316,26,'timber',-23,-9], [2334,19,'barn',47],
  [2373,18,'lime',9,3], [2362,37,'stable',-67],
  [2406,-19,'gallery',18,3], [2428,-27,'loft',-30],
  [2468,28,'barn',-3,0], [2483,41,'glazed',-53],
  [2590,-48,'loft',-8]
]

// Half width along the facade, half depth, eaves, ridge rise, inset of hip.
const sizes={
  gallery:[5.58,3.04,3.34,4.27,1.8],
  glazed:[5.12,3.59,3.67,3.57,2.1],
  timber:[4.35,2.95,3.09,4.21,.86],
  lime:[4.94,3.56,3.7,3.43,2.85],
  dairy:[4.16,3.32,3.28,3.23,.33],
  stable:[7.42,3.49,3.15,4.49,2.55],
  barn:[4.9,3.27,3.39,4.52,.62],
  loft:[3.15,2.21,2.52,3.42,.24],
  church:[4.45,8.48,5.85,5.42,2.25]
}
const key=(x,z)=>Math.floor(x/24)*16384+Math.floor(z/24)
const none=[]
export function atGate(track,p){
  return {point:p.entry,heading:track.sample(p.gs).heading+p.side*Math.PI*.5}
}
function segment(a,b){
  const u=b.x-a.x,v=b.z-a.z,span=Math.hypot(u,v)
  return {x:a.x,z:a.z,u:u/span,v:v/span,span}
}
function patch(p,x,z){
  const dx=x-p.x,dz=z-p.z
  const side=Math.abs(dx*p.cos+dz*p.sin)-p.a
  const front=-dx*p.sin+dz*p.cos
  const end=Math.abs(front)-p.b
  const distance=Math.max(side,end)
  return {distance,side,front}
}
function lane(p,x,z){
  let best=Infinity,side=4
  for(const a of p.traces){
    const u=x-a.x,v=z-a.z
    const cross=u*a.v-v*a.u
    const along=u*a.u+v*a.v
    const end=Math.max(0,-along,along-a.span)
    const d2=cross*cross+end*end
    if(d2>=best)continue
    best=d2;side=cross
  }
  return {d:Math.sqrt(best),side}
}

export function homesteads(track,ground){
  const index=new Map()
  const edge=track.width/2
  const sites=lots.map(([s,d,kind,angle,gate],i)=>{
    const road=track.sample(s),side=Math.sign(d)
    const q=point(road,d)
    const heading=road.heading+side*Math.PI/2+angle*Math.PI/180
    const cos=Math.cos(heading),sin=Math.sin(heading)
    const barn=kind==='barn'||kind==='stable'||kind==='loft'
    const seed=noise(i*13.47,6.53)
    const variance=kind==='church'?0:seed-.5
    const [a,b,h,rise,hip]=sizes[kind].map((n,j)=>n+variance*[.91,.54,.34,.68,0][j])
    const level=ground(q.x,q.z)
    const present=gate!==undefined
    const gs=s+(gate||0)
    const t=track.sample(gs)
    const setback=kind==='church'?4.12:2.79+.41*seed
    const entry=point(t,side*(edge+setback))
    const start=point(t,side*(edge-.17))
    const door={x:q.x-sin*(b+(barn?.29:1.04)),z:q.z+cos*(b+(barn?.29:1.04))}
    const traces=present?[segment(start,entry),segment(entry,door)]:[]
    const p={x:q.x,z:q.z,y:level,s,d,angle,heading,side,cos,sin,kind,barn,
      a,b,h,rise,hip,seed,entry,start,door,gs,setback,traces,present}
    const margin=Math.hypot(a,b)+9
    const pivot=present?start:q
    for(let i=Math.min(q.x,pivot.x)-margin;i<Math.max(q.x,pivot.x)+margin+24;i+=24){
      for(let j=Math.min(q.z,pivot.z)-margin;j<Math.max(q.z,pivot.z)+margin+24;j+=24){
        const k=key(i,j)
        if(!index.has(k))index.set(k,[])
        index.get(k).push(p)
      }
    }
    return p
  })
  const at=(x,z)=>index.get(key(x,z))||none
  for(const p of sites){
    if(!p.present||p.barn||p.kind==='church'||p.seed<.56&&p.s!==625)continue
    // Keep the windlass out of both wheel tracks. On a skewed drive,
    // choose the side which opens onto the larger yard.
    const ang=atGate(track,p).heading
    for(const dir of p.seed>.67?[1,-1]:[-1,1]){
      const gap=4.78+.83*p.seed,setback=3.24+.92*p.seed
      const well={
        x:p.entry.x+dir*gap*Math.cos(ang)+setback*Math.sin(ang),
        z:p.entry.z+dir*gap*Math.sin(ang)-setback*Math.cos(ang),
        heading:ang+p.angle*.006
      }
      if(clear(well.x,well.z,1.34))continue
      p.well=well
      break
    }
  }
  function height(x,z,h,road){
    const room=smooth(1.59,4.86,road.d-edge)
    if(!room)return h
    // Blend the strips of earth between neighbouring pads, never the
    // foundations themselves. No dependence on which building came last.
    let target=0,total=0,strength=0
    for(const p of at(x,z)){
      const {distance}=patch(p,x,z)
      if(distance<=.57)return mix(h,p.y,room)
      if(distance>=6.9)continue
      const fade=1-smooth(1.78,6.9,distance)
      const weight=fade/(distance-.57)**2
      target+=p.y*weight
      total+=weight
      strength=Math.max(strength,fade)
    }
    return total?mix(h,target/total,room*strength):h
  }
  function clear(x,z,extra=0){
    for(const p of at(x,z)){
      if(p.well&&(x-p.well.x)**2+(z-p.well.z)**2<(1.14+extra)**2)return true
      if(patch(p,x,z).distance<1.6+extra)return true
      if(p.present&&lane(p,x,z).d<1.73+extra)return true
    }
    return false
  }
  function features(x,z){
    let cross=4,span=0,wear=0,shade=1
    for(const p of at(x,z)){
      const {side,front,distance}=patch(p,x,z)
      if(p.well){
        const d=Math.hypot(x-p.well.x,z-p.well.z)
        shade=Math.min(shade,.46+.54*smooth(.42,1.2,d))
        wear=Math.max(wear,.62*(1-smooth(.97,2.52,d)))
      }
      shade=Math.min(shade,.44+.56*smooth(-.32,1.73,distance))
      const outside=front-p.b
      const yard=Math.max(side,Math.abs(outside-1.42)-1.96)
      const abrasion=(1-smooth(.22,2.65,yard))*(p.barn?.91:.64)
      wear=Math.max(wear,abrasion)
      if(!p.present)continue
      const l=lane(p,x,z)
      const weight=1-smooth(1.29,3.22,l.d)
      if(weight<=span)continue
      cross=clamp(l.side,-3.9,3.9)
      span=weight
    }
    return [cross,span,wear,shade]
  }
  return {sites,clear,height,features,near:(x,z)=>index.has(key(x,z))}
}
