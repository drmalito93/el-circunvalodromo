import * as T from 'three'
import {signals} from './luminarias.js'
import {reflectionLayer} from '../world/probe.js'

// Traffic lights stay lit at any hour. They show green, as the road is closed
// for the race, with the red and the amber above it off.
const lens=.13,deep=.25
export const signalsAlong=(track,route,datum)=>signals[track.land||'bogota']
  .flatMap(([x,z,y,way,kind])=>{
    const p={x:x/100,z:z/100,y:y/100-datum,way:way/1000,painted:kind>0}
    // The other face of the box, for those who come the other way.
    return kind===2?[p,{...p,x:p.x-Math.sin(p.way)*deep,z:p.z-Math.cos(p.way)*deep,way:p.way+Math.PI,painted:false}]:[p]
  })
  .filter(p=>route.distance(p.x,p.z)<400)

export function trafficLights(w){
  const list=signalsAlong(w.track,w.survey.route,w.survey.datum)
  if(!list.length)return
  const out=.02,front=({x,y,z,way},up=0)=>[x+Math.sin(way)*out,y+up,z+Math.cos(way)*out]
  const at=new T.Matrix4(),faces=(shape,material,spots,name)=>{
    const o=new T.InstancedMesh(shape,material,spots.length)
    spots.forEach(([p,up],i)=>o.setMatrixAt(i,at.makeRotationY(p.way).setPosition(...front(p,up))))
    o.computeBoundingSphere()
    o.name='Circunvalar • '+name
    w.put(o,1200,true)
  }
  faces(new T.CircleGeometry(lens,20),new T.MeshBasicMaterial({color:new T.Color(.25,3.2,1.1)}),list.map(p=>[p,0]),'green lights')
  // On the Séptima all three lenses are painted as bright as each other.
  const painted=list.filter(p=>p.painted)
  if(painted.length)for(const [up,color] of [[.32,0x2c2004],[.64,0x2e0806]])
    faces(new T.PlaneGeometry(.215,.215),new T.MeshLambertMaterial({color}),painted.map(p=>[p,up]),'unlit lights')

  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(list.flatMap(p=>front(p)),3))
  g.setAttribute('facing',new T.Float32BufferAttribute(list.flatMap(p=>[Math.sin(p.way),0,Math.cos(p.way)]),3))
  g.computeBoundingSphere()
  const {night,street}=w.climate
  const m=new T.ShaderMaterial({
    uniforms:{density:{value:w.scene.fog.density},power:{value:night?1:street?.8:.45}},
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      attribute vec3 facing;
      varying float vPower;
      uniform float density,power;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        float away=max(1.,length(eye.xyz)),front=dot(normalize(mat3(modelViewMatrix)*facing),-eye.xyz/away);
        eye.z+=.25;
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(900./away,6.,64.);
        vPower=smoothstep(.05,.5,front)*min(1.,45./away+.3)*power*exp(-pow(density*away,2.));
      }`,
    fragmentShader:`
      varying float vPower;
      void main(){
        float r=2.*length(gl_PointCoord-.5);
        if(r>1.||vPower<.002)discard;
        gl_FragColor=vec4((vec3(.08,1.,.42)*pow(1.-r,2.5)+vec3(.5,1.,.7)*(1.-smoothstep(.08,.3,r)))*vPower,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  const o=new T.Points(g,m)
  o.name='Circunvalar • traffic lights'
  o.layers.enable(reflectionLayer)
  o.renderOrder=3
  w.put(o,1200,true)
}
