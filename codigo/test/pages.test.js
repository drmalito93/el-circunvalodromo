import test from 'node:test'
import assert from 'node:assert/strict'
import {oneByOne} from '../src/circunvalar/pages.js'

const tick=()=>new Promise(resolve=>setTimeout(resolve,1))
// Counts how many pages are open, across every list that loads at once.
function phoneMemory(){
  const seen={open:0,most:0}
  return {seen,fetched:async url=>{await tick();if(url==='missing')throw Error('HTTP 404');return url},
    open:async url=>{seen.most=Math.max(seen.most,++seen.open);await tick();return {url,close(){seen.open--}}}}
}

test('a phone holds one page of textures open at a time',async()=>{
  const memory=phoneMemory(),used=[]
  await Promise.all([['a0','a1','a2'],['b0','b1'],['h0','h1','h2']].map(list=>
    oneByOne(list,(picture,i)=>used.push(picture.url+':'+i),memory)))
  assert.deepEqual(used.sort(),['a0:0','a1:1','a2:2','b0:0','b1:1','h0:0','h1:1','h2:2'])
  assert.deepEqual(memory.seen,{open:0,most:1})
})

test('a page that does not arrive is reported and holds nobody up',async()=>{
  const memory=phoneMemory(),used=[]
  const broken=oneByOne(['a0','missing'],picture=>used.push(picture.url),memory)
  const other=oneByOne(['b0'],picture=>used.push(picture.url),memory)
  await assert.rejects(broken,/404/)
  await other
  assert.deepEqual(used,['a0','b0'])
  assert.equal(memory.seen.open,0)
})
