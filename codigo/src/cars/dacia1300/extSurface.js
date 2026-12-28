import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

export const pi = Math.PI
export const tau = pi * 2
export const mix = (a,b,t) => a + (b-a)*t
export const clamp = n => Math.min(1,Math.max(0,n))
export const smooth = n => clamp(n)**2*(3-2*clamp(n))
export const seq = (n,from=0,to=1) => Array.from({length:n+1},(_,i)=>mix(from,to,i/n))
const vec = p => new THREE.Vector3(...p)

export function material(name,color,roughness=.45,metalness=0,params={}) {
  return new THREE.MeshStandardMaterial({name,color,roughness,metalness,side:THREE.DoubleSide,...params})
}

// A long unbroken quad can bridge a large dent and poke through the skin.
// Leave the edge fillet alone and add stations only along the flat spans.
// The front valance and the radiator in particular need to fold together.
function pressedBox(size,bevel,pitch){
  const radius=Math.min(bevel,Math.min(...size)*.5)
  const core=size.map(d=>d-2*radius)
  const cuts=core.map(d=>Math.max(1,Math.ceil(d/pitch)))
  if(!radius)return new THREE.BoxGeometry(...size,...cuts)
  const g=new THREE.BoxGeometry(1,1,1,...cuts.map(n=>n+2))
  const {position,normal}=g.attributes
  for(let i=0;i<position.count;i++){
    for(let k=0;k<3;k++){
      const n=cuts[k],j=i*3+k
      const q=Math.round((position.array[j]+.5)*(n+2))-1
      normal.array[j]=q<0?-1:q>n?1:0
      position.array[j]=core[k]*(clamp(q/n)-.5)
    }
  }
  g.normalizeNormals()
  for(let j=0;j<position.array.length;j++)position.array[j]+=radius*normal.array[j]
  return g
}

// A batch is immutable after finalization. Each material costs one draw.
export function batch(name,foldPitch=0) {
  const members = new Map()
  function add(mat,geometry,center,rotation) {
    if(rotation) geometry.applyQuaternion(Array.isArray(rotation)
      ? new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation)) : rotation)
    if(center) geometry.translate(...center)
    if (!members.has(mat)) members.set(mat,[])
    if (geometry.index) {
      const indexed=geometry
      geometry=indexed.toNonIndexed()
      indexed.dispose()
    }
    members.get(mat).push(geometry)
  }
  function finish() {
    const group = new THREE.Group()
    group.name = name
    for(const [mat,parts] of members) {
      const geo=mergeGeometries(parts,false)
      for (const p of parts) p.dispose()
      const m = new THREE.Mesh(geo,mat)
      m.name = mat.name
      m.castShadow = !mat.transparent
      m.receiveShadow = !mat.transparent
      group.add(m)
    }
    members.clear()
    return group
  }
  // Patch functions return points in the car's local space. A nonuniform
  // sampling sequence keeps seams, cut lines, and the wheel arches aligned.
  function grid(mat,u,v,fn,uv,normal) {
    if(typeof u==='number') u=seq(u)
    if(typeof v==='number') v=seq(v)
    const p=[],t=[],idx=[],n=[]
    for(let j=0;j<v.length;j++) for(let i=0;i<u.length;i++) {
      const pt=fn(u[i],v[j])
      p.push(...pt)
      if(normal) n.push(...normal(...pt))
      // Some lofts use a pair of profile coordinates as their parameter.
      // These untextured sections still share buffers with textured parts.
      if(uv)t.push(...uv(u[i],v[j],pt))
      else t.push(typeof u[i]==='number'?u[i]:i/(u.length-1),
        typeof v[j]==='number'?v[j]:j/(v.length-1))
      if(i&&j) {
        const d=j*u.length+i, c=d-1, a=c-u.length, b=a+1
        idx.push(a,b,d,a,d,c)
      }
    }
    const g=new THREE.BufferGeometry()
    g.setAttribute('position',new THREE.Float32BufferAttribute(p,3))
    g.setAttribute('uv',new THREE.Float32BufferAttribute(t,2))
    g.setIndex(idx)
    if(normal) {
      g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3))
      g.normalizeNormals()
    } else g.computeVertexNormals()
    add(mat,g)
  }
  function box(mat,p,sz,bevel=0,rot) {
    if(foldPitch&&Math.abs(p[2])+.5*sz[2]>1.15&&Math.max(...sz)>foldPitch*1.35){
      add(mat,pressedBox(sz,bevel,foldPitch),p,rot)
      return
    }
    add(mat,bevel? new RoundedBoxGeometry(...sz,1,bevel):new THREE.BoxGeometry(...sz),p,rot)
  }
  function cyl(mat,p,r,h,axis='y',n=16,r2=r) {
    const rot = axis==='x'?[0,0,-pi/2]:axis==='z'?[pi/2,0,0]:axis==='y'?null:axis
    add(mat,new THREE.CylinderGeometry(r,r2,h,n),p,rot)
  }
  function blob(mat,p,r,rot,n=14) {
    add(mat,new THREE.SphereGeometry(1,n,Math.ceil(n/2)).scale(...r),p,rot)
  }
  function rod(mat,a,b,r,n=6) {
    const d=vec(b).sub(vec(a))
    cyl(mat,vec(a).addScaledVector(d,.5).toArray(),r,d.length(),
      new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()),n)
  }
  function line(mat,pts,r=.004,n=5,segments=pts.length+1,loop=false) {
    if(pts.length===2) return rod(mat,...pts,r,n)
    const path=new THREE.CatmullRomCurve3(pts.map(vec),loop)
    add(mat,new THREE.TubeGeometry(path,segments,r,n,loop))
  }
  // Form the assembled panels before fitting accessories that have
  // their own mounts. Keep geometry batches intact for the renderer.
  function form(fn){
    for(const parts of members.values())for(const geo of parts)fn(geo)
  }
  return {add,grid,box,cyl,blob,rod,line,form,finish}
}

