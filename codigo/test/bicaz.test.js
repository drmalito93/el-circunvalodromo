import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {Vehicle,neutralInput} from '../src/physics.js'
import {cars} from '../src/cars/index.js'
import {stages} from '../src/stages.js'
import {sunVector} from '../src/climate.js'
import {point} from '../src/world/core.js'
import {build} from './stageWorld.js'

const track=stages.find(t=>t.id==='bicaz')
const w=build(track),half=track.width/2
const walls=w.group.children.filter(m=>/limestone|spur/.test(m.name))

test('the gorge stream runs downhill inside its carved banks and crosses only under the bridge',()=>{
  const [a,b]=track.bridge
  let crossed=false
  for(const p of w.creek.rows){
    const q=w.nearest(p.x,p.z)
    assert.ok(p.steep>=-.002)
    if(q.d<35)assert.ok(w.ground(p.x,p.z)<p.y-.1)
    if(q.d-p.radius<half){
      assert.ok(q.s>a-3&&q.s<b+3)
      if(q.d<.4)crossed=true
    }
    for(const k of [-1,1]){
      const r=k*(p.radius+.89)
      assert.ok(w.ground(p.x+r*p.dx,p.z+r*p.dz)>p.y+.04)
    }
  }
  assert.ok(crossed)
})

test('the pavement clears the terrain and cliff faces including the hairpins',()=>{
  for(let s=0;s<track.length;s+=.7){
    const p=track.sample(s)
    for(const side of [-1,0,1]){
      const q=point(p,side*half)
      assert.ok(w.ground(q.x,q.z)<q.y-.035)
    }
  }
  for(const m of walls){
    const p=m.geometry.getAttribute('position')
    for(let i=0;i<p.count;i++){
      const q=w.nearest(p.getX(i),p.getZ(i)),height=p.getY(i)-q.y
      if(height>-.36&&height<3.7)assert.ok(q.d>half+.24)
    }
  }
})

test('the far shadow map agrees with ray intersections on the actual cliff geometry',()=>{
  const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(...sunVector(track)).normalize(),0,170)
  let missed=0,shadow=0,total=0
  for(let s=40;s<track.length-80;s+=10){
    const {x,y,z}=track.sample(s)
    ray.ray.origin.set(x,y+.38,z)
    const blocked=ray.intersectObjects(walls,false).length>0
    if(blocked!==w.scarp.shade(x,y+.38,z))missed++
    if(blocked)shadow++
    total++
  }
  assert.ok(shadow>total*.2&&shadow<total*.8)
  assert.ok(missed/total<.025)
})

function impact(s,angle){
  const v=new Vehicle(track,cars[0].dynamics,undefined,w.course)
  v.recover(s)
  v.yaw=angle*Math.PI/180
  v.u=80/3.6
  for(const t of v.tyres)t.speed=v.u
  v.gear=3
  v.rpm=v.wheelRpm(v.u,3)
  for(let i=0;i<130;i++)v.advance(neutralInput())
  return v
}

test('a glancing hit holds, a more direct hit breaks the parapet and the tunnel wall stays solid',()=>{
  const glance=impact(2261,-25),direct=impact(2261,-35),rock=impact(350,36)
  assert.ok(glance.condition.events.some(e=>e.material==='stone'))
  assert.equal(glance.cleared.size,0)
  assert.ok(glance.offset>-half)
  assert.ok(direct.cleared.size>0&&direct.offset<-half)
  for(const id of direct.cleared){
    assert.equal(w.course.objects[id].material,'stone')
    assert.ok(w.course.objects[id].parts.length)
  }
  assert.ok(rock.condition.events.some(e=>e.material==='rock'))
  assert.equal(rock.cleared.size,0)
  assert.ok(rock.offset<half)
})
