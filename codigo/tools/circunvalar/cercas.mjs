// Barreras de las cercas que se ven pero no tenian choque: las de poste de
// madera y alambre de los cerros, y las rejas y mallas que quedaron sin el.
// Escribe public/circunvalar/cercas.bin, con las columnas de choques.bin. Se
// puede correr las veces que haga falta, y hay que hacerlo cada vez que cambien
// las cercas o los choques de pista/ o de cerros/.
// Uso: VITE_STAGE=circunvalar node tools/circunvalar/cercas.mjs
import {readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {unpackMeshes} from '../../src/circunvalar/meshes.js'
import {sheets} from '../../src/circunvalar/sheets.js'
import {circuits} from '../../src/circunvalar/circuits.js'
import {hillStages,stages} from '../../src/stages.js'

const base=new URL('../../public/circunvalar/',import.meta.url)
const read=name=>{const b=gunzipSync(readFileSync(new URL(name,base)));return b.buffer.slice(b.byteOffset,b.byteOffset+b.length)}
const json=name=>JSON.parse(new TextDecoder().decode(read(name)))
const REACH=45          // metros desde el eje de la via; mas lejos no llega un carro
const GAP=.7            // un choque a esta distancia ya cubre la cerca
const fences=/^(malla|malla_verde|reja|reja_negra|reja_amarilla|i_cerca|i_baranda5|i_balaustre|i_qmadera|baranda|baranda_vieja)$/

// Celdas de lado `side`, para no comparar todo con todo.
class Grid{
  constructor(side){this.side=side;this.cells=new Map()}
  at(x,z){return Math.floor(x/this.side)*1000003+Math.floor(z/this.side)}
  put(x,z,v){const k=this.at(x,z),l=this.cells.get(k);if(l)l.push(v);else this.cells.set(k,[v])}
  *near(x,z){for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)yield*this.cells.get(this.at(x+i*this.side,z+j*this.side))??[]}
}
const roads=new Grid(REACH)
for(const t of new Set([...stages,...hillStages,...circuits]))for(let s=0;s<=t.length;s+=1.5){
  const {x,y,z}=t.sample(s)
  roads.put(x,z,{x,y:y+t.datum,z,half:t.width/2,id:t.id,s})
}
const road=(x,z)=>{
  let best=null,d=REACH
  for(const p of roads.near(x,z)){const e=Math.hypot(p.x-x,p.z-z);if(e<d){d=e;best=p}}
  return best&&{...best,d}
}

const walls=new Grid(2)
for(const name of ['pista/choques.bin','cerros/choques.bin']){
  const t=new Int32Array(read(name)),n=t.length/8
  for(let i=0;i<n;i++){
    const [x0,z0,x1,z1,low,high,kind]=Array.from({length:7},(_,k)=>t[k*n+i]/(k<6?100:1))
    const L=kind===3?0:Math.hypot(x1-x0,z1-z0),steps=Math.ceil(L/.4)
    for(let q=0;q<=steps;q++){const u=q/(steps||1);walls.put(kind===3?x0:x0+(x1-x0)*u,kind===3?z0:z0+(z1-z0)*u,{low:low+2000,high:high+2000,x:kind===3?x0:x0+(x1-x0)*u,z:kind===3?z0:z0+(z1-z0)*u})}
  }
}
const covered=(x,z,low,high)=>{
  for(const w of walls.near(x,z))if(Math.hypot(w.x-x,w.z-z)<GAP&&w.high>low+.1&&w.low<high)return true
  return false
}

