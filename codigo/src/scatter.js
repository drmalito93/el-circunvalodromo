import {clamp} from './stages.js'

// Spectators are never contact bodies. Keep the whole running stride clear
// of the car, including a bumper swinging out as the car spins or tumbles.
export const personalSpace=3.56
const sq=(a,b)=>(a.x-b.x)**2+(a.z-b.z)**2
const turn=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a))
export function audience(plan){
  return plan?.people.map(p=>{
    const a=plan.groups[p.group].nodes[p.home]
    return {x:a.x,y:a.y,z:a.z,node:p.home,yaw:p.yaw,look:0,speed:0,walked:0,alert:0,
      next:0,route:null,wait:0,consider:0,escapes:0}
  })
}

function approach(v){
  let x,z,vx,vz,y,line=false
  const flight=v.excursion
  if(flight){
    ;({x,y,z}=flight.location)
    vx=flight.velocity.x;vz=flight.velocity.z
  }else{
    const p=v.track.sample(v.s)
    x=v.field?.x??p.x+v.offset*Math.cos(p.heading)
    z=v.field?.z??p.z+v.offset*Math.sin(p.heading)
    y=v.field?.y??p.y+v.offset*p.bank
    const a=v.field?.heading??p.heading+v.yaw
    vx=v.u*Math.sin(a)+v.v*Math.cos(a)
    vz=-v.u*Math.cos(a)+v.v*Math.sin(a)
    // An on-line driver in a bend follows the verge. An extrapolated
    // tangent would send a whole group fleeing on every clean pass.
    // Drop that assumption as soon as the car slides, rotates or runs wide.
    const across=v.u*Math.sin(v.yaw)+v.v*Math.cos(v.yaw)
    line=!v.field&&Math.abs(v.offset)<v.track.width*.235&&Math.abs(across)<1.02&&
      Math.abs(v.rate-v.u*p.curvature)<.26&&Math.abs(v.yaw)<.16
  }
  const speed=Math.hypot(vx,vz)
  return {x,y,z,vx,vz,speed,line,nx:vx/Math.max(.01,speed),nz:vz/Math.max(.01,speed)}
}

function threat(car,a){
  const x=a.x-car.x,z=a.z-car.z,d2=x*x+z*z
  if(d2<4.39**2)return true
  if(car.line||car.speed<.18||Math.abs(car.y-a.y)>5.5)return false
  const forward=x*car.nx+z*car.nz
  const cross=x*car.nz-z*car.nx
  return forward>0&&forward<3.51+car.speed*1.42&&Math.abs(cross)<3.77
}
function reserve(group,crowd,id,a,goal=false){
  for(const other of group.ids){
    if(id===other)continue
    const b=crowd[other]
    if(sq(a,b)<(goal?1.12:.66)**2)return true
    if(b.route&&sq(a,group.nodes[b.route.at(-1)])<(goal?1.13:.55)**2)return true
  }
  return false
}

// A short flood through the group's walkable ground. Prefer a route at
// right angles to the approaching car. A simple retreat along the verge
// would leave the runner directly in the path of a broadside skid.
function flee(group,crowd,who,car,urgent){
  const a=crowd[who.id],nodes=group.nodes
  const from=new Int16Array(nodes.length).fill(-1)
  const cost=new Float32Array(nodes.length)
  const queue=[a.node]
  from[a.node]=a.node
  const distance=Math.sqrt(sq(a,car)),speed=car.speed
  const nx=speed>.3?car.nx:(a.x-car.x)/Math.max(.001,distance)
  const nz=speed>.3?car.nz:(a.z-car.z)/Math.max(.001,distance)
  const initial=(a.x-car.x)*nz-(a.z-car.z)*nx
  const desired=Math.sign(initial+(.5-who.step)*2.1)||1
  let best=-1,score=-Infinity
  for(let k=0;k<queue.length;k++){
    const n=queue[k],p=nodes[n]
    for(const i of p.links){
      if(from[i]!==-1)continue
      const b=nodes[i],d=cost[n]+Math.sqrt(sq(b,p))
      if(d>7.38||sq(b,car)<Math.min(16,sq(a,car))||reserve(group,crowd,who.id,b))continue
      from[i]=n;cost[i]=d;queue.push(i)
      const cross=(b.x-car.x)*nz-(b.z-car.z)*nx
      const projection=clamp((b.x-car.x)*nx+(b.z-car.z)*nz,0,2.4+speed*2.15)
      const margin=Math.hypot(b.x-car.x-nx*projection,b.z-car.z-nz*projection)
      const value=1.57*Math.min(6.6,margin)+.26*Math.min(6,cross*desired)+
        .74*Math.min(3.2,(b.x-a.x)*group.ox+(b.z-a.z)*group.oz)
        -.66*d-.34*b.slope-(reserve(group,crowd,who.id,b,true)?4:0)
      if(value>score){best=i;score=value}
    }
  }
  if(best<0)return false
  const route=[]
  for(let i=best;i!==a.node;i=from[i])route.push(i)
  a.next=0
  a.route=Object.freeze(route.reverse())
  a.consider=urgent?.14:.39
  if(!a.alert)a.wait=urgent?0:who.late
  a.alert=3.65+who.step
  a.escapes++
  return true
}

