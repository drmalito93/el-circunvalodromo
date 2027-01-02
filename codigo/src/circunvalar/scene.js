import * as T from 'three'
import {reflectionLayer} from '../world/probe.js'
import {color,random} from '../world/core.js'
import {carriageway,sheets} from './sheets.js'
import {laidOver,lawn,mown,slab,trackBed} from './bed.js'
import {trackMaterials} from './materials.js'
import {hang,lampsAlong,streetLamps} from './streetLamps.js'
import {trafficLights} from './signals.js'
import {parkTruck,truckWalls,underTruck} from './camabaja.js'
import {drawHills,inTheWay} from './hills.js'
import {hillWoods,keepsLook,land,planHerd} from './fields.js'
import {drawHorizon} from './horizonte.js'
import {keepOnly,stringWires,takeWires} from './wires.js'
import {takeThin,thinReach} from './thin.js'
import {growFrailejones} from './frailejones.js'

const road=new Set(sheets.a.flatMap((n,i)=>carriageway(n)?[i]:[]))
// A headset stops them sooner: it has to draw every block twice.
const shorter={ground:700,near:700,far:2600,glow:1600}
const reach={ground:2600,near:2600,detail:330,mark:420,far:9000,glow:9000}

function geometry(mesh,triangles){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.BufferAttribute(mesh.position,3))
  g.setAttribute('normal',new T.BufferAttribute(mesh.normal,4,true))
  g.setAttribute('uv',new T.BufferAttribute(mesh.uv,2))
  if(sheets[mesh.sheet])g.setAttribute('layer',new T.BufferAttribute(mesh.layer,1))
  g.setIndex(new T.BufferAttribute(triangles??mesh.index,1))
  g.computeBoundingSphere()
  return g
}

// Asphalt goes to the stage's own road shader, which carries tyre marks, the
// car's shadow and the wet. Beside the stage it is laid out in metres along
// and across the route, on both carriageways alike.
function asphalt(w,mesh,out,slot){
  const {track}=w,{position:p,normal,uv,layer,index}=mesh,ids=new Map(),rest=[]
  const place=v=>{
    const x=p[3*v],z=p[3*v+2],near=w.nearest(x,z)
    if(near.d>16)return null
    let s=near.s,q
    for(let i=0;i<2;i++){
      q=track.sample(s)
      s+=((x-q.x)*Math.sin(q.heading)-(z-q.z)*Math.cos(q.heading))/Math.max(.6,1-q.curvature*near.lateral)
    }
    q=track.sample(s)
    if(Math.abs(p[3*v+1]-q.y)>3)return null
    return [(x-q.x)*Math.cos(q.heading)+(z-q.z)*Math.sin(q.heading),s]
  }
  const spots=new Map(),spot=v=>{
    if(!spots.has(v))spots.set(v,place(v))
    return spots.get(v)
  }
  const add=(v,along)=>{
    const key=along?v:-1-v
    if(!ids.has(key)){
      ids.set(key,out.position.length/3)
      out.position.push(p[3*v],p[3*v+1],p[3*v+2])
      out.normal.push(normal[4*v]/127,normal[4*v+1]/127,normal[4*v+2]/127)
      out.uv.push(...along?spots.get(v):[p[3*v]+9000,p[3*v+2]])
      out.pave.push(uv[2*v],uv[2*v+1],slot('a',layer[v]))
    }
    return ids.get(key)
  }
  for(let f=0;f<index.length;f+=3){
    const t=[index[f],index[f+1],index[f+2]]
    if(!road.has(layer[t[0]])){rest.push(...t);continue}
    const at=t.map(spot)
    const along=at.every(Boolean)&&Math.max(...at.map(q=>q[1]))-Math.min(...at.map(q=>q[1]))<12
    out.index.push(...t.map(v=>add(v,along)))
  }
  return rest
}

export function makeTrackGround(w,nearest){
  const {survey}=w
  const bed=trackBed(survey,nearest,survey)
  w.ground=bed.height
  w.nearest=nearest
  w.farFromRoad=()=>false
  survey.paved=(x,z)=>[1,2].includes(bed.kind(x,z))
  survey.traffic=(x,z)=>bed.kind(x,z)===2
  survey.lawn=(x,z)=>{const k=bed.kind(x,z);return k===lawn||k===mown&&!survey.cover}
  const laid=survey.cover?laidOver(survey.meshes):()=>false
  survey.slab=(x,z)=>laid(x,z)||[1,slab].includes(bed.kind(x,z))
  survey.green=(x,z)=>[0,lawn,mown,slab].includes(bed.kind(x,z))&&survey.cover?.(x,z)!==land.water&&!(survey.truck&&underTruck(survey.truck,x,z))
  if(globalThis.document?.createElementNS||w.drawTrack)drawTrack(w)
}

