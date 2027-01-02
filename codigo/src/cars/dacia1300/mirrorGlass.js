import * as T from 'three'
import {bendAngles,doorOptics} from './mirrorMount.js'
import {rearLookup} from '../../rearview.js'

// Anchor the water to the physical size of the glass,
// including when the mirror or driver moves. Large drops grow and drain,
// with a few finer beads held in place by surface tension.
const surface=`
  uniform vec3 mirrorState;
  uniform vec2 silverSize;
  vec3 beadSeeds(vec2 index){
    vec3 n=fract(index.xyx*vec3(.1031,.103,.0973));
    n+=dot(n,n.yzx+33.33);
    return fract((n.xxy+n.yzz)*n.zyx);
  }
  vec4 beadsOnSilver(vec2 uv,vec2 cells,float strength,float rate){
    vec2 grid=uv*cells*silverSize/vec2(.128,.073);
    vec3 seed=beadSeeds(floor(grid));
    float cycle=fract(seed.x+.71*seed.z+mirrorState.y*(.079+seed.z*.13)*rate);
    float slide=smoothstep(.81,1.,cycle)*rate;
    vec2 p=fract(grid)-(.24+.52*seed.xy);
    p.y+=slide*.135;
    float size=(.081+.122*seed.x)*(.75+.25*smoothstep(.02,.66,cycle));
    float detail=max(.012,length(fwidth(grid))*.38);
    float alive=smoothstep(seed.z-.075,seed.z+.075,strength);
    alive*=mix(1.,smoothstep(0.,.052,cycle)*(1.-smoothstep(.88,1.,cycle)),rate);
    float d=length(p);
    float mask=(1.-smoothstep(size-detail,size+detail,d))*alive;
    vec2 n=p/size;
    float silver=pow(clamp(1.-length(n-vec2(.13,-.57)),0.,1.),2.);
    float edge=smoothstep(.33,1.,length(n));
    return vec4(-mask*n*.0038/silverSize,mask*silver,mask*edge);
  }
  vec4 brokenSilver(vec2 uv,float damage){
    vec2 p=(uv-vec2(.77,.57))*silverSize/.073;
    float r=length(p),a=atan(p.y,p.x);
    float q=a*1.4323945+.27*sin(a*3.+.15)+.057*sin(45.*r)+.016*sin(165.*r);
    float sector=floor(q);
    float n=fract(sin(53.42*sector+7.13)*5328.);
    float spoke=min(fract(q),1.-fract(q))*r*.698;
    float radial=r*(1.+.17*sin(a*4.)+.042*sin(a*9.));
    float arc=abs(fract(radial*6.8+.46*n)-.5)*.147;
    float proximity=1.-smoothstep(.09*damage,.37*damage,r);
    float line=min(spoke,arc+.19*(1.-proximity));
    float footprint=max(.0025,length(fwidth(p))*.54);
    float edge=1.-smoothstep(.0012,.0012+footprint,line);
    float amount=smoothstep(.39,.65,damage)*(1.-smoothstep(.58,1.42,r/(damage*(.75+n))));
    vec2 delta=vec2(n-.51,fract(n*17.6)-.5);
    return vec4(amount*delta*.167,amount*edge*(.037+.23*n),amount*edge*.93);
  }
`
const sample=rear=>`
  #ifdef USE_MAP
    vec4 flaw=vec4(0.);
    if(mirrorState.x>.001){
      flaw=beadsOnSilver(vMapUv,vec2(16.,9.),mirrorState.x*.58,1.)+
           beadsOnSilver(vMapUv+vec2(.035,.081),vec2(32.,18.),mirrorState.x*.37,0.)*.63;
    }
    if(mirrorState.z>.39)flaw+=brokenSilver(vMapUv,mirrorState.z);
    vec2 lookup=clamp(vMapUv+flaw.xy,vec2(.0001),vec2(.9999));
    vec4 reflected=${rear?'rearView(map,lookup)':'texture2D(map,lookup)'};
    reflected.rgb=reflected.rgb*max(.03,1.-flaw.w*.78)+flaw.z*vec3(.68,.76,.81);
    diffuseColor*=reflected;
  #endif
`

/** The plain glass in the middle: its own view of the car over the shared scenery. */
export function overScenery(material){
  material.customProgramCacheKey=()=>'silvered-centre-glass'
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,material.userData.rear)
    shader.fragmentShader=rearLookup+shader.fragmentShader.replace('#include <map_fragment>',`
      #ifdef USE_MAP
        diffuseColor*=rearView(map,vMapUv);
      #endif
    `)
  }
}

export function weatherGlass(material,outside,glass=doorOptics(false)){
  const size={value:new T.Vector2(glass.width,glass.height)}
  const u={value:new T.Vector3()}
  material.name='Door mirror glass'
  material.customProgramCacheKey=()=>'silvered-door-glass'+!!material.userData.rear
  material.onBeforeCompile=shader=>{
    shader.uniforms.mirrorState=u
    shader.uniforms.silverSize=size
    const {rear}=material.userData
    Object.assign(shader.uniforms,rear)
    shader.fragmentShader=surface+(rear?rearLookup:'')+shader.fragmentShader.replace('#include <map_fragment>',sample(rear))
  }
  // The near cockpit is perspective corrected. Rotate about the lower
  // end of its bent stem, using the same joint angles as the outer body.
  const rest=outside.quaternion.clone()
  const origin=outside.position.clone()
  const base=new T.Vector3(...glass.pin).applyQuaternion(rest).add(origin)
  const offset=origin.sub(base),bend=new T.Quaternion(),angles=new T.Euler()
  let last
  return ({rain=0,rainClock=0,speed=0,cover=0,film,condition})=>{
    const damage=condition?.corners?.[0]?.mirror||0
    const airborne=rain*(1-.64*cover)/(1+.0025*Math.abs(speed))
    u.value.set(Math.min(1,airborne+.39*(film?.water?.[0]||0)),rainClock,Math.abs(damage))
    if(last===damage)return
    last=damage
    bend.setFromEuler(bendAngles(angles,-1,damage))
    outside.position.copy(offset).applyQuaternion(bend).add(base)
    outside.quaternion.multiplyQuaternions(bend,rest)
  }
}
