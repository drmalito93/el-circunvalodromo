import {competitionCabin} from '../raid/cabin.js'
import {forwardView} from '../coachworks/forwardView.js'
import {driverStation} from '../coachworks/dashboard.js'
import {liftBonnet} from './attachments.js'
import {bonnetDamage} from './deformation.js'
import {fracturedPane} from './windscreenDamage.js'
import * as THREE from 'three'
import { batch, cabinMaterials, group } from './cabParts.js'
import { makeInstruments } from './cabDials.js'
import { column, dashboard, steering } from './cabFittings.js'
import { glassAndTrim, rearview } from './cabGlass.js'
import { lowerCabin } from './cabLower.js'
import { wiperAssembly,pane } from './linkage.js'
import { exposure } from './exposure.js'
import { rainOnGlass } from './beads.js'
import { perch, rollingMotion } from '../../drivingViews.js'
import { driver } from './driver.js'

/** Dedicated near-field pass with a matching road-view projection. */
export function createCockpit(entry) {
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(60.5, 16 / 9, .022, 4)
  camera.position.set(.007, .01, .117)
  camera.rotation.x=-.043
  const cabin = group(scene)
  const fixed = group(cabin)
  const m = cabinMaterials()
  if(entry?.colour)m.paint.color.set(entry.colour)
  const family=entry?.family,raid=!!entry?.raid
  const {rail:mount,origin}=perch(family)
  if(!family)dashboard(fixed, m,entry?.renault)
  const shifter=lowerCabin(fixed,m,cabin,family,raid)
  const hood=group(cabin)
  glassAndTrim(fixed,m,entry,hood)
  if(!family)batch(hood)
  const {wheel,swing} = steering(cabin, fixed, m,family,raid,entry?.renault)
  const instruments = family?driverStation(fixed,cabin,m,family,raid):makeInstruments(fixed, cabin, m, column, -.252, -.769, -.285,entry?.works,entry?.gordini)
  const { mirror, outside, setMirror, updateMirror } = rearview(cabin, m, family)
  const rallyEquipment=raid?competitionCabin(fixed,cabin,m):null
  batch(fixed)
  const dents=family?forwardView(hood,m,entry):bonnetDamage(hood),glass=fracturedPane(cabin)
  const sweepScreen=wiperAssembly(cabin,pane)
  const beads=rainOnGlass(cabin)
  const pose=driver(cabin,wheel,m,entry?.renault)

  const lightCabin=exposure(scene,cabin,origin)

  let mounted=false
  function resize(aspect,shoulder=mounted) {
    camera.aspect = Math.max(.25, aspect || 16 / 9)
    mounted=shoulder
    camera.fov=shoulder?mount.fov:60.5
    if(shoulder){
      camera.position.set(mount.x,mount.y,mount.z)
      mirror.position.set(.352,.186,-.346)
      mirror.scale.setScalar(1)
      mirror.rotation.y=-.19
      camera.updateProjectionMatrix()
      return
    }
    camera.position.set(.007,.01,.117)
    camera.updateProjectionMatrix()
    // Move the glass toward the center on narrow viewports to keep the full reflection.
    mirror.position.set(camera.position.x+.335 * Math.min(.86, .301 * camera.aspect), .147, -.216)
    mirror.scale.setScalar(Math.min(.67, .62 * camera.aspect))
    mirror.rotation.y = -Math.min(.18, camera.aspect * .13)
  }

  function update(view={}) {
    const {
    steeringAngle = 0, speed = 0, rpm = 0, roll = 0, pitch = 0, heave = 0,
    aspect = camera.aspect, time = 0, throttle = 0, brake = 0, shake = 1, sweep = 0,
    rain = 0, rainClock = 0, lateral = 0, forward = 0, shakeSpeed = 0, background, odometer = 0, cover = 0,
    look = 0, lights = false, handbrake = false, shoulder=false,
    }=view
    if (aspect !== camera.aspect||shoulder!==mounted) resize(aspect,shoulder)
    camera.rotation.set(shoulder?-mount.pitch:-.043,shoulder?-mount.yaw:-look,0,'YXZ')
    const vib = (.00011 + throttle * .00029) * Math.min(1, rpm / 850) * rollingMotion(speed)
    cabin.position.x = THREE.MathUtils.clamp(roll * .12, -.014, .014) * shake
    cabin.position.y = (THREE.MathUtils.clamp(heave * .21 + shakeSpeed*.018, -.013, .013) + Math.sin(time * 117) * vib) * shake
    cabin.position.z = (.004 * brake - .002 * throttle - .0013*forward) * shake
    cabin.rotation.x = THREE.MathUtils.clamp(pitch * .085, -.009, .009) * shake
    cabin.rotation.z = -THREE.MathUtils.clamp(roll * .11, -.012, .012) * shake
    if(shoulder){
      cabin.position.multiplyScalar(.16)
      cabin.rotation.x*=.14
      cabin.rotation.z*=.14
    }
    // The rack and the steering wheel have a single angle source. Rotate in
    // the local plane of the rim, keeping the column and key stationary.
    wheel.rotation.z = -steeringAngle
    pose(view,shifter(view))
    swing(rainClock,forward,lateral,shakeSpeed)
    dents(view.condition)
    if(!family)liftBonnet(hood,view.condition)
    glass(view.condition)
    sweepScreen(sweep)
    beads(rain,rainClock,sweep,speed,lateral,background,cover)
    updateMirror(view)
    rallyEquipment?.(view)
    instruments(time, Math.abs(speed), rpm, throttle, roll, odometer, lights, handbrake, view.litres, view.condition,view.fourWheelDrive)
  }
  resize(camera.aspect)
  update()
  return { scene, camera, update, resize, setMirror, lightCabin, mirror, outside }
}
