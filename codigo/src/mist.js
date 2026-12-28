import * as T from 'three'
import {clipBuffer} from './visibility.js'
import {random} from './noise.js'

// Periodic density field. Bake smooth octaves once, then use hardware
// trilinear filtering to sample the same moving air from every camera.
export function fogField(){
  const n=64,size=n**3,field=new Float32Array(size),rand=random(3541)
  for(const [m,gain] of [[4,.43],[8,.255],[16,.155],[32,.104],[64,.056]]){
    const lattice=Float32Array.from({length:m**3},rand)
    const span=n/m,plane=m*m
    const blend=Array.from({length:n},(_,i)=>{
      const lo=Math.floor(i/span),k=i/span-lo
      return [lo,(lo+1)%m,k*k*(3-2*k)]
    })
    let index=0
    for(const [z,z1,k] of blend)for(const [y,y1,j] of blend){
      const a=z*plane+y*m,b=z*plane+y1*m,c=z1*plane+y*m,d=z1*plane+y1*m
      const aa=(1-j)*(1-k),bb=j*(1-k),cc=(1-j)*k,dd=j*k
      for(const [x,x1,i] of blend){
        const l=lattice[x+a]*aa+lattice[x+b]*bb+lattice[x+c]*cc+lattice[x+d]*dd
        const r=lattice[x1+a]*aa+lattice[x1+b]*bb+lattice[x1+c]*cc+lattice[x1+d]*dd
        field[index++]+=gain*(l+(r-l)*i)
      }
    }
  }
  const bytes=Uint8Array.from(field,x=>Math.min(255,Math.max(0,128+398*(x-.5))))
  const tex=new T.Data3DTexture(bytes,n,n,n)
  tex.format=T.RedFormat
  tex.minFilter=tex.magFilter=T.LinearFilter
  tex.wrapR=tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.unpackAlignment=1
  tex.needsUpdate=true
  return tex
}

export class Mist{
  constructor(){
    const buffer=this.buffer=new T.WebGLRenderTarget(1,1,{
      type:T.HalfFloatType,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter
    })
    this.uniforms={
      air:{value:buffer.texture},airSize:{value:new T.Vector2()},
      banks:{value:fogField()},occluder:{value:null},
      toSun:{value:new T.Matrix4()},eyeToWorld:{value:new T.Matrix4()},
      hazeData:{value:new T.Vector4()},fogTint:{value:new T.Color()},sunTint:{value:new T.Color()}
    }
  }
  draw(renderer,scene,camera,sun,climate,fog,x,y,band){
    const u=this.uniforms
    if(!climate.mist||!sun.shadow.map||!renderer.shadowMap.enabled){
      u.hazeData.value.set(0,0,0,0)
      return
    }
    const coarse=climate.mist<.001?5:3.5
    const w=Math.ceil(x/coarse),h=Math.ceil(y/coarse)
    this.buffer.setSize(w,h)
    clipBuffer(this.buffer,band,.026)
    u.airSize.value.set(w,h)
    u.occluder.value=sun.shadow.map.texture
    u.toSun.value.multiplyMatrices(sun.shadow.matrix,camera.matrixWorld)
    u.eyeToWorld.value.copy(camera.matrixWorld)
    u.hazeData.value.set(climate.mist,climate.mistSun,climate.mistLift,climate.seconds)
    u.fogTint.value.copy(fog.color)
    u.sunTint.value.copy(sun.color)
    renderer.setRenderTarget(this.buffer)
    renderer.render(scene,camera)
  }
}