// Last-resort sidestep on a sudden spin, landing or recovery. Project onto
// the moving safety perimeter a little at a time instead of jumping to a
// distant refuge. Rejoin a clear patch of ground once the car has passed.
function stepAside(group,crowd,who,car,ground){
  const a=crowd[who.id],dx=a.x-car.x,dz=a.z-car.z
  const d=Math.hypot(dx,dz)
  let nx=d>.001?dx/d:group.ox,nz=d>.001?dz/d:group.oz
  const side=Math.sign((nx*car.nz-nz*car.nx)+(.5-who.step)*.12)
  const slide=side*clamp((personalSpace-d)*.91,.006,.136)
  const x=nx+slide*car.nz,z=nz-slide*car.nx
  const k=(personalSpace+.025)/Math.max(.001,Math.hypot(x,z))
  const oldX=a.x,oldZ=a.z
  a.x=car.x+x*k
  a.z=car.z+z*k
  a.y=ground(a.x,a.z)
  a.walked+=Math.hypot(a.x-oldX,a.z-oldZ)
  a.speed=Math.max(4.5,a.speed)
  a.alert=4;a.wait=0
  let best,score=Infinity
  for(const node of group.nodes){
    if(!node||sq(node,car)<(personalSpace+.23)**2)continue
    const dist=sq(a,node)
    if(dist>score||reserve(group,crowd,who.id,node))continue
    const cost=dist+(threat(car,node)?3:0)
    if(cost<score){score=cost;best=node}
  }
  if(best){
    a.node=best.n
    a.next=0
    a.route=Object.freeze([best.n])
    a.consider=.115
  }
}

function run(group,a,who,car,dt){
  const b=group.nodes[a.route[a.next]]
  const remaining=a.route.length-a.next
  const dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)
  const near=sq(car,a)<5.55**2
  const target=near?6.7:Math.min(who.pace,Math.sqrt((d+.56*(remaining-1))*16)+.31)
  a.speed+=clamp(target-a.speed,-11*dt,(near?29:12.8)*dt)
  const ds=Math.min(d,a.speed*dt)
  const amount=ds/Math.max(.00001,d)
  const heading=Math.atan2(dx,dz)
  a.yaw+=clamp(turn(a.yaw,heading),-11*dt,11*dt)
  a.walked+=ds
  a.x+=dx*amount
  a.z+=dz*amount
  a.y+=(b.y-a.y)*amount
  if(d-ds<.0001){
    a.node=b.n
    a.next++
    if(a.next===a.route.length)a.route=null
  }
}

// Run on the car's fixed 120 Hz clock. Only the small mutable set of
// poses is copied into replay checkpoints, never the navigation grid.
export function scatter(v,dt){
  if(!v.audience)return
  const crowd=v.audience,plan=v.course.crowd,car=approach(v)
  const range=Math.max(24,18+car.speed*1.55)
  for(const group of plan.groups){
    const distance=sq(car,group),far=distance>range*range
    if(distance>82**2&&far&&!group.ids.some(i=>crowd[i].alert||crowd[i].route||crowd[i].speed||crowd[i].look))continue
    for(const id of group.ids){
      const a=crowd[id],who=plan.people[id]
      if(far&&!a.alert&&!a.route&&!a.speed&&distance>82**2&&!a.look)continue
      a.consider=Math.max(0,a.consider-dt)
      a.wait=Math.max(0,a.wait-dt)
      const danger=!far&&threat(car,a)
      const near=sq(a,car)<5.6**2
      if(danger&&!a.consider&&(!a.route||threat(car,group.nodes[a.route.at(-1)]))){
        if(!flee(group,crowd,who,car,near))a.consider=.13
      }
      if(a.route&&(near||!a.wait))run(group,a,who,car,dt)
      else{
        a.speed=Math.max(0,a.speed-21*dt)
        a.alert=Math.max(0,a.alert-dt)
        if(a.alert){
          const watch=Math.atan2(car.x-a.x,car.z-a.z)
          a.yaw+=clamp(turn(a.yaw,watch),-4.3*dt,4.3*dt)
        }
      }
      if(sq(car,a)<personalSpace**2)stepAside(group,crowd,who,car,v.course.ground)
      const looking=distance<80**2&&a.speed<3
      const goal=looking?clamp(turn(a.yaw,Math.atan2(car.x-a.x,car.z-a.z)),-1.69,1.69):0
      a.look+=clamp(goal-a.look,-3.9*dt,3.9*dt)
    }
  }
}
