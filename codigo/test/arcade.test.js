import test from 'node:test'
import assert from 'node:assert/strict'
import {own} from '../src/variant.js'
import {Vehicle,neutralInput} from '../src/physics.js'
import {RallyTape,TapeReader} from '../src/replay.js'
import {cars} from '../src/cars/index.js'
import {weatherProfiles} from '../src/climate.js'
import {settingsRows} from '../src/menus.js'
import {say} from '../src/i18n.js'
import {aidsOf,aids} from '../src/arcade.js'

// Run with VITE_STAGE=circunvalar. Whole laps, by device: tools/circunvalar/arcade.mjs.
const skip=!own&&'only in El Circunvalódromo'
const road={id:'pan',andes:true,surface:'asphalt',width:1200,length:1e5,splits:[],
  sample:s=>({x:0,y:0,z:-s,s,slope:0,bank:0,heading:0,curvature:0,left:600,right:600})}
const start=(car,state,climate='circunvalar')=>Object.assign(new Vehicle(road,car.dynamics,weatherProfiles[climate]),state)
const drive=(v,driving,seconds,input,each)=>{
  for(let i=0;i<seconds*120;i++){v.advance({...neutralInput(),...(typeof input==='function'?input(v,i/120):input)},{driving});each?.(v)}
  return v
}
const slip=v=>Math.abs(Math.atan2(v.v,Math.abs(v.u)))*180/Math.PI

test('arcade never gives a car more cornering than simulation can reach',{skip},()=>{
  for(const car of cars){
    // The best held bend, with the wheel turned in slowly until the tyres give up.
    const most=driving=>{
      let best=0,sum=0,n=0
      drive(start(car,{u:17,gear:3}),driving,6,(v,t)=>({analog:true,wheel:true,turn:Math.min(1,t/5.8),gas:v.u<17?.6:0}),
        v=>{sum+=v.ay;if(++n%60===0){best=Math.max(best,sum/60);sum=0}})
      return best
    }
    const [plain,helped]=['simulation','arcade'].map(most)
    assert.ok(helped<plain*1.01,`${car.id} ${helped.toFixed(2)} against ${plain.toFixed(2)}`)
  }
})
test('arcade does not stop a car sooner than a good foot does in simulation',{skip},()=>{
  for(const car of cars)for(const climate of ['circunvalar','avenueShower']){
    const stop=(driving,brake)=>{const v=start(car,{u:25,gear:3},climate);drive(v,driving,9,()=>({brake:v.u>.5?brake:0}));return v.s}
    const foot=Math.min(...[.55,.7,.85,1].map(b=>stop('simulation',b))),aided=stop('arcade',1)
    assert.ok(aided>foot*.98,`${car.id} ${climate} ${aided.toFixed(1)} against ${foot.toFixed(1)} m`)
  }
})
test('a key held through a bend with the throttle down keeps every car in line',{skip},()=>{
  for(const car of cars){
    const v=start(car,{u:20,gear:3});let most=0
    drive(v,'arcade',4,(v,t)=>({turn:t<2?1:-1,gas:1}),v=>{most=Math.max(most,slip(v))})
    assert.ok(most<15,`${car.id} ${most.toFixed(0)}°`)
  }
})
test('a replay keeps the driving style, also when it changes on the way',{skip},()=>{
  const v=start(cars[0],{}),tape=new RallyTape()
  for(let i=0;i<1500;i++)tape.advance(v,{...neutralInput(),gas:1,turn:i>500?1:0,brake:+(i>1300)},{driving:i<900?'arcade':'simulation'})
  const again=new TapeReader(tape).atTick(1500)
  for(const key of ['s','offset','yaw','u','v','rate'])assert.equal(again[key],v[key],key)
})
test('on Auto keys and touch get the aids, a pad and a wheel do not, and a choice wins',{skip},async t=>{
  const before={window:globalThis.window}
  globalThis.window={addEventListener(){}}
  t.after(()=>Object.assign(globalThis,before))
  const {Controls}=await import('../src/controls.js'),c=new Controls(()=>{})
  const on=driving=>!!aidsOf({driving},c.read()),pad=(stick,gas)=>({axes:[stick,0,0,0],buttons:Array.from({length:17},(_,i)=>({value:i===7?gas:0,pressed:false}))})
  assert.ok(on('auto'))
  c.pad=pad(0,.8);assert.ok(!on('auto')&&on('arcade'))
  // An idle pad on the desk leaves the keys in charge once they drive.
  c.pad=pad(.05,0);assert.ok(!on('auto'))
  c.keys.add('KeyW');assert.ok(on('auto')&&!on('simulation'))
  c.keys.clear()
  c.device='wheel';c.wheel={gas:0,brake:0,turn:.1,hand:0};c.keys.add('Space');assert.ok(!on('auto'))
  c.device='keyboard';c.wheel=null;c.keys.clear()
  c.touch={gas:1,brake:0,turn:.4,hand:false,buttons:false};assert.ok(on('auto')&&!on('simulation'))
  assert.equal(aidsOf({driving:'auto'},{simple:true}),aids)
  assert.equal(aidsOf({transmission:'auto'},{simple:true}),null)
})
test('a replay on Auto keeps the change from the keys to a pad',{skip},()=>{
  const v=start(cars[0],{}),tape=new RallyTape()
  for(let i=0;i<1500;i++)tape.advance(v,{...neutralInput(),gas:1,turn:i>500?1:0,simple:i<900},{driving:'auto'})
  const again=new TapeReader(tape).atTick(1500)
  for(const key of ['s','offset','yaw','u','v','rate'])assert.equal(again[key],v[key],key)
})
test('without a style the car drives in simulation, and the choice is in Settings, in Spanish',{skip},()=>{
  assert.deepEqual(settingsRows.find(([name])=>name==='driving')[2],['auto','simulation','arcade'])
  const run=settings=>{const v=start(cars[0],{u:15,gear:2});for(let i=0;i<240;i++)v.advance({...neutralInput(),turn:1,gas:1},settings);return [v.s,v.offset,v.rate]}
  assert.deepEqual(run({}),run({driving:'simulation'}))
  assert.equal(say('Driving style'),'Manejo')
})
