import * as T from 'three'
import {HeadsetBoards} from './vrPanel.js'
import {HeadsetPads} from './vrInput.js'
import {perch} from './drivingViews.js'
import {strained} from './detail.js'
import {standalone} from './phone.js'
import {Twins} from './twins.js'
import {SlimCabin,solidLayer,glassLayer} from './slim.js'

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

// What a headset on its own gives up to keep its pace, after its mirrors: the
// share of its pixels along each side, and how far the stage reaches. Fewer
// pixels only help the graphics card, and a shorter stage helps both.
export const shares=[1,.86,.74,.62],reaches=[1,.8,.62,.5]
export const rungs=shares.length+reaches.length
// The three ways to draw, from the fastest to the one that every headset knows.
export const ways=['twin','flat','plain']
// The slowest refresh that is still comfortable leaves the most time per picture.
export const steadyRate=rates=>{
  const fit=[...rates||[]].filter(n=>n>=72)
  return fit.length?Math.min(...fit):null
}
// The three scenes of a picture have different depths, and none is of use to
// the headset. Without its depth buffer the smoothing of edges costs a
// mobile card almost nothing.
// `plain` draws through the older kind of picture instead, which every headset
// knows: the way out when the faster one stays black.
async function withoutDepth(plain,twin,action){
  const lens=globalThis.XRWebGLBinding?.prototype,make=lens?.createProjectionLayer
  if(!make)return action()
  if(plain)delete lens.createProjectionLayer
  else lens.createProjectionLayer=function(init){return make.call(this,{...init,depthFormat:0,...twin?{textureType:'texture-array'}:{}})}
  try{return await action()}finally{lens.createProjectionLayer=make}
}
// Three.js settles the edges after every scene, and a headset's browser then
// lets go of the unsettled picture that the next scene draws on. Until the last
// scene, neither step may reach the card.
const settling=['blitFramebuffer','invalidateFramebuffer'],skip=()=>{}
export function unsettled(gl,mine,action){
  for(const name of settling){
    const own=gl[name]
    gl[name]=(...a)=>mine()?skip():own.apply(gl,a)
  }
  try{return action()}finally{for(const name of settling)delete gl[name]}
}
// A browser may stop the page's own clock while the headset shows the session,
// so whatever waits for a picture also counts on a timer.
export const nextPicture=()=>new Promise(resolve=>{
  const late=setTimeout(resolve,120)
  requestAnimationFrame(()=>{clearTimeout(late);resolve()})
})
const patience=12000
// The share of the depth that the cabin takes, when it goes before the road.
const cabinDepth=.08,wiped=new T.Color()

