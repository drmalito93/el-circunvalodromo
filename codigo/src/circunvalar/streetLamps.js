import * as T from 'three'
import {lamps as avenue} from './pista.js'
import {lamps} from './luminarias.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {reflectionLayer} from '../world/probe.js'

// The street lighting, at the lanterns of the track and at those hung here from
// its bare poles. Their pools of light are baked into one map of the stage, two
// metres to a texel, or a little more on the longest ones.
const radius=30,most=9e6,longest=8192
// Lamps come on at sunset, as bright as they get: only the sky is brighter.
// The descent from Las Monas keeps the evening it is liked for.
const kept=track=>track.id==='lasmonas-bogota'
export const lampPower=w=>kept(w.track)?w.climate.street:Math.max(w.climate.street,.9)

// Everything lit along a stage. Each part of the map has its own origin.
export function lampsAlong(track,route,datum){
  const {fixed,added}=lamps[track.land||'bogota']
  const by=p=>route.distance(p.x,p.z)<160
  const list=[...track.land?[]:avenue,...fixed].map(([x,z,y])=>({x:x/10,z:z/10,y:y/10-datum})).filter(by)
  const arms=kept(track)?[]:added.map(([x,z,y,way])=>({x:x/100,z:z/100,y:y/100-datum,way:way/100})).filter(by)
  for(const {x,z,y,way} of arms)list.push({x:x+Math.sin(way)*reach,z:z+Math.cos(way)*reach,y:y+rise})
  return {list,arms}
}
const reach=1.9,rise=.3

export function streetLamps(w){
  const {route,datum}=w.survey
  const {list,arms}=lampsAlong(w.track,route,datum),lit=lampPower(w)
  // A road without lamps does with one dark texel.
  let x0=0,x1=0,z0=0,z1=0
  if(list.length){x0=z0=Infinity;x1=z1=-Infinity}
  for(const {x,z} of list){x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}
  const wide=x1-x0+2*radius+8,deep=z1-z0+2*radius+8
  const step=list.length?Math.max(2,Math.sqrt(wide*deep/most),wide/longest,deep/longest):wide
  const left=x0-radius-4,top=z0-radius-4
  const width=Math.ceil(wide/step),height=Math.ceil(deep/step)
  const light=new Float32Array(width*height),best=new Float32Array(width*height),level=new Float32Array(width*height)
  for(const p of list){
    const foot=w.ground(p.x,p.z),tall=Math.max(4,Math.min(12,p.y-foot))
    const u=(p.x-left)/step-.5,v=(p.z-top)/step-.5,r=radius/step
    for(let j=Math.max(0,Math.ceil(v-r));j<=Math.min(height-1,v+r);j++)
      for(let i=Math.max(0,Math.ceil(u-r));i<=Math.min(width-1,u+r);i++){
        const away=((i-u)**2+(j-v)**2)*step*step,edge=1-away/(radius*radius)
        if(edge<=0)continue
        const e=.85*lit*(1+away/(tall*tall))**-1.5*edge,k=i+j*width
        light[k]+=e
        if(e>best[k]){best[k]=e;level[k]=foot}
      }
  }
  const data=new Uint16Array(width*height*2)
  for(let k=0;k<light.length;k++){
    data[2*k]=T.DataUtils.toHalfFloat(light[k])
    data[2*k+1]=T.DataUtils.toHalfFloat(level[k])
  }
  const map=w.trackTextures=new T.DataTexture(data,width,height,T.RGFormat,T.HalfFloatType)
  map.name='Street lighting'
  map.magFilter=map.minFilter=T.LinearFilter
  map.needsUpdate=true
  w.lampUniforms.streetMap.value=map
  w.lampUniforms.streetFrame.value.set(left,top,1/(step*width),1/(step*height))
  if(arms.length)hang(w,arms)
  if(list.length)lanterns(w,list,lit)
}

// An arm and a lantern on each pole that has none in the model. They stay up
// by day too.
export function hang(w,arms){
  const parts=[],bar=(from,to,wide,tall)=>{
    const g=new T.BoxGeometry(wide,tall,Math.hypot(to[1]-from[1],to[0]-from[0]))
    g.rotateX(-Math.atan2(to[1]-from[1],to[0]-from[0]))
    parts.push(g.translate(0,(from[1]+to[1])/2,(from[0]+to[0])/2))
  }
  bar([0,-.15],[reach-.3,rise],.06,.06)
  bar([reach-.4,rise+.02],[reach+.35,rise+.06],.26,.12)
  const g=mergeGeometries(parts),m=new T.MeshLambertMaterial({color:0x6f7473})
  const o=new T.InstancedMesh(g,m,arms.length),at=new T.Matrix4()
  arms.forEach(({x,z,y,way},i)=>o.setMatrixAt(i,at.makeRotationY(way).setPosition(x,y,z)))
  o.computeBoundingSphere()
  o.name='Circunvalar • lanterns'
  w.put(o,9000,true)
}

// The bulbs themselves, with a little bloom that never shrinks to nothing.
function lanterns(w,list,lit){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(list.flatMap(p=>[p.x,p.y-.12,p.z]),3))
  g.computeBoundingSphere()
  const m=new T.ShaderMaterial({
    uniforms:{density:{value:w.scene.fog.density},power:{value:lit}},
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      varying float vPower;
      uniform float density,power;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        eye.z+=.6;
        gl_Position=projectionMatrix*eye;
        float away=max(1.,-eye.z);
        gl_PointSize=clamp(1500./away,5.,96.);
        vPower=min(1.,60./away+.24)*power*exp(-pow(density*away,2.));
      }`,
    fragmentShader:`
      varying float vPower;
      void main(){
        float r=2.*length(gl_PointCoord-.5);
        if(r>1.)discard;
        float halo=pow(1.-r,3.);
        gl_FragColor=vec4((vec3(1.,.7,.38)*halo*.5+vec3(1.,.93,.78)*(1.-smoothstep(.1,.24,r))*1.5)*vPower,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  const o=new T.Points(g,m)
  o.name='Circunvalar • street lamps'
  o.layers.enable(reflectionLayer)
  o.renderOrder=3
  w.put(o,9000,true)
}
