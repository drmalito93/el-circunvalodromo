import {recordKey,timesKey} from './timing.js'
import {roads,bestKey} from './roads.js'

// The fast cars open together for time trials and rallies, once the
// leaderboard holds a time on every stage. Any car will do, and a mix of
// them. An id that is not in the game yet waits here without effect.
// Multiplayer lends every car.
export const fast=['renault-12-gordini','chevrolet-monza','mazda-mx5','bmw-2002','chevrolet-swift-twincam','mazda-323f','dodge-dart-special-edition']

// The red Sentra has a padlock of its own: every stage of the time trial on
// the road to Choachí. Its mark is apart from that of the fast cars.
export const penix=['nissan-sentra-coupe']
// Cars that ask for a feat of their own, by id: a NO VECI score above this
// one, on any of its roads. They don't open with the fast cars, nor count as one.
export const feats={'kia-carens':{hesi:20000}}

export class Unlocks{
  constructor({get,store,cars,stages,board,mark='fast',ids=fast,zone}){
    Object.assign(this,{get,store,cars,board,mark,zone})
    this.needed=stages
    // A copy opened from a file has no leaderboard. There, saved times count.
    this.offline=board.online===false
    this.prizes=cars.filter(car=>ids.includes(car.id))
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
    if(!this.prizes.length||this.get('unlocked')[this.mark])return true
    if(!this.needed.every(stage=>this.registered(stage)))return false
    this.store('unlocked',{...this.get('unlocked'),[this.mark]:true})
    return true
  }
  locked(car){return this.prizes.some(prize=>prize.id===car?.id)&&!this.open}
  holding(car){return this.locked(car)?this:undefined}
}
/** The cars that a score opens, each on its own. */
export class Feats{
  constructor({get,store,cars}){
    Object.assign(this,{get,store})
    this.cars=cars.filter(car=>feats[car.id])
  }
  // The best NO VECI score saved here, from before these cars came too.
  get best(){return Math.max(0,...roads.map(road=>this.get(bestKey(road)).points||0))}
  open(car){
    const saved=this.get('unlocked')
    if(saved[car.id])return true
    if(!(this.best>feats[car.id].hesi))return false
    this.store('unlocked',{...saved,[car.id]:true})
    return true
  }
  // The cars that a score has just opened. Each is told once.
  won(){return this.cars.filter(car=>!this.get('unlocked')[car.id]&&this.open(car))}
  locked(car){return this.cars.some(own=>own.id===car?.id)&&!this.open(car)}
  holding(car){return this.locked(car)?{goal:feats[car.id].hesi,best:this.best}:undefined}
}
// The March, "El Marchserati", asks for a race won on the closed circuits,
// against rivals that put up a fight. Any car and any number of laps will do.
export const racer=['nissan-march']
export const winLevels=['medium','hard','expert']
export class RaceLock{
  constructor({get,store,cars,ids=racer}){
    Object.assign(this,{get,store})
    this.prizes=cars.filter(car=>ids.includes(car.id))
  }
  race=true
  get open(){return !this.prizes.length||!!this.get('unlocked').march}
  // True only for the race that opens it.
  win(place,level){
    if(this.open||place!==1||!winLevels.includes(level))return false
    this.store('unlocked',{...this.get('unlocked'),march:true})
    return true
  }
  locked(car){return this.prizes.some(prize=>prize.id===car?.id)&&!this.open}
  holding(car){return this.locked(car)?this:undefined}
}
/** Every padlock of the garage as one. */
export class Padlocks{
  constructor(...groups){this.groups=groups}
  holding(car){return this.groups.find(group=>group.locked(car))?.holding(car)}
  locked(car){return !!this.holding(car)}
}
