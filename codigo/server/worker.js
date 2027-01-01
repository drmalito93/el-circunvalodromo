// Online leaderboards for Cloudflare Pages. The site runs it as _worker.js
// (tools/circunvalar/sitio.py bundles it) with a D1 database bound as DB.
// It keeps a nickname, an optional X user, and each driver's best run per
// stage and car. No e-mail and no account. Challenges between friends live in
// duels.js. The connection details of a live room are wiped once both cars
// are linked, and at the latest with the room, after a day.
import {limits} from './limits.js'
import {refuse} from './check.js'
import {Refusal,cleanName,hash} from './common.js'
import {tables as duelTables,routes as duelRoutes,forgetDuels} from './duels.js'
import {tables as scoreTables,scoreBoard,scorePlace,submitScore,forgetScores} from './scores.js'
import {tables as trapTables,trapBoard,trapPlace,submitReading,forgetReadings} from './traps.js'
import {tables as lapTables,lapBoard,lapPlace,submitLap,forgetLaps} from './laps.js'
import {tables as statTables,pulse,open,live,history} from './stats.js'
export {cleanName}

const tables=[
  `CREATE TABLE IF NOT EXISTS players(
    id INTEGER PRIMARY KEY, token TEXT NOT NULL UNIQUE, name TEXT NOT NULL, handle TEXT NOT NULL UNIQUE,
    x TEXT NOT NULL DEFAULT '', at INTEGER NOT NULL, hidden INTEGER NOT NULL DEFAULT 0,
    since INTEGER NOT NULL DEFAULT 0, sent INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS times(
    stage TEXT NOT NULL, car TEXT NOT NULL, player INTEGER NOT NULL, ms INTEGER NOT NULL, at INTEGER NOT NULL,
    line TEXT NOT NULL, PRIMARY KEY(stage,car,player))`,
  'CREATE INDEX IF NOT EXISTS ranking ON times(stage,ms,player,car,at)',
  'CREATE INDEX IF NOT EXISTS garage ON times(stage,car,ms,player,at)',
  // The latest refused runs, without names, to tell a bad check from a bad run.
  `CREATE TABLE IF NOT EXISTS refusals(
    id INTEGER PRIMARY KEY, stage TEXT NOT NULL, car TEXT NOT NULL, ms INTEGER NOT NULL, reason TEXT NOT NULL,
    s INTEGER, at INTEGER NOT NULL, line TEXT NOT NULL)`,
  ...duelTables,
  ...scoreTables,
  ...trapTables,
  ...lapTables,
  ...statTables
]
const shown=300,newPerHour=300,runsPerWindow=120,span=600000,maxBody=1200000,refusalsKept=60,longestKept=300000

const json=(data,status=200,cache='no-store')=>new Response(JSON.stringify(data),{status,headers:{
  'content-type':'application/json; charset=utf-8','cache-control':cache,'x-content-type-options':'nosniff'}})

