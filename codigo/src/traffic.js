import {slab,contact,displace} from './scenery.js'
import {strike} from './damage.js'
import {clamp} from './stages.js'
import {roadOf} from './roads.js'

// City traffic for Free Roam and NO VECI. Every car keeps to a lane of one of
// two flows: the driver's own carriageway, and the stage that runs the other
// way along the same avenue. Where the avenue is a single two-way road, both
// flows share it. The whole state is plain data and its random numbers come
// from a seed, so a replay drives the very same traffic past the camera.
export const models=[
  {name:'renault-logan',mass:1040,share:20,pace:14.5},
  {name:'renault-9',mass:880,share:11,pace:13},
  {name:'renault-4-light',mass:720,share:10,pace:11.5},
  {name:'volkswagen-escarabajo-light',mass:820,share:7,pace:11.5},
  {name:'renault-duster',mass:1250,share:14,pace:15},
  {name:'hyundai-tucson',mass:1500,share:11,pace:15},
  {name:'volkswagen-golf',mass:950,share:9,pace:14.5},
  {name:'mercedes-sprinter',mass:2300,share:8,pace:13},
  // The buses of the SITP work the city, a little less the climb to Patios, and never the road to Choachí.
  {name:'buseta',mass:5200,share:10,patios:9,choachi:0,yerbabuena:0,pace:11.5},
  // Motorcycles, with the weight of their riders. They have places of their own.
  {name:'moto-domicilios',mass:210,share:42,pace:16,bike:true},
  {name:'moto-trabajo',mass:200,share:24,pace:15,bike:true},
  {name:'moto-naked',mass:215,share:18,pace:17,bike:true},
  {name:'moto-scooter',mass:205,share:16,pace:15,bike:true},
  // The tow truck with the stranded Captiva on its bed. One at a time, in NO VECI.
  {name:'camabaja',mass:6100,share:1,pace:12,tow:true},
  // The long Sprinters that work the roads to Choachí and La Calera, each with its
  // own sign. They are seen more there than in the city.
  {name:'sprinter-intermunicipal',mass:3100,share:2,choachi:18,patios:0,yerbabuena:0,pace:14},
  {name:'sprinter-calera',mass:3100,share:2,choachi:0,patios:18,yerbabuena:6,pace:14},
  // The short hybrid of TransMilenio, that only works the Carrera Séptima.
  {name:'bus-hibrido',mass:11900,share:0,septima:22,pace:11.5}
]
// Outer size without the mirrors, as measured by tools/circunvalar/trafico.mjs and hibrido.mjs.
const sizes=[[1.74,4.29],[1.64,4.06],[1.46,3.66],[1.53,4.07],[1.8,4.32],[1.82,4.48],[1.68,3.99],[2,5.9],[2.45,8.6],[.71,2.12],[.71,1.96],[.7,2],[.75,1.93],[2.28,7.64],[2,6.95],[2,6.95],[2.58,12.2]]
models.forEach((m,i)=>{[m.halfWidth,m.halfLength]=sizes[i].map(x=>x/2)})
// Bogotá drives white, grey, black and red, and its taxis are yellow.
export const paints=[0xe9e9e6,0xe9e9e6,0x9ba0a4,0x55595d,0x1b1d20,0x8e1d1f,0x24406b,0x6d7a5a,0xc7b48c]
export const taxi=0xf2b705
// These bring their colours in the mesh: the buses, in the blue and yellow of the SITP,
// the tow truck and the intercity vans.
const painted=0xffffff

export const densities={low:.55,normal:1,high:1.6}
// On a road with one lane each way, passing needs gaps in what comes.
const rural=.4
// A shared stretch longer than this counts as such a road, too.
const longStretch=3000
const ahead=480,behind=150,think=12
// Half of a bike and half of a car, with a hand of air. Buses leave no room.
const squeeze=1.48
// Metres before a lane ends, where three or four go on as fewer, to leave it in.
const merging=130
// Half the length over which the traffic follows the paint to another count of lanes.
const taper=25
const stretch=(plan,s)=>{let i=plan.length-1;while(i>0&&plan[i][0]>s)i--;return i}
// Seconds without a tow truck once one is left behind.
const rest=40
const kind=m=>m.tow?2:m.bike?1:0
const choices=[0,1,2].map(k=>models.map((m,model)=>({model,avenue:m.share,choachi:m.choachi??m.share,patios:m.patios??m.share,septima:m.septima??m.share,yerbabuena:m.yerbabuena??m.share,kind:kind(m)})).filter(m=>m.kind===k))

