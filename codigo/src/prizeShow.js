import * as T from 'three'

// The car won in the rally turns on a lit stand, in the dark, like the prize
// cars of the licence tests. It has a scene of its own and borrows the
// renderer, so the finish photo waits untouched.
const turn=.42
function beam(from,to,colour){
  const length=from.distanceTo(to)
  const cone=new T.Mesh(new T.ConeGeometry(length*.25,length,48,1,true),new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
    uniforms:{colour:{value:new T.Color(colour)},power:{value:0}},
    vertexShader:`varying vec2 at;varying vec3 n,eye;
      void main(){
        at=uv;n=normalMatrix*normal;
        vec4 p=modelViewMatrix*vec4(position,1.);eye=-p.xyz;
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`varying vec2 at;varying vec3 n,eye;uniform vec3 colour;uniform float power;
      void main(){
        float edge=pow(abs(dot(normalize(n),normalize(eye))),2.2);
        gl_FragColor=vec4(colour*power*edge*at.y*at.y,1.);
      }`
  }))
  cone.position.copy(from).lerp(to,.5)
  cone.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),from.clone().sub(to).normalize())
  cone.renderOrder=5
  return cone
}
function stand(){
  const o=new T.Group()
  const dark=new T.MeshStandardMaterial({color:0x14171b,roughness:.24,metalness:.55})
  const side=new T.MeshStandardMaterial({color:0x2a2d31,roughness:.4,metalness:.8})
  const base=new T.Mesh(new T.CylinderGeometry(2.72,2.86,.22,120),[side,dark,dark])
  base.position.y=-.11;base.receiveShadow=true
  o.add(base)
  for(const [r,y,size] of [[2.65,.004,.016],[2.86,-.2,.026]]){
    const ring=new T.Mesh(new T.TorusGeometry(r,size,10,160),new T.MeshBasicMaterial({color:0xffc23a,toneMapped:false}))
    ring.rotation.x=Math.PI/2;ring.position.y=y
    o.add(ring)
  }
  // Marks that show the stand turning with the car.
  const mark=new T.MeshBasicMaterial({color:0xb8892c})
  for(let i=0;i<48;i++){
    const a=i/48*Math.PI*2,tick=new T.Mesh(new T.PlaneGeometry(.018,i%4?.07:.16),mark)
    tick.rotation.set(-Math.PI/2,0,-a)
    tick.position.set(Math.sin(a)*2.5,.003,Math.cos(a)*2.5)
    o.add(tick)
  }
  return o
}
// Bits of gold paper, falling and turning over.
function confetti(count){
  const mesh=new T.InstancedMesh(new T.PlaneGeometry(.05,.03),new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.35,metalness:.5}),count)
  const colours=['#ffd039','#ffe9a3','#f3f1ea','#d9251d','#1c4fa0'].map(c=>new T.Color(c)),random=(a,b)=>a+Math.random()*(b-a)
  const bits=Array.from({length:count},(_,i)=>{
    mesh.setColorAt(i,colours[i%colours.length])
    return {x:random(-5,5),y:random(2.4,9),z:random(-5,5),fall:random(.55,1.05),spin:random(1.5,5),phase:random(0,6.3)}
  })
  mesh.frustumCulled=false
  const at=new T.Object3D()
  return {mesh,update(t){
    bits.forEach(({x,y,z,fall,spin,phase},i)=>{
      const h=((y-t*fall)%7+7)%7
      at.position.set(x+Math.sin(t*.9+phase)*.22,t*fall<y-7?-9:h-.2,z+Math.cos(t*.7+phase)*.22)
      at.rotation.set(t*spin+phase,phase,t*spin*.6)
      at.updateMatrix()
      mesh.setMatrixAt(i,at.matrix)
    })
    mesh.instanceMatrix.needsUpdate=true
  }}
}
export class PrizeShow{
  constructor(view,car){
    this.view=view;this.car=car
    this.time=0
    const scene=this.scene=new T.Scene()
    scene.background=new T.Color(0x05070a)
    scene.fog=new T.Fog(0x05070a,9,24)
    scene.environment=view.env
    this.table=stand()
    const floor=new T.Mesh(new T.CircleGeometry(40,64),new T.MeshStandardMaterial({color:0x0c0f13,roughness:.5,metalness:.3}))
    floor.rotation.x=-Math.PI/2;floor.position.y=-.22;floor.receiveShadow=true
    scene.add(this.table,floor)
    this.lamps=[[[-4.4,6.4,-4.2],0xfff0d2,430],[[4.8,6.2,-3],0xdbe9ff,340],[[.6,6.8,5.2],0xffd9a0,360]].map(([p,colour,power],i)=>{
      const from=new T.Vector3(...p),lamp=new T.SpotLight(colour,0,24,.44,.62,2)
      lamp.position.copy(from);lamp.target.position.set(0,.5,0)
      if(!i){
        lamp.castShadow=true
        lamp.shadow.mapSize.setScalar(view.light?512:1024)
        lamp.shadow.camera.near=2;lamp.shadow.camera.far=16
        lamp.shadow.bias=-.0002;lamp.shadow.normalBias=.012
      }
      const cone=beam(from,new T.Vector3(0,0,0),colour)
      scene.add(lamp,lamp.target,cone)
      return {lamp,cone,power,start:.25+i*.45}
    })
    this.paper=confetti(view.light?70:170)
    scene.add(this.paper.mesh)
    this.cam=new T.PerspectiveCamera(30,1,.1,60)
  }
  async load(){
    const body=this.body=await this.car.exterior()
    if(this.gone)return this.discard()
    body.setFinish?.(null,0,0,1)
    body.update({steer:.16,occupied:false})
    this.table.add(body.root)
    this.ready=true
    this.time=0
  }
  draw(dt){
    const {view,scene,cam,lamps,paper}=this,{r,aspect}=view
    if(this.ready)this.time+=Math.min(dt,.05)
    const t=this.time
    // The lamps strike one after the other.
    let glow=0
    for(const {lamp,cone,power,start} of lamps){
      const age=t-start,on=age<0?0:age<.09?.7:age<.16?.15:Math.min(1,.4+(age-.16)*2.2)
      lamp.intensity=power*on
      cone.material.uniforms.power.value=.34*on
      glow+=on/lamps.length
    }
    scene.environmentIntensity=.06+.5*glow
    this.table.rotation.y=-2.45+t*turn
    paper.mesh.visible=t>1.5
    if(paper.mesh.visible)paper.update(t-1.5)
    // Hold the whole stand in the frame, above the words.
    const tall=aspect<1,distance=Math.max(10.9,(tall?10.6:12.4)/aspect)*(1+.16*Math.exp(-t*.9))
    cam.aspect=aspect
    cam.position.set(0,distance*.2+.35,-distance)
    cam.lookAt(0,tall?.5:.42,0)
    cam.updateProjectionMatrix()
    r.setRenderTarget(null)
    r.clear()
    if(view.optics&&view.quality==='high')view.optics.drawInterior(r,scene,cam,true)
    else r.render(scene,cam)
  }
  discard(){
    const seen=new Set([this.view.env])
    for(const root of [this.scene,this.body?.root])root?.traverse(o=>{
      o.shadow?.map?.dispose()
      if(o.isInstancedMesh)o.dispose()
      for(const thing of [o.geometry,...[o.material].flat()]){
        if(!thing||seen.has(thing))continue
        seen.add(thing)
        for(const value of Object.values(thing))if(value?.isTexture&&!seen.has(value)){seen.add(value);value.dispose()}
        thing.dispose()
      }
    })
  }
  close(){
    this.gone=true
    if(this.ready)this.discard()
  }
}
