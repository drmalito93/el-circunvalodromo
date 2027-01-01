import {test} from 'node:test'
import assert from 'node:assert/strict'
import {database} from './database.js'
import worker from '../server/worker.js'
import {lock,crowd,live,history,pulse} from '../server/stats.js'
import {limits} from '../server/limits.js'
import {lapLimits} from '../server/lapLimits.js'
import {Meter,beat} from '../src/meter.js'
import {names} from '../scripts/names.mjs'
import {own} from '../src/variant.js'
import {cars} from '../src/cars/index.js'

const site='https://juego.example',noon=Date.UTC(2027,0,5,17)
function visitor(env,clock,more={}){
  const data=new Map(),answers=[]
  const meter=new Meter({get:key=>JSON.parse(data.get(key)??'{}'),store:(key,value)=>data.set(key,JSON.stringify(value)),now:()=>clock.at,
    send:async sent=>{await pulse(env.DB,sent,clock.at,'CO');answers.push(sent);return 200},...more})
  return {meter,answers}
}
async function ready(){
  const env={DB:database()}
  // The tables come with the first request.
  const first=await worker.fetch(new Request(site+'/api/pulse',{method:'POST',body:JSON.stringify({id:'0'.repeat(32)})}),env)
  assert.equal(first.status,200)
  env.DB.db.exec('DELETE FROM stays')
  return env
}
const totals=async(env,clock,days=7)=>history(env.DB,new URL(site+'/?days='+days),clock.at)

test('a stay grows with each beat and counts who is here and who is driving',async()=>{
  const env=await ready(),clock={at:noon},a=visitor(env,clock),b=visitor(env,clock,{phone:true})
  await a.meter.pulse();await b.meter.pulse(true)
  let now=await live(env.DB,clock.at)
  assert.deepEqual([now.online,now.driving,now.phones],[2,1,1])
  clock.at+=beat
  await a.meter.pulse(true);await b.meter.pulse(false,true)
  now=await live(env.DB,clock.at)
  assert.deepEqual([now.online,now.driving,now.phones],[1,1,0])
  clock.at+=4*beat
  assert.equal((await live(env.DB,clock.at)).online,0,'a browser that went silent is not here')
  const today=(await totals(env,clock)).days.at(-1)
  assert.deepEqual([today.visits,today.people,today.fresh,today.phones,today.peak,today.ms],[2,2,2,1,2,2*beat])
})
test('coming back soon is the same visit, later another, and tomorrow another person of the day',async()=>{
  const env=await ready(),clock={at:noon},{meter}=visitor(env,clock)
  await meter.pulse()
  clock.at+=10*beat;await meter.pulse()
  clock.at+=60*beat;await meter.pulse()
  clock.at+=86400000;await meter.pulse()
  const [before,today]=(await totals(env,clock)).days.slice(-2)
  assert.deepEqual([before.visits,before.people,before.fresh],[2,1,1])
  assert.deepEqual([today.visits,today.people,today.fresh],[1,1,0])
  assert.equal(before.peak,1)
})
test('the day changes at midnight in Bogotá',async()=>{
  const env=await ready(),clock={at:Date.UTC(2027,0,6,4,59)}
  await visitor(env,clock).meter.pulse()
  clock.at+=2*60000
  await visitor(env,clock).meter.pulse()
  assert.deepEqual((await totals(env,clock,2)).days.map(d=>d.people),[1,1])
})
test('drives wait for the next beat and survive a lost one',{skip:!own},async()=>{
  const env=await ready(),clock={at:noon},{meter}=visitor(env,clock),send=meter.send
  const car=cars[0]
  await meter.pulse()
  meter.drive('trial','circunvalar',car);meter.drive('free','avenue',car)
  meter.send=async()=>{throw new Error('network')}
  clock.at+=beat;await meter.pulse()
  meter.send=send
  clock.at+=beat;await meter.pulse();clock.at+=beat;await meter.pulse()
  const {modes,stages}=await totals(env,clock)
  assert.deepEqual(modes.map(m=>[m.id,m.n]).sort(),[['free',1],['trial',1]])
  assert.deepEqual(stages.map(s=>({...s})),[{id:'circunvalar',n:1}])
  await pulse(env.DB,{id:'1'.repeat(32),starts:[['trial','<b>','x'],['x','circunvalar',limits.cars[0]],7]},clock.at,'CO')
  assert.equal((await totals(env,clock)).modes.reduce((a,m)=>a+m.n,0),2)
})
test('a copy without the service stops asking',async()=>{
  let asked=0
  const meter=new Meter({get:()=>({}),store(){},send:async()=>{asked++;return 404}})
  await meter.pulse();await meter.pulse()
  assert.equal(asked,1)
})
test('the busiest moment of each slot carries over whoever stayed',()=>{
  const stays=[{start:0,seen:25},{start:5,seen:8},{start:8,seen:9},{start:30,seen:30}]
  assert.deepEqual(crowd(stays,0,40,10),[3,1,1,1])
  assert.deepEqual(crowd(stays,10,40,10),[1,1,1])
})
test('only the key opens the totals, and another site cannot add to them',async()=>{
  const env=await ready()
  for(const headers of [{},{authorization:'Bearer '+'0'.repeat(32)},{authorization:'Bearer x'}])
    for(const path of ['stats','online'])assert.equal((await worker.fetch(new Request(site+'/api/'+path,{headers}),env)).status,403)
  assert.match(lock,/^[0-9a-f]{64}$/)
  const other=await worker.fetch(new Request(site+'/api/pulse',{method:'POST',headers:{origin:'https://otro.example'},body:'{}'}),env)
  assert.equal(other.status,403)
})
test('the page knows every stage and car by name',{skip:!own},async()=>{
  const known=await names()
  for(const key of Object.keys(limits.stages))assert.ok(known.stages[key.replace(/-r\d+$/,'')],key)
  for(const key of Object.keys(lapLimits))assert.ok(known.stages[key],key)
  for(const key of limits.cars)assert.ok(known.cars[key],key)
})