export class Traffic{
  constructor(track,opposite=null,{density='normal',seed=1,limit=1,bikes=false,tow=false}={}){
    this.flows=[track,opposite].filter(Boolean)
    this.seed=seed>>>0||1
    this.tick=0
    this.clock=0
    this.focus=[0,0]
    this.across=[0,0]
    this.hits=0
    this.serial=0
    this.passes=[]
    const thin=densities[density]*limit*(opposite?.mirror?rural:1)
    const count=Math.max(3,Math.round(11*thin)),extra=bikes?Math.max(2,Math.round(4*thin)):0
    // How many of each flow a long shared stretch takes, cars and bikes.
    this.room=opposite&&!opposite.mirror?[count,extra].map(n=>Math.max(2,Math.round(n*rural))):null
    this.cars=this.flows.flatMap((_,flow)=>[
      ...Array.from({length:count},()=>({flow,active:false,wait:0})),
      ...Array.from({length:extra},()=>({flow,bike:true,active:false,wait:0}))])
    if(tow)this.cars.push({flow:0,tow:true,active:false,wait:0})
  }
  fork(){
    const copy=Object.assign(Object.create(Traffic.prototype),this)
    copy.focus=[...this.focus];copy.across=[...this.across]
    copy.cars=this.cars.map(car=>({...car}))
    copy.passes=[...this.passes]
    return copy
  }
  random(){
    let t=this.seed=this.seed+0x6d2b79f5>>>0
    t=Math.imul(t^t>>>15,t|1)
    t^=t+Math.imul(t^t>>>7,t|61)
    return ((t^t>>>14)>>>0)/4294967296
  }
  shared(flow,s){
    const [a,b]=this.flows[flow].twoWay??[1,0]
    return s>=a&&s<=b
  }
  lane(flow,s,lane){
    const p=this.flows[flow].sample(s)
    // A gate of the toll takes one car, in the middle.
    if(p.left+p.right<4)return 0
    const plan=this.flows[flow].lanes
    if(plan&&!this.shared(flow,s))return this.painted(plan,p,s,lane+.5)
    return lane?-clamp(p.left??4,2.4,4.6)*.5:clamp(p.right??4,2.4,4.6)*.5
  }
  // How far right of the axis a place is that lies `lane` lanes in from the right
  // edge, by the paint. Where the count changes the lines move over gently.
  painted(plan,p,s,lane){
    const i=stretch(plan,s),place=n=>p.right-(p.left+p.right)*Math.min(lane,n-.5)/n
    const [from,n]=plan[i],before=i?plan[i-1][1]:n,after=plan[i+1]?.[1]??n,till=plan[i+1]?.[0]??Infinity
    const ease=x=>x*x*(3-2*x)
    let x=place(n)
    if(before!==n&&s-from<taper)x+=(place(before)-x)*ease(.5-(s-from)/taper/2)
    if(after!==n&&till-s<taper)x+=(place(after)-x)*ease(.5-(till-s)/taper/2)
    return x
  }
  // How many lanes the traffic of a flow uses. Only the Séptima has more than two.
  lanes(flow,s){
    const plan=this.flows[flow].lanes
    return this.shared(flow,s)?1:plan?plan[stretch(plan,s)][2]:2
  }
  // Where the next lane ends, and how many go on from there.
  narrows(flow,s){
    const {lanes:plan,twoWay}=this.flows[flow],[start]=twoWay??[Infinity]
    if(plan&&!this.shared(flow,s)){
      const i=stretch(plan,s),now=plan[i][2]
      for(let k=i+1;k<plan.length&&plan[k][0]<Math.min(s+merging,start>s?start:Infinity);k++)if(plan[k][2]<now)return [plan[k][0]-s,plan[k][2]]
    }
    return [start-s,1]
  }
  // Whether a long shared stretch has all the traffic that leaves gaps to pass.
  full(car,s){
    const {flow}=car,[a,b]=this.flows[flow].twoWay??[1,0]
    if(!this.room||car.tow||b-a<longStretch||s<a||s>b)return false
    return this.cars.filter(o=>o!==car&&o.active&&o.flow===flow&&!o.tow&&!o.bike===!car.bike&&this.shared(flow,o.s)).length>=this.room[car.bike?1:0]
  }
  // The line between a lane and the one on its right.
  seam(flow,s,lane){
    const plan=this.flows[flow].lanes
    return plan&&!this.shared(flow,s)?this.painted(plan,this.flows[flow].sample(s),s,lane):0
  }
  // The line a car keeps to. Bikes ride off the middle of their lane, and
  // between two lanes when they slip past a queue: `split` is the left one.
  line(car,lane=car.lane){
    if(car.split)return this.seam(car.flow,car.s,car.split)
    return this.lane(car.flow,car.s,lane)+(car.bike?car.aside*(lane?-1:1):0)
  }
  // Whether both lanes leave a bike room between them, here and further on.
  between(flow,s,left=1){
    for(const d of [-10,0,30,60,90,120]){
      if(this.shared(flow,s+d)||this.lanes(flow,s+d)<=left)return false
      const seam=this.seam(flow,s+d,left)
      if(this.lane(flow,s+d,left-1)-seam<squeeze||this.lane(flow,s+d,left)-seam>-squeeze)return false
    }
    return true
  }
  // Where the driver is along each flow, and how far to its right.
  locate(v){
    const p=v.track.sample(v.s)
    const x=v.field?.x??p.x+Math.cos(p.heading)*v.offset,z=v.field?.z??p.z+Math.sin(p.heading)*v.offset
    this.focus[0]=v.s;this.across[0]=v.offset
    const other=this.flows[1]
    if(!other)return
    if(other.mirror){this.focus[1]=other.length-v.s;this.across[1]=-v.offset;return}
    if(other.facing){
      this.focus[1]=other.facing(v.s)
      // Out of reach where each direction has its own road.
      this.across[1]=this.shared(0,v.s)?-v.offset:99
      return
    }
    let best=Infinity,at=this.focus[1]
    const look=(from,to,step)=>{
      for(let s=from;s<=to;s+=step){
        const q=other.sample(s),d=(q.x-x)**2+(q.z-z)**2
        if(d<best){best=d;at=s}
      }
    }
    if(this.found)look(at-60,at+60,6)
    // The two carriageways part ways in the south, so look again from afar.
    if(!this.found||best>90**2&&this.tick%(think*10)===0)look(-220,other.length+220,20)
    look(at-19,at+19,2)
    this.found=true
    const q=other.sample(at),dx=x-q.x,dz=z-q.z
    this.focus[1]=at+dx*Math.sin(q.heading)-dz*Math.cos(q.heading)
    this.across[1]=dx*Math.cos(q.heading)+dz*Math.sin(q.heading)
  }
  // Put a car on the road at the first try that leaves room around it, also
  // from cars that have not finished leaving that lane.
  place(car,from,to){
    const {flow}=car,track=this.flows[flow],r=()=>this.random(),list=choices[kind(car)],part=roadOf(this.flows[0]),total=list.reduce((sum,m)=>sum+m[part],0)
    for(let tries=0;tries<5;tries++){
      const s=from+(to-from)*r()
      if(s<-190||s>track.length+190||this.full(car,s))continue
      let pick=r()*total,which=0
      while((pick-=list[which][part])>0&&which<list.length-1)which++
      const {model}=list[which],slow=models[model].mass>2000,lane=this.pick(flow,s,slow,r),length=models[model].halfLength
      if(this.cars.some(o=>o!==car&&o.active&&o.flow===flow&&(o.lane===lane||Math.abs(o.offset-this.lane(flow,s,lane))<2.2)&&Math.abs(o.s-s)<length+models[o.model].halfLength+11))continue
      const aside=car.bike?.9*r()-.25:0
      const offset=this.lane(flow,s,lane)+aside*(lane?-1:1),pace=models[model].pace*(.85+.35*r())*(lane?1.12:1)
      const cab=model===0&&r()<.55
      Object.assign(car,{active:true,id:++this.serial,s,lane,offset,model,pace,u:Math.min(pace,this.bend(track,s)),w:0,yaw:0,spin:0,
        paint:cab?taxi:slow&&model!==7?(r(),painted):paints[Math.floor(r()*paints.length)],
        brake:0,signal:0,turnIn:0,hurt:0,turn:0,passed:false,gap:Infinity,met:s>this.focus[flow],patience:r()*6,
        ...car.bike&&{aside,split:false,lean:0}})
      return true
    }
    car.active=false
    car.wait=.4+r()
    return false
  }
  // Slow ones keep to the right.
  pick(flow,s,slow,r){
    const lanes=this.lanes(flow,s)
    if(lanes===1)return 0
    const draw=r()
    if(lanes===2)return draw<(slow?.85:.55)?0:1
    return draw<(slow?.7:.36)?0:draw<(slow?.95:.72)?1:2
  }
  bend(track,s){
    let tight=0
    for(const d of [0,12,24])tight=Math.max(tight,Math.abs(track.sample(s+d).curvature))
    return Math.sqrt(2.5/Math.max(.002,tight))
  }
  populate(v){
    this.locate(v)
    for(const car of this.cars){
      const f=this.focus[car.flow]
      this.place(car,f+(car.flow?-ahead:26),f+(car.flow?behind:ahead))
    }
    this.clear(v)
  }
  // Room for a driver who is put back on the road.
  clear(v){
    this.locate(v)
    for(const car of this.cars)if(Math.abs(car.s-this.focus[car.flow])<22&&(!car.flow||Math.abs(this.across[1])<7))car.active=false
  }
  plan(car,v){
    const {flow}=car,track=this.flows[flow],size=models[car.model]
    const [narrow,left]=this.narrows(flow,car.s),far=left>1?merging:240
    // Before a lane ends, it queues as one with the lane next to it, so they can close up.
    const zip=!this.shared(flow,car.s)&&narrow>0&&narrow<far&&car.lane>=left-1
    // What is ahead and behind in a lane, here (null) or between two, as in .5.
    const front=(lane,width)=>{
      const middle=lane===null?car.offset:Number.isInteger(lane)?this.line({...car,split:false},lane):this.seam(flow,car.s,lane+.5)
      let gap=Infinity,speed=Infinity,back=Infinity,backSpeed=0
      const see=(s,offset,u,half,wide)=>{
        if(Math.abs(offset-middle)>size.halfWidth+wide+width)return
        const d=s-car.s
        if(d>0&&d-half-size.halfLength<gap){gap=d-half-size.halfLength;speed=u}
        if(d<=0&&-d-half-size.halfLength<back){back=-d-half-size.halfLength;backSpeed=u}
      }
      for(const o of this.cars)if(o!==car&&o.active&&o.flow===flow&&Math.abs(o.s-car.s)<90)
        {
        // A bike between the lanes counts for whoever wants to cross over.
        // So does whoever is on the way into this lane, to whoever comes behind it.
        const joining=lane===null&&!car.split&&!o.split&&!o.hurt&&o.lane===car.lane
        const there=zip&&lane===null&&o.lane>=left-1||joining||(o.split?lane!==null&&Math.abs(o.split-.5-lane)<=.5:lane===o.lane)
        see(o.s,there?middle:o.offset,o.u,models[o.model].halfLength,models[o.model].halfWidth)
      }
      if(!v.excursion)see(this.focus[flow],this.across[flow],flow?-v.u:v.u,v.spec.halfLength??2.1,v.spec.halfWidth??.81)
      return {gap,speed,back,backSpeed}
    }
    if(car.hurt>0){car.brake=1;car.pull=0;return}
    const now=front(null,.05),want=Math.min(car.pace,this.bend(track,car.s))
    // The intelligent driver model of Treiber, Hennecke and Helbing (2000).
    const closing=now.gap<120?car.u-now.speed:0,room=2.6+Math.max(0,1.25*car.u+car.u*closing/(2*Math.sqrt(1.5*2.4)))
    let pull=1.5*(1-(car.u/Math.max(1,want))**4-(now.gap<120?(room/Math.max(.4,now.gap))**2:0))
    if(car.lane>=left&&narrow>0&&narrow<45)pull=Math.min(pull,-.12*car.u*car.u/Math.max(4,narrow-6)*4)
    car.pull=clamp(pull,-7.5,1.5)
    car.brake=car.pull<-.7||car.u<.4?clamp(-car.pull/4,.3,1):0
    if(car.bike&&this.filter(car,now,want,front))return
    // Changing lanes: signal first, look again, then go.
    car.patience-=.1
    if(car.signal){
      car.turnIn-=.1
      if(car.turnIn<=0&&car.turnIn>-.15){
        const lane=car.lane-car.signal,side=front(lane,.25)
        if(lane<Math.max(2,this.lanes(flow,car.s))&&side.gap>7+3*Math.max(0,car.u-side.speed)&&side.back>Math.max(5,1.6*(side.backSpeed-car.u)+4))car.lane=lane
        else{car.signal=0;car.patience=1+3*this.random()}
      }else if(car.turnIn<=-.15&&Math.abs(car.offset-this.line(car))<.3){car.signal=0;car.patience=4+8*this.random()}
      return
    }
    const lanes=this.lanes(flow,car.s),closes=narrow>0&&narrow<far-10
    const must=car.lane>=lanes||car.lane>=left&&closes,shared=this.shared(flow,car.s)
    if(shared){if(car.lane){car.lane=0}return}
    if(!must&&(car.patience>0||left===1&&closes))return
    const held=now.gap<32&&now.speed<want-1.2,home=car.lane>0&&this.random()<.05
    for(const lane of must?[car.lane-1]:[car.lane+1,car.lane-1]){
      if(lane<0||lane>=lanes||closes&&lane>=left)continue
      const side=front(lane,.25)
      if((must||held&&side.gap>now.gap+12||home&&lane<car.lane)&&side.gap>9+3*Math.max(0,car.u-side.speed)&&side.back>Math.max(8,2*(side.backSpeed-car.u)+6)){
        car.signal=lane>car.lane?-1:1
        car.turnIn=must?.4:.9
        return
      }
    }
    car.patience=.6
  }
  // Bikes slip between the lanes past slower cars, and go back to a lane once
  // there is room in it. True while the bike has no lane of its own to change.
  filter(car,now,want,front){
    const lanes=Math.max(2,this.lanes(car.flow,car.s))
    if(!car.split){
      if(car.signal||now.gap>25||now.speed>want-1.5)return false
      for(const left of [car.lane+1,car.lane]){
        if(left<1||left>=lanes||!this.between(car.flow,car.s,left))continue
        const way=front(left-.5,.15)
        if(way.gap<now.gap+6||way.back<Math.max(6,1.6*(way.backSpeed-car.u)+5))continue
        car.split=left
        car.patience=2.5
        return true
      }
      return false
    }
    const free=this.between(car.flow,car.s,car.split)
    car.patience-=.1
    if(free&&car.patience>0)return true
    for(const lane of [car.split-1,car.split]){
      if(lane>=lanes&&lane)continue
      const side=front(lane,.2)
      if(side.gap>(free?22:5)+3*Math.max(0,car.u-side.speed)&&side.back>Math.max(4,1.6*(side.backSpeed-car.u)+4)){
        car.split=false;car.lane=lane;car.patience=3
        return true
      }
    }
    // The gap closes ahead: ease off until a place opens up.
    if(!free)car.pull=Math.min(car.pull,car.u>5?-2:0)
    return true
  }
  advance(v,dt){
    this.clock+=dt
    if(this.tick%think===0){
      this.locate(v)
      for(const car of this.cars){
        const f=this.focus[car.flow]
        if(car.active&&(car.s>f+(car.flow?behind+20:ahead+60)||car.s<f-(car.flow?ahead+60:behind+20)||car.s>this.flows[car.flow].length+(this.flows[car.flow].beyond??200))){car.active=false;if(car.tow)car.wait=rest}
        if(!car.active){
          if((car.wait-=dt*think)>0)continue
          // New cars start far down the road, or behind a driver who dawdles.
          const slow=!car.flow&&v.u<car.pace-2&&this.random()<.5
          this.place(car,...car.flow?[f-ahead-40,f-ahead+50]:slow?[f-behind,f-behind+40]:[f+ahead-60,f+ahead+40])
        }
        if(car.active)this.plan(car,v)
      }
      if(this.passes.length>8)this.passes=this.passes.slice(-8)
    }else{
      this.focus[0]=v.s;this.across[0]=v.offset
      this.focus[1]-=v.u*Math.cos(v.yaw)*dt
    }
    this.tick++
    for(const car of this.cars)if(car.active)this.move(car,dt)
    if(!v.excursion&&!v.finished){
      this.touch(v)
      this.watch(v)
    }
  }
  move(car,dt){
    const track=this.flows[car.flow]
    if(car.hurt>0){
      // Knocked out of its lane: slide, stop, wait and drive on.
      const grip=6*dt,speed=Math.hypot(car.u,car.w),keep=speed>grip?1-grip/speed:0
      car.u*=keep;car.w*=keep
      car.turn*=Math.exp(-2.2*dt)
      car.yaw=clamp(car.yaw+car.turn*dt,-1.2,1.2)
      const p=track.sample(car.s),half=models[car.model].halfWidth
      const least=-(p.left??4)+half-.2,most=(p.right??4)-half+.2
      const shared=this.shared(car.flow,car.s)
      car.offset+=car.w*dt
      if(car.offset<least||car.offset>most){car.offset=clamp(car.offset,least,most);car.w*=-.25}
      if(shared||speed<.3)car.hurt-=dt
      if(car.hurt<=0){car.hurt=0;car.w=0;car.patience=4}
    }else{
      car.u=Math.max(0,car.u+(car.pull??0)*dt)
      const goal=this.line(car)-car.offset
      const reach=clamp(goal*1.1,-1.5,1.5)*Math.min(1,car.u/4)
      car.w+=(reach-car.w)*(1-Math.exp(-5*dt))
      car.offset+=car.w*dt
      car.yaw+=(Math.atan2(car.w,Math.max(3,car.u))-car.yaw)*(1-Math.exp(-6*dt))
    }
    if(car.bike){
      // Bikes lean into bends and lane changes, and wobble when they are hit.
      const tilt=car.hurt>0?clamp(car.turn*.8+car.w*.1,-.6,.6):clamp(Math.atan(car.u*car.u*track.sample(car.s).curvature/9.81)+(this.line(car)-car.offset)*.09*Math.min(1,car.u/6),-.6,.6)
      car.lean+=(tilt-car.lean)*(1-Math.exp(-5*dt))
    }
    car.s+=car.u*dt
    car.spin+=car.u*dt
  }
  // The avenue is one place for both flows, but each has its own datum.
  pose(car){
    const track=this.flows[car.flow],p=track.sample(car.s)
    p.x+=Math.cos(p.heading)*car.offset
    p.z+=Math.sin(p.heading)*car.offset
    p.y+=car.offset*p.bank+(track.datum??0)-(this.flows[0].datum??0)
    p.bearing=p.heading+car.yaw
    return p
  }
  touch(v){
    const p=v.track.sample(v.s),c=v.spec,a=c.halfWidth??.813,b=c.halfLength??2.12
    for(const car of this.cars){
      if(!car.active)continue
      const size=models[car.model],reach=b+size.halfLength+1
      if(Math.abs(car.s-this.focus[car.flow])>reach+4||Math.abs(car.offset-this.across[car.flow])>reach)continue
      const q=this.pose(car),theta=v.field?.heading??p.heading+v.yaw
      const co=Math.cos(theta),si=Math.sin(theta),oc=Math.cos(q.bearing),os=Math.sin(q.bearing)
      const dx=q.x-(v.field?.x??p.x+Math.cos(p.heading)*v.offset),dz=q.z-(v.field?.z??p.z+Math.sin(p.heading)*v.offset)
      if(Math.abs((v.field?.y??p.y)-q.y)>2)continue
      const box={a:size.halfWidth,b:size.halfLength}
      if(!slab(co*dx+si*dz,si*dx-co*dz,box,a,b,co*oc+si*os,si*oc-co*os))continue
      this.crash(v,p,car,q,size,co,si)
    }
  }
  crash(v,p,car,q,size,co,si){
    const {x,f,nx,nf,depth}=contact,c=v.spec
    // Speed of the other car along its own road, turned into this car's frame.
    const h=q.heading,wx=Math.sin(h)*car.u+Math.cos(h)*car.w,wz=-Math.cos(h)*car.u+Math.sin(h)*car.w
    const lever=f-(c.frontShare-.5)*c.wheelbase,arm=lever*nx-x*nf
    const cx=v.v+v.rate*lever-(wx*co+wz*si),cf=v.u-v.rate*x-(wx*si-wz*co)
    const closing=-(cx*nx+cf*nf),along=cx*nf-cf*nx
    const ax=nx*co+nf*si,az=nx*si-nf*co
    displace(v,p,ax*(depth*.6+.001),az*(depth*.6+.001))
    const side=Math.cos(h)*ax+Math.sin(h)*az,front=Math.sin(h)*ax-Math.cos(h)*az
    car.offset-=side*depth*.4;car.s-=front*depth*.4
    if(closing<=.05)return
    const impulse=1.12*closing/(1/c.mass+arm*arm/c.inertia+1/size.mass)
    const rub=clamp(-along*.18*impulse/Math.max(1,Math.abs(along)),-.18*impulse,.18*impulse)
    v.v+=(impulse*nx+rub*nf)/c.mass
    v.u+=(impulse*nf-rub*nx)/c.mass
    v.rate=clamp(v.rate+impulse*arm/c.inertia,-2.6,2.6)
    car.w-=side*impulse/size.mass
    car.u=Math.max(0,car.u-front*impulse/size.mass)
    // Off-centre knocks turn the other car as well.
    const cross=(v.s-car.s)*(car.flow?-1:1)
    if(closing>1){
      car.turn=clamp(car.turn-side*Math.sign(cross)*closing*.09,-1.4,1.4)
      car.hurt=2.5+Math.min(4,closing*.4)
      car.signal=0
    }
    v.contactSurface='steel'
    v.hitSide=Math.sign(x)
    v.scrape=Math.max(v.scrape,clamp(Math.abs(along)*.035+closing*.031,0,1))
    const last=this.touched
    if(!last||last.id!==car.id||this.clock-last.at>1.5){this.hits++;this.force=closing}
    this.touched={id:car.id,at:this.clock}
    if(closing>1.16&&v.impact<.15){
      v.impact=clamp((impulse/c.mass+1.55)/12,.075,1)
      v.impactCount++
    }
    // Bodywork gives way on both cars, so each takes a part of the blow.
    strike(v,{x,y:.55,z:-f,nx,nz:-nf,closing:closing*.7,delta:impulse/c.mass*.7,along,material:'steel'})
  }
  // Note each car left behind, with the least room there was beside it.
  watch(v){
    for(const car of this.cars){
      if(!car.active)continue
      const size=models[car.model],d=(car.s-this.focus[car.flow])*(car.flow?-1:1)
      const reach=size.halfLength+(v.spec.halfLength??2.1)
      if(d>reach+6)car.met=true
      if(Math.abs(d)<reach)car.gap=Math.min(car.gap,Math.abs(car.offset-this.across[car.flow])-size.halfWidth-(v.spec.halfWidth??.81))
      if(d<-reach){
        if(car.met&&car.gap<3&&v.u>4&&!(this.touched?.id===car.id&&this.clock-this.touched.at<4))
          this.passes.push({id:++this.serial,gap:Math.max(0,car.gap),oncoming:!!car.flow,speed:v.speed,model:car.model})
        car.met=false
        car.gap=Infinity
      }
    }
  }
}
export {wayBack} from './roads.js'
