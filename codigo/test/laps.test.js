import test from 'node:test'
import assert from 'node:assert/strict'
import {database} from './database.js'
import {own} from '../src/variant.js'
import {stages} from '../src/stages.js'
import {cars} from '../src/cars/index.js'
import {circuits,raceOf} from '../src/circunvalar/circuits.js'
import {RaceField} from '../src/racing/field.js'
import {LapLog} from '../src/racing/lapLog.js'
import {timesKey} from '../src/timing.js'
import {Board} from '../src/board.js'
import {boardRows,localRows,boardMine,measure} from '../src/boardMenu.js'
import {refuseLap} from '../server/laps.js'
import {lapLimits} from '../server/lapLimits.js'
import worker from '../server/worker.js'

const only={skip:!own&&'Only the Bogotá build has circuits'}
const key=car=>timesKey(car).slice(6),lider=cars.find(c=>c.id==='renault-4-lider'),gordini=cars.find(c=>c.id==='renault-12-gordini')
const [parque]=circuits
// A driver of the field with a log of its own, as if a person drove that car.
let kept
function laps(){
  if(kept)return kept
  const field=new RaceField(raceOf(parque,2),[{car:gordini,livery:gordini.livery}],{climate:{wetness:0},laps:2}),[d]=field.drivers
  const found=[],log=new LapLog(parque.length),close=log.close
  log.close=function(v,seconds){this.best=null;close.call(this,v,seconds);found.push({...this.best,seconds})}
  while(found.length<2){field.advance(null);log.tick(d.v)}
  return kept=found
}
test('every lap keeps a path that the server believes',only,()=>{
  assert.deepEqual(Object.keys(lapLimits),circuits.map(c=>c.id))
  for(const c of circuits)assert.equal(lapLimits[c.id].length,c.length)
  const found=laps()
  for(const {ms,log,seconds} of found){
    assert.equal(ms,Math.round(seconds*1000))
    assert.equal(refuseLap(log,ms,lapLimits[parque.id]),undefined)
    assert(log.length<4000)
  }
  // The first one starts from the grid.
  assert(found[0].ms>found[1].ms)
})
test('invented laps are refused',only,()=>{
  const [,{ms,log}]=laps(),limit=lapLimits[parque.id]
  assert.equal(refuseLap(log,limit.fastest-1,limit),'time')
  assert.equal(refuseLap(log,ms+.5,limit),'time')
  assert.equal(refuseLap(log,ms+2000,limit),'clock')
  assert(refuseLap(log,ms-2000,limit))
  assert.equal(refuseLap('%%%',ms,limit),'line')
  assert.equal(refuseLap(null,ms,limit),'line')
  assert(refuseLap(log,ms,lapLimits[circuits[1].id]))
  // Constant speed through every bend.
  const n=Math.ceil(90000/200)+1,bytes=new Uint8Array(n*3),data=new DataView(bytes.buffer)
  for(let i=1;i<n;i++)data.setInt16(i*3,Math.round(parque.length*100*i/(n-1))-Math.round(parque.length*100*(i-1)/(n-1)))
  assert.equal(refuseLap(btoa(String.fromCharCode(...bytes)),90000,limit),'bends')
})
test('a lap with a recovery or a flight does not count, the next one does',only,()=>{
  const log=new LapLog(100),v={s:0,offset:0,splits:[],time:0,excursion:null}
  const run=()=>{for(let i=0;i<240;i++){log.tick(v);v.s+=100/240;v.time+=1/120}v.splits.push(v.time);log.tick(v)}
  log.spoil();run();assert.equal(log.best,null)
  run();assert.equal(log.best.ms,2000)
  v.excursion={};log.tick(v);v.excursion=null;const {best}=log
  run();assert.equal(log.best,best)
})
test('the table of the fastest laps: a line per driver and car on each circuit',only,async()=>{
  const env={DB:database()},player=()=>{
    const data=new Map(),get=k=>JSON.parse(data.get(k)??'{}'),store=(k,value)=>data.set(k,JSON.stringify(value))
    const fetcher=(url,options)=>worker.fetch(new Request(new URL(url,'https://juego.example/'),options),env)
    return new Board({get,store,cars,stages,fetcher,online:true})
  }
  const ana=player(),leo=player(),[first,second]=laps(),by=measure('laps')
  assert.deepEqual(await ana.laps(parque),[])
  assert(ana.keepLap(lider,parque,first));assert(!ana.keepLap(lider,parque,first))
  assert.deepEqual(ana.localLaps(parque),[{car:key(lider),ms:first.ms}]);assert.deepEqual(ana.localLaps(circuits[1]),[])
  assert.match(localRows(by.local(ana,{circuit:parque},null),ana,by),/Your laps on this computer/)
  assert.match(boardMine(ana,null,{},by),/Publish my time/)
  await ana.signUp('Ana','')
  assert.equal(ana.pendingLaps().length,0)
  leo.keepLap(gordini,parque,second);await leo.signUp('Leo','')
  const rows=await leo.laps(parque)
  assert.deepEqual(rows.map(r=>[r.name,r.ms]),[['Leo',second.ms],['Ana',first.ms]])
  assert(!('log' in rows[0]))
  assert.match(boardRows(rows,leo,by),/class="mine"/)
  assert.deepEqual((await leo.laps(parque,lider)).map(r=>r.name),['Ana'])
  assert.equal((await leo.laps(parque,'each')).length,2)
  assert.equal((await ana.lapPlace(parque)).place,2);assert.equal((await ana.lapPlace(parque,lider)).place,1)
  assert.equal(await ana.lapPlace(circuits[1]),null)
  ana.keepLap(lider,parque,second)
  assert.equal((await ana.syncLaps(parque,lider)).car.place,1)
  leo.keepLap(gordini,parque,{ms:80000,log:second.log})
  await assert.rejects(leo.syncLaps(parque,gordini),error=>error.status===422)
  assert.equal(leo.pendingLaps().length,0)
  await assert.rejects(leo.call('laps?circuit=constructor'),error=>error.status===400)
  await leo.forget()
  assert.deepEqual((await ana.laps(parque)).map(r=>r.name),['Ana'])
})
