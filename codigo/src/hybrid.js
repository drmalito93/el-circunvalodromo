import {clamp} from './stages.js'

// Toyota Hybrid System: a petrol engine and two electric machines joined by a
// planetary gear, with no clutch and no steps. Seen from the wheels it is one
// motor on a fixed gear: a flat pull up to a certain speed and constant power
// from there on. Whatever the driver asks for, the engine turns at the speed
// that suits its share of that power, or not at all.
//
// `spec.hybrid` holds what the wheels feel, at the shaft of the motor: `torque`
// (N m), `power` (kW, engine and battery together) and `top` (rpm); and how the
// engine works: `engine` and `battery` (kW each), `rev` (its rpm at full power)
// and `ev` (km/h up to which it may stay off).
const rpmPerRad=30/Math.PI
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}

export const freshHybrid=()=>({motor:0,charge:.62,running:false,wait:0,power:0,engine:0})

export function motorTorque({torque,power},rpm){
  return Math.min(torque,power*1000*rpmPerRad/Math.max(1,Math.abs(rpm)))
}
// The car cannot switch this off: it eases the motor when the driven wheels run
// ahead of the road, by `slip` metres per second, also to protect the gears.
export const holdGrip=slip=>1-.85*smooth(.9,3.2,Math.abs(slip))
// Off the pedal the motor turns into a generator, as gently as engine braking.
export const coastTorque=rpm=>9*clamp(rpm/900,-1,1)+Math.max(0,rpm)*.0012

/** Engine speed and battery for the next step, from the power at the wheels. */
export function stepHybrid(v,kilowatts,dt){
  const h=v.drive.hybrid,c=v.spec,{engine,battery,rev,ev}=c.hybrid
  const speed=Math.abs(v.u)*3.6,asked=Math.max(0,kilowatts)
  h.power=kilowatts>=0?kilowatts/c.hybrid.power:Math.max(-1,kilowatts/battery-.9*v.brake*smooth(2,20,speed))
  h.wait=Math.max(0,h.wait-dt)
  // The engine wakes up for speed, for a heavy foot or for a low battery.
  const needed=speed>ev||asked>15||v.gas>.55||h.charge<.3
  const enough=speed<ev-8&&asked<8&&v.gas<.4&&h.charge>.42
  if(!h.running&&needed){h.running=true;h.wait=2.5}
  else if(h.running&&enough&&!h.wait)h.running=false
  // The battery fills in while the engine builds up, and tops up afterwards.
  const share=h.running?clamp(asked-battery*smooth(.6,1,asked/c.hybrid.power)*smooth(.2,.4,h.charge)+6*(1-h.charge),0,engine):0
  h.engine=share
  const flow=asked+(kilowatts<0?kilowatts*.8:0)-share-(v.brake>.02?battery*.9*Math.min(1,v.brake*2)*smooth(6,25,speed):0)
  h.charge=clamp(h.charge-flow*dt/2600,.2,.8)
  const goal=h.running?Math.max(c.idle+250*smooth(20,60,speed),c.idle+(rev-c.idle)*(share/engine)**.72):0
  // It rises at once and settles slowly, whatever the car does.
  const pace=goal>v.rpm?(v.rpm<c.idle?5200:3400):2300
  v.rpm+=clamp(goal-v.rpm,-pace*dt,pace*dt)
}

/** Waiting for GO: silent, unless the driver leans on the pedal. */
export function stageHybrid(v,dt){
  const h=v.drive.hybrid,goal=v.gas>.2?v.spec.idle+v.gas*900:0
  h.running=goal>0;h.wait=h.running?2.5:0
  v.rpm+=clamp(goal-v.rpm,-2300*dt,4200*dt)
}
