import {clamp,mix} from './stages.js'
import {neutralInput} from './physics.js'
import {ticksPerSecond} from './replay.js'

// A race against a friend in real time. Both simulations run on the server's
// clock from the same start, so neither a slow computer nor an open menu
// stops time. The cars don't touch each other.
const version=2
const sendEvery=50,lead=4500,slowLead=7000
const mostSteps=1800

// When a car first reached each point of the road.
export class Crossings{
  constructor(){this.t=[0];this.s=[0]}
  add(t,s){
    if(s<=this.s.at(-1)||t<this.t.at(-1))return
    this.t.push(t);this.s.push(s)
  }
  get far(){return this.s.at(-1)}
  at(s){
    const {t,s:road}=this
    if(s<=0)return 0
    if(s>=road.at(-1))return t.at(-1)
    let lo=0,hi=road.length-1
    while(lo+1<hi){
      const i=(lo+hi)>>1
      if(road[i]<=s)lo=i
      else hi=i
    }
    return mix(t[lo],t[hi],(s-road[lo])/(road[hi]-road[lo]))
  }
}

// The other car as last reported, carried forward to the present.
export class RivalTrack{
  constructor(track){
    this.track=track
    this.last=null
    this.gap={s:0,offset:0,yaw:0,at:0}
    this.crossings=new Crossings()
  }
  add(p,now){
    if(![p?.t,p?.s,p?.o,p?.y,p?.vs,p?.vo].every(Number.isFinite)||this.last&&p.t<=this.last.t)return
    const {width,length}=this.track
    p={...p,s:clamp(p.s,this.track.entryLimit??-5,length),o:clamp(p.o,-width-4,width+4),vs:clamp(p.vs,-12,70),vo:clamp(p.vo,-15,15)}
    const shown=this.pose(now)
    this.last=p
    const next=this.project(now),jump=!shown||p.pen!==this.pen||Math.abs(shown.s-next.s)>25
    // Blend a correction in instead of showing a jump.
    this.gap=jump?{s:0,offset:0,yaw:0,at:now}:{s:shown.s-next.s,offset:shown.offset-next.offset,
      yaw:Math.atan2(Math.sin(shown.yaw-next.yaw),Math.cos(shown.yaw-next.yaw)),at:now}
    this.pen=p.pen
    this.crossings.add(p.t+(p.pen||0),p.s)
  }
  project(now){
    const p=this.last,ahead=clamp(now-p.t,0,2.5)
    return {s:Math.min(this.track.length,p.s+p.vs*ahead),offset:clamp(p.o+p.vo*Math.min(ahead,.3),-this.track.width-4,this.track.width+4),yaw:p.y}
  }
  pose(now){
    const p=this.last
    if(!p||p.out)return null
    const at=this.project(now),rest=Math.exp(-5*Math.max(0,now-this.gap.at))
    const n=k=>clamp(Number(p[k])||0,-2,2)
    return {s:at.s+this.gap.s*rest,offset:at.offset+this.gap.offset*rest,yaw:at.yaw+this.gap.yaw*rest,speed:p.vs,
      steer:n('st'),brake:n('b'),roll:n('r'),pitch:n('p'),heave:n('h'),lights:p.l!==0}
  }
}
const round=(x,k=1000)=>Math.round(x*k)/k
export function report(v){
  const a=Math.cos(v.yaw),b=Math.sin(v.yaw)
  return {t:round(v.elapsed),s:round(v.s,100),o:round(v.offset),y:round(v.yaw),vs:round(v.u*a-v.v*b,100),vo:round(v.u*b+v.v*a,100),
    st:round(v.steer),b:round(v.brake,100),r:round(v.roll+v.kickRoll),p:round(v.pitch+v.kickPitch),h:round(v.heave),
    pen:v.penalty,l:+!!v.lights,...(v.excursion||v.field&&!(v.track.base&&Math.abs(v.offset)<v.track.width/2+4)?{out:1}:{})}
}

