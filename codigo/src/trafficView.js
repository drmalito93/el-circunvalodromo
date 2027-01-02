import * as T from 'three'
import {assetBytes} from './assetBytes.js'
import {models} from './traffic.js'
import {SpeedCameras} from './speedCameras.js'

// The bodies of the traffic: one mesh per model and distance, drawn as many
// times as it is on the road. Lamps, wheels and paint are done in the shader.
// tools/circunvalar/trafico.mjs describes the file.
let library
export function trafficLibrary(){
  return library??=assetBytes('/circunvalar/trafico.bin','Missing city traffic').then(unpack).catch(error=>{library=null;throw error})
}
export function unpack(buffer){
  const size=new DataView(buffer).getUint32(0,true),at=4+size
  const {scale,models:list}=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,4,size)))
  return models.map(({name})=>{
    const entry=list.find(m=>m.name===name)
    return {...entry,scale,lods:entry.lods.map(l=>({
      position:new Int16Array(buffer,at+l.position,l.count*3),normal:new Int8Array(buffer,at+l.normal,l.count*3),
      color:new Uint8Array(buffer,at+l.color,l.count*4),hub:new Int16Array(buffer,at+l.hub,l.count*2),
      index:new Uint16Array(buffer,at+l.index,l.indices)
    }))}
  })
}

const nearby=46,seen=560,both=[-1,1],single=[1]
const vertex=`
  attribute vec4 skin;
  attribute vec2 hub;
  attribute vec3 tint;
  attribute vec4 state;
  varying vec3 vSkin,vGlow;
  varying float vKind;
`
const turning=`
  float spin=state.z;
  mat2 roll=mat2(cos(spin),sin(spin),-sin(spin),cos(spin));
  bool wheel=hub.x>0.;
`
function bodywork(receive){
  const material=new T.MeshStandardMaterial({roughness:.5,metalness:0,side:T.DoubleSide,envMapIntensity:1})
  material.name='City traffic'
  material.onBeforeCompile=shader=>{
    receive(shader)
    shader.vertexShader=vertex+shader.vertexShader
      .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
        ${turning}
        if(wheel)objectNormal.yz=roll*objectNormal.yz;`)
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        if(wheel)transformed.yz=roll*(transformed.yz-hub)+hub;
        vKind=floor(skin.w*255.+.5);
        vec3 shade=pow(skin.rgb,vec3(2.2));
        vSkin=vKind<.5?tint*shade:shade;
        // state: brake, turn signal, wheel angle and lamps.
        // The lone lamps of a bike sit in the middle and never flash.
        float flash=step(.5,state.y*sign(position.x))*step(.09,abs(position.x));
        vGlow=vec3(0.);
        if(vKind>6.5)vGlow=vec3(1.,.36,.02)*(.35+state.w*.5);
        if(vKind>3.5&&vKind<4.5)vGlow=vec3(1.,.9,.72)*state.w*2.4;
        else if(vKind>4.5&&vKind<5.5)vGlow=vec3(1.,.02,.008)*(state.w*.42+state.x*2.6);
        if(vKind>3.5&&flash>0.)vGlow=vec3(1.,.3,.01)*2.6;`)
    shader.fragmentShader='varying vec3 vSkin,vGlow;\nvarying float vKind;\n'+shader.fragmentShader
      // A lamp near the camera lights what faces it.
      .replace('*diffuseColor.rgb*0.750','*diffuseColor.rgb*(.12+.63*max(0.,dot(normal,normalize(vViewPosition))))')
      .replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb*=vSkin;')
      .replace('#include <roughnessmap_fragment>',`float roughnessFactor=vKind<.5?.3:vKind<1.5?.82:vKind<2.5?.07:vKind<3.5?.26:.2;`)
      .replace('#include <metalnessmap_fragment>','float metalnessFactor=vKind>2.5&&vKind<3.5?.85:0.;')
      .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=vGlow;')
  }
  return material
}

