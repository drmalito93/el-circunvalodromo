// Pressure of a turbocharger that sits on a petrol engine, in bar over the
// air outside. The gauges in the cabin and the whistle follow the same figure.
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
/** Where the pressure settles for this speed and pedal. Below 0 is vacuum. */
export function settled({peak,from,full},rpm,gas){
  if(rpm<300)return 0
  const flow=clamp((rpm-from)/(full-from))
  return gas>.35?peak*flow*clamp((gas-.35)/.5):-.62*(1-gas/.35)
}
export class Spool{
  constructor(spec){this.spec=spec;this.bar=0;this.clock=null}
  // Reads a running clock, so that a pause or a replay holds the needle still.
  follow(clock,rpm,gas){
    const dt=this.clock===null?1:clock-this.clock
    this.clock=clock
    const goal=settled(this.spec,rpm,gas)
    if(dt<0||dt>.5)this.bar=goal
    else{
      // The turbine takes a moment to spin up. The valve lets it out at once.
      const lag=goal>this.bar&&goal>0?.42:.09
      this.bar+=(goal-this.bar)*(1-Math.exp(-dt/lag))
    }
    return this.bar
  }
}
// Blow-off valve. When the throttle shuts on a compressor that is still
// pushing, the valve empties the pipe outdoors in one blow.
export class BlowOff{
  constructor({peak}){this.peak=peak;this.held=0}
  /** How hard it blows at this moment, from 0 to 1. It is 0 while shut. */
  step(bar,gas,dt){
    // Eased off slowly, the pressure drops by itself and nothing is left to blow.
    if(gas>.35)this.held=Math.max(0,bar)
    else this.held*=Math.exp(-dt/.25)
    if(gas>=.2)return 0
    const force=Math.min(1,this.held/this.peak)
    this.held=0
    return force>.3?force:0
  }
}
