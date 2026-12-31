import {test} from 'node:test'
import assert from 'node:assert/strict'
import {database} from './database.js'
import {own} from '../src/variant.js'
import {Board} from '../src/board.js'
import {stages,timedStages} from '../src/stages.js'
import {cars} from '../src/cars/index.js'
import {Vehicle,neutralInput} from '../src/physics.js'
import {RallyTape} from '../src/replay.js'
import {driverInput} from '../tools/pilot.js'
import {Music,shuffle,withMix} from '../src/music.js'
import {tracks} from '../src/circunvalar/tracks.js'
import {existsSync,readFileSync} from 'node:fs'
import {safe,boardRows,carRows,boardMine,measure,refusalMark} from '../src/boardMenu.js'
import {HesiScore} from '../src/hesi.js'
import {refuseScore} from '../server/scores.js'
import {packLine,unpackLine,recordKey,timesKey,lineKey,rallyKey,rallyTime,classify} from '../src/timing.js'
import worker,{cleanName,cleanX} from '../server/worker.js'
import {refuse} from '../server/check.js'
import {limits} from '../server/limits.js'

const site='https://juego.example'
function player(env){
  const data=new Map(),get=key=>JSON.parse(data.get(key)??'{}'),store=(key,value)=>data.set(key,JSON.stringify(value))
  const fetcher=(url,options)=>worker.fetch(new Request(new URL(url,site+'/'),options),env)
  return {get,store,board:new Board({get,store,cars,stages,fetcher,online:true})}
}
function drive(track,car,target,trouble){
  const v=new Vehicle(track,car.dynamics),tape=new RallyTape()
  for(let i=0;!v.finished&&i<120*1800;i++){
    if(trouble&&i===2400){
      v.recover(Math.max(0,v.s));v.penalty+=5;tape.mark(v)
    }
    // Hit the wall on purpose for a moment.
    tape.advance(v,trouble&&i>3000&&i<3300?{...neutralInput(),gas:1,turn:1}:driverInput(v,target))
  }
  assert.ok(v.finished)
  return {time:v.time,line:packLine(tape)}
}
function save(p,track,car,run){
  p.store(timesKey(car),{...p.get(timesKey(car)),[recordKey(track)]:{time:run.time,splits:[1,2]}})
  p.store(lineKey(car,track),run.line)
}

test('nicknames and X users are cleaned before they reach the board',()=>{
  assert.equal(cleanName('  Dr   Malito '),'Dr Malito')
  assert.equal(cleanName('Íñigo_71'),'Íñigo_71')
  for(const bad of ['a','<b>x</b>','   ','x'.repeat(21),null,'‮abc><'])assert.equal(cleanName(bad),'')
  assert.equal(cleanX('https://x.com/isjuanma?s=20'),'isjuanma')
  assert.equal(cleanX('@isJuanma'),'isJuanma')
  assert.equal(cleanX(''),'')
  assert.equal(cleanX('two words'),null)
  assert.equal(safe('<img src=x>&"'),'&lt;img src=x&gt;&amp;&quot;')
})
test('a round of songs never opens with the one that just ended',()=>{
  for(let i=0;i<50;i++)assert.notEqual(shuffle(['a','b','c'],'b')[0],'b')
  assert.deepEqual(shuffle(['a'],'a'),['a'])
})

test('the new volumes reach everyone who had not picked their own',()=>{
  const levels=saved=>{const {volume,musicVolume}=withMix(saved);return [volume,musicVolume]}
  assert.deepEqual(levels({}),[1,.8])
  assert.deepEqual(levels({quality:'low',volume:.7,musicVolume:.6}),[1,.8])
  assert.deepEqual(levels({volume:.4,musicVolume:0}),[.4,0])
  assert.deepEqual(levels({...withMix({}),volume:.7,musicVolume:.6}),[.7,.6])
  assert.equal(withMix({volume:.7,muted:true}).muted,true)
})

