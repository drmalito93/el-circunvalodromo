// Monserrate y Guadalupe: templo, santuario, casas, funicular con túnel y teleférico.
// Los volúmenes son los módulos de Bogotown que están en cerros/ (MIT, ver cerros/LICENSE).
//
// Uso: node tools/circunvalar/cerros.mjs, después de mod.py. Los apoya sobre los cerros de
// public/circunvalar/pista/, quita de esos archivos el templo, el monumento y el cable
// sencillos que trae la pista del mod, y escribe public/circunvalar/cerros.bin.
//
// Bogotown usa metros girados unos 27 grados: `aWeb` los pasa a los del juego. Su cota 140 es
// el cero de la pista (2690 m).
import fs from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {unpackMeshes} from '../../src/circunvalar/meshes.js'
import {sheets} from '../../src/circunvalar/pista.js'
import {basilica} from './cerros/santuarioMonserrate.js'
import {casas,casaSimple} from './cerros/monserrateCasas.js'
import {santuario} from './cerros/santuarioGuadalupe.js'
import {antenas as antenasG} from './cerros/guadalupeDatos.js'
import {antenas as antenasM} from './cerros/monserrateDatos.js'
import {riel} from './cerros/monserrateLineasDatos.js'
import * as L from './cerros/monserrateLineas.js'
import * as E from './cerros/monserrateEstaciones.js'

const publico=new URL('../../public/circunvalar/',import.meta.url),pista=n=>new URL('pista/'+n+'.bin',publico)
const abrir=n=>{const b=gunzipSync(fs.readFileSync(pista(n)));return b.buffer.slice(b.byteOffset,b.byteOffset+b.length)}
const ALTO=2690,CERO=140
const {abs,ceil,cos,floor,hypot,max,min,round,sin,PI}=Math

// ---------- Coordenadas ----------
const G=[[.8878431974072325,.4589122720873961],[-.45896595188450345,.8877388728917868]],D=[990.1444208089929,-6910.489640684087]
const aWeb=(x,z)=>[-(G[0][0]*x+G[1][0]*z+D[0])-12.6,-(G[0][1]*x+G[1][1]*z+D[1])-1369.6]
const giro=(x,z)=>[-(G[0][0]*x+G[1][0]*z),-(G[0][1]*x+G[1][1]*z)]

// ---------- Lo viejo ----------
// Triángulos de la pista que estos modelos reemplazan, por textura y lugar. El cable iba en
// línea recta de la taquilla al templo.
const cable=(x,z)=>abs((z+2690)*579+(x+90)*346)/hypot(579,346)
const templo=['i_cal','i_egala','i_taqtorre','teja','paleta','luz_i_taqtorre'],monumento=['i_cal','i_cupula','i_egala','teja']
const viejo=(malla,tela,x,y,z)=>
  x>-720&&x<-600&&z>-2430&&z<-2320&&templo.includes(tela)||
  x>-830&&x<-780&&z>-3925&&z<-3875&&monumento.includes(tela)||
  malla.tier==='detail'&&tela==='paleta'&&x>-690&&x<-90&&cable(x,z)<14&&y>0
const zigzag=x=>{
  const n=x.length,o=Buffer.alloc(n*3)
  let v=0
  x.forEach((a,i)=>{const d=a-v,u=d<<1^d>>31;v=a;o[i]=u;o[n+i]=u>>8;o[2*n+i]=u>>16})
  return o
}
function limpiar(nombre){
  const crudo=abrir(nombre),b=Buffer.from(crudo),inicio=4+b.readUInt32LE(0),cabezas=JSON.parse(b.subarray(4,inicio)),datos=[]
  let quitados=0,lugar=0
  unpackMeshes(crudo,ALTO).forEach((m,k)=>{
    const h=cabezas[k],p=m.position,queda=[]
    for(let t=0;t<m.index.length;t+=3){
      const v=m.index.slice(t,t+3),c=[0,1,2].map(i=>(p[3*v[0]+i]+p[3*v[1]+i]+p[3*v[2]+i])/3)
      if(viejo(m,sheets[m.sheet]?.[m.layer[v[0]]]??m.sheet,...c))quitados++
      else queda.push(...v)
    }
    // Catorce bytes por vértice (meshes.js) y después los índices, que son lo único que cambia.
    const trozo=Buffer.concat([b.subarray(inicio+h.o,inicio+h.o+14*h.n),zigzag(queda)])
    h.o=lugar;h.i=queda.length;lugar+=trozo.length
    datos.push(trozo)
  })
  if(quitados){
    let texto=JSON.stringify(cabezas)
    texto+=' '.repeat(-Buffer.byteLength(texto)&3)
    const largo=Buffer.alloc(4)
    largo.writeUInt32LE(texto.length)
    fs.writeFileSync(pista(nombre),gzipSync(Buffer.concat([largo,Buffer.from(texto),...datos]),{level:9}))
  }
  console.log(nombre,'triángulos viejos quitados:',quitados)
}
for(const n of ['z-4','z-3','luces'])limpiar(n)

