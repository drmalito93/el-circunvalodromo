import * as T from 'three'

// Subpixel shutter positions, distributed across a square, in pixels.
// The zero sample gives a useful first frame when the camera cuts.
const offsets=[[0,0],[-.25,.17],[.25,-.38],[-.375,-.054],[.125,.28],
  [-.125,-.26],[.375,.054],[-.32,.37],[.32,-.17]]

// Fraction of inter-frame travel exposed by a roughly 1/78 s shutter.
// The exposure is independent of render rate, with a shorter interval
// at walking pace and no trails on a camera cut or a paused composition.
export function shutterTime(speed,dt,strength=1){
  if(!(dt>0)||dt>.107||!strength)return 0
  const t=T.MathUtils.smoothstep(Math.abs(speed),2.6,15)
  return Math.min(2.4,.0128*strength*t/dt)
}

// The world and car move in different spaces. Keep the vehicle silhouette
// sharp, including its mirrors, and let road pixels pass beneath the sills.
export const containsCar=/*glsl*/`
  uniform bool activeHistory,seeCar;
  uniform mat4 worldPrevious,bodyPrevious,eyeToBody;
  uniform vec4 bodyBounds;
  bool carAt(vec4 p){
    if(!seeCar||p.z< -85.)return false;
    vec3 loc=(eyeToBody*p).xyz;
    return loc.y>.036&&loc.y<bodyBounds.y&&loc.z>bodyBounds.z&&loc.z<bodyBounds.w&&abs(loc.x)<bodyBounds.x;
  }
`

// Project each surface into the prior frame. The bodywork has its own
// transform even while the chase camera follows it. The background keeps
// the scenery transform, including the road through the side windows.
export const temporal=containsCar+/*glsl*/`
  uniform sampler2D history;
  uniform float reconstruction;
  vec3 limitRange(vec3 src){
    return src/(1.+luma(src));
  }
  void main(){
    vec3 current=texture2D(radiance,uv0).rgb;
    float z=metres(uv0);
    // Never carry an invalid half-float across frames or into the next
    // pixel's neighbourhood. These cases are exceptional, even in rain.
    if(any(isnan(current))||any(isinf(current))){
      current=texture2D(radiance,uv0+texel).rgb;
      if(any(isnan(current))||any(isinf(current)))current=vec3(.08);
    }
    if(!activeHistory){
      gl_FragColor=vec4(current,z);return;
    }
    vec4 p=vec4(ray(uv0)*z,1.);
    vec4 clip=carAt(p)?bodyPrevious*p:worldPrevious*p;
    vec2 st=.5+.5*clip.xy/max(.01,clip.w);
    vec4 prior=texture2D(history,st);
    float gap=abs(prior.a-clip.w);
    float depthTrust=1.-smoothstep(.043+.016*z,.24+.125*z,gap);
    float inFrame=step(0.,min(min(st.x,st.y),min(1.-st.x,1.-st.y)))*step(.01,clip.w);
    vec2 diff=(st-uv0)/texel;
    float velocity=length(diff);
    // At a thin silhouette the old subpixel samples may have landed on
    // the background. Use the local colour envelope for stationary edges.
    depthTrust=max(depthTrust,.78*(1.-smoothstep(.7,5.6,velocity)));
    if(depthTrust*inFrame<=.001){
      gl_FragColor=vec4(current,z);return;
    }
    // Clamp history in a compressed, linear-light space. The relaxed
    // envelope on subpixel edges stabilises distant leaves and chrome. A
    // narrow envelope on flat surfaces keeps drops and brake lights sharp.
    vec3 c=limitRange(current);
    vec3 n=limitRange(texture2D(radiance,uv0+vec2(0.,texel.y)).rgb);
    vec3 s=limitRange(texture2D(radiance,uv0-vec2(0.,texel.y)).rgb);
    vec3 e=limitRange(texture2D(radiance,uv0+vec2(texel.x,0.)).rgb);
    vec3 w=limitRange(texture2D(radiance,uv0-vec2(texel.x,0.)).rgb);
    vec3 lo=min(c,min(min(n,s),min(e,w)));
    vec3 hi=max(c,max(max(n,s),max(e,w)));
    vec3 mean=(n+s+e+w+c)*.2;
    vec3 sigma=sqrt(abs((n*n+s*s+e*e+w*w+c*c)*.2-mean*mean));
    lo=max(lo-.001,mean-1.83*sigma-.002);
    hi=min(hi+.001,mean+1.83*sigma+.002);
    vec3 historyColour=limitRange(prior.rgb);
    vec3 safe=clamp(historyColour,lo,hi);
    float novelty=abs(luma(historyColour-safe));
    float keep=mix(.76,.52,smoothstep(.35,12.,velocity))*depthTrust;
    keep*=1.-.84*smoothstep(.013,.18,novelty);
    // At fractional input resolution compensate for the wider bilinear
    // footprint, still bounded by current-frame colours at silhouettes.
    vec3 sharpen=clamp((.142+.88*reconstruction)*(c-mean),vec3(-.032),vec3(.032));
    vec3 result=clamp(mix(c,safe,keep)+sharpen,lo,hi);
    if(any(isnan(result))||any(isinf(result)))result=c;
    gl_FragColor=vec4(result/max(.0001,1.-luma(result)),z);
  }`

