import * as T from 'three'
import {color,point,random,TAU,geometry} from './core.js'
import {bindParts,tagged} from './propMotion.js'
import {receiveLamps} from './lamps.js'
import {shadeCanopy} from './canopy.js'
import {reflectionLayer} from './probe.js'

// A loose edge of stalks, a rolled end and two depressed bands of twine.
// These live in the same batches as the field but move independently.
function roll(batch,centre,base,radius,half,heading,r,object){
  const {pos,idx,col,uv}=batch,start=pos.length
  const c=Math.cos(heading),s=Math.sin(heading),rings=24
  const ground=base+radius-.075
  const tone=color(r()<.59?0xffe6ad:0xfff0c4,1.08+.41*r())
  function add(x,y,z,shade,u,v){
    pos.push(centre.x+c*x-s*z,ground+y,centre.z+s*x+c*z)
    const light=shade*(.31+.69*Math.min(1,1+y/radius+.028))
    col.push(tone.r*light,tone.g*light,tone.b*light)
    uv.push(u,v)
  }
  const ends=[[-1,.012,.51],[-1,.42,.71],[-1,.83,.96],[-1,.968,.9],
    [-.94,1,1.06],[-.66,1,.97],[-.64,.985,.61],[-.615,1,1.02],
    [.615,1,.99],[.64,.985,.61],[.66,1,.98],[.94,1,1.08],
    [1,.968,.96],[1,.83,1.02],[1,.42,.81],[1,.012,.48]]
  for(let j=0;j<ends.length;j++){
    const [side,t,lum]=ends[j]
    for(let i=0;i<=rings;i++){
      const a=i%rings*TAU/rings,n=pos.length/3,h=radius*t*(1+.012*Math.sin(5*a+11*t)+.014*Math.cos(8*a+side))
      const face=Math.abs(side)===1
      const x=h*Math.cos(a),y=h*Math.sin(a),z=half*side+Math.sin(11*a+side*7)*.016
      add(x,y,z,lum*(.95+.13*r()),face?i/rings*3:z/radius,face?t*2.:i/rings*4)
      if(j&&i){
        const k=n-1-rings
        idx.push(n-1,n,k-1,k-1,n,k)
      }
    }
  }
  for(let i=0;i<114;i++){
    const a=TAU*r(),sn=Math.sin(a),cs=Math.cos(a),k=pos.length/3
    const z=(r()*2-1)*half,v=r(),u=r(),straw=.032+r()*.099
    add(radius*cs,radius*sn,z,.95,u,v)
    add((radius+straw*.59)*cs+sn*straw,(radius+straw*.59)*sn-cs*straw,z+r()*.06-.03,1.17,u+.012,v+.135)
    add(radius*cs,radius*sn,z+.021,.86,u+.02,v)
    idx.push(k,k+1,k+2)
  }
  tagged(batch,object,start,pos.length)
}

export function strawBales(w,map){
  const r=random(83712),groups=new Map()
  const mat=new T.MeshLambertMaterial({map,vertexColors:true,bumpMap:map,bumpScale:.0026,side:T.DoubleSide})
  mat.onBeforeCompile=shader=>{
    receiveLamps(shader,w)
    shadeCanopy(shader,w,.31)
  }
  const bales=w.bales=[]
  function place(p,side,d){
    const q=point(p,d*side,0,9*r()-4.5)
    const {x,z}=q
    if(w.nearest(x,z).d<6.55||w.control?.clear(x,z,1.5))return
    const y=w.ground(x,z)
    if(y<w.waterLevel+2.6||Math.hypot(w.ground(x+1,z)-y,w.ground(x,z+1)-y)>.29)return
    if(bales.some(b=>(b.x-x)**2+(b.z-z)**2<12))return
    const sid=Math.floor(p.s/116)
    if(!groups.has(sid))groups.set(sid,{pos:[],idx:[],col:[],uv:[]})
    const radius=.688+r()*.145,half=.594+.12*r()
    const heading=1.84+.5*Math.sin(z*.014)+.27*r()
    const o=w.course?.box({x,y,z},radius*2,half*2,radius*1.94,heading,'bale',163+64*r(),2730)
    bales.push({x,y,z,radius,heading,id:o?.id})
    roll(groups.get(sid),q,y,radius,half,heading,r,o)
  }
  for(const [a,b,side] of [[85,498,-1],[162,789,1],[506,807,-1],[1340,1513,1],[2243,2413,-1],[2470,2720,1]]){
    for(let s=a;s<=b;s+=17+r()*27){
      const p=w.track.sample(s)
      if(r()<.63)place(p,side,7.86+7.13*r())
      for(let d=20+r()*18;d<138;d+=16+r()*25)if(r()>.16)place(p,side,d)
    }
  }
  for(const group of groups.values()){
    const g=geometry(group.pos,group.idx,group.col,group.uv)
    const mesh=new T.Mesh(g,mat)
    mesh.name='Bundled straw'
    mesh.castShadow=mesh.receiveShadow=mesh.userData.obstacle=true
    mesh.layers.enable(reflectionLayer)
    bindParts(mesh,group)
    w.put(mesh,462,false,205)
  }
}