// ---------- El terreno del juego ----------
// Cotas cada 2 m, de arriba hacia abajo. Donde la pista no tiene suelo, la del punto más cercano.
const X0=-1100,Z0=-4100,PASO=2,ANCHO=600,LARGO=850,cotas=new Float32Array(ANCHO*LARGO).fill(NaN)
for(const n of ['lejos','z-4','z-3','z-2'])for(const m of unpackMeshes(abrir(n),ALTO)){
  if(m.tier!=='ground'&&!m.sheet.startsWith('fondo'))continue
  const p=m.position
  for(let t=0;t<m.index.length;t+=3){
    const [a,b,c]=[0,1,2].map(k=>3*m.index[t+k]),x=p[a],y=p[a+1],z=p[a+2]
    const bx=p[b]-x,by=p[b+1]-y,bz=p[b+2]-z,cx=p[c]-x,cy=p[c+1]-y,cz=p[c+2]-z,area=bx*cz-bz*cx
    if(abs(area)<1e-5)continue
    for(let j=max(0,ceil((z+min(0,bz,cz)-Z0)/PASO));j<=min(LARGO-1,(z+max(0,bz,cz)-Z0)/PASO);j++)
      for(let i=max(0,ceil((x+min(0,bx,cx)-X0)/PASO));i<=min(ANCHO-1,(x+max(0,bx,cx)-X0)/PASO);i++){
        const dx=X0+i*PASO-x,dz=Z0+j*PASO-z,s=(dx*cz-dz*cx)/area,u=(bx*dz-bz*dx)/area
        if(s<-.001||u<-.001||s+u>1.001)continue
        const h=y+s*by+u*cy,k=i+j*ANCHO
        if(!(cotas[k]>=h))cotas[k]=h
      }
  }
}
const cola=[...cotas.keys()].filter(k=>cotas[k]===cotas[k])
for(let q=0;q<cola.length;q++){
  const k=cola[q],i=k%ANCHO
  for(const [v,ok] of [[k-1,i>0],[k+1,i<ANCHO-1],[k-ANCHO,k>=ANCHO],[k+ANCHO,k<cotas.length-ANCHO]])
    if(ok&&cotas[v]!==cotas[v]){cotas[v]=cotas[k];cola.push(v)}
}
const suelo=(x,z)=>{
  const a=max(0,min(ANCHO-1.001,(x-X0)/PASO)),b=max(0,min(LARGO-1.001,(z-Z0)/PASO)),i=floor(a),j=floor(b),u=a-i,v=b-j,k=i+j*ANCHO
  return (cotas[k]*(1-u)+cotas[k+1]*u)*(1-v)+(cotas[k+ANCHO]*(1-u)+cotas[k+ANCHO+1]*u)*v
}
const altura=(x,z)=>suelo(...aWeb(x,z))+CERO

