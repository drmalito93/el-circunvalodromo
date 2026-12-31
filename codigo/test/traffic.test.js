import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {own} from '../src/variant.js'
import {stages} from '../src/stages.js'
import {Vehicle,stepSize,neutralInput} from '../src/physics.js'
import {cars} from '../src/cars/index.js'
import {Traffic,models} from '../src/traffic.js'
import {unpack} from '../src/trafficView.js'
import {HesiScore} from '../src/hesi.js'
import {blips,roadLines} from '../src/radar.js'
import {shouts,Shouter} from '../src/shouts.js'
import {RallyTape,TapeReader} from '../src/replay.js'
import {driverInput} from '../tools/pilot.js'
import {mirrored,legs,nextLeg,oncoming,alongside,turned,ways,openRoads} from '../src/roads.js'

// VITE_STAGE=circunvalar node --test test/traffic.test.js
const only={skip:!own&&'Only the Bogotá build has traffic'}
const road=id=>stages.find(t=>t.id===id)
function setOff(id='norte-sur',other='sur-norte',at=20,options={}){
  const track=road(id),v=new Vehicle(track,cars[0].dynamics)
  v.recover(at)
  v.traffic=new Traffic(track,road(other),{seed:7,...options})
  v.traffic.populate(v)
  return v
}
const apart=(a,b)=>Math.abs(a.s-b.s)-models[a.model].halfLength-models[b.model].halfLength

