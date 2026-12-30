// El sitio de la portada del título y el horneado de su fondo (public/circunvalar/titulo*).
// En /tools/circunvalar/titulo.html?calidad=high&mojado=1&mas=<ajustes del clima en JSON>: pose({...}) prueba
// un encuadre sobre la etapa completa y hornea({...}) devuelve las imágenes. tools/circunvalar/titulo.mjs lo hace todo.
import * as T from 'three'
import {RallyRenderer} from '../../src/render.js'
import {Vehicle} from '../../src/physics.js'
import {cars,firstCar as car} from '../../src/cars/index.js'
import {stages} from '../../src/stages.js'
import {chooseWeather,weatherProfiles} from '../../src/climate.js'
const q=new URLSearchParams(location.search),track=stages.find(t=>t.id===(q.get('via')??'sur-norte'))
const clima=q.get('clima')??'avenueDusk'
chooseWeather(q.get('mojado')?{...weatherProfiles[clima],wetness:+q.get('mojado'),...JSON.parse(q.get('mas')??'{}')}:clima)
const view=window.view=new RallyRenderer(document.getElementById('view'))
view.resize(q.get('calidad')??'high')
window.track=track
// La portada sola, con cualquier carro: ?portada=camabaja. Con ?portada=nadie, el lugar vacío.
window.portada=async id=>{
  await view.setCar(cars.find(c=>c.id===id)??car);await view.cover()
  if(id==='nadie'){
    const {title}=view
    title.model.position.y=-50;title.model.updateMatrixWorld(true);title.halos.group.scale.setScalar(0);title.rain.uniforms.lightGain.value=0
    title.ground.material.uniforms.toCar.value.copy(title.model.matrixWorld).invert()
  }
  view.drawCover(1)
}
const portada=q.get('portada')
if(portada)await window.portada(portada)
else{await view.setCar(car);await view.race(track)}
window.shoot=p=>{
  const v=new Vehicle(track,car.dynamics,view.climate,view.world.course,car.livery)
  v.recover(p.s>60?p.s-40:p.s+60)
  const camera=view.cam,look=camera.updateMatrixWorld
  camera.updateMatrixWorld=function(...a){
    this.position.set(p.x,p.y,p.z);this.up.set(0,1,0);this.lookAt(p.x+p.fx,p.y+(p.fy??0),p.z+p.fz)
    if(this.fov!==p.fov){this.fov=p.fov;this.updateProjectionMatrix()}
    return look.apply(this,a)
  }
  view.frame=0;view.chaseHeading=null
  for(let i=0;i<(p.n??2);i++)view.draw(v,2,.016,0)
  camera.updateMatrixWorld=look
}
document.title='listo'
// El encuadre del título sobre la etapa completa. s: metro, lado: metros a la derecha del eje,
// giro: hacia dónde mira el carro respecto a la vía (grados), a: vuelta de la cámara (radianes).
window.pose=({s,lado=0,giro=180,a=.502,dist=9.46,alto=.791,mira=.731,ancho=6.68,shift=.178,down=-.026,carro=true})=>{
  const c=new T.PerspectiveCamera(24,view.aspect,.075,4600),p=track.sample(s),{world,ext,scene,r}=view
  const x=p.x+Math.cos(p.heading)*lado,z=p.z+Math.sin(p.heading)*lado,y=world.ground(x,z),h=p.heading+giro*Math.PI/180
  const root=ext.root,aspect=view.aspect
  root.rotation.set(0,-h,0);root.position.set(x,y,z);root.visible=carro;root.updateMatrixWorld(true)
  // El carro se apoya en la vía, que aquí va en bajada.
  const fx=Math.sin(h),fz=-Math.cos(h),alto1=(d,e)=>world.ground(x+fx*d-fz*e,z+fz*d+fx*e)
  const cabeceo=Math.atan2(alto1(1.2,0)-alto1(-1.2,0),2.4),balanceo=Math.atan2(alto1(0,.65)-alto1(0,-.65),1.3)
  root.rotation.set(cabeceo,-h,balanceo,'YXZ');root.updateMatrixWorld(true)
  c.position.set(x+Math.sin(h-a)*dist,y+alto,z-Math.cos(h-a)*dist);c.lookAt(x,y+mira,z)
  c.fov=T.MathUtils.radToDeg(2*Math.atan(Math.max(ancho,3.59*aspect)/(2*dist*aspect)))
  c.setViewOffset(aspect,1,-aspect*shift,-down,aspect,1);c.updateMatrixWorld()
  c.layers.enable(1)
  view.aimSun(root.position,true)
  const state={steer:.145,heave:0,time:0}
  for(let i=0;i<2;i++)world.update(s,.016,c,view.detail,root,state,3,true)
  ext.setFinish?.(null,1,.86,true);ext.update(state)
  world.reflect(r,c,s,'high',root,0,true)
  r.shadowMap.autoUpdate=true
  if(view.quality==='high'&&view.optics)view.optics.draw(r,scene,c,view.sun,view.illumination.live,{mode:3,focus:dist,reset:true})
  else{r.clear();r.render(scene,c)}
  return {camara:c.position,cabeceo,balanceo,ground:y-p.y,cam:c.position.y-world.ground(c.position.x,c.position.z)}
}

