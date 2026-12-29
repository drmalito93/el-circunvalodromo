import {alignSun,shadowWindow} from '../src/daylight.js'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {FrameBudget,FramePacer,worldScale} from '../src/graphics.js'
import {windscreenBand,clipBuffer,finishBand} from '../src/visibility.js'
import {FrameHistory} from '../src/temporal.js'
import {treeCard,crownWidths,orientCard} from '../src/world/treeCards.js'

test('Auto responds to sustained work, ignores isolated hitches and requires headroom to return',()=>{
  const budget=new FrameBudget()
  const run=(n,dt)=>{for(let i=0;i<n;i++)budget.observe(dt)}
  run(18,.045)
  run(59,1/60);budget.observe(.25)
  assert.equal(budget.step,0)
  run(60,1/49)
  assert.equal(budget.step,1)
  assert.equal(worldScale(budget.step,1920,1080),1)
  run(78,1/48)
  assert.equal(budget.step,2)
  assert.equal(worldScale(budget.step,1920,1080),.87)
  run(500,1/60)
  assert.equal(budget.step,2)
  run(380,1/90)
  assert.equal(budget.step,1)
  run(250,1/23)
  assert.equal(budget.step,4)
  assert.equal(worldScale(4,720,420),1)
  assert.equal(worldScale(4,1920,1080),.64)
  for(const dt of [0,NaN,Infinity,-1])assert.equal(budget.observe(dt),4)
  budget.restart()
  assert.equal(budget.step,4)
  budget.reset()
  assert.equal(budget.step,0)
})

test('a limit of 30 is not taken for a slow machine',()=>{
  const budget=new FrameBudget(),run=(n,dt,limit)=>{for(let i=0;i<n;i++)budget.observe(dt,limit)}
  run(400,1/30,30)
  assert.equal(budget.step,0)
  run(400,1/24,30)
  assert.ok(budget.step>1)
})

test('pixels come back when fewer of them made no difference',()=>{
  const stuck=new FrameBudget()
  for(let i=0;i<900;i++)stuck.observe(1/30,0,true)
  assert.equal(stuck.step,0)
  const helped=new FrameBudget()
  for(let i=0;i<900;i++)helped.observe([1/30,1/32,1/36,1/40,1/45][helped.step],0,true)
  assert.equal(helped.step,4)
})

test('the frame limit skips refreshes only on faster screens',()=>{
  const count=(limit,hz)=>{
    const pacer=new FramePacer(limit)
    let drawn=0
    for(let i=0;i<hz*10;i++)if(pacer.ready(5000+i*1000/hz+.4*Math.sin(i*7)))drawn++
    return drawn/10
  }
  assert.equal(count(0,144),144)
  for(const hz of [59.94,60,60.06])assert.ok(count(60,hz)>59.5)
  for(const hz of [120,144,165])assert.ok(Math.abs(count(60,hz)-60)<1.5,hz+' '+count(60,hz))
  for(const hz of [30,60,120,144])assert.ok(Math.abs(count(30,hz)-30)<1,hz+' '+count(30,hz))
})

test('temporal reconstruction keeps output-sized depth and stationary surfaces across resolution changes',()=>{
  const history=new FrameHistory(),u=history.uniforms
  const camera=new T.PerspectiveCamera(54,16/9,.13,2500)
  for(const scale of [1,1,.87,.75,.64,.75,.87,1,1]){
    const sw=Math.round(1919*scale),sh=Math.round(1080*scale)
    history.start(camera,0,1919,1080,null,false,sw,sh)
    assert.equal(history.after.width,1919)
    assert.equal(history.after.height,1080)
    if(u.activeHistory.value){
      const p=new T.Vector4(1,2,-23,1)
      const now=p.clone().applyMatrix4(camera.projectionMatrix)
      const old=p.clone().applyMatrix4(u.worldPrevious.value)
      for(const field of ['x','y']){
        const delta=.5*(old[field]/old.w-now[field]/now.w)+u.shutterJitter.value[field]
        assert.ok(Math.abs(delta)<1e-10)
      }
    }
    history.complete(camera,0)
  }
  history.dispose()
})

test('the visible band stays conservative, grows with the filters and resets for chase and garage',()=>{
  for(const aspect of [.4,2.4,NaN,0])assert.equal(windscreenBand(true,aspect),null)
  for(const shoulder of [false,true])for(const look of [-.106,0,.106]){
    for(const aspect of [.7,1,4/3,1.77,1.98,2.12]){
      const target={width:1439,height:801,scissor:new T.Vector4()}
      const band=windscreenBand(shoulder,aspect,look)
      if(!band)continue
      const [bottom,top]=band
      assert.ok(bottom>=0&&top<=1&&top-bottom>.54)
      clipBuffer(target,band,.054)
      assert.equal(target.scissorTest,true)
      const [x,y,w,h]=target.scissor.toArray()
      assert.equal(x,0);assert.equal(w,target.width)
      assert.ok(y>=0&&y<=(bottom-.054)*target.height+1||y===0)
      assert.ok(y+h<=target.height&&y+h>=top*target.height)
      clipBuffer(target,null)
      assert.equal(target.scissorTest,false)
    }
  }
})

