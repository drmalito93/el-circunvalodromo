import {carPace} from './carPace.js'

// What the tyres of each car hold, dry and wet, in m/s², and its time round
// the reference circuit. Measured by tools/circunvalar/parejos.mjs.
const plain=[8,6.6,7.2,6.2,120]
export function paceOf(car,wetness=0){
  const [side,brake,wetSide,wetBrake,lap]=carPace[car.id]??plain
  return {lateral:side+(wetSide-side)*wetness,brake:brake+(wetBrake-brake)*wetness,lap}
}
