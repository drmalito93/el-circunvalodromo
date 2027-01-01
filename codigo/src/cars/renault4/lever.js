// The lever comes straight out of the dash on a rod that slides and twists.
//
//   1  3        ahead, pushed towards the dash
//   |--|--.
//   2  4  R     back, pulled towards the driver; reverse is furthest right
//
// Metres in car coordinates, with the nose at -Z and the right-hand side at +X.
export const rod={x:.0165,y:.758}
const knob={high:.131,z:-.284},push=.03,turn=.17

/** Where `gate` in movements.js puts the lever: its slide, twist and knob. */
export function lever({longitudinal,horizontal},gear){
  const slide=gear?longitudinal*push:0,twist=gear?-horizontal*turn:0
  return {slide,twist,knob:[rod.x-knob.high*Math.sin(twist),rod.y+knob.high*Math.cos(twist),knob.z+slide]}
}
