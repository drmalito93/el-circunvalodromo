import {recordKey,timesKey} from './timing.js'
import {roadOf} from './roads.js'

// What this player has driven to the end, in any car, for the chequered flags
// of the menus. A stage counts once a time is saved for it. Circuits and the
// roads of NO VECI keep a mark of their own under 'finished'.
export class Completed{
  constructor({get,store,cars,board}){Object.assign(this,{get,store,cars,board})}
  // Read once per screen: every car keeps its times apart.
  stages(){
    const keys=new Set(this.cars.flatMap(car=>Object.keys(this.get(timesKey(car)))))
    return track=>keys.has(recordKey(track))
  }
  // Before the marks, only the best laps told that a race was finished.
  circuit(circuit){return !!this.get('finished')['cup.'+circuit.id]||this.board.localLaps(circuit).length>0}
  road(track){return !!this.get('finished')['hesi.'+track.id]}
  raced(circuit){this.mark('cup.'+circuit.id)}
  // `from` is where the run joined this road. One joined halfway is not whole.
  crossed(track,from=0){if(roadOf(track)==='choachi'||from<300)this.mark('hesi.'+track.id)}
  mark(key){
    const saved=this.get('finished')
    if(!saved[key])this.store('finished',{...saved,[key]:true})
  }
}
