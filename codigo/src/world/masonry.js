import * as T from 'three'
import {color,geometry,point,random} from './core.js'
import {reflectionLayer} from './probe.js'
import {waterLayer} from './wetMirror.js'
import {receiveLamps} from './lamps.js'
import {tagged,bindParts} from './propMotion.js'
import {shadeCanopy} from './canopy.js'

// Small batches follow the local road grade. A detached piece keeps its
// surveyed coordinates until the same rigid body is struck in the solver.
export function stoneBatch(w,name,seed=310){
  const pos=[],ix=[],uv=[],col=[],parts=[]
  const rng=random(seed)
  const P=(s,d,y)=>point(w.track.sample(s),d,y)
  const vertex=(p,u,v,c)=>{
    const i=pos.length/3
    pos.push(p.x,p.y,p.z)
    uv.push(u,v)
    col.push(c.r,c.g,c.b)
    return i
  }
  function quad(a,b,c,d,light=1,scale=3.6,tone=0xffffff){
    const corners=[a,b,c,d].map(p=>p.isVector3?p:P(...p))
    const [A,B,C,D]=corners
    const u=rng(),v=rng()
    const du=(A.distanceTo(B)+D.distanceTo(C))*.5/scale
    const dv=(A.distanceTo(D)+B.distanceTo(C))*.5/scale
    const start=pos.length/3
    for(const [j,p] of corners.entries()){
      const gain=typeof light==='number'?light:light[j]
      vertex(p,u+((j===1||j===2)?du:0),v+(j>1?dv:0),color(tone,gain))
    }
    ix.push(start,start+1,start+2,start,start+2,start+3)
  }
  // Opposite faces of a possibly skewed stone, in corresponding order.
  function block(a,b,light=1,scale=3.6,tone=0xffffff,part){
    const start=pos.length
    quad(...a,light,scale,tone)
    quad(...b.slice().reverse(),light,scale,tone)
    for(let i=0;i<4;i++){
      const j=(i+1)%4
      quad(a[j],a[i],b[i],b[j],light,scale,tone)
    }
    if(part)tagged({parts},part,start,pos.length)
  }
  function slab(a,b,x,z,y,h,light,scale,tone,part){
    const coords=s=>[[s,x,y],[s,z,y],[s,z,h],[s,x,h]]
    block(coords(a),coords(b),light,scale,tone,part)
  }
  function finish(mat,range=221,obstacle=true){
    if(!pos.length)return
    const mesh=new T.Mesh(geometry(pos,ix,col,uv),mat)
    if(parts.length)bindParts(mesh,{parts})
    mesh.name=name
    mesh.castShadow=mesh.receiveShadow=mesh.userData.obstacle=obstacle
    mesh.layers.enable(reflectionLayer)
    mesh.layers.enable(waterLayer)
    w.put(mesh,range,false,165)
    return mesh
  }
  return {P,vertex,quad,block,slab,ix,finish}
}

// The portable build replaces complete asset literals. Constructing a
// filename at runtime would ask the browser for a separate file at Bicaz.
const faces={
  concrete_layers:'/ground/concrete_layers_diff.webp',
  old_stone_wall:'/ground/old_stone_wall_diff.webp',
  marble_cliff_06:'/ground/marble_cliff_06_diff.webp'
}
export function masonry(w,key='concrete_layers'){
  const mat=new T.MeshStandardMaterial({
    side:T.DoubleSide,roughness:.88,vertexColors:true,
    map:w.texture(faces[key]),
    normalMap:w.texture('/ground/concrete_layers_nor_gl.webp',true),
    normalScale:new T.Vector2(.65,.65)
  })
  mat.onBeforeCompile=shader=>{
    receiveLamps(shader,w,1.3)
    shadeCanopy(shader,w,.61)
  }
  return mat
}
