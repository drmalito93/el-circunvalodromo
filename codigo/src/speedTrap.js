import {traps,marks,leastSpeed} from './trapRules.js'

const tenths=v=>Math.round(v.speed*10)
// Watches one drive go past the camera of its carriageway. It reads the speed
// on the road and in the right direction, and keeps the run-up as proof.
export class SpeedTrap{
  board(v){
    this.trap=traps[v.track.id]
    this.s=v.s
    this.speed=tenths(v)
    this.log=marks.map(()=>0)
    this.warned=v.s>(this.trap?.s??0)-marks[0]
  }
  // Returns 'ahead' once on the way in, and a reading at the camera.
  update(v){
    const {trap,s:from,speed:before}=this
    if(!trap)return null
    const s=v.s,speed=tenths(v),step=s-from
    this.s=s;this.speed=speed
    // Put back on the road, or turned around: the run-up starts again.
    if(step<-3||step>Math.max(before,speed)/36+3||v.excursion){
      this.log.fill(0)
      this.warned=s>trap.s-marks[0]
      return null
    }
    if(step<=0)return null
    const at=place=>Math.round(before+(speed-before)*(place-from)/step)
    marks.forEach((mark,i)=>{
      const place=trap.s-mark
      if(from<place&&s>=place)this.log[i]=at(place)
    })
    if(from<trap.s&&s>=trap.s){
      const reading={way:trap.way,speed:at(trap.s),log:[...this.log]}
      this.log.fill(0)
      return reading.speed>=leastSpeed&&v.u>0?reading:null
    }
    if(!this.warned&&s>trap.s-marks[0]&&s<trap.s){this.warned=true;return 'ahead'}
    return null
  }
}
