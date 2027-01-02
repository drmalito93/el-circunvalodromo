import test from 'node:test'
import assert from 'node:assert/strict'
import {keys,typeKey,stepKey,longest,nameScreen,keyPlace} from '../src/vrName.js'

const at=act=>keys.findIndex(([key])=>key===act)
const write=(...acts)=>acts.reduce(typeKey,'')
test('a nickname comes out with its capitals, and never too long',()=>{
  assert.equal(write('type:J','type:U','type:A','type:N','space','space','type:M'),'Juan M')
  assert.equal(write('space','type:Ñ','type:Ñ','erase'),'Ñ')
  assert.equal(write(...Array(40).fill('type:A')).length,longest)
})
test('the stick reaches every key and always stays on the keyboard',()=>{
  const seen=new Set([0]),next=[0]
  while(next.length){
    const from=next.pop()
    for(const code of ['ArrowUp','ArrowDown','ArrowLeft','ArrowRight']){
      const to=stepKey(from,code)
      assert.ok(keys[to],`${keys[from]} ${code}`)
      if(!seen.has(to)){seen.add(to);next.push(to)}
    }
  }
  assert.equal(seen.size,keys.length)
  assert.equal(stepKey(at('type:P'),'ArrowRight'),at('type:Q'))
  assert.equal(stepKey(at('type:Z'),'ArrowDown'),at('space'))
  assert.equal(stepKey(at('send'),'ArrowRight'),at('space'))
})
test('keys do not overlap, and the name on the page is plain text',()=>{
  const spots=new Set()
  keys.forEach((_,i)=>{const {x,y,wide}=keyPlace(i);for(let k=0;k<wide;k++){assert.ok(!spots.has(`${x+k},${y}`));spots.add(`${x+k},${y}`)}})
  assert.ok(!nameScreen('<img>','','').includes('<img>'))
})
