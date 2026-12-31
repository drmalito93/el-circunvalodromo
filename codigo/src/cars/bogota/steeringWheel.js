import * as T from 'three'
import {aveoWheel} from './aveoCabin.js'
import {group,mesh,block,batch,canvasMap} from '../dacia1300/cabParts.js'
import {w123Wheel} from './w123.js'
import {picantoWheel} from './picanto.js'
import {periodWheel} from './periodWheels.js'
import {bowtie} from './badges.js'

// The gloves close on a rim of this radius, measured from the Dacia's crew.
const reach=.19
// Varnished wood: long uneven grain that runs round the rim.
function grain(){
  if(typeof document==='undefined')return null
  const map=canvasMap(1024,128,(c,w,h)=>{
    c.fillStyle='#8d4a1f';c.fillRect(0,0,w,h)
    let seed=7
    const chance=()=>(seed=seed*16807%2147483647)/2147483647
    for(let i=0;i<150;i++){
      const y=chance()*h,wave=2+chance()*5,turns=1+Math.floor(chance()*3),shift=chance()*7
      c.strokeStyle=chance()<.6?`rgba(58,24,8,${.12+chance()*.3})`:`rgba(206,128,62,${.1+chance()*.22})`
      c.lineWidth=.6+chance()*2.6
      c.beginPath()
      for(let x=0;x<=w;x+=16)c.lineTo(x,y+wave*Math.sin(x/w*2*Math.PI*turns+shift))
      c.stroke()
    }
  })
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.repeat.set(3,1)
  return map
}
// Sports wheel of the sixties: a wooden rim with rivets, or a black one, three polished spokes
// with round holes and a black horn push in a bright ring.
function spokedWheel(part,grip,pad,metal,rim){
  const wood=rim??new T.MeshPhysicalMaterial({name:'Car wheel wood',color:typeof document==='undefined'?0x7a4020:0xd9c6b8,map:grain(),roughness:.36,clearcoat:.9,clearcoatRoughness:.12})
  const polished=new T.MeshStandardMaterial({name:'Car wheel spokes',color:0xc9ccd0,roughness:.24,metalness:.85})
  const middle=reach-grip
  mesh(part,new T.TorusGeometry(middle,grip,16,96),wood)
  // The metal ring that the wood is riveted to shows on the inside.
  mesh(part,new T.TorusGeometry(middle-grip*.93,.0022,8,96),polished)
  for(let i=0;i<18&&!rim;i++){
    const a=(i+.5)*Math.PI/9
    mesh(part,new T.SphereGeometry(.0026,10,6),polished,middle*Math.cos(a),middle*Math.sin(a),grip*.93)
  }
  for(const turn of [0,Math.PI,-Math.PI/2]){
    const s=new T.Shape(),end=middle-grip*.7
    s.moveTo(.03,-.021);s.lineTo(end-.02,-.0135);s.quadraticCurveTo(end-.004,-.014,end,-.024)
    s.lineTo(end,.024);s.quadraticCurveTo(end-.004,.014,end-.02,.0135);s.lineTo(.03,.021);s.closePath()
    for(const [x,r] of [[.072,.0092],[.097,.008],[.12,.0068]]){
      const hole=new T.Path()
      hole.absarc(x,0,r,0,2*Math.PI,true)
      s.holes.push(hole)
    }
    const g=new T.ExtrudeGeometry(s,{depth:.0032,bevelEnabled:true,bevelSize:.0007,bevelThickness:.0007,bevelSegments:2,curveSegments:16})
    // Slightly dished: the hub sits behind the rim.
    const at=g.attributes.position
    for(let i=0;i<at.count;i++)at.setZ(i,at.getZ(i)-.0016-.016*(1-Math.min(1,Math.max(0,(at.getX(i)-.045)/(end-.045)))))
    g.computeVertexNormals()
    mesh(part,g,polished,0,0,0,0,0,turn)
  }
  mesh(part,new T.CylinderGeometry(.047,.05,.012,40),polished,0,0,-.014,Math.PI/2)
  for(let i=0;i<6;i++)mesh(part,new T.CylinderGeometry(.0032,.0032,.003,6),pad,.0405*Math.cos(i*Math.PI/3+.5),.0405*Math.sin(i*Math.PI/3+.5),-.0068,Math.PI/2)
  mesh(part,new T.TorusGeometry(.0305,.0028,10,40),metal,0,0,-.006)
  mesh(part,new T.SphereGeometry(.03,32,10,0,2*Math.PI,0,Math.PI/2),pad,0,0,-.008,Math.PI/2).scale.set(1,.36,1)
}
// The Chevrolet mark, in relief on the pad unless it is a badge of its own.
function crest(part,{tie:[width,x,y,z],relief}){
  const mark=bowtie(width)
  mark.position.set(x,y,z)
  mark.scale.z=.5
  if(relief)mark.material=relief
  part.add(mark)
}
function finish(o,part){
  batch(part)
  for(const m of part.children)m.castShadow=m.receiveShadow=true
  return o
}
/** A wheel lying flat on its own axis, so it turns about local Z. */
export function steeringWheel({style='modern',grip=.0145,trim}={}){
  const o=new T.Group()
  o.name='volante'
  if(style==='aveo')return aveoWheel(o)
  if(style==='picanto'||style==='picantogt')return picantoWheel(o,style==='picantogt')
  const part=group(o)
  const own=periodWheel(part,style,reach,trim)
  if(own){
    if(own.tie)crest(part,own)
    return finish(o,part)
  }
  const dark=style!=='modern'
  const skin=new T.MeshStandardMaterial({name:'Car wheel rim',color:dark?0x1c1c1f:0x2d2e32,roughness:dark&&style!=='w123'?.34:.6})
  const pad=new T.MeshStandardMaterial({name:'Car wheel hub',color:style==='modern'?0x3b3c41:0x26262a,roughness:.7})
  const metal=new T.MeshStandardMaterial({name:'Car wheel badge',color:0xb9bcc0,roughness:.28,metalness:.8})
  if(style==='wood'||style==='sport')spokedWheel(part,grip,pad,metal,style==='sport'?skin:null)
  else mesh(part,new T.TorusGeometry(reach-grip,grip,12,64),skin)
  if(style==='w123')w123Wheel(part,{skin,pad,metal})
  else if(style==='classic'){
    // Two flat spokes and a round horn push.
    for(const s of [-1,1])block(part,pad,.15,.034,.008,s*.105,-.012,-.012,.003,0,s*.1,s*.1)
    mesh(part,new T.CylinderGeometry(.043,.055,.034,32),pad,0,-.006,-.012,Math.PI/2)
    mesh(part,new T.CylinderGeometry(.017,.017,.004,24),metal,0,-.006,.007,Math.PI/2)
  }else if(style==='modern'){
    // Air bag era: a deep pad, two broad arms and a lower one.
    block(part,pad,.17,.112,.042,0,-.012,-.014,.02)
    for(const s of [-1,1])block(part,pad,.1,.05,.018,s*.128,.002,-.012,.007,0,s*.12,s*-.08)
    block(part,pad,.062,.1,.018,0,-.112,-.014,.007,.12)
    mesh(part,new T.CylinderGeometry(.016,.016,.004,24),metal,0,-.004,.008,Math.PI/2)
  }
  mesh(part,new T.CylinderGeometry(.03,.036,.16,20),pad,0,0,-.1,Math.PI/2)
  return finish(o,part)
}
