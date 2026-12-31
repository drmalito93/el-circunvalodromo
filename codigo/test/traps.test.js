import test from 'node:test'
import assert from 'node:assert/strict'
import {database} from './database.js'
import {own} from '../src/variant.js'
import {stages,timedStages} from '../src/stages.js'
import {cars} from '../src/cars/index.js'
import {Vehicle} from '../src/physics.js'
import {driverInput} from '../tools/pilot.js'
import {timesKey} from '../src/timing.js'
import {SpeedTrap} from '../src/speedTrap.js'
import {traps,ways,leastSpeed} from '../src/trapRules.js'
import {Board} from '../src/board.js'
import {boardRows,carRows,localRows,boardMine,boardList,boardKinds,boardSpan,boardScreen,measure} from '../src/boardMenu.js'
import {refuseReading} from '../server/traps.js'
import {trapLimits} from '../server/trapLimits.js'
import worker from '../server/worker.js'

const only={skip:!own&&'Only the Bogotá build has speed cameras'}
const key=car=>timesKey(car).slice(6),lider=cars.find(c=>c.id==='renault-4-lider'),gordini=cars.find(c=>c.id==='renault-12-gordini')
// Drives past the camera, looking at the car as often as the screen would.
function pass(id,car,{from=600,frame=2,target=60,start=20}={}){
  const v=new Vehicle(stages.find(t=>t.id===id),car.dynamics),trap=new SpeedTrap(),seen=[]
  v.recover(traps[id].s-from);v.u=start
  trap.board(v)
  for(let i=1;v.s<traps[id].s+40&&i<120*60;i++){
    v.advance({...driverInput(v,target),...(target>50?{gas:1,brake:0}:{})})
    if(i%frame)continue
    const event=trap.update(v)
    if(event)seen.push(event)
  }
  return seen
}
test('the cameras read a real drive, and the server believes it',only,()=>{
  for(const [id,{way}] of Object.entries(traps))for(const car of [lider,gordini]){
    const [ahead,reading,...more]=pass(id,car)
    assert.equal(ahead,'ahead');assert.equal(more.length,0)
    assert.equal(reading.way,way);assert(reading.speed>900,`${reading.speed}`)
    assert.equal(refuseReading({...reading,car:key(car)}),undefined)
    // Few frames per second read nearly the same.
    const slow=pass(id,car,{frame:12}).at(-1)
    assert(Math.abs(slow.speed-reading.speed)<4)
    assert.equal(refuseReading({...slow,car:key(car)}),undefined)
  }
  // Set down halfway along the run-up.
  const [late]=pass('sur-norte',lider,{from:150,start:0})
  assert.equal(refuseReading({...late,car:key(lider)}),undefined)
})
test('a crawl, a jump over the camera or a car on the grass is not a reading',only,()=>{
  assert.deepEqual(pass('norte-sur',lider,{from:100,target:10,start:8}).filter(e=>e!=='ahead'),[])
  const {s}=traps['norte-sur'],trap=new SpeedTrap(),v={track:{id:'norte-sur'},s:s-50,speed:100,u:28}
  trap.board(v)
  v.s=s+10;assert.equal(trap.update(v),null)
  v.s=s-1;assert.equal(trap.update(v),null)
  v.s=s+.2;v.excursion={};assert.equal(trap.update(v),null)
  v.s=s-.5;v.excursion=null;trap.update(v)
  v.s=s+.5;assert.equal(trap.update(v).speed,1000)
  const other={...v,track:{id:'circunvalar'}};trap.board(other);other.s++;assert.equal(trap.update(other),null)
})
test('invented readings are refused',only,()=>{
  const reading={...pass('sur-norte',lider).at(-1),car:key(lider)}
  assert.equal(refuseReading({...reading,speed:trapLimits.north[reading.car]+1}),'speed')
  assert.equal(refuseReading({...reading,speed:leastSpeed-1}),'speed')
  assert.equal(refuseReading({...reading,speed:123.4}),'speed')
  assert.equal(refuseReading({...reading,log:reading.log.slice(1)}),'log')
  assert.equal(refuseReading({...reading,log:Array(10).fill(0)}),'log')
  assert.equal(refuseReading({...reading,log:null}),'log')
  for(const way of ways)assert.deepEqual(Object.keys(trapLimits[way]).sort(),cars.map(key).sort())
})
test('the Ranking de los Valientes: a line per driver and car, by way or together',only,async()=>{
  const env={DB:database()},player=()=>{
    const data=new Map(),get=k=>JSON.parse(data.get(k)??'{}'),store=(k,value)=>data.set(k,JSON.stringify(value))
    const fetcher=(url,options)=>worker.fetch(new Request(new URL(url,'https://juego.example/'),options),env)
    return new Board({get,store,cars,stages,fetcher,online:true})
  }
  const ana=player(),leo=player(),run=(way,speed)=>({way,speed,log:Array(10).fill(speed-10)})
  assert.deepEqual(await ana.valiants(),[])
  assert(ana.keepReading(lider,run('south',1100)));assert(!ana.keepReading(lider,run('south',1000)));assert(ana.keepReading(lider,run('north',1300)))
  assert.equal(ana.bestReading(lider,'south'),1300);assert.equal(ana.bestReading(lider,'autopista'),0);assert.equal(ana.bestReading(gordini,'north'),0)
  assert.deepEqual(ana.localValiants().map(r=>r.speed),[1300]);assert.deepEqual(ana.localValiants(null,'south').map(r=>r.speed),[1100])
  assert.match(localRows(ana.localValiants(),ana,measure('traps')),/km\/h/)
  assert.match(boardMine(ana,null,{},measure('traps')),/Publish my speed/)
  await ana.signUp('Ana','')
  assert.equal(ana.pendingReadings().length,0)
  leo.keepReading(lider,run('south',1200));leo.keepReading(gordini,run('north',1500))
  await leo.signUp('Leo','')
  const rows=await leo.valiants()
  assert.deepEqual(rows.map(r=>[r.name,r.speed,r.way]),[['Leo',1500,'north'],['Ana',1300,'north'],['Leo',1200,'south']])
  assert(!('log' in rows[0]))
  assert.deepEqual((await leo.valiants(null,'south')).map(r=>r.speed),[1200,1100])
  assert.deepEqual((await leo.valiants(lider,'north')).map(r=>r.name),['Ana'])
  assert.deepEqual((await leo.valiants('each')).map(r=>r.speed),[1500,1300])
  assert.equal((await leo.valiantPlace(lider)).place,2)
  assert.equal((await ana.valiantPlace(null)).place,2)
  assert.equal((await ana.valiantPlace(null,'south')).place,2)
  assert.match(boardRows(rows,leo,measure('traps')),/class="mine"/)
  assert.match(carRows(await leo.valiants('each'),leo,measure('traps')),/150/)
  ana.keepReading(gordini,run('north',1550))
  assert.equal((await ana.syncReadings(gordini)).all.place,1)
  leo.keepReading(lider,run('north',9000))
  await assert.rejects(leo.syncReadings(lider),error=>error.status===422)
  assert.equal(leo.pendingReadings().length,0)
  // The Autopista has a ranking of its own.
  leo.keepReading(lider,run('autopista',1100))
  assert.equal((await leo.syncReadings(lider)).all.place,1)
  assert.deepEqual((await ana.valiants(null,'autopista')).map(r=>[r.name,r.speed]),[['Leo',1100]])
  assert.deepEqual((await ana.valiants(null,'chapinero')).map(r=>r.speed),[1550,1500,1300,1200])
  assert.equal(await ana.valiantPlace(null,'autopista'),null)
  assert.deepEqual(leo.localValiants(null,'autopista').map(r=>r.speed),[1100])
  await assert.rejects(leo.call('valientes?way=up'),error=>error.status===400)
  await leo.forget()
  assert.deepEqual([...new Set((await ana.valiants()).map(r=>r.name))],['Ana'])
})
test('four lists: NO VECI, Los Valientes, laps and stages',only,()=>{
  const kinds=boardList(stages).map(t=>t.kind)
  assert.deepEqual([...new Set(kinds)],boardKinds.map(([kind])=>kind))
  assert.deepEqual(boardKinds.map(([kind])=>boardSpan(stages,kind).count),[5,4,4,timedStages.length])
  for(const [kind] of boardKinds){
    const {from,count}=boardSpan(stages,kind),html=boardScreen(stages,from,null)
    assert.equal(html.match(/data-option/g).length,count,kind)
    assert.match(html,new RegExp(`boardKind:${kind}" aria-pressed="true"`))
  }
})
