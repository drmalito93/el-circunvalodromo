import {lightMeter} from './lightMeter.js'
import {strike,conditionStep,service} from '../src/damage.js'
// Standalone development page. Does not read or write player settings or times.
import {RallyRenderer} from '../src/render.js'
import {profile} from './profile.js'
import {compareBands} from './compare.js'
import {checkWater} from './waterTest.js'
import {assessCanopy} from './standCheck.js'
import {OrbitShot,rearStudy,TripodShot} from '../src/photography.js'
import {saveFrame} from '../src/photo.js'
import {driverInput} from './pilot.js'
import {Vehicle,stepSize,neutralInput} from '../src/physics.js'
import {frontAngle} from '../src/tyres.js'
import {cars,inLivery} from '../src/cars/index.js'
import {stages,clamp} from '../src/stages.js'

const $=id=>document.getElementById(id)
const display=$('metrics')
const params=new URLSearchParams(location.search)
const paint=params.get('paint')
const car=inLivery(cars.find(c=>c.liveries.some(l=>l.id===paint))||cars[0],paint),renderer=new RallyRenderer($('screen'))
const r=renderer.r
if(params.has('tier'))renderer.budget.observe=()=>clamp(Math.round(+params.get('tier')||0),0,4)
renderer.blur=params.has('blur')?Number(params.get('blur')):1
const nav=document.querySelector('nav')
import {views as names} from '../src/drivingViews.js'
import {lookBack} from '../src/lookBack.js'
const views=[
  {angle:0,elevation:5,height:1.101,focal:91,radius:5.25},
  {angle:161,elevation:1,height:1.104,focal:93,radius:5.35},
  {angle:-81,elevation:0,height:1.138,focal:88,radius:5.44},
  {angle:-144,elevation:.79,focal:47,radius:7.88},
  {angle:35,elevation:.98,focal:43,radius:7.15}
]
let shot,index=-1
// Compare compositions from the exact game cameras. Each location lists
// the vehicle and tripod stations, lateral offset, height, lens and framing.
function roadPhoto([s,station,side,rise,focal,frameX=.67,frameY=.49,height=.768,roll=0,depth=0]){
  return new TripodShot({station,side,rise,focal,frameX,frameY,height,roll,depth:!!depth})
}
const sites=params.get('sites')?.split(';').map(row=>row.split(',').map(Number))
if(sites)shot=roadPhoto(sites[0])
if(params.has('rear'))shot=rearStudy()
// look=x,y,z,x,y,z,fov puts the camera at the first point, aimed at the second.
const look=params.get('look')?.split(',').map(Number)
if(look)shot=Object.assign(new OrbitShot({depth:false}),{place(c){
  c.position.set(...look.slice(0,3))
  c.lookAt(...look.slice(3,6))
  c.fov=look[6]||50
}})
function study(){
  shot=shot?.levelWithCar?null:rearStudy()
  mode=2
  $('mode').textContent=shot?'Rear study':names[mode]
  renderer.frame=0
  step(0)
}
function detail(){
  index=(index+1)%(views.length+1)
  shot=views[index]?new OrbitShot({...views[index],depth:false}):null
  mode=2
  $('mode').textContent=shot?'Detail '+(index+1):names[mode]
  renderer.frame=0
  step(0)
}
const quality=$('detail')
const driving=$('roll')
const grid=$('grid')
let track,vehicle,loading=false,moving=false,testing=false,mode=+(params.get('cam')||0),last,bank=0
let samples=[],stats=[],report='',roadTime=0,lastPosition=0,passes=0
let keyframe=false,photoQueued=false
r.info.autoReset=false
for(const x of stages)$('track').add(new Option(x.name,x.id))
$('track').value=params.get('stage')||'santa'
$('pos').value=params.get('s')||sites?.[0][0]||'43'
$('offset').value=params.get('d')||'0'
quality.value=params.get('quality')||'high'
$('mode').textContent=names[mode]
function show(t){display.textContent=t}
function sync(){
  $('pos').value=vehicle.s.toFixed(1)
  $('offset').value=vehicle.offset.toFixed(2)
}
function resize(){
  renderer.resize(quality.value)
  // The route selection plates have a fixed 16:9 crop independent of the
  // test window. Render at the album's native resolution for every entry.
  if(params.has('album')){
    renderer.aspect=renderer.cam.aspect=1920/1080
    renderer.cam.updateProjectionMatrix()
    renderer.cockpit?.resize(renderer.aspect)
    r.setPixelRatio(1)
    r.setSize(1920,1080,false)
  }
  if(!loading&&vehicle)step(0)
}
function park(){
  keyframe=false
  moving=false;testing=false;bank=0;last=0
  driving.setAttribute('aria-pressed','false')
  grid.hidden=true
}
function impact(zone){
  if(zone==='repair')return service(vehicle)
  const mirror=zone.startsWith('mirror')
  const rear=zone.startsWith('rear'),side=mirror||zone.startsWith('side')
  const k=zone.endsWith('-r')?1:-1
  const speed=+(params.get('impact')||15)
  strike(vehicle,{x:k*(side?.813:.552),y:mirror?.95:side?.466:.579,z:rear?2.104:mirror?-.627:side?-.82:-2.036,
    nx:-k*(side?1:.27),nz:side?.21:rear?-1:1,closing:speed,delta:speed*.81,along:side?24:7,material:'rock'})
  for(let i=0;i<300;i++)conditionStep(vehicle,stepSize)
  vehicle.recover(vehicle.s)
  vehicle.elapsed+=Number(params.get('after')??.25)
}
function assign(s,offset=0){
  vehicle=new Vehicle(track,car.dynamics,renderer.climate,renderer.world.course,car.livery)
  vehicle.recover(clamp(s,0,track.length-1))
  if(params.has('hit'))impact(params.get('hit'))
  vehicle.offset=offset
  steerModel(Number(params.get('steer')||0))
  vehicle.gear=Number(params.get('gear')||1)
  vehicle.shiftWait=Number(params.get('shift')||0)
  vehicle.rpm=car.dynamics.idle
  if(params.has('crash')){
    const turn=Number(params.get('crash'))
    vehicle.yaw=turn*Math.PI/180
    if(!params.has('d'))vehicle.offset=Math.sign(turn)*(track.width/2-.27)
    vehicle.u=Number(params.get('speed')||22)
    vehicle.gear=Number(params.get('gear')||3)
    vehicle.rpm=vehicle.wheelRpm(vehicle.u,vehicle.gear)
    for(const t of vehicle.tyres)t.speed=vehicle.u
    const input=neutralInput()
    for(let i=0;i<Math.round(+(params.get('after')??.35)/stepSize);i++)vehicle.advance(input)
  }
  renderer.chaseHeading=null;renderer.frame=0
  renderer.spray?.clear()
}
const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
async function load(){
  if(loading)return
  park()
  loading=true
  nav.inert=true
  track=stages.find(x=>x.id===$('track').value)||stages[0]
  show('Loading '+track.name)
  const before=performance.now()
  await renderer.setCar(car)
  resize()
  const treeTable=params.has('bounds')?assessCanopy(renderer):null
  await renderer.race(track)
  assign(+$('pos').value,+$('offset').value)
  for(let i=0;i<2;i++){step(0);await frame()}
  roadTime=performance.now()-before
  report='loaded in '+Math.round(roadTime)+' ms'
  loading=false;nav.inert=false
  sync();step(0)
  if(treeTable){display.style.whiteSpace='pre';show(treeTable())}
}
function step(dt,shake=.5){
  while(moving&&bank>=stepSize&&!vehicle.finished){
    vehicle.advance(driverInput(vehicle,+params.get('speed')||14))
    bank-=stepSize
  }
  r.info.reset()
  const glance=params.has('behind')?lookBack(mode):null
  renderer.draw(vehicle,glance?2:mode,dt,shake,glance||(mode===2?shot:null))
  if(params.has('pixel'))report=lightMeter(renderer,params.get('pixel').split(',').map(Number))
  const {render,memory}=r.info
  const info=`${track.id} ${names[mode]} • ${vehicle.s.toFixed(1)} m • ${vehicle.speed.toFixed(0)} km/h • ${render.calls} calls • ${Math.round(render.triangles/1000)}k triangles • ${memory.textures} textures • ${r.domElement.width}×${r.domElement.height}`
  const buffer=quality.value==='auto'&&renderer.optics?.sceneBuffer
  const scale=buffer?' • Auto '+renderer.optics.level+' · '+buffer.width+'×'+buffer.height:''
  if(!profiling&&(!moving||passes%10===0||keyframe))show(info+scale+' • '+report)
  if(photoQueued){
    photoQueued=false
    saveFrame(r.domElement,track.id+'-'+names[mode]+'-'+Math.round(vehicle.s)+'m')
  }
}
// A repeatable rolling start for checking exposure, rotation and spray.
// The last frame retains real camera motion, unlike a redraw after parking.
function motionStudy(capture=false,check=null){
  park()
  const pace=+params.get('speed')||20
  const count=clamp(+params.get('frames')||24,2,160)
  assign(+$('pos').value-(sites?pace*count/60:0),+$('offset').value)
  moving=keyframe=true
  vehicle.u=pace;vehicle.gear=pace>24?4:pace>16?3:2
  report='Rolling at '+(60)+' Hz'
  for(let i=1;i<=count;i++){
    bank+=1/60
    if(i===count)photoQueued=capture
    step(1/60)
    check?.()
  }
  moving=false
}
function loop(t){
  if(!moving)return
  const delta=last?Math.max(0,t-last):0
  last=t
  const dt=Math.min(.18,delta*.001)
  bank+=dt
  const before=performance.now()
  step(dt)
  const cost=performance.now()-before
  passes++
  if(passes>10){samples.push(delta);stats.push(cost)}
  if(samples.length>=90||vehicle.finished){
    const sum=samples.reduce((a,b)=>a+b,0)
    const fps=samples.length*1000/Math.max(1,sum)
    const pct=(a,q)=>a.sort((x,y)=>x-y)[Math.floor(a.length*q)]?.toFixed(1)
    report=`${Math.round(fps)} fps • p95 ${pct(samples,.95)} ms • submit ${pct(stats,.5)} ms • from ${lastPosition.toFixed(1)} m`
    lastPosition=vehicle.s
    samples=[];stats=[]
    if(testing||vehicle.finished){
      park();sync();step(0);return
    }
  }
  requestAnimationFrame(loop)
}
function move(bench=false){
  if(moving){park();sync();step(0);return}
  grid.hidden=true
  if(vehicle.finished)assign(0)
  moving=true
  testing=bench;passes=0;stats=[];samples=[];lastPosition=vehicle.s
  report=bench?'benchmarking':'driving'
  if(bench){vehicle.u=14;vehicle.gear=2}
  driving.setAttribute('aria-pressed','true')
  requestAnimationFrame(loop)
}
function shift(distance){
  park();assign(vehicle.s+distance);sync();step(0)
}
function switchCamera(){
  grid.hidden=true
  mode=(mode+1)%names.length
  $('mode').textContent=names[mode]
  step(0)
}
async function survey(){
  if(!grid.hidden){grid.hidden=true;step(0);return}
  park()
  const origin=vehicle.s
  const original=mode
  const previous=shot
  const ctx=grid.getContext('2d')
  grid.width=innerWidth;grid.height=innerHeight
  const w=grid.width*.5,h=grid.height*.5
  loading=true;nav.inert=true;grid.hidden=false
  const spots=sites?.map(q=>q[0])||params.get('spots')?.split(',').map(Number)||[origin,.31*track.length,.57*track.length,.82*track.length]
  for(let i=0;i<4;i++){
    assign(spots[i%spots.length])
    if(sites)shot=roadPhoto(sites[i%sites.length])
    step(0);step(0)
    ctx.drawImage(r.domElement,(i%2)*w,Math.floor(i/2)*h,w,h)
    await frame()
  }
  mode=original;shot=previous;assign(origin)
  sync()
  loading=false;nav.inert=false
  show(track.name+' • '+spots.map(t=>t.toFixed(0)+' m').join(' / '))
}
$('locator').onsubmit=e=>{e.preventDefault();load()}
$('track').onchange=load
quality.onchange=resize
$('next').onclick=()=>shift(100)
$('prev').onclick=()=>shift(-100)
driving.onclick=()=>move()
$('mode').onclick=switchCamera
$('sweep').onclick=survey
$('bench').onclick=()=>move(true)
window.onkeydown=e=>{
  if(loading||['INPUT','SELECT'].includes(document.activeElement.tagName))return
  const stage=e.code.startsWith('Digit')&&stages[Number(e.code.slice(5))-1]
  if(stage){
    e.preventDefault()
    $('track').value=stage.id
    load()
    return
  }
  const keys={KeyH:()=>{nav.hidden=!nav.hidden;display.hidden=nav.hidden},Space:()=>move(),KeyC:switchCamera,KeyJ:detail,
    KeyX:()=>{impact('front');step(0)},KeyI:()=>{impact('rear-r');step(0)},
    KeyG:()=>motionStudy(),KeyU:study,KeyP:()=>benchmarkParts(),
    KeyW:()=>show(checkWater(renderer,tick=>motionStudy(false,tick))),
    KeyY:()=>{park();compareBands(renderer,vehicle,step,mode,show)},
    KeyA:()=>rack(-.052),KeyD:()=>rack(.052),
    KeyE:()=>{vehicle.change(vehicle.gear%4+1);vehicle.shiftWait=.225;step(0)},
    KeyQ:()=>{vehicle.handbrake=!vehicle.handbrake;vehicle.brakeReach=+vehicle.handbrake;step(0)},
    KeyZ:()=>{steerModel(0);vehicle.shiftWait=vehicle.brakeReach=0;vehicle.handbrake=false;step(0)},
    KeyN:()=>{renderer.hands=renderer.hands===false;step(0)},
    KeyR:()=>{vehicle.gear=vehicle.gear<0?1:-1;report=vehicle.gear<0?'Reverse':'First';step(0)},
    KeyF:()=>{vehicle.brake=1-(vehicle.brake||0);report='Brake '+vehicle.brake;step(0)},
    KeyK:()=>{if(keyframe)return motionStudy(true);photoQueued=true;if(!moving)step(0)},
    KeyV:()=>{report='Wipers '+vehicle.wiper.cycle();step(0)},
    KeyL:()=>{vehicle.lights=!vehicle.lights;report='Lamps '+vehicle.lights;step(0)},
    KeyT:()=>{vehicle.wiper.step(.15,vehicle.u);report='Cycle '+vehicle.wiper.turns.toFixed(2);step(0)},
    KeyB:()=>move(true),ArrowLeft:()=>shift(-10),ArrowRight:()=>shift(10),ArrowDown:()=>shift(-100),ArrowUp:()=>shift(100),
    KeyS:survey}
  if(keys[e.code]){e.preventDefault();keys[e.code]()}
}
function steerModel(angle){
  const c=vehicle.spec
  vehicle.steer=clamp(angle,-c.maxSteer,c.maxSteer)
  for(const i of [0,2])vehicle.wheelSteer[i]=frontAngle(c,Math.tan(vehicle.steer),vehicle.tyres[i].side)
}
function rack(turn){
  steerModel(vehicle.steer+turn)
  report='Rack '+vehicle.view.steeringAngle.toFixed(3)
  step(0)
}
let profiling=false
async function benchmarkParts(){
  if(!renderer.optics||renderer.quality!=='high')return show('Select high or auto quality to profile effects.')
  park()
  const origin=vehicle.s
  const prepare=()=>{
    assign(origin)
    vehicle.u=+params.get('speed')||18
    vehicle.gear=3
    moving=true
    bank=0
  }
  loading=profiling=nav.inert=true
  try{
    const table=await profile(renderer,names[mode],prepare,dt=>{bank+=dt;step(dt)},display,params.get('tests')?.split(','))
    park()
    assign(origin);step(0)
    show(table)
  }finally{loading=profiling=nav.inert=false}
}
window.onresize=resize
load().catch(e=>{show(String(e));console.error(e)})
