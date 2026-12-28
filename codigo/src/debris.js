import {Vector3 as V,Quaternion} from 'three'
import {separateRack} from './rackContact.js'
import {clamp} from './stages.js'

// Detached furniture runs on the same clock as the car. Only moving
// pieces have mutable state. A parked object has one immutable final pose.
const lifetime=6
const up=new V(0,1,0),change=new Quaternion(),moment=new V(),spin=new V()
const offset=new V(),contact=new V(),normal=new V(),slip=new V(),v=new V()
const inverse=new Quaternion(),turn=new V(),axis=new V()

function angular(body,momentum,dest){
  return dest.copy(momentum).applyQuaternion(inverse).multiply(body.inverseI).applyQuaternion(body.q)
}
function impulse(body,direction,size){
  turn.crossVectors(offset,direction)
  const mass=1/(1+turn.dot(angular(body,turn,axis)))
  const scale=mass*size
  body.velocity.addScaledVector(direction,scale)
  body.momentum.addScaledVector(turn,scale)
  return scale
}

export function looseBox(a,h,b,x,q,velocity,momentum){
  const inverseI=new V(3/(h*h+b*b),3/(a*a+b*b),3/(a*a+h*h))
  const corners=[]
  for(let i=0;i<8;i++)corners.push(new V(i&1?a:-a,i&2?h:-h,i&4?b:-b))
  return {x,q,velocity,momentum,inverseI,corners,rest:0,age:0}
}

export function launch(o,k){
  const height=o.h*.5
  const start=new V(o.x,o.y+height,o.z)
  const q=new Quaternion().setFromAxisAngle(up,-o.heading)
  const x=start.clone()
  const speed=k.speed*(o.material==='bale'?.76:.88)
  const velocity=new V(k.nx*speed+k.nz*k.drift*.19,Math.min(3.43,speed*.28),k.nz*speed-k.nx*k.drift*.19)
  // Box inertia per unit mass. The sign face is wider than its post.
  const a=o.faceWidth*.5||o.a,b=o.b,h=height
  const momentum=new V(k.nz,0,-k.nx).multiplyScalar(speed*Math.max(.06,h*.61))
  momentum.y=(k.drift*.13+Math.sin(o.id*5.21)*.72)*Math.min(.6,a*a+b*b)
  return {...looseBox(a,h,b,x,q,velocity,momentum),start,origin:q.clone().conjugate()}
}

function advance(body,course,step){
  const {ground,deck}=course
  const {velocity,x,q,momentum,corners}=body
  velocity.y-=9.81*step
  velocity.multiplyScalar(1/(1+step*.059*velocity.length()))
  x.addScaledVector(velocity,step)
  inverse.copy(q).conjugate()
  angular(body,momentum,spin)
  const w=spin.length()
  if(w>1e-5){
    if(w>19)momentum.multiplyScalar(19/w)
    q.premultiply(change.setFromAxisAngle(spin.divideScalar(w),Math.min(w,19)*step)).normalize()
    inverse.copy(q).conjugate()
  }
  let n=0
  for(const corner of corners){
    offset.copy(corner).applyQuaternion(q)
    const gx=x.x+offset.x,gz=x.z+offset.z
    const slab=deck?.height(gx,gz,x.y)
    const dy=(slab??ground(gx,gz))-x.y-offset.y
    if(dy<=0)continue
    ++n
    if(slab!=null)normal.copy(up)
    else normal.set(ground(gx-.15,gz)-ground(gx+.15,gz),.3,ground(gx,gz-.15)-ground(gx,gz+.15)).normalize()
    const depth=dy*normal.y
    x.addScaledVector(normal,Math.min(.095,depth*.34))
    contact.crossVectors(angular(body,momentum,spin),offset).add(velocity)
    const speed=-normal.dot(contact)
    if(speed<=0)continue
    const force=impulse(body,normal,speed*(speed>1.3?1.26:1)+Math.min(.88,depth*.12/step))
    slip.copy(contact).addScaledVector(normal,speed)
    const t=slip.length()
    if(t>.001)impulse(body,slip.divideScalar(-t),Math.min(t,force*1.52))
  }
  momentum.multiplyScalar(1/(1+step*(n?3.84:.3)))
  if(n)velocity.multiplyScalar(1/(1+step*1.5))
  body.age+=step
  body.rest=n&&velocity.lengthSq()<.017&&angular(body,momentum,spin).lengthSq()<.12?body.rest+1:0

}


const local=new V(),point=new V(),surface=new V(),contactForce=new V()
const car=new V(),orientation=new Quaternion(),conjugate=new Quaternion(),carVelocity=new V()
const boxes=[
  // Lower body, windscreen and roof.
  [.785,.337,2.073,.532,0],[.68,.251,1.128,1.092,.133],
  [.592,.104,.82,1.335,.198]
]
const wagonBoxes=[...boxes,[.644,.259,.592,1.083,1.293],[.575,.107,.52,1.322,1.19]]
const through=new V(),lever=new V()