test('traffic keeps moving without running into itself, in both directions',only,()=>{
  for(const at of [20,5600,6500,7500]){
    const v=setOff('norte-sur','sur-norte',at,{density:'high'}),t=v.traffic
    let worst=Infinity,moving=0,samples=0
    for(let i=0;i<120*90;i++){
      // Watch from above, with no driver on the road to dodge.
      v.s+=13*stepSize;v.excursion??={}
      t.advance(v,stepSize)
      if(i%60)continue
      const on=t.cars.filter(c=>c.active)
      for(const a of on){
        samples++;moving+=a.u>3
        for(const b of on)if(a.id<b.id&&a.flow===b.flow&&Math.abs(a.offset-b.offset)<models[a.model].halfWidth+models[b.model].halfWidth)worst=Math.min(worst,apart(a,b))
      }
    }
    assert(worst>0,`cars overlap by ${-worst} m from ${at}`)
    assert(moving/samples>.85,`only ${moving/samples} of the traffic moves from ${at}`)
  }
})
test('bikes slip past the cars without touching them, some with a delivery box',only,()=>{
  const ridden=new Set
  let between=0,worst=Infinity,moving=0,samples=0
  for(const [at,seed] of [[300,7],[2500,3],[5000,11],[5600,5],[6500,9]]){
    const v=setOff('norte-sur','sur-norte',at,{density:'high',bikes:true,seed}),t=v.traffic
    for(let i=0;i<120*90;i++){
      v.s+=11*stepSize;v.excursion??={}
      t.advance(v,stepSize)
      if(i%30)continue
      const on=t.cars.filter(c=>c.active)
      assert(on.every(c=>!!models[c.model].bike===!!c.bike))
      for(const a of on){
        if(a.bike){ridden.add(models[a.model].name);between+=a.split&&Math.abs(a.offset)<.3;samples++;moving+=a.u>3}
        for(const b of on)if((a.bike||b.bike)&&a.id<b.id&&a.flow===b.flow&&Math.abs(a.offset-b.offset)<models[a.model].halfWidth+models[b.model].halfWidth)worst=Math.min(worst,apart(a,b))
      }
    }
  }
  assert.equal(ridden.size,4)
  assert(between>50,`only ${between} looks at a bike between the lanes`)
  assert(moving/samples>.85,`only ${moving/samples} of the bikes move`)
  assert(worst>-.05,`a bike runs ${-worst} m into its neighbour`)
})
test('the buses of the SITP and the intercity vans keep to their roads',only,()=>{
  const share=id=>{
    const seen={}
    let all=0
    for(let seed=1;seed<60;seed++){
      const v=setOff(id,'sur-norte',300,{seed})
      v.traffic=new Traffic(road(id),oncoming(stages,road(id)),{seed,density:'high'});v.traffic.populate(v)
      for(const c of v.traffic.cars)if(c.active){all++;seen[models[c.model].name]=(seen[models[c.model].name]??0)+1}
    }
    return name=>(seen[name]??0)/all
  }
  const city=share('norte-sur'),climb=share('calle92-patios'),hills=share('choachi-1')
  const [bus,choachi,calera]=['buseta','sprinter-intermunicipal','sprinter-calera']
  assert(city(bus)>.06&&city(bus)<.13,`${city(bus)} buses in the city`)
  assert(climb(bus)>.03&&climb(bus)<city(bus),`${climb(bus)} buses on the way to Patios`)
  assert.equal(hills(bus),0)
  assert(city(choachi)+city(calera)>.01&&city(choachi)+city(calera)<.08)
  assert(climb(calera)>.09&&climb(calera)<.25,`${climb(calera)} vans on the way to Patios`)
  assert(hills(choachi)>.09&&hills(choachi)<.25,`${hills(choachi)} vans on the way to Choachí`)
  assert.equal(climb(choachi)+hills(calera),0)
})
test('the climb to Patios has traffic both ways, on one road, and turns around at its ends',only,()=>{
  const [up,down]=['calle92-patios','patios-calle92'].map(road)
  assert(Math.abs(up.length-down.length)<4)
  for(const [track,back] of [[up,down],[down,up]]){
    const other=oncoming(stages,track)
    assert.equal(other.id,back.id);assert(other.mirror)
    // Each end is where the way back begins, on the same asphalt.
    for(const s of [0,1500,3000,4500,track.length]){
      const a=track.sample(s),b=back.sample(back.length-s)
      assert(Math.hypot(a.x-b.x,a.z-b.z)<4&&Math.abs(a.y+track.datum-b.y-back.datum)<.5,`${track.id} at ${s}`)
    }
    let worst=Infinity,moving=0,seen=0,tight=Infinity
    for(const [seed,at] of [[2,0],[3,2000],[4,track.length-700]]){
      const v=new Vehicle(track,cars[0].dynamics)
      v.recover(at)
      const t=v.traffic=new Traffic(track,other,{seed,bikes:true,tow:true})
      t.populate(v)
      for(let k=0;k<120*50;k++){
        v.s+=13*stepSize;v.excursion??={};t.advance(v,stepSize)
        if(k%60||k<240)continue
        const on=t.cars.filter(c=>c.active)
        for(const a of on){
          seen++;moving+=a.u>2.5
          // Off the gates of the toll nobody crosses the middle of the road.
          if(a.s>0&&a.s<track.length-40)tight=Math.min(tight,a.offset-models[a.model].halfWidth)
          for(const b of on)if(a.id<b.id&&a.flow===b.flow)worst=Math.min(worst,apart(a,b))
        }
      }
    }
    assert(worst>0,`cars overlap by ${-worst} m on ${track.id}`)
    assert(tight>-.3,`${-tight} m over the line on ${track.id}`)
    assert(moving/seen>.85,`only ${moving/seen} moves on ${track.id}`)
  }
})
test('a bike that is hit loses the points, wobbles and rides on',only,()=>{
  const v=setOff('norte-sur','sur-norte',300,{bikes:true}),t=v.traffic,bike=t.cars.find(c=>c.bike&&!c.flow)
  for(const c of t.cars)if(c!==bike){c.active=false;c.wait=1e3}
  Object.assign(bike,{active:true,s:v.s+9,u:3,lane:0,split:false,offset:v.offset,passed:false})
  v.u=16
  for(let i=0;i<120*3&&!t.hits;i++)v.advance(neutralInput())
  assert.equal(t.hits,1)
  assert(v.u>10&&bike.hurt>0)
  v.u=0
  for(let i=0;i<120*12;i++)t.advance(Object.assign(v,{u:0}),stepSize)
  assert(!bike.hurt&&Math.abs(bike.lean)<.3,`still at ${bike.lean}`)
})
test('on the shared two-way road each flow keeps to its own right',only,()=>{
  const v=setOff('norte-sur','sur-norte',6700),t=v.traffic
  for(let i=0;i<120*40;i++){v.s+=10*stepSize;v.u=10;v.offset=t.lane(0,v.s,0);t.advance(v,stepSize)}
  const near=t.cars.filter(c=>c.active&&t.shared(c.flow,c.s))
  assert(near.some(c=>c.flow===1)&&near.some(c=>c.flow===0))
  for(const c of near)assert(c.offset>.8,`flow ${c.flow} at ${c.offset}`)
  // Seen from the driver, the other flow comes the opposite way on the left.
  const car=near.find(c=>c.flow===1),p=t.pose(car),q=t.flows[0].sample(t.focus[0])
  assert(Math.cos(p.heading-q.heading)<.9)
})
test('hitting a car costs speed, dents both and ends the NO VECI run',only,()=>{
  const v=setOff(),t=v.traffic
  t.cars.forEach((c,i)=>{c.active=i===0;c.wait=1e9})
  Object.assign(t.cars[0],{flow:0,s:60,lane:0,offset:0,u:5,pace:5,model:0,hurt:0,yaw:0,w:0,signal:0})
  t.lane=()=>0
  v.u=20
  const score=new HesiScore()
  score.board(v);score.points=1234;score.at=v.elapsed
  let ended
  for(let i=0;i<400&&!ended;i++){v.advance(neutralInput());ended=score.update(v).find(e=>e.kind==='crash')}
  assert(ended,'no crash')
  assert(ended.points>=1234)
  assert.equal(ended.heavy,true,`closing at ${t.force}`)
  assert.equal(score.points,0)
  assert.equal(score.best,ended.points)
  assert(v.u<17&&v.u>5,`speed after ${v.u}`)
  assert(t.cars[0].u>8,`the other car got ${t.cars[0].u}`)
  assert(v.condition.strikes.length)
})
test('a close pass scores more than a wide one and lifts the multiplier',only,()=>{
  const run=gap=>{
    const v=setOff(),t=v.traffic
    t.cars.forEach((c,i)=>{c.active=i===0;c.wait=1e9})
    const wide=models[0].halfWidth+v.spec.halfWidth+gap
    Object.assign(t.cars[0],{flow:0,s:50,lane:0,offset:wide,u:8,pace:8,model:0,hurt:0,yaw:0,w:0,signal:0,met:true,gap:Infinity})
    t.lane=()=>wide
    const score=new HesiScore();score.board(v)
    const events=[]
    for(let i=0;i<120*8;i++){v.s+=22*stepSize;v.u=22;v.offset=0;v.elapsed+=stepSize;t.advance(v,stepSize);events.push(...score.update(v))}
    return {events,score}
  }
  const close=run(.4),wide=run(1.8)
  assert.equal(close.events.length,1);assert.equal(wide.events.length,1)
  assert(close.events[0].points>3*wide.events[0].points)
  assert.equal(close.score.multiplier,1.5)
  assert.deepEqual([close.events[0].cheer,wide.events[0].cheer],[true,false])
})
test('one crash shouts once, or again if it gets worse, and combos are cheered',only,()=>{
  const v={speed:90,elapsed:0,impactCount:0,impact:0,traffic:{hits:0,force:0,serial:0,passes:[]}},t=v.traffic,score=new HesiScore()
  score.board(v)
  const step=(seconds,change)=>{change?.();const all=[];for(let i=0;i<seconds*20;i++){v.elapsed+=.05;all.push(...score.update(v))}return all}
  const hit=force=>()=>{t.hits++;t.force=force}
  const pass=()=>t.passes.push({id:++t.serial,gap:.8,oncoming:false,speed:90})
  const passes=Array.from({length:4},()=>step(1,pass)[0])
  assert.deepEqual(passes.map(e=>e.cheer),[false,false,false,true])
  assert.deepEqual(step(1,hit(3)).map(e=>[e.kind,e.heavy,e.points>0]),[['crash',false,true]])
  v.speed=0
  assert.equal(step(1,hit(3)).length,0)
  assert.deepEqual(step(1,hit(15)).map(e=>[e.heavy,e.points]),[[true,0]])
  assert.equal(step(4,hit(15)).length,0)
  assert.equal(step(1,hit(2))[0].heavy,false)
})
test('every shout comes up before one repeats',only,()=>{
  const shouter=new Shouter()
  let last
  for(let k=0;k<6;k++){
    const round=shouts.praise.map(()=>shouter.say('praise'))
    assert.deepEqual([...round].sort(),[...shouts.praise].sort())
    assert.notEqual(round[0],last);last=round.at(-1)
  }
  assert.equal(shouter.say('wreck'),shouter.say('wreck'))
})
test('a replay meets the same traffic',only,()=>{
  const v=setOff(),tape=new RallyTape()
  for(let i=0;i<120*25;i++)tape.advance(v,driverInput(v,14),{})
  const again=new TapeReader(tape).atTick(tape.tick)
  assert.notEqual(again.traffic,v.traffic)
  assert.equal(again.s,v.s)
  assert.deepEqual(again.traffic.cars,v.traffic.cars)
})

