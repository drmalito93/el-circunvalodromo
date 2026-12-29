import {clamp} from './stages.js'

// The two controllers of a headset, as the WebXR standard numbers them.
const trigger=0,squeeze=1,stickPress=3,lower=4,upper=5
// The same buttons mean other things while driving than in the menus.
const driving={
  right:{[squeeze]:'KeyE',[stickPress]:'Centre',[upper]:'Escape'},
  left:{[squeeze]:'KeyQ',[stickPress]:'KeyL',[lower]:'KeyC',[upper]:'Backspace'}
}
const menus={
  right:{[trigger]:'Enter',[squeeze]:'KeyE',[stickPress]:'Centre',[lower]:'Enter',[upper]:'Escape'},
  left:{[trigger]:'Enter',[squeeze]:'KeyQ',[lower]:'Enter',[upper]:'Escape'}
}
const soften=x=>Math.abs(x)>.09?Math.sign(x)*(Math.abs(x)-.09)/.91:0
const arrow=(x,y)=>Math.max(Math.abs(x),Math.abs(y))<.6?null:
  Math.abs(x)>Math.abs(y)?x>0?'ArrowRight':'ArrowLeft':y>0?'ArrowDown':'ArrowUp'

// Turns the controllers into pedals, a wheel and the keys of the menus.
export class HeadsetPads{
  constructor(){
    this.input={gas:0,brake:0,turn:0,hand:false}
    this.held=new Map()
    this.direction=null
    this.again=0
  }
  // `sources` are the session's input sources. Returns the keys pressed now.
  read(sources,racing,now){
    const {input,held}=this,keys=[],jobs=racing?driving:menus
    Object.assign(input,{gas:0,brake:0,turn:0,hand:false})
    let x=0,y=0
    for(const {handedness,gamepad} of sources){
      if(!gamepad||!jobs[handedness])continue
      const {buttons,axes}=gamepad
      buttons.forEach((button,i)=>{
        const id=handedness+i,down=button.pressed
        // A button held since the last screen counts only once released.
        if(down&&held.get(id)===false&&jobs[handedness][i])keys.push(jobs[handedness][i])
        held.set(id,down)
      })
      const across=axes[2]??axes[0]??0,along=axes[3]??axes[1]??0
      if(Math.hypot(across,along)>Math.hypot(x,y)){x=across;y=along}
      if(!racing)continue
      if(handedness==='right'){
        input.gas=buttons[trigger]?.value||0
        input.hand=!!buttons[lower]?.pressed
      }else{
        input.brake=buttons[trigger]?.value||0
        input.turn=clamp(soften(across),-1,1)
      }
    }
    const direction=racing?null:arrow(x,y)
    if(direction&&(direction!==this.direction||now>this.again)){
      keys.push(direction)
      this.again=now+(direction===this.direction?140:420)
    }
    this.direction=direction
    return keys
  }
  clear(){
    this.held.clear()
    this.direction=null
    Object.assign(this.input,{gas:0,brake:0,turn:0,hand:false})
  }
}
