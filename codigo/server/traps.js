// The Ranking de los Valientes: each driver's fastest reading with each car at
// the speed cameras. Each road has a ranking of its own.
import {limits} from './limits.js'
import {trapLimits} from './trapLimits.js'
import {Refusal,hash} from './common.js'
import {ways,sites,siteOf,marks,markStep,leastSpeed} from '../src/trapRules.js'

export const tables=[
  `CREATE TABLE IF NOT EXISTS valientes(
    way TEXT NOT NULL, car TEXT NOT NULL, player INTEGER NOT NULL, speed INTEGER NOT NULL, at INTEGER NOT NULL,
    log TEXT NOT NULL, PRIMARY KEY(way,car,player))`,
  'CREATE INDEX IF NOT EXISTS bravest ON valientes(speed DESC,at)'
]
// No car gathers speed faster than this, in m/s², downhill included.
const shown=300,push=10

// Returns the reason a reading is refused, or nothing when it is believable.
export function refuseReading({way,car,speed,log}){
  if(!Number.isInteger(speed)||speed<leastSpeed||speed>trapLimits[way][car])return 'speed'
  if(!Array.isArray(log)||log.length!==marks.length||!log.every(v=>Number.isInteger(v)&&v>=0))return 'log'
  const run=[...log,speed].map(v=>v/36)
  if(run.some((v,i)=>i&&v*v-run[i-1]**2>2*push*markStep))return 'log'
}

const visible='player NOT IN (SELECT id FROM players WHERE hidden=1)'
// MAX() makes SQLite take the other columns from that same reading.
const best=`SELECT player,car,way,MAX(speed) AS speed,at FROM valientes`
// `way` is one camera, a site for all its cameras, or empty for them all. They
// are our own words, see wayOf.
const only=way=>way?` AND way IN (${(sites[way]??[way]).map(w=>`'${w}'`)})`:''
async function place(db,car,player,way=''){
  const mine=await db.prepare(`SELECT car,way,speed,at FROM valientes WHERE player=?1${only(way)}${car?' AND car=?2':''} ORDER BY speed DESC,at LIMIT 1`)
    .bind(...car?[player,car]:[player]).first()
  if(!mine)return null
  const ahead=await db.prepare(`SELECT COUNT(*) AS n,COALESCE(SUM(car=?3),0) AS same FROM (${best} WHERE ${visible}${only(way)} GROUP BY player,car)
    WHERE speed>?1 OR speed=?1 AND at<?2`).bind(mine.speed,mine.at,mine.car).first()
  return {place:(car?ahead.same:ahead.n)+1,overall:ahead.n+1,...mine}
}
const carOf=url=>{
  const car=url.searchParams.get('car')||''
  if(car&&!limits.cars.includes(car))throw new Refusal(400,'car')
  return car
}
const wayOf=url=>{
  const way=url.searchParams.get('way')||''
  if(way&&!ways.includes(way)&&!Object.hasOwn(sites,way))throw new Refusal(400,'way')
  return way
}
export async function trapBoard(db,url){
  const car=carOf(url),way=wayOf(url),each=url.searchParams.get('by')==='car'
  return (await db.prepare(`SELECT p.id,p.name,p.x,t.car,t.way,MAX(t.speed) AS speed,t.at FROM valientes t JOIN players p ON p.id=t.player
    WHERE p.hidden=0${only(way)}${car&&!each?' AND t.car=?1':''} GROUP BY ${each?'':'t.player,'}t.car ORDER BY speed DESC,t.at LIMIT ${shown}`)
    .bind(...car&&!each?[car]:[]).all()).results
}
export async function trapPlace(db,url){
  const player=Number(url.searchParams.get('player'))
  if(!Number.isInteger(player))throw new Refusal(400,'player')
  return await place(db,carOf(url),player,wayOf(url))||{}
}
// `enter` signs the driver up and counts the runs sent, see worker.js.
export async function submitReading(db,data,now,enter){
  await hash(data.token)
  if(!limits.cars.includes(data.car)||!ways.includes(data.way))throw new Refusal(400,'car')
  const reason=refuseReading(data)
  if(reason)throw new Refusal(422,reason)
  const player=await enter()
  await db.prepare(`INSERT INTO valientes(way,car,player,speed,at,log) VALUES(?1,?2,?3,?4,?5,?6)
    ON CONFLICT(way,car,player) DO UPDATE SET speed=excluded.speed,at=excluded.at,log=excluded.log
    WHERE excluded.speed>valientes.speed`).bind(data.way,data.car,player.id,data.speed,now,JSON.stringify(data.log)).run()
  const own=await place(db,data.car,player.id,siteOf(data.way))
  return {id:player.id,name:player.name,x:player.x,all:{...own,place:own.overall},car:own}
}
export const forgetReadings=(db,token)=>
  db.prepare('DELETE FROM valientes WHERE player IN (SELECT id FROM players WHERE token=?1)').bind(token)