// A road like the one to Choachí: bends of 25 to 60 m, one lane each way.
function hillRoad(id,length=5000){
  const points=[];let x=0,z=0,heading=0
  for(let i=-226;i<=length+226;i++){
    const curvature=Math.sin(i/45)*(i%900<450?.035:.012)
    points.push({x,y:i*.06,z,slope:.06,bank:-curvature,heading,curvature,left:3,right:3})
    heading+=curvature;x+=Math.sin(heading);z-=Math.cos(heading)
  }
  const sample=s=>{
    const at=Math.max(0,Math.min(points.length-1.001,s+226)),i=Math.floor(at),t=at-i,a=points[i],b=points[i+1],p={s}
    for(const k in a)p[k]=a[k]+(b[k]-a[k])*t
    return p
  }
  return {id,length,sample,datum:2700,width:6,twoWay:[-226,length+226]}
}
test('on a mountain road the traffic keeps to its side and leaves gaps to overtake',only,()=>{
  const track=hillRoad('choachi-1')
  let worst=Infinity,gaps=0,looks=0,moving=0,seen=0,t
  for(const seed of [5,6,7,8]){
    const v={track,s:800,offset:1.5,u:15,yaw:0,spec:{},excursion:{},speed:54}
    t=new Traffic(track,mirrored(track),{seed,bikes:true})
    t.populate(v)
    for(let i=0;i<120*120;i++){
      v.s+=12*stepSize;t.advance(v,stepSize)
      if(i%60)continue
      const on=t.cars.filter(c=>c.active)
      for(const a of on){
        seen++;moving+=a.u>3
        assert(a.offset-models[a.model].halfWidth>.05,`${models[a.model].name} crosses the line, at ${a.offset}`)
        for(const b of on)if(a.id<b.id&&a.flow===b.flow)worst=Math.min(worst,apart(a,b))
      }
      // Nobody comes in the next 100 m: enough to pass one car.
      looks++;gaps+=!on.some(c=>c.flow&&c.s<t.focus[1]&&c.s>t.focus[1]-100)
    }
  }
  assert(worst>0,`cars overlap by ${-worst}`)
  assert(moving/seen>.9)
  assert(gaps/looks>.2,`a gap only ${gaps/looks} of the time`)
  // Both flows are on the same asphalt, facing each other.
  const car=t.cars.find(c=>c.flow&&c.active),p=t.pose(car),q=track.sample(track.length-car.s)
  assert(Math.hypot(p.x-q.x,p.z-q.z)<3.1&&Math.abs(p.y-q.y)<.3)
  assert(Math.cos(p.heading-q.heading)<-.99)
})
test('the legs to Choachí follow each other and only NO VECI goes there',only,()=>{
  const [two,one]=[hillRoad('choachi-2'),hillRoad('choachi-1')],all=[...stages.filter(t=>!/^choachi/.test(t.id)),two,one]
  assert.deepEqual(legs(all),[one,two])
  assert.equal(nextLeg(all,one),two)
  assert.equal(nextLeg(all,two),undefined)
  assert.deepEqual(ways(all,'hesi'),['norte-sur','sur-norte','calle92-caro','caro-calle92','autopista-yerbabuena','yerbabuena-autopista','calle92-patios','patios-calle92','choachi-1','choachi-2'])
  assert.deepEqual(ways(all,'free'),['norte-sur','sur-norte','calle92-caro','caro-calle92','autopista-yerbabuena','yerbabuena-autopista'])
  assert.deepEqual(openRoads(all),['avenue','choachi','patios','septima','yerbabuena'])
  assert(oncoming(all,one).mirror)
  assert.deepEqual(openRoads(all.filter(t=>!t.roam)),['avenue','choachi','septima','yerbabuena'])
  assert.equal(oncoming(all,road('norte-sur')).id,'sur-norte')
})
test('the radar places everybody around the driver and warns of who shares the road',only,()=>{
  const v=setOff('norte-sur','sur-norte',6700,{bikes:true}),t=v.traffic
  const [mine]=t.cars.filter(c=>!c.flow&&!c.bike),other=t.cars.find(c=>c.flow),bike=t.cars.find(c=>c.bike&&!c.flow)
  for(const c of t.cars)c.active=false
  Object.assign(mine,{active:true,s:v.s+40,offset:v.offset,yaw:0,lane:0})
  Object.assign(bike,{active:true,s:v.s-12,offset:v.offset+1,yaw:0,lane:0,split:false})
  Object.assign(other,{active:true,s:t.focus[1]-20,offset:1.5,yaw:0,lane:0})
  const [a,b,c]=['same','same','oncoming'].map((kind,i)=>blips(v).filter(x=>x.kind===kind&&x.bike===(i===1))[0])
  assert(a.ahead>30&&a.ahead<41,`ahead ${a.ahead}`)
  assert(b.ahead<-10&&b.right>.5&&b.bike)
  assert(c.ahead>10&&c.right<0&&Math.cos(c.turn)<-.7)
  // The car itself is on the road that is drawn.
  assert(Math.min(...roadLines(v)[0].map(p=>Math.hypot(p.right,p.ahead)))<6)
})

