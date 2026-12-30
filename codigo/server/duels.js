// Challenges between friends. A ghost challenge keeps one best run per driver
// and anybody with its link can answer it. A live room only introduces two
// browsers: they race over a direct connection, and pass notes through here
// when the network between them doesn't allow one.
import {limits} from './limits.js'
import {refuse} from './check.js'
import {lapLimits} from './lapLimits.js'
import {Refusal,cleanName,hash} from './common.js'
import {readRoom} from '../src/racing/rules.js'

export const tables=[
  `CREATE TABLE IF NOT EXISTS duels(
    id TEXT PRIMARY KEY, stage TEXT NOT NULL, car TEXT NOT NULL, owner TEXT NOT NULL, at INTEGER NOT NULL, seen INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS attempts(
    duel TEXT NOT NULL, token TEXT NOT NULL, name TEXT NOT NULL, ms INTEGER NOT NULL, at INTEGER NOT NULL, line TEXT NOT NULL,
    PRIMARY KEY(duel,token))`,
  'CREATE INDEX IF NOT EXISTS mine ON attempts(token,duel)',
  `CREATE TABLE IF NOT EXISTS rooms(
    id TEXT PRIMARY KEY, stage TEXT NOT NULL, car TEXT NOT NULL, at INTEGER NOT NULL,
    host TEXT NOT NULL, hostName TEXT NOT NULL, hostPaint TEXT NOT NULL, hostBox TEXT NOT NULL DEFAULT '', hostAt INTEGER NOT NULL DEFAULT 0,
    guest TEXT NOT NULL DEFAULT '', guestName TEXT NOT NULL DEFAULT '', guestPaint TEXT NOT NULL DEFAULT '',
    guestBox TEXT NOT NULL DEFAULT '', guestAt INTEGER NOT NULL DEFAULT 0)`
]
const day=86400000,keep=60*day,roomLife=day
export const crowd=20
const perDay=30,duelsPerHour=300,mostDuels=2500,maxNote=40000

function newId(){
  // No vowels and no look-alikes, so a link never spells a word.
  const letters='23456789bcdfghjkmnpqrstvwxz'
  return Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>letters[b%letters.length]).join('')
}
const idOf=id=>{
  if(typeof id!=='string'||!/^[2-9a-z]{12}$/.test(id))throw new Refusal(410,'gone')
  return id
}
const nameOf=text=>{
  const name=cleanName(text)
  if(!name)throw new Refusal(400,'name')
  return name
}
const paintOf=text=>typeof text==='string'&&/^[\w-]{1,30}$/.test(text)?text:''
function course(data){
  if(!limits.stages[data.stage]||!limits.cars.includes(data.car))throw new Refusal(400,'stage')
  return limits.stages[data.stage]
}

async function entries(db,duel,token){
  const {results}=await db.prepare('SELECT token,name,ms,at FROM attempts WHERE duel=?1 ORDER BY ms,at').bind(duel.id).all()
  return {id:duel.id,stage:duel.stage,car:duel.car,at:duel.at,
    runs:results.map((r,i)=>({n:i,name:r.name,ms:r.ms,at:r.at,owner:r.token===duel.owner,mine:r.token===token}))}
}
const find=async(db,id)=>{
  const duel=await db.prepare('SELECT * FROM duels WHERE id=?1').bind(idOf(id)).first()
  if(!duel)throw new Refusal(410,'gone')
  return duel
}
async function tidy(db,now){
  await db.batch([
    db.prepare('DELETE FROM attempts WHERE duel IN (SELECT id FROM duels WHERE seen<?1)').bind(now-keep),
    db.prepare('DELETE FROM duels WHERE seen<?1').bind(now-keep),
    db.prepare('DELETE FROM rooms WHERE at<?1').bind(now-roomLife)])
}

async function create(db,data,now){
  const token=await hash(data.token),name=nameOf(data.name),stage=course(data)
  const reason=refuse(data.line,data.ms,stage)
  if(reason)throw new Refusal(422,reason)
  await tidy(db,now)
  const own=await db.prepare('SELECT COUNT(*) AS n FROM duels WHERE owner=?1 AND at>?2').bind(token,now-day).first()
  const all=await db.prepare('SELECT COUNT(*) AS n,SUM(at>?1) AS fresh FROM duels').bind(now-3600000).first()
  if(own.n>=perDay||all.fresh>=duelsPerHour||all.n>=mostDuels)throw new Refusal(429,'busy')
  const duel={id:newId(),stage:data.stage,car:data.car,owner:token,at:now}
  await db.batch([
    db.prepare('INSERT INTO duels(id,stage,car,owner,at,seen) VALUES(?1,?2,?3,?4,?5,?5)').bind(duel.id,duel.stage,duel.car,token,now),
    db.prepare('INSERT INTO attempts(duel,token,name,ms,at,line) VALUES(?1,?2,?3,?4,?5,?6)').bind(duel.id,token,name,data.ms,now,data.line)])
  return entries(db,duel,token)
}
async function answer(db,data,now){
  const token=await hash(data.token),name=nameOf(data.name),duel=await find(db,data.id)
  if(data.car!==duel.car||data.stage!==duel.stage)throw new Refusal(422,'car')
  const reason=refuse(data.line,data.ms,limits.stages[duel.stage])
  if(reason)throw new Refusal(422,reason)
  const {n,own}=await db.prepare('SELECT COUNT(*) AS n,SUM(token=?2) AS own FROM attempts WHERE duel=?1').bind(duel.id,token).first()
  if(!own&&n>=crowd)throw new Refusal(409,'crowd')
  await db.batch([
    db.prepare('UPDATE duels SET seen=?1 WHERE id=?2').bind(now,duel.id),
    db.prepare(`INSERT INTO attempts(duel,token,name,ms,at,line) VALUES(?1,?2,?3,?4,?5,?6)
      ON CONFLICT(duel,token) DO UPDATE SET name=excluded.name,ms=excluded.ms,at=excluded.at,line=excluded.line WHERE excluded.ms<attempts.ms`)
      .bind(duel.id,token,name,data.ms,now,data.line)])
  return entries(db,duel,token)
}
async function open(db,data){
  const token=data.token?await hash(data.token):''
  return entries(db,await find(db,data.id),token)
}
// The path of one run, by its place in the list and its exact time.
async function line(db,data){
  const duel=await find(db,data.id)
  const row=await db.prepare('SELECT name,ms,line FROM attempts WHERE duel=?1 AND ms=?2 AND at=?3').bind(duel.id,Number(data.ms),Number(data.at)).first()
  if(!row)throw new Refusal(410,'gone')
  return row
}
async function mine(db,data){
  const token=await hash(data.token)
  const {results}=await db.prepare(`SELECT d.*,a.token,a.name,a.ms,a.at AS ran FROM duels d JOIN attempts a ON a.duel=d.id
    WHERE d.id IN (SELECT duel FROM attempts WHERE token=?1) ORDER BY d.seen DESC,a.ms,a.at LIMIT 400`).bind(token).all()
  const list=new Map()
  for(const r of results){
    if(!list.has(r.id))list.set(r.id,{id:r.id,stage:r.stage,car:r.car,at:r.at,runs:[]})
    list.get(r.id).runs.push({name:r.name,ms:r.ms,at:r.ran,owner:r.token===r.owner,mine:r.token===token})
  }
  return {duels:[...list.values()]}
}

