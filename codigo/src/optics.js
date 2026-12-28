import * as T from 'three'
import {clipBuffer,finishBand} from './visibility.js'
import {worldScale} from './graphics.js'
import {rollingMotion} from './drivingViews.js'
import {WheelExposure,wheelLight} from './wheelExposure.js'
import {FrameHistory,temporal,containsCar,shutterTime} from './temporal.js'
import {Mist,scatter,atmosphericLight} from './mist.js'

// The distant road and close cabin use different metric depth ranges. Keep both
// in linear colour through the lighting passes, then composite the glass on top.
const vertexShader=`
  varying vec2 uv0;
  void main(){
    uv0 = uv;
    gl_Position=vec4(position.xy,0.,1.);
  }
`
const shared=`
  varying vec2 uv0;
  uniform vec2 texel, slope, clipPlanes, lensShift;
  uniform vec3 light;
  uniform sampler2D depths, radiance;
  float metres(vec2 uv) {
    float z=texture2D(depths,uv).r;
    return clipPlanes.x / max(1.e-6,1.-z*clipPlanes.y);
  }
  vec3 ray(vec2 uv) {return vec3((2.*uv-1.+lensShift)*slope,-1.);}
  vec3 viewPoint(vec2 uv) {return ray(uv)*metres(uv);}
  float luma(vec3 x){return dot(x,vec3(.2126,.7152,.0722));}
`

// Half-resolution ambient obscurance. Reconstruct the receiver normal from the
// shallower depth differences and use a spiral kernel in a metric neighbourhood.
const contacts=shared+`
  uniform bool cabin, inspection;
  vec3 tangent(vec2 center,vec3 p,vec2 v){
    vec3 a=p-viewPoint(center-v), b=viewPoint(center+v)-p;
    return abs(a.z)<abs(b.z)?a:b;
  }
  float occlusion(vec2 center,vec3 p,float seed){
    vec3 u=tangent(center,p,vec2(texel.x,0.)),v=tangent(center,p,vec2(0.,texel.y));
    vec3 n=normalize(cross(u,v));
    float radius=cabin?.102:clamp(-p.z*.044,.33,1.52);
    if(inspection)radius=clamp(-p.z*.058,.14,.31);
    float pixels=clamp(-radius/(2.*slope.y*p.z*texel.y),4.,68.);
    vec2 d=vec2(cos(seed),sin(seed));
    float sum=0.;
    for(int i=0;i<12;i++){
      float k=(float(i)+1.)/12.;
      vec2 uv=center+texel*round(d*(1.+pixels*k*k));
      vec3 r=viewPoint(uv)-p;
      float q=dot(r,r);
      float falloff=max(0.,1.-q/(radius*radius));
      sum+=max(0.,dot(n,r)*inversesqrt(q+.00005)-.095)*falloff*falloff;
      d=mat2(-.73737,.67549,-.67549,-.73737)*d;
    }
    if(inspection)return min(.82,sum*.31);
    if(cabin)return min(.65,sum*.23);
    return min(.58,sum*.19)*(1.-smoothstep(42.,95.,-p.z));
  }
  void main(){
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    // Sample the centre of one specific full-resolution depth texel. At
    // half size, unadjusted UVs fall on the boundary of four texels.
    vec2 center=(floor(uv0/texel+.05)+.5)*texel;
    vec3 p=viewPoint(center);
    float o=0.;
    if(-p.z<(inspection?17.:(cabin?3.5:95.)))o=occlusion(center,p,jitter*6.283);
    float air=0.;
    // Sample open sky towards the sun. Branches and rooftops break up the
    // shafts, and close objects on the road receive very little veiling light.
    if(!cabin && light.z<-.28 && dot(normalize(p),light)>.48){
      vec2 stepUV=(.5-.5*(light.xy/(light.z*slope)+lensShift)-uv0)*.051;
      for(int i=0;i<10;i++){
        vec2 st=uv0+stepUV*(jitter+float(i));
        if(min(st.x,st.y)<0.||max(st.x,st.y)>1.)break;
        air+=.1*smoothstep(42.,126.,metres(st));
      }
    }
    gl_FragColor=vec4(o,air,0.,1.);
  }
`

