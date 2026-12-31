import {clamp} from './stages.js'
import {smooth} from './surface.js'
import {touring} from './runningGear.js'
import {own} from './variant.js'
import {easeLock} from './arcade.js'

export const steeringRatio=20

// The driver aims the wheel. The column has inertia and a finite grip
// against the aligning torque coming from the two front uprights. Neither
// the course curvature nor the car's offset is available to this function.
export function steerRack(v,input,settings,dt){
  const c=v.spec,k=c.suspension||touring
  const bind=v.condition?.rack||0
  const ratio=c.steeringRatio||steeringRatio,handLimit=10.3/ratio*(1-.63*bind)
  if(input.wheel)return turnedByHand(v,input,handLimit*2.4,c.maxSteer*(1-.32*bind),dt)
  const turn=input.analog?input.turn*(.45+.55*Math.abs(input.turn)):input.turn
  // The lock shrinks with speed, except for steering into a slide.
  const slide=own?tailOut(v,c):0,into=turn*slide>0
  // `reach` gives more of it at speed to a wheelbase that needs it.
  const max=Math.min(c.maxSteer,(c.reach??1)*(.048+25/(42+v.u*v.u))+(into?Math.abs(slide):0))*(1-.32*bind)
  const caster=slide*.6*(1-Math.abs(turn))
  const wanted=clamp(turn*max*(settings.sensitivity||1)+caster,-c.maxSteer,c.maxSteer)
  const target=v.aids&&!slide?easeLock(v,wanted,v.aids):wanted
  const returning=!turn||turn*v.steer<0||into
  const speed=slide&&(into||!turn)?quickHands:returning?handLimit:8.7/ratio
  const aim=(target-v.aim)*(1-Math.exp(-dt*(returning?13.5:input.analog?20:9.2)))
  v.aim+=clamp(aim,-speed*dt,speed*dt)
  const deflection=clamp(k.compliance*v.feedback,-.23,.23)/ratio
  const error=v.aim+deflection-v.steer
  v.rackRate+=dt*(error*2000-v.rackRate*74)
  const reach=slide?quickHands:handLimit
  v.rackRate=clamp(v.rackRate,-reach,reach)
  v.steer=clamp(v.steer+dt*v.rackRate,-c.maxSteer,c.maxSteer)
}

// How far the tail runs wide of where the car points, past what any bend asks
// of the rear tyres. Left alone, the front wheels turn that way by themselves.
const usual=.075,quickHands=1.7
export function tailOut(v,c){
  if(v.u<3)return 0
  const angle=Math.atan2(v.v-c.wheelbase*c.frontShare*v.rate,v.u)
  return Math.sign(angle)*clamp(Math.abs(angle)-usual,0,.6)
}

// With a real steering wheel the driver's own arms do what the lines above
// imitate: the lock is never reduced at speed, the response is linear and
// the road pushes back through the motor instead of through a model of grip.
function turnedByHand(v,input,limit,max,dt){
  const move=clamp(input.turn,-1,1)*max-v.aim
  v.aim+=clamp(move,-limit*dt,limit*dt)
  v.rackRate+=dt*((v.aim-v.steer)*2000-v.rackRate*74)
  v.rackRate=clamp(v.rackRate,-limit,limit)
  v.steer=clamp(v.steer+dt*v.rackRate,-v.spec.maxSteer,v.spec.maxSteer)
}

// What the driver's hands show in El Circunvalódromo. A key press winds the
// real rack through a turn and a half in under a second, which looks frantic
// on a thin wheel. Draw a calmer one: less travel, never past a quarter turn,
// with the weight of a damped spring. The road wheels keep the true angle.
const quarter=1.4,share=.55,weight=11,quickest=4.2
export function turnHands(v,dt){
  const angle=v.steer*(v.spec.steeringRatio||steeringRatio)
  const target=quarter*Math.tanh(share*angle/quarter)
  v.handRate+=dt*(weight*weight*(target-v.handAngle)-2*weight*v.handRate)
  v.handRate=clamp(v.handRate,-quickest,quickest)
  v.handAngle+=v.handRate*dt
}

// Positive rack torque turns right. The pneumatic trail shrinks towards
// the sliding limit, so effort builds and then falls away understeering.
// Scrub radius also feeds split braking and one-sided water drag back
// through the hands. Units at the driver end of the column are N m.
//
// `feedback` is the bare load, which bends the column and stops at 16. A
// steering wheel with a motor gets `handLoad` instead: buses and lorries have
// power steering, and without it they pinned the motor in every bend.
const heaviest=18,assisted=11
export function powerSteering(v){
  // From the standing weight, so a crest never switches the assistance.
  const c=v.spec,k=c.suspension||touring
  const effort=.5*c.mass*9.81*c.frontShare*(k.trail+.032)/(c.steeringRatio||steeringRatio)
  return effort>heaviest?assisted/effort:1
}
export function rackLoad(v,dt){
  const k=v.spec.suspension||touring
  let torque=0
  for(let i=0;i<4;i+=2){
    const t=v.tyres[i]
    const loaded=t.muN>1
    const used=loaded?Math.hypot(t.fx,t.fy)/t.muN:0
    const trail=.032*(1-smooth(.34,1,used))*(1-t.lift)*Math.sign(t.vx)
    const kick=clamp(t.stroke,-1.7,1.7)*11+clamp(t.normal-1,-1,2.4)*7.5
    t.aligning=loaded?-t.fy*(k.trail+trail)-t.side*((t.fx-t.waterDrag*Math.sign(t.vx))*k.scrubRadius+kick):0
    torque+=t.aligning
  }
  torque/=v.spec.steeringRatio||steeringRatio
  const rolling=smooth(.32,4.2,Math.abs(v.u)),ease=1-Math.exp(-dt*38)
  v.feedback+=(clamp(torque,-16,16)*rolling-v.feedback)*ease
  v.handLoad+=(clamp(torque*powerSteering(v),-16,16)*rolling-v.handLoad)*ease
}
