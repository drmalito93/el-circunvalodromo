// La Sprinter intermunicipal del tráfico, para trafico.mjs: la W906 larga de techo alto de Bogotown
// (dist/autos/sprinter.bin, CC BY 4.0, ver ASSETS.md), con la misma pintura de la Sprinter
// manejable: blanca, con franjas verde, amarilla y roja de una empresa inventada.
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {join} from 'node:path'
import {Font} from 'three/examples/jsm/loaders/FontLoader.js'
import {ShapeUtils} from 'three'

// Nombre de cada modelo y destino de su tablero.
export const lines={'sprinter-intermunicipal':'BOGOTÁ - CHOACHÍ','sprinter-calera':'BOGOTÁ - LA CALERA'}
const paint=0,matte=1,glass=2
const green=[15,107,70],yellow=[240,181,31],red=[196,35,29],white=[233,233,228],black=[24,25,27]
// Franjas de abajo hacia arriba, en metros. Suben hacia la cola.
const bands=[[.9,white],[1.06,green],[1.12,yellow],[1.17,red]],bonnet=-2.05
const rise=z=>.16*Math.max(0,z-1.9)

// Parte un polígono por donde la función cambia de signo.
export function split(polygon,side){
  const low=[],high=[]
  polygon.forEach((a,i)=>{
    const b=polygon[(i+1)%polygon.length],from=side(a.p),to=side(b.p),up=from>0;(up?high:low).push(a)
    if(up===to>0)return
    const t=from/(from-to),mix=k=>a[k].map((v,j)=>v+(b[k][j]-v)*t),cut={p:mix('p'),n:mix('n'),c:mix('c')}
    low.push(cut);high.push(cut)
  })
  return [low,high]
}
const unpack=async file=>{const data=await readFile(file);return data[0]===31&&data[1]===139?gunzipSync(data):data}
// 16 bytes por vértice: posición int16, normal int8, color y dos marcas; el frente es -z.
function pieces(card,data,table,base=0){
  const [,radius,front,back]=card.ejes,list=[]
  for(const [piece,[from,count,indices]] of Object.entries(table)){
    const groups=new Map(),start=base+from
    const vertices=Array.from({length:count},(_,i)=>{
      const o=start+16*i
      return {p:[0,2,4].map(k=>data.readInt16LE(o+k)/card.escala),n:[6,7,8].map(k=>data.readInt8(o+k)/127),c:[...data.subarray(o+10,o+13)],mark:data[o+13]}
    })
    for(let i=0;i<indices;i+=3){
      const tri=[0,1,2].map(k=>vertices[data.readUInt16LE(start+16*count+2*(i+k))]),{mark}=tri[0]
      const kind=piece==='chapa'?paint:piece==='luna'?glass:piece==='faro'?mark<16?4:mark<48?5:mark<80?6:matte:matte
      const hub=piece==='rin'?tri[0].p[2]<0?front:back:null,key=kind+'/'+hub
      if(!groups.has(key))groups.set(key,{kind,vertices:[],index:[],hub:hub===null?[0,0]:[radius,hub]})
      const g=groups.get(key)
      for(const v of tri){g.index.push(g.vertices.length);g.vertices.push(v)}
    }
    list.push(...groups.values())
  }
  return list
}
export function livery(list){
  return list.map(part=>{
    if(part.kind)return part
    const vertices=[],index=[]
    const add=(polygon,color)=>{
      const start=vertices.length
      for(const v of polygon)vertices.push({p:v.p,n:v.n,c:color})
      for(let k=2;k<polygon.length;k++)index.push(start,start+k-1,start+k)
    }
    for(let i=0;i<part.index.length;i+=3){
      let [nose,rest]=split(part.index.slice(i,i+3).map(k=>part.vertices[k]),p=>p[2]-bonnet),below
      add(nose,white)
      // La subida se dobla en un punto: se corta ahí para que el borde quede limpio.
      for(let piece of split(rest,p=>p[2]-1.9)){
        for(const [top,color] of bands){
          [below,piece]=split(piece,p=>p[1]-top-rise(p[2]))
          add(below,color)
        }
        add(piece,white)
      }
    }
    return {...part,vertices,index}
  })
}
// Un letrero plano centrado en `at`, con `along` hacia donde se lee y `up` hacia arriba.
export function lettering(font,text,size,at,along,up,color){
  const normal=[along[1]*up[2]-along[2]*up[1],along[2]*up[0]-along[0]*up[2],along[0]*up[1]-along[1]*up[0]]
  const flat=[],index=[]
  const letters=text.normalize('NFD').replaceAll('\u0301',''),{glyphs,resolution}=font.data
  for(const shape of font.generateShapes(letters,size)){
    const {shape:outline,holes}=shape.extractPoints(2),start=flat.length
    if(!ShapeUtils.isClockWise(outline))outline.reverse()
    for(const hole of holes)if(ShapeUtils.isClockWise(hole))hole.reverse()
    flat.push(...outline,...holes.flat())
    for(const f of ShapeUtils.triangulateShape(outline,holes))index.push(...f.map(k=>start+k))
  }
  const middle=k=>(Math.min(...flat.map(q=>q[k]))+Math.max(...flat.map(q=>q[k])))/2,x=middle('x'),y=middle('y'),top=Math.max(...flat.map(q=>q.y))
  // La letra no trae vocales con tilde: se dibuja aparte.
  let pen=0
  for(const c of text){
    const wide=glyphs[c.normalize('NFD')[0]].ha*size/resolution,start=flat.length
    if(c.normalize('NFD').length>1){
      flat.push(...[[-.06,.06],[.06,.06],[.2,.24],[.04,.24]].map(([a,b])=>({x:pen+wide/2+a*size,y:top+b*size})))
      index.push(start,start+1,start+2,start,start+2,start+3)
    }
    pen+=wide
  }
  return {kind:matte,exact:true,hub:[0,0],index,vertices:flat.map(q=>({n:normal,c:color,p:at.map((v,k)=>v+along[k]*(q.x-x)+up[k]*(q.y-y))}))}
}
// Una placa o un tablero, en columnas para que pueda curvarse.
function plate(width,height,at,along,up,color,columns=1){
  const n=[along[1]*up[2]-along[2]*up[1],along[2]*up[0]-along[0]*up[2],along[0]*up[1]-along[1]*up[0]],vertices=[],index=[]
  for(let i=0;i<=columns;i++)for(const b of [-1,1])vertices.push({n,c:color,p:at.map((v,k)=>v+along[k]*(i/columns-.5)*width+up[k]*b*height/2)})
  for(let i=0;i<2*columns;i+=2)index.push(i,i+2,i+3,i,i+3,i+1)
  return {kind:matte,exact:true,hub:[0,0],index,vertices}
}
// Acuesta un letrero sobre la carrocería: cada punto va a la superficie de más afuera, `out` metros por encima.
export function drape(sign,parts,axis,side,out){
  const [a,b]=[0,1,2].filter(k=>k!==axis)
  for(const v of sign.vertices){
    let best=-Infinity
    for(const {vertices,index} of parts)for(let i=0;i<index.length;i+=3){
      const [p,q,r]=[0,1,2].map(k=>vertices[index[i+k]].p),d=(q[a]-p[a])*(r[b]-p[b])-(r[a]-p[a])*(q[b]-p[b])
      if(Math.abs(d)<1e-9)continue
      const s=((v.p[a]-p[a])*(r[b]-p[b])-(r[a]-p[a])*(v.p[b]-p[b]))/d,t=((q[a]-p[a])*(v.p[b]-p[b])-(v.p[a]-p[a])*(q[b]-p[b]))/d
      if(s<0||t<0||s+t>1)continue
      best=Math.max(best,side*(p[axis]+s*(q[axis]-p[axis])+t*(r[axis]-p[axis])))
    }
    if(best>-Infinity)v.p[axis]=side*(best+out)
  }
  return sign
}
export async function intermunicipal(folder,board){
  const card=JSON.parse(await readFile(join(folder,'indice.json'),'utf8')).sprinter
  const font=new Font(JSON.parse(await readFile(new URL('../../node_modules/three/examples/fonts/helvetiker_bold.typeface.json',import.meta.url),'utf8')))
  const near=pieces(card,await unpack(join(folder,'sprinter.bin')),card.cerca)
  const far=pieces(card,await unpack(join(folder,'lejos.bin')),card.lejos,card.baseLejos)
  const left=[-1,0,0],right=[1,0,0],up=[0,1,0],body=near.filter(p=>p.kind===paint),panes=near.filter(p=>p.kind===glass)
  const side=s=>drape(lettering(font,'EXPRESO CIRCUNVALÓDROMO',.13,[s,2.36,.9],[0,0,-s],up,green),body,0,s,.012)
  const front=(part,out)=>drape(part,panes,2,-1,out)
  const signs=[
    side(-1),side(1),
    front(plate(1.1,.17,[0,1.62,-2.2],left,up,[240,240,236],16),.03),
    front(plate(1.1,.03,[0,1.72,-2.2],left,up,red,16),.03),
    front(lettering(font,board,Math.min(.076,1.22/board.length),[0,1.605,-2.2],left,up,black),.04)
  ]
  // Placas blancas, de servicio público.
  const plates=card.placas.map(([x,y,z,w,h],i)=>plate(w,h,[x,y,z+(i?.012:-.012)],i?right:left,up,[236,236,230]))
  return {near:[...near,...signs,...plates],far:[...far,...plates]}
}