const matrix=()=>({value:new T.Matrix4()})
const buffer=()=>new T.WebGLRenderTarget(1,1,{depthBuffer:false,type:T.HalfFloatType})
export class FrameHistory {
  constructor(){
    this.uniforms={history:{value:null},worldPrevious:matrix(),bodyPrevious:matrix(),eyeToBody:matrix(),
      shutterJitter:{value:new T.Vector2()},activeHistory:{value:false},seeCar:{value:false},
      bodyBounds:{value:new T.Vector4()},reconstruction:{value:0}}
    this.before=buffer()
    this.after=buffer()
    this.basis=new T.Matrix4()
    this.body=new T.Matrix4()
    this.lens=new T.Matrix4()
    this.position=new T.Vector3()
    this.orientation=new T.Quaternion()
    this.index=0
    this.shiftX=0
    this.shiftY=0
    this.mode=-1
  }
  start(camera,mode,width,height,car,reset=false,sourceWidth=width,sourceHeight=height,motion=1){
    const u=this.uniforms
    camera.updateMatrixWorld()
    const continuous=!reset&&car===this.lastCar&&mode===this.mode&&this.before.width===width&&this.before.height===height&&
      camera.position.distanceToSquared(this.position)<12&&Math.abs(camera.quaternion.dot(this.orientation))>.993
    u.activeHistory.value=continuous
    u.seeCar.value=!!car
    if(car?.userData.shutterBounds)u.bodyBounds.value.copy(car.userData.shutterBounds)
    else u.bodyBounds.value.set(.926,1.53,-2.21,2.31)
    // The sample radius and render resolution can both change on a single
    // frame. Remove the actual lens displacement from the motion vectors.
    this.index=continuous&&motion>0?(this.index+1)%offsets.length:0
    const [x,y]=offsets[this.index]
    const dx=motion*x/sourceWidth,dy=motion*y/sourceHeight
    u.shutterJitter.value.set(continuous?this.shiftX-dx:0,continuous?this.shiftY-dy:0)
    this.shiftX=dx
    this.shiftY=dy
    u.reconstruction.value=1-sourceWidth/width
    this.lens.copy(camera.projectionMatrix)
    camera.projectionMatrix.elements[8]+=2*dx
    camera.projectionMatrix.elements[9]+=2*dy
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    this.before.setSize(width,height)
    this.after.setSize(width,height)
    u.history.value=this.before.texture
    if(continuous){
      u.worldPrevious.value.multiplyMatrices(this.basis,camera.matrixWorld)
      if(car){
        car.updateMatrixWorld()
        u.eyeToBody.value.copy(car.matrixWorld).invert().multiply(camera.matrixWorld)
        u.bodyPrevious.value.multiplyMatrices(this.basis,this.body).multiply(u.eyeToBody.value)
      }
    }
  }
  complete(camera,mode,car){
    this.basis.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    if(car)this.body.copy(car.matrixWorld)
    this.position.copy(camera.position)
    this.orientation.copy(camera.quaternion)
    camera.projectionMatrix.copy(this.lens)
    camera.projectionMatrixInverse.copy(this.lens).invert()
    this.lastCar=car
    this.mode=mode
    const tmp=this.before
    this.before=this.after
    this.after=tmp
  }
  dispose(){
    this.before.dispose()
    this.after.dispose()
  }
}
