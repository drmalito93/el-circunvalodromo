// Retractable headlamps, as on the MX-5 and the 323F. Each lid turns on its
// rear edge and the lamp comes up with it. The motors take a moment, so the
// lids follow the switch on the same clock as the rest of the picture: they
// hold still in a pause and play again in a replay. With no clock, or after a
// cut, they are already where the switch says.
const travel=.62
export class PopUps{
  constructor([y,z,angle,rise],lids,lamps=null){
    Object.assign(this,{y,z,angle,rise,lids,lamps})
    this.phase=0
    this.place()
  }
  follow(on,clock){
    const dt=clock-this.clock,to=on?1:0
    this.clock=clock
    if(!(dt>=0&&dt<.5))this.phase=to
    else this.phase=to?Math.min(1,this.phase+dt/travel):Math.max(0,this.phase-dt/travel)
    this.place()
  }
  // Slow at both ends, where the crank of the motor turns over.
  get open(){return this.phase*this.phase*(3-2*this.phase)}
  place(){
    const {y,z,open}=this,a=this.angle*open
    this.lids.rotation.x=a
    this.lids.position.set(0,y-y*Math.cos(a)+z*Math.sin(a),z-y*Math.sin(a)-z*Math.cos(a))
    if(this.lamps)this.lamps.position.y=this.rise*open
  }
}
