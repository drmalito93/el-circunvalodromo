import * as T from 'three'

// Each mirror has its own optical centre and field of view. Reflection in
// the horizontal axis happens in the UVs on the two pieces of glass.
class Reflection {
  constructor(width,height,halfFloat){
    this.defaultSize=[width,height]
    this.eye=new T.PerspectiveCamera(12,width/height,.055,380)
    this.target=new T.WebGLRenderTarget(width,height,halfFloat?
      {type:T.HalfFloatType}:{colorSpace:T.SRGBColorSpace})
    this.target.texture.name='Driving mirror'
    this.ray=new T.Quaternion()
    this.angles=new T.Euler(0,0,0,'YXZ')
  }
  aim(frame,{point,down,out=0,fov,aspect,pixels=this.defaultSize},far){
    const c=this.eye
    const [w,h]=pixels,ratio=aspect??w/h
    if(this.target.width!==w||this.target.height!==h)this.target.setSize(w,h)
    if(c.fov!==fov||c.far!==far||c.aspect!==ratio){
      c.aspect=ratio
      c.far=far
      c.fov=fov
      c.updateProjectionMatrix()
    }
    c.position.fromArray(point).applyMatrix4(frame.matrixWorld)
    frame.getWorldQuaternion(c.quaternion)
    this.ray.setFromEuler(this.angles.set(-down,Math.PI-out,0))
    c.quaternion.multiply(this.ray)
  }
  render(renderer,scene){
    renderer.setRenderTarget(this.target)
    renderer.clear()
    renderer.render(scene,this.eye)
  }
}

export class DrivingMirrors{
  constructor(halfFloat){
    this.centre=new Reflection(456,120,halfFloat)
    this.door=new Reflection(224,128,halfFloat)
  }
  // Alternate feeds to avoid two rear draws on a normal frame. Both
  // exposures are reset on a camera change, recovery or a replay cut.
  pass(frame,quality,reset){
    if(reset||frame===0)return 3
    const period=quality==='high'?3:quality==='medium'?5:quality==='minimum'?12:quality==='visor'?24:8
    const phase=frame%period
    return phase===0?1:phase===Math.floor(period/2)?2:0
  }
  capture(r,scene,world,ext,pass,far){
    const {root,mirrors}=ext
    if(!pass||!mirrors)return
    const {frame,centre,door}=mirrors
    const visible=root.visible,shadows=r.shadowMap.autoUpdate,target=r.getRenderTarget()
    try{
      r.shadowMap.autoUpdate=false
      world.rearView(true)
      // Render through the car itself. The glass, boot, rack, rear
      // quarter panel and damage follow their normal exterior transforms.
      root.visible=true
      // The mirrors look out from the seats, through any dark film.
      mirrors.seeThrough?.(true)
      frame.updateWorldMatrix(true,false)
      if(pass&1){
        this.centre.aim(frame,centre,far)
        this.centre.render(r,scene)
      }
      if(pass&2){
        this.door.aim(frame,door,far)
        this.door.render(r,scene)
      }
    }finally{
      world.rearView(false)
      root.visible=visible
      mirrors.seeThrough?.(false)
      r.shadowMap.autoUpdate=shadows
      r.setRenderTarget(target)
    }
  }
  // Without time for a view to the rear, the glass keeps the colour of the sky.
  blank(r,color){
    const old=r.getRenderTarget(),before=r.getClearColor(new T.Color()),alpha=r.getClearAlpha()
    r.setClearColor(color,1)
    for(const {target} of [this.centre,this.door]){r.setRenderTarget(target);r.clear()}
    r.setClearColor(before,alpha)
    r.setRenderTarget(old)
  }
  dispose(){
    this.centre.target.dispose()
    this.door.target.dispose()
  }
}
