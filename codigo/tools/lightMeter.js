import {DataUtils,HalfFloatType,Raycaster} from 'three'

// Read actual, untone-mapped pixel values and the temporal history of a
// stationary camera. Reveal invalid HDR values before they can spread.
export function lightMeter(renderer,[x,y]){
  const r=renderer.r
  const gl=r.getContext()
  const raw=new Uint8Array(4)
  gl.readPixels(x,r.domElement.height-1-y,1,1,gl.RGBA,gl.UNSIGNED_BYTE,raw)
  const readings=['RGB '+raw.slice(0,3).join('/')]
  for(const [name,target] of [['Source',renderer.optics?.sceneBuffer],['History',renderer.optics?.frames.before],['AO',renderer.optics?.shading]]){
    if(!target)continue
    const a=Math.floor(x*target.width/r.domElement.width),b=target.height-1-Math.floor(y*target.height/r.domElement.height)
    const half=target.texture.type===HalfFloatType
    const data=half?new Uint16Array(4):new Uint8Array(4)
    r.readRenderTargetPixels(target,a,b,1,1,data)
    const linear=Array.from(data,n=>half?DataUtils.fromHalfFloat(n):n/255)
    readings.push(name+' '+linear.map(n=>n.toFixed(4)).join('/'))
  }
  const water=renderer.world?.shallows
  if(water?.target&&water.target.texture.type===HalfFloatType){
    const {width:w,height:h}=water.target,data=new Uint16Array(w*h*4)
    r.readRenderTargetPixels(water.target,0,0,w,h,data)
    let bad=0
    for(let i=0;i<data.length;i+=4){
      if(((data[i]&31744)!==31744)&&((data[i+1]&31744)!==31744)&&((data[i+2]&31744)!==31744))continue
      if(bad++>1)continue
      const ray=new Raycaster(),a=i/4%w,b=Math.floor(i/4/w)
      ray.layers.mask=water.eye.layers.mask
      ray.ray.origin.copy(water.eye.position)
      const e=water.eye.projectionMatrix.elements
      ray.ray.direction.set((2*(a+.5)/w-1+e[8])/e[0],(2*(b+.5)/h-1+e[9])/e[5],-1).transformDirection(water.eye.matrixWorld)
      const hits=ray.intersectObjects(renderer.scene.children)
      readings.push(a+','+b+' '+hits.filter(v=>water.plane.distanceToPoint(v.point)>-.0001)
        .slice(0,4).map(({object,distance})=>(object.name||object.material?.name||object.parent?.name||object.material?.type+":"+object.id)+' '+distance.toFixed(2)).join('; '))
    }
    readings.push('Invalid reflections '+bad)
  }
  return readings.join(' • ')
}
