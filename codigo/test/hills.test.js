import test from 'node:test'
import assert from 'node:assert/strict'
import {hillStages} from '../src/stages.js'
import {zoneOf} from '../src/circunvalar/zones.js'
import {cars,firstCar} from '../src/cars/index.js'
import {Vehicle} from '../src/physics.js'
import {crown,groundAt} from '../src/surface.js'
import {driverInput} from '../tools/pilot.js'
import {build} from './stageWorld.js'

// The time trial in the Cerros Orientales. Run with VITE_STAGE=circunvalar.
// Buses and trucks run wide of the hairpins of the narrow lanes with this driver,
// so they are left out here, as in cerros.test.js.
const others=cars.filter(car=>car!==firstCar&&!(car.dynamics.halfLength>2.7))
hillStages.filter(t=>zoneOf(t)>=0).forEach((track,i)=>test(track.name,async t=>{
  // The driver doesn't allow for the grade, so the narrow lane is taken slowly,
  // and so is a loose descent of over 5%, where it would run wide of the bends.
  const world=build(track),pace=v=>track.width<5?12:v.track.sample(v.s+15).slope<-.05&&groundAt(track,v.s+15).loose>.3?14:20
  await t.test('finishes on autopilot without touching anything',()=>{
    for(const car of [firstCar,others[i%others.length]]){
      const v=new Vehicle(track,car.dynamics,undefined,world.course)
      for(let k=0;k<120*Math.max(1200,track.length/15)&&!v.finished&&!v.retired;k++)v.advance(driverInput(v,pace(v)))
      assert.equal(v.finished,true,`${car.name} stopped at ${v.s}`)
      assert.equal(v.impactCount,0,car.name)
    }
  })
  await t.test('nothing stands in the road, and its surface is the one drawn',()=>{
    for(const o of world.course.objects){
      const q=world.nearest(o.x,o.z),y=track.sample(q.s).y
      if(q.s<=0||q.s>=track.length||o.y>y+4||o.y+o.h<y)continue
      assert.ok(q.d>track.edge(q.s,q.lateral)-.35,`object at ${q.s}, ${q.lateral}`)
    }
    let steps=0,bare=0,n=0
    for(let s=-20;s<=track.length+20;s+=2){
      const p=track.sample(s)
      for(const d of [-1.5,-.75,0,.75,1.5]){
        const x=p.x+Math.cos(p.heading)*d,z=p.z+Math.sin(p.heading)*d
        n++
        if(!world.survey.traffic(x,z))bare++
        else if(Math.abs(world.ground(x,z)-p.y-p.bank*d-crown(d))>=.12)steps++
      }
    }
    assert.ok(bare<n*.01,`${bare} of ${n} spots off the road`)
    assert.ok(steps<n*.01,`${steps} of ${n} spots with a step`)
  })
}))