const resolve=shared+containsCar+wheelLight+atmosphericLight+`
  uniform sampler2D contact;
  uniform float shutter, shafts, wet, focusMetres, iris;
  uniform vec2 shutterJitter;
  // Integrate light along the actual projected path. Depth rejection
  // prevents a fast-moving background from dragging chrome and posts
  // across the road. History alpha already carries camera-space depth.
  vec3 expose(vec3 centre,float z){
    if(!activeHistory)return centre;
    vec4 p=vec4(ray(uv0)*z,1.);
    if(carAt(p))return rimLight(centre,p);
    if(shutter<=.0)return centre;
    vec4 clip=worldPrevious*p;
    vec2 delta=(.5+.5*clip.xy/max(.01,clip.w)-uv0+shutterJitter)*shutter;
    float pixels=length(delta/texel);
    if(pixels<.9)return centre;
    delta*=min(1.,.049/(pixels*texel.y));
    float d=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
    // Thin leaves need more samples than distant hills. Use symmetric
    // pairs with the central tap anchored to the current frame.
    bool wide=pixels>8.;
    vec2 step0=delta*(wide?.0769231:.142857);
    vec3 total=centre;
    float sum=1.;
    for(int i=1;i<=6;i++){
      float f=float(i)+d*.74;
      vec4 a=texture2D(radiance,uv0+step0*f);
      vec4 b=texture2D(radiance,uv0-step0*f);
      vec2 distanceGap=abs(vec2(a.a,b.a)-z);
      vec2 weights=1.-smoothstep(vec2(.08*z),vec2(.29*z+.048),distanceGap);
      total+=a.rgb*weights.x+b.rgb*weights.y;
      sum+=weights.x+weights.y;
      if(i==3&&!wide)break;
    }
    return mix(centre,total/sum,smoothstep(.86,2.4,pixels));
  }
  vec3 defocus(vec2 uv,vec3 initial,float depth){
    float blur=smoothstep(.22,.91,abs(focusMetres/max(depth,.3)-1.));
    if(blur<.015)return initial;
    vec3 result=initial;
    float weight=1.;
    vec2 aperture=vec2(1.,.165);
    for(int i=0;i<12;i++){
      float f=sqrt((float(i)+1.)/12.);
      vec2 location=uv+texel*aperture*f*blur*iris*min(4.5,.0036/texel.y);
      float range=metres(location);
      float k=.15+.85*smoothstep(.20,.68,abs(focusMetres/max(range,.3)-1.));
      result+=texture2D(radiance,location).rgb*k;
      weight+=k;
      aperture=mat2(-.73737,.67549,-.67549,-.73737)*aperture;
    }
    return result/weight;
  }
  void main(){
    float distanceM=metres(uv0);
    vec3 sight=normalize(ray(uv0));
    vec2 rel=uv0-.5;
    vec3 c=expose(texture2D(radiance,uv0).rgb,distanceM);
    if(focusMetres>0.)c=defocus(uv0,c,distanceM);
    vec2 s=texture2D(contact,uv0).rg*.32;
    vec3 bloom=vec3(0.);
    vec2 offset=vec2(1.47,.69);
    for(int i=0;i<4;i++){
      s+=texture2D(contact,uv0+offset*texel).rg*.17;
      vec3 bright=texture2D(radiance,uv0+offset*texel*4.).rgb;
      bloom+=clamp(bright-.62,0.,2.);
      offset=vec2(-offset.y,offset.x);
    }
    c*=1.-s.r;
    c+=bloom*.024;
    float facing=max(0.,dot(sight,light));
    float glow=pow(facing,7.)*(.25+.75*s.g);
    float dist=1.-exp(-distanceM*.055);
    c+=mix(vec3(1.,.772,.46),vec3(.82,.89,1.),wet)*shafts*glow*dist;
    c=scatterMist(c,distanceM*length(ray(uv0)),facing);
    // Neutral highlights, cool open shade, restrained colour in the distance.
    float lum=luma(c);
    c*=mix(vec3(.91,.995,1.11),vec3(1.03,1.,.974),smoothstep(.02,.26,lum));
    c=mix(vec3(lum),c,.92-.09*wet);
    c*=1.04-.67*dot(rel,rel);
    gl_FragColor=vec4(max(c,vec3(.0)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #ifdef TONE_MAPPING
      float exposureNoise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
      gl_FragColor.rgb+=(focusMetres>0.?.024:.009)*exposureNoise;
    #endif
  }
`

