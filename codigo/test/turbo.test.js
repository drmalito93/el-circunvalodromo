import {test} from 'node:test'
import assert from 'node:assert/strict'
import {BlowOff,Spool,settled} from '../src/turbo.js'
import {penixTurbo} from '../src/cars/bogota/turbos.js'
import {bogota} from '../src/cars/bogota/index.js'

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

test('the blow-off valve blows once per lift, only with pressure in the pipe',()=>{
  const spool=new Spool(penixTurbo),valve=new BlowOff(penixTurbo),dt=1/60
  let t=0
  const go=(seconds,rpm,gas)=>{
    const blows=[]
    for(let i=0;i<seconds*60;i++){
      const pedal=typeof gas==='function'?gas(i*dt):gas,before=spool.bar
      const force=valve.step(Math.max(before,spool.follow(t+=dt,rpm,pedal)),pedal,dt)
      if(force)blows.push(force)
    }
    return blows
  }
  assert.deepEqual(go(1,900,0),[],'idling')
  assert.deepEqual(go(3,4500,1),[],'pulling')
  const full=go(1,4500,0)
  assert.equal(full.length,1);assert.ok(full[0]>.9)
  // A quick change of gear lets go of the pedal for a fifth of a second.
  go(3,5000,1);assert.equal(go(.2,5000,0).length,1)
  // Below the speed where it builds there is nothing to let out.
  go(1,1400,0);go(2,1400,1);assert.deepEqual(go(1,1400,0),[])
  go(3,4500,1);assert.deepEqual(go(3,4500,t=>Math.max(0,1-t/2.5)),[],'eased off slowly')
})
test('only the red Sentra has a blow-off valve',()=>{
  assert.deepEqual(bogota.filter(car=>car.sound.turbo?.blowOff).map(car=>car.id),['nissan-sentra-coupe'])
})
