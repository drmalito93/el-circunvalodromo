import * as T from 'three'
import {surgeLife} from './roadFilm.js'

// A pressure wave is a low, continuous sheet close to the contact patch.
// Farther out, break it up and leave the finer spray to TreadWake.
const vertex=/*glsl*/`
  attribute vec4 launch,surface,jet;
  varying vec2 grain;
  varying float depth,power,glow,edge;
  uniform vec3 source;
  float hash(float a){return fract(sin(a)*4147.137);}
  void main(){
    float age=launch.w;
    float t=clamp(age/${surgeLife},0.,1.);
    float seed=hash(dot(launch.xz,vec2(.187,.329)));
    float s=surface.x;
    float c=surface.y;
    float height=uv.y;
    float crest=height*height;
    float side=sign(jet.x);
    float sweep=abs(jet.x);
    float drift=(1.-exp(-3.85*age))*.25974;
    float ripple=sin(dot(launch.xz,vec2(4.1,-3.1))+3.9*height+seed*3.)*.075;
    float fan=side*drift*sweep*(.62+.358*height+ripple);
    float width=jet.z*1.31+.078+age*(1.71+height*.72);
    float along=jet.y*drift*(.29-.14*height+.066*seed)+(uv.x-.5)*width;
    vec3 point=launch.xyz+vec3(c*fan+s*along,surface.z*fan+surface.w*along,s*fan-c*along);
    float rise=sweep*(.45+.13*seed+ripple*.95);
    point.y+=-.023+height*max(.018,rise*drift-1.82*age*age);
    vec4 p=viewMatrix*vec4(point,1.);
    gl_Position=projectionMatrix*p;
    depth=-p.z;
    grain=vec2(uv.x*.31+seed*1.6,height*.6+seed-.68*age);
    edge=uv.x;
    float light=dot(source,normalize(vec3(c*side,.61,s*side)));
    float glint=max(0.,dot(normalize(point-cameraPosition),source));
    glow=.46+height*.48+.21*light+.44*pow(glint,8.);
    power=jet.w*(1.-smoothstep(.056,.985,t))*(1.-smoothstep(.05,1.,crest))
      *smoothstep(.0,.018,age)*smoothstep(.35,2.1,depth)*(1.-smoothstep(27.,46.,depth));
  }
`
const fragment=/*glsl*/`
  varying vec2 grain;
  varying float depth,power,glow,edge;
  uniform bool manualDepth;
  uniform vec2 pixels;
  uniform sampler2D resolved,mask;
  void main(){
    if(power<=.001)discard;
    float n=texture2D(mask,grain).r;
    float fine=texture2D(mask,grain*3.82).r;
    float a=power*smoothstep(.22,.74,n*.54+.46*fine);
    a*=smoothstep(0.,.28,min(edge,1.-edge));
    if(manualDepth)a*=smoothstep(-.003,.045,texture2D(resolved,gl_FragCoord.xy/pixels).a-depth);
    gl_FragColor=vec4(vec3(.76,.87,.96)*glow*(.71+.56*fine),.78*a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

const capacity=4*Math.ceil(120*surgeLife)
export class SideWave{
  constructor(uniforms){
    const g=new T.InstancedBufferGeometry()
    const plane=new T.PlaneGeometry(1,1,1,5)
    g.setIndex(plane.index)
    g.setAttribute('position',plane.attributes.position)
    g.setAttribute('uv',plane.attributes.uv)
    for(const key of ['launch','surface','jet']){
      this[key]=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4).setUsage(T.DynamicDrawUsage)
      g.setAttribute(key,this[key])
    }
    const m=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms,
      transparent:true,depthWrite:false,forceSinglePass:true,side:T.DoubleSide})
    this.mesh=new T.Mesh(g,m)
    this.mesh.name='Standing water thrown by tyres'
    this.mesh.frustumCulled=this.mesh.visible=false
  }
  update(parent,v,visible,post){
    const mesh=this.mesh,events=v?.film?.surges
    if(!visible||!events?.length){mesh.visible=false;return}
    let n=0
    for(let i=events.length-1;i>=0&&n<capacity;i--){
      const q=events[i],age=v.elapsed-q.at
      if(age>=surgeLife)break
      if(age<0||q.pressure<.016)continue
      this.launch.setXYZW(n,q.x,q.y,q.z,age)
      this.surface.setXYZW(n,Math.sin(q.angle),Math.cos(q.angle),q.cross,q.pitch)
      this.jet.setXYZW(n,q.side*q.out,q.run,q.span,q.pressure)
      n++
    }
    mesh.geometry.instanceCount=n
    mesh.visible=!!n
    if(!n)return
    if(mesh.parent!==parent)parent.add(mesh)
    mesh.material.depthTest=!post
    this.launch.needsUpdate=this.surface.needsUpdate=this.jet.needsUpdate=true
  }
  dispose(){
    this.mesh.removeFromParent()
    this.mesh.geometry.dispose()
    this.mesh.material.dispose()
  }
}
