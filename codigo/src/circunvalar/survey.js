import {assetBytes} from '../assetBytes.js'
import {phone} from '../phone.js'
import {clamp,mix,smooth} from '../world/core.js'
import {area} from './route.js'
import {bands,levels} from './pista.js'
import {unpackMeshes} from './meshes.js'
import {localWeather} from '../climate.js'
import {passesTruck,unpackTruck} from './camabaja.js'
import {unpackHills} from './hills.js'
import {sourceOf} from './stage.js'
import {horizonFiles,readHorizon} from './horizonte.js'
import {cutOut,hillNeeds,landFiles,join,readHills,without} from './hillSurvey.js'

// The avenue itself comes from the Assetto Corsa track, cut into bands of
// 1024 m from north to south. A 16 m model of the hills only answers height
// queries beyond the edge of its ground.
const files={
  '-4':'/circunvalar/pista/z-4.bin','-3':'/circunvalar/pista/z-3.bin','-2':'/circunvalar/pista/z-2.bin',
  '-1':'/circunvalar/pista/z-1.bin','0':'/circunvalar/pista/z0.bin','1':'/circunvalar/pista/z1.bin',
  '2':'/circunvalar/pista/z2.bin','3':'/circunvalar/pista/z3.bin','4':'/circunvalar/pista/z4.bin',
  '5':'/circunvalar/pista/z5.bin',
  far:'/circunvalar/pista/lejos.bin',marks:'/circunvalar/pista/marcas.bin',
  glow:'/circunvalar/pista/luces.bin',
  walls:'/circunvalar/pista/choques.bin',trees:'/circunvalar/pista/arboles.bin',
  fences:'/circunvalar/cercas.bin',
  truck:'/circunvalar/camabaja.bin',shrines:'/circunvalar/cerros.bin',
  hills:'/circunvalar/far.bin',land:'/circunvalar/land.bin',
  mouth:'/circunvalar/cerros/boca.bin',mouthCuts:'/circunvalar/cerros/boca-cortes.bin'
}
// Where the road to Choachí and the ramp to the Instituto Roosevelt leave the
// avenue. That corner was surveyed with the roads in the hills, and takes the
// place of what the avenue's own files have there.
const mouth={x:413,z:-3287}
const zipped=name=>!['hills','land'].includes(name)

function wideRelief(buffer,altitude){
  const {x:x0,z:z0,step,nx,nz}=area.far
  if(buffer.byteLength!==nx*nz*2)throw Error('Missing terrain heights')
  const h=new Uint16Array(buffer)
  return (x,z)=>{
    const u=clamp((x-x0)/step,0,nx-1),v=clamp((z-z0)/step,0,nz-1)
    const i=Math.min(Math.floor(u),nx-2),j=Math.min(Math.floor(v),nz-2),p=i+j*nx
    return mix(mix(h[p],h[p+1],u-i),mix(h[p+nx],h[p+nx+1],u-i),v-j)*.125-altitude
  }
}
// Distance to the stage being driven, good to a couple of metres.
export function routeReach(track){
  const spots=[]
  for(let s=-200;s<=track.length+200;s+=32){
    const {x,z}=track.sample(s)
    spots.push([x,z])
  }
  const xs=spots.map(p=>p[0]),zs=spots.map(p=>p[1])
  return {
    spots,bounds:[Math.min(...xs),Math.max(...xs),Math.min(...zs),Math.max(...zs)],
    distance(x,z){
      let best=Infinity
      for(const [a,b] of spots)best=Math.min(best,(x-a)**2+(z-b)**2)
      return Math.sqrt(best)
    }
  }
}

