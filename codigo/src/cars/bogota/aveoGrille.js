import * as T from 'three'
import {surface,canvasMap} from '../dacia1300/cabParts.js'

// Grille of the Aveo Family, in the opening that the source model leaves in the
// nose: a satin black rim, honeycomb behind it and one flat chrome bar across
// the middle, which carries the bow tie. After Juan's photograph of a silver car.
// Edge of the opening at each half width, measured on the packed body.
const edge=[[0,.613,.749],[.06,.6135,.7485],[.12,.616,.7475],[.18,.621,.746],[.24,.633,.7445],[.27,.6415,.7435],
  [.3,.653,.7415],[.33,.67,.7385],[.35,.694,.7335],[.358,.708,.729],[.365,.7185,.7195]]
const tip=.365
function between(x,side){
  const a=Math.min(tip,Math.abs(x)),i=Math.max(1,edge.findIndex(e=>e[0]>=a)),[p,q]=[edge[i-1],edge[i]]
  return p[side]+(q[side]-p[side])*(a-p[0])/(q[0]-p[0])
}
// The nose leans back towards the bonnet. Depth of its skin at the opening.
const slope=.54
const skin=(x,y)=>-1.986-(.747-y)*slope+.01*(x/tip)**4
const bar=[.673,.704]
/** Middle of the bar and its lean, for the bow tie. */
export const aveoBowtie={width:.142,at:[0,.6885,skin(0,.6885)-.0035,-Math.atan(slope)]}

function honeycomb(){
  if(typeof document==='undefined')return null
  const map=canvasMap(96,56,(c,w,h)=>{
    c.fillStyle='#050506';c.fillRect(0,0,w,h)
    c.strokeStyle='#3a3c41';c.lineWidth=7
    const r=w/3
    for(const [x,y] of [[0,0],[w,0],[0,h],[w,h],[w/2,h/2]]){
      c.beginPath()
      for(let i=0;i<6;i++)c.lineTo(x+r*Math.cos(i*Math.PI/3),y+h/2*Math.sin(i*Math.PI/3)/Math.sin(Math.PI/3))
      c.closePath();c.stroke()
    }
  })
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.anisotropy=8
  return map
}

export function aveoGrille(groups,make){
  const {carroceria}=groups,black=make('negro',0x1b1c1f),chrome=make('cromo',0xd3d6da)
  // Inside the opening nothing shines: the sky would light it up at a slant.
  const matte=(name,color,map=null)=>new T.MeshLambertMaterial({name:'Car '+name,color,map,side:T.DoubleSide})
  const comb=honeycomb(),mesh=matte('grille',comb?0xffffff:0x141416,comb),throat=matte('grille throat',0x0b0b0c)
  const add=(material,...shape)=>{
    const o=surface(carroceria,material,...shape)
    o.name='carroceria '+material.name
    o.castShadow=o.receiveShadow=true
    return o
  }

  // Honeycomb, set back from the skin and a little wider than the opening.
  const back=add(mesh,48,8,(u,v)=>{
    const x=(u*2-1)*(tip+.004),y=between(x,1)-.006+(between(x,2)-between(x,1)+.012)*v
    return [x,y,skin(x,y)+.024]
  })
  const p=back.geometry.attributes.position,uv=new Float32Array(p.count*2)
  for(let i=0;i<p.count;i++)uv.set([p.getX(i)/.021,p.getY(i)/.0105],i*2)
  back.geometry.setAttribute('uv',new T.BufferAttribute(uv,2))

  // Rim: a rounded section swept around the opening, then in to the honeycomb.
  const path=new T.CatmullRomCurve3([
    ...edge.map(([x,low])=>[x,low]),...edge.slice(0,-1).reverse().map(([x,,high])=>[x,high]),
    ...edge.slice(1).map(([x,,high])=>[-x,high]),...edge.slice(1,-1).reverse().map(([x,low])=>[-x,low])
  ].map(([x,y])=>new T.Vector3(x,y,0)),true,'centripetal')
  // Distance in from the edge and depth behind the skin.
  const section=[[-.003,.006],[-.002,-.0005],[.0005,-.0035],[.0035,-.0045],[.0065,-.003],[.008,.001]]
  const sweep=(material,rows)=>add(material,160,rows.length-1,(u,v)=>{
    const at=path.getPointAt(u%1),along=path.getTangentAt(u%1),[into,depth]=rows[Math.round(v*(rows.length-1))]
    const x=at.x-along.y*into,y=at.y+along.x*into
    return [x,y,skin(x,y)+depth]
  })
  sweep(black,section)
  sweep(throat,[[.008,.001],[.0085,.028]])

  // The bar runs from rim to rim, so its ends follow the curve of the opening.
  const reach=y=>{
    let near=0,far=tip
    for(let i=0;i<24;i++){
      const x=(near+far)/2
      if(between(x,1)<y)near=x;else far=x
    }
    return near-.004
  }
  const face=[[0,.02],[0,.001],[.05,-.0015],[.3,-.003],[.7,-.003],[.95,-.0015],[1,.001],[1,.02]]
  add(chrome,48,face.length-1,(u,v)=>{
    const [rise,depth]=face[Math.round(v*(face.length-1))],y=bar[0]+(bar[1]-bar[0])*rise,x=(u*2-1)*reach(y)
    return [x,y,skin(x,y)+depth]
  })
}
