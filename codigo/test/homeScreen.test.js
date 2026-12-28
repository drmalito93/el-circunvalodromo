import test from 'node:test'
import assert from 'node:assert/strict'
import {packProgress,unpackProgress,homeScreenPanel} from '../src/homeScreen.js'
import {phrases} from '../src/spanish.js'

const storage=(items={})=>{
  const map=new Map(Object.entries(items))
  return {map,get length(){return map.size},key:i=>[...map.keys()][i],getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)}
}
test('progress travels to the Home Screen once, without the ghosts',()=>{
  const pilot='{"token":"ab","name":"Muñoz ñ"}',times='{"circunvalar-r1":{"time":201.5,"splits":[60,130]}}'
  const hash=packProgress(storage({'dr.v1.pilot':pilot,'dr.v1.times.renault4':times,'dr.v1.line.renault4.circunvalar-r1':'{"points":"x"}','dr.v1.loading':'stage','other':'{}'}))
  assert.match(hash,/^#progreso=[\w-]+$/)
  const phone=storage()
  assert.equal(unpackProgress(hash,phone),true)
  assert.deepEqual([...phone.map.keys()].sort(),['dr.v1.moved','dr.v1.pilot','dr.v1.times.renault4'])
  assert.equal(phone.getItem('dr.v1.pilot'),pilot)
  assert.equal(phone.getItem('dr.v1.times.renault4'),times)
  phone.setItem('dr.v1.pilot','{"name":"new"}')
  assert.equal(unpackProgress(hash,phone),false)
  assert.equal(phone.getItem('dr.v1.pilot'),'{"name":"new"}')
})
test('progress never replaces what is already saved, and a broken address does nothing',()=>{
  const phone=storage({'dr.v1.settings':'{"language":"en"}'})
  assert.equal(unpackProgress('#progreso=%%%',phone),false)
  unpackProgress(packProgress(storage({'dr.v1.settings':'{"language":"es"}'})),phone)
  assert.equal(phone.getItem('dr.v1.settings'),'{"language":"en"}')
})
test('the instructions are available in Spanish',()=>{
  for(const [,text] of homeScreenPanel().matchAll(/>([^<>]*[a-z][^<>]*)</g))assert.ok(phrases[text],text)
})
