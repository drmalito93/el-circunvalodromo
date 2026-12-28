import {test} from 'node:test'
import assert from 'node:assert/strict'
import {presets,detailChoices,detailFor,detailOf,strained,pixelBudget,plantReach,sceneReach,blockReach} from '../src/detail.js'
import {FrameBudget} from '../src/graphics.js'

test('every preset only uses levels offered in the menu and each level is defined',()=>{
  for(const detail of Object.values(presets)){
    assert.deepEqual(Object.keys(detail).sort(),Object.keys(detailChoices).sort())
    for(const [name,level] of Object.entries(detail))assert.ok(detailChoices[name].includes(level),name+' '+level)
  }
  for(const level of detailChoices.resolution)
    for(const table of [pixelBudget,plantReach,sceneReach,blockReach])assert.ok(table[level]>0,level)
})

test('Custom keeps valid choices, and Auto gives up scenery before the preset',()=>{
  assert.deepEqual(detailFor('custom',{plants:'ultra',shadows:'nonsense'}),{...presets.high,plants:'ultra'})
  assert.deepEqual(detailFor('auto'),presets.high)
  assert.deepEqual(detailFor('auto',null,2),presets.high)
  assert.deepEqual(detailFor('auto',null,3),presets.low)
  assert.equal(strained(presets.high,1).plants,'medium')
  assert.equal(strained(presets.high,2).distance,'low')
  assert.equal(strained(presets.high,2).shadows,presets.high.shadows)
  assert.equal(detailOf('low'),presets.low)
})

test('the frame budget reports strain only after running out of resolution steps',()=>{
  const budget=new FrameBudget(),run=(n,dt)=>{for(let i=0;i<n;i++)budget.observe(dt)}
  run(120,1/55)
  assert.equal(budget.short,0)
  run(600,1/25)
  assert.equal(budget.step,4)
  assert.ok(budget.short>2)
  run(100,1/90)
  assert.equal(budget.short,0)
})
