import * as T from 'three'

// One HDR exposure is made from many slightly different views of the scene.
// Time, lens position and pixel coverage use separate low discrepancy sequences.
// Pair samples across the pupil and shutter so the first few previews are centred.
function sequence(index,base){
  let x=0,place=1
  while(index>0){
    place/=base
    x+=place*(index%base)
    index=Math.floor(index/base)
  }
  return x
}
export function cameraRay(i,focal,stop,shutter){
  if(!i)return {time:0,lensX:0,lensY:0,pixelX:0,pixelY:0}
  const n=(i+1)>>1,sign=i&1?1:-1
  const phi=Math.PI*sequence(n,3)
  // Focal length in mm, pupil radius in world metres.
  const radius=stop>0?sign*focal/(2000*stop)*Math.sqrt(sequence(n,5)):0
  return {
    lensX:radius*Math.cos(phi),lensY:radius*Math.sin(phi),
    pixelX:sign*(sequence(n,7)-.5),pixelY:sign*(sequence(n,11)-.5),
    time:shutter>0?sign*.5*sequence(n,2)/shutter:0
  }
}

// A different point on the lens sees exactly the same point on the focal
// plane. Adjust the principal point, keeping any existing framing offset.
export function pupil(camera,ray,focus,width,height){
  camera.translateX(ray.lensX)
  camera.translateY(ray.lensY)
  const p=camera.projectionMatrix.elements
  p[8]+=2*ray.pixelX/width-p[0]*ray.lensX/focus
  p[9]+=2*ray.pixelY/height-p[5]*ray.lensY/focus
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
}

const vertexShader=/*glsl*/`
  varying vec2 coord;
  void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
`
const integrate=/*glsl*/`
  uniform sampler2D frame;
  uniform float fraction;
  varying vec2 coord;
  void main(){
    gl_FragColor=vec4(texture2D(frame,coord).rgb,fraction);
  }
`
const print=/*glsl*/`
  uniform sampler2D film;
  uniform float sensitivity;
  varying vec2 coord;
  void main(){
    vec3 c=texture2D(film,coord).rgb*sensitivity;
    gl_FragColor=vec4(max(c,vec3(0.)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    // Dither only after the shutter closes, in display space.
    vec2 p=gl_FragCoord.xy;
    float noise=fract(52.982*fract(dot(p,vec2(.06711,.005837))))-.5;
    gl_FragColor.rgb+=.008*noise;
  }
`

export class PhotoFilm{
  constructor(){
    const rt=()=>new T.WebGLRenderTarget(1,1,{depthBuffer:false,type:T.HalfFloatType})
    this.frame=rt()
    this.image=rt()
    this.samples=0
    this.uniforms={frame:{value:this.frame.texture},film:{value:this.image.texture},
      sensitivity:{value:1},fraction:{value:1}}
    this.quad=new T.PlaneGeometry(2,2)
    const plane=(fragmentShader,blend)=>{
      const material=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:this.uniforms,
        depthTest:false,depthWrite:false,transparent:blend,toneMapped:!blend,
        blending:blend?T.NormalBlending:T.NoBlending})
      const scene=new T.Scene()
      const mesh=new T.Mesh(this.quad,material)
      mesh.frustumCulled=false
      scene.add(mesh)
      return scene
    }
    this.expose=plane(integrate,true)
    this.display=plane(print,false)
  }
  size(width,height){
    if(this.frame.width!==width||this.frame.height!==height){
      this.samples=0
      this.frame.setSize(width,height)
      this.image.setSize(width,height)
    }
  }
  add(renderer,camera){
    renderer.setRenderTarget(this.image)
    if(!this.samples)renderer.clear()
    this.uniforms.fraction.value=1/(++this.samples)
    renderer.render(this.expose,camera)
    renderer.setRenderTarget(null)
  }
  show(renderer,camera,ev){
    this.uniforms.sensitivity.value=Math.pow(2,ev)
    renderer.setRenderTarget(null)
    renderer.clear()
    renderer.render(this.display,camera)
  }
  dispose(){
    this.quad.dispose()
    this.expose.children[0].material.dispose()
    this.display.children[0].material.dispose()
    this.frame.dispose()
    this.image.dispose()
  }
}
