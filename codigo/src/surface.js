import {noise} from './noise.js'
import {clamp} from './stages.js'

export const smooth=(a,b,v)=>{
  const t=clamp((v-a)/(b-a),0,1)
  return t*t*(3-2*t)
}

// The open side of the snow gallery stays damp. Water carried in by tyres
// dries out over a few metres. Match the same gradient in the road shader.
export function coverAt(track,s){
  const span=track.gallery
  return span?smooth(-1.6,4.6,Math.min(s-span[0],span[1]-s)):0
}
export function roadWetness(track,s,d,wet){
  const dry=track.id==='bicaz'?.943:.81-.52*smooth(1.8,5.2,-d)
  return wet*(1-coverAt(track,s)*dry)
}

// The low parts of the carriageway gather water. The compacted line crosses
// the road gradually between corners. Use world distances in metres for both
// the tyre and the mesh, including the coarse rut shape on gravel.
export function bedSample(s,d,half,gravel,out={}){
  const edge=smooth(half-.5,half,Math.abs(d))
  const heavy=noise(s*.039,12.7)
  const transverse=noise(s*.021,19.3)
  const waviness=noise(s*.184+d*.015,23.1)
  const shift=1.32*(transverse-.5)+.46*(heavy-.5)+.073*(waviness-.5)
  const path=gravel?Math.abs(d-shift):Math.abs(Math.abs(d+shift*.2)-half*.5)
  const trace=path-.742+.04*(waviness-.5)
  const groove=1-smooth(.014,gravel?.52:.37,Math.abs(path-.742)+.091*(waviness-.5))
  const rut=groove*(.19+.81*smooth(.17,.8,heavy))
  const coarse=noise(d*1.12,s*.71)-.5
  const hummock=noise(d*.35,s*.25)-.5
  const hollow=noise(d*.63+3,s*.275+19)
  const pool=noise(d*.53,s*.088)-.5
  const trough=.431+.39*pool-.27*hummock+.22*(hollow-.5)+.167*rut-.13*coarse+.063*edge
  out.rut=rut
  out.trace=trace
  out.level=trough
  out.height=.02*(1-(d/half)**2)+coarse*(gravel?.028:.006)+
    hummock*(gravel?.034:.011)-(gravel?.024:.003)*rut-edge*.016
  if(gravel){
    // Graded wheel paths keep a narrow, compacted tread and a loose ridge
    // on either edge. The trough gets deeper after heavier traffic.
    const lip=smooth(.087,.19,Math.abs(trace))*(1-smooth(.22,.37,Math.abs(trace)))
    out.height+=lip*(.003+.011*rut)
  }
  return out
}
// Steel expansion joints at the two ends of the bridge. The 130 mm central
// strip projects just above the gravel, with a damp seam on either side.
export function jointHeight(track,s){
  if(!track.bridge)return 0
  const [a,b]=track.bridge
  const d=Math.min(Math.abs(s-a),Math.abs(s-b))
  return .014*(1-smooth(.05,.106,d))-.008*(1-smooth(.032,.077,Math.abs(d-.151)))
}

export function roadHeight(d,s,half,gravel){
  return bedSample(s,d,half,gravel,spare).height
}
const spare={}

// Half the carriageway on the side of an offset. The avenue in Bogotá narrows
// and widens, and slopes gently off both sides of its axis.
export const roadHalf=(track,s,d)=>track.edge?track.edge(s,d):track.width*.5
export const crown=d=>-.02*Math.abs(d)

// The hill stages change surface along the way. `surfaces` lists where each one
// starts: [[0,'asphalt'],[420,'gravel'],...]. Other roads have a single one.
// Sealed concrete grips slightly less than asphalt. Bedrock with loose stones
// lies between concrete and dirt. A braked tyre digs into loose material and
// pushes a wedge of it ahead: `bite` is what that adds to its hold lengthways.
const grounds={asphalt:{loose:0,bond:1,bite:0},cement:{loose:0,bond:.97,bite:0},rock:{loose:.6,bond:1,bite:.2},gravel:{loose:1,bond:1,bite:.4}}
const seam=2
export function surfaceAt(track,s){
  const list=track.surfaces
  if(!list?.length)return track.surface
  let i=0
  while(i<list.length-1&&s>=list[i+1][0])i++
  return list[i][1]
}
// The change from one to the next is a few metres of spread stones.
export function groundAt(track,s,out={}){
  const list=track.surfaces
  if(!list?.length){
    const single=grounds[track.surface]
    out.loose=single.loose;out.bond=single.bond;out.bite=0
    return out
  }
  let i=0
  while(i<list.length-1&&s>=list[i+1][0])i++
  const here=grounds[list[i][1]]
  let other=here,f=0
  if(i<list.length-1&&list[i+1][0]-s<seam){other=grounds[list[i+1][1]];f=.5-(list[i+1][0]-s)/seam*.5}
  else if(i&&s-list[i][0]<seam){other=grounds[list[i-1][1]];f=.5-(s-list[i][0])/seam*.5}
  out.loose=here.loose+(other.loose-here.loose)*f
  out.bond=here.bond+(other.bond-here.bond)*f
  out.bite=here.bite+(other.bite-here.bite)*f
  return out
}
// The name of a whole stage's surface in the menus.
export function surfaceName(track){
  const list=track.surfaces
  if(!list?.length)return track.surface
  const loose=list.map(([,kind])=>grounds[kind].loose>0)
  return loose.every(Boolean)?'gravel':loose.some(Boolean)?'mixed':'asphalt'
}

export function roadWater(level,wetness){
  return smooth(.577,.629,level+.42*(wetness-1))*wetness
}

// Depth and rough lip of a single pothole before standing water fills it.
export function hollowDepth(h,d,s,gravel,out={}){
  const u=(d-h.d)/h.a,v=(s-h.s)/h.b
  const lobe=noise(d*5.8,s*4.6)-.5
  const grit=noise(d*24,s*21)-.5
  const r=Math.hypot(u,v)*(1+.29*lobe+.18*grit)
  const bowl=1-smooth(gravel?.32:.61,1.01,r)
  const rim=smooth(.56,.85,r)*(1-smooth(.97,1.43,r))
  const drop=bowl>0?bowl*h.depth*(1-.38*r*r+grit*.12*r):0
  out.lip=rim*(1-bowl)*(.003+.007*grit+.003*lobe)
  out.depth=drop
  out.bowl=bowl
  out.rim=rim
  return out
}

// Water drains over the low side of a banked road. A deep depression can
// retain a level pool while an identical one on a steep grade stays empty.
export function damageSites(track,wet){
  const forest=track.surface==='gravel'
  const height=(d,s)=>{
    const p=track.sample(s);
    return p.y+d*p.bank+roadHeight(d,s,track.width*.5,forest);
  };
  return (track.potholes||[]).map(h=>{
    let level=-Infinity;
    if(wet&&track.points&&coverAt(track,h.s)<.75){
      level=height(h.d,h.s)-h.depth*(.34+.31*noise(h.s,3));
      for(let j=0;j<20;j++){
        const a=j*Math.PI/10;
        const sill=height(h.d+h.a*Math.sin(a),h.s+h.b*Math.cos(a));
        level=Math.min(level,sill-.009);
      }
    }
    return {...h,level};
  });
}
