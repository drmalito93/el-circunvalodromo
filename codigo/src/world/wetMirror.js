import * as T from 'three'
import {reflectionLayer} from './probe.js'
import {smooth} from '../surface.js'

// The car and near roadside detail belong in puddles, never in the car's
// own cube probe. Road, tyre traces, ghosts, spray, and camera FX use neither.
export const waterLayer=5

// The mirror is a separate pass, before any temporal subpixel shift and
// cockpit scissor. Every frame has exactly one image and matching projection.
export class WetMirror{
  constructor(track){
    this.track=track
    this.eye=new T.PerspectiveCamera()
    this.eye.name='Water reflection'
    this.eye.layers.set(reflectionLayer)
    this.eye.layers.enable(waterLayer)
    this.plane=new T.Plane()
    this.point=new T.Vector3()
    this.aim=new T.Vector3()
    this.clip=new T.Plane()
    this.corner=new T.Vector4()
    this.size=new T.Vector2()
    this.project=new T.Matrix4()
    this.uniforms={
      roadReflection:{value:null},
      roadMatrix:{value:new T.Matrix4()},
      reflectionStrength:{value:0}
    }
  }
  reset(){
    // Also called before a rear-view mirror render. There is no valid
    // main-view reflection in a different camera or at a lower quality.
    this.uniforms.reflectionStrength.value=0
  }
  prepare(camera,s){
    const {plane,eye,aim,point,clip,corner,project}=this
    const p=this.track.sample(s)
    const c=Math.cos(p.heading),sn=Math.sin(p.heading)
    const n=plane.normal.set(-c*p.bank-sn*p.slope,1,c*p.slope-sn*p.bank).normalize()
    point.set(p.x,p.y+(this.track.layby?.004:.017),p.z)
    plane.constant=-point.dot(n)
    camera.updateWorldMatrix(true,false)
    eye.position.setFromMatrixPosition(camera.matrixWorld)
    const distance=plane.distanceToPoint(eye.position)
    // A telephoto roadside camera can be below the local tangent plane.
    // Fade back to the rough environment at grazing heights. No stale UVs.
    if(!(distance>.045))return 0
    eye.position.addScaledVector(n,-2*distance)
    aim.set(0,0,-1).transformDirection(camera.matrixWorld).reflect(n).add(eye.position)
    eye.up.set(0,1,0).transformDirection(camera.matrixWorld).reflect(n)
    eye.lookAt(aim)
    eye.updateMatrixWorld()
    eye.near=camera.near
    eye.far=camera.far
    eye.aspect=camera.aspect
    const matrix=eye.projectionMatrix.copy(camera.projectionMatrix)
    const a=matrix.elements
    // Leave room for off-axis shots, changing grade and displaced ripples.
    // The reflected camera has its horizontal axis reversed.
    const inset=.86
    a[0]*=inset;a[5]*=inset;a[8]*=-inset;a[9]*=inset
    project.set(.5,0,0,.5, 0,.5,0,.5, 0,0,.5,.5, 0,0,0,1)
      .multiply(matrix).multiply(eye.matrixWorldInverse)

    // Oblique near plane in the reflected camera, retaining objects on
    // the dry side. The texture projection above stays in world space.
    clip.copy(plane).applyMatrix4(eye.matrixWorldInverse)
    const m=clip.normal
    corner.set((Math.sign(m.x)+a[8])/a[0],(Math.sign(m.y)+a[9])/a[5],-1,(1+a[10])/a[14])
    const dot=m.x*corner.x+m.y*corner.y-m.z+clip.constant*corner.w
    if(!(dot>.002))return 0
    const k=2/dot
    a[2]=k*m.x;a[6]=k*m.y;a[10]=k*m.z+1;a[14]=k*clip.constant
    eye.projectionMatrixInverse.copy(matrix).invert()
    return smooth(.045,.31,distance)
  }
  texture(renderer,quality,tier){
    const screen=renderer.getDrawingBufferSize(this.size)
    const width=this.track.layby?1024:quality==='medium'?416:tier>=3?448:tier>=1?560:736
    const scale=Math.min(1,width/Math.max(1,screen.x),640/Math.max(1,screen.y))
    const x=Math.max(2,Math.round(screen.x*scale)),y=Math.max(2,Math.round(screen.y*scale))
    if(!this.target){
      const hdr=renderer.extensions.has('EXT_color_buffer_float')
      this.target=new T.WebGLRenderTarget(x,y,{
        type:hdr?T.HalfFloatType:T.UnsignedByteType,
        colorSpace:T.LinearSRGBColorSpace,generateMipmaps:true,
        minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter
      })
      this.target.texture.name='Puddle radiance'
      this.uniforms.roadReflection.value=this.target.texture
    }else this.target.setSize(x,y)
    return this.target
  }
  capture(renderer,w,camera,s,quality,car,tier=0,showCar=true){
    this.reset()
    if((quality==='low'||quality==='minimum')&&!this.track.layby)return
    const strength=this.prepare(camera,s)
    if(!strength)return
    if(this.car!==car){
      car?.traverse(o=>{if(o.isMesh)o.layers.enable(waterLayer)})
      this.car=car
    }
    const target=this.texture(renderer,quality,tier)
    const previous=renderer.getRenderTarget()
    const {autoClear}=renderer
    const shadows=renderer.shadowMap.autoUpdate
    const xr=renderer.xr.enabled
    // Inside the footprint the car can reflect only onto the road below
    // itself. The bonnet hides those pixels from the driving camera.
    const hide=car?.visible&&!showCar
    try{
      if(hide)car.visible=false
      w.captureTrees(true)
      renderer.xr.enabled=false
      renderer.shadowMap.autoUpdate=false
      renderer.autoClear=true
      renderer.setRenderTarget(target)
      renderer.render(w.scene,this.eye)
      this.uniforms.roadMatrix.value.copy(this.project)
      this.uniforms.reflectionStrength.value=strength
    }finally{
      if(hide)car.visible=true
      renderer.setRenderTarget(previous)
      renderer.autoClear=autoClear
      renderer.shadowMap.autoUpdate=shadows
      renderer.xr.enabled=xr
      w.captureTrees(false)
    }
  }
  dispose(){
    this.target?.dispose()
    this.target=this.car=null
    this.uniforms.roadReflection.value=null
    this.reset()
  }
}
