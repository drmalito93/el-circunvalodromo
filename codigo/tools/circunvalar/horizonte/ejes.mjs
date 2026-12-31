// Los ejes de la avenida y de la Septima, cada 100 m, para medir distancias: node ejes.mjs > ejes.json
import {road} from '../../../src/circunvalar/roadPath.js'
const cada=names=>names.flatMap(n=>{const {x,z}=road(n),o=[];for(let i=0;i<x.length;i+=50)o.push([Math.round(x[i]),Math.round(z[i])]);return o})
console.log(JSON.stringify({bogota:cada(['S','N']),septima:cada(['SEN','SES','SET'])}))
