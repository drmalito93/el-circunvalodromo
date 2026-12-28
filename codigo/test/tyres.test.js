import test from 'node:test'
import assert from 'node:assert/strict'
import {Vehicle,neutralInput,stepSize} from '../src/physics.js'
import {cars} from '../src/cars/index.js'
import {stages} from '../src/stages.js'
import {resolveVerge,vergeMaterial} from '../src/edges.js'

const spec=cars[0].dynamics
const straight={width:70,length:10000,surface:'asphalt',splits:[],sample:()=>({bank:0,slope:0,curvature:0})}
const flat=(wetness=0,surface='asphalt')=>new Vehicle({...straight,surface},spec,{rain:0,wetness})
const input=opt=>({...neutralInput(),...opt})
function run(v,n,opt){
  const controls=input(opt)
  for(let i=0;i<n;i++)v.advance(controls)
}

test('braking from 100 km/h depends on moisture and surface, not graphics settings',()=>{
  function stop(wet,surface,quality){
    const v=flat(wet,surface)
    v.u=100/3.6;v.gear=4
    for(let i=0;i<1200&&v.u>0;i++)
      v.advance(input({brake:1}),{quality})
    assert.equal(v.speed,0)
    return v.s
  }
  const dry=stop(0,'asphalt','high'),wet=stop(1,'asphalt','high'),loose=stop(1,'gravel','high')
  assert.ok(dry>40&&wet>dry+5&&loose>wet+5&&loose<90)
  assert.equal(stop(1,'asphalt','low'),wet)
})
test('outside wheels load up and inside front takes a tighter line in a turn',()=>{
  const v=flat()
  v.u=14;v.gear=2
  run(v,84,{turn:.6,analog:true,gas:.3})
  const [lf,lr,rf,rr]=v.tyres
  assert.ok(lf.load>rf.load&&lr.load>rr.load)
  assert.ok(rf.angle>lf.angle&&lf.angle>0&&lr.angle===0&&rr.angle===0)
  assert.ok(v.roll<0&&v.rate>0)
  assert.ok(lf.speed>rf.speed)
  for(const t of v.tyres)assert.ok(Math.hypot(t.fx,t.fy)<=t.load*t.grip+.001)
})
test('the handbrake locks only the rear axle, raising yaw and scrub on the same input',()=>{
  function turn(hand){
    const v=flat()
    v.u=18;v.gear=3
    run(v,30,{turn:1})
    run(v,36,{turn:1,hand})
    return v
  }
  const grip=turn(false),slide=turn(true)
  assert.ok(slide.rate>grip.rate*1.6)
  assert.ok(slide.lockup>.8&&slide.scrub>grip.scrub)
  assert.ok(slide.tyres[0].speed>7&&slide.tyres[2].speed>7)
  assert.equal(slide.tyres[1].speed,0)
  assert.equal(slide.tyres[3].speed,0)
})
test('water gathers unevenly under the four contact patches and dries with the stage',()=>{
  const track=stages[1]
  function moisture(wetness){
    const v=new Vehicle(track,spec,{rain:wetness,wetness})
    v.u=13;v.gear=2
    let peak=0,difference=0
    for(let i=0;i<530;i++){
      v.advance(input({gas:.43}))
      peak=Math.max(peak,v.puddle)
      difference=Math.max(difference,Math.abs(v.waterByWheel[0]-v.waterByWheel[2]))
    }
    return {peak,difference}
  }
  const {peak,difference}=moisture(1)
  assert.ok(peak>.25&&difference>.32)
  assert.deepEqual(moisture(0),{peak:0,difference:0})
})
test('verge glances dissipate energy with a yaw impulse, without a camera snap',()=>{
  const v=new Vehicle(stages[0],spec)
  v.s=115;v.offset=-4.5;v.yaw=-.155;v.u=18
  assert.equal(vergeMaterial(v,-1),'steel')
  const before=v.yaw
  const energy=()=>spec.mass*(v.u**2+v.v**2)+spec.inertia*v.rate**2
  const previous=energy()
  resolveVerge(v,stepSize)
  assert.ok(v.rate>0&&v.impact>.1&&v.scrape>0)
  assert.equal(v.hitSide,-1)
  assert.equal(v.yaw,before)
  assert.ok(energy()<previous)
  assert.equal(vergeMaterial(v,1),'rock')
})
test('repeated hard changes of direction keep all wheel and chassis states finite',()=>{
  for(const track of stages){
    const v=new Vehicle(track,spec)
    for(let i=0;i<2400;i++){
      const x=v.field?.x,z=v.field?.z
      v.advance(input({gas:i%511<390?1:0,brake:i%511>473?1:0,turn:Math.sin(i*.009),hand:i%1075>997}))
      assert.ok(Number.isFinite(v.s+v.yaw+v.v+v.rate+v.rpm+v.heave+v.pitch+v.roll))
      assert.ok(Number.isFinite(v.offset))
      if(v.field){
        assert.ok(Number.isFinite(v.field.y+v.field.x+v.field.z))
        if(x!==undefined)assert.ok(Math.hypot(v.field.x-x,v.field.z-z)<.59)
      }
      for(const wheel of v.tyres){
        // A wheel may unload over a crest. It must generate no tyre force until contact.
        assert.ok(wheel.load>=0&&Number.isFinite(wheel.speed+wheel.spin+wheel.load+wheel.fx+wheel.fy))
        if(wheel.load===0){
          assert.equal(wheel.normal,0)
          assert.equal(Math.hypot(wheel.fx,wheel.fy),0)
        }
      }
    }
  }
})
