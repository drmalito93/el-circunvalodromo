// El híbrido de la Séptima para el tráfico: se arma con la misma pared del bus manejable
// (src/cars/bogota/hibrido.js), en una malla liviana, y se agrega a public/circunvalar/trafico.bin.
//
// Uso: node tools/circunvalar/hibrido.mjs   (después de trafico.mjs, que arma los demás)
// Los otros modelos del archivo quedan byte por byte como estaban. El formato está en trafico.mjs.
import {readFile,writeFile} from 'node:fs/promises'
import {Font} from 'three/examples/jsm/loaders/FontLoader.js'
import {body} from '../../src/cars/bogota/hibrido.js'
import {split,lettering} from './intermunicipal.mjs'

const name='bus-hibrido',scale=4000,HALF=3,{END,us,wall}=body
const PAINT=0,MATTE=1,GLASS=2,METAL=3,HEAD=4,TAIL=5,AMBER=6
const red=[195,18,27],silver=[176,180,184],green=[111,189,31],black=[24,25,27],yellow=[244,172,12],white=[244,245,242],glass=[26,30,34],dark=[12,12,13],rim=[150,20,28]
const wheelAt=[0,6],arch=.62,axle=.505
const inside=(list,x)=>list.some(([a,b])=>x>a&&x<b)
const doors={left:[[1.30,2.42],[2.86,3.98]],right:[[-1.98,-.90],[2.60,3.76],[6.88,8.04]]}
const panes={left:[[-.86,1.10],[4.26,5.40],[5.50,6.64],[6.74,7.88]],right:[[-.70,.86],[.96,2.36],[4.02,5.22],[5.32,6.60]]}
// De `u`, sobre la pared, a los metros desde el eje de adelante. Vale en el costado recto.
const straight=us(3)-3,X=u=>u-straight
const line=(a,b)=>q=>(b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0])
// Los bordes inclinados de la pintura: los paneles se parten por ellos.
const slants=[
  line([us(-2.07),.99],[us(-1.05),.30]),line([us(9.18),1.02],[us(8.02),1.9]),line([us(7.75),.30],[us(9.18),1.02]),
  line([us(-2.10),1.14],[us(-1.0),1.60]),line([us(9.14),2.12],[END-1.30,1.27]),line([1.02,.86],[1.30,2.9])
]
const tone=(u,y,right)=>{
  const x=X(u),side=right?'right':'left',tail=u-END
  if(u<us(-2.12)){
    if(y<.86)return [silver,PAINT]
    if(y>1.42&&y<2.90&&line([1.02,.86],[1.30,2.9])([u,y])>0)return [glass,GLASS]
    if(u>1.24&&y>1.15&&y<2.72)return [glass,GLASS]
    return y<1.42?[green,PAINT]:[silver,PAINT]
  }
  if(x>9.14||tail>-1.4){
    if(tail>-1.10&&y>1.90&&y<2.88)return [glass,GLASS]
    if(tail>-1.4&&y>1.20&&y<1.90)return [green,PAINT]
    if(tail>-.80&&y>.70&&y<.80)return [yellow,PAINT]
    return [silver,PAINT]
  }
  if(y>2.94)return [x>1.75&&x<6.95?red:silver,PAINT]
  const door=inside(doors[side],x)
  if(door&&(right?x<0?y>.78:y>1.72:y>1.04))return [glass,GLASS]
  if(!door&&y>1.93&&y<2.80&&inside(panes[side],x))return [glass,GLASS]
  if(x<-1.02&&y>1.30&&y<2.52&&line([us(-2.10),1.14],[us(-1.0),1.60])([u,y])>0)return [glass,GLASS]
  if(y>1.86||x<-1&&line([us(-2.10),1.14],[us(-1.0),1.60])([u,y])>0)return [black,PAINT]
  if(x<-1&&line([us(-2.07),.99],[us(-1.05),.30])([u,y])<0)return [silver,PAINT]
  if(line([us(9.18),1.02],[us(8.02),1.9])([u,y])<0||line([us(7.75),.30],[us(9.18),1.02])([u,y])<0)return [silver,PAINT]
  return y>.91&&y<.99?[yellow,PAINT]:[red,PAINT]
}
const parts=()=>{
  const groups=new Map()
  return {groups,put(kind,polygon,hub=[0,0]){
    const key=kind+'/'+hub
    if(!groups.has(key))groups.set(key,{kind,hub,vertices:[],index:[],seen:new Map()})
    const g=groups.get(key),at=polygon.map(v=>{
      const id=[...v.p.map(x=>Math.round(x*2000)),...v.n.map(x=>Math.round(x*12)),...v.c].join()
      if(!g.seen.has(id)){g.seen.set(id,g.vertices.length);g.vertices.push(v)}
      return g.seen.get(id)
    })
    for(let k=2;k<at.length;k++)if(at[0]!==at[k-1]&&at[k-1]!==at[k]&&at[0]!==at[k])g.index.push(at[0],at[k-1],at[k])
  }}
}
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)},minus=(a,b)=>a.map((x,k)=>x-b[k])
function normal(u,y,s){
  const e=.02,n=unit(cross(minus(wall(Math.min(END,u+e),y,s),wall(Math.max(0,u-e),y,s)),minus(wall(u,y+e,s),wall(u,y-e,s))))
  const p=wall(u,y,s),out=n[0]*p[0]+n[2]*(p[2]-Math.max(-4.6,Math.min(5.4,p[2])))
  return out<0?n.map(x=>-x):n
}
function flat(put,kind,color,corners,hub){const n=unit(cross(minus(corners[1],corners[0]),minus(corners[2],corners[0])));put(kind,corners.map(p=>({p,n,c:color})),hub)}
function box(put,kind,color,[x0,y0,z0],[x1,y1,z1]){
  const q=[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]]
  for(const f of [[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[3,7,6,2],[0,1,5,4]])flat(put,kind,color,f.map(k=>q[k]))
}
function disc(put,kind,color,[x,y,z],r,n,s,hub){
  // De cara al costado (s) o, sin él, al frente o a la cola según `hub` de dirección.
  flat(put,kind,color,Array.from({length:n},(_,i)=>[x,y+r*Math.sin(2*Math.PI*i/n),z+r*Math.cos(2*Math.PI*i/n)*-s]),hub)
}
function build(near){
  const {groups,put}=parts(),step=near?.30:1.1
  // Cuadrícula de la pared: pasa por todos los bordes rectos de la pintura y las ventanas.
  const marks=[0,us(-2.12),us(-1.02),us(9.14),END-1.4,END-1.10,END-.80,END,...near?[1.24]:[],us(1.75),us(6.95)]
  const rows=[.33,.70,.80,.86,.91,.99,1.20,1.42,1.90,2.88,2.94,3.02]
  if(near)rows.push(.50,.60,.78,1.04,1.10,1.30,1.60,1.72,1.86,1.93,2.15,2.40,2.52,2.72,2.80)
  else rows.push(1.04,1.72)
  for(const right of [false,true]){
    const s=right?1:-1,side=right?'right':'left'
    const cols=[...marks,...[...doors[side],...panes[side]].flat().map(x=>us(x)),...wheelAt.flatMap(x=>[-arch,...near?[-.45,-.2,.2,.45]:[],arch].map(d=>us(x+d)))]
    for(const [a,b] of [[0,2.4],[END-1.6,END]])for(let i=1;i<(near?14:5);i++)cols.push(a+(b-a)*i/(near?14:5))
    const tidy=(list,gap)=>{const out=[];for(const v of list.sort((a,b)=>a-b))if(!out.length||v-out.at(-1)>gap)out.push(v);return out}
    const us_=tidy(cols,.012),full=[],ys=tidy(rows,.005)
    us_.forEach((u,i)=>{full.push(u);const next=us_[i+1],n=next?Math.ceil((next-u)/(step*3)):1;for(let k=1;k<n;k++)full.push(u+(next-u)*k/n)})
    for(let i=1;i<full.length;i++)for(let j=1;j<ys.length;j++){
      const [a,b,c,d]=[full[i-1],full[i],ys[j-1],ys[j]]
      let pieces=[[[a,c],[b,c],[b,d],[a,d]].map(p=>({p,n:[],c:[]}))]
      for(const cut of slants)pieces=pieces.flatMap(q=>split(q,cut)).filter(q=>q.length>2)
      const from=X((a+b)/2),hole=wheelAt.find(x=>Math.abs(from-x)<arch+.01)
      if(hole!==undefined&&c<(near?1.19:1.03)){
        const over=q=>Math.hypot(X(q[0])-hole,Math.max(0,q[1]-axle))-arch
        // De lejos el hueco es cuadrado.
        pieces=near?pieces.map(q=>split(q,over)[1]).filter(q=>q.length>2):[]
      }
      for(const q of pieces){
        const m=[0,1].map(k=>q.reduce((t,v)=>t+v.p[k],0)/q.length),[color,kind]=tone(...m,right)
        const shape=q.map(({p:[u,y]})=>({p:wall(u,y,s,kind===GLASS?-.012:0),n:normal(u,y,s),c:color}))
        put(kind,s<0?shape:shape.reverse())
      }
    }
    // Techo, con el rojo y las franjas verdes de los extremos.
    const roof=tidy([...full.filter((_,i)=>near?i%2===0:i%3===0),0,END,us(-1.05),us(-.62),us(1.75),us(6.95),us(8.05),us(8.5)],.03),rings=near?6:3
    const point=(u,t)=>{
      const [x,,z]=wall(u,3.02,s),core=Math.max(-3.95,Math.min(5.15,z)),h=3.02+.225*(1-(1-t)**2.9)**(1/2.9)
      return [x*(1-t),h,z+(core-z)*t]
    }
    for(let i=1;i<roof.length;i++)for(let j=1;j<=rings;j++){
      const x=X((roof[i-1]+roof[i])/2),color=x>1.75&&x<6.95?red:x>-1.05&&x<-.62||x>8.05&&x<8.5?green:silver
      const t=k=>1-Math.cos(k/rings*Math.PI/2),q=[[roof[i-1],t(j-1)],[roof[i],t(j-1)],[roof[i],t(j)],[roof[i-1],t(j)]].map(p=>point(...p))
      const n=unit(cross(minus(q[2],q[0]),minus(q[3],q[1]))),up=n[1]<0?n.map(x=>-x):n
      put(PAINT,q.map(p=>({p,n:up,c:color})))
    }
    // Ruedas.
    const r=axle,n=near?20:10
    for(const [k,x] of wheelAt.entries()){
      const z=x-HALF,out=s*1.235,inner=s*(k?.70:.93),hub=[r,z],ring=(d,f)=>Array.from({length:n+1},(_,i)=>[f,r+d*Math.sin(2*Math.PI*i/n),z+d*Math.cos(2*Math.PI*i/n)])
      const lace=(kind,color,p,q)=>{for(let i=0;i<n;i++)flat(put,kind,color,s>0?[p[i+1],p[i],q[i],q[i+1]]:[p[i],p[i+1],q[i+1],q[i]],hub)}
      lace(MATTE,dark,ring(r,inner),ring(r,out));lace(MATTE,dark,ring(r,out),ring(.30,out))
      if(near){lace(PAINT,rim,ring(.30,out),ring(.27,out-s*(k?.10:.03)));lace(METAL,rim,ring(.27,out-s*(k?.10:.03)),ring(.10,out-s*(k?.12:.01)))}
      disc(put,near?MATTE:PAINT,rim,[near?out-s*(k?.12:.01):out,r,z],near?.10:.30,near?10:n,s,hub)
      // Techo negro del hueco de la rueda.
      box(put,MATTE,dark,s>0?[.70,1.13,z-.64]:[-1.24,1.13,z-.64],s>0?[1.24,1.16,z+.64]:[-.70,1.16,z+.64])
    }
    // Luces.
    const pane=(kind,color,u,y,w,h,off)=>put(kind,[[-w,-h],[w,-h],[w,h],[-w,h]].map(([a,b])=>({p:wall(Math.max(0,Math.min(END,u+a/2)),y+b/2,s,off),n:normal(u,y,s),c:color})))
    pane(MATTE,black,.86,1.045,.40,.29,.008);pane(HEAD,[235,238,240],.80,1.03,.17,.15,.016);pane(HEAD,[235,238,240],1.01,1.06,.14,.14,.016)
    pane(TAIL,[190,16,20],END-1.14,1.055,.13,.13,.012)
    pane(AMBER,[230,120,16],END-1.14,1.225,.12,.12,.012);pane(AMBER,[230,120,16],1.09,1.17,.08,.07,.018)
    // Espejo, con su brazo.
    box(put,MATTE,black,[Math.min(s*1.38,s*1.56),1.90,-5.70],[Math.max(s*1.38,s*1.56),2.32,-5.56])
    if(near)box(put,MATTE,black,[Math.min(s*1.12,s*1.50),2.42,-5.62],[Math.max(s*1.12,s*1.50),2.46,-5.58])
  }
  box(put,MATTE,dark,[-.92,.34,-5.2],[.92,1.0,6.2])
  // Aire acondicionado y tablero de ruta.
  box(put,PAINT,red,[-.62,3.20,-.9],[.62,3.33,1.0])
  const board=(off,k,y0,y1)=>{for(let i=0;i<8;i++){const at=j=>(j/4-1)*.98*k,p=(x,y)=>wall(Math.abs(x),y,x<0?-1:1,off);flat(put,MATTE,black,[p(at(i),y0),p(at(i),y1),p(at(i+1),y1),p(at(i+1),y0)])}}
  board(.004,1,2.62,2.88)
  flat(put,MATTE,[238,238,232],[[.18,.62,-5.745],[-.18,.62,-5.745],[-.18,.78,-5.745],[.18,.78,-5.745]])
  if(near){
    const text=(words,size,color,surface)=>{
      const sign=lettering(font,words,size,[0,0,0],[1,0,0],[0,1,0],color)
      for(let i=0;i<sign.index.length;i+=3)put(sign.color??MATTE,sign.index.slice(i,i+3).map(k=>{const [x,y]=sign.vertices[k].p;return surface(x,y,color)}))
    }
    const front=(x,y,c)=>({p:wall(Math.abs(x),2.75+y,x>0?-1:1,.012),n:[0,0,-1],c})
    text('M92 CARRERA SÉPTIMA',.105,[255,160,40],front)
    for(const s of [-1,1]){
      const on=(x0,y0)=>(x,y,c)=>({p:wall(us(x0)+(s<0?x:-x),y0+y,s,.006),n:[s,0,0],c})
      text('TransCircunvalar',.17,white,on(s<0?.08:1.95,s<0?1.60:1.40))
      text('H092',.11,white,on(s<0?-1.18:.30,s<0?1.28:1.41))
    }
    text('HÍBRIDO',.085,white,(x,y,c)=>({p:wall(END-Math.abs(x),1.40+y,x<0?-1:1,.008),n:[0,0,1],c}))
  }
  return [...groups.values()]
}
const font=new Font(JSON.parse(await readFile(new URL('../../node_modules/three/examples/fonts/helvetiker_bold.typeface.json',import.meta.url),'utf8')))
const file=new URL('../../public/circunvalar/trafico.bin',import.meta.url),old=await readFile(file)
const size=old.readUInt32LE(0),header=JSON.parse(old.subarray(4,4+size).toString()),chunks=[]
header.models=header.models.filter(m=>m.name!==name)
// Al rehacerlo se quita el anterior, que siempre va de último.
let offset=Math.max(...header.models.flatMap(m=>m.lods.map(l=>l.index+2*l.indices)))
offset+=-offset&3
chunks.push(old.subarray(4+size,4+size+offset))
const push=array=>{const at=offset,bytes=Buffer.from(array.buffer,array.byteOffset,array.byteLength),gap=-bytes.length&3;chunks.push(bytes,Buffer.alloc(gap));offset+=bytes.length+gap;return at}
const wholes=[build(true),build(false)],box3=[[9,9,9],[-9,-9,-9]]
// El ancho va sin espejos, como en los demás.
for(const g of wholes[0])for(const v of g.vertices)if(Math.abs(v.p[0])<1.33)for(let k=0;k<3;k++){box3[0][k]=Math.min(box3[0][k],v.p[k]);box3[1][k]=Math.max(box3[1][k],v.p[k])}
const centre=(box3[0][2]+box3[1][2])/2,span=k=>+(box3[1][k]-box3[0][k]).toFixed(3),lods=wholes.map(list=>{
  const count=list.reduce((n,g)=>n+g.vertices.length,0),position=new Int16Array(count*3),normals=new Int8Array(count*3),color=new Uint8Array(count*4),hub=new Int16Array(count*2),index=[]
  if(count>65535)throw Error('demasiados vértices')
  let i=0
  for(const g of list){
    for(const k of g.index)index.push(i+k)
    for(const v of g.vertices){
      position.set([v.p[0],v.p[1],v.p[2]-centre].map(x=>Math.round(x*scale)),3*i);normals.set(v.n.map(x=>Math.round(x*127)),3*i);color.set([...v.c,g.kind],4*i)
      if(g.hub[0])hub.set([g.hub[0],g.hub[1]-centre].map(x=>Math.round(x*scale)),2*i)
      i++
    }
  }
  return {count,triangles:index.length/3,position:push(position),normal:push(normals),color:push(color),hub:push(hub),index:push(new Uint16Array(index)),indices:index.length}
})
const lamp=kind=>{
  const v=wholes[0].filter(g=>g.kind===kind).flatMap(g=>g.vertices).filter(v=>v.p[0]>.2)
  return [...[0,1].map(k=>v.reduce((n,q)=>n+q.p[k],0)/v.length),(kind===HEAD?Math.min:Math.max)(...v.map(q=>q.p[2]))-centre].map(x=>+x.toFixed(3))
}
header.models.push({name,width:span(0),height:span(1),length:span(2),radius:axle,head:lamp(HEAD),tail:lamp(TAIL),lods})
let json=JSON.stringify(header)
json+=' '.repeat(-Buffer.byteLength(json)&3)
const head=Buffer.alloc(4)
head.writeUInt32LE(Buffer.byteLength(json))
await writeFile(file,Buffer.concat([head,Buffer.from(json),...chunks]))
console.log(name,'ancho',span(0),'alto',span(1),'largo',span(2),lods.map(l=>l.triangles+' tri '+l.count+' vert').join(' / '),lamp(HEAD),lamp(TAIL))
