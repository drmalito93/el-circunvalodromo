import {StoneContact} from './stoneContact.js'
import {launch} from './debris.js'
import {clamp} from './stages.js'
import {touring} from './runningGear.js'
import {strike} from './damage.js'

// Each shape shares a position with a rendered prop. Expand the grid by
// the car's corner radius when inserting, so even the full wooded stage
// only needs one cell lookup per physics tick.
const cell=(x,z)=>Math.floor(x/9)*65536+Math.floor(z/9)
const pad=2.52
export class Course{
  constructor(ground,stream=null){
    this.stream=stream
    this.stone=new StoneContact()
    this.ground=(x,z)=>this.stone.sample(x,z,ground(x,z))
    this.objects=[]
    this.cells=new Map()
  }
  post(base,r,h,material,mass=0,work=0){
    return this.add(base,r*2,r*2,h,0,material,mass,work,r)
  }
  box(base,width,length,h,heading,material,mass=0,work=0){
    return this.add(base,width,length,h,heading,material,mass,work,0)
  }
  panel(a,b,h=1.1,mass=43,work=960,material='wood'){
    const dx=b.x-a.x,dz=b.z-a.z
    return this.box({x:(a.x+b.x)/2,z:(a.z+b.z)/2,y:(a.y+b.y)*.5},
      Math.hypot(dx,dz),.158,h,Math.atan2(dz,dx),material,mass,work)
  }
  // Takes back something added after the stage was built.
  drop(o){
    for(const list of this.cells.values()){
      const i=list.indexOf(o)
      if(i>=0)list.splice(i,1)
    }
  }
  add({x,y,z},width,length,h,heading,material,mass,work,radius){
    const id=this.objects.length
    const a=width*.5,b=length*.5,co=Math.cos(heading),si=Math.sin(heading)
    const o={x,y,z,a,b,h,co,si,heading,id,material,mass,work,radius}
    this.objects.push(o)
    const dx=Math.abs(co)*a+Math.abs(si)*b+pad,dz=Math.abs(si)*a+Math.abs(co)*b+pad
    const x0=Math.floor((x-dx)/9),x1=Math.floor((x+dx)/9)
    const z0=Math.floor((z-dz)/9),z1=Math.floor((z+dz)/9)
    for(let i=x0;i<=x1;i++)for(let j=z0;j<=z1;j++){
      const n=i*65536+j
      const bucket=this.cells.get(n)
      if(bucket)bucket.push(o)
      else this.cells.set(n,[o])
    }
    return o
  }
  near(x,z){return this.cells.get(cell(x,z))}
}

export const contact={}
function post(x,f,r,a,b){
  // Rounded edges on the car, especially between the grille and wings.
  const roll=.109
  const side=clamp(x,-a+roll,a-roll),end=clamp(f,-b+roll,b-roll)
  const dx=side-x,df=end-f
  if(dx*dx+df*df>=(r+roll)**2)return false
  const d=Math.hypot(dx,df)
  if(d<1e-6){
    const left=a-Math.abs(x)<b-Math.abs(f)
    contact.nx=left?x>0?-1:1:0
    contact.nf=left?0:f>0?-1:1
    contact.depth=(left?a-Math.abs(x):b-Math.abs(f))+r
  }else{
    contact.nx=dx/d;contact.nf=df/d;contact.depth=r+roll-d
  }
  contact.x=side-roll*contact.nx
  contact.f=end-roll*contact.nf
  return true
}
// SAT on four horizontal axes. Resolve a face against the overlapping
// segment, so striking a wide wall squarely cannot spin the car in place.
export function slab(x,f,o,a,b,c,s){
  let depth=Infinity,nx=0,nf=0,flush=false
  for(let i=0;i<4;i++){
    const u=i===0?1:i===1?0:i===2?c:-s
    const v=i===0?0:i===1?1:i===2?s:c
    const d=x*u+f*v
    const overlap=a*Math.abs(u)+b*Math.abs(v)+o.a*Math.abs(c*u+s*v)+o.b*Math.abs(c*v-s*u)-Math.abs(d)
    if(overlap<=0)return false
    // At a nearly flush joint a shallow overlap belongs on the continuous
    // outer face. The end of a new span would otherwise hook the bumper at
    // the car's full forward speed. A deeper breach exposes its end again.
    if(i===o.railFace&&overlap<.18)flush=true
    else if(flush||overlap>=depth)continue
    depth=overlap
    const k=d>0?-1:1
    nx=u*k;nf=v*k
  }
  const ca=a*Math.abs(nf)+b*Math.abs(nx),cb=o.a*Math.abs(c*nf-s*nx)+o.b*Math.abs(c*nx+s*nf)
  const centre=x*nf-f*nx
  const across=(Math.max(-ca,centre-cb)+Math.min(ca,centre+cb))*.5
  const span=a*Math.abs(nx)+b*Math.abs(nf)
  contact.x=clamp(across*nf-span*nx,-a,a)
  contact.f=clamp(-across*nx-span*nf,-b,b)
  contact.depth=depth;contact.nx=nx;contact.nf=nf
  return true
}

