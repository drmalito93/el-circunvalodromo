import test from 'node:test'
import assert from 'node:assert/strict'
import {AirBrakeSound,AirSystem,airClips,cutIn,cutOut} from '../src/airBrakeSound.js'
import {bogota} from '../src/cars/bogota/index.js'

const run=(air,state,seconds)=>{
  const cues=[]
  for(let i=0;i<seconds*60;i++)cues.push(...air.step(state,1/60))
  return cues.map(([cue])=>cue)
}

test('only the busetas and the dump truck have air brakes, and the truck blows louder',()=>{
  assert.deepEqual(bogota.filter(c=>c.sound.airBrakes).map(c=>c.id),['chevrolet-buseta','dodge-p300','chevrolet-c70'])
  const level=loud=>{
    const hits=[],sound={ctx:{currentTime:0,createBuffer:(c,n)=>({getChannelData:()=>new Float32Array(n)})},engineBus:{},valveBus:'valves',loop:()=>({gain:{},rate:{}}),hit:(...a)=>hits.push(a)}
    const air=new AirBrakeSound(sound)
    air.update(()=>{},{elapsed:1,rpm:900,brake:1},0,{source:1},loud)
    return hits[0]
  }
  const bus=level(bogota.find(c=>c.id==='chevrolet-buseta').sound.airBrakes),plain=level(1),truck=level(bogota.find(c=>c.id==='chevrolet-c70').sound.airBrakes)
  assert.ok(bus[1]>1.2*plain[1]&&truck[1]>1.3*bus[1])
  // The loud ones go round the limiter.
  assert.equal(truck[5],'valves');assert.equal(bus[5],'valves');assert.equal(plain[5],undefined)
})

test('each press of the pedal fills the line once and lets it out once',()=>{
  const air=new AirSystem()
  air.filling=false
  assert.deepEqual(run(air,{brake:.8,rpm:1000},2),['apply'])
  assert.deepEqual(run(air,{brake:.6,rpm:1000},1),[],'easing off a little does not empty it')
  assert.deepEqual(run(air,{brake:0,rpm:1000},2),['release'])
  assert.deepEqual(run(air,{brake:0,rpm:1000},2),[])
})

test('a pedal that comes up slowly does not count as a new press',()=>{
  const air=new AirSystem(),cues=[]
  air.filling=false
  for(let i=0;i<=60;i++)cues.push(...air.step({brake:1-i/60},1/60))
  assert.deepEqual(cues.map(([cue])=>cue),['apply','release'])
})

test('the governor purges at the top and the compressor starts again only below cut-in',()=>{
  const air=new AirSystem()
  assert.deepEqual(run(air,{rpm:1500},20),['purge'])
  assert.equal(air.tank,cutOut)
  let presses=0
  while(!air.filling&&presses<40){run(air,{brake:1,rpm:1500},.3);run(air,{brake:0,rpm:1500},.3);presses++}
  assert.ok(presses>3&&presses<15,`${presses} hard stops`)
  assert.ok(air.tank<cutIn+3)
  assert.deepEqual(run(air,{rpm:1500},30),['purge'])
})

test('the hand valve blows once while it is held',()=>{
  const air=new AirSystem()
  air.filling=false
  assert.deepEqual(run(air,{handbrake:true},4),['park'])
})

test('the clips are clean and silent at their ends',()=>{
  for(const [name,clip] of Object.entries(airClips())){
    const peak=clip.reduce((a,v)=>Math.max(a,Math.abs(v)),0)
    assert.ok(clip.every(Number.isFinite)&&peak>.4&&peak<=.83,name)
    if(name!=='pump')assert.ok(Math.abs(clip.at(-1))<.01,name)
  }
})

test('a jump in a replay moves no valve',()=>{
  const hits=[],param=()=>({}),sound={ctx:{currentTime:0,createBuffer:(c,n)=>({getChannelData:()=>new Float32Array(n)})},engineBus:{},loop:()=>({gain:param(),rate:param()}),hit:(...a)=>hits.push(a)}
  const air=new AirBrakeSound(sound),set=(p,v)=>assert.ok(Number.isFinite(v))
  air.update(set,{elapsed:1,rpm:900,brake:1},0,{source:1})
  air.update(set,{elapsed:1.02,rpm:900,brake:1},0,{source:1})
  assert.equal(hits.length,1)
  air.update(set,{elapsed:9,rpm:900,brake:0},0,{source:1})
  air.update(set,{elapsed:9.02,rpm:900,brake:0},0,{source:1})
  assert.equal(hits.length,1)
})
