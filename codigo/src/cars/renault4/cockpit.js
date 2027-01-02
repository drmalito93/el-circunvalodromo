import * as T from 'three'
import {cabinMaterials,group} from '../dacia1300/cabParts.js'
import {rearview} from '../dacia1300/cabGlass.js'
import {rainOnGlass} from '../dacia1300/beads.js'
import {wiperAssembly,pane} from '../dacia1300/linkage.js'
import {fracturedPane} from '../dacia1300/windscreenDamage.js'
import {pressParts} from '../dacia1300/deformation.js'
import {exposure} from '../dacia1300/exposure.js'
import {driver} from '../dacia1300/driver.js'
import {gate} from '../dacia1300/movements.js'
import {perch,rollingMotion} from '../../drivingViews.js'
import {ornaments} from '../bogota/adornos.js'
import {dashLamps,needle,loadModel,trinkets} from './model.js'
import {lever,rod} from './lever.js'
import {handbrake} from './handbrake.js'

/** The model's own cabin, seen from the seat it was built around. */
export async function createCockpit(entry){
  const {groups,m:finish}=await loadModel(entry)
  const {origin,rail:mount}=perch('renault4')
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(60.5,16/9,.022,5)
  const cabin=group(scene),car=new T.Group()
  car.position.set(-origin[0],-origin[1],-origin[2])
  const {carroceria,interior,aguja,palanca,volante}=groups
  car.add(carroceria,interior,aguja,palanca)
  cabin.add(car)
  // Hands reach for the wheel in cabin coordinates.
  volante.position.add(car.position)
  cabin.add(volante)
  const sway=ornaments(car,trinkets)
  const inner=interior.children.find(o=>o.material.name.endsWith('espejos'))
  if(inner)inner.visible=false

  const m=cabinMaterials()
  const {mirror,outside,setMirror,updateMirror}=rearview(cabin,m)
  // Lay the live reflection over the glass of the model's own door mirror.
  for(const o of outside.children)if(o.material?.name!=='Door mirror glass')o.visible=false
  outside.updateMatrix()
  const door=new T.Matrix4().compose(new T.Vector3(-.386,-.219,-.548),
    new T.Quaternion().setFromEuler(new T.Euler(-.05,.44,0,'YXZ')),new T.Vector3(.96,1.05,1))
  const bracket=group(cabin)
  bracket.matrixAutoUpdate=false
  bracket.matrix.multiplyMatrices(door,outside.matrix.clone().invert())
  bracket.add(outside)
  // Rain, wipers and cracks are worked out on the Dacia's windscreen. This
  // one is narrower and steeper, so the same sheet is fitted over it.
  const screen=group(cabin,.045,-.067,-.294)
  screen.scale.set(.72,.958,.36)
  const glass=fracturedPane(screen),sweepScreen=wiperAssembly(screen,pane),beads=rainOnGlass(screen)
  const pose=driver(cabin,volante,m,true)
  const expose=exposure(scene,cabin,origin),lampsOf=dashLamps(finish)
  let ambient
  const lightCabin=(...light)=>{ambient=light[3];expose(...light)}
  const dents=pressParts(carroceria.children)

  const motion={upright:false,knob:new T.Vector3(),handle:new T.Vector3()}
  const pull=handbrake(car,m)
  function shift(view){
    gate(view,motion)
    const {slide,twist,knob}=lever(motion,view.gear)
    // Turn about the rod, which runs along the car at the height of the gaiter.
    palanca.rotation.z=twist
    palanca.position.set(rod.x-rod.x*Math.cos(twist)+rod.y*Math.sin(twist),
      rod.y-rod.x*Math.sin(twist)-rod.y*Math.cos(twist),slide)
    motion.knob.set(...knob).add(car.position)
    pull(motion.brake,motion.handle)
    motion.handle.add(car.position)
    return motion
  }

  let mounted=false
  function resize(aspect,shoulder=mounted){
    camera.aspect=Math.max(.25,aspect||16/9)
    mounted=shoulder
    camera.fov=shoulder?mount.fov:60.5
    if(shoulder)camera.position.set(mount.x,mount.y,mount.z)
    else camera.position.set(.007,.01,.117)
    mirror.position.set(.3,.122,-.42)
    mirror.scale.setScalar(.8)
    mirror.rotation.y=-.3
    camera.updateProjectionMatrix()
  }
  function update(view={}){
    const {steeringAngle=0,speed=0,rpm=0,roll=0,pitch=0,heave=0,aspect=camera.aspect,time=0,throttle=0,brake=0,
      shake=1,sweep=0,rain=0,rainClock=0,lateral=0,forward=0,shakeSpeed=0,background,cover=0,look=0,shoulder=false}=view
    if(aspect!==camera.aspect||shoulder!==mounted)resize(aspect,shoulder)
    camera.rotation.set(shoulder?-mount.pitch:-.043,shoulder?-mount.yaw:-look,0,'YXZ')
    const vibration=(.00013+throttle*.00033)*Math.min(1,rpm/850)*rollingMotion(speed)
    const clamp=T.MathUtils.clamp,steady=shoulder?.15:1
    cabin.position.set(clamp(roll*.12,-.014,.014),
      clamp(heave*.21+shakeSpeed*.018,-.013,.013)+Math.sin(time*117)*vibration,
      .004*brake-.002*throttle-.0013*forward).multiplyScalar(shake*steady)
    cabin.rotation.x=clamp(pitch*.085,-.009,.009)*shake*steady
    cabin.rotation.z=-clamp(roll*.11,-.012,.012)*shake*steady
    volante.rotation.z=-steeringAngle
    aguja.rotation.z=needle(speed,entry.topMark)
    lampsOf(view,ambient)
    pose(view,shift(view))
    sway({time,lateral,forward,roll,pitch,heave})
    dents(view.condition)
    glass(view.condition)
    sweepScreen(sweep)
    beads(rain,rainClock,sweep,speed,lateral,background,cover)
    updateMirror(view)
  }
  resize(camera.aspect)
  update()
  return {scene,camera,update,resize,setMirror,lightCabin,mirror,outside}
}
