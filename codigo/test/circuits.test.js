import {test} from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {own} from '../src/variant.js'
import {cars} from '../src/cars/index.js'
import {circuits,raceOf,gridPlace} from '../src/circunvalar/circuits.js'
import {Cup,grid,levels,lapChoices,lineUp,matched,readPick,rivalries,turnPick,bestLap} from '../src/racing/cup.js'
import {RaceField,placeCar} from '../src/racing/field.js'
import {hours,weathers,skyOf} from '../src/racing/skies.js'
import {paceOf} from '../src/racing/pace.js'
import {carPace} from '../src/racing/carPace.js'
import {racingLine,along} from '../src/racing/line.js'
import {cupScreen,cupPause,cupEnd} from '../src/racing/cupMenu.js'
import {localModes} from '../src/menus.js'
import {eventPhoto} from '../src/itinerary.js'
import {chooseWeather,localWeather} from '../src/climate.js'
import {phrases} from '../src/spanish.js'
import {Vehicle} from '../src/physics.js'
import {RallyTape} from '../src/replay.js'
import {neutralInput} from '../src/physics.js'
import {build} from './stageWorld.js'
import {moveField} from '../src/offroad.js'
import {drawMinimap,outline,plan,reach,runners,spot} from '../src/racing/minimap.js'

// Run with VITE_STAGE=circunvalar.
const skip=!own,car=id=>cars.find(c=>c.id===id)
test('the four circuits close on themselves and leave room to pass',{skip},()=>{
  assert.equal(circuits.length,4)
  for(const c of circuits){
    const a=c.sample(0),b=c.sample(c.length)
    assert.ok(Math.hypot(a.x-b.x,a.z-b.z)<.05&&Math.abs(a.y-b.y)<.05,c.id)
    assert.ok(Math.abs(Math.sin((a.heading-b.heading)/2))<.01,c.id+' turns at the line')
    for(let s=0;s<c.length;s+=5){
      const p=c.sample(s)
      assert.ok(p.left+p.right>4.4,c.id+' is narrow at '+s)
    }
    assert.ok(existsSync(new URL('../public'+eventPhoto(c).replace(/^\.?/,''),import.meta.url)),eventPhoto(c))
  }
})
test('a race repeats the lap, with six places on the road behind the line',{skip},()=>{
  for(const c of circuits){
    const t=raceOf(c,3),p=t.sample(120),q=t.sample(120+2*c.length)
    assert.equal(t.length,3*c.length)
    assert.ok(Math.hypot(p.x-q.x,p.z-q.z)<1e-6)
    assert.equal(t.splits.length,2)
    const places=Array.from({length:grid},(_,i)=>gridPlace(t,i))
    places.forEach(({s,offset},i)=>{
      const road=t.sample(s)
      assert.ok(s<0&&offset>-road.left+.8&&offset<road.right-.8,c.id+' place '+i)
      if(i)assert.ok(places[i-1].s-s>5)
    })
  }
})
test('the racing line stays on the road',{skip},()=>{
  for(const c of circuits){
    const line=racingLine(c,.85)
    for(let s=0;s<c.length;s+=4){
      const p=c.sample(s),d=along(line,line.offset,s)
      assert.ok(d>-p.left+.3&&d<p.right-.3,c.id+' leaves at '+s)
    }
  }
})
test('laps go from 1 to 10 and start at 2',{skip},()=>{
  assert.deepEqual(lapChoices,[1,2,3,4,5,6,7,8,9,10])
  const pick=readPick({})
  assert.equal(pick.laps,2)
  assert.equal(turnPick({...pick,laps:10},'laps',1).laps,1)
  assert.equal(readPick({laps:44,circuit:'nowhere'}).laps,2)
})
test('every hour has its three skies, all named in Spanish',{skip},()=>{
  const names=new Set()
  for(const hour of hours)for(const weather of weathers){
    const sky=skyOf(hour,weather)
    names.add(sky.name)
    assert.ok(phrases[sky.name],sky.name)
    assert.equal(sky.rain>0,weather==='rain')
    assert.equal(!!sky.night,hour==='night')
    chooseWeather(sky,circuits[0])
    assert.equal(localWeather(circuits[0]),sky)
  }
  chooseWeather()
  assert.equal(names.size,12)
})
test('even rivals are the closest in pace, and the same car comes in other paints',{skip},()=>{
  for(const c of cars)assert.ok(carPace[c.id],c.id+' has no measured pace')
  for(const c of cars){
    const five=matched(c,cars),worst=Math.max(...five.map(o=>Math.abs(Math.log(paceOf(o).lap/paceOf(c).lap))))
    assert.equal(new Set(five.map(o=>o.id)).size,5)
    for(const o of cars)if(o!==c&&!five.includes(o))assert.ok(Math.abs(Math.log(paceOf(o).lap/paceOf(c).lap))>=worst-1e-9)
  }
  const mine=car('renault-4-lider'),same=lineUp(mine,cars,'same',()=>.3)
  assert.equal(same.length,5)
  assert.ok(same.every(o=>o.id===mine.id&&o.livery.id!==mine.livery.id))
})
test('the mode is on the menu and all its words are in Spanish',{skip},()=>{
  const entry=localModes.find(m=>m[0]==='cup')
  assert.equal(entry[1],'Circuitos de Carreras')
  assert.ok(phrases[entry[3]])
  const mine=car('renault-4-lider')
  for(const pick of [readPick({}),...rivalries.flatMap(rivals=>hours.map((hour,i)=>({...readPick({}),rivals,hour,weather:weathers[i%3],level:Object.keys(levels)[i]})))]){
    const html=cupScreen({pick,car:mine,fleet:cars,best:null})+cupPause({circuit:circuits[0]},null,true,true)
    const text=html.replace(/<(\w+)[^>]*lang="und"[^>]*>[^<]*<\/\1>/g,'').replace(/<[^>]+>/g,'\n').split('\n').map(s=>s.trim()).filter(Boolean)
    for(const word of text)assert.ok(phrases[word]||/^Circuito/.test(word),word)
  }
})
for(const [weather,ids] of [['clear',['renault-4-lider','kia-picanto-taxi']],['rain',['chevrolet-corsa','renault-logan']]])
  test('rivals finish two laps in the '+weather+' without help',{skip},()=>{
    const c=circuits[0],world=build(c,false),t=raceOf(c,2)
    const entries=[...ids,...ids,ids[0]].map(id=>({car:car(id),livery:car(id).livery}))
    const f=new RaceField(t,entries,{climate:skyOf('morning',weather),course:world.course,seed:3})
    let n=0
    while(!f.settled&&n++<120*600)f.advance(null)
    const rows=f.standings()
    assert.ok(rows.every(r=>r.done>100&&r.done<400),rows.map(r=>r.done).join())
    assert.ok(rows.every((r,i)=>!i||r.done>=rows[i-1].done))
    assert.ok(rows.every(r=>(r.driver.saved??0)<=1))
    assert.equal(rows[0].driver.laps.length>=2,true)
    assert.ok(rows.at(-1).done-rows[0].done<40)
  })
