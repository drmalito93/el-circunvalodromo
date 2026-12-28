import {WheelFeedback} from './feedback.js'
import {neutralInput} from './physics.js'
const codes=['Enter','Escape','KeyC','Backspace','KeyQ','KeyE',null,null,'KeyR','Escape','KeyV','KeyL','ArrowUp','ArrowDown','ArrowLeft','ArrowRight']
export class Controls {
  constructor(onAction){
    this.keys=new Set()
    this.onAction=onAction
    this.pending=0
    this.prevButtons=[]
    this.feedback=new WheelFeedback()
    this.device='keyboard'
    this.analogActive=false
    this.padIndex=null
    window.addEventListener('keydown',e=>{
      if(e.altKey||e.ctrlKey||e.metaKey)return
      // Typing a nickname must not steer the menus.
      if(e.target.matches?.('input')){
        if(e.code==='Escape')e.target.blur()
        return
      }
      if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','Enter','Backspace'].includes(e.code))e.preventDefault()
      this.keys.add(e.code)
      if(!e.repeat){
        if(e.code.startsWith('Arrow'))this.device='arrows'
        else if(this.device==='pad'||/^Key[WASD]$/.test(e.code))this.device='keyboard'
        this.emit(e.code)
      }
    })
    window.addEventListener('keyup',e=>this.keys.delete(e.code))
    window.addEventListener('blur',()=>this.clear())
    window.addEventListener('gamepaddisconnected',e=>{
      this.held?.delete(e.gamepad.index)
      if(this.onPad)return this.emit('Blur')
      if(this.padIndex===e.gamepad.index){
        this.padIndex=null
        this.prevButtons=[]
        this.analogActive=false
        if(this.device==='pad')this.device='keyboard'
        this.clear()
        this.emit('Blur')
      }
    })
  }
  emit(code){
    if(code==='KeyQ'||code==='KeyE')this.pending=code==='KeyQ'?-1:1
    this.onAction(code)
  }
  clear(){this.feedback.clear();this.keys.clear();this.pending=0;this.pad=null}
  get lookingBack(){
    return this.keys.has('KeyX')||(this.pad?.axes?.[3]||0)>.55
  }
  poll(){
    if(!navigator.getGamepads)return
    let gamepads
    try {gamepads=navigator.getGamepads()} catch{return}
    const pads=this.pads=Array.from(gamepads).filter(g=>g&&g.mapping==='standard'),[pad]=pads
    if(this.onPad)return this.pollAll(pads)
    this.pad=pad
    if(!pad){
      this.analogActive=false
      if(this.device==='pad')this.device='keyboard'
      return
    }
    this.padIndex=pad.index
    // Only deliberate input changes the hints. An idle connected pad,
    // a held trigger or a little stick drift must not take them back.
    const active=Math.abs(pad.axes[0]||0)>.27||Math.abs(pad.axes[3]||0)>.55||
      pad.buttons[6]?.value>.14||pad.buttons[7]?.value>.14
    if(active&&!this.analogActive)this.device='pad'
    this.analogActive=active
    pad.buttons.forEach((b,i)=>{
      if(b.pressed&&!this.prevButtons[i]&&codes[i]){
        this.device='pad'
        this.emit(codes[i])
      }
      this.prevButtons[i]=b.pressed
    })
  }
  // For two drivers, every gamepad counts, not only the first one.
  // `onPad` returns true for a button it has dealt with.
  share(onPad=null){
    if(onPad&&!this.onPad)this.held=new Map()
    if(!onPad&&this.onPad){
      this.prevButtons=this.held.get(this.padIndex)||[]
      this.held=null
    }
    this.onPad=onPad
    this.pad=null
  }
  pollAll(pads){
    this.padIndex=pads[0]?.index??null
    const {held}=this
    for(const pad of pads){
      const before=held.get(pad.index),now=pad.buttons.map(b=>b.pressed)
      held.set(pad.index,now)
      if(before)now.forEach((down,i)=>{
        if(down&&!before[i]&&!this.onPad?.(pad.index,i)&&codes[i])this.emit(codes[i])
      })
    }
  }
  read(){
    const a=neutralInput(),has=(...keys)=>+keys.some(k=>this.keys.has(k))
    const b=this.pad?.buttons||[]
    const stick=this.pad?.axes[0]||0
    a.gas=Math.max(has('KeyW','ArrowUp'),b[7]?.value||0)
    a.brake=Math.max(has('KeyS','ArrowDown'),b[6]?.value||0)
    a.turn=has('KeyD','ArrowRight')-has('KeyA','ArrowLeft')
    if(!a.turn && Math.abs(stick)>.09){
      a.turn=Math.sign(stick)*(Math.abs(stick)-.09)/.91
      a.analog=true
    }
    a.shift=this.pending;this.pending=0
    a.hand=!!has('Space') || !!b[0]?.pressed
    if(this.touch){
      a.gas=Math.max(a.gas,this.touch.gas);a.brake=Math.max(a.brake,this.touch.brake)
      a.hand||=this.touch.hand
      if(!a.turn&&this.touch.turn){a.turn=this.touch.turn;a.analog=!this.touch.buttons}
    }
    return a
  }
}