// How long the graphics card takes, where the browser tells. One picture in
// twenty is enough, and the answer comes some pictures later.
export class CardClock{
  constructor(gl){
    this.gl=gl
    this.ext=gl.getExtension('EXT_disjoint_timer_query_webgl2')
    this.turn=0;this.ms=0
  }
  begin(){
    const {gl,ext}=this
    if(!ext)return
    if(this.query){
      if(!gl.getQueryParameter(this.query,gl.QUERY_RESULT_AVAILABLE))return
      if(!gl.getParameter(ext.GPU_DISJOINT_EXT)){
        const ms=gl.getQueryParameter(this.query,gl.QUERY_RESULT)/1e6
        this.ms=this.ms?this.ms*.7+ms*.3:ms
      }
      gl.deleteQuery(this.query)
      this.query=null
    }
    if(this.turn++%20)return
    gl.beginQuery(ext.TIME_ELAPSED_EXT,this.query=gl.createQuery())
    this.running=true
  }
  end(){
    if(!this.running)return
    this.running=false
    this.gl.endQuery(this.ext.TIME_ELAPSED_EXT)
  }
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
    // The row of a leaderboard under the stick.
    this.reading=null
    this.slow=[0,0,0]
    this.rung=this.fewer=this.nearer=0;this.rate=72;this.fps=0;this.busy=0
    // For a report: the pictures drawn and what was wrong with them.
    this.pictures=0;this.look='';this.trouble=false
  }
  get mirrors(){return !standalone||!this.rung}
  get cut(){return standalone?reaches[this.nearer]:1}
  async start(session,{onFrame,onEnd,onAway,way='twin'}){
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
        const plain=way==='plain',whole=!plain&&!!globalThis.XRWebGLBinding?.prototype.createProjectionLayer
        if(whole&&way==='twin'&&Twins.ready(view.r))this.twins=new Twins(view.r)
        // A step that never answers would leave the headset black for good.
        let late
        const given=new Promise((_,no)=>{
          late=setTimeout(()=>no(Error('The headset did not answer')),patience)
          session.addEventListener('end',()=>no(Error('The headset closed the session')))
        })
        try{await Promise.race([withoutDepth(plain,!!this.twins,()=>xr.setSession(session)),given])}finally{clearTimeout(late)}
        // Some headsets only answer this once they show pictures. Don't wait.
        const rate=steadyRate(session.supportedFrameRates)
        if(rate)session.updateTargetFrameRate?.(rate)?.then(()=>{this.rate=rate},()=>{})
      }else await xr.setSession(session)
      this.stage=this.twins?'M':session.renderState?.layers?.length?'L':'B'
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
    // Takes effect from the next picture on.
    if(standalone)for(const eye of pose.views)eye.requestViewportScale?.(shares[this.fewer])
    const [{viewport}]=r.xr.getCamera().cameras
    this.pane.width=viewport.z;this.pane.height=viewport.w
    this.live=true
    this.drawn=false
    const began=performance.now(),card=this.card??=new CardClock(r.getContext())
    if(standalone)card.begin()
    try{draw(now)}finally{
      this.live=false
      card.end()
      this.work=performance.now()-began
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
  // itself would be seen, over and over. `busy` is the share of the time that
  // the processor spends on the pictures: when it is most of it, fewer pixels
  // would only blur the road.
  pace(dt){
    const {slow}=this
    if(!(dt>0))return
    slow[0]+=Math.min(dt,.1)
    slow[2]+=(this.work||0)/1000
    if(++slow[1]<30||slow[0]<2)return
    this.fps=slow[1]/slow[0]
    this.busy=slow[2]/slow[0]
    slow[0]=slow[1]=slow[2]=0
    if(this.fps>=this.rate*.93||this.rung>=rungs-1)return
    if(this.rung++){
      const pixels=this.fewer<shares.length-1,reach=this.nearer<reaches.length-1
      if(pixels&&(!reach||this.busy<.6&&this.fewer<=this.nearer))this.fewer++
      else this.nearer++
    }
    this.view.easeScenery()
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
    xr.enabled=true
    try{
      xr.updateCamera(eye)
      // Three.js reserves layers 1 and 2 for the eyes. Here they are scenery.
      both.layers.mask=layers
      for(const camera of both.cameras)camera.layers.mask=layers
      if(this.twins)this.twins.render(scene,eye,both)
      else if(standalone&&!last)unsettled(r.getContext(),()=>r.getRenderTarget()===this.target,()=>r.render(scene,eye))
      else r.render(scene,eye)
    }finally{
      xr.enabled=false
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
    this.drawn=true
    // On its own, the road waits for the cabin: the card then skips the large
    // part of it that the cabin hides.
    if(standalone&&mode===0){this.behind=layers;return}
    this.face()
    r.clear()
    this.render(view.scene,seat,mode===0?.25:.12,cam.far,layers)
  }
  place({camera},shoulder){
    const {rail}=perch(this.view.car.livery?.family)
    return (this.cabinSeat??=new T.Matrix4()).makeTranslation(...(shoulder?[rail.x,rail.y,rail.z]:camera.position.toArray()))
  }
  cabin(){
    const {view}=this,{r,cockpit}=view
    this.face()
    if(!standalone){
      r.clearDepth()
      this.render(cockpit.scene,this.chair,.03,12)
      return
    }
    this.trim(cockpit)
    // The cabin keeps the nearest part of the depth for itself.
    const gl=r.getContext(),{scene}=cockpit,stage=view.scene,{background}=stage,alpha=r.getClearAlpha()
    r.getClearColor(wiped)
    if(background?.isColor)r.setClearColor(background,1)
    r.clear()
    // With a colour behind it, Three.js would wipe the cabin first.
    stage.background=null
    try{
      gl.depthRange(0,cabinDepth)
      this.render(scene,this.chair,.03,12,1<<solidLayer)
      gl.depthRange(cabinDepth,1)
      this.render(stage,this.seat,.25,view.cam.far,this.behind)
      gl.depthRange(0,cabinDepth)
      scene.matrixWorldAutoUpdate=false
      this.render(scene,this.chair,.03,12,1<<glassLayer)
    }finally{
      scene.matrixWorldAutoUpdate=true
      stage.background=background
      r.setClearColor(wiped,alpha)
      gl.depthRange(0,1)
    }
  }
  trim(cockpit){
    if(this.slim?.scene!==cockpit.scene){
      this.slim?.restore()
      this.slim=new SlimCabin(cockpit)
      this.sorted=0
    }
    // A cracked windscreen, for one, appears along the way.
    if(!(this.sorted++%40))this.slim.sort()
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
    boards.update(now,screen,driving,outside,this.reading)
    this.face()
    this.render(boards.scene,this.step.identity(),.1,20,1,true)
    if(standalone&&++this.pictures===20)this.inspect()
    else this.twins?.finish()
  }
  // Once, early on: is there a picture at all?
  inspect(){
    const {r}=this.view,gl=r.getContext(),{target}=this,bound=r.properties.get(target).__webglFramebuffer
    const error=gl.getError()
    let layer=null
    if(this.twins){
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER,layer=gl.createFramebuffer())
      gl.framebufferTextureLayer(gl.READ_FRAMEBUFFER,gl.COLOR_ATTACHMENT0,target.twinColour,0,1)
    }else gl.bindFramebuffer(gl.READ_FRAMEBUFFER,bound??null)
    const state=gl.checkFramebufferStatus(gl.READ_FRAMEBUFFER),dot=new Uint8Array(4)
    let light=0
    for(let i=1;i<8;i++){
      gl.readPixels(target.width*i>>3,target.height>>1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,dot)
      light=Math.max(light,dot[0],dot[1],dot[2])
    }
    const after=gl.getError()
    if(layer)gl.deleteFramebuffer(layer)
    r.state.reset()
    this.twins?.hold()
    const whole=state===gl.FRAMEBUFFER_COMPLETE
    this.look=[error,after,whole?0:state,light].join('-')
    // An older kind of picture may refuse to be read. That is no fault.
    this.trouble=!whole||!after&&!light
  }
  // One short line that says how the session went.
  get report(){
    return `${this.stage||'0'}${Math.min(999,this.pictures)} ${this.look}`.trim()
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
    this.twins?.close()
    if(view.vr===this)view.vr=null
    controls.headset=null
    this.boards.dispose()
    this.slim?.restore()
    this.ended?.()
  }
}