test('a race is the same in the replay, and recovering puts the car on the road',{skip},()=>{
  const cup=new Cup({...readPick({}),laps:1},car('renault-4-lider'),cars),world=build(cup.circuit,false),sky=skyOf('morning','clear')
  const v=new Vehicle(cup.track,cup.car.dynamics,sky,world.course,cup.car.livery)
  cup.board(v,sky,world.course)
  assert.ok(v.s<0)
  assert.equal(cup.status(v).place,6)
  const tape=new RallyTape(60),input={...neutralInput(),gas:.6,analog:true}
  for(let i=0;i<120*12;i++)tape.advance(v,input,{transmission:'automatic'})
  const then=v.traffic.drivers.map(d=>[d.v.s,d.v.offset])
  const copy=v.traffic.fork()
  for(let i=0;i<120*4;i++){v.traffic.advance(null);copy.advance(null)}
  assert.deepEqual(copy.drivers.map(d=>d.v.s),v.traffic.drivers.map(d=>d.v.s))
  assert.ok(v.traffic.drivers.every((d,i)=>d.v.s>then[i][0]))
  v.traffic.putBack(v)
  assert.equal(v.offset,0);assert.equal(v.u,0)
  assert.ok(v.traffic.drivers.every(d=>Math.abs(v.traffic.between(v.s,d.v.s))>=8))
  assert.match(cupEnd(cup,v,v.traffic.standings(v),false),/class="mine"/)
})
test('the best lap is the shortest one',{skip},()=>{assert.equal(bestLap([100,190,300]),90);assert.equal(bestLap([]),null)})
test('each level of difficulty is quicker than the one before',{skip},()=>{
  assert.deepEqual(Object.keys(levels),['easy','medium','hard','expert'])
  assert.equal(readPick({}).level,'medium')
  assert.equal(turnPick({...readPick({}),level:'expert'},'level',1).level,'easy')
  assert.equal(circuits.at(-1).name,'Bogotastraße Ostschleife')
  const c=circuits[0],world=build(c,false),climate=skyOf('morning','clear')
  const pace=Object.values(levels).map(level=>{
    const f=new RaceField(raceOf(c,1),['chevrolet-corsa','renault-4-lider','kia-picanto-taxi'].map(id=>({car:car(id),livery:car(id).livery})),{climate,course:world.course,seed:5,...level})
    for(let n=0;!f.settled&&n<120*400;n++)f.advance(null)
    assert.ok(f.settled)
    return f.drivers.reduce((sum,d)=>sum+d.done,0)/3
  })
  assert.ok(pace[0]>pace[1]*1.06&&pace[1]>pace[2]*1.015&&pace[2]>pace[3]*1.005,pace.map(t=>t.toFixed(1)).join())
})

