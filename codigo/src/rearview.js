import * as T from 'three'

// Every mirror looks at the same road, so the scenery behind the car is drawn
// once, as one wide picture, and each piece of glass looks up its own part of
// it. The car itself stands too close for that: its flank and its cabin are
// drawn for each mirror apart, from where that mirror hangs, with nothing
// behind them. They hardly change, so they are refreshed less often.
//
// The mirrors hang almost a metre apart. The wide picture keeps its depth, and
// each ray from the glass follows it to what it really meets.

// Pixels for a slope of one, about what the centre glass can show.
const density=548
// A door mirror bent by a crash looks far off to the side. Stop here.
const widest=1.5
const corners=[-1,-.5,0,.5,1].flatMap(x=>[-1,-.5,0,.5,1].map(y=>[x,y]))

/** Where the wide picture shows the road, or else the distance, that a ray from a mirror meets: slopes across and up. */
export function rearSlope(ray,aside,height,out=new T.Vector2()){
  const down=Math.max(0,-ray.y)/Math.max(.3,height)
  const back=Math.max(.05,ray.z+aside.z*down)
  return out.set((ray.x+aside.x*down)/back,(ray.y+aside.y*down)/back)
}
/** Part of a material that shows `map` with the car, over the scenery in `rear.scenery`. */
export const rearLookup=`
  uniform sampler2D scenery;
  uniform mat3 rearRay;
  uniform vec3 rearAside;
  uniform vec4 rearFrame;
  uniform vec2 rearClip;
  uniform highp sampler2D sceneryDepth;
  vec2 rearPlace(vec3 ray){
    return clamp((ray.xy/max(.05,ray.z)-rearFrame.xy)*rearFrame.zw,vec2(.001),vec2(.999));
  }
  // Nearness is one over the distance from the eye of the wide picture.
  vec2 rearMeet(vec3 ray,float nearness){
    return rearPlace(ray+rearAside*ray.z*nearness/(1.-rearAside.z*nearness));
  }
  float rearNear(vec2 place){
    return (rearClip.y-(rearClip.y-rearClip.x)*texture2D(sceneryDepth,place).r)/(rearClip.x*rearClip.y);
  }
  vec4 rearView(sampler2D car,vec2 at){
    vec3 ray=rearRay*vec3(at*2.-1.,1.);
    // From two and a half metres away to the horizon, in even steps of what
    // the distance between the two eyes moves, until something is in the way.
    float open=.4,shut=.4,clear=.4,over=0.;
    for(int i=0;i<24;i++){
      shut=.4*(1.-float(i+1)/24.);
      over=rearNear(rearMeet(ray,shut))-shut;
      // Something much nearer than the ray is a post that it passes behind.
      if(over>=0.&&over<.02)break;
      if(over<0.)clear=shut;
      open=shut;
    }
    for(int i=0;i<4;i++){
      float half_=.5*(open+shut);
      over=rearNear(rearMeet(ray,half_))-half_;
      if(over>=0.&&over<.02)shut=half_;else open=half_;
    }
    vec2 place=rearMeet(ray,shut);
    // The wide picture never saw what is behind that post. Show what is beside it.
    if(rearNear(place)-shut>.02)place=rearMeet(ray,clear);
    vec4 near=texture2D(car,at);
    vec3 far=texture2D(scenery,place).rgb;
    return vec4(near.rgb+far*(1.-clamp(near.a,0.,1.)),1.);
  }
`

