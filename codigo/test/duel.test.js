import {test} from 'node:test'
import assert from 'node:assert/strict'
import {own} from '../src/variant.js'
import {Board} from '../src/board.js'
import {Duels,firstRival,ownRun,rivals} from '../src/duel.js'
import {RoomLink} from '../src/link.js'
import {LiveRace,RivalTrack,Crossings,report} from '../src/live.js'
import {duelScreen,duelList,liveEnd,lobbyScreen} from '../src/duelMenu.js'
import {duelFade} from '../src/ghost.js'
import {overlaps} from '../src/rivalCar.js'
import {phrases} from '../src/spanish.js'
import {stages} from '../src/stages.js'
import {cars} from '../src/cars/index.js'
import {Vehicle} from '../src/physics.js'
import {RallyTape} from '../src/replay.js'
import {driverInput} from '../tools/pilot.js'
import {packLine,recordKey,timesKey,lineKey} from '../src/timing.js'
import {database} from './database.js'
import worker from '../server/worker.js'

const site='https://juego.example'
function player(env){
  const data=new Map(),get=key=>JSON.parse(data.get(key)??'{}'),store=(key,value)=>data.set(key,JSON.stringify(value))
  const fetcher=(url,options)=>worker.fetch(new Request(new URL(url,site+'/'),options),env)
  const board=new Board({get,store,cars,stages,fetcher,online:true})
  return {get,store,board,duels:new Duels(board,{origin:site,pathname:'/'})}
}
function drive(track,car,target){
  const v=new Vehicle(track,car.dynamics),tape=new RallyTape()
  for(let i=0;!v.finished&&i<120*900;i++)tape.advance(v,driverInput(v,target))
  assert.ok(v.finished)
  return {v,tape}
}

test('a ghost challenge goes out, is answered and comes back',{skip:!own},async t=>{
  const track=stages[0],car=cars.find(c=>c.id==='renault-4-lider'),env={DB:database()}
  const slow=drive(track,car,20),fast=drive(track,car,24)
  const juan=player(env),ana=player(env),leo=player(env)
  juan.duels.rename('Juan');ana.duels.rename('Ana');leo.duels.rename('Leo')
  juan.store(timesKey(car),{[recordKey(track)]:{time:slow.v.time,splits:[1,2]}})
  juan.store(lineKey(car,track),packLine(slow.tape))
  const made=await juan.duels.create(car,track,juan.duels.saved(car,track))
  assert.match(juan.duels.link('reto',made.id),/^https:\/\/juego\.example\/\?reto=[2-9a-z]{12}$/)
  await t.test('the friend sees who sent it, and races that very path',async()=>{
    const found=await ana.duels.open(made.id),rival=firstRival(found)
    assert.equal(rival.name,'Juan')
    assert.equal(ownRun(found),undefined)
    assert.ok(!JSON.stringify(found).includes('token'))
    const ghost=await ana.duels.ghost(found,rival)
    assert.equal(ghost.path.end.toFixed(3),slow.v.time.toFixed(3))
    assert.equal(ghost.path.pose(0).s,0)
    const html=duelScreen({duel:{...found,index:0},stage:track,car,rival,name:'"><img>',link:'x'})
    assert.match(html,/Accept the challenge/)
    assert.ok(!html.includes('"><img>'))
  })
  await t.test('answers need the same car and a believable run',async()=>{
    const found=await ana.duels.open(made.id),run=ana.duels.driven(fast.v,fast.tape)
    await assert.rejects(ana.duels.answer({...found,car:'spark'},run),e=>e.status===422)
    await assert.rejects(ana.duels.answer(found,{...run,ms:run.ms-2000}),e=>e.status===422)
    const after=await ana.duels.answer(found,run)
    assert.deepEqual(after.runs.map(r=>r.name),['Ana','Juan'])
    // A slower second try changes nothing.
    assert.equal((await ana.duels.answer(found,ana.duels.driven(slow.v,slow.tape))).runs[0].ms,run.ms)
  })
  await t.test('the first driver gets the news and can race back',async()=>{
    const list=await juan.duels.mine()
    assert.equal(juan.duels.news(list),1)
    assert.equal(firstRival(list[0]).name,'Ana')
    assert.match(duelList(list,juan.duels,0),/slower/)
    juan.duels.see(list)
    assert.equal(juan.duels.news(list),0)
    assert.equal((await leo.duels.mine()).length,0)
  })
  await t.test('unknown links and deleted drivers',async()=>{
    await assert.rejects(leo.duels.open('222222222222'),e=>e.code==='gone')
    assert.equal(leo.board.online,true)
    await juan.board.forget()
    await assert.rejects(ana.duels.open(made.id),e=>e.code==='gone')
  })
})

