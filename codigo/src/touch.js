import {clamp} from './stages.js'
import {icon} from './icons.js'
import {TiltWheel} from './tilt.js'

// Thumb controls. The left thumb slides to steer from wherever it lands, the
// right one rests on the pedals and can move between them. When the phone
// itself is the wheel, the brake moves under the left thumb. The third choice
// is a fixed button for each side.
const throwOf=()=>Math.max(44,Math.min(innerWidth,innerHeight)*.17)
export function touchMarkup(){
  return `<div class="steerPad" aria-label="Steer"><span>${icon('left')}</span><i></i><span>${icon('right')}</span></div>
    <div class="pedals"><div data-pedal="brake"><span>Brake</span></div><div data-pedal="gas"><span>Accelerate</span></div></div>
    <div class="touchKeys"><div data-hold="hand"><span>Handbrake</span></div>
      <button data-tap="KeyJ" class="chokeKey"><span>Exhaust brake</span></button>
      <button data-tap="KeyQ" class="gearKey" aria-label="Shift down">−</button><button data-tap="KeyE" class="gearKey" aria-label="Shift up">+</button>
      <button data-tap="Backspace" aria-label="Recover">${icon('recover')}</button><button data-tap="KeyC" aria-label="Camera">${icon('camera')}</button></div>
    <p class="turnPhone">Turn your phone sideways</p>`
}
// Asked each time the game opens. The tap is also what lets an iPhone share
// its tilt, and it forgets that permission between visits.
export function steeringChoice(now){
  return `<div><h2 id="steerTitle">How do you want to steer?</h2>
    <nav>${[['thumb','Joystick','Slide your thumb to steer'],['tilt','Gyroscope','Tilt the phone like a steering wheel'],['buttons','Buttons','Fixed left and right buttons']]
      .map(([kind,name,note])=>`<button type="button" data-steer="${kind}"${kind===now?' class="selected"':''}>
        <i class="${kind}Picture" aria-hidden="true">${kind==='buttons'?icon('left')+icon('right'):''}</i><strong>${name}</strong><span>${note}</span></button>`).join('')}</nav>
    <p>You can change this in Settings.</p></div>`
}
export class TouchPads{
  constructor(root,controls){
    this.root=root
    this.input=controls.touch={gas:0,brake:0,turn:0,hand:false,buttons:false}
    root.innerHTML=touchMarkup()
    root.hidden=false
    const pad=root.querySelector('.steerPad'),knob=pad.querySelector('i'),[left,right]=pad.querySelectorAll('span')
    this.follow(pad,(e,start)=>{
      if(this.input.buttons){
        const box=pad.getBoundingClientRect(),toRight=e.clientX>box.left+box.width/2
        this.input.turn=toRight?1:-1
        left.classList.toggle('down',!toRight);right.classList.toggle('down',toRight)
        return
      }
      const reach=throwOf(),x=clamp((e.clientX-start.x)/reach,-1,1)
      this.input.turn=x
      knob.style.transform=`translateX(${x*100}%)`
    },()=>{
      this.input.turn=0;knob.style.transform=''
      left.classList.remove('down');right.classList.remove('down')
    })
    const pedals=root.querySelector('.pedals'),[brake,gas]=pedals.children
    // Each finger holds one pedal, so tilting leaves a thumb for each.
    const fingers=new Map()
    const press=()=>{
      const down=[...fingers.values()]
      for(const [name,pedal] of [['brake',brake],['gas',gas]]){
        this.input[name]=+down.includes(pedal)
        pedal.classList.toggle('down',down.includes(pedal))
      }
    }
    const rest=e=>{fingers.set(e.pointerId,e.clientX<gas.getBoundingClientRect().left?brake:gas);press()}
    const lift=e=>{if(fingers.delete(e.pointerId))press()}
    pedals.addEventListener('pointerdown',e=>{
      e.preventDefault()
      pedals.setPointerCapture?.(e.pointerId)
      rest(e)
    })
    pedals.addEventListener('pointermove',e=>{if(fingers.has(e.pointerId))rest(e)})
    for(const type of ['pointerup','pointercancel','lostpointercapture'])pedals.addEventListener(type,lift)
    this.held.push(()=>{fingers.clear();press()})
    const hand=root.querySelector('[data-hold]')
    this.follow(hand,()=>{this.input.hand=true;hand.classList.add('down')},()=>{this.input.hand=false;hand.classList.remove('down')})
    for(const button of root.querySelectorAll('[data-tap]'))
      button.addEventListener('pointerdown',e=>{e.preventDefault();controls.emit(button.dataset.tap)})
    root.addEventListener('contextmenu',e=>e.preventDefault())
    this.tilt=new TiltWheel(turn=>{
      this.input.turn=turn
      knob.style.transform=turn?`translateX(${turn*160}%)`:''
    })
  }
  follow(element,move,end){
    let start=null
    const release=e=>{
      if(!start||e&&e.pointerId!==start.id)return
      start=null
      end()
    }
    element.addEventListener('pointerdown',e=>{
      if(start)return
      e.preventDefault()
      start={id:e.pointerId,x:e.clientX}
      element.setPointerCapture?.(e.pointerId)
      move(e,start)
    })
    element.addEventListener('pointermove',e=>{if(start?.id===e.pointerId)move(e,start)})
    for(const type of ['pointerup','pointercancel','lostpointercapture'])element.addEventListener(type,release);
    (this.held??=[]).push(()=>release())
  }
  // Resolves to the reason when the phone can't be the wheel.
  async steer(kind){
    this.clear()
    this.root.classList.toggle('tilt',kind==='tilt')
    this.root.classList.toggle('buttons',this.input.buttons=kind==='buttons')
    if(kind!=='tilt'){this.tilt.stop();return null}
    const trouble=await this.tilt.start()
    if(trouble)this.root.classList.remove('tilt')
    return trouble
  }
  // Pausing with a thumb on a pedal must not leave it pressed.
  clear(){for(const release of this.held)release()}
}
