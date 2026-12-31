import {test} from 'node:test'
import assert from 'node:assert/strict'
import {MapGestures,choose} from '../src/mapGestures.js'

function hands(){
  const log=[],map=Object.fromEntries(['drag','orbit','closer','twist'].map(name=>[name,(...a)=>log.push([name,...a])]))
  const g=new MapGestures({map:()=>map,free:target=>target!=='button',tap:(...a)=>log.push(['tap',...a]),hover(){},used(){}})
  const at=(id,x,y,more={})=>({pointerId:id,clientX:x,clientY:y,pointerType:'touch',button:0,type:'pointerup',...more})
  return {g,at,log,kinds:()=>[...new Set(log.map(([name])=>name))]}
}
test('a press that stays is a tap, and one that moves drags the map',()=>{
  const {g,at,log,kinds}=hands()
  g.down(at(1,100,100));g.move(at(1,103,101));g.up(at(1,103,101))
  assert.deepEqual(log,[['tap',100,100,true]])
  log.length=0
  g.down(at(1,100,100));g.move(at(1,140,100));g.up(at(1,140,100))
  assert.deepEqual(kinds(),['drag'])
  log.length=0
  g.down(at(1,5,5,{target:'button'}));g.move(at(1,90,5));g.up(at(1,90,5))
  assert.equal(log.length,0)
})
test('the right button turns the map',()=>{
  const {g,at,kinds}=hands(),mouse={pointerType:'mouse',button:2}
  g.down(at(1,100,100,mouse));g.move(at(1,140,120,mouse));g.up(at(1,140,120,mouse))
  assert.deepEqual(kinds(),['orbit'])
})
test('two fingers pinch and twist, or tilt when they slide together',()=>{
  let {g,at,log,kinds}=hands()
  g.down(at(1,100,100));g.down(at(2,200,100))
  for(let i=1;i<9;i++){g.move(at(1,100-5*i,100));g.move(at(2,200+5*i,100))}
  g.up(at(1,60,100));g.up(at(2,240,100))
  assert.ok(log.filter(([name])=>name==='closer').reduce((sum,[,step])=>sum+step,0)<-.3,'apart is closer')
  assert.ok(!kinds().includes('orbit')&&!kinds().includes('tap'))
  ;({g,at,log,kinds}=hands())
  g.down(at(1,100,100));g.down(at(2,200,100))
  for(let i=1;i<9;i++){g.move(at(1,100,100+5*i));g.move(at(2,200,100+5*i))}
  assert.deepEqual(kinds(),['orbit'])
})
test('a road with several stages hands them out in turn',()=>{
  const [a,b,c,d]=['a','b','c','d']
  assert.equal(choose([b,a],[a,b,c],c),a)
  assert.equal(choose([b,a],[a,b,c],a),b)
  assert.equal(choose([b,a],[a,b,c],b),a)
  assert.equal(choose([d],[a,b,c],a),d,'another zone')
  assert.equal(choose([],[a],a),null)
})
test('a drag may begin on a pin, and then does not press it',()=>{
  const {g,at,kinds,log}=hands(),pin={closest:()=>true}
  let stopped=0
  const click={stopPropagation(){stopped++},preventDefault(){}}
  g.down(at(1,100,100,{target:pin}));g.up(at(1,100,100));g.click(click)
  assert.equal(log.length+stopped,0,'the pin answers its own click')
  g.down(at(1,100,100,{target:pin}));g.move(at(1,150,100));g.up(at(1,150,100));g.click(click)
  assert.deepEqual([kinds(),stopped],[['drag'],1])
})
