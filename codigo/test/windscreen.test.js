import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Group,Vector3} from 'three'
import {bogota} from '../src/cars/bogota/index.js'
import {loadModel} from '../src/cars/bogota/model.js'
import {fitScreen,frontGlass,layOnGlass,seatScreen} from '../src/cars/bogota/windscreen.js'
import {bladeEnd,bladeStart,lead,pivots,pivotY,sweepAngle} from '../src/cars/dacia1300/linkage.js'
import {perch} from '../src/drivingViews.js'

test('from the seat, the blades of every car sweep on its own glass and turn at the foot of it',async t=>{
  const fetched=globalThis.fetch,seen=new Set
  globalThis.fetch=async url=>new Response(readFileSync(new URL('../public'+url,import.meta.url)))
  try{
    for(const {liveries} of bogota)for(const entry of liveries){
      if(seen.has(entry.model3d))continue
      seen.add(entry.model3d)
      await t.test(entry.model3d,async()=>{
        const {groups,spec}=await loadModel(entry),{origin}=perch(entry.family)
        const eye=new Vector3(...spec.eye).add(new Vector3(.007,.01,.117))
        const hit=frontGlass(groups.vidrios,spec.screen),screen=fitScreen(new Group(),seatScreen(spec.screen,hit),origin)
        const lay=layOnGlass(screen,origin,eye,hit),seat=eye.clone().add(new Vector3(...origin))
        const at=(x,y)=>new Vector3(...lay(x,y)).applyMatrix4(screen.matrix).add(new Vector3(...origin))
        let met=0
        for(const turns of [0,.12,.25,.38,.5])for(const pivot of pivots)for(let k=0;k<=6;k++){
          const a=sweepAngle(turns),r=bladeStart+(bladeEnd-bladeStart)*k/6
          const p=at(pivot+r*Math.cos(a)-lead*Math.sin(a),pivotY+r*Math.sin(a)+lead*Math.cos(a))
          const way=p.clone().sub(seat),far=way.length(),glass=hit(seat,way.normalize())
          if(!glass)continue
          met++
          // Along the normal of the glass, as the eye sees a sloping screen.
          const off=Math.abs((glass.distance-far)*way.dot(glass.face.normal))
          assert.ok(off<.014,`${(off*1000).toFixed()} mm off the glass at ${p.toArray().map(v=>v.toFixed(2))}`)
        }
        assert.ok(met>=40,'most of the sweep has glass behind it: '+met)
        for(const pivot of pivots){
          const p=at(pivot,pivotY),below=hit(new Vector3(p.x,p.y-.075,spec.screen.high[1]+.25),new Vector3(0,0,-1))
          assert.equal(below,undefined,'no glass under the arm')
        }
      })
    }
  }finally{globalThis.fetch=fetched}
})
