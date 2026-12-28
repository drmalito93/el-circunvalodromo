import * as T from 'three'
import {shadeWindow} from './shadow.js'

// Frame shared by pavement, verges and roadside objects. It follows the sprung
// body, so weight transfer and bumps physically sweep the beam up and down.
export function makeLampRig(w){
  const matrix=new T.Matrix4(),aim=new T.Matrix4()
  const rotation=new T.Euler(),running=new T.Vector3(),braking=new T.Vector3()
  const origin=(x,y,z)=>({value:new T.Vector3(x,y,z)})
  const u=w.lampUniforms={
    headPosition:origin(.53,.61,-2.012),tailPosition:origin(.59,.637,2.172),reversePosition:origin(.641,.538,2.147),
    innerSpot:origin(.102,.488,-2.123),outerSpot:origin(.294,.488,-2.118),
    spotWeights:{value:new T.Vector3(1.35,.91,.91)},axleFrame:{value:new T.Matrix4()},
    contactDims:{value:new T.Vector4(.656,1.22,5.1,2.31)},shadowDims:origin(.638,1.835,.09),
    lampFrame:{value:matrix},lampPower:{value:w.climate.lamps},tailPower:{value:0},reversePower:{value:0},
    bulbsOn:{value:new T.Vector4(1,1,1,1)},auxiliary:{value:1},
    streetMap:{value:null},streetFrame:{value:new T.Vector4()},
    carOcclusion:{value:1},shower:{value:w.climate.rain},rainClock:{value:0}
  }
  // Update the existing uniforms in place, including the ones captured
  // when the road and verge materials were compiled for another livery.
  running.copy(u.tailPosition.value)
  braking.copy(running)
  w.fitLighting=(model,root)=>{
    const lamps=model.headlights.filter(p=>p[0]>0)
    const {tail,stop,reverse}=model.rearLights
    u.headPosition.value.fromArray(lamps[0])
    u.innerSpot.value.fromArray(lamps[1]||lamps[0])
    u.outerSpot.value.fromArray(lamps[2]||lamps[0])
    u.auxiliary.value=lamps.length>1?1:0
    u.spotWeights.value.set(1.35,lamps[1]?.91:0,lamps[2]?.91:0)
    running.fromArray(tail)
    braking.fromArray(stop)
    u.tailPosition.value.copy(running)
    u.reversePosition.value.fromArray(reverse)
    const d=model.dynamics,box=root?.userData.shutterBounds
    const centre=box?(box.w+box.z)*.5:(tail[2]+lamps[0][2])*.5
    u.contactDims.value.set(d.track/2,d.wheelbase/2,1/(d.tyreWidth*.5+.116),.673/d.wheelRadius)
    u.shadowDims.value.set(d.halfWidth*.78,d.halfLength*.846,centre)
  }
  w.aimLights=(dt,car,view,mode,active=true)=>{
    u.rainClock.value=view?.rainClock??u.rainClock.value+dt
    if(!car)return
    // Lamps ride on the sprung steel. The contact patch under the wheel
    // stays in the unsprung frame even under a hard braking manoeuvre.
    matrix.compose(car.position,car.quaternion,car.scale)
    u.axleFrame.value.copy(matrix).invert()
    matrix.multiply(aim.makeTranslation(0,.442+(view.heave||0),0))
      .multiply(aim.makeRotationFromEuler(rotation.set(view.pitch||0,0,-(view.roll||0))))
      .multiply(aim.makeTranslation(0,-.442,0)).invert()
    const mask=view.condition?.lamps||0
    u.bulbsOn.value.set(mask&1?0:1,mask&2?0:1,mask&4?0:1,mask&8?0:1)
    u.tailPosition.value.lerpVectors(running,braking,Math.min(1,(view.brake||0)*3.2))
    u.lampPower.value=active&&(mask&3)!==3?w.climate.lamps+(w.gorge?1.95*(view.cover||0):0):0
    u.tailPower.value=(active?.12:0)+Math.min(1,(view.brake||0)*2.7)
    u.reversePower.value=view.gear<0?1:0
    u.carOcclusion.value=mode===0?0:1
  }
}

