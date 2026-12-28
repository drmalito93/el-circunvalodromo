import * as T from 'three'
import {receiveLamps} from '../world/lamps.js'

// Easter egg. The tow truck with the Captiva on its bed, parked on the grass
// south of Parque Nacional with the city behind. tools/circunvalar/camabaja.py
// writes the model, already in place, and the same one for the mod.
const site=[114.8,-1382.5]
export const passesTruck=route=>route.distance(...site)<450

const looks={
  pintura:{roughness:.3,metalness:.04,side:T.DoubleSide,shadowSide:T.BackSide},
  mate:{roughness:.75,metalness:.02,side:T.DoubleSide,shadowSide:T.BackSide},
  metal:{roughness:.3,metalness:.7,side:T.DoubleSide,shadowSide:T.BackSide},
  luz:{roughness:.2,metalness:0,side:T.DoubleSide},
  letrero:{roughness:.45,metalness:0,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2},
  vidrio:{roughness:.07,metalness:.35,color:0x16201d,transparent:true,opacity:.36,depthWrite:false,side:T.DoubleSide}
}

export function unpackTruck(buffer,datum){
  const size=new DataView(buffer).getUint32(0,true),start=4+size
  const {base,paso,caja,partes}=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,4,size)))
  // Each attribute is stored column by column.
  const weave=(Type,at,n,k,read)=>{
    const from=new Type(buffer.slice(at,at+n*k*Type.BYTES_PER_ELEMENT)),out=new Float32Array(n*k)
    for(let c=0;c<k;c++)for(let i=0;i<n;i++)out[i*k+c]=read(from[c*n+i],c)
    return out
  }
  const low=[base[0],base[1]-datum,base[2]]
  return {
    box:caja.map(([x,y,z])=>({x,y:y-datum,z})),
    parts:partes.map(({k,n,i,o})=>({kind:k,
      position:weave(Uint16Array,start+o,n,3,(v,c)=>low[c]+v*paso),
      normal:weave(Int8Array,start+o+6*n,n,3,v=>v/127),
      uv:weave(Uint16Array,start+o+9*n,n,2,v=>v/65535),
      index:new Uint16Array(buffer.slice(start+o+13*n,start+o+13*n+2*i))}))
  }
}

export function parkTruck(w){
  const {truck}=w.survey
  if(!truck)return
  const map=w.texture('/circunvalar/camabaja.webp')
  map.flipY=false
  map.anisotropy=8
  for(const {kind,position,normal,uv,index} of truck.parts){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.BufferAttribute(position,3))
    g.setAttribute('normal',new T.BufferAttribute(normal,3))
    g.setAttribute('uv',new T.BufferAttribute(uv,2))
    g.setIndex(new T.BufferAttribute(index,1))
    g.computeBoundingSphere()
    const m=new T.MeshStandardMaterial({name:'Parked truck '+kind,map:kind==='vidrio'?null:map,...looks[kind]})
    m.onBeforeCompile=shader=>receiveLamps(shader,w)
    const o=new T.Mesh(g,m)
    o.name='Parked truck '+kind
    o.castShadow=kind!=='vidrio'&&kind!=='letrero'
    o.receiveShadow=true
    if(kind==='letrero')o.renderOrder=2
    w.put(o,420,true,160)
  }
}

/** Four sides that a car can run into. */
export function truckWalls(w){
  const box=w.survey.truck?.box
  box?.forEach((a,i)=>w.course.panel(a,box[(i+1)%4],2.4,0,0,'steel'))
}

/** True on the grass under the truck, where nothing should grow. */
export function underTruck({box},x,z){
  const [a,b,,d]=box,ux=b.x-a.x,uz=b.z-a.z,vx=d.x-a.x,vz=d.z-a.z
  const s=((x-a.x)*ux+(z-a.z)*uz)/(ux*ux+uz*uz),t=((x-a.x)*vx+(z-a.z)*vz)/(vx*vx+vz*vz)
  return s>-.15&&s<1.15&&t>-.05&&t<1.05
}