test('a tow truck with the Captiva drives in NO VECI, one at a time, and leaves the rest alone',only,()=>{
  const tow=models.findIndex(m=>m.tow)
  assert.equal(setOff().traffic.cars.filter(c=>c.model===tow).length,0)
  const met=new Set()
  let worst=Infinity,moving=0,samples=0
  for(const seed of [3,8]){
    const v=setOff('norte-sur','sur-norte',300,{seed,bikes:true,tow:true}),t=v.traffic
    for(let i=0;i<120*150;i++){
      v.s+=22*stepSize;v.excursion??={}
      t.advance(v,stepSize)
      if(i%60)continue
      const on=t.cars.filter(c=>c.active),trucks=on.filter(c=>c.model===tow)
      assert(trucks.length<2)
      for(const a of trucks){
        met.add(seed+'/'+a.id);samples++;moving+=a.u>3
        for(const b of on)if(a!==b&&a.flow===b.flow&&Math.abs(a.offset-b.offset)<models[a.model].halfWidth+models[b.model].halfWidth)worst=Math.min(worst,apart(a,b))
      }
    }
  }
  assert(met.size>=3,`only ${met.size} tow trucks in five minutes`)
  assert(worst>0,`the tow truck overlaps by ${-worst} m`)
  assert(moving/samples>.8,`it moves only ${moving/samples} of the time`)
})

