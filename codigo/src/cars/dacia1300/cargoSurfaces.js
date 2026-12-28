import * as T from 'three'
import {material} from './extSurface.js'

// The random stream is local to the material. Building a new paint scheme
// must never change where a plant grows or how a loose part lands.
export function surfaceGrain(kind){
  const n=256,raw=new Uint8Array(n*n*4)
  let seed=2179
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)-.5
  const field=new Float32Array(n*n)
  for(const period of [32,16,8,4,2]){
    const size=n/period
    const lattice=Float32Array.from({length:size*size},rand)
    for(let i=0;i<field.length;i++){
      const u=(i%n)/period,v=(i>>8)/period,x=Math.floor(u),y=Math.floor(v)
      const next=(x+1)%size,below=(y+1)%size,fx=u-x,fy=v-y
      const a=lattice[y*size+x]*(1-fx)+lattice[y*size+next]*fx
      const b=lattice[below*size+x]*(1-fx)+lattice[below*size+next]*fx
      field[i]+=a*(1-fy)+b*fy
    }
  }
  for(let i=0;i<field.length;i++){
    const x=i%n,y=i>>8,j=i*4
    const edge=Math.min(x,y,n-1-x,n-1-y)
    let grey=222+rand()*22
    if(kind==='paper'){
      const fold=Math.abs(x-95+.15*y+field[i]*1.3)
      grey+=field[i]*17+rand()*19-27*Math.exp(-edge/5)-20*Math.exp(-fold*.42)
      if(rand()>.489)grey-=39
    }else if(kind==='leather'){
      grey+=field[i]*19-26*Math.exp(-Math.abs(field[i])*15)+rand()*28
      grey+=23*Math.exp(-edge/6)
    }else if(kind==='canvas'){
      grey+=field[i]*15+((x&1)===(y&1)?17:-16)
    }else{
      grey+=field[i]*7+20*Math.exp(-edge/8)
      if(edge<6&&field[i]>.7)grey-=54
    }
    raw[j]=raw[j+1]=raw[j+2]=Math.max(0,Math.min(255,grey))
    raw[j+3]=255
  }
  const map=new T.DataTexture(raw,n,n)
  map.name=kind+' grain'
  map.anisotropy=4
  map.generateMipmaps=true
  map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter
  map.colorSpace=T.SRGBColorSpace
  map.needsUpdate=true
  return map
}
export function luggageFinish(name,colour,kind='enamel'){
  const map=surfaceGrain(kind)
  const [roughness,metalness,bumpScale]={
    paper:[.886,.0,.00036],enamel:[.43,.2,.00023],
    leather:[.555,.02,.00056],canvas:[.78,.008,.00047]
  }[kind]
  return material(name,colour,roughness,metalness,{map,bumpMap:map,bumpScale})
}
