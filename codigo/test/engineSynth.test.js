import test from 'node:test'
import assert from 'node:assert/strict'
import {engines,engineBand,engineBands,bandWeights,stems,synthRate,whineClip,SynthEngine} from '../src/engineSynth.js'
import {bogota} from '../src/cars/bogota/index.js'

const order=(a,cycles,k)=>{
  let x=0,y=0
  for(let i=0;i<a.length;i++){
    const p=2*Math.PI*i*cycles*k/a.length
    x+=a[i]*Math.cos(p);y+=a[i]*Math.sin(p)
  }
  return Math.hypot(x,y)*2/a.length
}

test('the 300 D is a diesel five, the FJ40 a petrol six, the Leone and the Beetle flat fours, the NPR a diesel four and the Darts a six and a V8, the busetas V8s, the C70 a turbo diesel V8, the International a diesel six, the SITP bus, the hybrid Volvo, the Sprinter, the Hilux and the Prado turbo diesel fours, the Land Cruiser 78 a diesel six, and no other car changes engine',()=>{
  const own=bogota.filter(c=>c.sound.synth)
  assert.deepEqual(own.map(c=>c.id).sort(),['chevrolet-buseta','chevrolet-c70','chevrolet-npr-camabaja','chevrolet-nqr-sitp','dodge-dart','dodge-dart-special-edition','dodge-p300','international-4300-gasimba','mercedes-sprinter','mercedes-w123','subaru-leone','toyota-fj40','toyota-fj73-palomo','toyota-hilux','toyota-land-cruiser-78','toyota-prado','volkswagen-escarabajo','volvo-b215rh-hibrido'])
  for(const car of own){
    const spec=engines[car.sound.synth]
    assert.equal(spec.fire.length,car.sound.cylinders)
    assert.equal(spec.exhaust.length,car.sound.cylinders)
    assert.equal(!!spec.diesel,!!car.sound.diesel)
    assert.ok(spec.bands[0]<=car.dynamics.idle&&spec.bands.at(-1)<car.dynamics.redline)
    spec.fire.forEach((a,i)=>assert.equal(a,i*720/spec.fire.length))
  }
})

test('synthesised loops hold whole cycles, repeat exactly and carry a beat that stays under the firing order',()=>{
  for(const [id,spec] of Object.entries(engines)){
    const a=engineBand(spec,0),b=engineBand(spec,0),n=a.pipe.length
    const cycles=a.rpm*n/synthRate/120
    assert.ok(Math.abs(cycles-Math.round(cycles))<1e-9)
    assert.ok(Math.abs(a.rpm-spec.bands[0])<1)
    for(const stem of stems){
      assert.equal(a[stem].length,n)
      assert.ok(a[stem].every(Number.isFinite))
      assert.deepEqual(a[stem],b[stem])
    }
    const firing=order(a.pipe,cycles,spec.fire.length),beats=[1,2,3].map(k=>order(a.pipe,cycles,k)),beat=Math.max(...beats)
    assert.ok(firing>0&&beat>.03*firing&&beat<firing,id+' '+firing+' '+beats)
  }
})

test('bands crossfade at constant power and the diesel knock fades on the overrun',()=>{
  const bands=engineBands('om617',true)
  for(let rpm=500;rpm<5400;rpm+=130)
    assert.ok(Math.abs(bandWeights(bands,rpm).reduce((s,x)=>s+x*x,0)-1)<1e-9)
  const param=()=>({value:0})
  const sound={renderTime:0,pipe:1,inlet:2,engineBus:3,
    ctx:{currentTime:0,createBuffer:(c,n)=>({getChannelData:()=>new Float32Array(n)})},
    loop:()=>({gain:param(),rate:param()})}
  const engine=new SynthEngine(sound,'om617'),set=(p,x)=>{assert.ok(Number.isFinite(x)&&x>=0);p.value=x}
  const field={front:0,pipe:1,inlet:1,source:1}
  const total=(rpm,gas,stem)=>{
    engine.drive(set,rpm,gas,gas,2,0,field,1)
    assert.ok(engine.voices.every(v=>Math.abs(v.rate.value*v.rpm-rpm)<1e-6))
    return engine.voices.filter(v=>v.stem===stem).reduce((s,v)=>s+v.gain.value,0)
  }
  const share=(rpm,gas)=>total(rpm,gas,'block')/total(rpm,gas,'pipe')
  assert.ok(share(720,0)>1.8*share(3000,1))
  assert.ok(total(3000,0,'block')<.4*total(3000,1,'block'))
  engine.quiet(set)
  assert.ok(engine.voices.every(v=>v.gain.value===0))
})

