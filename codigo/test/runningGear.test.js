import test from 'node:test'
import assert from 'node:assert/strict'
import {cars} from '../src/cars/index.js'
import {neutralInput,stepSize,Vehicle} from '../src/physics.js'
import {weigh} from '../src/mass.js'
import {forkVehicle} from '../src/replay.js'
import {supportForce,touring} from '../src/runningGear.js'
import {heatWheel} from '../src/rubber.js'
import {tyreForces} from '../src/tyres.js'
import {WheelFeedback} from '../src/feedback.js'

const plane={y:0,bank:0,slope:0,curvature:0}
const track={surface:'asphalt',length:1e4,width:30,sample:()=>plane,splits:[]}
const make=(idx=0)=>new Vehicle(track,cars[idx].dynamics)
const step=(v,n,opts={})=>{
  const ctrl={...neutralInput(),...opts}
  for(let i=0;i<n;i++)v.advance(ctrl)
}

test('loaded centre of gravity depends on engine, fuel behind the axle and two occupants',()=>{
  const empty=weigh('standard',0,0),full=weigh('standard',50,0)
  assert.equal(empty.mass,860)
  assert.ok(Math.abs(full.frontShare-525/900)<1e-10)
  assert.ok(full.cgZ>empty.cgZ&&full.inertia>empty.inertia)
  const [base,short,swap]=cars.map(c=>c.dynamics)
  assert.ok(short.frontShare>swap.frontShare&&swap.frontShare>base.frontShare)
  assert.ok(base.mass>1000&&base.mass<1050)
  const v=make()
  step(v,1)
  const f=v.tyres.map(t=>t.load)
  assert.ok(Math.abs(f.reduce((a,b)=>a+b)-base.mass*9.81)<1e-7)
  assert.equal(f[0],f[2]);assert.equal(f[1],f[3])
  assert.ok(Math.abs((f[0]+f[2])/(base.mass*9.81)-base.frontShare)<1e-10)
  const initial=v.spec.mass,before=forkVehicle(v)
  step(v,880,{gas:1})
  assert.ok(v.spec.mass<before.spec.mass&&v.spec.frontShare>before.spec.frontShare)
  assert.equal(before.spec.mass,initial)
  assert.equal(base.mass,make().spec.mass)
  assert.notEqual(before.ride,v.ride)
})
test('braking transfers load through the nose, then unloads the fronts on release',()=>{
  const v=make()
  v.u=25;v.gear=4
  step(v,115,{brake:.7})
  const [front,rear]=v.tyres
  assert.ok(front.normal>1.17&&rear.normal<.75)
  assert.ok(front.rotor>rear.rotor&&rear.rotor>rear.ambient+10)
  assert.ok(v.view.pitch<-.018&&front.compression>0&&rear.compression<0)
  step(v,39)
  assert.ok(front.normal<1.09&&rear.normal>.91)
  const temp=front.rotor
  v.recover(110)
  assert.equal(v.tyres[0].rotor,temp)
})
test('the rear hubs follow one tilting beam while the front corners travel independently',()=>{
  const road={...track,potholes:[{s:12,d:.656,b:.51,a:.33,depth:.083}]}
  const v=new Vehicle(road,cars[0].dynamics)
  v.u=16;v.gear=2
  let twist=0,front=0,kick=0,air=0
  for(let i=0;i<200;i++){
    step(v,1)
    const [fl,rl,fr,rr]=v.tyres
    assert.equal(rl.camber,rr.camber)
    assert.equal(rr.camber,Math.atan2(v.wheelDrop[3]-v.wheelDrop[1],v.spec.track))
    front=Math.max(front,Math.abs(fl.camber-fr.camber))
    twist=Math.max(twist,Math.abs(rr.camber))
    kick=Math.max(kick,Math.abs(v.feedback))
    for(const t of v.tyres)if(!t.load){
      air++
      assert.equal(t.fx,0);assert.equal(t.fy,0)
    }
  }
  assert.ok(twist>.012&&front>.015&&kick>.2&&air>1)
})
test('dampers resist rebound more than compression and travel stops stiffen',()=>{
  const f=(t,u)=>supportForce(t,u,touring.front,touring)
  assert.ok(-f(0,-.2)>f(0,.2))
  assert.ok(f(.102,0)-f(.072,0)>3*f(.03,0))
  assert.ok(f(-.132,0)<4*f(-.03,0))
})
test('a tyre must travel to build up lateral force and then relax when steering unwinds',()=>{
  const v=make()
  v.u=17;v.gear=3;v.steer=.036
  const side=()=>tyreForces(v,false,plane,stepSize).lat
  const initial=side()
  for(let i=0;i<32;i++)side()
  const settled=side()
  assert.ok(initial>0&&initial<settled*.6)
  v.steer=0
  const remaining=side()
  assert.ok(remaining>.25*settled&&remaining<settled)
  for(let i=0;i<36;i++)side()
  assert.ok(Math.abs(side())<1e-5)
})
test('a locked tyre scrubs the tread, rotating brakes heat up, fade and cool in air',()=>{
  const [disc,skid]=make().tyres
  for(const t of [disc,skid])Object.assign(t,{vx:26,vy:0,load:2520})
  disc.speed=26;disc.brakeWork=56000
  skid.slipWork=56000
  for(let i=0;i<2030;i++){heatWheel(disc,stepSize);heatWheel(skid,stepSize)}
  assert.ok(disc.rotor>322&&disc.fade>0&&skid.rotor<40)
  assert.ok(skid.skin>disc.skin+20&&skid.compound<disc.compound)
  assert.ok(skid.pressure>skid.nominal&&skid.wear>disc.wear)
  disc.brakeWork=0
  const hot=disc.rotor
  for(let i=0;i<5400;i++)heatWheel(disc,stepSize)
  assert.ok(disc.rotor<hot-100&&disc.fade===0)
})
test('haptics throttle calls, respect the setting and gracefully skip unavailable pads',()=>{
  const v=make(),feedback=new WheelFeedback(),events=[]
  const pad={vibrationActuator:{playEffect:(id,e)=>events.push([id,e]),reset:()=>events.push('stop')}}
  v.impact=1
  feedback.input(undefined,v,1,1);feedback.input({},v,1,1)
  feedback.input(pad,v,0,1);feedback.input(pad,v,.65,1);feedback.input(pad,v,1,8)
  feedback.clear()
  assert.equal(events.length,2)
  assert.equal(events[0][0],'dual-rumble')
  assert.ok(events[0][1].strongMagnitude>events[0][1].weakMagnitude)
  assert.equal(events[1],'stop')
})
