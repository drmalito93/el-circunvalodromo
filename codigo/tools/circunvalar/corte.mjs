// Secciones de la avenida para bordes.py: altura y tipo de suelo cada 10 cm a los lados del eje.
// Uso: VITE_STAGE=circunvalar node tools/circunvalar/corte.mjs salida
// Escribe salida.json (metro, x, y, z, rumbo de cada seccion) y salida.bin (altura menos el eje
// en Float32 y tipo: 0 verde, 1 anden, 2 calzada).
import fs from 'node:fs'
import {stages} from '../../src/stages.js'
import {build} from '../../test/stageWorld.js'
const salida=process.argv[2],ANCHO=15,PASO=.1,N=2*ANCHO/PASO+1,cabeza={ancho:ANCHO,paso:PASO,n:N,vias:{}},trozos=[]
for(const [id,a,b] of [['norte-sur',0,6240],['sur-norte',5640,11690]]){
  const track=stages.find(t=>t.id===id),w=build(track,false),filas=[],alto=[],tipo=[]
  for(let s=a;s<=b;s+=2){
    const p=track.sample(s),c=Math.cos(p.heading),i=Math.sin(p.heading)
    filas.push([s,p.x,p.y+w.survey.datum,p.z,p.heading])
    for(let k=0;k<N;k++){
      const q=k*PASO-ANCHO,x=p.x+q*c,z=p.z+q*i
      alto.push(w.ground(x,z)-p.y);tipo.push(w.survey.traffic(x,z)?2:w.survey.paved(x,z)?1:0)
    }
  }
  cabeza.vias[id]=filas
  trozos.push(Buffer.from(new Float32Array(alto).buffer),Buffer.from(new Uint8Array(tipo).buffer))
}
fs.writeFileSync(salida+'.json',JSON.stringify(cabeza))
fs.writeFileSync(salida+'.bin',Buffer.concat(trozos))