// Everything a stage needs: the bands it crosses, those in view past either
// end, and the shared files.
export function avenueFiles(track){
  const route=routeReach(track),[,,from,to]=route.bounds
  if(track.hills){
    const {need,bands:beside,closest,lights}=hillNeeds(track,route)
    const extra=[...beside,...beside.length?['walls','trees','hills']:[],...closest<5500?['far','shrines',...lights?['glow']:[]]:[]]
    return {...need,...landFiles(track),...track.land?{}:{fences:files.fences},...horizonFiles(track,!!localWeather(track).street,track.land?0:closest),...Object.fromEntries(extra.map(k=>[k,files[k]]))}
  }
  const near=bands.filter(b=>b*1024<to+1300&&(b+1)*1024>from-1300)
  // The lit windows are only fetched for a stage with the street lamps on.
  const lights=localWeather(track).street?['glow']:[],horizon=horizonFiles(track,lights.length)
  return {...horizon,...Object.fromEntries([...near,...lights,...passesTruck(route)?['truck']:[],
    ...route.distance(mouth.x,mouth.z)<900?['mouth','mouthCuts']:[],'far','shrines','marks','walls','fences','trees','hills','land'].map(k=>[k,files[k]]))}
}
export const inflate=buffer=>new Response(new Blob([buffer]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()

const loaded=new Map()
export async function avenueSurvey(track){
  const wanted=Object.entries(avenueFiles(track))
  const data=await Promise.all(wanted.map(async([name,url])=>{
    if(!loaded.has(url))loaded.set(url,assetBytes(url,'Terrain unavailable for Av. Circunvalar'))
    try{
      const buffer=await loaded.get(url)
      // The browser has its own copy. On a phone a second one is too much.
      if(phone)loaded.delete(url)
      return [name,zipped(name)?await inflate(buffer):buffer]
    }catch(error){loaded.delete(url);throw error}
  }))
  return readAvenue(Object.fromEntries(data),track)
}

// Columns of 32-bit integers, one record per wall panel or tree.
const table=(buffer,columns)=>{
  const list=new Int32Array(buffer),count=list.length/columns
  return Array.from({length:columns},(_,i)=>list.subarray(i*count,(i+1)*count))
}

export function readAvenue(data,track){
  const {horizonGround,horizonTowers,horizonLights,...rest}=data
  const survey=track.hills?readHills(rest,track,routeReach(track)):readBands(rest,track)
  survey.horizon=readHorizon(data,track)
  return survey
}
function readBands({hills,land,far,marks,walls,fences,trees,truck,shrines,mouth,mouthCuts,...near},track){
  // The stage's own origin sits a few centimetres off the track's.
  const datum=track.datum+(levels[sourceOf(track)]??0)
  const survey=wideRelief(hills,track.datum)
  survey.datum=datum
  survey.stageIndex=Object.keys(levels).indexOf(sourceOf(track))
  const cuts=mouthCuts?JSON.parse(new TextDecoder().decode(mouthCuts)):{}
  survey.meshes=Object.entries({...near,far}).flatMap(([name,b])=>{
    const list=Object.fromEntries(cuts[name]??[])
    return unpackMeshes(b,datum).map((m,i)=>cutOut(m,list[i])).filter(m=>m.index.length)
  })
  if(mouth)survey.meshes.push(...unpackMeshes(mouth,datum))
  survey.meshes.push(...unpackMeshes(marks,datum).filter(m=>m.stage===sourceOf(track)))
  survey.truck=truck&&unpackTruck(truck,datum)
  survey.hills=shrines&&unpackHills(shrines,datum)
  survey.walls=table(walls,8)
  survey.trees=table(trees,6)
  if(mouthCuts){
    survey.walls=join(without(survey.walls,cuts.choques),cuts.mas_choques.map(list=>Int32Array.from(list)))
    survey.trees=join(without(survey.trees,cuts.arboles),cuts.mas_arboles.map(list=>Int32Array.from(list)))
  }
  survey.walls=join(survey.walls,table(fences,8))
  survey.route=routeReach(track)
  const cover=new Uint8Array(land),{x:x0,z:z0,step,nx,nz}=area.land
  survey.stand=(x,z)=>{
    const i=Math.floor((x-x0)/step),j=Math.floor((z-z0)/step)
    if(i<0||j<0||i>=nx||j>=nz)return 0
    const k=2*(i+j*nx)
    return smooth(.67,.84,cover[k]/255)*(1-smooth(.34,.47,cover[k+1]/255))
  }
  return survey
}