test('no car of the traffic is painted taxi yellow, the Logan least of all',only,()=>{
  const logans=new Set()
  for(let seed=1;seed<60;seed++)for(const c of setOff('norte-sur','sur-norte',20,{seed,density:'high'}).traffic.cars){
    if(!c.active)continue
    const [r,g,b]=[16,8,0].map(k=>c.paint>>k&255)
    assert(!(r>200&&g>140&&b<90),`${models[c.model].name} in ${c.paint.toString(16)}`)
    if(models[c.model].name==='renault-logan')logans.add(c.paint)
  }
  assert(logans.size>5,`the Logan comes in ${logans.size} colours`)
})

test('every bus wears the blue and yellow of the SITP',only,async()=>{
  const file=await readFile(new URL('../public/circunvalar/trafico.bin',import.meta.url))
  const bus=unpack(file.buffer.slice(file.byteOffset,file.byteOffset+file.length))[models.findIndex(m=>m.name==='buseta')]
  for(const {color} of bus.lods){
    let blue=0,yellow=0
    for(let i=0;i<color.length;i+=4)if(!color[i+3]){
      if(color[i+2]>color[i])blue++
      else{assert(color[i]>=color[i+1]);yellow++}
    }
    assert(blue>200&&yellow>20,`${blue} blue and ${yellow} yellow`)
  }
  for(const seed of [1,2,3])for(const c of setOff('norte-sur','sur-norte',20,{seed,density:'high'}).traffic.cars)
    if(c.active&&models[c.model].name==='buseta')assert.equal(c.paint,0xffffff)
})

