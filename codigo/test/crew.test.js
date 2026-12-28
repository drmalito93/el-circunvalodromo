import {test} from 'node:test'
import assert from 'node:assert/strict'
import {routePage} from '../src/cars/dacia1300/roadbook.js'
import {paceNotes} from '../src/stages.js'
import {stepSize,neutralInput} from '../src/physics.js'
// Use the same meshes as the WebGL cabin. The 2D context is a stand-in for
// lettering only, with the dimensions and transform hierarchy left intact.
import * as T from 'three'
import {createExterior} from '../src/cars/dacia1300/exterior.js'
import {profiles} from '../src/cars/coachworks/profiles.js'
import {strike} from '../src/damage.js'
import {createCockpit} from '../src/cars/dacia1300/cockpit.js'
import {gate,steeringGrip} from '../src/cars/dacia1300/movements.js'
import {armPose} from '../src/cars/dacia1300/driver.js'
import {Vehicle} from '../src/physics.js'
import {cars} from '../src/cars/index.js'
import {stages} from '../src/stages.js'
const noop=()=>{}
const paint=new Proxy({
  createLinearGradient:()=>({addColorStop:noop}),
  createRadialGradient:()=>({addColorStop:noop}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
  getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
  measureText:()=>({width:63})
},{get:(obj,key)=>obj[key]??noop})
const previous=globalThis.document
globalThis.document={createElement:()=>({getContext:()=>paint})}
const cab=createCockpit()
if(previous)globalThis.document=previous;else delete globalThis.document
const by=name=>cab.scene.getObjectByName(name)
const bounds=o=>new T.Box3().setFromObject(o,true),V=T.Vector3
const car=new Vehicle(stages[0],cars[0].dynamics)
const stage={...car.view,track:car.track,s:0,occupied:true,shoulder:true}
cab.update(stage)

const near=(x,target,tol=1e-6)=>assert.ok(Math.abs(x-target)<=tol,`${x} vs ${target}`)

test('both onboard views keep the dash steady at idle while still transmitting impacts',()=>{
  const wheel=by('Dacia steering wheel')
  for(const shoulder of [false,true]){
    const position=(time,extra={})=>{
      cab.update({...stage,shoulder,time,rpm:950,shake:1,...extra})
      return wheel.getWorldPosition(new V())
    }
    const start=position(0)
    for(let i=1;i<=12;i++)near(start.distanceTo(position(i/60)),0,1e-10)
    assert.ok(start.distanceTo(position(.1,{shakeSpeed:.3}))>.0005)
    assert.ok(start.distanceTo(position(.1,{speed:25}))>.00001)
  }
  cab.update(stage)
})

test('the two onboard views share the same wheel angle, hand contacts and gear lever',()=>{
  const wheel=by('Dacia steering wheel')
  const glove=by('Right driving glove')
  const knob=by('Gear lever')
  for(const angle of [0,.45,1.145,-3.427,8.118,-8.634]){
    for(const shoulder of [false,true]){
      cab.update({...stage,shoulder,steeringAngle:angle,shiftWait:.225,oldGear:2,gear:3})
      near(wheel.rotation.z,-angle)
      const aim=new V(0,.314,0).applyQuaternion(knob.quaternion).add(knob.position)
      near(aim.distanceTo(glove.position),0)
      near(by('Left driving glove').position.distanceTo(wheel.position),.189)
      assert.equal(by('Ivory driver helmet').visible,shoulder)
      assert.equal(by('Co-driver').visible,shoulder)
    }
  }
  cab.update({steeringAngle:.274,shake:0})
  assert.equal(by('Driver').visible,false)
  near(knob.rotation.x,-.172)
})

test('the two wrists follow a continuous rim and elbows preserve both bone lengths',()=>{
  const wheel=by('Dacia steering wheel')
  wheel.rotation.z=0
  for(const side of [-1,1]){
    const calculate=armPose(wheel,side)
    const last=new V()
    const motion=gate(stage)
    for(let i=0;i<3300;i++){
      const angle=(i-1650)*.0053
      const {hand,wrist,shoulder,elbow,free,orientation}=calculate(angle,motion)
      near(orientation.length(),1)
      near(shoulder.distanceTo(elbow),.328)
      near(wrist.distanceTo(elbow),.305)
      if(!free)near(hand.distanceTo(wheel.position),.189)
      assert.ok(Math.max(wrist.y,hand.y)<-.003)
      if(i)assert.ok(last.distanceTo(hand)<.004)
      last.copy(hand)
      const left=steeringGrip(angle,-1),right=steeringGrip(angle,1)
      assert.ok(left.polar-right.polar>.78)
    }
  }
})

test('motion through the H uses neutral for sideways travel and queues a second manual input',()=>{
  const v=new Vehicle(stages[2],cars[0].dynamics)
  const manual={transmission:'manual'}
  const shift={...neutralInput(),shift:1}
  v.advance(shift,manual)
  assert.equal(v.gear,2)
  for(let i=0;i<18;i++)v.advance(neutralInput(),manual)
  v.advance(shift,manual)
  assert.equal(v.gear,2)
  for(let i=0;i<35;i++)v.advance(neutralInput(),manual)
  assert.equal(v.oldGear,2)
  assert.equal(v.gear,3)
  let neutral=false
  for(let i=0;i<55;i++){
    const pose=gate(v.view)
    if(Math.abs(pose.horizontal)<.92){
      assert.ok(Math.abs(pose.longitudinal)<.014)
      assert.ok(pose.change>.98)
      neutral=true
    }
    v.advance(neutralInput(),manual)
  }
  assert.ok(neutral)
  near(gate(v.view).change,0)
  for(let i=0;i<22;i++)v.advance({...neutralInput(),hand:true},manual)
  near(v.view.brakeReach,1)
  cab.update({...stage,...v.view})
  const lever=by('Handbrake')
  const grip=new V(0,.019,-.209).applyQuaternion(lever.quaternion).add(lever.position)
  near(grip.distanceTo(by('Right driving glove').position),0)
  v.recover(17)
  near(v.view.brakeReach,0)
  near(v.shiftQueue,0)
})

test('the bound route book follows the HUD through all stages and returns to a previous page',()=>{
  for(const track of stages){
    let before=0
    for(let s=0;s<track.length;s+=.39){
      const {n,page,cursor,turn}=routePage(track,s)
      assert.ok(turn>=0&&turn<=1)
      assert.equal(n,page*5+cursor)
      assert.ok(n===before||n===before+1)
      const note=paceNotes(track,s,25)[0]
      if(note)assert.equal(track.notes[n],note)
      before=n
    }
    assert.equal(before,track.notes.length)
    for(const s of [track.length-1,400,0,1734]){
      cab.update({...stage,track,s})
      assert.ok(bounds(by('Navigator book')).max.y<-.179)
    }
  }
})

test('head movement clears the roof and the line of sight ahead through both turns',()=>{
  for(const steer of [-.56,-.11,0,.32,.56]){
    const v={...stage,steer,time:steer*43,turnRate:steer*1.6,speed:45,roll:steer*.16,
      heave:steer*.1,forward:steer*12,lateral:steer*14,steeringAngle:steer*15.5}
    cab.update(v)
    const left=bounds(by('Ivory driver helmet')),right=bounds(by('Navigator helmet'))
    assert.ok(left.max.x<.19&&right.min.x>.51)
    assert.ok(left.max.y<.243&&right.max.y<.243)
    const c=cab.camera
    c.updateMatrixWorld()
    const ahead=new V(.342,-.001,-50).project(c)
    assert.ok(Math.hypot(ahead.x,ahead.y)<.28)
    assert.ok(bounds(by('Driver')).min.y>-.782)
  }
})

test('the leather rests against the inside of the rim and releases as the wheel feeds',()=>{
  const wheel=by('Dacia steering wheel')
  wheel.rotation.z=0
  const p=new V(),a=new V()
  for(const side of [-1,1]){
    const hand=by(side<0?'Left driving glove':'Right driving glove')
    const solve=armPose(wheel,side)
    for(const angle of [0,.28,.515,.7,.9,1.243]){
      const pose=solve(side*angle,gate(stage))
      const inv=wheel.quaternion.clone().invert()
      const origin=pose.hand.clone().sub(wheel.position).applyQuaternion(inv)
      const q=inv.multiply(pose.orientation)
      for(const name of ['Thumb','Fingers']){
        const g=hand.getObjectByName(name).geometry
        let min=Infinity,low=Infinity,high=-Infinity
        for(let i=0;i<g.attributes.position.count;i++){
          p.fromBufferAttribute(g.attributes.position,i)
          p.lerp(a.fromBufferAttribute(g.morphAttributes.position[0],i),pose.open)
          p.x*=side
          p.applyQuaternion(q).add(origin)
          const r=Math.hypot(p.x,p.y)
          min=Math.min(min,Math.hypot(r-.189,p.z))
          if(p.z<.026){low=Math.min(low,r);high=Math.max(high,r)}
        }
        assert.ok(min>.0093)
        if(angle===0){
          near(min,.0095,.00015)
          if(name==='Thumb')assert.ok(high<.195&&low>.158)
        }
        if(angle===.515)assert.ok(min>.022)
      }
    }
  }
})

test('the 1410, 1100 S and Papuc instruments follow their own rigs, fuel capacities and warning circuits',()=>{
  const entries=cars.filter(c=>c.livery.family)
  const prior=globalThis.document
  try{
    globalThis.document={createElement:()=>({getContext:()=>paint})}
    for(const car of entries){
      const key=car.livery.family
      const cockpit=createCockpit(car.livery)
      const byName=n=>cockpit.scene.getObjectByName(n)
      const v=new Vehicle(stages[0],car.dynamics)
      const full=car.dynamics.loads.tank.capacity
      const state={...v.view,track:v.track,s:0,occupied:true,speed:key==='eleven'?80:90,
        time:52,steeringAngle:.61,shoulder:true,fourWheelDrive:true,litres:full/2,roll:0}
      cockpit.update(state)
      near(byName('Dacia steering wheel').rotation.z,-.61)
      near(byName('fuel pointer').rotation.z,-Math.PI)
      cockpit.update({...state,roll:.1})
      assert.ok(byName('fuel pointer').rotation.z>-Math.PI)
      cockpit.update(state)
      near(byName('kph pointer').rotation.z,key==='eleven'?0:-Math.PI/360)
      assert.equal(!!byName('rpm pointer'),key==='sport'||!!car.raid)
      assert.equal(!!byName('Shift lamp 1'),!!car.raid)
      if(car.raid){
        const brake=byName('Handbrake')
        assert.ok(brake.rotation.x<0)
        const lamps=Array.from({length:5},(_,i)=>byName('Shift lamp '+(i+1)))
        const lit=()=>lamps.filter(l=>Math.max(...l.material.color.toArray())>.9).length
        cockpit.update({...state,brakeReach:1,rpm:5700})
        assert.equal(lit(),2)
        assert.ok(brake.rotation.x>.22)
        cockpit.update({...state,rpm:6800})
        assert.equal(lit(),5)
        cockpit.update({...state,rpm:1600})
        assert.equal(lit(),0)
      }
      assert.equal(!!byName('temperature pointer'),key!=='pickup')
      assert.equal(!!byName('4×4 lamp'),key==='pickup')
      const oil=byName('oil lamp').material.color.r
      const coupling=byName('4×4 lamp')?.material.color.r
      cockpit.update({...state,shoulder:false,speed:0,time:0,litres:2,fourWheelDrive:false,condition:{...v.condition,pressure:.34}})
      assert.ok(byName('kph pointer').rotation.z>1.9)
      assert.ok(byName('fuel pointer').rotation.z< -3.8)
      assert.ok(byName('oil lamp').material.color.r>oil*4)
      if(key==='pickup')assert.ok(byName('4×4 lamp').material.color.r<coupling*.21)
      cockpit.scene.traverse(o=>{
        if(!o.geometry)return
        o.geometry.computeBoundingSphere()
        assert.ok(Number.isFinite(o.geometry.boundingSphere.radius),o.name)
      })
    }
  }finally{
    if(prior)globalThis.document=prior
    else delete globalThis.document
  }
})

test('cabin and chase share physical bonnet contours, hinge and reversible impact creases',()=>{
  const prior=globalThis.document
  try{
    globalThis.document={createElement:()=>({getContext:()=>paint})}
    for(const entry of cars.filter(c=>c.livery.family)){
      const style=entry.liveries[1],p=profiles[style.family]
      const cockpit=createCockpit(style),world=createExterior(style)
      const internal=cockpit.scene.getObjectByName('Moving front panel')
      const external=world.root.getObjectByName('Bonnet skin')
      const sheet=internal.children[0].geometry.attributes
      const panel=external.children[0].geometry.attributes
      const rest=sheet.position.array.slice()
      // The outside batch can have extra fittings after the pressing.
      const compare=()=>{
        near(internal.parent.rotation.x,external.parent.rotation.x)
        for(const key of ['position','normal','uv']){
          const a=sheet[key].array,b=panel[key].array
          assert.deepEqual(a,b.subarray(0,a.length),key)
        }
      }
      compare()
      const v=new Vehicle(stages[0],entry.dynamics)
      strike(v,{x:-.53,y:p.bonnet[3],z:p.nose,nx:.18,nz:1,closing:16,delta:14,material:'rock'})
      v.condition.lid=.164
      for(const model of [world,cockpit])model.update({condition:v.condition})
      compare()
      assert.ok(rest.some((n,i)=>Math.abs(n-sheet.position.array[i])>.015))
      for(const model of [world,cockpit])model.update({})
      compare()
      assert.deepEqual(rest,sheet.position.array)
    }
  }finally{
    if(prior)globalThis.document=prior
    else delete globalThis.document
  }
})
