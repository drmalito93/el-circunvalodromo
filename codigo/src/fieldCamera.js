import {Quaternion,Vector3} from 'three'
import {clamp} from './stages.js'

const target=new Vector3()
const escape=new Vector3()
const sight=new Vector3()

// Sample the terrain between the lens and subject, including the lip of
// the road. Lifting the camera is preferable to looking through a bank.
export function liftEye(eye,subject,world,height=.31){
  if(!world?.ground)return
  let y=eye.y
  for(let i=2;i<=10;i++){
    const t=i*.1
    sight.lerpVectors(subject,eye,t)
    const floor=world.ground(sight.x,sight.z)
    y=Math.max(y,subject.y+(floor+height*t-subject.y)/t)
  }
  eye.y=y
}

// One bridge of the Circunvalar leaves 3.75 m over the southbound road. A
// camera that follows a bus or a truck comes down to pass under it.
const lowDeck={x:-174,y:86.7,z:-2744}
export function headroom(x,y,z,height){
  if(height<3.4||Math.abs(y-lowDeck.y)>4)return height
  const away=clamp((Math.hypot(x-lowDeck.x,z-lowDeck.z)-15)/25,0,1)
  return 3.4+(height-3.4)*away*away*(3-2*away)
}

// Follow the mass centre, never the rotating body axes. The horizon is
// independent of chassis roll. All inputs are part of the recording so
// seeking to the same tick returns to the same shot.
export function followFall(camera,v,world){
  const f=v.excursion,p=f.location
  const age=Math.max(0,v.elapsed-f.at)
  const amount=1-Math.exp(-1.5*age)
  const theta=f.anchor.azimuth
  const along=-(7.31+1.14*amount)
  const out=f.side*(1.47+6.03*amount)
  escape.set(Math.sin(theta)*along+Math.cos(theta)*out,2.14+amount*1.93,
    -Math.cos(theta)*along+Math.sin(theta)*out)
  camera.position.copy(p).add(escape)
  target.copy(p).addScaledVector(f.velocity,.009)
  target.y+=.21
  liftEye(camera.position,p,world,.44)
  camera.lookAt(target)
  const d=camera.position.distanceTo(target)
  camera.fov=clamp(2*Math.atan((2.94+.49*amount)/d)*180/Math.PI,12,48)
}

// The road, the verge and a fall each place the camera by their own rules.
// Carry the last picture over into the next rule and let the gap fade out.
const level=new Quaternion(),lean=new Quaternion()
export class SteadyEye{
  constructor(){
    Object.assign(this,{eye:new Vector3(),facing:new Quaternion(),place:new Vector3(),
      gap:new Vector3(),turn:new Quaternion(),known:false,age:1,span:1})
  }
  forget(){this.known=false;this.age=this.span}
  // Climb over a bank quickly, and come down again without a drop.
  raise(height,dt){
    if(!this.known||this.ground!=='verge')this.lift=height
    else this.lift+=(height-this.lift)*(1-Math.exp(-dt*(height>this.lift?9:3)))
    return this.lift
  }
  follow(camera,car,ground,seat,dt){
    const same=this.known&&seat===this.seat&&car.distanceToSquared(this.place)<16
    if(!same)this.age=this.span
    else if(ground!==this.ground){
      this.gap.copy(this.eye).add(car).sub(camera.position)
      this.turn.copy(camera.quaternion).invert().premultiply(this.facing)
      this.zoom=this.fov-camera.fov
      this.age=0
      this.span=ground==='falling'?1.4:.8
    }
    if(this.age<this.span){
      const t=this.age/this.span,k=1-t*t*(3-2*t)
      camera.position.addScaledVector(this.gap,k)
      camera.quaternion.premultiply(lean.copy(level).slerp(this.turn,k))
      camera.fov+=this.zoom*k
      this.age+=dt
    }
    this.eye.copy(camera.position).sub(car)
    this.facing.copy(camera.quaternion)
    this.place.copy(car)
    Object.assign(this,{fov:camera.fov,ground,seat,known:true})
  }
}
