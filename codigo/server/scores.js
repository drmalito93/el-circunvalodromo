// The board of NO VECI: each driver's best score with each car. The run comes
// with a list of its passes, and the score can't be more than they add up to.
import {limits} from './limits.js'
import {Refusal,hash} from './common.js'
import {grades,patience,cruise,passPoints,raise,leastPoints,passFields,mostPasses} from '../src/hesiRules.js'
import {roads} from '../src/roads.js'

// One table for each road. The first one keeps the name it began with.
const tableOf=road=>road==='avenue'?'scores':'scores_'+road
export const tables=roads.map(tableOf).flatMap(name=>[
  `CREATE TABLE IF NOT EXISTS ${name}(
    car TEXT NOT NULL, player INTEGER NOT NULL, points INTEGER NOT NULL, seconds INTEGER NOT NULL, at INTEGER NOT NULL,
    log TEXT NOT NULL, PRIMARY KEY(car,player))`,
  `CREATE INDEX IF NOT EXISTS ${name==='scores'?'highest':'highest_'+name} ON ${name}(points DESC,at)`
])
const shown=300,longest=6*3600
// Same ceiling as in check.js, in km/h. And nobody passes more cars than
// this in ten seconds.
const topSpeed=234,crowd=40

// Returns the reason a score is refused, or nothing when it is believable.
export function refuseScore({points,seconds,log}){
  if(!Number.isInteger(points)||points<leastPoints)return 'points'
  if(!Number.isInteger(seconds)||seconds<1||seconds>longest)return 'time'
  if(!Array.isArray(log)||log.length%passFields||log.length>mostPasses*passFields||!log.every(Number.isInteger))return 'log'
  let most=0,multiplier=1,at=0,last=-Infinity
  // The multiplier holds for a while after a pass and then falls to one.
  const drive=until=>{
    const held=Math.min(Math.max(0,last+patience+.2-at),until-at)
    most+=cruise(topSpeed)*(held*multiplier+(until-at-held))
    at=until
  }
  for(let i=0;i<log.length;i+=passFields){
    const [tenths,speed,kind,oncoming]=log.slice(i,i+passFields),t=tenths/10,grade=grades[kind]
    if(t<at||t>seconds+.1||!grade||speed<50||speed>topSpeed||oncoming!==0&&oncoming!==1)return 'log'
    if(i>=crowd*passFields&&tenths-log[i-crowd*passFields]<100)return 'log'
    drive(t)
    if(t-last>patience+.2)multiplier=1
    most+=passPoints(grade,speed,oncoming,multiplier)
    multiplier=raise(multiplier,grade)
    last=t
  }
  drive(Math.max(at,seconds))
  if(points>most+1)return 'points'
}

const visible='player NOT IN (SELECT id FROM players WHERE hidden=1)'
async function place(db,table,car,player){
  const mine=await db.prepare(`SELECT car,points,at FROM ${table} WHERE player=?1${car?' AND car=?2':''} ORDER BY points DESC,at LIMIT 1`)
    .bind(...car?[player,car]:[player]).first()
  if(!mine)return null
  const ahead=await db.prepare(`SELECT COUNT(*) AS n,COALESCE(SUM(car=?3),0) AS same FROM ${table} WHERE ${visible}
    AND (points>?1 OR points=?1 AND at<?2)`).bind(mine.points,mine.at,mine.car).first()
  return {place:(car?ahead.same:ahead.n)+1,overall:ahead.n+1,...mine}
}
const carOf=url=>{
  const car=url.searchParams.get('car')||''
  if(car&&!limits.cars.includes(car))throw new Refusal(400,'car')
  return car
}
// Always one of our own names, never what was sent.
const roadTable=road=>{
  if(!roads.includes(road||='avenue'))throw new Refusal(400,'road')
  return tableOf(road)
}
export async function scoreBoard(db,url){
  const car=carOf(url),table=roadTable(url.searchParams.get('road'))
  // MAX() makes SQLite take the other columns from that same best run.
  if(url.searchParams.get('by')==='car')return (await db.prepare(`SELECT p.id,p.name,p.x,s.car,MAX(s.points) AS points,s.at
    FROM ${table} s JOIN players p ON p.id=s.player WHERE p.hidden=0 GROUP BY s.car ORDER BY points DESC,s.at`).all()).results
  return (await db.prepare(`SELECT p.id,p.name,p.x,s.car,s.points,s.at FROM ${table} s JOIN players p ON p.id=s.player
    WHERE p.hidden=0${car?' AND s.car=?1':''} ORDER BY s.points DESC,s.at LIMIT ${shown}`).bind(...car?[car]:[]).all()).results
}
export async function scorePlace(db,url){
  const player=Number(url.searchParams.get('player'))
  if(!Number.isInteger(player))throw new Refusal(400,'player')
  return await place(db,roadTable(url.searchParams.get('road')),carOf(url),player)||{}
}
// `enter` signs the driver up and counts the runs sent, see worker.js.
export async function submitScore(db,data,now,enter){
  await hash(data.token)
  if(!limits.cars.includes(data.car))throw new Refusal(400,'car')
  const table=roadTable(data.road),reason=refuseScore(data)
  if(reason)throw new Refusal(422,reason)
  const player=await enter()
  await db.prepare(`INSERT INTO ${table}(car,player,points,seconds,at,log) VALUES(?1,?2,?3,?4,?5,?6)
    ON CONFLICT(car,player) DO UPDATE SET points=excluded.points,seconds=excluded.seconds,at=excluded.at,log=excluded.log
    WHERE excluded.points>${table}.points`).bind(data.car,player.id,data.points,data.seconds,now,JSON.stringify(data.log)).run()
  const own=await place(db,table,data.car,player.id)
  return {id:player.id,name:player.name,x:player.x,all:{...own,place:own.overall},car:own}
}
export const forgetScores=(db,token)=>roads.map(road=>
  db.prepare(`DELETE FROM ${tableOf(road)} WHERE player IN (SELECT id FROM players WHERE token=?1)`).bind(token))
