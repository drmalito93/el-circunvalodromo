// Deterministic driver for the survey page and stage-length regression tests.
// Only feeds the pedal and steering inputs available to a human player.
import {clamp} from '../src/stages.js'
import {neutralInput} from '../src/physics.js'
import {readSurvey,waterSurvey} from '../src/hydrology.js'
import {groundAt,roadWater} from '../src/surface.js'

export function driverInput(car,target=19){
  // Slow down for dirt before reaching it, and pick up speed only once clear.
  const dirt=[0,15,30,50].some(d=>groundAt(car.track,car.s+d).loose>.3)
  const p=car.track.sample(car.s+Math.max(3,car.u*.49))
  // The survey driver brakes before flooded bends. Only the inspection
  // tool uses this driver. There is no steering or braking aid in a race.
  const wet=car.climate.wetness
  let lateral=dirt?3.94-.44*clamp((target-19)/6,0,1):4.08
  if(wet&&car.track.points){
    const survey=waterSurvey(car.track),half=car.spec.track*.5
    let water=car.puddle
    for(let i=1;i<=5;i++){
      const s=car.s+car.u*.26*i
      water=Math.max(water,roadWater(readSurvey(survey,s,-half),wet),roadWater(readSurvey(survey,s,half),wet))
    }
    lateral-=wet*(dirt?.61:.18)+.58*water
  }
  // A pair of look-ahead samples can miss a short bend at high speed.
  // Limit approach speed to what can be shed before each point, allowing
  // for pedal response and for cornering grip once the brakes are released.
  let desired=target
  const fast=clamp((target-19)/5,0,1)
  const cornerLimit=(dirt?19.36:21.15)+3.25*(1-wet)
  const brake=dirt?2.74:2.91
  const head=Math.max(2,car.u*1.03+fast*.045)
  for(let d=head;d<=head+Math.max(14,car.u*car.u/5);d+=4){
    const q=car.track.sample(car.s+d)
    const safe=lateral/Math.max(.0005,Math.abs(q.curvature))
    // On a very open bend the static lateral limit ignores transient
    // grip loss from puddles and bumps. Enter with steering in reserve.
    const loaded=clamp(Math.abs(q.curvature)*265,0,1)
    const cap=cornerLimit+1.4*(1-loaded)
    if(loaded>.21)desired=Math.min(desired,Math.sqrt(cap*cap+2*brake*(d-head)))
    desired=Math.min(desired,Math.sqrt(safe+2*brake*(d-head)))
  }
  // Reduce lateral gain and damp side slip at speed, keeping the test
  // driver from alternating between opposite locks on a wet straight.
  const high=fast*clamp((car.u-12)/12,0,1)
  const turn=clamp(16*p.curvature-5.7*car.yaw-(.56-.248*high)*car.offset-(.99+.321*high)*(car.rate-car.u*p.curvature)-.087*high*car.v,-1,1)
  if(fast>0)desired-=fast*Math.min(2.6,Math.abs(car.offset)*.82+Math.abs(car.yaw)*4.2)
  return {...neutralInput(),analog:true,turn,gas:clamp((desired-car.u)*.7,0,1),brake:clamp((car.u-desired)*.65,0,1)}
}
