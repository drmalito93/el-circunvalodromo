import * as T from 'three'
import {HeadsetBoards} from './vrPanel.js'
import {HeadsetPads} from './vrInput.js'
import {perch} from './drivingViews.js'
import {strained} from './detail.js'
import {standalone} from './phone.js'

// Virtual reality through the browser's WebXR: on a computer with a headset
// connected to it, or in the headset's own browser, which gets a lighter stage.
export async function headsetReady(){
  if(!globalThis.navigator?.xr)return false
  try{return await navigator.xr.isSessionSupported('immersive-vr')}catch{return false}
}
// Call it straight from a click: the browser asks for one.
export const requestHeadset=()=>navigator.xr.requestSession('immersive-vr',{optionalFeatures:['layers']})

const sharpness={minimum:.7,low:.8,medium:.9,high:1,ultra:1.2}
const rank=['minimum','low','medium','high','ultra']
const atMost=(level,cap)=>rank[Math.min(rank.indexOf(level),rank.indexOf(cap))]
// Both eyes draw the road. The film effects and the puddle mirror are made
// for one flat picture, so they stay out whatever the preset.
export function headsetDetail(detail,auto,strain=0,cut=1,own=standalone){
  if(own)return {...detail,cut}
  const out={...detail,effects:atMost(detail.effects,'medium'),reflections:atMost(detail.reflections,'low')}
  if(!auto)return out
  return strained({...out,plants:atMost(out.plants,'medium'),distance:atMost(out.distance,'medium')},strain?2:0)
}

// What a headset on its own gives up, in order, to keep its pace: its mirrors,
// the share of its pixels along each side, and how far the stage reaches.
export const ladder=[[1,1],[1,1],[.86,1],[.86,.8],[.74,.8],[.74,.62],[.62,.5]]
// The slowest refresh that is still comfortable leaves the most time per picture.
export const steadyRate=rates=>{
  const fit=[...rates||[]].filter(n=>n>=72)
  return fit.length?Math.min(...fit):null
}
// The three scenes of a picture have different depths, and none is of use to
// the headset. Without its depth buffer the smoothing of edges costs a
// mobile card almost nothing.
async function withoutDepth(action){
  const lens=globalThis.XRWebGLBinding?.prototype,make=lens?.createProjectionLayer
  if(!make)return action()
  lens.createProjectionLayer=function(init){return make.call(this,{...init,depthFormat:0})}
  try{return await action()}finally{lens.createProjectionLayer=make}
}

// The browser gives each eye's lens for one near and far distance. The cabin
// and the road need their own, so replace only those two numbers.
export function setDepth(projection,near,far){
  const e=projection.elements
  e[10]=(far+near)/(near-far)
  e[14]=2*far*near/(near-far)
  return projection
}
// Straight ahead for the driver: where the head is, and only its bearing.
export function straighten(head,out=new T.Matrix4()){
  const e=head.elements,bearing=Math.atan2(e[8],e[10])
  return out.makeRotationY(bearing).setPosition(e[12],e[13],e[14]).invert()
}
// The physics moves in fixed steps, and a headset shows the leftover as a
// tremble at the roadside. Carry the car on for the time not yet simulated.
const forward=new T.Vector3(),turn=new T.Quaternion(),up=new T.Vector3(0,1,0)
export function carryOn(car,{u=0,v=0,rate=0,excursion},seconds){
  if(excursion||!seconds)return 0
  car.position.add(forward.set(v,0,-u).applyQuaternion(car.quaternion).multiplyScalar(seconds))
  car.quaternion.premultiply(turn.setFromAxisAngle(up,-rate*seconds))
  return rate*seconds
}

