export const wiperModes=['Auto','Fast','Off']

// An eccentric linkage slows the blades before reversing at either stop.
// Turns count full cycles, including when a camera isn’t watching the screen.
export class WiperDrive {
  constructor(rain=0){
    this.rain=rain
    this.mode=0
    this.turns=0
    this.wait=.52
    this.running=false
    this.strokes=0
    this.clock=0
    this.parkedAt=-30
    this.duration=1
  }
  cycle(){
    this.mode=(this.mode+1)%wiperModes.length
    if(this.mode!==2)this.wait=0
    return wiperModes[this.mode]
  }
  step(dt,speed,cover=0){
    this.clock+=dt
    const rain=this.rain*(1-cover)
    const fast=this.mode===1,auto=this.mode===0&&rain>.02
    const wet=Math.min(1,rain*(1+Math.abs(speed)*.019))
    while(dt>1e-8){
      if(!this.running){
        if(!fast&&!auto){
          if(cover>.9)this.wait=Math.min(this.wait,.69)
          return
        }
        const elapsed=Math.min(dt,this.wait)
        this.wait-=elapsed;dt-=elapsed
        if(this.wait>1e-8||dt<1e-8)return
        this.running=true;this.strokes++
      }
      const duration=fast?.766:1.134-wet*.148
      this.duration=duration
      const end=Math.floor(this.turns)+1
      const elapsed=Math.min(dt,(end-this.turns)*duration)
      const before=this.turns
      this.turns+=elapsed/duration
      if(before<end-.5&&this.turns>=end-.5)this.strokes++
      dt-=elapsed
      if(end-this.turns<1e-8){
        this.turns=end;this.running=false
        this.parkedAt=this.clock-dt
        this.wait=fast?0:.10+4.9*(1-wet)**1.8
      }
    }
  }
}
