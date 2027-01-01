import {photographs,relief,tiles} from './cerros.js'
import * as norte from './norte.js'
import * as calera from './calera.js'
import * as septima from './septima.js'
import * as yerbabuena from './yerbabuena.js'
import * as tocancipa from './tocancipa.js'
import {area,routes} from './route.js'
import {bands} from './pista.js'
import {road} from './roadPath.js'
import {unpackMeshes} from './meshes.js'
import {unpackHills} from './hills.js'
import {land,readCover} from './fields.js'
import {localWeather} from '../climate.js'

// The Cerros Orientales come in tiles of 1024 m. A stage reads those along
// its road. Further away there is a coarse model of all the hills, which also
// runs below every tile. Near the avenue the avenue's own files join in,
// without what the new roads replaced.
export const hillFiles={
  distance:'/circunvalar/cerros/lejos.bin',relief:'/circunvalar/cerros/relieve.bin',cuts:'/circunvalar/cerros/cortes.bin',
  hillWalls:'/circunvalar/cerros/choques.bin',hillTrees:'/circunvalar/cerros/arboles.bin',rosettes:'/circunvalar/cerros/frailejones.bin',
  cover:'/circunvalar/cerros/cobertura.bin'
}
// Land away from Bogotá has an origin of its own, so that positions keep their
// precision, and nothing of the avenue in it. A stage says where it is in `land`.
const folder=name=>Object.fromEntries(Object.entries(hillFiles).map(([k,url])=>[k,url.replace('/cerros/','/'+name+'/')]))
export const lands={norte:{...norte,files:folder('norte')},calera:{...calera,files:folder('calera')},septima:{...septima,files:folder('septima')},
  yerbabuena:{...yerbabuena,files:folder('yerbabuena')},tocancipa:{...tocancipa,files:folder('tocancipa')}}
export const landFiles=track=>lands[track.land]?.files??hillFiles
const around=1000
const gap=(v,from,to)=>Math.max(from-v,v-to,0)

export function hillNeeds(track,route){
  const need={}
  for(const [name,url] of Object.entries(lands[track.land]?.tiles??tiles)){
    const [i,j]=name.split('_').map(Number)
    if(route.spots.some(([x,z])=>Math.hypot(gap(x,i*1024,i*1024+1024),gap(z,j*1024,j*1024+1024))<around))need['tile'+name]=url
  }
  if(track.land)return {need,bands:[],closest:Infinity,lights:false}
  // How close the avenue comes, band by band.
  const axis=[road('S'),road('N')],near=new Set()
  let closest=Infinity
  for(const {x,z} of axis)for(let i=0;i<x.length;i+=60)for(const [a,b] of route.spots){
    const d=Math.hypot(x[i]-a,z[i]-b)
    closest=Math.min(closest,d)
    if(d<1300)near.add(Math.floor(z[i]/1024))
  }
  return {need,bands:bands.filter(b=>near.has(b)),closest,lights:!!localWeather(track).street}
}

const table=(buffer,columns)=>{
  const list=new Int32Array(buffer),count=list.length/columns
  return Array.from({length:columns},(_,i)=>list.subarray(i*count,(i+1)*count))
}
export const without=(columns,cut)=>{
  const skip=new Set(cut)
  return columns.map(list=>list.filter((_,i)=>!skip.has(i)))
}
export const join=(a,b)=>a?b.map((list,i)=>{
  const out=new Int32Array(list.length+a[i].length)
  out.set(a[i]);out.set(list,a[i].length)
  return out
}):b

function gridded(buffer,{x:x0,z:z0,step,nx,nz},altitude){
  const h=new Uint16Array(buffer)
  if(h.length!==nx*nz)throw Error('Missing terrain heights')
  const sample=(x,z)=>{
    const u=Math.max(0,Math.min(nx-1,(x-x0)/step)),v=Math.max(0,Math.min(nz-1,(z-z0)/step))
    const i=Math.min(Math.floor(u),nx-2),j=Math.min(Math.floor(v),nz-2),p=i+j*nx,s=u-i,t=v-j
    return ((h[p]*(1-s)+h[p+1]*s)*(1-t)+(h[p+nx]*(1-s)+h[p+nx+1]*s)*t)*.125-altitude
  }
  sample.covers=(x,z)=>x>x0&&x<x0+(nx-1)*step&&z>z0&&z<z0+(nz-1)*step
  return sample
}
export function cutOut(mesh,removed){
  if(!removed)return mesh
  const gone=new Set(),{index}=mesh
  let at=0
  for(const step of removed)gone.add(at+=step)
  mesh.index=index.filter((_,i)=>!gone.has(Math.floor(i/3)))
  return mesh
}
// The aerial photographs lie flat on the ground, so their place on the page
// follows from where they are. Hills far from the road share one picture.
function photographed(mesh,route,photographs){
  if(!photographs[mesh.sheet])return mesh
  const {position:p,uv}=mesh
  if(mesh.sheet.startsWith('l-')&&photographs.lejos){
    const m=[0,1,2].map(k=>p[k])
    if(route.distance(m[0],m[2])>3600)mesh.sheet='lejos'
  }
  const [,x0,z0,w,d]=photographs[mesh.sheet]
  for(let i=0;i<uv.length/2;i++){
    uv[2*i]=(p[3*i]-x0)/w
    uv[2*i+1]=(p[3*i+2]-z0)/d
  }
  return mesh
}

export function readHills(data,track,route){
  const {datum}=track,own=lands[track.land],cuts=JSON.parse(new TextDecoder().decode(data.cuts)),east=gridded(data.relief,own?.relief??relief,datum)
  const west=data.hills&&gridded(data.hills,area.far,datum)
  const survey=(x,z)=>west&&!east.covers(x,z)?west(x,z):east(x,z)
  Object.assign(survey,{datum,route,stageIndex:-1,hills:data.shrines&&unpackHills(data.shrines,datum),cover:readCover(data.cover,own?.cover),wild:true})
  survey.stand=(x,z)=>survey.cover(x,z)===land.wood?1:0
  survey.meshes=Object.entries(data).flatMap(([name,buffer])=>{
    if(name.startsWith('tile')||name==='distance')return unpackMeshes(buffer,datum).filter(m=>m.position.length).map(m=>photographed(m,route,own?.photographs??photographs))
    if(name!=='far'&&name!=='glow'&&!/^-?\d+$/.test(name))return []
    const list=Object.fromEntries(cuts[name]??[])
    return unpackMeshes(buffer,datum).map((m,i)=>cutOut(m,list[i])).filter(m=>m.index.length)
  })
  survey.walls=join(data.walls&&without(table(data.walls,8),cuts.choques),table(data.hillWalls,8))
  if(data.fences)survey.walls=join(survey.walls,table(data.fences,8))
  survey.trees=join(data.trees&&without(table(data.trees,6),cuts.arboles),table(data.hillTrees,6))
  survey.rosettes=table(data.rosettes,6)
  return survey
}
