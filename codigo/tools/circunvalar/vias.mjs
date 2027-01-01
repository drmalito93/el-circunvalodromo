// Eje de todas las vias del mapa (avenida S y N, y cerros) cada 2 m, para las herramientas de fotos y de revision.
// Uso: VITE_STAGE=circunvalar node tools/circunvalar/vias.mjs salida.json [septima|calera|norte|yerbabuena|tocancipa]     (sin zona: la avenida y los cerros de Bogota)
// Cada fila: metro, x, y (sobre el nivel del mar), z, rumbo, ancho a la izquierda y a la derecha.
import fs from 'node:fs'
import {road} from '../../src/circunvalar/roadPath.js'
const zonas={septima:['SEN','SES','SET'],calera:['LCG'],norte:['NOR'],yerbabuena:['YER'],tocancipa:['TCN','TCS']}
const vias={}
for(const n of zonas[process.argv[3]]||['S','N','CAL','CHO','VER','MON','HAT','GUA','RAM','LAT','SEP','PNA','ROO']){
  const r=road(n),filas=[]
  for(let i=0;i<r.x.length;i+=2)filas.push([i+(r.first||0),r.x[i],r.y[i],r.z[i],r.heading[i],r.left[i],r.right[i]].map((v,k)=>+v.toFixed(k===4?4:2)))
  vias[n]=filas
}
fs.writeFileSync(process.argv[2],JSON.stringify(vias))
