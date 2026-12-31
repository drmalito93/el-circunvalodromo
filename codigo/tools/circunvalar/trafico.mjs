// Arma public/circunvalar/trafico.bin: los carros del tráfico, livianos y en una sola malla cada uno.
//
// Uso: node tools/circunvalar/trafico.mjs <curva-ciega-piezas>/models/cars <carpeta con node_modules/meshoptimizer> <bogotown>/dist/autos <toma.json de la camabaja>
// Los carros salen de https://github.com/anabelle/curva-ciega-piezas (CC BY 4.0, ver ASSETS.md) y las
// motos y la Sprinter intermunicipal, de https://github.com/juliannunezbarrero/bogotown (ver motos.mjs e
// intermunicipal.mjs). La camabaja es la nuestra (ver grua.mjs).
//
// El híbrido de la Séptima no sale de aquí: después de este programa hay que correr hibrido.mjs.
//
// Formato: uint32 con el largo del encabezado, encabezado JSON (con espacios hasta un múltiplo
// de 4) y los datos. Por vértice: posición int16x3 en 1/4000 m, normal int8x3, color uint8x3,
// clase uint8 y eje de la rueda int16x2 en 1/4000 m (0,0 si no gira). Índices uint16.
import {readFile,writeFile} from 'node:fs/promises'
import {join,resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {motos,names as bikes} from './motos.mjs'
import {towTruck} from './grua.mjs'
import {intermunicipal,livery as intercity,split,lines} from './intermunicipal.mjs'
import {seenOutside} from './exterior.mjs'

const [source,modules,bogotown,take]=process.argv.slice(2)
const {MeshoptSimplifier:meshopt}=await import(pathToFileURL(resolve(modules,'node_modules/meshoptimizer/index.js')))
await meshopt.ready

// Triángulos de cerca y de lejos.
const models=[
  ['renault-logan',5600,900],['renault-9',5000,900],['renault-4-light',5600,900],['volkswagen-escarabajo-light',6000,1000],
  ['renault-duster',5600,900],['hyundai-tucson',5600,900],['volkswagen-golf',5000,900],['mercedes-sprinter',6200,1500],['buseta',6500,1000],
  ...bikes.map(name=>[name,5200,620]),['camabaja',11000,1500],...Object.keys(lines).map(name=>[name,9000,900])
]
const ready={...await motos(bogotown),camabaja:await towTruck(take,meshopt)},distant={}
for(const [name,board] of Object.entries(lines)){
  const {near,far}=await intermunicipal(bogotown,board)
  ready[name]=near;distant[name]=far
}
export const kinds={paint:0,matte:1,glass:2,metal:3,head:4,tail:5,amber:6,beacon:7}
const kindOf=name=>name==='paint'?0:name==='glass'?2:/chrome|alloy|steel|rim/.test(name)?3:
  name==='headlamp'?4:name==='red lens'?5:name==='amber lens'?6:1
const unseen=/cabin/
// En estos carros el material de la cabina también cubre piezas de afuera: bómperes, boceles,
// estribos y rejillas. De ese material se deja solo lo que se ve desde fuera.
const outside=new Set(['mercedes-sprinter','renault-logan','volkswagen-escarabajo-light'])
const scale=4000

function read(file){
  const n=file.readUInt32LE(12),json=JSON.parse(file.subarray(20,20+n)),data=file.subarray(28+n)
  const types={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}
  const limit={5120:127,5121:255,5122:32767,5123:65535}
  return {json,accessor(i){
    const a=json.accessors[i],view=json.bufferViews[a.bufferView],Type=types[a.componentType]
    const size={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[a.type],unit=Type.BYTES_PER_ELEMENT
    const stride=view.byteStride||size*unit,start=(view.byteOffset||0)+(a.byteOffset||0)
    const out=new Float64Array(a.count*size),bytes=new DataView(data.buffer,data.byteOffset)
    const get={5120:'getInt8',5121:'getUint8',5122:'getInt16',5123:'getUint16',5125:'getUint32',5126:'getFloat32'}[a.componentType]
    for(let k=0;k<a.count;k++)for(let c=0;c<size;c++){
      const v=bytes[get](start+k*stride+c*unit,true)
      out[k*size+c]=a.normalized?v/limit[a.componentType]:v
    }
    return {out,size,count:a.count}
  }}
}
function multiply(a,b){
  const m=Array(16).fill(0)
  for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)m[c*4+r]+=a[k*4+r]*b[c*4+k]
  return m
}
function local(node){
  if(node.matrix)return node.matrix
  const [x,y,z,w]=node.rotation||[0,0,0,1],s=node.scale||[1,1,1],t=node.translation||[0,0,0]
  const r=[1-2*(y*y+z*z),2*(x*y+z*w),2*(x*z-y*w),2*(x*y-z*w),1-2*(x*x+z*z),2*(y*z+x*w),2*(x*z+y*w),2*(y*z-x*w),1-2*(x*x+y*y)]
  return [r[0]*s[0],r[1]*s[0],r[2]*s[0],0,r[3]*s[1],r[4]*s[1],r[5]*s[1],0,r[6]*s[2],r[7]*s[2],r[8]*s[2],0,...t,1]
}
const srgb=v=>Math.round(255*Math.max(0,Math.min(1,v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055)))

// En la Sprinter ese material también cubre la parrilla y el bómper.
const grille=[.05,.05,.052]
function parts({json,accessor},name){
  const list=[]
  const visit=(i,parent)=>{
    const node=json.nodes[i],m=multiply(parent,local(node))
    if(node.mesh!==undefined)for(const p of json.meshes[node.mesh].primitives){
      const material=json.materials[p.material]
      const cabin=unseen.test(material.name)&&name!=='buseta'
      if(cabin&&!outside.has(name))continue
      const position=accessor(p.attributes.POSITION),normal=accessor(p.attributes.NORMAL),shade=accessor(p.attributes.COLOR_0)
      const base=name==='mercedes-sprinter'&&material.name==='number plate'?grille:material.pbrMetallicRoughness.baseColorFactor||[1,1,1,1],kind=kindOf(material.name),count=position.count
      const vertices=[]
      for(let k=0;k<count;k++){
        const at=(v,w)=>[0,1,2].map(r=>m[r]*v[3*k]+m[4+r]*v[3*k+1]+m[8+r]*v[3*k+2]+w*m[12+r])
        const q=at(position.out,1),n=at(normal.out,0),d=Math.hypot(...n)||1
        const tint=[0,1,2].map(c=>srgb((kind?base[c]:1)*shade.out[shade.size*k+c]))
        // El frente del juego es -z.
        vertices.push({p:[-q[0],q[1],-q[2]],n:[-n[0]/d,n[1]/d,-n[2]/d],c:tint})
      }
      const wheel=node.name.startsWith('wheel')
      list.push({kind,cabin,vertices,index:[...accessor(p.indices).out],hub:wheel?[m[13],-m[14]]:[0,0]})
    }
    for(const child of node.children||[])visit(child,m)
  }
  for(const root of json.scenes[json.scene||0].nodes)visit(root,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])
  if(!list.some(p=>p.cabin))return list
  const seen=seenOutside(list)
  const pick=(p,keep)=>({...p,index:p.index.filter((_,i)=>keep(Math.floor(i/3)))}),tone=list.find(p=>p.kind===2).vertices[0].c
  // Las ventanas de la Sprinter son láminas negras de ese material: van como vidrio. Los espejos, más afuera, no.
  const pane=(p,t)=>name==='mercedes-sprinter'&&[0,1,2].every(k=>{const [x,y]=p.vertices[p.index[3*t+k]].p;return y>1.1&&Math.abs(x)<1.02})
  return list.flatMap((p,n)=>p.cabin?[
    pick(p,t=>seen[n][t]&&!pane(p,t)),
    pick({...p,kind:2,vertices:p.vertices.map(v=>({...v,c:tone}))},t=>seen[n][t]&&pane(p,t))
  ]:[p]).filter(p=>p.index.length)
}
function weld(part,colors){
  const seen=new Map(),vertices=[],map=part.vertices.map(v=>{
    const key=[...v.p.map(x=>Math.round(x*2000)),...v.n.map(x=>Math.round(x*6)),...colors?v.c:[]].join()
    if(!seen.has(key)){seen.set(key,vertices.length);vertices.push(v)}
    return seen.get(key)
  })
  const index=[]
  for(let i=0;i<part.index.length;i+=3){
    const [a,b,c]=[0,1,2].map(k=>map[part.index[i+k]])
    if(a!==b&&b!==c&&a!==c)index.push(a,b,c)
  }
  return {...part,vertices,index}
}
function reduce(list,target,loose,name){
  const total=list.reduce((n,p)=>n+p.index.length/3,0),share=Math.min(1,target/total)
  return list.map(part=>{
    const positions=new Float32Array(part.vertices.flatMap(v=>v.p)),index=new Uint32Array(part.index)
    // Los vidrios de la buseta y sus piezas chicas se rompen al simplificarlos.
    if(!index.length||part.exact||name==='buseta'&&!loose&&!part.hub[0]&&(part.kind===2||index.length<3*120))return part
    // De lejos, la Sprinter gastaba casi todo en las ruedas y la carrocería quedaba con huecos.
    const far=loose&&name==='mercedes-sprinter'?part.hub[0]?.45:2.6:1
    // Las luces y las latas mandan en la forma; el resto cede más.
    const keep=Math.max(loose?12:36,Math.ceil(index.length/3*Math.min(1,share*(part.kind===0?1.25:part.kind>=4?1.5:.8)*far)))*3
    let [out]=meshopt.simplify(index,positions,3,Math.min(index.length,keep),loose?.2:.05,loose?['Prune']:[])
    if(out.length>keep*1.4)[out]=meshopt.simplifySloppy(index,positions,3,null,keep,loose?.25:.04)
    const used=new Map(),vertices=[]
    const next=[...out].map(i=>{
      if(!used.has(i)){used.set(i,vertices.length);vertices.push(part.vertices[i])}
      return used.get(i)
    })
    return {...part,vertices,index:next}
  })
}

