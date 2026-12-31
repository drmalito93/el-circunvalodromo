import {clamp} from './stages.js'

// Arcade driving, after the mode of the same name in 1300 Rally. There it also
// adds 30 % of grip. Here times go on shared boards, so it helps the driver
// and never the car: the tyres hold a little less than in Simulation, and the
// aids only make what is left easier to reach. Every device gets the same.
// tools/circunvalar/arcade.mjs measures that it is not the quicker way round.
export const aids=Object.freeze({grip:.93,abs:1.15,traction:.86,lock:1.7,catching:2.2,cornering:.95})
// On Auto the device decides: `simple` marks an input from keys or a touch
// screen, which cannot measure out a pedal. The race film and the rivals pass
// no driving style and stay in Simulation.
export const aidsOf=(settings,input)=>settings?.driving==='arcade'||settings?.driving==='auto'&&input?.simple?aids:null

// Brake force a tyre can take next to the cornering it is already doing.
export function antilock(t,k){
  const load=Math.hypot(k.abs,t.lateral)
  return Math.min(t.brake,t.muN*k.abs*Math.tanh(load)/load)
}
export const throttle=(v,k)=>1-k.traction*clamp(v.wheelSlip*1.6,0,1)

// A held key asks for full lock. Give the front tyres the angle at which they
// pull hardest and no more, or the car ploughs straight on.
export function easeLock(v,target,k){
  const side=Math.sign(target)
  if(!side||v.u<5)return target
  let along=0,most=0
  for(let i=0;i<4;i+=2){
    const t=v.tyres[i]
    if(!(Math.abs(t.lateral)>.02))return target
    along+=.5*(t.angle+t.sideslip)
    most+=.5*k.lock*Math.abs(t.flex/t.lateral)
  }
  const angle=Math.abs(target)
  return side*Math.min(angle,Math.max(side*along+most,.2*angle))
}

// Stability control only holds back a body that turns more than the front wheels
// ask for. It never helps a car into a bend: with that, those
// with the engine at the back and the lorries went round faster than without.
export function steady(v,k,dt){
  if(v.u<4||v.handbrake)return
  let grip=0,contact=0
  for(const t of v.tyres){grip+=t.grip/4;contact+=t.muN>1?.25:0}
  if(!contact)return
  const most=k.cornering*grip*9.81/v.u
  const want=clamp(v.u*Math.tan(v.steer)/v.spec.wheelbase,-most,most),excess=v.rate-want
  if(excess*v.rate<=0)return
  const reach=k.catching*contact*dt
  v.rate-=clamp(excess,-reach,reach)
}
