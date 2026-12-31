import {recordKey,timesKey,lineKey} from './timing.js'
import {leastPoints} from './hesiRules.js'
import {leastSpeed,sites,siteOf} from './trapRules.js'
import {roads} from './roads.js'

// Online leaderboards. The site that serves the game answers under api/
// (see server/worker.js). An offline copy or a mirror without that service
// keeps working with the times saved in this browser.
const wait=12000
// Raise it when server/check.js changes, to send refused runs once more.
const checks=4
// Tables are kept for a few seconds on the way. Right after sending a run,
// ask for a new one.
const kept=20000
const clockClass=car=>timesKey(car).slice('times.'.length)
const runsOf=road=>road==='avenue'?'hesiRuns':'hesiRuns.'+road
const roadQuery=road=>road==='avenue'?{}:{road}
const millis=t=>Math.round(t*1000)
export const emptyPilot={token:'',name:'',x:''}

export function newToken(){
  return Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
}
export class BoardError extends Error{
  constructor(code,status=0,s){super(code);Object.assign(this,{code,status,s})}
}

export class Board{
  constructor({get,store,cars,stages,fetcher=globalThis.fetch?.bind(globalThis),online=/^https?:$/.test(globalThis.location?.protocol)}){
    Object.assign(this,{get,store,cars,stages,fetcher})
    // Undefined until the first answer.
    this.online=online?undefined:false
    this.busy=null
    this.sentAt=0
  }
  get pilot(){return {...emptyPilot,...this.get('pilot')}}
  carOf(key){return this.cars.find(car=>clockClass(car)===key)}

