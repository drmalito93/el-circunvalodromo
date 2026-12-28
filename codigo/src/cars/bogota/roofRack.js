import {luggageCarrier} from '../dacia1300/breakRack.js'
import {batch,material} from '../dacia1300/extSurface.js'

/** The Dacia Break's roof carrier and its luggage on another car. `gutter` is
 * where the feet clamp, [half width, height], and `drop` lowers the basket. */
export function roofRack(shell,root,{gutter:[x,y],drop}){
  const m={rack:'carpati',chrome:material('Rack chrome',0xcfd3d6,.17,.92),steel:material('Rack steel',0x8d9296,.32,.8),
    trim:material('Rack clips',0x3a3e42,.4,.6),rubber:material('Rack rubber',0x17181a,.8),seals:material('Rack seams',0x605850,.5,.18)}
  const feet=batch('Rack feet')
  // The basket moves down by `drop` once built, so its legs start higher.
  const pose=luggageCarrier(feet,m,{roof:(z,s)=>[x*s,y+drop,z]},root,drop)
  const clamps=feet.finish()
  clamps.position.y=-drop
  shell.add(clamps)
  pose(shell)
  return pose
}
