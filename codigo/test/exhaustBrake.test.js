import test from 'node:test'
import assert from 'node:assert/strict'
import {Vehicle,neutralInput,stepSize} from '../src/physics.js'
import {bogota} from '../src/cars/bogota/index.js'
import {RallyTape,TapeReader} from '../src/replay.js'
import {ExhaustBrakeSound,blowClip} from '../src/exhaustBrakeSound.js'
import {guideMarkup} from '../src/stageGuide.js'
import {Seat} from '../src/split.js'

const bus=bogota.find(c=>c.id==='chevrolet-buseta'),spec={...bus.dynamics,...bus.liveries[1].swap.dynamics}
const road=slope=>({width:6,length:10000,surface:'asphalt',splits:[],sample:()=>({bank:0,slope,curvature:0})})
const manual={transmission:'manual'},auto={transmission:'auto'}
const at=(slope,kmh,gear,choke)=>{
  const v=new Vehicle(road(slope),spec)
  v.u=kmh/3.6;v.gear=gear;v.choke=choke
  return v
}
const run=(v,seconds,input,settings)=>{for(let i=0;i<seconds/stepSize;i++)v.advance({...neutralInput(),...input},settings);return v}

test('only La Porcelana has the exhaust brake',()=>{
  const fitted=bogota.flatMap(c=>c.liveries.map(l=>[l.id,{...c.dynamics,...l.swap?.dynamics}])).filter(([,d])=>d.exhaustBrake).map(([id])=>id)
  assert.deepEqual(fitted,['buseta-porcelana'])
})

test('it holds the bus on a hill where the bare engine lets it run away',()=>{
  const [free,held]=[false,true].map(on=>run(at(-.07,38,3,on),8,{},manual))
  assert.ok(free.speed>held.speed+12,`${free.speed} ${held.speed}`)
  assert.ok(held.speed<40&&held.speed>5,held.speed)
  assert.ok(held.shut>.95)
})

test('it opens with the pedal, with the clutch and near idle, and does nothing when off',()=>{
  const v=run(at(0,40,3,true),1,{},manual)
  assert.ok(v.shut>.9)
  run(v,.4,{gas:.6},manual)
  assert.equal(v.shut,0)
  const [plain,armed]=[false,true].map(on=>run(at(0,30,2,on),3,{gas:1},manual))
  assert.equal(plain.speed,armed.speed)
  const shift=run(at(0,40,3,true),1,{},manual)
  run(shift,.12,{shift:1},manual)
  assert.ok(shift.shut<.2)
  const slow=run(at(0,25,3,true),14,{},manual)
  assert.equal(slow.shut,0)
  assert.ok(slow.rpm>=spec.idle)
})

test('the automatic box goes down through the gears with it, without over-revving',()=>{
  const v=at(-.05,60,5,true),gears=[5]
  let top=0
  for(let t=0;t<14;t+=stepSize){
    v.advance(neutralInput(),auto)
    if(v.gear!==gears.at(-1))gears.push(v.gear)
    top=Math.max(top,v.rpm)
  }
  assert.ok(gears.every((g,i)=>!i||g<gears[i-1]),gears.join())
  assert.ok(gears.at(-1)<=3&&top<spec.redline,`${gears} ${top}`)
})

test('a replay repeats each use of the switch',()=>{
  const v=at(-.04,45,3,false),tape=new RallyTape()
  for(let i=0;i<900;i++){
    if(i===200||i===700)v.choke=!v.choke
    tape.advance(v,neutralInput(),manual)
  }
  const copy=new TapeReader(tape).atTick(900)
  assert.equal(copy.s,v.s);assert.equal(copy.u,v.u);assert.equal(copy.choke,false)
  assert.equal(new TapeReader(tape).atTick(600).choke,true)
})

test('its blow follows the valve and the revs, with one spit at each end',()=>{
  const clip=blowClip()
  assert.ok(clip.every(Number.isFinite)&&Math.max(...clip)<=.83)
  const hits=[],sound={ctx:{currentTime:0,createBuffer:(c,n)=>({getChannelData:()=>new Float32Array(n)})},engineBus:{},loop:()=>({gain:{},rate:{}}),hit:(...a)=>hits.push(a)}
  const brake=new ExhaustBrakeSound(sound),set=(p,v)=>{p.value=v},field={source:1,front:0,pipe:1}
  brake.update(set,{shut:0,rpm:2500},2,field)
  assert.equal(brake.blow.gain.value,0)
  for(const shut of [.3,.7,1,1])brake.update(set,{shut,rpm:2500},2,field)
  const loud=brake.blow.gain.value
  assert.equal(brake.blow.rate.value,1.25)
  brake.update(set,{shut:1,rpm:1200},2,field)
  assert.ok(brake.blow.gain.value<.7*loud)
  for(const shut of [.5,.1,0])brake.update(set,{shut,rpm:1200},2,field)
  assert.deepEqual(hits.map(([c])=>c),[brake.clips.shut,brake.clips.open])
})

test('the hint only shows in a car that has it, and each half of the keyboard has a key',()=>{
  assert.ok(guideMarkup('keyboard','auto',false,true).includes('<kbd>J</kbd>'))
  assert.ok(!guideMarkup('keyboard','auto').includes('<kbd>J</kbd>'))
  assert.equal(new Seat('left',{}).press('KeyZ'),'choke')
  assert.equal(new Seat('right',{}).press('KeyJ'),'choke')
  assert.equal(new Seat('pad0',{}).press(13,0),'choke')
})
