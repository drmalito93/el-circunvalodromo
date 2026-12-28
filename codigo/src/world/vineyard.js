import * as T from 'three'
import {color,point,geometry,random,noise,TAU} from './core.js'
import {receiveLamps} from './lamps.js'
import {tagged,bindParts} from './propMotion.js'
import {shadeCanopy} from './canopy.js'
import {reflectionLayer} from './probe.js'

// A short run of vine along the wire. Put the dark old leaves under
// the younger ones. Serrations and five radial veins survive up close,
// while the larger gaps at the top still show through at a distance.
function grapeLeaves(){
  const width=512,height=256,r=random(751),pixels=new Uint8Array(width*height*4)
  for(let n=0;n<435;n++){
    const u=(width-68)*r()+34,v=height*(.18+.65*(r()+r())*.5)
    const size=12+19*r(),phase=r()*TAU
    const light=(.55+.45*r())*(.6+.58*n/435)*(.5+v/height)
    for(let j=-Math.ceil(size);j<=size;j++)for(let i=-Math.ceil(size);i<=size;i++){
      const x=Math.floor(u+i),y=Math.floor(v+j)
      const a=Math.atan2(j,i)+phase
      const d=Math.hypot(i,j)/size
      const lobe=Math.cos(5*a)
      const edge=.755+.14*lobe+.063*Math.cos(2*a)+.034*Math.cos(28*a)
      if(d>edge)continue
      const midrib=lobe>.976&&d<edge*.92
      const value=light*(.6+.32*d+(midrib?.34:0)+.17*r()+.15*lobe)
      const k=(y*width+x)*4
      pixels[k]=Math.min(255,158*value)
      pixels[k+1]=Math.min(255,182*value)
      pixels[k+2]=Math.min(255,66*value)
      pixels[k+3]=255
    }
  }
  const map=new T.DataTexture(pixels,width,height)
  map.colorSpace=T.SRGBColorSpace
  map.generateMipmaps=true
  map.minFilter=T.LinearMipmapLinearFilter
  map.magFilter=T.LinearFilter
  map.needsUpdate=true
  return map
}
function leaves(group,o,origin,tangent,width,rise,lean,tint){
  const first=group.pos.length,k=first/3
  for(const [x,y] of [[-1,0],[1,0],[-1,1],[1,1]]){
    const p=origin.clone().addScaledVector(tangent,width*.5*x)
    p.y+=y*rise
    p.x-=tangent.z*lean*y
    p.z+=tangent.x*lean*y
    group.pos.push(p.x,p.y,p.z)
    const l=y?1.62:.77
    group.col.push(l*tint.r,l*tint.g,l*tint.b)
    group.uv.push((x+1)*.5,y)
  }
  group.idx.push(k,k+1,k+2,k+2,k+1,k+3)
  tagged(group,o,first,group.pos.length)
}
const lift=(p,h)=>p.clone().setY(p.y+h)
function plot(w,mat,zone,r){
  const {p,side,width,rows,begin,pitch,sections}=zone
  const m=w.details,group={pos:[],idx:[],col:[],uv:[]}
  const angle=p.heading
  const tangent=new T.Vector3(Math.cos(angle)*side,0,Math.sin(angle)*side)
  const n=new T.Vector3(-tangent.z,0,tangent.x)
  for(let i=0;i<rows;i++){
    const s=i*pitch-width*.5
    let prev=null
    const start=begin+1.24*r(),young=i%7===5
    for(let j=0;j<=sections;j++){
      const q=point(p,(start+4.3*j)*side,0,s)
      q.y=w.ground(q.x,q.z)
      if(prev){
        const o=w.course.panel(prev,q,1.51,25+8*r(),783)
        w.vines.pieces.push(o)
        m.active=o
        const post=(at,thick)=>{
          const a=lift(at,1.61+.28*r()).addScaledVector(n,.13*r()-.065)
          m.beam(lift(at,-.18),a,thick,thick,color(0xb79b76,.63+.44*r()))
        }
        post(prev,j===1?.108:.079)
        if(j===sections)post(q,.108)
        for(const h of [.72,1.3])m.beam(lift(prev,h),lift(q,h),.017,.017,0x645240)
        for(let l=0;l<4;l++){
          if(r()<(young?.19:.035))continue
          const at=prev.clone().lerp(q,(l+.44+r()*.26)*.25)
          const b=lift(at,.75).addScaledVector(n,.37*r()-.19)
          m.beam(lift(at,-.011),b,.055,.051,0x48301c)
          const tone=noise(at.x*.114,at.z*.089)
          const tint=color(tone<.29?0xd4e6ab:tone<.56?0xffffe8:0xffe398,.87+.68*r())
          const h=(young?1.21:1.55)*(.79+.44*r())
          const root=lift(b,-.491)
          for(const k of [-1,1]){
            leaves(group,o,root.clone().addScaledVector(n,k*.264),
              tangent,1.68,h,k*(.17+.28*r()),tint)
          }
          leaves(group,o,root,n,1.53,h*.96,.26*(r()-.5),tint)
        }
        m.active=null
      }
      prev=q
    }
  }
  const mesh=new T.Mesh(geometry(group.pos,group.idx,group.col,group.uv),mat)
  mesh.name='Vineyard • '+p.s
  mesh.castShadow=mesh.receiveShadow=mesh.userData.obstacle=true
  mesh.layers.enable(reflectionLayer)
  bindParts(mesh,group)
  w.put(mesh,397,false,92)
}
export function growVines(w){
  const r=random(18342)
  const mat=new T.MeshLambertMaterial({
    vertexColors:true,map:grapeLeaves(),alphaTest:.32,side:T.DoubleSide
  })
  mat.onBeforeCompile=shader=>{
    receiveLamps(shader,w)
    shadeCanopy(shader,w,.57)
  }
  mat.customProgramCacheKey=()=>'vineyard'
  // Straight rows, aligned to the field and independent of the bends.
  // Leave the spectator area and escape paths clear beside the first one.
  const beds=[[1910,1,39,13,9],[2096,-1,35,8.6,8],[2104,1,32,8.1,10]].map(
    ([s,side,rows,begin,sections])=>{
      const p=w.track.sample(s),pitch=2.69
      return {p,side,rows,pitch,width:pitch*(rows-1),begin,sections,
        u:Math.cos(p.heading),v:Math.sin(p.heading)}
    })
  w.vines={pieces:[],inside(x,z,pad=0){
    return beds.some(({p,side,width,begin,sections,u,v})=>{
      const dx=x-p.x,dz=z-p.z
      if(Math.abs(dx*v-dz*u)>width*.5+pad+.64)return false
      const d=side*(dx*u+dz*v)
      return d>=begin-pad&&d<=begin+sections*4.3+.66+pad
    })
  }}
  for(const bed of beds)plot(w,mat,bed,r)
}