// Use the velocity of the part of the shell that actually touched the
// load. For example, an inverted car can have a stationary roof and a
// moving centre of mass as it rolls over the basket.
function deflect(load,centre,omega){
  inverse.copy(load.q).conjugate()
  const hit=separateRack(load,car,orientation,conjugate,wagonBoxes,(n,arm,p)=>{
    offset.copy(arm)
    through.copy(carVelocity)
    if(omega)through.add(lever.crossVectors(omega,p.sub(centre)))
    contact.crossVectors(angular(load,load.momentum,spin),offset).add(load.velocity).sub(through)
    const speed=-n.dot(contact)
    if(speed>0){
      const kick=impulse(load,n,speed*1.07)
      slip.copy(contact).addScaledVector(n,speed)
      const mag=slip.length()
      if(mag>.001)impulse(load,slip.divideScalar(-mag),Math.min(mag,.22*kick))
    }
  })
  if(hit)load.rest=0
}

export function clearRoof(load,f,omega){
  orientation.copy(f.rotation)
  car.copy(f.centre).applyQuaternion(orientation).negate().add(f.location)
  conjugate.copy(orientation).conjugate()
  carVelocity.copy(f.velocity)
  deflect(load,f.location,omega)
}

function keepClear(body,shapes){
  const {velocity,x,q,momentum,corners}=body
  if(x.distanceToSquared(car)>27)return
  inverse.copy(q).conjugate()
  for(const corner of corners){
    offset.copy(corner).applyQuaternion(q)
    point.copy(offset).add(x)
    local.copy(point).sub(car).applyQuaternion(conjugate)
    if(Math.abs(local.x)>1||Math.abs(local.z)>2.3||local.y<.03||local.y>1.55)continue
    for(const [a,b,c,y,z] of shapes){
      const dx=a-Math.abs(local.x),dy=b-Math.abs(local.y-y),dz=c-Math.abs(local.z-z)
      const depth=Math.min(dx,dy,dz)+.028
      if(depth<0)continue
      if(dx<=dy&&dx<=dz)surface.set(Math.sign(local.x)||1,0,0)
      else if(dy<=dz)surface.set(0,Math.sign(local.y-y)||1,0)
      else surface.set(0,0,Math.sign(local.z-z)||1)
      surface.applyQuaternion(orientation)
      x.addScaledVector(surface,Math.min(.11,depth*.49))
      contactForce.crossVectors(angular(body,momentum,spin),offset).add(velocity).sub(carVelocity)
      const speed=-contactForce.dot(surface)
      if(speed>0)impulse(body,surface,speed*1.16)
      break
    }
  }
}

export function copyBox(b){
  return {...b,x:b.x.clone(),q:b.q.clone(),momentum:b.momentum.clone(),velocity:b.velocity.clone()}
}
export function copyDebris(moving){
  const list=new Map()
  if(moving)for(const [id,b] of moving){
    list.set(id,copyBox(b))
  }
  return list
}
export function moveDebris(v,dt){
  const load=v.carrier?.body
  if(load&&load.rest<42)advance(load,v.course,dt)
  if(!v.debris?.size&&(!load||v.excursion))return
  const p=v.track.sample(v.s)
  const heading=v.field?.heading??p.heading+v.yaw
  if(v.excursion){
    orientation.copy(v.excursion.rotation)
    car.copy(v.excursion.centre).applyQuaternion(orientation).negate().add(v.excursion.location)
    carVelocity.copy(v.excursion.velocity)
  }else{
    car.set(v.field?.x??p.x+v.offset*Math.cos(p.heading),
      (v.field?.y??p.y+v.offset*p.bank)+v.heave,
      v.field?.z??p.z+v.offset*Math.sin(p.heading))
    orientation.setFromAxisAngle(up,-heading)
    carVelocity.set(v.v,v.ride.velocity,-v.u).applyQuaternion(orientation)
  }
  conjugate.copy(orientation).conjugate()
  const shell=v.spec.estate?wagonBoxes:boxes
  // During a roll the shell is solved at the end of the same tick.
  if(load&&!v.excursion)deflect(load)
  for(const [id,b] of v.debris){
    advance(b,v.course,dt)
    keepClear(b,shell)
    if(b.age>lifetime||b.rest>24&&b.x.distanceToSquared(car)>20){
      v.debris.delete(id)
      const landed=Object.freeze({x:b.x,q:b.q,start:b.start,origin:b.origin})
      v.wreckage=Object.freeze(v.wreckage.map(k=>k.id===id?Object.freeze({...k,landed}):k))
    }
  }
}