// Las caras de la avenida que otra via reemplaza no llevan barrera.
const cuts=[json('cerros/cortes.bin'),json('cerros/boca-cortes.bin')]
const dropped=name=>{
  const at=new Map()
  for(const c of cuts)for(const [i,steps] of c[name]??[]){
    const all=at.get(i)??new Set()
    let k=0
    for(const step of steps)all.add(k+=step)
    at.set(i,all)
  }
  return at
}
const runs=new Map(),posts=new Grid(1),wires=[]
const add=(kind,a,b,low,high)=>{
  const key=[a,b].map(p=>`${Math.round(p[0]*4)},${Math.round(p[2]*4)}`).sort().join(' ')
  const r=runs.get(key)
  if(r){r.low=Math.min(r.low,low);r.high=Math.max(r.high,high)}
  else runs.set(key,{kind,a,b,low,high})
}
const files=['pista','cerros'].flatMap(d=>readdirSync(new URL(d,base)).filter(f=>/^(z.*|boca)\.bin$/.test(f)).map(f=>[d,f]))
for(const [folder,file] of files){
  const gone=folder==='pista'?dropped(file.replace(/^z|\.bin$/g,'')):new Map()
  unpackMeshes(read(folder+'/'+file),0).forEach((m,mi)=>{
    if(m.tier==='ground'||m.tier==='mark')return
    const p=m.position,cut=gone.get(mi)
    for(let i=0;i<m.index.length;i+=3){
      if(cut?.has(i/3))continue
      const name=sheets[m.sheet]?.[m.layer[m.index[i]]]
      const wire=folder==='cerros'&&m.tier==='detail'&&name==='strada_metal',wood=folder==='cerros'&&m.tier==='detail'&&name==='corteza'
      if(!wire&&!wood&&!fences.test(name))continue
      const t=[0,1,2].map(k=>{const v=3*m.index[i+k];return [p[v],p[v+1],p[v+2]]})
      const edge=[[0,1],[1,2],[0,2]].map(([a,b])=>[t[a],t[b]]).sort((e,f)=>Math.hypot(f[0][0]-f[1][0],f[0][2]-f[1][2])-Math.hypot(e[0][0]-e[1][0],e[0][2]-e[1][2]))[0]
      const [a,b]=edge,L=Math.hypot(a[0]-b[0],a[2]-b[2]),low=Math.min(...t.map(v=>v[1])),high=Math.max(...t.map(v=>v[1]))
      if(wood){if(high-low>.9&&high-low<2.6&&L<.3)posts.put(a[0],a[2],{x:a[0],z:a[2],low,high});continue}
      if(wire){if(L>.6&&L<9)wires.push([a,b,low,high]);continue}
      const nx=(t[1][1]-t[0][1])*(t[2][2]-t[0][2])-(t[1][2]-t[0][2])*(t[2][1]-t[0][1]),ny=(t[1][2]-t[0][2])*(t[2][0]-t[0][0])-(t[1][0]-t[0][0])*(t[2][2]-t[0][2]),nz=(t[1][0]-t[0][0])*(t[2][1]-t[0][1])-(t[1][1]-t[0][1])*(t[2][0]-t[0][0])
      if(L<.5||Math.abs(ny)>.3*Math.hypot(nx,ny,nz))continue
      add(name,a,b,low,high)
    }
  })
}
// Un alambre va de un poste a otro: la barrera llega del suelo a la punta.
const post=(p,y)=>{for(const q of posts.near(p[0],p[2]))if(Math.hypot(q.x-p[0],q.z-p[2])<.35&&q.low<y+.3&&q.high>y-.3)return q}
let loose=0
for(const [a,b] of wires){
  const p=post(a,a[1]),q=post(b,b[1])
  if(p&&q)add('alambre',a,b,Math.min(p.low,q.low),Math.max(p.high,q.high))
  else loose++
}

const rows=[],tally={},across={}
for(const {kind,a,b,low,high} of runs.values()){
  const L=Math.hypot(a[0]-b[0],a[2]-b[2]),n=Math.max(2,Math.ceil(L/.5)),at=Array.from({length:n+1},(_,i)=>[a[0]+(b[0]-a[0])*i/n,a[2]+(b[2]-a[2])*i/n])
  const near=at.map(([x,z])=>road(x,z)).filter(Boolean)
  if(!near.length)continue
  const s=tally[kind]??={metros:0,nuevos:0,piezas:0}
  s.metros+=L
  if(at.filter(([x,z])=>covered(x,z,low,high)).length>.6*at.length)continue
  const over=near.find(r=>r.d<Math.min(r.half,1.9)&&low<r.y+1.5&&high>r.y+.15)
  if(over){(across[kind]??=[]).push([over.id,Math.round(over.s),+over.d.toFixed(1),+over.half.toFixed(1),+(low-over.y).toFixed(1),+(high-over.y).toFixed(1)]);continue}
  s.nuevos+=L;s.piezas++
  rows.push([a[0],a[2],b[0],b[2],low-2000,high-2000].map(v=>Math.round(v*100)).concat(kind==='alambre'?4:1,0))
}
rows.sort((a,b)=>a[1]-b[1]||a[0]-b[0])
const out=new Int32Array(rows.length*8)
rows.forEach((r,i)=>r.forEach((v,k)=>out[k*rows.length+i]=v))
const zip=gzipSync(Buffer.from(out.buffer),{level:9})
writeFileSync(new URL('cercas.bin',base),zip)
for(const k in tally)console.log(k,'metros',Math.round(tally[k].metros),'sin barrera',Math.round(tally[k].nuevos),'piezas',tally[k].piezas)
console.log('alambres sin postes',loose,'filas',rows.length,'bytes',zip.length)
for(const k in across)console.log('sobre la via',k,across[k].length,JSON.stringify(across[k]))
