import {liaison} from './liaison.js'
import {own} from './variant.js'
import {definitions,surveyed,order} from './circunvalar/stage.js'
import {zones} from './circunvalar/zones.js'
import {hillDefinitions,hillStage} from './circunvalar/hillStages.js'
const rad = Math.PI / 180
const fields = ['x','y','z','slope','bank','heading','curvature']
export const clamp = (x, lo, hi) => Math.min(hi,Math.max(lo,x))
export const mix = (a,b,t) => a+(b-a)*t

// Each bend is defined by a lead-in, an arc length and an absolute exit bearing.
// The initial and final fifths ease steering in and out. An optional fourth
// value moves the apex within the arc. Positive values tighten the exit.
const data = [
  {
    id:'balea', name:'Transfăgărășan', sign:'Bâlea', region:'Bâlea • Făgăraș Mountains', width:7.6, surface:'asphalt',
    bearing: -8, grade: .066, startAltitude: 1740, waves: [[2.3,96,0],[.65,33,3],[.17,14,1]],
    recordsId:'balea-r5', splits:[1146,2470], gallery:[337,427], falls:2272,
    // Above the waterfall the road briefly levels out across a hanging
    // valley. A fast right over the lip leads straight into the braking zone.
    descent:[2414,2694,.056],
    bends:[
      [92,96,24],[34,81,-22],[137,76,-4],[38,83,151,.21],
      [71,57,168],[35,80,-13],[45,60,-34],[21,54,-14],
      [12,61,-44],[40,96,7,-.36],[86,84,-14],[121,90,-62,.42],
      [66,79,98],[41,76,-65],[117,80,87],[45,65,21],
      [14,60,-51],[16,57,-21],[10,56,-61,-.39],
      [136,134,-34],[78,83,-89,.46],[24,94,-21,-.4],
      [14,68,-81],[39,86,-48,-.4]
    ]
  },
  {
    id:'santa', name:'Păltiniș', region:'Munții Cindrel • Sibiu County', width:5.82, surface:'gravel',
    bridge:[1021,1039], recordsId:'santa-r5', splits:[1132,2070],
    bearing:4, grade:-.018, startAltitude: 1215, waves:[[3.9,95,.65],[1.35,40,0],[.38,17,1],[.065,6,0]],
    // A quick approach to the timber stacks. Keep the creek valley and
    // bridge straight. The second descent breaks into two linked esses.
    bends:[
      [72,74,-26],[13,69,6],[129,71,38],[11,79,-40,.39],
      [18,56,-9],[95,83,21],[70,72,-31],[27,58,8],
      [54,59,-52],[65,90,60],[16,58,18],[13,68,-9,-.35],
      [151,106,-35],[49,62,-60],[58,96,47,.35],[8,54,10,-.32],
      [117,88,-12],[84,83,21],[21,71,-23],[10,61,14],
      [157,79,54],[17,88,-34,.44],[12,68,6,-.49],[180,74,-11]
    ]
  },
  {
    id:'apuseni', recordsId:'apuseni-r5', splits:[1242,2560], name:'Apuseni', sign:'Mărișel', region:'Mărișel • Cluj County', width:7.1, surface:'asphalt',
    bearing:-15, grade:.009, startAltitude: 1249, waves:[[6,163,.9],[1.7,51,-1],[.38,20,1]],
    // The upper farms hide the entry to a fast ridge road. Late on the
    // stage a downhill braking zone folds back to follow the contour.
    descent:[2590,3190,.056],
    bends:[
      [124,99,14],[73,81,-36],[31,89,13],[97,65,-9],
      [47,73,55,.34],[12,74,-26,-.33],[17,66,8],[13,104,52],
      [60,76,-36],[137,109,20,-.43],[23,74,-8],[122,69,-54],
      [13,84,21,.43],[31,83,-14],[17,83,44],[25,73,-32,-.32],
      [125,97,11],[14,55,-16],[9,73,24],[127,90,35],
      [147,112,9],[41,66,41],[15,108,-48,.51],[18,82,-10,-.51],
      [94,65,21],[13,59,-5]
    ]
  },
  {
    id:'bicaz', recordsId:'bicaz-r1', name:'Cheile Bicazului', sign:'Bicaz',
    region:'Hășmaș • Eastern Carpathians', width:6.62, surface:'asphalt',
    bearing:-7,grade:-.031,startAltitude:926,waves:[[.57,87,.67],[.17,42,0],[.052,12,.54]],
    gallery:[331,399], bridge:[1948,1969],
    // A portal cut into the spur above the three descending serpentines.
    // The river changes bank beneath the straight at the stone bridge.
    descent:[262,1075,.045],
    bends:[
      [91,71,-42],[46,83,27],[171,76,74],[31,93,-84],[83,86,80],
      [58,93,-67],[41,88,21],[70,56,-23],[21,75,53],[60,66,-16],
      [24,56,11],[37,48,-34],[53,72,48],[20,75,-12],[19,62,9],
      [69,57,-29],[10,56,16],[53,63,38],[25,61,-18],[11,47,5],
      [42,78,-57],[31,64,-6],[8,60,-34],[40,85,42],[19,64,-3],
      [38,54,23]
    ]
  },
  {
    id:'dobrogea', recordsId:'dobrogea-r1', name:'Dobrogea', sign:'Tulcea',
    region:'Tulcea • Raliul Deltei', width:6.08, surface:'gravel',
    bearing:9,grade:-.017,startAltitude:81,
    waves:[[8.4,297,.25],[2.25,69,.31],[.73,27,1.76],[.145,8.7,1.12]],
    // A warm-up along the plateau, then a late braking point at the
    // vineyard. The last two meadow straights cross the exposed ridge.
    bends:[
      [146,94,-27],[95,82,18],[45,78,59],[36,74,-8],[125,101,-35],
      [13,64,-5],[61,82,-34],[134,104,57],[58,65,21],[28,65,6],
      [44,68,31],[37,57,-6],[23,77,32],[114,72,-12],[98,90,-84],
      [75,103,7],[105,76,28],[119,87,-13],[45,63,19],[27,85,-24],
      [178,98,28],[31,58,8]
    ]
  }
]
// Fixed locations make a clean line repeatable in both time trial and rally.
// Each patch describes the same ellipse to the tyre and the road renderer.
function damage(def,length) {
  const sections={
    circunvalar:[[27,.72],[58,1.6],[211,-1.9],[402,2.2],[655,-1.2],[871,1.7],[1105,-2.1],[1322,1.3],[1467,-1.6],
      [1720,2.4],[1902,-1.4],[2119,1.8],[2335,-2.2],[2560,1.1],[2803,-1.7],[3015,2.1],[3290,-1.3],[3468,1.6]],
    bicaz:[[31,.725],[77,-.82],[140,2.1],[279,.87],[321,-1.7],[432,-1.3],[510,.83],[617,-2.36],
      [726,1.73],[878,.81],[993,1.3],[1156,-1.81],[1305,.64],[1392,-1.21],[1574,1.98],
      [1718,-.52],[1837,.61],[2015,-1.13],[2117,1.85],[2262,1.74],[2414,-2.63],
      [2487,-1.28],[2571,.52],[2729,1.17],[2864,-.86],[2952,1.07]],
    dobrogea:[[29,-.71],[48,.92],[79,-1.64],[213,.6],[308,-1.35],[470,1.46],[572,-.73],[678,-1.11],
      [733,1.07],[809,-2.06],[934,.59],[1033,-1.22],[1167,.74],[1273,1.89],[1361,-.82],
      [1514,1.03],[1579,-.74],[1729,-1.84],[1864,-1.98],[1928,.97],[2086,-.52],[2174,1.78],
      [2266,-1.11],[2315,.66],[2397,-2.34],[2466,1.18],[2524,-.67],[2687,-1.16],[2854,.9],
      [2987,-1.28],[3105,1.67],[3224,-.68],[3379,.56],[3412,-.77]],
    balea:[[32,.73],[118,-1.92],[241,.3],[355,-.9],[572,1.98],[654,-1.53],[802,-.63],[1138,2.38],[1270,.94],[1395,-.4],[1521,2.69],[1723,-1.37],[1849,.88],[2152,-.68],[2379,1.7],[2492,-1.15],
      [2634,1.93],[2672,-.81],[2782,2.1],[2913,1.24],[3043,-.74],[3114,-2.16],[3220,1.38]],
    santa:[[19,-.71],[48,.8],[109,-1],[218,1.72],[273,-.46],[329,1.1],[489,-1.72],[567,.56],[611,1.7],[712,-.84],[801,1.18],[848,-1.69],[950,-.37],[1018,.76],[1142,-.81],[1173,2.08],[1327,1.55],[1435,-1.91],[1515,.75],[1554,-1.04],[1613,1.27],[1738,-.52],[1838,1.08],[1987,-1.31],[2126,-.76],[2221,1.97],[2303,.78],[2356,-2],
      [2417,1.31],[2493,-.68],[2534,1.66],[2636,-1.84],[2701,.44],[2745,-.87],[2850,1.25],
      [2952,-1.36],[3015,.76],[3084,-1.21],[3197,.56],[3266,-1.47]],
    apuseni:[[26,.71],[64,2.34],[129,-.7],[248,-1.87],[345,1.45],[523,-2.16],[613,-.73],[729,.85],[760,-1.91],[894,.49],[935,-1.47],[1079,.73],[1207,-2.34],[1296,1.84],[1321,-.77],[1438,.47],[1638,-.61],[1732,.18],[1882,-1.04],[1939,2.17],[2109,.7],[2258,-.41],[2379,1.17],[2593,-.88],[2630,1.23],
      [2759,-2.48],[2850,.72],[2914,1.97],[3071,-.38],[3174,2.2],[3279,-1.4],[3324,.77],
      [3481,-.93],[3587,2.02]]
  }
  const marks=sections[def.id]??[]
  if(!marks.length){
    // Along the rest of the avenue the broken patches follow a fixed series.
    let seed=length+def.id.length*7919
    const draw=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
    for(let s=30;s<length-40;s+=70+draw()*190){
      const reach=.6+draw()*(def.width*.5-2.1)
      marks.push([Math.round(s),draw()<.5?-reach:reach])
    }
  }
  const patches=[]
  let state=length
  const next=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
  for(const [s,d] of marks){
    const gravel=def.surface==='gravel'
    patches.push({s,d,a:.29+next()*.29,b:.36+next()*(gravel?.52:.32),depth:.046+next()*(gravel?.055:.035)})
    if(next()<.49)patches.push({s:s+1.6+next()*2.2,d:d*(.38+next()*.61),a:.21+.15*next(),b:.25+.2*next(),depth:.025+.03*next()})
  }
  return patches
}
function compile(def,index) {
  let s=0, angle=def.bearing
  const notes=def.bends.map(([lead,len,exit,apex=0])=>{
    const delta=exit-angle
    // At 20% and 80% of the arc, steering has reached its plateau and
    // the integrated bearing fraction is 1/8 or 7/8. Rate the tight end.
    const radius=.8*len/(Math.abs(delta*rad)*(1+.75*Math.abs(apex)))
    s+=lead
    const modifier=apex>.25?'Tightens':apex<-.25?'Opens':''
    const n={s, len, apex, modifier, start:angle*rad, delta:delta*rad, radius,
      dir:delta>0?'right':'left',hairpin:Math.abs(delta)>=125,
      severity:radius<33?1:radius<43?2:radius<55?3:radius<78?4:radius<120?5:6}
    s+=len; angle=exit
    return n
  })
  const length=s+108
  // Rounded vertical transitions keep the suspension settled as the
  // road steepens above the gorge and flattens at the valley floor.
  const ramp=(d,a)=>.5*(d-a+Math.hypot(d-a,46))
  const extra=def.descent?((a,b,k)=>d=>k*(ramp(d,b)-ramp(d,a)-ramp(0,b)+ramp(0,a)))(...def.descent):()=>0
  const height=d=>def.grade*d+extra(d)+def.waves.reduce((a,[h,w,p])=>a+h*(Math.sin(p+d/w)-Math.sin(p)),0)
  const points=[]
  let x=0,z=0,turn=0
  for(let i=0;i<=length;i++){
    while(turn<notes.length-1 && i>=notes[turn].s+notes[turn].len)turn++
    const n=notes[turn], t=clamp((i-n.s)/n.len,0,1)
    const frac=(t<.2?2.5*t*t:t>.8?.8-2.5*(1-t)**2:t-.1)/.8
    // Warp the integrated turn, preserving the entry and exit bearings.
    // Use its derivative for banking, tyre contact and navigation.
    const heading=n.start+(frac+n.apex*frac*(frac-1))*n.delta
    const curvature=Math.min(1,t*5,(1-t)*5)*n.delta/(.8*n.len)*(1+n.apex*(2*frac-1))
    if(i>0){
      const h=(heading+points[i-1].heading)*.5
      x+=Math.sin(h); z-=Math.cos(h)
    }
    const slope=(height(i+.5)-height(i-.5))
    points.push({x,y:height(i),z,s:i,heading,slope,bank:-curvature*1.35,curvature})
  }
  const entry=liaison(def.id,points[0],-1),exit=liaison(def.id,points[length],1)
  function sample(d) {
    const line=d<0?entry:d>length?exit:points
    const distance=d<0?-d:d>length?d-length:d
    const i=Math.min(Math.floor(distance),line.length-2)
    const a=line[i], b=line[i+1], p={s:d}
    for(const k of fields)p[k]=mix(a[k],b[k],distance-i)
    return p
  }
  const elevation=Math.round(height(length))
  return {...def,number:index+1,length,points,notes,sample,elevation,potholes:damage(def,length),splits:def.splits??[Math.round(length*.33), Math.round(length*.68)]}
}
// VITE_STAGE=circunvalar builds a version with only the Bogotá stages. They
// follow the zones of the time trial, and any stage outside them comes last.
const place=def=>{
  const at=zones.flatMap(zone=>zone.stages).indexOf(def.id)
  return at<0?Infinity:at
}
// Of the roads in the Cerros Orientales, only those with a zone, in the
// rally or in NO VECI are listed here.
const listed=[...definitions,...hillDefinitions.filter(def=>def.rally||def.roam||place(def)<Infinity)].sort((a,b)=>place(a)-place(b)||!!a.roam-!!b.roam)
export const stages=own?listed.map((def,i)=>def.hills?hillStage(def,i):surveyed(def,i)):
  [...data.map(compile),surveyed(definitions.find(def=>def.id==='circunvalar'),data.length)]