const seat=(room,side)=>({name:room[side+'Name'],paint:room[side+'Paint']})
const view=(room,side,now)=>({id:room.id,stage:room.stage,car:room.car,side,now,
  host:seat(room,'host'),guest:room.guest?seat(room,'guest'):null})
async function openRoom(db,data,now){
  const token=await hash(data.token),name=nameOf(data.name)
  // A live race may also run on a circuit. Its line names the whole race.
  const race=typeof data.stage==='string'&&readRoom(data.stage)
  if(!(race&&Object.hasOwn(lapLimits,race.circuit)&&limits.cars.includes(data.car)))course(data)
  await tidy(db,now)
  const own=await db.prepare('SELECT COUNT(*) AS n FROM rooms WHERE host=?1').bind(token).first()
  const all=await db.prepare('SELECT COUNT(*) AS n FROM rooms WHERE at>?1').bind(now-3600000).first()
  if(own.n>=perDay||all.n>=duelsPerHour)throw new Refusal(429,'busy')
  const room={id:newId(),stage:data.stage,car:data.car,hostName:name,hostPaint:paintOf(data.paint)}
  await db.prepare('INSERT INTO rooms(id,stage,car,at,host,hostName,hostPaint) VALUES(?1,?2,?3,?4,?5,?6,?7)')
    .bind(room.id,room.stage,room.car,now,token,name,room.hostPaint).run()
  return view(room,'host',now)
}
const findRoom=async(db,id,now)=>{
  const room=await db.prepare('SELECT * FROM rooms WHERE id=?1').bind(idOf(id)).first()
  if(!room||room.at<now-roomLife)throw new Refusal(410,'gone')
  return room
}
async function look(db,data,now){
  const room=await findRoom(db,data.id,now),token=data.token?await hash(data.token):''
  const side=token&&token===room.host?'host':token&&token===room.guest?'guest':''
  if(!side&&room.guest)throw new Refusal(409,'full')
  return view(room,side,now)
}
async function join(db,data,now){
  const token=await hash(data.token),name=nameOf(data.name),paint=paintOf(data.paint)
  const room=await findRoom(db,data.id,now)
  if(token===room.host)return view(room,'host',now)
  // Two friends may open the link at once. Only one takes the seat.
  await db.prepare("UPDATE rooms SET guest=?2,guestName=?3,guestPaint=?4 WHERE id=?1 AND (guest='' OR guest=?2)").bind(room.id,token,name,paint).run()
  const after=await findRoom(db,data.id,now)
  if(after.guest!==token)throw new Refusal(409,'full')
  return view(after,'guest',now)
}
// Leave a note for the other driver and pick up theirs.
async function box(db,data,now){
  const token=await hash(data.token),id=idOf(data.id)
  const note=data.note
  if(note!==undefined&&(typeof note!=='string'||note.length>maxNote))throw new Refusal(413,'size')
  const room=await findRoom(db,id,now)
  const side=token===room.host?'host':token===room.guest?'guest':''
  if(!side)throw new Refusal(403,'seat')
  if(note!==undefined)
    await db.prepare(`UPDATE rooms SET ${side}Box=?2,${side}At=?3 WHERE id=?1`).bind(id,note,now).run()
  const other=side==='host'?'guest':'host'
  return {...view(room,side,now),note:room[other+'Box'],age:room[other+'At']?now-room[other+'At']:null}
}

export async function forgetDuels(db,token){
  await db.batch([
    db.prepare('DELETE FROM attempts WHERE token=?1 OR duel IN (SELECT id FROM duels WHERE owner=?1)').bind(token),
    db.prepare('DELETE FROM duels WHERE owner=?1').bind(token),
    db.prepare('DELETE FROM rooms WHERE host=?1 OR guest=?1').bind(token)])
}
export const routes={
  'POST /api/duels':create,'POST /api/duels/run':answer,'POST /api/duels/open':open,'POST /api/duels/line':line,'POST /api/duels/mine':mine,
  'POST /api/rooms':openRoom,'POST /api/rooms/look':look,'POST /api/rooms/join':join,'POST /api/rooms/box':box
}
