import * as T from 'three'

// A local, unfiltered reflection of the trees, sky and buildings around the
// moving car. Keep the HDR light probe for diffuse light and rough surfaces.
// The fine road surface, car, sky sprites and all rain stay out of this pass.
export const reflectionLayer=4
export class RoadsideProbe{
  constructor(size=144){
    this.target=new T.WebGLCubeRenderTarget(size,{
      colorSpace:T.LinearSRGBColorSpace,generateMipmaps:true,
      minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter
    })
    this.camera=new T.CubeCamera(.35,165,this.target)
    this.camera.layers.set(reflectionLayer)
    this.last=new T.Vector3(Infinity,Infinity,Infinity)
  }
  capture(r,scene,world,p,quality,force=false){
    const limit=quality==='high'?.68:quality==='medium'?2.35:quality==='minimum'?24:6
    if(!force&&this.last.distanceToSquared(p)<limit*limit)return this.target.texture
    this.last.copy(p)
    const far=world.reflectionFar??165
    for(const eye of this.camera.children)if(eye.far!==far){
      eye.far=far
      eye.updateProjectionMatrix()
    }
    this.camera.position.copy(p).y+=1.17
    const shadows=r.shadowMap.autoUpdate
    const clear=r.autoClear
    try{
      r.shadowMap.autoUpdate=false
      r.autoClear=true
      world.capturing?.(true)
      this.camera.update(r,scene)
    }finally{
      world.capturing?.(false)
      r.autoClear=clear
      r.shadowMap.autoUpdate=shadows
    }
    return this.target.texture
  }
  dispose(){this.target.dispose()}
}
