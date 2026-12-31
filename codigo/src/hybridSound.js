import {synthRate} from './engineSynth.js'

const tau=2*Math.PI,clamp=x=>Math.max(0,Math.min(1,x))
// Both loops last one second and hold whole cycles, so that they join.
const clip=(sound,draw)=>{
  const c=sound.ctx.createBuffer(1,synthRate,synthRate),a=c.getChannelData(0)
  for(let i=0;i<a.length;i++)a[i]=draw(i/synthRate)
  return c
}

/** The two voices of a hybrid that are not the engine: the whir of the motor and
 * its inverter, tied to the speed of the wheels and to how hard it pulls or
 * brakes, and the soft hum that warns people on foot at a crawl. */
export function inverter(sound){
  const at=(sound.renderTime??sound.ctx.currentTime)+.019
  const whir=sound.loop(clip(sound,t=>.5*Math.sin(tau*640*t+.3*Math.sin(tau*4*t))+.26*Math.sin(tau*1280*t)+.12*Math.sin(tau*1926*t)+.1*Math.sin(tau*644*t)),sound.engineBus,at)
  const hum=sound.loop(clip(sound,t=>(.7+.3*Math.sin(tau*2*t))*(.4*Math.sin(tau*262*t)+.3*Math.sin(tau*393*t)+.2*Math.sin(tau*524*t)+.12*Math.sin(tau*787*t))),sound.engineBus,at)
  return (set,v,level,source)=>{
    const h=v?.drive?.hybrid
    if(!h){set(whir.gain,0,.05);set(hum.gain,0,.05);return}
    const speed=Math.abs(v.u)*3.6,turn=Math.abs(h.motor)/v.spec.hybrid.top
    set(whir.rate,source*(.22+2.1*turn),.03)
    set(whir.gain,level*.085*clamp(speed/6)*(.22+.78*Math.min(1,Math.abs(h.power)*1.4))*(1-.55*turn),.05)
    set(hum.rate,source*(.8+speed*.012),.06)
    set(hum.gain,level*.06*clamp((speed-.6)/3)*clamp((30-speed)/8),.09)
  }
}