test('cutting a hairpin tight never sends the driver back along the lap',{skip},()=>{
  let tried=0
  // A car on the straight way from one arm to the other, inside the bend.
  for(const c of circuits){
    const track=raceOf(c,2)
    for(const n of c.notes.filter(n=>Math.abs(n.delta)>1.7&&Math.abs(n.delta)<3.14&&n.radius<9&&n.len<70)){
      const from=Math.floor(n.s-12),to=Math.ceil(n.s+n.len+12),a=track.sample(from),b=track.sample(to),v={s:from,offset:0,yaw:0,rate:0,u:0,track,
        field:{x:a.x,z:a.z,heading:a.heading,grade:0,cross:0,along:0}}
      const way=[],far=Math.hypot(b.x-a.x,b.z-a.z)
      if(far>45)continue
      for(let d=.07;d<far;d+=.07)way.push([a.x+(b.x-a.x)*d/far,a.z+(b.z-a.z)*d/far,a.y+(b.y-a.y)*d/far])
      for(let d=0;d<45;d+=.07){const p=track.sample(to+d);way.push([p.x,p.z,p.y])}
      let last=from
      tried++
      for(const [x,z,y] of way){
        const f=v.field,d=Math.hypot(x-f.x,z-f.z)
        f.heading=Math.atan2(x-f.x,f.z-z);f.y=y;v.u=d*120
        moveField(v,track.sample(v.s),0,1/120)
        assert.ok(v.s>last-9,c.id+' goes back at '+v.s)
        last=Math.max(last,v.s)
      }
      assert.ok(Math.abs(v.s-(to+45))<1&&Math.abs(v.offset)<.5,c.id+' lost after '+n.s+': '+v.s+' of '+(to+45))
    }
  }
  assert.ok(tried>=4,tried+' hairpins')
})
test('the hairpin of the Javeriana turns at the corner, and a car covers there what its speed says',{skip},()=>{
  for(const id of ['circuito-javeriana','circuito-monserrate']){
    const c=circuits.find(c=>c.id===id),n=c.notes.filter(n=>n.dir==='left'&&n.hairpin).find(n=>{const p=c.sample(n.s+n.len/2);return Math.hypot(p.x+1.8,p.z+12.3)<12})
    assert.ok(n,id)
    // The kerb of the corner is at -1.8, -12.3: no wide way round any more.
    for(let s=n.s;s<n.s+n.len;s++){const p=c.sample(s);assert.ok(Math.hypot(p.x+1.8,p.z+12.3)<9,id+' wide at '+s)}
    const v=new Vehicle(raceOf(c,1),car('renault-4-lider').dynamics,{wetness:0})
    const s=n.s+n.len/2,p=c.sample(s)
    placeCar(v,s,-.6/Math.abs(p.curvature));v.u=4
    const before=spot(v);v.advance(neutralInput(),{});const after=spot(v)
    assert.ok(Math.abs(Math.hypot(after.x-before.x,after.z-before.z)*120-4)<.5,'moves at '+Math.hypot(after.x-before.x,after.z-before.z)*120)
  }
})
test('the map shows the whole lap or the road around, with everybody on it',{skip},()=>{
  assert.deepEqual(circuits.map(c=>outline(c).fits),[true,true,false,false])
  const small=plan(outline(circuits[1]),200,200)
  for(const [x,z] of outline(circuits[1]).points){const [a,b]=small.at({x,z});assert.ok(a>9&&a<191&&b>9&&b<191)}
  // What lies ahead goes up, and what lies right goes right.
  const turn=1.1,near=plan(outline(circuits[3]),200,200,{x:50,z:70,turn}),scale=200/(reach.ahead+reach.behind)
  const [a,b]=near.at({x:50+Math.sin(turn)*100+Math.cos(turn)*20,z:70-Math.cos(turn)*100+Math.sin(turn)*20})
  assert.ok(Math.abs(a-(100+20*scale))<1e-6&&Math.abs(b-(reach.ahead-100)*scale)<1e-6)
  const cup=new Cup(readPick({circuit:'circuito-javeriana'}),car('renault-4-lider'),cars),v=new Vehicle(cup.track,cup.car.dynamics,{wetness:0})
  cup.board(v,{wetness:0},null)
  const list=runners(v.traffic,[v])
  assert.deepEqual(list.map(r=>r.kind),['rival','rival','rival','rival','rival','you'])
  const dots=[],pen=new Proxy({},{get:(o,k)=>o[k]??((...xs)=>{if(k==='arc')dots.push(xs)}),set:(o,k,value)=>(o[k]=value,true)})
  for(const circuit of circuits){dots.length=0;drawMinimap({clientWidth:200,clientHeight:200,getContext:()=>pen},circuit,runners(v.traffic,[v]));if(circuit===cup.circuit)assert.equal(dots.length,6)}
})
