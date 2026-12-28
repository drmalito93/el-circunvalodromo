import * as T from 'three'
import {random} from './noise.js'

// Each recorded entry creates a broken lip of water, suspended droplets
// and a slower foam front on the river. They all advance from the recorded
// contact time, independent of presentation rate and replay direction.
const maximum=16
const vectors=()=>Array.from({length:maximum},()=>new T.Vector4())
const common=`
  uniform vec4 contactPoint[${maximum}];
  uniform vec4 motion[${maximum}];
  varying vec2 coord;
  varying float opacity;
  varying float light;
  const float tau=6.28318530718;
  float hash(float x){return fract(sin(x*124.71+8.54)*1357.59);}
  void main(){
    vec4 hit=contactPoint[gl_InstanceID];
    vec4 jet=motion[gl_InstanceID];
    float clock=hit.w;
    float power=jet.w;
    float seed=hash(dot(hit.xyz,vec3(.11,.35,.17)));
    vec2 side=jet.xy/(.001+length(jet.xy));
    vec3 origin=hit.xyz;
`
const display=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
`
function layer(scene,geometry,uniforms,name,vertex,fragment){
  const g=new T.InstancedBufferGeometry()
  g.setIndex(geometry.index)
  for(const [key,value] of Object.entries(geometry.attributes))g.setAttribute(key,value)
  g.instanceCount=0
  const mesh=new T.Mesh(g,new T.ShaderMaterial({uniforms,transparent:true,side:T.DoubleSide,
    depthWrite:false,forceSinglePass:true,vertexShader:vertex,fragmentShader:`
      varying vec2 coord;
      varying float opacity;
      varying float light;
      uniform sampler2D turbulence;
      ${fragment}`}))
  mesh.frustumCulled=false;mesh.visible=false
  mesh.name=name;mesh.renderOrder=3
  scene.add(mesh)
  return mesh
}
function lip(scene,uniforms){
  const geometry=new T.PlaneGeometry(1,1,142,8)
  return layer(scene,geometry,uniforms,'Water displaced by bodywork',common+`
    float a=uv.x*tau;
    vec2 dir=vec2(cos(a),sin(a));
    float face=.5+.5*dot(dir,side);
    float strand=.72+.073*sin(a*7.+seed*21.)+.047*sin(a*13.-seed*32.)+.029*cos(a*31.+4.);
    float rise=uv.y;
    float duration=.215+.226*power;
    float t=clock/duration;
    float speed=(.51+power*2.15)*strand;
    float spread=.123+clock*(.92+speed*(.42+.47*face))*(.58+.42*rise);
    vec3 p=origin;
    p.xz+=dir*spread+jet.xy*clock*(.19+.078*uv.y);
    p.y+=-.06+rise*clock*(speed*(1.13+.21*face)+jet.z*.026-4.905*clock);
    coord=vec2(uv.x*2.35+seed,uv.y*.37-clock*.24);
    opacity=(1.-smoothstep(.42,1.,t))*(1.-smoothstep(.12,1.,uv.y))*
      smoothstep(.001,.043,clock)*(.078+.068*power);
    light=clamp(.24+rise*.46+.14*dir.x,.12,.92);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,`
  void main(){
    float n=texture2D(turbulence,coord).r;
    float fine=texture2D(turbulence,coord*vec2(5.43,3.8)).r;
    float density=smoothstep(.49,.72,n*.56+fine*.53);
    vec3 color=mix(vec3(.091,.147,.138),vec3(.75,.83,.83),light);
    gl_FragColor=vec4(color,opacity*density);
    ${display}
  }`)
}
function particles(number,seed){
  const pos=[],seeds=[],idx=[],r=random(seed)
  // Quad width in metres. Only the smallest drops get a little extra
  // width at distance to retain their highlights through antialiasing.
  for(let i=0;i<number;i++){
    const a=r(),b=r(),c=r(),d=r(),k=pos.length/3
    for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      pos.push(x,y,0);seeds.push(a,b,c,d)
    }
    idx.push(k,k+1,k+2,k,k+2,k+3)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('launch',new T.Float32BufferAttribute(seeds,4))
  geo.setIndex(idx)
  return geo
}
function froth(scene,uniforms){
  return layer(scene,particles(288,801),uniforms,'Aerated jets',`
    attribute vec4 launch;
    varying float seedOffset;`+common+`
    float a=tau*(launch.x+seed);
    vec2 polar=vec2(cos(a),sin(a));
    float face=.51+.49*dot(polar,side);
    float t=max(0.,clock-.088*launch.w);
    float arc=sin(a*8.+seed*19.)*.13+sin(a*13.-seed*7.)*.14;
    float speed=(1.03+power*3.51)*(.33+.36*launch.y+.21*launch.z+arc);
    float vy=speed*(.84+.37*face)+jet.z*.093;
    vec2 lateral=polar*(speed*.54+.74)+jet.xy*(.2+.102*launch.z);
    float d=(1.-exp(-1.48*t))*.67568;
    vec3 p=origin;
    p.xz+=polar*(.045+.17*launch.w)+lateral*d;
    p.y+=vy*d+6.628*(d-t)+launch.z*.06;
    vec4 camera=viewMatrix*vec4(p,1.);
    vec3 vel=vec3(lateral.x,vy,lateral.y)*(1.-1.48*d)-vec3(0.,9.81*d,0.);
    vec2 dir=normalize((mat3(viewMatrix)*vel).xy+vec2(.0001,.0002));
    float radius=(.054+.123*launch.w+.162*t)*min(1.13,power+.31);
    camera.xy+=dir*position.y*(radius+.033*length(vel))+vec2(dir.y,-dir.x)*position.x*radius;
    gl_Position=projectionMatrix*camera;
    coord=position.xy;
    seedOffset=seed+4.*launch.y+t*.17;
    opacity=smoothstep(.0,.046,t)*(1.-smoothstep(.15,.83,t))*
      smoothstep(-.13,.025,p.y-origin.y)*(.054+.041*power);
    light=clamp(.17+.37*launch.w+.47*t+.1*polar.x,.15,.93);
  }`,`
    varying float seedOffset;
    void main(){
      float dist=dot(coord,coord);
      if(dist>1.)discard;
      vec2 uv=coord*.173+seedOffset;
      float plume=texture2D(turbulence,uv).r;
      float grain=texture2D(turbulence,uv*4.48+.85*seedOffset).r;
      float density=smoothstep(.23,.7,.62*plume+.56*grain-.27*dist);
      vec3 color=mix(vec3(.051,.102,.107),vec3(.62,.67,.67),light);
      gl_FragColor=vec4(color,opacity*density*(1.-dist));
      ${display}
    }`)
}
function droplets(scene,uniforms){
  return layer(scene,particles(1352,641),uniforms,'River droplets',`attribute vec4 launch;`+common+`
    float t=max(0.,clock-.093*launch.w);
    float a=(launch.x+seed)*tau;
    vec2 axis=vec2(cos(a),sin(a));
    float face=.515+.485*dot(side,axis);
    float k=(1.+3.45*power)*(.22+.78*launch.y);
    vec2 xz=axis*k*(.54+.53*face)+jet.xy*(.08+.235*launch.z);
    float vy=(.83+power*4.23+jet.z*.14)*(.31+.69*launch.z);
    float damping=.63+.8*launch.w;
    float d=(1.-exp(-damping*t))/damping;
    vec3 p=origin+vec3(axis.x*.097,0.,axis.y*.097);
    p.xz+=xz*d;
    p.y+=vy*d+9.81*(d-t)/damping;
    vec3 vel=vec3(xz.x,vy,xz.y)*(1.-damping*d)-vec3(0.,9.81*d,0.);
    vec4 camera=viewMatrix*vec4(p,1.);
    vec2 dv=(mat3(viewMatrix)*vel).xy;
    float lengthV=length(dv)+.0001;
    dv/=lengthV;
    float radius=.0026+.011*pow(launch.w,6.);
    float size=max(radius,-camera.z*.00093);
    float streak=lengthV*.0044;
    camera.xy+=dv*position.y*(size+streak)+vec2(dv.y,-dv.x)*position.x*size;
    gl_Position=projectionMatrix*camera;
    coord=position.xy;
    light=.32+.58*launch.y;
    opacity=smoothstep(.001,.04,t)*(1.-smoothstep(.85,1.35,t))*
      smoothstep(-.075,.035,p.y-origin.y)*min(1.,.4+power)*(.57*radius/size);
  }`,`
  void main(){
    float dist=dot(coord,coord);
    if(dist>1.)discard;
    vec3 color=mix(vec3(.16,.27,.25),vec3(.81,.87,.91),light);
    gl_FragColor=vec4(color,opacity*(1.-smoothstep(.06,1.,dist)));
    ${display}
  }`)
}
export class RiverSpray{
  constructor(scene,map){
    this.points=vectors();this.motion=vectors()
    const uniforms={turbulence:{value:map},contactPoint:{value:this.points},motion:{value:this.motion}}
    this.layers=[lip(scene,uniforms),froth(scene,uniforms),droplets(scene,uniforms)]
  }
  update(events,clock){
    let n=0
    if(events)for(let i=events.length-1;i>=0&&n<maximum;i--){
      const e=events[i],t=clock-e.at
      if(t<0||t>1.48)continue
      this.points[n].set(e.x,e.y,e.z,t)
      this.motion[n].set(e.vx,e.vz,Math.max(0,-e.vy),e.strength)
      n++
    }
    for(const mesh of this.layers){
      mesh.visible=n>0
      mesh.geometry.instanceCount=n
    }
  }
  dispose(){
    for(const mesh of this.layers){
      mesh.removeFromParent();mesh.geometry.dispose();mesh.material.dispose()
    }
  }
}
