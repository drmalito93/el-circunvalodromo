// The path of each lap of the driver, for the table of the fastest laps: the
// metres gained and the place across the road, five times a second. The server
// reads it back in server/laps.js. Three bytes a step.
export const beat=24
const clip=(n,most)=>Math.max(-most,Math.min(most,Math.round(n)))
export function packLap(steps){
  const bytes=new Uint8Array(steps.length*3),data=new DataView(bytes.buffer)
  let cm=0
  steps.forEach(([s,offset],i)=>{
    // Round the total and not the step, so the lap keeps its length.
    const next=Math.round(s*100),by=clip(next-cm,32767)
    data.setInt16(i*3,by);data.setInt8(i*3+2,clip(offset*10,127))
    cm+=by
  })
  let text=''
  for(const b of bytes)text+=String.fromCharCode(b)
  return btoa(text)
}
export class LapLog{
  constructor(lap){Object.assign(this,{lap,count:0,best:null});this.begin()}
  begin(){Object.assign(this,{ticks:0,steps:[],spoiled:false})}
  // A lap with help, or with a flight off the road, is no lap for the table.
  spoil(){this.spoiled=true}
  note(v){this.steps.push([v.s-this.count*this.lap,v.offset])}
  tick(v){
    if(v.splits.length>this.count)this.close(v,v.splits[this.count]-(v.splits[this.count-1]??0))
    if(v.excursion)this.spoil()
    if(this.ticks++%beat===0)this.note(v)
  }
  close(v,seconds){
    this.note(v)
    const ms=Math.round(seconds*1000)
    if(!this.spoiled&&(!this.best||ms<this.best.ms))this.best={ms,log:packLap(this.steps)}
    this.count++
    this.begin()
  }
  finish(v){if(v.finished&&v.splits.length===this.count)this.close(v,v.time-(v.splits.at(-1)??0));return this.best}
}
