import {clamp} from './stages.js'

// Steering wheels reach the browser as gamepads without a standard layout.
// A profile says which axis steers, where each pedal rests and what each
// button does. The driver teaches it once. The G29 is already known.
export const logitech=0x046d
export const usbIds=(name='')=>{
  const m=/vendor:\s*([0-9a-f]{4}).*product:\s*([0-9a-f]{4})/i.exec(name)||/^([0-9a-f]{1,4})-([0-9a-f]{1,4})-/i.exec(name)
  return m?{vendor:parseInt(m[1],16),product:parseInt(m[2],16)}:null
}
const makers=[logitech,0x346e,0x0eb7,0x11ff,0x044f,0x16d0,0x3416,0x2433]
export const looksLikeWheel=id=>makers.includes(usbIds(id)?.vendor)||/wheel|racing|driving|moza|fanatec|pxn|simucube|directforce|cammus/i.test(id)
export const wheelName=id=>id.replace(/\s*\((?:STANDARD GAMEPAD )?Vendor:.*$/i,'').replace(/^[0-9a-f]{1,4}-[0-9a-f]{1,4}-/i,'').trim()||'USB'

// What the driver binds, in the order in which the setup asks for it.
// `code` is the key that a button stands for.
export const buttonJobs=[
  ['up','KeyE','Shift up'],['down','KeyQ','Shift down'],['hand',null,'Handbrake'],['view','KeyC','Camera'],
  ['accept','Enter','Select'],['back','Escape','Pause and back']
]
const codeOf=Object.fromEntries([...buttonJobs,['recover','Backspace']])

// Chromium numbers the axes by their USB usage: X, Y, Z, Rx, Ry, Rz, and
// puts the direction pad on the tenth. Other browsers go through the setup.
const chromium=()=>/(?:Windows|Macintosh).*Chrome\//.test(globalThis.navigator?.userAgent||'')
export function knownProfile(id,ordered=chromium()){
  const ids=usbIds(id)
  if(!ordered||ids?.vendor!==logitech)return null
  const button=n=>({pad:id,button:n})
  // The G920 and the G923 for Xbox, out of Xbox mode, have the accelerator on
  // Y, the brake on Z and the clutch on Rz.
  if([0xc262,0xc26e].includes(ids.product))
    return {turn:{pad:id,axis:0,sign:1},gas:{pad:id,axis:1,rest:1,full:-1},brake:{pad:id,axis:2,rest:1,full:-1},
      buttons:{up:button(4),down:button(5),accept:button(0),hand:button(1),back:button(6),view:button(3),recover:button(8)}}
  if(ids.product!==0xc24f)return null
  return {turn:{pad:id,axis:0,sign:1},gas:{pad:id,axis:2,rest:1,full:-1},brake:{pad:id,axis:5,rest:1,full:-1},
    buttons:{up:button(4),down:button(5),accept:button(0),hand:button(1),back:button(9),view:button(3),recover:button(8)}}
}

// A pedal that has not moved yet can read as exactly zero, half way down.
// Trust each axis only after it has reported something else.
export class WheelReader{
  constructor(){this.awake=new Set();this.before=new Map()}
  axis(pads,bind){
    const value=pads.find(p=>p.id===bind?.pad)?.axes[bind.axis]
    if(!Number.isFinite(value))return null
    const key=bind.pad+'/'+bind.axis
    if(value)this.awake.add(key)
    return this.awake.has(key)?value:null
  }
  pedal(pads,bind){
    if(bind?.button!==undefined)return +this.pressed(pads,bind)
    const value=this.axis(pads,bind)
    if(value===null)return 0
    // Leave a little play at both ends, as on a real pedal.
    return clamp(((value-bind.rest)/(bind.full-bind.rest)-.03)/.94,0,1)
  }
  pressed(pads,bind){
    const pad=bind&&pads.find(p=>p.id===bind.pad)
    if(!pad)return false
    if(bind.button!==undefined)return !!pad.buttons[bind.button]?.pressed
    const value=pad.axes[bind.axis]
    return Number.isFinite(value)&&Math.abs(value-bind.at)<.12
  }
  read(pads,profile){
    const {buttons={}}=profile
    return {turn:clamp((this.axis(pads,profile.turn)||0)*profile.turn.sign,-1,1),
      gas:this.pedal(pads,profile.gas),brake:this.pedal(pads,profile.brake),
      // A lever on an axis answers in proportion, a button is all or nothing.
      hand:buttons.hand?.rest===undefined?this.pressed(pads,buttons.hand):this.pedal(pads,buttons.hand)}
  }
  // Key codes for the buttons that went down since the last call.
  presses(pads,profile){
    const out=[],now=new Map()
    for(const [job,bind] of Object.entries(profile.buttons||{})){
      const down=this.pressed(pads,bind)
      now.set(job,down)
      if(down&&this.before.get(job)===false&&codeOf[job])out.push(codeOf[job])
    }
    const way=hatWay(pads.find(p=>p.id===profile.turn.pad))
    now.set('hat',way)
    if(way&&this.before.has('hat')&&way!==this.before.get('hat'))out.push(way)
    this.before=now
    return out
  }
}
// Chromium reports a direction pad as eight steps from -1 to 1. At rest it
// is past the end of the scale. Diagonals count as nothing.
export function hatWay(pad){
  const value=pad?.axes[9]
  if(!Number.isFinite(value)||!value||value>1.05)return null
  const step=(value+1)*3.5,near=Math.round(step)
  return Math.abs(step-near)<.1?{0:'ArrowUp',2:'ArrowRight',4:'ArrowDown',6:'ArrowLeft'}[near]||null:null
}

// The setup asks for one movement at a time and watches every axis and
// button of every wheel, pedal box and shifter that is plugged in.
export const setupSteps=['turn','gas','brake',...buttonJobs.map(([job])=>job)]
export const optional=step=>!['turn','gas','brake'].includes(step)
// A handbrake with a load cell may use only a part of its scale.
const travel=.45,short=.25,settle=.07
export class WheelSetup{
  // With `only`, one step is taught again and the rest of the layout stays.
  constructor(pads,known=null,only=null){
    this.index=only?setupSteps.indexOf(only):0
    this.only=only
    this.profile=known?{...known,buttons:{...known.buttons}}:{buttons:{}}
    if(only)delete this.profile.buttons[only]
    this.begin(pads)
  }
  get step(){return setupSteps[this.index]}
  get done(){return this.index>=setupSteps.length||!!this.only&&this.step!==this.only}
  begin(pads){
    this.moved=null
    this.start=new Map(pads.map(p=>[p.id,{axes:[...p.axes],low:[...p.axes],high:[...p.axes],buttons:p.buttons.map(b=>b.pressed)}]))
  }
  taken(pad,axis){
    // Some old drivers put both pedals on one axis that rests in the middle.
    return [this.profile.turn,this.profile.gas,this.profile.brake].some(b=>b?.pad===pad&&b.axis===axis&&!(Math.abs(b.rest)<.3))
  }
  next(pads,bind){
    if(bind){
      if(optional(this.step))this.profile.buttons[this.step]=bind
      else this.profile[this.step]=bind
    }
    this.index++
    this.begin(pads)
    return true
  }
  // Returns true when a step has just been completed.
  watch(pads){
    if(this.done)return false
    for(const pad of pads){
      const was=this.start.get(pad.id)
      if(!was){this.begin(pads);return false}
      if(this.step!=='turn'){
        const n=pad.buttons.findIndex((b,i)=>b.pressed&&!was.buttons[i])
        // A button held from before counts again once it is let go.
        pad.buttons.forEach((b,i)=>{if(!b.pressed)was.buttons[i]=false})
        const used=Object.values(this.profile.buttons).some(b=>b.pad===pad.id&&b.button===n)
        // Many levers also press a button at the end of their travel.
        if(n>=0&&optional(this.step)&&!used&&!this.moved)return this.next(pads,{pad:pad.id,button:n})
      }
      if(optional(this.step)&&this.step!=='hand')continue
      for(let i=0;i<pad.axes.length;i++){
        const value=pad.axes[i]
        // A first report of a pedal that rests at one end is not a movement.
        if(was.axes[i]===0&&Math.abs(value)>.97&&this.step!=='turn'&&!this.moved){
          was.axes[i]=was.low[i]=was.high[i]=value
          continue
        }
        // The direction pad jumps past the end of the scale.
        if(Math.abs(value)>1.05||Math.abs(was.axes[i])>1.05||this.taken(pad.id,i))continue
        was.low[i]=Math.min(was.low[i],value);was.high[i]=Math.max(was.high[i],value)
        if(this.step==='turn'){
          const by=value-was.axes[i]
          if(Math.abs(by)>.16&&Math.abs(was.axes[i])<.9)return this.next(pads,{pad:pad.id,axis:i,sign:Math.sign(by)})
          continue
        }
        const range=was.high[i]-was.low[i]
        if(range>(this.step==='hand'?short:travel)&&(!this.moved||range>this.moved.range))this.moved={pad:pad.id,axis:i,range}
      }
    }
    // A pedal counts once it has gone down and come back up.
    const {moved}=this
    if(moved){
      const was=this.start.get(moved.pad),value=pads.find(p=>p.id===moved.pad)?.axes[moved.axis]
      const low=was.low[moved.axis],high=was.high[moved.axis],from=was.axes[moved.axis]
      const rest=from-low<high-from?low:high,full=rest===low?high:low
      if(Math.abs(value-rest)<Math.min(settle*2,(high-low)*.3)){
        return this.next(pads,{pad:moved.pad,axis:moved.axis,rest,full})
      }
    }
    return false
  }
}
