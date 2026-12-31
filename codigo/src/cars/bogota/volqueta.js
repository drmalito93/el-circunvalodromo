import * as T from 'three'
import {group,mesh,block,batch,tube,surface,canvasMap} from '../dacia1300/cabParts.js'
import {finishes,doorCard,gaiter,pad,pedals,visors} from './upholstery.js'
import {common} from './interior.js'
import {beacons} from './camabaja.js'
import {chokeSwitch} from './chokeSwitch.js'
import {dieselSmoke} from './dieselSmoke.js'
import {dash,lever} from './buseta.js'
import {windscreenName} from './adornos.js'
import {virginCard} from './busetaCharms.js'
import {sticker,tailgate} from './volquetaLetters.js'

// The Chevrolet C70 dump truck, in homage to Toreto. tools/carros/modelar/
// volqueta.py draws it. Here it gets its cabin, its lettering, the beacon and
// the twin tyres behind. The dash is the one of the buseta, moved back.
// The cab has the measures of the C/K pickups.
const {PI,sin,cos,min}=Math
const FLOOR=.875,HALF=.912,BACK=-.140

/** Capitals along the beam at the foot of the tailgate. */
function slogan(groups,colour){
  // The letters are 860 units tall, and stand on the line.
  const wide=2.06,tall=.195,cap=860,map=typeof document==='undefined'?null:canvasMap(2048,194,(c,w,h)=>{
    c.fillStyle='#000';c.fillRect(0,0,w,h);c.fillStyle='#fff'
    const k=w*.985/tailgate.wide,up=min(k,h*.88/cap)
    c.translate((w-tailgate.wide*k)/2,(h+cap*up)/2);c.scale(k,up)
    c.fill(new Path2D(tailgate.path))
  })
  if(map){map.colorSpace=T.NoColorSpace;map.anisotropy=16}
  const o=mesh(groups.carroceria,new T.PlaneGeometry(wide,tall),new T.MeshStandardMaterial({name:'Tailgate name',color:colour,alphaMap:map,transparent:true,depthWrite:false,roughness:.45,
    polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),0,1.3425,2.9165)
  o.name='letrero compuerta'
  o.renderOrder=1
}
function bench(o,m){
  // One seat from door to door, on a box, with a plain back against the wall.
  block(o,m.wall,1.62,.26,.40,0,FLOOR+.13,-.425,.01)
  pad(o,m.vinyl,[1.74,.15,.50],{r:.05,crown:.010,channels:17},0,FLOOR+.325,-.455,.07)
  const back=group(o,0,FLOOR+.37,-.22,.10)
  pad(back,m.vinyl,[1.74,.12,.56],{r:.045,crown:.008,channels:17},0,.29,0,-PI/2)
}
export function volquetaCabin(groups,make,entry,spec){
  const m=finishes({...common(),dash:{color:0x17181a,roughness:.72},lower:{color:0xb9b19c,roughness:.55},wall:{color:0x24282a,roughness:.9},floor:{color:0x201f1e,roughness:.95},
    chrome:{color:0xd5d8da,roughness:.16,metalness:.92},copper:{color:0xc3c6c9,roughness:.2,metalness:.88},ivory:{color:0xe6dfc8,roughness:.5},face:{color:0x2b2c2e,roughness:.4},
    vinyl:{color:0x4b2b1e,roughness:.45},cloth:{color:0x5b3727,roughness:.5},roof:{color:0xb5ad9a,roughness:.9},
    amber:{color:0xff9a1c,emissive:0xff7a00,emissiveIntensity:.7},red:{color:0xd2251c,emissive:0xc01208,emissiveIntensity:.4}})
  const o=group(groups.interior),front=group(o,0,0,1.34)
  front.scale.x=.92
  dash(front,m)
  block(o,m.floor,1.86,.03,1.22,0,FLOOR-.015,-.71,.004)
  // Shelf between the dash and the foot of the screen.
  surface(o,m.dash,24,1,(u,v)=>{
    const s=2*u-1,q=Math.abs(s)**2.4
    return v?[s*.925,1.697-.022*q,-1.327+.085*q]:[s*.912,1.592,-1.10]
  })
  for(const s of [-1,1])block(o,m.wall,.014,.74,.40,s*.918,1.25,-1.22,0)
  pedals(o,m,-.475,1.03,-.99)
  tube(o,m.black,.030,[[-.475,1.55,-.85],[-.475,1.38,-.99],[-.475,.93,-1.11]],8,14)
  for(const [x,y] of [[-.615,1.575],[-.35,1.57]])tube(o,m.black,.0055,[[-.475,1.56,-.86],[x,y,-.83]],1,8)
  // Raised floor over the gearbox, with the boot of the lever.
  pad(o,m.floor,[.46,.10,.62],{r:.045,crown:.01},-.02,FLOOR+.02,-1.00)
  gaiter(o,m,-.04,FLOOR+.002,-.81,.085,.075)
  bench(o,m)
  for(const s of [-1,1])doorCard(o,m,{s,x:HALF,top:1.655,low:FLOOR+.01,from:-1.10,to:-.24,lean:.004,speaker:false})
  // Lining of the back wall, under the window and beside it.
  block(o,m.vinyl,1.72,.80,.012,0,FLOOR+.42,BACK+.03,.004)
  visors(o,m,{x:.36,y:2.215,z:-.75,wide:.42,tilt:-.12})
  batch(o)
  for(const part of o.children){
    part.name='interior '+part.material.name
    part.castShadow=part.receiveShadow=true
  }
  // Wedged into the rubber of the screen, in the driver's corner.
  virginCard(o,[-.655,1.790,-1.187],[-.64,.10,.05])
  chokeSwitch(groups.interior,[-.109,1.547,-.977],-.18)
  lever(groups,m,spec)
  slogan(groups,entry.letters??'#f4f2ea')
  windscreenName(groups,{name:sticker.path,scale:.35,left:.05,at:[0,2.121,-1.011],facing:[0,.598,-.801],size:[1.12,.28]})
}

/** Beacon over the cab and marker lamps, for the outside only. */
export function volquetaEquip(shell){
  const spin=beacons(shell,[.42,2.242,-.70],[0],false),smoke=dieselSmoke(shell,[1.137,2.935,.15],3150,{pull:0}),lamps=new Set()
  shell.traverse(o=>{if(o.material?.name==='Car direccional')lamps.add(o.material)})
  return (view,lit)=>{
    smoke(view)
    spin(view.rainClock??performance.now()/1000,min(1,lit))
    for(const m of lamps)m.emissiveIntensity=.12+1.5*min(1,lit)
  }
}
/** Twin tyres behind. The outer disc there is dished, not domed. */
let polished=null,dark=null
export function volquetaTwin(rolling,wheel){
  const inner=wheel.clone()
  inner.position.x-=.29
  rolling.add(inner)
  const rims=rolling.children.filter(o=>o.material?.name==='Car rin')
  for(const o of rims)o.visible=false
  if(!rims.length)return
  polished??=new T.MeshStandardMaterial({name:'Car rin',color:0xb9bcc0,roughness:.28,metalness:.8,side:T.DoubleSide})
  dark??=new T.MeshStandardMaterial({name:'Car rin',color:0x101011,roughness:.7})
  const lathe=points=>{
    const o=mesh(rolling,new T.LatheGeometry(points.map(([r,x])=>new T.Vector2(r,x)),48).rotateZ(-PI/2),polished)
    o.castShadow=o.receiveShadow=true
  }
  lathe([[.262,-.10],[.250,-.06],[.246,.03],[.250,.08],[.262,.104],[.279,.112],[.284,.104]])
  lathe([[.248,.020],[.238,-.030],[.212,-.056],[.122,-.062],[.110,-.040],[.104,.050],[.086,.072],[0,.076]])
  for(let i=0;i<10;i++){
    const a=i*PI/5
    mesh(rolling,new T.CircleGeometry(.021,18),dark,-.0565,cos(a)*.190,sin(a)*.190,0,PI/2)
    mesh(rolling,new T.CylinderGeometry(.010,.012,.034,8),polished,-.046,cos(a+PI/10)*.142,sin(a+PI/10)*.142,0,0,PI/2)
  }
}
