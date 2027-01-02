import{C as R,bv as W,bh as E,H as P,l as V,bD as j,V as v,ds as T,d as w,au as N,a2 as q,u as B,dn as I,a1 as L}from"./index-DmpCOp7s.js";const A=548,D=1.5,Q=[-1,-.5,0,.5,1].flatMap(h=>[-1,-.5,0,.5,1].map(e=>[h,e]));function G(h,e,t,o=new w){const r=Math.max(0,-h.y)/Math.max(.3,t),s=Math.max(.05,h.z+e.z*r);return o.set((h.x+e.x*r)/s,(h.y+e.y*r)/s)}const X=`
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
`;class k{constructor(e,t,o,r){this.defaultSize=[e,t],this.eye=new W(12,e/t,.055,380),this.target=new E(e,t,o?{type:P}:{colorSpace:V}),this.target.texture.name="Driving mirror",this.ray=new N,this.angles=new q(0,0,0,"YXZ"),this.rear={scenery:{value:r.texture},sceneryDepth:{value:r.depthTexture},rearClip:{value:new w(.3,380)},rearRay:{value:new I},rearAside:{value:new v},rearFrame:{value:new B(0,0,1,1)}}}size({pixels:e=this.defaultSize}){return e}look({down:e,out:t=0}){return this.ray.setFromEuler(this.angles.set(-e,Math.PI-t,0))}aim(e,t,o){const r=this.eye,{point:s,fov:i,aspect:n}=t,[a,l]=this.size(t),c=n??a/l;(this.target.width!==a||this.target.height!==l)&&this.target.setSize(a,l),(r.fov!==i||r.far!==o||r.aspect!==c)&&(r.aspect=c,r.far=o,r.fov=i,r.updateProjectionMatrix()),r.position.fromArray(s).applyMatrix4(e.matrixWorld),e.getWorldQuaternion(r.quaternion),r.quaternion.multiply(this.look(t))}fit(e,t){const[o,r]=this.size(e),s=e.aspect??o/r,i=Math.tan(e.fov*Math.PI/360),n=new L().makeRotationFromQuaternion(this.look(e)).elements,a=i*s;this.rear.rearRay.value.set(n[0]*a,n[4]*i,-n[8],n[1]*a,n[5]*i,-n[9],n[2]*a,n[6]*i,-n[10]),this.rear.rearAside.value.fromArray(e.point).sub(t)}reach(e,t){const o=new v,r=new w;for(const[s,i]of Q)e.expandByPoint(G(o.set(s,i,1).applyMatrix3(this.rear.rearRay.value),this.rear.rearAside.value,t,r))}render(e,t){e.setRenderTarget(this.target),e.clear(),e.render(t,this.eye)}}class H{constructor(e,t){this.eye=new W(40,3,.3,380),this.target=new E(560,192,e?{type:P,samples:t}:{colorSpace:V,samples:t}),this.target.texture.name="Rear scenery",this.target.depthTexture=new j(560,192),this.middle=new v,this.box=new T,this.limit=new T(new w(-D,-1),new w(D,1)),this.turn=new N(0,1,0,0)}aim(e,t,o,r,s){const i=this.eye,{middle:n,box:a}=this;n.fromArray(o.centre.point).lerp(new v().fromArray(o.door.point),.5);const l=e.worldToLocal(t.getWorldPosition(new v)).y;a.makeEmpty();for(const[d,g]of r)d.fit(g,n),d.reach(a,Math.round(10*(g.point[1]-l))/10);a.expandByScalar(.02).intersect(this.limit);const c=a.max.x-a.min.x,y=a.max.y-a.min.y,m=16*Math.ceil(c*A/16),f=16*Math.ceil(y*A/16);(this.target.width!==m||this.target.height!==f)&&this.target.setSize(m,f);for(const[{rear:d}]of r)d.rearFrame.value.set(a.max.x,a.min.y,-1/c,1/y),d.rearClip.value.set(i.near,s);i.far=s;const p=i.near;i.projectionMatrix.makePerspective(-a.max.x*p,-a.min.x*p,a.max.y*p,a.min.y*p,p,s),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.position.copy(n).applyMatrix4(e.matrixWorld),e.getWorldQuaternion(i.quaternion),i.quaternion.multiply(this.turn)}render(e,t){e.setRenderTarget(this.target),e.clear(),e.render(t,this.eye)}}const z={high:[2,4],medium:[3,6],low:[5,10],minimum:[8,16],visor:[24,48]},S=1,b=2,M=4,Y=7;class Z{constructor(e,t=0){this.scenery=new H(e,t),this.centre=new k(456,120,e,this.scenery.target),this.door=new k(224,128,e,this.scenery.target),this.hidden=[]}pass(e,t,o){if(o||e===0)return Y;const[r,s]=z[t]??z.low;return e%r===0?S:e%s===1?Math.floor(e/s)%2?b:M:0}capture(e,t,o,r,s,i,n=!1){const{root:a,mirrors:l}=r;if(!s||!l)return;const{frame:c,centre:y,door:m}=l,{hidden:f}=this,p=t.matrixWorldAutoUpdate,d=a.visible,g=e.shadowMap.autoUpdate,F=e.getRenderTarget(),U=t.background;let x=!1;try{if(e.shadowMap.autoUpdate=!1,c.updateWorldMatrix(!0,!1),n&&(t.matrixWorldAutoUpdate=!1),s&S&&(this.scenery.aim(c,a,l,[[this.centre,y],[this.door,m]],i),a.visible=!1,x=!0,o.rearView(!0),this.scenery.render(e,t),o.rearView(!1),x=!1),s&(b|M)){a.visible=!0,l.seeThrough?.(!0);for(const u of t.children)u!==a&&u.visible&&!u.isLight&&(u.visible=!1,f.push(u));t.background=null,this.clear??={color:new R,alpha:0},e.getClearColor?.(this.clear.color),this.clear.alpha=e.getClearAlpha?.()??0,e.setClearColor?.(0,0);for(const[u,C,_]of[[b,this.centre,y],[M,this.door,m]])s&u&&(C.aim(c,_,30),C.render(e,t))}}finally{x&&o.rearView(!1);for(const u of f)u.visible=!0;f.length=0,t.background=U,t.matrixWorldAutoUpdate=p,this.clear&&(e.setClearColor?.(this.clear.color,this.clear.alpha),this.clear=null),a.visible=d,l.seeThrough?.(!1),e.shadowMap.autoUpdate=g,e.setRenderTarget(F)}}blank(e,t){const o=e.getRenderTarget(),r=e.getClearColor(new R),s=e.getClearAlpha();e.setClearColor(t,1);for(const{target:i}of[this.scenery,this.centre,this.door])e.setRenderTarget(i),e.clear();e.setClearColor(r,s),e.setRenderTarget(o)}dispose(){this.scenery.target.dispose(),this.centre.target.dispose(),this.door.target.dispose()}}export{Z as D,X as r};
