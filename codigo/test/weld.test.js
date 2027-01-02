import test from 'node:test'
import assert from 'node:assert/strict'
import {BoxGeometry,Group,InstancedMesh,Matrix4,Mesh,MeshBasicMaterial,PerspectiveCamera} from 'three'
import {cells,join,runs,weld} from '../src/world/weld.js'

const block=(material,x,z)=>{
  const g=new BoxGeometry(4,4,4).translate(x,0,z)
  g.clearGroups()
  g.computeBoundingSphere()
  return new Mesh(g,material)
}
const chunk=mesh=>({mesh,range:100,radius:4,center:mesh.geometry.boundingSphere.center})

test('joined blocks keep every corner in its place', () => {
  const m=new MeshBasicMaterial(),a=block(m,0,0),b=block(m,50,-9)
  const {geometry:g,parts}=join([a,b])
  assert.deepEqual(parts.map(({start,count,mesh})=>[start,count,mesh]),[[0,36,a],[36,36,b]])
  for(const [mesh,from] of [[a,0],[b,36]])for(let i=0;i<36;i++)for(const axis of ['getX','getY','getZ'])
    assert.equal(g.attributes.position[axis](g.index.getX(from+i)),mesh.geometry.attributes.position[axis](mesh.geometry.index.getX(i)))
})

test('a large block keeps its triangles, sorted into cells', () => {
  const position=[],index=[]
  for(let i=0;i<600;i++){
    const x=i*71%1000,z=i*37%500
    position.push(x,0,z,x+2,0,z,x,1,z)
    index.push(3*i,3*i+1,3*i+2)
  }
  const list=cells(position,index,96),faces=a=>Array.from({length:a.length/3},(_,i)=>a.slice(3*i,3*i+3).join()).sort()
  assert.ok(list.length>40)
  assert.deepEqual(faces(list.flatMap(c=>c.index)),faces(index))
  for(const {index,ball} of list){
    assert.ok(ball.radius<75)
    for(const v of index)assert.ok(Math.hypot(position[3*v]-ball.center.x,position[3*v+1]-ball.center.y,position[3*v+2]-ball.center.z)<=ball.radius+1e-6)
  }
})

test('only the blocks in reach and in sight are drawn, neighbours together', () => {
  const m=new MeshBasicMaterial(),list=[[0,-20],[3,-30],[0,40],[-3,-40]].map(([x,z])=>block(m,x,z))
  const {parts}=join(list)
  parts.forEach((p,i)=>{p.ball=list[i].geometry.boundingSphere;p.near=true})
  const camera=new PerspectiveCamera(90,1,.1,200),starts=[],counts=[]
  camera.updateMatrixWorld()
  assert.equal(runs(parts,camera,2,starts,counts),2)
  assert.deepEqual([starts,counts],[[0,216],[72,36]])
  parts[0].near=false
  assert.equal(runs(parts,camera,2,starts,counts),2)
  assert.deepEqual([starts[0],counts[0]],[72,36])
})

test('what moves, what is placed and what stands alone is left as it was', () => {
  const group=new Group(),m=new MeshBasicMaterial(),other=new MeshBasicMaterial()
  const same=[block(m,0,0),block(m,9,0)],moves=block(m,20,0),placed=block(m,30,0),alone=block(other,40,0)
  const many=new InstancedMesh(same[0].geometry,m,2)
  moves.userData.loose=true
  placed.position.x=2
  const all=[...same,moves,placed,alone,many]
  group.add(...all)
  const {rest,welds}=weld(group,all.map(chunk))
  assert.deepEqual(rest.map(q=>q.mesh),[moves,placed,many,alone])
  assert.equal(welds.length,1)
  assert.equal(welds[0].parts.length,2)
  assert.equal(group.children.length,5)
  assert.ok(welds[0].mesh.matrix.equals(new Matrix4()))
})

test('a mesh draws its own runs and gives the call back', () => {
  const group=new Group(),m=new MeshBasicMaterial(),{welds:[{mesh,parts}]}=weld(group,[[0,-20],[0,40],[0,-60]].map(([x,z])=>chunk(block(m,x,z))))
  for(const p of parts)p.near=true
  const calls=[],gl=Object.create({drawElements:(...a)=>calls.push(['one',...a])})
  const many={multiDrawElementsWEBGL:(mode,counts,_,type,starts,__,n)=>calls.push(['many',n])}
  const renderer=ext=>({getContext:()=>gl,extensions:{get:()=>ext}})
  const camera=new PerspectiveCamera(90,1,.1,200);camera.updateMatrixWorld()
  mesh.onBeforeRender(renderer(many),null,camera);gl.drawElements(4,999,5123,0);mesh.onAfterRender(renderer(many))
  assert.deepEqual(calls,[['many',2]])
  mesh.onBeforeRender(renderer(null),null,camera);gl.drawElements(4,999,5123,0);mesh.onAfterRender(renderer(null))
  assert.deepEqual(calls.slice(1),[['one',4,36,5123,0],['one',4,36,5123,144]])
  assert.ok(!Object.hasOwn(gl,'drawElements'))
})
