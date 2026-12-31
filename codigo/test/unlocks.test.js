import {test} from 'node:test'
import assert from 'node:assert/strict'
import {own} from '../src/variant.js'
import {stages,unlockStages,choachiStages,choachiZone} from '../src/stages.js'
import {cars,firstCar,inLivery} from '../src/cars/index.js'
import {Unlocks,Padlocks,RaceLock,Feats,fast,penix} from '../src/unlocks.js'
import {Surprise} from '../src/surprise.js'
import {garageScreen,prizeScreen} from '../src/menus.js'
import {phrases} from '../src/spanish.js'
import {recordKey,timesKey} from '../src/timing.js'
import {sloganOf,sloganBanner} from '../src/slogans.js'
import {Board} from '../src/board.js'

function driver(online=true){
  const data=new Map(),get=key=>JSON.parse(data.get(key)??'{}'),store=(key,value)=>data.set(key,JSON.stringify(value))
  const answers=[],fetcher=async()=>{
    const [status,body]=answers.shift()
    return new Response(JSON.stringify(body),{status,headers:{'content-type':'application/json'}})
  }
  const board=new Board({get,store,cars,stages,fetcher,online})
  return {get,store,board,answers,unlocks:new Unlocks({get,store,cars,stages:unlockStages,board})}
}
const run=(car,stage)=>({key:timesKey(car).slice(6)+'/'+recordKey(stage),ms:200000,car,stage,line:'x'})

