import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Quaternion,Vector3} from 'three'
import {own} from '../src/variant.js'
import {Seat,SplitRace,firstSeats,keepSeats,seatChoices,takeSeat} from '../src/split.js'
import {panes,splitDetail} from '../src/splitView.js'
import {splitScreen,splitPause,splitEnd} from '../src/splitMenu.js'
import {presets} from '../src/detail.js'
import {TyrePaths} from '../src/world/tyrePaths.js'
import {propMotion} from '../src/world/propMotion.js'
import {phrases} from '../src/spanish.js'
import {stages} from '../src/stages.js'
import {cars,firstCar} from '../src/cars/index.js'
import {driverInput} from '../tools/pilot.js'

const pad=(index,values={},axes=[0,0,0,0])=>({index,axes,buttons:Array.from({length:17},(_,i)=>({value:values[i]||0,pressed:!!values[i]}))})
const driving=target=>lane=>{lane.seat.read=()=>driverInput(lane.vehicle,target)}
function race(targets=[24,18],track=stages[0]){
  const controls={keys:new Set(),pads:[]}
  const made=new SplitRace({track,entries:targets.map((_,i)=>({car:firstCar,seat:new Seat(i?'right':'left',controls)}))})
  made.lanes.forEach((lane,i)=>driving(targets[i])(lane))
  while(!made.racing)made.count(.1)
  return made
}

test('two drivers never share a control',()=>{
  const two=[pad(0),pad(2)]
  assert.deepEqual(firstSeats([]),['left','right'])
  assert.deepEqual(firstSeats([pad(1)]),['keys','pad1'])
  assert.deepEqual(firstSeats(two),['pad0','pad2'])
  assert.deepEqual(takeSeat(['pad0','pad2'],0,'pad2',two),['pad2','pad0'])
  assert.deepEqual(takeSeat(['left','right'],0,'right',[]),['right','left'])
  assert.deepEqual(takeSeat(['left','right'],0,'keys',[]),['left','right'])
  assert.deepEqual(keepSeats(['pad0','keys'],[]),['left','right'])
  for(const pads of [[],[pad(0)],two])for(const a of seatChoices(pads))for(const b of seatChoices(pads))for(const who of [0,1])for(const next of seatChoices(pads)){
    const start=[a,b]
    if(keepSeats(start,pads)!==start)continue
    const seats=takeSeat(start,who,next,pads)
    assert.equal(keepSeats(seats,pads),seats,`${start} ${who} ${next} gave ${seats}`)
  }
})

test('each half of the keyboard and each gamepad moves only its own car',()=>{
  const controls={keys:new Set(['KeyW','KeyA','ArrowDown','Enter']),pads:[pad(0,{7:1}),pad(1,{6:.5},[.6,0,0,0])]}
  const [left,right,first,second]=['left','right','pad0','pad1'].map(kind=>new Seat(kind,controls))
  assert.deepEqual([left.read().gas,left.read().turn,left.read().brake,left.read().hand],[1,-1,0,false])
  assert.deepEqual([right.read().gas,right.read().turn,right.read().brake,right.read().hand],[0,0,1,true])
  assert.equal(first.read().gas,1);assert.equal(first.read().turn,0)
  assert.equal(second.read().brake,.5);assert.ok(second.read().analog)
  assert.equal(left.press('KeyE'),null);assert.equal(left.read().shift,1);assert.equal(left.read().shift,0)
  assert.equal(right.press('KeyE'),null);assert.equal(right.read().shift,0)
  assert.equal(left.press('KeyC'),'view');assert.equal(right.press('Backspace'),'recover')
  assert.equal(first.press(3,1),null);assert.equal(second.press(3,1),'recover')
  controls.pads=[]
  assert.equal(first.read().gas,0,'an unplugged gamepad lets go')
})

test('the faster driver leads, wins and is counted once',()=>{
  const r=race()
  assert.ok(r.lanes[0].vehicle.offset<0&&r.lanes[1].vehicle.offset>0)
  r.advance(30,{})
  assert.ok(r.gap(0)<0);assert.equal(r.gap(0),-r.gap(1))
  for(let i=0;i<6000&&!r.over;i++)r.advance(.1,{})
  assert.ok(r.over)
  const [a,b]=r.lanes.map(lane=>lane.result.time)
  assert.ok(a<b);assert.equal(r.winner,0);assert.deepEqual(r.wins,[1,0])
  assert.ok(Math.abs(r.gap(1)-(b-a))<1e-9)
  r.end();assert.deepEqual(r.wins,[1,0])
  assert.match(splitEnd(r),/Player 1 wins!/)
  r.reset();assert.equal(r.winner,null);assert.ok(!r.racing&&!r.over)
})

test('a recovery costs five seconds, and stopping early leaves a result',()=>{
  const r=race([20,20])
  r.advance(12,{})
  const before=r.gap(0)
  r.recover(r.lanes[0])
  assert.equal(r.lanes[0].vehicle.penalty,5)
  assert.ok(Math.abs(r.gap(0)-before-5)<.4)
  r.end()
  assert.equal(r.winner,null);assert.match(splitEnd(r),/Nobody finished/)
})

test('halves cover the screen, and two views cost less each',()=>{
  assert.deepEqual(panes(1921,1080,false).map(p=>[p.x,p.w]),[[0,960],[961,960]])
  const [top,bottom]=panes(1920,1080,true)
  assert.equal(top.y,540);assert.equal(bottom.y,0)
  const detail=splitDetail(presets.ultra)
  assert.equal(detail.effects,'medium');assert.equal(detail.plants,'medium');assert.equal(detail.reflections,'low');assert.equal(detail.textures,'full')
  assert.deepEqual(splitDetail(presets.minimum),presets.minimum)
})

test('tyre marks and debris stay with their own driver',()=>{
  const first=new TyrePaths(),second=first.twin()
  second.window.set(40,2);second.show()
  assert.equal(first.uniforms.tyrePaths.value,second.map);assert.equal(first.uniforms.trackWindow.value.x,40)
  first.show();assert.equal(first.uniforms.tyrePaths.value,first.map)
  const array=new Float32Array([1,2,3]),position={array,addUpdateRange(){}}
  const move=propMotion({objects:{7:{parts:[{mesh:{geometry:{attributes:{position}}},start:0,end:3}]}}})
  const body={q:new Quaternion(),origin:new Quaternion(),x:new Vector3(5,0,0),start:new Vector3()}
  move([],new Map([[7,body]]));assert.deepEqual([...array],[6,2,3])
  move([],new Map());assert.deepEqual([...array],[1,2,3])
})

test('the split screen speaks Spanish',{skip:!own},()=>{
  const html=splitScreen({stage:stages[0],stacked:true,cars:[firstCar,cars.find(car=>car!==firstCar)],seats:['left','pad0']})+splitPause(stages[0],true)
  for(const text of ['Split screen','Top and bottom','Keyboard, left half','End the race','Change cars','Multiplayer'])assert.ok(phrases[text],text)
  assert.match(html,/Gamepad 1/)
})