const cockpitResolve=shared+`
  uniform sampler2D contact;
  uniform bool inspection;
  void main(){
    vec4 raw=texture2D(radiance,uv0);
    if(raw.a<=.001)discard;
    float depth=metres(uv0);
    vec3 c=raw.rgb/raw.a;
    if(inspection||depth<3.5){
      // Short-range contact shade gives trim depth. A slight lens rolloff
      // leaves the instruments crisp at the centre.
      float ao=texture2D(contact,uv0).r*.32;
      vec2 offset=vec2(1.47,.69);
      vec4 filterSum=vec4(0.);
      for(int i=0;i<4;i++){
        ao+=texture2D(contact,uv0+offset*texel).r*.17;
        filterSum+=texture2D(radiance,uv0+offset*.57*texel);
        offset=vec2(-offset.y,offset.x);
      }
      float peripheral=smoothstep(.15,.55,length(uv0-.5));
      c=mix(c,filterSum.rgb/max(.001,filterSum.a),inspection?.085:.11+.18*peripheral);
      c*=1.08*(1.-ao);
      c+=vec3(.004,.0047,.0056)*(1.-.6*ao);
      c*=1.04-.37*dot(uv0-.5,uv0-.5);
    }
    gl_FragColor=vec4(max(c,vec3(0.)),raw.a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
    gl_FragColor.rgb+=grain*.014;
  }
`

