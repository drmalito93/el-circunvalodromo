import {Quaternion,Vector3 as V} from 'three'
import {looseBox} from './debris.js'
import {basketSize} from './rackContact.js'
import {sphereContact} from './scenery.js'
import {riverAt} from './immersion.js'
import {clamp} from './stages.js'

// The two equipped estates share the ballast and springs of the other
// entries. Animate the brackets and straps without feeding an advantage
// back into the stopwatch when a carrier tears off.
export const rackCentre=[0,1.574,.728]
export function fitCarrier(){
  return {x:0,z:0,lift:0,vx:0,vz:0,vy:0,vertical:0,shiftX:0,shiftZ:0,wear:0,
    hit:0,body:null,releasedAt:null,side:0}
}

const arm=new V(),corner=new V(),normal=new V(),hitNormal=new V(),pointVelocity=new V()
const inverse=new Quaternion(),offset=new V()
export function moveCarrier(v,dt){
  const c=v.carrier,b=c.body
  if(b){
    if(b.rest>=42||!v.course?.stream)return
    const q=riverAt(v.course,b.x.x,b.x.z)
    if(q&&q.y>b.x.y-.095){
      const dip=clamp((q.y-b.x.y+.095)/.19,0,1)
      const flow=clamp(.65+13*q.steep,.16,3.8)
      offset.set(q.flowX,-q.steep,q.flowZ).multiplyScalar(flow)
      const drag=dt*dip*(3.25+1.52*offset.distanceTo(b.velocity))
      b.velocity.lerp(offset,1-Math.exp(-drag))
      b.velocity.y+=dt*8.15*dip
      b.momentum.multiplyScalar(Math.exp(-4.6*dip*dt))
    }
    return
  }
  for(const event of v.condition.events){
    if(event.id<=c.hit)continue
    c.hit=event.id
    // The equipment carries on moving while the bracket is decelerated.
    const impulse=Math.min(2.6,.165*event.delta)
    c.vx-=event.nx*impulse
    c.vz-=event.nz*impulse
    c.vy-=event.ny*impulse
    if(event.delta>3.7){
      const slip=Math.min(.025,(event.delta-3.7)*.0032)
      c.shiftX=clamp(c.shiftX-slip*event.nx,-.029,.029)
      c.shiftZ=clamp(c.shiftZ-slip*event.nz,-.061,.061)
    }
  }
  const up=v.excursion?0:v.ride.velocity
  const impulse=clamp(up-c.vertical,-1,1)
  c.vertical=up
  const spring=1160-510*c.wear
  c.vx-=dt*(spring*c.x+18*c.vx+v.ay)
  c.vz-=dt*(spring*c.z+19*c.vz-v.ax)
  c.vy-=dt*(1970*c.lift+23*c.vy)+.38*impulse
  c.x=clamp(c.x+c.vx*dt,-.029,.029)
  c.z=clamp(c.z+c.vz*dt,-.036,.036)
  c.lift=clamp(c.lift+c.vy*dt,-.009,.023)
}

const probes=[]
for(const side of [-1,1]){
  for(const z of [.085,.74,1.365])probes.push([side*.492,1.61,z])
  for(const z of [.415,1.074])probes.push([side*.171,1.641,z])
}

// Resolve the first contact with a projecting load before the steel roof
// meets the ground. A scrape bends the stays while a tumbling or sliding
// impact tears the four clips off the gutters. Use the actual roll, centre
// velocity and angular momentum of the vehicle at the moment of release.
export function checkCarrier(v,spin){
  const c=v.carrier,f=v.excursion,course=v.course
  if(!course?.ground)return
  let worst=0,side=0
  for(const [x,y,z] of probes){
    arm.set(x,y,z).sub(f.centre).applyQuaternion(f.rotation)
    corner.copy(f.location).add(arm)
    const r=.059,X=corner.x,Z=corner.z
    let depth=course.ground(X,Z)+r-corner.y
    if(depth>0){
      const h=course.ground
      normal.set(h(X-.12,Z)-h(X+.12,Z),.24,h(X,Z-.12)-h(X,Z+.12)).normalize()
      depth*=normal.y
    }
    for(const o of course.near?.(X,Z)||[]){
      if(v.cleared.has(o.id))continue
      const d=sphereContact(o,corner,r,offset)
      if(d>0&&d>depth){depth=d;normal.copy(offset)}
    }
    if(depth<=0)continue
    pointVelocity.crossVectors(spin,arm).add(f.velocity)
    const inward=Math.max(0,-pointVelocity.dot(normal))
    const stress=inward+.32*pointVelocity.length()+depth*46
    if(stress>worst){
      worst=stress
      side=Math.sign(x)
      hitNormal.copy(normal)
    }
  }
  if(worst<=0)return
  c.wear=Math.max(c.wear,clamp(worst/5.23,0,1))
  c.side=side
  if(worst<5.23)return
  arm.set(...rackCentre).sub(f.centre).applyQuaternion(f.rotation)
  const velocity=new V().crossVectors(spin,arm).add(f.velocity)
  const closing=Math.max(0,-velocity.dot(hitNormal))
  velocity.addScaledVector(hitNormal,Math.min(11,closing*1.11))
  const b=looseBox(...basketSize,arm.clone().add(f.location),f.rotation.clone(),velocity,new V())
  // The river bank can rise between the four feet of a flat carrier.
  // Add contacts across each broad face for rocks and steep convex banks.
  const [a,h,d]=basketSize
  for(const x of [-a,0,a])for(const z of [-d,-d*.5,0,d*.5,d]){
    if(x&&Math.abs(z)===d)continue
    for(const y of [-h,h])b.corners.push(new V(x,y,z))
  }
  inverse.copy(f.rotation).conjugate()
  b.momentum.copy(spin).applyQuaternion(inverse).divide(b.inverseI).applyQuaternion(f.rotation)
  // Contact on one rim tips the loose basket over that rim.
  offset.set(side*.44,.054,0).applyQuaternion(f.rotation)
  b.momentum.addScaledVector(offset.cross(hitNormal),Math.min(1.81,.18*worst))
  c.releasedAt=v.elapsed
  c.body=b
}
