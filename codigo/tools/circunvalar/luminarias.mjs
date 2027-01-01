// Ubica las luces de la calle y escribe src/circunvalar/luminarias.js: node tools/circunvalar/luminarias.mjs
// Lámparas: las que ya están modeladas, y las que van en postes que hoy no tienen, donde Mapillary vio una luminaria
// (datos/farolas.json, de luminarias_fotos.py) o, en la Circunvalar, donde quedaría un tramo a oscuras.
// Semáforos: el bombillo verde de cada cabeza, hacia dónde mira y qué forma tiene.
// Correrlo otra vez si un mapa cambia postes o semáforos.
import fs from 'node:fs'
import zlib from 'node:zlib'
import {fileURLToPath} from 'node:url'
process.env.VITE_STAGE='circunvalar'
const root=fileURLToPath(new URL('../../',import.meta.url))
const {unpackMeshes}=await import('../../src/circunvalar/meshes.js')
const {sheets}=await import('../../src/circunvalar/sheets.js')
const {lamps:avenue}=await import('../../src/circunvalar/pista.js')
export const folders={bogota:['pista','cerros'],calera:['calera'],septima:['septima'],yerbabuena:['yerbabuena'],tocancipa:['tocancipa'],norte:['norte']}

function *meshes(folder){
  const dir=root+'public/circunvalar/'+folder+'/'
  for(const f of fs.readdirSync(dir).filter(f=>/^(z.*|boca)\.bin$/.test(f)))
    for(const m of unpackMeshes(Uint8Array.from(zlib.gunzipSync(fs.readFileSync(dir+f))).buffer,0))
      if(/^[ab]$/.test(m.sheet)&&/near|detail/.test(m.tier))yield m
}
// Piezas sueltas de una malla: capa, triángulos y caja que las envuelve.
function *pieces(m){
  const id=new Map(),up=[],find=a=>{while(up[a]!==a)a=up[a]=up[up[a]];return a}
  const key=v=>{
    const k=m.layer[v]+','+[0,1,2].map(j=>Math.round(m.position[3*v+j]*40)).join()
    if(!id.has(k)){id.set(k,up.length);up.push(up.length)}
    return id.get(k)
  }
  const list=[]
  for(let i=0;i<m.index.length;i+=3){
    const v=[...m.index.subarray(i,i+3)],k=v.map(key)
    up[find(k[1])]=find(k[0]);up[find(k[2])]=find(k[0]);list.push([k[0],v])
  }
  const found=new Map()
  for(const [k,v] of list){
    const r=find(k)
    if(!found.has(r))found.set(r,{name:sheets[m.sheet][m.layer[v[0]]],first:v[0],count:0,low:[1e9,1e9,1e9],high:[-1e9,-1e9,-1e9]})
    const q=found.get(r);q.count++
    for(const a of v)for(let j=0;j<3;j++){q.low[j]=Math.min(q.low[j],m.position[3*a+j]);q.high[j]=Math.max(q.high[j],m.position[3*a+j])}
  }
  yield* found.values()
}
export function survey(land){
  const poles=[],signals=[],heads=new Map()
  for(const folder of folders[land])for(const m of meshes(folder)){
    for(const {name,first,count,low,high} of pieces(m)){
      const x=(low[0]+high[0])/2,y=(low[1]+high[1])/2,z=(low[2]+high[2])/2,tall=high[1]-low[1],wide=Math.max(high[0]-low[0],high[2]-low[2])
      if(/^(concreto|paleta|corteza)$/.test(name)&&wide<.6&&tall>8&&tall<13)poles.push({x,z,top:high[1],tall,wide,name})
      const nx=m.normal[4*first],nz=m.normal[4*first+2]
      if(name==='semaforo_v')signals.push({x,y,z,angle:Math.atan2(nx,nz),kind:0})
      // La Séptima: tres cuadros de 20 cm, uno sobre otro.
      if(folder==='septima'&&name==='pal_ext'&&count===2&&Math.abs(tall-.2)<.03&&Math.abs(Math.hypot(high[0]-low[0],high[2]-low[2])-.2)<.03){
        const k=[x,z].map(v=>Math.round(v*10)).join()
        if(!heads.has(k))heads.set(k,[])
        heads.get(k).push({x,y,z,angle:Math.atan2(nx,nz),kind:1})
      }
    }
  }
  for(const h of heads.values())if(h.length===3)signals.push(h.sort((a,b)=>a.y-b.y)[0])
  return {poles,signals}
}

