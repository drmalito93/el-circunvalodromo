import {perch} from './drivingViews.js'
import {Euler,Quaternion,Vector3} from 'three'
import {sphereContact} from './scenery.js'
import {clamp} from './stages.js'
import {liftEye} from './fieldCamera.js'

const point=new Vector3(),normal=new Vector3(),target=new Vector3()
const suspension=new Quaternion(),angles=new Euler()

// Interior and reverse deck angles are fixed to the sprung shell. The rear
// windows here are real geometry. The estate uses the same opening, lining,
// cargo and latch travel as the inspection view.
function onboard(c,car,v,near,shake){
  const pitch=v.pitch+v.kickPitch,roll=v.roll+v.kickRoll
  suspension.setFromEuler(angles.set(pitch,0,-roll))
  const bob=v.shake*.025*shake
  const p=c.position
  const seat=perch(v.spec.loads?.key)
  const [height,depth]=near?seat.rear:seat.deck
  p.set(near?-.018:0,height+(near?bob:0),depth)
  p.y-=.442
  p.applyQuaternion(suspension)
  p.y+=.442+v.heave
  p.applyQuaternion(car.quaternion).add(car.position)
  c.quaternion.copy(car.quaternion).multiply(suspension)
  c.rotateY(Math.PI)
  c.rotateX(near?-.092+bob*.2:-.163)
  c.fov=near?(v.spec.estate?43:48):59
}

// Aim past the bonnet when the car has its nose up against a tree or a
// wall. Pull in before the first solid, keeping broken objects out of the
// clearance check. All coordinates follow the body even off the route.
function fromFront(c,car,v,world,shake=1){
  const speed=clamp(v.speed/130,0,1)
  // Buses and trucks need more room, and a higher eye to see behind them.
  const {halfLength=0}=v.spec,extra=halfLength>2.7?halfLength:0
  const reach=5.96+extra+.46*speed
  let d=reach
  for(let i=1;i<=26;i++){
    const t=i/26
    point.set(0,1.21+(.76+extra*.25)*t,-t*reach).applyQuaternion(car.quaternion).add(car.position)
    const obstacles=world?.course?.near(point.x,point.z)
    if(!obstacles)continue
    let blocked=false
    for(const o of obstacles){
      if(v.cleared.has(o.id))continue
      if(sphereContact(o,point,.25,normal)){blocked=true;break}
    }
    if(blocked){d=Math.max(.1,t*reach-.27);break}
  }
  const close=1-clamp((d-extra-2)/2.8,0,1)
  c.position.set(0,1.97+extra*.25+.39*close+v.shake*.022*shake,-d)
    .applyQuaternion(car.quaternion).add(car.position)
  target.set(0,1.08+extra*.12+close*.12,1.78+close*2.7).applyQuaternion(car.quaternion).add(car.position)
  liftEye(c.position,target,world,.44)
  c.lookAt(target)
  c.fov=42+speed*3.1+close*13
}

const cabin={broadcast:true,rearCabin:true,place(c,car,v,world,shake=1){onboard(c,car,v,true,shake)}}
const deck={broadcast:true,place(c,car,v,world,shake=1){onboard(c,car,v,false,shake)}}
const front={broadcast:true,place:fromFront}
export const lookBack=mode=>mode===2?front:mode===1?deck:cabin