test('the output scissor is removed after drawing at a fractional pixel ratio, even on failure',()=>{
  let flag=false,rect,calls=0
  const r={domElement:{width:1833,height:912},getPixelRatio:()=>1.3,
    setScissor:(...a)=>rect=a,setScissorTest:v=>flag=v,render(){
      calls++;assert.equal(flag,true);assert.ok(rect[1]>0);throw Error('interrupted draw')
    }}
  assert.throws(()=>finishBand(r,null,null,[.32,.89]),/interrupted draw/)
  assert.equal(flag,false)
  assert.deepEqual(rect,[0,0,1833/1.3,912/1.3])
  r.render=()=>calls++
  finishBand(r,null,null,null)
  assert.equal(calls,2)
})

test('all four baked angles of each species share a bounded colour and shadow silhouette',()=>{
  const g=treeCard(true)
  assert.equal(g.attributes.position.count,8)
  assert.equal(crownWidths.length,16)
  assert.equal(treeCard(false).attributes.position.count,4)
  let area=0
  for(const [k,widths] of crownWidths.entries()){
    assert.equal(widths.length,4)
    for(const v of widths)assert.ok(v>=1&&v<=100)
    for(let j=1;j<=3;j++){
      const y0=g.attributes.position.getY(2*(4-j))
      const y1=k===14&&j===3?1.158:g.attributes.position.getY(2*(3-j))
      area+=(widths[j]+widths[j-1])*(y1-y0)/200
    }
  }
  assert.ok(area/(1.42*16)<.63)
  for(const lib of [T.ShaderLib.basic,T.ShaderLib.depth]){
    const shader={uniforms:{},vertexShader:lib.vertexShader}
    orientCard(shader,{width:2048,height:4096},true)
    assert.match(shader.vertexShader,/crownWidths\[kind\]\[row\]/)
    assert.match(shader.vertexShader,/world\.xz\+=right\.xz\*card\.x/)
    assert.match(shader.vertexShader,/dot\(instanceMatrix\[2\]\.xz,right\.xz\)/)
    assert.equal(shader.uniforms.crownWidths.value.length,16)
    assert.match(shader.vertexShader,/projectionMatrix\[3\]\.w>/)
  }
})

test('static road shadows stay on the same texel grid as the light advances uphill',()=>{
  const light=new T.DirectionalLight()
  const {camera,mapSize}=light.shadow
  Object.assign(camera,{left:-40,right:40,bottom:-40,top:40,near:1,far:300})
  camera.updateProjectionMatrix()
  mapSize.set(2048,2048)
  const trunk=new T.Vector3(-118.424,45.314,654.819)
  const texel=at=>{
    light.target.position.copy(at)
    const sun=new T.Vector3(-119,49,-65)
    alignSun(light,sun)
    assert.ok(at.distanceTo(light.target.position)<.029)
    light.target.updateMatrixWorld()
    light.updateMatrixWorld()
    light.shadow.updateMatrices(light)
    return trunk.clone().applyMatrix4(light.shadow.matrix).multiplyScalar(mapSize.x)
  }
  let prev=texel(trunk)
  for(let n=0;n<12;n++){
    const sample=texel(trunk.clone().add(new T.Vector3(1.63*n,.71*n,3.8*n)))
    for(const axis of ['x','y']){
      const delta=sample[axis]-prev[axis]
      assert.ok(Math.abs(delta-Math.round(delta))<1e-8)
    }
    prev=sample
  }
  light.shadow.dispose()
})


test('the shadow fade tracks the projected road on skipped frames and atlas updates',()=>{
  const light=new T.DirectionalLight(),centre=new T.Vector2()
  const {camera,mapSize}=light.shadow
  Object.assign(camera,{left:-40,right:40,bottom:-36,top:36,near:1,far:300})
  camera.updateProjectionMatrix()
  mapSize.set(1024,1024)
  const update=shadowWindow(light,new T.Vector3(-65,58,-49),centre)
  let frames=0
  for(let n=0;n<100;n++){
    const road=new T.Vector3(127+8*Math.sin(n*.031),63+.18*n,-279+n*.4)
    if(update(road,n===0)){
      light.target.updateMatrixWorld()
      light.updateMatrixWorld()
      light.shadow.updateMatrices(light)
      frames++
    }
    const projected=road.clone().applyMatrix4(light.shadow.matrix)
    for(const k of ['x','y']){
      assert.ok(Math.abs(centre[k]-projected[k])<1e-8)
      assert.ok(Math.abs(centre[k]-.5)<=.05)
    }
  }
  assert.ok(frames>6&&frames<30)
  light.shadow.dispose()
})