test('the fast cars wait for a time on every stage of the leaderboard',{skip:!own},async()=>{
  const {unlocks,board,store,answers}=driver()
  store('pilot',{token:'t',name:'Ana',id:1})
  const quick=cars.filter(car=>unlocks.locked(car)).map(car=>car.id)
  assert.ok(!quick.includes('chevrolet-npr-camabaja'),'the tow truck has no padlock')
  for(const id of ['renault-12-gordini','chevrolet-monza','mazda-mx5','bmw-2002','mazda-323f','dodge-dart-special-edition'])assert.ok(quick.includes(id),id)
  assert.ok(quick.every(id=>fast.includes(id)))
  assert.ok(!unlocks.locked(firstCar))
  // Their everyday siblings stay open.
  for(const id of ['dodge-dart','mazda-323-hatchback'])assert.ok(cars.some(car=>car.id===id)&&!quick.includes(id),id)
  // Finishing isn't enough, and a refused run doesn't count.
  store(timesKey(firstCar),Object.fromEntries(stages.map(stage=>[recordKey(stage),{time:200,splits:[1,2]}])))
  assert.ok(!unlocks.open)
  answers.push([422,{error:'line'}])
  await assert.rejects(board.send(run(firstCar,stages[0])))
  assert.ok(!unlocks.registered(stages[0]))
  // One stage missing keeps them shut.
  assert.equal(unlockStages.length,7,'new stages don’t move the goal')
  for(const [i,stage] of unlockStages.entries()){
    assert.ok(!unlocks.open)
    answers.push([200,{id:1,name:'Ana',x:''}])
    await board.send(run(cars.filter(car=>!fast.includes(car.id))[i%2],stage))
  }
  assert.ok(unlocks.open)
  answers.push([200,{gone:true}])
  await board.forget()
  assert.ok(!unlocks.registered(stages[0]))
  assert.ok(cars.every(car=>!unlocks.locked(car)))
})
test('the Captiva hides the tow truck until a full rally wins it',{skip:!own},()=>{
  const {store,get,unlocks}=driver(),surprise=new Surprise({get,store,cars}),of=id=>cars.find(car=>car.id===id)
  const captiva=of('chevrolet-captiva-sport'),truck=of('chevrolet-npr-camabaja')
  // The garage gives no hint: no padlock on the one, no trace of the other.
  assert.ok(!unlocks.locked(captiva))
  assert.ok(surprise.shown(cars).includes(captiva)&&!surprise.shown(cars).includes(truck))
  const red=inLivery(captiva,captiva.liveries.at(-1).id),raced=surprise.raced(red)
  assert.equal(raced.id,truck.id)
  assert.equal(timesKey(raced),timesKey(truck))
  assert.equal(raced.livery.cargo.colour,red.livery.colour)
  assert.equal(raced,surprise.raced(red),'one model per paint')
  assert.equal(surprise.raced(raced),raced)
  assert.equal(surprise.raced(firstCar),firstCar)
  // Having opened the fast cars doesn't win it, and winning keeps those open.
  store('unlocked',{fast:true})
  assert.ok(!surprise.won)
  assert.ok(surprise.win()&&!surprise.win())
  assert.deepEqual(get('unlocked'),{fast:true,captiva:true})
  assert.equal(surprise.raced(red),red)
  assert.equal(surprise.shown(cars),cars)
})
test('a copy without a leaderboard counts the times saved in it',{skip:!own},()=>{
  const {unlocks,store}=driver(false)
  assert.ok(!unlocks.open)
  store(timesKey(firstCar),Object.fromEntries(stages.map(stage=>[recordKey(stage),{time:200,splits:[1,2]}])))
  assert.ok(unlocks.open)
})
test('every stage on the road to Choachí wins the red Sentra, and nothing else',{skip:!own},async()=>{
  const {get,store,board,answers,unlocks}=driver(),coupe=cars.find(car=>car.id===penix[0]),saloon=cars.find(car=>car.id==='nissan-sentra')
  const choachi=new Unlocks({get,store,cars,stages:choachiStages,board,mark:'penix',ids:penix,zone:choachiZone}),padlocks=new Padlocks(unlocks,choachi)
  store('pilot',{token:'t',name:'Ana',id:1})
  // The fast cars being open doesn't give it away.
  store('unlocked',{fast:true})
  assert.deepEqual(cars.filter(car=>padlocks.locked(car)),[coupe])
  assert.ok(!padlocks.locked(saloon)&&!fast.includes(coupe.id))
  const page=garageScreen(coupe,cars,0,padlocks)
  assert.equal(choachiStages.length,6)
  for(const stage of choachiStages)assert.ok(page.includes(`<span>${stage.name}</span>`),stage.id)
  assert.ok(page.includes(`data-act="trial:${choachiZone}"`))
  assert.ok(!garageScreen(saloon,cars,0,padlocks).includes('lockNote'))
  for(const stage of choachiStages){
    assert.ok(!choachi.open)
    answers.push([200,{id:1,name:'Ana',x:''}])
    await board.send(run(firstCar,stage))
  }
  assert.ok(choachi.open&&!padlocks.locked(coupe))
  assert.deepEqual(get('unlocked'),{fast:true,penix:true})
  for(const won of ['rally','choachi'])for(const [,words] of prizeScreen(coupe,won).matchAll(/<p>([^<]+)</g))assert.ok(phrases[words],words)
})
test('a race won on Medium or harder opens the March, and it stays open',{skip:!own},()=>{
  const {get,store,unlocks}=driver(),march=cars.find(car=>car.id==='nissan-march')
  const race=new RaceLock({get,store,cars}),padlocks=new Padlocks(unlocks,race)
  store('unlocked',{fast:true})
  assert.deepEqual(cars.filter(car=>padlocks.locked(car)),[march])
  const page=garageScreen(march,cars,0,padlocks)
  assert.match(page,/win a race in Circuitos de Carreras/)
  assert.match(page,/class="gold" data-act="cup"/)
  assert.ok(!race.win(1,'easy')&&!race.win(2,'expert')&&race.locked(march))
  assert.ok(race.win(1,'medium'))
  assert.ok(!race.win(1,'medium'),'told once')
  assert.ok(!padlocks.locked(march)&&!garageScreen(march,cars,0,padlocks).includes('lockNote'))
  assert.deepEqual(get('unlocked'),{fast:true,march:true})
  for(const text of [page.slice(page.indexOf('lockNote')),prizeScreen(march,'circuit')])for(const [,words] of text.matchAll(/<p>([^<]+)</g))assert.ok(phrases[words],words)
})
test('cars opened when four stages were enough stay open',{skip:!own},()=>{
  const {unlocks,store}=driver()
  store('unlocked',{fast:true})
  assert.ok(cars.every(car=>!unlocks.locked(car)))
})
test('the Carens opens with more than 20,000 points in NO VECI, and stays open',{skip:!own},()=>{
  const {unlocks,store,get}=driver(),carens=cars.find(car=>car.id==='kia-carens'),scores=new Feats({get,store,cars}),padlocks=new Padlocks(unlocks,scores)
  assert.ok(padlocks.locked(carens))
  assert.equal(sloganOf(carens),'La mamavan de Yarix')
  const page=garageScreen(carens,cars,0,padlocks)
  assert.match(page,/more than 20,000 points/)
  assert.match(page,/data-act="roam:hesi"/)
  store('unlocked',{fast:true})
  store('hesi',{points:20000,car:'x'})
  assert.ok(padlocks.locked(carens)&&!scores.won().length,'exactly 20,000 is not enough')
  // Either road counts.
  store('hesi.choachi',{points:20005,car:'x'})
  assert.deepEqual(scores.won(),[carens])
  assert.deepEqual(scores.won(),[],'told once')
  store('hesi.choachi',{})
  assert.ok(!padlocks.locked(carens))
  assert.deepEqual(get('unlocked'),{fast:true,'kia-carens':true})
})
test('cars are listed by name, whatever order they were added in',{skip:!own},()=>{
  const names=cars.map(car=>car.name)
  assert.deepEqual(names,[...names].sort(new Intl.Collator('es',{numeric:true}).compare))
  assert.equal(firstCar.id,'renault-4-lider')
})
test('each car says its own line, in every version of it',{skip:!own},()=>{
  const says=id=>sloganOf({id})
  assert.equal(says('renault-4-lider'),'El amigo fiel')
  assert.equal(says('renault-4-master'),'El amigo fiel')
  assert.equal(says('renault-12-gordini'),'¿Seguro que está stock?')
  assert.equal(says('renault-18'),'Lo tengo como una uvita')
  assert.equal(says('chevrolet-swift-twincam'),'EL MATAGOMELOS')
  assert.equal(says('fiat-750z'),'TOPOLINO, un recuerdo Yugoslavo')
  assert.equal(says('volkswagen-escarabajo'),'El Vocho mexicano')
  assert.equal(says('international-4300-gasimba'),'Gasimba')
  assert.equal(says('nissan-sentra'),'Sentra, sentra el agua, sentra el ruido')
  assert.equal(says('nissan-sentra-coupe'),'El carro de Peñix')
  // A car without a line shows nothing. The banner keeps out of the dictionary.
  assert.equal(sloganBanner({id:'another-car'}),'')
  assert.match(sloganBanner({id:'chevrolet-aveo'}),/lang="es"[^>]*>Chancletéelo</)
})