// La buseta va como las del SITP: azul con una franja amarilla bajo las ventanas. Los colores
// quedan en la malla y los triángulos se cortan en los bordes de la franja.
const sitp={blue:[0,112,205],yellow:[255,205,0],from:1.0,to:1.22}
function livery(name,list){
  if(name in lines)return intercity(list).map(part=>part.kind?part:weld(part,true))
  if(name!=='buseta')return list
  const {blue,yellow,from,to}=sitp
  return list.map(part=>{
    if(part.kind)return part
    const vertices=[],index=[]
    const add=(polygon,color)=>{
      const start=vertices.length
      for(const v of polygon)vertices.push({p:v.p,n:v.n,c:v.c.map((x,k)=>Math.round(x*color[k]/255))})
      for(let k=2;k<polygon.length;k++)index.push(start,start+k-1,start+k)
    }
    for(let i=0;i<part.index.length;i+=3){
      const [below,rest]=split(part.index.slice(i,i+3).map(k=>part.vertices[k]),p=>p[1]-from),[band,above]=split(rest,p=>p[1]-to)
      add(below,blue);add(band,yellow);add(above,blue)
    }
    return weld({...part,vertices,index},true)
  })
}
const header={scale,models:[]},chunks=[]
let offset=0
const push=array=>{
  const bytes=Buffer.from(array.buffer,array.byteOffset,array.byteLength),at=offset
  chunks.push(bytes);offset+=bytes.length
  const gap=-offset&3
  if(gap){chunks.push(Buffer.alloc(gap));offset+=gap}
  return at
}
for(const [name,near,far] of models){
  const whole=(ready[name]??parts(read(await readFile(join(source,name+'.glb'))),name)).map(p=>weld(p)),box=[[9,9,9],[-9,-9,-9]]
  for(const part of whole)for(const v of part.vertices)for(let k=0;k<3;k++){
    box[0][k]=Math.min(box[0][k],v.p[k]);box[1][k]=Math.max(box[1][k],v.p[k])
  }
  const centre=(box[0][2]+box[1][2])/2,lods=[]
  for(const [target,loose] of [[near,false],[far,true]]){
    const list=livery(name,loose&&distant[name]?distant[name].map(p=>weld(p,true)):reduce(whole,target,loose,name)),count=list.reduce((n,p)=>n+p.vertices.length,0)
    if(count>65535)throw Error(name+': demasiados vértices')
    const position=new Int16Array(count*3),normal=new Int8Array(count*3),color=new Uint8Array(count*4),hub=new Int16Array(count*2),index=[]
    let i=0
    for(const part of list){
      for(const k of part.index)index.push(i+k)
      for(const v of part.vertices){
        position.set([v.p[0],v.p[1],v.p[2]-centre].map(x=>Math.round(x*scale)),3*i)
        normal.set(v.n.map(x=>Math.round(x*127)),3*i)
        color.set([...v.c,part.kind],4*i)
        if(part.hub[0])hub.set([part.hub[0],part.hub[1]-centre].map(x=>Math.round(x*scale)),2*i)
        i++
      }
    }
    lods.push({count,triangles:index.length/3,position:push(position),normal:push(normal),color:push(color),hub:push(hub),index:push(new Uint16Array(index)),indices:index.length})
  }
  const wheels=whole.filter(p=>p.hub[0]).map(p=>p.hub[0]),size=k=>+(box[1][k]-box[0][k]).toFixed(3)
  // Las lámparas, para el resplandor de noche: el centro de cada lado.
  const lamp=kind=>{
    const v=whole.filter(p=>p.kind===kind).flatMap(p=>p.vertices).filter(v=>v.p[0]>.2&&(kind===4?v.p[2]<centre:v.p[2]>centre))
    // Las motos tienen un solo faro, en el centro.
    if(bikes.includes(name)){
      const own=whole.filter(p=>p.kind===kind).flatMap(p=>p.vertices)
      return [0,own.reduce((n,q)=>n+q.p[1],0)/own.length,(kind===4?Math.min:Math.max)(...own.map(q=>q.p[2]))-centre].map(x=>+x.toFixed(3))
    }
    if(!v.length)return null
    const mean=[0,1].map(k=>v.reduce((n,q)=>n+q.p[k],0)/v.length)
    return [...mean,(kind===4?Math.min:Math.max)(...v.map(q=>q.p[2]))-centre].map(x=>+x.toFixed(3))
  }
  // Las licuadoras: el centro de cada una.
  const beacon=whole.some(p=>p.kind===7)&&(v=>[0,1,2].map(k=>+(v.reduce((n,q)=>n+Math.abs(q.p[k])*Math.sign(k?q.p[k]:1),0)/v.length-(k===2?centre:0)).toFixed(3)))(whole.filter(p=>p.kind===7).flatMap(p=>p.vertices))
  header.models.push({name,width:size(0),height:size(1),length:size(2),radius:+Math.min(...wheels).toFixed(3),head:lamp(4),tail:lamp(5),...beacon&&{beacon},lods})
  console.log(name,'ancho',size(0),'alto',size(1),'largo',size(2),'rueda',Math.min(...wheels).toFixed(3),lods.map(l=>l.triangles+' tri '+l.count+' vert').join(' / '),lamp(4),lamp(5))
}
let json=JSON.stringify(header)
json+=' '.repeat(-Buffer.byteLength(json)&3)
const size=Buffer.alloc(4)
size.writeUInt32LE(Buffer.byteLength(json))
const out=new URL('../../public/circunvalar/trafico.bin',import.meta.url)
await writeFile(out,Buffer.concat([size,Buffer.from(json),...chunks]))
console.log(((4+json.length+offset)/1e6).toFixed(2),'MB')
