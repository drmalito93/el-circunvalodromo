import {recordKey,timesKey,lineKey,packLine,unpackLine} from './timing.js'
import {newToken} from './board.js'

// Challenges between friends, over the same service as the leaderboards.
// A ghost challenge keeps every driver's best run, so a friend can answer
// days later. Everybody drives the car that the first driver chose.
export const carKey=car=>timesKey(car).slice('times.'.length)
const millis=t=>Math.round(t*1000)
export const rivals=duel=>duel.runs.filter(run=>!run.mine)
export const ownRun=duel=>duel.runs.find(run=>run.mine)
// Meet the driver who sent the link first. They get the fastest of the others.
export const firstRival=duel=>rivals(duel).find(run=>run.owner)||rivals(duel)[0]||null

export class Duels{
  constructor(board,place=globalThis.location){
    this.board=board
    this.place=place
  }
  get name(){return this.board.pilot.name||this.board.get('duelName').name||''}
  get identity(){
    const {board}=this
    if(!board.pilot.token)board.store('pilot',{...board.pilot,token:newToken()})
    return {token:board.pilot.token,name:this.name}
  }
  // A driver on the board keeps the nickname everybody knows.
  rename(name){this.board.store('duelName',{name:name.trim()});this.alias=name.trim()}
  who(){return {...this.identity,name:this.alias||this.name}}
  stageOf(id){return this.board.stages.find(t=>recordKey(t)===id)}
  link(kind,id){
    const {origin='',pathname='/'}=this.place||{}
    return `${origin}${pathname}?${kind}=${id}`
  }

  // The best run saved in this browser, ready to send.
  saved(car,stage){
    const {board}=this,best=board.get(timesKey(car))[recordKey(stage)],line=board.get(lineKey(car,stage))
    return best&&line?.format===2&&unpackLine(line,stage,best)?{ms:millis(best.time),line:line.points}:null
  }
  driven(vehicle,tape){
    const line=packLine(tape)
    return line&&{ms:millis(vehicle.time),line:line.points}
  }
  async create(car,stage,run){
    const made=await this.board.call('duels',{...this.who(),stage:recordKey(stage),car:carKey(car),...run})
    this.see([made])
    return made
  }
  async answer(duel,run){
    const after=await this.board.call('duels/run',{...this.who(),id:duel.id,stage:duel.stage,car:duel.car,...run})
    this.see([after])
    return after
  }
  open(id){return this.board.call('duels/open',{id,token:this.board.pilot.token})}
  // The rival's path, checked the same way as a saved one.
  async ghost(duel,run){
    const {name,ms,line}=await this.board.call('duels/line',{id:duel.id,ms:run.ms,at:run.at})
    const track=this.stageOf(duel.stage),path=unpackLine({format:2,points:line},track,{time:ms/1000})
    if(!path)throw Error('Unreadable ghost')
    return {name,ms,path}
  }
  async mine(){
    if(!this.board.pilot.token)return []
    return (await this.board.call('duels/mine',{token:this.board.pilot.token})).duels
  }
  // Runs by friends since the last look at the list.
  news(list){
    const {at=0}=this.board.get('duelsSeen')
    return list.filter(duel=>rivals(duel).some(run=>run.at>at)).length
  }
  see(list){
    this.board.store('duelsSeen',{at:Math.max(this.board.get('duelsSeen').at||0,...list.flatMap(duel=>duel.runs.map(run=>run.at)))})
  }

  openRoom(car,stage){
    return this.board.call('rooms',{...this.who(),stage:recordKey(stage),car:carKey(car),paint:car.livery.id})
  }
  openCupRoom(car,race){
    return this.board.call('rooms',{...this.who(),stage:race,car:carKey(car),paint:car.livery.id})
  }
  look(id){return this.board.call('rooms/look',{id,token:this.board.pilot.token})}
  join(id,paint){return this.board.call('rooms/join',{...this.who(),id,paint})}
}
