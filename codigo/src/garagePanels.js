// The last fraction of travel is where a lid strikes the latch. A reversal
// before contact simply winds that travel back, with no second release.
class Hinge {
  constructor(name,rise,fall){
    this.name=name
    this.rise=rise
    this.fall=fall
    this.up=false
    this.phase=0
    this.delay=null // Latched. Zero means released and ready to travel.
  }
  advance(dt,play){
    if(this.up){
      if(this.phase===1)return false
      if(this.delay===null){
        play?.('lift'+this.name)
        this.delay=.075
      }
      const wait=Math.min(this.delay,dt)
      this.delay-=wait
      this.phase=Math.min(1,this.phase+(dt-wait)/this.rise)
    }else{
      if(!this.phase){
        this.delay=null
        return false
      }
      this.phase=Math.max(0,this.phase-dt/this.fall)
      if(!this.phase){
        this.delay=null
        play?.('shut'+this.name)
      }
    }
    return true
  }
  // Strongest damping near the open stop, positive speed at the catch.
  get opening(){return this.phase*(2-this.phase)}
}

export class GaragePanels {
  constructor(){
    this.hatch=new Hinge('Hatch',1.02,.58)
    this.bonnet=new Hinge('Bonnet',.83,.47)
    this.active=null
  }
  select(view){
    const active=view===8?this.hatch:view===6?this.bonnet:null
    if(this.active===active)return
    if(this.active)this.active.up=false
    this.active=active
    if(active)active.up=true
  }
  toggle(){
    if(this.active)this.active.up=!this.active.up
  }
  advance(dt,play){
    if(!(dt>0))return false
    const front=this.bonnet.advance(dt,play)
    const rear=this.hatch.advance(dt,play)
    return front||rear
  }
  get pose(){
    return {gate:this.hatch.opening,open:this.bonnet.opening,
      inspection:this.hatch.up||this.hatch.phase>0}
  }
}
