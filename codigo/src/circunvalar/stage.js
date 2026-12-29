import {routes} from './route.js'
import {profiles} from './profiles.js'
import {cuts} from './zones.js'

// The runs along Avenida Circunvalar. Unlike the Romanian stages, the
// alignment isn't generated from bends. It follows the surveyed carriageway,
// one sample per metre, and continues along the real avenue beyond both
// timing lines. All of them share one map, centred on Parque Nacional.
const before=226
const about={
  circunvalar:{name:'Parque Nacional – Monserrate',sign:'Monserrate',signs:['Monserrate','La Candelaria'],
    region:'Southbound • Quinta de Bolívar',recordsId:'circunvalar-r1',splits:[1190,2380]},
  'javeriana-candelaria':{name:'Javeriana – La Candelaria',sign:'La Candelaria',signs:['Monserrate','La Candelaria'],
    region:'Southbound • Monserrate • Egipto'},
  'candelaria-javeriana':{name:'La Candelaria – Javeriana',sign:'Javeriana',signs:['Calle 26','Javeriana'],
    region:'Northbound • Egipto • Calle 26'},
  'calle92-javeriana':{name:'Calle 92 – Javeriana',sign:'Javeriana',signs:['Calle 72','Javeriana'],
    region:'Southbound • Calle 72'},
  'javeriana-calle92':{name:'Javeriana – Calle 92',sign:'Calle 92',signs:['Calle 72','Calle 92'],
    region:'Northbound • Calle 72'},
  'norte-sur':{name:'Calle 92 – La Candelaria',sign:'La Candelaria',signs:['Monserrate','La Candelaria'],
    region:'Whole avenue, north to south'},
  'sur-norte':{name:'La Candelaria – Calle 92',sign:'Calle 92',signs:['Calle 26','Calle 92'],
    region:'Whole avenue, south to north'}
}
// Times set before these stages had weather of their own don't compare.
const revised=['javeriana-candelaria','candelaria-javeriana','calle92-javeriana','javeriana-calle92','sur-norte']
// The seven surveyed runs, in the order of the full rally. The time trial
// sorts its stages by zone, see zones.js.
export const order=['javeriana-calle92','candelaria-javeriana','norte-sur','calle92-javeriana',
  'circunvalar','javeriana-candelaria','sur-norte']
// Where each stage stood while they were sorted by length, as in route.js.
export const formerPlaces=order.map(id=>routes.findIndex(route=>route.id===id))
export const definitions=formerPlaces.map(i=>routes[i]).map(route=>({
  andes:true,surface:'asphalt',id:route.id,recordsId:route.id+(revised.includes(route.id)?'-r2':'-r1'),...about[route.id],route,
  twoWay:route.twoWay,width:route.width,startAltitude:Math.round(route.altitude),datum:route.altitude,
  rails:[],views:route.views
}))
// Shorter stages driven over part of a run that is already surveyed. They
// share its road, paint and walls, which are filed under `source`.
for(const {from,to,of,...cut} of cuts){
  const whole=definitions.find(def=>def.id===of)
  definitions.push({...whole,signs:undefined,splits:undefined,recordsId:cut.id+'-r1',...cut,source:of,from,to})
}
export const sourceOf=track=>track.source??track.id

// Stored as differences: x and z in centimetres, y in millimetres and the
// heading in 1/100000 radian.
function unpack({origin,path}){
  const bytes=Uint8Array.from(atob(path),c=>c.charCodeAt(0)),data=new DataView(bytes.buffer)
  const at=[...origin],columns=at.map(v=>[v])
  for(let i=0;i<bytes.length;i+=8)for(let k=0;k<4;k++)columns[k].push(at[k]+=data.getInt16(i+2*k,true))
  return columns
}
// The driven carriageway as built, metre by metre: distance from the axis to
// either edge in 5 cm, sideways lean in 1/500 and height off the axis in mm.
function profile(id){
  const packed=profiles[id]
  if(!packed)return ()=>({left:4,right:4,bank:0,rise:0})
  const data=new DataView(Uint8Array.from(atob(packed),c=>c.charCodeAt(0)).buffer)
  return i=>({left:data.getUint8(5*i)*.05,right:data.getUint8(5*i+1)*.05,
    bank:data.getInt8(5*i+2)*.002,rise:data.getInt16(5*i+3,true)*.001})
}
function measure(route){
  const [xs,zs,heights,hs]=unpack(route),last=xs.length-1
  const built=xs.map((_,i)=>i).map(profile(route.id)),ys=heights.map((y,i)=>y/1000+built[i].rise)
  const change=(list,i)=>{
    const a=Math.max(0,i-2),b=Math.min(last,i+2)
    return (list[b]-list[a])/(b-a)
  }
  return xs.map((x,i)=>{
    const {left,right,bank}=built[i]
    return {x:x/100,y:ys[i],z:zs[i]/100,s:i-before,heading:hs[i]/1e5,
      slope:change(ys,i),curvature:change(hs,i)/1e5,left,right,bank}
  })
}
const fields=['x','y','z','slope','bank','heading','curvature','left','right']
// Every cut of one run reads the same survey.
const surveys=new Map()
const surveyOf=route=>{
  if(!surveys.has(route.id))surveys.set(route.id,measure(route))
  return surveys.get(route.id)
}
export function surveyed({route,...def},index){
  const {from=0,to=route.length}=def,length=to-from
  // A cut counts its metres and its climb from its own start.
  const rise=from?surveyOf(route)[before+from].y:0
  const survey=from||to<route.length?surveyOf(route).slice(from,before+to+before+1).map(p=>({...p,s:p.s-from,y:p.y-rise})):surveyOf(route)
  if(rise){
    def.datum+=rise
    def.startAltitude=Math.round(def.datum)
  }
  if(from){
    def.twoWay=def.twoWay?.map(s=>s-from)
    def.views=def.views.map(range=>range.map(s=>s-from)).filter(([a,b])=>b>0&&a<length)
  }
  const points=survey.slice(before,before+length+1)
  const notes=route.notes.map(([s,...note])=>[s-from,...note]).filter(([s,len])=>s>=20&&s+len<=length)
  const corners=(from||to<route.length?notes:route.notes).map(([s,len,start,delta,,apex])=>{
    // Rate the tight end of the surveyed curve, as the other stages do.
    const radius=1/Math.max(...points.slice(s,s+len+1).map(p=>Math.abs(p.curvature)))
    return {
      s,len,apex:Math.abs(apex)<.05?0:apex,modifier:apex>.25?'Tightens':apex<-.25?'Opens':'',start,delta,radius,
      dir:delta>0?'right':'left',hairpin:Math.abs(delta)>=125*Math.PI/180,
      severity:radius<33?1:radius<43?2:radius<55?3:radius<78?4:radius<120?5:6
    }
  })
  function sample(s){
    const at=Math.max(0,Math.min(survey.length-1.001,s+before))
    const i=Math.floor(at),t=at-i,a=survey[i],b=survey[i+1],p={s}
    for(const k of fields)p[k]=a[k]+(b[k]-a[k])*t
    return p
  }
  // Half the paved width on the given side.
  const edge=(s,side)=>side<0?sample(s).left:sample(s).right
  return {...def,number:index+1,length,points,notes:corners,sample,edge,
    splits:def.splits??[Math.round(length/3),Math.round(length*2/3)],
    elevation:Math.round(points[length].y),potholes:[]}
}
