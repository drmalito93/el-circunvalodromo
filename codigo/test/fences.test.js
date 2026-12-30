import test from 'node:test'
import assert from 'node:assert/strict'
import {Vehicle,neutralInput} from '../src/physics.js'
import {firstCar} from '../src/cars/index.js'
import {hillStages,stages} from '../src/stages.js'
import {own} from '../src/variant.js'
import {build} from './stageWorld.js'

const skip=!own&&'the wire fences are in the hills of Bogotá'
const wired=['virgen-viejo','choachi-1']
for(const id of wired)test('a car stops at the wire fences of '+id,{skip},()=>{
  const track=[...stages,...hillStages].find(t=>t.id===id),world=build(track)
  const fences=world.course.objects.filter(o=>o.material==='wood'&&!o.mass)
  assert.ok(fences.length>50,'fences '+fences.length)
  let tried=0,held=0
  for(const o of fences.filter((_,i)=>i%Math.ceil(fences.length/40)===0)){
    // From the road, straight at the middle of the fence.
    let s=0,d=1e9
    for(let k=0;k<track.length;k+=2){const p=track.sample(k),e=Math.hypot(p.x-o.x,p.z-o.z);if(e<d){d=e;s=k}}
    const p=track.sample(s)
    // One standing on a bank is met in a tumble, not on the wheels.
    if(d<3||d>9||o.y>p.y+1.2)continue
    const v=new Vehicle(track,firstCar.dynamics,undefined,world.course)
    v.recover(s)
    const input=neutralInput()
    v.advance(input)
    const side=Math.sign((o.x-p.x)*Math.cos(p.heading)+(o.z-p.z)*Math.sin(p.heading))
    v.yaw=side*Math.PI/2;v.u=14;v.v=0
    if(v.field){v.field.heading=p.heading+v.yaw}
    for(let i=0;i<240;i++)v.advance(input)
    tried++
    // The far side of the fence, whether on its wheels or tumbling.
    const q=track.sample(v.s),at=v.excursion?.location??v.field??{x:q.x+Math.cos(q.heading)*v.offset,z:q.z+Math.sin(q.heading)*v.offset},past=((at.x-o.x)*Math.cos(p.heading)+(at.z-o.z)*Math.sin(p.heading))*side
    if(past<.3)held++
  }
  assert.ok(tried>8,'tried '+tried)
  assert.equal(held,tried)
})