export class LiveRace{
  constructor(link,{name,paint,track,car}){
    Object.assign(this,{link,name,paint,track,car})
    this.side=link.side
    this.phase='lobby'
    this.rival=null
    this.ready=this.rivalReady=this.loaded=this.rivalLoaded=false
    this.result=this.rivalResult=null
    this.again=this.rivalAgain=false
    this.round=0
    this.trouble=''
    this.onChange=this.onLoad=this.onGo=this.onRivalPaint=()=>{}
    // The rivals of a race on a circuit, once it has begun.
    this.field=null
    link.onNote=note=>this.take(note)
    link.onPose=pose=>{
      if(!this.track||!this.rivalTrack||pose.round!==this.round)return
      this.rivalTrack.add(pose,this.clock)
      if(pose.field)this.field?.correct(pose.field)
    }
    link.onState=state=>this.state(state)
    link.onRoom=()=>{
      if(link.gone&&this.trouble!=='lost'&&this.rival){this.trouble='lost';this.onChange()}
      else if(!link.gone&&this.trouble==='lost'){this.trouble='';this.onChange()}
      else if(this.trouble==='offline'){this.trouble='';this.onChange()}
    }
  }
  start(){this.link.start()}
  hello(){this.link.send({kind:'hello',v:version,name:this.name,paint:this.paint})}
  state(state){
    if(state==='met')this.hello()
    else if(state==='restarted'){
      // The friend loaded the page again. Whatever was running is over.
      if(this.phase==='loading'||this.phase==='lobby'){this.toLobby();this.hello()}
      else{
        this.left=true
        this.rivalResult??={out:'left'}
        this.rivalAgain=false
      }
    }else if(state==='expired')this.trouble='expired'
    else if(state==='offline')this.trouble='offline'
    this.onChange()
  }
  toLobby(){
    this.phase='lobby'
    this.ready=this.rivalReady=this.loaded=this.rivalLoaded=this.again=this.rivalAgain=false
  }
  setReady(on){
    this.ready=on
    this.link.send({kind:'ready',on})
    this.advance()
    this.onChange()
  }
  setLoaded(){
    this.loaded=true
    this.link.send({kind:'loaded'})
    this.advance()
  }
  setAgain(){
    if(this.again)return
    this.again=true
    this.link.send({kind:'again'})
    this.advance()
    this.onChange()
  }
  take(note){
    switch(note.kind){
      case 'hello':
        if(note.v!==version){this.trouble='version';break}
        if(this.phase!=='lobby'&&this.phase!=='loading')break
        this.left=false
        this.rival={name:String(note.name||'').slice(0,20),paint:String(note.paint||'')}
        if(this.ready)this.link.send({kind:'ready',on:true})
        this.onRivalPaint(this.rival.paint)
        break
      case 'ready':this.rivalReady=!!note.on;break
      case 'loaded':this.rivalLoaded=true;break
      case 'again':this.rivalAgain=true;break
      case 'go':if(this.side==='guest'&&Number.isFinite(note.at))this.go(note.at,note.round);break
      case 'finish':if(Number.isFinite(note.ms)&&note.round===this.round)this.rivalResult={ms:note.ms,laps:Array.isArray(note.laps)?note.laps.filter(Number.isFinite).slice(0,10):[]};break
      case 'home':if(note.round===this.round)this.field?.home(note.i,note.ms,note.laps);break
      case 'out':
        this.rivalAgain=false
        if(note.why==='left'){
          this.left=true
          if(!this.rivalResult)this.rivalResult={out:'left'}
          this.rivalReady=false
        }else if(note.round===this.round)this.rivalResult={out:'retired'}
        break
    }
    this.advance()
    this.onChange()
  }
  advance(){
    if(this.phase==='lobby'&&this.ready&&this.rivalReady){
      this.phase='loading'
      this.onLoad()
    }
    const set=this.phase==='loading'&&this.loaded&&this.rivalLoaded||this.phase==='done'&&this.again&&this.rivalAgain
    if(set&&this.side==='host'){
      const at=this.link.now+(this.link.linked?lead:slowLead)
      this.link.send({kind:'go',at,round:this.round+1})
      this.go(at,this.round+1)
    }
  }
  go(at,round){
    Object.assign(this,{at,round,phase:'count',result:null,rivalResult:null,again:false,rivalAgain:false})
    this.rivalTrack=new RivalTrack(this.track)
    this.own=new Crossings()
    this.steps=0;this.sentAt=-Infinity
    this.link.every=1000
    this.onGo()
  }
  // Seconds since the start, on the clock both drivers share.
  get clock(){return (this.link.now-this.at)/1000}
  get racing(){return this.phase==='count'||this.phase==='race'}
  // Bring the car up to the present. With a menu open it brakes to a stop.
  drive(vehicle,tape,read,settings){
    if(this.phase==='count'&&this.clock>=0)this.phase='race'
    if(this.phase!=='race')return
    const target=Math.min(Math.floor(this.clock*ticksPerSecond),this.steps+mostSteps)
    while(this.steps<target&&!vehicle.finished&&!vehicle.retired){
      const slow=vehicle.u<2
      tape.advance(vehicle,read?read():{...neutralInput(),brake:slow?0:.55,hand:slow},settings)
      this.steps++
      this.own.add(vehicle.time,vehicle.s)
    }
    this.post(vehicle)
  }
  post(vehicle){
    const now=this.link.clock()
    if(now-this.sentAt<sendEvery)return
    this.sentAt=now
    this.link.pose({...report(vehicle),round:this.round,...(this.field?.host&&!this.field.settled?{field:this.field.report()}:{})})
  }
  // Home already: the rivals, and the friend among them, race on.
  follow(vehicle){
    if(!this.field||this.phase!=='done')return
    const target=Math.min(Math.floor(this.clock*ticksPerSecond),this.steps+mostSteps)
    for(;this.steps<target;this.steps++)this.field.advance(vehicle)
    this.post(vehicle)
  }
  // Nobody left to wait for, so the last cars may come home at once. The
  // host says when they did, unless it is not there any more.
  get canHurry(){return !!this.rivalResult&&(this.side==='host'||!!this.left||this.trouble==='lost')}
  finish(seconds,laps){
    this.phase='done'
    this.result={ms:Math.round(seconds*1000)}
    this.link.send({kind:'finish',ms:this.result.ms,round:this.round,...(laps?{laps}:{})})
  }
  retire(){
    this.phase='done'
    this.result={out:'retired'}
    this.link.send({kind:'out',why:'retired',round:this.round})
  }
  leave(){
    this.link.close({kind:'out',why:'left'})
    this.phase='over'
  }
  rivalPose(){return this.rivalTrack?.pose(this.clock)??null}
  get rivalShare(){return clamp((this.rivalTrack?.last?.s??0)/this.track.length,0,1)}
  // Seconds behind the friend, or ahead when negative. The car in front has
  // already timed the point where the other one is now.
  delta(s,time){
    const {crossings,last}=this.rivalTrack
    if(!last)return 0
    if(crossings.far>=s)return time-crossings.at(s)
    return this.own.at(crossings.far)-crossings.t.at(-1)
  }
  // 1 won, -1 lost, 0 level, null while it is still open.
  get outcome(){
    const a=this.result,b=this.rivalResult
    if(!a)return null
    if(a.out)return b?.out?0:b?-1:null
    if(!b)return null
    if(b.out)return 1
    return Math.sign(b.ms-a.ms)
  }
}
