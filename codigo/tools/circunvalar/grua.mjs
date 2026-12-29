// La camabaja del tráfico de NO VECI, para trafico.mjs: el NPR con la Captiva varada encima, tal
// como sale en el garaje. Usa el toma.json de camabaja.html (ver camabaja.py), sin interiores.
import {readFile} from 'node:fs/promises'

const rgb=hex=>[hex>>16,hex>>8&255,hex&255]
// Lo que no se ve desde otro carro, y los letreros, que no caben en colores por vértice.
const dropped=/^(interior|retrovisor|limpiabrisas)/,hidden=/lining|sign|lettering|name|lente|wheel|Beacon mirror|mirror glass/
const kindOf=({material:m,load})=>/pintura|techo/.test(m)?0:/vidrio/.test(m)?2:/faro/.test(m)?load?3:4:/stop/.test(m)?load?1:5:
  /direccional/.test(m)?6:/dome/.test(m)?7:/cromo|rin|espejo|bow tie/.test(m)?3:1

export async function towTruck(file,meshopt){
  const list=[]
  for(const part of JSON.parse(await readFile(file,'utf8')).parts){
    if(dropped.test(part.name)||hidden.test(part.material))continue
    const {position:p,normal:n}=part,color=/plate$/.test(part.material)?[236,236,230]:rgb(part.color),kind=kindOf(part)
    const box=k=>[least(p,k),-least(p.map(v=>-v),k)]
    const tyre=/llanta/.test(part.name)&&!part.load,[back,front]=tyre?box(2):[0,0]
    const seen=new Map(),vertices=[],map=[]
    for(let i=0;i<p.length;i+=3){
      const key=[p[i],p[i+1],p[i+2]].map(v=>Math.round(v*2000)).join()+[n[i],n[i+1],n[i+2]].map(v=>Math.round(v*4)).join()
      if(!seen.has(key)){seen.set(key,vertices.length);vertices.push({p:[p[i],p[i+1],p[i+2]],n:[n[i],n[i+1],n[i+2]],c:color})}
      map.push(seen.get(key))
    }
    // Cada pieza cede hasta unos milímetros antes de repartir los triángulos del modelo entero.
    const loose=/llanta/.test(part.name)?.02:kind===0?.006:.014
    const [index]=meshopt.simplify(new Uint32Array(part.index.map(i=>map[i])),new Float32Array(vertices.flatMap(v=>v.p)),3,0,loose,['ErrorAbsolute','Prune'])
    if(index.length)list.push({kind,vertices,index:[...index],hub:tyre?[.425,(back+front)/2]:[0,0]})
  }
  return list
}
const least=(array,k)=>{let low=Infinity;for(let i=k;i<array.length;i+=3)low=Math.min(low,array[i]);return low}
