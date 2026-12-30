import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Spool,settled} from '../src/turbo.js'
import {penixTurbo} from '../src/cars/bogota/turbos.js'

test('the turbo builds with revs and pedal, lags behind them and lets go at once',()=>{
  assert.equal(settled(penixTurbo,0,1),0)
  assert.ok(settled(penixTurbo,900,0)<-.5,'vacuum at idle')
  assert.equal(settled(penixTurbo,5000,1),penixTurbo.peak)
  const spool=new Spool(penixTurbo)
  let t=0
  const go=(seconds,rpm,gas)=>{for(const end=t+seconds;t<end;t+=1/60)spool.follow(t,rpm,gas);return spool.bar}
  assert.ok(go(1,3500,0)<-.5)
  const early=go(.4,3500,1)
  assert.ok(early<.75*penixTurbo.peak,'lag')
  assert.ok(go(3,3500,1)>.98*penixTurbo.peak)
  assert.ok(go(.3,3500,0)<-.4)
  // Paused, the clock and the needle hold still.
  const held=spool.bar,clock=spool.clock
  for(let i=0;i<60;i++)spool.follow(clock,3500,1)
  assert.equal(spool.bar,held)
})
