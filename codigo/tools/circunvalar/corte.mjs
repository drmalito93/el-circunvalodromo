// Secciones de las vias para bordes.py y ronda.py: altura y tipo de suelo cada 10 cm a los lados del eje.
// Uso: VITE_STAGE=circunvalar node tools/circunvalar/corte.mjs salida [todo|cerros]
// Escribe salida.json (metro, x, y, z, rumbo de cada seccion) y salida.bin (altura menos el eje
// en Float32 y tipo: 0 verde, 1 anden, 2 calzada). Sin mas, el tramo de bordes.py; `todo`, la avenida
// completa; `cerros`, las subidas a La Calera, El Verjon y Choachi.
import fs from 'node:fs'
import {stages} from '../../src/stages.js'
import {road} from '../../src/circunvalar/roadPath.js'
import {build} from '../../test/stageWorld.js'
const [,,salida,modo='']=process.argv
const partes={
  '':[['norte-sur','norte-sur',0,6240],['sur-norte','sur-norte',5640,11690]],
  todo:[['norte-sur','norte-sur',-200,11960],['sur-norte','sur-norte',-200,11900]],
  cerros:[['CAL','rally-canelazo',42,6560],['VER','rally-canelazo',2,2670],['VER','virgen-lasmonas',2722,10778],['CHO','choachi-1',40,8998],
    ['CHO','choachi-2',9000,14898],['CHO','choachi-3',14900,20198],['CHO','choachi-4',20200,27998],['CHO','choachi-5',28000,37108]]
}[modo]
const ANCHO=15,PASO=.1,N=2*ANCHO/PASO+1,cabeza={ancho:ANCHO,paso:PASO,n:N,vias:{}},trozos={}
for(const [via,id,a,b] of partes){
  const track=stages.find(t=>t.id===id),w=build(track,false),eje=modo==='cerros'&&road(via),cero=w.survey.datum
  const filas=cabeza.vias[via]??=[],{alto,tipo}=trozos[via]??={alto:[],tipo:[]}
  const lugar=s=>{
    if(!eje)return track.sample(s)
    const i=s-(eje.first||0)
    return {x:eje.x[i],y:eje.y[i]-cero,z:eje.z[i],heading:eje.heading[i]}
  }
  for(let s=a;s<=b;s+=2){
    const p=lugar(s),c=Math.cos(p.heading),i=Math.sin(p.heading)
    filas.push([s,p.x,p.y+cero,p.z,p.heading])
    for(let k=0;k<N;k++){
      const q=k*PASO-ANCHO,x=p.x+q*c,z=p.z+q*i
      alto.push(w.ground(x,z)-p.y);tipo.push(w.survey.traffic(x,z)?2:w.survey.paved(x,z)?1:0)
    }
  }
}
fs.writeFileSync(salida+'.json',JSON.stringify(cabeza))
fs.writeFileSync(salida+'.bin',Buffer.concat(Object.values(trozos).flatMap(({alto,tipo})=>
  [Buffer.from(new Float32Array(alto).buffer),Buffer.from(new Uint8Array(tipo).buffer)])))
