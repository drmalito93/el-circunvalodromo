import * as T from 'three'
import {LensBloom} from '../lenses.js'
import {Drizzle} from '../rain.js'
import {weatherProfiles} from '../climate.js'
import {assetURL,assetBytes} from '../assetBytes.js'
import {pocket,spare} from '../phone.js'

// The cover of El Circunvalódromo: the avenue at sunset in the rain, where
// it comes down to Calle 26 with Torre Colpatria and Atrio over the city.
// The place is the one in the game, photographed from this very camera by
// tools/circunvalar/titulo.js together with the distance of every point. The
// menu needs neither the stage nor its textures.

// Degrees covered by the picture around the line from the camera to the car.
// Both axes have finer pixels near the middle.
const span={middle:-11,wide:51,high:47,x:.75,y:.6}
const rad=Math.PI/180
const curve=(t,k)=>k*t+(1-k)*t*t*t
/** Heading and height, in radians, at a place of the picture from 0 to 1. */
export const bend=(u,v)=>[(span.middle+span.wide*curve(2*u-1,span.x))*rad,span.high*curve(2*v-1,span.y)*rad]
const number=v=>'('+v.toFixed(6)+')'
export const spread=`
  vec3 heading(vec2 q){
    vec2 t=q*2.-1.,k=vec2(${span.x},${span.y});
    vec2 a=k*t+(1.-k)*t*t*t;
    float az=${number(span.middle*rad)}+${number(span.wide*rad)}*a.x,el=${number(span.high*rad)}*a.y;
    return vec3(sin(az)*cos(el),sin(el),-cos(az)*cos(el));
  }
  // The way back: solves the cubic for the place that shows a heading.
  vec2 placeOf(vec3 d){
    vec2 a=vec2((atan(d.x,-d.z)-${number(span.middle*rad)})/${number(span.wide*rad)},asin(clamp(d.y,-1.,1.))/${number(span.high*rad)});
    vec2 k=vec2(${span.x},${span.y}),p=k/(1.-k),m=2.*sqrt(p/3.);
    return m*sinh(asinh(3.*a/(1.-k)/(p*m))/3.)*.5+.5;
  }`

const dusk={...weatherProfiles.avenueDusk,wetness:1,shaft:0,rain:1,wind:2.4}

/** The surface of everything in the picture, from the distances stored with it. */
export function relief({ancho,alto,ojo,frente},distances){
  const g=new T.BufferGeometry(),spots=new Float32Array(3*ancho*alto),index=[]
  for(let j=0;j<alto;j++)for(let i=0;i<ancho;i++){
    const n=j*ancho+i,[az,el]=bend(i/(ancho-1),j/(alto-1)),d=Math.exp(distances[n]/65535*Math.log(400)),flat=d*Math.cos(el)
    spots[3*n]=ojo[0]+Math.sin(frente+az)*flat
    spots[3*n+1]=ojo[1]+Math.sin(el)*d
    spots[3*n+2]=ojo[2]-Math.cos(frente+az)*flat
    if(i&&j)index.push(n-ancho-1,n-ancho,n,n-ancho-1,n,n-1)
  }
  g.setAttribute('position',new T.BufferAttribute(spots,3))
  g.setIndex(new T.BufferAttribute(new Uint32Array(index),1))
  return g
}
export function unpackCover(buffer){
  const size=new DataView(buffer).getUint32(0,true)
  return {place:JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,4,size))),distances:new Uint16Array(buffer.slice(4+size))}
}