const level=new T.Euler(0,0,0,'YXZ')
export class Headset{
  constructor(view,ui,controls){
    Object.assign(this,{view,controls,live:false,ahead:0,strain:0})
    this.boards=new HeadsetBoards(ui)
    this.pads=new HeadsetPads()
    this.rig=new T.Object3D()
    this.eye=new T.PerspectiveCamera(90,1,.1,1000)
    this.rig.add(this.eye)
    this.home=new T.Matrix4()
    this.seat=new T.Matrix4()
    this.step=new T.Matrix4()
    this.pane={width:1,height:1}
    this.slow=[0,0]
    this.rung=0;this.rate=72;this.fps=0
  }
  get mirrors(){return !standalone||!this.rung}
  get cut(){return standalone?ladder[this.rung][1]:1}
  async start(session,{onFrame,onEnd,onAway}){
    const {view,controls}=this,{xr}=view.r
    this.session=session
    this.ended=onEnd
    // Three.js puts the canvas back first, and then says so.
    xr.addEventListener('sessionend',this.onOver=()=>this.close())
    session.addEventListener('visibilitychange',()=>{if(session.visibilityState!=='visible')onAway()})
    // The cameras are placed by hand, once per scene.
    xr.cameraAutoUpdate=false
    xr.setReferenceSpaceType('local')
    xr.setFramebufferScaleFactor(standalone?1:sharpness[view.base.resolution]??1)
    xr.setFoveation(standalone?1:0)
    xr.setAnimationLoop((now,frame)=>this.frame(now,frame,onFrame))
    try{
      if(standalone){
        const rate=steadyRate(session.supportedFrameRates)
        if(rate)await session.updateTargetFrameRate(rate).then(()=>{this.rate=rate},()=>{})
        await withoutDepth(()=>xr.setSession(session))
      }else await xr.setSession(session)
    }catch(error){
      session.end().catch(()=>{})
      throw error
    }
    if(this.closed)throw Error('The headset closed the session')
    xr.getReferenceSpace().addEventListener?.('reset',()=>this.centre())
    controls.headset=this.pads.input
    view.vr=this
    this.centre()
  }
  centre(){this.lost=true}
  frame(now,frame,draw){
    if(this.closed||this.view.vr!==this)return
    const {r}=this.view,pose=frame.getViewerPose(r.xr.getReferenceSpace())
    if(!pose)return
    if(this.lost){
      this.lost=false
      straighten(new T.Matrix4().fromArray(pose.transform.matrix),this.home)
    }
    this.target=r.getRenderTarget()
    this.samples=this.target?.samples
    // Takes effect from the next picture on.
    if(standalone)for(const eye of pose.views)eye.requestViewportScale?.(ladder[this.rung][0])
    const [{viewport}]=r.xr.getCamera().cameras
    this.pane.width=viewport.z;this.pane.height=viewport.w
    this.live=true
    this.drawn=false
    try{draw(now)}finally{
      this.live=false
      // Nothing may touch the headset's picture until its next frame.
      r.setRenderTarget(null)
    }
  }
  keys(racing,now){return this.pads.read(this.session.inputSources,racing,now)}
  // Drop the farthest scenery when the picture stays under 60 a second.
  watch(dt){
    const {view,slow}=this
    if(standalone)return this.pace(dt)
    if(this.strain||view.preset!=='auto'||!(dt>0)||dt>.1)return
    slow[0]+=dt
    if(++slow[1]<240)return
    if(slow[0]/slow[1]>1/60){this.strain=1;view.easeScenery()}
    slow[0]=slow[1]=0
  }
  // Choosing the same picture again makes Three.js attach it anew, and a mobile
  // card then stores and reloads all of it.
  face(){
    const {r}=this.view
    if(!standalone||r.getRenderTarget()!==this.target)r.setRenderTarget(this.target)
  }
  // On its own it goes down one rung at a time, and never back up: the change
  // itself would be seen, over and over.
  pace(dt){
    const {slow}=this
    if(!(dt>0)||dt>.1)return
    slow[0]+=dt
    if(++slow[1]<150)return
    this.fps=slow[1]/slow[0]
    slow[0]=slow[1]=0
    if(this.fps<this.rate*.93&&this.rung<ladder.length-1){this.rung++;this.view.easeScenery()}
  }
  // Draw one scene for both eyes, with the seat at `place` in that scene.
  render(scene,place,near,far,layers=1,last=false){
    const {r}=this.view,{xr}=r,{rig,eye}=this,both=xr.getCamera()
    for(const camera of both.cameras){
      setDepth(camera.projectionMatrix,near,far)
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    }
    rig.matrixWorld.multiplyMatrices(place,this.home)
    this.face()
    // Three.js settles the edges after every scene, and a headset's browser then
    // lets go of the unsettled picture that the next scene draws on. Settle once.
    const hold=standalone&&!last&&this.samples
    if(hold)this.target.samples=0
    xr.enabled=true
    try{
      xr.updateCamera(eye)
      // Three.js reserves layers 1 and 2 for the eyes. Here they are scenery.
      both.layers.mask=layers
      for(const camera of both.cameras)camera.layers.mask=layers
      r.render(scene,eye)
    }finally{
      xr.enabled=false
      if(hold)this.target.samples=this.samples
    }
  }
  // The road, before the cabin. Onboard, the head moves with the body shell.
  road(mode,shoulder,layers){
    const {view,seat}=this,{r,cam,cockpit}=view,car=view.ext.root
    if(mode===0){
      car.updateWorldMatrix(true,false)
      this.chair=this.place(cockpit,shoulder)
      const {origin}=perch(view.car.livery?.family)
      seat.copy(car.matrixWorld).multiply(this.step.makeTranslation(...origin)).multiply(this.chair)
    }else{
      // From outside, only the bearing follows. The horizon stays level.
      level.setFromQuaternion(cam.quaternion,'YXZ')
      level.x=level.z=0
      seat.makeRotationFromEuler(level).setPosition(cam.position)
    }
    this.face()
    r.clear()
    this.render(view.scene,seat,mode===0?.25:.12,cam.far,layers)
    this.drawn=true
  }
  place({camera},shoulder){
    const {rail}=perch(this.view.car.livery?.family)
    return (this.cabinSeat??=new T.Matrix4()).makeTranslation(...(shoulder?[rail.x,rail.y,rail.z]:camera.position.toArray()))
  }
  cabin(){
    const {view}=this
    this.face()
    view.r.clearDepth()
    this.render(view.cockpit.scene,this.chair,.03,12)
  }
  // Without a stage the car waits in the workshop.
  workshop(loading){
    const {view}=this,{r,studio}=view
    if(!loading&&view.ext&&view.ext.root.parent!==studio)view.showroom()
    view.wall.visible=false
    this.face()
    r.clear()
    this.render(studio,this.seat.makeRotationY(-2.05).setPosition(-2.5,1.35,-3.6),.1,60)
  }
  words(now,screen,driving,outside=false){
    const {boards,view}=this
    boards.update(now,screen,driving,outside)
    this.face()
    this.render(boards.scene,this.step.identity(),.1,20,1,true)
  }
  end(){this.session?.end().catch(()=>{})}
  close(){
    if(this.closed)return
    this.closed=true
    const {view,controls}=this,{xr}=view.r
    xr.removeEventListener('sessionend',this.onOver)
    xr.setAnimationLoop(null)
    xr.enabled=false
    xr.cameraAutoUpdate=true
    if(view.vr===this)view.vr=null
    controls.headset=null
    this.boards.dispose()
    this.ended?.()
  }
}
