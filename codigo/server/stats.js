// How much the game is used. Each stay is an anonymous line that begins when
// somebody opens the game and grows while they have it in view. It keeps the
// country, never the address. Only whoever has the key can read the totals.
import {limits} from './limits.js'
import {lapLimits} from './lapLimits.js'
import {Refusal,hash} from './common.js'
import {roads} from '../src/roads.js'

// SHA-256 of the key. To change it, put here the one of 32 new hexadecimal digits.
export const lock='98b498bd2aa3dc0263db04cb01d0c0a75c926e37f041ed4c022d75262c09e700'
export const tables=[
  `CREATE TABLE IF NOT EXISTS stays(
    id TEXT PRIMARY KEY, start INTEGER NOT NULL, seen INTEGER NOT NULL, visit INTEGER NOT NULL, first INTEGER NOT NULL,
    fresh INTEGER NOT NULL, phone INTEGER NOT NULL, driving INTEGER NOT NULL, gone INTEGER NOT NULL,
    country TEXT NOT NULL, source TEXT NOT NULL)`,
  'CREATE INDEX IF NOT EXISTS arrivals ON stays(start)',
  `CREATE TABLE IF NOT EXISTS drives(
    day INTEGER NOT NULL, mode TEXT NOT NULL, stage TEXT NOT NULL, car TEXT NOT NULL, n INTEGER NOT NULL,
    PRIMARY KEY(day,mode,stage,car))`
]
export const modes=['trial','rally','hesi','free','cup','duel','split']
const places=new Set([...Object.keys(limits.stages).map(key=>key.replace(/-r\d+$/,'')),...Object.keys(lapLimits),...roads])
// A beat comes each minute. One may get lost on the way.
const online=150000,longest=7*3600000,day=86400000,zone=5*3600000,slot=900000
export const mostDays=90
// Bogotá keeps the same hour all year.
const dayOf=at=>Math.floor((at-zone)/day)
const dayAt=column=>`((${column}-${zone})/${day})`

export async function pulse(db,data,now,country){
  const id=await hash(data.id)
  const from=typeof data.from==='string'&&/^[\w.-]{1,60}$/.test(data.from)?data.from.toLowerCase().replace(/^www\./,''):''
  const starts=Array.isArray(data.starts)?data.starts.slice(0,20):[]
  const drives=starts.filter(one=>Array.isArray(one)&&modes.includes(one[0])&&places.has(one[1])&&limits.cars.includes(one[2]))
  const bit=value=>value?1:0
  await db.batch([
    db.prepare(`INSERT INTO stays(id,start,seen,visit,first,fresh,phone,driving,gone,country,source)
      VALUES(?1,?2,?2,?3,?4,?5,?6,?7,?8,?9,?10)
      ON CONFLICT(id) DO UPDATE SET seen=excluded.seen,driving=excluded.driving,gone=excluded.gone
      WHERE excluded.seen<stays.start+${longest}`)
      .bind(id,now,bit(data.visit),bit(data.first),bit(data.fresh),bit(data.phone),bit(data.driving),bit(data.gone),
        /^[A-Z]{2}$/.test(country)?country:'',from),
    ...drives.map(([mode,stage,car])=>db.prepare(`INSERT INTO drives(day,mode,stage,car,n) VALUES(?1,?2,?3,?4,1)
      ON CONFLICT(day,mode,stage,car) DO UPDATE SET n=n+1`).bind(dayOf(now),mode,stage,car))])
  return {}
}

export async function open(request){
  const key=request.headers.get('authorization')?.replace(/^Bearer /,'')
  if(!key||await hash(key).catch(()=>'')!==lock)throw new Refusal(403,'key')
}

// The most people at once in each slot of time, from when each stay began and
// was last seen.
export function crowd(stays,from,to,size){
  const events=stays.flatMap(({start,seen})=>[[start,1],[seen,-1]]).sort((a,b)=>a[0]-b[0]||b[1]-a[1])
  const most=[]
  let here=0,i=0
  for(let at=from;at<to;at+=size){
    while(i<events.length&&events[i][0]<at)here+=events[i++][1]
    let peak=here
    for(;i<events.length&&events[i][0]<at+size;i++)peak=Math.max(peak,here+=events[i][1])
    most.push(peak)
  }
  return most
}
// The last day. The page asks for it each minute while it is open.
export async function live(db,now){
  const to=Math.ceil(now/slot)*slot,from=to-day
  const {results}=await db.prepare('SELECT start,seen,driving,gone,phone FROM stays WHERE start>?1').bind(from-longest).all()
  const here=results.filter(one=>!one.gone&&one.seen>now-online)
  return {now,online:here.length,driving:here.filter(one=>one.driving).length,phones:here.filter(one=>one.phone).length,
    from,slot,crowd:crowd(results.filter(one=>one.seen>=from),from,to,slot)}
}
export async function history(db,url,now){
  const days=Math.min(mostDays,Math.max(1,Math.floor(Number(url.searchParams.get('days')))||30))
  const today=dayOf(now),first=today-days+1,from=first*day+zone
  const all=(sql,...args)=>db.prepare(sql).bind(...args).all().then(answer=>answer.results)
  const [byDay,peaks,countries,sources,modesOf,stages,cars,since]=await Promise.all([
    all(`SELECT ${dayAt('start')} AS day,SUM(visit) AS visits,SUM(first) AS people,SUM(fresh) AS fresh,SUM(phone*visit) AS phones,
      SUM(seen-start) AS ms FROM stays WHERE start>=?1 GROUP BY 1 ORDER BY 1`,from),
    // At one same instant somebody arrives before another one leaves.
    all(`SELECT ${dayAt('t')} AS day,MAX(n) AS peak FROM (SELECT t,SUM(d) OVER (ORDER BY t,d DESC ROWS UNBOUNDED PRECEDING) AS n
      FROM (SELECT start AS t,1 AS d FROM stays WHERE start>=?1 UNION ALL SELECT seen,-1 FROM stays WHERE start>=?1)) GROUP BY 1`,from),
    all('SELECT country AS id,SUM(visit) AS n FROM stays WHERE start>=?1 GROUP BY 1 HAVING n>0 ORDER BY 2 DESC LIMIT 12',from),
    all('SELECT source AS id,SUM(visit) AS n FROM stays WHERE start>=?1 GROUP BY 1 HAVING n>0 ORDER BY 2 DESC LIMIT 12',from),
    all('SELECT mode AS id,SUM(n) AS n FROM drives WHERE day>=?1 GROUP BY 1 ORDER BY 2 DESC',first),
    all("SELECT stage AS id,SUM(n) AS n FROM drives WHERE day>=?1 AND mode NOT IN ('hesi','free') GROUP BY 1 ORDER BY 2 DESC LIMIT 12",first),
    all('SELECT car AS id,SUM(n) AS n FROM drives WHERE day>=?1 GROUP BY 1 ORDER BY 2 DESC LIMIT 12',first),
    db.prepare('SELECT MIN(start) AS at FROM stays').first()])
  return {days:Array.from({length:days},(_,i)=>{
    const day=first+i
    return {day,visits:0,people:0,fresh:0,phones:0,ms:0,peak:0,...byDay.find(one=>one.day===day),...peaks.find(one=>one.day===day)}
  }),since:since?.at??null,countries,sources,modes:modesOf,stages,cars}
}
