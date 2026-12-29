import * as T from 'three'
import {assetBytes} from '../../assetBytes.js'
import {group,mesh,block,batch} from '../dacia1300/cabParts.js'
import {finishes,belt,visors} from './upholstery.js'
import {common} from './interior.js'

// The cabin of the NPR, by the authors of Curva Ciega (CC BY 4.0): dash, clocks,
// wheel, seats, doors and floor. tools/carros/npr_cabina.py packs it in one file.
let source=null

async function picture(bytes,colour){
  if(typeof document==='undefined')return null
  const map=new T.Texture(await createImageBitmap(new Blob([bytes],{type:'image/webp'}),{colorSpaceConversion:'none'}))
  map.flipY=false
  if(colour)map.colorSpace=T.SRGBColorSpace
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.anisotropy=8
  map.needsUpdate=true
  return map
}
async function unpack(){
  const buffer=await assetBytes('/carros/npr/cabina.bin','The cabin did not load')
  const size=new DataView(buffer).getUint32(0,true),base=4+size
  const {materials,parts}=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,4,size)))
  await Promise.all(Object.values(materials).flatMap(m=>['map','normal'].filter(k=>m[k]).map(async k=>{
    m[k]=await picture(new Uint8Array(buffer,base+m[k].at,m[k].bytes),k==='map')
  })))
  for(const p of parts){
    const n=p.vertices,at=new Uint16Array(buffer,base+p.position,n*4),facing=new Int8Array(buffer,base+p.normal,n*4),shade=new Uint8Array(buffer,base+p.normal,n*4)
    p.points=new Float32Array(n*3);p.normals=new Float32Array(n*3);p.shades=new Float32Array(n*3)
    for(let i=0;i<n;i++)for(let k=0;k<3;k++){
      p.points[i*3+k]=p.low[k]+at[i*4+k]/65535*p.span
      p.normals[i*3+k]=facing[i*4+k]/127
      p.shades[i*3+k]=shade[i*4+3]/255
    }
    if(p.uv!==undefined)p.coords=Float32Array.from(new Uint16Array(buffer,base+p.uv,n*2),(v,i)=>p.uvLow[i%2]+v/65535*p.uvSpan)
    p.faces=new (n<65536?Uint16Array:Uint32Array)(buffer,base+p.index,p.indices)
  }
  return {materials,parts}
}

/** Adds the cabin to the interior, and hands over its wheel and gear lever. */
export async function nprCabin(groups,{stick}){
  const {materials,parts}=await (source??=unpack().catch(e=>{source=null;throw e}))
  // Fresh materials each time: the light of the cockpit patches its own.
  const m=Object.fromEntries(Object.entries(materials).map(([name,d])=>{
    const o=new T.MeshStandardMaterial({name:'Car cabin '+name,color:new T.Color(...d.color),map:d.map||null,normalMap:d.normal||null,
      roughness:d.roughness,metalness:d.metalness,vertexColors:true,side:T.DoubleSide})
    if(d.normal)o.normalScale.setScalar(d.relief)
    if(name==='dials')Object.assign(o,{emissive:new T.Color(0xffffff),emissiveMap:o.map,emissiveIntensity:.32})
    return [name,o]
  }))
  const own={interior:group(groups.interior),volante:new T.Group(),palanca:group(groups.interior,...stick)}
  for(const [name,o] of Object.entries(own))o.name=name
  for(const p of parts){
    const g=new T.BufferGeometry()
    for(const [name,list,wide] of [['position',p.points,3],['normal',p.normals,3],['color',p.shades,3],['uv',p.coords,2]])if(list)g.setAttribute(name,new T.BufferAttribute(list,wide))
    g.setIndex(new T.BufferAttribute(p.faces,1))
    const o=mesh(own[p.part],g,m[p.material])
    o.name=p.part+' '+p.material
    o.castShadow=o.receiveShadow=true
  }
  groups.volante=own.volante
  groups.palanca=own.palanca
}

/** What the truck of the game adds: switches of the beacons, belts and visors. */
export function nprExtras(groups){
  const m=finishes({...common(),wall:{color:0x2b2b2a,roughness:.95},vinyl:{color:0x8f8b82,roughness:.85},amber:{color:0xff9a1c,emissive:0xff7a00,emissiveIntensity:.7}})
  const o=group(groups.interior)
  // The painted back of the nose shows under the dash. Cover it.
  block(o,m.wall,1.94,.30,.008,0,1.26,-3.262)
  // Three switches between the clocks and the radio, each with an amber lamp.
  block(o,m.black,.122,.062,.012,-.138,1.602,-3.012,.005)
  for(let i=-1;i<2;i++){
    block(o,m.rubber,.032,.044,.014,-.138+.037*i,1.602,-3.004,.004)
    block(o,m.amber,.014,.006,.003,-.138+.037*i,1.615,-2.996,.001)
  }
  for(const s of [-1,1])belt(o,m,s,[.90,.90],1.24,2.12,-1.90)
  visors(o,m,{x:.45,y:2.355,z:-2.84,wide:.52,tilt:.35})
  batch(o)
  for(const part of o.children){
    part.name='interior '+part.material.name
    part.castShadow=part.receiveShadow=true
  }
}