  async call(path,data){
    if(this.online===false&&!/^https?:$/.test(globalThis.location?.protocol??'https:'))throw new BoardError('offline')
    let response,result
    try{
      response=await this.fetcher('./api/'+path,{signal:AbortSignal.timeout(wait),
        ...(data?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)}:{})})
      // A mirror may answer any address with its own page.
      result=response.headers.get('content-type')?.startsWith('application/json')?await response.json():null
    }catch{}
    if(!result||response.status>=500||response.status===404){
      this.online=false
      throw new BoardError('offline')
    }
    this.online=true
    if(!response.ok)throw new BoardError(result.error,response.status,result.s)
    return result
  }
  async times(stage,car){
    // 'each' asks for the best run of every car.
    const query=new URLSearchParams({stage:recordKey(stage),...(car==='each'?{by:'car'}:car?{car:clockClass(car)}:{}),
      ...(Date.now()-this.sentAt<kept?{after:this.sentAt}:{})})
    return (await this.call('times?'+query)).rows
  }
  async place(stage,car){
    const {id}=this.pilot
    if(!id)return null
    const query=new URLSearchParams({stage:recordKey(stage),player:id,...(car?{car:clockClass(car)}:{})})
    const mine=await this.call('place?'+query)
    return mine.place?mine:null
  }

  // NO VECI. The best run with each car on each road waits here with its passes until the
  // board has it, then only the points stay.
  keepScore(car,run,road='avenue'){
    const runs=this.get(runsOf(road)),key=clockClass(car)
    if(run.points<leastPoints||run.points<=(runs[key]?.points??0))return false
    this.store(runsOf(road),{...runs,[key]:{points:run.points,seconds:run.seconds,log:run.log}})
    return true
  }
  pendingScores(){
    return roads.flatMap(road=>Object.entries(this.get(runsOf(road))).filter(([key,run])=>run.log&&this.carOf(key)).map(([key,run])=>({road,key,run})))
  }
  async scores(car,road='avenue'){
    const query=new URLSearchParams({...roadQuery(road),...(car==='each'?{by:'car'}:car?{car:clockClass(car)}:{}),
      ...(Date.now()-this.sentAt<kept?{after:this.sentAt}:{})})
    return (await this.call('scores?'+query)).rows
  }
  async scorePlace(car,road='avenue'){
    const {id}=this.pilot
    if(!id)return null
    const mine=await this.call('score?'+new URLSearchParams({player:id,...roadQuery(road),...(car?{car:clockClass(car)}:{})}))
    return mine.place?mine:null
  }
  localScores(car,road='avenue'){
    return Object.entries(this.get(runsOf(road))).filter(([key])=>this.carOf(key)&&(!car||key===clockClass(car)))
      .map(([key,{points}])=>({car:key,points})).sort((a,b)=>b.points-a.points)
  }
  // Returns the answer for the given car and road, if its score was new.
  syncScores(car,on='avenue'){
    const next=(this.busy??Promise.resolve()).catch(()=>{}).then(async()=>{
      let answer=null
      for(const {road,key,run:{points,seconds,log}} of this.pendingScores()){
        const {token,name,x}=this.pilot,first=car&&key===clockClass(car)&&road===on
        if(!token)throw new BoardError('pilot')
        const done=()=>{
          const runs=this.get(runsOf(road))
          // A better run may have come in the meantime.
          if(runs[key]?.points===points)this.store(runsOf(road),{...runs,[key]:{points}})
        }
        try{
          const result=await this.call('scores',{token,name,x,...roadQuery(road),car:key,points,seconds,log})
          done()
          this.sentAt=Date.now()
          this.store('pilot',{token,name:result.name,x:result.x,id:result.id})
          if(first)answer=result
        }catch(error){
          if(error.status===422)done()
          if(first||error.status!==422)throw error
        }
      }
      return answer
    })
    this.busy=next
    return next
  }

  // Ranking de los Valientes. The fastest reading of each car at each camera
  // waits here with its run-up, like the scores.
  keepReading(car,{way,speed,log}){
    const runs=this.get('trapRuns'),key=way+'/'+clockClass(car)
    if(speed<leastSpeed||speed<=(runs[key]?.speed??0))return false
    this.store('trapRuns',{...runs,[key]:{speed,log}})
    return true
  }
  readings(){
    return Object.entries(this.get('trapRuns')).map(([key,run])=>({key,way:key.split('/')[0],car:key.split('/')[1],...run})).filter(run=>this.carOf(run.car))
  }
  pendingReadings(){return this.readings().filter(run=>run.log)}
  // At either camera of the straight that this one stands on.
  bestReading(car,way){return Math.max(0,...this.readings().filter(run=>run.car===clockClass(car)&&siteOf(run.way)===siteOf(way)).map(run=>run.speed))}
  async valiants(car,way=''){
    const query=new URLSearchParams({...(way?{way}:{}),...(car==='each'?{by:'car'}:car?{car:clockClass(car)}:{}),
      ...(Date.now()-this.sentAt<kept?{after:this.sentAt}:{})})
    return (await this.call('valientes?'+query)).rows
  }
  async valiantPlace(car,way=''){
    const {id}=this.pilot
    if(!id)return null
    const mine=await this.call('valiente?'+new URLSearchParams({player:id,...(way?{way}:{}),...(car?{car:clockClass(car)}:{})}))
    return mine.place?mine:null
  }
  localValiants(car,way=''){
    const best={}
    for(const run of this.readings())
      if((!car||run.car===clockClass(car))&&(!way||(sites[way]??[way]).includes(run.way))&&run.speed>(best[run.car]?.speed??0))best[run.car]={car:run.car,way:run.way,speed:run.speed}
    return Object.values(best).sort((a,b)=>b.speed-a.speed)
  }
  // Returns the answer for the given car, if it had a new reading.
  syncReadings(car){
    const next=(this.busy??Promise.resolve()).catch(()=>{}).then(async()=>{
      let answer=null
      for(const run of this.pendingReadings()){
        const {token,name,x}=this.pilot,first=car&&run.car===clockClass(car)
        if(!token)throw new BoardError('pilot')
        const done=()=>{
          const runs=this.get('trapRuns')
          // A faster one may have come in the meantime.
          if(runs[run.key]?.speed===run.speed)this.store('trapRuns',{...runs,[run.key]:{speed:run.speed}})
        }
        try{
          const result=await this.call('valientes',{token,name,x,way:run.way,car:run.car,speed:run.speed,log:run.log})
          done()
          this.sentAt=Date.now()
          this.store('pilot',{token,name:result.name,x:result.x,id:result.id})
          if(first)answer=result
        }catch(error){
          if(error.status===422)done()
          if(first||error.status!==422)throw error
        }
      }
      return answer
    })
    this.busy=next
    return next
  }

  // The circuits. The fastest lap of each car waits here with its path.
  keepLap(car,circuit,{ms,log}){
    const runs=this.get('lapRuns'),key=circuit.id+'/'+clockClass(car)
    if(ms>=(runs[key]?.ms??Infinity))return false
    this.store('lapRuns',{...runs,[key]:{ms,log}})
    return true
  }
  ownLaps(){
    return Object.entries(this.get('lapRuns')).map(([key,run])=>({key,circuit:key.split('/')[0],car:key.split('/')[1],...run})).filter(run=>this.carOf(run.car))
  }
  pendingLaps(){return this.ownLaps().filter(run=>run.log)}
  async laps(circuit,car){
    const query=new URLSearchParams({circuit:circuit.id,...(car==='each'?{by:'car'}:car?{car:clockClass(car)}:{}),
      ...(Date.now()-this.sentAt<kept?{after:this.sentAt}:{})})
    return (await this.call('laps?'+query)).rows
  }
  async lapPlace(circuit,car){
    const {id}=this.pilot
    if(!id)return null
    const mine=await this.call('lap?'+new URLSearchParams({circuit:circuit.id,player:id,...(car?{car:clockClass(car)}:{})}))
    return mine.place?mine:null
  }
  localLaps(circuit,car){
    return this.ownLaps().filter(run=>run.circuit===circuit.id&&(!car||run.car===clockClass(car)))
      .map(({car,ms})=>({car,ms})).sort((a,b)=>a.ms-b.ms)
  }
  // Returns the answer for the given circuit and car, if it had a new lap.
  syncLaps(circuit,car){
    const next=(this.busy??Promise.resolve()).catch(()=>{}).then(async()=>{
      let answer=null
      for(const run of this.pendingLaps()){
        const {token,name,x}=this.pilot,first=car&&run.car===clockClass(car)&&run.circuit===circuit.id
        if(!token)throw new BoardError('pilot')
        const done=()=>{
          const runs=this.get('lapRuns')
          // A faster one may have come in the meantime.
          if(runs[run.key]?.ms===run.ms)this.store('lapRuns',{...runs,[run.key]:{ms:run.ms}})
        }
        try{
          const result=await this.call('laps',{token,name,x,circuit:run.circuit,car:run.car,ms:run.ms,log:run.log})
          done()
          this.sentAt=Date.now()
          this.store('pilot',{token,name:result.name,x:result.x,id:result.id})
          if(first)answer=result
        }catch(error){
          if(error.status===422)done()
          if(first||error.status!==422)throw error
        }
      }
      return answer
    })
    this.busy=next
    return next
  }

  // Best runs saved here that the board has not seen yet.
  pending(){
    const sent=this.get('sent'),refused=this.get('refused'),runs=[]
    for(const car of this.cars){
      const records=this.get(timesKey(car))
      for(const stage of this.stages){
        const best=records[recordKey(stage)]
        if(!best)continue
        const key=clockClass(car)+'/'+recordKey(stage),ms=millis(best.time)
        const line=sent[key]===ms||refused[key]===checks+':'+ms?null:this.get(lineKey(car,stage))
        if(line?.format===2)runs.push({key,ms,car,stage,line:line.points})
      }
    }
    return runs
  }
  mark(run,list='sent'){
    this.store(list,{...this.get(list),[run.key]:list==='refused'?checks+':'+run.ms:run.ms})
  }
  async send(run){
    const {token,name,x}=this.pilot
    if(!token)throw new BoardError('pilot')
    try{
      const answer=await this.call('times',{token,name,x,stage:recordKey(run.stage),car:clockClass(run.car),ms:run.ms,line:run.line})
      this.mark(run)
      this.sentAt=Date.now()
      this.store('pilot',{token,name:answer.name,x:answer.x,id:answer.id})
      return answer
    }catch(error){
      // The board won't change its mind about the same run.
      if(error.status===422)this.mark(run,'refused')
      throw error
    }
  }
  // Send everything still waiting, the given stage and car first. Runs one
  // batch at a time. Returns the answer for that first run, if it was new.
  sync(stage,car){
    const next=(this.busy??Promise.resolve()).catch(()=>{}).then(async()=>{
      const first=run=>run.stage===stage&&run.car.id===car?.id
      const runs=this.pending().sort((a,b)=>first(b)-first(a))
      let answer=null
      for(const run of runs){
        try{
          const result=await this.send(run)
          if(first(run))answer=result
        }catch(error){
          if(first(run)||error.status!==422)throw error
        }
      }
      return answer
    })
    this.busy=next
    return next
  }

  async signUp(name,x,stage,car){
    const old=this.pilot
    const token=old.token||newToken()
    this.store('pilot',{...old,token,name:name.trim(),x:x.trim()})
    try{
      if(old.id){
        const saved=await this.call('player',{token,name,x})
        if(saved.id)this.store('pilot',{token,...saved})
      }
      const answer=await this.sync(stage,car)
      await this.syncScores()
      await this.syncReadings()
      await this.syncLaps()
      return answer
    }catch(error){
      // Keep the previous name when the new one is taken or not valid.
      if(['taken','name','x'].includes(error.code))this.store('pilot',old.id?old:{...old,token})
      throw error
    }
  }
  async forget(){
    const {token}=this.pilot
    if(token)await this.call('forget',{token})
    this.store('pilot',emptyPilot)
    this.store('sent',{})
    this.store('refused',{})
    this.store('trapRuns',Object.fromEntries(Object.entries(this.get('trapRuns')).map(([key,{speed}])=>[key,{speed}])))
    this.store('lapRuns',Object.fromEntries(Object.entries(this.get('lapRuns')).map(([key,{ms}])=>[key,{ms}])))
    for(const road of roads)this.store(runsOf(road),Object.fromEntries(Object.entries(this.get(runsOf(road))).map(([key,{points}])=>[key,{points}])))
  }
  // Without the service, compare this browser's own cars.
  local(stage,car){
    return this.cars.filter(c=>!car||c.id===car.id).map(c=>{
      const best=this.get(timesKey(c))[recordKey(stage)]
      return best&&{car:clockClass(c),ms:millis(best.time)}
    }).filter(Boolean).sort((a,b)=>a.ms-b.ms)
  }
}