// Each mirror has its own optical centre and field of view. Reflection in
// the horizontal axis happens in the UVs on the two pieces of glass.
class Reflection {
  constructor(width,height,halfFloat,scenery){
    this.defaultSize=[width,height]
    this.eye=new T.PerspectiveCamera(12,width/height,.055,380)
    this.target=new T.WebGLRenderTarget(width,height,halfFloat?
      {type:T.HalfFloatType}:{colorSpace:T.SRGBColorSpace})
    this.target.texture.name='Driving mirror'
    this.ray=new T.Quaternion()
    this.angles=new T.Euler(0,0,0,'YXZ')
    // The glass reads these, and the camera of the wide picture fits them.
    this.rear={scenery:{value:scenery.texture},sceneryDepth:{value:scenery.depthTexture},rearClip:{value:new T.Vector2(.3,380)},
      rearRay:{value:new T.Matrix3()},rearAside:{value:new T.Vector3()},rearFrame:{value:new T.Vector4(0,0,1,1)}}
  }
  size({pixels=this.defaultSize}){return pixels}
  look({down,out=0}){
    return this.ray.setFromEuler(this.angles.set(-down,Math.PI-out,0))
  }
  aim(frame,mirror,far){
    const c=this.eye,{point,fov,aspect}=mirror
    const [w,h]=this.size(mirror),ratio=aspect??w/h
    if(this.target.width!==w||this.target.height!==h)this.target.setSize(w,h)
    if(c.fov!==fov||c.far!==far||c.aspect!==ratio){
      c.aspect=ratio
      c.far=far
      c.fov=fov
      c.updateProjectionMatrix()
    }
    c.position.fromArray(point).applyMatrix4(frame.matrixWorld)
    frame.getWorldQuaternion(c.quaternion)
    c.quaternion.multiply(this.look(mirror))
  }
  // The rays of the glass as seen from the car, and how far its eye is from
  // the one of the wide picture.
  fit(mirror,middle){
    const [w,h]=this.size(mirror),ratio=mirror.aspect??w/h,up=Math.tan(mirror.fov*Math.PI/360)
    const turn=new T.Matrix4().makeRotationFromQuaternion(this.look(mirror)).elements,wide=up*ratio
    this.rear.rearRay.value.set(
      turn[0]*wide,turn[4]*up,-turn[8],
      turn[1]*wide,turn[5]*up,-turn[9],
      turn[2]*wide,turn[6]*up,-turn[10])
    this.rear.rearAside.value.fromArray(mirror.point).sub(middle)
  }
  // The part of the wide picture that it needs, for a road `height` below.
  reach(box,height){
    const ray=new T.Vector3(),at=new T.Vector2()
    for(const [x,y] of corners)box.expandByPoint(rearSlope(ray.set(x,y,1).applyMatrix3(this.rear.rearRay.value),this.rear.rearAside.value,height,at))
  }
  render(renderer,scene){
    renderer.setRenderTarget(this.target)
    renderer.clear()
    renderer.render(scene,this.eye)
  }
}

// The scenery behind the car, from half way between the mirrors.
class Scenery{
  constructor(halfFloat,samples){
    this.eye=new T.PerspectiveCamera(40,3,.3,380)
    this.target=new T.WebGLRenderTarget(560,192,halfFloat?
      {type:T.HalfFloatType,samples}:{colorSpace:T.SRGBColorSpace,samples})
    this.target.texture.name='Rear scenery'
    this.target.depthTexture=new T.DepthTexture(560,192)
    this.middle=new T.Vector3()
    this.box=new T.Box2()
    this.limit=new T.Box2(new T.Vector2(-widest,-1),new T.Vector2(widest,1))
    this.turn=new T.Quaternion(0,1,0,0)
  }
  aim(frame,root,mirrors,list,far){
    const c=this.eye,{middle,box}=this
    middle.fromArray(mirrors.centre.point).lerp(new T.Vector3().fromArray(mirrors.door.point),.5)
    // Steps of ten centimetres, so that the springs don't resize the picture.
    const road=frame.worldToLocal(root.getWorldPosition(new T.Vector3())).y
    box.makeEmpty()
    for(const [reflection,mirror] of list){
      reflection.fit(mirror,middle)
      reflection.reach(box,Math.round(10*(mirror.point[1]-road))/10)
    }
    box.expandByScalar(.02).intersect(this.limit)
    const wide=box.max.x-box.min.x,tall=box.max.y-box.min.y
    const w=16*Math.ceil(wide*density/16),h=16*Math.ceil(tall*density/16)
    if(this.target.width!==w||this.target.height!==h)this.target.setSize(w,h)
    for(const [{rear}] of list){
      rear.rearFrame.value.set(box.max.x,box.min.y,-1/wide,1/tall)
      rear.rearClip.value.set(c.near,far)
    }
    c.far=far
    const n=c.near
    c.projectionMatrix.makePerspective(-box.max.x*n,-box.min.x*n,box.max.y*n,box.min.y*n,n,far)
    c.projectionMatrixInverse.copy(c.projectionMatrix).invert()
    c.position.copy(middle).applyMatrix4(frame.matrixWorld)
    frame.getWorldQuaternion(c.quaternion)
    c.quaternion.multiply(this.turn)
  }
  render(renderer,scene){
    renderer.setRenderTarget(this.target)
    renderer.clear()
    renderer.render(scene,this.eye)
  }
}

