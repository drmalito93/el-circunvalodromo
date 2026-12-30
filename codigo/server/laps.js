// The fastest lap of each driver with each car on the closed circuits.
import {limits} from './limits.js'
import {lapLimits} from './lapLimits.js'
import {Refusal,hash} from './common.js'

export const tables=[
  `CREATE TABLE IF NOT EXISTS laps(
    circuit TEXT NOT NULL, car TEXT NOT NULL, player INTEGER NOT NULL, ms INTEGER NOT NULL, at INTEGER NOT NULL,
    log TEXT NOT NULL, PRIMARY KEY(circuit,car,player))`,
  'CREATE INDEX IF NOT EXISTS quickest ON laps(circuit,ms,player,car,at)'
]
const shown=300,longest=1800000
// The game notes a step every 24 ticks of 120, see src/racing/lapLog.js.
const step=.2,tick=1000/120
// The same measures as for the stages, see server/check.js. Laps are short and
// flowing, and the quickest rivals stay under the ceiling all the way round.
const topSpeed=65,back=-40,launch=14,inside=.7,slack=.02
// The first lap starts on the grid, up to seventy metres behind the line.
const grid=-71

// Returns the reason a lap is refused, or nothing when it is believable.
export function refuseLap(log,ms,circuit){
  if(!Number.isInteger(ms)||ms<circuit.fastest||ms>longest)return 'time'
  const steps=Math.ceil(ms/1000/step)
  if(typeof log!=='string'||log.length>4*(steps+3))return 'line'
  let raw
  try{raw=atob(log)}catch{return 'line'}
  const n=raw.length/3,data=new DataView(Uint8Array.from(raw,c=>c.charCodeAt(0)).buffer)
  // The last step falls on the line, wherever the beat was.
  const last=ms-(n-2)*step*1000
  if(!Number.isInteger(n)||n<3||last<-2*tick||last>step*1000+2*tick)return 'clock'
  const ceiling=circuit.ceiling.split(' '),speeds=[]
  let cm=data.getInt16(0),over=0
  if(cm<grid*100||cm>200)return 'start'
  for(let i=1;i<n;i++){
    const metres=data.getInt16(i*3)/100,span=i<n-1?step:Math.max(0,last)/1000+2*tick/1000
    if(Math.abs(data.getInt8(i*3+2))/10>circuit.width/2+12&&Math.abs(data.getInt8(i*3+2))<127)return 'line'
    if(metres>topSpeed*span+.6||metres<back*span-.6)return 'speed'
    cm+=metres*100
    if(i===n-1)break
    const speed=metres/step,limit=ceiling[Math.min(ceiling.length-1,Math.max(0,Math.floor((cm/100<0?cm/100+circuit.length:cm/100)/25)))]
    speeds.push(speed)
    // Half a second apart, so one bump doesn't count as a launch.
    const before=speeds[speeds.length-6]
    if(before!==undefined&&speed*inside-before>launch*step*5+4)return 'speed'
    over+=Math.max(0,speed*3.6/limit-1)*Math.max(0,metres)
    if(over>circuit.length*slack)return 'bends'
  }
  if(cm/100<circuit.length-.6||cm/100>circuit.length+2)return 'finish'
}

const visible='player NOT IN (SELECT id FROM players WHERE hidden=1)'
async function place(db,circuit,car,player){
  const mine=await db.prepare(`SELECT car,ms,at FROM laps WHERE circuit=?1${car?' AND car=?3':''} AND player=?2 ORDER BY ms LIMIT 1`)
    .bind(circuit,player,...car?[car]:[]).first()
  if(!mine)return null
  const ahead=await db.prepare(`SELECT COUNT(*) AS n,COALESCE(SUM(car=?4),0) AS same FROM laps WHERE circuit=?1 AND ${visible}
    AND (ms<?2 OR ms=?2 AND at<?3)`).bind(circuit,mine.ms,mine.at,mine.car).first()
  return {place:(car?ahead.same:ahead.n)+1,overall:ahead.n+1,...mine}
}
const asked=url=>{
  const circuit=url.searchParams.get('circuit'),car=url.searchParams.get('car')||''
  if(!Object.hasOwn(lapLimits,circuit)||car&&!limits.cars.includes(car))throw new Refusal(400,'circuit')
  return {circuit,car}
}
export async function lapBoard(db,url){
  const {circuit,car}=asked(url)
  // MIN() makes SQLite take the other columns from that same lap.
  if(url.searchParams.get('by')==='car')return (await db.prepare(`SELECT p.id,p.name,p.x,t.car,MIN(t.ms) AS ms,t.at FROM laps t
    JOIN players p ON p.id=t.player WHERE t.circuit=?1 AND p.hidden=0 GROUP BY t.car ORDER BY ms,t.at`).bind(circuit).all()).results
  return (await db.prepare(`SELECT p.id,p.name,p.x,t.car,t.ms,t.at FROM laps t JOIN players p ON p.id=t.player
    WHERE t.circuit=?1${car?' AND t.car=?2':''} AND p.hidden=0 ORDER BY t.ms,t.at LIMIT ${shown}`)
    .bind(...car?[circuit,car]:[circuit]).all()).results
}
export async function lapPlace(db,url){
  const player=Number(url.searchParams.get('player')),{circuit,car}=asked(url)
  if(!Number.isInteger(player))throw new Refusal(400,'player')
  return await place(db,circuit,car,player)||{}
}
// `enter` signs the driver up and counts the runs sent, see worker.js.
export async function submitLap(db,data,now,enter){
  await hash(data.token)
  if(!Object.hasOwn(lapLimits,data.circuit)||!limits.cars.includes(data.car))throw new Refusal(400,'circuit')
  const reason=refuseLap(data.log,data.ms,lapLimits[data.circuit])
  if(reason)throw new Refusal(422,reason)
  const player=await enter()
  await db.prepare(`INSERT INTO laps(circuit,car,player,ms,at,log) VALUES(?1,?2,?3,?4,?5,?6)
    ON CONFLICT(circuit,car,player) DO UPDATE SET ms=excluded.ms,at=excluded.at,log=excluded.log
    WHERE excluded.ms<laps.ms`).bind(data.circuit,data.car,player.id,data.ms,now,data.log).run()
  const own=await place(db,data.circuit,data.car,player.id)
  return {id:player.id,name:player.name,x:player.x,all:{...own,place:own.overall},car:own}
}
export const forgetLaps=(db,token)=>
  db.prepare('DELETE FROM laps WHERE player IN (SELECT id FROM players WHERE token=?1)').bind(token)
