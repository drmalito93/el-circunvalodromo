import {test} from 'node:test'
import assert from 'node:assert/strict'
import {own} from '../src/variant.js'
import {stages,rallyStages} from '../src/stages.js'
import {cars,firstCar} from '../src/cars/index.js'
import {Board} from '../src/board.js'
import {Completed} from '../src/completed.js'
import {recordKey,timesKey} from '../src/timing.js'
import {stagesScreen,stageRows} from '../src/menus.js'
import {roamScreen} from '../src/roamMenu.js'
import {circuits} from '../src/circunvalar/circuits.js'
import {cupScreen} from '../src/racing/cupMenu.js'
import {readPick} from '../src/racing/cup.js'
import {legs} from '../src/roads.js'
import {phrases} from '../src/spanish.js'

function player(){
  const data=new Map(),get=key=>JSON.parse(data.get(key)??'{}'),store=(key,value)=>data.set(key,JSON.stringify(value))
  const board=new Board({get,store,cars,stages,online:false})
  return {data,get,store,board,completed:new Completed({get,store,cars,board})}
}
const flags=html=>html.split('class="finished"').length-1

test('a stage finished in any car carries the flag, and only that one',{skip:!own},()=>{
  const {store,completed}=player(),other=cars.find(car=>timesKey(car)!==timesKey(firstCar)),[first,second]=stageRows(false,0)
  assert.equal(flags(stagesScreen(false,{},firstCar,0,completed.stages())),0)
  store(timesKey(other),{[recordKey(second)]:{time:200,splits:[60,130]}})
  const done=completed.stages(),html=stagesScreen(false,{},firstCar,0,done)
  assert.deepEqual([done(first),done(second)],[false,true])
  assert.equal(flags(html),1)
  assert.equal(flags(html.split('data-act="stage:1"')[1].split('</button>')[0]),1)
  store(timesKey(firstCar),Object.fromEntries(rallyStages.slice(0,2).map(t=>[recordKey(t),{time:200,splits:[60,130]}])))
  assert.equal(flags(stagesScreen(true,{},firstCar,0,completed.stages())),2)
  assert.ok(phrases.Completed)
})
test('a circuit counts once a race is finished, or by a lap from before',{skip:!own},()=>{
  const {completed,board}=player(),[a,b,c]=circuits
  completed.raced(a)
  board.keepLap(firstCar,b,{ms:90000,log:'x'})
  assert.deepEqual([a,b,c].map(circuit=>completed.circuit(circuit)),[true,true,false])
  const screen=done=>flags(cupScreen({pick:readPick({}),car:firstCar,fleet:cars,done}))
  assert.deepEqual([screen(true),screen(false)],[1,0])
})
test('a road of NO VECI counts when driven whole',{skip:!own},()=>{
  const {completed}=player(),[leg,next]=legs(stages),avenue=stages.find(t=>t.id==='norte-sur')
  completed.crossed(leg)
  completed.crossed(avenue,4000)
  assert.deepEqual([leg,next,avenue].map(t=>completed.road(t)),[true,false,false])
  completed.crossed(avenue,0)
  assert.ok(completed.road(avenue))
  const screen=(track,done)=>flags(roamScreen({pick:{mode:'hesi',way:track.id,sky:'stage',level:'normal'},track,car:firstCar,last:5,done}))
  assert.deepEqual([screen(leg,true),screen(avenue,true),screen(leg,false)],[1,1,0])
})
