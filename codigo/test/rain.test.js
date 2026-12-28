import {test} from 'node:test'
import assert from 'node:assert/strict'
import {WiperDrive} from '../src/wipers.js'
import {DropField} from '../src/cars/dacia1300/beads.js'
import {pivots,pivotY,lead,bladeAngle,sweepAngle,wipedInterval} from '../src/cars/dacia1300/linkage.js'

test('auto wiping responds to speed and rain, fast is continuous and off returns to park',()=>{
  const x=new WiperDrive(0)
  x.step(12,30)
  assert.equal(x.turns,0)
  assert.equal(x.cycle(),'Fast')
  x.step(.43,0)
  assert.ok(x.turns>.5&&x.turns<.6)
  assert.equal(x.strokes,2)
  assert.equal(x.cycle(),'Off')
  x.step(14,0)
  assert.equal(x.turns,1)
  assert.equal(x.strokes,2)
  assert.equal(x.running,false)
  const stopped=new WiperDrive(.45),moving=new WiperDrive(.45),soaked=new WiperDrive(.97)
  for(const [w,s] of [[stopped,0],[moving,25],[soaked,25]])w.step(20,s)
  assert.ok(soaked.turns>moving.turns&&moving.turns>stopped.turns)
})
test('speed-dependent wiper timing matches in large steps and at 120 Hz',()=>{
  const frame=new WiperDrive(.74),tick=new WiperDrive(.74)
  frame.step(24,16)
  for(let i=0;i<24*120;i++)tick.step(1/120,16)
  assert.ok(Math.abs(frame.turns-tick.turns)<1e-8)
  assert.equal(frame.strokes,tick.strokes)
})
test('both blades clear their actual curved paths including reversals between frames',()=>{
  for(const pivot of pivots)for(const t of [0,.17,.247,.5,.82,1]){
    const a=sweepAngle(t)
    for(const r of [.151,.46,.573,.58,.104]){
      const x=pivot+r*Math.cos(a)-lead*Math.sin(a),y=pivotY+r*Math.sin(a)+lead*Math.cos(a)
      const theta=bladeAngle(x,y,pivot)
      if(r>.574||r<.115)assert.equal(theta,-1)
      else assert.ok(Math.abs(a-theta)<1e-9)
    }
  }
  assert.equal(wipedInterval(.45,.56,{}).high,sweepAngle(.5))
  assert.equal(wipedInterval(.95,1.08,{}).low,sweepAngle(0))
})
test('windshield beads clear in the swept sector, return in rain and reset on a fresh stage',()=>{
  const field=new DropField()
  field.advance(.86,0,0,0,0)
  const amount=()=>field.drops.filter(d=>d.radius).length
  const initial=amount()
  assert.ok(initial>550)
  field.advance(.86,0,1,0,0)
  assert.ok(amount()<initial)
  assert.ok(amount()>0)
  for(const d of field.drops)if(d.radius)for(const a of [d.left,d.right])
    assert.ok(a<sweepAngle(0)||a>sweepAngle(.5))
  for(let i=1;i<=180;i++)field.advance(.86,i/60,1,60,2)
  assert.ok(amount()>initial)
  field.advance(.86,0,0,0,0)
  assert.equal(amount(),initial)
})
