import {clamp} from './stages.js'

// The phone as a steering wheel. Only gravity counts, so it works with the
// phone upright, leaning back or almost flat, and facing any direction.
const rad=Math.PI/180
const rest=1,lock=18

// How far the right edge of the picture hangs below the left one, in degrees.
// `angle` is the turn of the picture on the screen: 0, 90, 180 or 270.
export function wheelAngle(beta,gamma,angle=0){
  const x=-Math.cos(beta*rad)*Math.sin(gamma*rad),y=Math.sin(beta*rad),a=angle*rad
  return -Math.asin(clamp(x*Math.cos(a)-y*Math.sin(a),-1,1))/rad
}
export const wheelTurn=degrees=>Math.sign(degrees)*clamp((Math.abs(degrees)-rest)/(lock-rest),0,1)
// Older Safari has no screen.orientation. Where both exist they agree.
const pictureAngle=()=>globalThis.orientation??globalThis.screen?.orientation?.angle??0

export class TiltWheel{
  constructor(onTurn){
    this.onTurn=onTurn
    this.read=e=>{
      if(!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return
      this.heard?.()
      onTurn(wheelTurn(wheelAngle(e.beta,e.gamma,pictureAngle())))
    }
  }
  // Resolves to null once the sensor answers, or to why it can't be used.
  // An iPhone asks for permission, and only right after a tap.
  async start(){
    this.stop()
    const run=this.run
    const Sensor=globalThis.DeviceOrientationEvent
    if(!Sensor)return 'missing'
    if(Sensor.requestPermission){
      const answer=await Sensor.requestPermission().catch(()=>'denied')
      if(run!==this.run)return null
      if(answer!=='granted')return 'denied'
    }
    window.addEventListener('deviceorientation',this.read)
    const answered=await new Promise(resolve=>{
      this.heard=()=>resolve(true)
      setTimeout(()=>resolve(false),1500)
    })
    if(run!==this.run)return null
    this.heard=null
    if(answered)return null
    this.stop()
    return 'missing'
  }
  stop(){
    this.run=(this.run||0)+1
    window.removeEventListener('deviceorientation',this.read)
    this.onTurn(0)
  }
}
