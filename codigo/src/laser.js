import {clamp} from './stages.js'
import {TouchPads} from './touch.js'

// The window of a headset's browser never sees the buttons of its controllers,
// only where the beam points and its trigger. So one beam does it all: hold the
// trigger to go, move sideways to steer, and pull down to brake.
export function beam(x,y){
  const turn=clamp((Math.abs(x)-.06)/.94,0,1)*Math.sign(x),down=clamp(y,0,1)
  return {turn:turn*(.55+.45*Math.abs(turn)),gas:clamp(1-down*2.5,0,1),brake:clamp(down*2.5-1,0,1)}
}
export class LaserPad extends TouchPads{
  constructor(root,controls){
    super(root,controls)
    root.classList.add('laser')
    root.insertAdjacentHTML('afterbegin',`<div class="beam"><p>Hold the trigger to accelerate. Move sideways to steer, down to brake.</p><i></i></div>`)
    const area=root.querySelector('.beam'),knob=area.querySelector('i')
    this.follow(area,(e,start)=>{
      start.y??=e.clientY
      const reach=Math.max(70,Math.min(innerWidth,innerHeight)*.24)
      const x=clamp((e.clientX-start.x)/reach,-1,1),y=clamp((e.clientY-start.y)/reach,-1,1)
      Object.assign(this.input,beam(x,y))
      area.style.setProperty('--x',start.x-area.getBoundingClientRect().left+'px')
      area.style.setProperty('--y',start.y-area.getBoundingClientRect().top+'px')
      knob.style.transform=`translate(${x*reach}px,${Math.max(0,y)*reach}px)`
      area.classList.add('held');area.classList.toggle('braking',this.input.brake>0)
    },()=>{
      Object.assign(this.input,{gas:0,brake:0,turn:0})
      area.classList.remove('held','braking')
    })
  }
}