// ---------- Dibujo ----------
// Cada pieza junta caras: puntos, color, tipo, normales (una, por vértice o ninguna) y luz de noche.
const piezas=[]
let caras
const pieza=(nombre,alcance,opciones={})=>{caras=[];piezas.push({nombre,alcance,caras,...opciones})}
const k=(q,c,tipo,n,luz)=>caras.push({q,c:typeof c==='string'?parseInt(c.slice(1),16):c,tipo,n:n&&(Array.isArray(n[0])?n:n.length>3?q.map((_,i)=>n.slice(3*i,3*i+3)):q.map(()=>n)),luz})
// El constructor mínimo que esperan las estaciones: caja, barra y cara.
const b={
  box(tipo,c,x,y,z,sx,sy,sz,g=0){
    const C=cos(g),S=sin(g),e=[sx/2,sy/2,sz/2]
    const punto=p=>[x+p[0]*C-p[2]*S,y+p[1],z+p[0]*S+p[2]*C]
    for(let i=0;i<3;i++)for(const s of [-1,1]){
      const n=[0,0,0],u=(i+1)%3,v=(i+2)%3
      n[i]=s
      k([[-1,-1],[1,-1],[1,1],[-1,1]].map(([f,h])=>{const p=[0,0,0];p[i]=s*e[i];p[u]=f*e[u];p[v]=h*e[v];return punto(p)}),
        c,tipo,[n[0]*C-n[2]*S,n[1],n[0]*S+n[2]*C])
    }
  },
  rod(tipo,c,a,z,r,r2,lados=6){
    lados=min(lados,5)
    const d=z.map((v,i)=>v-a[i]),l=hypot(...d)
    if(l<1e-6)return
    const u=d.map(v=>v/l),t=abs(u[1])>.9?[1,0,0]:[0,1,0]
    const cruz=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]]
    const v=cruz(u,t),lv=hypot(...v);v.forEach((x,i)=>v[i]=x/lv)
    const w=cruz(u,v),N=i=>{const g=2*PI*i/lados;return v.map((x,j)=>x*cos(g)+w[j]*sin(g))},P=(o,i)=>N(i).map((x,j)=>o[j]+r*x)
    for(let i=0;i<lados;i++)k([P(a,i),P(a,i+1),P(z,i+1),P(z,i)],c,tipo,[N(i),N(i+1),N(i+1),N(i)])
  },
  face(tipo,q,c){k(q,c,tipo)},
  geometry(){}
}
function mastil([x,z,alto,ancho,color],rojo){
  const y=altura(x,z)-1,w=min(ancho,3)*.36,n=max(4,floor(alto/3)),c=rojo||color==='roja'?0x9a4a40:0x8b8f92
  const e=(i,f)=>[x+(1-.65*f)*w*[-1,1,1,-1][i%4],y+alto*f,z+(1-.65*f)*w*[-1,-1,1,1][i%4]]
  for(let i=0;i<4;i++){
    b.rod('solid',c,e(i,0),e(i,1),.07,.07,4)
    for(let f=0;f<n;f++)b.rod('solid',c,e(i,f/n),e(i+1,(f+1)/n),.035,.035,3)
  }
}

pieza('monserrate',9000)
for(const _ of basilica(k,2,altura));
for(const c of casas)casaSimple(k,c,altura,1)
antenasM.forEach(a=>mastil(a))
pieza('guadalupe',9000)
for(const _ of santuario(k,2,altura));
antenasG.forEach(a=>mastil(a,true))

// La vía va a ras del cerro hasta la boca del túnel; donde el terreno del juego queda por encima, sube con él.
const BOCA=405
{
  const sube=riel.map((y,t)=>t<BOCA-5?max(0,altura(...L.F.xz(t,0))+.55-y):0)
  const tope=sube.map((_,t)=>max(...sube.slice(max(0,t-9),t+10)))
  riel.forEach((_,t)=>{
    let m=0,p=0
    for(let j=-22;j<=22;j++){const g=Math.exp(-j*j/130);m+=g*tope[max(0,min(riel.length-1,t+j))];p+=g}
    riel[t]+=m/p
  })
}
L.preparar(altura)
pieza('estaciones',2600)
E.dibujarAbajo(b,altura);E.dibujarTelArriba(b,altura);E.dibujarFunArriba(b,altura);E.dibujarPilona(b,altura)
const tramos=[...Array(E.TRAMOS_RIEL).keys()].filter(i=>i<10||i>11)   // los otros dos van bajo tierra
for(let i=0;i<tramos.length;i+=3){
  const todo=[]
  caras=todo
  for(const t of tramos.slice(i,i+3))E.dibujarRiel(b,t,altura)
  pieza('via',4000);caras.push(...todo.filter(c=>c.tipo==='cement'))
  pieza('rieles',800);caras.push(...todo.filter(c=>c.tipo!=='cement'))
}
pieza('cabina',0,{suelta:true});E.dibujarCabina(b)
pieza('vagon',0,{suelta:true});E.dibujarVagon(b)

// ---------- Recorridos ----------
// Por dónde cuelgan los cables y por dónde va cada carro, en metros del juego y altura sobre 2690 m.
const punto=(linea,t,d,y)=>{const [x,z]=aWeb(...linea.xz(t,d));return [x,y-CERO,z].map(v=>round(v*100)/100)}
const serie=(a,z,paso,f)=>{const n=ceil((z-a)/paso);return Array.from({length:n+1},(_,i)=>f(a+(z-a)*i/n))}
const cables=[]
for(const s of [-1,1])for(const [d,y,grueso] of [[-.16,0,.1],[.16,0,.1],[0,-.55,.07]])
  cables.push({grueso,p:serie(17,620.5,8,t=>punto(L.T,t,s*L.CARRIL+d,L.cable(t)+y))})
