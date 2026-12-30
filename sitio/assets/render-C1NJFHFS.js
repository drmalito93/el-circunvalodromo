import{P as We,W as Fe,H as oe,S as Qt,Q as ue,E as Cs,c as Ie,G as Ot,a as dn,V as K,b as Ka,A as qe,d as At,e as mt,B as Ae,M as tt,f as ne,g as Lt,D as dr,F as is,h as ye,L as Za,i as Et,j as He,k as me,R as Qa,T as po,l as Ja,m as ti,n as Jt,o as ei,p as Se,q as oi,r as Cn,s as wt,I as Kt,C as ht,t as Zt,O as ur,u as yt,v as $t,w as Gt,x as si,y as nt,z as ot,J as _e,K as rt,N as pr,U as mr,X as pe,Y as Ke,Z as gr,_ as xt,$ as xr,a0 as at,a1 as vr,a2 as br,a3 as it,a4 as $,a5 as Ct,a6 as et,a7 as lt,a8 as yr,a9 as wr,aa as Mr,ab as Pn,ac as Vo,ad as An,ae as kr,af as X,ag as N,ah as Q,ai as dt,aj as pt,ak as Be,al as Ue,am as Eo,an as zr,ao as Sr,ap as ni,aq as _r,ar as Cr,as as Pr,at as Ar,au as ai,av as Bo,aw as Dr,ax as jr,ay as Fr,az as Ps,aA as Tr,aB as Uo,aC as Lr,aD as ii,aE as ri,aF as ci,aG as un,aH as Rr,aI as Br,aJ as li,aK as Pt,aL as ae,aM as Dn,aN as Fo,aO as Ur,aP as Ir,aQ as qr,aR as Vr,aS as Er,aT as fs,aU as Nr,aV as Wr,aW as Or,aX as Gr,aY as pn,aZ as Me,a_ as fe,a$ as $r,b0 as Yr,b1 as Xr,b2 as Hr,b3 as Kr,b4 as Zr,b5 as Qr,b6 as Jr,b7 as Xe,b8 as ce,b9 as On,ba as tc,bb as fi,bc as mo,bd as hi,be as ec,bf as oc,bg as sc,bh as nc,bi as di,bj as ac,bk as jn,bl as hs,bm as ui,bn as ic,bo as Fn,bp as rc,bq as Gn,br as $n,bs as cc,bt as pi,bu as qt,bv as lc,bw as fc,bx as hc,by as mi,bz as dc,bA as uc,bB as pc,bC as ds,bD as mc,bE as gc,bF as xc,bG as vc,bH as gi,bI as xi,bJ as vi,bK as bc,bL as yc,bM as wc,bN as Mc,bO as kc,bP as zc,bQ as Sc,bR as _c,bS as Cc,bT as Yn,bU as Pc,bV as Ac,bW as Dc,bX as jc,bY as Xn,bZ as Hn,b_ as Fc,b$ as Tc,c0 as Lc,c1 as Rc,c2 as Bc,c3 as Uc,c4 as Ic,c5 as qc}from"./index-CshuR_jN.js";import{m as Vc,S as bi}from"./weather-BtFHZVNG.js";import{p as Io,s as Rt,w as Ze,l as lo,n as us,a as js,b as mn,c as gn,u as Ec,d as Nc,e as Wc,t as Oc,i as yi,h as Gc,f as $c,g as Yc,j as wi,k as Mi,m as Xc,o as Hc,q as Kc,r as ki,v as Zc,x as Qc,y as Kn,z as Jc,A as Fs,B as tl,C as el,D as ol,E as sl,F as nl,G as al,H as zi}from"./survey-CaYB8DIM.js";function Zn([e,t],o){function s(n){if(n.geometry&&o(n.geometry),!!n.material)for(const a of Array.isArray(n.material)?n.material:[n.material]){o(a);for(const[i,r]of Object.entries(a))r?.isTexture&&!r.isRenderTargetTexture&&i!=="envMap"&&o(r)}}e.root.traverse(s),t.scene.traverse(s)}class il{constructor(t=3){this.limit=Math.max(1,t),this.models=new Map}async load(t){return this.models.get(t)??Promise.all([t.exterior(),t.cockpit()])}select(t,o){const s=this.models;if(s.delete(t),s.set(t,o),s.size<=this.limit)return;const n=s.keys().next().value,a=new Set;Zn(s.get(n),i=>a.add(i)),s.delete(n);for(const i of s.values())Zn(i,r=>a.delete(r));for(const i of a)i.dispose()}}class Qn{constructor(t,o,s){this.defaultSize=[t,o],this.eye=new We(12,t/o,.055,380),this.target=new Fe(t,o,s?{type:oe}:{colorSpace:Qt}),this.target.texture.name="Driving mirror",this.ray=new ue,this.angles=new Cs(0,0,0,"YXZ")}aim(t,{point:o,down:s,out:n=0,fov:a,aspect:i,pixels:r=this.defaultSize},h){const l=this.eye,[c,f]=r,p=i??c/f;(this.target.width!==c||this.target.height!==f)&&this.target.setSize(c,f),(l.fov!==a||l.far!==h||l.aspect!==p)&&(l.aspect=p,l.far=h,l.fov=a,l.updateProjectionMatrix()),l.position.fromArray(o).applyMatrix4(t.matrixWorld),t.getWorldQuaternion(l.quaternion),this.ray.setFromEuler(this.angles.set(-s,Math.PI-n,0)),l.quaternion.multiply(this.ray)}render(t,o){t.setRenderTarget(this.target),t.clear(),t.render(o,this.eye)}}class rl{constructor(t){this.centre=new Qn(456,120,t),this.door=new Qn(224,128,t)}pass(t,o,s){if(s||t===0)return 3;const n=o==="high"?3:o==="medium"?5:o==="minimum"?12:8,a=t%n;return a===0?1:a===Math.floor(n/2)?2:0}capture(t,o,s,n,a,i){const{root:r,mirrors:h}=n;if(!a||!h)return;const{frame:l,centre:c,door:f}=h,p=r.visible,d=t.shadowMap.autoUpdate,u=t.getRenderTarget();try{t.shadowMap.autoUpdate=!1,s.rearView(!0),r.visible=!0,l.updateWorldMatrix(!0,!1),a&1&&(this.centre.aim(l,c,i),this.centre.render(t,o)),a&2&&(this.door.aim(l,f,i),this.door.render(t,o))}finally{s.rearView(!1),r.visible=p,t.shadowMap.autoUpdate=d,t.setRenderTarget(u)}}dispose(){this.centre.target.dispose(),this.door.target.dispose()}}class Jn{constructor(t,o,s){this.name=t,this.rise=o,this.fall=s,this.up=!1,this.phase=0,this.delay=null}advance(t,o){if(this.up){if(this.phase===1)return!1;this.delay===null&&(o?.("lift"+this.name),this.delay=.075);const s=Math.min(this.delay,t);this.delay-=s,this.phase=Math.min(1,this.phase+(t-s)/this.rise)}else{if(!this.phase)return this.delay=null,!1;this.phase=Math.max(0,this.phase-t/this.fall),this.phase||(this.delay=null,o?.("shut"+this.name))}return!0}get opening(){return this.phase*(2-this.phase)}}class cl{constructor(){this.hatch=new Jn("Hatch",1.02,.58),this.bonnet=new Jn("Bonnet",.83,.47),this.active=null}select(t){const o=t===8?this.hatch:t===6?this.bonnet:null;this.active!==o&&(this.active&&(this.active.up=!1),this.active=o,o&&(o.up=!0))}toggle(){this.active&&(this.active.up=!this.active.up)}advance(t,o){if(!(t>0))return!1;const s=this.bonnet.advance(t,o),n=this.hatch.advance(t,o);return s||n}get pose(){return{gate:this.hatch.opening,open:this.bonnet.opening,inspection:this.hatch.up||this.hatch.phase>0}}}function ll([e,t,o]){const s=new At({transparent:!0,depthWrite:!1,blending:qe,uniforms:{head:{value:new K(Math.abs(e),t,o)},bulbs:{value:new mt(1,1)},illumination:{value:0},driver:{value:new K}},vertexShader:`
      varying vec3 local;
      void main(){
        local=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec3 local;
      uniform vec3 driver,head;
      uniform float illumination;uniform vec2 bulbs;
      void main(){
        vec3 ray=normalize(local-driver);
        float scatter=0.;
        for(int i=0;i<12;i++){
          vec3 p=local+ray*(.14+.291*float(i));
          float z=head.z-p.z;
          vec2 delta=vec2(abs(p.x)-head.x,p.y-head.y+.057*z);
          vec2 extent=vec2(.34,.21)+max(0.,z)*vec2(.28,.11);
          vec2 q=delta/extent;
          float soft=exp2(-2.51*dot(q,q));
          float k=smoothstep(0.,.24,z)*(1.-smoothstep(.3,3.75,z));
          scatter+=dot(bulbs,vec2(1.-smoothstep(-.34,.34,p.x),smoothstep(-.34,.34,p.x)))*soft*k/(1.+z*z*.36);
        }
        float opacity=illumination*scatter*.049;
        gl_FragColor=vec4(.9,.76,.49,opacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),n=new Ae(3.58,1.61,4.15).translate(0,t-.108,o-1.947);return new tt(n,s)}class As{constructor(t,o){this.flares=[];const s=this.map=Ie(128,128,a=>{const i=a.createRadialGradient(64,64,0,64,64,64);for(const[r,h]of[[0,1],[.061,.86],[.14,.54],[.25,.24],[.53,.054],[1,0]])i.addColorStop(r,"rgba(255,255,255,"+h+")");a.fillStyle=i,a.fillRect(0,0,128,128)},!1),n=a=>new Ka({map:s,color:a,opacity:.38,depthWrite:!1,transparent:!0,blending:qe});this.front=n(o.lampGlow?.colour??16770734),this.strength=o.lampGlow?.strength??1,this.stop=n(16717834),this.rear=n(16720401),this.group=new Ot,this.shaft=ll(o.headlights?.[0]||[.53,.61,-2.012]),this.shaft.layers.set(3),this.group.add(this.shaft);for(const[a,i,r]of o.headlights||[]){const h=new dn(this.front);h.scale.set(1.08,.75,1),this.flares.push({glow:h,source:new K(a,i,r)}),this.group.add(h)}for(const a of[-1,1])for(const i of[!1,!0]){const r=new dn(i?this.stop:this.rear);r.scale.set(i?.52:.41,i?.397:.32,1);const[h,l,c]=o.rearLights?.[i?"stop":"tail"]||[.589,.599,2.178];this.flares.push({glow:r,source:new K(a*h,l,c)}),this.group.add(r)}t.add(this.group)}update(t,o,s,n,a,i=!0){const r=this.group;if(r.visible=a===2||a===3,!r.visible)return;o.layers.enable(3),r.position.copy(t.position),r.quaternion.copy(t.quaternion),r.translateY(.442+(n.heave||0)),r.rotateX(n.pitch||0),r.rotateZ(-(n.roll||0)),r.translateY(-.442),r.updateMatrixWorld(!0);const h=this.shaft.material.uniforms,l=r.worldToLocal(h.driver.value.copy(o.position)),c=n.condition?.lamps||0;h.bulbs.value.set(c&1?0:1,c&2?0:1);for(const{glow:p,source:d}of this.flares)p.visible=!(c&(d.x<0?1:2)*(d.z<0?1:4)),p.position.copy(l).sub(d).setLength(.087).add(d);const f=-l.z/Math.max(.05,l.length());this.shaft.visible=i&&(c&3)!==3&&f>.04&&s>.02,h.illumination.value=.32*s*Math.min(1,f*1.4),this.front.opacity=i?Math.max(0,f)*(.22+.28*s)*this.strength:0,this.rear.opacity=i?.265*Math.max(0,-f):0,this.stop.opacity=Math.min(1,(n.brake||0)*2.7)*.81*Math.max(0,-f)}dispose(){this.map.dispose(),this.rear.dispose(),this.front.dispose(),this.stop.dispose(),this.shaft.geometry.dispose(),this.shaft.material.dispose(),this.group.removeFromParent()}}const fl={};class hl{constructor(t,o){this.car=o.livery,this.halos=new As(t,o),this.halos.strength*=2.2;const s=this.map=Ie(128,256,(a,i,r)=>{for(let h=0;h<r;h++){const l=h/(r-1),c=i*(.16+.32*l),f=Math.min(1,l/.13),p=(1-l)**1.7,d=a.createLinearGradient(i/2-c,0,i/2+c,0);for(let u=0;u<=8;u++){const g=u/4-1,m=f*p*Math.exp(-3.2*g*g)*(1-g**8);d.addColorStop(u/8,`rgba(255,255,255,${m.toFixed(3)})`)}a.fillStyle=d,a.fillRect(0,h,i,1)}},!1);this.material=new ne({map:s,color:o.lampGlow?.colour??16770734,opacity:.75,transparent:!0,depthWrite:!1,blending:qe,fog:!1}),this.shape=new Lt(1,1).rotateX(-Math.PI/2),this.pools=new Ot,this.pools.name="Light on the floor";const n=(o.headlights||[]).reduce((a,i)=>Math.abs(i[0])>Math.abs(a?.[0]||0)?i:a,null);if(n)for(const a of[-1,1]){const i=new tt(this.shape,this.material);i.scale.set(2.3,1,3.1),i.rotation.y=Math.PI,i.position.set(a*Math.abs(n[0]),.006,n[2]-1.62),this.pools.add(i)}t.add(this.pools)}update(t,o,s,n=!0){this.pools.visible=s&&n,s?this.halos.update(t,o,0,fl,2,!0):this.halos.group.visible=!1}dispose(){this.halos.dispose(),this.map.dispose(),this.material.dispose(),this.shape.dispose(),this.pools.removeFromParent()}}class dl extends dr{constructor(t){super(t),this.type=oe}parse(t){const i=function(z,C){switch(z){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(C||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(C||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(C||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(C||""))}},f=function(z,C,_){C=C||1024;let P=z.pos,D=-1,A=0,F="",j=String.fromCharCode.apply(null,new Uint16Array(z.subarray(P,P+128)));for(;0>(D=j.indexOf(`
`))&&A<C&&P<z.byteLength;)F+=j,A+=j.length,P+=128,j+=String.fromCharCode.apply(null,new Uint16Array(z.subarray(P,P+128)));return-1<D?(z.pos+=A+D+1,F+j.slice(0,D)):!1},p=function(z){const C=/^#\?(\S+)/,_=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,S=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*FORMAT=(\S+)\s*$/,D=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,A={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let F,j;for((z.pos>=z.byteLength||!(F=f(z)))&&i(1,"no header found"),(j=F.match(C))||i(3,"bad initial token"),A.valid|=1,A.programtype=j[1],A.string+=F+`
`;F=f(z),F!==!1;){if(A.string+=F+`
`,F.charAt(0)==="#"){A.comments+=F+`
`;continue}if((j=F.match(_))&&(A.gamma=parseFloat(j[1])),(j=F.match(S))&&(A.exposure=parseFloat(j[1])),(j=F.match(P))&&(A.valid|=2,A.format=j[1]),(j=F.match(D))&&(A.valid|=4,A.height=parseInt(j[1],10),A.width=parseInt(j[2],10)),A.valid&2&&A.valid&4)break}return A.valid&2||i(3,"missing format specifier"),A.valid&4||i(3,"missing image size specifier"),A},d=function(z,C,_){const S=C;if(S<8||S>32767||z[0]!==2||z[1]!==2||z[2]&128)return new Uint8Array(z);S!==(z[2]<<8|z[3])&&i(3,"wrong scanline width");const P=new Uint8Array(4*C*_);P.length||i(4,"unable to allocate buffer space");let D=0,A=0;const F=4*S,j=new Uint8Array(4),L=new Uint8Array(F);let T=_;for(;T>0&&A<z.byteLength;){A+4>z.byteLength&&i(1),j[0]=z[A++],j[1]=z[A++],j[2]=z[A++],j[3]=z[A++],(j[0]!=2||j[1]!=2||(j[2]<<8|j[3])!=S)&&i(3,"bad rgbe scanline format");let R=0,U;for(;R<F&&A<z.byteLength;){U=z[A++];const I=U>128;if(I&&(U-=128),(U===0||R+U>F)&&i(3,"bad scanline data"),I){const q=z[A++];for(let G=0;G<U;G++)L[R++]=q}else L.set(z.subarray(A,A+U),R),R+=U,A+=U}const B=S;for(let I=0;I<B;I++){let q=0;P[D]=L[I+q],q+=S,P[D+1]=L[I+q],q+=S,P[D+2]=L[I+q],q+=S,P[D+3]=L[I+q],D+=4}T--}return P},u=function(z,C,_,S){const P=z[C+3],D=Math.pow(2,P-128)/255;_[S+0]=z[C+0]*D,_[S+1]=z[C+1]*D,_[S+2]=z[C+2]*D,_[S+3]=1},g=function(z,C,_,S){const P=z[C+3],D=Math.pow(2,P-128)/255;_[S+0]=ye.toHalfFloat(Math.min(z[C+0]*D,65504)),_[S+1]=ye.toHalfFloat(Math.min(z[C+1]*D,65504)),_[S+2]=ye.toHalfFloat(Math.min(z[C+2]*D,65504)),_[S+3]=ye.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;const v=p(m),x=v.width,w=v.height,b=d(m.subarray(m.pos),x,w);let y,M,k;switch(this.type){case is:k=b.length/4;const z=new Float32Array(k*4);for(let _=0;_<k;_++)u(b,_*4,z,_*4);y=z,M=is;break;case oe:k=b.length/4;const C=new Uint16Array(k*4);for(let _=0;_<k;_++)g(b,_*4,C,_*4);y=C,M=oe;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:x,height:w,data:y,header:v.string,gamma:v.gamma,exposure:v.exposure,type:M}}setDataType(t){return this.type=t,this}load(t,o,s,n){function a(i,r){switch(i.type){case is:case oe:i.colorSpace=Za,i.minFilter=Et,i.magFilter=Et,i.generateMipmaps=!1,i.flipY=!0;break}o&&o(i,r)}return super.load(t,a,s,n)}}async function Si(e){const t=await He(e,"Lighting map could not be loaded"),{data:o,width:s,height:n,type:a}=new dl().parse(t),i=new me(o,s,n,Qa,a);return i.colorSpace=Za,i.minFilter=i.magFilter=Et,i.flipY=!0,i.needsUpdate=!0,i}const _i=`
  uniform sampler2D workshop;
  vec3 room(vec3 ray){
    vec3 eye=cameraPosition-vec3(0.,2.15,0.);
    eye*=min(1.,11./max(length(eye),.01));
    float b=dot(eye,ray);
    vec3 d=normalize(eye+ray*(sqrt(16.*16.-dot(eye,eye)+b*b)-b));
    vec2 uv=vec2(atan(d.z,d.x)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5);
    vec3 c=textureLod(workshop,uv,1.12).rgb;
    float l=dot(c,vec3(.2126,.7152,.0722));
    c=mix(c,vec3(l),.34)*vec3(.29,.344,.396);
    return c/(.955+c*1.92);
  }
`;function ul(e){const t=new tt(new oi(5,32,20),new At({uniforms:{workshop:{value:e}},depthWrite:!1,side:Cn,vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w;
      }
    `,fragmentShader:_i+`
      varying vec3 direction;
      void main(){
        gl_FragColor=vec4(room(normalize(direction)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}));return t.frustumCulled=!1,t.renderOrder=-10,t.name="Workshop walls",t}const pl=`
  #include <shadowmap_pars_fragment>
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
    float windowShade(sampler2D map,vec2 size,float strength,float bias,float radius,vec4 coord){
      vec3 p=coord.xyz/coord.w;
      if(any(lessThan(p,vec3(0.)))||any(greaterThan(p,vec3(1.))))return 1.;
      p.z+=bias;
      float angle=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
      vec2 d=vec2(cos(angle),sin(angle));
      mat2 spin=mat2(-.73737,.67549,-.67549,-.73737);
      float count=0.,gap=0.;
      for(int i=0;i<8;i++){
        vec2 st=p.xy+d*(.0035*float(i));
        float delta=max(0.,p.z-unpackRGBAToDepth(texture2D(map,st)));
        gap+=delta;count+=step(.0001,delta);
        d=spin*d;
      }
      if(count<.5)return 1.;
      float spread=clamp(.346*gap/count,2./size.x,.043);
      float sum=0.;
      for(int i=0;i<24;i++){
        vec2 st=p.xy+d*(spread*sqrt((float(i)+.5)/24.));
        sum+=step(p.z,unpackRGBAToDepth(texture2D(map,st)));
        d=spin*d;
      }
      return mix(1.,sum/24.,strength*.87);
    }
    #define getShadow windowShade
  #endif
`;function ml(e,t,o,s){const n=new wt({name:"Worn workshop floor",color:6711142,fog:!1,map:t,normalMap:o,normalScale:new mt(.29,.29),metalness:.09,roughness:.7});n.onBeforeCompile=i=>{i.uniforms.axles={value:s},i.uniforms.workshop={value:e},i.vertexShader=`varying vec3 here;
`+i.vertexShader.replace("#include <begin_vertex>",`
      here=(modelMatrix*vec4(position,1.)).xyz;
      #include <begin_vertex>
    `),i.fragmentShader=_i+`varying vec3 here;uniform vec2 axles;
`+i.fragmentShader.replace("#include <shadowmap_pars_fragment>",pl).replace("#include <map_fragment>",`
        #include <map_fragment>
        vec2 bay=here.xz;
        vec2 second=mat2(.8,.6,-.6,.8)*bay;
        float oil=texture2D(map,.087*second+vec2(.34,.75)).g;
        float fleck=texture2D(map,second*.93).r;
        float aggregate=diffuseColor.g;
        float r=length(bay),aa=max(.001,fwidth(r));
        float band=1.-smoothstep(.021-aa,.021+aa,abs(r-2.758));
        float split=1.-smoothstep(.007-aa,.007+aa,abs(r-2.85));
        vec2 gaps=abs(fract(bay/3.2+.5)-.5)*3.2;
        float seam=1.-smoothstep(.006-aa,.006+aa,min(gaps.x,gaps.y));
        float concrete=(.023+.88*aggregate)*(.63+oil*3.4)*(.79+fleck*1.6);
        vec3 tone=vec3(.81,.89,.97)*concrete;
        float paint=smoothstep(.087,.245,oil+fleck*.55+aggregate);
        diffuseColor.rgb=mix(tone,vec3(.33,.29,.19),band*paint*.63);
        diffuseColor.rgb*=1.-.79*split-.5*seam*smoothstep(2.85,2.86,r);
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(.565+fleck*.56+aggregate*1.4-oil*.5,.34,.86);
      `).replace("#include <opaque_fragment>",`
        vec2 side=abs(bay),tyre=side-axles;
        vec2 patchDistance=max(abs(tyre)-vec2(.061,.079),0.)*vec2(23.,10.);
        vec2 skirt=max(side-vec2(.545,1.56),0.)*vec2(2.58,1.54);
        float contact=exp(-dot(patchDistance,patchDistance));
        float shade=exp(-dot(tyre,tyre)*15.9);
        float dark=exp(-dot(skirt,skirt));
        float occlusion=(1.-.81*dark)*(1.-.79*shade)*(1.-.98*contact);
        float spill=1.-smoothstep(2.,6.,r);
        outgoingLight*=occlusion*(.46+.54*spill);
        outgoingLight=mix(outgoingLight,room(normalize(here-cameraPosition)),smoothstep(3.35,8.6,r));
        #include <opaque_fragment>
      `)};const a=new tt(new Lt(19,19),n);return a.rotation.x=-Math.PI*.5,a.receiveShadow=!0,a}function gl(e){const{width:t,data:o}=e.image,s=new Uint16Array(t*4),n=Math.round(t*.38)*4;for(let a=0;a<o.length;a+=s.length)s.set(o.subarray(a,a+s.length)),o.set(s.subarray(n),a),o.set(s.subarray(0,n),a+s.length-n);for(let a=0;a<o.length;a+=4){const i=ye.fromHalfFloat(o[a+1]),r=i>1.55?Math.pow(1.55/i,.825):1;for(let h=0;h<3;h++){const l=ye.fromHalfFloat(o[a+h]);o[a+h]=ye.toHalfFloat(Math.min(128,l*r*(h===0?.81:h===2?1.27:1.02)))}}e.mapping=ei,e.wrapS=Jt,e.generateMipmaps=!0,e.minFilter=Se,e.needsUpdate=!0}async function xl(e){const t=new po(new Ja().setURLModifier(ti)),[o,s,n]=await Promise.all([Si("/env/workshop.hdr"),t.loadAsync("/ground/concrete_layers_diff.webp"),t.loadAsync("/ground/concrete_layers_nor_gl.webp")]);gl(o),s.colorSpace=Qt;for(const h of[s,n])h.wrapS=h.wrapT=Jt,h.repeat.setScalar(19/4.2),h.anisotropy=6;const{lift:a,footprint:i}=e.userData,r=new Ot;r.add(ul(o),ml(o,s,n,i)),e.add(r),e.userData.room=r,e.userData.photo=o,e.userData.neutral=e.environment,a.visible=!1}function vl(e){const t=e?[[-.93,.23],[-.75,-.72],[.29,-.86],[.97,-.15],[.77,.013],[.63,.69],[-.39,.94]]:[[-.92,.25],[-.64,-.67],[.13,-.94],[.78,-.57],[.99,.23],[.48,.78],[-.54,.67]],o=(l,c,f,p)=>t.map(([d,u],g)=>[d*l+f,c+.13*Math.sin(g*3.47)+d*.086+u*.072,u*l+p]),s=o(e?.91:.672,.83,.051,.035),n=o(1,.17,0,0),a=o(e?.923:.797,-.81,-.043,.014),i=[],r=(l,c,f)=>i.push(...l,...c,...f);for(let l=0;l<t.length;l++){const c=(l+1)%t.length;r([0,1.02,0],s[c],s[l]),r([0,-.94,0],a[l],a[c]);for(const[f,p]of[[s,n],[n,a]])r(f[l],f[c],p[l]),r(p[l],f[c],p[c])}const h=new $t;return h.setAttribute("position",new yt(i,3)),h.computeVertexNormals(),h}function bl(){const e=new ur(1),t=e.attributes.position,o=[];for(let s=0;s<t.count;s++){const n=t.getX(s);t.setX(s,n>.9?.18:n<-.9?-1:0),o.push(...n>.9?[10,6.12,2.4]:n<-.9?[.38,.014,.002]:[5.46,1.48,.12])}return e.setAttribute("color",new yt(o,3)),e}function yl(e){e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec4 chipCentre=modelViewMatrix*instanceMatrix[3];
    float distanceToLens=-chipCentre.z;
    transformed*=smoothstep(.095,.92,distanceToLens);
  `)}function Ts(e,t,o){const s=t==="spark",n=t==="glass",a=s?new ne({vertexColors:!0,transparent:!0,blending:qe,depthWrite:!1,toneMapped:!1}):n?new wt({roughness:.146,metalness:.39,envMapIntensity:1.75,transparent:!0,opacity:.718,depthWrite:!1,flatShading:!0}):new wt({roughness:.72,metalness:.075,flatShading:!0});a.onBeforeCompile=yl,a.customProgramCacheKey=()=>"chip-focus-1";const i=new Kt(s?bl():vl(n),a,o);return i.name=s?"Hot metal flakes":n?"Lens splinters":"Road debris",i.frustumCulled=!1,i.visible=!1,i.receiveShadow=!s,s||(i.setColorAt(0,new ht),i.instanceColor.setUsage(Zt)),(n||s)&&(i.renderOrder=s?5:3),i.instanceMatrix.setUsage(Zt),e.add(i),i}const ps=16,ta=()=>Array.from({length:ps},()=>new Gt),Tn=`
  uniform vec4 contactPoint[${ps}];
  uniform vec4 motion[${ps}];
  varying vec2 coord;
  varying float opacity;
  varying float light;
  const float tau=6.28318530718;
  float hash(float x){return fract(sin(x*124.71+8.54)*1357.59);}
  void main(){
    vec4 hit=contactPoint[gl_InstanceID];
    vec4 jet=motion[gl_InstanceID];
    float clock=hit.w;
    float power=jet.w;
    float seed=hash(dot(hit.xyz,vec3(.11,.35,.17)));
    vec2 side=jet.xy/(.001+length(jet.xy));
    vec3 origin=hit.xyz;
`,Ln=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
`;function Rn(e,t,o,s,n,a){const i=new si;i.setIndex(t.index);for(const[h,l]of Object.entries(t.attributes))i.setAttribute(h,l);i.instanceCount=0;const r=new tt(i,new At({uniforms:o,transparent:!0,side:nt,depthWrite:!1,forceSinglePass:!0,vertexShader:n,fragmentShader:`
      varying vec2 coord;
      varying float opacity;
      varying float light;
      uniform sampler2D turbulence;
      ${a}`}));return r.frustumCulled=!1,r.visible=!1,r.name=s,r.renderOrder=3,e.add(r),r}function wl(e,t){const o=new Lt(1,1,142,8);return Rn(e,o,t,"Water displaced by bodywork",Tn+`
    float a=uv.x*tau;
    vec2 dir=vec2(cos(a),sin(a));
    float face=.5+.5*dot(dir,side);
    float strand=.72+.073*sin(a*7.+seed*21.)+.047*sin(a*13.-seed*32.)+.029*cos(a*31.+4.);
    float rise=uv.y;
    float duration=.215+.226*power;
    float t=clock/duration;
    float speed=(.51+power*2.15)*strand;
    float spread=.123+clock*(.92+speed*(.42+.47*face))*(.58+.42*rise);
    vec3 p=origin;
    p.xz+=dir*spread+jet.xy*clock*(.19+.078*uv.y);
    p.y+=-.06+rise*clock*(speed*(1.13+.21*face)+jet.z*.026-4.905*clock);
    coord=vec2(uv.x*2.35+seed,uv.y*.37-clock*.24);
    opacity=(1.-smoothstep(.42,1.,t))*(1.-smoothstep(.12,1.,uv.y))*
      smoothstep(.001,.043,clock)*(.078+.068*power);
    light=clamp(.24+rise*.46+.14*dir.x,.12,.92);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,`
  void main(){
    float n=texture2D(turbulence,coord).r;
    float fine=texture2D(turbulence,coord*vec2(5.43,3.8)).r;
    float density=smoothstep(.49,.72,n*.56+fine*.53);
    vec3 color=mix(vec3(.091,.147,.138),vec3(.75,.83,.83),light);
    gl_FragColor=vec4(color,opacity*density);
    ${Ln}
  }`)}function Ci(e,t){const o=[],s=[],n=[],a=ot(t);for(let r=0;r<e;r++){const h=a(),l=a(),c=a(),f=a(),p=o.length/3;for(const[d,u]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.push(d,u,0),s.push(h,l,c,f);n.push(p,p+1,p+2,p,p+2,p+3)}const i=new $t;return i.setAttribute("position",new yt(o,3)),i.setAttribute("launch",new yt(s,4)),i.setIndex(n),i}function Ml(e,t){return Rn(e,Ci(288,801),t,"Aerated jets",`
    attribute vec4 launch;
    varying float seedOffset;`+Tn+`
    float a=tau*(launch.x+seed);
    vec2 polar=vec2(cos(a),sin(a));
    float face=.51+.49*dot(polar,side);
    float t=max(0.,clock-.088*launch.w);
    float arc=sin(a*8.+seed*19.)*.13+sin(a*13.-seed*7.)*.14;
    float speed=(1.03+power*3.51)*(.33+.36*launch.y+.21*launch.z+arc);
    float vy=speed*(.84+.37*face)+jet.z*.093;
    vec2 lateral=polar*(speed*.54+.74)+jet.xy*(.2+.102*launch.z);
    float d=(1.-exp(-1.48*t))*.67568;
    vec3 p=origin;
    p.xz+=polar*(.045+.17*launch.w)+lateral*d;
    p.y+=vy*d+6.628*(d-t)+launch.z*.06;
    vec4 camera=viewMatrix*vec4(p,1.);
    vec3 vel=vec3(lateral.x,vy,lateral.y)*(1.-1.48*d)-vec3(0.,9.81*d,0.);
    vec2 dir=normalize((mat3(viewMatrix)*vel).xy+vec2(.0001,.0002));
    float radius=(.054+.123*launch.w+.162*t)*min(1.13,power+.31);
    camera.xy+=dir*position.y*(radius+.033*length(vel))+vec2(dir.y,-dir.x)*position.x*radius;
    gl_Position=projectionMatrix*camera;
    coord=position.xy;
    seedOffset=seed+4.*launch.y+t*.17;
    opacity=smoothstep(.0,.046,t)*(1.-smoothstep(.15,.83,t))*
      smoothstep(-.13,.025,p.y-origin.y)*(.054+.041*power);
    light=clamp(.17+.37*launch.w+.47*t+.1*polar.x,.15,.93);
  }`,`
    varying float seedOffset;
    void main(){
      float dist=dot(coord,coord);
      if(dist>1.)discard;
      vec2 uv=coord*.173+seedOffset;
      float plume=texture2D(turbulence,uv).r;
      float grain=texture2D(turbulence,uv*4.48+.85*seedOffset).r;
      float density=smoothstep(.23,.7,.62*plume+.56*grain-.27*dist);
      vec3 color=mix(vec3(.051,.102,.107),vec3(.62,.67,.67),light);
      gl_FragColor=vec4(color,opacity*density*(1.-dist));
      ${Ln}
    }`)}function kl(e,t){return Rn(e,Ci(1352,641),t,"River droplets","attribute vec4 launch;"+Tn+`
    float t=max(0.,clock-.093*launch.w);
    float a=(launch.x+seed)*tau;
    vec2 axis=vec2(cos(a),sin(a));
    float face=.515+.485*dot(side,axis);
    float k=(1.+3.45*power)*(.22+.78*launch.y);
    vec2 xz=axis*k*(.54+.53*face)+jet.xy*(.08+.235*launch.z);
    float vy=(.83+power*4.23+jet.z*.14)*(.31+.69*launch.z);
    float damping=.63+.8*launch.w;
    float d=(1.-exp(-damping*t))/damping;
    vec3 p=origin+vec3(axis.x*.097,0.,axis.y*.097);
    p.xz+=xz*d;
    p.y+=vy*d+9.81*(d-t)/damping;
    vec3 vel=vec3(xz.x,vy,xz.y)*(1.-damping*d)-vec3(0.,9.81*d,0.);
    vec4 camera=viewMatrix*vec4(p,1.);
    vec2 dv=(mat3(viewMatrix)*vel).xy;
    float lengthV=length(dv)+.0001;
    dv/=lengthV;
    float radius=.0026+.011*pow(launch.w,6.);
    float size=max(radius,-camera.z*.00093);
    float streak=lengthV*.0044;
    camera.xy+=dv*position.y*(size+streak)+vec2(dv.y,-dv.x)*position.x*size;
    gl_Position=projectionMatrix*camera;
    coord=position.xy;
    light=.32+.58*launch.y;
    opacity=smoothstep(.001,.04,t)*(1.-smoothstep(.85,1.35,t))*
      smoothstep(-.075,.035,p.y-origin.y)*min(1.,.4+power)*(.57*radius/size);
  }`,`
  void main(){
    float dist=dot(coord,coord);
    if(dist>1.)discard;
    vec3 color=mix(vec3(.16,.27,.25),vec3(.81,.87,.91),light);
    gl_FragColor=vec4(color,opacity*(1.-smoothstep(.06,1.,dist)));
    ${Ln}
  }`)}class zl{constructor(t,o){this.points=ta(),this.motion=ta();const s={turbulence:{value:o},contactPoint:{value:this.points},motion:{value:this.motion}};this.layers=[wl(t,s),Ml(t,s),kl(t,s)]}update(t,o){let s=0;if(t)for(let n=t.length-1;n>=0&&s<ps;n--){const a=t[n],i=o-a.at;i<0||i>1.48||(this.points[s].set(a.x,a.y,a.z,i),this.motion[s].set(a.vx,a.vz,Math.max(0,-a.vy),a.strength),s++)}for(const n of this.layers)n.visible=s>0,n.geometry.instanceCount=s}dispose(){for(const t of this.layers)t.removeFromParent(),t.geometry.dispose(),t.material.dispose()}}const he=K,co=9.81,Sl=[8484723,13748150,3485997,6118745],_l=[4995626,9598043,5523254,3288101],Cl=[16766846,16771462,12355911,9789479],Pl=[13945261,15328218,11736588,3684145],Al=[16766106,9728850,12095586,7951157],Dl=[15859706,12180443,13816003,8429989],jl=[6358529,14100486,10424324,16746529],wo=e=>e()*2-1;function Fl(e,t,o,s,n){const a=[];let i=0,r=e.clone(),h=t.clone();for(let l=0;l<4;l++){const c={start:i,p:r.clone(),u:h.clone()};a.push(c);let f=.004;for(;i+f<o;){const p=r.x+h.x*f,d=r.z+h.z*f,u=s(p,d)+.01,g=r.y+(h.y-co*.5*f)*f;if(g<=u&&h.y<co*f){f=Math.max(.001,f-(g-u)/(h.y-co*f)),r.addScaledVector(h,f),r.y=s(r.x,r.z)+.01,i+=f,h.y=(co*f-h.y)*n,h.x*=.54,h.z*=.54;break}f+=rt((g-u)*.064,.023,.14)}if(i===c.start)break;if(l===3||h.y<.34){a.push({start:i,p:r.clone(),u:new he,rest:!0});break}}return a}function Tl(e,t){const o=new _e;pe(o,e,t);const s=new he(e.x,e.y,e.z).applyQuaternion(o.quaternion).add(o.position),n=new he(e.nx,e.ny,e.nz).applyQuaternion(o.quaternion),a=new he(e.v||0,0,-e.u).applyQuaternion(o.quaternion);return e.point&&(s.copy(e.point),e.point.normal&&n.copy(e.point.normal),e.point.velocity&&a.copy(e.point.velocity)),{origin:s,change:n,v:a,frame:o}}function Ll(e,t,o){const{origin:s,change:n,v:a}=Tl(e,t),i=t.sample(e.s),r=Math.sin(i.heading),h=-Math.cos(i.heading),l=(x,w)=>{const b=x-i.x,y=w-i.z,M=y*r-b*h;return o&&(e.point?.outside||Math.abs(M)>t.width*.5+.63)?o(x,w):i.y+i.slope*(b*r+y*h)+i.bank*M},c=ot(13141*e.id+Math.round(e.at*120)),f=e.material==="bale",p=e.material==="post",d=e.material==="wood"||e.material==="tree"||e.material==="timber"||f,u=e.material==="steel"||e.material==="sign",g=e.glass,m=[],v=Math.max(0,Math.floor(e.stress*30+(e.breakaway?p?6:f?52:34:0)+(g?25:0)+e.delta));for(let x=0;x<Math.min(v,95);x++){const w=g&&x<25,b=!w&&u&&c()<.52,y=w?e.z<0?Dl:jl:u?Sl:f?Cl:p?Pl:d?Al:_l,M=new ht(y[Math.floor(c()*y.length)]),k=.007+(b?.006:w?.027:d?.097:.043)*c()**2,z=new he(k*(d?1.95:1),k*(.15+c()*.32),k*(.34+c()*.47));w?z.set(k,8e-4+k*.034,k*.64):f?z.set(k*1.52,.0016,.0023):d?z.set(k*1.61,k*.12,k*.225):u?z.y*=.41:z.multiplyScalar(.72);const C=s.clone().add(new he(wo(c)*.15,wo(c)*.115,wo(c)*.19)),_=a.clone().multiplyScalar(c()*.54),S=Math.min(9,1+.54*e.delta+(e.breakaway?.15*e.closing:0));_.addScaledVector(n,S*(c()-.49)),_.x+=wo(c)*S*.93,_.z+=wo(c)*S*.65,_.y+=.31+c()*(2.45+S*.43),b&&_.multiplyScalar(1.7);const P=b?.094+c()*.32:2.55+c()*2.46,D=Fl(C,_,P,l,b?.57:w?.53:.29);m.push({radius:z,chip:M,spark:b,optic:w,life:P,flights:D,spin:31*c()+8})}return m}function Rl(e,t){const o={cloud:{value:t},soot:{value:0}},s=new At({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:`
      varying vec3 cloudUV;
      varying float strength;
      void main(){
        vec4 centre=modelViewMatrix*vec4(instanceMatrix[3].xyz,1.);
        centre.xy+=position.xy*instanceMatrix[0].x;
        cloudUV=vec3(uv,instanceMatrix[0].y);
        strength=instanceMatrix[0].z;
        gl_Position=projectionMatrix*centre;
      }
    `,fragmentShader:`
      varying vec3 cloudUV;
      varying float strength;
      uniform sampler2D cloud;
      uniform float soot;
      void main(){
        vec2 uv=cloudUV.xy-.5;
        float a=texture2D(cloud,uv*.47+cloudUV.z).r;
        float b=texture2D(cloud,uv*1.6-.61*cloudUV.z).r;
        float w=clamp(.84-dot(uv,uv)*3.65,0.,1.);
        float density=smoothstep(.15,.83,a*.81+.36*b)*strength*w;
        gl_FragColor=vec4(mix(vec3(.74,.76,.78),vec3(.039,.032,.026),soot),density);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),n=new Kt(new Lt,s,42);return n.frustumCulled=!1,n.visible=!1,n.name="Steam from radiator",n.renderOrder=2,e.add(n),n}class Pi{constructor(t,o){this.world=o,this.parts=Ts(t,"chip",480),this.lenses=Ts(t,"glass",128),this.sparks=Ts(t,"spark",256),this.batches=[this.parts,this.lenses,this.sparks],this.map=Vc(),this.steam=Rl(t,this.map),o.course?.stream&&(this.river=new zl(t,this.map)),this.cache=new WeakMap,this.axis=new he(1,0,0),this.speed=new he,this.emission=new he,this.slipstream=new he,this.pose=new _e}update(t,o,s=0){this.river?.update(t.excursion?.splashes,t.elapsed+s);const n=t.condition,a=this.parts,i=this.sparks,r=this.pose;this.steam.visible=!1;for(const b of this.batches)b.visible=!1,b.count=0;if(!n||!n.serial&&!n.radiator)return;const h=t.elapsed+s;for(const b of n.events){const y=h-b.at;if(y<0||y>5.02)continue;this.cache.has(b)||this.cache.set(b,Ll(b,t.track,this.world.ground));const M=this.cache.get(b);for(const k of M){if(y>=k.life)continue;const z=k.spark?i:k.optic?this.lenses:a;if(z.count===z.instanceMatrix.count)continue;const C=k.flights;let _=0;for(;_+1<C.length&&C[_+1].start<=y;)_++;const S=C[_],P=y-S.start;r.position.copy(S.p),S.rest||(r.position.addScaledVector(S.u,P),r.position.y-=co*.5*P*P);const D=rt((k.life-y)*(k.spark?9:2),0,1);if(k.spark){this.speed.copy(S.u),this.speed.y-=co*P;const A=(.0015+k.radius.x*.185)*D;r.scale.set(rt(this.speed.length()*.007,.013,.21)*D,A,A),r.quaternion.setFromUnitVectors(this.axis,this.speed.normalize())}else{const A=S.rest?0:y*k.spin;r.rotation.set(A*.712,k.spin+A,A*.428),r.scale.copy(k.radius).multiplyScalar(D),S.rest&&(r.position.y+=k.radius.y*.9-.0092),z.setColorAt(z.count,k.chip)}r.updateMatrix(),z.setMatrixAt(z.count++,r.matrix)}}for(const b of this.batches)b.count&&(b.visible=!0,b.instanceMatrix.needsUpdate=!0,b.instanceColor&&(b.instanceColor.needsUpdate=!0));const l=rt((n.temperature-114)/25,0,1)*rt(n.motor*1.7,0,1),c=pr(t,s)+l;if(c<.03)return;const f=this.steam;f.visible=!0,f.material.uniforms.soot.value=l;const p=mr(t.spec),d=n.rupture,u=d?rt(d.x,p.x-.28,p.x+.28):p.cap,g=Math.max(0,h-(d?.at??0)),m=Math.hypot(t.u,t.v),v=this.emission.set(u,p.vent,p.z);v.applyQuaternion(o.quaternion).add(o.position);const x=this.slipstream.set(-t.v,0,t.u).applyQuaternion(o.quaternion),w=r.matrix;for(let b=0;b<f.count;b++){const y=(b/f.count+g*.862)%1,M=.039+y*.264,k=y*y/(y+.088)*.76;r.position.copy(v).addScaledVector(x,k),r.position.x+=M*Math.sin(b*12.764+y*1.94),r.position.y+=y*(1.68+Math.sin(b)*.408)+y*y*.58,r.position.z+=M*Math.cos(b*10.4-1.42*y),w.identity().setPosition(r.position),w.elements[0]=.103+1.246*y+m*k*.13,w.elements[1]=.055*h+b*.048;const z=Math.max(0,1-y*(1+.075*m));w.elements[2]=y>g*.862?0:Math.min(.29,.384*c)*z*Math.min(1,11*y),f.setMatrixAt(b,w)}f.instanceMatrix.needsUpdate=!0}dispose(){for(const t of[...this.batches,this.steam])t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),t.dispose();this.river?.dispose(),this.map.dispose()}}function Bl(e,t,o=0){if(!Number.isFinite(t)||t>2.12||t<.65)return null;if(e){const n=Math.min(.325,.6-.153*t),a=t<=1.84?.887:Math.min(1,.887+.52*(t-1.84));return[n,a]}const s=Math.max(0,Math.min(.24,.493-.186*t+o*.33));return s>.03?[s,1]:null}function Ao(e,t,o=0){if(e.scissorTest=!!t,!t)return;const s=Math.max(0,Math.floor(e.height*(t[0]-o))),n=Math.min(e.height,Math.ceil(e.height*(t[1]+o)));e.scissor.set(0,s,e.width,n-s)}function Ul(e,t,o,s){if(!s)return e.render(t,o);const{width:n,height:a}=e.domElement,i=e.getPixelRatio(),r=Math.floor(s[0]*a);e.setScissor(0,r/i,n/i,(Math.ceil(s[1]*a)-r)/i),e.setScissorTest(!0);try{e.render(t,o)}finally{e.setScissorTest(!1),e.setScissor(0,0,n/i,a/i)}}class Il extends Ke{constructor(){super();const t=new Ae;t.deleteAttribute("uv");const o=new wt({side:Cn}),s=new wt,n=new gr(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);const a=new tt(t,o);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const i=new Kt(t,s,6),r=new _e;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),i.setMatrixAt(0,r.matrix),r.position.set(-5.607,-.754,-.758),r.rotation.set(0,.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),i.setMatrixAt(1,r.matrix),r.position.set(6.167,.857,7.803),r.rotation.set(0,.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),i.setMatrixAt(2,r.matrix),r.position.set(-2.017,.018,6.124),r.rotation.set(0,.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),i.setMatrixAt(3,r.matrix),r.position.set(2.291,-.756,-2.621),r.rotation.set(0,-.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),i.setMatrixAt(4,r.matrix),r.position.set(-2.193,-.369,-5.547),r.rotation.set(0,.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),i.setMatrixAt(5,r.matrix),this.add(i);const h=new tt(t,Je(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const l=new tt(t,Je(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const c=new tt(t,Je(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);const f=new tt(t,Je(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const p=new tt(t,Je(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const d=new tt(t,Je(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(o=>{o.isMesh&&(t.add(o.geometry),t.add(o.material))});for(const o of t)o.dispose()}}function Je(e){return new xt({color:0,emissive:16777215,emissiveIntensity:e})}const{sin:we,cos:De,PI:Bn}=Math,ms=2*Bn,Ye=2694680,No=15984592,Xt=2236192,ql=1977408,Vl=[11809569,9982499,12160323,3370360,6432807,2506341,5005117,12627342,3691602,8209968,6058627,3422274,6635858];function El(e,t,o){const s=ot(e),n=f=>f[Math.floor(s()*f.length)],a=s()<.42,i=t==="start"||t==="finish",r=i?13067545:n(Vl),h=n([4872818,3424600,3353644,5849390,5922138,2763052,2834514]),l=!o&&!i&&s()<.61,c=i?"peak":n(o?["wool","peak","wool","hood","peak","none"]:["peak","none","none","wool","none"]);return{lady:a,jacket:r,trousers:h,knit:l,role:t,marshal:i,headgear:c,length:n(a?[.94,.97,.925,.91]:[.964,.994,1.04,1.025,1.067]),size:a?.856+s()*.133:.955+s()*.223,hat:i?No:n([ql,4929322,10629408,3620675,10054692,2564127]),accent:n([15062966,11808278,2309480,4794658,13732903]),face:n([16509400,15518633,16776440,14927797,16113612]),skin:n([11828569,14328956,14593164,14064500]),boots:n([Ye,4468768,1907481]),shade:.92+.11*s(),scarf:o&&s()<.6,belt:s()<.33,glasses:!o&&s()<.39,stache:!a&&s()<.53,hair:n([2627856,3351322,4796965,2104346]),pattern:l?n([1,1,1,3]):0,stripe:s()<.45||i,faceWide:.91+s()*.168,nose:.92+.15*s(),stance:s()}}const vo=[[0,0,0],[0,286,0],[0,557,23]];for(const e of[-1,1])vo.push([e*192,514,0],[e*192,212,0],[e*192,-52,0],[e*95,0,0],[e*95,-439,0],[e*95,-868,0]);vo.push([0,0,0]);class Nl{constructor(t){this.level=t,this.pos=[],this.index=[],this.col=[],this.uv=[],this.j=[],this.w=[],this.color=new ht}grid(t,o,s,n){const a=this.pos.length/3,i=vo[s];for(let r=0;r<=o;r++)for(let h=0;h<=t;h++){const[l,c,f,p,d=1,u=.982,g=.971,m=s,v=0]=n(h/t,r/o,h,r);this.pos.push((l+i[0])*.001,(c+i[1])*.001,(f+i[2])*.001);const x=this.color.setHex(p);if(this.col.push(x.r*d,x.g*d,x.b*d),this.uv.push(u,1-g),this.j.push(s,m,0,0),this.w.push(1-v,v,0,0),r<o&&h<t){const w=a+(t+1)*r+h,b=w+t+1;this.index.push(w,w+1,b,b,w+1,b+1)}}}loft(t,o,s,n=12,a=-1,i=0){const r=Math.max(5,Math.round(n*[.385,.64,1][this.level]));this.grid(r,s.length-1,t,(h,l,c,f)=>{const[p,d,u,g=0,m=0,v=1,x=o,w=t,b=0]=s[f],y=(h-.5)*ms,M=i*(.46*De(4*y+f*.85)+.32*we(y*7-f*.23)+.22*De(3*y-f*.98)),k=M*Math.min(d,u,16)/16,z=v*(1+M*.025);return[m+we(y)*(d+k),p+k*.69,g+De(y)*(u+k),x,z,a<0?.982:a*.25+.008+.223*h,a<0?.971:.755+.183*(1-l),w,b]})}oval(t,o,s,n,a,i,r,h,l=10){const c=[],f=this.level===2?7:4;for(let p=0;p<=f;p++){const d=Bn*(p/f-.5);c.push([n+r*we(d),i*De(d),h*De(d),a,s,.79+.21*we(d)])}this.loft(t,o,c,l)}panel(t,o,s,n,a,i,r=1){this.grid(1,1,t,(h,l)=>[...l?h?i:a:h?n:s,o,r])}finish(){const t=new $t,o=(s,n,a)=>t.setAttribute(s,new yt(n,a));return o("position",this.pos,3),o("color",this.col,3),o("uv",this.uv,2),t.setAttribute("skinIndex",new xr(this.j,4)),o("skinWeight",this.w,4),t.setIndex(this.index),t.computeVertexNormals(),t}}function Wl(e,t,o){const{lady:s,hat:n,hair:a,headgear:i}=t,r=[10,20,40][e.level],h=[8,16,24][e.level],l=i!=="none",c=238;if(e.grid(r,h,2,(u,g,m,v)=>{const x=(u-.5)*ms,w=o[Number(s)*3920+v*(48/h)*80+m%r*(80/r)]/1.86,b=267*g,y=-41*at((b-188)*.014),M=1+.075*we(g*Bn*2),k=w*we(x)*t.faceWide*M,z=w*De(x)*(Math.abs(x)<.35?t.nose:1)+y,C=.51+.49*at((b-32)/52),_=l?1-.53*at((b-124)/57):1;return[k,b,z,t.face,t.shade*_*C,.007+.986*u,(384*Number(s)+1+382*(1-g))/1024]}),t.stache&&e.level>0)for(const u of[-1,1])e.oval(2,a,17*u,93,99*t.nose,21,6,6),e.oval(2,a,32*u,89,95*t.nose,9,7,5);if(t.glasses&&e.level){for(const u of[-1,1])e.oval(2,1513241,38*u,146,91*t.nose,36,22,10),e.oval(2,4215388,38*u,149,95*t.nose,33,16,9),e.oval(2,Ye,70*u,147,47,5,4,36);e.oval(2,Ye,0,149,103,10,3.8,4)}if(s&&i!=="hood"&&(e.oval(2,a,0,137,-91,71,81,62,12),e.level>0&&e.oval(2,a,0,80,-107,45,77,39,12)),i==="none")return;const f=i==="wool",p=i==="hood",d=p?t.jacket:n;p&&e.loft(2,d,[[-26,130,103,-42],[46,115,96,-45],[164,103,93,-49],[222,94,83,-49],[260,67,70,-40],[279,4,4,-35]],19,0,3.1),e.loft(2,d,[[169,84,104,-9,0,.5],[172,101,119,-8,0,.64],[185,102,121,-8],[f?202:193,101,120,-8,0,.87],[204,97,115,-8,0,.63],[c,86,103,-11],[265,59,80,-19],[f?283:274,4,3,-23]],20,f?1:0,1.5),f&&t.stripe&&e.loft(2,t.accent,[[188,104,123,-8],[197,103,123,-8]],18),f||e.grid(e.level?16:6,2,2,(u,g)=>{const m=(u-.5)*2.65;return[(100+11*g)*we(m),178-24*we(m)**2-7*g,(102+56*g)*De(m)-8,d,.61+.39*g]})}function Ol(e,t){const{jacket:o,knit:s,accent:n,pattern:a,marshal:i}=t,r=t.size,h=s?167:177,l=t.lady?1.072:1,c=i?No:o,f=[[-7,121,84,1,0,.27],[-6,h+24,143,0,0,.49],[4,h+25,144,0,0,.75],[12,h+25,146,0,0,.74],[16,h+25,146,2,0,.5],[21,h+27,147,4],[38,h+26,149,5,0,.83],[56,h+16,137,3,0,.76],[79,h+18,146,3,0,.94,o,1,.04],[104,h+8,137,1,0,.72,o,1,.08],[122,h+9,137,1,0,.91,o,1,.11],[151,h+2,127,0,0,.95,o,1,.23],[224,h-2,130,0,0,1,o,1,.51],[302,h+10,134,3,0,.83,o,1,.84],[328,h+15,141*l,5,0,.92,o,1,.96],[380,194,139*l,7,0,1,o,1,1],[408,199,136*l,3,0,.92,c,1,1],[454,211,124,-1,0,.96,c,1,1],[478,215,119,-4,0,1,o,1,1],[512,196,105,-6,0,1,o,1,1],[539,159,93,-9,0,.95,o,1,1],[570,104,79,-5,0,.62,o,1,1],[575,71,68,-3,0,.46,o,1,1]].map(([u,g,m,...v])=>[u,g*r,m*Math.sqrt(r),...v]),p=r**.67;e.loft(0,t.trousers,[[-103,46*p,59*p,-18,0,.24],[-93,106*p,89*p,-12,0,.33],[-69,153*p,115*p,-11,0,.48],[-33,174*p,123*p,-9,0,.56],[19,177*p,123*p,-12,0,.41],[72,158*p,115*p,-8,0,.32],[84,71*p,58*p,-7,0,.21]],18,2,4.7),e.loft(0,o,f,22,a,s?3.7:6.3),e.loft(1,t.skin,[[237,70,69,-4,0,.48],[275,58,66,2,0,.61],[340,57,58,9,0,.67]],14);const d=t.scarf?n:s?o:t.hat;if(e.loft(1,d,[[234,98,93,13,0,.4],[245,106,99,16,0,.7],[258,101,94,18],[268,99,96,18,0,.67],[277,99,89,21],[t.scarf?314:284,89,83,18],[t.scarf?317:287,64,62,18,0,.44]],18,1,4.2),e.level>0&&!s){e.grid(3,f.length-2,0,(u,g,m,v)=>{const[x,,w,b,,y=1,,M,k]=f[v+1];return[(u-.5)*18,x,b+w+6-3*Math.abs(u-.5),m===1?Ye:n,y*.9,.982,.971,M,k]});for(const u of[-1,1]){const g=u*93*r;e.panel(1,c,[g-47,99,121],[g+47,99,121],[g-47,134,124],[g+47,134,124],.68),e.panel(1,o,[g-52,109,122],[g+52,109,122],[g-52,144,122],[g+52,144,122],1.03),e.level>1&&e.oval(1,Ye,g,117,131,5,5,4,7),Gl(t)&&e.panel(1,Ye,[4*u,10,159],[25*u,10,159],[95*u,268,98],[77*u,269,101],.68)}}}function Gl(e){return e.role==="camera"||e.belt}function $l(e,t,o,s){const n=t.jacket,a=t.knit?54:63,i=Math.sqrt(t.size)*(t.knit?.84:.915),r=t.stripe?No:n,h=[[-582,32,31,0,0,.45,t.hat,s+1,1],[-567,46,43,0,0,.79,t.hat,s+1,1],[-529,45,46,0,0,.8,t.hat,s+1,1],[-524,55,54,0,0,.48,n,s+1,1],[-499,a,61,0,0,.91,n,s+1,1],[-471,a-4,56,0,0,.74,n,s+1,1],[-443,a+4,65,0,0,.96,n,s+1,1],[-381,a+9,68,0,0,.96,n,s+1,1],[-340,a+5,64,0,0,.87,n,s+1,.89],[-314,a+4,61,-6,0,.73,n,s+1,.69],[-301,a+6,68,-10,0,.89,n,s+1,.48],[-283,a-1,65,-5,0,.7,n,s+1,.22],[-253,a+8,69,-1,0,.95,n,s+1,.05],[-176,a+14,73],[-138,a+15,71,0,0,.8,r],[-106,a+20,77,0,0,.96,r],[-96,a+17,74],[-68,a+17,84],[-29,a+15,80],[4,a+11,76],[28,a-4,63],[41,39,39],[51,0,0]].map(([f,p,d,u=0,g=0,...m])=>[f,p*i,d*i,u,g+o*at((f+290)/240)*4,...m]);e.loft(s,n,h,14,t.pattern,5.1);const l=s+2,c=t.scarf?t.boots:t.skin;if(e.loft(l,c,[[-133,11,15,12],[-108,25,36,9],[-78,26,43,5],[-43,24,44,5],[-10,27,34],[13,28,30]],12),e.oval(l,c,-24*o,-61,34,15,41,21,8),e.level===2)for(let f=0;f<4;f++)e.oval(l,c,-11*o,-114+Math.abs(f-2)*5,(f-1.5)*18,14,39,10.6,7);else e.oval(l,c,-11*o,-112,2,18,37,35,7)}function Yl(e,t,o,s){const n=t.trousers,a=s+1,i=t.size**.67,r=[[-839,55,62,5,0,.35,n,a,1],[-833,69,82,5,0,.74,n,a,1],[-811,65,80,2,0,.96,n,a,1],[-788,58,72,2,0,.59,n,a,1],[-778,63,76,0,0,.88,n,a,1],[-745,58,69,-1,0,.92,n,a,1],[-673,61,72,-5,0,.94,n,a,1],[-564,69,82,-13,0,.91,n,a,1],[-501,69,79,-4,0,.82,n,a,1],[-474,68,71,2,0,.65,n,a,.82],[-454,71,78,6,0,1,n,a,.68],[-437,70,79,9,0,.96,n,a,.5],[-420,76,78,6,0,.71,n,a,.27],[-397,72,83,4,0,.85,n,a,.1],[-343,75,84,8],[-264,86,99,10],[-156,96,116,7],[-92,99,129,-1,0,.61,n,0,.16],[-42,100,124,-4,0,.4,n,0,.52],[16,97,111,-6,0,.38,n,0,.82],[42,78,88,-8,0,.2,n,0,1]].map(([l,c,f,p=0,d=0,...u])=>[l,c*i,f*i,p,d-o*at((l+211)/160)*17,...u]);e.loft(s,n,r,15,2,5.6);const h=t.boots;if(e.loft(s+2,h,[[-87,1,1,66,0,.11,Xt],[-85,52,124,61,0,.28,Xt],[-80,57,139,66,0,.54,Xt],[-64,58,141,66,0,.69,Xt],[-59,57,141,66,0,.75,t.knit?No:h],[-54,56,138,64],[-36,55,137,65],[-21,52,123,53],[-13,50,82,12],[32,51,69,0],[84,50,63,-4]],16),e.level===2)for(let l=0;l<4;l++)e.oval(s+2,6575686,0,-12+l*7,136-l*17,37-l*2.7,3.7,6,7)}function Xl(e,t){if(t.role==="camera"){e.loft(15,Xt,[[-47,1,1],[-45,88,41],[-38,88,43,0,0,.9,9670792],[-33,88,43],[34,88,43],[37,88,43,0,0,.9,12303276],[46,86,42,0,0,.7,12039599],[47,0,0]],14),e.oval(15,Xt,0,46,-7,31,16,24,8);const o=[[27,32,Xt],[39,36,Xt],[51,36,10919300],[55,38,Xt],[86,38,Xt],[91,41,4208694],[102,41,Xt],[105,35,Xt],[101,32,4084579],[103,0,791585]];e.grid(e.level===2?18:10,o.length-1,15,(s,n,a,i)=>{const[r,h,l]=o[i];return[De(s*ms)*h,we(s*ms)*h,r,l]})}t.marshal&&(e.panel(15,Ye,[-94,-117,0],[94,-117,0],[-94,117,0],[94,117,0]),e.panel(15,No,[-84,-109,-3],[84,-109,-3],[-84,102,-3],[84,102,-3]),e.panel(15,9208438,[-40,89,-6],[40,89,-6],[-40,119,-6],[40,119,-6]),e.panel(15,13216377,[-79,-3,2],[79,-3,2],[-79,9,2],[79,9,2]))}function Hl(e,t,o){const s=new Nl(o);Ol(s,e),Wl(s,e,t);for(const n of[-1,1]){const a=n<0?3:9;$l(s,e,n,a),Yl(s,e,n,a+3)}return Xl(s,e),s.finish()}const Dt=K,bo=Ct,{sin:Ft,cos:Ht,atan2:xn,abs:Kl,sqrt:Zl}=Math,Ql=(e,t)=>xn(Ft(t-e),Ht(t-e)),Jl=new Cs(0,0,0,"YXZ");new Dt;const Ai=new Dt,Vt=new Dt,to=new Dt,Go=new Dt,fo=new Dt,Ls=new Dt,Rs=new Dt,Ve=new Dt,Mo=new Dt,Bs=new Dt,ie=new Dt,Te=new bo,Oe=new bo,vn=new bo,ea=new bo,oa=new Dt,sa=new Dt,gs=new Dt,ko=new Dt,na=new Dt;new bo;const t1=e=>new Dt(...vo[e]).multiplyScalar(.001),xs=vo.map((e,t)=>t1(t)),e1=xs.map(e=>new bo().makeTranslation(-e.x,-e.y,-e.z));function o1(){return new vr(vo.map(()=>new br),e1)}function vs(e,t,o,s){o.setPosition(s),e.bones[t].matrixWorld.copy(o)}function ho(e,t,o,s,n,a,i){Te.makeRotationFromEuler(Jl.set(s,n,a)),Te.scale(Ai.setScalar(i)),vs(e,t,Te,o)}function bs(e,t,o,s,n,a,i){Vt.subVectors(o,s);const r=Vt.length();Vt.normalize(),Go.set(Ht(i),0,-Ft(i)),to.crossVectors(Go,Vt),to.lengthSq()<.001&&to.set(Ft(i),0,Ht(i)),to.normalize(),Go.crossVectors(Vt,to).normalize(),Te.makeBasis(Go,Vt,to),Te.scale(Ai.set(n,r/a,n)),vs(e,t,Te,o)}function Di(e,t,o,s,n){Vt.subVectors(t,e);const a=Vt.length();Vt.normalize();const i=(o*o-s*s+a*a)/Math.max(.001,2*a);fo.addScaledVector(Vt,-fo.dot(Vt)).normalize(),n.copy(e).addScaledVector(Vt,i).addScaledVector(fo,Zl(Math.max(2e-5,o*o-i*i)))}const $o=[[.384,0,-.17],[.178,0,0],[-.031,0,0],[-.24,.006,.09],[-.436,.071,.51],[-.541,.182,1.04],[-.497,.306,1.29],[-.306,.327,1.21],[-.093,.246,.94],[.143,.156,.53],[.325,.113,.11],[.414,.062,-.14]],aa=[0,0,0];function s1(e){const t=e*12,o=Math.floor(t),s=t-o;for(let n=0;n<3;n++){const a=$o[(o+11)%12][n],i=$o[o][n],r=$o[(o+1)%12][n],h=$o[(o+2)%12][n];aa[n]=i+.5*s*(r-a+s*(2*a-5*i+4*r-h+s*(3*(i-r)+h-a)))}return aa}function n1(e,t,o,s,n,a,i,r,h,l){const c=Ht(i),f=Ft(i),p=s.marshal?.114:.096+.031*s.stance,d=.042+.068*s.stance;for(const u of[-1,1]){const g=u<0?6:12,m=(a+(u===1?.5:0))%1,[v,x,w]=s1(m),b=o*u*et(p,.082,n),y=o*et(-d*u,v,n);Ve.set(t.x+b*c+y*f,0,t.z-b*f+y*c);const M=l?h(Ve.x,Ve.z):t.y;Ve.y=M+o*(.084+n*x),Rs.copy(xs[g]).applyMatrix4(e.bones[0].matrixWorld),fo.set(f+.117*u*c,0,c-.117*u*f),Di(Rs,Ve,.439*o,.429*o,Ls),bs(e,g,Rs,Ls,o,.439,i),bs(e,g+1,Ls,Ve,o,.429,i);const k=at(r.sx*f+r.sz*c,-.5,.5);ho(e,g+2,Ve,w*n-k*(1-n),i+.143*u*(1-n),at(r.sx*c-r.sz*f,-.42,.42)*(1-n),o)}}function a1(e,t,o,s,n,a,i,r,h,l,c){const f=t.role==="camera",p=s.marshal,d=Ht(h),u=Ft(h);(f||p)&&(gs.set(-.03,.024,.185).applyMatrix4(Oe),f?(ko.set(-.032,.121,.189).applyMatrix4(vn),ko.lerp(gs,1-c),Te.copy(vn),vs(e,15,Te,ko)):(ko.set(.192,.031,.247).applyMatrix4(Oe),ho(e,15,ko,.61,h-.234,.074,l)));for(const g of[-1,1]){const m=g<0?3:9,v=g*Ft(a*it-.078),x=f||p&&g>0,w=i*(t.role==="wave"&&g>0||t.role==="start"&&g<0?1:0),b=$(.03,.78,w);Mo.set(.179*g*s.size,.202+.042*b,.006+.027*c*Number(f)).applyMatrix4(Oe);const y=s.belt&&g===1&&!p&&!f,M=.026*Ft(r*1.12+t.seed);if(x)f?ie.set(g*.091,-.07,.004).applyMatrix4(e.bones[15].matrixWorld):ie.set(.073,-.098,-.041).applyMatrix4(e.bones[15].matrixWorld);else{const z=Ft(r*5.96+t.step*11),C=y?.148:.232*s.size+.012*s.stance,_=y?-.094:-.327+M*.37,S=y?.149:.114+M;ie.set(g*et(C,.418+.102*z,b),et(_,.696+.018*Ht(r*6.23),b),et(S,.153+.057*Ht(r*5.89),b)).applyMatrix4(Oe)}na.set(g*(.154+.042*Ht(a*it)),.095+.185*v,.258+.255*v).applyMatrix4(Oe),x||ie.lerp(na,n),Vt.subVectors(ie,Mo),Vt.length()>.557*l&&ie.copy(Mo).addScaledVector(Vt.normalize(),.557*l);const k=g*(.32+.63*b+.23*n);f?fo.set(d*g*.73+u*.45,-1.21,-u*g*.73+d*.45):fo.set(d*k-u,-.62-b-.282*n,-u*k-d),Di(Mo,ie,.302*l,.264*l,Bs),bs(e,m,Mo,Bs,l,.302,h),bs(e,m+1,Bs,ie,l,.264,h),x?ho(e,m+2,ie,f?-2.74:-2.1,h+g*.24,-g*.13,l):(ea.copy(e.bones[m+1].matrixWorld),vs(e,m+2,ea,ie))}}function i1(e,t,o,s,n,a,i,r,h){const l=a.x-o.x,c=a.z-o.z,f=Math.hypot(l,c),p=t.step*it,d=$(.16,3.8,o.speed),u=(t.step+o.walked/2.5)%1,g=1-$(24,78,f),m=Ft(i*.76+p),v=o.look??Ql(o.yaw,xn(l,c)),x=o.yaw+at(v,-.64,.64)*g*(1-d),w=s.length,b=(.018*m+.014*Ht(p))*(1-d)-.021*d*Ht(u*it),y=d*(.055+.036*Ft(2*u*it-.25)),k=(h?r(o.x,o.z):o.y)+w*(.929-y+.005*Ft(1.7*i+p));sa.set(o.x+Ht(x)*b,k,o.z-Ft(x)*b);const z=x-.135*d*Ft(u*it);ho(e,0,sa,.063*d,z,-.024*m,w);const C=x+.168*d*Ft(u*it)+.039*m,_=.035+.018*m+.276*d;oa.set(0,.286,0).applyMatrix4(e.bones[0].matrixWorld),ho(e,1,oa,_,C,.02*Ht(p)-.055*d*Ft(it*u),w),Oe.copy(e.bones[1].matrixWorld);const S=x+at(v+o.yaw-x,-1.08,1.08)*g*(1-.83*d)+.047*m,P=at(xn(k+w*.7-a.y-.81,f),-.31,.5),D=$(3.2,9,f)*(1-$(45,76,f))*(1-d)*(1-$(.94,1.43,Kl(v)));gs.subVectors(xs[2],xs[1]).applyMatrix4(Oe),ho(e,2,gs,.024+P*g+.026*Ft(i*2.32+p)+.082*d,S,.033*m,w),vn.copy(e.bones[2].matrixWorld);const A=(1-d)*(1-$(12,48,f))*$(-.54,.26,Ft(i*1.35+p)+.54);n1(e,o,w,s,d,u,x,n.nodes[o.node],r,h),a1(e,t,o,s,d,u,A,i,x,w,D)}let Us;async function r1(){return Us||(Us=new Uint8Array(await He("/people/profiles.bin","Missing spectator profiles"))),Us}function c1(e,t){const o=Ie(64,64,a=>{const i=a.createRadialGradient(32,32,1,32,32,32);i.addColorStop(0,"rgba(9,7,5,.79)"),i.addColorStop(.36,"rgba(10,9,7,.42)"),i.addColorStop(1,"rgba(13,10,7,0)"),a.fillStyle=i,a.fillRect(0,0,64,64)},!1),s=new ne({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),n=new Kt(new Lt(1,1).rotateX(-Math.PI*.5),s,t*3);return n.frustumCulled=!1,n.instanceMatrix.setUsage(Zt),e.group.add(n),n}function l1(e,t){const o=e.course.crowd,s=e.course.ground;if(!o.people.length)return;const n=new po(e.loader).load("/people/terrace.webp");n.colorSpace=Qt,n.anisotropy=4;const a=new wt({map:n,side:nt,roughness:.846,vertexColors:!0});a.onBeforeCompile=u=>lt(u,e,.85),a.customProgramCacheKey=()=>"rally spectators";const i=new Map,r=yr(o),h=c1(e,o.people.length),l=o.people.map(u=>{const g=u.role==="wave"?"watch":u.role,m=g==="watch"?u.id%14:g==="camera"?u.group%6:u.id%3,v=g+m;if(!i.has(v)){const k=El(u.seed,g,e.forest||e.alpine);i.set(v,{style:k,levels:[0,1,2].map(z=>Hl(k,t,z))})}const{style:x,levels:w}=i.get(v),b={...x,stance:u.step,length:x.length*(.969+.062*(u.pace-4.29)/1.44)},y=new wr(w[0],a),M=o1();return y.bindMode=Mr,y.bind(M,new Ct),y.name="Roadside "+u.role,y.boundingSphere=new Pn(new K,1.44),y.matrixAutoUpdate=!1,y.castShadow=y.receiveShadow=!0,y.layers.enable(Vo),y.visible=!1,e.group.add(y),{p:u,mesh:y,rig:M,kit:b,levels:w}}),c=new K(0,1,0),f=new K,p=new _e;function d(u,g,m,v,x){p.quaternion.setFromUnitVectors(c,f),p.rotateY(x),p.position.set(u,s(u,g)+.024,g),p.scale.set(m,1,v),p.updateMatrix(),h.setMatrixAt(h.count++,p.matrix)}e.moveCrowd=(u,g,m,v)=>{const x=m.audience||r,w=m.rainClock??m.time??0,{distance:b}=An(v),y=b==="low"||b==="minimum",M=y?98:b==="medium"?136:172,k=u.position,z=g.position;h.count=0;for(const{p:C,mesh:_,kit:S,rig:P,levels:D}of l){const A=x[C.id];_.boundingSphere.center.set(A.x,A.y+.91,A.z);const F=_.boundingSphere.center.distanceToSquared(k);if(_.visible=F<M*M&&(A.x-z.x)**2+(A.z-z.z)**2>(kr-.26)**2,!_.visible)continue;const j=o.groups[C.group],L=j.nodes[A.node],T=F<576,R=T&&!y?2:F<2916?1:0;if(_.geometry=D[R],i1(P,C,A,S,j,z,w,s,T),!(F>3969)&&(f.set(-L.sx,1,-L.sz).normalize(),d(A.x,A.z,1.08,.81,A.yaw),T))for(const U of[8,14]){const B=P.bones[U].matrixWorld.elements,I=B[12],q=B[14];B[13]-s(I,q)<.164&&d(I+B[8]*.047,q+B[10]*.047,.31,.565,A.yaw)}}h.visible=h.count>0,h.visible&&(h.instanceMatrix.needsUpdate=!0)},e.disposeCrowd=u=>{for(const{rig:g}of l)g.dispose();for(const{levels:g}of i.values())for(const m of g)m&&u.add(m)}}function ia(e=!1){const t=[],o=[],s=[],n=[];function a(r,h,l,c,f=-2,p=0){const d=Q(c);t.push(r,h,l),o.push(d.r,d.g,d.b),s.push(f,p)}if(e)for(let r=0;r<2;r++){const h=t.length/3;for(const l of[-1,1])a(.129*l*r,.02,.129*l*(1-r),4344085),a(.19*l*r,.773,.19*l*(1-r),7897906);n.push(h,h+1,h+3,h+3,h+2,h)}else{for(let h=0;h<3;h++){const l=it*h/3,c=t.length/3;a(.014*Math.cos(l),-.05,.014*Math.sin(l),5589034),a(.008*Math.cos(l),.84,.008*Math.sin(l),9209909);const f=(c+2)%6;n.push(c,c+1,f,f,c+1,f+1)}for(let h=0;h<8;h++){const l=.163+h*.089,c=2.38*h,f=Math.sin(c),p=Math.cos(c),d=.32-.097*Math.abs(h-3.63)*.35,u=t.length/3,g=h<3?6447400:h<6?5530922:7897906;a(.033*f-.119*p,l+.021,.033*p+.119*f,4344085,-5,-1),a(.033*f+.119*p,l+.021,.033*p-.119*f,5329692,-3,-1),a(.56*d*f-.136*p,l+.031,.56*d*p+.136*f,g,-5,0),a(.56*d*f+.136*p,l+.035,.56*d*p-.136*f,g,-3,0),a(d*f,l-.077,d*p,9209646,-4,1),a(.49*d*f,l+.094,.49*d*p,8223021,-4,0),a(0,l,0,5067811,-4,-1),n.push(u+6,u,u+5,u+5,u,u+2,u+5,u+2,u+4,u+6,u+5,u+1,u+1,u+5,u+3,u+3,u+5,u+4)}for(const[h,l,c]of[[-.012,.811,0],[.012,.811,0],[-.016,.874,.04],[.016,.874,.04],[-.023,.88,.107],[.023,.88,.107]])a(h,l,c,8483884);const r=t.length/3-6;n.push(r,r+1,r+2,r+2,r+1,r+3,r+2,r+3,r+4,r+4,r+3,r+5)}const i=t.length/3;for(const r of[-1,1])for(const h of[-1,1])a(.178*h,.87+.097*r,.11+.057*r,16763668,h,r);return n.push(i,i+1,i+2,i+2,i+1,i+3),dt(t,n,o,s)}function f1(e){const t=new xt({vertexColors:!0,side:nt});return t.onBeforeCompile=o=>{lt(o,e),Rt(o,e,.57),o.uniforms.cropClock=e.lampUniforms.rainClock,o.vertexShader=`uniform float cropClock; varying vec2 blossom; varying float late;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec2 st=instanceMatrix[3].xz;
        late=fract(dot(st,vec2(.4213,.2137)));
        blossom=uv;
        float gust=sin(dot(st,vec2(.79,.24))+cropClock*2.7)+.62*sin(cropClock*3.1+st.y*.26);
        float bend=position.y*position.y;
        transformed.x+=bend*(.047*gust+.16*(late-.5));
        transformed.z+=bend*(.027*gust+.037*late);
      `),o.fragmentShader=`varying vec2 blossom; varying float late;
`+o.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        if(blossom.x< -2.5){
          float side=abs(blossom.x+4.);
          float height=blossom.y;
          float width=1.-pow(abs(height+.15)*.861,1.4);
          float seam=sin(40.*height-17.*side);
          if(side>width*(.96+.037*seam))discard;
          diffuseColor.rgb*=(.88+.12*late+.066*seam+.2*exp(-38.*side));
        }
        if(blossom.x> -1.5){
          float radius=length(blossom);
          float angle=atan(blossom.y,blossom.x);
          float petals=sin(angle*22.+late*4.);
          float edge=.875+.083*petals+.043*sin(angle*11.);
          if(radius>edge)discard;
          vec3 seed=mix(vec3(.073,.035,.008),vec3(.183,.092,.012),smoothstep(.21,.56,radius));
          vec3 rays=mix(vec3(.92,.304,.007),vec3(.997,.68,.052),.43+.23*petals+.34*late);
          vec3 face=mix(seed,rays,smoothstep(.454,.551,radius));
          if(!gl_FrontFacing)face=mix(vec3(.116,.127,.019),rays*.76,smoothstep(.64,.77,radius));
          diffuseColor.rgb=face*(.82+.31*late);
        }
      `).replace("#include <opaque_fragment>",`
        outgoingLight+=diffuseColor.rgb*(blossom.x> -1.5?.22:.083);
        #include <opaque_fragment>
      `)},t}const ji=[[881,1085,-1,36],[1124,1326,1,29],[1459,1644,-1,49],[2368,2477,1,27]],h1=`
  float radius=sqrt(stemCover);
  if(blossom.x> -1.5){
    transformed.y=.87+(transformed.y-.87)*radius;
  }
  transformed.xz*=radius;
  transformed.y*=.87+.13*stemCover;
`;function d1(e,t){return ji.some(([o,s,n,a])=>e>o&&e<s&&t*n>5.63&&t*n<a+2)}function u1(e){const t=ot(555419),o=Io(e,ia(),f1(e),165,32,{cast:!0,taper:h1}),s=e.sunflowers={count:0,clearance:1/0};for(const[n,a,i,r]of ji)for(let h=0;h<r/.7;h++){const l=(6.15+h*.7)*i;for(let c=n+t()*.4;c<a;){const f=e.track.sample(c);if(c+=.46/Math.max(.35,1-l*f.curvature),t()<.14)continue;const{x:p,z:d}=X(f,l+.1*(t()-.5),0,.13*(t()-.5)),u=N(.138*p,.132*d);if(u<.22||h*.7>r-6+2.6*u)continue;const g=e.nearest(p,d);if(g.d<5.96||g.lateral*i<0||Math.abs(g.s-f.s)>15)continue;const m=e.ground(p,d),v=1.135+.62*u+.46*t(),x=.78+.42*t(),w=Q(16774094,.64+.48*t());o.add(p,m-.043,d,0,-.671+(t()-.5)*1.23,0,x,v,x,w)&&(s.count++,s.clearance=Math.min(g.d,s.clearance))}}o.finish(ia(!0))}function p1(){const o=ot(751),s=new Uint8Array(512*256*4);for(let a=0;a<435;a++){const i=444*o()+34,r=256*(.18+.65*(o()+o())*.5),h=12+19*o(),l=o()*it,c=(.55+.45*o())*(.6+.58*a/435)*(.5+r/256);for(let f=-Math.ceil(h);f<=h;f++)for(let p=-Math.ceil(h);p<=h;p++){const d=Math.floor(i+p),u=Math.floor(r+f),g=Math.atan2(f,p)+l,m=Math.hypot(p,f)/h,v=Math.cos(5*g),x=.755+.14*v+.063*Math.cos(2*g)+.034*Math.cos(28*g);if(m>x)continue;const w=v>.976&&m<x*.92,b=c*(.6+.32*m+(w?.34:0)+.17*o()+.15*v),y=(u*512+d)*4;s[y]=Math.min(255,158*b),s[y+1]=Math.min(255,182*b),s[y+2]=Math.min(255,66*b),s[y+3]=255}}const n=new me(s,512,256);return n.colorSpace=Qt,n.generateMipmaps=!0,n.minFilter=Se,n.magFilter=Et,n.needsUpdate=!0,n}function ra(e,t,o,s,n,a,i,r){const h=e.pos.length,l=h/3;for(const[c,f]of[[-1,0],[1,0],[-1,1],[1,1]]){const p=o.clone().addScaledVector(s,n*.5*c);p.y+=f*a,p.x-=s.z*i*f,p.z+=s.x*i*f,e.pos.push(p.x,p.y,p.z);const d=f?1.62:.77;e.col.push(d*r.r,d*r.g,d*r.b),e.uv.push((c+1)*.5,f)}e.idx.push(l,l+1,l+2,l+2,l+1,l+3),Ue(e,t,h,e.pos.length)}const Ee=(e,t)=>e.clone().setY(e.y+t);function m1(e,t,o,s){const{p:n,side:a,width:i,rows:r,begin:h,pitch:l,sections:c}=o,f=e.details,p={pos:[],idx:[],col:[],uv:[]},d=n.heading,u=new K(Math.cos(d)*a,0,Math.sin(d)*a),g=new K(-u.z,0,u.x);for(let v=0;v<r;v++){const x=v*l-i*.5;let w=null;const b=h+1.24*s(),y=v%7===5;for(let M=0;M<=c;M++){const k=X(n,(b+4.3*M)*a,0,x);if(k.y=e.ground(k.x,k.z),w){const z=e.course.panel(w,k,1.51,25+8*s(),783);e.vines.pieces.push(z),f.active=z;const C=(_,S)=>{const P=Ee(_,1.61+.28*s()).addScaledVector(g,.13*s()-.065);f.beam(Ee(_,-.18),P,S,S,Q(12032886,.63+.44*s()))};C(w,M===1?.108:.079),M===c&&C(k,.108);for(const _ of[.72,1.3])f.beam(Ee(w,_),Ee(k,_),.017,.017,6574656);for(let _=0;_<4;_++){if(s()<(y?.19:.035))continue;const S=w.clone().lerp(k,(_+.44+s()*.26)*.25),P=Ee(S,.75).addScaledVector(g,.37*s()-.19);f.beam(Ee(S,-.011),P,.055,.051,4730908);const D=N(S.x*.114,S.z*.089),A=Q(D<.29?13952683:D<.56?16777192:16769944,.87+.68*s()),F=(y?1.21:1.55)*(.79+.44*s()),j=Ee(P,-.491);for(const L of[-1,1])ra(p,z,j.clone().addScaledVector(g,L*.264),u,1.68,F,L*(.17+.28*s()),A);ra(p,z,j,g,1.53,F*.96,.26*(s()-.5),A)}f.active=null}w=k}}const m=new tt(dt(p.pos,p.idx,p.col,p.uv),t);m.name="Vineyard • "+n.s,m.castShadow=m.receiveShadow=m.userData.obstacle=!0,m.layers.enable(pt),Be(m,p),e.put(m,397,!1,92)}function g1(e){const t=ot(18342),o=new xt({vertexColors:!0,map:p1(),alphaTest:.32,side:nt});o.onBeforeCompile=n=>{lt(n,e),Rt(n,e,.57)},o.customProgramCacheKey=()=>"vineyard";const s=[[1910,1,39,13,9],[2096,-1,35,8.6,8],[2104,1,32,8.1,10]].map(([n,a,i,r,h])=>{const l=e.track.sample(n),c=2.69;return{p:l,side:a,rows:i,pitch:c,width:c*(i-1),begin:r,sections:h,u:Math.cos(l.heading),v:Math.sin(l.heading)}});e.vines={pieces:[],inside(n,a,i=0){return s.some(({p:r,side:h,width:l,begin:c,sections:f,u:p,v:d})=>{const u=n-r.x,g=a-r.z;if(Math.abs(u*d-g*p)>l*.5+i+.64)return!1;const m=h*(u*p+g*d);return m>=c-i&&m<=c+f*4.3+.66+i})}};for(const n of s)m1(e,o,n,t)}function x1(e){const t=new At({fog:!0,uniforms:{...zr.clone(Sr.fog),ripples:{value:Ze(e)},windTime:e.lampUniforms?.rainClock||{value:0},sunRay:{value:new K(...Eo(e.track)).normalize()}},vertexShader:`
      varying vec3 shorePosition;
      #include <fog_pars_vertex>
      void main(){
        shorePosition=position;
        vec4 mvPosition=viewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      varying vec3 shorePosition;
      uniform sampler2D ripples;
      uniform float windTime;
      uniform vec3 sunRay;
      #include <fog_pars_fragment>
      void main(){
        vec3 eye=cameraPosition-shorePosition;
        float range=length(eye);
        vec3 view=normalize(eye);
        vec2 st=mat2(.91,.42,-.42,.91)*shorePosition.xz;
        vec2 current=windTime*vec2(.65,.12);
        float wind=texture2D(ripples,(st*vec2(.017,.041)+current*.017)/256.).r;
        vec2 sv=st*vec2(.43,1.56)+current*vec2(.71,.74);
        float chop=texture2D(ripples,sv/256.).r-.5;
        float cross=texture2D(ripples,(sv.yx*vec2(.86,2.4)-current*.54)/256.).r-.5;
        vec3 n=normalize(vec3(cross*.103,1.,chop*.176));
        vec3 reflected=reflect(-view,n);
        float shine=pow(max(0.,dot(reflected,sunRay)),34.);
        float fresnel=pow(1.-clamp(dot(view,n),0.,1.),4.);
        vec3 surface=mix(vec3(.051,.143,.169),vec3(.113,.25,.307),wind);
        surface*=.89+.44*chop+.39*cross;
        surface+=vec3(.151,.244,.301)*fresnel;
        surface+=vec3(1.,.845,.59)*shine*(.82+chop);
        gl_FragColor=vec4(surface,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`}),o=new Lt(8600,8700).rotateX(-Math.PI/2).translate(0,e.waterLevel,-1675);o.computeBoundingSphere();const s=new tt(o,t);s.layers.enable(pt),s.name="Laguna Razim",e.put(s,4700,!0)}function se(e,t,o=310){const s=[],n=[],a=[],i=[],r=[],h=ot(o),l=(g,m,v)=>X(e.track.sample(g),m,v),c=(g,m,v,x)=>{const w=s.length/3;return s.push(g.x,g.y,g.z),a.push(m,v),i.push(x.r,x.g,x.b),w};function f(g,m,v,x,w=1,b=3.6,y=16777215){const M=[g,m,v,x].map(j=>j.isVector3?j:l(...j)),[k,z,C,_]=M,S=h(),P=h(),D=(k.distanceTo(z)+_.distanceTo(C))*.5/b,A=(k.distanceTo(_)+z.distanceTo(C))*.5/b,F=s.length/3;for(const[j,L]of M.entries()){const T=typeof w=="number"?w:w[j];c(L,S+(j===1||j===2?D:0),P+(j>1?A:0),Q(y,T))}n.push(F,F+1,F+2,F,F+2,F+3)}function p(g,m,v=1,x=3.6,w=16777215,b){const y=s.length;f(...g,v,x,w),f(...m.slice().reverse(),v,x,w);for(let M=0;M<4;M++){const k=(M+1)%4;f(g[k],g[M],m[M],m[k],v,x,w)}b&&Ue({parts:r},b,y,s.length)}function d(g,m,v,x,w,b,y,M,k,z){const C=_=>[[_,v,w],[_,x,w],[_,x,b],[_,v,b]];p(C(g),C(m),y,M,k,z)}function u(g,m=221,v=!0){if(!s.length)return;const x=new tt(dt(s,n,i,a),g);return r.length&&Be(x,{parts:r}),x.name=t,x.castShadow=x.receiveShadow=x.userData.obstacle=v,x.layers.enable(pt),x.layers.enable(Vo),e.put(x,m,!1,165),x}return{P:l,vertex:c,quad:f,block:p,slab:d,ix:n,finish:u}}const v1={concrete_layers:"/ground/concrete_layers_diff.webp",old_stone_wall:"/ground/old_stone_wall_diff.webp",marble_cliff_06:"/ground/marble_cliff_06_diff.webp"};function go(e,t="concrete_layers"){const o=new wt({side:nt,roughness:.88,vertexColors:!0,map:e.texture(v1[t]),normalMap:e.texture("/ground/concrete_layers_nor_gl.webp",!0),normalScale:new mt(.65,.65)});return o.onBeforeCompile=s=>{lt(s,e,1.3),Rt(s,e,.61)},o}function b1(e){const[t,o]=e.track.bridge,s=.5*(t+o),{track:n,details:a}=e,i=n.width*.5+1.19,r=ot(7429),h=se(e,"Bicaz • river arch"),l=se(e,"Bicaz • bridge parapets"),c=go(e),f=go(e,"old_stone_wall"),p=i+.427;ni(e,p,i-.875,.147,.45);const d=(g,m,v=0)=>[s-.758*g+(6.96+v)*Math.sin(m),g,-2.81+(2.19+v)*Math.cos(m)],u=(g,m,v)=>[d(g,m,.01),d(g,v,.01),d(g,v,.378),d(g,m,.378)];for(let g=0;g<31;g++){const m=Math.PI*(g/31-.5),v=Math.PI*((g+1)/31-.5);h.quad(d(-p,m),d(p,m),d(p,v),d(-p,v),.21,3.54);for(const x of[-1,1]){const w=x*p,b=d(w,m),y=d(w,v);h.quad(b,y,[y[0],w,-.11],[b[0],w,-.11],[.49,.49,.78,.78],3.16,14605256);const M=k=>u(w+x*k,m+.002,v-.002);l.block(M(.037),M(-.21),.89+.43*r())}}for(const g of[-1,1]){const m=g*p,v=g*i;for(const b of[-1,1]){const[y]=d(m,b*Math.PI/2),M=s+b*12.23;h.quad([y,m,-5.7],[y,m,-.11],[M,m,-.11],[M,m,-5.7],[.24,.71,.67,.26],3.16);const[k]=d(-m,b*Math.PI/2);g===1&&h.quad([y,m,-5.7],[k,-m,-5.7],[k,-m,-2.81],[y,m,-2.81],.43,3.04)}const x=9,w=(o-t+2)/x;for(let b=0;b<=x;b++){const y=t-1+b*w,M=n.sample(y),k=b===0||b===x,z=k?.24:.138,C=k?1.136:1.021,_=v+g*z,S=e.course?.box(X(M,_,.083),2*z,2*z,C+.017,M.heading,"stone",k?0:189,k?0:19700);S&&!k&&(S.railFace=2),l.slab(y-z,y+z,_-z,_+z,.083,C,1.14+.26*r(),2.13,16777215,S),l.slab(y-z-.03,y+z+.03,_-z-.026,_+z+.026,C,C+.1,.87,2.13,16777215,S),a.active=S;const P=(j,L,T,R,U,B)=>a.box(X(M,_,L,j),T,R,U,M.heading,B);if(k)for(let j=0;j<5;j++){const L=y+(b?1:-1)*(z+.009),T=.202+j*.146,R=(U,B)=>X(n.sample(L),_+U*g,B);a.face(R(-.19,T),R(.19,T+.126),R(.19,T+.272),R(-.19,T+.146),j%2?3684145:15790295)}else P(-z-.009,.87,.146,.11,.025,4341302),P(-z-.03,.87,.119,.076,.018,g===1?12794137:14803151);if(a.active=null,b===x)break;l.slab(y,y+w-.009,g*(i-.83),g*(i+.467),-.19,.146,.86+.18*r()),l.slab(y,y+w-.009,g*(i-.875),g*(i-.83),-.09,.147,1.53,2.66,b%2?6973540:16381665);const D=n.sample(y+z),A=n.sample(y+w-(b===x-1?.24:.138)),F=(j,L)=>X(j,v+g*.14,L);a.active=e.course?.panel(F(D,.407),F(A,.407),.476,67,9150,"steel"),a.active&&(a.active.railFace=3);for(const j of[.46,.824]){const L=F(D,j),T=F(A,j);a.beam(L,T,.096,.083,Q(4740179,.88+.33*r())),P(z+.039,j,.17,.147,.072,5128500),P(z+.046,j,.317,.055,.039,3683888)}a.active=null}}l.slab(t-.93,o+.93,-p,p,-.22,-.063,.61),h.finish(f,253),l.finish(c,274);for(const[g,m,v]of y1){const x=se(e,"Bicaz • wall "+g,g),w=se(e,"Bicaz • coping "+g,g+1),b=Math.ceil((m-g)/1.56),y=v*(n.width/2+.92);for(let M=0;M<b;M++){const k=et(g,m,M/b),z=et(g,m,(M+1)/b)-.022,C=n.sample(.5*(k+z)),_=M===0||M===b-1,S=.64+.24*r(),P=(_?.278:.414)+.05*r(),D=e.course?.box(X(C,y,-.084),.466,z-k,P+.187,C.heading,"stone",396,14600);x.slab(k,z,y-.222,y+.222,-.221,P,S,2.42,14604747,D),w.slab(k-.007,z+.007,y-.246,y+.246,P,P+.084,1.37*S,1.89,14933703,D),(M%5===1||_)&&P>.29&&(a.active=D,a.box(X(C,y-v*.228,P-.078),.038,.106,.166,C.heading,3749419),a.box(X(C,y-v*.25,P-.078),.015,.071,.133,C.heading,v>0?12074017:15131081),a.active=null)}x.finish(f,231),w.finish(c,231)}}const y1=[[1182,1253,1],[1282,1337,1],[1354,1439,1],[1447,1506,1],[1523,1627,1],[1657,1741,1],[1776,1836,1],[1840,1898,1],[2021,2103,-1],[2114,2171,-1],[2194,2296,-1],[2331,2363,-1],[2370,2474,-1],[2516,2620,-1],[2633,2686,-1],[2736,2782,-1],[2794,2847,-1]];function Fi(e){const t=new wt({vertexColors:!0,side:nt,roughness:.89,metalness:0,map:e.texture("/ground/marble_cliff_06_diff.webp"),normalMap:e.texture("/ground/marble_cliff_06_nor_gl.webp",!0),normalScale:new mt(.94,.94)}),o={cracks:{value:e.texture("/ground/marble_cliff_01_diff.webp")},seams:{value:e.texture("/ground/marble_cliff_01_nor_gl.webp",!0)},lichen:{value:e.texture("/ground/mossy_rock_diff.webp")},stonePatch:{value:Ze(e)}};return t.onBeforeCompile=s=>{lt(s,e,1.2),Rt(s,e,.57),Object.assign(s.uniforms,o),s.fragmentShader=`
      uniform sampler2D cracks,seams,lichen,stonePatch;
      float strat(vec2 p){
        vec2 i=floor(p),f=fract(p);
        return texture2D(stonePatch,(i+.5+f*f*(3.-2.*f))/256.).r;
      }
    `+s.fragmentShader.replace("#include <map_fragment>",`
        vec2 m=vMapUv;
        float f=strat(m*vec2(1.43,.93));
        float calcium=strat(m*vec2(4.3,.76));
        vec2 alternate=mat2(.997,.073,-.073,.997)*m*1.89+vec2(.31, .76);
        float fine=smoothstep(.12,.87,f+.22*calcium-.12);
        vec3 base=mix(texture2D(map,m).rgb,texture2D(cracks,alternate).rgb,fine);
        float luma=dot(base,vec3(.27,.58,.15));
        float oxide=smoothstep(.51,.91,strat(m*vec2(1.32,2.38)+.47)+.12*calcium);
        float trickle=strat(m*vec2(18.,.65)+vec2(.09*f,0.));
        float streak=.48*trickle+.52*calcium;
        vec3 limestone=mix(vec3(luma)*vec3(.94,.962,1.),base,.092+.67*oxide);
        vec3 organic=texture2D(lichen,vec2(-1.48,1.51)*m+.3).rgb;
        float growth=smoothstep(.62,.95,streak+.17*(1.-f));
        limestone=mix(limestone,organic*vec3(.58,.68,.44),.76*growth);
        float damp=smoothstep(.44,.9,.61*streak+.39*strat(m*vec2(.58,2.67)));
        diffuseColor.rgb*=limestone*(1.12-.69*damp);
      `).replace("#include <normal_fragment_maps>",`
        vec3 nRock=mix(texture2D(normalMap,vNormalMapUv).xyz,texture2D(seams,alternate).xyz,fine)*2.-1.;
        nRock.xy*=normalScale;
        normal=normalize(tbn*nRock);
      `)},t}const Is=e=>1-2*Math.abs(.5-e),Yo=[-3.68,-1.62,-.52,.07,.63,1.08,1.94,2.76,3.54,4.14,4.83,5.96,7.44,9.1,10.8,13.55,16.3,18.64,21.4,25.9,30.1,35.9,41.9,47.8,54,62,70,78,87,97,111,126,150];function w1(e){const t=Fi(e),o=e.track,s=ot(2474),n=e.ledges=[],a=e.rockFeet=[];for(const i of _r){const[r,h,l,c,f,p]=i,d=Math.ceil((h-r)/(c<9?.77:1.43)),u=Yo.findIndex(_=>_>=f*1.245),g=u+4,m=[],v=[],x=[],w=[],b=[],y=.74+.48*s(),M=10*s(),k=10*s(),z=l<0;for(let _=0;_<=d;_++){const S=et(r,h,_/d),P=o.sample(S),D=Cr(S,i),A=Pr(S,i),F=v.length/3,j=Math.sin(.039*S)*.14+l*.173,L=.82+.48*N(.061*S,.87),T=1.77*N(.097*S,-9.6)-.74,R=e.ground(P.x+l*D*Math.cos(P.heading),P.z+l*D*Math.sin(P.heading)),U=at(R-P.y,-6,9),B=$(2,11,A);let I=null;for(let q=0;q<g;q++){const G=q>u,E=Math.min(1,Math.max(0,Yo[Math.min(q,u)]/Yo[u])),V=q<4?Yo[q]:A*E,W=U+V,H=S+.247*W*l,O=Is(N(H*.092,W*.041+k)),Y=Is(N(H*.267,W*.086+k)),J=W+.18*S+.51*O,st=Is(N(S*.038,J*.299)),Z=N(.0395*S,.083*W),ft=N(.66*W,.68*S)-.5,ct=$(.52,.92,st)*.94+.23*Y,zt=at((W+3)*.07);let gt=D+(.43*ct+.46*Y-.27)*L+ft*.17+.31*(Z-.5);gt+=p*Math.max(0,V-4.1)*(.51+1.07*Z),gt+=zt*B*(O*2.35+Y*1.35+.75*st-2.27)*at(V*.14,.12,3.7),gt-=$(2.42,5.33,V)*(1-$(5.52,10,V))*T,gt=Math.max(V>3.6?3.4:4.39,gt);const St=Math.abs(P.curvature);St>.017&&l*P.curvature>0&&(gt=Math.min(gt,Math.max(D+.2,.88/St)));let kt=W+Math.min(1,Math.max(0,V*.24))*(.45*(st-.5)+.39*ft+1.58*(O-.5));if(G){const bt=q-u;gt=I.offset+[0,1.86,5.6,8.2][bt],kt=I.rise-(bt===3?A+12:bt*.89)}const Mt=G?I.drift:at(V*.091,.22,1)*(.75*(Y-.5)+.15*ft),vt=X(P,l*gt,0,Mt);if(vt.y=P.y+kt,q===u&&(I={offset:gt,rise:kt,drift:Mt}),q===5&&(m[_]=vt,_%5===0&&a.push({x:vt.x,z:vt.z,top:A})),G&&q===u+1&&A>12&&s()<.35){const bt=e.nearest(vt.x,vt.z);bt.d>8&&vt.y>bt.y+6&&n.push({x:vt.x,z:vt.z,y:vt.y-1.6,h:3.3+s()*8.6})}v.push(vt.x,vt.y,vt.z);const te=at($(-.3,4.5,V)*.47+.53),Bt=(.75+.42*O-.21*ct+.28*Z)*y*te,ge=N(S*.094,W*.04)*.22;if(b.push(Bt*(.88+ge),Bt*.989,Bt*(1.09-ge)),x.push(M+(.123*S+j*kt*.095),k+(.123*vt.y-.032*S+.11*O)),_&&q){const bt=F+q,Ut=bt-g;z?w.push(Ut-1,bt-1,bt,Ut-1,bt,Ut):w.push(Ut-1,bt,bt-1,Ut-1,Ut,bt)}}}for(const _ of[0,d]){const S=v.length/3,P=o.sample(_===0?r:h);for(let A=0;A<g;A++){const F=3*(_*g+A),j=v[F],L=v[F+1],T=v[F+2],R=(j-P.x)*Math.cos(P.heading)+(T-P.z)*Math.sin(P.heading);v.push(j,L,T),x.push(M+R*.123,k+L*.123),b.push(b[F],b[F+1],b[F+2])}const D=S+g-1;for(let A=1;A<g-1;A++)_===0===z?w.push(D,S+A-1,S+A):w.push(D,S+A,S+A-1)}const C=new tt(dt(v,w,b,x),t);if(C.name="Hășmaș • limestone "+r,C.castShadow=C.receiveShadow=C.userData.rockShadow=C.userData.obstacle=!0,C.layers.enable(pt),C.layers.enable(Vo),e.put(C,812,!1,290),e.course)for(let _=2;_<=d+1;_+=2){const S=m[_-2],P=m[Math.min(d,_)],D=P.clone().sub(S),A=S.clone().lerp(P,.5);A.y=Math.min(S.y,P.y)-4.5,e.course.box(A,.65+Math.hypot(D.x,D.z),.43,Math.max(8,f*.84),Math.atan2(D.z,D.x),"rock")}}}const le=4.05,Ge=1.81,M1=3.59,rs=(e,t=0)=>[(le+t)*Math.sin(e),Ge+(M1+t)*Math.cos(e)];function k1(e){const[t,o]=e.track.gallery,s=e.track.sample(t),n=e.track.sample(o),a=new Ct().makeRotationY(-s.heading);a.setPosition(s.x,s.y,s.z).invert();const i=go(e,"marble_cliff_06");return i.normalMap=e.texture("/ground/marble_cliff_06_nor_gl.webp",!0),i.normalScale.set(.9,.9),i.onBeforeCompile=r=>{lt(r,e,1.43),r.uniforms.bore={value:a},r.uniforms.boreGrade={value:new mt(o-t,(n.y-s.y)/(o-t))},r.fragmentShader=`uniform mat4 bore; uniform vec2 boreGrade;
`+r.fragmentShader.replace("vec3 vLamp=",`
        vec3 pBore=(bore*vec4(worldUnderLamp,1.)).xyz;
        float metres=-pBore.z;
        float e=max(0.,min(metres,boreGrade.x-metres));
        float spacing=boreGrade.x/6.;
        float row=metres/spacing;
        float signRow=1.-2.*mod(floor(row),2.);
        vec3 toBulb=vec3(pBore.x-3.75*signRow,pBore.y-metres*boreGrade.y-3.,spacing*(fract(row)-.5));
        float pool=1./(1.+dot(toBulb,toBulb)*.57);
        float sky=.029+.77/(1.+.096*e*e);
        outgoingLight=outgoingLight*sky+diffuseColor.rgb*vec3(1.,.51,.19)*pool*1.24;
        vec3 vLamp=`)},i}function z1(e){const[t,o]=e.track.gallery,s=se(e,"Bicaz • rock vault"),n=Math.ceil((o-t)*1.62),a=[[-le,-.46],[-le,.67],[-le,1.21]];for(let c=0;c<=32;c++)a.push(rs((c/32-.5)*Math.PI));a.push([le,1.21],[le,.67],[le,-.46]);const i=a.length;for(let c=0;c<=n;c++){const f=et(t,o,c/n),p=e.track.sample(f),d=$(.98,3.8,Math.min(f-t,o-f));let u=0;for(let g=0;g<i;g++){const[m,v]=a[g];g&&(u+=Math.hypot(m-a[g-1][0],v-a[g-1][1]));const x=N(f*.69,u*1.37),w=N(f*.4+g*.023,3),b=d*(.034*N(f*.37,g*.41)+.012*x-.022),y=X(p,m*(1+b),v+Math.max(0,v-Ge)*b),M=s.vertex(y,f*.169,.169*u,Q(13158079,(.88+.34*x-.34*w)*(.48+.52*$(0,1.6,v))));c&&g&&s.ix.push(M-i-1,M-i,M,M-i-1,M,M-1)}}const r=se(e,"Bicaz • drainage"),h=e.details;for(const c of[-1,1])for(let f=0;f<34;f++){const p=t+f*2,d=e.track.sample(p+1),u=.065+.82*(1-$(.2,8,Math.min(p-t+1,o-p-1)));r.slab(p,p+1.984,c*3.86,c*4.29,-.16,.122,u),r.quad([p,c*3.855,0],[p+1.98,c*3.855,0],[p+1.98,c*3.855,.109],[p,c*3.855,.109],u*(f%2?.24:1.75)),e.course?.box(X(d,c*4.31,-.34),.9,2.025,4.14,d.heading,"rock"),h.beam(X(d,c*3.82,2.64,-1.02),X(d,c*3.82,2.64,1.01),.045,.043,2631464),f%3===0&&(h.box(X(d,c*3.98,.51),.21,.195,.055,d.heading,1315608),h.box(X(d,c*3.955,.51,-.034),.103,.14,.015,d.heading,c>0?14896919:14803151))}const l=se(e,"Bicaz • amber glass");for(let c=0;c<6;c++){const f=(c%2?-1:1)*3.68,p=et(t,o,(c+.5)/6),d=e.track.sample(p);h.box(X(d,f,3.14),.44,.17,.97,d.heading,2499879),h.box(X(d,f*1.04,2.89),.061,.47,.064,d.heading,4078130),l.slab(p-.365,p+.365,f-.164,f+.164,2.986,3.07,1,1,16755796);for(let u=-2;u<=2;u++)h.box(X(d,f,2.982,u*.156),.35,.016,.018,d.heading,4143405)}l.finish(new ne({vertexColors:!0,color:new ht(4,4,4)}),165,!1),s.finish(k1(e),195),r.finish(go(e),158)}function ca(e,t,o,s,n){const a=ot(847+Math.round(t)),i=(r,h,l)=>[t+o*l,...rs(r,h)];for(let r=0;r<31;r++){const h=(r/31-.5)*Math.PI,l=((r+1)/31-.5)*Math.PI;s.quad(i(h,0,0),i(l,0,0),[t,rs(l,1.22)[0],7.04],[t,rs(h,1.22)[0],7.04],[.67,.67,.91,.91],2.92);const c=r===15,f=c?-.216:-.15-.032*a(),p=d=>[i(h+.002,0,d),i(l-.002,0,d),i(l-.002,c?.669:.53,d),i(h+.002,c?.669:.53,d)];n.block(p(f),p(.22),1.12+.51*a(),2.85,16183260)}n.slab(t-o*.237,t+o*.21,-5.7,5.7,6.83,7.17,1.34),n.slab(t-o*.294,t+o*.23,-5.8,5.8,7.17,7.292,.94);for(const r of[-1,1]){const h=r*le;s.quad([t,h,-.49],[t,r*5.27,-.49],[t,r*5.27,Ge],[t,h,Ge],[.39,.53,.97,.79],3.1),s.quad([t,h,Ge],[t,r*5.27,Ge],[t,r*5.27,7.04],[t,r*5.26,7.04],.74,3.1);const l=t-o*3.37;s.quad([t,r*5.25,-.6],[l,r*8,-.6],[l,r*8,2.7],[t,r*5.25,7.04],[.34,.37,.77,.94],3.5);for(let f=0;f<5;f++){const p=f*.403-.17;n.slab(t-o*.163,t+o*.22,h,r*(le+.538),p,p+.391,1.11+.53*a())}n.slab(t-o*.201,t+o*.16,h,r*(le+.621),1.698,Ge,1.72);const c=t-o*.194;for(let f=0;f<6;f++){const p=.14+.218*f;e.details.face(...[[c,r*4.13,p],[c,r*4.48,p+.19],[c,r*4.48,p+.408],[c,r*4.13,p+.218]].map(d=>n.P(...d)),f%2===0?2105373:15920857)}}}function S1(e){const[t,o]=e.track.gallery,s=se(e,"Bicaz • tunnel spur"),n=ot(2558),a=42;for(let i=0;i<=76;i++){const r=et(t,o,i/76),h=$(0,12,Math.min(r-t,o-r));for(let l=0;l<=a;l++){const c=et(-21,21,l/a),f=i<20?1:-1,p=i===0||i===76?0:Math.min(1,Math.min(i,76-i)*.32),d=N(.099*r,.093*c),u=6.72+p*(8+9*d)+h*(5.17+12.6*d+4.18*N(.327*r,c*.298)),g=s.P(r+f*(.11-.97*p+1.77*p*N(c*.33,r*.241)),c,u);h>.39&&n()<.131&&e.ledges.push({x:g.x,z:g.z,y:g.y-2.17,h:5.25+n()*9});const m=s.vertex(g,(c+.24*u)*.128,(u*.8+r*.742)*.128,Q(15592417,.63+.55*N(c*.37,r*.089)));i&&l&&s.ix.push(m-a-2,m-a-1,m,m-a-2,m,m-1)}}s.finish(Fi(e),518).userData.rockShadow=!0}function _1(e,t){const o=se(e,"Bicaz • distance markers"),s=ot(7677),n=-e.track.width/2-.952;for(let a=0;a<14;a++){const i=238+a*6.28,r=e.track.sample(i),h=e.course?.box(X(r,n),.38,.36,.78,r.heading,"stone",132,4650),l=(f,p)=>[[i-p,n-p,f],[i+p,n-p,f],[i+p,n+p,f],[i-p,n+p,f]],c=1.19+s()*.52;o.block(l(-.24,.232),l(.715,.168),c,1.7,16248537,h),o.block(l(.715,.169),l(.779,.128),c*.93,1.7,16775132,h)}o.finish(t,236)}function C1(e){const[t,o]=e.track.gallery,s=se(e,"Bicaz • portal walls"),n=se(e,"Bicaz • arch stones"),a=go(e);z1(e),ca(e,t,1,s,n),ca(e,o,-1,s,n),S1(e),s.finish(go(e,"old_stone_wall"),351),n.finish(a,328),_1(e,a)}const Nt="#f2ecd8",Ne="#1b1b1b",Ce="#aa201b",Xo="#123658",P1="#e6ac2a",la=["#184889","#f3be2b","#bf2b20"],Ti={start:[0,0,2048,236],finish:[0,236,2048,236],dacia:[0,472,1024,236],route:[1024,472,1024,236],flag:[0,708,475,316],stop:[475,708,316,316],go:[791,708,316,316],warning:[1107,708,316,316],ribbon:[1423,708,625,72],club:[1423,780,625,244]};function A1(e){return globalThis.document?.createElement?Ie(2048,1024,t=>{const o=(d,u,g,m,v)=>{t.fillStyle=v,t.fillRect(d,u,g,m)},s=ot(13401);function n(d,u,g,m,v,x=Ne,w='bold 144px "Barlow Condensed", Arial'){t.save(),t.font=w;const b=t.measureText(d);t.textBaseline="alphabetic",t.translate(u,g),t.scale(m/b.width,v/(b.actualBoundingBoxAscent||113)),t.fillStyle=x,t.fillText(d,0,0),t.restore()}function a(d,u,g,m,v,x){for(let w=0;w<x;w++)for(let b=0;b<v;b++)(b+w)%2===0&&o(d+g*b/v,u+m*w/x,g/v+.6,m/x+.6,Ne)}function i(d,u,g){const[m,v,x,w]=Ti[d];t.save(),t.translate(m,v),t.beginPath(),t.rect(0,0,x,w),t.clip(),o(0,0,x,w,u),g(x,w),t.strokeStyle="#2d210f69",t.lineWidth=2,t.strokeRect(4,4,x-8,w-8),t.strokeStyle="#ffffff86",t.strokeRect(7,7,x-14,w-14),t.strokeStyle="#432e1b70",t.lineWidth=1.6,t.setLineDash([6,3]),t.strokeRect(12,12,x-24,w-24),t.restore()}const r='400 134px "Archivo Black", Arial',h=!!e.andes,l=h?"BOGOTÁ":"DACIA",c=h?"RALLY":"RALIUL",f=e.id.startsWith("rally-")?"FRAILEJONES":h?"CIRCUNVALAR":"CARPAȚILOR",p=(e.sign||e.name).toLocaleUpperCase("ro-RO");for(const d of[!1,!0])i(d?"finish":"start",Nt,(u,g)=>{o(18,18,462,g-36,Xo),n(l,46,155,405,85,Nt,r),la.forEach((m,v)=>o(29+v*146,g-38,147,10,m));for(const m of[515,1443])a(m,28,90,180,2,4);n(h?d?"META":"SALIDA":d?"SOSIRE":"START",686,190,676,147,Ne,r),o(u-480,23,448,11,Ce),n(c,u-460,101,395,56,Ce,r),n(f,u-468,180,415,63,Ne),o(u-480,205,448,9,Ce);for(const m of[19,u-19])for(const v of[20,g-20])t.fillStyle="#95663e",t.beginPath(),t.arc(m,v,8,0,Math.PI*2),t.fill(),t.fillStyle="#31231a",t.beginPath(),t.arc(m,v,5,0,Math.PI*2),t.fill()});i("dacia",Xo,()=>{n(l,164,165,696,113,Nt,r),o(39,194,949,12,Nt),o(39,24,949,11,Nt)}),i("route",Nt,()=>{o(21,22,989,12,Ce),n(c,68,128,255,68,Ce,r),n(f,363,128,591,67,Xo,r),o(68,164,894,6,Ce),o(68,184,898,10,Xo)}),i("club",Nt,()=>{o(14,15,597,211,Ce),n("P.S. "+e.number,160,84,301,52,Nt,r),n(p,33,185,550,78,Nt)}),h?i("flag",Nt,(d,u)=>{o(0,0,d,u*.5+1,"#fcd116"),o(0,u*.5,d,u*.25+1,"#003893"),o(0,u*.75,d,u*.25+1,"#ce1126")}):i("flag",Nt,(d,u)=>la.forEach((g,m)=>o(Math.floor(m*d/3),0,d/3+1,u,g)));for(const d of["stop","go","warning"])i(d,Nt,()=>{t.beginPath(),t.arc(158,158,135,0,2*Math.PI),t.fillStyle=d==="warning"?P1:"#ce311e",t.fill(),t.strokeStyle=Ne,t.lineWidth=6,t.stroke(),t.translate(88,78),t.rotate(-.08),o(0,-5,9,174,Ne),d==="go"?o(5,0,135,89,Ne):(o(5,0,135,90,"#fff6de"),a(5,0,135,90,6,4),t.strokeRect(5,0,135,90))});i("ribbon",Nt,(d,u)=>{t.transform(1,0,-.52,1,18,0);for(let g=0;g<4;g++)o(d*g/4,0,d/8,u,Ce)});for(let d=0;d<20690;d++){const u=s()<.52;t.globalAlpha=s()**2*.23,o(s()*2048,s()*1024,1+s()**5*17,.6+s()*2.5,u?Nt:"#543e2a")}t.globalAlpha=1},!1):null}function D1(e){const t=e.texture("/ground/canvas.webp",!0),o=new wt({map:A1(e.track),roughness:.89,side:nt,vertexColors:!0});return o.onBeforeCompile=s=>{lt(s,e,1.22),s.uniforms.weave={value:t},s.vertexShader=`attribute vec2 reverseInk;varying vec2 verso;
`+s.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
         verso=reverseInk;`),s.fragmentShader=`uniform sampler2D weave;varying vec2 verso;
`+s.fragmentShader.replace("#include <map_fragment>",`
        vec2 st=gl_FrontFacing?vMapUv:verso;
        vec3 printColour=texture2D(map,st).rgb;
        float fibre=texture2D(weave,st*vec2(19.,9.5)).r;
        diffuseColor.rgb*=printColour*(.72+.57*fibre);
      `).replace("#include <opaque_fragment>",`
        outgoingLight+=diffuseColor.rgb*.109;
        #include <opaque_fragment>
      `)},o}class j1{constructor(t,o,s){this.w=t,this.material=o,this.pos=[],this.uv=[],this.idx=[],this.col=[],this.back=[],this.panels=[],this.seed=s}put(t,o,s,n,{cols:a=18,rows:i=4,sag:r=0,luff:h=0,fly:l=!1,motion:c=0,plain:f=!1}={}){const p=this.pos.length/3,d=s.x-o.x,u=s.z-o.z,g=Math.hypot(d,u),m=-u/g,v=d/g,[x,w,b,y]=Ti[t],M=this.seed+(o.x+o.z*.7)*.612,k=t==="flag"?.09:.18,z=c>0,C=[];for(let _=0;_<=a;_++){const S=_/a,P=(x+5+S*(b-10))/2048,D=(x+b-5-S*(b-10))/2048,A=4*S*(1-S),F=l?S*S:A;for(let j=0;j<=i;j++){const L=j/i,T=1-(w+y-4-L*(y-8))/1024,R=4*L*(1-L),U=3.1*S+M,B=.46*Math.sin(S*54+L*1.23+M)+.39*Math.sin(119*S-L*2.83)+.23*Math.sin(199*S-L*1.78),I=h*(.15+.85*R)*B*A,q=(.5+.5*R)*Math.sin(M+S*7)*A*.34*h,G=o.x+S*d+(I+q)*m,E=o.y+(s.y-o.y)*S+L*n-F*r+.007*B*A,V=o.z+S*u+(I+q)*v,W=1-k*(.36+.69*N(S*14,L*2+M))*(1.17-.6*L),H=f?1:1-.23*(1-Math.abs(B))*A,O=W*H;if(this.pos.push(G,E,V),this.col.push(O,O*.977,O*.94),this.uv.push(P,T),this.back.push(t==="flag"||t==="ribbon"?P:D,T),z&&C.push({px:G,py:E,pz:V,alpha:U,u:S,v:L,belly:R,ripple:I,span:A,fall:F}),_>0&&j>0){const Y=p+_*(i+1)+j;this.idx.push(Y-i-2,Y-1,Y-i-1,Y-1,Y,Y-i-1)}}}z&&this.panels.push({base:p,folds:C,nx:m,nz:v,dx:d,dz:u,fly:l,phase:M,motion:c})}bake(){const t=this.geometry=dt(this.pos,this.idx,this.col,this.uv);t.setAttribute("reverseInk",new yt(this.back,2)),t.attributes.normal.setUsage(Zt),t.attributes.position.setUsage(Zt),t.boundingSphere.radius+=1;const o=new tt(t,this.material);return o.name="Course flags and timing banners",o.castShadow=o.receiveShadow=o.userData.obstacle=!0,o.layers.enable(pt),this.w.put(o,324,!0),this.update(0),this.pos=this.idx=this.uv=this.back=this.col=null,o}update(t){if(this.last===t)return;this.last=t;const o=this.geometry.attributes.position,s=this.w.climate.wind,n=t*(1.7+.61*s),a=Math.sin(.73*t+this.seed)*.24+.17*Math.sin(1.71*t);for(const{base:i,folds:r,nx:h,nz:l,dx:c,dz:f,fly:p,phase:d,motion:u}of this.panels){let g=i;for(const{px:m,py:v,pz:x,alpha:w,u:b,v:y,belly:M,span:k,fall:z}of r){const C=Math.sin(w+b*2.4-n),_=Math.sin(11.13*b-n*2+d+y*.78),S=Math.sin(21*b+d-3.54*n+y*1.91),P=p?b:k,D=p?.96:.44+.36*M+.2*(1-y),A=u*P*D,F=A*((.56+a)*C+.32*_+.106*S+(p?.5:.23)),j=A*(.41*C+.21*_+.087*S),L=p?(1.07-.43*a+.37*_)*.084*z:0;o.setXYZ(g++,m+h*F-c*L,v+j,x+l*F-f*L)}}o.needsUpdate=!0,this.geometry.computeVertexNormals()}}function F1(e){const t=new wt({map:e.texture("/ground/straw.webp"),roughness:.96,normalMap:e.texture("/ground/straw_nor.webp",!0),vertexColors:!0,side:nt});return t.normalScale.setScalar(.91),t.onBeforeCompile=o=>lt(o,e,1.3),t}function T1(e,t,o){const s=[],n=[],a=[],i=[],r={},h={p:[],indices:[],col:[]},l=new Ar(.58,.404,1.04,2,.079),{position:c,uv:f,normal:p}=l.attributes,d=ot(9941+Math.round(o));function u(m,v,x=1,w=0){const b=X(m,v);b.y=e.ground(b.x,b.z)-.038;const y={...m,heading:m.heading+w,bank:0},M=s.length,k=h.p.length,z=e.course?.box(b,.58,1.04,x*.398,y.heading,"bale",22*x,113*x);e.details.active=z;const C=(_,S,P)=>X(y,_,S,P);for(let _=0;_<x;_++){const S=s.length/3,P=w+(d()-.5)*.084,D=b.x+(d()-.5)*.037,A=b.z+(d()-.5)*.037,F=b.y+.202+_*.394,j=d(),L=d(),T=.81+.32*d(),R=(d()-.5)*.048;Object.assign(y,{heading:m.heading+P,x:D,y:F,z:A});const U=B=>Math.max(0,1-Math.abs(Math.abs(B)-.284)/.073);for(let B=0;B<c.count;B++){const I=c.getX(B),q=c.getY(B),G=c.getZ(B),E=N((I+j)*13+G*4.77,(G+L)*6+q*12)-.5,V=U(G),W=1+E*.12-.061*V,H=C(I*W,q*W+R*I,-G),O=T*(.96+.21*E+.21*q-.13*V)*(_===0?.81+.91*q:1)*(_<x-1?.89-.4*q:1);s.push(H.x,H.y,H.z);const Y=Math.abs(p.getZ(B))>.56;a.push(j+f.getX(B)*(Y?.76:1.04),L+.46*f.getY(B)),i.push(O*1.03,O,O*.82),n.push(S+B)}for(const B of[-.284,.284]){const I=T>.91?9663044:5917489;for(const q of[-1,1])e.details.beam(C(q*.279,-.143,B),C(q*.279,.143,B),.012,.013,I),e.details.beam(C(q*.279,.144,B),C(q*.228,.195,B),.013,.014,I),e.details.beam(C(q*.279,-.144,B),C(q*.228,-.195,B),.013,.014,I);e.details.beam(C(-.23,.196,B),C(.23,.196,B),.012,.013,I)}for(let B=0;B<123;B++){const I=d()>.5?1:-1,q=d()<.61,G=q?(d()-.5)*.53:I*.254,E=(d()-.5)*.357,V=q?I*.49:(d()-.5)*.93,W=.054+d()**2*.136,H=C(G,E,V),O=C(G+.12*(d()-.5),E+.116*(d()-.57),V+I*W),Y=h.p.length/3,J=(.48+1.02*d())*T,st=Q(12817746,J);h.p.push(...H,H.x+.004,H.y+.005,H.z,...O),h.col.push(...st,...st,...st.multiplyScalar(1.11)),h.indices.push(Y,Y+1,Y+2)}}Ue(r,z,M,s.length),Ue(h,z,k,h.p.length),e.details.active=null}function g(){l.dispose();const m=new tt(dt(s,n,i,a),t);Be(m,r),m.name="Bound straw",m.castShadow=m.receiveShadow=!0,m.layers.enable(pt),e.put(m,168);const v=new tt(dt(h.p,h.indices,h.col),new xt({vertexColors:!0,side:nt}));Be(v,h),v.receiveShadow=!0,e.put(v,33)}return{stack:u,finish:g}}const L1=(e,t)=>e.edge?Math.max(e.edge(t,-1),e.edge(t,1)):e.width*.5;function R1(e,t,o){const s=L1(e.track,t),n=[],a=[],i=[],r=o?24:1,h=o?2:1,l=s*2/r,c=o?3:84,f=o?l:.134;for(let u=0;u<r;u++)for(let g=0;g<h;g++){const m=(u+g)%2;for(let v=0;v<=c;v++){const x=(u+v/c)*l-s,w=n.length/3;for(let b=0;b<2;b++){const y=t+f*(g+b-h*.5),M=e.andes?ai(x):Bo(x,y,s,e.gravel),k=X(e.track.sample(y),x,M+.005);n.push(k.x,k.y,k.z);const z=.54+.35*N(x*8,y*16);a.push(...Q(m?1644820:15328979,z))}v&&i.push(w-2,w,w-1,w-1,w,w+1)}}const p=new xt({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});p.onBeforeCompile=u=>lt(u,e,1.3);const d=new tt(dt(n,i,a),p);d.name=o?"Finish line":"Starting line",d.receiveShadow=!0,e.put(d,146)}function B1(e){const{track:t,details:o}=e,{circuit:s}=t,n=D1(e),a=F1(e),i=[],r=(l,c,f=0)=>{const p=X(t.sample(l),c);return p.y=e.ground(p.x,p.z)+f,p},h=(l,c,f=.012)=>e.cables?.run([l,c],f);for(const l of s?[!0]:[!1,!0]){let k=function(z,C,_,S=.735,P=1.35){const D=C*((t.edge?.(z,C)??d(C))+1.398);if(u(z,D))return;const A=t.sample(z),F=r(z,D,P),j=new K(Math.cos(A.heading),0,Math.sin(A.heading)),L=new K(Math.sin(A.heading),0,-Math.cos(A.heading));o.beam(r(z,D,-.13),F,.061,.071,5982262);const T=F.clone().addScaledVector(eo,-S*.5).addScaledVector(L,-.047);o.box(T,S+.036,S+.036,.031,A.heading,4537904);const R=T.clone().addScaledVector(eo,-S*.5).addScaledVector(L,-.02);m.put(_,R.clone().addScaledVector(j,-S*.5),R.clone().addScaledVector(j,S*.5),S,{cols:1,rows:1,plain:!0})};const c=s?0:l?t.length:9,f=t.sample(c),p=[-1,1].map(z=>t.edge?.(c,z)??t.width*.5),d=z=>p[z<0?0:1],u=(z,C)=>{const _=X(t.sample(z),C);return!!e.survey?.traffic?.(_.x,_.z)},g=z=>u(c,z*(d(z)+1.236))||u(c,z*(d(z)+.7))?.48:1.236,m=new j1(e,n,c*.015),v=T1(e,a,c);i.push({cloth:m,s:c});const x=(z,C,_=0)=>X(f,z,C,_),w=z=>d(z)+g(z),b=z=>w(z)-.15,y=4.64,M=1.04;m.put(l?"finish":"start",x(-b(-1),y-M),x(b(1),y-M),M,{cols:91,rows:10,sag:.248,luff:.051,motion:.126});for(const z of[-1,1]){const C=b(z),_=d(z),S=g(z)<1,P=z*w(z),D=z*.035,A=(U,B=0)=>x(P+U*D*.3,U,B);e.course?.post(A(0),.085,4.87,"timber");for(let U=0;U<18;U++){const I=U*.29-.25,q=U<8?U%2?11021601:15261385:U%2?9667185:10194038,G=.153-.0026*U;o.beam(A(I),A(I+.29+.002),G,G,q)}for(const U of[y-M,y]){const B=x(z*C,U);o.box(A(U),.173,.084,.173,f.heading,4471604);for(const I of[-.034,.034])h(A(U,I),B,.021);o.box(A(U-.15),.145,.037,.145,f.heading,3684150)}for(const U of[-1,1]){const B=c+U*2.35,I=P+z*(e.alpine&&z<0?.94:1.524);if(u(B,I))continue;const q=r(B,I,.24);o.beam(r(B,I,-.18),q,.054,.054,8545347),h(A(y-.15,U*.04),q,.015)}const F=e.forest?1.19:1.42,j=e.alpine?1:-1,L=A(y+.19),T=L.clone().add(X({...f,x:0,y:0,z:0,slope:0},j*F*.901,0,.4*F)),R=A(5.96);o.beam(A(4.77),R,.053,.055,10591112),o.box(R,.078,.091,.077,f.heading,13414252),m.put("flag",L,T,F*.635,{fly:!0,cols:26,rows:9,luff:.132,motion:e.alpine?.34:.27,sag:e.forest?.28:.145}),S||(v.stack(t.sample(c-.67),P,2),v.stack(t.sample(c+.57),P,2,z*.037),v.stack(t.sample(c-1.79),P+z*.07,1,z*.064));for(const U of[-1,1]){const B=U<0,I=l?B?-14.2:3.1:B?-22.1:3.3,q=l?B?3:6:B?6:3,G=3.46,E=z*(_+(e.alpine&&z<0?1.93:2.26));let V;for(let W=0;W<=q;W++){const H=c+I+W*G,O=t.edge?.(H,z)??_,Y=E+z*(O-_+.139*Math.sin(W*1.67)+.119*N(H,z));if(t.edge&&(S||u(H,Y)||u(H,Y+z*.5))){V=null;continue}const J=1.021+.102*N(H,1),st=r(H,Y,J);o.beam(r(H,Y,-.18),st,.067,.067,8676426);const Z=r(H,Y,.953);if(o.box(Z,.077,.064,.071,f.heading,14929323),V){const ft=z>0,ct=ft?Z:V,zt=ft?V:Z;if(B?l?W===1:W===2||W===4:W===1||W===3){const St=W===1||W===4?"dacia":"route";m.put(St,ct.clone().addScaledVector(eo,-.747),zt.clone().addScaledVector(eo,-.747),.77,{cols:27,rows:5,sag:.065,luff:.024,motion:.046})}else m.put("ribbon",ct,zt,.069,{cols:17,rows:1,sag:.116,luff:.014,motion:.039})}V=Z}}}if(!s)if(l)for(const z of[-1,1])k(c-101,z,"warning",.796,1.51),k(c-3.72,z,"stop");else{k(2.42,1,"go",.68,1.25);const z=d(-1),C=r(c-2.85,-z-1.95,.79),_=r(c-2.85,-z-.55,.79);if(C.y=_.y=(C.y+_.y)*.5,!u(c-2.85,-z-1.2)){for(const S of[C,_])o.beam(S.clone().addScaledVector(eo,-1.03),S.clone().addScaledVector(eo,.59),.052,.052,7428157);m.put("club",C,_,.57,{cols:12,rows:3,sag:.016,luff:.014,motion:.024})}}m.bake(),v.finish(),R1(e,l?c:2.21,l)}e.waveFlags=(l,c)=>{for(const f of i){const p=Math.abs(f.s-l);p>170||f.cloth.update(p<48?c:Math.floor(c*15)/15)}}}const eo=new K(0,1,0),U1=6;function I1(e){q1(e);for(const[t,o,s]of e.track.closed)V1(e,t,o,s)}function q1(e){const{track:t}=e,o=[],s=[],n=[],a=(h,l,c,f)=>{const p=o.length/3;for(const[d,u]of[[0,0],[1,0],[0,1],[1,1]]){const g=h+d*c,m=l+(u-.5)*f,v=X(t.sample(g),m,ai(m)+.006);o.push(v.x,v.y,v.z),s.push(...Q(15328979,.6+.35*N(m*7,g*9)))}n.push(p,p+1,p+2,p+1,p+3,p+2)};for(let h=0;h<U1;h++){const{s:l,offset:c}=Dr(t,h),f=l+2.55;a(f,c,.14,2.1);for(const p of[-1,1])a(f-1.1,c+p*1.05,1.24,.12)}const i=new xt({vertexColors:!0,side:nt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});i.onBeforeCompile=h=>lt(h,e,1.3);const r=new tt(dt(o,n,s),i);r.name="Starting grid",r.receiveShadow=!0,e.put(r,146)}function V1(e,t,o,s){const{track:n,details:a}=e,i=[];for(let l=t-1;l<=o+1;l+=.5){const c=X(n.sample(l),s*((s<0?n.sample(l).left:n.sample(l).right)+.6));c.y=e.ground(c.x,c.z),i.push(c)}let r=i[0],h=0;for(const l of i.slice(1)){const c=Math.hypot(l.x-r.x,l.z-r.z);if(c<1.7)continue;const f=Math.atan2(l.z-r.z,l.x-r.x),p={x:(l.x+r.x)/2,y:Math.min(l.y,r.y),z:(l.z+r.z)/2},d=h%2?15197402:11740959;a.box([p.x,p.y+.15,p.z],c-.05,.42,.52,f,d),a.box([p.x,p.y+.56,p.z],c-.05,.44,.24,f,d),e.course?.panel(r,l,.9,0,0,"concrete"),r=l,h++}}const E1=new K(0,1,0),N1=new K,bn=new ue,W1=new ue,To=new K,yn=new K,Lo=new K,ro=new K;function fa(e,t,o,s){const n=t.seam+o*t.span,a=e.track.sample(n),i=t.side*(e.track.width*.5+1.24),r=X(a,i,.66);To.set(Math.sin(a.heading),0,-Math.cos(a.heading));const h=yn.set(Math.cos(a.heading),0,Math.sin(a.heading)).multiplyScalar(t.side),l=r.clone().addScaledVector(h,t.span*.83),c=at(r.y-e.ground(l.x,l.z)-.23,.42,t.span*.92),f=Math.max(0,s-t.at),p=(o>0?1.38:1.55)*(1-Math.exp(-7.3*f)*Math.cos(5.3*f)),d=(Math.asin(c/t.span)+.028)*$(.03,.93,f)+Math.sin(17*f)*.19*Math.exp(-3.2*f),u=new ue().setFromAxisAngle(E1,t.side*o*p),g=new ue().setFromAxisAngle(To,t.side*d);return{base:r,rotation:u.premultiply(g),age:f}}function O1(e,t,o){const{s,t:n,hand:a}=e;let i=0,r,h=1/0;for(const l of t){const{hit:c}=l;if(!(o<c.at))if(c.open){const f=Math.abs(s-c.seam);f<h&&f<c.span-1e-5&&(h=f,r=l)}else{const f=o-c.at;i=Math.max(i,jr(c,s)*(1-Math.exp(-14*f)*Math.cos(23*f)))}}if(!r&&!i)return!1;if(ro.set(0,0,0),Lo.copy(e.centre),To.set(Math.sin(n.heading),0,-Math.cos(n.heading)),yn.set(Math.cos(n.heading),0,Math.sin(n.heading)),r){const l=r.hit,c=h<1e-5?a:Math.sign(s-l.seam),{base:f,rotation:p,age:d}=c>0?r.a:r.b;ro.copy(Lo).sub(f).applyQuaternion(p).add(f).sub(Lo);const u=(1-h/l.span)**2*$(0,.41,d),g=l.side*u*(.65+.54*c);bn.copy(p).multiply(W1.setFromAxisAngle(To,g)),ro.y+=u*(.13*c-.068)}else{const l=t[0].hit.side;ro.addScaledVector(yn,i*l),ro.y=-i*i*.55,bn.setFromAxisAngle(To,l*i*1.04)}return!0}function ha(e,t,o){for(const s of e.parts){if(!s)continue;const n=s.g.attributes.position;s.original??=n.array.slice(),n.array.set(s.original)}if(t.length){for(const s of e.rows)if(O1(s,t,o))for(let n=0;n<e.parts.length;n++){const a=e.parts[n];if(!a)continue;const i=a.g.attributes.position.array;for(let r=s.first[n];r<s.last[n];r+=3)N1.fromArray(a.original,r).sub(Lo).applyQuaternion(bn).add(Lo).add(ro).toArray(i,r)}}for(const s of e.parts)s&&(s.g.attributes.position.needsUpdate=!0,s.g.computeVertexNormals(),s.g.computeBoundingSphere(),t.length||(s.original=null))}function G1(e,t){let o=null,s=-1/0,n=-1/0,a=[];return(i=[],r=0)=>{if(!(o===i&&(r===s||r>=n&&s>=n))){if(o!==i||r<s){o=i,n=-1/0;const h=new Set(a);a=[];for(const l of t){const c=i.filter(f=>f.side===l.side&&f.start===l.start&&f.station+3*f.step>=l.from&&f.station-3*f.step<=l.to);if(c.length){h.delete(l),l.hits=c,a.push(l);for(const f of c)n=Math.max(n,f.at+1.42)}}for(const l of h)ha(l,[],r),l.hits=null}s=r;for(const h of a){const l=h.hits.map(c=>c.open?{hit:c,a:fa(e,c,1,r),b:fa(e,c,-1,r)}:{hit:c});ha(h,l,r)}}}}const $1=[[88,-151,.59],[80,-155,.72],[75,-153,.86],[12,-127,.96],[4,-123,1],[0,-114,.97],[0,-83,.87],[3,-75,.78],[9,-70,.83],[57,-29,.61],[68,-18,.47],[70,-12,.34],[70,12,.44],[68,18,.59],[57,29,.7],[9,70,.93],[3,75,.94],[0,83,1],[0,114,1],[4,123,1],[12,127,1],[75,153,.98],[80,155,1],[88,151,.9]];function Y1(e){const t=new wt({map:e.texture("/ground/rusty_metal_04_diff.webp"),roughness:.59,metalness:.61,envMapIntensity:.97,vertexColors:!0,side:nt});return t.onBeforeCompile=o=>{lt(o,e,1.35),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
        vec2 st=vMapUv;
        float reflector=step(.24,vColor.b);
        vec3 coarse=texture2D(map,st).rgb;
        vec3 fine=texture2D(map,st*3.84+coarse.rg*.016).rgb;
        float pitting=1.-smoothstep(.005,.135,coarse.g);
        float salt=smoothstep(.021,.11,fine.g);
        float stain=clamp(.24*vColor.g+.68*pitting+.39*(1.-salt),0.,1.4);
        float rust=smoothstep(1.09,1.31,stain)*vColor.g;
        float bright=clamp(.61+.23*salt+.18*vColor.g-.23*pitting,.21,.9);
        vec3 metal=vec3(.485,.522,.541)*bright*vColor.r;
        vec3 oxide=vec3(.134,.062,.032)*(.69+.37*salt);
        vec3 plate=mix(vec3(.74,.033,.007),vec3(.81,.8,.69),step(.8,vColor.b));
        diffuseColor.rgb=mix(mix(metal,oxide,rust),plate,reflector);
      `).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=mix(clamp(.328+.22*stain+.25*rust-.17*shower,.21,.88),.27,reflector);
      `).replace("#include <metalnessmap_fragment>",`
        float metalnessFactor=mix(.63,.09,max(rust,reflector));
      `).replace("#include <opaque_fragment>",`
        float depth=-vLamp.z;
        float facing=smoothstep(.27,.96,abs(dot(normal,normalize(vViewPosition))));
        float onAxis=1.-smoothstep(.07,.49,abs(vLamp.x)/(1.+max(0.,depth)));
        float flash=lampPower*smoothstep(2.,11.,depth)*(1.-smoothstep(42.,122.,depth))*onAxis;
        outgoingLight+=reflector*plate*facing*(.33+flash*1.94);
        #include <opaque_fragment>
      `)},t}function qs(){return{p:[],uv:[],col:[],idx:[]}}function Vs(e,t,o,s,n,a){if(!t.p.length)return;const i=new tt(dt(t.p,t.idx,t.col,t.uv),o);return i.name=n,i.castShadow=a,i.receiveShadow=!0,a&&i.layers.enable(pt),e.put(i,s,!1,139),{g:i.geometry}}function da(e,t,o,s,n,a,i){const r=e.p.length/3,h=(l,c,f,p)=>{const d=X(t,o+s*l,c+n,f+a);e.p.push(...d),e.uv.push(f+a,c+n),e.col.push(p,.37,0)};h(-.015,0,0,1.33);for(let l=0;l<6;l++)h(-.001,Math.sin(l*it/6)*i,Math.cos(l*it/6)*i,.78);for(let l=0;l<6;l++)e.idx.push(r,r+1+l,r+1+(l+1)%6)}function X1(e,t,o,s,n,a){const i=t.p.length/3;e.box(X(o,s+a*.018,n-.066),.064,.157,.031,o.heading,3619381),e.box(X(o,s,n),.116,.162,.036,o.heading,3158581);for(const[r,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.p.push(...X(o,s+r*.041,n+h*.059,-.023)),t.uv.push(.53+.036*r,.41+.057*h),t.col.push(1,0,a>0?.48:1);t.idx.push(i,i+1,i+2,i,i+2,i+3)}function H1(e,t,o,s,n,a,i){const{track:r}=e,{count:h,step:l}=Tr(t,o),c=s*(r.width*.5+1.24),f=p=>{const d=t+p*l,u=r.sample(d),g=1-$(0,5.47,Math.min(o-d,d-t)),m=.668+.053*(N(d*.27,s)-.5)-.763*g,v=c+s*(g*.116+.034*N(d*.461,s));return{s:d,t:u,edge:v,h:m}};for(let p=0;p<h;p+=32){const d=qs(),u=qs(),g=qs(),m=[],v=new Ps(e);v.bucket=()=>g,g.pos=g.p,g.uv=null;const x=()=>[d.p.length,u.p.length,g.p.length],w=Math.min(h,p+32);let b=-1;for(let M=p;M<w;M++)for(let k=0;k<=2;k++){const z=M*2+k,{s:C,t:_,edge:S,h:P}=f(z/2),D={s:C,t:_,centre:X(_,S,P),hand:k===2?-1:1,first:x()};m.push(D);const A=N(C*.067,s)*.82+.18*N(C*.783,s),F=d.p.length/3;for(const[B,[I,q,G]]of $1.entries()){const E=X(_,S+s*I*.001,P+q*.001);if(d.p.push(...E),d.uv.push(C*.54,q*62e-5+.467+s*.178),d.col.push(G,A,0),B&&k){const V=F+B,W=b+B;d.idx.push(V-1,V,W-1,W-1,V,W)}}if(b=F,D.last=x(),k===1||k===2&&M+1!==h||P<.12)continue;const j=S+s*.233,L=P+.031,T=X(_,j,0),R=Math.min(P-.38,e.ground(T.x,T.z)-T.y-.14),U=(B,I,q,G,E)=>v.box(X(_,j+s*B,(L+R)*.5,I),q,L-R,G,_.heading,E);U(0,0,.123,.023,5396309),U(0,-.061,.12,.021,7961462),U(0,.061,.118,.016,6514530),v.box(X(_,S+s*.146,P),.123,.186,.157,_.heading,5593171),v.box(X(_,S+s*.06,P),.017,.055,.132,_.heading,9145219),da(u,_,S+s*.051,s,P,0,.025);for(const B of[-1,1])for(const I of[-1,1])da(u,_,S,s,P+B*.097,I*.067,.022);z%8===4&&P>.54&&X1(v,d,_,S+s*.058,P+.219,s),D.last=x()}const y=[Vs(e,d,n,e.range,"Zinc barrier",!0),Vs(e,u,n,47,"Splice bolts",!1),Vs(e,g,a,e.range,"Guardrail posts",!0)];i.push({start:t,side:s,from:t+p*l,to:t+w*l,rows:m,parts:y})}}function K1(e){const t=Fr(e.track);if(e.alpine&&t.push([-146,-28,-1],[e.track.length+34,e.track.length+153,-1]),e.forest&&t.push([-124,-31,-1],[e.track.length+45,e.track.length+111,1]),!t.length)return;const o=Y1(e),s=new xt({vertexColors:!0,side:nt});s.onBeforeCompile=a=>lt(a,e,.64);const n=[];for(const a of t)H1(e,...a,o,s,n);e.moveRails=G1(e,n)}const zo="#ca291c",ua="#164e88",jt="#f5f2e3",Ho="#141c22",Li=[14,15,2];function Z1(e){function t(o,s,n,a,i,r=Ho){o.font="900 "+i+"px Arial, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillStyle=r,o.fillText(s,n,a,460)}return Ie(2048,1024,o=>{function s(n,a,i){o.save(),o.translate(n%4*512,Math.floor(n/4)*256),o.fillStyle=a,o.fillRect(0,0,512,256),i(o),o.restore()}for(let n=0;n<2;n++){const{andes:a}=e;s(n,a?"#f0b80e":jt,i=>{i.fillStyle=a?Ho:zo,n&&i.transform(-1,0,0,1,512,0),i.beginPath(),i.moveTo(64,0),i.lineTo(260,0),i.lineTo(454,128),i.lineTo(260,256),i.lineTo(64,256),i.lineTo(260,128),i.fill(),i.lineWidth=7,i.strokeStyle="#36372e",i.strokeRect(4,4,504,248)}),s(4+n,a?"#0d6a43":jt,i=>{i.strokeStyle=a?jt:Ho,i.lineWidth=10,i.strokeRect(9,9,494,238);const r=e.id==="bicaz"?["Lacu Roșu","Bicaz-Chei"]:e.id==="dobrogea"?["Tulcea","Agighiol"]:a?e.signs:["Mărișel","Măguri"];t(i,r[n],256,140,Math.min(100,840/r[n].length),a?jt:Ho)}),s(6+n,ua,i=>{i.strokeStyle=jt,i.lineWidth=8,i.strokeRect(10,10,492,236),t(i,n?"Păltiniș":"Bâlea Lac",255,137,94,jt)})}s(8,"transparent",n=>{n.scale(2,1),n.lineJoin="round",n.fillStyle=jt,n.strokeStyle=zo,n.lineWidth=20,n.beginPath(),n.moveTo(128,18),n.lineTo(239,227),n.lineTo(17,227),n.closePath(),n.fill(),n.stroke(),t(n,"!",128,157,137)}),s(9,"transparent",n=>{n.scale(2,1),n.fillStyle=jt,n.strokeStyle=zo,n.lineWidth=22,n.beginPath(),n.arc(128,128,114,0,Math.PI*2),n.fill(),n.stroke(),t(n,"40",128,139,125)}),e.id==="bicaz"&&s(10,ua,n=>{n.strokeStyle=jt,n.lineWidth=7,n.strokeRect(10,10,492,236),t(n,"Tunel",256,47,51,jt),t(n,"Lacu Roșu",256,101,46,jt),t(n,"Cheile Bicazului",256,151,47,jt),t(n,"Lungime "+(e.gallery[1]-e.gallery[0])+" m",256,209,43,jt)});for(const[n,a]of Li.entries())s(a,jt,i=>{i.fillStyle=zo,i.fillRect(0,0,512,78),i.save(),i.scale(2.4,1),t(i,"7C",107,44,68,jt),t(i,1800+n*50,107,147,83),t(i,"m",107,220,53),i.restore()});for(let n=0;n<2;n++)s(12+n,jt,a=>{a.fillStyle=zo,a.fillRect(0,0,512,75),a.save(),a.scale(2,1),t(a,"SECTOR",128,43,50,jt),t(a,String(n+1),128,173,170),a.restore()})},!1)}function Q1(e){e.sightLines=[];const t=[],o=[],s=[],n={};let a;function i(h,l,c,f,p,d,u=!0,g=0){const m=X(h,l,c,g),v=d===8||d===9;if(u){e.sightLines.push({x:m.x,z:m.z,heading:h.heading,width:f});const y=X(h,l,c,g+.096),M=e.ground(y.x,y.z);(!a||Math.hypot(a.x-y.x,a.z-y.z)>.02)&&(a=e.course?.post({x:y.x,z:y.z,y:M},.05,m.y-M+p*.5,"sign",19+f*p*5,732)),a&&(a.faceWidth=Math.max(a.faceWidth||0,f),a.h=Math.max(a.h,m.y-M+p*.5)),e.details.active=a,e.details.box([y.x,(m.y+M)*.5-.12,y.z],.065,m.y-M+.35,.065,h.heading,9803922),v||e.details.box(X(h,l,c,g+.036),f,p,.058,h.heading,7567220);for(const k of v?[]:[-1,1])e.details.box(X(h,l,c+p*.36*k,g+.074),f*.87,.034,.022,h.heading,10066840),e.details.box(X(h,l,c+p*.36*k,g-.004),.015,.015,.013,h.heading,10067097)}const x=d%4,w=3-Math.floor(d/4),b=t.length/3;for(const[y,M]of[[0,0],[1,0],[1,1],[0,1]]){const k=(y-.5)*f;t.push(m.x+k*Math.cos(h.heading),m.y+(M-.5)*p,m.z+k*Math.sin(h.heading)),s.push((x+.009+.982*y)*.25,(w+.016+.968*M)*.25)}o.push(b,b+1,b+2,b,b+2,b+3),Ue(n,e.details.active,b*3,t.length),e.details.active=null}function r(){const h=globalThis.document?.createElement?Z1(e.track):null,l=new xt({map:h,side:nt,alphaTest:.49});l.onBeforeCompile=f=>lt(f,e,1.9);const c=new tt(dt(t,o,null,s),l);Be(c,n),c.userData.obstacle=!0,c.castShadow=!1,c.receiveShadow=!0,c.layers.enable(Vo),e.group.add(c)}return{put:i,finish:r}}function J1(e){const{track:t,forest:o,alpine:s,details:n}=e,a=t.width/2,i=Q1(e);if(B1(e),t.circuit&&I1(e),!t.circuit)for(let r=0;r<t.splits.length;r++){const h=t.sample(t.splits[r]);i.put(h,(t.edge?.(h.s,1)??a)+1.04,1.44,.65,.82,12+r)}if(e.andes)return i.finish();if(K1(e),s){if(i.put(t.sample(48),a+1.5,2.04,2.3,.77,6),t.gallery){const r=t.sample(t.gallery[0]-38);i.put(r,a+1.31,1.52,.88,.88,9),i.put(r,a+1.31,2.5,1.03,1.03,8)}for(let r=81;r<t.length;r+=47){if(t.falls&&Math.abs(r-t.falls)<11||t.gallery&&r>t.gallery[0]-1&&r<t.gallery[1]+1)continue;const h=t.sample(r),l=-Uo(r)*(a+.99);n.active=e.course?.post(X(h,l),.046,1.89,"post",6,151),n.box(X(h,l,.84),.067,2,.067,h.heading,12893609),n.box(X(h,l,1.68),.07,.42,.07,h.heading,11741208),n.active=null}for(const[r,h]of Li.entries()){const l=1800+50*r,c=t.points.find(p=>p.y+t.startAltitude>l);if(!c)continue;const f=a+.93;n.active=e.course?.box(X(c,f),.475,.34,.935,c.heading,"stone",140,5e3),n.box(X(c,f,.35),.47,1.12,.33,c.heading,14605256),n.box(X(c,f,.84),.475,.19,.34,c.heading,11415584),i.put(c,f,.55,.457,.76,h,!1,-.181)}}else e.steppe?(i.put(t.sample(48),a+1.77,1.81,2.34,.81,4),i.put(t.sample(2647),a+1.68,1.81,2.47,.85,5)):e.gorge?(i.put(t.sample(54),a+1.67,1.91,2.6,.89,4),i.put(t.sample(278),a+1.53,1.87,2.03,1.32,10),i.put(t.sample(300),a+1.05,1.65,.85,.85,9),i.put(t.sample(2976),a+1.67,1.91,2.6,.89,5)):o?i.put(t.sample(53),a+1.5,1.71,2.3,.77,7):(i.put(t.sample(66),a+1.67,1.91,2.6,.89,4),i.put(t.sample(1680),a+1.67,1.91,2.6,.89,5));for(let r=34-4*(o?34:22);r<t.length+116;r+=o?34:22){if(e.gorge&&(r>235&&r<334||r>1170&&r<2881)||r<34&&r>-31||r>t.length-12&&r<t.length+29||t.falls&&Math.abs(r-t.falls)<13||t.gallery&&r>t.gallery[0]-1&&r<t.gallery[1]+1||t.bridge&&r>t.bridge[0]-6&&r<t.bridge[1]+6)continue;const h=t.sample(r);for(const l of s?[-Uo(r)]:[-1,1]){const c=(a+(o?1.07:.89))*l;if(e.hamlet){const f=X(h,c);if(e.hamlet.clear(f.x,f.z,1.19))continue}n.active=e.course?.post(X(h,c),.077,.864,"post",9,241),n.box(X(h,c,.342),.135,1.05,.094,h.heading,15066327),n.box(X(h,c,.642),.141,.272,.098,h.heading,2435368),n.box(X(h,c,.64,-.054),.08,.099,.022,h.heading,l===1?12920342:14934223),n.active=null}}for(const r of t.notes){if(r.severity>4&&!r.hairpin)continue;const h=r.dir==="left"?1:-1,l=r.hairpin?6:r.severity<3?4:2;for(let c=0;c<l;c++){const f=t.sample(r.s+r.len*(.19+.57*c/(l-1))),p=h*(a+(s?1.35:1.55));i.put(f,p,1.43,.68,.78,h===1?1:0)}r.hairpin&&i.put(t.sample(r.s-32),a+1.13,1.37,.74,.72,8)}i.finish()}const ze=Object.fromEntries(Object.entries(Lr).map(([e,t])=>{if(!lo[e])return[e,t];const o=[...t];return lo[e].names.forEach((s,n)=>o[lo[e].from+n]=s),[e,Array.from(o,s=>s??"")]})),Ri=e=>/^(asfalto|destapado|grava$|roca_via|cemento_|losa_)/.test(e),Es=(e,t)=>e*32768+t,wn=3,tf=ze.a.map(e=>Ri(e)?2:["anden","patio","i_qanden"].includes(e)?1:e==="prado"?wn:0),ef=(e,t)=>e.sheet==="a"?tf[t]:e.sheet==="b"?1:0;function of({meshes:e,route:t},o,s){const n=e.filter(r=>r.tier==="far"&&r.sheet.startsWith("o-")),a=e.filter(r=>r.tier==="far"&&/^l(-|ejos$)/.test(r.sheet)),i=Ns([...e.filter(r=>r.sheet.startsWith("fondo")),...n],256,()=>32,o,a.length?Ns(a,1024,()=>64,o,s).height:s,a);return Ns(e.filter(r=>r.tier==="ground"),32,(r,h)=>t.distance(r*32+16,h*32+16)<66?64:16,o,i.height,n)}function Ns(e,t,o,s,n,a=[]){const i=new Map;function r(p,d){const u=Es(p,d);let g=i.get(u);if(!g){const m=o(p,d);g={n:m,step:t/m,h:new Float32Array((m+1)**2).fill(NaN),kind:new Uint8Array((m+1)**2)},i.set(u,g)}return g}const h=(p,d,u,g)=>{if(Math.abs(u-g)<.7)return u>g;const m=s(p,d).y;return Math.abs(u-m)<Math.abs(g-m)};for(const p of[...e,...a]){if(p===a[0])for(const v of i.values())v.open=v.h.map(x=>x===x?0:1);const{position:d,index:u,layer:g}=p,m=a.includes(p);for(let v=0;v<u.length;v+=3){const x=u[v]*3,w=u[v+1]*3,b=u[v+2]*3,y=d[x],M=d[x+1],k=d[x+2],z=d[w]-y,C=d[w+1]-M,_=d[w+2]-k,S=d[b]-y,P=d[b+1]-M,D=d[b+2]-k,A=z*D-_*S;if(Math.abs(A)<1e-5||Math.abs(A)<.25*Math.hypot(C*D-_*P,A,z*P-C*S))continue;const F=ef(p,g[u[v]]),j=y+Math.min(0,z,S),L=y+Math.max(0,z,S),T=k+Math.min(0,_,D),R=k+Math.max(0,_,D);for(let U=Math.floor((j-.001)/t);U<=Math.floor((L+.001)/t);U++)for(let B=Math.floor((T-.001)/t);B<=Math.floor((R+.001)/t);B++){if(m&&!i.has(Es(U,B)))continue;const{n:I,step:q,h:G,kind:E,open:V}=r(U,B),W=Math.max(0,Math.ceil((j-U*t)/q-.001)),H=Math.min(I,Math.floor((L-U*t)/q+.001)),O=Math.max(0,Math.ceil((T-B*t)/q-.001)),Y=Math.min(I,Math.floor((R-B*t)/q+.001));for(let J=O;J<=Y;J++)for(let st=W;st<=H;st++){const Z=U*t+st*q,ft=B*t+J*q,ct=Z-y,zt=ft-k,gt=(ct*D-zt*S)/A,St=(z*zt-_*ct)/A;if(gt<-.002||St<-.002||gt+St>1.002)continue;const kt=M+gt*C+St*P,Mt=st+J*(I+1);(m?!V[Mt]||G[Mt]>=kt:G[Mt]===G[Mt]&&!h(Z,ft,kt,G[Mt]))||(G[Mt]=kt,E[Mt]=F)}}}}for(const[p,{n:d,step:u,h:g}]of i){const m=Math.floor(p/32768+.5),v=p-m*32768;let x=[];for(let w=0;w<g.length;w++)g[w]!==g[w]&&x.push(w);for(;x.length&&x.length<g.length;){const w=[];for(const b of x){const y=b%(d+1),M=(b-y)/(d+1);let k=0,z=0;for(const[C,_]of[[-1,0],[1,0],[0,-1],[0,1]]){if(y+C<0||M+_<0||y+C>d||M+_>d)continue;const S=g[b+C+_*(d+1)];S===S&&(k+=S,z++)}z&&w.push([b,k/z])}if(!w.length)break;for(const[b,y]of w)g[b]=y;x=x.filter(b=>g[b]!==g[b])}for(const w of x){const b=w%(d+1);g[w]=n(m*t+b*u,v*t+(w-b)/(d+1)*u)}}const l=(p,d)=>i.get(Es(Math.floor(p/t),Math.floor(d/t)));function c(p,d){const u=l(p,d);if(!u)return n(p,d);const{n:g,step:m,h:v}=u,x=(p-Math.floor(p/t)*t)/m,w=(d-Math.floor(d/t)*t)/m,b=Math.min(g-1,Math.floor(x)),y=Math.min(g-1,Math.floor(w)),M=x-b,k=w-y,z=b+y*(g+1);return(v[z]*(1-M)+v[z+1]*M)*(1-k)+(v[z+g+1]*(1-M)+v[z+g+2]*M)*k}function f(p,d){const u=l(p,d);if(!u)return 0;const{n:g,step:m,kind:v}=u;return v[Math.round((p-Math.floor(p/t)*t)/m)+Math.round((d-Math.floor(d/t)*t)/m)*(g+1)]}return{height:c,kind:f}}const It=512,pa=4,Ko="1.2",sf=/^(ladrillo|ladrillo_hueco|panete|lad_osc|lad_ocr|concreto)$/;function nf(e){const t=[...new Set(Object.values(ii))].length,o=new ri(new Uint8Array(It*It*4*t),It,It,t);return o.wrapS=o.wrapT=Jt,o.minFilter=Se,o.magFilter=Et,o.generateMipmaps=!0,new ci(e.loader).load("/circunvalar/pista/relieve.webp",s=>{const n=document.createElement("canvas");n.width=n.height=It;const a=n.getContext("2d",{willReadFrequently:!0});for(let i=0;i<t;i++)a.drawImage(s,i%pa*It,Math.floor(i/pa)*It,It,It,0,0,It,It),o.image.data.set(a.getImageData(0,0,It,It).data,i*It*It*4);o.needsUpdate=!0,o.onUpdate=()=>{o.image.data=null,o.onUpdate=null}}),o}function af(e,t){const o=(t??ze[e].map((s,n)=>n)).map(s=>{const n=ze[e][s];return ii[n]??(sf.test(n)?-1:-2)});for(;o.length%4;)o.push(-2);return o}function rf(e,t,o){t.facadeRelief??=nf(t);const s=t.texture("/ground/white_plaster_02_diff.webp");Object.assign(e.uniforms,{relief:{value:t.facadeRelief},grain:{value:s},zenith:{value:new ht(t.climate.sky).multiplyScalar(t.climate.street?.35:1)}});const n=Array.from({length:o.length/4},(a,i)=>`vec4(${o.slice(4*i,4*i+4).map(r=>r.toFixed(1)).join()})`);e.fragmentShader=`
    uniform sampler2DArray relief;
    uniform sampler2D grain;
    uniform vec3 zenith;
    const vec4 kinds[${n.length}]=vec4[](${n.join()});
    float glassy=0.,paneId=0.,sunlit=1.;
    vec3 wallNormal;
    float dice(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    float blotch(vec2 p){
      vec2 i=floor(p),f=smoothstep(0.,1.,p-i);
      return mix(mix(dice(i),dice(i+vec2(1.,0.)),f.x),mix(dice(i+vec2(0.,1.)),dice(i+1.),f.x),f.y);
    }
  `+e.fragmentShader.replace("vec4 texel=texture(layers,vec3(vPlace.xy,slice));",`
    vec2 spotUV=vPlace.xy,spanX=dFdx(vPlace.xy),spanY=dFdy(vPlace.xy);
    int sliceAt=int(slice);
    float kind=kinds[sliceAt/4][sliceAt%4];
    vec3 stepX=-dFdx(vViewPosition),stepY=-dFdy(vViewPosition);
    float away=length(vViewPosition);
    wallNormal=normalize(cross(stepX,stepY));
    if(kind>-.5&&away<90.){
      // How the picture runs along the wall, per metre.
      vec3 r1=cross(stepY,wallNormal),r2=cross(wallNormal,stepX);
      float area=dot(stepX,r1);
      vec3 alongU=(r1*spanX.x+r2*spanY.x)/area,alongV=(r1*spanX.y+r2*spanY.y)/area;
      vec3 sight=-vViewPosition/away;
      vec2 inward=vec2(dot(alongU,sight),dot(alongV,sight))/max(-dot(sight,wallNormal),.16);
      float full=1.-smoothstep(45.,90.,away),before=0.,here=0.,found=0.;
      for(int i=1;i<=10;i++){
        float t=float(i)/10.;
        here=${Ko}*t*t;
        found=textureGrad(relief,vec3(spotUV+inward*here,kind),spanX,spanY).r*${Ko};
        if(here>=found)break;
        before=here;
      }
      for(int i=0;i<4;i++){
        float mid=(before+here)*.5;
        if(mid>=textureGrad(relief,vec3(spotUV+inward*mid,kind),spanX,spanY).r*${Ko})here=mid;else before=mid;
      }
      spotUV+=inward*here*full;
      #if NUM_DIR_LIGHTS>0
        // Reveals, slabs and rails cast their shadow with the sun of the day.
        vec3 toSun=directionalLights[0].direction;
        float facing=dot(toSun,wallNormal);
        if(facing>.02&&here>.07&&away<65.){
          vec2 outward=vec2(dot(alongU,toSun),dot(alongV,toSun))/max(facing,.12);
          float dark=0.;
          for(int i=1;i<=5;i++){
            float up=here*float(i)/5.5;
            dark=max(dark,smoothstep(.01,.06,here-up-textureGrad(relief,vec3(spotUV+outward*up,kind),spanX,spanY).r*${Ko}));
          }
          sunlit=1.-dark*(1.-smoothstep(45.,65.,away));
        }
      #endif
    }
    if(kind>-.5){
      vec4 opening=textureGrad(relief,vec3(spotUV,kind),spanX,spanY);
      glassy=smoothstep(.35,.75,opening.g);
      // Unfiltered: halfway between two panes there isn't a third.
      paneId=floor(texelFetch(relief,ivec3(fract(spotUV)*512.,kind+.5),0).b*251.+.5)+17.*floor(spotUV.x)+59.*floor(spotUV.y);
    }
    vec4 texel=kind>-.5?textureGrad(layers,vec3(spotUV,slice),spanX,spanY):texture(layers,vec3(vPlace.xy,slice));
    if(kind>-1.5){
      // Weather and paint differ from one stretch of wall to the next, and the
      // plaster shows its grain up close.
      vec3 place=cameraPosition-vViewPosition*mat3(viewMatrix),outside=wallNormal*mat3(viewMatrix);
      vec2 onWall=vec2(dot(place,normalize(vec3(outside.z,0.,-outside.x)+1e-5)),place.y);
      float worn=away>160.?.5:.6*blotch(onWall/vec2(9.,5.))+.4*blotch(onWall/vec2(1.7,4.));
      vec3 fine=texture2D(grain,onWall*.61).rgb;
      float close=1.-smoothstep(12.,45.,away);
      texel.rgb*=mix(1.,(.86+.26*worn)*mix(1.,.42+1.18*dot(fine,vec3(.9)),close*.55),1.-glassy);
      // No two flats draw their curtains alike.
      texel.rgb*=1.+glassy*(.7*dice(vec2(paneId,3.))-.35);
    }
  `).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
    reflectedLight.directDiffuse*=sunlit;
  `).replace("#include <opaque_fragment>",`
    if(glassy>.01){
      vec3 look=-normalize(vViewPosition);
      vec3 tilt=vec3(dice(vec2(paneId,1.)),dice(vec2(paneId,2.)),dice(vec2(paneId,5.)))-.5;
      vec3 pane=normalize(wallNormal+tilt*.045),bounced=reflect(look,pane);
      vec3 mirror=bounced*mat3(viewMatrix);
      // Sky with some cloud, over the roofs and trees across the street.
      float cloud=smoothstep(.42,.8,.6*blotch(mirror.xz/max(mirror.y+.25,.12)*1.6)+.4*blotch(mirror.xz/max(mirror.y+.25,.12)*4.3));
      vec3 above=mix(vec3(.55,.62,.7),zenith,smoothstep(0.,.35,mirror.y))*mix(.72,1.12,cloud);
      #ifdef USE_FOG
        above*=mix(fogColor,vec3(1.),.35);
      #endif
      float ridge=.05+.16*blotch(vec2(atan(mirror.x,mirror.z)*7.,1.))+.05*blotch(vec2(atan(mirror.x,mirror.z)*31.,4.));
      vec3 seen=mix(above*vec3(.2,.215,.19),above,smoothstep(ridge-.015,ridge+.015,mirror.y));
      float grazing=1.-max(dot(-look,pane),0.);
      float amount=glassy*(.16+.12*dice(vec2(paneId,7.))+.7*pow(grazing,4.));
      outgoingLight=mix(outgoingLight,seen*${t.climate.street?".12":".95"},min(amount,.85));
      #if NUM_DIR_LIGHTS>0
        outgoingLight+=directionalLights[0].color*glassy*sunlit*pow(max(dot(bounced,directionalLights[0].direction),0.),900.)*2.5;
      #endif
    }
    #include <opaque_fragment>
  `)}const Mn={a:["/circunvalar/pista/a0.webp","/circunvalar/pista/a1.webp","/circunvalar/pista/a2.webp"],b:["/circunvalar/pista/b0.webp","/circunvalar/pista/b1.webp"],c:["/circunvalar/pista/c0.webp"],l:["/circunvalar/pista/luces.webp"]},Bi={pintura:"/circunvalar/pista/pintura.webp",senales:"/circunvalar/pista/senales.webp",fondo0:"/circunvalar/pista/fondo0.webp",fondo1:"/circunvalar/pista/fondo1.webp",fondo2:"/circunvalar/pista/fondo2.webp",fondo3:"/circunvalar/pista/fondo3.webp",fondo4:"/circunvalar/pista/fondo4.webp",fondo5:"/circunvalar/pista/fondo5.webp",fondo6:"/circunvalar/pista/fondo6.webp",i_rmural:"/circunvalar/pista/i_rmural.webp",i_rtoreto:"/circunvalar/pista/i_rtoreto.webp",i_rvolqueta:"/circunvalar/pista/i_rvolqueta.webp"},ma={a:1024,b:512,c:512,l:512};for(const e in lo)Mn[e][lo[e].from/{a:16,b:64,c:32}[e]]=lo[e].page;Object.assign(Bi,{bordes:"/circunvalar/cerros/bordes.webp",rotulos:"/circunvalar/cerros/rotulos.webp"},Object.fromEntries(Object.entries(mn).map(([e,[t]])=>[e,t])));function cf(e,t){const o=ma[t]/({half:2,quarter:4}[e.textures]??1),s=e.trackLayers?.[t]??ze[t].map((u,g)=>g),n=s.length,a=t==="c",i=new Uint8Array(o*o*4*n),r=new ri(i,o,o,n);if(r.colorSpace=Qt,r.wrapS=r.wrapT=Jt,r.minFilter=Se,r.magFilter=Et,r.generateMipmaps=!0,r.anisotropy=8,!globalThis.document?.createElementNS)return r;const h=ma[t],l=4096/h/(a?2:1),c=l*(4096/h),f=new ci(e.loader),p=[...new Set(s.map(u=>Math.floor(u/c)))].filter(u=>Mn[t][u]);let d=p.length;return p.forEach(u=>f.load(Mn[t][u],g=>{const m=document.createElement("canvas");m.width=o*(a?2:1),m.height=o;const v=m.getContext("2d",{willReadFrequently:!0}),x=h*(a?2:1);v.imageSmoothingQuality="high";for(let w=0;w<c;w++){const b=s.indexOf(u*c+w);if(b<0)continue;v.drawImage(g,w%l*x,Math.floor(w/l)*h,x,h,0,0,m.width,o);const y=v.getImageData(0,0,m.width,o).data,M=b*o*o*4;if(!a)i.set(y,M);else for(let k=0;k<o;k++)for(let z=0;z<o;z++){const C=4*(z+2*o*k),_=M+4*(z+o*k);i[_]=y[C],i[_+1]=y[C+1],i[_+2]=y[C+2],i[_+3]=y[C+4*o]}}--d===0&&(r.needsUpdate=!0,r.onUpdate=()=>{r.image.data=null,r.onUpdate=null})})),r}const Ws=["pasto","prado","bosque","tierra","monte","paramo","hojarasca"],Ui={near:".3*smoothstep(.6,1.,vFogDepth/edge)",far:`.78*smoothstep(900.,4600.,vFogDepth)*
        (1.-smoothstep(plain,plain+90.,(cameraPosition-vViewPosition*mat3(viewMatrix)).y))`};function ga(e,t,o){e.uniforms.edge=t.edge,e.uniforms.plain={value:2660-t.survey.datum},e.fragmentShader=`uniform float edge,plain;
`+e.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
    #ifdef USE_FOG
      gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,${Ui[o]});
    #endif`)}function lf(e){e.edge={value:2600};const t={},o=new Map,s=(c,f)=>{const p=ze[c].indexOf(f);return e.trackLayers?.[c]?e.trackLayers[c].indexOf(p):p},n=s("c","semaforo_v"),a=Ws.map(c=>s("a",c)).filter(c=>c>=0);a.length||a.push(-1);const i=c=>t[c]??=cf(e,c);function r(c,f,p){const d=c==="c",u=i(c),g=new xt({side:d?nt:un,alphaTest:d?.42:0,...p&&{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}}),m=e.textures==="full"&&!d&&af(c,e.trackLayers?.[c]),v=c==="a"?e.texture("/ground/leafy_grass_diff.webp"):null,x=c==="a"&&e.survey.cover?Ws.filter(w=>w!=="tierra").map(w=>s("a",w)).filter(w=>w>=0):[];return g.onBeforeCompile=w=>{lt(w,e),Rt(w,e),f&&ga(w,e,f),w.uniforms.layers={value:u},w.uniforms.sward={value:v},w.vertexShader=`attribute float layer;varying vec3 vPlace;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlace=vec3(uv,layer);`),w.fragmentShader=`precision highp sampler2DArray;uniform sampler2DArray layers;uniform sampler2D sward;varying vec3 vPlace;
`+w.fragmentShader.replace("#include <map_fragment>",`
          float slice=floor(vPlace.z+.5);
          vec4 texel=texture(layers,vec3(vPlace.xy,slice));
          ${c==="a"?`
            // Blades and stones for the ground close to the camera.
            if(slice==${a.map(y=>y.toFixed(1)).join("||slice==")}){
              vec3 spot=cameraPosition-vViewPosition*mat3(viewMatrix);
              float close=1.-smoothstep(9.,46.,length(vViewPosition));
              vec3 blades=texture2D(sward,spot.xz*.37).rgb;
              texel.rgb*=mix(1.,.45+4.4*dot(blades,vec3(.25,.62,.13)),close*.8);
              texel.rgb*=1.32;
            }`:""}
          diffuseColor*=texel;
          ${d?`
            // Coverage shrinks with every mip level. Keep thin bars solid.
            diffuseColor.a*=1.+.6*smoothstep(12.,70.,length(vViewPosition));`:""}
        `).replace("#include <opaque_fragment>",`
          ${d?`if(slice==${n.toFixed(1)}&&texel.g>texel.r*1.3)outgoingLight+=texel.rgb*2.6;`:""}
          #include <opaque_fragment>
        `),m&&rf(w,e,m);const b=c==="a"&&Ws.filter(y=>y!=="tierra").map(y=>s("a",y)).filter(y=>y>=0);b?.length&&us(w,e,`(${b.map(y=>"slice=="+y.toFixed(1)).join("||")}?.5:0.)`,"1.5"),x.length&&js(w,e,x.map(y=>"slice=="+y.toFixed(1)).join("||"),"diffuseColor*=texel;")},g.customProgramCacheKey=()=>"bogota-track-"+c+f+(c==="a"?a:n)+(m||"")+(m&&e.climate.street?"night":"")+(x.length?"land"+x:""),g.addEventListener("dispose",()=>{u.dispose(),e.facadeRelief?.dispose()}),g}function h(c,f){const p=e.texture(Bi[c]),d=c.startsWith("fondo")||!!mn[c];p.flipY=!1,p.anisotropy=8;const u=new xt({map:p,side:d?un:nt}),g=c==="bordes"&&!!e.survey.cover,m=!!mn[c]&&!!e.survey.cover;return d&&!m&&u.color.setScalar(1.75),(c==="senales"||c==="bordes"||c==="rotulos")&&(u.alphaTest=.45),c==="bordes"&&Object.assign(u,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),c.startsWith("i_r")&&Object.assign(u,{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),c==="pintura"&&Object.assign(u,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),u.onBeforeCompile=v=>{lt(v,e,c==="senales"?1.9:1),Rt(v,e),m&&js(v,e,c.startsWith("o-")?"near":"remote"),g&&js(v,e,"vMapUv.y<5./6."),(m||c==="bordes")&&us(v,e),f&&ga(v,e,f)},u.customProgramCacheKey=()=>"bogota-plain-"+(c==="senales")+(c==="bordes")+f+(g?"fringe":m?c.startsWith("o-")?"land":"remote":""),u}function l(){const c=new At({uniforms:{layers:{value:i("l")},density:{value:e.scene.fog.density},power:{value:1.15*e.climate.street}},transparent:!0,depthWrite:!1,blending:qe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`
        attribute float layer;
        varying vec3 vPlace;
        varying float vDepth;
        void main(){
          vPlace=vec3(uv,layer);
          vec4 eye=modelViewMatrix*vec4(position,1.);
          vDepth=-eye.z;
          gl_Position=projectionMatrix*eye;
        }`,fragmentShader:`
        precision highp sampler2DArray;
        uniform sampler2DArray layers;
        uniform float density,power;
        varying vec3 vPlace;
        varying float vDepth;
        void main(){
          vec2 across=dFdx(vPlace.xy)*512.,along=dFdy(vPlace.xy)*512.;
          float level=clamp(.5*log2(max(max(dot(across,across),dot(along,along)),1.)),0.,6.);
          vec3 light=texture(layers,vec3(vPlace.xy,floor(vPlace.z+.5)),-1.2).rgb;
          light*=(1.+.6*level)*mix(vec3(1.),vec3(1.,.87,.66),min(level*.4,1.));
          gl_FragColor=vec4(light*power*exp(-pow(density*vDepth*.45,2.)),1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});return c.addEventListener("dispose",()=>t.l.dispose()),c}return{asphalt:()=>i("a"),loose:()=>["destapado","destapado_pasto","grava","roca_via"].map(c=>s("a",c)).filter(c=>c>=0),of(c,f){const p=c!=="l"&&f in Ui?f:"",d=f==="mark",u=c+p+(d?"mark":"");return o.has(u)||o.set(u,c==="l"?l():ze[c]?r(c,p,d):h(c,p)),o.get(u)}}}const xe=2,Os=30;function ff(e){const{route:t,datum:o}=e.survey,s=Rr.map(([v,x,w])=>({x:v/10,z:x/10,y:w/10-o})).filter(v=>t.distance(v.x,v.z)<160),[n,a,i,r]=t.bounds,h=n-190,l=i-190,c=Math.ceil((a-n+380)/xe),f=Math.ceil((r-i+380)/xe),p=new Float32Array(c*f),d=new Float32Array(c*f),u=new Float32Array(c*f);for(const v of s){const x=e.ground(v.x,v.z),w=Math.max(4,Math.min(12,v.y-x)),b=(v.x-h)/xe-.5,y=(v.z-l)/xe-.5,M=Os/xe;for(let k=Math.max(0,Math.ceil(y-M));k<=Math.min(f-1,y+M);k++)for(let z=Math.max(0,Math.ceil(b-M));z<=Math.min(c-1,b+M);z++){const C=((z-b)**2+(k-y)**2)*xe*xe,_=1-C/(Os*Os);if(_<=0)continue;const S=.85*e.climate.street*(1+C/(w*w))**-1.5*_,P=z+k*c;p[P]+=S,S>d[P]&&(d[P]=S,u[P]=x)}}const g=new Uint16Array(c*f*2);for(let v=0;v<p.length;v++)g[2*v]=ye.toHalfFloat(p[v]),g[2*v+1]=ye.toHalfFloat(u[v]);const m=e.trackTextures=new me(g,c,f,Br,oe);m.name="Street lighting",m.magFilter=m.minFilter=Et,m.needsUpdate=!0,e.lampUniforms.streetMap.value=m,e.lampUniforms.streetFrame.value.set(h,l,1/(xe*c),1/(xe*f)),hf(e,s)}function hf(e,t){const o=new $t;o.setAttribute("position",new yt(t.flatMap(a=>[a.x,a.y-.12,a.z]),3)),o.computeBoundingSphere();const s=new At({uniforms:{density:{value:e.scene.fog.density},power:{value:e.climate.street}},transparent:!0,depthWrite:!1,blending:qe,vertexShader:`
      varying float vPower;
      uniform float density,power;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        eye.z+=.6;
        gl_Position=projectionMatrix*eye;
        float away=max(1.,-eye.z);
        gl_PointSize=clamp(1500./away,5.,96.);
        vPower=min(1.,60./away+.24)*power*exp(-pow(density*away,2.));
      }`,fragmentShader:`
      varying float vPower;
      void main(){
        float r=2.*length(gl_PointCoord-.5);
        if(r>1.)discard;
        float halo=pow(1.-r,3.);
        gl_FragColor=vec4((vec3(1.,.7,.38)*halo*.5+vec3(1.,.93,.78)*(1.-smoothstep(.1,.24,r))*1.5)*vPower,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),n=new li(o,s);n.name="Circunvalar • street lamps",n.layers.enable(pt),n.renderOrder=3,e.put(n,9e3,!0)}function df(){const e=[],t=[],o=[],s=[],n=ot(77),a=(c,f,p)=>{const d=e.length/3;c.forEach((u,g)=>{e.push(...u),t.push(...f),o.push(...p[g])}),s.push(d,d+1,d+2,d,d+2,d+3)},i=[.085,.064,.043],r=[.034,.026,.018],h=7;for(let c=0;c<h;c++){const f=2*Math.PI*c/h,p=2*Math.PI*(c+1)/h,d=(f+p)/2,u=(g,m,v)=>[Math.cos(g)*m,v,Math.sin(g)*m];a([u(f,.13,-.12),u(p,.13,-.12),u(p,.115,.58),u(f,.115,.58)],[Math.cos(d),.2,Math.sin(d)],[r,r,i,i])}for(const[c,f,p,d]of[[9,-.45,.46,.52],[11,.15,.52,.57],[10,.65,.5,.6],[7,1.15,.42,.62]])for(let u=0;u<c;u++){const g=2*Math.PI*(u+.5*n())/c+f,m=Math.cos(g),v=Math.sin(g),x=f+.2*(n()-.5),w=.047+.013*n(),b=(_,S,P)=>[m*_-v*S,P,v*_+m*S],y=p*Math.cos(x),M=p*Math.sin(x),k=.85+.3*n(),z=[.31*k,.36*k,.21*k],C=[.13*k,.17*k,.085*k];a([b(.05,-w*.5,d),b(.05,w*.5,d),b(y*.62,w,d+M*.8),b(y*.62,-w,d+M*.8)],[-m*Math.sin(x)*.6,.8,-v*Math.sin(x)*.6],[C,C,z,z]),a([b(y*.62,-w,d+M*.8),b(y*.62,w,d+M*.8),b(y,.004,d+M*.93),b(y,-.004,d+M*.93)],[m*.2,.95,v*.2],[z,z,z,z])}const l=new $t;return l.setAttribute("position",new yt(e,3)),l.setAttribute("normal",new yt(t,3)),l.setAttribute("color",new yt(o,3)),l.setIndex(s),l}const xa=192;function uf(e){const{rosettes:t,route:o,datum:s,cover:n}=e.survey;if(!t)return;const[a,i,r,h,l]=t,c=new Map;for(let x=0;x<a.length;x++){const w=a[x]/100,b=i[x]/100;if(o.distance(w,b)>150)continue;const y=n?.(w,b);if(y===gn.pasture||y>=gn.potato)continue;const M=Math.floor(w/xa)+":"+Math.floor(b/xa);c.has(M)||c.set(M,[]),c.get(M).push(x)}if(!c.size)return;const f=df(),p=new xt({vertexColors:!0,side:nt});p.onBeforeCompile=x=>{lt(x,e),Rt(x,e)},p.customProgramCacheKey=()=>"frailejones";const d=new Ct,u=new ue,g=new K(0,1,0),m=new ht,v=ot(1913);for(const x of c.values()){const w=new Kt(f,p,x.length);w.name="Frailejones",x.forEach((b,y)=>{const M=h[b]/100,k=Math.min(1.9,Math.max(l[b]/100,M*.55));d.compose(new K(a[b]/100,r[b]/100+2e3-s,i[b]/100),u.setFromAxisAngle(g,v()*6.28),new K(k,M,k)),w.setMatrixAt(y,d),w.setColorAt(y,m.setScalar(.8+.4*v()))}),w.computeBoundingSphere(),w.castShadow=w.receiveShadow=!0,e.put(w,330,!1,60)}}const pf=new Set(ze.a.flatMap((e,t)=>Ri(e)?[t]:[])),mf={ground:2600,near:2600,detail:330,mark:420,far:9e3,glow:9e3};function gf(e,t){const o=new $t;return o.setAttribute("position",new Pt(e.position,3)),o.setAttribute("normal",new Pt(e.normal,4,!0)),o.setAttribute("uv",new Pt(e.uv,2)),ze[e.sheet]&&o.setAttribute("layer",new Pt(e.layer,1)),o.setIndex(new Pt(t??e.index,1)),o.computeBoundingSphere(),o}function xf(e,t,o,s){const{track:n}=e,{position:a,normal:i,uv:r,layer:h,index:l}=t,c=new Map,f=[],p=m=>{const v=a[3*m],x=a[3*m+2],w=e.nearest(v,x);if(w.d>16)return null;let b=w.s,y;for(let M=0;M<2;M++)y=n.sample(b),b+=((v-y.x)*Math.sin(y.heading)-(x-y.z)*Math.cos(y.heading))/Math.max(.6,1-y.curvature*w.lateral);return y=n.sample(b),Math.abs(a[3*m+1]-y.y)>3?null:[(v-y.x)*Math.cos(y.heading)+(x-y.z)*Math.sin(y.heading),b]},d=new Map,u=m=>(d.has(m)||d.set(m,p(m)),d.get(m)),g=(m,v)=>{const x=v?m:-1-m;return c.has(x)||(c.set(x,o.position.length/3),o.position.push(a[3*m],a[3*m+1],a[3*m+2]),o.normal.push(i[4*m]/127,i[4*m+1]/127,i[4*m+2]/127),o.uv.push(...v?d.get(m):[a[3*m]+9e3,a[3*m+2]]),o.pave.push(r[2*m],r[2*m+1],s("a",h[m]))),c.get(x)};for(let m=0;m<l.length;m+=3){const v=[l[m],l[m+1],l[m+2]];if(!pf.has(h[v[0]])){f.push(...v);continue}const x=v.map(u),w=x.every(Boolean)&&Math.max(...x.map(b=>b[1]))-Math.min(...x.map(b=>b[1]))<12;o.index.push(...v.map(b=>g(b,w)))}return f}function vf(e,t){const{survey:o}=e,s=of(o,t,o);e.ground=s.height,e.nearest=t,e.farFromRoad=()=>!1,o.paved=(n,a)=>[1,2].includes(s.kind(n,a)),o.traffic=(n,a)=>s.kind(n,a)===2,o.lawn=(n,a)=>s.kind(n,a)===wn,o.green=(n,a)=>[0,wn].includes(s.kind(n,a))&&!(o.truck&&Ec(o.truck,n,a)),(globalThis.document?.createElementNS||e.drawTrack)&&yf(e)}function bf(e){const t={};for(const{sheet:o,layer:s}of e.survey.meshes)if(ze[o]&&o!=="l"){const n=t[o]??=new Set;for(const a of s)n.add(a)}return Object.fromEntries(Object.entries(t).map(([o,s])=>[o,[...s].sort((n,a)=>n-a)]))}function yf(e){const t=e.trackLayers=e.track.hills?bf(e):{},o=(a,i)=>t[a]?t[a].indexOf(i):i;e.climate.street&&ff(e);const s=lf(e);e.trackMaterials=s;const n=e.asphalt=new Map;for(const a of e.survey.meshes){const i=a.tier==="ground";let r;if(i&&a.sheet==="a"){const f=a.position,p=Math.floor(f[0]/256)+":"+Math.floor(f[2]/256);n.has(p)||n.set(p,{position:[],normal:[],uv:[],pave:[],index:[]});const d=xf(e,a,n.get(p),o);if(!d.length)continue;r=new a.index.constructor(d)}t[a.sheet]&&(a.layer=a.layer.map(f=>o(a.sheet,f)));const h=new tt(gf(a,r),s.of(a.sheet,a.tier));h.name="Circunvalar • "+a.tier+" "+a.sheet;const l=a.tier==="glow",c=l||a.tier==="mark"||a.sheet==="pintura";h.castShadow=!c&&(a.tier==="near"||a.tier==="detail"),h.receiveShadow=!l&&a.tier!=="far",c&&(h.renderOrder=1),a.tier!=="detail"&&a.tier!=="mark"&&h.layers.enable(pt),e.put(h,mf[a.tier],a.tier!=="detail"&&a.tier!=="mark",a.tier==="near"?500:1/0,a.tier==="near")}Nc(e),Wc(e),uf(e),e.survey.meshes=null}function wf(e,t,o){const s=Q(16777215,.95);for(const{position:n,normal:a,uv:i,pave:r,index:h}of e.asphalt?.values()??[]){if(!h.length)continue;const l=new $t,c=n.length/3,f=(d,u,g)=>l.setAttribute(d,new yt(u,g));f("position",n,3),f("normal",a,3),f("uv",i,2),f("pave",r,3),f("color",new Float32Array(c*3).map((d,u)=>[s.r,s.g,s.b][u%3]),3),f("bed",new Float32Array(c*3).map((d,u)=>[0,.43,9][u%3]),3),f("damage",new Float32Array(c*3),3),o&&f("grade",Array.from({length:c*2},(d,u)=>-a[3*(u>>1)+(u&1?2:0)]),2),l.setIndex(h),l.computeBoundingSphere();const p=new tt(l,t);p.name="Road surface",p.receiveShadow=!0,e.put(p,2600,!0)}e.asphalt=null}function Mf(e){const{walls:t,datum:o}=e.survey,{course:s,track:n}=e,a=1+e.survey.stageIndex,[i,r,h,l,c,f,p,d]=t,{route:u}=e.survey;for(let g=0;g<i.length;g++){if(d[g]&&d[g]!==a)continue;const m=c[g]/100+2e3-o,v=(f[g]-c[g])/100,x={x:i[g]/100,y:m,z:r[g]/100},w={x:h[g]/100,y:m,z:l[g]/100},b=p[g]===3;u.distance(x.x,x.z)>70||(b?s.post(x,Math.max(.04,w.x),v,"steel"):s.panel(x,w,v,0,0,["concrete","steel","stone",,"wood"][p[g]]))}Oc(e)}function kf(e,t,o,s){const{trees:n,route:a,hills:i,cover:r}=e.survey,[h,l,,c,f,p]=n;for(let d=0;d<h.length;d++){const u=h[d]*.1,g=l[d]*.1,m=c[d]*.05,v=p[d];if(a.distance(u,g)>(v>31?42:260)||i&&yi(i,u,g,e.ground(u,g)+m)||r&&r(u,g)>=gn.potato)continue;const x=v>31?-1:v%16>>2,w=v%4,b=o(),y=x===2,M=v>31?b<.5?14:7:y?w<2?0:w<3?1:2:x===3?11:[4,6,12,4][(w+x)%4],k=.6*s(u*.031,g*.037)+.4*o(),z=y?4873541:v>31?k>.6?7307320:5926963:k>.68?7437895:k>.5?5991741:k>.33?4808247:5465930;t({x:u,z:g,surveyed:v<32},M,m,f[d]*.05*(.9+.2*o()),Q(z,.72+.56*o()))}if(r){Gc(e,t),e.herd=$c(e);for(const{x:d,y:u,z:g,size:m}of e.herd)e.course.post({x:d,y:u,z:g},.55*m,1.4*m,"tree")}}const ys=6371624,Wt=8613972,Ro=9453869,uo=7624266,ke=2703175,de=5321765,je=6636846,Le=8478790,ws=3678489,cs=5856083,Un=2565665,Re=5058595,In=6906454,zf=4678247,Ii=14802887,Sf=[14012335,13356223,13942947,12175300,15261646,12437414];function Wo(e,t){const o=(i,r,h)=>new K(t.x+t.cos*i-t.sin*h,t.y+r,t.z+t.sin*i+t.cos*h),s=(i,r,h,l,c,f,p)=>e.box(o(i,r,h),l,c,f,t.heading,p);function n(i,r,h,l,c){e.beam(o(...i),o(...r),h,l,c)}function a(i,r,h,l,c){e.face(o(...i),o(...r),o(...h),l?o(...l):null,c)}return{at:o,box:s,beam:n,face:a}}function qi(e,t,o,s){const{face:n,beam:a,box:i}=t,{a:r,b:h,h:l,rise:c,hip:f}=e,p=o===Wt,d=r+(p?.71:.58),u=-h-.58,g=h+.62+s,m=d-f,v=l+c,x=s*.34,w=[-m,v,x],b=[m,v,x];for(const y of[u,g]){const M=[-d,l,y],k=[d,l,y];n(M,k,b,w,o),a(M,k,.17,p?.33:.15,p?Wt:de),e.barn||(i(0,l+.025,y+Math.sign(y)*.109,2*d+.15,.086,.128,cs),i(0,l-.097,y-Math.sign(y)*.04,d*2,.056,.073,ws));const z=Math.floor(2*d/.64);for(let C=0;C<z;C++){const _=d*((C+.5)*2/z-1),S=y-Math.sign(y)*.14,P=.53;a([_,l-.11,S],[_,l-.11+P*c/Math.abs(y-x),S-Math.sign(y)*P],.086,.096,Re)}}for(const y of[-1,1]){const M=[d*y,l,u],k=[d*y,l,g],z=[m*y,v,x];if(n(M,k,z,null,o),a(M,k,.155,.187,de),a(M,z,p?.19:.126,.112,p?Wt:Re),a(k,z,p?.19:.126,.112,p?Wt:Re),f<1.04){const C=x+(e.seed-.5)*.8,_=d-f*.28;i(y*_,l+.74,C,.14,.95,.76,ws),i(y*(_+.08),l+.74,C,.045,.72,.54,1381652);for(const S of[-.15,0,.15])i(y*(_+.11),l+.74,C+S,.035,.78,.056,Le)}}if(i(0,l-.044,(u+g)/2,d*2-.07,.09,g-u-.08,de),i(0,v+.036,x,2*m+.23,p?.31:.138,p?.42:.204,p?Wt:o),p)for(let y=-Math.floor(m);y<=Math.floor(m);y++)a([y,v+.22,x+.06],[y,v-.55,x-.46],.054,.058,Le),a([y,v+.24,x-.06],[y,v-.53,x+.46],.054,.058,Le)}function _f(e,t,o){const{box:s}=e;return function(a,i,r,h,l,c=!1){const f=a===0||a===2,p=a===2||a===-1?-1:1,d=(v,x,w,b,y,M,k)=>f?s(i+v,r+x,p*(t.b+w),b,y,M,k):s(p*(t.a+w),r+x,i+v,M,y,b,k),u=h*.5,g=l*.5;d(0,0,.046,h+.18,l+.174,.124,o),d(0,0,.117,h+.03,l+.044,.048,3156512),d(0,0,.143,h-.086,l-.09,.019,ke);const m=t.kind==="timber"?12561798:Ii;for(const v of[-1,1])d(0,v*g,.158,h+.12,.071,.074,m),d(v*u,0,.158,.068,l+.046,.074,m);if(d(0,.145*l,.157,h,.05,.058,m),d(0,0,.169,.054,l,.071,m),h>1.41)for(const v of[-1,1])d(v*u*.49,0,.151,.04,l,.044,m);if(d(0,-g-.079,.138,h+.32,.105,.311,12433056),d(0,g+.12,.108,h+.29,.091,.18,o),!!c)for(const v of[-1,1]){const x=v*(u+.136+h*.163);d(x,0,.069,h*.32,l+.112,.069,o);for(const w of[-g*.69,g*.69])d(x,w,.115,h*.31,.076,.034,4668717),d(x-v*h*.096,w,.143,.149,.04,.027,Un)}}}function Cf(e,t,o,s,n){const{box:a,beam:i}=t,r=e.a+.06,h=e.b+s-.06,l=e.h-.076,c=e.kind==="glazed";a(0,n*.5-.225,e.b+s*.5,2*r,n+.45,s+.19,In),a(0,n+.028,e.b+s*.5,2*r+.11,.108,s+.19,Le),a(0,l-.113,h,2*r+.32,.202,.187,de);for(const f of[-1,1]){const p=[.85,r*.57,r-.092];for(const m of p){const v=f*m;a(v,(l+n)*.5,h,.137,l-n,.134,o);for(const x of[.18,.29,l-n-.28])a(v,l-x,h,.212,.099,.206,o);if(!c)for(const x of[-1,1])Math.abs(v+x*.49)>r+.05||i([v,l-.714,h],[v+x*.552,l-.125,h],.085,.102,je)}const d=r-.86,u=f*(r+.85)*.5;a(u,n+.955,h,d,.092,.146,o),a(u,n+.16,h,d,.093,.127,de);const g=Math.floor(d/.154);for(let m=0;m<g;m++){const v=f*(.85+d*(m+.5)/g);a(v,n+.557,h,.107,.743,.048,m%7?o:de),c||a(v,n+.614,h+.014,.137,.157,.046,o)}if(a(r*f,n+.971,e.b+s/2,.132,.122,s,je),c){const m=l-n-1.08;a(u,n+1+m*.5,h-.089,d,m,.069,ke);const v=Math.ceil(d/.61);for(let x=1;x<v;x++)a(f*(.85+x*d/v),n+1+m*.5,h-.024,.053,m,.063,o);a(u,l-.63,h-.021,d,.058,.068,Ii),a(f*r,n+1+m*.5,e.b+s*.5,.073,m,s,ke)}}}function Pf(e,t){const{box:o}=t,s=e.h+e.rise+.49,n=e.a*(e.seed>.47?-.47:.38),a=-.82;o(n,s-1.46,a,.6,2.92,.56,10585459),o(n,s-.16,a,.72,.146,.676,7879715),o(n,s+.011,a,.643,.19,.61,8472371),o(n,s+.153,a,.81,.091,.753,3944489),o(n,s+.219,a,.372,.099,.366,2432537),e.chimney=t.at(n,s+.24,a)}function Af(e,t){const{a:o,b:s,h:n,seed:a,kind:i}=e,{box:r,beam:h}=t,l=i==="timber"||i==="gallery"&&a<.52,c=l?de:Sf[Math.min(5,Math.floor(a*6))],f=l?a<.27?Wt:6249043:i==="dairy"||a<.38?Ro:uo,p=i==="glazed"?zf:l?Le:a>.6?4548181:a>.27?6566697:3690309,d=["glazed","gallery","timber"].includes(i)?1.37:0,u=.41+a*.29;if(r(0,u*.5-.54,0,2*o+.18,u+1.08,2*s+.18,In),r(0,(n+u)/2,0,2*o,n-u,2*s,c),r(0,u+.072,0,2*o+.13,.116,2*s+.13,l?ws:10128762),r(0,n-.16,0,2*o+.18,.135,2*s+.15,l?je:14275517),l)for(const m of[-1,1])for(const v of[-1,1])for(let x=u+.093,w=0;x<n;x+=.205,w++){const b=(w&1)===1;r(m*o,x,v*s,b?.33:.195,.19,b?.195:.34,w%3?je:Re)}qi(e,t,f,d),Pf(e,t);const g=_f(t,e,p);for(const m of[-1,1]){const v=i==="lime"||i==="glazed",x=u+(l?1.38:1.42),w=v?1.36:1.22,b=l?.96:v?1.57:1.23;if(g(0,m*o*.59,x,b,w,!d||i==="gallery"),g(2,m*o*.59,x,b*.91,w,!1),i!=="timber"&&i!=="dairy")for(const M of[-1,1])g(m,M*s*.437,x,b*.84,w,i==="lime");else g(m,0,x,b,w,!0);r(m*(o+.15),(n-.09)/2,s-.18,.098,n-.09,.106,cs),h([m*(o+.15),n-.37,s-.18],[m*(o+.15),n-.03,s+.56],.09,.092,cs),h([m*(o+.15),.198,s-.18],[m*(o+.15),.064,s+.16],.102,.1,cs)}if(r(0,u+1.079,s+.051,1.31,2.23,.126,p),r(0,u+1.038,s+.126,1.04,2.08,.109,ys),r(0,u+1.582,s+.191,.768,.656,.049,ke),r(0,u+1.582,s+.224,.059,.663,.048,p),r(.364,u+.981,s+.244,.157,.042,.062,Un),d)Cf(e,t,p,d,u);else{const m=u+2.32;h([-1.12,m+.33,s],[1.12,m+.33,s],.16,.124,de),t.face([-1.21,m,s+.96],[1.21,m,s+.96],[1.21,m+.39,s],[-1.21,m+.39,s],f);for(const v of[-1,1])h([v*.92,m-.48,s],[v*.92,m,s+.88],.083,.095,Re)}for(let m=0;m<3;m++){const v=u*(3-m)/3;r(0,(v-.18)*.5,s+d+.297*m+.192,1.63+m*.13,v+.18,.398,7696225)}}function Df(e,t){const{a:o,b:s,h:n,kind:a}=e,{box:i,beam:r}=t,h=a==="loft",l=h||e.seed<.19,c=e.seed>.48?6570545:de;i(0,-.52,0,2*o+.13,1.41,2*s+.13,In),i(0,n/2+.065,0,2*o,n-.13,2*s,c),qi(e,t,l?Wt:e.seed>.64?5853257:uo,0);const f=h?.94:1.66,p=n-.32;i(0,p*.5+.115,s+.049,f*2+.24,p,.124,ws);for(const d of[-1,1]){const u=d*f*.5;i(u,p*.5+.119,s+.116,f-.036,p-.13,.094,ys),r([d*.084,.31,s+.2],[d*(f-.12),p-.19,s+.2],.085,.117,Le);for(const g of[.44,p-.29])i(u,g,s+.199,f-.09,.129,.054,je),i(d*f*.81,g,s+.261,f*.43,.049,.048,Un);i(d*(f+.102),n*.5,s+.104,.216,n,.231,de);for(const g of[-s,-s*.52,0,s*.52,s])i(d*o,n*.5,g,.199,n,.219,je);if(r([d*(o+.085),.32,-s+.08],[d*(o+.085),n-.17,-.14],.11,.12,Re),r([d*(o+.085),.32,s-.08],[d*(o+.085),n-.17,.14],.116,.13,Re),!h){const g=(o+f)*.5;i(d*g,1.83,s+.069,1.16,.736,.094,je),i(d*g,1.83,s+.135,.98,.568,.064,1513493);for(const m of[-.24,0,.24])i(d*g+m,1.83,s+.198,.047,.571,.093,Le);a==="stable"&&(i(d*(o-1.1),1.25,s+.122,1.386,2.32,.142,ys),i(d*(o-1.1),1.36,s+.231,1.44,.119,.119,Le),i(d*o,n*.5,s+.05,.24,n,.21,Re))}}i(0,n-.17,s+.112,f*2+.54,.257,.244,je)}function jf(e,t){const o=Wo(e.details,t);t.barn?Df(t,o):Af(t,o)}function Ff(e,t,o,s,n,a){const{a:i,b:r,y:h,heading:l}=o,c=Wo(t,o),{box:f,face:p,beam:d}=c,u=7828322,g=15131082,m=15261646,v=4668203,x=a===Wt,w=x?.27:.14,b=3.08,y=b+(x?2.16:1.75),M=r+1.72,k=-r-.58,z=.47,C=i+.57;e.buildings.push({x:o.x,z:o.z,r:Math.hypot(i,r)+1.2}),e.course.box({...o,y:h-1.6},2*i,2*r,4.78,l,"concrete"),e.course.box({...c.at(0,0,r+.73),y:h-1.41},i*2+.18,1.53,1.91,l,"stone"),f(0,-.55,0,2*i+.13,1.96,2*r+.163,u),f(0,1.735,0,2*i,2.67,2*r,m),f(0,.52,0,2*i+.031,.203,2*r+.036,n),f(0,-.28,r+.7,2*i+.02,1.32,1.5,11117709),f(0,.39,r+.73,2*i+.23,.113,1.58,g);for(const S of[k,M])if(p([-C,b,S],[C,b,S],[C,y,z],[-C,y,z],a),f(0,b-.048,S,2*C,w,.178,a),f(0,b-.158,S+.011,2*C+.06,.117,.136,n),x)for(let P=-C+.036;P<C;P+=.089){const D=.16+.096*s();f(P,b-.017,S+.088*Math.sign(S),.076,D,.031,Q(12625534,.33+.5*s()))}f(0,y,z,2*C+.13,.158,.246,a),f(i*.46,y-.17,-.37,.54,1.84,.46,m),f(i*.46,y+.72,-.37,.68,.138,.59,7946028),f(i*.46,y+.79,-.37,.46,.057,.36,v);for(const S of[-1,1]){const P=S*i;p([P,b-.07,k+.4],[P,y,z],[P,b-.07,M-.32],null,m),f(P,b-.079,z,.13,.135,M-k-.65,n);for(const D of[k,M])d([S*C,b-.071,D],[S*C,y+.11,z],.15,.22,n),d([S*(C+.074),b-.094,D],[S*(C+.074),y+.084,z],.046,.043,g);for(let D=-1;D<=1;D++)f(P+S*.027,3.83,z+D*.21,.086,.36-Math.abs(D)*.08,.12,3421743);f(P+S*.042,1.71,0,.104,1.32,.97,n),f(P+S*.109,1.73,0,.062,1.13,.816,ke),f(P+S*.154,1.73,0,.027,1.17,.054,g),f(P+S*.154,1.952,0,.028,.052,.84,g),f(P+S*.143,1.041,0,.217,.078,1.13,g)}const _=r+1.315;for(let S=-3;S<=3;S++){const P=S*(i-.13)/3;f(P,1.69,_,.117,2.6,.137,n),f(P,.619,_,.175,.42,.189,g),f(P,2.665,_,.169,.38,.172,n);for(const D of[-1,1])Math.abs(S+D)<=3&&d([P,2.424,_],[P+D*.377,2.85,_],.09,.076,n);if(!(S===-1||S===0||S===3))for(let D=1;D<=7;D++){const A=P+D/8*(i-.13)/3;f(A,.797,_,.084,.631,.047,D%2?n:g),f(A,.856,_,.146,.114,.064,n)}}f(0,2.899,_,2*i+.11,.168,.143,n),f(0,2.921,_+.08,2*i+.09,.045,.044,g);for(const S of[-1,1])f(S*(i-.13)*2/3,1.125,_,.6667*(i-.13),.082,.141,n);f(0,1.457,r+.043,1.152,2.07,.103,n),f(0,1.39,r+.109,.906,1.85,.074,4215890),f(0,1.875,r+.152,.718,.66,.042,ke);for(const S of[-1,1])for(const P of[.41,.773]){const D=i*S*P,A=r+.068;f(D,1.698,A,1.171,1.397,.107,n),f(D,1.713,A+.069,1,1.211,.069,ke),f(D,1.713,A+.115,.062,1.27,.048,g),f(D,1.949,A+.109,1.08,.061,.049,g),f(D,1,A+.013,1.33,.092,.271,g)}for(let S=0;S<3;S++)f(0,.336-.14*S,_+.265+S*.274,1.72+.16*S,.2,.39,u)}function Tf(e,t,o,s,n,a){const i=e.details;let r=null;for(let h=-s;h<=s;h++){const l=e.track.sample(t+2.18*h),c=X(l,6.27*o);if(c.y=e.ground(c.x,c.z),r&&h!==0&&h!==1){i.active=e.course.panel(r,c,1.04,52,1240,"wood"),i.box(r.clone().setY(r.y+.446),.125,1.37,.126,l.heading,6574137);for(const f of[.265,.758])i.beam(r.clone().setY(r.y+f),c.clone().setY(c.y+f),.073,.081,6310449);for(let f=0;f<13;f++){const p=r.clone().lerp(c,(f+.51)/13),d=.85+a()*.086;p.y+=d*.5+.055,i.box(p,.051,d,.128,l.heading,Q(n,.62+.49*a()))}i.active=null}r=c}}function Lf(e,t){const o=ot(2918),s=[[74,1,16,5.25,2.58,3765653,Wt,6],[1742,-1,18,5.96,2.97,4682881,uo,8],[2698,1,20,5.62,2.74,4684146,Ro,6],[2776,-1,14,5.49,2.47,2979488,Wt,8],[2814,-1,18,5.88,2.77,4747888,uo,7],[2853,1,14,5.45,2.53,2647958,Wt,6],[2904,-1,16,5.74,2.71,6322791,Ro,7],[2955,1,17,5.21,2.49,3435922,Wt,7],[2998,1,14,5.65,2.76,5011841,uo,6],[3065,-1,18,5.9,2.69,3695002,Wt,9],[3155,1,16,6.17,2.94,6976096,Ro,6]];for(const[n,a,i,r,h,l,c,f]of s){const p=e.track.sample(n),d=X(p,i*a),u=p.heading+a*Math.PI/2+.24*(o()-.5),{x:g,z:m}=d,v={x:g,z:m,a:r,b:h,heading:u,cos:Math.cos(u),sin:Math.sin(u)},{at:x}=Wo(t,{...v,y:0});let w=-1/0;for(const b of[-1,0,1])for(const y of[-1,0,1]){const M=x(b*r,0,y*h);w=Math.max(w,e.ground(M.x,M.z))}v.y=w-.147,Ff(e,t,v,o,l,c),Tf(e,n,a,f,o()<.54?l:10126420,o)}}function kn(e){return $(2306,2390,-e)*(1-$(2852,2967,-e))}function Rf(e,t,o,s){if(t>-2306||t<-2967||o.d>148)return!1;const n=o.lateral<0,a=$(n?62:9,n?148:41,o.d),i=(n?.843:.684)*kn(t)*(1-a)*(s>3?1:.73);return .69*N(e*.031,t*.021)+.31*N(t*.105,e*.127)<i}const Bf=[[[2545,-62],[2576,-17],[2597,-9],[2638,-7.3],[2664,-8.6],[2676,-24],[2686,-55]],[[2699,36],[2707,12.6],[2734,8.7],[2784,6.6],[2805,9],[2825,32]],[[2757,-71],[2775,-32],[2782,-10],[2815,-7.4],[2856,-7.9],[2877,-11],[2892,-29],[2903,-63]],[[2911,-64],[2924,-23],[2947,-8.4],[2986,-7],[3003,-8.1],[3007,-17],[3031,-52]],[[3046,34],[3054,12],[3074,8.1],[3091,8.6],[3104,17.4],[3118,43]],[[3118,-35],[3128,-18],[3140,-10.7],[3151,-9],[3161,-10],[3178,-22]]];function Uf(e){const t=e.details,o=ot(294714),s=[],n=()=>o()<.32?7630178:o()<.52?6577748:6116936;for(const a of Bf){let i=null;for(let r=1;r<a.length;r++){const h=([g,m])=>X(e.track.sample(g),m),l=h(a[r-1]),c=h(a[r]),f=Math.max(1,Math.round(l.distanceTo(c)/(2.64+.66*o()))),p=Math.atan2(c.x-l.x,l.z-c.z),d=n(),u=o()<.39;for(let g=r===1?0:1;g<=f;g++){const m=l.clone().lerp(c,g===f?1:(g+.14*(o()-.5))/f);m.x+=.22*(o()-.5),m.z+=.22*(o()-.5),m.y=e.ground(m.x,m.z);const v=1.03+o()*.21,x=m.clone();x.x+=(o()-.5)*.136,x.z+=(o()-.5)*.136,x.y+=v;const w=m.clone();if(w.y-=.22,t.active=i?e.course?.panel(i.q,m,v,22,596):e.course?.post(m,.078,v,"wood",10,358),t.beam(w,x,.128,.136,n()),i){const b=(k,z)=>k.q.clone().lerp(k.tip,z),y=(k,z)=>(k.x+=Math.cos(p)*z,k.z+=Math.sin(p)*z,k),M={q:m,tip:x};for(const k of[.36,.826]){const z=.082*(k>.6?1:-1),C=y(b(i,k),z),_=y(b(M,k),z);t.beam(C.lerp(_,-.028),_.lerp(C,-.04),.048,.119+o()*.037,d)}u&&(g===1||g===f)&&t.beam(y(b(i,.2),.059),y(b(M,.89),.059),.044,.092,d)}t.active=null,i={q:m,tip:x},s.push(m)}}}e.hamlet.rails={posts:s,clear(a,i,r){return i>-2220||i<-3040?!1:s.some(h=>(a-h.x)**2+(i-h.z)**2<r*r+3.46)}}}function If(e,t,o,s,n,a,i,r){const{pos:h,idx:l,col:c,uv:f}=e,p=h.length,d=Math.cos(a),u=Math.sin(a),g=24,m=o+s-.075,v=Q(i()<.59?16770733:16773316,1.08+.41*i());function x(b,y,M,k,z,C){h.push(t.x+d*b-u*M,m+y,t.z+u*b+d*M);const _=k*(.31+.69*Math.min(1,1+y/s+.028));c.push(v.r*_,v.g*_,v.b*_),f.push(z,C)}const w=[[-1,.012,.51],[-1,.42,.71],[-1,.83,.96],[-1,.968,.9],[-.94,1,1.06],[-.66,1,.97],[-.64,.985,.61],[-.615,1,1.02],[.615,1,.99],[.64,.985,.61],[.66,1,.98],[.94,1,1.08],[1,.968,.96],[1,.83,1.02],[1,.42,.81],[1,.012,.48]];for(let b=0;b<w.length;b++){const[y,M,k]=w[b];for(let z=0;z<=g;z++){const C=z%g*it/g,_=h.length/3,S=s*M*(1+.012*Math.sin(5*C+11*M)+.014*Math.cos(8*C+y)),P=Math.abs(y)===1,D=S*Math.cos(C),A=S*Math.sin(C),F=n*y+Math.sin(11*C+y*7)*.016;if(x(D,A,F,k*(.95+.13*i()),P?z/g*3:F/s,P?M*2:z/g*4),b&&z){const j=_-1-g;l.push(_-1,_,j-1,j-1,_,j)}}}for(let b=0;b<114;b++){const y=it*i(),M=Math.sin(y),k=Math.cos(y),z=h.length/3,C=(i()*2-1)*n,_=i(),S=i(),P=.032+i()*.099;x(s*k,s*M,C,.95,S,_),x((s+P*.59)*k+M*P,(s+P*.59)*M-k*P,C+i()*.06-.03,1.17,S+.012,_+.135),x(s*k,s*M,C+.021,.86,S+.02,_),l.push(z,z+1,z+2)}Ue(e,r,p,h.length)}function qf(e,t){const o=ot(83712),s=new Map,n=new xt({map:t,vertexColors:!0,bumpMap:t,bumpScale:.0026,side:nt});n.onBeforeCompile=r=>{lt(r,e),Rt(r,e,.31)};const a=e.bales=[];function i(r,h,l){const c=X(r,l*h,0,9*o()-4.5),{x:f,z:p}=c;if(e.nearest(f,p).d<6.55||e.control?.clear(f,p,1.5))return;const d=e.ground(f,p);if(d<e.waterLevel+2.6||Math.hypot(e.ground(f+1,p)-d,e.ground(f,p+1)-d)>.29||a.some(w=>(w.x-f)**2+(w.z-p)**2<12))return;const u=Math.floor(r.s/116);s.has(u)||s.set(u,{pos:[],idx:[],col:[],uv:[]});const g=.688+o()*.145,m=.594+.12*o(),v=1.84+.5*Math.sin(p*.014)+.27*o(),x=e.course?.box({x:f,y:d,z:p},g*2,m*2,g*1.94,v,"bale",163+64*o(),2730);a.push({x:f,y:d,z:p,radius:g,heading:v,id:x?.id}),If(s.get(u),c,d,g,m,v,o,x)}for(const[r,h,l]of[[85,498,-1],[162,789,1],[506,807,-1],[1340,1513,1],[2243,2413,-1],[2470,2720,1]])for(let c=r;c<=h;c+=17+o()*27){const f=e.track.sample(c);o()<.63&&i(f,l,7.86+7.13*o());for(let p=20+o()*18;p<138;p+=16+o()*25)o()>.16&&i(f,l,p)}for(const r of s.values()){const h=dt(r.pos,r.idx,r.col,r.uv),l=new tt(h,n);l.name="Bundled straw",l.castShadow=l.receiveShadow=l.userData.obstacle=!0,l.layers.enable(pt),Be(l,r),e.put(l,462,!1,205)}}const Vf=[[61,-24,"gallery",-13,5],[77,-32,"loft",-66],[89,17,"dairy",17,-6],[84,34,"stable",-61],[127,26,"lime",-21,6],[111,37,"loft",12],[121,-19,"timber",18,-3],[176,-25,"church",16,0],[205,-42,"loft",-8],[188,19,"glazed",-11,-7],[210,22,"barn",12],[246,31,"gallery",29,-7],[251,17,"loft",-60],[258,-18,"lime",-7,-3],[276,-25,"barn",31],[318,-30,"stable",-13,2],[333,-44,"timber",-42],[358,63,"loft",-10],[548,-29,"barn",15,-9],[593,65,"loft",-12],[625,22,"timber",-16,-1],[648,29,"stable",22],[668,-18,"glazed",13,8],[692,-33,"barn",-52],[724,25,"dairy",28,8],[740,44,"gallery",-30],[775,-18,"lime",-17,-5],[791,-29,"loft",20],[860,48,"barn",-29],[993,-59,"loft",12],[1094,19,"stable",-22,-5],[1127,32,"timber",1,5],[1166,-27,"gallery",-8,3],[1186,-18,"loft",27],[1226,-19,"dairy",9,-5],[1248,-28,"stable",69],[1342,53,"loft",18],[1534,62,"barn",-7],[1592,26,"timber",23,6],[1616,24,"loft",41],[1672,-19,"gallery",-8,-4],[1690,-30,"barn",-58],[1711,22,"stable",-7,-7],[1723,36,"lime",-30],[1775,17,"glazed",9,1],[1793,24,"loft",64],[1819,-27,"timber",31,-2],[1806,-38,"barn",9],[1855,-20,"lime",-7,1],[1897,27,"dairy",19,7],[1915,40,"stable",-38],[1936,-28,"barn",-10,3],[1945,-44,"gallery",24],[2007,61,"loft",-26],[2100,-31,"timber",-28,8],[2168,56,"stable",-11],[2238,23,"glazed",22,4],[2240,38,"barn",-30],[2281,-17,"dairy",-8,-3],[2296,-33,"loft",11],[2316,26,"timber",-23,-9],[2334,19,"barn",47],[2373,18,"lime",9,3],[2362,37,"stable",-67],[2406,-19,"gallery",18,3],[2428,-27,"loft",-30],[2468,28,"barn",-3,0],[2483,41,"glazed",-53],[2590,-48,"loft",-8]],Ef={gallery:[5.58,3.04,3.34,4.27,1.8],glazed:[5.12,3.59,3.67,3.57,2.1],timber:[4.35,2.95,3.09,4.21,.86],lime:[4.94,3.56,3.7,3.43,2.85],dairy:[4.16,3.32,3.28,3.23,.33],stable:[7.42,3.49,3.15,4.49,2.55],barn:[4.9,3.27,3.39,4.52,.62],loft:[3.15,2.21,2.52,3.42,.24],church:[4.45,8.48,5.85,5.42,2.25]},Gs=(e,t)=>Math.floor(e/24)*16384+Math.floor(t/24),Nf=[];function qn(e,t){return{point:t.entry,heading:e.sample(t.gs).heading+t.side*Math.PI*.5}}function va(e,t){const o=t.x-e.x,s=t.z-e.z,n=Math.hypot(o,s);return{x:e.x,z:e.z,u:o/n,v:s/n,span:n}}function $s(e,t,o){const s=t-e.x,n=o-e.z,a=Math.abs(s*e.cos+n*e.sin)-e.a,i=-s*e.sin+n*e.cos,r=Math.abs(i)-e.b;return{distance:Math.max(a,r),side:a,front:i}}function ba(e,t,o){let s=1/0,n=4;for(const a of e.traces){const i=t-a.x,r=o-a.z,h=i*a.v-r*a.u,l=i*a.u+r*a.v,c=Math.max(0,-l,l-a.span),f=h*h+c*c;f>=s||(s=f,n=h)}return{d:Math.sqrt(s),side:n}}function Wf(e,t){const o=new Map,s=e.width/2,n=Vf.map(([l,c,f,p,d],u)=>{const g=e.sample(l),m=Math.sign(c),v=X(g,c),x=g.heading+m*Math.PI/2+p*Math.PI/180,w=Math.cos(x),b=Math.sin(x),y=f==="barn"||f==="stable"||f==="loft",M=N(u*13.47,6.53),k=f==="church"?0:M-.5,[z,C,_,S,P]=Ef[f].map((E,V)=>E+k*[.91,.54,.34,.68,0][V]),D=t(v.x,v.z),A=d!==void 0,F=l+(d||0),j=e.sample(F),L=f==="church"?4.12:2.79+.41*M,T=X(j,m*(s+L)),R=X(j,m*(s-.17)),U={x:v.x-b*(C+(y?.29:1.04)),z:v.z+w*(C+(y?.29:1.04))},B=A?[va(R,T),va(T,U)]:[],I={x:v.x,z:v.z,y:D,s:l,d:c,angle:p,heading:x,side:m,cos:w,sin:b,kind:f,barn:y,a:z,b:C,h:_,rise:S,hip:P,seed:M,entry:T,start:R,door:U,gs:F,setback:L,traces:B,present:A},q=Math.hypot(z,C)+9,G=A?R:v;for(let E=Math.min(v.x,G.x)-q;E<Math.max(v.x,G.x)+q+24;E+=24)for(let V=Math.min(v.z,G.z)-q;V<Math.max(v.z,G.z)+q+24;V+=24){const W=Gs(E,V);o.has(W)||o.set(W,[]),o.get(W).push(I)}return I}),a=(l,c)=>o.get(Gs(l,c))||Nf;for(const l of n){if(!l.present||l.barn||l.kind==="church"||l.seed<.56&&l.s!==625)continue;const c=qn(e,l).heading;for(const f of l.seed>.67?[1,-1]:[-1,1]){const p=4.78+.83*l.seed,d=3.24+.92*l.seed,u={x:l.entry.x+f*p*Math.cos(c)+d*Math.sin(c),z:l.entry.z+f*p*Math.sin(c)-d*Math.cos(c),heading:c+l.angle*.006};if(!r(u.x,u.z,1.34)){l.well=u;break}}}function i(l,c,f,p){const d=$(1.59,4.86,p.d-s);if(!d)return f;let u=0,g=0,m=0;for(const v of a(l,c)){const{distance:x}=$s(v,l,c);if(x<=.57)return et(f,v.y,d);if(x>=6.9)continue;const w=1-$(1.78,6.9,x),b=w/(x-.57)**2;u+=v.y*b,g+=b,m=Math.max(m,w)}return g?et(f,u/g,d*m):f}function r(l,c,f=0){for(const p of a(l,c))if(p.well&&(l-p.well.x)**2+(c-p.well.z)**2<(1.14+f)**2||$s(p,l,c).distance<1.6+f||p.present&&ba(p,l,c).d<1.73+f)return!0;return!1}function h(l,c){let f=4,p=0,d=0,u=1;for(const g of a(l,c)){const{side:m,front:v,distance:x}=$s(g,l,c);if(g.well){const z=Math.hypot(l-g.well.x,c-g.well.z);u=Math.min(u,.46+.54*$(.42,1.2,z)),d=Math.max(d,.62*(1-$(.97,2.52,z)))}u=Math.min(u,.44+.56*$(-.32,1.73,x));const w=v-g.b,b=Math.max(m,Math.abs(w-1.42)-1.96),y=(1-$(.22,2.65,b))*(g.barn?.91:.64);if(d=Math.max(d,y),!g.present)continue;const M=ba(g,l,c),k=1-$(1.29,3.22,M.d);k<=p||(f=at(M.side,-3.9,3.9),p=k)}return[f,p,d,u]}return{sites:n,clear:r,height:i,features:h,near:(l,c)=>o.has(Gs(l,c))}}const Of=[6636846,8478790,6177843,6570545],ya=[5979693,6508861,5321765,6570545],Gf=6249043,Ys=3483420,Xs=2565406,oo=(e,t)=>new K(e.x,e.y+t,e.z),So=[-1,1];function wa(e,t,o,s,n,a){const i=e.details,r=t.distanceTo(o);if(r<.35)return;const h=Math.atan2(o.z-t.z,o.x-t.x),l=(s()-.47)*.081,c=()=>a[Math.floor(s()*4)],f=n===1?1.26:n===2?1.02:1.04;i.active=e.course?.panel(t,o,f,n===1?52:32,n===1?1380:784);const p=oo(o,f+.16*s());p.x+=l,i.beam(oo(o,-.29),p,.148,.157,c());const d=n===2?[.29,.62,.97]:[.34,f-.144];for(const m of d)i.beam(oo(t,m+.07*s()),oo(o,m+.07*s()),.082+.034*s(),.116+.025*s(),c());if(n!==1){i.active=null;return}const u=Math.max(2,Math.round(r/.208)),g=r/u-.043;for(let m=0;m<u;m++){const v=(m+.5)/u,x=t.clone().lerp(o,v),w=.5*x.y+.5*e.ground(x.x,x.z),b=f+.063*s()+.071*Math.sin(v*3.14);x.x+=Math.sin(h)*.074,x.z-=Math.cos(h)*.074,x.y=w+b*.5-.041;const y=c();i.box(x,g,b,.061,h,y);const M=new K(Math.cos(h)*g*.5,0,Math.sin(h)*g*.5),k=oo(x,b*.5);i.face(k.clone().sub(M),k.clone().add(M),oo(k,.078),null,y)}i.active=null}function $f(e,t){if(!globalThis.document?.createElement)return;const o=Ie(1024,512,(h,l,c)=>{h.fillStyle="#153352",h.fillRect(0,0,l,c),h.lineWidth=2,h.strokeStyle=h.fillStyle="#dee5db",h.textAlign="center",h.font="bold 44px Georgia";for(let f=0;f<t.length;f++){const p=f%8*128,d=(f>>3)*64;h.strokeRect(p+6,d+5,116,54),h.fillText(String(12+f*3+f%5),p+64,d+46)}},!1),s=[],n=[],a=[];for(let h=0;h<t.length;h++){const l=s.length/3;for(const[c,f,p]of[[0,0,0],[1,0,1],[1,1,2],[0,1,3]]){const d=t[h][p];s.push(d.x,d.y,d.z),a.push((h%8+.016+c*.968)/8,1-((h>>3)+.97-f*.94)/8)}n.push(l,l+1,l+2,l,l+2,l+3)}const i=new xt({map:o,side:nt});i.onBeforeCompile=h=>lt(h,e,1.3);const r=new tt(dt(s,n,null,a),i);r.receiveShadow=!0,e.put(r,125)}function Yf(e,t,o){const s=ot(3662+t.s),n=e.details,{gs:a,side:i,kind:r}=t,h=r==="church"||r==="gallery"||r==="lime",l=h||t.seed>.33&&!t.barn,c=t.barn?0:t.seed<.49?-1:1,f=qn(e.track,t),p=f.point,d=f.heading,u=Math.cos(d),g=Math.sin(d),m=e.ground(p.x,p.z),v=(j,L,T=0)=>new K(p.x+u*j-g*T,m+L,p.z+g*j+u*T),x=(j,L,T,R,U,B,I)=>n.box(v(j,L,T),R,U,B,d,I),w=(j,L,T,R,U)=>n.face(v(...j),v(...L),v(...T),v(...R),U),b=t.seed<.42?ya:Of,y=()=>b[Math.floor(s()*4)],M=b[1],k=b[0],z=t.barn?1.91:1.73,C=1.36,_=r==="church"?3.76:h?3.11:l?2.54:1.64,S=h?1.77:t.barn?1.14:1.41;function P(j,L){if(e.course?.post(v(j,0),.143,L,"timber"),x(j,L*.5-.16,0,.24,L+.32,.246,k),x(j,.18,0,.268,.494,.268,Ys),x(j,L-.107,0,.318,.132,.308,M),x(j,L+.01,0,.369,.084,.368,k),!!l){for(const T of[.57,1.93])x(j,T,0,.264,.098,.264,M);for(let T=0;T<4;T++){const R=.77+T*.253,U=v(j,R-.117,.124),B=v(j+.077,R,.124),I=v(j,R+.117,.124),q=v(j-.077,R,.124),G=v(j,R,.147);n.face(U,B,G,null,M),n.face(B,I,G,null,k),n.face(I,q,G,null,M),n.face(q,U,G,null,Ys)}}}function D(j,L,T){const R=j-T*.5,U=j+T*.5;x(j,L,.003,T-.34,.163,.264,M),x(j,L+.166,.003,T+.11,.124,.297,k);for(const B of So)w([R,L+.064,B*.476],[U,L+.064,B*.476],[U,L+.483,0],[R,L+.483,0],Gf),x(j,L+.038,B*.47,T+.026,.079,.084,Ys);x(j,L+.492,0,T+.187,.083,.086,M);for(const B of So){const I=j+B*(T*.5-.31);n.beam(v(I,L-.644),v(I-B*.555,L),.109,.112,k),x(I,L+.445,0,.105,.501,.116,M)}}function A(j,L,T,R,U){const B=Math.cos(T),I=Math.sin(T),q=(V,W,H)=>v(j+L*(V*B+H*I),W,H*B-V*I),G=d-L*T;n.active=e.course?.panel(q(0,0,0),q(R,0,0),U,51,1270);for(const V of[.35,U-.132])n.box(q(R*.5,V,0),R,.124,.114,G,k),n.box(q(.22,V,.086),.48,.06,.062,G,Xs);const E=Math.floor(R/(t.barn?.284:.148));for(let V=0;V<E;V++){const W=(V+.5)/E,H=U+.12*Math.sin(W*3.14)+.04*s();n.box(q(R*W,(H+.112)/2,-.048),R/E-.036,H-.112,.093,G,y())}n.beam(q(.04,.31,.06),q(R-.06,U-.14,.06),.068,.108,M),n.box(q(R-.14,.996,.092),.222,.063,.071,G,Xs),n.active=null}for(const j of So)P(j*z,h||j===c?_:1.67);const F=t.seed<.26||t.barn&&t.seed>.67;for(const j of So){const L=F?.87+s()*.65:s()*.024;A(j*(z-.134),-j,L,z-.158,S)}if(h&&D(0,_,z*2+.76),c){const j=Math.min(_,2.38);P(c*(z+C),j),l&&D(c*(z+C/2),j,C+.59),A(c*(z+C-.152),-c,t.seed>.83?.49:0,C-.31,S-.09);const L=c*(z+C);x(L,.98,.18,.375,.272,.211,t.seed<.36?4940888:8469033),x(L,1.13,.185,.411,.042,.239,3553077),x(L,1.047,.29,.269,.032,.019,Xs),o.push([v(L-.169,1.29,.14),v(L+.169,1.29,.14),v(L+.169,1.46,.14),v(L-.169,1.46,.14)])}for(const j of So){const L=-j*i,T=z+(j===c?C:0),R=v(j*T,0);let B=11.4+5.73*s()+(h?2:0);for(const H of e.hamlet.sites){if(!H.present||H.side!==i)continue;const O=(H.gs-a)*L;O>0&&(B=Math.min(B,O*.493))}const I=Math.max(1,Math.round((B-T)/2.58));let q=R;const G=t.barn?2:t.kind==="glazed"||h?1:0;for(let H=1;H<=I;H++){const O=a+L*(T+(B-T)*H/I),Y=X(e.track.sample(O),i*(e.track.width*.5+t.setback+.09*(s()-.5)));Y.y=e.ground(Y.x,Y.z),wa(e,q,Y,s,G,b),q=Y}const E=2.53+.22*s(),V=e.track.sample(a+B*L),W=e.track.width*.5+t.setback;for(let H=1;H<=2+Math.floor(t.seed*5.7);H++){const O=X(V,i*(W+H*E),0,-L*H*.18);if(e.hamlet.clear(O.x,O.z,.6)||e.nearest(O.x,O.z).d<6.2)break;O.y=e.ground(O.x,O.z),wa(e,q,O,s,2,ya),q=O}}}function Xf(e){const t=[];for(const o of e.hamlet.sites)o.present&&Yf(e,o,t);t.length&&$f(e,t)}function Vn(e){const t=new DataView(e);let o=0;const s=[],n=()=>{const a=t.getUint16(o,!0);return o+=2,a};for(;o<e.byteLength;){const a=n(),i=n(),r=[n(),n(),n()],h=new Float32Array(a*3),l=new Float32Array(a*3),c=new Float32Array(a*3),f=new Float32Array(a*2);for(let d=0;d<a;d++){let u=0;for(let v=0;v<3;v++){h[d*3+v]=t.getInt16(o+2*v,!0)/32767;const x=t.getInt8(o+v+6)*r[v];l[d*3+v]=x,u+=x*x}const g=1/Math.sqrt(u||1),m=.17+.83*t.getUint8(o+9)/255;for(let v=0;v<3;v++)l[d*3+v]*=g,c[d*3+v]=m;o+=10,f[d*2]=n()/65535,f[d*2+1]=n()/65535}const p=new Uint16Array(e,o,i);o+=i*2,s.push({pos:h,norm:l,col:c,uv:f,idx:p,extent:r})}return s}let Hs;async function Hf(){return Hs||(Hs=Vn(await He("/topography/stone.bin","Missing outcrops"))),Hs}const Kf=[["/ground/rock_face_01_diff.webp","/ground/rock_face_01_nor_gl.webp"],["/ground/rock_face_02_diff.webp","/ground/rock_face_02_nor_gl.webp"],["/ground/boulder_01_diff.webp","/ground/boulder_01_nor_gl.webp"],["/ground/rock_moss_set_01_diff.webp","/ground/rock_moss_set_01_nor_gl.webp"],["/ground/mountainside_diff.webp","/ground/mountainside_nor_gl.webp"]];function xo(e,t){const[o,s]=Kf[t],n=e.texture(o),a=e.texture(s,!0);n.flipY=a.flipY=!1;const i=new wt({map:n,normalMap:a,vertexColors:!0,normalScale:new mt(.87,.87),roughness:.98-.32*e.climate.wetness,envMapIntensity:.35,side:t<2||t===4?nt:un});return i.onBeforeCompile=r=>{lt(r,e,.71),Rt(r,e,.81),r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float lum=dot(diffuseColor.rgb,vec3(.3,.55,.15));
      vec3 cool=vec3(.82,.92,1.02)*lum;
      float moss=smoothstep(.002,.047,diffuseColor.g-diffuseColor.b*1.14);
      diffuseColor.rgb=mix(cool,diffuseColor.rgb,.24+.53*moss);
      diffuseColor.rgb*=.87+clamp(lum*1.35,.03,.52);
    `)},i}function Oo({pos:e,norm:t,col:o,uv:s,idx:n}){const a=new $t;return a.setAttribute("position",new Pt(e,3)),a.setAttribute("normal",new Pt(t,3)),a.setAttribute("color",new Pt(o,3)),a.setAttribute("uv",new Pt(s,2)),a.setIndex(new Pt(n,1)),a.computeBoundingSphere(),a}function Zf(e,t){const o=new Uint16Array(e.length),s=new Set;let n=0;for(let a=0;a<e.length;a+=3){const i=t[e[a]],r=t[e[a+1]],h=t[e[a+2]],l=Math.min(i,r,h),c=Math.max(i,r,h),f=(l*65536+(i+r+h-l-c))*65536+c;i===r||r===h||i===h||s.has(f)||(s.add(f),o[n++]=e[a],o[n++]=e[a+1],o[n++]=e[a+2])}return o.subarray(0,n)}function Qf(e){const{pos:t}=e,o=new Map,s=new Set,n=[];for(let l=0;l<t.length;l+=3){const c=[t[l],t[l+1],t[l+2]].map(f=>Math.round(f*16384)).join(",");o.has(c)||o.set(c,o.size),n.push(o.get(c))}const a=e.idx=Zf(e.idx,n);function i(l,c){const f=Math.min(l,c)*65536+Math.max(l,c);s.has(f)?s.delete(f):s.add(f)}for(let l=0;l<a.length;l+=3){const c=n[a[l]],f=n[a[l+1]],p=n[a[l+2]];i(c,f),i(f,p),i(p,c)}const r=new Set;for(const l of s)r.add(Math.floor(l/65536)),r.add(l%65536);const h=n.flatMap((l,c)=>r.has(l)?[c*3]:[]);return n.map((l,c)=>{if(r.has(l))return 1;const f=t[c*3],p=t[c*3+1],d=t[c*3+2];let u=.435**2;for(const g of h)u=Math.min(u,(f-t[g])**2+(p-t[g+1])**2+(d-t[g+2])**2);return 1-$(.011,.435,Math.sqrt(u))})}function Jf(e){const{track:t,stones:o,ground:s}=e,n=ot(88245),a=t.width*.5,i=[o[0],o[1],o[9]].map(c=>({...c})),r=i.map(Qf),h=[0,1,4].map(c=>xo(e,c)),l=new Map;for(let c=-29;c<t.length+48;c+=2.9+n()*5.6){const f=e.forest?n()<.52?-1:1:-Uo(c),p=N(c*.014,3);if(!(p<.21))for(let d=0;d<(e.forest?2:3);d++){if(n()>[.91,.73,.45][d]*at(p+.38))continue;const u=a+[4.74,11.3,25.9][d]+n()*[2.62,7.3,24][d],g=X(t.sample(c),u*f);if(e.cascade?.clear(g.x,g.z,[4,7,14][d])||e.forest&&(e.plots?.clear(g.x,g.z,4)||e.creek?.clear(g.x,g.z)))continue;const m=e.nearest(g.x,g.z),v=m.d-a-1.6;if(v<1.6)continue;const x=d?3:1.6,w=(s(g.x+x,g.z)-s(g.x-x,g.z))/(2*x),b=(s(g.x,g.z+x)-s(g.x,g.z-x))/(2*x),y=Math.hypot(w,b);if(y<(e.forest?.35:.52))continue;const M=w/y,k=b/y,z=Math.min(v*1.12,[5.8,11,19][d])*(.66+.48*n()),C=.81+n()*.31,_=n(),S=_<.33?0:_<.62?1:2,P=Math.floor(c/71)*i.length+S;l.has(P)||l.set(P,{pos:[],col:[],uv:[],idx:[],type:S});const D=l.get(P),A=D.pos.length/3,F=i[S],j=(n()-.5)*.53,L=.62+.42*n(),T=Math.abs(M*m.dx+k*m.dz)/(m.d||1),R=Math.min(z,v*.885)*(e.forest?.73:1);if(e.control?.clear(g.x,g.z,R+1.15))continue;const U=1/Math.sqrt(1+y*y),B=y*U,I=R*(1.17*U+.5*B);if(Math.sqrt(Math.max(0,1-T**2))*R+I>v+.73)continue;const q=F.extent[1]/F.extent[0],G=F.extent[2]/F.extent[0],E=[.505,.37,.14][S],V=Math.sqrt(1-E*E),W=[.065,.016,-.16][S],H=s(g.x,g.z),O=Math.cos(j),Y=Math.sin(j),J=e.alpine&&N(g.x*13,g.z*17)>.5,st=e.alpine?.74+N(g.x*.62,g.z*.76)*.62:1,Z=e.alpine?.44+N(g.x*.327,g.z*.553)*.86:1,ft=e.alpine?(N(g.z*2.7,g.x*4.8)-.5)*.6:0;for(let ct=0;ct<F.pos.length;ct+=3){const zt=F.pos[ct],gt=F.pos[ct+1],St=F.pos[ct+2],kt=(gt*q*V-St*G*E)*C*st,Mt=r[S][ct/3],vt=1-Math.abs(zt-ft),te=R*((St*G*V+gt*q*E+W)*(Z+vt*ft)-.17*Mt),Bt=R*(kt*O+zt*Y),ge=R*(zt*O-kt*Y)*(J?-1:1),bt=Bt*U-te*B,Ut=g.x-k*ge+M*bt,Tt=g.z+M*ge+k*bt,yo=s(Ut,Tt),hr=.82*(H+Bt*B+te*U-yo)+.18*te*Math.min(1.8,1/U),Wn=yo+hr*(1-Mt)-Mt*R*.062-.05;D.pos.push(Ut,Wn,Tt);const Qe=F.col[ct]*L*(.81+.19*gt)*(.97-.44*Mt)*(.61+.39*$(0,.33,Wn-yo));if(e.forest){const Ds=at((N(Ut*.63+St*.87,Tt*.61)-.24)*2.3);D.col.push(Qe*(.63-.15*Ds),Qe*(.66+.11*Ds),Qe*(.58-.36*Ds))}else D.col.push(Qe*.98,Qe,Qe*1.09)}if(D.uv.push(...F.uv),J)for(let ct=0;ct<F.idx.length;ct+=3)D.idx.push(A+F.idx[ct],A+F.idx[ct+2],A+F.idx[ct+1]);else for(const ct of F.idx)D.idx.push(A+ct)}}for(const c of l.values()){const f=new tt(dt(c.pos,c.idx,c.col,c.uv),h[c.type]);f.castShadow=f.receiveShadow=!0,f.layers.enable(pt),f.name="Rock face",e.course?.stone.addMesh(f.geometry),e.put(f,324,!1,98)}}function th(e){const{track:t,alpine:o,forest:s,stones:n}=e;if(e.andes)return;(o||s)&&Jf(e);const a=ot(3571),i=t.width*.5,r=o?[2,3,7]:[3,4,5,6,7,8],h=xo(e,3),l=r.map(c=>new ae(e,Oo(n[c]),c===2?xo(e,2):h,c===2?230:103,c===2?95:59,c===2));for(let c=-22;c<t.length+18;c+=.44+a()*(o?1.67:2.2)){const f=t.sample(c),p=o?(a()<.8?-1:1)*Uo(c):a()<.5?-1:1,d=N(c*.051,p*27);if(a()>(.22+d)*(o?1:s?.92:.43))continue;const u=o&&a()<.25,g=i+1.26+(u?1.58+a()*8.1:a()**1.56*5.7);if(t.gallery&&c>t.gallery[0]-2&&c<t.gallery[1]+2&&g<7.3)continue;const m=u?.63+a()**1.7*2.7:(.058+a()**2*.56)*(s?1.31:1),v=X(f,p*g),x=u?e.nearest(v.x,v.z).d:g,w=Math.min(m,(x-i-.91)*.54);if(w<.06)continue;const b=w*(.37+a()*.45),y=e.ground(v.x,v.z),M=Q(o?14738914:12239242,.64+a()*.64),k=u?0:Math.floor(a()*(r.length-(o?1:0)))+(o?1:0),z=a()*.54-.27,C=a()*it,_=a()*.72-.36,S=w*(.73+.56*a()),P=Math.max(.31,w*.57),D=Math.hypot(e.ground(v.x+P,v.z)-y,e.ground(v.x,v.z+P)-y)/P;if(D>1.17)continue;const A=$(.19,1.24,D);if(!l[k].add(v.x,y-(.09+.45*A)*b,v.z,z,C,_,w,b,S,M.multiplyScalar(1-.24*A))||!e.course||b<.078)continue;const j=y-(.09+.45*A)*b,L=j+b-y;e.course.stone.addStone(v.x,j,v.z,w,b,S,C),L>.399&&e.course.post({x:v.x,y:y-.12,z:v.z},.73*Math.min(w,S),.12+L,"rock")}for(const c of l)c.finish()}function eh(e){const t=[],o=[],s=[],n=[],a=ot(1276);for(const p of e.hamlet.sites)if(!(!p.chimney||p.seed<.61))for(let d=0;d<32;d++){const u=t.length/3,g=(d+.5*a())/32,m=a(),v=.73+.54*a();for(const[x,w]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(...p.chimney),o.push(x,w),s.push(g,m,v);n.push(u,u+1,u+2,u,u+2,u+3)}if(!t.length)return;const i=dt(t,n,null,o);i.setAttribute("parcel",new yt(s,3)),i.boundingSphere.radius+=28;const r=128,h=new Uint8Array(r*r);for(let p=0;p<r;p++)for(let d=0;d<r;d++)h[p+d*r]=Math.round(255*(.56*N(p/16,d/16,7)+.33*N(p/8,d/8,15)+.11*N(p/4,d/4,31)));const l=new me(h,r,r,Dn);l.wrapS=l.wrapT=Jt,l.magFilter=Et,l.minFilter=Se,l.generateMipmaps=!0,l.needsUpdate=!0;const c=new At({uniforms:{billows:{value:l},wind:{value:e.climate.wind},clock:e.lampUniforms.rainClock},depthWrite:!1,transparent:!0,vertexShader:`
      attribute vec3 parcel;
      varying vec4 flow;
      varying vec2 point;
      uniform float wind,clock;
      void main(){
        float t=fract(parcel.x+clock*.098);
        float heat=1.-exp2(-4.3*t);
        float drift=wind*10.2*t*(1.-exp2(-3.6*t));
        vec3 p=position+vec3(drift,heat*4.38+2.9*t,.176*drift);
        float turn=position.x+.78*clock-2.41*t;
        p+=vec3(cos(1.7*turn),.6*sin(.64*turn),sin(turn))*.86*heat;
        p.xz+=heat*.44*vec2(sin(parcel.y*11.),cos(parcel.y*11.));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float radius=(.16+1.86*heat+1.95*t)*parcel.z;
        mv.xy+=radius*uv;
        gl_Position=projectionMatrix*mv;
        point=uv;
        float density=(1.-smoothstep(.032,.93,t))*(1.-smoothstep(100.,310.,-mv.z));
        flow=vec4(density*parcel.z,t,parcel.y,turn);
      }
    `,fragmentShader:`
      varying vec4 flow;
      varying vec2 point;
      uniform sampler2D billows;
      void main(){
        vec2 st=point*.214+vec2(flow.z,flow.w*.012);
        float d=texture2D(billows,st).r;
        float edge=max(0.,1.1-dot(point,point)-d*.37);
        float density=flow.x*.082*smoothstep(.04,.77,d)*edge*edge;
        gl_FragColor=vec4(mix(vec3(.33,.31,.3),vec3(.71,.65,.56),flow.y+d*.37),density);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),f=new tt(i,c);f.renderOrder=2,f.name="Hearths",e.group.add(f)}let Ks;async function oh(){return Ks||(Ks=Vn(await He("/topography/yard.bin","Missing courtyard objects"))),Ks}function Vi(e,t,o){const s=e.ground(t.x,t.z);return Wo(e.details,{x:t.x,z:t.z,y:s,heading:o,cos:Math.cos(o),sin:Math.sin(o)})}function sh(e,t,o){const s=Vi(e,t,t.heading),{box:n,face:a,beam:i,at:r}=s,h=5979693,l=8478790,c=2696737;e.course?.box(r(0,-.55,0),1.46,1.21,1.45,t.heading,"stone"),n(0,.08,0,1.24,1.25,1.21,6906454),n(0,.73,0,1.16,.11,1.12,2367772);for(const f of[-1,1]){n(0,.796,f*.538,1.445,.164,.292,l),n(f*.578,.796,0,.293,.165,.79,l),n(f*.735,1.217,0,.143,2.81,.173,h),n(f*.735,1.667,0,.18,.262,.241,c),n(f*.735,2.301,0,.135,.142,1.431,l);for(const p of[-1,1])i([f*.735,1.947,0],[f*.735,2.32,p*.474],.078,.075,h),i([f*.735,2.81,0],[f*.735,2.21,p*.812],.112,.103,h);a([-1.07,2.203,f*.894],[1.07,2.203,f*.894],[1.07,2.88,0],[-1.07,2.88,0],5853257),n(0,2.16,f*.882,2.143,.106,.08,h)}n(0,2.87,0,2.198,.115,.149,l),n(0,1.66,0,1.92,.133,.137,l),n(.946,1.53,0,.064,.34,.052,c),n(1.054,1.389,0,.267,.059,.058,l);for(let f=0;f<7;f++)n(.148-f*.03,1.66,0,.025,.165,.165,10783582);i([-.042,1.66,.08],[-.045,.76,.08],.021,.021,11638895),o(1,r(-.32,.865,.49),t.heading+.23,.92,1.16)}function nh(e){e.lampUniforms&&eh(e);const t=[];if(e.yards){const n=e.texture("/ground/courtyard.webp");n.flipY=!1;const a=new xt({map:n,side:nt,alphaTest:.32,vertexColors:!0,alphaToCoverage:!0});a.name="Courtyard objects",a.onBeforeCompile=r=>lt(r,e,1.24);const i={...e,hamlet:null};for(const r of e.yards)t.push(new ae(i,Oo(r),a,94,83,!0))}function o(n,a,i,r,h=1){const l=e.yards?.[n];if(!l)return;const[c,f,p]=l.extent.map(d=>d*r/2e3);t[n].add(a.x,a.y+f,a.z,0,-i,0,c,f,p,Q(16775663,h))}function s(n,a=.026){return n.y=e.ground(n.x,n.z)-a,n}for(const n of e.hamlet.sites){if(n.well&&sh(e,n.well,o),!t.length)continue;const a=ot(n.s*341),{at:i}=Wo(e.details,n),r=n.seed>.51?-1:1;if(n.barn){if(n.seed<.69){const f=n.kind==="stable"?n.a*.53:n.a-.82;o(2,s(i(r*f,0,n.b+.68)),a()*it,.96+.17*a(),1.42),a()>.65&&o(2,s(i(r*f,0,n.b+1.55)),a()*it,.922,1.14)}(n.kind==="stable"||n.seed>.49)&&o(0,s(i(-r*(n.a+1.16),0,n.b-.78),.056),n.heading+.36*a(),.91+.18*a(),1.67);continue}if(!n.present)continue;const h=qn(e.track,n),l=Vi(e,h.point,h.heading),c=n.kind==="church"?9:n.seed<.54?0:4;for(let f=0;f<c;f++){const d=(f%2?1:-1)*(3.74+Math.floor(f*.5)*.51+.067*a()),u=s(l.at(d,0,.37+.091*a()));e.nearest(u.x,u.z).d>4.78&&o(4,u,it*a(),2.13+.65*a(),1.52+.71*a())}if(n.kind!=="church"){if(n.kind==="gallery"||n.kind==="glazed"||n.seed<.27){const f=n.kind!=="dairy"&&n.kind!=="lime";for(const p of[-1,1]){const d=s(i(p*1.52,0,n.b+(f?1.86:.693)),.022),u=1.46+.47*a();o(3,d,a()*it,u,1.25),d.y+=.179*u,o(4,d,a()*it,1.58*u,2.4)}}a()<.67&&o(1,s(i(n.a+.49,0,n.b+.356)),a()*it,1.02,1.34)}}for(const n of t)n.finish()}const zn=[14012335,13356223,13942947,12175300,15261646,12437414],Sn=[9323823,7682864,8802618,6249043,8209969];class _n extends Ps{constructor(t){super(t),this.finishes=new Map;const o=(n,a,i,r,h=null)=>{const l=n==="pane"?new wt({vertexColors:!0,side:nt,roughness:.146,metalness:.37,envMapIntensity:.81}):new xt({vertexColors:!0,side:nt,map:r,normalMap:h,normalScale:new mt(.77,.77)});l.name=n,l.onBeforeCompile=c=>{lt(c,t,.71),Rt(c,t,.26),t.forest||(c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`
          outgoingLight+=diffuseColor.rgb*vec3(.078,.088,.103);
          #include <opaque_fragment>
        `))};for(const[c,f]of i)this.finishes.set(c,{type:n,scale:a,mat:l,tint:f})};t.forest||(o("plaster",3.1,zn.map(n=>[n,Q(n,1.96)]),t.texture("/ground/white_plaster_02_diff.webp")),o("thatch",2.45,[[Wt,Q(16772545,1.77)]],t.texture("/ground/thatch_roof_angled_diff.webp"),t.texture("/ground/thatch_roof_angled_nor_gl.webp",!0)),o("gate",1.98,[[ys,Q(15454898,1.38)]],t.texture("/ground/wooden_gate_diff.webp"),t.texture("/ground/wooden_gate_nor_gl.webp",!0)),o("ceramic",3.09,[[Ro,Q(16180955,1.1)]],t.texture("/ground/clay_roof_tiles_03_diff.webp"),t.texture("/ground/clay_roof_tiles_03_nor_gl.webp",!0)),o("tile-old",2.47,[[uo,Q(16767939,1.56)]],t.texture("/ground/roof_tiles_14_diff.webp")),o("pane",2,[[ke,Q(ke,.59)]],null)),o("stone",3.05,[6906454,7696225,10585459].map(n=>[n,Q(14998988)]),t.texture("/ground/old_stone_wall_diff.webp")),o("tile",2.45,Sn.map((n,a)=>[n,Q([16773598,13942712,15848372,15192776,16047820][a])]),t.texture("/ground/clay_roof_tiles_diff.webp"),t.texture("/ground/clay_roof_tiles_nor_gl.webp",!0)),o("shingle",2.5,[[5853257,Q(16244414)],[3683120,Q(13220781)],[6249043,Q(16445152)]],t.texture("/ground/roof_slates_02_diff.webp")),o("wood",1.85,[6570545,5321765,6636846,8478790,5979693,6177843,4402468,5912873,6508861,4548181,6566697,7630178,6577748,6116936].map(n=>[n,Q(n,5.9).lerp(Q(15194310),.42)]),t.texture("/ground/weathered_brown_planks_diff.webp"),t.texture("/ground/weathered_brown_planks_nor_gl.webp",!0))}face(t,o,s,n,a){const i=this.finishes.get(a);if(!i)return this.w.details.face(t,o,s,n,a,this.active);const r=i.type+":"+Math.floor(t.x/360)+":"+Math.floor(t.z/360);this.buckets.has(r)||this.buckets.set(r,{pos:[],col:[],idx:[],uv:[],mat:i.mat});const h=this.buckets.get(r),{pos:l,col:c,idx:f,uv:p}=h,d=l.length,u=o.clone().sub(t).cross(s.clone().sub(t)).normalize(),g=new K(u.z,0,-u.x).normalize();g.lengthSq()||g.set(1,0,0);const m=u.cross(g);m.y<0&&m.negate();const v=Math.sin(t.z*.58+t.x*.7),x=(b,y)=>{const M=b.clone().sub(t),k=y*(.93+.07*v);l.push(b.x,b.y,b.z),p.push(M.dot(g)/i.scale+v,M.dot(m)/i.scale),c.push(i.tint.r*k,i.tint.g*k,i.tint.b*k)};let w=l.length/3;if(n&&o.y-t.y>2.5&&(i.type==="plaster"||i.type==="wood"))for(const[b,y]of[[0,.5],[.13,1],[.8,1],[.94,.72],[1,.36]])x(t.clone().lerp(o,b),y),x(n.clone().lerp(s,b),y),b<1&&f.push(w,w+2,w+3,w,w+3,w+1),w+=2;else{const b=i.type==="wood"||i.type==="stone"?.61:.91;x(t,b),x(o,o.y>t.y?1:b),x(s,1),f.push(w,w+1,w+2),n&&(x(n,n.y>t.y?1:b),f.push(w,w+2,w+3))}this.active&&Ue(h,this.active,d,l.length)}finish(){for(const t of this.buckets.values()){const o=new tt(dt(t.pos,t.idx,t.col,t.uv),t.mat);Be(o,t),o.layers.enable(pt),o.name="Building • "+t.mat.name,o.castShadow=o.receiveShadow=!0,this.w.put(o,this.w.forest?this.w.range:955)}this.buckets.clear()}}function Ei(e,t,o){const s=e.details,n=Math.cos(o),a=Math.sin(o),i=(l,c,f)=>new K(t.x+n*l-a*f,t.y+c,t.z+a*l+n*f),r=(l,c,f,p,d,u,g)=>s.box(i(l,c,f),p,d,u,o,g);function h(l,c,f,p,d,u=0){const g=c*.5,m=f*.5,v=i(0,l+p,-m+u),x=i(0,l+p,m-u);for(const w of[-1,1]){const b=i(w*g,l,m),y=i(w*g,l,-m);s.face(b,y,v,x,d),s.beam(b,y,.16,.17,3679257),s.beam(b,x,.15,.13,4861217),s.beam(y,v,.15,.13,4861217),s.face(i(-g,l,w*m),i(g,l,w*m),w>0?x:v,null,u===0?5912873:d)}s.beam(v,x,.15,.16,d)}return{at:i,box:r,roof:h}}function ah(e,t,o){const s=e.rand,{box:n,roof:a,at:i}=Ei(e,t,t.heading),r=o?6570545:e.forest?8478790:zn[Math.floor(s()*zn.length)],h=o?5853257:e.forest?3683120:Sn[Math.floor(s()*Sn.length)],l=3.1+s()*1.4,c=3.24+s()*2.2,f=(o?3.7:3.26)+s()*.8;if(e.course?.box(i(0,-2.48,0),2*l+.13,2*c+.13,f+2.48,t.heading,"timber"),n(0,-.96,0,2*l+.13,3.04,2*c+.13,6906454),n(0,f/2+.24,0,2*l,f-.48,2*c,r),a(f,2*l+1.22,2*c+1.34,l*(.76+s()*.32),h,o?.28:s()>.4?.08:2.41),o){for(let v=0;v<2;v++){const x=v?1:-1;n(x*.97,1.79,c+.055,1.89,2.88,.124,5321765),e.details.beam(i(x*.12,.58,c+.14),i(x*1.76,3.1,c+.14),.106,.094,8411707)}for(const v of[-1,1]){n(v*2.02,1.8,c+.085,.19,3.38,.22,4402468);for(const x of[.78,2.95])n(v*1.61,x,c+.19,.68,.069,.032,2631200);for(const x of[-c,-c*.45,0,c*.45,c])n(v*l,f*.5,x,.21,f,.18,5321765)}n(0,3.42,c+.08,4.52,.25,.23,4402468);return}n(-l*.57,f+1.43,-c*.48,.6,3.85,.56,10585459),n(-l*.57,f+3.36,-c*.48,.74,.18,.68,6568226),n(0,1.51,c+.06,1.17,2.15,.16,4402468),n(0,1.98,c+.16,.77,.66,.05,4149588);const p=s()>.45?4548181:6566697,d=e.forest||l>3.64,u=d?l+.41:1.04,g=d?1.79:1.05,m=e.details;m.face(i(-u,2.8,c+g),i(u,2.8,c+g),i(u,3.24,c-.02),i(-u,3.24,c-.02),h),n(0,2.76,c+g,u*2+.04,.155,.135,5321765),n(0,2.78,c+g+.082,u*2+.1,.079,.065,3619897),d&&n(0,.01,c+.78,2*l+.11,.72,1.57,6906454),n(0,f-.19,0,2*l+.12,.11,2*c+.1,14604231),n(0,.61,0,2*l+.15,.125,2*c+.16,10195325);for(const v of[-1,1]){const x=v*(u-.36);if(m.beam(i(x,3.17,c),i(x,2.71,c+g),.102,.1,5321765),d){for(const b of[x,v*.94])n(b,1.55,c+g-.32,.145,2.46,.145,6636846),n(b,2.57,c+g-.32,.23,.165,.22,6636846);n((x+v*.94)/2,1.17,c+g-.32,Math.abs(x)-.94,.118,.145,5321765);for(let b=1;b<11;b++)n(v*(.94+(Math.abs(x)-.94)*b/11),.75,c+g-.32,.107,.82,.057,6636846)}else m.beam(i(x,2.29,c),i(x,2.83,c+g*.8),.095,.095,5321765);const w=v*l*.63;n(w,1.99,c+.05,1.43,1.56,.12,14802120),n(w,1.99,c+.13,1.26,1.39,.06,3229259),n(w,1.99,c+.18,.088,1.42,.041,15327698),n(w,2.22,c+.18,1.28,.074,.04,15327698),n(w,1.18,c+.13,1.68,.125,.31,13287851),n(w,2.83,c+.1,1.6,.09,.21,14802120);for(const b of[-1,1]){n(w+.98*b,2,c+.072,.49,1.55,.09,p);for(const y of[1.43,2.51])n(w+.98*b,y,c+.136,.48,.074,.04,3879977)}n(v*(l+.11),f/2,c-.18,.096,f,.096,5526608),n(v*(l+.62),f,c*.015,.118,.125,2*c+1.36,4473921);for(let b=-1;b<2;b++)n(v*(l+.06),2,b*c*.62,.13,1.49,1.27,14604231),n(v*(l+.14),2,b*c*.62,.068,1.28,1.13,2965313),n(v*(l+.18),2,b*c*.62,.045,1.31,.087,14209206),n(v*(l+.18),2.22,b*c*.62,.045,.066,1.14,14209206),n(v*(l+.14),1.22,b*c*.62,.3,.11,1.46,11182477)}n(0,.35,c+.47,1.8,.24,.92,9734008),n(0,.18,c+(d?1.72:.8),2,.19,.99,9405047)}function ih(e,t){const{box:o,roof:s,at:n}=Ei(e,t,t.heading),a=e.details,i=5979693,r=3683120;o(0,-.78,0,8.52,3.54,16.3,7696225),o(0,3.45,0,8.24,5.25,16,i);for(let l=0;l<8;l++)o(0,1.1+l*.59,0,8.36,.1,16.09,4139552);s(5.85,10.8,18,5.42,r,2.25);for(const l of[-1,1])for(let c=0;c<5;c++){const f=l*4.29,p=-6.38+c*3;o(f,3.56,p,.11,2.28,1.16,11241316),o(f+l*.09,3.56,p,.12,2.06,1,2238244),o(f+l*.16,3.56,p,.064,2.08,.08,11572329),o(f+l*.16,3.94,p,.064,.08,1.02,11572329)}o(0,6.17,6.2,4.4,11.9,4.4,6177843),o(0,12.25,6.2,5.74,.3,5.74,3547420),o(0,12.02,6.2,5.21,.17,5.21,6636846),o(0,13.07,6.2,4.95,.11,4.95,8478790),o(0,14.48,6.2,5.51,.22,5.51,6636846),o(0,2.52,8.48,2.17,3.32,.19,4402468),o(0,4.39,8.55,2.74,.23,.27,8478790);for(const l of[-1,1]){o(l*1.17,2.52,8.55,.19,3.61,.27,8478790);for(let c=-6;c<=6;c++)o(l*2.39,12.74,6.2+c*.36,.08,.72,.08,6636846),o(c*.36,12.74,6.2+l*2.39,.08,.72,.08,6636846)}o(0,13.43,6.2,4.1,2.18,4.13,2236184);for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++)o(2.28*l,13.46,6.2+c*2.28,.19,2.31,.19,10846810);const h=(l,c,f,p,d)=>{const u=n(l,c+d,f);for(let g=0;g<8;g++){const m=g*it/8,v=m+it/8;a.face(n(l+Math.cos(m)*p,c,f+Math.sin(m)*p),n(l+Math.cos(v)*p,c,f+Math.sin(v)*p),u,null,r)}};h(0,14.55,6.2,4.66,2.22),h(0,15.2,6.2,2.47,11.8);for(const l of[-1,1])for(const c of[-1,1])h(l*2.17,15.04,6.2+c*2.17,.73,3.38);o(0,27.42,6.2,.13,1.83,.13,12560501),o(0,27.78,6.2,1.34,.13,.13,12560501)}function rh(e,t,o,s){const n=e.details,a=e.track,i=s*(a.width/2+2.85);let r;for(let h=t;h<=o;h+=2.92){const l=a.sample(h),c=X(l,i);c.y=e.ground(c.x,c.z);const f=1.04+e.rand()*.23;if(n.active=r?e.course?.panel(r,c,f):e.course?.post(c,.083,f,"wood",12,330),n.box([c.x,c.y+.46,c.z],.146,f+.28,.143,l.heading,6636846),r){if(o-t<20&&Math.sin(t*.351)>-.45)for(let p=1;p<13;p++){const d=r.clone().lerp(c,p/13);d.y+=.46,d.x-=s*Math.cos(l.heading)*.075,d.z-=s*Math.sin(l.heading)*.075,n.box(d,.059,1.11+.046*Math.sin(h+p*23),.156,l.heading,6636846)}for(const p of[.45,.9]){const d=new K(0,p,0);n.beam(r.clone().add(d),c.clone().add(d),.066,.136,8478790)}}n.active=null,r=c}}function ls(e,t,o,s){const n=e.details;let a;for(let i=t;i<o;i+=38){if(e.hamlet)for(let f=0;f<5;f++){const p=X(e.track.sample(i),s*7.04);if(!e.hamlet.clear(p.x,p.z,1.25))break;i+=1.75}const r=e.track.sample(i),h=X(r,s*7.04);h.y=e.ground(h.x,h.z);const l=7.1+e.rand()*.4;e.course?.post(h,.132,l,"timber"),n.box([h.x,h.y+l*.5-.3,h.z],.225,l+.74,.212,r.heading,6508861),n.box([h.x,h.y+l-.48,h.z],2.42,.15,.14,r.heading,5654847);const c=[];for(const f of[-1,0,1]){const p=X({...r,...h,bank:0},f,l-(f?.28:0));if(n.box(p,.175,.28,.138,r.heading,6651255),c.push(p),!a)continue;const d=a[f+1],u=[d];for(let g=1;g<=12;g++){const m=d.clone().lerp(p,g/12);m.y-=Math.sin(g/12*Math.PI)*.82,u.push(m)}e.cables.run(u,.021)}a=c}}function Ni(e){const o=new Uint8Array(262144);for(let n=0;n<o.length;n+=4)o.set([108,77,46,255],n);for(let n=0;n<10600;n++){const a=e()*256,i=e()*256,r=.57*Math.sin(it*(3*a+2*i)/256)+.4*Math.cos(it*5*a/256),h=8+e()*41,l=r+(e()-.5)*(n>8700?3.7:1.04),c=Math.sin(l),f=Math.cos(l),p=e()-.5,d=91+e()*154,u=d,g=d*.81+e()*12-5,m=d*.56+e()*17-9;for(let v=0;v<h;v++){const x=v/h,w=Math.floor(a+(c+p*x)*v)&255,y=((Math.floor(i+f*v)&255)*256+w)*4,M=.42+.47*Math.sin(x*Math.PI);o[y]+=(u-o[y])*M,o[y+1]+=(g-o[y+1])*M,o[y+2]+=(m-o[y+2])*M}}const s=new me(o,256,256);return s.colorSpace=Qt,s.wrapS=s.wrapT=Jt,s.magFilter=Et,s.minFilter=Se,s.generateMipmaps=!0,s.needsUpdate=!0,s}function ch(e){const t=ot(391),o=Ni(t),s=[[1.24,-.45],[1.63,.18],[1.72,.45],[1.61,.62],[1.75,.7],[1.69,1.02],[1.57,1.28],[1.65,1.32],[1.46,1.68],[1.32,1.97],[1.38,2.01],[1.23,2.26],[1,2.63],[.87,2.86],[.92,2.91],[.67,3.17],[.4,3.48],[.2,3.67],[0,3.73]],n=[],a=[],i=[],r=[],h=32;for(let f=0;f<s.length;f++){const[p,d]=s[f];for(let u=0;u<=h;u++){const g=it*(u%h)/h,m=.042*Math.sin(5*g+d)+.029*Math.cos(11*g-d*2)+.031*Math.sin(17*g+5*d),v=p*(1+m),x=d+p*(.047*Math.sin(3*g+1.6*d)+.024*Math.sin(9*g-d)),w=(.85+m*1.6)*(f<2?.36:f===2?.71:[3,6,9,13].includes(f)?.64:1),b=n.length/3;if(n.push(Math.sin(g)*v+.094*Math.sin(d*1.7),x,Math.cos(g)*v*.94),i.push(w,w,w*(f<4?.81:1)),r.push(u/h*5,x*.77),u<h&&f<s.length-1){const y=b+h+1;a.push(b,b+1,y,y,b+1,y+1)}}}for(let f=0;f<450;f++){const p=[2,4,5,7,8,10,11,14,15][Math.floor(t()*9)],d=it*t(),u=Math.sin(d),g=Math.cos(d),[m,v]=s[p],x=n.length/3,w=m*(1+.042*Math.sin(5*d+v)+.029*Math.cos(11*d-v*2)+.031*Math.sin(17*d+5*v)),b=v+m*(.047*Math.sin(3*d+1.6*v)+.024*Math.sin(9*d-v)),y=.013+.061*t(),M=.08+t()*.26,k=t(),z=t(),C=(t()-.5)*.24;for(const[_,S,P,D]of[[-y,-.066,.07,.63],[C,.19,-M,1.1],[y,-.066,.07,.73]])n.push(u*(w+S)+g*_+.094*Math.sin(v*1.7),b+P,g*(w+S)*.94-u*_),r.push(k+_,z+P),i.push(D,D,D);a.push(x,x+1,x+2)}const l=dt(n,a,i,r),c=new xt({map:o,bumpMap:o,bumpScale:.004,vertexColors:!0,side:nt});return new ae(e,l,c,340,155,!0)}function lh(e){const{track:t,rand:o,details:s}=e,n=ch(e);for(let a=25;a<t.length;a+=11+o()*30){const i=t.sample(a),r=X(i,(o()>.5?-1:1)*(14+o()*66));if(e.nearest(r.x,r.z).d<9||e.hamlet?.clear(r.x,r.z,2.4)||e.buildings.some(d=>(r.x-d.x)**2+(r.z-d.z)**2<d.r*d.r))continue;const h=e.ground(r.x,r.z),l=.7+o()*.62,c=l*(1+.14*Math.sin(r.x)),f=o()*it,p=Q(16774879,.84+.34*o());e.hamlet?.rails.clear(r.x,r.z,2.4*l)||(n.add(r.x,h-.17,r.z,0,f,0,c,l,c,p),s.box([r.x,h+2.37*l,r.z],.096,4.79*l,.096,0,6570020))}n.finish()}function fh(e){for(const t of e.hamlet.sites)e.buildings.push({x:t.x,z:t.z,r:Math.hypot(t.a,t.b)+.91}),e.course?.box({...t,y:t.y-2.2},2*t.a,2*t.b,6,t.heading,t.barn?"timber":"concrete"),t.kind==="church"?ih(e,t):jf(e,t);Xf(e),nh(e);for(const[t,o,s]of[[26,378,1],[522,936,-1],[1053,1284,-1],[1553,1796,1],[1796,2067,1],[2209,2542,-1]])ls(e,t,o,s);for(const[t,o,s]of[[377,438,-1],[918,980,-1],[1418,1521,1],[2038,2086,-1]])rh(e,t,o,s);Uf(e),lh(e)}function hh(e){const t=new _n(e),o={...e,details:t};for(const s of e.plots.sites){if(s.kind!=="cabin")continue;const n={...s,heading:s.heading+Math.sign(s.side)*Math.PI*.5};e.buildings.push({x:s.x,z:s.z,r:7}),ah(o,n,s.s===117||s.s===2090)}t.finish()}function dh(e){if(e.buildings=[],e.andes){e.survey&&Mf(e);return}if(e.steppe){ls(e,-122,712,-1),ls(e,861,1503,1),ls(e,2504,3549,1),qf(e,Ni(ot(472)));const t=new _n(e);Lf(e,t),t.finish()}else if(e.forest)hh(e);else if(e.hamlet){const t=new _n(e);fh({...e,details:t}),t.finish()}}function uh(e){const{track:t,details:o}=e,[s,n]=t.gallery,a=ot(7429),i=[],r=[],h=[],l=[],c=(C,_,S)=>X(t.sample(C),_,S),f=C=>5.26+C*.062,p=Math.round((n-s)/6),d=(n-s)/p,u=(C,_,S,P,D,A,F)=>o.box(c(C,_,S),P,D,A,t.sample(C).heading,F),g=(C,_,S,P,D)=>o.beam(c(...C),c(..._),S,P,D),m=(C,_,S,P,D=1,A=[.99,1.04,1.11])=>{const F=c(...C),j=c(..._),L=c(...S),T=c(...P),R=i.length/3,U=.215+a()*.054,B=j.distanceTo(F)*U,I=T.distanceTo(F)*U,q=a(),G=a();for(const[E,V]of[F,j,L,T].entries()){const W=(typeof D=="number"?D:D[E])*(.91+.14*a());h.push(W*A[0],W*A[1],W*A[2]),i.push(V.x,V.y,V.z)}l.push(q,G,q+B,G,q+B,G+I,q,G+I),r.push(R,R+1,R+2,R,R+2,R+3)},v=(C,_,S,P,D=!0)=>{const A=S.map(j=>[C,...j]),F=S.map(j=>[_,...j]);for(let j=0;j<S.length;j++){const L=(j+1)%S.length;m(A[j],F[j],F[L],A[L],P[j])}D&&(m(...A,.79),m(...F,.75))},x=5986128,w=3946804,b=10773293;for(let C=0;C<p;C++){const _=s+C*d,S=_+d,P=C===0||C===p-1,D=(_+S)*.5;e.course?.box(c(D,5.775,-1),1.35,d+.02,6.6,t.sample(D).heading,"concrete"),v(_,S,[[-6.33,f(-6.33)],[7.38,f(7.38)],[7.38,f(7.38)+.57],[-6.33,f(-6.33)+.57]],[[.55,.55,.084,.084],.74,.94,.71],P),v(_,S,[[-6.34,5.34],[-6.09,5.34],[-6.09,5.65],[-6.34,5.65]],[.44,.73,1.2,.82],P);const A=[_,_+.47,(_+S)*.5,S-.47,S],F=5.1,j=[-.58,.19,.64,2.1,4.35,f(F)],L=[.087,.23,.46,.51,.29,.098];for(let T=0;T<4;T++)for(let R=0;R<5;R++){const U=(B,I)=>L[I]*(.42+$(0,1.87,Math.min(A[B]-_,S-A[B]))*.7)*(1+1.23*(1-$(0,6,Math.min(A[B]-s,n-A[B]))));m([A[T+1],F,j[R]],[A[T],F,j[R]],[A[T],F,j[R+1]],[A[T+1],F,j[R+1]],[U(T+1,R),U(T,R),U(T,R+1),U(T+1,R+1)],R===1?[.95,1.04,.87]:void 0)}m([_,6.45,-1],[S,6.45,-1],[S,6.45,f(6.45)],[_,6.45,f(6.45)],.79),v(_,S,[[4.68,-.3],[5.16,-.3],[5.16,.135],[4.68,.125]],[.2,.2,.43,.32],P),v(_,S,[[-5.98,-1.62],[-5.29,-1.62],[-5.29,.19],[-5.98,.19]],[.2,.48,.73,.68],P),g([_,4.635,.008],[S,4.635,.008],.094,.035,2170394),g([_,5.097,.58],[S,5.097,.58],.012,.025,2368290);for(const T of[2.83,2.95])g([_,5.01,T],[S,5.01,T],.072,.075,a()<.36?4797226:x);u(_+3,5.024,2.893,.157,.29,.062,w);for(let T=0;T<6;T++){const R=_+a()*d,U=a()*2.49+.43,B=.017+a()*.088;m([R,5.094,U],[R+B,5.094,U],[R+.71*B,5.094,4.85],[R-.029,5.094,4.85],[.42,.4,.14,.12],[1.09,.92,.79])}u(_+1.46,-6.41,5.44,.47,.12,.19,x),g([_,-6.19,6.13],[S,-6.19,6.13],.044,.053,x),g([_,-6.19,5.84],[S,-6.19,5.84],.033,.036,x),u(_+3,-6.19,5.86,.049,.65,.051,w),C%3===1&&(u(_+3,4.993,2.55,.19,.34,.45,4671812),u(_+3,4.884,2.55,.043,.29,.39,7828838),u(_+3,4.864,2.55,.027,.093,.13,b))}for(let C=0;C<=p;C++){const _=s+C*d,S=C===0||C===p,P=S?.48:.272;if(e.course?.box(c(_,-5.61,-1.56),.66,P*2,6.1,t.sample(_).heading,"concrete"),v(_-P,_+P,[[-5.95,-1.56],[-5.3,-1.56],[-5.23,4.55],[-6.04,4.55]],[.3,[.22,.22,.52,.52],.22,.76]),v(_-P,_+P,[[-6.035,3.54],[-5.23,3.54],[-4.07,4.63],[-6.17,4.63]],[.19,.33,.31,.66]),v(_-P,_+P,[[4.09,5.14],[5.115,3.82],[5.115,5.56],[4.09,5.56]],[.16,.16,.17,.19]),v(_-P,_+P,[[-6.2,f(-6.2)-.43],[5.23,f(5.23)-.43],[5.23,f(5.23)+.01],[-6.2,f(-6.2)+.01]],[[.53,.53,.094,.094],.15,.42,.71]),u(_,-6.19,5.89,.063,.63,.055,w),u(_,5.083,1.486,.033,2.5,.053,2959653),u(_,5.006,2.86,.173,.35,.095,x),u(_,5.036,1.09,.127,.34,.162,2630945),u(_-.089,5.036,1.09,.087,.19,.032,13773067),!S)continue;const D=C===0?-1:1,A=_+P*D,F=A+D*6.4;m([F,7.93,-1.2],[A,6.11,-1.2],[A,6.11,f(6.11)],[F,7.93,1.27],.78),m([A,5.1,-1.2],[_,5.1,-1.2],[_,5.1,f(5.1)],[A,5.1,f(5.1)],.54),m([A,6.11,f(6.11)],[A,7.01,f(7.01)],[F,8.85,1.27],[F,7.93,1.27],.91),m([A,5.1,-1.2],[A,7.01,-1.2],[A,7.01,f(7.01)],[A,5.1,f(5.1)],.66),m([A,5.1,f(5.1)],[A,7.01,f(7.01)],[_,7.01,f(7.01)],[_,5.1,f(5.1)],.84),m([A,7.01,-1.2],[F,8.85,-1.2],[F,8.85,1.27],[A,7.01,f(7.01)],.8),m([_,6.45,-1.2],[A,7.01,-1.2],[A,7.01,f(7.01)],[_,6.45,f(6.45)],.8);for(const j of[-1,1]){const L=j*5.586,T=A+D*.083;u(T,L,1.85,.56,2.1,.056,1579545);for(let R=0;R<4;R++){const U=.85+R*.48,B=(I,q)=>c(T+D*.034,L+j*I,q);o.face(B(-.255,U),B(.255,U+.324),B(.255,U+.538),B(-.255,U+.215),R%2?14801596:14274479)}for(const R of[.873,2.838])u(T+.036*D,L,R,.041,.041,.021,x)}}const y=e.texture("/ground/concrete_layers_diff.webp"),M=e.texture("/ground/concrete_layers_nor_gl.webp",!0),k=new wt({map:y,normalMap:M,vertexColors:!0,normalScale:new mt(.97,.97),roughness:.82,envMapIntensity:.35,side:nt});k.onBeforeCompile=C=>lt(C,e,1.5);const z=new tt(dt(i,r,h,l),k);z.name="DN7C • Avalanche gallery",z.castShadow=z.receiveShadow=!0,z.layers.enable(pt),e.put(z,685)}function Wi(e){const t=[],o=[],s=[],n=[],a=Array.from({length:10},()=>new Gt),i={value:0},r=new Gt,h=new Gt,l=new K;e.disturbStream=(g,m)=>{if(i.value=0,h.w=0,g?.waterLoad){const{x,z:w}=g.location,b=e.creek.nearest(x,w);if(b){l.set(0,0,-1).applyQuaternion(g.rotation);const y=Math.max(.2,Math.hypot(l.x,l.z));r.set(x,w,l.x/y,l.z/y),h.set(b.flowX,b.flowZ,y,at(g.waterLoad*5))}}const v=g?.splashes;if(v)for(let x=v.length-1;x>=0&&i.value<a.length;x--){const w=v[x],b=m-w.at;b<0||b>2.32||a[i.value++].set(w.x+b*w.flowX*.78,w.z+b*w.flowZ*.78,b,w.strength)}};const c=e.creek.rows,f=c.map(()=>[]);e.stones&&ph(e,c,f);const p=new wt({roughness:.23,metalness:.025,side:nt,vertexColors:!0,envMapIntensity:.46});p.onBeforeCompile=g=>{lt(g,e,.29),Rt(g,e,.71),g.uniforms.spills={value:a},g.uniforms.obstacle={value:r},g.uniforms.channel={value:h},g.uniforms.spillCount=i,g.uniforms.riverField={value:Ze(e)},Object.assign(g.uniforms,e.shallows?.uniforms||{roadReflection:{value:null},roadMatrix:{value:new Ct},reflectionStrength:{value:0}});const m=`
      varying vec3 riverPosition;
      uniform vec4 obstacle;
      uniform vec4 channel;
      uniform vec4 spills[10];
      uniform int spillCount;
      float riverHull(vec2 p){
        vec2 delta=p-obstacle.xy;
        vec2 q=abs(vec2(dot(delta,obstacle.zw),dot(delta,vec2(-obstacle.w,obstacle.z))));
        vec2 d=q-vec2(1.37*channel.z+.13,.45);
        return length(max(d,vec2(0.)))+min(max(d.x,d.y),0.)-.37;
      }
    `;g.vertexShader=m+g.vertexShader.replace("#include <project_vertex>",`
      if(channel.w>0.){
        float gap=riverHull(transformed.xz);
        transformed.y+=.089*channel.w*(1.-smoothstep(.0,.51,abs(gap)));
      }
      for(int i=0;i<10;i++){
        if(i>=spillCount)break;
        vec4 h=spills[i];
        float radial=distance(transformed.xz,h.xy);
        float pulse=1.-smoothstep(0.,.57,abs(radial-1.79*h.z));
        transformed.y+=.039*pulse*h.w*(1.-smoothstep(.18,1.43,h.z));
      }
      riverPosition=transformed;
      #include <project_vertex>
    `),g.fragmentShader=m+`
      uniform sampler2D roadReflection;
      uniform mat4 roadMatrix;
      uniform float reflectionStrength;
      uniform sampler2D riverField;
      float riverNoise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        return texture2D(riverField,(i+.5+f*f*(3.-2.*f))/256.).r;
      }
    `+g.fragmentShader.replace("#include <color_fragment>",`
        float grade=clamp(vColor.g*6.7,.035,1.);
        float deep=smoothstep(.04,.44,vColor.r);
        float wake=clamp(vColor.b,0.,1.);
        vec2 along=vUv*vec2(1.71,.98);
        float rapid=riverNoise(along*1.17);
        float curl=riverNoise(along*vec2(.65,1.42)+rapid*.38);
        // Keep the main current flowing downstream while a second set of
        // small waves travels more slowly at the shallows.
        float time=rainClock*1.43;
        vec2 flow=vec2(along.x+rapid*.44,along.y-time);
        float swell=riverNoise(flow*vec2(1.5,2.4));
        vec2 veil=flow+vec2(.21*swell+.37*curl,.18*rapid);
        float riffle=riverNoise(veil*vec2(12.6,6.1));
        float lace=riverNoise((veil+vec2(.05*riffle,time*.3))*vec2(26.1,14.));
        float whorl=.51*riffle+.32*lace+.38*swell;
        float line=smoothstep(.39,.87,whorl*rapid+.45*curl);
        float bubbles=smoothstep(.47,.99,whorl+.23*line+.13*grade);
        float edge=(1.-deep)*(.32+.68*curl);
        float churn=clamp(.19*grade+.81*wake+.24*edge,0.,1.);
        float foam=(.016*line+churn)*bubbles;
        foam*=.41+.36*lace+.19*line;
        float lather=0.;
        if(spillCount>0||channel.w>0.){
          vec2 pos=riverPosition.xz;
          float froth=0.;
          if(channel.w>0.){
            float eddy=.3*(riffle-.5)+.19*(swell-.5);
            float contact=riverHull(pos)+eddy;
            float forward=riverHull(pos-channel.xy*.48)+eddy;
            float behind=riverHull(pos-channel.xy*1.41)+eddy;
            froth=channel.w*((1.-smoothstep(.0,.41,abs(contact)))*1.23+
              (1.-smoothstep(.04,.55,forward))*.46+(1.-smoothstep(.0,.62,behind))*.31);
          }
          for(int i=0;i<10;i++){
            if(i>=spillCount)break;
            vec4 h=spills[i];
            float d=distance(h.xy,pos)+.27*(riffle-.5)+.19*(swell-.5);
            float fade=(1.-smoothstep(.31,2.32,h.z))*h.w;
            float radius=.07+1.79*h.z;
            float wave=(1.-smoothstep(.07,.24+.19*h.z,abs(d-radius)))*.68;
            float bore=1.-smoothstep(.03,.94+1.23*h.z,d);
            froth+=fade*(wave*.67+bore*(1.-smoothstep(.47,1.96,h.z)));
          }
          froth=min(1.,froth);
          lather=froth*smoothstep(.22,.86,.54*lace+.71*riffle+.14*swell);
          foam+=lather;
          churn=min(1.,churn+froth);
        }
        vec3 current=mix(vec3(.073,.064,.043),vec3(.012,.029,.026),deep);
        diffuseColor.rgb*=mix(current*(.8+.38*riffle),vec3(.54,.56,.52),min(1.,foam));
      `).replace("#include <normal_fragment_maps>",`
        vec3 surfaceBump=vec3(riffle-.5,lace-.5,swell-.5);
        normal=normalize(normal+surfaceBump*(.065+.45*churn));
      `).replace("#include <opaque_fragment>",`
        outgoingLight+=vec3(.078,.106,.114)*lather;
        if(reflectionStrength>.0){
          // Reproject the reflected ray into the nearby tree line. Displace
          // only by the ripple normals, since the looking glass already
          // accounts for the grade and bank of the forestry road.
          vec3 here=cameraPosition-vViewPosition*mat3(viewMatrix);
          vec3 direction=normalize(here-cameraPosition);
          vec3 up=vec3(0.,1.,0.);
          vec3 actual=inverseTransformDirection(normal,viewMatrix);
          vec3 reflected=reflect(direction,normalize(mix(up,actual,.66)));
          vec4 projected=roadMatrix*vec4(here+13.8*reflected,1.);
          vec2 uv=projected.xy/max(.02,projected.w);
          float inside=1.-smoothstep(.41,.5,max(abs(uv.x-.5),abs(uv.y-.5)));
          inside*=step(.02,projected.w);
          vec3 branches=textureLod(roadReflection,clamp(uv,.002,.998),.94+churn).rgb;
          float grazing=pow(max(0.,1.-abs(dot(direction,actual))),4.);
          float coat=(.087+.68*grazing)*(1.-churn*.78)*max(0.,1.-foam);
          outgoingLight=mix(outgoingLight,branches,coat*inside*reflectionStrength);
        }
        #include <opaque_fragment>
      `)},p.defines={USE_UV:1};const d=24,u=e.gorge?174:c.length;for(let g=0;g<c.length;g++){const m=c[g];for(let v=0;v<=d;v++){const x=(v/d*2-1)*(m.radius+.89),w=m.x+m.dx*x,b=m.z+m.dz*x,y=N(w*1.63,b*1.37);let M=at((N(w*.51,b*.57)-.57)*2.4)*.26,k=0;for(const{offset:C,length:_,w:S}of f[g]){const P=(m.length-_)/S,A=at((4.1-P)*.227)*at(P+1.6)*at(1-Math.abs(x-C)/(S*(1.46+.15*P)));M+=A*(.9+.3*y),k+=A*(.13-.046*P)}M=at(M);const z=m.y+(y-.5)*(.047+.097*M+.49*m.steep)+k;if(t.push(w,z,b),o.push(Math.max(0,z-e.ground(w,b)),m.steep,M),n.push(x,m.length),g&&v){const C=t.length/3-1;s.push(C-1,C-d-2,C,C,C-d-2,C-d-1)}}if(g%u===0&&g>0||g===c.length-1){const v=dt(t,s,o,n),x=new tt(v,p);x.name=e.gorge?"Bicaz • river":"Păltiniș • stream",x.receiveShadow=!0,e.put(x,e.gorge?324:145),t.splice(0,t.length-(d+1)*3),o.splice(0,o.length-(d+1)*3),n.splice(0,n.length-(d+1)*2),s.length=0}}}function ph(e,t,o){const s=xo(e,3),n={...e,creek:null},a=[4,6,8].map(r=>new ae(n,Oo(e.stones[r]),s,76,42,!0)),i=ot(408);for(let r=0;r<t.length;r++){const h=t[r];for(let l=0;l<4;l++){const c=(i()-.5)*1.95,f=(l===1?c:Math.sign(c)*(.73+i()*.55))*h.radius,p=.09+Math.pow(i(),2.03)*(l===1?1.18:l===2?.35:.81),d=h.x+h.dx*f,u=h.z+h.dz*f,g=e.ground(d,u);if(g>h.y+1.57||e.nearest(d,u).d<Oi(e)+p)continue;const m=Q(13355183,.46+.6*i()),v=a[Math.floor(i()*3)],x=i()*.12,w=i()*6.28,b=p*(.58+i()*.48);if(v.add(d,g-.07*p,u,x,w,0,p,b,p*(.6+i()*.77),m),g+b>h.y-.09&&g<h.y+.24)for(let y=Math.max(0,r-1);y<Math.min(t.length,r+5);y++)o[y].push({offset:f,length:h.length,w:.06+p*.87})}}for(const r of a)r.finish()}const Oi=e=>e.track.width*.5+1.19;function mh(e){const{track:t,details:o}=e,[s,n]=t.bridge,a=Oi(e),i=ot(3159);ni(e,a+.21,t.width*.5+.478,.158,.57);const r={},h=[],l=[],c=[],f=[],p=(w,b,y)=>X(t.sample(w),b,y),d=(w,b,y,M,k,z,C)=>o.box(p(w,b,y),M,k,z,t.sample(w).heading,C);function u(w,b,y,M,k,z=.9,C=.67){const _=[w,b,y,M].map(L=>p(...L)),S=h.length/3,P=2+i()*1.76,D=i(),A=i(),F=_[0].distanceTo(_[1])/P,j=_[0].distanceTo(_[3])/P;for(let L=0;L<4;L++){const T=_[L],R=Q(k,(L>1?z:C)*(.84+.31*i()));h.push(T.x,T.y,T.z),l.push(R.r,R.g,R.b),c.push(D+(L===1||L===2?F:0),A+(L>1?j:0))}f.push(S,S+1,S+2,S,S+2,S+3)}function g(w,b,y,M,k,z,C=16774367){const _=[[w,y],[b,y],[b,M],[w,M]];for(let S=0;S<4;S++){const P=_[S],D=_[(S+1)%4];u([...P,k],[...D,k],[...D,z],[...P,z],C,1.04,.59)}u(..._.map(S=>[...S,z]),C,1.08,1.06),u(..._.map(S=>[...S,k]),C,.49,.43)}const m=t.width*.5;g(s-1,n+1,-a-.21,a+.21,-.57,-.077);for(const w of[s-1.11,n+1.11]){g(w-1.5,w+1.5,-a-.48,a+.48,-7,-.32,13287851);for(const b of[-1,1]){const y=b*a;e.course?.box(p(w,y,-.38),.58,.76,1.53,t.sample(w).heading,"concrete"),g(w-.38,w+.38,y-.29,y+.29,-.38,1.08,16776434),g(w-.45,w+.45,y-.32,y+.32,1.078,1.153,12040366);const M=w+(w<s?-.395:.395),k=t.sample(w).heading;d(M,y,.627,.452,.831,.026,16181723);for(let z=0;z<3;z++){const C=.257+z*.245,_=M+(w<s?-.019:.019),S=p(_,y-.217*b,C),P=p(_,y+.217*b,C+.186),D=new K(0,.114,0);o.face(S,P,P.clone().add(D),S.clone().add(D),11478037)}o.box(p(w,y,1.249),.145,.192,.085,k,3681831),d(w-.047,y,1.249,.121,.137,.025,b>0?14956306:16248279)}}for(const w of[-1,1]){const b=w*a;for(let y=0;y<10;y++){const M=s-1+y*2;g(M,M+1.986,w*(m+.49),w*(a+.183),-.12,.158,y%3?16774636:14803667);for(let C=0;C<2;C++){const _=M+C,S=C?3553590:14275518;u([_,w*(m+.478),-.029],[_+.986,w*(m+.478),-.029],[_+.986,w*(m+.478),.153],[_,w*(m+.478),.153],S,1.36,.98)}if(y){const C=M,_=h.length,S=e.course?.box(p(C,b,.158),.17,.166,.92,t.sample(C).heading,"concrete",74,11900);S&&(S.railFace=2),g(C-.083,C+.083,b-.085,b+.085,.158,1.014),Ue(r,S,_,h.length),o.active=S,d(C,b,1.046,.202,.064,.21,6906964),d(C,b,.178,.24,.046,.251,6644562),y%2===0&&d(C,b-w*.096,.835,.035,.126,.069,w>0?14300193:15720143)}const k=M+(y?.083:.27),z=M+2-(y===9?.27:.083);o.active=e.course?.panel(p(k,b,.224),p(z,b,.224),.85,52,7300,"steel"),o.active&&(o.active.railFace=3);for(let C=1;C<=6;C++){const _=M+C*.292;d(_,b,.634,.026,.813,.031,i()<.25?7951410:5658951)}for(const C of[.271,.785,1.043])o.beam(p(k,b,C),p(z,b,C),C>1?.132:.071,C>1?.081:.054,C>1?8666413:7623236),o.beam(p(k,b,C+.035),p(z,b,C+.035),.076,.016,10714713);o.active=null}for(const y of[1.32,a-.66]){const M=w*y;o.beam(p(s,M,-.8),p(n,M,-.8),.079,.77,4669494);for(const k of[-.57,-1.16])o.beam(p(s,M,k),p(n,M,k),.34,.086,5983035)}}const v=new wt({map:e.texture("/ground/concrete_layers_diff.webp"),normalMap:e.texture("/ground/concrete_layers_nor_gl.webp",!0),vertexColors:!0,side:nt,roughness:.72,envMapIntensity:.35});v.onBeforeCompile=w=>lt(w,e,1.34);const x=new tt(dt(h,f,l,c),v);Be(x,r),x.name="Păltiniș • bridge",x.castShadow=x.receiveShadow=!0,x.layers.enable(pt),e.put(x,172),Wi(e)}function Gi(e,t){const o=new wt({roughness:.27,metalness:.012,vertexColors:!0,side:nt,transparent:t,depthWrite:!t,envMapIntensity:.61});return o.forceSinglePass=!0,o.defines={USE_UV:1},o.onBeforeCompile=s=>{lt(s,e,.71),s.uniforms.flowNoise={value:Ze(e)},s.fragmentShader=`
      uniform sampler2D flowNoise;
      float currentAt(vec2 st){
        vec2 i=floor(st),q=fract(st);
        return texture2D(flowNoise,(i+q*q*(3.-2.*q)+.5)/256.).r;
      }
      float jetAt(vec2 st){
        // The texture coordinates follow the falling water. A coarse
        // derivative of the distorted coordinates otherwise averages the
        // visible foam out to a flat grey at the first road bend.
        return textureLod(flowNoise,(st+.5)/256.,0.).r;
      }
    `+s.fragmentShader.replace("#include <color_fragment>",`
        float steep=vColor.r;
        float foam=vColor.g;
        float broken=vColor.b;
        // A broken lip feeds distinct runs of water. The outer strands
        // wander over the stone while the deeper jets remain coherent.
        vec2 st=vUv;
        float undulation=currentAt(st*vec2(2.35,1.66)+1.2);
        st.x+=steep*(.33*(undulation-.5)+.063*sin(st.y*13.+st.x*1.52));
        float bend=currentAt(vec2(st.x*1.95,st.y*2.7));
        float stones=currentAt(vec2(st.x*2.3,st.y*1.83)+1.4*bend);
        vec2 drift=vec2(st.x,st.y-rainClock);
        float wave=currentAt(drift*vec2(4.,4.7));
        vec2 sheet=drift+vec2(.21*wave+.17*bend+.14*stones,.092*bend);
        float strands=currentAt(sheet*vec2(18.,9.2));
        float film=currentAt((drift+vec2(.13*wave+.05*strands,.037*stones))*vec2(44.,24.));
        float rivulet=currentAt((st+vec2(bend*.27,0.))*vec2(4.7,.74));
        float ripple=.23*wave+.39*strands+.38*film;
        float spray=smoothstep(.22,.85,ripple+.25*stones);
        float root=currentAt(vec2(st.x*2.35+.32*stones,st.y*.51));
        float runner=currentAt(drift*vec2(16.1,3.8)+vec2(.52*bend,.37*rivulet));
        float thrum=.19*stones+.42*rivulet+.18*runner+.24*root;
        float gaps=smoothstep(.34,.75,thrum+.14*spray);
        float fringe=.14*stones+.39*root+.28*film+.19*wave;
        float lace=(.67*spray+.53*foam+.23*steep)*smoothstep(.33,.69,thrum);
        float white=clamp(.06*foam+lace*(.44+.36*steep),0.,1.);
        white*=.17+.83*gaps;
        white*=smoothstep(.08,.72,broken+.57*(fringe-.59));
        float jets=currentAt(vec2(st.x*11.+undulation*2.,st.y*1.6));
        float beads=currentAt((drift+vec2(.021*film,.03*strands))*vec2(92.,37.));
        white=clamp(white+steep*spray*(.75*(beads-.5)+.18*jets),0.,1.);
        vec2 chute=vec2(vUv.x,6.65*vUv.y);
        vec2 runoff=chute-vec2(0.,6.65*rainClock);
        float braid=jetAt(runoff*vec2(5.52,2.18));
        float fizz=jetAt(runoff*vec2(24.1,14.4)+3.16*braid);
        float flurry=jetAt(runoff*vec2(63.8,25.9)+vec2(.97*wave,runner));
        float churn=2.83*(.36*braid+.4*fizz+.24*flurry-.5);
        float race=jetAt(vec2(chute.x*2.7+.51*bend,chute.y*.65));
        float gapsInFlow=smoothstep(.18,.84,.42*thrum+.58*race+.09*churn);
        white=clamp(white+steep*.29*churn,0.,1.);
        white*=mix(1.,.026+1.07*gapsInFlow,steep);
        vec3 low=mix(vec3(.009,.022,.021),vec3(.052,.073,.076),ripple);
        vec3 ice=vec3(.65,.734,.78)*(.12+.29*spray+.37*ripple+.22*runner+.23*beads);
        ice*=.37+.69*smoothstep(.27,.69,.76*root+.24*strands+.16*rivulet);
        diffuseColor.rgb=mix(low,ice,white);
        ${t?`
          diffuseColor.a*=.63*broken*smoothstep(.34,.78,thrum)*(.16+.92*spray);
          diffuseColor.a*=clamp(.65+.81*churn+.3*runner,.0,1.22);
          diffuseColor.a*=smoothstep(.085,.61,root+.13*runner);
          diffuseColor.rgb=mix(ice,vec3(.88,.9,.93),.11*spray);
          if(diffuseColor.a<.077)discard;
        `:`
          // Reveal the dark face behind the water in the thin margins.
          float border=mix(.0,.56,steep);
          if(broken+.84*(fringe-.5)<border)discard;
          diffuseColor.rgb*=mix(1.,.52+1.23*jets+.22*churn,.72*steep);
        `}
      `).replace("#include <normal_fragment_maps>",`
        vec3 froth=vec3(film-.5,wave-.5,strands-.5);
        normal=normalize(normal+froth*(.51+.65*white));
      `).replace("#include <opaque_fragment>",`
        outgoingLight+=diffuseColor.rgb*(.068+white*.13);
        #include <opaque_fragment>
      `)},o.customProgramCacheKey=()=>t?"braided falls":"mountain water",o}function gh(e){const{rows:t,pools:o,project:s}=e.cascade,n=[],a=[],i=[],r=[],h=21;let l=-1;for(const f of t){const{u:p,y:d,v:u,grade:g,time:m,width:v,length:x}=f;if(Math.abs(p)<5.36){l=-1;continue}const w=n.length/3,b=$(.12,1,g),y=o.reduce((M,k)=>Math.max(M,1-$(.2,2.18,Math.abs(k.u-p))),0);for(let M=0;M<=h;M++){const k=2*M/h-1,z=1-Math.abs(k),C=N(k*3.1+3.46,x*.57),_=N(k*12.18,x*2.54),S=1-$(.65,1,Math.abs(k)),P=N(.88*k+1.34,.83*x),D=b*(.27*(P-.5)+.081*Math.sin(.82*x+k)),A=s(p-((C-.45)*.41+.3*(P-.33))*b,u+k*(v+.44)+D,d),F=(C-.38)*.33+(_-.5)*.136-.39*(1-S);n.push(A.x,A.y+F,A.z),a.push(k*2.42+D*.28,m);const j=at(.196+.31*b+.42*C+.92*y+.051*_);if(i.push(b,j,$(0,.31,z)),M&&l>=0){const L=l+M,T=w+M;r.push(L-1,L,T-1,L,T,T-1)}}l=w}const c=new tt(dt(n,r,i,a),Gi(e,!1));c.name="Alpine torrent",c.receiveShadow=!0,c.layers.enable(pt),e.put(c,431)}function xh(e){const{project:t,profile:o}=e.cascade,s=ot(83759),n=[],a=[],i=[],r=[];for(const[l,c]of[[11.75,13.71],[19.64,21.97],[29.99,34.02],[41.81,46.84]]){const f=o(c),p=o(l),d=f.y-p.y,u=Math.sqrt(2*d/9.81);for(let g=0;g<23;g++){const m=.81*(g/11-1)+.079*Math.sin(1.13*g+l)+.038*(s()-.5),v=(s()-.5)*.84,x=.011+.095*s()**1.4,w=.085+1.18*s();for(let b=0;b<=32;b++){const y=b/32,M=4*y*(1-y),k=c-(c-l+w)*y-.14*M*Math.cos(4*g),z=f.v+(p.v-f.v)*y+.22*Math.sin(y*5+g)*M,C=(f.width*(1-y)+p.width*y)*(1+.17*Math.sin(g+y*4)),_=f.y-(d+.17)*y*y+.13,S=n.length/3;for(const P of[-1,0,1]){const D=m*C+v*y+P*x*(1+.9*y+.29*Math.sin(b*2.47+g)),A=t(k+.054*Math.sin(.53*b+g+P),z+D,_);if(n.push(...A),i.push(g*1.71+D*2.58,y*u),a.push(.93,1,(P===0?1:.016)*$(-.1,.08,y)*(1-$(.93,1,y))),b&&P>-1){const F=S+P+1;r.push(F-4,F-3,F-1,F-3,F,F-1)}}}}}const h=new tt(dt(n,r,a,i),Gi(e,!0));h.name="White water",h.renderOrder=1,e.put(h,325)}function vh(e){const{pools:t,project:o}=e.cascade,s=ot(71048),n=[],a=[],i=[],r=[],h=[];for(const p of t)for(let d=0;d<512;d++){const u=(s()-.5)*p.width*1.64,g=o(p.u-.4*s(),p.v+u,p.y+.13),m=o(p.u-1.6*s(),p.v+u+(s()-.5)*3.9,p.y+.66+3.68*s()).sub(g),v=s(),x=d<41,w=x?.52+.81*s():.009+.044*s()**2,b=x?1.46+.47*s():.42+.69*s(),y=n.length/3;for(const[M,k]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(...g),a.push(M,k),r.push(...m),h.push(v,w,b);i.push(y,y+1,y+2,y,y+2,y+3)}const l=dt(n,i,null,a);l.setAttribute("eject",new yt(r,3)),l.setAttribute("parcel",new yt(h,3)),l.boundingSphere.radius+=6;const c=new At({transparent:!0,depthWrite:!1,uniforms:{clock:e.lampUniforms.rainClock},vertexShader:`
      uniform float clock;
      attribute vec3 eject,parcel;
      varying vec3 puff;
      void main(){
        float t=fract(clock/parcel.z+parcel.x);
        float sec=t*parcel.z;
        float atom=step(.24,parcel.y);
        vec3 p=position+eject*sec*mix(1.,.51,atom);
        p.y-=sec*sec*mix(4.905,.47,atom);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        mv.xy+=uv*parcel.y*mix(vec2(.72,1.43),vec2(1.11,1.),atom);
        gl_Position=projectionMatrix*mv;
        float fade=smoothstep(0.,.14,t)*(1.-smoothstep(.54,1.,t));
        puff=vec3(uv,fade*mix(.68,.104,atom));
      }
    `,fragmentShader:`
      varying vec3 puff;
      void main(){
        float f=max(0.,1.-dot(puff.xy,puff.xy));
        gl_FragColor=vec4(.74,.808,.86,f*f*puff.z);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),f=new tt(l,c);f.name="Spindrift",f.renderOrder=2,e.put(f,154)}function bh(e){const{project:t,profile:o}=e.cascade,s=ot(131),n=xo(e,2),a=xo(e,3);for(const h of[n,a])h.roughness=.45,h.envMapIntensity=.56;const i=[2,3,5,7].map(h=>new ae({...e,cascade:null},Oo(e.stones[h]),h===2?n:a,h===2?285:148,115,!0));function r(h,l,c,f){const p=o(h);!f&&p.grade>.85&&(l=Math.sign(l)*Math.max(Math.abs(l),p.width+.46+c*1.09));const d=t(h,p.v+l,p.y);if(e.nearest(d.x,d.z).d<e.track.width*.5+1.4+c*1.35)return;const g=e.ground(d.x,d.z),m=f?Math.max(.15,d.y-g+c*(.21+.53*s())):c*(.53+.67*s());if(f&&m>c*2.35)return;const v=c*(.72+.42*s()),x=Q(f?12635344:14278366,.31+.66*s()),w=c>1.17?0:1+Math.floor(s()*3),b=f?g:g-m*.27;i[w].add(d.x,b,d.z,.63*s()-.29,it*s(),.81*s()-.42,c,m,v,x)}for(const h of[-1,1]){for(let l=6.9;l<69;l+=.18+s()*1.08){const c=.21+1.99*s()**1.69;r(l,h*(o(l).width+c*.81+.84*s()-.45),c,!1)}for(let l=9;l<67;l+=.92+2.01*s())o(l).grade<.75&&r(l,h*(.06+s()*.94)*o(l).width,.38+.92*s(),!0)}for(const[h,l,c]of[[11.75,2.89,1.14],[11.28,3.21,1.33],[12.15,3.46,1.28],[12.42,3.61,1.66],[12.01,4.52,1.79],[11.94,-3.18,1.13],[12.55,-3.25,1.32],[12.78,-3.78,1.54],[13.46,-3.14,1.23],[13.26,4.05,1.35],[13.96,2.73,1.44]])r(h,l,c,!1);for(const h of i)h.finish()}function yh(e){const{project:t,frame:o}=e.cascade,s=(n,a,i,r,h,l,c)=>e.details.box(t(n,a,i),r,h,l,o.heading,c);for(const n of[1,-1]){s(n*5.58,0,-.31,1.08,.67,6.17,5328712),s(n*5.63,0,.026,1.09,.135,6.24,9933959),s(n*5.69,0,-1.34,.33,1.89,3.8,1975076);for(const a of[-1,1])s(n*6.02,1.59*a,-1.32,1.32,2.77,.57,6842206),s(n*6.06,1.59*a,.097,1.46,.12,.66,9210238)}}function wh(e){e.stones&&bh(e),yh(e),gh(e),xh(e),vh(e)}let Zs;async function Mh(){return Zs||(Zs=Vn(await He("/topography/wood.bin","Missing woodland scans"))),Zs}function kh(){const t=new Uint8Array(262144),o=ot(237);for(let n=0;n<256;n++)for(let a=0;a<256;a++){const i=2*n/256-1,r=2*a/256-1,h=Math.hypot(i,r),l=Math.hypot(i+.096,r-.131)+.046*N(4*i,3*r),c=Math.sin(134*l+Math.sin(17*l+Math.cos(7*l)*.46)),f=h>.92+.045*N(7*i,7*r),p=.79+.32*o()+.21*N(i*28,r*1.3)+.21*N(i*2,r*4)-.19*Math.max(0,c)**3-.084*(Math.cos(14*l)+1),d=l>.2&&Math.sin(Math.atan2(r-.131,i+.096)*8+l*.18)>.999,u=at(p*(d?.53:1)*(f?.38:1),.2,1.3),g=l>.74?1.12:1;t.set([Math.min(255,176*g*u),132*g*u,94*g*u,255],(n+a*256)*4)}const s=new me(t,256,256);return s.colorSpace=Qt,s.generateMipmaps=!0,s.magFilter=Et,s.minFilter=Se,s.needsUpdate=!0,s}function zh(e){const t=ot(7241),o=new xt({map:e.texture("/ground/fir_tree_01_bark_diff.webp"),side:nt}),s=new xt({map:kh(),side:nt});for(const c of[o,s])c.onBeforeCompile=f=>lt(f,e,1.15);const n=new Fo(.955,1,1,13,2,!0),{uv:a}=n.attributes;for(let c=0;c<a.count;c++)a.setY(c,a.getY(c)*3.49);const i={...e,plots:null},r=new ae(i,n,o,117,65,!0),h=new ae(i,new Ur(1,13),s,117,65),l=new K;for(const c of e.plots.sites){if(c.kind!=="stack")continue;const{x:f,y:p,z:d,heading:u,u:g,v:m,side:v,s:x}=c,w=Math.sign(v),b=.133+t()*.053,y=Math.floor(3.1+t()*3.32),M=Math.floor(1.37/b),k=3.54+t()*.76;e.course?.box(c,2*M*b,k+.03,.17+y*b*1.67,u,"timber");for(const C of[-1,1]){const _=C*k*.33;e.details.box([f-m*_,p+.059,d+g*_],2*M*b+.28,.164,.142,u,5389871);const S=M*b+.05;for(const P of[-S,S]){const D=new K(f+g*P-m*_,p-.08,d+m*P+g*_),A=D.clone().add(new K(.076*g*Math.sign(P),.81+t()*.37,.076*m*Math.sign(P)));e.details.beam(D,A,.115,.126,7886138)}}const z=[];for(let C=0;C<y;C++){const _=M-C;for(let S=0;S<_;S++){const P=(S-.5*(_-1))*b*1.97,D=k+t()*.32-.11,A=b*(.984+.055*t()),F=(t()-.47)*.34,j=.133+A+C*b*1.67,L=t()*it;l.set(f+g*P-m*F,p+j,d+m*P+g*F);const T=.81+.96*t()+.13*C;r.add(l.x,l.y,l.z,Math.PI*.5,-u,L,A,D,A,Q(13350291,T));for(const R of[-1,1]){const U=l.x-m*R*D*.5005,B=l.z+g*R*D*.5005,I=b*(R<0?.973:.935),q=(.63+.59*t())*(C===0?.8:1);h.add(U,l.y,B,0,-u+(R<0?Math.PI:0),L,I,I,1,Q(14866118,q)),R>0&&t()<.104&&z.push([U-m*.005,l.y,B+g*.005])}}}for(const C of z)e.details.box(C,.068,.025,.016,u,x%2?9907478:13289120);if(x%3===0)for(let C=0;C<2;C++){const _=(M*b+.37+.28*C)*w,S=f+g*_,P=d+m*_,D=e.ground(S,P)+b*.8;r.add(S,D,P,Math.PI*.5,-u+.065*C,t()*it,b*.79,3.8,b*.79,Q(15320485));for(const A of[-1,1])h.add(S+A*1.901*Math.sin(-u+.065*C),D,P+A*1.901*Math.cos(-u+.065*C),0,-u+.065*C,0,b*.76,b*.76,1,Q(14796460))}}r.finish(),h.finish()}function Sh(e){const o=[["/ground/tree_stump_01_diff.webp","/ground/tree_stump_01_nor_gl.webp"],["/ground/dead_tree_trunk_02_diff.webp","/ground/dead_tree_trunk_02_nor_gl.webp"]].map(([i,r],h)=>{const l=e.texture(i),c=e.texture(r,!0);l.flipY=c.flipY=!1;const f=new wt({map:l,normalMap:c,vertexColors:!0,normalScale:new mt(.97,.97),roughness:.67,envMapIntensity:.35});f.onBeforeCompile=d=>lt(d,e,.71);const p=Oo(e.wood[h]);return new ae(e,p,f,72,48,!0)}),s=ot(8141),{track:n}=e,a=[116,344,625,969,1212,1501,1837,2104,2280,2501,2637,2961,3068];for(let i=5;i<n.length;i+=1.75+2.71*s()){const r=a.some(c=>Math.abs(i-c)<31);if(!r&&s()>.44)continue;const h=n.sample(i),l=s()<.5?-1:1;for(let c=0;c<(r?3:1);c++){const f=.59+.71*s(),p=s()<(r?.18:.53),d=n.width*.5+1.91+s()**1.45*12+(p?2.36:0),u=X(h,d*l,0,4*s()-2);if(e.plots.clear(u.x,u.z,p?1.86*f:.41*f)||e.nearest(u.x,u.z).d<n.width*.5+1.25+(p?2.3:.7)*f)continue;const g=e.ground(u.x,u.z),m=p?1:0,v=e.wood[m],x=p?-h.heading+Math.PI*.5+(s()-.5)*1.13:s()*it,[w,b,y]=v.extent.map(M=>M*f/2e3);o[m].add(u.x,g+(p?.102:.043)*f,u.z,0,x,0,w,b,y,Q(s()<.48?13952435:16379604,.62+.64*s()),1)}}for(const i of o)i.finish()}function _h(e){zh(e),e.wood&&Sh(e)}function Ch(e){for(const t of e.control?.bays||[])t.awning&&(t.awning==="double"?(Qs(e,t,-2.14,-.043,13287843,9848882),Qs(e,t,1.66,.018,14145222,4214622)):Qs(e,t,.48,-.115,15131091,6976104))}function Qs(e,t,o,s,n,a){const i=e.details,r=ot(t.s*125+Math.round(100*o)),h=X(t,9.23,0,o);h.y=e.ground(h.x,h.z);const l=t.heading+s,c={...h,heading:l},f=(y,M,k)=>X(c,y,M,k),p=(y,M)=>{const k=f(y,0,M);return k.y=e.ground(k.x,k.z)-.036,k},d=1.49+.12*r(),u=2.24+.084*r(),g=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([y,M])=>f(d*y,u,d*M)),m=f(.058,3.187+.23*r(),-.046),v=8486520;i.active=e.course?.box(h,2*d,2*d,m.y-h.y,l,"sign",38,828);for(const[y,M]of g.entries()){const k=g[(y+1)%4],z=M.clone().lerp(h,.043),C=p((y===0||y===3?-1:1)*d*.956,(y<2?-1:1)*d*.956);i.beam(C,z,.053,.054,v),i.box(C,.145,.154,.145,l,4736065),i.beam(M,k,.054,.084,v),i.beam(M,m,.049,.051,v);const _=M.clone().lerp(C,.238);i.beam(_,M.clone().lerp(k,.154),.037,.041,v),i.beam(_,M.clone().lerp(g[(y+3)%4],.154),.037,.041,v);const S=.873+.098*r(),P=(F,j)=>{const L=F.clone();return L.y-=j,L},D=21;let A;for(let F=0;F<=D;F++){const j=F/D,L=4*j*(1-j),T=L*(.046+.014*Math.sin(37*j+y*7)+.008*Math.sin(115*j)),R=P(M.clone().lerp(k,j),T*.8),U=P(R.clone().lerp(m,.51),.111*L+T),B=P(R,.22+.013*Math.sin(F*1.77)),I=P(B,.064);if(A){const q=Q(n,S+.062*Math.sin(F*2.39));i.face(A.mid,U,m,null,q),i.face(A.hem,R,U,A.mid,q),i.face(A.edge,B,R,A.hem,q.multiplyScalar(.893)),i.face(A.fold,I,B,A.edge,a)}A={hem:R,mid:U,edge:B,fold:I}}i.beam(M,m,.023,.025,a)}i.active=null;const x=p(-.7,0),w=x.y+.835,b=(y,M,k)=>{const z=f(y,0,k);return z.y=w+M,z};i.active=e.course?.box(x,.78,2.1,1.16,l,"wood",27,524),i.box(b(-.7,0,0),.78,.084,2.1,l,7755315);for(const y of[-.84,.84])for(const M of[-1,1])i.beam(p(-.7-M*.32,y),b(-.7+M*.27,0,y),.075,.064,6047796);for(const y of[-.51,.21]){i.box(b(-.73,.135,y),.56,.161,.638,l,6373926);for(const M of[.11,.213])i.box(b(-1.02,M,y),.037,.067,.65,l,11768669);for(let M=0;M<4;M++){const k=y+.147*(M-1.5),z=.125+.092*r();i.box(b(-.794,.214+z*.5,k),.119,z,.118,l,M===1?6829338:10440475),i.box(b(-.794,.219+z,k),.12,.025,.119,l,11965777),i.box(b(-.855,.228+z*.48,k),.008,.063,.078,l,14339227)}}i.box(b(-.59,.281,.781),.156,.473,.155,l,a),i.box(b(-.59,.552,.781),.133,.075,.133,l,12104613),i.active=null}function Ph(e){const{track:t}=e;t.layby?t.dress?.(e):(J1(e),t.gallery&&!e.gorge&&uh(e),e.cascade&&wh(e),e.alpine&&Ch(e),e.gorge?(w1(e),C1(e),b1(e),Yc(e),Wi(e)):t.bridge&&mh(e),t.bridge&&e.forest&&_h(e),dh(e),e.steppe&&(x1(e),u1(e),g1(e)))}const $i=[[167,1,3],[544,1,5],[808,-1,3],[1414,1,3],[1812,-1,4],[2191,1,4],[2440,1,3],[2602,1,4,"ivory"],[2880,1,5,"double"],[3111,1,4]],Ah={circunvalar:[[46,1,4],[178,1,3],[352,-1,3],[590,1,4],[826,-1,5],[978,1,3],[1290,-1,3],[1552,1,4],[1830,-1,3],[2061,1,4],[2410,-1,3],[2676,1,4],[2925,-1,4],[3175,1,4],[-109,1,4]],balea:$i.map(([e,t,o])=>[e,t,o]),santa:[[61,1,3],[218,-1,2],[403,-1,3],[678,-1,4],[963,-1,3],[1102,1,4],[1330,-1,3],[1570,-1,2],[1789,1,4],[2006,-1,3],[2288,1,4],[2583,-1,3],[2669,-1,4],[2875,1,4],[3053,1,4],[-109,-1,3]],bicaz:[[129,1,4],[252,-1,3],[561,1,4],[704,1,3],[828,-1,5],[910,1,3],[1117,-1,4],[1323,-1,5],[1571,-1,3],[2007,1,4],[2610,1,3],[2896,1,4]],dobrogea:[[63,-1,4],[223,1,3],[460,-1,2],[591,-1,5],[926,1,5],[1148,1,2],[1336,-1,3],[1501,1,4],[1664,-1,3],[1887,1,4],[2219,1,4],[2372,-1,5],[2746,-1,3],[3221,1,4],[-109,-1,3]],apuseni:[[39,1,3],[148,-1,4],[229,1,3],[445,1,4],[574,-1,4],[765,1,5],[1134,-1,3],[1283,1,3],[1473,-1,4],[1794,1,5],[1922,-1,2],[2139,1,4],[2402,-1,4],[2689,-1,3],[2893,1,4],[3015,1,3],[3169,1,4],[3307,-1,5],[-117,1,3]]};function Dh(e){const t=ot(e.length+77),o=[];for(let s=60+80*t();s<e.length-150;s+=190+150*t()){const n=e.notes.find(i=>i.s>s-70&&i.s<s+70),a=n?n.dir==="right"?-1:1:t()<.5?-1:1;o.push([Math.round(n?n.s-6:s),a,3+Math.floor(t()*2.4)])}return[...o,[-109,1,4]]}const Ma=.655,be=25,ka=12,Yi=(e,t)=>(e.x-t.x)**2+(e.z-t.z)**2,jh=[-1,1,be,-be,be-1,be+1,-be-1,-be+1];function za(e,t,o,s,n=.47){const a=e.near(t,o);if(!a)return!1;for(const i of a){if(i.y+i.h<s+.076||i.y>s+1.79)continue;const r=t-i.x,h=o-i.z;if(i.radius){if(r*r+h*h<(i.radius+n)**2)return!0}else if(Math.abs(r*i.co+h*i.si)<i.a+n&&Math.abs(h*i.co-r*i.si)<i.b+n)return!0}return!1}function Fh(e,t,o,s){const n=t.ground,a=new Array(be*ka);for(let i=0;i<be;i++){const r=(i-12)*Ma,h=e.edge?.(o+r,s)??e.width*.5,l=e.sample(o+r),c=Math.cos(l.heading),f=Math.sin(l.heading);for(let p=0;p<ka;p++){const d=h+2.285+p*Ma;if(1-s*l.curvature*d<.62)continue;const u=l.x+s*c*d,g=l.z+s*f*d,m=n(u,g);if(t.traffic?.(u,g)||!Number.isFinite(m)||m<l.y-1.6||m>l.y+5||za(t,u,g,m))continue;const v=(n(u+.216,g)-n(u-.216,g))/.432,x=(n(u,g+.216)-n(u,g-.216))/.432,w=Math.hypot(v,x);if(w>.68)continue;const b=i+be*p;a[b]={i,j:p,n:b,x:u,y:m,z:g,slope:w,sx:v,sz:x,links:[]}}}for(const i of a)if(i)for(const r of jh){const h=a[i.n+r];if(!h||Math.abs(h.i-i.i)>1||Math.abs(h.y-i.y)>.414)continue;const l=Yi(i,h);if(l>1.55||Math.abs(i.y-h.y)>.61*Math.sqrt(l))continue;const c=(i.x+h.x)*.5,f=(i.z+h.z)*.5,p=(i.y+h.y)*.5;Math.abs(n(c,f)-p)>.179||za(t,c,f,p,.345)||i.links.push(h.n)}return a}function Th(e,t){if(t.room!==void 0)return t.room;let o=0;const s=[t],n=new Set([t.n]),a=[0];for(let i=0;i<s.length;i++){const r=s[i],h=r.x-t.x,l=r.z-t.z;if(h*h+l*l>4.67**2){for(let c=0;c<12;c++)Math.abs(h*Math.cos(c*Math.PI/12)+l*Math.sin(c*Math.PI/12))>4.67&&(o|=1<<c);if(o===4095)return t.room=!0}if(!(a[i]>=10))for(const c of r.links)n.has(c)||(n.add(c),s.push(e[c]),a.push(a[i]+1))}return t.room=!1}function Lh(e,t,o,s,n,a,i){const r=Fh(e,t,o,s),h=ot(a),l=[],c=r.filter(p=>p&&p.j<=4&&p.slope<.51&&p.links.length>=3&&Math.abs(p.i-12)<10),f=e.sample(o);for(let p=0;p<n;p++){const d=12+(p-(n-1)*.5)*1.76,u=h()*1.97;let g=1/0,m;for(const v of c){const x=(v.i-d)**2+(v.j-u)**2*1.7+v.slope*3.25+h()*.78;x>=g||l.some(w=>Yi(v,w)<.868**2)||Th(r,v)&&(m=v,g=x)}if(!m||g>46)break;l.push(m)}return{s:o,side:s,nodes:r,homes:l,seed:a,desk:i,x:f.x,z:f.z,y:f.y,ox:s*Math.cos(f.heading),oz:s*Math.sin(f.heading)}}function Rh(e,t){const o=e.id==="balea"?1:-1,s=[[4.8,1,3,"start"],[14.8,o,3],...Ah[e.id]||(e.andes?Dh(e):[]),[-10,1,4],[e.length+6.6,o,3,"finish"]],n=[],a=[];for(const[i,r,h,l]of s){const c=i<0?e.length+i:i,f=e.length*8147+(c+41)*57+r*26819;let p;for(const u of l?[0,1.6,-1.6]:[0,6,-6,12,-12,21,-21]){const g=Lh(e,t,c+u,r,h,f,l);if((!p||g.homes.length>p.homes.length)&&(p=g),p.homes.length===h)break}if(p.homes.length<(l?1:2))continue;p.ids=[];const d=ot(f+27003);for(let u=0;u<p.homes.length;u++){const g=p.homes[u],m=a.length;p.ids.push(m),a.push({id:m,group:n.length,home:g.n,seed:Math.floor(d()*1e8),yaw:Math.atan2(-p.ox,-p.oz)+r*(.4+d()*.44),role:l&&u===0?l:u===1&&d()<.52?"camera":d()<.48?"wave":"watch",step:d(),pace:4.29+1.44*d(),late:.052+.117*d()})}n.push(p)}return{groups:n,people:a}}function Bh(e){const t=e.survey&&!e.alpine,o=t?new po(e.loader).load(e.steppe?"/env/steppe-sky.webp":"/env/meadow-sky.webp"):e.survey?null:new po(e.loader).load("/env/ridges.webp");o&&(o.wrapS=Jt,t||(o.colorSpace=Qt));const s=new At({defines:e.survey?{OPEN_SKY:1}:{},uniforms:{landscape:{value:o},capture:{value:0},breeze:e.lampUniforms.rainClock,skyLight:{value:e.scene.environment},skySun:{value:new K(...Eo(e.track)).normalize()},opening:{value:0},night:{value:e.climate.night?1:0},dusk:{value:e.climate.sunAt&&!e.climate.noon?1:0},overcast:{value:e.climate.overcast||0},haze:{value:e.scene.fog.color},altitude:{value:e.alpine?.039:.078},climate:{value:e.alpine?.65:e.forest?.84:.08},axis:{value:e.alpine?.19:.25},daylight:{value:e.alpine?0:e.forest?.5:1}},vertexShader:`
      varying vec3 eyeRay;
      void main(){
        eyeRay=position;
        vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=clip.xyww;
      }
    `,fragmentShader:`
      varying vec3 eyeRay;
      uniform sampler2D landscape, skyLight;
      uniform vec3 haze;
      uniform vec3 skySun;
      uniform float opening;
      uniform float altitude,climate,axis,daylight,capture,breeze,night,dusk,overcast;
      float speck(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
      void main(){
        vec3 ray=normalize(eyeRay);
        float h=asin(ray.y)*.31831;
        float azimuth=atan(ray.z,ray.x)*.15915494;
        #ifdef OPEN_SKY
        #ifdef PLATEAU
        // The same solar disk is used for the 4K sky, lighting and direct
        // shadows. Upper-level cirrus drifts slowly through the afternoon.
        vec2 st=vec2(azimuth+.5+smoothstep(.124,.4,h)*.000076*breeze,max(0.,h*2.));
        // Make the texture footprint continuous across the atan seam.
        vec2 du=dFdx(st),dv=dFdy(st);
        du.x-=floor(du.x+.5);
        dv.x-=floor(dv.x+.5);
        vec3 layer=(exp2(textureGrad(landscape,st,du,dv).rgb*8.)-1.)*.125;
        vec3 washed=layer*vec3(.92,.983,1.08);
        float cover=dot(washed,vec3(.24,.69,.07));
        washed=mix(washed,vec3(.5,.54,.57)*(.72+.42*cover),overcast);
        if(dusk>.5){
          // The sun sets behind the city. Cloud from the photograph, lit from below.
          float toSun=max(0.,dot(ray,skySun)),west=.5+.5*dot(normalize(ray.xz+1e-4),normalize(skySun.xz));
          float up=max(0.,ray.y),cloud=smoothstep(.3,1.05,cover)*(.35+.65*smoothstep(.0,.2,up));
          vec3 low=mix(vec3(.5,.36,.42),vec3(1.25,.56,.2),west*west);
          vec3 air=mix(low,mix(vec3(.15,.2,.38),vec3(.3,.29,.4),west),1.-exp(-up*4.6));
          vec3 lit=mix(vec3(.36,.3,.38),vec3(1.3,.55,.28),pow(west,1.6))*(1.-.45*smoothstep(.25,.9,up));
          washed=mix(air,lit,cloud*.62);
          washed+=vec3(1.,.5,.18)*(.55*pow(toSun,14.)+1.1*pow(toSun,220.));
          washed+=vec3(26.,15.,6.5)*smoothstep(.99993,.99997,toSun)*(1.-.6*cloud);
        }
        if(night>.5){
          // Bogota lights the haze over the plain, to the west of the road.
          float town=.3+.7*max(0.,ray.x);
          vec3 glow=vec3(.2,.125,.066)*town*exp(-max(0.,ray.y)*mix(5.2,2.6,overcast));
          float veil=smoothstep(.35,1.1,cover)*(1.-.75*overcast);
          washed=vec3(.0068,.0092,.0165)*(1.+.8*veil)+glow*(.5+.55*veil+.45*overcast);
          vec3 cell=floor(ray*190.),at=fract(ray*190.)-.5;
          float star=step(.9965,speck(cell))*(1.-smoothstep(.08,.3,length(at)));
          washed+=star*(.25+speck(cell+7.))*vec3(.75,.82,1.)*(1.-overcast)*(1.-.8*veil)*smoothstep(.05,.3,ray.y);
        }
        vec3 cloudColor=mix(haze,washed,smoothstep(-.018,.046,h));
        if(capture>.5)cloudColor=mix(vec3(.103,.087,.036)*(1.-.94*night-.4*dusk),cloudColor,smoothstep(-.068,.022,ray.y));
        gl_FragColor=vec4(cloudColor,1.);
        #else
        // The glacial valley has its own skyline. Only sample above the
        // photographed horizon, with a slow drift in the upper cloud layer.
        float heading=azimuth+.25;
        vec2 st=vec2(fract(heading+.714+breeze*.000127),clamp(.596+h*.98,.581,.994));
        vec3 layer=texture2D(skyLight,st).rgb;
        float cloudLuma=dot(layer,vec3(.24,.69,.07));
        vec3 storm=mix(layer,vec3(cloudLuma)*vec3(.94,1.,1.05),.78);
        storm=pow(max(vec3(.016),storm*.76),vec3(1.43));
        vec3 cloudColor=mix(haze,storm,smoothstep(-.037,.067,h));
        if(capture>.5)cloudColor=mix(vec3(.034,.033,.024),cloudColor,smoothstep(-.04,.063,ray.y));
        gl_FragColor=vec4(cloudColor,1.);
        #endif
        #else
        vec2 uv=vec2(azimuth+axis,.5+altitude+h*.71);
        vec3 c=texture2D(landscape,uv).rgb;
        float lum=dot(c,vec3(.2126,.7152,.0722));
        c=mix(c,vec3(.92,.97,1.)*lum,.86*climate);
        float vapor=smoothstep(.22,.62,lum)*climate;
        c=mix(c,vec3(.74,.795,.83),vapor*.76);
        float air=smoothstep(-.008,.076,h)*(.92-.38*climate);
        c=mix(haze,c,air);
        // The same photographed sky lights glass, water and paint. Use only
        // the cloud layer above the photographic horizon and blend at the ridge.
        float phi=azimuth+.25;
        vec2 skyUV=daylight>.9?vec2(fract(.71+phi),clamp(.541+h*.83,.553,.998)):
          daylight>.1?vec2(fract(.657+phi),clamp(.636+.72*h,.68,.998)):
          vec2(.37+.235*sin(phi*4.8),clamp(.57+1.6*h,.602,.998));
        vec3 clouds=texture2D(skyLight,skyUV).rgb;
        if(daylight>.9)clouds=clouds*vec3(.85,.96,1.08);
        else{
          float y=dot(clouds,vec3(.23,.64,.13));
          clouds=vec3(.71,.81,.9)*(.17+.37*pow(max(0.,y-.8),1.53));
        }
        float top=smoothstep(.062,.127,h)*.82;
        c=mix(c,min(clouds,vec3(3.)),top);
        #ifdef FOREST_SUN
        // The break between two rain bands moves through the valley.
        // The disk, paint highlights and shafts share a world direction.
        float angle=length(ray-skySun);
        float glow=exp(-angle*3.4);
        vec3 stormLight=vec3(.93,1.,1.04)*(.48+.48*lum);
        c=mix(c,stormLight,.35+.27*glow);
        float shine=.443*glow+1.62*exp(-angle*11.)+5.25*exp(-angle*45.);
        float sunDisc=1.-smoothstep(.0041,.0059,angle);
        vec3 gold=vec3(1.,.637,.31);
        c=mix(c,c*vec3(1.11,.985,.795),opening);
        c+=opening*(gold*shine+sunDisc*vec3(68.,49.,24.));
        #endif
        if(capture>.5)c=mix(vec3(.026,.023,.019),c,smoothstep(-.04,.08,ray.y));
        gl_FragColor=vec4(c,1.);
        #endif
        #include <colorspace_fragment>
      }
    `,side:Cn,depthWrite:!1,depthTest:!0,toneMapped:!1});e.survey&&!e.alpine&&(s.defines.PLATEAU=1),e.forest&&!e.track.layby&&(s.defines.FOREST_SUN=1,e.updateSky=()=>{s.uniforms.opening.value=e.climate.opening||0});const n=new tt(new oi(1,32,18),s);n.layers.enable(pt),e.captureSky=a=>{s.uniforms.capture.value=a?1:0},n.frustumCulled=!1,n.renderOrder=900,e.group.add(n)}function Uh(e,t,o,s,n){const a=$(.6,6,s+e.track.startAltitude);return s+.09*n+a*(1.71*n+.62*(N(t*.044,o*.053)-.5))}const Ih=Mi+`
  uniform sampler2D bleached,soilDetail,soilN;
  uniform float seaLevel;
`,qh=`
  vec3 hill=cameraPosition-vViewPosition*mat3(viewMatrix);
  float away=length(vViewPosition);
  vec2 ground=hill.xz;
  float basin=pastureNoise(ground*.003+24.14);
  float big=pastureNoise(ground*.026+basin);
  float tuft=pastureNoise(ground*.17+big*.41);
  float twig=pastureNoise(ground*1.27+.54*tuft);
  vec2 gps=ground+vec2(0.,864.);
  vec2 radar=texture2D(localLand,.5+gps/6400.).rg;
  float inside=1.-smoothstep(2910.,3198.,max(abs(gps.x),abs(gps.y)));
  // A parcel line separates different tilling directions. Rows narrow
  // with distance before the individual stalks can shimmer on the horizon.
  vec2 p=mat2(.844,.536,-.536,.844)*(ground+vec2(.9*tuft,1.8*big));
  vec2 plot=(p+vec2(120.,17.))/vec2(68.,263.);
  plot.y+=.7*pastureNoise(vec2(floor(plot.x),.5));
  vec2 id=floor(plot),edge=(.5-abs(fract(plot)-.5))*vec2(68.,263.);
  float rows=texture2D(heathNoise,(id+.5)/256.).r;
  float row=p.x+.13*rows*p.y+.11*tuft;
  float lineWidth=min(1.,fwidth(row));
  float furrow=(.5+.5*cos(row*3.13))*(1.-smoothstep(.15,.83,lineWidth));
  float strip=1.-smoothstep(.45,1.9,min(edge.x,edge.y)+.44*twig);
  float leaf=mix(.18+.41*basin,radar.r,inside);
  float crop=smoothstep(.15,.83,leaf+.38*(rows-.5)+.2*(big-.5));
  float soilDry=mix(.54,radar.g,inside);
  float fallow=1.-smoothstep(.25,.68,leaf+.25*tuft);
  float tilt=smoothstep(.15,.54,vColor.r+.17*tuft-.064);
  vec3 stems=mix(vec3(.118,.132,.029),vec3(.039,.065,.016),crop);
  vec3 cut=mix(vec3(.221,.149,.061),vec3(.382,.301,.145),soilDry);
  vec3 straw=mix(vec3(.174,.103,.057),cut,smoothstep(.21,.6,rows+.26*big));
  vec3 cropColour=mix(straw,stems,crop);
  cropColour=mix(cropColour,vec3(.125,.101,.032),.54*strip);
  cropColour*=.86+.25*rows+.094*furrow-.035*fallow;
  float natural=smoothstep(3.,11.,hill.y-seaLevel);
  vec3 rushes=mix(vec3(.058,.081,.021),vec3(.172,.133,.037),big*.77+twig*.25);
  vec3 land=mix(rushes,cropColour,natural);
  // A dry edge of crushed limestone and a strip of uncultivated scrub.
  float verge=1.-smoothstep(4.4,8.35,vColor.g+1.07*big+.4*twig);
  vec3 yellow=mix(vec3(.131,.107,.041),vec3(.321,.243,.122),.46*big+.37*tuft+.25*twig);
  land=mix(land,yellow,verge*.86);
  vec2 root=(ground+vec2(tuft,big)*.145)/3.03;
  vec2 soil=mat2(.63,.78,-.78,.63)*ground/4.64+vec2(.07*twig,.08*tuft);
  float bare=max(tilt,smoothstep(.57,.89,tuft+.27*twig)*(.17+.49*verge));
  vec3 fibre=texture2D(map,root).rgb;
  vec3 strawDetail=texture2D(bleached,soil*1.49).rgb;
  vec3 dust=texture2D(soilDetail,soil).rgb;
  float nearEdge=1.-smoothstep(30.,148.,away);
  float fieldDetail=clamp(.42*meadowLum(fibre)*3.3+.38*meadowLum(strawDetail)*3.5+
    .42*meadowLum(dust)*4.,.42,1.97);
  land=mix(land,vec3(.211,.158,.099)*(.66+meadowLum(dust)*1.8),bare);
  land*=mix(1.,fieldDetail,nearEdge*.82);
  land*=(.73+.39*big+.17*tuft)*(.78+.46*twig)*(.58+.42*vColor.b);
  diffuseColor.rgb=land;
`;function Vh(e,t){e.map=t.texture("/ground/withered_grass_diff.webp"),e.normalMap=t.texture("/ground/withered_grass_nor_gl.webp",!0),e.normalScale.set(.66,.66);const o={bleached:{value:t.texture("/ground/grass_ground_diff.webp")},soilDetail:{value:t.texture("/ground/grass_path_3_diff.webp")},soilN:{value:t.texture("/ground/grass_path_3_nor_gl.webp",!0)},heathNoise:{value:Ze(t)},localLand:{value:wi(t)},seaLevel:{value:t.waterLevel}};e.onBeforeCompile=s=>{lt(s,t),Rt(s,t),Object.assign(s.uniforms,o),s.fragmentShader=Ih+s.fragmentShader.replace("#include <map_fragment>",qh).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 sampled=mix(texture2D(normalMap,root).xyz,texture2D(soilN,soil).xyz,bare)*2.-1.;
        sampled.xy*=normalScale;
        normal=normalize(tbn*sampled);
      `)},e.customProgramCacheKey=()=>"razim-fields"}const Eh=Mi+`
  uniform sampler2D debrisMap,mossMap,cragMap,cragN;
  vec3 limestoneAt(sampler2D stone,vec3 p,vec3 blend){
    return texture2D(stone,p.zy).rgb*blend.x+
      texture2D(stone,p.xz).rgb*blend.y+texture2D(stone,p.xy).rgb*blend.z;
  }
`,Nh=`
  vec3 pGorge=cameraPosition-vViewPosition*mat3(viewMatrix);
  vec3 nGorge=normalize(vNormal*mat3(viewMatrix));
  float viewDistance=length(vViewPosition);
  vec2 ground=pGorge.xz;
  float whorl=pastureNoise(ground*.024+51.);
  float ridge=pastureNoise(.071*ground+whorl);
  float fern=pastureNoise(.47*ground+.78*ridge);
  float chip=pastureNoise(4.44*ground+fern*.59);
  vec2 gps=ground+vec2(0.,864.);
  vec2 sat=texture2D(localLand,.5+gps/6400.).rg;
  float cover=smoothstep(.57,.84,sat.r)*(1.-smoothstep(.34,.55,sat.g));
  float distant=smoothstep(61.,212.,viewDistance);
  float woods=mix(.55+.3*whorl,cover,distant);
  vec2 root=(ground+vec2(.39,.21)*pGorge.y)*.369;
  vec3 grass=texture2D(map,root).rgb;
  vec3 humus=texture2D(debrisMap,mat2(.93,.367,-.367,.93)*root*.84).rgb;
  vec3 moss=texture2D(mossMap,root*.57+31.).rgb;
  float potash=clamp(.32*fern+.41*whorl+.36*ridge+.24*chip,0.,1.);
  vec3 fernBed=mix(grass*vec3(.69,.85,.58),humus*vec3(.89,.81,.65),
      smoothstep(.47,.87,potash+.17*woods));
  float thicket=smoothstep(.39,.88,.26*chip+.63*fern+.17*whorl);
  fernBed=mix(fernBed,moss*vec3(.54,.65,.36),thicket*.62);
  // Project vertically on steep walls to avoid stretched patches.
  vec3 blendG=pow(abs(nGorge),vec3(5.));
  blendG/=dot(blendG,vec3(1.));
  vec3 strataG=pGorge*.108;
  vec3 rawStone=limestoneAt(cragMap,strataG,blendG);
  float greys=meadowLum(rawStone);
  vec3 scree=mix(rawStone,vec3(greys)*vec3(.95,.98,1.),.78);
  float rock=smoothstep(.56,1.52,vColor.r+.79*ridge+.63*fern-.66+.17*chip-.22*woods);
  rock=mix(rock,max(rock,1.-smoothstep(.28,.623,sat.r)),distant);
  float exposure=smoothstep(.71,1.36,vColor.r);
  float tone=clamp(.39+.54*whorl+.34*ridge+.24*chip-.28*fern,.23,1.26);
  vec3 strata=mix(moss*vec3(.58,.65,.549),scree,.19+.76*exposure);
  vec3 albedo=mix(fernBed,strata*tone,rock);
  vec3 darkForest=mix(vec3(.096,.117,.037),vec3(.024,.043,.027),woods);
  float outcrop=smoothstep(1.05,1.97,vColor.r+.32*whorl-.38*woods);
  vec3 hillside=mix(darkForest,scree*(.65+.24*ridge),outcrop);
  albedo=mix(albedo,hillside,distant*(.63+.32*woods));
  float light=clamp(.32+.68*vColor.b,.37,1.31)*(.68+.35*fern+.21*chip);
  diffuseColor.rgb=albedo*light;
`;function Wh(e,t){e.map=t.texture("/ground/leafy_grass_diff.webp"),e.normalMap=t.texture("/ground/leaves_forest_ground_nor_gl.webp",!0),e.normalScale.set(.79,.79);const o={debrisMap:{value:t.texture("/ground/leaves_forest_ground_diff.webp")},mossMap:{value:t.texture("/ground/mossy_rock_diff.webp")},cragMap:{value:t.texture("/ground/marble_cliff_06_diff.webp")},cragN:{value:t.texture("/ground/marble_cliff_06_nor_gl.webp",!0)},heathNoise:{value:Ze(t)},localLand:{value:wi(t)}};e.onBeforeCompile=s=>{lt(s,t),Rt(s,t),Object.assign(s.uniforms,o),s.fragmentShader=Eh+s.fragmentShader.replace("#include <map_fragment>",Nh).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 scan=mix(texture2D(normalMap,root).xyz,limestoneAt(cragN,strataG,blendG),rock)*2.-1.;
        scan.xy*=normalScale;
        normal=normalize(tbn*scan);
      `)}}function Oh(e){return{mineral:{value:e.texture("/ground/forest_leaves_02_diff.webp")},mineralN:{value:e.texture("/ground/forest_leaves_02_nor_gl.webp",!0)},loam:{value:Ze(e)}}}function Gh(e,t){Object.assign(e.uniforms,t),e.fragmentShader=`
    uniform sampler2D mineral,mineralN,loam,bedrock,bedrockNormal;
    uniform vec3 tintGround;
    float soilNoise(vec2 p){
      vec2 i=floor(p),f=fract(p);
      return texture2D(loam,(i+.5+f*f*(3.-2.*f))/256.).r;
    }
  `+e.fragmentShader.replace("#include <color_fragment>","").replace("#include <map_fragment>",`
      vec3 here=cameraPosition-vViewPosition*mat3(viewMatrix);
      vec3 nGround=inverseTransformDirection(normalize(vNormal),viewMatrix);
      vec3 planes=pow(abs(nGround),vec3(3.));
      planes/=max(.001,dot(planes,vec3(1.)));
      vec2 fall=here.xz+here.y*vec2(.41,.19);
      float grove=soilNoise(fall*.08);
      float clod=soilNoise(fall*.61+grove*1.52);
      float grit=soilNoise(fall*5.2+.67*clod);
      float moisture=grove*.55+clod*.36+grit*.18;
      vec2 displace=vec2(grove,clod)*.037;
      vec2 leafLitterUV=mat2(.93,.37,-.37,.93)*vMapUv*1.32+displace;
      vec2 earthUV=vMapUv*.54-displace;
      vec3 fallen=texture2D(map,leafLitterUV).rgb;
      vec3 needles=texture2D(mineral,earthUV).rgb;
      vec2 graniteX=here.zy/2.39+displace;
      vec2 graniteY=here.xz/3.91+displace.yx;
      vec2 graniteZ=here.xy/3.24-displace;
      vec3 granite=texture2D(bedrock,graniteX).rgb*planes.x+
          texture2D(bedrock,graniteY).rgb*planes.y+
          texture2D(bedrock,graniteZ).rgb*planes.z;
      float stone=smoothstep(.35,.91,vColor.r+.79*(moisture-.57)+.46*(granite.r-.18));
      float litter=smoothstep(.36,.79,.51*vColor.g+.21*moisture+.41*clod+.34*fallen.r-.07);
      float lichen=smoothstep(.26,.65,moisture+.37*(granite.g-granite.r));
      vec3 peat=needles*vec3(.69,.85,.67);
      peat*=mix(vec3(.86,.95,.93),vec3(.67,1.,.51),lichen);
      vec3 moss=mix(vec3(.77,.74,.72),vec3(.38,.57,.31),lichen);
      vec3 dirt=mix(peat,fallen*tintGround,litter);
      float local=.57+.48*grove+.30*grit+.18*clod;
      diffuseColor.rgb*=mix(dirt,granite*moss,stone)*vColor.b*local;
    `).replace("#include <normal_fragment_maps>",`
      vec3 mossN=texture2D(bedrockNormal,graniteX).xyz*planes.x+
          texture2D(bedrockNormal,graniteY).xyz*planes.y+
          texture2D(bedrockNormal,graniteZ).xyz*planes.z;
      vec3 groundN=mix(texture2D(mineralN,earthUV).xyz,texture2D(normalMap,leafLitterUV).xyz,litter);
      vec3 soil=mix(groundN,mossN,stone)*2.-1.;
      soil.xy*=normalScale;
      normal=normalize(tbn*soil);
    `)}const Sa={pos:3,col:3,uv:2,norm:3,yard:4};function $h(e,t,o){if(e===t)return o;const s=e.pos.length/3;for(const n in Sa){const a=t[n],i=e[n];if(!a?.length)continue;const r=Sa[n],h=o*r;for(let l=0;l<r;l++)i.push(a[h+l])}return s}function _a(e,t,o,s,n,a,i,r){if(!n&&!i){e.push(t,o,s);return}const h=n?a*n.ratio:0,l=n?n.ids[h+1]:o;if(i){const{ratio:c,ids:f}=i;for(let p=r*c;p<(r+1)*c;p++)e.push(l,f[p+1],f[p])}else e.push(l,s,t);if(n)for(let c=h+1;c<h+n.ratio;c++)e.push(n.ids[c],n.ids[c+1],s)}function Xi(e,t){for(const{i:o,j:s,n,base:a,batch:i}of e.values()){let l=function(u,g){const m=e.get(t(o+u,s+g));if(!m||m.n<=n)return;const v=m.n,x=v/n,w=u+g<0,b=u<0?v:g<0?v*(v+1):0,y=u?v+1:1,M=[];for(let k=0;k<=v;k++){const z=w?k:v-k;k%x===0?M.push(a+(u>0?n:g>0?n*r:0)+z/x*(u?r:1)):M.push($h(i,m.batch,m.base+b+z*y))}return{ids:M,ratio:x}};const r=n+1,{idx:h}=i,c=l(-1,0),f=l(0,-1),p=l(1,0),d=l(0,1);for(let u=0;u<n;u++)for(let g=0;g<n;g++){const m=a+g+u*r,v=m+r;_a(h,m,v,m+1,g===0&&c,u,u===0&&f,g),_a(h,v+1,m+1,v,g===n-1&&p,n-u-1,u===n-1&&d,n-g-1)}}}function Yh(e){const t=e.width*.5,o=e.id==="balea",s=e.id==="santa",n=e.sample(0),a=e.sample(e.length),i=o?$i.map(([f,p,,d],u)=>({...e.sample(f),s:f,side:p,awning:d,reach:7.85+.48*Math.cos(u*23),span:7.84+Math.sin(u*37)})):[];function r(f){for(const p of i)if(f.lateral*p.side>0&&Math.abs(f.s-p.s)<26)return p}function h(f,p){for(const d of i)if(Math.abs(f-d.x)<42&&Math.abs(p-d.z)<42)return!0;return Math.abs(f-n.x)<55&&Math.abs(p-n.z)<55||Math.abs(f-a.x)<55&&Math.abs(p-a.z)<55}function l(f){const p=r(f);if(p)return Math.max(f.d-t-p.reach,Math.abs(f.s-p.s)-p.span);const d=f.s>e.length*.5,u=f.s-(d?e.length:0),g=f.lateral>0,m=g?s?6.27:6.74:o?3.11:s?4.8:5.86,v=d?18:g?23:19,x=d?29:g?23:24;return Math.max(f.d-t-m,-u-v,u-x)}function c(f,p,d,u){if(!h(f,p))return d;const g=u(f,p),m=g.d-t;if(m<.72)return d;const v=$(.72,1.56,m)*(1-$(.03,o?7:4,l(g))),x=r(g);if(x){const w=Math.max(0,m-1.6),b=g.y-.096+.236*w+.115*Math.sin(g.s*.61+m*.72),y=x.awning?$(1.75,4.1,m)*(1-$(5.48,7.23,Math.abs(g.s-x.s))):0;return et(d,et(b,x.y+.47+.024*w,y),v)}return et(d,g.y-.099+.008*m,v)}return{nearby:h,extent:l,grade:c,bays:i}}const ut=48,_t=(e,t)=>e*32768+t;function Xh(e){const{track:t,alpine:o,forest:s,survey:n}=e,a=[],i=new Map,r=new Map,h=t.circuit?0:t.layby?100:fs+26;for(let x=-h;x<t.length+h+12;x+=4)a.push(t.sample(x));const l=t.width*.5,c=s&&t.bridge?Nr(t):null,f=t.id==="apuseni"&&!t.layby;function p(x,w){const b=_t(x,w);let y=r.get(b);if(y)return y;const M=x*ut,k=w*ut;let z=1/0,C=0,_=0,S=0,P=0;for(let D=0;D<a.length;D+=3){const A=a[D],F=A.x-M,j=A.z-k,L=F*F+j*j;z=Math.min(z,L);const T=1/(L+2500),R=T*T;C+=A.x*R,_+=A.y*R,S+=A.z*R,P+=R}return y={x:C/P,y:_/P,z:S/P,d:Math.sqrt(z)},r.set(b,y),y}function d(x,w){const b=_t(x,w);if(i.has(b))return i.get(b);const y=(x+.5)*16,M=(w+.5)*16,k=[];let z=1/0;for(let _=0;_<a.length;_++){const S=a[_],P=(S.x-y)**2+(S.z-M)**2;P<z&&(z=P)}const C=(Math.sqrt(z)+(o?57:28))**2;for(let _=0;_<a.length-1;_++){const S=a[_];(S.x-y)**2+(S.z-M)**2<C&&k.push(_)}return i.set(b,k),k}function u(x,w){let b=1/0,y=0,M=0;for(const D of d(Math.floor(x/16),Math.floor(w/16))){const A=a[D],F=a[D+1],j=F.x-A.x,L=F.z-A.z,T=at(((x-A.x)*j+(w-A.z)*L)/(j*j+L*L||1)),R=(x-A.x-T*j)**2+(w-A.z-T*L)**2;R<b&&(b=R,M=D,y=T)}const k=a[M],z=a[M+1],C=x-et(k.x,z.x,y),_=w-et(k.z,z.z,y),S=Math.sqrt(b),P=C*(k.z-z.z)+_*(z.x-k.x)<0?-S:S;return{d:S,dx:C,dz:_,lateral:P,y:et(k.y,z.y,y)+et(k.bank||0,z.bank||0,y)*P,s:-h+(M+y)*4}}function g(x,w){if(!o){const P=N(x*.016+.46*w*.01,w*.012)-.5;return e.steppe?Uh(e,x,w,n(x,w),P):n(x,w)+3.6*P+1.6*(N(x*.044,w*.053)-.5)}if(n.incise)return n(x,w)+n.incise(x,w);const b=x+32*N(x*.004,w*.003),y=N(b*.009+w*.007,w*.024),M=1-2*Math.abs(y-.48),k=N(x*.015-w*.012,w*.014),z=N(x*.065,w*.065),C=n(x,w),_=$(40,460,C),S=1-Math.abs(2*N(b*.022-w*.015,w*.013+7)-1);return C+(M-.59)*(9+31*_)+(k-.5)*(7+12*_)+(z-.5)*(3.2+6*_)+(S-.59)*_*32}function m(x,w,b){const y=b+31,M=y*y;let k=0,z=0;for(const C of d(Math.floor(x/16),Math.floor(w/16))){const _=a[C],S=x-_.x,P=w-_.z,D=S*S+P*P;if(D>=M)continue;const A=1-D/M,F=A*A*A/((D+55)*(D+55)),j=.72*S-.284*P;k+=F*(_.y+j),z+=F}return k/z}function v(x,w){if(n&&e.farFromRoad(x,w))return g(x,w);const b=Math.floor(x/ut),y=Math.floor(w/ut),M=x/ut-b,k=w/ut-y,z=p(b,y),C=p(b+1,y),_=p(b,y+1),S=p(b+1,y+1),P=et(et(z.d,C.d,M),et(_.d,S.d,M),k),D=P<100?u(x,w):null,A=D?D.d:P,F=A-l,j=et(et(z.y,C.y,M),et(_.y,S.y,M),k),L=x-et(et(z.x,C.x,M),et(_.x,S.x,M),k),T=N(.117*x,.117*w)-.5,R=N(.031*x+22,.031*w)-.5,U=N(.008*x+51,.008*w)-.5,B=N(.002*x,.002*w)-.5;let I=j;if(o){if(I+=Math.max(-205,Math.min(245,.66*L)),I+=(B*134+U*87+R*21+T*4)*$(4,170,A),I+=Math.abs(L)*.16*$(95,480,Math.abs(L)),n){const V=g(x,w),W=et(et(z.z,C.z,M),et(_.z,S.z,M),k),H=j-n(x-L,W),O=V+H*(1-$(88,341,A));if(I=et(I,O,$(24,128,A)),D&&A<77&&F>1.92){const Y=m(x,w,A),J=1-Math.abs(2*N(.089*x-.11*w,.077*w+.014*x)-1),st=T*2.83+(J-.57)*1.32+R*6.6+U*8.46,Z=Y+st*$(4,26,A);I=et(Z,I,$(14,77,A))}}}else if(n){const V=j+(B*23+U*26+R*6.4+T*.95)*$(4,67,A);if(I=e.steppe?et(j+.18*(V-j),g(x,w),$(14,101,A)):et(V,g(x,w),$(18,114,A)),f&&L<0&&A<97){const W=kn(w)*$(0,14,-L)*(1-$(53,97,A)),H=(.18+.09*U+.055*R)*Math.max(0,A-l-2);I=et(I,Math.min(I,j-H+1.86*R),W)}}else I+=(B*63+U*(s?48:32)+R*(s?12:5)+T*(s?2.8:.65))*$(2,115,A),I+=$(70,530,A)*(s?105:65),c&&(I=c(x,w,I));if(D&&e.gorge)return Or(D,I,F,T,R,U);if(!D||F>=49)return I;const q=Math.max(0,F-(o?2.02:e.creek?1.83:1.55)),G=at((D.dx-D.dz*.46)/Math.max(.5,A)*1.45,-1,1);let E=D.y-.095;if(o){const V=G*(G>0?1.02:.78)+.07;if(E+=q*V+$(0,7,q)*(1.7*T+R*3.6+U*4.8),t.gallery&&D.lateral>0){const[W,H]=t.gallery,O=$(-6,-1,Math.min(D.s-W,H-D.s));if(O>0){const Y=$(7.21,10.22,A),J=Math.max(E,D.y+5.73+1.23*T+R);E=et(E,et(D.y-.23,J,Y),O*(1-$(11,16,A)))}}if(n){const W=et(E,I,$(3.13,13.2,F));if(!n.incise||q<.11)return W;const H=W-.26*x+.11*w,O=.73*w+.46*x,Y=N(H*.46+U,O*.229+R),J=N(H*.18+.59*Y,O*.62+.48*R),st=N(H*1.14+.27*J,O*1.47+.86*Y),Z=(Y-.48)*1.26+(J-.5)*.81+(st-.53)*.48,ft=1-Math.abs(2*Y-1),ct=$(.6,.81,ft)-.26,zt=.61+.46*G,gt=$(.18,3.8,q)*(1-$(21,46,q)),St=1.16+.84*N(x*.046,w*.038),kt=Z+.71*ct+.52*($(.44,.55,J)-.5);return W+kt*gt*zt*St}}else if(s){if(E+=q*(.15+.68*R+.72*U)+$(0,3,q)*(.72*T+R*1.6)-.18*$(.1,1,q),e.creek){const V=Gr(D.s,D.lateral,q);E+=V*(.9+.34*R)+.37*$(.1,1.3,V)*T;const W=$(12,48,F);return et(E,I,W)}}else E+=q*(.02+.14*U+.1*R)+$(0,3,q)*(.16*T+.46*R)-.24*$(.1,1,q),f&&D.lateral<0&&(E-=q*.19*kn(w));return et(E,I,$(o?8:6,49,F))}return{elevation:v,nearest:u,coarse:p}}function Hi(e,t){const o=new Map,s=new po(e.loader);t.addEventListener("dispose",()=>{for(const n of o.values())n.dispose();o.clear()}),e.texture=(n,a=!1)=>{if(o.has(n))return o.get(n);const i=globalThis.document?.createElementNS?s.load(n):new Wr;return a||(i.colorSpace=Qt),i.wrapS=i.wrapT=Jt,i.anisotropy=4,o.set(n,i),i}}function Hh(e){const t=new xt({vertexColors:!0});if(Hi(e,t),e.gorge)return Wh(t,e),t;if(e.steppe)return Vh(t,e),t;if(e.survey&&!e.alpine)return Xc(t,e),t;const o=e.forest?e.texture("/ground/mossy_rock_diff.webp"):e.texture("/ground/cliff_side_diff.webp"),s=e.forest?e.texture("/ground/mossy_rock_nor_gl.webp",!0):e.texture("/ground/cliff_side_nor_gl.webp",!0),n=e.forest?null:e.texture("/ground/aerial_grass_rock_diff.webp"),a=e.forest?Oh(e):null,i=e.survey?Hc(e):null;return t.map=e.forest?e.texture("/ground/leaves_forest_ground_diff.webp"):e.alpine?n:e.texture("/ground/grass_ground_diff.webp"),t.normalMap=e.forest?e.texture("/ground/leaves_forest_ground_nor_gl.webp",!0):e.alpine?e.texture("/ground/aerial_grass_rock_nor_gl.webp",!0):e.texture("/ground/grass_ground_nor_gl.webp",!0),t.normalScale.setScalar(.81),t.onBeforeCompile=r=>{if(lt(r,e),Rt(r,e),Object.assign(r.uniforms,{bedrock:{value:o},bedrockNormal:{value:s},meadow:{value:n},tintGround:{value:e.forest?new K(.69,.75,.66):e.alpine?new K(1.13,1.31,1.35):new K(1.23,1.56,1.24)}}),i)return Kc(r,e,i);if(a)return Gh(r,a);r.fragmentShader=`
      uniform sampler2D bedrock;
      uniform sampler2D bedrockNormal;
      uniform sampler2D meadow;
      uniform vec3 tintGround;
    `+r.fragmentShader.replace("#include <map_fragment>",`
      // The vertex attributes encode rock exposure, vegetation and occlusion.
      vec2 groundUV=vMapUv;
      vec2 macroUV=mat2(.78,-.63,.63,.78)*groundUV*.23;
      vec3 macroTint=texture2D(meadow,macroUV).rgb;
      vec2 rockUV=groundUV*.73+macroTint.rg*.051;
      vec3 rockBase=texture2D(bedrock,rockUV).rgb;
      vec3 grassBase=texture2D(map,groundUV).rgb;
      float stone=smoothstep(.22,.78,vColor.r+.74*(macroTint.g-.13)+.29*(grassBase.r-.23));
      vec3 grassTint=mix(vec3(.79,1.04,.89),vec3(1.23,.99,.81),vColor.g);
      vec3 grass=grassBase*tintGround*grassTint;
      grass*=.72+macroTint.g*2.18;
      float strata=dot(rockBase,vec3(.31,.52,.17));
      vec3 granite=mix(vec3(strata),rockBase,.16)*vec3(.95,1.05,1.14)*(.82+macroTint.r*1.35);
      diffuseColor.rgb*=mix(grass,granite,stone)*vColor.b;
    `).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
      vec3 surfaceN=mix(texture2D(normalMap,groundUV).xyz,texture2D(bedrockNormal,rockUV).xyz,stone)*2.-1.;
      surfaceN.xy*=normalScale;
      normal=normalize(tbn*surfaceN);
    `)},t.customProgramCacheKey=()=>e.survey?"carpathian-hills":e.forest?"mossy-cut":"lowland",t}function Kh(e,t,o){if(e.track.layby)return;const s=new xt({vertexColors:!0}),n=new Map,a=new Map,i=new ht(e.gorge?4279340:e.forest?4077606:e.alpine?6315573:8747580),r=new ht(e.alpine?6448488:5460038),h=new ht,l=c=>Math.max(1,c.n/4);for(const c of t.values()){const{i:f,j:p,h:d,n:u}=c;if(!e.survey&&u<=2)continue;const g=l(c),m=ut/g,v=u/g,x=_t(Math.floor(f/16),Math.floor(p/16));n.has(x)||n.set(x,{pos:[],idx:[],col:[],norm:[]});const w=n.get(x),{pos:b,col:y,norm:M}=w,k=b.length/3,z=o.get(_t(f,p)),C=z.batch.norm;a.set(_t(f,p),{i:f,j:p,base:k,batch:w,n:g});for(let _=0;_<=g;_++)for(let S=0;S<=g;S++){const P=f*ut+S*m,D=p*ut+_*m,A=(S+_*(u+1))*v;let F=d[A];if((!S||S===g)!=(!_||_===g)){const T=!S||S===g,R=t.get(_t(f+(T?S?1:-1:0),p+(T?0:_?1:-1)));if(R&&l(R)<g){const U=g/l(R),B=(T?_:S)%U,I=v*(T?u+1:1);F=et(d[A-B*I],d[A+(U-B)*I],B/U)}}const j=(z.base+A)*3;M.push(C[j],C[j+1],C[j+2]);const L=Math.hypot(C[j],C[j+2])/C[j+1];h.copy(i).lerp(r,$(.3,.96,L)),h.multiplyScalar(.63+.43*N(P*.047,D*.047)),b.push(P,F-.07,D),y.push(h.r,h.g,h.b)}}Xi(a,_t);for(const{pos:c,idx:f,col:p,norm:d}of n.values()){const u=new tt(dt(c,f,p,null,d),s);u.name="Slope reflection",u.layers.set(pt),e.put(u,e.survey?4600:245,!0)}}function Zh(e){const{track:t,alpine:o,forest:s}=e;e.gorge=t.id==="bicaz",e.steppe=t.id==="dobrogea",e.steppe&&(e.waterLevel=.91-t.startAltitude);const n=Xh(e),a=new Map,i=new Map;if(e.andes&&e.survey)return Hi(e,e.trackTextures=new Ir),vf(e,n.nearest);const r=t.layby?null:Yh(t);r&&(e.control=r,r.clear=(S,P,D=0)=>r.nearby(S,P)&&r.extent(n.nearest(S,P))<D);const h=t.id==="apuseni"&&!t.layby;(s||e.gorge)&&t.bridge&&(e.creek=qr(t),s&&(e.plots=Vr(t)));const{creek:l}=e,c=new Set,f=new Set,p=new Set;function d(S,P,D){for(let A=Math.floor((P.x-D)/ut);A<=Math.floor((P.x+D)/ut);A++)for(let F=Math.floor((P.z-D)/ut);F<=Math.floor((P.z+D)/ut);F++)S.add(_t(A,F))}for(const S of e.plots?.sites||[])d(f,S,S.kind==="stack"?7:12);if(r)for(const S of[0,t.length])d(f,t.sample(S),26);for(const S of r?.bays||[])d(f,S,19);if(t.falls){e.cascade=Er(t);for(let S=0;S<e.cascade.rows.length;S+=13)d(p,e.cascade.rows[S].center,5)}e.farFromRoad=()=>!1;const u=h?e.hamlet=Wf(t,n.elevation):null;if(u)for(const S of u.sites)d(f,S,12),S.present&&d(f,S.entry,9);if(l)for(const S of l.rows)d(c,S,25),d(f,S,6.6);function g(S,P){let D=n.elevation(S,P);if(r&&(D=r.grade(S,P,D,n.nearest)),e.cascade)return e.cascade.carve(S,P,D);if(u&&u.near(S,P))return u.height(S,P,D,n.nearest(S,P));if(!l)return D;const A=c.has(_t(Math.floor(S/ut),Math.floor(P/ut)));if(!A&&!e.plots?.clear(S,P,5))return D;const F=n.nearest(S,P);return e.plots&&(D=e.plots.height(S,P,D,F)),A?l.channel(S,P,D,F):D}const m=e.survey?3590:o?1110:s?385:785,v=Hh(e),x=t.sample(0);let w=x.x,b=x.x,y=x.z,M=x.z;const k=t.layby?80:fs+6;for(let S=-k;S<t.length+k+20;S+=12){const P=t.sample(S);w=Math.min(w,P.x),b=Math.max(b,P.x),y=Math.min(y,P.z),M=Math.max(M,P.z)}const z=(S,P)=>Math.max(w-S,S-b,y-P,P-M);e.farFromRoad=(S,P)=>z(S,P)>342;for(let S=Math.floor((w-m)/ut);S<(b+m)/ut;S++)for(let P=Math.floor((y-m)/ut);P<(M+m)/ut;P++){const D=z((S+.5)*ut,(P+.5)*ut),A=e.survey&&D>370?D:n.coarse(S+.5,P+.5).d;if(A>m)continue;const F=o&&e.survey?.incise,j=p.has(_t(S,P))?128:f.has(_t(S,P))||F&&A<27?64:A<48?32:A<86?16:A<(F?612:164)?8:A<(F?1675:e.survey?615:327)?4:A<(F?2580:2070)?2:1;a.set(_t(S,P),{i:S,j:P,n:j,step:ut/j,h:new Float32Array((j+1)*(j+1))})}for(const S of a.values()){const{i:P,j:D,n:A,step:F,h:j}=S;for(let L=0;L<=A;L++)for(let T=0;T<=A;T++)j[T+L*(A+1)]=g(P*ut+T*F,D*ut+L*F)}function C(S,P){const D=Math.floor(S/ut),A=Math.floor(P/ut),F=a.get(_t(D,A));if(!F)return g(S,P);const{h:j,n:L,step:T}=F,R=(S-D*ut)/T,U=(P-A*ut)/T,B=Math.min(L-1,Math.floor(R)),I=Math.min(L-1,Math.floor(U)),q=R-B,G=U-I,E=B+(L+1)*I;return q+G<=1?j[E]*(1-q-G)+j[E+1]*q+j[E+L+1]*G:j[E+L+2]*(q+G-1)+j[E+1]*(1-G)+j[E+L+1]*(1-q)}for(const S of a.values()){const{i:P,j:D,n:A,h:F}=S;for(const[j,L]of[[-1,0],[1,0],[0,-1],[0,1]]){const T=a.get(_t(P+j,D+L));if(!T||T.n>=A)continue;const R=A/T.n,U=(j===1?A:0)+(L===1?A*(A+1):0),B=j?A+1:1;for(let I=1;I<A;I++)if(I%R){const q=U+B*(I-I%R);F[U+B*I]=et(F[q],F[q+B*R],I%R/R)}}}const _=new Map;for(const S of a.values()){const{i:P,j:D,n:A,step:F,h:j}=S,L=A===1?22:A===2?12:A>=64?2:5,T=_t(Math.floor(P/L),Math.floor(D/L))+L*1e8;i.has(T)||i.set(T,{pos:[],idx:[],col:[],uv:[],norm:[],yard:[]});const R=i.get(T),{pos:U,col:B,uv:I,norm:q,yard:G}=R,E=U.length/3;_.set(_t(P,D),{i:P,j:D,n:A,base:E,batch:R});for(let V=0;V<=A;V++)for(let W=0;W<=A;W++){const H=W+(A+1)*V,O=P*ut+W*F,Y=D*ut+V*F,J=W===0?-1:W===A?1:0,st=V===0?-1:V===A?1:0;let Z=F;J&&(Z=Math.min(Z,a.get(_t(P+J,D))?.step??Z)),st&&(Z=Math.min(Z,a.get(_t(P,D+st))?.step??Z)),J&&st&&(Z=Math.min(Z,a.get(_t(P+J,D+st))?.step??Z));const ft=J||st,ct=ft?C(O-Z,Y):j[H-1],zt=ft?C(O+Z,Y):j[H+1],gt=ft?C(O,Y-Z):j[H-A-1],St=ft?C(O,Y+Z):j[H+A+1],kt=(zt-ct)/(2*Z),Mt=(St-gt)/(2*Z),vt=Math.sqrt(kt*kt+Mt*Mt),te=1/Math.sqrt(1+vt*vt);q.push(-kt*te,te,-Mt*te);let Bt=N(O*.033,Y*.033);if(e.cascade){const Tt=e.cascade.relative(O,Y);if(Tt){const yo=1-$(Tt.width+.42,Tt.width+3.46,Math.abs(Tt.cross)),Nn=$(5.05,6.45,Math.abs(Tt.u))*$(-45,-31,Tt.u)*(1-$(63,80,Tt.u));Bt-=1.88*yo*Nn}}e.steppe?Bt=Z<=6?Math.min(14,n.nearest(O,Y).d):14:!s&&!o&&!e.gorge&&(Bt=.2*Bt+.8*N(Math.floor((O+.4*Y)/27),Math.floor((Y-.4*O)/73)));const ge=e.survey?vt:$(o?.47:.38,o?1.07:.95,vt+.45*(N(.13*O,.13*Y)-.5));let bt=(.79+.41*N(O*.11,Y*.11))*(.82+.37*N(O*.011,Y*.011));if((o||e.gorge)&&Z<3&&vt>.26){const Tt=j[H]*4-ct-zt-gt-St;bt*=at(1+.25*Tt/Z,.46,1.21)}const Ut=s?2.45:o?7.3:5.7;I.push((O+j[H]*.43)/Ut,(-Y+j[H]*.24)/Ut),U.push(O,j[H],Y),B.push(ge,Bt,bt),u&&e.survey&&(u.near(O,Y)?G.push(...u.features(O,Y)):G.push(4,0,0,1))}}Xi(_,_t);for(const S of i.values()){const P=dt(S.pos,S.idx,S.col,S.uv,S.norm);S.yard.length&&P.setAttribute("yard",new yt(S.yard,4));const D=new tt(P,v);D.receiveShadow=!0,e.put(D,e.survey?5e3:m,!0)}e.ground=C,e.nearest=n.nearest,Kh(e,a,_)}const Pe=1024,Ms=Pe-1,ks=10,Qh=()=>({s:0,x:0,scrub:0,liquid:0,at:0,defined:!1});class En{constructor(){const t=this.data=new Float32Array(Pe*16);this.rows=new Int32Array(Pe),this.map=new me(t,Pe,4,Qa,is),this.map.wrapS=Jt,this.map.minFilter=this.map.magFilter=pn,this.window=new mt,this.uniforms={tyrePaths:{value:this.map},trackWindow:{value:this.window}},this.previous=Array.from({length:4},Qh),this.clear()}twin(){const t=new En;return t.uniforms=this.uniforms,t}show(){this.uniforms.tyrePaths.value=this.map,this.uniforms.trackWindow.value=this.window}clear(){this.center=null,this.lastTime=-1,this.data.fill(-1),this.rows.fill(-1e5);for(const t of this.previous)t.defined=!1;this.map.needsUpdate=!0}invalidate(t){const o=t&Ms;if(this.rows[o]!==t){this.rows[o]=t;for(let s=0;s<4;s++){const n=(o+s*Pe)*4;this.data[n+1]=-1}}}update(t,o,s=0){if(!o.tyres)return;const n=o.time,a=Math.round(t*ks);if((n<this.lastTime||Math.abs(a-(this.center??a))>Pe/2)&&this.clear(),this.window.set(t,n),n===this.lastTime&&a===this.center)return;const i=o.tyres===this.contacts||o.penalty!==void 0&&o.penalty===this.penalty;if(this.penalty=o.penalty,this.contacts=o.tyres,this.center!==null){const h=Math.sign(a-this.center);for(let l=this.center;l!==a;l+=h)this.invalidate(l+h*(Pe/2))}const r=this.data;for(let h=0;h<4;h++){const l=o.tyres[h],c=this.previous[h],f=l.station==null?null:l.station-s;if(f==null||!Number.isFinite(l.across))continue;const p=l.across,d=f*ks,u=d-c.s,g=Math.abs((l.vx??0)-l.speed)+Math.abs(l.vy??0)*.72,m=rt((l.normal-.091)*1.46,0,1),v=Me.smoothstep(g,.88,7.1),x=m*(v*(1-l.loose*.57)+l.loose*(.51+.26*l.wet)),w=m*(.38*l.wet+.62*l.water)*rt((o.speed-3)/46,0,1);if(i&&c.defined&&Math.abs(u)<115&&n-c.at<.29&&Math.abs(u)>1e-4){const y=Math.sign(u),M=y>0?Math.floor(c.s)+1:Math.ceil(c.s)-1;for(let k=M;y*(d-k)>=0;k+=y){this.invalidate(k);const z=((k&Ms)+h*Pe)*4,C=rt((k-c.s)/u,0,1),_=fe(c.x,p,C),S=r[z+1]>=0&&Math.abs(r[z]-_)<.04?r[z+2]:0;r[z]=_,r[z+1]=fe(c.at,n,C),r[z+2]=Math.max(S,fe(c.scrub,x,C)),r[z+3]=fe(c.liquid,w,C)}}c.s=d,c.x=p,c.scrub=x,c.liquid=w,c.at=n,c.defined=!0}this.lastTime=n,this.center=a,this.map.needsUpdate=!0}dispose(){this.map.dispose()}}const Jh=`
  uniform highp sampler2D tyrePaths;
  uniform vec2 trackWindow;
  vec3 readPath(vec2 at,float width){
    float along=at.y*${ks}.;
    float weight=1.-smoothstep(27.,48.,abs(at.y-trackWindow.x));
    vec3 strongest=vec3(0.);
    if(weight<=.001)return strongest;
    int base=int(floor(along));
    float phase=fract(along);
    for(int i=0;i<4;i++){
      vec4 a=texelFetch(tyrePaths,ivec2(base & ${Ms},i),0);
      vec4 b=texelFetch(tyrePaths,ivec2((base+1) & ${Ms},i),0);
      if(min(a.y,b.y)<0.||abs(a.x-b.x)>.46||abs(a.y-b.y)>.41)continue;
      vec4 tap=mix(a,b,phase);
      float age=max(0.,trackWindow.y-tap.y);
      float sx=(a.x-b.x)*${ks}.;
      float lateral=abs(at.x-tap.x)*inversesqrt(1.+sx*sx);
      float footprint=1.-smoothstep(.067-width,.086+width,lateral);
      float tread=.78+.22*cos(lateral*154.)*(1.-smoothstep(.004,.019,width));
      float pressed=footprint*tread*max(.35,1.-age*.022);
      float wash=exp(-age*1.6);
      float edge=abs(lateral-(.079+min(age,.9)*.103));
      float wake=(1.-smoothstep(.008,.051+width,edge))*(1.-smoothstep(.045,.91,age));
      strongest=max(strongest,vec3(pressed*tap.z,footprint*tap.w*wash,wake*tap.w));
    }
    return strongest*weight;
  }
`,t0={asphalt:["/road/asphalt_02_diff.webp","/road/asphalt_02_nor_gl.webp","/road/road_damaged_2_diff.webp","/road/road_damaged_2_nor_gl.webp","/road/worn_asphalt_diff.webp","/road/worn_asphalt_nor_gl.webp"],mixed:["/road/asphalt_02_diff.webp","/road/asphalt_02_nor_gl.webp","/road/rocky_trail_diff.webp","/road/rocky_trail_nor_gl.webp","/road/leaf_scattered_gravel_diff.webp","/road/leaf_scattered_gravel_nor_gl.webp"],gravel:["/road/brown_mud_rocks_01_diff.webp","/road/brown_mud_rocks_01_nor_gl.webp","/road/rocky_trail_diff.webp","/road/rocky_trail_nor_gl.webp","/road/leaf_scattered_gravel_diff.webp","/road/leaf_scattered_gravel_nor_gl.webp","/road/mud_forest_diff.webp","/road/mud_forest_nor_gl.webp"]};function e0(){const t=new Uint8Array(1048576),o=ot(1312);for(let n=0;n<512;n++)for(let a=0;a<512;a++){const i=4*(a+n*512),r=a/512,h=n/512;let l=0,c=.49;for(let f=4;f<=256;f*=2,c*=.52)l+=N(r*f,h*f,f-1)*c;t[i]=255*l,t[i+1]=255*N(r*8,h*8,7),t[i+2]=255*N(r*32,h*32,31),t[i+3]=255*o()}const s=new me(t,512,512);return s.wrapS=s.wrapT=Jt,s.minFilter=Se,s.magFilter=Et,s.generateMipmaps=!0,s.needsUpdate=!0,s}const o0=`
uniform sampler2D repairs, repairNormals, debris, debrisNormals, weather;
uniform float halfWidth,weatherWetness;
#ifdef ANDES
  precision highp sampler2DArray;
  uniform sampler2DArray layers;
  varying vec3 vPave;
#endif
uniform mat4 axleFrame;
uniform vec3 shadowDims,spotWeights;
uniform vec4 contactDims;
uniform vec2 gallerySpan;
varying vec3 vBed;
varying vec3 vDamage;
#ifdef GRAVEL
  uniform vec2 bridgeSpan;
  uniform sampler2D silt,siltN;
#endif
#ifdef RAIN
  uniform sampler2D roadReflection;
  uniform float reflectionStrength;
  uniform mat4 roadMatrix;
  varying vec2 roadGrade;
  // The travelling rim, trough and secondary wave of a raindrop. Each cell
  // gets a fresh impact point on every cycle. Derivatives set a minimum
  // visible crest width at grazing angles without drawing hard white rings.
  vec4 raindrop(vec2 metres,vec2 footprint,float rate,float offset){
    vec2 grid=metres*rate+offset;
    vec2 sector=floor(grid);
    vec4 seed=textureLod(weather,(sector+vec2(.5,143.5))/512.,0.);
    float time=rainClock*(.82+seed.y*.63)+seed.a;
    float t=fract(time);
    vec2 jump=vec2(23.,71.)*mod(floor(time),512.);
    vec2 d=textureLod(weather,(sector+jump+.5)/512.,0.).ag-.5;
    vec2 radial=(fract(grid)-.5-d*.25)/rate;
    float r=length(radial);
    vec2 dir=radial/max(r,.0001);
    float width=dot(footprint,abs(dir));
    float age=t*(1.18+seed.b*.69);
    float energy=(1.-smoothstep(.1,.98,age))*(.5+.87*seed.a);
    float distanceToWave=(.335/rate)*pow(age,.79)-r;
    float px=.006+.48*width;
    float front=1.-smoothstep(0.,1.4*px,abs(distanceToWave));
    float trough=1.-smoothstep(0.,1.85*px,abs(distanceToWave-.016));
    float train=1.-smoothstep(0.,1.55*px,abs(distanceToWave-.033));
    float splash=(1.-smoothstep(0.,.062,t))*(1.-smoothstep(.002,.019,r));
    float strength=energy/(1.+19.*width);
    float bulge=front-.64*trough+.37*train;
    return vec4(dir*bulge,strength*(front+.41*train),strength*trough)*vec4(strength,strength,1.,1.)
      +vec4(0.,0.,splash,0.);
  }
#endif
// Antialiased stripe in metres, with its integrated coverage in the distance.
float stripe(float d, float halfSize) {
  float px=max(0.002, fwidth(d)*0.63);
  return 1.0-smoothstep(halfSize-px, halfSize+px, abs(d));
}
`,s0=`
  // Both UV axes measure metres. The shoulder shares its edge with the road.
  vec2 ground=vMapUv;
  float fromEntrance=min(ground.y-gallerySpan.x,gallerySpan.y-ground.y);
  float covered=smoothstep(-1.6,4.6,fromEntrance);
  #ifdef TUNNEL
    float roadWetness=weatherWetness*(1.-covered*.943);
  #else
    float roadWetness=weatherWetness*(1.-covered*(.81-.52*smoothstep(1.8,5.2,-ground.x)));
  #endif
  vec4 broad=texture2D(weather,ground*vec2(.048,.026)+vec2(ground.y*.0057,0.)+.43);
  vec4 fine=texture2D(weather,ground*vec2(.28,.225)+.18);
  float lateral=abs(ground.x);
  float shoulder=smoothstep(halfWidth-.18,halfWidth+.05,
    lateral+.23*(fine.g-.5)+.095*(fine.b-.5)+.12*(broad.b-.5));
  float drift=(broad.g-.5)*.24;
  vec2 primaryUV, otherUV;
  float rut, patchMix, debrisMix;
  float paint=0.0;
  vec3 paintColour=vec3(.58,.57,.505);
  #ifdef GRAVEL
    vec2 weave=.009*(fine.gb-.5)+.036*(broad.bg-.5);
    primaryUV=ground*.371+weave;
    otherUV=mat2(.368,.212,-.212,.368)*ground+.59*weave;
    float trackDist=abs(vBed.z+.061*(fine.g-.5)+.12*(broad.b-.5));
    float trackLine=1.-smoothstep(.064,.208+fine.b*.071,trackDist);
    float eroded=smoothstep(.086,.192,trackDist)*(1.-smoothstep(.231,.413,trackDist));
    rut=clamp(.74*vBed.x+trackLine*.37+.17*(fine.g-.5),0.,1.);
    float embed=smoothstep(.23,.68,.67*broad.r+.33*fine.r);
    patchMix=clamp(.22+.53*embed+.43*trackLine-.24*eroded,.08,.91);
    float loose=smoothstep(halfWidth-1.42,halfWidth+.25,lateral+.47*(fine.g-.5)+.6*drift);
    debrisMix=clamp(loose*.72+.21*smoothstep(.39,.73,fine.r)+.08-rut*.26+.15*eroded,0.,1.);
    vec2 mudUV=ground*vec2(.386,.341)+weave*.57;
    vec3 mudTint=texture2D(silt,mudUV).rgb;
    float siltLayer=clamp(.21+.31*(1.-embed)+.35*trackLine+.46*loose
      -.22*eroded+.31*(fine.r-.5),0.,.94);
    float metalDistance=min(abs(ground.y-bridgeSpan.x),abs(ground.y-bridgeSpan.y));
    float joint=stripe(metalDistance,.071);
  #else
    rut=vBed.x;
    primaryUV=ground*.324+vec2(.013*broad.b,.018*broad.g);
    otherUV=ground*.168+vec2(.025*fine.r,.017*broad.b);
    // Mottled old bitumen where repeated work has covered longitudinal seams.
    float slab=texture2D(weather,ground*vec2(.058,.034)+.75).g;
    patchMix=.14+.46*smoothstep(.3,.72,broad.r)+.29*smoothstep(.52,.56,slab+.13*(fine.r-.5));
    debrisMix=clamp(shoulder*.82+smoothstep(halfWidth-.63,halfWidth,lateral)*.2
      +.10+smoothstep(.48,.74,fine.r)*.18,0.,1.);
    float slice=0.,dirt=0.;
    #ifdef ANDES
      slice=floor(vPave.z+.5);
    #endif
    #ifdef LOOSE
      // Packed earth with stones, and drifts of finer gravel between them.
      if(LOOSE){
        dirt=1.;
        patchMix=1.;
        otherUV=mat2(.368,.212,-.212,.368)*ground+.02*(broad.bg-.5);
        debrisMix=.75*smoothstep(.42,.68,broad.r+.25*(fine.g-.5));
      }
    #endif
  #endif
  vec2 shoulderUV=ground*.442+vec2(.025*broad.g,.022*broad.b);
  vec3 aggregate=texture2D(map,primaryUV).rgb;
  vec3 filler=texture2D(repairs,otherUV).rgb;
  vec3 chips=texture2D(debris,shoulderUV).rgb;
  float grain=dot(aggregate,vec3(.27,.59,.14));
  float wet=0.0, water=0.0;
  float textureLevel=.21*(fine.r-.5)+.073*(fine.b-.5)+.036*(fine.g-.5);
  float storage=vBed.y+textureLevel+.42*(roadWetness-1.);
  float sheet=0.;
  #if defined(RAIN) && !defined(UNMARKED)
    // Fine detail can break a thin rim. The centre of a deep pool stays
    // continuous, including across road triangles and survey strips.
    float fill=pondLevel(ground,halfWidth)+.42*(roadWetness-1.);
    float rim=clamp(.19*textureLevel-.042*(grain-.10),-.014,.014);
    sheet=smoothstep(.577,.629,fill+rim)*(1.-.89*smoothstep(-.15,.42,lateral-halfWidth))*roadWetness;
  #endif
  vec3 substrate;
  #ifdef GRAVEL
    float chipsLuma=dot(chips,vec3(.29,.57,.14));
    aggregate=mix(aggregate,vec3(grain),.34)*vec3(1.19,1.21,1.13);
    filler=mix(filler,vec3(dot(filler,vec3(.33))),.39)*vec3(.362,.401,.432);
    substrate=mix(aggregate,filler,patchMix);
    substrate=mix(substrate,mix(chips,vec3(chipsLuma),.28)*1.46,debrisMix);
    float clay=dot(mudTint,vec3(.29,.57,.14));
    vec3 soil=mix(mudTint,vec3(clay),.57)*vec3(2.38,2.52,2.85);
    substrate=mix(substrate,soil,siltLayer);
    // Eroded streaks along both tyre paths with pale loose aggregate at the
    // edges of the rut. Feather them as their projected width falls below a pixel.
    float groove=texture2D(weather,vec2(vBed.z*.98,ground.y*.036)).a;
    float streak=(.64+.47*fine.b+.43*groove);
    substrate*=1.-(trackLine*.14+rut*.15)*streak+eroded*(.21+.46*grain);
    wet=(.43+.56*smoothstep(.18,.61,storage))*(1.-.52*shoulder)*roadWetness;
    water=sheet;
    substrate*=1.08-.41*wet-.3*water;
    substrate*=.57+.45*broad.r+.49*fine.b;
    #ifdef LOESS
      float powder=clamp(.71+.31*broad.r+.31*(fine.g-.45)-.61*debrisMix-.29*trackLine,0.,1.);
      float dryStone=dot(substrate,vec3(.32,.54,.14));
      vec3 chalk=vec3(1.18,.927,.638)*(.127+dryStone*1.264);
      substrate=mix(substrate, chalk, .33+.63*powder);
    #endif
    substrate*=1.-.53*stripe(metalDistance,.173);
    substrate=mix(substrate,vec3(.193,.172,.137)*(.69+.72*fine.r),joint);
    water*=1.-joint;
  #else
    float repairGrain=dot(filler,vec3(.27,.59,.14));
    substrate=mix(vec3(grain)*vec3(.96,.986,1.025),
      vec3(repairGrain)*vec3(1.12,1.15,1.17),patchMix);
    substrate=mix(substrate,chips*vec3(1.65,2.1,2.65),debrisMix);
    substrate=mix(substrate,chips*vec3(2.12,2.24,2.35),shoulder);
    #ifdef RAIN
      float level=storage-.28*(grain-.10);
      wet=(.55+.45*smoothstep(.12,.62,level))*(1.-.71*shoulder)*roadWetness;
      #ifdef UNMARKED
        water=smoothstep(.569,.624,level)*(1.-.89*shoulder)*roadWetness;
      #else
        water=sheet;
      #endif
      substrate*=.85-.44*wet-.12*water;
    #else
      substrate*=vec3(1.16,1.13,1.08);
    #endif
    substrate*=1.-rut*(.085+.17*broad.g);
    float decay=.70+.27*smoothstep(.036,.16,grain)-.24*smoothstep(.68,.86,fine.b);
    float wear=(fine.b-.5)*.018+(fine.a-.5)*.015;
    #if defined(UNMARKED) || defined(TUNNEL)
      paint=0.;
    #elif defined(CENTRE_LINE)
      float phase=abs(mod(ground.y+4.,8.)-4.);
      float stipple=1.-smoothstep(1.65-fwidth(ground.y),1.67+fwidth(ground.y),phase);
      paint=max(stripe(ground.x+wear,.053)*stipple,stripe(lateral-halfWidth+.252+wear,.048));
    #elif defined(ANDES)
      // The avenue's own surface, with its lines, cracks and patches. The
      // scans only add the grain that shows up close.
      vec3 laid=texture(layers,vec3(vPave.xy,slice)).rgb;
      float mottle=mix(1.,.5+.5*grain/.105,.85*(1.-smoothstep(6.,38.,length(vViewPosition))));
      substrate=laid*mottle*1.12;
      #ifdef LOOSE
        if(dirt>0.){
          vec3 stones=mix(filler,chips*1.15,debrisMix);
          float relief=dot(stones,vec3(.29,.57,.14))/.13;
          float close=1.-smoothstep(10.,60.,length(vViewPosition));
          substrate=laid*mix(1.,.3+.7*relief,.8*close)*1.12;
          #ifdef RAIN
            substrate*=1.-.45*wet;
          #endif
        }
      #endif
      paint=0.;
    #else
      paint=stripe(lateral-halfWidth+.35+wear,.047)*.74;
    #endif
    paint*=decay*(1.-shoulder)*smoothstep(.018,.056,grain);
    substrate=mix(substrate,paintColour*(.76+grain*1.7-wet*.3),paint);
  #endif
  // The scanned repair and chip maps continue into the eroded road bed.
  // Interpolated depth, broken rim and ponding come from the displaced mesh.
  if(vDamage.x+vDamage.y>0.0){
    float rim=vDamage.y;
    float fracture=clamp(vDamage.x+rim*(.37*fine.b+.32*fine.a-.21),0.,1.);
    float bed=smoothstep(.04,.77,fracture);
    float lip=rim*(1.-bed);
    float scuff=smoothstep(.18,.92,lip+.45*(fine.g-.5));
    float shade=1.-.55*rim*smoothstep(.14,.41,vDamage.x);
    #ifdef GRAVEL
      vec3 rubble=mix(chips,filler,.54)*vec3(.75,.63,.54);
    #else
      vec3 rubble=mix(chips,filler,.38)*vec3(.66,.68,.69);
    #endif
    substrate=mix(substrate,mix(chips*1.35,filler,.48),scuff*.66);
    substrate=mix(substrate,rubble,bed)*shade;
    paint*=1.-max(bed,scuff);
    patchMix=mix(patchMix,.53,bed);
    debrisMix=mix(debrisMix,.75,max(bed,scuff));
    #ifdef RAIN
      wet=max(wet,(.85*bed+.12*lip)*roadWetness);
      water=mix(water,vDamage.z*roadWetness,smoothstep(.08,.66,vDamage.x));
      substrate*=1.-.37*water;
    #endif
  }
  substrate*=.74+.28*broad.r+.18*fine.r+.10*fine.b;
  vec3 imprint=vec3(0.);
  #ifndef UNMARKED
    float widthOnGround=clamp(fwidth(ground.x)*.59,.002,.078);
    imprint=readPath(ground,widthOnGround);
    float variation=.69+.33*fine.b+.31*broad.r;
    float compressed=imprint.x*variation;
    substrate*=1.-min(.66,compressed*.57);
    #ifdef GRAVEL
      substrate*=mix(vec3(1.),vec3(.92,.84,.77),compressed);
    #endif
    substrate*=1.+imprint.y*.19;
    wet=clamp(wet*(1.-imprint.y*.46)+imprint.z*.33,0.,1.);
    water=clamp(water*(1.-imprint.y*.94)+imprint.z*wet*.41,0.,1.);
  #endif
  diffuseColor.rgb*=substrate;
`,n0=`
  vec3 baseN=texture2D(normalMap,primaryUV).xyz*2.-1.;
  vec3 patchN=texture2D(repairNormals,otherUV).xyz*2.-1.;
  vec3 chipN=texture2D(debrisNormals,shoulderUV).xyz*2.-1.;
  vec3 mapN=mix(mix(baseN,patchN,patchMix),chipN,debrisMix);
  #ifdef LOOSE
    mapN.xy*=1.+.5*dirt;
  #endif
  #ifdef GRAVEL
    mapN=mix(mapN,texture2D(siltN,mudUV).rgb*2.-1.,siltLayer*.81);
    mapN.xy*=mix(1.16,.83,rut)*(1.-.84*joint);
  #endif
  // Pooled water fills the pits first. Preserve a little of the asphalt's
  // waviness, then smooth micro detail at shallow viewing angles.
  float cameraRange=length(vViewPosition);
  mapN.xy*=normalScale*mix(1.-.17*wet,.022,water);
  mapN.xy*=1.-imprint.x*.33;
  mapN.xy+=imprint.z*(fine.gb-.5)*.24;
  mapN.xy+=water*(fine.gb-.5)*.004;
  mapN.xy*=1.-.66*smoothstep(8.,53.,cameraRange);
  vec4 waves=vec4(0.);
  #ifdef RAIN
    vec2 rainPixel=fwidth(ground);
    if(water>.08&&cameraRange<26.&&shower>0.&&covered<1.){
      waves=raindrop(ground,rainPixel,2.29,11.06);
      waves+=.63*raindrop(ground,rainPixel,3.8,-25.34);
      waves*=shower*water*(1.-covered)*(1.-smoothstep(8.,22.,cameraRange));
      mapN.xy+=waves.xy*.21;
    }
  #endif
  normal=normalize(tbn*mapN);
`,a0=`
  vec3 worldPoint=cameraPosition-vViewPosition*mat3(viewMatrix);
  vec3 carPoint=(lampFrame*vec4(worldPoint,1.)).xyz;
  vec3 lit=headlamp(carPoint);
  vec3 street=streetLight(worldPoint);
  vec3 rear=rearLamps(carPoint);
  vec3 spec=vec3(0.);
  #ifdef TUNNEL
  float shade=.976*smoothstep(-1.6,11.8,fromEntrance);
  #else
  float pillar=.5+.5*cos((ground.y-gallerySpan.x)*1.04719755);
  float shade=smoothstep(-3.,8.,fromEntrance)*(.85-.39*smoothstep(-2.,4.9,-ground.x)+.11*pillar*pillar);
  #endif
  #ifdef RAIN
    // The survey normal stays smooth across gravel triangles. Deep holes
    // have a level surface. Reproject along the local reflected ray to
    // follow the grade ahead instead of sliding a flat image up the road.
    vec3 surfaceUp=normalize(vec3(roadGrade.x,1.,roadGrade.y));
    surfaceUp=normalize(mix(surfaceUp,vec3(0.,1.,0.),vDamage.z));
    vec3 incident=normalize(worldPoint-cameraPosition);
    vec3 lookup=reflect(incident,surfaceUp);
    float range=mix(3.2,29.,smoothstep(2.4,17.,length(carPoint.xz)));
    vec4 projected=roadMatrix*vec4(worldPoint+lookup*range,1.);
    vec2 sampleUV=projected.xy/max(projected.w,.01);
    float nearby=1.-smoothstep(21.,66.,cameraRange);
    float facing=mix(dot(normal,normalize(vViewPosition)),-dot(incident,surfaceUp),.88*water);
    float fresnel=.026+.974*pow(1.-clamp(facing,0.,1.),4.34);
    vec2 breakup=texture2D(weather,ground*vec2(.17,.55)).ba-.5;
    vec2 smear=mapN.xy*vec2(.054,.096)+mix(.005,.0013,water)*(fine.bg-.5);
    smear+=breakup*vec2(.0016,.0048)*shower;
    vec2 st=sampleUV+clamp(smear,-.035,.035);
    vec2 border=min(st,1.-st);
    float coverage=smoothstep(0.,.062,min(border.x,border.y))*step(.02,projected.w);
    float puddle=reflectionStrength*coverage*nearby*(1.-.26*paint);
    vec3 reflectedRoad=vec3(0.);
    if(puddle>.0){
      // Prefilter subpixel foliage and damp bitumen. Close standing water
      // still resolves individual lamps, guard rails and the car.
      float lod=mix(2.58,.27,water)+.78*smoothstep(15.,58.,cameraRange);
      reflectedRoad=textureLod(roadReflection,clamp(st,.002,.998),lod).rgb;
      // A bad value anywhere in a filter footprint invalidates the mip.
      // Keep other samples in the footprint and fall back to the local
      // rough specular response only if the base texel itself is bad.
      if(any(isnan(reflectedRoad))||any(isinf(reflectedRoad))){
        ivec2 pixel=ivec2(clamp(st,.002,.998)*vec2(textureSize(roadReflection,0)));
        reflectedRoad=texelFetch(roadReflection,pixel,0).rgb;
        if(any(isnan(reflectedRoad))||any(isinf(reflectedRoad))){
          reflectedRoad=vec3(0.);
          puddle=0.;
        }
      }
    }
    float sheen=(.031+.24*fresnel)*wet;
    #ifdef GRAVEL
      sheen*=.23+.40*rut+.19*siltLayer;
    #endif
    vec3 surface=totalDiffuse+reflectedRoad*sheen+totalSpecular*.31;
    vec3 pool=mix(totalDiffuse*.52,reflectedRoad,min(.94,.086+fresnel));
    outgoingLight=mix(outgoingLight,mix(surface,pool,water),puddle*max(water,wet));
    // The warm near-vertical streaks are specular reflections of the two
    // headlights and tail lamps. Rough ground spreads them, water sharpens them.
    vec3 ray=mat3(lampFrame)*(reflect(-normalize(vViewPosition),normal)*mat3(viewMatrix));
    float aim=sign(carPoint.z);
    vec3 bulb=aim>0.?mix(tailPosition,reversePosition,reversePower):headPosition;
    vec3 toBulb=bulb-vec3(abs(carPoint.x),carPoint.yz);
    float reach=length(toBulb);
    vec3 err=normalize(toBulb)-ray*vec3(sign(carPoint.x),1.,1.);
    float lobe=exp2(-dot(err*err,vec3(470.,54.,33.))*(.57+water*.83));
    float falloff=smoothstep(.57,2.,abs(toBulb.z))/(1.+reach*reach*.045);
    float shine=lobe*(.42*wet+1.12*water)*(.5+2.6*fresnel)*falloff;
    if(aim<0.&&ray.z>.04&&carPoint.z<headPosition.z&&lampPower>0.){
      // Three independent mirrored pairs. Project at the plane of each
      // physical lens so a low bumper light has a shorter wet streak.
      vec3 t=(vec3(headPosition.z,innerSpot.z,outerSpot.z)-carPoint.z)/ray.z;
      vec3 gx=carPoint.x+ray.x*t+breakup.x*.062;
      vec3 gy=carPoint.y+ray.y*t;
      float spread=.024+.092*(1.-water)+.0055*reach;
      vec3 u=(abs(gx)-vec3(headPosition.x,innerSpot.x,outerSpot.x))/spread;
      vec3 v=(gy-vec3(headPosition.y,innerSpot.y,outerSpot.y))*.89;
      vec3 live=mix(vec3(bulbsOn.x),vec3(bulbsOn.y),step(vec3(0.),gx));
      vec3 streak=exp2(-u*u*1.56-v*v*7.7);
      float flutes=dot(streak*live,spotWeights)*(.82+.85*breakup.y+.45*breakup.x);
      spec=vec3(1.,.78,.44)*(.019*shine*live.x+flutes*(.047+.132*water))*lampPower;
    }else if(aim>0.)spec=(carPoint.x<0.?bulbsOn.z:bulbsOn.w)*shine*(vec3(1.,.017,.004)*tailPower*.59+vec3(.52,.46,.34)*reversePower);
    // A circular shock tilts towards the light on only one side. Vary
    // the brightness around the crest instead of outlining white rings.
    float glint=clamp(.65+dot(waves.xy,vec2(.55,1.3)),.16,1.2);
    outgoingLight*=1.-min(.52,.49*waves.w);
    vec3 glitter=.028+min(vec3(1.6),reflectedRoad)*puddle*.54+spec*1.25+lit*.26;
    #ifdef UNMARKED
      // The drop rims in the foreground catch the full bank of rally lamps.
      float reachFog=smoothstep(1.71,4.27,-carPoint.z)/(1.+.119*dot(carPoint.xz,carPoint.xz));
      glitter+=vec3(1.,.876,.63)*reachFog*frontBeam(carPoint)*lampPower*(.79+.91*max(breakup.x,.0));
    #endif
    outgoingLight+=glitter*waves.z*glint;
  #endif
  outgoingLight=outgoingLight*(1.-shade)+spec;
  #ifdef TUNNEL
    // Warm bulkheads at the springing line, staggered across the vault.
    float spacing=(gallerySpan.y-gallerySpan.x)/6.;
    float row=(ground.y-gallerySpan.x)/spacing;
    float side=1.-2.*mod(floor(row),2.);
    vec2 gap=vec2((ground.x-2.95*side)*.287,(fract(row)-.5)*spacing*.306);
    outgoingLight+=vec3(.69,.33,.13)*exp2(-dot(gap,gap))*diffuseColor.rgb*covered;
  #endif
  outgoingLight+=(lit+rear+street)*(diffuseColor.rgb+vec3(.033*wet))*(1.-.37*water);
  #ifdef UNMARKED
    float grainLight=clamp(6.7*grain+.37*fine.r+.59*fine.b+.75*texture2D(weather,ground*.083).a-.38,.14,1.91);
    float distFront=headPosition.z-carPoint.z;
    vec2 gobo=vec2((abs(carPoint.x)-.367)*.764,(distFront-2.37)*.57);
    float lampPool=exp2(-1.83*dot(gobo,gobo))*smoothstep(.028,1.14,distFront);
    float core=exp2(-4.3*dot(gobo,gobo));
    vec3 spillColour=vec3(1.,.864,.632)*lampPower*frontBeam(carPoint)*(.17*lampPool+.121*core);
    outgoingLight+=(lit*vec3(.044,.045,.039)+spillColour)*grainLight*(1.-.97*water);
  #endif

  // Grounding without a hovering, slope-sensitive transparent plane.
  vec3 chassis=(axleFrame*vec4(worldPoint,1.)).xyz;
  vec2 under=abs(chassis.xz-vec2(0.,shadowDims.z));
  vec2 body=under-shadowDims.xy;
  float penumbra=length(max(body,0.))+min(max(body.x,body.y),0.);
  float shadow=1.-smoothstep(-.19,.66,penumbra);
  vec2 contact=(abs(chassis.xz)-contactDims.xy)*contactDims.zw;
  float footprint=exp(-dot(contact,contact)*1.39);
  float groundClearance=abs(chassis.y);
  shadow*=1.-smoothstep(.15,1.2,groundClearance);
  footprint*=1.-smoothstep(.09,.37,groundClearance);
  outgoingLight*=1.-carOcclusion*clamp(.835*shadow+.68*footprint,0.,.979);
`;function i0(e,t){const o=new po(e.loader),s=t0[e.andes&&e.track.surface!=="asphalt"?"mixed":e.track.surface].map((l,c)=>{const f=o.load(l);return f.wrapS=f.wrapT=Jt,f.anisotropy=c<2?8:4,c%2===0&&(f.colorSpace=Qt),f}),n=e0();let a;if(t&&!e.track.layby){const{bytes:l,width:c,height:f}=Xr(e.track);a=new me(l,c,f,Dn),a.minFilter=a.magFilter=Et,a.needsUpdate=!0}const i=e.paths=e.track.layby?null:new En,r=new wt({map:s[0],normalMap:s[1],vertexColors:!0,normalScale:new mt().setScalar(e.forest?.74:.82),roughness:e.forest?.91:.84,metalness:0});r.defines={...r.defines},t&&(r.defines.RAIN=1),e.gravel&&(r.defines.GRAVEL=1),e.steppe&&(r.defines.LOESS=1),e.track.layby&&(r.defines.UNMARKED=1),e.alpine&&(r.defines.CENTRE_LINE=1),e.gorge&&(r.defines.TUNNEL=1),e.andes&&(r.defines.ANDES=1);const h=e.andes?e.trackMaterials.loose():[];return h.length&&(r.defines.LOOSE=h.map(l=>"slice=="+l.toFixed(1)).join("||")),r.onBeforeCompile=l=>{Rt(l,e,.76),i&&Object.assign(l.uniforms,i.uniforms),Object.assign(l.uniforms,e.lampUniforms,{weatherWetness:{value:e.climate.wetness},bridgeSpan:{value:new mt(...e.track.bridge||[1e5,-1e5])},silt:{value:s[6]},siltN:{value:s[7]},gallerySpan:{value:new mt(...e.track.gallery||[1e5,-1e5])},repairs:{value:s[2]},repairNormals:{value:s[3]},debris:{value:s[4]},debrisNormals:{value:s[5]},weather:{value:n},halfWidth:{value:e.andes?60:e.track.width*.5}}),t&&(Object.assign(l.uniforms,t.uniforms),l.vertexShader=`varying vec2 roadGrade;
attribute vec2 grade;
`+l.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 roadGrade=grade;`)),l.vertexShader=`varying vec3 vBed;
attribute vec3 bed;
attribute vec3 damage;
varying vec3 vDamage;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBed=bed;vDamage=damage;`),e.andes&&(l.uniforms.layers={value:e.trackMaterials.asphalt()},l.vertexShader=`varying vec3 vPave;
attribute vec3 pave;
`+l.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vPave=pave;`)),a&&(l.uniforms.ponds={value:a}),l.fragmentShader=Hr(e)+o0+(a?Kr:"")+(i?Jh:"")+l.fragmentShader.replace("#include <map_fragment>",s0).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=mix(roughness+.13*(fine.b-.5),.29+.17*fine.r,wet);
        #ifdef GRAVEL
          roughnessFactor+=.22*(1.-rut*.52);
          roughnessFactor=mix(roughnessFactor,.24,joint);
        #endif
        roughnessFactor=clamp(mix(roughnessFactor,.093+.048*fine.r,water)+.1*paint,.085,1.);
      `).replace("#include <normal_fragment_maps>",n0).replace("#include <opaque_fragment>",a0+`
#include <opaque_fragment>`)},r.addEventListener("dispose",()=>{i?.dispose(),a?.dispose();for(const l of s.slice(2))l.dispose();n.dispose()}),r}function Ki(e,t,o,s,n){const{bowl:a,rim:i,depth:r,lip:h}=Jr(e,t,o,n),l=s-r+h,c=a>0?$(-.002,.005,e.level-l):0;return{y:a>0?Math.max(l,Math.min(s,e.level)):l,bowl:a,rim:i,pool:c}}function Ca(e,t,o,s,n,a){const i=e.slice();for(const r of t)for(let h=-14;h<=14;h++){const l=r[o]+h*r[s]*.12;l>n+.003&&l<a-.003&&!e.some(c=>Math.abs(c-l)<.002)&&i.push(l)}return i.sort((r,h)=>r-h),i.filter((r,h)=>!h||r-i[h-1]>.002)}function r0(e,t,o,s){const n=s-t.length;let a=0,i=0;for(;a+1<t.length||i+1<o.length;)i+1===o.length||a+1<t.length&&t[a]+t[a+1]<=o[i]+o[i+1]?(e.push(n+a,n+a+1,s+i),a++):(e.push(s+i,n+a,s+i+1),i++)}function c0(e,t,o){const{track:s,gravel:n}=e,a=ot(Math.round(1024*o.s)),i=s.width*.5;function r(l,c){const f=o.d+Math.cos(l)*c*o.a,p=o.s+Math.sin(l)*c*o.b,d=X(s.sample(p),f,Bo(f,p,i,n)),u=Ki(o,f,p,d.y,n);return d.y=u.y,u.pool>.25?null:d}const h=Math.round(24+180*o.depth);for(let l=0;l<h;l++){const c=a()*Math.PI*2,f=r(c,.78+a()**1.5*.92);if(!f)continue;const p=.005+a()**2*.026,d=Q(n?9532502:7829109,.23+a()**2*1.14),u=t.pos.length/3;t.pos.push(f.x,f.y+p*.7,f.z),t.col.push(d.r,d.g,d.b);for(let g=0;g<4;g++){const m=c+g*Math.PI*.5,v=p*(.55+.67*a());t.pos.push(f.x+Math.cos(m)*v,f.y-.002,f.z+Math.sin(m)*v),t.col.push(d.r*.43,d.g*.43,d.b*.43),t.idx.push(u,u+(g+1)%4+1,u+g+1)}}if(!n)for(let l=0;l<5;l++){let c=a()*Math.PI*2;const f=.26+a()*.61;let p;for(let d=0;d<=6;d++){c+=(a()-.5)*.117;const u=r(c,1.02+d*f/6);if(!u)break;const g=t.pos.length/3,m=.008*(1-d/6);for(const v of[-1,1])t.pos.push(u.x+Math.sin(c)*m*v,u.y+.0027,u.z+Math.cos(c)*m*v),t.col.push(.013,.012,.011);p!==void 0&&t.idx.push(p,p+1,g,g,p+1,g+1),p=g}}}function l0(e){const{track:t,gravel:o}=e,s=t.width*.5,n=e.shallows=e.climate.wetness>0?new $r(t):null,a=i0(e,n);if(e.andes)return wf(e,a,n);const i=Yr(t,!!n),r=ot(1321),h=new xt({vertexColors:!0,side:nt}),l=o?36:14,c=Array.from({length:l+1},(d,u)=>s*(2*u/l-1)),f=[-s-2.4,-s-1.6,-s-.93,-s-.32,...c,s+.32,s+.93,s+1.6,s+2.4];function p(d,u){const g=[],m=[],v=[],x=[],w=[],b=[],y=[],M=i.filter(D=>D.s+D.b*1.72>=d&&D.s-D.b*1.72<=u),k=Ca(Array.from({length:u-d+1},(D,A)=>d+A),M,"s","b",d,u);for(const D of t.bridge||[])for(const A of[-.25,-.15,-.095,-.048,.048,.095,.15,.25])D+A>d&&D+A<u&&k.push(D+A);t.bridge&&k.sort((D,A)=>D-A);const z={pos:[],idx:[],col:[]};let C;for(const D of k){const A=t.sample(D),F=M.filter(T=>Math.abs(T.s-D)<T.b*1.71),j=F.length?Ca(f,F,"d","a",-s,s):f;C&&r0(m,C,j,g.length/3),C=j;for(const T of j){const R=Math.abs(T)<=s?4+(T/s+1)*l*.5:f.indexOf(T),U=X(A,T),B=Math.abs(T)-s,I=Zr(D,T,s,o);if(t.layby){const E=((T+1.44-.13*Math.sin(1.6*D))/1.37)**2+((D-1.08)/4.2)**2;I.level+=.024+.239*(1-$(.34,1.32,E)),I.height*=.27}if(b.push(I.rut,I.level,I.trace),n){const E=Math.cos(A.heading),V=Math.sin(A.heading),W=A.bank-(t.layby?0:.04*T/(s*s));y.push(-E*W-V*A.slope,E*A.slope-V*W)}if(B>0){const E=Bo(Math.sign(T)*s,D,s,o),V=t.bridge,W=V?$(-1.5,0,Math.min(D-V[0],V[1]-D)):0,H=et(B,.68*B,W);W>0&&U.copy(X(A,Math.sign(T)*(s+H))),U.y=et(U.y+E-.028*H,e.ground(U.x,U.z)-.04,$(.5,2.22,H)*(1-W))}else U.y+=I.height+Qr(t,D);const q=Q(16777215,.82+N(D*.08,R*.65)*.23+N(D*.38,R*.76)*.12);if(B>0&&q.lerp(Q(o?6904384:10196321),$(.45,2.3,B)*.85),o){const E=N(D*.062+T*.11,T*.21-D*.028),V=$(.15,.83,N(D*.017,1));q.multiplyScalar(.96+.12*N(D*.2,R)-.42*E*V)}const G=F.find(E=>Math.abs(T-E.d)<1.68*E.a);if(G){const E=Ki(G,T,D,U.y,o),V=e.ground(U.x,U.z)+.004;U.y=Math.max(Math.min(V,U.y),E.y),w.push(E.bowl,E.rim,E.pool)}else w.push(0,0,0);g.push(U.x,U.y,U.z),v.push(q.r,q.g,q.b),x.push(T,D)}if(!Number.isInteger(D))continue;const L=(o?12:5)*N(D*.14,12);for(let T=0;T<L;T++){const R=r()<.5?1:-1,U=R*(s+.18-r()**2*(o?1.15:.49)),B=Math.min(s,Math.abs(U))*R,I=r()-.5,q=X(A,U,Bo(B,D,s,o)+.008,I),G=o&&r()<.65,E=Q(G?r()<.65?9986343:11632950:8747113,.44+r()*.84),V=(.011+r()**2*.038)*(G?1.6:1),W=r()*6.28,H=Math.sin(W)*V,O=Math.cos(W)*V;if(M.some(J=>Math.hypot((D+I-J.s)/J.b,(U-J.d)/J.a)<1.17))continue;const Y=z.pos.length/3;for(const[J,st,Z]of[[-1,0,0],[.1,.56,0],[.05,0,G?.14:.45],[1,0,.03],[-.1,-.46,0]]){const ft=Z>0?1:.64;z.pos.push(q.x+H*J+O*st,q.y+Z*V,q.z+O*J-H*st),z.col.push(E.r*ft,E.g*ft,E.b*ft)}z.idx.push(Y,Y+1,Y+2,Y+1,Y+3,Y+2,Y+3,Y+4,Y+2,Y+4,Y,Y+2)}}for(const D of M)D.s>=d&&D.s<u&&c0(e,z,D);const _=dt(g,m,v,x);_.setAttribute("bed",new yt(b,3)),n&&_.setAttribute("grade",new yt(y,2)),_.setAttribute("damage",new yt(w,3));const S=new tt(_,a);S.name="Road surface",S.receiveShadow=!0,e.put(S,e.range,!0);const P=new tt(dt(z.pos,z.idx,z.col),h);P.receiveShadow=!0,e.put(P,42)}for(let d=-82;d<t.length+88;d+=184)p(d,Math.min(t.length+88,d+184));t.layby||(p(-fs,-82),p(t.length+88,t.length+fs)),o||f0(e)}function f0(e){const t=[],o=[],s=[];for(const r of e.track.notes){if(r.severity>4)continue;const h=e.rand,l=r.dir==="right"?1:-1,c=l*(.4+h()*.86),f=r.s-5-h()*9,p=8+Math.round(h()*28);for(let d of[-1,1])for(let u=0;u<=p;u++){const g=u/p,m=d*.694+c*($(.05,1,g)-.73)+l*.08*g,v=e.track.sample(f+u);for(const b of[-1,1]){const y=m+.088*b,M=X(v,y,.007+Bo(y,f+u,e.track.width*.5,!1));t.push(M.x,M.y,M.z),s.push(b>0?1:0,g)}const x=t.length/3-4,w=e.track.potholes?.some(b=>Math.abs(b.s-(f+u-.5))<b.b+.5&&Math.abs(b.d-m)<b.a+.14);u&&!w&&o.push(x,x+1,x+2,x+1,x+3,x+2)}}if(!t.length)return;const n=Ie(32,128,(r,h,l)=>{for(let c=0;c<l;c++)for(let f=0;f<h;f++){const p=(.46+Math.sin(c*Math.PI/l)*.54)*Math.min(1,c/12,(l-c)/25)*Math.sin(f*Math.PI/h)**.32;r.fillStyle="rgba(16,14,12,"+p*(f%7===0?.34:.9)+")",r.fillRect(f,c,1,1)}},!1),a=new ne({map:n,transparent:!0,opacity:.22,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),i=new tt(dt(t,o,null,s),a);e.group.add(i)}const h0=[[22,62,87,49],[26,60,88,47],[22,61,89,70],[42,94,82,44],[18,28,100,77],[18,89,79,34],[18,67,99,69],[63,82,91,91],[18,100,68,30],[61,96,65,24],[18,88,88,37],[18,80,96,58],[18,81,93,74],[20,20,100,75],[45,77,73,73],[61,83,81,72]];function zs(e){if(!e)return new Lt(1,1.42).translate(0,.577,0);const t=new Lt(1,1.42,1,3),o=[1.075,.6,.2,-.12],s=t.attributes.position;for(let n=0;n<s.count;n++)s.setY(n,o[n>>1]);return t}const d0=h0.map(e=>new Gt(...e).multiplyScalar(.01));function u0(e,t,o){o&&(e.uniforms.crownWidths={value:d0});const s=o?`
    int kind=int(cell.y)*2+(int(cell.x)/4);
    int row=3-gl_VertexID/2;
    card.x*=crownWidths[kind][row];
    if(kind==14&&row==3)card.y=1.158;
  `:"";e.vertexShader=`attribute vec2 cell; uniform vec4 crownWidths[16];
`+e.vertexShader.replace("#include <uv_vertex>",`
      #include <uv_vertex>
      vec3 card=position;
      // Pivot about the root and follow translation only. Facing the
      // camera plane made an entire hillside turn when the driver steered,
      // and the six faces of a reflection probe disagreed at their seams.
      vec2 toLens=cameraPosition.xz-instanceMatrix[3].xz;
      vec2 along=vec2(toLens.y,-toLens.x);
      // Three sets isOrthographic only on lit and colour materials. The
      // depth pass has the projection matrix even on a custom caster.
      if(projectionMatrix[3].w>.5||dot(along,along)<.00001){
        along=vec2(viewMatrix[0].x,viewMatrix[2].x);
        if(dot(along,along)<.00001)along=vec2(1.,0.);
      }
      vec3 right=vec3(along.x,0.,along.y)*inversesqrt(dot(along,along));
      ${s}
      vMapUv=(vec2(card.x+.5,card.y/1.42+.094)+cell)*vec2(.125,${(t.width/(4*t.height)).toFixed(5)});
    `).replace("#include <project_vertex>",`
      vec3 world=instanceMatrix[3].xyz;
      // A leaning trunk drifts across the image. Its billboard has no
      // thickness, so keep its depth at the root rather than tilting a
      // whole plane through the neighbouring crowns.
      world.xz+=right.xz*card.x*instanceMatrix[0].x
        +right.xz*card.y*dot(instanceMatrix[2].xz,right.xz);
      world.y+=card.y*instanceMatrix[1].y;
      vec4 mvPosition=viewMatrix*vec4(world,1.);
      gl_Position=projectionMatrix*mvPosition;
    `)}function p0(e){const t=ot(845809),o=[],s=368,{route:n}=e.survey,a=[];if(n){const i=1100+s*.71,[r,h,l,c]=n.bounds.map(f=>Math.floor(f/s));for(let f=r-4;f<=h+4;f++)for(let p=l-4;p<=c+4;p++)n.distance((f+.5)*s,(p+.5)*s)<i&&a.push([f,p])}else for(let i=-4;i<4;i++)for(let r=-11;r<4;r++)a.push([i,r]);for(const[i,r]of a){const h=[],l=i*s,c=r*s,f=41,p=s/f;for(let d=0;d<f;d++)for(let u=0;u<f;u++){const g=l+(u+t())*p,m=c+(d+t())*p,v=n?n.distance(g,m):Math.hypot(g,Math.max(0,m,-m-2600));if(v>(n?1100:1530)||n&&v<250||e.survey.green&&!e.survey.green(g,m))continue;const x=ki(e.survey,g,m),w=N(.014*g,.017*m),b=$(.3,.86,x+.26*w),y=$(.65,.89,w)*(.27+.6*N(.061*g,.056*m));if(t()>(e.survey.cover?x>.5?.92:.012:b+y))continue;const M=!n&&v<309?e.nearest(g,m).d:v;if(M<127||t()>(n?$(245,300,M):$(127,203,M)))continue;const k=(8.6+7.61*w+6*x+7*t())*(.78+.22*b),z=Q(e.andes?w>.55?6257214:4941112:w>.58?6055996:5661004,.51+.57*t()),C=e.trees?.length>=14,_=e.andes?t()<.5?4:t()<.6?6:0:C&&t()<.72?t()<.533?8:t()<.68?9:10:t()<.48?0:t()<.67?1:2,S=e.ground(g,m)-.35,P=k*((C?1.03:1.17)+.54*t());e.survey.hills&&yi(e.survey.hills,g,m,S+k)||h.push({x:g,y:S,z:m,h:k,pigment:z,width:P,kind:_,a:t()})}h.length&&o.push(h)}return o}function m0(e,t,o){const s=new Ct;for(const n of p0(e)){const a=zs(e.trees?.length>=14),i=new Xe(new Float32Array(n.length*2),2);a.setAttribute("cell",i);const r=new Kt(a,o,n.length);for(let h=0;h<n.length;h++){const l=n[h],c=l.width*t[l.kind].aspect;i.setXY(h,l.kind%2*4+Math.floor(l.a*4),Math.floor(l.kind/2)),s.set(c,0,.039*l.h,l.x,0,l.h,0,l.y,0,0,0,l.z,0,0,0,1),r.setMatrixAt(h,s),r.setColorAt(h,l.pigment)}r.computeBoundingSphere(),r.layers.enable(pt),r.name="Mărișel • distant spruce",r.renderOrder=-9,e.put(r,1410,!0)}}function g0(e){const t=[[.42,.82,.59],[2.67,1,.48],[4.4,.74,.72]];let o=0,s=1;function n(r,h){const l=[],c=[],f=[],p=[],{position:d,color:u,uv:g}=r.attributes;for(const[m,v,x]of t){const w=l.length/3,b=Math.cos(m),y=Math.sin(m);for(let M=0;M<d.count;M++){const k=d.getX(M),z=d.getY(M),C=d.getZ(M),S=x*(1-(1-z)**3)+k*1.12,P=C*1.28+.09*z*z,D=b*S-y*P,A=y*S+b*P,F=v*z*(.36+.64*z)-.01;o=Math.max(o,Math.hypot(D,A)),h&&(s=Math.min(s,F)),l.push(D,F,A);const j=.58+.52*$(.06,.84,F);c.push(u.getX(M)*j,u.getY(M)*j,u.getZ(M)*j),f.push(g.getX(M),g.getY(M))}for(const M of r.index.array)p.push(w+M)}return dt(l,p,c,f)}const a=n(e.wood,!1),i=n(e.crown,!0);return{wood:a,crown:i,aspect:2.08*o,foot:s,layered:!0,atlas:e.atlas}}function x0(e,t,o){const s=ot(1367),{track:n,ground:a}=e,i=n.width*.5,r=(h,l,c,f,p)=>{const d=X(l,c*f,0,(s()-.5)*7.89),{x:u,z:g}=d;if(n.gallery&&h>n.gallery[0]-4&&h<n.gallery[1]+4&&c<14||h<26&&c<i+5.23||h>n.length-14&&c<i+6.46||e.cascade?.clear(u,g,3.8))return;const m=a(u,g),v=Math.hypot(a(u+1.1,g)-m,a(u,g+1.1)-m)/1.1;if(v>1.16)return;const x=N(g*.028+3*u*.004,m*.01),w=N(u*.068,g*.077)*.6+.4*N(u*.026,g*.019),b=N(u*.18,g*.213),y=w+.21*b-.25*v+.081*s(),M=n.startAltitude+m,k=1-$(1671,1789,M+52*(x-.51));if(p&&k<.23)return;if(c>13&&x>.41&&k>.12&&s()<k**.76&&y>.225){const A=1.28+k*(3.74+12.81*s());if(!o(u,g,.67+.097*A))return;const F=A<4.2?9:s()<.46?3:s()<.78?10:s()<.45?13:1,j=Q(w>.57?5728074:5530714,.76+.62*s());t(d,F,A,A*(.78+.49*s()),j);return}if(p||y<.47||c>71||s()>1-$(1911,2070,M))return;const C=.47+(.49+1.91*(y-.47))*(.47+1.11*s()),_=C*(.41+.34*s());if(!o(u,g,.46+.11*_))return;const S=s()<.61,P=S?15:s()<.51?7:14,D=S?b>.43?4742201:6057543:b>.66?8938802:8557378;t(d,P,_,C*(.71+.39*s()),Q(D,(.81+.55*s())*(S?1.32:1.04)))};for(let h=-53;h<n.length+95;h+=3.27){const l=n.sample(h);for(const c of[-1,1])for(let f=0;f<9;f++){const p=i+1.89+64*s()**1.95;r(h,l,p,c,!1)}if(h<1087)for(let c=0;c<15;c++)r(h,l,66+168*s(),Uo(h),!0)}}const Do=K,$e=48,v0=(e,t)=>Math.floor(e/$e)*65536+Math.floor(t/$e),so=.8,Zi=.064,Qi=.32,Ji=.59,b0=e=>at(e*Zi+Qi,Ji,1),Pa=`clamp(h*${Zi}+${Qi},${Ji},1.)`,Ss=128;function y0(e,t,o,s,n,a){const i=new Ke,r=new fi(-4,4,o.height/(o.width*.25),0,.1,8);r.position.z=3;const h=new ne({map:n,vertexColors:!0,side:nt,alphaTest:.32,toneMapped:!1}),l=a.map(u=>new ne({map:u,vertexColors:!0,side:nt,alphaTest:.48,toneMapped:!1})),c=new ne({map:s,vertexColors:!0,side:nt,toneMapped:!1});for(const[u,g]of t.entries())if(g)for(let m=0;m<4;m++){const v=new Ot;v.position.set(-3.5+u%2*4+m,Math.floor(u/2)+.094,0),v.scale.set(1/g.aspect,1/1.42,1);for(const[x,w]of[[g.wood,c],[g.crown,g.layered?l[g.atlas]:h]]){const b=new tt(x,w);b.rotation.y=m*it/4,v.add(b)}i.add(v)}const f=e.getRenderTarget(),p=e.getClearColor(new ht),d=e.getClearAlpha();try{e.setRenderTarget(o),e.setClearColor(0,0),e.clear(),e.render(i,r)}finally{e.setRenderTarget(f),e.setClearColor(p,d),h.dispose(),c.dispose();for(const u of l)u.dispose()}}function w0(e,t,o,s,n,a){const i=!!e.andes,r=new xt({map:o,side:nt,vertexColors:!0,transparent:!0,forceSinglePass:!0}),h=new xt({map:s,vertexColors:!0,transparent:!0}),l=new ne({map:t.texture,side:nt,transparent:!0,forceSinglePass:!0,depthWrite:i,alphaTest:.31}),c=new On({map:t.texture,side:nt,transparent:!0,forceSinglePass:!0,colorWrite:!1,alphaTest:.31}),f=new On({depthPacking:tc,map:t.texture,side:nt,alphaTest:.31}),p=m=>u0(m,t,e.trees?.length>=14);f.onBeforeCompile=p,c.onBeforeCompile=m=>{p(m),Object.assign(m.uniforms,a),m.vertexShader=`
      uniform int overlapCount;
      uniform vec3 eye;
      uniform float threshold,forestRange;
      varying float strength;
    `+m.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float reach=distance(instanceMatrix[3].xz,eye.xz);
      float h=instanceMatrix[1].y;
      float zone=threshold*${Pa};
      // Solid cards have already written their own depth.
      if(${i}||gl_InstanceID>=overlapCount||reach<.69*zone){
        gl_Position=vec4(0.,0.,2.,1.);
        return;
      }
      int species=int(cell.y)*2+(int(cell.x)/4);
      float limit=(species==7||species>=14)?${Ss.toFixed(1)}:forestRange;
      strength=smoothstep(.57*zone,.9226*zone,reach)*(1.-smoothstep(.79*limit,limit,reach));
    `),m.fragmentShader=`varying float strength;
`+m.fragmentShader.replace("#include <alphatest_fragment>",`
        diffuseColor.a*=strength;
        #include <alphatest_fragment>
      `)};function d(m,v,x,w=!1){const b=w?"gl_InstanceID<overlapCount":v?"lod<=0.":"lod>=1.";v&&(p(m),m.vertexShader=`varying vec4 support;
`+m.vertexShader.replace("vMapUv=(vec2(card.x",`
          // The stem is often narrower than the last mip's coverage.
          float scaleX=instanceMatrix[0].x;
          support.xyz=vec3(card.x*scaleX,card.y,instanceMatrix[1].y);
          vMapUv=(vec2(card.x`),m.fragmentShader=`varying vec4 support;
`+m.fragmentShader),Object.assign(m.uniforms,a);const y=`
      varying float lod;
      ${w?"uniform int overlapCount;":""}
      uniform vec3 eye;
      uniform float threshold;
      uniform float forestRange;
      uniform float windTime;
      uniform vec3 skyFill;
      uniform vec3 canopySun;
      uniform float sunStrength;
    `,M=x?`
      float wind=windTime+dot(instanceMatrix[3].xz,vec2(.43,.64));
      float gust=sin(wind)*.005+sin(wind*2.7+position.z*19.)*.0015;
      transformed.x+=gust*position.y*position.y;
      transformed.z+=gust*.58*position.y;
    `:"",z=x||v?`
      ${v?`
      vec2 lateral=right.xz;
      vec2 front=vec2(-lateral.y,lateral.x);
      vec2 radial=lateral*card.x*2.35+front*.68;
    `:`
      vec2 leafPos=(mat3(instanceMatrix)*vec3(position.x,0.,position.z)).xz;
      vec2 radial=leafPos*inversesqrt(dot(leafPos,leafPos)+.0001);
    `}
      float height=clamp(position.y,0.,1.);
      float key=clamp(.24+dot(radial,canopySun.xz)*.78+.38*height,0.,1.);
      float transmission=smoothstep(.04,.91,dot(rootToEye.xz/max(.01,reach),canopySun.xz));
      float rim=transmission*(.18+.82*height);
      float intensity=.35+.83*height;
      vec3 silver=vec3(.82,.92,1.04)*(.48+.197*height);
      vec3 soft=vec3(1.,.817,.487)*intensity*(.103+1.16*key+.51*rim);
      float soilLight=mix(.41,1.,smoothstep(.0,.56,height));
      float shrubs=1.-smoothstep(2.6,6.8,h);
      vColor.rgb*=skyFill*mix(vec3(.94),silver+soft,sunStrength)
        *mix(.86+.14*height,soilLight,shrubs);
    `:"";m.vertexShader=y+m.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec3 rootToEye=instanceMatrix[3].xyz-eye;
        float reach=length(rootToEye.xz);
        float h=${v?"instanceMatrix[1].y":"length(instanceMatrix[1].xyz)"};
        float zone=threshold*${Pa};
        lod=clamp((reach/zone-.57)/.43,0.,1.);
        // A tree's whole batch entry shares a root and height. Collapse
        // the unused representation before rasterising it. A zero-weight
        // card can cover most of the view as we pass under a large spruce.
        // Depth and reflection cameras still need their own silhouettes.
        if(${b}){
          gl_Position=vec4(0.,0.,2.,1.);
          return;
        }
        ${v?`
          int species=int(cell.y)*2+(int(cell.x)/4);
          float limit=(species==7||species>=14)?${Ss.toFixed(1)}:forestRange;
          // Keep the coverage independent from the near/detail transition.
          support.w=1.-smoothstep(limit*.79,limit,reach);
          ${i?`
            // Opaque crowns cannot fade out, and a dissolve shows its dots
            // against the sky. They rise out of the hillside instead.
            transformed.y*=support.w;
            if(support.w<.02){
              gl_Position=vec4(0.,0.,2.,1.);
              return;
            }
          `:""}
        `:""}
        ${M}
        ${z}
      `),m.fragmentShader=`varying float lod; uniform float clearDepth;
`+m.fragmentShader.replace("#include <alphatest_fragment>",`
        // Blend the fringe, retaining depth writes for the rest. A fixed
        // screen-door pattern shimmers as the car passes each tree line.
        ${v?"diffuseColor.rgb/=max(.19,diffuseColor.a);":""}
        float foliage=smoothstep(${v?".116,.697":".194,.71"},diffuseColor.a);
        float contribution=${v?"smoothstep(.0,.82,lod)*support.w":"1.-smoothstep(.18,1.,lod)"};
        ${v?`
          // Integrate the trunk width across the pixel. Keep the silhouetted
          // top of the stem joined to the crown even at grazing angles.
          float footprint=max(.001,fwidth(support.x));
          float diameter=clamp(support.z*.023,.062,.61);
          float base=1.-smoothstep(.20,.49,support.y);
          float width=diameter*mix(.53,1.1,base);
          float trunkCover=(1.-smoothstep(.21,1.02,abs(support.x)/footprint))
            *smoothstep(-.037,.005,support.y)*base
            *smoothstep(.085,.35,footprint)*smoothstep(3.,5.,support.z);
          trunkCover*=clamp((width+.14)/footprint,.518,.91);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.042,.033,.019),
            (1.-smoothstep(.12,.67,foliage))*smoothstep(.015,.14,trunkCover));
          foliage=max(foliage,trunkCover);
        `:""}
        ${i?`
          // Dense mixed stands overlap in every order. A blended edge that
          // writes depth would show the sky in place of the tree behind it.
          // Cut the leaves out, and dissolve the two representations through
          // complementary pixels. Temporal antialiasing smooths the pattern.
          float pattern=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
          float swap=smoothstep(.45,.95,lod);
          if(foliage<${v?".42":".5"}||${v?"pattern>=swap":"pattern<swap"})discard;
          foliage=1.;contribution=1.;
        `:""}
        diffuseColor.a=foliage*contribution;
        // Only the moving chase lens gets branch clearance. Keep the
        // tree in the world, in its shadow and in reflections.
        if(clearDepth>0.){
          float z=1./max(.0001,gl_FragCoord.w);
          diffuseColor.a*=smoothstep(clearDepth-.95,clearDepth+.54,z);
        }
        if(foliage<.066||diffuseColor.a<.012)discard;
      `),x&&(m.fragmentShader=`uniform float sunStrength;
`+m.fragmentShader.replace("#include <shadowmap_pars_fragment>",`
          #include <shadowmap_pars_fragment>
          #include <shadowmask_pars_fragment>
        `).replace("#include <opaque_fragment>",`
          float block=(1.-getShadowMask())*(1.-lod)*(.16+.48*sunStrength)${i?"*.6":""};
          outgoingLight=diffuseColor.rgb*(1.-block*vec3(1.09,1.,.87));
          #include <opaque_fragment>
        `)),v||lt(m,e,x?.93:1.04),(x||v)&&us(m,e)}h.onBeforeCompile=m=>d(m,!1,!1),r.onBeforeCompile=m=>d(m,!1,!0);const u=n.map(m=>{const v=r.clone();return v.map=m,v.onBeforeCompile=r.onBeforeCompile,v.customProgramCacheKey=()=>"canopy-sway"+i,v});l.onBeforeCompile=m=>d(m,!0,!1);const g=l.clone();return g.depthWrite=!0,g.onBeforeCompile=m=>d(m,!0,!1,!0),g.customProgramCacheKey=()=>"canopy-depth-colour-"+i+t.height,h.customProgramCacheKey=()=>"conifer-wood"+i,r.customProgramCacheKey=()=>"canopy-sway"+i,l.customProgramCacheKey=()=>"canopy-distance-"+i+t.height,f.customProgramCacheKey=()=>"canopy-shadow-"+t.height,c.customProgramCacheKey=()=>"canopy-depth-"+i+t.height,{crown:r,layers:u,trunk:h,far:l,outer:g,depth:f,silhouette:c}}function M0(e){const{forest:t,alpine:o,track:s,gorge:n,steppe:a}=e,i=ot(579+s.length),r=new Map,h=new Map,l=e.trees?.length>=14,c=s.width*.5,f=(m,v)=>Math.floor(m/3)*65536+Math.floor(v/3);function p(m,v,x){const w=f(m,v);for(let b=-1;b<=1;b++)for(let y=-1;y<=1;y++){const M=h.get(w+65536*b+y);if(M&&M.some(k=>(m-k.x)**2+(v-k.z)**2<x**2))return!1}return h.has(w)||h.set(w,[]),h.get(w).push({x:m,z:v}),!0}function d(m,v,x,w,b){const{x:y,z:M}=m;if(a&&e.bales?.some(R=>(R.x-y)**2+(R.z-M)**2<(x>4?9:2.27))||e.cascade?.clear(y,M,1.86)||e.hamlet?.clear(y,M,x>4?1.67:.7)||s.clearView?.(y,M)||e.creek?.clear(y,M)||e.plots?.clear(y,M,.81))return;for(const R of e.sightLines){const U=R.heading,B=y-R.x,I=M-R.z,q=B*Math.sin(U)-I*Math.cos(U);if(q>1.3||q<-11)continue;const G=B*Math.cos(U)+I*Math.sin(U);if(Math.abs(G)<R.width*.5+Math.min(1.7,w*.53))return}const k=(m.perch??e.ground(y,M))-(n?Math.min(.54,.048+.025*x):.014),z=it*i(),C=(i()-.47)*(Fs(v)?.087:.19);let _=w*(.79+.41*i());const S=(.73+.54*i())*(v===7?1.18:1),P=e.nearest(y,M);if(e.hamlet&&(Rf(y,M,P,x)||e.hamlet.rails?.clear(y,M,x>4?1.38:.48)))return;if(a){if(d1(P.s,P.lateral)||e.vines?.inside(y,M,x>4?2.45:.73))return;if(x>4){const{s:R,lateral:U}=P,B=R<730?-7.04:R>837&&R<1510||R>2490?7.04:0;if(B&&Math.abs(U-B)<5.4)return}}if(e.control&&e.control.extent(P)<(x>4?1.52:.26))return;if(n&&m.perch===void 0){if(P.s>317&&P.s<414&&P.d<10)return;if(P.s>1070&&P.s<2900){const R=P.s<1958==P.lateral>0;if(P.d<(R?9.32:6.25))return}}const D=v===7||v===14?1.06:x<6?1.58:2.17,A=m.surveyed&&x>4&&P.d<c+D+.4&&P.d>c+.75&&e.survey.green(y,M);if(P.d<c+D&&!s.layby&&!A)return;A&&(x=Math.max(x,8.2),Fs(v)||(v=4));const F=v===15?e.pine:e.trees?.[v];if(F&&!s.layby){if(e.plots&&x>2)for(const U of e.plots.sites){if(U.kind!=="cabin"||Math.abs(U.s-P.s)>43)continue;const B=y-U.x,I=M-U.z,q=U.y+8.81-k;if(q<F.foot*x||k+x<U.y)continue;const G=Math.abs(B*U.u+I*U.v)-6.21,E=Math.abs(B*U.v-I*U.u)-5.29,V=Math.hypot(Math.max(0,G),Math.max(0,E))-.22-Math.abs(C)*Math.min(q,x),W=Math.min(1,V/(Math.max(w,_)*F.aspect*.5));if(W<.38)return;w*=W,_*=W}const R=P.y-k+3.68;if(Math.min(F.foot,.178)*x<R){const U=P.d-c-.26-Math.abs(C)*at(R,0,x),B=Math.max(w,_)*F.aspect*.5,I=Math.min(1,U/B);if(I<.42&&!A)return;w*=A?Math.max(.95,I):I,_*=A?Math.max(.95,I):I,F.foot<.141&&(x*=Math.sqrt(I))}}const j=v0(y,M);r.has(j)||r.set(j,[]);const L=v===4||v===12,T=Q(Fs(v)?15390924:L?16775668:16375749,S*(L?1.7:1.04));v!==7&&v<14&&m.perch===void 0&&x>2.65&&P.d<100&&e.course?.post({x:y,y:k,z:M},at(.013*x,.062,.36),x*.81,"tree"),r.get(j).push({x:y,y:k,z:M,kind:v,h:x,width:w,depth:_,lean:C,a:z,pigment:b,trunk:T})}const u=o?140:t?99:186;function g(m){if(s.layby||m>=0&&m<=s.length)return s.sample(m);const v=s.sample(at(m,0,s.length)),x=m-v.s;return v.x+=Math.sin(v.heading)*x,v.z-=Math.cos(v.heading)*x,v}if(e.andes&&e.survey)kf(e,d,i,N);else if(!o)for(let m=-133;m<s.length+163;m+=1.83){const v=g(m);for(const x of[-1,1]){const w=t?16:n?13:a?2:7;for(let b=0;b<w;b++){const y=(b+i())/w,M=c+(t?2.16:4)+y*u,k=X(v,M*x,0,(i()-.5)*(7+y*21)),{x:z,z:C}=k,_=N(.016*z,.018*C),S=N(.064*z,.052*C),P=N(m*.009+x*4,5.23+y);if(t){const B=(.32+.36*S+.47*_)*(.68+.46*P);if(i()>B||P<.235&&M<26)continue}else{const B=e.survey?ki(e.survey,z,C):0;if(a&&(N(.009*z,.025*C)<.65||S<.63||e.ground(z,C)<e.waterLevel+1.4))continue;const I=at(2.66*_+.66*S-1.19)*(.56+.63*y);if(i()>Math.min(1,.84*I+.89*B+(n?.23:0)))continue}if(e.buildings.some(B=>(k.x-B.x)**2+(k.z-B.z)**2<(B.r+1.6)**2)||(M<34||M>52&&Math.abs(v.curvature)>.017)&&(m<0||m>s.length?Math.hypot(M,Math.max(0,-100-m,m-s.length-110)):e.nearest(z,C).d)<c+(t?2.21:n?2.56:4.71)||!p(z,C,t?2.41:n?3.58:4.12))continue;if(l&&!s.layby){const B=!t&&y<.23,I=N(z*.021+.36,C*.018),q=B&&e.hamlet?.near(z,C),G=a?0:n?.62+.48*_-.34*(1-y):t?.588+.41*S-.254*P-.105*(1-y):q?.11:B?.25+.33*S:.54+.34*_,E=i(),V=i(),W=E<G,H=W?V<.19?0:V<.33?1:V<.42?2:V<.52?3:V<.723?8:V<.914?9:V<.986?10:13:V<.116?4:V<(q?.41:.636)?6:V<(q?.87:.76)?11:12,O=at(.48*i()+.32*I+.18*S+.07*_),Y=(t?12.4:n?10.3:7.8)+(t?17:15.8)*O,J=W?H===3?3.2+O*10:H===9?Y*(.41+.56*i()):Y:H===11?3.3+6.6*O:(q?4.7:6.4)+(t?13:10.73)*O,st=J*(W?.79+.47*i():H===4?.94+.62*i():.77+.434*i()),Z=.61*N(z*.031,C*.037)+.39*i(),ft=(.668+.714*i())*(t?W?.88:1.37:W?.956:1.29),ct=W?H===13?9070397:Z>.62?6977098:Z>.43?6123855:5466461:n?Z>.78?12041561:Z>.59?9479746:Z>.395?7705665:5732408:a?Z>.7?12696945:Z>.53?10789974:9016392:t?Z>.72?13258258:Z>.535?14128935:Z>.41?11903794:7768643:Z>.78?11825191:Z>.59?12031808:Z>.395?9605952:6651975;d(k,H,J,st,Q(ct,ft));continue}const D=t?i()<.76+.47*S-.13*P:i()<at(S*1.35-.48),A=D?i()<.16?3:i()<(s.layby?.46:.29)?2:i()<.46?1:0:i()>.32?4:6,F=at(.39*i()+.46*_+.23*S),j=D?A===3?4+F*10:10.8+20*F:t?5+F*13:4+F*12.4,L=j*(D?.79+.47*i():t?.71+.53*i():.88+.77*i()),T=.59*N(z*.031,C*.037)+.41*i(),R=(.63+.59*i())*(t?1:D?.86:1.09),U=D?Q(S>.47?6519656:6912081,R):Q(T>.77?11825704:T>.57?12359222:T>.4?10263362:7899204,R);d(k,A,j,L,U)}}}if(!e.andes)for(let m=-48;m<s.length+70;m+=o?3.5:1.24){const v=g(m);for(const x of[-1,1]){const w=N(.065*m+x*42,.31);if(i()>(o?.52:t?1.25:n?1.49:a?.245:.84)*w)continue;const b=1+Math.floor(i()*(t?4:n?3:2));for(let y=0;y<b;y++){const M=c+1.41+i()**1.21*(t?9:o?6:8),k=X(v,M*x,0,(i()-.5)*5.7);if((m<10&&m>-10||m>s.length-8&&m<s.length+5)&&M<c+5.9||x>0&&m>33&&m<71&&M<c+4.4||e.buildings.some(j=>(k.x-j.x)**2+(k.z-j.z)**2<(j.r+.6)**2))continue;const z=!o&&i()<(t?.38:n?.31:a?0:.095)&&M>c+3,C=o?.22+.74*i():z?1.29+i()*5.28:.67+3.1*w*i(),_=C*(z?1.42:.93+.69*i()),S=N(k.x*.07,k.z*.07)*.74+.26*i(),P=n?S>.73?10333769:S>.58?8757301:S>.29?6982194:5339187:t&&!s.layby?S>.71?14177815:S>.584?14980916:S>.455?11118385:S>.32?9675338:6521907:S>.77?13668657:S>.61?12627266:S>.37?9871938:7702321,D=l&&N(k.x*1.05,k.z*1.73)>.57?14:7,A=o||!l?1.44:z?1.01:D===14?1.32:t?.798:.602,F=Q(z?7702880:o?8618838:P,(.78+.74*i())*A);d(k,z?C<2.8?5:3:D,C,_,F)}}}if(n){const m=(x,w,b,y)=>{const M=y?1.16+4.4*i()**1.4:6.4+12.3*i(),k=i()<(y?.19:b>.74?.87:.42),z=k?y?3:i()<.46?1:8:y?i()<.28?14:7:i()<.43?6:11;p(x,w,y?1.64:3.26)&&d({x,z:w},z,M,M*(k?.67+.44*i():.84+.73*i()),Q(k?5400648:y?i()<.5?7505977:9219387:8363592,.66+.74*i()))};let v=0;for(const x of e.creek.rows){if(v++%2)continue;const w=N(x.length*.044,.51);for(const b of[-1,1]){if(i()>.3+.77*w)continue;const y=b*(x.radius+.44+i()**1.84*8.46);m(x.x+y*x.dx,x.z+y*x.dz,w,Math.abs(y)<x.radius+2.25||i()<.38)}}for(let x=68;x<s.length-50;x+=1.17){const w=s.sample(x);for(const b of[-1,1]){if(x>1050&&x<2900&&b===(x<1958?1:-1))continue;const y=c+1.87+i()**1.23*19.76,M=X(w,y*b),k=e.ground(M.x,M.z),z=Math.hypot(e.ground(M.x+1,M.z)-k,e.ground(M.x,M.z+1)-k);z<2.1&&N(x*.045,y*.16)>.23&&m(M.x,M.z,z,y<7.2||i()<.51)}}}if(a&&l){const m=ot(289512);for(const v of e.buildings){const{s:x,lateral:w}=e.nearest(v.x,v.z),b=s.sample(x),y=Math.sign(w),M=Math.abs(w),k=4.26+m(),z=m()<.54?6:11;for(let C=0;C<5;C++)for(let _=-3;_<=3;_++){if(C<2&&Math.abs(_)<2||m()<.27)continue;const S=M+(C-.6)*k+(m()-.5)*1.25,P=X(b,S*y,0,_*k+m()*1.7),{x:D,z:A}=P;if(e.nearest(D,A).d<9.56||e.ground(D,A)<e.waterLevel+1.3||e.buildings.some(L=>(D-L.x)**2+(A-L.z)**2<(L.r+1.9)**2)||!p(D,A,3.38))continue;const F=3.81+m()*2.57+(C===4?2:0),j=m()<.14?12:z;d(P,j,F,F*(.92+.48*m()),Q(j===12?9019472:m()<.57?6847026:9545280,.83+m()*.52))}}}for(const m of e.ledges||[])p(m.x,m.z,2.4)&&d({x:m.x,z:m.z,perch:m.y},i()>.5?9:1,m.h,m.h*(.62+.23*i()),Q(5467717,.7+.81*i()));if(o&&l&&x0(e,d,p),t&&l&&!s.layby){const m=s.sample(s.length);for(let v=0;v<1480;v++){const x=s.length+112+i()*99,w=(i()-.5)*122,b=X(m,w,0,x-s.length);if(!p(b.x,b.z,2.4))continue;const y=16+14*N(.089*w,.047*x)+i()*11,M=i()<.39?8:i()<.28?10:i()<.7?1:0;d(b,M,y,y*(.46+.38*i()),Q(6453084,.46+.32*i()))}}if(s.layby){for(let m=0;m<305;m++){const v=4.26+Math.pow(i(),1.38)*27,x=.31+i()*39-2*v*.26;if(e.nearest(v,x).d<c+1.18||!p(v,x,1.35))continue;const w=12+15*i(),b=Math.floor(3*i());d({x:v,z:x},b,w,w*(.78+i()*.45),Q(6845520,.78+.53*i()))}for(let m=0;m<89;m++){const v=4.54+Math.pow(i(),1.32)*9.2,x=-2+15.2*i();if(e.nearest(v,x).d<c+.97||!p(v,x,.78))continue;const w=.55+2.86*i()**1.7,b=i()<.24,y=b?6714958:i()<.31?13010995:i()<.52?12233805:8491827;d({x:v,z:x},b?5:l?14:7,w,w*(1.12+.55*i()),Q(y,.81+1.39*i()))}}return r}function k0(e){let t=0;for(const o of e.values())t+=o.length;return Math.max(1,t)}function z0(e){e.alpine&&e.trees?.[9]&&(e.pine=g0(e.trees[9]));const t=M0(e),o=e.pine?[1,3,7,9,10,13]:[7],s=Array.from({length:Math.max(e.trees?.length||0,8)},(n,a)=>e.alpine&&!o.includes(a)?null:e.trees?.[a]??Kn(a));if(e.trees?.length===14&&s.push(Kn(7)),e.pine&&s.push(e.pine),e.andes)for(const n of[7,14])s[n]&&(s[n]=Jc(s[n]));return e.woodland={beds:t,models:s,cell:$e},e.woodland}const Aa=160;function S0(e){const t=new Map;for(const o of e.values())for(const s of o){const n=s.kind===7||s.kind>=14,a=Math.floor(s.x/Aa)+" "+Math.floor(s.z/Aa)+(n?" shrub":"");let i=t.get(a);i||t.set(a,i={shrub:n,trees:[]}),i.trees.push(s)}return[...t.values()]}function _0(e,t,o,s){const n=zs(e.trees?.length>=14),a=new Ct;return S0(t).map(({shrub:i,trees:r})=>{const h=new $t;h.setIndex(n.index);for(const[u,g]of Object.entries(n.attributes))h.setAttribute(u,g);const l=new Xe(new Float32Array(r.length*2),2);h.setAttribute("cell",l);const c=new Kt(h,s.far,r.length),f=new mo,p=new Do;let d=0;return r.forEach((u,g)=>{const m=u.width*o[u.kind].aspect,v=-Math.sin(u.lean)*u.h;a.set(m,0,v*Math.cos(u.a),u.x,0,u.h,0,u.y,0,0,-v*Math.sin(u.a),u.z,0,0,0,1),c.setMatrixAt(g,a),c.setColorAt(g,u.pigment),l.setXY(g,u.kind%2*4+Math.round(4*u.a/it)%4,Math.floor(u.kind/2)),d=Math.max(d,m+Math.abs(v)+.42*u.h),f.expandByPoint(p.set(u.x,u.y,u.z)).expandByPoint(p.set(u.x,u.y+u.h,u.z))}),c.boundingSphere=f.expandByScalar(d).getBoundingSphere(new Pn),c.matrixAutoUpdate=!1,c.layers.enable(pt),c.castShadow=!0,c.customDepthMaterial=s.depth,c.name="Stand of trees",e.group.add(c),{o:c,shrub:i}})}function C0(e){const{beds:t,models:o}=z0(e);e.canopy=Zc(e,t);const s=e.texture("/ground/fir_tree_01_bark_diff.webp"),n=[];e.trees&&n.push(e.texture("/ground/canopy.webp")),e.trees?.length>6&&n.push(e.texture("/ground/stand.webp"));for(const A of n)A.anisotropy=1;const a=Qc(),i=e.alpine?160:ce?128:256,r=new Fe(8*i,(o.length>8?16:8)*i,{minFilter:Se,magFilter:Et,generateMipmaps:!0,colorSpace:Qt,depthBuffer:!0}),h={overlapCount:{value:0},clearDepth:{value:0},eye:{value:new Do},threshold:{value:40},windTime:{value:0},forestRange:{value:1270},skyFill:{value:new ht(1,1,1).multiplyScalar(e.climate.leaf)},canopySun:{value:new Do(...Eo(e.track)).normalize()},sunStrength:{value:Math.min(1,e.climate.sun*.24)}},l=w0(e,r,a,s,n,h),c=e.survey&&!e.alpine;if(c&&!e.steppe){const A=l.far.clone();A.depthWrite=!0,A.onBeforeCompile=l.far.onBeforeCompile,A.customProgramCacheKey=l.far.customProgramCacheKey,m0(e,o,A)}e.prepareWoodland=A=>y0(A,o,r,s,a,n),e.disposeWoodland=()=>{r.dispose(),l.depth.dispose(),e.canopy?.map.dispose()};const f=[];function p(A,F,j){const L=new Kt(A,F,j);return L.count=0,L.frustumCulled=!1,L.matrixAutoUpdate=!1,L.instanceMatrix.setUsage(Zt),L.instanceColor=new Xe(new Float32Array(3*j),3),L.instanceColor.setUsage(Zt),L.boundingSphere=new Pn(new Do,1),f.push(L),e.group.add(L),L}const d=o.map((A,F)=>{if(!A)return;const j=e.andes?480:F===7||F===14?283:228,L=p(A.wood,l.trunk,j);L.receiveShadow=!0;const T=p(A.crown,A.layered?l.layers[A.atlas]:l.crown,j);T.receiveShadow=!0,L.renderOrder=-7;const R=F===14||F===7||F===5||F===15;return T.renderOrder=R?-5.8:F===3||F===11?-5.9:-6,e.mirrorDetail?.register(L,null),e.mirrorDetail?.register(T,null),e.track.layby&&(L.layers.enable(pt),T.layers.enable(pt)),{trunk:L,crown:T}}),u=e.andes?_0(e,t,o,l):null,g=u?1:k0(t),m=zs(e.trees?.length>=14),v=new Xe(new Float32Array(g*2),2);v.setUsage(Zt),m.setAttribute("cell",v);const x=p(m,l.outer,g);x.layers.enable(pt);let w;e.captureTrees=A=>{A&&(w=h.threshold.value),h.threshold.value=A&&!e.track.layby?.01:w};const b=zs(e.trees?.length>=14);b.setAttribute("cell",v);const y=new Kt(b,l.silhouette,1);y.instanceMatrix=x.instanceMatrix,y.boundingSphere=x.boundingSphere,y.count=0,y.matrixAutoUpdate=!1,y.frustumCulled=!1,y.castShadow=!0,y.customDepthMaterial=l.depth,y.renderOrder=-5,y.name="Crown depth and sunlight",e.group.add(y),e.mirrorDetail?.register(y,null);const M=new Kt(m,l.far,1);M.instanceMatrix=x.instanceMatrix,M.instanceColor=x.instanceColor,M.boundingSphere=x.boundingSphere,M.count=0,M.matrixAutoUpdate=!1,M.frustumCulled=!1,M.layers.enable(pt),M.renderOrder=-8,M.name="Crown transitions",e.group.add(M),x.renderOrder=-8.5;const k=new _e,z=new Do,C=16,_=new Array(1280*C);let S;function P(A,F){A.setMatrixAt(A.count,k.matrix),A.setColorAt(A.count++,F)}function D(A,F,j){const L=A.position;z.copy(L),h.threshold.value=j,h.forestRange.value=F,F=u?j+so:F+so;for(const E of f)E.count=0,E.boundingSphere.center.copy(L);const T=Math.floor((L.x-F)/$e),R=Math.floor((L.x+F)/$e),U=Math.floor((L.z-F)/$e),B=Math.floor((L.z+F)/$e);_.fill(null,0,Math.floor(F*C)+1);for(let E=T;E<=R;E++)for(let V=U;V<=B;V++){const W=t.get(E*65536+V);if(W)for(const H of W){const O=(H.x-L.x)**2+(H.z-L.z)**2;if(O>F*F||(H.kind===7||H.kind>=14)&&O>(Ss+so)**2)continue;const Y=Math.floor(Math.sqrt(O)*C);H.next=_[Y],_[Y]=H}}function I(E){for(let V=_[E];V;V=V.next){const W=j*b0(V.h)+so;if(E<=W*C){const{trunk:st,crown:Z}=d[V.kind];st.count<st.instanceMatrix.count&&(k.position.set(V.x,V.y,V.z),k.rotation.set(0,V.a,V.lean,"YXZ"),k.scale.set(V.width,V.h,V.depth),k.updateMatrix(),P(st,V.trunk),P(Z,V.pigment))}if(u)continue;const H=o[V.kind],O=V.width*H.aspect,Y=-Math.sin(V.lean)*V.h;k.matrix.set(O,0,Y*Math.cos(V.a),V.x,0,V.h,0,V.y,0,0,-Y*Math.sin(V.a),V.z,0,0,0,1);const J=Math.round(4*V.a/it)%4;v.setXY(x.count,V.kind%2*4+J,Math.floor(V.kind/2)),P(x,V.pigment)}}const q=Math.ceil((j+so)*C);for(let E=q;E>=0;E--)I(E);M.count=h.overlapCount.value=x.count,M.visible=M.count>0;for(let E=Math.floor(F*C);E>q;E--)I(E);function G(E,V){E.clearUpdateRanges(),E.addUpdateRange(0,V*E.itemSize),E.needsUpdate=!0}u||G(v,x.count),y.count=x.count,y.visible=x.count>0;for(const E of f)E.visible=E.count>0,E.visible&&(G(E.instanceMatrix,E.count),G(E.instanceColor,E.count))}e.updateWoodland=(A,F,j,L,T=0)=>{h.clearDepth.value=T,h.windTime.value=L===void 0?h.windTime.value+A*1.46:L*1.46,h.skyFill.value.setScalar(e.climate.leaf),h.sunStrength.value=Math.min(1,e.climate.sun*.24);const{plants:R}=An(j),U=R==="low"||R==="minimum",B=R==="high"||R==="ultra";h.eye.value.copy(F.position);const I=(e.forest?e.track.layby?212:344:e.alpine?442:e.gorge?865:c?1270:415)*({minimum:.6,low:.76,ultra:e.andes?1.35:1}[R]||1);if(u)for(const{o:q,shrub:G}of u){const E=(G?Ss:I)+q.boundingSphere.radius,V=F.position.distanceToSquared(q.boundingSphere.center);q.visible=V<E*E,q.renderOrder=-8.9+.8*Math.min(1,Math.sqrt(V)/2400)}S===R&&z.distanceToSquared(F.position)<so**2||(S=R,D(F,I,e.andes?{minimum:15,low:27,medium:40,high:52,ultra:72}[R]:U?21:e.track.layby?60:B?44:32))}}function P0(e,t){const o=new xt({map:t,alphaTest:.39,alphaToCoverage:!0,side:nt,vertexColors:!0});return o.customProgramCacheKey=()=>"leaf"+!!e.andes,o.onBeforeCompile=s=>{Rt(s,e,.85),lt(s,e,.86),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal=normalize(mix((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal,.23));
    `),us(s,e,".55","1.5")},o}function Js(e,t){const o=new Ae(2,2,2,e,e,e),s=o.attributes.position,n=new Map,a=[],i=[],r=[],h=[];for(let c=0;c<s.count;c++){const f=s.getX(c),p=s.getY(c),d=s.getZ(c),u=Math.round(f*e)+32*Math.round(p*e)+1024*Math.round(d*e);if(!n.has(u)){n.set(u,i.length/3);const g=d+.24*f-.32*p,m=p-.29*d+.17*f,v=N(t+f*1.7+d*.74,1.53*m),x=N(g*6.2+t,m*7.9+f),w=Math.abs(N(3.9*g+t,1.2*m+f)-.48),b=Math.abs(N(f+g,4.2*m+t)-.52),y=Math.max(at(1-w*8),at(1-b*11)),M=(.82+.31*v+.105*x-.15*y-.094*p)/Math.pow(f**4+p**4+d**4,.25),k=f*M+.16*p,z=p*M+.14*d-.08*f,C=d*M+.09*p;i.push(k,z,C),h.push(C,z);const _=(.52+.5*at(p+.4)+.19*x)*(1-.42*y)*(.77+.35*v);r.push(_,_,_)}a.push(n.get(u))}const l=dt(i,Array.from(o.index.array,c=>a[c]),r,h);return o.dispose(),l}function A0(e){const t=e.rand,o=new xt({map:e.texture("/ground/rock_face_diff.webp"),normalMap:e.texture("/ground/rock_face_nor_gl.webp",!0),normalScale:new mt(.91,.91),vertexColors:!0});o.onBeforeCompile=l=>{lt(l,e,.8),l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`
      vec3 surface=(cameraPosition-vViewPosition*mat3(viewMatrix))*.26;
      vec3 axis=inverseTransformDirection(vNormal,viewMatrix);
      vec3 blend=axis*axis;
      blend*=blend;
      blend/=dot(blend,vec3(1.));
      vec3 stone=texture2D(map,surface.zy).rgb*blend.x
        +texture2D(map,surface.xz).rgb*blend.y+texture2D(map,surface.xy).rgb*blend.z;
      float shade=dot(stone,vec3(.30,.57,.13));
      diffuseColor.rgb*=mix(vec3(shade),stone,.14)*vec3(1.62,1.90,2.1);
    `).replace("#include <normal_fragment_maps>",`
      vec2 nx=texture2D(normalMap,surface.zy).xy*2.-1.;
      vec2 ny=texture2D(normalMap,surface.xz).xy*2.-1.;
      vec2 nz=texture2D(normalMap,surface.xy).xy*2.-1.;
      vec3 relief=vec3(0.,nx.yx)*blend.x+vec3(ny.x,0.,ny.y)*blend.y+vec3(nz,0.)*blend.z;
      normal=normalize(normal+mat3(viewMatrix)*(relief-axis*dot(relief,axis))*normalScale.x);
    `)};const s=new ae(e,Js(4,27),o,660,135,!0),n=new ae(e,Js(8,43),o,375,84,!0),a=new ae(e,Js(2,12),o,113,76,!1),{track:i,alpine:r}=e,h=i.width/2;for(let l=-48;l<i.length+72;l+=.9+t()*2.9){const c=i.sample(l);if(t()<(r?.79:.24)){const y=t()<.8?1:-1,M=X(c,(h+1.6+t()*3.2)*y),k=.09+.51*t()**3;a.add(M.x,e.ground(M.x,M.z),M.z,.12,t()*it,.2,k,k*(.5+t()*.58),k*1.3,Q(15066328,.68+.64*t()))}if(!r||t()>.68)continue;const f=h+5+t()**1.7*54,p=X(c,(t()<.89?1:-1)*f),d=e.nearest(p.x,p.z),u=Math.min(d.d-h-2,(1+t()*7)*(.3+1.13*N(l*.019,1)));if(u<.34)continue;const g=e.ground(p.x,p.z),m=t()<.57,v=Q(m?15131093:16776946,.73+.56*t()),x=d.d-h<15&&u>1.15?n:s,w=Math.floor(N(l*.24,3)*4)*Math.PI*.5,b=Math.min(u,(d.d-h-1.42)*.59);x.add(p.x,g-.22*b,p.z,.19*t(),w-.36-c.heading+t()*.47,-.22+t()*.47,b*.86,b*(m?1.49:.68),b*1.07,v)}a.finish(),s.finish(),n.finish()}function D0(e){const{track:t,forest:o,alpine:s}=e,n=ot(1696),a=[],i=[],r=[];for(let f=0;f<16;f++){const p=f*2.39+n()*.3,d=Math.sin(p),u=Math.cos(p),g=.08+n()*.21,m=d*g,v=u*g,x=.22+n()*.52,w=(.66+n()*.51)*(1.12-.5*x),b=a.length/3,y=n()*it,M=.009+n()*.017,k=M*Math.sin(y),z=M*Math.cos(y);a.push(m-k,0,v-z,m+k,0,v+z),a.push(m+x*d*.21-k*.75,w*.62,v+x*u*.21-z*.75,m+x*d*.21+k*.75,w*.62,v+x*u*.21+z*.75),a.push(m+x*d,w,v+x*u),i.push(b,b+1,b+2,b+2,b+1,b+3,b+2,b+3,b+4);const C=n()<.36;for(const _ of[.26,.25,.81,.94,1.35])r.push(_*(C?1.26:.79),_,_*(C?1.15:.8))}for(let f=0;f<3;f++){const p=it*n(),d=Math.sin(p),u=Math.cos(p),g=.98+n()*.43,m=a.length/3;for(const[v,x,w,b,y]of[[0,.09,.009,0,.24],[1,.18,.007,.81,1.02],[2,.23,.033,.89,1.85],[3,.31,.002,1,2.1]]){for(const M of[-1,1])a.push(d*x+M*u*w,g*b,u*x-M*d*w),r.push(y*1.38,y,y*.96);if(v){const M=m+2*v;i.push(M-2,M-1,M,M,M-1,M+1)}}}const h=dt(a,i,r),l=new xt({vertexColors:!0,side:nt}),c=Io(e,h,l,33,21);for(let f=-14;f<t.length+12;f+=o?.49:.34){const p=t.sample(f);for(const d of[-1,1]){const u=N(f*.13,d);if(n()>.43+u)continue;const g=n();if(t.gallery&&f>t.gallery[0]-1&&f<t.gallery[1]+1)continue;const m=X(p,(t.width/2+.77+g*1.81)*d,0,n()*.58),v=e.ground(m.x,m.z),x=(.18+n()*.34)*(.58+u)*(.75+g*.55),w=N(f*.24,d*3)+.21*n()>.61,b=Q(e.gorge||e.andes?w?10201154:7836996:w?s?13018465:14006377:o?8687684:10791256,.73+n()*.64);c.add(m.x,v-x*.18,m.z,0,n()*it,0,x,x,x,b,.31)}}c.finish(null)}function j0(e){e.stones?th(e):A0(e),tl(e),e.hamlet&&el(e),e.steppe&&ol(e),D0(e),T0(e),C0(e),sl(e)}function Da(e,t,o,s=.28){const n=P0(e,e.texture(t));return n.alphaMap=e.texture(o,!0),n.alphaTest=s,n.alphaMap.anisotropy=2,n.map.anisotropy=2,n}function ja(e){const t=[],o=[],s=[],n=[],a=ot(4321),i={fir:[[308,798,668,407],[644,386,978,27],[177,320,440,40]],rowan:[[168,487,1012,17],[1008,1016,268,595]],fern:[[76,979,259,92],[292,808,485,16],[711,922,868,98]],herb:[[505,872,652,316],[681,849,822,417],[834,844,976,372]]};function r(h,l,c,f,p,d,u,g,m,v){const x=i[e],[w,b,y,M]=x[Math.floor(a()*x.length)],k=Math.cos(f),z=Math.sin(f),C=Math.cos(m),_=Math.sin(m),S=e==="fern"||e==="herb"?2:1,P=t.length/3;for(let D=0;D<=S;D++){const A=D/S,F=(.56+A*.49)*v,j=l+d*A+g*4*A*(1-A);for(const L of[-1,1]){const T=L*u*.5;t.push(h+p*A*k+T*z*C,j+T*_,c+p*A*z-T*k*C),e==="rowan"?o.push((w+(y-w)*A)/1024,1-(L<0?b:M)/1024):o.push((L<0?w:y)/1024,1-(b+(M-b)*A)/1024),n.push(F,F,F)}if(D){const L=P+(D-1)*2;s.push(L,L+1,L+2,L+2,L+1,L+3)}}}if(e==="fir")for(let h=0;h<78;h++){const l=(h+a())/78,c=.161+.803*l,f=h*2.399+a()*.62,p=(.148-.118*l)*(.76+a()*.46),d=p*(.35*l-.24-.24*a()),u=(.79+a()*.46)*(1+l*.24);r(0,c,0,f,p,d,p*.68,-p*.087,(a()-.5)*1.44,u);for(let g of[-1,1]){const m=p*.37;r(Math.cos(f)*m,c+d*.47,Math.sin(f)*m,f+g*.41,p*.56,d*.56,p*.46,0,g*(.4+a()*.85),u)}}else if(e==="rowan")for(let h=0;h<41;h++){const l=h*2.4+a()*.35,c=h/41,f=.42*Math.sqrt(1-(2*c-1)**2)*(.73+.34*a()),p=.29+c*.6;r(0,p,0,l,f,.06,.22,.025,.75-a()*1.5,.85);for(let d of[-1,1]){const u=f*.62;r(u*Math.cos(l),p+.06,u*Math.sin(l),l+d*(.45+a()*.54),.16+a()*.12,a()*.12-.05,.14,0,d*a()*1.4,.75+.63*a())}}else{const h=e==="fern";for(let l=0;l<(h?13:14);l++){const c=a(),f=2.4*l+a()*.5,p=(.22+c*(h?.62:.49))*(.58+a()*.5),d=(.92-(h?.77:.52)*c)*(.59+a()*.49),u=(h?.27:.191)*(.81+.42*a());r(0,.01,0,f,p,d,u,.058+c*(h?.26:.1),a()*1.8-.9,.76+a()*.63)}}return dt(t,s,n,o)}function F0(e){const o=new Uint8Array(4096);for(let i=0;i<32;i++)for(let r=0;r<32;r++){const h=((r+.5)/32*2-1)**2+((i+.5)/32*2-1)**2;o.set([255,255,255,Math.round(255*at(1-h)**2.1)],(i*32+r)*4)}const s=new me(o,32,32);s.magFilter=s.minFilter=Et,s.needsUpdate=!0;const n=new ne({map:s,color:1445640,transparent:!0,opacity:.36,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),a=new Lt(1,1).rotateX(-Math.PI/2);return Io(e,a,n,64,48,{receive:!1})}function T0(e){const{track:t,forest:o,alpine:s}=e,n=ot(t.length*22),a=Da(e,"/ground/shrub_02_diff.webp","/ground/shrub_02_alpha.webp"),i=Io(e,ja("herb"),a,64,39),r=Da(e,"/ground/fern_02_diff.webp","/ground/fern_02_alpha.webp",.22),h=Io(e,ja("fern"),r,64,39),l=F0(e),c=t.width*.5;for(let f=-22;f<t.length+23;f+=e.steppe?1.32:e.gorge?.593:o?1.01:.95){const p=t.sample(f);for(const d of[-1,1]){const u=N(f*.1,d*3);if(u<.15||n()>.25+u)continue;const g=n()<(e.steppe?.045:e.gorge?.81:o?.73:s?.024:.41),m=c+1.57+n()**1.67*(o?5.36:s?3.9:4.7);if(t.gallery&&f>t.gallery[0]-2&&f<t.gallery[1]+2&&m<6.82)continue;const v=at(N(f*.061,d*3.4)*1.06+n()*.39-.27),x=!e.gorge&&!e.andes&&v>.67,w=e.gorge||e.andes?new ht().setRGB(.76+v*.56,1.56-.41*v,.72-.27*v):x?new ht().setRGB(2.48,1.06-.65*v,.26):new ht().setRGB(.94+v*1.42,1.42-v*.46,.8-v*.62),b=(.48+u*.64+n()*.31)*(e.steppe?.57:s?.52:o?1.07:.96),y=2+Math.floor(u*5);for(let M=0;M<y;M++){const k=X(p,d*(m+n()*1.12-.56),0,n()*2.94-1.47),z=e.ground(k.x,k.z),C=(.54+n()*.72)*b*(g?1.18:1),_=C*(.82+n()*.45),S=n()*it,P=n()*.27-.13,D=n()*.25-.12,A=.71+n()*.77,F=Math.hypot(e.ground(k.x+.52,k.z)-z,e.ground(k.x,k.z+.52)-z);if(!(F>.46)&&!e.survey?.lawn?.(k.x,k.z)&&!(e.andes&&!e.track.hills&&A<1.36)&&((g?h:i).add(k.x,z-(.075+.31*F)*C,k.z,P,S,D,_,C,_,w.clone().multiplyScalar(A)),C>.41)){const j=_*(g?1.31:1.04);l.add(k.x,z+.019,k.z,0,S,0,j,1,j,null,.5)}}}}i.finish(null),h.finish(null),l.finish(null)}function L0(e){const t=(n,a,i=0)=>new K((n-125)*.75-16+.8*i,a,-n+.6*i),o=[-295,-130,-48,92,171,291,394,489,575].map((n,a)=>{const i=t(n,0);return[n,e(i.x,i.z)+[19,31,42,37,29,33,45,36,19][a]]});function s(n){let a=1;for(;a<o.length-1&&o[a][0]<n;)a++;const[i,r]=o[a-1],[h,l]=o[a],c=(n-i)/(h-i);return et(r,l,c)-(h-i)*c*(1-c)*.098}for(let n=1;n<o.length;n++){const a=o[n-1][0],i=o[n][0];let r=0;for(let h=a;h<=i;h+=2){const l=s(h);for(const c of[-1,1])for(const f of[-1.6,1.6]){const p=t(h+f,l,c*4.9);r=Math.max(r,e(p.x,p.z)+16-l)}}o[n-1][1]+=r,o[n][1]+=r}return{at:t,height:s,nodes:o}}function R0(e){const{at:t,height:o,nodes:s}=L0(e.ground),n=e.details,a=5725788,i=4602930,r=3224880,h=-Math.atan(.75),l=(u,g)=>e.cables.run(u,g);for(const[u,g]of s){const m=t(u,0),v=e.ground(m.x,m.z)-5.8,x=Math.ceil((g-v)/4.3),w=b=>{const y=b/x,M=et(2.42,.84,y);return[[-1,-1],[-1,1],[1,1],[1,-1]].map(([k,z])=>t(u+k*M*.8,et(v,g-.8,y),z*M))};for(let b=0;b<x;b++){const y=w(b),M=w(b+1);for(let k=0;k<4;k++){const z=(k+1)%4;if(n.beam(y[k],M[k],.166,.166,a),n.beam(M[k],M[z],.088,.088,a),n.beam(y[b%2?k:z],M[b%2?z:k],.092,.092,a),n.beam(y[b%2?z:k],M[b%2?k:z],.062,.062,a),b%3===0&&n.box(M[k],.26,.33,.23,h,i),!b){const C=y[k].clone();C.y=e.ground(C.x,C.z)-.61,n.box(C,.92,2.4,.91,h,8683640)}}}for(const b of[-1,1]){const y=t(u+.77,v,b*.245),M=t(u+.77,g+.42,b*.245);n.beam(y,M,.061,.061,r);for(const k of[-1,1]){const z=t(u+.54*k,g-.29,4.52*b),C=t(u+.54*k,g-.29,-4.52*b);n.beam(z,C,.156,.23,a),n.beam(t(u+.58*k,g-3.57,.77*b),t(u+.58*k,g-.29,4.07*b),.178,.18,a);for(let _=0;_<4;_++){const S=t(u+.62*k,g-.31,b*(.66+_*1.17));n.beam(S,S.clone().add(new K(0,1.06,0)),.047,.048,i)}l([t(u+.62*k,g+.72,b*.65),t(u+.62*k,g+.72,b*4.15)],.057)}n.beam(t(u-1.6,g-.135,b*3.5),t(u+1.6,g-.135,b*3.5),.44,.244,r);for(const k of[-1,1])n.box(t(u+k,g-.12,3.5*b),.53,.39,.39,h,7564635)}for(let b=v;b<g+.46;b+=.46)n.beam(t(u+.77,b,-.248),t(u+.77,b,.248),.029,.035,i);n.box(t(u,g-.45),1.69,.122,8.56,h+Math.PI*.5,a)}for(const u of[-1,1])for(let g=1;g<s.length;g++){const m=s[g-1][0],v=s[g][0];for(const[x,w]of[[0,.057],[.216,.024]]){const b=[];for(let y=0;y<=24;y++){const M=et(m,v,y/24);b.push(t(M,o(M)-x,u*3.5))}l(b,w)}}const c=(u,g)=>{const m=new Ot,v=new Ot,x=new Ot;m.add(v,x),m.rotation.y=h;const w=T=>new Ps({lampUniforms:e.lampUniforms,put(R){R.layers.enable(pt),T.add(R)}}),b=w(v),y=w(x);b.box([0,.146,0],.28,.19,2.87,0,r);for(const T of[-1.24,-.93,-.62,.62,.93,1.24]){b.box([0,.071,T],.325,.18,.22,0,a);for(const R of[-1,1])b.box([R*.17,.083,T],.046,.102,.107,0,i)}b.box([-.16*g,-.032,0],.22,.58,.67,0,r),b.finish();const M=13904151,k=15873569,z=2105889,C=15129791,_=(T,R,U,B,I,q,G)=>y.box([T,R,U],B,I,q,0,G),S=(T,R,U,B=r)=>y.beam(T,R,U,U,B);for(const T of[-1,1])S([-.27*g,-.12,T*.21],[0,-2.98,T*.74],.119),S([0,-1.69,T*.47],[.83*T,-3.02,T*1.17],.068);S([-.27*g,-.15,.22],[-.27*g,-.15,-.22],.149),S([-.17*g,-1.11,.41],[-.17*g,-1.11,-.41],.095),_(.03,-2.98,0,1.26,.194,1.91,a);const P=(T,R,U,B)=>[[R-B,T,U],[-R+B,T,U],[-R,T,U-B],[-R,T,-U+B],[-R+B,T,-U],[R-B,T,-U],[R,T,-U+B],[R,T,U-B]],D=[[-3.02,1.06,1.47,.24,C],[-3.14,1.29,1.71,.32,M],[-3.33,1.28,1.71,.31,z],[-3.38,1.279,1.72,.31,2307384],[-4.47,1.334,1.789,.328,k],[-4.59,1.335,1.789,.328,C],[-4.69,1.337,1.786,.329,M],[-5.34,1.275,1.722,.312,9312526],[-5.54,1.015,1.51,.27,a],[-5.61,1,1.49,.27,r]],A=D.map(T=>P(...T));for(let T=0;T<D.length-1;T++){const R=A[T],U=A[T+1],B=T===3;for(let I=0;I<8;I++){const q=(I+1)%8;if(y.face(R[I],R[q],U[q],U[I],B?I%2?3953493:1780532:D[T][4]),B&&(S(R[I],U[I],.067,M),!(I%2))){const G=(E,V)=>E[I].map((W,H)=>et(W,E[q][H],V));for(const E of[.33,.67])S(G(R,E),G(U,E),.036,a)}}}_(0,-5.585,0,1.95,.069,2.98,z);for(const T of[-.77,0,.77])_(T,-5.64,0,.105,.093,2.83,r);for(const T of[-1.09,-.25,.25,1.09])_(0,-5.65,T,2.03,.12,.103,z);for(const T of[-1,1]){_(1.33*T,-4.67,0,.043,.039,2.774,a),_(0,-4.66,1.78*T,1.97,.048,.045,a);for(const R of[-.51,0,.51])S([1.278*T,-3.26,R],[1.317*T,-5.33,R],.044,z);S([1.339*T,-4.64,.108],[1.317*T,-4.99,.108],.046,C)}y.finish();const F=Ie(128,128,T=>{T.fillStyle="#cc271f",T.fillRect(0,0,128,128),T.fillStyle="#fff4d7",T.font="bold 112px sans-serif",T.textAlign="center",T.fillText(u,64,106)},!1),j=new tt(new Lt(.53,.53),new xt({map:F}));j.position.set(0,-5,1.764),j.rotation.x=-.096,j.layers.enable(pt),x.add(j);const L=j.clone();return L.position.z*=-1,L.rotation.set(-.096,Math.PI,0,"YXZ"),x.add(L),m.name="Bâlea • "+u,e.group.add(m),(T,R)=>{m.position.copy(t(T,o(T),g*3.5)),v.rotation.x=Math.atan2(o(T+1.3)-o(T-1.3),3.25),x.rotation.z=.017*Math.sin(R*1.16+u)+.007*Math.sin(T*.26),x.rotation.x=.01*Math.cos(R*.88+T*.14)}},f=c(1,1),p=c(2,-1);let d=0;e.move=(u,g)=>{d=g??d+u;const m=404*Math.sin(.0092*d-.066);f(140+m,d),p(140-m,d)},e.move(0)}const B0=`
  uniform vec2 pixels;
  attribute vec3 along;
  attribute float across, gauge;
  varying vec2 edge;
  varying float distanceM;
  void main(){
    vec4 pos=modelViewMatrix*vec4(position,1.);
    vec4 clip=projectionMatrix*pos;
    vec4 aim=projectionMatrix*vec4(mat3(modelViewMatrix)*along,0.);
    vec2 dir=(aim.xy*clip.w-clip.xy*aim.w)*pixels;
    vec2 side=vec2(-dir.y,dir.x)/max(.001,length(dir));
    float extent=.25*gauge*projectionMatrix[1].y*pixels.y/max(.5,clip.w);
    float offset=(extent+.878)*across;
    gl_Position=clip;
    gl_Position.xy+=side*offset*2.*clip.w/pixels;
    edge=vec2(offset,extent)*clip.w;
    distanceM=length(pos.xyz);
  }`,U0=`
  uniform vec3 cableShade;
  uniform float fogRate;
  varying vec2 edge;
  varying float distanceM;
  void main(){
    vec2 profile=edge*gl_FragCoord.w;
    float t=abs(profile.x),w=profile.y;
    float mass=min(t+.58,w)-max(t-.58,-w);
    float alpha=clamp(mass*.862,0.,1.);
    float d=distanceM*fogRate;
    alpha*=exp(-d*d);
    if(alpha<.016)discard;
    vec3 surface=cableShade*(.76+.49*alpha+.21*profile.x/max(.19,w));
    gl_FragColor=vec4(surface,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function I0(e){const t=[],o=[],s=[],n=[],a=[];function i(h,l){for(let c=0;c<h.length;c++){const f=t.length/3,p=h[c],d=h[Math.max(0,c-1)],g=h[Math.min(h.length-1,c+1)].clone().sub(d).normalize();for(const m of[-1,1])p.toArray(t,t.length),g.toArray(o,o.length),s.push(m),n.push(l);c&&a.push(f-2,f-1,f,f,f-1,f+1)}}function r(){if(!a.length)return;const h=new $t,l=(u,g,m)=>h.setAttribute(u,new yt(g,m));l("position",t,3),l("along",o,3),l("across",s,1),l("gauge",n,1),h.setIndex(a),h.computeBoundingSphere();const c=new mt,f=new Gt,p=new At({vertexShader:B0,fragmentShader:U0,uniforms:{pixels:{value:c},cableShade:{value:new ht(2633262)},fogRate:{value:e.climate.density}},transparent:!0,depthWrite:!1,side:nt});p.forceSinglePass=!0;const d=new tt(h,p);d.name="Suspended cables",d.layers.enable(pt),d.onBeforeRender=u=>{u.getCurrentViewport(f),c.set(Math.max(1,f.z),Math.max(1,f.w))},e.put(d,660)}return{run:i,finish:r}}function q0(e){const t=[],o=e.index.array,s=e.attributes.position,n=new K;for(let a=0;a<o.length;a+=288){const i=Math.min(a+288,o.length),r=new mo;for(let h=a;h<i;h++)r.expandByPoint(n.fromBufferAttribute(s,o[h]));t.push({i:a,end:i,bounds:r})}return t}function V0({beds:e,models:t,cell:o},s){const n=new _e,a=new WeakMap,i=new hi,r=new K,h=t.map(c=>{if(!c)return null;const f=new mo;for(const d of[c.wood,c.crown])d.boundingBox||d.computeBoundingBox(),f.union(d.boundingBox);const p=Math.max(-f.min.x,f.max.x,-f.min.z,f.max.z);return{box:f,reach:p,wood:c.wood,crown:c.crown}});let l=0;for(const c of e.values())for(const f of c){const p=h[f.kind];p&&(l=Math.max(l,p.reach*Math.max(f.width,f.depth)+f.h*Math.abs(f.lean)*1.1))}return(c,f,p)=>{const d=Math.floor((c.min.x-l)/o),u=Math.floor((c.max.x+l)/o),g=Math.floor((c.min.z-l)/o),m=Math.floor((c.max.z+l)/o),{x:v,z:x}=f.origin,{x:w,z:b}=f.direction,y=p.distanceTo(f.origin),M=1/Math.max(1e-8,w*w+b*b);for(let k=d;k<=u;k++)for(let z=g;z<=m;z++){const C=e.get(k*65536+z);if(C)for(const _ of C){const S=h[_.kind];if(!S)continue;const P=S.reach*Math.max(_.width,_.depth)+_.h*Math.abs(_.lean)*1.1,D=_.x-v,A=_.z-x,F=Math.min(y,Math.max(0,(D*w+A*b)*M));if((D-w*F)**2+(A-b*F)**2>P*P)continue;let j=a.get(_);if(j||(n.position.set(_.x,_.y,_.z),n.rotation.set(0,_.a,_.lean,"YXZ"),n.scale.set(_.width,_.h,_.depth),n.updateMatrix(),j={box:S.box.clone().applyMatrix4(n.matrix),inverse:n.matrix.clone().invert()},a.set(_,j)),!c.intersectsBox(j.box)||!f.intersectsBox(j.box))continue;i.copy(f).applyMatrix4(j.inverse),r.copy(p).applyMatrix4(j.inverse);const L=r.distanceToSquared(i.origin)*(1-.05/y)**2;if(s(S.wood,i,L)||s(S.crown,i,L,F<4?1:2))return!0}}return!1}}function E0(e){const t=new WeakMap,o=new hi,s=new K,n=new K,a=new K,i=new K,r=new mo,h=e.group.children.filter(p=>p.isMesh&&!p.isInstancedMesh&&p.geometry.index&&(p.userData.obstacle||p.castShadow&&!p.material.transparent));function l(p,d,u,g=1){t.has(p)||t.set(p,q0(p));const m=p.attributes.position,v=p.index.array;for(const x of t.get(p))if(!(d===o&&!x.bounds.intersectsBox(r))&&d.intersectsBox(x.bounds)){for(let w=x.i;w<x.end;w+=3)if(s.fromBufferAttribute(m,v[w]),n.fromBufferAttribute(m,v[w+1]),a.fromBufferAttribute(m,v[w+2]),!(!d.intersectTriangle(s,n,a,!1,i)||d.origin.distanceToSquared(i)>=u)&&--g===0)return!0}return!1}const c=e.woodland&&V0(e.woodland,l);function f(p,d){const u=d.distanceTo(p);if(u<.12)return!1;const g=(u-.05)**2;o.origin.copy(p),o.direction.subVectors(d,p).normalize();for(let m=.1;m<u-.16;m+=m<2?.36:.74)if(i.copy(p).addScaledVector(o.direction,m),i.y<e.ground(i.x,i.z)+.037)return!0;r.makeEmpty().expandByPoint(p).expandByPoint(d);for(const m of h){const v=m.geometry;if(!(v.boundingSphere&&!r.intersectsSphere(v.boundingSphere))&&l(v,o,g))return!0}return c?c(r,o,d):!1}return f}class N0{constructor(){this.items=[],this.drawn=[],this.shapes=new Set}register(t,o){o&&this.shapes.add(o),this.items.push({mesh:t,main:t.geometry,proxy:o})}enter(){for(const t of this.items){const{mesh:o,proxy:s}=t;o.visible&&(this.drawn.push(t),s?o.geometry=s:o.visible=!1)}}leave(){for(const{mesh:t,main:o}of this.drawn)t.geometry=o,t.visible=!0;this.drawn.length=0}dispose(){for(const t of this.shapes)t.dispose();this.shapes.clear(),this.items.length=0,this.drawn.length=0}}function tr(e,t,o=di(t),{survey:s,stones:n,wood:a,trees:i,yards:r,faces:h,textures:l="full"}={}){const c=new Ot,f=[];c.name="Stage "+t.name,e.add(c);const p=new Ja().setURLModifier(ti),d=new Promise((m,v)=>{p.onLoad=m,p.onError=()=>v(new Error("A surface texture could not be decoded"))});p.itemStart("stage");const u={track:t,scene:e,group:c,climate:o,loader:p,textures:l,survey:s,stones:n,wood:a,trees:i,yards:r,alpine:t.id==="balea",forest:t.id==="santa",gorge:t.id==="bicaz",steppe:t.id==="dobrogea",andes:!!t.andes,gravel:t.surface==="gravel"&&!t.andes,buildings:[],sightLines:[],mirrorDetail:new N0,shadowCentre:new mt(.5,.5),range:t.id==="balea"?1020:t.id==="santa"?365:t.id==="bicaz"?538:t.id==="dobrogea"?1230:t.andes?900:730,rand:ot(t.length+961),put(m,v,x=!1,w=1/0,b=!1){const y=m.boundingSphere||m.geometry.boundingSphere,M=m.layers.mask&(1<<pt|1<<Vo),k=(w+y.radius)**2,z=m.material.userData?.rooted;f.push({mesh:m,range:v,always:x,block:b,rooted:z,center:y.center,radius:y.radius,nearSq:k,reflected:M}),m.matrixAutoUpdate=!1,c.add(m)}};u.details=new Ps(u),u.cables=I0(u),ec(u),Bh(u),Zh(u),u.course=new oc(u.ground,u.creek),u.course.paved=s?.paved,u.course.traffic=s?.traffic,l0(u),Ph(u),j0(u),u.alpine&&R0(u),u.cables.finish(),u.details.finish(),t.layby||(u.course.crowd=Rh(t,u.course),h&&l1(u,h)),u.moveProps=sc(u.course),p.itemEnd("stage");let g;return{ready:d,receiveLamps:(m,v)=>lt(m,u,v),fitLighting:u.fitLighting,lamps:u.lampUniforms,shadowCentre:u.shadowCentre,blocked(m,v){return g??=E0(u),g(m,v)},track:t,ground:u.ground,course:u.course,reflectionFar:s?4200:165,prepare(m){u.prepareWoodland?.(m)},capturing(m){u.captureSky(m),u.captureTrees(m)},rearView(m){m&&u.shallows?.reset(),u.captureTrees?.(m),m?u.mirrorDetail.enter():u.mirrorDetail.leave()},paths:u.paths,follow(m){u.paths=m,m?.show()},shallows:u.shallows,reflect(m,v,x,w,b,y=0,M=!0){u.shallows?.capture(m,u,v,x,w,b,y,M)},update(m,v,x,w,b,y,M,k){!y.excursion&&!y.field&&u.paths?.update(m,y,y.lapStart),u.moveProps?.(y.wreckage,y.debris),u.disturbStream?.(y.excursion,y.time),u.moveRails?.(y.barriers,y.time),u.moveCrowd?.(x,b,y,w),u.updateSky?.(),u.move?.(v,y.rainClock),u.waveFlags?.(m,y.rainClock),u.aimLights(v,b,y,M,k),u.updateWoodland?.(v,x,w,y.rainClock,M===2&&(y.excursion||y.field)?x.position.distanceTo(b.position)-1.12:0),u.shallows?.reset();const z=nl(u,x,w),{distance:C}=An(w),_=ac[C],S=nc[C];u.edge&&(u.edge.value=S);for(const P of f){const D=(P.block?Math.min(P.range,S):P.range*(P.always?1:P.rooted?z:_))+P.radius,A=x.position.distanceToSquared(P.center);P.mesh.visible=A<D*D,P.reflected&&P.nearSq!==1/0&&(A<P.nearSq?P.mesh.layers.mask|=P.reflected:P.mesh.layers.mask&=~P.reflected)}},dispose(){u.mirrorDetail.dispose(),u.shallows?.dispose(),u.cloudField?.dispose(),u.cover?.dispose(),u.scarp?.map.dispose(),u.trackTextures?.dispose(),u.disposeWoodland?.();const m=new Set;u.disposeCrowd?.(m),c.traverse(v=>{if(!(!v.isMesh&&!v.isPoints)){m.add(v.geometry),m.add(v.material),v.material.map&&m.add(v.material.map);for(const x of Object.values(v.material))x?.isTexture&&!x.isRenderTargetTexture&&m.add(x);for(const x of Object.values(v.material.uniforms||{}))x?.value?.isTexture&&x.value!==e.environment&&!x.value.isRenderTargetTexture&&m.add(x.value);v.material.uniforms?.pattern&&m.add(v.material.uniforms.pattern.value),v.isInstancedMesh&&m.add(v)}});for(const v of m)v.dispose();e.remove(c)}}}const ve=577,Fa=(ve-1)*.5;function W0(e,t){if(e.byteLength!==ve*ve*2)throw Error("Missing terrain heights");const o=new DataView(e);return function(n,a){const i=rt(n/16+Fa,0,ve-1),r=rt((a+864)/16+Fa,0,ve-1),h=Math.min(Math.floor(i),ve-2),l=Math.min(Math.floor(r),ve-2),c=(l*ve+h)*2,f=c+ve*2,p=fe(o.getUint16(c,!0),o.getUint16(c+2,!0),i-h),d=fe(o.getUint16(f,!0),o.getUint16(f+2,!0),i-h);return fe(p,d,r-l)*.125-t}}function O0(e){if(e.byteLength!==1024*1024)throw Error("Missing mountain relief");const t=new Uint8Array(e);return function(s,n){const a=s/6+511.5,i=(n+864)/6+511.5,r=Math.min(a,i,1023-a,1023-i);if(r<=0)return 0;const h=Math.floor(a),l=Math.floor(i),c=h+1024*l,f=fe(t[c],t[c+1],a-h),p=fe(t[c+1024],t[c+1025],a-h);return(fe(f,p,i-l)-128)*.25*Math.min(1,r/24)}}const G0={balea:["/topography/balea.bin","/topography/balea-land.bin","/topography/balea-relief.bin"],apuseni:["/topography/apuseni.bin","/topography/apuseni-land.bin"],bicaz:["/topography/bicaz.bin","/topography/bicaz-land.bin"],dobrogea:["/topography/dobrogea.bin","/topography/dobrogea-land.bin"]},tn=new Map;let en;async function $0(e,t){return He(e,"Terrain unavailable for "+t)}async function Y0(e){if(e.andes)return en?.track!==e&&(en={track:e,survey:await al(e)}),en.survey;const t=G0[e.id];if(!(!t||e.layby)){if(!tn.has(e.id)){const[o,s,n]=await Promise.all(t.map(i=>$0(i,e.name))),a=W0(o,e.startAltitude);if(s.byteLength!==640*640*2)throw Error("Missing ground cover");a.land=new Uint8Array(s),n&&(a.incise=O0(n)),tn.set(e.id,a)}return tn.get(e.id)}}class er{constructor(t,o,s=!1,n){this.showcase=s;const a=this.count=Math.floor((s?29800:8700)*(.36+.64*o.rain)),i=ot(3157),r=new si;r.setAttribute("position",new yt([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),r.setIndex([0,1,2,2,1,3]),r.setAttribute("drop",new Xe(Float32Array.from({length:4*a},i),4));const h=new Gt(0,0,0,-1),l=new mt;if(n?.gallery){const[p,d]=n.gallery,u=n.sample((p+d)*.5);h.set(u.x,u.z,u.y,(d-p)*.5+.24),l.set(Math.sin(u.heading),-Math.cos(u.heading))}this.uniforms={spanGallery:{value:h},galleryAxis:{value:l},time:{value:0},screen:{value:new mt},wind:{value:o.wind},shutter:{value:s?.015:.016},strength:{value:o.rain},travel:{value:new K},pan:{value:new K},lightGain:{value:s?1.52:1.04},lamp:{value:new Ct},lit:{value:1},head:{value:new K(.55,.617,-2.035)},beams:{value:new mt(1,1)}};const c=new At({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:nt,vertexShader:`
        attribute vec4 drop;
        uniform vec2 screen;
        uniform float time,wind,strength,shutter,lit,lightGain;
        uniform vec3 travel,pan,head;
        uniform vec2 beams;
        uniform vec4 spanGallery;
        uniform vec2 galleryAxis;
        uniform mat4 lamp;
        varying vec2 uv0;
        varying vec4 tint;
        void main(){
          float t=time+drop.x*.74;
          vec3 fall=vec3(wind*(.78+drop.z*.27),-5.3-drop.w*4.9,.37);
          vec3 phase=vec3(1.7*sin(time*.78),0.,1.4*cos(time*.64));
          vec3 span=vec3(27.,13.,27.);
          vec3 p=mod(drop.xyz*span+fall*t+phase-cameraPosition,span)-span*.5+cameraPosition;
          vec2 offset=p.xz-spanGallery.xy;
          float along=dot(offset,galleryAxis);
          float across=dot(offset,vec2(-galleryAxis.y,galleryAxis.x));
          // Leave rain visible past the colonnade and through the far portal.
          if(abs(along)<spanGallery.w&&abs(across)<6.08&&p.y<spanGallery.z+5.73+along*.045){
            gl_Position=vec4(0.,0.,2.,1.);return;
          }
          float d=distance(p,cameraPosition);
          vec3 velocity=fall-travel-cross(pan,p-cameraPosition)+vec3(1.32*cos(time*.78),0.,-.91*sin(time*.64));
          vec3 a=p-velocity*.5*shutter;
          vec3 b=p+velocity*.5*shutter;
          vec4 first=projectionMatrix*viewMatrix*vec4(a,1.);
          vec4 last=projectionMatrix*viewMatrix*vec4(b,1.);
          vec2 dir=(last.xy/max(.01,last.w)-first.xy/max(.01,first.w))*screen;
          vec2 crossSection=vec2(-dir.y,dir.x)/max(.1,length(dir));
          float width=clamp(screen.y*projectionMatrix[1].y*(.0007+drop.w*.0016)/max(.16,d),.67,3.8);
          vec4 clip=mix(first,last,position.y);
          clip.xy+=crossSection*position.x*width*1.78*clip.w/screen;
          gl_Position=first.w<.15||last.w<.15?vec4(0.,0.,2.,1.):clip;
          uv0=position.xy;
          vec3 point=(lamp*vec4(p,1.)).xyz;
          float z=head.z-point.z;
          float caught=smoothstep(.04,1.,z)*(1.-smoothstep(3.,16.,z))*lit;
          float penumbra=.2+.19*max(0.,z);
          caught*=mix(beams.x,beams.y,smoothstep(-penumbra,penumbra,point.x));
          caught*=1.-smoothstep(.0,1.,abs(point.y-head.y+.055)+abs(abs(point.x)-head.x)*.26);
          float alpha=(.069+.34*drop.w*drop.w)*(.33+.67*strength);
          alpha*=(1.-smoothstep(8.7,15.,d))*smoothstep(.32,1.43,d);
          alpha*=lightGain*(.33+min(.84,width*.45));
          tint=vec4(mix(vec3(.48,.53,.58),vec3(.99,.88,.62),caught),alpha);
        }`,fragmentShader:`
        varying vec2 uv0;
        varying vec4 tint;
        void main(){
          float profile=(1.-smoothstep(.04,1.,abs(uv0.x)))*smoothstep(0.,.32,uv0.y)
            *(1.-smoothstep(.78,1.,uv0.y));
          gl_FragColor=vec4(tint.rgb,tint.a*profile);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});c.forceSinglePass=!0;const f=this.mesh=new tt(r,c);f.frustumCulled=!1,f.renderOrder=10,t.add(f)}update(t,o,s,n,a,i,r=!0,h=null,l=!1,c=null){const f=this.uniforms;if(this.mesh.geometry.instanceCount=Math.floor(this.count*(s==="high"?1:s==="medium"?.67:.35)),this.clock=i?.wiper?.clock??(this.clock??0)+o,this.shutter??=f.shutter.value,f.time.value=this.clock+(h?.time||0),f.shutter.value=h?.0015:this.shutter,n.getDrawingBufferSize(f.screen.value),f.travel.value.set(i?.v||0,0,-(i?.u||0)).applyQuaternion(a.quaternion),f.pan.value.set(0,0,0),l){const p=f.pan.value.subVectors(a.position,t.position);p.y+=.786;const d=Math.max(1,p.lengthSq());p.cross(f.travel.value).multiplyScalar(1/d),f.travel.value.set(0,0,0)}if(c){f.lamp.value.copy(c.lampFrame.value),f.head.value.copy(c.headPosition.value);const p=c.bulbsOn.value;f.beams.value.set(p.x,p.y)}else f.lamp.value.compose(a.position,a.quaternion,a.scale).invert(),f.beams.value.set(1,1);f.lit.value=r?1:0}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}function X0(){return{id:"santa",layby:!0,name:"Păltiniș • liaison",surface:"asphalt",length:63,width:6.42,potholes:[],notes:[],clearView(t,o){return t<-1.6&&o<-1.82&&t>-11&&o>-13.1},sample(t){const o=Math.min(t+4.4,0),s=Math.max(-.94,o*.049),n=o-s/.049,a=(1-Math.cos(s))/.049+n*Math.sin(s),i=4.4+Math.sin(-s)/.049-n*Math.cos(s)-Math.max(0,t+4.4),r=Math.max(0,-o);return{x:a,z:i,y:57e-5*r*r,heading:s,curvature:t<-4.4?.049:0,bank:0,slope:-.00114*r}}}}const Yt={...ic.santa,lamps:2.62,wind:2.38,sun:.94,sunColor:15067373,sky:14214638,ground:9337186,bounce:.88,environment:.21,fog:8685186,density:.0061,leaf:.69,rain:1};class H0{constructor(){this.camera=new We(24,1,.075,445),this.offset=this.target=0,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.clock=this.gap=0,window.addEventListener("pointermove",t=>{this.reduced||(this.target=(t.clientX/innerWidth-.5)*.24)})}async prepare(t,o){const s=this.scene=new Ke;s.environment=o,s.environmentIntensity=Yt.environment,s.fog=new jn(Yt.fog,Yt.density),s.background=s.fog.color;const n=this.sun=new hs(Yt.sunColor,Yt.sun),a=X0();n.position.set(...Eo(a)),n.castShadow=!0,Object.assign(n.shadow.camera,{near:1,far:100,left:-15,right:15,top:15,bottom:-15}),n.shadow.mapSize.set(1536,1536),n.shadow.normalBias=.014,n.shadow.bias=-15e-5,n.shadow.camera.updateProjectionMatrix();const i=new ui(Yt.sky,Yt.ground,Yt.bounce);for(const r of[n,i])r.layers.enable(pt);s.add(n,n.target,i),this.world=tr(s,a,Yt,{trees:await zi()}),this.rain=new er(s,Yt,!0),this.probe=new Fn(256),await this.world.ready,this.world.prepare(t)}async show(t,o,s,n,a,i){this.ready??=this.prepare(t,n),this.exterior=o,this.optics=a,this.quality=i,s!==this.car&&(this.halos?.dispose(),this.halos=new As(this.scene,s),this.car=s);const r=this.model=o.root;this.scene.add(r),r.visible=!0,r.position.set(.03,.001,0),r.rotation.set(0,.01,0),this.offset=this.target=0,this.dirty=!0,await this.ready,this.world.fitLighting(this.car,this.model)}draw(t,o,s){if(this.gap+=s,!this.dirty&&!this.photo&&(this.reduced||this.gap<.029))return;this.photo=!1;const n=Math.min(this.gap,.083);this.gap=0,this.clock+=n,this.offset+=(this.target-this.offset)*(1-Math.exp(-4.2*n));const a=this.camera,i=.502+this.offset,r=9.46,h=o<=1.05,l=Math.max(h?Math.max(4.88,5.32*o):o<1.38?7.12:6.68,3.59*o),c=h?.036:o<1.38?.195:.178,f=h?Math.max(-.012,.12-.164*o):-.026;a.position.set(-Math.sin(i)*r,.791,-Math.cos(i)*r),a.lookAt(0,.731,0),a.fov=Me.radToDeg(2*Math.atan(l/(2*r*o))),a.setViewOffset(o,1,-o*c,-f,o,1),a.updateMatrixWorld();const p={steer:.145,heave:0,time:this.clock*.33};this.world.update(0,n,a,this.quality,this.model,p,3,!0);const d=this.probe.capture(t,this.scene,this.world,this.model.position,this.quality,this.dirty);this.exterior.setFinish?.(d,1,.86,!0),this.exterior.update(p),this.rain.update(a,n,this.quality,t,this.model,null,!0,null,!1,this.world.lamps),this.halos.update(this.model,a,Yt.wetness,p,3,!0),this.world.reflect(t,a,0,this.quality,this.model),t.shadowMap.autoUpdate=this.dirty,this.optics&&this.quality!=="low"?this.optics.draw(t,this.scene,a,this.sun,Yt,{mode:3,focus:9.06,reset:this.dirty}):(t.clear(),t.render(this.scene,a)),t.shadowMap.autoUpdate=!0,this.dirty=!1}}const Ta=[[0,0],[-.25,.17],[.25,-.38],[-.375,-.054],[.125,.28],[-.125,-.26],[.375,.054],[-.32,.37],[.32,-.17]];function or(e,t,o=1){if(!(t>0)||t>.107||!o)return 0;const s=Me.smoothstep(Math.abs(e),2.6,15);return Math.min(2.4,.0128*o*s/t)}const sr=`
  uniform bool activeHistory,seeCar;
  uniform mat4 worldPrevious,bodyPrevious,eyeToBody;
  uniform vec4 bodyBounds;
  bool carAt(vec4 p){
    if(!seeCar||p.z< -85.)return false;
    vec3 loc=(eyeToBody*p).xyz;
    return loc.y>.036&&loc.y<bodyBounds.y&&loc.z>bodyBounds.z&&loc.z<bodyBounds.w&&abs(loc.x)<bodyBounds.x;
  }
`,K0=sr+`
  uniform sampler2D history;
  uniform float reconstruction;
  vec3 limitRange(vec3 src){
    return src/(1.+luma(src));
  }
  void main(){
    vec3 current=texture2D(radiance,uv0).rgb;
    float z=metres(uv0);
    // Never carry an invalid half-float across frames or into the next
    // pixel's neighbourhood. These cases are exceptional, even in rain.
    if(any(isnan(current))||any(isinf(current))){
      current=texture2D(radiance,uv0+texel).rgb;
      if(any(isnan(current))||any(isinf(current)))current=vec3(.08);
    }
    if(!activeHistory){
      gl_FragColor=vec4(current,z);return;
    }
    vec4 p=vec4(ray(uv0)*z,1.);
    vec4 clip=carAt(p)?bodyPrevious*p:worldPrevious*p;
    vec2 st=.5+.5*clip.xy/max(.01,clip.w);
    vec4 prior=texture2D(history,st);
    float gap=abs(prior.a-clip.w);
    float depthTrust=1.-smoothstep(.043+.016*z,.24+.125*z,gap);
    float inFrame=step(0.,min(min(st.x,st.y),min(1.-st.x,1.-st.y)))*step(.01,clip.w);
    vec2 diff=(st-uv0)/texel;
    float velocity=length(diff);
    // At a thin silhouette the old subpixel samples may have landed on
    // the background. Use the local colour envelope for stationary edges.
    depthTrust=max(depthTrust,.78*(1.-smoothstep(.7,5.6,velocity)));
    if(depthTrust*inFrame<=.001){
      gl_FragColor=vec4(current,z);return;
    }
    // Clamp history in a compressed, linear-light space. The relaxed
    // envelope on subpixel edges stabilises distant leaves and chrome. A
    // narrow envelope on flat surfaces keeps drops and brake lights sharp.
    vec3 c=limitRange(current);
    vec3 n=limitRange(texture2D(radiance,uv0+vec2(0.,texel.y)).rgb);
    vec3 s=limitRange(texture2D(radiance,uv0-vec2(0.,texel.y)).rgb);
    vec3 e=limitRange(texture2D(radiance,uv0+vec2(texel.x,0.)).rgb);
    vec3 w=limitRange(texture2D(radiance,uv0-vec2(texel.x,0.)).rgb);
    vec3 lo=min(c,min(min(n,s),min(e,w)));
    vec3 hi=max(c,max(max(n,s),max(e,w)));
    vec3 mean=(n+s+e+w+c)*.2;
    vec3 sigma=sqrt(abs((n*n+s*s+e*e+w*w+c*c)*.2-mean*mean));
    lo=max(lo-.001,mean-1.83*sigma-.002);
    hi=min(hi+.001,mean+1.83*sigma+.002);
    vec3 historyColour=limitRange(prior.rgb);
    vec3 safe=clamp(historyColour,lo,hi);
    float novelty=abs(luma(historyColour-safe));
    float keep=mix(.76,.52,smoothstep(.35,12.,velocity))*depthTrust;
    keep*=1.-.84*smoothstep(.013,.18,novelty);
    // At fractional input resolution compensate for the wider bilinear
    // footprint, still bounded by current-frame colours at silhouettes.
    vec3 sharpen=clamp((.142+.88*reconstruction)*(c-mean),vec3(-.032),vec3(.032));
    vec3 result=clamp(mix(c,safe,keep)+sharpen,lo,hi);
    if(any(isnan(result))||any(isinf(result)))result=c;
    gl_FragColor=vec4(result/max(.0001,1.-luma(result)),z);
  }`,on=()=>({value:new Ct}),La=()=>new Fe(1,1,{depthBuffer:!1,type:oe});class Z0{constructor(){this.uniforms={history:{value:null},worldPrevious:on(),bodyPrevious:on(),eyeToBody:on(),shutterJitter:{value:new mt},activeHistory:{value:!1},seeCar:{value:!1},bodyBounds:{value:new Gt},reconstruction:{value:0}},this.before=La(),this.after=La(),this.basis=new Ct,this.body=new Ct,this.lens=new Ct,this.position=new K,this.orientation=new ue,this.index=0,this.shiftX=0,this.shiftY=0,this.mode=-1}start(t,o,s,n,a,i=!1,r=s,h=n,l=1){const c=this.uniforms;t.updateMatrixWorld();const f=!i&&a===this.lastCar&&o===this.mode&&this.before.width===s&&this.before.height===n&&t.position.distanceToSquared(this.position)<12&&Math.abs(t.quaternion.dot(this.orientation))>.993;c.activeHistory.value=f,c.seeCar.value=!!a,a?.userData.shutterBounds?c.bodyBounds.value.copy(a.userData.shutterBounds):c.bodyBounds.value.set(.926,1.53,-2.21,2.31),this.index=f&&l>0?(this.index+1)%Ta.length:0;const[p,d]=Ta[this.index],u=l*p/r,g=l*d/h;c.shutterJitter.value.set(f?this.shiftX-u:0,f?this.shiftY-g:0),this.shiftX=u,this.shiftY=g,c.reconstruction.value=1-r/s,this.lens.copy(t.projectionMatrix),t.projectionMatrix.elements[8]+=2*u,t.projectionMatrix.elements[9]+=2*g,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),this.before.setSize(s,n),this.after.setSize(s,n),c.history.value=this.before.texture,f&&(c.worldPrevious.value.multiplyMatrices(this.basis,t.matrixWorld),a&&(a.updateMatrixWorld(),c.eyeToBody.value.copy(a.matrixWorld).invert().multiply(t.matrixWorld),c.bodyPrevious.value.multiplyMatrices(this.basis,this.body).multiply(c.eyeToBody.value)))}complete(t,o,s){this.basis.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s&&this.body.copy(s.matrixWorld),this.position.copy(t.position),this.orientation.copy(t.quaternion),t.projectionMatrix.copy(this.lens),t.projectionMatrixInverse.copy(this.lens).invert(),this.lastCar=s,this.mode=o;const n=this.before;this.before=this.after,this.after=n}dispose(){this.before.dispose(),this.after.dispose()}}function Q0(e,t,o,s){return!Number.isFinite(e)||!(t>0)?0:Math.min(1.75,Math.abs(e)/t*o*or(e,o,s))}class J0{constructor(){this.uniforms={wheelGeometry:{value:new Gt},hubMotion:{value:Array.from({length:4},()=>new Gt)},hubProjection:{value:new Ct},rolling:{value:!1}}}update(t,o,s,n,a){const i=this.uniforms;if(i.rolling.value=!1,!o||!s?.tyres||!(n>0)||!a)return;const{track:r,wheelbase:h,wheelRadius:l,tyreWidth:c=.164}=s.spec;i.wheelGeometry.value.set(r*.5,h*.5,l,c*.5);for(let f=0;f<4;f++){const p=Q0(s.tyres[f].speed,l,n,a),d=s.wheelSteer[f];i.hubMotion.value[f].set(l+s.wheelDrop[f],Math.sin(d),Math.cos(d),p),p>.013&&(i.rolling.value=!0)}i.rolling.value&&i.hubProjection.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(o.matrixWorld)}}const td=`
  uniform bool rolling;
  uniform vec4 wheelGeometry;
  uniform vec4 hubMotion[4];
  uniform mat4 hubProjection;
  vec3 rimLight(vec3 centre,vec4 p){
    if(!rolling)return centre;
    vec3 loc=(eyeToBody*p).xyz;
    vec2 gap=abs(loc.xz)-wheelGeometry.xy;
    float radius=wheelGeometry.z;
    if(loc.y>radius*2.37||abs(gap.x)>radius||abs(gap.y)>radius*1.1)return centre;
    int index=(loc.z>0.?1:0)+(loc.x>0.?2:0);
    vec4 hub=hubMotion[index];
    if(hub.w<.013)return centre;
    vec2 z=vec2(-hub.y,hub.z);
    vec2 local=gap*sign(loc.xz);
    vec2 spoke=vec2(loc.y-hub.x,dot(z,local));
    float outward=dot(vec2(hub.z,hub.y),local);
    float r=length(spoke);
    if(abs(outward)>wheelGeometry.w+.021||r>radius+.002)return centre;
    float pixels=hub.w*r/max(.0001,-p.z*2.*slope.y*texel.y);
    if(pixels<.76)return centre;
    // Rotate the radius, preserving the axial coordinate. One sine and
    // cosine per visible fragment suffice for the two halves of the arc.
    int n=pixels>34.?9:(pixels>9.?6:3);
    float a=hub.w/(2.*float(n)+1.);
    float c=cos(a),s=sin(a);
    mat2 stepAngle=mat2(c,s,-s,c);
    vec2 plus=spoke,minus=spoke;
    vec3 total=centre;
    float weight=1.;
    for(int k=0;k<9;k++){
      if(k>=n)break;
      plus=stepAngle*plus;
      minus=minus*stepAngle;
      for(int j=0;j<2;j++){
        vec2 shift=(j==0?plus:minus)-spoke;
        vec3 q=loc+vec3(z.x*shift.y,shift.x,z.y*shift.y);
        vec4 clip=hubProjection*vec4(q,1.);
        vec2 st=.5+.5*clip.xy/max(.01,clip.w);
        vec4 sample0=texture2D(radiance,st);
        float share=1.-smoothstep(.017,.068,abs(sample0.a-clip.w));
        if(min(st.x,st.y)<.0||max(st.x,st.y)>1.)share=0.;
        total+=sample0.rgb*share;
        weight+=share;
      }
    }
    return mix(centre,total/weight,smoothstep(.74,2.4,pixels));
  }
`;function ed(){const o=new Float32Array(262144),s=ot(3541);for(const[i,r]of[[4,.43],[8,.255],[16,.155],[32,.104],[64,.056]]){const h=Float32Array.from({length:i**3},s),l=64/i,c=i*i,f=Array.from({length:64},(d,u)=>{const g=Math.floor(u/l),m=u/l-g;return[g,(g+1)%i,m*m*(3-2*m)]});let p=0;for(const[d,u,g]of f)for(const[m,v,x]of f){const w=d*c+m*i,b=d*c+v*i,y=u*c+m*i,M=u*c+v*i,k=(1-x)*(1-g),z=x*(1-g),C=(1-x)*g,_=x*g;for(const[S,P,D]of f){const A=h[S+w]*k+h[S+b]*z+h[S+y]*C+h[S+M]*_,F=h[P+w]*k+h[P+b]*z+h[P+y]*C+h[P+M]*_;o[p++]+=r*(A+(F-A)*D)}}}const n=Uint8Array.from(o,i=>Math.min(255,Math.max(0,128+398*(i-.5)))),a=new rc(n,64,64,64);return a.format=Dn,a.minFilter=a.magFilter=Et,a.wrapR=a.wrapS=a.wrapT=Jt,a.unpackAlignment=1,a.needsUpdate=!0,a}class od{constructor(){const t=this.buffer=new Fe(1,1,{type:oe,depthBuffer:!1,minFilter:pn,magFilter:pn});this.uniforms={air:{value:t.texture},airSize:{value:new mt},banks:{value:ed()},occluder:{value:null},toSun:{value:new Ct},eyeToWorld:{value:new Ct},hazeData:{value:new Gt},fogTint:{value:new ht},sunTint:{value:new ht}}}draw(t,o,s,n,a,i,r,h,l){const c=this.uniforms;if(!a.mist||!n.shadow.map||!t.shadowMap.enabled){c.hazeData.value.set(0,0,0,0);return}const f=a.mist<.001?5:3.5,p=Math.ceil(r/f),d=Math.ceil(h/f);this.buffer.setSize(p,d),Ao(this.buffer,l,.026),c.airSize.value.set(p,d),c.occluder.value=n.shadow.map.texture,c.toSun.value.multiplyMatrices(n.shadow.matrix,s.matrixWorld),c.eyeToWorld.value.copy(s.matrixWorld),c.hazeData.value.set(a.mist,a.mistSun,a.mistLift,a.seconds),c.fogTint.value.copy(i.color),c.sunTint.value.copy(n.color),t.setRenderTarget(this.buffer),t.render(o,s)}}const sd=`
  #include <packing>
  uniform highp sampler3D banks;
  uniform sampler2D occluder;
  uniform mat4 toSun,eyeToWorld;
  uniform vec4 hazeData;

  float sunlightAt(vec3 sunUV){
    // Fade back into diffuse skylight outside the tracking
    // shadow camera. Its orthographic projection keeps w=1.
    vec3 clip=abs(sunUV-.5);
    float edge=max(clip.x,max(clip.y,clip.z));
    float l=step(sunUV.z-.00004,unpackRGBAToDepth(texture2D(occluder,sunUV.xy)));
    return mix(l,.29,smoothstep(.376,.498,edge));
  }
  void main(){
    vec3 end=viewPoint(uv0);
    float depth=length(end);
    vec3 direction=end/max(.001,depth);
    vec3 worldRay=mat3(eyeToWorld)*direction;
    vec3 shadowRay=mat3(toSun)*direction;
    vec3 eye=eyeToWorld[3].xyz;
    vec3 start=toSun[3].xyz;
    // Wide banks and a thin layer of scud in the valley floor.
    vec3 wind=vec3(-.69,.019,-.23)*hazeData.w;
    vec3 field0=(eye+wind)*vec3(.0097,.055,.0097);
    vec3 rate=worldRay*vec3(.0097,.055,.0097);
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    float transmission=1.,lightSum=0.;
    float through=min(88.,depth);
    int taps=hazeData.x<.001?12:26;
    float stepLength=through/float(taps);
    float x0=stepLength*jitter;
    for(int i=0;i<26;i++){
      if(i>=taps)break;
      float d=x0+stepLength*float(i);
      float y=eye.y+d*worldRay.y-hazeData.z;
      float bank=texture(banks,field0+rate*d).r;
      float film=1.-smoothstep(.0,3.8,abs(y-.76));
      float vapor=.33+1.6*bank*bank+2.55*film*smoothstep(.48,.98,bank);
      vapor*=.13+.87*(1.-smoothstep(1.,12.,y));
      // Beer-Lambert attenuation along the ray. No scattering behind
      // the nearest solid surface, including the car and the road.
      float nextT=exp(-hazeData.x*vapor*stepLength);
      float beam=sunlightAt(start+shadowRay*d);
      lightSum+=transmission*(1.-nextT)*beam;
      transmission*=nextT;
    }
    gl_FragColor=vec4(1.-transmission,lightSum,0.,min(depth,133.));
  }
`,nd=`
  uniform sampler2D air;
  uniform vec2 airSize;
  uniform vec4 hazeData;
  uniform vec3 fogTint,sunTint;
  vec3 scatterMist(vec3 c,float depth,float facing){
    if(hazeData.x<=.0)return c;
    // Reconstruct from the closest depths near tyre edges, thin
    // branches and the car roof. Filter the sparse march in clear air.
    vec2 grid=uv0*airSize;
    vec2 cell=floor(grid)+.5;
    float z=min(depth,133.);
    vec2 integrated=vec2(0.);
    float total=.0;
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 p=cell+vec2(float(i),float(j));
      vec4 v=texture2D(air,p/airSize);
      vec2 span=grid-p;
      float dz=(v.a-z)/max(.2,.13*z);
      float weight=1./(1.+1.28*dot(span,span)+dz*dz);
      weight*=weight;
      total+=weight;
      integrated+=weight*v.rg;
    }
    vec2 result=integrated/max(total,.000001);
    float amount=1.-exp(-hazeData.x*min(depth,88.));
    result=mix(amount*vec2(.77,.125),result,smoothstep(.006,.08,total));
    float phase=.068+.025/pow(1.058-facing,1.48);
    vec3 skylight=fogTint*vec3(.58,.65,.76);
    vec3 lightThrough=sunTint*mix(vec3(1.),vec3(1.22,.93,.69),facing*facing);
    // Adapt to the sun's position in the frame and the amount of cloud
    // in front of it. Do this before adding in the light caught by the fog.
    float againstSun=smoothstep(.72,.977,-light.z)*smoothstep(.18,1.69,hazeData.y);
    float exposed=mix(1.,.335,againstSun);
    float contrast=.58+.42*exposed;
    return mix(c*exposed,skylight*contrast,result.x)+lightThrough*hazeData.y*phase*result.y;
  }
`,ad=`
  varying vec2 uv0;
  void main(){
    uv0 = uv;
    gl_Position=vec4(position.xy,0.,1.);
  }
`,qo=`
  varying vec2 uv0;
  uniform vec2 texel, slope, clipPlanes, lensShift;
  uniform vec3 light;
  uniform sampler2D depths, radiance;
  float metres(vec2 uv) {
    float z=texture2D(depths,uv).r;
    return clipPlanes.x / max(1.e-6,1.-z*clipPlanes.y);
  }
  vec3 ray(vec2 uv) {return vec3((2.*uv-1.+lensShift)*slope,-1.);}
  vec3 viewPoint(vec2 uv) {return ray(uv)*metres(uv);}
  float luma(vec3 x){return dot(x,vec3(.2126,.7152,.0722));}
`,id=qo+`
  uniform bool cabin, inspection;
  vec3 tangent(vec2 center,vec3 p,vec2 v){
    vec3 a=p-viewPoint(center-v), b=viewPoint(center+v)-p;
    return abs(a.z)<abs(b.z)?a:b;
  }
  float occlusion(vec2 center,vec3 p,float seed){
    vec3 u=tangent(center,p,vec2(texel.x,0.)),v=tangent(center,p,vec2(0.,texel.y));
    vec3 n=normalize(cross(u,v));
    float radius=cabin?.102:clamp(-p.z*.044,.33,1.52);
    if(inspection)radius=clamp(-p.z*.058,.14,.31);
    float pixels=clamp(-radius/(2.*slope.y*p.z*texel.y),4.,68.);
    vec2 d=vec2(cos(seed),sin(seed));
    float sum=0.;
    for(int i=0;i<12;i++){
      float k=(float(i)+1.)/12.;
      vec2 uv=center+texel*round(d*(1.+pixels*k*k));
      vec3 r=viewPoint(uv)-p;
      float q=dot(r,r);
      float falloff=max(0.,1.-q/(radius*radius));
      sum+=max(0.,dot(n,r)*inversesqrt(q+.00005)-.095)*falloff*falloff;
      d=mat2(-.73737,.67549,-.67549,-.73737)*d;
    }
    if(inspection)return min(.82,sum*.31);
    if(cabin)return min(.65,sum*.23);
    return min(.58,sum*.19)*(1.-smoothstep(42.,95.,-p.z));
  }
  void main(){
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    // Sample the centre of one specific full-resolution depth texel. At
    // half size, unadjusted UVs fall on the boundary of four texels.
    vec2 center=(floor(uv0/texel+.05)+.5)*texel;
    vec3 p=viewPoint(center);
    float o=0.;
    if(-p.z<(inspection?17.:(cabin?3.5:95.)))o=occlusion(center,p,jitter*6.283);
    float air=0.;
    // Sample open sky towards the sun. Branches and rooftops break up the
    // shafts, and close objects on the road receive very little veiling light.
    if(!cabin && light.z<-.28 && dot(normalize(p),light)>.48){
      vec2 stepUV=(.5-.5*(light.xy/(light.z*slope)+lensShift)-uv0)*.051;
      for(int i=0;i<10;i++){
        vec2 st=uv0+stepUV*(jitter+float(i));
        if(min(st.x,st.y)<0.||max(st.x,st.y)>1.)break;
        air+=.1*smoothstep(42.,126.,metres(st));
      }
    }
    gl_FragColor=vec4(o,air,0.,1.);
  }
`,rd=qo+sr+td+nd+`
  uniform sampler2D contact;
  uniform float shutter, shafts, wet, focusMetres, iris;
  uniform vec2 shutterJitter;
  // Integrate light along the actual projected path. Depth rejection
  // prevents a fast-moving background from dragging chrome and posts
  // across the road. History alpha already carries camera-space depth.
  vec3 expose(vec3 centre,float z){
    if(!activeHistory)return centre;
    vec4 p=vec4(ray(uv0)*z,1.);
    if(carAt(p))return rimLight(centre,p);
    if(shutter<=.0)return centre;
    vec4 clip=worldPrevious*p;
    vec2 delta=(.5+.5*clip.xy/max(.01,clip.w)-uv0+shutterJitter)*shutter;
    float pixels=length(delta/texel);
    if(pixels<.9)return centre;
    delta*=min(1.,.049/(pixels*texel.y));
    float d=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
    // Thin leaves need more samples than distant hills. Use symmetric
    // pairs with the central tap anchored to the current frame.
    bool wide=pixels>8.;
    vec2 step0=delta*(wide?.0769231:.142857);
    vec3 total=centre;
    float sum=1.;
    for(int i=1;i<=6;i++){
      float f=float(i)+d*.74;
      vec4 a=texture2D(radiance,uv0+step0*f);
      vec4 b=texture2D(radiance,uv0-step0*f);
      vec2 distanceGap=abs(vec2(a.a,b.a)-z);
      vec2 weights=1.-smoothstep(vec2(.08*z),vec2(.29*z+.048),distanceGap);
      total+=a.rgb*weights.x+b.rgb*weights.y;
      sum+=weights.x+weights.y;
      if(i==3&&!wide)break;
    }
    return mix(centre,total/sum,smoothstep(.86,2.4,pixels));
  }
  vec3 defocus(vec2 uv,vec3 initial,float depth){
    float blur=smoothstep(.22,.91,abs(focusMetres/max(depth,.3)-1.));
    if(blur<.015)return initial;
    vec3 result=initial;
    float weight=1.;
    vec2 aperture=vec2(1.,.165);
    for(int i=0;i<12;i++){
      float f=sqrt((float(i)+1.)/12.);
      vec2 location=uv+texel*aperture*f*blur*iris*min(4.5,.0036/texel.y);
      float range=metres(location);
      float k=.15+.85*smoothstep(.20,.68,abs(focusMetres/max(range,.3)-1.));
      result+=texture2D(radiance,location).rgb*k;
      weight+=k;
      aperture=mat2(-.73737,.67549,-.67549,-.73737)*aperture;
    }
    return result/weight;
  }
  void main(){
    float distanceM=metres(uv0);
    vec3 sight=normalize(ray(uv0));
    vec2 rel=uv0-.5;
    vec3 c=expose(texture2D(radiance,uv0).rgb,distanceM);
    if(focusMetres>0.)c=defocus(uv0,c,distanceM);
    vec2 s=texture2D(contact,uv0).rg*.32;
    vec3 bloom=vec3(0.);
    vec2 offset=vec2(1.47,.69);
    for(int i=0;i<4;i++){
      s+=texture2D(contact,uv0+offset*texel).rg*.17;
      vec3 bright=texture2D(radiance,uv0+offset*texel*4.).rgb;
      bloom+=clamp(bright-.62,0.,2.);
      offset=vec2(-offset.y,offset.x);
    }
    c*=1.-s.r;
    c+=bloom*.024;
    float facing=max(0.,dot(sight,light));
    float glow=pow(facing,7.)*(.25+.75*s.g);
    float dist=1.-exp(-distanceM*.055);
    c+=mix(vec3(1.,.772,.46),vec3(.82,.89,1.),wet)*shafts*glow*dist;
    c=scatterMist(c,distanceM*length(ray(uv0)),facing);
    // Neutral highlights, cool open shade, restrained colour in the distance.
    float lum=luma(c);
    c*=mix(vec3(.91,.995,1.11),vec3(1.03,1.,.974),smoothstep(.02,.26,lum));
    c=mix(vec3(lum),c,.92-.09*wet);
    c*=1.04-.67*dot(rel,rel);
    gl_FragColor=vec4(max(c,vec3(.0)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #ifdef TONE_MAPPING
      float exposureNoise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
      gl_FragColor.rgb+=(focusMetres>0.?.024:.009)*exposureNoise;
    #endif
  }
`,cd=qo+`
  uniform sampler2D contact;
  uniform bool inspection;
  void main(){
    vec4 raw=texture2D(radiance,uv0);
    if(raw.a<=.001)discard;
    float depth=metres(uv0);
    vec3 c=raw.rgb/raw.a;
    if(inspection||depth<3.5){
      // Short-range contact shade gives trim depth. A slight lens rolloff
      // leaves the instruments crisp at the centre.
      float ao=texture2D(contact,uv0).r*.32;
      vec2 offset=vec2(1.47,.69);
      vec4 filterSum=vec4(0.);
      for(int i=0;i<4;i++){
        ao+=texture2D(contact,uv0+offset*texel).r*.17;
        filterSum+=texture2D(radiance,uv0+offset*.57*texel);
        offset=vec2(-offset.y,offset.x);
      }
      float peripheral=smoothstep(.15,.55,length(uv0-.5));
      c=mix(c,filterSum.rgb/max(.001,filterSum.a),inspection?.085:.11+.18*peripheral);
      c*=1.08*(1.-ao);
      c+=vec3(.004,.0047,.0056)*(1.-.6*ao);
      c*=1.04-.37*dot(uv0-.5,uv0-.5);
    }
    gl_FragColor=vec4(max(c,vec3(0.)),raw.a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
    gl_FragColor.rgb+=grain*.014;
  }
`;class Ra{constructor(t){const o=new Gn(1,1,$n);this.samples=Math.min(2,t.capabilities.maxSamples),this.level=0,this.sceneBuffer=new Fe(1,1,{samples:this.samples,type:oe,depthTexture:o}),this.shading=new Fe(1,1,{depthBuffer:!1}),this.size=new mt,this.frames=new Z0,this.wheels=new J0,this.mist=new od,this.uniforms={...this.mist.uniforms,...this.wheels.uniforms,...this.frames.uniforms,lensShift:{value:new mt},cabin:{value:!1},inspection:{value:!1},radiance:{value:this.sceneBuffer.texture},contact:{value:this.shading.texture},depths:{value:o},texel:{value:new mt},slope:{value:new mt},clipPlanes:{value:new mt},light:{value:new K},shutter:{value:0},shafts:{value:0},wet:{value:0},focusMetres:{value:0},iris:{value:1}};const s=new Lt(2,2),n=(a,i)=>{const r=new At({vertexShader:ad,fragmentShader:a,uniforms:this.uniforms,depthWrite:!1,depthTest:!1,toneMapped:i}),h=new tt(s,r);h.frustumCulled=!1;const l=new Ke;return l.add(h),l};this.ambient=n(id,!1),this.scatter=n(qo+sd,!1),this.accumulate=n(qo+K0,!1),this.finish=n(rd,!0),this.interior=n(cd,!0),this.interior.children[0].material.transparent=!0}sampling(t){if(t===this.level)return;this.level=t;const o=t?0:this.samples;this.sceneBuffer.samples!==o&&(this.sceneBuffer.dispose(),this.sceneBuffer.samples=o)}draw(t,o,s,n,a,i){const{vehicle:r=null,mode:h,focus:l=0,car:c=null,reset:f=!1,dt:p=0,blur:d=1,band:u=null,level:g=0}=i;this.sampling(g);const m=this.uniforms;m.cabin.value=!1,m.inspection.value=!1,m.radiance.value=this.sceneBuffer.texture,m.depths.value=this.sceneBuffer.depthTexture,t.getDrawingBufferSize(this.size);const{x:v,y:x}=this.size,w=pi(g,v,x),b=Math.round(v*w),y=Math.round(x*w);this.frames.start(s,h,v,x,c,f,b,y,cc(r?.speed)),this.sceneBuffer.setSize(b,y),this.shading.setSize(Math.ceil(v/2),Math.ceil(x/2)),Ao(this.sceneBuffer,u,.054),Ao(this.frames.after,u,.048),Ao(this.shading,u,.01),m.texel.value.set(1/b,1/y),m.lensShift.value.set(s.projectionMatrix.elements[8],s.projectionMatrix.elements[9]),m.slope.value.set(1/s.projectionMatrix.elements[0],1/s.projectionMatrix.elements[5]),m.clipPlanes.value.set(s.near,1-s.near/s.far),m.shutter.value=or(r?.u??0,p,d),this.wheels.update(s,c,r,p,d),m.wet.value=a.wetness,m.focusMetres.value=l,m.iris.value=i.aperture??1,m.shafts.value=a.shaft,t.setRenderTarget(this.sceneBuffer),t.clear(),t.render(o,s),m.light.value.subVectors(n.position,n.target.position).transformDirection(s.matrixWorldInverse),this.mist.draw(t,this.scatter,s,n,a,o.fog,b,y,u),t.setRenderTarget(this.shading),t.render(this.ambient,s),t.setRenderTarget(this.frames.after),t.render(this.accumulate,s),this.frames.complete(s,h,c),m.texel.value.set(1/v,1/x),m.radiance.value=this.frames.before.texture,t.setRenderTarget(i.film?.frame||null),t.clear(),Ul(t,this.finish,s,u)}drawInterior(t,o,s,n=!1){const a=this.uniforms,i=this.interiorBuffer??=new Fe(1,1,{samples:this.samples,type:oe,depthTexture:new Gn(1,1,$n)}),{x:r,y:h}=t.getDrawingBufferSize(this.size);i.setSize(r,h),this.shading.setSize(Math.ceil(r/2),Math.ceil(h/2)),Ao(this.shading,null),a.cabin.value=!0,a.inspection.value=n,a.lensShift.value.set(s.projectionMatrix.elements[8],s.projectionMatrix.elements[9]),a.radiance.value=i.texture,a.depths.value=i.depthTexture,a.texel.value.set(1/r,1/h),a.slope.value.set(1/s.projectionMatrix.elements[0],1/s.projectionMatrix.elements[5]),a.clipPlanes.value.set(s.near,1-s.near/s.far),t.setRenderTarget(i),t.setClearColor(0,0),t.clear(),t.render(o,s),t.setRenderTarget(this.shading),t.render(this.ambient,s),t.setRenderTarget(null),t.render(this.interior,s)}}function ld(e,t){const o=e.target.position,{camera:s,mapSize:n}=e.shadow,a=new K().crossVectors(s.up,t).normalize(),i=new K().crossVectors(t,a).normalize();function r(h,l){const c=o.dot(h);o.addScaledVector(h,Math.round(c/l)*l-c)}r(a,(s.right-s.left)/n.x),r(i,(s.top-s.bottom)/n.y),e.position.copy(o).add(t)}function fd(e,t,o){const{camera:s}=e.shadow,n=s.right-s.left,a=s.top-s.bottom,i=new K().crossVectors(s.up,t).normalize(),r=new K().crossVectors(t,i).normalize(),h=.05*Math.min(n,a),l=new K;return(c,f=!1)=>{const p=e.target.position,d=f||c.distanceToSquared(p)>h*h;return d&&(p.copy(c),ld(e,t)),l.subVectors(c,p),o.set(.5+l.dot(i)/n,.5+l.dot(r)/a),d}}function hd(e){const t=qt(672,966,e)*(1-qt(1009,1212,e)),o=qt(1280,1460,e)*(1-qt(1460,1635,e)),s=qt(1590,1734,e)*(1-qt(1755,1870,e)),n=qt(1800,2300,e);return Math.min(1,.018+.112*t+.252*o+.58*s+.982*n)}class dd{constructor(t,o,s,n,a){this.scene=s,this.track=t,this.base=o,this.sun=n,this.bounce=a,this.live={...o,seconds:0,opening:0,mist:0,mistLift:0,mistSun:0},this.cold=new ht(o.sunColor),this.warm=new ht(16762484),this.rainFog=new ht(o.fog),this.afterFog=new ht(9931895),this.blue=new ht(o.sky),this.fill=new ht(15000814),this.sample(0)}sample(t,o=0){const s=this.scene.fog,n=this.live,a=this.base;n.seconds=o;const i=this.track.sample(t);if(n.mistLift=i.y,this.track.id==="santa"&&!this.track.layby){const r=n.opening=hd(t),h=Math.sqrt(r),l=qt(696,954,t)*(1-qt(1082,1357,t)),c=qt(1960,2150,t)*(1-qt(2310,2440,t));n.sun=a.sun+r*4.37,n.bounce=a.bounce-.27*r,n.environment=a.environment-.114*r,n.shaft=.042+.047*r,n.leaf=a.leaf+.076*r,n.mist=.00123+.0022*l+.0046*r+.0057*c,n.mistSun=.075+1.62*r,this.scene.environmentIntensity=n.environment,s.color.lerpColors(this.rainFog,this.afterFog,h*.91),s.density=a.density*(1-.49*r),this.sun.color.lerpColors(this.cold,this.warm,Math.min(1,h*1.38)),this.sun.intensity=n.sun,this.bounce.intensity=n.bounce,this.bounce.color.lerpColors(this.blue,this.fill,h)}else if(this.track.id==="bicaz"){const r=qt(1010,1230,t)*(1-qt(2710,2950,t)),h=qt(316,336,t)*(1-qt(392,411,t));n.opening=.54*(1-h),n.mist=(46e-5+.00117*r)*(1-.97*h),n.mistSun=.89+r*.33}else this.track.id==="apuseni"?(n.opening=.52,n.mist=79e-5,n.mistSun=.95):this.track.id==="balea"&&(n.mist=32e-5,n.mistSun=.28);return n}}function _o(e,t){let o=0,s=1;for(;e>0;)s/=t,o+=s*(e%t),e=Math.floor(e/t);return o}function ud(e,t,o,s){if(!e)return{time:0,lensX:0,lensY:0,pixelX:0,pixelY:0};const n=e+1>>1,a=e&1?1:-1,i=Math.PI*_o(n,3),r=o>0?a*t/(2e3*o)*Math.sqrt(_o(n,5)):0;return{lensX:r*Math.cos(i),lensY:r*Math.sin(i),pixelX:a*(_o(n,7)-.5),pixelY:a*(_o(n,11)-.5),time:s>0?a*.5*_o(n,2)/s:0}}function pd(e,t,o,s,n){e.translateX(t.lensX),e.translateY(t.lensY);const a=e.projectionMatrix.elements;a[8]+=2*t.pixelX/s-a[0]*t.lensX/o,a[9]+=2*t.pixelY/n-a[5]*t.lensY/o,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}const md=`
  varying vec2 coord;
  void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
`,gd=`
  uniform sampler2D frame;
  uniform float fraction;
  varying vec2 coord;
  void main(){
    gl_FragColor=vec4(texture2D(frame,coord).rgb,fraction);
  }
`,xd=`
  uniform sampler2D film;
  uniform float sensitivity;
  varying vec2 coord;
  void main(){
    vec3 c=texture2D(film,coord).rgb*sensitivity;
    gl_FragColor=vec4(max(c,vec3(0.)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    // Dither only after the shutter closes, in display space.
    vec2 p=gl_FragCoord.xy;
    float noise=fract(52.982*fract(dot(p,vec2(.06711,.005837))))-.5;
    gl_FragColor.rgb+=.008*noise;
  }
`;class vd{constructor(){const t=()=>new Fe(1,1,{depthBuffer:!1,type:oe});this.frame=t(),this.image=t(),this.samples=0,this.uniforms={frame:{value:this.frame.texture},film:{value:this.image.texture},sensitivity:{value:1},fraction:{value:1}},this.quad=new Lt(2,2);const o=(s,n)=>{const a=new At({vertexShader:md,fragmentShader:s,uniforms:this.uniforms,depthTest:!1,depthWrite:!1,transparent:n,toneMapped:!n,blending:n?lc:fc}),i=new Ke,r=new tt(this.quad,a);return r.frustumCulled=!1,i.add(r),i};this.expose=o(gd,!0),this.display=o(xd,!1)}size(t,o){(this.frame.width!==t||this.frame.height!==o)&&(this.samples=0,this.frame.setSize(t,o),this.image.setSize(t,o))}add(t,o){t.setRenderTarget(this.image),this.samples||t.clear(),this.uniforms.fraction.value=1/++this.samples,t.render(this.expose,o),t.setRenderTarget(null)}show(t,o,s){this.uniforms.sensitivity.value=Math.pow(2,s),t.setRenderTarget(null),t.clear(),t.render(this.display,o)}dispose(){this.quad.dispose(),this.expose.children[0].material.dispose(),this.display.children[0].material.dispose(),this.frame.dispose(),this.image.dispose()}}const Zo=[{name:"Front",angle:-155,elevation:2.4,radius:7.7,focal:45},{name:"Rear",angle:27,elevation:6,radius:7.94,focal:44},{name:"Profile",angle:-88,elevation:1.55,radius:8.9,focal:51},{name:"Overhead",angle:148,elevation:48,radius:13.9,focal:42},{name:"Close-up",angle:-158,elevation:4,height:.62,pan:-1.64,radius:4.7,focal:78}],Qo=[{id:"focal",label:"Lens",values:[16,20,24,28,32,35,38,40,42,44,45,48,50,51,55,60,65,70,75,78,80,85,90,100,110,120,135,150],format:e=>e+" mm"},{id:"aperture",label:"Aperture",values:[1.2,1.4,1.8,2,2.8,4,5.6,8,11,16,0],format:e=>e?"ƒ/"+e:"All in focus"},{id:"shutter",label:"Shutter",values:[0,2e3,1e3,500,250,125,80,60,40,30],format:e=>e?"1/"+e:"Freeze"},{id:"ev",label:"Exposure",values:Array.from({length:13},(e,t)=>(t-6)/3),format:e=>(e>0?"+":"")+e.toFixed(1)+" EV"},{id:"roll",label:"Roll",values:Array.from({length:51},(e,t)=>t-25),format:e=>(e>0?"+":"")+e+"°"}],sn=["Car","Near side","Far side","Landscape"];function bd(e,t){return t===3?90:Math.max(.61,e+(t===1?-.86:t===2?.86:0))}const Jo=41,yd=[[1,0,1],[-1,0,1],[1,8,1],[-1,8,1],[1,0,.68],[-1,0,.68],[1,16,1],[-1,16,1],[1,1,.42],[-1,1,.42],[1,25,.64],[-1,25,.64],[1,-3,.34],[-1,-3,.34]];function nr(e,t){const o=t.halfWidth*.83,s=t.halfLength*.818;return[[0,.77,0],[0,.54,s],[0,.54,-s],[0,1.27,.26],[o,.51,s],[-o,.51,s],[o,.51,-s],[-o,.51,-s],[o,.48,0],[-o,.48,0]].map(n=>new K(...n).applyQuaternion(e.quaternion).add(e.position))}function ar(e,t,o,s=1/0){let n=0;for(let a=0;a<t.length&&n<s;a++)o(e,t[a])&&(n+=a<4?3:1);return n}function wd(e,t,o,s){if(!s)return;const n=e.v*s,a=-e.u*s;o.translateX(n),o.translateZ(a),o.rotateY(-e.rate*s),t.wheelSpin=e.wheelSpin.map((i,r)=>i+e.tyres[r].speed*s/e.spec.wheelRadius),e.wiper.running&&(t.sweep=rt(t.sweep+s/e.wiper.duration,Math.floor(t.sweep),Math.floor(t.sweep)+1))}class Md extends hc{constructor(t){super(),this.hdr=t,this.film=t?new vd:null,this.done=0,this.dirty=!0,this.ev=0,this.aperture=2.8,this.shutter=125,this.targetPlane=0,this.setPose(0)}setPose(t){this.index=(t+Zo.length)%Zo.length,this.replayLens=!1,this.reset(),Object.assign(this,Zo[this.index]),this.findAngle=!0,this.depth=!1,this.targetPlane=0,this.invalidate()}fromTripod(t,o,s){const n=o.position.clone().sub(t.target).applyQuaternion(s.quaternion.clone().invert());this.angle=Math.atan2(n.x,n.z)*180/Math.PI,this.radius=n.length(),this.elevation=Math.asin(n.y/this.radius)*180/Math.PI,this.height=t.height,this.pan=t.pan,this.roll=t.roll,this.frameX=t.frameX,this.frameY=t.frameY;const a=o.aspect<1.38?1.38/o.aspect:1;this.focal=t.focal*a,this.replayLens=!0,this.findAngle=!1,this.invalidate()}change(t,o){if(t==="pose"){this.setPose(this.index+o);return}if(t==="focus")this.targetPlane=(this.targetPlane+o+sn.length)%sn.length;else{const s=Qo.find(a=>a.id===t);if(!s)return;let n=s.values.indexOf(this[t]);if(n<0){const a=s.values.findIndex(i=>i>this[t]);n=(a<0?s.values.length:a)-(o>0?1:0)}this[t]=s.values[rt(n+o,0,s.values.length-1)]}t==="ev"?this.dirty=!0:this.invalidate()}get progress(){return this.done/Jo}get controls(){const o=(this.hdr?Qo:Qo.filter(({id:s})=>!["aperture","shutter"].includes(s))).map(({id:s,label:n,format:a,values:i})=>({id:s,label:n,text:a(s==="focal"?Math.round(this[s]):this[s]),first:this[s]===i[0],last:this[s]===i.at(-1)}));return this.hdr&&o.splice(2,0,{id:"focus",label:"Focus",text:sn[this.targetPlane]}),[{id:"pose",label:"Camera",text:this.replayLens?"Replay":Zo[this.index].name},...o]}orbit(t,o,s=!1){s?(this.frameX=rt(this.frameX+t,.108,.892),this.frameY=rt(this.frameY+o,.125,.875)):(this.angle=(this.angle+t*248)%360,this.elevation=rt(this.elevation+o*101,-12,84)),this.invalidate()}dolly(t){this.radius=rt(this.radius*Math.exp(t),2.72,this.replayLens?96:24),this.invalidate()}invalidate(){this.film&&(this.film.samples=0),this.done=0,this.dirty=!0}avoidObstacles(t,o,s,n){const{angle:a,radius:i,elevation:r,focal:h}=this,l=nr(o,s.spec),c=Qo[0].values;let f,p=1/0;for(const[d,u,g]of yd){this.angle=d*a,this.elevation=rt(r+u,-12,84),this.radius=Math.max(2.94,i*g),super.place(t,o,s,n);const m=ar(t.position,l,n.blocked,p);if(m>=p)continue;const v=h*this.radius/i;if(this.focal=c.reduce((x,w)=>Math.abs(x-v)<Math.abs(w-v)?x:w),p=m,f={angle:this.angle,elevation:this.elevation,radius:this.radius,focal:this.focal},m===0)break}Object.assign(this,f)}place(t,o,s,n){this.findAngle&&n?.blocked&&this.avoidObstacles(t,o,s,n),this.findAngle=!1,super.place(t,o,s,n),t.aspect<1.38&&(t.fov=2*Math.atan(Math.tan(t.fov*Math.PI/360)*1.38/t.aspect)*180/Math.PI),this.focusDepth=bd(t.position.distanceTo(this.target),this.targetPlane)}expose(t,o,s,n,a){const i=this.ray;t.position.sub(o.position),wd(s,n,o,i.time),t.position.add(o.position),mi(t,this),pd(t,i,this.focusDepth,a.width,a.height)}capture(){this.requested=!0}draw(t,o,s){const n=t.r,a=n.domElement;let i=this.done>=Jo;if(!(!this.dirty&&!this.requested&&i)){if(!i||!this.hdr){this.film&&this.film.size(a.width,a.height),this.ray=ud(this.done,this.focal,this.aperture,this.shutter);const r=n.toneMappingExposure;this.hdr||(n.toneMappingExposure*=Math.pow(2,this.ev));try{t.draw(o,2,0,0,this)}finally{n.toneMappingExposure=r}this.done=this.hdr?this.film.samples:Jo,i=this.done>=Jo}if(this.film?.show(n,t.cam,this.ev),this.dirty=!1,i&&this.requested){this.requested=!1;const r=o.track.name+" "+Math.round(o.s)+"m "+Math.round(this.focal)+"mm";dc(a,r,h=>s(h?"Photo captured":"Capture unavailable"))}}}dispose(){this.film?.dispose()}}const kd={balea:[[384,4.07,1.19],[595,10.5,13],[843,-9,12],[1752,11.3,9.3],[1875,-9,14],[2069,11,15],[2295,-4.36,1.15],[2609,5.63,2.1],[2847,11,12],[3029,-6.2,1.86],[3177,10,7.8]],santa:[[341,-5,.81],[1030,-5.24,2.77],[1270,5.75,2.53],[2292,-4.21,.92],[2652,-5.6,1.35],[2861,4.62,3.8],[3064,-4.77,1.01],[3186,-5.6,2.1]],bicaz:[[324,3.8,.87],[415,-3.96,1.24],[612,-8.4,7],[806,10,6],[1375,4.92,1.13],[1955,-5.24,2.53],[2338,-4.43,1.38],[2700,3.7,.67]],dobrogea:[[160,7.8,1.4],[485,-9,4.5],[1217,7,.8],[1489,-5,1.1],[2170,14,7.7],[2352,11,5.8],[3178,-7,1.74]],apuseni:[[156,5.13,1.31],[622,-7,4.14],[1e3,7.44,6],[1810,4.7,.74],[2415,6.8,1.8],[2676,9.3,4.89],[2917,6.43,2.03],[3167,-6.2,1.37],[3482,5.6,1.21]]},Ba=[4.25,4.14,4.71,3.8,5.42,4.02,4.95,3.91,4.46],Ua=[null,null,3,null,null,1,null,2,null,null,0,null,null,3],Ia=e=>Math.round(e*ds),jo=(e,t,o)=>e.sample(t.start+(t.end-t.start)*o);function zd(e){const t=[];let o=e.start;for(const s of[...e.cuts,e.tick]){const n=t.length;for(;o<s;){const a=t.length,i=e.sample(o),r=Math.min(Ba[a%Ba.length],Math.max(3,76/Math.max(1,Math.abs(i.u))));let h=Math.min(s,o+Ia(r));const l=s-h;l>0&&l<Ia(1.86)&&(r+l/ds<5.4?h=s:h=Math.floor((o+s)/2)),t.push({start:o,end:h,index:a,opening:a===n,closing:h===s}),o=h}}return t}const no=new K,nn=new K,qa=new ue,ts=new K;function Sd(e,t,o){qa.copy(e.quaternion).invert();let s=0;for(let n=0;n<8;n++){ts.set((n&1?1:-1)*(o.halfWidth+.105),n&2?1.46:0,(n&4?1:-1)*(o.halfLength+.048)).applyQuaternion(t.quaternion).add(t.position).sub(e.position).applyQuaternion(qa);const a=Math.max(Math.abs(ts.x)/e.aspect,Math.abs(ts.y));s=Math.max(s,a/Math.max(.15,-ts.z))}return .846*10.125/s}class _d extends uc{constructor(t,o,s,n=!1){super({station:t,side:o,rise:s,height:.786,pan:-.13,frameY:.51}),this.broadcast=!0,this.wide=n,this.mic={}}place(t,o,s,n){super.place(t,o,s,n);const a=no.subVectors(t.position,this.target).length(),i=this.wide?.73:1,r=4.46*a/Math.sqrt(1+(a/26)**2),h=Math.min(1,t.aspect*9/16),l=rt(r*i,5,109)*h,c=Sd(t,o,s.spec);this.focal=l/(1+(l/c)**10)**.1,t.fov=2*Math.atan(10.125/this.focal)*180/Math.PI,this.focus=this.wide?0:a,no.normalize(),nn.set(s.v,0,-s.u).applyQuaternion(o.quaternion);const f=s.track.sample(this.station).heading;this.mic.distance=a,this.mic.radial=nn.dot(no),this.mic.pan=Math.sign(this.side)*(no.z*Math.cos(f)-no.x*Math.sin(f)),this.mic.front=nn.set(0,0,-1).applyQuaternion(o.quaternion).dot(no),this.mic.listener??={track:s.track,s:this.station,offset:this.side,yaw:-Math.sign(this.side)*Math.PI*.5,cover:pc(s.track,this.station)}}}const Cd=[.48,.06,.94,.28,.7,.001,.999];function Pd(e,t,o,s){const n=new _e;return Cd.map(a=>(pe(n,jo(e,t,a),s),nr(n,o)))}function Ad(e,t,o){const s=new _e,n=[],a=t.end-.001;for(let i=t.start;pe(s,e.sample(i),o),n.push(new K(0,.786,-.13).applyQuaternion(s.quaternion).add(s.position)),i!==a;i=Math.min(a,i+8));return n}function Dd(e,t){const o=new K,s=new K;for(let n=1;n<e.length;n++){o.subVectors(e[n],e[n-1]),s.subVectors(t,e[n-1]);const a=rt(s.dot(o)/Math.max(1e-5,o.lengthSq()),0,1);if(s.addScaledVector(o,-a).lengthSq()<3.05**2)return!0}return!1}function jd(e,t,o,s,n){const a=jo(e,t,0),i=jo(e,t,.999),r=jo(e,t,.5),[h,l]=[Math.min(a.s,i.s),Math.max(a.s,i.s)],c=s.gallery&&l>s.gallery[0]&&h<s.gallery[1],f=kd[s.id]?.find(([D])=>D>=h&&D<l),p=i.s<a.s?-1:1,d=l-h<7,{index:u,opening:g,closing:m}=t,v=Ua[u%Ua.length];if(!g&&!m&&!f&&!d&&v!==null)return{mode:v};const x=u%2?1:-1,w=s.width*.5,b=f?.[0]??(g?Math.max(a.s+8,i.s-3):d?r.s+7.3*x:m?i.s-8*p:jo(e,t,[.58,.44,.69,.38][u%4]).s),y=f?.[1]??x*(w+[1.72,.52,1.23,2.36][u%4]),M=f?.[2]??(g?.75:c?1.66:[1.37,.79,3.4,1.59,2.57][u%5]),k=[[b,y,M],[b,-y,M],[b+3.4,x*(w+.5),1.87],[b-3.1,-x*(w+.78),2.71],[r.s,x*(w+.29),3.7],[r.s,-x*(w+.38),3.21],[r.s,0,c?3.96:11.6]];if(g&&a.s<3&&l<40){const D=l<6?6.75:Math.max(18,l-1);k.unshift([D,-w+.09,1.08],[D,w-.12,1.18])}c&&k.unshift([b,4.02,1.51],[r.s,-4.28,1.64]);const z=Pd(e,t,n,s),C=new K,_=Ad(e,t,s);let S=1/0,P;for(const[D,A,F]of k){const j=new _d(D,A,F,F>4.5);if(j.anchor(C,s,o),Dd(_,C))continue;let L=0;for(const T of z){if(C.distanceToSquared(T[0])<10.89){L=1/0;break}if(o.blocked&&(L+=ar(C,T,o.blocked,S-L)),L>=S)break}if(!(L>=S)&&(S=L,P=j,!L))break}return!P||S>7?{mode:u%2?3:2}:{mode:2,shot:P}}class Fd{constructor(t,o){this.tape=t,this.world=o,this.clips=zd(t)}at(t){const o=this.clips.find(a=>a.end>t)??this.clips.at(-1);if(!o)return{mode:2};const{spec:s,track:n}=this.tape.chapters[0].state;return o.camera??=jd(this.tape,o,this.world,n,s)}}const ir=2;function rr(e,{wheelRadius:t,tyreWidth:o=.155,track:s,wheelbase:n,pickup:a}){const i=[],r=[],h=[],l=[];function c(p,d){const{position:u,normal:g}=p.attributes,m=new Map,v=new Uint32Array(u.count),x=[],w=i.length/3,b=d<0?120:d<.5?a?19:25:31;for(let k=0;k<u.count;k++){const z=u.getX(k),C=u.getY(k),_=u.getZ(k),S=Math.round(z*b)+512*(Math.round(C*b)+512*Math.round(_*b));let P=m.get(S);P===void 0?(P=i.length/3,m.set(S,P),i.push(z,C,_),r.push(g.getX(k),g.getY(k),g.getZ(k)),h.push(d,0),x.push(1)):(i[P*3]+=z,i[P*3+1]+=C,i[P*3+2]+=_,r[P*3]+=g.getX(k),r[P*3+1]+=g.getY(k),r[P*3+2]+=g.getZ(k),x[P-w]++),v[k]=P}for(let k=0;k<x.length;k++){const z=(k+w)*3;for(let C=0;C<3;C++)i[z+C]/=x[k];Math.hypot(r[z],r[z+1],r[z+2])<1e-5&&(r[z+1]=1)}const y=p.index?.array||null,M=new Set;for(let k=0;k<(y?.length||u.count);k+=3){const z=v[y?y[k]:k],C=v[y?y[k+1]:k+1],_=v[y?y[k+2]:k+2];if(z===C||z===_||C===_)continue;const S=Math.min(z,C,_),P=Math.max(z,C,_),D=z+C+_-P-S,A=(S*65536+D)*65536+P;M.has(A)||(M.add(A),l.push(z,C,_))}}for(const p of e)c(p.geometry,p.tone);for(const p of[-1,1])for(const d of[-1,1])for(const[u,g,m]of[[t,o-.008,.05],[t*.593,o+.005,.53],[t*.216,o+.022,.88]]){const v=new Fo(u,u,g,28).rotateZ(Math.PI/2).translate(p*s*.5,t,d*n*.5),x=h.length;c(v,m);for(let w=x+1;w<h.length;w+=2)h[w]=1;v.dispose()}const f=new $t;return f.setAttribute("position",new yt(i,3)),f.setAttribute("normal",new yt(r,3)),f.setAttribute("ink",new yt(h,2)),f.setIndex(l),f.normalizeNormals(),f.computeBoundingSphere(),f.boundingSphere.radius+=.42,f}const Td=`
  uniform vec4 chassis;
  uniform vec3 hub;
  attribute vec2 ink;
  varying vec3 vNormal, vEye;
  varying float tone;
  mat2 rotate2(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  void main(){
    vec3 p=position,n=normal;
    if(ink.y==0.){
      p.y-=hub.z;
      mat2 bank=rotate2(-chassis.x),slope=rotate2(chassis.y);
      p.xy=bank*p.xy;
      n.xy=bank*n.xy;
      p.yz=slope*p.yz;
      n.yz=slope*n.yz;
      p.y+=hub.z+chassis.z;
    }else if(p.z<0.){
      vec2 pivot=vec2(sign(p.x)*hub.x,-hub.y);
      p.xz=rotate2(chassis.w)*(p.xz-pivot)+pivot;
      n.xz=rotate2(chassis.w)*n.xz;
    }
    vec4 mv=modelViewMatrix*vec4(p,1.);
    vEye=-mv.xyz;
    vNormal=normalMatrix*n;
    tone=ink.x;
    gl_Position=projectionMatrix*mv;
  }`,Ld=`
  uniform float fade,stopLight;
  varying vec3 vNormal,vEye;
  varying float tone;
  void main(){
    vec3 n=normalize(vNormal);
    vec3 eye=normalize(vEye);
    float rim=pow(1.-clamp(abs(dot(n,eye)),0.,1.),2.);
    float light=.61+.34*dot(n,normalize(vec3(.23,.94,.18)));
    vec3 base=mix(vec3(.04,.089,.147),vec3(.69,1.15,1.47),max(tone,0.));
    vec3 colour=base*light+vec3(.43,.81,1.1)*rim;
    float alpha=.4+.38*rim;
    if(tone<0.){
      colour=vec3(1.,.052,.008)*(.74+stopLight*4.4);
      alpha=.51+stopLight*.39;
    }
    gl_FragColor=vec4(colour,fade*alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function Rd(e){return Me.smoothstep(e,3.8,10.2)*(1-Me.smoothstep(e,65,108))}function Bd(e){const t=Math.abs(e);return Me.lerp(.3,1,Me.smoothstep(t,2.5,9))*(1-Me.smoothstep(t,170,260))}class _s{constructor(t,o){const{panels:s,ride:n}=t.silhouette();this.geometry=rr(s,o);const a=this.uniforms={hub:{value:new K(o.track*.5,o.wheelbase*.5,n)},chassis:{value:new Gt},fade:{value:0},stopLight:{value:0}},i=this.root=new Ot;i.name="Personal best",i.visible=!1;for(const r of[!0,!1]){const h=new At({uniforms:a,vertexShader:Td,fragmentShader:r?"void main(){gl_FragColor=vec4(0.);}":Ld,side:nt,transparent:!0,forceSinglePass:!0,depthWrite:r,colorWrite:!r,depthFunc:r?mc:gc}),l=new tt(this.geometry,h);l.renderOrder=r?11:12,l.layers.set(ir),i.add(l)}}update(t,o,s=!1,n=!1){const a=o?o.s-t.s:0,i=!o||s&&n&&Math.abs(a)<4&&Math.abs(o.offset-t.offset)<1.7?0:(s?Bd:Rd)(a);this.root.visible=i>0,i&&(pe(this.root,o,t.track),this.uniforms.fade.value=i,this.uniforms.chassis.value.set(o.roll,o.pitch,o.heave,o.steer),this.uniforms.stopLight.value=Math.min(1,o.brake*2.7))}dispose(){this.root.removeFromParent(),this.geometry.dispose(),this.root.children.forEach(t=>t.material.dispose())}}function cr(e,t,o){return Math.abs(t.s-e.s)<2*o.halfLength+.5&&Math.abs(t.offset-e.offset)<2*o.halfWidth+.15}class Ud{constructor(t,o,s){this.car=t,this.body=o,this.ghost=new _s(s,t.dynamics),this.spin=0,o&&(o.root.visible=!1)}addTo(t){t.add(this.ghost.root),this.body&&t.add(this.body.root)}update(t,o,s,n=0,a=!1){const{body:i}=this,r=o&&cr(t,o,this.car.dynamics),h=!!o&&!!i&&!r;this.ghost.update(t,h?null:o,!0,a),i&&(i.root.visible=h&&Math.abs(o.s-t.s)<900,i.root.visible&&(pe(i.root,o,t.track),this.spin=(this.spin+o.speed*s/this.car.dynamics.wheelRadius)%(Math.PI*2),i.setFinish?.(null,n,0,o.lights),i.update({steer:o.steer,brake:rt(o.brake,0,1),roll:o.roll,pitch:o.pitch,heave:o.heave,rainClock:t.view?.rainClock,spin:this.spin,speed:Math.abs(o.speed)*3.6,gear:1})))}dispose(){this.ghost.dispose();const{body:t}=this;t&&(t.root.removeFromParent(),t.root.traverse(o=>{o.geometry?.dispose();for(const s of[o.material].flat())s?.dispose()}))}}const Id={south:6.5,north:6.3},ee=5.9,ao=1;let io;function Va(){if(io)return io;const e=document.createElement("canvas"),t=e.getContext("2d");return e.width=1024,e.height=400,t.fillStyle="#14181b",t.fillRect(0,0,1024,400),t.fillStyle="#ffc329",t.fillRect(14,14,996,372),t.fillStyle="#14181b",t.textAlign="center",t.textBaseline="middle",t.font='italic 800 190px "Barlow Condensed",Impact,sans-serif',t.fillText("RADAR",512,140,940),t.font='800 92px "Barlow Condensed",Impact,sans-serif',t.fillText("RANKING DE LOS VALIENTES",512,300,940),io=new gi(e),io.colorSpace=Qt,io.anisotropy=8,io}class qd{constructor(t,o){const{track:s,course:n}=t;this.root=new Ot,this.root.name="Speed cameras",this.parts=[],this.posts=[],this.lights={},this.course=n;const a=(c,f=!0)=>{const p=new wt(c);return f&&(p.onBeforeCompile=d=>t.receiveLamps(d)),this.parts.push(p),p},i=a({color:9278873,roughness:.42,metalness:.55}),r=a({color:15001315,roughness:.5}),h=a({color:790547,roughness:.12,metalness:.3}),l=a({map:Va(),roughness:.55});o.lamps&&(l.emissive.set(16777215),l.emissiveMap=Va(),l.emissiveIntensity=.22);for(const[c,{way:f,s:p}]of Object.entries(xc)){const d=vc.find(k=>k.id===c),u=d?.sample(p);if(!u)continue;const g=new Ot,m=(d.datum??0)-(s.datum??0),v=Id[f];g.position.set(u.x,u.y+m,u.z),g.rotation.y=-u.heading;const x=u.x+Math.cos(u.heading)*v,w=u.z+Math.sin(u.heading)*v,b=t.ground(x,w)-g.position.y-.3,y=(k,z,...C)=>{const _=new tt(k,z);return _.position.set(...C),_.castShadow=_.receiveShadow=!0,this.parts.push(k),g.add(_),_};y(new Fo(.075,.12,ee+.35-b,14),i,v,(ee+.35+b)/2,0),y(new Fo(.055,.075,v-ao+.1,12).rotateZ(Math.PI/2),i,(v+ao)/2,ee,0),y(new Ae(.34,.9,.26),r,v-.02,b+1.75,.16);for(const k of[ao+.35,ao+1.15])y(new Ae(.26,.24,.52),r,k,ee-.24,.12),y(new Ae(.32,.03,.62),i,k,ee-.1,.14),y(new Fo(.075,.075,.05,18).rotateX(Math.PI/2),h,k,ee-.25,.4);y(new Ae(.3,.2,.16),h,ao+.75,ee-.25,.2),y(new Ae(2.5,1,.05),i,v-1.9,ee-.12,.1),y(new Lt(2.46,.96),l,v-1.9,ee-.12,.13).castShadow=!1;const M=new dn(new Ka({color:16777215,map:Vd(),blending:qe,transparent:!0,depthWrite:!1,fog:!1}));M.position.set(ao+.75,ee-.25,.35),M.scale.setScalar(7),M.visible=!1,this.parts.push(M.material),this.lights[f]=M,g.add(M),this.root.add(g),n&&this.posts.push(n.post({x,y:g.position.y+b,z:w},.12,ee-b,"steel"))}}fire(t){this.lights[t]&&(this.lights[t].fired=performance.now())}update(){for(const t of Object.values(this.lights)){const o=t.fired?(performance.now()-t.fired)/1e3:1;t.visible=o<.3,t.material.opacity=1-o/.3}}dispose(){this.root.removeFromParent();for(const t of this.parts)t.dispose();for(const t of this.posts)this.course.drop(t)}}let an;function Vd(){if(an)return an;const e=document.createElement("canvas"),t=e.getContext("2d");e.width=e.height=128;const o=t.createRadialGradient(64,64,0,64,64,64);return o.addColorStop(0,"#fff"),o.addColorStop(.12,"#ffffffd0"),o.addColorStop(.4,"#ffffff30"),o.addColorStop(1,"#fff0"),t.fillStyle=o,t.fillRect(0,0,128,128),an=new gi(e)}let Ea;function Ed(){return Ea??=He("/circunvalar/trafico.bin","Missing city traffic").then(Nd).catch(e=>{throw Ea=null,e})}function Nd(e){const t=new DataView(e).getUint32(0,!0),o=4+t,{scale:s,models:n}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));return xi.map(({name:a})=>{const i=n.find(r=>r.name===a);return{...i,scale:s,lods:i.lods.map(r=>({position:new Int16Array(e,o+r.position,r.count*3),normal:new Int8Array(e,o+r.normal,r.count*3),color:new Uint8Array(e,o+r.color,r.count*4),hub:new Int16Array(e,o+r.hub,r.count*2),index:new Uint16Array(e,o+r.index,r.indices)}))}})}const Wd=46,Od=560,rn=[-1,1],Na=[1],Gd=`
  attribute vec4 skin;
  attribute vec2 hub;
  attribute vec3 tint;
  attribute vec4 state;
  varying vec3 vSkin,vGlow;
  varying float vKind;
`,$d=`
  float spin=state.z;
  mat2 roll=mat2(cos(spin),sin(spin),-sin(spin),cos(spin));
  bool wheel=hub.x>0.;
`;function Yd(e){const t=new wt({roughness:.5,metalness:0,side:nt,envMapIntensity:1});return t.name="City traffic",t.onBeforeCompile=o=>{e(o),o.vertexShader=Gd+o.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        ${$d}
        if(wheel)objectNormal.yz=roll*objectNormal.yz;`).replace("#include <begin_vertex>",`#include <begin_vertex>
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
        if(vKind>3.5&&flash>0.)vGlow=vec3(1.,.3,.01)*2.6;`),o.fragmentShader=`varying vec3 vSkin,vGlow;
varying float vKind;
`+o.fragmentShader.replace("*diffuseColor.rgb*0.750","*diffuseColor.rgb*(.12+.63*max(0.,dot(normal,normalize(vViewPosition))))").replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb*=vSkin;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vKind<.5?.3:vKind<1.5?.82:vKind<2.5?.07:vKind<3.5?.26:.2;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vKind>2.5&&vKind<3.5?.85:0.;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vGlow;`)},t}const Co=new Ct,Po=new Cs(0,0,0,"YXZ"),es=new ue,os=new K,Wa=new K(1,1,1),ss=new ht,ns=new K;class Xd{constructor(t,o,s,n=48,a=!0){this.library=t,this.root=new Ot,this.root.name="City traffic",this.dark=s.night?1:s.sunAt&&!s.noon?.7:s.rain?.55:0,this.material=Yd(i=>o.receiveLamps(i,.75)),this.rich=a,this.meshes=t.map(i=>i.lods.map((r,h)=>{const l=new $t,c=1/i.scale,f=new Float32Array(r.position.length),p=new Float32Array(r.hub.length);r.position.forEach((v,x)=>{f[x]=v*c}),r.hub.forEach((v,x)=>{p[x]=v*c}),l.setAttribute("position",new Pt(f,3)),l.setAttribute("normal",new Pt(r.normal,3,!0)),l.setAttribute("skin",new Pt(r.color,4,!0)),l.setAttribute("hub",new Pt(p,2)),l.setIndex(new Pt(r.index,1));const d=h?n:12,u=new Xe(new Float32Array(d*3),3),g=new Xe(new Float32Array(d*4),4);u.setUsage(Zt),g.setUsage(Zt),l.setAttribute("tint",u),l.setAttribute("state",g);const m=new Kt(l,this.material,d);return m.instanceMatrix.setUsage(Zt),m.count=0,m.frustumCulled=!1,m.castShadow=!h,m.receiveShadow=!0,this.root.add(m),m})),this.contact=lr(n),this.glow=Zd(n*4+4),this.root.add(this.contact,this.glow),this.cameras=new qd(o,s),this.root.add(this.cameras.root)}update(t,o,s){if(this.root.visible=!!t,!t)return;this.cameras.update();for(const c of this.meshes)for(const f of c)f.count=0;const n=Math.sin(s*9.4)>-.1,{position:a,color:i}=this.glow.geometry.attributes;let r=0,h=0;const l=(c,f,p,d,u)=>{ns.set(c[0]*f,c[1],c[2]).applyMatrix4(Co),a.setXYZ(h,ns.x,ns.y,ns.z),i.setXYZ(h++,p,d,u)};for(const c of t.cars){if(!c.active)continue;const f=t.pose(c),p=this.library[c.model];os.set(f.x,f.y+.01,f.z);const d=os.distanceTo(o.position);if(d>Od)continue;const u=c.hurt>0?0:Math.max(-.035,Math.min(.035,-(c.pull??0)*.006)),g=Math.sin(c.yaw),m=Math.cos(c.yaw);if(Po.set(Math.atan(f.slope*m+f.bank*g),-f.bearing,Math.atan(f.bank*m-f.slope*g)),es.setFromEuler(Po),Co.compose(os,es,Wa),r<this.contact.instanceMatrix.count&&d<200){const z=xi[c.model];this.contact.setMatrixAt(r++,Hd.copy(Co).multiply(Kd.makeScale(z.halfWidth*(z.bike?1.7:2.5),1,z.halfLength*2.3)))}(u||c.lean)&&(Po.x+=u,Po.z-=c.lean??0,es.setFromEuler(Po),Co.compose(os,es,Wa));const v=this.meshes[c.model],x=d<(this.rich?Wd:26)&&v[0].count<v[0].instanceMatrix.count?v[0]:v[1],w=x.count;if(w>=x.instanceMatrix.count)continue;x.count++,x.setMatrixAt(w,Co),ss.setHex(c.paint);const b=c.hurt>0?n?2:0:n?c.signal:0,{tint:y,state:M}=x.geometry.attributes;if(y.setXYZ(w,ss.r,ss.g,ss.b),M.setXYZW(w,c.brake,b,-c.spin/p.radius%(Math.PI*2),this.dark),p.beacon&&h+2<=a.count)for(const z of rn){const C=Math.max(0,Math.cos(s*8.5+z*1.1))**5;l(p.beacon,z,1.5*C,.62*C,.06*C)}const k=((o.position.x-f.x)*Math.sin(f.bearing)-(o.position.z-f.z)*Math.cos(f.bearing))/Math.max(1,d);if(!(h+2>a.count)){if(k>.05&&this.dark&&p.head)for(const z of p.head[0]?rn:Na)l(p.head,z,...[1,.9,.7].map(C=>C*this.dark*Math.min(1,k*1.5)));else if(k<-.05&&p.tail&&(this.dark||c.brake)){const z=Math.min(1,.3*this.dark+.75*c.brake);for(const C of p.tail[0]?rn:Na)l(p.tail,C,z,.03*z,.01*z)}}}for(const c of this.meshes.flat())c.count&&(c.instanceMatrix.needsUpdate=!0,c.geometry.attributes.tint.needsUpdate=!0,c.geometry.attributes.state.needsUpdate=!0);this.contact.count=r,this.contact.instanceMatrix.needsUpdate=!0,this.glow.geometry.setDrawRange(0,h),a.needsUpdate=i.needsUpdate=!0}dispose(){this.root.removeFromParent(),this.cameras.dispose();for(const t of this.root.children)t.geometry.dispose(),t.dispose?.();this.material.dispose(),this.contact.material.dispose(),this.glow.material.dispose()}}const Hd=new Ct,Kd=new Ct;function lr(e){const t=new Lt(1,1).rotateX(-Math.PI/2).translate(0,.03,0),o=new At({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){vec2 d=smoothstep(vec2(.55),vec2(1.),abs(p));gl_FragColor=vec4(0.,0.,0.,.62*(1.-d.x)*(1.-d.y));}"}),s=new Kt(t,o,e);return s.frustumCulled=!1,s.renderOrder=2,s.count=0,s}function Zd(e){const t=new $t;for(const n of["position","color"])t.setAttribute(n,new Pt(new Float32Array(e*3),3).setUsage(Zt));t.setDrawRange(0,0);const o=new At({transparent:!0,depthWrite:!1,blending:qe,vertexShader:`
      attribute vec3 color;
      varying vec3 tone;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        eye.z+=.35;
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(620./max(1.,-eye.z),3.,70.);
        tone=color;
      }`,fragmentShader:`
      varying vec3 tone;
      void main(){
        float r=2.*length(gl_PointCoord-.5);
        if(r>1.)discard;
        gl_FragColor=vec4(tone*(pow(1.-r,3.)*.75+(1.-smoothstep(.08,.22,r))*.6),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),s=new li(t,o);return s.frustumCulled=!1,s.renderOrder=3,s}const Qd=new Ct,Jd=62,tu=new ht(856598),Oa=new ht(11120048),Ga=new ht(723724),eu=new ht(15328468),ou=new ht(10226954);function su(e,t){const{panels:o}=e.silhouette(),s=rr(o,t.dynamics),n=s.attributes.ink,a=new Float32Array(n.count*3),i=new Float32Array(n.count),r=new ht(t.livery.colour??"#d8d4c8");for(let f=0;f<n.count;f++){const p=n.getX(f),d=n.getY(f)>0,u=d?p<.3?Ga:Oa:p<0?ou:p<.12?Ga:p<.3?tu:p>.985?eu:p>.905?Oa:r;a.set([u.r,u.g,u.b],f*3),i[f]=d?0:p<0?1:p>.985?2:0}s.setAttribute("color",new Pt(a,3)),s.setAttribute("glow",new Pt(i,1)),s.deleteAttribute("ink");const h={value:new mt},l=new wt({vertexColors:!0,roughness:.42,metalness:.05,side:nt});l.name="Rival from afar",l.onBeforeCompile=f=>{f.uniforms.lampState=h,f.vertexShader=`attribute float glow;
varying float vGlow;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vGlow=glow;`),f.fragmentShader=`uniform vec2 lampState;
varying float vGlow;
`+f.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      if(vGlow>1.5)totalEmissiveRadiance+=vec3(1.,.9,.72)*lampState.x*1.6;
      else if(vGlow>.5)totalEmissiveRadiance+=vec3(1.,.02,.008)*(lampState.x*.4+lampState.y*2.4);`)};const c=new tt(s,l);return c.castShadow=c.receiveShadow=!0,c.visible=!1,{mesh:c,state:h}}function cn(e){e.removeFromParent(),e.traverse(t=>{t.geometry?.dispose();for(const o of[t.material].flat())o?.dispose()})}class nu{constructor(t,{light:o=!1,own:s,ownCar:n}){Object.assign(this,{entries:t,light:o,own:s,ownCar:n}),this.root=new Ot,this.root.name="Race field",this.shades=lr(t.length),this.root.add(this.shades),this.cars=[]}async load(){for(const{car:t}of this.entries){const s=this.light&&this.ownCar?.id===t.id?null:await t.exterior(),n=su(s??this.own,t);s&&this.light&&cn(s.root);const a=this.light?null:s;a&&(a.root.visible=!1,this.root.add(a.root)),this.root.add(n.mesh),this.cars.push({car:t,full:a,far:n,spin:0})}}update(t,o,s,n=2){const a=t.traffic;if(this.root.visible=!!a?.drivers,!this.root.visible)return;let i=0;a.drivers.forEach((r,h)=>{const l=this.cars[h],{v:c}=r;if(!l)return;const f=Math.abs(a.between(t.s,c.s)),p=!r.gone&&f<950,d=p&&!!l.full&&f<Jd;if(l.far.mesh.visible=p&&!d,l.full&&(l.full.root.visible=d),!p)return;const u=!!(s.night||s.street||s.rain||s.overcast),g=d?l.full.root:l.far.mesh;if(pe(g,c),f<200&&(g.updateMatrixWorld(),this.shades.setMatrixAt(i++,Qd.makeScale(c.spec.track*1.5,1,c.spec.wheelbase*1.62).premultiply(g.matrixWorld))),!d){l.far.state.value.set(+u,rt(c.brake*2.7,0,1));return}l.full.setFinish?.(null,s.wetness,0,u);const m=c.view;m.lights=u,m.rainClock=t.view.rainClock,l.full.update(m)}),this.shades.count=i,this.shades.instanceMatrix.needsUpdate=!0}dispose(){for(const{full:t,far:o}of this.cars)t&&cn(t.root),cn(o.mesh);this.cars=[],this.shades.geometry.dispose(),this.shades.material.dispose(),this.root.removeFromParent()}}const ln=["minimum","low","medium","high","ultra"],as=(e,t)=>ln[Math.min(ln.indexOf(e),ln.indexOf(t))];function $a(e,t=0){const o=t?"low":"medium";return{...e,effects:as(e.effects,"medium"),plants:as(e.plants,o),distance:as(e.distance,o),reflections:as(e.reflections,"low"),shadows:e.shadows==="high"?"medium":e.shadows}}function au(e,t,o){const s=o?e:Math.floor(e/2),n=o?Math.floor(t/2):t;return o?[{x:0,y:t-n,w:s,h:n},{x:0,y:0,w:s,h:n}]:[{x:0,y:0,w:s,h:n},{x:e-s,y:0,w:s,h:n}]}const iu=["car","ext","cam","steady","chaseHeading","lastMode","lastShoulder","lastShot","wasFalling","frame","spray","crash","halos","probe","stageCar"],Ya=e=>Object.fromEntries(iu.map(t=>[t,e[t]]));class ru{constructor(t,o){this.view=t,this.stacked=o,this.strain=0,this.pane={width:1,height:1}}async load(t){const o=await t.exterior(),{view:s}=this;this.dispose();const n=s.cam.clone();this.second={car:t,ext:o,cam:n,steady:new vi,probe:new Fn,frame:0,chaseHeading:null}}fit(t,o){this.panes=au(t,o,this.stacked);const{w:s,h:n}=this.panes[0];return this.second&&(this.second.cam.aspect=s/n,this.second.cam.updateProjectionMatrix()),s/n}prepare(){const{view:t,second:o}=this,{scene:s,world:n,climate:a}=t;if(this.world!==n&&(this.world=n,this.paths=[n.paths,n.paths?.twin()],o.spray?.dispose(),o.crash?.dispose(),o.halos?.dispose(),o.spray=new bi(s,a,o.car.dynamics),o.crash=new Pi(s,n),o.halos=new As(s,o.car),o.stageCar=o.car),o.cam.far=t.cam.far,o.cam.layers.mask=t.cam.layers.mask,o.ext.prepareStage?.(),s.add(o.ext.root),!this.ghosts){this.ghosts=[new _s(o.ext,o.car.dynamics),new _s(t.ext,t.car.dynamics)];for(const i of this.ghosts)s.add(i.root)}}lend(t){const{view:o}=this,s=Ya(o);Object.assign(o,this.second);try{t()}finally{Object.assign(this.second,Ya(o)),Object.assign(o,s)}}forEach(t){t(0),this.lend(()=>t(1))}reset(t=null){const{view:o}=this;this.forEach(s=>{t!==null&&t!==s||(o.spray.clear(),this.paths[s]?.clear(),o.chaseHeading=null,o.frame=0)})}ease(t){const{view:o}=this;if(!o.adapts)return o.scalePixels(1);const{budget:s}=o;o.scalePixels(bc[s.observe(t,o.frameLimit,o.preset!=="auto")]),o.preset==="auto"&&s.short>2&&!this.strain&&(s.short=0,this.strain=1,o.easeScenery())}draw(t,o,s,n=0){const{view:a,second:i,pane:r}=this,{r:h,world:l}=a;this.ease(n);const c=[a.ext.root,i.ext.root],f=[a.halos,i.halos],p=[a.ext,i.ext].map(u=>(u.lampsOut??1)>.4),d=h.getViewport(this.viewport??=new Gt);h.setScissorTest(!0);try{this.forEach(u=>{const{vehicle:g,mode:m,shot:v,result:x}=t[u],w=t[1-u],b=c[1-u],y=this.ghosts[u],{x:M,y:k,w:z,h:C}=this.panes[u];h.setViewport(M,k,z,C),h.setScissor(M,k,z,C),r.width=Math.round(z*h.getPixelRatio()),r.height=Math.round(C*h.getPixelRatio()),l.follow(this.paths[u]),l.fitLighting(a.car,a.ext.root),this.showOther(t[u],w.vehicle,b,y),this.ghosts[1-u].root.visible=!1,this.follower=!!u,this.other={vehicle:w.vehicle,body:b,halos:f[1-u],out:p[1-u]},a.draw(g,v?2:m,x?0:o,s,v)})}finally{h.setScissorTest(!1),h.setViewport(d),l.follow(this.paths[0])}}aside(t){const{vehicle:o,body:s,halos:n,out:a}=this.other;s.visible?n.update(s,t,this.view.climate.wetness,o.view,2,o.lights&&a):n.group.visible=!1}showOther({vehicle:t,car:o,mode:s,shot:n},a,i,r){const h=a.excursion||t.excursion,l=t.s-a.s,c=!n&&s===2&&l>0&&l<o.chase.distance+a.spec.halfLength+.8&&Math.abs(a.offset-t.offset)<2.2,f=!h&&(c||cr(t,a,a.spec));pe(i,a),i.visible=!f&&Math.abs(a.s-t.s)<900;const{s:p,offset:d,yaw:u,steer:g,brake:m}=a,{roll:v,pitch:x,heave:w}=a.view;r.update(t,f?{s:p,offset:d,yaw:u,steer:g,brake:m,roll:v,pitch:x,heave:w}:null,!0,!n&&s!==2),r.root.visible&&(pe(r.root,a),r.uniforms.fade.value=Math.min(.45,r.uniforms.fade.value))}dispose(){const{second:t,view:o}=this;this.ghosts?.forEach(s=>s.dispose()),this.ghosts=null,this.world&&this.world===o.world&&(this.paths[1]?.dispose(),o.world.fitLighting(o.car,o.ext.root)),this.world=null,t&&(t.spray?.dispose(),t.crash?.dispose(),t.halos?.dispose(),t.probe.dispose(),t.ext.root.removeFromParent(),t.ext.root.traverse(s=>{s.geometry?.dispose();for(const n of[s.material].flat())n?.dispose()}),this.second=null)}}const re=K,fn=e=>(e.lampsOut??1)>.4,cu=new ue,lu=new Cs;function fr(e,t=!1){const o=new hs(t?16773082:16770750,t?2.45:2.55);o.position.set(-90,120,65);const s=t?4:40;return Object.assign(o.shadow.camera,{near:1,far:t?16:300,left:-s,right:s,top:s,bottom:-s}),o.shadow.camera.updateProjectionMatrix(),o.shadow.mapSize.setScalar(t?1536:2048),o.shadow.normalBias=t?.0019:1.04*(2*s/o.shadow.mapSize.x),o.shadow.bias=t?-4e-6:-75e-6,o.castShadow=!0,e.add(o,o.target,new ui(16776175,9208178,t?1.03:1.55)),o}const Xa={bicaz:"/env/fields.hdr",dobrogea:"/env/steppe.hdr",balea:"/env/rainfront.hdr",santa:"/env/autumn.hdr",apuseni:"/env/fields.hdr",circunvalar:"/env/fields.hdr"},hn=new Map;function Ha(e){return hn.has(e)||hn.set(e,Si(Xa[e]||Xa.circunvalar).then(t=>(t.mapping=ei,t))),hn.get(e)}function fu(e){const t=new Ke;t.environment=e,t.environmentIntensity=.72,t.background=new ht("#293039"),t.fog=new jn(2435632,.026),(t.userData.key=fr(t,!0)).position.set(-3,6,-3);const s=t.userData.rim=new hs(13625599,3.8);s.position.set(1,1,1.8),t.add(s);const n=t.userData.lift=new Ot;t.add(n);const a=t.userData.service=new hs(16773849,1.16);a.position.set(1,-2,-3),a.visible=!1,t.add(a);const i=new wt({color:3291195,metalness:.08,roughness:.71}),r=t.userData.footprint=new mt;i.onBeforeCompile=l=>{l.uniforms.axles={value:r},l.vertexShader=`varying vec2 bay;
`+l.vertexShader.replace("#include <begin_vertex>",`
      bay=position.xy;
      #include <begin_vertex>
    `),l.fragmentShader=`varying vec2 bay;uniform vec2 axles;
`+l.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 side=abs(bay);
      vec2 tyre=side-axles;
      vec2 patchDistance=max(abs(tyre)-vec2(.061,.079),0.);
      float contact=dot(patchDistance*vec2(23.,10.),patchDistance*vec2(23.,10.));
      vec2 skirt=max(side-vec2(.584,1.58),0.)*vec2(2.51,1.68);
      float dark=exp(-dot(skirt,skirt));
      float shade=exp(-dot(tyre,tyre)*15.9);
      float occlusion=(1.-.84*dark)*(1.-.85*shade)*(1.-.99*exp(-contact));
      outgoingLight*=occlusion;
      #include <opaque_fragment>
    `)};const h=new tt(new Lt(200,200),i);h.rotation.x=-Math.PI/2,h.receiveShadow=!0,n.add(h);for(const l of[2.78,2.82]){const c=new tt(new qc(l,l+.011,140),new ne({color:12766154,transparent:!0,opacity:.22}));c.rotation.x=-Math.PI/2,c.position.y=.003,n.add(c)}return t}function hu(){const e={halfSpan:{value:1.22},extent:{value:2.17}},t=new At({uniforms:e,depthWrite:!1,toneMapped:!1,vertexShader:`
      varying vec2 at;
      void main(){
        at=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 at;
      uniform float halfSpan,extent;
      void main(){
        float u=abs(at.x);
        float y=at.y;
        float floorLight=1.-smoothstep(.0,.38,y);
        float glow=exp(-.27*at.x*at.x-.74*(y-.74)*(y-.74));
        float contact=exp(-pow(abs(u-halfSpan)/.205,2.)-pow(abs(y)/.024,2.));
        float shade=exp(-pow(u/extent,4.)-pow(abs(y)/.064,2.));
        vec3 c=vec3(.018,.024,.033)+glow*vec3(.058,.071,.085)+floorLight*.036;
        gl_FragColor=vec4(c*(1.-.86*shade)*(1.-.96*contact),1.);
        #include <colorspace_fragment>
      }`}),o=new tt(new Lt(80,40),t);return o.visible=!1,o.renderOrder=-2,o}class mu{constructor(t,o=!1){const s=yc(t,o||ce),n=this.r=new wc({canvas:t,context:s,alpha:!0});this.light=o||ce,ce&&(n.capabilities.maxTextureSize=Math.min(n.capabilities.maxTextureSize,Mc())),n.autoClear=!1,n.toneMapping=kc,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=zc,this.cam=new We(63,1,.13,1500),this.cam.layers.enable(ir),this.steady=new vi,this.mirrors=new rl(n.extensions.has("EXT_color_buffer_float"));const a=new Sc(n),i=new Il;this.studio=fu(a.fromScene(i,.032).texture),this.wall=hu(),this.studio.add(this.wall),this.ready=o||ce?Promise.resolve():Ha("santa").then(r=>{this.env=r}),this.title=new H0,a.dispose(),i.dispose(),this.fleet=new il(o||ce?1:3),this.probe=new Fn,this.budget=new _c,this.adaptive="auto",this.frameLimit=0,this.share=1,this.strain=0,this.orbit=0,this.orbitY=0,this.zoom=1,this.frame=0,this.drag=null,this.lastInteraction=-10,this.headlamps=!1,this.garageClock=0,this.garageSteer=0,this.lampsMoving=0,t.addEventListener("pointerdown",r=>{this.garage&&(this.fixed&&this.fixed!==4&&this.fixed<6&&this.setAngle(0,!0),this.drag=[r.clientX,r.clientY],t.setPointerCapture(r.pointerId))}),t.addEventListener("pointermove",r=>{if(this.drag){if(this.fixed>=6){const h=this.fixed===7?-1:1;this.orbit+=(r.clientX-this.drag[0])*.008*h,this.orbitY=rt(this.orbitY+(r.clientY-this.drag[1])*.006,-.59,.48)}else this.fixed===4?(this.orbit=rt(this.orbit+(r.clientX-this.drag[0])*.002,-.5,.5),this.orbitY=rt(this.orbitY+(r.clientY-this.drag[1])*.002,-.33,.32)):(this.orbit+=(r.clientX-this.drag[0])*.009,this.orbitY=rt(this.orbitY+(r.clientY-this.drag[1])*.007,-.23,.77));this.drag=[r.clientX,r.clientY],this.lastInteraction=performance.now()/1e3}}),t.addEventListener("lostpointercapture",()=>{this.drag=null}),t.addEventListener("wheel",r=>{this.garage&&(r.preventDefault(),this.zoom=rt(this.zoom+r.deltaY*82e-5,this.fixed>=6?.38:.74,1.37))},{passive:!1}),this.resize()}resize(t=this.preset||"high",o=null){this.preset=t,this.budget.reset(),this.share=1;let s=Cc(t,this.custom,this.strain);this.split&&(s=$a(s)),this.vr&&(s=Yn(s,t==="auto")),this.base=s;const n=s.effects;if(this.easeScenery(),this.vr)return this.quality=n,this.r.shadowMap.enabled=s.shadows!=="off",this.fitShadow();const a=o?.width??innerWidth,i=o?.height??innerHeight;this.quality=n,this.aspect=this.split?this.split.fit(Math.max(1,a),Math.max(1,i)):Math.max(1,a)/Math.max(1,i),this.r.setPixelRatio(this.pixelRatio=o?1:Math.min(window.devicePixelRatio,Math.sqrt(Pc[s.resolution]/(a*i)),s.resolution==="ultra"?2:1.6)),this.r.setSize(Math.max(1,a),Math.max(1,i),!1),this.cam.aspect=this.aspect,this.cam.updateProjectionMatrix(),this.title.dirty=!0,this.cockpit?.resize(this.aspect),this.r.shadowMap.enabled=s.shadows!=="off",this.fitShadow()}easeScenery(){this.vr?this.detail=Yn(this.base,this.preset==="auto",this.vr.strain):this.split?this.detail=$a(this.base,this.split.strain):this.detail=Ac(this.base,this.preset==="auto"?Math.min(2,this.strain):0)}scalePixels(t){t===this.share||this.vr||(this.share=t,this.r.setPixelRatio(this.pixelRatio*t))}get adapts(){return this.adaptive==="on"||this.adaptive!=="off"&&(this.preset==="auto"||this.quality!=="high")}fitPixels(t,o){if(this.vr||this.split||this.quality==="high")return;if(!this.adapts||o?.film)return this.scalePixels(1);const s=o&&!o.broadcast?this.budget.step:this.budget.observe(t,this.frameLimit,!0),n=innerWidth*this.pixelRatio,a=innerHeight*this.pixelRatio;this.scalePixels(pi(s,Math.max(n,a),Math.min(n,a)))}fitShadow(){const{sun:t,base:o}=this,s=Dc[o.shadows];if(!t||!s||t.shadow.mapSize.x===s)return;const{shadow:n}=t,{camera:a}=n;n.mapSize.setScalar(s),n.normalBias=1.04*(a.right-a.left)/s,n.map?.dispose(),n.map=null,this.frame=0}async setCar(t){if(this.car===t)return;const[o]=await Promise.all([this.fleet.load(t),this.ready]),[s,n]=o;this.ext?.root.removeFromParent(),this.ghost?.dispose(),this.ghost=null,this.title.exterior===this.ext&&(this.title.exterior=null,this.title.model=null),this.fleet.select(t,o),this.ext=s,this.cockpit=n,this.car=t,this.cockpit.scene.environment=this.env,this.cockpit.scene.environmentIntensity=.48,this.cockpit.resize(this.aspect),this.cockpit.setMirror(this.mirrors.centre.target.texture,this.mirrors.door.target.texture)}async setRival(t=null){if(this.rival?.car===t)return;const o=this.rivalTurn=(this.rivalTurn||0)+1;if(this.rival?.dispose(),this.rival=null,!t)return;const s=this.light?null:await t.exterior();o===this.rivalTurn&&(this.rival=new Ud(t,s,s||this.ext),this.scene&&this.rival.addTo(this.scene))}async setField(t=null){const o=this.fieldTurn=(this.fieldTurn||0)+1;if(this.field?.dispose(),this.field=null,!t)return;const s=new nu(t,{light:this.light||ce,own:this.ext,ownCar:this.car});if(await s.load(),o!==this.fieldTurn)return s.dispose();this.field=s,this.scene&&this.scene.add(s.root)}async setTraffic(t=!1){this.cityLibrary=t?await Ed():null,!t&&(this.city?.dispose(),this.city=null)}async setSplit(t=null,o=!1){if(this.split?.dispose(),this.split=null,t){const s=new ru(this,o);await s.load(t),this.split=s}this.resize()}async cover(){if(this.light){this.showroom(),this.garage=!1,this.ext.setFinish?.(),this.title.dirty=!0;return}this.garage=!1,this.r.extensions.has("EXT_color_buffer_float")&&(this.optics??=new Ra(this.r)),await this.title.show(this.r,this.ext,this.car,this.env,this.optics,this.quality)}drawCover(t){if(this.scalePixels(1),!this.light)return this.title.draw(this.r,this.aspect,t);if(!this.title.dirty&&!this.title.photo)return;const o=this.coverCam??=new We(26,1,.05,30),s=this.aspect,n=s>1.05,a=this.car.pickup?7.54:6.88;o.position.set(-5.09,1.52,-8.19),o.lookAt(0,.68,0),o.fov=2*Me.radToDeg(Math.atan(Math.max(n?a/s:5.54/s,3.98)/19.35)),o.setViewOffset(s,1,n?-.178*s:-.015*s,n?.032:-.11,s,1),this.studioFrame(o),this.title.dirty=this.title.photo=!1}still(){return new Md(!!this.optics&&this.quality==="high")}director(t){return new Fd(t,this.world)}preroll(t,o){this.frame=0,this.chaseHeading=null,this.spray.clear(),this.world.paths?.clear();const s=new jc(t),n=new _e,a=Math.max(o-ds*3,t.start,t.cuts.findLast(h=>h<=o)??0),i=!!this.optics&&this.quality==="high";let r=a;for(let h=a;h<=o;h=Math.min(o,h+(o-h>144?10:4))){const l=s.atTick(h);if(this.world.paths?.update(l.s,l.view),h>o-156&&(pe(n,l),this.spray.update(n,l,0,(h-r)/ds,this.r.domElement,this.cam,this.sunVector,i,this.quality)),h===o)break;r=h}this.spray.flecks.uniforms.drift.value.set(0,0,0)}prepareStudio(){if(!this.light)return this.workshopLight??=xl(this.studio).catch(t=>{console.warn("Using the neutral inspection lights",t)})}showroom(t=!1){this.garage=!0,(!t||this.fixed===8&&!this.car.estate&&!this.car.pickup)&&(this.panels=new cl,this.fixed=0,this.orbit=-.82,this.orbitY=.015,this.zoom=1,this.pan=0),t||(this.headlamps=!1),this.ext.setFinish?.(null,0,0,this.headlamps),this.lastInteraction=performance.now()/1e3,this.studio.add(this.ext.root),this.studio.userData.footprint.set(this.car.dynamics.track/2,this.car.dynamics.wheelbase/2),this.ext.root.visible=!0,this.ext.root.position.set(0,-.002,0),this.ext.root.rotation.set(0,0,0),this.big=this.car.dynamics.halfLength>2.7?this.measure():null,this.garageSteer=this.fixed?0:.12,this.ext.update({...this.garagePose,rainClock:void 0}),this.ext.update(this.garagePose),this.drawGarage(0)}measure(){const t=new mo,o=new mo;this.ext.root.updateWorldMatrix(!0,!0),this.ext.root.traverseVisible(a=>{!a.isMesh||[a.material].flat().some(i=>i.transparent)||(a.geometry.boundingBox||a.geometry.computeBoundingBox(),t.union(o.copy(a.geometry.boundingBox).applyMatrix4(a.matrixWorld)))});const{min:s,max:n}=t;return{tall:n.y,length:n.z-s.z,width:2*Math.max(n.x,-s.x),middle:(s.z+n.z)/2,tail:n.z}}get garagePose(){return{...this.panels.pose,steer:this.garageSteer,lights:this.headlamps,rainClock:this.garageClock,occupied:!1}}switchLamps(){this.ext.update(this.garagePose),this.headlamps=!this.headlamps,this.ext.setFinish?.(null,0,0,this.headlamps),this.ext.update(this.garagePose),this.lampsMoving=1}setAngle(t,o=!1){this.fixed=t,this.panels.select(t),this.pan=0,o||(this.orbit=[-.82,0,-Math.PI*.5,Math.PI,0,Math.PI-25.6979*Math.PI/180,2.52,Math.PI*.5,Math.PI+.248][t]),this.orbitY=o?-.145:0,this.zoom=1,this.lastInteraction=performance.now()/1e3,this.garageSteer=0,this.ext.update(this.garagePose),document.querySelectorAll(".angles button").forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.act==="angle:"+t)))}studioFrame(t){this.vr||(this.shineLamps(t),this.r.clear(),this.optics&&this.quality==="high"?this.optics.drawInterior(this.r,this.studio,t,!0):this.r.render(this.studio,t))}shineLamps(t){const o=!!this.garage&&this.headlamps;o&&this.lampShow?.car!==this.car.livery&&(this.lampShow?.dispose(),this.lampShow=new hl(this.studio,this.car)),this.lampShow?.update(this.ext.root,t,o&&fn(this.ext),this.fixed!==7)}serviceView(t){const o=this.fixed===6,s=this.serviceCamera??=new We(42,1,.022,30),n=this.orbit,a=this.panels.pose,i=a.open;this.ext.update({...t,...a,underside:!o,lights:this.headlamps,rainClock:this.garageClock,occupied:!1}),s.aspect=this.aspect;const r=Math.max(1,1.36/this.aspect),h=o?rt(1.075+this.orbitY,.46,1.53):rt(1.32+this.orbitY,.69,1.555),l=n-Math.PI,{rearEngine:c,pickup:f}=this.car,p=o?((c?1.67:1.88)+.76*(1-i))*r*this.zoom:Math.max(this.big?this.big.width*1.7:3.82,(this.big?this.big.length*1.75:f?7.88:7.27)/this.aspect)*this.zoom,d=p*Math.cos(h),u=o?new re(.029,f?.79:.711,(c?1.476:f?-1.587:-1.46)+this.pan):new re(.02,.261,(this.big?.middle??.052)+this.pan);s.position.set(Math.sin(n)*d,p*Math.sin(h)*(o?1:-1),-Math.cos(n)*d).add(u),s.up.set(0,1,0),o||s.up.set(Math.sin(l),0,-Math.cos(l)),s.lookAt(u),s.setViewOffset(this.aspect*1e3,1e3,(o?-27:this.aspect>1.3?-62:-38)*this.aspect,o?6:9,this.aspect*1e3,1e3),s.updateProjectionMatrix(),this.studioFrame(s)}cargoView(){const t=this.cargoCamera??=new We(42,1,.022,30),o=this.panels.pose,s=o.gate;this.ext.update(this.garagePose),t.aspect=this.aspect;const n=rt((1-this.zoom)*1.95,0,1)*s,a=this.car.pickup,i=this.orbit,r=a?rt(.61+.174*n+this.orbitY,.08,1.344):rt(.17+.084*n+this.orbitY,-.12,.555),h=(a?3.46+.085*s:3.69-.08*s)*Math.max(1,1.38/this.aspect)*this.zoom,l=h*Math.cos(r),c=a?new re(this.pan,.913-.146*n,1.442+.067*s):new re(this.pan,.978+.114*s-.298*n,1.726+.068*n);t.position.set(Math.sin(i)*l,h*Math.sin(r),-Math.cos(i)*l).add(c),t.lookAt(c),t.updateProjectionMatrix(),this.studioFrame(t)}drawGarage(t,o=null){if(this.vr)return;this.scalePixels(1),this.garageClock+=t,this.lampsMoving=Math.max(0,this.lampsMoving-t);const s=this.panels.advance(t,this.garageSound)||this.headlamps||this.lampsMoving>0,{key:n,rim:a,lift:i,photo:r,room:h,neutral:l}=this.studio.userData,c=this.fixed===6,f=this.fixed===7;if(this.studio.environmentIntensity=f?.36:c?.42:.653,n.position.set(...f?[-2,-3.6,.6]:c?[-1.8,4,1.3]:[-3,6,-3]),n.intensity=f?3.5:c?2.36:2.45,a.intensity=f?.43:c?1.35:3.64,i.visible=!f,this.studio.userData.service.visible=this.fixed===7,this.wall.visible=this.fixed>0&&this.fixed<4,h&&(i.visible=!1,h.visible=!f&&!this.wall.visible,this.studio.environment=h.visible?r:l,h.visible?(this.studio.environmentIntensity=c?.93:1.04,n.position.set(3.92,5.61,-2.36),n.intensity=c?2.16:1.88,a.position.set(-3.3,1.66,1.7),a.intensity=c?1.52:1.07):a.position.set(1,1,1.8)),this.fixed===8)return n.position.set(-2.12,1.79,4.3),n.intensity=1.58,a.intensity=.61,this.cargoView();if(this.fixed>=6)return this.serviceView(o);if(s&&this.ext.update(this.garagePose),this.fixed===5){const{big:x}=this,w=this.bootView??=Xn();Object.assign(w,Xn(),x&&{height:x.tall*.46,pan:x.tail-1.6,radius:x.tall*1.75,elevation:7,angle:30,roll:0});const b=this.cam;w.place(b,this.ext.root);const y=Math.min(1,this.aspect/.99)*(this.car.estate?.923:this.car.pickup?.845:this.car.rearEngine?1.04:1);b.fov=2*Math.atan(Math.tan(b.fov*Math.PI/360)*this.zoom/y)*180/Math.PI,b.aspect=this.aspect,b.updateProjectionMatrix(),this.studioFrame(b);return}if(this.fixed===4){const x=this.cockpit,w=this.inside??=new We(48,1,.022,6);w.position.set(...this.car.cabView??[.244,.152,.55]),w.rotation.set(-.468+this.orbitY,this.orbit,0,"YXZ"),w.fov=rt(2*Math.atan(.696/this.aspect)*180/Math.PI,43.5,78)*this.zoom,w.aspect=this.aspect,w.updateProjectionMatrix(),x.scene.environment=this.env,x.scene.environmentIntensity=.51,x.scene.background=this.env,x.scene.backgroundBlurriness=.026,x.scene.backgroundIntensity=.64,x.lightCabin?.(new re(-2,3,-2),2.13,new ht(16775666),1.58),x.update({steeringAngle:.274,shake:0,lights:this.headlamps,rainClock:this.garageClock}),x.mirror.visible=!1,x.outside&&(x.outside.visible=!1),this.r.clear(),this.optics&&this.quality==="high"?this.optics.drawInterior(this.r,x.scene,w):this.r.render(x.scene,w),x.mirror.visible=!0,x.outside&&(x.outside.visible=!0),x.scene.background=null;return}if(this.fixed){const x=this.car.pickup,{big:w}=this,b=this.fixed===2,y=w&&b?w.middle:0,M=w?w.length/2+3:6,k=(w?Math.max(w.tall*1.32,(b?w.length*1.16:w.width*1.2)/this.aspect):Math.max(x?2.54:2.35,(b?x?5.72:5.4:2.55)/this.aspect))*this.zoom,z=k*this.aspect*.5,C=this.ortho??=new fi;Object.assign(C,{left:-z,right:z,top:k*.5,bottom:-k*.5,near:.1,far:M*2+4}),C.position.set(Math.sin(this.orbit)*M,w?w.tall*.48:x?.768:.68,y-Math.cos(this.orbit)*M),C.lookAt(0,C.position.y,y),C.updateProjectionMatrix(),this.wall.quaternion.copy(C.quaternion),this.wall.position.set(-Math.sin(this.orbit)*(M-2),0,Math.cos(this.orbit)*(M-2));const{halfSpan:_,extent:S}=this.wall.material.uniforms;_.value=(b?this.car.dynamics.wheelbase:this.car.dynamics.track)*.5,S.value=b?w?w.length*.5:x?2.413:this.car.rearEngine?2.022:2.16:1.02,this.shineLamps(C),this.r.clear(),this.r.render(this.studio,C);return}!this.drag&&performance.now()/1e3-this.lastInteraction>4&&(this.orbit+=t*.1);const p=this.orbit,d=.19+this.orbitY,{big:u}=this,g=u?.middle??0,m=this.cam,v=(u?5.1+u.length*.85:this.car.pickup?8.405:this.car.rearEngine?7.41:7.8)*Math.max(1,1.53/this.aspect)*this.zoom;m.position.set(Math.sin(p)*v*Math.cos(d),.84+Math.sin(d)*v,g-Math.cos(p)*v*Math.cos(d)),m.fov=30,m.lookAt(0,u?u.tall*.42:this.car.pickup?.632:.55,g),m.updateProjectionMatrix(),this.studioFrame(m)}async race(t,o=di(t),s=()=>{}){s("files"),this.garage=!1,this.chaseHeading=null,this.frame=0,this.budget.reset(),this.preset==="auto"&&this.strain>2&&this.resize();const{textures:n}=this.base;if(this.track!==t||this.climate!==o||this.textures!==n){this.textures=n,this.climate=o,this.world?.dispose?.(),this.city?.dispose(),this.city=null,this.sun?.shadow.dispose(),this.crash?.dispose(),this.spray?.dispose(),this.drizzle?.dispose(),this.halos?.dispose();const i=this.scene=new Ke,r=t.id==="santa";i.fog=new jn(o.fog,o.density),i.background=i.fog.color;const[h,l,c,f,p,d,u]=await Promise.all([this.light?this.studio.environment:Ha(t.id),Y0(t),Hf(),r?Mh():null,zi(),t.id==="apuseni"?oh():null,t.layby?null:r1()]);s("world"),ce&&await new Promise(m=>setTimeout(m)),i.environment=h,this.cam.far=l?4600:1500,this.mirrorFar=l?4600:380,i.environmentIntensity=o.environment,this.cockpit.scene.environment=i.environment,this.cockpit.scene.environmentIntensity=.24,this.sun=fr(i),this.fitShadow(),this.sun.intensity=o.sun,this.sun.color.set(o.sunColor),this.sunVector=new re(...Eo(t));const g=i.children.find(m=>m.isHemisphereLight);g.layers.enable(pt),this.sun.layers.enable(pt),g.color.set(o.sky),g.groundColor.set(o.ground),g.intensity=o.bounce,this.r.extensions.has("EXT_color_buffer_float")&&(this.optics??=new Ra(this.r)),this.illumination=new dd(t,o,i,this.sun,g),this.world=tr(i,t,this.illumination.live,{survey:l,stones:c,wood:f,trees:p,yards:d,faces:u,textures:n}),this.track=t,this.aimSun=fd(this.sun,this.sunVector,this.world.shadowCentre),this.roadAhead=new re,s("pictures"),await this.world.ready,this.world.prepare(this.r),this.spray=new bi(i,o,this.car.dynamics),this.crash=new Pi(i,this.world),this.halos=null,this.drizzle=o.rain?new er(i,o,!1,t):null}(!this.halos||this.stageCar!==this.car)&&(this.halos?.dispose(),this.stageCar=this.car,this.world.fitLighting(this.car,this.ext.root),this.halos=new As(this.scene,this.car)),this.cockpit.scene.environment=this.scene.environment,this.cockpit.scene.environmentIntensity=.24,this.ext.prepareStage?.(),this.spray.clear(),this.scene.add(this.ext.root),this.ghost&&(this.ghost.root.visible=!1,this.scene.add(this.ghost.root)),this.rival?.addTo(this.scene),this.field&&this.scene.add(this.field.root),this.cityLibrary&&(this.city??=new Xd(this.cityLibrary,this.world,o,64,!ce),this.scene.add(this.city.root)),this.split?.prepare();const a=[this.scene.uuid,this.ext.root.uuid,this.quality,this.rival?.ghost.root.uuid,this.city?.root.uuid,this.field?.root.uuid,this.split?.second.ext.root.uuid].join();this.warmed!==a&&(this.warmed=a,s("shaders"),await this.warm())}async warm(){const{r:t,scene:o,cam:s}=this,n=this.cockpit.scene,i=!!this.optics&&this.quality==="high"?this.optics.sceneBuffer:null,r=t.getRenderTarget();t.setRenderTarget(i);const h=[t.compileAsync(o,s),t.compileAsync(n,this.cockpit.camera)];if(t.setRenderTarget(r),await Promise.all(h),ce||o!==this.scene)return;const l=[],c=[];for(const d of[o,n])d.traverse(u=>{u.visible||(l.push(u),u.visible=!0),u.frustumCulled&&(u.isMesh||u.isPoints||u.isLine)&&(c.push(u),u.frustumCulled=!1)});const f=new Gt;t.getScissor(f);const p=t.getScissorTest();try{i||(t.setScissor(0,0,1,1),t.setScissorTest(!0)),t.setRenderTarget(i),t.render(o,s),t.render(n,this.cockpit.camera)}finally{t.setRenderTarget(r),t.setScissor(f),t.setScissorTest(p);for(const d of l)d.visible=!1;for(const d of c)d.frustumCulled=!0}}draw(t,o,s,n=1,a=null,i=s,r=null,{duel:h=!1,rival:l=null}={}){const{vr:c}=this;if(c&&!c.live)return;this.fitPixels(i,a);const f=!!t.excursion;f&&(a?a.broadcast:!Hn)&&(o=2,a=null);const p=o===Uc,d=Ic(o),u=p!==this.lastShoulder||!Hn;this.wasFalling=f;const{track:g,yaw:m}=t,v=g.circuit?g.at(t.s):t.s,{cam:x,r:w,split:b}=this,y=c?.pane??b?.pane??w.domElement,M=this.ext.root,k=M.position;let z=pe(M,t),C=0;if(c){const{x:O,y:Y,z:J}=k;C=Fc(M,t,c.ahead),z={...z,x:z.x+k.x-O,y:z.y+k.y-Y,z:z.z+k.z-J}}r&&!this.ghost&&this.ext.silhouette&&(this.ghost=new _s(this.ext,this.car.dynamics),this.scene.add(this.ghost.root)),this.ghost?.update(t,!h&&(f||t.field)?null:r,h,d!==2),this.rival?.update(t,l,s,this.climate.wetness,d!==2);const _=z.heading+m+C,S=M.rotation.x,P=M.rotation.z,D=t.view;D.lapStart=t.s-v;const A=t.lights??!0,F=rt(t.speed/130,0,1),j=rt(t.rate*.063+.108*Math.atan2(t.v,Math.max(3,Math.abs(t.u))),-.106,.106)*n,L=t.impact*Math.sin(t.elapsed*76)*.067+(t.scrape||0)*Math.sin(t.elapsed*123)*.006,T=t.shake*.061+t.bump*Math.sin(t.elapsed*78)*.012,R=(L+t.heave*1.16+T)*n;M.visible=d!==0,this.roadAhead.set(k.x+Math.sin(_)*13,k.y,k.z-Math.cos(_)*13);const U=this.aimSun(this.roadAhead,!this.frame);if((this.chaseHeading==null||this.lastMode!==2||this.lastShot)&&(this.chaseHeading=_),d===2&&a)a.place(x,M,t,this.world,n);else if(f)Tc(x,t,this.world);else if(d===2){const O=Math.atan2(t.v,Math.max(3,Math.abs(t.u))),Y=Math.min(1,Math.hypot(t.u,t.v)/6),J=_+.59*O*Y;this.chaseHeading+=Math.atan2(Math.sin(J-this.chaseHeading),Math.cos(J-this.chaseHeading))*(1-Math.exp(-4.86*s));const st=this.chaseHeading,Z=this.car.chase.distance+F*.3,ft=g.sample(v-Z),ct=z.x-Math.sin(st)*Z,zt=z.z+Math.cos(st)*Z,gt=Math.cos(ft.heading),St=Math.sin(ft.heading),kt=(ct-ft.x)*gt+(zt-ft.z)*St,Mt=g.width*.5+.26,vt=t.field?0:rt(kt,-Mt,Mt)-kt,te=(kt+vt)*ft.bank,Bt=Lc(ct,ft.y,zt,this.car.chase.height+F*.18);if(x.position.set(ct+gt*vt,ft.y+te+Bt+R*.58,zt+St*vt),t.field){x.position.y=z.y+Bt+R*.58;const Tt=x.position.y;Rc(x.position,new re(z.x,z.y+.83,z.z),this.world,.65),x.position.y=Tt+this.steady.raise(x.position.y-Tt,s)}const ge=rt(_-st,-.42,.42)*.54,bt=st+ge,Ut=t.field?rt(t.field.grade*2.35,-.73,.45):z.slope*3.4;x.lookAt(z.x+Math.sin(bt)*3.4,z.y+(this.car.chase.aim??1.13)+Ut+F*.11,z.z-Math.cos(bt)*3.4),x.rotateZ((P*.23-D.roll*.24+L*.074)*n),x.fov=45+F*6}else{const O=d===1,{origin:Y,rail:J}=Bc(t.spec.loads?.key),st=O?new re(...this.car.hood.eye):new re(...Y);O||(p?st.set(st.x+J.x,st.y+J.y,st.z+J.z):st.x+=.02),x.position.copy(st.applyQuaternion(M.quaternion).add(k)),x.position.y+=R;const Z=O?this.car.hood.tilt:p?J.pitch:.048;x.rotation.set(S-Z+D.pitch*(O||p?.88:.51)*n+R*.28,-_-(O?0:p?J.yaw:j)+T*.087*t.bumpSide*n,P-D.roll*(O||p?.91:.64)*n,"YXZ"),f&&x.quaternion.copy(M.quaternion).multiply(cu.setFromEuler(lu.set(-Z,O||!p?0:-J.yaw,0))),x.fov=p?J.fov:(O?62:58)+F*3}!a&&x.aspect<1.05&&(x.fov+=Math.min(26,38*(1.05-x.aspect))),this.field?.update(t,s,this.climate,d),this.city?.update(t.traffic,x,D.rainClock),a?this.steady.forget():this.steady.follow(x,k,f?"falling":t.field?"verge":"road",o,s),x.updateProjectionMatrix();const B=a?.film;B?a.expose(x,M,t,D,w.domElement):a&&mi(x,a);const I=this.illumination.sample(v,D.rainClock);D.rearCabin=!!a?.rearCabin;const{reflections:q}=this.detail??={reflections:this.quality},G=A&&fn(this.ext);this.world.update(v,b?.follower?0:s,x,this.detail,M,D,d,G);let E=null;(M.visible||p&&this.quality!=="low")&&this.probe&&(E=this.probe.capture(w,this.scene,this.world,k,q,!this.frame||u||d!==this.lastMode));const V=d?0:this.mirrors.pass(this.frame,q,u||this.lastMode!==d);if((M.visible||V)&&this.probe){const O=.21+.86*D.film.rear;this.ext.setFinish?.(E,this.climate.wetness,O,A,D.cover)}this.ext.update(D,!!V),this.crash?.update(t,M,B?a.ray.time:0),this.drizzle?.update(x,s,this.quality,w,M,t,G,B?a.ray:null,a?.broadcast,this.world.lamps),(b||c)&&this.drizzle?.uniforms.screen.value.set(y.width,y.height),this.halos?.update(M,x,this.climate.wetness,D,d,A&&fn(this.ext)),b?.aside(x);const W=!!this.optics&&this.quality==="high";if(this.spray?.update(M,t,d,s,y,x,this.sunVector,W,this.quality),this.spray){const O=this.spray.flecks;O.uniforms.shutter.value=B?.0025:.0128,B&&(O.uniforms.seconds.value+=a.ray.time)}const H=this.adapts&&!B?this.budget.step:0;if(!f&&Math.abs(t.offset)<g.width*.5+4&&this.world.reflect(w,x,v,q,M,H,d===2),w.shadowMap.autoUpdate=U||d!==0||this.lastMode!==d,W){(u||d!==this.lastMode)&&this.budget.restart();const O=this.adapts&&(!a||a.broadcast)?this.budget.observe(i,this.frameLimit):0;this.preset==="auto"&&this.budget.short>2&&this.strain<3&&(this.budget.short=0,this.strain++,this.easeScenery(),this.onStrain?.(this.strain));const Y=!d&&this.cropCabin!==!1&&!t.spec.fullScreen&&t.spec.loads?.key!=="renault4"?Bl(p,this.aspect,j):null;this.optics.draw(w,this.scene,x,this.sun,I,{vehicle:t,mode:d,focus:a?.focus||0,aperture:a?.aperture,car:d?M:null,dt:s,blur:this.blur,band:Y,level:O,reset:!!B||!this.frame||u||a!==this.lastShot,film:B}),this.spray.draw(w,x,this.optics.frames.before.texture),B&&B.add(w,x)}else c?c.road(d,p,x.layers.mask):(w.clear(),w.render(this.scene,x));if(w.shadowMap.autoUpdate=!0,!d){if(V&&this.mirrors.capture(w,this.scene,this.world,this.ext,V,this.mirrorFar),this.cockpit.lightCabin){const O=g.id==="santa",Y=I,J=this.sunVector.clone().applyQuaternion(M.quaternion.clone().invert()),st=D.cover||0;this.cockpit.lightCabin(J,Y.sun*.89*(1-.88*st),this.sun.color,Y.bounce*(O?.87:1.04)*(1-.69*st),{car:M,climate:Y,reflection:E,shadow:w.shadowMap.enabled?this.sun.shadow:null}),this.cockpit.scene.environmentRotation.y=_}this.cockpit.update({...D,track:g,s:v,shoulder:p,occupied:p||this.hands!==!1,aspect:c?16/9:this.aspect,shake:n,lateral:t.ay,forward:t.ax,shakeSpeed:t.shake,look:j,background:this.quality==="high"?this.optics?.frames.before:null}),c?c.cabin():this.optics&&this.quality==="high"?this.optics.drawInterior(w,this.cockpit.scene,this.cockpit.camera):(w.clearDepth(),w.render(this.cockpit.scene,this.cockpit.camera))}this.lastShoulder=p,this.lastMode=d,this.lastShot=a,this.frame++}}export{mu as RallyRenderer};