test('the hybrid bus works the Carrera Séptima and no other road',only,async()=>{
  const hybrid=models.findIndex(m=>m.name==='bus-hibrido')
  const seen=track=>{
    let on=0,all=0
    for(let seed=1;seed<40;seed++){
      const v=new Vehicle(track,cars[0].dynamics)
      v.recover(300)
      v.traffic=new Traffic(track,null,{seed,density:'high'});v.traffic.populate(v)
      for(const c of v.traffic.cars)if(c.active){all++;on+=c.model===hybrid;if(c.model===hybrid)assert.equal(c.paint,0xffffff)}
    }
    return on/all
  }
  for(const track of stages){
    if(track.land==='septima')assert(seen(track)>.08&&seen(track)<.3,`${track.id} ${seen(track)}`)
    else if(['norte-sur','sur-norte','choachi-1','calle92-patios','patios-calera'].includes(track.id))assert.equal(seen(track),0,track.id)
  }
  const file=await readFile(new URL('../public/circunvalar/trafico.bin',import.meta.url))
  const bus=unpack(file.buffer.slice(file.byteOffset,file.byteOffset+file.length))[hybrid]
  assert(Math.abs(bus.length-2*models[hybrid].halfLength)<.05&&Math.abs(bus.width-2*models[hybrid].halfWidth)<.05,`${bus.width} by ${bus.length}`)
})

