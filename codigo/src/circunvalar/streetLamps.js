import * as T from 'three'
import {lamps} from './pista.js'
import {reflectionLayer} from '../world/probe.js'

// The avenue's street lighting, at the lanterns of the track. Their pools of
// light are baked into one map of the stage, two metres to a texel.
const step=2,radius=30
export function streetLamps(w){
  const {route,datum}=w.survey
  const list=lamps.map(([x,z,y])=>({x:x/10,z:z/10,y:y/10-datum})).filter(p=>route.distance(p.x,p.z)<160)
  const [x0,x1,z0,z1]=route.bounds,left=x0-190,top=z0-190
  const width=Math.ceil((x1-x0+380)/step),height=Math.ceil((z1-z0+380)/step)
  const light=new Float32Array(width*height),best=new Float32Array(width*height),level=new Float32Array(width*height)
  for(const p of list){
    const foot=w.ground(p.x,p.z),tall=Math.max(4,Math.min(12,p.y-foot))
    const u=(p.x-left)/step-.5,v=(p.z-top)/step-.5,r=radius/step
    for(let j=Math.max(0,Math.ceil(v-r));j<=Math.min(height-1,v+r);j++)
      for(let i=Math.max(0,Math.ceil(u-r));i<=Math.min(width-1,u+r);i++){
        const away=((i-u)**2+(j-v)**2)*step*step,edge=1-away/(radius*radius)
        if(edge<=0)continue
        const e=.85*w.climate.street*(1+away/(tall*tall))**-1.5*edge,k=i+j*width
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
  lanterns(w,list)
}

// The bulbs themselves, with a little bloom that never shrinks to nothing.
function lanterns(w,list){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(list.flatMap(p=>[p.x,p.y-.12,p.z]),3))
  g.computeBoundingSphere()
  const m=new T.ShaderMaterial({
    uniforms:{density:{value:w.scene.fog.density},power:{value:w.climate.street}},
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
