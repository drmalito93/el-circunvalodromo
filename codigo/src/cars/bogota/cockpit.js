import * as T from 'three'
import {cabinMaterials,group,mesh} from '../dacia1300/cabParts.js'
import {rearview} from '../dacia1300/cabGlass.js'
import {rainOnGlass} from '../dacia1300/beads.js'
import {wiperAssembly} from '../dacia1300/linkage.js'
import {fitScreen,frontGlass,layOnGlass,seatScreen} from './windscreen.js'
import {fracturedPane} from '../dacia1300/windscreenDamage.js'
import {pressParts} from '../dacia1300/deformation.js'
import {exposure} from '../dacia1300/exposure.js'
import {driver} from '../dacia1300/driver.js'
import {gate} from '../dacia1300/movements.js'
import {perch,rollingMotion} from '../../drivingViews.js'
import {ornaments} from './adornos.js'
import {dangle} from './dice.js'
import {dials,display,loadModel} from './model.js'
import {PopUps} from './popups.js'

// An egg-shaped mirror: the same glass, cut to an ellipse.
function round(glass){
  glass.geometry.computeBoundingBox()
  const {min,max}=glass.geometry.boundingBox,w=max.x-min.x,h=max.y-min.y
  const g=new T.CircleGeometry(.5,40).scale(w,h,1).translate((min.x+max.x)/2,(min.y+max.y)/2,max.z),uv=g.attributes.uv
  // Mirrored from side to side, like the glass it replaces.
  for(let i=0;i<uv.count;i++)uv.setX(i,1-uv.getX(i))
  glass.geometry=g
}

/** The model's own cabin, seen from the driver's seat. */
export async function createCockpit(entry){
  const {groups,spec}=await loadModel(entry)
  const {origin,rail:mount}=perch(entry.family)
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(60.5,16/9,.022,6)
  const cabin=group(scene),car=new T.Group()
  car.position.set(-origin[0],-origin[1],-origin[2])
  const {carroceria,vidrios,interior,volante,tapas,dados,retrovisor}=groups
  if(retrovisor)retrovisor.visible=false
  const gauges=spec.dials.digital?display(spec.dials):dials(spec.dials,entry.redline)
  car.add(carroceria,interior,tapas,gauges.object)
  // The windscreen is drawn apart, but a dark film on the glass stays in view.
  const films=vidrios.children.filter(o=>o.material.name==='Car polarizado')
  if(films.length)car.add(...films)
  if(spec.film)for(const o of films)o.material.opacity=spec.film.cabin
  cabin.add(car)
  const popups=spec.popups&&new PopUps(spec.popups,tapas)
  // Hands reach for the wheel in cabin coordinates.
  volante.position.add(car.position)
  cabin.add(volante)
  if(dados)car.add(dados)
  const swing=dangle(dados),sway=spec.trinkets&&ornaments(car,spec.trinkets)

  const instruments=spec.instruments?.(car)
  const choke=interior.getObjectByName('ahogo toggle'),chokeLamp=interior.getObjectByName('ahogo lamp')

  const m=cabinMaterials()
  const {mirror,outside,setMirror,updateMirror}=rearview(cabin,m)
  // Lay the live reflections over the glass of the model's own mirrors.
  for(const o of outside.children)if(o.material?.name!=='Door mirror glass')o.visible=false
  if(spec.oval)round(outside.children.find(o=>o.material?.name==='Door mirror glass'))
  outside.updateMatrix()
  const [gx,gy,gz,wide,tall,turn]=spec.glass
  const door=new T.Matrix4().compose(new T.Vector3(gx,gy,gz).add(car.position),
    new T.Quaternion().setFromEuler(new T.Euler(-.03,turn,0,'YXZ')),new T.Vector3(wide,tall,1))
  const bracket=group(cabin)
  bracket.matrixAutoUpdate=false
  bracket.matrix.multiplyMatrices(door,outside.matrix.clone().invert())
  bracket.add(outside)
  const eye=new T.Vector3(.007+spec.eye[0],.01+spec.eye[1],.117+spec.eye[2])
  const hit=frontGlass(vidrios,spec.screen),screen=fitScreen(cabin,seatScreen(spec.screen,hit),origin)
  const glass=fracturedPane(screen),sweepScreen=wiperAssembly(screen,layOnGlass(screen,origin,eye,hit)),beads=rainOnGlass(screen)
  const pose=driver(cabin,volante,m,true)
  const lightCabin=exposure(scene,cabin,origin)
  const dents=pressParts(carroceria.children)

  // The grip of the lever in car coordinates, where the cabin shows one.
  // The others, with a pedal, a button or a valve, rest the hand by the seat.
  const handle=spec.handbrake?new T.Vector3(...spec.handbrake).add(car.position):new T.Vector3(.24,-.62,-.12)
  const motion={upright:false,knob:new T.Vector3(),handle}
  const knob=new T.Vector3(...(spec.lever||spec.knob)).add(car.position)
  let stick=groups.palanca
  if(spec.lever){
    stick=group(cabin,knob.x,knob.y-.17,knob.z)
    mesh(stick,new T.CylinderGeometry(.007,.009,.16,12),m.graphite,0,.08,0)
    mesh(stick,new T.CylinderGeometry(.013,.05,.07,20),m.rubber,0,.02,0)
    mesh(stick,new T.SphereGeometry(.024,20,14),m.bakelite,0,.17,0)
  }
  function shift(view){
    gate(view,motion)
    const across=view.gear?motion.horizontal:0,along=view.gear?motion.longitudinal:0
    // A long lever needs less of an angle for the same travel at the knob.
    const lever=spec.throw??1
    if(stick)stick.rotation.set(along*.13*lever,0,-across*.12*lever)
    motion.knob.set(knob.x+(stick?.02*across:.006*across),knob.y+.03,knob.z+(stick?.022:.008)*along)
    return motion
  }

  let mounted=false
  function resize(aspect,shoulder=mounted){
    camera.aspect=Math.max(.25,aspect||16/9)
    mounted=shoulder
    camera.fov=shoulder?mount.fov:spec.fov??60.5
    if(shoulder)camera.position.set(mount.x,mount.y,mount.z)
    else camera.position.copy(eye)
    mirror.position.set(...spec.centre).add(car.position)
    mirror.scale.setScalar(.92)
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
    gauges.set(rpm,speed,view)
    instruments?.({time,rpm,throttle})
    if(choke){
      choke.rotation.x=view.choke?-.42:.42
      chokeLamp.material.emissiveIntensity=view.choke?1.2+1.3*(view.shut||0):0
    }
    pose(view,shift(view))
    swing({time,lateral,forward,roll,pitch})
    sway?.({time,lateral,forward,roll,pitch,heave})
    popups?.follow(view.lights,rainClock)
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