// Two pages and one server clock, moved by hand.
test('two drivers meet, start together and share one result',{skip:!own},async()=>{
  const env={DB:database()},track=stages[0],car=cars.find(c=>c.id==='renault-4-lider'),juan=player(env),ana=player(env),leo=player(env)
  juan.duels.rename('Juan');ana.duels.rename('Ana');leo.duels.rename('Leo')
  const made=await juan.duels.openRoom(car,track)
  assert.equal((await ana.duels.look(made.id)).host.name,'Juan')
  const seat=await ana.duels.join(made.id,'blanco')
  await assert.rejects(leo.duels.join(made.id,''),e=>e.code==='full')
  const races=[[juan,made],[ana,seat]].map(([p,room],i)=>{
    const link=new RoomLink({board:p.board,room,direct:null,clock:()=>performance.now()+i*5000})
    link.start=()=>{};link.hurry=()=>{}
    return new LiveRace(link,{name:p.duels.who().name,paint:'x',track,car})
  })
  const swap=async()=>{for(let i=0;i<3;i++)for(const {link} of races){await link.exchange();clearTimeout(link.timer)}}
  await swap()
  assert.deepEqual(races.map(r=>r.rival?.name),['Ana','Juan'])
  races[0].setReady(true)
  await swap()
  assert.equal(races[1].rivalReady,true)
  assert.match(lobbyScreen({live:races[1],stage:track,car,index:0,link:'',name:'Ana'}),/seat set/)
  races[1].setReady(true)
  await swap()
  assert.deepEqual(races.map(r=>r.phase),['loading','loading'])
  for(const race of races)race.setLoaded()
  await swap()
  assert.deepEqual(races.map(r=>r.phase),['count','count'])
  assert.ok(Math.abs(races[0].clock-races[1].clock)<.05,'both clocks agree')
  // Jump to twelve seconds after the start.
  const cars2=races.map(()=>[new Vehicle(track,car.dynamics),new RallyTape()])
  for(const race of races)race.link.offset+=12000-1000*race.clock
  races.forEach((race,i)=>{for(let k=0;k<4;k++)race.drive(...cars2[i],()=>driverInput(cars2[i][0],i?24:12),{})})
  assert.ok(cars2.every(([,tape])=>Math.abs(tape.tick-1440)<30))
  await swap()
  const [slow,fast]=cars2.map(([v])=>v)
  assert.ok(Math.abs(races[0].rivalPose().s-fast.s)<4)
  assert.ok(races[0].delta(slow.s,slow.time)>0)
  assert.ok(races[1].delta(fast.s,fast.time)<0)
  races[1].finish(120.5)
  await swap()
  assert.equal(races[0].outcome,null)
  races[0].finish(125)
  await swap()
  assert.deepEqual(races.map(r=>r.outcome),[-1,1])
  assert.match(liveEnd(races[1],'Ana'),/You won!/)
  races[0].setAgain();races[1].setAgain()
  await swap()
  assert.deepEqual(races.map(r=>[r.phase,r.round]),[['count',2],['count',2]])
  // Ana loads the page again halfway.
  const link=new RoomLink({board:ana.board,room:seat,direct:null})
  link.start=()=>{};link.hurry=()=>{}
  await link.exchange();clearTimeout(link.timer)
  await races[0].link.exchange();clearTimeout(races[0].link.timer)
  assert.equal(races[0].rivalResult.out,'left')
})

test('a rival is carried forward smoothly and never past the finish',()=>{
  const track={length:1000,width:8},rival=new RivalTrack(track)
  assert.equal(rival.pose(0),null)
  rival.add({t:10,s:100,o:1,y:0,vs:20,vo:0,pen:0},10)
  assert.equal(rival.pose(10.5).s,110)
  rival.add({t:10.5,s:109,o:1,y:0,vs:20,vo:0,pen:0},10.5)
  assert.ok(Math.abs(rival.pose(10.5).s-110)<1e-9)
  assert.ok(Math.abs(rival.pose(11.5).s-129)<.05)
  rival.add({t:10.4,s:0,o:0,y:0,vs:0,vo:0,pen:0},11.5)
  rival.add({t:'x'},11.5)
  assert.equal(rival.last.t,10.5)
  rival.add({t:60,s:995,o:0,y:0,vs:30,vo:0,pen:0},60)
  assert.equal(rival.pose(62).s,1000)
  const c=new Crossings()
  c.add(1,10);c.add(2,8);c.add(3,30)
  assert.equal(c.at(20),2)
})
test('overlapping cars turn translucent, and a ghost is never lost up close',()=>{
  const spec={halfLength:2,halfWidth:.8}
  assert.ok(overlaps({s:10,offset:0},{s:13,offset:.5},spec))
  assert.ok(!overlaps({s:10,offset:-1},{s:10,offset:1},spec))
  assert.ok(duelFade(0)>.2&&duelFade(-20)===1&&duelFade(300)===0)
})
