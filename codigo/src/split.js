import {Vehicle,neutralInput,stepSize} from './physics.js'
import {clamp} from './stages.js'

// Two drivers at one computer. Each one holds a seat: half of the keyboard,
// the whole of it, or a gamepad.
const halves={
  left:{gas:'KeyW',brake:'KeyS',left:'KeyA',right:'KeyD',hand:'Space',behind:'KeyX',
    press:{KeyQ:'down',KeyE:'up',KeyC:'view',KeyR:'recover',KeyZ:'choke'}},
  // No Shift or Ctrl here. Windows opens its own dialogs over the game for
  // a held Shift, and Ctrl+W, with the W of the other driver, closes it.
  right:{gas:'ArrowUp',brake:'ArrowDown',left:'ArrowLeft',right:'ArrowRight',hand:'Enter',behind:'KeyL',
    press:{Comma:'down',Period:'up',KeyK:'view',Backspace:'recover',KeyJ:'choke'}}
}
const buttons={2:'view',3:'recover',4:'down',5:'up',9:'pause',8:'pause',13:'choke'}
const parts={left:[halves.left],right:[halves.right],keys:[halves.left,halves.right]}
export const seatChoices=pads=>['left','right','keys',...pads.map(pad=>'pad'+pad.index)]
const clash=(a,b)=>a===b||a==='keys'&&b in parts||b==='keys'&&a in parts

// Gamepads first, and the keyboard for whoever is left without one.
export function firstSeats(pads){
  const [a,b]=pads.map(pad=>'pad'+pad.index)
  return b?[a,b]:a?['keys',a]:['left','right']
}
// The driver who chooses keeps the choice. The other one moves over.
export function takeSeat(seats,who,choice,pads){
  const next=[...seats],other=1-who
  next[who]=choice
  if(clash(choice,next[other])){
    const free=[seats[who],...pads.map(pad=>'pad'+pad.index),'right','left'].find(seat=>!clash(choice,seat))
    // All the keys for one driver only leave a gamepad for the other.
    if(!free)return takeSeat(seats,who,'left',pads)
    next[other]=free
  }
  return next
}
// A gamepad that has gone away gives its seat back.
export function keepSeats(seats,pads){
  const there=seatChoices(pads)
  if(seats?.length===2&&seats.every(seat=>there.includes(seat))&&!clash(...seats))return seats
  return firstSeats(pads)
}

export class Seat{
  constructor(kind,controls){
    this.kind=kind
    this.controls=controls
    this.pending=0
    this.keys=parts[kind]
    this.index=this.keys?-1:+kind.slice(3)
  }
  get pad(){return this.keys?null:this.controls.pads?.find(pad=>pad.index===this.index)}
  get behind(){
    return this.keys?this.keys.some(half=>this.controls.keys.has(half.behind)):(this.pad?.axes?.[3]||0)>.55
  }
  // What a key or a button of this seat asks for, beyond the pedals.
  press(code,index=-1){
    const act=this.keys?index<0&&this.keys.map(half=>half.press[code]).find(Boolean):index===this.index&&buttons[code]
    if(act==='down'||act==='up'){this.pending=act==='up'?1:-1;return null}
    return act||null
  }
  read(){
    const a=neutralInput()
    a.shift=this.pending;this.pending=0
    if(this.keys){
      const on=name=>+this.keys.some(half=>this.controls.keys.has(half[name]))
      a.gas=on('gas');a.brake=on('brake');a.turn=on('right')-on('left');a.hand=!!on('hand')
      return a
    }
    const {pad}=this
    if(!pad)return a
    const stick=pad.axes[0]||0
    a.gas=pad.buttons[7]?.value||0;a.brake=pad.buttons[6]?.value||0
    a.hand=!!pad.buttons[0]?.pressed
    a.turn=(pad.buttons[15]?.pressed?1:0)-(pad.buttons[14]?.pressed?1:0)
    if(!a.turn&&Math.abs(stick)>.09){a.turn=Math.sign(stick)*(Math.abs(stick)-.09)/.91;a.analog=true}
    return a
  }
}

