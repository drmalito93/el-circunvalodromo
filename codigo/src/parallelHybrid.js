import {clamp} from './stages.js'

// The parallel hybrid of Volvo: an electric motor on the input shaft of the
// gearbox and a diesel ahead of it, behind the clutch. The diesel is off at a
// stop. The motor alone sets the bus going, and the diesel starts and joins it
// at `upTo` km/h. From there on `spec.torque` is what both of them give.
//
// `spec.electricStart` holds `torque` (N m) and `power` (kW) of the motor.
// `drive.shaft` is the speed of the motor and `v.rpm` that of the diesel, in
// rpm. They are the same while `drive.diesel` is true.
const rpmPerRad=30/Math.PI
// Slower than this, in km/h, the diesel goes out again.
const rest=6

export const freshParallel=()=>({diesel:false,shaft:0})
export const onBattery=v=>!!v.spec.electricStart&&!v.drive.diesel
export const batteryTorque=({torque,power},rpm)=>Math.min(torque,power*1000*rpmPerRad/Math.max(1,Math.abs(rpm)))
// Off the pedal the motor turns into a generator, as gently as engine braking.
export const batteryCoast=rpm=>40*clamp(rpm/250,-1,1)

/** The diesel after a step of the motor: off, on its way to join, or joined. */
export function stepParallel(v,dt){
  const c=v.spec,d=v.drive,speed=Math.abs(v.u)*3.6,{upTo}=c.electricStart
  if(d.diesel){
    d.shaft=v.rpm
    if(speed<upTo-rest)d.diesel=false
    return
  }
  if(speed<=upTo){v.rpm=Math.max(0,v.rpm-1500*dt);return}
  // The motor turns the crank up to its own speed before the clutch closes.
  const goal=clamp(d.shaft,c.idle,c.redline)
  v.rpm=Math.min(goal,v.rpm+4200*dt)
  if(v.rpm===goal)d.diesel=true
}
/** Set down at speed: everything already turns as it would. */
export function joinParallel(v,rpm){
  v.drive.shaft=rpm
  v.drive.diesel=Math.abs(v.u)*3.6>v.spec.electricStart.upTo
  v.rpm=v.drive.diesel?clamp(rpm,v.spec.idle,v.spec.redline):0
}