export class Optics{
  constructor(renderer){
    const depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType)
    this.samples=Math.min(2,renderer.capabilities.maxSamples)
    this.level=0
    this.sceneBuffer=new T.WebGLRenderTarget(1,1,{
      samples:this.samples,type:T.HalfFloatType,depthTexture
    })
    this.shading=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
    this.size=new T.Vector2()
    this.frames=new FrameHistory()
    this.wheels=new WheelExposure()
    this.mist=new Mist()
    this.uniforms={
      ...this.mist.uniforms,
      ...this.wheels.uniforms,
      ...this.frames.uniforms,lensShift:{value:new T.Vector2()},
      cabin:{value:false},inspection:{value:false},
      radiance:{value:this.sceneBuffer.texture},contact:{value:this.shading.texture},depths:{value:depthTexture},
      texel:{value:new T.Vector2()},slope:{value:new T.Vector2()},clipPlanes:{value:new T.Vector2()},
      light:{value:new T.Vector3()},shutter:{value:0},shafts:{value:0},wet:{value:0},focusMetres:{value:0},iris:{value:1}
    }
    const quad=new T.PlaneGeometry(2,2)
    const pass=(fragmentShader,toneMapped)=>{
      const material=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:this.uniforms,
        depthWrite:false,depthTest:false,toneMapped})
      const mesh=new T.Mesh(quad,material)
      mesh.frustumCulled=false
      const scene=new T.Scene()
      scene.add(mesh)
      return scene
    }
    this.ambient=pass(contacts,false)
    this.scatter=pass(shared+scatter,false)
    this.accumulate=pass(shared+temporal,false)
    this.finish=pass(resolve,true)
    this.interior=pass(cockpitResolve,true)
    this.interior.children[0].material.transparent=true
  }
  sampling(level){
    if(level===this.level)return
    this.level=level
    const samples=level?0:this.samples
    if(this.sceneBuffer.samples===samples)return
    this.sceneBuffer.dispose()
    this.sceneBuffer.samples=samples
  }
  draw(renderer,scene,camera,sun,climate,options){
    const {vehicle=null,mode,focus=0,car=null,reset=false,dt=0,blur=1,band=null,level=0}=options
    this.sampling(level)
    const u=this.uniforms
    u.cabin.value=false
    u.inspection.value=false
    u.radiance.value=this.sceneBuffer.texture
    u.depths.value=this.sceneBuffer.depthTexture
    renderer.getDrawingBufferSize(this.size)
    const {x,y}=this.size
    const fraction=worldScale(level,x,y)
    const width=Math.round(x*fraction),height=Math.round(y*fraction)
    // Accumulate at the output resolution. Droplets and tyre spray use
    // this same texture as their undistorted background and depth test.
    this.frames.start(camera,mode,x,y,car,reset,width,height,rollingMotion(vehicle?.speed))
    this.sceneBuffer.setSize(width,height)
    this.shading.setSize(Math.ceil(x/2),Math.ceil(y/2))
    clipBuffer(this.sceneBuffer,band,.054)
    clipBuffer(this.frames.after,band,.048)
    clipBuffer(this.shading,band,.01)
    u.texel.value.set(1/width,1/height)
    u.lensShift.value.set(camera.projectionMatrix.elements[8],camera.projectionMatrix.elements[9])
    u.slope.value.set(1/camera.projectionMatrix.elements[0],1/camera.projectionMatrix.elements[5])
    u.clipPlanes.value.set(camera.near,1-camera.near/camera.far)
    u.shutter.value=shutterTime(vehicle?.u??0,dt,blur)
    this.wheels.update(camera,car,vehicle,dt,blur)
    u.wet.value=climate.wetness
    u.focusMetres.value=focus
    u.iris.value=options.aperture??1
    u.shafts.value=climate.shaft
    renderer.setRenderTarget(this.sceneBuffer)
    renderer.clear()
    renderer.render(scene,camera)
    u.light.value.subVectors(sun.position,sun.target.position).transformDirection(camera.matrixWorldInverse)
    this.mist.draw(renderer,this.scatter,camera,sun,climate,scene.fog,width,height,band)
    renderer.setRenderTarget(this.shading)
    renderer.render(this.ambient,camera)
    renderer.setRenderTarget(this.frames.after)
    renderer.render(this.accumulate,camera)
    this.frames.complete(camera,mode,car)
    u.texel.value.set(1/x,1/y)
    u.radiance.value=this.frames.before.texture
    renderer.setRenderTarget(options.film?.frame||null)
    renderer.clear()
    finishBand(renderer,this.finish,camera,band)
  }
  drawInterior(renderer,scene,camera,inspection=false){
    const u=this.uniforms
    const buffer=this.interiorBuffer??=new T.WebGLRenderTarget(1,1,{
      samples:this.samples,type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType)
    })
    const {x,y}=renderer.getDrawingBufferSize(this.size)
    buffer.setSize(x,y)
    this.shading.setSize(Math.ceil(x/2),Math.ceil(y/2))
    clipBuffer(this.shading,null)
    u.cabin.value=true
    u.inspection.value=inspection
    u.lensShift.value.set(camera.projectionMatrix.elements[8],camera.projectionMatrix.elements[9])
    u.radiance.value=buffer.texture
    u.depths.value=buffer.depthTexture
    u.texel.value.set(1/x,1/y)
    u.slope.value.set(1/camera.projectionMatrix.elements[0],1/camera.projectionMatrix.elements[5])
    u.clipPlanes.value.set(camera.near,1-camera.near/camera.far)
    renderer.setRenderTarget(buffer)
    renderer.setClearColor(0,0)
    renderer.clear();renderer.render(scene,camera)
    renderer.setRenderTarget(this.shading)
    renderer.render(this.ambient,camera)
    renderer.setRenderTarget(null)
    renderer.render(this.interior,camera)
  }
}
