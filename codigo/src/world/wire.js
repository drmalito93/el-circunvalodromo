import * as T from 'three'
import {reflectionLayer} from './probe.js'

// A steel wire is often much thinner than a pixel. Integrate its projected
// diameter over the pixel, so a moving camera still sees a continuous cable.
const vertex=/* glsl */`
  uniform vec2 pixels;
  attribute vec3 along;
  attribute float across, gauge;
  varying vec2 edge;
  varying float distanceM;
  void main(){
    vec4 pos=modelViewMatrix*vec4(position,1.);
    vec4 clip=projectionMatrix*pos;
    vec4 aim=projectionMatrix*vec4(mat3(modelViewMatrix)*along,0.);
    vec2 dir=(aim.xy*clip.w-clip.xy*aim.w)*pixels;
    vec2 side=vec2(-dir.y,dir.x)/max(.001,length(dir));
    float extent=.25*gauge*projectionMatrix[1].y*pixels.y/max(.5,clip.w);
    float offset=(extent+.878)*across;
    gl_Position=clip;
    gl_Position.xy+=side*offset*2.*clip.w/pixels;
    edge=vec2(offset,extent)*clip.w;
    distanceM=length(pos.xyz);
  }`
const fragment=/* glsl */`
  uniform vec3 cableShade;
  uniform float fogRate;
  varying vec2 edge;
  varying float distanceM;
  void main(){
    vec2 profile=edge*gl_FragCoord.w;
    float t=abs(profile.x),w=profile.y;
    float mass=min(t+.58,w)-max(t-.58,-w);
    float alpha=clamp(mass*.862,0.,1.);
    float d=distanceM*fogRate;
    alpha*=exp(-d*d);
    if(alpha<.016)discard;
    vec3 surface=cableShade*(.76+.49*alpha+.21*profile.x/max(.19,w));
    gl_FragColor=vec4(surface,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`

export function makeCables(w){
  const pos=[],along=[],across=[],gauge=[],idx=[]
  function run(anchors,width){
    for(let i=0;i<anchors.length;i++){
      const n=pos.length/3,point=anchors[i]
      const prev=anchors[Math.max(0,i-1)],next=anchors[Math.min(anchors.length-1,i+1)]
      const dir=next.clone().sub(prev).normalize()
      for(const sign of [-1,1]){
        point.toArray(pos,pos.length)
        dir.toArray(along,along.length)
        across.push(sign)
        gauge.push(width)
      }
      if(i)idx.push(n-2,n-1,n,n,n-1,n+1)
    }
  }
  function finish(){
    if(!idx.length)return
    const g=new T.BufferGeometry()
    const attr=(name,data,size)=>g.setAttribute(name,new T.Float32BufferAttribute(data,size))
    attr('position',pos,3);attr('along',along,3)
    attr('across',across,1);attr('gauge',gauge,1)
    g.setIndex(idx);g.computeBoundingSphere()
    const pixels=new T.Vector2(),viewport=new T.Vector4()
    const m=new T.ShaderMaterial({
      vertexShader:vertex,fragmentShader:fragment,
      uniforms:{pixels:{value:pixels},cableShade:{value:new T.Color(0x282e2e)},fogRate:{value:w.climate.density}},
      transparent:true,depthWrite:false,side:T.DoubleSide
    })
    m.forceSinglePass=true
    const mesh=new T.Mesh(g,m)
    mesh.name='Suspended cables'
    mesh.layers.enable(reflectionLayer)
    mesh.onBeforeRender=r=>{
      r.getCurrentViewport(viewport)
      pixels.set(Math.max(1,viewport.z),Math.max(1,viewport.w))
    }
    w.put(mesh,660)
  }
  return {run,finish}
}
