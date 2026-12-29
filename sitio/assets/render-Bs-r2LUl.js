import{P as Ge,W as Le,H as se,S as Yt,Q as ue,E as As,c as pe,G as $t,a as un,V as Z,b as Za,A as Ie,d as At,e as mt,B as Ae,M as st,f as ae,g as Bt,D as rr,F as fs,h as we,L as Qa,i as Pt,j as Ve,k as Ot,R as Ja,T as xo,l as ti,m as ei,n as te,o as oi,p as ie,q as si,r as Cn,s as Mt,I as Zt,C as vt,t as Qt,O as cr,u as yt,v as Gt,w as _t,x as ni,y as ct,z as et,J as _e,K as lt,N as lr,U as fr,X as Se,Y as Qe,Z as hr,_ as gt,$ as dr,a0 as nt,a1 as ur,a2 as pr,a3 as at,a4 as H,a5 as Ct,a6 as ot,a7 as ft,a8 as mr,a9 as gr,aa as xr,ab as Pn,ac as Wo,ad as Ts,ae as vr,af as br,ag as Jt,ah as Je,ai as Oo,aj as Dn,ak as dt,al as St,am as yr,an as An,ao as X,ap as W,aq as Q,ar as pt,as as Ue,at as qe,au as wr,av as Mr,aw as ai,ax as kr,ay as zr,az as Sr,aA as _r,aB as Cr,aC as Io,aD as Pr,aE as Dr,aF as js,aG as Ar,aH as Vo,aI as Tr,aJ as pn,aK as jr,aL as Lr,aM as Fr,aN as ii,aO as Bo,aP as Rr,aQ as Br,aR as Ur,aS as qr,aT as Nr,aU as ps,aV as Ir,aW as Vr,aX as Er,aY as Wr,aZ as mn,a_ as ke,a$ as fe,b0 as Or,b1 as Gr,b2 as $r,b3 as Yr,b4 as Hr,b5 as Xr,b6 as Kr,b7 as Zr,b8 as Ke,b9 as ve,ba as Gn,bb as Qr,bc as ri,bd as vo,be as ci,bf as Jr,bg as tc,bh as ec,bi as oc,bj as li,bk as sc,bl as Tn,bm as ms,bn as fi,bo as nc,bp as jn,bq as ac,br as $n,bs as Yn,bt as ic,bu as hi,bv as Nt,bw as rc,bx as cc,by as lc,bz as di,bA as fc,bB as hc,bC as dc,bD as gs,bE as uc,bF as pc,bG as mc,bH as gc,bI as ui,bJ as pi,bK as xc,bL as vc,bM as bc,bN as yc,bO as wc,bP as Mc,bQ as kc,bR as zc,bS as Sc,bT as Hn,bU as _c,bV as Cc,bW as Pc,bX as Dc,bY as Xn,bZ as Kn,b_ as Ac,b$ as Tc,c0 as jc,c1 as Lc,c2 as Fc,c3 as Rc,c4 as Bc,c5 as Uc}from"./index-BOW3qyIV.js";import{m as qc,S as mi}from"./weather-DOfGEBU8.js";import{l as ho,p as gi,u as Nc,a as Ic,d as Vc,t as Ec,i as xi,b as Wc}from"./survey-z7h2Y3I-.js";function Zn([e,t],o){function s(n){if(n.geometry&&o(n.geometry),!!n.material)for(const a of Array.isArray(n.material)?n.material:[n.material]){o(a);for(const[i,r]of Object.entries(a))r?.isTexture&&!r.isRenderTargetTexture&&i!=="envMap"&&o(r)}}e.root.traverse(s),t.scene.traverse(s)}class Oc{constructor(t=3){this.limit=Math.max(1,t),this.models=new Map}async load(t){return this.models.get(t)??Promise.all([t.exterior(),t.cockpit()])}select(t,o){const s=this.models;if(s.delete(t),s.set(t,o),s.size<=this.limit)return;const n=s.keys().next().value,a=new Set;Zn(s.get(n),i=>a.add(i)),s.delete(n);for(const i of s.values())Zn(i,r=>a.delete(r));for(const i of a)i.dispose()}}class Qn{constructor(t,o,s){this.defaultSize=[t,o],this.eye=new Ge(12,t/o,.055,380),this.target=new Le(t,o,s?{type:se}:{colorSpace:Yt}),this.target.texture.name="Driving mirror",this.ray=new ue,this.angles=new As(0,0,0,"YXZ")}aim(t,{point:o,down:s,out:n=0,fov:a,aspect:i,pixels:r=this.defaultSize},h){const l=this.eye,[f,c]=r,p=i??f/c;(this.target.width!==f||this.target.height!==c)&&this.target.setSize(f,c),(l.fov!==a||l.far!==h||l.aspect!==p)&&(l.aspect=p,l.far=h,l.fov=a,l.updateProjectionMatrix()),l.position.fromArray(o).applyMatrix4(t.matrixWorld),t.getWorldQuaternion(l.quaternion),this.ray.setFromEuler(this.angles.set(-s,Math.PI-n,0)),l.quaternion.multiply(this.ray)}render(t,o){t.setRenderTarget(this.target),t.clear(),t.render(o,this.eye)}}class Gc{constructor(t){this.centre=new Qn(456,120,t),this.door=new Qn(224,128,t)}pass(t,o,s){if(s||t===0)return 3;const n=o==="high"?3:o==="medium"?5:o==="minimum"?12:8,a=t%n;return a===0?1:a===Math.floor(n/2)?2:0}capture(t,o,s,n,a,i){const{root:r,mirrors:h}=n;if(!a||!h)return;const{frame:l,centre:f,door:c}=h,p=r.visible,d=t.shadowMap.autoUpdate,u=t.getRenderTarget();try{t.shadowMap.autoUpdate=!1,s.rearView(!0),r.visible=!0,l.updateWorldMatrix(!0,!1),a&1&&(this.centre.aim(l,f,i),this.centre.render(t,o)),a&2&&(this.door.aim(l,c,i),this.door.render(t,o))}finally{s.rearView(!1),r.visible=p,t.shadowMap.autoUpdate=d,t.setRenderTarget(u)}}dispose(){this.centre.target.dispose(),this.door.target.dispose()}}class Jn{constructor(t,o,s){this.name=t,this.rise=o,this.fall=s,this.up=!1,this.phase=0,this.delay=null}advance(t,o){if(this.up){if(this.phase===1)return!1;this.delay===null&&(o?.("lift"+this.name),this.delay=.075);const s=Math.min(this.delay,t);this.delay-=s,this.phase=Math.min(1,this.phase+(t-s)/this.rise)}else{if(!this.phase)return this.delay=null,!1;this.phase=Math.max(0,this.phase-t/this.fall),this.phase||(this.delay=null,o?.("shut"+this.name))}return!0}get opening(){return this.phase*(2-this.phase)}}class $c{constructor(){this.hatch=new Jn("Hatch",1.02,.58),this.bonnet=new Jn("Bonnet",.83,.47),this.active=null}select(t){const o=t===8?this.hatch:t===6?this.bonnet:null;this.active!==o&&(this.active&&(this.active.up=!1),this.active=o,o&&(o.up=!0))}toggle(){this.active&&(this.active.up=!this.active.up)}advance(t,o){if(!(t>0))return!1;const s=this.bonnet.advance(t,o),n=this.hatch.advance(t,o);return s||n}get pose(){return{gate:this.hatch.opening,open:this.bonnet.opening,inspection:this.hatch.up||this.hatch.phase>0}}}function Yc([e,t,o]){const s=new At({transparent:!0,depthWrite:!1,blending:Ie,uniforms:{head:{value:new Z(Math.abs(e),t,o)},bulbs:{value:new mt(1,1)},illumination:{value:0},driver:{value:new Z}},vertexShader:`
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
    `}),n=new Ae(3.58,1.61,4.15).translate(0,t-.108,o-1.947);return new st(n,s)}class Ls{constructor(t,o){this.flares=[];const s=this.map=pe(128,128,a=>{const i=a.createRadialGradient(64,64,0,64,64,64);for(const[r,h]of[[0,1],[.061,.86],[.14,.54],[.25,.24],[.53,.054],[1,0]])i.addColorStop(r,"rgba(255,255,255,"+h+")");a.fillStyle=i,a.fillRect(0,0,128,128)},!1),n=a=>new Za({map:s,color:a,opacity:.38,depthWrite:!1,transparent:!0,blending:Ie});this.front=n(o.lampGlow?.colour??16770734),this.strength=o.lampGlow?.strength??1,this.stop=n(16717834),this.rear=n(16720401),this.group=new $t,this.shaft=Yc(o.headlights?.[0]||[.53,.61,-2.012]),this.shaft.layers.set(3),this.group.add(this.shaft);for(const[a,i,r]of o.headlights||[]){const h=new un(this.front);h.scale.set(1.08,.75,1),this.flares.push({glow:h,source:new Z(a,i,r)}),this.group.add(h)}for(const a of[-1,1])for(const i of[!1,!0]){const r=new un(i?this.stop:this.rear);r.scale.set(i?.52:.41,i?.397:.32,1);const[h,l,f]=o.rearLights?.[i?"stop":"tail"]||[.589,.599,2.178];this.flares.push({glow:r,source:new Z(a*h,l,f)}),this.group.add(r)}t.add(this.group)}update(t,o,s,n,a,i=!0){const r=this.group;if(r.visible=a===2||a===3,!r.visible)return;o.layers.enable(3),r.position.copy(t.position),r.quaternion.copy(t.quaternion),r.translateY(.442+(n.heave||0)),r.rotateX(n.pitch||0),r.rotateZ(-(n.roll||0)),r.translateY(-.442),r.updateMatrixWorld(!0);const h=this.shaft.material.uniforms,l=r.worldToLocal(h.driver.value.copy(o.position)),f=n.condition?.lamps||0;h.bulbs.value.set(f&1?0:1,f&2?0:1);for(const{glow:p,source:d}of this.flares)p.visible=!(f&(d.x<0?1:2)*(d.z<0?1:4)),p.position.copy(l).sub(d).setLength(.087).add(d);const c=-l.z/Math.max(.05,l.length());this.shaft.visible=i&&(f&3)!==3&&c>.04&&s>.02,h.illumination.value=.32*s*Math.min(1,c*1.4),this.front.opacity=i?Math.max(0,c)*(.22+.28*s)*this.strength:0,this.rear.opacity=i?.265*Math.max(0,-c):0,this.stop.opacity=Math.min(1,(n.brake||0)*2.7)*.81*Math.max(0,-c)}dispose(){this.map.dispose(),this.rear.dispose(),this.front.dispose(),this.stop.dispose(),this.shaft.geometry.dispose(),this.shaft.material.dispose(),this.group.removeFromParent()}}const Hc={};class Xc{constructor(t,o){this.car=o.livery,this.halos=new Ls(t,o),this.halos.strength*=2.2;const s=this.map=pe(128,256,(a,i,r)=>{for(let h=0;h<r;h++){const l=h/(r-1),f=i*(.16+.32*l),c=Math.min(1,l/.13),p=(1-l)**1.7,d=a.createLinearGradient(i/2-f,0,i/2+f,0);for(let u=0;u<=8;u++){const m=u/4-1,g=c*p*Math.exp(-3.2*m*m)*(1-m**8);d.addColorStop(u/8,`rgba(255,255,255,${g.toFixed(3)})`)}a.fillStyle=d,a.fillRect(0,h,i,1)}},!1);this.material=new ae({map:s,color:o.lampGlow?.colour??16770734,opacity:.75,transparent:!0,depthWrite:!1,blending:Ie,fog:!1}),this.shape=new Bt(1,1).rotateX(-Math.PI/2),this.pools=new $t,this.pools.name="Light on the floor";const n=(o.headlights||[]).reduce((a,i)=>Math.abs(i[0])>Math.abs(a?.[0]||0)?i:a,null);if(n)for(const a of[-1,1]){const i=new st(this.shape,this.material);i.scale.set(2.3,1,3.1),i.rotation.y=Math.PI,i.position.set(a*Math.abs(n[0]),.006,n[2]-1.62),this.pools.add(i)}t.add(this.pools)}update(t,o,s,n=!0){this.pools.visible=s&&n,s?this.halos.update(t,o,0,Hc,2,!0):this.halos.group.visible=!1}dispose(){this.halos.dispose(),this.map.dispose(),this.material.dispose(),this.shape.dispose(),this.pools.removeFromParent()}}class Kc extends rr{constructor(t){super(t),this.type=se}parse(t){const i=function(z,C){switch(z){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(C||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(C||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(C||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(C||""))}},c=function(z,C,S){C=C||1024;let P=z.pos,A=-1,D=0,L="",T=String.fromCharCode.apply(null,new Uint16Array(z.subarray(P,P+128)));for(;0>(A=T.indexOf(`
`))&&D<C&&P<z.byteLength;)L+=T,D+=T.length,P+=128,T+=String.fromCharCode.apply(null,new Uint16Array(z.subarray(P,P+128)));return-1<A?(z.pos+=D+A+1,L+T.slice(0,A)):!1},p=function(z){const C=/^#\?(\S+)/,S=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,_=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*FORMAT=(\S+)\s*$/,A=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,D={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let L,T;for((z.pos>=z.byteLength||!(L=c(z)))&&i(1,"no header found"),(T=L.match(C))||i(3,"bad initial token"),D.valid|=1,D.programtype=T[1],D.string+=L+`
`;L=c(z),L!==!1;){if(D.string+=L+`
`,L.charAt(0)==="#"){D.comments+=L+`
`;continue}if((T=L.match(S))&&(D.gamma=parseFloat(T[1])),(T=L.match(_))&&(D.exposure=parseFloat(T[1])),(T=L.match(P))&&(D.valid|=2,D.format=T[1]),(T=L.match(A))&&(D.valid|=4,D.height=parseInt(T[1],10),D.width=parseInt(T[2],10)),D.valid&2&&D.valid&4)break}return D.valid&2||i(3,"missing format specifier"),D.valid&4||i(3,"missing image size specifier"),D},d=function(z,C,S){const _=C;if(_<8||_>32767||z[0]!==2||z[1]!==2||z[2]&128)return new Uint8Array(z);_!==(z[2]<<8|z[3])&&i(3,"wrong scanline width");const P=new Uint8Array(4*C*S);P.length||i(4,"unable to allocate buffer space");let A=0,D=0;const L=4*_,T=new Uint8Array(4),R=new Uint8Array(L);let j=S;for(;j>0&&D<z.byteLength;){D+4>z.byteLength&&i(1),T[0]=z[D++],T[1]=z[D++],T[2]=z[D++],T[3]=z[D++],(T[0]!=2||T[1]!=2||(T[2]<<8|T[3])!=_)&&i(3,"bad rgbe scanline format");let F=0,U;for(;F<L&&D<z.byteLength;){U=z[D++];const q=U>128;if(q&&(U-=128),(U===0||F+U>L)&&i(3,"bad scanline data"),q){const N=z[D++];for(let G=0;G<U;G++)R[F++]=N}else R.set(z.subarray(D,D+U),F),F+=U,D+=U}const B=_;for(let q=0;q<B;q++){let N=0;P[A]=R[q+N],N+=_,P[A+1]=R[q+N],N+=_,P[A+2]=R[q+N],N+=_,P[A+3]=R[q+N],A+=4}j--}return P},u=function(z,C,S,_){const P=z[C+3],A=Math.pow(2,P-128)/255;S[_+0]=z[C+0]*A,S[_+1]=z[C+1]*A,S[_+2]=z[C+2]*A,S[_+3]=1},m=function(z,C,S,_){const P=z[C+3],A=Math.pow(2,P-128)/255;S[_+0]=we.toHalfFloat(Math.min(z[C+0]*A,65504)),S[_+1]=we.toHalfFloat(Math.min(z[C+1]*A,65504)),S[_+2]=we.toHalfFloat(Math.min(z[C+2]*A,65504)),S[_+3]=we.toHalfFloat(1)},g=new Uint8Array(t);g.pos=0;const v=p(g),x=v.width,w=v.height,y=d(g.subarray(g.pos),x,w);let b,k,M;switch(this.type){case fs:M=y.length/4;const z=new Float32Array(M*4);for(let S=0;S<M;S++)u(y,S*4,z,S*4);b=z,k=fs;break;case se:M=y.length/4;const C=new Uint16Array(M*4);for(let S=0;S<M;S++)m(y,S*4,C,S*4);b=C,k=se;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:x,height:w,data:b,header:v.string,gamma:v.gamma,exposure:v.exposure,type:k}}setDataType(t){return this.type=t,this}load(t,o,s,n){function a(i,r){switch(i.type){case fs:case se:i.colorSpace=Qa,i.minFilter=Pt,i.magFilter=Pt,i.generateMipmaps=!1,i.flipY=!0;break}o&&o(i,r)}return super.load(t,a,s,n)}}async function vi(e){const t=await Ve(e,"Lighting map could not be loaded"),{data:o,width:s,height:n,type:a}=new Kc().parse(t),i=new Ot(o,s,n,Ja,a);return i.colorSpace=Qa,i.minFilter=i.magFilter=Pt,i.flipY=!0,i.needsUpdate=!0,i}const bi=`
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
`;function Zc(e){const t=new st(new si(5,32,20),new At({uniforms:{workshop:{value:e}},depthWrite:!1,side:Cn,vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w;
      }
    `,fragmentShader:bi+`
      varying vec3 direction;
      void main(){
        gl_FragColor=vec4(room(normalize(direction)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}));return t.frustumCulled=!1,t.renderOrder=-10,t.name="Workshop walls",t}const Qc=`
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
`;function Jc(e,t,o,s){const n=new Mt({name:"Worn workshop floor",color:6711142,fog:!1,map:t,normalMap:o,normalScale:new mt(.29,.29),metalness:.09,roughness:.7});n.onBeforeCompile=i=>{i.uniforms.axles={value:s},i.uniforms.workshop={value:e},i.vertexShader=`varying vec3 here;
`+i.vertexShader.replace("#include <begin_vertex>",`
      here=(modelMatrix*vec4(position,1.)).xyz;
      #include <begin_vertex>
    `),i.fragmentShader=bi+`varying vec3 here;uniform vec2 axles;
`+i.fragmentShader.replace("#include <shadowmap_pars_fragment>",Qc).replace("#include <map_fragment>",`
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
      `)};const a=new st(new Bt(19,19),n);return a.rotation.x=-Math.PI*.5,a.receiveShadow=!0,a}function tl(e){const{width:t,data:o}=e.image,s=new Uint16Array(t*4),n=Math.round(t*.38)*4;for(let a=0;a<o.length;a+=s.length)s.set(o.subarray(a,a+s.length)),o.set(s.subarray(n),a),o.set(s.subarray(0,n),a+s.length-n);for(let a=0;a<o.length;a+=4){const i=we.fromHalfFloat(o[a+1]),r=i>1.55?Math.pow(1.55/i,.825):1;for(let h=0;h<3;h++){const l=we.fromHalfFloat(o[a+h]);o[a+h]=we.toHalfFloat(Math.min(128,l*r*(h===0?.81:h===2?1.27:1.02)))}}e.mapping=oi,e.wrapS=te,e.generateMipmaps=!0,e.minFilter=ie,e.needsUpdate=!0}async function el(e){const t=new xo(new ti().setURLModifier(ei)),[o,s,n]=await Promise.all([vi("/env/workshop.hdr"),t.loadAsync("/ground/concrete_layers_diff.webp"),t.loadAsync("/ground/concrete_layers_nor_gl.webp")]);tl(o),s.colorSpace=Yt;for(const h of[s,n])h.wrapS=h.wrapT=te,h.repeat.setScalar(19/4.2),h.anisotropy=6;const{lift:a,footprint:i}=e.userData,r=new $t;r.add(Zc(o),Jc(o,s,n,i)),e.add(r),e.userData.room=r,e.userData.photo=o,e.userData.neutral=e.environment,a.visible=!1}function ol(e){const t=e?[[-.93,.23],[-.75,-.72],[.29,-.86],[.97,-.15],[.77,.013],[.63,.69],[-.39,.94]]:[[-.92,.25],[-.64,-.67],[.13,-.94],[.78,-.57],[.99,.23],[.48,.78],[-.54,.67]],o=(l,f,c,p)=>t.map(([d,u],m)=>[d*l+c,f+.13*Math.sin(m*3.47)+d*.086+u*.072,u*l+p]),s=o(e?.91:.672,.83,.051,.035),n=o(1,.17,0,0),a=o(e?.923:.797,-.81,-.043,.014),i=[],r=(l,f,c)=>i.push(...l,...f,...c);for(let l=0;l<t.length;l++){const f=(l+1)%t.length;r([0,1.02,0],s[f],s[l]),r([0,-.94,0],a[l],a[f]);for(const[c,p]of[[s,n],[n,a]])r(c[l],c[f],p[l]),r(p[l],c[f],p[f])}const h=new Gt;return h.setAttribute("position",new yt(i,3)),h.computeVertexNormals(),h}function sl(){const e=new cr(1),t=e.attributes.position,o=[];for(let s=0;s<t.count;s++){const n=t.getX(s);t.setX(s,n>.9?.18:n<-.9?-1:0),o.push(...n>.9?[10,6.12,2.4]:n<-.9?[.38,.014,.002]:[5.46,1.48,.12])}return e.setAttribute("color",new yt(o,3)),e}function nl(e){e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec4 chipCentre=modelViewMatrix*instanceMatrix[3];
    float distanceToLens=-chipCentre.z;
    transformed*=smoothstep(.095,.92,distanceToLens);
  `)}function Bs(e,t,o){const s=t==="spark",n=t==="glass",a=s?new ae({vertexColors:!0,transparent:!0,blending:Ie,depthWrite:!1,toneMapped:!1}):n?new Mt({roughness:.146,metalness:.39,envMapIntensity:1.75,transparent:!0,opacity:.718,depthWrite:!1,flatShading:!0}):new Mt({roughness:.72,metalness:.075,flatShading:!0});a.onBeforeCompile=nl,a.customProgramCacheKey=()=>"chip-focus-1";const i=new Zt(s?sl():ol(n),a,o);return i.name=s?"Hot metal flakes":n?"Lens splinters":"Road debris",i.frustumCulled=!1,i.visible=!1,i.receiveShadow=!s,s||(i.setColorAt(0,new vt),i.instanceColor.setUsage(Qt)),(n||s)&&(i.renderOrder=s?5:3),i.instanceMatrix.setUsage(Qt),e.add(i),i}const xs=16,ta=()=>Array.from({length:xs},()=>new _t),Ln=`
  uniform vec4 contactPoint[${xs}];
  uniform vec4 motion[${xs}];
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
`,Fn=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
`;function Rn(e,t,o,s,n,a){const i=new ni;i.setIndex(t.index);for(const[h,l]of Object.entries(t.attributes))i.setAttribute(h,l);i.instanceCount=0;const r=new st(i,new At({uniforms:o,transparent:!0,side:ct,depthWrite:!1,forceSinglePass:!0,vertexShader:n,fragmentShader:`
      varying vec2 coord;
      varying float opacity;
      varying float light;
      uniform sampler2D turbulence;
      ${a}`}));return r.frustumCulled=!1,r.visible=!1,r.name=s,r.renderOrder=3,e.add(r),r}function al(e,t){const o=new Bt(1,1,142,8);return Rn(e,o,t,"Water displaced by bodywork",Ln+`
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
    ${Fn}
  }`)}function yi(e,t){const o=[],s=[],n=[],a=et(t);for(let r=0;r<e;r++){const h=a(),l=a(),f=a(),c=a(),p=o.length/3;for(const[d,u]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.push(d,u,0),s.push(h,l,f,c);n.push(p,p+1,p+2,p,p+2,p+3)}const i=new Gt;return i.setAttribute("position",new yt(o,3)),i.setAttribute("launch",new yt(s,4)),i.setIndex(n),i}function il(e,t){return Rn(e,yi(288,801),t,"Aerated jets",`
    attribute vec4 launch;
    varying float seedOffset;`+Ln+`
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
      ${Fn}
    }`)}function rl(e,t){return Rn(e,yi(1352,641),t,"River droplets","attribute vec4 launch;"+Ln+`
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
    ${Fn}
  }`)}class cl{constructor(t,o){this.points=ta(),this.motion=ta();const s={turbulence:{value:o},contactPoint:{value:this.points},motion:{value:this.motion}};this.layers=[al(t,s),il(t,s),rl(t,s)]}update(t,o){let s=0;if(t)for(let n=t.length-1;n>=0&&s<xs;n--){const a=t[n],i=o-a.at;i<0||i>1.48||(this.points[s].set(a.x,a.y,a.z,i),this.motion[s].set(a.vx,a.vz,Math.max(0,-a.vy),a.strength),s++)}for(const n of this.layers)n.visible=s>0,n.geometry.instanceCount=s}dispose(){for(const t of this.layers)t.removeFromParent(),t.geometry.dispose(),t.material.dispose()}}const he=Z,fo=9.81,ll=[8484723,13748150,3485997,6118745],fl=[4995626,9598043,5523254,3288101],hl=[16766846,16771462,12355911,9789479],dl=[13945261,15328218,11736588,3684145],ul=[16766106,9728850,12095586,7951157],pl=[15859706,12180443,13816003,8429989],ml=[6358529,14100486,10424324,16746529],So=e=>e()*2-1;function gl(e,t,o,s,n){const a=[];let i=0,r=e.clone(),h=t.clone();for(let l=0;l<4;l++){const f={start:i,p:r.clone(),u:h.clone()};a.push(f);let c=.004;for(;i+c<o;){const p=r.x+h.x*c,d=r.z+h.z*c,u=s(p,d)+.01,m=r.y+(h.y-fo*.5*c)*c;if(m<=u&&h.y<fo*c){c=Math.max(.001,c-(m-u)/(h.y-fo*c)),r.addScaledVector(h,c),r.y=s(r.x,r.z)+.01,i+=c,h.y=(fo*c-h.y)*n,h.x*=.54,h.z*=.54;break}c+=lt((m-u)*.064,.023,.14)}if(i===f.start)break;if(l===3||h.y<.34){a.push({start:i,p:r.clone(),u:new he,rest:!0});break}}return a}function xl(e,t){const o=new _e;Se(o,e,t);const s=new he(e.x,e.y,e.z).applyQuaternion(o.quaternion).add(o.position),n=new he(e.nx,e.ny,e.nz).applyQuaternion(o.quaternion),a=new he(e.v||0,0,-e.u).applyQuaternion(o.quaternion);return e.point&&(s.copy(e.point),e.point.normal&&n.copy(e.point.normal),e.point.velocity&&a.copy(e.point.velocity)),{origin:s,change:n,v:a,frame:o}}function vl(e,t,o){const{origin:s,change:n,v:a}=xl(e,t),i=t.sample(e.s),r=Math.sin(i.heading),h=-Math.cos(i.heading),l=(x,w)=>{const y=x-i.x,b=w-i.z,k=b*r-y*h;return o&&(e.point?.outside||Math.abs(k)>t.width*.5+.63)?o(x,w):i.y+i.slope*(y*r+b*h)+i.bank*k},f=et(13141*e.id+Math.round(e.at*120)),c=e.material==="bale",p=e.material==="post",d=e.material==="wood"||e.material==="tree"||e.material==="timber"||c,u=e.material==="steel"||e.material==="sign",m=e.glass,g=[],v=Math.max(0,Math.floor(e.stress*30+(e.breakaway?p?6:c?52:34:0)+(m?25:0)+e.delta));for(let x=0;x<Math.min(v,95);x++){const w=m&&x<25,y=!w&&u&&f()<.52,b=w?e.z<0?pl:ml:u?ll:c?hl:p?dl:d?ul:fl,k=new vt(b[Math.floor(f()*b.length)]),M=.007+(y?.006:w?.027:d?.097:.043)*f()**2,z=new he(M*(d?1.95:1),M*(.15+f()*.32),M*(.34+f()*.47));w?z.set(M,8e-4+M*.034,M*.64):c?z.set(M*1.52,.0016,.0023):d?z.set(M*1.61,M*.12,M*.225):u?z.y*=.41:z.multiplyScalar(.72);const C=s.clone().add(new he(So(f)*.15,So(f)*.115,So(f)*.19)),S=a.clone().multiplyScalar(f()*.54),_=Math.min(9,1+.54*e.delta+(e.breakaway?.15*e.closing:0));S.addScaledVector(n,_*(f()-.49)),S.x+=So(f)*_*.93,S.z+=So(f)*_*.65,S.y+=.31+f()*(2.45+_*.43),y&&S.multiplyScalar(1.7);const P=y?.094+f()*.32:2.55+f()*2.46,A=gl(C,S,P,l,y?.57:w?.53:.29);g.push({radius:z,chip:k,spark:y,optic:w,life:P,flights:A,spin:31*f()+8})}return g}function bl(e,t){const o={cloud:{value:t},soot:{value:0}},s=new At({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:`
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
    `}),n=new Zt(new Bt,s,42);return n.frustumCulled=!1,n.visible=!1,n.name="Steam from radiator",n.renderOrder=2,e.add(n),n}class wi{constructor(t,o){this.world=o,this.parts=Bs(t,"chip",480),this.lenses=Bs(t,"glass",128),this.sparks=Bs(t,"spark",256),this.batches=[this.parts,this.lenses,this.sparks],this.map=qc(),this.steam=bl(t,this.map),o.course?.stream&&(this.river=new cl(t,this.map)),this.cache=new WeakMap,this.axis=new he(1,0,0),this.speed=new he,this.emission=new he,this.slipstream=new he,this.pose=new _e}update(t,o,s=0){this.river?.update(t.excursion?.splashes,t.elapsed+s);const n=t.condition,a=this.parts,i=this.sparks,r=this.pose;this.steam.visible=!1;for(const y of this.batches)y.visible=!1,y.count=0;if(!n||!n.serial&&!n.radiator)return;const h=t.elapsed+s;for(const y of n.events){const b=h-y.at;if(b<0||b>5.02)continue;this.cache.has(y)||this.cache.set(y,vl(y,t.track,this.world.ground));const k=this.cache.get(y);for(const M of k){if(b>=M.life)continue;const z=M.spark?i:M.optic?this.lenses:a;if(z.count===z.instanceMatrix.count)continue;const C=M.flights;let S=0;for(;S+1<C.length&&C[S+1].start<=b;)S++;const _=C[S],P=b-_.start;r.position.copy(_.p),_.rest||(r.position.addScaledVector(_.u,P),r.position.y-=fo*.5*P*P);const A=lt((M.life-b)*(M.spark?9:2),0,1);if(M.spark){this.speed.copy(_.u),this.speed.y-=fo*P;const D=(.0015+M.radius.x*.185)*A;r.scale.set(lt(this.speed.length()*.007,.013,.21)*A,D,D),r.quaternion.setFromUnitVectors(this.axis,this.speed.normalize())}else{const D=_.rest?0:b*M.spin;r.rotation.set(D*.712,M.spin+D,D*.428),r.scale.copy(M.radius).multiplyScalar(A),_.rest&&(r.position.y+=M.radius.y*.9-.0092),z.setColorAt(z.count,M.chip)}r.updateMatrix(),z.setMatrixAt(z.count++,r.matrix)}}for(const y of this.batches)y.count&&(y.visible=!0,y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0));const l=lt((n.temperature-114)/25,0,1)*lt(n.motor*1.7,0,1),f=lr(t,s)+l;if(f<.03)return;const c=this.steam;c.visible=!0,c.material.uniforms.soot.value=l;const p=fr(t.spec),d=n.rupture,u=d?lt(d.x,p.x-.28,p.x+.28):p.cap,m=Math.max(0,h-(d?.at??0)),g=Math.hypot(t.u,t.v),v=this.emission.set(u,p.vent,p.z);v.applyQuaternion(o.quaternion).add(o.position);const x=this.slipstream.set(-t.v,0,t.u).applyQuaternion(o.quaternion),w=r.matrix;for(let y=0;y<c.count;y++){const b=(y/c.count+m*.862)%1,k=.039+b*.264,M=b*b/(b+.088)*.76;r.position.copy(v).addScaledVector(x,M),r.position.x+=k*Math.sin(y*12.764+b*1.94),r.position.y+=b*(1.68+Math.sin(y)*.408)+b*b*.58,r.position.z+=k*Math.cos(y*10.4-1.42*b),w.identity().setPosition(r.position),w.elements[0]=.103+1.246*b+g*M*.13,w.elements[1]=.055*h+y*.048;const z=Math.max(0,1-b*(1+.075*g));w.elements[2]=b>m*.862?0:Math.min(.29,.384*f)*z*Math.min(1,11*b),c.setMatrixAt(y,w)}c.instanceMatrix.needsUpdate=!0}dispose(){for(const t of[...this.batches,this.steam])t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),t.dispose();this.river?.dispose(),this.map.dispose()}}function yl(e,t,o=0){if(!Number.isFinite(t)||t>2.12||t<.65)return null;if(e){const n=Math.min(.325,.6-.153*t),a=t<=1.84?.887:Math.min(1,.887+.52*(t-1.84));return[n,a]}const s=Math.max(0,Math.min(.24,.493-.186*t+o*.33));return s>.03?[s,1]:null}function Lo(e,t,o=0){if(e.scissorTest=!!t,!t)return;const s=Math.max(0,Math.floor(e.height*(t[0]-o))),n=Math.min(e.height,Math.ceil(e.height*(t[1]+o)));e.scissor.set(0,s,e.width,n-s)}function wl(e,t,o,s){if(!s)return e.render(t,o);const{width:n,height:a}=e.domElement,i=e.getPixelRatio(),r=Math.floor(s[0]*a);e.setScissor(0,r/i,n/i,(Math.ceil(s[1]*a)-r)/i),e.setScissorTest(!0);try{e.render(t,o)}finally{e.setScissorTest(!1),e.setScissor(0,0,n/i,a/i)}}class Ml extends Qe{constructor(){super();const t=new Ae;t.deleteAttribute("uv");const o=new Mt({side:Cn}),s=new Mt,n=new hr(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);const a=new st(t,o);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const i=new Zt(t,s,6),r=new _e;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),i.setMatrixAt(0,r.matrix),r.position.set(-5.607,-.754,-.758),r.rotation.set(0,.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),i.setMatrixAt(1,r.matrix),r.position.set(6.167,.857,7.803),r.rotation.set(0,.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),i.setMatrixAt(2,r.matrix),r.position.set(-2.017,.018,6.124),r.rotation.set(0,.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),i.setMatrixAt(3,r.matrix),r.position.set(2.291,-.756,-2.621),r.rotation.set(0,-.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),i.setMatrixAt(4,r.matrix),r.position.set(-2.193,-.369,-5.547),r.rotation.set(0,.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),i.setMatrixAt(5,r.matrix),this.add(i);const h=new st(t,eo(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const l=new st(t,eo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const f=new st(t,eo(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);const c=new st(t,eo(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);const p=new st(t,eo(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const d=new st(t,eo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(o=>{o.isMesh&&(t.add(o.geometry),t.add(o.material))});for(const o of t)o.dispose()}}function eo(e){return new gt({color:0,emissive:16777215,emissiveIntensity:e})}const{sin:Me,cos:Te,PI:Bn}=Math,vs=2*Bn,Xe=2694680,Go=15984592,Xt=2236192,kl=1977408,zl=[11809569,9982499,12160323,3370360,6432807,2506341,5005117,12627342,3691602,8209968,6058627,3422274,6635858];function Sl(e,t,o){const s=et(e),n=c=>c[Math.floor(s()*c.length)],a=s()<.42,i=t==="start"||t==="finish",r=i?13067545:n(zl),h=n([4872818,3424600,3353644,5849390,5922138,2763052,2834514]),l=!o&&!i&&s()<.61,f=i?"peak":n(o?["wool","peak","wool","hood","peak","none"]:["peak","none","none","wool","none"]);return{lady:a,jacket:r,trousers:h,knit:l,role:t,marshal:i,headgear:f,length:n(a?[.94,.97,.925,.91]:[.964,.994,1.04,1.025,1.067]),size:a?.856+s()*.133:.955+s()*.223,hat:i?Go:n([kl,4929322,10629408,3620675,10054692,2564127]),accent:n([15062966,11808278,2309480,4794658,13732903]),face:n([16509400,15518633,16776440,14927797,16113612]),skin:n([11828569,14328956,14593164,14064500]),boots:n([Xe,4468768,1907481]),shade:.92+.11*s(),scarf:o&&s()<.6,belt:s()<.33,glasses:!o&&s()<.39,stache:!a&&s()<.53,hair:n([2627856,3351322,4796965,2104346]),pattern:l?n([1,1,1,3]):0,stripe:s()<.45||i,faceWide:.91+s()*.168,nose:.92+.15*s(),stance:s()}}const Mo=[[0,0,0],[0,286,0],[0,557,23]];for(const e of[-1,1])Mo.push([e*192,514,0],[e*192,212,0],[e*192,-52,0],[e*95,0,0],[e*95,-439,0],[e*95,-868,0]);Mo.push([0,0,0]);class _l{constructor(t){this.level=t,this.pos=[],this.index=[],this.col=[],this.uv=[],this.j=[],this.w=[],this.color=new vt}grid(t,o,s,n){const a=this.pos.length/3,i=Mo[s];for(let r=0;r<=o;r++)for(let h=0;h<=t;h++){const[l,f,c,p,d=1,u=.982,m=.971,g=s,v=0]=n(h/t,r/o,h,r);this.pos.push((l+i[0])*.001,(f+i[1])*.001,(c+i[2])*.001);const x=this.color.setHex(p);if(this.col.push(x.r*d,x.g*d,x.b*d),this.uv.push(u,1-m),this.j.push(s,g,0,0),this.w.push(1-v,v,0,0),r<o&&h<t){const w=a+(t+1)*r+h,y=w+t+1;this.index.push(w,w+1,y,y,w+1,y+1)}}}loft(t,o,s,n=12,a=-1,i=0){const r=Math.max(5,Math.round(n*[.385,.64,1][this.level]));this.grid(r,s.length-1,t,(h,l,f,c)=>{const[p,d,u,m=0,g=0,v=1,x=o,w=t,y=0]=s[c],b=(h-.5)*vs,k=i*(.46*Te(4*b+c*.85)+.32*Me(b*7-c*.23)+.22*Te(3*b-c*.98)),M=k*Math.min(d,u,16)/16,z=v*(1+k*.025);return[g+Me(b)*(d+M),p+M*.69,m+Te(b)*(u+M),x,z,a<0?.982:a*.25+.008+.223*h,a<0?.971:.755+.183*(1-l),w,y]})}oval(t,o,s,n,a,i,r,h,l=10){const f=[],c=this.level===2?7:4;for(let p=0;p<=c;p++){const d=Bn*(p/c-.5);f.push([n+r*Me(d),i*Te(d),h*Te(d),a,s,.79+.21*Me(d)])}this.loft(t,o,f,l)}panel(t,o,s,n,a,i,r=1){this.grid(1,1,t,(h,l)=>[...l?h?i:a:h?n:s,o,r])}finish(){const t=new Gt,o=(s,n,a)=>t.setAttribute(s,new yt(n,a));return o("position",this.pos,3),o("color",this.col,3),o("uv",this.uv,2),t.setAttribute("skinIndex",new dr(this.j,4)),o("skinWeight",this.w,4),t.setIndex(this.index),t.computeVertexNormals(),t}}function Cl(e,t,o){const{lady:s,hat:n,hair:a,headgear:i}=t,r=[10,20,40][e.level],h=[8,16,24][e.level],l=i!=="none",f=238;if(e.grid(r,h,2,(u,m,g,v)=>{const x=(u-.5)*vs,w=o[Number(s)*3920+v*(48/h)*80+g%r*(80/r)]/1.86,y=267*m,b=-41*nt((y-188)*.014),k=1+.075*Me(m*Bn*2),M=w*Me(x)*t.faceWide*k,z=w*Te(x)*(Math.abs(x)<.35?t.nose:1)+b,C=.51+.49*nt((y-32)/52),S=l?1-.53*nt((y-124)/57):1;return[M,y,z,t.face,t.shade*S*C,.007+.986*u,(384*Number(s)+1+382*(1-m))/1024]}),t.stache&&e.level>0)for(const u of[-1,1])e.oval(2,a,17*u,93,99*t.nose,21,6,6),e.oval(2,a,32*u,89,95*t.nose,9,7,5);if(t.glasses&&e.level){for(const u of[-1,1])e.oval(2,1513241,38*u,146,91*t.nose,36,22,10),e.oval(2,4215388,38*u,149,95*t.nose,33,16,9),e.oval(2,Xe,70*u,147,47,5,4,36);e.oval(2,Xe,0,149,103,10,3.8,4)}if(s&&i!=="hood"&&(e.oval(2,a,0,137,-91,71,81,62,12),e.level>0&&e.oval(2,a,0,80,-107,45,77,39,12)),i==="none")return;const c=i==="wool",p=i==="hood",d=p?t.jacket:n;p&&e.loft(2,d,[[-26,130,103,-42],[46,115,96,-45],[164,103,93,-49],[222,94,83,-49],[260,67,70,-40],[279,4,4,-35]],19,0,3.1),e.loft(2,d,[[169,84,104,-9,0,.5],[172,101,119,-8,0,.64],[185,102,121,-8],[c?202:193,101,120,-8,0,.87],[204,97,115,-8,0,.63],[f,86,103,-11],[265,59,80,-19],[c?283:274,4,3,-23]],20,c?1:0,1.5),c&&t.stripe&&e.loft(2,t.accent,[[188,104,123,-8],[197,103,123,-8]],18),c||e.grid(e.level?16:6,2,2,(u,m)=>{const g=(u-.5)*2.65;return[(100+11*m)*Me(g),178-24*Me(g)**2-7*m,(102+56*m)*Te(g)-8,d,.61+.39*m]})}function Pl(e,t){const{jacket:o,knit:s,accent:n,pattern:a,marshal:i}=t,r=t.size,h=s?167:177,l=t.lady?1.072:1,f=i?Go:o,c=[[-7,121,84,1,0,.27],[-6,h+24,143,0,0,.49],[4,h+25,144,0,0,.75],[12,h+25,146,0,0,.74],[16,h+25,146,2,0,.5],[21,h+27,147,4],[38,h+26,149,5,0,.83],[56,h+16,137,3,0,.76],[79,h+18,146,3,0,.94,o,1,.04],[104,h+8,137,1,0,.72,o,1,.08],[122,h+9,137,1,0,.91,o,1,.11],[151,h+2,127,0,0,.95,o,1,.23],[224,h-2,130,0,0,1,o,1,.51],[302,h+10,134,3,0,.83,o,1,.84],[328,h+15,141*l,5,0,.92,o,1,.96],[380,194,139*l,7,0,1,o,1,1],[408,199,136*l,3,0,.92,f,1,1],[454,211,124,-1,0,.96,f,1,1],[478,215,119,-4,0,1,o,1,1],[512,196,105,-6,0,1,o,1,1],[539,159,93,-9,0,.95,o,1,1],[570,104,79,-5,0,.62,o,1,1],[575,71,68,-3,0,.46,o,1,1]].map(([u,m,g,...v])=>[u,m*r,g*Math.sqrt(r),...v]),p=r**.67;e.loft(0,t.trousers,[[-103,46*p,59*p,-18,0,.24],[-93,106*p,89*p,-12,0,.33],[-69,153*p,115*p,-11,0,.48],[-33,174*p,123*p,-9,0,.56],[19,177*p,123*p,-12,0,.41],[72,158*p,115*p,-8,0,.32],[84,71*p,58*p,-7,0,.21]],18,2,4.7),e.loft(0,o,c,22,a,s?3.7:6.3),e.loft(1,t.skin,[[237,70,69,-4,0,.48],[275,58,66,2,0,.61],[340,57,58,9,0,.67]],14);const d=t.scarf?n:s?o:t.hat;if(e.loft(1,d,[[234,98,93,13,0,.4],[245,106,99,16,0,.7],[258,101,94,18],[268,99,96,18,0,.67],[277,99,89,21],[t.scarf?314:284,89,83,18],[t.scarf?317:287,64,62,18,0,.44]],18,1,4.2),e.level>0&&!s){e.grid(3,c.length-2,0,(u,m,g,v)=>{const[x,,w,y,,b=1,,k,M]=c[v+1];return[(u-.5)*18,x,y+w+6-3*Math.abs(u-.5),g===1?Xe:n,b*.9,.982,.971,k,M]});for(const u of[-1,1]){const m=u*93*r;e.panel(1,f,[m-47,99,121],[m+47,99,121],[m-47,134,124],[m+47,134,124],.68),e.panel(1,o,[m-52,109,122],[m+52,109,122],[m-52,144,122],[m+52,144,122],1.03),e.level>1&&e.oval(1,Xe,m,117,131,5,5,4,7),Dl(t)&&e.panel(1,Xe,[4*u,10,159],[25*u,10,159],[95*u,268,98],[77*u,269,101],.68)}}}function Dl(e){return e.role==="camera"||e.belt}function Al(e,t,o,s){const n=t.jacket,a=t.knit?54:63,i=Math.sqrt(t.size)*(t.knit?.84:.915),r=t.stripe?Go:n,h=[[-582,32,31,0,0,.45,t.hat,s+1,1],[-567,46,43,0,0,.79,t.hat,s+1,1],[-529,45,46,0,0,.8,t.hat,s+1,1],[-524,55,54,0,0,.48,n,s+1,1],[-499,a,61,0,0,.91,n,s+1,1],[-471,a-4,56,0,0,.74,n,s+1,1],[-443,a+4,65,0,0,.96,n,s+1,1],[-381,a+9,68,0,0,.96,n,s+1,1],[-340,a+5,64,0,0,.87,n,s+1,.89],[-314,a+4,61,-6,0,.73,n,s+1,.69],[-301,a+6,68,-10,0,.89,n,s+1,.48],[-283,a-1,65,-5,0,.7,n,s+1,.22],[-253,a+8,69,-1,0,.95,n,s+1,.05],[-176,a+14,73],[-138,a+15,71,0,0,.8,r],[-106,a+20,77,0,0,.96,r],[-96,a+17,74],[-68,a+17,84],[-29,a+15,80],[4,a+11,76],[28,a-4,63],[41,39,39],[51,0,0]].map(([c,p,d,u=0,m=0,...g])=>[c,p*i,d*i,u,m+o*nt((c+290)/240)*4,...g]);e.loft(s,n,h,14,t.pattern,5.1);const l=s+2,f=t.scarf?t.boots:t.skin;if(e.loft(l,f,[[-133,11,15,12],[-108,25,36,9],[-78,26,43,5],[-43,24,44,5],[-10,27,34],[13,28,30]],12),e.oval(l,f,-24*o,-61,34,15,41,21,8),e.level===2)for(let c=0;c<4;c++)e.oval(l,f,-11*o,-114+Math.abs(c-2)*5,(c-1.5)*18,14,39,10.6,7);else e.oval(l,f,-11*o,-112,2,18,37,35,7)}function Tl(e,t,o,s){const n=t.trousers,a=s+1,i=t.size**.67,r=[[-839,55,62,5,0,.35,n,a,1],[-833,69,82,5,0,.74,n,a,1],[-811,65,80,2,0,.96,n,a,1],[-788,58,72,2,0,.59,n,a,1],[-778,63,76,0,0,.88,n,a,1],[-745,58,69,-1,0,.92,n,a,1],[-673,61,72,-5,0,.94,n,a,1],[-564,69,82,-13,0,.91,n,a,1],[-501,69,79,-4,0,.82,n,a,1],[-474,68,71,2,0,.65,n,a,.82],[-454,71,78,6,0,1,n,a,.68],[-437,70,79,9,0,.96,n,a,.5],[-420,76,78,6,0,.71,n,a,.27],[-397,72,83,4,0,.85,n,a,.1],[-343,75,84,8],[-264,86,99,10],[-156,96,116,7],[-92,99,129,-1,0,.61,n,0,.16],[-42,100,124,-4,0,.4,n,0,.52],[16,97,111,-6,0,.38,n,0,.82],[42,78,88,-8,0,.2,n,0,1]].map(([l,f,c,p=0,d=0,...u])=>[l,f*i,c*i,p,d-o*nt((l+211)/160)*17,...u]);e.loft(s,n,r,15,2,5.6);const h=t.boots;if(e.loft(s+2,h,[[-87,1,1,66,0,.11,Xt],[-85,52,124,61,0,.28,Xt],[-80,57,139,66,0,.54,Xt],[-64,58,141,66,0,.69,Xt],[-59,57,141,66,0,.75,t.knit?Go:h],[-54,56,138,64],[-36,55,137,65],[-21,52,123,53],[-13,50,82,12],[32,51,69,0],[84,50,63,-4]],16),e.level===2)for(let l=0;l<4;l++)e.oval(s+2,6575686,0,-12+l*7,136-l*17,37-l*2.7,3.7,6,7)}function jl(e,t){if(t.role==="camera"){e.loft(15,Xt,[[-47,1,1],[-45,88,41],[-38,88,43,0,0,.9,9670792],[-33,88,43],[34,88,43],[37,88,43,0,0,.9,12303276],[46,86,42,0,0,.7,12039599],[47,0,0]],14),e.oval(15,Xt,0,46,-7,31,16,24,8);const o=[[27,32,Xt],[39,36,Xt],[51,36,10919300],[55,38,Xt],[86,38,Xt],[91,41,4208694],[102,41,Xt],[105,35,Xt],[101,32,4084579],[103,0,791585]];e.grid(e.level===2?18:10,o.length-1,15,(s,n,a,i)=>{const[r,h,l]=o[i];return[Te(s*vs)*h,Me(s*vs)*h,r,l]})}t.marshal&&(e.panel(15,Xe,[-94,-117,0],[94,-117,0],[-94,117,0],[94,117,0]),e.panel(15,Go,[-84,-109,-3],[84,-109,-3],[-84,102,-3],[84,102,-3]),e.panel(15,9208438,[-40,89,-6],[40,89,-6],[-40,119,-6],[40,119,-6]),e.panel(15,13216377,[-79,-3,2],[79,-3,2],[-79,9,2],[79,9,2]))}function Ll(e,t,o){const s=new _l(o);Pl(s,e),Cl(s,e,t);for(const n of[-1,1]){const a=n<0?3:9;Al(s,e,n,a),Tl(s,e,n,a+3)}return jl(s,e),s.finish()}const Tt=Z,ko=Ct,{sin:Ft,cos:Kt,atan2:gn,abs:Fl,sqrt:Rl}=Math,Bl=(e,t)=>gn(Ft(t-e),Kt(t-e)),Ul=new As(0,0,0,"YXZ");new Tt;const Mi=new Tt,It=new Tt,oo=new Tt,Xo=new Tt,uo=new Tt,Us=new Tt,qs=new Tt,Ee=new Tt,_o=new Tt,Ns=new Tt,re=new Tt,Fe=new ko,$e=new ko,xn=new ko,ea=new ko,oa=new Tt,sa=new Tt,bs=new Tt,Co=new Tt,na=new Tt;new ko;const ql=e=>new Tt(...Mo[e]).multiplyScalar(.001),ys=Mo.map((e,t)=>ql(t)),Nl=ys.map(e=>new ko().makeTranslation(-e.x,-e.y,-e.z));function Il(){return new ur(Mo.map(()=>new pr),Nl)}function ws(e,t,o,s){o.setPosition(s),e.bones[t].matrixWorld.copy(o)}function po(e,t,o,s,n,a,i){Fe.makeRotationFromEuler(Ul.set(s,n,a)),Fe.scale(Mi.setScalar(i)),ws(e,t,Fe,o)}function Ms(e,t,o,s,n,a,i){It.subVectors(o,s);const r=It.length();It.normalize(),Xo.set(Kt(i),0,-Ft(i)),oo.crossVectors(Xo,It),oo.lengthSq()<.001&&oo.set(Ft(i),0,Kt(i)),oo.normalize(),Xo.crossVectors(It,oo).normalize(),Fe.makeBasis(Xo,It,oo),Fe.scale(Mi.set(n,r/a,n)),ws(e,t,Fe,o)}function ki(e,t,o,s,n){It.subVectors(t,e);const a=It.length();It.normalize();const i=(o*o-s*s+a*a)/Math.max(.001,2*a);uo.addScaledVector(It,-uo.dot(It)).normalize(),n.copy(e).addScaledVector(It,i).addScaledVector(uo,Rl(Math.max(2e-5,o*o-i*i)))}const Ko=[[.384,0,-.17],[.178,0,0],[-.031,0,0],[-.24,.006,.09],[-.436,.071,.51],[-.541,.182,1.04],[-.497,.306,1.29],[-.306,.327,1.21],[-.093,.246,.94],[.143,.156,.53],[.325,.113,.11],[.414,.062,-.14]],aa=[0,0,0];function Vl(e){const t=e*12,o=Math.floor(t),s=t-o;for(let n=0;n<3;n++){const a=Ko[(o+11)%12][n],i=Ko[o][n],r=Ko[(o+1)%12][n],h=Ko[(o+2)%12][n];aa[n]=i+.5*s*(r-a+s*(2*a-5*i+4*r-h+s*(3*(i-r)+h-a)))}return aa}function El(e,t,o,s,n,a,i,r,h,l){const f=Kt(i),c=Ft(i),p=s.marshal?.114:.096+.031*s.stance,d=.042+.068*s.stance;for(const u of[-1,1]){const m=u<0?6:12,g=(a+(u===1?.5:0))%1,[v,x,w]=Vl(g),y=o*u*ot(p,.082,n),b=o*ot(-d*u,v,n);Ee.set(t.x+y*f+b*c,0,t.z-y*c+b*f);const k=l?h(Ee.x,Ee.z):t.y;Ee.y=k+o*(.084+n*x),qs.copy(ys[m]).applyMatrix4(e.bones[0].matrixWorld),uo.set(c+.117*u*f,0,f-.117*u*c),ki(qs,Ee,.439*o,.429*o,Us),Ms(e,m,qs,Us,o,.439,i),Ms(e,m+1,Us,Ee,o,.429,i);const M=nt(r.sx*c+r.sz*f,-.5,.5);po(e,m+2,Ee,w*n-M*(1-n),i+.143*u*(1-n),nt(r.sx*f-r.sz*c,-.42,.42)*(1-n),o)}}function Wl(e,t,o,s,n,a,i,r,h,l,f){const c=t.role==="camera",p=s.marshal,d=Kt(h),u=Ft(h);(c||p)&&(bs.set(-.03,.024,.185).applyMatrix4($e),c?(Co.set(-.032,.121,.189).applyMatrix4(xn),Co.lerp(bs,1-f),Fe.copy(xn),ws(e,15,Fe,Co)):(Co.set(.192,.031,.247).applyMatrix4($e),po(e,15,Co,.61,h-.234,.074,l)));for(const m of[-1,1]){const g=m<0?3:9,v=m*Ft(a*at-.078),x=c||p&&m>0,w=i*(t.role==="wave"&&m>0||t.role==="start"&&m<0?1:0),y=H(.03,.78,w);_o.set(.179*m*s.size,.202+.042*y,.006+.027*f*Number(c)).applyMatrix4($e);const b=s.belt&&m===1&&!p&&!c,k=.026*Ft(r*1.12+t.seed);if(x)c?re.set(m*.091,-.07,.004).applyMatrix4(e.bones[15].matrixWorld):re.set(.073,-.098,-.041).applyMatrix4(e.bones[15].matrixWorld);else{const z=Ft(r*5.96+t.step*11),C=b?.148:.232*s.size+.012*s.stance,S=b?-.094:-.327+k*.37,_=b?.149:.114+k;re.set(m*ot(C,.418+.102*z,y),ot(S,.696+.018*Kt(r*6.23),y),ot(_,.153+.057*Kt(r*5.89),y)).applyMatrix4($e)}na.set(m*(.154+.042*Kt(a*at)),.095+.185*v,.258+.255*v).applyMatrix4($e),x||re.lerp(na,n),It.subVectors(re,_o),It.length()>.557*l&&re.copy(_o).addScaledVector(It.normalize(),.557*l);const M=m*(.32+.63*y+.23*n);c?uo.set(d*m*.73+u*.45,-1.21,-u*m*.73+d*.45):uo.set(d*M-u,-.62-y-.282*n,-u*M-d),ki(_o,re,.302*l,.264*l,Ns),Ms(e,g,_o,Ns,l,.302,h),Ms(e,g+1,Ns,re,l,.264,h),x?po(e,g+2,re,c?-2.74:-2.1,h+m*.24,-m*.13,l):(ea.copy(e.bones[g+1].matrixWorld),ws(e,g+2,ea,re))}}function Ol(e,t,o,s,n,a,i,r,h){const l=a.x-o.x,f=a.z-o.z,c=Math.hypot(l,f),p=t.step*at,d=H(.16,3.8,o.speed),u=(t.step+o.walked/2.5)%1,m=1-H(24,78,c),g=Ft(i*.76+p),v=o.look??Bl(o.yaw,gn(l,f)),x=o.yaw+nt(v,-.64,.64)*m*(1-d),w=s.length,y=(.018*g+.014*Kt(p))*(1-d)-.021*d*Kt(u*at),b=d*(.055+.036*Ft(2*u*at-.25)),M=(h?r(o.x,o.z):o.y)+w*(.929-b+.005*Ft(1.7*i+p));sa.set(o.x+Kt(x)*y,M,o.z-Ft(x)*y);const z=x-.135*d*Ft(u*at);po(e,0,sa,.063*d,z,-.024*g,w);const C=x+.168*d*Ft(u*at)+.039*g,S=.035+.018*g+.276*d;oa.set(0,.286,0).applyMatrix4(e.bones[0].matrixWorld),po(e,1,oa,S,C,.02*Kt(p)-.055*d*Ft(at*u),w),$e.copy(e.bones[1].matrixWorld);const _=x+nt(v+o.yaw-x,-1.08,1.08)*m*(1-.83*d)+.047*g,P=nt(gn(M+w*.7-a.y-.81,c),-.31,.5),A=H(3.2,9,c)*(1-H(45,76,c))*(1-d)*(1-H(.94,1.43,Fl(v)));bs.subVectors(ys[2],ys[1]).applyMatrix4($e),po(e,2,bs,.024+P*m+.026*Ft(i*2.32+p)+.082*d,_,.033*g,w),xn.copy(e.bones[2].matrixWorld);const D=(1-d)*(1-H(12,48,c))*H(-.54,.26,Ft(i*1.35+p)+.54);El(e,o,w,s,d,u,x,n.nodes[o.node],r,h),Wl(e,t,o,s,d,u,D,i,x,w,A)}let Is;async function Gl(){return Is||(Is=new Uint8Array(await Ve("/people/profiles.bin","Missing spectator profiles"))),Is}function $l(e,t){const o=pe(64,64,a=>{const i=a.createRadialGradient(32,32,1,32,32,32);i.addColorStop(0,"rgba(9,7,5,.79)"),i.addColorStop(.36,"rgba(10,9,7,.42)"),i.addColorStop(1,"rgba(13,10,7,0)"),a.fillStyle=i,a.fillRect(0,0,64,64)},!1),s=new ae({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),n=new Zt(new Bt(1,1).rotateX(-Math.PI*.5),s,t*3);return n.frustumCulled=!1,n.instanceMatrix.setUsage(Qt),e.group.add(n),n}function Yl(e,t){const o=e.course.crowd,s=e.course.ground;if(!o.people.length)return;const n=new xo(e.loader).load("/people/terrace.webp");n.colorSpace=Yt,n.anisotropy=4;const a=new Mt({map:n,side:ct,roughness:.846,vertexColors:!0});a.onBeforeCompile=u=>ft(u,e,.85),a.customProgramCacheKey=()=>"rally spectators";const i=new Map,r=mr(o),h=$l(e,o.people.length),l=o.people.map(u=>{const m=u.role==="wave"?"watch":u.role,g=m==="watch"?u.id%14:m==="camera"?u.group%6:u.id%3,v=m+g;if(!i.has(v)){const M=Sl(u.seed,m,e.forest||e.alpine);i.set(v,{style:M,levels:[0,1,2].map(z=>Ll(M,t,z))})}const{style:x,levels:w}=i.get(v),y={...x,stance:u.step,length:x.length*(.969+.062*(u.pace-4.29)/1.44)},b=new gr(w[0],a),k=Il();return b.bindMode=xr,b.bind(k,new Ct),b.name="Roadside "+u.role,b.boundingSphere=new Pn(new Z,1.44),b.matrixAutoUpdate=!1,b.castShadow=b.receiveShadow=!0,b.layers.enable(Wo),b.visible=!1,e.group.add(b),{p:u,mesh:b,rig:k,kit:y,levels:w}}),f=new Z(0,1,0),c=new Z,p=new _e;function d(u,m,g,v,x){p.quaternion.setFromUnitVectors(f,c),p.rotateY(x),p.position.set(u,s(u,m)+.024,m),p.scale.set(g,1,v),p.updateMatrix(),h.setMatrixAt(h.count++,p.matrix)}e.moveCrowd=(u,m,g,v)=>{const x=g.audience||r,w=g.rainClock??g.time??0,{distance:y}=Ts(v),b=y==="low"||y==="minimum",k=b?98:y==="medium"?136:172,M=u.position,z=m.position;h.count=0;for(const{p:C,mesh:S,kit:_,rig:P,levels:A}of l){const D=x[C.id];S.boundingSphere.center.set(D.x,D.y+.91,D.z);const L=S.boundingSphere.center.distanceToSquared(M);if(S.visible=L<k*k&&(D.x-z.x)**2+(D.z-z.z)**2>(vr-.26)**2,!S.visible)continue;const T=o.groups[C.group],R=T.nodes[D.node],j=L<576,F=j&&!b?2:L<2916?1:0;if(S.geometry=A[F],Ol(P,C,D,_,T,z,w,s,j),!(L>3969)&&(c.set(-R.sx,1,-R.sz).normalize(),d(D.x,D.z,1.08,.81,D.yaw),j))for(const U of[8,14]){const B=P.bones[U].matrixWorld.elements,q=B[12],N=B[14];B[13]-s(q,N)<.164&&d(q+B[8]*.047,N+B[10]*.047,.31,.565,D.yaw)}}h.visible=h.count>0,h.visible&&(h.instanceMatrix.needsUpdate=!0)},e.disposeCrowd=u=>{for(const{rig:m}of l)m.dispose();for(const{levels:m}of i.values())for(const g of m)g&&u.add(g)}}function Hl(e,t,o){const s=br[Ts(o).plants],n=t.position;return e.plantView?.set(n.x,n.y,n.z,s),s}function Ne(e,t,o,s,n,{cast:a=!1,receive:i=!0,taper:r}={}){const h=o.onBeforeCompile,l=o.customProgramCacheKey(),f=e.plantView??=new _t(0,0,0,1),c=o.transparent||o.alphaTest>0,p=r??(c?"":`
    transformed.y=transformed.y*stemCover-.19*(1.-stemCover);
  `);return o.onBeforeCompile=d=>{h.call(o,d),d.uniforms.plantView={value:f},d.uniforms.plantRange={value:s},d.vertexShader=`
      uniform vec4 plantView;
      uniform float plantRange;
      varying float stemCover;
    `+d.vertexShader.replace("#include <project_vertex>",`
      vec3 foot=instanceMatrix[3].xyz;
      float stagger=fract(dot(foot.xz,vec2(.7397,.6154)));
      float end=plantView.w*plantRange*(.905+.085*stagger);
      float distanceToPlant=distance(foot,plantView.xyz);
      if(distanceToPlant>=end){
        gl_Position=vec4(0.,0.,2.,1.);
        return;
      }
      stemCover=1.-smoothstep(.59*end,end,distanceToPlant);
      ${p}
      #include <project_vertex>
    `),c&&(d.fragmentShader=`varying float stemCover;
`+d.fragmentShader.replace("#include <alphatest_fragment>",`
          diffuseColor.a*=stemCover;
          #include <alphatest_fragment>
        `))},o.customProgramCacheKey=()=>l+"-rooted"+p,o.userData.rooted=!0,new Jt(e,t,o,s,n,a,i)}function Xl(e){const[t,o,s]=Je(e.track),n=-t/o,a=-s/o,i=e.group.children.filter(b=>b.userData.rockShadow);if(!i.length)return;let r=1/0,h=1/0,l=-1/0,f=-1/0,c=1/0,p=-1/0;const d=[];for(const{geometry:b}of i){const k=b.attributes.position.array,M=new Float32Array(k.length);for(let z=0;z<k.length;z+=3){const C=k[z+1],S=k[z]+C*n,_=k[z+2]+C*a;M[z]=S,M[z+1]=_,M[z+2]=C,r=Math.min(r,S),h=Math.min(h,_),l=Math.max(l,S),f=Math.max(f,_),c=Math.min(c,C),p=Math.max(p,C)}d.push({light:M,index:b.index.array})}r=Math.floor(r)-3,h=Math.floor(h)-3;const u=Math.min(1.33,4096/Math.max(l-r+4,f-h+4)),m=Math.ceil((l-r+3)*u),g=Math.ceil((f-h+3)*u);c=Math.floor(c)-4;const v=255/(p-c),x=new Uint8Array(m*g);for(const{light:b,index:k}of d){for(let M=0;M<b.length;M+=3)b[M]=(b[M]-r)*u-.5,b[M+1]=(b[M+1]-h)*u-.5,b[M+2]=(b[M+2]-c)*v;for(let M=0;M<k.length;M+=3){const z=3*k[M],C=3*k[M+1],S=3*k[M+2],_=b[z],P=b[z+1],A=b[z+2],D=Math.ceil(Math.min(_,b[C],b[S])),L=Math.floor(Math.max(_,b[C],b[S])),T=Math.ceil(Math.min(P,b[C+1],b[S+1])),R=Math.floor(Math.max(P,b[C+1],b[S+1]));if(D>L||T>R)continue;const j=b[C]-_,F=b[C+1]-P,U=b[S]-_,B=b[S+1]-P,q=j*B-F*U;if(Math.abs(q)<1e-7)continue;const N=B/q,G=-U/q,V=-F/q,I=j/q,O=b[C+2]-A,Y=b[S+2]-A;for(let E=T;E<=R;E++){let $=(D-_)*N+(E-P)*G,J=(D-_)*V+(E-P)*I;for(let tt=D,K=E*m+tt;tt<=L;tt++,$+=N,J+=V,K++){if($<0||J<0||$+J>1)continue;const rt=Math.round(A+$*O+J*Y);rt>x[K]&&(x[K]=rt)}}}}const w=new Ot(x,m,g,Oo);w.name="Hășmaș • solar elevation",w.magFilter=w.minFilter=Pt,w.needsUpdate=!0;function y(b,k,M){const z=Math.floor((b+k*n-r)*u),C=Math.floor((M+k*a-h)*u);return z>=0&&z<m&&C>=0&&C<g&&x[C*m+z]>(k+2-c)*v}return e.scarp={map:w,shade:y,uniforms:{scarpDepth:{value:w},scarpFrame:{value:new _t(r,h,u/m,u/g)},scarpRay:{value:new _t(n,a,c,255/v)}}},e.scarp}function Kl(e,t){t.scarp&&(Object.assign(e.uniforms,t.scarp.uniforms),e.fragmentShader=`
    uniform sampler2D scarpDepth;
    uniform vec4 scarpFrame,scarpRay;
  `+e.fragmentShader.replace("reflectedLight.indirectDiffuse*=1.-loss.r",`
      vec2 scarpUV=(inWood.xz+scarpRay.xy*inWood.y-scarpFrame.xy)*scarpFrame.zw;
      float blocker=scarpRay.z+texture2D(scarpDepth,scarpUV).r*scarpRay.w;
      float rockShade=smoothstep(.88,3.8,blocker-inWood.y);
      loss.g=max(loss.g,.97*rockShade);
      reflectedLight.indirectDiffuse*=1.-loss.r`))}const Ce=512;function mo(e,t,o,s,n,a,i){const r=a/Math.max(.01,Math.hypot(s-t,n-o)),h=(n-o)*r,l=(t-s)*r;e.fillStyle=i,e.beginPath(),e.moveTo(t-h,o-l),e.lineTo(t+h,o+l),e.lineTo(s,n),e.fill()}function Zo(e,t=1,o=1,s=1){return`rgb(${Math.round(e*t)},${Math.round(e*o)},${Math.round(e*s)})`}function Zl(e,t){return pe(120,176,o=>{mo(o,60,172,60,14,2.2,"#674f39");for(let s=0;s<2;s++){const n=s?1:-1,a=t?7:13;for(let i=0;i<a;i++){const r=(i+e()*.7)/a,h=(.46+.47*e())*Math.sqrt(1-r*r),l=170-r*141,f=60+n*h*(t?42:55),c=l-14-e()*(t?19:35),p=111+67*r+52*e();if(mo(o,60,l,f,c,t?1.26:1.75,Zo(p*.59,.87,.82,.59)),t){const d=e()*2.2-.91,u=(7+10*e())*(1.18-.37*r),m=u*(.23+.46*e());o.save(),o.translate(f,c),o.rotate(n*d),o.beginPath(),o.moveTo(0,0),o.bezierCurveTo(m*1.1,-.08*u,m,-1.03*u,0,-1.63*u),o.lineTo(0,0),o.fillStyle=Zo(p,.89,1,.65),o.fill(),o.beginPath(),o.moveTo(0,0),o.bezierCurveTo(-m*1.23,-.17*u,-m,-1.15*u,0,-1.63*u),o.fillStyle=Zo(p*(.65+.48*e()),.94,1,.57),o.fill(),o.restore()}else for(let d=0;d<14;d++){const u=d/14,m=ot(60,f,u),g=ot(l,c,u),v=d%2?-1:1,x=4+e()*8;mo(o,m,g,m+n*x*(.88+.67*v),g-x*(.82-.61*v),1.21+e()*.82,Zo(p*(.65+.59*e()),.85,.98,.89))}}}},!1).image}let Vs;function Ql(){if(!Vs){const t=et(3765),o=Array.from({length:14},(s,n)=>Zl(t,n>=7));Vs=pe(4*Ce,2*Ce,s=>{for(let n=0;n<8;n++){const a=n>3;s.save(),s.translate(n%4*Ce+Ce/2,Math.floor(n/4)*Ce),s.beginPath(),s.rect(-Ce/2+5,5,Ce-10,Ce-10),s.clip();const i=(t()-.5)*68,r=f=>i*(f*f-.35*f),h=f=>505-446*f;for(let f=0;f<12;f++){const c=f/12,p=c+1/12;mo(s,r(c),h(c),r(p+.076),h(p+.076),(a?5:7)*(1-c)+1.4,"#695545")}const l=a?13:18;for(let f=0;f<2;f++)for(let c=0;c<l;c++){if(f&&t()<.32)continue;const p=(c+.62*t())/l,d=c%2?1:-1,u=a?.74+.26*Math.sin(p*3.1):.53+.48*Math.cos(2.07*p-.57),m=d*(166-76*f)*(.39+.72*t())*u,g=r(p),v=h(p),x=g+m,w=v-(a?83:43)*(.52+.9*t())-25*p,y=(a?-.16:.18)*(w-v),b=C=>[ot(g,x,C),ot(v,w,C)+4*C*(1-C)*y],[k,M]=b(.5);mo(s,g,v,k,M,2.7,"#53452e"),mo(s,k,M,x,w,1.7,"#776548");const z=a?3:5;for(let C=0;C<=z;C++){const S=C%2?-1:1,_=(C+t()*.72)/z,[P,A]=b(_),D=(a?101:86)*(.55+.55*t())*(1.09-.39*_),L=D*(a?.72:.46+t()*.22),T=o[(a?7:0)+Math.floor(t()*7)],R=d*(Math.atan2(Math.abs(m),v-w)+S*(.22+.86*t()));s.save(),s.translate(P,A),s.rotate(R),s.drawImage(T,-L*.5,-D*.96,L,D),s.restore()}}s.restore()}},!1).image}const e=new Dn(Vs);return e.colorSpace=Yt,e.anisotropy=1,e}const zi=[[.47,.127,1,71],[.27,.158,1,82],[.6,.105,1,57],[.09,.195,1,70],[.38,.27,.87,18],[.34,.32,.86,18],[.23,.28,.87,16],[.054,.44,.77,11]];function ia(e){const t=et(3601+e*7919),o=e<4,s=e===7,[n,a,i,r]=zi[e],h={pos:[],uv:[],col:[],idx:[]},l={pos:[],uv:[],col:[],idx:[]},f=o?.0082:s?.0048:.0087,c=Z,p=new c(0,1,0),d=(t()-.47)*(o?.03:.094);function u(M){return new c(d*M*M+Math.sin(9*M)*.0019*M,M,.007*M*Math.sin(6*M+.7))}function m(M,z,...C){for(let S=0;S<z;S++)M.push(...C)}function g(M,z,C,S,_,P,A,D=0,L=1){const{pos:T,uv:R,col:j,idx:F}=h,U=T.length/3,B=z.clone().sub(M).normalize(),q=new c().crossVectors(B,Math.abs(B.y)>.94?new c(0,0,1):p).normalize(),N=new c().crossVectors(B,q).normalize();for(let G=0;G<=_;G++){const V=G/_,I=at*V,O=q.clone().multiplyScalar(Math.cos(I)).addScaledVector(N,Math.sin(I)),Y=1+Math.sin(4*I)*.089;for(const[E,$,J,tt]of[[M,C,D,P],[z,S,L,A]])T.push(...E.clone().addScaledVector(O,$*Y).toArray()),R.push(V,J),m(j,1,tt,tt,tt);if(G){const E=U+2*G;F.push(E-2,E,E-1),S&&F.push(E-1,E,E+1)}}}function v(M,z,C,S,_,P,A,D,L=2){const{pos:T,uv:R,col:j,idx:F}=l,U=T.length/3,B=Math.floor(t()*4),q=Math.cos(z),N=Math.sin(z),G=Math.sin(P),V=Math.cos(P),I=C*(t()-.47)*.27;for(let O=0;O<=L;O++){const Y=O/L,E=4*Y*(1-Y),$=I*E,J=D*(o?.46+.69*Y:.69+.44*Y),tt=_*.5*(L===1?1:O===0?.81:O===L?.85:1.17);for(const K of[-1,1]){const rt=K*tt;T.push(M.x+q*C*Y-N*(rt*V+$),M.y+Y*S+E*A+rt*G,M.z+N*C*Y+q*(rt*V+$)),R.push((B+.5+K*.49)/4,(o?.5:0)+.005+Y*.49);const it=J*(1+K*G*.16);m(j,1,it,it,it)}if(O){const K=U+2*O;F.push(K-2,K-1,K,K-1,K+1,K)}}}let x=-.052,w=f*1.66,y=.24;const b=[.012,.045,.23,.55,.78,1];for(const M of b){const z=M*i,C=f*(1.005-M)**.81*(M<.04?1.45:1),S=.47+Math.min(M*9,.52)-.46*Math.min(1,Math.max(0,(z-n)/.24));g(u(x),u(z),w,C,8,y,S,x*7,z*7),w=C,x=z,y=S}if(o){for(let z=0;z<Math.floor(n*58);z++){const C=(.23+.94*t())*n,S=z*2.4+t()*.36,_=(.015+.057*t()**2)*(.54+C),P=u(C),A=P.clone().add(new c(Math.cos(S)*_,(t()-.68)*_,Math.sin(S)*_));if(g(P,A,9e-4+t()*.0013,0,3,.65,.82),_>.039){const D=P.clone().lerp(A,.57);g(D,D.clone().add(new c(Math.cos(S+.68)*.024,-.006,Math.sin(S+.68)*.024)),93e-5,0,3,.57,.84)}}const M=t()*at;for(let z=0;z<r;z++){const C=(z+t()*.81)/r,S=n+(1-n)*C,_=u(S),P=M+z*2.4+t()*.77,A=a*(.64+t()*.54)*(1-.91*C)**.71*(.8+.2*Math.sin(11*C+.2)),D=A*(-.56+.73*C+.49*(t()-.49)),L=A*(.49+t()*.49),T=(t()-.5)*1.5,R=(.75+.48*t())*(.72+.65*C),j=Math.cos(P),F=Math.sin(P),U=_.clone().add(new c(A*j*.66,D*.75-.09*A,F*A*.66));z%2===0&&C<.69&&g(_,U,A*.013,0,3,.33,.51),v(_,P,A,D,L,T,-A*.098,R);for(let B=-1;B<2;B+=2){const q=.16+t()*.43,N=_.clone().add(new c(q*A*j,q*D-A*.36*q*(1-q),q*A*F)),G=(.37+t()*.32)*A,V=G*(C*.56-.37-t()*.51);v(N,P+B*(.3+t()*.43),G,V,L*.72,B*(.61+t()*.86),0,R*(.63+t()*.49),1)}}}else for(let M=0;M<r;M++){const z=(M+t()*.63)/r,C=n+(i-n)*z,S=M*2.399+t()*.92,_=(.54+t()*.54)*Math.sqrt(1-.8*z**2),P=a*_,A=(.085+(s?.31:.18)*t())*(1-.46*z),D=u(C),L=D.clone().add(new c(.41*P*Math.cos(S),.48*A,.41*P*Math.sin(S))),T=D.clone().lerp(L,.38);T.y-=P*.088,T.x+=P*.042*Math.sin(S),g(D,T,f*(1-z*.51)*.61,f*.39,4,.54,.67),g(T,L,f*.39,f*.27,4,.67,.78);for(let R=-1;R<=1;R++){const j=S+R*(.58+t()*.81),F=(.37+.34*t())*P,U=L.clone().add(new c(F*Math.cos(j),A*(.41+.36*t()),F*Math.sin(j)));g(L,U,f*.27,f*.076,3,.58,.75);const B=(.76+.53*t())*(.63+.59*z)*(R===0?1.02:.96),q=(s?.228:.155)*(.73+.51*t());for(let N=-1;N<=1;N++){const G=j+N*(.75+t()*.76),V=U.clone().lerp(L,N===0?.67:.35),I=q*(.39+t()*.66),O=q*(.27+t()*.92-.58*Math.abs(N));v(V,G,I,O,q*(.77+.53*t()),(t()-.5)*2.77,.1*q,B*(.89+.31*t()))}(z>.36||s)&&v(U,j+Math.PI,.04,q*.88,q*.89,(t()-.5)*1.28,0,B,1)}}function k({pos:M,idx:z,col:C,uv:S}){return dt(M,z,C,S)}return{wood:k(h),crown:k(l),aspect:o?e===3?.56:.44:s?1.48:1.04}}const Jl=[.51,.57,.65,.79,1.18,.89],t1=[.95,1.39,.53,.62,.45,1.25,.66,.46];function ra(e,t,o){const s=new DataView(e);let n=0;function a(){const r=s.getUint16(n,!0),h=s.getUint16(n+2,!0);n+=4;const l=new Float32Array(3*r),f=new Float32Array(2*r),c=new Float32Array(3*r);for(let u=0;u<r;u++,n+=12){const m=s.getUint16(n+10,!0)*1e-4;for(let g=0;g<3;g++)l[3*u+g]=s.getInt16(n+2*g,!0)/3e4,c[3*u+g]=m;f[2*u]=s.getInt16(n+6,!0)/4096,f[2*u+1]=s.getInt16(n+8,!0)/4096}const p=new Uint16Array(e,n,h);n+=2*h;const d=new Gt;return d.setAttribute("position",new St(l,3)),d.setAttribute("color",new St(c,3)),d.setAttribute("uv",new St(f,2)),d.setIndex(new St(p,1)),d.computeVertexNormals(),d.computeBoundingSphere(),d}const i=t.map(r=>{const h=a(),l=a();let f=1;for(const c of l.index.array)f=Math.min(f,l.attributes.position.getY(c));return{aspect:r,foot:f,wood:h,crown:l,layered:!0,atlas:o}});if(n!==e.byteLength)throw Error("Malformed woodland geometry");return i}function e1(e,t){const o=ra(e,Jl,0);return t&&o.push(...ra(t,t1,1)),o}const vn=e=>e<4||e===5||e===8||e===9||e===10||e===13||e===15;let Es;async function Si(){return Es||(Es=await Promise.all(["/topography/crowns.bin","/topography/stand.bin"].map(e=>Ve(e,"Missing woodland geometry")))),e1(...Es)}const o1=[[.31,.164],[.28,.19],[.31,.196],[.065,.219],[.32,.306],[.17,.264],[.26,.31],[.05,.462],[.16,.155],[.054,.185],[.37,.136],[.19,.364],[.31,.212],[.49,.084]];function s1(e,t){const o=Je(e.track),s=-o[0]/o[1],n=-o[2]/o[1],a=[];let i=1/0,r=1/0,h=-1/0,l=-1/0;function f(b,k){i=Math.min(i,b),r=Math.min(r,k),h=Math.max(h,b),l=Math.max(l,k)}for(const b of t.values())for(const k of b)a.push(k),f(k.x,k.z);const c=e.buildings||[];for(const b of c)f(b.x,b.z);if(!a.length&&!c.length)return;const p=64;i=Math.floor(i)-p,r=Math.floor(r)-p;const d=Math.min(e.track.layby?3:1.75,4096/Math.max(h-i+p,l-r+p)),u=Math.ceil((h-i+p)*d),m=Math.ceil((l-r+p)*d),g=new Uint8Array(u*m*2);function v(b,k,M,z,C,S,_,P){if(M<=0)return;const A=d*z,D=d*C,L=M*d,T=(b-i)*d-.5+A*.5,R=(k-r)*d-.5+D*.5,j=Math.abs(A)*.5+L,F=Math.abs(D)*.5+L,U=Math.max(0,Math.ceil(T-j)),B=Math.min(u-1,Math.floor(T+j)),q=Math.max(0,Math.ceil(R-F)),N=Math.min(m-1,Math.floor(R+F)),G=A*A+D*D,V=1/(L*L),I=G?(V-1/(L+.5*Math.sqrt(G))**2)/G:0,O=V-I*A*A,Y=V-I*D*D,E=-2*I*A*D,$=1/(1-P);for(let J=q;J<=N;J++){const tt=J-R,K=tt*E,rt=tt*tt*Y;let it=2*(J*u+U)+_;for(let wt=U;wt<=B;wt++,it+=2){const ht=wt-T,jt=rt+ht*(K+ht*O);if(jt>=1)continue;const kt=Math.min(1,(1-jt)*$);g[it]+=Math.round((255-g[it])*S*kt*kt*(3-2*kt))}}}for(const b of a){const{x:k,z:M,h:z,width:C,kind:S}=b,[_,P]=S===15?[.025,.62]:e.trees?.[S]?o1[S]:zi[S===14?7:S],A=C*P,D=z<4,L=vn(S);v(k,M,1.66*A+.39,0,0,D?.48:L?.38:.47,0,0),D||v(k,M,1.08+A*.42,0,0,.61,0,0);const T=z*(L?.88:.81),R=e.ground(k+s*T,M+n*T)-b.y,j=T/Math.min(1.95,Math.max(.69,1+R/T)),F=s*j,U=n*j,B=_*(L?.88:.85);D||v(k,M,.44,F*B,U*B,.44,1,.62);const q=k+B*F,N=M+B*U;v(q,N,A*(L?.99:1.16)+.29,F*(.87-B),U*(.87-B),L?.79:.86,1,.23),L&&v(k+.64*F,M+.64*U,.54*A+.19,.37*F,.37*U,.59,1,.14)}for(const b of e.rockFeet||[]){const k=Math.min(1,b.top/42);v(b.x,b.z,6+12*k,0,0,.135+.13*k,0,.07)}for(const{x:b,z:k,r:M}of c)v(b,k,M+2.7,0,0,.81,0,.17),v(b,k,M*.84,s*M,n*M,.95,1,.54);const x=new _t(i,r,d/u,d/m),w=new Ot(g,u,m,An);w.magFilter=Pt,w.minFilter=ie,w.generateMipmaps=!0,w.needsUpdate=!0,w.name="Canopy • indirect and direct light loss";function y(b,k,M=0){const z=Math.floor((b-i)*d),C=Math.floor((k-r)*d);return z<0||C<0||z>=u||C>=m?0:g[2*(z+u*C)+M]/255}for(const b of a){const k=y(b.x,b.z),M=y(b.x,b.z,1);e.scarp?.shade(b.x,b.y+b.h*.68,b.z)&&b.pigment.multiplyScalar(.72),b.trunk.multiplyScalar(1.16-.46*k),b.pigment.multiplyScalar(b.h<4?1.19-.39*k-.26*M:1.11-.12*k)}return{map:w,frame:x,sample:y}}function Dt(e,t,o=1){t.canopy&&(yr(e,t),e.uniforms.canopyCover={value:t.canopy.map},e.uniforms.canopyFrame={value:t.canopy.frame},e.fragmentShader=`
    uniform sampler2D canopyCover;
    uniform vec4 canopyFrame;
  `+e.fragmentShader.replace("#include <lights_fragment_end>",`
    #include <lights_fragment_end>
    vec3 inWood=cameraPosition-vViewPosition*mat3(viewMatrix);
    vec2 forestUV=(inWood.xz-canopyFrame.xy)*canopyFrame.zw;
    vec2 loss=texture2D(canopyCover,forestUV).rg*${o.toFixed(3)};
    float longShade=1.;
    #ifdef USE_SHADOWMAP
      longShade=smoothstep(29.,61.,length(vViewPosition));
      #ifdef STAGE_SHADOW
        longShade=1.-nearShade(vDirectionalShadowCoord[0])*(1.-longShade);
      #endif
    #endif
    reflectedLight.indirectDiffuse*=1.-loss.r*vec3(.67,.61,.52);
    reflectedLight.indirectSpecular*=1.-loss.r*.44;
    reflectedLight.directDiffuse*=1.-.86*loss.g*longShade;
    reflectedLight.directSpecular*=1.-.92*loss.g*longShade;
  `),Kl(e,t))}function ca(e=!1){const t=[],o=[],s=[],n=[];function a(r,h,l,f,c=-2,p=0){const d=Q(f);t.push(r,h,l),o.push(d.r,d.g,d.b),s.push(c,p)}if(e)for(let r=0;r<2;r++){const h=t.length/3;for(const l of[-1,1])a(.129*l*r,.02,.129*l*(1-r),4344085),a(.19*l*r,.773,.19*l*(1-r),7897906);n.push(h,h+1,h+3,h+3,h+2,h)}else{for(let h=0;h<3;h++){const l=at*h/3,f=t.length/3;a(.014*Math.cos(l),-.05,.014*Math.sin(l),5589034),a(.008*Math.cos(l),.84,.008*Math.sin(l),9209909);const c=(f+2)%6;n.push(f,f+1,c,c,f+1,c+1)}for(let h=0;h<8;h++){const l=.163+h*.089,f=2.38*h,c=Math.sin(f),p=Math.cos(f),d=.32-.097*Math.abs(h-3.63)*.35,u=t.length/3,m=h<3?6447400:h<6?5530922:7897906;a(.033*c-.119*p,l+.021,.033*p+.119*c,4344085,-5,-1),a(.033*c+.119*p,l+.021,.033*p-.119*c,5329692,-3,-1),a(.56*d*c-.136*p,l+.031,.56*d*p+.136*c,m,-5,0),a(.56*d*c+.136*p,l+.035,.56*d*p-.136*c,m,-3,0),a(d*c,l-.077,d*p,9209646,-4,1),a(.49*d*c,l+.094,.49*d*p,8223021,-4,0),a(0,l,0,5067811,-4,-1),n.push(u+6,u,u+5,u+5,u,u+2,u+5,u+2,u+4,u+6,u+5,u+1,u+1,u+5,u+3,u+3,u+5,u+4)}for(const[h,l,f]of[[-.012,.811,0],[.012,.811,0],[-.016,.874,.04],[.016,.874,.04],[-.023,.88,.107],[.023,.88,.107]])a(h,l,f,8483884);const r=t.length/3-6;n.push(r,r+1,r+2,r+2,r+1,r+3,r+2,r+3,r+4,r+4,r+3,r+5)}const i=t.length/3;for(const r of[-1,1])for(const h of[-1,1])a(.178*h,.87+.097*r,.11+.057*r,16763668,h,r);return n.push(i,i+1,i+2,i+2,i+1,i+3),dt(t,n,o,s)}function n1(e){const t=new gt({vertexColors:!0,side:ct});return t.onBeforeCompile=o=>{ft(o,e),Dt(o,e,.57),o.uniforms.cropClock=e.lampUniforms.rainClock,o.vertexShader=`uniform float cropClock; varying vec2 blossom; varying float late;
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
      `)},t}const _i=[[881,1085,-1,36],[1124,1326,1,29],[1459,1644,-1,49],[2368,2477,1,27]],a1=`
  float radius=sqrt(stemCover);
  if(blossom.x> -1.5){
    transformed.y=.87+(transformed.y-.87)*radius;
  }
  transformed.xz*=radius;
  transformed.y*=.87+.13*stemCover;
`;function i1(e,t){return _i.some(([o,s,n,a])=>e>o&&e<s&&t*n>5.63&&t*n<a+2)}function r1(e){const t=et(555419),o=Ne(e,ca(),n1(e),165,32,{cast:!0,taper:a1}),s=e.sunflowers={count:0,clearance:1/0};for(const[n,a,i,r]of _i)for(let h=0;h<r/.7;h++){const l=(6.15+h*.7)*i;for(let f=n+t()*.4;f<a;){const c=e.track.sample(f);if(f+=.46/Math.max(.35,1-l*c.curvature),t()<.14)continue;const{x:p,z:d}=X(c,l+.1*(t()-.5),0,.13*(t()-.5)),u=W(.138*p,.132*d);if(u<.22||h*.7>r-6+2.6*u)continue;const m=e.nearest(p,d);if(m.d<5.96||m.lateral*i<0||Math.abs(m.s-c.s)>15)continue;const g=e.ground(p,d),v=1.135+.62*u+.46*t(),x=.78+.42*t(),w=Q(16774094,.64+.48*t());o.add(p,g-.043,d,0,-.671+(t()-.5)*1.23,0,x,v,x,w)&&(s.count++,s.clearance=Math.min(m.d,s.clearance))}}o.finish(ca(!0))}function c1(){const o=et(751),s=new Uint8Array(512*256*4);for(let a=0;a<435;a++){const i=444*o()+34,r=256*(.18+.65*(o()+o())*.5),h=12+19*o(),l=o()*at,f=(.55+.45*o())*(.6+.58*a/435)*(.5+r/256);for(let c=-Math.ceil(h);c<=h;c++)for(let p=-Math.ceil(h);p<=h;p++){const d=Math.floor(i+p),u=Math.floor(r+c),m=Math.atan2(c,p)+l,g=Math.hypot(p,c)/h,v=Math.cos(5*m),x=.755+.14*v+.063*Math.cos(2*m)+.034*Math.cos(28*m);if(g>x)continue;const w=v>.976&&g<x*.92,y=f*(.6+.32*g+(w?.34:0)+.17*o()+.15*v),b=(u*512+d)*4;s[b]=Math.min(255,158*y),s[b+1]=Math.min(255,182*y),s[b+2]=Math.min(255,66*y),s[b+3]=255}}const n=new Ot(s,512,256);return n.colorSpace=Yt,n.generateMipmaps=!0,n.minFilter=ie,n.magFilter=Pt,n.needsUpdate=!0,n}function la(e,t,o,s,n,a,i,r){const h=e.pos.length,l=h/3;for(const[f,c]of[[-1,0],[1,0],[-1,1],[1,1]]){const p=o.clone().addScaledVector(s,n*.5*f);p.y+=c*a,p.x-=s.z*i*c,p.z+=s.x*i*c,e.pos.push(p.x,p.y,p.z);const d=c?1.62:.77;e.col.push(d*r.r,d*r.g,d*r.b),e.uv.push((f+1)*.5,c)}e.idx.push(l,l+1,l+2,l+2,l+1,l+3),qe(e,t,h,e.pos.length)}const We=(e,t)=>e.clone().setY(e.y+t);function l1(e,t,o,s){const{p:n,side:a,width:i,rows:r,begin:h,pitch:l,sections:f}=o,c=e.details,p={pos:[],idx:[],col:[],uv:[]},d=n.heading,u=new Z(Math.cos(d)*a,0,Math.sin(d)*a),m=new Z(-u.z,0,u.x);for(let v=0;v<r;v++){const x=v*l-i*.5;let w=null;const y=h+1.24*s(),b=v%7===5;for(let k=0;k<=f;k++){const M=X(n,(y+4.3*k)*a,0,x);if(M.y=e.ground(M.x,M.z),w){const z=e.course.panel(w,M,1.51,25+8*s(),783);e.vines.pieces.push(z),c.active=z;const C=(S,_)=>{const P=We(S,1.61+.28*s()).addScaledVector(m,.13*s()-.065);c.beam(We(S,-.18),P,_,_,Q(12032886,.63+.44*s()))};C(w,k===1?.108:.079),k===f&&C(M,.108);for(const S of[.72,1.3])c.beam(We(w,S),We(M,S),.017,.017,6574656);for(let S=0;S<4;S++){if(s()<(b?.19:.035))continue;const _=w.clone().lerp(M,(S+.44+s()*.26)*.25),P=We(_,.75).addScaledVector(m,.37*s()-.19);c.beam(We(_,-.011),P,.055,.051,4730908);const A=W(_.x*.114,_.z*.089),D=Q(A<.29?13952683:A<.56?16777192:16769944,.87+.68*s()),L=(b?1.21:1.55)*(.79+.44*s()),T=We(P,-.491);for(const R of[-1,1])la(p,z,T.clone().addScaledVector(m,R*.264),u,1.68,L,R*(.17+.28*s()),D);la(p,z,T,m,1.53,L*.96,.26*(s()-.5),D)}c.active=null}w=M}}const g=new st(dt(p.pos,p.idx,p.col,p.uv),t);g.name="Vineyard • "+n.s,g.castShadow=g.receiveShadow=g.userData.obstacle=!0,g.layers.enable(pt),Ue(g,p),e.put(g,397,!1,92)}function f1(e){const t=et(18342),o=new gt({vertexColors:!0,map:c1(),alphaTest:.32,side:ct});o.onBeforeCompile=n=>{ft(n,e),Dt(n,e,.57)},o.customProgramCacheKey=()=>"vineyard";const s=[[1910,1,39,13,9],[2096,-1,35,8.6,8],[2104,1,32,8.1,10]].map(([n,a,i,r,h])=>{const l=e.track.sample(n),f=2.69;return{p:l,side:a,rows:i,pitch:f,width:f*(i-1),begin:r,sections:h,u:Math.cos(l.heading),v:Math.sin(l.heading)}});e.vines={pieces:[],inside(n,a,i=0){return s.some(({p:r,side:h,width:l,begin:f,sections:c,u:p,v:d})=>{const u=n-r.x,m=a-r.z;if(Math.abs(u*d-m*p)>l*.5+i+.64)return!1;const g=h*(u*p+m*d);return g>=f-i&&g<=f+c*4.3+.66+i})}};for(const n of s)l1(e,o,n,t)}function me(e){if(e.cloudField)return e.cloudField;const t=et(9145),o=new Uint8Array(256*256);for(let n=0;n<o.length;n++)o[n]=Math.floor(t()*256);const s=new Ot(o,256,256,Oo);return s.wrapS=s.wrapT=te,s.magFilter=Pt,s.minFilter=ie,s.generateMipmaps=!0,s.needsUpdate=!0,e.cloudField=s}const h1=`
  uniform sampler2D bedrock,bedrockNormal,meadow,veins,field,cover,cirques;
  uniform sampler2D crevices,crevicesN,terraces,heath,heathN;
  uniform vec3 atmosphericLight;
  float hillNoise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    vec2 uv=(i+f*f*(3.-2.*f)+.5)/256.;
    return texture2D(field,uv).r;
  }
  float folds(vec2 p){
    mat2 twist=mat2(1.62,1.31,-1.31,1.62);
    float h=.51*hillNoise(p);
    p=twist*p+17.1;
    h+=.26*hillNoise(p);
    p=twist*p+14.2;
    h+=.15*hillNoise(p);
    p=twist*p-12.4;
    return h+.08*hillNoise(p);
  }
  float greyHill(vec3 c){return dot(c,vec3(.29,.57,.14));}
`,d1=`
  vec3 hill=cameraPosition-vViewPosition*mat3(viewMatrix);
  float away=length(vViewPosition);
  vec3 nHill=inverseTransformDirection(normalize(vNormal),viewMatrix);
  vec3 blend=pow(abs(nHill),vec3(3.6));
  blend/=max(.001,dot(blend,vec3(1.)));
  vec2 groundUV=vMapUv;
  vec2 skew=hill.xz+hill.y*vec2(.33,-.18);
  float mass=folds(skew*.011);
  float cut=folds(vec2(hill.z+hill.x*.63,hill.y*.36+hill.x*.18)*.051+mass*2.7);
  float striation=folds(vec2(hill.z*.13-hill.x*.035,hill.y*.053)+vec2(.31,1.5)*cut);
  float fall=clamp(vColor.r,0.,1.5);
  vec2 macroUV=mat2(.78,-.63,.63,.78)*groundUV*.23;
  vec3 macroTint=texture2D(meadow,macroUV).rgb;
  vec3 turf=texture2D(map,groundUV).rgb;
  float tuft=greyHill(macroTint);
  float ledge=folds(skew*.189+cut*1.72);
  float nearGrain=1.-smoothstep(80.,290.,away);
  float micro=nearGrain*(turf.g+macroTint.r-.29);
  float granite=fall+.55*cut+.4*striation+.32*ledge+.27*micro;
  float crest=smoothstep(220.,500.,hill.y);
  float stone=smoothstep(1.05,1.54,granite+.28*crest+.19*(mass-.5));
  // Red is vegetation index, green is compressed surface reflectance.
  // Keep the new road cut and lay-bys independent of the survey.
  vec2 terrainST=vec2(hill.x,hill.z+864.);
  vec3 ridgeBake=texture2D(cirques,.5+terrainST/6144.).rgb;
  float channel=clamp((ridgeBake.b-.53*ridgeBake.g)*2.12,0.,1.);
  float shelter=1.-clamp((ridgeBake.r-.66*ridgeBake.g)*2.94,0.,1.);
  float relief=(1.-smoothstep(2880.,3066.,max(abs(terrainST.x),abs(terrainST.y))))
               *smoothstep(98.,231.,away);
  // The roadside material has already reached its smallest mip level
  // across the valley. Project a second, much larger system of fissures
  // along the tilted rock beds. Its coordinates stay fixed as we turn.
  vec3 wall=hill*vec3(.00482,.00533,.00462);
  wall.y+=.31*wall.x-.19*wall.z;
  wall.xz+=vec2(mass,cut)*.065;
  wall.y+=mass*.116+striation*.041;
  vec3 planes=texture2D(crevices,wall.zy).rgb*blend.x
    +texture2D(crevices,wall.xz).rgb*blend.y+texture2D(crevices,wall.xy).rgb*blend.z;
  vec2 lowSlope=mat2(.878,-.478,.478,.878)*hill.xz*.0067+hill.y*vec2(.0023,-.0017);
  lowSlope+=vec2(mass,cut)*.094;
  vec3 moor=texture2D(heath,lowSlope).rgb;
  vec2 ribs=vec2(hill.z*.0093+hill.x*.0034,hill.x*.0031-hill.y*.0107);
  vec3 fault=texture2D(terraces,ribs+vec2(.09,.17)*mass+.041*cut).rgb;
  float sharpRock=greyHill(planes);
  float ledgeRock=greyHill(fault);
  float macroScale=smoothstep(12.,102.,away);
  float rawMineral=clamp(smoothstep(.04,.137,moor.b)*.72+.56*smoothstep(.02,.16,fault.b),0.,1.);
  float border=1.-smoothstep(2780.,3195.,max(abs(terrainST.x),abs(terrainST.y)));
  vec2 land=texture2D(cover,.5+(terrainST+(vec2(mass,cut)-.5)*12.)/6400.).rg;
  float geological=smoothstep(45.,264.,away)*border;
  float gravel=1.-smoothstep(.26,.65,land.r+.14*striation+.18*micro);
  stone=mix(stone,max(stone*.61,gravel),geological);
  stone=clamp(stone+macroScale*(rawMineral-.38)*.93,0.,1.);
  float wetWall=clamp(-vColor.g,0.,1.);
  stone=mix(stone,1.,wetWall);
  // Patchwork of oxidised grasses, blueberry scrub and cool granite.
  float yellow=smoothstep(.33,.64,.65*mass+.25*cut+.1*vColor.g+.17*micro);
  vec3 dry=mix(vec3(.067,.097,.034),vec3(.262,.193,.079),yellow);
  float lower=1.-smoothstep(-133.,58.,hill.y+(cut-.5)*95.);
  dry=mix(dry,vec3(.028,.057,.044)*(.54+ledge),lower);
  float blades=clamp(.24+3.3*greyHill(turf)+1.2*tuft,.34,1.87);
  vec3 grass=dry*blades*(.54+.92*striation);
  vec3 shelf=hill*vec3(.125,.138,.119);
  shelf.y+=.21*shelf.z-.14*shelf.x+.18*cut;
  shelf+=vec3(cut*.39,ledge*.29+mass*.45,cut*.42);
  vec3 layers=texture2D(bedrock,shelf.zy).rgb*blend.x
    +texture2D(bedrock,shelf.xz).rgb*blend.y+texture2D(bedrock,shelf.xy).rgb*blend.z;
  vec3 fineStone=texture2D(veins,vec2(shelf.z+shelf.x*.82,shelf.y)*1.31).rgb;
  vec3 rockBase=vec3(greyHill(layers)*.81+greyHill(fineStone)*.38);
  float iron=smoothstep(.27,.65,striation*.54+cut*.46);
  vec3 schist=mix(vec3(.56,.64,.69),vec3(1.16,1.09,.94),iron);
  float seam=smoothstep(.07,.46,striation+micro*.28);
  rockBase*=schist*(.29+1.36*cut)*(.39+.61*seam);
  vec3 albedo=mix(grass,rockBase,stone);
  float thicket=smoothstep(.57,.87,land.r)*(1.-smoothstep(.24,.56,land.g));
  float aspect=smoothstep(.23,.83,land.g);
  vec3 hillside=mix(vec3(.054,.085,.025),vec3(.254,.239,.083),aspect);
  hillside=mix(hillside,vec3(.024,.047,.024),thicket);
  vec3 crag=mix(vec3(.043,.047,.051),vec3(.318,.306,.287),pow(land.g,3.18));
  vec3 scree=mix(hillside,crag,stone);
  float gullies=clamp(.17+1.12*striation+.6*ledge+.98*micro,.33,1.83);
  float sparkle=.74+smoothstep(.17,.79,cut)*.5;
  albedo=mix(albedo,(scree*.87+albedo*.18)*gullies*sparkle,geological);
  // Water and frost break the light along the same channels as the
  // eroded surface. Ledges catch light, the steepest cuts hold wet rock.
  albedo*=1.+relief*(.19-.53*channel-.24*shelter);
  float chip=clamp(.05+.76*sharpRock/.209+.24*ledgeRock/.119,.21,2.52);
  float undergrowth=clamp(.13+.74*greyHill(moor)/.092+.18*ledgeRock/.119,.24,2.59);
  vec3 sunGrass=moor*vec3(.92,1.27,1.);
  vec3 slates=mix(vec3(greyHill(fault)),fault,.22)*vec3(.948,.967,1.);
  vec3 erosion=mix(sunGrass,slates,stone);
  albedo=mix(albedo,albedo*mix(undergrowth,chip,stone),macroScale*.83);
  albedo=mix(albedo,erosion*(.62+sharpRock*1.94),macroScale*.34);
  // Old snow survives in hanging hollows below the passes, with a ragged
  // edge following the line of drainage, rather than a level white band.
  float limit=351.+(cut-.5)*217.+(striation-.5)*134.+(ledge-.5)*111.
    -relief*(channel*82.+shelter*68.);
  float settled=1.-smoothstep(.41,.99,fall-(mass-.47)*.34);
  float cornice=(.14-sharpRock)*134.+(.12-ledgeRock)*69.;
  float snow=smoothstep(-13.,54.,hill.y-limit+74.*nHill.z+cornice)*settled;
  snow*=mix(1.,.34+.66*gravel,geological);
  float tarn=geological*(1.-smoothstep(.05,.21,land.r))*(1.-smoothstep(.28,.61,land.g));
  albedo=mix(albedo,vec3(.036,.108,.125),tarn);
  albedo=mix(albedo,vec3(.64,.73,.81)*(.83+.32*ledge),snow);
  albedo*=1.-wetWall*.43;
  diffuseColor.rgb*=albedo*vColor.b;
`,u1=`
  vec2 nx=texture2D(bedrockNormal,shelf.zy).xy*2.-1.;
  vec2 ny=texture2D(bedrockNormal,shelf.xz).xy*2.-1.;
  vec2 nz=texture2D(bedrockNormal,shelf.xy).xy*2.-1.;
  vec3 rockN=vec3(0.,nx.y,nx.x)*blend.x+vec3(ny.x,0.,ny.y)*blend.y+vec3(nz,0.)*blend.z;
  rockN=normal+mat3(viewMatrix)*(rockN-nHill*dot(rockN,nHill))*.88;
  vec3 grassN=texture2D(normalMap,groundUV).xyz*2.-1.;
  normal=normalize(mix(tbn*grassN,rockN,stone));
  vec2 ax=texture2D(crevicesN,wall.zy).xy*2.-1.;
  vec2 ay=texture2D(crevicesN,wall.xz).xy*2.-1.;
  vec2 az=texture2D(crevicesN,wall.xy).xy*2.-1.;
  vec3 teeth=vec3(0.,ax.y,ax.x)*blend.x+vec3(ay.x,0.,ay.y)*blend.y+vec3(az,0.)*blend.z;
  vec2 tufts=texture2D(heathN,lowSlope).xy*2.-1.;
  vec3 roughSlope=mix(vec3(tufts.x,0.,tufts.y),teeth,stone);
  vec3 bumps=roughSlope-nHill*dot(roughSlope,nHill);
  normal=normalize(normal+mat3(viewMatrix)*bumps*macroScale*(1.-.81*snow)*1.18);
`,p1=`
  vec2 cloudWind=vec2(1.84,.85)*rainClock;
  float cloud=folds((hill.xz+cloudWind+hill.y*vec2(.44,.81))*.0024);
  float fogLevel=263.+(cloud-.5)*410.;
  vec2 belt=vec2(hill.z+hill.x*.43-cloudWind.x,hill.y*3.1)*.0042;
  float mist=folds(belt+cloud*1.2);
  float blanket=smoothstep(-108.,150.,hill.y-fogLevel+(mist-.54)*320.);
  float valley=1.-smoothstep(-325.,-75.,hill.y+(mist-.45)*167.);
  float atmosphere=1.-exp2(-away*(.00034+.000285*blanket+.00047*valley));
  float floorHaze=smoothstep(2840.,3510.,away);
  float skylight=smoothstep(.18,.63,cloud);
  outgoingLight*=mix(.55,1.39,skylight);
  // The Three shadow camera covers the playable road. Farther up, bake
  // nine visibility rays per 3 m cell to pick out the scree in grazing light.
  float transmission=.22+1.52*ridgeBake.g;
  outgoingLight*=mix(1.,transmission,relief);
  vec3 vapour=atmosphericLight*(vec3(.67,.75,.83)+.18*blanket+.11*(mist-.45));
  float scattered=smoothstep(16.,380.,away);
  outgoingLight=mix(outgoingLight,vapour,atmosphere*(.13+.87*scattered)*.794);
  outgoingLight=mix(outgoingLight,atmosphericLight,floorHaze);
  #include <opaque_fragment>
`;function $o(e){if(!e.cover){const t=e.cover=new Ot(e.survey.land,640,640,An);t.generateMipmaps=!0,t.minFilter=ie,t.magFilter=Pt,t.needsUpdate=!0}return e.cover}function m1(e){const t=e.texture("/topography/balea-cirques.webp",!0);return t.flipY=!1,{cirques:{value:t},crevices:{value:e.texture("/ground/marble_cliff_02_diff.webp")},crevicesN:{value:e.texture("/ground/marble_cliff_02_nor_gl.webp",!0)},terraces:{value:e.texture("/ground/aerial_rocks_02_diff.webp")},heath:{value:e.texture("/ground/aerial_rocks_04_diff.webp")},heathN:{value:e.texture("/ground/aerial_rocks_04_nor_gl.webp",!0)},veins:{value:e.texture("/ground/rock_face_diff.webp")}}}function g1(e,t,o){Object.assign(e.uniforms,o,{cover:{value:$o(t)},field:{value:me(t)},atmosphericLight:{value:t.scene.fog.color}}),e.fragmentShader=h1+e.fragmentShader.replace("#include <map_fragment>",d1).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",u1).replace("#include <opaque_fragment>",p1).replace("#include <fog_fragment>","")}function x1(e){const t=new At({fog:!0,uniforms:{...wr.clone(Mr.fog),ripples:{value:me(e)},windTime:e.lampUniforms?.rainClock||{value:0},sunRay:{value:new Z(...Je(e.track)).normalize()}},vertexShader:`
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
      }`}),o=new Bt(8600,8700).rotateX(-Math.PI/2).translate(0,e.waterLevel,-1675);o.computeBoundingSphere();const s=new st(o,t);s.layers.enable(pt),s.name="Laguna Razim",e.put(s,4700,!0)}function ne(e,t,o=310){const s=[],n=[],a=[],i=[],r=[],h=et(o),l=(m,g,v)=>X(e.track.sample(m),g,v),f=(m,g,v,x)=>{const w=s.length/3;return s.push(m.x,m.y,m.z),a.push(g,v),i.push(x.r,x.g,x.b),w};function c(m,g,v,x,w=1,y=3.6,b=16777215){const k=[m,g,v,x].map(T=>T.isVector3?T:l(...T)),[M,z,C,S]=k,_=h(),P=h(),A=(M.distanceTo(z)+S.distanceTo(C))*.5/y,D=(M.distanceTo(S)+z.distanceTo(C))*.5/y,L=s.length/3;for(const[T,R]of k.entries()){const j=typeof w=="number"?w:w[T];f(R,_+(T===1||T===2?A:0),P+(T>1?D:0),Q(b,j))}n.push(L,L+1,L+2,L,L+2,L+3)}function p(m,g,v=1,x=3.6,w=16777215,y){const b=s.length;c(...m,v,x,w),c(...g.slice().reverse(),v,x,w);for(let k=0;k<4;k++){const M=(k+1)%4;c(m[M],m[k],g[k],g[M],v,x,w)}y&&qe({parts:r},y,b,s.length)}function d(m,g,v,x,w,y,b,k,M,z){const C=S=>[[S,v,w],[S,x,w],[S,x,y],[S,v,y]];p(C(m),C(g),b,k,M,z)}function u(m,g=221,v=!0){if(!s.length)return;const x=new st(dt(s,n,i,a),m);return r.length&&Ue(x,{parts:r}),x.name=t,x.castShadow=x.receiveShadow=x.userData.obstacle=v,x.layers.enable(pt),x.layers.enable(Wo),e.put(x,g,!1,165),x}return{P:l,vertex:f,quad:c,block:p,slab:d,ix:n,finish:u}}const v1={concrete_layers:"/ground/concrete_layers_diff.webp",old_stone_wall:"/ground/old_stone_wall_diff.webp",marble_cliff_06:"/ground/marble_cliff_06_diff.webp"};function bo(e,t="concrete_layers"){const o=new Mt({side:ct,roughness:.88,vertexColors:!0,map:e.texture(v1[t]),normalMap:e.texture("/ground/concrete_layers_nor_gl.webp",!0),normalScale:new mt(.65,.65)});return o.onBeforeCompile=s=>{ft(s,e,1.3),Dt(s,e,.61)},o}function b1(e){const[t,o]=e.track.bridge,s=.5*(t+o),{track:n,details:a}=e,i=n.width*.5+1.19,r=et(7429),h=ne(e,"Bicaz • river arch"),l=ne(e,"Bicaz • bridge parapets"),f=bo(e),c=bo(e,"old_stone_wall"),p=i+.427;ai(e,p,i-.875,.147,.45);const d=(m,g,v=0)=>[s-.758*m+(6.96+v)*Math.sin(g),m,-2.81+(2.19+v)*Math.cos(g)],u=(m,g,v)=>[d(m,g,.01),d(m,v,.01),d(m,v,.378),d(m,g,.378)];for(let m=0;m<31;m++){const g=Math.PI*(m/31-.5),v=Math.PI*((m+1)/31-.5);h.quad(d(-p,g),d(p,g),d(p,v),d(-p,v),.21,3.54);for(const x of[-1,1]){const w=x*p,y=d(w,g),b=d(w,v);h.quad(y,b,[b[0],w,-.11],[y[0],w,-.11],[.49,.49,.78,.78],3.16,14605256);const k=M=>u(w+x*M,g+.002,v-.002);l.block(k(.037),k(-.21),.89+.43*r())}}for(const m of[-1,1]){const g=m*p,v=m*i;for(const y of[-1,1]){const[b]=d(g,y*Math.PI/2),k=s+y*12.23;h.quad([b,g,-5.7],[b,g,-.11],[k,g,-.11],[k,g,-5.7],[.24,.71,.67,.26],3.16);const[M]=d(-g,y*Math.PI/2);m===1&&h.quad([b,g,-5.7],[M,-g,-5.7],[M,-g,-2.81],[b,g,-2.81],.43,3.04)}const x=9,w=(o-t+2)/x;for(let y=0;y<=x;y++){const b=t-1+y*w,k=n.sample(b),M=y===0||y===x,z=M?.24:.138,C=M?1.136:1.021,S=v+m*z,_=e.course?.box(X(k,S,.083),2*z,2*z,C+.017,k.heading,"stone",M?0:189,M?0:19700);_&&!M&&(_.railFace=2),l.slab(b-z,b+z,S-z,S+z,.083,C,1.14+.26*r(),2.13,16777215,_),l.slab(b-z-.03,b+z+.03,S-z-.026,S+z+.026,C,C+.1,.87,2.13,16777215,_),a.active=_;const P=(T,R,j,F,U,B)=>a.box(X(k,S,R,T),j,F,U,k.heading,B);if(M)for(let T=0;T<5;T++){const R=b+(y?1:-1)*(z+.009),j=.202+T*.146,F=(U,B)=>X(n.sample(R),S+U*m,B);a.face(F(-.19,j),F(.19,j+.126),F(.19,j+.272),F(-.19,j+.146),T%2?3684145:15790295)}else P(-z-.009,.87,.146,.11,.025,4341302),P(-z-.03,.87,.119,.076,.018,m===1?12794137:14803151);if(a.active=null,y===x)break;l.slab(b,b+w-.009,m*(i-.83),m*(i+.467),-.19,.146,.86+.18*r()),l.slab(b,b+w-.009,m*(i-.875),m*(i-.83),-.09,.147,1.53,2.66,y%2?6973540:16381665);const A=n.sample(b+z),D=n.sample(b+w-(y===x-1?.24:.138)),L=(T,R)=>X(T,v+m*.14,R);a.active=e.course?.panel(L(A,.407),L(D,.407),.476,67,9150,"steel"),a.active&&(a.active.railFace=3);for(const T of[.46,.824]){const R=L(A,T),j=L(D,T);a.beam(R,j,.096,.083,Q(4740179,.88+.33*r())),P(z+.039,T,.17,.147,.072,5128500),P(z+.046,T,.317,.055,.039,3683888)}a.active=null}}l.slab(t-.93,o+.93,-p,p,-.22,-.063,.61),h.finish(c,253),l.finish(f,274);for(const[m,g,v]of y1){const x=ne(e,"Bicaz • wall "+m,m),w=ne(e,"Bicaz • coping "+m,m+1),y=Math.ceil((g-m)/1.56),b=v*(n.width/2+.92);for(let k=0;k<y;k++){const M=ot(m,g,k/y),z=ot(m,g,(k+1)/y)-.022,C=n.sample(.5*(M+z)),S=k===0||k===y-1,_=.64+.24*r(),P=(S?.278:.414)+.05*r(),A=e.course?.box(X(C,b,-.084),.466,z-M,P+.187,C.heading,"stone",396,14600);x.slab(M,z,b-.222,b+.222,-.221,P,_,2.42,14604747,A),w.slab(M-.007,z+.007,b-.246,b+.246,P,P+.084,1.37*_,1.89,14933703,A),(k%5===1||S)&&P>.29&&(a.active=A,a.box(X(C,b-v*.228,P-.078),.038,.106,.166,C.heading,3749419),a.box(X(C,b-v*.25,P-.078),.015,.071,.133,C.heading,v>0?12074017:15131081),a.active=null)}x.finish(c,231),w.finish(f,231)}}const y1=[[1182,1253,1],[1282,1337,1],[1354,1439,1],[1447,1506,1],[1523,1627,1],[1657,1741,1],[1776,1836,1],[1840,1898,1],[2021,2103,-1],[2114,2171,-1],[2194,2296,-1],[2331,2363,-1],[2370,2474,-1],[2516,2620,-1],[2633,2686,-1],[2736,2782,-1],[2794,2847,-1]];function Ci(e){const t=new Mt({vertexColors:!0,side:ct,roughness:.89,metalness:0,map:e.texture("/ground/marble_cliff_06_diff.webp"),normalMap:e.texture("/ground/marble_cliff_06_nor_gl.webp",!0),normalScale:new mt(.94,.94)}),o={cracks:{value:e.texture("/ground/marble_cliff_01_diff.webp")},seams:{value:e.texture("/ground/marble_cliff_01_nor_gl.webp",!0)},lichen:{value:e.texture("/ground/mossy_rock_diff.webp")},stonePatch:{value:me(e)}};return t.onBeforeCompile=s=>{ft(s,e,1.2),Dt(s,e,.57),Object.assign(s.uniforms,o),s.fragmentShader=`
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
      `)},t}const Ws=e=>1-2*Math.abs(.5-e),Qo=[-3.68,-1.62,-.52,.07,.63,1.08,1.94,2.76,3.54,4.14,4.83,5.96,7.44,9.1,10.8,13.55,16.3,18.64,21.4,25.9,30.1,35.9,41.9,47.8,54,62,70,78,87,97,111,126,150];function w1(e){const t=Ci(e),o=e.track,s=et(2474),n=e.ledges=[],a=e.rockFeet=[];for(const i of kr){const[r,h,l,f,c,p]=i,d=Math.ceil((h-r)/(f<9?.77:1.43)),u=Qo.findIndex(S=>S>=c*1.245),m=u+4,g=[],v=[],x=[],w=[],y=[],b=.74+.48*s(),k=10*s(),M=10*s(),z=l<0;for(let S=0;S<=d;S++){const _=ot(r,h,S/d),P=o.sample(_),A=zr(_,i),D=Sr(_,i),L=v.length/3,T=Math.sin(.039*_)*.14+l*.173,R=.82+.48*W(.061*_,.87),j=1.77*W(.097*_,-9.6)-.74,F=e.ground(P.x+l*A*Math.cos(P.heading),P.z+l*A*Math.sin(P.heading)),U=nt(F-P.y,-6,9),B=H(2,11,D);let q=null;for(let N=0;N<m;N++){const G=N>u,V=Math.min(1,Math.max(0,Qo[Math.min(N,u)]/Qo[u])),I=N<4?Qo[N]:D*V,O=U+I,Y=_+.247*O*l,E=Ws(W(Y*.092,O*.041+M)),$=Ws(W(Y*.267,O*.086+M)),J=O+.18*_+.51*E,tt=Ws(W(_*.038,J*.299)),K=W(.0395*_,.083*O),rt=W(.66*O,.68*_)-.5,it=H(.52,.92,tt)*.94+.23*$,wt=nt((O+3)*.07);let ht=A+(.43*it+.46*$-.27)*R+rt*.17+.31*(K-.5);ht+=p*Math.max(0,I-4.1)*(.51+1.07*K),ht+=wt*B*(E*2.35+$*1.35+.75*tt-2.27)*nt(I*.14,.12,3.7),ht-=H(2.42,5.33,I)*(1-H(5.52,10,I))*j,ht=Math.max(I>3.6?3.4:4.39,ht);const jt=Math.abs(P.curvature);jt>.017&&l*P.curvature>0&&(ht=Math.min(ht,Math.max(A+.2,.88/jt)));let kt=O+Math.min(1,Math.max(0,I*.24))*(.45*(tt-.5)+.39*rt+1.58*(E-.5));if(G){const bt=N-u;ht=q.offset+[0,1.86,5.6,8.2][bt],kt=q.rise-(bt===3?D+12:bt*.89)}const Vt=G?q.drift:nt(I*.091,.22,1)*(.75*($-.5)+.15*rt),xt=X(P,l*ht,0,Vt);if(xt.y=P.y+kt,N===u&&(q={offset:ht,rise:kt,drift:Vt}),N===5&&(g[S]=xt,S%5===0&&a.push({x:xt.x,z:xt.z,top:D})),G&&N===u+1&&D>12&&s()<.35){const bt=e.nearest(xt.x,xt.z);bt.d>8&&xt.y>bt.y+6&&n.push({x:xt.x,z:xt.z,y:xt.y-1.6,h:3.3+s()*8.6})}v.push(xt.x,xt.y,xt.z);const ee=nt(H(-.3,4.5,I)*.47+.53),Ut=(.75+.42*E-.21*it+.28*K)*b*ee,ge=W(_*.094,O*.04)*.22;if(y.push(Ut*(.88+ge),Ut*.989,Ut*(1.09-ge)),x.push(k+(.123*_+T*kt*.095),M+(.123*xt.y-.032*_+.11*E)),S&&N){const bt=L+N,qt=bt-m;z?w.push(qt-1,bt-1,bt,qt-1,bt,qt):w.push(qt-1,bt,bt-1,qt-1,qt,bt)}}}for(const S of[0,d]){const _=v.length/3,P=o.sample(S===0?r:h);for(let D=0;D<m;D++){const L=3*(S*m+D),T=v[L],R=v[L+1],j=v[L+2],F=(T-P.x)*Math.cos(P.heading)+(j-P.z)*Math.sin(P.heading);v.push(T,R,j),x.push(k+F*.123,M+R*.123),y.push(y[L],y[L+1],y[L+2])}const A=_+m-1;for(let D=1;D<m-1;D++)S===0===z?w.push(A,_+D-1,_+D):w.push(A,_+D,_+D-1)}const C=new st(dt(v,w,y,x),t);if(C.name="Hășmaș • limestone "+r,C.castShadow=C.receiveShadow=C.userData.rockShadow=C.userData.obstacle=!0,C.layers.enable(pt),C.layers.enable(Wo),e.put(C,812,!1,290),e.course)for(let S=2;S<=d+1;S+=2){const _=g[S-2],P=g[Math.min(d,S)],A=P.clone().sub(_),D=_.clone().lerp(P,.5);D.y=Math.min(_.y,P.y)-4.5,e.course.box(D,.65+Math.hypot(A.x,A.z),.43,Math.max(8,c*.84),Math.atan2(A.z,A.x),"rock")}}}const le=4.05,Ye=1.81,M1=3.59,hs=(e,t=0)=>[(le+t)*Math.sin(e),Ye+(M1+t)*Math.cos(e)];function k1(e){const[t,o]=e.track.gallery,s=e.track.sample(t),n=e.track.sample(o),a=new Ct().makeRotationY(-s.heading);a.setPosition(s.x,s.y,s.z).invert();const i=bo(e,"marble_cliff_06");return i.normalMap=e.texture("/ground/marble_cliff_06_nor_gl.webp",!0),i.normalScale.set(.9,.9),i.onBeforeCompile=r=>{ft(r,e,1.43),r.uniforms.bore={value:a},r.uniforms.boreGrade={value:new mt(o-t,(n.y-s.y)/(o-t))},r.fragmentShader=`uniform mat4 bore; uniform vec2 boreGrade;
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
        vec3 vLamp=`)},i}function z1(e){const[t,o]=e.track.gallery,s=ne(e,"Bicaz • rock vault"),n=Math.ceil((o-t)*1.62),a=[[-le,-.46],[-le,.67],[-le,1.21]];for(let f=0;f<=32;f++)a.push(hs((f/32-.5)*Math.PI));a.push([le,1.21],[le,.67],[le,-.46]);const i=a.length;for(let f=0;f<=n;f++){const c=ot(t,o,f/n),p=e.track.sample(c),d=H(.98,3.8,Math.min(c-t,o-c));let u=0;for(let m=0;m<i;m++){const[g,v]=a[m];m&&(u+=Math.hypot(g-a[m-1][0],v-a[m-1][1]));const x=W(c*.69,u*1.37),w=W(c*.4+m*.023,3),y=d*(.034*W(c*.37,m*.41)+.012*x-.022),b=X(p,g*(1+y),v+Math.max(0,v-Ye)*y),k=s.vertex(b,c*.169,.169*u,Q(13158079,(.88+.34*x-.34*w)*(.48+.52*H(0,1.6,v))));f&&m&&s.ix.push(k-i-1,k-i,k,k-i-1,k,k-1)}}const r=ne(e,"Bicaz • drainage"),h=e.details;for(const f of[-1,1])for(let c=0;c<34;c++){const p=t+c*2,d=e.track.sample(p+1),u=.065+.82*(1-H(.2,8,Math.min(p-t+1,o-p-1)));r.slab(p,p+1.984,f*3.86,f*4.29,-.16,.122,u),r.quad([p,f*3.855,0],[p+1.98,f*3.855,0],[p+1.98,f*3.855,.109],[p,f*3.855,.109],u*(c%2?.24:1.75)),e.course?.box(X(d,f*4.31,-.34),.9,2.025,4.14,d.heading,"rock"),h.beam(X(d,f*3.82,2.64,-1.02),X(d,f*3.82,2.64,1.01),.045,.043,2631464),c%3===0&&(h.box(X(d,f*3.98,.51),.21,.195,.055,d.heading,1315608),h.box(X(d,f*3.955,.51,-.034),.103,.14,.015,d.heading,f>0?14896919:14803151))}const l=ne(e,"Bicaz • amber glass");for(let f=0;f<6;f++){const c=(f%2?-1:1)*3.68,p=ot(t,o,(f+.5)/6),d=e.track.sample(p);h.box(X(d,c,3.14),.44,.17,.97,d.heading,2499879),h.box(X(d,c*1.04,2.89),.061,.47,.064,d.heading,4078130),l.slab(p-.365,p+.365,c-.164,c+.164,2.986,3.07,1,1,16755796);for(let u=-2;u<=2;u++)h.box(X(d,c,2.982,u*.156),.35,.016,.018,d.heading,4143405)}l.finish(new ae({vertexColors:!0,color:new vt(4,4,4)}),165,!1),s.finish(k1(e),195),r.finish(bo(e),158)}function fa(e,t,o,s,n){const a=et(847+Math.round(t)),i=(r,h,l)=>[t+o*l,...hs(r,h)];for(let r=0;r<31;r++){const h=(r/31-.5)*Math.PI,l=((r+1)/31-.5)*Math.PI;s.quad(i(h,0,0),i(l,0,0),[t,hs(l,1.22)[0],7.04],[t,hs(h,1.22)[0],7.04],[.67,.67,.91,.91],2.92);const f=r===15,c=f?-.216:-.15-.032*a(),p=d=>[i(h+.002,0,d),i(l-.002,0,d),i(l-.002,f?.669:.53,d),i(h+.002,f?.669:.53,d)];n.block(p(c),p(.22),1.12+.51*a(),2.85,16183260)}n.slab(t-o*.237,t+o*.21,-5.7,5.7,6.83,7.17,1.34),n.slab(t-o*.294,t+o*.23,-5.8,5.8,7.17,7.292,.94);for(const r of[-1,1]){const h=r*le;s.quad([t,h,-.49],[t,r*5.27,-.49],[t,r*5.27,Ye],[t,h,Ye],[.39,.53,.97,.79],3.1),s.quad([t,h,Ye],[t,r*5.27,Ye],[t,r*5.27,7.04],[t,r*5.26,7.04],.74,3.1);const l=t-o*3.37;s.quad([t,r*5.25,-.6],[l,r*8,-.6],[l,r*8,2.7],[t,r*5.25,7.04],[.34,.37,.77,.94],3.5);for(let c=0;c<5;c++){const p=c*.403-.17;n.slab(t-o*.163,t+o*.22,h,r*(le+.538),p,p+.391,1.11+.53*a())}n.slab(t-o*.201,t+o*.16,h,r*(le+.621),1.698,Ye,1.72);const f=t-o*.194;for(let c=0;c<6;c++){const p=.14+.218*c;e.details.face(...[[f,r*4.13,p],[f,r*4.48,p+.19],[f,r*4.48,p+.408],[f,r*4.13,p+.218]].map(d=>n.P(...d)),c%2===0?2105373:15920857)}}}function S1(e){const[t,o]=e.track.gallery,s=ne(e,"Bicaz • tunnel spur"),n=et(2558),a=42;for(let i=0;i<=76;i++){const r=ot(t,o,i/76),h=H(0,12,Math.min(r-t,o-r));for(let l=0;l<=a;l++){const f=ot(-21,21,l/a),c=i<20?1:-1,p=i===0||i===76?0:Math.min(1,Math.min(i,76-i)*.32),d=W(.099*r,.093*f),u=6.72+p*(8+9*d)+h*(5.17+12.6*d+4.18*W(.327*r,f*.298)),m=s.P(r+c*(.11-.97*p+1.77*p*W(f*.33,r*.241)),f,u);h>.39&&n()<.131&&e.ledges.push({x:m.x,z:m.z,y:m.y-2.17,h:5.25+n()*9});const g=s.vertex(m,(f+.24*u)*.128,(u*.8+r*.742)*.128,Q(15592417,.63+.55*W(f*.37,r*.089)));i&&l&&s.ix.push(g-a-2,g-a-1,g,g-a-2,g,g-1)}}s.finish(Ci(e),518).userData.rockShadow=!0}function _1(e,t){const o=ne(e,"Bicaz • distance markers"),s=et(7677),n=-e.track.width/2-.952;for(let a=0;a<14;a++){const i=238+a*6.28,r=e.track.sample(i),h=e.course?.box(X(r,n),.38,.36,.78,r.heading,"stone",132,4650),l=(c,p)=>[[i-p,n-p,c],[i+p,n-p,c],[i+p,n+p,c],[i-p,n+p,c]],f=1.19+s()*.52;o.block(l(-.24,.232),l(.715,.168),f,1.7,16248537,h),o.block(l(.715,.169),l(.779,.128),f*.93,1.7,16775132,h)}o.finish(t,236)}function C1(e){const[t,o]=e.track.gallery,s=ne(e,"Bicaz • portal walls"),n=ne(e,"Bicaz • arch stones"),a=bo(e);z1(e),fa(e,t,1,s,n),fa(e,o,-1,s,n),S1(e),s.finish(bo(e,"old_stone_wall"),351),n.finish(a,328),_1(e,a)}const Et="#f2ecd8",Oe="#1b1b1b",Pe="#aa201b",Jo="#123658",P1="#e6ac2a",ha=["#184889","#f3be2b","#bf2b20"],Pi={start:[0,0,2048,236],finish:[0,236,2048,236],dacia:[0,472,1024,236],route:[1024,472,1024,236],flag:[0,708,475,316],stop:[475,708,316,316],go:[791,708,316,316],warning:[1107,708,316,316],ribbon:[1423,708,625,72],club:[1423,780,625,244]};function D1(e){return globalThis.document?.createElement?pe(2048,1024,t=>{const o=(d,u,m,g,v)=>{t.fillStyle=v,t.fillRect(d,u,m,g)},s=et(13401);function n(d,u,m,g,v,x=Oe,w='bold 144px "Barlow Condensed", Arial'){t.save(),t.font=w;const y=t.measureText(d);t.textBaseline="alphabetic",t.translate(u,m),t.scale(g/y.width,v/(y.actualBoundingBoxAscent||113)),t.fillStyle=x,t.fillText(d,0,0),t.restore()}function a(d,u,m,g,v,x){for(let w=0;w<x;w++)for(let y=0;y<v;y++)(y+w)%2===0&&o(d+m*y/v,u+g*w/x,m/v+.6,g/x+.6,Oe)}function i(d,u,m){const[g,v,x,w]=Pi[d];t.save(),t.translate(g,v),t.beginPath(),t.rect(0,0,x,w),t.clip(),o(0,0,x,w,u),m(x,w),t.strokeStyle="#2d210f69",t.lineWidth=2,t.strokeRect(4,4,x-8,w-8),t.strokeStyle="#ffffff86",t.strokeRect(7,7,x-14,w-14),t.strokeStyle="#432e1b70",t.lineWidth=1.6,t.setLineDash([6,3]),t.strokeRect(12,12,x-24,w-24),t.restore()}const r='400 134px "Archivo Black", Arial',h=!!e.andes,l=h?"BOGOTÁ":"DACIA",f=h?"RALLY":"RALIUL",c=e.id.startsWith("rally-")?"FRAILEJONES":h?"CIRCUNVALAR":"CARPAȚILOR",p=(e.sign||e.name).toLocaleUpperCase("ro-RO");for(const d of[!1,!0])i(d?"finish":"start",Et,(u,m)=>{o(18,18,462,m-36,Jo),n(l,46,155,405,85,Et,r),ha.forEach((g,v)=>o(29+v*146,m-38,147,10,g));for(const g of[515,1443])a(g,28,90,180,2,4);n(h?d?"META":"SALIDA":d?"SOSIRE":"START",686,190,676,147,Oe,r),o(u-480,23,448,11,Pe),n(f,u-460,101,395,56,Pe,r),n(c,u-468,180,415,63,Oe),o(u-480,205,448,9,Pe);for(const g of[19,u-19])for(const v of[20,m-20])t.fillStyle="#95663e",t.beginPath(),t.arc(g,v,8,0,Math.PI*2),t.fill(),t.fillStyle="#31231a",t.beginPath(),t.arc(g,v,5,0,Math.PI*2),t.fill()});i("dacia",Jo,()=>{n(l,164,165,696,113,Et,r),o(39,194,949,12,Et),o(39,24,949,11,Et)}),i("route",Et,()=>{o(21,22,989,12,Pe),n(f,68,128,255,68,Pe,r),n(c,363,128,591,67,Jo,r),o(68,164,894,6,Pe),o(68,184,898,10,Jo)}),i("club",Et,()=>{o(14,15,597,211,Pe),n("P.S. "+e.number,160,84,301,52,Et,r),n(p,33,185,550,78,Et)}),h?i("flag",Et,(d,u)=>{o(0,0,d,u*.5+1,"#fcd116"),o(0,u*.5,d,u*.25+1,"#003893"),o(0,u*.75,d,u*.25+1,"#ce1126")}):i("flag",Et,(d,u)=>ha.forEach((m,g)=>o(Math.floor(g*d/3),0,d/3+1,u,m)));for(const d of["stop","go","warning"])i(d,Et,()=>{t.beginPath(),t.arc(158,158,135,0,2*Math.PI),t.fillStyle=d==="warning"?P1:"#ce311e",t.fill(),t.strokeStyle=Oe,t.lineWidth=6,t.stroke(),t.translate(88,78),t.rotate(-.08),o(0,-5,9,174,Oe),d==="go"?o(5,0,135,89,Oe):(o(5,0,135,90,"#fff6de"),a(5,0,135,90,6,4),t.strokeRect(5,0,135,90))});i("ribbon",Et,(d,u)=>{t.transform(1,0,-.52,1,18,0);for(let m=0;m<4;m++)o(d*m/4,0,d/8,u,Pe)});for(let d=0;d<20690;d++){const u=s()<.52;t.globalAlpha=s()**2*.23,o(s()*2048,s()*1024,1+s()**5*17,.6+s()*2.5,u?Et:"#543e2a")}t.globalAlpha=1},!1):null}function A1(e){const t=e.texture("/ground/canvas.webp",!0),o=new Mt({map:D1(e.track),roughness:.89,side:ct,vertexColors:!0});return o.onBeforeCompile=s=>{ft(s,e,1.22),s.uniforms.weave={value:t},s.vertexShader=`attribute vec2 reverseInk;varying vec2 verso;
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
      `)},o}class T1{constructor(t,o,s){this.w=t,this.material=o,this.pos=[],this.uv=[],this.idx=[],this.col=[],this.back=[],this.panels=[],this.seed=s}put(t,o,s,n,{cols:a=18,rows:i=4,sag:r=0,luff:h=0,fly:l=!1,motion:f=0,plain:c=!1}={}){const p=this.pos.length/3,d=s.x-o.x,u=s.z-o.z,m=Math.hypot(d,u),g=-u/m,v=d/m,[x,w,y,b]=Pi[t],k=this.seed+(o.x+o.z*.7)*.612,M=t==="flag"?.09:.18,z=f>0,C=[];for(let S=0;S<=a;S++){const _=S/a,P=(x+5+_*(y-10))/2048,A=(x+y-5-_*(y-10))/2048,D=4*_*(1-_),L=l?_*_:D;for(let T=0;T<=i;T++){const R=T/i,j=1-(w+b-4-R*(b-8))/1024,F=4*R*(1-R),U=3.1*_+k,B=.46*Math.sin(_*54+R*1.23+k)+.39*Math.sin(119*_-R*2.83)+.23*Math.sin(199*_-R*1.78),q=h*(.15+.85*F)*B*D,N=(.5+.5*F)*Math.sin(k+_*7)*D*.34*h,G=o.x+_*d+(q+N)*g,V=o.y+(s.y-o.y)*_+R*n-L*r+.007*B*D,I=o.z+_*u+(q+N)*v,O=1-M*(.36+.69*W(_*14,R*2+k))*(1.17-.6*R),Y=c?1:1-.23*(1-Math.abs(B))*D,E=O*Y;if(this.pos.push(G,V,I),this.col.push(E,E*.977,E*.94),this.uv.push(P,j),this.back.push(t==="flag"||t==="ribbon"?P:A,j),z&&C.push({px:G,py:V,pz:I,alpha:U,u:_,v:R,belly:F,ripple:q,span:D,fall:L}),S>0&&T>0){const $=p+S*(i+1)+T;this.idx.push($-i-2,$-1,$-i-1,$-1,$,$-i-1)}}}z&&this.panels.push({base:p,folds:C,nx:g,nz:v,dx:d,dz:u,fly:l,phase:k,motion:f})}bake(){const t=this.geometry=dt(this.pos,this.idx,this.col,this.uv);t.setAttribute("reverseInk",new yt(this.back,2)),t.attributes.normal.setUsage(Qt),t.attributes.position.setUsage(Qt),t.boundingSphere.radius+=1;const o=new st(t,this.material);return o.name="Course flags and timing banners",o.castShadow=o.receiveShadow=o.userData.obstacle=!0,o.layers.enable(pt),this.w.put(o,324,!0),this.update(0),this.pos=this.idx=this.uv=this.back=this.col=null,o}update(t){if(this.last===t)return;this.last=t;const o=this.geometry.attributes.position,s=this.w.climate.wind,n=t*(1.7+.61*s),a=Math.sin(.73*t+this.seed)*.24+.17*Math.sin(1.71*t);for(const{base:i,folds:r,nx:h,nz:l,dx:f,dz:c,fly:p,phase:d,motion:u}of this.panels){let m=i;for(const{px:g,py:v,pz:x,alpha:w,u:y,v:b,belly:k,span:M,fall:z}of r){const C=Math.sin(w+y*2.4-n),S=Math.sin(11.13*y-n*2+d+b*.78),_=Math.sin(21*y+d-3.54*n+b*1.91),P=p?y:M,A=p?.96:.44+.36*k+.2*(1-b),D=u*P*A,L=D*((.56+a)*C+.32*S+.106*_+(p?.5:.23)),T=D*(.41*C+.21*S+.087*_),R=p?(1.07-.43*a+.37*S)*.084*z:0;o.setXYZ(m++,g+h*L-f*R,v+T,x+l*L-c*R)}}o.needsUpdate=!0,this.geometry.computeVertexNormals()}}function j1(e){const t=new Mt({map:e.texture("/ground/straw.webp"),roughness:.96,normalMap:e.texture("/ground/straw_nor.webp",!0),vertexColors:!0,side:ct});return t.normalScale.setScalar(.91),t.onBeforeCompile=o=>ft(o,e,1.3),t}function L1(e,t,o){const s=[],n=[],a=[],i=[],r={},h={p:[],indices:[],col:[]},l=new _r(.58,.404,1.04,2,.079),{position:f,uv:c,normal:p}=l.attributes,d=et(9941+Math.round(o));function u(g,v,x=1,w=0){const y=X(g,v);y.y=e.ground(y.x,y.z)-.038;const b={...g,heading:g.heading+w,bank:0},k=s.length,M=h.p.length,z=e.course?.box(y,.58,1.04,x*.398,b.heading,"bale",22*x,113*x);e.details.active=z;const C=(S,_,P)=>X(b,S,_,P);for(let S=0;S<x;S++){const _=s.length/3,P=w+(d()-.5)*.084,A=y.x+(d()-.5)*.037,D=y.z+(d()-.5)*.037,L=y.y+.202+S*.394,T=d(),R=d(),j=.81+.32*d(),F=(d()-.5)*.048;Object.assign(b,{heading:g.heading+P,x:A,y:L,z:D});const U=B=>Math.max(0,1-Math.abs(Math.abs(B)-.284)/.073);for(let B=0;B<f.count;B++){const q=f.getX(B),N=f.getY(B),G=f.getZ(B),V=W((q+T)*13+G*4.77,(G+R)*6+N*12)-.5,I=U(G),O=1+V*.12-.061*I,Y=C(q*O,N*O+F*q,-G),E=j*(.96+.21*V+.21*N-.13*I)*(S===0?.81+.91*N:1)*(S<x-1?.89-.4*N:1);s.push(Y.x,Y.y,Y.z);const $=Math.abs(p.getZ(B))>.56;a.push(T+c.getX(B)*($?.76:1.04),R+.46*c.getY(B)),i.push(E*1.03,E,E*.82),n.push(_+B)}for(const B of[-.284,.284]){const q=j>.91?9663044:5917489;for(const N of[-1,1])e.details.beam(C(N*.279,-.143,B),C(N*.279,.143,B),.012,.013,q),e.details.beam(C(N*.279,.144,B),C(N*.228,.195,B),.013,.014,q),e.details.beam(C(N*.279,-.144,B),C(N*.228,-.195,B),.013,.014,q);e.details.beam(C(-.23,.196,B),C(.23,.196,B),.012,.013,q)}for(let B=0;B<123;B++){const q=d()>.5?1:-1,N=d()<.61,G=N?(d()-.5)*.53:q*.254,V=(d()-.5)*.357,I=N?q*.49:(d()-.5)*.93,O=.054+d()**2*.136,Y=C(G,V,I),E=C(G+.12*(d()-.5),V+.116*(d()-.57),I+q*O),$=h.p.length/3,J=(.48+1.02*d())*j,tt=Q(12817746,J);h.p.push(...Y,Y.x+.004,Y.y+.005,Y.z,...E),h.col.push(...tt,...tt,...tt.multiplyScalar(1.11)),h.indices.push($,$+1,$+2)}}qe(r,z,k,s.length),qe(h,z,M,h.p.length),e.details.active=null}function m(){l.dispose();const g=new st(dt(s,n,i,a),t);Ue(g,r),g.name="Bound straw",g.castShadow=g.receiveShadow=!0,g.layers.enable(pt),e.put(g,168);const v=new st(dt(h.p,h.indices,h.col),new gt({vertexColors:!0,side:ct}));Ue(v,h),v.receiveShadow=!0,e.put(v,33)}return{stack:u,finish:m}}const F1=(e,t)=>e.edge?Math.max(e.edge(t,-1),e.edge(t,1)):e.width*.5;function R1(e,t,o){const s=F1(e.track,t),n=[],a=[],i=[],r=o?24:1,h=o?2:1,l=s*2/r,f=o?3:84,c=o?l:.134;for(let u=0;u<r;u++)for(let m=0;m<h;m++){const g=(u+m)%2;for(let v=0;v<=f;v++){const x=(u+v/f)*l-s,w=n.length/3;for(let y=0;y<2;y++){const b=t+c*(m+y-h*.5),k=e.andes?Cr(x):Io(x,b,s,e.gravel),M=X(e.track.sample(b),x,k+.005);n.push(M.x,M.y,M.z);const z=.54+.35*W(x*8,b*16);a.push(...Q(g?1644820:15328979,z))}v&&i.push(w-2,w,w-1,w-1,w,w+1)}}const p=new gt({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});p.onBeforeCompile=u=>ft(u,e,1.3);const d=new st(dt(n,i,a),p);d.name=o?"Finish line":"Starting line",d.receiveShadow=!0,e.put(d,146)}function B1(e){const{track:t,details:o}=e,s=A1(e),n=j1(e),a=[],i=(h,l,f=0)=>{const c=X(t.sample(h),l);return c.y=e.ground(c.x,c.z)+f,c},r=(h,l,f=.012)=>e.cables?.run([h,l],f);for(const h of[!1,!0]){let k=function(M,z,C,S=.735,_=1.35){const P=z*((t.edge?.(M,z)??p(z))+1.398);if(d(M,P))return;const A=t.sample(M),D=i(M,P,_),L=new Z(Math.cos(A.heading),0,Math.sin(A.heading)),T=new Z(Math.sin(A.heading),0,-Math.cos(A.heading));o.beam(i(M,P,-.13),D,.061,.071,5982262);const R=D.clone().addScaledVector(so,-S*.5).addScaledVector(T,-.047);o.box(R,S+.036,S+.036,.031,A.heading,4537904);const j=R.clone().addScaledVector(so,-S*.5).addScaledVector(T,-.02);m.put(C,j.clone().addScaledVector(L,-S*.5),j.clone().addScaledVector(L,S*.5),S,{cols:1,rows:1,plain:!0})};const l=h?t.length:9,f=t.sample(l),c=[-1,1].map(M=>t.edge?.(l,M)??t.width*.5),p=M=>c[M<0?0:1],d=(M,z)=>{const C=X(t.sample(M),z);return!!e.survey?.traffic?.(C.x,C.z)},u=M=>d(l,M*(p(M)+1.236))||d(l,M*(p(M)+.7))?.48:1.236,m=new T1(e,s,l*.015),g=L1(e,n,l);a.push({cloth:m,s:l});const v=(M,z,C=0)=>X(f,M,z,C),x=M=>p(M)+u(M),w=M=>x(M)-.15,y=4.64,b=1.04;m.put(h?"finish":"start",v(-w(-1),y-b),v(w(1),y-b),b,{cols:91,rows:10,sag:.248,luff:.051,motion:.126});for(const M of[-1,1]){const z=w(M),C=p(M),S=u(M)<1,_=M*x(M),P=M*.035,A=(F,U=0)=>v(_+F*P*.3,F,U);e.course?.post(A(0),.085,4.87,"timber");for(let F=0;F<18;F++){const B=F*.29-.25,q=F<8?F%2?11021601:15261385:F%2?9667185:10194038,N=.153-.0026*F;o.beam(A(B),A(B+.29+.002),N,N,q)}for(const F of[y-b,y]){const U=v(M*z,F);o.box(A(F),.173,.084,.173,f.heading,4471604);for(const B of[-.034,.034])r(A(F,B),U,.021);o.box(A(F-.15),.145,.037,.145,f.heading,3684150)}for(const F of[-1,1]){const U=l+F*2.35,B=_+M*(e.alpine&&M<0?.94:1.524);if(d(U,B))continue;const q=i(U,B,.24);o.beam(i(U,B,-.18),q,.054,.054,8545347),r(A(y-.15,F*.04),q,.015)}const D=e.forest?1.19:1.42,L=e.alpine?1:-1,T=A(y+.19),R=T.clone().add(X({...f,x:0,y:0,z:0,slope:0},L*D*.901,0,.4*D)),j=A(5.96);o.beam(A(4.77),j,.053,.055,10591112),o.box(j,.078,.091,.077,f.heading,13414252),m.put("flag",T,R,D*.635,{fly:!0,cols:26,rows:9,luff:.132,motion:e.alpine?.34:.27,sag:e.forest?.28:.145}),S||(g.stack(t.sample(l-.67),_,2),g.stack(t.sample(l+.57),_,2,M*.037),g.stack(t.sample(l-1.79),_+M*.07,1,M*.064));for(const F of[-1,1]){const U=F<0,B=h?U?-14.2:3.1:U?-22.1:3.3,q=h?U?3:6:U?6:3,N=3.46,G=M*(C+(e.alpine&&M<0?1.93:2.26));let V;for(let I=0;I<=q;I++){const O=l+B+I*N,Y=t.edge?.(O,M)??C,E=G+M*(Y-C+.139*Math.sin(I*1.67)+.119*W(O,M));if(t.edge&&(S||d(O,E)||d(O,E+M*.5))){V=null;continue}const $=1.021+.102*W(O,1),J=i(O,E,$);o.beam(i(O,E,-.18),J,.067,.067,8676426);const tt=i(O,E,.953);if(o.box(tt,.077,.064,.071,f.heading,14929323),V){const K=M>0,rt=K?tt:V,it=K?V:tt;if(U?h?I===1:I===2||I===4:I===1||I===3){const ht=I===1||I===4?"dacia":"route";m.put(ht,rt.clone().addScaledVector(so,-.747),it.clone().addScaledVector(so,-.747),.77,{cols:27,rows:5,sag:.065,luff:.024,motion:.046})}else m.put("ribbon",rt,it,.069,{cols:17,rows:1,sag:.116,luff:.014,motion:.039})}V=tt}}}if(h)for(const M of[-1,1])k(l-101,M,"warning",.796,1.51),k(l-3.72,M,"stop");else{k(2.42,1,"go",.68,1.25);const M=p(-1),z=i(l-2.85,-M-1.95,.79),C=i(l-2.85,-M-.55,.79);if(z.y=C.y=(z.y+C.y)*.5,!d(l-2.85,-M-1.2)){for(const S of[z,C])o.beam(S.clone().addScaledVector(so,-1.03),S.clone().addScaledVector(so,.59),.052,.052,7428157);m.put("club",z,C,.57,{cols:12,rows:3,sag:.016,luff:.014,motion:.024})}}m.bake(),g.finish(),R1(e,h?l:2.21,h)}e.waveFlags=(h,l)=>{for(const f of a){const c=Math.abs(f.s-h);c>170||f.cloth.update(c<48?l:Math.floor(l*15)/15)}}}const so=new Z(0,1,0),U1=new Z(0,1,0),q1=new Z,bn=new ue,N1=new ue,Uo=new Z,yn=new Z,qo=new Z,lo=new Z;function da(e,t,o,s){const n=t.seam+o*t.span,a=e.track.sample(n),i=t.side*(e.track.width*.5+1.24),r=X(a,i,.66);Uo.set(Math.sin(a.heading),0,-Math.cos(a.heading));const h=yn.set(Math.cos(a.heading),0,Math.sin(a.heading)).multiplyScalar(t.side),l=r.clone().addScaledVector(h,t.span*.83),f=nt(r.y-e.ground(l.x,l.z)-.23,.42,t.span*.92),c=Math.max(0,s-t.at),p=(o>0?1.38:1.55)*(1-Math.exp(-7.3*c)*Math.cos(5.3*c)),d=(Math.asin(f/t.span)+.028)*H(.03,.93,c)+Math.sin(17*c)*.19*Math.exp(-3.2*c),u=new ue().setFromAxisAngle(U1,t.side*o*p),m=new ue().setFromAxisAngle(Uo,t.side*d);return{base:r,rotation:u.premultiply(m),age:c}}function I1(e,t,o){const{s,t:n,hand:a}=e;let i=0,r,h=1/0;for(const l of t){const{hit:f}=l;if(!(o<f.at))if(f.open){const c=Math.abs(s-f.seam);c<h&&c<f.span-1e-5&&(h=c,r=l)}else{const c=o-f.at;i=Math.max(i,Pr(f,s)*(1-Math.exp(-14*c)*Math.cos(23*c)))}}if(!r&&!i)return!1;if(lo.set(0,0,0),qo.copy(e.centre),Uo.set(Math.sin(n.heading),0,-Math.cos(n.heading)),yn.set(Math.cos(n.heading),0,Math.sin(n.heading)),r){const l=r.hit,f=h<1e-5?a:Math.sign(s-l.seam),{base:c,rotation:p,age:d}=f>0?r.a:r.b;lo.copy(qo).sub(c).applyQuaternion(p).add(c).sub(qo);const u=(1-h/l.span)**2*H(0,.41,d),m=l.side*u*(.65+.54*f);bn.copy(p).multiply(N1.setFromAxisAngle(Uo,m)),lo.y+=u*(.13*f-.068)}else{const l=t[0].hit.side;lo.addScaledVector(yn,i*l),lo.y=-i*i*.55,bn.setFromAxisAngle(Uo,l*i*1.04)}return!0}function ua(e,t,o){for(const s of e.parts){if(!s)continue;const n=s.g.attributes.position;s.original??=n.array.slice(),n.array.set(s.original)}if(t.length){for(const s of e.rows)if(I1(s,t,o))for(let n=0;n<e.parts.length;n++){const a=e.parts[n];if(!a)continue;const i=a.g.attributes.position.array;for(let r=s.first[n];r<s.last[n];r+=3)q1.fromArray(a.original,r).sub(qo).applyQuaternion(bn).add(qo).add(lo).toArray(i,r)}}for(const s of e.parts)s&&(s.g.attributes.position.needsUpdate=!0,s.g.computeVertexNormals(),s.g.computeBoundingSphere(),t.length||(s.original=null))}function V1(e,t){let o=null,s=-1/0,n=-1/0,a=[];return(i=[],r=0)=>{if(!(o===i&&(r===s||r>=n&&s>=n))){if(o!==i||r<s){o=i,n=-1/0;const h=new Set(a);a=[];for(const l of t){const f=i.filter(c=>c.side===l.side&&c.start===l.start&&c.station+3*c.step>=l.from&&c.station-3*c.step<=l.to);if(f.length){h.delete(l),l.hits=f,a.push(l);for(const c of f)n=Math.max(n,c.at+1.42)}}for(const l of h)ua(l,[],r),l.hits=null}s=r;for(const h of a){const l=h.hits.map(f=>f.open?{hit:f,a:da(e,f,1,r),b:da(e,f,-1,r)}:{hit:f});ua(h,l,r)}}}}const E1=[[88,-151,.59],[80,-155,.72],[75,-153,.86],[12,-127,.96],[4,-123,1],[0,-114,.97],[0,-83,.87],[3,-75,.78],[9,-70,.83],[57,-29,.61],[68,-18,.47],[70,-12,.34],[70,12,.44],[68,18,.59],[57,29,.7],[9,70,.93],[3,75,.94],[0,83,1],[0,114,1],[4,123,1],[12,127,1],[75,153,.98],[80,155,1],[88,151,.9]];function W1(e){const t=new Mt({map:e.texture("/ground/rusty_metal_04_diff.webp"),roughness:.59,metalness:.61,envMapIntensity:.97,vertexColors:!0,side:ct});return t.onBeforeCompile=o=>{ft(o,e,1.35),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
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
      `)},t}function Os(){return{p:[],uv:[],col:[],idx:[]}}function Gs(e,t,o,s,n,a){if(!t.p.length)return;const i=new st(dt(t.p,t.idx,t.col,t.uv),o);return i.name=n,i.castShadow=a,i.receiveShadow=!0,a&&i.layers.enable(pt),e.put(i,s,!1,139),{g:i.geometry}}function pa(e,t,o,s,n,a,i){const r=e.p.length/3,h=(l,f,c,p)=>{const d=X(t,o+s*l,f+n,c+a);e.p.push(...d),e.uv.push(c+a,f+n),e.col.push(p,.37,0)};h(-.015,0,0,1.33);for(let l=0;l<6;l++)h(-.001,Math.sin(l*at/6)*i,Math.cos(l*at/6)*i,.78);for(let l=0;l<6;l++)e.idx.push(r,r+1+l,r+1+(l+1)%6)}function O1(e,t,o,s,n,a){const i=t.p.length/3;e.box(X(o,s+a*.018,n-.066),.064,.157,.031,o.heading,3619381),e.box(X(o,s,n),.116,.162,.036,o.heading,3158581);for(const[r,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.p.push(...X(o,s+r*.041,n+h*.059,-.023)),t.uv.push(.53+.036*r,.41+.057*h),t.col.push(1,0,a>0?.48:1);t.idx.push(i,i+1,i+2,i,i+2,i+3)}function G1(e,t,o,s,n,a,i){const{track:r}=e,{count:h,step:l}=Ar(t,o),f=s*(r.width*.5+1.24),c=p=>{const d=t+p*l,u=r.sample(d),m=1-H(0,5.47,Math.min(o-d,d-t)),g=.668+.053*(W(d*.27,s)-.5)-.763*m,v=f+s*(m*.116+.034*W(d*.461,s));return{s:d,t:u,edge:v,h:g}};for(let p=0;p<h;p+=32){const d=Os(),u=Os(),m=Os(),g=[],v=new js(e);v.bucket=()=>m,m.pos=m.p,m.uv=null;const x=()=>[d.p.length,u.p.length,m.p.length],w=Math.min(h,p+32);let y=-1;for(let k=p;k<w;k++)for(let M=0;M<=2;M++){const z=k*2+M,{s:C,t:S,edge:_,h:P}=c(z/2),A={s:C,t:S,centre:X(S,_,P),hand:M===2?-1:1,first:x()};g.push(A);const D=W(C*.067,s)*.82+.18*W(C*.783,s),L=d.p.length/3;for(const[B,[q,N,G]]of E1.entries()){const V=X(S,_+s*q*.001,P+N*.001);if(d.p.push(...V),d.uv.push(C*.54,N*62e-5+.467+s*.178),d.col.push(G,D,0),B&&M){const I=L+B,O=y+B;d.idx.push(I-1,I,O-1,O-1,I,O)}}if(y=L,A.last=x(),M===1||M===2&&k+1!==h||P<.12)continue;const T=_+s*.233,R=P+.031,j=X(S,T,0),F=Math.min(P-.38,e.ground(j.x,j.z)-j.y-.14),U=(B,q,N,G,V)=>v.box(X(S,T+s*B,(R+F)*.5,q),N,R-F,G,S.heading,V);U(0,0,.123,.023,5396309),U(0,-.061,.12,.021,7961462),U(0,.061,.118,.016,6514530),v.box(X(S,_+s*.146,P),.123,.186,.157,S.heading,5593171),v.box(X(S,_+s*.06,P),.017,.055,.132,S.heading,9145219),pa(u,S,_+s*.051,s,P,0,.025);for(const B of[-1,1])for(const q of[-1,1])pa(u,S,_,s,P+B*.097,q*.067,.022);z%8===4&&P>.54&&O1(v,d,S,_+s*.058,P+.219,s),A.last=x()}const b=[Gs(e,d,n,e.range,"Zinc barrier",!0),Gs(e,u,n,47,"Splice bolts",!1),Gs(e,m,a,e.range,"Guardrail posts",!0)];i.push({start:t,side:s,from:t+p*l,to:t+w*l,rows:g,parts:b})}}function $1(e){const t=Dr(e.track);if(e.alpine&&t.push([-146,-28,-1],[e.track.length+34,e.track.length+153,-1]),e.forest&&t.push([-124,-31,-1],[e.track.length+45,e.track.length+111,1]),!t.length)return;const o=W1(e),s=new gt({vertexColors:!0,side:ct});s.onBeforeCompile=a=>ft(a,e,.64);const n=[];for(const a of t)G1(e,...a,o,s,n);e.moveRails=V1(e,n)}const Po="#ca291c",ma="#164e88",Lt="#f5f2e3",ts="#141c22",Di=[14,15,2];function Y1(e){function t(o,s,n,a,i,r=ts){o.font="900 "+i+"px Arial, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillStyle=r,o.fillText(s,n,a,460)}return pe(2048,1024,o=>{function s(n,a,i){o.save(),o.translate(n%4*512,Math.floor(n/4)*256),o.fillStyle=a,o.fillRect(0,0,512,256),i(o),o.restore()}for(let n=0;n<2;n++){const{andes:a}=e;s(n,a?"#f0b80e":Lt,i=>{i.fillStyle=a?ts:Po,n&&i.transform(-1,0,0,1,512,0),i.beginPath(),i.moveTo(64,0),i.lineTo(260,0),i.lineTo(454,128),i.lineTo(260,256),i.lineTo(64,256),i.lineTo(260,128),i.fill(),i.lineWidth=7,i.strokeStyle="#36372e",i.strokeRect(4,4,504,248)}),s(4+n,a?"#0d6a43":Lt,i=>{i.strokeStyle=a?Lt:ts,i.lineWidth=10,i.strokeRect(9,9,494,238);const r=e.id==="bicaz"?["Lacu Roșu","Bicaz-Chei"]:e.id==="dobrogea"?["Tulcea","Agighiol"]:a?e.signs:["Mărișel","Măguri"];t(i,r[n],256,140,Math.min(100,840/r[n].length),a?Lt:ts)}),s(6+n,ma,i=>{i.strokeStyle=Lt,i.lineWidth=8,i.strokeRect(10,10,492,236),t(i,n?"Păltiniș":"Bâlea Lac",255,137,94,Lt)})}s(8,"transparent",n=>{n.scale(2,1),n.lineJoin="round",n.fillStyle=Lt,n.strokeStyle=Po,n.lineWidth=20,n.beginPath(),n.moveTo(128,18),n.lineTo(239,227),n.lineTo(17,227),n.closePath(),n.fill(),n.stroke(),t(n,"!",128,157,137)}),s(9,"transparent",n=>{n.scale(2,1),n.fillStyle=Lt,n.strokeStyle=Po,n.lineWidth=22,n.beginPath(),n.arc(128,128,114,0,Math.PI*2),n.fill(),n.stroke(),t(n,"40",128,139,125)}),e.id==="bicaz"&&s(10,ma,n=>{n.strokeStyle=Lt,n.lineWidth=7,n.strokeRect(10,10,492,236),t(n,"Tunel",256,47,51,Lt),t(n,"Lacu Roșu",256,101,46,Lt),t(n,"Cheile Bicazului",256,151,47,Lt),t(n,"Lungime "+(e.gallery[1]-e.gallery[0])+" m",256,209,43,Lt)});for(const[n,a]of Di.entries())s(a,Lt,i=>{i.fillStyle=Po,i.fillRect(0,0,512,78),i.save(),i.scale(2.4,1),t(i,"7C",107,44,68,Lt),t(i,1800+n*50,107,147,83),t(i,"m",107,220,53),i.restore()});for(let n=0;n<2;n++)s(12+n,Lt,a=>{a.fillStyle=Po,a.fillRect(0,0,512,75),a.save(),a.scale(2,1),t(a,"SECTOR",128,43,50,Lt),t(a,String(n+1),128,173,170),a.restore()})},!1)}function H1(e){e.sightLines=[];const t=[],o=[],s=[],n={};let a;function i(h,l,f,c,p,d,u=!0,m=0){const g=X(h,l,f,m),v=d===8||d===9;if(u){e.sightLines.push({x:g.x,z:g.z,heading:h.heading,width:c});const b=X(h,l,f,m+.096),k=e.ground(b.x,b.z);(!a||Math.hypot(a.x-b.x,a.z-b.z)>.02)&&(a=e.course?.post({x:b.x,z:b.z,y:k},.05,g.y-k+p*.5,"sign",19+c*p*5,732)),a&&(a.faceWidth=Math.max(a.faceWidth||0,c),a.h=Math.max(a.h,g.y-k+p*.5)),e.details.active=a,e.details.box([b.x,(g.y+k)*.5-.12,b.z],.065,g.y-k+.35,.065,h.heading,9803922),v||e.details.box(X(h,l,f,m+.036),c,p,.058,h.heading,7567220);for(const M of v?[]:[-1,1])e.details.box(X(h,l,f+p*.36*M,m+.074),c*.87,.034,.022,h.heading,10066840),e.details.box(X(h,l,f+p*.36*M,m-.004),.015,.015,.013,h.heading,10067097)}const x=d%4,w=3-Math.floor(d/4),y=t.length/3;for(const[b,k]of[[0,0],[1,0],[1,1],[0,1]]){const M=(b-.5)*c;t.push(g.x+M*Math.cos(h.heading),g.y+(k-.5)*p,g.z+M*Math.sin(h.heading)),s.push((x+.009+.982*b)*.25,(w+.016+.968*k)*.25)}o.push(y,y+1,y+2,y,y+2,y+3),qe(n,e.details.active,y*3,t.length),e.details.active=null}function r(){const h=globalThis.document?.createElement?Y1(e.track):null,l=new gt({map:h,side:ct,alphaTest:.49});l.onBeforeCompile=c=>ft(c,e,1.9);const f=new st(dt(t,o,null,s),l);Ue(f,n),f.userData.obstacle=!0,f.castShadow=!1,f.receiveShadow=!0,f.layers.enable(Wo),e.group.add(f)}return{put:i,finish:r}}function X1(e){const{track:t,forest:o,alpine:s,details:n}=e,a=t.width/2,i=H1(e);B1(e);for(let r=0;r<t.splits.length;r++){const h=t.sample(t.splits[r]);i.put(h,(t.edge?.(h.s,1)??a)+1.04,1.44,.65,.82,12+r)}if(e.andes)return i.finish();if($1(e),s){if(i.put(t.sample(48),a+1.5,2.04,2.3,.77,6),t.gallery){const r=t.sample(t.gallery[0]-38);i.put(r,a+1.31,1.52,.88,.88,9),i.put(r,a+1.31,2.5,1.03,1.03,8)}for(let r=81;r<t.length;r+=47){if(t.falls&&Math.abs(r-t.falls)<11||t.gallery&&r>t.gallery[0]-1&&r<t.gallery[1]+1)continue;const h=t.sample(r),l=-Vo(r)*(a+.99);n.active=e.course?.post(X(h,l),.046,1.89,"post",6,151),n.box(X(h,l,.84),.067,2,.067,h.heading,12893609),n.box(X(h,l,1.68),.07,.42,.07,h.heading,11741208),n.active=null}for(const[r,h]of Di.entries()){const l=1800+50*r,f=t.points.find(p=>p.y+t.startAltitude>l);if(!f)continue;const c=a+.93;n.active=e.course?.box(X(f,c),.475,.34,.935,f.heading,"stone",140,5e3),n.box(X(f,c,.35),.47,1.12,.33,f.heading,14605256),n.box(X(f,c,.84),.475,.19,.34,f.heading,11415584),i.put(f,c,.55,.457,.76,h,!1,-.181)}}else e.steppe?(i.put(t.sample(48),a+1.77,1.81,2.34,.81,4),i.put(t.sample(2647),a+1.68,1.81,2.47,.85,5)):e.gorge?(i.put(t.sample(54),a+1.67,1.91,2.6,.89,4),i.put(t.sample(278),a+1.53,1.87,2.03,1.32,10),i.put(t.sample(300),a+1.05,1.65,.85,.85,9),i.put(t.sample(2976),a+1.67,1.91,2.6,.89,5)):o?i.put(t.sample(53),a+1.5,1.71,2.3,.77,7):(i.put(t.sample(66),a+1.67,1.91,2.6,.89,4),i.put(t.sample(1680),a+1.67,1.91,2.6,.89,5));for(let r=34-4*(o?34:22);r<t.length+116;r+=o?34:22){if(e.gorge&&(r>235&&r<334||r>1170&&r<2881)||r<34&&r>-31||r>t.length-12&&r<t.length+29||t.falls&&Math.abs(r-t.falls)<13||t.gallery&&r>t.gallery[0]-1&&r<t.gallery[1]+1||t.bridge&&r>t.bridge[0]-6&&r<t.bridge[1]+6)continue;const h=t.sample(r);for(const l of s?[-Vo(r)]:[-1,1]){const f=(a+(o?1.07:.89))*l;if(e.hamlet){const c=X(h,f);if(e.hamlet.clear(c.x,c.z,1.19))continue}n.active=e.course?.post(X(h,f),.077,.864,"post",9,241),n.box(X(h,f,.342),.135,1.05,.094,h.heading,15066327),n.box(X(h,f,.642),.141,.272,.098,h.heading,2435368),n.box(X(h,f,.64,-.054),.08,.099,.022,h.heading,l===1?12920342:14934223),n.active=null}}for(const r of t.notes){if(r.severity>4&&!r.hairpin)continue;const h=r.dir==="left"?1:-1,l=r.hairpin?6:r.severity<3?4:2;for(let f=0;f<l;f++){const c=t.sample(r.s+r.len*(.19+.57*f/(l-1))),p=h*(a+(s?1.35:1.55));i.put(c,p,1.43,.68,.78,h===1?1:0)}r.hairpin&&i.put(t.sample(r.s-32),a+1.13,1.37,.74,.72,8)}i.finish()}const Ze=Object.fromEntries(Object.entries(Tr).map(([e,t])=>{if(!ho[e])return[e,t];const o=[...t];return ho[e].names.forEach((s,n)=>o[ho[e].from+n]=s),[e,Array.from(o,s=>s??"")]})),Ai=e=>/^(asfalto|destapado|grava$|roca_via|cemento_)/.test(e),ga=(e,t)=>e*32768+t,wn=3,K1=Ze.a.map(e=>Ai(e)?2:["anden","patio","i_qanden"].includes(e)?1:e==="prado"?wn:0),Z1=(e,t)=>e.sheet==="a"?K1[t]:e.sheet==="b"?1:0;function Q1({meshes:e,route:t},o,s){const n=xa(e.filter(a=>a.sheet.startsWith("fondo")||a.tier==="far"&&a.sheet.startsWith("o-")),256,()=>32,o,s);return xa(e.filter(a=>a.tier==="ground"),32,(a,i)=>t.distance(a*32+16,i*32+16)<66?64:16,o,n.height)}function xa(e,t,o,s,n){const a=new Map;function i(c,p){const d=ga(c,p);let u=a.get(d);if(!u){const m=o(c,p);u={n:m,step:t/m,h:new Float32Array((m+1)**2).fill(NaN),kind:new Uint8Array((m+1)**2)},a.set(d,u)}return u}const r=(c,p,d,u)=>{if(Math.abs(d-u)<.7)return d>u;const m=s(c,p).y;return Math.abs(d-m)<Math.abs(u-m)};for(const c of e){const{position:p,index:d,layer:u}=c;for(let m=0;m<d.length;m+=3){const g=d[m]*3,v=d[m+1]*3,x=d[m+2]*3,w=p[g],y=p[g+1],b=p[g+2],k=p[v]-w,M=p[v+1]-y,z=p[v+2]-b,C=p[x]-w,S=p[x+1]-y,_=p[x+2]-b,P=k*_-z*C;if(Math.abs(P)<1e-5||Math.abs(P)<.25*Math.hypot(M*_-z*S,P,k*S-M*C))continue;const A=Z1(c,u[d[m]]),D=w+Math.min(0,k,C),L=w+Math.max(0,k,C),T=b+Math.min(0,z,_),R=b+Math.max(0,z,_);for(let j=Math.floor((D-.001)/t);j<=Math.floor((L+.001)/t);j++)for(let F=Math.floor((T-.001)/t);F<=Math.floor((R+.001)/t);F++){const{n:U,step:B,h:q,kind:N}=i(j,F),G=Math.max(0,Math.ceil((D-j*t)/B-.001)),V=Math.min(U,Math.floor((L-j*t)/B+.001)),I=Math.max(0,Math.ceil((T-F*t)/B-.001)),O=Math.min(U,Math.floor((R-F*t)/B+.001));for(let Y=I;Y<=O;Y++)for(let E=G;E<=V;E++){const $=j*t+E*B,J=F*t+Y*B,tt=$-w,K=J-b,rt=(tt*_-K*C)/P,it=(k*K-z*tt)/P;if(rt<-.002||it<-.002||rt+it>1.002)continue;const wt=y+rt*M+it*S,ht=E+Y*(U+1);q[ht]===q[ht]&&!r($,J,wt,q[ht])||(q[ht]=wt,N[ht]=A)}}}}for(const[c,{n:p,step:d,h:u}]of a){const m=Math.floor(c/32768+.5),g=c-m*32768;let v=[];for(let x=0;x<u.length;x++)u[x]!==u[x]&&v.push(x);for(;v.length&&v.length<u.length;){const x=[];for(const w of v){const y=w%(p+1),b=(w-y)/(p+1);let k=0,M=0;for(const[z,C]of[[-1,0],[1,0],[0,-1],[0,1]]){if(y+z<0||b+C<0||y+z>p||b+C>p)continue;const S=u[w+z+C*(p+1)];S===S&&(k+=S,M++)}M&&x.push([w,k/M])}if(!x.length)break;for(const[w,y]of x)u[w]=y;v=v.filter(w=>u[w]!==u[w])}for(const x of v){const w=x%(p+1);u[x]=n(m*t+w*d,g*t+(x-w)/(p+1)*d)}}const h=(c,p)=>a.get(ga(Math.floor(c/t),Math.floor(p/t)));function l(c,p){const d=h(c,p);if(!d)return n(c,p);const{n:u,step:m,h:g}=d,v=(c-Math.floor(c/t)*t)/m,x=(p-Math.floor(p/t)*t)/m,w=Math.min(u-1,Math.floor(v)),y=Math.min(u-1,Math.floor(x)),b=v-w,k=x-y,M=w+y*(u+1);return(g[M]*(1-b)+g[M+1]*b)*(1-k)+(g[M+u+1]*(1-b)+g[M+u+2]*b)*k}function f(c,p){const d=h(c,p);if(!d)return 0;const{n:u,step:m,kind:g}=d;return g[Math.round((c-Math.floor(c/t)*t)/m)+Math.round((p-Math.floor(p/t)*t)/m)*(u+1)]}return{height:l,kind:f}}const Mn={a:["/circunvalar/pista/a0.webp","/circunvalar/pista/a1.webp","/circunvalar/pista/a2.webp"],b:["/circunvalar/pista/b0.webp","/circunvalar/pista/b1.webp"],c:["/circunvalar/pista/c0.webp"],l:["/circunvalar/pista/luces.webp"]},Ti={pintura:"/circunvalar/pista/pintura.webp",senales:"/circunvalar/pista/senales.webp",fondo0:"/circunvalar/pista/fondo0.webp",fondo1:"/circunvalar/pista/fondo1.webp",fondo2:"/circunvalar/pista/fondo2.webp",fondo3:"/circunvalar/pista/fondo3.webp",fondo4:"/circunvalar/pista/fondo4.webp",fondo5:"/circunvalar/pista/fondo5.webp",fondo6:"/circunvalar/pista/fondo6.webp",i_rmural:"/circunvalar/pista/i_rmural.webp",i_rtoreto:"/circunvalar/pista/i_rtoreto.webp",i_rvolqueta:"/circunvalar/pista/i_rvolqueta.webp"},va={a:1024,b:512,c:512,l:512};for(const e in ho)Mn[e][ho[e].from/{a:16,b:64,c:32}[e]]=ho[e].page;Object.assign(Ti,{bordes:"/circunvalar/cerros/bordes.webp",rotulos:"/circunvalar/cerros/rotulos.webp"},Object.fromEntries(Object.entries(gi).map(([e,[t]])=>[e,t])));function J1(e,t){const o=va[t]/({half:2,quarter:4}[e.textures]??1),s=e.trackLayers?.[t]??Ze[t].map((u,m)=>m),n=s.length,a=t==="c",i=new Uint8Array(o*o*4*n),r=new jr(i,o,o,n);if(r.colorSpace=Yt,r.wrapS=r.wrapT=te,r.minFilter=ie,r.magFilter=Pt,r.generateMipmaps=!0,r.anisotropy=8,!globalThis.document?.createElementNS)return r;const h=va[t],l=4096/h/(a?2:1),f=l*(4096/h),c=new Lr(e.loader),p=[...new Set(s.map(u=>Math.floor(u/f)))].filter(u=>Mn[t][u]);let d=p.length;return p.forEach(u=>c.load(Mn[t][u],m=>{const g=document.createElement("canvas");g.width=o*(a?2:1),g.height=o;const v=g.getContext("2d",{willReadFrequently:!0}),x=h*(a?2:1);v.imageSmoothingQuality="high";for(let w=0;w<f;w++){const y=s.indexOf(u*f+w);if(y<0)continue;v.drawImage(m,w%l*x,Math.floor(w/l)*h,x,h,0,0,g.width,o);const b=v.getImageData(0,0,g.width,o).data,k=y*o*o*4;if(!a)i.set(b,k);else for(let M=0;M<o;M++)for(let z=0;z<o;z++){const C=4*(z+2*o*M),S=k+4*(z+o*M);i[S]=b[C],i[S+1]=b[C+1],i[S+2]=b[C+2],i[S+3]=b[C+4*o]}}--d===0&&(r.needsUpdate=!0,r.onUpdate=()=>{r.image.data=null,r.onUpdate=null})})),r}const tf=["pasto","prado","bosque","tierra","monte","paramo","hojarasca"],ji={near:".3*smoothstep(.6,1.,vFogDepth/edge)",far:`.78*smoothstep(900.,4600.,vFogDepth)*
        (1.-smoothstep(plain,plain+90.,(cameraPosition-vViewPosition*mat3(viewMatrix)).y))`};function ba(e,t,o){e.uniforms.edge=t.edge,e.uniforms.plain={value:2660-t.survey.datum},e.fragmentShader=`uniform float edge,plain;
`+e.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
    #ifdef USE_FOG
      gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,${ji[o]});
    #endif`)}function ef(e){e.edge={value:2600};const t={},o=new Map,s=(f,c)=>{const p=Ze[f].indexOf(c);return e.trackLayers?.[f]?e.trackLayers[f].indexOf(p):p},n=s("c","semaforo_v"),a=tf.map(f=>s("a",f)).filter(f=>f>=0);a.length||a.push(-1);const i=f=>t[f]??=J1(e,f);function r(f,c,p){const d=f==="c",u=i(f),m=new gt({side:d?ct:pn,alphaTest:d?.42:0,...p&&{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}}),g=f==="a"?e.texture("/ground/leafy_grass_diff.webp"):null;return m.onBeforeCompile=v=>{ft(v,e),Dt(v,e),c&&ba(v,e,c),v.uniforms.layers={value:u},v.uniforms.sward={value:g},v.vertexShader=`attribute float layer;varying vec3 vPlace;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlace=vec3(uv,layer);`),v.fragmentShader=`precision highp sampler2DArray;uniform sampler2DArray layers;uniform sampler2D sward;varying vec3 vPlace;
`+v.fragmentShader.replace("#include <map_fragment>",`
          float slice=floor(vPlace.z+.5);
          vec4 texel=texture(layers,vec3(vPlace.xy,slice));
          ${f==="a"?`
            // Blades and stones for the ground close to the camera.
            if(slice==${a.map(x=>x.toFixed(1)).join("||slice==")}){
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
        `)},m.customProgramCacheKey=()=>"bogota-track-"+f+c+(f==="a"?a:n),m.addEventListener("dispose",()=>u.dispose()),m}function h(f,c){const p=e.texture(Ti[f]),d=f.startsWith("fondo")||!!gi[f];p.flipY=!1,p.anisotropy=8;const u=new gt({map:p,side:d?pn:ct});return d&&u.color.setScalar(1.75),(f==="senales"||f==="bordes"||f==="rotulos")&&(u.alphaTest=.45),f==="bordes"&&Object.assign(u,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),f.startsWith("i_r")&&Object.assign(u,{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),f==="pintura"&&Object.assign(u,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),u.onBeforeCompile=m=>{ft(m,e,f==="senales"?1.9:1),Dt(m,e),c&&ba(m,e,c)},u.customProgramCacheKey=()=>"bogota-plain-"+(f==="senales")+c,u}function l(){const f=new At({uniforms:{layers:{value:i("l")},density:{value:e.scene.fog.density},power:{value:1.15*e.climate.street}},transparent:!0,depthWrite:!1,blending:Ie,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`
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
        }`});return f.addEventListener("dispose",()=>t.l.dispose()),f}return{asphalt:()=>i("a"),loose:()=>["destapado","destapado_pasto","grava","roca_via"].map(f=>s("a",f)).filter(f=>f>=0),of(f,c){const p=f!=="l"&&c in ji?c:"",d=c==="mark",u=f+p+(d?"mark":"");return o.has(u)||o.set(u,f==="l"?l():Ze[f]?r(f,p,d):h(f,p)),o.get(u)}}}const xe=2,$s=30;function of(e){const{route:t,datum:o}=e.survey,s=Fr.map(([v,x,w])=>({x:v/10,z:x/10,y:w/10-o})).filter(v=>t.distance(v.x,v.z)<160),[n,a,i,r]=t.bounds,h=n-190,l=i-190,f=Math.ceil((a-n+380)/xe),c=Math.ceil((r-i+380)/xe),p=new Float32Array(f*c),d=new Float32Array(f*c),u=new Float32Array(f*c);for(const v of s){const x=e.ground(v.x,v.z),w=Math.max(4,Math.min(12,v.y-x)),y=(v.x-h)/xe-.5,b=(v.z-l)/xe-.5,k=$s/xe;for(let M=Math.max(0,Math.ceil(b-k));M<=Math.min(c-1,b+k);M++)for(let z=Math.max(0,Math.ceil(y-k));z<=Math.min(f-1,y+k);z++){const C=((z-y)**2+(M-b)**2)*xe*xe,S=1-C/($s*$s);if(S<=0)continue;const _=.85*e.climate.street*(1+C/(w*w))**-1.5*S,P=z+M*f;p[P]+=_,_>d[P]&&(d[P]=_,u[P]=x)}}const m=new Uint16Array(f*c*2);for(let v=0;v<p.length;v++)m[2*v]=we.toHalfFloat(p[v]),m[2*v+1]=we.toHalfFloat(u[v]);const g=e.trackTextures=new Ot(m,f,c,An,se);g.name="Street lighting",g.magFilter=g.minFilter=Pt,g.needsUpdate=!0,e.lampUniforms.streetMap.value=g,e.lampUniforms.streetFrame.value.set(h,l,1/(xe*f),1/(xe*c)),sf(e,s)}function sf(e,t){const o=new Gt;o.setAttribute("position",new yt(t.flatMap(a=>[a.x,a.y-.12,a.z]),3)),o.computeBoundingSphere();const s=new At({uniforms:{density:{value:e.scene.fog.density},power:{value:e.climate.street}},transparent:!0,depthWrite:!1,blending:Ie,vertexShader:`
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
      }`}),n=new ii(o,s);n.name="Circunvalar • street lamps",n.layers.enable(pt),n.renderOrder=3,e.put(n,9e3,!0)}function nf(){const e=[],t=[],o=[],s=[],n=et(77),a=(f,c,p)=>{const d=e.length/3;f.forEach((u,m)=>{e.push(...u),t.push(...c),o.push(...p[m])}),s.push(d,d+1,d+2,d,d+2,d+3)},i=[.085,.064,.043],r=[.034,.026,.018],h=7;for(let f=0;f<h;f++){const c=2*Math.PI*f/h,p=2*Math.PI*(f+1)/h,d=(c+p)/2,u=(m,g,v)=>[Math.cos(m)*g,v,Math.sin(m)*g];a([u(c,.13,-.12),u(p,.13,-.12),u(p,.115,.58),u(c,.115,.58)],[Math.cos(d),.2,Math.sin(d)],[r,r,i,i])}for(const[f,c,p,d]of[[9,-.45,.46,.52],[11,.15,.52,.57],[10,.65,.5,.6],[7,1.15,.42,.62]])for(let u=0;u<f;u++){const m=2*Math.PI*(u+.5*n())/f+c,g=Math.cos(m),v=Math.sin(m),x=c+.2*(n()-.5),w=.047+.013*n(),y=(S,_,P)=>[g*S-v*_,P,v*S+g*_],b=p*Math.cos(x),k=p*Math.sin(x),M=.85+.3*n(),z=[.31*M,.36*M,.21*M],C=[.13*M,.17*M,.085*M];a([y(.05,-w*.5,d),y(.05,w*.5,d),y(b*.62,w,d+k*.8),y(b*.62,-w,d+k*.8)],[-g*Math.sin(x)*.6,.8,-v*Math.sin(x)*.6],[C,C,z,z]),a([y(b*.62,-w,d+k*.8),y(b*.62,w,d+k*.8),y(b,.004,d+k*.93),y(b,-.004,d+k*.93)],[g*.2,.95,v*.2],[z,z,z,z])}const l=new Gt;return l.setAttribute("position",new yt(e,3)),l.setAttribute("normal",new yt(t,3)),l.setAttribute("color",new yt(o,3)),l.setIndex(s),l}const ya=192;function af(e){const{rosettes:t,route:o,datum:s}=e.survey;if(!t)return;const[n,a,i,r,h]=t,l=new Map;for(let v=0;v<n.length;v++){const x=n[v]/100,w=a[v]/100;if(o.distance(x,w)>150)continue;const y=Math.floor(x/ya)+":"+Math.floor(w/ya);l.has(y)||l.set(y,[]),l.get(y).push(v)}if(!l.size)return;const f=nf(),c=new gt({vertexColors:!0,side:ct});c.onBeforeCompile=v=>{ft(v,e),Dt(v,e)},c.customProgramCacheKey=()=>"frailejones";const p=new Ct,d=new ue,u=new Z(0,1,0),m=new vt,g=et(1913);for(const v of l.values()){const x=new Zt(f,c,v.length);x.name="Frailejones",v.forEach((w,y)=>{const b=r[w]/100,k=Math.min(1.9,Math.max(h[w]/100,b*.55));p.compose(new Z(n[w]/100,i[w]/100+2e3-s,a[w]/100),d.setFromAxisAngle(u,g()*6.28),new Z(k,b,k)),x.setMatrixAt(y,p),x.setColorAt(y,m.setScalar(.8+.4*g()))}),x.computeBoundingSphere(),x.castShadow=x.receiveShadow=!0,e.put(x,330,!1,60)}}const rf=new Set(Ze.a.flatMap((e,t)=>Ai(e)?[t]:[])),cf={ground:2600,near:2600,detail:330,mark:420,far:9e3,glow:9e3};function lf(e,t){const o=new Gt;return o.setAttribute("position",new St(e.position,3)),o.setAttribute("normal",new St(e.normal,4,!0)),o.setAttribute("uv",new St(e.uv,2)),Ze[e.sheet]&&o.setAttribute("layer",new St(e.layer,1)),o.setIndex(new St(t??e.index,1)),o.computeBoundingSphere(),o}function ff(e,t,o,s){const{track:n}=e,{position:a,normal:i,uv:r,layer:h,index:l}=t,f=new Map,c=[],p=g=>{const v=a[3*g],x=a[3*g+2],w=e.nearest(v,x);if(w.d>16)return null;let y=w.s,b;for(let k=0;k<2;k++)b=n.sample(y),y+=((v-b.x)*Math.sin(b.heading)-(x-b.z)*Math.cos(b.heading))/Math.max(.6,1-b.curvature*w.lateral);return b=n.sample(y),Math.abs(a[3*g+1]-b.y)>3?null:[(v-b.x)*Math.cos(b.heading)+(x-b.z)*Math.sin(b.heading),y]},d=new Map,u=g=>(d.has(g)||d.set(g,p(g)),d.get(g)),m=(g,v)=>{const x=v?g:-1-g;return f.has(x)||(f.set(x,o.position.length/3),o.position.push(a[3*g],a[3*g+1],a[3*g+2]),o.normal.push(i[4*g]/127,i[4*g+1]/127,i[4*g+2]/127),o.uv.push(...v?d.get(g):[a[3*g]+9e3,a[3*g+2]]),o.pave.push(r[2*g],r[2*g+1],s("a",h[g]))),f.get(x)};for(let g=0;g<l.length;g+=3){const v=[l[g],l[g+1],l[g+2]];if(!rf.has(h[v[0]])){c.push(...v);continue}const x=v.map(u),w=x.every(Boolean)&&Math.max(...x.map(y=>y[1]))-Math.min(...x.map(y=>y[1]))<12;o.index.push(...v.map(y=>m(y,w)))}return c}function hf(e,t){const{survey:o}=e,s=Q1(o,t,o);e.ground=s.height,e.nearest=t,e.farFromRoad=()=>!1,o.paved=(n,a)=>[1,2].includes(s.kind(n,a)),o.traffic=(n,a)=>s.kind(n,a)===2,o.lawn=(n,a)=>s.kind(n,a)===wn,o.green=(n,a)=>[0,wn].includes(s.kind(n,a))&&!(o.truck&&Nc(o.truck,n,a)),(globalThis.document?.createElementNS||e.drawTrack)&&uf(e)}function df(e){const t={};for(const{sheet:o,layer:s}of e.survey.meshes)if(Ze[o]&&o!=="l"){const n=t[o]??=new Set;for(const a of s)n.add(a)}return Object.fromEntries(Object.entries(t).map(([o,s])=>[o,[...s].sort((n,a)=>n-a)]))}function uf(e){const t=e.trackLayers=e.track.hills?df(e):{},o=(a,i)=>t[a]?t[a].indexOf(i):i;e.climate.street&&of(e);const s=ef(e);e.trackMaterials=s;const n=e.asphalt=new Map;for(const a of e.survey.meshes){const i=a.tier==="ground";let r;if(i&&a.sheet==="a"){const c=a.position,p=Math.floor(c[0]/256)+":"+Math.floor(c[2]/256);n.has(p)||n.set(p,{position:[],normal:[],uv:[],pave:[],index:[]});const d=ff(e,a,n.get(p),o);if(!d.length)continue;r=new a.index.constructor(d)}t[a.sheet]&&(a.layer=a.layer.map(c=>o(a.sheet,c)));const h=new st(lf(a,r),s.of(a.sheet,a.tier));h.name="Circunvalar • "+a.tier+" "+a.sheet;const l=a.tier==="glow",f=l||a.tier==="mark"||a.sheet==="pintura";h.castShadow=!f&&(a.tier==="near"||a.tier==="detail"),h.receiveShadow=!l&&a.tier!=="far",f&&(h.renderOrder=1),a.tier!=="detail"&&a.tier!=="mark"&&h.layers.enable(pt),e.put(h,cf[a.tier],a.tier!=="detail"&&a.tier!=="mark",a.tier==="near"?500:1/0,a.tier==="near")}Ic(e),Vc(e),af(e),e.survey.meshes=null}function pf(e,t,o){const s=Q(16777215,.95);for(const{position:n,normal:a,uv:i,pave:r,index:h}of e.asphalt?.values()??[]){if(!h.length)continue;const l=new Gt,f=n.length/3,c=(d,u,m)=>l.setAttribute(d,new yt(u,m));c("position",n,3),c("normal",a,3),c("uv",i,2),c("pave",r,3),c("color",new Float32Array(f*3).map((d,u)=>[s.r,s.g,s.b][u%3]),3),c("bed",new Float32Array(f*3).map((d,u)=>[0,.43,9][u%3]),3),c("damage",new Float32Array(f*3),3),o&&c("grade",Array.from({length:f*2},(d,u)=>-a[3*(u>>1)+(u&1?2:0)]),2),l.setIndex(h),l.computeBoundingSphere();const p=new st(l,t);p.name="Road surface",p.receiveShadow=!0,e.put(p,2600,!0)}e.asphalt=null}function mf(e){const{walls:t,datum:o}=e.survey,{course:s,track:n}=e,a=1+e.survey.stageIndex,[i,r,h,l,f,c,p,d]=t,{route:u}=e.survey;for(let m=0;m<i.length;m++){if(d[m]&&d[m]!==a)continue;const g=f[m]/100+2e3-o,v=(c[m]-f[m])/100,x={x:i[m]/100,y:g,z:r[m]/100},w={x:h[m]/100,y:g,z:l[m]/100},y=p[m]===3;u.distance(x.x,x.z)>70||(y?s.post(x,Math.max(.04,w.x),v,"steel"):s.panel(x,w,v,0,0,["concrete","steel","stone"][p[m]]))}Ec(e)}function gf(e,t,o,s){const{trees:n,route:a,datum:i,hills:r}=e.survey,[h,l,,f,c,p]=n;for(let d=0;d<h.length;d++){const u=h[d]*.1,m=l[d]*.1,g=f[d]*.05,v=p[d];if(a.distance(u,m)>(v>31?42:260)||r&&xi(r,u,m,e.ground(u,m)+g))continue;const x=v>31?-1:v%16>>2,w=v%4,y=o(),b=x===2,k=v>31?y<.5?14:7:b?w<2?0:w<3?1:2:x===3?11:[4,6,12,4][(w+x)%4],M=.6*s(u*.031,m*.037)+.4*o(),z=b?4873541:v>31?M>.6?7307320:5926963:M>.68?7437895:M>.5?5991741:M>.33?4808247:5465930;t({x:u,z:m},k,g,c[d]*.05*(.9+.2*o()),Q(z,.72+.56*o()))}}const ks=6371624,Wt=8613972,No=9453869,go=7624266,ze=2703175,de=5321765,je=6636846,Re=8478790,zs=3678489,ds=5856083,Un=2565665,Be=5058595,qn=6906454,xf=4678247,Li=14802887,vf=[14012335,13356223,13942947,12175300,15261646,12437414];function Yo(e,t){const o=(i,r,h)=>new Z(t.x+t.cos*i-t.sin*h,t.y+r,t.z+t.sin*i+t.cos*h),s=(i,r,h,l,f,c,p)=>e.box(o(i,r,h),l,f,c,t.heading,p);function n(i,r,h,l,f){e.beam(o(...i),o(...r),h,l,f)}function a(i,r,h,l,f){e.face(o(...i),o(...r),o(...h),l?o(...l):null,f)}return{at:o,box:s,beam:n,face:a}}function Fi(e,t,o,s){const{face:n,beam:a,box:i}=t,{a:r,b:h,h:l,rise:f,hip:c}=e,p=o===Wt,d=r+(p?.71:.58),u=-h-.58,m=h+.62+s,g=d-c,v=l+f,x=s*.34,w=[-g,v,x],y=[g,v,x];for(const b of[u,m]){const k=[-d,l,b],M=[d,l,b];n(k,M,y,w,o),a(k,M,.17,p?.33:.15,p?Wt:de),e.barn||(i(0,l+.025,b+Math.sign(b)*.109,2*d+.15,.086,.128,ds),i(0,l-.097,b-Math.sign(b)*.04,d*2,.056,.073,zs));const z=Math.floor(2*d/.64);for(let C=0;C<z;C++){const S=d*((C+.5)*2/z-1),_=b-Math.sign(b)*.14,P=.53;a([S,l-.11,_],[S,l-.11+P*f/Math.abs(b-x),_-Math.sign(b)*P],.086,.096,Be)}}for(const b of[-1,1]){const k=[d*b,l,u],M=[d*b,l,m],z=[g*b,v,x];if(n(k,M,z,null,o),a(k,M,.155,.187,de),a(k,z,p?.19:.126,.112,p?Wt:Be),a(M,z,p?.19:.126,.112,p?Wt:Be),c<1.04){const C=x+(e.seed-.5)*.8,S=d-c*.28;i(b*S,l+.74,C,.14,.95,.76,zs),i(b*(S+.08),l+.74,C,.045,.72,.54,1381652);for(const _ of[-.15,0,.15])i(b*(S+.11),l+.74,C+_,.035,.78,.056,Re)}}if(i(0,l-.044,(u+m)/2,d*2-.07,.09,m-u-.08,de),i(0,v+.036,x,2*g+.23,p?.31:.138,p?.42:.204,p?Wt:o),p)for(let b=-Math.floor(g);b<=Math.floor(g);b++)a([b,v+.22,x+.06],[b,v-.55,x-.46],.054,.058,Re),a([b,v+.24,x-.06],[b,v-.53,x+.46],.054,.058,Re)}function bf(e,t,o){const{box:s}=e;return function(a,i,r,h,l,f=!1){const c=a===0||a===2,p=a===2||a===-1?-1:1,d=(v,x,w,y,b,k,M)=>c?s(i+v,r+x,p*(t.b+w),y,b,k,M):s(p*(t.a+w),r+x,i+v,k,b,y,M),u=h*.5,m=l*.5;d(0,0,.046,h+.18,l+.174,.124,o),d(0,0,.117,h+.03,l+.044,.048,3156512),d(0,0,.143,h-.086,l-.09,.019,ze);const g=t.kind==="timber"?12561798:Li;for(const v of[-1,1])d(0,v*m,.158,h+.12,.071,.074,g),d(v*u,0,.158,.068,l+.046,.074,g);if(d(0,.145*l,.157,h,.05,.058,g),d(0,0,.169,.054,l,.071,g),h>1.41)for(const v of[-1,1])d(v*u*.49,0,.151,.04,l,.044,g);if(d(0,-m-.079,.138,h+.32,.105,.311,12433056),d(0,m+.12,.108,h+.29,.091,.18,o),!!f)for(const v of[-1,1]){const x=v*(u+.136+h*.163);d(x,0,.069,h*.32,l+.112,.069,o);for(const w of[-m*.69,m*.69])d(x,w,.115,h*.31,.076,.034,4668717),d(x-v*h*.096,w,.143,.149,.04,.027,Un)}}}function yf(e,t,o,s,n){const{box:a,beam:i}=t,r=e.a+.06,h=e.b+s-.06,l=e.h-.076,f=e.kind==="glazed";a(0,n*.5-.225,e.b+s*.5,2*r,n+.45,s+.19,qn),a(0,n+.028,e.b+s*.5,2*r+.11,.108,s+.19,Re),a(0,l-.113,h,2*r+.32,.202,.187,de);for(const c of[-1,1]){const p=[.85,r*.57,r-.092];for(const g of p){const v=c*g;a(v,(l+n)*.5,h,.137,l-n,.134,o);for(const x of[.18,.29,l-n-.28])a(v,l-x,h,.212,.099,.206,o);if(!f)for(const x of[-1,1])Math.abs(v+x*.49)>r+.05||i([v,l-.714,h],[v+x*.552,l-.125,h],.085,.102,je)}const d=r-.86,u=c*(r+.85)*.5;a(u,n+.955,h,d,.092,.146,o),a(u,n+.16,h,d,.093,.127,de);const m=Math.floor(d/.154);for(let g=0;g<m;g++){const v=c*(.85+d*(g+.5)/m);a(v,n+.557,h,.107,.743,.048,g%7?o:de),f||a(v,n+.614,h+.014,.137,.157,.046,o)}if(a(r*c,n+.971,e.b+s/2,.132,.122,s,je),f){const g=l-n-1.08;a(u,n+1+g*.5,h-.089,d,g,.069,ze);const v=Math.ceil(d/.61);for(let x=1;x<v;x++)a(c*(.85+x*d/v),n+1+g*.5,h-.024,.053,g,.063,o);a(u,l-.63,h-.021,d,.058,.068,Li),a(c*r,n+1+g*.5,e.b+s*.5,.073,g,s,ze)}}}function wf(e,t){const{box:o}=t,s=e.h+e.rise+.49,n=e.a*(e.seed>.47?-.47:.38),a=-.82;o(n,s-1.46,a,.6,2.92,.56,10585459),o(n,s-.16,a,.72,.146,.676,7879715),o(n,s+.011,a,.643,.19,.61,8472371),o(n,s+.153,a,.81,.091,.753,3944489),o(n,s+.219,a,.372,.099,.366,2432537),e.chimney=t.at(n,s+.24,a)}function Mf(e,t){const{a:o,b:s,h:n,seed:a,kind:i}=e,{box:r,beam:h}=t,l=i==="timber"||i==="gallery"&&a<.52,f=l?de:vf[Math.min(5,Math.floor(a*6))],c=l?a<.27?Wt:6249043:i==="dairy"||a<.38?No:go,p=i==="glazed"?xf:l?Re:a>.6?4548181:a>.27?6566697:3690309,d=["glazed","gallery","timber"].includes(i)?1.37:0,u=.41+a*.29;if(r(0,u*.5-.54,0,2*o+.18,u+1.08,2*s+.18,qn),r(0,(n+u)/2,0,2*o,n-u,2*s,f),r(0,u+.072,0,2*o+.13,.116,2*s+.13,l?zs:10128762),r(0,n-.16,0,2*o+.18,.135,2*s+.15,l?je:14275517),l)for(const g of[-1,1])for(const v of[-1,1])for(let x=u+.093,w=0;x<n;x+=.205,w++){const y=(w&1)===1;r(g*o,x,v*s,y?.33:.195,.19,y?.195:.34,w%3?je:Be)}Fi(e,t,c,d),wf(e,t);const m=bf(t,e,p);for(const g of[-1,1]){const v=i==="lime"||i==="glazed",x=u+(l?1.38:1.42),w=v?1.36:1.22,y=l?.96:v?1.57:1.23;if(m(0,g*o*.59,x,y,w,!d||i==="gallery"),m(2,g*o*.59,x,y*.91,w,!1),i!=="timber"&&i!=="dairy")for(const k of[-1,1])m(g,k*s*.437,x,y*.84,w,i==="lime");else m(g,0,x,y,w,!0);r(g*(o+.15),(n-.09)/2,s-.18,.098,n-.09,.106,ds),h([g*(o+.15),n-.37,s-.18],[g*(o+.15),n-.03,s+.56],.09,.092,ds),h([g*(o+.15),.198,s-.18],[g*(o+.15),.064,s+.16],.102,.1,ds)}if(r(0,u+1.079,s+.051,1.31,2.23,.126,p),r(0,u+1.038,s+.126,1.04,2.08,.109,ks),r(0,u+1.582,s+.191,.768,.656,.049,ze),r(0,u+1.582,s+.224,.059,.663,.048,p),r(.364,u+.981,s+.244,.157,.042,.062,Un),d)yf(e,t,p,d,u);else{const g=u+2.32;h([-1.12,g+.33,s],[1.12,g+.33,s],.16,.124,de),t.face([-1.21,g,s+.96],[1.21,g,s+.96],[1.21,g+.39,s],[-1.21,g+.39,s],c);for(const v of[-1,1])h([v*.92,g-.48,s],[v*.92,g,s+.88],.083,.095,Be)}for(let g=0;g<3;g++){const v=u*(3-g)/3;r(0,(v-.18)*.5,s+d+.297*g+.192,1.63+g*.13,v+.18,.398,7696225)}}function kf(e,t){const{a:o,b:s,h:n,kind:a}=e,{box:i,beam:r}=t,h=a==="loft",l=h||e.seed<.19,f=e.seed>.48?6570545:de;i(0,-.52,0,2*o+.13,1.41,2*s+.13,qn),i(0,n/2+.065,0,2*o,n-.13,2*s,f),Fi(e,t,l?Wt:e.seed>.64?5853257:go,0);const c=h?.94:1.66,p=n-.32;i(0,p*.5+.115,s+.049,c*2+.24,p,.124,zs);for(const d of[-1,1]){const u=d*c*.5;i(u,p*.5+.119,s+.116,c-.036,p-.13,.094,ks),r([d*.084,.31,s+.2],[d*(c-.12),p-.19,s+.2],.085,.117,Re);for(const m of[.44,p-.29])i(u,m,s+.199,c-.09,.129,.054,je),i(d*c*.81,m,s+.261,c*.43,.049,.048,Un);i(d*(c+.102),n*.5,s+.104,.216,n,.231,de);for(const m of[-s,-s*.52,0,s*.52,s])i(d*o,n*.5,m,.199,n,.219,je);if(r([d*(o+.085),.32,-s+.08],[d*(o+.085),n-.17,-.14],.11,.12,Be),r([d*(o+.085),.32,s-.08],[d*(o+.085),n-.17,.14],.116,.13,Be),!h){const m=(o+c)*.5;i(d*m,1.83,s+.069,1.16,.736,.094,je),i(d*m,1.83,s+.135,.98,.568,.064,1513493);for(const g of[-.24,0,.24])i(d*m+g,1.83,s+.198,.047,.571,.093,Re);a==="stable"&&(i(d*(o-1.1),1.25,s+.122,1.386,2.32,.142,ks),i(d*(o-1.1),1.36,s+.231,1.44,.119,.119,Re),i(d*o,n*.5,s+.05,.24,n,.21,Be))}}i(0,n-.17,s+.112,c*2+.54,.257,.244,je)}function zf(e,t){const o=Yo(e.details,t);t.barn?kf(t,o):Mf(t,o)}function Sf(e,t,o,s,n,a){const{a:i,b:r,y:h,heading:l}=o,f=Yo(t,o),{box:c,face:p,beam:d}=f,u=7828322,m=15131082,g=15261646,v=4668203,x=a===Wt,w=x?.27:.14,y=3.08,b=y+(x?2.16:1.75),k=r+1.72,M=-r-.58,z=.47,C=i+.57;e.buildings.push({x:o.x,z:o.z,r:Math.hypot(i,r)+1.2}),e.course.box({...o,y:h-1.6},2*i,2*r,4.78,l,"concrete"),e.course.box({...f.at(0,0,r+.73),y:h-1.41},i*2+.18,1.53,1.91,l,"stone"),c(0,-.55,0,2*i+.13,1.96,2*r+.163,u),c(0,1.735,0,2*i,2.67,2*r,g),c(0,.52,0,2*i+.031,.203,2*r+.036,n),c(0,-.28,r+.7,2*i+.02,1.32,1.5,11117709),c(0,.39,r+.73,2*i+.23,.113,1.58,m);for(const _ of[M,k])if(p([-C,y,_],[C,y,_],[C,b,z],[-C,b,z],a),c(0,y-.048,_,2*C,w,.178,a),c(0,y-.158,_+.011,2*C+.06,.117,.136,n),x)for(let P=-C+.036;P<C;P+=.089){const A=.16+.096*s();c(P,y-.017,_+.088*Math.sign(_),.076,A,.031,Q(12625534,.33+.5*s()))}c(0,b,z,2*C+.13,.158,.246,a),c(i*.46,b-.17,-.37,.54,1.84,.46,g),c(i*.46,b+.72,-.37,.68,.138,.59,7946028),c(i*.46,b+.79,-.37,.46,.057,.36,v);for(const _ of[-1,1]){const P=_*i;p([P,y-.07,M+.4],[P,b,z],[P,y-.07,k-.32],null,g),c(P,y-.079,z,.13,.135,k-M-.65,n);for(const A of[M,k])d([_*C,y-.071,A],[_*C,b+.11,z],.15,.22,n),d([_*(C+.074),y-.094,A],[_*(C+.074),b+.084,z],.046,.043,m);for(let A=-1;A<=1;A++)c(P+_*.027,3.83,z+A*.21,.086,.36-Math.abs(A)*.08,.12,3421743);c(P+_*.042,1.71,0,.104,1.32,.97,n),c(P+_*.109,1.73,0,.062,1.13,.816,ze),c(P+_*.154,1.73,0,.027,1.17,.054,m),c(P+_*.154,1.952,0,.028,.052,.84,m),c(P+_*.143,1.041,0,.217,.078,1.13,m)}const S=r+1.315;for(let _=-3;_<=3;_++){const P=_*(i-.13)/3;c(P,1.69,S,.117,2.6,.137,n),c(P,.619,S,.175,.42,.189,m),c(P,2.665,S,.169,.38,.172,n);for(const A of[-1,1])Math.abs(_+A)<=3&&d([P,2.424,S],[P+A*.377,2.85,S],.09,.076,n);if(!(_===-1||_===0||_===3))for(let A=1;A<=7;A++){const D=P+A/8*(i-.13)/3;c(D,.797,S,.084,.631,.047,A%2?n:m),c(D,.856,S,.146,.114,.064,n)}}c(0,2.899,S,2*i+.11,.168,.143,n),c(0,2.921,S+.08,2*i+.09,.045,.044,m);for(const _ of[-1,1])c(_*(i-.13)*2/3,1.125,S,.6667*(i-.13),.082,.141,n);c(0,1.457,r+.043,1.152,2.07,.103,n),c(0,1.39,r+.109,.906,1.85,.074,4215890),c(0,1.875,r+.152,.718,.66,.042,ze);for(const _ of[-1,1])for(const P of[.41,.773]){const A=i*_*P,D=r+.068;c(A,1.698,D,1.171,1.397,.107,n),c(A,1.713,D+.069,1,1.211,.069,ze),c(A,1.713,D+.115,.062,1.27,.048,m),c(A,1.949,D+.109,1.08,.061,.049,m),c(A,1,D+.013,1.33,.092,.271,m)}for(let _=0;_<3;_++)c(0,.336-.14*_,S+.265+_*.274,1.72+.16*_,.2,.39,u)}function _f(e,t,o,s,n,a){const i=e.details;let r=null;for(let h=-s;h<=s;h++){const l=e.track.sample(t+2.18*h),f=X(l,6.27*o);if(f.y=e.ground(f.x,f.z),r&&h!==0&&h!==1){i.active=e.course.panel(r,f,1.04,52,1240,"wood"),i.box(r.clone().setY(r.y+.446),.125,1.37,.126,l.heading,6574137);for(const c of[.265,.758])i.beam(r.clone().setY(r.y+c),f.clone().setY(f.y+c),.073,.081,6310449);for(let c=0;c<13;c++){const p=r.clone().lerp(f,(c+.51)/13),d=.85+a()*.086;p.y+=d*.5+.055,i.box(p,.051,d,.128,l.heading,Q(n,.62+.49*a()))}i.active=null}r=f}}function Cf(e,t){const o=et(2918),s=[[74,1,16,5.25,2.58,3765653,Wt,6],[1742,-1,18,5.96,2.97,4682881,go,8],[2698,1,20,5.62,2.74,4684146,No,6],[2776,-1,14,5.49,2.47,2979488,Wt,8],[2814,-1,18,5.88,2.77,4747888,go,7],[2853,1,14,5.45,2.53,2647958,Wt,6],[2904,-1,16,5.74,2.71,6322791,No,7],[2955,1,17,5.21,2.49,3435922,Wt,7],[2998,1,14,5.65,2.76,5011841,go,6],[3065,-1,18,5.9,2.69,3695002,Wt,9],[3155,1,16,6.17,2.94,6976096,No,6]];for(const[n,a,i,r,h,l,f,c]of s){const p=e.track.sample(n),d=X(p,i*a),u=p.heading+a*Math.PI/2+.24*(o()-.5),{x:m,z:g}=d,v={x:m,z:g,a:r,b:h,heading:u,cos:Math.cos(u),sin:Math.sin(u)},{at:x}=Yo(t,{...v,y:0});let w=-1/0;for(const y of[-1,0,1])for(const b of[-1,0,1]){const k=x(y*r,0,b*h);w=Math.max(w,e.ground(k.x,k.z))}v.y=w-.147,Sf(e,t,v,o,l,f),_f(e,n,a,c,o()<.54?l:10126420,o)}}function kn(e){return H(2306,2390,-e)*(1-H(2852,2967,-e))}function Pf(e,t,o,s){if(t>-2306||t<-2967||o.d>148)return!1;const n=o.lateral<0,a=H(n?62:9,n?148:41,o.d),i=(n?.843:.684)*kn(t)*(1-a)*(s>3?1:.73);return .69*W(e*.031,t*.021)+.31*W(t*.105,e*.127)<i}const Df=[[[2545,-62],[2576,-17],[2597,-9],[2638,-7.3],[2664,-8.6],[2676,-24],[2686,-55]],[[2699,36],[2707,12.6],[2734,8.7],[2784,6.6],[2805,9],[2825,32]],[[2757,-71],[2775,-32],[2782,-10],[2815,-7.4],[2856,-7.9],[2877,-11],[2892,-29],[2903,-63]],[[2911,-64],[2924,-23],[2947,-8.4],[2986,-7],[3003,-8.1],[3007,-17],[3031,-52]],[[3046,34],[3054,12],[3074,8.1],[3091,8.6],[3104,17.4],[3118,43]],[[3118,-35],[3128,-18],[3140,-10.7],[3151,-9],[3161,-10],[3178,-22]]];function Af(e){const t=e.details,o=et(294714),s=[],n=()=>o()<.32?7630178:o()<.52?6577748:6116936;for(const a of Df){let i=null;for(let r=1;r<a.length;r++){const h=([m,g])=>X(e.track.sample(m),g),l=h(a[r-1]),f=h(a[r]),c=Math.max(1,Math.round(l.distanceTo(f)/(2.64+.66*o()))),p=Math.atan2(f.x-l.x,l.z-f.z),d=n(),u=o()<.39;for(let m=r===1?0:1;m<=c;m++){const g=l.clone().lerp(f,m===c?1:(m+.14*(o()-.5))/c);g.x+=.22*(o()-.5),g.z+=.22*(o()-.5),g.y=e.ground(g.x,g.z);const v=1.03+o()*.21,x=g.clone();x.x+=(o()-.5)*.136,x.z+=(o()-.5)*.136,x.y+=v;const w=g.clone();if(w.y-=.22,t.active=i?e.course?.panel(i.q,g,v,22,596):e.course?.post(g,.078,v,"wood",10,358),t.beam(w,x,.128,.136,n()),i){const y=(M,z)=>M.q.clone().lerp(M.tip,z),b=(M,z)=>(M.x+=Math.cos(p)*z,M.z+=Math.sin(p)*z,M),k={q:g,tip:x};for(const M of[.36,.826]){const z=.082*(M>.6?1:-1),C=b(y(i,M),z),S=b(y(k,M),z);t.beam(C.lerp(S,-.028),S.lerp(C,-.04),.048,.119+o()*.037,d)}u&&(m===1||m===c)&&t.beam(b(y(i,.2),.059),b(y(k,.89),.059),.044,.092,d)}t.active=null,i={q:g,tip:x},s.push(g)}}}e.hamlet.rails={posts:s,clear(a,i,r){return i>-2220||i<-3040?!1:s.some(h=>(a-h.x)**2+(i-h.z)**2<r*r+3.46)}}}function Tf(e,t,o,s,n,a,i,r){const{pos:h,idx:l,col:f,uv:c}=e,p=h.length,d=Math.cos(a),u=Math.sin(a),m=24,g=o+s-.075,v=Q(i()<.59?16770733:16773316,1.08+.41*i());function x(y,b,k,M,z,C){h.push(t.x+d*y-u*k,g+b,t.z+u*y+d*k);const S=M*(.31+.69*Math.min(1,1+b/s+.028));f.push(v.r*S,v.g*S,v.b*S),c.push(z,C)}const w=[[-1,.012,.51],[-1,.42,.71],[-1,.83,.96],[-1,.968,.9],[-.94,1,1.06],[-.66,1,.97],[-.64,.985,.61],[-.615,1,1.02],[.615,1,.99],[.64,.985,.61],[.66,1,.98],[.94,1,1.08],[1,.968,.96],[1,.83,1.02],[1,.42,.81],[1,.012,.48]];for(let y=0;y<w.length;y++){const[b,k,M]=w[y];for(let z=0;z<=m;z++){const C=z%m*at/m,S=h.length/3,_=s*k*(1+.012*Math.sin(5*C+11*k)+.014*Math.cos(8*C+b)),P=Math.abs(b)===1,A=_*Math.cos(C),D=_*Math.sin(C),L=n*b+Math.sin(11*C+b*7)*.016;if(x(A,D,L,M*(.95+.13*i()),P?z/m*3:L/s,P?k*2:z/m*4),y&&z){const T=S-1-m;l.push(S-1,S,T-1,T-1,S,T)}}}for(let y=0;y<114;y++){const b=at*i(),k=Math.sin(b),M=Math.cos(b),z=h.length/3,C=(i()*2-1)*n,S=i(),_=i(),P=.032+i()*.099;x(s*M,s*k,C,.95,_,S),x((s+P*.59)*M+k*P,(s+P*.59)*k-M*P,C+i()*.06-.03,1.17,_+.012,S+.135),x(s*M,s*k,C+.021,.86,_+.02,S),l.push(z,z+1,z+2)}qe(e,r,p,h.length)}function jf(e,t){const o=et(83712),s=new Map,n=new gt({map:t,vertexColors:!0,bumpMap:t,bumpScale:.0026,side:ct});n.onBeforeCompile=r=>{ft(r,e),Dt(r,e,.31)};const a=e.bales=[];function i(r,h,l){const f=X(r,l*h,0,9*o()-4.5),{x:c,z:p}=f;if(e.nearest(c,p).d<6.55||e.control?.clear(c,p,1.5))return;const d=e.ground(c,p);if(d<e.waterLevel+2.6||Math.hypot(e.ground(c+1,p)-d,e.ground(c,p+1)-d)>.29||a.some(w=>(w.x-c)**2+(w.z-p)**2<12))return;const u=Math.floor(r.s/116);s.has(u)||s.set(u,{pos:[],idx:[],col:[],uv:[]});const m=.688+o()*.145,g=.594+.12*o(),v=1.84+.5*Math.sin(p*.014)+.27*o(),x=e.course?.box({x:c,y:d,z:p},m*2,g*2,m*1.94,v,"bale",163+64*o(),2730);a.push({x:c,y:d,z:p,radius:m,heading:v,id:x?.id}),Tf(s.get(u),f,d,m,g,v,o,x)}for(const[r,h,l]of[[85,498,-1],[162,789,1],[506,807,-1],[1340,1513,1],[2243,2413,-1],[2470,2720,1]])for(let f=r;f<=h;f+=17+o()*27){const c=e.track.sample(f);o()<.63&&i(c,l,7.86+7.13*o());for(let p=20+o()*18;p<138;p+=16+o()*25)o()>.16&&i(c,l,p)}for(const r of s.values()){const h=dt(r.pos,r.idx,r.col,r.uv),l=new st(h,n);l.name="Bundled straw",l.castShadow=l.receiveShadow=l.userData.obstacle=!0,l.layers.enable(pt),Ue(l,r),e.put(l,462,!1,205)}}const Lf=[[61,-24,"gallery",-13,5],[77,-32,"loft",-66],[89,17,"dairy",17,-6],[84,34,"stable",-61],[127,26,"lime",-21,6],[111,37,"loft",12],[121,-19,"timber",18,-3],[176,-25,"church",16,0],[205,-42,"loft",-8],[188,19,"glazed",-11,-7],[210,22,"barn",12],[246,31,"gallery",29,-7],[251,17,"loft",-60],[258,-18,"lime",-7,-3],[276,-25,"barn",31],[318,-30,"stable",-13,2],[333,-44,"timber",-42],[358,63,"loft",-10],[548,-29,"barn",15,-9],[593,65,"loft",-12],[625,22,"timber",-16,-1],[648,29,"stable",22],[668,-18,"glazed",13,8],[692,-33,"barn",-52],[724,25,"dairy",28,8],[740,44,"gallery",-30],[775,-18,"lime",-17,-5],[791,-29,"loft",20],[860,48,"barn",-29],[993,-59,"loft",12],[1094,19,"stable",-22,-5],[1127,32,"timber",1,5],[1166,-27,"gallery",-8,3],[1186,-18,"loft",27],[1226,-19,"dairy",9,-5],[1248,-28,"stable",69],[1342,53,"loft",18],[1534,62,"barn",-7],[1592,26,"timber",23,6],[1616,24,"loft",41],[1672,-19,"gallery",-8,-4],[1690,-30,"barn",-58],[1711,22,"stable",-7,-7],[1723,36,"lime",-30],[1775,17,"glazed",9,1],[1793,24,"loft",64],[1819,-27,"timber",31,-2],[1806,-38,"barn",9],[1855,-20,"lime",-7,1],[1897,27,"dairy",19,7],[1915,40,"stable",-38],[1936,-28,"barn",-10,3],[1945,-44,"gallery",24],[2007,61,"loft",-26],[2100,-31,"timber",-28,8],[2168,56,"stable",-11],[2238,23,"glazed",22,4],[2240,38,"barn",-30],[2281,-17,"dairy",-8,-3],[2296,-33,"loft",11],[2316,26,"timber",-23,-9],[2334,19,"barn",47],[2373,18,"lime",9,3],[2362,37,"stable",-67],[2406,-19,"gallery",18,3],[2428,-27,"loft",-30],[2468,28,"barn",-3,0],[2483,41,"glazed",-53],[2590,-48,"loft",-8]],Ff={gallery:[5.58,3.04,3.34,4.27,1.8],glazed:[5.12,3.59,3.67,3.57,2.1],timber:[4.35,2.95,3.09,4.21,.86],lime:[4.94,3.56,3.7,3.43,2.85],dairy:[4.16,3.32,3.28,3.23,.33],stable:[7.42,3.49,3.15,4.49,2.55],barn:[4.9,3.27,3.39,4.52,.62],loft:[3.15,2.21,2.52,3.42,.24],church:[4.45,8.48,5.85,5.42,2.25]},Ys=(e,t)=>Math.floor(e/24)*16384+Math.floor(t/24),Rf=[];function Nn(e,t){return{point:t.entry,heading:e.sample(t.gs).heading+t.side*Math.PI*.5}}function wa(e,t){const o=t.x-e.x,s=t.z-e.z,n=Math.hypot(o,s);return{x:e.x,z:e.z,u:o/n,v:s/n,span:n}}function Hs(e,t,o){const s=t-e.x,n=o-e.z,a=Math.abs(s*e.cos+n*e.sin)-e.a,i=-s*e.sin+n*e.cos,r=Math.abs(i)-e.b;return{distance:Math.max(a,r),side:a,front:i}}function Ma(e,t,o){let s=1/0,n=4;for(const a of e.traces){const i=t-a.x,r=o-a.z,h=i*a.v-r*a.u,l=i*a.u+r*a.v,f=Math.max(0,-l,l-a.span),c=h*h+f*f;c>=s||(s=c,n=h)}return{d:Math.sqrt(s),side:n}}function Bf(e,t){const o=new Map,s=e.width/2,n=Lf.map(([l,f,c,p,d],u)=>{const m=e.sample(l),g=Math.sign(f),v=X(m,f),x=m.heading+g*Math.PI/2+p*Math.PI/180,w=Math.cos(x),y=Math.sin(x),b=c==="barn"||c==="stable"||c==="loft",k=W(u*13.47,6.53),M=c==="church"?0:k-.5,[z,C,S,_,P]=Ff[c].map((V,I)=>V+M*[.91,.54,.34,.68,0][I]),A=t(v.x,v.z),D=d!==void 0,L=l+(d||0),T=e.sample(L),R=c==="church"?4.12:2.79+.41*k,j=X(T,g*(s+R)),F=X(T,g*(s-.17)),U={x:v.x-y*(C+(b?.29:1.04)),z:v.z+w*(C+(b?.29:1.04))},B=D?[wa(F,j),wa(j,U)]:[],q={x:v.x,z:v.z,y:A,s:l,d:f,angle:p,heading:x,side:g,cos:w,sin:y,kind:c,barn:b,a:z,b:C,h:S,rise:_,hip:P,seed:k,entry:j,start:F,door:U,gs:L,setback:R,traces:B,present:D},N=Math.hypot(z,C)+9,G=D?F:v;for(let V=Math.min(v.x,G.x)-N;V<Math.max(v.x,G.x)+N+24;V+=24)for(let I=Math.min(v.z,G.z)-N;I<Math.max(v.z,G.z)+N+24;I+=24){const O=Ys(V,I);o.has(O)||o.set(O,[]),o.get(O).push(q)}return q}),a=(l,f)=>o.get(Ys(l,f))||Rf;for(const l of n){if(!l.present||l.barn||l.kind==="church"||l.seed<.56&&l.s!==625)continue;const f=Nn(e,l).heading;for(const c of l.seed>.67?[1,-1]:[-1,1]){const p=4.78+.83*l.seed,d=3.24+.92*l.seed,u={x:l.entry.x+c*p*Math.cos(f)+d*Math.sin(f),z:l.entry.z+c*p*Math.sin(f)-d*Math.cos(f),heading:f+l.angle*.006};if(!r(u.x,u.z,1.34)){l.well=u;break}}}function i(l,f,c,p){const d=H(1.59,4.86,p.d-s);if(!d)return c;let u=0,m=0,g=0;for(const v of a(l,f)){const{distance:x}=Hs(v,l,f);if(x<=.57)return ot(c,v.y,d);if(x>=6.9)continue;const w=1-H(1.78,6.9,x),y=w/(x-.57)**2;u+=v.y*y,m+=y,g=Math.max(g,w)}return m?ot(c,u/m,d*g):c}function r(l,f,c=0){for(const p of a(l,f))if(p.well&&(l-p.well.x)**2+(f-p.well.z)**2<(1.14+c)**2||Hs(p,l,f).distance<1.6+c||p.present&&Ma(p,l,f).d<1.73+c)return!0;return!1}function h(l,f){let c=4,p=0,d=0,u=1;for(const m of a(l,f)){const{side:g,front:v,distance:x}=Hs(m,l,f);if(m.well){const z=Math.hypot(l-m.well.x,f-m.well.z);u=Math.min(u,.46+.54*H(.42,1.2,z)),d=Math.max(d,.62*(1-H(.97,2.52,z)))}u=Math.min(u,.44+.56*H(-.32,1.73,x));const w=v-m.b,y=Math.max(g,Math.abs(w-1.42)-1.96),b=(1-H(.22,2.65,y))*(m.barn?.91:.64);if(d=Math.max(d,b),!m.present)continue;const k=Ma(m,l,f),M=1-H(1.29,3.22,k.d);M<=p||(c=nt(k.side,-3.9,3.9),p=M)}return[c,p,d,u]}return{sites:n,clear:r,height:i,features:h,near:(l,f)=>o.has(Ys(l,f))}}const Uf=[6636846,8478790,6177843,6570545],ka=[5979693,6508861,5321765,6570545],qf=6249043,Xs=3483420,Ks=2565406,no=(e,t)=>new Z(e.x,e.y+t,e.z),Do=[-1,1];function za(e,t,o,s,n,a){const i=e.details,r=t.distanceTo(o);if(r<.35)return;const h=Math.atan2(o.z-t.z,o.x-t.x),l=(s()-.47)*.081,f=()=>a[Math.floor(s()*4)],c=n===1?1.26:n===2?1.02:1.04;i.active=e.course?.panel(t,o,c,n===1?52:32,n===1?1380:784);const p=no(o,c+.16*s());p.x+=l,i.beam(no(o,-.29),p,.148,.157,f());const d=n===2?[.29,.62,.97]:[.34,c-.144];for(const g of d)i.beam(no(t,g+.07*s()),no(o,g+.07*s()),.082+.034*s(),.116+.025*s(),f());if(n!==1){i.active=null;return}const u=Math.max(2,Math.round(r/.208)),m=r/u-.043;for(let g=0;g<u;g++){const v=(g+.5)/u,x=t.clone().lerp(o,v),w=.5*x.y+.5*e.ground(x.x,x.z),y=c+.063*s()+.071*Math.sin(v*3.14);x.x+=Math.sin(h)*.074,x.z-=Math.cos(h)*.074,x.y=w+y*.5-.041;const b=f();i.box(x,m,y,.061,h,b);const k=new Z(Math.cos(h)*m*.5,0,Math.sin(h)*m*.5),M=no(x,y*.5);i.face(M.clone().sub(k),M.clone().add(k),no(M,.078),null,b)}i.active=null}function Nf(e,t){if(!globalThis.document?.createElement)return;const o=pe(1024,512,(h,l,f)=>{h.fillStyle="#153352",h.fillRect(0,0,l,f),h.lineWidth=2,h.strokeStyle=h.fillStyle="#dee5db",h.textAlign="center",h.font="bold 44px Georgia";for(let c=0;c<t.length;c++){const p=c%8*128,d=(c>>3)*64;h.strokeRect(p+6,d+5,116,54),h.fillText(String(12+c*3+c%5),p+64,d+46)}},!1),s=[],n=[],a=[];for(let h=0;h<t.length;h++){const l=s.length/3;for(const[f,c,p]of[[0,0,0],[1,0,1],[1,1,2],[0,1,3]]){const d=t[h][p];s.push(d.x,d.y,d.z),a.push((h%8+.016+f*.968)/8,1-((h>>3)+.97-c*.94)/8)}n.push(l,l+1,l+2,l,l+2,l+3)}const i=new gt({map:o,side:ct});i.onBeforeCompile=h=>ft(h,e,1.3);const r=new st(dt(s,n,null,a),i);r.receiveShadow=!0,e.put(r,125)}function If(e,t,o){const s=et(3662+t.s),n=e.details,{gs:a,side:i,kind:r}=t,h=r==="church"||r==="gallery"||r==="lime",l=h||t.seed>.33&&!t.barn,f=t.barn?0:t.seed<.49?-1:1,c=Nn(e.track,t),p=c.point,d=c.heading,u=Math.cos(d),m=Math.sin(d),g=e.ground(p.x,p.z),v=(T,R,j=0)=>new Z(p.x+u*T-m*j,g+R,p.z+m*T+u*j),x=(T,R,j,F,U,B,q)=>n.box(v(T,R,j),F,U,B,d,q),w=(T,R,j,F,U)=>n.face(v(...T),v(...R),v(...j),v(...F),U),y=t.seed<.42?ka:Uf,b=()=>y[Math.floor(s()*4)],k=y[1],M=y[0],z=t.barn?1.91:1.73,C=1.36,S=r==="church"?3.76:h?3.11:l?2.54:1.64,_=h?1.77:t.barn?1.14:1.41;function P(T,R){if(e.course?.post(v(T,0),.143,R,"timber"),x(T,R*.5-.16,0,.24,R+.32,.246,M),x(T,.18,0,.268,.494,.268,Xs),x(T,R-.107,0,.318,.132,.308,k),x(T,R+.01,0,.369,.084,.368,M),!!l){for(const j of[.57,1.93])x(T,j,0,.264,.098,.264,k);for(let j=0;j<4;j++){const F=.77+j*.253,U=v(T,F-.117,.124),B=v(T+.077,F,.124),q=v(T,F+.117,.124),N=v(T-.077,F,.124),G=v(T,F,.147);n.face(U,B,G,null,k),n.face(B,q,G,null,M),n.face(q,N,G,null,k),n.face(N,U,G,null,Xs)}}}function A(T,R,j){const F=T-j*.5,U=T+j*.5;x(T,R,.003,j-.34,.163,.264,k),x(T,R+.166,.003,j+.11,.124,.297,M);for(const B of Do)w([F,R+.064,B*.476],[U,R+.064,B*.476],[U,R+.483,0],[F,R+.483,0],qf),x(T,R+.038,B*.47,j+.026,.079,.084,Xs);x(T,R+.492,0,j+.187,.083,.086,k);for(const B of Do){const q=T+B*(j*.5-.31);n.beam(v(q,R-.644),v(q-B*.555,R),.109,.112,M),x(q,R+.445,0,.105,.501,.116,k)}}function D(T,R,j,F,U){const B=Math.cos(j),q=Math.sin(j),N=(I,O,Y)=>v(T+R*(I*B+Y*q),O,Y*B-I*q),G=d-R*j;n.active=e.course?.panel(N(0,0,0),N(F,0,0),U,51,1270);for(const I of[.35,U-.132])n.box(N(F*.5,I,0),F,.124,.114,G,M),n.box(N(.22,I,.086),.48,.06,.062,G,Ks);const V=Math.floor(F/(t.barn?.284:.148));for(let I=0;I<V;I++){const O=(I+.5)/V,Y=U+.12*Math.sin(O*3.14)+.04*s();n.box(N(F*O,(Y+.112)/2,-.048),F/V-.036,Y-.112,.093,G,b())}n.beam(N(.04,.31,.06),N(F-.06,U-.14,.06),.068,.108,k),n.box(N(F-.14,.996,.092),.222,.063,.071,G,Ks),n.active=null}for(const T of Do)P(T*z,h||T===f?S:1.67);const L=t.seed<.26||t.barn&&t.seed>.67;for(const T of Do){const R=L?.87+s()*.65:s()*.024;D(T*(z-.134),-T,R,z-.158,_)}if(h&&A(0,S,z*2+.76),f){const T=Math.min(S,2.38);P(f*(z+C),T),l&&A(f*(z+C/2),T,C+.59),D(f*(z+C-.152),-f,t.seed>.83?.49:0,C-.31,_-.09);const R=f*(z+C);x(R,.98,.18,.375,.272,.211,t.seed<.36?4940888:8469033),x(R,1.13,.185,.411,.042,.239,3553077),x(R,1.047,.29,.269,.032,.019,Ks),o.push([v(R-.169,1.29,.14),v(R+.169,1.29,.14),v(R+.169,1.46,.14),v(R-.169,1.46,.14)])}for(const T of Do){const R=-T*i,j=z+(T===f?C:0),F=v(T*j,0);let B=11.4+5.73*s()+(h?2:0);for(const Y of e.hamlet.sites){if(!Y.present||Y.side!==i)continue;const E=(Y.gs-a)*R;E>0&&(B=Math.min(B,E*.493))}const q=Math.max(1,Math.round((B-j)/2.58));let N=F;const G=t.barn?2:t.kind==="glazed"||h?1:0;for(let Y=1;Y<=q;Y++){const E=a+R*(j+(B-j)*Y/q),$=X(e.track.sample(E),i*(e.track.width*.5+t.setback+.09*(s()-.5)));$.y=e.ground($.x,$.z),za(e,N,$,s,G,y),N=$}const V=2.53+.22*s(),I=e.track.sample(a+B*R),O=e.track.width*.5+t.setback;for(let Y=1;Y<=2+Math.floor(t.seed*5.7);Y++){const E=X(I,i*(O+Y*V),0,-R*Y*.18);if(e.hamlet.clear(E.x,E.z,.6)||e.nearest(E.x,E.z).d<6.2)break;E.y=e.ground(E.x,E.z),za(e,N,E,s,2,ka),N=E}}}function Vf(e){const t=[];for(const o of e.hamlet.sites)o.present&&If(e,o,t);t.length&&Nf(e,t)}function In(e){const t=new DataView(e);let o=0;const s=[],n=()=>{const a=t.getUint16(o,!0);return o+=2,a};for(;o<e.byteLength;){const a=n(),i=n(),r=[n(),n(),n()],h=new Float32Array(a*3),l=new Float32Array(a*3),f=new Float32Array(a*3),c=new Float32Array(a*2);for(let d=0;d<a;d++){let u=0;for(let v=0;v<3;v++){h[d*3+v]=t.getInt16(o+2*v,!0)/32767;const x=t.getInt8(o+v+6)*r[v];l[d*3+v]=x,u+=x*x}const m=1/Math.sqrt(u||1),g=.17+.83*t.getUint8(o+9)/255;for(let v=0;v<3;v++)l[d*3+v]*=m,f[d*3+v]=g;o+=10,c[d*2]=n()/65535,c[d*2+1]=n()/65535}const p=new Uint16Array(e,o,i);o+=i*2,s.push({pos:h,norm:l,col:f,uv:c,idx:p,extent:r})}return s}let Zs;async function Ef(){return Zs||(Zs=In(await Ve("/topography/stone.bin","Missing outcrops"))),Zs}const Wf=[["/ground/rock_face_01_diff.webp","/ground/rock_face_01_nor_gl.webp"],["/ground/rock_face_02_diff.webp","/ground/rock_face_02_nor_gl.webp"],["/ground/boulder_01_diff.webp","/ground/boulder_01_nor_gl.webp"],["/ground/rock_moss_set_01_diff.webp","/ground/rock_moss_set_01_nor_gl.webp"],["/ground/mountainside_diff.webp","/ground/mountainside_nor_gl.webp"]];function yo(e,t){const[o,s]=Wf[t],n=e.texture(o),a=e.texture(s,!0);n.flipY=a.flipY=!1;const i=new Mt({map:n,normalMap:a,vertexColors:!0,normalScale:new mt(.87,.87),roughness:.98-.32*e.climate.wetness,envMapIntensity:.35,side:t<2||t===4?ct:pn});return i.onBeforeCompile=r=>{ft(r,e,.71),Dt(r,e,.81),r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float lum=dot(diffuseColor.rgb,vec3(.3,.55,.15));
      vec3 cool=vec3(.82,.92,1.02)*lum;
      float moss=smoothstep(.002,.047,diffuseColor.g-diffuseColor.b*1.14);
      diffuseColor.rgb=mix(cool,diffuseColor.rgb,.24+.53*moss);
      diffuseColor.rgb*=.87+clamp(lum*1.35,.03,.52);
    `)},i}function Ho({pos:e,norm:t,col:o,uv:s,idx:n}){const a=new Gt;return a.setAttribute("position",new St(e,3)),a.setAttribute("normal",new St(t,3)),a.setAttribute("color",new St(o,3)),a.setAttribute("uv",new St(s,2)),a.setIndex(new St(n,1)),a.computeBoundingSphere(),a}function Of(e,t){const o=new Uint16Array(e.length),s=new Set;let n=0;for(let a=0;a<e.length;a+=3){const i=t[e[a]],r=t[e[a+1]],h=t[e[a+2]],l=Math.min(i,r,h),f=Math.max(i,r,h),c=(l*65536+(i+r+h-l-f))*65536+f;i===r||r===h||i===h||s.has(c)||(s.add(c),o[n++]=e[a],o[n++]=e[a+1],o[n++]=e[a+2])}return o.subarray(0,n)}function Gf(e){const{pos:t}=e,o=new Map,s=new Set,n=[];for(let l=0;l<t.length;l+=3){const f=[t[l],t[l+1],t[l+2]].map(c=>Math.round(c*16384)).join(",");o.has(f)||o.set(f,o.size),n.push(o.get(f))}const a=e.idx=Of(e.idx,n);function i(l,f){const c=Math.min(l,f)*65536+Math.max(l,f);s.has(c)?s.delete(c):s.add(c)}for(let l=0;l<a.length;l+=3){const f=n[a[l]],c=n[a[l+1]],p=n[a[l+2]];i(f,c),i(c,p),i(p,f)}const r=new Set;for(const l of s)r.add(Math.floor(l/65536)),r.add(l%65536);const h=n.flatMap((l,f)=>r.has(l)?[f*3]:[]);return n.map((l,f)=>{if(r.has(l))return 1;const c=t[f*3],p=t[f*3+1],d=t[f*3+2];let u=.435**2;for(const m of h)u=Math.min(u,(c-t[m])**2+(p-t[m+1])**2+(d-t[m+2])**2);return 1-H(.011,.435,Math.sqrt(u))})}function $f(e){const{track:t,stones:o,ground:s}=e,n=et(88245),a=t.width*.5,i=[o[0],o[1],o[9]].map(f=>({...f})),r=i.map(Gf),h=[0,1,4].map(f=>yo(e,f)),l=new Map;for(let f=-29;f<t.length+48;f+=2.9+n()*5.6){const c=e.forest?n()<.52?-1:1:-Vo(f),p=W(f*.014,3);if(!(p<.21))for(let d=0;d<(e.forest?2:3);d++){if(n()>[.91,.73,.45][d]*nt(p+.38))continue;const u=a+[4.74,11.3,25.9][d]+n()*[2.62,7.3,24][d],m=X(t.sample(f),u*c);if(e.cascade?.clear(m.x,m.z,[4,7,14][d])||e.forest&&(e.plots?.clear(m.x,m.z,4)||e.creek?.clear(m.x,m.z)))continue;const g=e.nearest(m.x,m.z),v=g.d-a-1.6;if(v<1.6)continue;const x=d?3:1.6,w=(s(m.x+x,m.z)-s(m.x-x,m.z))/(2*x),y=(s(m.x,m.z+x)-s(m.x,m.z-x))/(2*x),b=Math.hypot(w,y);if(b<(e.forest?.35:.52))continue;const k=w/b,M=y/b,z=Math.min(v*1.12,[5.8,11,19][d])*(.66+.48*n()),C=.81+n()*.31,S=n(),_=S<.33?0:S<.62?1:2,P=Math.floor(f/71)*i.length+_;l.has(P)||l.set(P,{pos:[],col:[],uv:[],idx:[],type:_});const A=l.get(P),D=A.pos.length/3,L=i[_],T=(n()-.5)*.53,R=.62+.42*n(),j=Math.abs(k*g.dx+M*g.dz)/(g.d||1),F=Math.min(z,v*.885)*(e.forest?.73:1);if(e.control?.clear(m.x,m.z,F+1.15))continue;const U=1/Math.sqrt(1+b*b),B=b*U,q=F*(1.17*U+.5*B);if(Math.sqrt(Math.max(0,1-j**2))*F+q>v+.73)continue;const N=L.extent[1]/L.extent[0],G=L.extent[2]/L.extent[0],V=[.505,.37,.14][_],I=Math.sqrt(1-V*V),O=[.065,.016,-.16][_],Y=s(m.x,m.z),E=Math.cos(T),$=Math.sin(T),J=e.alpine&&W(m.x*13,m.z*17)>.5,tt=e.alpine?.74+W(m.x*.62,m.z*.76)*.62:1,K=e.alpine?.44+W(m.x*.327,m.z*.553)*.86:1,rt=e.alpine?(W(m.z*2.7,m.x*4.8)-.5)*.6:0;for(let it=0;it<L.pos.length;it+=3){const wt=L.pos[it],ht=L.pos[it+1],jt=L.pos[it+2],kt=(ht*N*I-jt*G*V)*C*tt,Vt=r[_][it/3],xt=1-Math.abs(wt-rt),ee=F*((jt*G*I+ht*N*V+O)*(K+xt*rt)-.17*Vt),Ut=F*(kt*E+wt*$),ge=F*(wt*E-kt*$)*(J?-1:1),bt=Ut*U-ee*B,qt=m.x-M*ge+k*bt,Rt=m.z+k*ge+M*bt,zo=s(qt,Rt),ir=.82*(Y+Ut*B+ee*U-zo)+.18*ee*Math.min(1.8,1/U),On=zo+ir*(1-Vt)-Vt*F*.062-.05;A.pos.push(qt,On,Rt);const to=L.col[it]*R*(.81+.19*ht)*(.97-.44*Vt)*(.61+.39*H(0,.33,On-zo));if(e.forest){const Rs=nt((W(qt*.63+jt*.87,Rt*.61)-.24)*2.3);A.col.push(to*(.63-.15*Rs),to*(.66+.11*Rs),to*(.58-.36*Rs))}else A.col.push(to*.98,to,to*1.09)}if(A.uv.push(...L.uv),J)for(let it=0;it<L.idx.length;it+=3)A.idx.push(D+L.idx[it],D+L.idx[it+2],D+L.idx[it+1]);else for(const it of L.idx)A.idx.push(D+it)}}for(const f of l.values()){const c=new st(dt(f.pos,f.idx,f.col,f.uv),h[f.type]);c.castShadow=c.receiveShadow=!0,c.layers.enable(pt),c.name="Rock face",e.course?.stone.addMesh(c.geometry),e.put(c,324,!1,98)}}function Yf(e){const{track:t,alpine:o,forest:s,stones:n}=e;if(e.andes)return;(o||s)&&$f(e);const a=et(3571),i=t.width*.5,r=o?[2,3,7]:[3,4,5,6,7,8],h=yo(e,3),l=r.map(f=>new Jt(e,Ho(n[f]),f===2?yo(e,2):h,f===2?230:103,f===2?95:59,f===2));for(let f=-22;f<t.length+18;f+=.44+a()*(o?1.67:2.2)){const c=t.sample(f),p=o?(a()<.8?-1:1)*Vo(f):a()<.5?-1:1,d=W(f*.051,p*27);if(a()>(.22+d)*(o?1:s?.92:.43))continue;const u=o&&a()<.25,m=i+1.26+(u?1.58+a()*8.1:a()**1.56*5.7);if(t.gallery&&f>t.gallery[0]-2&&f<t.gallery[1]+2&&m<7.3)continue;const g=u?.63+a()**1.7*2.7:(.058+a()**2*.56)*(s?1.31:1),v=X(c,p*m),x=u?e.nearest(v.x,v.z).d:m,w=Math.min(g,(x-i-.91)*.54);if(w<.06)continue;const y=w*(.37+a()*.45),b=e.ground(v.x,v.z),k=Q(o?14738914:12239242,.64+a()*.64),M=u?0:Math.floor(a()*(r.length-(o?1:0)))+(o?1:0),z=a()*.54-.27,C=a()*at,S=a()*.72-.36,_=w*(.73+.56*a()),P=Math.max(.31,w*.57),A=Math.hypot(e.ground(v.x+P,v.z)-b,e.ground(v.x,v.z+P)-b)/P;if(A>1.17)continue;const D=H(.19,1.24,A);if(!l[M].add(v.x,b-(.09+.45*D)*y,v.z,z,C,S,w,y,_,k.multiplyScalar(1-.24*D))||!e.course||y<.078)continue;const T=b-(.09+.45*D)*y,R=T+y-b;e.course.stone.addStone(v.x,T,v.z,w,y,_,C),R>.399&&e.course.post({x:v.x,y:b-.12,z:v.z},.73*Math.min(w,_),.12+R,"rock")}for(const f of l)f.finish()}function Hf(e){const t=[],o=[],s=[],n=[],a=et(1276);for(const p of e.hamlet.sites)if(!(!p.chimney||p.seed<.61))for(let d=0;d<32;d++){const u=t.length/3,m=(d+.5*a())/32,g=a(),v=.73+.54*a();for(const[x,w]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(...p.chimney),o.push(x,w),s.push(m,g,v);n.push(u,u+1,u+2,u,u+2,u+3)}if(!t.length)return;const i=dt(t,n,null,o);i.setAttribute("parcel",new yt(s,3)),i.boundingSphere.radius+=28;const r=128,h=new Uint8Array(r*r);for(let p=0;p<r;p++)for(let d=0;d<r;d++)h[p+d*r]=Math.round(255*(.56*W(p/16,d/16,7)+.33*W(p/8,d/8,15)+.11*W(p/4,d/4,31)));const l=new Ot(h,r,r,Oo);l.wrapS=l.wrapT=te,l.magFilter=Pt,l.minFilter=ie,l.generateMipmaps=!0,l.needsUpdate=!0;const f=new At({uniforms:{billows:{value:l},wind:{value:e.climate.wind},clock:e.lampUniforms.rainClock},depthWrite:!1,transparent:!0,vertexShader:`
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
    `}),c=new st(i,f);c.renderOrder=2,c.name="Hearths",e.group.add(c)}let Qs;async function Xf(){return Qs||(Qs=In(await Ve("/topography/yard.bin","Missing courtyard objects"))),Qs}function Ri(e,t,o){const s=e.ground(t.x,t.z);return Yo(e.details,{x:t.x,z:t.z,y:s,heading:o,cos:Math.cos(o),sin:Math.sin(o)})}function Kf(e,t,o){const s=Ri(e,t,t.heading),{box:n,face:a,beam:i,at:r}=s,h=5979693,l=8478790,f=2696737;e.course?.box(r(0,-.55,0),1.46,1.21,1.45,t.heading,"stone"),n(0,.08,0,1.24,1.25,1.21,6906454),n(0,.73,0,1.16,.11,1.12,2367772);for(const c of[-1,1]){n(0,.796,c*.538,1.445,.164,.292,l),n(c*.578,.796,0,.293,.165,.79,l),n(c*.735,1.217,0,.143,2.81,.173,h),n(c*.735,1.667,0,.18,.262,.241,f),n(c*.735,2.301,0,.135,.142,1.431,l);for(const p of[-1,1])i([c*.735,1.947,0],[c*.735,2.32,p*.474],.078,.075,h),i([c*.735,2.81,0],[c*.735,2.21,p*.812],.112,.103,h);a([-1.07,2.203,c*.894],[1.07,2.203,c*.894],[1.07,2.88,0],[-1.07,2.88,0],5853257),n(0,2.16,c*.882,2.143,.106,.08,h)}n(0,2.87,0,2.198,.115,.149,l),n(0,1.66,0,1.92,.133,.137,l),n(.946,1.53,0,.064,.34,.052,f),n(1.054,1.389,0,.267,.059,.058,l);for(let c=0;c<7;c++)n(.148-c*.03,1.66,0,.025,.165,.165,10783582);i([-.042,1.66,.08],[-.045,.76,.08],.021,.021,11638895),o(1,r(-.32,.865,.49),t.heading+.23,.92,1.16)}function Zf(e){e.lampUniforms&&Hf(e);const t=[];if(e.yards){const n=e.texture("/ground/courtyard.webp");n.flipY=!1;const a=new gt({map:n,side:ct,alphaTest:.32,vertexColors:!0,alphaToCoverage:!0});a.name="Courtyard objects",a.onBeforeCompile=r=>ft(r,e,1.24);const i={...e,hamlet:null};for(const r of e.yards)t.push(new Jt(i,Ho(r),a,94,83,!0))}function o(n,a,i,r,h=1){const l=e.yards?.[n];if(!l)return;const[f,c,p]=l.extent.map(d=>d*r/2e3);t[n].add(a.x,a.y+c,a.z,0,-i,0,f,c,p,Q(16775663,h))}function s(n,a=.026){return n.y=e.ground(n.x,n.z)-a,n}for(const n of e.hamlet.sites){if(n.well&&Kf(e,n.well,o),!t.length)continue;const a=et(n.s*341),{at:i}=Yo(e.details,n),r=n.seed>.51?-1:1;if(n.barn){if(n.seed<.69){const c=n.kind==="stable"?n.a*.53:n.a-.82;o(2,s(i(r*c,0,n.b+.68)),a()*at,.96+.17*a(),1.42),a()>.65&&o(2,s(i(r*c,0,n.b+1.55)),a()*at,.922,1.14)}(n.kind==="stable"||n.seed>.49)&&o(0,s(i(-r*(n.a+1.16),0,n.b-.78),.056),n.heading+.36*a(),.91+.18*a(),1.67);continue}if(!n.present)continue;const h=Nn(e.track,n),l=Ri(e,h.point,h.heading),f=n.kind==="church"?9:n.seed<.54?0:4;for(let c=0;c<f;c++){const d=(c%2?1:-1)*(3.74+Math.floor(c*.5)*.51+.067*a()),u=s(l.at(d,0,.37+.091*a()));e.nearest(u.x,u.z).d>4.78&&o(4,u,at*a(),2.13+.65*a(),1.52+.71*a())}if(n.kind!=="church"){if(n.kind==="gallery"||n.kind==="glazed"||n.seed<.27){const c=n.kind!=="dairy"&&n.kind!=="lime";for(const p of[-1,1]){const d=s(i(p*1.52,0,n.b+(c?1.86:.693)),.022),u=1.46+.47*a();o(3,d,a()*at,u,1.25),d.y+=.179*u,o(4,d,a()*at,1.58*u,2.4)}}a()<.67&&o(1,s(i(n.a+.49,0,n.b+.356)),a()*at,1.02,1.34)}}for(const n of t)n.finish()}const zn=[14012335,13356223,13942947,12175300,15261646,12437414],Sn=[9323823,7682864,8802618,6249043,8209969];class _n extends js{constructor(t){super(t),this.finishes=new Map;const o=(n,a,i,r,h=null)=>{const l=n==="pane"?new Mt({vertexColors:!0,side:ct,roughness:.146,metalness:.37,envMapIntensity:.81}):new gt({vertexColors:!0,side:ct,map:r,normalMap:h,normalScale:new mt(.77,.77)});l.name=n,l.onBeforeCompile=f=>{ft(f,t,.71),Dt(f,t,.26),t.forest||(f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
          outgoingLight+=diffuseColor.rgb*vec3(.078,.088,.103);
          #include <opaque_fragment>
        `))};for(const[f,c]of i)this.finishes.set(f,{type:n,scale:a,mat:l,tint:c})};t.forest||(o("plaster",3.1,zn.map(n=>[n,Q(n,1.96)]),t.texture("/ground/white_plaster_02_diff.webp")),o("thatch",2.45,[[Wt,Q(16772545,1.77)]],t.texture("/ground/thatch_roof_angled_diff.webp"),t.texture("/ground/thatch_roof_angled_nor_gl.webp",!0)),o("gate",1.98,[[ks,Q(15454898,1.38)]],t.texture("/ground/wooden_gate_diff.webp"),t.texture("/ground/wooden_gate_nor_gl.webp",!0)),o("ceramic",3.09,[[No,Q(16180955,1.1)]],t.texture("/ground/clay_roof_tiles_03_diff.webp"),t.texture("/ground/clay_roof_tiles_03_nor_gl.webp",!0)),o("tile-old",2.47,[[go,Q(16767939,1.56)]],t.texture("/ground/roof_tiles_14_diff.webp")),o("pane",2,[[ze,Q(ze,.59)]],null)),o("stone",3.05,[6906454,7696225,10585459].map(n=>[n,Q(14998988)]),t.texture("/ground/old_stone_wall_diff.webp")),o("tile",2.45,Sn.map((n,a)=>[n,Q([16773598,13942712,15848372,15192776,16047820][a])]),t.texture("/ground/clay_roof_tiles_diff.webp"),t.texture("/ground/clay_roof_tiles_nor_gl.webp",!0)),o("shingle",2.5,[[5853257,Q(16244414)],[3683120,Q(13220781)],[6249043,Q(16445152)]],t.texture("/ground/roof_slates_02_diff.webp")),o("wood",1.85,[6570545,5321765,6636846,8478790,5979693,6177843,4402468,5912873,6508861,4548181,6566697,7630178,6577748,6116936].map(n=>[n,Q(n,5.9).lerp(Q(15194310),.42)]),t.texture("/ground/weathered_brown_planks_diff.webp"),t.texture("/ground/weathered_brown_planks_nor_gl.webp",!0))}face(t,o,s,n,a){const i=this.finishes.get(a);if(!i)return this.w.details.face(t,o,s,n,a,this.active);const r=i.type+":"+Math.floor(t.x/360)+":"+Math.floor(t.z/360);this.buckets.has(r)||this.buckets.set(r,{pos:[],col:[],idx:[],uv:[],mat:i.mat});const h=this.buckets.get(r),{pos:l,col:f,idx:c,uv:p}=h,d=l.length,u=o.clone().sub(t).cross(s.clone().sub(t)).normalize(),m=new Z(u.z,0,-u.x).normalize();m.lengthSq()||m.set(1,0,0);const g=u.cross(m);g.y<0&&g.negate();const v=Math.sin(t.z*.58+t.x*.7),x=(y,b)=>{const k=y.clone().sub(t),M=b*(.93+.07*v);l.push(y.x,y.y,y.z),p.push(k.dot(m)/i.scale+v,k.dot(g)/i.scale),f.push(i.tint.r*M,i.tint.g*M,i.tint.b*M)};let w=l.length/3;if(n&&o.y-t.y>2.5&&(i.type==="plaster"||i.type==="wood"))for(const[y,b]of[[0,.5],[.13,1],[.8,1],[.94,.72],[1,.36]])x(t.clone().lerp(o,y),b),x(n.clone().lerp(s,y),b),y<1&&c.push(w,w+2,w+3,w,w+3,w+1),w+=2;else{const y=i.type==="wood"||i.type==="stone"?.61:.91;x(t,y),x(o,o.y>t.y?1:y),x(s,1),c.push(w,w+1,w+2),n&&(x(n,n.y>t.y?1:y),c.push(w,w+2,w+3))}this.active&&qe(h,this.active,d,l.length)}finish(){for(const t of this.buckets.values()){const o=new st(dt(t.pos,t.idx,t.col,t.uv),t.mat);Ue(o,t),o.layers.enable(pt),o.name="Building • "+t.mat.name,o.castShadow=o.receiveShadow=!0,this.w.put(o,this.w.forest?this.w.range:955)}this.buckets.clear()}}function Bi(e,t,o){const s=e.details,n=Math.cos(o),a=Math.sin(o),i=(l,f,c)=>new Z(t.x+n*l-a*c,t.y+f,t.z+a*l+n*c),r=(l,f,c,p,d,u,m)=>s.box(i(l,f,c),p,d,u,o,m);function h(l,f,c,p,d,u=0){const m=f*.5,g=c*.5,v=i(0,l+p,-g+u),x=i(0,l+p,g-u);for(const w of[-1,1]){const y=i(w*m,l,g),b=i(w*m,l,-g);s.face(y,b,v,x,d),s.beam(y,b,.16,.17,3679257),s.beam(y,x,.15,.13,4861217),s.beam(b,v,.15,.13,4861217),s.face(i(-m,l,w*g),i(m,l,w*g),w>0?x:v,null,u===0?5912873:d)}s.beam(v,x,.15,.16,d)}return{at:i,box:r,roof:h}}function Qf(e,t,o){const s=e.rand,{box:n,roof:a,at:i}=Bi(e,t,t.heading),r=o?6570545:e.forest?8478790:zn[Math.floor(s()*zn.length)],h=o?5853257:e.forest?3683120:Sn[Math.floor(s()*Sn.length)],l=3.1+s()*1.4,f=3.24+s()*2.2,c=(o?3.7:3.26)+s()*.8;if(e.course?.box(i(0,-2.48,0),2*l+.13,2*f+.13,c+2.48,t.heading,"timber"),n(0,-.96,0,2*l+.13,3.04,2*f+.13,6906454),n(0,c/2+.24,0,2*l,c-.48,2*f,r),a(c,2*l+1.22,2*f+1.34,l*(.76+s()*.32),h,o?.28:s()>.4?.08:2.41),o){for(let v=0;v<2;v++){const x=v?1:-1;n(x*.97,1.79,f+.055,1.89,2.88,.124,5321765),e.details.beam(i(x*.12,.58,f+.14),i(x*1.76,3.1,f+.14),.106,.094,8411707)}for(const v of[-1,1]){n(v*2.02,1.8,f+.085,.19,3.38,.22,4402468);for(const x of[.78,2.95])n(v*1.61,x,f+.19,.68,.069,.032,2631200);for(const x of[-f,-f*.45,0,f*.45,f])n(v*l,c*.5,x,.21,c,.18,5321765)}n(0,3.42,f+.08,4.52,.25,.23,4402468);return}n(-l*.57,c+1.43,-f*.48,.6,3.85,.56,10585459),n(-l*.57,c+3.36,-f*.48,.74,.18,.68,6568226),n(0,1.51,f+.06,1.17,2.15,.16,4402468),n(0,1.98,f+.16,.77,.66,.05,4149588);const p=s()>.45?4548181:6566697,d=e.forest||l>3.64,u=d?l+.41:1.04,m=d?1.79:1.05,g=e.details;g.face(i(-u,2.8,f+m),i(u,2.8,f+m),i(u,3.24,f-.02),i(-u,3.24,f-.02),h),n(0,2.76,f+m,u*2+.04,.155,.135,5321765),n(0,2.78,f+m+.082,u*2+.1,.079,.065,3619897),d&&n(0,.01,f+.78,2*l+.11,.72,1.57,6906454),n(0,c-.19,0,2*l+.12,.11,2*f+.1,14604231),n(0,.61,0,2*l+.15,.125,2*f+.16,10195325);for(const v of[-1,1]){const x=v*(u-.36);if(g.beam(i(x,3.17,f),i(x,2.71,f+m),.102,.1,5321765),d){for(const y of[x,v*.94])n(y,1.55,f+m-.32,.145,2.46,.145,6636846),n(y,2.57,f+m-.32,.23,.165,.22,6636846);n((x+v*.94)/2,1.17,f+m-.32,Math.abs(x)-.94,.118,.145,5321765);for(let y=1;y<11;y++)n(v*(.94+(Math.abs(x)-.94)*y/11),.75,f+m-.32,.107,.82,.057,6636846)}else g.beam(i(x,2.29,f),i(x,2.83,f+m*.8),.095,.095,5321765);const w=v*l*.63;n(w,1.99,f+.05,1.43,1.56,.12,14802120),n(w,1.99,f+.13,1.26,1.39,.06,3229259),n(w,1.99,f+.18,.088,1.42,.041,15327698),n(w,2.22,f+.18,1.28,.074,.04,15327698),n(w,1.18,f+.13,1.68,.125,.31,13287851),n(w,2.83,f+.1,1.6,.09,.21,14802120);for(const y of[-1,1]){n(w+.98*y,2,f+.072,.49,1.55,.09,p);for(const b of[1.43,2.51])n(w+.98*y,b,f+.136,.48,.074,.04,3879977)}n(v*(l+.11),c/2,f-.18,.096,c,.096,5526608),n(v*(l+.62),c,f*.015,.118,.125,2*f+1.36,4473921);for(let y=-1;y<2;y++)n(v*(l+.06),2,y*f*.62,.13,1.49,1.27,14604231),n(v*(l+.14),2,y*f*.62,.068,1.28,1.13,2965313),n(v*(l+.18),2,y*f*.62,.045,1.31,.087,14209206),n(v*(l+.18),2.22,y*f*.62,.045,.066,1.14,14209206),n(v*(l+.14),1.22,y*f*.62,.3,.11,1.46,11182477)}n(0,.35,f+.47,1.8,.24,.92,9734008),n(0,.18,f+(d?1.72:.8),2,.19,.99,9405047)}function Jf(e,t){const{box:o,roof:s,at:n}=Bi(e,t,t.heading),a=e.details,i=5979693,r=3683120;o(0,-.78,0,8.52,3.54,16.3,7696225),o(0,3.45,0,8.24,5.25,16,i);for(let l=0;l<8;l++)o(0,1.1+l*.59,0,8.36,.1,16.09,4139552);s(5.85,10.8,18,5.42,r,2.25);for(const l of[-1,1])for(let f=0;f<5;f++){const c=l*4.29,p=-6.38+f*3;o(c,3.56,p,.11,2.28,1.16,11241316),o(c+l*.09,3.56,p,.12,2.06,1,2238244),o(c+l*.16,3.56,p,.064,2.08,.08,11572329),o(c+l*.16,3.94,p,.064,.08,1.02,11572329)}o(0,6.17,6.2,4.4,11.9,4.4,6177843),o(0,12.25,6.2,5.74,.3,5.74,3547420),o(0,12.02,6.2,5.21,.17,5.21,6636846),o(0,13.07,6.2,4.95,.11,4.95,8478790),o(0,14.48,6.2,5.51,.22,5.51,6636846),o(0,2.52,8.48,2.17,3.32,.19,4402468),o(0,4.39,8.55,2.74,.23,.27,8478790);for(const l of[-1,1]){o(l*1.17,2.52,8.55,.19,3.61,.27,8478790);for(let f=-6;f<=6;f++)o(l*2.39,12.74,6.2+f*.36,.08,.72,.08,6636846),o(f*.36,12.74,6.2+l*2.39,.08,.72,.08,6636846)}o(0,13.43,6.2,4.1,2.18,4.13,2236184);for(let l=-1;l<=1;l++)for(let f=-1;f<=1;f++)o(2.28*l,13.46,6.2+f*2.28,.19,2.31,.19,10846810);const h=(l,f,c,p,d)=>{const u=n(l,f+d,c);for(let m=0;m<8;m++){const g=m*at/8,v=g+at/8;a.face(n(l+Math.cos(g)*p,f,c+Math.sin(g)*p),n(l+Math.cos(v)*p,f,c+Math.sin(v)*p),u,null,r)}};h(0,14.55,6.2,4.66,2.22),h(0,15.2,6.2,2.47,11.8);for(const l of[-1,1])for(const f of[-1,1])h(l*2.17,15.04,6.2+f*2.17,.73,3.38);o(0,27.42,6.2,.13,1.83,.13,12560501),o(0,27.78,6.2,1.34,.13,.13,12560501)}function th(e,t,o,s){const n=e.details,a=e.track,i=s*(a.width/2+2.85);let r;for(let h=t;h<=o;h+=2.92){const l=a.sample(h),f=X(l,i);f.y=e.ground(f.x,f.z);const c=1.04+e.rand()*.23;if(n.active=r?e.course?.panel(r,f,c):e.course?.post(f,.083,c,"wood",12,330),n.box([f.x,f.y+.46,f.z],.146,c+.28,.143,l.heading,6636846),r){if(o-t<20&&Math.sin(t*.351)>-.45)for(let p=1;p<13;p++){const d=r.clone().lerp(f,p/13);d.y+=.46,d.x-=s*Math.cos(l.heading)*.075,d.z-=s*Math.sin(l.heading)*.075,n.box(d,.059,1.11+.046*Math.sin(h+p*23),.156,l.heading,6636846)}for(const p of[.45,.9]){const d=new Z(0,p,0);n.beam(r.clone().add(d),f.clone().add(d),.066,.136,8478790)}}n.active=null,r=f}}function us(e,t,o,s){const n=e.details;let a;for(let i=t;i<o;i+=38){if(e.hamlet)for(let c=0;c<5;c++){const p=X(e.track.sample(i),s*7.04);if(!e.hamlet.clear(p.x,p.z,1.25))break;i+=1.75}const r=e.track.sample(i),h=X(r,s*7.04);h.y=e.ground(h.x,h.z);const l=7.1+e.rand()*.4;e.course?.post(h,.132,l,"timber"),n.box([h.x,h.y+l*.5-.3,h.z],.225,l+.74,.212,r.heading,6508861),n.box([h.x,h.y+l-.48,h.z],2.42,.15,.14,r.heading,5654847);const f=[];for(const c of[-1,0,1]){const p=X({...r,...h,bank:0},c,l-(c?.28:0));if(n.box(p,.175,.28,.138,r.heading,6651255),f.push(p),!a)continue;const d=a[c+1],u=[d];for(let m=1;m<=12;m++){const g=d.clone().lerp(p,m/12);g.y-=Math.sin(m/12*Math.PI)*.82,u.push(g)}e.cables.run(u,.021)}a=f}}function Ui(e){const o=new Uint8Array(262144);for(let n=0;n<o.length;n+=4)o.set([108,77,46,255],n);for(let n=0;n<10600;n++){const a=e()*256,i=e()*256,r=.57*Math.sin(at*(3*a+2*i)/256)+.4*Math.cos(at*5*a/256),h=8+e()*41,l=r+(e()-.5)*(n>8700?3.7:1.04),f=Math.sin(l),c=Math.cos(l),p=e()-.5,d=91+e()*154,u=d,m=d*.81+e()*12-5,g=d*.56+e()*17-9;for(let v=0;v<h;v++){const x=v/h,w=Math.floor(a+(f+p*x)*v)&255,b=((Math.floor(i+c*v)&255)*256+w)*4,k=.42+.47*Math.sin(x*Math.PI);o[b]+=(u-o[b])*k,o[b+1]+=(m-o[b+1])*k,o[b+2]+=(g-o[b+2])*k}}const s=new Ot(o,256,256);return s.colorSpace=Yt,s.wrapS=s.wrapT=te,s.magFilter=Pt,s.minFilter=ie,s.generateMipmaps=!0,s.needsUpdate=!0,s}function eh(e){const t=et(391),o=Ui(t),s=[[1.24,-.45],[1.63,.18],[1.72,.45],[1.61,.62],[1.75,.7],[1.69,1.02],[1.57,1.28],[1.65,1.32],[1.46,1.68],[1.32,1.97],[1.38,2.01],[1.23,2.26],[1,2.63],[.87,2.86],[.92,2.91],[.67,3.17],[.4,3.48],[.2,3.67],[0,3.73]],n=[],a=[],i=[],r=[],h=32;for(let c=0;c<s.length;c++){const[p,d]=s[c];for(let u=0;u<=h;u++){const m=at*(u%h)/h,g=.042*Math.sin(5*m+d)+.029*Math.cos(11*m-d*2)+.031*Math.sin(17*m+5*d),v=p*(1+g),x=d+p*(.047*Math.sin(3*m+1.6*d)+.024*Math.sin(9*m-d)),w=(.85+g*1.6)*(c<2?.36:c===2?.71:[3,6,9,13].includes(c)?.64:1),y=n.length/3;if(n.push(Math.sin(m)*v+.094*Math.sin(d*1.7),x,Math.cos(m)*v*.94),i.push(w,w,w*(c<4?.81:1)),r.push(u/h*5,x*.77),u<h&&c<s.length-1){const b=y+h+1;a.push(y,y+1,b,b,y+1,b+1)}}}for(let c=0;c<450;c++){const p=[2,4,5,7,8,10,11,14,15][Math.floor(t()*9)],d=at*t(),u=Math.sin(d),m=Math.cos(d),[g,v]=s[p],x=n.length/3,w=g*(1+.042*Math.sin(5*d+v)+.029*Math.cos(11*d-v*2)+.031*Math.sin(17*d+5*v)),y=v+g*(.047*Math.sin(3*d+1.6*v)+.024*Math.sin(9*d-v)),b=.013+.061*t(),k=.08+t()*.26,M=t(),z=t(),C=(t()-.5)*.24;for(const[S,_,P,A]of[[-b,-.066,.07,.63],[C,.19,-k,1.1],[b,-.066,.07,.73]])n.push(u*(w+_)+m*S+.094*Math.sin(v*1.7),y+P,m*(w+_)*.94-u*S),r.push(M+S,z+P),i.push(A,A,A);a.push(x,x+1,x+2)}const l=dt(n,a,i,r),f=new gt({map:o,bumpMap:o,bumpScale:.004,vertexColors:!0,side:ct});return new Jt(e,l,f,340,155,!0)}function oh(e){const{track:t,rand:o,details:s}=e,n=eh(e);for(let a=25;a<t.length;a+=11+o()*30){const i=t.sample(a),r=X(i,(o()>.5?-1:1)*(14+o()*66));if(e.nearest(r.x,r.z).d<9||e.hamlet?.clear(r.x,r.z,2.4)||e.buildings.some(d=>(r.x-d.x)**2+(r.z-d.z)**2<d.r*d.r))continue;const h=e.ground(r.x,r.z),l=.7+o()*.62,f=l*(1+.14*Math.sin(r.x)),c=o()*at,p=Q(16774879,.84+.34*o());e.hamlet?.rails.clear(r.x,r.z,2.4*l)||(n.add(r.x,h-.17,r.z,0,c,0,f,l,f,p),s.box([r.x,h+2.37*l,r.z],.096,4.79*l,.096,0,6570020))}n.finish()}function sh(e){for(const t of e.hamlet.sites)e.buildings.push({x:t.x,z:t.z,r:Math.hypot(t.a,t.b)+.91}),e.course?.box({...t,y:t.y-2.2},2*t.a,2*t.b,6,t.heading,t.barn?"timber":"concrete"),t.kind==="church"?Jf(e,t):zf(e,t);Vf(e),Zf(e);for(const[t,o,s]of[[26,378,1],[522,936,-1],[1053,1284,-1],[1553,1796,1],[1796,2067,1],[2209,2542,-1]])us(e,t,o,s);for(const[t,o,s]of[[377,438,-1],[918,980,-1],[1418,1521,1],[2038,2086,-1]])th(e,t,o,s);Af(e),oh(e)}function nh(e){const t=new _n(e),o={...e,details:t};for(const s of e.plots.sites){if(s.kind!=="cabin")continue;const n={...s,heading:s.heading+Math.sign(s.side)*Math.PI*.5};e.buildings.push({x:s.x,z:s.z,r:7}),Qf(o,n,s.s===117||s.s===2090)}t.finish()}function ah(e){if(e.buildings=[],e.andes){e.survey&&mf(e);return}if(e.steppe){us(e,-122,712,-1),us(e,861,1503,1),us(e,2504,3549,1),jf(e,Ui(et(472)));const t=new _n(e);Cf(e,t),t.finish()}else if(e.forest)nh(e);else if(e.hamlet){const t=new _n(e);sh({...e,details:t}),t.finish()}}function ih(e){const{track:t,details:o}=e,[s,n]=t.gallery,a=et(7429),i=[],r=[],h=[],l=[],f=(C,S,_)=>X(t.sample(C),S,_),c=C=>5.26+C*.062,p=Math.round((n-s)/6),d=(n-s)/p,u=(C,S,_,P,A,D,L)=>o.box(f(C,S,_),P,A,D,t.sample(C).heading,L),m=(C,S,_,P,A)=>o.beam(f(...C),f(...S),_,P,A),g=(C,S,_,P,A=1,D=[.99,1.04,1.11])=>{const L=f(...C),T=f(...S),R=f(..._),j=f(...P),F=i.length/3,U=.215+a()*.054,B=T.distanceTo(L)*U,q=j.distanceTo(L)*U,N=a(),G=a();for(const[V,I]of[L,T,R,j].entries()){const O=(typeof A=="number"?A:A[V])*(.91+.14*a());h.push(O*D[0],O*D[1],O*D[2]),i.push(I.x,I.y,I.z)}l.push(N,G,N+B,G,N+B,G+q,N,G+q),r.push(F,F+1,F+2,F,F+2,F+3)},v=(C,S,_,P,A=!0)=>{const D=_.map(T=>[C,...T]),L=_.map(T=>[S,...T]);for(let T=0;T<_.length;T++){const R=(T+1)%_.length;g(D[T],L[T],L[R],D[R],P[T])}A&&(g(...D,.79),g(...L,.75))},x=5986128,w=3946804,y=10773293;for(let C=0;C<p;C++){const S=s+C*d,_=S+d,P=C===0||C===p-1,A=(S+_)*.5;e.course?.box(f(A,5.775,-1),1.35,d+.02,6.6,t.sample(A).heading,"concrete"),v(S,_,[[-6.33,c(-6.33)],[7.38,c(7.38)],[7.38,c(7.38)+.57],[-6.33,c(-6.33)+.57]],[[.55,.55,.084,.084],.74,.94,.71],P),v(S,_,[[-6.34,5.34],[-6.09,5.34],[-6.09,5.65],[-6.34,5.65]],[.44,.73,1.2,.82],P);const D=[S,S+.47,(S+_)*.5,_-.47,_],L=5.1,T=[-.58,.19,.64,2.1,4.35,c(L)],R=[.087,.23,.46,.51,.29,.098];for(let j=0;j<4;j++)for(let F=0;F<5;F++){const U=(B,q)=>R[q]*(.42+H(0,1.87,Math.min(D[B]-S,_-D[B]))*.7)*(1+1.23*(1-H(0,6,Math.min(D[B]-s,n-D[B]))));g([D[j+1],L,T[F]],[D[j],L,T[F]],[D[j],L,T[F+1]],[D[j+1],L,T[F+1]],[U(j+1,F),U(j,F),U(j,F+1),U(j+1,F+1)],F===1?[.95,1.04,.87]:void 0)}g([S,6.45,-1],[_,6.45,-1],[_,6.45,c(6.45)],[S,6.45,c(6.45)],.79),v(S,_,[[4.68,-.3],[5.16,-.3],[5.16,.135],[4.68,.125]],[.2,.2,.43,.32],P),v(S,_,[[-5.98,-1.62],[-5.29,-1.62],[-5.29,.19],[-5.98,.19]],[.2,.48,.73,.68],P),m([S,4.635,.008],[_,4.635,.008],.094,.035,2170394),m([S,5.097,.58],[_,5.097,.58],.012,.025,2368290);for(const j of[2.83,2.95])m([S,5.01,j],[_,5.01,j],.072,.075,a()<.36?4797226:x);u(S+3,5.024,2.893,.157,.29,.062,w);for(let j=0;j<6;j++){const F=S+a()*d,U=a()*2.49+.43,B=.017+a()*.088;g([F,5.094,U],[F+B,5.094,U],[F+.71*B,5.094,4.85],[F-.029,5.094,4.85],[.42,.4,.14,.12],[1.09,.92,.79])}u(S+1.46,-6.41,5.44,.47,.12,.19,x),m([S,-6.19,6.13],[_,-6.19,6.13],.044,.053,x),m([S,-6.19,5.84],[_,-6.19,5.84],.033,.036,x),u(S+3,-6.19,5.86,.049,.65,.051,w),C%3===1&&(u(S+3,4.993,2.55,.19,.34,.45,4671812),u(S+3,4.884,2.55,.043,.29,.39,7828838),u(S+3,4.864,2.55,.027,.093,.13,y))}for(let C=0;C<=p;C++){const S=s+C*d,_=C===0||C===p,P=_?.48:.272;if(e.course?.box(f(S,-5.61,-1.56),.66,P*2,6.1,t.sample(S).heading,"concrete"),v(S-P,S+P,[[-5.95,-1.56],[-5.3,-1.56],[-5.23,4.55],[-6.04,4.55]],[.3,[.22,.22,.52,.52],.22,.76]),v(S-P,S+P,[[-6.035,3.54],[-5.23,3.54],[-4.07,4.63],[-6.17,4.63]],[.19,.33,.31,.66]),v(S-P,S+P,[[4.09,5.14],[5.115,3.82],[5.115,5.56],[4.09,5.56]],[.16,.16,.17,.19]),v(S-P,S+P,[[-6.2,c(-6.2)-.43],[5.23,c(5.23)-.43],[5.23,c(5.23)+.01],[-6.2,c(-6.2)+.01]],[[.53,.53,.094,.094],.15,.42,.71]),u(S,-6.19,5.89,.063,.63,.055,w),u(S,5.083,1.486,.033,2.5,.053,2959653),u(S,5.006,2.86,.173,.35,.095,x),u(S,5.036,1.09,.127,.34,.162,2630945),u(S-.089,5.036,1.09,.087,.19,.032,13773067),!_)continue;const A=C===0?-1:1,D=S+P*A,L=D+A*6.4;g([L,7.93,-1.2],[D,6.11,-1.2],[D,6.11,c(6.11)],[L,7.93,1.27],.78),g([D,5.1,-1.2],[S,5.1,-1.2],[S,5.1,c(5.1)],[D,5.1,c(5.1)],.54),g([D,6.11,c(6.11)],[D,7.01,c(7.01)],[L,8.85,1.27],[L,7.93,1.27],.91),g([D,5.1,-1.2],[D,7.01,-1.2],[D,7.01,c(7.01)],[D,5.1,c(5.1)],.66),g([D,5.1,c(5.1)],[D,7.01,c(7.01)],[S,7.01,c(7.01)],[S,5.1,c(5.1)],.84),g([D,7.01,-1.2],[L,8.85,-1.2],[L,8.85,1.27],[D,7.01,c(7.01)],.8),g([S,6.45,-1.2],[D,7.01,-1.2],[D,7.01,c(7.01)],[S,6.45,c(6.45)],.8);for(const T of[-1,1]){const R=T*5.586,j=D+A*.083;u(j,R,1.85,.56,2.1,.056,1579545);for(let F=0;F<4;F++){const U=.85+F*.48,B=(q,N)=>f(j+A*.034,R+T*q,N);o.face(B(-.255,U),B(.255,U+.324),B(.255,U+.538),B(-.255,U+.215),F%2?14801596:14274479)}for(const F of[.873,2.838])u(j+.036*A,R,F,.041,.041,.021,x)}}const b=e.texture("/ground/concrete_layers_diff.webp"),k=e.texture("/ground/concrete_layers_nor_gl.webp",!0),M=new Mt({map:b,normalMap:k,vertexColors:!0,normalScale:new mt(.97,.97),roughness:.82,envMapIntensity:.35,side:ct});M.onBeforeCompile=C=>ft(C,e,1.5);const z=new st(dt(i,r,h,l),M);z.name="DN7C • Avalanche gallery",z.castShadow=z.receiveShadow=!0,z.layers.enable(pt),e.put(z,685)}function qi(e){const t=[],o=[],s=[],n=[],a=Array.from({length:10},()=>new _t),i={value:0},r=new _t,h=new _t,l=new Z;e.disturbStream=(m,g)=>{if(i.value=0,h.w=0,m?.waterLoad){const{x,z:w}=m.location,y=e.creek.nearest(x,w);if(y){l.set(0,0,-1).applyQuaternion(m.rotation);const b=Math.max(.2,Math.hypot(l.x,l.z));r.set(x,w,l.x/b,l.z/b),h.set(y.flowX,y.flowZ,b,nt(m.waterLoad*5))}}const v=m?.splashes;if(v)for(let x=v.length-1;x>=0&&i.value<a.length;x--){const w=v[x],y=g-w.at;y<0||y>2.32||a[i.value++].set(w.x+y*w.flowX*.78,w.z+y*w.flowZ*.78,y,w.strength)}};const f=e.creek.rows,c=f.map(()=>[]);e.stones&&rh(e,f,c);const p=new Mt({roughness:.23,metalness:.025,side:ct,vertexColors:!0,envMapIntensity:.46});p.onBeforeCompile=m=>{ft(m,e,.29),Dt(m,e,.71),m.uniforms.spills={value:a},m.uniforms.obstacle={value:r},m.uniforms.channel={value:h},m.uniforms.spillCount=i,m.uniforms.riverField={value:me(e)},Object.assign(m.uniforms,e.shallows?.uniforms||{roadReflection:{value:null},roadMatrix:{value:new Ct},reflectionStrength:{value:0}});const g=`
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
    `;m.vertexShader=g+m.vertexShader.replace("#include <project_vertex>",`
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
    `),m.fragmentShader=g+`
      uniform sampler2D roadReflection;
      uniform mat4 roadMatrix;
      uniform float reflectionStrength;
      uniform sampler2D riverField;
      float riverNoise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        return texture2D(riverField,(i+.5+f*f*(3.-2.*f))/256.).r;
      }
    `+m.fragmentShader.replace("#include <color_fragment>",`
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
      `)},p.defines={USE_UV:1};const d=24,u=e.gorge?174:f.length;for(let m=0;m<f.length;m++){const g=f[m];for(let v=0;v<=d;v++){const x=(v/d*2-1)*(g.radius+.89),w=g.x+g.dx*x,y=g.z+g.dz*x,b=W(w*1.63,y*1.37);let k=nt((W(w*.51,y*.57)-.57)*2.4)*.26,M=0;for(const{offset:C,length:S,w:_}of c[m]){const P=(g.length-S)/_,D=nt((4.1-P)*.227)*nt(P+1.6)*nt(1-Math.abs(x-C)/(_*(1.46+.15*P)));k+=D*(.9+.3*b),M+=D*(.13-.046*P)}k=nt(k);const z=g.y+(b-.5)*(.047+.097*k+.49*g.steep)+M;if(t.push(w,z,y),o.push(Math.max(0,z-e.ground(w,y)),g.steep,k),n.push(x,g.length),m&&v){const C=t.length/3-1;s.push(C-1,C-d-2,C,C,C-d-2,C-d-1)}}if(m%u===0&&m>0||m===f.length-1){const v=dt(t,s,o,n),x=new st(v,p);x.name=e.gorge?"Bicaz • river":"Păltiniș • stream",x.receiveShadow=!0,e.put(x,e.gorge?324:145),t.splice(0,t.length-(d+1)*3),o.splice(0,o.length-(d+1)*3),n.splice(0,n.length-(d+1)*2),s.length=0}}}function rh(e,t,o){const s=yo(e,3),n={...e,creek:null},a=[4,6,8].map(r=>new Jt(n,Ho(e.stones[r]),s,76,42,!0)),i=et(408);for(let r=0;r<t.length;r++){const h=t[r];for(let l=0;l<4;l++){const f=(i()-.5)*1.95,c=(l===1?f:Math.sign(f)*(.73+i()*.55))*h.radius,p=.09+Math.pow(i(),2.03)*(l===1?1.18:l===2?.35:.81),d=h.x+h.dx*c,u=h.z+h.dz*c,m=e.ground(d,u);if(m>h.y+1.57||e.nearest(d,u).d<Ni(e)+p)continue;const g=Q(13355183,.46+.6*i()),v=a[Math.floor(i()*3)],x=i()*.12,w=i()*6.28,y=p*(.58+i()*.48);if(v.add(d,m-.07*p,u,x,w,0,p,y,p*(.6+i()*.77),g),m+y>h.y-.09&&m<h.y+.24)for(let b=Math.max(0,r-1);b<Math.min(t.length,r+5);b++)o[b].push({offset:c,length:h.length,w:.06+p*.87})}}for(const r of a)r.finish()}const Ni=e=>e.track.width*.5+1.19;function ch(e){const{track:t,details:o}=e,[s,n]=t.bridge,a=Ni(e),i=et(3159);ai(e,a+.21,t.width*.5+.478,.158,.57);const r={},h=[],l=[],f=[],c=[],p=(w,y,b)=>X(t.sample(w),y,b),d=(w,y,b,k,M,z,C)=>o.box(p(w,y,b),k,M,z,t.sample(w).heading,C);function u(w,y,b,k,M,z=.9,C=.67){const S=[w,y,b,k].map(R=>p(...R)),_=h.length/3,P=2+i()*1.76,A=i(),D=i(),L=S[0].distanceTo(S[1])/P,T=S[0].distanceTo(S[3])/P;for(let R=0;R<4;R++){const j=S[R],F=Q(M,(R>1?z:C)*(.84+.31*i()));h.push(j.x,j.y,j.z),l.push(F.r,F.g,F.b),f.push(A+(R===1||R===2?L:0),D+(R>1?T:0))}c.push(_,_+1,_+2,_,_+2,_+3)}function m(w,y,b,k,M,z,C=16774367){const S=[[w,b],[y,b],[y,k],[w,k]];for(let _=0;_<4;_++){const P=S[_],A=S[(_+1)%4];u([...P,M],[...A,M],[...A,z],[...P,z],C,1.04,.59)}u(...S.map(_=>[..._,z]),C,1.08,1.06),u(...S.map(_=>[..._,M]),C,.49,.43)}const g=t.width*.5;m(s-1,n+1,-a-.21,a+.21,-.57,-.077);for(const w of[s-1.11,n+1.11]){m(w-1.5,w+1.5,-a-.48,a+.48,-7,-.32,13287851);for(const y of[-1,1]){const b=y*a;e.course?.box(p(w,b,-.38),.58,.76,1.53,t.sample(w).heading,"concrete"),m(w-.38,w+.38,b-.29,b+.29,-.38,1.08,16776434),m(w-.45,w+.45,b-.32,b+.32,1.078,1.153,12040366);const k=w+(w<s?-.395:.395),M=t.sample(w).heading;d(k,b,.627,.452,.831,.026,16181723);for(let z=0;z<3;z++){const C=.257+z*.245,S=k+(w<s?-.019:.019),_=p(S,b-.217*y,C),P=p(S,b+.217*y,C+.186),A=new Z(0,.114,0);o.face(_,P,P.clone().add(A),_.clone().add(A),11478037)}o.box(p(w,b,1.249),.145,.192,.085,M,3681831),d(w-.047,b,1.249,.121,.137,.025,y>0?14956306:16248279)}}for(const w of[-1,1]){const y=w*a;for(let b=0;b<10;b++){const k=s-1+b*2;m(k,k+1.986,w*(g+.49),w*(a+.183),-.12,.158,b%3?16774636:14803667);for(let C=0;C<2;C++){const S=k+C,_=C?3553590:14275518;u([S,w*(g+.478),-.029],[S+.986,w*(g+.478),-.029],[S+.986,w*(g+.478),.153],[S,w*(g+.478),.153],_,1.36,.98)}if(b){const C=k,S=h.length,_=e.course?.box(p(C,y,.158),.17,.166,.92,t.sample(C).heading,"concrete",74,11900);_&&(_.railFace=2),m(C-.083,C+.083,y-.085,y+.085,.158,1.014),qe(r,_,S,h.length),o.active=_,d(C,y,1.046,.202,.064,.21,6906964),d(C,y,.178,.24,.046,.251,6644562),b%2===0&&d(C,y-w*.096,.835,.035,.126,.069,w>0?14300193:15720143)}const M=k+(b?.083:.27),z=k+2-(b===9?.27:.083);o.active=e.course?.panel(p(M,y,.224),p(z,y,.224),.85,52,7300,"steel"),o.active&&(o.active.railFace=3);for(let C=1;C<=6;C++){const S=k+C*.292;d(S,y,.634,.026,.813,.031,i()<.25?7951410:5658951)}for(const C of[.271,.785,1.043])o.beam(p(M,y,C),p(z,y,C),C>1?.132:.071,C>1?.081:.054,C>1?8666413:7623236),o.beam(p(M,y,C+.035),p(z,y,C+.035),.076,.016,10714713);o.active=null}for(const b of[1.32,a-.66]){const k=w*b;o.beam(p(s,k,-.8),p(n,k,-.8),.079,.77,4669494);for(const M of[-.57,-1.16])o.beam(p(s,k,M),p(n,k,M),.34,.086,5983035)}}const v=new Mt({map:e.texture("/ground/concrete_layers_diff.webp"),normalMap:e.texture("/ground/concrete_layers_nor_gl.webp",!0),vertexColors:!0,side:ct,roughness:.72,envMapIntensity:.35});v.onBeforeCompile=w=>ft(w,e,1.34);const x=new st(dt(h,c,l,f),v);Ue(x,r),x.name="Păltiniș • bridge",x.castShadow=x.receiveShadow=!0,x.layers.enable(pt),e.put(x,172),qi(e)}function Ii(e,t){const o=new Mt({roughness:.27,metalness:.012,vertexColors:!0,side:ct,transparent:t,depthWrite:!t,envMapIntensity:.61});return o.forceSinglePass=!0,o.defines={USE_UV:1},o.onBeforeCompile=s=>{ft(s,e,.71),s.uniforms.flowNoise={value:me(e)},s.fragmentShader=`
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
      `)},o.customProgramCacheKey=()=>t?"braided falls":"mountain water",o}function lh(e){const{rows:t,pools:o,project:s}=e.cascade,n=[],a=[],i=[],r=[],h=21;let l=-1;for(const c of t){const{u:p,y:d,v:u,grade:m,time:g,width:v,length:x}=c;if(Math.abs(p)<5.36){l=-1;continue}const w=n.length/3,y=H(.12,1,m),b=o.reduce((k,M)=>Math.max(k,1-H(.2,2.18,Math.abs(M.u-p))),0);for(let k=0;k<=h;k++){const M=2*k/h-1,z=1-Math.abs(M),C=W(M*3.1+3.46,x*.57),S=W(M*12.18,x*2.54),_=1-H(.65,1,Math.abs(M)),P=W(.88*M+1.34,.83*x),A=y*(.27*(P-.5)+.081*Math.sin(.82*x+M)),D=s(p-((C-.45)*.41+.3*(P-.33))*y,u+M*(v+.44)+A,d),L=(C-.38)*.33+(S-.5)*.136-.39*(1-_);n.push(D.x,D.y+L,D.z),a.push(M*2.42+A*.28,g);const T=nt(.196+.31*y+.42*C+.92*b+.051*S);if(i.push(y,T,H(0,.31,z)),k&&l>=0){const R=l+k,j=w+k;r.push(R-1,R,j-1,R,j,j-1)}}l=w}const f=new st(dt(n,r,i,a),Ii(e,!1));f.name="Alpine torrent",f.receiveShadow=!0,f.layers.enable(pt),e.put(f,431)}function fh(e){const{project:t,profile:o}=e.cascade,s=et(83759),n=[],a=[],i=[],r=[];for(const[l,f]of[[11.75,13.71],[19.64,21.97],[29.99,34.02],[41.81,46.84]]){const c=o(f),p=o(l),d=c.y-p.y,u=Math.sqrt(2*d/9.81);for(let m=0;m<23;m++){const g=.81*(m/11-1)+.079*Math.sin(1.13*m+l)+.038*(s()-.5),v=(s()-.5)*.84,x=.011+.095*s()**1.4,w=.085+1.18*s();for(let y=0;y<=32;y++){const b=y/32,k=4*b*(1-b),M=f-(f-l+w)*b-.14*k*Math.cos(4*m),z=c.v+(p.v-c.v)*b+.22*Math.sin(b*5+m)*k,C=(c.width*(1-b)+p.width*b)*(1+.17*Math.sin(m+b*4)),S=c.y-(d+.17)*b*b+.13,_=n.length/3;for(const P of[-1,0,1]){const A=g*C+v*b+P*x*(1+.9*b+.29*Math.sin(y*2.47+m)),D=t(M+.054*Math.sin(.53*y+m+P),z+A,S);if(n.push(...D),i.push(m*1.71+A*2.58,b*u),a.push(.93,1,(P===0?1:.016)*H(-.1,.08,b)*(1-H(.93,1,b))),y&&P>-1){const L=_+P+1;r.push(L-4,L-3,L-1,L-3,L,L-1)}}}}}const h=new st(dt(n,r,a,i),Ii(e,!0));h.name="White water",h.renderOrder=1,e.put(h,325)}function hh(e){const{pools:t,project:o}=e.cascade,s=et(71048),n=[],a=[],i=[],r=[],h=[];for(const p of t)for(let d=0;d<512;d++){const u=(s()-.5)*p.width*1.64,m=o(p.u-.4*s(),p.v+u,p.y+.13),g=o(p.u-1.6*s(),p.v+u+(s()-.5)*3.9,p.y+.66+3.68*s()).sub(m),v=s(),x=d<41,w=x?.52+.81*s():.009+.044*s()**2,y=x?1.46+.47*s():.42+.69*s(),b=n.length/3;for(const[k,M]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(...m),a.push(k,M),r.push(...g),h.push(v,w,y);i.push(b,b+1,b+2,b,b+2,b+3)}const l=dt(n,i,null,a);l.setAttribute("eject",new yt(r,3)),l.setAttribute("parcel",new yt(h,3)),l.boundingSphere.radius+=6;const f=new At({transparent:!0,depthWrite:!1,uniforms:{clock:e.lampUniforms.rainClock},vertexShader:`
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
    `}),c=new st(l,f);c.name="Spindrift",c.renderOrder=2,e.put(c,154)}function dh(e){const{project:t,profile:o}=e.cascade,s=et(131),n=yo(e,2),a=yo(e,3);for(const h of[n,a])h.roughness=.45,h.envMapIntensity=.56;const i=[2,3,5,7].map(h=>new Jt({...e,cascade:null},Ho(e.stones[h]),h===2?n:a,h===2?285:148,115,!0));function r(h,l,f,c){const p=o(h);!c&&p.grade>.85&&(l=Math.sign(l)*Math.max(Math.abs(l),p.width+.46+f*1.09));const d=t(h,p.v+l,p.y);if(e.nearest(d.x,d.z).d<e.track.width*.5+1.4+f*1.35)return;const m=e.ground(d.x,d.z),g=c?Math.max(.15,d.y-m+f*(.21+.53*s())):f*(.53+.67*s());if(c&&g>f*2.35)return;const v=f*(.72+.42*s()),x=Q(c?12635344:14278366,.31+.66*s()),w=f>1.17?0:1+Math.floor(s()*3),y=c?m:m-g*.27;i[w].add(d.x,y,d.z,.63*s()-.29,at*s(),.81*s()-.42,f,g,v,x)}for(const h of[-1,1]){for(let l=6.9;l<69;l+=.18+s()*1.08){const f=.21+1.99*s()**1.69;r(l,h*(o(l).width+f*.81+.84*s()-.45),f,!1)}for(let l=9;l<67;l+=.92+2.01*s())o(l).grade<.75&&r(l,h*(.06+s()*.94)*o(l).width,.38+.92*s(),!0)}for(const[h,l,f]of[[11.75,2.89,1.14],[11.28,3.21,1.33],[12.15,3.46,1.28],[12.42,3.61,1.66],[12.01,4.52,1.79],[11.94,-3.18,1.13],[12.55,-3.25,1.32],[12.78,-3.78,1.54],[13.46,-3.14,1.23],[13.26,4.05,1.35],[13.96,2.73,1.44]])r(h,l,f,!1);for(const h of i)h.finish()}function uh(e){const{project:t,frame:o}=e.cascade,s=(n,a,i,r,h,l,f)=>e.details.box(t(n,a,i),r,h,l,o.heading,f);for(const n of[1,-1]){s(n*5.58,0,-.31,1.08,.67,6.17,5328712),s(n*5.63,0,.026,1.09,.135,6.24,9933959),s(n*5.69,0,-1.34,.33,1.89,3.8,1975076);for(const a of[-1,1])s(n*6.02,1.59*a,-1.32,1.32,2.77,.57,6842206),s(n*6.06,1.59*a,.097,1.46,.12,.66,9210238)}}function ph(e){e.stones&&dh(e),uh(e),lh(e),fh(e),hh(e)}let Js;async function mh(){return Js||(Js=In(await Ve("/topography/wood.bin","Missing woodland scans"))),Js}function gh(){const t=new Uint8Array(262144),o=et(237);for(let n=0;n<256;n++)for(let a=0;a<256;a++){const i=2*n/256-1,r=2*a/256-1,h=Math.hypot(i,r),l=Math.hypot(i+.096,r-.131)+.046*W(4*i,3*r),f=Math.sin(134*l+Math.sin(17*l+Math.cos(7*l)*.46)),c=h>.92+.045*W(7*i,7*r),p=.79+.32*o()+.21*W(i*28,r*1.3)+.21*W(i*2,r*4)-.19*Math.max(0,f)**3-.084*(Math.cos(14*l)+1),d=l>.2&&Math.sin(Math.atan2(r-.131,i+.096)*8+l*.18)>.999,u=nt(p*(d?.53:1)*(c?.38:1),.2,1.3),m=l>.74?1.12:1;t.set([Math.min(255,176*m*u),132*m*u,94*m*u,255],(n+a*256)*4)}const s=new Ot(t,256,256);return s.colorSpace=Yt,s.generateMipmaps=!0,s.magFilter=Pt,s.minFilter=ie,s.needsUpdate=!0,s}function xh(e){const t=et(7241),o=new gt({map:e.texture("/ground/fir_tree_01_bark_diff.webp"),side:ct}),s=new gt({map:gh(),side:ct});for(const f of[o,s])f.onBeforeCompile=c=>ft(c,e,1.15);const n=new Bo(.955,1,1,13,2,!0),{uv:a}=n.attributes;for(let f=0;f<a.count;f++)a.setY(f,a.getY(f)*3.49);const i={...e,plots:null},r=new Jt(i,n,o,117,65,!0),h=new Jt(i,new Rr(1,13),s,117,65),l=new Z;for(const f of e.plots.sites){if(f.kind!=="stack")continue;const{x:c,y:p,z:d,heading:u,u:m,v:g,side:v,s:x}=f,w=Math.sign(v),y=.133+t()*.053,b=Math.floor(3.1+t()*3.32),k=Math.floor(1.37/y),M=3.54+t()*.76;e.course?.box(f,2*k*y,M+.03,.17+b*y*1.67,u,"timber");for(const C of[-1,1]){const S=C*M*.33;e.details.box([c-g*S,p+.059,d+m*S],2*k*y+.28,.164,.142,u,5389871);const _=k*y+.05;for(const P of[-_,_]){const A=new Z(c+m*P-g*S,p-.08,d+g*P+m*S),D=A.clone().add(new Z(.076*m*Math.sign(P),.81+t()*.37,.076*g*Math.sign(P)));e.details.beam(A,D,.115,.126,7886138)}}const z=[];for(let C=0;C<b;C++){const S=k-C;for(let _=0;_<S;_++){const P=(_-.5*(S-1))*y*1.97,A=M+t()*.32-.11,D=y*(.984+.055*t()),L=(t()-.47)*.34,T=.133+D+C*y*1.67,R=t()*at;l.set(c+m*P-g*L,p+T,d+g*P+m*L);const j=.81+.96*t()+.13*C;r.add(l.x,l.y,l.z,Math.PI*.5,-u,R,D,A,D,Q(13350291,j));for(const F of[-1,1]){const U=l.x-g*F*A*.5005,B=l.z+m*F*A*.5005,q=y*(F<0?.973:.935),N=(.63+.59*t())*(C===0?.8:1);h.add(U,l.y,B,0,-u+(F<0?Math.PI:0),R,q,q,1,Q(14866118,N)),F>0&&t()<.104&&z.push([U-g*.005,l.y,B+m*.005])}}}for(const C of z)e.details.box(C,.068,.025,.016,u,x%2?9907478:13289120);if(x%3===0)for(let C=0;C<2;C++){const S=(k*y+.37+.28*C)*w,_=c+m*S,P=d+g*S,A=e.ground(_,P)+y*.8;r.add(_,A,P,Math.PI*.5,-u+.065*C,t()*at,y*.79,3.8,y*.79,Q(15320485));for(const D of[-1,1])h.add(_+D*1.901*Math.sin(-u+.065*C),A,P+D*1.901*Math.cos(-u+.065*C),0,-u+.065*C,0,y*.76,y*.76,1,Q(14796460))}}r.finish(),h.finish()}function vh(e){const o=[["/ground/tree_stump_01_diff.webp","/ground/tree_stump_01_nor_gl.webp"],["/ground/dead_tree_trunk_02_diff.webp","/ground/dead_tree_trunk_02_nor_gl.webp"]].map(([i,r],h)=>{const l=e.texture(i),f=e.texture(r,!0);l.flipY=f.flipY=!1;const c=new Mt({map:l,normalMap:f,vertexColors:!0,normalScale:new mt(.97,.97),roughness:.67,envMapIntensity:.35});c.onBeforeCompile=d=>ft(d,e,.71);const p=Ho(e.wood[h]);return new Jt(e,p,c,72,48,!0)}),s=et(8141),{track:n}=e,a=[116,344,625,969,1212,1501,1837,2104,2280,2501,2637,2961,3068];for(let i=5;i<n.length;i+=1.75+2.71*s()){const r=a.some(f=>Math.abs(i-f)<31);if(!r&&s()>.44)continue;const h=n.sample(i),l=s()<.5?-1:1;for(let f=0;f<(r?3:1);f++){const c=.59+.71*s(),p=s()<(r?.18:.53),d=n.width*.5+1.91+s()**1.45*12+(p?2.36:0),u=X(h,d*l,0,4*s()-2);if(e.plots.clear(u.x,u.z,p?1.86*c:.41*c)||e.nearest(u.x,u.z).d<n.width*.5+1.25+(p?2.3:.7)*c)continue;const m=e.ground(u.x,u.z),g=p?1:0,v=e.wood[g],x=p?-h.heading+Math.PI*.5+(s()-.5)*1.13:s()*at,[w,y,b]=v.extent.map(k=>k*c/2e3);o[g].add(u.x,m+(p?.102:.043)*c,u.z,0,x,0,w,y,b,Q(s()<.48?13952435:16379604,.62+.64*s()),1)}}for(const i of o)i.finish()}function bh(e){xh(e),e.wood&&vh(e)}function yh(e){for(const t of e.control?.bays||[])t.awning&&(t.awning==="double"?(tn(e,t,-2.14,-.043,13287843,9848882),tn(e,t,1.66,.018,14145222,4214622)):tn(e,t,.48,-.115,15131091,6976104))}function tn(e,t,o,s,n,a){const i=e.details,r=et(t.s*125+Math.round(100*o)),h=X(t,9.23,0,o);h.y=e.ground(h.x,h.z);const l=t.heading+s,f={...h,heading:l},c=(b,k,M)=>X(f,b,k,M),p=(b,k)=>{const M=c(b,0,k);return M.y=e.ground(M.x,M.z)-.036,M},d=1.49+.12*r(),u=2.24+.084*r(),m=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,k])=>c(d*b,u,d*k)),g=c(.058,3.187+.23*r(),-.046),v=8486520;i.active=e.course?.box(h,2*d,2*d,g.y-h.y,l,"sign",38,828);for(const[b,k]of m.entries()){const M=m[(b+1)%4],z=k.clone().lerp(h,.043),C=p((b===0||b===3?-1:1)*d*.956,(b<2?-1:1)*d*.956);i.beam(C,z,.053,.054,v),i.box(C,.145,.154,.145,l,4736065),i.beam(k,M,.054,.084,v),i.beam(k,g,.049,.051,v);const S=k.clone().lerp(C,.238);i.beam(S,k.clone().lerp(M,.154),.037,.041,v),i.beam(S,k.clone().lerp(m[(b+3)%4],.154),.037,.041,v);const _=.873+.098*r(),P=(L,T)=>{const R=L.clone();return R.y-=T,R},A=21;let D;for(let L=0;L<=A;L++){const T=L/A,R=4*T*(1-T),j=R*(.046+.014*Math.sin(37*T+b*7)+.008*Math.sin(115*T)),F=P(k.clone().lerp(M,T),j*.8),U=P(F.clone().lerp(g,.51),.111*R+j),B=P(F,.22+.013*Math.sin(L*1.77)),q=P(B,.064);if(D){const N=Q(n,_+.062*Math.sin(L*2.39));i.face(D.mid,U,g,null,N),i.face(D.hem,F,U,D.mid,N),i.face(D.edge,B,F,D.hem,N.multiplyScalar(.893)),i.face(D.fold,q,B,D.edge,a)}D={hem:F,mid:U,edge:B,fold:q}}i.beam(k,g,.023,.025,a)}i.active=null;const x=p(-.7,0),w=x.y+.835,y=(b,k,M)=>{const z=c(b,0,M);return z.y=w+k,z};i.active=e.course?.box(x,.78,2.1,1.16,l,"wood",27,524),i.box(y(-.7,0,0),.78,.084,2.1,l,7755315);for(const b of[-.84,.84])for(const k of[-1,1])i.beam(p(-.7-k*.32,b),y(-.7+k*.27,0,b),.075,.064,6047796);for(const b of[-.51,.21]){i.box(y(-.73,.135,b),.56,.161,.638,l,6373926);for(const k of[.11,.213])i.box(y(-1.02,k,b),.037,.067,.65,l,11768669);for(let k=0;k<4;k++){const M=b+.147*(k-1.5),z=.125+.092*r();i.box(y(-.794,.214+z*.5,M),.119,z,.118,l,k===1?6829338:10440475),i.box(y(-.794,.219+z,M),.12,.025,.119,l,11965777),i.box(y(-.855,.228+z*.48,M),.008,.063,.078,l,14339227)}}i.box(y(-.59,.281,.781),.156,.473,.155,l,a),i.box(y(-.59,.552,.781),.133,.075,.133,l,12104613),i.active=null}function wh(e){const{track:t}=e;t.layby?t.dress?.(e):(X1(e),t.gallery&&!e.gorge&&ih(e),e.cascade&&ph(e),e.alpine&&yh(e),e.gorge?(w1(e),C1(e),b1(e),Xl(e),qi(e)):t.bridge&&ch(e),t.bridge&&e.forest&&bh(e),ah(e),e.steppe&&(x1(e),r1(e),f1(e)))}const Vi=[[167,1,3],[544,1,5],[808,-1,3],[1414,1,3],[1812,-1,4],[2191,1,4],[2440,1,3],[2602,1,4,"ivory"],[2880,1,5,"double"],[3111,1,4]],Mh={circunvalar:[[46,1,4],[178,1,3],[352,-1,3],[590,1,4],[826,-1,5],[978,1,3],[1290,-1,3],[1552,1,4],[1830,-1,3],[2061,1,4],[2410,-1,3],[2676,1,4],[2925,-1,4],[3175,1,4],[-109,1,4]],balea:Vi.map(([e,t,o])=>[e,t,o]),santa:[[61,1,3],[218,-1,2],[403,-1,3],[678,-1,4],[963,-1,3],[1102,1,4],[1330,-1,3],[1570,-1,2],[1789,1,4],[2006,-1,3],[2288,1,4],[2583,-1,3],[2669,-1,4],[2875,1,4],[3053,1,4],[-109,-1,3]],bicaz:[[129,1,4],[252,-1,3],[561,1,4],[704,1,3],[828,-1,5],[910,1,3],[1117,-1,4],[1323,-1,5],[1571,-1,3],[2007,1,4],[2610,1,3],[2896,1,4]],dobrogea:[[63,-1,4],[223,1,3],[460,-1,2],[591,-1,5],[926,1,5],[1148,1,2],[1336,-1,3],[1501,1,4],[1664,-1,3],[1887,1,4],[2219,1,4],[2372,-1,5],[2746,-1,3],[3221,1,4],[-109,-1,3]],apuseni:[[39,1,3],[148,-1,4],[229,1,3],[445,1,4],[574,-1,4],[765,1,5],[1134,-1,3],[1283,1,3],[1473,-1,4],[1794,1,5],[1922,-1,2],[2139,1,4],[2402,-1,4],[2689,-1,3],[2893,1,4],[3015,1,3],[3169,1,4],[3307,-1,5],[-117,1,3]]};function kh(e){const t=et(e.length+77),o=[];for(let s=60+80*t();s<e.length-150;s+=190+150*t()){const n=e.notes.find(i=>i.s>s-70&&i.s<s+70),a=n?n.dir==="right"?-1:1:t()<.5?-1:1;o.push([Math.round(n?n.s-6:s),a,3+Math.floor(t()*2.4)])}return[...o,[-109,1,4]]}const Sa=.655,ye=25,_a=12,Ei=(e,t)=>(e.x-t.x)**2+(e.z-t.z)**2,zh=[-1,1,ye,-ye,ye-1,ye+1,-ye-1,-ye+1];function Ca(e,t,o,s,n=.47){const a=e.near(t,o);if(!a)return!1;for(const i of a){if(i.y+i.h<s+.076||i.y>s+1.79)continue;const r=t-i.x,h=o-i.z;if(i.radius){if(r*r+h*h<(i.radius+n)**2)return!0}else if(Math.abs(r*i.co+h*i.si)<i.a+n&&Math.abs(h*i.co-r*i.si)<i.b+n)return!0}return!1}function Sh(e,t,o,s){const n=t.ground,a=new Array(ye*_a);for(let i=0;i<ye;i++){const r=(i-12)*Sa,h=e.edge?.(o+r,s)??e.width*.5,l=e.sample(o+r),f=Math.cos(l.heading),c=Math.sin(l.heading);for(let p=0;p<_a;p++){const d=h+2.285+p*Sa;if(1-s*l.curvature*d<.62)continue;const u=l.x+s*f*d,m=l.z+s*c*d,g=n(u,m);if(t.traffic?.(u,m)||!Number.isFinite(g)||g<l.y-1.6||g>l.y+5||Ca(t,u,m,g))continue;const v=(n(u+.216,m)-n(u-.216,m))/.432,x=(n(u,m+.216)-n(u,m-.216))/.432,w=Math.hypot(v,x);if(w>.68)continue;const y=i+ye*p;a[y]={i,j:p,n:y,x:u,y:g,z:m,slope:w,sx:v,sz:x,links:[]}}}for(const i of a)if(i)for(const r of zh){const h=a[i.n+r];if(!h||Math.abs(h.i-i.i)>1||Math.abs(h.y-i.y)>.414)continue;const l=Ei(i,h);if(l>1.55||Math.abs(i.y-h.y)>.61*Math.sqrt(l))continue;const f=(i.x+h.x)*.5,c=(i.z+h.z)*.5,p=(i.y+h.y)*.5;Math.abs(n(f,c)-p)>.179||Ca(t,f,c,p,.345)||i.links.push(h.n)}return a}function _h(e,t){if(t.room!==void 0)return t.room;let o=0;const s=[t],n=new Set([t.n]),a=[0];for(let i=0;i<s.length;i++){const r=s[i],h=r.x-t.x,l=r.z-t.z;if(h*h+l*l>4.67**2){for(let f=0;f<12;f++)Math.abs(h*Math.cos(f*Math.PI/12)+l*Math.sin(f*Math.PI/12))>4.67&&(o|=1<<f);if(o===4095)return t.room=!0}if(!(a[i]>=10))for(const f of r.links)n.has(f)||(n.add(f),s.push(e[f]),a.push(a[i]+1))}return t.room=!1}function Ch(e,t,o,s,n,a,i){const r=Sh(e,t,o,s),h=et(a),l=[],f=r.filter(p=>p&&p.j<=4&&p.slope<.51&&p.links.length>=3&&Math.abs(p.i-12)<10),c=e.sample(o);for(let p=0;p<n;p++){const d=12+(p-(n-1)*.5)*1.76,u=h()*1.97;let m=1/0,g;for(const v of f){const x=(v.i-d)**2+(v.j-u)**2*1.7+v.slope*3.25+h()*.78;x>=m||l.some(w=>Ei(v,w)<.868**2)||_h(r,v)&&(g=v,m=x)}if(!g||m>46)break;l.push(g)}return{s:o,side:s,nodes:r,homes:l,seed:a,desk:i,x:c.x,z:c.z,y:c.y,ox:s*Math.cos(c.heading),oz:s*Math.sin(c.heading)}}function Ph(e,t){const o=e.id==="balea"?1:-1,s=[[4.8,1,3,"start"],[14.8,o,3],...Mh[e.id]||(e.andes?kh(e):[]),[-10,1,4],[e.length+6.6,o,3,"finish"]],n=[],a=[];for(const[i,r,h,l]of s){const f=i<0?e.length+i:i,c=e.length*8147+(f+41)*57+r*26819;let p;for(const u of l?[0,1.6,-1.6]:[0,6,-6,12,-12,21,-21]){const m=Ch(e,t,f+u,r,h,c,l);if((!p||m.homes.length>p.homes.length)&&(p=m),p.homes.length===h)break}if(p.homes.length<(l?1:2))continue;p.ids=[];const d=et(c+27003);for(let u=0;u<p.homes.length;u++){const m=p.homes[u],g=a.length;p.ids.push(g),a.push({id:g,group:n.length,home:m.n,seed:Math.floor(d()*1e8),yaw:Math.atan2(-p.ox,-p.oz)+r*(.4+d()*.44),role:l&&u===0?l:u===1&&d()<.52?"camera":d()<.48?"wave":"watch",step:d(),pace:4.29+1.44*d(),late:.052+.117*d()})}n.push(p)}return{groups:n,people:a}}function Dh(e){const t=e.survey&&!e.alpine,o=t?new xo(e.loader).load(e.steppe?"/env/steppe-sky.webp":"/env/meadow-sky.webp"):e.survey?null:new xo(e.loader).load("/env/ridges.webp");o&&(o.wrapS=te,t||(o.colorSpace=Yt));const s=new At({defines:e.survey?{OPEN_SKY:1}:{},uniforms:{landscape:{value:o},capture:{value:0},breeze:e.lampUniforms.rainClock,skyLight:{value:e.scene.environment},skySun:{value:new Z(...Je(e.track)).normalize()},opening:{value:0},night:{value:e.climate.night?1:0},dusk:{value:e.climate.sunAt?1:0},overcast:{value:e.climate.overcast||0},haze:{value:e.scene.fog.color},altitude:{value:e.alpine?.039:.078},climate:{value:e.alpine?.65:e.forest?.84:.08},axis:{value:e.alpine?.19:.25},daylight:{value:e.alpine?0:e.forest?.5:1}},vertexShader:`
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
    `,side:Cn,depthWrite:!1,depthTest:!0,toneMapped:!1});e.survey&&!e.alpine&&(s.defines.PLATEAU=1),e.forest&&!e.track.layby&&(s.defines.FOREST_SUN=1,e.updateSky=()=>{s.uniforms.opening.value=e.climate.opening||0});const n=new st(new si(1,32,18),s);n.layers.enable(pt),e.captureSky=a=>{s.uniforms.capture.value=a?1:0},n.frustumCulled=!1,n.renderOrder=900,e.group.add(n)}function Wi(e,t,o){if(e.stand)return e.stand(t,o);const s=Math.floor(t/10+320),n=Math.floor((o+864)/10+320);if(s<0||s>=640||n<0||n>=640)return W(t*.002,o*.003);const a=2*(s+n*640),i=e.land[a]/255,r=e.land[a+1]/255;return H(.67,.84,i)*(1-H(.34,.47,r))}const Fs=`
  uniform sampler2D heathNoise,localLand;
  float pastureNoise(vec2 p){
    vec2 k=floor(p),f=fract(p);
    return texture2D(heathNoise,(k+.5+f*f*(3.-2.*f))/256.).r;
  }
  float meadowLum(vec3 c){return dot(c,vec3(.25,.62,.13));}
`,Ah=Fs+`
  uniform sampler2D pastureDetail,cutHay,hayN,laneBase,laneDetail;
  varying vec4 vYard;
`,Oi=`
  vec3 hill=cameraPosition-vViewPosition*mat3(viewMatrix);
  float away=length(vViewPosition);
  vec2 ground=hill.xz;
  float basin=pastureNoise(ground*.004+17.1);
  float big=pastureNoise(ground*.018+basin*.87);
  float hedge=pastureNoise(ground*.081+1.31*big);
  float clump=pastureNoise(ground*.55+hedge*1.6);
  float tuft=pastureNoise(ground*2.88+clump*.9);
  vec2 mid=ground+vec2(basin,big)*4.+vec2(0.,864.);
  vec2 field=mat2(.91,.42,-.42,.91)*mid;
  field+=vec2(.21*hill.y+18.*basin+.8*hedge,big*4.);
  vec2 plot=field/vec2(32.,107.);
  plot.y+=.4*pastureNoise(vec2(floor(plot.x),1.3));
  vec2 number=floor(plot);
  vec2 edge=abs(fract(plot)-.5);
  float speck=texture2D(heathNoise,(number+.5)/256.).r;
  float mow=texture2D(heathNoise,(number.yx+53.5)/256.).r;
  float headland=1.-smoothstep(.45,.504,max(edge.x,edge.y));
  // Satellite vegetation and light response are sampled in the exact
  // orientation of the elevation survey.
  float inside=1.-smoothstep(2920.,3195.,max(abs(mid.x),abs(mid.y)));
  vec2 land=texture2D(localLand,.5+mid/6400.).rg;
  float dominant=smoothstep(.67,.84,land.r)*(1.-smoothstep(.34,.47,land.g));
  float trees=mix(smoothstep(.27,.58,basin),dominant,inside)*smoothstep(79.,198.,away);
  float young=smoothstep(.5,.8,land.r);
  float sunDried=smoothstep(.29,.72,land.g-.08*young);
  float mown=smoothstep(.28,.74,speck+.26*big+.14*clump-.17*young-.12);
  float harvest=smoothstep(.32,.83,mix(.56*mown+.27*basin+.38*hedge-.13,
       .82*sunDried+.33*big-.06,smoothstep(78.,260.,away)));
  harvest=mix(.43,harvest,.29+.65*headland);
  float rangeFade=1.-smoothstep(85.,420.,away);
  float stems=sin((field.x+(mow-.5)*field.y*.29+.08*hedge)*2.12);
  float stubble=pow(max(0.,stems),6.)-pow(max(0.,-stems),4.);
  float blades=clamp(.61+.29*hedge+.31*clump+.23*tuft,.61,1.49);
  float groundTone=.71+.49*big+.21*sunDried;
  vec3 newGrass=mix(vec3(.052,.073,.018),vec3(.127,.154,.034),clump+.18*young);
  vec3 oldGrass=mix(vec3(.112,.097,.022),vec3(.266,.193,.068),.61*hedge+.48*big);
  vec3 cropColor=mix(newGrass,oldGrass,harvest);
  cropColor*=mix(.89,1.13,mow)*(.98+.142*stubble*harvest*rangeFade);
  cropColor*=blades*groundTone;
  vec3 forest=mix(vec3(.024,.038,.019),vec3(.061,.076,.026),big);
  forest*=.23+.72*hedge+.46*tuft+.53*clump;
  vec3 grass=mix(cropColor,forest,trees);
`,Th=Oi+`
  vec2 twist=mat2(.66,.75,-.75,.66)*ground;
  vec2 local=ground/2.63+vec2(hedge,clump)*.04;
  vec2 hayUV=twist/3.89+vec2(clump,hedge)*.052;
  vec3 lush=texture2D(map,local).rgb;
  vec3 hay=texture2D(cutHay,hayUV).rgb;
  vec3 crop=texture2D(pastureDetail,vMapUv*1.35).rgb;
  float detail=clamp(.38*meadowLum(lush)*5.8+.51*meadowLum(hay)*3.2+.63*meadowLum(crop)*7.,.34,2.4);
  grass*=mix(1.,detail,rangeFade*.69);
  float pebbles=smoothstep(.38,.93,vColor.r+.27*hedge-.12);
  grass=mix(grass,vec3(.115,.101,.079)*blades*detail,pebbles);
  // Two worn strips lead through each gate. The brighter centre and
  // disconnected outer fringe share a single, gently eroded gravel bed.
  float drift=.16*(tuft-.5)+.19*(clump-.5);
  float distanceAcross=abs(vYard.x+drift);
  float wheel=1.-smoothstep(.085,.42,abs(distanceAcross-.71));
  float yard=vYard.z*.91;
  float dirt=clamp(max(yard,vYard.y*(.55+.47*wheel))+.29*(tuft-.49)+.39*(clump-.48),0.,1.);
  float erosion=smoothstep(.15,.83,dirt)*smoothstep(.09,.49,max(vYard.y,vYard.z));
  vec2 lane=hill.xz*.431+clump*.017;
  vec3 stone=texture2D(laneBase,lane).rgb*vec3(1.11,1.09,1.04);
  stone*=.86+wheel*.31+.17*hedge;
  diffuseColor.rgb*=mix(grass,stone,erosion)*vColor.b*vYard.w;
`,jh=`
  // Soft shafts of sunlight cross the far woods above the hollow.
  float cloud=pastureNoise((hill.xz+rainClock*vec2(.94,.65))*.0021);
  float shadow=smoothstep(.13,.74,.72*cloud+.39*basin);
  outgoingLight*=mix(.62,1.08,shadow);
  #include <opaque_fragment>
`;function Lh(e,t){e.map=t.texture("/ground/leafy_grass_diff.webp"),e.normalMap=t.texture("/ground/leafy_grass_nor_gl.webp",!0),e.normalScale.set(.66,.66);const o={pastureDetail:{value:t.texture("/ground/grass_ground_diff.webp")},cutHay:{value:t.texture("/ground/withered_grass_diff.webp")},hayN:{value:t.texture("/ground/withered_grass_nor_gl.webp",!0)},laneBase:{value:t.texture("/ground/grass_path_3_diff.webp")},laneDetail:{value:t.texture("/ground/grass_path_3_nor_gl.webp",!0)},heathNoise:{value:me(t)},localLand:{value:$o(t)}};e.onBeforeCompile=s=>{ft(s,t),Dt(s,t),Object.assign(s.uniforms,o),s.vertexShader=`attribute vec4 yard; varying vec4 vYard;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vYard=yard;`),s.fragmentShader=Ah+s.fragmentShader.replace("#include <map_fragment>",Th).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 bladeNormal=mix(texture2D(normalMap,local).xyz,texture2D(hayN,hayUV).xyz,harvest)*2.-1.;
        bladeNormal=mix(bladeNormal,texture2D(laneDetail,lane).xyz*2.-1.,erosion);
        bladeNormal.xy*=normalScale;
        normal=normalize(tbn*bladeNormal);
      `).replace("#include <opaque_fragment>",jh)},e.customProgramCacheKey=()=>"gilau-fields"}function Fh(e,t,o,s,n){const a=H(.6,6,s+e.track.startAltitude);return s+.09*n+a*(1.71*n+.62*(W(t*.044,o*.053)-.5))}const Rh=Fs+`
  uniform sampler2D bleached,soilDetail,soilN;
  uniform float seaLevel;
`,Bh=`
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
`;function Uh(e,t){e.map=t.texture("/ground/withered_grass_diff.webp"),e.normalMap=t.texture("/ground/withered_grass_nor_gl.webp",!0),e.normalScale.set(.66,.66);const o={bleached:{value:t.texture("/ground/grass_ground_diff.webp")},soilDetail:{value:t.texture("/ground/grass_path_3_diff.webp")},soilN:{value:t.texture("/ground/grass_path_3_nor_gl.webp",!0)},heathNoise:{value:me(t)},localLand:{value:$o(t)},seaLevel:{value:t.waterLevel}};e.onBeforeCompile=s=>{ft(s,t),Dt(s,t),Object.assign(s.uniforms,o),s.fragmentShader=Rh+s.fragmentShader.replace("#include <map_fragment>",Bh).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 sampled=mix(texture2D(normalMap,root).xyz,texture2D(soilN,soil).xyz,bare)*2.-1.;
        sampled.xy*=normalScale;
        normal=normalize(tbn*sampled);
      `)},e.customProgramCacheKey=()=>"razim-fields"}const qh=Fs+`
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
`;function Ih(e,t){e.map=t.texture("/ground/leafy_grass_diff.webp"),e.normalMap=t.texture("/ground/leaves_forest_ground_nor_gl.webp",!0),e.normalScale.set(.79,.79);const o={debrisMap:{value:t.texture("/ground/leaves_forest_ground_diff.webp")},mossMap:{value:t.texture("/ground/mossy_rock_diff.webp")},cragMap:{value:t.texture("/ground/marble_cliff_06_diff.webp")},cragN:{value:t.texture("/ground/marble_cliff_06_nor_gl.webp",!0)},heathNoise:{value:me(t)},localLand:{value:$o(t)}};e.onBeforeCompile=s=>{ft(s,t),Dt(s,t),Object.assign(s.uniforms,o),s.fragmentShader=qh+s.fragmentShader.replace("#include <map_fragment>",Nh).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 scan=mix(texture2D(normalMap,root).xyz,limestoneAt(cragN,strataG,blendG),rock)*2.-1.;
        scan.xy*=normalScale;
        normal=normalize(tbn*scan);
      `)}}function Vh(e){return{mineral:{value:e.texture("/ground/forest_leaves_02_diff.webp")},mineralN:{value:e.texture("/ground/forest_leaves_02_nor_gl.webp",!0)},loam:{value:me(e)}}}function Eh(e,t){Object.assign(e.uniforms,t),e.fragmentShader=`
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
    `)}const Pa={pos:3,col:3,uv:2,norm:3,yard:4};function Wh(e,t,o){if(e===t)return o;const s=e.pos.length/3;for(const n in Pa){const a=t[n],i=e[n];if(!a?.length)continue;const r=Pa[n],h=o*r;for(let l=0;l<r;l++)i.push(a[h+l])}return s}function Da(e,t,o,s,n,a,i,r){if(!n&&!i){e.push(t,o,s);return}const h=n?a*n.ratio:0,l=n?n.ids[h+1]:o;if(i){const{ratio:f,ids:c}=i;for(let p=r*f;p<(r+1)*f;p++)e.push(l,c[p+1],c[p])}else e.push(l,s,t);if(n)for(let f=h+1;f<h+n.ratio;f++)e.push(n.ids[f],n.ids[f+1],s)}function Gi(e,t){for(const{i:o,j:s,n,base:a,batch:i}of e.values()){let l=function(u,m){const g=e.get(t(o+u,s+m));if(!g||g.n<=n)return;const v=g.n,x=v/n,w=u+m<0,y=u<0?v:m<0?v*(v+1):0,b=u?v+1:1,k=[];for(let M=0;M<=v;M++){const z=w?M:v-M;M%x===0?k.push(a+(u>0?n:m>0?n*r:0)+z/x*(u?r:1)):k.push(Wh(i,g.batch,g.base+y+z*b))}return{ids:k,ratio:x}};const r=n+1,{idx:h}=i,f=l(-1,0),c=l(0,-1),p=l(1,0),d=l(0,1);for(let u=0;u<n;u++)for(let m=0;m<n;m++){const g=a+m+u*r,v=g+r;Da(h,g,v,g+1,m===0&&f,u,u===0&&c,m),Da(h,v+1,g+1,v,m===n-1&&p,n-u-1,u===n-1&&d,n-m-1)}}}function Oh(e){const t=e.width*.5,o=e.id==="balea",s=e.id==="santa",n=e.sample(0),a=e.sample(e.length),i=o?Vi.map(([c,p,,d],u)=>({...e.sample(c),s:c,side:p,awning:d,reach:7.85+.48*Math.cos(u*23),span:7.84+Math.sin(u*37)})):[];function r(c){for(const p of i)if(c.lateral*p.side>0&&Math.abs(c.s-p.s)<26)return p}function h(c,p){for(const d of i)if(Math.abs(c-d.x)<42&&Math.abs(p-d.z)<42)return!0;return Math.abs(c-n.x)<55&&Math.abs(p-n.z)<55||Math.abs(c-a.x)<55&&Math.abs(p-a.z)<55}function l(c){const p=r(c);if(p)return Math.max(c.d-t-p.reach,Math.abs(c.s-p.s)-p.span);const d=c.s>e.length*.5,u=c.s-(d?e.length:0),m=c.lateral>0,g=m?s?6.27:6.74:o?3.11:s?4.8:5.86,v=d?18:m?23:19,x=d?29:m?23:24;return Math.max(c.d-t-g,-u-v,u-x)}function f(c,p,d,u){if(!h(c,p))return d;const m=u(c,p),g=m.d-t;if(g<.72)return d;const v=H(.72,1.56,g)*(1-H(.03,o?7:4,l(m))),x=r(m);if(x){const w=Math.max(0,g-1.6),y=m.y-.096+.236*w+.115*Math.sin(m.s*.61+g*.72),b=x.awning?H(1.75,4.1,g)*(1-H(5.48,7.23,Math.abs(m.s-x.s))):0;return ot(d,ot(y,x.y+.47+.024*w,b),v)}return ot(d,m.y-.099+.008*g,v)}return{nearby:h,extent:l,grade:f,bays:i}}const ut=48,zt=(e,t)=>e*32768+t;function Gh(e){const{track:t,alpine:o,forest:s,survey:n}=e,a=[],i=new Map,r=new Map,h=t.layby?100:ps+26;for(let x=-h;x<t.length+h+12;x+=4)a.push(t.sample(x));const l=t.width*.5,f=s&&t.bridge?Ir(t):null,c=t.id==="apuseni"&&!t.layby;function p(x,w){const y=zt(x,w);let b=r.get(y);if(b)return b;const k=x*ut,M=w*ut;let z=1/0,C=0,S=0,_=0,P=0;for(let A=0;A<a.length;A+=3){const D=a[A],L=D.x-k,T=D.z-M,R=L*L+T*T;z=Math.min(z,R);const j=1/(R+2500),F=j*j;C+=D.x*F,S+=D.y*F,_+=D.z*F,P+=F}return b={x:C/P,y:S/P,z:_/P,d:Math.sqrt(z)},r.set(y,b),b}function d(x,w){const y=zt(x,w);if(i.has(y))return i.get(y);const b=(x+.5)*16,k=(w+.5)*16,M=[];let z=1/0;for(let S=0;S<a.length;S++){const _=a[S],P=(_.x-b)**2+(_.z-k)**2;P<z&&(z=P)}const C=(Math.sqrt(z)+(o?57:28))**2;for(let S=0;S<a.length-1;S++){const _=a[S];(_.x-b)**2+(_.z-k)**2<C&&M.push(S)}return i.set(y,M),M}function u(x,w){let y=1/0,b=0,k=0;for(const A of d(Math.floor(x/16),Math.floor(w/16))){const D=a[A],L=a[A+1],T=L.x-D.x,R=L.z-D.z,j=nt(((x-D.x)*T+(w-D.z)*R)/(T*T+R*R||1)),F=(x-D.x-j*T)**2+(w-D.z-j*R)**2;F<y&&(y=F,k=A,b=j)}const M=a[k],z=a[k+1],C=x-ot(M.x,z.x,b),S=w-ot(M.z,z.z,b),_=Math.sqrt(y),P=C*(M.z-z.z)+S*(z.x-M.x)<0?-_:_;return{d:_,dx:C,dz:S,lateral:P,y:ot(M.y,z.y,b)+ot(M.bank||0,z.bank||0,b)*P,s:-h+(k+b)*4}}function m(x,w){if(!o){const P=W(x*.016+.46*w*.01,w*.012)-.5;return e.steppe?Fh(e,x,w,n(x,w),P):n(x,w)+3.6*P+1.6*(W(x*.044,w*.053)-.5)}if(n.incise)return n(x,w)+n.incise(x,w);const y=x+32*W(x*.004,w*.003),b=W(y*.009+w*.007,w*.024),k=1-2*Math.abs(b-.48),M=W(x*.015-w*.012,w*.014),z=W(x*.065,w*.065),C=n(x,w),S=H(40,460,C),_=1-Math.abs(2*W(y*.022-w*.015,w*.013+7)-1);return C+(k-.59)*(9+31*S)+(M-.5)*(7+12*S)+(z-.5)*(3.2+6*S)+(_-.59)*S*32}function g(x,w,y){const b=y+31,k=b*b;let M=0,z=0;for(const C of d(Math.floor(x/16),Math.floor(w/16))){const S=a[C],_=x-S.x,P=w-S.z,A=_*_+P*P;if(A>=k)continue;const D=1-A/k,L=D*D*D/((A+55)*(A+55)),T=.72*_-.284*P;M+=L*(S.y+T),z+=L}return M/z}function v(x,w){if(n&&e.farFromRoad(x,w))return m(x,w);const y=Math.floor(x/ut),b=Math.floor(w/ut),k=x/ut-y,M=w/ut-b,z=p(y,b),C=p(y+1,b),S=p(y,b+1),_=p(y+1,b+1),P=ot(ot(z.d,C.d,k),ot(S.d,_.d,k),M),A=P<100?u(x,w):null,D=A?A.d:P,L=D-l,T=ot(ot(z.y,C.y,k),ot(S.y,_.y,k),M),R=x-ot(ot(z.x,C.x,k),ot(S.x,_.x,k),M),j=W(.117*x,.117*w)-.5,F=W(.031*x+22,.031*w)-.5,U=W(.008*x+51,.008*w)-.5,B=W(.002*x,.002*w)-.5;let q=T;if(o){if(q+=Math.max(-205,Math.min(245,.66*R)),q+=(B*134+U*87+F*21+j*4)*H(4,170,D),q+=Math.abs(R)*.16*H(95,480,Math.abs(R)),n){const I=m(x,w),O=ot(ot(z.z,C.z,k),ot(S.z,_.z,k),M),Y=T-n(x-R,O),E=I+Y*(1-H(88,341,D));if(q=ot(q,E,H(24,128,D)),A&&D<77&&L>1.92){const $=g(x,w,D),J=1-Math.abs(2*W(.089*x-.11*w,.077*w+.014*x)-1),tt=j*2.83+(J-.57)*1.32+F*6.6+U*8.46,K=$+tt*H(4,26,D);q=ot(K,q,H(14,77,D))}}}else if(n){const I=T+(B*23+U*26+F*6.4+j*.95)*H(4,67,D);if(q=e.steppe?ot(T+.18*(I-T),m(x,w),H(14,101,D)):ot(I,m(x,w),H(18,114,D)),c&&R<0&&D<97){const O=kn(w)*H(0,14,-R)*(1-H(53,97,D)),Y=(.18+.09*U+.055*F)*Math.max(0,D-l-2);q=ot(q,Math.min(q,T-Y+1.86*F),O)}}else q+=(B*63+U*(s?48:32)+F*(s?12:5)+j*(s?2.8:.65))*H(2,115,D),q+=H(70,530,D)*(s?105:65),f&&(q=f(x,w,q));if(A&&e.gorge)return Er(A,q,L,j,F,U);if(!A||L>=49)return q;const N=Math.max(0,L-(o?2.02:e.creek?1.83:1.55)),G=nt((A.dx-A.dz*.46)/Math.max(.5,D)*1.45,-1,1);let V=A.y-.095;if(o){const I=G*(G>0?1.02:.78)+.07;if(V+=N*I+H(0,7,N)*(1.7*j+F*3.6+U*4.8),t.gallery&&A.lateral>0){const[O,Y]=t.gallery,E=H(-6,-1,Math.min(A.s-O,Y-A.s));if(E>0){const $=H(7.21,10.22,D),J=Math.max(V,A.y+5.73+1.23*j+F);V=ot(V,ot(A.y-.23,J,$),E*(1-H(11,16,D)))}}if(n){const O=ot(V,q,H(3.13,13.2,L));if(!n.incise||N<.11)return O;const Y=O-.26*x+.11*w,E=.73*w+.46*x,$=W(Y*.46+U,E*.229+F),J=W(Y*.18+.59*$,E*.62+.48*F),tt=W(Y*1.14+.27*J,E*1.47+.86*$),K=($-.48)*1.26+(J-.5)*.81+(tt-.53)*.48,rt=1-Math.abs(2*$-1),it=H(.6,.81,rt)-.26,wt=.61+.46*G,ht=H(.18,3.8,N)*(1-H(21,46,N)),jt=1.16+.84*W(x*.046,w*.038),kt=K+.71*it+.52*(H(.44,.55,J)-.5);return O+kt*ht*wt*jt}}else if(s){if(V+=N*(.15+.68*F+.72*U)+H(0,3,N)*(.72*j+F*1.6)-.18*H(.1,1,N),e.creek){const I=Wr(A.s,A.lateral,N);V+=I*(.9+.34*F)+.37*H(.1,1.3,I)*j;const O=H(12,48,L);return ot(V,q,O)}}else V+=N*(.02+.14*U+.1*F)+H(0,3,N)*(.16*j+.46*F)-.24*H(.1,1,N),c&&A.lateral<0&&(V-=N*.19*kn(w));return ot(V,q,H(o?8:6,49,L))}return{elevation:v,nearest:u,coarse:p}}function $i(e,t){const o=new Map,s=new xo(e.loader);t.addEventListener("dispose",()=>{for(const n of o.values())n.dispose();o.clear()}),e.texture=(n,a=!1)=>{if(o.has(n))return o.get(n);const i=globalThis.document?.createElementNS?s.load(n):new Vr;return a||(i.colorSpace=Yt),i.wrapS=i.wrapT=te,i.anisotropy=4,o.set(n,i),i}}function $h(e){const t=new gt({vertexColors:!0});if($i(e,t),e.gorge)return Ih(t,e),t;if(e.steppe)return Uh(t,e),t;if(e.survey&&!e.alpine)return Lh(t,e),t;const o=e.forest?e.texture("/ground/mossy_rock_diff.webp"):e.texture("/ground/cliff_side_diff.webp"),s=e.forest?e.texture("/ground/mossy_rock_nor_gl.webp",!0):e.texture("/ground/cliff_side_nor_gl.webp",!0),n=e.forest?null:e.texture("/ground/aerial_grass_rock_diff.webp"),a=e.forest?Vh(e):null,i=e.survey?m1(e):null;return t.map=e.forest?e.texture("/ground/leaves_forest_ground_diff.webp"):e.alpine?n:e.texture("/ground/grass_ground_diff.webp"),t.normalMap=e.forest?e.texture("/ground/leaves_forest_ground_nor_gl.webp",!0):e.alpine?e.texture("/ground/aerial_grass_rock_nor_gl.webp",!0):e.texture("/ground/grass_ground_nor_gl.webp",!0),t.normalScale.setScalar(.81),t.onBeforeCompile=r=>{if(ft(r,e),Dt(r,e),Object.assign(r.uniforms,{bedrock:{value:o},bedrockNormal:{value:s},meadow:{value:n},tintGround:{value:e.forest?new Z(.69,.75,.66):e.alpine?new Z(1.13,1.31,1.35):new Z(1.23,1.56,1.24)}}),i)return g1(r,e,i);if(a)return Eh(r,a);r.fragmentShader=`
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
    `)},t.customProgramCacheKey=()=>e.survey?"carpathian-hills":e.forest?"mossy-cut":"lowland",t}function Yh(e,t,o){if(e.track.layby)return;const s=new gt({vertexColors:!0}),n=new Map,a=new Map,i=new vt(e.gorge?4279340:e.forest?4077606:e.alpine?6315573:8747580),r=new vt(e.alpine?6448488:5460038),h=new vt,l=f=>Math.max(1,f.n/4);for(const f of t.values()){const{i:c,j:p,h:d,n:u}=f;if(!e.survey&&u<=2)continue;const m=l(f),g=ut/m,v=u/m,x=zt(Math.floor(c/16),Math.floor(p/16));n.has(x)||n.set(x,{pos:[],idx:[],col:[],norm:[]});const w=n.get(x),{pos:y,col:b,norm:k}=w,M=y.length/3,z=o.get(zt(c,p)),C=z.batch.norm;a.set(zt(c,p),{i:c,j:p,base:M,batch:w,n:m});for(let S=0;S<=m;S++)for(let _=0;_<=m;_++){const P=c*ut+_*g,A=p*ut+S*g,D=(_+S*(u+1))*v;let L=d[D];if((!_||_===m)!=(!S||S===m)){const j=!_||_===m,F=t.get(zt(c+(j?_?1:-1:0),p+(j?0:S?1:-1)));if(F&&l(F)<m){const U=m/l(F),B=(j?S:_)%U,q=v*(j?u+1:1);L=ot(d[D-B*q],d[D+(U-B)*q],B/U)}}const T=(z.base+D)*3;k.push(C[T],C[T+1],C[T+2]);const R=Math.hypot(C[T],C[T+2])/C[T+1];h.copy(i).lerp(r,H(.3,.96,R)),h.multiplyScalar(.63+.43*W(P*.047,A*.047)),y.push(P,L-.07,A),b.push(h.r,h.g,h.b)}}Gi(a,zt);for(const{pos:f,idx:c,col:p,norm:d}of n.values()){const u=new st(dt(f,c,p,null,d),s);u.name="Slope reflection",u.layers.set(pt),e.put(u,e.survey?4600:245,!0)}}function Hh(e){const{track:t,alpine:o,forest:s}=e;e.gorge=t.id==="bicaz",e.steppe=t.id==="dobrogea",e.steppe&&(e.waterLevel=.91-t.startAltitude);const n=Gh(e),a=new Map,i=new Map;if(e.andes&&e.survey)return $i(e,e.trackTextures=new Br),hf(e,n.nearest);const r=t.layby?null:Oh(t);r&&(e.control=r,r.clear=(_,P,A=0)=>r.nearby(_,P)&&r.extent(n.nearest(_,P))<A);const h=t.id==="apuseni"&&!t.layby;(s||e.gorge)&&t.bridge&&(e.creek=Ur(t),s&&(e.plots=qr(t)));const{creek:l}=e,f=new Set,c=new Set,p=new Set;function d(_,P,A){for(let D=Math.floor((P.x-A)/ut);D<=Math.floor((P.x+A)/ut);D++)for(let L=Math.floor((P.z-A)/ut);L<=Math.floor((P.z+A)/ut);L++)_.add(zt(D,L))}for(const _ of e.plots?.sites||[])d(c,_,_.kind==="stack"?7:12);if(r)for(const _ of[0,t.length])d(c,t.sample(_),26);for(const _ of r?.bays||[])d(c,_,19);if(t.falls){e.cascade=Nr(t);for(let _=0;_<e.cascade.rows.length;_+=13)d(p,e.cascade.rows[_].center,5)}e.farFromRoad=()=>!1;const u=h?e.hamlet=Bf(t,n.elevation):null;if(u)for(const _ of u.sites)d(c,_,12),_.present&&d(c,_.entry,9);if(l)for(const _ of l.rows)d(f,_,25),d(c,_,6.6);function m(_,P){let A=n.elevation(_,P);if(r&&(A=r.grade(_,P,A,n.nearest)),e.cascade)return e.cascade.carve(_,P,A);if(u&&u.near(_,P))return u.height(_,P,A,n.nearest(_,P));if(!l)return A;const D=f.has(zt(Math.floor(_/ut),Math.floor(P/ut)));if(!D&&!e.plots?.clear(_,P,5))return A;const L=n.nearest(_,P);return e.plots&&(A=e.plots.height(_,P,A,L)),D?l.channel(_,P,A,L):A}const g=e.survey?3590:o?1110:s?385:785,v=$h(e),x=t.sample(0);let w=x.x,y=x.x,b=x.z,k=x.z;const M=t.layby?80:ps+6;for(let _=-M;_<t.length+M+20;_+=12){const P=t.sample(_);w=Math.min(w,P.x),y=Math.max(y,P.x),b=Math.min(b,P.z),k=Math.max(k,P.z)}const z=(_,P)=>Math.max(w-_,_-y,b-P,P-k);e.farFromRoad=(_,P)=>z(_,P)>342;for(let _=Math.floor((w-g)/ut);_<(y+g)/ut;_++)for(let P=Math.floor((b-g)/ut);P<(k+g)/ut;P++){const A=z((_+.5)*ut,(P+.5)*ut),D=e.survey&&A>370?A:n.coarse(_+.5,P+.5).d;if(D>g)continue;const L=o&&e.survey?.incise,T=p.has(zt(_,P))?128:c.has(zt(_,P))||L&&D<27?64:D<48?32:D<86?16:D<(L?612:164)?8:D<(L?1675:e.survey?615:327)?4:D<(L?2580:2070)?2:1;a.set(zt(_,P),{i:_,j:P,n:T,step:ut/T,h:new Float32Array((T+1)*(T+1))})}for(const _ of a.values()){const{i:P,j:A,n:D,step:L,h:T}=_;for(let R=0;R<=D;R++)for(let j=0;j<=D;j++)T[j+R*(D+1)]=m(P*ut+j*L,A*ut+R*L)}function C(_,P){const A=Math.floor(_/ut),D=Math.floor(P/ut),L=a.get(zt(A,D));if(!L)return m(_,P);const{h:T,n:R,step:j}=L,F=(_-A*ut)/j,U=(P-D*ut)/j,B=Math.min(R-1,Math.floor(F)),q=Math.min(R-1,Math.floor(U)),N=F-B,G=U-q,V=B+(R+1)*q;return N+G<=1?T[V]*(1-N-G)+T[V+1]*N+T[V+R+1]*G:T[V+R+2]*(N+G-1)+T[V+1]*(1-G)+T[V+R+1]*(1-N)}for(const _ of a.values()){const{i:P,j:A,n:D,h:L}=_;for(const[T,R]of[[-1,0],[1,0],[0,-1],[0,1]]){const j=a.get(zt(P+T,A+R));if(!j||j.n>=D)continue;const F=D/j.n,U=(T===1?D:0)+(R===1?D*(D+1):0),B=T?D+1:1;for(let q=1;q<D;q++)if(q%F){const N=U+B*(q-q%F);L[U+B*q]=ot(L[N],L[N+B*F],q%F/F)}}}const S=new Map;for(const _ of a.values()){const{i:P,j:A,n:D,step:L,h:T}=_,R=D===1?22:D===2?12:D>=64?2:5,j=zt(Math.floor(P/R),Math.floor(A/R))+R*1e8;i.has(j)||i.set(j,{pos:[],idx:[],col:[],uv:[],norm:[],yard:[]});const F=i.get(j),{pos:U,col:B,uv:q,norm:N,yard:G}=F,V=U.length/3;S.set(zt(P,A),{i:P,j:A,n:D,base:V,batch:F});for(let I=0;I<=D;I++)for(let O=0;O<=D;O++){const Y=O+(D+1)*I,E=P*ut+O*L,$=A*ut+I*L,J=O===0?-1:O===D?1:0,tt=I===0?-1:I===D?1:0;let K=L;J&&(K=Math.min(K,a.get(zt(P+J,A))?.step??K)),tt&&(K=Math.min(K,a.get(zt(P,A+tt))?.step??K)),J&&tt&&(K=Math.min(K,a.get(zt(P+J,A+tt))?.step??K));const rt=J||tt,it=rt?C(E-K,$):T[Y-1],wt=rt?C(E+K,$):T[Y+1],ht=rt?C(E,$-K):T[Y-D-1],jt=rt?C(E,$+K):T[Y+D+1],kt=(wt-it)/(2*K),Vt=(jt-ht)/(2*K),xt=Math.sqrt(kt*kt+Vt*Vt),ee=1/Math.sqrt(1+xt*xt);N.push(-kt*ee,ee,-Vt*ee);let Ut=W(E*.033,$*.033);if(e.cascade){const Rt=e.cascade.relative(E,$);if(Rt){const zo=1-H(Rt.width+.42,Rt.width+3.46,Math.abs(Rt.cross)),Wn=H(5.05,6.45,Math.abs(Rt.u))*H(-45,-31,Rt.u)*(1-H(63,80,Rt.u));Ut-=1.88*zo*Wn}}e.steppe?Ut=K<=6?Math.min(14,n.nearest(E,$).d):14:!s&&!o&&!e.gorge&&(Ut=.2*Ut+.8*W(Math.floor((E+.4*$)/27),Math.floor(($-.4*E)/73)));const ge=e.survey?xt:H(o?.47:.38,o?1.07:.95,xt+.45*(W(.13*E,.13*$)-.5));let bt=(.79+.41*W(E*.11,$*.11))*(.82+.37*W(E*.011,$*.011));if((o||e.gorge)&&K<3&&xt>.26){const Rt=T[Y]*4-it-wt-ht-jt;bt*=nt(1+.25*Rt/K,.46,1.21)}const qt=s?2.45:o?7.3:5.7;q.push((E+T[Y]*.43)/qt,(-$+T[Y]*.24)/qt),U.push(E,T[Y],$),B.push(ge,Ut,bt),u&&e.survey&&(u.near(E,$)?G.push(...u.features(E,$)):G.push(4,0,0,1))}}Gi(S,zt);for(const _ of i.values()){const P=dt(_.pos,_.idx,_.col,_.uv,_.norm);_.yard.length&&P.setAttribute("yard",new yt(_.yard,4));const A=new st(P,v);A.receiveShadow=!0,e.put(A,e.survey?5e3:g,!0)}e.ground=C,e.nearest=n.nearest,Yh(e,a,S)}const De=1024,Ss=De-1,_s=10,Xh=()=>({s:0,x:0,scrub:0,liquid:0,at:0,defined:!1});class Vn{constructor(){const t=this.data=new Float32Array(De*16);this.rows=new Int32Array(De),this.map=new Ot(t,De,4,Ja,fs),this.map.wrapS=te,this.map.minFilter=this.map.magFilter=mn,this.window=new mt,this.uniforms={tyrePaths:{value:this.map},trackWindow:{value:this.window}},this.previous=Array.from({length:4},Xh),this.clear()}twin(){const t=new Vn;return t.uniforms=this.uniforms,t}show(){this.uniforms.tyrePaths.value=this.map,this.uniforms.trackWindow.value=this.window}clear(){this.center=null,this.lastTime=-1,this.data.fill(-1),this.rows.fill(-1e5);for(const t of this.previous)t.defined=!1;this.map.needsUpdate=!0}invalidate(t){const o=t&Ss;if(this.rows[o]!==t){this.rows[o]=t;for(let s=0;s<4;s++){const n=(o+s*De)*4;this.data[n+1]=-1}}}update(t,o){if(!o.tyres)return;const s=o.time,n=Math.round(t*_s);if((s<this.lastTime||Math.abs(n-(this.center??n))>De/2)&&this.clear(),this.window.set(t,s),s===this.lastTime&&n===this.center)return;const a=o.tyres===this.contacts||o.penalty!==void 0&&o.penalty===this.penalty;if(this.penalty=o.penalty,this.contacts=o.tyres,this.center!==null){const r=Math.sign(n-this.center);for(let h=this.center;h!==n;h+=r)this.invalidate(h+r*(De/2))}const i=this.data;for(let r=0;r<4;r++){const h=o.tyres[r],l=this.previous[r],f=h.station;if(f==null||!Number.isFinite(h.across))continue;const c=h.across,p=f*_s,d=p-l.s,u=Math.abs((h.vx??0)-h.speed)+Math.abs(h.vy??0)*.72,m=lt((h.normal-.091)*1.46,0,1),g=ke.smoothstep(u,.88,7.1),v=m*(g*(1-h.loose*.57)+h.loose*(.51+.26*h.wet)),x=m*(.38*h.wet+.62*h.water)*lt((o.speed-3)/46,0,1);if(a&&l.defined&&Math.abs(d)<115&&s-l.at<.29&&Math.abs(d)>1e-4){const y=Math.sign(d),b=y>0?Math.floor(l.s)+1:Math.ceil(l.s)-1;for(let k=b;y*(p-k)>=0;k+=y){this.invalidate(k);const M=((k&Ss)+r*De)*4,z=lt((k-l.s)/d,0,1),C=fe(l.x,c,z),S=i[M+1]>=0&&Math.abs(i[M]-C)<.04?i[M+2]:0;i[M]=C,i[M+1]=fe(l.at,s,z),i[M+2]=Math.max(S,fe(l.scrub,v,z)),i[M+3]=fe(l.liquid,x,z)}}l.s=p,l.x=c,l.scrub=v,l.liquid=x,l.at=s,l.defined=!0}this.lastTime=s,this.center=n,this.map.needsUpdate=!0}dispose(){this.map.dispose()}}const Kh=`
  uniform highp sampler2D tyrePaths;
  uniform vec2 trackWindow;
  vec3 readPath(vec2 at,float width){
    float along=at.y*${_s}.;
    float weight=1.-smoothstep(27.,48.,abs(at.y-trackWindow.x));
    vec3 strongest=vec3(0.);
    if(weight<=.001)return strongest;
    int base=int(floor(along));
    float phase=fract(along);
    for(int i=0;i<4;i++){
      vec4 a=texelFetch(tyrePaths,ivec2(base & ${Ss},i),0);
      vec4 b=texelFetch(tyrePaths,ivec2((base+1) & ${Ss},i),0);
      if(min(a.y,b.y)<0.||abs(a.x-b.x)>.46||abs(a.y-b.y)>.41)continue;
      vec4 tap=mix(a,b,phase);
      float age=max(0.,trackWindow.y-tap.y);
      float sx=(a.x-b.x)*${_s}.;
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
`,Zh={asphalt:["/road/asphalt_02_diff.webp","/road/asphalt_02_nor_gl.webp","/road/road_damaged_2_diff.webp","/road/road_damaged_2_nor_gl.webp","/road/worn_asphalt_diff.webp","/road/worn_asphalt_nor_gl.webp"],mixed:["/road/asphalt_02_diff.webp","/road/asphalt_02_nor_gl.webp","/road/rocky_trail_diff.webp","/road/rocky_trail_nor_gl.webp","/road/leaf_scattered_gravel_diff.webp","/road/leaf_scattered_gravel_nor_gl.webp"],gravel:["/road/brown_mud_rocks_01_diff.webp","/road/brown_mud_rocks_01_nor_gl.webp","/road/rocky_trail_diff.webp","/road/rocky_trail_nor_gl.webp","/road/leaf_scattered_gravel_diff.webp","/road/leaf_scattered_gravel_nor_gl.webp","/road/mud_forest_diff.webp","/road/mud_forest_nor_gl.webp"]};function Qh(){const t=new Uint8Array(1048576),o=et(1312);for(let n=0;n<512;n++)for(let a=0;a<512;a++){const i=4*(a+n*512),r=a/512,h=n/512;let l=0,f=.49;for(let c=4;c<=256;c*=2,f*=.52)l+=W(r*c,h*c,c-1)*f;t[i]=255*l,t[i+1]=255*W(r*8,h*8,7),t[i+2]=255*W(r*32,h*32,31),t[i+3]=255*o()}const s=new Ot(t,512,512);return s.wrapS=s.wrapT=te,s.minFilter=ie,s.magFilter=Pt,s.generateMipmaps=!0,s.needsUpdate=!0,s}const Jh=`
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
`,t0=`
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
`,e0=`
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
`,o0=`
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
`;function s0(e,t){const o=new xo(e.loader),s=Zh[e.andes&&e.track.surface!=="asphalt"?"mixed":e.track.surface].map((l,f)=>{const c=o.load(l);return c.wrapS=c.wrapT=te,c.anisotropy=f<2?8:4,f%2===0&&(c.colorSpace=Yt),c}),n=Qh();let a;if(t&&!e.track.layby){const{bytes:l,width:f,height:c}=$r(e.track);a=new Ot(l,f,c,Oo),a.minFilter=a.magFilter=Pt,a.needsUpdate=!0}const i=e.paths=e.track.layby?null:new Vn,r=new Mt({map:s[0],normalMap:s[1],vertexColors:!0,normalScale:new mt().setScalar(e.forest?.74:.82),roughness:e.forest?.91:.84,metalness:0});r.defines={...r.defines},t&&(r.defines.RAIN=1),e.gravel&&(r.defines.GRAVEL=1),e.steppe&&(r.defines.LOESS=1),e.track.layby&&(r.defines.UNMARKED=1),e.alpine&&(r.defines.CENTRE_LINE=1),e.gorge&&(r.defines.TUNNEL=1),e.andes&&(r.defines.ANDES=1);const h=e.andes?e.trackMaterials.loose():[];return h.length&&(r.defines.LOOSE=h.map(l=>"slice=="+l.toFixed(1)).join("||")),r.onBeforeCompile=l=>{Dt(l,e,.76),i&&Object.assign(l.uniforms,i.uniforms),Object.assign(l.uniforms,e.lampUniforms,{weatherWetness:{value:e.climate.wetness},bridgeSpan:{value:new mt(...e.track.bridge||[1e5,-1e5])},silt:{value:s[6]},siltN:{value:s[7]},gallerySpan:{value:new mt(...e.track.gallery||[1e5,-1e5])},repairs:{value:s[2]},repairNormals:{value:s[3]},debris:{value:s[4]},debrisNormals:{value:s[5]},weather:{value:n},halfWidth:{value:e.andes?60:e.track.width*.5}}),t&&(Object.assign(l.uniforms,t.uniforms),l.vertexShader=`varying vec2 roadGrade;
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
 vPave=pave;`)),a&&(l.uniforms.ponds={value:a}),l.fragmentShader=Yr(e)+Jh+(a?Hr:"")+(i?Kh:"")+l.fragmentShader.replace("#include <map_fragment>",t0).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=mix(roughness+.13*(fine.b-.5),.29+.17*fine.r,wet);
        #ifdef GRAVEL
          roughnessFactor+=.22*(1.-rut*.52);
          roughnessFactor=mix(roughnessFactor,.24,joint);
        #endif
        roughnessFactor=clamp(mix(roughnessFactor,.093+.048*fine.r,water)+.1*paint,.085,1.);
      `).replace("#include <normal_fragment_maps>",e0).replace("#include <opaque_fragment>",o0+`
#include <opaque_fragment>`)},r.addEventListener("dispose",()=>{i?.dispose(),a?.dispose();for(const l of s.slice(2))l.dispose();n.dispose()}),r}function Yi(e,t,o,s,n){const{bowl:a,rim:i,depth:r,lip:h}=Zr(e,t,o,n),l=s-r+h,f=a>0?H(-.002,.005,e.level-l):0;return{y:a>0?Math.max(l,Math.min(s,e.level)):l,bowl:a,rim:i,pool:f}}function Aa(e,t,o,s,n,a){const i=e.slice();for(const r of t)for(let h=-14;h<=14;h++){const l=r[o]+h*r[s]*.12;l>n+.003&&l<a-.003&&!e.some(f=>Math.abs(f-l)<.002)&&i.push(l)}return i.sort((r,h)=>r-h),i.filter((r,h)=>!h||r-i[h-1]>.002)}function n0(e,t,o,s){const n=s-t.length;let a=0,i=0;for(;a+1<t.length||i+1<o.length;)i+1===o.length||a+1<t.length&&t[a]+t[a+1]<=o[i]+o[i+1]?(e.push(n+a,n+a+1,s+i),a++):(e.push(s+i,n+a,s+i+1),i++)}function a0(e,t,o){const{track:s,gravel:n}=e,a=et(Math.round(1024*o.s)),i=s.width*.5;function r(l,f){const c=o.d+Math.cos(l)*f*o.a,p=o.s+Math.sin(l)*f*o.b,d=X(s.sample(p),c,Io(c,p,i,n)),u=Yi(o,c,p,d.y,n);return d.y=u.y,u.pool>.25?null:d}const h=Math.round(24+180*o.depth);for(let l=0;l<h;l++){const f=a()*Math.PI*2,c=r(f,.78+a()**1.5*.92);if(!c)continue;const p=.005+a()**2*.026,d=Q(n?9532502:7829109,.23+a()**2*1.14),u=t.pos.length/3;t.pos.push(c.x,c.y+p*.7,c.z),t.col.push(d.r,d.g,d.b);for(let m=0;m<4;m++){const g=f+m*Math.PI*.5,v=p*(.55+.67*a());t.pos.push(c.x+Math.cos(g)*v,c.y-.002,c.z+Math.sin(g)*v),t.col.push(d.r*.43,d.g*.43,d.b*.43),t.idx.push(u,u+(m+1)%4+1,u+m+1)}}if(!n)for(let l=0;l<5;l++){let f=a()*Math.PI*2;const c=.26+a()*.61;let p;for(let d=0;d<=6;d++){f+=(a()-.5)*.117;const u=r(f,1.02+d*c/6);if(!u)break;const m=t.pos.length/3,g=.008*(1-d/6);for(const v of[-1,1])t.pos.push(u.x+Math.sin(f)*g*v,u.y+.0027,u.z+Math.cos(f)*g*v),t.col.push(.013,.012,.011);p!==void 0&&t.idx.push(p,p+1,m,m,p+1,m+1),p=m}}}function i0(e){const{track:t,gravel:o}=e,s=t.width*.5,n=e.shallows=e.climate.wetness>0?new Or(t):null,a=s0(e,n);if(e.andes)return pf(e,a,n);const i=Gr(t,!!n),r=et(1321),h=new gt({vertexColors:!0,side:ct}),l=o?36:14,f=Array.from({length:l+1},(d,u)=>s*(2*u/l-1)),c=[-s-2.4,-s-1.6,-s-.93,-s-.32,...f,s+.32,s+.93,s+1.6,s+2.4];function p(d,u){const m=[],g=[],v=[],x=[],w=[],y=[],b=[],k=i.filter(A=>A.s+A.b*1.72>=d&&A.s-A.b*1.72<=u),M=Aa(Array.from({length:u-d+1},(A,D)=>d+D),k,"s","b",d,u);for(const A of t.bridge||[])for(const D of[-.25,-.15,-.095,-.048,.048,.095,.15,.25])A+D>d&&A+D<u&&M.push(A+D);t.bridge&&M.sort((A,D)=>A-D);const z={pos:[],idx:[],col:[]};let C;for(const A of M){const D=t.sample(A),L=k.filter(j=>Math.abs(j.s-A)<j.b*1.71),T=L.length?Aa(c,L,"d","a",-s,s):c;C&&n0(g,C,T,m.length/3),C=T;for(const j of T){const F=Math.abs(j)<=s?4+(j/s+1)*l*.5:c.indexOf(j),U=X(D,j),B=Math.abs(j)-s,q=Xr(A,j,s,o);if(t.layby){const V=((j+1.44-.13*Math.sin(1.6*A))/1.37)**2+((A-1.08)/4.2)**2;q.level+=.024+.239*(1-H(.34,1.32,V)),q.height*=.27}if(y.push(q.rut,q.level,q.trace),n){const V=Math.cos(D.heading),I=Math.sin(D.heading),O=D.bank-(t.layby?0:.04*j/(s*s));b.push(-V*O-I*D.slope,V*D.slope-I*O)}if(B>0){const V=Io(Math.sign(j)*s,A,s,o),I=t.bridge,O=I?H(-1.5,0,Math.min(A-I[0],I[1]-A)):0,Y=ot(B,.68*B,O);O>0&&U.copy(X(D,Math.sign(j)*(s+Y))),U.y=ot(U.y+V-.028*Y,e.ground(U.x,U.z)-.04,H(.5,2.22,Y)*(1-O))}else U.y+=q.height+Kr(t,A);const N=Q(16777215,.82+W(A*.08,F*.65)*.23+W(A*.38,F*.76)*.12);if(B>0&&N.lerp(Q(o?6904384:10196321),H(.45,2.3,B)*.85),o){const V=W(A*.062+j*.11,j*.21-A*.028),I=H(.15,.83,W(A*.017,1));N.multiplyScalar(.96+.12*W(A*.2,F)-.42*V*I)}const G=L.find(V=>Math.abs(j-V.d)<1.68*V.a);if(G){const V=Yi(G,j,A,U.y,o),I=e.ground(U.x,U.z)+.004;U.y=Math.max(Math.min(I,U.y),V.y),w.push(V.bowl,V.rim,V.pool)}else w.push(0,0,0);m.push(U.x,U.y,U.z),v.push(N.r,N.g,N.b),x.push(j,A)}if(!Number.isInteger(A))continue;const R=(o?12:5)*W(A*.14,12);for(let j=0;j<R;j++){const F=r()<.5?1:-1,U=F*(s+.18-r()**2*(o?1.15:.49)),B=Math.min(s,Math.abs(U))*F,q=r()-.5,N=X(D,U,Io(B,A,s,o)+.008,q),G=o&&r()<.65,V=Q(G?r()<.65?9986343:11632950:8747113,.44+r()*.84),I=(.011+r()**2*.038)*(G?1.6:1),O=r()*6.28,Y=Math.sin(O)*I,E=Math.cos(O)*I;if(k.some(J=>Math.hypot((A+q-J.s)/J.b,(U-J.d)/J.a)<1.17))continue;const $=z.pos.length/3;for(const[J,tt,K]of[[-1,0,0],[.1,.56,0],[.05,0,G?.14:.45],[1,0,.03],[-.1,-.46,0]]){const rt=K>0?1:.64;z.pos.push(N.x+Y*J+E*tt,N.y+K*I,N.z+E*J-Y*tt),z.col.push(V.r*rt,V.g*rt,V.b*rt)}z.idx.push($,$+1,$+2,$+1,$+3,$+2,$+3,$+4,$+2,$+4,$,$+2)}}for(const A of k)A.s>=d&&A.s<u&&a0(e,z,A);const S=dt(m,g,v,x);S.setAttribute("bed",new yt(y,3)),n&&S.setAttribute("grade",new yt(b,2)),S.setAttribute("damage",new yt(w,3));const _=new st(S,a);_.name="Road surface",_.receiveShadow=!0,e.put(_,e.range,!0);const P=new st(dt(z.pos,z.idx,z.col),h);P.receiveShadow=!0,e.put(P,42)}for(let d=-82;d<t.length+88;d+=184)p(d,Math.min(t.length+88,d+184));t.layby||(p(-ps,-82),p(t.length+88,t.length+ps)),o||r0(e)}function r0(e){const t=[],o=[],s=[];for(const r of e.track.notes){if(r.severity>4)continue;const h=e.rand,l=r.dir==="right"?1:-1,f=l*(.4+h()*.86),c=r.s-5-h()*9,p=8+Math.round(h()*28);for(let d of[-1,1])for(let u=0;u<=p;u++){const m=u/p,g=d*.694+f*(H(.05,1,m)-.73)+l*.08*m,v=e.track.sample(c+u);for(const y of[-1,1]){const b=g+.088*y,k=X(v,b,.007+Io(b,c+u,e.track.width*.5,!1));t.push(k.x,k.y,k.z),s.push(y>0?1:0,m)}const x=t.length/3-4,w=e.track.potholes?.some(y=>Math.abs(y.s-(c+u-.5))<y.b+.5&&Math.abs(y.d-g)<y.a+.14);u&&!w&&o.push(x,x+1,x+2,x+1,x+3,x+2)}}if(!t.length)return;const n=pe(32,128,(r,h,l)=>{for(let f=0;f<l;f++)for(let c=0;c<h;c++){const p=(.46+Math.sin(f*Math.PI/l)*.54)*Math.min(1,f/12,(l-f)/25)*Math.sin(c*Math.PI/h)**.32;r.fillStyle="rgba(16,14,12,"+p*(c%7===0?.34:.9)+")",r.fillRect(c,f,1,1)}},!1),a=new ae({map:n,transparent:!0,opacity:.22,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),i=new st(dt(t,o,null,s),a);e.group.add(i)}const c0=[[22,62,87,49],[26,60,88,47],[22,61,89,70],[42,94,82,44],[18,28,100,77],[18,89,79,34],[18,67,99,69],[63,82,91,91],[18,100,68,30],[61,96,65,24],[18,88,88,37],[18,80,96,58],[18,81,93,74],[20,20,100,75],[45,77,73,73],[61,83,81,72]];function Cs(e){if(!e)return new Bt(1,1.42).translate(0,.577,0);const t=new Bt(1,1.42,1,3),o=[1.075,.6,.2,-.12],s=t.attributes.position;for(let n=0;n<s.count;n++)s.setY(n,o[n>>1]);return t}const l0=c0.map(e=>new _t(...e).multiplyScalar(.01));function f0(e,t,o){o&&(e.uniforms.crownWidths={value:l0});const s=o?`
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
    `)}function h0(e){const t=et(845809),o=[],s=368,{route:n}=e.survey,a=[];if(n){const i=1100+s*.71,[r,h,l,f]=n.bounds.map(c=>Math.floor(c/s));for(let c=r-4;c<=h+4;c++)for(let p=l-4;p<=f+4;p++)n.distance((c+.5)*s,(p+.5)*s)<i&&a.push([c,p])}else for(let i=-4;i<4;i++)for(let r=-11;r<4;r++)a.push([i,r]);for(const[i,r]of a){const h=[],l=i*s,f=r*s,c=41,p=s/c;for(let d=0;d<c;d++)for(let u=0;u<c;u++){const m=l+(u+t())*p,g=f+(d+t())*p,v=n?n.distance(m,g):Math.hypot(m,Math.max(0,g,-g-2600));if(v>(n?1100:1530)||n&&v<250||e.survey.green&&!e.survey.green(m,g))continue;const x=Wi(e.survey,m,g),w=W(.014*m,.017*g),y=H(.3,.86,x+.26*w),b=H(.65,.89,w)*(.27+.6*W(.061*m,.056*g));if(t()>y+b)continue;const k=!n&&v<309?e.nearest(m,g).d:v;if(k<127||t()>(n?H(245,300,k):H(127,203,k)))continue;const M=(8.6+7.61*w+6*x+7*t())*(.78+.22*y),z=Q(e.andes?w>.55?6257214:4941112:w>.58?6055996:5661004,.51+.57*t()),C=e.trees?.length>=14,S=e.andes?t()<.5?4:t()<.6?6:0:C&&t()<.72?t()<.533?8:t()<.68?9:10:t()<.48?0:t()<.67?1:2,_=e.ground(m,g)-.35,P=M*((C?1.03:1.17)+.54*t());e.survey.hills&&xi(e.survey.hills,m,g,_+M)||h.push({x:m,y:_,z:g,h:M,pigment:z,width:P,kind:S,a:t()})}h.length&&o.push(h)}return o}function d0(e,t,o){const s=new Ct;for(const n of h0(e)){const a=Cs(e.trees?.length>=14),i=new Ke(new Float32Array(n.length*2),2);a.setAttribute("cell",i);const r=new Zt(a,o,n.length);for(let h=0;h<n.length;h++){const l=n[h],f=l.width*t[l.kind].aspect;i.setXY(h,l.kind%2*4+Math.floor(l.a*4),Math.floor(l.kind/2)),s.set(f,0,.039*l.h,l.x,0,l.h,0,l.y,0,0,0,l.z,0,0,0,1),r.setMatrixAt(h,s),r.setColorAt(h,l.pigment)}r.computeBoundingSphere(),r.layers.enable(pt),r.name="Mărișel • distant spruce",r.renderOrder=-9,e.put(r,1410,!0)}}function u0(e){const t=[[.42,.82,.59],[2.67,1,.48],[4.4,.74,.72]];let o=0,s=1;function n(r,h){const l=[],f=[],c=[],p=[],{position:d,color:u,uv:m}=r.attributes;for(const[g,v,x]of t){const w=l.length/3,y=Math.cos(g),b=Math.sin(g);for(let k=0;k<d.count;k++){const M=d.getX(k),z=d.getY(k),C=d.getZ(k),_=x*(1-(1-z)**3)+M*1.12,P=C*1.28+.09*z*z,A=y*_-b*P,D=b*_+y*P,L=v*z*(.36+.64*z)-.01;o=Math.max(o,Math.hypot(A,D)),h&&(s=Math.min(s,L)),l.push(A,L,D);const T=.58+.52*H(.06,.84,L);f.push(u.getX(k)*T,u.getY(k)*T,u.getZ(k)*T),c.push(m.getX(k),m.getY(k))}for(const k of r.index.array)p.push(w+k)}return dt(l,p,f,c)}const a=n(e.wood,!1),i=n(e.crown,!0);return{wood:a,crown:i,aspect:2.08*o,foot:s,layered:!0,atlas:e.atlas}}function p0(e,t,o){const s=et(1367),{track:n,ground:a}=e,i=n.width*.5,r=(h,l,f,c,p)=>{const d=X(l,f*c,0,(s()-.5)*7.89),{x:u,z:m}=d;if(n.gallery&&h>n.gallery[0]-4&&h<n.gallery[1]+4&&f<14||h<26&&f<i+5.23||h>n.length-14&&f<i+6.46||e.cascade?.clear(u,m,3.8))return;const g=a(u,m),v=Math.hypot(a(u+1.1,m)-g,a(u,m+1.1)-g)/1.1;if(v>1.16)return;const x=W(m*.028+3*u*.004,g*.01),w=W(u*.068,m*.077)*.6+.4*W(u*.026,m*.019),y=W(u*.18,m*.213),b=w+.21*y-.25*v+.081*s(),k=n.startAltitude+g,M=1-H(1671,1789,k+52*(x-.51));if(p&&M<.23)return;if(f>13&&x>.41&&M>.12&&s()<M**.76&&b>.225){const D=1.28+M*(3.74+12.81*s());if(!o(u,m,.67+.097*D))return;const L=D<4.2?9:s()<.46?3:s()<.78?10:s()<.45?13:1,T=Q(w>.57?5728074:5530714,.76+.62*s());t(d,L,D,D*(.78+.49*s()),T);return}if(p||b<.47||f>71||s()>1-H(1911,2070,k))return;const C=.47+(.49+1.91*(b-.47))*(.47+1.11*s()),S=C*(.41+.34*s());if(!o(u,m,.46+.11*S))return;const _=s()<.61,P=_?15:s()<.51?7:14,A=_?y>.43?4742201:6057543:y>.66?8938802:8557378;t(d,P,S,C*(.71+.39*s()),Q(A,(.81+.55*s())*(_?1.32:1.04)))};for(let h=-53;h<n.length+95;h+=3.27){const l=n.sample(h);for(const f of[-1,1])for(let c=0;c<9;c++){const p=i+1.89+64*s()**1.95;r(h,l,p,f,!1)}if(h<1087)for(let f=0;f<15;f++)r(h,l,66+168*s(),Vo(h),!0)}}const Fo=Z,He=48,m0=(e,t)=>Math.floor(e/He)*65536+Math.floor(t/He),ao=.8,Hi=.064,Xi=.32,Ki=.59,g0=e=>nt(e*Hi+Xi,Ki,1),Ta=`clamp(h*${Hi}+${Xi},${Ki},1.)`,Ps=128;function x0(e,t,o,s,n,a){const i=new Qe,r=new ri(-4,4,o.height/(o.width*.25),0,.1,8);r.position.z=3;const h=new ae({map:n,vertexColors:!0,side:ct,alphaTest:.32,toneMapped:!1}),l=a.map(u=>new ae({map:u,vertexColors:!0,side:ct,alphaTest:.48,toneMapped:!1})),f=new ae({map:s,vertexColors:!0,side:ct,toneMapped:!1});for(const[u,m]of t.entries())if(m)for(let g=0;g<4;g++){const v=new $t;v.position.set(-3.5+u%2*4+g,Math.floor(u/2)+.094,0),v.scale.set(1/m.aspect,1/1.42,1);for(const[x,w]of[[m.wood,f],[m.crown,m.layered?l[m.atlas]:h]]){const y=new st(x,w);y.rotation.y=g*at/4,v.add(y)}i.add(v)}const c=e.getRenderTarget(),p=e.getClearColor(new vt),d=e.getClearAlpha();try{e.setRenderTarget(o),e.setClearColor(0,0),e.clear(),e.render(i,r)}finally{e.setRenderTarget(c),e.setClearColor(p,d),h.dispose(),f.dispose();for(const u of l)u.dispose()}}function v0(e,t,o,s,n,a){const i=!!e.andes,r=new gt({map:o,side:ct,vertexColors:!0,transparent:!0,forceSinglePass:!0}),h=new gt({map:s,vertexColors:!0,transparent:!0}),l=new ae({map:t.texture,side:ct,transparent:!0,forceSinglePass:!0,depthWrite:i,alphaTest:.31}),f=new Gn({map:t.texture,side:ct,transparent:!0,forceSinglePass:!0,colorWrite:!1,alphaTest:.31}),c=new Gn({depthPacking:Qr,map:t.texture,side:ct,alphaTest:.31}),p=g=>f0(g,t,e.trees?.length>=14);c.onBeforeCompile=p,f.onBeforeCompile=g=>{p(g),Object.assign(g.uniforms,a),g.vertexShader=`
      uniform int overlapCount;
      uniform vec3 eye;
      uniform float threshold,forestRange;
      varying float strength;
    `+g.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float reach=distance(instanceMatrix[3].xz,eye.xz);
      float h=instanceMatrix[1].y;
      float zone=threshold*${Ta};
      // Solid cards have already written their own depth.
      if(${i}||gl_InstanceID>=overlapCount||reach<.69*zone){
        gl_Position=vec4(0.,0.,2.,1.);
        return;
      }
      int species=int(cell.y)*2+(int(cell.x)/4);
      float limit=(species==7||species>=14)?${Ps.toFixed(1)}:forestRange;
      strength=smoothstep(.57*zone,.9226*zone,reach)*(1.-smoothstep(.79*limit,limit,reach));
    `),g.fragmentShader=`varying float strength;
`+g.fragmentShader.replace("#include <alphatest_fragment>",`
        diffuseColor.a*=strength;
        #include <alphatest_fragment>
      `)};function d(g,v,x,w=!1){const y=w?"gl_InstanceID<overlapCount":v?"lod<=0.":"lod>=1.";v&&(p(g),g.vertexShader=`varying vec4 support;
`+g.vertexShader.replace("vMapUv=(vec2(card.x",`
          // The stem is often narrower than the last mip's coverage.
          float scaleX=instanceMatrix[0].x;
          support.xyz=vec3(card.x*scaleX,card.y,instanceMatrix[1].y);
          vMapUv=(vec2(card.x`),g.fragmentShader=`varying vec4 support;
`+g.fragmentShader),Object.assign(g.uniforms,a);const b=`
      varying float lod;
      ${w?"uniform int overlapCount;":""}
      uniform vec3 eye;
      uniform float threshold;
      uniform float forestRange;
      uniform float windTime;
      uniform vec3 skyFill;
      uniform vec3 canopySun;
      uniform float sunStrength;
    `,k=x?`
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
    `:"";g.vertexShader=b+g.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec3 rootToEye=instanceMatrix[3].xyz-eye;
        float reach=length(rootToEye.xz);
        float h=${v?"instanceMatrix[1].y":"length(instanceMatrix[1].xyz)"};
        float zone=threshold*${Ta};
        lod=clamp((reach/zone-.57)/.43,0.,1.);
        // A tree's whole batch entry shares a root and height. Collapse
        // the unused representation before rasterising it. A zero-weight
        // card can cover most of the view as we pass under a large spruce.
        // Depth and reflection cameras still need their own silhouettes.
        if(${y}){
          gl_Position=vec4(0.,0.,2.,1.);
          return;
        }
        ${v?`
          int species=int(cell.y)*2+(int(cell.x)/4);
          float limit=(species==7||species>=14)?${Ps.toFixed(1)}:forestRange;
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
        ${k}
        ${z}
      `),g.fragmentShader=`varying float lod; uniform float clearDepth;
`+g.fragmentShader.replace("#include <alphatest_fragment>",`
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
      `),x&&(g.fragmentShader=`uniform float sunStrength;
`+g.fragmentShader.replace("#include <shadowmap_pars_fragment>",`
          #include <shadowmap_pars_fragment>
          #include <shadowmask_pars_fragment>
        `).replace("#include <opaque_fragment>",`
          float block=(1.-getShadowMask())*(1.-lod)*(.16+.48*sunStrength)${i?"*.6":""};
          outgoingLight=diffuseColor.rgb*(1.-block*vec3(1.09,1.,.87));
          #include <opaque_fragment>
        `)),v||ft(g,e,x?.93:1.04)}h.onBeforeCompile=g=>d(g,!1,!1),r.onBeforeCompile=g=>d(g,!1,!0);const u=n.map(g=>{const v=r.clone();return v.map=g,v.onBeforeCompile=r.onBeforeCompile,v.customProgramCacheKey=()=>"canopy-sway"+i,v});l.onBeforeCompile=g=>d(g,!0,!1);const m=l.clone();return m.depthWrite=!0,m.onBeforeCompile=g=>d(g,!0,!1,!0),m.customProgramCacheKey=()=>"canopy-depth-colour-"+i+t.height,h.customProgramCacheKey=()=>"conifer-wood"+i,r.customProgramCacheKey=()=>"canopy-sway"+i,l.customProgramCacheKey=()=>"canopy-distance-"+i+t.height,c.customProgramCacheKey=()=>"canopy-shadow-"+t.height,f.customProgramCacheKey=()=>"canopy-depth-"+i+t.height,{crown:r,layers:u,trunk:h,far:l,outer:m,depth:c,silhouette:f}}function b0(e){const{forest:t,alpine:o,track:s,gorge:n,steppe:a}=e,i=et(579+s.length),r=new Map,h=new Map,l=e.trees?.length>=14,f=s.width*.5,c=(g,v)=>Math.floor(g/3)*65536+Math.floor(v/3);function p(g,v,x){const w=c(g,v);for(let y=-1;y<=1;y++)for(let b=-1;b<=1;b++){const k=h.get(w+65536*y+b);if(k&&k.some(M=>(g-M.x)**2+(v-M.z)**2<x**2))return!1}return h.has(w)||h.set(w,[]),h.get(w).push({x:g,z:v}),!0}function d(g,v,x,w,y){const{x:b,z:k}=g;if(a&&e.bales?.some(j=>(j.x-b)**2+(j.z-k)**2<(x>4?9:2.27))||e.cascade?.clear(b,k,1.86)||e.hamlet?.clear(b,k,x>4?1.67:.7)||s.clearView?.(b,k)||e.creek?.clear(b,k)||e.plots?.clear(b,k,.81))return;for(const j of e.sightLines){const F=j.heading,U=b-j.x,B=k-j.z,q=U*Math.sin(F)-B*Math.cos(F);if(q>1.3||q<-11)continue;const N=U*Math.cos(F)+B*Math.sin(F);if(Math.abs(N)<j.width*.5+Math.min(1.7,w*.53))return}const M=(g.perch??e.ground(b,k))-(n?Math.min(.54,.048+.025*x):.014),z=at*i(),C=(i()-.47)*(vn(v)?.087:.19);let S=w*(.79+.41*i());const _=(.73+.54*i())*(v===7?1.18:1),P=e.nearest(b,k);if(e.hamlet&&(Pf(b,k,P,x)||e.hamlet.rails?.clear(b,k,x>4?1.38:.48)))return;if(a){if(i1(P.s,P.lateral)||e.vines?.inside(b,k,x>4?2.45:.73))return;if(x>4){const{s:j,lateral:F}=P,U=j<730?-7.04:j>837&&j<1510||j>2490?7.04:0;if(U&&Math.abs(F-U)<5.4)return}}if(e.control&&e.control.extent(P)<(x>4?1.52:.26))return;if(n&&g.perch===void 0){if(P.s>317&&P.s<414&&P.d<10)return;if(P.s>1070&&P.s<2900){const j=P.s<1958==P.lateral>0;if(P.d<(j?9.32:6.25))return}}const A=v===7||v===14?1.06:x<6?1.58:2.17;if(P.d<f+A&&!s.layby)return;const D=v===15?e.pine:e.trees?.[v];if(D&&!s.layby){if(e.plots&&x>2)for(const F of e.plots.sites){if(F.kind!=="cabin"||Math.abs(F.s-P.s)>43)continue;const U=b-F.x,B=k-F.z,q=F.y+8.81-M;if(q<D.foot*x||M+x<F.y)continue;const N=Math.abs(U*F.u+B*F.v)-6.21,G=Math.abs(U*F.v-B*F.u)-5.29,V=Math.hypot(Math.max(0,N),Math.max(0,G))-.22-Math.abs(C)*Math.min(q,x),I=Math.min(1,V/(Math.max(w,S)*D.aspect*.5));if(I<.38)return;w*=I,S*=I}const j=P.y-M+3.68;if(Math.min(D.foot,.178)*x<j){const F=P.d-f-.26-Math.abs(C)*nt(j,0,x),U=Math.max(w,S)*D.aspect*.5,B=Math.min(1,F/U);if(B<.42)return;w*=B,S*=B,D.foot<.141&&(x*=Math.sqrt(B))}}const L=m0(b,k);r.has(L)||r.set(L,[]);const T=v===4||v===12,R=Q(vn(v)?15390924:T?16775668:16375749,_*(T?1.7:1.04));v!==7&&v<14&&g.perch===void 0&&x>2.65&&P.d<100&&e.course?.post({x:b,y:M,z:k},nt(.013*x,.062,.36),x*.81,"tree"),r.get(L).push({x:b,y:M,z:k,kind:v,h:x,width:w,depth:S,lean:C,a:z,pigment:y,trunk:R})}const u=o?140:t?99:186;function m(g){if(s.layby||g>=0&&g<=s.length)return s.sample(g);const v=s.sample(nt(g,0,s.length)),x=g-v.s;return v.x+=Math.sin(v.heading)*x,v.z-=Math.cos(v.heading)*x,v}if(e.andes&&e.survey)gf(e,d,i,W);else if(!o)for(let g=-133;g<s.length+163;g+=1.83){const v=m(g);for(const x of[-1,1]){const w=t?16:n?13:a?2:7;for(let y=0;y<w;y++){const b=(y+i())/w,k=f+(t?2.16:4)+b*u,M=X(v,k*x,0,(i()-.5)*(7+b*21)),{x:z,z:C}=M,S=W(.016*z,.018*C),_=W(.064*z,.052*C),P=W(g*.009+x*4,5.23+b);if(t){const B=(.32+.36*_+.47*S)*(.68+.46*P);if(i()>B||P<.235&&k<26)continue}else{const B=e.survey?Wi(e.survey,z,C):0;if(a&&(W(.009*z,.025*C)<.65||_<.63||e.ground(z,C)<e.waterLevel+1.4))continue;const q=nt(2.66*S+.66*_-1.19)*(.56+.63*b);if(i()>Math.min(1,.84*q+.89*B+(n?.23:0)))continue}if(e.buildings.some(B=>(M.x-B.x)**2+(M.z-B.z)**2<(B.r+1.6)**2)||(k<34||k>52&&Math.abs(v.curvature)>.017)&&(g<0||g>s.length?Math.hypot(k,Math.max(0,-100-g,g-s.length-110)):e.nearest(z,C).d)<f+(t?2.21:n?2.56:4.71)||!p(z,C,t?2.41:n?3.58:4.12))continue;if(l&&!s.layby){const B=!t&&b<.23,q=W(z*.021+.36,C*.018),N=B&&e.hamlet?.near(z,C),G=a?0:n?.62+.48*S-.34*(1-b):t?.588+.41*_-.254*P-.105*(1-b):N?.11:B?.25+.33*_:.54+.34*S,V=i(),I=i(),O=V<G,Y=O?I<.19?0:I<.33?1:I<.42?2:I<.52?3:I<.723?8:I<.914?9:I<.986?10:13:I<.116?4:I<(N?.41:.636)?6:I<(N?.87:.76)?11:12,E=nt(.48*i()+.32*q+.18*_+.07*S),$=(t?12.4:n?10.3:7.8)+(t?17:15.8)*E,J=O?Y===3?3.2+E*10:Y===9?$*(.41+.56*i()):$:Y===11?3.3+6.6*E:(N?4.7:6.4)+(t?13:10.73)*E,tt=J*(O?.79+.47*i():Y===4?.94+.62*i():.77+.434*i()),K=.61*W(z*.031,C*.037)+.39*i(),rt=(.668+.714*i())*(t?O?.88:1.37:O?.956:1.29),it=O?Y===13?9070397:K>.62?6977098:K>.43?6123855:5466461:n?K>.78?12041561:K>.59?9479746:K>.395?7705665:5732408:a?K>.7?12696945:K>.53?10789974:9016392:t?K>.72?13258258:K>.535?14128935:K>.41?11903794:7768643:K>.78?11825191:K>.59?12031808:K>.395?9605952:6651975;d(M,Y,J,tt,Q(it,rt));continue}const A=t?i()<.76+.47*_-.13*P:i()<nt(_*1.35-.48),D=A?i()<.16?3:i()<(s.layby?.46:.29)?2:i()<.46?1:0:i()>.32?4:6,L=nt(.39*i()+.46*S+.23*_),T=A?D===3?4+L*10:10.8+20*L:t?5+L*13:4+L*12.4,R=T*(A?.79+.47*i():t?.71+.53*i():.88+.77*i()),j=.59*W(z*.031,C*.037)+.41*i(),F=(.63+.59*i())*(t?1:A?.86:1.09),U=A?Q(_>.47?6519656:6912081,F):Q(j>.77?11825704:j>.57?12359222:j>.4?10263362:7899204,F);d(M,D,T,R,U)}}}if(!e.andes)for(let g=-48;g<s.length+70;g+=o?3.5:1.24){const v=m(g);for(const x of[-1,1]){const w=W(.065*g+x*42,.31);if(i()>(o?.52:t?1.25:n?1.49:a?.245:.84)*w)continue;const y=1+Math.floor(i()*(t?4:n?3:2));for(let b=0;b<y;b++){const k=f+1.41+i()**1.21*(t?9:o?6:8),M=X(v,k*x,0,(i()-.5)*5.7);if((g<10&&g>-10||g>s.length-8&&g<s.length+5)&&k<f+5.9||x>0&&g>33&&g<71&&k<f+4.4||e.buildings.some(T=>(M.x-T.x)**2+(M.z-T.z)**2<(T.r+.6)**2))continue;const z=!o&&i()<(t?.38:n?.31:a?0:.095)&&k>f+3,C=o?.22+.74*i():z?1.29+i()*5.28:.67+3.1*w*i(),S=C*(z?1.42:.93+.69*i()),_=W(M.x*.07,M.z*.07)*.74+.26*i(),P=n?_>.73?10333769:_>.58?8757301:_>.29?6982194:5339187:t&&!s.layby?_>.71?14177815:_>.584?14980916:_>.455?11118385:_>.32?9675338:6521907:_>.77?13668657:_>.61?12627266:_>.37?9871938:7702321,A=l&&W(M.x*1.05,M.z*1.73)>.57?14:7,D=o||!l?1.44:z?1.01:A===14?1.32:t?.798:.602,L=Q(z?7702880:o?8618838:P,(.78+.74*i())*D);d(M,z?C<2.8?5:3:A,C,S,L)}}}if(n){const g=(x,w,y,b)=>{const k=b?1.16+4.4*i()**1.4:6.4+12.3*i(),M=i()<(b?.19:y>.74?.87:.42),z=M?b?3:i()<.46?1:8:b?i()<.28?14:7:i()<.43?6:11;p(x,w,b?1.64:3.26)&&d({x,z:w},z,k,k*(M?.67+.44*i():.84+.73*i()),Q(M?5400648:b?i()<.5?7505977:9219387:8363592,.66+.74*i()))};let v=0;for(const x of e.creek.rows){if(v++%2)continue;const w=W(x.length*.044,.51);for(const y of[-1,1]){if(i()>.3+.77*w)continue;const b=y*(x.radius+.44+i()**1.84*8.46);g(x.x+b*x.dx,x.z+b*x.dz,w,Math.abs(b)<x.radius+2.25||i()<.38)}}for(let x=68;x<s.length-50;x+=1.17){const w=s.sample(x);for(const y of[-1,1]){if(x>1050&&x<2900&&y===(x<1958?1:-1))continue;const b=f+1.87+i()**1.23*19.76,k=X(w,b*y),M=e.ground(k.x,k.z),z=Math.hypot(e.ground(k.x+1,k.z)-M,e.ground(k.x,k.z+1)-M);z<2.1&&W(x*.045,b*.16)>.23&&g(k.x,k.z,z,b<7.2||i()<.51)}}}if(a&&l){const g=et(289512);for(const v of e.buildings){const{s:x,lateral:w}=e.nearest(v.x,v.z),y=s.sample(x),b=Math.sign(w),k=Math.abs(w),M=4.26+g(),z=g()<.54?6:11;for(let C=0;C<5;C++)for(let S=-3;S<=3;S++){if(C<2&&Math.abs(S)<2||g()<.27)continue;const _=k+(C-.6)*M+(g()-.5)*1.25,P=X(y,_*b,0,S*M+g()*1.7),{x:A,z:D}=P;if(e.nearest(A,D).d<9.56||e.ground(A,D)<e.waterLevel+1.3||e.buildings.some(R=>(A-R.x)**2+(D-R.z)**2<(R.r+1.9)**2)||!p(A,D,3.38))continue;const L=3.81+g()*2.57+(C===4?2:0),T=g()<.14?12:z;d(P,T,L,L*(.92+.48*g()),Q(T===12?9019472:g()<.57?6847026:9545280,.83+g()*.52))}}}for(const g of e.ledges||[])p(g.x,g.z,2.4)&&d({x:g.x,z:g.z,perch:g.y},i()>.5?9:1,g.h,g.h*(.62+.23*i()),Q(5467717,.7+.81*i()));if(o&&l&&p0(e,d,p),t&&l&&!s.layby){const g=s.sample(s.length);for(let v=0;v<1480;v++){const x=s.length+112+i()*99,w=(i()-.5)*122,y=X(g,w,0,x-s.length);if(!p(y.x,y.z,2.4))continue;const b=16+14*W(.089*w,.047*x)+i()*11,k=i()<.39?8:i()<.28?10:i()<.7?1:0;d(y,k,b,b*(.46+.38*i()),Q(6453084,.46+.32*i()))}}if(s.layby){for(let g=0;g<305;g++){const v=4.26+Math.pow(i(),1.38)*27,x=.31+i()*39-2*v*.26;if(e.nearest(v,x).d<f+1.18||!p(v,x,1.35))continue;const w=12+15*i(),y=Math.floor(3*i());d({x:v,z:x},y,w,w*(.78+i()*.45),Q(6845520,.78+.53*i()))}for(let g=0;g<89;g++){const v=4.54+Math.pow(i(),1.32)*9.2,x=-2+15.2*i();if(e.nearest(v,x).d<f+.97||!p(v,x,.78))continue;const w=.55+2.86*i()**1.7,y=i()<.24,b=y?6714958:i()<.31?13010995:i()<.52?12233805:8491827;d({x:v,z:x},y?5:l?14:7,w,w*(1.12+.55*i()),Q(b,.81+1.39*i()))}}return r}function y0(e){let t=0;for(const o of e.values())t+=o.length;return Math.max(1,t)}function w0(e){e.alpine&&e.trees?.[9]&&(e.pine=u0(e.trees[9]));const t=b0(e),o=e.pine?[1,3,7,9,10,13]:[7],s=Array.from({length:Math.max(e.trees?.length||0,8)},(n,a)=>e.alpine&&!o.includes(a)?null:e.trees?.[a]??ia(a));return e.trees?.length===14&&s.push(ia(7)),e.pine&&s.push(e.pine),e.woodland={beds:t,models:s,cell:He},e.woodland}const ja=160;function M0(e){const t=new Map;for(const o of e.values())for(const s of o){const n=s.kind===7||s.kind>=14,a=Math.floor(s.x/ja)+" "+Math.floor(s.z/ja)+(n?" shrub":"");let i=t.get(a);i||t.set(a,i={shrub:n,trees:[]}),i.trees.push(s)}return[...t.values()]}function k0(e,t,o,s){const n=Cs(e.trees?.length>=14),a=new Ct;return M0(t).map(({shrub:i,trees:r})=>{const h=new Gt;h.setIndex(n.index);for(const[u,m]of Object.entries(n.attributes))h.setAttribute(u,m);const l=new Ke(new Float32Array(r.length*2),2);h.setAttribute("cell",l);const f=new Zt(h,s.far,r.length),c=new vo,p=new Fo;let d=0;return r.forEach((u,m)=>{const g=u.width*o[u.kind].aspect,v=-Math.sin(u.lean)*u.h;a.set(g,0,v*Math.cos(u.a),u.x,0,u.h,0,u.y,0,0,-v*Math.sin(u.a),u.z,0,0,0,1),f.setMatrixAt(m,a),f.setColorAt(m,u.pigment),l.setXY(m,u.kind%2*4+Math.round(4*u.a/at)%4,Math.floor(u.kind/2)),d=Math.max(d,g+Math.abs(v)+.42*u.h),c.expandByPoint(p.set(u.x,u.y,u.z)).expandByPoint(p.set(u.x,u.y+u.h,u.z))}),f.boundingSphere=c.expandByScalar(d).getBoundingSphere(new Pn),f.matrixAutoUpdate=!1,f.layers.enable(pt),f.castShadow=!0,f.customDepthMaterial=s.depth,f.name="Stand of trees",e.group.add(f),{o:f,shrub:i}})}function z0(e){const{beds:t,models:o}=w0(e);e.canopy=s1(e,t);const s=e.texture("/ground/fir_tree_01_bark_diff.webp"),n=[];e.trees&&n.push(e.texture("/ground/canopy.webp")),e.trees?.length>6&&n.push(e.texture("/ground/stand.webp"));for(const D of n)D.anisotropy=1;const a=Ql(),i=e.alpine?160:ve?128:256,r=new Le(8*i,(o.length>8?16:8)*i,{minFilter:ie,magFilter:Pt,generateMipmaps:!0,colorSpace:Yt,depthBuffer:!0}),h={overlapCount:{value:0},clearDepth:{value:0},eye:{value:new Fo},threshold:{value:40},windTime:{value:0},forestRange:{value:1270},skyFill:{value:new vt(1,1,1).multiplyScalar(e.climate.leaf)},canopySun:{value:new Fo(...Je(e.track)).normalize()},sunStrength:{value:Math.min(1,e.climate.sun*.24)}},l=v0(e,r,a,s,n,h),f=e.survey&&!e.alpine;if(f&&!e.steppe){const D=l.far.clone();D.depthWrite=!0,D.onBeforeCompile=l.far.onBeforeCompile,D.customProgramCacheKey=l.far.customProgramCacheKey,d0(e,o,D)}e.prepareWoodland=D=>x0(D,o,r,s,a,n),e.disposeWoodland=()=>{r.dispose(),l.depth.dispose(),e.canopy?.map.dispose()};const c=[];function p(D,L,T){const R=new Zt(D,L,T);return R.count=0,R.frustumCulled=!1,R.matrixAutoUpdate=!1,R.instanceMatrix.setUsage(Qt),R.instanceColor=new Ke(new Float32Array(3*T),3),R.instanceColor.setUsage(Qt),R.boundingSphere=new Pn(new Fo,1),c.push(R),e.group.add(R),R}const d=o.map((D,L)=>{if(!D)return;const T=e.andes?480:L===7||L===14?283:228,R=p(D.wood,l.trunk,T);R.receiveShadow=!0;const j=p(D.crown,D.layered?l.layers[D.atlas]:l.crown,T);j.receiveShadow=!0,R.renderOrder=-7;const F=L===14||L===7||L===5||L===15;return j.renderOrder=F?-5.8:L===3||L===11?-5.9:-6,e.mirrorDetail?.register(R,null),e.mirrorDetail?.register(j,null),e.track.layby&&(R.layers.enable(pt),j.layers.enable(pt)),{trunk:R,crown:j}}),u=e.andes?k0(e,t,o,l):null,m=u?1:y0(t),g=Cs(e.trees?.length>=14),v=new Ke(new Float32Array(m*2),2);v.setUsage(Qt),g.setAttribute("cell",v);const x=p(g,l.outer,m);x.layers.enable(pt);let w;e.captureTrees=D=>{D&&(w=h.threshold.value),h.threshold.value=D&&!e.track.layby?.01:w};const y=Cs(e.trees?.length>=14);y.setAttribute("cell",v);const b=new Zt(y,l.silhouette,1);b.instanceMatrix=x.instanceMatrix,b.boundingSphere=x.boundingSphere,b.count=0,b.matrixAutoUpdate=!1,b.frustumCulled=!1,b.castShadow=!0,b.customDepthMaterial=l.depth,b.renderOrder=-5,b.name="Crown depth and sunlight",e.group.add(b),e.mirrorDetail?.register(b,null);const k=new Zt(g,l.far,1);k.instanceMatrix=x.instanceMatrix,k.instanceColor=x.instanceColor,k.boundingSphere=x.boundingSphere,k.count=0,k.matrixAutoUpdate=!1,k.frustumCulled=!1,k.layers.enable(pt),k.renderOrder=-8,k.name="Crown transitions",e.group.add(k),x.renderOrder=-8.5;const M=new _e,z=new Fo,C=16,S=new Array(1280*C);let _;function P(D,L){D.setMatrixAt(D.count,M.matrix),D.setColorAt(D.count++,L)}function A(D,L,T){const R=D.position;z.copy(R),h.threshold.value=T,h.forestRange.value=L,L=u?T+ao:L+ao;for(const V of c)V.count=0,V.boundingSphere.center.copy(R);const j=Math.floor((R.x-L)/He),F=Math.floor((R.x+L)/He),U=Math.floor((R.z-L)/He),B=Math.floor((R.z+L)/He);S.fill(null,0,Math.floor(L*C)+1);for(let V=j;V<=F;V++)for(let I=U;I<=B;I++){const O=t.get(V*65536+I);if(O)for(const Y of O){const E=(Y.x-R.x)**2+(Y.z-R.z)**2;if(E>L*L||(Y.kind===7||Y.kind>=14)&&E>(Ps+ao)**2)continue;const $=Math.floor(Math.sqrt(E)*C);Y.next=S[$],S[$]=Y}}function q(V){for(let I=S[V];I;I=I.next){const O=T*g0(I.h)+ao;if(V<=O*C){const{trunk:tt,crown:K}=d[I.kind];tt.count<tt.instanceMatrix.count&&(M.position.set(I.x,I.y,I.z),M.rotation.set(0,I.a,I.lean,"YXZ"),M.scale.set(I.width,I.h,I.depth),M.updateMatrix(),P(tt,I.trunk),P(K,I.pigment))}if(u)continue;const Y=o[I.kind],E=I.width*Y.aspect,$=-Math.sin(I.lean)*I.h;M.matrix.set(E,0,$*Math.cos(I.a),I.x,0,I.h,0,I.y,0,0,-$*Math.sin(I.a),I.z,0,0,0,1);const J=Math.round(4*I.a/at)%4;v.setXY(x.count,I.kind%2*4+J,Math.floor(I.kind/2)),P(x,I.pigment)}}const N=Math.ceil((T+ao)*C);for(let V=N;V>=0;V--)q(V);k.count=h.overlapCount.value=x.count,k.visible=k.count>0;for(let V=Math.floor(L*C);V>N;V--)q(V);function G(V,I){V.clearUpdateRanges(),V.addUpdateRange(0,I*V.itemSize),V.needsUpdate=!0}u||G(v,x.count),b.count=x.count,b.visible=x.count>0;for(const V of c)V.visible=V.count>0,V.visible&&(G(V.instanceMatrix,V.count),G(V.instanceColor,V.count))}e.updateWoodland=(D,L,T,R,j=0)=>{h.clearDepth.value=j,h.windTime.value=R===void 0?h.windTime.value+D*1.46:R*1.46,h.skyFill.value.setScalar(e.climate.leaf),h.sunStrength.value=Math.min(1,e.climate.sun*.24);const{plants:F}=Ts(T),U=F==="low"||F==="minimum",B=F==="high"||F==="ultra";h.eye.value.copy(L.position);const q=(e.forest?e.track.layby?212:344:e.alpine?442:e.gorge?865:f?1270:415)*({minimum:.6,low:.76,ultra:e.andes?1.35:1}[F]||1);if(u)for(const{o:N,shrub:G}of u){const V=(G?Ps:q)+N.boundingSphere.radius,I=L.position.distanceToSquared(N.boundingSphere.center);N.visible=I<V*V,N.renderOrder=-8.9+.8*Math.min(1,Math.sqrt(I)/2400)}_===F&&z.distanceToSquared(L.position)<ao**2||(_=F,A(L,q,e.andes?{minimum:15,low:27,medium:40,high:52,ultra:72}[F]:U?21:e.track.layby?60:B?44:32))}}function wo(e=!1){const t=[],o=[],s=[],n=[];for(let a=0;a<(e?1:2);a++)for(let i=0;i<3;i+=e?2:1){const r=i-1,h=(1-r*r)*.19,l=a?h:r,f=a?r:h,c=t.length/3;t.push(l,0,f,l+r*.046,1,f-.066),o.push(.5+.496*r,.003,.5+.496*r,.997),s.push(.39,.42,.45,1.08,1.06,1.04),i&&n.push(c-2,c-1,c,c,c-1,c+1)}return dt(t,n,s,o)}function En(e,t=!1){const o=e.texture("/ground/verge.webp");o.anisotropy=4;const s=new gt({map:o,vertexColors:!0,side:ct,alphaTest:.16,alphaToCoverage:!0});return s.onBeforeCompile=n=>{ft(n,e,1.16),Dt(n,e,.87),Object.assign(n.uniforms,{vergeTime:e.lampUniforms.rainClock,breeze:{value:e.climate.wind},leafChance:{value:t?.032:e.andes&&!e.track.hills?.03:e.forest?.35:e.alpine?.064:.18}}),n.vertexShader=`
      uniform float vergeTime,breeze,leafChance;
      varying vec3 bankNormal;
      varying float leafy;
    `+n.vertexShader.replace("#include <uv_vertex>",`
      #include <uv_vertex>
      vec2 bed=instanceMatrix[3].xz;
      float cell=fract(52.982*fract(dot(bed,vec2(.12737,.06528))));
      float zone=fract(8.42*cell+dot(bed,vec2(.172,.027)));
      float v0=step(.49,zone)+step(.77,zone);
      float row=mix(v0,3.,step(1.-leafChance,cell));
      leafy=step(2.9,row);
      // The two directions have different silhouettes.
      float colIndex=floor(4.*fract(cell*5.13+float(gl_VertexID/6)*.41));
      vMapUv=.25*(vec2(colIndex,3.-row)+vMapUv);
    `).replace("#include <begin_vertex>",`
      #include <begin_vertex>
      bankNormal=mat3(viewMatrix)*normalize(cross(instanceMatrix[2].xyz,instanceMatrix[0].xyz));
      float wind=vergeTime*(1.71+breeze*.19)+dot(bed,vec2(.71,.34));
      float gust=.71*sin(wind)+.29*sin(2.72*wind+position.x*2.7+zone*3.);
      vec2 drift=normalize(instanceMatrix[0].xz+vec2(.0001));
      vec2 rightward=vec2(drift.x,drift.y);
      transformed.xz+=rightward*position.y*(.032+breeze*.021)*gust;
      transformed.y*=1.-leafy*.24;
    `),n.fragmentShader=`varying vec3 bankNormal; varying float leafy;
`+n.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        float laneDistance=length(vViewPosition);
        // Keep fine stalks visible through the mip chain. The masks have
        // padded colour beyond their silhouettes to avoid dark outlines.
        diffuseColor.a*=1.+${t?"1.31":".91"}*smoothstep(3.,29.,laneDistance);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.76,1.,.79),leafy);
      `).replace("#include <normal_fragment_begin>",`
        #include <normal_fragment_begin>
        vec3 up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;
        normal=normalize(mix(${t?"bankNormal":"up"},normal,${t?".088":".23"}));
      `).replace("#include <opaque_fragment>",`
        outgoingLight+=diffuseColor.rgb*vec3(.056,.067,.039);
        #include <opaque_fragment>
      `),t&&!e.steppe&&e.survey&&(n.uniforms.heathNoise={value:me(e)},n.uniforms.localLand={value:$o(e)},n.fragmentShader=Fs+n.fragmentShader.replace("#include <color_fragment>",`
          ${Oi}
          float silk=clamp(.61+1.56*meadowLum(diffuseColor.rgb),.65,1.81);
          diffuseColor.rgb=grass*silk*mix(vec3(1.),vColor.rgb,.64);
        `))},s.customProgramCacheKey=()=>t?e.steppe?"stubble":"standing-hay":"roadside-meadow",s}function S0(e){const{track:t}=e,o=et(165193),s=Ne(e,wo(),En(e,!0),185,56),n=Q(15003069),a=Q(16773078),i=Q(12304287),r=t.width*.5;for(let h=-86;h<t.length+106;h+=1.34){const l=t.sample(h);for(const f of[-1,1])for(let c=0;c<57;c++){const p=(c+o())/57,d=r+4.87+p*(63+61*p),u=X(l,d*f,0,(o()-.5)*(3.57+6*p)),{x:m,z:g}=u,v=W(.051*m+.019*g,.022*g+.009*m),x=W(m*.202,g*.235),w=W(m*.037-57.2,.027*g),y=H(.19,.62,v*.69+x*.31);if(o()>.17+.78*y-.12*p||p>.39&&Math.abs(l.curvature)>.012&&f*l.curvature>0||e.hamlet.clear(m,g,1.1)||e.nearest(m,g).d<r+4.44)continue;const b=e.ground(m,g),k=(.28+.37*y+.17*x+.23*o())*(.73+.43*p),M=(.66+.76*o()+.76*p)*(.78+.36*y),z=n.clone().lerp(a,nt(.65*w+.46*x+o()*.33-.12));z.lerp(i,.11+.53*(1-y)),z.multiplyScalar(.96+.29*o()),s.add(m,b-.087*k,g,0,o()*at,0,M,k,M,z,1)}}s.finish(wo(!0))}function _0(e){const{track:t,forest:o,alpine:s}=e,n=et(t.length+8423),a=t.width*.5,i=Ne(e,wo(),En(e),107,35),r=Q(e.steppe?12037984:e.gorge||e.andes?8367948:o?10008162:s?11123042:10598756),h=Q(e.steppe?16766865:e.gorge||e.andes?12041562:o?14791008:s?15514985:16766092),l=Q(e.gorge||e.andes?5467708:o?6911817:10128225),f=e.gorge?.166:o?.255:s?.204:.239;for(let c=-52;c<t.length+62;c+=f){const p=t.sample(c);for(const d of[-1,1]){const u=W(c*.039,d),m=W(c*.012,d*76);for(let g=0;g<8;g++){const v=(g+n())/8,x=.44+.26*W(c*.37,7.23*d)+.18*(m-.45),w=a+x+v*v*(o?6.6:s?10.3:8.7);if(t.gallery&&c>t.gallery[0]-1&&c<t.gallery[1]+1&&w<6.56)continue;const y=X(p,d*w,0,(n()-.5)*1.3),b=W(y.x*.62,y.z*.62)*.56+u*.44,k=.07+1.79*(b-.08)+.61*(m-.49)-v*.16;if(n()>nt(k,.11,1))continue;const M=e.ground(y.x,y.z),z=e.ground(y.x+.52,y.z)-M,C=e.ground(y.x,y.z+.52)-M,S=Math.hypot(z,C);if(S>(e.gorge?.72:.54))continue;const _=1-H(.24,.57,S)*.68,P=.49+.47*W(y.x*.32,y.z*.32)+.49*n(),A=H(.41,1.36,w-a),D=(.22+b*.47+.23*n()**2)*P*(.51+A*.63)*_*(e.steppe?.81:o?.88:1)*(e.survey?.lawn?.(y.x,y.z)?.42:1),L=D*(.73+n()*.68),T=nt(W(y.x*.21,y.z*.21)*1.43+n()*.49-(e.steppe?.254:e.gorge||e.andes?.98:o?.73:.51)),R=r.clone().lerp(h,T).lerp(l,.54*v*m);R.multiplyScalar((.76+n()*.61)*(.91+.25*b)),i.add(y.x,M-D*.076-.009,y.z,0,n()*at,0,L,D,L,R,1)}}}i.finish(wo(!0))}function C0(e){const t=et(319247),o=Ne(e,wo(),En(e,!0),163,63);for(let s=-48;s<e.track.length+64;s+=1.02){const n=e.track.sample(s);for(const a of[-1,1]){const i=W(.021*s,a*27);for(let r=6.9;r<53;r+=.89+.027*r){const h=X(n,(r+(.89+.019*r)*(1.56*t()-.78))*a,0,1.66*t()-.83),{x:l,z:f}=h;if(e.vines?.inside(l,f)&&t()>.13||Math.abs(n.curvature)>.008&&e.nearest(l,f).d<6.12)continue;const c=W(l*.098,f*.072);if(t()*.72>c+.17)continue;const p=e.ground(l,f);if(p<e.waterLevel+.79)continue;const d=.79+.84*t()+.022*r,u=(.226+.394*t())*(.63+.62*c)*(.74+.7*i),m=Q(i>.57?15714938:c>.42?12627287:14270328,.73+t()*.62);o.add(l,p-.035,f,0,.51+t()*2.49,0,d,u,d,m,1)}}}o.finish(wo(!0))}function P0(e,t){const o=new gt({map:t,alphaTest:.39,alphaToCoverage:!0,side:ct,vertexColors:!0});return o.onBeforeCompile=s=>{Dt(s,e,.85),ft(s,e,.86),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal=normalize(mix((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal,.23));
    `)},o}function en(e,t){const o=new Ae(2,2,2,e,e,e),s=o.attributes.position,n=new Map,a=[],i=[],r=[],h=[];for(let f=0;f<s.count;f++){const c=s.getX(f),p=s.getY(f),d=s.getZ(f),u=Math.round(c*e)+32*Math.round(p*e)+1024*Math.round(d*e);if(!n.has(u)){n.set(u,i.length/3);const m=d+.24*c-.32*p,g=p-.29*d+.17*c,v=W(t+c*1.7+d*.74,1.53*g),x=W(m*6.2+t,g*7.9+c),w=Math.abs(W(3.9*m+t,1.2*g+c)-.48),y=Math.abs(W(c+m,4.2*g+t)-.52),b=Math.max(nt(1-w*8),nt(1-y*11)),k=(.82+.31*v+.105*x-.15*b-.094*p)/Math.pow(c**4+p**4+d**4,.25),M=c*k+.16*p,z=p*k+.14*d-.08*c,C=d*k+.09*p;i.push(M,z,C),h.push(C,z);const S=(.52+.5*nt(p+.4)+.19*x)*(1-.42*b)*(.77+.35*v);r.push(S,S,S)}a.push(n.get(u))}const l=dt(i,Array.from(o.index.array,f=>a[f]),r,h);return o.dispose(),l}function D0(e){const t=e.rand,o=new gt({map:e.texture("/ground/rock_face_diff.webp"),normalMap:e.texture("/ground/rock_face_nor_gl.webp",!0),normalScale:new mt(.91,.91),vertexColors:!0});o.onBeforeCompile=l=>{ft(l,e,.8),l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`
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
    `)};const s=new Jt(e,en(4,27),o,660,135,!0),n=new Jt(e,en(8,43),o,375,84,!0),a=new Jt(e,en(2,12),o,113,76,!1),{track:i,alpine:r}=e,h=i.width/2;for(let l=-48;l<i.length+72;l+=.9+t()*2.9){const f=i.sample(l);if(t()<(r?.79:.24)){const b=t()<.8?1:-1,k=X(f,(h+1.6+t()*3.2)*b),M=.09+.51*t()**3;a.add(k.x,e.ground(k.x,k.z),k.z,.12,t()*at,.2,M,M*(.5+t()*.58),M*1.3,Q(15066328,.68+.64*t()))}if(!r||t()>.68)continue;const c=h+5+t()**1.7*54,p=X(f,(t()<.89?1:-1)*c),d=e.nearest(p.x,p.z),u=Math.min(d.d-h-2,(1+t()*7)*(.3+1.13*W(l*.019,1)));if(u<.34)continue;const m=e.ground(p.x,p.z),g=t()<.57,v=Q(g?15131093:16776946,.73+.56*t()),x=d.d-h<15&&u>1.15?n:s,w=Math.floor(W(l*.24,3)*4)*Math.PI*.5,y=Math.min(u,(d.d-h-1.42)*.59);x.add(p.x,m-.22*y,p.z,.19*t(),w-.36-f.heading+t()*.47,-.22+t()*.47,y*.86,y*(g?1.49:.68),y*1.07,v)}a.finish(),s.finish(),n.finish()}function A0(e){const{track:t,forest:o,alpine:s}=e,n=et(1696),a=[],i=[],r=[];for(let c=0;c<16;c++){const p=c*2.39+n()*.3,d=Math.sin(p),u=Math.cos(p),m=.08+n()*.21,g=d*m,v=u*m,x=.22+n()*.52,w=(.66+n()*.51)*(1.12-.5*x),y=a.length/3,b=n()*at,k=.009+n()*.017,M=k*Math.sin(b),z=k*Math.cos(b);a.push(g-M,0,v-z,g+M,0,v+z),a.push(g+x*d*.21-M*.75,w*.62,v+x*u*.21-z*.75,g+x*d*.21+M*.75,w*.62,v+x*u*.21+z*.75),a.push(g+x*d,w,v+x*u),i.push(y,y+1,y+2,y+2,y+1,y+3,y+2,y+3,y+4);const C=n()<.36;for(const S of[.26,.25,.81,.94,1.35])r.push(S*(C?1.26:.79),S,S*(C?1.15:.8))}for(let c=0;c<3;c++){const p=at*n(),d=Math.sin(p),u=Math.cos(p),m=.98+n()*.43,g=a.length/3;for(const[v,x,w,y,b]of[[0,.09,.009,0,.24],[1,.18,.007,.81,1.02],[2,.23,.033,.89,1.85],[3,.31,.002,1,2.1]]){for(const k of[-1,1])a.push(d*x+k*u*w,m*y,u*x-k*d*w),r.push(b*1.38,b,b*.96);if(v){const k=g+2*v;i.push(k-2,k-1,k,k,k-1,k+1)}}}const h=dt(a,i,r),l=new gt({vertexColors:!0,side:ct}),f=Ne(e,h,l,33,21);for(let c=-14;c<t.length+12;c+=o?.49:.34){const p=t.sample(c);for(const d of[-1,1]){const u=W(c*.13,d);if(n()>.43+u)continue;const m=n();if(t.gallery&&c>t.gallery[0]-1&&c<t.gallery[1]+1)continue;const g=X(p,(t.width/2+.77+m*1.81)*d,0,n()*.58),v=e.ground(g.x,g.z),x=(.18+n()*.34)*(.58+u)*(.75+m*.55),w=W(c*.24,d*3)+.21*n()>.61,y=Q(e.gorge||e.andes?w?10201154:7836996:w?s?13018465:14006377:o?8687684:10791256,.73+n()*.64);f.add(g.x,v-x*.18,g.z,0,n()*at,0,x,x,x,y,.31)}}f.finish(null)}function T0(e){e.stones?Yf(e):D0(e),_0(e),e.hamlet&&S0(e),e.steppe&&C0(e),A0(e),L0(e),z0(e)}function La(e,t,o,s=.28){const n=P0(e,e.texture(t));return n.alphaMap=e.texture(o,!0),n.alphaTest=s,n.alphaMap.anisotropy=2,n.map.anisotropy=2,n}function Fa(e){const t=[],o=[],s=[],n=[],a=et(4321),i={fir:[[308,798,668,407],[644,386,978,27],[177,320,440,40]],rowan:[[168,487,1012,17],[1008,1016,268,595]],fern:[[76,979,259,92],[292,808,485,16],[711,922,868,98]],herb:[[505,872,652,316],[681,849,822,417],[834,844,976,372]]};function r(h,l,f,c,p,d,u,m,g,v){const x=i[e],[w,y,b,k]=x[Math.floor(a()*x.length)],M=Math.cos(c),z=Math.sin(c),C=Math.cos(g),S=Math.sin(g),_=e==="fern"||e==="herb"?2:1,P=t.length/3;for(let A=0;A<=_;A++){const D=A/_,L=(.56+D*.49)*v,T=l+d*D+m*4*D*(1-D);for(const R of[-1,1]){const j=R*u*.5;t.push(h+p*D*M+j*z*C,T+j*S,f+p*D*z-j*M*C),e==="rowan"?o.push((w+(b-w)*D)/1024,1-(R<0?y:k)/1024):o.push((R<0?w:b)/1024,1-(y+(k-y)*D)/1024),n.push(L,L,L)}if(A){const R=P+(A-1)*2;s.push(R,R+1,R+2,R+2,R+1,R+3)}}}if(e==="fir")for(let h=0;h<78;h++){const l=(h+a())/78,f=.161+.803*l,c=h*2.399+a()*.62,p=(.148-.118*l)*(.76+a()*.46),d=p*(.35*l-.24-.24*a()),u=(.79+a()*.46)*(1+l*.24);r(0,f,0,c,p,d,p*.68,-p*.087,(a()-.5)*1.44,u);for(let m of[-1,1]){const g=p*.37;r(Math.cos(c)*g,f+d*.47,Math.sin(c)*g,c+m*.41,p*.56,d*.56,p*.46,0,m*(.4+a()*.85),u)}}else if(e==="rowan")for(let h=0;h<41;h++){const l=h*2.4+a()*.35,f=h/41,c=.42*Math.sqrt(1-(2*f-1)**2)*(.73+.34*a()),p=.29+f*.6;r(0,p,0,l,c,.06,.22,.025,.75-a()*1.5,.85);for(let d of[-1,1]){const u=c*.62;r(u*Math.cos(l),p+.06,u*Math.sin(l),l+d*(.45+a()*.54),.16+a()*.12,a()*.12-.05,.14,0,d*a()*1.4,.75+.63*a())}}else{const h=e==="fern";for(let l=0;l<(h?13:14);l++){const f=a(),c=2.4*l+a()*.5,p=(.22+f*(h?.62:.49))*(.58+a()*.5),d=(.92-(h?.77:.52)*f)*(.59+a()*.49),u=(h?.27:.191)*(.81+.42*a());r(0,.01,0,c,p,d,u,.058+f*(h?.26:.1),a()*1.8-.9,.76+a()*.63)}}return dt(t,s,n,o)}function j0(e){const o=new Uint8Array(4096);for(let i=0;i<32;i++)for(let r=0;r<32;r++){const h=((r+.5)/32*2-1)**2+((i+.5)/32*2-1)**2;o.set([255,255,255,Math.round(255*nt(1-h)**2.1)],(i*32+r)*4)}const s=new Ot(o,32,32);s.magFilter=s.minFilter=Pt,s.needsUpdate=!0;const n=new ae({map:s,color:1445640,transparent:!0,opacity:.36,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),a=new Bt(1,1).rotateX(-Math.PI/2);return Ne(e,a,n,64,48,{receive:!1})}function L0(e){const{track:t,forest:o,alpine:s}=e,n=et(t.length*22),a=La(e,"/ground/shrub_02_diff.webp","/ground/shrub_02_alpha.webp"),i=Ne(e,Fa("herb"),a,64,39),r=La(e,"/ground/fern_02_diff.webp","/ground/fern_02_alpha.webp",.22),h=Ne(e,Fa("fern"),r,64,39),l=j0(e),f=t.width*.5;for(let c=-22;c<t.length+23;c+=e.steppe?1.32:e.gorge?.593:o?1.01:.95){const p=t.sample(c);for(const d of[-1,1]){const u=W(c*.1,d*3);if(u<.15||n()>.25+u)continue;const m=n()<(e.steppe?.045:e.gorge?.81:o?.73:s?.024:.41),g=f+1.57+n()**1.67*(o?5.36:s?3.9:4.7);if(t.gallery&&c>t.gallery[0]-2&&c<t.gallery[1]+2&&g<6.82)continue;const v=nt(W(c*.061,d*3.4)*1.06+n()*.39-.27),x=!e.gorge&&!e.andes&&v>.67,w=e.gorge||e.andes?new vt().setRGB(.76+v*.56,1.56-.41*v,.72-.27*v):x?new vt().setRGB(2.48,1.06-.65*v,.26):new vt().setRGB(.94+v*1.42,1.42-v*.46,.8-v*.62),y=(.48+u*.64+n()*.31)*(e.steppe?.57:s?.52:o?1.07:.96),b=2+Math.floor(u*5);for(let k=0;k<b;k++){const M=X(p,d*(g+n()*1.12-.56),0,n()*2.94-1.47),z=e.ground(M.x,M.z),C=(.54+n()*.72)*y*(m?1.18:1),S=C*(.82+n()*.45),_=n()*at,P=n()*.27-.13,A=n()*.25-.12,D=.71+n()*.77,L=Math.hypot(e.ground(M.x+.52,M.z)-z,e.ground(M.x,M.z+.52)-z);if(!(L>.46)&&!e.survey?.lawn?.(M.x,M.z)&&((m?h:i).add(M.x,z-(.075+.31*L)*C,M.z,P,_,A,S,C,S,w.clone().multiplyScalar(D)),C>.41)){const T=S*(m?1.31:1.04);l.add(M.x,z+.019,M.z,0,_,0,T,1,T,null,.5)}}}}i.finish(null),h.finish(null),l.finish(null)}function F0(e){const t=(n,a,i=0)=>new Z((n-125)*.75-16+.8*i,a,-n+.6*i),o=[-295,-130,-48,92,171,291,394,489,575].map((n,a)=>{const i=t(n,0);return[n,e(i.x,i.z)+[19,31,42,37,29,33,45,36,19][a]]});function s(n){let a=1;for(;a<o.length-1&&o[a][0]<n;)a++;const[i,r]=o[a-1],[h,l]=o[a],f=(n-i)/(h-i);return ot(r,l,f)-(h-i)*f*(1-f)*.098}for(let n=1;n<o.length;n++){const a=o[n-1][0],i=o[n][0];let r=0;for(let h=a;h<=i;h+=2){const l=s(h);for(const f of[-1,1])for(const c of[-1.6,1.6]){const p=t(h+c,l,f*4.9);r=Math.max(r,e(p.x,p.z)+16-l)}}o[n-1][1]+=r,o[n][1]+=r}return{at:t,height:s,nodes:o}}function R0(e){const{at:t,height:o,nodes:s}=F0(e.ground),n=e.details,a=5725788,i=4602930,r=3224880,h=-Math.atan(.75),l=(u,m)=>e.cables.run(u,m);for(const[u,m]of s){const g=t(u,0),v=e.ground(g.x,g.z)-5.8,x=Math.ceil((m-v)/4.3),w=y=>{const b=y/x,k=ot(2.42,.84,b);return[[-1,-1],[-1,1],[1,1],[1,-1]].map(([M,z])=>t(u+M*k*.8,ot(v,m-.8,b),z*k))};for(let y=0;y<x;y++){const b=w(y),k=w(y+1);for(let M=0;M<4;M++){const z=(M+1)%4;if(n.beam(b[M],k[M],.166,.166,a),n.beam(k[M],k[z],.088,.088,a),n.beam(b[y%2?M:z],k[y%2?z:M],.092,.092,a),n.beam(b[y%2?z:M],k[y%2?M:z],.062,.062,a),y%3===0&&n.box(k[M],.26,.33,.23,h,i),!y){const C=b[M].clone();C.y=e.ground(C.x,C.z)-.61,n.box(C,.92,2.4,.91,h,8683640)}}}for(const y of[-1,1]){const b=t(u+.77,v,y*.245),k=t(u+.77,m+.42,y*.245);n.beam(b,k,.061,.061,r);for(const M of[-1,1]){const z=t(u+.54*M,m-.29,4.52*y),C=t(u+.54*M,m-.29,-4.52*y);n.beam(z,C,.156,.23,a),n.beam(t(u+.58*M,m-3.57,.77*y),t(u+.58*M,m-.29,4.07*y),.178,.18,a);for(let S=0;S<4;S++){const _=t(u+.62*M,m-.31,y*(.66+S*1.17));n.beam(_,_.clone().add(new Z(0,1.06,0)),.047,.048,i)}l([t(u+.62*M,m+.72,y*.65),t(u+.62*M,m+.72,y*4.15)],.057)}n.beam(t(u-1.6,m-.135,y*3.5),t(u+1.6,m-.135,y*3.5),.44,.244,r);for(const M of[-1,1])n.box(t(u+M,m-.12,3.5*y),.53,.39,.39,h,7564635)}for(let y=v;y<m+.46;y+=.46)n.beam(t(u+.77,y,-.248),t(u+.77,y,.248),.029,.035,i);n.box(t(u,m-.45),1.69,.122,8.56,h+Math.PI*.5,a)}for(const u of[-1,1])for(let m=1;m<s.length;m++){const g=s[m-1][0],v=s[m][0];for(const[x,w]of[[0,.057],[.216,.024]]){const y=[];for(let b=0;b<=24;b++){const k=ot(g,v,b/24);y.push(t(k,o(k)-x,u*3.5))}l(y,w)}}const f=(u,m)=>{const g=new $t,v=new $t,x=new $t;g.add(v,x),g.rotation.y=h;const w=j=>new js({lampUniforms:e.lampUniforms,put(F){F.layers.enable(pt),j.add(F)}}),y=w(v),b=w(x);y.box([0,.146,0],.28,.19,2.87,0,r);for(const j of[-1.24,-.93,-.62,.62,.93,1.24]){y.box([0,.071,j],.325,.18,.22,0,a);for(const F of[-1,1])y.box([F*.17,.083,j],.046,.102,.107,0,i)}y.box([-.16*m,-.032,0],.22,.58,.67,0,r),y.finish();const k=13904151,M=15873569,z=2105889,C=15129791,S=(j,F,U,B,q,N,G)=>b.box([j,F,U],B,q,N,0,G),_=(j,F,U,B=r)=>b.beam(j,F,U,U,B);for(const j of[-1,1])_([-.27*m,-.12,j*.21],[0,-2.98,j*.74],.119),_([0,-1.69,j*.47],[.83*j,-3.02,j*1.17],.068);_([-.27*m,-.15,.22],[-.27*m,-.15,-.22],.149),_([-.17*m,-1.11,.41],[-.17*m,-1.11,-.41],.095),S(.03,-2.98,0,1.26,.194,1.91,a);const P=(j,F,U,B)=>[[F-B,j,U],[-F+B,j,U],[-F,j,U-B],[-F,j,-U+B],[-F+B,j,-U],[F-B,j,-U],[F,j,-U+B],[F,j,U-B]],A=[[-3.02,1.06,1.47,.24,C],[-3.14,1.29,1.71,.32,k],[-3.33,1.28,1.71,.31,z],[-3.38,1.279,1.72,.31,2307384],[-4.47,1.334,1.789,.328,M],[-4.59,1.335,1.789,.328,C],[-4.69,1.337,1.786,.329,k],[-5.34,1.275,1.722,.312,9312526],[-5.54,1.015,1.51,.27,a],[-5.61,1,1.49,.27,r]],D=A.map(j=>P(...j));for(let j=0;j<A.length-1;j++){const F=D[j],U=D[j+1],B=j===3;for(let q=0;q<8;q++){const N=(q+1)%8;if(b.face(F[q],F[N],U[N],U[q],B?q%2?3953493:1780532:A[j][4]),B&&(_(F[q],U[q],.067,k),!(q%2))){const G=(V,I)=>V[q].map((O,Y)=>ot(O,V[N][Y],I));for(const V of[.33,.67])_(G(F,V),G(U,V),.036,a)}}}S(0,-5.585,0,1.95,.069,2.98,z);for(const j of[-.77,0,.77])S(j,-5.64,0,.105,.093,2.83,r);for(const j of[-1.09,-.25,.25,1.09])S(0,-5.65,j,2.03,.12,.103,z);for(const j of[-1,1]){S(1.33*j,-4.67,0,.043,.039,2.774,a),S(0,-4.66,1.78*j,1.97,.048,.045,a);for(const F of[-.51,0,.51])_([1.278*j,-3.26,F],[1.317*j,-5.33,F],.044,z);_([1.339*j,-4.64,.108],[1.317*j,-4.99,.108],.046,C)}b.finish();const L=pe(128,128,j=>{j.fillStyle="#cc271f",j.fillRect(0,0,128,128),j.fillStyle="#fff4d7",j.font="bold 112px sans-serif",j.textAlign="center",j.fillText(u,64,106)},!1),T=new st(new Bt(.53,.53),new gt({map:L}));T.position.set(0,-5,1.764),T.rotation.x=-.096,T.layers.enable(pt),x.add(T);const R=T.clone();return R.position.z*=-1,R.rotation.set(-.096,Math.PI,0,"YXZ"),x.add(R),g.name="Bâlea • "+u,e.group.add(g),(j,F)=>{g.position.copy(t(j,o(j),m*3.5)),v.rotation.x=Math.atan2(o(j+1.3)-o(j-1.3),3.25),x.rotation.z=.017*Math.sin(F*1.16+u)+.007*Math.sin(j*.26),x.rotation.x=.01*Math.cos(F*.88+j*.14)}},c=f(1,1),p=f(2,-1);let d=0;e.move=(u,m)=>{d=m??d+u;const g=404*Math.sin(.0092*d-.066);c(140+g,d),p(140-g,d)},e.move(0)}const B0=`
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
  }`;function q0(e){const t=[],o=[],s=[],n=[],a=[];function i(h,l){for(let f=0;f<h.length;f++){const c=t.length/3,p=h[f],d=h[Math.max(0,f-1)],m=h[Math.min(h.length-1,f+1)].clone().sub(d).normalize();for(const g of[-1,1])p.toArray(t,t.length),m.toArray(o,o.length),s.push(g),n.push(l);f&&a.push(c-2,c-1,c,c,c-1,c+1)}}function r(){if(!a.length)return;const h=new Gt,l=(u,m,g)=>h.setAttribute(u,new yt(m,g));l("position",t,3),l("along",o,3),l("across",s,1),l("gauge",n,1),h.setIndex(a),h.computeBoundingSphere();const f=new mt,c=new _t,p=new At({vertexShader:B0,fragmentShader:U0,uniforms:{pixels:{value:f},cableShade:{value:new vt(2633262)},fogRate:{value:e.climate.density}},transparent:!0,depthWrite:!1,side:ct});p.forceSinglePass=!0;const d=new st(h,p);d.name="Suspended cables",d.layers.enable(pt),d.onBeforeRender=u=>{u.getCurrentViewport(c),f.set(Math.max(1,c.z),Math.max(1,c.w))},e.put(d,660)}return{run:i,finish:r}}function N0(e){const t=[],o=e.index.array,s=e.attributes.position,n=new Z;for(let a=0;a<o.length;a+=288){const i=Math.min(a+288,o.length),r=new vo;for(let h=a;h<i;h++)r.expandByPoint(n.fromBufferAttribute(s,o[h]));t.push({i:a,end:i,bounds:r})}return t}function I0({beds:e,models:t,cell:o},s){const n=new _e,a=new WeakMap,i=new ci,r=new Z,h=t.map(f=>{if(!f)return null;const c=new vo;for(const d of[f.wood,f.crown])d.boundingBox||d.computeBoundingBox(),c.union(d.boundingBox);const p=Math.max(-c.min.x,c.max.x,-c.min.z,c.max.z);return{box:c,reach:p,wood:f.wood,crown:f.crown}});let l=0;for(const f of e.values())for(const c of f){const p=h[c.kind];p&&(l=Math.max(l,p.reach*Math.max(c.width,c.depth)+c.h*Math.abs(c.lean)*1.1))}return(f,c,p)=>{const d=Math.floor((f.min.x-l)/o),u=Math.floor((f.max.x+l)/o),m=Math.floor((f.min.z-l)/o),g=Math.floor((f.max.z+l)/o),{x:v,z:x}=c.origin,{x:w,z:y}=c.direction,b=p.distanceTo(c.origin),k=1/Math.max(1e-8,w*w+y*y);for(let M=d;M<=u;M++)for(let z=m;z<=g;z++){const C=e.get(M*65536+z);if(C)for(const S of C){const _=h[S.kind];if(!_)continue;const P=_.reach*Math.max(S.width,S.depth)+S.h*Math.abs(S.lean)*1.1,A=S.x-v,D=S.z-x,L=Math.min(b,Math.max(0,(A*w+D*y)*k));if((A-w*L)**2+(D-y*L)**2>P*P)continue;let T=a.get(S);if(T||(n.position.set(S.x,S.y,S.z),n.rotation.set(0,S.a,S.lean,"YXZ"),n.scale.set(S.width,S.h,S.depth),n.updateMatrix(),T={box:_.box.clone().applyMatrix4(n.matrix),inverse:n.matrix.clone().invert()},a.set(S,T)),!f.intersectsBox(T.box)||!c.intersectsBox(T.box))continue;i.copy(c).applyMatrix4(T.inverse),r.copy(p).applyMatrix4(T.inverse);const R=r.distanceToSquared(i.origin)*(1-.05/b)**2;if(s(_.wood,i,R)||s(_.crown,i,R,L<4?1:2))return!0}}return!1}}function V0(e){const t=new WeakMap,o=new ci,s=new Z,n=new Z,a=new Z,i=new Z,r=new vo,h=e.group.children.filter(p=>p.isMesh&&!p.isInstancedMesh&&p.geometry.index&&(p.userData.obstacle||p.castShadow&&!p.material.transparent));function l(p,d,u,m=1){t.has(p)||t.set(p,N0(p));const g=p.attributes.position,v=p.index.array;for(const x of t.get(p))if(!(d===o&&!x.bounds.intersectsBox(r))&&d.intersectsBox(x.bounds)){for(let w=x.i;w<x.end;w+=3)if(s.fromBufferAttribute(g,v[w]),n.fromBufferAttribute(g,v[w+1]),a.fromBufferAttribute(g,v[w+2]),!(!d.intersectTriangle(s,n,a,!1,i)||d.origin.distanceToSquared(i)>=u)&&--m===0)return!0}return!1}const f=e.woodland&&I0(e.woodland,l);function c(p,d){const u=d.distanceTo(p);if(u<.12)return!1;const m=(u-.05)**2;o.origin.copy(p),o.direction.subVectors(d,p).normalize();for(let g=.1;g<u-.16;g+=g<2?.36:.74)if(i.copy(p).addScaledVector(o.direction,g),i.y<e.ground(i.x,i.z)+.037)return!0;r.makeEmpty().expandByPoint(p).expandByPoint(d);for(const g of h){const v=g.geometry;if(!(v.boundingSphere&&!r.intersectsSphere(v.boundingSphere))&&l(v,o,m))return!0}return f?f(r,o,d):!1}return c}class E0{constructor(){this.items=[],this.drawn=[],this.shapes=new Set}register(t,o){o&&this.shapes.add(o),this.items.push({mesh:t,main:t.geometry,proxy:o})}enter(){for(const t of this.items){const{mesh:o,proxy:s}=t;o.visible&&(this.drawn.push(t),s?o.geometry=s:o.visible=!1)}}leave(){for(const{mesh:t,main:o}of this.drawn)t.geometry=o,t.visible=!0;this.drawn.length=0}dispose(){for(const t of this.shapes)t.dispose();this.shapes.clear(),this.items.length=0,this.drawn.length=0}}function Zi(e,t,o=li(t),{survey:s,stones:n,wood:a,trees:i,yards:r,faces:h,textures:l="full"}={}){const f=new $t,c=[];f.name="Stage "+t.name,e.add(f);const p=new ti().setURLModifier(ei),d=new Promise((g,v)=>{p.onLoad=g,p.onError=()=>v(new Error("A surface texture could not be decoded"))});p.itemStart("stage");const u={track:t,scene:e,group:f,climate:o,loader:p,textures:l,survey:s,stones:n,wood:a,trees:i,yards:r,alpine:t.id==="balea",forest:t.id==="santa",gorge:t.id==="bicaz",steppe:t.id==="dobrogea",andes:!!t.andes,gravel:t.surface==="gravel"&&!t.andes,buildings:[],sightLines:[],mirrorDetail:new E0,shadowCentre:new mt(.5,.5),range:t.id==="balea"?1020:t.id==="santa"?365:t.id==="bicaz"?538:t.id==="dobrogea"?1230:t.andes?900:730,rand:et(t.length+961),put(g,v,x=!1,w=1/0,y=!1){const b=g.boundingSphere||g.geometry.boundingSphere,k=g.layers.mask&(1<<pt|1<<Wo),M=(w+b.radius)**2,z=g.material.userData?.rooted;c.push({mesh:g,range:v,always:x,block:y,rooted:z,center:b.center,radius:b.radius,nearSq:M,reflected:k}),g.matrixAutoUpdate=!1,f.add(g)}};u.details=new js(u),u.cables=q0(u),Jr(u),Dh(u),Hh(u),u.course=new tc(u.ground,u.creek),u.course.paved=s?.paved,u.course.traffic=s?.traffic,i0(u),wh(u),T0(u),u.alpine&&R0(u),u.cables.finish(),u.details.finish(),t.layby||(u.course.crowd=Ph(t,u.course),h&&Yl(u,h)),u.moveProps=ec(u.course),p.itemEnd("stage");let m;return{ready:d,receiveLamps:(g,v)=>ft(g,u,v),fitLighting:u.fitLighting,lamps:u.lampUniforms,shadowCentre:u.shadowCentre,blocked(g,v){return m??=V0(u),m(g,v)},track:t,ground:u.ground,course:u.course,reflectionFar:s?4200:165,prepare(g){u.prepareWoodland?.(g)},capturing(g){u.captureSky(g),u.captureTrees(g)},rearView(g){g&&u.shallows?.reset(),u.captureTrees?.(g),g?u.mirrorDetail.enter():u.mirrorDetail.leave()},paths:u.paths,follow(g){u.paths=g,g?.show()},shallows:u.shallows,reflect(g,v,x,w,y,b=0,k=!0){u.shallows?.capture(g,u,v,x,w,y,b,k)},update(g,v,x,w,y,b,k,M){!b.excursion&&!b.field&&u.paths?.update(g,b),u.moveProps?.(b.wreckage,b.debris),u.disturbStream?.(b.excursion,b.time),u.moveRails?.(b.barriers,b.time),u.moveCrowd?.(x,y,b,w),u.updateSky?.(),u.move?.(v,b.rainClock),u.waveFlags?.(g,b.rainClock),u.aimLights(v,y,b,k,M),u.updateWoodland?.(v,x,w,b.rainClock,k===2&&(b.excursion||b.field)?x.position.distanceTo(y.position)-1.12:0),u.shallows?.reset();const z=Hl(u,x,w),{distance:C}=Ts(w),S=sc[C],_=oc[C];u.edge&&(u.edge.value=_);for(const P of c){const A=(P.block?Math.min(P.range,_):P.range*(P.always?1:P.rooted?z:S))+P.radius,D=x.position.distanceToSquared(P.center);P.mesh.visible=D<A*A,P.reflected&&P.nearSq!==1/0&&(D<P.nearSq?P.mesh.layers.mask|=P.reflected:P.mesh.layers.mask&=~P.reflected)}},dispose(){u.mirrorDetail.dispose(),u.shallows?.dispose(),u.cloudField?.dispose(),u.cover?.dispose(),u.scarp?.map.dispose(),u.trackTextures?.dispose(),u.disposeWoodland?.();const g=new Set;u.disposeCrowd?.(g),f.traverse(v=>{if(!(!v.isMesh&&!v.isPoints)){g.add(v.geometry),g.add(v.material),v.material.map&&g.add(v.material.map);for(const x of Object.values(v.material))x?.isTexture&&!x.isRenderTargetTexture&&g.add(x);for(const x of Object.values(v.material.uniforms||{}))x?.value?.isTexture&&x.value!==e.environment&&!x.value.isRenderTargetTexture&&g.add(x.value);v.material.uniforms?.pattern&&g.add(v.material.uniforms.pattern.value),v.isInstancedMesh&&g.add(v)}});for(const v of g)v.dispose();e.remove(f)}}}const be=577,Ra=(be-1)*.5;function W0(e,t){if(e.byteLength!==be*be*2)throw Error("Missing terrain heights");const o=new DataView(e);return function(n,a){const i=lt(n/16+Ra,0,be-1),r=lt((a+864)/16+Ra,0,be-1),h=Math.min(Math.floor(i),be-2),l=Math.min(Math.floor(r),be-2),f=(l*be+h)*2,c=f+be*2,p=fe(o.getUint16(f,!0),o.getUint16(f+2,!0),i-h),d=fe(o.getUint16(c,!0),o.getUint16(c+2,!0),i-h);return fe(p,d,r-l)*.125-t}}function O0(e){if(e.byteLength!==1024*1024)throw Error("Missing mountain relief");const t=new Uint8Array(e);return function(s,n){const a=s/6+511.5,i=(n+864)/6+511.5,r=Math.min(a,i,1023-a,1023-i);if(r<=0)return 0;const h=Math.floor(a),l=Math.floor(i),f=h+1024*l,c=fe(t[f],t[f+1],a-h),p=fe(t[f+1024],t[f+1025],a-h);return(fe(c,p,i-l)-128)*.25*Math.min(1,r/24)}}const G0={balea:["/topography/balea.bin","/topography/balea-land.bin","/topography/balea-relief.bin"],apuseni:["/topography/apuseni.bin","/topography/apuseni-land.bin"],bicaz:["/topography/bicaz.bin","/topography/bicaz-land.bin"],dobrogea:["/topography/dobrogea.bin","/topography/dobrogea-land.bin"]},on=new Map;let sn;async function $0(e,t){return Ve(e,"Terrain unavailable for "+t)}async function Y0(e){if(e.andes)return sn?.track!==e&&(sn={track:e,survey:await Wc(e)}),sn.survey;const t=G0[e.id];if(!(!t||e.layby)){if(!on.has(e.id)){const[o,s,n]=await Promise.all(t.map(i=>$0(i,e.name))),a=W0(o,e.startAltitude);if(s.byteLength!==640*640*2)throw Error("Missing ground cover");a.land=new Uint8Array(s),n&&(a.incise=O0(n)),on.set(e.id,a)}return on.get(e.id)}}class Qi{constructor(t,o,s=!1,n){this.showcase=s;const a=this.count=Math.floor((s?29800:8700)*(.36+.64*o.rain)),i=et(3157),r=new ni;r.setAttribute("position",new yt([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),r.setIndex([0,1,2,2,1,3]),r.setAttribute("drop",new Ke(Float32Array.from({length:4*a},i),4));const h=new _t(0,0,0,-1),l=new mt;if(n?.gallery){const[p,d]=n.gallery,u=n.sample((p+d)*.5);h.set(u.x,u.z,u.y,(d-p)*.5+.24),l.set(Math.sin(u.heading),-Math.cos(u.heading))}this.uniforms={spanGallery:{value:h},galleryAxis:{value:l},time:{value:0},screen:{value:new mt},wind:{value:o.wind},shutter:{value:s?.015:.016},strength:{value:o.rain},travel:{value:new Z},pan:{value:new Z},lightGain:{value:s?1.52:1.04},lamp:{value:new Ct},lit:{value:1},head:{value:new Z(.55,.617,-2.035)},beams:{value:new mt(1,1)}};const f=new At({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:ct,vertexShader:`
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
        }`});f.forceSinglePass=!0;const c=this.mesh=new st(r,f);c.frustumCulled=!1,c.renderOrder=10,t.add(c)}update(t,o,s,n,a,i,r=!0,h=null,l=!1,f=null){const c=this.uniforms;if(this.mesh.geometry.instanceCount=Math.floor(this.count*(s==="high"?1:s==="medium"?.67:.35)),this.clock=i?.wiper?.clock??(this.clock??0)+o,this.shutter??=c.shutter.value,c.time.value=this.clock+(h?.time||0),c.shutter.value=h?.0015:this.shutter,n.getDrawingBufferSize(c.screen.value),c.travel.value.set(i?.v||0,0,-(i?.u||0)).applyQuaternion(a.quaternion),c.pan.value.set(0,0,0),l){const p=c.pan.value.subVectors(a.position,t.position);p.y+=.786;const d=Math.max(1,p.lengthSq());p.cross(c.travel.value).multiplyScalar(1/d),c.travel.value.set(0,0,0)}if(f){c.lamp.value.copy(f.lampFrame.value),c.head.value.copy(f.headPosition.value);const p=f.bulbsOn.value;c.beams.value.set(p.x,p.y)}else c.lamp.value.compose(a.position,a.quaternion,a.scale).invert(),c.beams.value.set(1,1);c.lit.value=r?1:0}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}function H0(){return{id:"santa",layby:!0,name:"Păltiniș • liaison",surface:"asphalt",length:63,width:6.42,potholes:[],notes:[],clearView(t,o){return t<-1.6&&o<-1.82&&t>-11&&o>-13.1},sample(t){const o=Math.min(t+4.4,0),s=Math.max(-.94,o*.049),n=o-s/.049,a=(1-Math.cos(s))/.049+n*Math.sin(s),i=4.4+Math.sin(-s)/.049-n*Math.cos(s)-Math.max(0,t+4.4),r=Math.max(0,-o);return{x:a,z:i,y:57e-5*r*r,heading:s,curvature:t<-4.4?.049:0,bank:0,slope:-.00114*r}}}}const Ht={...nc.santa,lamps:2.62,wind:2.38,sun:.94,sunColor:15067373,sky:14214638,ground:9337186,bounce:.88,environment:.21,fog:8685186,density:.0061,leaf:.69,rain:1};class X0{constructor(){this.camera=new Ge(24,1,.075,445),this.offset=this.target=0,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.clock=this.gap=0,window.addEventListener("pointermove",t=>{this.reduced||(this.target=(t.clientX/innerWidth-.5)*.24)})}async prepare(t,o){const s=this.scene=new Qe;s.environment=o,s.environmentIntensity=Ht.environment,s.fog=new Tn(Ht.fog,Ht.density),s.background=s.fog.color;const n=this.sun=new ms(Ht.sunColor,Ht.sun),a=H0();n.position.set(...Je(a)),n.castShadow=!0,Object.assign(n.shadow.camera,{near:1,far:100,left:-15,right:15,top:15,bottom:-15}),n.shadow.mapSize.set(1536,1536),n.shadow.normalBias=.014,n.shadow.bias=-15e-5,n.shadow.camera.updateProjectionMatrix();const i=new fi(Ht.sky,Ht.ground,Ht.bounce);for(const r of[n,i])r.layers.enable(pt);s.add(n,n.target,i),this.world=Zi(s,a,Ht,{trees:await Si()}),this.rain=new Qi(s,Ht,!0),this.probe=new jn(256),await this.world.ready,this.world.prepare(t)}async show(t,o,s,n,a,i){this.ready??=this.prepare(t,n),this.exterior=o,this.optics=a,this.quality=i,s!==this.car&&(this.halos?.dispose(),this.halos=new Ls(this.scene,s),this.car=s);const r=this.model=o.root;this.scene.add(r),r.visible=!0,r.position.set(.03,.001,0),r.rotation.set(0,.01,0),this.offset=this.target=0,this.dirty=!0,await this.ready,this.world.fitLighting(this.car,this.model)}draw(t,o,s){if(this.gap+=s,!this.dirty&&!this.photo&&(this.reduced||this.gap<.029))return;this.photo=!1;const n=Math.min(this.gap,.083);this.gap=0,this.clock+=n,this.offset+=(this.target-this.offset)*(1-Math.exp(-4.2*n));const a=this.camera,i=.502+this.offset,r=9.46,h=o<=1.05,l=Math.max(h?Math.max(4.88,5.32*o):o<1.38?7.12:6.68,3.59*o),f=h?.036:o<1.38?.195:.178,c=h?Math.max(-.012,.12-.164*o):-.026;a.position.set(-Math.sin(i)*r,.791,-Math.cos(i)*r),a.lookAt(0,.731,0),a.fov=ke.radToDeg(2*Math.atan(l/(2*r*o))),a.setViewOffset(o,1,-o*f,-c,o,1),a.updateMatrixWorld();const p={steer:.145,heave:0,time:this.clock*.33};this.world.update(0,n,a,this.quality,this.model,p,3,!0);const d=this.probe.capture(t,this.scene,this.world,this.model.position,this.quality,this.dirty);this.exterior.setFinish?.(d,1,.86,!0),this.exterior.update(p),this.rain.update(a,n,this.quality,t,this.model,null,!0,null,!1,this.world.lamps),this.halos.update(this.model,a,Ht.wetness,p,3,!0),this.world.reflect(t,a,0,this.quality,this.model),t.shadowMap.autoUpdate=this.dirty,this.optics&&this.quality!=="low"?this.optics.draw(t,this.scene,a,this.sun,Ht,{mode:3,focus:9.06,reset:this.dirty}):(t.clear(),t.render(this.scene,a)),t.shadowMap.autoUpdate=!0,this.dirty=!1}}const Ba=[[0,0],[-.25,.17],[.25,-.38],[-.375,-.054],[.125,.28],[-.125,-.26],[.375,.054],[-.32,.37],[.32,-.17]];function Ji(e,t,o=1){if(!(t>0)||t>.107||!o)return 0;const s=ke.smoothstep(Math.abs(e),2.6,15);return Math.min(2.4,.0128*o*s/t)}const tr=`
  uniform bool activeHistory,seeCar;
  uniform mat4 worldPrevious,bodyPrevious,eyeToBody;
  uniform vec4 bodyBounds;
  bool carAt(vec4 p){
    if(!seeCar||p.z< -85.)return false;
    vec3 loc=(eyeToBody*p).xyz;
    return loc.y>.036&&loc.y<bodyBounds.y&&loc.z>bodyBounds.z&&loc.z<bodyBounds.w&&abs(loc.x)<bodyBounds.x;
  }
`,K0=tr+`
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
  }`,nn=()=>({value:new Ct}),Ua=()=>new Le(1,1,{depthBuffer:!1,type:se});class Z0{constructor(){this.uniforms={history:{value:null},worldPrevious:nn(),bodyPrevious:nn(),eyeToBody:nn(),shutterJitter:{value:new mt},activeHistory:{value:!1},seeCar:{value:!1},bodyBounds:{value:new _t},reconstruction:{value:0}},this.before=Ua(),this.after=Ua(),this.basis=new Ct,this.body=new Ct,this.lens=new Ct,this.position=new Z,this.orientation=new ue,this.index=0,this.shiftX=0,this.shiftY=0,this.mode=-1}start(t,o,s,n,a,i=!1,r=s,h=n,l=1){const f=this.uniforms;t.updateMatrixWorld();const c=!i&&a===this.lastCar&&o===this.mode&&this.before.width===s&&this.before.height===n&&t.position.distanceToSquared(this.position)<12&&Math.abs(t.quaternion.dot(this.orientation))>.993;f.activeHistory.value=c,f.seeCar.value=!!a,a?.userData.shutterBounds?f.bodyBounds.value.copy(a.userData.shutterBounds):f.bodyBounds.value.set(.926,1.53,-2.21,2.31),this.index=c&&l>0?(this.index+1)%Ba.length:0;const[p,d]=Ba[this.index],u=l*p/r,m=l*d/h;f.shutterJitter.value.set(c?this.shiftX-u:0,c?this.shiftY-m:0),this.shiftX=u,this.shiftY=m,f.reconstruction.value=1-r/s,this.lens.copy(t.projectionMatrix),t.projectionMatrix.elements[8]+=2*u,t.projectionMatrix.elements[9]+=2*m,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),this.before.setSize(s,n),this.after.setSize(s,n),f.history.value=this.before.texture,c&&(f.worldPrevious.value.multiplyMatrices(this.basis,t.matrixWorld),a&&(a.updateMatrixWorld(),f.eyeToBody.value.copy(a.matrixWorld).invert().multiply(t.matrixWorld),f.bodyPrevious.value.multiplyMatrices(this.basis,this.body).multiply(f.eyeToBody.value)))}complete(t,o,s){this.basis.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s&&this.body.copy(s.matrixWorld),this.position.copy(t.position),this.orientation.copy(t.quaternion),t.projectionMatrix.copy(this.lens),t.projectionMatrixInverse.copy(this.lens).invert(),this.lastCar=s,this.mode=o;const n=this.before;this.before=this.after,this.after=n}dispose(){this.before.dispose(),this.after.dispose()}}function Q0(e,t,o,s){return!Number.isFinite(e)||!(t>0)?0:Math.min(1.75,Math.abs(e)/t*o*Ji(e,o,s))}class J0{constructor(){this.uniforms={wheelGeometry:{value:new _t},hubMotion:{value:Array.from({length:4},()=>new _t)},hubProjection:{value:new Ct},rolling:{value:!1}}}update(t,o,s,n,a){const i=this.uniforms;if(i.rolling.value=!1,!o||!s?.tyres||!(n>0)||!a)return;const{track:r,wheelbase:h,wheelRadius:l,tyreWidth:f=.164}=s.spec;i.wheelGeometry.value.set(r*.5,h*.5,l,f*.5);for(let c=0;c<4;c++){const p=Q0(s.tyres[c].speed,l,n,a),d=s.wheelSteer[c];i.hubMotion.value[c].set(l+s.wheelDrop[c],Math.sin(d),Math.cos(d),p),p>.013&&(i.rolling.value=!0)}i.rolling.value&&i.hubProjection.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(o.matrixWorld)}}const td=`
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
`;function ed(){const o=new Float32Array(262144),s=et(3541);for(const[i,r]of[[4,.43],[8,.255],[16,.155],[32,.104],[64,.056]]){const h=Float32Array.from({length:i**3},s),l=64/i,f=i*i,c=Array.from({length:64},(d,u)=>{const m=Math.floor(u/l),g=u/l-m;return[m,(m+1)%i,g*g*(3-2*g)]});let p=0;for(const[d,u,m]of c)for(const[g,v,x]of c){const w=d*f+g*i,y=d*f+v*i,b=u*f+g*i,k=u*f+v*i,M=(1-x)*(1-m),z=x*(1-m),C=(1-x)*m,S=x*m;for(const[_,P,A]of c){const D=h[_+w]*M+h[_+y]*z+h[_+b]*C+h[_+k]*S,L=h[P+w]*M+h[P+y]*z+h[P+b]*C+h[P+k]*S;o[p++]+=r*(D+(L-D)*A)}}}const n=Uint8Array.from(o,i=>Math.min(255,Math.max(0,128+398*(i-.5)))),a=new ac(n,64,64,64);return a.format=Oo,a.minFilter=a.magFilter=Pt,a.wrapR=a.wrapS=a.wrapT=te,a.unpackAlignment=1,a.needsUpdate=!0,a}class od{constructor(){const t=this.buffer=new Le(1,1,{type:se,depthBuffer:!1,minFilter:mn,magFilter:mn});this.uniforms={air:{value:t.texture},airSize:{value:new mt},banks:{value:ed()},occluder:{value:null},toSun:{value:new Ct},eyeToWorld:{value:new Ct},hazeData:{value:new _t},fogTint:{value:new vt},sunTint:{value:new vt}}}draw(t,o,s,n,a,i,r,h,l){const f=this.uniforms;if(!a.mist||!n.shadow.map||!t.shadowMap.enabled){f.hazeData.value.set(0,0,0,0);return}const c=a.mist<.001?5:3.5,p=Math.ceil(r/c),d=Math.ceil(h/c);this.buffer.setSize(p,d),Lo(this.buffer,l,.026),f.airSize.value.set(p,d),f.occluder.value=n.shadow.map.texture,f.toSun.value.multiplyMatrices(n.shadow.matrix,s.matrixWorld),f.eyeToWorld.value.copy(s.matrixWorld),f.hazeData.value.set(a.mist,a.mistSun,a.mistLift,a.seconds),f.fogTint.value.copy(i.color),f.sunTint.value.copy(n.color),t.setRenderTarget(this.buffer),t.render(o,s)}}const sd=`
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
`,Eo=`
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
`,id=Eo+`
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
`,rd=Eo+tr+td+nd+`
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
`,cd=Eo+`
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
`;class qa{constructor(t){const o=new $n(1,1,Yn);this.samples=Math.min(2,t.capabilities.maxSamples),this.level=0,this.sceneBuffer=new Le(1,1,{samples:this.samples,type:se,depthTexture:o}),this.shading=new Le(1,1,{depthBuffer:!1}),this.size=new mt,this.frames=new Z0,this.wheels=new J0,this.mist=new od,this.uniforms={...this.mist.uniforms,...this.wheels.uniforms,...this.frames.uniforms,lensShift:{value:new mt},cabin:{value:!1},inspection:{value:!1},radiance:{value:this.sceneBuffer.texture},contact:{value:this.shading.texture},depths:{value:o},texel:{value:new mt},slope:{value:new mt},clipPlanes:{value:new mt},light:{value:new Z},shutter:{value:0},shafts:{value:0},wet:{value:0},focusMetres:{value:0},iris:{value:1}};const s=new Bt(2,2),n=(a,i)=>{const r=new At({vertexShader:ad,fragmentShader:a,uniforms:this.uniforms,depthWrite:!1,depthTest:!1,toneMapped:i}),h=new st(s,r);h.frustumCulled=!1;const l=new Qe;return l.add(h),l};this.ambient=n(id,!1),this.scatter=n(Eo+sd,!1),this.accumulate=n(Eo+K0,!1),this.finish=n(rd,!0),this.interior=n(cd,!0),this.interior.children[0].material.transparent=!0}sampling(t){if(t===this.level)return;this.level=t;const o=t?0:this.samples;this.sceneBuffer.samples!==o&&(this.sceneBuffer.dispose(),this.sceneBuffer.samples=o)}draw(t,o,s,n,a,i){const{vehicle:r=null,mode:h,focus:l=0,car:f=null,reset:c=!1,dt:p=0,blur:d=1,band:u=null,level:m=0}=i;this.sampling(m);const g=this.uniforms;g.cabin.value=!1,g.inspection.value=!1,g.radiance.value=this.sceneBuffer.texture,g.depths.value=this.sceneBuffer.depthTexture,t.getDrawingBufferSize(this.size);const{x:v,y:x}=this.size,w=hi(m,v,x),y=Math.round(v*w),b=Math.round(x*w);this.frames.start(s,h,v,x,f,c,y,b,ic(r?.speed)),this.sceneBuffer.setSize(y,b),this.shading.setSize(Math.ceil(v/2),Math.ceil(x/2)),Lo(this.sceneBuffer,u,.054),Lo(this.frames.after,u,.048),Lo(this.shading,u,.01),g.texel.value.set(1/y,1/b),g.lensShift.value.set(s.projectionMatrix.elements[8],s.projectionMatrix.elements[9]),g.slope.value.set(1/s.projectionMatrix.elements[0],1/s.projectionMatrix.elements[5]),g.clipPlanes.value.set(s.near,1-s.near/s.far),g.shutter.value=Ji(r?.u??0,p,d),this.wheels.update(s,f,r,p,d),g.wet.value=a.wetness,g.focusMetres.value=l,g.iris.value=i.aperture??1,g.shafts.value=a.shaft,t.setRenderTarget(this.sceneBuffer),t.clear(),t.render(o,s),g.light.value.subVectors(n.position,n.target.position).transformDirection(s.matrixWorldInverse),this.mist.draw(t,this.scatter,s,n,a,o.fog,y,b,u),t.setRenderTarget(this.shading),t.render(this.ambient,s),t.setRenderTarget(this.frames.after),t.render(this.accumulate,s),this.frames.complete(s,h,f),g.texel.value.set(1/v,1/x),g.radiance.value=this.frames.before.texture,t.setRenderTarget(i.film?.frame||null),t.clear(),wl(t,this.finish,s,u)}drawInterior(t,o,s,n=!1){const a=this.uniforms,i=this.interiorBuffer??=new Le(1,1,{samples:this.samples,type:se,depthTexture:new $n(1,1,Yn)}),{x:r,y:h}=t.getDrawingBufferSize(this.size);i.setSize(r,h),this.shading.setSize(Math.ceil(r/2),Math.ceil(h/2)),Lo(this.shading,null),a.cabin.value=!0,a.inspection.value=n,a.lensShift.value.set(s.projectionMatrix.elements[8],s.projectionMatrix.elements[9]),a.radiance.value=i.texture,a.depths.value=i.depthTexture,a.texel.value.set(1/r,1/h),a.slope.value.set(1/s.projectionMatrix.elements[0],1/s.projectionMatrix.elements[5]),a.clipPlanes.value.set(s.near,1-s.near/s.far),t.setRenderTarget(i),t.setClearColor(0,0),t.clear(),t.render(o,s),t.setRenderTarget(this.shading),t.render(this.ambient,s),t.setRenderTarget(null),t.render(this.interior,s)}}function ld(e,t){const o=e.target.position,{camera:s,mapSize:n}=e.shadow,a=new Z().crossVectors(s.up,t).normalize(),i=new Z().crossVectors(t,a).normalize();function r(h,l){const f=o.dot(h);o.addScaledVector(h,Math.round(f/l)*l-f)}r(a,(s.right-s.left)/n.x),r(i,(s.top-s.bottom)/n.y),e.position.copy(o).add(t)}function fd(e,t,o){const{camera:s}=e.shadow,n=s.right-s.left,a=s.top-s.bottom,i=new Z().crossVectors(s.up,t).normalize(),r=new Z().crossVectors(t,i).normalize(),h=.05*Math.min(n,a),l=new Z;return(f,c=!1)=>{const p=e.target.position,d=c||f.distanceToSquared(p)>h*h;return d&&(p.copy(f),ld(e,t)),l.subVectors(f,p),o.set(.5+l.dot(i)/n,.5+l.dot(r)/a),d}}function hd(e){const t=Nt(672,966,e)*(1-Nt(1009,1212,e)),o=Nt(1280,1460,e)*(1-Nt(1460,1635,e)),s=Nt(1590,1734,e)*(1-Nt(1755,1870,e)),n=Nt(1800,2300,e);return Math.min(1,.018+.112*t+.252*o+.58*s+.982*n)}class dd{constructor(t,o,s,n,a){this.scene=s,this.track=t,this.base=o,this.sun=n,this.bounce=a,this.live={...o,seconds:0,opening:0,mist:0,mistLift:0,mistSun:0},this.cold=new vt(o.sunColor),this.warm=new vt(16762484),this.rainFog=new vt(o.fog),this.afterFog=new vt(9931895),this.blue=new vt(o.sky),this.fill=new vt(15000814),this.sample(0)}sample(t,o=0){const s=this.scene.fog,n=this.live,a=this.base;n.seconds=o;const i=this.track.sample(t);if(n.mistLift=i.y,this.track.id==="santa"&&!this.track.layby){const r=n.opening=hd(t),h=Math.sqrt(r),l=Nt(696,954,t)*(1-Nt(1082,1357,t)),f=Nt(1960,2150,t)*(1-Nt(2310,2440,t));n.sun=a.sun+r*4.37,n.bounce=a.bounce-.27*r,n.environment=a.environment-.114*r,n.shaft=.042+.047*r,n.leaf=a.leaf+.076*r,n.mist=.00123+.0022*l+.0046*r+.0057*f,n.mistSun=.075+1.62*r,this.scene.environmentIntensity=n.environment,s.color.lerpColors(this.rainFog,this.afterFog,h*.91),s.density=a.density*(1-.49*r),this.sun.color.lerpColors(this.cold,this.warm,Math.min(1,h*1.38)),this.sun.intensity=n.sun,this.bounce.intensity=n.bounce,this.bounce.color.lerpColors(this.blue,this.fill,h)}else if(this.track.id==="bicaz"){const r=Nt(1010,1230,t)*(1-Nt(2710,2950,t)),h=Nt(316,336,t)*(1-Nt(392,411,t));n.opening=.54*(1-h),n.mist=(46e-5+.00117*r)*(1-.97*h),n.mistSun=.89+r*.33}else this.track.id==="apuseni"?(n.opening=.52,n.mist=79e-5,n.mistSun=.95):this.track.id==="balea"&&(n.mist=32e-5,n.mistSun=.28);return n}}function Ao(e,t){let o=0,s=1;for(;e>0;)s/=t,o+=s*(e%t),e=Math.floor(e/t);return o}function ud(e,t,o,s){if(!e)return{time:0,lensX:0,lensY:0,pixelX:0,pixelY:0};const n=e+1>>1,a=e&1?1:-1,i=Math.PI*Ao(n,3),r=o>0?a*t/(2e3*o)*Math.sqrt(Ao(n,5)):0;return{lensX:r*Math.cos(i),lensY:r*Math.sin(i),pixelX:a*(Ao(n,7)-.5),pixelY:a*(Ao(n,11)-.5),time:s>0?a*.5*Ao(n,2)/s:0}}function pd(e,t,o,s,n){e.translateX(t.lensX),e.translateY(t.lensY);const a=e.projectionMatrix.elements;a[8]+=2*t.pixelX/s-a[0]*t.lensX/o,a[9]+=2*t.pixelY/n-a[5]*t.lensY/o,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}const md=`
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
`;class vd{constructor(){const t=()=>new Le(1,1,{depthBuffer:!1,type:se});this.frame=t(),this.image=t(),this.samples=0,this.uniforms={frame:{value:this.frame.texture},film:{value:this.image.texture},sensitivity:{value:1},fraction:{value:1}},this.quad=new Bt(2,2);const o=(s,n)=>{const a=new At({vertexShader:md,fragmentShader:s,uniforms:this.uniforms,depthTest:!1,depthWrite:!1,transparent:n,toneMapped:!n,blending:n?rc:cc}),i=new Qe,r=new st(this.quad,a);return r.frustumCulled=!1,i.add(r),i};this.expose=o(gd,!0),this.display=o(xd,!1)}size(t,o){(this.frame.width!==t||this.frame.height!==o)&&(this.samples=0,this.frame.setSize(t,o),this.image.setSize(t,o))}add(t,o){t.setRenderTarget(this.image),this.samples||t.clear(),this.uniforms.fraction.value=1/++this.samples,t.render(this.expose,o),t.setRenderTarget(null)}show(t,o,s){this.uniforms.sensitivity.value=Math.pow(2,s),t.setRenderTarget(null),t.clear(),t.render(this.display,o)}dispose(){this.quad.dispose(),this.expose.children[0].material.dispose(),this.display.children[0].material.dispose(),this.frame.dispose(),this.image.dispose()}}const es=[{name:"Front",angle:-155,elevation:2.4,radius:7.7,focal:45},{name:"Rear",angle:27,elevation:6,radius:7.94,focal:44},{name:"Profile",angle:-88,elevation:1.55,radius:8.9,focal:51},{name:"Overhead",angle:148,elevation:48,radius:13.9,focal:42},{name:"Close-up",angle:-158,elevation:4,height:.62,pan:-1.64,radius:4.7,focal:78}],os=[{id:"focal",label:"Lens",values:[16,20,24,28,32,35,38,40,42,44,45,48,50,51,55,60,65,70,75,78,80,85,90,100,110,120,135,150],format:e=>e+" mm"},{id:"aperture",label:"Aperture",values:[1.2,1.4,1.8,2,2.8,4,5.6,8,11,16,0],format:e=>e?"ƒ/"+e:"All in focus"},{id:"shutter",label:"Shutter",values:[0,2e3,1e3,500,250,125,80,60,40,30],format:e=>e?"1/"+e:"Freeze"},{id:"ev",label:"Exposure",values:Array.from({length:13},(e,t)=>(t-6)/3),format:e=>(e>0?"+":"")+e.toFixed(1)+" EV"},{id:"roll",label:"Roll",values:Array.from({length:51},(e,t)=>t-25),format:e=>(e>0?"+":"")+e+"°"}],an=["Car","Near side","Far side","Landscape"];function bd(e,t){return t===3?90:Math.max(.61,e+(t===1?-.86:t===2?.86:0))}const ss=41,yd=[[1,0,1],[-1,0,1],[1,8,1],[-1,8,1],[1,0,.68],[-1,0,.68],[1,16,1],[-1,16,1],[1,1,.42],[-1,1,.42],[1,25,.64],[-1,25,.64],[1,-3,.34],[-1,-3,.34]];function er(e,t){const o=t.halfWidth*.83,s=t.halfLength*.818;return[[0,.77,0],[0,.54,s],[0,.54,-s],[0,1.27,.26],[o,.51,s],[-o,.51,s],[o,.51,-s],[-o,.51,-s],[o,.48,0],[-o,.48,0]].map(n=>new Z(...n).applyQuaternion(e.quaternion).add(e.position))}function or(e,t,o,s=1/0){let n=0;for(let a=0;a<t.length&&n<s;a++)o(e,t[a])&&(n+=a<4?3:1);return n}function wd(e,t,o,s){if(!s)return;const n=e.v*s,a=-e.u*s;o.translateX(n),o.translateZ(a),o.rotateY(-e.rate*s),t.wheelSpin=e.wheelSpin.map((i,r)=>i+e.tyres[r].speed*s/e.spec.wheelRadius),e.wiper.running&&(t.sweep=lt(t.sweep+s/e.wiper.duration,Math.floor(t.sweep),Math.floor(t.sweep)+1))}class Md extends lc{constructor(t){super(),this.hdr=t,this.film=t?new vd:null,this.done=0,this.dirty=!0,this.ev=0,this.aperture=2.8,this.shutter=125,this.targetPlane=0,this.setPose(0)}setPose(t){this.index=(t+es.length)%es.length,this.replayLens=!1,this.reset(),Object.assign(this,es[this.index]),this.findAngle=!0,this.depth=!1,this.targetPlane=0,this.invalidate()}fromTripod(t,o,s){const n=o.position.clone().sub(t.target).applyQuaternion(s.quaternion.clone().invert());this.angle=Math.atan2(n.x,n.z)*180/Math.PI,this.radius=n.length(),this.elevation=Math.asin(n.y/this.radius)*180/Math.PI,this.height=t.height,this.pan=t.pan,this.roll=t.roll,this.frameX=t.frameX,this.frameY=t.frameY;const a=o.aspect<1.38?1.38/o.aspect:1;this.focal=t.focal*a,this.replayLens=!0,this.findAngle=!1,this.invalidate()}change(t,o){if(t==="pose"){this.setPose(this.index+o);return}if(t==="focus")this.targetPlane=(this.targetPlane+o+an.length)%an.length;else{const s=os.find(a=>a.id===t);if(!s)return;let n=s.values.indexOf(this[t]);if(n<0){const a=s.values.findIndex(i=>i>this[t]);n=(a<0?s.values.length:a)-(o>0?1:0)}this[t]=s.values[lt(n+o,0,s.values.length-1)]}t==="ev"?this.dirty=!0:this.invalidate()}get progress(){return this.done/ss}get controls(){const o=(this.hdr?os:os.filter(({id:s})=>!["aperture","shutter"].includes(s))).map(({id:s,label:n,format:a,values:i})=>({id:s,label:n,text:a(s==="focal"?Math.round(this[s]):this[s]),first:this[s]===i[0],last:this[s]===i.at(-1)}));return this.hdr&&o.splice(2,0,{id:"focus",label:"Focus",text:an[this.targetPlane]}),[{id:"pose",label:"Camera",text:this.replayLens?"Replay":es[this.index].name},...o]}orbit(t,o,s=!1){s?(this.frameX=lt(this.frameX+t,.108,.892),this.frameY=lt(this.frameY+o,.125,.875)):(this.angle=(this.angle+t*248)%360,this.elevation=lt(this.elevation+o*101,-12,84)),this.invalidate()}dolly(t){this.radius=lt(this.radius*Math.exp(t),2.72,this.replayLens?96:24),this.invalidate()}invalidate(){this.film&&(this.film.samples=0),this.done=0,this.dirty=!0}avoidObstacles(t,o,s,n){const{angle:a,radius:i,elevation:r,focal:h}=this,l=er(o,s.spec),f=os[0].values;let c,p=1/0;for(const[d,u,m]of yd){this.angle=d*a,this.elevation=lt(r+u,-12,84),this.radius=Math.max(2.94,i*m),super.place(t,o,s,n);const g=or(t.position,l,n.blocked,p);if(g>=p)continue;const v=h*this.radius/i;if(this.focal=f.reduce((x,w)=>Math.abs(x-v)<Math.abs(w-v)?x:w),p=g,c={angle:this.angle,elevation:this.elevation,radius:this.radius,focal:this.focal},g===0)break}Object.assign(this,c)}place(t,o,s,n){this.findAngle&&n?.blocked&&this.avoidObstacles(t,o,s,n),this.findAngle=!1,super.place(t,o,s,n),t.aspect<1.38&&(t.fov=2*Math.atan(Math.tan(t.fov*Math.PI/360)*1.38/t.aspect)*180/Math.PI),this.focusDepth=bd(t.position.distanceTo(this.target),this.targetPlane)}expose(t,o,s,n,a){const i=this.ray;t.position.sub(o.position),wd(s,n,o,i.time),t.position.add(o.position),di(t,this),pd(t,i,this.focusDepth,a.width,a.height)}capture(){this.requested=!0}draw(t,o,s){const n=t.r,a=n.domElement;let i=this.done>=ss;if(!(!this.dirty&&!this.requested&&i)){if(!i||!this.hdr){this.film&&this.film.size(a.width,a.height),this.ray=ud(this.done,this.focal,this.aperture,this.shutter);const r=n.toneMappingExposure;this.hdr||(n.toneMappingExposure*=Math.pow(2,this.ev));try{t.draw(o,2,0,0,this)}finally{n.toneMappingExposure=r}this.done=this.hdr?this.film.samples:ss,i=this.done>=ss}if(this.film?.show(n,t.cam,this.ev),this.dirty=!1,i&&this.requested){this.requested=!1;const r=o.track.name+" "+Math.round(o.s)+"m "+Math.round(this.focal)+"mm";fc(a,r,h=>s(h?"Photo captured":"Capture unavailable"))}}}dispose(){this.film?.dispose()}}const kd={balea:[[384,4.07,1.19],[595,10.5,13],[843,-9,12],[1752,11.3,9.3],[1875,-9,14],[2069,11,15],[2295,-4.36,1.15],[2609,5.63,2.1],[2847,11,12],[3029,-6.2,1.86],[3177,10,7.8]],santa:[[341,-5,.81],[1030,-5.24,2.77],[1270,5.75,2.53],[2292,-4.21,.92],[2652,-5.6,1.35],[2861,4.62,3.8],[3064,-4.77,1.01],[3186,-5.6,2.1]],bicaz:[[324,3.8,.87],[415,-3.96,1.24],[612,-8.4,7],[806,10,6],[1375,4.92,1.13],[1955,-5.24,2.53],[2338,-4.43,1.38],[2700,3.7,.67]],dobrogea:[[160,7.8,1.4],[485,-9,4.5],[1217,7,.8],[1489,-5,1.1],[2170,14,7.7],[2352,11,5.8],[3178,-7,1.74]],apuseni:[[156,5.13,1.31],[622,-7,4.14],[1e3,7.44,6],[1810,4.7,.74],[2415,6.8,1.8],[2676,9.3,4.89],[2917,6.43,2.03],[3167,-6.2,1.37],[3482,5.6,1.21]]},Na=[4.25,4.14,4.71,3.8,5.42,4.02,4.95,3.91,4.46],Ia=[null,null,3,null,null,1,null,2,null,null,0,null,null,3],Va=e=>Math.round(e*gs),Ro=(e,t,o)=>e.sample(t.start+(t.end-t.start)*o);function zd(e){const t=[];let o=e.start;for(const s of[...e.cuts,e.tick]){const n=t.length;for(;o<s;){const a=t.length,i=e.sample(o),r=Math.min(Na[a%Na.length],Math.max(3,76/Math.max(1,Math.abs(i.u))));let h=Math.min(s,o+Va(r));const l=s-h;l>0&&l<Va(1.86)&&(r+l/gs<5.4?h=s:h=Math.floor((o+s)/2)),t.push({start:o,end:h,index:a,opening:a===n,closing:h===s}),o=h}}return t}const io=new Z,rn=new Z,Ea=new ue,ns=new Z;function Sd(e,t,o){Ea.copy(e.quaternion).invert();let s=0;for(let n=0;n<8;n++){ns.set((n&1?1:-1)*(o.halfWidth+.105),n&2?1.46:0,(n&4?1:-1)*(o.halfLength+.048)).applyQuaternion(t.quaternion).add(t.position).sub(e.position).applyQuaternion(Ea);const a=Math.max(Math.abs(ns.x)/e.aspect,Math.abs(ns.y));s=Math.max(s,a/Math.max(.15,-ns.z))}return .846*10.125/s}class _d extends hc{constructor(t,o,s,n=!1){super({station:t,side:o,rise:s,height:.786,pan:-.13,frameY:.51}),this.broadcast=!0,this.wide=n,this.mic={}}place(t,o,s,n){super.place(t,o,s,n);const a=io.subVectors(t.position,this.target).length(),i=this.wide?.73:1,r=4.46*a/Math.sqrt(1+(a/26)**2),h=Math.min(1,t.aspect*9/16),l=lt(r*i,5,109)*h,f=Sd(t,o,s.spec);this.focal=l/(1+(l/f)**10)**.1,t.fov=2*Math.atan(10.125/this.focal)*180/Math.PI,this.focus=this.wide?0:a,io.normalize(),rn.set(s.v,0,-s.u).applyQuaternion(o.quaternion);const c=s.track.sample(this.station).heading;this.mic.distance=a,this.mic.radial=rn.dot(io),this.mic.pan=Math.sign(this.side)*(io.z*Math.cos(c)-io.x*Math.sin(c)),this.mic.front=rn.set(0,0,-1).applyQuaternion(o.quaternion).dot(io),this.mic.listener??={track:s.track,s:this.station,offset:this.side,yaw:-Math.sign(this.side)*Math.PI*.5,cover:dc(s.track,this.station)}}}const Cd=[.48,.06,.94,.28,.7,.001,.999];function Pd(e,t,o,s){const n=new _e;return Cd.map(a=>(Se(n,Ro(e,t,a),s),er(n,o)))}function Dd(e,t,o){const s=new _e,n=[],a=t.end-.001;for(let i=t.start;Se(s,e.sample(i),o),n.push(new Z(0,.786,-.13).applyQuaternion(s.quaternion).add(s.position)),i!==a;i=Math.min(a,i+8));return n}function Ad(e,t){const o=new Z,s=new Z;for(let n=1;n<e.length;n++){o.subVectors(e[n],e[n-1]),s.subVectors(t,e[n-1]);const a=lt(s.dot(o)/Math.max(1e-5,o.lengthSq()),0,1);if(s.addScaledVector(o,-a).lengthSq()<3.05**2)return!0}return!1}function Td(e,t,o,s,n){const a=Ro(e,t,0),i=Ro(e,t,.999),r=Ro(e,t,.5),[h,l]=[Math.min(a.s,i.s),Math.max(a.s,i.s)],f=s.gallery&&l>s.gallery[0]&&h<s.gallery[1],c=kd[s.id]?.find(([A])=>A>=h&&A<l),p=i.s<a.s?-1:1,d=l-h<7,{index:u,opening:m,closing:g}=t,v=Ia[u%Ia.length];if(!m&&!g&&!c&&!d&&v!==null)return{mode:v};const x=u%2?1:-1,w=s.width*.5,y=c?.[0]??(m?Math.max(a.s+8,i.s-3):d?r.s+7.3*x:g?i.s-8*p:Ro(e,t,[.58,.44,.69,.38][u%4]).s),b=c?.[1]??x*(w+[1.72,.52,1.23,2.36][u%4]),k=c?.[2]??(m?.75:f?1.66:[1.37,.79,3.4,1.59,2.57][u%5]),M=[[y,b,k],[y,-b,k],[y+3.4,x*(w+.5),1.87],[y-3.1,-x*(w+.78),2.71],[r.s,x*(w+.29),3.7],[r.s,-x*(w+.38),3.21],[r.s,0,f?3.96:11.6]];if(m&&a.s<3&&l<40){const A=l<6?6.75:Math.max(18,l-1);M.unshift([A,-w+.09,1.08],[A,w-.12,1.18])}f&&M.unshift([y,4.02,1.51],[r.s,-4.28,1.64]);const z=Pd(e,t,n,s),C=new Z,S=Dd(e,t,s);let _=1/0,P;for(const[A,D,L]of M){const T=new _d(A,D,L,L>4.5);if(T.anchor(C,s,o),Ad(S,C))continue;let R=0;for(const j of z){if(C.distanceToSquared(j[0])<10.89){R=1/0;break}if(o.blocked&&(R+=or(C,j,o.blocked,_-R)),R>=_)break}if(!(R>=_)&&(_=R,P=T,!R))break}return!P||_>7?{mode:u%2?3:2}:{mode:2,shot:P}}class jd{constructor(t,o){this.tape=t,this.world=o,this.clips=zd(t)}at(t){const o=this.clips.find(a=>a.end>t)??this.clips.at(-1);if(!o)return{mode:2};const{spec:s,track:n}=this.tape.chapters[0].state;return o.camera??=Td(this.tape,o,this.world,n,s)}}const sr=2;function Ld(e,{wheelRadius:t,tyreWidth:o=.155,track:s,wheelbase:n,pickup:a}){const i=[],r=[],h=[],l=[];function f(p,d){const{position:u,normal:m}=p.attributes,g=new Map,v=new Uint32Array(u.count),x=[],w=i.length/3,y=d<0?120:d<.5?a?19:25:31;for(let M=0;M<u.count;M++){const z=u.getX(M),C=u.getY(M),S=u.getZ(M),_=Math.round(z*y)+512*(Math.round(C*y)+512*Math.round(S*y));let P=g.get(_);P===void 0?(P=i.length/3,g.set(_,P),i.push(z,C,S),r.push(m.getX(M),m.getY(M),m.getZ(M)),h.push(d,0),x.push(1)):(i[P*3]+=z,i[P*3+1]+=C,i[P*3+2]+=S,r[P*3]+=m.getX(M),r[P*3+1]+=m.getY(M),r[P*3+2]+=m.getZ(M),x[P-w]++),v[M]=P}for(let M=0;M<x.length;M++){const z=(M+w)*3;for(let C=0;C<3;C++)i[z+C]/=x[M];Math.hypot(r[z],r[z+1],r[z+2])<1e-5&&(r[z+1]=1)}const b=p.index?.array||null,k=new Set;for(let M=0;M<(b?.length||u.count);M+=3){const z=v[b?b[M]:M],C=v[b?b[M+1]:M+1],S=v[b?b[M+2]:M+2];if(z===C||z===S||C===S)continue;const _=Math.min(z,C,S),P=Math.max(z,C,S),A=z+C+S-P-_,D=(_*65536+A)*65536+P;k.has(D)||(k.add(D),l.push(z,C,S))}}for(const p of e)f(p.geometry,p.tone);for(const p of[-1,1])for(const d of[-1,1])for(const[u,m,g]of[[t,o-.008,.05],[t*.593,o+.005,.53],[t*.216,o+.022,.88]]){const v=new Bo(u,u,m,28).rotateZ(Math.PI/2).translate(p*s*.5,t,d*n*.5),x=h.length;f(v,g);for(let w=x+1;w<h.length;w+=2)h[w]=1;v.dispose()}const c=new Gt;return c.setAttribute("position",new yt(i,3)),c.setAttribute("normal",new yt(r,3)),c.setAttribute("ink",new yt(h,2)),c.setIndex(l),c.normalizeNormals(),c.computeBoundingSphere(),c.boundingSphere.radius+=.42,c}const Fd=`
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
  }`,Rd=`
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
  }`;function Bd(e){return ke.smoothstep(e,3.8,10.2)*(1-ke.smoothstep(e,65,108))}function Ud(e){const t=Math.abs(e);return ke.lerp(.3,1,ke.smoothstep(t,2.5,9))*(1-ke.smoothstep(t,170,260))}class Ds{constructor(t,o){const{panels:s,ride:n}=t.silhouette();this.geometry=Ld(s,o);const a=this.uniforms={hub:{value:new Z(o.track*.5,o.wheelbase*.5,n)},chassis:{value:new _t},fade:{value:0},stopLight:{value:0}},i=this.root=new $t;i.name="Personal best",i.visible=!1;for(const r of[!0,!1]){const h=new At({uniforms:a,vertexShader:Fd,fragmentShader:r?"void main(){gl_FragColor=vec4(0.);}":Rd,side:ct,transparent:!0,forceSinglePass:!0,depthWrite:r,colorWrite:!r,depthFunc:r?uc:pc}),l=new st(this.geometry,h);l.renderOrder=r?11:12,l.layers.set(sr),i.add(l)}}update(t,o,s=!1,n=!1){const a=o?o.s-t.s:0,i=!o||s&&n&&Math.abs(a)<4&&Math.abs(o.offset-t.offset)<1.7?0:(s?Ud:Bd)(a);this.root.visible=i>0,i&&(Se(this.root,o,t.track),this.uniforms.fade.value=i,this.uniforms.chassis.value.set(o.roll,o.pitch,o.heave,o.steer),this.uniforms.stopLight.value=Math.min(1,o.brake*2.7))}dispose(){this.root.removeFromParent(),this.geometry.dispose(),this.root.children.forEach(t=>t.material.dispose())}}function nr(e,t,o){return Math.abs(t.s-e.s)<2*o.halfLength+.5&&Math.abs(t.offset-e.offset)<2*o.halfWidth+.15}class qd{constructor(t,o,s){this.car=t,this.body=o,this.ghost=new Ds(s,t.dynamics),this.spin=0,o&&(o.root.visible=!1)}addTo(t){t.add(this.ghost.root),this.body&&t.add(this.body.root)}update(t,o,s,n=0,a=!1){const{body:i}=this,r=o&&nr(t,o,this.car.dynamics),h=!!o&&!!i&&!r;this.ghost.update(t,h?null:o,!0,a),i&&(i.root.visible=h&&Math.abs(o.s-t.s)<900,i.root.visible&&(Se(i.root,o,t.track),this.spin=(this.spin+o.speed*s/this.car.dynamics.wheelRadius)%(Math.PI*2),i.setFinish?.(null,n,0,o.lights),i.update({steer:o.steer,brake:lt(o.brake,0,1),roll:o.roll,pitch:o.pitch,heave:o.heave,rainClock:t.view?.rainClock,spin:this.spin,speed:Math.abs(o.speed)*3.6,gear:1})))}dispose(){this.ghost.dispose();const{body:t}=this;t&&(t.root.removeFromParent(),t.root.traverse(o=>{o.geometry?.dispose();for(const s of[o.material].flat())s?.dispose()}))}}const Nd={south:6.5,north:6.3},oe=5.9,ro=1;let co;function Wa(){if(co)return co;const e=document.createElement("canvas"),t=e.getContext("2d");return e.width=1024,e.height=400,t.fillStyle="#14181b",t.fillRect(0,0,1024,400),t.fillStyle="#ffc329",t.fillRect(14,14,996,372),t.fillStyle="#14181b",t.textAlign="center",t.textBaseline="middle",t.font='italic 800 190px "Barlow Condensed",Impact,sans-serif',t.fillText("RADAR",512,140,940),t.font='800 92px "Barlow Condensed",Impact,sans-serif',t.fillText("RANKING DE LOS VALIENTES",512,300,940),co=new Dn(e),co.colorSpace=Yt,co.anisotropy=8,co}class Id{constructor(t,o){const{track:s,course:n}=t;this.root=new $t,this.root.name="Speed cameras",this.parts=[],this.posts=[],this.lights={},this.course=n;const a=(f,c=!0)=>{const p=new Mt(f);return c&&(p.onBeforeCompile=d=>t.receiveLamps(d)),this.parts.push(p),p},i=a({color:9278873,roughness:.42,metalness:.55}),r=a({color:15001315,roughness:.5}),h=a({color:790547,roughness:.12,metalness:.3}),l=a({map:Wa(),roughness:.55});o.lamps&&(l.emissive.set(16777215),l.emissiveMap=Wa(),l.emissiveIntensity=.22);for(const[f,{way:c,s:p}]of Object.entries(mc)){const d=gc.find(M=>M.id===f),u=d?.sample(p);if(!u)continue;const m=new $t,g=(d.datum??0)-(s.datum??0),v=Nd[c];m.position.set(u.x,u.y+g,u.z),m.rotation.y=-u.heading;const x=u.x+Math.cos(u.heading)*v,w=u.z+Math.sin(u.heading)*v,y=t.ground(x,w)-m.position.y-.3,b=(M,z,...C)=>{const S=new st(M,z);return S.position.set(...C),S.castShadow=S.receiveShadow=!0,this.parts.push(M),m.add(S),S};b(new Bo(.075,.12,oe+.35-y,14),i,v,(oe+.35+y)/2,0),b(new Bo(.055,.075,v-ro+.1,12).rotateZ(Math.PI/2),i,(v+ro)/2,oe,0),b(new Ae(.34,.9,.26),r,v-.02,y+1.75,.16);for(const M of[ro+.35,ro+1.15])b(new Ae(.26,.24,.52),r,M,oe-.24,.12),b(new Ae(.32,.03,.62),i,M,oe-.1,.14),b(new Bo(.075,.075,.05,18).rotateX(Math.PI/2),h,M,oe-.25,.4);b(new Ae(.3,.2,.16),h,ro+.75,oe-.25,.2),b(new Ae(2.5,1,.05),i,v-1.9,oe-.12,.1),b(new Bt(2.46,.96),l,v-1.9,oe-.12,.13).castShadow=!1;const k=new un(new Za({color:16777215,map:Vd(),blending:Ie,transparent:!0,depthWrite:!1,fog:!1}));k.position.set(ro+.75,oe-.25,.35),k.scale.setScalar(7),k.visible=!1,this.parts.push(k.material),this.lights[c]=k,m.add(k),this.root.add(m),n&&this.posts.push(n.post({x,y:m.position.y+y,z:w},.12,oe-y,"steel"))}}fire(t){this.lights[t]&&(this.lights[t].fired=performance.now())}update(){for(const t of Object.values(this.lights)){const o=t.fired?(performance.now()-t.fired)/1e3:1;t.visible=o<.3,t.material.opacity=1-o/.3}}dispose(){this.root.removeFromParent();for(const t of this.parts)t.dispose();for(const t of this.posts)this.course.drop(t)}}let cn;function Vd(){if(cn)return cn;const e=document.createElement("canvas"),t=e.getContext("2d");e.width=e.height=128;const o=t.createRadialGradient(64,64,0,64,64,64);return o.addColorStop(0,"#fff"),o.addColorStop(.12,"#ffffffd0"),o.addColorStop(.4,"#ffffff30"),o.addColorStop(1,"#fff0"),t.fillStyle=o,t.fillRect(0,0,128,128),cn=new Dn(e)}let Oa;function Ed(){return Oa??=Ve("/circunvalar/trafico.bin","Missing city traffic").then(Wd).catch(e=>{throw Oa=null,e})}function Wd(e){const t=new DataView(e).getUint32(0,!0),o=4+t,{scale:s,models:n}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));return ui.map(({name:a})=>{const i=n.find(r=>r.name===a);return{...i,scale:s,lods:i.lods.map(r=>({position:new Int16Array(e,o+r.position,r.count*3),normal:new Int8Array(e,o+r.normal,r.count*3),color:new Uint8Array(e,o+r.color,r.count*4),hub:new Int16Array(e,o+r.hub,r.count*2),index:new Uint16Array(e,o+r.index,r.indices)}))}})}const Od=46,Gd=560,ln=[-1,1],Ga=[1],$d=`
  attribute vec4 skin;
  attribute vec2 hub;
  attribute vec3 tint;
  attribute vec4 state;
  varying vec3 vSkin,vGlow;
  varying float vKind;
`,Yd=`
  float spin=state.z;
  mat2 roll=mat2(cos(spin),sin(spin),-sin(spin),cos(spin));
  bool wheel=hub.x>0.;
`;function Hd(e){const t=new Mt({roughness:.5,metalness:0,side:ct,envMapIntensity:1});return t.name="City traffic",t.onBeforeCompile=o=>{e(o),o.vertexShader=$d+o.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        ${Yd}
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
 totalEmissiveRadiance+=vGlow;`)},t}const To=new Ct,jo=new As(0,0,0,"YXZ"),as=new ue,is=new Z,$a=new Z(1,1,1),rs=new vt,cs=new Z;class Xd{constructor(t,o,s,n=48,a=!0){this.library=t,this.root=new $t,this.root.name="City traffic",this.dark=s.night?1:s.sunAt?.7:s.rain?.55:0,this.material=Hd(i=>o.receiveLamps(i,.75)),this.rich=a,this.meshes=t.map(i=>i.lods.map((r,h)=>{const l=new Gt,f=1/i.scale,c=new Float32Array(r.position.length),p=new Float32Array(r.hub.length);r.position.forEach((v,x)=>{c[x]=v*f}),r.hub.forEach((v,x)=>{p[x]=v*f}),l.setAttribute("position",new St(c,3)),l.setAttribute("normal",new St(r.normal,3,!0)),l.setAttribute("skin",new St(r.color,4,!0)),l.setAttribute("hub",new St(p,2)),l.setIndex(new St(r.index,1));const d=h?n:12,u=new Ke(new Float32Array(d*3),3),m=new Ke(new Float32Array(d*4),4);u.setUsage(Qt),m.setUsage(Qt),l.setAttribute("tint",u),l.setAttribute("state",m);const g=new Zt(l,this.material,d);return g.instanceMatrix.setUsage(Qt),g.count=0,g.frustumCulled=!1,g.castShadow=!h,g.receiveShadow=!0,this.root.add(g),g})),this.contact=Qd(n),this.glow=Jd(n*4+4),this.root.add(this.contact,this.glow),this.cameras=new Id(o,s),this.root.add(this.cameras.root)}update(t,o,s){if(this.root.visible=!!t,!t)return;this.cameras.update();for(const f of this.meshes)for(const c of f)c.count=0;const n=Math.sin(s*9.4)>-.1,{position:a,color:i}=this.glow.geometry.attributes;let r=0,h=0;const l=(f,c,p,d,u)=>{cs.set(f[0]*c,f[1],f[2]).applyMatrix4(To),a.setXYZ(h,cs.x,cs.y,cs.z),i.setXYZ(h++,p,d,u)};for(const f of t.cars){if(!f.active)continue;const c=t.pose(f),p=this.library[f.model];is.set(c.x,c.y+.01,c.z);const d=is.distanceTo(o.position);if(d>Gd)continue;const u=f.hurt>0?0:Math.max(-.035,Math.min(.035,-(f.pull??0)*.006)),m=Math.sin(f.yaw),g=Math.cos(f.yaw);if(jo.set(Math.atan(c.slope*g+c.bank*m),-c.bearing,Math.atan(c.bank*g-c.slope*m)),as.setFromEuler(jo),To.compose(is,as,$a),r<this.contact.instanceMatrix.count&&d<200){const z=ui[f.model];this.contact.setMatrixAt(r++,Kd.copy(To).multiply(Zd.makeScale(z.halfWidth*(z.bike?1.7:2.5),1,z.halfLength*2.3)))}(u||f.lean)&&(jo.x+=u,jo.z-=f.lean??0,as.setFromEuler(jo),To.compose(is,as,$a));const v=this.meshes[f.model],x=d<(this.rich?Od:26)&&v[0].count<v[0].instanceMatrix.count?v[0]:v[1],w=x.count;if(w>=x.instanceMatrix.count)continue;x.count++,x.setMatrixAt(w,To),rs.setHex(f.paint);const y=f.hurt>0?n?2:0:n?f.signal:0,{tint:b,state:k}=x.geometry.attributes;if(b.setXYZ(w,rs.r,rs.g,rs.b),k.setXYZW(w,f.brake,y,-f.spin/p.radius%(Math.PI*2),this.dark),p.beacon&&h+2<=a.count)for(const z of ln){const C=Math.max(0,Math.cos(s*8.5+z*1.1))**5;l(p.beacon,z,1.5*C,.62*C,.06*C)}const M=((o.position.x-c.x)*Math.sin(c.bearing)-(o.position.z-c.z)*Math.cos(c.bearing))/Math.max(1,d);if(!(h+2>a.count)){if(M>.05&&this.dark&&p.head)for(const z of p.head[0]?ln:Ga)l(p.head,z,...[1,.9,.7].map(C=>C*this.dark*Math.min(1,M*1.5)));else if(M<-.05&&p.tail&&(this.dark||f.brake)){const z=Math.min(1,.3*this.dark+.75*f.brake);for(const C of p.tail[0]?ln:Ga)l(p.tail,C,z,.03*z,.01*z)}}}for(const f of this.meshes.flat())f.count&&(f.instanceMatrix.needsUpdate=!0,f.geometry.attributes.tint.needsUpdate=!0,f.geometry.attributes.state.needsUpdate=!0);this.contact.count=r,this.contact.instanceMatrix.needsUpdate=!0,this.glow.geometry.setDrawRange(0,h),a.needsUpdate=i.needsUpdate=!0}dispose(){this.root.removeFromParent(),this.cameras.dispose();for(const t of this.root.children)t.geometry.dispose(),t.dispose?.();this.material.dispose(),this.contact.material.dispose(),this.glow.material.dispose()}}const Kd=new Ct,Zd=new Ct;function Qd(e){const t=new Bt(1,1).rotateX(-Math.PI/2).translate(0,.03,0),o=new At({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){vec2 d=smoothstep(vec2(.55),vec2(1.),abs(p));gl_FragColor=vec4(0.,0.,0.,.62*(1.-d.x)*(1.-d.y));}"}),s=new Zt(t,o,e);return s.frustumCulled=!1,s.renderOrder=2,s.count=0,s}function Jd(e){const t=new Gt;for(const n of["position","color"])t.setAttribute(n,new St(new Float32Array(e*3),3).setUsage(Qt));t.setDrawRange(0,0);const o=new At({transparent:!0,depthWrite:!1,blending:Ie,vertexShader:`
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
      }`}),s=new ii(t,o);return s.frustumCulled=!1,s.renderOrder=3,s}const fn=["minimum","low","medium","high","ultra"],ls=(e,t)=>fn[Math.min(fn.indexOf(e),fn.indexOf(t))];function Ya(e,t=0){const o=t?"low":"medium";return{...e,effects:ls(e.effects,"medium"),plants:ls(e.plants,o),distance:ls(e.distance,o),reflections:ls(e.reflections,"low"),shadows:e.shadows==="high"?"medium":e.shadows}}function tu(e,t,o){const s=o?e:Math.floor(e/2),n=o?Math.floor(t/2):t;return o?[{x:0,y:t-n,w:s,h:n},{x:0,y:0,w:s,h:n}]:[{x:0,y:0,w:s,h:n},{x:e-s,y:0,w:s,h:n}]}const eu=["car","ext","cam","steady","chaseHeading","lastMode","lastShoulder","lastShot","wasFalling","frame","spray","crash","halos","probe","stageCar"],Ha=e=>Object.fromEntries(eu.map(t=>[t,e[t]]));class ou{constructor(t,o){this.view=t,this.stacked=o,this.strain=0,this.pane={width:1,height:1}}async load(t){const o=await t.exterior(),{view:s}=this;this.dispose();const n=s.cam.clone();this.second={car:t,ext:o,cam:n,steady:new pi,probe:new jn,frame:0,chaseHeading:null}}fit(t,o){this.panes=tu(t,o,this.stacked);const{w:s,h:n}=this.panes[0];return this.second&&(this.second.cam.aspect=s/n,this.second.cam.updateProjectionMatrix()),s/n}prepare(){const{view:t,second:o}=this,{scene:s,world:n,climate:a}=t;if(this.world!==n&&(this.world=n,this.paths=[n.paths,n.paths?.twin()],o.spray?.dispose(),o.crash?.dispose(),o.halos?.dispose(),o.spray=new mi(s,a,o.car.dynamics),o.crash=new wi(s,n),o.halos=new Ls(s,o.car),o.stageCar=o.car),o.cam.far=t.cam.far,o.cam.layers.mask=t.cam.layers.mask,o.ext.prepareStage?.(),s.add(o.ext.root),!this.ghosts){this.ghosts=[new Ds(o.ext,o.car.dynamics),new Ds(t.ext,t.car.dynamics)];for(const i of this.ghosts)s.add(i.root)}}lend(t){const{view:o}=this,s=Ha(o);Object.assign(o,this.second);try{t()}finally{Object.assign(this.second,Ha(o)),Object.assign(o,s)}}forEach(t){t(0),this.lend(()=>t(1))}reset(t=null){const{view:o}=this;this.forEach(s=>{t!==null&&t!==s||(o.spray.clear(),this.paths[s]?.clear(),o.chaseHeading=null,o.frame=0)})}ease(t){const{view:o}=this;if(!o.adapts)return o.scalePixels(1);const{budget:s}=o;o.scalePixels(xc[s.observe(t,o.frameLimit,o.preset!=="auto")]),o.preset==="auto"&&s.short>2&&!this.strain&&(s.short=0,this.strain=1,o.easeScenery())}draw(t,o,s,n=0){const{view:a,second:i,pane:r}=this,{r:h,world:l}=a;this.ease(n);const f=[a.ext.root,i.ext.root],c=[a.halos,i.halos],p=[a.ext,i.ext].map(u=>(u.lampsOut??1)>.4),d=h.getViewport(this.viewport??=new _t);h.setScissorTest(!0);try{this.forEach(u=>{const{vehicle:m,mode:g,shot:v,result:x}=t[u],w=t[1-u],y=f[1-u],b=this.ghosts[u],{x:k,y:M,w:z,h:C}=this.panes[u];h.setViewport(k,M,z,C),h.setScissor(k,M,z,C),r.width=Math.round(z*h.getPixelRatio()),r.height=Math.round(C*h.getPixelRatio()),l.follow(this.paths[u]),l.fitLighting(a.car,a.ext.root),this.showOther(t[u],w.vehicle,y,b),this.ghosts[1-u].root.visible=!1,this.follower=!!u,this.other={vehicle:w.vehicle,body:y,halos:c[1-u],out:p[1-u]},a.draw(m,v?2:g,x?0:o,s,v)})}finally{h.setScissorTest(!1),h.setViewport(d),l.follow(this.paths[0])}}aside(t){const{vehicle:o,body:s,halos:n,out:a}=this.other;s.visible?n.update(s,t,this.view.climate.wetness,o.view,2,o.lights&&a):n.group.visible=!1}showOther({vehicle:t,car:o,mode:s,shot:n},a,i,r){const h=a.excursion||t.excursion,l=t.s-a.s,f=!n&&s===2&&l>0&&l<o.chase.distance+a.spec.halfLength+.8&&Math.abs(a.offset-t.offset)<2.2,c=!h&&(f||nr(t,a,a.spec));Se(i,a),i.visible=!c&&Math.abs(a.s-t.s)<900;const{s:p,offset:d,yaw:u,steer:m,brake:g}=a,{roll:v,pitch:x,heave:w}=a.view;r.update(t,c?{s:p,offset:d,yaw:u,steer:m,brake:g,roll:v,pitch:x,heave:w}:null,!0,!n&&s!==2),r.root.visible&&(Se(r.root,a),r.uniforms.fade.value=Math.min(.45,r.uniforms.fade.value))}dispose(){const{second:t,view:o}=this;this.ghosts?.forEach(s=>s.dispose()),this.ghosts=null,this.world&&this.world===o.world&&(this.paths[1]?.dispose(),o.world.fitLighting(o.car,o.ext.root)),this.world=null,t&&(t.spray?.dispose(),t.crash?.dispose(),t.halos?.dispose(),t.probe.dispose(),t.ext.root.removeFromParent(),t.ext.root.traverse(s=>{s.geometry?.dispose();for(const n of[s.material].flat())n?.dispose()}),this.second=null)}}const ce=Z,hn=e=>(e.lampsOut??1)>.4,su=new ue,nu=new As;function ar(e,t=!1){const o=new ms(t?16773082:16770750,t?2.45:2.55);o.position.set(-90,120,65);const s=t?4:40;return Object.assign(o.shadow.camera,{near:1,far:t?16:300,left:-s,right:s,top:s,bottom:-s}),o.shadow.camera.updateProjectionMatrix(),o.shadow.mapSize.setScalar(t?1536:2048),o.shadow.normalBias=t?.0019:1.04*(2*s/o.shadow.mapSize.x),o.shadow.bias=t?-4e-6:-75e-6,o.castShadow=!0,e.add(o,o.target,new fi(16776175,9208178,t?1.03:1.55)),o}const Xa={bicaz:"/env/fields.hdr",dobrogea:"/env/steppe.hdr",balea:"/env/rainfront.hdr",santa:"/env/autumn.hdr",apuseni:"/env/fields.hdr",circunvalar:"/env/fields.hdr"},dn=new Map;function Ka(e){return dn.has(e)||dn.set(e,vi(Xa[e]||Xa.circunvalar).then(t=>(t.mapping=oi,t))),dn.get(e)}function au(e){const t=new Qe;t.environment=e,t.environmentIntensity=.72,t.background=new vt("#293039"),t.fog=new Tn(2435632,.026),(t.userData.key=ar(t,!0)).position.set(-3,6,-3);const s=t.userData.rim=new ms(13625599,3.8);s.position.set(1,1,1.8),t.add(s);const n=t.userData.lift=new $t;t.add(n);const a=t.userData.service=new ms(16773849,1.16);a.position.set(1,-2,-3),a.visible=!1,t.add(a);const i=new Mt({color:3291195,metalness:.08,roughness:.71}),r=t.userData.footprint=new mt;i.onBeforeCompile=l=>{l.uniforms.axles={value:r},l.vertexShader=`varying vec2 bay;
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
    `)};const h=new st(new Bt(200,200),i);h.rotation.x=-Math.PI/2,h.receiveShadow=!0,n.add(h);for(const l of[2.78,2.82]){const f=new st(new Uc(l,l+.011,140),new ae({color:12766154,transparent:!0,opacity:.22}));f.rotation.x=-Math.PI/2,f.position.y=.003,n.add(f)}return t}function iu(){const e={halfSpan:{value:1.22},extent:{value:2.17}},t=new At({uniforms:e,depthWrite:!1,toneMapped:!1,vertexShader:`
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
      }`}),o=new st(new Bt(80,40),t);return o.visible=!1,o.renderOrder=-2,o}class fu{constructor(t,o=!1){const s=vc(t,o||ve),n=this.r=new bc({canvas:t,context:s,alpha:!0});this.light=o||ve,ve&&(n.capabilities.maxTextureSize=Math.min(n.capabilities.maxTextureSize,yc())),n.autoClear=!1,n.toneMapping=wc,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=Mc,this.cam=new Ge(63,1,.13,1500),this.cam.layers.enable(sr),this.steady=new pi,this.mirrors=new Gc(n.extensions.has("EXT_color_buffer_float"));const a=new kc(n),i=new Ml;this.studio=au(a.fromScene(i,.032).texture),this.wall=iu(),this.studio.add(this.wall),this.ready=o||ve?Promise.resolve():Ka("santa").then(r=>{this.env=r}),this.title=new X0,a.dispose(),i.dispose(),this.fleet=new Oc(o||ve?1:3),this.probe=new jn,this.budget=new zc,this.adaptive="auto",this.frameLimit=0,this.share=1,this.strain=0,this.orbit=0,this.orbitY=0,this.zoom=1,this.frame=0,this.drag=null,this.lastInteraction=-10,this.headlamps=!1,this.garageClock=0,this.garageSteer=0,this.lampsMoving=0,t.addEventListener("pointerdown",r=>{this.garage&&(this.fixed&&this.fixed!==4&&this.fixed<6&&this.setAngle(0,!0),this.drag=[r.clientX,r.clientY],t.setPointerCapture(r.pointerId))}),t.addEventListener("pointermove",r=>{if(this.drag){if(this.fixed>=6){const h=this.fixed===7?-1:1;this.orbit+=(r.clientX-this.drag[0])*.008*h,this.orbitY=lt(this.orbitY+(r.clientY-this.drag[1])*.006,-.59,.48)}else this.fixed===4?(this.orbit=lt(this.orbit+(r.clientX-this.drag[0])*.002,-.5,.5),this.orbitY=lt(this.orbitY+(r.clientY-this.drag[1])*.002,-.33,.32)):(this.orbit+=(r.clientX-this.drag[0])*.009,this.orbitY=lt(this.orbitY+(r.clientY-this.drag[1])*.007,-.23,.77));this.drag=[r.clientX,r.clientY],this.lastInteraction=performance.now()/1e3}}),t.addEventListener("lostpointercapture",()=>{this.drag=null}),t.addEventListener("wheel",r=>{this.garage&&(r.preventDefault(),this.zoom=lt(this.zoom+r.deltaY*82e-5,this.fixed>=6?.38:.74,1.37))},{passive:!1}),this.resize()}resize(t=this.preset||"high",o=null){this.preset=t,this.budget.reset(),this.share=1;let s=Sc(t,this.custom,this.strain);this.split&&(s=Ya(s)),this.vr&&(s=Hn(s,t==="auto")),this.base=s;const n=s.effects;if(this.easeScenery(),this.vr)return this.quality=n,this.r.shadowMap.enabled=s.shadows!=="off",this.fitShadow();const a=o?.width??innerWidth,i=o?.height??innerHeight;this.quality=n,this.aspect=this.split?this.split.fit(Math.max(1,a),Math.max(1,i)):Math.max(1,a)/Math.max(1,i),this.r.setPixelRatio(this.pixelRatio=o?1:Math.min(window.devicePixelRatio,Math.sqrt(_c[s.resolution]/(a*i)),s.resolution==="ultra"?2:1.6)),this.r.setSize(Math.max(1,a),Math.max(1,i),!1),this.cam.aspect=this.aspect,this.cam.updateProjectionMatrix(),this.title.dirty=!0,this.cockpit?.resize(this.aspect),this.r.shadowMap.enabled=s.shadows!=="off",this.fitShadow()}easeScenery(){this.vr?this.detail=Hn(this.base,this.preset==="auto",this.vr.strain):this.split?this.detail=Ya(this.base,this.split.strain):this.detail=Cc(this.base,this.preset==="auto"?Math.min(2,this.strain):0)}scalePixels(t){t===this.share||this.vr||(this.share=t,this.r.setPixelRatio(this.pixelRatio*t))}get adapts(){return this.adaptive==="on"||this.adaptive!=="off"&&(this.preset==="auto"||this.quality!=="high")}fitPixels(t,o){if(this.vr||this.split||this.quality==="high")return;if(!this.adapts||o?.film)return this.scalePixels(1);const s=o&&!o.broadcast?this.budget.step:this.budget.observe(t,this.frameLimit,!0),n=innerWidth*this.pixelRatio,a=innerHeight*this.pixelRatio;this.scalePixels(hi(s,Math.max(n,a),Math.min(n,a)))}fitShadow(){const{sun:t,base:o}=this,s=Pc[o.shadows];if(!t||!s||t.shadow.mapSize.x===s)return;const{shadow:n}=t,{camera:a}=n;n.mapSize.setScalar(s),n.normalBias=1.04*(a.right-a.left)/s,n.map?.dispose(),n.map=null,this.frame=0}async setCar(t){if(this.car===t)return;const[o]=await Promise.all([this.fleet.load(t),this.ready]),[s,n]=o;this.ext?.root.removeFromParent(),this.ghost?.dispose(),this.ghost=null,this.title.exterior===this.ext&&(this.title.exterior=null,this.title.model=null),this.fleet.select(t,o),this.ext=s,this.cockpit=n,this.car=t,this.cockpit.scene.environment=this.env,this.cockpit.scene.environmentIntensity=.48,this.cockpit.resize(this.aspect),this.cockpit.setMirror(this.mirrors.centre.target.texture,this.mirrors.door.target.texture)}async setRival(t=null){if(this.rival?.car===t)return;const o=this.rivalTurn=(this.rivalTurn||0)+1;if(this.rival?.dispose(),this.rival=null,!t)return;const s=this.light?null:await t.exterior();o===this.rivalTurn&&(this.rival=new qd(t,s,s||this.ext),this.scene&&this.rival.addTo(this.scene))}async setTraffic(t=!1){this.cityLibrary=t?await Ed():null,!t&&(this.city?.dispose(),this.city=null)}async setSplit(t=null,o=!1){if(this.split?.dispose(),this.split=null,t){const s=new ou(this,o);await s.load(t),this.split=s}this.resize()}async cover(){if(this.light){this.showroom(),this.garage=!1,this.ext.setFinish?.(),this.title.dirty=!0;return}this.garage=!1,this.r.extensions.has("EXT_color_buffer_float")&&(this.optics??=new qa(this.r)),await this.title.show(this.r,this.ext,this.car,this.env,this.optics,this.quality)}drawCover(t){if(this.scalePixels(1),!this.light)return this.title.draw(this.r,this.aspect,t);if(!this.title.dirty&&!this.title.photo)return;const o=this.coverCam??=new Ge(26,1,.05,30),s=this.aspect,n=s>1.05,a=this.car.pickup?7.54:6.88;o.position.set(-5.09,1.52,-8.19),o.lookAt(0,.68,0),o.fov=2*ke.radToDeg(Math.atan(Math.max(n?a/s:5.54/s,3.98)/19.35)),o.setViewOffset(s,1,n?-.178*s:-.015*s,n?.032:-.11,s,1),this.studioFrame(o),this.title.dirty=this.title.photo=!1}still(){return new Md(!!this.optics&&this.quality==="high")}director(t){return new jd(t,this.world)}preroll(t,o){this.frame=0,this.chaseHeading=null,this.spray.clear(),this.world.paths?.clear();const s=new Dc(t),n=new _e,a=Math.max(o-gs*3,t.start,t.cuts.findLast(h=>h<=o)??0),i=!!this.optics&&this.quality==="high";let r=a;for(let h=a;h<=o;h=Math.min(o,h+(o-h>144?10:4))){const l=s.atTick(h);if(this.world.paths?.update(l.s,l.view),h>o-156&&(Se(n,l),this.spray.update(n,l,0,(h-r)/gs,this.r.domElement,this.cam,this.sunVector,i,this.quality)),h===o)break;r=h}this.spray.flecks.uniforms.drift.value.set(0,0,0)}prepareStudio(){if(!this.light)return this.workshopLight??=el(this.studio).catch(t=>{console.warn("Using the neutral inspection lights",t)})}showroom(t=!1){this.garage=!0,(!t||this.fixed===8&&!this.car.estate&&!this.car.pickup)&&(this.panels=new $c,this.fixed=0,this.orbit=-.82,this.orbitY=.015,this.zoom=1,this.pan=0),t||(this.headlamps=!1),this.ext.setFinish?.(null,0,0,this.headlamps),this.lastInteraction=performance.now()/1e3,this.studio.add(this.ext.root),this.studio.userData.footprint.set(this.car.dynamics.track/2,this.car.dynamics.wheelbase/2),this.ext.root.visible=!0,this.ext.root.position.set(0,-.002,0),this.ext.root.rotation.set(0,0,0),this.big=this.car.dynamics.halfLength>2.7?this.measure():null,this.garageSteer=this.fixed?0:.12,this.ext.update({...this.garagePose,rainClock:void 0}),this.ext.update(this.garagePose),this.drawGarage(0)}measure(){const t=new vo,o=new vo;this.ext.root.updateWorldMatrix(!0,!0),this.ext.root.traverseVisible(a=>{!a.isMesh||[a.material].flat().some(i=>i.transparent)||(a.geometry.boundingBox||a.geometry.computeBoundingBox(),t.union(o.copy(a.geometry.boundingBox).applyMatrix4(a.matrixWorld)))});const{min:s,max:n}=t;return{tall:n.y,length:n.z-s.z,width:2*Math.max(n.x,-s.x),middle:(s.z+n.z)/2,tail:n.z}}get garagePose(){return{...this.panels.pose,steer:this.garageSteer,lights:this.headlamps,rainClock:this.garageClock,occupied:!1}}switchLamps(){this.ext.update(this.garagePose),this.headlamps=!this.headlamps,this.ext.setFinish?.(null,0,0,this.headlamps),this.ext.update(this.garagePose),this.lampsMoving=1}setAngle(t,o=!1){this.fixed=t,this.panels.select(t),this.pan=0,o||(this.orbit=[-.82,0,-Math.PI*.5,Math.PI,0,Math.PI-25.6979*Math.PI/180,2.52,Math.PI*.5,Math.PI+.248][t]),this.orbitY=o?-.145:0,this.zoom=1,this.lastInteraction=performance.now()/1e3,this.garageSteer=0,this.ext.update(this.garagePose),document.querySelectorAll(".angles button").forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.act==="angle:"+t)))}studioFrame(t){this.vr||(this.shineLamps(t),this.r.clear(),this.optics&&this.quality==="high"?this.optics.drawInterior(this.r,this.studio,t,!0):this.r.render(this.studio,t))}shineLamps(t){const o=!!this.garage&&this.headlamps;o&&this.lampShow?.car!==this.car.livery&&(this.lampShow?.dispose(),this.lampShow=new Xc(this.studio,this.car)),this.lampShow?.update(this.ext.root,t,o&&hn(this.ext),this.fixed!==7)}serviceView(t){const o=this.fixed===6,s=this.serviceCamera??=new Ge(42,1,.022,30),n=this.orbit,a=this.panels.pose,i=a.open;this.ext.update({...t,...a,underside:!o,lights:this.headlamps,rainClock:this.garageClock,occupied:!1}),s.aspect=this.aspect;const r=Math.max(1,1.36/this.aspect),h=o?lt(1.075+this.orbitY,.46,1.53):lt(1.32+this.orbitY,.69,1.555),l=n-Math.PI,{rearEngine:f,pickup:c}=this.car,p=o?((f?1.67:1.88)+.76*(1-i))*r*this.zoom:Math.max(this.big?this.big.width*1.7:3.82,(this.big?this.big.length*1.75:c?7.88:7.27)/this.aspect)*this.zoom,d=p*Math.cos(h),u=o?new ce(.029,c?.79:.711,(f?1.476:c?-1.587:-1.46)+this.pan):new ce(.02,.261,(this.big?.middle??.052)+this.pan);s.position.set(Math.sin(n)*d,p*Math.sin(h)*(o?1:-1),-Math.cos(n)*d).add(u),s.up.set(0,1,0),o||s.up.set(Math.sin(l),0,-Math.cos(l)),s.lookAt(u),s.setViewOffset(this.aspect*1e3,1e3,(o?-27:this.aspect>1.3?-62:-38)*this.aspect,o?6:9,this.aspect*1e3,1e3),s.updateProjectionMatrix(),this.studioFrame(s)}cargoView(){const t=this.cargoCamera??=new Ge(42,1,.022,30),o=this.panels.pose,s=o.gate;this.ext.update(this.garagePose),t.aspect=this.aspect;const n=lt((1-this.zoom)*1.95,0,1)*s,a=this.car.pickup,i=this.orbit,r=a?lt(.61+.174*n+this.orbitY,.08,1.344):lt(.17+.084*n+this.orbitY,-.12,.555),h=(a?3.46+.085*s:3.69-.08*s)*Math.max(1,1.38/this.aspect)*this.zoom,l=h*Math.cos(r),f=a?new ce(this.pan,.913-.146*n,1.442+.067*s):new ce(this.pan,.978+.114*s-.298*n,1.726+.068*n);t.position.set(Math.sin(i)*l,h*Math.sin(r),-Math.cos(i)*l).add(f),t.lookAt(f),t.updateProjectionMatrix(),this.studioFrame(t)}drawGarage(t,o=null){if(this.vr)return;this.scalePixels(1),this.garageClock+=t,this.lampsMoving=Math.max(0,this.lampsMoving-t);const s=this.panels.advance(t,this.garageSound)||this.headlamps||this.lampsMoving>0,{key:n,rim:a,lift:i,photo:r,room:h,neutral:l}=this.studio.userData,f=this.fixed===6,c=this.fixed===7;if(this.studio.environmentIntensity=c?.36:f?.42:.653,n.position.set(...c?[-2,-3.6,.6]:f?[-1.8,4,1.3]:[-3,6,-3]),n.intensity=c?3.5:f?2.36:2.45,a.intensity=c?.43:f?1.35:3.64,i.visible=!c,this.studio.userData.service.visible=this.fixed===7,this.wall.visible=this.fixed>0&&this.fixed<4,h&&(i.visible=!1,h.visible=!c&&!this.wall.visible,this.studio.environment=h.visible?r:l,h.visible?(this.studio.environmentIntensity=f?.93:1.04,n.position.set(3.92,5.61,-2.36),n.intensity=f?2.16:1.88,a.position.set(-3.3,1.66,1.7),a.intensity=f?1.52:1.07):a.position.set(1,1,1.8)),this.fixed===8)return n.position.set(-2.12,1.79,4.3),n.intensity=1.58,a.intensity=.61,this.cargoView();if(this.fixed>=6)return this.serviceView(o);if(s&&this.ext.update(this.garagePose),this.fixed===5){const{big:x}=this,w=this.bootView??=Xn();Object.assign(w,Xn(),x&&{height:x.tall*.46,pan:x.tail-1.6,radius:x.tall*1.75,elevation:7,angle:30,roll:0});const y=this.cam;w.place(y,this.ext.root);const b=Math.min(1,this.aspect/.99)*(this.car.estate?.923:this.car.pickup?.845:this.car.rearEngine?1.04:1);y.fov=2*Math.atan(Math.tan(y.fov*Math.PI/360)*this.zoom/b)*180/Math.PI,y.aspect=this.aspect,y.updateProjectionMatrix(),this.studioFrame(y);return}if(this.fixed===4){const x=this.cockpit,w=this.inside??=new Ge(48,1,.022,6);w.position.set(...this.car.cabView??[.244,.152,.55]),w.rotation.set(-.468+this.orbitY,this.orbit,0,"YXZ"),w.fov=lt(2*Math.atan(.696/this.aspect)*180/Math.PI,43.5,78)*this.zoom,w.aspect=this.aspect,w.updateProjectionMatrix(),x.scene.environment=this.env,x.scene.environmentIntensity=.51,x.scene.background=this.env,x.scene.backgroundBlurriness=.026,x.scene.backgroundIntensity=.64,x.lightCabin?.(new ce(-2,3,-2),2.13,new vt(16775666),1.58),x.update({steeringAngle:.274,shake:0,lights:this.headlamps,rainClock:this.garageClock}),x.mirror.visible=!1,x.outside&&(x.outside.visible=!1),this.r.clear(),this.optics&&this.quality==="high"?this.optics.drawInterior(this.r,x.scene,w):this.r.render(x.scene,w),x.mirror.visible=!0,x.outside&&(x.outside.visible=!0),x.scene.background=null;return}if(this.fixed){const x=this.car.pickup,{big:w}=this,y=this.fixed===2,b=w&&y?w.middle:0,k=w?w.length/2+3:6,M=(w?Math.max(w.tall*1.32,(y?w.length*1.16:w.width*1.2)/this.aspect):Math.max(x?2.54:2.35,(y?x?5.72:5.4:2.55)/this.aspect))*this.zoom,z=M*this.aspect*.5,C=this.ortho??=new ri;Object.assign(C,{left:-z,right:z,top:M*.5,bottom:-M*.5,near:.1,far:k*2+4}),C.position.set(Math.sin(this.orbit)*k,w?w.tall*.48:x?.768:.68,b-Math.cos(this.orbit)*k),C.lookAt(0,C.position.y,b),C.updateProjectionMatrix(),this.wall.quaternion.copy(C.quaternion),this.wall.position.set(-Math.sin(this.orbit)*(k-2),0,Math.cos(this.orbit)*(k-2));const{halfSpan:S,extent:_}=this.wall.material.uniforms;S.value=(y?this.car.dynamics.wheelbase:this.car.dynamics.track)*.5,_.value=y?w?w.length*.5:x?2.413:this.car.rearEngine?2.022:2.16:1.02,this.shineLamps(C),this.r.clear(),this.r.render(this.studio,C);return}!this.drag&&performance.now()/1e3-this.lastInteraction>4&&(this.orbit+=t*.1);const p=this.orbit,d=.19+this.orbitY,{big:u}=this,m=u?.middle??0,g=this.cam,v=(u?5.1+u.length*.85:this.car.pickup?8.405:this.car.rearEngine?7.41:7.8)*Math.max(1,1.53/this.aspect)*this.zoom;g.position.set(Math.sin(p)*v*Math.cos(d),.84+Math.sin(d)*v,m-Math.cos(p)*v*Math.cos(d)),g.fov=30,g.lookAt(0,u?u.tall*.42:this.car.pickup?.632:.55,m),g.updateProjectionMatrix(),this.studioFrame(g)}async race(t,o=li(t),s=()=>{}){s("files"),this.garage=!1,this.chaseHeading=null,this.frame=0,this.budget.reset(),this.preset==="auto"&&this.strain>2&&this.resize();const{textures:n}=this.base;if(this.track!==t||this.climate!==o||this.textures!==n){this.textures=n,this.climate=o,this.world?.dispose?.(),this.city?.dispose(),this.city=null,this.sun?.shadow.dispose(),this.crash?.dispose(),this.spray?.dispose(),this.drizzle?.dispose(),this.halos?.dispose();const i=this.scene=new Qe,r=t.id==="santa";i.fog=new Tn(o.fog,o.density),i.background=i.fog.color;const[h,l,f,c,p,d,u]=await Promise.all([this.light?this.studio.environment:Ka(t.id),Y0(t),Ef(),r?mh():null,Si(),t.id==="apuseni"?Xf():null,t.layby?null:Gl()]);s("world"),ve&&await new Promise(g=>setTimeout(g)),i.environment=h,this.cam.far=l?4600:1500,this.mirrorFar=l?4600:380,i.environmentIntensity=o.environment,this.cockpit.scene.environment=i.environment,this.cockpit.scene.environmentIntensity=.24,this.sun=ar(i),this.fitShadow(),this.sun.intensity=o.sun,this.sun.color.set(o.sunColor),this.sunVector=new ce(...Je(t));const m=i.children.find(g=>g.isHemisphereLight);m.layers.enable(pt),this.sun.layers.enable(pt),m.color.set(o.sky),m.groundColor.set(o.ground),m.intensity=o.bounce,this.r.extensions.has("EXT_color_buffer_float")&&(this.optics??=new qa(this.r)),this.illumination=new dd(t,o,i,this.sun,m),this.world=Zi(i,t,this.illumination.live,{survey:l,stones:f,wood:c,trees:p,yards:d,faces:u,textures:n}),this.track=t,this.aimSun=fd(this.sun,this.sunVector,this.world.shadowCentre),this.roadAhead=new ce,s("pictures"),await this.world.ready,this.world.prepare(this.r),this.spray=new mi(i,o,this.car.dynamics),this.crash=new wi(i,this.world),this.halos=null,this.drizzle=o.rain?new Qi(i,o,!1,t):null}(!this.halos||this.stageCar!==this.car)&&(this.halos?.dispose(),this.stageCar=this.car,this.world.fitLighting(this.car,this.ext.root),this.halos=new Ls(this.scene,this.car)),this.cockpit.scene.environment=this.scene.environment,this.cockpit.scene.environmentIntensity=.24,this.ext.prepareStage?.(),this.spray.clear(),this.scene.add(this.ext.root),this.ghost&&(this.ghost.root.visible=!1,this.scene.add(this.ghost.root)),this.rival?.addTo(this.scene),this.cityLibrary&&(this.city??=new Xd(this.cityLibrary,this.world,o,64,!ve),this.scene.add(this.city.root)),this.split?.prepare();const a=[this.scene.uuid,this.ext.root.uuid,this.quality,this.rival?.ghost.root.uuid,this.city?.root.uuid,this.split?.second.ext.root.uuid].join();this.warmed!==a&&(this.warmed=a,s("shaders"),await this.warm())}async warm(){const{r:t,scene:o,cam:s}=this,n=this.cockpit.scene,i=!!this.optics&&this.quality==="high"?this.optics.sceneBuffer:null,r=t.getRenderTarget();t.setRenderTarget(i);const h=[t.compileAsync(o,s),t.compileAsync(n,this.cockpit.camera)];if(t.setRenderTarget(r),await Promise.all(h),ve||o!==this.scene)return;const l=[],f=[];for(const d of[o,n])d.traverse(u=>{u.visible||(l.push(u),u.visible=!0),u.frustumCulled&&(u.isMesh||u.isPoints||u.isLine)&&(f.push(u),u.frustumCulled=!1)});const c=new _t;t.getScissor(c);const p=t.getScissorTest();try{i||(t.setScissor(0,0,1,1),t.setScissorTest(!0)),t.setRenderTarget(i),t.render(o,s),t.render(n,this.cockpit.camera)}finally{t.setRenderTarget(r),t.setScissor(c),t.setScissorTest(p);for(const d of l)d.visible=!1;for(const d of f)d.frustumCulled=!0}}draw(t,o,s,n=1,a=null,i=s,r=null,{duel:h=!1,rival:l=null}={}){const{vr:f}=this;if(f&&!f.live)return;this.fitPixels(i,a);const c=!!t.excursion;c&&(a?a.broadcast:!Kn)&&(o=2,a=null);const p=o===Rc,d=Bc(o),u=p!==this.lastShoulder||!Kn;this.wasFalling=c;const{track:m,s:g,yaw:v}=t,{cam:x,r:w,split:y}=this,b=f?.pane??y?.pane??w.domElement,k=this.ext.root,M=k.position;let z=Se(k,t),C=0;if(f){const{x:E,y:$,z:J}=M;C=Ac(k,t,f.ahead),z={...z,x:z.x+M.x-E,y:z.y+M.y-$,z:z.z+M.z-J}}r&&!this.ghost&&this.ext.silhouette&&(this.ghost=new Ds(this.ext,this.car.dynamics),this.scene.add(this.ghost.root)),this.ghost?.update(t,!h&&(c||t.field)?null:r,h,d!==2),this.rival?.update(t,l,s,this.climate.wetness,d!==2);const S=z.heading+v+C,_=k.rotation.x,P=k.rotation.z,A=t.view,D=t.lights??!0,L=lt(t.speed/130,0,1),T=lt(t.rate*.063+.108*Math.atan2(t.v,Math.max(3,Math.abs(t.u))),-.106,.106)*n,R=t.impact*Math.sin(t.elapsed*76)*.067+(t.scrape||0)*Math.sin(t.elapsed*123)*.006,j=t.shake*.061+t.bump*Math.sin(t.elapsed*78)*.012,F=(R+t.heave*1.16+j)*n;k.visible=d!==0,this.roadAhead.set(M.x+Math.sin(S)*13,M.y,M.z-Math.cos(S)*13);const U=this.aimSun(this.roadAhead,!this.frame);if((this.chaseHeading==null||this.lastMode!==2||this.lastShot)&&(this.chaseHeading=S),d===2&&a)a.place(x,k,t,this.world,n);else if(c)Tc(x,t,this.world);else if(d===2){const E=Math.atan2(t.v,Math.max(3,Math.abs(t.u))),$=Math.min(1,Math.hypot(t.u,t.v)/6),J=S+.59*E*$;this.chaseHeading+=Math.atan2(Math.sin(J-this.chaseHeading),Math.cos(J-this.chaseHeading))*(1-Math.exp(-4.86*s));const tt=this.chaseHeading,K=this.car.chase.distance+L*.3,rt=m.sample(g-K),it=z.x-Math.sin(tt)*K,wt=z.z+Math.cos(tt)*K,ht=Math.cos(rt.heading),jt=Math.sin(rt.heading),kt=(it-rt.x)*ht+(wt-rt.z)*jt,Vt=m.width*.5+.26,xt=t.field?0:lt(kt,-Vt,Vt)-kt,ee=(kt+xt)*rt.bank,Ut=jc(it,rt.y,wt,this.car.chase.height+L*.18);if(x.position.set(it+ht*xt,rt.y+ee+Ut+F*.58,wt+jt*xt),t.field){x.position.y=z.y+Ut+F*.58;const Rt=x.position.y;Lc(x.position,new ce(z.x,z.y+.83,z.z),this.world,.65),x.position.y=Rt+this.steady.raise(x.position.y-Rt,s)}const ge=lt(S-tt,-.42,.42)*.54,bt=tt+ge,qt=t.field?lt(t.field.grade*2.35,-.73,.45):z.slope*3.4;x.lookAt(z.x+Math.sin(bt)*3.4,z.y+(this.car.chase.aim??1.13)+qt+L*.11,z.z-Math.cos(bt)*3.4),x.rotateZ((P*.23-A.roll*.24+R*.074)*n),x.fov=45+L*6}else{const E=d===1,{origin:$,rail:J}=Fc(t.spec.loads?.key),tt=E?new ce(...this.car.hood.eye):new ce(...$);E||(p?tt.set(tt.x+J.x,tt.y+J.y,tt.z+J.z):tt.x+=.02),x.position.copy(tt.applyQuaternion(k.quaternion).add(M)),x.position.y+=F;const K=E?this.car.hood.tilt:p?J.pitch:.048;x.rotation.set(_-K+A.pitch*(E||p?.88:.51)*n+F*.28,-S-(E?0:p?J.yaw:T)+j*.087*t.bumpSide*n,P-A.roll*(E||p?.91:.64)*n,"YXZ"),c&&x.quaternion.copy(k.quaternion).multiply(su.setFromEuler(nu.set(-K,E||!p?0:-J.yaw,0))),x.fov=p?J.fov:(E?62:58)+L*3}!a&&x.aspect<1.05&&(x.fov+=Math.min(26,38*(1.05-x.aspect))),this.city?.update(t.traffic,x,A.rainClock),a?this.steady.forget():this.steady.follow(x,M,c?"falling":t.field?"verge":"road",o,s),x.updateProjectionMatrix();const B=a?.film;B?a.expose(x,k,t,A,w.domElement):a&&di(x,a);const q=this.illumination.sample(g,A.rainClock);A.rearCabin=!!a?.rearCabin;const{reflections:N}=this.detail??={reflections:this.quality},G=D&&hn(this.ext);this.world.update(g,y?.follower?0:s,x,this.detail,k,A,d,G);let V=null;(k.visible||p&&this.quality!=="low")&&this.probe&&(V=this.probe.capture(w,this.scene,this.world,M,N,!this.frame||u||d!==this.lastMode));const I=d?0:this.mirrors.pass(this.frame,N,u||this.lastMode!==d);if((k.visible||I)&&this.probe){const E=.21+.86*A.film.rear;this.ext.setFinish?.(V,this.climate.wetness,E,D,A.cover)}this.ext.update(A,!!I),this.crash?.update(t,k,B?a.ray.time:0),this.drizzle?.update(x,s,this.quality,w,k,t,G,B?a.ray:null,a?.broadcast,this.world.lamps),(y||f)&&this.drizzle?.uniforms.screen.value.set(b.width,b.height),this.halos?.update(k,x,this.climate.wetness,A,d,D&&hn(this.ext)),y?.aside(x);const O=!!this.optics&&this.quality==="high";if(this.spray?.update(k,t,d,s,b,x,this.sunVector,O,this.quality),this.spray){const E=this.spray.flecks;E.uniforms.shutter.value=B?.0025:.0128,B&&(E.uniforms.seconds.value+=a.ray.time)}const Y=this.adapts&&!B?this.budget.step:0;if(!c&&Math.abs(t.offset)<m.width*.5+4&&this.world.reflect(w,x,g,N,k,Y,d===2),w.shadowMap.autoUpdate=U||d!==0||this.lastMode!==d,O){(u||d!==this.lastMode)&&this.budget.restart();const E=this.adapts&&(!a||a.broadcast)?this.budget.observe(i,this.frameLimit):0;this.preset==="auto"&&this.budget.short>2&&this.strain<3&&(this.budget.short=0,this.strain++,this.easeScenery(),this.onStrain?.(this.strain));const $=!d&&this.cropCabin!==!1&&!t.spec.fullScreen&&t.spec.loads?.key!=="renault4"?yl(p,this.aspect,T):null;this.optics.draw(w,this.scene,x,this.sun,q,{vehicle:t,mode:d,focus:a?.focus||0,aperture:a?.aperture,car:d?k:null,dt:s,blur:this.blur,band:$,level:E,reset:!!B||!this.frame||u||a!==this.lastShot,film:B}),this.spray.draw(w,x,this.optics.frames.before.texture),B&&B.add(w,x)}else f?f.road(d,p,x.layers.mask):(w.clear(),w.render(this.scene,x));if(w.shadowMap.autoUpdate=!0,!d){if(I&&this.mirrors.capture(w,this.scene,this.world,this.ext,I,this.mirrorFar),this.cockpit.lightCabin){const E=m.id==="santa",$=q,J=this.sunVector.clone().applyQuaternion(k.quaternion.clone().invert()),tt=A.cover||0;this.cockpit.lightCabin(J,$.sun*.89*(1-.88*tt),this.sun.color,$.bounce*(E?.87:1.04)*(1-.69*tt),{car:k,climate:$,reflection:V,shadow:w.shadowMap.enabled?this.sun.shadow:null}),this.cockpit.scene.environmentRotation.y=S}this.cockpit.update({...A,track:m,s:g,shoulder:p,occupied:p||this.hands!==!1,aspect:f?16/9:this.aspect,shake:n,lateral:t.ay,forward:t.ax,shakeSpeed:t.shake,look:T,background:this.quality==="high"?this.optics?.frames.before:null}),f?f.cabin():this.optics&&this.quality==="high"?this.optics.drawInterior(w,this.cockpit.scene,this.cockpit.camera):(w.clearDepth(),w.render(this.cockpit.scene,this.cockpit.camera))}this.lastShoulder=p,this.lastMode=d,this.lastShot=a,this.frame++}}export{fu as RallyRenderer};
