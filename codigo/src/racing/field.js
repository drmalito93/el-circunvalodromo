import {Vehicle,neutralInput,stepSize} from '../physics.js'
import {forkVehicle} from '../replay.js'
import {followRoad} from '../suspension.js'
import {settleRide} from '../runningGear.js'
import {freshCondition,strike} from '../damage.js'
import {slab,contact,displace} from '../scenery.js'
import {clamp} from '../stages.js'
import {racingLine,paceTable,along} from './line.js'
import {gridPlace,raceOf} from '../circunvalar/circuits.js'
import {paceOf} from './pace.js'
import {LapLog} from './lapLog.js'

// The other cars of a race. Each one is the same solver the player drives, fed
// with pedals and a wheel by a driver who knows the racing line, brakes for
// what the tyres of that very car can do, and looks for a way past. Nothing
// here pushes a car along: no extra grip, power or speed is handed out.
// The whole state is plain data with a seeded start, so a replay runs again.
const think=4
const names=['Ramírez','Quiroga','Pinzón','Cárdenas','Forero','Mahecha','Bohórquez','Sarmiento']
const hash=n=>{const x=Math.sin(n*127.1+11.7)*43758.5453;return x-Math.floor(x)}
const wide=c=>c.halfWidth??.813,long=c=>c.halfLength??2.12

export function placeCar(v,s,offset){
  v.recover(s)
  v.offset=offset
  const p=v.track.sample(s)
  followRoad(v,p,0)
  settleRide(v,p)
}

// The hardest rivals bring a prepared car: more grip and engine than stock.
const gains=['asphalt','gravel','brake','frontStiffness','rearStiffness','clutchCapacity']
const tuned=(spec,extra)=>extra?{...spec,...Object.fromEntries(gains.filter(k=>spec[k]).map(k=>[k,spec[k]*(1+extra)])),
  torque:spec.torque.map(([rpm,nm])=>[rpm,nm*(1+extra)]),
  ...(spec.hybrid&&{hybrid:{...spec.hybrid,torque:spec.hybrid.torque*(1+extra),power:spec.hybrid.power*(1+extra)}})}:spec
