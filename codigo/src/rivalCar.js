import {Ghost} from './ghost.js'
import {placeCar} from './photography.js'
import {clamp} from './stages.js'

// The friend's car in a live race: a second body with its own paint. The
// cars pass through each other, so an overlapping one turns translucent.
export function overlaps(vehicle,pose,spec){
  return Math.abs(pose.s-vehicle.s)<2*spec.halfLength+.5&&Math.abs(pose.offset-vehicle.offset)<2*spec.halfWidth+.15
}
export class RivalCar{
  // Without a body of its own, on a phone, the friend is always translucent.
  constructor(car,exterior,shape){
    this.car=car
    this.body=exterior
    this.ghost=new Ghost(shape,car.dynamics)
    this.spin=0
    if(exterior)exterior.root.visible=false
  }
  addTo(scene){
    scene.add(this.ghost.root)
    if(this.body)scene.add(this.body.root)
  }
  update(vehicle,pose,dt,wetness=0,inside=false){
    const {body}=this
    const near=pose&&overlaps(vehicle,pose,this.car.dynamics)
    const solid=!!pose&&!!body&&!near
    this.ghost.update(vehicle,solid?null:pose,true,inside)
    if(!body)return
    body.root.visible=solid&&Math.abs(pose.s-vehicle.s)<900
    if(!body.root.visible)return
    placeCar(body.root,pose,vehicle.track)
    this.spin=(this.spin+pose.speed*dt/this.car.dynamics.wheelRadius)%(Math.PI*2)
    body.setFinish?.(null,wetness,0,pose.lights)
    body.update({steer:pose.steer,brake:clamp(pose.brake,0,1),roll:pose.roll,pitch:pose.pitch,heave:pose.heave,
      rainClock:vehicle.view?.rainClock,
      spin:this.spin,speed:Math.abs(pose.speed)*3.6,gear:1})
  }
  dispose(){
    this.ghost.dispose()
    const {body}=this
    if(!body)return
    body.root.removeFromParent()
    // Pictures are shared with the driver's own car. Shapes are not.
    body.root.traverse(o=>{
      o.geometry?.dispose()
      for(const material of [o.material].flat())material?.dispose()
    })
  }
}
