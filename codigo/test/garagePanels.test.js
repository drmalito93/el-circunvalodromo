import test from 'node:test'
import assert from 'node:assert/strict'
import {GaragePanels} from '../src/garagePanels.js'
import {cars,stepLivery} from '../src/cars/index.js'
import {controlsFooter,paintReadout} from '../src/menus.js'
import {surfaceGrain} from '../src/cars/dacia1300/cargoSurfaces.js'

test('cargo surfaces can be rebuilt and disposed independently without changing the grain',()=>{
  const leather=surfaceGrain('leather'),paper=surfaceGrain('paper'),copy=surfaceGrain('leather')
  assert.notEqual(leather.image.data,copy.image.data)
  assert.deepEqual(leather.image.data,copy.image.data)
  assert.notDeepEqual(leather.image.data,paper.image.data)
  assert.equal(leather.image.data.length,leather.image.width*leather.image.height*4)
  for(const map of [leather,paper,copy])map.dispose()
})
test('landing exactly on the latch delay plays a single release and an early cancellation re-arms it',()=>{
  const rig=new GaragePanels(),events=[]
  const step=t=>rig.advance(t,sound=>events.push(sound))
  rig.select(8)
  step(.035)
  rig.toggle()
  step(.03)
  assert.equal(rig.pose.gate,0)
  rig.toggle()
  step(.075)
  assert.equal(rig.pose.gate,0)
  step(.001)
  assert.ok(rig.pose.gate>0)
  assert.deepEqual(events,['liftHatch','liftHatch'])
})

test('the garage dial wraps in both directions, keeps records and is hidden on single-finish cars',()=>{
  for(const entry of cars){
    let car=entry
    const footer=controlsFooter('garage',false,car)
    assert.equal(footer.includes('aria-label="Previous livery"'),car.liveries.length>1)
    assert.equal(footer.includes('aria-label="Next livery"'),car.liveries.length>1)
    for(const paint of entry.liveries){
      assert.equal(car.livery,paint)
      assert.ok(paintReadout(car).includes(paint.name))
      assert.equal(stepLivery(stepLivery(car,-1),1),car)
      // Only a version with another engine drives differently, on the same chassis.
      if(paint.swap)assert.deepEqual([car.dynamics.mass,car.dynamics.wheelbase],[entry.dynamics.mass,entry.dynamics.wheelbase])
      else assert.equal(car.dynamics,entry.dynamics)
      car=stepLivery(car,1)
    }
    assert.equal(car,entry)
  }
})
test('one audible release per opening and one closure at the catch, including a reversal halfway',()=>{
  for(const [angle,name,prop] of [[6,'Bonnet','open'],[8,'Hatch','gate']]){
    for(const hz of [29,60,144]){
      const rig=new GaragePanels(),events=[]
      const run=seconds=>{
        for(let i=0;i<Math.round(seconds*hz);i++)rig.advance(1/hz,cue=>events.push(cue))
      }
      rig.select(angle)
      rig.advance(0,()=>assert.fail('silent on redraw'))
      run(.35)
      const raised=rig.pose[prop]
      assert.ok(raised>0&&raised<1)
      rig.toggle()
      run(.085)
      const falling=rig.pose[prop]
      assert.ok(falling>0&&falling<raised)
      rig.toggle()
      assert.equal(rig.pose[prop],falling)
      run(2)
      assert.equal(rig.pose[prop],1)
      assert.deepEqual(events,['lift'+name])
      rig.select(2)
      run(.21)
      assert.ok(rig.pose[prop]>0&&rig.pose[prop]<1)
      assert.equal(events.length,1)
      run(2)
      assert.deepEqual(events,['lift'+name,'shut'+name])
      assert.deepEqual(rig.pose,{gate:0,open:0,inspection:false})
    }
  }
})
test('an immediate camera cut cancels an unstarted lift, and one moving panel can pass the other',()=>{
  const rig=new GaragePanels(),sounds=[]
  const advance=dt=>rig.advance(dt,cue=>sounds.push(cue))
  rig.select(8)
  rig.select(5)
  advance(2)
  assert.deepEqual(sounds,[])
  rig.select(6)
  advance(1.2)
  rig.select(8)
  advance(.22)
  assert.ok(rig.pose.gate>0&&rig.pose.open>0)
  advance(.6)
  assert.equal(rig.pose.open,0)
  assert.deepEqual(sounds,['liftBonnet','liftHatch','shutBonnet'])
  rig.toggle()
  advance(1)
  assert.equal(sounds.at(-1),'shutHatch')
})
