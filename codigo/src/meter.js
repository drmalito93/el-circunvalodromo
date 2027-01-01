import {newToken} from './board.js'
import {timesKey} from './timing.js'

// Anonymous usage counts for server/stats.js: a beat each minute while the
// game is in view, with the drives begun since the last one. This browser
// remembers on its own whether it already came today. The name of a stay is
// random and lasts only as long as the stay, so nobody can be followed.
export const beat=60000
// A longer silence ends the stay. Coming back soon is still the same visit.
const silence=150000,sameVisit=1800000,longestStay=6*3600000
const zone=5*3600000
export const dayOf=at=>Math.floor((at-zone)/86400000)

export class Meter{
  constructor({get,store,send,now=Date.now,phone=false,from='',known=false}){
    Object.assign(this,{get,store,send,now,phone,from,known})
    this.stay=null
    this.starts=[]
    this.off=false
  }
  drive(mode,stage,car){
    if(this.starts.length<20)this.starts.push([mode,stage,timesKey(car).slice('times.'.length)])
  }
  arrive(at){
    const last=this.get('meter')
    this.stay={id:newToken(),from:at,fresh:+(!last.at&&!this.known),
      first:+(last.at===undefined||dayOf(last.at)!==dayOf(at)),visit:+!(at-last.at<sameVisit)}
  }
  async pulse(driving=false,gone=false){
    if(this.off)return
    const at=this.now()
    if(this.stay&&(at-this.seen>silence||at-this.stay.from>longestStay))this.stay=null
    if(!this.stay){
      if(gone)return
      this.arrive(at)
    }
    this.seen=at
    this.store('meter',{at})
    const {id,fresh,first,visit}=this.stay,starts=this.starts
    this.starts=[]
    let status=0
    try{
      status=await this.send({id,fresh,first,visit,phone:+this.phone,from:this.from,driving:+driving,gone:+gone,starts})
    }catch{}
    // A copy of the game without the service has nothing to count.
    if(status===404||status===405)this.off=true
    else if(status<200||status>=300)this.starts=[...starts,...this.starts].slice(0,20)
  }
}

const post=async data=>{
  const response=await fetch('./api/pulse',{method:'POST',keepalive:true,headers:{'content-type':'application/json'},body:JSON.stringify(data)})
  return response.headers.get('content-type')?.startsWith('application/json')?response.status:404
}
const elsewhere=()=>{
  try{
    const {host}=new URL(document.referrer)
    return host===location.host?'':host
  }catch{return ''}
}
// `driving` tells whether a race is on and `away` whether nobody is looking.
export function startMeter({get,store,phone,driving,away}){
  // Whoever has played before this count began is not new.
  let known=false
  try{known=Object.keys(localStorage).some(key=>/^dr\.v1\.(?:settings|pilot|times|line|hesiRuns)/.test(key))}catch{}
  const meter=new Meter({get,store,phone,known,from:elsewhere(),send:post})
  // Neither the robots of the web nor our own tests are players.
  meter.off=!/^https?:$/.test(location.protocol)||navigator.webdriver===true
  const tick=()=>{if(!away())meter.pulse(driving())}
  tick()
  setInterval(tick,beat)
  document.addEventListener('visibilitychange',()=>away()?meter.pulse(false,true):tick())
  window.addEventListener('pagehide',()=>meter.pulse(false,true))
  return meter
}