// A stage in the hills uses few of the textures. Only those are kept in
// memory, in the order they turn up. The avenue uses nearly all of them,
// except for the landmarks of other zones and their lit windows.
function layersInUse(w){
  const used={}
  for(const {sheet,layer} of w.survey.meshes)if(sheets[sheet]&&(w.track.hills||sheet==='h'||sheet==='l')){
    const set=used[sheet]??=new Set()
    for(const v of layer)set.add(v)
  }
  return Object.fromEntries(Object.entries(used).map(([k,set])=>[k,[...set].sort((a,b)=>a-b)]))
}

function drawTrack(w){
  // Lit windows travel with the ground of some zones, by day too.
  if(!w.climate.street)w.survey.meshes=w.survey.meshes.filter(mesh=>mesh.tier!=='glow')
  const slots=w.trackLayers=layersInUse(w)
  const slot=(sheet,layer)=>slots[sheet]?slots[sheet].indexOf(layer):layer
  if(w.climate.street)streetLamps(w)
  else{
    const {arms}=lampsAlong(w.track,w.survey.route,w.survey.datum)
    if(arms.length)hang(w,arms)
  }
  trafficLights(w)
  const materials=trackMaterials(w)
  w.trackMaterials=materials
  const roads=w.asphalt=new Map()
  const wires=[]
  for(let mesh of w.survey.meshes){
    const ground=mesh.tier==='ground'
    let triangles
    if(ground&&mesh.sheet==='a'){
      const p=mesh.position,key=Math.floor(p[0]/256)+':'+Math.floor(p[2]/256)
      if(!roads.has(key))roads.set(key,{position:[],normal:[],uv:[],pave:[],index:[]})
      const rest=asphalt(w,mesh,roads.get(key),slot)
      if(!rest.length)continue
      triangles=new (mesh.index.constructor)(rest)
    }
    const taken=keepsLook(w)?null:takeWires(mesh)
    if(taken){
      wires.push(taken.out)
      if(!taken.rest.length)continue
      mesh=keepOnly(mesh,taken.rest)
    }
    if(slots[mesh.sheet])mesh.layer=mesh.layer.map(v=>slot(mesh.sheet,v))
    // Slivers are drawn only up close.
    const split=keepsLook(w)?null:takeThin(mesh,triangles??mesh.index)
    for(const [piece,range] of split?[[keepOnly(mesh,split.rest),reach[mesh.tier]],[keepOnly(mesh,split.thin),thinReach]]:[[mesh,reach[mesh.tier]]]){
      if(!piece.index.length)continue
      const o=new T.Mesh(geometry(piece,split?piece.index:triangles),materials.of(mesh.sheet,mesh.tier))
      o.name='Circunvalar • '+mesh.tier+' '+mesh.sheet
      const glow=mesh.tier==='glow',flat=glow||mesh.tier==='mark'||mesh.sheet==='pintura'
      o.castShadow=!flat&&(mesh.tier==='near'||mesh.tier==='detail')
      o.receiveShadow=!glow&&mesh.tier!=='far'
      if(flat)o.renderOrder=1
      if(mesh.tier!=='detail'&&mesh.tier!=='mark')o.layers.enable(reflectionLayer)
      if(!mesh.sheet.startsWith('fondo')&&shorter[mesh.tier])o.userData.visor=Math.min(shorter[mesh.tier],range)
      if(mesh.tier==='far'&&!mesh.sheet.startsWith('fondo'))o.userData.distant=1500
      w.put(o,range,mesh.tier!=='detail'&&mesh.tier!=='mark',mesh.tier==='near'?500:Infinity,mesh.tier==='near')
    }
  }
  stringWires(w,wires)
  drawHorizon(w)
  parkTruck(w)
  drawHills(w)
  growFrailejones(w)
  // The arrays now live in the geometry alone.
  w.survey.meshes=null
}

// Metres to the edge of the carriageway. Its strips go from edge to edge through a middle row
// at u=2, 7 m to the unit. Side roads have no such row and get a large number.
function verges(pave,index){
  const out=new Float32Array(pave.length/3).fill(99),off=v=>Math.abs(pave[3*v]-2)*7
  for(let f=0;f<index.length;f+=3){
    const t=[index[f],index[f+1],index[f+2]],d=t.map(off),half=Math.max(...d)
    if(Math.min(...d)<.02&&half>4)t.forEach((v,i)=>{out[v]=half-d[i]})
  }
  return out
}

