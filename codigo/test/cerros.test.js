import test from 'node:test'
import assert from 'node:assert/strict'
import {hillStages} from '../src/stages.js'
import {cars,firstCar} from '../src/cars/index.js'
import {Vehicle} from '../src/physics.js'
import {driverInput} from '../tools/pilot.js'
import {build} from './stageWorld.js'
import {crown} from '../src/surface.js'

// Run with VITE_STAGE=circunvalar. One stage alone: --test-name-pattern=choachi-3
hillStages.forEach((track,at)=>test(track.id,async t=>{
  const world=build(track)

  await t.test(track.id+': the cars finish on autopilot without touching anything',()=>{
    // The survey driver cannot thread the longest cars through the hairpins.
    const others=cars.filter(car=>car!==firstCar&&!/camabaja|dart|captiva|buseta|p300|c70|international|sitp|h[ií]brido|hilux|cruiser 78/i.test(car.name))
    for(const car of [firstCar,others[at%others.length]]){
      const v=new Vehicle(track,car.dynamics,undefined,world.course)
      for(let i=0;i<120*Math.max(1500,track.length/9)&&!v.finished&&!v.retired&&!v.impactCount;i++)v.advance(driverInput(v,13))
      assert.equal(v.impactCount,0,`${car.name} touched something at ${v.s}, ${v.offset}`)
      assert.equal(v.finished,true,car.name)
    }
  })

  await t.test(track.id+': the carriageway is clear, and its surface is the one drawn',()=>{
    for(const o of world.course.objects){
      const q=world.nearest(o.x,o.z),y=track.sample(q.s).y
      if(q.s<=0||q.s>=track.length||o.y>y+4||o.y+o.h<y+.12)continue
      assert.ok(q.d>track.edge(q.s,q.lateral)-.35,`object at ${q.s}, ${q.lateral}`)
    }
    let rough=0,bare=0,steps=0
    for(let s=0;s<track.length;s+=3){
      const p=track.sample(s)
      for(const d of [-p.left+.4,0,p.right-.4]){
        const x=p.x+Math.cos(p.heading)*d,z=p.z+Math.sin(p.heading)*d
        // The concrete gutters count as road.
        if(!world.survey.paved(x,z)){bare++;continue}
        const gap=Math.abs(world.ground(x,z)-p.y-p.bank*d-crown(d))
        // A corner may cut across a kerb at its very edge.
        assert.ok(d||gap<.15,`step of ${gap} at ${s}`)
        if(gap>.3)steps++
        if(gap>.16)rough++
      }
    }
    assert.ok(steps<8,`${steps} steps`)
    assert.ok(bare<8,`${bare} spots off the road`)
    assert.ok(rough<track.length*.01,`${rough} uneven spots`)
  })

  await t.test(track.id+': nobody stands on the road',()=>{
    const {groups,people}=world.course.crowd
    for(const {group,home} of people){
      const {x,z}=groups[group].nodes[home]
      assert.ok(!world.survey.traffic(x,z))
    }
  })
}))
