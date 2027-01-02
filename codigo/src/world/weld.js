import {Box3,BufferAttribute,BufferGeometry,Frustum,Matrix4,Mesh,Sphere,Vector3} from 'three'

// A headset draws the stage twice per picture, and its processor feels every
// call. The blocks of a stage that share a material go in one shape, and the
// ones in sight are drawn from it with a single call for each eye.
const attributesOf=g=>Object.keys(g.attributes).sort()
function kindOf(mesh){
  const {geometry:g,material}=mesh
  if(!mesh.isMesh||mesh.isInstancedMesh||g.isInstancedBufferGeometry||Array.isArray(material)||!g.index)return null
  // What moves, or sets itself up as it is drawn, stays on its own.
  if(mesh.onBeforeRender!==Mesh.prototype.onBeforeRender||g.groups.length||mesh.userData.loose)return null
  if(g.drawRange.start||g.drawRange.count!==Infinity)return null
  mesh.updateMatrix()
  if(!mesh.matrix.equals(still))return null
  return [material.uuid,mesh.renderOrder,mesh.castShadow,mesh.receiveShadow,...attributesOf(g).map(name=>{
    const a=g.attributes[name]
    return name+a.itemSize+a.normalized+a.array.constructor.name
  })].join()
}
const still=new Matrix4()

// What lies beside or behind the camera costs as much as what is in front of
// it, unless a block is sorted into cells that can be left out one by one.
// Only the order of its triangles changes.
const fewest=480
export function cells(p,index,size){
  const bins=new Map()
  for(let i=0;i<index.length;i+=3){
    const a=3*index[i],b=3*index[i+1],c=3*index[i+2]
    const x=Math.floor((p[a]+p[b]+p[c])/(3*size)),z=Math.floor((p[a+2]+p[b+2]+p[c+2])/(3*size))
    // Row by row, there and back, so that cells in a row are neighbours.
    const key=(x+4096)*8192+(x&1?4096-z:z+4096)
    if(!bins.has(key))bins.set(key,[])
    bins.get(key).push(index[i],index[i+1],index[i+2])
  }
  const box=new Box3(),at=new Vector3()
  return [...bins].sort((a,b)=>a[0]-b[0]).map(([,list])=>{
    box.makeEmpty()
    for(const v of list)box.expandByPoint(at.fromArray(p,3*v))
    return {index:list,ball:box.getBoundingSphere(new Sphere())}
  })
}

export function join(meshes){
  const first=meshes[0].geometry,g=new BufferGeometry(),parts=[]
  let points=0,corners=0
  for(const {geometry:{attributes:{position},index}} of meshes){points+=position.count;corners+=index.count}
  for(const name of Object.keys(first.attributes)){
    const {itemSize,normalized,array}=first.attributes[name],out=new array.constructor(points*itemSize)
    let at=0
    for(const mesh of meshes){const from=mesh.geometry.attributes[name].array;out.set(from,at);at+=from.length}
    g.setAttribute(name,new BufferAttribute(out,itemSize,normalized))
  }
  const index=points>65535?new Uint32Array(corners):new Uint16Array(corners)
  let base=0,start=0
  for(const mesh of meshes){
    const {position}=mesh.geometry.attributes
    const {array}=mesh.geometry.index,ball=mesh.geometry.boundingSphere
    for(const cell of array.length<3*fewest?[{index:array,ball}]:cells(position.array,array,ball.radius>400?384:96)){
      for(let i=0;i<cell.index.length;i++)index[start+i]=cell.index[i]+base
      parts.push({start,count:cell.index.length,ball:cell.ball,mesh})
      start+=cell.index.length
    }
    base+=position.count
  }
  g.setIndex(new BufferAttribute(index,1))
  return {geometry:g,parts}
}

const frustum=new Frustum(),both=new Matrix4()
// The blocks in sight, as runs of the shared index. Neighbours share a run.
export function runs(parts,camera,bytes,starts,counts){
  frustum.setFromProjectionMatrix(both.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  let n=0,end=-1
  for(const part of parts){
    if(!part.near||!frustum.intersectsSphere(part.ball))continue
    if(part.start===end)counts[n-1]+=part.count
    else{starts[n]=part.start*bytes;counts[n++]=part.count}
    end=part.start+part.count
  }
  return n
}
// Three.js draws one run per mesh. Stand in for that call, for this mesh only.
function drawRuns(mesh,parts){
  const starts=new Int32Array(parts.length),counts=new Int32Array(parts.length)
  const bytes=mesh.geometry.index.array.BYTES_PER_ELEMENT
  mesh.onBeforeRender=(r,scene,camera)=>{
    const gl=r.getContext(),many=r.extensions.get('WEBGL_multi_draw'),n=runs(parts,camera.pair??camera,bytes,starts,counts)
    const one=Object.getPrototypeOf(gl).drawElements
    gl.drawElements=(mode,_,type)=>{
      if(!n)return
      if(many&&n>1)many.multiDrawElementsWEBGL(mode,counts,0,type,starts,0,n)
      else for(let i=0;i<n;i++)one.call(gl,mode,counts[i],type,starts[i])
    }
  }
  mesh.onAfterRender=r=>{delete r.getContext().drawElements}
}

/** Joins what it can of `chunks`, and returns the list to go on with. */
export function weld(group,chunks){
  const kinds=new Map(),rest=[],welds=[]
  for(const q of chunks){
    const key=kindOf(q.mesh)
    if(!key){rest.push(q);continue}
    if(!kinds.has(key))kinds.set(key,[])
    kinds.get(key).push(q)
  }
  for(const list of kinds.values()){
    if(list.length<2){rest.push(...list);continue}
    const {geometry,parts}=join(list.map(q=>q.mesh)),[{mesh:model}]=list
    const mesh=new Mesh(geometry,model.material),box=new Box3()
    const of=new Map(list.map(q=>[q.mesh,q]))
    for(const part of parts){part.q=of.get(part.mesh);delete part.mesh}
    for(const q of list){
      box.union(q.mesh.geometry.boundingSphere.getBoundingBox(new Box3()))
      mesh.layers.mask|=q.mesh.layers.mask
      group.remove(q.mesh)
      q.mesh=null
    }
    geometry.boundingSphere=box.getBoundingSphere(new Sphere())
    Object.assign(mesh,{name:model.name,renderOrder:model.renderOrder,castShadow:model.castShadow,
      receiveShadow:model.receiveShadow,frustumCulled:false,matrixAutoUpdate:false})
    mesh.userData.parts=parts
    drawRuns(mesh,parts)
    group.add(mesh)
    welds.push({mesh,parts})
  }
  return {rest,welds}
}
