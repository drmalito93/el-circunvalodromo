import {auxiliary} from '../dacia1300/extTrim.js'
import {spotLamps} from '../dacia1300/extPaint.js'
import {batch,material} from '../dacia1300/extSurface.js'
import {across,y,z} from './lampBarLights.js'

// The Dacia's four extra lamps on a tube of their own. They sit in front of
// the grille, between the headlamps and clear of the number plate below.
const radius=.079,tube=.523

export function lampBar(){
  const b=batch('Renault 4 lamp bar')
  const m={steel:material('Lamp bar steel',0x23262a,.42,.55),chrome:material('Lamp bar chrome',0xcfd3d6,.17,.92),
    rubber:material('Lamp bar rubber',0x17181a,.8),trim:material('Lamp bar clips',0x6d7276,.3,.8),...spotLamps()}
  b.cyl(m.steel,[0,tube,z+.061],.0135,.69,'x',16)
  for(const s of [-1,1]){
    b.cyl(m.rubber,[s*.347,tube,z+.061],.0155,.012,'x',16)
    // Down to the top of the bumper, just outside the plate.
    b.rod(m.steel,[s*.275,tube,z+.061],[s*.275,.462,z+.078],.010,10)
    b.box(m.steel,[s*.275,.464,z+.085],[.052,.008,.05],.003)
    b.cyl(m.trim,[s*.275,.470,z+.088],.007,.007,'y',6)
    for(const x of across)auxiliary(b,m,s*x,y,radius,x<.2,z,tube)
  }
  return {group:b.finish(),shine(lit,probe){
    m.spot.emissiveIntensity=lit*(probe?3.68:1.67)
    m.beam.emissiveIntensity=lit*(probe?4.8:2.8)
  }}
}
