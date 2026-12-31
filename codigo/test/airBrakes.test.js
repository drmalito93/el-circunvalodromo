import test from 'node:test'
import assert from 'node:assert/strict'
import {AirBrakeSound,AirSystem,airClips,cutIn,cutOut} from '../src/airBrakeSound.js'
import {bogota} from '../src/cars/bogota/index.js'

const run=(air,state,seconds)=>{
  const cues=[]
  for(let i=0;i<seconds*60;i++)cues.push(...air.step(state,1/60))
  return cues.map(([cue])=>cue)
}

test('only the busetas, the SITP bus, the hybrid, the dump truck and the delivery truck have air brakes, and the trucks blow louder',()=>{
  assert.deepEqual(bogota.filter(c=>c.sound.airBrakes).map(c=>c.id),['chevrolet-buseta','dodge-p300','chevrolet-c70','international-4300-gasimba','chevrolet-nqr-sitp','volvo-b215rh-hibrido'])
  const level=loud=>{
    const hits=[],sound={ctx:{currentTime:0,createBuffer:(c,n)=>({getChannelData:()=>new Float32Array(n)})},engineBus:{},valveBus:'valves',loop:()=>({gain:{},rate:{}}),hit:(...a)=>hits.push(a)}
    const air=new AirBrakeSound(sound)
    air.update(()=>{},{elapsed:1,rpm:900,brake:1},0,{source:1},loud)
    return hits[0]
  }
  const bus=level(bogota.find(c=>c.id==='chevrolet-buseta').sound.airBrakes),plain=level(1),truck=level(bogota.find(c=>c.id==='chevrolet-c70').sound.airBrakes)
  assert.ok(bus[1]>1.2*plain[1]&&truck[1]>1.3*bus[1])
  assert.equal(bogota.find(c=>c.id==='international-4300-gasimba').sound.airBrakes,bogota.find(c=>c.id==='chevrolet-c70').sound.airBrakes)
  // The loud ones go round the limiter.
  assert.equal(truck[5],'valves');assert.equal(bus[5],'valves');assert.equal(plain[5],undefined)
})

test('the servo of the delivery truck has its own short blow',()=>{
  const hits=[],sound={ctx:{currentTime:0,createBuffer:(c,n)=>({getChannelData:()=>new Float32Array(n)})},engineBus:{},valveBus:'valves',loop:()=>({gain:{},rate:{}}),hit:(...a)=>hits.push(a)}
  const {airBrakes,airServo}=bogota.find(c=>c.id==='international-4300-gasimba').sound,air=new AirBrakeSound(sound)
  assert.ok(airClips()[airServo].length<airClips().clutch.length)
  for(const [elapsed,clutch] of [[1,.23],[1.02,.2],[1.04,0]])air.update(()=>{},{elapsed,rpm:1500,brake:0,clutch},2,{source:1},airBrakes,airServo)
  assert.ok(hits.some(([clip])=>clip===air.clips.servo)&&!hits.some(([clip])=>clip===air.clips.clutch))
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

test('each change of gear empties the clutch servo once, as the pedal comes up',()=>{
  const air=new AirSystem()
  air.filling=false
  const before=air.tank,change=()=>{
    const cues=[]
    for(let left=.23;left>-.3;left-=1/60)cues.push(...air.step({clutch:Math.max(0,left),rpm:1500},1/60).map(([cue])=>[cue,left]))
    return cues
  }
  const [first,...rest]=change()
  assert.equal(first[0],'clutch');assert.ok(first[1]>0&&first[1]<.12);assert.equal(rest.length,0)
  assert.equal(change().length,1)
  assert.ok(air.tank<before)
})

test('the dryer spits hard and then blows softly for a while',()=>{
  const {purge}=airClips(),rms=(a,b)=>Math.sqrt(purge.slice(a*32000,b*32000).reduce((s,v)=>s+v*v,0)/((b-a)*32000))
  const burst=rms(0,.15),tail=rms(1,1.5)
  assert.ok(tail<.3*burst&&tail>.02*burst,`${burst} ${tail}`)
})

test('the clutch servo whistles high, for about half a second',()=>{
  const {clutch}=airClips(),rms=(a,b)=>Math.sqrt(clutch.slice(a*32000,b*32000).reduce((s,v)=>s+v*v,0)/((b-a)*32000))
  // Crossings of zero give the pitch that stands out.
  let turns=0
  for(let i=1;i<32000*.3;i++)if(clutch[i-1]<0&&clutch[i]>=0)turns++
  assert.ok(turns/.3>4000&&turns/.3<6500,`${turns/.3} Hz`)
  assert.ok(rms(.3,.4)>.1*rms(.02,.12)&&rms(.7,.8)<.05*rms(.02,.12))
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
  // Nor does a change of gear that was cut short by the jump.
  air.update(set,{elapsed:9.04,rpm:900,clutch:.2},0,{source:1})
  air.update(set,{elapsed:20,rpm:900,clutch:0},0,{source:1})
  air.update(set,{elapsed:20.02,rpm:900,clutch:0},0,{source:1})
  assert.equal(hits.length,1)
})