async function roads(){
  const {stages,hillStages}=await import('../../src/stages.js'),out={}
  for(const t of new Set([...stages,...hillStages]))if(t.andes)
    for(let s=0;s<=t.length;s+=4){const p=t.sample(s);(out[t.land||'bogota']??=[]).push([p.x,p.z])}
  return out
}
// Puntos en cuadros de 32 m, para buscar vecinos.
function near(points){
  const cells=new Map(),add=p=>{const k=Math.floor(p[0]/32)+':'+Math.floor(p[1]/32);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(p)}
  points.forEach(add)
  const find=(x,z)=>{
    let best=null,d=32
    for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const p of cells.get(Math.floor(x/32)+i+':'+(Math.floor(z/32)+j))??[]){
      const e=Math.hypot(p[0]-x,p[1]-z);if(e<d){d=e;best=p}
    }
    return {p:best,d:best?d:Infinity}
  }
  return {add,find}
}

const direct=process.argv[1]===fileURLToPath(import.meta.url)
if(direct&&process.argv[2]==='ejes')console.log(JSON.stringify(await roads()))
else if(direct){
  const axes=await roads(),seen=JSON.parse(fs.readFileSync(root+'tools/circunvalar/datos/farolas.json')),lamps={},signals={}
  for(const land in folders){
    const {poles,signals:heads}=survey(land),road=near(axes[land]),photo=near(seen[land]??[])
    const fixed=land==='bogota'?avenue.map(([x,z,y])=>[x/10,z/10,y/10]):[],added=[],free=[]
    for(const p of poles){
      const {p:at,d}=road.find(p.x,p.z)
      if(!at||d>18)continue
      p.way=[(at[0]-p.x)/d,(at[1]-p.z)/d]
      const lamp=(out,y)=>fixed.push([p.x+p.way[0]*out,p.z+p.way[1]*out,y])
      if(land==='septima'&&p.name==='concreto'&&p.wide<.24&&p.tall<9.5)lamp(2.1,p.top+.2)
      // La entrada al pueblo de La Calera: postes cuadrados con su lámpara.
      else if(land==='calera'&&p.wide<.315)lamp(1.9,p.top-1.4)
      // La Autopista de La Caro a Tocancipá: postes de diez metros con brazo.
      else if(land==='tocancipa'&&p.wide<.26&&p.tall>10)lamp(2.2,p.top+.2)
      else free.push(p)
    }
    const taken=near(fixed)
    const hang=(p,gap)=>{
      const y=Math.min(p.top-1.5,p.top-p.tall+9),x=p.x+p.way[0]*1.9,z=p.z+p.way[1]*1.9
      if(taken.find(x,z).d<gap)return
      taken.add([x,z]);added.push([p.x,p.z,y,Math.atan2(p.way[0],p.way[1])])
    }
    for(const p of free)if(photo.find(p.x,p.z).d<10)hang(p,20)
    const real=added.length
    if(land==='bogota'){
      const avenueRoad=near((await import('../../src/stages.js')).stages.filter(t=>['norte-sur','sur-norte'].includes(t.id)).flatMap(t=>Array.from({length:t.length/4|0},(_,i)=>{const p=t.sample(4*i);return [p.x,p.z]})))
      for(const p of free)if(avenueRoad.find(p.x,p.z).d<15)hang(p,30)
    }
    // Donde La Séptima es una sola vía, el semáforo también alumbra hacia el otro lado.
    if(land==='septima'){
      const {road:axis}=await import('../../src/circunvalar/roadPath.js'),{x,z}=axis('SEN'),both=near(Array.from({length:17600-10335},(_,i)=>[x[10335+i],z[10335+i]]))
      for(const h of heads)if(both.find(h.x,h.z).d<14)h.kind=2
    }
    const round=(list,...k)=>list.map(v=>v.map((n,i)=>Math.round(n*k[i]))).sort((a,b)=>a[1]-b[1]||a[0]-b[0])
    lamps[land]={fixed:land==='bogota'?[]:round(fixed,10,10,10),added:round(added,100,100,100,100)}
    signals[land]=round(heads.map(h=>[h.x,h.z,h.y,h.angle,h.kind]),100,100,100,1000,1)
    console.log(land,'postes',poles.length,'con lámpara',fixed.length,'nuevas',added.length,'vistas en fotos',real,'semáforos',heads.length)
  }
  fs.writeFileSync(root+'src/circunvalar/luminarias.js','// Written by tools/circunvalar/luminarias.mjs.\n'+
    '// fixed: lanterns the map already models, x, z and height in decimetres. added: poles that get\n// one, x, z and height in centimetres and the way to the road in hundredths of a radian.\n'+
    `export const lamps=${JSON.stringify(lamps)}\n`+
    '// Green lens of every traffic light: x, z and height in centimetres, bearing in thousandths of a\n// radian, and kind: 1 on the Séptima, 2 where its one\n// road takes both ways.\n'+
    `export const signals=${JSON.stringify(signals)}\n`)
}
