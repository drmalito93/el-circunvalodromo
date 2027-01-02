import{Q as G,V as S,v as T,s as O,d as H,b as U,w as X,M as Y,x as Z,z as g,bg as R,r as z,P as $,dI as _,ad as E,i as J,aV as K,m as N,g as ee,n as te,t as se,aT as j,C as W,aO as ie}from"./index-Cc9RCEaY.js";function B(m,c=0){const e=Math.abs(m.vx||0),a=Math.abs(m.speed),s=.45*e+.55*a,r=g((m.normal-.09)*1.45,0,1.08),o=g(Math.abs(m.vy||0)/6+Math.abs(e-a)/13,0,1),l=m.wash??0,n=g(.65*m.water+.52*c+.48*l,0,1),i=g((m.wet-.13)*(.94-.28*m.loose),0,1),f=Math.min(1.52,i*.78+n*(.69+.38*o)+.34*l),p=m.loose*(.12+.55*o+.14*m.shoulder),t=r*g((s-1.6)/14,0,1)*g(s,2,34),h=t*(121+107*n+41*l)*f,u=t*37*p;return{drops:h,solids:u,pool:n,speed:s,touch:r,sliding:o,flux:f,wash:l}}const ae=`
  uniform float seconds,shutter;
  uniform vec2 pixels;
  uniform vec3 drift,source;
  attribute vec4 origin;
  attribute vec4 impulse;
  attribute vec4 finish;
  varying vec2 plane;
  varying vec4 tint;
  varying float depth;
  vec3 flight(float age,float drag){
    float a=(1.-exp(-drag*age))/drag;
    return origin.xyz+impulse.xyz*a+vec3(0.,-9.81*(age-a)/drag,0.);
  }
  void main(){
    float age=seconds-origin.w;
    float life=impulse.w;
    if(age<0.||age>=life){
      gl_Position=vec4(0.,0.,2.,1.);return;
    }
    bool stone=finish.x<0.;
    float drag=stone?.64:1.75+2.2*finish.y;
    float width=abs(finish.x);
    vec3 now=flight(age,drag);
    vec4 p=modelViewMatrix*vec4(now,1.);
    depth=-p.z;
    if(depth<.42||depth>43.){
      gl_Position=vec4(0.,0.,2.,1.);return;
    }
    float elapsed=min(age,shutter*(stone?.56:.69+.75*finish.w));
    vec3 early=flight(age-elapsed,drag)+drift*elapsed;
    vec4 a=projectionMatrix*modelViewMatrix*vec4(early,1.);
    vec4 b=projectionMatrix*p;
    vec2 delta=(a.xy/max(.35,a.w)-b.xy/b.w)*.5*pixels;
    float len=length(delta);
    vec2 along=len>.01?delta/len:vec2(1.,0.);
    vec2 across=vec2(-along.y,along.x);
    float projected=width*pixels.y*.5*projectionMatrix[1].y/depth;
    float thick=clamp(projected,.89,5.);
    float reach=min(len,74.)+thick;
    vec2 offset=along*(position.x*reach+min(len,74.))+across*position.y*thick;
    b.xy+=offset*b.w/pixels;
    gl_Position=b;
    plane=position.xy;
    float intensity=finish.z*(1.-smoothstep(.31,1.,age/life));
    intensity*=smoothstep(.63,2.1,depth)*(1.-smoothstep(27.,43.,depth));
    intensity*=clamp(projected*1.04,.21,1.);
    if(stone){
      tint=vec4(mix(vec3(.038,.027,.02),vec3(.17,.115,.073),finish.y),intensity);
    }else{
      vec3 eye=normalize(cameraPosition-now);
      float back=max(0.,dot(-eye,source));
      float sheen=pow(back,12.);
      vec3 light=mix(vec3(.41,.54,.67),vec3(1.23,1.21,1.16),finish.y);
      light+=vec3(1.1,.81,.41)*sheen;
      tint=vec4(light,intensity*(.77+.47*sheen));
    }
  }
`,oe=`
  uniform sampler2D resolved;
  uniform vec2 pixels;
  uniform bool manualDepth;
  varying vec2 plane;
  varying vec4 tint;
  varying float depth;
  void main(){
    if(manualDepth&&texture2D(resolved,gl_FragCoord.xy/pixels).a+.02<depth)discard;
    float taper=1.-dot(plane,plane)*.68-.28*plane.y*plane.y;
    gl_FragColor=vec4(tint.rgb,tint.a*clamp(taper,0.,1.));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,k=12288,M=S;class ne{constructor(c,e){this.scene=c,this.spec=e,this.layer=new G,this.previous=new M,this.eye=new M,this.point=new M,this.vector=new M;const a=new T;a.setAttribute("position",new O([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),a.setIndex([0,1,2,2,1,3]);const s=o=>{const l=new R(new Float32Array(k*4),4).setUsage(z);return a.setAttribute(o,l),l};this.origin=s("origin"),this.impulse=s("impulse"),this.finish=s("finish"),this.uniforms={pixels:{value:new H},seconds:{value:0},shutter:{value:.0128},drift:{value:new M},resolved:{value:null},manualDepth:{value:!1},source:{value:new M(0,1,0)}};const r=new U({vertexShader:ae,fragmentShader:oe,uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:X,forceSinglePass:!0});this.mesh=new Y(a,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.quota=new Float64Array(4),this.clear()}clear(){this.clock=this.written=0,this.random=Z(504711),this.mesh.geometry.instanceCount=0,this.quota.fill(0),this.fresh=!0,this.dormant=1,this.mesh.visible=!1}emit(c,e,a,s,r,o){const l=e.tyres[a],n=this.random,i=n()*(s.drops+s.solids)<s.solids,f=this.written++%k,p=Math.sign(l.speed||l.vx||1),t=l.sin||0,h=l.cos??1,u=l.side,d=n()<.68?u:-u,v=d*(.031+.064*n()),x=p*(.081+.136*n()),w=(l.front?-.5:.5)*this.spec.wheelbase,y=s.pool>.19&&n()<s.pool*.52,F=.038+.024*n()+(y?.02:.38*Math.abs(x)),b=this.point.set(l.arm+v*h-x*t,e.wheelDrop[a]+F,w+v*t+x*h);b.applyQuaternion(c.quaternion).addScaledVector(c.position,r).addScaledVector(this.previous,1-r);const P=s.speed,A=d*(.12+n()**1.9*(y?.35:.153)*P+s.pool*n()*2.2+s.wash*2.7*n()),q=(i?.53:.68)*P*(.54+.98*n())*p,C=(.37+Math.min(P,31)*(.012+.134*n()**1.67))*(y?1.67:1)*(i?.74:1),D=this.vector.set(e.v*.56+A*h-t*q,C,-e.u+A*t+h*q);D.applyQuaternion(c.quaternion);const Q=g(.19*C+.037,.081,.485)*(.77+.27*n()),I=i?-(.006+.012*n()):.0016+.0047*n()**2,L=i?.51+.33*n():(.21+.4*n())*(.76+.34*s.pool+.09*s.wash);this.origin.setXYZW(f,b.x,b.y,b.z,this.clock-o*(1-r)),this.impulse.setXYZW(f,D.x,D.y,D.z,Q),this.finish.setXYZW(f,I,n(),L,n())}update(c,e,a,s,r,o,l,n,i){const f=this.uniforms;this.mesh.parent!==(n?this.layer:this.scene)&&((n?this.layer:this.scene).add(this.mesh),this.mesh.material.depthTest=!n,f.manualDepth.value=n,n||(f.resolved.value=null)),(this.fresh||this.previous.distanceToSquared(c.position)>64)&&(this.clear(),this.previous.copy(c.position),this.eye.copy(s.position),this.fresh=!1),this.clock+=a;const p=this.written,t=i==="low"?.19:i==="medium"?.53:1;if(a>0&&!e.excursion){f.drift.value.subVectors(s.position,this.eye).multiplyScalar(1/a).clampLength(0,55);for(let h=0;h<4;h++){const u=B(e.tyres[h],e.film?.water[h]),d=(u.drops+u.solids)*a*t;if(!d)continue;const v=this.quota[h],x=v+d,w=Math.floor(x);this.quota[h]=x-w;for(let y=1;y<=w;y++)this.emit(c,e,h,u,(y-v)/d,a)}}if(this.written>p){const h=p%k,u=this.written-p;this.dormant=0;for(const d of[this.origin,this.impulse,this.finish])d.clearUpdateRanges(),d.addUpdateRange(h*4,4*Math.min(u,k-h)),h+u>k&&d.addUpdateRange(0,4*Math.min(k,h+u-k)),d.needsUpdate=!0}else this.dormant+=a;this.mesh.visible=this.dormant<.51,this.mesh.geometry.instanceCount=Math.min(this.written,k),this.eye.copy(s.position),this.previous.copy(c.position),f.seconds.value=this.clock,f.pixels.value.set(r,o),f.source.value.copy(l).normalize()}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const re=`
  attribute vec4 launch,surface,jet;
  varying vec2 grain;
  varying float depth,power,glow,edge;
  uniform vec3 source;
  float hash(float a){return fract(sin(a)*4147.137);}
  void main(){
    float age=launch.w;
    float t=clamp(age/${_},0.,1.);
    float seed=hash(dot(launch.xz,vec2(.187,.329)));
    float s=surface.x;
    float c=surface.y;
    float height=uv.y;
    float crest=height*height;
    float side=sign(jet.x);
    float sweep=abs(jet.x);
    float drift=(1.-exp(-3.85*age))*.25974;
    float ripple=sin(dot(launch.xz,vec2(4.1,-3.1))+3.9*height+seed*3.)*.075;
    float fan=side*drift*sweep*(.62+.358*height+ripple);
    float width=jet.z*1.31+.078+age*(1.71+height*.72);
    float along=jet.y*drift*(.29-.14*height+.066*seed)+(uv.x-.5)*width;
    vec3 point=launch.xyz+vec3(c*fan+s*along,surface.z*fan+surface.w*along,s*fan-c*along);
    float rise=sweep*(.45+.13*seed+ripple*.95);
    point.y+=-.023+height*max(.018,rise*drift-1.82*age*age);
    vec4 p=viewMatrix*vec4(point,1.);
    gl_Position=projectionMatrix*p;
    depth=-p.z;
    grain=vec2(uv.x*.31+seed*1.6,height*.6+seed-.68*age);
    edge=uv.x;
    float light=dot(source,normalize(vec3(c*side,.61,s*side)));
    float glint=max(0.,dot(normalize(point-cameraPosition),source));
    glow=.46+height*.48+.21*light+.44*pow(glint,8.);
    power=jet.w*(1.-smoothstep(.056,.985,t))*(1.-smoothstep(.05,1.,crest))
      *smoothstep(.0,.018,age)*smoothstep(.35,2.1,depth)*(1.-smoothstep(27.,46.,depth));
  }