// Hornea el fondo del título: lo que ve la cámara desde su sitio, con la distancia a cada cosa.
// La imagen reparte los grados con más detalle cerca del horizonte (la misma fórmula de src/circunvalar/title.js).
window.hornea=async(o,{W=3072,H=2048,nx=6,ny=5,gw=240,gh=176}={})=>{
  const {bend,spread}=await import('../../src/circunvalar/title.js')
  const {r,scene,world,ext}=view
  view.resize('high');view.aspect=2.4
  const info=pose({...o,carro:false})
  const root=ext.root,place=info.camara,eye=new T.PerspectiveCamera(110,1.35,.1,4600)
  // Los ejes del fondo: el centro es la línea de la cámara al carro, a nivel.
  const ahead=Math.atan2(root.position.x-place.x,-(root.position.z-place.z))
  eye.layers.enable(1);eye.position.copy(place);eye.rotation.set(0,-ahead+.18,0,'YXZ');eye.updateMatrixWorld()
  // Sin carro no hay sombra bajo él ni luz de sus faros.
  const nadie=new T.Object3D();nadie.position.set(root.position.x,root.position.y-300,root.position.z)
  const state={steer:0,heave:0,time:0}
  // Los árboles cambian de detalle poco a poco: se espera a que terminen.
  for(let i=0;i<12;i++)world.update(o.s,.5,eye,view.detail,nadie,state,3,false)
  world.reflect(r,eye,o.s,'high',root,0,true)
  const side=1024,tile=new T.WebGLRenderTarget(side,side,{type:T.HalfFloatType,samples:4,depthTexture:new T.DepthTexture(side,side,T.UnsignedIntType),generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
  const out=new T.WebGLRenderTarget(W,H),far=new T.WebGLRenderTarget(gw,gh,{type:T.FloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter})
  const eyeAt=new T.Matrix4(),flat=new T.OrthographicCamera(-1,1,1,-1,0,1)
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{
    picture:{value:tile.texture},depths:{value:tile.depthTexture},toTile:{value:eyeAt},zone:{value:new T.Vector4()},distance:{value:0},near:{value:.1},range:{value:4600},cell:{value:new T.Vector2(.5/gw,.5/gh)}},
    vertexShader:'varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`varying vec2 at;uniform sampler2D picture,depths;uniform mat4 toTile;uniform vec4 zone;uniform float distance,near,range;uniform vec2 cell;
      ${spread}
      void main(){
        // La malla tiene un vértice en cada borde de la imagen.
        vec2 q=distance>0.?(at-cell)/(1.-2.*cell):at;
        if(q.x<zone.x-1e-5||q.x>zone.z+1e-5||q.y<zone.y-1e-5||q.y>zone.w+1e-5)discard;
        vec4 p=toTile*vec4(heading(q),1.);vec2 u=p.xy/p.w*.5+.5;
        if(distance>0.){
          float z=texture2D(depths,u).x*2.-1.;
          float deep=2.*near*range/(range+near-z*(range-near));
          gl_FragColor=vec4(deep/p.w,0.,0.,1.);return;
        }
        vec3 c=max(texture2D(picture,u).rgb,0.);
        gl_FragColor=vec4(pow(c/(c+.7),vec3(1./2.2)),1.);
      }`}))
  const stage=new T.Scene();stage.add(quad);quad.frustumCulled=false
  const old=r.toneMapping;r.toneMapping=T.NoToneMapping
  for(const t of [out,far]){r.setRenderTarget(t);r.clear()}
  const cam=new T.PerspectiveCamera(1,1,.1,4600);cam.layers.enable(1);cam.position.copy(place)
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
    const zone=[i/nx,j/ny,(i+1)/nx,(j+1)/ny],mid=bend((zone[0]+zone[2])/2,(zone[1]+zone[3])/2)
    cam.rotation.set(mid[1],-(ahead+mid[0]),0,'YXZ')
    // Un cuadro que alcance a cubrir las esquinas de la pieza.
    let half=0;const inv=new T.Quaternion().setFromEuler(cam.rotation).invert()
    for(const [u,v] of [[0,1],[0,3],[2,1],[2,3],[0,-1],[2,-1],[-1,1],[-1,3]]){
      const [az,el]=bend(u<0?(zone[0]+zone[2])/2:zone[u],v<0?(zone[1]+zone[3])/2:zone[v])
      const d=new T.Vector3(Math.sin(ahead+az)*Math.cos(el),Math.sin(el),-Math.cos(ahead+az)*Math.cos(el)).applyQuaternion(inv)
      half=Math.max(half,Math.abs(d.x/d.z),Math.abs(d.y/d.z))
    }
    cam.fov=2*Math.atan(half*1.03)*180/Math.PI;cam.updateProjectionMatrix();cam.updateMatrixWorld()
    world.update(o.s,0,cam,view.detail,nadie,state,3,false)
    // El reflejo tomado arriba, con todo el fondo, sirve para cada pieza.
    if(world.shallows)world.shallows.uniforms.reflectionStrength.value=1
    r.shadowMap.autoUpdate=!i&&!j
    r.setRenderTarget(tile);r.clear();r.render(scene,cam)
    // De la dirección en los ejes del fondo a la pieza.
    const turn=new T.Matrix4().makeRotationY(-ahead)
    eyeAt.copy(cam.projectionMatrix).multiply(new T.Matrix4().extractRotation(cam.matrixWorld).invert()).multiply(turn)
    quad.material.uniforms.zone.value.set(...zone)
    r.autoClear=false
    for(const [t,d] of [[out,0],[far,1]]){quad.material.uniforms.distance.value=d;r.setRenderTarget(t);r.render(stage,flat)}
  }
  const pixels=new Uint8Array(W*H*4),depth=new Float32Array(gw*gh*4)
  r.readRenderTargetPixels(out,0,0,W,H,pixels);r.readRenderTargetPixels(far,0,0,gw,gh,depth)
  // Lo que el carro refleja: todo el alrededor, a poca resolución.
  const probe=view.probe.capture(r,scene,world,root.position,'high',true)
  const ring=new T.WebGLRenderTarget(1024,512)
  quad.material=new T.ShaderMaterial({depthTest:false,uniforms:{box:{value:probe},turn:{value:root.rotation.y}},vertexShader:'varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`varying vec2 at;uniform samplerCube box;uniform float turn;void main(){
      // El reparto equirectangular de three.js, en los ejes del carro.
      float az=(at.x-.5)*6.2831853,el=(at.y-.5)*3.1415927;vec3 d=vec3(cos(az)*cos(el),sin(el),sin(az)*cos(el));
      d=vec3(d.x*cos(turn)+d.z*sin(turn),d.y,d.z*cos(turn)-d.x*sin(turn));
      gl_FragColor=vec4(pow(textureCube(box,d).rgb,vec3(1./2.2)),1.);}`})
  r.setRenderTarget(ring);r.render(stage,flat)
  const around=new Uint8Array(1024*512*4);r.readRenderTargetPixels(ring,0,0,1024,512,around)
  r.setRenderTarget(null);r.toneMapping=old
  const picture=(data,w,h,q)=>{
    const c=document.createElement('canvas');c.width=w;c.height=h
    const d=c.getContext('2d'),image=d.createImageData(w,h)
    for(let y=0;y<h;y++)image.data.set(data.subarray((h-1-y)*w*4,(h-y)*w*4),y*w*4)
    for(let i=3;i<image.data.length;i+=4)image.data[i]=255
    d.putImageData(image,0,0);return c.toDataURL('image/webp',q)
  }
  // Los ejes del juego: el carro en el origen, mirando a -z.
  const h=-root.rotation.y,local=place.clone().sub(root.position).applyAxisAngle(new T.Vector3(0,1,0),h)
  const sun=view.sunVector.clone().normalize().applyAxisAngle(new T.Vector3(0,1,0),h)
  const list=Array.from({length:gw*gh},(_,i)=>Math.round(65535*Math.min(1,Math.log(Math.max(1,depth[4*i]))/Math.log(400))))
  return {fondo:picture(pixels,W,H,.9),alrededor:picture(around,1024,512,.85),list,
    datos:{ancho:gw,alto:gh,ojo:local.toArray(),mira:o.mira??.731,frente:ahead-h,sol:sun.toArray(),cabeceo:root.rotation.x,balanceo:root.rotation.z}}
}