test('the Detroit of the C70 whistles with the load, and falls silent with the engine',()=>{
  const param=()=>({value:0}),set=(p,x)=>{assert.ok(Number.isFinite(x)&&x>=0);p.value=x}
  const sound={renderTime:0,pipe:1,inlet:2,engineBus:3,
    ctx:{currentTime:0,createBuffer:(c,n)=>({getChannelData:()=>new Float32Array(n)})},
    loop:()=>({gain:param(),rate:param()})}
  const field={front:0,pipe:1,inlet:1,source:1},engine=new SynthEngine(sound,'detroit82')
  engine.drive(set,750,0,0,2,0,field,1)
  const idle={gain:engine.whistle.gain.value,rate:engine.whistle.rate.value}
  engine.drive(set,2000,1,1,2,0,field,1)
  assert.ok(engine.whistle.gain.value>8*idle.gain&&engine.whistle.rate.value>2*idle.rate)
  engine.quiet(set)
  assert.equal(engine.whistle.gain.value,0)
})

test('the electric motor of the hybrid bus sings on its own while the diesel is off',()=>{
  const param=()=>({value:0}),set=(p,x)=>{assert.ok(Number.isFinite(x)&&x>=0);p.value=x}
  const sound={renderTime:0,pipe:1,inlet:2,engineBus:3,
    ctx:{currentTime:0,createBuffer:(c,n)=>({getChannelData:()=>new Float32Array(n)})},
    loop:()=>({gain:param(),rate:param()})}
  const field={front:0,pipe:1,inlet:1,source:1},engine=new SynthEngine(sound,'d5f')
  engine.drive(set,50,1,1,2,0,field,0,0,{rpm:1200,fade:1})
  assert.ok(engine.voices.every(v=>v.gain.value===0),'no diesel')
  assert.ok(engine.motor.gain.value>.05);assert.equal(engine.motor.rate.value,.5)
  engine.drive(set,50,0,0,2,0,field,0,0,{rpm:0,fade:1})
  assert.equal(engine.motor.gain.value,0,'silent at a stop')
  engine.drive(set,1200,1,1,2,0,field,1,0,{rpm:1200,fade:1})
  assert.ok(engine.voices.some(v=>v.gain.value>.1),'both')
})

test('the gearbox behind the DT 466 whines with its input shaft only while the fuel is cut',()=>{
  const param=()=>({value:0}),set=(p,x)=>{assert.ok(Number.isFinite(x)&&x>=0);p.value=x}
  const sound={renderTime:0,pipe:1,inlet:2,engineBus:3,
    ctx:{currentTime:0,createBuffer:(c,n)=>({getChannelData:()=>new Float32Array(n)})},
    loop:()=>({gain:param(),rate:param()})}
  const field={front:0,pipe:1,inlet:1,source:1},engine=new SynthEngine(sound,'dt466')
  engine.drive(set,2400,1,1,2,0,field,1)
  assert.equal(engine.whine.gain.value,0,'under load')
  engine.drive(set,2400,0,0,2,0,field,1)
  const high=engine.whine.gain.value
  assert.ok(high>.1);assert.equal(engine.whine.rate.value,1)
  engine.drive(set,1200,0,0,2,0,field,1)
  assert.ok(engine.whine.gain.value<.4*high);assert.equal(engine.whine.rate.value,.5)
  engine.drive(set,2400,1,1,2,1,field,1)
  assert.ok(engine.whine.rate.value<1&&engine.whine.rate.value>.9,'the clutch lets go of the shaft')
  engine.drive(set,700,0,0,2,0,field,1)
  assert.equal(engine.whine.gain.value,0,'at idle')
  // The clip closes on itself: the last sample leads into the first.
  const {order,side}=engines.dt466.whine,clip=whineClip({order,side}),step=Math.max(...clip.slice(1).map((v,i)=>Math.abs(v-clip[i])))
  assert.ok(Math.abs(clip[0]-clip.at(-1))<=step*1.01)
})