test('each mood plays its whole list in a random order before repeating',()=>{
  for(const mood of ['menu','race']){
    const list=tracks.filter(track=>track.mood===mood),openings=new Set()
    for(let i=0;i<300;i++){
      const order=shuffle(list)
      assert.equal(new Set(order).size,list.length)
      openings.add(order[0])
    }
    assert.equal(openings.size,list.length)
  }
})

test('every song has its file, and gain levels it',()=>{
  const music=new Music({},tracks)
  music.mood='race'
  for(const track of tracks){
    assert.ok(existsSync(new URL('../public'+track.file,import.meta.url)),track.file)
    music.track=track
    assert.ok(Math.abs(music.target-.8*.8*(track.gain??1))<1e-9)
    assert.ok(music.target>.1&&music.target<=.8*.8)
  }
})

test('the board takes real runs, ranks them and refuses invented ones',{skip:!own},async t=>{
  assert.deepEqual(Object.keys(limits.stages),timedStages.map(recordKey))
  assert.deepEqual(limits.cars,cars.map(car=>timesKey(car).slice(6)))
  const track=stages.find(t=>t.id==='circunvalar'),[slowCar,fastCar]=['renault-4-lider','renault-12-gordini'].map(id=>cars.find(car=>car.id===id))
  const slow=drive(track,slowCar,20),fast=drive(track,fastCar,24),rough=drive(track,slowCar,24,true)
  const limit=limits.stages[recordKey(track)],ms=run=>Math.round(run.time*1000)
  await t.test('driven runs pass, with recoveries and knocks too',()=>{
    for(const run of [slow,fast,rough])assert.equal(refuse(run.line.points,ms(run),limit),undefined)
    for(const other of timedStages.filter(t=>t!==track)){
      const run=drive(other,fastCar,other.hills?other.width<5||other.rally?12:19:24)
      assert.equal(refuse(run.line.points,ms(run),limits.stages[recordKey(other)]),undefined,other.name)
    }
  })
  await t.test('a time that does not match its path is refused',()=>{
    assert.equal(refuse(fast.line.points,ms(fast)-3000,limit),'time')
    assert.equal(refuse(fast.line.points,30000,limit),'time')
    assert.equal(refuse('AAAA',ms(fast),limit),'line')
    assert.equal(refuse(null,ms(fast),limit),'line')
    // The same path with the clock slowed down.
    for(const cut of [3]){
      const bytes=Buffer.from(fast.line.points,'base64')
      let tick=0
      for(let k=0;k<bytes.length;k+=bytes[k]?12:17)if(bytes[k]){bytes[k]=Math.max(1,bytes[k]-cut);tick+=bytes[k]}
      assert.equal(refuse(bytes.toString('base64'),Math.round(tick/120*1000),limit),'clock')
    }
  })
  await t.test('cutting a bend over the grass is not an impossible launch',()=>{
    const path=(outside,quick)=>{
      const trace=[{tick:0,s:0}]
      while(trace.at(-1).s<track.length){
        const {tick,s}=trace.at(-1),cut=s>1000&&s<1040
        const step=(cut?quick:Math.min(17,4+s/5))/15,left=track.length-s
        trace.push(left<step?{tick:tick+Math.max(1,Math.round(left/17*120)),s:track.length}:{tick:tick+8,s:s+step,outside:cut&&outside})
      }
      const poses=trace.map(p=>({offset:0,yaw:0,roll:0,pitch:0,heave:0,steer:0,u:17,penalty:0,...p}))
      return [packLine({trace:poses,tick:poses.at(-1).tick}).points,Math.round(poses.at(-1).tick/120*1000)]
    }
    assert.equal(refuse(...path(true,29),limit),undefined)
    assert.equal(refuse(...path(false,60),limit),'speed')
  })
  await t.test('a quick line through linked bends passes, a far quicker one does not',()=>{
    const ceiling=limit.ceiling.split(' ').map(Number)
    // A real run refused by mistake was up to 24 % over for 165 m.
    const path=(over,end)=>{
      const trace=[{tick:0,s:0}]
      for(let u=0;trace.at(-1).s<track.length;){
        const {tick,s}=trace.at(-1),top=ceiling[Math.min(ceiling.length-1,Math.floor(s/25))]/3.6
        u=Math.min(u+.3,s>1100&&s<end?top*over:Math.min(17,top))
        const left=track.length-s
        trace.push(left<u/15?{tick:tick+Math.max(1,Math.round(left/u*120)),s:track.length}:{tick:tick+8,s:s+u/15})
      }
      const poses=trace.map(p=>({offset:0,yaw:0,roll:0,pitch:0,heave:0,steer:0,u:17,penalty:0,...p}))
      return [packLine({trace:poses,tick:poses.at(-1).tick}).points,Math.round(poses.at(-1).tick/120*1000)]
    }
    assert.equal(refuse(...path(1.24,1300),limit),undefined)
    assert.equal(refuse(...path(1.6,2800),limit),'bends')
  })
  await t.test('a real quick run passes, the same one an eighth faster does not',()=>{
    // An MX-5 with good lines through the bends before the Calle 92, once refused by mistake.
    const {stage,ms,line}=JSON.parse(readFileSync(new URL('./quickRun.json',import.meta.url))),limit=limits.stages[stage]
    assert.equal(refuse(line,ms,limit),undefined)
    const {points}=unpackLine({format:2,points:line},stages.find(t=>recordKey(t)===stage),{time:ms/1000}),trace=[]
    const at=time=>{
      const i=Math.max(1,points.findIndex(p=>p.time>=time)),a=points[i-1],b=points[i]
      return a.s+(b.s-a.s)*(time-a.time)/(b.time-a.time)
    }
    const last=Math.round(ms/1000/1.125*120)
    for(let tick=0;tick<last;tick+=8)trace.push({tick,s:at(tick/120*1.125)})
    trace.push({tick:last,s:limit.length})
    const poses=trace.map(p=>({offset:0,yaw:0,roll:0,pitch:0,heave:0,steer:0,u:17,penalty:0,...p}))
    assert.equal(refuse(packLine({trace:poses,tick:last}).points,Math.round(last/120*1000),limit),'bends')
  })
  await t.test('a recovery on the start line only adds its time',()=>{
    const poses=[{tick:0,s:0}]
    for(let u=0;poses.at(-1).s<track.length;){
      u=Math.min(10,u+.2)
      const {tick,s}=poses.at(-1),left=track.length-s
      poses.push(left<u/15?{tick:tick+Math.max(1,Math.round(left/u*120)),s:track.length}:{tick:tick+8,s:s+u/15})
    }
    const trace=poses.map(p=>({offset:0,yaw:0,roll:0,pitch:0,heave:0,steer:0,u:17,penalty:10,...p}))
    const {tick}=trace.at(-1),line=packLine({trace,tick}).points
    assert.equal(refuse(line,Math.round(tick/120*1000)+10000,limit),undefined)
    assert.equal(refuse(line,Math.round(tick/120*1000),limit),'time')
  })
  await t.test('a refused run is sent again once the checks change',()=>{
    const p=player({}),run={key:timesKey(slowCar).slice(6)+'/'+recordKey(track),ms:ms(slow)}
    save(p,track,slowCar,slow)
    p.store('refused',{[run.key]:run.ms})
    assert.equal(p.board.pending().length,1)
    p.board.mark(p.board.pending()[0],'refused')
    assert.equal(p.board.pending().length,0)
  })
  const env={DB:database()},ana=player(env),leo=player(env)
  await t.test('the first run signs the driver up',async()=>{
    save(ana,track,slowCar,slow)
    assert.deepEqual(await ana.board.times(track),[])
    const answer=await ana.board.signUp('Ana','@ana_rally',track,slowCar)
    assert.equal(answer.all.place,1)
    assert.equal(ana.board.pending().length,0)
    const [row]=await ana.board.times(track)
    assert.deepEqual([row.name,row.x,row.ms,row.car],['Ana','ana_rally',ms(slow),'renault-4-lider'])
    assert.ok(!('token' in row)&&!('line' in row))
  })
  await t.test('a taken nickname leaves the run waiting',async()=>{
    save(leo,track,fastCar,fast)
    await assert.rejects(leo.board.signUp('ÁNA','',track,fastCar),error=>error.code==='taken')
    assert.equal(leo.board.pending().length,1)
    const answer=await leo.board.signUp('Leo','',track,fastCar)
    assert.equal(answer.all.place,1)
    assert.equal((await ana.board.place(track)).place,2)
    assert.equal((await ana.board.place(track,slowCar)).place,1)
    assert.equal((await ana.board.times(track,slowCar)).length,1)
  })
  await t.test('each driver keeps one row per car, and a slower run never replaces it',async()=>{
    save(leo,track,slowCar,slow)
    await leo.board.sync()
    const rows=await leo.board.times(track)
    // Ana was first with this car, so Leo's equal time comes after hers.
    assert.deepEqual(rows.map(row=>[row.name,row.car]),[['Leo',fastCar.id],['Ana',slowCar.id],['Leo',slowCar.id]])
    const slowRun=await leo.board.place(track,slowCar)
    assert.deepEqual([slowRun.place,slowRun.overall],[2,3])
    assert.equal((await leo.board.place(track)).place,1)
    // Two cars, so two lines by car.
    const each=await ana.board.times(track,'each')
    assert.deepEqual(each.map(row=>[row.car,row.ms]),[[fastCar.id,ms(fast)],[slowCar.id,ms(slow)]])
    assert.equal(each[1].name,'Ana')
    assert.match(carRows(each,ana.board),new RegExp(`boardCar:${fastCar.id}"[^]*boardCar:${slowCar.id}"`))
    leo.store('sent',{})
    save(leo,track,fastCar,slow)
    await leo.board.sync()
    assert.equal((await leo.board.times(track))[0].ms,ms(fast))
    assert.match(boardRows(rows,leo.board),/class="mine"/)
  })
  await t.test('a refused run says why and leaves a trace without a name',async()=>{
    const p=player(env),run={ms:ms(fast)-3000,car:fastCar,stage:track,key:'x',line:fast.line.points}
    p.store('pilot',{token:'b'.repeat(32),name:'Nadie',x:''})
    await assert.rejects(p.board.send(run),error=>error.code==='time'&&error.s===Math.round(track.length)&&refusalMark(error)==='time · km '+(track.length/1000).toFixed(2))
    const read=async query=>(await worker.fetch(new Request(site+'/api/refusals'+query),env)).json()
    const {rows:[row]}=await read('')
    assert.deepEqual([row.car,row.reason,'line' in row,'name' in row],[fastCar.id,'time',false,false])
    assert.equal((await read('?id='+row.id)).line,fast.line.points)
    assert.equal((await leo.board.times(track)).length,3)
  })
  await t.test('drivers can rename themselves and leave',async()=>{
    await ana.board.signUp('Ana María','')
    assert.equal((await ana.board.times(track))[1].name,'Ana María')
    await assert.rejects(ana.board.signUp('leo',''),error=>error.code==='taken')
    assert.equal(ana.board.pilot.name,'Ana María')
    await ana.board.forget()
    assert.equal((await leo.board.times(track)).length,2)
    assert.equal(ana.board.pilot.id,undefined)
  })
  await t.test('other sites cannot write, and a missing service stays quiet',async()=>{
    const reply=await worker.fetch(new Request(site+'/api/forget',{method:'POST',headers:{origin:'https://evil.example'},body:'{}'}),env)
    assert.equal(reply.status,403)
    const alone=player({ASSETS:{}})
    await assert.rejects(alone.board.times(track),error=>error.code==='offline')
    assert.equal(alone.board.online,false)
    save(alone,track,slowCar,slow)
    assert.equal(alone.board.local(track)[0].ms,ms(slow))
  })
})
test('NO VECI scores add up, rank and refuse invented ones',{skip:!own},async t=>{
  const start=()=>({hits:0,serial:0,passes:[]}),v={speed:90,elapsed:0,impactCount:0,traffic:start()}
  // Drives by the clock, passing a car at each of the given seconds.
  const run=(seconds,at,gap=.4)=>{
    Object.assign(v,{elapsed:0,traffic:start()})
    const score=new HesiScore()
    score.board(v)
    for(let i=1;i<=seconds*20;i++){
      v.elapsed=i/20
      if(at.includes(i/20))v.traffic.passes.push({id:++v.traffic.serial,gap,oncoming:i%3===0,speed:v.speed+.4})
      score.update(v)
    }
    return score.end()
  }
  const good=run(60,[2,5,6.5,14.45,30,31,32,33]),plain=run(40,[]),small=run(20,[3],2)
  await t.test('driven runs pass and padded ones do not',()=>{
    for(const one of [good,plain,small])assert.equal(refuseScore(one),undefined)
    assert.equal(refuseScore({...good,points:200000}),'points')
    assert.equal(refuseScore({...good,log:good.log.slice(1)}),'log')
    assert.equal(refuseScore({...good,log:Array(300).fill([10,90,0,1]).flat()}),'log')
    assert.equal(refuseScore({...good,seconds:0}),'time')
    assert.equal(refuseScore({...good,points:5}),'points')
  })
  const env={DB:database()},ana=player(env),leo=player(env),[one,two]=cars
  await t.test('one row per driver and car, highest first',async()=>{
    assert.deepEqual(await ana.board.scores(),[])
    assert(ana.board.keepScore(one,small));assert(ana.board.keepScore(one,good));assert(!ana.board.keepScore(one,small))
    assert.match(boardMine(ana.board,null,{},measure('hesi')),/Publish my score/)
    await ana.board.signUp('Ana','')
    assert.equal(ana.board.pendingScores().length,0)
    leo.board.keepScore(one,small);leo.board.keepScore(two,plain)
    await leo.board.signUp('Leo','')
    const rows=await leo.board.scores()
    assert.deepEqual(rows.map(r=>r.points),[good,plain,small].map(r=>r.points).sort((a,b)=>b-a))
    assert(!('log' in rows[0]))
    assert.equal((await leo.board.scores(one)).length,2)
    assert.equal((await leo.board.scores('each')).length,2)
    assert.equal((await leo.board.scorePlace(one)).place,2)
    assert.match(boardRows(rows,leo.board,measure('hesi')),/class="mine"/)
    leo.board.keepScore(one,{...good,points:good.points-1})
    assert.equal((await leo.board.syncScores(one)).car.place,2)
  })
  await t.test('the road to Choachí has a board of its own',async()=>{
    assert(ana.board.keepScore(two,plain,'choachi'))
    assert.equal((await ana.board.syncScores(two,'choachi')).all.place,1)
    assert.deepEqual((await ana.board.scores(null,'choachi')).map(r=>[r.name,r.points]),[['Ana',plain.points]])
    assert.equal((await ana.board.scorePlace(two,'choachi')).place,1)
    assert.equal(await ana.board.scorePlace(two),null)
    assert.equal((await ana.board.scores()).length,3)
    await assert.rejects(ana.board.scores(null,'scores; DROP TABLE'),error=>error.status===400)
  })
  await t.test('an invented score is dropped and leaving takes the scores along',async()=>{
    leo.board.keepScore(two,{...plain,points:9e6})
    await assert.rejects(leo.board.syncScores(two),error=>error.status===422)
    assert.equal(leo.board.pendingScores().length,0)
    await leo.board.forget()
    assert.deepEqual((await ana.board.scores()).map(r=>r.name),['Ana'])
  })
})