test('the Séptima carries traffic both ways, meets head-on nowhere and leaves gaps on its one road',only,()=>{
  const [north,south]=['calle92-caro','caro-calle92'].map(road)
  for(const [track,back] of [[north,south],[south,north]]){
    assert.equal(oncoming(stages,track),back)
    const p=track.sample(track.length),q=back.sample(0)
    assert(Math.hypot(p.x-q.x,p.z-q.z)<80,'the way back begins next to the end')
    const [a,b]=track.twoWay
    assert(b-a>7000&&b-a<7500,`${a} to ${b}`)
    let worst=Infinity,moving=0,seen=0
    for(const [seed,at] of [[2,a-500],[5,a-500],[3,a+2500],[4,a+2500],[2,b-400],[5,b-400],[6,3000]]){
      const v=new Vehicle(track,cars[0].dynamics)
      v.recover(at)
      const t=v.traffic=new Traffic(track,back,{seed,bikes:true,tow:true})
      t.populate(v)
      let gaps=0,looks=0
      for(let k=0;k<120*40;k++){
        v.s+=13*stepSize;v.excursion??={};t.advance(v,stepSize)
        if(k%60||k<240)continue
        const on=t.cars.filter(c=>c.active)
        looks++;gaps+=!on.some(c=>c.flow&&c.s<t.focus[1]&&c.s>t.focus[1]-100)
        for(const m of on){
          seen++;moving+=m.u>2.5
          const A=t.pose(m),co=Math.cos(A.bearing),si=Math.sin(A.bearing),{halfWidth,halfLength}=models[m.model]
          for(const o of on)if(m.flow<o.flow){
            const B=t.pose(o),dx=B.x-A.x,dz=B.z-A.z
            worst=Math.min(worst,Math.max(Math.abs(co*dx+si*dz)-halfWidth-models[o.model].halfWidth,Math.abs(si*dx-co*dz)-halfLength-models[o.model].halfLength))
          }
        }
      }
      if(at===a+2500)assert(gaps/looks>.15,`a gap only ${gaps/looks} of the time`)
    }
    assert(worst>.2,`oncoming cars come within ${worst} m`)
    assert(moving/seen>.85,`only ${moving/seen} moves on ${track.id}`)
  }
  // South of the one road every metre has a carriageway of its own.
  assert.deepEqual(road('calle170-calle92').twoWay,[1,0])
})

test('by La Caro the Autopista is one way, and the traffic from Yerbabuena leaves on it',only,()=>{
  const [up,down]=['autopista-yerbabuena','yerbabuena-autopista'].map(road)
  // Up to the turn nobody comes the other way, and beyond it both share the road.
  assert.deepEqual(alongside(up).twoWay[0],1330)
  for(const s of [1400,4000,6600]){
    const a=up.sample(s),b=oncoming(stages,up).sample(oncoming(stages,up).facing(s))
    assert(Math.hypot(a.x-b.x,a.z-b.z)<.1&&Math.cos(a.heading-b.heading)<-.99)
  }
  const out=alongside(down)
  for(let s=5150;s<out.length+out.beyond-2;s++){
    const a=out.sample(s),b=out.sample(s+1),step=Math.hypot(a.x-b.x,a.z-b.z)
    assert(step>.8&&step<1.2&&Math.abs(a.y-b.y)<.2&&Math.abs(b.heading-a.heading)<.15,`a jump at ${s}`)
  }
  // A driver who turns around or gets to the end goes back to the start of the Autopista, or to the same place.
  assert.deepEqual(turned(stages,down,6630-down.length),{track:up,s:0})
  assert.deepEqual(turned(stages,up,6630-600),{track:up,s:0})
  assert.deepEqual(turned(stages,down,3000),{track:up,s:3000})
  assert.deepEqual(turned(stages,up,0),{track:down,s:0})
  for(const [track,places] of [[up,[0,700,1250,4000]],[down,[100,4400]]])for(const at of places){
    const v=new Vehicle(track,cars[0].dynamics)
    v.recover(at)
    const t=v.traffic=new Traffic(alongside(track),oncoming(stages,track),{seed:5+at,bikes:true,tow:true})
    t.populate(v)
    let moving=0,seen=0,worst=Infinity
    for(let k=0;k<120*50;k++){
      v.s+=13*stepSize;v.excursion??={};t.advance(v,stepSize)
      if(k%60||k<240)continue
      const on=t.cars.filter(c=>c.active)
      for(const m of on){
        seen++;moving+=m.u>2
        const A=t.pose(m),co=Math.cos(A.bearing),si=Math.sin(A.bearing),{halfWidth,halfLength}=models[m.model]
        assert(m.model!==models.findIndex(x=>x.name==='buseta'))
        for(const o of on)if(m.flow<o.flow){
          const B=t.pose(o),dx=B.x-A.x,dz=B.z-A.z
          worst=Math.min(worst,Math.max(Math.abs(co*dx+si*dz)-halfWidth-models[o.model].halfWidth,Math.abs(si*dx-co*dz)-halfLength-models[o.model].halfLength))
        }
      }
    }
    assert(worst>0,`${track.id} from ${at}: oncoming cars overlap by ${-worst} m`)
    assert(moving/seen>.8,`only ${moving/seen} moves on ${track.id} from ${at}`)
  }
})