export function displace(v,p,dx,dz){
  if(v.field){
    v.field.x+=dx;v.field.z+=dz
  }
  const co=Math.cos(p.heading),si=Math.sin(p.heading)
  v.offset+=dx*co+dz*si
  v.s=clamp(v.s+dx*si-dz*co,v.track.entryLimit??-4,v.track.length-.001)
}

export function breakLoose(v,o,nx,nz,ax,az,speed,drift,work){
  const k=Object.freeze({id:o.id,at:v.elapsed,nx,nz,ax,az,speed,drift,work})
  v.wreckage=Object.freeze([...v.wreckage,k])
  v.cleared=new Set(v.cleared).add(o.id)
  v.debris.set(o.id,launch(o,k))
}

function resolve(v,p,o,co,si){
  const {x,f,nx,nf,depth}=contact,c=v.spec
  const lever=f-(c.frontShare-.5)*c.wheelbase
  const arm=lever*nx-x*nf
  const cx=v.v+v.rate*lever,cf=v.u-v.rate*x
  const closing=-(cx*nx+cf*nf)
  const along=cx*nf-cf*nx
  const mass=1/(1/c.mass+arm*arm/c.inertia)
  const energy=closing>0?.5*mass*closing*closing:0
  const dx=nx*co+nf*si,dz=nx*si-nf*co
  const broken=o.mass>0&&energy>o.work
  if(!broken)displace(v,p,dx*(depth+.001),dz*(depth+.001))
  if(closing<=.001)return
  const material=o.material
  const bounce=material==='tree'?.115:material==='stone'?.16:.085
  let impulse=mass*closing*(1+bounce)
  if(broken){
    const remaining=Math.sqrt(Math.max(0,closing*closing-2*o.work/mass))
    const exchange=remaining*1.08/(1/mass+1/o.mass)
    impulse=(closing-remaining)*mass+exchange
    breakLoose(v,o,-dx,-dz,x*co+f*si,x*si-f*co,
      Math.min(20,.84*exchange/o.mass),clamp(along,-8,8),energy)
  }
  const speed=impulse/c.mass
  // Tangential impulse is limited by both Coulomb friction and the
  // effective mass of the moving contact patch.
  const joint=lever*nf+x*nx
  const friction=clamp(-(along+impulse*arm*joint/c.inertia)/(1/c.mass+joint**2/c.inertia),
    -impulse*(broken?.19:.54),impulse*(broken?.19:.54))
  v.v+=(impulse*nx+friction*nf)/c.mass
  v.u+=(impulse*nf-friction*nx)/c.mass
  v.rate=clamp(v.rate+(impulse*arm+friction*joint)/c.inertia,-3.3,3.3)
  if(v.field&&!broken){
    // A wall also arrests upward motion. Share the friction budget with
    // the horizontal graze and apply the residual at the actual lever.
    const k=c.suspension||touring
    const vertical=v.ride.velocity+lever*v.pitchRate-x*v.rollRate
    const inverse=1/v.ride.sprung+lever**2/k.pitchInertia+x*x/k.rollInertia
    const cap=Math.sqrt(Math.max(0,(impulse*.54)**2-friction**2))
    const tangential=clamp(-vertical/inverse,-cap,cap)
    v.ride.velocity+=tangential/v.ride.sprung
    v.pitchRate+=lever*tangential/k.pitchInertia
    v.rollRate-=x*tangential/k.rollInertia
  }
  v.contactSurface=material
  v.hitSide=Math.sign(x)
  if(!broken)v.scrape=Math.max(v.scrape,clamp(Math.abs(along)*.035+closing*.031,0,1))
  if(closing>1.16&&(v.impact<.15||broken)){
    v.impact=Math.max(v.impact,clamp((speed+(broken?.39:1.55))/12,.075,1))
    v.impactCount++
  }
  const y=clamp(o.y+Math.min(o.h*.8,.58)-(v.field?.y??p.y+v.offset*p.bank),.2,1.14)
  const point=v.field?{
    x:v.field.x+co*x+si*f,y:v.field.y+y+v.heave,z:v.field.z+si*x-co*f,
    velocity:{x:cx*co+cf*si,y:v.ride.velocity,z:cx*si-cf*co},
    normal:{x:dx,y:0,z:dz},outside:true
  }:null
  strike(v,{x,y,z:-f,nx,nz:-nf,closing,delta:speed,along,material,breakaway:broken,point})
}
// Clearance at the skid plate, centre floor and rear silencer. The road
// simulation already resolves the four tyres. These probes are for rocks
// between the wheels and for grounding on the crest of a bank.
const skidPads=[[-.29,1.59,.171],[.29,1.59,.171],[0,1.36,.154],
  [-.57,.14,.212],[.57,.14,.212],[-.385,-1.62,.162],[.47,-1.5,.204]]