// Each piece of road in the format of the generated strips.
export function trackRoads(w,material,reflection){
  const white=color(0xffffff,.95)
  for(const {position,normal,uv,pave,index} of w.asphalt?.values()??[]){
    if(!index.length)continue
    const g=new T.BufferGeometry(),count=position.length/3
    const attribute=(name,data,size)=>g.setAttribute(name,new T.Float32BufferAttribute(data,size))
    attribute('position',position,3);attribute('normal',normal,3);attribute('uv',uv,2);attribute('pave',pave,3)
    attribute('color',new Float32Array(count*3).map((_,i)=>[white.r,white.g,white.b][i%3]),3)
    attribute('bed',new Float32Array(count*3).map((_,i)=>[0,.43,9][i%3]),3)
    attribute('damage',new Float32Array(count*3),3)
    if(w.track.land==='tocancipa')attribute('verge',verges(pave,index),1)
    if(reflection)attribute('grade',Array.from({length:count*2},(_,i)=>-normal[3*(i>>1)+(i&1?2:0)]),2)
    g.setIndex(index)
    g.computeBoundingSphere()
    const mesh=new T.Mesh(g,material)
    mesh.name='Road surface'
    mesh.receiveShadow=true
    mesh.userData.visor=700
    w.put(mesh,2600,true)
  }
  w.asphalt=null
}

// Walls, rails, kerb posts and poles, as measured from the track's own
// collision meshes.
export function trackWalls(w){
  const {walls,datum}=w.survey,{course,track}=w,stage=1+w.survey.stageIndex
  const [x0,z0,x1,z1,low,high,kind,only]=walls
  const {route}=w.survey
  for(let i=0;i<x0.length;i++){
    if(only[i]&&only[i]!==stage)continue
    const y=low[i]/100+2000-datum,h=(high[i]-low[i])/100
    const a={x:x0[i]/100,y,z:z0[i]/100},b={x:x1[i]/100,y,z:z1[i]/100},post=kind[i]===3
    if(route.distance(a.x,a.z)>70)continue
    if(post)course.post(a,Math.max(.04,b.x),h,'steel')
    else course.panel(a,b,h,0,0,['concrete','steel','stone',,'wood'][kind[i]])
  }
  truckWalls(w)
}

// Trees at the places the track has them. Acacia, urapán, eucalyptus and
// roble stand among smaller groups of pine and cypress.
// From 64 on, rows added later: the same classes plus 64, drawn by lots of their
// own so that no other tree changes. 127 is a row of cypress grown as a fence,
// 126 a eucalyptus, which elsewhere is only drawn by chance and away from the lanes,
// and 125 a purple-leaved plum of the median of the Autopista Norte.
export function trackTrees(w,plant,lots,noise){
  const {trees,route,hills,cover}=w.survey
  const [xs,zs,,hs,widths,kinds]=trees
  for(let i=0;i<xs.length;i++){
    // Zero or below: taken out where a floor, wall or footbridge now stands.
    // It is still drawn by lot, so that no other tree changes shape.
    const x=xs[i]*.1,z=zs[i]*.1,h=Math.abs(hs[i])*.05,late=kinds[i]>=64,screen=kinds[i]===127,gum=kinds[i]===126,plum=kinds[i]===125,type=plum?32:gum?4:late?kinds[i]-64:kinds[i]
    if(route.distance(x,z)>(type>31&&!screen?42:260))continue
    if(hills&&inTheWay(hills,x,z,w.ground(x,z)+h))continue
    // No tree of an earlier survey stands among the crops.
    if(cover&&cover(x,z)>=land.potato)continue
    const r=late?random(xs[i]*7919^zs[i]):lots
    const row=type>31?-1:(type%16)>>2,column=type%4,pick=r()
    const pine=row===2
    const kind=screen?0:gum?12:type>31?(pick<.5?14:7):pine?(column<2?0:column<3?1:2):row===3?11:[4,6,12,4][(column+row)%4]
    const tone=.6*noise(x*.031,z*.037)+.4*r()
    const tint=plum?0x80574c:screen?0x5b7150:pine?0x4a5d45:type>31?(tone>.6?0x6f8038:0x5a7033):tone>.68?0x717e47:tone>.5?0x5b6d3d:tone>.33?0x495e37:0x53674a
    plant({x,z,surveyed:type<32||screen,screen,gum,r:late?r:null,gone:hs[i]<=0},kind,h,widths[i]*.05*(.9+.2*r()),color(tint,.72+.56*r()))
  }
  if(!cover)return
  hillWoods(w,plant)
  w.herd=planHerd(w)
  for(const {x,y,z,size} of w.herd)w.course.post({x,y,z},.55*size,1.4*size,'tree')
}
