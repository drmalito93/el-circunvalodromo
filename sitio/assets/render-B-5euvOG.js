import{p as $o,s as Ut,w as to,l as vo,k as Uo,n as ks,a as Gs,b as ra,c as Er,d as Nr,e as Wr,f as zs,u as Or,g as Gr,h as $r,i as Yr,t as Xr,j as Mi,m as Hr,o as Kr,q as Zr,r as ki,v as zi,x as Qr,y as Jr,z as t1,A as Si,B as e1,C as o1,D as ca,E as s1,F as Po,G as n1,H as a1,I as i1,J as r1,K as c1,L as l1,M as f1,N as h1,O as la}from"./survey-_UqDFqeV.js";import{P as Re,W as Se,H as te,S as Kt,Q as me,E as qs,c as Ae,G as Xt,a as _n,V as K,b as _i,A as De,d as At,e as gt,B as Me,M as et,f as oe,g as Lt,D as d1,F as vs,h as ke,L as Ci,i as Ot,j as We,k as xe,R as Pi,T as Qe,l as Ai,m as En,n as ne,o as Nn,p as ve,q as Di,r as Wn,s as Mt,I as Ht,C as ht,t as se,O as u1,u as wt,v as Gt,w as Wt,x as Ti,y as it,z as ot,J as Te,K as ct,N as p1,U as m1,X as ge,Y as eo,Z as g1,_ as xt,$ as x1,a0 as at,a1 as v1,a2 as b1,a3 as rt,a4 as X,a5 as zt,a6 as J,a7 as ft,a8 as y1,a9 as w1,aa as M1,ab as On,ac as Zo,ad as Gn,ae as k1,af as H,ag as W,ah as Z,ai as dt,aj as mt,ak as Ee,al as Ne,am as Es,an as z1,ao as S1,ap as ji,aq as _1,ar as C1,as as P1,at as A1,au as Fi,av as Yo,aw as D1,ax as T1,ay as j1,az as Ns,aA as F1,aB as Xo,aC as L1,aD as jt,aE as Li,aF as Ri,aG as Bi,aH as Cn,aI as R1,aJ as B1,aK as U1,aL as I1,aM as V1,aN as q1,aO as E1,aP as N1,aQ as $n,aR as Ui,aS as Pt,aT as ce,aU as Yn,aV as Eo,aW as W1,aX as O1,aY as G1,aZ as $1,a_ as Ss,a$ as Y1,b0 as X1,b1 as H1,b2 as K1,b3 as Pn,b4 as _e,b5 as de,b6 as Z1,b7 as Q1,b8 as J1,b9 as t2,ba as e2,bb as o2,bc as s2,bd as n2,be as Xn,bf as Je,bg as fa,bh as a2,bi as Ii,bj as Mo,bk as Vi,bl as i2,bm as r2,bn as c2,bo as l2,bp as qi,bq as f2,br as Ei,bs as Hn,bt as Ho,bu as Ni,bv as h2,bw as d2,bx as u2,by as p2,bz as ha,bA as da,bB as m2,bC as Wi,bD as Bt,bE as g2,bF as x2,bG as v2,bH as Oi,bI as b2,bJ as y2,bK as w2,bL as _s,bM as M2,bN as k2,bO as z2,bP as S2,bQ as Gi,bR as $i,bS as Yi,bT as _2,bU as C2,bV as P2,bW as A2,bX as D2,bY as T2,bZ as j2,b_ as F2,b$ as L2,c0 as ua,c1 as R2,c2 as B2,c3 as U2,c4 as I2,c5 as pa,c6 as ma,c7 as V2,c8 as q2,c9 as E2,ca as N2,cb as W2,cc as O2,cd as G2,ce as $2}from"./index-DL9ow2la.js";import{m as Y2,S as Xi}from"./weather-BOi6W9MR.js";function ga([e,t],o){function s(n){if(n.geometry&&o(n.geometry),!!n.material)for(const a of Array.isArray(n.material)?n.material:[n.material]){o(a);for(const[i,r]of Object.entries(a))r?.isTexture&&!r.isRenderTargetTexture&&i!=="envMap"&&o(r)}}e.root.traverse(s),t.scene.traverse(s)}class X2{constructor(t=3){this.limit=Math.max(1,t),this.models=new Map}async load(t){return this.models.get(t)??Promise.all([t.exterior(),t.cockpit()])}select(t,o){const s=this.models;if(s.delete(t),s.set(t,o),s.size<=this.limit)return;const n=s.keys().next().value,a=new Set;ga(s.get(n),i=>a.add(i)),s.delete(n);for(const i of s.values())ga(i,r=>a.delete(r));for(const i of a)i.dispose()}}class xa{constructor(t,o,s){this.defaultSize=[t,o],this.eye=new Re(12,t/o,.055,380),this.target=new Se(t,o,s?{type:te}:{colorSpace:Kt}),this.target.texture.name="Driving mirror",this.ray=new me,this.angles=new qs(0,0,0,"YXZ")}aim(t,{point:o,down:s,out:n=0,fov:a,aspect:i,pixels:r=this.defaultSize},h){const c=this.eye,[l,f]=r,d=i??l/f;(this.target.width!==l||this.target.height!==f)&&this.target.setSize(l,f),(c.fov!==a||c.far!==h||c.aspect!==d)&&(c.aspect=d,c.far=h,c.fov=a,c.updateProjectionMatrix()),c.position.fromArray(o).applyMatrix4(t.matrixWorld),t.getWorldQuaternion(c.quaternion),this.ray.setFromEuler(this.angles.set(-s,Math.PI-n,0)),c.quaternion.multiply(this.ray)}render(t,o){t.setRenderTarget(this.target),t.clear(),t.render(o,this.eye)}}class H2{constructor(t){this.centre=new xa(456,120,t),this.door=new xa(224,128,t)}pass(t,o,s){if(s||t===0)return 3;const n=o==="high"?3:o==="medium"?5:o==="minimum"?12:8,a=t%n;return a===0?1:a===Math.floor(n/2)?2:0}capture(t,o,s,n,a,i){const{root:r,mirrors:h}=n;if(!a||!h)return;const{frame:c,centre:l,door:f}=h,d=r.visible,u=t.shadowMap.autoUpdate,p=t.getRenderTarget();try{t.shadowMap.autoUpdate=!1,s.rearView(!0),r.visible=!0,h.seeThrough?.(!0),c.updateWorldMatrix(!0,!1),a&1&&(this.centre.aim(c,l,i),this.centre.render(t,o)),a&2&&(this.door.aim(c,f,i),this.door.render(t,o))}finally{s.rearView(!1),r.visible=d,h.seeThrough?.(!1),t.shadowMap.autoUpdate=u,t.setRenderTarget(p)}}dispose(){this.centre.target.dispose(),this.door.target.dispose()}}class va{constructor(t,o,s){this.name=t,this.rise=o,this.fall=s,this.up=!1,this.phase=0,this.delay=null}advance(t,o){if(this.up){if(this.phase===1)return!1;this.delay===null&&(o?.("lift"+this.name),this.delay=.075);const s=Math.min(this.delay,t);this.delay-=s,this.phase=Math.min(1,this.phase+(t-s)/this.rise)}else{if(!this.phase)return this.delay=null,!1;this.phase=Math.max(0,this.phase-t/this.fall),this.phase||(this.delay=null,o?.("shut"+this.name))}return!0}get opening(){return this.phase*(2-this.phase)}}class K2{constructor(){this.hatch=new va("Hatch",1.02,.58),this.bonnet=new va("Bonnet",.83,.47),this.active=null}select(t){const o=t===8?this.hatch:t===6?this.bonnet:null;this.active!==o&&(this.active&&(this.active.up=!1),this.active=o,o&&(o.up=!0))}toggle(){this.active&&(this.active.up=!this.active.up)}advance(t,o){if(!(t>0))return!1;const s=this.bonnet.advance(t,o),n=this.hatch.advance(t,o);return s||n}get pose(){return{gate:this.hatch.opening,open:this.bonnet.opening,inspection:this.hatch.up||this.hatch.phase>0}}}function Z2([e,t,o]){const s=new At({transparent:!0,depthWrite:!1,blending:De,uniforms:{head:{value:new K(Math.abs(e),t,o)},bulbs:{value:new gt(1,1)},illumination:{value:0},driver:{value:new K}},vertexShader:`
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
    `}),n=new Me(3.58,1.61,4.15).translate(0,t-.108,o-1.947);return new et(n,s)}class Ws{constructor(t,o){this.flares=[];const s=this.map=Ae(128,128,a=>{const i=a.createRadialGradient(64,64,0,64,64,64);for(const[r,h]of[[0,1],[.061,.86],[.14,.54],[.25,.24],[.53,.054],[1,0]])i.addColorStop(r,"rgba(255,255,255,"+h+")");a.fillStyle=i,a.fillRect(0,0,128,128)},!1),n=a=>new _i({map:s,color:a,opacity:.38,depthWrite:!1,transparent:!0,blending:De});this.front=n(o.lampGlow?.colour??16770734),this.strength=o.lampGlow?.strength??1,this.stop=n(16717834),this.rear=n(16720401),this.group=new Xt,this.shaft=Z2(o.headlights?.[0]||[.53,.61,-2.012]),this.shaft.layers.set(3),this.group.add(this.shaft);for(const[a,i,r]of o.headlights||[]){const h=new _n(this.front);h.scale.set(1.08,.75,1),this.flares.push({glow:h,source:new K(a,i,r)}),this.group.add(h)}for(const a of[-1,1])for(const i of[!1,!0]){const r=new _n(i?this.stop:this.rear);r.scale.set(i?.52:.41,i?.397:.32,1);const[h,c,l]=o.rearLights?.[i?"stop":"tail"]||[.589,.599,2.178];this.flares.push({glow:r,source:new K(a*h,c,l)}),this.group.add(r)}t.add(this.group)}update(t,o,s,n,a,i=!0){const r=this.group;if(r.visible=a===2||a===3,!r.visible)return;o.layers.enable(3),r.position.copy(t.position),r.quaternion.copy(t.quaternion),r.translateY(.442+(n.heave||0)),r.rotateX(n.pitch||0),r.rotateZ(-(n.roll||0)),r.translateY(-.442),r.updateMatrixWorld(!0);const h=this.shaft.material.uniforms,c=r.worldToLocal(h.driver.value.copy(o.position)),l=n.condition?.lamps||0;h.bulbs.value.set(l&1?0:1,l&2?0:1);for(const{glow:d,source:u}of this.flares)d.visible=!(l&(u.x<0?1:2)*(u.z<0?1:4)),d.position.copy(c).sub(u).setLength(.087).add(u);const f=-c.z/Math.max(.05,c.length());this.shaft.visible=i&&(l&3)!==3&&f>.04&&s>.02,h.illumination.value=.32*s*Math.min(1,f*1.4),this.front.opacity=i?Math.max(0,f)*(.22+.28*s)*this.strength:0,this.rear.opacity=i?.265*Math.max(0,-f):0,this.stop.opacity=Math.min(1,(n.brake||0)*2.7)*.81*Math.max(0,-f)}dispose(){this.map.dispose(),this.rear.dispose(),this.front.dispose(),this.stop.dispose(),this.shaft.geometry.dispose(),this.shaft.material.dispose(),this.group.removeFromParent()}}const Q2={};class J2{constructor(t,o){this.car=o.livery,this.halos=new Ws(t,o),this.halos.strength*=2.2;const s=this.map=Ae(128,256,(a,i,r)=>{for(let h=0;h<r;h++){const c=h/(r-1),l=i*(.16+.32*c),f=Math.min(1,c/.13),d=(1-c)**1.7,u=a.createLinearGradient(i/2-l,0,i/2+l,0);for(let p=0;p<=8;p++){const m=p/4-1,g=f*d*Math.exp(-3.2*m*m)*(1-m**8);u.addColorStop(p/8,`rgba(255,255,255,${g.toFixed(3)})`)}a.fillStyle=u,a.fillRect(0,h,i,1)}},!1);this.material=new oe({map:s,color:o.lampGlow?.colour??16770734,opacity:.75,transparent:!0,depthWrite:!1,blending:De,fog:!1}),this.shape=new Lt(1,1).rotateX(-Math.PI/2),this.pools=new Xt,this.pools.name="Light on the floor";const n=(o.headlights||[]).reduce((a,i)=>Math.abs(i[0])>Math.abs(a?.[0]||0)?i:a,null);if(n)for(const a of[-1,1]){const i=new et(this.shape,this.material);i.scale.set(2.3,1,3.1),i.rotation.y=Math.PI,i.position.set(a*Math.abs(n[0]),.006,n[2]-1.62),this.pools.add(i)}t.add(this.pools)}update(t,o,s,n=!0){this.pools.visible=s&&n,s?this.halos.update(t,o,0,Q2,2,!0):this.halos.group.visible=!1}dispose(){this.halos.dispose(),this.map.dispose(),this.material.dispose(),this.shape.dispose(),this.pools.removeFromParent()}}class tc extends d1{constructor(t){super(t),this.type=te}parse(t){const i=function(k,C){switch(k){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(C||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(C||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(C||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(C||""))}},f=function(k,C,_){C=C||1024;let A=k.pos,D=-1,P=0,F="",T=String.fromCharCode.apply(null,new Uint16Array(k.subarray(A,A+128)));for(;0>(D=T.indexOf(`
`))&&P<C&&A<k.byteLength;)F+=T,P+=T.length,A+=128,T+=String.fromCharCode.apply(null,new Uint16Array(k.subarray(A,A+128)));return-1<D?(k.pos+=P+D+1,F+T.slice(0,D)):!1},d=function(k){const C=/^#\?(\S+)/,_=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,S=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,A=/^\s*FORMAT=(\S+)\s*$/,D=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,P={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let F,T;for((k.pos>=k.byteLength||!(F=f(k)))&&i(1,"no header found"),(T=F.match(C))||i(3,"bad initial token"),P.valid|=1,P.programtype=T[1],P.string+=F+`
`;F=f(k),F!==!1;){if(P.string+=F+`
`,F.charAt(0)==="#"){P.comments+=F+`
`;continue}if((T=F.match(_))&&(P.gamma=parseFloat(T[1])),(T=F.match(S))&&(P.exposure=parseFloat(T[1])),(T=F.match(A))&&(P.valid|=2,P.format=T[1]),(T=F.match(D))&&(P.valid|=4,P.height=parseInt(T[1],10),P.width=parseInt(T[2],10)),P.valid&2&&P.valid&4)break}return P.valid&2||i(3,"missing format specifier"),P.valid&4||i(3,"missing image size specifier"),P},u=function(k,C,_){const S=C;if(S<8||S>32767||k[0]!==2||k[1]!==2||k[2]&128)return new Uint8Array(k);S!==(k[2]<<8|k[3])&&i(3,"wrong scanline width");const A=new Uint8Array(4*C*_);A.length||i(4,"unable to allocate buffer space");let D=0,P=0;const F=4*S,T=new Uint8Array(4),L=new Uint8Array(F);let j=_;for(;j>0&&P<k.byteLength;){P+4>k.byteLength&&i(1),T[0]=k[P++],T[1]=k[P++],T[2]=k[P++],T[3]=k[P++],(T[0]!=2||T[1]!=2||(T[2]<<8|T[3])!=S)&&i(3,"bad rgbe scanline format");let R=0,I;for(;R<F&&P<k.byteLength;){I=k[P++];const V=I>128;if(V&&(I-=128),(I===0||R+I>F)&&i(3,"bad scanline data"),V){const B=k[P++];for(let N=0;N<I;N++)L[R++]=B}else L.set(k.subarray(P,P+I),R),R+=I,P+=I}const U=S;for(let V=0;V<U;V++){let B=0;A[D]=L[V+B],B+=S,A[D+1]=L[V+B],B+=S,A[D+2]=L[V+B],B+=S,A[D+3]=L[V+B],D+=4}j--}return A},p=function(k,C,_,S){const A=k[C+3],D=Math.pow(2,A-128)/255;_[S+0]=k[C+0]*D,_[S+1]=k[C+1]*D,_[S+2]=k[C+2]*D,_[S+3]=1},m=function(k,C,_,S){const A=k[C+3],D=Math.pow(2,A-128)/255;_[S+0]=ke.toHalfFloat(Math.min(k[C+0]*D,65504)),_[S+1]=ke.toHalfFloat(Math.min(k[C+1]*D,65504)),_[S+2]=ke.toHalfFloat(Math.min(k[C+2]*D,65504)),_[S+3]=ke.toHalfFloat(1)},g=new Uint8Array(t);g.pos=0;const b=d(g),x=b.width,y=b.height,v=u(g.subarray(g.pos),x,y);let w,z,M;switch(this.type){case vs:M=v.length/4;const k=new Float32Array(M*4);for(let _=0;_<M;_++)p(v,_*4,k,_*4);w=k,z=vs;break;case te:M=v.length/4;const C=new Uint16Array(M*4);for(let _=0;_<M;_++)m(v,_*4,C,_*4);w=C,z=te;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:x,height:y,data:w,header:b.string,gamma:b.gamma,exposure:b.exposure,type:z}}setDataType(t){return this.type=t,this}load(t,o,s,n){function a(i,r){switch(i.type){case vs:case te:i.colorSpace=Ci,i.minFilter=Ot,i.magFilter=Ot,i.generateMipmaps=!1,i.flipY=!0;break}o&&o(i,r)}return super.load(t,a,s,n)}}async function Hi(e){const t=await We(e,"Lighting map could not be loaded"),{data:o,width:s,height:n,type:a}=new tc().parse(t),i=new xe(o,s,n,Pi,a);return i.colorSpace=Ci,i.minFilter=i.magFilter=Ot,i.flipY=!0,i.needsUpdate=!0,i}const Ki=`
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
`;function ec(e){const t=new et(new Di(5,32,20),new At({uniforms:{workshop:{value:e}},depthWrite:!1,side:Wn,vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w;
      }
    `,fragmentShader:Ki+`
      varying vec3 direction;
      void main(){
        gl_FragColor=vec4(room(normalize(direction)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}));return t.frustumCulled=!1,t.renderOrder=-10,t.name="Workshop walls",t}const oc=`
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
`;function sc(e,t,o,s){const n=new Mt({name:"Worn workshop floor",color:6711142,fog:!1,map:t,normalMap:o,normalScale:new gt(.29,.29),metalness:.09,roughness:.7});n.onBeforeCompile=i=>{i.uniforms.axles={value:s},i.uniforms.workshop={value:e},i.vertexShader=`varying vec3 here;
`+i.vertexShader.replace("#include <begin_vertex>",`
      here=(modelMatrix*vec4(position,1.)).xyz;
      #include <begin_vertex>
    `),i.fragmentShader=Ki+`varying vec3 here;uniform vec2 axles;
`+i.fragmentShader.replace("#include <shadowmap_pars_fragment>",oc).replace("#include <map_fragment>",`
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
      `)};const a=new et(new Lt(19,19),n);return a.rotation.x=-Math.PI*.5,a.receiveShadow=!0,a}function nc(e){const{width:t,data:o}=e.image,s=new Uint16Array(t*4),n=Math.round(t*.38)*4;for(let a=0;a<o.length;a+=s.length)s.set(o.subarray(a,a+s.length)),o.set(s.subarray(n),a),o.set(s.subarray(0,n),a+s.length-n);for(let a=0;a<o.length;a+=4){const i=ke.fromHalfFloat(o[a+1]),r=i>1.55?Math.pow(1.55/i,.825):1;for(let h=0;h<3;h++){const c=ke.fromHalfFloat(o[a+h]);o[a+h]=ke.toHalfFloat(Math.min(128,c*r*(h===0?.81:h===2?1.27:1.02)))}}e.mapping=Nn,e.wrapS=ne,e.generateMipmaps=!0,e.minFilter=ve,e.needsUpdate=!0}async function ac(e){const t=new Qe(new Ai().setURLModifier(En)),[o,s,n]=await Promise.all([Hi("/env/workshop.hdr"),t.loadAsync("/ground/concrete_layers_diff.webp"),t.loadAsync("/ground/concrete_layers_nor_gl.webp")]);nc(o),s.colorSpace=Kt;for(const h of[s,n])h.wrapS=h.wrapT=ne,h.repeat.setScalar(19/4.2),h.anisotropy=6;const{lift:a,footprint:i}=e.userData,r=new Xt;r.add(ec(o),sc(o,s,n,i)),e.add(r),e.userData.room=r,e.userData.photo=o,e.userData.neutral=e.environment,a.visible=!1}function ic(e){const t=e?[[-.93,.23],[-.75,-.72],[.29,-.86],[.97,-.15],[.77,.013],[.63,.69],[-.39,.94]]:[[-.92,.25],[-.64,-.67],[.13,-.94],[.78,-.57],[.99,.23],[.48,.78],[-.54,.67]],o=(c,l,f,d)=>t.map(([u,p],m)=>[u*c+f,l+.13*Math.sin(m*3.47)+u*.086+p*.072,p*c+d]),s=o(e?.91:.672,.83,.051,.035),n=o(1,.17,0,0),a=o(e?.923:.797,-.81,-.043,.014),i=[],r=(c,l,f)=>i.push(...c,...l,...f);for(let c=0;c<t.length;c++){const l=(c+1)%t.length;r([0,1.02,0],s[l],s[c]),r([0,-.94,0],a[c],a[l]);for(const[f,d]of[[s,n],[n,a]])r(f[c],f[l],d[c]),r(d[c],f[l],d[l])}const h=new Gt;return h.setAttribute("position",new wt(i,3)),h.computeVertexNormals(),h}function rc(){const e=new u1(1),t=e.attributes.position,o=[];for(let s=0;s<t.count;s++){const n=t.getX(s);t.setX(s,n>.9?.18:n<-.9?-1:0),o.push(...n>.9?[10,6.12,2.4]:n<-.9?[.38,.014,.002]:[5.46,1.48,.12])}return e.setAttribute("color",new wt(o,3)),e}function cc(e){e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec4 chipCentre=modelViewMatrix*instanceMatrix[3];
    float distanceToLens=-chipCentre.z;
    transformed*=smoothstep(.095,.92,distanceToLens);
  `)}function $s(e,t,o){const s=t==="spark",n=t==="glass",a=s?new oe({vertexColors:!0,transparent:!0,blending:De,depthWrite:!1,toneMapped:!1}):n?new Mt({roughness:.146,metalness:.39,envMapIntensity:1.75,transparent:!0,opacity:.718,depthWrite:!1,flatShading:!0}):new Mt({roughness:.72,metalness:.075,flatShading:!0});a.onBeforeCompile=cc,a.customProgramCacheKey=()=>"chip-focus-1";const i=new Ht(s?rc():ic(n),a,o);return i.name=s?"Hot metal flakes":n?"Lens splinters":"Road debris",i.frustumCulled=!1,i.visible=!1,i.receiveShadow=!s,s||(i.setColorAt(0,new ht),i.instanceColor.setUsage(se)),(n||s)&&(i.renderOrder=s?5:3),i.instanceMatrix.setUsage(se),e.add(i),i}const Cs=16,ba=()=>Array.from({length:Cs},()=>new Wt),Kn=`
  uniform vec4 contactPoint[${Cs}];
  uniform vec4 motion[${Cs}];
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
`,Zn=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
`;function Qn(e,t,o,s,n,a){const i=new Ti;i.setIndex(t.index);for(const[h,c]of Object.entries(t.attributes))i.setAttribute(h,c);i.instanceCount=0;const r=new et(i,new At({uniforms:o,transparent:!0,side:it,depthWrite:!1,forceSinglePass:!0,vertexShader:n,fragmentShader:`
      varying vec2 coord;
      varying float opacity;
      varying float light;
      uniform sampler2D turbulence;
      ${a}`}));return r.frustumCulled=!1,r.visible=!1,r.name=s,r.renderOrder=3,e.add(r),r}function lc(e,t){const o=new Lt(1,1,142,8);return Qn(e,o,t,"Water displaced by bodywork",Kn+`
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
    ${Zn}
  }`)}function Zi(e,t){const o=[],s=[],n=[],a=ot(t);for(let r=0;r<e;r++){const h=a(),c=a(),l=a(),f=a(),d=o.length/3;for(const[u,p]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.push(u,p,0),s.push(h,c,l,f);n.push(d,d+1,d+2,d,d+2,d+3)}const i=new Gt;return i.setAttribute("position",new wt(o,3)),i.setAttribute("launch",new wt(s,4)),i.setIndex(n),i}function fc(e,t){return Qn(e,Zi(288,801),t,"Aerated jets",`
    attribute vec4 launch;
    varying float seedOffset;`+Kn+`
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
      ${Zn}
    }`)}function hc(e,t){return Qn(e,Zi(1352,641),t,"River droplets","attribute vec4 launch;"+Kn+`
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
    ${Zn}
  }`)}class dc{constructor(t,o){this.points=ba(),this.motion=ba();const s={turbulence:{value:o},contactPoint:{value:this.points},motion:{value:this.motion}};this.layers=[lc(t,s),fc(t,s),hc(t,s)]}update(t,o){let s=0;if(t)for(let n=t.length-1;n>=0&&s<Cs;n--){const a=t[n],i=o-a.at;i<0||i>1.48||(this.points[s].set(a.x,a.y,a.z,i),this.motion[s].set(a.vx,a.vz,Math.max(0,-a.vy),a.strength),s++)}for(const n of this.layers)n.visible=s>0,n.geometry.instanceCount=s}dispose(){for(const t of this.layers)t.removeFromParent(),t.geometry.dispose(),t.material.dispose()}}const ue=K,xo=9.81,uc=[8484723,13748150,3485997,6118745],pc=[4995626,9598043,5523254,3288101],mc=[16766846,16771462,12355911,9789479],gc=[13945261,15328218,11736588,3684145],xc=[16766106,9728850,12095586,7951157],vc=[15859706,12180443,13816003,8429989],bc=[6358529,14100486,10424324,16746529],Ao=e=>e()*2-1;function yc(e,t,o,s,n){const a=[];let i=0,r=e.clone(),h=t.clone();for(let c=0;c<4;c++){const l={start:i,p:r.clone(),u:h.clone()};a.push(l);let f=.004;for(;i+f<o;){const d=r.x+h.x*f,u=r.z+h.z*f,p=s(d,u)+.01,m=r.y+(h.y-xo*.5*f)*f;if(m<=p&&h.y<xo*f){f=Math.max(.001,f-(m-p)/(h.y-xo*f)),r.addScaledVector(h,f),r.y=s(r.x,r.z)+.01,i+=f,h.y=(xo*f-h.y)*n,h.x*=.54,h.z*=.54;break}f+=ct((m-p)*.064,.023,.14)}if(i===l.start)break;if(c===3||h.y<.34){a.push({start:i,p:r.clone(),u:new ue,rest:!0});break}}return a}function wc(e,t){const o=new Te;ge(o,e,t);const s=new ue(e.x,e.y,e.z).applyQuaternion(o.quaternion).add(o.position),n=new ue(e.nx,e.ny,e.nz).applyQuaternion(o.quaternion),a=new ue(e.v||0,0,-e.u).applyQuaternion(o.quaternion);return e.point&&(s.copy(e.point),e.point.normal&&n.copy(e.point.normal),e.point.velocity&&a.copy(e.point.velocity)),{origin:s,change:n,v:a,frame:o}}function Mc(e,t,o){const{origin:s,change:n,v:a}=wc(e,t),i=t.sample(e.s),r=Math.sin(i.heading),h=-Math.cos(i.heading),c=(x,y)=>{const v=x-i.x,w=y-i.z,z=w*r-v*h;return o&&(e.point?.outside||Math.abs(z)>t.width*.5+.63)?o(x,y):i.y+i.slope*(v*r+w*h)+i.bank*z},l=ot(13141*e.id+Math.round(e.at*120)),f=e.material==="bale",d=e.material==="post",u=e.material==="wood"||e.material==="tree"||e.material==="timber"||f,p=e.material==="steel"||e.material==="sign",m=e.glass,g=[],b=Math.max(0,Math.floor(e.stress*30+(e.breakaway?d?6:f?52:34:0)+(m?25:0)+e.delta));for(let x=0;x<Math.min(b,95);x++){const y=m&&x<25,v=!y&&p&&l()<.52,w=y?e.z<0?vc:bc:p?uc:f?mc:d?gc:u?xc:pc,z=new ht(w[Math.floor(l()*w.length)]),M=.007+(v?.006:y?.027:u?.097:.043)*l()**2,k=new ue(M*(u?1.95:1),M*(.15+l()*.32),M*(.34+l()*.47));y?k.set(M,8e-4+M*.034,M*.64):f?k.set(M*1.52,.0016,.0023):u?k.set(M*1.61,M*.12,M*.225):p?k.y*=.41:k.multiplyScalar(.72);const C=s.clone().add(new ue(Ao(l)*.15,Ao(l)*.115,Ao(l)*.19)),_=a.clone().multiplyScalar(l()*.54),S=Math.min(9,1+.54*e.delta+(e.breakaway?.15*e.closing:0));_.addScaledVector(n,S*(l()-.49)),_.x+=Ao(l)*S*.93,_.z+=Ao(l)*S*.65,_.y+=.31+l()*(2.45+S*.43),v&&_.multiplyScalar(1.7);const A=v?.094+l()*.32:2.55+l()*2.46,D=yc(C,_,A,c,v?.57:y?.53:.29);g.push({radius:k,chip:z,spark:v,optic:y,life:A,flights:D,spin:31*l()+8})}return g}function kc(e,t){const o={cloud:{value:t},soot:{value:0}},s=new At({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:`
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
    `}),n=new Ht(new Lt,s,42);return n.frustumCulled=!1,n.visible=!1,n.name="Steam from radiator",n.renderOrder=2,e.add(n),n}class Qi{constructor(t,o){this.world=o,this.parts=$s(t,"chip",480),this.lenses=$s(t,"glass",128),this.sparks=$s(t,"spark",256),this.batches=[this.parts,this.lenses,this.sparks],this.map=Y2(),this.steam=kc(t,this.map),o.course?.stream&&(this.river=new dc(t,this.map)),this.cache=new WeakMap,this.axis=new ue(1,0,0),this.speed=new ue,this.emission=new ue,this.slipstream=new ue,this.pose=new Te}update(t,o,s=0){this.river?.update(t.excursion?.splashes,t.elapsed+s);const n=t.condition,a=this.parts,i=this.sparks,r=this.pose;this.steam.visible=!1;for(const v of this.batches)v.visible=!1,v.count=0;if(!n||!n.serial&&!n.radiator)return;const h=t.elapsed+s;for(const v of n.events){const w=h-v.at;if(w<0||w>5.02)continue;this.cache.has(v)||this.cache.set(v,Mc(v,t.track,this.world.ground));const z=this.cache.get(v);for(const M of z){if(w>=M.life)continue;const k=M.spark?i:M.optic?this.lenses:a;if(k.count===k.instanceMatrix.count)continue;const C=M.flights;let _=0;for(;_+1<C.length&&C[_+1].start<=w;)_++;const S=C[_],A=w-S.start;r.position.copy(S.p),S.rest||(r.position.addScaledVector(S.u,A),r.position.y-=xo*.5*A*A);const D=ct((M.life-w)*(M.spark?9:2),0,1);if(M.spark){this.speed.copy(S.u),this.speed.y-=xo*A;const P=(.0015+M.radius.x*.185)*D;r.scale.set(ct(this.speed.length()*.007,.013,.21)*D,P,P),r.quaternion.setFromUnitVectors(this.axis,this.speed.normalize())}else{const P=S.rest?0:w*M.spin;r.rotation.set(P*.712,M.spin+P,P*.428),r.scale.copy(M.radius).multiplyScalar(D),S.rest&&(r.position.y+=M.radius.y*.9-.0092),k.setColorAt(k.count,M.chip)}r.updateMatrix(),k.setMatrixAt(k.count++,r.matrix)}}for(const v of this.batches)v.count&&(v.visible=!0,v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0));const c=ct((n.temperature-114)/25,0,1)*ct(n.motor*1.7,0,1),l=p1(t,s)+c;if(l<.03)return;const f=this.steam;f.visible=!0,f.material.uniforms.soot.value=c;const d=m1(t.spec),u=n.rupture,p=u?ct(u.x,d.x-.28,d.x+.28):d.cap,m=Math.max(0,h-(u?.at??0)),g=Math.hypot(t.u,t.v),b=this.emission.set(p,d.vent,d.z);b.applyQuaternion(o.quaternion).add(o.position);const x=this.slipstream.set(-t.v,0,t.u).applyQuaternion(o.quaternion),y=r.matrix;for(let v=0;v<f.count;v++){const w=(v/f.count+m*.862)%1,z=.039+w*.264,M=w*w/(w+.088)*.76;r.position.copy(b).addScaledVector(x,M),r.position.x+=z*Math.sin(v*12.764+w*1.94),r.position.y+=w*(1.68+Math.sin(v)*.408)+w*w*.58,r.position.z+=z*Math.cos(v*10.4-1.42*w),y.identity().setPosition(r.position),y.elements[0]=.103+1.246*w+g*M*.13,y.elements[1]=.055*h+v*.048;const k=Math.max(0,1-w*(1+.075*g));y.elements[2]=w>m*.862?0:Math.min(.29,.384*l)*k*Math.min(1,11*w),f.setMatrixAt(v,y)}f.instanceMatrix.needsUpdate=!0}dispose(){for(const t of[...this.batches,this.steam])t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),t.dispose();this.river?.dispose(),this.map.dispose()}}function zc(e,t,o=0){if(!Number.isFinite(t)||t>2.12||t<.65)return null;if(e){const n=Math.min(.325,.6-.153*t),a=t<=1.84?.887:Math.min(1,.887+.52*(t-1.84));return[n,a]}const s=Math.max(0,Math.min(.24,.493-.186*t+o*.33));return s>.03?[s,1]:null}function Io(e,t,o=0){if(e.scissorTest=!!t,!t)return;const s=Math.max(0,Math.floor(e.height*(t[0]-o))),n=Math.min(e.height,Math.ceil(e.height*(t[1]+o)));e.scissor.set(0,s,e.width,n-s)}function Sc(e,t,o,s){if(!s)return e.render(t,o);const{width:n,height:a}=e.domElement,i=e.getPixelRatio(),r=Math.floor(s[0]*a);e.setScissor(0,r/i,n/i,(Math.ceil(s[1]*a)-r)/i),e.setScissorTest(!0);try{e.render(t,o)}finally{e.setScissorTest(!1),e.setScissor(0,0,n/i,a/i)}}class _c extends eo{constructor(){super();const t=new Me;t.deleteAttribute("uv");const o=new Mt({side:Wn}),s=new Mt,n=new g1(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);const a=new et(t,o);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const i=new Ht(t,s,6),r=new Te;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),i.setMatrixAt(0,r.matrix),r.position.set(-5.607,-.754,-.758),r.rotation.set(0,.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),i.setMatrixAt(1,r.matrix),r.position.set(6.167,.857,7.803),r.rotation.set(0,.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),i.setMatrixAt(2,r.matrix),r.position.set(-2.017,.018,6.124),r.rotation.set(0,.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),i.setMatrixAt(3,r.matrix),r.position.set(2.291,-.756,-2.621),r.rotation.set(0,-.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),i.setMatrixAt(4,r.matrix),r.position.set(-2.193,-.369,-5.547),r.rotation.set(0,.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),i.setMatrixAt(5,r.matrix),this.add(i);const h=new et(t,so(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const c=new et(t,so(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const l=new et(t,so(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);const f=new et(t,so(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const d=new et(t,so(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const u=new et(t,so(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){const t=new Set;this.traverse(o=>{o.isMesh&&(t.add(o.geometry),t.add(o.material))});for(const o of t)o.dispose()}}function so(e){return new xt({color:0,emissive:16777215,emissiveIntensity:e})}const{sin:ze,cos:Be,PI:Jn}=Math,Ps=2*Jn,Ze=2694680,Qo=15984592,Jt=2236192,Cc=1977408,Pc=[11809569,9982499,12160323,3370360,6432807,2506341,5005117,12627342,3691602,8209968,6058627,3422274,6635858];function Ac(e,t,o){const s=ot(e),n=f=>f[Math.floor(s()*f.length)],a=s()<.42,i=t==="start"||t==="finish",r=i?13067545:n(Pc),h=n([4872818,3424600,3353644,5849390,5922138,2763052,2834514]),c=!o&&!i&&s()<.61,l=i?"peak":n(o?["wool","peak","wool","hood","peak","none"]:["peak","none","none","wool","none"]);return{lady:a,jacket:r,trousers:h,knit:c,role:t,marshal:i,headgear:l,length:n(a?[.94,.97,.925,.91]:[.964,.994,1.04,1.025,1.067]),size:a?.856+s()*.133:.955+s()*.223,hat:i?Qo:n([Cc,4929322,10629408,3620675,10054692,2564127]),accent:n([15062966,11808278,2309480,4794658,13732903]),face:n([16509400,15518633,16776440,14927797,16113612]),skin:n([11828569,14328956,14593164,14064500]),boots:n([Ze,4468768,1907481]),shade:.92+.11*s(),scarf:o&&s()<.6,belt:s()<.33,glasses:!o&&s()<.39,stache:!a&&s()<.53,hair:n([2627856,3351322,4796965,2104346]),pattern:c?n([1,1,1,3]):0,stripe:s()<.45||i,faceWide:.91+s()*.168,nose:.92+.15*s(),stance:s()}}const So=[[0,0,0],[0,286,0],[0,557,23]];for(const e of[-1,1])So.push([e*192,514,0],[e*192,212,0],[e*192,-52,0],[e*95,0,0],[e*95,-439,0],[e*95,-868,0]);So.push([0,0,0]);class Dc{constructor(t){this.level=t,this.pos=[],this.index=[],this.col=[],this.uv=[],this.j=[],this.w=[],this.color=new ht}grid(t,o,s,n){const a=this.pos.length/3,i=So[s];for(let r=0;r<=o;r++)for(let h=0;h<=t;h++){const[c,l,f,d,u=1,p=.982,m=.971,g=s,b=0]=n(h/t,r/o,h,r);this.pos.push((c+i[0])*.001,(l+i[1])*.001,(f+i[2])*.001);const x=this.color.setHex(d);if(this.col.push(x.r*u,x.g*u,x.b*u),this.uv.push(p,1-m),this.j.push(s,g,0,0),this.w.push(1-b,b,0,0),r<o&&h<t){const y=a+(t+1)*r+h,v=y+t+1;this.index.push(y,y+1,v,v,y+1,v+1)}}}loft(t,o,s,n=12,a=-1,i=0){const r=Math.max(5,Math.round(n*[.385,.64,1][this.level]));this.grid(r,s.length-1,t,(h,c,l,f)=>{const[d,u,p,m=0,g=0,b=1,x=o,y=t,v=0]=s[f],w=(h-.5)*Ps,z=i*(.46*Be(4*w+f*.85)+.32*ze(w*7-f*.23)+.22*Be(3*w-f*.98)),M=z*Math.min(u,p,16)/16,k=b*(1+z*.025);return[g+ze(w)*(u+M),d+M*.69,m+Be(w)*(p+M),x,k,a<0?.982:a*.25+.008+.223*h,a<0?.971:.755+.183*(1-c),y,v]})}oval(t,o,s,n,a,i,r,h,c=10){const l=[],f=this.level===2?7:4;for(let d=0;d<=f;d++){const u=Jn*(d/f-.5);l.push([n+r*ze(u),i*Be(u),h*Be(u),a,s,.79+.21*ze(u)])}this.loft(t,o,l,c)}panel(t,o,s,n,a,i,r=1){this.grid(1,1,t,(h,c)=>[...c?h?i:a:h?n:s,o,r])}finish(){const t=new Gt,o=(s,n,a)=>t.setAttribute(s,new wt(n,a));return o("position",this.pos,3),o("color",this.col,3),o("uv",this.uv,2),t.setAttribute("skinIndex",new x1(this.j,4)),o("skinWeight",this.w,4),t.setIndex(this.index),t.computeVertexNormals(),t}}function Tc(e,t,o){const{lady:s,hat:n,hair:a,headgear:i}=t,r=[10,20,40][e.level],h=[8,16,24][e.level],c=i!=="none",l=238;if(e.grid(r,h,2,(p,m,g,b)=>{const x=(p-.5)*Ps,y=o[Number(s)*3920+b*(48/h)*80+g%r*(80/r)]/1.86,v=267*m,w=-41*at((v-188)*.014),z=1+.075*ze(m*Jn*2),M=y*ze(x)*t.faceWide*z,k=y*Be(x)*(Math.abs(x)<.35?t.nose:1)+w,C=.51+.49*at((v-32)/52),_=c?1-.53*at((v-124)/57):1;return[M,v,k,t.face,t.shade*_*C,.007+.986*p,(384*Number(s)+1+382*(1-m))/1024]}),t.stache&&e.level>0)for(const p of[-1,1])e.oval(2,a,17*p,93,99*t.nose,21,6,6),e.oval(2,a,32*p,89,95*t.nose,9,7,5);if(t.glasses&&e.level){for(const p of[-1,1])e.oval(2,1513241,38*p,146,91*t.nose,36,22,10),e.oval(2,4215388,38*p,149,95*t.nose,33,16,9),e.oval(2,Ze,70*p,147,47,5,4,36);e.oval(2,Ze,0,149,103,10,3.8,4)}if(s&&i!=="hood"&&(e.oval(2,a,0,137,-91,71,81,62,12),e.level>0&&e.oval(2,a,0,80,-107,45,77,39,12)),i==="none")return;const f=i==="wool",d=i==="hood",u=d?t.jacket:n;d&&e.loft(2,u,[[-26,130,103,-42],[46,115,96,-45],[164,103,93,-49],[222,94,83,-49],[260,67,70,-40],[279,4,4,-35]],19,0,3.1),e.loft(2,u,[[169,84,104,-9,0,.5],[172,101,119,-8,0,.64],[185,102,121,-8],[f?202:193,101,120,-8,0,.87],[204,97,115,-8,0,.63],[l,86,103,-11],[265,59,80,-19],[f?283:274,4,3,-23]],20,f?1:0,1.5),f&&t.stripe&&e.loft(2,t.accent,[[188,104,123,-8],[197,103,123,-8]],18),f||e.grid(e.level?16:6,2,2,(p,m)=>{const g=(p-.5)*2.65;return[(100+11*m)*ze(g),178-24*ze(g)**2-7*m,(102+56*m)*Be(g)-8,u,.61+.39*m]})}function jc(e,t){const{jacket:o,knit:s,accent:n,pattern:a,marshal:i}=t,r=t.size,h=s?167:177,c=t.lady?1.072:1,l=i?Qo:o,f=[[-7,121,84,1,0,.27],[-6,h+24,143,0,0,.49],[4,h+25,144,0,0,.75],[12,h+25,146,0,0,.74],[16,h+25,146,2,0,.5],[21,h+27,147,4],[38,h+26,149,5,0,.83],[56,h+16,137,3,0,.76],[79,h+18,146,3,0,.94,o,1,.04],[104,h+8,137,1,0,.72,o,1,.08],[122,h+9,137,1,0,.91,o,1,.11],[151,h+2,127,0,0,.95,o,1,.23],[224,h-2,130,0,0,1,o,1,.51],[302,h+10,134,3,0,.83,o,1,.84],[328,h+15,141*c,5,0,.92,o,1,.96],[380,194,139*c,7,0,1,o,1,1],[408,199,136*c,3,0,.92,l,1,1],[454,211,124,-1,0,.96,l,1,1],[478,215,119,-4,0,1,o,1,1],[512,196,105,-6,0,1,o,1,1],[539,159,93,-9,0,.95,o,1,1],[570,104,79,-5,0,.62,o,1,1],[575,71,68,-3,0,.46,o,1,1]].map(([p,m,g,...b])=>[p,m*r,g*Math.sqrt(r),...b]),d=r**.67;e.loft(0,t.trousers,[[-103,46*d,59*d,-18,0,.24],[-93,106*d,89*d,-12,0,.33],[-69,153*d,115*d,-11,0,.48],[-33,174*d,123*d,-9,0,.56],[19,177*d,123*d,-12,0,.41],[72,158*d,115*d,-8,0,.32],[84,71*d,58*d,-7,0,.21]],18,2,4.7),e.loft(0,o,f,22,a,s?3.7:6.3),e.loft(1,t.skin,[[237,70,69,-4,0,.48],[275,58,66,2,0,.61],[340,57,58,9,0,.67]],14);const u=t.scarf?n:s?o:t.hat;if(e.loft(1,u,[[234,98,93,13,0,.4],[245,106,99,16,0,.7],[258,101,94,18],[268,99,96,18,0,.67],[277,99,89,21],[t.scarf?314:284,89,83,18],[t.scarf?317:287,64,62,18,0,.44]],18,1,4.2),e.level>0&&!s){e.grid(3,f.length-2,0,(p,m,g,b)=>{const[x,,y,v,,w=1,,z,M]=f[b+1];return[(p-.5)*18,x,v+y+6-3*Math.abs(p-.5),g===1?Ze:n,w*.9,.982,.971,z,M]});for(const p of[-1,1]){const m=p*93*r;e.panel(1,l,[m-47,99,121],[m+47,99,121],[m-47,134,124],[m+47,134,124],.68),e.panel(1,o,[m-52,109,122],[m+52,109,122],[m-52,144,122],[m+52,144,122],1.03),e.level>1&&e.oval(1,Ze,m,117,131,5,5,4,7),Fc(t)&&e.panel(1,Ze,[4*p,10,159],[25*p,10,159],[95*p,268,98],[77*p,269,101],.68)}}}function Fc(e){return e.role==="camera"||e.belt}function Lc(e,t,o,s){const n=t.jacket,a=t.knit?54:63,i=Math.sqrt(t.size)*(t.knit?.84:.915),r=t.stripe?Qo:n,h=[[-582,32,31,0,0,.45,t.hat,s+1,1],[-567,46,43,0,0,.79,t.hat,s+1,1],[-529,45,46,0,0,.8,t.hat,s+1,1],[-524,55,54,0,0,.48,n,s+1,1],[-499,a,61,0,0,.91,n,s+1,1],[-471,a-4,56,0,0,.74,n,s+1,1],[-443,a+4,65,0,0,.96,n,s+1,1],[-381,a+9,68,0,0,.96,n,s+1,1],[-340,a+5,64,0,0,.87,n,s+1,.89],[-314,a+4,61,-6,0,.73,n,s+1,.69],[-301,a+6,68,-10,0,.89,n,s+1,.48],[-283,a-1,65,-5,0,.7,n,s+1,.22],[-253,a+8,69,-1,0,.95,n,s+1,.05],[-176,a+14,73],[-138,a+15,71,0,0,.8,r],[-106,a+20,77,0,0,.96,r],[-96,a+17,74],[-68,a+17,84],[-29,a+15,80],[4,a+11,76],[28,a-4,63],[41,39,39],[51,0,0]].map(([f,d,u,p=0,m=0,...g])=>[f,d*i,u*i,p,m+o*at((f+290)/240)*4,...g]);e.loft(s,n,h,14,t.pattern,5.1);const c=s+2,l=t.scarf?t.boots:t.skin;if(e.loft(c,l,[[-133,11,15,12],[-108,25,36,9],[-78,26,43,5],[-43,24,44,5],[-10,27,34],[13,28,30]],12),e.oval(c,l,-24*o,-61,34,15,41,21,8),e.level===2)for(let f=0;f<4;f++)e.oval(c,l,-11*o,-114+Math.abs(f-2)*5,(f-1.5)*18,14,39,10.6,7);else e.oval(c,l,-11*o,-112,2,18,37,35,7)}function Rc(e,t,o,s){const n=t.trousers,a=s+1,i=t.size**.67,r=[[-839,55,62,5,0,.35,n,a,1],[-833,69,82,5,0,.74,n,a,1],[-811,65,80,2,0,.96,n,a,1],[-788,58,72,2,0,.59,n,a,1],[-778,63,76,0,0,.88,n,a,1],[-745,58,69,-1,0,.92,n,a,1],[-673,61,72,-5,0,.94,n,a,1],[-564,69,82,-13,0,.91,n,a,1],[-501,69,79,-4,0,.82,n,a,1],[-474,68,71,2,0,.65,n,a,.82],[-454,71,78,6,0,1,n,a,.68],[-437,70,79,9,0,.96,n,a,.5],[-420,76,78,6,0,.71,n,a,.27],[-397,72,83,4,0,.85,n,a,.1],[-343,75,84,8],[-264,86,99,10],[-156,96,116,7],[-92,99,129,-1,0,.61,n,0,.16],[-42,100,124,-4,0,.4,n,0,.52],[16,97,111,-6,0,.38,n,0,.82],[42,78,88,-8,0,.2,n,0,1]].map(([c,l,f,d=0,u=0,...p])=>[c,l*i,f*i,d,u-o*at((c+211)/160)*17,...p]);e.loft(s,n,r,15,2,5.6);const h=t.boots;if(e.loft(s+2,h,[[-87,1,1,66,0,.11,Jt],[-85,52,124,61,0,.28,Jt],[-80,57,139,66,0,.54,Jt],[-64,58,141,66,0,.69,Jt],[-59,57,141,66,0,.75,t.knit?Qo:h],[-54,56,138,64],[-36,55,137,65],[-21,52,123,53],[-13,50,82,12],[32,51,69,0],[84,50,63,-4]],16),e.level===2)for(let c=0;c<4;c++)e.oval(s+2,6575686,0,-12+c*7,136-c*17,37-c*2.7,3.7,6,7)}function Bc(e,t){if(t.role==="camera"){e.loft(15,Jt,[[-47,1,1],[-45,88,41],[-38,88,43,0,0,.9,9670792],[-33,88,43],[34,88,43],[37,88,43,0,0,.9,12303276],[46,86,42,0,0,.7,12039599],[47,0,0]],14),e.oval(15,Jt,0,46,-7,31,16,24,8);const o=[[27,32,Jt],[39,36,Jt],[51,36,10919300],[55,38,Jt],[86,38,Jt],[91,41,4208694],[102,41,Jt],[105,35,Jt],[101,32,4084579],[103,0,791585]];e.grid(e.level===2?18:10,o.length-1,15,(s,n,a,i)=>{const[r,h,c]=o[i];return[Be(s*Ps)*h,ze(s*Ps)*h,r,c]})}t.marshal&&(e.panel(15,Ze,[-94,-117,0],[94,-117,0],[-94,117,0],[94,117,0]),e.panel(15,Qo,[-84,-109,-3],[84,-109,-3],[-84,102,-3],[84,102,-3]),e.panel(15,9208438,[-40,89,-6],[40,89,-6],[-40,119,-6],[40,119,-6]),e.panel(15,13216377,[-79,-3,2],[79,-3,2],[-79,9,2],[79,9,2]))}function Uc(e,t,o){const s=new Dc(o);jc(s,e),Tc(s,e,t);for(const n of[-1,1]){const a=n<0?3:9;Lc(s,e,n,a),Rc(s,e,n,a+3)}return Bc(s,e),s.finish()}const Dt=K,_o=zt,{sin:Ft,cos:ee,atan2:An,abs:Ic,sqrt:Vc}=Math,qc=(e,t)=>An(Ft(t-e),ee(t-e)),Ec=new qs(0,0,0,"YXZ");new Dt;const Ji=new Dt,Nt=new Dt,no=new Dt,es=new Dt,bo=new Dt,Ys=new Dt,Xs=new Dt,Oe=new Dt,Do=new Dt,Hs=new Dt,le=new Dt,Ie=new _o,Xe=new _o,Dn=new _o,ya=new _o,wa=new Dt,Ma=new Dt,As=new Dt,To=new Dt,ka=new Dt;new _o;const Nc=e=>new Dt(...So[e]).multiplyScalar(.001),Ds=So.map((e,t)=>Nc(t)),Wc=Ds.map(e=>new _o().makeTranslation(-e.x,-e.y,-e.z));function Oc(){return new v1(So.map(()=>new b1),Wc)}function Ts(e,t,o,s){o.setPosition(s),e.bones[t].matrixWorld.copy(o)}function yo(e,t,o,s,n,a,i){Ie.makeRotationFromEuler(Ec.set(s,n,a)),Ie.scale(Ji.setScalar(i)),Ts(e,t,Ie,o)}function js(e,t,o,s,n,a,i){Nt.subVectors(o,s);const r=Nt.length();Nt.normalize(),es.set(ee(i),0,-Ft(i)),no.crossVectors(es,Nt),no.lengthSq()<.001&&no.set(Ft(i),0,ee(i)),no.normalize(),es.crossVectors(Nt,no).normalize(),Ie.makeBasis(es,Nt,no),Ie.scale(Ji.set(n,r/a,n)),Ts(e,t,Ie,o)}function tr(e,t,o,s,n){Nt.subVectors(t,e);const a=Nt.length();Nt.normalize();const i=(o*o-s*s+a*a)/Math.max(.001,2*a);bo.addScaledVector(Nt,-bo.dot(Nt)).normalize(),n.copy(e).addScaledVector(Nt,i).addScaledVector(bo,Vc(Math.max(2e-5,o*o-i*i)))}const os=[[.384,0,-.17],[.178,0,0],[-.031,0,0],[-.24,.006,.09],[-.436,.071,.51],[-.541,.182,1.04],[-.497,.306,1.29],[-.306,.327,1.21],[-.093,.246,.94],[.143,.156,.53],[.325,.113,.11],[.414,.062,-.14]],za=[0,0,0];function Gc(e){const t=e*12,o=Math.floor(t),s=t-o;for(let n=0;n<3;n++){const a=os[(o+11)%12][n],i=os[o][n],r=os[(o+1)%12][n],h=os[(o+2)%12][n];za[n]=i+.5*s*(r-a+s*(2*a-5*i+4*r-h+s*(3*(i-r)+h-a)))}return za}function $c(e,t,o,s,n,a,i,r,h,c){const l=ee(i),f=Ft(i),d=s.marshal?.114:.096+.031*s.stance,u=.042+.068*s.stance;for(const p of[-1,1]){const m=p<0?6:12,g=(a+(p===1?.5:0))%1,[b,x,y]=Gc(g),v=o*p*J(d,.082,n),w=o*J(-u*p,b,n);Oe.set(t.x+v*l+w*f,0,t.z-v*f+w*l);const z=c?h(Oe.x,Oe.z):t.y;Oe.y=z+o*(.084+n*x),Xs.copy(Ds[m]).applyMatrix4(e.bones[0].matrixWorld),bo.set(f+.117*p*l,0,l-.117*p*f),tr(Xs,Oe,.439*o,.429*o,Ys),js(e,m,Xs,Ys,o,.439,i),js(e,m+1,Ys,Oe,o,.429,i);const M=at(r.sx*f+r.sz*l,-.5,.5);yo(e,m+2,Oe,y*n-M*(1-n),i+.143*p*(1-n),at(r.sx*l-r.sz*f,-.42,.42)*(1-n),o)}}function Yc(e,t,o,s,n,a,i,r,h,c,l){const f=t.role==="camera",d=s.marshal,u=ee(h),p=Ft(h);(f||d)&&(As.set(-.03,.024,.185).applyMatrix4(Xe),f?(To.set(-.032,.121,.189).applyMatrix4(Dn),To.lerp(As,1-l),Ie.copy(Dn),Ts(e,15,Ie,To)):(To.set(.192,.031,.247).applyMatrix4(Xe),yo(e,15,To,.61,h-.234,.074,c)));for(const m of[-1,1]){const g=m<0?3:9,b=m*Ft(a*rt-.078),x=f||d&&m>0,y=i*(t.role==="wave"&&m>0||t.role==="start"&&m<0?1:0),v=X(.03,.78,y);Do.set(.179*m*s.size,.202+.042*v,.006+.027*l*Number(f)).applyMatrix4(Xe);const w=s.belt&&m===1&&!d&&!f,z=.026*Ft(r*1.12+t.seed);if(x)f?le.set(m*.091,-.07,.004).applyMatrix4(e.bones[15].matrixWorld):le.set(.073,-.098,-.041).applyMatrix4(e.bones[15].matrixWorld);else{const k=Ft(r*5.96+t.step*11),C=w?.148:.232*s.size+.012*s.stance,_=w?-.094:-.327+z*.37,S=w?.149:.114+z;le.set(m*J(C,.418+.102*k,v),J(_,.696+.018*ee(r*6.23),v),J(S,.153+.057*ee(r*5.89),v)).applyMatrix4(Xe)}ka.set(m*(.154+.042*ee(a*rt)),.095+.185*b,.258+.255*b).applyMatrix4(Xe),x||le.lerp(ka,n),Nt.subVectors(le,Do),Nt.length()>.557*c&&le.copy(Do).addScaledVector(Nt.normalize(),.557*c);const M=m*(.32+.63*v+.23*n);f?bo.set(u*m*.73+p*.45,-1.21,-p*m*.73+u*.45):bo.set(u*M-p,-.62-v-.282*n,-p*M-u),tr(Do,le,.302*c,.264*c,Hs),js(e,g,Do,Hs,c,.302,h),js(e,g+1,Hs,le,c,.264,h),x?yo(e,g+2,le,f?-2.74:-2.1,h+m*.24,-m*.13,c):(ya.copy(e.bones[g+1].matrixWorld),Ts(e,g+2,ya,le))}}function Xc(e,t,o,s,n,a,i,r,h){const c=a.x-o.x,l=a.z-o.z,f=Math.hypot(c,l),d=t.step*rt,u=X(.16,3.8,o.speed),p=(t.step+o.walked/2.5)%1,m=1-X(24,78,f),g=Ft(i*.76+d),b=o.look??qc(o.yaw,An(c,l)),x=o.yaw+at(b,-.64,.64)*m*(1-u),y=s.length,v=(.018*g+.014*ee(d))*(1-u)-.021*u*ee(p*rt),w=u*(.055+.036*Ft(2*p*rt-.25)),M=(h?r(o.x,o.z):o.y)+y*(.929-w+.005*Ft(1.7*i+d));Ma.set(o.x+ee(x)*v,M,o.z-Ft(x)*v);const k=x-.135*u*Ft(p*rt);yo(e,0,Ma,.063*u,k,-.024*g,y);const C=x+.168*u*Ft(p*rt)+.039*g,_=.035+.018*g+.276*u;wa.set(0,.286,0).applyMatrix4(e.bones[0].matrixWorld),yo(e,1,wa,_,C,.02*ee(d)-.055*u*Ft(rt*p),y),Xe.copy(e.bones[1].matrixWorld);const S=x+at(b+o.yaw-x,-1.08,1.08)*m*(1-.83*u)+.047*g,A=at(An(M+y*.7-a.y-.81,f),-.31,.5),D=X(3.2,9,f)*(1-X(45,76,f))*(1-u)*(1-X(.94,1.43,Ic(b)));As.subVectors(Ds[2],Ds[1]).applyMatrix4(Xe),yo(e,2,As,.024+A*m+.026*Ft(i*2.32+d)+.082*u,S,.033*g,y),Dn.copy(e.bones[2].matrixWorld);const P=(1-u)*(1-X(12,48,f))*X(-.54,.26,Ft(i*1.35+d)+.54);$c(e,o,y,s,u,p,x,n.nodes[o.node],r,h),Yc(e,t,o,s,u,p,P,i,x,y,D)}let Ks;async function Hc(){return Ks||(Ks=new Uint8Array(await We("/people/profiles.bin","Missing spectator profiles"))),Ks}function Kc(e,t){const o=Ae(64,64,a=>{const i=a.createRadialGradient(32,32,1,32,32,32);i.addColorStop(0,"rgba(9,7,5,.79)"),i.addColorStop(.36,"rgba(10,9,7,.42)"),i.addColorStop(1,"rgba(13,10,7,0)"),a.fillStyle=i,a.fillRect(0,0,64,64)},!1),s=new oe({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),n=new Ht(new Lt(1,1).rotateX(-Math.PI*.5),s,t*3);return n.frustumCulled=!1,n.instanceMatrix.setUsage(se),e.group.add(n),n}function Zc(e,t){const o=e.course.crowd,s=e.course.ground;if(!o.people.length)return;const n=new Qe(e.loader).load("/people/terrace.webp");n.colorSpace=Kt,n.anisotropy=4;const a=new Mt({map:n,side:it,roughness:.846,vertexColors:!0});a.onBeforeCompile=p=>ft(p,e,.85),a.customProgramCacheKey=()=>"rally spectators";const i=new Map,r=y1(o),h=Kc(e,o.people.length),c=o.people.map(p=>{const m=p.role==="wave"?"watch":p.role,g=m==="watch"?p.id%14:m==="camera"?p.group%6:p.id%3,b=m+g;if(!i.has(b)){const M=Ac(p.seed,m,e.forest||e.alpine);i.set(b,{style:M,levels:[0,1,2].map(k=>Uc(M,t,k))})}const{style:x,levels:y}=i.get(b),v={...x,stance:p.step,length:x.length*(.969+.062*(p.pace-4.29)/1.44)},w=new w1(y[0],a),z=Oc();return w.bindMode=M1,w.bind(z,new zt),w.name="Roadside "+p.role,w.boundingSphere=new On(new K,1.44),w.matrixAutoUpdate=!1,w.castShadow=w.receiveShadow=!0,w.layers.enable(Zo),w.visible=!1,e.group.add(w),{p,mesh:w,rig:z,kit:v,levels:y}}),l=new K(0,1,0),f=new K,d=new Te;function u(p,m,g,b,x){d.quaternion.setFromUnitVectors(l,f),d.rotateY(x),d.position.set(p,s(p,m)+.024,m),d.scale.set(g,1,b),d.updateMatrix(),h.setMatrixAt(h.count++,d.matrix)}e.moveCrowd=(p,m,g,b)=>{const x=g.audience||r,y=g.rainClock??g.time??0,{distance:v}=Gn(b),w=v==="low"||v==="minimum",z=w?98:v==="medium"?136:172,M=p.position,k=m.position;h.count=0;for(const{p:C,mesh:_,kit:S,rig:A,levels:D}of c){const P=x[C.id];_.boundingSphere.center.set(P.x,P.y+.91,P.z);const F=_.boundingSphere.center.distanceToSquared(M);if(_.visible=F<z*z&&(P.x-k.x)**2+(P.z-k.z)**2>(k1-.26)**2,!_.visible)continue;const T=o.groups[C.group],L=T.nodes[P.node],j=F<576,R=j&&!w?2:F<2916?1:0;if(_.geometry=D[R],Xc(A,C,P,S,T,k,y,s,j),!(F>3969)&&(f.set(-L.sx,1,-L.sz).normalize(),u(P.x,P.z,1.08,.81,P.yaw),j))for(const I of[8,14]){const U=A.bones[I].matrixWorld.elements,V=U[12],B=U[14];U[13]-s(V,B)<.164&&u(V+U[8]*.047,B+U[10]*.047,.31,.565,P.yaw)}}h.visible=h.count>0,h.visible&&(h.instanceMatrix.needsUpdate=!0)},e.disposeCrowd=p=>{for(const{rig:m}of c)m.dispose();for(const{levels:m}of i.values())for(const g of m)g&&p.add(g)}}function Sa(e=!1){const t=[],o=[],s=[],n=[];function a(r,h,c,l,f=-2,d=0){const u=Z(l);t.push(r,h,c),o.push(u.r,u.g,u.b),s.push(f,d)}if(e)for(let r=0;r<2;r++){const h=t.length/3;for(const c of[-1,1])a(.129*c*r,.02,.129*c*(1-r),4344085),a(.19*c*r,.773,.19*c*(1-r),7897906);n.push(h,h+1,h+3,h+3,h+2,h)}else{for(let h=0;h<3;h++){const c=rt*h/3,l=t.length/3;a(.014*Math.cos(c),-.05,.014*Math.sin(c),5589034),a(.008*Math.cos(c),.84,.008*Math.sin(c),9209909);const f=(l+2)%6;n.push(l,l+1,f,f,l+1,f+1)}for(let h=0;h<8;h++){const c=.163+h*.089,l=2.38*h,f=Math.sin(l),d=Math.cos(l),u=.32-.097*Math.abs(h-3.63)*.35,p=t.length/3,m=h<3?6447400:h<6?5530922:7897906;a(.033*f-.119*d,c+.021,.033*d+.119*f,4344085,-5,-1),a(.033*f+.119*d,c+.021,.033*d-.119*f,5329692,-3,-1),a(.56*u*f-.136*d,c+.031,.56*u*d+.136*f,m,-5,0),a(.56*u*f+.136*d,c+.035,.56*u*d-.136*f,m,-3,0),a(u*f,c-.077,u*d,9209646,-4,1),a(.49*u*f,c+.094,.49*u*d,8223021,-4,0),a(0,c,0,5067811,-4,-1),n.push(p+6,p,p+5,p+5,p,p+2,p+5,p+2,p+4,p+6,p+5,p+1,p+1,p+5,p+3,p+3,p+5,p+4)}for(const[h,c,l]of[[-.012,.811,0],[.012,.811,0],[-.016,.874,.04],[.016,.874,.04],[-.023,.88,.107],[.023,.88,.107]])a(h,c,l,8483884);const r=t.length/3-6;n.push(r,r+1,r+2,r+2,r+1,r+3,r+2,r+3,r+4,r+4,r+3,r+5)}const i=t.length/3;for(const r of[-1,1])for(const h of[-1,1])a(.178*h,.87+.097*r,.11+.057*r,16763668,h,r);return n.push(i,i+1,i+2,i+2,i+1,i+3),dt(t,n,o,s)}function Qc(e){const t=new xt({vertexColors:!0,side:it});return t.onBeforeCompile=o=>{ft(o,e),Ut(o,e,.57),o.uniforms.cropClock=e.lampUniforms.rainClock,o.vertexShader=`uniform float cropClock; varying vec2 blossom; varying float late;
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
      `)},t}const er=[[881,1085,-1,36],[1124,1326,1,29],[1459,1644,-1,49],[2368,2477,1,27]],Jc=`
  float radius=sqrt(stemCover);
  if(blossom.x> -1.5){
    transformed.y=.87+(transformed.y-.87)*radius;
  }
  transformed.xz*=radius;
  transformed.y*=.87+.13*stemCover;
`;function tl(e,t){return er.some(([o,s,n,a])=>e>o&&e<s&&t*n>5.63&&t*n<a+2)}function el(e){const t=ot(555419),o=$o(e,Sa(),Qc(e),165,32,{cast:!0,taper:Jc}),s=e.sunflowers={count:0,clearance:1/0};for(const[n,a,i,r]of er)for(let h=0;h<r/.7;h++){const c=(6.15+h*.7)*i;for(let l=n+t()*.4;l<a;){const f=e.track.sample(l);if(l+=.46/Math.max(.35,1-c*f.curvature),t()<.14)continue;const{x:d,z:u}=H(f,c+.1*(t()-.5),0,.13*(t()-.5)),p=W(.138*d,.132*u);if(p<.22||h*.7>r-6+2.6*p)continue;const m=e.nearest(d,u);if(m.d<5.96||m.lateral*i<0||Math.abs(m.s-f.s)>15)continue;const g=e.ground(d,u),b=1.135+.62*p+.46*t(),x=.78+.42*t(),y=Z(16774094,.64+.48*t());o.add(d,g-.043,u,0,-.671+(t()-.5)*1.23,0,x,b,x,y)&&(s.count++,s.clearance=Math.min(m.d,s.clearance))}}o.finish(Sa(!0))}function ol(){const o=ot(751),s=new Uint8Array(512*256*4);for(let a=0;a<435;a++){const i=444*o()+34,r=256*(.18+.65*(o()+o())*.5),h=12+19*o(),c=o()*rt,l=(.55+.45*o())*(.6+.58*a/435)*(.5+r/256);for(let f=-Math.ceil(h);f<=h;f++)for(let d=-Math.ceil(h);d<=h;d++){const u=Math.floor(i+d),p=Math.floor(r+f),m=Math.atan2(f,d)+c,g=Math.hypot(d,f)/h,b=Math.cos(5*m),x=.755+.14*b+.063*Math.cos(2*m)+.034*Math.cos(28*m);if(g>x)continue;const y=b>.976&&g<x*.92,v=l*(.6+.32*g+(y?.34:0)+.17*o()+.15*b),w=(p*512+u)*4;s[w]=Math.min(255,158*v),s[w+1]=Math.min(255,182*v),s[w+2]=Math.min(255,66*v),s[w+3]=255}}const n=new xe(s,512,256);return n.colorSpace=Kt,n.generateMipmaps=!0,n.minFilter=ve,n.magFilter=Ot,n.needsUpdate=!0,n}function _a(e,t,o,s,n,a,i,r){const h=e.pos.length,c=h/3;for(const[l,f]of[[-1,0],[1,0],[-1,1],[1,1]]){const d=o.clone().addScaledVector(s,n*.5*l);d.y+=f*a,d.x-=s.z*i*f,d.z+=s.x*i*f,e.pos.push(d.x,d.y,d.z);const u=f?1.62:.77;e.col.push(u*r.r,u*r.g,u*r.b),e.uv.push((l+1)*.5,f)}e.idx.push(c,c+1,c+2,c+2,c+1,c+3),Ne(e,t,h,e.pos.length)}const Ge=(e,t)=>e.clone().setY(e.y+t);function sl(e,t,o,s){const{p:n,side:a,width:i,rows:r,begin:h,pitch:c,sections:l}=o,f=e.details,d={pos:[],idx:[],col:[],uv:[]},u=n.heading,p=new K(Math.cos(u)*a,0,Math.sin(u)*a),m=new K(-p.z,0,p.x);for(let b=0;b<r;b++){const x=b*c-i*.5;let y=null;const v=h+1.24*s(),w=b%7===5;for(let z=0;z<=l;z++){const M=H(n,(v+4.3*z)*a,0,x);if(M.y=e.ground(M.x,M.z),y){const k=e.course.panel(y,M,1.51,25+8*s(),783);e.vines.pieces.push(k),f.active=k;const C=(_,S)=>{const A=Ge(_,1.61+.28*s()).addScaledVector(m,.13*s()-.065);f.beam(Ge(_,-.18),A,S,S,Z(12032886,.63+.44*s()))};C(y,z===1?.108:.079),z===l&&C(M,.108);for(const _ of[.72,1.3])f.beam(Ge(y,_),Ge(M,_),.017,.017,6574656);for(let _=0;_<4;_++){if(s()<(w?.19:.035))continue;const S=y.clone().lerp(M,(_+.44+s()*.26)*.25),A=Ge(S,.75).addScaledVector(m,.37*s()-.19);f.beam(Ge(S,-.011),A,.055,.051,4730908);const D=W(S.x*.114,S.z*.089),P=Z(D<.29?13952683:D<.56?16777192:16769944,.87+.68*s()),F=(w?1.21:1.55)*(.79+.44*s()),T=Ge(A,-.491);for(const L of[-1,1])_a(d,k,T.clone().addScaledVector(m,L*.264),p,1.68,F,L*(.17+.28*s()),P);_a(d,k,T,m,1.53,F*.96,.26*(s()-.5),P)}f.active=null}y=M}}const g=new et(dt(d.pos,d.idx,d.col,d.uv),t);g.name="Vineyard • "+n.s,g.castShadow=g.receiveShadow=g.userData.obstacle=!0,g.layers.enable(mt),Ee(g,d),e.put(g,397,!1,92)}function nl(e){const t=ot(18342),o=new xt({vertexColors:!0,map:ol(),alphaTest:.32,side:it});o.onBeforeCompile=n=>{ft(n,e),Ut(n,e,.57)},o.customProgramCacheKey=()=>"vineyard";const s=[[1910,1,39,13,9],[2096,-1,35,8.6,8],[2104,1,32,8.1,10]].map(([n,a,i,r,h])=>{const c=e.track.sample(n),l=2.69;return{p:c,side:a,rows:i,pitch:l,width:l*(i-1),begin:r,sections:h,u:Math.cos(c.heading),v:Math.sin(c.heading)}});e.vines={pieces:[],inside(n,a,i=0){return s.some(({p:r,side:h,width:c,begin:l,sections:f,u:d,v:u})=>{const p=n-r.x,m=a-r.z;if(Math.abs(p*u-m*d)>c*.5+i+.64)return!1;const g=h*(p*d+m*u);return g>=l-i&&g<=l+f*4.3+.66+i})}};for(const n of s)sl(e,o,n,t)}function al(e){const t=new At({fog:!0,uniforms:{...z1.clone(S1.fog),ripples:{value:to(e)},windTime:e.lampUniforms?.rainClock||{value:0},sunRay:{value:new K(...Es(e.track)).normalize()}},vertexShader:`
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
      }`}),o=new Lt(8600,8700).rotateX(-Math.PI/2).translate(0,e.waterLevel,-1675);o.computeBoundingSphere();const s=new et(o,t);s.layers.enable(mt),s.name="Laguna Razim",e.put(s,4700,!0)}function re(e,t,o=310){const s=[],n=[],a=[],i=[],r=[],h=ot(o),c=(m,g,b)=>H(e.track.sample(m),g,b),l=(m,g,b,x)=>{const y=s.length/3;return s.push(m.x,m.y,m.z),a.push(g,b),i.push(x.r,x.g,x.b),y};function f(m,g,b,x,y=1,v=3.6,w=16777215){const z=[m,g,b,x].map(T=>T.isVector3?T:c(...T)),[M,k,C,_]=z,S=h(),A=h(),D=(M.distanceTo(k)+_.distanceTo(C))*.5/v,P=(M.distanceTo(_)+k.distanceTo(C))*.5/v,F=s.length/3;for(const[T,L]of z.entries()){const j=typeof y=="number"?y:y[T];l(L,S+(T===1||T===2?D:0),A+(T>1?P:0),Z(w,j))}n.push(F,F+1,F+2,F,F+2,F+3)}function d(m,g,b=1,x=3.6,y=16777215,v){const w=s.length;f(...m,b,x,y),f(...g.slice().reverse(),b,x,y);for(let z=0;z<4;z++){const M=(z+1)%4;f(m[M],m[z],g[z],g[M],b,x,y)}v&&Ne({parts:r},v,w,s.length)}function u(m,g,b,x,y,v,w,z,M,k){const C=_=>[[_,b,y],[_,x,y],[_,x,v],[_,b,v]];d(C(m),C(g),w,z,M,k)}function p(m,g=221,b=!0){if(!s.length)return;const x=new et(dt(s,n,i,a),m);return r.length&&Ee(x,{parts:r}),x.name=t,x.castShadow=x.receiveShadow=x.userData.obstacle=b,x.layers.enable(mt),x.layers.enable(Zo),e.put(x,g,!1,165),x}return{P:c,vertex:l,quad:f,block:d,slab:u,ix:n,finish:p}}const il={concrete_layers:"/ground/concrete_layers_diff.webp",old_stone_wall:"/ground/old_stone_wall_diff.webp",marble_cliff_06:"/ground/marble_cliff_06_diff.webp"};function ko(e,t="concrete_layers"){const o=new Mt({side:it,roughness:.88,vertexColors:!0,map:e.texture(il[t]),normalMap:e.texture("/ground/concrete_layers_nor_gl.webp",!0),normalScale:new gt(.65,.65)});return o.onBeforeCompile=s=>{ft(s,e,1.3),Ut(s,e,.61)},o}function rl(e){const[t,o]=e.track.bridge,s=.5*(t+o),{track:n,details:a}=e,i=n.width*.5+1.19,r=ot(7429),h=re(e,"Bicaz • river arch"),c=re(e,"Bicaz • bridge parapets"),l=ko(e),f=ko(e,"old_stone_wall"),d=i+.427;ji(e,d,i-.875,.147,.45);const u=(m,g,b=0)=>[s-.758*m+(6.96+b)*Math.sin(g),m,-2.81+(2.19+b)*Math.cos(g)],p=(m,g,b)=>[u(m,g,.01),u(m,b,.01),u(m,b,.378),u(m,g,.378)];for(let m=0;m<31;m++){const g=Math.PI*(m/31-.5),b=Math.PI*((m+1)/31-.5);h.quad(u(-d,g),u(d,g),u(d,b),u(-d,b),.21,3.54);for(const x of[-1,1]){const y=x*d,v=u(y,g),w=u(y,b);h.quad(v,w,[w[0],y,-.11],[v[0],y,-.11],[.49,.49,.78,.78],3.16,14605256);const z=M=>p(y+x*M,g+.002,b-.002);c.block(z(.037),z(-.21),.89+.43*r())}}for(const m of[-1,1]){const g=m*d,b=m*i;for(const v of[-1,1]){const[w]=u(g,v*Math.PI/2),z=s+v*12.23;h.quad([w,g,-5.7],[w,g,-.11],[z,g,-.11],[z,g,-5.7],[.24,.71,.67,.26],3.16);const[M]=u(-g,v*Math.PI/2);m===1&&h.quad([w,g,-5.7],[M,-g,-5.7],[M,-g,-2.81],[w,g,-2.81],.43,3.04)}const x=9,y=(o-t+2)/x;for(let v=0;v<=x;v++){const w=t-1+v*y,z=n.sample(w),M=v===0||v===x,k=M?.24:.138,C=M?1.136:1.021,_=b+m*k,S=e.course?.box(H(z,_,.083),2*k,2*k,C+.017,z.heading,"stone",M?0:189,M?0:19700);S&&!M&&(S.railFace=2),c.slab(w-k,w+k,_-k,_+k,.083,C,1.14+.26*r(),2.13,16777215,S),c.slab(w-k-.03,w+k+.03,_-k-.026,_+k+.026,C,C+.1,.87,2.13,16777215,S),a.active=S;const A=(T,L,j,R,I,U)=>a.box(H(z,_,L,T),j,R,I,z.heading,U);if(M)for(let T=0;T<5;T++){const L=w+(v?1:-1)*(k+.009),j=.202+T*.146,R=(I,U)=>H(n.sample(L),_+I*m,U);a.face(R(-.19,j),R(.19,j+.126),R(.19,j+.272),R(-.19,j+.146),T%2?3684145:15790295)}else A(-k-.009,.87,.146,.11,.025,4341302),A(-k-.03,.87,.119,.076,.018,m===1?12794137:14803151);if(a.active=null,v===x)break;c.slab(w,w+y-.009,m*(i-.83),m*(i+.467),-.19,.146,.86+.18*r()),c.slab(w,w+y-.009,m*(i-.875),m*(i-.83),-.09,.147,1.53,2.66,v%2?6973540:16381665);const D=n.sample(w+k),P=n.sample(w+y-(v===x-1?.24:.138)),F=(T,L)=>H(T,b+m*.14,L);a.active=e.course?.panel(F(D,.407),F(P,.407),.476,67,9150,"steel"),a.active&&(a.active.railFace=3);for(const T of[.46,.824]){const L=F(D,T),j=F(P,T);a.beam(L,j,.096,.083,Z(4740179,.88+.33*r())),A(k+.039,T,.17,.147,.072,5128500),A(k+.046,T,.317,.055,.039,3683888)}a.active=null}}c.slab(t-.93,o+.93,-d,d,-.22,-.063,.61),h.finish(f,253),c.finish(l,274);for(const[m,g,b]of cl){const x=re(e,"Bicaz • wall "+m,m),y=re(e,"Bicaz • coping "+m,m+1),v=Math.ceil((g-m)/1.56),w=b*(n.width/2+.92);for(let z=0;z<v;z++){const M=J(m,g,z/v),k=J(m,g,(z+1)/v)-.022,C=n.sample(.5*(M+k)),_=z===0||z===v-1,S=.64+.24*r(),A=(_?.278:.414)+.05*r(),D=e.course?.box(H(C,w,-.084),.466,k-M,A+.187,C.heading,"stone",396,14600);x.slab(M,k,w-.222,w+.222,-.221,A,S,2.42,14604747,D),y.slab(M-.007,k+.007,w-.246,w+.246,A,A+.084,1.37*S,1.89,14933703,D),(z%5===1||_)&&A>.29&&(a.active=D,a.box(H(C,w-b*.228,A-.078),.038,.106,.166,C.heading,3749419),a.box(H(C,w-b*.25,A-.078),.015,.071,.133,C.heading,b>0?12074017:15131081),a.active=null)}x.finish(f,231),y.finish(l,231)}}const cl=[[1182,1253,1],[1282,1337,1],[1354,1439,1],[1447,1506,1],[1523,1627,1],[1657,1741,1],[1776,1836,1],[1840,1898,1],[2021,2103,-1],[2114,2171,-1],[2194,2296,-1],[2331,2363,-1],[2370,2474,-1],[2516,2620,-1],[2633,2686,-1],[2736,2782,-1],[2794,2847,-1]];function or(e){const t=new Mt({vertexColors:!0,side:it,roughness:.89,metalness:0,map:e.texture("/ground/marble_cliff_06_diff.webp"),normalMap:e.texture("/ground/marble_cliff_06_nor_gl.webp",!0),normalScale:new gt(.94,.94)}),o={cracks:{value:e.texture("/ground/marble_cliff_01_diff.webp")},seams:{value:e.texture("/ground/marble_cliff_01_nor_gl.webp",!0)},lichen:{value:e.texture("/ground/mossy_rock_diff.webp")},stonePatch:{value:to(e)}};return t.onBeforeCompile=s=>{ft(s,e,1.2),Ut(s,e,.57),Object.assign(s.uniforms,o),s.fragmentShader=`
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
      `)},t}const Zs=e=>1-2*Math.abs(.5-e),ss=[-3.68,-1.62,-.52,.07,.63,1.08,1.94,2.76,3.54,4.14,4.83,5.96,7.44,9.1,10.8,13.55,16.3,18.64,21.4,25.9,30.1,35.9,41.9,47.8,54,62,70,78,87,97,111,126,150];function ll(e){const t=or(e),o=e.track,s=ot(2474),n=e.ledges=[],a=e.rockFeet=[];for(const i of _1){const[r,h,c,l,f,d]=i,u=Math.ceil((h-r)/(l<9?.77:1.43)),p=ss.findIndex(_=>_>=f*1.245),m=p+4,g=[],b=[],x=[],y=[],v=[],w=.74+.48*s(),z=10*s(),M=10*s(),k=c<0;for(let _=0;_<=u;_++){const S=J(r,h,_/u),A=o.sample(S),D=C1(S,i),P=P1(S,i),F=b.length/3,T=Math.sin(.039*S)*.14+c*.173,L=.82+.48*W(.061*S,.87),j=1.77*W(.097*S,-9.6)-.74,R=e.ground(A.x+c*D*Math.cos(A.heading),A.z+c*D*Math.sin(A.heading)),I=at(R-A.y,-6,9),U=X(2,11,P);let V=null;for(let B=0;B<m;B++){const N=B>p,q=Math.min(1,Math.max(0,ss[Math.min(B,p)]/ss[p])),E=B<4?ss[B]:P*q,O=I+E,Y=S+.247*O*c,$=Zs(W(Y*.092,O*.041+M)),G=Zs(W(Y*.267,O*.086+M)),Q=O+.18*S+.51*$,tt=Zs(W(S*.038,Q*.299)),st=W(.0395*S,.083*O),lt=W(.66*O,.68*S)-.5,nt=X(.52,.92,tt)*.94+.23*G,vt=at((O+3)*.07);let ut=D+(.43*nt+.46*G-.27)*L+lt*.17+.31*(st-.5);ut+=d*Math.max(0,E-4.1)*(.51+1.07*st),ut+=vt*U*($*2.35+G*1.35+.75*tt-2.27)*at(E*.14,.12,3.7),ut-=X(2.42,5.33,E)*(1-X(5.52,10,E))*j,ut=Math.max(E>3.6?3.4:4.39,ut);const St=Math.abs(A.curvature);St>.017&&c*A.curvature>0&&(ut=Math.min(ut,Math.max(D+.2,.88/St)));let yt=O+Math.min(1,Math.max(0,E*.24))*(.45*(tt-.5)+.39*lt+1.58*($-.5));if(N){const kt=B-p;ut=V.offset+[0,1.86,5.6,8.2][kt],yt=V.rise-(kt===3?P+12:kt*.89)}const _t=N?V.drift:at(E*.091,.22,1)*(.75*(G-.5)+.15*lt),bt=H(A,c*ut,0,_t);if(bt.y=A.y+yt,B===p&&(V={offset:ut,rise:yt,drift:_t}),B===5&&(g[_]=bt,_%5===0&&a.push({x:bt.x,z:bt.z,top:P})),N&&B===p+1&&P>12&&s()<.35){const kt=e.nearest(bt.x,bt.z);kt.d>8&&bt.y>kt.y+6&&n.push({x:bt.x,z:bt.z,y:bt.y-1.6,h:3.3+s()*8.6})}b.push(bt.x,bt.y,bt.z);const ae=at(X(-.3,4.5,E)*.47+.53),It=(.75+.42*$-.21*nt+.28*st)*w*ae,be=W(S*.094,O*.04)*.22;if(v.push(It*(.88+be),It*.989,It*(1.09-be)),x.push(z+(.123*S+T*yt*.095),M+(.123*bt.y-.032*S+.11*$)),_&&B){const kt=F+B,Vt=kt-m;k?y.push(Vt-1,kt-1,kt,Vt-1,kt,Vt):y.push(Vt-1,kt,kt-1,Vt-1,Vt,kt)}}}for(const _ of[0,u]){const S=b.length/3,A=o.sample(_===0?r:h);for(let P=0;P<m;P++){const F=3*(_*m+P),T=b[F],L=b[F+1],j=b[F+2],R=(T-A.x)*Math.cos(A.heading)+(j-A.z)*Math.sin(A.heading);b.push(T,L,j),x.push(z+R*.123,M+L*.123),v.push(v[F],v[F+1],v[F+2])}const D=S+m-1;for(let P=1;P<m-1;P++)_===0===k?y.push(D,S+P-1,S+P):y.push(D,S+P,S+P-1)}const C=new et(dt(b,y,v,x),t);if(C.name="Hășmaș • limestone "+r,C.castShadow=C.receiveShadow=C.userData.rockShadow=C.userData.obstacle=!0,C.layers.enable(mt),C.layers.enable(Zo),e.put(C,812,!1,290),e.course)for(let _=2;_<=u+1;_+=2){const S=g[_-2],A=g[Math.min(u,_)],D=A.clone().sub(S),P=S.clone().lerp(A,.5);P.y=Math.min(S.y,A.y)-4.5,e.course.box(P,.65+Math.hypot(D.x,D.z),.43,Math.max(8,f*.84),Math.atan2(D.z,D.x),"rock")}}}const he=4.05,He=1.81,fl=3.59,bs=(e,t=0)=>[(he+t)*Math.sin(e),He+(fl+t)*Math.cos(e)];function hl(e){const[t,o]=e.track.gallery,s=e.track.sample(t),n=e.track.sample(o),a=new zt().makeRotationY(-s.heading);a.setPosition(s.x,s.y,s.z).invert();const i=ko(e,"marble_cliff_06");return i.normalMap=e.texture("/ground/marble_cliff_06_nor_gl.webp",!0),i.normalScale.set(.9,.9),i.onBeforeCompile=r=>{ft(r,e,1.43),r.uniforms.bore={value:a},r.uniforms.boreGrade={value:new gt(o-t,(n.y-s.y)/(o-t))},r.fragmentShader=`uniform mat4 bore; uniform vec2 boreGrade;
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
        vec3 vLamp=`)},i}function dl(e){const[t,o]=e.track.gallery,s=re(e,"Bicaz • rock vault"),n=Math.ceil((o-t)*1.62),a=[[-he,-.46],[-he,.67],[-he,1.21]];for(let l=0;l<=32;l++)a.push(bs((l/32-.5)*Math.PI));a.push([he,1.21],[he,.67],[he,-.46]);const i=a.length;for(let l=0;l<=n;l++){const f=J(t,o,l/n),d=e.track.sample(f),u=X(.98,3.8,Math.min(f-t,o-f));let p=0;for(let m=0;m<i;m++){const[g,b]=a[m];m&&(p+=Math.hypot(g-a[m-1][0],b-a[m-1][1]));const x=W(f*.69,p*1.37),y=W(f*.4+m*.023,3),v=u*(.034*W(f*.37,m*.41)+.012*x-.022),w=H(d,g*(1+v),b+Math.max(0,b-He)*v),z=s.vertex(w,f*.169,.169*p,Z(13158079,(.88+.34*x-.34*y)*(.48+.52*X(0,1.6,b))));l&&m&&s.ix.push(z-i-1,z-i,z,z-i-1,z,z-1)}}const r=re(e,"Bicaz • drainage"),h=e.details;for(const l of[-1,1])for(let f=0;f<34;f++){const d=t+f*2,u=e.track.sample(d+1),p=.065+.82*(1-X(.2,8,Math.min(d-t+1,o-d-1)));r.slab(d,d+1.984,l*3.86,l*4.29,-.16,.122,p),r.quad([d,l*3.855,0],[d+1.98,l*3.855,0],[d+1.98,l*3.855,.109],[d,l*3.855,.109],p*(f%2?.24:1.75)),e.course?.box(H(u,l*4.31,-.34),.9,2.025,4.14,u.heading,"rock"),h.beam(H(u,l*3.82,2.64,-1.02),H(u,l*3.82,2.64,1.01),.045,.043,2631464),f%3===0&&(h.box(H(u,l*3.98,.51),.21,.195,.055,u.heading,1315608),h.box(H(u,l*3.955,.51,-.034),.103,.14,.015,u.heading,l>0?14896919:14803151))}const c=re(e,"Bicaz • amber glass");for(let l=0;l<6;l++){const f=(l%2?-1:1)*3.68,d=J(t,o,(l+.5)/6),u=e.track.sample(d);h.box(H(u,f,3.14),.44,.17,.97,u.heading,2499879),h.box(H(u,f*1.04,2.89),.061,.47,.064,u.heading,4078130),c.slab(d-.365,d+.365,f-.164,f+.164,2.986,3.07,1,1,16755796);for(let p=-2;p<=2;p++)h.box(H(u,f,2.982,p*.156),.35,.016,.018,u.heading,4143405)}c.finish(new oe({vertexColors:!0,color:new ht(4,4,4)}),165,!1),s.finish(hl(e),195),r.finish(ko(e),158)}function Ca(e,t,o,s,n){const a=ot(847+Math.round(t)),i=(r,h,c)=>[t+o*c,...bs(r,h)];for(let r=0;r<31;r++){const h=(r/31-.5)*Math.PI,c=((r+1)/31-.5)*Math.PI;s.quad(i(h,0,0),i(c,0,0),[t,bs(c,1.22)[0],7.04],[t,bs(h,1.22)[0],7.04],[.67,.67,.91,.91],2.92);const l=r===15,f=l?-.216:-.15-.032*a(),d=u=>[i(h+.002,0,u),i(c-.002,0,u),i(c-.002,l?.669:.53,u),i(h+.002,l?.669:.53,u)];n.block(d(f),d(.22),1.12+.51*a(),2.85,16183260)}n.slab(t-o*.237,t+o*.21,-5.7,5.7,6.83,7.17,1.34),n.slab(t-o*.294,t+o*.23,-5.8,5.8,7.17,7.292,.94);for(const r of[-1,1]){const h=r*he;s.quad([t,h,-.49],[t,r*5.27,-.49],[t,r*5.27,He],[t,h,He],[.39,.53,.97,.79],3.1),s.quad([t,h,He],[t,r*5.27,He],[t,r*5.27,7.04],[t,r*5.26,7.04],.74,3.1);const c=t-o*3.37;s.quad([t,r*5.25,-.6],[c,r*8,-.6],[c,r*8,2.7],[t,r*5.25,7.04],[.34,.37,.77,.94],3.5);for(let f=0;f<5;f++){const d=f*.403-.17;n.slab(t-o*.163,t+o*.22,h,r*(he+.538),d,d+.391,1.11+.53*a())}n.slab(t-o*.201,t+o*.16,h,r*(he+.621),1.698,He,1.72);const l=t-o*.194;for(let f=0;f<6;f++){const d=.14+.218*f;e.details.face(...[[l,r*4.13,d],[l,r*4.48,d+.19],[l,r*4.48,d+.408],[l,r*4.13,d+.218]].map(u=>n.P(...u)),f%2===0?2105373:15920857)}}}function ul(e){const[t,o]=e.track.gallery,s=re(e,"Bicaz • tunnel spur"),n=ot(2558),a=42;for(let i=0;i<=76;i++){const r=J(t,o,i/76),h=X(0,12,Math.min(r-t,o-r));for(let c=0;c<=a;c++){const l=J(-21,21,c/a),f=i<20?1:-1,d=i===0||i===76?0:Math.min(1,Math.min(i,76-i)*.32),u=W(.099*r,.093*l),p=6.72+d*(8+9*u)+h*(5.17+12.6*u+4.18*W(.327*r,l*.298)),m=s.P(r+f*(.11-.97*d+1.77*d*W(l*.33,r*.241)),l,p);h>.39&&n()<.131&&e.ledges.push({x:m.x,z:m.z,y:m.y-2.17,h:5.25+n()*9});const g=s.vertex(m,(l+.24*p)*.128,(p*.8+r*.742)*.128,Z(15592417,.63+.55*W(l*.37,r*.089)));i&&c&&s.ix.push(g-a-2,g-a-1,g,g-a-2,g,g-1)}}s.finish(or(e),518).userData.rockShadow=!0}function pl(e,t){const o=re(e,"Bicaz • distance markers"),s=ot(7677),n=-e.track.width/2-.952;for(let a=0;a<14;a++){const i=238+a*6.28,r=e.track.sample(i),h=e.course?.box(H(r,n),.38,.36,.78,r.heading,"stone",132,4650),c=(f,d)=>[[i-d,n-d,f],[i+d,n-d,f],[i+d,n+d,f],[i-d,n+d,f]],l=1.19+s()*.52;o.block(c(-.24,.232),c(.715,.168),l,1.7,16248537,h),o.block(c(.715,.169),c(.779,.128),l*.93,1.7,16775132,h)}o.finish(t,236)}function ml(e){const[t,o]=e.track.gallery,s=re(e,"Bicaz • portal walls"),n=re(e,"Bicaz • arch stones"),a=ko(e);dl(e),Ca(e,t,1,s,n),Ca(e,o,-1,s,n),ul(e),s.finish(ko(e,"old_stone_wall"),351),n.finish(a,328),pl(e,a)}const $t="#f2ecd8",$e="#1b1b1b",je="#aa201b",ns="#123658",gl="#e6ac2a",Pa=["#184889","#f3be2b","#bf2b20"],sr={start:[0,0,2048,236],finish:[0,236,2048,236],dacia:[0,472,1024,236],route:[1024,472,1024,236],flag:[0,708,475,316],stop:[475,708,316,316],go:[791,708,316,316],warning:[1107,708,316,316],ribbon:[1423,708,625,72],club:[1423,780,625,244]};function xl(e){return globalThis.document?.createElement?Ae(2048,1024,t=>{const o=(u,p,m,g,b)=>{t.fillStyle=b,t.fillRect(u,p,m,g)},s=ot(13401);function n(u,p,m,g,b,x=$e,y='bold 144px "Barlow Condensed", Arial'){t.save(),t.font=y;const v=t.measureText(u);t.textBaseline="alphabetic",t.translate(p,m),t.scale(g/v.width,b/(v.actualBoundingBoxAscent||113)),t.fillStyle=x,t.fillText(u,0,0),t.restore()}function a(u,p,m,g,b,x){for(let y=0;y<x;y++)for(let v=0;v<b;v++)(v+y)%2===0&&o(u+m*v/b,p+g*y/x,m/b+.6,g/x+.6,$e)}function i(u,p,m){const[g,b,x,y]=sr[u];t.save(),t.translate(g,b),t.beginPath(),t.rect(0,0,x,y),t.clip(),o(0,0,x,y,p),m(x,y),t.strokeStyle="#2d210f69",t.lineWidth=2,t.strokeRect(4,4,x-8,y-8),t.strokeStyle="#ffffff86",t.strokeRect(7,7,x-14,y-14),t.strokeStyle="#432e1b70",t.lineWidth=1.6,t.setLineDash([6,3]),t.strokeRect(12,12,x-24,y-24),t.restore()}const r='400 134px "Archivo Black", Arial',h=!!e.andes,c=h?"BOGOTÁ":"DACIA",l=h?"RALLY":"RALIUL",f=e.id.startsWith("rally-")?"FRAILEJONES":h?"CIRCUNVALAR":"CARPAȚILOR",d=(e.sign||e.name).toLocaleUpperCase("ro-RO");for(const u of[!1,!0])i(u?"finish":"start",$t,(p,m)=>{o(18,18,462,m-36,ns),n(c,46,155,405,85,$t,r),Pa.forEach((g,b)=>o(29+b*146,m-38,147,10,g));for(const g of[515,1443])a(g,28,90,180,2,4);n(h?u?"META":"SALIDA":u?"SOSIRE":"START",686,190,676,147,$e,r),o(p-480,23,448,11,je),n(l,p-460,101,395,56,je,r),n(f,p-468,180,415,63,$e),o(p-480,205,448,9,je);for(const g of[19,p-19])for(const b of[20,m-20])t.fillStyle="#95663e",t.beginPath(),t.arc(g,b,8,0,Math.PI*2),t.fill(),t.fillStyle="#31231a",t.beginPath(),t.arc(g,b,5,0,Math.PI*2),t.fill()});i("dacia",ns,()=>{n(c,164,165,696,113,$t,r),o(39,194,949,12,$t),o(39,24,949,11,$t)}),i("route",$t,()=>{o(21,22,989,12,je),n(l,68,128,255,68,je,r),n(f,363,128,591,67,ns,r),o(68,164,894,6,je),o(68,184,898,10,ns)}),i("club",$t,()=>{o(14,15,597,211,je),n("P.S. "+e.number,160,84,301,52,$t,r),n(d,33,185,550,78,$t)}),h?i("flag",$t,(u,p)=>{o(0,0,u,p*.5+1,"#fcd116"),o(0,p*.5,u,p*.25+1,"#003893"),o(0,p*.75,u,p*.25+1,"#ce1126")}):i("flag",$t,(u,p)=>Pa.forEach((m,g)=>o(Math.floor(g*u/3),0,u/3+1,p,m)));for(const u of["stop","go","warning"])i(u,$t,()=>{t.beginPath(),t.arc(158,158,135,0,2*Math.PI),t.fillStyle=u==="warning"?gl:"#ce311e",t.fill(),t.strokeStyle=$e,t.lineWidth=6,t.stroke(),t.translate(88,78),t.rotate(-.08),o(0,-5,9,174,$e),u==="go"?o(5,0,135,89,$e):(o(5,0,135,90,"#fff6de"),a(5,0,135,90,6,4),t.strokeRect(5,0,135,90))});i("ribbon",$t,(u,p)=>{t.transform(1,0,-.52,1,18,0);for(let m=0;m<4;m++)o(u*m/4,0,u/8,p,je)});for(let u=0;u<20690;u++){const p=s()<.52;t.globalAlpha=s()**2*.23,o(s()*2048,s()*1024,1+s()**5*17,.6+s()*2.5,p?$t:"#543e2a")}t.globalAlpha=1},!1):null}function vl(e){const t=e.texture("/ground/canvas.webp",!0),o=new Mt({map:xl(e.track),roughness:.89,side:it,vertexColors:!0});return o.onBeforeCompile=s=>{ft(s,e,1.22),s.uniforms.weave={value:t},s.vertexShader=`attribute vec2 reverseInk;varying vec2 verso;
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
      `)},o}class bl{constructor(t,o,s){this.w=t,this.material=o,this.pos=[],this.uv=[],this.idx=[],this.col=[],this.back=[],this.panels=[],this.seed=s}put(t,o,s,n,{cols:a=18,rows:i=4,sag:r=0,luff:h=0,fly:c=!1,motion:l=0,plain:f=!1}={}){const d=this.pos.length/3,u=s.x-o.x,p=s.z-o.z,m=Math.hypot(u,p),g=-p/m,b=u/m,[x,y,v,w]=sr[t],z=this.seed+(o.x+o.z*.7)*.612,M=t==="flag"?.09:.18,k=l>0,C=[];for(let _=0;_<=a;_++){const S=_/a,A=(x+5+S*(v-10))/2048,D=(x+v-5-S*(v-10))/2048,P=4*S*(1-S),F=c?S*S:P;for(let T=0;T<=i;T++){const L=T/i,j=1-(y+w-4-L*(w-8))/1024,R=4*L*(1-L),I=3.1*S+z,U=.46*Math.sin(S*54+L*1.23+z)+.39*Math.sin(119*S-L*2.83)+.23*Math.sin(199*S-L*1.78),V=h*(.15+.85*R)*U*P,B=(.5+.5*R)*Math.sin(z+S*7)*P*.34*h,N=o.x+S*u+(V+B)*g,q=o.y+(s.y-o.y)*S+L*n-F*r+.007*U*P,E=o.z+S*p+(V+B)*b,O=1-M*(.36+.69*W(S*14,L*2+z))*(1.17-.6*L),Y=f?1:1-.23*(1-Math.abs(U))*P,$=O*Y;if(this.pos.push(N,q,E),this.col.push($,$*.977,$*.94),this.uv.push(A,j),this.back.push(t==="flag"||t==="ribbon"?A:D,j),k&&C.push({px:N,py:q,pz:E,alpha:I,u:S,v:L,belly:R,ripple:V,span:P,fall:F}),_>0&&T>0){const G=d+_*(i+1)+T;this.idx.push(G-i-2,G-1,G-i-1,G-1,G,G-i-1)}}}k&&this.panels.push({base:d,folds:C,nx:g,nz:b,dx:u,dz:p,fly:c,phase:z,motion:l})}bake(){const t=this.geometry=dt(this.pos,this.idx,this.col,this.uv);t.setAttribute("reverseInk",new wt(this.back,2)),t.attributes.normal.setUsage(se),t.attributes.position.setUsage(se),t.boundingSphere.radius+=1;const o=new et(t,this.material);return o.name="Course flags and timing banners",o.castShadow=o.receiveShadow=o.userData.obstacle=!0,o.layers.enable(mt),this.w.put(o,324,!0),this.update(0),this.pos=this.idx=this.uv=this.back=this.col=null,o}update(t){if(this.last===t)return;this.last=t;const o=this.geometry.attributes.position,s=this.w.climate.wind,n=t*(1.7+.61*s),a=Math.sin(.73*t+this.seed)*.24+.17*Math.sin(1.71*t);for(const{base:i,folds:r,nx:h,nz:c,dx:l,dz:f,fly:d,phase:u,motion:p}of this.panels){let m=i;for(const{px:g,py:b,pz:x,alpha:y,u:v,v:w,belly:z,span:M,fall:k}of r){const C=Math.sin(y+v*2.4-n),_=Math.sin(11.13*v-n*2+u+w*.78),S=Math.sin(21*v+u-3.54*n+w*1.91),A=d?v:M,D=d?.96:.44+.36*z+.2*(1-w),P=p*A*D,F=P*((.56+a)*C+.32*_+.106*S+(d?.5:.23)),T=P*(.41*C+.21*_+.087*S),L=d?(1.07-.43*a+.37*_)*.084*k:0;o.setXYZ(m++,g+h*F-l*L,b+T,x+c*F-f*L)}}o.needsUpdate=!0,this.geometry.computeVertexNormals()}}function yl(e){const t=new Mt({map:e.texture("/ground/straw.webp"),roughness:.96,normalMap:e.texture("/ground/straw_nor.webp",!0),vertexColors:!0,side:it});return t.normalScale.setScalar(.91),t.onBeforeCompile=o=>ft(o,e,1.3),t}function wl(e,t,o){const s=[],n=[],a=[],i=[],r={},h={p:[],indices:[],col:[]},c=new A1(.58,.404,1.04,2,.079),{position:l,uv:f,normal:d}=c.attributes,u=ot(9941+Math.round(o));function p(g,b,x=1,y=0){const v=H(g,b);v.y=e.ground(v.x,v.z)-.038;const w={...g,heading:g.heading+y,bank:0},z=s.length,M=h.p.length,k=e.course?.box(v,.58,1.04,x*.398,w.heading,"bale",22*x,113*x);e.details.active=k;const C=(_,S,A)=>H(w,_,S,A);for(let _=0;_<x;_++){const S=s.length/3,A=y+(u()-.5)*.084,D=v.x+(u()-.5)*.037,P=v.z+(u()-.5)*.037,F=v.y+.202+_*.394,T=u(),L=u(),j=.81+.32*u(),R=(u()-.5)*.048;Object.assign(w,{heading:g.heading+A,x:D,y:F,z:P});const I=U=>Math.max(0,1-Math.abs(Math.abs(U)-.284)/.073);for(let U=0;U<l.count;U++){const V=l.getX(U),B=l.getY(U),N=l.getZ(U),q=W((V+T)*13+N*4.77,(N+L)*6+B*12)-.5,E=I(N),O=1+q*.12-.061*E,Y=C(V*O,B*O+R*V,-N),$=j*(.96+.21*q+.21*B-.13*E)*(_===0?.81+.91*B:1)*(_<x-1?.89-.4*B:1);s.push(Y.x,Y.y,Y.z);const G=Math.abs(d.getZ(U))>.56;a.push(T+f.getX(U)*(G?.76:1.04),L+.46*f.getY(U)),i.push($*1.03,$,$*.82),n.push(S+U)}for(const U of[-.284,.284]){const V=j>.91?9663044:5917489;for(const B of[-1,1])e.details.beam(C(B*.279,-.143,U),C(B*.279,.143,U),.012,.013,V),e.details.beam(C(B*.279,.144,U),C(B*.228,.195,U),.013,.014,V),e.details.beam(C(B*.279,-.144,U),C(B*.228,-.195,U),.013,.014,V);e.details.beam(C(-.23,.196,U),C(.23,.196,U),.012,.013,V)}for(let U=0;U<123;U++){const V=u()>.5?1:-1,B=u()<.61,N=B?(u()-.5)*.53:V*.254,q=(u()-.5)*.357,E=B?V*.49:(u()-.5)*.93,O=.054+u()**2*.136,Y=C(N,q,E),$=C(N+.12*(u()-.5),q+.116*(u()-.57),E+V*O),G=h.p.length/3,Q=(.48+1.02*u())*j,tt=Z(12817746,Q);h.p.push(...Y,Y.x+.004,Y.y+.005,Y.z,...$),h.col.push(...tt,...tt,...tt.multiplyScalar(1.11)),h.indices.push(G,G+1,G+2)}}Ne(r,k,z,s.length),Ne(h,k,M,h.p.length),e.details.active=null}function m(){c.dispose();const g=new et(dt(s,n,i,a),t);Ee(g,r),g.name="Bound straw",g.castShadow=g.receiveShadow=!0,g.layers.enable(mt),e.put(g,168);const b=new et(dt(h.p,h.indices,h.col),new xt({vertexColors:!0,side:it}));Ee(b,h),b.receiveShadow=!0,e.put(b,33)}return{stack:p,finish:m}}const Ml=(e,t)=>e.edge?Math.max(e.edge(t,-1),e.edge(t,1)):e.width*.5;function kl(e,t,o){const s=Ml(e.track,t),n=[],a=[],i=[],r=o?24:1,h=o?2:1,c=s*2/r,l=o?3:84,f=o?c:.134;for(let p=0;p<r;p++)for(let m=0;m<h;m++){const g=(p+m)%2;for(let b=0;b<=l;b++){const x=(p+b/l)*c-s,y=n.length/3;for(let v=0;v<2;v++){const w=t+f*(m+v-h*.5),z=e.andes?Fi(x):Yo(x,w,s,e.gravel),M=H(e.track.sample(w),x,z+.005);n.push(M.x,M.y,M.z);const k=.54+.35*W(x*8,w*16);a.push(...Z(g?1644820:15328979,k))}b&&i.push(y-2,y,y-1,y-1,y,y+1)}}const d=new xt({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});d.onBeforeCompile=p=>ft(p,e,1.3);const u=new et(dt(n,i,a),d);u.name=o?"Finish line":"Starting line",u.receiveShadow=!0,e.put(u,146)}function zl(e){const{track:t,details:o}=e,{circuit:s}=t,n=vl(e),a=yl(e),i=[],r=(c,l,f=0)=>{const d=H(t.sample(c),l);return d.y=e.ground(d.x,d.z)+f,d},h=(c,l,f=.012)=>e.cables?.run([c,l],f);for(const c of s?[!0]:[!1,!0]){let M=function(k,C,_,S=.735,A=1.35){const D=C*((t.edge?.(k,C)??u(C))+1.398);if(p(k,D))return;const P=t.sample(k),F=r(k,D,A),T=new K(Math.cos(P.heading),0,Math.sin(P.heading)),L=new K(Math.sin(P.heading),0,-Math.cos(P.heading));o.beam(r(k,D,-.13),F,.061,.071,5982262);const j=F.clone().addScaledVector(ao,-S*.5).addScaledVector(L,-.047);o.box(j,S+.036,S+.036,.031,P.heading,4537904);const R=j.clone().addScaledVector(ao,-S*.5).addScaledVector(L,-.02);g.put(_,R.clone().addScaledVector(T,-S*.5),R.clone().addScaledVector(T,S*.5),S,{cols:1,rows:1,plain:!0})};const l=s?0:c?t.length:9,f=t.sample(l),d=[-1,1].map(k=>t.edge?.(l,k)??t.width*.5),u=k=>d[k<0?0:1],p=(k,C)=>{const _=H(t.sample(k),C);return!!e.survey?.traffic?.(_.x,_.z)},m=k=>p(l,k*(u(k)+1.236))||p(l,k*(u(k)+.7))?.48:1.236,g=new bl(e,n,l*.015),b=wl(e,a,l);i.push({cloth:g,s:l});const x=(k,C,_=0)=>H(f,k,C,_),y=k=>u(k)+m(k),v=k=>y(k)-.15,w=4.64,z=1.04;g.put(c?"finish":"start",x(-v(-1),w-z),x(v(1),w-z),z,{cols:91,rows:10,sag:.248,luff:.051,motion:.126});for(const k of[-1,1]){const C=v(k),_=u(k),S=m(k)<1,A=k*y(k),D=k*.035,P=(I,U=0)=>x(A+I*D*.3,I,U);e.course?.post(P(0),.085,4.87,"timber");for(let I=0;I<18;I++){const V=I*.29-.25,B=I<8?I%2?11021601:15261385:I%2?9667185:10194038,N=.153-.0026*I;o.beam(P(V),P(V+.29+.002),N,N,B)}for(const I of[w-z,w]){const U=x(k*C,I);o.box(P(I),.173,.084,.173,f.heading,4471604);for(const V of[-.034,.034])h(P(I,V),U,.021);o.box(P(I-.15),.145,.037,.145,f.heading,3684150)}for(const I of[-1,1]){const U=l+I*2.35,V=A+k*(e.alpine&&k<0?.94:1.524);if(p(U,V))continue;const B=r(U,V,.24);o.beam(r(U,V,-.18),B,.054,.054,8545347),h(P(w-.15,I*.04),B,.015)}const F=e.forest?1.19:1.42,T=e.alpine?1:-1,L=P(w+.19),j=L.clone().add(H({...f,x:0,y:0,z:0,slope:0},T*F*.901,0,.4*F)),R=P(5.96);o.beam(P(4.77),R,.053,.055,10591112),o.box(R,.078,.091,.077,f.heading,13414252),g.put("flag",L,j,F*.635,{fly:!0,cols:26,rows:9,luff:.132,motion:e.alpine?.34:.27,sag:e.forest?.28:.145}),S||(b.stack(t.sample(l-.67),A,2),b.stack(t.sample(l+.57),A,2,k*.037),b.stack(t.sample(l-1.79),A+k*.07,1,k*.064));for(const I of[-1,1]){const U=I<0,V=c?U?-14.2:3.1:U?-22.1:3.3,B=c?U?3:6:U?6:3,N=3.46,q=k*(_+(e.alpine&&k<0?1.93:2.26));let E;for(let O=0;O<=B;O++){const Y=l+V+O*N,$=t.edge?.(Y,k)??_,G=q+k*($-_+.139*Math.sin(O*1.67)+.119*W(Y,k));if(t.edge&&(S||p(Y,G)||p(Y,G+k*.5))){E=null;continue}const Q=1.021+.102*W(Y,1),tt=r(Y,G,Q);o.beam(r(Y,G,-.18),tt,.067,.067,8676426);const st=r(Y,G,.953);if(o.box(st,.077,.064,.071,f.heading,14929323),E){const lt=k>0,nt=lt?st:E,vt=lt?E:st;if(U?c?O===1:O===2||O===4:O===1||O===3){const St=O===1||O===4?"dacia":"route";g.put(St,nt.clone().addScaledVector(ao,-.747),vt.clone().addScaledVector(ao,-.747),.77,{cols:27,rows:5,sag:.065,luff:.024,motion:.046})}else g.put("ribbon",nt,vt,.069,{cols:17,rows:1,sag:.116,luff:.014,motion:.039})}E=st}}}if(!s)if(c)for(const k of[-1,1])M(l-101,k,"warning",.796,1.51),M(l-3.72,k,"stop");else{M(2.42,1,"go",.68,1.25);const k=u(-1),C=r(l-2.85,-k-1.95,.79),_=r(l-2.85,-k-.55,.79);if(C.y=_.y=(C.y+_.y)*.5,!p(l-2.85,-k-1.2)){for(const S of[C,_])o.beam(S.clone().addScaledVector(ao,-1.03),S.clone().addScaledVector(ao,.59),.052,.052,7428157);g.put("club",C,_,.57,{cols:12,rows:3,sag:.016,luff:.014,motion:.024})}}g.bake(),b.finish(),kl(e,c?l:2.21,c)}e.waveFlags=(c,l)=>{for(const f of i){const d=Math.abs(f.s-c);d>170||f.cloth.update(d<48?l:Math.floor(l*15)/15)}}}const ao=new K(0,1,0),Sl=6;function _l(e){Cl(e);for(const[t,o,s]of e.track.closed)Pl(e,t,o,s)}function Cl(e){const{track:t}=e,o=[],s=[],n=[],a=(h,c,l,f)=>{const d=o.length/3;for(const[u,p]of[[0,0],[1,0],[0,1],[1,1]]){const m=h+u*l,g=c+(p-.5)*f,b=H(t.sample(m),g,Fi(g)+.006);o.push(b.x,b.y,b.z),s.push(...Z(15328979,.6+.35*W(g*7,m*9)))}n.push(d,d+1,d+2,d+1,d+3,d+2)};for(let h=0;h<Sl;h++){const{s:c,offset:l}=D1(t,h),f=c+2.55;a(f,l,.14,2.1);for(const d of[-1,1])a(f-1.1,l+d*1.05,1.24,.12)}const i=new xt({vertexColors:!0,side:it,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});i.onBeforeCompile=h=>ft(h,e,1.3);const r=new et(dt(o,n,s),i);r.name="Starting grid",r.receiveShadow=!0,e.put(r,146)}function Pl(e,t,o,s){const{track:n,details:a}=e,i=[];for(let c=t-1;c<=o+1;c+=.5){const l=H(n.sample(c),s*((s<0?n.sample(c).left:n.sample(c).right)+.6));l.y=e.ground(l.x,l.z),i.push(l)}let r=i[0],h=0;for(const c of i.slice(1)){const l=Math.hypot(c.x-r.x,c.z-r.z);if(l<1.7)continue;const f=Math.atan2(c.z-r.z,c.x-r.x),d={x:(c.x+r.x)/2,y:Math.min(c.y,r.y),z:(c.z+r.z)/2},u=h%2?15197402:11740959;a.box([d.x,d.y+.15,d.z],l-.05,.42,.52,f,u),a.box([d.x,d.y+.56,d.z],l-.05,.44,.24,f,u),e.course?.panel(r,c,.9,0,0,"concrete"),r=c,h++}}const Al=new K(0,1,0),Dl=new K,Tn=new me,Tl=new me,No=new K,jn=new K,Wo=new K,go=new K;function Aa(e,t,o,s){const n=t.seam+o*t.span,a=e.track.sample(n),i=t.side*(e.track.width*.5+1.24),r=H(a,i,.66);No.set(Math.sin(a.heading),0,-Math.cos(a.heading));const h=jn.set(Math.cos(a.heading),0,Math.sin(a.heading)).multiplyScalar(t.side),c=r.clone().addScaledVector(h,t.span*.83),l=at(r.y-e.ground(c.x,c.z)-.23,.42,t.span*.92),f=Math.max(0,s-t.at),d=(o>0?1.38:1.55)*(1-Math.exp(-7.3*f)*Math.cos(5.3*f)),u=(Math.asin(l/t.span)+.028)*X(.03,.93,f)+Math.sin(17*f)*.19*Math.exp(-3.2*f),p=new me().setFromAxisAngle(Al,t.side*o*d),m=new me().setFromAxisAngle(No,t.side*u);return{base:r,rotation:p.premultiply(m),age:f}}function jl(e,t,o){const{s,t:n,hand:a}=e;let i=0,r,h=1/0;for(const c of t){const{hit:l}=c;if(!(o<l.at))if(l.open){const f=Math.abs(s-l.seam);f<h&&f<l.span-1e-5&&(h=f,r=c)}else{const f=o-l.at;i=Math.max(i,T1(l,s)*(1-Math.exp(-14*f)*Math.cos(23*f)))}}if(!r&&!i)return!1;if(go.set(0,0,0),Wo.copy(e.centre),No.set(Math.sin(n.heading),0,-Math.cos(n.heading)),jn.set(Math.cos(n.heading),0,Math.sin(n.heading)),r){const c=r.hit,l=h<1e-5?a:Math.sign(s-c.seam),{base:f,rotation:d,age:u}=l>0?r.a:r.b;go.copy(Wo).sub(f).applyQuaternion(d).add(f).sub(Wo);const p=(1-h/c.span)**2*X(0,.41,u),m=c.side*p*(.65+.54*l);Tn.copy(d).multiply(Tl.setFromAxisAngle(No,m)),go.y+=p*(.13*l-.068)}else{const c=t[0].hit.side;go.addScaledVector(jn,i*c),go.y=-i*i*.55,Tn.setFromAxisAngle(No,c*i*1.04)}return!0}function Da(e,t,o){for(const s of e.parts){if(!s)continue;const n=s.g.attributes.position;s.original??=n.array.slice(),n.array.set(s.original)}if(t.length){for(const s of e.rows)if(jl(s,t,o))for(let n=0;n<e.parts.length;n++){const a=e.parts[n];if(!a)continue;const i=a.g.attributes.position.array;for(let r=s.first[n];r<s.last[n];r+=3)Dl.fromArray(a.original,r).sub(Wo).applyQuaternion(Tn).add(Wo).add(go).toArray(i,r)}}for(const s of e.parts)s&&(s.g.attributes.position.needsUpdate=!0,s.g.computeVertexNormals(),s.g.computeBoundingSphere(),t.length||(s.original=null))}function Fl(e,t){let o=null,s=-1/0,n=-1/0,a=[];return(i=[],r=0)=>{if(!(o===i&&(r===s||r>=n&&s>=n))){if(o!==i||r<s){o=i,n=-1/0;const h=new Set(a);a=[];for(const c of t){const l=i.filter(f=>f.side===c.side&&f.start===c.start&&f.station+3*f.step>=c.from&&f.station-3*f.step<=c.to);if(l.length){h.delete(c),c.hits=l,a.push(c);for(const f of l)n=Math.max(n,f.at+1.42)}}for(const c of h)Da(c,[],r),c.hits=null}s=r;for(const h of a){const c=h.hits.map(l=>l.open?{hit:l,a:Aa(e,l,1,r),b:Aa(e,l,-1,r)}:{hit:l});Da(h,c,r)}}}}const Ll=[[88,-151,.59],[80,-155,.72],[75,-153,.86],[12,-127,.96],[4,-123,1],[0,-114,.97],[0,-83,.87],[3,-75,.78],[9,-70,.83],[57,-29,.61],[68,-18,.47],[70,-12,.34],[70,12,.44],[68,18,.59],[57,29,.7],[9,70,.93],[3,75,.94],[0,83,1],[0,114,1],[4,123,1],[12,127,1],[75,153,.98],[80,155,1],[88,151,.9]];function Rl(e){const t=new Mt({map:e.texture("/ground/rusty_metal_04_diff.webp"),roughness:.59,metalness:.61,envMapIntensity:.97,vertexColors:!0,side:it});return t.onBeforeCompile=o=>{ft(o,e,1.35),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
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
      `)},t}function Qs(){return{p:[],uv:[],col:[],idx:[]}}function Js(e,t,o,s,n,a){if(!t.p.length)return;const i=new et(dt(t.p,t.idx,t.col,t.uv),o);return i.name=n,i.castShadow=a,i.receiveShadow=!0,a&&i.layers.enable(mt),e.put(i,s,!1,139),{g:i.geometry}}function Ta(e,t,o,s,n,a,i){const r=e.p.length/3,h=(c,l,f,d)=>{const u=H(t,o+s*c,l+n,f+a);e.p.push(...u),e.uv.push(f+a,l+n),e.col.push(d,.37,0)};h(-.015,0,0,1.33);for(let c=0;c<6;c++)h(-.001,Math.sin(c*rt/6)*i,Math.cos(c*rt/6)*i,.78);for(let c=0;c<6;c++)e.idx.push(r,r+1+c,r+1+(c+1)%6)}function Bl(e,t,o,s,n,a){const i=t.p.length/3;e.box(H(o,s+a*.018,n-.066),.064,.157,.031,o.heading,3619381),e.box(H(o,s,n),.116,.162,.036,o.heading,3158581);for(const[r,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.p.push(...H(o,s+r*.041,n+h*.059,-.023)),t.uv.push(.53+.036*r,.41+.057*h),t.col.push(1,0,a>0?.48:1);t.idx.push(i,i+1,i+2,i,i+2,i+3)}function Ul(e,t,o,s,n,a,i){const{track:r}=e,{count:h,step:c}=F1(t,o),l=s*(r.width*.5+1.24),f=d=>{const u=t+d*c,p=r.sample(u),m=1-X(0,5.47,Math.min(o-u,u-t)),g=.668+.053*(W(u*.27,s)-.5)-.763*m,b=l+s*(m*.116+.034*W(u*.461,s));return{s:u,t:p,edge:b,h:g}};for(let d=0;d<h;d+=32){const u=Qs(),p=Qs(),m=Qs(),g=[],b=new Ns(e);b.bucket=()=>m,m.pos=m.p,m.uv=null;const x=()=>[u.p.length,p.p.length,m.p.length],y=Math.min(h,d+32);let v=-1;for(let z=d;z<y;z++)for(let M=0;M<=2;M++){const k=z*2+M,{s:C,t:_,edge:S,h:A}=f(k/2),D={s:C,t:_,centre:H(_,S,A),hand:M===2?-1:1,first:x()};g.push(D);const P=W(C*.067,s)*.82+.18*W(C*.783,s),F=u.p.length/3;for(const[U,[V,B,N]]of Ll.entries()){const q=H(_,S+s*V*.001,A+B*.001);if(u.p.push(...q),u.uv.push(C*.54,B*62e-5+.467+s*.178),u.col.push(N,P,0),U&&M){const E=F+U,O=v+U;u.idx.push(E-1,E,O-1,O-1,E,O)}}if(v=F,D.last=x(),M===1||M===2&&z+1!==h||A<.12)continue;const T=S+s*.233,L=A+.031,j=H(_,T,0),R=Math.min(A-.38,e.ground(j.x,j.z)-j.y-.14),I=(U,V,B,N,q)=>b.box(H(_,T+s*U,(L+R)*.5,V),B,L-R,N,_.heading,q);I(0,0,.123,.023,5396309),I(0,-.061,.12,.021,7961462),I(0,.061,.118,.016,6514530),b.box(H(_,S+s*.146,A),.123,.186,.157,_.heading,5593171),b.box(H(_,S+s*.06,A),.017,.055,.132,_.heading,9145219),Ta(p,_,S+s*.051,s,A,0,.025);for(const U of[-1,1])for(const V of[-1,1])Ta(p,_,S,s,A+U*.097,V*.067,.022);k%8===4&&A>.54&&Bl(b,u,_,S+s*.058,A+.219,s),D.last=x()}const w=[Js(e,u,n,e.range,"Zinc barrier",!0),Js(e,p,n,47,"Splice bolts",!1),Js(e,m,a,e.range,"Guardrail posts",!0)];i.push({start:t,side:s,from:t+d*c,to:t+y*c,rows:g,parts:w})}}function Il(e){const t=j1(e.track);if(e.alpine&&t.push([-146,-28,-1],[e.track.length+34,e.track.length+153,-1]),e.forest&&t.push([-124,-31,-1],[e.track.length+45,e.track.length+111,1]),!t.length)return;const o=Rl(e),s=new xt({vertexColors:!0,side:it});s.onBeforeCompile=a=>ft(a,e,.64);const n=[];for(const a of t)Ul(e,...a,o,s,n);e.moveRails=Fl(e,n)}const jo="#ca291c",ja="#164e88",Tt="#f5f2e3",as="#141c22",nr=[14,15,2];function Vl(e){function t(o,s,n,a,i,r=as){o.font="900 "+i+"px Arial, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillStyle=r,o.fillText(s,n,a,460)}return Ae(2048,1024,o=>{function s(n,a,i){o.save(),o.translate(n%4*512,Math.floor(n/4)*256),o.fillStyle=a,o.fillRect(0,0,512,256),i(o),o.restore()}for(let n=0;n<2;n++){const{andes:a}=e;s(n,a?"#f0b80e":Tt,i=>{i.fillStyle=a?as:jo,n&&i.transform(-1,0,0,1,512,0),i.beginPath(),i.moveTo(64,0),i.lineTo(260,0),i.lineTo(454,128),i.lineTo(260,256),i.lineTo(64,256),i.lineTo(260,128),i.fill(),i.lineWidth=7,i.strokeStyle="#36372e",i.strokeRect(4,4,504,248)}),s(4+n,a?"#0d6a43":Tt,i=>{i.strokeStyle=a?Tt:as,i.lineWidth=10,i.strokeRect(9,9,494,238);const r=e.id==="bicaz"?["Lacu Roșu","Bicaz-Chei"]:e.id==="dobrogea"?["Tulcea","Agighiol"]:a?e.signs:["Mărișel","Măguri"];t(i,r[n],256,140,Math.min(100,840/r[n].length),a?Tt:as)}),s(6+n,ja,i=>{i.strokeStyle=Tt,i.lineWidth=8,i.strokeRect(10,10,492,236),t(i,n?"Păltiniș":"Bâlea Lac",255,137,94,Tt)})}s(8,"transparent",n=>{n.scale(2,1),n.lineJoin="round",n.fillStyle=Tt,n.strokeStyle=jo,n.lineWidth=20,n.beginPath(),n.moveTo(128,18),n.lineTo(239,227),n.lineTo(17,227),n.closePath(),n.fill(),n.stroke(),t(n,"!",128,157,137)}),s(9,"transparent",n=>{n.scale(2,1),n.fillStyle=Tt,n.strokeStyle=jo,n.lineWidth=22,n.beginPath(),n.arc(128,128,114,0,Math.PI*2),n.fill(),n.stroke(),t(n,"40",128,139,125)}),e.id==="bicaz"&&s(10,ja,n=>{n.strokeStyle=Tt,n.lineWidth=7,n.strokeRect(10,10,492,236),t(n,"Tunel",256,47,51,Tt),t(n,"Lacu Roșu",256,101,46,Tt),t(n,"Cheile Bicazului",256,151,47,Tt),t(n,"Lungime "+(e.gallery[1]-e.gallery[0])+" m",256,209,43,Tt)});for(const[n,a]of nr.entries())s(a,Tt,i=>{i.fillStyle=jo,i.fillRect(0,0,512,78),i.save(),i.scale(2.4,1),t(i,"7C",107,44,68,Tt),t(i,1800+n*50,107,147,83),t(i,"m",107,220,53),i.restore()});for(let n=0;n<2;n++)s(12+n,Tt,a=>{a.fillStyle=jo,a.fillRect(0,0,512,75),a.save(),a.scale(2,1),t(a,"SECTOR",128,43,50,Tt),t(a,String(n+1),128,173,170),a.restore()})},!1)}function ql(e){e.sightLines=[];const t=[],o=[],s=[],n={};let a;function i(h,c,l,f,d,u,p=!0,m=0){const g=H(h,c,l,m),b=u===8||u===9;if(p){e.sightLines.push({x:g.x,z:g.z,heading:h.heading,width:f});const w=H(h,c,l,m+.096),z=e.ground(w.x,w.z);(!a||Math.hypot(a.x-w.x,a.z-w.z)>.02)&&(a=e.course?.post({x:w.x,z:w.z,y:z},.05,g.y-z+d*.5,"sign",19+f*d*5,732)),a&&(a.faceWidth=Math.max(a.faceWidth||0,f),a.h=Math.max(a.h,g.y-z+d*.5)),e.details.active=a,e.details.box([w.x,(g.y+z)*.5-.12,w.z],.065,g.y-z+.35,.065,h.heading,9803922),b||e.details.box(H(h,c,l,m+.036),f,d,.058,h.heading,7567220);for(const M of b?[]:[-1,1])e.details.box(H(h,c,l+d*.36*M,m+.074),f*.87,.034,.022,h.heading,10066840),e.details.box(H(h,c,l+d*.36*M,m-.004),.015,.015,.013,h.heading,10067097)}const x=u%4,y=3-Math.floor(u/4),v=t.length/3;for(const[w,z]of[[0,0],[1,0],[1,1],[0,1]]){const M=(w-.5)*f;t.push(g.x+M*Math.cos(h.heading),g.y+(z-.5)*d,g.z+M*Math.sin(h.heading)),s.push((x+.009+.982*w)*.25,(y+.016+.968*z)*.25)}o.push(v,v+1,v+2,v,v+2,v+3),Ne(n,e.details.active,v*3,t.length),e.details.active=null}function r(){const h=globalThis.document?.createElement?Vl(e.track):null,c=new xt({map:h,side:it,alphaTest:.49});c.onBeforeCompile=f=>ft(f,e,1.9);const l=new et(dt(t,o,null,s),c);Ee(l,n),l.userData.obstacle=!0,l.castShadow=!1,l.receiveShadow=!0,l.layers.enable(Zo),e.group.add(l)}return{put:i,finish:r}}function El(e){const{track:t,forest:o,alpine:s,details:n}=e,a=t.width/2,i=ql(e);if(zl(e),t.circuit&&_l(e),!t.circuit)for(let r=0;r<t.splits.length;r++){const h=t.sample(t.splits[r]);i.put(h,(t.edge?.(h.s,1)??a)+1.04,1.44,.65,.82,12+r)}if(e.andes)return i.finish();if(Il(e),s){if(i.put(t.sample(48),a+1.5,2.04,2.3,.77,6),t.gallery){const r=t.sample(t.gallery[0]-38);i.put(r,a+1.31,1.52,.88,.88,9),i.put(r,a+1.31,2.5,1.03,1.03,8)}for(let r=81;r<t.length;r+=47){if(t.falls&&Math.abs(r-t.falls)<11||t.gallery&&r>t.gallery[0]-1&&r<t.gallery[1]+1)continue;const h=t.sample(r),c=-Xo(r)*(a+.99);n.active=e.course?.post(H(h,c),.046,1.89,"post",6,151),n.box(H(h,c,.84),.067,2,.067,h.heading,12893609),n.box(H(h,c,1.68),.07,.42,.07,h.heading,11741208),n.active=null}for(const[r,h]of nr.entries()){const c=1800+50*r,l=t.points.find(d=>d.y+t.startAltitude>c);if(!l)continue;const f=a+.93;n.active=e.course?.box(H(l,f),.475,.34,.935,l.heading,"stone",140,5e3),n.box(H(l,f,.35),.47,1.12,.33,l.heading,14605256),n.box(H(l,f,.84),.475,.19,.34,l.heading,11415584),i.put(l,f,.55,.457,.76,h,!1,-.181)}}else e.steppe?(i.put(t.sample(48),a+1.77,1.81,2.34,.81,4),i.put(t.sample(2647),a+1.68,1.81,2.47,.85,5)):e.gorge?(i.put(t.sample(54),a+1.67,1.91,2.6,.89,4),i.put(t.sample(278),a+1.53,1.87,2.03,1.32,10),i.put(t.sample(300),a+1.05,1.65,.85,.85,9),i.put(t.sample(2976),a+1.67,1.91,2.6,.89,5)):o?i.put(t.sample(53),a+1.5,1.71,2.3,.77,7):(i.put(t.sample(66),a+1.67,1.91,2.6,.89,4),i.put(t.sample(1680),a+1.67,1.91,2.6,.89,5));for(let r=34-4*(o?34:22);r<t.length+116;r+=o?34:22){if(e.gorge&&(r>235&&r<334||r>1170&&r<2881)||r<34&&r>-31||r>t.length-12&&r<t.length+29||t.falls&&Math.abs(r-t.falls)<13||t.gallery&&r>t.gallery[0]-1&&r<t.gallery[1]+1||t.bridge&&r>t.bridge[0]-6&&r<t.bridge[1]+6)continue;const h=t.sample(r);for(const c of s?[-Xo(r)]:[-1,1]){const l=(a+(o?1.07:.89))*c;if(e.hamlet){const f=H(h,l);if(e.hamlet.clear(f.x,f.z,1.19))continue}n.active=e.course?.post(H(h,l),.077,.864,"post",9,241),n.box(H(h,l,.342),.135,1.05,.094,h.heading,15066327),n.box(H(h,l,.642),.141,.272,.098,h.heading,2435368),n.box(H(h,l,.64,-.054),.08,.099,.022,h.heading,c===1?12920342:14934223),n.active=null}}for(const r of t.notes){if(r.severity>4&&!r.hairpin)continue;const h=r.dir==="left"?1:-1,c=r.hairpin?6:r.severity<3?4:2;for(let l=0;l<c;l++){const f=t.sample(r.s+r.len*(.19+.57*l/(c-1))),d=h*(a+(s?1.35:1.55));i.put(f,d,1.43,.68,.78,h===1?1:0)}r.hairpin&&i.put(t.sample(r.s-32),a+1.13,1.37,.74,.72,8)}i.finish()}const Pe=Object.fromEntries(Object.entries(L1).map(([e,t])=>{if(!vo[e])return[e,t];const o=[...t];return vo[e].names.forEach((s,n)=>o[vo[e].from+n]=s),[e,Array.from(o,s=>s??"")]})),ar=e=>/^(asfalto|destapado|grava$|roca_via|cemento_|losa_)/.test(e),tn=(e,t)=>e*32768+t,Fn=3,Ln=4,Nl=Pe.a.map(e=>ar(e)?2:["anden","patio","i_qanden"].includes(e)?1:e==="prado"?Fn:e==="pasto"?Ln:0),Wl=(e,t)=>e.sheet==="a"?Nl[t]:e.sheet==="b"?1:0;function Ol({meshes:e,route:t},o,s){const n=e.filter(r=>r.tier==="far"&&r.sheet.startsWith("o-")),a=e.filter(r=>r.tier==="far"&&/^l(-|ejos$)/.test(r.sheet)),i=en([...e.filter(r=>r.sheet.startsWith("fondo")),...n],256,()=>32,o,a.length?en(a,1024,()=>64,o,s).height:s,a);return en(e.filter(r=>r.tier==="ground"),32,(r,h)=>t.distance(r*32+16,h*32+16)<66?64:16,o,i.height,n)}function en(e,t,o,s,n,a=[]){const i=new Map;function r(d,u){const p=tn(d,u);let m=i.get(p);if(!m){const g=o(d,u);m={n:g,step:t/g,h:new Float32Array((g+1)**2).fill(NaN),kind:new Uint8Array((g+1)**2)},i.set(p,m)}return m}const h=(d,u,p,m)=>{if(Math.abs(p-m)<.7)return p>m;const g=s(d,u).y;return Math.abs(p-g)<Math.abs(m-g)};for(const d of[...e,...a]){if(d===a[0])for(const b of i.values())b.open=b.h.map(x=>x===x?0:1);const{position:u,index:p,layer:m}=d,g=a.includes(d);for(let b=0;b<p.length;b+=3){const x=p[b]*3,y=p[b+1]*3,v=p[b+2]*3,w=u[x],z=u[x+1],M=u[x+2],k=u[y]-w,C=u[y+1]-z,_=u[y+2]-M,S=u[v]-w,A=u[v+1]-z,D=u[v+2]-M,P=k*D-_*S;if(Math.abs(P)<1e-5||Math.abs(P)<.25*Math.hypot(C*D-_*A,P,k*A-C*S))continue;const F=Wl(d,m[p[b]]),T=w+Math.min(0,k,S),L=w+Math.max(0,k,S),j=M+Math.min(0,_,D),R=M+Math.max(0,_,D);for(let I=Math.floor((T-.001)/t);I<=Math.floor((L+.001)/t);I++)for(let U=Math.floor((j-.001)/t);U<=Math.floor((R+.001)/t);U++){if(g&&!i.has(tn(I,U)))continue;const{n:V,step:B,h:N,kind:q,open:E}=r(I,U),O=Math.max(0,Math.ceil((T-I*t)/B-.001)),Y=Math.min(V,Math.floor((L-I*t)/B+.001)),$=Math.max(0,Math.ceil((j-U*t)/B-.001)),G=Math.min(V,Math.floor((R-U*t)/B+.001));for(let Q=$;Q<=G;Q++)for(let tt=O;tt<=Y;tt++){const st=I*t+tt*B,lt=U*t+Q*B,nt=st-w,vt=lt-M,ut=(nt*D-vt*S)/P,St=(k*vt-_*nt)/P;if(ut<-.002||St<-.002||ut+St>1.002)continue;const yt=z+ut*C+St*A,_t=tt+Q*(V+1);(g?!E[_t]||N[_t]>=yt:N[_t]===N[_t]&&!h(st,lt,yt,N[_t]))||(N[_t]=yt,q[_t]=F)}}}}for(const[d,{n:u,step:p,h:m}]of i){const g=Math.floor(d/32768+.5),b=d-g*32768;let x=[];for(let y=0;y<m.length;y++)m[y]!==m[y]&&x.push(y);for(;x.length&&x.length<m.length;){const y=[];for(const v of x){const w=v%(u+1),z=(v-w)/(u+1);let M=0,k=0;for(const[C,_]of[[-1,0],[1,0],[0,-1],[0,1]]){if(w+C<0||z+_<0||w+C>u||z+_>u)continue;const S=m[v+C+_*(u+1)];S===S&&(M+=S,k++)}k&&y.push([v,M/k])}if(!y.length)break;for(const[v,w]of y)m[v]=w;x=x.filter(v=>m[v]!==m[v])}for(const y of x){const v=y%(u+1);m[y]=n(g*t+v*p,b*t+(y-v)/(u+1)*p)}}const c=(d,u)=>i.get(tn(Math.floor(d/t),Math.floor(u/t)));function l(d,u){const p=c(d,u);if(!p)return n(d,u);const{n:m,step:g,h:b}=p,x=(d-Math.floor(d/t)*t)/g,y=(u-Math.floor(u/t)*t)/g,v=Math.min(m-1,Math.floor(x)),w=Math.min(m-1,Math.floor(y)),z=x-v,M=y-w,k=v+w*(m+1);return(b[k]*(1-z)+b[k+1]*z)*(1-M)+(b[k+m+1]*(1-z)+b[k+m+2]*z)*M}function f(d,u){const p=c(d,u);if(!p)return 0;const{n:m,step:g,kind:b}=p;return b[Math.round((d-Math.floor(d/t)*t)/g)+Math.round((u-Math.floor(u/t)*t)/g)*(m+1)]}return{height:l,kind:f}}let Fa=Promise.resolve();function Gl(e,t,{fetched:o,open:s}){const n=e.map(a=>o(a));for(const a of n)a.catch(()=>{});return Promise.all(n.map((a,i)=>Fa=Fa.catch(()=>{}).then(async()=>{const r=await s(await a);try{t(r,i)}finally{r.close()}})))}const $l={async fetched(e){const t=await fetch(e);if(!t.ok)throw Error("HTTP "+t.status);return t.blob()},open:e=>createImageBitmap(e).catch(async()=>{const t=new Image,o=URL.createObjectURL(e);return t.close=()=>{URL.revokeObjectURL(o),t.src=""},t.src=o,await t.decode(),t})};function Yl(e,t,o){if(!jt||!globalThis.createImageBitmap){const n=new Li(e);t.forEach((a,i)=>n.load(a,r=>o(r,i)));return}if(!t.length)return;const s=t[0];e.itemStart(s),Gl(t.map(n=>e.resolveURL(n)),o,$l).catch(n=>{console.error(n),e.itemError(s)}).finally(()=>e.itemEnd(s))}const qt=512,La=4,is="1.2",Xl=/^(ladrillo|ladrillo_hueco|panete|lad_osc|lad_ocr|concreto)$/;function Hl(e){const t=[...new Set(Object.values(Ri))].length,o=new Bi(new Uint8Array(qt*qt*4*t),qt,qt,t);return o.wrapS=o.wrapT=ne,o.minFilter=ve,o.magFilter=Ot,o.generateMipmaps=!0,new Li(e.loader).load("/circunvalar/pista/relieve.webp",s=>{const n=document.createElement("canvas");n.width=n.height=qt;const a=n.getContext("2d",{willReadFrequently:!0});for(let i=0;i<t;i++)a.drawImage(s,i%La*qt,Math.floor(i/La)*qt,qt,qt,0,0,qt,qt),o.image.data.set(a.getImageData(0,0,qt,qt).data,i*qt*qt*4);o.needsUpdate=!0,o.onUpdate=()=>{o.image.data=null,o.onUpdate=null}}),o}function Kl(e,t){const o=(t??Pe[e].map((s,n)=>n)).map(s=>{const n=Pe[e][s];return Ri[n]??(Xl.test(n)?-1:-2)});for(;o.length%4;)o.push(-2);return o}function Zl(e,t,o){t.facadeRelief??=Hl(t);const s=t.texture("/ground/white_plaster_02_diff.webp");Object.assign(e.uniforms,{relief:{value:t.facadeRelief},grain:{value:s},zenith:{value:new ht(t.climate.sky).multiplyScalar(t.climate.street?.35:1)}});const n=Array.from({length:o.length/4},(a,i)=>`vec4(${o.slice(4*i,4*i+4).map(r=>r.toFixed(1)).join()})`);e.fragmentShader=`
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
        here=${is}*t*t;
        found=textureGrad(relief,vec3(spotUV+inward*here,kind),spanX,spanY).r*${is};
        if(here>=found)break;
        before=here;
      }
      for(int i=0;i<4;i++){
        float mid=(before+here)*.5;
        if(mid>=textureGrad(relief,vec3(spotUV+inward*mid,kind),spanX,spanY).r*${is})here=mid;else before=mid;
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
            dark=max(dark,smoothstep(.01,.06,here-up-textureGrad(relief,vec3(spotUV+outward*up,kind),spanX,spanY).r*${is}));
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
  `)}const Rn={a:["/circunvalar/pista/a0.webp","/circunvalar/pista/a1.webp","/circunvalar/pista/a2.webp"],b:["/circunvalar/pista/b0.webp","/circunvalar/pista/b1.webp"],c:["/circunvalar/pista/c0.webp"],h:["/circunvalar/pista/h0.webp","/circunvalar/pista/h1.webp","/circunvalar/pista/h2.webp"],l:["/circunvalar/pista/luces.webp","/circunvalar/pista/luces1.webp","/circunvalar/pista/luces2.webp","/circunvalar/pista/luces3.webp"]},ir={pintura:"/circunvalar/pista/pintura.webp",senales:"/circunvalar/pista/senales.webp",fondo0:"/circunvalar/pista/fondo0.webp",fondo1:"/circunvalar/pista/fondo1.webp",fondo2:"/circunvalar/pista/fondo2.webp",fondo3:"/circunvalar/pista/fondo3.webp",fondo4:"/circunvalar/pista/fondo4.webp",fondo5:"/circunvalar/pista/fondo5.webp",fondo6:"/circunvalar/pista/fondo6.webp",i_rmural:"/circunvalar/pista/i_rmural.webp",i_rtoreto:"/circunvalar/pista/i_rtoreto.webp",i_rvolqueta:"/circunvalar/pista/i_rvolqueta.webp",estaciones:"/circunvalar/pista/estaciones.webp"},Bn={...Er,...V1,...I1,...U1,...B1,...R1},Ra={a:1024,b:512,c:512,h:512,l:512};for(const e in vo)Rn[e][vo[e].from/{a:16,b:64,c:32}[e]]=vo[e].page;Object.assign(ir,{bordes:"/circunvalar/cerros/bordes.webp",rotulos:"/circunvalar/cerros/rotulos.webp",letreros_n:"/circunvalar/norte/letreros.webp",letreros_c:"/circunvalar/calera/letreros.webp",letreros_s:"/circunvalar/septima/letreros.webp",letreros_y:"/circunvalar/yerbabuena/letreros.webp",letreros_t:"/circunvalar/tocancipa/letreros.webp",castillo_muro:"/circunvalar/yerbabuena/castillo_muro.webp",castillo_det:"/circunvalar/yerbabuena/castillo_det.webp"},Object.fromEntries(Object.entries(Bn).map(([e,[t]])=>[e,t])));function Ql(e,t){const o=Ra[t]/({half:2,quarter:4}[e.textures]??1),s=e.trackLayers?.[t]??Pe[t].map((u,p)=>p),n=s.length,a=t==="c",i=new Uint8Array(o*o*4*n),r=new Bi(i,o,o,n);if(r.colorSpace=Kt,r.wrapS=r.wrapT=ne,r.minFilter=ve,r.magFilter=Ot,r.generateMipmaps=!0,r.anisotropy=8,!globalThis.document?.createElementNS)return r;const h=Ra[t],c=4096/h/(a?2:1),l=c*(4096/h),f=[...new Set(s.map(u=>Math.floor(u/l)))].filter(u=>Rn[t][u]);let d=f.length;return Yl(e.loader,f.map(u=>Rn[t][u]),(u,p)=>{const m=f[p],g=document.createElement("canvas");g.width=o*(a?2:1),g.height=o;const b=g.getContext("2d",{willReadFrequently:!0}),x=h*(a?2:1);b.imageSmoothingQuality="high";for(let y=0;y<l;y++){const v=s.indexOf(m*l+y);if(v<0)continue;b.drawImage(u,y%c*x,Math.floor(y/c)*h,x,h,0,0,g.width,o);const w=b.getImageData(0,0,g.width,o).data,z=v*o*o*4;if(!a)i.set(w,z);else for(let M=0;M<o;M++)for(let k=0;k<o;k++){const C=4*(k+2*o*M),_=z+4*(k+o*M);i[_]=w[C],i[_+1]=w[C+1],i[_+2]=w[C+2],i[_+3]=w[C+4*o]}}g.width=g.height=0,--d===0&&(r.needsUpdate=!0,r.onUpdate=()=>{r.image.data=null,r.onUpdate=null})}),r}const on=["pasto","prado","bosque","tierra","monte","paramo","hojarasca"],rr={near:".3*smoothstep(.6,1.,vFogDepth/edge)",far:`.78*smoothstep(900.,4600.,vFogDepth)*
        (1.-smoothstep(plain,plain+90.,(cameraPosition-vViewPosition*mat3(viewMatrix)).y))`};function Ba(e,t,o){if(o==="far"&&t.survey.horizon){e.uniforms.airReach=Nr(t.climate),e.fragmentShader=Wr+e.fragmentShader.replace("#include <fog_fragment>",`
      #ifdef USE_FOG
        gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,airVeil(vFogDepth));
      #endif`);return}e.uniforms.edge=t.edge,e.uniforms.plain={value:2660-t.survey.datum},e.fragmentShader=`uniform float edge,plain;
`+e.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
    #ifdef USE_FOG
      gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,${rr[o]});
    #endif`)}function Jl(e){e.edge={value:2600};const t={},o=new Map,s=(d,u)=>{const p=Pe[d].indexOf(u);return e.trackLayers?.[d]?e.trackLayers[d].indexOf(p):p},n=Uo(e)?[]:[".3",".9"],a=e.track.settled?-1:s("c","hojarasca_via"),i=on.map(d=>s("a",d)).filter(d=>d>=0);i.length||i.push(-1);const r=d=>t[d]??=Ql(e,d);function h(d,u,p){const m=d==="c",g=r(d),b=new xt({side:m?it:Cn,alphaTest:m?.42:0,...p&&{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}}),x=e.textures==="full"&&!m&&d!=="h"&&Kl(d,e.trackLayers?.[d]),y=d==="a"?e.texture("/ground/leafy_grass_diff.webp"):null,v=d==="a"&&e.survey.cover?on.filter(M=>M!=="tierra").map(M=>s("a",M)).filter(M=>M>=0):[],w=d==="a"&&!e.survey.cover?["pasto","prado"].map(M=>s("a",M)).filter(M=>M>=0):[],z=d==="a"&&e.track.land==="septima"?s("a","anden"):-1;return b.onBeforeCompile=M=>{ft(M,e),Ut(M,e),u&&Ba(M,e,u),M.uniforms.layers={value:g},M.uniforms.sward={value:y},M.vertexShader=`attribute float layer;varying vec3 vPlace;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlace=vec3(uv,layer);`),M.fragmentShader=`precision highp sampler2DArray;uniform sampler2DArray layers;uniform sampler2D sward;varying vec3 vPlace;
`+M.fragmentShader.replace("#include <map_fragment>",`
          float slice=floor(vPlace.z+.5);
          vec4 texel=texture(layers,vec3(vPlace.xy,slice));
          ${d==="a"?`
            // Blades and stones for the ground close to the camera.
            if(slice==${i.map(S=>S.toFixed(1)).join("||slice==")}){
              vec3 spot=cameraPosition-vViewPosition*mat3(viewMatrix);
              float close=1.-smoothstep(9.,46.,length(vViewPosition));
              vec3 blades=texture2D(sward,spot.xz*.37).rgb;
              texel.rgb*=mix(1.,.45+4.4*dot(blades,vec3(.25,.62,.13)),close*${w.length?`(slice==${w.map(S=>S.toFixed(1)).join("||slice==")}?.45:.8)`:".8"});
              texel.rgb*=1.32;
              ${w.length?`
              // The city mows the verges of the avenue: brighter grass, drier in patches.
              if(slice==${w.map(S=>S.toFixed(1)).join("||slice==")}){
                float worn=smoothstep(.7,1.5,texture2D(sward,spot.xz*.021).g/.11);
                texel.rgb*=${e.climate.street?"mix(vec3(1.15,1.3,1.05),vec3(1.2,1.25,1.1),worn)":"mix(vec3(1.38,1.88,.72),vec3(1.95,1.98,.95),worn)"};
              }`:""}
            }`:""}
          ${z>=0?`
            // Pavements of the Séptima: old grey concrete in slabs of a metre, stained by the traffic.
            if(slice==${z.toFixed(1)}){
              texel=texture(layers,vec3(vPlace.xy*.5,slice));
              float stain=texture2D(sward,vPlace.xy*.043).g+texture2D(sward,vPlace.yx*.0117+.37).g;
              texel.rgb=mix(texel.rgb,vec3(dot(texel.rgb,vec3(.3,.59,.11))),.45)*vec3(.7,.67,.61)*clamp(.72+2.*stain,.72,1.12);
            }`:""}
          ${m&&a>=0?`
            // Pine needles swept to the kerb: a dusty brown, not a rust red.
            if(slice==${a.toFixed(1)})texel.rgb=mix(texel.rgb,vec3(dot(texel.rgb,vec3(.3,.59,.11))),.45)*vec3(.88,.86,.84);`:""}
          ${p&&e.track.land==="septima"?`
            // White road paint stays white. Only the yellow keeps its colour.
            texel.rgb*=mix(vec3(1.),vec3(1.5,1.5,1.72),1.-smoothstep(.45,.7,(texel.r-texel.b)/max(.01,texel.r)));`:""}
          diffuseColor*=texel;
          ${m?`
            // Coverage shrinks with every mip level. Keep thin bars solid.
            diffuseColor.a*=1.+.6*smoothstep(12.,70.,length(vViewPosition));`:""}
        `),x&&Zl(M,e,x);const k=d==="a"&&on.filter(S=>S!=="tierra").map(S=>s("a",S)).filter(S=>S>=0),[C,_]=v.length&&!Uo(e)?n:[".5","1.5"];if(k?.length&&ks(M,e,`(${k.map(S=>"slice=="+S.toFixed(1)).join("||")}?${C}:0.)`,_),v.length&&Gs(M,e,v.map(S=>"slice=="+S.toFixed(1)).join("||"),"diffuseColor*=texel;"),v.length&&!Uo(e)&&(M.fragmentShader=M.fragmentShader.replace("#include <normal_fragment_begin>",`
        #include <normal_fragment_begin>
        if(${v.map(S=>"slice=="+S.toFixed(1)).join("||")}){
          vec3 level=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
          normal=level*sign(dot(level,normal)+.0001);
        }`)),v.length&&!e.track.settled){const S=A=>"("+(A.map(D=>s("a",D)).filter(D=>D>=0).map(D=>"slice=="+D.toFixed(1)).join("||")||"false")+")";ra(M,e,S(["tierra","roca","roca_clara"]),S(["pasto","prado","bosque","monte","paramo","hojarasca"]))}},b.customProgramCacheKey=()=>(w.length&&e.climate.street?"mown-night-":w.length?"mown-":"")+"bogota-track-"+(e.track.grazed?"grazed-":e.track.settled?e.track.land==="septima"?"septima-":"settled-":"")+(z>=0?"worn-":"")+(p?"mark-":"")+d+u+(e.survey.horizon?"wide":"")+(d==="a"?i:a)+(x||"")+(x&&e.climate.street?"night":"")+(v.length?"land"+v+(e.track.settled?"":"cut"):""),b.addEventListener("dispose",()=>{g.dispose(),e.facadeRelief?.dispose()}),b}function c(){const d=new Mt({color:1583655,roughness:.16,metalness:0,envMapIntensity:1.6});return d.onBeforeCompile=u=>{u.uniforms.waterClock=e.lampUniforms.rainClock,u.fragmentShader=`uniform float waterClock;
`+u.fragmentShader.replace("#include <normal_fragment_maps>",`
        vec3 spot=cameraPosition-vViewPosition*mat3(viewMatrix);
        float away=length(vViewPosition),calm=1./(1.+away*.006);
        vec2 chop=vec2(sin(spot.x*.9+spot.z*.37+waterClock*1.3)+sin(spot.x*.31-spot.z*.77-waterClock*.8),
          sin(spot.z*1.1-spot.x*.43+waterClock*1.1)+sin(spot.z*.27+spot.x*.69+waterClock*.7));
        normal=normalize((viewMatrix*vec4(chop.x*.022*calm,1.,chop.y*.022*calm,0.)).xyz);`)},d.customProgramCacheKey=()=>"reservoir",d}function l(d,u){const p=e.texture(ir[d]),m=d.startsWith("fondo")||!!Bn[d];p.flipY=!1,p.anisotropy=8;const g=new xt({map:p,side:m?Cn:it}),b=d==="bordes"&&!!e.survey.cover,x=!!Bn[d]&&!!e.survey.cover;m&&!x&&g.color.setScalar(1.75),(d==="senales"||d==="bordes"||d==="rotulos"||d==="estaciones")&&(g.alphaTest=.45),d==="bordes"&&Object.assign(g,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),d.startsWith("i_r")&&Object.assign(g,{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),d==="pintura"&&g.color.setRGB(...e.survey.cover?[1.75,1.62,1.45]:[2.35,2.18,1.95]),d==="pintura"&&Object.assign(g,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});const y=d==="rotulos"||d.startsWith("letreros"),v=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 if(!gl_FrontFacing)diffuseColor.rgb=vec3(.21,.22,.22);`)};return g.onBeforeCompile=w=>{ft(w,e,d==="senales"?1.9:1),Ut(w,e),y&&v(w),x&&Gs(w,e,d.startsWith("o-")?"near":"remote"),b&&Gs(w,e,"vMapUv.y<5./6."),b&&!e.track.settled&&ra(w,e,"(vMapUv.y>=5./6.)","false"),(x||d==="bordes")&&ks(w,e,...n),u&&Ba(w,e,u)},g.customProgramCacheKey=()=>"bogota-plain-"+(e.track.grazed?"grazed-":e.track.settled?e.track.land==="septima"?"septima-":"settled-":"")+(d==="senales")+(y?"plate":"")+(d==="bordes")+u+(b?"fringe"+(e.track.settled?"":"cut"):x?d.startsWith("o-")?"land":"remote":""),g}function f(){const d=new At({uniforms:{layers:{value:r("l")},density:{value:e.scene.fog.density},power:{value:1.15*e.climate.street}},transparent:!0,depthWrite:!1,blending:De,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`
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
        }`});return d.addEventListener("dispose",()=>t.l.dispose()),d}return{asphalt:()=>r("a"),paved:()=>e.survey.cover?[]:["asfalto_uni","asfalto_dual","asfalto_doble","asfalto_lat"].map(d=>s("a",d)).filter(d=>d>=0),hillPaved:()=>!e.survey.cover||Uo(e)?[]:["asfalto_choachi","asfalto_liso","asfalto_gris","losa_calera"].map(d=>s("a",d)).filter(d=>d>=0),loose:()=>["destapado","destapado_pasto","grava","roca_via"].map(d=>s("a",d)).filter(d=>d>=0),of(d,u){const p=d!=="l"&&u in rr?u:"",m=u==="mark",g=d+p+(m?"mark":"");return o.has(g)||o.set(g,d==="l"?f():d==="agua"?c():Pe[d]?h(d,p,m):l(d,p)),o.get(g)}}}const t0={bogota:{fixed:[],added:[[-1496457,-1131703,198156,-27],[-1501596,-1131031,197725,52],[-1494354,-1128387,198507,-97],[-1510668,-1127438,196481,184],[-1487194,-1112157,201749,134],[-1444816,-1111717,211531,49],[-1485618,-1106071,202124,199],[-1481171,-1085728,204299,168],[-1466529,-1004598,221064,-88],[-1465165,-1002975,221272,-51],[-1470059,-971239,224438,116],[-1472192,-969179,224749,74],[-1478229,-962228,225408,99],[-1460281,-885944,237679,-98],[-1414308,-805038,246795,-279],[-1404821,-804053,247634,260],[-1403290,-802117,247863,203],[-1401636,-794666,248758,156],[-754360,-712072,332857,1],[-778797,-701629,330949,26],[-586771,-696525,338007,60],[-611428,-686429,337077,-228],[-613213,-684971,337124,-247],[-624081,-683783,336891,311],[-615481,-683253,337198,-255],[-618059,-681068,337205,-164],[-528947,-643871,333724,130],[-530989,-636749,333223,131],[-486363,-565103,330233,-140],[-474586,-531831,330461,254],[-469883,-528626,330195,271],[-421722,-484182,328603,-228],[-424612,-480522,329105,-204],[-208617,-480057,312137,-23],[8084,-459871,286148,264],[5215,-459746,286597,-254],[4456,-457247,286876,-131],[11234,-456025,285655,230],[6243,-453886,287148,-98],[14104,-452975,285350,226],[15167,-450651,285198,163],[14767,-447934,284829,122],[1136,-446111,287548,-264],[-1263,-444130,287977,-214],[13930,-440912,284383,-151],[-3810,-440510,288292,-216],[14587,-437337,284195,-141],[-9064,-434640,289075,101],[12886,-432184,283827,-203],[-412050,-431514,328095,-256],[12176,-430267,283781,-195],[-387868,-428569,326865,137],[-259518,-428362,318581,-71],[15445,-426791,283395,-5],[20987,-423126,282986,-149],[-386394,-422195,326823,-105],[-269927,-420846,320063,-212],[21539,-420113,282953,-144],[21486,-416706,282868,-164],[21409,-413297,282846,-148],[-382496,-412692,326434,-118],[22204,-410442,282823,-101],[-381385,-410012,326355,-99],[23938,-408341,282773,-89],[25197,-405711,282681,-128],[25897,-403013,282541,-126],[-378855,-400795,326252,194],[26957,-400187,282403,-111],[-377925,-398367,326352,194],[-118011,-397418,307790,-98],[-376994,-395938,326270,194],[30611,-392869,281539,-111],[31154,-388743,281234,-205],[25748,-386790,280986,79],[26276,-384658,280694,-133],[27072,-382824,280455,-116],[-301145,-372034,325748,-239],[48611,-370050,276216,-218],[46874,-368022,276479,-261],[43879,-366793,276688,-284],[51567,-366455,275227,-196],[-330855,-365353,327806,253],[-329021,-363511,327836,220],[39553,-362999,277051,-185],[49195,-361790,274695,-175],[27727,-361064,278660,-188],[37508,-360774,277157,-283],[-327890,-360675,327836,58],[33811,-360651,277331,72],[-320439,-360575,327779,11],[-325217,-360055,327872,277],[49369,-359716,274552,-128],[67235,-359252,269625,-215],[-322387,-359201,327924,309],[27268,-357657,278589,-163],[68458,-356177,268624,-198],[30358,-355505,277652,113],[26901,-354021,278467,-173],[28991,-352576,277819,119],[25917,-351328,278397,-203],[66080,-351004,268372,-141],[29186,-349805,277862,-178],[24674,-348349,278214,217],[61192,-348168,270228,-203],[27425,-347677,278073,-257],[45956,-347566,273911,-117],[47078,-344856,273715,-109],[-72287,-343626,303961,-203],[50169,-342087,273578,-73],[53093,-339799,273348,-98],[-48613,-339640,301465,-217],[-55775,-339561,302189,218],[-51731,-337321,301944,-281],[52591,-335801,272934,-213],[67665,-334928,268276,-159],[56779,-334889,271023,105],[-366812,-334080,330255,123],[50851,-332615,272930,-216],[52427,-328173,271473,-235],[2714,-263272,268092,273],[5692,-262160,267959,269],[12506,-259570,267707,292],[23577,-259422,267279,271],[33100,-242114,266206,-78],[37186,-235624,265789,-94],[38880,-233417,265627,-90],[42722,-225517,265126,199],[45227,-222029,264853,-77],[46396,-217448,264614,-162],[44174,-209577,264377,152],[46384,-202056,264700,191],[43781,-186264,266045,115],[41164,-169720,267205,-181],[39995,-164651,267117,-181],[38975,-161167,266944,-187],[37622,-156479,266800,-198],[36397,-154391,266860,-198],[-425728,-143677,320424,-14],[15130,-123194,268622,95],[10615,-113403,268797,-195],[8250,-110947,268915,112],[7876,-107338,268959,-177],[-11447,-82355,269893,94],[-483025,-43938,312095,65],[-10208,56285,265244,83],[-12194,57710,265628,131],[-539376,65392,300713,-177],[-13343,77893,265880,128],[-14732,80649,265564,104],[-542349,84927,298911,-136],[-17801,93306,264758,-166],[-19272,97874,264753,129],[-20698,99580,264853,150],[-19730,104576,264658,106],[-20064,107962,264627,148],[-542421,109831,297911,131],[-21592,109929,264832,148],[-19657,113419,264396,-120],[-23309,123629,263468,145],[-21816,126587,262069,131],[-549633,153719,298267,94],[-27005,154902,262383,-179],[-550350,156641,298604,-220],[-72480,164700,265440,4],[-61406,167198,264925,-45],[-70665,167456,265198,256],[-57441,173934,265104,238],[-54136,173956,265146,-37],[-50907,174755,265047,-28],[-49578,176827,264918,256],[-560960,186556,298672,104],[-114090,236361,267986,-211],[-574657,239766,291360,51],[-576751,253008,290675,165],[-576493,262534,291566,197],[-577448,267108,292028,84],[-582703,281994,294311,144],[-584391,298632,295570,82],[-134486,305168,264994,104],[-133584,307846,265075,-171],[-594732,317725,296076,148],[-598535,323443,295334,102],[-598953,325547,295436,105],[-600541,333444,295351,-189],[-602202,336263,295088,-133],[-604880,342807,294888,105],[-605156,344798,295080,81],[-605433,349380,295015,-208],[-153700,350968,265488,138],[-607340,352457,295353,-210],[-610970,352938,295401,120],[-608999,354889,295586,-178],[-154634,363026,264397,-183],[-594199,381904,299184,-299],[-599490,382803,298759,29],[-601572,384548,298695,-313],[-566590,409140,302204,195],[-564545,413999,302255,204],[-563405,416290,302216,195],[-171264,416413,260647,73],[-172724,420114,260987,-282],[-561282,421469,301981,194],[-557327,429391,301333,222],[-555727,431778,301107,242],[-534406,432848,299782,-287],[-540617,432939,300223,28],[-537376,433373,299938,-297],[-543246,433549,300356,13],[-552022,434500,300634,274],[-549120,434579,300705,281],[-546730,434942,300514,305],[-527556,435804,299313,-160],[-530723,439928,299151,-248],[-534068,442176,298942,-254],[-537425,442239,298708,61],[-538239,444524,298710,-251],[-544973,451251,297763,155],[-544716,454599,297486,156],[-243875,455452,268030,269],[-246416,455691,268309,-213],[-241946,456414,267882,237],[-542972,460686,297023,226],[-238455,463150,267225,234],[-537802,464706,296594,250],[-235575,465369,266794,282],[-232362,466187,266635,278],[-225603,466677,266680,-20],[-229715,467170,266460,282],[-249562,467206,269030,-183],[-533234,468120,296259,251],[-223424,468827,266172,285],[-251778,469392,269582,134],[-529731,470753,295941,249],[-250894,471739,269398,-191],[-216449,473845,265569,204],[-251791,475477,269619,-161],[-510451,478196,295170,292],[-505714,478212,295155,-61],[-251291,478497,269751,-147],[-502856,482263,295013,-131],[-251366,482384,270112,-177],[-252735,485044,270208,-237],[-254521,487100,270588,-185],[-501966,488812,294913,186],[-254476,490259,270901,-154],[-500809,491152,294594,193],[-254883,495618,270945,-179],[-255240,497495,271394,-116],[-251825,501522,271837,-121],[-251353,505811,272134,-152],[-251396,508063,272288,-165],[-479487,510119,292560,219],[-251684,511942,272493,-172],[-476847,513181,292195,243],[-252472,515607,271985,-225],[-256616,517427,273002,-299],[-457127,517429,291098,-310],[-460166,517864,291275,-297],[-454665,518178,290743,256],[-267769,518570,273831,-3],[-260498,518736,273206,-259],[-272822,519113,274227,26],[-263542,519974,273542,-294],[-266016,520063,273648,306],[-276372,520302,274498,35],[-279035,520474,274719,-5],[-282378,522499,275009,-262],[-275559,522574,274502,-280],[-451191,523409,290629,206],[-284634,524878,275265,-206],[-449707,526149,290513,217],[-429822,528513,288705,217],[-445008,529637,290116,288],[-438519,529705,289605,-274],[-287208,530476,275741,-209],[-409759,532962,286673,290],[-379892,533169,284377,48],[-413131,533694,286446,-282],[-288523,533812,275981,-182],[-406886,534210,286285,281],[-369467,534426,283659,307],[-367395,534813,283591,302],[-424273,535004,288043,-60],[-362809,535195,283223,294],[-404129,535450,286295,284],[-417195,535488,287241,-253],[-357005,535786,282820,308],[-354358,536024,282614,307],[-383471,536140,284720,85],[-352336,536194,282478,311],[-400539,536332,286105,279],[-288279,536751,276226,-120],[-347186,537216,282060,262],[-421624,537321,287768,313],[-396155,537458,285717,281],[-419509,537533,287308,-271],[-345021,539315,281766,188],[-342756,541049,281734,-158],[-289033,541776,277347,169],[-344744,542726,281524,138],[-288717,543946,277026,125],[-345404,545952,281266,127],[-289740,546508,276991,101],[-345719,549867,280991,179],[-291799,550649,277094,-262],[-293996,551695,277203,-292],[-299210,552092,277600,-312],[-345130,552437,280877,220],[-302288,552874,277914,-274],[-304437,554154,277868,-260],[-342382,554431,280470,262],[-340637,555558,280244,268],[-306710,555561,277974,-258],[-337229,556909,280159,273],[-334200,557748,280064,300],[-330982,558534,279508,297],[-312381,558820,278308,-269],[-328138,558976,279367,296],[-323917,559328,279146,300],[-318538,560077,279035,308],[-321579,560125,278778,302]]},calera:{fixed:[[61371,-37964,26902],[61134,-37667,26901],[60873,-37409,26899],[60611,-37152,26895],[60349,-36895,26888],[60080,-36628,26880],[59816,-36372,26873],[59552,-36119,26870],[59289,-35863,26872],[58550,-35209,26897],[54490,-33859,26820],[54845,-33726,26820],[55188,-33597,26819],[55533,-33470,26818],[55889,-33337,26819],[56630,-33266,26834],[56247,-33236,26824]],added:[[1046645,-1039281,295575,-141],[1081492,-1032671,299465,-13],[1078721,-1032200,299369,-9],[1086905,-1031622,299746,-9],[1076298,-1031440,299285,16],[1038462,-1026502,294549,-311],[1034731,-1026184,294120,-284],[1031905,-1024275,293790,-225],[1097126,-1024175,300799,-61],[1099572,-1021295,301075,-94],[1030633,-1020959,293586,-181],[1027954,-1017725,293325,109],[1029225,-1015639,293288,-171],[1026199,-1013668,292984,113],[1023634,-1009634,292571,111],[1021472,-1002930,292403,-226],[1013276,-990481,291074,-237],[1010551,-986318,290631,-213],[1009035,-983767,290393,-188],[1007690,-981423,290188,-220],[998733,-973878,288953,53],[1000854,-972866,289167,-248],[995378,-971237,288577,-264],[988920,-965334,287901,121],[987549,-961647,287709,115],[974751,-951993,286372,42],[971455,-951354,286053,18],[965671,-949977,285621,72],[963294,-947053,285346,94],[959252,-937063,284397,80],[956120,-935078,284040,49],[952741,-929470,283700,149],[952467,-926592,283619,116],[951513,-924670,283538,91],[948154,-917646,283097,-187],[947069,-914545,282974,-196],[942968,-908862,282698,131],[940499,-901257,282074,172],[931928,-879884,281431,-209],[929090,-877381,281600,-272],[924921,-866303,282052,-108],[925838,-862136,282073,-137],[913848,-853405,282904,53],[883707,-822513,284952,112],[882360,-819335,285090,86],[882665,-800524,285019,-154],[881901,-797691,284976,-213],[880025,-795209,284965,-249],[877409,-793203,284974,-260],[874394,-779706,285353,-178],[870254,-770394,285095,-204],[869144,-768173,285010,-213],[867854,-765476,284896,-190],[866535,-762920,284813,-199],[865091,-760502,284790,-201],[862877,-756746,284858,-196],[862560,-737244,284545,-188],[860304,-730705,284715,-160],[854807,-714029,285167,-200],[851311,-703103,285341,-186],[844755,-678962,284716,-173],[838963,-667524,284207,-224],[836977,-664310,284108,-200],[835137,-661221,283971,-200],[833857,-659073,283865,-211],[828795,-654153,283674,105],[820121,-645038,283198,32],[818589,-642641,283072,-305],[814531,-640837,282802,-268],[810169,-635590,282435,-236],[808175,-632761,282399,-221],[806504,-630087,282403,-216],[801992,-622607,282064,-210],[800681,-620268,281900,-197],[799231,-617906,281731,-237],[796300,-613282,281407,-224],[793657,-609116,281045,-195],[791776,-606729,280827,-221],[789163,-603942,280639,-245],[786809,-601483,280545,-224],[784386,-598981,280432,-211],[782498,-596939,280282,-209],[779917,-594129,280002,-232],[773235,-586828,279398,-221],[767727,-580899,279180,-231],[761768,-574529,279235,-223],[759249,-571849,279093,-232],[756713,-569129,278967,-244],[754518,-566829,278902,-242],[748983,-563176,278994,98],[746258,-560005,279181,74],[743259,-556675,279431,83],[714824,-538181,278899,70],[676833,-484602,273851,-147],[677236,-481177,273861,-174],[677348,-476748,273834,-135],[676261,-469224,273639,-182],[673861,-464895,273483,-244],[665785,-456045,273102,-243],[655295,-447604,272334,-291],[649549,-446647,271940,-273],[646158,-444986,271675,-251],[643407,-442602,271466,-213],[641476,-440465,271301,-221],[638766,-435796,271034,-205],[637871,-433205,270956,-198],[636697,-429290,270824,-165],[623200,-390420,269090,110],[582799,-345546,268965,-220],[580775,-342873,268950,-236],[576390,-338614,268754,-250],[-24777,1083222,266648,97],[-46874,1112092,266261,101],[-48124,1114710,266229,113]]},septima:{fixed:[[10748,-104812,25972],[10535,-104633,25969],[10759,-104478,25972],[10256,-104409,25966],[10503,-104289,25966],[9965,-104201,25961],[10101,-103983,25957],[9588,-103914,25953],[9857,-103804,25951],[9305,-103674,25947],[9632,-103640,25946],[9048,-103407,25941],[8813,-103103,25936],[8621,-102785,25930],[8463,-102452,25925],[8335,-102103,25919],[8246,-101724,25911],[8184,-101374,25904],[8129,-101020,25896],[8046,-100675,25887],[7906,-100371,25874],[7695,-100084,25859],[7458,-99797,25842],[7606,-99635,25841],[7221,-99518,25826],[7410,-99399,25827],[6976,-99266,25813],[6740,-99008,25802],[7049,-98947,25805],[6510,-98712,25792],[6801,-98635,25793],[6344,-98504,25784],[6600,-98382,25783],[6063,-98183,25773],[6221,-97954,25766],[5824,-97910,25772],[6047,-97686,25765],[5632,-97664,25776],[5879,-97413,25768],[5446,-97358,25777],[5691,-97087,25768],[5260,-97002,25778],[5512,-96736,25767],[5035,-96519,25780],[5293,-96265,25769],[4865,-96151,25779],[5098,-95846,25768],[4704,-95804,25778],[4963,-95555,25768],[4585,-95544,25777],[4829,-95265,25768],[4430,-95206,25776],[4702,-94990,25767],[4310,-94947,25775],[4180,-94661,25774],[4496,-94538,25767],[4051,-94380,25773],[4377,-94278,25767],[3919,-94096,25773],[4209,-93915,25768],[3734,-93690,25773],[4053,-93578,25768],[3549,-93291,25774],[3856,-93159,25769],[3381,-92928,25776],[3650,-92706,25771],[3259,-92663,25777],[3523,-92431,25772],[3139,-92403,25778],[3370,-92063,25772],[2971,-92008,25777],[3260,-91800,25771],[2777,-91512,25772],[3129,-91490,25768],[3025,-91194,25764],[2637,-91076,25770],[2935,-90901,25761],[2558,-90800,25769],[2856,-90597,25757],[2489,-90522,25767],[2784,-90228,25752],[2412,-90224,25766],[2353,-89943,25765],[2729,-89931,25751],[2649,-89395,25758],[2232,-89308,25762],[2182,-89026,25761],[2596,-88998,25758],[2103,-88571,25758],[2533,-88489,25752],[2488,-88205,25750],[2012,-88141,25753],[2429,-87867,25747],[1906,-87703,25747],[2365,-87534,25743],[1801,-87324,25740],[2270,-87204,25739],[1695,-86981,25734],[2175,-86886,25733],[2070,-86576,25727],[1549,-86547,25728],[1955,-86317,25723],[1425,-86173,25726],[1724,-85921,25720],[1324,-85883,25723],[1643,-85655,25720],[1195,-85511,25728],[1557,-85375,25722],[1460,-85112,25723],[1057,-85079,25736],[1350,-84806,25726],[975,-84805,25741],[1241,-84481,25732],[855,-84430,25747],[1154,-84203,25737],[752,-84121,25751],[609,-83705,25757],[981,-83664,25748],[862,-83330,25755],[445,-83260,25767],[772,-83057,25761],[308,-82842,25777],[685,-82774,25766],[191,-82459,25779],[582,-82455,25770],[37,-82036,25782],[390,-82025,25773],[-89,-81789,25785],[220,-81731,25776],[-241,-81511,25788],[29,-81414,25780],[-411,-81219,25788],[-150,-81130,25781],[-606,-80915,25787],[-326,-80854,25782],[-770,-80663,25786],[-516,-80557,25783],[-937,-80401,25786],[-692,-80280,25782],[-1136,-80078,25785],[-850,-80030,25781],[-1315,-79796,25784],[-1002,-79779,25780],[-1487,-79542,25785],[-1151,-79532,25779],[-1652,-79292,25786],[-1310,-79287,25779],[-1824,-79030,25788],[-1511,-79e3,25780],[-1689,-78723,25781],[-2049,-78691,25789],[-2398,-78284,25787],[-2008,-78279,25780],[-2646,-78081,25785],[-2282,-77998,25778],[-2282,-77998,25778],[-3022,-77803,25781],[-2586,-77762,25774],[-3364,-77561,25778],[-2874,-77555,25771],[-3174,-77348,25770],[-3714,-77315,25777],[-3422,-77181,25772],[-4052,-77033,25780],[-3725,-76944,25773],[-3985,-76597,25774],[-4144,-76172,25775],[-4486,-75970,25789],[-4219,-75846,25781],[-4555,-75678,25792],[-4307,-75440,25786],[-4613,-75383,25795],[-4380,-75103,25791],[-4680,-75036,25799],[-4448,-74790,25794],[-4744,-74715,25802],[-4512,-74457,25798],[-4778,-74406,25805],[-4541,-73992,25802],[-4794,-73950,25808],[-4531,-73715,25805],[-4801,-73641,25811],[-4782,-73342,25814],[-4495,-73293,25811],[-4767,-73011,25822],[-4471,-72877,25821],[-4743,-72649,25833],[-4453,-72551,25832],[-4712,-72284,25846],[-4429,-72174,25845],[-4699,-71992,25858],[-4419,-71870,25855],[-4695,-71673,25872],[-4423,-71467,25871],[-4708,-71356,25888],[-4445,-71148,25886],[-4742,-71045,25905],[-4466,-70868,25898],[-4780,-70727,25918],[-4492,-70491,25912],[-4790,-70405,25929],[-4513,-70150,25924],[-4823,-69874,25948],[-4538,-69658,25942],[-4846,-69595,25956],[-4590,-69272,25952],[-4885,-69171,25961],[-4623,-68944,25955],[-4907,-68889,25960],[-4637,-68586,25953],[-4914,-68575,25959],[-4914,-68261,25956],[-4631,-68229,25946],[-4608,-67808,25932],[-4891,-67753,25940],[-4590,-67529,25921],[-4863,-67198,25916],[-4562,-67185,25906],[-4532,-66826,25891],[-4825,-66807,25899],[-4791,-66371,25887],[-4499,-66356,25878],[-4471,-66070,25875],[-4755,-65891,25882],[-4441,-65736,25871],[-4731,-65452,25877],[-4427,-65391,25868],[-4705,-65051,25876],[-4395,-65020,25867],[-4660,-64642,25876],[-4309,-64462,25867],[-4538,-64139,25874],[-4238,-64118,25867],[-4426,-63739,25868],[-4135,-63707,25864],[-4339,-63406,25861],[-3997,-63183,25851],[-4246,-63035,25853],[-3906,-62899,25846],[-4168,-62711,25850],[-3817,-62527,25845],[-4075,-62361,25848],[-3749,-62220,25841],[-4004,-62046,25845],[-3695,-61880,25836],[-3991,-61551,25841],[-3721,-61393,25834],[-4062,-61167,25840],[-3806,-61037,25838],[-4191,-60740,25843],[-3913,-60694,25846],[-4022,-60344,25858],[-4321,-60327,25856],[-4144,-59947,25873],[-4492,-59771,25877],[-4257,-59557,25887],[-4588,-59379,25890],[-4342,-59112,25891],[-4653,-58960,25894],[-4369,-58799,25887],[-4365,-58466,25882],[-4647,-58395,25883],[-4352,-58180,25877],[-4641,-58015,25877],[-4336,-57860,25871],[-4629,-57669,25874],[-4329,-57546,25866],[-4324,-57260,25864],[-4600,-57230,25872],[-4334,-56875,25863],[-4633,-56797,25872],[-4430,-56494,25863],[-4780,-56430,25872],[-4563,-56205,25861],[-5007,-56085,25869],[-4735,-55928,25858],[-4916,-55691,25854],[-5314,-55644,25865],[-5079,-55464,25852],[-5239,-55228,25852],[-5630,-55134,25866],[-5400,-54963,25853],[-5774,-54883,25868],[-5557,-54661,25854],[-5974,-54458,25867],[-5697,-54356,25855],[-5813,-54101,25854],[-6132,-54090,25859],[-5942,-53819,25849],[-6328,-53713,25846],[-6591,-53367,25833],[-6228,-53354,25828],[-6430,-53125,25817],[-6835,-53097,25822],[-6699,-52837,25808],[-7180,-52690,25814],[-6882,-52623,25804],[-7321,-52443,25815],[-7123,-52177,25803],[-7436,-52114,25816],[-7481,-51812,25815],[-7201,-51785,25805],[-7511,-51490,25815],[-7225,-51388,25805],[-7538,-50905,25812],[-7242,-50880,25808],[-7561,-50615,25815],[-7243,-50580,25810],[-7581,-50339,25821],[-7299,-50203,25816],[-7411,-49813,25826],[-7724,-49768,25839],[-7837,-49493,25852],[-7559,-49418,25842],[-7699,-49127,25860],[-7699,-49127,25860],[-8078,-49042,25879],[-7945,-48724,25887],[-8307,-48716,25901],[-8484,-48470,25917],[-8166,-48398,25907],[-8718,-48096,25938],[-8866,-47758,25944],[-8608,-47676,25930],[-8963,-47328,25936],[-8689,-47315,25929],[-8711,-46911,25920],[-8995,-46734,25915],[-8731,-46539,25907],[-9031,-46319,25899],[-8801,-46053,25889],[-9121,-45837,25878],[-8860,-45762,25877],[-9193,-45539,25867],[-8939,-45385,25862],[-9277,-45239,25858],[-9277,-45239,25858],[-9054,-44919,25850],[-9130,-44632,25843],[-9505,-44474,25843],[-9505,-44474,25843],[-9225,-44346,25836],[-9358,-44023,25832],[-9358,-44023,25832],[-9653,-44021,25844],[-9743,-43753,25847],[-9477,-43693,25835],[-9477,-43693,25835],[-9545,-43386,25840],[-9844,-43242,25858],[-9573,-43031,25851],[-9862,-42882,25869],[-9592,-42712,25861],[-9883,-42515,25879],[-9616,-42306,25869],[-9904,-42151,25883],[-9636,-41953,25870],[-9940,-41719,25877],[-9695,-41376,25857],[-9984,-41336,25866],[-9746,-40996,25847],[-10027,-40966,25858],[-10054,-40666,25856],[-9784,-40637,25844],[-10058,-40360,25858],[-9772,-40282,25846],[-10011,-40039,25858],[-9713,-39962,25846],[-9918,-39647,25855],[-9598,-39508,25844],[-9826,-39292,25855],[-9519,-39206,25846],[-9726,-38912,25860],[-9429,-38873,25852],[-9649,-38603,25866],[-9351,-38536,25860],[-9587,-38272,25874],[-9298,-38076,25868],[-9569,-37863,25878],[-9301,-37521,25866],[-9571,-37512,25875],[-9568,-37152,25870],[-9304,-37074,25860],[-9574,-36859,25867],[-9297,-36652,25859],[-9579,-36498,25868],[-9615,-36127,25871],[-9380,-36049,25866],[-9803,-35799,25878],[-9499,-35786,25870],[-9994,-35600,25886],[-9740,-35467,25878],[-10208,-35391,25898],[-10022,-35179,25889],[-10437,-35169,25910],[-10245,-34971,25900],[-10712,-34903,25921],[-10468,-34747,25911],[-10920,-34641,25922],[-10712,-34459,25917],[-11153,-34218,25918],[-10896,-34115,25912],[-11264,-33879,25914],[-10988,-33804,25905],[-11328,-33574,25916],[-11045,-33347,25908],[-11333,-33021,25926],[-11056,-32907,25916],[-11339,-32721,25928],[-11065,-32467,25916],[-11350,-32248,25925],[-11075,-32050,25913],[-11354,-31841,25921],[-11375,-31566,25920],[-11097,-31545,25911],[-11428,-31277,25919],[-11145,-31264,25911],[-11279,-30888,25910],[-11612,-30812,25918],[-11429,-30511,25908],[-11757,-30459,25919],[-11507,-30258,25909],[-11837,-30096,25922],[-11524,-29926,25913],[-11530,-29645,25916],[-11844,-29527,25927],[-11557,-29231,25920],[-11842,-29174,25930],[-11848,-28881,25932],[-11570,-28768,25921],[-11853,-28568,25933],[-11572,-28368,25922],[-11858,-28247,25934],[-11572,-28055,25923],[-11855,-27967,25934],[-11572,-27666,25925],[-11853,-27647,25935],[-11855,-27320,25936],[-11573,-27288,25928],[-11565,-26928,25929],[-11850,-26807,25936],[-11561,-26553,25928],[-11572,-26266,25928],[-11833,-26259,25934],[-11572,-25970,25927],[-11812,-25965,25932],[-11555,-25660,25927],[-11774,-25619,25931],[-11511,-25363,25929],[-11731,-25215,25931],[-11462,-25021,25933],[-11697,-24898,25933],[-11413,-24699,25937],[-11657,-24539,25938],[-11365,-24391,25938],[-11613,-24198,25943],[-11301,-24095,25937],[-11521,-23873,25942],[-11214,-23832,25933],[-11097,-23575,25929],[-11409,-23572,25938],[-11308,-23297,25933],[-10977,-23265,25924],[-11201,-22995,25926],[-10832,-22757,25912],[-11104,-22725,25920],[-10990,-22392,25909],[-10685,-22260,25896],[-10812,-21868,25890],[-10490,-21716,25873],[-10382,-21444,25860],[-10638,-21377,25868],[-10269,-21159,25851],[-10541,-21107,25858],[-10164,-20892,25845],[-10421,-20761,25850],[-10002,-20490,25839],[-10307,-20426,25844],[-9854,-20109,25835],[-10105,-19902,25840],[-9732,-19756,25835],[-9983,-19613,25840],[-9640,-19469,25837],[-9854,-19307,25842],[-9546,-19118,25843],[-9745,-18989,25848],[-9497,-18840,25848],[-9679,-18662,25855],[-9461,-18547,25853],[-9438,-18226,25856],[-9644,-18199,25860],[-9622,-17859,25857],[-9410,-17842,25852],[-9598,-17507,25849],[-9351,-17477,25843],[-9575,-17147,25839],[-9298,-17090,25832],[-9272,-16751,25821],[-9544,-16723,25827],[-9527,-16430,25818],[-9240,-16332,25809],[-9502,-16038,25809],[-9202,-15773,25795],[-9480,-15751,25803],[-9455,-15432,25797],[-9175,-15394,25787],[-9155,-15115,25782],[-9422,-15006,25790],[-9130,-14803,25777],[-9403,-14607,25785],[-9088,-14461,25773],[-9347,-14197,25781],[-9038,-14167,25771],[-8978,-13867,25769],[-9262,-13838,25778],[-8879,-13484,25767],[-9148,-13416,25776],[-8760,-13153,25767],[-8657,-12887,25767],[-8951,-12862,25776],[-8512,-12569,25768],[-8816,-12560,25775],[-8692,-12295,25775],[-8370,-12267,25770],[-8561,-12010,25776],[-8213,-11935,25774],[-8430,-11725,25779],[-8054,-11590,25779],[-8281,-11425,25782],[-7910,-11282,25783],[-8126,-11143,25786],[-7764,-10975,25787],[-7971,-10884,25788],[-7803,-10641,25790],[-7551,-10576,25792],[-7393,-10310,25800],[-7505,-10226,25800],[-7263,-9992,25808],[-7372,-9938,25808],[-7315,-9620,25817],[-7211,-9489,25819],[-7309,-9263,25823],[-7263,-8900,25829],[-7131,-8532,25830],[-7024,-8260,25826],[-6918,-7963,25821],[-6772,-7645,25817],[-6621,-7318,25812],[-6483,-6992,25807],[-6341,-6661,25803],[-6206,-6328,25800],[-6090,-5967,25799],[-6090,-5966,25799],[-6006,-5584,25795],[-6006,-5584,25795],[-5968,-5279,25792],[-5941,-4961,25791],[-5921,-4665,25791],[-5909,-4351,25791],[-5889,-3987,25792],[-5890,-3606,25793],[-5903,-3294,25797],[-5920,-2973,25801],[-5925,-2653,25803],[-5929,-2052,25803],[-5917,-1690,25796],[-5861,-1334,25785],[-5819,-972,25779],[-5933,15,25772],[-6056,351,25770],[-6270,831,25769],[-6404,1140,25768],[-6535,1452,25768],[-1909,57282,25852]],added:[[72405,-991499,257999,-235],[-48110,-741570,257910,156],[-44573,-730923,258007,-159],[-43916,-716686,258475,-158],[-54695,-554315,258494,86],[-72131,-510888,257912,-145],[-84669,-478964,259114,-223],[-89539,-475560,259260,104],[-113697,-324684,259119,185],[-118723,-266061,259195,159],[-108821,-230290,259036,-153],[-105601,-219705,258695,-133],[-107526,-216270,258643,191],[-91935,-159885,257850,-176],[-57021,-6416,257640,-155],[-64988,17703,257545,-169],[-63299,24015,257481,-104],[-60128,35931,257614,-163],[-61461,39865,257602,-211],[-62794,42442,257608,-193],[-63960,44783,257637,-202],[-66455,49563,257629,-194],[-68914,54275,257673,-206],[-70237,56820,257728,-199],[-71534,59565,257800,-196],[-73035,65007,257924,-160],[-73329,67786,258003,-159],[-73757,70553,258012,-158],[-75810,73342,258102,143],[-74585,78569,258179,-165],[-74747,81229,258209,-149],[-75077,94187,257886,-152],[-74943,96596,257731,-154],[-74587,99305,257597,-146],[-73873,102238,257468,-124],[-69644,114166,257302,-124],[-67717,122991,257363,-137],[-67362,125789,257252,-140],[-66465,132120,257180,-139],[-65824,136468,257128,-139],[-65214,140392,257135,-135],[-63890,144457,257134,-122],[-61745,149123,257188,-115],[-60665,153452,257261,-140],[-58618,161560,257473,-100],[-55578,165959,257706,-101],[-51382,174280,257888,-140],[-51153,177117,258001,-146],[-51929,182634,258160,-187],[-54175,187584,258283,-199],[-54016,200197,258463,-120],[-51079,208775,258374,-123],[-50141,213505,258282,-125],[-49218,218718,258277,-137],[-49228,221635,258245,-152],[-51278,230260,258151,-197],[-52878,235894,257990,-180],[-51869,241953,257732,-84],[-50333,243748,257706,-80],[-46225,247875,257585,-90],[-47079,250173,257617,205],[-43681,255600,257373,-126],[-41880,260655,257293,-90],[-40223,262647,257381,-82],[-36128,267422,257410,-101],[-33868,270477,257418,-93],[-28899,277122,257494,-82],[-20712,289124,257843,-98],[-19232,292259,257861,-113],[-18148,294871,257860,-116],[-17183,297420,257861,-123],[-15859,310626,257742,-188],[-17840,316434,257631,-205],[-18874,318929,257595,-193],[-20994,323539,257526,-195],[-22994,331441,257418,-167],[-23569,334176,257393,-166],[-24201,337108,257344,-173],[-26366,339647,257373,148],[-26325,349868,257348,-159],[-26718,353316,257314,-174],[-27284,362181,257318,-154],[-27940,368188,257373,-159],[-28770,373369,257536,-163],[-33032,390394,257548,-159],[-33264,395172,257477,-157],[-33256,401062,257444,-144],[-33253,407177,257455,-158],[-33267,412768,257450,-157],[-33236,419254,257556,-151],[-33143,423862,257587,-145],[-33302,429961,257480,-156],[-32224,434893,257473,-126],[-29797,440257,257441,-112],[-27996,445232,257423,-123],[-28438,450944,257415,169],[-27566,454999,257381,170],[-25369,458322,257274,-142],[-24510,465465,257250,-141],[-24088,468410,257325,-130],[-23671,471285,257375,-143],[-24555,476560,257538,159],[-20969,489684,257952,-151],[-21473,513484,257647,-176],[-23349,519907,257523,-182],[-24480,524713,257448,-153],[-24475,530635,257431,-144],[-23899,540486,257375,-130],[-22849,543175,257368,-124],[-19990,553824,257697,-156],[-21754,557292,257900,157],[-19263,562368,258030,-147],[-17136,580569,258498,-172],[-19589,583068,258670,151],[-17321,587121,258722,-144],[-16746,594924,259046,-170],[-19230,600466,259259,181],[-15538,606248,259174,-146],[-18418,609383,259053,152],[-15126,611487,258863,-152],[-15008,616570,258579,-182],[-15588,627488,258047,-154],[-15849,630006,257956,-169],[-18755,630407,258061,134],[-17049,636183,257911,-156],[-18579,642443,258009,-162],[-20047,647232,258008,-186],[-22001,653139,258024,-166],[-25036,654043,258153,99],[-22776,655514,258006,-177],[-26526,664240,258062,-216],[-28519,666866,258070,-227],[-32459,671379,258116,-226],[-36597,672345,258252,86],[-34090,673647,258162,-226],[-39210,677114,258231,115],[-37819,681169,258247,-181],[-40949,681650,258244,122],[-38910,684071,258233,-170],[-39852,686852,258231,-185],[-40963,695939,258068,-137],[-41116,698658,258006,-175],[-41296,704405,257936,-146],[-44013,706255,258034,146],[-41205,710268,257820,-176],[-43919,710677,257902,149],[-43783,714665,257806,148],[-42345,721768,257566,-185],[-40209,724347,257472,-144],[-42954,724946,257517,-190],[-44936,726041,257487,134],[-43796,728490,257437,-195],[-40043,735053,257089,-179],[-41972,743211,256997,152],[-43480,764772,256928,-178],[-46400,776240,256935,-206],[-80249,885146,257216,-203],[-72833,953142,256590,-146],[-71480,968462,256703,-133],[-68117,972385,256673,-132]]},yerbabuena:{fixed:[],added:[[506959,107034,256136,156],[508836,109337,256119,-186],[508238,113946,256130,-172],[504758,122722,256032,142],[504222,126181,255917,132],[503748,129466,255811,144],[497049,153839,256313,121],[495113,164529,256519,-182],[489970,170943,256673,132],[488916,173217,256712,104],[485477,180661,256793,123],[486167,184174,256835,-182],[485119,186444,256880,-191],[483697,189528,256955,-209],[473054,201274,257478,75],[475955,201348,257420,-232],[470562,203584,257517,94],[460186,212938,257441,53]]},tocancipa:{fixed:[[103768,-61620,25676],[103648,-61556,25675],[103567,-61267,25678],[102772,-60593,25723],[102617,-60194,25741],[102434,-60051,25746],[102268,-59788,25754],[102089,-59585,25759],[101801,-59328,25764],[102735,-59212,25724],[101500,-59075,25765],[102385,-59027,25732],[101258,-58865,25765],[102043,-58848,25739],[101016,-58654,25765],[100986,-58440,25763],[100748,-58394,25765],[101109,-58264,25752],[100762,-58208,25763],[100503,-58114,25765],[100922,-57991,25752],[100554,-57961,25763],[100281,-57811,25767],[100745,-57727,25752],[100293,-57563,25765],[100097,-57486,25767],[100565,-57477,25754],[100411,-57214,25754],[100399,-56889,25753],[100221,-56491,25754],[100056,-56079,25754],[99281,-55435,25765],[99012,-53379,25750],[98211,-52624,25772],[98094,-52326,25774],[98025,-51771,25778],[97859,-51713,25779],[97740,-51389,25781],[97634,-51067,25782],[97524,-50698,25784],[97420,-50336,25785],[97225,-49593,25786],[97134,-49245,25787],[97037,-48880,25788],[96945,-48543,25790],[96842,-48181,25791],[96736,-47831,25793],[96634,-47530,25793],[96521,-47234,25793],[96391,-46936,25790],[96232,-46609,25783],[96047,-46284,25774],[95842,-45953,25761],[95616,-45628,25748],[96112,-45453,25730],[95293,-45204,25730],[95886,-45134,25722],[95007,-44867,25717],[95632,-44828,25711],[95079,-44745,25717],[94712,-44569,25704],[95368,-44540,25699],[94428,-44312,25693],[95095,-44263,25687],[94139,-44032,25681],[93915,-43800,25671],[93631,-43493,25659],[93293,-43092,25646],[92148,-41387,25632],[91971,-41101,25635],[91793,-40805,25638],[91509,-40342,25644],[91328,-40051,25647],[91139,-39754,25650],[89464,-36810,25660],[89286,-36517,25662],[89417,-36340,25660],[89099,-36209,25663],[89267,-36104,25660],[88910,-35902,25664],[88776,-35326,25662],[88842,-35175,25662],[88294,-35174,25665],[87858,-34505,25664],[87631,-34176,25664],[87408,-33842,25663],[87364,-33519,25663],[87091,-33340,25662],[87487,-33277,25662],[87343,-32792,25661],[87078,-32368,25658],[85661,-31017,25649],[85230,-29656,25636],[84074,-28616,25647],[83886,-28329,25649],[83698,-28029,25651],[83516,-27726,25653],[83341,-27418,25655],[83184,-27119,25656],[83026,-26803,25656],[82868,-26480,25657],[82708,-26158,25657],[80438,-21613,25665],[80217,-21149,25666],[80072,-20849,25667],[80055,-20522,25667],[80404,-20436,25655],[79848,-20427,25667],[79922,-20276,25667],[80126,-20180,25653],[79785,-20016,25666],[80142,-19904,25651],[79970,-19863,25650],[79504,-19764,25666],[79655,-19760,25666],[79843,-19605,25648],[79965,-19545,25648],[79327,-19414,25664],[79720,-19354,25646],[79154,-19072,25663],[79459,-18828,25641],[78976,-18722,25662],[78799,-18372,25662],[78477,-17718,25663],[78986,-17583,25634],[78806,-17231,25633],[78207,-17136,25665],[78624,-16882,25633],[78440,-16535,25633],[78257,-16193,25633],[78069,-15848,25633],[77895,-15526,25634],[77275,-15289,25676],[77728,-15195,25634],[77287,-15007,25677],[77570,-14865,25635],[76927,-14587,25678],[77394,-14484,25636],[76756,-14234,25678],[77219,-14102,25637],[77046,-13732,25638],[75300,-10479,25690],[74690,-7407,25685],[74578,-7086,25683],[74447,-6708,25679],[74318,-6330,25676],[74190,-5951,25672],[74062,-5572,25670],[73083,-4550,25667],[72967,-4210,25667],[71286,2436,25660],[71113,2538,25658],[71183,2763,25658],[70990,2898,25656],[70346,3554,25660],[70881,3576,25657],[70703,3677,25657],[70264,3823,25662],[70753,3948,25659],[70176,4140,25664],[70623,4314,25662],[70092,4467,25668],[70497,4683,25666],[69998,4884,25673],[70393,5044,25670],[69936,5316,25679],[70315,5477,25675],[70030,5697,25685],[69886,5754,25686],[70262,5873,25680],[69980,6128,25693],[69838,6157,25693],[70208,6269,25685],[69905,6560,25702],[69757,6590,25701],[70152,6671,25689],[69790,6982,25710],[69172,8258,25727],[67825,10916,25728],[65406,13341,25751],[65104,13650,25746],[64800,13957,25742],[64501,14256,25739],[64252,14503,25737],[63995,14758,25736],[64601,14882,25727],[64047,15232,25723],[63861,15603,25722],[59688,18572,25765],[60137,18955,25749],[59795,19172,25748],[59443,19370,25746],[59076,19541,25742],[58705,19695,25737],[58342,19836,25730],[56042,20184,25679],[55734,20302,25672],[55806,20421,25672],[55391,20434,25665],[55447,20559,25666],[55041,20566,25660],[55665,20622,25661],[55893,20683,25664],[55095,20691,25660],[54680,20700,25656],[55320,20752,25656],[54743,20822,25657],[54328,20827,25654],[55469,20841,25657],[54983,20878,25652],[53965,20945,25653],[54380,20953,25654],[55106,20977,25653],[54646,21004,25650],[53597,21061,25654],[54012,21074,25653],[54750,21111,25650],[54309,21131,25648],[53649,21188,25654],[53227,21196,25656],[54387,21247,25648],[53972,21257,25648],[53282,21321,25656],[52860,21331,25659],[54027,21382,25648],[52906,21459,25659],[50896,21976,25687],[48865,22464,25717],[48527,22521,25720],[48969,22583,25718],[47840,22625,25723],[47484,22676,25723],[47128,22724,25723],[46772,22767,25723],[46351,22808,25724],[46025,22836,25724],[45699,22862,25725],[45395,22886,25725],[44996,22917,25726],[44517,22955,25726],[33289,22960,25729],[44078,22993,25727],[45597,23007,25725],[43640,23035,25727],[43328,23067,25728],[43027,23100,25728],[32540,23118,25726],[32175,23148,25725],[42446,23163,25729],[31812,23187,25724],[47193,23187,25730],[41881,23227,25730],[46835,23237,25731],[45424,23252,25734],[41563,23266,25730],[46457,23282,25731],[36121,23293,25736],[41174,23314,25731],[46126,23318,25732],[36473,23336,25736],[32037,23342,25730],[45807,23351,25733],[41937,23357,25730],[31741,23382,25730],[45441,23387,25734],[32083,23474,25729],[38824,23505,25735],[30067,23514,25727],[41962,23558,25740],[42806,23616,25738],[29749,23648,25728],[42448,23648,25738],[34977,23661,25734],[42090,23683,25739],[41744,23716,25740],[35621,23722,25736],[41393,23750,25741],[41054,23782,25741],[36289,23792,25737],[29427,23799,25729],[40700,23816,25742],[40349,23847,25742],[36784,23853,25738],[39997,23877,25742],[29417,23957,25728],[29105,23964,25730],[28836,24116,25730],[29071,24137,25729],[29200,24295,25735],[28552,24296,25730],[28773,24317,25729],[29302,24394,25734],[28957,24439,25734],[28263,24490,25729],[29056,24538,25733],[27992,24694,25727],[26585,26330,25706],[26287,26470,25705],[26073,26736,25703],[26209,26784,25703],[26352,26936,25709],[26518,26954,25709],[25847,27014,25702],[26020,27018,25703],[26099,27227,25709],[26276,27231,25709],[25595,27307,25702],[26031,27515,25709],[25127,27812,25704],[25741,27839,25709],[24931,28010,25706],[25449,28149,25710],[24527,28395,25709],[25154,28445,25711],[24521,28585,25711],[24287,28788,25712],[23930,28911,25714],[24590,28970,25715],[23654,29140,25715],[23367,29366,25717],[23078,29577,25718],[22772,29786,25720],[22598,30060,25722],[20368,31166,25733],[20019,31350,25734],[19726,31511,25735],[20680,31512,25735],[19431,31681,25737],[20297,31714,25736],[19921,31908,25737],[19003,31942,25738],[18652,32161,25738],[18325,32366,25738],[18609,32591,25739],[18327,32741,25739],[17512,32861,25737],[17989,32925,25738],[17157,33055,25736],[17694,33085,25737],[16882,33189,25735],[17230,33323,25736],[16541,33357,25735],[16799,33536,25735],[16367,33746,25734],[15095,34072,25735],[15329,34247,25734],[14689,34272,25735],[15049,34385,25734],[14778,34519,25735],[14468,34671,25735],[14174,34815,25735],[13858,34971,25735],[13542,35127,25735],[12757,35210,25735],[13211,35288,25735],[12507,35336,25735],[12257,35462,25734],[12600,35586,25734],[12264,35752,25734],[11920,35923,25734],[11577,36097,25733],[11291,36241,25733],[10269,36467,25734],[10828,36477,25733],[10002,36604,25734],[10465,36662,25733],[9581,36819,25734],[10144,36825,25734],[9839,36981,25734],[9166,37033,25734],[8905,37168,25734],[9247,37284,25734],[8639,37304,25734],[8336,37457,25733],[8906,37461,25733],[8265,37600,25733],[7977,37633,25732],[8582,37634,25733],[2701,37736,25735],[1617,37741,25734],[3130,37796,25736],[2092,37799,25734],[7609,37802,25731],[7845,37805,25732],[8242,37814,25733],[3546,37852,25736],[2521,37858,25735],[3983,37908,25736],[2957,37919,25735],[-3835,37931,25729],[7226,37943,25730],[4400,37960,25736],[7448,37972,25732],[3393,37978,25736],[7884,37981,25732],[4804,38008,25735],[3765,38024,25736],[6806,38037,25730],[5971,38051,25732],[5234,38057,25735],[6373,38065,25731],[4155,38073,25736],[7046,38093,25732],[7595,38102,25732],[5769,38126,25734],[6630,38148,25733],[6192,38157,25733],[-6069,38732,25727],[-6354,38845,25728],[-6293,39079,25728],[-6576,39175,25729],[-6922,39294,25730],[-7268,39417,25732],[-7612,39542,25735],[-9258,40004,25745],[-14809,41960,25761],[-15131,42069,25770],[-14759,42187,25762],[-16269,42473,25810],[-16657,42615,25819],[-16946,42722,25822],[-17602,42962,25823],[-18010,43107,25820],[-18418,43254,25818],[-18374,43344,25818],[-21700,44494,25848],[-21616,44561,25847],[-21907,44675,25856],[-22040,44877,25862],[-24815,46884,25906],[-25029,47122,25895],[-25251,47370,25883],[-25509,47658,25870],[-25778,47955,25858],[-26073,48282,25845],[-26430,48698,25830],[-26738,49065,25816],[-26723,49201,25814],[-26390,49206,25810],[-26565,49305,25806],[-26969,49332,25807],[-26571,49517,25801],[-27117,49654,25799],[-26836,49972,25791],[-30356,52789,25788],[-30908,52912,25793],[-30767,52924,25792],[-31162,53127,25796],[-30750,53130,25791],[-30942,53161,25792],[-31e3,53341,25793],[-31426,53352,25798],[-31695,53582,25800],[-31967,53818,25802],[-32229,54046,25803],[-32502,54279,25803],[-32970,54782,25804],[-33040,55e3,25803],[-35693,55960,25775],[-36165,56125,25765],[-35925,56147,25770],[-36245,56259,25762],[-40317,57254,25682],[-38657,57305,25678],[-39047,57443,25672],[-40856,57509,25687],[-39441,57596,25669],[-39855,57780,25668]],added:[]},norte:{fixed:[],added:[[560280,-767059,263222,-155],[438741,-556889,261234,-302],[311530,-488912,260869,132],[309094,-479002,261153,110],[307317,-471367,261260,137],[306446,-465851,261134,136],[301815,-423793,263019,94],[251291,-406601,263738,-235],[247621,-404063,263656,90],[246236,-398650,263578,-215],[239990,-389168,263339,-233],[220841,-376945,262594,85],[217523,-374577,262521,49],[160201,-353589,260816,-294],[43352,-315543,262419,-39],[-33679,-252697,266522,-159],[-105506,-169057,271180,-184],[-108319,-163429,271290,-241],[-110202,-159466,271368,-238],[-114142,-150586,271570,-183],[-118359,-142401,271808,-185],[-139347,-116465,272875,-244],[-152976,-105575,273924,-215],[-195175,-76397,273843,-244],[-197991,-74497,273583,-266],[-373217,416344,261759,-194],[-386935,444977,262634,129],[-387926,447423,262705,110],[-387007,450262,262705,-175],[-390504,554375,261614,-145],[-519854,1125126,260017,-87],[-394866,1202331,258400,30],[-397335,1203377,258541,59],[-458193,1214765,257161,0],[-534402,1215565,257741,-26],[-466552,1215597,257130,0],[-469537,1215894,257134,20],[-472224,1216161,257147,10],[-490436,1217970,257409,0],[-513311,1220008,257659,20]]}},e0={bogota:[[-4484,-267478,267928,-2034,0],[-4610,-267224,267928,-2034,0],[-4736,-266971,267698,-2034,0],[-2330,-266423,267944,-2003,0],[-2446,-266170,267944,-2003,0],[-2561,-265919,267714,-2003,0],[-3709,-265750,268036,-386,0],[-3485,-265658,268036,-386,0],[-3263,-265568,267806,-386,0],[-3786,-265565,268056,-404,0],[-3558,-265469,268056,-404,0],[-3330,-265373,267827,-404,0],[7327,-262053,267540,-2027,0],[7197,-261787,267540,-2027,0],[7067,-261524,267310,-2027,0],[9312,-261107,267474,-1982,0],[9205,-260863,267474,-1982,0],[9100,-260620,267244,-1982,0],[34410,-152551,266410,2805,0],[34719,-152444,266640,2805,0],[35030,-152336,266640,2805,0],[34128,-151610,266466,2780,0],[34407,-151502,266696,2780,0],[34688,-151395,266696,2780,0],[-20386,94614,264264,3047,0],[-20082,94642,264494,3047,0],[-19777,94670,264494,3047,0],[-18368,94880,264354,-86,0],[-18127,94901,264354,-86,0],[-17888,94922,264124,-86,0],[-20566,96412,264245,3063,0],[-20252,96437,264475,3063,0],[-19935,96462,264475,3063,0],[-18567,96870,264320,-103,0],[-18344,96893,264320,-103,0],[-18123,96916,264090,-103,0],[-51885,174550,264503,1333,0],[-51940,174778,264733,1333,0],[-50142,174925,264410,1372,0],[-51995,175009,264733,1333,0],[-50188,175156,264640,1372,0],[-50235,175389,264640,1372,0],[-52806,175648,264759,-1760,0],[-52851,175881,264759,-1760,0],[-50645,176065,264645,-1770,0],[-52895,176112,264529,-1760,0],[-50693,176301,264645,-1770,0],[-50741,176536,264415,-1770,0],[-118349,237125,267491,2536,0],[-118137,237272,267721,2536,0],[-117923,237420,267721,2536,0],[-117193,238120,267643,-520,0],[-117002,238230,267643,-520,0],[-116812,238339,267413,-520,0],[-118416,240634,267538,-527,0],[-118189,240766,267538,-527,0],[-120130,240835,267342,2812,0],[-117963,240898,267308,-527,0],[-119897,240914,267572,2812,0],[-119661,240994,267572,2812,0],[-133596,303303,264282,2660,0],[-133390,303411,264512,2660,0],[-133182,303520,264512,2660,0],[-132457,304281,264463,-467,0],[-132232,304395,264463,-467,0],[-132009,304508,264234,-467,0],[-134662,305461,264416,2674,0],[-134451,305567,264646,2674,0],[-134239,305673,264646,2674,0],[-133721,306780,264632,-474,0],[-133513,306887,264632,-474,0],[-133308,306993,264402,-474,0],[-142290,320423,265260,2660,0],[-142082,320530,265490,2660,0],[-141873,320639,265490,2660,0],[-141299,321774,265373,-467,0],[-141074,321888,265373,-467,0],[-140851,322002,265143,-467,0],[-143202,322234,265246,2727,0],[-142975,322335,265476,2727,0],[-142745,322436,265476,2727,0],[-142119,323376,265366,-474,0],[-141908,323485,265366,-474,0],[-141698,323594,265136,-474,0],[-163221,383863,262546,3055,0],[-162960,383885,262776,3055,0],[-162698,383907,262776,3055,0],[-161895,384085,262752,-31,0],[-161680,384092,262752,-31,0],[-161467,384099,262522,-31,0],[-161444,387668,262190,39,0],[-161684,387677,262420,39,0],[-161926,387686,262420,39,0],[-162837,387698,262448,-3110,0],[-163124,387708,262448,-3110,0],[-163408,387718,262218,-3110,0],[-168074,413036,259750,2451,0],[-166571,413150,259879,-691,0],[-167910,413172,259980,2451,0],[-167745,413310,259980,2451,0],[-166351,413333,259879,-691,0],[-166132,413514,259649,-691,0],[-169826,414910,259860,2362,0],[-169674,415059,260090,2362,0],[-169521,415210,260090,2362,0],[-169379,415986,260132,-802,0],[-169215,416157,260132,-802,0],[-169051,416327,259902,-802,0],[-199614,488699,259380,538,0],[-199871,488853,259610,538,0],[-200130,489009,259610,538,0],[-200388,494397,259506,-414,0],[-200109,494519,259506,-414,0],[-199831,494641,259276,-414,0]],calera:[],septima:[[99568,-1042191,258975,2183,1],[99773,-1041888,259210,2183,1],[100013,-1041544,259210,2183,1],[97705,-1037998,259095,-930,1],[97923,-1037705,259095,-930,1],[98097,-1037461,258860,-930,1],[31330,-924331,257142,2720,1],[31520,-924239,257377,2720,1],[31787,-924117,257377,2720,1],[32557,-918852,257314,-386,1],[32856,-918729,257314,-386,1],[33083,-918630,257079,-386,1],[22356,-894017,256987,2960,1],[22588,-893969,257222,2960,1],[22896,-893914,257222,2960,1],[25450,-888690,257166,-142,1],[25752,-888647,257166,-142,1],[25974,-888609,256931,-142,1],[14002,-861590,256617,2830,1],[14207,-861518,256852,2830,1],[14490,-861427,256852,2830,1],[16148,-856818,256794,-304,1],[16444,-856724,256794,-304,1],[16665,-856648,256559,-304,1],[3458,-830219,257095,2822,1],[3702,-830132,257330,2822,1],[4016,-830029,257330,2822,1],[5631,-826181,257278,-312,1],[6062,-826043,257278,-312,1],[6447,-825912,257043,-312,1],[-10062,-803275,257218,2547,1],[-9787,-803083,257453,2547,1],[-9460,-802863,257453,2547,1],[-8640,-801159,257408,-566,1],[-8294,-800939,257408,-566,1],[-7997,-800744,257173,-566,1],[-25843,-781483,257215,2239,1],[-25678,-781266,257451,2239,1],[-25466,-780997,257450,2239,1],[-27237,-777263,257329,-1005,1],[-27024,-776931,257329,-1005,1],[-26849,-776645,257094,-1005,1],[-45175,-738346,257398,39,1],[-45481,-738340,257633,39,1],[-45850,-738326,257633,39,1],[-47222,-734500,257724,-3031,1],[-47671,-734451,257724,-3031,1],[-48073,-734414,257489,-3031,1],[-44575,-729984,257539,63,1],[-44880,-729971,257774,63,1],[-45249,-729948,257774,63,1],[-41334,-628329,258100,-2943,1],[-41767,-628240,258100,-2943,1],[-42153,-628167,257865,-2943,1],[-37808,-624402,257799,247,1],[-38094,-624335,258035,247,1],[-38444,-624245,258035,247,1],[-46590,-579233,258121,3142,1],[-45735,-579229,258356,3142,1],[-46186,-579228,258356,3142,1],[-43415,-575364,258260,16,1],[-43104,-575363,258025,16,1],[-43789,-575358,258260,16,1],[-75730,-506971,257501,3047,1],[-75328,-506926,257736,3047,1],[-74880,-506882,257736,3047,1],[-73137,-504300,257718,-103,1],[-72727,-504257,257718,-103,1],[-72372,-504214,257483,-103,1],[-91837,-456458,258069,2927,1],[-91562,-456392,258304,2927,1],[-91218,-456316,258304,2927,1],[-90920,-449542,258104,-239,1],[-90567,-449456,258104,-239,1],[-90280,-449380,257868,-239,1],[-100538,-408989,257930,3015,1],[-100223,-408941,258165,3015,1],[-99845,-408892,258165,3015,1],[-98207,-407653,258038,-79,1],[-97861,-407625,258038,-79,1],[-97585,-407597,257803,-79,1],[-105228,-351153,258496,2323,1],[-104990,-350890,258731,2323,1],[-104710,-350590,258731,2323,1],[-104470,-348294,258673,-746,1],[-104223,-348067,258673,-746,1],[-104033,-347883,258438,-746,1],[-117624,-305013,258547,2763,1],[-117330,-304889,258782,2763,1],[-116976,-304748,258782,2763,1],[-115692,-302031,258698,-55,1],[-115293,-302009,258698,-55,1],[-114953,-301985,258463,-55,1],[-114935,-239234,259020,-2830,1],[-115259,-239129,259020,-2830,1],[-115517,-239052,258785,-2830,1],[-110608,-235447,258646,421,1],[-110901,-235321,258881,421,1],[-111248,-235163,258881,421,1],[-94714,-163621,257761,-3094,1],[-95101,-163603,257761,-3094,1],[-95428,-163593,257526,-3094,1],[-92201,-163146,257445,71,1],[-92468,-163133,257680,71,1],[-92805,-163109,257680,71,1],[-72418,-90550,257857,-3007,2],[-72775,-90503,257857,-3007,2],[-73068,-90471,257621,-3007,2],[-58830,-45668,257505,-3071,2],[-59134,-45646,257505,-3071,2],[-59359,-45636,257270,-3071,2]],yerbabuena:[],tocancipa:[],norte:[]},Ye=30,o0=9e6,Ua=8192,cr=e=>e.id==="lasmonas-bogota",s0=e=>cr(e.track)?e.climate.street:Math.max(e.climate.street,.9);function lr(e,t,o){const{fixed:s,added:n}=t0[e.land||"bogota"],a=h=>t.distance(h.x,h.z)<160,i=[...e.land?[]:E1,...s].map(([h,c,l])=>({x:h/10,z:c/10,y:l/10-o})).filter(a),r=cr(e)?[]:n.map(([h,c,l,f])=>({x:h/100,z:c/100,y:l/100-o,way:f/100})).filter(a);for(const{x:h,z:c,y:l,way:f}of r)i.push({x:h+Math.sin(f)*Oo,z:c+Math.cos(f)*Oo,y:l+ys});return{list:i,arms:r}}const Oo=1.9,ys=.3;function n0(e){const{route:t,datum:o}=e.survey,{list:s,arms:n}=lr(e.track,t,o),a=s0(e);let i=0,r=0,h=0,c=0;s.length&&(i=h=1/0,r=c=-1/0);for(const{x:z,z:M}of s)i=Math.min(i,z),r=Math.max(r,z),h=Math.min(h,M),c=Math.max(c,M);const l=r-i+2*Ye+8,f=c-h+2*Ye+8,d=s.length?Math.max(2,Math.sqrt(l*f/o0),l/Ua,f/Ua):l,u=i-Ye-4,p=h-Ye-4,m=Math.ceil(l/d),g=Math.ceil(f/d),b=new Float32Array(m*g),x=new Float32Array(m*g),y=new Float32Array(m*g);for(const z of s){const M=e.ground(z.x,z.z),k=Math.max(4,Math.min(12,z.y-M)),C=(z.x-u)/d-.5,_=(z.z-p)/d-.5,S=Ye/d;for(let A=Math.max(0,Math.ceil(_-S));A<=Math.min(g-1,_+S);A++)for(let D=Math.max(0,Math.ceil(C-S));D<=Math.min(m-1,C+S);D++){const P=((D-C)**2+(A-_)**2)*d*d,F=1-P/(Ye*Ye);if(F<=0)continue;const T=.85*a*(1+P/(k*k))**-1.5*F,L=D+A*m;b[L]+=T,T>x[L]&&(x[L]=T,y[L]=M)}}const v=new Uint16Array(m*g*2);for(let z=0;z<b.length;z++)v[2*z]=ke.toHalfFloat(b[z]),v[2*z+1]=ke.toHalfFloat(y[z]);const w=e.trackTextures=new xe(v,m,g,q1,te);w.name="Street lighting",w.magFilter=w.minFilter=Ot,w.needsUpdate=!0,e.lampUniforms.streetMap.value=w,e.lampUniforms.streetFrame.value.set(u,p,1/(d*m),1/(d*g)),n.length&&fr(e,n),s.length&&a0(e,s,a)}function fr(e,t){const o=[],s=(h,c,l,f)=>{const d=new Me(l,f,Math.hypot(c[1]-h[1],c[0]-h[0]));d.rotateX(-Math.atan2(c[1]-h[1],c[0]-h[0])),o.push(d.translate(0,(h[1]+c[1])/2,(h[0]+c[0])/2))};s([0,-.15],[Oo-.3,ys],.06,.06),s([Oo-.4,ys+.02],[Oo+.35,ys+.06],.26,.12);const n=N1(o),a=new xt({color:7304307}),i=new Ht(n,a,t.length),r=new zt;t.forEach(({x:h,z:c,y:l,way:f},d)=>i.setMatrixAt(d,r.makeRotationY(f).setPosition(h,l,c))),i.computeBoundingSphere(),i.name="Circunvalar • lanterns",e.put(i,9e3,!0)}function a0(e,t,o){const s=new Gt;s.setAttribute("position",new wt(t.flatMap(i=>[i.x,i.y-.12,i.z]),3)),s.computeBoundingSphere();const n=new At({uniforms:{density:{value:e.scene.fog.density},power:{value:o}},transparent:!0,depthWrite:!1,blending:De,vertexShader:`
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
      }`}),a=new $n(s,n);a.name="Circunvalar • street lamps",a.layers.enable(mt),a.renderOrder=3,e.put(a,9e3,!0)}const i0=.13,Ia=.25,r0=(e,t,o)=>e0[e.land||"bogota"].flatMap(([s,n,a,i,r])=>{const h={x:s/100,z:n/100,y:a/100-o,way:i/1e3,painted:r>0};return r===2?[h,{...h,x:h.x-Math.sin(h.way)*Ia,z:h.z-Math.cos(h.way)*Ia,way:h.way+Math.PI,painted:!1}]:[h]}).filter(s=>t.distance(s.x,s.z)<400);function c0(e){const t=r0(e.track,e.survey.route,e.survey.datum);if(!t.length)return;const o=.02,s=({x:d,y:u,z:p,way:m},g=0)=>[d+Math.sin(m)*o,u+g,p+Math.cos(m)*o],n=new zt,a=(d,u,p,m)=>{const g=new Ht(d,u,p.length);p.forEach(([b,x],y)=>g.setMatrixAt(y,n.makeRotationY(b.way).setPosition(...s(b,x)))),g.computeBoundingSphere(),g.name="Circunvalar • "+m,e.put(g,1200,!0)};a(new Ui(i0,20),new oe({color:new ht(.25,3.2,1.1)}),t.map(d=>[d,0]),"green lights");const i=t.filter(d=>d.painted);if(i.length)for(const[d,u]of[[.32,2891780],[.64,3016710]])a(new Lt(.215,.215),new xt({color:u}),i.map(p=>[p,d]),"unlit lights");const r=new Gt;r.setAttribute("position",new wt(t.flatMap(d=>s(d)),3)),r.setAttribute("facing",new wt(t.flatMap(d=>[Math.sin(d.way),0,Math.cos(d.way)]),3)),r.computeBoundingSphere();const{night:h,street:c}=e.climate,l=new At({uniforms:{density:{value:e.scene.fog.density},power:{value:h?1:c?.8:.45}},transparent:!0,depthWrite:!1,blending:De,vertexShader:`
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
      }`,fragmentShader:`
      varying float vPower;
      void main(){
        float r=2.*length(gl_PointCoord-.5);
        if(r>1.||vPower<.002)discard;
        gl_FragColor=vec4((vec3(.08,1.,.42)*pow(1.-r,2.5)+vec3(.5,1.,.7)*(1.-smoothstep(.08,.3,r)))*vPower,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),f=new $n(r,l);f.name="Circunvalar • traffic lights",f.layers.enable(mt),f.renderOrder=3,e.put(f,1200,!0)}function l0(){const e=[],t=[],o=[],s=[],n=ot(77),a=(l,f,d)=>{const u=e.length/3;l.forEach((p,m)=>{e.push(...p),t.push(...f),o.push(...d[m])}),s.push(u,u+1,u+2,u,u+2,u+3)},i=[.085,.064,.043],r=[.034,.026,.018],h=7;for(let l=0;l<h;l++){const f=2*Math.PI*l/h,d=2*Math.PI*(l+1)/h,u=(f+d)/2,p=(m,g,b)=>[Math.cos(m)*g,b,Math.sin(m)*g];a([p(f,.13,-.12),p(d,.13,-.12),p(d,.115,.58),p(f,.115,.58)],[Math.cos(u),.2,Math.sin(u)],[r,r,i,i])}for(const[l,f,d,u]of[[9,-.45,.46,.52],[11,.15,.52,.57],[10,.65,.5,.6],[7,1.15,.42,.62]])for(let p=0;p<l;p++){const m=2*Math.PI*(p+.5*n())/l+f,g=Math.cos(m),b=Math.sin(m),x=f+.2*(n()-.5),y=.047+.013*n(),v=(_,S,A)=>[g*_-b*S,A,b*_+g*S],w=d*Math.cos(x),z=d*Math.sin(x),M=.85+.3*n(),k=[.31*M,.36*M,.21*M],C=[.13*M,.17*M,.085*M];a([v(.05,-y*.5,u),v(.05,y*.5,u),v(w*.62,y,u+z*.8),v(w*.62,-y,u+z*.8)],[-g*Math.sin(x)*.6,.8,-b*Math.sin(x)*.6],[C,C,k,k]),a([v(w*.62,-y,u+z*.8),v(w*.62,y,u+z*.8),v(w,.004,u+z*.93),v(w,-.004,u+z*.93)],[g*.2,.95,b*.2],[k,k,k,k])}const c=new Gt;return c.setAttribute("position",new wt(e,3)),c.setAttribute("normal",new wt(t,3)),c.setAttribute("color",new wt(o,3)),c.setIndex(s),c}const Va=192;function f0(e){const{rosettes:t,route:o,datum:s,cover:n}=e.survey;if(!t)return;const[a,i,r,h,c]=t,l=new Map;for(let x=0;x<a.length;x++){const y=a[x]/100,v=i[x]/100;if(o.distance(y,v)>150)continue;const w=n?.(y,v);if(w===zs.pasture||w>=zs.potato)continue;const z=Math.floor(y/Va)+":"+Math.floor(v/Va);l.has(z)||l.set(z,[]),l.get(z).push(x)}if(!l.size)return;const f=l0(),d=new xt({vertexColors:!0,side:it});d.onBeforeCompile=x=>{ft(x,e),Ut(x,e)},d.customProgramCacheKey=()=>"frailejones";const u=new zt,p=new me,m=new K(0,1,0),g=new ht,b=ot(1913);for(const x of l.values()){const y=new Ht(f,d,x.length);y.name="Frailejones",x.forEach((v,w)=>{const z=h[v]/100,M=Math.min(1.9,Math.max(c[v]/100,z*.55));u.compose(new K(a[v]/100,r[v]/100+2e3-s,i[v]/100),p.setFromAxisAngle(m,b()*6.28),new K(M,z,M)),y.setMatrixAt(w,u),y.setColorAt(w,g.setScalar(.8+.4*b()))}),y.computeBoundingSphere(),y.castShadow=y.receiveShadow=!0,e.put(y,330,!1,60)}}const h0=new Set(Pe.a.flatMap((e,t)=>ar(e)?[t]:[])),d0={ground:2600,near:2600,detail:330,mark:420,far:9e3,glow:9e3};function u0(e,t){const o=new Gt;return o.setAttribute("position",new Pt(e.position,3)),o.setAttribute("normal",new Pt(e.normal,4,!0)),o.setAttribute("uv",new Pt(e.uv,2)),Pe[e.sheet]&&o.setAttribute("layer",new Pt(e.layer,1)),o.setIndex(new Pt(t??e.index,1)),o.computeBoundingSphere(),o}function p0(e,t,o,s){const{track:n}=e,{position:a,normal:i,uv:r,layer:h,index:c}=t,l=new Map,f=[],d=g=>{const b=a[3*g],x=a[3*g+2],y=e.nearest(b,x);if(y.d>16)return null;let v=y.s,w;for(let z=0;z<2;z++)w=n.sample(v),v+=((b-w.x)*Math.sin(w.heading)-(x-w.z)*Math.cos(w.heading))/Math.max(.6,1-w.curvature*y.lateral);return w=n.sample(v),Math.abs(a[3*g+1]-w.y)>3?null:[(b-w.x)*Math.cos(w.heading)+(x-w.z)*Math.sin(w.heading),v]},u=new Map,p=g=>(u.has(g)||u.set(g,d(g)),u.get(g)),m=(g,b)=>{const x=b?g:-1-g;return l.has(x)||(l.set(x,o.position.length/3),o.position.push(a[3*g],a[3*g+1],a[3*g+2]),o.normal.push(i[4*g]/127,i[4*g+1]/127,i[4*g+2]/127),o.uv.push(...b?u.get(g):[a[3*g]+9e3,a[3*g+2]]),o.pave.push(r[2*g],r[2*g+1],s("a",h[g]))),l.get(x)};for(let g=0;g<c.length;g+=3){const b=[c[g],c[g+1],c[g+2]];if(!h0.has(h[b[0]])){f.push(...b);continue}const x=b.map(p),y=x.every(Boolean)&&Math.max(...x.map(v=>v[1]))-Math.min(...x.map(v=>v[1]))<12;o.index.push(...b.map(v=>m(v,y)))}return f}function m0(e,t){const{survey:o}=e,s=Ol(o,t,o);e.ground=s.height,e.nearest=t,e.farFromRoad=()=>!1,o.paved=(n,a)=>[1,2].includes(s.kind(n,a)),o.traffic=(n,a)=>s.kind(n,a)===2,o.lawn=(n,a)=>{const i=s.kind(n,a);return i===Fn||i===Ln&&!o.cover},o.green=(n,a)=>[0,Fn,Ln].includes(s.kind(n,a))&&o.cover?.(n,a)!==zs.water&&!(o.truck&&Or(o.truck,n,a)),(globalThis.document?.createElementNS||e.drawTrack)&&x0(e)}function g0(e){const t={};for(const{sheet:o,layer:s}of e.survey.meshes)if(Pe[o]&&(e.track.hills||o==="h"||o==="l")){const n=t[o]??=new Set;for(const a of s)n.add(a)}return Object.fromEntries(Object.entries(t).map(([o,s])=>[o,[...s].sort((n,a)=>n-a)]))}function x0(e){e.climate.street||(e.survey.meshes=e.survey.meshes.filter(a=>a.tier!=="glow"));const t=e.trackLayers=g0(e),o=(a,i)=>t[a]?t[a].indexOf(i):i;if(e.climate.street)n0(e);else{const{arms:a}=lr(e.track,e.survey.route,e.survey.datum);a.length&&fr(e,a)}c0(e);const s=Jl(e);e.trackMaterials=s;const n=e.asphalt=new Map;for(const a of e.survey.meshes){const i=a.tier==="ground";let r;if(i&&a.sheet==="a"){const f=a.position,d=Math.floor(f[0]/256)+":"+Math.floor(f[2]/256);n.has(d)||n.set(d,{position:[],normal:[],uv:[],pave:[],index:[]});const u=p0(e,a,n.get(d),o);if(!u.length)continue;r=new a.index.constructor(u)}t[a.sheet]&&(a.layer=a.layer.map(f=>o(a.sheet,f)));const h=new et(u0(a,r),s.of(a.sheet,a.tier));h.name="Circunvalar • "+a.tier+" "+a.sheet;const c=a.tier==="glow",l=c||a.tier==="mark"||a.sheet==="pintura";h.castShadow=!l&&(a.tier==="near"||a.tier==="detail"),h.receiveShadow=!c&&a.tier!=="far",l&&(h.renderOrder=1),a.tier!=="detail"&&a.tier!=="mark"&&h.layers.enable(mt),e.put(h,d0[a.tier],a.tier!=="detail"&&a.tier!=="mark",a.tier==="near"?500:1/0,a.tier==="near")}Gr(e),$r(e),Yr(e),f0(e),e.survey.meshes=null}function v0(e,t,o){const s=Z(16777215,.95);for(const{position:n,normal:a,uv:i,pave:r,index:h}of e.asphalt?.values()??[]){if(!h.length)continue;const c=new Gt,l=n.length/3,f=(u,p,m)=>c.setAttribute(u,new wt(p,m));f("position",n,3),f("normal",a,3),f("uv",i,2),f("pave",r,3),f("color",new Float32Array(l*3).map((u,p)=>[s.r,s.g,s.b][p%3]),3),f("bed",new Float32Array(l*3).map((u,p)=>[0,.43,9][p%3]),3),f("damage",new Float32Array(l*3),3),o&&f("grade",Array.from({length:l*2},(u,p)=>-a[3*(p>>1)+(p&1?2:0)]),2),c.setIndex(h),c.computeBoundingSphere();const d=new et(c,t);d.name="Road surface",d.receiveShadow=!0,e.put(d,2600,!0)}e.asphalt=null}function b0(e){const{walls:t,datum:o}=e.survey,{course:s,track:n}=e,a=1+e.survey.stageIndex,[i,r,h,c,l,f,d,u]=t,{route:p}=e.survey;for(let m=0;m<i.length;m++){if(u[m]&&u[m]!==a)continue;const g=l[m]/100+2e3-o,b=(f[m]-l[m])/100,x={x:i[m]/100,y:g,z:r[m]/100},y={x:h[m]/100,y:g,z:c[m]/100},v=d[m]===3;p.distance(x.x,x.z)>70||(v?s.post(x,Math.max(.04,y.x),b,"steel"):s.panel(x,y,b,0,0,["concrete","steel","stone",,"wood"][d[m]]))}Xr(e)}function y0(e,t,o,s){const{trees:n,route:a,hills:i,cover:r}=e.survey,[h,c,,l,f,d]=n;for(let u=0;u<h.length;u++){const p=h[u]*.1,m=c[u]*.1,g=Math.abs(l[u])*.05,b=d[u];if(a.distance(p,m)>(b>31?42:260)||i&&Mi(i,p,m,e.ground(p,m)+g)||r&&r(p,m)>=zs.potato)continue;const x=b>31?-1:b%16>>2,y=b%4,v=o(),w=x===2,z=b>31?v<.5?14:7:w?y<2?0:y<3?1:2:x===3?11:[4,6,12,4][(y+x)%4],M=.6*s(p*.031,m*.037)+.4*o(),k=w?4873541:b>31?M>.6?7307320:5926963:M>.68?7437895:M>.5?5991741:M>.33?4808247:5465930;t({x:p,z:m,surveyed:b<32,gone:l[u]<=0},z,g,f[u]*.05*(.9+.2*o()),Z(k,.72+.56*o()))}if(r){Hr(e,t),e.herd=Kr(e);for(const{x:u,y:p,z:m,size:g}of e.herd)e.course.post({x:u,y:p,z:m},.55*g,1.4*g,"tree")}}const Fs=6371624,Yt=8613972,Go=9453869,wo=7624266,Ce=2703175,pe=5321765,Ue=6636846,Ve=8478790,Ls=3678489,ws=5856083,ta=2565665,qe=5058595,ea=6906454,w0=4678247,hr=14802887,M0=[14012335,13356223,13942947,12175300,15261646,12437414];function Jo(e,t){const o=(i,r,h)=>new K(t.x+t.cos*i-t.sin*h,t.y+r,t.z+t.sin*i+t.cos*h),s=(i,r,h,c,l,f,d)=>e.box(o(i,r,h),c,l,f,t.heading,d);function n(i,r,h,c,l){e.beam(o(...i),o(...r),h,c,l)}function a(i,r,h,c,l){e.face(o(...i),o(...r),o(...h),c?o(...c):null,l)}return{at:o,box:s,beam:n,face:a}}function dr(e,t,o,s){const{face:n,beam:a,box:i}=t,{a:r,b:h,h:c,rise:l,hip:f}=e,d=o===Yt,u=r+(d?.71:.58),p=-h-.58,m=h+.62+s,g=u-f,b=c+l,x=s*.34,y=[-g,b,x],v=[g,b,x];for(const w of[p,m]){const z=[-u,c,w],M=[u,c,w];n(z,M,v,y,o),a(z,M,.17,d?.33:.15,d?Yt:pe),e.barn||(i(0,c+.025,w+Math.sign(w)*.109,2*u+.15,.086,.128,ws),i(0,c-.097,w-Math.sign(w)*.04,u*2,.056,.073,Ls));const k=Math.floor(2*u/.64);for(let C=0;C<k;C++){const _=u*((C+.5)*2/k-1),S=w-Math.sign(w)*.14,A=.53;a([_,c-.11,S],[_,c-.11+A*l/Math.abs(w-x),S-Math.sign(w)*A],.086,.096,qe)}}for(const w of[-1,1]){const z=[u*w,c,p],M=[u*w,c,m],k=[g*w,b,x];if(n(z,M,k,null,o),a(z,M,.155,.187,pe),a(z,k,d?.19:.126,.112,d?Yt:qe),a(M,k,d?.19:.126,.112,d?Yt:qe),f<1.04){const C=x+(e.seed-.5)*.8,_=u-f*.28;i(w*_,c+.74,C,.14,.95,.76,Ls),i(w*(_+.08),c+.74,C,.045,.72,.54,1381652);for(const S of[-.15,0,.15])i(w*(_+.11),c+.74,C+S,.035,.78,.056,Ve)}}if(i(0,c-.044,(p+m)/2,u*2-.07,.09,m-p-.08,pe),i(0,b+.036,x,2*g+.23,d?.31:.138,d?.42:.204,d?Yt:o),d)for(let w=-Math.floor(g);w<=Math.floor(g);w++)a([w,b+.22,x+.06],[w,b-.55,x-.46],.054,.058,Ve),a([w,b+.24,x-.06],[w,b-.53,x+.46],.054,.058,Ve)}function k0(e,t,o){const{box:s}=e;return function(a,i,r,h,c,l=!1){const f=a===0||a===2,d=a===2||a===-1?-1:1,u=(b,x,y,v,w,z,M)=>f?s(i+b,r+x,d*(t.b+y),v,w,z,M):s(d*(t.a+y),r+x,i+b,z,w,v,M),p=h*.5,m=c*.5;u(0,0,.046,h+.18,c+.174,.124,o),u(0,0,.117,h+.03,c+.044,.048,3156512),u(0,0,.143,h-.086,c-.09,.019,Ce);const g=t.kind==="timber"?12561798:hr;for(const b of[-1,1])u(0,b*m,.158,h+.12,.071,.074,g),u(b*p,0,.158,.068,c+.046,.074,g);if(u(0,.145*c,.157,h,.05,.058,g),u(0,0,.169,.054,c,.071,g),h>1.41)for(const b of[-1,1])u(b*p*.49,0,.151,.04,c,.044,g);if(u(0,-m-.079,.138,h+.32,.105,.311,12433056),u(0,m+.12,.108,h+.29,.091,.18,o),!!l)for(const b of[-1,1]){const x=b*(p+.136+h*.163);u(x,0,.069,h*.32,c+.112,.069,o);for(const y of[-m*.69,m*.69])u(x,y,.115,h*.31,.076,.034,4668717),u(x-b*h*.096,y,.143,.149,.04,.027,ta)}}}function z0(e,t,o,s,n){const{box:a,beam:i}=t,r=e.a+.06,h=e.b+s-.06,c=e.h-.076,l=e.kind==="glazed";a(0,n*.5-.225,e.b+s*.5,2*r,n+.45,s+.19,ea),a(0,n+.028,e.b+s*.5,2*r+.11,.108,s+.19,Ve),a(0,c-.113,h,2*r+.32,.202,.187,pe);for(const f of[-1,1]){const d=[.85,r*.57,r-.092];for(const g of d){const b=f*g;a(b,(c+n)*.5,h,.137,c-n,.134,o);for(const x of[.18,.29,c-n-.28])a(b,c-x,h,.212,.099,.206,o);if(!l)for(const x of[-1,1])Math.abs(b+x*.49)>r+.05||i([b,c-.714,h],[b+x*.552,c-.125,h],.085,.102,Ue)}const u=r-.86,p=f*(r+.85)*.5;a(p,n+.955,h,u,.092,.146,o),a(p,n+.16,h,u,.093,.127,pe);const m=Math.floor(u/.154);for(let g=0;g<m;g++){const b=f*(.85+u*(g+.5)/m);a(b,n+.557,h,.107,.743,.048,g%7?o:pe),l||a(b,n+.614,h+.014,.137,.157,.046,o)}if(a(r*f,n+.971,e.b+s/2,.132,.122,s,Ue),l){const g=c-n-1.08;a(p,n+1+g*.5,h-.089,u,g,.069,Ce);const b=Math.ceil(u/.61);for(let x=1;x<b;x++)a(f*(.85+x*u/b),n+1+g*.5,h-.024,.053,g,.063,o);a(p,c-.63,h-.021,u,.058,.068,hr),a(f*r,n+1+g*.5,e.b+s*.5,.073,g,s,Ce)}}}function S0(e,t){const{box:o}=t,s=e.h+e.rise+.49,n=e.a*(e.seed>.47?-.47:.38),a=-.82;o(n,s-1.46,a,.6,2.92,.56,10585459),o(n,s-.16,a,.72,.146,.676,7879715),o(n,s+.011,a,.643,.19,.61,8472371),o(n,s+.153,a,.81,.091,.753,3944489),o(n,s+.219,a,.372,.099,.366,2432537),e.chimney=t.at(n,s+.24,a)}function _0(e,t){const{a:o,b:s,h:n,seed:a,kind:i}=e,{box:r,beam:h}=t,c=i==="timber"||i==="gallery"&&a<.52,l=c?pe:M0[Math.min(5,Math.floor(a*6))],f=c?a<.27?Yt:6249043:i==="dairy"||a<.38?Go:wo,d=i==="glazed"?w0:c?Ve:a>.6?4548181:a>.27?6566697:3690309,u=["glazed","gallery","timber"].includes(i)?1.37:0,p=.41+a*.29;if(r(0,p*.5-.54,0,2*o+.18,p+1.08,2*s+.18,ea),r(0,(n+p)/2,0,2*o,n-p,2*s,l),r(0,p+.072,0,2*o+.13,.116,2*s+.13,c?Ls:10128762),r(0,n-.16,0,2*o+.18,.135,2*s+.15,c?Ue:14275517),c)for(const g of[-1,1])for(const b of[-1,1])for(let x=p+.093,y=0;x<n;x+=.205,y++){const v=(y&1)===1;r(g*o,x,b*s,v?.33:.195,.19,v?.195:.34,y%3?Ue:qe)}dr(e,t,f,u),S0(e,t);const m=k0(t,e,d);for(const g of[-1,1]){const b=i==="lime"||i==="glazed",x=p+(c?1.38:1.42),y=b?1.36:1.22,v=c?.96:b?1.57:1.23;if(m(0,g*o*.59,x,v,y,!u||i==="gallery"),m(2,g*o*.59,x,v*.91,y,!1),i!=="timber"&&i!=="dairy")for(const z of[-1,1])m(g,z*s*.437,x,v*.84,y,i==="lime");else m(g,0,x,v,y,!0);r(g*(o+.15),(n-.09)/2,s-.18,.098,n-.09,.106,ws),h([g*(o+.15),n-.37,s-.18],[g*(o+.15),n-.03,s+.56],.09,.092,ws),h([g*(o+.15),.198,s-.18],[g*(o+.15),.064,s+.16],.102,.1,ws)}if(r(0,p+1.079,s+.051,1.31,2.23,.126,d),r(0,p+1.038,s+.126,1.04,2.08,.109,Fs),r(0,p+1.582,s+.191,.768,.656,.049,Ce),r(0,p+1.582,s+.224,.059,.663,.048,d),r(.364,p+.981,s+.244,.157,.042,.062,ta),u)z0(e,t,d,u,p);else{const g=p+2.32;h([-1.12,g+.33,s],[1.12,g+.33,s],.16,.124,pe),t.face([-1.21,g,s+.96],[1.21,g,s+.96],[1.21,g+.39,s],[-1.21,g+.39,s],f);for(const b of[-1,1])h([b*.92,g-.48,s],[b*.92,g,s+.88],.083,.095,qe)}for(let g=0;g<3;g++){const b=p*(3-g)/3;r(0,(b-.18)*.5,s+u+.297*g+.192,1.63+g*.13,b+.18,.398,7696225)}}function C0(e,t){const{a:o,b:s,h:n,kind:a}=e,{box:i,beam:r}=t,h=a==="loft",c=h||e.seed<.19,l=e.seed>.48?6570545:pe;i(0,-.52,0,2*o+.13,1.41,2*s+.13,ea),i(0,n/2+.065,0,2*o,n-.13,2*s,l),dr(e,t,c?Yt:e.seed>.64?5853257:wo,0);const f=h?.94:1.66,d=n-.32;i(0,d*.5+.115,s+.049,f*2+.24,d,.124,Ls);for(const u of[-1,1]){const p=u*f*.5;i(p,d*.5+.119,s+.116,f-.036,d-.13,.094,Fs),r([u*.084,.31,s+.2],[u*(f-.12),d-.19,s+.2],.085,.117,Ve);for(const m of[.44,d-.29])i(p,m,s+.199,f-.09,.129,.054,Ue),i(u*f*.81,m,s+.261,f*.43,.049,.048,ta);i(u*(f+.102),n*.5,s+.104,.216,n,.231,pe);for(const m of[-s,-s*.52,0,s*.52,s])i(u*o,n*.5,m,.199,n,.219,Ue);if(r([u*(o+.085),.32,-s+.08],[u*(o+.085),n-.17,-.14],.11,.12,qe),r([u*(o+.085),.32,s-.08],[u*(o+.085),n-.17,.14],.116,.13,qe),!h){const m=(o+f)*.5;i(u*m,1.83,s+.069,1.16,.736,.094,Ue),i(u*m,1.83,s+.135,.98,.568,.064,1513493);for(const g of[-.24,0,.24])i(u*m+g,1.83,s+.198,.047,.571,.093,Ve);a==="stable"&&(i(u*(o-1.1),1.25,s+.122,1.386,2.32,.142,Fs),i(u*(o-1.1),1.36,s+.231,1.44,.119,.119,Ve),i(u*o,n*.5,s+.05,.24,n,.21,qe))}}i(0,n-.17,s+.112,f*2+.54,.257,.244,Ue)}function P0(e,t){const o=Jo(e.details,t);t.barn?C0(t,o):_0(t,o)}function A0(e,t,o,s,n,a){const{a:i,b:r,y:h,heading:c}=o,l=Jo(t,o),{box:f,face:d,beam:u}=l,p=7828322,m=15131082,g=15261646,b=4668203,x=a===Yt,y=x?.27:.14,v=3.08,w=v+(x?2.16:1.75),z=r+1.72,M=-r-.58,k=.47,C=i+.57;e.buildings.push({x:o.x,z:o.z,r:Math.hypot(i,r)+1.2}),e.course.box({...o,y:h-1.6},2*i,2*r,4.78,c,"concrete"),e.course.box({...l.at(0,0,r+.73),y:h-1.41},i*2+.18,1.53,1.91,c,"stone"),f(0,-.55,0,2*i+.13,1.96,2*r+.163,p),f(0,1.735,0,2*i,2.67,2*r,g),f(0,.52,0,2*i+.031,.203,2*r+.036,n),f(0,-.28,r+.7,2*i+.02,1.32,1.5,11117709),f(0,.39,r+.73,2*i+.23,.113,1.58,m);for(const S of[M,z])if(d([-C,v,S],[C,v,S],[C,w,k],[-C,w,k],a),f(0,v-.048,S,2*C,y,.178,a),f(0,v-.158,S+.011,2*C+.06,.117,.136,n),x)for(let A=-C+.036;A<C;A+=.089){const D=.16+.096*s();f(A,v-.017,S+.088*Math.sign(S),.076,D,.031,Z(12625534,.33+.5*s()))}f(0,w,k,2*C+.13,.158,.246,a),f(i*.46,w-.17,-.37,.54,1.84,.46,g),f(i*.46,w+.72,-.37,.68,.138,.59,7946028),f(i*.46,w+.79,-.37,.46,.057,.36,b);for(const S of[-1,1]){const A=S*i;d([A,v-.07,M+.4],[A,w,k],[A,v-.07,z-.32],null,g),f(A,v-.079,k,.13,.135,z-M-.65,n);for(const D of[M,z])u([S*C,v-.071,D],[S*C,w+.11,k],.15,.22,n),u([S*(C+.074),v-.094,D],[S*(C+.074),w+.084,k],.046,.043,m);for(let D=-1;D<=1;D++)f(A+S*.027,3.83,k+D*.21,.086,.36-Math.abs(D)*.08,.12,3421743);f(A+S*.042,1.71,0,.104,1.32,.97,n),f(A+S*.109,1.73,0,.062,1.13,.816,Ce),f(A+S*.154,1.73,0,.027,1.17,.054,m),f(A+S*.154,1.952,0,.028,.052,.84,m),f(A+S*.143,1.041,0,.217,.078,1.13,m)}const _=r+1.315;for(let S=-3;S<=3;S++){const A=S*(i-.13)/3;f(A,1.69,_,.117,2.6,.137,n),f(A,.619,_,.175,.42,.189,m),f(A,2.665,_,.169,.38,.172,n);for(const D of[-1,1])Math.abs(S+D)<=3&&u([A,2.424,_],[A+D*.377,2.85,_],.09,.076,n);if(!(S===-1||S===0||S===3))for(let D=1;D<=7;D++){const P=A+D/8*(i-.13)/3;f(P,.797,_,.084,.631,.047,D%2?n:m),f(P,.856,_,.146,.114,.064,n)}}f(0,2.899,_,2*i+.11,.168,.143,n),f(0,2.921,_+.08,2*i+.09,.045,.044,m);for(const S of[-1,1])f(S*(i-.13)*2/3,1.125,_,.6667*(i-.13),.082,.141,n);f(0,1.457,r+.043,1.152,2.07,.103,n),f(0,1.39,r+.109,.906,1.85,.074,4215890),f(0,1.875,r+.152,.718,.66,.042,Ce);for(const S of[-1,1])for(const A of[.41,.773]){const D=i*S*A,P=r+.068;f(D,1.698,P,1.171,1.397,.107,n),f(D,1.713,P+.069,1,1.211,.069,Ce),f(D,1.713,P+.115,.062,1.27,.048,m),f(D,1.949,P+.109,1.08,.061,.049,m),f(D,1,P+.013,1.33,.092,.271,m)}for(let S=0;S<3;S++)f(0,.336-.14*S,_+.265+S*.274,1.72+.16*S,.2,.39,p)}function D0(e,t,o,s,n,a){const i=e.details;let r=null;for(let h=-s;h<=s;h++){const c=e.track.sample(t+2.18*h),l=H(c,6.27*o);if(l.y=e.ground(l.x,l.z),r&&h!==0&&h!==1){i.active=e.course.panel(r,l,1.04,52,1240,"wood"),i.box(r.clone().setY(r.y+.446),.125,1.37,.126,c.heading,6574137);for(const f of[.265,.758])i.beam(r.clone().setY(r.y+f),l.clone().setY(l.y+f),.073,.081,6310449);for(let f=0;f<13;f++){const d=r.clone().lerp(l,(f+.51)/13),u=.85+a()*.086;d.y+=u*.5+.055,i.box(d,.051,u,.128,c.heading,Z(n,.62+.49*a()))}i.active=null}r=l}}function T0(e,t){const o=ot(2918),s=[[74,1,16,5.25,2.58,3765653,Yt,6],[1742,-1,18,5.96,2.97,4682881,wo,8],[2698,1,20,5.62,2.74,4684146,Go,6],[2776,-1,14,5.49,2.47,2979488,Yt,8],[2814,-1,18,5.88,2.77,4747888,wo,7],[2853,1,14,5.45,2.53,2647958,Yt,6],[2904,-1,16,5.74,2.71,6322791,Go,7],[2955,1,17,5.21,2.49,3435922,Yt,7],[2998,1,14,5.65,2.76,5011841,wo,6],[3065,-1,18,5.9,2.69,3695002,Yt,9],[3155,1,16,6.17,2.94,6976096,Go,6]];for(const[n,a,i,r,h,c,l,f]of s){const d=e.track.sample(n),u=H(d,i*a),p=d.heading+a*Math.PI/2+.24*(o()-.5),{x:m,z:g}=u,b={x:m,z:g,a:r,b:h,heading:p,cos:Math.cos(p),sin:Math.sin(p)},{at:x}=Jo(t,{...b,y:0});let y=-1/0;for(const v of[-1,0,1])for(const w of[-1,0,1]){const z=x(v*r,0,w*h);y=Math.max(y,e.ground(z.x,z.z))}b.y=y-.147,A0(e,t,b,o,c,l),D0(e,n,a,f,o()<.54?c:10126420,o)}}function Un(e){return X(2306,2390,-e)*(1-X(2852,2967,-e))}function j0(e,t,o,s){if(t>-2306||t<-2967||o.d>148)return!1;const n=o.lateral<0,a=X(n?62:9,n?148:41,o.d),i=(n?.843:.684)*Un(t)*(1-a)*(s>3?1:.73);return .69*W(e*.031,t*.021)+.31*W(t*.105,e*.127)<i}const F0=[[[2545,-62],[2576,-17],[2597,-9],[2638,-7.3],[2664,-8.6],[2676,-24],[2686,-55]],[[2699,36],[2707,12.6],[2734,8.7],[2784,6.6],[2805,9],[2825,32]],[[2757,-71],[2775,-32],[2782,-10],[2815,-7.4],[2856,-7.9],[2877,-11],[2892,-29],[2903,-63]],[[2911,-64],[2924,-23],[2947,-8.4],[2986,-7],[3003,-8.1],[3007,-17],[3031,-52]],[[3046,34],[3054,12],[3074,8.1],[3091,8.6],[3104,17.4],[3118,43]],[[3118,-35],[3128,-18],[3140,-10.7],[3151,-9],[3161,-10],[3178,-22]]];function L0(e){const t=e.details,o=ot(294714),s=[],n=()=>o()<.32?7630178:o()<.52?6577748:6116936;for(const a of F0){let i=null;for(let r=1;r<a.length;r++){const h=([m,g])=>H(e.track.sample(m),g),c=h(a[r-1]),l=h(a[r]),f=Math.max(1,Math.round(c.distanceTo(l)/(2.64+.66*o()))),d=Math.atan2(l.x-c.x,c.z-l.z),u=n(),p=o()<.39;for(let m=r===1?0:1;m<=f;m++){const g=c.clone().lerp(l,m===f?1:(m+.14*(o()-.5))/f);g.x+=.22*(o()-.5),g.z+=.22*(o()-.5),g.y=e.ground(g.x,g.z);const b=1.03+o()*.21,x=g.clone();x.x+=(o()-.5)*.136,x.z+=(o()-.5)*.136,x.y+=b;const y=g.clone();if(y.y-=.22,t.active=i?e.course?.panel(i.q,g,b,22,596):e.course?.post(g,.078,b,"wood",10,358),t.beam(y,x,.128,.136,n()),i){const v=(M,k)=>M.q.clone().lerp(M.tip,k),w=(M,k)=>(M.x+=Math.cos(d)*k,M.z+=Math.sin(d)*k,M),z={q:g,tip:x};for(const M of[.36,.826]){const k=.082*(M>.6?1:-1),C=w(v(i,M),k),_=w(v(z,M),k);t.beam(C.lerp(_,-.028),_.lerp(C,-.04),.048,.119+o()*.037,u)}p&&(m===1||m===f)&&t.beam(w(v(i,.2),.059),w(v(z,.89),.059),.044,.092,u)}t.active=null,i={q:g,tip:x},s.push(g)}}}e.hamlet.rails={posts:s,clear(a,i,r){return i>-2220||i<-3040?!1:s.some(h=>(a-h.x)**2+(i-h.z)**2<r*r+3.46)}}}function R0(e,t,o,s,n,a,i,r){const{pos:h,idx:c,col:l,uv:f}=e,d=h.length,u=Math.cos(a),p=Math.sin(a),m=24,g=o+s-.075,b=Z(i()<.59?16770733:16773316,1.08+.41*i());function x(v,w,z,M,k,C){h.push(t.x+u*v-p*z,g+w,t.z+p*v+u*z);const _=M*(.31+.69*Math.min(1,1+w/s+.028));l.push(b.r*_,b.g*_,b.b*_),f.push(k,C)}const y=[[-1,.012,.51],[-1,.42,.71],[-1,.83,.96],[-1,.968,.9],[-.94,1,1.06],[-.66,1,.97],[-.64,.985,.61],[-.615,1,1.02],[.615,1,.99],[.64,.985,.61],[.66,1,.98],[.94,1,1.08],[1,.968,.96],[1,.83,1.02],[1,.42,.81],[1,.012,.48]];for(let v=0;v<y.length;v++){const[w,z,M]=y[v];for(let k=0;k<=m;k++){const C=k%m*rt/m,_=h.length/3,S=s*z*(1+.012*Math.sin(5*C+11*z)+.014*Math.cos(8*C+w)),A=Math.abs(w)===1,D=S*Math.cos(C),P=S*Math.sin(C),F=n*w+Math.sin(11*C+w*7)*.016;if(x(D,P,F,M*(.95+.13*i()),A?k/m*3:F/s,A?z*2:k/m*4),v&&k){const T=_-1-m;c.push(_-1,_,T-1,T-1,_,T)}}}for(let v=0;v<114;v++){const w=rt*i(),z=Math.sin(w),M=Math.cos(w),k=h.length/3,C=(i()*2-1)*n,_=i(),S=i(),A=.032+i()*.099;x(s*M,s*z,C,.95,S,_),x((s+A*.59)*M+z*A,(s+A*.59)*z-M*A,C+i()*.06-.03,1.17,S+.012,_+.135),x(s*M,s*z,C+.021,.86,S+.02,_),c.push(k,k+1,k+2)}Ne(e,r,d,h.length)}function B0(e,t){const o=ot(83712),s=new Map,n=new xt({map:t,vertexColors:!0,bumpMap:t,bumpScale:.0026,side:it});n.onBeforeCompile=r=>{ft(r,e),Ut(r,e,.31)};const a=e.bales=[];function i(r,h,c){const l=H(r,c*h,0,9*o()-4.5),{x:f,z:d}=l;if(e.nearest(f,d).d<6.55||e.control?.clear(f,d,1.5))return;const u=e.ground(f,d);if(u<e.waterLevel+2.6||Math.hypot(e.ground(f+1,d)-u,e.ground(f,d+1)-u)>.29||a.some(y=>(y.x-f)**2+(y.z-d)**2<12))return;const p=Math.floor(r.s/116);s.has(p)||s.set(p,{pos:[],idx:[],col:[],uv:[]});const m=.688+o()*.145,g=.594+.12*o(),b=1.84+.5*Math.sin(d*.014)+.27*o(),x=e.course?.box({x:f,y:u,z:d},m*2,g*2,m*1.94,b,"bale",163+64*o(),2730);a.push({x:f,y:u,z:d,radius:m,heading:b,id:x?.id}),R0(s.get(p),l,u,m,g,b,o,x)}for(const[r,h,c]of[[85,498,-1],[162,789,1],[506,807,-1],[1340,1513,1],[2243,2413,-1],[2470,2720,1]])for(let l=r;l<=h;l+=17+o()*27){const f=e.track.sample(l);o()<.63&&i(f,c,7.86+7.13*o());for(let d=20+o()*18;d<138;d+=16+o()*25)o()>.16&&i(f,c,d)}for(const r of s.values()){const h=dt(r.pos,r.idx,r.col,r.uv),c=new et(h,n);c.name="Bundled straw",c.castShadow=c.receiveShadow=c.userData.obstacle=!0,c.layers.enable(mt),Ee(c,r),e.put(c,462,!1,205)}}const U0=[[61,-24,"gallery",-13,5],[77,-32,"loft",-66],[89,17,"dairy",17,-6],[84,34,"stable",-61],[127,26,"lime",-21,6],[111,37,"loft",12],[121,-19,"timber",18,-3],[176,-25,"church",16,0],[205,-42,"loft",-8],[188,19,"glazed",-11,-7],[210,22,"barn",12],[246,31,"gallery",29,-7],[251,17,"loft",-60],[258,-18,"lime",-7,-3],[276,-25,"barn",31],[318,-30,"stable",-13,2],[333,-44,"timber",-42],[358,63,"loft",-10],[548,-29,"barn",15,-9],[593,65,"loft",-12],[625,22,"timber",-16,-1],[648,29,"stable",22],[668,-18,"glazed",13,8],[692,-33,"barn",-52],[724,25,"dairy",28,8],[740,44,"gallery",-30],[775,-18,"lime",-17,-5],[791,-29,"loft",20],[860,48,"barn",-29],[993,-59,"loft",12],[1094,19,"stable",-22,-5],[1127,32,"timber",1,5],[1166,-27,"gallery",-8,3],[1186,-18,"loft",27],[1226,-19,"dairy",9,-5],[1248,-28,"stable",69],[1342,53,"loft",18],[1534,62,"barn",-7],[1592,26,"timber",23,6],[1616,24,"loft",41],[1672,-19,"gallery",-8,-4],[1690,-30,"barn",-58],[1711,22,"stable",-7,-7],[1723,36,"lime",-30],[1775,17,"glazed",9,1],[1793,24,"loft",64],[1819,-27,"timber",31,-2],[1806,-38,"barn",9],[1855,-20,"lime",-7,1],[1897,27,"dairy",19,7],[1915,40,"stable",-38],[1936,-28,"barn",-10,3],[1945,-44,"gallery",24],[2007,61,"loft",-26],[2100,-31,"timber",-28,8],[2168,56,"stable",-11],[2238,23,"glazed",22,4],[2240,38,"barn",-30],[2281,-17,"dairy",-8,-3],[2296,-33,"loft",11],[2316,26,"timber",-23,-9],[2334,19,"barn",47],[2373,18,"lime",9,3],[2362,37,"stable",-67],[2406,-19,"gallery",18,3],[2428,-27,"loft",-30],[2468,28,"barn",-3,0],[2483,41,"glazed",-53],[2590,-48,"loft",-8]],I0={gallery:[5.58,3.04,3.34,4.27,1.8],glazed:[5.12,3.59,3.67,3.57,2.1],timber:[4.35,2.95,3.09,4.21,.86],lime:[4.94,3.56,3.7,3.43,2.85],dairy:[4.16,3.32,3.28,3.23,.33],stable:[7.42,3.49,3.15,4.49,2.55],barn:[4.9,3.27,3.39,4.52,.62],loft:[3.15,2.21,2.52,3.42,.24],church:[4.45,8.48,5.85,5.42,2.25]},sn=(e,t)=>Math.floor(e/24)*16384+Math.floor(t/24),V0=[];function oa(e,t){return{point:t.entry,heading:e.sample(t.gs).heading+t.side*Math.PI*.5}}function qa(e,t){const o=t.x-e.x,s=t.z-e.z,n=Math.hypot(o,s);return{x:e.x,z:e.z,u:o/n,v:s/n,span:n}}function nn(e,t,o){const s=t-e.x,n=o-e.z,a=Math.abs(s*e.cos+n*e.sin)-e.a,i=-s*e.sin+n*e.cos,r=Math.abs(i)-e.b;return{distance:Math.max(a,r),side:a,front:i}}function Ea(e,t,o){let s=1/0,n=4;for(const a of e.traces){const i=t-a.x,r=o-a.z,h=i*a.v-r*a.u,c=i*a.u+r*a.v,l=Math.max(0,-c,c-a.span),f=h*h+l*l;f>=s||(s=f,n=h)}return{d:Math.sqrt(s),side:n}}function q0(e,t){const o=new Map,s=e.width/2,n=U0.map(([c,l,f,d,u],p)=>{const m=e.sample(c),g=Math.sign(l),b=H(m,l),x=m.heading+g*Math.PI/2+d*Math.PI/180,y=Math.cos(x),v=Math.sin(x),w=f==="barn"||f==="stable"||f==="loft",z=W(p*13.47,6.53),M=f==="church"?0:z-.5,[k,C,_,S,A]=I0[f].map((q,E)=>q+M*[.91,.54,.34,.68,0][E]),D=t(b.x,b.z),P=u!==void 0,F=c+(u||0),T=e.sample(F),L=f==="church"?4.12:2.79+.41*z,j=H(T,g*(s+L)),R=H(T,g*(s-.17)),I={x:b.x-v*(C+(w?.29:1.04)),z:b.z+y*(C+(w?.29:1.04))},U=P?[qa(R,j),qa(j,I)]:[],V={x:b.x,z:b.z,y:D,s:c,d:l,angle:d,heading:x,side:g,cos:y,sin:v,kind:f,barn:w,a:k,b:C,h:_,rise:S,hip:A,seed:z,entry:j,start:R,door:I,gs:F,setback:L,traces:U,present:P},B=Math.hypot(k,C)+9,N=P?R:b;for(let q=Math.min(b.x,N.x)-B;q<Math.max(b.x,N.x)+B+24;q+=24)for(let E=Math.min(b.z,N.z)-B;E<Math.max(b.z,N.z)+B+24;E+=24){const O=sn(q,E);o.has(O)||o.set(O,[]),o.get(O).push(V)}return V}),a=(c,l)=>o.get(sn(c,l))||V0;for(const c of n){if(!c.present||c.barn||c.kind==="church"||c.seed<.56&&c.s!==625)continue;const l=oa(e,c).heading;for(const f of c.seed>.67?[1,-1]:[-1,1]){const d=4.78+.83*c.seed,u=3.24+.92*c.seed,p={x:c.entry.x+f*d*Math.cos(l)+u*Math.sin(l),z:c.entry.z+f*d*Math.sin(l)-u*Math.cos(l),heading:l+c.angle*.006};if(!r(p.x,p.z,1.34)){c.well=p;break}}}function i(c,l,f,d){const u=X(1.59,4.86,d.d-s);if(!u)return f;let p=0,m=0,g=0;for(const b of a(c,l)){const{distance:x}=nn(b,c,l);if(x<=.57)return J(f,b.y,u);if(x>=6.9)continue;const y=1-X(1.78,6.9,x),v=y/(x-.57)**2;p+=b.y*v,m+=v,g=Math.max(g,y)}return m?J(f,p/m,u*g):f}function r(c,l,f=0){for(const d of a(c,l))if(d.well&&(c-d.well.x)**2+(l-d.well.z)**2<(1.14+f)**2||nn(d,c,l).distance<1.6+f||d.present&&Ea(d,c,l).d<1.73+f)return!0;return!1}function h(c,l){let f=4,d=0,u=0,p=1;for(const m of a(c,l)){const{side:g,front:b,distance:x}=nn(m,c,l);if(m.well){const k=Math.hypot(c-m.well.x,l-m.well.z);p=Math.min(p,.46+.54*X(.42,1.2,k)),u=Math.max(u,.62*(1-X(.97,2.52,k)))}p=Math.min(p,.44+.56*X(-.32,1.73,x));const y=b-m.b,v=Math.max(g,Math.abs(y-1.42)-1.96),w=(1-X(.22,2.65,v))*(m.barn?.91:.64);if(u=Math.max(u,w),!m.present)continue;const z=Ea(m,c,l),M=1-X(1.29,3.22,z.d);M<=d||(f=at(z.side,-3.9,3.9),d=M)}return[f,d,u,p]}return{sites:n,clear:r,height:i,features:h,near:(c,l)=>o.has(sn(c,l))}}const E0=[6636846,8478790,6177843,6570545],Na=[5979693,6508861,5321765,6570545],N0=6249043,an=3483420,rn=2565406,io=(e,t)=>new K(e.x,e.y+t,e.z),Fo=[-1,1];function Wa(e,t,o,s,n,a){const i=e.details,r=t.distanceTo(o);if(r<.35)return;const h=Math.atan2(o.z-t.z,o.x-t.x),c=(s()-.47)*.081,l=()=>a[Math.floor(s()*4)],f=n===1?1.26:n===2?1.02:1.04;i.active=e.course?.panel(t,o,f,n===1?52:32,n===1?1380:784);const d=io(o,f+.16*s());d.x+=c,i.beam(io(o,-.29),d,.148,.157,l());const u=n===2?[.29,.62,.97]:[.34,f-.144];for(const g of u)i.beam(io(t,g+.07*s()),io(o,g+.07*s()),.082+.034*s(),.116+.025*s(),l());if(n!==1){i.active=null;return}const p=Math.max(2,Math.round(r/.208)),m=r/p-.043;for(let g=0;g<p;g++){const b=(g+.5)/p,x=t.clone().lerp(o,b),y=.5*x.y+.5*e.ground(x.x,x.z),v=f+.063*s()+.071*Math.sin(b*3.14);x.x+=Math.sin(h)*.074,x.z-=Math.cos(h)*.074,x.y=y+v*.5-.041;const w=l();i.box(x,m,v,.061,h,w);const z=new K(Math.cos(h)*m*.5,0,Math.sin(h)*m*.5),M=io(x,v*.5);i.face(M.clone().sub(z),M.clone().add(z),io(M,.078),null,w)}i.active=null}function W0(e,t){if(!globalThis.document?.createElement)return;const o=Ae(1024,512,(h,c,l)=>{h.fillStyle="#153352",h.fillRect(0,0,c,l),h.lineWidth=2,h.strokeStyle=h.fillStyle="#dee5db",h.textAlign="center",h.font="bold 44px Georgia";for(let f=0;f<t.length;f++){const d=f%8*128,u=(f>>3)*64;h.strokeRect(d+6,u+5,116,54),h.fillText(String(12+f*3+f%5),d+64,u+46)}},!1),s=[],n=[],a=[];for(let h=0;h<t.length;h++){const c=s.length/3;for(const[l,f,d]of[[0,0,0],[1,0,1],[1,1,2],[0,1,3]]){const u=t[h][d];s.push(u.x,u.y,u.z),a.push((h%8+.016+l*.968)/8,1-((h>>3)+.97-f*.94)/8)}n.push(c,c+1,c+2,c,c+2,c+3)}const i=new xt({map:o,side:it});i.onBeforeCompile=h=>ft(h,e,1.3);const r=new et(dt(s,n,null,a),i);r.receiveShadow=!0,e.put(r,125)}function O0(e,t,o){const s=ot(3662+t.s),n=e.details,{gs:a,side:i,kind:r}=t,h=r==="church"||r==="gallery"||r==="lime",c=h||t.seed>.33&&!t.barn,l=t.barn?0:t.seed<.49?-1:1,f=oa(e.track,t),d=f.point,u=f.heading,p=Math.cos(u),m=Math.sin(u),g=e.ground(d.x,d.z),b=(T,L,j=0)=>new K(d.x+p*T-m*j,g+L,d.z+m*T+p*j),x=(T,L,j,R,I,U,V)=>n.box(b(T,L,j),R,I,U,u,V),y=(T,L,j,R,I)=>n.face(b(...T),b(...L),b(...j),b(...R),I),v=t.seed<.42?Na:E0,w=()=>v[Math.floor(s()*4)],z=v[1],M=v[0],k=t.barn?1.91:1.73,C=1.36,_=r==="church"?3.76:h?3.11:c?2.54:1.64,S=h?1.77:t.barn?1.14:1.41;function A(T,L){if(e.course?.post(b(T,0),.143,L,"timber"),x(T,L*.5-.16,0,.24,L+.32,.246,M),x(T,.18,0,.268,.494,.268,an),x(T,L-.107,0,.318,.132,.308,z),x(T,L+.01,0,.369,.084,.368,M),!!c){for(const j of[.57,1.93])x(T,j,0,.264,.098,.264,z);for(let j=0;j<4;j++){const R=.77+j*.253,I=b(T,R-.117,.124),U=b(T+.077,R,.124),V=b(T,R+.117,.124),B=b(T-.077,R,.124),N=b(T,R,.147);n.face(I,U,N,null,z),n.face(U,V,N,null,M),n.face(V,B,N,null,z),n.face(B,I,N,null,an)}}}function D(T,L,j){const R=T-j*.5,I=T+j*.5;x(T,L,.003,j-.34,.163,.264,z),x(T,L+.166,.003,j+.11,.124,.297,M);for(const U of Fo)y([R,L+.064,U*.476],[I,L+.064,U*.476],[I,L+.483,0],[R,L+.483,0],N0),x(T,L+.038,U*.47,j+.026,.079,.084,an);x(T,L+.492,0,j+.187,.083,.086,z);for(const U of Fo){const V=T+U*(j*.5-.31);n.beam(b(V,L-.644),b(V-U*.555,L),.109,.112,M),x(V,L+.445,0,.105,.501,.116,z)}}function P(T,L,j,R,I){const U=Math.cos(j),V=Math.sin(j),B=(E,O,Y)=>b(T+L*(E*U+Y*V),O,Y*U-E*V),N=u-L*j;n.active=e.course?.panel(B(0,0,0),B(R,0,0),I,51,1270);for(const E of[.35,I-.132])n.box(B(R*.5,E,0),R,.124,.114,N,M),n.box(B(.22,E,.086),.48,.06,.062,N,rn);const q=Math.floor(R/(t.barn?.284:.148));for(let E=0;E<q;E++){const O=(E+.5)/q,Y=I+.12*Math.sin(O*3.14)+.04*s();n.box(B(R*O,(Y+.112)/2,-.048),R/q-.036,Y-.112,.093,N,w())}n.beam(B(.04,.31,.06),B(R-.06,I-.14,.06),.068,.108,z),n.box(B(R-.14,.996,.092),.222,.063,.071,N,rn),n.active=null}for(const T of Fo)A(T*k,h||T===l?_:1.67);const F=t.seed<.26||t.barn&&t.seed>.67;for(const T of Fo){const L=F?.87+s()*.65:s()*.024;P(T*(k-.134),-T,L,k-.158,S)}if(h&&D(0,_,k*2+.76),l){const T=Math.min(_,2.38);A(l*(k+C),T),c&&D(l*(k+C/2),T,C+.59),P(l*(k+C-.152),-l,t.seed>.83?.49:0,C-.31,S-.09);const L=l*(k+C);x(L,.98,.18,.375,.272,.211,t.seed<.36?4940888:8469033),x(L,1.13,.185,.411,.042,.239,3553077),x(L,1.047,.29,.269,.032,.019,rn),o.push([b(L-.169,1.29,.14),b(L+.169,1.29,.14),b(L+.169,1.46,.14),b(L-.169,1.46,.14)])}for(const T of Fo){const L=-T*i,j=k+(T===l?C:0),R=b(T*j,0);let U=11.4+5.73*s()+(h?2:0);for(const Y of e.hamlet.sites){if(!Y.present||Y.side!==i)continue;const $=(Y.gs-a)*L;$>0&&(U=Math.min(U,$*.493))}const V=Math.max(1,Math.round((U-j)/2.58));let B=R;const N=t.barn?2:t.kind==="glazed"||h?1:0;for(let Y=1;Y<=V;Y++){const $=a+L*(j+(U-j)*Y/V),G=H(e.track.sample($),i*(e.track.width*.5+t.setback+.09*(s()-.5)));G.y=e.ground(G.x,G.z),Wa(e,B,G,s,N,v),B=G}const q=2.53+.22*s(),E=e.track.sample(a+U*L),O=e.track.width*.5+t.setback;for(let Y=1;Y<=2+Math.floor(t.seed*5.7);Y++){const $=H(E,i*(O+Y*q),0,-L*Y*.18);if(e.hamlet.clear($.x,$.z,.6)||e.nearest($.x,$.z).d<6.2)break;$.y=e.ground($.x,$.z),Wa(e,B,$,s,2,Na),B=$}}}function G0(e){const t=[];for(const o of e.hamlet.sites)o.present&&O0(e,o,t);t.length&&W0(e,t)}function sa(e){const t=new DataView(e);let o=0;const s=[],n=()=>{const a=t.getUint16(o,!0);return o+=2,a};for(;o<e.byteLength;){const a=n(),i=n(),r=[n(),n(),n()],h=new Float32Array(a*3),c=new Float32Array(a*3),l=new Float32Array(a*3),f=new Float32Array(a*2);for(let u=0;u<a;u++){let p=0;for(let b=0;b<3;b++){h[u*3+b]=t.getInt16(o+2*b,!0)/32767;const x=t.getInt8(o+b+6)*r[b];c[u*3+b]=x,p+=x*x}const m=1/Math.sqrt(p||1),g=.17+.83*t.getUint8(o+9)/255;for(let b=0;b<3;b++)c[u*3+b]*=m,l[u*3+b]=g;o+=10,f[u*2]=n()/65535,f[u*2+1]=n()/65535}const d=new Uint16Array(e,o,i);o+=i*2,s.push({pos:h,norm:c,col:l,uv:f,idx:d,extent:r})}return s}let cn;async function $0(){return cn||(cn=sa(await We("/topography/stone.bin","Missing outcrops"))),cn}const Y0=[["/ground/rock_face_01_diff.webp","/ground/rock_face_01_nor_gl.webp"],["/ground/rock_face_02_diff.webp","/ground/rock_face_02_nor_gl.webp"],["/ground/boulder_01_diff.webp","/ground/boulder_01_nor_gl.webp"],["/ground/rock_moss_set_01_diff.webp","/ground/rock_moss_set_01_nor_gl.webp"],["/ground/mountainside_diff.webp","/ground/mountainside_nor_gl.webp"]];function zo(e,t){const[o,s]=Y0[t],n=e.texture(o),a=e.texture(s,!0);n.flipY=a.flipY=!1;const i=new Mt({map:n,normalMap:a,vertexColors:!0,normalScale:new gt(.87,.87),roughness:.98-.32*e.climate.wetness,envMapIntensity:.35,side:t<2||t===4?it:Cn});return i.onBeforeCompile=r=>{ft(r,e,.71),Ut(r,e,.81),r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float lum=dot(diffuseColor.rgb,vec3(.3,.55,.15));
      vec3 cool=vec3(.82,.92,1.02)*lum;
      float moss=smoothstep(.002,.047,diffuseColor.g-diffuseColor.b*1.14);
      diffuseColor.rgb=mix(cool,diffuseColor.rgb,.24+.53*moss);
      diffuseColor.rgb*=.87+clamp(lum*1.35,.03,.52);
    `)},i}function ts({pos:e,norm:t,col:o,uv:s,idx:n}){const a=new Gt;return a.setAttribute("position",new Pt(e,3)),a.setAttribute("normal",new Pt(t,3)),a.setAttribute("color",new Pt(o,3)),a.setAttribute("uv",new Pt(s,2)),a.setIndex(new Pt(n,1)),a.computeBoundingSphere(),a}function X0(e,t){const o=new Uint16Array(e.length),s=new Set;let n=0;for(let a=0;a<e.length;a+=3){const i=t[e[a]],r=t[e[a+1]],h=t[e[a+2]],c=Math.min(i,r,h),l=Math.max(i,r,h),f=(c*65536+(i+r+h-c-l))*65536+l;i===r||r===h||i===h||s.has(f)||(s.add(f),o[n++]=e[a],o[n++]=e[a+1],o[n++]=e[a+2])}return o.subarray(0,n)}function H0(e){const{pos:t}=e,o=new Map,s=new Set,n=[];for(let c=0;c<t.length;c+=3){const l=[t[c],t[c+1],t[c+2]].map(f=>Math.round(f*16384)).join(",");o.has(l)||o.set(l,o.size),n.push(o.get(l))}const a=e.idx=X0(e.idx,n);function i(c,l){const f=Math.min(c,l)*65536+Math.max(c,l);s.has(f)?s.delete(f):s.add(f)}for(let c=0;c<a.length;c+=3){const l=n[a[c]],f=n[a[c+1]],d=n[a[c+2]];i(l,f),i(f,d),i(d,l)}const r=new Set;for(const c of s)r.add(Math.floor(c/65536)),r.add(c%65536);const h=n.flatMap((c,l)=>r.has(c)?[l*3]:[]);return n.map((c,l)=>{if(r.has(c))return 1;const f=t[l*3],d=t[l*3+1],u=t[l*3+2];let p=.435**2;for(const m of h)p=Math.min(p,(f-t[m])**2+(d-t[m+1])**2+(u-t[m+2])**2);return 1-X(.011,.435,Math.sqrt(p))})}function K0(e){const{track:t,stones:o,ground:s}=e,n=ot(88245),a=t.width*.5,i=[o[0],o[1],o[9]].map(l=>({...l})),r=i.map(H0),h=[0,1,4].map(l=>zo(e,l)),c=new Map;for(let l=-29;l<t.length+48;l+=2.9+n()*5.6){const f=e.forest?n()<.52?-1:1:-Xo(l),d=W(l*.014,3);if(!(d<.21))for(let u=0;u<(e.forest?2:3);u++){if(n()>[.91,.73,.45][u]*at(d+.38))continue;const p=a+[4.74,11.3,25.9][u]+n()*[2.62,7.3,24][u],m=H(t.sample(l),p*f);if(e.cascade?.clear(m.x,m.z,[4,7,14][u])||e.forest&&(e.plots?.clear(m.x,m.z,4)||e.creek?.clear(m.x,m.z)))continue;const g=e.nearest(m.x,m.z),b=g.d-a-1.6;if(b<1.6)continue;const x=u?3:1.6,y=(s(m.x+x,m.z)-s(m.x-x,m.z))/(2*x),v=(s(m.x,m.z+x)-s(m.x,m.z-x))/(2*x),w=Math.hypot(y,v);if(w<(e.forest?.35:.52))continue;const z=y/w,M=v/w,k=Math.min(b*1.12,[5.8,11,19][u])*(.66+.48*n()),C=.81+n()*.31,_=n(),S=_<.33?0:_<.62?1:2,A=Math.floor(l/71)*i.length+S;c.has(A)||c.set(A,{pos:[],col:[],uv:[],idx:[],type:S});const D=c.get(A),P=D.pos.length/3,F=i[S],T=(n()-.5)*.53,L=.62+.42*n(),j=Math.abs(z*g.dx+M*g.dz)/(g.d||1),R=Math.min(k,b*.885)*(e.forest?.73:1);if(e.control?.clear(m.x,m.z,R+1.15))continue;const I=1/Math.sqrt(1+w*w),U=w*I,V=R*(1.17*I+.5*U);if(Math.sqrt(Math.max(0,1-j**2))*R+V>b+.73)continue;const B=F.extent[1]/F.extent[0],N=F.extent[2]/F.extent[0],q=[.505,.37,.14][S],E=Math.sqrt(1-q*q),O=[.065,.016,-.16][S],Y=s(m.x,m.z),$=Math.cos(T),G=Math.sin(T),Q=e.alpine&&W(m.x*13,m.z*17)>.5,tt=e.alpine?.74+W(m.x*.62,m.z*.76)*.62:1,st=e.alpine?.44+W(m.x*.327,m.z*.553)*.86:1,lt=e.alpine?(W(m.z*2.7,m.x*4.8)-.5)*.6:0;for(let nt=0;nt<F.pos.length;nt+=3){const vt=F.pos[nt],ut=F.pos[nt+1],St=F.pos[nt+2],yt=(ut*B*E-St*N*q)*C*tt,_t=r[S][nt/3],bt=1-Math.abs(vt-lt),ae=R*((St*N*E+ut*B*q+O)*(st+bt*lt)-.17*_t),It=R*(yt*$+vt*G),be=R*(vt*$-yt*G)*(Q?-1:1),kt=It*I-ae*U,Vt=m.x-M*be+z*kt,Rt=m.z+z*be+M*kt,Co=s(Vt,Rt),qr=.82*(Y+It*U+ae*I-Co)+.18*ae*Math.min(1.8,1/I),ia=Co+qr*(1-_t)-_t*R*.062-.05;D.pos.push(Vt,ia,Rt);const oo=F.col[nt]*L*(.81+.19*ut)*(.97-.44*_t)*(.61+.39*X(0,.33,ia-Co));if(e.forest){const Os=at((W(Vt*.63+St*.87,Rt*.61)-.24)*2.3);D.col.push(oo*(.63-.15*Os),oo*(.66+.11*Os),oo*(.58-.36*Os))}else D.col.push(oo*.98,oo,oo*1.09)}if(D.uv.push(...F.uv),Q)for(let nt=0;nt<F.idx.length;nt+=3)D.idx.push(P+F.idx[nt],P+F.idx[nt+2],P+F.idx[nt+1]);else for(const nt of F.idx)D.idx.push(P+nt)}}for(const l of c.values()){const f=new et(dt(l.pos,l.idx,l.col,l.uv),h[l.type]);f.castShadow=f.receiveShadow=!0,f.layers.enable(mt),f.name="Rock face",e.course?.stone.addMesh(f.geometry),e.put(f,324,!1,98)}}function Z0(e){const{track:t,alpine:o,forest:s,stones:n}=e;if(e.andes)return;(o||s)&&K0(e);const a=ot(3571),i=t.width*.5,r=o?[2,3,7]:[3,4,5,6,7,8],h=zo(e,3),c=r.map(l=>new ce(e,ts(n[l]),l===2?zo(e,2):h,l===2?230:103,l===2?95:59,l===2));for(let l=-22;l<t.length+18;l+=.44+a()*(o?1.67:2.2)){const f=t.sample(l),d=o?(a()<.8?-1:1)*Xo(l):a()<.5?-1:1,u=W(l*.051,d*27);if(a()>(.22+u)*(o?1:s?.92:.43))continue;const p=o&&a()<.25,m=i+1.26+(p?1.58+a()*8.1:a()**1.56*5.7);if(t.gallery&&l>t.gallery[0]-2&&l<t.gallery[1]+2&&m<7.3)continue;const g=p?.63+a()**1.7*2.7:(.058+a()**2*.56)*(s?1.31:1),b=H(f,d*m),x=p?e.nearest(b.x,b.z).d:m,y=Math.min(g,(x-i-.91)*.54);if(y<.06)continue;const v=y*(.37+a()*.45),w=e.ground(b.x,b.z),z=Z(o?14738914:12239242,.64+a()*.64),M=p?0:Math.floor(a()*(r.length-(o?1:0)))+(o?1:0),k=a()*.54-.27,C=a()*rt,_=a()*.72-.36,S=y*(.73+.56*a()),A=Math.max(.31,y*.57),D=Math.hypot(e.ground(b.x+A,b.z)-w,e.ground(b.x,b.z+A)-w)/A;if(D>1.17)continue;const P=X(.19,1.24,D);if(!c[M].add(b.x,w-(.09+.45*P)*v,b.z,k,C,_,y,v,S,z.multiplyScalar(1-.24*P))||!e.course||v<.078)continue;const T=w-(.09+.45*P)*v,L=T+v-w;e.course.stone.addStone(b.x,T,b.z,y,v,S,C),L>.399&&e.course.post({x:b.x,y:w-.12,z:b.z},.73*Math.min(y,S),.12+L,"rock")}for(const l of c)l.finish()}function Q0(e){const t=[],o=[],s=[],n=[],a=ot(1276);for(const d of e.hamlet.sites)if(!(!d.chimney||d.seed<.61))for(let u=0;u<32;u++){const p=t.length/3,m=(u+.5*a())/32,g=a(),b=.73+.54*a();for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(...d.chimney),o.push(x,y),s.push(m,g,b);n.push(p,p+1,p+2,p,p+2,p+3)}if(!t.length)return;const i=dt(t,n,null,o);i.setAttribute("parcel",new wt(s,3)),i.boundingSphere.radius+=28;const r=128,h=new Uint8Array(r*r);for(let d=0;d<r;d++)for(let u=0;u<r;u++)h[d+u*r]=Math.round(255*(.56*W(d/16,u/16,7)+.33*W(d/8,u/8,15)+.11*W(d/4,u/4,31)));const c=new xe(h,r,r,Yn);c.wrapS=c.wrapT=ne,c.magFilter=Ot,c.minFilter=ve,c.generateMipmaps=!0,c.needsUpdate=!0;const l=new At({uniforms:{billows:{value:c},wind:{value:e.climate.wind},clock:e.lampUniforms.rainClock},depthWrite:!1,transparent:!0,vertexShader:`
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
    `}),f=new et(i,l);f.renderOrder=2,f.name="Hearths",e.group.add(f)}let ln;async function J0(){return ln||(ln=sa(await We("/topography/yard.bin","Missing courtyard objects"))),ln}function ur(e,t,o){const s=e.ground(t.x,t.z);return Jo(e.details,{x:t.x,z:t.z,y:s,heading:o,cos:Math.cos(o),sin:Math.sin(o)})}function t5(e,t,o){const s=ur(e,t,t.heading),{box:n,face:a,beam:i,at:r}=s,h=5979693,c=8478790,l=2696737;e.course?.box(r(0,-.55,0),1.46,1.21,1.45,t.heading,"stone"),n(0,.08,0,1.24,1.25,1.21,6906454),n(0,.73,0,1.16,.11,1.12,2367772);for(const f of[-1,1]){n(0,.796,f*.538,1.445,.164,.292,c),n(f*.578,.796,0,.293,.165,.79,c),n(f*.735,1.217,0,.143,2.81,.173,h),n(f*.735,1.667,0,.18,.262,.241,l),n(f*.735,2.301,0,.135,.142,1.431,c);for(const d of[-1,1])i([f*.735,1.947,0],[f*.735,2.32,d*.474],.078,.075,h),i([f*.735,2.81,0],[f*.735,2.21,d*.812],.112,.103,h);a([-1.07,2.203,f*.894],[1.07,2.203,f*.894],[1.07,2.88,0],[-1.07,2.88,0],5853257),n(0,2.16,f*.882,2.143,.106,.08,h)}n(0,2.87,0,2.198,.115,.149,c),n(0,1.66,0,1.92,.133,.137,c),n(.946,1.53,0,.064,.34,.052,l),n(1.054,1.389,0,.267,.059,.058,c);for(let f=0;f<7;f++)n(.148-f*.03,1.66,0,.025,.165,.165,10783582);i([-.042,1.66,.08],[-.045,.76,.08],.021,.021,11638895),o(1,r(-.32,.865,.49),t.heading+.23,.92,1.16)}function e5(e){e.lampUniforms&&Q0(e);const t=[];if(e.yards){const n=e.texture("/ground/courtyard.webp");n.flipY=!1;const a=new xt({map:n,side:it,alphaTest:.32,vertexColors:!0,alphaToCoverage:!0});a.name="Courtyard objects",a.onBeforeCompile=r=>ft(r,e,1.24);const i={...e,hamlet:null};for(const r of e.yards)t.push(new ce(i,ts(r),a,94,83,!0))}function o(n,a,i,r,h=1){const c=e.yards?.[n];if(!c)return;const[l,f,d]=c.extent.map(u=>u*r/2e3);t[n].add(a.x,a.y+f,a.z,0,-i,0,l,f,d,Z(16775663,h))}function s(n,a=.026){return n.y=e.ground(n.x,n.z)-a,n}for(const n of e.hamlet.sites){if(n.well&&t5(e,n.well,o),!t.length)continue;const a=ot(n.s*341),{at:i}=Jo(e.details,n),r=n.seed>.51?-1:1;if(n.barn){if(n.seed<.69){const f=n.kind==="stable"?n.a*.53:n.a-.82;o(2,s(i(r*f,0,n.b+.68)),a()*rt,.96+.17*a(),1.42),a()>.65&&o(2,s(i(r*f,0,n.b+1.55)),a()*rt,.922,1.14)}(n.kind==="stable"||n.seed>.49)&&o(0,s(i(-r*(n.a+1.16),0,n.b-.78),.056),n.heading+.36*a(),.91+.18*a(),1.67);continue}if(!n.present)continue;const h=oa(e.track,n),c=ur(e,h.point,h.heading),l=n.kind==="church"?9:n.seed<.54?0:4;for(let f=0;f<l;f++){const u=(f%2?1:-1)*(3.74+Math.floor(f*.5)*.51+.067*a()),p=s(c.at(u,0,.37+.091*a()));e.nearest(p.x,p.z).d>4.78&&o(4,p,rt*a(),2.13+.65*a(),1.52+.71*a())}if(n.kind!=="church"){if(n.kind==="gallery"||n.kind==="glazed"||n.seed<.27){const f=n.kind!=="dairy"&&n.kind!=="lime";for(const d of[-1,1]){const u=s(i(d*1.52,0,n.b+(f?1.86:.693)),.022),p=1.46+.47*a();o(3,u,a()*rt,p,1.25),u.y+=.179*p,o(4,u,a()*rt,1.58*p,2.4)}}a()<.67&&o(1,s(i(n.a+.49,0,n.b+.356)),a()*rt,1.02,1.34)}}for(const n of t)n.finish()}const In=[14012335,13356223,13942947,12175300,15261646,12437414],Vn=[9323823,7682864,8802618,6249043,8209969];class qn extends Ns{constructor(t){super(t),this.finishes=new Map;const o=(n,a,i,r,h=null)=>{const c=n==="pane"?new Mt({vertexColors:!0,side:it,roughness:.146,metalness:.37,envMapIntensity:.81}):new xt({vertexColors:!0,side:it,map:r,normalMap:h,normalScale:new gt(.77,.77)});c.name=n,c.onBeforeCompile=l=>{ft(l,t,.71),Ut(l,t,.26),t.forest||(l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
          outgoingLight+=diffuseColor.rgb*vec3(.078,.088,.103);
          #include <opaque_fragment>
        `))};for(const[l,f]of i)this.finishes.set(l,{type:n,scale:a,mat:c,tint:f})};t.forest||(o("plaster",3.1,In.map(n=>[n,Z(n,1.96)]),t.texture("/ground/white_plaster_02_diff.webp")),o("thatch",2.45,[[Yt,Z(16772545,1.77)]],t.texture("/ground/thatch_roof_angled_diff.webp"),t.texture("/ground/thatch_roof_angled_nor_gl.webp",!0)),o("gate",1.98,[[Fs,Z(15454898,1.38)]],t.texture("/ground/wooden_gate_diff.webp"),t.texture("/ground/wooden_gate_nor_gl.webp",!0)),o("ceramic",3.09,[[Go,Z(16180955,1.1)]],t.texture("/ground/clay_roof_tiles_03_diff.webp"),t.texture("/ground/clay_roof_tiles_03_nor_gl.webp",!0)),o("tile-old",2.47,[[wo,Z(16767939,1.56)]],t.texture("/ground/roof_tiles_14_diff.webp")),o("pane",2,[[Ce,Z(Ce,.59)]],null)),o("stone",3.05,[6906454,7696225,10585459].map(n=>[n,Z(14998988)]),t.texture("/ground/old_stone_wall_diff.webp")),o("tile",2.45,Vn.map((n,a)=>[n,Z([16773598,13942712,15848372,15192776,16047820][a])]),t.texture("/ground/clay_roof_tiles_diff.webp"),t.texture("/ground/clay_roof_tiles_nor_gl.webp",!0)),o("shingle",2.5,[[5853257,Z(16244414)],[3683120,Z(13220781)],[6249043,Z(16445152)]],t.texture("/ground/roof_slates_02_diff.webp")),o("wood",1.85,[6570545,5321765,6636846,8478790,5979693,6177843,4402468,5912873,6508861,4548181,6566697,7630178,6577748,6116936].map(n=>[n,Z(n,5.9).lerp(Z(15194310),.42)]),t.texture("/ground/weathered_brown_planks_diff.webp"),t.texture("/ground/weathered_brown_planks_nor_gl.webp",!0))}face(t,o,s,n,a){const i=this.finishes.get(a);if(!i)return this.w.details.face(t,o,s,n,a,this.active);const r=i.type+":"+Math.floor(t.x/360)+":"+Math.floor(t.z/360);this.buckets.has(r)||this.buckets.set(r,{pos:[],col:[],idx:[],uv:[],mat:i.mat});const h=this.buckets.get(r),{pos:c,col:l,idx:f,uv:d}=h,u=c.length,p=o.clone().sub(t).cross(s.clone().sub(t)).normalize(),m=new K(p.z,0,-p.x).normalize();m.lengthSq()||m.set(1,0,0);const g=p.cross(m);g.y<0&&g.negate();const b=Math.sin(t.z*.58+t.x*.7),x=(v,w)=>{const z=v.clone().sub(t),M=w*(.93+.07*b);c.push(v.x,v.y,v.z),d.push(z.dot(m)/i.scale+b,z.dot(g)/i.scale),l.push(i.tint.r*M,i.tint.g*M,i.tint.b*M)};let y=c.length/3;if(n&&o.y-t.y>2.5&&(i.type==="plaster"||i.type==="wood"))for(const[v,w]of[[0,.5],[.13,1],[.8,1],[.94,.72],[1,.36]])x(t.clone().lerp(o,v),w),x(n.clone().lerp(s,v),w),v<1&&f.push(y,y+2,y+3,y,y+3,y+1),y+=2;else{const v=i.type==="wood"||i.type==="stone"?.61:.91;x(t,v),x(o,o.y>t.y?1:v),x(s,1),f.push(y,y+1,y+2),n&&(x(n,n.y>t.y?1:v),f.push(y,y+2,y+3))}this.active&&Ne(h,this.active,u,c.length)}finish(){for(const t of this.buckets.values()){const o=new et(dt(t.pos,t.idx,t.col,t.uv),t.mat);Ee(o,t),o.layers.enable(mt),o.name="Building • "+t.mat.name,o.castShadow=o.receiveShadow=!0,this.w.put(o,this.w.forest?this.w.range:955)}this.buckets.clear()}}function pr(e,t,o){const s=e.details,n=Math.cos(o),a=Math.sin(o),i=(c,l,f)=>new K(t.x+n*c-a*f,t.y+l,t.z+a*c+n*f),r=(c,l,f,d,u,p,m)=>s.box(i(c,l,f),d,u,p,o,m);function h(c,l,f,d,u,p=0){const m=l*.5,g=f*.5,b=i(0,c+d,-g+p),x=i(0,c+d,g-p);for(const y of[-1,1]){const v=i(y*m,c,g),w=i(y*m,c,-g);s.face(v,w,b,x,u),s.beam(v,w,.16,.17,3679257),s.beam(v,x,.15,.13,4861217),s.beam(w,b,.15,.13,4861217),s.face(i(-m,c,y*g),i(m,c,y*g),y>0?x:b,null,p===0?5912873:u)}s.beam(b,x,.15,.16,u)}return{at:i,box:r,roof:h}}function o5(e,t,o){const s=e.rand,{box:n,roof:a,at:i}=pr(e,t,t.heading),r=o?6570545:e.forest?8478790:In[Math.floor(s()*In.length)],h=o?5853257:e.forest?3683120:Vn[Math.floor(s()*Vn.length)],c=3.1+s()*1.4,l=3.24+s()*2.2,f=(o?3.7:3.26)+s()*.8;if(e.course?.box(i(0,-2.48,0),2*c+.13,2*l+.13,f+2.48,t.heading,"timber"),n(0,-.96,0,2*c+.13,3.04,2*l+.13,6906454),n(0,f/2+.24,0,2*c,f-.48,2*l,r),a(f,2*c+1.22,2*l+1.34,c*(.76+s()*.32),h,o?.28:s()>.4?.08:2.41),o){for(let b=0;b<2;b++){const x=b?1:-1;n(x*.97,1.79,l+.055,1.89,2.88,.124,5321765),e.details.beam(i(x*.12,.58,l+.14),i(x*1.76,3.1,l+.14),.106,.094,8411707)}for(const b of[-1,1]){n(b*2.02,1.8,l+.085,.19,3.38,.22,4402468);for(const x of[.78,2.95])n(b*1.61,x,l+.19,.68,.069,.032,2631200);for(const x of[-l,-l*.45,0,l*.45,l])n(b*c,f*.5,x,.21,f,.18,5321765)}n(0,3.42,l+.08,4.52,.25,.23,4402468);return}n(-c*.57,f+1.43,-l*.48,.6,3.85,.56,10585459),n(-c*.57,f+3.36,-l*.48,.74,.18,.68,6568226),n(0,1.51,l+.06,1.17,2.15,.16,4402468),n(0,1.98,l+.16,.77,.66,.05,4149588);const d=s()>.45?4548181:6566697,u=e.forest||c>3.64,p=u?c+.41:1.04,m=u?1.79:1.05,g=e.details;g.face(i(-p,2.8,l+m),i(p,2.8,l+m),i(p,3.24,l-.02),i(-p,3.24,l-.02),h),n(0,2.76,l+m,p*2+.04,.155,.135,5321765),n(0,2.78,l+m+.082,p*2+.1,.079,.065,3619897),u&&n(0,.01,l+.78,2*c+.11,.72,1.57,6906454),n(0,f-.19,0,2*c+.12,.11,2*l+.1,14604231),n(0,.61,0,2*c+.15,.125,2*l+.16,10195325);for(const b of[-1,1]){const x=b*(p-.36);if(g.beam(i(x,3.17,l),i(x,2.71,l+m),.102,.1,5321765),u){for(const v of[x,b*.94])n(v,1.55,l+m-.32,.145,2.46,.145,6636846),n(v,2.57,l+m-.32,.23,.165,.22,6636846);n((x+b*.94)/2,1.17,l+m-.32,Math.abs(x)-.94,.118,.145,5321765);for(let v=1;v<11;v++)n(b*(.94+(Math.abs(x)-.94)*v/11),.75,l+m-.32,.107,.82,.057,6636846)}else g.beam(i(x,2.29,l),i(x,2.83,l+m*.8),.095,.095,5321765);const y=b*c*.63;n(y,1.99,l+.05,1.43,1.56,.12,14802120),n(y,1.99,l+.13,1.26,1.39,.06,3229259),n(y,1.99,l+.18,.088,1.42,.041,15327698),n(y,2.22,l+.18,1.28,.074,.04,15327698),n(y,1.18,l+.13,1.68,.125,.31,13287851),n(y,2.83,l+.1,1.6,.09,.21,14802120);for(const v of[-1,1]){n(y+.98*v,2,l+.072,.49,1.55,.09,d);for(const w of[1.43,2.51])n(y+.98*v,w,l+.136,.48,.074,.04,3879977)}n(b*(c+.11),f/2,l-.18,.096,f,.096,5526608),n(b*(c+.62),f,l*.015,.118,.125,2*l+1.36,4473921);for(let v=-1;v<2;v++)n(b*(c+.06),2,v*l*.62,.13,1.49,1.27,14604231),n(b*(c+.14),2,v*l*.62,.068,1.28,1.13,2965313),n(b*(c+.18),2,v*l*.62,.045,1.31,.087,14209206),n(b*(c+.18),2.22,v*l*.62,.045,.066,1.14,14209206),n(b*(c+.14),1.22,v*l*.62,.3,.11,1.46,11182477)}n(0,.35,l+.47,1.8,.24,.92,9734008),n(0,.18,l+(u?1.72:.8),2,.19,.99,9405047)}function s5(e,t){const{box:o,roof:s,at:n}=pr(e,t,t.heading),a=e.details,i=5979693,r=3683120;o(0,-.78,0,8.52,3.54,16.3,7696225),o(0,3.45,0,8.24,5.25,16,i);for(let c=0;c<8;c++)o(0,1.1+c*.59,0,8.36,.1,16.09,4139552);s(5.85,10.8,18,5.42,r,2.25);for(const c of[-1,1])for(let l=0;l<5;l++){const f=c*4.29,d=-6.38+l*3;o(f,3.56,d,.11,2.28,1.16,11241316),o(f+c*.09,3.56,d,.12,2.06,1,2238244),o(f+c*.16,3.56,d,.064,2.08,.08,11572329),o(f+c*.16,3.94,d,.064,.08,1.02,11572329)}o(0,6.17,6.2,4.4,11.9,4.4,6177843),o(0,12.25,6.2,5.74,.3,5.74,3547420),o(0,12.02,6.2,5.21,.17,5.21,6636846),o(0,13.07,6.2,4.95,.11,4.95,8478790),o(0,14.48,6.2,5.51,.22,5.51,6636846),o(0,2.52,8.48,2.17,3.32,.19,4402468),o(0,4.39,8.55,2.74,.23,.27,8478790);for(const c of[-1,1]){o(c*1.17,2.52,8.55,.19,3.61,.27,8478790);for(let l=-6;l<=6;l++)o(c*2.39,12.74,6.2+l*.36,.08,.72,.08,6636846),o(l*.36,12.74,6.2+c*2.39,.08,.72,.08,6636846)}o(0,13.43,6.2,4.1,2.18,4.13,2236184);for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++)o(2.28*c,13.46,6.2+l*2.28,.19,2.31,.19,10846810);const h=(c,l,f,d,u)=>{const p=n(c,l+u,f);for(let m=0;m<8;m++){const g=m*rt/8,b=g+rt/8;a.face(n(c+Math.cos(g)*d,l,f+Math.sin(g)*d),n(c+Math.cos(b)*d,l,f+Math.sin(b)*d),p,null,r)}};h(0,14.55,6.2,4.66,2.22),h(0,15.2,6.2,2.47,11.8);for(const c of[-1,1])for(const l of[-1,1])h(c*2.17,15.04,6.2+l*2.17,.73,3.38);o(0,27.42,6.2,.13,1.83,.13,12560501),o(0,27.78,6.2,1.34,.13,.13,12560501)}function n5(e,t,o,s){const n=e.details,a=e.track,i=s*(a.width/2+2.85);let r;for(let h=t;h<=o;h+=2.92){const c=a.sample(h),l=H(c,i);l.y=e.ground(l.x,l.z);const f=1.04+e.rand()*.23;if(n.active=r?e.course?.panel(r,l,f):e.course?.post(l,.083,f,"wood",12,330),n.box([l.x,l.y+.46,l.z],.146,f+.28,.143,c.heading,6636846),r){if(o-t<20&&Math.sin(t*.351)>-.45)for(let d=1;d<13;d++){const u=r.clone().lerp(l,d/13);u.y+=.46,u.x-=s*Math.cos(c.heading)*.075,u.z-=s*Math.sin(c.heading)*.075,n.box(u,.059,1.11+.046*Math.sin(h+d*23),.156,c.heading,6636846)}for(const d of[.45,.9]){const u=new K(0,d,0);n.beam(r.clone().add(u),l.clone().add(u),.066,.136,8478790)}}n.active=null,r=l}}function Ms(e,t,o,s){const n=e.details;let a;for(let i=t;i<o;i+=38){if(e.hamlet)for(let f=0;f<5;f++){const d=H(e.track.sample(i),s*7.04);if(!e.hamlet.clear(d.x,d.z,1.25))break;i+=1.75}const r=e.track.sample(i),h=H(r,s*7.04);h.y=e.ground(h.x,h.z);const c=7.1+e.rand()*.4;e.course?.post(h,.132,c,"timber"),n.box([h.x,h.y+c*.5-.3,h.z],.225,c+.74,.212,r.heading,6508861),n.box([h.x,h.y+c-.48,h.z],2.42,.15,.14,r.heading,5654847);const l=[];for(const f of[-1,0,1]){const d=H({...r,...h,bank:0},f,c-(f?.28:0));if(n.box(d,.175,.28,.138,r.heading,6651255),l.push(d),!a)continue;const u=a[f+1],p=[u];for(let m=1;m<=12;m++){const g=u.clone().lerp(d,m/12);g.y-=Math.sin(m/12*Math.PI)*.82,p.push(g)}e.cables.run(p,.021)}a=l}}function mr(e){const o=new Uint8Array(262144);for(let n=0;n<o.length;n+=4)o.set([108,77,46,255],n);for(let n=0;n<10600;n++){const a=e()*256,i=e()*256,r=.57*Math.sin(rt*(3*a+2*i)/256)+.4*Math.cos(rt*5*a/256),h=8+e()*41,c=r+(e()-.5)*(n>8700?3.7:1.04),l=Math.sin(c),f=Math.cos(c),d=e()-.5,u=91+e()*154,p=u,m=u*.81+e()*12-5,g=u*.56+e()*17-9;for(let b=0;b<h;b++){const x=b/h,y=Math.floor(a+(l+d*x)*b)&255,w=((Math.floor(i+f*b)&255)*256+y)*4,z=.42+.47*Math.sin(x*Math.PI);o[w]+=(p-o[w])*z,o[w+1]+=(m-o[w+1])*z,o[w+2]+=(g-o[w+2])*z}}const s=new xe(o,256,256);return s.colorSpace=Kt,s.wrapS=s.wrapT=ne,s.magFilter=Ot,s.minFilter=ve,s.generateMipmaps=!0,s.needsUpdate=!0,s}function a5(e){const t=ot(391),o=mr(t),s=[[1.24,-.45],[1.63,.18],[1.72,.45],[1.61,.62],[1.75,.7],[1.69,1.02],[1.57,1.28],[1.65,1.32],[1.46,1.68],[1.32,1.97],[1.38,2.01],[1.23,2.26],[1,2.63],[.87,2.86],[.92,2.91],[.67,3.17],[.4,3.48],[.2,3.67],[0,3.73]],n=[],a=[],i=[],r=[],h=32;for(let f=0;f<s.length;f++){const[d,u]=s[f];for(let p=0;p<=h;p++){const m=rt*(p%h)/h,g=.042*Math.sin(5*m+u)+.029*Math.cos(11*m-u*2)+.031*Math.sin(17*m+5*u),b=d*(1+g),x=u+d*(.047*Math.sin(3*m+1.6*u)+.024*Math.sin(9*m-u)),y=(.85+g*1.6)*(f<2?.36:f===2?.71:[3,6,9,13].includes(f)?.64:1),v=n.length/3;if(n.push(Math.sin(m)*b+.094*Math.sin(u*1.7),x,Math.cos(m)*b*.94),i.push(y,y,y*(f<4?.81:1)),r.push(p/h*5,x*.77),p<h&&f<s.length-1){const w=v+h+1;a.push(v,v+1,w,w,v+1,w+1)}}}for(let f=0;f<450;f++){const d=[2,4,5,7,8,10,11,14,15][Math.floor(t()*9)],u=rt*t(),p=Math.sin(u),m=Math.cos(u),[g,b]=s[d],x=n.length/3,y=g*(1+.042*Math.sin(5*u+b)+.029*Math.cos(11*u-b*2)+.031*Math.sin(17*u+5*b)),v=b+g*(.047*Math.sin(3*u+1.6*b)+.024*Math.sin(9*u-b)),w=.013+.061*t(),z=.08+t()*.26,M=t(),k=t(),C=(t()-.5)*.24;for(const[_,S,A,D]of[[-w,-.066,.07,.63],[C,.19,-z,1.1],[w,-.066,.07,.73]])n.push(p*(y+S)+m*_+.094*Math.sin(b*1.7),v+A,m*(y+S)*.94-p*_),r.push(M+_,k+A),i.push(D,D,D);a.push(x,x+1,x+2)}const c=dt(n,a,i,r),l=new xt({map:o,bumpMap:o,bumpScale:.004,vertexColors:!0,side:it});return new ce(e,c,l,340,155,!0)}function i5(e){const{track:t,rand:o,details:s}=e,n=a5(e);for(let a=25;a<t.length;a+=11+o()*30){const i=t.sample(a),r=H(i,(o()>.5?-1:1)*(14+o()*66));if(e.nearest(r.x,r.z).d<9||e.hamlet?.clear(r.x,r.z,2.4)||e.buildings.some(u=>(r.x-u.x)**2+(r.z-u.z)**2<u.r*u.r))continue;const h=e.ground(r.x,r.z),c=.7+o()*.62,l=c*(1+.14*Math.sin(r.x)),f=o()*rt,d=Z(16774879,.84+.34*o());e.hamlet?.rails.clear(r.x,r.z,2.4*c)||(n.add(r.x,h-.17,r.z,0,f,0,l,c,l,d),s.box([r.x,h+2.37*c,r.z],.096,4.79*c,.096,0,6570020))}n.finish()}function r5(e){for(const t of e.hamlet.sites)e.buildings.push({x:t.x,z:t.z,r:Math.hypot(t.a,t.b)+.91}),e.course?.box({...t,y:t.y-2.2},2*t.a,2*t.b,6,t.heading,t.barn?"timber":"concrete"),t.kind==="church"?s5(e,t):P0(e,t);G0(e),e5(e);for(const[t,o,s]of[[26,378,1],[522,936,-1],[1053,1284,-1],[1553,1796,1],[1796,2067,1],[2209,2542,-1]])Ms(e,t,o,s);for(const[t,o,s]of[[377,438,-1],[918,980,-1],[1418,1521,1],[2038,2086,-1]])n5(e,t,o,s);L0(e),i5(e)}function c5(e){const t=new qn(e),o={...e,details:t};for(const s of e.plots.sites){if(s.kind!=="cabin")continue;const n={...s,heading:s.heading+Math.sign(s.side)*Math.PI*.5};e.buildings.push({x:s.x,z:s.z,r:7}),o5(o,n,s.s===117||s.s===2090)}t.finish()}function l5(e){if(e.buildings=[],e.andes){e.survey&&b0(e);return}if(e.steppe){Ms(e,-122,712,-1),Ms(e,861,1503,1),Ms(e,2504,3549,1),B0(e,mr(ot(472)));const t=new qn(e);T0(e,t),t.finish()}else if(e.forest)c5(e);else if(e.hamlet){const t=new qn(e);r5({...e,details:t}),t.finish()}}function f5(e){const{track:t,details:o}=e,[s,n]=t.gallery,a=ot(7429),i=[],r=[],h=[],c=[],l=(C,_,S)=>H(t.sample(C),_,S),f=C=>5.26+C*.062,d=Math.round((n-s)/6),u=(n-s)/d,p=(C,_,S,A,D,P,F)=>o.box(l(C,_,S),A,D,P,t.sample(C).heading,F),m=(C,_,S,A,D)=>o.beam(l(...C),l(..._),S,A,D),g=(C,_,S,A,D=1,P=[.99,1.04,1.11])=>{const F=l(...C),T=l(..._),L=l(...S),j=l(...A),R=i.length/3,I=.215+a()*.054,U=T.distanceTo(F)*I,V=j.distanceTo(F)*I,B=a(),N=a();for(const[q,E]of[F,T,L,j].entries()){const O=(typeof D=="number"?D:D[q])*(.91+.14*a());h.push(O*P[0],O*P[1],O*P[2]),i.push(E.x,E.y,E.z)}c.push(B,N,B+U,N,B+U,N+V,B,N+V),r.push(R,R+1,R+2,R,R+2,R+3)},b=(C,_,S,A,D=!0)=>{const P=S.map(T=>[C,...T]),F=S.map(T=>[_,...T]);for(let T=0;T<S.length;T++){const L=(T+1)%S.length;g(P[T],F[T],F[L],P[L],A[T])}D&&(g(...P,.79),g(...F,.75))},x=5986128,y=3946804,v=10773293;for(let C=0;C<d;C++){const _=s+C*u,S=_+u,A=C===0||C===d-1,D=(_+S)*.5;e.course?.box(l(D,5.775,-1),1.35,u+.02,6.6,t.sample(D).heading,"concrete"),b(_,S,[[-6.33,f(-6.33)],[7.38,f(7.38)],[7.38,f(7.38)+.57],[-6.33,f(-6.33)+.57]],[[.55,.55,.084,.084],.74,.94,.71],A),b(_,S,[[-6.34,5.34],[-6.09,5.34],[-6.09,5.65],[-6.34,5.65]],[.44,.73,1.2,.82],A);const P=[_,_+.47,(_+S)*.5,S-.47,S],F=5.1,T=[-.58,.19,.64,2.1,4.35,f(F)],L=[.087,.23,.46,.51,.29,.098];for(let j=0;j<4;j++)for(let R=0;R<5;R++){const I=(U,V)=>L[V]*(.42+X(0,1.87,Math.min(P[U]-_,S-P[U]))*.7)*(1+1.23*(1-X(0,6,Math.min(P[U]-s,n-P[U]))));g([P[j+1],F,T[R]],[P[j],F,T[R]],[P[j],F,T[R+1]],[P[j+1],F,T[R+1]],[I(j+1,R),I(j,R),I(j,R+1),I(j+1,R+1)],R===1?[.95,1.04,.87]:void 0)}g([_,6.45,-1],[S,6.45,-1],[S,6.45,f(6.45)],[_,6.45,f(6.45)],.79),b(_,S,[[4.68,-.3],[5.16,-.3],[5.16,.135],[4.68,.125]],[.2,.2,.43,.32],A),b(_,S,[[-5.98,-1.62],[-5.29,-1.62],[-5.29,.19],[-5.98,.19]],[.2,.48,.73,.68],A),m([_,4.635,.008],[S,4.635,.008],.094,.035,2170394),m([_,5.097,.58],[S,5.097,.58],.012,.025,2368290);for(const j of[2.83,2.95])m([_,5.01,j],[S,5.01,j],.072,.075,a()<.36?4797226:x);p(_+3,5.024,2.893,.157,.29,.062,y);for(let j=0;j<6;j++){const R=_+a()*u,I=a()*2.49+.43,U=.017+a()*.088;g([R,5.094,I],[R+U,5.094,I],[R+.71*U,5.094,4.85],[R-.029,5.094,4.85],[.42,.4,.14,.12],[1.09,.92,.79])}p(_+1.46,-6.41,5.44,.47,.12,.19,x),m([_,-6.19,6.13],[S,-6.19,6.13],.044,.053,x),m([_,-6.19,5.84],[S,-6.19,5.84],.033,.036,x),p(_+3,-6.19,5.86,.049,.65,.051,y),C%3===1&&(p(_+3,4.993,2.55,.19,.34,.45,4671812),p(_+3,4.884,2.55,.043,.29,.39,7828838),p(_+3,4.864,2.55,.027,.093,.13,v))}for(let C=0;C<=d;C++){const _=s+C*u,S=C===0||C===d,A=S?.48:.272;if(e.course?.box(l(_,-5.61,-1.56),.66,A*2,6.1,t.sample(_).heading,"concrete"),b(_-A,_+A,[[-5.95,-1.56],[-5.3,-1.56],[-5.23,4.55],[-6.04,4.55]],[.3,[.22,.22,.52,.52],.22,.76]),b(_-A,_+A,[[-6.035,3.54],[-5.23,3.54],[-4.07,4.63],[-6.17,4.63]],[.19,.33,.31,.66]),b(_-A,_+A,[[4.09,5.14],[5.115,3.82],[5.115,5.56],[4.09,5.56]],[.16,.16,.17,.19]),b(_-A,_+A,[[-6.2,f(-6.2)-.43],[5.23,f(5.23)-.43],[5.23,f(5.23)+.01],[-6.2,f(-6.2)+.01]],[[.53,.53,.094,.094],.15,.42,.71]),p(_,-6.19,5.89,.063,.63,.055,y),p(_,5.083,1.486,.033,2.5,.053,2959653),p(_,5.006,2.86,.173,.35,.095,x),p(_,5.036,1.09,.127,.34,.162,2630945),p(_-.089,5.036,1.09,.087,.19,.032,13773067),!S)continue;const D=C===0?-1:1,P=_+A*D,F=P+D*6.4;g([F,7.93,-1.2],[P,6.11,-1.2],[P,6.11,f(6.11)],[F,7.93,1.27],.78),g([P,5.1,-1.2],[_,5.1,-1.2],[_,5.1,f(5.1)],[P,5.1,f(5.1)],.54),g([P,6.11,f(6.11)],[P,7.01,f(7.01)],[F,8.85,1.27],[F,7.93,1.27],.91),g([P,5.1,-1.2],[P,7.01,-1.2],[P,7.01,f(7.01)],[P,5.1,f(5.1)],.66),g([P,5.1,f(5.1)],[P,7.01,f(7.01)],[_,7.01,f(7.01)],[_,5.1,f(5.1)],.84),g([P,7.01,-1.2],[F,8.85,-1.2],[F,8.85,1.27],[P,7.01,f(7.01)],.8),g([_,6.45,-1.2],[P,7.01,-1.2],[P,7.01,f(7.01)],[_,6.45,f(6.45)],.8);for(const T of[-1,1]){const L=T*5.586,j=P+D*.083;p(j,L,1.85,.56,2.1,.056,1579545);for(let R=0;R<4;R++){const I=.85+R*.48,U=(V,B)=>l(j+D*.034,L+T*V,B);o.face(U(-.255,I),U(.255,I+.324),U(.255,I+.538),U(-.255,I+.215),R%2?14801596:14274479)}for(const R of[.873,2.838])p(j+.036*D,L,R,.041,.041,.021,x)}}const w=e.texture("/ground/concrete_layers_diff.webp"),z=e.texture("/ground/concrete_layers_nor_gl.webp",!0),M=new Mt({map:w,normalMap:z,vertexColors:!0,normalScale:new gt(.97,.97),roughness:.82,envMapIntensity:.35,side:it});M.onBeforeCompile=C=>ft(C,e,1.5);const k=new et(dt(i,r,h,c),M);k.name="DN7C • Avalanche gallery",k.castShadow=k.receiveShadow=!0,k.layers.enable(mt),e.put(k,685)}function gr(e){const t=[],o=[],s=[],n=[],a=Array.from({length:10},()=>new Wt),i={value:0},r=new Wt,h=new Wt,c=new K;e.disturbStream=(m,g)=>{if(i.value=0,h.w=0,m?.waterLoad){const{x,z:y}=m.location,v=e.creek.nearest(x,y);if(v){c.set(0,0,-1).applyQuaternion(m.rotation);const w=Math.max(.2,Math.hypot(c.x,c.z));r.set(x,y,c.x/w,c.z/w),h.set(v.flowX,v.flowZ,w,at(m.waterLoad*5))}}const b=m?.splashes;if(b)for(let x=b.length-1;x>=0&&i.value<a.length;x--){const y=b[x],v=g-y.at;v<0||v>2.32||a[i.value++].set(y.x+v*y.flowX*.78,y.z+v*y.flowZ*.78,v,y.strength)}};const l=e.creek.rows,f=l.map(()=>[]);e.stones&&h5(e,l,f);const d=new Mt({roughness:.23,metalness:.025,side:it,vertexColors:!0,envMapIntensity:.46});d.onBeforeCompile=m=>{ft(m,e,.29),Ut(m,e,.71),m.uniforms.spills={value:a},m.uniforms.obstacle={value:r},m.uniforms.channel={value:h},m.uniforms.spillCount=i,m.uniforms.riverField={value:to(e)},Object.assign(m.uniforms,e.shallows?.uniforms||{roadReflection:{value:null},roadMatrix:{value:new zt},reflectionStrength:{value:0}});const g=`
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
      `)},d.defines={USE_UV:1};const u=24,p=e.gorge?174:l.length;for(let m=0;m<l.length;m++){const g=l[m];for(let b=0;b<=u;b++){const x=(b/u*2-1)*(g.radius+.89),y=g.x+g.dx*x,v=g.z+g.dz*x,w=W(y*1.63,v*1.37);let z=at((W(y*.51,v*.57)-.57)*2.4)*.26,M=0;for(const{offset:C,length:_,w:S}of f[m]){const A=(g.length-_)/S,P=at((4.1-A)*.227)*at(A+1.6)*at(1-Math.abs(x-C)/(S*(1.46+.15*A)));z+=P*(.9+.3*w),M+=P*(.13-.046*A)}z=at(z);const k=g.y+(w-.5)*(.047+.097*z+.49*g.steep)+M;if(t.push(y,k,v),o.push(Math.max(0,k-e.ground(y,v)),g.steep,z),n.push(x,g.length),m&&b){const C=t.length/3-1;s.push(C-1,C-u-2,C,C,C-u-2,C-u-1)}}if(m%p===0&&m>0||m===l.length-1){const b=dt(t,s,o,n),x=new et(b,d);x.name=e.gorge?"Bicaz • river":"Păltiniș • stream",x.receiveShadow=!0,e.put(x,e.gorge?324:145),t.splice(0,t.length-(u+1)*3),o.splice(0,o.length-(u+1)*3),n.splice(0,n.length-(u+1)*2),s.length=0}}}function h5(e,t,o){const s=zo(e,3),n={...e,creek:null},a=[4,6,8].map(r=>new ce(n,ts(e.stones[r]),s,76,42,!0)),i=ot(408);for(let r=0;r<t.length;r++){const h=t[r];for(let c=0;c<4;c++){const l=(i()-.5)*1.95,f=(c===1?l:Math.sign(l)*(.73+i()*.55))*h.radius,d=.09+Math.pow(i(),2.03)*(c===1?1.18:c===2?.35:.81),u=h.x+h.dx*f,p=h.z+h.dz*f,m=e.ground(u,p);if(m>h.y+1.57||e.nearest(u,p).d<xr(e)+d)continue;const g=Z(13355183,.46+.6*i()),b=a[Math.floor(i()*3)],x=i()*.12,y=i()*6.28,v=d*(.58+i()*.48);if(b.add(u,m-.07*d,p,x,y,0,d,v,d*(.6+i()*.77),g),m+v>h.y-.09&&m<h.y+.24)for(let w=Math.max(0,r-1);w<Math.min(t.length,r+5);w++)o[w].push({offset:f,length:h.length,w:.06+d*.87})}}for(const r of a)r.finish()}const xr=e=>e.track.width*.5+1.19;function d5(e){const{track:t,details:o}=e,[s,n]=t.bridge,a=xr(e),i=ot(3159);ji(e,a+.21,t.width*.5+.478,.158,.57);const r={},h=[],c=[],l=[],f=[],d=(y,v,w)=>H(t.sample(y),v,w),u=(y,v,w,z,M,k,C)=>o.box(d(y,v,w),z,M,k,t.sample(y).heading,C);function p(y,v,w,z,M,k=.9,C=.67){const _=[y,v,w,z].map(L=>d(...L)),S=h.length/3,A=2+i()*1.76,D=i(),P=i(),F=_[0].distanceTo(_[1])/A,T=_[0].distanceTo(_[3])/A;for(let L=0;L<4;L++){const j=_[L],R=Z(M,(L>1?k:C)*(.84+.31*i()));h.push(j.x,j.y,j.z),c.push(R.r,R.g,R.b),l.push(D+(L===1||L===2?F:0),P+(L>1?T:0))}f.push(S,S+1,S+2,S,S+2,S+3)}function m(y,v,w,z,M,k,C=16774367){const _=[[y,w],[v,w],[v,z],[y,z]];for(let S=0;S<4;S++){const A=_[S],D=_[(S+1)%4];p([...A,M],[...D,M],[...D,k],[...A,k],C,1.04,.59)}p(..._.map(S=>[...S,k]),C,1.08,1.06),p(..._.map(S=>[...S,M]),C,.49,.43)}const g=t.width*.5;m(s-1,n+1,-a-.21,a+.21,-.57,-.077);for(const y of[s-1.11,n+1.11]){m(y-1.5,y+1.5,-a-.48,a+.48,-7,-.32,13287851);for(const v of[-1,1]){const w=v*a;e.course?.box(d(y,w,-.38),.58,.76,1.53,t.sample(y).heading,"concrete"),m(y-.38,y+.38,w-.29,w+.29,-.38,1.08,16776434),m(y-.45,y+.45,w-.32,w+.32,1.078,1.153,12040366);const z=y+(y<s?-.395:.395),M=t.sample(y).heading;u(z,w,.627,.452,.831,.026,16181723);for(let k=0;k<3;k++){const C=.257+k*.245,_=z+(y<s?-.019:.019),S=d(_,w-.217*v,C),A=d(_,w+.217*v,C+.186),D=new K(0,.114,0);o.face(S,A,A.clone().add(D),S.clone().add(D),11478037)}o.box(d(y,w,1.249),.145,.192,.085,M,3681831),u(y-.047,w,1.249,.121,.137,.025,v>0?14956306:16248279)}}for(const y of[-1,1]){const v=y*a;for(let w=0;w<10;w++){const z=s-1+w*2;m(z,z+1.986,y*(g+.49),y*(a+.183),-.12,.158,w%3?16774636:14803667);for(let C=0;C<2;C++){const _=z+C,S=C?3553590:14275518;p([_,y*(g+.478),-.029],[_+.986,y*(g+.478),-.029],[_+.986,y*(g+.478),.153],[_,y*(g+.478),.153],S,1.36,.98)}if(w){const C=z,_=h.length,S=e.course?.box(d(C,v,.158),.17,.166,.92,t.sample(C).heading,"concrete",74,11900);S&&(S.railFace=2),m(C-.083,C+.083,v-.085,v+.085,.158,1.014),Ne(r,S,_,h.length),o.active=S,u(C,v,1.046,.202,.064,.21,6906964),u(C,v,.178,.24,.046,.251,6644562),w%2===0&&u(C,v-y*.096,.835,.035,.126,.069,y>0?14300193:15720143)}const M=z+(w?.083:.27),k=z+2-(w===9?.27:.083);o.active=e.course?.panel(d(M,v,.224),d(k,v,.224),.85,52,7300,"steel"),o.active&&(o.active.railFace=3);for(let C=1;C<=6;C++){const _=z+C*.292;u(_,v,.634,.026,.813,.031,i()<.25?7951410:5658951)}for(const C of[.271,.785,1.043])o.beam(d(M,v,C),d(k,v,C),C>1?.132:.071,C>1?.081:.054,C>1?8666413:7623236),o.beam(d(M,v,C+.035),d(k,v,C+.035),.076,.016,10714713);o.active=null}for(const w of[1.32,a-.66]){const z=y*w;o.beam(d(s,z,-.8),d(n,z,-.8),.079,.77,4669494);for(const M of[-.57,-1.16])o.beam(d(s,z,M),d(n,z,M),.34,.086,5983035)}}const b=new Mt({map:e.texture("/ground/concrete_layers_diff.webp"),normalMap:e.texture("/ground/concrete_layers_nor_gl.webp",!0),vertexColors:!0,side:it,roughness:.72,envMapIntensity:.35});b.onBeforeCompile=y=>ft(y,e,1.34);const x=new et(dt(h,f,c,l),b);Ee(x,r),x.name="Păltiniș • bridge",x.castShadow=x.receiveShadow=!0,x.layers.enable(mt),e.put(x,172),gr(e)}function vr(e,t){const o=new Mt({roughness:.27,metalness:.012,vertexColors:!0,side:it,transparent:t,depthWrite:!t,envMapIntensity:.61});return o.forceSinglePass=!0,o.defines={USE_UV:1},o.onBeforeCompile=s=>{ft(s,e,.71),s.uniforms.flowNoise={value:to(e)},s.fragmentShader=`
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
      `)},o.customProgramCacheKey=()=>t?"braided falls":"mountain water",o}function u5(e){const{rows:t,pools:o,project:s}=e.cascade,n=[],a=[],i=[],r=[],h=21;let c=-1;for(const f of t){const{u:d,y:u,v:p,grade:m,time:g,width:b,length:x}=f;if(Math.abs(d)<5.36){c=-1;continue}const y=n.length/3,v=X(.12,1,m),w=o.reduce((z,M)=>Math.max(z,1-X(.2,2.18,Math.abs(M.u-d))),0);for(let z=0;z<=h;z++){const M=2*z/h-1,k=1-Math.abs(M),C=W(M*3.1+3.46,x*.57),_=W(M*12.18,x*2.54),S=1-X(.65,1,Math.abs(M)),A=W(.88*M+1.34,.83*x),D=v*(.27*(A-.5)+.081*Math.sin(.82*x+M)),P=s(d-((C-.45)*.41+.3*(A-.33))*v,p+M*(b+.44)+D,u),F=(C-.38)*.33+(_-.5)*.136-.39*(1-S);n.push(P.x,P.y+F,P.z),a.push(M*2.42+D*.28,g);const T=at(.196+.31*v+.42*C+.92*w+.051*_);if(i.push(v,T,X(0,.31,k)),z&&c>=0){const L=c+z,j=y+z;r.push(L-1,L,j-1,L,j,j-1)}}c=y}const l=new et(dt(n,r,i,a),vr(e,!1));l.name="Alpine torrent",l.receiveShadow=!0,l.layers.enable(mt),e.put(l,431)}function p5(e){const{project:t,profile:o}=e.cascade,s=ot(83759),n=[],a=[],i=[],r=[];for(const[c,l]of[[11.75,13.71],[19.64,21.97],[29.99,34.02],[41.81,46.84]]){const f=o(l),d=o(c),u=f.y-d.y,p=Math.sqrt(2*u/9.81);for(let m=0;m<23;m++){const g=.81*(m/11-1)+.079*Math.sin(1.13*m+c)+.038*(s()-.5),b=(s()-.5)*.84,x=.011+.095*s()**1.4,y=.085+1.18*s();for(let v=0;v<=32;v++){const w=v/32,z=4*w*(1-w),M=l-(l-c+y)*w-.14*z*Math.cos(4*m),k=f.v+(d.v-f.v)*w+.22*Math.sin(w*5+m)*z,C=(f.width*(1-w)+d.width*w)*(1+.17*Math.sin(m+w*4)),_=f.y-(u+.17)*w*w+.13,S=n.length/3;for(const A of[-1,0,1]){const D=g*C+b*w+A*x*(1+.9*w+.29*Math.sin(v*2.47+m)),P=t(M+.054*Math.sin(.53*v+m+A),k+D,_);if(n.push(...P),i.push(m*1.71+D*2.58,w*p),a.push(.93,1,(A===0?1:.016)*X(-.1,.08,w)*(1-X(.93,1,w))),v&&A>-1){const F=S+A+1;r.push(F-4,F-3,F-1,F-3,F,F-1)}}}}}const h=new et(dt(n,r,a,i),vr(e,!0));h.name="White water",h.renderOrder=1,e.put(h,325)}function m5(e){const{pools:t,project:o}=e.cascade,s=ot(71048),n=[],a=[],i=[],r=[],h=[];for(const d of t)for(let u=0;u<512;u++){const p=(s()-.5)*d.width*1.64,m=o(d.u-.4*s(),d.v+p,d.y+.13),g=o(d.u-1.6*s(),d.v+p+(s()-.5)*3.9,d.y+.66+3.68*s()).sub(m),b=s(),x=u<41,y=x?.52+.81*s():.009+.044*s()**2,v=x?1.46+.47*s():.42+.69*s(),w=n.length/3;for(const[z,M]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(...m),a.push(z,M),r.push(...g),h.push(b,y,v);i.push(w,w+1,w+2,w,w+2,w+3)}const c=dt(n,i,null,a);c.setAttribute("eject",new wt(r,3)),c.setAttribute("parcel",new wt(h,3)),c.boundingSphere.radius+=6;const l=new At({transparent:!0,depthWrite:!1,uniforms:{clock:e.lampUniforms.rainClock},vertexShader:`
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
    `}),f=new et(c,l);f.name="Spindrift",f.renderOrder=2,e.put(f,154)}function g5(e){const{project:t,profile:o}=e.cascade,s=ot(131),n=zo(e,2),a=zo(e,3);for(const h of[n,a])h.roughness=.45,h.envMapIntensity=.56;const i=[2,3,5,7].map(h=>new ce({...e,cascade:null},ts(e.stones[h]),h===2?n:a,h===2?285:148,115,!0));function r(h,c,l,f){const d=o(h);!f&&d.grade>.85&&(c=Math.sign(c)*Math.max(Math.abs(c),d.width+.46+l*1.09));const u=t(h,d.v+c,d.y);if(e.nearest(u.x,u.z).d<e.track.width*.5+1.4+l*1.35)return;const m=e.ground(u.x,u.z),g=f?Math.max(.15,u.y-m+l*(.21+.53*s())):l*(.53+.67*s());if(f&&g>l*2.35)return;const b=l*(.72+.42*s()),x=Z(f?12635344:14278366,.31+.66*s()),y=l>1.17?0:1+Math.floor(s()*3),v=f?m:m-g*.27;i[y].add(u.x,v,u.z,.63*s()-.29,rt*s(),.81*s()-.42,l,g,b,x)}for(const h of[-1,1]){for(let c=6.9;c<69;c+=.18+s()*1.08){const l=.21+1.99*s()**1.69;r(c,h*(o(c).width+l*.81+.84*s()-.45),l,!1)}for(let c=9;c<67;c+=.92+2.01*s())o(c).grade<.75&&r(c,h*(.06+s()*.94)*o(c).width,.38+.92*s(),!0)}for(const[h,c,l]of[[11.75,2.89,1.14],[11.28,3.21,1.33],[12.15,3.46,1.28],[12.42,3.61,1.66],[12.01,4.52,1.79],[11.94,-3.18,1.13],[12.55,-3.25,1.32],[12.78,-3.78,1.54],[13.46,-3.14,1.23],[13.26,4.05,1.35],[13.96,2.73,1.44]])r(h,c,l,!1);for(const h of i)h.finish()}function x5(e){const{project:t,frame:o}=e.cascade,s=(n,a,i,r,h,c,l)=>e.details.box(t(n,a,i),r,h,c,o.heading,l);for(const n of[1,-1]){s(n*5.58,0,-.31,1.08,.67,6.17,5328712),s(n*5.63,0,.026,1.09,.135,6.24,9933959),s(n*5.69,0,-1.34,.33,1.89,3.8,1975076);for(const a of[-1,1])s(n*6.02,1.59*a,-1.32,1.32,2.77,.57,6842206),s(n*6.06,1.59*a,.097,1.46,.12,.66,9210238)}}function v5(e){e.stones&&g5(e),x5(e),u5(e),p5(e),m5(e)}let fn;async function b5(){return fn||(fn=sa(await We("/topography/wood.bin","Missing woodland scans"))),fn}function y5(){const t=new Uint8Array(262144),o=ot(237);for(let n=0;n<256;n++)for(let a=0;a<256;a++){const i=2*n/256-1,r=2*a/256-1,h=Math.hypot(i,r),c=Math.hypot(i+.096,r-.131)+.046*W(4*i,3*r),l=Math.sin(134*c+Math.sin(17*c+Math.cos(7*c)*.46)),f=h>.92+.045*W(7*i,7*r),d=.79+.32*o()+.21*W(i*28,r*1.3)+.21*W(i*2,r*4)-.19*Math.max(0,l)**3-.084*(Math.cos(14*c)+1),u=c>.2&&Math.sin(Math.atan2(r-.131,i+.096)*8+c*.18)>.999,p=at(d*(u?.53:1)*(f?.38:1),.2,1.3),m=c>.74?1.12:1;t.set([Math.min(255,176*m*p),132*m*p,94*m*p,255],(n+a*256)*4)}const s=new xe(t,256,256);return s.colorSpace=Kt,s.generateMipmaps=!0,s.magFilter=Ot,s.minFilter=ve,s.needsUpdate=!0,s}function w5(e){const t=ot(7241),o=new xt({map:e.texture("/ground/fir_tree_01_bark_diff.webp"),side:it}),s=new xt({map:y5(),side:it});for(const l of[o,s])l.onBeforeCompile=f=>ft(f,e,1.15);const n=new Eo(.955,1,1,13,2,!0),{uv:a}=n.attributes;for(let l=0;l<a.count;l++)a.setY(l,a.getY(l)*3.49);const i={...e,plots:null},r=new ce(i,n,o,117,65,!0),h=new ce(i,new Ui(1,13),s,117,65),c=new K;for(const l of e.plots.sites){if(l.kind!=="stack")continue;const{x:f,y:d,z:u,heading:p,u:m,v:g,side:b,s:x}=l,y=Math.sign(b),v=.133+t()*.053,w=Math.floor(3.1+t()*3.32),z=Math.floor(1.37/v),M=3.54+t()*.76;e.course?.box(l,2*z*v,M+.03,.17+w*v*1.67,p,"timber");for(const C of[-1,1]){const _=C*M*.33;e.details.box([f-g*_,d+.059,u+m*_],2*z*v+.28,.164,.142,p,5389871);const S=z*v+.05;for(const A of[-S,S]){const D=new K(f+m*A-g*_,d-.08,u+g*A+m*_),P=D.clone().add(new K(.076*m*Math.sign(A),.81+t()*.37,.076*g*Math.sign(A)));e.details.beam(D,P,.115,.126,7886138)}}const k=[];for(let C=0;C<w;C++){const _=z-C;for(let S=0;S<_;S++){const A=(S-.5*(_-1))*v*1.97,D=M+t()*.32-.11,P=v*(.984+.055*t()),F=(t()-.47)*.34,T=.133+P+C*v*1.67,L=t()*rt;c.set(f+m*A-g*F,d+T,u+g*A+m*F);const j=.81+.96*t()+.13*C;r.add(c.x,c.y,c.z,Math.PI*.5,-p,L,P,D,P,Z(13350291,j));for(const R of[-1,1]){const I=c.x-g*R*D*.5005,U=c.z+m*R*D*.5005,V=v*(R<0?.973:.935),B=(.63+.59*t())*(C===0?.8:1);h.add(I,c.y,U,0,-p+(R<0?Math.PI:0),L,V,V,1,Z(14866118,B)),R>0&&t()<.104&&k.push([I-g*.005,c.y,U+m*.005])}}}for(const C of k)e.details.box(C,.068,.025,.016,p,x%2?9907478:13289120);if(x%3===0)for(let C=0;C<2;C++){const _=(z*v+.37+.28*C)*y,S=f+m*_,A=u+g*_,D=e.ground(S,A)+v*.8;r.add(S,D,A,Math.PI*.5,-p+.065*C,t()*rt,v*.79,3.8,v*.79,Z(15320485));for(const P of[-1,1])h.add(S+P*1.901*Math.sin(-p+.065*C),D,A+P*1.901*Math.cos(-p+.065*C),0,-p+.065*C,0,v*.76,v*.76,1,Z(14796460))}}r.finish(),h.finish()}function M5(e){const o=[["/ground/tree_stump_01_diff.webp","/ground/tree_stump_01_nor_gl.webp"],["/ground/dead_tree_trunk_02_diff.webp","/ground/dead_tree_trunk_02_nor_gl.webp"]].map(([i,r],h)=>{const c=e.texture(i),l=e.texture(r,!0);c.flipY=l.flipY=!1;const f=new Mt({map:c,normalMap:l,vertexColors:!0,normalScale:new gt(.97,.97),roughness:.67,envMapIntensity:.35});f.onBeforeCompile=u=>ft(u,e,.71);const d=ts(e.wood[h]);return new ce(e,d,f,72,48,!0)}),s=ot(8141),{track:n}=e,a=[116,344,625,969,1212,1501,1837,2104,2280,2501,2637,2961,3068];for(let i=5;i<n.length;i+=1.75+2.71*s()){const r=a.some(l=>Math.abs(i-l)<31);if(!r&&s()>.44)continue;const h=n.sample(i),c=s()<.5?-1:1;for(let l=0;l<(r?3:1);l++){const f=.59+.71*s(),d=s()<(r?.18:.53),u=n.width*.5+1.91+s()**1.45*12+(d?2.36:0),p=H(h,u*c,0,4*s()-2);if(e.plots.clear(p.x,p.z,d?1.86*f:.41*f)||e.nearest(p.x,p.z).d<n.width*.5+1.25+(d?2.3:.7)*f)continue;const m=e.ground(p.x,p.z),g=d?1:0,b=e.wood[g],x=d?-h.heading+Math.PI*.5+(s()-.5)*1.13:s()*rt,[y,v,w]=b.extent.map(z=>z*f/2e3);o[g].add(p.x,m+(d?.102:.043)*f,p.z,0,x,0,y,v,w,Z(s()<.48?13952435:16379604,.62+.64*s()),1)}}for(const i of o)i.finish()}function k5(e){w5(e),e.wood&&M5(e)}function z5(e){for(const t of e.control?.bays||[])t.awning&&(t.awning==="double"?(hn(e,t,-2.14,-.043,13287843,9848882),hn(e,t,1.66,.018,14145222,4214622)):hn(e,t,.48,-.115,15131091,6976104))}function hn(e,t,o,s,n,a){const i=e.details,r=ot(t.s*125+Math.round(100*o)),h=H(t,9.23,0,o);h.y=e.ground(h.x,h.z);const c=t.heading+s,l={...h,heading:c},f=(w,z,M)=>H(l,w,z,M),d=(w,z)=>{const M=f(w,0,z);return M.y=e.ground(M.x,M.z)-.036,M},u=1.49+.12*r(),p=2.24+.084*r(),m=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([w,z])=>f(u*w,p,u*z)),g=f(.058,3.187+.23*r(),-.046),b=8486520;i.active=e.course?.box(h,2*u,2*u,g.y-h.y,c,"sign",38,828);for(const[w,z]of m.entries()){const M=m[(w+1)%4],k=z.clone().lerp(h,.043),C=d((w===0||w===3?-1:1)*u*.956,(w<2?-1:1)*u*.956);i.beam(C,k,.053,.054,b),i.box(C,.145,.154,.145,c,4736065),i.beam(z,M,.054,.084,b),i.beam(z,g,.049,.051,b);const _=z.clone().lerp(C,.238);i.beam(_,z.clone().lerp(M,.154),.037,.041,b),i.beam(_,z.clone().lerp(m[(w+3)%4],.154),.037,.041,b);const S=.873+.098*r(),A=(F,T)=>{const L=F.clone();return L.y-=T,L},D=21;let P;for(let F=0;F<=D;F++){const T=F/D,L=4*T*(1-T),j=L*(.046+.014*Math.sin(37*T+w*7)+.008*Math.sin(115*T)),R=A(z.clone().lerp(M,T),j*.8),I=A(R.clone().lerp(g,.51),.111*L+j),U=A(R,.22+.013*Math.sin(F*1.77)),V=A(U,.064);if(P){const B=Z(n,S+.062*Math.sin(F*2.39));i.face(P.mid,I,g,null,B),i.face(P.hem,R,I,P.mid,B),i.face(P.edge,U,R,P.hem,B.multiplyScalar(.893)),i.face(P.fold,V,U,P.edge,a)}P={hem:R,mid:I,edge:U,fold:V}}i.beam(z,g,.023,.025,a)}i.active=null;const x=d(-.7,0),y=x.y+.835,v=(w,z,M)=>{const k=f(w,0,M);return k.y=y+z,k};i.active=e.course?.box(x,.78,2.1,1.16,c,"wood",27,524),i.box(v(-.7,0,0),.78,.084,2.1,c,7755315);for(const w of[-.84,.84])for(const z of[-1,1])i.beam(d(-.7-z*.32,w),v(-.7+z*.27,0,w),.075,.064,6047796);for(const w of[-.51,.21]){i.box(v(-.73,.135,w),.56,.161,.638,c,6373926);for(const z of[.11,.213])i.box(v(-1.02,z,w),.037,.067,.65,c,11768669);for(let z=0;z<4;z++){const M=w+.147*(z-1.5),k=.125+.092*r();i.box(v(-.794,.214+k*.5,M),.119,k,.118,c,z===1?6829338:10440475),i.box(v(-.794,.219+k,M),.12,.025,.119,c,11965777),i.box(v(-.855,.228+k*.48,M),.008,.063,.078,c,14339227)}}i.box(v(-.59,.281,.781),.156,.473,.155,c,a),i.box(v(-.59,.552,.781),.133,.075,.133,c,12104613),i.active=null}function S5(e){const{track:t}=e;t.layby?t.dress?.(e):(El(e),t.gallery&&!e.gorge&&f5(e),e.cascade&&v5(e),e.alpine&&z5(e),e.gorge?(ll(e),ml(e),rl(e),Zr(e),gr(e)):t.bridge&&d5(e),t.bridge&&e.forest&&k5(e),l5(e),e.steppe&&(al(e),el(e),nl(e)))}const br=[[167,1,3],[544,1,5],[808,-1,3],[1414,1,3],[1812,-1,4],[2191,1,4],[2440,1,3],[2602,1,4,"ivory"],[2880,1,5,"double"],[3111,1,4]],_5={circunvalar:[[46,1,4],[178,1,3],[352,-1,3],[590,1,4],[826,-1,5],[978,1,3],[1290,-1,3],[1552,1,4],[1830,-1,3],[2061,1,4],[2410,-1,3],[2676,1,4],[2925,-1,4],[3175,1,4],[-109,1,4]],balea:br.map(([e,t,o])=>[e,t,o]),santa:[[61,1,3],[218,-1,2],[403,-1,3],[678,-1,4],[963,-1,3],[1102,1,4],[1330,-1,3],[1570,-1,2],[1789,1,4],[2006,-1,3],[2288,1,4],[2583,-1,3],[2669,-1,4],[2875,1,4],[3053,1,4],[-109,-1,3]],bicaz:[[129,1,4],[252,-1,3],[561,1,4],[704,1,3],[828,-1,5],[910,1,3],[1117,-1,4],[1323,-1,5],[1571,-1,3],[2007,1,4],[2610,1,3],[2896,1,4]],dobrogea:[[63,-1,4],[223,1,3],[460,-1,2],[591,-1,5],[926,1,5],[1148,1,2],[1336,-1,3],[1501,1,4],[1664,-1,3],[1887,1,4],[2219,1,4],[2372,-1,5],[2746,-1,3],[3221,1,4],[-109,-1,3]],apuseni:[[39,1,3],[148,-1,4],[229,1,3],[445,1,4],[574,-1,4],[765,1,5],[1134,-1,3],[1283,1,3],[1473,-1,4],[1794,1,5],[1922,-1,2],[2139,1,4],[2402,-1,4],[2689,-1,3],[2893,1,4],[3015,1,3],[3169,1,4],[3307,-1,5],[-117,1,3]]};function C5(e){const t=ot(e.length+77),o=[];for(let s=60+80*t();s<e.length-150;s+=190+150*t()){const n=e.notes.find(i=>i.s>s-70&&i.s<s+70),a=n?n.dir==="right"?-1:1:t()<.5?-1:1;o.push([Math.round(n?n.s-6:s),a,3+Math.floor(t()*2.4)])}return[...o,[-109,1,4]]}const Oa=.655,we=25,Ga=12,yr=(e,t)=>(e.x-t.x)**2+(e.z-t.z)**2,P5=[-1,1,we,-we,we-1,we+1,-we-1,-we+1];function $a(e,t,o,s,n=.47){const a=e.near(t,o);if(!a)return!1;for(const i of a){if(i.y+i.h<s+.076||i.y>s+1.79)continue;const r=t-i.x,h=o-i.z;if(i.radius){if(r*r+h*h<(i.radius+n)**2)return!0}else if(Math.abs(r*i.co+h*i.si)<i.a+n&&Math.abs(h*i.co-r*i.si)<i.b+n)return!0}return!1}function A5(e,t,o,s){const n=t.ground,a=new Array(we*Ga);for(let i=0;i<we;i++){const r=(i-12)*Oa,h=e.edge?.(o+r,s)??e.width*.5,c=e.sample(o+r),l=Math.cos(c.heading),f=Math.sin(c.heading);for(let d=0;d<Ga;d++){const u=h+2.285+d*Oa;if(1-s*c.curvature*u<.62)continue;const p=c.x+s*l*u,m=c.z+s*f*u,g=n(p,m);if(t.traffic?.(p,m)||!Number.isFinite(g)||g<c.y-1.6||g>c.y+5||$a(t,p,m,g))continue;const b=(n(p+.216,m)-n(p-.216,m))/.432,x=(n(p,m+.216)-n(p,m-.216))/.432,y=Math.hypot(b,x);if(y>.68)continue;const v=i+we*d;a[v]={i,j:d,n:v,x:p,y:g,z:m,slope:y,sx:b,sz:x,links:[]}}}for(const i of a)if(i)for(const r of P5){const h=a[i.n+r];if(!h||Math.abs(h.i-i.i)>1||Math.abs(h.y-i.y)>.414)continue;const c=yr(i,h);if(c>1.55||Math.abs(i.y-h.y)>.61*Math.sqrt(c))continue;const l=(i.x+h.x)*.5,f=(i.z+h.z)*.5,d=(i.y+h.y)*.5;Math.abs(n(l,f)-d)>.179||$a(t,l,f,d,.345)||i.links.push(h.n)}return a}function D5(e,t){if(t.room!==void 0)return t.room;let o=0;const s=[t],n=new Set([t.n]),a=[0];for(let i=0;i<s.length;i++){const r=s[i],h=r.x-t.x,c=r.z-t.z;if(h*h+c*c>4.67**2){for(let l=0;l<12;l++)Math.abs(h*Math.cos(l*Math.PI/12)+c*Math.sin(l*Math.PI/12))>4.67&&(o|=1<<l);if(o===4095)return t.room=!0}if(!(a[i]>=10))for(const l of r.links)n.has(l)||(n.add(l),s.push(e[l]),a.push(a[i]+1))}return t.room=!1}function T5(e,t,o,s,n,a,i){const r=A5(e,t,o,s),h=ot(a),c=[],l=r.filter(d=>d&&d.j<=4&&d.slope<.51&&d.links.length>=3&&Math.abs(d.i-12)<10),f=e.sample(o);for(let d=0;d<n;d++){const u=12+(d-(n-1)*.5)*1.76,p=h()*1.97;let m=1/0,g;for(const b of l){const x=(b.i-u)**2+(b.j-p)**2*1.7+b.slope*3.25+h()*.78;x>=m||c.some(y=>yr(b,y)<.868**2)||D5(r,b)&&(g=b,m=x)}if(!g||m>46)break;c.push(g)}return{s:o,side:s,nodes:r,homes:c,seed:a,desk:i,x:f.x,z:f.z,y:f.y,ox:s*Math.cos(f.heading),oz:s*Math.sin(f.heading)}}function j5(e,t){const o=e.id==="balea"?1:-1,s=[[4.8,1,3,"start"],[14.8,o,3],..._5[e.id]||(e.andes?C5(e):[]),[-10,1,4],[e.length+6.6,o,3,"finish"]],n=[],a=[];for(const[i,r,h,c]of s){const l=i<0?e.length+i:i,f=e.length*8147+(l+41)*57+r*26819;let d;for(const p of c?[0,1.6,-1.6]:[0,6,-6,12,-12,21,-21]){const m=T5(e,t,l+p,r,h,f,c);if((!d||m.homes.length>d.homes.length)&&(d=m),d.homes.length===h)break}if(d.homes.length<(c?1:2))continue;d.ids=[];const u=ot(f+27003);for(let p=0;p<d.homes.length;p++){const m=d.homes[p],g=a.length;d.ids.push(g),a.push({id:g,group:n.length,home:m.n,seed:Math.floor(u()*1e8),yaw:Math.atan2(-d.ox,-d.oz)+r*(.4+u()*.44),role:c&&p===0?c:p===1&&u()<.52?"camera":u()<.48?"wave":"watch",step:u(),pace:4.29+1.44*u(),late:.052+.117*u()})}n.push(d)}return{groups:n,people:a}}function F5(e){const t=e.survey&&!e.alpine,o=t?new Qe(e.loader).load(e.steppe?"/env/steppe-sky.webp":"/env/meadow-sky.webp"):e.survey?null:new Qe(e.loader).load("/env/ridges.webp");o&&(o.wrapS=ne,t||(o.colorSpace=Kt));const s=new At({defines:e.survey?{OPEN_SKY:1}:{},uniforms:{landscape:{value:o},capture:{value:0},breeze:e.lampUniforms.rainClock,skyLight:{value:e.scene.environment},skySun:{value:new K(...Es(e.track)).normalize()},opening:{value:0},night:{value:e.climate.night?1:0},dusk:{value:e.climate.sunAt&&!e.climate.noon?1:0},overcast:{value:e.climate.overcast||0},azure:{value:(e.climate.azure||0)*(1-(e.climate.overcast||0))},haze:{value:e.scene.fog.color},altitude:{value:e.alpine?.039:.078},climate:{value:e.alpine?.65:e.forest?.84:.08},axis:{value:e.alpine?.19:.25},daylight:{value:e.alpine?0:e.forest?.5:1}},vertexShader:`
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
      uniform float altitude,climate,axis,daylight,capture,breeze,night,dusk,overcast,azure;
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
        // Bogota lies at 2600 m. The air between the clouds is a deeper blue
        // than over the meadow in the photograph. Measured on street photos.
        float gap=0.;
        if(azure>0.){
          // The photograph keeps colour in coarse blocks. Eight samples around
          // the ray stop the edge of the blue from following them.
          vec3 near=washed*1.5;
          for(int i=0;i<8;i++){
            float turn=float(i)*2.3562+.3,reach=i<4?.0011:.0024;
            near+=(exp2(textureGrad(landscape,st+vec2(cos(turn)*.25,sin(turn))*reach*4.,du,dv).rgb*8.)-1.)*.125*vec3(.92,.983,1.08);
          }
          gap=azure*smoothstep(1.06,1.5,near.b/max(near.r,.01));
        }
        vec3 thin=mix(vec3(.23,.46,.8),vec3(.065,.235,.58),1.-exp(-max(0.,ray.y)*3.2));
        washed=mix(washed,thin*clamp(cover/.55,.75,1.5),gap);
        // Keep some relief in the bright cloud around the sun, not the disc.
        float bright=max(0.,cover-.85);
        washed*=mix(1.,(min(cover,.85)+.3*bright)/max(cover,.01),azure*(1.-gap)*(1.-smoothstep(4.,12.,cover)));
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
    `,side:Wn,depthWrite:!1,depthTest:!0,toneMapped:!1});e.survey&&!e.alpine&&(s.defines.PLATEAU=1),e.forest&&!e.track.layby&&(s.defines.FOREST_SUN=1,e.updateSky=()=>{s.uniforms.opening.value=e.climate.opening||0});const n=new et(new Di(1,32,18),s);n.layers.enable(mt),e.captureSky=a=>{s.uniforms.capture.value=a?1:0},n.frustumCulled=!1,n.renderOrder=900,e.group.add(n)}function L5(e,t,o,s,n){const a=X(.6,6,s+e.track.startAltitude);return s+.09*n+a*(1.71*n+.62*(W(t*.044,o*.053)-.5))}const R5=zi+`
  uniform sampler2D bleached,soilDetail,soilN;
  uniform float seaLevel;
`,B5=`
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
`;function U5(e,t){e.map=t.texture("/ground/withered_grass_diff.webp"),e.normalMap=t.texture("/ground/withered_grass_nor_gl.webp",!0),e.normalScale.set(.66,.66);const o={bleached:{value:t.texture("/ground/grass_ground_diff.webp")},soilDetail:{value:t.texture("/ground/grass_path_3_diff.webp")},soilN:{value:t.texture("/ground/grass_path_3_nor_gl.webp",!0)},heathNoise:{value:to(t)},localLand:{value:ki(t)},seaLevel:{value:t.waterLevel}};e.onBeforeCompile=s=>{ft(s,t),Ut(s,t),Object.assign(s.uniforms,o),s.fragmentShader=R5+s.fragmentShader.replace("#include <map_fragment>",B5).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 sampled=mix(texture2D(normalMap,root).xyz,texture2D(soilN,soil).xyz,bare)*2.-1.;
        sampled.xy*=normalScale;
        normal=normalize(tbn*sampled);
      `)},e.customProgramCacheKey=()=>"razim-fields"}const I5=zi+`
  uniform sampler2D debrisMap,mossMap,cragMap,cragN;
  vec3 limestoneAt(sampler2D stone,vec3 p,vec3 blend){
    return texture2D(stone,p.zy).rgb*blend.x+
      texture2D(stone,p.xz).rgb*blend.y+texture2D(stone,p.xy).rgb*blend.z;
  }
`,V5=`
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
`;function q5(e,t){e.map=t.texture("/ground/leafy_grass_diff.webp"),e.normalMap=t.texture("/ground/leaves_forest_ground_nor_gl.webp",!0),e.normalScale.set(.79,.79);const o={debrisMap:{value:t.texture("/ground/leaves_forest_ground_diff.webp")},mossMap:{value:t.texture("/ground/mossy_rock_diff.webp")},cragMap:{value:t.texture("/ground/marble_cliff_06_diff.webp")},cragN:{value:t.texture("/ground/marble_cliff_06_nor_gl.webp",!0)},heathNoise:{value:to(t)},localLand:{value:ki(t)}};e.onBeforeCompile=s=>{ft(s,t),Ut(s,t),Object.assign(s.uniforms,o),s.fragmentShader=I5+s.fragmentShader.replace("#include <map_fragment>",V5).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 scan=mix(texture2D(normalMap,root).xyz,limestoneAt(cragN,strataG,blendG),rock)*2.-1.;
        scan.xy*=normalScale;
        normal=normalize(tbn*scan);
      `)}}function E5(e){return{mineral:{value:e.texture("/ground/forest_leaves_02_diff.webp")},mineralN:{value:e.texture("/ground/forest_leaves_02_nor_gl.webp",!0)},loam:{value:to(e)}}}function N5(e,t){Object.assign(e.uniforms,t),e.fragmentShader=`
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
    `)}const Ya={pos:3,col:3,uv:2,norm:3,yard:4};function W5(e,t,o){if(e===t)return o;const s=e.pos.length/3;for(const n in Ya){const a=t[n],i=e[n];if(!a?.length)continue;const r=Ya[n],h=o*r;for(let c=0;c<r;c++)i.push(a[h+c])}return s}function Xa(e,t,o,s,n,a,i,r){if(!n&&!i){e.push(t,o,s);return}const h=n?a*n.ratio:0,c=n?n.ids[h+1]:o;if(i){const{ratio:l,ids:f}=i;for(let d=r*l;d<(r+1)*l;d++)e.push(c,f[d+1],f[d])}else e.push(c,s,t);if(n)for(let l=h+1;l<h+n.ratio;l++)e.push(n.ids[l],n.ids[l+1],s)}function wr(e,t){for(const{i:o,j:s,n,base:a,batch:i}of e.values()){let c=function(p,m){const g=e.get(t(o+p,s+m));if(!g||g.n<=n)return;const b=g.n,x=b/n,y=p+m<0,v=p<0?b:m<0?b*(b+1):0,w=p?b+1:1,z=[];for(let M=0;M<=b;M++){const k=y?M:b-M;M%x===0?z.push(a+(p>0?n:m>0?n*r:0)+k/x*(p?r:1)):z.push(W5(i,g.batch,g.base+v+k*w))}return{ids:z,ratio:x}};const r=n+1,{idx:h}=i,l=c(-1,0),f=c(0,-1),d=c(1,0),u=c(0,1);for(let p=0;p<n;p++)for(let m=0;m<n;m++){const g=a+m+p*r,b=g+r;Xa(h,g,b,g+1,m===0&&l,p,p===0&&f,m),Xa(h,b+1,g+1,b,m===n-1&&d,n-p-1,p===n-1&&u,n-m-1)}}}function O5(e){const t=e.width*.5,o=e.id==="balea",s=e.id==="santa",n=e.sample(0),a=e.sample(e.length),i=o?br.map(([f,d,,u],p)=>({...e.sample(f),s:f,side:d,awning:u,reach:7.85+.48*Math.cos(p*23),span:7.84+Math.sin(p*37)})):[];function r(f){for(const d of i)if(f.lateral*d.side>0&&Math.abs(f.s-d.s)<26)return d}function h(f,d){for(const u of i)if(Math.abs(f-u.x)<42&&Math.abs(d-u.z)<42)return!0;return Math.abs(f-n.x)<55&&Math.abs(d-n.z)<55||Math.abs(f-a.x)<55&&Math.abs(d-a.z)<55}function c(f){const d=r(f);if(d)return Math.max(f.d-t-d.reach,Math.abs(f.s-d.s)-d.span);const u=f.s>e.length*.5,p=f.s-(u?e.length:0),m=f.lateral>0,g=m?s?6.27:6.74:o?3.11:s?4.8:5.86,b=u?18:m?23:19,x=u?29:m?23:24;return Math.max(f.d-t-g,-p-b,p-x)}function l(f,d,u,p){if(!h(f,d))return u;const m=p(f,d),g=m.d-t;if(g<.72)return u;const b=X(.72,1.56,g)*(1-X(.03,o?7:4,c(m))),x=r(m);if(x){const y=Math.max(0,g-1.6),v=m.y-.096+.236*y+.115*Math.sin(m.s*.61+g*.72),w=x.awning?X(1.75,4.1,g)*(1-X(5.48,7.23,Math.abs(m.s-x.s))):0;return J(u,J(v,x.y+.47+.024*y,w),b)}return J(u,m.y-.099+.008*g,b)}return{nearby:h,extent:c,grade:l,bays:i}}const pt=48,Ct=(e,t)=>e*32768+t;function G5(e){const{track:t,alpine:o,forest:s,survey:n}=e,a=[],i=new Map,r=new Map,h=t.circuit?0:t.layby?100:Ss+26;for(let x=-h;x<t.length+h+12;x+=4)a.push(t.sample(x));const c=t.width*.5,l=s&&t.bridge?Y1(t):null,f=t.id==="apuseni"&&!t.layby;function d(x,y){const v=Ct(x,y);let w=r.get(v);if(w)return w;const z=x*pt,M=y*pt;let k=1/0,C=0,_=0,S=0,A=0;for(let D=0;D<a.length;D+=3){const P=a[D],F=P.x-z,T=P.z-M,L=F*F+T*T;k=Math.min(k,L);const j=1/(L+2500),R=j*j;C+=P.x*R,_+=P.y*R,S+=P.z*R,A+=R}return w={x:C/A,y:_/A,z:S/A,d:Math.sqrt(k)},r.set(v,w),w}function u(x,y){const v=Ct(x,y);if(i.has(v))return i.get(v);const w=(x+.5)*16,z=(y+.5)*16,M=[];let k=1/0;for(let _=0;_<a.length;_++){const S=a[_],A=(S.x-w)**2+(S.z-z)**2;A<k&&(k=A)}const C=(Math.sqrt(k)+(o?57:28))**2;for(let _=0;_<a.length-1;_++){const S=a[_];(S.x-w)**2+(S.z-z)**2<C&&M.push(_)}return i.set(v,M),M}function p(x,y){let v=1/0,w=0,z=0;for(const D of u(Math.floor(x/16),Math.floor(y/16))){const P=a[D],F=a[D+1],T=F.x-P.x,L=F.z-P.z,j=at(((x-P.x)*T+(y-P.z)*L)/(T*T+L*L||1)),R=(x-P.x-j*T)**2+(y-P.z-j*L)**2;R<v&&(v=R,z=D,w=j)}const M=a[z],k=a[z+1],C=x-J(M.x,k.x,w),_=y-J(M.z,k.z,w),S=Math.sqrt(v),A=C*(M.z-k.z)+_*(k.x-M.x)<0?-S:S;return{d:S,dx:C,dz:_,lateral:A,y:J(M.y,k.y,w)+J(M.bank||0,k.bank||0,w)*A,s:-h+(z+w)*4}}function m(x,y){if(!o){const A=W(x*.016+.46*y*.01,y*.012)-.5;return e.steppe?L5(e,x,y,n(x,y),A):n(x,y)+3.6*A+1.6*(W(x*.044,y*.053)-.5)}if(n.incise)return n(x,y)+n.incise(x,y);const v=x+32*W(x*.004,y*.003),w=W(v*.009+y*.007,y*.024),z=1-2*Math.abs(w-.48),M=W(x*.015-y*.012,y*.014),k=W(x*.065,y*.065),C=n(x,y),_=X(40,460,C),S=1-Math.abs(2*W(v*.022-y*.015,y*.013+7)-1);return C+(z-.59)*(9+31*_)+(M-.5)*(7+12*_)+(k-.5)*(3.2+6*_)+(S-.59)*_*32}function g(x,y,v){const w=v+31,z=w*w;let M=0,k=0;for(const C of u(Math.floor(x/16),Math.floor(y/16))){const _=a[C],S=x-_.x,A=y-_.z,D=S*S+A*A;if(D>=z)continue;const P=1-D/z,F=P*P*P/((D+55)*(D+55)),T=.72*S-.284*A;M+=F*(_.y+T),k+=F}return M/k}function b(x,y){if(n&&e.farFromRoad(x,y))return m(x,y);const v=Math.floor(x/pt),w=Math.floor(y/pt),z=x/pt-v,M=y/pt-w,k=d(v,w),C=d(v+1,w),_=d(v,w+1),S=d(v+1,w+1),A=J(J(k.d,C.d,z),J(_.d,S.d,z),M),D=A<100?p(x,y):null,P=D?D.d:A,F=P-c,T=J(J(k.y,C.y,z),J(_.y,S.y,z),M),L=x-J(J(k.x,C.x,z),J(_.x,S.x,z),M),j=W(.117*x,.117*y)-.5,R=W(.031*x+22,.031*y)-.5,I=W(.008*x+51,.008*y)-.5,U=W(.002*x,.002*y)-.5;let V=T;if(o){if(V+=Math.max(-205,Math.min(245,.66*L)),V+=(U*134+I*87+R*21+j*4)*X(4,170,P),V+=Math.abs(L)*.16*X(95,480,Math.abs(L)),n){const E=m(x,y),O=J(J(k.z,C.z,z),J(_.z,S.z,z),M),Y=T-n(x-L,O),$=E+Y*(1-X(88,341,P));if(V=J(V,$,X(24,128,P)),D&&P<77&&F>1.92){const G=g(x,y,P),Q=1-Math.abs(2*W(.089*x-.11*y,.077*y+.014*x)-1),tt=j*2.83+(Q-.57)*1.32+R*6.6+I*8.46,st=G+tt*X(4,26,P);V=J(st,V,X(14,77,P))}}}else if(n){const E=T+(U*23+I*26+R*6.4+j*.95)*X(4,67,P);if(V=e.steppe?J(T+.18*(E-T),m(x,y),X(14,101,P)):J(E,m(x,y),X(18,114,P)),f&&L<0&&P<97){const O=Un(y)*X(0,14,-L)*(1-X(53,97,P)),Y=(.18+.09*I+.055*R)*Math.max(0,P-c-2);V=J(V,Math.min(V,T-Y+1.86*R),O)}}else V+=(U*63+I*(s?48:32)+R*(s?12:5)+j*(s?2.8:.65))*X(2,115,P),V+=X(70,530,P)*(s?105:65),l&&(V=l(x,y,V));if(D&&e.gorge)return H1(D,V,F,j,R,I);if(!D||F>=49)return V;const B=Math.max(0,F-(o?2.02:e.creek?1.83:1.55)),N=at((D.dx-D.dz*.46)/Math.max(.5,P)*1.45,-1,1);let q=D.y-.095;if(o){const E=N*(N>0?1.02:.78)+.07;if(q+=B*E+X(0,7,B)*(1.7*j+R*3.6+I*4.8),t.gallery&&D.lateral>0){const[O,Y]=t.gallery,$=X(-6,-1,Math.min(D.s-O,Y-D.s));if($>0){const G=X(7.21,10.22,P),Q=Math.max(q,D.y+5.73+1.23*j+R);q=J(q,J(D.y-.23,Q,G),$*(1-X(11,16,P)))}}if(n){const O=J(q,V,X(3.13,13.2,F));if(!n.incise||B<.11)return O;const Y=O-.26*x+.11*y,$=.73*y+.46*x,G=W(Y*.46+I,$*.229+R),Q=W(Y*.18+.59*G,$*.62+.48*R),tt=W(Y*1.14+.27*Q,$*1.47+.86*G),st=(G-.48)*1.26+(Q-.5)*.81+(tt-.53)*.48,lt=1-Math.abs(2*G-1),nt=X(.6,.81,lt)-.26,vt=.61+.46*N,ut=X(.18,3.8,B)*(1-X(21,46,B)),St=1.16+.84*W(x*.046,y*.038),yt=st+.71*nt+.52*(X(.44,.55,Q)-.5);return O+yt*ut*vt*St}}else if(s){if(q+=B*(.15+.68*R+.72*I)+X(0,3,B)*(.72*j+R*1.6)-.18*X(.1,1,B),e.creek){const E=K1(D.s,D.lateral,B);q+=E*(.9+.34*R)+.37*X(.1,1.3,E)*j;const O=X(12,48,F);return J(q,V,O)}}else q+=B*(.02+.14*I+.1*R)+X(0,3,B)*(.16*j+.46*R)-.24*X(.1,1,B),f&&D.lateral<0&&(q-=B*.19*Un(y));return J(q,V,X(o?8:6,49,F))}return{elevation:b,nearest:p,coarse:d}}function Mr(e,t){const o=new Map,s=new Qe(e.loader);t.addEventListener("dispose",()=>{for(const n of o.values())n.dispose();o.clear()}),e.texture=(n,a=!1)=>{if(o.has(n))return o.get(n);const i=globalThis.document?.createElementNS?s.load(n):new X1;return a||(i.colorSpace=Kt),i.wrapS=i.wrapT=ne,i.anisotropy=4,o.set(n,i),i}}function $5(e){const t=new xt({vertexColors:!0});if(Mr(e,t),e.gorge)return q5(t,e),t;if(e.steppe)return U5(t,e),t;if(e.survey&&!e.alpine)return Qr(t,e),t;const o=e.forest?e.texture("/ground/mossy_rock_diff.webp"):e.texture("/ground/cliff_side_diff.webp"),s=e.forest?e.texture("/ground/mossy_rock_nor_gl.webp",!0):e.texture("/ground/cliff_side_nor_gl.webp",!0),n=e.forest?null:e.texture("/ground/aerial_grass_rock_diff.webp"),a=e.forest?E5(e):null,i=e.survey?Jr(e):null;return t.map=e.forest?e.texture("/ground/leaves_forest_ground_diff.webp"):e.alpine?n:e.texture("/ground/grass_ground_diff.webp"),t.normalMap=e.forest?e.texture("/ground/leaves_forest_ground_nor_gl.webp",!0):e.alpine?e.texture("/ground/aerial_grass_rock_nor_gl.webp",!0):e.texture("/ground/grass_ground_nor_gl.webp",!0),t.normalScale.setScalar(.81),t.onBeforeCompile=r=>{if(ft(r,e),Ut(r,e),Object.assign(r.uniforms,{bedrock:{value:o},bedrockNormal:{value:s},meadow:{value:n},tintGround:{value:e.forest?new K(.69,.75,.66):e.alpine?new K(1.13,1.31,1.35):new K(1.23,1.56,1.24)}}),i)return t1(r,e,i);if(a)return N5(r,a);r.fragmentShader=`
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
    `)},t.customProgramCacheKey=()=>e.survey?"carpathian-hills":e.forest?"mossy-cut":"lowland",t}function Y5(e,t,o){if(e.track.layby)return;const s=new xt({vertexColors:!0}),n=new Map,a=new Map,i=new ht(e.gorge?4279340:e.forest?4077606:e.alpine?6315573:8747580),r=new ht(e.alpine?6448488:5460038),h=new ht,c=l=>Math.max(1,l.n/4);for(const l of t.values()){const{i:f,j:d,h:u,n:p}=l;if(!e.survey&&p<=2)continue;const m=c(l),g=pt/m,b=p/m,x=Ct(Math.floor(f/16),Math.floor(d/16));n.has(x)||n.set(x,{pos:[],idx:[],col:[],norm:[]});const y=n.get(x),{pos:v,col:w,norm:z}=y,M=v.length/3,k=o.get(Ct(f,d)),C=k.batch.norm;a.set(Ct(f,d),{i:f,j:d,base:M,batch:y,n:m});for(let _=0;_<=m;_++)for(let S=0;S<=m;S++){const A=f*pt+S*g,D=d*pt+_*g,P=(S+_*(p+1))*b;let F=u[P];if((!S||S===m)!=(!_||_===m)){const j=!S||S===m,R=t.get(Ct(f+(j?S?1:-1:0),d+(j?0:_?1:-1)));if(R&&c(R)<m){const I=m/c(R),U=(j?_:S)%I,V=b*(j?p+1:1);F=J(u[P-U*V],u[P+(I-U)*V],U/I)}}const T=(k.base+P)*3;z.push(C[T],C[T+1],C[T+2]);const L=Math.hypot(C[T],C[T+2])/C[T+1];h.copy(i).lerp(r,X(.3,.96,L)),h.multiplyScalar(.63+.43*W(A*.047,D*.047)),v.push(A,F-.07,D),w.push(h.r,h.g,h.b)}}wr(a,Ct);for(const{pos:l,idx:f,col:d,norm:u}of n.values()){const p=new et(dt(l,f,d,null,u),s);p.name="Slope reflection",p.layers.set(mt),e.put(p,e.survey?4600:245,!0)}}function X5(e){const{track:t,alpine:o,forest:s}=e;e.gorge=t.id==="bicaz",e.steppe=t.id==="dobrogea",e.steppe&&(e.waterLevel=.91-t.startAltitude);const n=G5(e),a=new Map,i=new Map;if(e.andes&&e.survey)return Mr(e,e.trackTextures=new W1),m0(e,n.nearest);const r=t.layby?null:O5(t);r&&(e.control=r,r.clear=(S,A,D=0)=>r.nearby(S,A)&&r.extent(n.nearest(S,A))<D);const h=t.id==="apuseni"&&!t.layby;(s||e.gorge)&&t.bridge&&(e.creek=O1(t),s&&(e.plots=G1(t)));const{creek:c}=e,l=new Set,f=new Set,d=new Set;function u(S,A,D){for(let P=Math.floor((A.x-D)/pt);P<=Math.floor((A.x+D)/pt);P++)for(let F=Math.floor((A.z-D)/pt);F<=Math.floor((A.z+D)/pt);F++)S.add(Ct(P,F))}for(const S of e.plots?.sites||[])u(f,S,S.kind==="stack"?7:12);if(r)for(const S of[0,t.length])u(f,t.sample(S),26);for(const S of r?.bays||[])u(f,S,19);if(t.falls){e.cascade=$1(t);for(let S=0;S<e.cascade.rows.length;S+=13)u(d,e.cascade.rows[S].center,5)}e.farFromRoad=()=>!1;const p=h?e.hamlet=q0(t,n.elevation):null;if(p)for(const S of p.sites)u(f,S,12),S.present&&u(f,S.entry,9);if(c)for(const S of c.rows)u(l,S,25),u(f,S,6.6);function m(S,A){let D=n.elevation(S,A);if(r&&(D=r.grade(S,A,D,n.nearest)),e.cascade)return e.cascade.carve(S,A,D);if(p&&p.near(S,A))return p.height(S,A,D,n.nearest(S,A));if(!c)return D;const P=l.has(Ct(Math.floor(S/pt),Math.floor(A/pt)));if(!P&&!e.plots?.clear(S,A,5))return D;const F=n.nearest(S,A);return e.plots&&(D=e.plots.height(S,A,D,F)),P?c.channel(S,A,D,F):D}const g=e.survey?3590:o?1110:s?385:785,b=$5(e),x=t.sample(0);let y=x.x,v=x.x,w=x.z,z=x.z;const M=t.layby?80:Ss+6;for(let S=-M;S<t.length+M+20;S+=12){const A=t.sample(S);y=Math.min(y,A.x),v=Math.max(v,A.x),w=Math.min(w,A.z),z=Math.max(z,A.z)}const k=(S,A)=>Math.max(y-S,S-v,w-A,A-z);e.farFromRoad=(S,A)=>k(S,A)>342;for(let S=Math.floor((y-g)/pt);S<(v+g)/pt;S++)for(let A=Math.floor((w-g)/pt);A<(z+g)/pt;A++){const D=k((S+.5)*pt,(A+.5)*pt),P=e.survey&&D>370?D:n.coarse(S+.5,A+.5).d;if(P>g)continue;const F=o&&e.survey?.incise,T=d.has(Ct(S,A))?128:f.has(Ct(S,A))||F&&P<27?64:P<48?32:P<86?16:P<(F?612:164)?8:P<(F?1675:e.survey?615:327)?4:P<(F?2580:2070)?2:1;a.set(Ct(S,A),{i:S,j:A,n:T,step:pt/T,h:new Float32Array((T+1)*(T+1))})}for(const S of a.values()){const{i:A,j:D,n:P,step:F,h:T}=S;for(let L=0;L<=P;L++)for(let j=0;j<=P;j++)T[j+L*(P+1)]=m(A*pt+j*F,D*pt+L*F)}function C(S,A){const D=Math.floor(S/pt),P=Math.floor(A/pt),F=a.get(Ct(D,P));if(!F)return m(S,A);const{h:T,n:L,step:j}=F,R=(S-D*pt)/j,I=(A-P*pt)/j,U=Math.min(L-1,Math.floor(R)),V=Math.min(L-1,Math.floor(I)),B=R-U,N=I-V,q=U+(L+1)*V;return B+N<=1?T[q]*(1-B-N)+T[q+1]*B+T[q+L+1]*N:T[q+L+2]*(B+N-1)+T[q+1]*(1-N)+T[q+L+1]*(1-B)}for(const S of a.values()){const{i:A,j:D,n:P,h:F}=S;for(const[T,L]of[[-1,0],[1,0],[0,-1],[0,1]]){const j=a.get(Ct(A+T,D+L));if(!j||j.n>=P)continue;const R=P/j.n,I=(T===1?P:0)+(L===1?P*(P+1):0),U=T?P+1:1;for(let V=1;V<P;V++)if(V%R){const B=I+U*(V-V%R);F[I+U*V]=J(F[B],F[B+U*R],V%R/R)}}}const _=new Map;for(const S of a.values()){const{i:A,j:D,n:P,step:F,h:T}=S,L=P===1?22:P===2?12:P>=64?2:5,j=Ct(Math.floor(A/L),Math.floor(D/L))+L*1e8;i.has(j)||i.set(j,{pos:[],idx:[],col:[],uv:[],norm:[],yard:[]});const R=i.get(j),{pos:I,col:U,uv:V,norm:B,yard:N}=R,q=I.length/3;_.set(Ct(A,D),{i:A,j:D,n:P,base:q,batch:R});for(let E=0;E<=P;E++)for(let O=0;O<=P;O++){const Y=O+(P+1)*E,$=A*pt+O*F,G=D*pt+E*F,Q=O===0?-1:O===P?1:0,tt=E===0?-1:E===P?1:0;let st=F;Q&&(st=Math.min(st,a.get(Ct(A+Q,D))?.step??st)),tt&&(st=Math.min(st,a.get(Ct(A,D+tt))?.step??st)),Q&&tt&&(st=Math.min(st,a.get(Ct(A+Q,D+tt))?.step??st));const lt=Q||tt,nt=lt?C($-st,G):T[Y-1],vt=lt?C($+st,G):T[Y+1],ut=lt?C($,G-st):T[Y-P-1],St=lt?C($,G+st):T[Y+P+1],yt=(vt-nt)/(2*st),_t=(St-ut)/(2*st),bt=Math.sqrt(yt*yt+_t*_t),ae=1/Math.sqrt(1+bt*bt);B.push(-yt*ae,ae,-_t*ae);let It=W($*.033,G*.033);if(e.cascade){const Rt=e.cascade.relative($,G);if(Rt){const Co=1-X(Rt.width+.42,Rt.width+3.46,Math.abs(Rt.cross)),aa=X(5.05,6.45,Math.abs(Rt.u))*X(-45,-31,Rt.u)*(1-X(63,80,Rt.u));It-=1.88*Co*aa}}e.steppe?It=st<=6?Math.min(14,n.nearest($,G).d):14:!s&&!o&&!e.gorge&&(It=.2*It+.8*W(Math.floor(($+.4*G)/27),Math.floor((G-.4*$)/73)));const be=e.survey?bt:X(o?.47:.38,o?1.07:.95,bt+.45*(W(.13*$,.13*G)-.5));let kt=(.79+.41*W($*.11,G*.11))*(.82+.37*W($*.011,G*.011));if((o||e.gorge)&&st<3&&bt>.26){const Rt=T[Y]*4-nt-vt-ut-St;kt*=at(1+.25*Rt/st,.46,1.21)}const Vt=s?2.45:o?7.3:5.7;V.push(($+T[Y]*.43)/Vt,(-G+T[Y]*.24)/Vt),I.push($,T[Y],G),U.push(be,It,kt),p&&e.survey&&(p.near($,G)?N.push(...p.features($,G)):N.push(4,0,0,1))}}wr(_,Ct);for(const S of i.values()){const A=dt(S.pos,S.idx,S.col,S.uv,S.norm);S.yard.length&&A.setAttribute("yard",new wt(S.yard,4));const D=new et(A,b);D.receiveShadow=!0,e.put(D,e.survey?5e3:g,!0)}e.ground=C,e.nearest=n.nearest,Y5(e,a,_)}const Fe=1024,Rs=Fe-1,Bs=10,H5=()=>({s:0,x:0,scrub:0,liquid:0,at:0,defined:!1});class na{constructor(){const t=this.data=new Float32Array(Fe*16);this.rows=new Int32Array(Fe),this.map=new xe(t,Fe,4,Pi,vs),this.map.wrapS=ne,this.map.minFilter=this.map.magFilter=Pn,this.window=new gt,this.uniforms={tyrePaths:{value:this.map},trackWindow:{value:this.window}},this.previous=Array.from({length:4},H5),this.clear()}twin(){const t=new na;return t.uniforms=this.uniforms,t}show(){this.uniforms.tyrePaths.value=this.map,this.uniforms.trackWindow.value=this.window}clear(){this.center=null,this.lastTime=-1,this.data.fill(-1),this.rows.fill(-1e5);for(const t of this.previous)t.defined=!1;this.map.needsUpdate=!0}invalidate(t){const o=t&Rs;if(this.rows[o]!==t){this.rows[o]=t;for(let s=0;s<4;s++){const n=(o+s*Fe)*4;this.data[n+1]=-1}}}update(t,o,s=0){if(!o.tyres)return;const n=o.time,a=Math.round(t*Bs);if((n<this.lastTime||Math.abs(a-(this.center??a))>Fe/2)&&this.clear(),this.window.set(t,n),n===this.lastTime&&a===this.center)return;const i=o.tyres===this.contacts||o.penalty!==void 0&&o.penalty===this.penalty;if(this.penalty=o.penalty,this.contacts=o.tyres,this.center!==null){const h=Math.sign(a-this.center);for(let c=this.center;c!==a;c+=h)this.invalidate(c+h*(Fe/2))}const r=this.data;for(let h=0;h<4;h++){const c=o.tyres[h],l=this.previous[h],f=c.station==null?null:c.station-s;if(f==null||!Number.isFinite(c.across))continue;const d=c.across,u=f*Bs,p=u-l.s,m=Math.abs((c.vx??0)-c.speed)+Math.abs(c.vy??0)*.72,g=ct((c.normal-.091)*1.46,0,1),b=_e.smoothstep(m,.88,7.1),x=g*(b*(1-c.loose*.57)+c.loose*(.51+.26*c.wet)),y=g*(.38*c.wet+.62*c.water)*ct((o.speed-3)/46,0,1);if(i&&l.defined&&Math.abs(p)<115&&n-l.at<.29&&Math.abs(p)>1e-4){const w=Math.sign(p),z=w>0?Math.floor(l.s)+1:Math.ceil(l.s)-1;for(let M=z;w*(u-M)>=0;M+=w){this.invalidate(M);const k=((M&Rs)+h*Fe)*4,C=ct((M-l.s)/p,0,1),_=de(l.x,d,C),S=r[k+1]>=0&&Math.abs(r[k]-_)<.04?r[k+2]:0;r[k]=_,r[k+1]=de(l.at,n,C),r[k+2]=Math.max(S,de(l.scrub,x,C)),r[k+3]=de(l.liquid,y,C)}}l.s=u,l.x=d,l.scrub=x,l.liquid=y,l.at=n,l.defined=!0}this.lastTime=n,this.center=a,this.map.needsUpdate=!0}dispose(){this.map.dispose()}}const K5=`
  uniform highp sampler2D tyrePaths;
  uniform vec2 trackWindow;
  vec3 readPath(vec2 at,float width){
    float along=at.y*${Bs}.;
    float weight=1.-smoothstep(27.,48.,abs(at.y-trackWindow.x));
    vec3 strongest=vec3(0.);
    if(weight<=.001)return strongest;
    int base=int(floor(along));
    float phase=fract(along);
    for(int i=0;i<4;i++){
      vec4 a=texelFetch(tyrePaths,ivec2(base & ${Rs},i),0);
      vec4 b=texelFetch(tyrePaths,ivec2((base+1) & ${Rs},i),0);
      if(min(a.y,b.y)<0.||abs(a.x-b.x)>.46||abs(a.y-b.y)>.41)continue;
      vec4 tap=mix(a,b,phase);
      float age=max(0.,trackWindow.y-tap.y);
      float sx=(a.x-b.x)*${Bs}.;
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
`,Z5={asphalt:["/road/asphalt_02_diff.webp","/road/asphalt_02_nor_gl.webp","/road/road_damaged_2_diff.webp","/road/road_damaged_2_nor_gl.webp","/road/worn_asphalt_diff.webp","/road/worn_asphalt_nor_gl.webp"],mixed:["/road/asphalt_02_diff.webp","/road/asphalt_02_nor_gl.webp","/road/rocky_trail_diff.webp","/road/rocky_trail_nor_gl.webp","/road/leaf_scattered_gravel_diff.webp","/road/leaf_scattered_gravel_nor_gl.webp"],gravel:["/road/brown_mud_rocks_01_diff.webp","/road/brown_mud_rocks_01_nor_gl.webp","/road/rocky_trail_diff.webp","/road/rocky_trail_nor_gl.webp","/road/leaf_scattered_gravel_diff.webp","/road/leaf_scattered_gravel_nor_gl.webp","/road/mud_forest_diff.webp","/road/mud_forest_nor_gl.webp"]};function Q5(){const t=new Uint8Array(1048576),o=ot(1312);for(let n=0;n<512;n++)for(let a=0;a<512;a++){const i=4*(a+n*512),r=a/512,h=n/512;let c=0,l=.49;for(let f=4;f<=256;f*=2,l*=.52)c+=W(r*f,h*f,f-1)*l;t[i]=255*c,t[i+1]=255*W(r*8,h*8,7),t[i+2]=255*W(r*32,h*32,31),t[i+3]=255*o()}const s=new xe(t,512,512);return s.wrapS=s.wrapT=ne,s.minFilter=ve,s.magFilter=Ot,s.generateMipmaps=!0,s.needsUpdate=!0,s}const J5=`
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
`,t3=`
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
      #ifdef PAVED
        // Worn asphalt: in the photographs it is lighter and warmer than under this sky.
        if(PAVED)laid*=vec3(1.3,1.225,1.17);
      #endif
      #ifdef HILL_PAVED
        // Up in the hills it has a browner cast: 84 photographs of three roads.
        if(HILL_PAVED)laid*=HILL_TONE;
      #endif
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
`,e3=`
  vec3 baseN=texture2D(normalMap,primaryUV).xyz*2.-1.;
  vec3 patchN=texture2D(repairNormals,otherUV).xyz*2.-1.;
  vec3 chipN=texture2D(debrisNormals,shoulderUV).xyz*2.-1.;
  vec3 mapN=mix(mix(baseN,patchN,patchMix),chipN,debrisMix);
  #ifdef LOOSE
    // The other two scans of a mixed stage are of stones. They belong to the
    // dirt: on asphalt they looked like cobbles.
    mapN=mix(baseN*vec3(.75,.75,1.),mapN,dirt);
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
`,o3=`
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
`;function s3(e,t){const o=new Qe(e.loader),s=Z5[e.andes&&e.track.surface!=="asphalt"?"mixed":e.track.surface].map((f,d)=>{const u=o.load(f);return u.wrapS=u.wrapT=ne,u.anisotropy=d<2?8:4,d%2===0&&(u.colorSpace=Kt),u}),n=Q5();let a;if(t&&!e.track.layby){const{bytes:f,width:d,height:u}=J1(e.track);a=new xe(f,d,u,Yn),a.minFilter=a.magFilter=Ot,a.needsUpdate=!0}const i=e.paths=e.track.layby?null:new na,r=new Mt({map:s[0],normalMap:s[1],vertexColors:!0,normalScale:new gt().setScalar(e.forest?.74:.82),roughness:e.forest?.91:.84,metalness:0});r.defines={...r.defines},t&&(r.defines.RAIN=1),e.gravel&&(r.defines.GRAVEL=1),e.steppe&&(r.defines.LOESS=1),e.track.layby&&(r.defines.UNMARKED=1),e.alpine&&(r.defines.CENTRE_LINE=1),e.gorge&&(r.defines.TUNNEL=1),e.andes&&(r.defines.ANDES=1);const h=e.andes?e.trackMaterials.loose():[],c=e.andes?e.trackMaterials.paved():[];c.length&&(r.defines.PAVED=c.map(f=>"slice=="+f.toFixed(1)).join("||"));const l=e.andes?e.trackMaterials.hillPaved():[];return l.length&&Object.assign(r.defines,{HILL_PAVED:l.map(f=>"slice=="+f.toFixed(1)).join("||"),HILL_TONE:e.track.land==="septima"?"vec3(1.33,1.18,1.09)":e.track.grazed?"vec3(.95,.885,.83)":"vec3(1.05,.985,.88)"}),h.length&&(r.defines.LOOSE=h.map(f=>"slice=="+f.toFixed(1)).join("||")),r.onBeforeCompile=f=>{Ut(f,e,.76),i&&Object.assign(f.uniforms,i.uniforms),Object.assign(f.uniforms,e.lampUniforms,{weatherWetness:{value:e.climate.wetness},bridgeSpan:{value:new gt(...e.track.bridge||[1e5,-1e5])},silt:{value:s[6]},siltN:{value:s[7]},gallerySpan:{value:new gt(...e.track.gallery||[1e5,-1e5])},repairs:{value:s[2]},repairNormals:{value:s[3]},debris:{value:s[4]},debrisNormals:{value:s[5]},weather:{value:n},halfWidth:{value:e.andes?60:e.track.width*.5}}),t&&(Object.assign(f.uniforms,t.uniforms),f.vertexShader=`varying vec2 roadGrade;
attribute vec2 grade;
`+f.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 roadGrade=grade;`)),f.vertexShader=`varying vec3 vBed;
attribute vec3 bed;
attribute vec3 damage;
varying vec3 vDamage;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBed=bed;vDamage=damage;`),e.andes&&(f.uniforms.layers={value:e.trackMaterials.asphalt()},f.vertexShader=`varying vec3 vPave;
attribute vec3 pave;
`+f.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vPave=pave;`)),a&&(f.uniforms.ponds={value:a}),f.fragmentShader=t2(e)+J5+(a?e2:"")+(i?K5:"")+f.fragmentShader.replace("#include <map_fragment>",t3).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=mix(roughness+.13*(fine.b-.5),.29+.17*fine.r,wet);
        #ifdef GRAVEL
          roughnessFactor+=.22*(1.-rut*.52);
          roughnessFactor=mix(roughnessFactor,.24,joint);
        #endif
        roughnessFactor=clamp(mix(roughnessFactor,.093+.048*fine.r,water)+.1*paint,.085,1.);
      `).replace("#include <normal_fragment_maps>",e3).replace("#include <opaque_fragment>",o3+`
#include <opaque_fragment>`)},r.addEventListener("dispose",()=>{i?.dispose(),a?.dispose();for(const f of s.slice(2))f.dispose();n.dispose()}),r}function kr(e,t,o,s,n){const{bowl:a,rim:i,depth:r,lip:h}=n2(e,t,o,n),c=s-r+h,l=a>0?X(-.002,.005,e.level-c):0;return{y:a>0?Math.max(c,Math.min(s,e.level)):c,bowl:a,rim:i,pool:l}}function Ha(e,t,o,s,n,a){const i=e.slice();for(const r of t)for(let h=-14;h<=14;h++){const c=r[o]+h*r[s]*.12;c>n+.003&&c<a-.003&&!e.some(l=>Math.abs(l-c)<.002)&&i.push(c)}return i.sort((r,h)=>r-h),i.filter((r,h)=>!h||r-i[h-1]>.002)}function n3(e,t,o,s){const n=s-t.length;let a=0,i=0;for(;a+1<t.length||i+1<o.length;)i+1===o.length||a+1<t.length&&t[a]+t[a+1]<=o[i]+o[i+1]?(e.push(n+a,n+a+1,s+i),a++):(e.push(s+i,n+a,s+i+1),i++)}function a3(e,t,o){const{track:s,gravel:n}=e,a=ot(Math.round(1024*o.s)),i=s.width*.5;function r(c,l){const f=o.d+Math.cos(c)*l*o.a,d=o.s+Math.sin(c)*l*o.b,u=H(s.sample(d),f,Yo(f,d,i,n)),p=kr(o,f,d,u.y,n);return u.y=p.y,p.pool>.25?null:u}const h=Math.round(24+180*o.depth);for(let c=0;c<h;c++){const l=a()*Math.PI*2,f=r(l,.78+a()**1.5*.92);if(!f)continue;const d=.005+a()**2*.026,u=Z(n?9532502:7829109,.23+a()**2*1.14),p=t.pos.length/3;t.pos.push(f.x,f.y+d*.7,f.z),t.col.push(u.r,u.g,u.b);for(let m=0;m<4;m++){const g=l+m*Math.PI*.5,b=d*(.55+.67*a());t.pos.push(f.x+Math.cos(g)*b,f.y-.002,f.z+Math.sin(g)*b),t.col.push(u.r*.43,u.g*.43,u.b*.43),t.idx.push(p,p+(m+1)%4+1,p+m+1)}}if(!n)for(let c=0;c<5;c++){let l=a()*Math.PI*2;const f=.26+a()*.61;let d;for(let u=0;u<=6;u++){l+=(a()-.5)*.117;const p=r(l,1.02+u*f/6);if(!p)break;const m=t.pos.length/3,g=.008*(1-u/6);for(const b of[-1,1])t.pos.push(p.x+Math.sin(l)*g*b,p.y+.0027,p.z+Math.cos(l)*g*b),t.col.push(.013,.012,.011);d!==void 0&&t.idx.push(d,d+1,m,m,d+1,m+1),d=m}}}function i3(e){const{track:t,gravel:o}=e,s=t.width*.5,n=e.shallows=e.climate.wetness>0?new Z1(t):null,a=s3(e,n);if(e.andes)return v0(e,a,n);const i=Q1(t,!!n),r=ot(1321),h=new xt({vertexColors:!0,side:it}),c=o?36:14,l=Array.from({length:c+1},(u,p)=>s*(2*p/c-1)),f=[-s-2.4,-s-1.6,-s-.93,-s-.32,...l,s+.32,s+.93,s+1.6,s+2.4];function d(u,p){const m=[],g=[],b=[],x=[],y=[],v=[],w=[],z=i.filter(D=>D.s+D.b*1.72>=u&&D.s-D.b*1.72<=p),M=Ha(Array.from({length:p-u+1},(D,P)=>u+P),z,"s","b",u,p);for(const D of t.bridge||[])for(const P of[-.25,-.15,-.095,-.048,.048,.095,.15,.25])D+P>u&&D+P<p&&M.push(D+P);t.bridge&&M.sort((D,P)=>D-P);const k={pos:[],idx:[],col:[]};let C;for(const D of M){const P=t.sample(D),F=z.filter(j=>Math.abs(j.s-D)<j.b*1.71),T=F.length?Ha(f,F,"d","a",-s,s):f;C&&n3(g,C,T,m.length/3),C=T;for(const j of T){const R=Math.abs(j)<=s?4+(j/s+1)*c*.5:f.indexOf(j),I=H(P,j),U=Math.abs(j)-s,V=o2(D,j,s,o);if(t.layby){const q=((j+1.44-.13*Math.sin(1.6*D))/1.37)**2+((D-1.08)/4.2)**2;V.level+=.024+.239*(1-X(.34,1.32,q)),V.height*=.27}if(v.push(V.rut,V.level,V.trace),n){const q=Math.cos(P.heading),E=Math.sin(P.heading),O=P.bank-(t.layby?0:.04*j/(s*s));w.push(-q*O-E*P.slope,q*P.slope-E*O)}if(U>0){const q=Yo(Math.sign(j)*s,D,s,o),E=t.bridge,O=E?X(-1.5,0,Math.min(D-E[0],E[1]-D)):0,Y=J(U,.68*U,O);O>0&&I.copy(H(P,Math.sign(j)*(s+Y))),I.y=J(I.y+q-.028*Y,e.ground(I.x,I.z)-.04,X(.5,2.22,Y)*(1-O))}else I.y+=V.height+s2(t,D);const B=Z(16777215,.82+W(D*.08,R*.65)*.23+W(D*.38,R*.76)*.12);if(U>0&&B.lerp(Z(o?6904384:10196321),X(.45,2.3,U)*.85),o){const q=W(D*.062+j*.11,j*.21-D*.028),E=X(.15,.83,W(D*.017,1));B.multiplyScalar(.96+.12*W(D*.2,R)-.42*q*E)}const N=F.find(q=>Math.abs(j-q.d)<1.68*q.a);if(N){const q=kr(N,j,D,I.y,o),E=e.ground(I.x,I.z)+.004;I.y=Math.max(Math.min(E,I.y),q.y),y.push(q.bowl,q.rim,q.pool)}else y.push(0,0,0);m.push(I.x,I.y,I.z),b.push(B.r,B.g,B.b),x.push(j,D)}if(!Number.isInteger(D))continue;const L=(o?12:5)*W(D*.14,12);for(let j=0;j<L;j++){const R=r()<.5?1:-1,I=R*(s+.18-r()**2*(o?1.15:.49)),U=Math.min(s,Math.abs(I))*R,V=r()-.5,B=H(P,I,Yo(U,D,s,o)+.008,V),N=o&&r()<.65,q=Z(N?r()<.65?9986343:11632950:8747113,.44+r()*.84),E=(.011+r()**2*.038)*(N?1.6:1),O=r()*6.28,Y=Math.sin(O)*E,$=Math.cos(O)*E;if(z.some(Q=>Math.hypot((D+V-Q.s)/Q.b,(I-Q.d)/Q.a)<1.17))continue;const G=k.pos.length/3;for(const[Q,tt,st]of[[-1,0,0],[.1,.56,0],[.05,0,N?.14:.45],[1,0,.03],[-.1,-.46,0]]){const lt=st>0?1:.64;k.pos.push(B.x+Y*Q+$*tt,B.y+st*E,B.z+$*Q-Y*tt),k.col.push(q.r*lt,q.g*lt,q.b*lt)}k.idx.push(G,G+1,G+2,G+1,G+3,G+2,G+3,G+4,G+2,G+4,G,G+2)}}for(const D of z)D.s>=u&&D.s<p&&a3(e,k,D);const _=dt(m,g,b,x);_.setAttribute("bed",new wt(v,3)),n&&_.setAttribute("grade",new wt(w,2)),_.setAttribute("damage",new wt(y,3));const S=new et(_,a);S.name="Road surface",S.receiveShadow=!0,e.put(S,e.range,!0);const A=new et(dt(k.pos,k.idx,k.col),h);A.receiveShadow=!0,e.put(A,42)}for(let u=-82;u<t.length+88;u+=184)d(u,Math.min(t.length+88,u+184));t.layby||(d(-Ss,-82),d(t.length+88,t.length+Ss)),o||r3(e)}function r3(e){const t=[],o=[],s=[];for(const r of e.track.notes){if(r.severity>4)continue;const h=e.rand,c=r.dir==="right"?1:-1,l=c*(.4+h()*.86),f=r.s-5-h()*9,d=8+Math.round(h()*28);for(let u of[-1,1])for(let p=0;p<=d;p++){const m=p/d,g=u*.694+l*(X(.05,1,m)-.73)+c*.08*m,b=e.track.sample(f+p);for(const v of[-1,1]){const w=g+.088*v,z=H(b,w,.007+Yo(w,f+p,e.track.width*.5,!1));t.push(z.x,z.y,z.z),s.push(v>0?1:0,m)}const x=t.length/3-4,y=e.track.potholes?.some(v=>Math.abs(v.s-(f+p-.5))<v.b+.5&&Math.abs(v.d-g)<v.a+.14);p&&!y&&o.push(x,x+1,x+2,x+1,x+3,x+2)}}if(!t.length)return;const n=Ae(32,128,(r,h,c)=>{for(let l=0;l<c;l++)for(let f=0;f<h;f++){const d=(.46+Math.sin(l*Math.PI/c)*.54)*Math.min(1,l/12,(c-l)/25)*Math.sin(f*Math.PI/h)**.32;r.fillStyle="rgba(16,14,12,"+d*(f%7===0?.34:.9)+")",r.fillRect(f,l,1,1)}},!1),a=new oe({map:n,transparent:!0,opacity:.22,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),i=new et(dt(t,o,null,s),a);e.group.add(i)}const zr=8,Sr=10,c3=9,Zt=512;function rs(e,t,o,s,n,a,i,r){const h=Math.sin(s),c=Math.cos(s),l=t+h*n,f=o-c*n,d=c*a*.5,u=h*a*.5,p=(t+l)/2+c*i,m=(o+f)/2+h*i;e.fillStyle=`rgb(${r.map(g=>Math.round(at(g,0,255))).join()})`,e.beginPath(),e.moveTo(t,o),e.quadraticCurveTo(p-d*2,m-u*2,l,f),e.quadraticCurveTo(p+d*2,m+u*2,t,o),e.fill()}function l3(e,t,o,s){e.strokeStyle="#5d4f3d",e.lineWidth=s,e.lineCap="round",e.beginPath(),e.moveTo(...t),e.lineTo(...o),e.stroke()}const Ka=(e,t)=>[e*t[0],e*t[1],e*t[2]];function f3(e,t,o){const s=[],n=[[.9,1,.95],[.95,1,.84],[.9,1,.82],[.97,1,.84]][o],a=[11,15,13,14][o];for(let i=0;i<a;i++){const r=(i+t())/a,h=i%2?1:-1,c=Zt*(.97-.72*r),l=Zt/2+(t()-.5)*26,f=Zt*(.19+.27*Math.sin(Math.PI*at(.18+.74*r,0,1)))*(.6+.55*t()),d=h*(1.25-.95*r)+(t()-.5)*.5,u=l+Math.sin(d)*f,p=c-Math.cos(d)*f*.72;l3(e,[Zt/2+(l-Zt/2)*.3,Math.min(Zt-2,c+18)],[J(l,u,.9),J(c,p,.9)],o?2.2:2.8);const m=[22,34,26,30][o];for(let g=0;g<m;g++){const b=.12+.88*(g+t())/m,x=J(l,u,b)+(t()-.5)*15,y=J(c,p,b)+(t()-.5)*15,v=t(),w=(70+104*v+34*(1-y/Zt))*(t()<.07?1.25:1);s.push([v,x,y,w,d])}}s.sort((i,r)=>i[0]-r[0]);for(const[,i,r,h,c]of s){const l=Ka(h,n);if(o===0){const f=Math.PI+(t()-.5)*1.15;rs(e,i,r,f,40+30*t(),8+4*t(),(t()-.5)*16,l)}else if(o===1){const f=c+(t()-.5)*2.2,d=22+14*t();for(let u=0;u<7;u++){const p=u/7,m=i+Math.sin(f)*d*p,g=r-Math.cos(f)*d*p;for(const b of[-1,1])rs(e,m,g,f+b*(1.05-.3*p),11*(1-.55*p),3,0,l)}}else if(o===2){const f=c+(t()-.5)*2.4;for(let d=-1;d<=1;d++)rs(e,i,r,f+d*.72,(d?17:23)*(.8+.4*t()),8.5+2*t(),0,Ka(h*(1-.09*Math.abs(d)),n))}else rs(e,i,r,c+(t()-.5)*3,15+10*t(),10+3*t(),0,l)}}let dn;function h3(){if(!dn){const t=ot(40417),o=jt?.5:1;dn=Ae(4*Zt*o,2*Zt*o,s=>{s.scale(o,o);for(let n=0;n<2;n++)for(let a=0;a<4;a++)s.save(),s.translate(a*Zt,n*Zt),s.beginPath(),s.rect(3,3,Zt-6,Zt-6),s.clip(),f3(s,t,a),s.restore()},!1).image}const e=new Xn(dn);return e.colorSpace=Kt,e}const Qt=K,ro={gum(e,t){const o=[];for(let n=0;n<11;n++){const a=(n+.6*e())/11,i=J(.42,.93,a),r=n*2.4+e()*1.1,h=(.3-.17*a)*(.3+.95*e())*t;o.push([Math.cos(r)*h,i+(e()-.5)*.05,Math.sin(r)*h,.058+.05*e(),.06+.04*e()])}return o},dome(e,t,o,s=.5,n=.75){const a=[];for(let r=0;r<7;r++){const h=r*2.4+e()*.9,c=(r+.3+.5*e())/7,l=(1-.55*c*c)*(1-s*.5*e()),f=r<4?4:3;for(let d=0;d<f;d++){const u=(d+1)/f,p=.048+.05*e(),m=h+(e()-.5)*1.3*u,g=(t-p)*l*(.42+.58*u),b=J(o+.1,.8,c)+.16*u*(.4+.9*e());a.push([Math.cos(m)*g,Math.min(b,1-p*n),Math.sin(m)*g,p*1.25,p*n])}}return a.push([.03*(e()-.5),.9,.03*(e()-.5),.1,.08]),a}};function co({seed:e,aspect:t,cell:o,tufts:s,bare:n,thick:a,cards:i=20,size:r=1.5,hang:h=0,lean:c=.03,pale:l=1,inner:f=.6}){const d=ot(e),u={pos:[],uv:[],col:[],idx:[]},p={pos:[],uv:[],col:[],idx:[]},m=s(d),g=(d()-.5)*c*2,b=(d()-.5)*c*2,x=C=>new Qt(g*C*C+Math.sin(7*C)*c*.14,C,b*C*C);function y(C,_,S,A,D,P,F){const T=u.pos.length/3,L=_.clone().sub(C).normalize(),j=new Qt().crossVectors(L,Math.abs(L.y)>.94?new Qt(0,0,1):new Qt(0,1,0)).normalize(),R=new Qt().crossVectors(L,j);for(let I=0;I<=D;I++){const U=rt*I/D,V=j.clone().multiplyScalar(Math.cos(U)).addScaledVector(R,Math.sin(U));for(const[B,N,q]of[[C,S,P],[_,A,F]])u.pos.push(...B.clone().addScaledVector(V,N).toArray()),u.uv.push(I/D,B.y*7),u.col.push(q,q,q);if(I){const B=T+2*I;u.idx.push(B-2,B,B-1,B-1,B,B+1)}}}const v=[-.05,.03,.2,.4,.6,.8,.95].map(C=>[C,a*(C<0?1.7:C<.1?1.15:1)*(1.02-.9*Math.max(0,C))]);for(let C=1;C<v.length;C++){const[_,S]=v[C],[A,D]=v[C-1];y(x(A),x(_),D,S,7,l*(_>n+.15?.55:.95),l*(_>n?.5:.95))}const w=Math.max(...m.map(([C,,_])=>Math.hypot(C,_)));for(const[C,_,S,A,D]of m){const P=x(_).add(new Qt(C,0,S)),F=Math.hypot(C,S),T=x(Math.max(n*(.9+.4*d()),_-F*(.75+.4*d())-.03)),L=T.clone().lerp(P,.5);L.y-=F*.09,y(T,L,a*.42,a*.26,4,l*.62,l*.56),y(L,P,a*.26,a*.08,3,l*.56,l*.5);const R=(.64+.5*at(.34+.5*(_-n)/(1-n)+.3*F/Math.max(.01,w),0,1))*(.86+.28*d());for(let I=0;I<i;I++){const U=1-2*(I+.5)/i,V=I*2.39996+d()*.7,B=Math.sqrt(1-U*U),N=new Qt(B*Math.cos(V),U,B*Math.sin(V)),q=.45+.55*Math.sqrt(d()),E=P.clone().add(new Qt(N.x*A*q,N.y*D*q,N.z*A*q)),O=N.clone().multiplyScalar(.9).add(new Qt(0,h?-.1:.55,0)).add(new Qt(d()-.5,d()-.5,d()-.5).multiplyScalar(.9)).normalize();h&&O.set(O.x*.5,1,O.z*.5).normalize();const Y=new Qt().crossVectors(O,new Qt(d()-.5,d()-.5,d()-.5)).normalize(),$=A*r*(.72+.5*d()),G=p.pos.length/3,Q=Math.floor(0+o),tt=Math.floor(d()*2),st=d()<.5?-1:1;for(const[lt,nt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const vt=E.clone().addScaledVector(Y,lt*$*.5).addScaledVector(O,nt*$*.5);p.pos.push(...vt.toArray()),p.uv.push((Q+.5+lt*st*.49)/4,(tt+.5+nt*.49)/2);const ut=at(.5+.5*(vt.y-P.y)/(D*1.15),0,1),St=at(vt.distanceTo(P)/(A*1.3),0,1),yt=R*(f+(1-f)*(.72*ut+.28*St))*1.3;p.col.push(yt,yt,yt)}p.idx.push(G,G+1,G+2,G,G+2,G+3)}}const z=({pos:C,uv:_,col:S,idx:A})=>dt(C,A,S,_),M={aspect:t,wood:z(u),crown:z(p),layered:!0,atlas:2};let k=1;for(let C=1;C<p.pos.length;C+=3)k=Math.min(k,p.pos[C]);return M.foot=k,M}function lo(e){let t=0;for(const s of[e.crown,e.wood]){const n=s.attributes.position;for(let a=0;a<n.count;a++)t=Math.max(t,Math.hypot(n.getX(a),n.getZ(a)))}const o=Math.min(1,e.aspect*.49/t);if(o<1)for(const s of[e.crown,e.wood])s.scale(o,1,o),s.computeBoundingSphere();return e}let un;function d3(e){return un||(un={4:lo(co({seed:411,aspect:1.18,cell:1,bare:.27,thick:.013,cards:13,size:1.5,lean:.07,tufts:t=>ro.dome(t,.53,.27,.9,.6)})),6:lo(co({seed:6023,aspect:.95,cell:2,bare:.24,thick:.0125,cards:13,size:1.5,tufts:t=>ro.dome(t,.42,.22,.5)})),11:lo(co({seed:1107,aspect:1.25,cell:3,bare:.1,thick:.012,cards:13,size:1.5,lean:.05,tufts:t=>ro.dome(t,.53,.07,.8)})),12:lo(co({seed:1213,aspect:.66,cell:1,bare:.27,thick:.0115,cards:13,size:1.5,tufts:t=>ro.dome(t,.34,.25,.8,.8)})),[zr]:lo(co({seed:811,aspect:.66,cell:0,bare:.38,thick:.0095,cards:13,size:1.8,hang:1,lean:.04,pale:1.9,inner:.42,tufts:t=>ro.gum(t,1)})),[Sr]:lo(co({seed:1021,aspect:.56,cell:0,bare:.34,thick:.0085,cards:13,size:1.7,hang:1,lean:.025,pale:1.8,inner:.42,tufts:t=>ro.gum(t,.8)}))}),e.map((t,o)=>un[o]||t)}function u3(e){const t=[-.12,.2,.6,1.075],o=[.12,.12,.12,.12];for(const s of[e.crown,e.wood]){const n=s.attributes.position;for(let a=0;a<n.count;a++){const i=n.getY(a),r=Math.hypot(n.getX(a),n.getZ(a))/e.aspect*2+.05;for(let h=0;h<3;h++)i>=t[h]-.02&&i<=t[h+1]+.02&&(o[h]=Math.max(o[h],Math.min(1,r)),o[h+1]=Math.max(o[h+1],Math.min(1,r)))}}return new Wt(...o)}function _r(e,t,o,s,n){return e<3?o<.25+.5*s?c3:e:(e===4||e===6||e===12)&&!n&&t>11&&o<.2+.7*s?o*7%1<.5?zr:Sr:e}const p3=[[22,62,87,49],[26,60,88,47],[22,61,89,70],[42,94,82,44],[18,28,100,77],[18,89,79,34],[18,67,99,69],[63,82,91,91],[18,100,68,30],[61,96,65,24],[18,88,88,37],[18,80,96,58],[18,81,93,74],[20,20,100,75],[45,77,73,73],[61,83,81,72]];function Us(e){if(!e)return new Lt(1,1.42).translate(0,.577,0);const t=new Lt(1,1.42,1,3),o=[1.075,.6,.2,-.12],s=t.attributes.position;for(let n=0;n<s.count;n++)s.setY(n,o[n>>1]);return t}const Za=p3.map(e=>new Wt(...e).multiplyScalar(.01));function m3(e,t,o){o&&(e.uniforms.crownWidths={value:t.models?Za.map((n,a)=>t.models[a]?.atlas===2?u3(t.models[a]):n):Za});const s=o?`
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
    `)}function g3(e){const t=ot(845809),o=[],s=368,{route:n}=e.survey,a=[];if(n){const i=1100+s*.71,[r,h,c,l]=n.bounds.map(f=>Math.floor(f/s));for(let f=r-4;f<=h+4;f++)for(let d=c-4;d<=l+4;d++)n.distance((f+.5)*s,(d+.5)*s)<i&&a.push([f,d])}else for(let i=-4;i<4;i++)for(let r=-11;r<4;r++)a.push([i,r]);for(const[i,r]of a){const h=[],c=i*s,l=r*s,f=41,d=s/f;for(let u=0;u<f;u++)for(let p=0;p<f;p++){const m=c+(p+t())*d,g=l+(u+t())*d,b=n?n.distance(m,g):Math.hypot(m,Math.max(0,g,-g-2600));if(b>(n?1100:1530)||n&&b<250||e.survey.green&&!e.survey.green(m,g))continue;const x=Si(e.survey,m,g),y=W(.014*m,.017*g),v=X(.3,.86,x+.26*y),w=X(.65,.89,y)*(.27+.6*W(.061*m,.056*g));if(t()>(e.survey.cover?x>.5?.92:.012:v+w))continue;const z=!n&&b<309?e.nearest(m,g).d:b;if(z<127||t()>(n?X(245,300,z):X(127,203,z)))continue;const M=(8.6+7.61*y+6*x+7*t())*(.78+.22*v),k=Z(e.andes?y>.55?6257214:4941112:y>.58?6055996:5661004,.51+.57*t()),C=e.trees?.length>=14,_=e.andes?t()<.5?4:t()<.6?6:0:C&&t()<.72?t()<.533?8:t()<.68?9:10:t()<.48?0:t()<.67?1:2,S=e.ground(m,g)-.35,A=M*((C?1.03:1.17)+.54*t());e.survey.hills&&Mi(e.survey.hills,m,g,S+M)||h.push({x:m,y:S,z:g,h:M,pigment:k,width:A,kind:_,a:t()})}h.length&&o.push(h)}return o}function x3(e,t,o){const s=new zt;for(const n of g3(e)){const a=Us(e.trees?.length>=14),i=new Je(new Float32Array(n.length*2),2);a.setAttribute("cell",i);const r=new Ht(a,o,n.length);for(let h=0;h<n.length;h++){const c=n[h],l=e.native?_r(c.kind,c.h,c.a*7.3%1,W(c.x*.019,c.z*.023)):c.kind,f=c.width*t[l].aspect;i.setXY(h,l%2*4+Math.floor(c.a*4),Math.floor(l/2)),s.set(f,0,.039*c.h,c.x,0,c.h,0,c.y,0,0,0,c.z,0,0,0,1),r.setMatrixAt(h,s),r.setColorAt(h,c.pigment)}r.computeBoundingSphere(),r.layers.enable(mt),r.name="Mărișel • distant spruce",r.renderOrder=-9,e.put(r,1410,!0)}}function v3(e){const t=[[.42,.82,.59],[2.67,1,.48],[4.4,.74,.72]];let o=0,s=1;function n(r,h){const c=[],l=[],f=[],d=[],{position:u,color:p,uv:m}=r.attributes;for(const[g,b,x]of t){const y=c.length/3,v=Math.cos(g),w=Math.sin(g);for(let z=0;z<u.count;z++){const M=u.getX(z),k=u.getY(z),C=u.getZ(z),S=x*(1-(1-k)**3)+M*1.12,A=C*1.28+.09*k*k,D=v*S-w*A,P=w*S+v*A,F=b*k*(.36+.64*k)-.01;o=Math.max(o,Math.hypot(D,P)),h&&(s=Math.min(s,F)),c.push(D,F,P);const T=.58+.52*X(.06,.84,F);l.push(p.getX(z)*T,p.getY(z)*T,p.getZ(z)*T),f.push(m.getX(z),m.getY(z))}for(const z of r.index.array)d.push(y+z)}return dt(c,d,l,f)}const a=n(e.wood,!1),i=n(e.crown,!0);return{wood:a,crown:i,aspect:2.08*o,foot:s,layered:!0,atlas:e.atlas}}function b3(e,t,o){const s=ot(1367),{track:n,ground:a}=e,i=n.width*.5,r=(h,c,l,f,d)=>{const u=H(c,l*f,0,(s()-.5)*7.89),{x:p,z:m}=u;if(n.gallery&&h>n.gallery[0]-4&&h<n.gallery[1]+4&&l<14||h<26&&l<i+5.23||h>n.length-14&&l<i+6.46||e.cascade?.clear(p,m,3.8))return;const g=a(p,m),b=Math.hypot(a(p+1.1,m)-g,a(p,m+1.1)-g)/1.1;if(b>1.16)return;const x=W(m*.028+3*p*.004,g*.01),y=W(p*.068,m*.077)*.6+.4*W(p*.026,m*.019),v=W(p*.18,m*.213),w=y+.21*v-.25*b+.081*s(),z=n.startAltitude+g,M=1-X(1671,1789,z+52*(x-.51));if(d&&M<.23)return;if(l>13&&x>.41&&M>.12&&s()<M**.76&&w>.225){const P=1.28+M*(3.74+12.81*s());if(!o(p,m,.67+.097*P))return;const F=P<4.2?9:s()<.46?3:s()<.78?10:s()<.45?13:1,T=Z(y>.57?5728074:5530714,.76+.62*s());t(u,F,P,P*(.78+.49*s()),T);return}if(d||w<.47||l>71||s()>1-X(1911,2070,z))return;const C=.47+(.49+1.91*(w-.47))*(.47+1.11*s()),_=C*(.41+.34*s());if(!o(p,m,.46+.11*_))return;const S=s()<.61,A=S?15:s()<.51?7:14,D=S?v>.43?4742201:6057543:v>.66?8938802:8557378;t(u,A,_,C*(.71+.39*s()),Z(D,(.81+.55*s())*(S?1.32:1.04)))};for(let h=-53;h<n.length+95;h+=3.27){const c=n.sample(h);for(const l of[-1,1])for(let f=0;f<9;f++){const d=i+1.89+64*s()**1.95;r(h,c,d,l,!1)}if(h<1087)for(let l=0;l<15;l++)r(h,c,66+168*s(),Xo(h),!0)}}const Vo=K,Ke=48,y3={4:.32,6:.26,12:.31},w3=(e,t)=>Math.floor(e/Ke)*65536+Math.floor(t/Ke),fo=.8,Cr=.064,Pr=.32,Ar=.59,M3=e=>at(e*Cr+Pr,Ar,1),Qa=`clamp(h*${Cr}+${Pr},${Ar},1.)`,Is=128;function k3(e,t,o,s,n,a){const i=new eo,r=new Ii(-4,4,o.height/(o.width*.25),0,.1,8);r.position.z=3;const h=new oe({map:n,vertexColors:!0,side:it,alphaTest:.32,toneMapped:!1}),c=a.map(p=>new oe({map:p,vertexColors:!0,side:it,alphaTest:.48,toneMapped:!1})),l=new oe({map:s,vertexColors:!0,side:it,toneMapped:!1});for(const[p,m]of t.entries())if(m)for(let g=0;g<4;g++){const b=new Xt;b.position.set(-3.5+p%2*4+g,Math.floor(p/2)+.094,0),b.scale.set(1/m.aspect,1/1.42,1);for(const[x,y]of[[m.wood,l],[m.crown,m.layered?c[m.atlas]:h]]){const v=new et(x,y);v.rotation.y=g*rt/4,b.add(v)}i.add(b)}const f=e.getRenderTarget(),d=e.getClearColor(new ht),u=e.getClearAlpha();try{e.setRenderTarget(o),e.setClearColor(0,0),e.clear(),e.render(i,r)}finally{e.setRenderTarget(f),e.setClearColor(d,u),h.dispose(),l.dispose();for(const p of c)p.dispose()}}function z3(e,t,o,s,n,a){const i=!!e.andes,r=new xt({map:o,side:it,vertexColors:!0,transparent:!0,forceSinglePass:!0}),h=new xt({map:s,vertexColors:!0,transparent:!0}),c=new oe({map:t.texture,side:it,transparent:!0,forceSinglePass:!0,depthWrite:i,alphaTest:.31}),l=new fa({map:t.texture,side:it,transparent:!0,forceSinglePass:!0,colorWrite:!1,alphaTest:.31}),f=new fa({depthPacking:a2,map:t.texture,side:it,alphaTest:.31}),d=g=>m3(g,t,e.trees?.length>=14);f.onBeforeCompile=d,l.onBeforeCompile=g=>{d(g),Object.assign(g.uniforms,a),g.vertexShader=`
      uniform int overlapCount;
      uniform vec3 eye;
      uniform float threshold,forestRange;
      varying float strength;
    `+g.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float reach=distance(instanceMatrix[3].xz,eye.xz);
      float h=instanceMatrix[1].y;
      float zone=threshold*${Qa};
      // Solid cards have already written their own depth.
      if(${i}||gl_InstanceID>=overlapCount||reach<.69*zone){
        gl_Position=vec4(0.,0.,2.,1.);
        return;
      }
      int species=int(cell.y)*2+(int(cell.x)/4);
      float limit=(species==7||species>=14)?${Is.toFixed(1)}:forestRange;
      strength=smoothstep(.57*zone,.9226*zone,reach)*(1.-smoothstep(.79*limit,limit,reach));
    `),g.fragmentShader=`varying float strength;
`+g.fragmentShader.replace("#include <alphatest_fragment>",`
        diffuseColor.a*=strength;
        #include <alphatest_fragment>
      `)};function u(g,b,x,y=!1){const v=y?"gl_InstanceID<overlapCount":b?"lod<=0.":"lod>=1.";b&&(d(g),g.vertexShader=`varying vec4 support;
`+g.vertexShader.replace("vMapUv=(vec2(card.x",`
          // The stem is often narrower than the last mip's coverage.
          float scaleX=instanceMatrix[0].x;
          support.xyz=vec3(card.x*scaleX,card.y,instanceMatrix[1].y);
          vMapUv=(vec2(card.x`),g.fragmentShader=`varying vec4 support;
`+g.fragmentShader),Object.assign(g.uniforms,a);const w=`
      varying float lod;
      ${y?"uniform int overlapCount;":""}
      uniform vec3 eye;
      uniform float threshold;
      uniform float forestRange;
      uniform float windTime;
      uniform vec3 skyFill;
      uniform vec3 canopySun;
      uniform float sunStrength;
    `,z=x?`
      float wind=windTime+dot(instanceMatrix[3].xz,vec2(.43,.64));
      float gust=sin(wind)*.005+sin(wind*2.7+position.z*19.)*.0015;
      transformed.x+=gust*position.y*position.y;
      transformed.z+=gust*.58*position.y;
    `:"",k=x||b?`
      ${b?`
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
    `:"";g.vertexShader=w+g.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec3 rootToEye=instanceMatrix[3].xyz-eye;
        float reach=length(rootToEye.xz);
        float h=${b?"instanceMatrix[1].y":"length(instanceMatrix[1].xyz)"};
        float zone=threshold*${Qa};
        lod=clamp((reach/zone-.57)/.43,0.,1.);
        // A tree's whole batch entry shares a root and height. Collapse
        // the unused representation before rasterising it. A zero-weight
        // card can cover most of the view as we pass under a large spruce.
        // Depth and reflection cameras still need their own silhouettes.
        if(${v}){
          gl_Position=vec4(0.,0.,2.,1.);
          return;
        }
        ${b?`
          int species=int(cell.y)*2+(int(cell.x)/4);
          float limit=(species==7||species>=14)?${Is.toFixed(1)}:forestRange;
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
        ${z}
        ${k}
      `),g.fragmentShader=`varying float lod; uniform float clearDepth;
`+g.fragmentShader.replace("#include <alphatest_fragment>",`
        // Blend the fringe, retaining depth writes for the rest. A fixed
        // screen-door pattern shimmers as the car passes each tree line.
        ${b?"diffuseColor.rgb/=max(.19,diffuseColor.a);":""}
        float foliage=smoothstep(${b?".116,.697":".194,.71"},diffuseColor.a);
        float contribution=${b?"smoothstep(.0,.82,lod)*support.w":"1.-smoothstep(.18,1.,lod)"};
        ${b?`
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
          diffuseColor.rgb=mix(diffuseColor.rgb,${e.native?"vec3(.105,.092,.072)":"vec3(.042,.033,.019)"},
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
          if(foliage<${b?".42":".5"}||${b?"pattern>=swap":"pattern<swap"})discard;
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
        `)),b||ft(g,e,x?.93:1.04),(x||b)&&ks(g,e)}h.onBeforeCompile=g=>u(g,!1,!1),r.onBeforeCompile=g=>u(g,!1,!0);const p=n.map(g=>{const b=r.clone();return b.map=g,b.onBeforeCompile=r.onBeforeCompile,b.customProgramCacheKey=()=>"canopy-sway"+i,b});c.onBeforeCompile=g=>u(g,!0,!1);const m=c.clone();return m.depthWrite=!0,m.onBeforeCompile=g=>u(g,!0,!1,!0),m.customProgramCacheKey=()=>"canopy-depth-colour-"+i+t.height,h.customProgramCacheKey=()=>"conifer-wood"+i,r.customProgramCacheKey=()=>"canopy-sway"+i,c.customProgramCacheKey=()=>"canopy-distance-"+i+t.height,f.customProgramCacheKey=()=>"canopy-shadow-"+t.height,l.customProgramCacheKey=()=>"canopy-depth-"+i+t.height,{crown:r,layers:p,trunk:h,far:c,outer:m,depth:f,silhouette:l}}function S3(e){const{forest:t,alpine:o,track:s,gorge:n,steppe:a}=e,i=ot(579+s.length),r=new Map,h=new Map,c=e.trees?.length>=14,l=s.width*.5,f=!!s.land,d=s.land==="septima",u=(x,y)=>Math.floor(x/3)*65536+Math.floor(y/3);function p(x,y,v){const w=u(x,y);for(let z=-1;z<=1;z++)for(let M=-1;M<=1;M++){const k=h.get(w+65536*z+M);if(k&&k.some(C=>(x-C.x)**2+(y-C.z)**2<v**2))return!1}return h.has(w)||h.set(w,[]),h.get(w).push({x,z:y}),!0}function m(x,y,v,w,z){const{x:M,z:k}=x;if(a&&e.bales?.some(B=>(B.x-M)**2+(B.z-k)**2<(v>4?9:2.27))||e.cascade?.clear(M,k,1.86)||e.hamlet?.clear(M,k,v>4?1.67:.7)||s.clearView?.(M,k)||e.creek?.clear(M,k)||e.plots?.clear(M,k,.81))return;for(const B of e.sightLines){const N=B.heading,q=M-B.x,E=k-B.z,O=q*Math.sin(N)-E*Math.cos(N);if(O>1.3||O<-11)continue;const Y=q*Math.cos(N)+E*Math.sin(N);if(Math.abs(Y)<B.width*.5+Math.min(1.7,w*.53))return}const C=(x.perch??e.ground(M,k))-(n?Math.min(.54,.048+.025*v):.014),_=rt*i(),S=(i()-.47)*(Po(y)?.087:.19);let A=w*(.79+.41*i());const D=(.73+.54*i())*(y===7?1.18:1);if(x.gone)return;const P=e.nearest(M,k);if(e.hamlet&&(j0(M,k,P,v)||e.hamlet.rails?.clear(M,k,v>4?1.38:.48)))return;if(a){if(tl(P.s,P.lateral)||e.vines?.inside(M,k,v>4?2.45:.73))return;if(v>4){const{s:B,lateral:N}=P,q=B<730?-7.04:B>837&&B<1510||B>2490?7.04:0;if(q&&Math.abs(N-q)<5.4)return}}if(e.control&&e.control.extent(P)<(v>4?1.52:.26))return;if(n&&x.perch===void 0){if(P.s>317&&P.s<414&&P.d<10)return;if(P.s>1070&&P.s<2900){const B=P.s<1958==P.lateral>0;if(P.d<(B?9.32:6.25))return}}const F=y===7||y===14?1.06:v<6?1.58:2.17,T=x.surveyed&&v>4&&P.d<l+F+.4&&P.d>l+.75&&e.survey.green(M,k);if(P.d<l+F&&!s.layby&&!T)return;T&&(f||(v=Math.max(v,8.2)),!Po(y)&&!f&&(y=4)),d&&x.surveyed&&v>1.9&&v<7&&P.d<l+22&&!Po(y)&&(v+=2.8);const L=d&&v<15&&y>3;if(f&&x.surveyed&&v>4&&(y<8||d&&y===12)&&P.d<l+14){y=y%2||v<9?12:6;const B=v*(L?1.2:.85);w=Math.max(w,B),A=Math.max(A,B)}e.andes&&e.survey&&x.surveyed&&y===11&&P.d<l+6&&(y=6);const j=y===15?e.pine:e.trees?.[y];if(j&&!s.layby){if(e.plots&&v>2)for(const q of e.plots.sites){if(q.kind!=="cabin"||Math.abs(q.s-P.s)>43)continue;const E=M-q.x,O=k-q.z,Y=q.y+8.81-C;if(Y<j.foot*v||C+v<q.y)continue;const $=Math.abs(E*q.u+O*q.v)-6.21,G=Math.abs(E*q.v-O*q.u)-5.29,Q=Math.hypot(Math.max(0,$),Math.max(0,G))-.22-Math.abs(S)*Math.min(Y,v),tt=Math.min(1,Q/(Math.max(w,A)*j.aspect*.5));if(tt<.38)return;w*=tt,A*=tt}const B=P.y-C+3.68,N=e.andes&&e.survey&&x.surveyed&&(!T||f)&&v>(f?4:5)&&!Po(y)?y3[y]:0;if(N&&B/N<16&&P.d<l+12){v=Math.max(v,B/N),f&&(w=Math.max(w,v*(L?1.12:.8)),A=Math.max(A,v*(L?1.02:.72)));const q=at((P.d-l+2.4)/(Math.max(w,A)*j.aspect*.5),f?.8:.5,1);w*=q,A*=q}else if(Math.min(j.foot,.178)*v<B){const q=P.d-l-.26-Math.abs(S)*at(B,0,v),E=Math.max(w,A)*j.aspect*.5,O=Math.min(1,q/E);if(O<.42&&!T)return;w*=T?Math.max(.95,O):O,A*=T?Math.max(.95,O):O,j.foot<.141&&(v*=Math.sqrt(O))}}const R=w3(M,k);r.has(R)||r.set(R,[]);const I=y===4||y===12,U=Z(Po(y)?15390924:I?16775668:16375749,D*(I?1.7:1.04));y!==7&&y<14&&x.perch===void 0&&v>2.65&&P.d<100&&e.course?.post({x:M,y:C,z:k},at(.013*v,.062,.36),v*.81,"tree");const V=e.native?_r(y,v,(Math.sin(M*12.9898+k*78.233)*43758.5453%1+1)%1,W(M*.019,k*.023),d&&P.d<l+24||P.d<l+9):y;if(e.native&&v>6&&!e.plots){const B=(j?.aspect??1)*.9,N=P.d-l-3.5,q=Math.min(v*(V===y?.62:.5),2*N)/B;w=Math.max(w,q*(V===y?1:.9)),A=Math.max(A,q*(V===y?.9:1))}e.native&&z.multiplyScalar(e.survey.cover&&!d&&!s.grazed?v>3?1.42:1.15:v>3?d?.86:.76:.88),r.get(R).push({x:M,y:C,z:k,kind:y,look:V,h:v,width:w,depth:A,lean:S,a:_,pigment:z,trunk:U})}const g=o?140:t?99:186;function b(x){if(s.layby||x>=0&&x<=s.length)return s.sample(x);const y=s.sample(at(x,0,s.length)),v=x-y.s;return y.x+=Math.sin(y.heading)*v,y.z-=Math.cos(y.heading)*v,y}if(e.andes&&e.survey)y0(e,m,i,W);else if(!o)for(let x=-133;x<s.length+163;x+=1.83){const y=b(x);for(const v of[-1,1]){const w=t?16:n?13:a?2:7;for(let z=0;z<w;z++){const M=(z+i())/w,k=l+(t?2.16:4)+M*g,C=H(y,k*v,0,(i()-.5)*(7+M*21)),{x:_,z:S}=C,A=W(.016*_,.018*S),D=W(.064*_,.052*S),P=W(x*.009+v*4,5.23+M);if(t){const B=(.32+.36*D+.47*A)*(.68+.46*P);if(i()>B||P<.235&&k<26)continue}else{const B=e.survey?Si(e.survey,_,S):0;if(a&&(W(.009*_,.025*S)<.65||D<.63||e.ground(_,S)<e.waterLevel+1.4))continue;const N=at(2.66*A+.66*D-1.19)*(.56+.63*M);if(i()>Math.min(1,.84*N+.89*B+(n?.23:0)))continue}if(e.buildings.some(B=>(C.x-B.x)**2+(C.z-B.z)**2<(B.r+1.6)**2)||(k<34||k>52&&Math.abs(y.curvature)>.017)&&(x<0||x>s.length?Math.hypot(k,Math.max(0,-100-x,x-s.length-110)):e.nearest(_,S).d)<l+(t?2.21:n?2.56:4.71)||!p(_,S,t?2.41:n?3.58:4.12))continue;if(c&&!s.layby){const B=!t&&M<.23,N=W(_*.021+.36,S*.018),q=B&&e.hamlet?.near(_,S),E=a?0:n?.62+.48*A-.34*(1-M):t?.588+.41*D-.254*P-.105*(1-M):q?.11:B?.25+.33*D:.54+.34*A,O=i(),Y=i(),$=O<E,G=$?Y<.19?0:Y<.33?1:Y<.42?2:Y<.52?3:Y<.723?8:Y<.914?9:Y<.986?10:13:Y<.116?4:Y<(q?.41:.636)?6:Y<(q?.87:.76)?11:12,Q=at(.48*i()+.32*N+.18*D+.07*A),tt=(t?12.4:n?10.3:7.8)+(t?17:15.8)*Q,st=$?G===3?3.2+Q*10:G===9?tt*(.41+.56*i()):tt:G===11?3.3+6.6*Q:(q?4.7:6.4)+(t?13:10.73)*Q,lt=st*($?.79+.47*i():G===4?.94+.62*i():.77+.434*i()),nt=.61*W(_*.031,S*.037)+.39*i(),vt=(.668+.714*i())*(t?$?.88:1.37:$?.956:1.29),ut=$?G===13?9070397:nt>.62?6977098:nt>.43?6123855:5466461:n?nt>.78?12041561:nt>.59?9479746:nt>.395?7705665:5732408:a?nt>.7?12696945:nt>.53?10789974:9016392:t?nt>.72?13258258:nt>.535?14128935:nt>.41?11903794:7768643:nt>.78?11825191:nt>.59?12031808:nt>.395?9605952:6651975;m(C,G,st,lt,Z(ut,vt));continue}const F=t?i()<.76+.47*D-.13*P:i()<at(D*1.35-.48),T=F?i()<.16?3:i()<(s.layby?.46:.29)?2:i()<.46?1:0:i()>.32?4:6,L=at(.39*i()+.46*A+.23*D),j=F?T===3?4+L*10:10.8+20*L:t?5+L*13:4+L*12.4,R=j*(F?.79+.47*i():t?.71+.53*i():.88+.77*i()),I=.59*W(_*.031,S*.037)+.41*i(),U=(.63+.59*i())*(t?1:F?.86:1.09),V=F?Z(D>.47?6519656:6912081,U):Z(I>.77?11825704:I>.57?12359222:I>.4?10263362:7899204,U);m(C,T,j,R,V)}}}if(!e.andes)for(let x=-48;x<s.length+70;x+=o?3.5:1.24){const y=b(x);for(const v of[-1,1]){const w=W(.065*x+v*42,.31);if(i()>(o?.52:t?1.25:n?1.49:a?.245:.84)*w)continue;const z=1+Math.floor(i()*(t?4:n?3:2));for(let M=0;M<z;M++){const k=l+1.41+i()**1.21*(t?9:o?6:8),C=H(y,k*v,0,(i()-.5)*5.7);if((x<10&&x>-10||x>s.length-8&&x<s.length+5)&&k<l+5.9||v>0&&x>33&&x<71&&k<l+4.4||e.buildings.some(j=>(C.x-j.x)**2+(C.z-j.z)**2<(j.r+.6)**2))continue;const _=!o&&i()<(t?.38:n?.31:a?0:.095)&&k>l+3,S=o?.22+.74*i():_?1.29+i()*5.28:.67+3.1*w*i(),A=S*(_?1.42:.93+.69*i()),D=W(C.x*.07,C.z*.07)*.74+.26*i(),P=n?D>.73?10333769:D>.58?8757301:D>.29?6982194:5339187:t&&!s.layby?D>.71?14177815:D>.584?14980916:D>.455?11118385:D>.32?9675338:6521907:D>.77?13668657:D>.61?12627266:D>.37?9871938:7702321,F=c&&W(C.x*1.05,C.z*1.73)>.57?14:7,T=o||!c?1.44:_?1.01:F===14?1.32:t?.798:.602,L=Z(_?7702880:o?8618838:P,(.78+.74*i())*T);m(C,_?S<2.8?5:3:F,S,A,L)}}}if(n){const x=(v,w,z,M)=>{const k=M?1.16+4.4*i()**1.4:6.4+12.3*i(),C=i()<(M?.19:z>.74?.87:.42),_=C?M?3:i()<.46?1:8:M?i()<.28?14:7:i()<.43?6:11;p(v,w,M?1.64:3.26)&&m({x:v,z:w},_,k,k*(C?.67+.44*i():.84+.73*i()),Z(C?5400648:M?i()<.5?7505977:9219387:8363592,.66+.74*i()))};let y=0;for(const v of e.creek.rows){if(y++%2)continue;const w=W(v.length*.044,.51);for(const z of[-1,1]){if(i()>.3+.77*w)continue;const M=z*(v.radius+.44+i()**1.84*8.46);x(v.x+M*v.dx,v.z+M*v.dz,w,Math.abs(M)<v.radius+2.25||i()<.38)}}for(let v=68;v<s.length-50;v+=1.17){const w=s.sample(v);for(const z of[-1,1]){if(v>1050&&v<2900&&z===(v<1958?1:-1))continue;const M=l+1.87+i()**1.23*19.76,k=H(w,M*z),C=e.ground(k.x,k.z),_=Math.hypot(e.ground(k.x+1,k.z)-C,e.ground(k.x,k.z+1)-C);_<2.1&&W(v*.045,M*.16)>.23&&x(k.x,k.z,_,M<7.2||i()<.51)}}}if(a&&c){const x=ot(289512);for(const y of e.buildings){const{s:v,lateral:w}=e.nearest(y.x,y.z),z=s.sample(v),M=Math.sign(w),k=Math.abs(w),C=4.26+x(),_=x()<.54?6:11;for(let S=0;S<5;S++)for(let A=-3;A<=3;A++){if(S<2&&Math.abs(A)<2||x()<.27)continue;const D=k+(S-.6)*C+(x()-.5)*1.25,P=H(z,D*M,0,A*C+x()*1.7),{x:F,z:T}=P;if(e.nearest(F,T).d<9.56||e.ground(F,T)<e.waterLevel+1.3||e.buildings.some(R=>(F-R.x)**2+(T-R.z)**2<(R.r+1.9)**2)||!p(F,T,3.38))continue;const L=3.81+x()*2.57+(S===4?2:0),j=x()<.14?12:_;m(P,j,L,L*(.92+.48*x()),Z(j===12?9019472:x()<.57?6847026:9545280,.83+x()*.52))}}}for(const x of e.ledges||[])p(x.x,x.z,2.4)&&m({x:x.x,z:x.z,perch:x.y},i()>.5?9:1,x.h,x.h*(.62+.23*i()),Z(5467717,.7+.81*i()));if(o&&c&&b3(e,m,p),t&&c&&!s.layby){const x=s.sample(s.length);for(let y=0;y<1480;y++){const v=s.length+112+i()*99,w=(i()-.5)*122,z=H(x,w,0,v-s.length);if(!p(z.x,z.z,2.4))continue;const M=16+14*W(.089*w,.047*v)+i()*11,k=i()<.39?8:i()<.28?10:i()<.7?1:0;m(z,k,M,M*(.46+.38*i()),Z(6453084,.46+.32*i()))}}if(s.layby){for(let x=0;x<305;x++){const y=4.26+Math.pow(i(),1.38)*27,v=.31+i()*39-2*y*.26;if(e.nearest(y,v).d<l+1.18||!p(y,v,1.35))continue;const w=12+15*i(),z=Math.floor(3*i());m({x:y,z:v},z,w,w*(.78+i()*.45),Z(6845520,.78+.53*i()))}for(let x=0;x<89;x++){const y=4.54+Math.pow(i(),1.32)*9.2,v=-2+15.2*i();if(e.nearest(y,v).d<l+.97||!p(y,v,.78))continue;const w=.55+2.86*i()**1.7,z=i()<.24,M=z?6714958:i()<.31?13010995:i()<.52?12233805:8491827;m({x:y,z:v},z?5:c?14:7,w,w*(1.12+.55*i()),Z(M,.81+1.39*i()))}}return r}function _3(e){let t=0;for(const o of e.values())t+=o.length;return Math.max(1,t)}function C3(e){e.native=!!e.andes&&!!e.survey&&e.trees?.length>=14&&!Uo(e),e.alpine&&e.trees?.[9]&&(e.pine=v3(e.trees[9]));const t=S3(e),o=e.pine?[1,3,7,9,10,13]:[7];let s=Array.from({length:Math.max(e.trees?.length||0,8)},(n,a)=>e.alpine&&!o.includes(a)?null:e.trees?.[a]??ca(a));if(e.trees?.length===14&&s.push(ca(7)),e.pine&&s.push(e.pine),e.andes)for(const n of[7,14])s[n]&&(s[n]=s1(s[n]));return e.native&&(s=d3(s)),e.woodland={beds:t,models:s,cell:Ke},e.woodland}const Ja=160;function P3(e){const t=new Map;for(const o of e.values())for(const s of o){const n=s.kind===7||s.kind>=14,a=Math.floor(s.x/Ja)+" "+Math.floor(s.z/Ja)+(n?" shrub":"");let i=t.get(a);i||t.set(a,i={shrub:n,trees:[]}),i.trees.push(s)}return[...t.values()]}function A3(e,t,o,s){const n=Us(e.trees?.length>=14),a=new zt;return P3(t).map(({shrub:i,trees:r})=>{const h=new Gt;h.setIndex(n.index);for(const[p,m]of Object.entries(n.attributes))h.setAttribute(p,m);const c=new Je(new Float32Array(r.length*2),2);h.setAttribute("cell",c);const l=new Ht(h,s.far,r.length),f=new Mo,d=new Vo;let u=0;return r.forEach((p,m)=>{const g=p.width*o[p.look].aspect,b=-Math.sin(p.lean)*p.h;a.set(g,0,b*Math.cos(p.a),p.x,0,p.h,0,p.y,0,0,-b*Math.sin(p.a),p.z,0,0,0,1),l.setMatrixAt(m,a),l.setColorAt(m,p.pigment),c.setXY(m,p.look%2*4+Math.round(4*p.a/rt)%4,Math.floor(p.look/2)),u=Math.max(u,g+Math.abs(b)+.42*p.h),f.expandByPoint(d.set(p.x,p.y,p.z)).expandByPoint(d.set(p.x,p.y+p.h,p.z))}),l.boundingSphere=f.expandByScalar(u).getBoundingSphere(new On),l.matrixAutoUpdate=!1,l.layers.enable(mt),l.castShadow=!0,l.customDepthMaterial=s.depth,l.name="Stand of trees",e.group.add(l),{o:l,shrub:i}})}function D3(e){const{beds:t,models:o}=C3(e);e.canopy=e1(e,t);const s=e.texture("/ground/fir_tree_01_bark_diff.webp"),n=[];e.trees&&n.push(e.texture("/ground/canopy.webp")),e.trees?.length>6&&n.push(e.texture("/ground/stand.webp")),e.native&&n.push(h3());for(const P of n)P.anisotropy=1;const a=o1(),i=e.alpine?160:jt?128:256,r=new Se(8*i,(o.length>8?16:8)*i,{minFilter:ve,magFilter:Ot,generateMipmaps:!0,colorSpace:Kt,depthBuffer:!0});e.native&&(r.models=o);const h={overlapCount:{value:0},clearDepth:{value:0},eye:{value:new Vo},threshold:{value:40},windTime:{value:0},forestRange:{value:1270},skyFill:{value:new ht(1,1,1).multiplyScalar(e.climate.leaf)},canopySun:{value:new Vo(...Es(e.track)).normalize()},sunStrength:{value:Math.min(1,e.climate.sun*.24)}},c=z3(e,r,a,s,n,h),l=e.survey&&!e.alpine;if(l&&!e.steppe){const P=c.far.clone();P.depthWrite=!0,P.onBeforeCompile=c.far.onBeforeCompile,P.customProgramCacheKey=c.far.customProgramCacheKey,x3(e,o,P)}e.prepareWoodland=P=>k3(P,o,r,s,a,n),e.disposeWoodland=()=>{r.dispose(),c.depth.dispose(),e.canopy?.map.dispose()};const f=[];function d(P,F,T){const L=new Ht(P,F,T);return L.count=0,L.frustumCulled=!1,L.matrixAutoUpdate=!1,L.instanceMatrix.setUsage(se),L.instanceColor=new Je(new Float32Array(3*T),3),L.instanceColor.setUsage(se),L.boundingSphere=new On(new Vo,1),f.push(L),e.group.add(L),L}const u=o.map((P,F)=>{if(!P)return;const T=e.andes?480:F===7||F===14?283:228,L=d(P.wood,c.trunk,T);L.receiveShadow=!0;const j=d(P.crown,P.layered?c.layers[P.atlas]:c.crown,T);j.receiveShadow=!0,L.renderOrder=-7;const R=F===14||F===7||F===5||F===15;return j.renderOrder=R?-5.8:F===3||F===11?-5.9:-6,e.mirrorDetail?.register(L,null),e.mirrorDetail?.register(j,null),e.track.layby&&(L.layers.enable(mt),j.layers.enable(mt)),{trunk:L,crown:j}}),p=e.andes?A3(e,t,o,c):null,m=p?1:_3(t),g=Us(e.trees?.length>=14),b=new Je(new Float32Array(m*2),2);b.setUsage(se),g.setAttribute("cell",b);const x=d(g,c.outer,m);x.layers.enable(mt);let y;e.captureTrees=P=>{P&&(y=h.threshold.value),h.threshold.value=P&&!e.track.layby?.01:y};const v=Us(e.trees?.length>=14);v.setAttribute("cell",b);const w=new Ht(v,c.silhouette,1);w.instanceMatrix=x.instanceMatrix,w.boundingSphere=x.boundingSphere,w.count=0,w.matrixAutoUpdate=!1,w.frustumCulled=!1,w.castShadow=!0,w.customDepthMaterial=c.depth,w.renderOrder=-5,w.name="Crown depth and sunlight",e.group.add(w),e.mirrorDetail?.register(w,null);const z=new Ht(g,c.far,1);z.instanceMatrix=x.instanceMatrix,z.instanceColor=x.instanceColor,z.boundingSphere=x.boundingSphere,z.count=0,z.matrixAutoUpdate=!1,z.frustumCulled=!1,z.layers.enable(mt),z.renderOrder=-8,z.name="Crown transitions",e.group.add(z),x.renderOrder=-8.5;const M=new Te,k=new Vo,C=16,_=new Array(1280*C);let S;function A(P,F){P.setMatrixAt(P.count,M.matrix),P.setColorAt(P.count++,F)}function D(P,F,T){const L=P.position;k.copy(L),h.threshold.value=T,h.forestRange.value=F,F=p?T+fo:F+fo;for(const q of f)q.count=0,q.boundingSphere.center.copy(L);const j=Math.floor((L.x-F)/Ke),R=Math.floor((L.x+F)/Ke),I=Math.floor((L.z-F)/Ke),U=Math.floor((L.z+F)/Ke);_.fill(null,0,Math.floor(F*C)+1);for(let q=j;q<=R;q++)for(let E=I;E<=U;E++){const O=t.get(q*65536+E);if(O)for(const Y of O){const $=(Y.x-L.x)**2+(Y.z-L.z)**2;if($>F*F||(Y.kind===7||Y.kind>=14)&&$>(Is+fo)**2)continue;const G=Math.floor(Math.sqrt($)*C);Y.next=_[G],_[G]=Y}}function V(q){for(let E=_[q];E;E=E.next){const O=T*M3(E.h)+fo;if(q<=O*C){const{trunk:tt,crown:st}=u[E.look];tt.count<tt.instanceMatrix.count&&(M.position.set(E.x,E.y,E.z),M.rotation.set(0,E.a,E.lean,"YXZ"),M.scale.set(E.width,E.h,E.depth),M.updateMatrix(),A(tt,E.trunk),A(st,E.pigment))}if(p)continue;const Y=o[E.look],$=E.width*Y.aspect,G=-Math.sin(E.lean)*E.h;M.matrix.set($,0,G*Math.cos(E.a),E.x,0,E.h,0,E.y,0,0,-G*Math.sin(E.a),E.z,0,0,0,1);const Q=Math.round(4*E.a/rt)%4;b.setXY(x.count,E.look%2*4+Q,Math.floor(E.look/2)),A(x,E.pigment)}}const B=Math.ceil((T+fo)*C);for(let q=B;q>=0;q--)V(q);z.count=h.overlapCount.value=x.count,z.visible=z.count>0;for(let q=Math.floor(F*C);q>B;q--)V(q);function N(q,E){q.clearUpdateRanges(),q.addUpdateRange(0,E*q.itemSize),q.needsUpdate=!0}p||N(b,x.count),w.count=x.count,w.visible=x.count>0;for(const q of f)q.visible=q.count>0,q.visible&&(N(q.instanceMatrix,q.count),N(q.instanceColor,q.count))}e.updateWoodland=(P,F,T,L,j=0)=>{h.clearDepth.value=j,h.windTime.value=L===void 0?h.windTime.value+P*1.46:L*1.46,h.skyFill.value.setScalar(e.climate.leaf),h.sunStrength.value=Math.min(1,e.climate.sun*.24);const{plants:R}=Gn(T),I=R==="low"||R==="minimum",U=R==="high"||R==="ultra";h.eye.value.copy(F.position);const V=(e.forest?e.track.layby?212:344:e.alpine?442:e.gorge?865:l?1270:415)*({minimum:.6,low:.76,ultra:e.andes?1.35:1}[R]||1);if(p)for(const{o:B,shrub:N}of p){const q=(N?Is:V)+B.boundingSphere.radius,E=F.position.distanceToSquared(B.boundingSphere.center);B.visible=E<q*q,B.renderOrder=-8.9+.8*Math.min(1,Math.sqrt(E)/2400)}S===R&&k.distanceToSquared(F.position)<fo**2||(S=R,D(F,V,e.andes?{minimum:15,low:27,medium:40,high:52,ultra:72}[R]:I?21:e.track.layby?60:U?44:32))}}function T3(e,t){const o=new xt({map:t,alphaTest:.39,alphaToCoverage:!0,side:it,vertexColors:!0});return o.customProgramCacheKey=()=>"leaf"+!!e.andes,o.onBeforeCompile=s=>{Ut(s,e,.85),ft(s,e,.86),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal=normalize(mix((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal,.23));
    `),ks(s,e,".55","1.5")},o}function pn(e,t){const o=new Me(2,2,2,e,e,e),s=o.attributes.position,n=new Map,a=[],i=[],r=[],h=[];for(let l=0;l<s.count;l++){const f=s.getX(l),d=s.getY(l),u=s.getZ(l),p=Math.round(f*e)+32*Math.round(d*e)+1024*Math.round(u*e);if(!n.has(p)){n.set(p,i.length/3);const m=u+.24*f-.32*d,g=d-.29*u+.17*f,b=W(t+f*1.7+u*.74,1.53*g),x=W(m*6.2+t,g*7.9+f),y=Math.abs(W(3.9*m+t,1.2*g+f)-.48),v=Math.abs(W(f+m,4.2*g+t)-.52),w=Math.max(at(1-y*8),at(1-v*11)),z=(.82+.31*b+.105*x-.15*w-.094*d)/Math.pow(f**4+d**4+u**4,.25),M=f*z+.16*d,k=d*z+.14*u-.08*f,C=u*z+.09*d;i.push(M,k,C),h.push(C,k);const _=(.52+.5*at(d+.4)+.19*x)*(1-.42*w)*(.77+.35*b);r.push(_,_,_)}a.push(n.get(p))}const c=dt(i,Array.from(o.index.array,l=>a[l]),r,h);return o.dispose(),c}function j3(e){const t=e.rand,o=new xt({map:e.texture("/ground/rock_face_diff.webp"),normalMap:e.texture("/ground/rock_face_nor_gl.webp",!0),normalScale:new gt(.91,.91),vertexColors:!0});o.onBeforeCompile=c=>{ft(c,e,.8),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`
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
    `)};const s=new ce(e,pn(4,27),o,660,135,!0),n=new ce(e,pn(8,43),o,375,84,!0),a=new ce(e,pn(2,12),o,113,76,!1),{track:i,alpine:r}=e,h=i.width/2;for(let c=-48;c<i.length+72;c+=.9+t()*2.9){const l=i.sample(c);if(t()<(r?.79:.24)){const w=t()<.8?1:-1,z=H(l,(h+1.6+t()*3.2)*w),M=.09+.51*t()**3;a.add(z.x,e.ground(z.x,z.z),z.z,.12,t()*rt,.2,M,M*(.5+t()*.58),M*1.3,Z(15066328,.68+.64*t()))}if(!r||t()>.68)continue;const f=h+5+t()**1.7*54,d=H(l,(t()<.89?1:-1)*f),u=e.nearest(d.x,d.z),p=Math.min(u.d-h-2,(1+t()*7)*(.3+1.13*W(c*.019,1)));if(p<.34)continue;const m=e.ground(d.x,d.z),g=t()<.57,b=Z(g?15131093:16776946,.73+.56*t()),x=u.d-h<15&&p>1.15?n:s,y=Math.floor(W(c*.24,3)*4)*Math.PI*.5,v=Math.min(p,(u.d-h-1.42)*.59);x.add(d.x,m-.22*v,d.z,.19*t(),y-.36-l.heading+t()*.47,-.22+t()*.47,v*.86,v*(g?1.49:.68),v*1.07,b)}a.finish(),s.finish(),n.finish()}function F3(e){const{track:t,forest:o,alpine:s}=e,n=ot(1696),a=[],i=[],r=[];for(let f=0;f<16;f++){const d=f*2.39+n()*.3,u=Math.sin(d),p=Math.cos(d),m=.08+n()*.21,g=u*m,b=p*m,x=.22+n()*.52,y=(.66+n()*.51)*(1.12-.5*x),v=a.length/3,w=n()*rt,z=.009+n()*.017,M=z*Math.sin(w),k=z*Math.cos(w);a.push(g-M,0,b-k,g+M,0,b+k),a.push(g+x*u*.21-M*.75,y*.62,b+x*p*.21-k*.75,g+x*u*.21+M*.75,y*.62,b+x*p*.21+k*.75),a.push(g+x*u,y,b+x*p),i.push(v,v+1,v+2,v+2,v+1,v+3,v+2,v+3,v+4);const C=n()<.36;for(const _ of[.26,.25,.81,.94,1.35])r.push(_*(C?1.26:.79),_,_*(C?1.15:.8))}for(let f=0;f<3;f++){const d=rt*n(),u=Math.sin(d),p=Math.cos(d),m=.98+n()*.43,g=a.length/3;for(const[b,x,y,v,w]of[[0,.09,.009,0,.24],[1,.18,.007,.81,1.02],[2,.23,.033,.89,1.85],[3,.31,.002,1,2.1]]){for(const z of[-1,1])a.push(u*x+z*p*y,m*v,p*x-z*u*y),r.push(w*1.38,w,w*.96);if(b){const z=g+2*b;i.push(z-2,z-1,z,z,z-1,z+1)}}}const h=dt(a,i,r),c=new xt({vertexColors:!0,side:it}),l=$o(e,h,c,33,21);for(let f=-14;f<t.length+12;f+=o?.49:.34){const d=t.sample(f);for(const u of[-1,1]){const p=W(f*.13,u);if(n()>.43+p)continue;const m=n();if(t.gallery&&f>t.gallery[0]-1&&f<t.gallery[1]+1)continue;const g=H(d,(t.width/2+.77+m*1.81)*u,0,n()*.58),b=e.ground(g.x,g.z),x=(.18+n()*.34)*(.58+p)*(.75+m*.55),y=W(f*.24,u*3)+.21*n()>.61,v=Z(e.gorge||e.andes?y?10201154:7836996:y?s?13018465:14006377:o?8687684:10791256,.73+n()*.64);l.add(g.x,b-x*.18,g.z,0,n()*rt,0,x,x,x,v,.31)}}l.finish(null)}function L3(e){e.stones?Z0(e):j3(e),n1(e),e.hamlet&&a1(e),e.steppe&&i1(e),F3(e),B3(e),D3(e),r1(e)}function ti(e,t,o,s=.28){const n=T3(e,e.texture(t));return n.alphaMap=e.texture(o,!0),n.alphaTest=s,n.alphaMap.anisotropy=2,n.map.anisotropy=2,n}function ei(e){const t=[],o=[],s=[],n=[],a=ot(4321),i={fir:[[308,798,668,407],[644,386,978,27],[177,320,440,40]],rowan:[[168,487,1012,17],[1008,1016,268,595]],fern:[[76,979,259,92],[292,808,485,16],[711,922,868,98]],herb:[[505,872,652,316],[681,849,822,417],[834,844,976,372]]};function r(h,c,l,f,d,u,p,m,g,b){const x=i[e],[y,v,w,z]=x[Math.floor(a()*x.length)],M=Math.cos(f),k=Math.sin(f),C=Math.cos(g),_=Math.sin(g),S=e==="fern"||e==="herb"?2:1,A=t.length/3;for(let D=0;D<=S;D++){const P=D/S,F=(.56+P*.49)*b,T=c+u*P+m*4*P*(1-P);for(const L of[-1,1]){const j=L*p*.5;t.push(h+d*P*M+j*k*C,T+j*_,l+d*P*k-j*M*C),e==="rowan"?o.push((y+(w-y)*P)/1024,1-(L<0?v:z)/1024):o.push((L<0?y:w)/1024,1-(v+(z-v)*P)/1024),n.push(F,F,F)}if(D){const L=A+(D-1)*2;s.push(L,L+1,L+2,L+2,L+1,L+3)}}}if(e==="fir")for(let h=0;h<78;h++){const c=(h+a())/78,l=.161+.803*c,f=h*2.399+a()*.62,d=(.148-.118*c)*(.76+a()*.46),u=d*(.35*c-.24-.24*a()),p=(.79+a()*.46)*(1+c*.24);r(0,l,0,f,d,u,d*.68,-d*.087,(a()-.5)*1.44,p);for(let m of[-1,1]){const g=d*.37;r(Math.cos(f)*g,l+u*.47,Math.sin(f)*g,f+m*.41,d*.56,u*.56,d*.46,0,m*(.4+a()*.85),p)}}else if(e==="rowan")for(let h=0;h<41;h++){const c=h*2.4+a()*.35,l=h/41,f=.42*Math.sqrt(1-(2*l-1)**2)*(.73+.34*a()),d=.29+l*.6;r(0,d,0,c,f,.06,.22,.025,.75-a()*1.5,.85);for(let u of[-1,1]){const p=f*.62;r(p*Math.cos(c),d+.06,p*Math.sin(c),c+u*(.45+a()*.54),.16+a()*.12,a()*.12-.05,.14,0,u*a()*1.4,.75+.63*a())}}else{const h=e==="fern";for(let c=0;c<(h?13:14);c++){const l=a(),f=2.4*c+a()*.5,d=(.22+l*(h?.62:.49))*(.58+a()*.5),u=(.92-(h?.77:.52)*l)*(.59+a()*.49),p=(h?.27:.191)*(.81+.42*a());r(0,.01,0,f,d,u,p,.058+l*(h?.26:.1),a()*1.8-.9,.76+a()*.63)}}return dt(t,s,n,o)}function R3(e){const o=new Uint8Array(4096);for(let i=0;i<32;i++)for(let r=0;r<32;r++){const h=((r+.5)/32*2-1)**2+((i+.5)/32*2-1)**2;o.set([255,255,255,Math.round(255*at(1-h)**2.1)],(i*32+r)*4)}const s=new xe(o,32,32);s.magFilter=s.minFilter=Ot,s.needsUpdate=!0;const n=new oe({map:s,color:1445640,transparent:!0,opacity:.36,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),a=new Lt(1,1).rotateX(-Math.PI/2);return $o(e,a,n,64,48,{receive:!1})}function B3(e){const{track:t,forest:o,alpine:s}=e,n=ot(t.length*22),a=ti(e,"/ground/shrub_02_diff.webp","/ground/shrub_02_alpha.webp"),i=$o(e,ei("herb"),a,64,39),r=ti(e,"/ground/fern_02_diff.webp","/ground/fern_02_alpha.webp",.22),h=$o(e,ei("fern"),r,64,39),c=R3(e),l=t.width*.5,f=t.land==="septima"?-22:t.length+23;for(let d=-22;d<f;d+=e.steppe?1.32:e.gorge?.593:o?1.01:.95){const u=t.sample(d);for(const p of[-1,1]){const m=W(d*.1,p*3);if(m<.15||n()>.25+m)continue;const g=n()<(e.steppe?.045:e.gorge?.81:o?.73:s?.024:.41),b=l+1.57+n()**1.67*(o?5.36:s?3.9:4.7);if(t.gallery&&d>t.gallery[0]-2&&d<t.gallery[1]+2&&b<6.82)continue;const x=at(W(d*.061,p*3.4)*1.06+n()*.39-.27),y=!e.gorge&&!e.andes&&x>.67,v=e.gorge||e.andes?new ht().setRGB(.76+x*.56,1.56-.41*x,.72-.27*x):y?new ht().setRGB(2.48,1.06-.65*x,.26):new ht().setRGB(.94+x*1.42,1.42-x*.46,.8-x*.62),w=(.48+m*.64+n()*.31)*(e.steppe?.57:s?.52:o?1.07:.96),z=2+Math.floor(m*5);for(let M=0;M<z;M++){const k=H(u,p*(b+n()*1.12-.56),0,n()*2.94-1.47),C=e.ground(k.x,k.z),_=(.54+n()*.72)*w*(g?1.18:1),S=_*(.82+n()*.45),A=n()*rt,D=n()*.27-.13,P=n()*.25-.12,F=.71+n()*.77,T=Math.hypot(e.ground(k.x+.52,k.z)-C,e.ground(k.x,k.z+.52)-C);if(!(T>.46)&&!e.survey?.lawn?.(k.x,k.z)&&!(e.andes&&(!e.track.hills||e.track.grazed)&&F<1.36)&&((g?h:i).add(k.x,C-(.075+.31*T)*_,k.z,D,A,P,S,_,S,v.clone().multiplyScalar(F)),_>.41)){const L=S*(g?1.31:1.04);c.add(k.x,C+.019,k.z,0,A,0,L,1,L,null,.5)}}}}i.finish(null),h.finish(null),c.finish(null)}function U3(e){const t=(n,a,i=0)=>new K((n-125)*.75-16+.8*i,a,-n+.6*i),o=[-295,-130,-48,92,171,291,394,489,575].map((n,a)=>{const i=t(n,0);return[n,e(i.x,i.z)+[19,31,42,37,29,33,45,36,19][a]]});function s(n){let a=1;for(;a<o.length-1&&o[a][0]<n;)a++;const[i,r]=o[a-1],[h,c]=o[a],l=(n-i)/(h-i);return J(r,c,l)-(h-i)*l*(1-l)*.098}for(let n=1;n<o.length;n++){const a=o[n-1][0],i=o[n][0];let r=0;for(let h=a;h<=i;h+=2){const c=s(h);for(const l of[-1,1])for(const f of[-1.6,1.6]){const d=t(h+f,c,l*4.9);r=Math.max(r,e(d.x,d.z)+16-c)}}o[n-1][1]+=r,o[n][1]+=r}return{at:t,height:s,nodes:o}}function I3(e){const{at:t,height:o,nodes:s}=U3(e.ground),n=e.details,a=5725788,i=4602930,r=3224880,h=-Math.atan(.75),c=(p,m)=>e.cables.run(p,m);for(const[p,m]of s){const g=t(p,0),b=e.ground(g.x,g.z)-5.8,x=Math.ceil((m-b)/4.3),y=v=>{const w=v/x,z=J(2.42,.84,w);return[[-1,-1],[-1,1],[1,1],[1,-1]].map(([M,k])=>t(p+M*z*.8,J(b,m-.8,w),k*z))};for(let v=0;v<x;v++){const w=y(v),z=y(v+1);for(let M=0;M<4;M++){const k=(M+1)%4;if(n.beam(w[M],z[M],.166,.166,a),n.beam(z[M],z[k],.088,.088,a),n.beam(w[v%2?M:k],z[v%2?k:M],.092,.092,a),n.beam(w[v%2?k:M],z[v%2?M:k],.062,.062,a),v%3===0&&n.box(z[M],.26,.33,.23,h,i),!v){const C=w[M].clone();C.y=e.ground(C.x,C.z)-.61,n.box(C,.92,2.4,.91,h,8683640)}}}for(const v of[-1,1]){const w=t(p+.77,b,v*.245),z=t(p+.77,m+.42,v*.245);n.beam(w,z,.061,.061,r);for(const M of[-1,1]){const k=t(p+.54*M,m-.29,4.52*v),C=t(p+.54*M,m-.29,-4.52*v);n.beam(k,C,.156,.23,a),n.beam(t(p+.58*M,m-3.57,.77*v),t(p+.58*M,m-.29,4.07*v),.178,.18,a);for(let _=0;_<4;_++){const S=t(p+.62*M,m-.31,v*(.66+_*1.17));n.beam(S,S.clone().add(new K(0,1.06,0)),.047,.048,i)}c([t(p+.62*M,m+.72,v*.65),t(p+.62*M,m+.72,v*4.15)],.057)}n.beam(t(p-1.6,m-.135,v*3.5),t(p+1.6,m-.135,v*3.5),.44,.244,r);for(const M of[-1,1])n.box(t(p+M,m-.12,3.5*v),.53,.39,.39,h,7564635)}for(let v=b;v<m+.46;v+=.46)n.beam(t(p+.77,v,-.248),t(p+.77,v,.248),.029,.035,i);n.box(t(p,m-.45),1.69,.122,8.56,h+Math.PI*.5,a)}for(const p of[-1,1])for(let m=1;m<s.length;m++){const g=s[m-1][0],b=s[m][0];for(const[x,y]of[[0,.057],[.216,.024]]){const v=[];for(let w=0;w<=24;w++){const z=J(g,b,w/24);v.push(t(z,o(z)-x,p*3.5))}c(v,y)}}const l=(p,m)=>{const g=new Xt,b=new Xt,x=new Xt;g.add(b,x),g.rotation.y=h;const y=j=>new Ns({lampUniforms:e.lampUniforms,put(R){R.layers.enable(mt),j.add(R)}}),v=y(b),w=y(x);v.box([0,.146,0],.28,.19,2.87,0,r);for(const j of[-1.24,-.93,-.62,.62,.93,1.24]){v.box([0,.071,j],.325,.18,.22,0,a);for(const R of[-1,1])v.box([R*.17,.083,j],.046,.102,.107,0,i)}v.box([-.16*m,-.032,0],.22,.58,.67,0,r),v.finish();const z=13904151,M=15873569,k=2105889,C=15129791,_=(j,R,I,U,V,B,N)=>w.box([j,R,I],U,V,B,0,N),S=(j,R,I,U=r)=>w.beam(j,R,I,I,U);for(const j of[-1,1])S([-.27*m,-.12,j*.21],[0,-2.98,j*.74],.119),S([0,-1.69,j*.47],[.83*j,-3.02,j*1.17],.068);S([-.27*m,-.15,.22],[-.27*m,-.15,-.22],.149),S([-.17*m,-1.11,.41],[-.17*m,-1.11,-.41],.095),_(.03,-2.98,0,1.26,.194,1.91,a);const A=(j,R,I,U)=>[[R-U,j,I],[-R+U,j,I],[-R,j,I-U],[-R,j,-I+U],[-R+U,j,-I],[R-U,j,-I],[R,j,-I+U],[R,j,I-U]],D=[[-3.02,1.06,1.47,.24,C],[-3.14,1.29,1.71,.32,z],[-3.33,1.28,1.71,.31,k],[-3.38,1.279,1.72,.31,2307384],[-4.47,1.334,1.789,.328,M],[-4.59,1.335,1.789,.328,C],[-4.69,1.337,1.786,.329,z],[-5.34,1.275,1.722,.312,9312526],[-5.54,1.015,1.51,.27,a],[-5.61,1,1.49,.27,r]],P=D.map(j=>A(...j));for(let j=0;j<D.length-1;j++){const R=P[j],I=P[j+1],U=j===3;for(let V=0;V<8;V++){const B=(V+1)%8;if(w.face(R[V],R[B],I[B],I[V],U?V%2?3953493:1780532:D[j][4]),U&&(S(R[V],I[V],.067,z),!(V%2))){const N=(q,E)=>q[V].map((O,Y)=>J(O,q[B][Y],E));for(const q of[.33,.67])S(N(R,q),N(I,q),.036,a)}}}_(0,-5.585,0,1.95,.069,2.98,k);for(const j of[-.77,0,.77])_(j,-5.64,0,.105,.093,2.83,r);for(const j of[-1.09,-.25,.25,1.09])_(0,-5.65,j,2.03,.12,.103,k);for(const j of[-1,1]){_(1.33*j,-4.67,0,.043,.039,2.774,a),_(0,-4.66,1.78*j,1.97,.048,.045,a);for(const R of[-.51,0,.51])S([1.278*j,-3.26,R],[1.317*j,-5.33,R],.044,k);S([1.339*j,-4.64,.108],[1.317*j,-4.99,.108],.046,C)}w.finish();const F=Ae(128,128,j=>{j.fillStyle="#cc271f",j.fillRect(0,0,128,128),j.fillStyle="#fff4d7",j.font="bold 112px sans-serif",j.textAlign="center",j.fillText(p,64,106)},!1),T=new et(new Lt(.53,.53),new xt({map:F}));T.position.set(0,-5,1.764),T.rotation.x=-.096,T.layers.enable(mt),x.add(T);const L=T.clone();return L.position.z*=-1,L.rotation.set(-.096,Math.PI,0,"YXZ"),x.add(L),g.name="Bâlea • "+p,e.group.add(g),(j,R)=>{g.position.copy(t(j,o(j),m*3.5)),b.rotation.x=Math.atan2(o(j+1.3)-o(j-1.3),3.25),x.rotation.z=.017*Math.sin(R*1.16+p)+.007*Math.sin(j*.26),x.rotation.x=.01*Math.cos(R*.88+j*.14)}},f=l(1,1),d=l(2,-1);let u=0;e.move=(p,m)=>{u=m??u+p;const g=404*Math.sin(.0092*u-.066);f(140+g,u),d(140-g,u)},e.move(0)}const V3=`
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
  }`,q3=`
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
  }`;function E3(e){const t=[],o=[],s=[],n=[],a=[];function i(h,c){for(let l=0;l<h.length;l++){const f=t.length/3,d=h[l],u=h[Math.max(0,l-1)],m=h[Math.min(h.length-1,l+1)].clone().sub(u).normalize();for(const g of[-1,1])d.toArray(t,t.length),m.toArray(o,o.length),s.push(g),n.push(c);l&&a.push(f-2,f-1,f,f,f-1,f+1)}}function r(){if(!a.length)return;const h=new Gt,c=(p,m,g)=>h.setAttribute(p,new wt(m,g));c("position",t,3),c("along",o,3),c("across",s,1),c("gauge",n,1),h.setIndex(a),h.computeBoundingSphere();const l=new gt,f=new Wt,d=new At({vertexShader:V3,fragmentShader:q3,uniforms:{pixels:{value:l},cableShade:{value:new ht(2633262)},fogRate:{value:e.climate.density}},transparent:!0,depthWrite:!1,side:it});d.forceSinglePass=!0;const u=new et(h,d);u.name="Suspended cables",u.layers.enable(mt),u.onBeforeRender=p=>{p.getCurrentViewport(f),l.set(Math.max(1,f.z),Math.max(1,f.w))},e.put(u,660)}return{run:i,finish:r}}function N3(e){const t=[],o=e.index.array,s=e.attributes.position,n=new K;for(let a=0;a<o.length;a+=288){const i=Math.min(a+288,o.length),r=new Mo;for(let h=a;h<i;h++)r.expandByPoint(n.fromBufferAttribute(s,o[h]));t.push({i:a,end:i,bounds:r})}return t}function W3({beds:e,models:t,cell:o},s){const n=new Te,a=new WeakMap,i=new Vi,r=new K,h=t.map(l=>{if(!l)return null;const f=new Mo;for(const u of[l.wood,l.crown])u.boundingBox||u.computeBoundingBox(),f.union(u.boundingBox);const d=Math.max(-f.min.x,f.max.x,-f.min.z,f.max.z);return{box:f,reach:d,wood:l.wood,crown:l.crown}});let c=0;for(const l of e.values())for(const f of l){const d=h[f.kind];d&&(c=Math.max(c,d.reach*Math.max(f.width,f.depth)+f.h*Math.abs(f.lean)*1.1))}return(l,f,d)=>{const u=Math.floor((l.min.x-c)/o),p=Math.floor((l.max.x+c)/o),m=Math.floor((l.min.z-c)/o),g=Math.floor((l.max.z+c)/o),{x:b,z:x}=f.origin,{x:y,z:v}=f.direction,w=d.distanceTo(f.origin),z=1/Math.max(1e-8,y*y+v*v);for(let M=u;M<=p;M++)for(let k=m;k<=g;k++){const C=e.get(M*65536+k);if(C)for(const _ of C){const S=h[_.kind];if(!S)continue;const A=S.reach*Math.max(_.width,_.depth)+_.h*Math.abs(_.lean)*1.1,D=_.x-b,P=_.z-x,F=Math.min(w,Math.max(0,(D*y+P*v)*z));if((D-y*F)**2+(P-v*F)**2>A*A)continue;let T=a.get(_);if(T||(n.position.set(_.x,_.y,_.z),n.rotation.set(0,_.a,_.lean,"YXZ"),n.scale.set(_.width,_.h,_.depth),n.updateMatrix(),T={box:S.box.clone().applyMatrix4(n.matrix),inverse:n.matrix.clone().invert()},a.set(_,T)),!l.intersectsBox(T.box)||!f.intersectsBox(T.box))continue;i.copy(f).applyMatrix4(T.inverse),r.copy(d).applyMatrix4(T.inverse);const L=r.distanceToSquared(i.origin)*(1-.05/w)**2;if(s(S.wood,i,L)||s(S.crown,i,L,F<4?1:2))return!0}}return!1}}function O3(e){const t=new WeakMap,o=new Vi,s=new K,n=new K,a=new K,i=new K,r=new Mo,h=e.group.children.filter(d=>d.isMesh&&!d.isInstancedMesh&&d.geometry.index&&(d.userData.obstacle||d.castShadow&&!d.material.transparent));function c(d,u,p,m=1){t.has(d)||t.set(d,N3(d));const g=d.attributes.position,b=d.index.array;for(const x of t.get(d))if(!(u===o&&!x.bounds.intersectsBox(r))&&u.intersectsBox(x.bounds)){for(let y=x.i;y<x.end;y+=3)if(s.fromBufferAttribute(g,b[y]),n.fromBufferAttribute(g,b[y+1]),a.fromBufferAttribute(g,b[y+2]),!(!u.intersectTriangle(s,n,a,!1,i)||u.origin.distanceToSquared(i)>=p)&&--m===0)return!0}return!1}const l=e.woodland&&W3(e.woodland,c);function f(d,u){const p=u.distanceTo(d);if(p<.12)return!1;const m=(p-.05)**2;o.origin.copy(d),o.direction.subVectors(u,d).normalize();for(let g=.1;g<p-.16;g+=g<2?.36:.74)if(i.copy(d).addScaledVector(o.direction,g),i.y<e.ground(i.x,i.z)+.037)return!0;r.makeEmpty().expandByPoint(d).expandByPoint(u);for(const g of h){const b=g.geometry;if(!(b.boundingSphere&&!r.intersectsSphere(b.boundingSphere))&&c(b,o,m))return!0}return l?l(r,o,u):!1}return f}class G3{constructor(){this.items=[],this.drawn=[],this.shapes=new Set}register(t,o){o&&this.shapes.add(o),this.items.push({mesh:t,main:t.geometry,proxy:o})}enter(){for(const t of this.items){const{mesh:o,proxy:s}=t;o.visible&&(this.drawn.push(t),s?o.geometry=s:o.visible=!1)}}leave(){for(const{mesh:t,main:o}of this.drawn)t.geometry=o,t.visible=!0;this.drawn.length=0}dispose(){for(const t of this.shapes)t.dispose();this.shapes.clear(),this.items.length=0,this.drawn.length=0}}function $3(e,t,o=qi(t),{survey:s,stones:n,wood:a,trees:i,yards:r,faces:h,textures:c="full"}={}){const l=new Xt,f=[];l.name="Stage "+t.name,e.add(l);const d=new Ai().setURLModifier(En),u=new Promise((g,b)=>{d.onLoad=g,d.onError=()=>b(new Error("A surface texture could not be decoded"))});d.itemStart("stage");const p={track:t,scene:e,group:l,climate:o,loader:d,textures:c,survey:s,stones:n,wood:a,trees:i,yards:r,alpine:t.id==="balea",forest:t.id==="santa",gorge:t.id==="bicaz",steppe:t.id==="dobrogea",andes:!!t.andes,gravel:t.surface==="gravel"&&!t.andes,buildings:[],sightLines:[],mirrorDetail:new G3,shadowCentre:new gt(.5,.5),range:t.id==="balea"?1020:t.id==="santa"?365:t.id==="bicaz"?538:t.id==="dobrogea"?1230:t.andes?900:730,rand:ot(t.length+961),put(g,b,x=!1,y=1/0,v=!1){const w=g.boundingSphere||g.geometry.boundingSphere,z=g.layers.mask&(1<<mt|1<<Zo),M=(y+w.radius)**2,k=g.material.userData?.rooted;f.push({mesh:g,range:b,always:x,block:v,rooted:k,center:w.center,radius:w.radius,nearSq:M,reflected:z}),g.matrixAutoUpdate=!1,l.add(g)}};p.details=new Ns(p),p.cables=E3(p),i2(p),F5(p),X5(p),p.course=new r2(p.ground,p.creek),p.course.paved=s?.paved,p.course.traffic=s?.traffic,i3(p),S5(p),L3(p),p.alpine&&I3(p),p.cables.finish(),p.details.finish(),t.layby||(p.course.crowd=j5(t,p.course),h&&Zc(p,h)),p.moveProps=c2(p.course),d.itemEnd("stage");let m;return{ready:u,receiveLamps:(g,b)=>ft(g,p,b),fitLighting:p.fitLighting,lamps:p.lampUniforms,shadowCentre:p.shadowCentre,blocked(g,b){return m??=O3(p),m(g,b)},track:t,ground:p.ground,course:p.course,reflectionFar:s?4200:165,prepare(g){p.prepareWoodland?.(g)},capturing(g){p.captureSky(g),p.captureTrees(g)},rearView(g){g&&p.shallows?.reset(),p.captureTrees?.(g),g?p.mirrorDetail.enter():p.mirrorDetail.leave()},paths:p.paths,follow(g){p.paths=g,g?.show()},shallows:p.shallows,reflect(g,b,x,y,v,w=0,z=!0){p.shallows?.capture(g,p,b,x,y,v,w,z)},update(g,b,x,y,v,w,z,M){!w.excursion&&!w.field&&p.paths?.update(g,w,w.lapStart),p.moveProps?.(w.wreckage,w.debris),p.disturbStream?.(w.excursion,w.time),p.moveRails?.(w.barriers,w.time),p.moveCrowd?.(x,v,w,y),p.updateSky?.(),p.move?.(b,w.rainClock),p.waveFlags?.(g,w.rainClock),p.aimLights(b,v,w,z,M),p.updateWoodland?.(b,x,y,w.rainClock,z===2&&(w.excursion||w.field)?x.position.distanceTo(v.position)-1.12:0),p.shallows?.reset();const k=c1(p,x,y),{distance:C}=Gn(y),_=f2[C],S=l2[C];p.edge&&(p.edge.value=S);for(const A of f){const D=(A.block?Math.min(A.range,S):A.range*(A.always?1:A.rooted?k:_))+A.radius,P=x.position.distanceToSquared(A.center);A.mesh.visible=P<D*D,A.reflected&&A.nearSq!==1/0&&(P<A.nearSq?A.mesh.layers.mask|=A.reflected:A.mesh.layers.mask&=~A.reflected)}},dispose(){p.mirrorDetail.dispose(),p.shallows?.dispose(),p.cloudField?.dispose(),p.cover?.dispose(),p.scarp?.map.dispose(),p.trackTextures?.dispose(),p.disposeWoodland?.();const g=new Set;p.disposeCrowd?.(g),l.traverse(b=>{if(!(!b.isMesh&&!b.isPoints)){g.add(b.geometry),g.add(b.material),b.material.map&&g.add(b.material.map);for(const x of Object.values(b.material))x?.isTexture&&!x.isRenderTargetTexture&&g.add(x);for(const x of Object.values(b.material.uniforms||{}))x?.value?.isTexture&&x.value!==e.environment&&!x.value.isRenderTargetTexture&&g.add(x.value);b.material.uniforms?.pattern&&g.add(b.material.uniforms.pattern.value),b.isInstancedMesh&&g.add(b)}});for(const b of g)b.dispose();e.remove(l)}}}const ye=577,oi=(ye-1)*.5;function Y3(e,t){if(e.byteLength!==ye*ye*2)throw Error("Missing terrain heights");const o=new DataView(e);return function(n,a){const i=ct(n/16+oi,0,ye-1),r=ct((a+864)/16+oi,0,ye-1),h=Math.min(Math.floor(i),ye-2),c=Math.min(Math.floor(r),ye-2),l=(c*ye+h)*2,f=l+ye*2,d=de(o.getUint16(l,!0),o.getUint16(l+2,!0),i-h),u=de(o.getUint16(f,!0),o.getUint16(f+2,!0),i-h);return de(d,u,r-c)*.125-t}}function X3(e){if(e.byteLength!==1024*1024)throw Error("Missing mountain relief");const t=new Uint8Array(e);return function(s,n){const a=s/6+511.5,i=(n+864)/6+511.5,r=Math.min(a,i,1023-a,1023-i);if(r<=0)return 0;const h=Math.floor(a),c=Math.floor(i),l=h+1024*c,f=de(t[l],t[l+1],a-h),d=de(t[l+1024],t[l+1025],a-h);return(de(f,d,i-c)-128)*.25*Math.min(1,r/24)}}const H3={balea:["/topography/balea.bin","/topography/balea-land.bin","/topography/balea-relief.bin"],apuseni:["/topography/apuseni.bin","/topography/apuseni-land.bin"],bicaz:["/topography/bicaz.bin","/topography/bicaz-land.bin"],dobrogea:["/topography/dobrogea.bin","/topography/dobrogea-land.bin"]},mn=new Map;let gn;async function K3(e,t){return We(e,"Terrain unavailable for "+t)}async function Z3(e){if(e.andes)return gn?.track!==e&&(gn={track:e,survey:await l1(e)}),gn.survey;const t=H3[e.id];if(!(!t||e.layby)){if(!mn.has(e.id)){const[o,s,n]=await Promise.all(t.map(i=>K3(i,e.name))),a=Y3(o,e.startAltitude);if(s.byteLength!==640*640*2)throw Error("Missing ground cover");a.land=new Uint8Array(s),n&&(a.incise=X3(n)),mn.set(e.id,a)}return mn.get(e.id)}}class Dr{constructor(t,o,s=!1,n){this.showcase=s;const a=this.count=Math.floor((s?29800:8700)*(.36+.64*o.rain)),i=ot(3157),r=new Ti;r.setAttribute("position",new wt([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),r.setIndex([0,1,2,2,1,3]),r.setAttribute("drop",new Je(Float32Array.from({length:4*a},i),4));const h=new Wt(0,0,0,-1),c=new gt;if(n?.gallery){const[d,u]=n.gallery,p=n.sample((d+u)*.5);h.set(p.x,p.z,p.y,(u-d)*.5+.24),c.set(Math.sin(p.heading),-Math.cos(p.heading))}this.uniforms={spanGallery:{value:h},galleryAxis:{value:c},time:{value:0},screen:{value:new gt},wind:{value:o.wind},shutter:{value:s?.015:.016},strength:{value:o.rain},travel:{value:new K},pan:{value:new K},lightGain:{value:s?1.52:1.04},lamp:{value:new zt},lit:{value:1},head:{value:new K(.55,.617,-2.035)},beams:{value:new gt(1,1)}};const l=new At({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:it,vertexShader:`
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
        }`});l.forceSinglePass=!0;const f=this.mesh=new et(r,l);f.frustumCulled=!1,f.renderOrder=10,t.add(f)}update(t,o,s,n,a,i,r=!0,h=null,c=!1,l=null){const f=this.uniforms;if(this.mesh.geometry.instanceCount=Math.floor(this.count*(s==="high"?1:s==="medium"?.67:.35)),this.clock=i?.wiper?.clock??(this.clock??0)+o,this.shutter??=f.shutter.value,f.time.value=this.clock+(h?.time||0),f.shutter.value=h?.0015:this.shutter,n.getDrawingBufferSize(f.screen.value),f.travel.value.set(i?.v||0,0,-(i?.u||0)).applyQuaternion(a.quaternion),f.pan.value.set(0,0,0),c){const d=f.pan.value.subVectors(a.position,t.position);d.y+=.786;const u=Math.max(1,d.lengthSq());d.cross(f.travel.value).multiplyScalar(1/u),f.travel.value.set(0,0,0)}if(l){f.lamp.value.copy(l.lampFrame.value),f.head.value.copy(l.headPosition.value);const d=l.bulbsOn.value;f.beams.value.set(d.x,d.y)}else f.lamp.value.compose(a.position,a.quaternion,a.scale).invert(),f.beams.value.set(1,1);f.lit.value=r?1:0}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}({...Ei.santa});const Et={middle:-11,wide:51,high:47,x:.75,y:.6},Le=Math.PI/180,si=(e,t)=>t*e+(1-t)*e*e*e,Q3=(e,t)=>[(Et.middle+Et.wide*si(2*e-1,Et.x))*Le,Et.high*si(2*t-1,Et.y)*Le],ho=e=>"("+e.toFixed(6)+")",J3=`
  vec3 heading(vec2 q){
    vec2 t=q*2.-1.,k=vec2(${Et.x},${Et.y});
    vec2 a=k*t+(1.-k)*t*t*t;
    float az=${ho(Et.middle*Le)}+${ho(Et.wide*Le)}*a.x,el=${ho(Et.high*Le)}*a.y;
    return vec3(sin(az)*cos(el),sin(el),-cos(az)*cos(el));
  }
  // The way back: solves the cubic for the place that shows a heading.
  vec2 placeOf(vec3 d){
    vec2 a=vec2((atan(d.x,-d.z)-${ho(Et.middle*Le)})/${ho(Et.wide*Le)},asin(clamp(d.y,-1.,1.))/${ho(Et.high*Le)});
    vec2 k=vec2(${Et.x},${Et.y}),p=k/(1.-k),m=2.*sqrt(p/3.);
    return m*sinh(asinh(3.*a/(1.-k)/(p*m))/3.)*.5+.5;
  }`,cs={...Ei.avenueDusk,wetness:1,shaft:0,rain:1,wind:2.4};function tf({ancho:e,alto:t,ojo:o,frente:s},n){const a=new Gt,i=new Float32Array(3*e*t),r=[];for(let h=0;h<t;h++)for(let c=0;c<e;c++){const l=h*e+c,[f,d]=Q3(c/(e-1),h/(t-1)),u=Math.exp(n[l]/65535*Math.log(400)),p=u*Math.cos(d);i[3*l]=o[0]+Math.sin(s+f)*p,i[3*l+1]=o[1]+Math.sin(d)*u,i[3*l+2]=o[2]-Math.cos(s+f)*p,c&&h&&r.push(l-e-1,l-e,l,l-e-1,l,l-1)}return a.setAttribute("position",new Pt(i,3)),a.setIndex(new Pt(new Uint32Array(r),1)),a}function ef(e){const t=new DataView(e).getUint32(0,!0);return{place:JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),distances:new Uint16Array(e.slice(4+t))}}function of(e,t){return new At({name:"Cover",fog:!1,side:it,uniforms:{picture:{value:e},eye:{value:new K(...t.ojo)},ahead:{value:t.frente},toCar:{value:new zt},axles:{value:new gt},reach:{value:2},lamp:{value:new K},mirror:{value:null},toMirror:{value:new zt},time:{value:0}},vertexShader:`
      varying vec3 at;
      void main(){at=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      varying vec3 at;
      uniform sampler2D picture,mirror;uniform vec3 eye,lamp;uniform float ahead,time,reach;uniform vec2 axles;
      uniform mat4 toCar,toMirror;
      ${J3}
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
      }`})}const ni=async(e,t)=>{const o=await new Qe().loadAsync(En(e));return o.colorSpace=t,o};class sf{constructor(){this.camera=new Re(30,1,.075,900),this.eye=new Re,this.offset=this.target=0,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.clock=this.gap=0,window.addEventListener("pointermove",t=>{!this.reduced&&!jt&&(this.target=(t.clientX/innerWidth-.5)*.09)})}async prepare(){const[t,o,s]=await Promise.all([ni("/circunvalar/titulo.webp",u2),ni("/circunvalar/titulo-alrededor.webp",Kt),We("/circunvalar/titulo.bin","Title scene could not be loaded")]),{place:n,distances:a}=ef(s),i=this.scene=new eo;this.place=n,o.mapping=Nn,i.environment=o,i.environmentIntensity=1.15,i.fog=new Hn(cs.fog,1e-6),this.picture=t,t.anisotropy=4,this.ground=new et(tf(n,a),of(t,n)),this.ground.frustumCulled=!1,this.rain=new Dr(i,cs,!0),this.rain.uniforms.lightGain.value=4,this.rain.uniforms.shutter.value=.026;const r=this.sun=new Ho(cs.sunColor,1.5),h=new Ho(16767406,1.05);r.position.set(...n.sol).multiplyScalar(50),h.position.set(-9,8,-5),i.add(this.ground,r,r.target,h,new Ni(11120336,5917252,.8)),this.base=Math.hypot(n.ojo[0],n.ojo[2]),this.angle=Math.atan2(-n.ojo[0],-n.ojo[2])}upload(t){const{capabilities:o}=t,s=o.maxTextureSize;h2||(o.maxTextureSize=Math.max(s,2048)),t.initTexture(this.picture),o.maxTextureSize=s}async show(t,o,s,n,a,i){if(this.ready??=this.prepare().catch(d=>{throw this.ready=null,d}),this.exterior=o,this.optics=a,this.quality=i,await this.ready,this.exterior!==o)return;this.upload(t),s!==this.car&&(this.halos?.dispose(),this.halos=new Ws(this.scene,s),this.car=s);const r=this.model=o.root,{track:h,wheelbase:c,halfLength:l=2}=s.dynamics,f=this.ground.material.uniforms;this.scene.add(r),r.visible=!0,r.rotation.set(this.place.cabeceo,0,this.place.balanceo,"YXZ"),r.position.set(0,.004,Math.max(0,l-2.2)).applyEuler(r.rotation),r.updateMatrixWorld(!0),f.toCar.value.copy(r.matrixWorld).invert(),f.axles.value.set(h/2,c/2),f.reach.value=l,f.lamp.value.fromArray(s.headlights?.[0]??[.53,.61,-2]),f.lamp.value.x=Math.abs(f.lamp.value.x),this.rain.uniforms.head.value.copy(f.lamp.value),this.offset=this.target=0,this.dirty=!0}mirror(t){const{eye:o,camera:s,model:n}=this,a=new K(0,1,0).applyQuaternion(n.quaternion),i=new K().setFromMatrixPosition(n.matrixWorld);if(!this.under){const u=t.extensions.has("EXT_color_buffer_float");this.under=new Se(jt?512:1024,jt?256:576,{type:u?te:d2,generateMipmaps:!0,minFilter:ve})}const r=2*(s.position.dot(a)-i.dot(a)),h=new K(0,0,-1).transformDirection(s.matrixWorld).reflect(a);o.position.copy(s.position).addScaledVector(a,-r),o.up.set(0,1,0).transformDirection(s.matrixWorld).reflect(a),o.lookAt(h.add(o.position)),o.updateMatrixWorld(),o.projectionMatrix.copy(s.projectionMatrix),o.projectionMatrix.elements[8]*=-1,o.projectionMatrixInverse.copy(o.projectionMatrix).invert();const c=this.ground.material.uniforms,l=t.getRenderTarget(),f=t.getClearAlpha(),d=this.halos.group.visible;c.toMirror.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse),c.mirror.value=null,this.ground.visible=this.halos.group.visible=this.rain.mesh.visible=!1,t.setRenderTarget(this.under),t.setClearAlpha(0),t.clear(),t.render(this.scene,o),t.setRenderTarget(l),t.setClearAlpha(f),this.ground.visible=this.rain.mesh.visible=!0,this.halos.group.visible=d,c.mirror.value=this.under.texture}draw(t,o,s){if(this.gap+=s,!this.dirty&&!this.photo&&(this.reduced||this.gap<.029))return;this.photo=!1;const n=Math.min(this.gap,.083);this.gap=0,this.clock+=n,this.offset+=(this.target-this.offset)*(1-Math.exp(-4.2*n));const a=this.camera,i=this.angle+this.offset,r=this.base,h=o<=1.05,c=Math.max(h?Math.max(4.88,5.32*o):o<1.38?7.12:6.68,3.59*o),l=this.car.dynamics.halfLength>2.7?1.2:1,f=h?.036:o<1.38?.195:.178,d=h?Math.max(-.012,.12-.164*o):-.026;a.position.set(-Math.sin(i)*r,this.place.ojo[1],-Math.cos(i)*r),a.lookAt(0,this.place.mira,0),a.fov=_e.radToDeg(2*Math.atan(Math.min(c*l/(2*r*o),.95))),a.setViewOffset(o,1,-o*f,-d,o,1),a.updateMatrixWorld();const u={steer:.145,heave:0,time:this.clock*.33};this.ground.material.uniforms.time.value=this.clock,this.exterior.setFinish?.(null,1,.5,!0),this.exterior.update(u),this.halos.update(this.model,a,1,u,3,!0),this.rain.update(a,n,this.quality,t,this.model,null,!0),(!jt||this.dirty)&&this.mirror(t),this.optics&&this.quality!=="low"?this.optics.draw(t,this.scene,a,this.sun,cs,{mode:3,focus:r-.4,aperture:.35,reset:this.dirty}):(t.clear(),t.render(this.scene,a)),this.dirty=!1}rest(){this.picture?.dispose(),this.under?.dispose(),this.under=null}}const ai=[[0,0],[-.25,.17],[.25,-.38],[-.375,-.054],[.125,.28],[-.125,-.26],[.375,.054],[-.32,.37],[.32,-.17]];function Tr(e,t,o=1){if(!(t>0)||t>.107||!o)return 0;const s=_e.smoothstep(Math.abs(e),2.6,15);return Math.min(2.4,.0128*o*s/t)}const jr=`
  uniform bool activeHistory,seeCar;
  uniform mat4 worldPrevious,bodyPrevious,eyeToBody;
  uniform vec4 bodyBounds;
  bool carAt(vec4 p){
    if(!seeCar||p.z< -85.)return false;
    vec3 loc=(eyeToBody*p).xyz;
    return loc.y>.036&&loc.y<bodyBounds.y&&loc.z>bodyBounds.z&&loc.z<bodyBounds.w&&abs(loc.x)<bodyBounds.x;
  }
`,nf=jr+`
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
  }`,xn=()=>({value:new zt}),ii=()=>new Se(1,1,{depthBuffer:!1,type:te});class af{constructor(){this.uniforms={history:{value:null},worldPrevious:xn(),bodyPrevious:xn(),eyeToBody:xn(),shutterJitter:{value:new gt},activeHistory:{value:!1},seeCar:{value:!1},bodyBounds:{value:new Wt},reconstruction:{value:0}},this.before=ii(),this.after=ii(),this.basis=new zt,this.body=new zt,this.lens=new zt,this.position=new K,this.orientation=new me,this.index=0,this.shiftX=0,this.shiftY=0,this.mode=-1}start(t,o,s,n,a,i=!1,r=s,h=n,c=1){const l=this.uniforms;t.updateMatrixWorld();const f=!i&&a===this.lastCar&&o===this.mode&&this.before.width===s&&this.before.height===n&&t.position.distanceToSquared(this.position)<12&&Math.abs(t.quaternion.dot(this.orientation))>.993;l.activeHistory.value=f,l.seeCar.value=!!a,a?.userData.shutterBounds?l.bodyBounds.value.copy(a.userData.shutterBounds):l.bodyBounds.value.set(.926,1.53,-2.21,2.31),this.index=f&&c>0?(this.index+1)%ai.length:0;const[d,u]=ai[this.index],p=c*d/r,m=c*u/h;l.shutterJitter.value.set(f?this.shiftX-p:0,f?this.shiftY-m:0),this.shiftX=p,this.shiftY=m,l.reconstruction.value=1-r/s,this.lens.copy(t.projectionMatrix),t.projectionMatrix.elements[8]+=2*p,t.projectionMatrix.elements[9]+=2*m,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),this.before.setSize(s,n),this.after.setSize(s,n),l.history.value=this.before.texture,f&&(l.worldPrevious.value.multiplyMatrices(this.basis,t.matrixWorld),a&&(a.updateMatrixWorld(),l.eyeToBody.value.copy(a.matrixWorld).invert().multiply(t.matrixWorld),l.bodyPrevious.value.multiplyMatrices(this.basis,this.body).multiply(l.eyeToBody.value)))}complete(t,o,s){this.basis.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s&&this.body.copy(s.matrixWorld),this.position.copy(t.position),this.orientation.copy(t.quaternion),t.projectionMatrix.copy(this.lens),t.projectionMatrixInverse.copy(this.lens).invert(),this.lastCar=s,this.mode=o;const n=this.before;this.before=this.after,this.after=n}dispose(){this.before.dispose(),this.after.dispose()}}function rf(e,t,o,s){return!Number.isFinite(e)||!(t>0)?0:Math.min(1.75,Math.abs(e)/t*o*Tr(e,o,s))}class cf{constructor(){this.uniforms={wheelGeometry:{value:new Wt},hubMotion:{value:Array.from({length:4},()=>new Wt)},hubProjection:{value:new zt},rolling:{value:!1}}}update(t,o,s,n,a){const i=this.uniforms;if(i.rolling.value=!1,!o||!s?.tyres||!(n>0)||!a)return;const{track:r,wheelbase:h,wheelRadius:c,tyreWidth:l=.164}=s.spec;i.wheelGeometry.value.set(r*.5,h*.5,c,l*.5);for(let f=0;f<4;f++){const d=rf(s.tyres[f].speed,c,n,a),u=s.wheelSteer[f];i.hubMotion.value[f].set(c+s.wheelDrop[f],Math.sin(u),Math.cos(u),d),d>.013&&(i.rolling.value=!0)}i.rolling.value&&i.hubProjection.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(o.matrixWorld)}}const lf=`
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
`;function ff(){const o=new Float32Array(262144),s=ot(3541);for(const[i,r]of[[4,.43],[8,.255],[16,.155],[32,.104],[64,.056]]){const h=Float32Array.from({length:i**3},s),c=64/i,l=i*i,f=Array.from({length:64},(u,p)=>{const m=Math.floor(p/c),g=p/c-m;return[m,(m+1)%i,g*g*(3-2*g)]});let d=0;for(const[u,p,m]of f)for(const[g,b,x]of f){const y=u*l+g*i,v=u*l+b*i,w=p*l+g*i,z=p*l+b*i,M=(1-x)*(1-m),k=x*(1-m),C=(1-x)*m,_=x*m;for(const[S,A,D]of f){const P=h[S+y]*M+h[S+v]*k+h[S+w]*C+h[S+z]*_,F=h[A+y]*M+h[A+v]*k+h[A+w]*C+h[A+z]*_;o[d++]+=r*(P+(F-P)*D)}}}const n=Uint8Array.from(o,i=>Math.min(255,Math.max(0,128+398*(i-.5)))),a=new p2(n,64,64,64);return a.format=Yn,a.minFilter=a.magFilter=Ot,a.wrapR=a.wrapS=a.wrapT=ne,a.unpackAlignment=1,a.needsUpdate=!0,a}class hf{constructor(){const t=this.buffer=new Se(1,1,{type:te,depthBuffer:!1,minFilter:Pn,magFilter:Pn});this.uniforms={air:{value:t.texture},airSize:{value:new gt},banks:{value:ff()},occluder:{value:null},toSun:{value:new zt},eyeToWorld:{value:new zt},hazeData:{value:new Wt},fogTint:{value:new ht},sunTint:{value:new ht}}}draw(t,o,s,n,a,i,r,h,c){const l=this.uniforms;if(!a.mist||!n.shadow.map||!t.shadowMap.enabled){l.hazeData.value.set(0,0,0,0);return}const f=a.mist<.001?5:3.5,d=Math.ceil(r/f),u=Math.ceil(h/f);this.buffer.setSize(d,u),Io(this.buffer,c,.026),l.airSize.value.set(d,u),l.occluder.value=n.shadow.map.texture,l.toSun.value.multiplyMatrices(n.shadow.matrix,s.matrixWorld),l.eyeToWorld.value.copy(s.matrixWorld),l.hazeData.value.set(a.mist,a.mistSun,a.mistLift,a.seconds),l.fogTint.value.copy(i.color),l.sunTint.value.copy(n.color),t.setRenderTarget(this.buffer),t.render(o,s)}}const df=`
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
`,uf=`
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
`,pf=`
  varying vec2 uv0;
  void main(){
    uv0 = uv;
    gl_Position=vec4(position.xy,0.,1.);
  }
`,Ko=`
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
`,mf=Ko+`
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
`,gf=Ko+jr+lf+uf+`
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
`,xf=Ko+`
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
`;class ri{constructor(t){const o=new ha(1,1,da);this.samples=Math.min(2,t.capabilities.maxSamples),this.level=0,this.sceneBuffer=new Se(1,1,{samples:this.samples,type:te,depthTexture:o}),this.shading=new Se(1,1,{depthBuffer:!1}),this.size=new gt,this.frames=new af,this.wheels=new cf,this.mist=new hf,this.uniforms={...this.mist.uniforms,...this.wheels.uniforms,...this.frames.uniforms,lensShift:{value:new gt},cabin:{value:!1},inspection:{value:!1},radiance:{value:this.sceneBuffer.texture},contact:{value:this.shading.texture},depths:{value:o},texel:{value:new gt},slope:{value:new gt},clipPlanes:{value:new gt},light:{value:new K},shutter:{value:0},shafts:{value:0},wet:{value:0},focusMetres:{value:0},iris:{value:1}};const s=new Lt(2,2),n=(a,i)=>{const r=new At({vertexShader:pf,fragmentShader:a,uniforms:this.uniforms,depthWrite:!1,depthTest:!1,toneMapped:i}),h=new et(s,r);h.frustumCulled=!1;const c=new eo;return c.add(h),c};this.ambient=n(mf,!1),this.scatter=n(Ko+df,!1),this.accumulate=n(Ko+nf,!1),this.finish=n(gf,!0),this.interior=n(xf,!0),this.interior.children[0].material.transparent=!0}sampling(t){if(t===this.level)return;this.level=t;const o=t?0:this.samples;this.sceneBuffer.samples!==o&&(this.sceneBuffer.dispose(),this.sceneBuffer.samples=o)}draw(t,o,s,n,a,i){const{vehicle:r=null,mode:h,focus:c=0,car:l=null,reset:f=!1,dt:d=0,blur:u=1,band:p=null,level:m=0}=i;this.sampling(m);const g=this.uniforms;g.cabin.value=!1,g.inspection.value=!1,g.radiance.value=this.sceneBuffer.texture,g.depths.value=this.sceneBuffer.depthTexture,t.getDrawingBufferSize(this.size);const{x:b,y:x}=this.size,y=Wi(m,b,x),v=Math.round(b*y),w=Math.round(x*y);this.frames.start(s,h,b,x,l,f,v,w,m2(r?.speed)),this.sceneBuffer.setSize(v,w),this.shading.setSize(Math.ceil(b/2),Math.ceil(x/2)),Io(this.sceneBuffer,p,.054),Io(this.frames.after,p,.048),Io(this.shading,p,.01),g.texel.value.set(1/v,1/w),g.lensShift.value.set(s.projectionMatrix.elements[8],s.projectionMatrix.elements[9]),g.slope.value.set(1/s.projectionMatrix.elements[0],1/s.projectionMatrix.elements[5]),g.clipPlanes.value.set(s.near,1-s.near/s.far),g.shutter.value=Tr(r?.u??0,d,u),this.wheels.update(s,l,r,d,u),g.wet.value=a.wetness,g.focusMetres.value=c,g.iris.value=i.aperture??1,g.shafts.value=a.shaft,t.setRenderTarget(this.sceneBuffer),t.clear(),t.render(o,s),g.light.value.subVectors(n.position,n.target.position).transformDirection(s.matrixWorldInverse),this.mist.draw(t,this.scatter,s,n,a,o.fog,v,w,p),t.setRenderTarget(this.shading),t.render(this.ambient,s),t.setRenderTarget(this.frames.after),t.render(this.accumulate,s),this.frames.complete(s,h,l),g.texel.value.set(1/b,1/x),g.radiance.value=this.frames.before.texture,t.setRenderTarget(i.film?.frame||null),t.clear(),Sc(t,this.finish,s,p)}drawInterior(t,o,s,n=!1){const a=this.uniforms,i=this.interiorBuffer??=new Se(1,1,{samples:this.samples,type:te,depthTexture:new ha(1,1,da)}),{x:r,y:h}=t.getDrawingBufferSize(this.size);i.setSize(r,h),this.shading.setSize(Math.ceil(r/2),Math.ceil(h/2)),Io(this.shading,null),a.cabin.value=!0,a.inspection.value=n,a.lensShift.value.set(s.projectionMatrix.elements[8],s.projectionMatrix.elements[9]),a.radiance.value=i.texture,a.depths.value=i.depthTexture,a.texel.value.set(1/r,1/h),a.slope.value.set(1/s.projectionMatrix.elements[0],1/s.projectionMatrix.elements[5]),a.clipPlanes.value.set(s.near,1-s.near/s.far),t.setRenderTarget(i),t.setClearColor(0,0),t.clear(),t.render(o,s),t.setRenderTarget(this.shading),t.render(this.ambient,s),t.setRenderTarget(null),t.render(this.interior,s)}}function vf(e,t){const o=e.target.position,{camera:s,mapSize:n}=e.shadow,a=new K().crossVectors(s.up,t).normalize(),i=new K().crossVectors(t,a).normalize();function r(h,c){const l=o.dot(h);o.addScaledVector(h,Math.round(l/c)*c-l)}r(a,(s.right-s.left)/n.x),r(i,(s.top-s.bottom)/n.y),e.position.copy(o).add(t)}function bf(e,t,o){const{camera:s}=e.shadow,n=s.right-s.left,a=s.top-s.bottom,i=new K().crossVectors(s.up,t).normalize(),r=new K().crossVectors(t,i).normalize(),h=.05*Math.min(n,a),c=new K;return(l,f=!1)=>{const d=e.target.position,u=f||l.distanceToSquared(d)>h*h;return u&&(d.copy(l),vf(e,t)),c.subVectors(l,d),o.set(.5+c.dot(i)/n,.5+c.dot(r)/a),u}}function yf(e){const t=Bt(672,966,e)*(1-Bt(1009,1212,e)),o=Bt(1280,1460,e)*(1-Bt(1460,1635,e)),s=Bt(1590,1734,e)*(1-Bt(1755,1870,e)),n=Bt(1800,2300,e);return Math.min(1,.018+.112*t+.252*o+.58*s+.982*n)}class wf{constructor(t,o,s,n,a){this.scene=s,this.track=t,this.base=o,this.sun=n,this.bounce=a,this.live={...o,seconds:0,opening:0,mist:0,mistLift:0,mistSun:0},this.cold=new ht(o.sunColor),this.warm=new ht(16762484),this.rainFog=new ht(o.fog),this.afterFog=new ht(9931895),this.blue=new ht(o.sky),this.fill=new ht(15000814),this.sample(0)}sample(t,o=0){const s=this.scene.fog,n=this.live,a=this.base;n.seconds=o;const i=this.track.sample(t);if(n.mistLift=i.y,this.track.id==="santa"&&!this.track.layby){const r=n.opening=yf(t),h=Math.sqrt(r),c=Bt(696,954,t)*(1-Bt(1082,1357,t)),l=Bt(1960,2150,t)*(1-Bt(2310,2440,t));n.sun=a.sun+r*4.37,n.bounce=a.bounce-.27*r,n.environment=a.environment-.114*r,n.shaft=.042+.047*r,n.leaf=a.leaf+.076*r,n.mist=.00123+.0022*c+.0046*r+.0057*l,n.mistSun=.075+1.62*r,this.scene.environmentIntensity=n.environment,s.color.lerpColors(this.rainFog,this.afterFog,h*.91),s.density=a.density*(1-.49*r),this.sun.color.lerpColors(this.cold,this.warm,Math.min(1,h*1.38)),this.sun.intensity=n.sun,this.bounce.intensity=n.bounce,this.bounce.color.lerpColors(this.blue,this.fill,h)}else if(this.track.id==="bicaz"){const r=Bt(1010,1230,t)*(1-Bt(2710,2950,t)),h=Bt(316,336,t)*(1-Bt(392,411,t));n.opening=.54*(1-h),n.mist=(46e-5+.00117*r)*(1-.97*h),n.mistSun=.89+r*.33}else if(this.track.id==="apuseni")n.opening=.52,n.mist=79e-5,n.mistSun=.95;else if(this.track.id==="balea")n.mist=32e-5,n.mistSun=.28;else if(a.cloud){const r=Bt(a.cloud.from,a.cloud.full,i.y+this.track.datum);n.sun=a.sun+(a.cloud.sun-a.sun)*r,n.shaft=a.shaft*(1-.7*r),s.density=a.density+(a.cloud.density-a.density)*r*r,this.sun.intensity=n.sun}return n}}function Lo(e,t){let o=0,s=1;for(;e>0;)s/=t,o+=s*(e%t),e=Math.floor(e/t);return o}function Mf(e,t,o,s){if(!e)return{time:0,lensX:0,lensY:0,pixelX:0,pixelY:0};const n=e+1>>1,a=e&1?1:-1,i=Math.PI*Lo(n,3),r=o>0?a*t/(2e3*o)*Math.sqrt(Lo(n,5)):0;return{lensX:r*Math.cos(i),lensY:r*Math.sin(i),pixelX:a*(Lo(n,7)-.5),pixelY:a*(Lo(n,11)-.5),time:s>0?a*.5*Lo(n,2)/s:0}}function kf(e,t,o,s,n){e.translateX(t.lensX),e.translateY(t.lensY);const a=e.projectionMatrix.elements;a[8]+=2*t.pixelX/s-a[0]*t.lensX/o,a[9]+=2*t.pixelY/n-a[5]*t.lensY/o,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}const zf=`
  varying vec2 coord;
  void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
`,Sf=`
  uniform sampler2D frame;
  uniform float fraction;
  varying vec2 coord;
  void main(){
    gl_FragColor=vec4(texture2D(frame,coord).rgb,fraction);
  }
`,_f=`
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
`;class Cf{constructor(){const t=()=>new Se(1,1,{depthBuffer:!1,type:te});this.frame=t(),this.image=t(),this.samples=0,this.uniforms={frame:{value:this.frame.texture},film:{value:this.image.texture},sensitivity:{value:1},fraction:{value:1}},this.quad=new Lt(2,2);const o=(s,n)=>{const a=new At({vertexShader:zf,fragmentShader:s,uniforms:this.uniforms,depthTest:!1,depthWrite:!1,transparent:n,toneMapped:!n,blending:n?g2:x2}),i=new eo,r=new et(this.quad,a);return r.frustumCulled=!1,i.add(r),i};this.expose=o(Sf,!0),this.display=o(_f,!1)}size(t,o){(this.frame.width!==t||this.frame.height!==o)&&(this.samples=0,this.frame.setSize(t,o),this.image.setSize(t,o))}add(t,o){t.setRenderTarget(this.image),this.samples||t.clear(),this.uniforms.fraction.value=1/++this.samples,t.render(this.expose,o),t.setRenderTarget(null)}show(t,o,s){this.uniforms.sensitivity.value=Math.pow(2,s),t.setRenderTarget(null),t.clear(),t.render(this.display,o)}dispose(){this.quad.dispose(),this.expose.children[0].material.dispose(),this.display.children[0].material.dispose(),this.frame.dispose(),this.image.dispose()}}const ls=[{name:"Front",angle:-155,elevation:2.4,radius:7.7,focal:45},{name:"Rear",angle:27,elevation:6,radius:7.94,focal:44},{name:"Profile",angle:-88,elevation:1.55,radius:8.9,focal:51},{name:"Overhead",angle:148,elevation:48,radius:13.9,focal:42},{name:"Close-up",angle:-158,elevation:4,height:.62,pan:-1.64,radius:4.7,focal:78}],fs=[{id:"focal",label:"Lens",values:[16,20,24,28,32,35,38,40,42,44,45,48,50,51,55,60,65,70,75,78,80,85,90,100,110,120,135,150],format:e=>e+" mm"},{id:"aperture",label:"Aperture",values:[1.2,1.4,1.8,2,2.8,4,5.6,8,11,16,0],format:e=>e?"ƒ/"+e:"All in focus"},{id:"shutter",label:"Shutter",values:[0,2e3,1e3,500,250,125,80,60,40,30],format:e=>e?"1/"+e:"Freeze"},{id:"ev",label:"Exposure",values:Array.from({length:13},(e,t)=>(t-6)/3),format:e=>(e>0?"+":"")+e.toFixed(1)+" EV"},{id:"roll",label:"Roll",values:Array.from({length:51},(e,t)=>t-25),format:e=>(e>0?"+":"")+e+"°"}],vn=["Car","Near side","Far side","Landscape"];function Pf(e,t){return t===3?90:Math.max(.61,e+(t===1?-.86:t===2?.86:0))}const hs=41,Af=[[1,0,1],[-1,0,1],[1,8,1],[-1,8,1],[1,0,.68],[-1,0,.68],[1,16,1],[-1,16,1],[1,1,.42],[-1,1,.42],[1,25,.64],[-1,25,.64],[1,-3,.34],[-1,-3,.34]];function Fr(e,t){const o=t.halfWidth*.83,s=t.halfLength*.818;return[[0,.77,0],[0,.54,s],[0,.54,-s],[0,1.27,.26],[o,.51,s],[-o,.51,s],[o,.51,-s],[-o,.51,-s],[o,.48,0],[-o,.48,0]].map(n=>new K(...n).applyQuaternion(e.quaternion).add(e.position))}function Lr(e,t,o,s=1/0){let n=0;for(let a=0;a<t.length&&n<s;a++)o(e,t[a])&&(n+=a<4?3:1);return n}function Df(e,t,o,s){if(!s)return;const n=e.v*s,a=-e.u*s;o.translateX(n),o.translateZ(a),o.rotateY(-e.rate*s),t.wheelSpin=e.wheelSpin.map((i,r)=>i+e.tyres[r].speed*s/e.spec.wheelRadius),e.wiper.running&&(t.sweep=ct(t.sweep+s/e.wiper.duration,Math.floor(t.sweep),Math.floor(t.sweep)+1))}class Tf extends v2{constructor(t){super(),this.hdr=t,this.film=t?new Cf:null,this.done=0,this.dirty=!0,this.ev=0,this.aperture=2.8,this.shutter=125,this.targetPlane=0,this.setPose(0)}setPose(t){this.index=(t+ls.length)%ls.length,this.replayLens=!1,this.reset(),Object.assign(this,ls[this.index]),this.findAngle=!0,this.depth=!1,this.targetPlane=0,this.invalidate()}fromTripod(t,o,s){const n=o.position.clone().sub(t.target).applyQuaternion(s.quaternion.clone().invert());this.angle=Math.atan2(n.x,n.z)*180/Math.PI,this.radius=n.length(),this.elevation=Math.asin(n.y/this.radius)*180/Math.PI,this.height=t.height,this.pan=t.pan,this.roll=t.roll,this.frameX=t.frameX,this.frameY=t.frameY;const a=o.aspect<1.38?1.38/o.aspect:1;this.focal=t.focal*a,this.replayLens=!0,this.findAngle=!1,this.invalidate()}change(t,o){if(t==="pose"){this.setPose(this.index+o);return}if(t==="focus")this.targetPlane=(this.targetPlane+o+vn.length)%vn.length;else{const s=fs.find(a=>a.id===t);if(!s)return;let n=s.values.indexOf(this[t]);if(n<0){const a=s.values.findIndex(i=>i>this[t]);n=(a<0?s.values.length:a)-(o>0?1:0)}this[t]=s.values[ct(n+o,0,s.values.length-1)]}t==="ev"?this.dirty=!0:this.invalidate()}get progress(){return this.done/hs}get controls(){const o=(this.hdr?fs:fs.filter(({id:s})=>!["aperture","shutter"].includes(s))).map(({id:s,label:n,format:a,values:i})=>({id:s,label:n,text:a(s==="focal"?Math.round(this[s]):this[s]),first:this[s]===i[0],last:this[s]===i.at(-1)}));return this.hdr&&o.splice(2,0,{id:"focus",label:"Focus",text:vn[this.targetPlane]}),[{id:"pose",label:"Camera",text:this.replayLens?"Replay":ls[this.index].name},...o]}orbit(t,o,s=!1){s?(this.frameX=ct(this.frameX+t,.108,.892),this.frameY=ct(this.frameY+o,.125,.875)):(this.angle=(this.angle+t*248)%360,this.elevation=ct(this.elevation+o*101,-12,84)),this.invalidate()}dolly(t){this.radius=ct(this.radius*Math.exp(t),2.72,this.replayLens?96:24),this.invalidate()}invalidate(){this.film&&(this.film.samples=0),this.done=0,this.dirty=!0}avoidObstacles(t,o,s,n){const{angle:a,radius:i,elevation:r,focal:h}=this,c=Fr(o,s.spec),l=fs[0].values;let f,d=1/0;for(const[u,p,m]of Af){this.angle=u*a,this.elevation=ct(r+p,-12,84),this.radius=Math.max(2.94,i*m),super.place(t,o,s,n);const g=Lr(t.position,c,n.blocked,d);if(g>=d)continue;const b=h*this.radius/i;if(this.focal=l.reduce((x,y)=>Math.abs(x-b)<Math.abs(y-b)?x:y),d=g,f={angle:this.angle,elevation:this.elevation,radius:this.radius,focal:this.focal},g===0)break}Object.assign(this,f)}place(t,o,s,n){this.findAngle&&n?.blocked&&this.avoidObstacles(t,o,s,n),this.findAngle=!1,super.place(t,o,s,n),t.aspect<1.38&&(t.fov=2*Math.atan(Math.tan(t.fov*Math.PI/360)*1.38/t.aspect)*180/Math.PI),this.focusDepth=Pf(t.position.distanceTo(this.target),this.targetPlane)}expose(t,o,s,n,a){const i=this.ray;t.position.sub(o.position),Df(s,n,o,i.time),t.position.add(o.position),Oi(t,this),kf(t,i,this.focusDepth,a.width,a.height)}capture(){this.requested=!0}draw(t,o,s){const n=t.r,a=n.domElement;let i=this.done>=hs;if(!(!this.dirty&&!this.requested&&i)){if(!i||!this.hdr){this.film&&this.film.size(a.width,a.height),this.ray=Mf(this.done,this.focal,this.aperture,this.shutter);const r=n.toneMappingExposure;this.hdr||(n.toneMappingExposure*=Math.pow(2,this.ev));try{t.draw(o,2,0,0,this)}finally{n.toneMappingExposure=r}this.done=this.hdr?this.film.samples:hs,i=this.done>=hs}if(this.film?.show(n,t.cam,this.ev),this.dirty=!1,i&&this.requested){this.requested=!1;const r=o.track.name+" "+Math.round(o.s)+"m "+Math.round(this.focal)+"mm";b2(a,r,h=>s(h?"Photo captured":"Capture unavailable"))}}}dispose(){this.film?.dispose()}}const jf={balea:[[384,4.07,1.19],[595,10.5,13],[843,-9,12],[1752,11.3,9.3],[1875,-9,14],[2069,11,15],[2295,-4.36,1.15],[2609,5.63,2.1],[2847,11,12],[3029,-6.2,1.86],[3177,10,7.8]],santa:[[341,-5,.81],[1030,-5.24,2.77],[1270,5.75,2.53],[2292,-4.21,.92],[2652,-5.6,1.35],[2861,4.62,3.8],[3064,-4.77,1.01],[3186,-5.6,2.1]],bicaz:[[324,3.8,.87],[415,-3.96,1.24],[612,-8.4,7],[806,10,6],[1375,4.92,1.13],[1955,-5.24,2.53],[2338,-4.43,1.38],[2700,3.7,.67]],dobrogea:[[160,7.8,1.4],[485,-9,4.5],[1217,7,.8],[1489,-5,1.1],[2170,14,7.7],[2352,11,5.8],[3178,-7,1.74]],apuseni:[[156,5.13,1.31],[622,-7,4.14],[1e3,7.44,6],[1810,4.7,.74],[2415,6.8,1.8],[2676,9.3,4.89],[2917,6.43,2.03],[3167,-6.2,1.37],[3482,5.6,1.21]]},ci=[4.25,4.14,4.71,3.8,5.42,4.02,4.95,3.91,4.46],li=[null,null,3,null,null,1,null,2,null,null,0,null,null,3],fi=e=>Math.round(e*_s),qo=(e,t,o)=>e.sample(t.start+(t.end-t.start)*o);function Ff(e){const t=[];let o=e.start;for(const s of[...e.cuts,e.tick]){const n=t.length;for(;o<s;){const a=t.length,i=e.sample(o),r=Math.min(ci[a%ci.length],Math.max(3,76/Math.max(1,Math.abs(i.u))));let h=Math.min(s,o+fi(r));const c=s-h;c>0&&c<fi(1.86)&&(r+c/_s<5.4?h=s:h=Math.floor((o+s)/2)),t.push({start:o,end:h,index:a,opening:a===n,closing:h===s}),o=h}}return t}const uo=new K,bn=new K,hi=new me,ds=new K;function Lf(e,t,o){hi.copy(e.quaternion).invert();let s=0;for(let n=0;n<8;n++){ds.set((n&1?1:-1)*(o.halfWidth+.105),n&2?1.46:0,(n&4?1:-1)*(o.halfLength+.048)).applyQuaternion(t.quaternion).add(t.position).sub(e.position).applyQuaternion(hi);const a=Math.max(Math.abs(ds.x)/e.aspect,Math.abs(ds.y));s=Math.max(s,a/Math.max(.15,-ds.z))}return .846*10.125/s}class Rf extends y2{constructor(t,o,s,n=!1){super({station:t,side:o,rise:s,height:.786,pan:-.13,frameY:.51}),this.broadcast=!0,this.wide=n,this.mic={}}place(t,o,s,n){super.place(t,o,s,n);const a=uo.subVectors(t.position,this.target).length(),i=this.wide?.73:1,r=4.46*a/Math.sqrt(1+(a/26)**2),h=Math.min(1,t.aspect*9/16),c=ct(r*i,5,109)*h,l=Lf(t,o,s.spec);this.focal=c/(1+(c/l)**10)**.1,t.fov=2*Math.atan(10.125/this.focal)*180/Math.PI,this.focus=this.wide?0:a,uo.normalize(),bn.set(s.v,0,-s.u).applyQuaternion(o.quaternion);const f=s.track.sample(this.station).heading;this.mic.distance=a,this.mic.radial=bn.dot(uo),this.mic.pan=Math.sign(this.side)*(uo.z*Math.cos(f)-uo.x*Math.sin(f)),this.mic.front=bn.set(0,0,-1).applyQuaternion(o.quaternion).dot(uo),this.mic.listener??={track:s.track,s:this.station,offset:this.side,yaw:-Math.sign(this.side)*Math.PI*.5,cover:w2(s.track,this.station)}}}const Bf=[.48,.06,.94,.28,.7,.001,.999];function Uf(e,t,o,s){const n=new Te;return Bf.map(a=>(ge(n,qo(e,t,a),s),Fr(n,o)))}function If(e,t,o){const s=new Te,n=[],a=t.end-.001;for(let i=t.start;ge(s,e.sample(i),o),n.push(new K(0,.786,-.13).applyQuaternion(s.quaternion).add(s.position)),i!==a;i=Math.min(a,i+8));return n}function Vf(e,t){const o=new K,s=new K;for(let n=1;n<e.length;n++){o.subVectors(e[n],e[n-1]),s.subVectors(t,e[n-1]);const a=ct(s.dot(o)/Math.max(1e-5,o.lengthSq()),0,1);if(s.addScaledVector(o,-a).lengthSq()<3.05**2)return!0}return!1}function qf(e,t,o,s,n){const a=qo(e,t,0),i=qo(e,t,.999),r=qo(e,t,.5),[h,c]=[Math.min(a.s,i.s),Math.max(a.s,i.s)],l=s.gallery&&c>s.gallery[0]&&h<s.gallery[1],f=jf[s.id]?.find(([D])=>D>=h&&D<c),d=i.s<a.s?-1:1,u=c-h<7,{index:p,opening:m,closing:g}=t,b=li[p%li.length];if(!m&&!g&&!f&&!u&&b!==null)return{mode:b};const x=p%2?1:-1,y=s.width*.5,v=f?.[0]??(m?Math.max(a.s+8,i.s-3):u?r.s+7.3*x:g?i.s-8*d:qo(e,t,[.58,.44,.69,.38][p%4]).s),w=f?.[1]??x*(y+[1.72,.52,1.23,2.36][p%4]),z=f?.[2]??(m?.75:l?1.66:[1.37,.79,3.4,1.59,2.57][p%5]),M=[[v,w,z],[v,-w,z],[v+3.4,x*(y+.5),1.87],[v-3.1,-x*(y+.78),2.71],[r.s,x*(y+.29),3.7],[r.s,-x*(y+.38),3.21],[r.s,0,l?3.96:11.6]];if(m&&a.s<3&&c<40){const D=c<6?6.75:Math.max(18,c-1);M.unshift([D,-y+.09,1.08],[D,y-.12,1.18])}l&&M.unshift([v,4.02,1.51],[r.s,-4.28,1.64]);const k=Uf(e,t,n,s),C=new K,_=If(e,t,s);let S=1/0,A;for(const[D,P,F]of M){const T=new Rf(D,P,F,F>4.5);if(T.anchor(C,s,o),Vf(_,C))continue;let L=0;for(const j of k){if(C.distanceToSquared(j[0])<10.89){L=1/0;break}if(o.blocked&&(L+=Lr(C,j,o.blocked,S-L)),L>=S)break}if(!(L>=S)&&(S=L,A=T,!L))break}return!A||S>7?{mode:p%2?3:2}:{mode:2,shot:A}}class Ef{constructor(t,o){this.tape=t,this.world=o,this.clips=Ff(t)}at(t){const o=this.clips.find(a=>a.end>t)??this.clips.at(-1);if(!o)return{mode:2};const{spec:s,track:n}=this.tape.chapters[0].state;return o.camera??=qf(this.tape,o,this.world,n,s)}}const Rr=2;function Br(e,{wheelRadius:t,tyreWidth:o=.155,track:s,wheelbase:n,pickup:a}){const i=[],r=[],h=[],c=[];function l(d,u){const{position:p,normal:m}=d.attributes,g=new Map,b=new Uint32Array(p.count),x=[],y=i.length/3,v=u<0?120:u<.5?a?19:25:31;for(let M=0;M<p.count;M++){const k=p.getX(M),C=p.getY(M),_=p.getZ(M),S=Math.round(k*v)+512*(Math.round(C*v)+512*Math.round(_*v));let A=g.get(S);A===void 0?(A=i.length/3,g.set(S,A),i.push(k,C,_),r.push(m.getX(M),m.getY(M),m.getZ(M)),h.push(u,0),x.push(1)):(i[A*3]+=k,i[A*3+1]+=C,i[A*3+2]+=_,r[A*3]+=m.getX(M),r[A*3+1]+=m.getY(M),r[A*3+2]+=m.getZ(M),x[A-y]++),b[M]=A}for(let M=0;M<x.length;M++){const k=(M+y)*3;for(let C=0;C<3;C++)i[k+C]/=x[M];Math.hypot(r[k],r[k+1],r[k+2])<1e-5&&(r[k+1]=1)}const w=d.index?.array||null,z=new Set;for(let M=0;M<(w?.length||p.count);M+=3){const k=b[w?w[M]:M],C=b[w?w[M+1]:M+1],_=b[w?w[M+2]:M+2];if(k===C||k===_||C===_)continue;const S=Math.min(k,C,_),A=Math.max(k,C,_),D=k+C+_-A-S,P=(S*65536+D)*65536+A;z.has(P)||(z.add(P),c.push(k,C,_))}}for(const d of e)l(d.geometry,d.tone);for(const d of[-1,1])for(const u of[-1,1])for(const[p,m,g]of[[t,o-.008,.05],[t*.593,o+.005,.53],[t*.216,o+.022,.88]]){const b=new Eo(p,p,m,28).rotateZ(Math.PI/2).translate(d*s*.5,t,u*n*.5),x=h.length;l(b,g);for(let y=x+1;y<h.length;y+=2)h[y]=1;b.dispose()}const f=new Gt;return f.setAttribute("position",new wt(i,3)),f.setAttribute("normal",new wt(r,3)),f.setAttribute("ink",new wt(h,2)),f.setIndex(c),f.normalizeNormals(),f.computeBoundingSphere(),f.boundingSphere.radius+=.42,f}const Nf=`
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
  }`,Wf=`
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
  }`;function Of(e){return _e.smoothstep(e,3.8,10.2)*(1-_e.smoothstep(e,65,108))}function Gf(e){const t=Math.abs(e);return _e.lerp(.3,1,_e.smoothstep(t,2.5,9))*(1-_e.smoothstep(t,170,260))}class Vs{constructor(t,o){const{panels:s,ride:n}=t.silhouette();this.geometry=Br(s,o);const a=this.uniforms={hub:{value:new K(o.track*.5,o.wheelbase*.5,n)},chassis:{value:new Wt},fade:{value:0},stopLight:{value:0}},i=this.root=new Xt;i.name="Personal best",i.visible=!1;for(const r of[!0,!1]){const h=new At({uniforms:a,vertexShader:Nf,fragmentShader:r?"void main(){gl_FragColor=vec4(0.);}":Wf,side:it,transparent:!0,forceSinglePass:!0,depthWrite:r,colorWrite:!r,depthFunc:r?M2:k2}),c=new et(this.geometry,h);c.renderOrder=r?11:12,c.layers.set(Rr),i.add(c)}}update(t,o,s=!1,n=!1){const a=o?o.s-t.s:0,i=!o||s&&n&&Math.abs(a)<4&&Math.abs(o.offset-t.offset)<1.7?0:(s?Gf:Of)(a);this.root.visible=i>0,i&&(ge(this.root,o,t.track),this.uniforms.fade.value=i,this.uniforms.chassis.value.set(o.roll,o.pitch,o.heave,o.steer),this.uniforms.stopLight.value=Math.min(1,o.brake*2.7))}dispose(){this.root.removeFromParent(),this.geometry.dispose(),this.root.children.forEach(t=>t.material.dispose())}}function Ur(e,t,o){return Math.abs(t.s-e.s)<2*o.halfLength+.5&&Math.abs(t.offset-e.offset)<2*o.halfWidth+.15}class $f{constructor(t,o,s){this.car=t,this.body=o,this.ghost=new Vs(s,t.dynamics),this.spin=0,o&&(o.root.visible=!1)}addTo(t){t.add(this.ghost.root),this.body&&t.add(this.body.root)}update(t,o,s,n=0,a=!1){const{body:i}=this,r=o&&Ur(t,o,this.car.dynamics),h=!!o&&!!i&&!r;this.ghost.update(t,h?null:o,!0,a),i&&(i.root.visible=h&&Math.abs(o.s-t.s)<900,i.root.visible&&(ge(i.root,o,t.track),this.spin=(this.spin+o.speed*s/this.car.dynamics.wheelRadius)%(Math.PI*2),i.setFinish?.(null,n,0,o.lights),i.update({steer:o.steer,brake:ct(o.brake,0,1),roll:o.roll,pitch:o.pitch,heave:o.heave,rainClock:t.view?.rainClock,spin:this.spin,speed:Math.abs(o.speed)*3.6,gear:1})))}dispose(){this.ghost.dispose();const{body:t}=this;t&&(t.root.removeFromParent(),t.root.traverse(o=>{o.geometry?.dispose();for(const s of[o.material].flat())s?.dispose()}))}}const Yf={south:6.5,north:6.3,autopista:6.9},ie=5.9,po=1;let mo;function di(){if(mo)return mo;const e=document.createElement("canvas"),t=e.getContext("2d");return e.width=1024,e.height=400,t.fillStyle="#14181b",t.fillRect(0,0,1024,400),t.fillStyle="#ffc329",t.fillRect(14,14,996,372),t.fillStyle="#14181b",t.textAlign="center",t.textBaseline="middle",t.font='italic 800 190px "Barlow Condensed",Impact,sans-serif',t.fillText("RADAR",512,140,940),t.font='800 92px "Barlow Condensed",Impact,sans-serif',t.fillText("RANKING DE LOS VALIENTES",512,300,940),mo=new Xn(e),mo.colorSpace=Kt,mo.anisotropy=8,mo}class Xf{constructor(t,o){const{track:s,course:n}=t;this.root=new Xt,this.root.name="Speed cameras",this.parts=[],this.posts=[],this.lights={},this.course=n;const a=(l,f=!0)=>{const d=new Mt(l);return f&&(d.onBeforeCompile=u=>t.receiveLamps(u)),this.parts.push(d),d},i=a({color:9278873,roughness:.42,metalness:.55}),r=a({color:15001315,roughness:.5}),h=a({color:790547,roughness:.12,metalness:.3}),c=a({map:di(),roughness:.55});o.lamps&&(c.emissive.set(16777215),c.emissiveMap=di(),c.emissiveIntensity=.22);for(const[l,{way:f,s:d}]of Object.entries(z2)){const u=S2.find(M=>M.id===l),p=u?.sample(d);if(!p||u.land!==s.land)continue;const m=new Xt,g=(u.datum??0)-(s.datum??0),b=Yf[f];m.position.set(p.x,p.y+g,p.z),m.rotation.y=-p.heading;const x=p.x+Math.cos(p.heading)*b,y=p.z+Math.sin(p.heading)*b,v=t.ground(x,y)-m.position.y-.3,w=(M,k,...C)=>{const _=new et(M,k);return _.position.set(...C),_.castShadow=_.receiveShadow=!0,this.parts.push(M),m.add(_),_};w(new Eo(.075,.12,ie+.35-v,14),i,b,(ie+.35+v)/2,0),w(new Eo(.055,.075,b-po+.1,12).rotateZ(Math.PI/2),i,(b+po)/2,ie,0),w(new Me(.34,.9,.26),r,b-.02,v+1.75,.16);for(const M of[po+.35,po+1.15])w(new Me(.26,.24,.52),r,M,ie-.24,.12),w(new Me(.32,.03,.62),i,M,ie-.1,.14),w(new Eo(.075,.075,.05,18).rotateX(Math.PI/2),h,M,ie-.25,.4);w(new Me(.3,.2,.16),h,po+.75,ie-.25,.2),w(new Me(2.5,1,.05),i,b-1.9,ie-.12,.1),w(new Lt(2.46,.96),c,b-1.9,ie-.12,.13).castShadow=!1;const z=new _n(new _i({color:16777215,map:Hf(),blending:De,transparent:!0,depthWrite:!1,fog:!1}));z.position.set(po+.75,ie-.25,.35),z.scale.setScalar(7),z.visible=!1,this.parts.push(z.material),this.lights[f]=z,m.add(z),this.root.add(m),n&&this.posts.push(n.post({x,y:m.position.y+v,z:y},.12,ie-v,"steel"))}}fire(t){this.lights[t]&&(this.lights[t].fired=performance.now())}update(){for(const t of Object.values(this.lights)){const o=t.fired?(performance.now()-t.fired)/1e3:1;t.visible=o<.3,t.material.opacity=1-o/.3}}dispose(){this.root.removeFromParent();for(const t of this.parts)t.dispose();for(const t of this.posts)this.course.drop(t)}}let yn;function Hf(){if(yn)return yn;const e=document.createElement("canvas"),t=e.getContext("2d");e.width=e.height=128;const o=t.createRadialGradient(64,64,0,64,64,64);return o.addColorStop(0,"#fff"),o.addColorStop(.12,"#ffffffd0"),o.addColorStop(.4,"#ffffff30"),o.addColorStop(1,"#fff0"),t.fillStyle=o,t.fillRect(0,0,128,128),yn=new Xn(e)}let ui;function Kf(){return ui??=We("/circunvalar/trafico.bin","Missing city traffic").then(Zf).catch(e=>{throw ui=null,e})}function Zf(e){const t=new DataView(e).getUint32(0,!0),o=4+t,{scale:s,models:n}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));return Gi.map(({name:a})=>{const i=n.find(r=>r.name===a);return{...i,scale:s,lods:i.lods.map(r=>({position:new Int16Array(e,o+r.position,r.count*3),normal:new Int8Array(e,o+r.normal,r.count*3),color:new Uint8Array(e,o+r.color,r.count*4),hub:new Int16Array(e,o+r.hub,r.count*2),index:new Uint16Array(e,o+r.index,r.indices)}))}})}const Qf=46,Jf=560,wn=[-1,1],pi=[1],t4=`
  attribute vec4 skin;
  attribute vec2 hub;
  attribute vec3 tint;
  attribute vec4 state;
  varying vec3 vSkin,vGlow;
  varying float vKind;
`,e4=`
  float spin=state.z;
  mat2 roll=mat2(cos(spin),sin(spin),-sin(spin),cos(spin));
  bool wheel=hub.x>0.;
`;function o4(e){const t=new Mt({roughness:.5,metalness:0,side:it,envMapIntensity:1});return t.name="City traffic",t.onBeforeCompile=o=>{e(o),o.vertexShader=t4+o.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        ${e4}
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
 totalEmissiveRadiance+=vGlow;`)},t}const Ro=new zt,Bo=new qs(0,0,0,"YXZ"),us=new me,ps=new K,mi=new K(1,1,1),ms=new ht,gs=new K;class s4{constructor(t,o,s,n=48,a=!0){this.library=t,this.root=new Xt,this.root.name="City traffic",this.dark=s.night?1:s.sunAt&&!s.noon?.7:s.rain?.55:0,this.material=o4(i=>o.receiveLamps(i,.75)),this.rich=a,this.meshes=t.map(i=>i.lods.map((r,h)=>{const c=new Gt,l=1/i.scale,f=new Float32Array(r.position.length),d=new Float32Array(r.hub.length);r.position.forEach((b,x)=>{f[x]=b*l}),r.hub.forEach((b,x)=>{d[x]=b*l}),c.setAttribute("position",new Pt(f,3)),c.setAttribute("normal",new Pt(r.normal,3,!0)),c.setAttribute("skin",new Pt(r.color,4,!0)),c.setAttribute("hub",new Pt(d,2)),c.setIndex(new Pt(r.index,1));const u=h?n:12,p=new Je(new Float32Array(u*3),3),m=new Je(new Float32Array(u*4),4);p.setUsage(se),m.setUsage(se),c.setAttribute("tint",p),c.setAttribute("state",m);const g=new Ht(c,this.material,u);return g.instanceMatrix.setUsage(se),g.count=0,g.frustumCulled=!1,g.castShadow=!h,g.receiveShadow=!0,this.root.add(g),g})),this.contact=Ir(n),this.glow=i4(n*4+4),this.root.add(this.contact,this.glow),this.cameras=new Xf(o,s),this.root.add(this.cameras.root)}update(t,o,s){if(this.root.visible=!!t,!t)return;this.cameras.update();for(const l of this.meshes)for(const f of l)f.count=0;const n=Math.sin(s*9.4)>-.1,{position:a,color:i}=this.glow.geometry.attributes;let r=0,h=0;const c=(l,f,d,u,p)=>{gs.set(l[0]*f,l[1],l[2]).applyMatrix4(Ro),a.setXYZ(h,gs.x,gs.y,gs.z),i.setXYZ(h++,d,u,p)};for(const l of t.cars){if(!l.active)continue;const f=t.pose(l),d=this.library[l.model];ps.set(f.x,f.y+.01,f.z);const u=ps.distanceTo(o.position);if(u>Jf)continue;const p=l.hurt>0?0:Math.max(-.035,Math.min(.035,-(l.pull??0)*.006)),m=Math.sin(l.yaw),g=Math.cos(l.yaw);if(Bo.set(Math.atan(f.slope*g+f.bank*m),-f.bearing,Math.atan(f.bank*g-f.slope*m)),us.setFromEuler(Bo),Ro.compose(ps,us,mi),r<this.contact.instanceMatrix.count&&u<200){const k=Gi[l.model];this.contact.setMatrixAt(r++,n4.copy(Ro).multiply(a4.makeScale(k.halfWidth*(k.bike?1.7:2.5),1,k.halfLength*2.3)))}(p||l.lean)&&(Bo.x+=p,Bo.z-=l.lean??0,us.setFromEuler(Bo),Ro.compose(ps,us,mi));const b=this.meshes[l.model],x=u<(this.rich?Qf:26)&&b[0].count<b[0].instanceMatrix.count?b[0]:b[1],y=x.count;if(y>=x.instanceMatrix.count)continue;x.count++,x.setMatrixAt(y,Ro),ms.setHex(l.paint);const v=l.hurt>0?n?2:0:n?l.signal:0,{tint:w,state:z}=x.geometry.attributes;if(w.setXYZ(y,ms.r,ms.g,ms.b),z.setXYZW(y,l.brake,v,-l.spin/d.radius%(Math.PI*2),this.dark),d.beacon&&h+2<=a.count)for(const k of wn){const C=Math.max(0,Math.cos(s*8.5+k*1.1))**5;c(d.beacon,k,1.5*C,.62*C,.06*C)}const M=((o.position.x-f.x)*Math.sin(f.bearing)-(o.position.z-f.z)*Math.cos(f.bearing))/Math.max(1,u);if(!(h+2>a.count)){if(M>.05&&this.dark&&d.head)for(const k of d.head[0]?wn:pi)c(d.head,k,...[1,.9,.7].map(C=>C*this.dark*Math.min(1,M*1.5)));else if(M<-.05&&d.tail&&(this.dark||l.brake)){const k=Math.min(1,.3*this.dark+.75*l.brake);for(const C of d.tail[0]?wn:pi)c(d.tail,C,k,.03*k,.01*k)}}}for(const l of this.meshes.flat())l.count&&(l.instanceMatrix.needsUpdate=!0,l.geometry.attributes.tint.needsUpdate=!0,l.geometry.attributes.state.needsUpdate=!0);this.contact.count=r,this.contact.instanceMatrix.needsUpdate=!0,this.glow.geometry.setDrawRange(0,h),a.needsUpdate=i.needsUpdate=!0}dispose(){this.root.removeFromParent(),this.cameras.dispose();for(const t of this.root.children)t.geometry.dispose(),t.dispose?.();this.material.dispose(),this.contact.material.dispose(),this.glow.material.dispose()}}const n4=new zt,a4=new zt;function Ir(e){const t=new Lt(1,1).rotateX(-Math.PI/2).translate(0,.03,0),o=new At({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){vec2 d=smoothstep(vec2(.55),vec2(1.),abs(p));gl_FragColor=vec4(0.,0.,0.,.62*(1.-d.x)*(1.-d.y));}"}),s=new Ht(t,o,e);return s.frustumCulled=!1,s.renderOrder=2,s.count=0,s}function i4(e){const t=new Gt;for(const n of["position","color"])t.setAttribute(n,new Pt(new Float32Array(e*3),3).setUsage(se));t.setDrawRange(0,0);const o=new At({transparent:!0,depthWrite:!1,blending:De,vertexShader:`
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
      }`}),s=new $n(t,o);return s.frustumCulled=!1,s.renderOrder=3,s}const r4=new zt,c4=62,l4=new ht(856598),gi=new ht(11120048),xi=new ht(723724),f4=new ht(15328468),h4=new ht(10226954);function d4(e,t){const{panels:o}=e.silhouette(),s=Br(o,t.dynamics),n=s.attributes.ink,a=new Float32Array(n.count*3),i=new Float32Array(n.count),r=new ht(t.livery.colour??"#d8d4c8");for(let f=0;f<n.count;f++){const d=n.getX(f),u=n.getY(f)>0,p=u?d<.3?xi:gi:d<0?h4:d<.12?xi:d<.3?l4:d>.985?f4:d>.905?gi:r;a.set([p.r,p.g,p.b],f*3),i[f]=u?0:d<0?1:d>.985?2:0}s.setAttribute("color",new Pt(a,3)),s.setAttribute("glow",new Pt(i,1)),s.deleteAttribute("ink");const h={value:new gt},c=new Mt({vertexColors:!0,roughness:.42,metalness:.05,side:it});c.name="Rival from afar",c.onBeforeCompile=f=>{f.uniforms.lampState=h,f.vertexShader=`attribute float glow;
varying float vGlow;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vGlow=glow;`),f.fragmentShader=`uniform vec2 lampState;
varying float vGlow;
`+f.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      if(vGlow>1.5)totalEmissiveRadiance+=vec3(1.,.9,.72)*lampState.x*1.6;
      else if(vGlow>.5)totalEmissiveRadiance+=vec3(1.,.02,.008)*(lampState.x*.4+lampState.y*2.4);`)};const l=new et(s,c);return l.castShadow=l.receiveShadow=!0,l.visible=!1,{mesh:l,state:h}}function Mn(e){e.removeFromParent(),e.traverse(t=>{t.geometry?.dispose();for(const o of[t.material].flat())o?.dispose()})}class u4{constructor(t,{light:o=!1,own:s,ownCar:n}){Object.assign(this,{entries:t,light:o,own:s,ownCar:n}),this.root=new Xt,this.root.name="Race field",this.shades=Ir(t.length),this.root.add(this.shades),this.cars=[]}async load(){for(const{car:t}of this.entries){const s=this.light&&this.ownCar?.id===t.id?null:await t.exterior(),n=d4(s??this.own,t);s&&this.light&&Mn(s.root);const a=this.light?null:s;a&&(a.root.visible=!1,this.root.add(a.root)),this.root.add(n.mesh),this.cars.push({car:t,full:a,far:n,spin:0})}}update(t,o,s,n=2){const a=t.traffic;if(this.root.visible=!!a?.drivers,!this.root.visible)return;let i=0;a.drivers.forEach((r,h)=>{const c=this.cars[h],{v:l}=r;if(!c)return;const f=Math.abs(a.between(t.s,l.s)),d=!r.gone&&f<950,u=d&&!!c.full&&f<c4;if(c.far.mesh.visible=d&&!u,c.full&&(c.full.root.visible=u),!d)return;const p=!!(s.night||s.street||s.rain||s.overcast),m=u?c.full.root:c.far.mesh;if(ge(m,l),f<200&&(m.updateMatrixWorld(),this.shades.setMatrixAt(i++,r4.makeScale(l.spec.track*1.5,1,l.spec.wheelbase*1.62).premultiply(m.matrixWorld))),!u){c.far.state.value.set(+p,ct(l.brake*2.7,0,1));return}c.full.setFinish?.(null,s.wetness,0,p);const g=l.view;g.lights=p,g.rainClock=t.view.rainClock,c.full.update(g)}),this.shades.count=i,this.shades.instanceMatrix.needsUpdate=!0}dispose(){for(const{full:t,far:o}of this.cars)t&&Mn(t.root),Mn(o.mesh);this.cars=[],this.shades.geometry.dispose(),this.shades.material.dispose(),this.root.removeFromParent()}}const kn=["minimum","low","medium","high","ultra"],xs=(e,t)=>kn[Math.min(kn.indexOf(e),kn.indexOf(t))];function vi(e,t=0){const o=t?"low":"medium";return{...e,effects:xs(e.effects,"medium"),plants:xs(e.plants,o),distance:xs(e.distance,o),reflections:xs(e.reflections,"low"),shadows:e.shadows==="high"?"medium":e.shadows}}function p4(e,t,o){const s=o?e:Math.floor(e/2),n=o?Math.floor(t/2):t;return o?[{x:0,y:t-n,w:s,h:n},{x:0,y:0,w:s,h:n}]:[{x:0,y:0,w:s,h:n},{x:e-s,y:0,w:s,h:n}]}const m4=["car","ext","cam","steady","chaseHeading","lastMode","lastShoulder","lastShot","wasFalling","frame","spray","crash","halos","probe","stageCar"],bi=e=>Object.fromEntries(m4.map(t=>[t,e[t]]));class g4{constructor(t,o){this.view=t,this.stacked=o,this.strain=0,this.pane={width:1,height:1}}async load(t){const o=await t.exterior(),{view:s}=this;this.dispose();const n=s.cam.clone();this.second={car:t,ext:o,cam:n,steady:new Yi,probe:new $i,frame:0,chaseHeading:null}}fit(t,o){this.panes=p4(t,o,this.stacked);const{w:s,h:n}=this.panes[0];return this.second&&(this.second.cam.aspect=s/n,this.second.cam.updateProjectionMatrix()),s/n}prepare(){const{view:t,second:o}=this,{scene:s,world:n,climate:a}=t;if(this.world!==n&&(this.world=n,this.paths=[n.paths,n.paths?.twin()],o.spray?.dispose(),o.crash?.dispose(),o.halos?.dispose(),o.spray=new Xi(s,a,o.car.dynamics),o.crash=new Qi(s,n),o.halos=new Ws(s,o.car),o.stageCar=o.car),o.cam.far=t.cam.far,o.cam.layers.mask=t.cam.layers.mask,o.ext.prepareStage?.(),s.add(o.ext.root),!this.ghosts){this.ghosts=[new Vs(o.ext,o.car.dynamics),new Vs(t.ext,t.car.dynamics)];for(const i of this.ghosts)s.add(i.root)}}lend(t){const{view:o}=this,s=bi(o);Object.assign(o,this.second);try{t()}finally{Object.assign(this.second,bi(o)),Object.assign(o,s)}}forEach(t){t(0),this.lend(()=>t(1))}reset(t=null){const{view:o}=this;this.forEach(s=>{t!==null&&t!==s||(o.spray.clear(),this.paths[s]?.clear(),o.chaseHeading=null,o.frame=0)})}ease(t){const{view:o}=this;if(!o.adapts)return o.scalePixels(1);const{budget:s}=o;o.scalePixels(_2[s.observe(t,o.frameLimit,o.preset!=="auto")]),o.preset==="auto"&&s.short>2&&!this.strain&&(s.short=0,this.strain=1,o.easeScenery())}draw(t,o,s,n=0){const{view:a,second:i,pane:r}=this,{r:h,world:c}=a;this.ease(n);const l=[a.ext.root,i.ext.root],f=[a.halos,i.halos],d=[a.ext,i.ext].map(p=>(p.lampsOut??1)>.4),u=h.getViewport(this.viewport??=new Wt);h.setScissorTest(!0);try{this.forEach(p=>{const{vehicle:m,mode:g,shot:b,result:x}=t[p],y=t[1-p],v=l[1-p],w=this.ghosts[p],{x:z,y:M,w:k,h:C}=this.panes[p];h.setViewport(z,M,k,C),h.setScissor(z,M,k,C),r.width=Math.round(k*h.getPixelRatio()),r.height=Math.round(C*h.getPixelRatio()),c.follow(this.paths[p]),c.fitLighting(a.car,a.ext.root),this.showOther(t[p],y.vehicle,v,w),this.ghosts[1-p].root.visible=!1,this.follower=!!p,this.other={vehicle:y.vehicle,body:v,halos:f[1-p],out:d[1-p]},a.draw(m,b?2:g,x?0:o,s,b)})}finally{h.setScissorTest(!1),h.setViewport(u),c.follow(this.paths[0])}}aside(t){const{vehicle:o,body:s,halos:n,out:a}=this.other;s.visible?n.update(s,t,this.view.climate.wetness,o.view,2,o.lights&&a):n.group.visible=!1}showOther({vehicle:t,car:o,mode:s,shot:n},a,i,r){const h=a.excursion||t.excursion,c=t.s-a.s,l=!n&&s===2&&c>0&&c<o.chase.distance+a.spec.halfLength+.8&&Math.abs(a.offset-t.offset)<2.2,f=!h&&(l||Ur(t,a,a.spec));ge(i,a),i.visible=!f&&Math.abs(a.s-t.s)<900;const{s:d,offset:u,yaw:p,steer:m,brake:g}=a,{roll:b,pitch:x,heave:y}=a.view;r.update(t,f?{s:d,offset:u,yaw:p,steer:m,brake:g,roll:b,pitch:x,heave:y}:null,!0,!n&&s!==2),r.root.visible&&(ge(r.root,a),r.uniforms.fade.value=Math.min(.45,r.uniforms.fade.value))}dispose(){const{second:t,view:o}=this;this.ghosts?.forEach(s=>s.dispose()),this.ghosts=null,this.world&&this.world===o.world&&(this.paths[1]?.dispose(),o.world.fitLighting(o.car,o.ext.root)),this.world=null,t&&(t.spray?.dispose(),t.crash?.dispose(),t.halos?.dispose(),t.probe.dispose(),t.ext.root.removeFromParent(),t.ext.root.traverse(s=>{s.geometry?.dispose();for(const n of[s.material].flat())n?.dispose()}),this.second=null)}}const fe=K,zn=e=>(e.lampsOut??1)>.4,x4=new me,v4=new qs;function Vr(e,t=!1){const o=new Ho(t?16773082:16770750,t?2.45:2.55);o.position.set(-90,120,65);const s=t?4:40;return Object.assign(o.shadow.camera,{near:1,far:t?16:300,left:-s,right:s,top:s,bottom:-s}),o.shadow.camera.updateProjectionMatrix(),o.shadow.mapSize.setScalar(t?1536:2048),o.shadow.normalBias=t?.0019:1.04*(2*s/o.shadow.mapSize.x),o.shadow.bias=t?-4e-6:-75e-6,o.castShadow=!0,e.add(o,o.target,new Ni(16776175,9208178,t?1.03:1.55)),o}const yi={bicaz:"/env/fields.hdr",dobrogea:"/env/steppe.hdr",balea:"/env/rainfront.hdr",santa:"/env/autumn.hdr",apuseni:"/env/fields.hdr",circunvalar:"/env/fields.hdr"},Sn=new Map;function wi(e){return Sn.has(e)||Sn.set(e,Hi(yi[e]||yi.circunvalar).then(t=>(t.mapping=Nn,t))),Sn.get(e)}function b4(e){const t=new eo;t.environment=e,t.environmentIntensity=.72,t.background=new ht("#293039"),t.fog=new Hn(2435632,.026),(t.userData.key=Vr(t,!0)).position.set(-3,6,-3);const s=t.userData.rim=new Ho(13625599,3.8);s.position.set(1,1,1.8),t.add(s);const n=t.userData.lift=new Xt;t.add(n);const a=t.userData.service=new Ho(16773849,1.16);a.position.set(1,-2,-3),a.visible=!1,t.add(a);const i=new Mt({color:3291195,metalness:.08,roughness:.71}),r=t.userData.footprint=new gt;i.onBeforeCompile=c=>{c.uniforms.axles={value:r},c.vertexShader=`varying vec2 bay;
`+c.vertexShader.replace("#include <begin_vertex>",`
      bay=position.xy;
      #include <begin_vertex>
    `),c.fragmentShader=`varying vec2 bay;uniform vec2 axles;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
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
    `)};const h=new et(new Lt(200,200),i);h.rotation.x=-Math.PI/2,h.receiveShadow=!0,n.add(h);for(const c of[2.78,2.82]){const l=new et(new $2(c,c+.011,140),new oe({color:12766154,transparent:!0,opacity:.22}));l.rotation.x=-Math.PI/2,l.position.y=.003,n.add(l)}return t}function y4(){const e={halfSpan:{value:1.22},extent:{value:2.17}},t=new At({uniforms:e,depthWrite:!1,toneMapped:!1,vertexShader:`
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
      }`}),o=new et(new Lt(80,40),t);return o.visible=!1,o.renderOrder=-2,o}class z4{constructor(t,o=!1){const s=C2(t,o||jt),n=this.r=new P2({canvas:t,context:s,alpha:!0});this.light=o||jt,this.plainCover=o,jt&&(n.capabilities.maxTextureSize=Math.min(n.capabilities.maxTextureSize,A2())),n.autoClear=!1,n.toneMapping=D2,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=T2,this.cam=new Re(63,1,.13,1500),this.cam.layers.enable(Rr),this.steady=new Yi,this.mirrors=new H2(n.extensions.has("EXT_color_buffer_float"));const a=new j2(n),i=new _c;this.studio=b4(a.fromScene(i,.032).texture),this.wall=y4(),this.studio.add(this.wall),this.ready=o||jt?Promise.resolve():wi("santa").then(r=>{this.env=r}),this.title=new sf,a.dispose(),i.dispose(),this.fleet=new X2(o||jt?1:3),this.probe=new $i,this.budget=new F2,this.adaptive="auto",this.frameLimit=0,this.share=1,this.strain=0,this.orbit=0,this.orbitY=0,this.zoom=1,this.frame=0,this.drag=null,this.lastInteraction=-10,this.headlamps=!1,this.garageClock=0,this.garageSteer=0,this.lampsMoving=0,t.addEventListener("pointerdown",r=>{this.garage&&(this.fixed&&this.fixed!==4&&this.fixed<6&&this.setAngle(0,!0),this.drag=[r.clientX,r.clientY],t.setPointerCapture(r.pointerId))}),t.addEventListener("pointermove",r=>{if(this.drag){if(this.fixed>=6){const h=this.fixed===7?-1:1;this.orbit+=(r.clientX-this.drag[0])*.008*h,this.orbitY=ct(this.orbitY+(r.clientY-this.drag[1])*.006,-.59,.48)}else this.fixed===4?(this.orbit=ct(this.orbit+(r.clientX-this.drag[0])*.002,-.5,.5),this.orbitY=ct(this.orbitY+(r.clientY-this.drag[1])*.002,-.33,.32)):(this.orbit+=(r.clientX-this.drag[0])*.009,this.orbitY=ct(this.orbitY+(r.clientY-this.drag[1])*.007,-.23,.77));this.drag=[r.clientX,r.clientY],this.lastInteraction=performance.now()/1e3}}),t.addEventListener("lostpointercapture",()=>{this.drag=null}),t.addEventListener("wheel",r=>{this.garage&&(r.preventDefault(),this.zoom=ct(this.zoom+r.deltaY*82e-5,this.fixed>=6?.38:.74,1.37))},{passive:!1}),this.resize()}resize(t=this.preset||"high",o=null){this.preset=t,this.budget.reset(),this.share=1;let s=L2(t,this.custom,this.strain);this.split&&(s=vi(s)),this.vr&&(s=ua(s,t==="auto")),this.base=s;const n=s.effects;if(this.easeScenery(),this.vr)return this.quality=n,this.r.shadowMap.enabled=s.shadows!=="off",this.fitShadow();const a=o?.width??innerWidth,i=o?.height??innerHeight;this.quality=n,this.aspect=this.split?this.split.fit(Math.max(1,a),Math.max(1,i)):Math.max(1,a)/Math.max(1,i),this.r.setPixelRatio(this.pixelRatio=o?1:Math.min(window.devicePixelRatio,Math.sqrt(R2[s.resolution]/(a*i)),s.resolution==="ultra"?2:1.6)),this.r.setSize(Math.max(1,a),Math.max(1,i),!1),this.cam.aspect=this.aspect,this.cam.updateProjectionMatrix(),this.title.dirty=!0,this.cockpit?.resize(this.aspect),this.r.shadowMap.enabled=s.shadows!=="off",this.fitShadow()}easeScenery(){this.vr?this.detail=ua(this.base,this.preset==="auto",this.vr.strain):this.split?this.detail=vi(this.base,this.split.strain):this.detail=B2(this.base,this.preset==="auto"?Math.min(2,this.strain):0)}scalePixels(t){t===this.share||this.vr||(this.share=t,this.r.setPixelRatio(this.pixelRatio*t))}get adapts(){return this.adaptive==="on"||this.adaptive!=="off"&&(this.preset==="auto"||this.quality!=="high")}fitPixels(t,o){if(this.vr||this.split||this.quality==="high")return;if(!this.adapts||o?.film)return this.scalePixels(1);const s=o&&!o.broadcast?this.budget.step:this.budget.observe(t,this.frameLimit,!0),n=innerWidth*this.pixelRatio,a=innerHeight*this.pixelRatio;this.scalePixels(Wi(s,Math.max(n,a),Math.min(n,a)))}fitShadow(){const{sun:t,base:o}=this,s=U2[o.shadows];if(!t||!s||t.shadow.mapSize.x===s)return;const{shadow:n}=t,{camera:a}=n;n.mapSize.setScalar(s),n.normalBias=1.04*(a.right-a.left)/s,n.map?.dispose(),n.map=null,this.frame=0}async setCar(t){if(this.car===t)return;const[o]=await Promise.all([this.fleet.load(t),this.ready]),[s,n]=o;this.ext?.root.removeFromParent(),this.ghost?.dispose(),this.ghost=null,this.title.exterior===this.ext&&(this.title.exterior=null,this.title.model=null),this.fleet.select(t,o),this.ext=s,this.cockpit=n,this.car=t,this.cockpit.scene.environment=this.env,this.cockpit.scene.environmentIntensity=.48,this.cockpit.resize(this.aspect),this.cockpit.setMirror(this.mirrors.centre.target.texture,this.mirrors.door.target.texture)}async setRival(t=null){if(this.rival?.car===t)return;const o=this.rivalTurn=(this.rivalTurn||0)+1;if(this.rival?.dispose(),this.rival=null,!t)return;const s=this.light?null:await t.exterior();o===this.rivalTurn&&(this.rival=new $f(t,s,s||this.ext),this.scene&&this.rival.addTo(this.scene))}async setField(t=null){const o=this.fieldTurn=(this.fieldTurn||0)+1;if(this.field?.dispose(),this.field=null,!t)return;const s=new u4(t,{light:this.light||jt,own:this.ext,ownCar:this.car});if(await s.load(),o!==this.fieldTurn)return s.dispose();this.field=s,this.scene&&this.scene.add(s.root)}async setTraffic(t=!1){this.cityLibrary=t?await Kf():null,!t&&(this.city?.dispose(),this.city=null)}async setSplit(t=null,o=!1){if(this.split?.dispose(),this.split=null,t){const s=new g4(this,o);await s.load(t),this.split=s}this.resize()}async cover(){if(this.plainCover){this.showroom(),this.garage=!1,this.ext.setFinish?.(),this.title.dirty=!0;return}this.garage=!1,!this.light&&this.r.extensions.has("EXT_color_buffer_float")&&(this.optics??=new ri(this.r)),await this.title.show(this.r,this.ext,this.car,this.env,this.optics,this.quality)}drawCover(t){if(this.scalePixels(1),!this.plainCover)return this.title.draw(this.r,this.aspect,t);if(!this.title.dirty&&!this.title.photo)return;const o=this.coverCam??=new Re(26,1,.05,30),s=this.aspect,n=s>1.05,a=this.car.pickup?7.54:6.88;o.position.set(-5.09,1.52,-8.19),o.lookAt(0,.68,0),o.fov=2*_e.radToDeg(Math.atan(Math.max(n?a/s:5.54/s,3.98)/19.35)),o.setViewOffset(s,1,n?-.178*s:-.015*s,n?.032:-.11,s,1),this.studioFrame(o),this.title.dirty=this.title.photo=!1}still(){return new Tf(!!this.optics&&this.quality==="high")}director(t){return new Ef(t,this.world)}preroll(t,o){this.frame=0,this.chaseHeading=null,this.spray.clear(),this.world.paths?.clear();const s=new I2(t),n=new Te,a=Math.max(o-_s*3,t.start,t.cuts.findLast(h=>h<=o)??0),i=!!this.optics&&this.quality==="high";let r=a;for(let h=a;h<=o;h=Math.min(o,h+(o-h>144?10:4))){const c=s.atTick(h);if(this.world.paths?.update(c.s,c.view),h>o-156&&(ge(n,c),this.spray.update(n,c,0,(h-r)/_s,this.r.domElement,this.cam,this.sunVector,i,this.quality)),h===o)break;r=h}this.spray.flecks.uniforms.drift.value.set(0,0,0)}prepareStudio(){if(!this.light)return this.workshopLight??=ac(this.studio).catch(t=>{console.warn("Using the neutral inspection lights",t)})}showroom(t=!1){this.garage=!0,(!t||this.fixed===8&&!this.car.estate&&!this.car.pickup)&&(this.panels=new K2,this.fixed=0,this.orbit=-.82,this.orbitY=.015,this.zoom=1,this.pan=0),t||(this.headlamps=!1),this.ext.setFinish?.(null,0,0,this.headlamps),this.lastInteraction=performance.now()/1e3,this.studio.add(this.ext.root),this.studio.userData.footprint.set(this.car.dynamics.track/2,this.car.dynamics.wheelbase/2),this.ext.root.visible=!0,this.ext.root.position.set(0,-.002,0),this.ext.root.rotation.set(0,0,0),this.big=this.car.dynamics.halfLength>2.7?this.measure():null,this.garageSteer=this.fixed?0:.12,this.ext.update({...this.garagePose,rainClock:void 0}),this.ext.update(this.garagePose),this.drawGarage(0)}measure(){const t=new Mo,o=new Mo;this.ext.root.updateWorldMatrix(!0,!0),this.ext.root.traverseVisible(a=>{!a.isMesh||[a.material].flat().some(i=>i.transparent)||(a.geometry.boundingBox||a.geometry.computeBoundingBox(),t.union(o.copy(a.geometry.boundingBox).applyMatrix4(a.matrixWorld)))});const{min:s,max:n}=t;return{tall:n.y,length:n.z-s.z,width:2*Math.max(n.x,-s.x),middle:(s.z+n.z)/2,tail:n.z}}get garagePose(){return{...this.panels.pose,steer:this.garageSteer,lights:this.headlamps,rainClock:this.garageClock,occupied:!1}}switchLamps(){this.ext.update(this.garagePose),this.headlamps=!this.headlamps,this.ext.setFinish?.(null,0,0,this.headlamps),this.ext.update(this.garagePose),this.lampsMoving=1}setAngle(t,o=!1){this.fixed=t,this.panels.select(t),this.pan=0,o||(this.orbit=[-.82,0,-Math.PI*.5,Math.PI,0,Math.PI-25.6979*Math.PI/180,2.52,Math.PI*.5,Math.PI+.248][t]),this.orbitY=o?-.145:0,this.zoom=1,this.lastInteraction=performance.now()/1e3,this.garageSteer=0,this.ext.update(this.garagePose),document.querySelectorAll(".angles button").forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.act==="angle:"+t)))}studioFrame(t){this.vr||(this.shineLamps(t),this.r.clear(),this.optics&&this.quality==="high"?this.optics.drawInterior(this.r,this.studio,t,!0):this.r.render(this.studio,t))}shineLamps(t){const o=!!this.garage&&this.headlamps;o&&this.lampShow?.car!==this.car.livery&&(this.lampShow?.dispose(),this.lampShow=new J2(this.studio,this.car)),this.lampShow?.update(this.ext.root,t,o&&zn(this.ext),this.fixed!==7)}serviceView(t){const o=this.fixed===6,s=this.serviceCamera??=new Re(42,1,.022,30),n=this.orbit,a=this.panels.pose,i=a.open;this.ext.update({...t,...a,underside:!o,lights:this.headlamps,rainClock:this.garageClock,occupied:!1}),s.aspect=this.aspect;const r=Math.max(1,1.36/this.aspect),h=o?ct(1.075+this.orbitY,.46,1.53):ct(1.32+this.orbitY,.69,1.555),c=n-Math.PI,{rearEngine:l,pickup:f}=this.car,d=o?((l?1.67:1.88)+.76*(1-i))*r*this.zoom:Math.max(this.big?this.big.width*1.7:3.82,(this.big?this.big.length*1.75:f?7.88:7.27)/this.aspect)*this.zoom,u=d*Math.cos(h),p=o?new fe(.029,f?.79:.711,(l?1.476:f?-1.587:-1.46)+this.pan):new fe(.02,.261,(this.big?.middle??.052)+this.pan);s.position.set(Math.sin(n)*u,d*Math.sin(h)*(o?1:-1),-Math.cos(n)*u).add(p),s.up.set(0,1,0),o||s.up.set(Math.sin(c),0,-Math.cos(c)),s.lookAt(p),s.setViewOffset(this.aspect*1e3,1e3,(o?-27:this.aspect>1.3?-62:-38)*this.aspect,o?6:9,this.aspect*1e3,1e3),s.updateProjectionMatrix(),this.studioFrame(s)}cargoView(){const t=this.cargoCamera??=new Re(42,1,.022,30),o=this.panels.pose,s=o.gate;this.ext.update(this.garagePose),t.aspect=this.aspect;const n=ct((1-this.zoom)*1.95,0,1)*s,a=this.car.pickup,i=this.orbit,r=a?ct(.61+.174*n+this.orbitY,.08,1.344):ct(.17+.084*n+this.orbitY,-.12,.555),h=(a?3.46+.085*s:3.69-.08*s)*Math.max(1,1.38/this.aspect)*this.zoom,c=h*Math.cos(r),l=a?new fe(this.pan,.913-.146*n,1.442+.067*s):new fe(this.pan,.978+.114*s-.298*n,1.726+.068*n);t.position.set(Math.sin(i)*c,h*Math.sin(r),-Math.cos(i)*c).add(l),t.lookAt(l),t.updateProjectionMatrix(),this.studioFrame(t)}drawGarage(t,o=null){if(this.vr)return;this.scalePixels(1),this.garageClock+=t,this.lampsMoving=Math.max(0,this.lampsMoving-t);const s=this.panels.advance(t,this.garageSound)||this.headlamps||this.lampsMoving>0,{key:n,rim:a,lift:i,photo:r,room:h,neutral:c}=this.studio.userData,l=this.fixed===6,f=this.fixed===7;if(this.studio.environmentIntensity=f?.36:l?.42:.653,n.position.set(...f?[-2,-3.6,.6]:l?[-1.8,4,1.3]:[-3,6,-3]),n.intensity=f?3.5:l?2.36:2.45,a.intensity=f?.43:l?1.35:3.64,i.visible=!f,this.studio.userData.service.visible=this.fixed===7,this.wall.visible=this.fixed>0&&this.fixed<4,h&&(i.visible=!1,h.visible=!f&&!this.wall.visible,this.studio.environment=h.visible?r:c,h.visible?(this.studio.environmentIntensity=l?.93:1.04,n.position.set(3.92,5.61,-2.36),n.intensity=l?2.16:1.88,a.position.set(-3.3,1.66,1.7),a.intensity=l?1.52:1.07):a.position.set(1,1,1.8)),this.fixed===8)return n.position.set(-2.12,1.79,4.3),n.intensity=1.58,a.intensity=.61,this.cargoView();if(this.fixed>=6)return this.serviceView(o);if(s&&this.ext.update(this.garagePose),this.fixed===5){const{big:x}=this,y=this.bootView??=pa();Object.assign(y,pa(),x&&{height:x.tall*.46,pan:x.tail-1.6,radius:x.tall*1.75,elevation:7,angle:30,roll:0});const v=this.cam;y.place(v,this.ext.root);const w=Math.min(1,this.aspect/.99)*(this.car.estate?.923:this.car.pickup?.845:this.car.rearEngine?1.04:1);v.fov=2*Math.atan(Math.tan(v.fov*Math.PI/360)*this.zoom/w)*180/Math.PI,v.aspect=this.aspect,v.updateProjectionMatrix(),this.studioFrame(v);return}if(this.fixed===4){const x=this.cockpit,y=this.inside??=new Re(48,1,.022,6);y.position.set(...this.car.cabView??[.244,.152,.55]),y.rotation.set(-.468+this.orbitY,this.orbit,0,"YXZ"),y.fov=ct(2*Math.atan(.696/this.aspect)*180/Math.PI,43.5,78)*this.zoom,y.aspect=this.aspect,y.updateProjectionMatrix(),x.scene.environment=this.env,x.scene.environmentIntensity=.51,x.scene.background=this.env,x.scene.backgroundBlurriness=.026,x.scene.backgroundIntensity=.64,x.lightCabin?.(new fe(-2,3,-2),2.13,new ht(16775666),1.58),x.update({steeringAngle:.274,shake:0,lights:this.headlamps,rainClock:this.garageClock}),x.mirror.visible=!1,x.outside&&(x.outside.visible=!1),this.r.clear(),this.optics&&this.quality==="high"?this.optics.drawInterior(this.r,x.scene,y):this.r.render(x.scene,y),x.mirror.visible=!0,x.outside&&(x.outside.visible=!0),x.scene.background=null;return}if(this.fixed){const x=this.car.pickup,{big:y}=this,v=this.fixed===2,w=y&&v?y.middle:0,z=y?y.length/2+3:6,M=(y?Math.max(y.tall*1.32,(v?y.length*1.16:y.width*1.2)/this.aspect):Math.max(x?2.54:2.35,(v?x?5.72:5.4:2.55)/this.aspect))*this.zoom,k=M*this.aspect*.5,C=this.ortho??=new Ii;Object.assign(C,{left:-k,right:k,top:M*.5,bottom:-M*.5,near:.1,far:z*2+4}),C.position.set(Math.sin(this.orbit)*z,y?y.tall*.48:x?.768:.68,w-Math.cos(this.orbit)*z),C.lookAt(0,C.position.y,w),C.updateProjectionMatrix(),this.wall.quaternion.copy(C.quaternion),this.wall.position.set(-Math.sin(this.orbit)*(z-2),0,Math.cos(this.orbit)*(z-2));const{halfSpan:_,extent:S}=this.wall.material.uniforms;_.value=(v?this.car.dynamics.wheelbase:this.car.dynamics.track)*.5,S.value=v?y?y.length*.5:x?2.413:this.car.rearEngine?2.022:2.16:1.02,this.shineLamps(C),this.r.clear(),this.r.render(this.studio,C);return}!this.drag&&performance.now()/1e3-this.lastInteraction>4&&(this.orbit+=t*.1);const d=this.orbit,u=.19+this.orbitY,{big:p}=this,m=p?.middle??0,g=this.cam,b=(p?5.1+p.length*.85:this.car.pickup?8.405:this.car.rearEngine?7.41:7.8)*Math.max(1,1.53/this.aspect)*this.zoom;g.position.set(Math.sin(d)*b*Math.cos(u),.84+Math.sin(u)*b,m-Math.cos(d)*b*Math.cos(u)),g.fov=30,g.lookAt(0,p?p.tall*.42:this.car.pickup?.632:.55,m),g.updateProjectionMatrix(),this.studioFrame(g)}async race(t,o=qi(t),s=()=>{}){s("files"),jt&&this.title.rest?.(),this.garage=!1,this.chaseHeading=null,this.frame=0,this.budget.reset(),this.preset==="auto"&&this.strain>2&&this.resize();const{textures:n}=this.base;if(this.track!==t||this.climate!==o||this.textures!==n){this.textures=n,this.climate=o,this.world?.dispose?.(),this.city?.dispose(),this.city=null,this.sun?.shadow.dispose(),this.crash?.dispose(),this.spray?.dispose(),this.drizzle?.dispose(),this.halos?.dispose();const i=this.scene=new eo,r=t.id==="santa";i.fog=new Hn(o.fog,o.density),i.background=i.fog.color;const[h,c,l,f,d,u,p]=await Promise.all([this.light?this.studio.environment:wi(t.id),Z3(t),$0(),r?b5():null,f1(),t.id==="apuseni"?J0():null,t.layby?null:Hc()]);s("world"),jt&&await new Promise(b=>setTimeout(b)),i.environment=h;const m=c?.horizon;i.fog.density=h1(o,m),this.cam.far=m?la:c?4600:1500,this.mirrorFar=m?la:c?4600:380,i.environmentIntensity=o.environment,this.cockpit.scene.environment=i.environment,this.cockpit.scene.environmentIntensity=.24,this.sun=Vr(i),this.fitShadow(),this.sun.intensity=o.sun,this.sun.color.set(o.sunColor),this.sunVector=new fe(...Es(t));const g=i.children.find(b=>b.isHemisphereLight);g.layers.enable(mt),this.sun.layers.enable(mt),g.color.set(o.sky),g.groundColor.set(o.ground),g.intensity=o.bounce,this.r.extensions.has("EXT_color_buffer_float")&&(this.optics??=new ri(this.r)),this.illumination=new wf(t,o,i,this.sun,g),this.world=$3(i,t,this.illumination.live,{survey:c,stones:l,wood:f,trees:d,yards:u,faces:p,textures:n}),this.track=t,this.aimSun=bf(this.sun,this.sunVector,this.world.shadowCentre),this.roadAhead=new fe,s("pictures"),await this.world.ready,this.world.prepare(this.r),this.spray=new Xi(i,o,this.car.dynamics),this.crash=new Qi(i,this.world),this.halos=null,this.drizzle=o.rain?new Dr(i,o,!1,t):null}(!this.halos||this.stageCar!==this.car)&&(this.halos?.dispose(),this.stageCar=this.car,this.world.fitLighting(this.car,this.ext.root),this.halos=new Ws(this.scene,this.car)),this.cockpit.scene.environment=this.scene.environment,this.cockpit.scene.environmentIntensity=.24,this.ext.prepareStage?.(),this.spray.clear(),this.scene.add(this.ext.root),this.ghost&&(this.ghost.root.visible=!1,this.scene.add(this.ghost.root)),this.rival?.addTo(this.scene),this.field&&this.scene.add(this.field.root),this.cityLibrary&&(this.city??=new s4(this.cityLibrary,this.world,o,64,!jt),this.scene.add(this.city.root)),this.split?.prepare();const a=[this.scene.uuid,this.ext.root.uuid,this.quality,this.rival?.ghost.root.uuid,this.city?.root.uuid,this.field?.root.uuid,this.split?.second.ext.root.uuid].join();this.warmed!==a&&(this.warmed=a,s("shaders"),await this.warm())}async warm(){const{r:t,scene:o,cam:s}=this,n=this.cockpit.scene,i=!!this.optics&&this.quality==="high"?this.optics.sceneBuffer:null,r=t.getRenderTarget();t.setRenderTarget(i);const h=[t.compileAsync(o,s),t.compileAsync(n,this.cockpit.camera)];if(t.setRenderTarget(r),await Promise.all(h),jt||o!==this.scene)return;const c=[],l=[];for(const u of[o,n])u.traverse(p=>{p.visible||(c.push(p),p.visible=!0),p.frustumCulled&&(p.isMesh||p.isPoints||p.isLine)&&(l.push(p),p.frustumCulled=!1)});const f=new Wt;t.getScissor(f);const d=t.getScissorTest();try{i||(t.setScissor(0,0,1,1),t.setScissorTest(!0)),t.setRenderTarget(i),t.render(o,s),t.render(n,this.cockpit.camera)}finally{t.setRenderTarget(r),t.setScissor(f),t.setScissorTest(d);for(const u of c)u.visible=!1;for(const u of l)u.frustumCulled=!0}}draw(t,o,s,n=1,a=null,i=s,r=null,{duel:h=!1,rival:c=null}={}){const{vr:l}=this;if(l&&!l.live)return;this.fitPixels(i,a);const f=!!t.excursion;f&&(a?a.broadcast:!ma)&&(o=2,a=null);const d=o===O2,u=G2(o),p=d!==this.lastShoulder||!ma;this.wasFalling=f;const{track:m,yaw:g}=t,b=m.circuit?m.at(t.s):t.s,{cam:x,r:y,split:v}=this,w=l?.pane??v?.pane??y.domElement,z=this.ext.root,M=z.position;let k=ge(z,t),C=0;if(l){const{x:$,y:G,z:Q}=M;C=V2(z,t,l.ahead),k={...k,x:k.x+M.x-$,y:k.y+M.y-G,z:k.z+M.z-Q}}r&&!this.ghost&&this.ext.silhouette&&(this.ghost=new Vs(this.ext,this.car.dynamics),this.scene.add(this.ghost.root)),this.ghost?.update(t,!h&&(f||t.field)?null:r,h,u!==2),this.rival?.update(t,c,s,this.climate.wetness,u!==2);const _=k.heading+g+C,S=z.rotation.x,A=z.rotation.z,D=t.view;D.lapStart=t.s-b;const P=t.lights??!0,F=ct(t.speed/130,0,1),T=ct(t.rate*.063+.108*Math.atan2(t.v,Math.max(3,Math.abs(t.u))),-.106,.106)*n,L=t.impact*Math.sin(t.elapsed*76)*.067+(t.scrape||0)*Math.sin(t.elapsed*123)*.006,j=t.shake*.061+t.bump*Math.sin(t.elapsed*78)*.012,R=(L+t.heave*1.16+j)*n;z.visible=u!==0,this.roadAhead.set(M.x+Math.sin(_)*13,M.y,M.z-Math.cos(_)*13);const I=this.aimSun(this.roadAhead,!this.frame);if((this.chaseHeading==null||this.lastMode!==2||this.lastShot)&&(this.chaseHeading=_),u===2&&a)a.place(x,z,t,this.world,n);else if(f)q2(x,t,this.world);else if(u===2){const $=Math.atan2(t.v,Math.max(3,Math.abs(t.u))),G=Math.min(1,Math.hypot(t.u,t.v)/6),Q=_+.59*$*G;this.chaseHeading+=Math.atan2(Math.sin(Q-this.chaseHeading),Math.cos(Q-this.chaseHeading))*(1-Math.exp(-4.86*s));const tt=this.chaseHeading,st=this.car.chase.distance+F*.3,lt=m.sample(b-st),nt=k.x-Math.sin(tt)*st,vt=k.z+Math.cos(tt)*st,ut=Math.cos(lt.heading),St=Math.sin(lt.heading),yt=(nt-lt.x)*ut+(vt-lt.z)*St,_t=m.width*.5+.26,bt=t.field?0:ct(yt,-_t,_t)-yt,ae=(yt+bt)*lt.bank,It=E2(nt,lt.y,vt,this.car.chase.height+F*.18);if(x.position.set(nt+ut*bt,lt.y+ae+It+R*.58,vt+St*bt),t.field){x.position.y=k.y+It+R*.58;const Rt=x.position.y;N2(x.position,new fe(k.x,k.y+.83,k.z),this.world,.65),x.position.y=Rt+this.steady.raise(x.position.y-Rt,s)}const be=ct(_-tt,-.42,.42)*.54,kt=tt+be,Vt=t.field?ct(t.field.grade*2.35,-.73,.45):k.slope*3.4;x.lookAt(k.x+Math.sin(kt)*3.4,k.y+(this.car.chase.aim??1.13)+Vt+F*.11,k.z-Math.cos(kt)*3.4),x.rotateZ((A*.23-D.roll*.24+L*.074)*n),x.fov=45+F*6}else{const $=u===1,{origin:G,rail:Q}=W2(t.spec.loads?.key),tt=$?new fe(...this.car.hood.eye):new fe(...G);$||(d?tt.set(tt.x+Q.x,tt.y+Q.y,tt.z+Q.z):tt.x+=.02),x.position.copy(tt.applyQuaternion(z.quaternion).add(M)),x.position.y+=R;const st=$?this.car.hood.tilt:d?Q.pitch:.048;x.rotation.set(S-st+D.pitch*($||d?.88:.51)*n+R*.28,-_-($?0:d?Q.yaw:T)+j*.087*t.bumpSide*n,A-D.roll*($||d?.91:.64)*n,"YXZ"),f&&x.quaternion.copy(z.quaternion).multiply(x4.setFromEuler(v4.set(-st,$||!d?0:-Q.yaw,0))),x.fov=d?Q.fov:($?62:58)+F*3}!a&&x.aspect<1.05&&(x.fov+=Math.min(26,38*(1.05-x.aspect))),this.field?.update(t,s,this.climate,u),this.city?.update(t.traffic,x,D.rainClock),a?this.steady.forget():this.steady.follow(x,M,f?"falling":t.field?"verge":"road",o,s),x.updateProjectionMatrix();const U=a?.film;U?a.expose(x,z,t,D,y.domElement):a&&Oi(x,a);const V=this.illumination.sample(b,D.rainClock);D.rearCabin=!!a?.rearCabin;const{reflections:B}=this.detail??={reflections:this.quality},N=P&&zn(this.ext);this.world.update(b,v?.follower?0:s,x,this.detail,z,D,u,N);let q=null;(z.visible||d&&this.quality!=="low")&&this.probe&&(q=this.probe.capture(y,this.scene,this.world,M,B,!this.frame||p||u!==this.lastMode));const E=u?0:this.mirrors.pass(this.frame,B,p||this.lastMode!==u);if((z.visible||E)&&this.probe){const $=.21+.86*D.film.rear;this.ext.setFinish?.(q,this.climate.wetness,$,P,D.cover)}this.ext.update(D,!!E),this.crash?.update(t,z,U?a.ray.time:0),this.drizzle?.update(x,s,this.quality,y,z,t,N,U?a.ray:null,a?.broadcast,this.world.lamps),(v||l)&&this.drizzle?.uniforms.screen.value.set(w.width,w.height),this.halos?.update(z,x,this.climate.wetness,D,u,P&&zn(this.ext)),v?.aside(x);const O=!!this.optics&&this.quality==="high";if(this.spray?.update(z,t,u,s,w,x,this.sunVector,O,this.quality),this.spray){const $=this.spray.flecks;$.uniforms.shutter.value=U?.0025:.0128,U&&($.uniforms.seconds.value+=a.ray.time)}const Y=this.adapts&&!U?this.budget.step:0;if(!f&&Math.abs(t.offset)<m.width*.5+4&&this.world.reflect(y,x,b,B,z,Y,u===2),y.shadowMap.autoUpdate=I||u!==0||this.lastMode!==u,O){(p||u!==this.lastMode)&&this.budget.restart();const $=this.adapts&&(!a||a.broadcast)?this.budget.observe(i,this.frameLimit):0;this.preset==="auto"&&this.budget.short>2&&this.strain<3&&(this.budget.short=0,this.strain++,this.easeScenery(),this.onStrain?.(this.strain));const G=!u&&this.cropCabin!==!1&&!t.spec.fullScreen&&t.spec.loads?.key!=="renault4"?zc(d,this.aspect,T):null;this.optics.draw(y,this.scene,x,this.sun,V,{vehicle:t,mode:u,focus:a?.focus||0,aperture:a?.aperture,car:u?z:null,dt:s,blur:this.blur,band:G,level:$,reset:!!U||!this.frame||p||a!==this.lastShot,film:U}),this.spray.draw(y,x,this.optics.frames.before.texture),U&&U.add(y,x)}else l?l.road(u,d,x.layers.mask):(y.clear(),y.render(this.scene,x));if(y.shadowMap.autoUpdate=!0,!u){if(E&&this.mirrors.capture(y,this.scene,this.world,this.ext,E,this.mirrorFar),this.cockpit.lightCabin){const $=m.id==="santa",G=V,Q=this.sunVector.clone().applyQuaternion(z.quaternion.clone().invert()),tt=D.cover||0;this.cockpit.lightCabin(Q,G.sun*.89*(1-.88*tt),this.sun.color,G.bounce*($?.87:1.04)*(1-.69*tt),{car:z,climate:G,reflection:q,shadow:y.shadowMap.enabled?this.sun.shadow:null}),this.cockpit.scene.environmentRotation.y=_}this.cockpit.update({...D,track:m,s:b,shoulder:d,occupied:d||this.hands!==!1,aspect:l?16/9:this.aspect,shake:n,lateral:t.ay,forward:t.ax,shakeSpeed:t.shake,look:T,background:this.quality==="high"?this.optics?.frames.before:null}),l?l.cabin():this.optics&&this.quality==="high"?this.optics.drawInterior(y,this.cockpit.scene,this.cockpit.camera):(y.clearDepth(),y.render(this.cockpit.scene,this.cockpit.camera))}this.lastShoulder=d,this.lastMode=u,this.lastShot=a,this.frame++}}export{z4 as RallyRenderer};