function underside(v,ground){
  const c=v.spec,f=v.field,k=c.suspension||touring,r=v.ride
  const co=Math.cos(f.heading),si=Math.sin(f.heading)
  for(const [x,a,h] of skidPads){
    const gx=f.x+x*co+a*si,gz=f.z+x*si-a*co
    const lever=a-(c.frontShare-.5)*c.wheelbase
    const y=f.y+v.heave+h+a*(f.grade+r.pitch)+x*(f.cross-r.roll)
    const depth=ground(gx,gz)-y
    if(depth<=0)continue
    const dx=(ground(gx-.15,gz)-ground(gx+.15,gz))/.3
    const dz=(ground(gx,gz-.15)-ground(gx,gz+.15))/.3
    const ny=1/Math.hypot(dx,1,dz)
    const nx=(dx*co+dz*si)*ny,nf=(dx*si-dz*co)*ny
    const vertical=r.velocity+lever*v.pitchRate-x*v.rollRate
    const arm=lever*nx-x*nf
    const closing=-(nx*v.v+nf*v.u+v.rate*arm+vertical*ny)
    const mass=1/(1/r.sprung+arm**2/c.inertia+ny**2*(lever**2/k.pitchInertia+x*x/k.rollInertia))
    const force=Math.max(0,Math.min(mass*(closing+Math.min(1.3,depth*25)),(260000*depth+2600*Math.max(0,closing))/120))
    if(force<1)continue
    v.u+=force*nf/c.mass;v.v+=force*nx/c.mass
    v.rate+=force*arm/c.inertia
    r.velocity+=force*ny/r.sprung
    v.pitchRate+=lever*force*ny/k.pitchInertia
    v.rollRate-=x*force*ny/k.rollInertia
    v.scrape=Math.max(v.scrape,clamp(Math.abs(v.u)*.038,0,1))
    v.contactSurface='rock'
    if(closing>1.8&&force>115){
      const event=strike(v,{x,y:h,z:-a,nx,ny,nz:-nf,material:'rock',closing,
        delta:Math.min(closing,force*4.8/c.mass),along:v.u,
        point:{x:gx,y,z:gz,normal:{x:dx*ny,y:ny,z:dz*ny},outside:true}})
      if(event){
        v.impact=Math.max(v.impact,clamp(closing*.073,.11,.73))
        v.impactCount++;v.hitSide=Math.sign(x)
      }
    }
  }
}