const recorrido=(q,paso,lugar)=>[-1,1].map(s=>serie(...q.coche,paso,t=>lugar(t,s)))
const carros={
  cabina:recorrido(L.tel,6,(t,s)=>punto(L.T,t,s*L.CARRIL,L.cable(t)-L.COLGANTE)),
  vagon:recorrido(L.fun,4,(t,s)=>punto(L.F,t,s*L.desvio(t),(L.cotaRiel(t-3.4)+L.cotaRiel(t+3.4))/2+1))
}

// ---------- Archivo ----------
const paleta=[],color=c=>{let i=paleta.indexOf(c);if(i<0)i=paleta.push(c)-1;return i}
const resta=(p,q)=>p.map((v,i)=>v-q[i])
function empacar({nombre,alcance,caras,suelta}){
  const V=[],I=[],ids=new Map()
  for(const {q,c,tipo,n,luz} of caras){
    const p=q.map(([x,y,z])=>{if(suelta)return [x,y,z];const [a,e]=aWeb(x,z);return [a,y-CERO,e]})
    const N=n?.map(([x,y,z])=>{if(suelta)return [x,y,z];const [a,e]=giro(x,z);return [a,y,e]})
    const g=[0,0,0]
    for(let i=1;i+1<p.length;i++){
      const u=resta(p[i],p[0]),v=resta(p[i+1],p[0])
      g[0]+=u[1]*v[2]-u[2]*v[1];g[1]+=u[2]*v[0]-u[0]*v[2];g[2]+=u[0]*v[1]-u[1]*v[0]
    }
    const l=hypot(...g)
    if(l<1e-9)continue
    // El material pinta ambos lados. El sentido de la cara y su normal tienen que coincidir.
    const media=N?.reduce((s,v)=>s.map((x,i)=>x+v[i]),[0,0,0]),vuelta=media&&media[0]*g[0]+media[1]*g[1]+media[2]*g[2]<0
    const at=p.map((v,i)=>{
      const m=N?.[i]??g.map(x=>x/l),lm=hypot(...m)||1
      // Los bombillos del túnel brillan del todo; los muros, según el haz de los reflectores.
      const brillo=tipo==='warm'?255:round(255*min(1,luz?.[i]??0))
      const vertice=[...v.map(x=>round(x*1000)/1000),...m.map(x=>round(127*x/lm)),color(c),brillo],clave=vertice.join()
      if(!ids.has(clave)){ids.set(clave,V.length);V.push(vertice)}
      return ids.get(clave)
    })
    for(let i=1;i+1<at.length;i++)I.push(at[0],...vuelta?[at[i+1],at[i]]:[at[i],at[i+1]])
  }
  const lo=[0,1,2].map(i=>min(...V.map(v=>v[i]))),paso=[0,1,2].map(i=>max(1e-6,(max(...V.map(v=>v[i]))-lo[i])/65535))
  if(V.length>65535)throw Error('Demasiados vértices en '+nombre)
  const n=V.length,datos=Buffer.alloc(11*n+2*I.length)
  V.forEach((v,i)=>{
    for(let c=0;c<3;c++)datos.writeUInt16LE(round((v[c]-lo[c])/paso[c]),2*(c*n+i))
    for(let c=0;c<3;c++)datos.writeInt8(v[3+c],(6+c)*n+i)
    datos[9*n+i]=v[6];datos[10*n+i]=v[7]
  })
  I.forEach((v,i)=>datos.writeUInt16LE(v,11*n+2*i))
  console.log(nombre,n,'vértices',I.length/3,'triángulos')
  return [{nombre,alcance,n,i:I.length,lo,paso,...suelta?{suelta}:{}},datos]
}
const listas=piezas.map(empacar)
if(paleta.length>256)throw Error('Demasiados colores')
const cabeza=Buffer.from(JSON.stringify({paleta,piezas:listas.map(l=>l[0]),cables,carros})),largo=Buffer.alloc(4)
largo.writeUInt32LE(cabeza.length)
const final=gzipSync(Buffer.concat([largo,cabeza,...listas.map(l=>l[1])]),{level:9})
fs.writeFileSync(new URL('cerros.bin',publico),final)
console.log('cerros.bin',round(final.length/1024),'KB',paleta.length,'colores')
