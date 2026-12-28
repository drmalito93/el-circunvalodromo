import * as T from 'three'
import {color,point,noise,smooth,random,geometry} from './core.js'
import {valleySide} from '../edges.js'

// Dwarf pine grows from a prostrate leader, then curves up toward the
// light. Three uneven leaders share the root and retain the scanned twigs,
// their depth sections, and the original twig shadowing in the needles.
export function alpinePine(specimen){
  const leaders=[[.42,.82,.59],[2.67,1,.48],[4.4,.74,.72]]
  let span=0,foot=1
  function spread(source,crown){
    const p=[],col=[],uv=[],idx=[]
    const {position,color:tint,uv:st}=source.attributes
    for(const [angle,rise,extent] of leaders){
      const size=p.length/3,cos=Math.cos(angle),sin=Math.sin(angle)
      for(let i=0;i<position.count;i++){
        const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
        const branch=extent*(1-(1-y)**3)
        const a=branch+x*1.12,b=z*1.28+.09*y*y
        const u=cos*a-sin*b,v=sin*a+cos*b
        const h=rise*y*(.36+.64*y)-.01
        span=Math.max(span,Math.hypot(u,v))
        if(crown)foot=Math.min(foot,h)
        p.push(u,h,v)
        const shadow=.58+.52*smooth(.06,.84,h)
        col.push(tint.getX(i)*shadow,tint.getY(i)*shadow,tint.getZ(i)*shadow)
        uv.push(st.getX(i),st.getY(i))
      }
      for(const i of source.index.array)idx.push(size+i)
    }
    return geometry(p,idx,col,uv)
  }
  const wood=spread(specimen.wood,false),crown=spread(specimen.crown,true)
  return {wood,crown,aspect:2.08*span,foot,layered:true,atlas:specimen.atlas}
}

// The upper reaches stay open. Juniper and low pines gather in sheltered
// pockets. Below the local treeline spruce yield to open avalanche runs.
export function treeline(w,plant,reserve){
  const r=random(1367),{track,ground}=w
  const half=track.width*.5
  const site=(s,p,d,side,lower)=>{
    const q=point(p,d*side,0,(r()-.5)*7.89)
    const {x,z}=q
    if(track.gallery&&s>track.gallery[0]-4&&s<track.gallery[1]+4&&d<14)return
    if(s<26&&d<half+5.23||s>track.length-14&&d<half+6.46)return
    if(w.cascade?.clear(x,z,3.8))return
    const y=ground(x,z)
    const slope=Math.hypot(ground(x+1.1,z)-y,ground(x,z+1.1)-y)/1.1
    if(slope>1.16)return
    const gully=noise(z*.028+3*x*.004,y*.01)
    const thicket=noise(x*.068,z*.077)*.6+.4*noise(x*.026,z*.019)
    const lee=noise(x*.18,z*.213)
    const cover=thicket+.21*lee-.25*slope+.081*r()
    const altitude=track.startAltitude+y
    const spruce=1-smooth(1671,1789,altitude+52*(gully-.51))
    if(lower&&spruce<.23)return
    if(d>13&&gully>.41&&spruce>.12&&r()<spruce**.76&&cover>.225){
      const h=1.28+spruce*(3.74+12.81*r())
      if(!reserve(x,z,.67+.097*h))return
      const kind=h<4.2?9:r()<.46?3:r()<.78?10:r()<.45?13:1
      const pigment=color(thicket>.57?0x57674a:0x54645a,.76+.62*r())
      plant(q,kind,h,h*(.78+.49*r()),pigment)
      return
    }
    if(lower||cover<.47||d>71||r()>1-smooth(1911,2070,altitude))return
    const bloom=.49+1.91*(cover-.47)
    const size=.47+bloom*(.47+1.11*r())
    const h=size*(.41+.34*r())
    if(!reserve(x,z,.46+.11*h))return
    const pine=r()<.61
    const kind=pine?15:r()<.51?7:14
    const pigment=pine?(lee>.43?0x485c39:0x5c6e47):lee>.66?0x886532:0x829342
    plant(q,kind,h,size*(.71+.39*r()),color(pigment,(.81+.55*r())*(pine?1.32:1.04)))
  }
  for(let s=-53;s<track.length+95;s+=3.27){
    const p=track.sample(s)
    for(const side of [-1,1])for(let i=0;i<9;i++){
      const d=half+1.89+64*r()**1.95
      site(s,p,d,side,false)
    }
    if(s<1087)for(let i=0;i<15;i++)site(s,p,66+168*r(),valleySide(s),true)
  }
}