export class RaceField{
  // `entries` are {car,livery}, from the front of the grid. The player lines up behind them.
  constructor(track,entries,{climate,course=null,seed=1,laps=track.laps,strength=1,spread=1,extra=0}={}){
    const circuit=track.base
    this.track=track
    this.tick=0
    this.lap=circuit.length
    // Whoever is done carries on for another lap, out of everybody's way.
    const road=raceOf(circuit,laps+1),quiet=course&&Object.assign(Object.create(course),{crowd:null})
    this.drivers=entries.map(({car,livery},i)=>{
      const v=new Vehicle(road,tuned(car.dynamics,extra),climate,quiet,livery),place=gridPlace(track,i)
      placeCar(v,place.s,place.offset)
      const luck=hash(seed+i*17),line=racingLine(circuit,wide(car.dynamics)),grip=paceOf(car,climate.wetness)
      // The front of the grid belongs to the quicker drivers.
      const skill=strength*(1-spread*(.018*i+.02*luck))
      grip.lateral*=.9*skill*(1+extra);grip.brake*=.86*skill*(1+extra)
      return {id:i,name:names[(seed+i*3)%names.length],car,livery,v,line,skill,grip,pace:paceTable(line,grip),
        shift:place.offset-along(line,line.offset,place.s),goal:0,pass:null,wait:.12+.3*hash(seed*3+i),
        input:neutralInput(),still:0,back:0,out:0,done:null,laps:[]}
    })
    this.hits=0
    // More people on the road, as {v,driver,done,away}. They drive themselves.
    this.others=[]
    this.log=new LapLog(circuit.length)
  }
  fork(){
    const copy=Object.assign(Object.create(RaceField.prototype),this)
    copy.log=null
    copy.drivers=this.drivers.map(d=>({...d,v:forkVehicle(d.v),input:{...d.input},pass:d.pass&&{...d.pass},laps:[...d.laps]}))
    return copy
  }
  // Engines on the grid, before the lights go out.
  stage(dt){for(const d of this.drivers)d.v.stage(.35+.3*Math.sin(this.tick*.02+d.id*2)**2,dt);this.tick++}
  between(a,b){const gap=b-a;return gap-this.lap*Math.round(gap/this.lap)}
  advance(player,dt=stepSize){
    // Going off costs time enough on a circuit.
    if(player)player.penalty=0
    if(player&&!player.finished)this.log?.tick(player)
    const racing=player&&!player.finished&&!player.excursion?player:null
    const people=this.others.filter(o=>!o.away&&o.done===null).map(o=>o.v)
    if(racing)people.unshift(racing)
    const count=this.drivers.length,all=[...this.drivers.map(d=>d.v),...people]
    for(const d of this.drivers){
      if(d.gone)continue
      if((this.tick+d.id)%think===0)this.drive(d,all,dt*think)
      d.v.advance(d.input,{transmission:'auto'},dt)
      while(d.v.splits.length>d.laps.length)d.laps.push(d.v.splits[d.laps.length])
      if(d.done===null&&!d.sure&&d.v.s>=this.track.length)d.done=d.v.elapsed
      if(d.v.finished)d.gone=true
    }
    // People pass through each other: over a network nobody agrees on such a blow.
    for(let i=0;i<count;i++)for(let j=i+1;j<all.length;j++)this.touch(all[i],all[j],all[j]===racing)
    this.tick++
  }
  drive(d,all,dt){
    const {v,line,input}=d,c=v.spec,half=wide(c),L=long(c)
    Object.assign(input,{gas:0,brake:0,turn:0,hand:false,shift:0,analog:true,wheel:true})
    if(v.excursion||v.retired||v.condition.failure){
      // Off the road or broken down: some seconds lost, then back on the tarmac.
      d.out+=dt
      input.brake=1
      if(d.out>4.5)this.rescue(d,all)
      return
    }
    d.out=Math.abs(v.offset)>8?d.out+dt:0
    if(d.out>4){this.rescue(d,all);return}
    if(d.wait>0){d.wait-=dt;input.brake=.6;return}
    const p=v.track.sample(v.s),u=Math.max(0,v.u)
    const edge=(s,side)=>side<0?along(line,line.lo,s)+.15:along(line,line.hi,s)-.15
    const calm=d.done===null?1:.8,brakeAt=1.5+u*.5
    let target=along(line,d.pace,v.s+u*.12)*calm
    let lo=-Infinity,hi=Infinity,follow=Infinity,front=null
    const home=along(line,line.offset,v.s)
    for(const o of all){
      if(o===v)continue
      const ds=this.between(v.s,o.s),reach=L+long(o.spec),room=half+wide(o.spec)+.4
      if(ds<-reach-4||ds>75)continue
      const gap=ds-reach
      if(gap<.8&&ds>-reach-.6){
        // Side by side: leave the other car its strip of road.
        if(o.offset>v.offset)hi=Math.min(hi,o.offset-room);else lo=Math.max(lo,o.offset+room)
        continue
      }
      if(gap<0)continue
      const mine=along(line,line.offset,o.s)+d.shift,closing=u-o.u
      const blocked=Math.abs(mine-o.offset)<room||Math.abs(v.offset-o.offset)<room&&gap<u*.5
      if(!blocked)continue
      // Whoever is quicker here is not in the way.
      if(gap>4+u*.35&&gap>closing*3.2)continue
      if(!front||gap<front.gap)front={o,gap,room,closing}
    }
    if(d.pass){
      const {o,side}=d.pass,other=all[o],ds=other?this.between(v.s,other.s):-99
      d.pass.left-=dt
      if(ds<-(L+long(other?.spec??c))-1.5||ds>60||d.pass.left<0)d.pass=null
      else d.goal=other.offset+side*(half+wide(other.spec)+.5)-along(line,line.offset,other.s)
    }
    // Nobody dives into a hairpin: there is one way round it.
    let hairpin=0
    for(let m=0;m<=24+u*1.6;m+=6)hairpin=Math.max(hairpin,Math.abs(along(line,line.bend,v.s+m)))
    if(hairpin>.09&&d.pass&&this.between(v.s,all[d.pass.o]?.s??v.s)>L)d.pass=null
    if(front){
      const {o,gap,room}=front,index=all.indexOf(o)
      if(!d.pass||d.pass.o!==index){
        let best=null
        for(const side of [-1,1]){
          const at=o.offset+side*(room+.1)
          let free=true
          for(const ahead of [0,8,16,26])if(side<0?at<edge(o.s+ahead,-1):at>edge(o.s+ahead,1))free=false
          for(const q of all)if(q!==o&&q!==v){
            const ds=this.between(v.s,q.s)
            if(ds>-L-long(q.spec)-1-Math.max(0,q.u-u)&&ds<gap+24&&Math.abs(q.offset-at)<half+wide(q.spec)+.25)free=false
          }
          // The inside of the next bend is worth going for.
          let inside=0
          for(const ahead of [15,30,45])inside+=Math.sign(along(line,line.bend,v.s+ahead))*Math.min(1,Math.abs(along(line,line.bend,v.s+ahead))*60)
          const cost=Math.abs(at-v.offset)-.45*side*inside
          if(free&&(!best||cost<best.cost))best={side,cost}
        }
        d.pass=best&&(hairpin<.09&&target>o.u+.3||o.u<2)?{o:index,side:best.side,left:7}:null
      }
      // Until there is room beside it, no faster than the car in front.
      if(Math.abs(v.offset-o.offset)<room-.1)follow=Math.max(0,o.u+(gap-1.2-.06*u)*(d.pass?1.3:.8))
    }
    if(!d.pass)d.goal=0
    d.shift+=clamp(d.goal-d.shift,-1,1)*Math.min(1,dt*(1.2+Math.min(1.6,u*.09)))
    // Steer for a point down the road, with the wheel held against a slide.
    const look=3.2+.36*u,s=v.s+look,q=v.track.sample(s)
    let at=along(line,line.offset,s)+d.shift
    at=clamp(at,Math.max(edge(s,-1),Math.min(lo,edge(s,1))),Math.min(edge(s,1),Math.max(hi,edge(s,-1))))
    const x=v.field?.x??p.x+Math.cos(p.heading)*v.offset,z=v.field?.z??p.z+Math.sin(p.heading)*v.offset
    const facing=v.field?.heading??p.heading+v.yaw
    const dx=q.x+Math.cos(q.heading)*at-x,dz=q.z+Math.sin(q.heading)*at-z
    const right=dx*Math.cos(facing)+dz*Math.sin(facing),fore=dx*Math.sin(facing)-dz*Math.cos(facing)
    const bend=2*right/Math.max(4,dx*dx+dz*dz)
    const wheel=Math.atan(c.wheelbase*bend)*(1+.0022*u*u)+(bend*u-v.rate)*.1*Math.min(1,u/8)+Math.atan2(v.v,Math.max(5,u))*.35
    input.turn=clamp((fore<0?Math.sign(right||1)*c.maxSteer:wheel)/c.maxSteer,-1,1)
    // Away from the line the same bend is tighter or longer.
    const off=v.offset-home,k=along(line,line.bend,v.s)
    target*=1-clamp(Math.abs(off)*Math.abs(k)*1.1,0,.2)
    if(Math.abs(v.offset)>Math.max(-edge(v.s,-1),edge(v.s,1))+.6)target=Math.min(target,14)
    const want=Math.min(target,follow),error=want-u
    const slide=Math.abs(v.v-(c.frontShare-.5)*c.wheelbase*v.rate)/Math.max(6,u)
    input.gas=clamp(.35+error*.8,0,1)*clamp(1.25-slide*4.5,.15,1)*(1-.55*clamp(v.wheelSlip,0,1))
    // Shed what the next metres ask for, with what the bend leaves of the grip.
    const then=Math.min(along(line,d.pace,v.s+brakeAt)*calm*Math.min(1,target/Math.max(1,along(line,d.pace,v.s+u*.12)*calm)),follow+2)
    const need=Math.max((u*u-then*then)/(2*brakeAt)-9.81*p.slope,-error*1.6)
    if(error<.6&&need>1||error<-1){
      const used=Math.min(1,Math.abs(u*v.rate)/d.grip.lateral)
      input.gas=0
      input.brake=clamp(Math.min(need,d.grip.brake*1.1*Math.sqrt(1-.9*used*used))/c.brake,0,1)*(1-.6*clamp(v.lockup,0,1))
    }
    if(want>1&&u<8&&error>0)input.gas=Math.max(input.gas,.6)
    // Nose against a wall or another car: back off and try again.
    d.still=u<1.2&&want>1?d.still+dt:0
    if(d.still>1.6&&d.back<=0){d.back=1.8;d.tries=(d.tries??0)+1;d.still=0}
    if(u>6)d.tries=0
    if(d.back>0){
      d.back-=dt
      input.gas=0;input.brake=1;input.turn=-input.turn
      if(d.back<=0&&d.tries>2){d.tries=0;this.rescue(d,all)}
    }
  }
  // The driver asked to be put back on the road, clear of the others.
  putBack(v){
    this.log?.spoil()
    let s=Math.min(v.s,this.track.length-1)
    for(let i=0;i<12&&this.drivers.some(d=>!d.gone&&Math.abs(this.between(s,d.v.s))<8);i++)s-=8
    const {condition}=v
    placeCar(v,Math.max(this.track.entryLimit,s),0)
    if(condition.failure)v.condition=freshCondition()
  }
  rescue(d,all){
    let {s}=d.v
    // Not on top of anyone.
    for(let i=0;i<8&&all.some(o=>o!==d.v&&Math.abs(this.between(s,o.s))<9);i++)s-=9
    const {lights,elapsed}=d.v
    d.v.condition=freshCondition()
    placeCar(d.v,Math.max(d.v.track.entryLimit,s),clamp(along(d.line,d.line.offset,s),-3,3))
    Object.assign(d.v,{lights,elapsed})
    Object.assign(d,{shift:0,goal:0,pass:null,out:0,still:0,back:0,wait:.4,saved:(d.saved??0)+1})
  }
  // Two cars in contact share the blow by their weight and where it lands.
  touch(a,b,own){
    if(a.excursion||b.excursion)return
    const ca=a.spec,cb=b.spec,reach=long(ca)+long(cb)
    if(Math.abs(this.between(a.s,b.s))>reach+1||Math.abs(a.offset-b.offset)>reach)return
    const p=a.track.sample(a.s),q=b.track.sample(b.s)
    const ax=a.field?.x??p.x+Math.cos(p.heading)*a.offset,az=a.field?.z??p.z+Math.sin(p.heading)*a.offset
    const bx=b.field?.x??q.x+Math.cos(q.heading)*b.offset,bz=b.field?.z??q.z+Math.sin(q.heading)*b.offset
    const ta=a.field?.heading??p.heading+a.yaw,tb=b.field?.heading??q.heading+b.yaw
    const co=Math.cos(ta),si=Math.sin(ta),oc=Math.cos(tb),os=Math.sin(tb),dx=bx-ax,dz=bz-az
    if(!slab(co*dx+si*dz,si*dx-co*dz,{a:wide(cb),b:long(cb)},wide(ca),long(ca),co*oc+si*os,si*oc-co*os))return
    const {x,f,nx,nf,depth}=contact,wx=nx*co+nf*si,wz=nx*si-nf*co
    const share=cb.mass/(ca.mass+cb.mass),slack=Math.max(0,depth-.01)
    displace(a,p,wx*slack*share,wz*slack*share)
    displace(b,q,-wx*slack*(1-share),-wz*slack*(1-share))
    // The same point and the same direction, seen from the other car.
    const px=ax+co*x+si*f-bx,pz=az+si*x-co*f-bz,x2=oc*px+os*pz,f2=os*px-oc*pz
    const nx2=-(wx*oc+wz*os),nf2=-(wx*os-wz*oc)
    const l1=f-(ca.frontShare-.5)*ca.wheelbase,l2=f2-(cb.frontShare-.5)*cb.wheelbase
    const sx=a.v+a.rate*l1,sf=a.u-a.rate*x,ox=b.v+b.rate*l2,of=b.u-b.rate*x2
    const closing=-(sx*nx+sf*nf)-(ox*nx2+of*nf2)
    if(closing<=.02)return
    const arm1=l1*nx-x*nf,arm2=l2*nx2-x2*nf2
    const impulse=1.1*closing/(1/ca.mass+arm1*arm1/ca.inertia+1/cb.mass+arm2*arm2/cb.inertia)
    const slip=(sx*nf-sf*nx)-(ox*nf2-of*nx2)*-1
    const rub=clamp(slip*200,-.12*impulse,.12*impulse)
    const hit=(v,c,nx,nf,arm,rub)=>{
      v.v+=(impulse*nx-rub*nf)/c.mass
      v.u+=(impulse*nf+rub*nx)/c.mass
      v.rate=clamp(v.rate+impulse*arm*.8/c.inertia,-2.3,2.3)
      v.contactSurface='steel'
      v.scrape=Math.max(v.scrape,clamp(Math.abs(slip)*.03+closing*.03,0,1))
      if(closing>1.16&&v.impact<.15){v.impact=clamp((impulse/c.mass+1.55)/12,.075,1);v.impactCount++}
    }
    hit(a,ca,nx,nf,arm1,rub);hit(b,cb,nx2,nf2,arm2,-rub)
    a.hitSide=Math.sign(x);b.hitSide=Math.sign(x2)
    if(closing>1.6){
      // Race bodywork: dents show, but a nudge does not end anybody's day.
      const soft=.5
      strike(a,{x,y:.55,z:-f,nx,nz:-nf,closing:closing*soft,delta:impulse/ca.mass*soft,along:slip,material:'steel'})
      strike(b,{x:x2,y:.55,z:-f2,nx:nx2,nz:-nf2,closing:closing*soft,delta:impulse/cb.mass*soft,along:slip,material:'steel'})
    }
    if(own)this.hits++
  }
  // Everyone in order: first those who finished, by time, then by distance.
  standings(player){
    const rows=this.drivers.map(d=>({driver:d,s:Math.min(d.v.s,this.track.length),done:d.done,v:d.v}))
    for(const o of this.others)rows.push({driver:o.driver,s:Math.min(o.v.s,this.track.length),done:o.done,v:o.v,person:true,out:o.out})
    if(player)rows.push({you:true,s:player.s,done:player.finished?player.time:null,v:player})
    return rows.sort((a,b)=>(a.done??Infinity)-(b.done??Infinity)||b.s-a.s)
  }
  get settled(){return this.drivers.every(d=>d.done!==null)}
}