export const scatter=`
  #include <packing>
  uniform highp sampler3D banks;
  uniform sampler2D occluder;
  uniform mat4 toSun,eyeToWorld;
  uniform vec4 hazeData;

  float sunlightAt(vec3 sunUV){
    // Fade back into diffuse skylight outside the tracking
    // shadow camera. Its orthographic projection keeps w=1.
    vec3 clip=abs(sunUV-.5);
    float edge=max(clip.x,max(clip.y,clip.z));
    float l=step(sunUV.z-.00004,unpackRGBAToDepth(texture2D(occluder,sunUV.xy)));
    return mix(l,.29,smoothstep(.376,.498,edge));
  }
  void main(){
    vec3 end=viewPoint(uv0);
    float depth=length(end);
    vec3 direction=end/max(.001,depth);
    vec3 worldRay=mat3(eyeToWorld)*direction;
    vec3 shadowRay=mat3(toSun)*direction;
    vec3 eye=eyeToWorld[3].xyz;
    vec3 start=toSun[3].xyz;
    // Wide banks and a thin layer of scud in the valley floor.
    vec3 wind=vec3(-.69,.019,-.23)*hazeData.w;
    vec3 field0=(eye+wind)*vec3(.0097,.055,.0097);
    vec3 rate=worldRay*vec3(.0097,.055,.0097);
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    float transmission=1.,lightSum=0.;
    float through=min(88.,depth);
    int taps=hazeData.x<.001?12:26;
    float stepLength=through/float(taps);
    float x0=stepLength*jitter;
    for(int i=0;i<26;i++){
      if(i>=taps)break;
      float d=x0+stepLength*float(i);
      float y=eye.y+d*worldRay.y-hazeData.z;
      float bank=texture(banks,field0+rate*d).r;
      float film=1.-smoothstep(.0,3.8,abs(y-.76));
      float vapor=.33+1.6*bank*bank+2.55*film*smoothstep(.48,.98,bank);
      vapor*=.13+.87*(1.-smoothstep(1.,12.,y));
      // Beer-Lambert attenuation along the ray. No scattering behind
      // the nearest solid surface, including the car and the road.
      float nextT=exp(-hazeData.x*vapor*stepLength);
      float beam=sunlightAt(start+shadowRay*d);
      lightSum+=transmission*(1.-nextT)*beam;
      transmission*=nextT;
    }
    gl_FragColor=vec4(1.-transmission,lightSum,0.,min(depth,133.));
  }
`

export const atmosphericLight=`
  uniform sampler2D air;
  uniform vec2 airSize;
  uniform vec4 hazeData;
  uniform vec3 fogTint,sunTint;
  vec3 scatterMist(vec3 c,float depth,float facing){
    if(hazeData.x<=.0)return c;
    // Reconstruct from the closest depths near tyre edges, thin
    // branches and the car roof. Filter the sparse march in clear air.
    vec2 grid=uv0*airSize;
    vec2 cell=floor(grid)+.5;
    float z=min(depth,133.);
    vec2 integrated=vec2(0.);
    float total=.0;
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 p=cell+vec2(float(i),float(j));
      vec4 v=texture2D(air,p/airSize);
      vec2 span=grid-p;
      float dz=(v.a-z)/max(.2,.13*z);
      float weight=1./(1.+1.28*dot(span,span)+dz*dz);
      weight*=weight;
      total+=weight;
      integrated+=weight*v.rg;
    }
    vec2 result=integrated/max(total,.000001);
    float amount=1.-exp(-hazeData.x*min(depth,88.));
    result=mix(amount*vec2(.77,.125),result,smoothstep(.006,.08,total));
    float phase=.068+.025/pow(1.058-facing,1.48);
    vec3 skylight=fogTint*vec3(.58,.65,.76);
    vec3 lightThrough=sunTint*mix(vec3(1.),vec3(1.22,.93,.69),facing*facing);
    // Adapt to the sun's position in the frame and the amount of cloud
    // in front of it. Do this before adding in the light caught by the fog.
    float againstSun=smoothstep(.72,.977,-light.z)*smoothstep(.18,1.69,hazeData.y);
    float exposed=mix(1.,.335,againstSun);
    float contrast=.58+.42*exposed;
    return mix(c*exposed,skylight*contrast,result.x)+lightThrough*hazeData.y*phase*result.y;
  }
`