// Those with a clock. The roads that are only for NO VECI come after them.
export const timedStages=stages.filter(t=>!t.roam)
// Every stage in the hills, listed or not.
export const hillStages=own?hillDefinitions.map((def,i)=>stages.find(t=>t.id===def.id)??hillStage(def,stages.length+i)):[]
const pickStages=ids=>ids.map(id=>stages.find(t=>t.id===id))
// The legs of Rally Frailejones, one after another.
export const rallyStages=own?hillStages.filter(t=>t.rally):stages
// The stages that open the fast cars. New ones don't move the goal.
export const unlockStages=own?pickStages(order):stages
// The ones that win the red Sentra: the whole zone of the road to Choachí.
export const choachiZone=zones.findIndex(zone=>zone.id==='choachi')
export const choachiStages=own?stages.filter(t=>zones[choachiZone].stages.includes(t.id)):[]
// What each zone of the time trial lists. The rest of the game sees one list.
export const zoneStages=zones.map(zone=>stages.filter(t=>zone.stages.includes(t.id)))
export function stagePoint(track,s,offset=0,lift=0){
  const p=track.sample(s)
  p.x+=Math.cos(p.heading)*offset
  p.z+=Math.sin(p.heading)*offset
  p.y+=offset*p.bank+lift
  return p
}
export function nextNote(track,s){
  const index=track.notes.findIndex(n=>s<n.s+n.len*.76)
  return index<0?track.notes.length:index
}
export function paceNotes(track,s,v){
  const i=nextNote(track,s)
  if(i===track.notes.length) return []
  const a=track.notes[i], b=track.notes[i+1]
  if(a.s-s>Math.max(108,v*6.2))return []
  // Call a linked corner while there is still time to choose a line
  // through the first, especially when the second needs heavy braking.
  if(!b||b.s-(a.s+a.len)>=44)return [a]
  const lead=b.severity<=2?Math.max(123,v*7.4):Math.max(99,v*6.1)
  return b.s-s<lead?[a,b]:[a]
}