test('the traffic of the Séptima keeps between the painted lines, also where there are three or four lanes',only,()=>{
  for(const [id,other] of [['calle92-caro','caro-calle92'],['caro-calle92','calle92-caro']]){
    const track=road(id),used=new Set()
    assert(track.lanes.some(([,painted])=>painted===3)&&track.lanes.some(([,painted])=>painted===4))
    let astride=0,seen=0,worst=Infinity
    for(const [seed,at] of [[1,100],[2,2600],[3,5200],[4,8200],[5,13500],[6,18200]]){
      const v=setOff(id,other,at,{seed,bikes:true,tow:true}),t=v.traffic
      for(let k=0;k<120*40;k++){
        v.s+=13*stepSize;v.excursion??={};t.advance(v,stepSize)
        if(k%60||k<240)continue
        const on=t.cars.filter(c=>c.active)
        for(const c of on){
          for(const o of on)if(c.id<o.id&&c.flow===o.flow&&Math.abs(c.offset-o.offset)<models[c.model].halfWidth+models[o.model].halfWidth)worst=Math.min(worst,apart(c,o))
          if(c.bike||t.shared(c.flow,c.s))continue
          const flow=t.flows[c.flow],p=flow.sample(c.s),lanes=flow.lanes.findLast(row=>row[0]<=c.s)[1]
          used.add(c.lane);seen++
          for(let k=1;k<lanes;k++)if(Math.abs(c.offset-p.right+(p.left+p.right)*k/lanes)<models[c.model].halfWidth-.1){astride++;break}
        }
      }
    }
    // Changing lanes takes a car over the line now and then.
    assert(astride/seen<.05,`${astride/seen} of the traffic is astride a line on ${id}`)
    assert(worst>0,`cars overlap by ${-worst} m on ${id}`)
    assert.deepEqual([...used].sort(),[0,1,2])
  }
})

test('traffic flows both ways on the five legs to Choachí',only,()=>{
  const five=legs(stages)
  assert.deepEqual(five.map(t=>t.id),[1,2,3,4,5].map(n=>'choachi-'+n))
  five.forEach((track,i)=>{
    // A leg begins where the last one ended.
    if(i){
      const a=five[i-1].sample(five[i-1].length),b=track.sample(0),rise=five[i-1].datum+a.y-track.datum-b.y
      assert(Math.hypot(a.x-b.x,a.z-b.z)<3&&Math.abs(rise)<1,`${track.id} begins ${Math.hypot(a.x-b.x,a.z-b.z)} m away and ${rise} m off`)
    }
    const v=new Vehicle(track,cars[0].dynamics)
    v.recover(0)
    const t=v.traffic=new Traffic(track,oncoming(stages,track),{seed:3+i,bikes:true,tow:true})
    t.populate(v)
    let worst=Infinity,moving=0,seen=0,tight=Infinity
    for(let k=0;k<120*60;k++){
      if(k%1200===0&&k)v.s=track.length*k/7200,t.populate(v)
      v.s+=12*stepSize;v.excursion??={};t.advance(v,stepSize)
      if(k%60||k%1200<240)continue
      const on=t.cars.filter(c=>c.active)
      for(const a of on){
        seen++;moving+=a.u>2.5
        tight=Math.min(tight,a.offset-models[a.model].halfWidth)
        for(const b of on)if(a.id<b.id&&a.flow===b.flow)worst=Math.min(worst,apart(a,b))
      }
    }
    assert(worst>0,`${track.id}: cars overlap by ${-worst}`)
    assert(tight>-.15,`${track.id}: ${-tight} m over the line`)
    assert(moving/seen>.9,`${track.id}: only ${moving/seen} moves`)
  })
})
