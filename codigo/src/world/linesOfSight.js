import {Box3,Object3D,Ray,Vector3 as V} from 'three'

// Roadside cameras are placed only on a cut. Keep the tests lazy, so a
// normal drive has no acceleration-structure build or ray-casting cost.
// Stage batch coordinates are already in world space. A coarse box around
// consecutive triangles skips whole lengths of fencing, walls and barriers.
function boxes(g){
  const blocks=[],indexes=g.index.array
  const p=g.attributes.position
  const vertex=new V()
  for(let i=0;i<indexes.length;i+=288){
    const end=Math.min(i+288,indexes.length),bounds=new Box3()
    for(let j=i;j<end;j++)bounds.expandByPoint(vertex.fromBufferAttribute(p,indexes[j]))
    blocks.push({i,end,bounds})
  }
  return blocks
}

// Test the same oriented, non-uniformly scaled foliage cards and trunks
// used in the near render. A single twig well away from the lens can
// give a pan depth. A branch beside the camera can fill the frame.
function treeLines({beds,models,cell},hits){
  const tree=new Object3D(),instances=new WeakMap()
  const ray=new Ray(),end=new V()
  const shapes=models.map(m=>{
    if(!m)return null
    const box=new Box3()
    for(const g of [m.wood,m.crown]){
      if(!g.boundingBox)g.computeBoundingBox()
      box.union(g.boundingBox)
    }
    const reach=Math.max(-box.min.x,box.max.x,-box.min.z,box.max.z)
    return {box,reach,wood:m.wood,crown:m.crown}
  })
  // The grid bins roots. Include neighbouring cells whose crowns lean
  // over the ray, without visiting every instance on every cut.
  let margin=0
  for(const row of beds.values())for(const t of row){
    const shape=shapes[t.kind]
    if(!shape)continue
    margin=Math.max(margin,shape.reach*Math.max(t.width,t.depth)+t.h*Math.abs(t.lean)*1.1)
  }
  return (bounds,line,point)=>{
    const x0=Math.floor((bounds.min.x-margin)/cell),x1=Math.floor((bounds.max.x+margin)/cell)
    const z0=Math.floor((bounds.min.z-margin)/cell),z1=Math.floor((bounds.max.z+margin)/cell)
    const {x:ox,z:oz}=line.origin,{x:ux,z:uz}=line.direction
    const length=point.distanceTo(line.origin),inv=1/Math.max(1e-8,ux*ux+uz*uz)
    for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){
      const row=beds.get(x*65536+z)
      if(!row)continue
      for(const t of row){
        const shape=shapes[t.kind]
        if(!shape)continue
        const reach=shape.reach*Math.max(t.width,t.depth)+t.h*Math.abs(t.lean)*1.1
        const dx=t.x-ox,dz=t.z-oz
        const d=Math.min(length,Math.max(0,(dx*ux+dz*uz)*inv))
        if((dx-ux*d)**2+(dz-uz*d)**2>reach*reach)continue
        let inst=instances.get(t)
        if(!inst){
          tree.position.set(t.x,t.y,t.z)
          tree.rotation.set(0,t.a,t.lean,'YXZ')
          tree.scale.set(t.width,t.h,t.depth)
          tree.updateMatrix()
          inst={box:shape.box.clone().applyMatrix4(tree.matrix),inverse:tree.matrix.clone().invert()}
          instances.set(t,inst)
        }
        if(!bounds.intersectsBox(inst.box)||!line.intersectsBox(inst.box))continue
        ray.copy(line).applyMatrix4(inst.inverse)
        end.copy(point).applyMatrix4(inst.inverse)
        const limit=end.distanceToSquared(ray.origin)*(1-.05/length)**2
        if(hits(shape.wood,ray,limit)||hits(shape.crown,ray,limit,d<4?1:2))return true
      }
    }
    return false
  }
}

export function sightLines(w){
  const chunks=new WeakMap(),ray=new Ray()
  const a=new V(),b=new V(),c=new V(),hit=new V(),bounds=new Box3()
  const solids=w.group.children.filter(m=>m.isMesh&&!m.isInstancedMesh&&m.geometry.index&&
    (m.userData.obstacle||m.castShadow&&!m.material.transparent))
  function hits(g,line,limit,need=1){
    if(!chunks.has(g))chunks.set(g,boxes(g))
    const p=g.attributes.position,k=g.index.array
    for(const q of chunks.get(g)){
      if(line===ray&&!q.bounds.intersectsBox(bounds))continue
      if(!line.intersectsBox(q.bounds))continue
      for(let i=q.i;i<q.end;i+=3){
        a.fromBufferAttribute(p,k[i])
        b.fromBufferAttribute(p,k[i+1])
        c.fromBufferAttribute(p,k[i+2])
        if(!line.intersectTriangle(a,b,c,false,hit)||line.origin.distanceToSquared(hit)>=limit)continue
        if(--need===0)return true
      }
    }
    return false
  }
  const trees=w.woodland&&treeLines(w.woodland,hits)
  function obstructed(eye,point){
    const distance=point.distanceTo(eye)
    if(distance<.12)return false
    const square=(distance-.05)**2
    ray.origin.copy(eye)
    ray.direction.subVectors(point,eye).normalize()
    // Test the insides of cut slopes against the same surface the foliage
    // and camera use. Shorten the stride near the lens.
    for(let i=.1;i<distance-.16;i+=i<2?.36:.74){
      hit.copy(eye).addScaledVector(ray.direction,i)
      if(hit.y<w.ground(hit.x,hit.z)+.037)return true
    }
    bounds.makeEmpty().expandByPoint(eye).expandByPoint(point)
    for(const mesh of solids){
      const g=mesh.geometry
      if(g.boundingSphere&&!bounds.intersectsSphere(g.boundingSphere))continue
      if(hits(g,ray,square))return true
    }
    return trees?trees(bounds,ray,point):false
  }
  return obstructed
}