function surface(picture,place){
  return new T.ShaderMaterial({name:'Cover',fog:false,side:T.DoubleSide,
    uniforms:{picture:{value:picture},eye:{value:new T.Vector3(...place.ojo)},ahead:{value:place.frente},
      toCar:{value:new T.Matrix4()},axles:{value:new T.Vector2()},reach:{value:2},lamp:{value:new T.Vector3()},
      mirror:{value:null},toMirror:{value:new T.Matrix4()},time:{value:0}},
    vertexShader:`
      varying vec3 at;
      void main(){at=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`
      varying vec3 at;
      uniform sampler2D picture,mirror;uniform vec3 eye,lamp;uniform float ahead,time,reach;uniform vec2 axles;
      uniform mat4 toCar,toMirror;
      ${spread}
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      void main(){
        vec3 d=at-eye;
        float away=length(d);d/=away;
        d=vec3(d.x*cos(ahead)+d.z*sin(ahead),d.y,d.z*cos(ahead)-d.x*sin(ahead));
        vec3 e=min(pow(texture2D(picture,placeOf(d)).rgb,vec3(2.2)),.985);
        vec3 c=.7*e/(1.-e);
        // The lights of the city shimmer a little.
        float shine=max(c.r,max(c.g,c.b));
        vec3 wide=pow(textureLod(picture,placeOf(d),4.).rgb,vec3(2.2));
        c*=1.+.3*smoothstep(.06,.2,max(e.r,e.g)-max(wide.r,wide.g))*smoothstep(90.,160.,away)*sin(time*1.6+6.2832*hash(floor(d.xy*170.)));
        // The shower veils the city and the sky behind it.
        c=mix(c,vec3(.2,.185,.23),.2*smoothstep(50.,400.,away));
        // On the road: contact shadow, headlights and the car upside down in the wet.
        vec3 p=(toCar*vec4(at,1.)).xyz;
        float road=(1.-smoothstep(.05,.16,abs(p.y)))*(1.-smoothstep(25.,40.,away));
        if(road>0.){
          vec2 side=abs(p.xz),tyre=side-axles;
          vec2 spot=max(abs(tyre)-vec2(.061,.079),0.)*vec2(23.,10.);
          vec2 skirt=max(side-vec2(.6,reach-.42),0.)*vec2(2.3,1.9);
          float dark=(1.-.86*exp(-dot(skirt,skirt)))*(1.-.7*exp(-dot(tyre,tyre)*13.))*(1.-.97*exp(-dot(spot,spot)));
          c*=mix(1.,dark,road);
          float front=lamp.z-p.z;
          vec2 lateral=(vec2(p.x-lamp.x,p.x+lamp.x))/(.55+.34*max(front,0.));
          float pool=(exp(-lateral.x*lateral.x*2.2)+exp(-lateral.y*lateral.y*2.2))*smoothstep(.1,2.6,front)/(1.+.045*front*front);
          c+=road*pool*vec3(1.,.8,.52)*(.055+.8*dot(c,vec3(.33)));
          vec4 m=toMirror*vec4(at,1.);
          vec2 u=m.xy/m.w;
          // Drops open rings in the water.
          float rings=0.;
          for(int i=0;i<3;i++){
            vec2 q=p.xz*(4.+.9*float(i))+float(i)*7.3,cell=floor(q);
            float life=time*(1.9+.2*float(i))+hash(cell+float(i)),t=fract(life);
            vec2 middle=.3+.4*vec2(hash(cell+floor(life)),hash(cell+floor(life)+19.));
            float edge=(length(fract(q)-middle)-.28*t)/.035;
            rings+=exp(-edge*edge)*(1.-t)*(1.-t);
          }
          rings*=1.-smoothstep(6.,13.,away);
          u.y+=rings*.012;
          c+=road*rings*(.05+.35*c);
          // Rough asphalt smears what it reflects, the more the taller it stands.
          float grain=hash(floor(at.xz*90.))-.5;
          vec4 car=vec4(0.);
          for(int i=0;i<5;i++)car+=textureLod(mirror,u+vec2(grain*.004,(float(i)-2.+grain)*.006),1.6)*.2;
          // The car stands before whatever the road mirrored there.
          c=mix(c,.62*c.ggg+.3*car.rgb/max(car.a,.001),car.a*road);
        }
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})
}

const picture=async(url,space)=>{
  const t=await new T.TextureLoader().loadAsync(assetURL(url))
  t.colorSpace=space
  return t
}

export class AvenueCover{
  constructor(){
    this.camera=new T.PerspectiveCamera(30,1,.075,900)
    this.eye=new T.PerspectiveCamera()
    this.offset=this.target=0
    this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
    this.clock=this.gap=0
    window.addEventListener('pointermove',e=>{
      if(!this.reduced&&!pocket)this.target=(e.clientX/innerWidth-.5)*.09
    })
  }
  async prepare(){
    const [view,around,data]=await Promise.all([picture('/circunvalar/titulo.webp',T.NoColorSpace),
      picture('/circunvalar/titulo-alrededor.webp',T.SRGBColorSpace),assetBytes('/circunvalar/titulo.bin','Title scene could not be loaded')])
    const {place,distances}=unpackCover(data),scene=this.scene=new T.Scene()
    this.place=place
    around.mapping=T.EquirectangularReflectionMapping
    scene.environment=around
    scene.environmentIntensity=1.15
    scene.fog=new T.FogExp2(dusk.fog,1e-6)
    this.picture=view
    view.anisotropy=4
    this.ground=new T.Mesh(relief(place,distances),surface(view,place))
    this.ground.frustumCulled=false
    this.rain=new Drizzle(scene,dusk,true)
    // Bright enough to be seen against a sunset.
    this.rain.uniforms.lightGain.value=4
    this.rain.uniforms.shutter.value=.026
    // The sun has just gone behind the towers. A street lamp keeps the near side of the car legible.
    const sun=this.sun=new T.DirectionalLight(dusk.sunColor,1.5),lamp=new T.DirectionalLight(0xffd9ae,1.05)
    sun.position.set(...place.sol).multiplyScalar(50)
    lamp.position.set(-9,8,-5)
    scene.add(this.ground,sun,sun.target,lamp,new T.HemisphereLight(0xa9aed0,0x5a4a44,.8))
    this.base=Math.hypot(place.ojo[0],place.ojo[2])
    this.angle=Math.atan2(-place.ojo[0],-place.ojo[2])
  }
  // Three.js shrinks pictures for phones. The city needs more than that.
  upload(r){
    const {capabilities}=r,limit=capabilities.maxTextureSize
    if(!spare)capabilities.maxTextureSize=Math.max(limit,2048)
    r.initTexture(this.picture)
    capabilities.maxTextureSize=limit
  }
  async show(r,exterior,car,environment,optics,quality){
    // A failed download may be tried again.
    this.ready??=this.prepare().catch(e=>{this.ready=null;throw e})
    this.exterior=exterior;this.optics=optics;this.quality=quality
    await this.ready
    if(this.exterior!==exterior)return
    this.upload(r)
    if(car!==this.car){
      this.halos?.dispose()
      this.halos=new LensBloom(this.scene,car)
      this.car=car
    }
    const model=this.model=exterior.root,{track,wheelbase,halfLength=2}=car.dynamics,u=this.ground.material.uniforms
    this.scene.add(model)
    model.visible=true
    model.rotation.set(this.place.cabeceo,0,this.place.balanceo,'YXZ')
    // The nose of a bus or a truck stands where that of a car would.
    model.position.set(0,.004,Math.max(0,halfLength-2.2)).applyEuler(model.rotation)
    model.updateMatrixWorld(true)
    u.toCar.value.copy(model.matrixWorld).invert()
    u.axles.value.set(track/2,wheelbase/2)
    u.reach.value=halfLength
    u.lamp.value.fromArray(car.headlights?.[0]??[.53,.61,-2]);u.lamp.value.x=Math.abs(u.lamp.value.x)
    this.rain.uniforms.head.value.copy(u.lamp.value)
    this.offset=this.target=0
    this.dirty=true
  }
  // The car alone, seen from under the road.
  mirror(r){
    const {eye,camera:cam,model}=this,n=new T.Vector3(0,1,0).applyQuaternion(model.quaternion)
    const point=new T.Vector3().setFromMatrixPosition(model.matrixWorld)
    if(!this.under){
      const hdr=r.extensions.has('EXT_color_buffer_float')
      this.under=new T.WebGLRenderTarget(pocket?512:1024,pocket?256:576,{type:hdr?T.HalfFloatType:T.UnsignedByteType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
    }
    // A reflection turns the winding around, so the camera looks along the
    // mirrored line and the picture is read with its sides swapped.
    const away=2*(cam.position.dot(n)-point.dot(n)),aim=new T.Vector3(0,0,-1).transformDirection(cam.matrixWorld).reflect(n)
    eye.position.copy(cam.position).addScaledVector(n,-away)
    eye.up.set(0,1,0).transformDirection(cam.matrixWorld).reflect(n)
    eye.lookAt(aim.add(eye.position))
    eye.updateMatrixWorld()
    eye.projectionMatrix.copy(cam.projectionMatrix)
    eye.projectionMatrix.elements[8]*=-1
    eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert()
    const u=this.ground.material.uniforms,old=r.getRenderTarget(),clear=r.getClearAlpha(),glow=this.halos.group.visible
    u.toMirror.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(eye.projectionMatrix).multiply(eye.matrixWorldInverse)
    u.mirror.value=null
    this.ground.visible=this.halos.group.visible=this.rain.mesh.visible=false
    r.setRenderTarget(this.under);r.setClearAlpha(0);r.clear();r.render(this.scene,eye)
    r.setRenderTarget(old);r.setClearAlpha(clear)
    this.ground.visible=this.rain.mesh.visible=true;this.halos.group.visible=glow
    u.mirror.value=this.under.texture
  }
  draw(renderer,aspect,dt){
    this.gap+=dt
    if(!this.dirty&&!this.photo&&(this.reduced||this.gap<.029))return
    this.photo=false
    const elapsed=Math.min(this.gap,.083)
    this.gap=0
    this.clock+=elapsed
    this.offset+=(this.target-this.offset)*(1-Math.exp(-4.2*elapsed))
    const cam=this.camera,a=this.angle+this.offset,dist=this.base,vertical=aspect<=1.05
    const frameWidth=Math.max(vertical?Math.max(4.88,5.32*aspect):aspect<1.38?7.12:6.68,3.59*aspect)
    // A bus needs more room. Upright there is hardly any sky left to show.
    const wide=this.car.dynamics.halfLength>2.7?1.2:1
    const shift=vertical?.036:aspect<1.38?.195:.178
    const down=vertical?Math.max(-.012,.12-.164*aspect):-.026
    cam.position.set(-Math.sin(a)*dist,this.place.ojo[1],-Math.cos(a)*dist)
    cam.lookAt(0,this.place.mira,0)
    cam.fov=T.MathUtils.radToDeg(2*Math.atan(Math.min(frameWidth*wide/(2*dist*aspect),.95)))
    cam.setViewOffset(aspect,1,-aspect*shift,-down,aspect,1)
    cam.updateMatrixWorld()
    const pose={steer:.145,heave:0,time:this.clock*.33}
    this.ground.material.uniforms.time.value=this.clock
    this.exterior.setFinish?.(null,1,.5,true)
    this.exterior.update(pose)
    this.halos.update(this.model,cam,1,pose,3,true)
    this.rain.update(cam,elapsed,this.quality,renderer,this.model,null,true)
    // On a phone the camera stays put, and so does the reflection of the car.
    if(!pocket||this.dirty)this.mirror(renderer)
    if(this.optics&&this.quality!=='low'){
      this.optics.draw(renderer,this.scene,cam,this.sun,dusk,{mode:3,focus:dist-.4,aperture:.35,reset:this.dirty})
    }else{
      renderer.clear()
      renderer.render(this.scene,cam)
    }
    this.dirty=false
  }
  // The stage needs the memory of a phone for itself.
  rest(){
    this.picture?.dispose()
    this.under?.dispose()
    this.under=null
  }
}