`,le=`
  varying vec2 grain;
  varying float depth,power,glow,edge;
  uniform bool manualDepth;
  uniform vec2 pixels;
  uniform sampler2D resolved,mask;
  void main(){
    if(power<=.001)discard;
    float n=texture2D(mask,grain).r;
    float fine=texture2D(mask,grain*3.82).r;
    float a=power*smoothstep(.22,.74,n*.54+.46*fine);
    a*=smoothstep(0.,.28,min(edge,1.-edge));
    if(manualDepth)a*=smoothstep(-.003,.045,texture2D(resolved,gl_FragCoord.xy/pixels).a-depth);
    gl_FragColor=vec4(vec3(.76,.87,.96)*glow*(.71+.56*fine),.78*a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,V=4*Math.ceil(120*_);class he{constructor(c){const e=new T,a=new $(1,1,1,5);e.setIndex(a.index),e.setAttribute("position",a.attributes.position),e.setAttribute("uv",a.attributes.uv);for(const r of["launch","surface","jet"])this[r]=new R(new Float32Array(V*4),4).setUsage(z),e.setAttribute(r,this[r]);const s=new U({vertexShader:re,fragmentShader:le,uniforms:c,transparent:!0,depthWrite:!1,forceSinglePass:!0,side:X});this.mesh=new Y(e,s),this.mesh.name="Standing water thrown by tyres",this.mesh.frustumCulled=this.mesh.visible=!1}update(c,e,a,s){const r=this.mesh,o=e?.film?.surges;if(!a||!o?.length){r.visible=!1;return}let l=0;for(let n=o.length-1;n>=0&&l<V;n--){const i=o[n],f=e.elapsed-i.at;if(f>=_)break;f<0||i.pressure<.016||(this.launch.setXYZW(l,i.x,i.y,i.z,f),this.surface.setXYZW(l,Math.sin(i.angle),Math.cos(i.angle),i.cross,i.pitch),this.jet.setXYZW(l,i.side*i.out,i.run,i.span,i.pressure),l++)}r.geometry.instanceCount=l,r.visible=!!l,l&&(r.parent!==c&&c.add(r),r.material.depthTest=!s,this.launch.needsUpdate=this.surface.needsUpdate=this.jet.needsUpdate=!0)}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}function ce(){const c=new Uint8Array(16384);for(let a=0;a<128;a++)for(let s=0;s<128;s++){let r=0,o=.47;for(let l=4;l<=128;l*=2)r+=o*E(s*l/128,a*l/128,l-1),o*=.54;c[s+a*128]=Math.round(255*g(r,0,1))}const e=new J(c,128,128,K);return e.wrapS=e.wrapT=N,e.magFilter=ee,e.minFilter=te,e.generateMipmaps=!0,e.needsUpdate=!0,e}class ue{constructor(c,e,a){const s=this.count=e.loess?1024:512;this.flecks=new ne(c,a),this.quota=new Float64Array(4),this.climate=e,this.spec=a,this.items=Array.from({length:s},()=>({p:new S,v:new S,up:new S,age:2}));const r=new se;this.pos=new j(new Float32Array(s*3),3).setUsage(z),this.variation=new j(new Float32Array(s*4),4).setUsage(z),this.plane=new j(new Float32Array(s*4),4).setUsage(z),r.setAttribute("position",this.pos),r.setAttribute("motion",this.variation),r.setAttribute("floorPlane",this.plane),this.map=ce(),this.uniforms={mask:{value:this.map},resolution:{value:600},air:{value:0},...this.flecks.uniforms,dust:{value:new W(e.loess?15652522:11967351)},water:{value:new W(10003366)}},this.wave=new he(this.uniforms);const o=new U({transparent:!0,depthWrite:!1,uniforms:this.uniforms,vertexShader:`
        attribute vec4 motion;
        attribute vec4 floorPlane;
        varying vec4 altitude;
        varying float viewDepth;
        varying vec4 roll;
        uniform float resolution;
        void main(){
          float t=motion.x;
          if(t>=1.||motion.w<=0.){
            gl_Position=vec4(0.,0.,2.,1.);gl_PointSize=1.;roll=vec4(0.);
            return;
          }
          vec4 mv=modelViewMatrix*vec4(position,1.);
          gl_Position=projectionMatrix*mv;
          float width=motion.y>0.?motion.y*(.24+2.4*sqrt(t)):-motion.y;
          float pixels=resolution*projectionMatrix[1].y*.5;
          float footprint=pixels*width/max(.14,-mv.z);
          gl_PointSize=clamp(footprint,1.,372.);
          float diameter=gl_PointSize*(-mv.z)/pixels;
          vec3 up=mat3(viewMatrix)*floorPlane.xyz;
          altitude=vec4(up.xy*diameter,floorPlane.w,diameter);
          viewDepth=-mv.z;
          roll=motion;
          roll.w*=smoothstep(.65,3.62,-mv.z)*min(1.,footprint);
        }`,fragmentShader:`
        varying vec4 roll;
        uniform sampler2D mask;
        uniform vec3 dust,water;
        uniform float air;
        uniform bool manualDepth;
        uniform vec2 pixels;
        uniform sampler2D resolved;
        varying vec4 altitude;
        varying float viewDepth;
        void main(){
          vec2 uv=gl_PointCoord-.5;
          float r=dot(uv,uv);
          if(r>.25)discard;
          float t=roll.x;
          float alpha=roll.w*(1.-t);
          // A point sprite normally ends at its centre depth. During a
          // water crossing that leaves a stack of horizontal cuts. Taper
          // against scene depth and the bank at the point of emission.
          float height=altitude.z+dot(altitude.xy,vec2(uv.x,-uv.y));
          alpha*=smoothstep(-.012,.025+.31*altitude.w,height);
          if(manualDepth){
            float behind=texture2D(resolved,gl_FragCoord.xy/pixels).a-viewDepth;
            alpha*=smoothstep(.0,.014+.46*altitude.w,behind);
          }
          float wet=step(0.,roll.z);
          vec3 cloud=mix(dust,water,wet);
          if(roll.y<0.){
            alpha*=1.-smoothstep(.046,.249,r);
            cloud=mix(cloud*.36,cloud*1.95,wet);
          }else{
            float k=abs(roll.z);
            vec2 drift=vec2(k*3.1+t*.092,k*1.75-air*.081);
            float turbulent=texture2D(mask,uv*.78+drift).r;
            float fringe=texture2D(mask,uv*1.47+drift.yx).r;
            float shape=1.-smoothstep(0.,.131+.106*turbulent,r);
            alpha*=shape*shape*smoothstep(.22,.79,.64*turbulent+.36*fringe)*(1.-.72*t);
            cloud*=.8+.45*turbulent;
          }
          gl_FragColor=vec4(cloud,alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.mesh=new ie(r,o),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,c.add(this.mesh),this.clear()}clear(){this.next=0,this.quota.fill(0),this.rand=Z(42033),this.flecks.clear(),this.wave.mesh.visible=!1;for(const c of this.items)c.age=2;this.pos.array.fill(0),this.pos.needsUpdate=!0,this.variation.array.fill(0),this.variation.needsUpdate=!0}emit(c,e,a,s,r){const o=this.rand,l=Math.abs(e.u),n=Math.sign(e.u),i=this.items[this.next++%this.count],f=a<2?-1:1,p=a%2?-1:1,t=e.waterByWheel?.[a]??0,h=p<0,u=o()<.165,d=e.wheelDrop?.[a]||0,v=r?1:.76,x=e.tyres[a].wash||0,w=1+.42*t+.51*x;i.p.set(f*(this.spec.track*.5+.16*o()-.065),.064+.073*o()+d,-p*this.spec.wheelbase*.5+n*(.134+.18*o())),i.p.applyQuaternion(c.quaternion).add(c.position),i.up.set(0,1,0).applyQuaternion(c.quaternion),i.ground=i.up.dot(c.position)+d;const y=u?.65+o()*2.9:.44+o()*1.08;i.v.set((h?.41:.75)*e.v+f*(.57+o()*y)*w,(.1+o()**1.5*(u?3.15:1.35))*w*v,n*l*(u?.22*o():-.32*o())),i.v.applyQuaternion(c.quaternion),i.age=0,i.fleck=u,i.duration=u?.21+.23*o():r?.46+.45*o():.79+.52*o(),i.size=u?-(.006+o()**2*.029):(.29+.48*o())*w,i.wet=(r?1:-1)*(.013+o());const F=u?.15+o()*.25:.061+.085*o();if(i.amount=F*s*(h?1:.65)*Math.min(1.7,w),this.climate.loess&&!r&&!u){const b=g(l/27+Math.abs(e.v)*.11,.22,1.72);i.duration*=2.38,i.size*=1.38+1.36*b,i.v.y+=b*(.75+2.35*o()),i.amount*=1.78+1.07*b}}update(c,e,a,s,r,o,l,n,i){const f=!this.mesh.visible;if(this.mesh.visible=a===2||a===3,this.flecks.update(c,e,s,o,r.width,r.height,l,n,i),this.wave.update(this.flecks.mesh.parent,e,this.mesh.visible,n),this.mesh.parent!==this.flecks.mesh.parent&&(this.flecks.mesh.parent.add(this.mesh),this.mesh.material.depthTest=!n),!this.mesh.visible)this.flecks.mesh.visible=!1;else if(f)for(const p of[this.flecks.origin,this.flecks.impulse,this.flecks.finish])p.clearUpdateRanges(),p.needsUpdate=!0;this.uniforms.resolution.value=r.height,this.uniforms.air.value=e?.wiper?.clock??this.uniforms.air.value+s;for(let p=0;!e.excursion&&p<4;p++){const t=e.tyres[p],h=B(t,e.film?.water[p]),u=g((h.speed-1.6)/13,0,1)*h.touch,d=g(t.loose+h.sliding*.12,0,1)*(1-t.wet*.9),v=(d+h.flux)*u;if(!(v<=.01))for(this.quota[p]+=s*Math.min(87,4.6*h.speed)*Math.sqrt(v);this.quota[p]>=1;)this.quota[p]--,this.emit(c,e,p,v,this.rand()*(d+h.flux)<h.flux)}this.active=!1;for(let p=0;p<this.count;p++){const t=this.items[p];if(t.age>=1)continue;this.active=!0;const h=Math.min(s,(1-t.age)*t.duration);t.age=Math.min(1,t.age+s/t.duration);const u=this.climate.loess&&t.wet<0&&!t.fleck;t.v.multiplyScalar(Math.exp(-h*(t.fleck?1.44:u?1.34:1.96))),t.fleck?t.v.y-=h*9.81:u?(t.v.x-=h*(.68+.21*Math.sin(t.p.z*.12))*this.climate.wind,t.v.y+=h*(.47+.19*Math.sin(t.p.x*.31))):t.v.x+=h*.32*this.climate.wind,t.p.addScaledVector(t.v,h),this.pos.setXYZ(p,t.p.x,t.p.y,t.p.z),this.plane.setXYZW(p,t.up.x,t.up.y,t.up.z,t.p.dot(t.up)-t.ground),this.variation.setXYZW(p,t.age,t.size,t.wet,t.amount)}this.variation.needsUpdate=this.pos.needsUpdate=this.plane.needsUpdate=!0}draw(c,e,a){!this.flecks.mesh.visible&&!this.wave.mesh.visible&&!(this.mesh.visible&&this.active)||this.uniforms.manualDepth.value&&(this.uniforms.resolved.value=a,c.render(this.flecks.layer,e))}dispose(){this.flecks.dispose(),this.wave.dispose(),this.mesh.removeFromParent(),this.map.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}export{ue as S,ce as m};