// Rounded panels that follow the glass, bumper or fender under them.
// fn maps u,v in [0,1] and lift (distance from the underlying surface).
export function outline(fn,rx=.05,ry=.12,lift=0,around=3,straight=5) {
  const pts=[]
  for(let i=0;i<4;i++) {
    const cx=i===0||i===3?1-rx:rx, cy=i<2?1-ry:ry
    const a=pi*.5*i
    for(let j=0;j<=around;j++) {
      const t=a+j/around*pi*.5
      pts.push([cx+rx*Math.cos(t),cy+ry*Math.sin(t)])
    }
    const nx=i===0||i===2?1-cx:cx, ny=i===1||i===3?1-cy:cy
    for(let j=1;j<straight;j++) {
      pts.push([mix(cx,nx,j/straight)+rx*Math.cos(a+pi*.5),mix(cy,ny,j/straight)+ry*Math.sin(a+pi*.5)])
    }
  }
  return pts.map(([u,v])=>fn(u,v,lift))
}
export function inset(b,mat,fn,rx=.05,ry=.12,detail=4,columns=detail*2) {
  const y=[...seq(4,0,ry),...seq(detail,ry,1-ry).slice(1,-1),...seq(4,1-ry,1)]
  const map=(u,v)=>{
    const dist=Math.max(0,1-Math.min(v,1-v)/ry)
    const h=rx*(1-Math.sqrt(1-dist*dist))
    return [mix(h,1-h,u),v]
  }
  b.grid(mat,columns,y,(u,v)=>fn(...map(u,v),0),map)
}
export function windowCorners(b,m,frame,rx,ry) {
  const arc=seq(6,0,pi/2)
  for(const left of [false,true])for(const bottom of [false,true]) {
    b.grid(m.ivory,arc,1,(angle,k)=>{
      const x=rx*(1-Math.cos(angle)),y=ry*(1.015-Math.sin(angle))*(left===bottom?k:1-k)
      return frame(left?x:1-x,bottom?y:1-y,.00025)
    })
  }
}

// A stamped plate bends with its valance. A box with only four corner
// samples would cut straight across the curved printed face after a hit.
export function plateFrame(b,mat,[x,y,z],[w,h,d],sign){
  const skin=(u,v,t)=>[x+w*(u-.5),y+h*(v-.5),z+sign*t]
  const edge=outline(skin,.014,.055,0,4,36)
  edge.push(edge[0])
  b.grid(mat,edge,[-.5,-.35,.35,.5],([a,c,z],t)=>[a,c,z+sign*d*t])
  inset(b,mat,(u,v)=>skin(u,v,d*.5),.014,.055,8,36)
}
export function texture(w,h,plot) {
  const canvas=document.createElement('canvas')
  canvas.width=w; canvas.height=h
  plot(canvas.getContext('2d'),w,h)
  const map=new THREE.CanvasTexture(canvas)
  map.colorSpace=THREE.SRGBColorSpace
  map.anisotropy=8
  return map
}