// "Pérez" and "perez" are the same nickname on the board.
const handleOf=name=>name.normalize('NFKD').replace(/[^\p{L}\p{N}]/gu,'').toLowerCase()
export function cleanX(text){
  if(text===undefined||text===null||text==='')return ''
  const user=String(text).trim().replace(/^(?:https?:\/\/)?(?:www\.)?(?:x|twitter)\.com\//i,'').replace(/^@/,'').replace(/[/?].*$/,'')
  return /^\w{1,15}$/.test(user)?user:null
}
async function body(request){
  // Another site must not write here with a visitor's browser.
  const origin=request.headers.get('origin')
  if(origin&&origin!==new URL(request.url).origin)throw new Refusal(403,'origin')
  if(Number(request.headers.get('content-length'))>maxBody)throw new Refusal(413,'size')
  const text=await request.text()
  if(text.length>maxBody)throw new Refusal(413,'size')
  let data
  try{data=JSON.parse(text)}catch{}
  if(!data||typeof data!=='object')throw new Refusal(400,'body')
  return data
}

const visible='player NOT IN (SELECT id FROM players WHERE hidden=1)'
// The place of a driver's best run, on its own table and among every line.
async function place(db,stage,car,player){
  const filter=car?' AND car=?2':'',args=car?[stage,car]:[stage]
  const mine=await db.prepare(`SELECT car,ms,at FROM times WHERE stage=?1${filter} AND player=?${args.length+1} ORDER BY ms LIMIT 1`)
    .bind(...args,player).first()
  if(!mine)return null
  const ahead=await db.prepare(`SELECT COUNT(*) AS n,COALESCE(SUM(car=?4),0) AS same FROM times WHERE stage=?1 AND ${visible}
    AND (ms<?2 OR ms=?2 AND at<?3)`).bind(stage,mine.ms,mine.at,mine.car).first()
  return {place:(car?ahead.same:ahead.n)+1,overall:ahead.n+1,...mine}
}
async function board(db,url){
  const stage=url.searchParams.get('stage'),car=url.searchParams.get('car')||''
  const each=url.searchParams.get('by')==='car'
  if(!limits.stages[stage]||car&&!limits.cars.includes(car))throw new Refusal(400,'stage')
  // MIN() makes SQLite take the other columns from that same best run.
  if(each)return (await db.prepare(`SELECT p.id,p.name,p.x,t.car,MIN(t.ms) AS ms,t.at FROM times t JOIN players p ON p.id=t.player
    WHERE t.stage=?1 AND p.hidden=0 GROUP BY t.car ORDER BY ms,t.at`).bind(stage).all()).results
  // Drivers get one line for each car they have driven.
  const {results}=await db.prepare(`SELECT p.id,p.name,p.x,t.car,t.ms,t.at FROM times t JOIN players p ON p.id=t.player
    WHERE t.stage=?1${car?' AND t.car=?2':''} AND p.hidden=0 ORDER BY t.ms,t.at LIMIT ${shown}`)
    .bind(...car?[stage,car]:[stage]).all()
  return results
}

async function register(db,token,data,now){
  const name=cleanName(data.name),x=cleanX(data.x),handle=handleOf(name)
  if(!name||!handle)throw new Refusal(400,'name')
  if(x===null)throw new Refusal(400,'x')
  const [player,owner]=await Promise.all([
    db.prepare('SELECT * FROM players WHERE token=?1').bind(token).first(),
    db.prepare('SELECT token FROM players WHERE handle=?1').bind(handle).first()])
  if(owner&&owner.token!==token)throw new Refusal(409,'taken')
  if(player){
    if(player.name!==name||player.x!==x)
      await db.prepare('UPDATE players SET name=?1,handle=?2,x=?3 WHERE id=?4').bind(name,handle,x,player.id).run()
    return {...player,name,x}
  }
  const recent=await db.prepare('SELECT COUNT(*) AS n FROM players WHERE at>?1').bind(now-3600000).first()
  if(recent.n>=newPerHour)throw new Refusal(429,'busy')
  await db.prepare('INSERT INTO players(token,name,handle,x,at) VALUES(?1,?2,?3,?4,?5)').bind(token,name,handle,x,now).run()
  return db.prepare('SELECT * FROM players WHERE token=?1').bind(token).first()
}
async function noteRefusal(db,data,reason,s,now){
  if(!Number.isInteger(data.ms)||typeof data.line!=='string'||data.line.length>longestKept)return
  await db.batch([
    db.prepare('INSERT INTO refusals(stage,car,ms,reason,s,at,line) VALUES(?1,?2,?3,?4,?5,?6,?7)')
      .bind(data.stage,data.car,data.ms,reason,s,now,data.line),
    db.prepare(`DELETE FROM refusals WHERE id<=(SELECT MAX(id) FROM refusals)-${refusalsKept}`)])
}
// A driver enters the list together with a first believable run.
async function enter(db,token,data,now){
  const player=await register(db,token,data,now)
  const fresh=now-player.since>span,sent=fresh?1:player.sent+1
  if(sent>runsPerWindow)throw new Refusal(429,'busy')
  await db.prepare('UPDATE players SET since=?1,sent=?2 WHERE id=?3').bind(fresh?now:player.since,sent,player.id).run()
  return player
}
async function submit(db,data,now){
  const token=await hash(data.token),stage=limits.stages[data.stage]
  if(!stage||!limits.cars.includes(data.car))throw new Refusal(400,'stage')
  const where={},reason=refuse(data.line,data.ms,stage,where)
  if(reason){
    await noteRefusal(db,data,reason,where.s??null,now)
    throw Object.assign(new Refusal(422,reason),where)
  }
  const player=await enter(db,token,data,now)
  await db.batch([
    db.prepare(`INSERT INTO times(stage,car,player,ms,at,line) VALUES(?1,?2,?3,?4,?5,?6)
      ON CONFLICT(stage,car,player) DO UPDATE SET ms=excluded.ms,at=excluded.at,line=excluded.line WHERE excluded.ms<times.ms`)
      .bind(data.stage,data.car,player.id,data.ms,now,data.line)])
  const own=await place(db,data.stage,data.car,player.id)
  return {id:player.id,name:player.name,x:player.x,all:{...own,place:own.overall},car:own}
}
async function forget(db,data){
  const token=await hash(data.token)
  await db.batch([
    ...forgetScores(db,token),
    forgetReadings(db,token),
    forgetLaps(db,token),
    db.prepare('DELETE FROM times WHERE player IN (SELECT id FROM players WHERE token=?1)').bind(token),
    db.prepare('DELETE FROM players WHERE token=?1').bind(token)])
  await forgetDuels(db,token)
  return {gone:true}
}

async function answer(request,env,url,now){
  const db=env.DB
  if(!db)throw new Refusal(503,'database')
  const route=request.method+' '+url.pathname
  if(route==='GET /api/times')return json({rows:await board(db,url)},200,'public, max-age=15')
  if(route==='GET /api/place'){
    const player=Number(url.searchParams.get('player')),stage=url.searchParams.get('stage')
    if(!Number.isInteger(player)||!limits.stages[stage])throw new Refusal(400,'stage')
    return json(await place(db,stage,url.searchParams.get('car')||'',player)||{})
  }
  if(route==='GET /api/refusals'){
    const id=Number(url.searchParams.get('id'))
    if(id)return json(await db.prepare('SELECT * FROM refusals WHERE id=?1').bind(id).first()||{})
    return json({rows:(await db.prepare('SELECT id,stage,car,ms,reason,s,at FROM refusals ORDER BY id DESC').all()).results})
  }
  if(route==='GET /api/scores')return json({rows:await scoreBoard(db,url)},200,'public, max-age=15')
  if(route==='GET /api/score')return json(await scorePlace(db,url))
  if(route==='POST /api/scores'){
    const data=await body(request)
    return json(await submitScore(db,data,now,async()=>enter(db,await hash(data.token),data,now)))
  }
  if(route==='GET /api/valientes')return json({rows:await trapBoard(db,url)},200,'public, max-age=15')
  if(route==='GET /api/valiente')return json(await trapPlace(db,url))
  if(route==='POST /api/valientes'){
    const data=await body(request)
    return json(await submitReading(db,data,now,async()=>enter(db,await hash(data.token),data,now)))
  }
  if(route==='GET /api/laps')return json({rows:await lapBoard(db,url)},200,'public, max-age=15')
  if(route==='GET /api/lap')return json(await lapPlace(db,url))
  if(route==='POST /api/laps'){
    const data=await body(request)
    return json(await submitLap(db,data,now,async()=>enter(db,await hash(data.token),data,now)))
  }
  if(route==='POST /api/times')return json(await submit(db,await body(request),now))
  if(route==='POST /api/player'){
    const data=await body(request),token=await hash(data.token)
    // Nothing to rename until the first run is in.
    if(!await db.prepare('SELECT id FROM players WHERE token=?1').bind(token).first())return json({})
    const {id,name,x}=await register(db,token,data,now)
    return json({id,name,x})
  }
  if(route==='POST /api/forget')return json(await forget(db,await body(request)))
  if(route==='POST /api/pulse')return json(await pulse(db,await body(request),now,request.cf?.country))
  if(route==='GET /api/stats'||route==='GET /api/online'){
    await open(request)
    return json(route==='GET /api/online'?await live(db,now):await history(db,url,now))
  }
  if(duelRoutes[route])return json(await duelRoutes[route](db,await body(request),now))
  throw new Refusal(404,'route')
}
export default {
  async fetch(request,env,context){
    const url=new URL(request.url)
    if(!url.pathname.startsWith('/api/'))return env.ASSETS.fetch(request)
    // One stored copy of each table serves everybody for a few seconds.
    const store=request.method==='GET'&&['/api/times','/api/scores','/api/valientes','/api/laps'].includes(url.pathname)?globalThis.caches?.default:null
    const kept=await store?.match(request)
    if(kept)return kept
    for(let attempt=0;;attempt++){
      try{
        const response=await answer(attempt?request:request.clone(),env,url,Date.now())
        if(store&&response.ok)context?.waitUntil(store.put(request,response.clone()))
        return response
      }catch(error){
        if(error instanceof Refusal)return json({error:error.message,s:error.s},error.status)
        // A new database gets its tables on the first visit.
        if(!attempt&&/no such table/.test(error.message)){
          await env.DB.batch(tables.map(sql=>env.DB.prepare(sql)))
          continue
        }
        console.error(error)
        return json({error:'server'},500)
      }
    }
  }
}