// How often the scenery is drawn, and how often one of the two views of the
// car, in frames.
const pace={high:[2,4],medium:[3,6],low:[5,10],minimum:[8,16],visor:[24,48]}
// What a pass draws: the scenery, and the car in the centre and the door glass.
export const SCENERY=1,CENTRE=2,DOOR=4,EVERYTHING=7

export class DrivingMirrors{
  constructor(halfFloat,samples=0){
    this.scenery=new Scenery(halfFloat,samples)
    this.centre=new Reflection(456,120,halfFloat,this.scenery.target)
    this.door=new Reflection(224,128,halfFloat,this.scenery.target)
    this.hidden=[]
  }
  // Everything is exposed at once on a camera change, recovery or a replay
  // cut. After that no frame draws the scenery and the car together.
  pass(frame,quality,reset){
    if(reset||frame===0)return EVERYTHING
    const [all,own]=pace[quality]??pace.low
    if(frame%all===0)return SCENERY
    return frame%own===1?Math.floor(frame/own)%2?CENTRE:DOOR:0
  }
  // `settled` says that this frame has already placed everything in the scene.
  capture(r,scene,world,ext,pass,far,settled=false){
    const {root,mirrors}=ext
    if(!pass||!mirrors)return
    const {frame,centre,door}=mirrors,{hidden}=this
    const places=scene.matrixWorldAutoUpdate,visible=root.visible,shadows=r.shadowMap.autoUpdate,target=r.getRenderTarget()
    const sky=scene.background
    let behind=false
    try{
      r.shadowMap.autoUpdate=false
      frame.updateWorldMatrix(true,false)
      if(settled)scene.matrixWorldAutoUpdate=false
      if(pass&SCENERY){
        this.scenery.aim(frame,root,mirrors,[[this.centre,centre],[this.door,door]],far)
        root.visible=false
        behind=true
        world.rearView(true)
        this.scenery.render(r,scene)
        world.rearView(false)
        behind=false
      }
      if(pass&(CENTRE|DOOR)){
        // Render through the car itself. The glass, boot, rack, rear
        // quarter panel and damage follow their normal exterior transforms.
        root.visible=true
        // The mirrors look out from the seats, through any dark film.
        mirrors.seeThrough?.(true)
        for(const o of scene.children)if(o!==root&&o.visible&&!o.isLight){o.visible=false;hidden.push(o)}
        scene.background=null
        this.clear??={color:new T.Color(),alpha:0}
        r.getClearColor?.(this.clear.color)
        this.clear.alpha=r.getClearAlpha?.()??0
        r.setClearColor?.(0,0)
        for(const [bit,reflection,mirror] of [[CENTRE,this.centre,centre],[DOOR,this.door,door]])if(pass&bit){
          reflection.aim(frame,mirror,30)
          reflection.render(r,scene)
        }
      }
    }finally{
      if(behind)world.rearView(false)
      for(const o of hidden)o.visible=true
      hidden.length=0
      scene.background=sky
      scene.matrixWorldAutoUpdate=places
      if(this.clear){r.setClearColor?.(this.clear.color,this.clear.alpha);this.clear=null}
      root.visible=visible
      mirrors.seeThrough?.(false)
      r.shadowMap.autoUpdate=shadows
      r.setRenderTarget(target)
    }
  }
  // Without time for a view to the rear, the glass keeps the colour of the sky.
  blank(r,color){
    const old=r.getRenderTarget(),before=r.getClearColor(new T.Color()),alpha=r.getClearAlpha()
    r.setClearColor(color,1)
    for(const {target} of [this.scenery,this.centre,this.door]){r.setRenderTarget(target);r.clear()}
    r.setClearColor(before,alpha)
    r.setRenderTarget(old)
  }
  dispose(){
    this.scenery.target.dispose()
    this.centre.target.dispose()
    this.door.target.dispose()
  }
}
