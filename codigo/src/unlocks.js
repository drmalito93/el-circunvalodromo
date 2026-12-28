import {recordKey,timesKey} from './timing.js'

// The fast cars open together for time trials and rallies, once the
// leaderboard holds a time on every stage. Any car will do, and a mix of
// them. An id that is not in the game yet waits here without effect.
// Multiplayer lends every car.
export const fast=['renault-12-gordini','chevrolet-monza','mazda-mx5','bmw-2002','chevrolet-swift-twincam','mazda-323f','dodge-dart-special-edition']

export class Unlocks{
  constructor({get,store,cars,stages,board}){
    Object.assign(this,{get,store,cars,board})
    this.needed=stages
    // A copy opened from a file has no leaderboard. There, saved times count.
    this.offline=board.online===false
    this.prizes=cars.filter(car=>fast.includes(car.id))
  }
  registered(stage){
    const key=recordKey(stage)
    if(this.offline)return this.cars.some(car=>this.get(timesKey(car))[key])
    return Object.keys(this.board.get('sent')).some(run=>run.split('/')[1]===key)
  }
  get progress(){return this.needed.map(stage=>({stage,done:this.registered(stage)}))}
  // Once open they stay open, even if the driver deletes their times or
  // opened them when only four stages were asked for.
  get open(){
    if(!this.prizes.length||this.get('unlocked').fast)return true
    if(!this.needed.every(stage=>this.registered(stage)))return false
    this.store('unlocked',{...this.get('unlocked'),fast:true})
    return true
  }
  locked(car){return this.prizes.some(prize=>prize.id===car?.id)&&!this.open}
}