const mark=10
export class SplitRace{
  constructor({track,climate,course,entries}){
    Object.assign(this,{track,climate,course})
    this.wins=[0,0]
    this.lanes=entries.map(({car,seat,mode=2})=>({car,seat,mode}))
    this.reset()
  }
  reset(){
    this.countdown=3
    this.bank=0
    this.counted=false
    this.lanes.forEach((lane,i)=>{
      const vehicle=lane.vehicle=new Vehicle(this.track,lane.car.dynamics,this.climate,this.course,lane.car.livery)
      // Side by side on the start line.
      vehicle.offset=(i?1:-1)*Math.min(1.25,this.track.width*.25)
      Object.assign(lane,{result:null,marks:[],splits:0,note:'',until:0})
      lane.seat.pending=0
    })
  }
  get racing(){return !this.countdown}
  get over(){return this.lanes.every(lane=>lane.result)}
  say(lane,note,seconds=2.4){lane.note=note;lane.until=this.clock+seconds}
  get clock(){return this.ticks*stepSize}
  // Returns the whole second that has just begun, or null.
  count(dt){
    const old=Math.ceil(this.countdown)
    for(const lane of this.lanes)lane.vehicle.stage(lane.seat.read().gas,Math.min(dt,this.countdown))
    this.countdown=Math.max(0,this.countdown-dt)
    const now=Math.ceil(this.countdown)
    return now===old?null:now
  }
  ticks=0
  advance(dt,settings){
    this.bank+=dt
    while(this.bank>=stepSize){
      this.bank-=stepSize
      this.ticks++
      for(const lane of this.lanes)if(!lane.result)this.step(lane,settings)
    }
    for(const lane of this.lanes)if(lane.note&&this.clock>lane.until)lane.note=''
  }
  step(lane,settings){
    const {vehicle:v,marks}=lane,off=!!v.excursion
    v.advance(lane.seat.read(),settings)
    while(marks.length*mark<=v.s)marks.push(v.elapsed)
    if(v.excursion&&!off)this.say(lane,'Off the road',3)
    if(!v.excursion&&off)lane.back=true
    if(v.splits.length>lane.splits)this.say(lane,'Split '+ ++lane.splits,2.2)
    if(v.finished)lane.result={time:v.time}
    else if(v.retired)lane.result={out:v.condition.failure||'Retired'}
    if(lane.result&&this.over)this.score()
  }
  recover(lane){
    if(lane.result||!this.racing)return
    const {vehicle}=lane
    vehicle.recover(Math.max(0,vehicle.s))
    vehicle.penalty+=5
    lane.back=true
    this.say(lane,'Road recovery   +5 s')
  }
  // Seconds behind the other driver where the last of the two is now.
  gap(i){
    const [a,b]=[this.lanes[i],this.lanes[1-i]]
    if(a.result?.time&&b.result?.time)return a.result.time-b.result.time
    const [first,last]=a.vehicle.s>=b.vehicle.s?[a,b]:[b,a]
    const at=last.vehicle.s/mark,n=Math.floor(at),from=first.marks[n],to=first.marks[n+1]
    if(from===undefined)return null
    const passed=from+((to??from)-from)*clamp(at-n,0,1)+first.vehicle.penalty
    const seconds=last.vehicle.time-passed
    return last===a?seconds:-seconds
  }
  // 0 or 1 for the winner, null for a tie or while both could still win.
  get winner(){
    const [a,b]=this.lanes.map(lane=>lane.result?.time)
    if(a&&b)return Math.abs(a-b)<.0005?null:a<b?0:1
    const [x,y]=this.lanes.map(lane=>lane.result)
    if(a&&y)return 0
    if(b&&x)return 1
    return null
  }
  // Someone wants to stop waiting for the other driver.
  end(){
    if(this.over)return
    for(const lane of this.lanes)lane.result??={out:'Did not finish'}
    this.score()
  }
  score(){
    if(this.counted)return
    this.counted=true
    const {winner}=this
    if(winner!==null)this.wins[winner]++
  }
}
