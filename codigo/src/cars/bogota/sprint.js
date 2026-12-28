import * as T from 'three'
import {canvasMap} from '../dacia1300/cabParts.js'

// Grey tweed with a faint check, as on the seats and doors of the Sprint.
function tweed(){
  if(typeof document==='undefined')return null
  const map=canvasMap(256,256,(c,w,h)=>{
    c.fillStyle='#8a8c94';c.fillRect(0,0,w,h)
    let seed=11
    const chance=()=>(seed=seed*16807%2147483647)/2147483647
    for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4){
      const v=112+Math.floor(chance()*38)+((x+y)/4%2?10:0)
      c.fillStyle=`rgb(${v},${v+1},${v+7})`;c.fillRect(x,y,4,4)
    }
    c.fillStyle='rgba(38,40,48,.12)'
    for(const k of [0,128]){c.fillRect(k,0,44,h);c.fillRect(0,k,w,44)}
  })
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.anisotropy=8
  return map
}
/** The packed model has no texture coordinates: lay the cloth on by position.
 *  rgb is the tone that reglas.py gives the seats, size the metres per tile. */
export function layCloth(groups,rgb,weave,size=.11){
  const cloth=new T.Color().setRGB(...rgb.map(v=>v/255),T.SRGBColorSpace)
  for(const part of groups.interior.children){
    const m=part.material
    if(m.name!=='Car interior'||Math.abs(m.color.r-cloth.r)+Math.abs(m.color.b-cloth.b)>1e-3)continue
    const at=part.geometry.attributes.position,n=part.geometry.attributes.normal,uv=new Float32Array(at.count*2)
    for(let i=0;i<at.count;i++){
      const door=Math.abs(n.getX(i))>.8
      uv[2*i]=(door?at.getZ(i):at.getX(i))/size
      uv[2*i+1]=(door?at.getY(i):at.getY(i)-at.getZ(i))/size
    }
    part.geometry.setAttribute('uv',new T.BufferAttribute(uv,2))
    m.map=weave()
    m.roughness=.96
    if(m.map)m.color.set(0xffffff)
  }
}
export const sprintCloth=groups=>layCloth(groups,[118,120,128],tweed)
