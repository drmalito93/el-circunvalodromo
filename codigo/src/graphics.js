// Auto spends less time on distant scenery when the browser falls behind.
// Instruments, hands, mirrors, the near pass and UI always retain their own
// pixel grid. At the first step keep every pixel and rely on temporal AA.
export const detailSteps=[1,1,.87,.75,.64]
export function worldScale(step,width,height){
  // Small windows get very little benefit from further reductions.
  return Math.min(1,Math.max(detailSteps[step]??1,854/width,480/height))
}

export class FrameBudget{
  constructor(){this.reset()}
  reset(){
    this.step=0
    this.restart()
  }
  restart(){
    this.headroom=0
    this.short=0
    this.cooldown=18
    this.clear()
  }
  clear(){
    this.seconds=0
    this.longest=0
    this.frames=0
  }
  observe(dt){
    if(!(dt>0)||!Number.isFinite(dt))return this.step
    if(this.cooldown>0){this.cooldown--;return this.step}
    // An unusually slow upload, task switch or shader compile should not
    // change the preset. Exclude the longest frame in each sample.
    const delta=Math.min(.09,dt)
    this.seconds+=delta
    this.longest=Math.max(this.longest,delta)
    this.frames++
    if(this.frames<60&&this.seconds<1.38)return this.step
    const ms=(this.seconds-this.longest)*1000/(this.frames-1)
    this.clear()
    const before=this.step
    // Three samples in a row under 45 fps with no pixels left to give.
    this.short=ms>22&&before===detailSteps.length-1?this.short+1:0
    if(ms>17.83){
      const offset=ms>27?2:1
      this.step=Math.min(detailSteps.length-1,this.step+offset)
      this.headroom=0
    }else if(ms<14.15&&this.step>0){
      if(++this.headroom>=5)this.step--
    }else this.headroom=0
    if(before!==this.step)this.restart()
    return this.step
  }
}
