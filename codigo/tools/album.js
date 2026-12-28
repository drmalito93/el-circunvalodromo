// Photographs for the stage selector, taken from the playable cars and roads.
// Open one stage, compose a shot, then repeat it for every paint:
//   await album.open('balea')
//   await album.shoot('galben',{at:[station,side,rise,focal,frameX,frameY]})
//   await album.save('galben',shot,'http://127.0.0.1:5318/')
// The receiver gets a PNG named <stage>-<paint>.png. Encode at 1920 × 1080:
//   cwebp -preset photo -q 82 balea-galben.png -o balea-galben.webp
// The current plates of the 1410 Sport, 1100 S and 1304 Papuc use
//   balea     {at:[2288,-3.2,1.05,40,.62,.54,2279.5],offset:.8,lights:true}
//   santa     {at:[91,-2.2,1,42,.68,.54,100],offset:.5,lights:true}
//   apuseni   {at:[159,4.1,1,38,.4,.56,168],offset:.6}
//   bicaz     {at:[412,-2.6,1,38,.62,.55,403],offset:.6,lights:true}
//   dobrogea  {at:[112,3.2,.95,40,.62,.55,102.5],offset:-.5,speed:20,frames:60}
// Does not read or write player settings or times.
import {RallyRenderer} from '../src/render.js'
import {TripodShot} from '../src/photography.js'
import {driverInput} from './pilot.js'
import {Vehicle,stepSize} from '../src/physics.js'
import {cars,inLivery} from '../src/cars/index.js'
import {stages} from '../src/stages.js'

const canvas=document.getElementById('screen')
const renderer=new RallyRenderer(canvas),r=renderer.r
renderer.blur=1
let track,vehicle
function frame(){
  renderer.resize('high')
  renderer.aspect=renderer.cam.aspect=1920/1080
  renderer.cam.updateProjectionMatrix()
  renderer.cockpit?.resize(renderer.aspect)
  r.setPixelRatio(1)
  r.setSize(1920,1080,false)
}
const entries=new Map()
const choose=paint=>{
  if(!entries.has(paint))entries.set(paint,inLivery(cars.find(c=>c.liveries.some(l=>l.id===paint)),paint))
  return entries.get(paint)
}
async function open(id){
  track=stages.find(t=>t.id===id)
  if(!renderer.car)await renderer.setCar(choose('galben'))
  frame()
  await renderer.race(track)
  return track.id+' '+Math.round(track.length)+' m'
}
// Roll up to the station under power, so spray, suspension and shutter
// blur belong to the moving car.
async function shoot(paint,{at,speed=16,offset=0,frames=30,height=.7,roll=0,lights=false}){
  const car=choose(paint)
  if(renderer.car!==car){
    await renderer.setCar(car)
    await renderer.race(track)
  }
  frame()
  const [station,side,rise,focal,frameX=.66,frameY=.5,stop=station]=at
  vehicle=new Vehicle(track,car.dynamics,renderer.climate,renderer.world.course,car.livery)
  vehicle.recover(stop-speed*frames/60)
  vehicle.offset=offset
  vehicle.u=speed
  vehicle.gear=speed>24?4:speed>16?3:2
  vehicle.rpm=vehicle.wheelRpm(vehicle.u,vehicle.gear)
  vehicle.lights=lights
  renderer.chaseHeading=null;renderer.frame=0
  renderer.spray?.clear()
  const shot=new TripodShot({station,side,rise,focal,frameX,frameY,height,roll,depth:false})
  let bank=0
  for(let i=0;i<frames;i++){
    bank+=1/60
    while(bank>=stepSize){
      const input=driverInput(vehicle,speed)
      if(offset)input.turn=Math.max(-1,Math.min(1,input.turn+.56*offset))
      vehicle.advance(input);bank-=stepSize
    }
    renderer.draw(vehicle,2,1/60,.5,shot)
  }
  return paint+' at '+vehicle.s.toFixed(1)+' m'
}
async function save(paint,options,receiver){
  await shoot(paint,options)
  const blob=await new Promise(done=>canvas.toBlob(done,'image/png'))
  const reply=await fetch(receiver+track.id+'-'+paint+'.png',{method:'POST',body:blob})
  return track.id+'-'+paint+' '+reply.status+' '+blob.size
}
window.album={open,shoot,save,renderer,get track(){return track},get vehicle(){return vehicle}}
document.title='album ready'