const m=new T.Matrix4(),turn=new T.Euler(0,0,0,'YXZ'),q=new T.Quaternion(),at=new T.Vector3(),one=new T.Vector3(1,1,1),hue=new T.Color(),spot=new T.Vector3()
export class TrafficView{
  constructor(library,world,climate,capacity=48,rich=true){
    this.library=library
    this.root=new T.Group()
    this.root.name='City traffic'
    this.dark=climate.night?1:climate.sunAt&&!climate.noon?.7:climate.rain?.55:0
    this.material=bodywork(shader=>world.receiveLamps(shader,.75))
    this.rich=rich
    this.meshes=library.map(entry=>entry.lods.map((lod,far)=>{
      const g=new T.BufferGeometry(),fit=1/entry.scale
      const position=new Float32Array(lod.position.length),hub=new Float32Array(lod.hub.length)
      lod.position.forEach((v,i)=>{position[i]=v*fit})
      lod.hub.forEach((v,i)=>{hub[i]=v*fit})
      g.setAttribute('position',new T.BufferAttribute(position,3))
      g.setAttribute('normal',new T.BufferAttribute(lod.normal,3,true))
      g.setAttribute('skin',new T.BufferAttribute(lod.color,4,true))
      g.setAttribute('hub',new T.BufferAttribute(hub,2))
      g.setIndex(new T.BufferAttribute(lod.index,1))
      const room=far?capacity:12
      const tint=new T.InstancedBufferAttribute(new Float32Array(room*3),3),state=new T.InstancedBufferAttribute(new Float32Array(room*4),4)
      tint.setUsage(T.DynamicDrawUsage);state.setUsage(T.DynamicDrawUsage)
      g.setAttribute('tint',tint);g.setAttribute('state',state)
      const mesh=new T.InstancedMesh(g,this.material,room)
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
      mesh.count=0
      mesh.frustumCulled=false
      mesh.castShadow=!far;mesh.receiveShadow=true
      this.root.add(mesh)
      return mesh
    }))
    this.contact=shadows(capacity)
    this.glow=glows(capacity*4+4)
    this.root.add(this.contact,this.glow)
    this.cameras=new SpeedCameras(world,climate)
    this.root.add(this.cameras.root)
  }
  update(traffic,camera,time){
    this.root.visible=!!traffic
    if(!traffic)return
    this.cameras.update(camera.position)
    for(const pair of this.meshes)for(const mesh of pair)mesh.count=0
    const blink=Math.sin(time*9.4)>-.1,{position,color}=this.glow.geometry.attributes
    let shades=0,lights=0
    const lamp=(source,side,r,g,b)=>{
      spot.set(source[0]*side,source[1],source[2]).applyMatrix4(m)
      position.setXYZ(lights,spot.x,spot.y,spot.z);color.setXYZ(lights++,r,g,b)
    }
    for(const car of traffic.cars){
      if(!car.active)continue
      const p=traffic.pose(car),entry=this.library[car.model]
      at.set(p.x,p.y+.01,p.z)
      const away=at.distanceTo(camera.position)
      if(away>seen)continue
      const lean=car.hurt>0?0:Math.max(-.035,Math.min(.035,-(car.pull??0)*.006))
      const a=Math.sin(car.yaw),b=Math.cos(car.yaw)
      turn.set(Math.atan(p.slope*b+p.bank*a),-p.bearing,Math.atan(p.bank*b-p.slope*a))
      q.setFromEuler(turn)
      m.compose(at,q,one)
      if(shades<this.contact.instanceMatrix.count&&away<200){
        const s=models[car.model]
        this.contact.setMatrixAt(shades++,shadeAt.copy(m).multiply(grow.makeScale(s.halfWidth*(s.bike?1.7:2.5),1,s.halfLength*2.3)))
      }
      if(lean||car.lean){turn.x+=lean;turn.z-=car.lean??0;q.setFromEuler(turn);m.compose(at,q,one)}
      const pair=this.meshes[car.model],mesh=away<(this.rich?nearby:26)&&pair[0].count<pair[0].instanceMatrix.count?pair[0]:pair[1],i=mesh.count
      if(i>=mesh.instanceMatrix.count)continue
      mesh.count++
      mesh.setMatrixAt(i,m)
      hue.setHex(car.paint)
      const signal=car.hurt>0?blink?2:0:blink?car.signal:0,{tint,state}=mesh.geometry.attributes
      tint.setXYZ(i,hue.r,hue.g,hue.b)
      state.setXYZW(i,car.brake,signal,-car.spin/entry.radius%(Math.PI*2),this.dark)
      // Lamps seen from the front or from behind, never through the car.
      // The beacons on the tow truck turn: each one flares as it comes round.
      if(entry.beacon&&lights+2<=position.count)for(const side of both){
        const flare=Math.max(0,Math.cos(time*8.5+side*1.1))**5
        lamp(entry.beacon,side,1.5*flare,.62*flare,.06*flare)
      }
      const facing=((camera.position.x-p.x)*Math.sin(p.bearing)-(camera.position.z-p.z)*Math.cos(p.bearing))/Math.max(1,away)
      if(lights+2>position.count)continue
      if(facing>.05&&this.dark&&entry.head)for(const side of entry.head[0]?both:single)lamp(entry.head,side,...[1,.9,.7].map(c=>c*this.dark*Math.min(1,facing*1.5)))
      else if(facing<-.05&&entry.tail&&(this.dark||car.brake)){
        const power=Math.min(1,.3*this.dark+.75*car.brake)
        for(const side of entry.tail[0]?both:single)lamp(entry.tail,side,power,.03*power,.01*power)
      }
    }
    for(const mesh of this.meshes.flat())if(mesh.count){
      mesh.instanceMatrix.needsUpdate=true
      mesh.geometry.attributes.tint.needsUpdate=true
      mesh.geometry.attributes.state.needsUpdate=true
    }
    this.contact.count=shades
    this.contact.instanceMatrix.needsUpdate=true
    this.glow.geometry.setDrawRange(0,lights)
    position.needsUpdate=color.needsUpdate=true
  }
  dispose(){
    this.root.removeFromParent()
    this.cameras.dispose()
    for(const o of this.root.children){o.geometry.dispose();o.dispose?.()}
    this.material.dispose();this.contact.material.dispose();this.glow.material.dispose()
  }
}
const shadeAt=new T.Matrix4(),grow=new T.Matrix4()
// Soft shade on the asphalt, so that no car floats when shadows are off.
export function shadows(count){
  const g=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2).translate(0,.03,0)
  const material=new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
    vertexShader:'varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 p;void main(){vec2 d=smoothstep(vec2(.55),vec2(1.),abs(p));gl_FragColor=vec4(0.,0.,0.,.62*(1.-d.x)*(1.-d.y));}'})
  const mesh=new T.InstancedMesh(g,material,count)
  mesh.frustumCulled=false
  mesh.renderOrder=2
  mesh.count=0
  return mesh
}
function glows(count){
  const g=new T.BufferGeometry()
  for(const name of ['position','color'])g.setAttribute(name,new T.BufferAttribute(new Float32Array(count*3),3).setUsage(T.DynamicDrawUsage))
  g.setDrawRange(0,0)
  const material=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      attribute vec3 color;
      varying vec3 tone;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        eye.z+=.35;
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(620./max(1.,-eye.z),3.,70.);
        tone=color;
      }`,
    fragmentShader:`
      varying vec3 tone;
      void main(){
        float r=2.*length(gl_PointCoord-.5);
        if(r>1.)discard;
        gl_FragColor=vec4(tone*(pow(1.-r,3.)*.75+(1.-smoothstep(.08,.22,r))*.6),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})
  const points=new T.Points(g,material)
  points.frustumCulled=false
  points.renderOrder=3
  return points
}