export function collide(v){
  const course=v.course
  if(!course?.near||v.excursion||v.finished)return
  if(v.field&&Math.abs(v.offset)>v.track.width*.5+.35)underside(v,course.ground)
  const p=v.track.sample(v.s)
  let x=v.field?.x??p.x+Math.cos(p.heading)*v.offset
  let z=v.field?.z??p.z+Math.sin(p.heading)*v.offset
  const items=course.near(x,z)
  if(!items?.length)return
  const y=(v.field?.y??p.y+v.offset*p.bank)+v.heave
  const theta=v.field?.heading??p.heading+v.yaw
  const co=Math.cos(theta),si=Math.sin(theta)
  const a=v.spec.halfWidth??.813,b=v.spec.halfLength??2.12
  for(const o of items){
    if(o.deckSlope!=null||y+1.38<o.y-.12||y+.17>o.y+o.h||v.cleared.has(o.id))continue
    const dx=o.x-x,dz=o.z-z
    const u=co*dx+si*dz,f=si*dx-co*dz
    if(o.radius){
      if(Math.abs(u)>a+o.radius||Math.abs(f)>b+o.radius||!post(u,f,o.radius,a,b))continue
    }else if(!slab(u,f,o,a,b,co*o.co+si*o.si,si*o.co-co*o.si))continue
    resolve(v,p,o,co,si)
    if(v.field){x=v.field.x;z=v.field.z}
  }
}

// Closest point on a vertical post or a rotated solid. An airborne
// car can strike a roof, a trunk, or a stack with any part of its hull.
export function sphereContact(o,point,r,normal){
  const dx=point.x-o.x,dz=point.z-o.z
  const x=dx*o.co+dz*o.si,z=dz*o.co-dx*o.si
  const grade=o.deckSlope||0,dy=point.y-o.y+grade*z
  if(dy<-r||dy>o.h+r)return 0
  if(Math.abs(x)>o.a+r||Math.abs(z)>o.b+r)return 0
  let nx=x-clamp(x,-o.a,o.a),nz=z-clamp(z,-o.b,o.b)
  const ny=dy-clamp(dy,0,o.h)
  const distance=Math.hypot(x,z)
  if(o.radius){
    const scale=distance>o.radius?1-o.radius/distance:0
    nx=x*scale;nz=z*scale
  }
  const len=Math.hypot(nx,ny,nz)
  if(len>=r)return 0
  if(len>1e-8){
    if(grade)nz+=grade*ny
    normal.set(nx*o.co-nz*o.si,ny,nz*o.co+nx*o.si).normalize()
    return r-len
  }
  let depth
  if(o.radius){
    depth=o.radius-distance
    if(distance>1e-6)normal.set(x/distance,0,z/distance)
    else normal.set(1,0,0)
  }else if(o.a-Math.abs(x)<o.b-Math.abs(z)){
    depth=o.a-Math.abs(x)
    normal.set(o.co,0,o.si).multiplyScalar(Math.sign(x)||1)
  }else{
    depth=o.b-Math.abs(z)
    normal.set(-o.si,0,o.co).multiplyScalar(Math.sign(z)||1)
  }
  if(Math.min(dy,o.h-dy)<depth){
    depth=Math.min(dy,o.h-dy)
    normal.set(-o.si*grade,1,o.co*grade).normalize().multiplyScalar(dy>o.h*.5?1:-1)
  }
  return depth+r
}