// Street lighting after dark: brightness on the ground, and the height of the
// ground under the nearest lamp. The light falls off above the lanterns.
const street=/* glsl */ `
  uniform sampler2D streetMap;
  uniform vec4 streetFrame;
  vec3 streetLight(vec3 p){
    vec2 lit=texture2D(streetMap,(p.xz-streetFrame.xy)*streetFrame.zw).rg;
    float above=p.y-lit.g;
    return vec3(1.,.735,.43)*lit.r*(1.-smoothstep(6.5,11.,above))*smoothstep(-9.,-4.,above);
  }
`
const daylight='vec3 streetLight(vec3 p){return vec3(0.);}\n'
export const projectorsFor=w=>(w.climate?.street?street:daylight)+projectors
const projectors=/* glsl */ `
  uniform mat4 lampFrame;
  uniform vec4 bulbsOn;
  uniform float auxiliary;
  uniform vec3 headPosition,innerSpot,outerSpot,tailPosition,reversePosition;

  float frontBeam(vec3 p){
    float edge=.25+.21*max(0.,headPosition.z-p.z);
    return mix(bulbsOn.x,bulbsOn.y,smoothstep(-edge,edge,p.x));
  }
  uniform float lampPower,tailPower,reversePower,carOcclusion,shower,rainClock;

  // A pair of wide, slightly asymmetric dipped beams, with two longer,
  // overlapping spots. Coordinates are in the Dacia's local space.
  vec3 headlamp(vec3 p){
    float z=headPosition.z-p.z;
    if(z<.22||z>64.||lampPower<=.001)return vec3(0.);
    float y=p.y-headPosition.y;
    float inv=1./max(.65,z);
    float tilt=y*inv;
    float cut=1.-smoothstep(-.019,.051,tilt-.014*clamp(p.x,0.,1.));
    vec2 h=(abs(p.xx)-vec2(headPosition.x,innerSpot.x))*inv;
    vec2 l=vec2(h.x*1.93,(tilt+.098)*6.7);
    vec2 spot=vec2(h.y*4.8,((p.y-innerSpot.y)*inv+.061)*11.);
    float low=exp2(-2.01*dot(l,l))*cut;
    float main=exp2(-1.3*dot(spot,spot))*(1.-smoothstep(.017,.095,tilt));
    float flood=exp2(-4.1*h.x*h.x)*(1.-smoothstep(.03,.16,tilt));
    float attenuation=smoothstep(.45,2.4,z)/(1.+z*z*.0072);
    float throwLight=attenuation*(.17*flood+1.29*low+(.32+.52*auxiliary)*main);
    return vec3(1.,.817,.536)*lampPower*frontBeam(p)*throwLight*(1.-smoothstep(41.,64.,z));
  }

  vec3 rearLamps(vec3 p){
    vec3 v=(vec3(abs(p.x),p.yz)-tailPosition)*vec3(2.1,1.62,.63);
    vec3 glow=vec3(1.,.027,.0015)*tailPower*.84*exp2(-2.*dot(v,v));
    if(reversePower>0.){
      vec3 white=(vec3(abs(p.x),p.y,p.z-1.39)-reversePosition)*vec3(.61,1.5,.27);
      glow+=vec3(.85,.77,.59)*exp2(-dot(white,white));
    }
    return glow*mix(bulbsOn.z,bulbsOn.w,smoothstep(-.35,.35,p.x))*smoothstep(-.17,.38,p.z-tailPosition.z);
  }
`

// Keep the beam tint consistent on every diffuse surface it crosses.
export function receiveLamps(shader,w,amount=1){
  shadeWindow(shader,w)
  Object.assign(shader.uniforms,w.lampUniforms)
  shader.fragmentShader=projectorsFor(w)+shader.fragmentShader
    .replace('#include <opaque_fragment>',`
      vec3 worldUnderLamp=cameraPosition-vViewPosition*mat3(viewMatrix);
      vec3 vLamp=(lampFrame*vec4(worldUnderLamp,1.)).xyz;
      outgoingLight+=(headlamp(vLamp)+rearLamps(vLamp)+streetLight(worldUnderLamp))*diffuseColor.rgb*${amount.toFixed(3)};
      #include <opaque_fragment>
    `)
}
