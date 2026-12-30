import {test} from 'node:test'
import assert from 'node:assert/strict'
import {database} from './database.js'
import {own} from '../src/variant.js'
import {cars} from '../src/cars/index.js'
import {circuits} from '../src/circunvalar/circuits.js'
import {Vehicle} from '../src/physics.js'
import {RallyTape} from '../src/replay.js'
import {LiveRace} from '../src/live.js'
import {Cup,readPick,grid,levels} from '../src/racing/cup.js'
import {roomKey,readRoom,levelNames} from '../src/racing/rules.js'
import {cupFacts,cupEnd,cupFriendsScreen} from '../src/racing/cupMenu.js'
import {Seat,SplitRace} from '../src/split.js'
import {splitEnd,splitScreen} from '../src/splitMenu.js'
import {phrases} from '../src/spanish.js'
import {driverInput} from '../tools/pilot.js'
import worker from '../server/worker.js'

const skip=!own,car=cars.find(c=>c.id==='renault-4-lider'),climate={wetness:0}
test('a race on a circuit fits in the name of a room, and only a real one',{skip},async()=>{
  const pick={...readPick({}),laps:10,hour:'night',weather:'mist',rivals:'same',level:'expert'}
  assert.deepEqual(readRoom(roomKey(pick)),pick)
  assert.deepEqual(levelNames,Object.keys(levels))
  for(const bad of ['','circunvalar','circuito-parque~0~night~mist~same~expert','circuito-parque~11~night~mist~same~expert','circuito-parque~2~noon~mist~same~expert',roomKey(pick)+'~x',null])assert.equal(readRoom(bad),null)
  const env={DB:database()}
  const {limits}=await import('../server/limits.js')
  const ask=(stage,path='rooms')=>worker.fetch(new Request('https://juego.example/api/'+path,{method:'POST',body:JSON.stringify({token:'a'.repeat(32),name:'Ana',stage,car:limits.cars[0],ms:90000,line:''})}),env)
  const room=await (await ask(roomKey(pick))).json()
  assert.equal(room.stage,roomKey(pick))
  assert.equal((await ask('circuito-luna~2~night~mist~same~expert')).status,400)
  assert.equal((await ask(roomKey(pick),'duels')).status,400)
})
// Two computers with a slow line between them.
function meet(pick,lag=.1){
  const queue=[];let clock=0
  const sides=['host','guest'].map((side,i)=>{
    const link={side,every:0,linked:true,now:0,clock:()=>clock*1000,
      send:note=>queue.push([clock+lag,1-i,'onNote',note]),pose:pose=>queue.push([clock+lag,1-i,'onPose',pose])}
    const cup=new Cup(pick,car,cars,{people:2,room:'bcdfghjkmnpq'}),live=new LiveRace(link,{name:side,paint:'x',track:cup.track,car})
    live.rival={name:side==='host'?'Leo':'Ana',paint:'x'}
    const v=new Vehicle(cup.track,car.dynamics,climate),tape=new RallyTape(),me={link,cup,live,v,tape}
    live.onGo=()=>{
      cup.board(v,climate,null,{side,round:live.round,friend:{name:live.rival.name,car,pose:t=>live.rivalTrack?.pose(t)??null,result:()=>live.rivalResult},
        tell:(n,ms,laps)=>link.send({kind:'home',i:n,ms,laps,round:live.round})})
      live.field=cup.field
    }
    return me
  })
  for(const {live} of sides)live.go(0,1)
  return {sides,step(seconds,read){
    for(const end=clock+seconds;clock<end;){
      clock+=1/60
      for(const s of sides)s.link.now=clock*1000
      while(queue[0]&&queue[0][0]<=clock){const [,to,what,data]=queue.shift();sides[to].link[what](JSON.parse(JSON.stringify(data)))}
      sides.forEach((s,i)=>{
        if(s.live.racing)s.live.drive(s.v,s.tape,()=>read(s.v,i),{})
        else s.live.follow(s.v)
        if(s.v.finished&&s.live.phase==='race')s.live.finish(s.v.time,[Math.round(s.v.time*1000)])
      })
    }
  }}
}
test('both computers see the same rivals, also after a blow',{skip},()=>{
  const race=meet({...readPick({}),laps:1}),[a,b]=race.sides
  assert.deepEqual(a.cup.rivals.map(c=>c.id+c.livery.id),b.cup.rivals.map(c=>c.id+c.livery.id))
  assert.equal(a.cup.rivals.length,grid-2)
  assert(a.v.s>b.v.s,'the host starts one place ahead')
  const apart=()=>Math.max(...a.cup.field.drivers.map((d,i)=>Math.hypot(d.v.s-b.cup.field.drivers[i].v.s,d.v.offset-b.cup.field.drivers[i].v.offset)))
  race.step(12,(v,i)=>driverInput(v,i?22:11))
  assert(apart()<1.5,`${apart()}`)
  // The host shoves one of them. The guest hears of it.
  Object.assign(a.cup.field.drivers[2].v,{s:a.cup.field.drivers[2].v.s-9})
  assert(apart()>7)
  race.step(4,(v,i)=>driverInput(v,i?22:11))
  assert(apart()<1.5,`${apart()}`)
  const friend=a.cup.field.others[0]
  assert(Math.abs(friend.v.s-b.v.s)<4)
  assert.equal(a.cup.status(a.v).rows.length,grid)
  assert(a.cup.status(a.v).rows.some(row=>row.driver?.name==='Leo'))
})
test('the race goes on until everybody is home, with one order for both',{skip},()=>{
  const race=meet({...readPick({}),laps:1,level:'expert'}),[a,b]=race.sides
  // Set both down close to the flag, and the rivals behind them.
  race.step(1,v=>driverInput(v,10))
  const {length}=a.cup.track
  for(const {cup,v} of race.sides){
    v.recover(length-90);v.u=10
    cup.field.drivers.forEach((d,i)=>{d.v.recover(length-150-40*i);d.v.u=9;d.past=[]})
  }
  race.step(40,(v,i)=>driverInput(v,i?14:9))
  assert(a.v.finished&&b.v.finished)
  assert(a.live.canHurry&&!b.live.canHurry)
  const order=s=>s.cup.field.standings(s.v).map(row=>row.you?s.live.name:row.person?(s.live.name==='host'?'guest':'host'):row.driver.name+Math.round(row.done*1000))
  assert(a.cup.field.settled&&b.cup.field.settled)
  assert.deepEqual(a.cup.field.drivers.map(d=>d.laps.length),b.cup.field.drivers.map(d=>d.laps.length))
  assert.deepEqual(order(a),order(b));assert.equal(order(a)[0],'guest')
  const html=cupEnd(a.cup,a.v,a.cup.field.standings(a.v),false,a.live)
  assert.match(html,/Leo/);assert.match(html,/duelAgain/);assert.doesNotMatch(html,/on track|cupSetup/)
  a.live.left=true
  assert.match(cupEnd(a.cup,a.v,a.cup.field.standings(a.v),false,a.live),/left the race/)
})
test('two people at one computer start behind four rivals',{skip},()=>{
  const cup=new Cup({...readPick({}),laps:1},car,cars,{people:2}),controls={keys:new Set(),pads:[]}
  const race=new SplitRace({track:cup.track,cup,climate,entries:['left','right'].map(seat=>({car,seat:new Seat(seat,controls)}))})
  race.lanes.forEach((lane,i)=>{lane.seat.read=()=>driverInput(lane.vehicle,i?16:10)})
  while(!race.racing)race.count(.1)
  assert(race.lanes.every(lane=>lane.vehicle.s<-30));assert.equal(race.field.drivers.length,4)
  const from=race.field.drivers[0].v.s
  for(let i=0;i<20;i++)race.advance(.5,{})
  // One step of the rivals for each step of the clock, not two.
  assert.equal(race.field.tick-Math.round(race.ticks)>=0,true);assert.ok(race.field.drivers[0].v.elapsed<10.02)
  assert(race.field.drivers[0].v.s>from+40)
  race.recover(race.lanes[0]);assert.equal(race.lanes[0].vehicle.penalty,0)
  for(const [i,lane] of race.lanes.entries()){lane.vehicle.recover(cup.track.length-40-30*i);lane.vehicle.u=10}
  for(let i=0;i<40&&!race.over;i++)race.advance(.5,{})
  assert(race.over);assert.notEqual(race.winner,null)
  const html=splitEnd(race)
  assert.match(html,/Player 1/);assert.match(html,/cupRows/)
})
test('the words of a race among friends are in Spanish',{skip},()=>{
  const pick=readPick({}),text=[cupFriendsScreen({pick,car,name:'Ana',split:true}),splitScreen({stage:circuits[0],race:pick,cars:[car,car],seats:['left','right']}),cupFacts(pick)].join('')
  for(const words of ['Race with a friend','Online','Send a link. Each of you on your own computer or phone, in the same car:','Two players on this computer, each with a car of their own.','Change race'])
    assert(text.includes(words)&&phrases[words],words)
  assert.doesNotMatch(splitScreen({stage:circuits[0],race:pick,cars:[car,car],seats:['left','right']}),/splitPick:stage/)
})
