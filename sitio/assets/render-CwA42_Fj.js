import{p as Ho,s as Ut,w as io,l as Mo,k as qe,n as Cs,a as Hs,b as ma,c as Jr,d as t1,e as e1,f as Ps,u as o1,g as s1,h as n1,i as a1,t as i1,j as Bi,m as r1,o as c1,q as l1,r as Ui,v as Ii,x as f1,y as h1,z as d1,A as Vi,B as u1,C as p1,D as ga,E as m1,F as To,G as g1,H as x1,I as v1,J as b1,K as y1,L as w1,M as M1,N as k1,O as xa}from"./survey-Co3Tb1yj.js";import{C as ft,P as Ve,W as _e,H as ee,S as Kt,Q as me,E as Ws,c as De,G as Xt,a as Fn,V as K,b as Ei,A as Te,d as At,e as mt,B as ke,M as et,f as se,g as Ft,D as z1,F as Ms,h as ze,L as qi,i as Gt,j as Xe,k as ve,R as Ni,T as no,l as Oi,m as Xn,n as ae,o as Hn,p as be,q as Wi,r as Kn,s as kt,I as Ht,t as ne,O as S1,u as wt,v as It,w as Wt,x as Zn,y as it,z as ot,J as je,K as lt,N as _1,U as C1,X as ge,Y as ro,Z as P1,_ as xt,$ as A1,a0 as at,a1 as D1,a2 as T1,a3 as rt,a4 as $,a5 as Mt,a6 as tt,a7 as dt,a8 as j1,a9 as F1,aa as L1,ab as ts,ac as es,ad as Qn,ae as R1,af as X,ag as W,ah as J,ai as ut,aj as gt,ak as $e,al as Ye,am as Gs,an as B1,ao as U1,ap as Gi,aq as I1,ar as V1,as as E1,at as q1,au as $i,av as Ko,aw as N1,ax as O1,ay as W1,az as $s,aA as G1,aB as Zo,aC as $1,aD as Nt,aE as Yi,aF as Xi,aG as Hi,aH as Ln,aI as Y1,aJ as X1,aK as H1,aL as K1,aM as Z1,aN as Q1,aO as J1,aP as t2,aQ as Jn,aR as Ki,aS as e2,aT as o2,aU as Ae,aV as Ct,aW as ce,aX as ta,aY as Wo,aZ as s2,a_ as n2,a$ as a2,b0 as i2,b1 as As,b2 as r2,b3 as c2,b4 as l2,b5 as f2,b6 as Rn,b7 as Ce,b8 as de,b9 as h2,ba as d2,bb as u2,bc as p2,bd as m2,be as g2,bf as x2,bg as v2,bh as ea,bi as ao,bj as va,bk as b2,bl as Zi,bm as yo,bn as Qi,bo as y2,bp as w2,bq as M2,br as k2,bs as Ji,bt as z2,bu as S2,bv as tr,bw as oa,bx as Qo,by as er,bz as _2,bA as C2,bB as P2,bC as A2,bD as ba,bE as ya,bF as D2,bG as or,bH as Bt,bI as T2,bJ as j2,bK as F2,bL as sr,bM as L2,bN as R2,bO as B2,bP as Ds,bQ as U2,bR as I2,bS as V2,bT as E2,bU as nr,bV as ar,bW as ir,bX as q2,bY as N2,bZ as O2,b_ as W2,b$ as G2,c0 as $2,c1 as Y2,c2 as X2,c3 as H2,c4 as wa,c5 as K2,c6 as Z2,c7 as Q2,c8 as J2,c9 as Ma,ca as ka,cb as za,cc as tc,cd as ec,ce as oc,cf as sc,cg as nc,ch as ac,ci as ic,cj as rc}from"./index-98wKMSfP.js";import{m as cc,S as rr}from"./weather-C-6Q1_G4.js";function Sa([e,t],o){function s(n){if(n.geometry&&o(n.geometry),!!n.material)for(const i of Array.isArray(n.material)?n.material:[n.material]){o(i);for(const[a,r]of Object.entries(i))r?.isTexture&&!r.isRenderTargetTexture&&a!=="envMap"&&o(r)}}e.root.traverse(s),t.scene.traverse(s)}class lc{constructor(t=3){this.limit=Math.max(1,t),this.models=new Map}async load(t){return this.models.get(t)??Promise.all([t.exterior(),t.cockpit()])}select(t,o){const s=this.models;if(s.delete(t),s.set(t,o),s.size<=this.limit)return;const n=s.keys().next().value,i=new Set;Sa(s.get(n),a=>i.add(a)),s.delete(n);for(const a of s.values())Sa(a,r=>i.delete(r));for(const a of i)a.dispose()}}class _a{constructor(t,o,s){this.defaultSize=[t,o],this.eye=new Ve(12,t/o,.055,380),this.target=new _e(t,o,s?{type:ee}:{colorSpace:Kt}),this.target.texture.name="Driving mirror",this.ray=new me,this.angles=new Ws(0,0,0,"YXZ")}aim(t,{point:o,down:s,out:n=0,fov:i,aspect:a,pixels:r=this.defaultSize},h){const c=this.eye,[l,f]=r,d=a??l/f;(this.target.width!==l||this.target.height!==f)&&this.target.setSize(l,f),(c.fov!==i||c.far!==h||c.aspect!==d)&&(c.aspect=d,c.far=h,c.fov=i,c.updateProjectionMatrix()),c.position.fromArray(o).applyMatrix4(t.matrixWorld),t.getWorldQuaternion(c.quaternion),this.ray.setFromEuler(this.angles.set(-s,Math.PI-n,0)),c.quaternion.multiply(this.ray)}render(t,o){t.setRenderTarget(this.target),t.clear(),t.render(o,this.eye)}}class fc{constructor(t){this.centre=new _a(456,120,t),this.door=new _a(224,128,t)}pass(t,o,s){if(s||t===0)return 3;const n=o==="high"?3:o==="medium"?5:o==="minimum"?12:o==="visor"?24:8,i=t%n;return i===0?1:i===Math.floor(n/2)?2:0}capture(t,o,s,n,i,a){const{root:r,mirrors:h}=n;if(!i||!h)return;const{frame:c,centre:l,door:f}=h,d=r.visible,u=t.shadowMap.autoUpdate,m=t.getRenderTarget();try{t.shadowMap.autoUpdate=!1,s.rearView(!0),r.visible=!0,h.seeThrough?.(!0),c.updateWorldMatrix(!0,!1),i&1&&(this.centre.aim(c,l,a),this.centre.render(t,o)),i&2&&(this.door.aim(c,f,a),this.door.render(t,o))}finally{s.rearView(!1),r.visible=d,h.seeThrough?.(!1),t.shadowMap.autoUpdate=u,t.setRenderTarget(m)}}blank(t,o){const s=t.getRenderTarget(),n=t.getClearColor(new ft),i=t.getClearAlpha();t.setClearColor(o,1);for(const{target:a}of[this.centre,this.door])t.setRenderTarget(a),t.clear();t.setClearColor(n,i),t.setRenderTarget(s)}dispose(){this.centre.target.dispose(),this.door.target.dispose()}}class Ca{constructor(t,o,s){this.name=t,this.rise=o,this.fall=s,this.up=!1,this.phase=0,this.delay=null}advance(t,o){if(this.up){if(this.phase===1)return!1;this.delay===null&&(o?.("lift"+this.name),this.delay=.075);const s=Math.min(this.delay,t);this.delay-=s,this.phase=Math.min(1,this.phase+(t-s)/this.rise)}else{if(!this.phase)return this.delay=null,!1;this.phase=Math.max(0,this.phase-t/this.fall),this.phase||(this.delay=null,o?.("shut"+this.name))}return!0}get opening(){return this.phase*(2-this.phase)}}class hc{constructor(){this.hatch=new Ca("Hatch",1.02,.58),this.bonnet=new Ca("Bonnet",.83,.47),this.active=null}select(t){const o=t===8?this.hatch:t===6?this.bonnet:null;this.active!==o&&(this.active&&(this.active.up=!1),this.active=o,o&&(o.up=!0))}toggle(){this.active&&(this.active.up=!this.active.up)}advance(t,o){if(!(t>0))return!1;const s=this.bonnet.advance(t,o),n=this.hatch.advance(t,o);return s||n}get pose(){return{gate:this.hatch.opening,open:this.bonnet.opening,inspection:this.hatch.up||this.hatch.phase>0}}}function dc([e,t,o]){const s=new At({transparent:!0,depthWrite:!1,blending:Te,uniforms:{head:{value:new K(Math.abs(e),t,o)},bulbs:{value:new mt(1,1)},illumination:{value:0},driver:{value:new K}},vertexShader:`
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
    `}),n=new ke(3.58,1.61,4.15).translate(0,t-.108,o-1.947);return new et(n,s)}class Ys{constructor(t,o){this.flares=[];const s=this.map=De(128,128,i=>{const a=i.createRadialGradient(64,64,0,64,64,64);for(const[r,h]of[[0,1],[.061,.86],[.14,.54],[.25,.24],[.53,.054],[1,0]])a.addColorStop(r,"rgba(255,255,255,"+h+")");i.fillStyle=a,i.fillRect(0,0,128,128)},!1),n=i=>new Ei({map:s,color:i,opacity:.38,depthWrite:!1,transparent:!0,blending:Te});this.front=n(o.lampGlow?.colour??16770734),this.strength=o.lampGlow?.strength??1,this.stop=n(16717834),this.rear=n(16720401),this.group=new Xt,this.shaft=dc(o.headlights?.[0]||[.53,.61,-2.012]),this.shaft.layers.set(3),this.group.add(this.shaft);for(const[i,a,r]of o.headlights||[]){const h=new Fn(this.front);h.scale.set(1.08,.75,1),this.flares.push({glow:h,source:new K(i,a,r)}),this.group.add(h)}for(const i of[-1,1])for(const a of[!1,!0]){const r=new Fn(a?this.stop:this.rear);r.scale.set(a?.52:.41,a?.397:.32,1);const[h,c,l]=o.rearLights?.[a?"stop":"tail"]||[.589,.599,2.178];this.flares.push({glow:r,source:new K(i*h,c,l)}),this.group.add(r)}t.add(this.group)}update(t,o,s,n,i,a=!0){const r=this.group;if(r.visible=i===2||i===3,!r.visible)return;o.layers.enable(3),r.position.copy(t.position),r.quaternion.copy(t.quaternion),r.translateY(.442+(n.heave||0)),r.rotateX(n.pitch||0),r.rotateZ(-(n.roll||0)),r.translateY(-.442),r.updateMatrixWorld(!0);const h=this.shaft.material.uniforms,c=r.worldToLocal(h.driver.value.copy(o.position)),l=n.condition?.lamps||0;h.bulbs.value.set(l&1?0:1,l&2?0:1);for(const{glow:d,source:u}of this.flares)d.visible=!(l&(u.x<0?1:2)*(u.z<0?1:4)),d.position.copy(c).sub(u).setLength(.087).add(u);const f=-c.z/Math.max(.05,c.length());this.shaft.visible=a&&(l&3)!==3&&f>.04&&s>.02,h.illumination.value=.32*s*Math.min(1,f*1.4),this.front.opacity=a?Math.max(0,f)*(.22+.28*s)*this.strength:0,this.rear.opacity=a?.265*Math.max(0,-f):0,this.stop.opacity=Math.min(1,(n.brake||0)*2.7)*.81*Math.max(0,-f)}dispose(){this.map.dispose(),this.rear.dispose(),this.front.dispose(),this.stop.dispose(),this.shaft.geometry.dispose(),this.shaft.material.dispose(),this.group.removeFromParent()}}const uc={};class pc{constructor(t,o){this.car=o.livery,this.halos=new Ys(t,o),this.halos.strength*=2.2;const s=this.map=De(128,256,(i,a,r)=>{for(let h=0;h<r;h++){const c=h/(r-1),l=a*(.16+.32*c),f=Math.min(1,c/.13),d=(1-c)**1.7,u=i.createLinearGradient(a/2-l,0,a/2+l,0);for(let m=0;m<=8;m++){const p=m/4-1,g=f*d*Math.exp(-3.2*p*p)*(1-p**8);u.addColorStop(m/8,`rgba(255,255,255,${g.toFixed(3)})`)}i.fillStyle=u,i.fillRect(0,h,a,1)}},!1);this.material=new se({map:s,color:o.lampGlow?.colour??16770734,opacity:.75,transparent:!0,depthWrite:!1,blending:Te,fog:!1}),this.shape=new Ft(1,1).rotateX(-Math.PI/2),this.pools=new Xt,this.pools.name="Light on the floor";const n=(o.headlights||[]).reduce((i,a)=>Math.abs(a[0])>Math.abs(i?.[0]||0)?a:i,null);if(n)for(const i of[-1,1]){const a=new et(this.shape,this.material);a.scale.set(2.3,1,3.1),a.rotation.y=Math.PI,a.position.set(i*Math.abs(n[0]),.006,n[2]-1.62),this.pools.add(a)}t.add(this.pools)}update(t,o,s,n=!0){this.pools.visible=s&&n,s?this.halos.update(t,o,0,uc,2,!0):this.halos.group.visible=!1}dispose(){this.halos.dispose(),this.map.dispose(),this.material.dispose(),this.shape.dispose(),this.pools.removeFromParent()}}class mc extends z1{constructor(t){super(t),this.type=ee}parse(t){const a=function(k,C){switch(k){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(C||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(C||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(C||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(C||""))}},f=function(k,C,_){C=C||1024;let A=k.pos,D=-1,P=0,j="",T=String.fromCharCode.apply(null,new Uint16Array(k.subarray(A,A+128)));for(;0>(D=T.indexOf(`
`))&&P<C&&A<k.byteLength;)j+=T,P+=T.length,A+=128,T+=String.fromCharCode.apply(null,new Uint16Array(k.subarray(A,A+128)));return-1<D?(k.pos+=P+D+1,j+T.slice(0,D)):!1},d=function(k){const C=/^#\?(\S+)/,_=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,z=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,A=/^\s*FORMAT=(\S+)\s*$/,D=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,P={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let j,T;for((k.pos>=k.byteLength||!(j=f(k)))&&a(1,"no header found"),(T=j.match(C))||a(3,"bad initial token"),P.valid|=1,P.programtype=T[1],P.string+=j+`
`;j=f(k),j!==!1;){if(P.string+=j+`
`,j.charAt(0)==="#"){P.comments+=j+`
`;continue}if((T=j.match(_))&&(P.gamma=parseFloat(T[1])),(T=j.match(z))&&(P.exposure=parseFloat(T[1])),(T=j.match(A))&&(P.valid|=2,P.format=T[1]),(T=j.match(D))&&(P.valid|=4,P.height=parseInt(T[1],10),P.width=parseInt(T[2],10)),P.valid&2&&P.valid&4)break}return P.valid&2||a(3,"missing format specifier"),P.valid&4||a(3,"missing image size specifier"),P},u=function(k,C,_){const z=C;if(z<8||z>32767||k[0]!==2||k[1]!==2||k[2]&128)return new Uint8Array(k);z!==(k[2]<<8|k[3])&&a(3,"wrong scanline width");const A=new Uint8Array(4*C*_);A.length||a(4,"unable to allocate buffer space");let D=0,P=0;const j=4*z,T=new Uint8Array(4),L=new Uint8Array(j);let F=_;for(;F>0&&P<k.byteLength;){P+4>k.byteLength&&a(1),T[0]=k[P++],T[1]=k[P++],T[2]=k[P++],T[3]=k[P++],(T[0]!=2||T[1]!=2||(T[2]<<8|T[3])!=z)&&a(3,"bad rgbe scanline format");let R=0,U;for(;R<j&&P<k.byteLength;){U=k[P++];const V=U>128;if(V&&(U-=128),(U===0||R+U>j)&&a(3,"bad scanline data"),V){const I=k[P++];for(let N=0;N<U;N++)L[R++]=I}else L.set(k.subarray(P,P+U),R),R+=U,P+=U}const B=z;for(let V=0;V<B;V++){let I=0;A[D]=L[V+I],I+=z,A[D+1]=L[V+I],I+=z,A[D+2]=L[V+I],I+=z,A[D+3]=L[V+I],D+=4}F--}return A},m=function(k,C,_,z){const A=k[C+3],D=Math.pow(2,A-128)/255;_[z+0]=k[C+0]*D,_[z+1]=k[C+1]*D,_[z+2]=k[C+2]*D,_[z+3]=1},p=function(k,C,_,z){const A=k[C+3],D=Math.pow(2,A-128)/255;_[z+0]=ze.toHalfFloat(Math.min(k[C+0]*D,65504)),_[z+1]=ze.toHalfFloat(Math.min(k[C+1]*D,65504)),_[z+2]=ze.toHalfFloat(Math.min(k[C+2]*D,65504)),_[z+3]=ze.toHalfFloat(1)},g=new Uint8Array(t);g.pos=0;const y=d(g),x=y.width,b=y.height,v=u(g.subarray(g.pos),x,b);let w,S,M;switch(this.type){case Ms:M=v.length/4;const k=new Float32Array(M*4);for(let _=0;_<M;_++)m(v,_*4,k,_*4);w=k,S=Ms;break;case ee:M=v.length/4;const C=new Uint16Array(M*4);for(let _=0;_<M;_++)p(v,_*4,C,_*4);w=C,S=ee;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:x,height:b,data:w,header:y.string,gamma:y.gamma,exposure:y.exposure,type:S}}setDataType(t){return this.type=t,this}load(t,o,s,n){function i(a,r){switch(a.type){case Ms:case ee:a.colorSpace=qi,a.minFilter=Gt,a.magFilter=Gt,a.generateMipmaps=!1,a.flipY=!0;break}o&&o(a,r)}return super.load(t,i,s,n)}}async function cr(e){const t=await Xe(e,"Lighting map could not be loaded"),{data:o,width:s,height:n,type:i}=new mc().parse(t),a=new ve(o,s,n,Ni,i);return a.colorSpace=qi,a.minFilter=a.magFilter=Gt,a.flipY=!0,a.needsUpdate=!0,a}const lr=`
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
`;function gc(e){const t=new et(new Wi(5,32,20),new At({uniforms:{workshop:{value:e}},depthWrite:!1,side:Kn,vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w;
      }
    `,fragmentShader:lr+`
      varying vec3 direction;
      void main(){
        gl_FragColor=vec4(room(normalize(direction)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}));return t.frustumCulled=!1,t.renderOrder=-10,t.name="Workshop walls",t}const xc=`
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
`;function vc(e,t,o,s){const n=new kt({name:"Worn workshop floor",color:6711142,fog:!1,map:t,normalMap:o,normalScale:new mt(.29,.29),metalness:.09,roughness:.7});n.onBeforeCompile=a=>{a.uniforms.axles={value:s},a.uniforms.workshop={value:e},a.vertexShader=`varying vec3 here;
`+a.vertexShader.replace("#include <begin_vertex>",`
      here=(modelMatrix*vec4(position,1.)).xyz;
      #include <begin_vertex>
    `),a.fragmentShader=lr+`varying vec3 here;uniform vec2 axles;
`+a.fragmentShader.replace("#include <shadowmap_pars_fragment>",xc).replace("#include <map_fragment>",`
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
      `)};const i=new et(new Ft(19,19),n);return i.rotation.x=-Math.PI*.5,i.receiveShadow=!0,i}function bc(e){const{width:t,data:o}=e.image,s=new Uint16Array(t*4),n=Math.round(t*.38)*4;for(let i=0;i<o.length;i+=s.length)s.set(o.subarray(i,i+s.length)),o.set(s.subarray(n),i),o.set(s.subarray(0,n),i+s.length-n);for(let i=0;i<o.length;i+=4){const a=ze.fromHalfFloat(o[i+1]),r=a>1.55?Math.pow(1.55/a,.825):1;for(let h=0;h<3;h++){const c=ze.fromHalfFloat(o[i+h]);o[i+h]=ze.toHalfFloat(Math.min(128,c*r*(h===0?.81:h===2?1.27:1.02)))}}e.mapping=Hn,e.wrapS=ae,e.generateMipmaps=!0,e.minFilter=be,e.needsUpdate=!0}async function yc(e){const t=new no(new Oi().setURLModifier(Xn)),[o,s,n]=await Promise.all([cr("/env/workshop.hdr"),t.loadAsync("/ground/concrete_layers_diff.webp"),t.loadAsync("/ground/concrete_layers_nor_gl.webp")]);bc(o),s.colorSpace=Kt;for(const h of[s,n])h.wrapS=h.wrapT=ae,h.repeat.setScalar(19/4.2),h.anisotropy=6;const{lift:i,footprint:a}=e.userData,r=new Xt;r.add(gc(o),vc(o,s,n,a)),e.add(r),e.userData.room=r,e.userData.photo=o,e.userData.neutral=e.environment,i.visible=!1}function wc(e){const t=e?[[-.93,.23],[-.75,-.72],[.29,-.86],[.97,-.15],[.77,.013],[.63,.69],[-.39,.94]]:[[-.92,.25],[-.64,-.67],[.13,-.94],[.78,-.57],[.99,.23],[.48,.78],[-.54,.67]],o=(c,l,f,d)=>t.map(([u,m],p)=>[u*c+f,l+.13*Math.sin(p*3.47)+u*.086+m*.072,m*c+d]),s=o(e?.91:.672,.83,.051,.035),n=o(1,.17,0,0),i=o(e?.923:.797,-.81,-.043,.014),a=[],r=(c,l,f)=>a.push(...c,...l,...f);for(let c=0;c<t.length;c++){const l=(c+1)%t.length;r([0,1.02,0],s[l],s[c]),r([0,-.94,0],i[c],i[l]);for(const[f,d]of[[s,n],[n,i]])r(f[c],f[l],d[c]),r(d[c],f[l],d[l])}const h=new It;return h.setAttribute("position",new wt(a,3)),h.computeVertexNormals(),h}function Mc(){const e=new S1(1),t=e.attributes.position,o=[];for(let s=0;s<t.count;s++){const n=t.getX(s);t.setX(s,n>.9?.18:n<-.9?-1:0),o.push(...n>.9?[10,6.12,2.4]:n<-.9?[.38,.014,.002]:[5.46,1.48,.12])}return e.setAttribute("color",new wt(o,3)),e}function kc(e){e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec4 chipCentre=modelViewMatrix*instanceMatrix[3];
    float distanceToLens=-chipCentre.z;
    transformed*=smoothstep(.095,.92,distanceToLens);
  `)}function Ks(e,t,o){const s=t==="spark",n=t==="glass",i=s?new se({vertexColors:!0,transparent:!0,blending:Te,depthWrite:!1,toneMapped:!1}):n?new kt({roughness:.146,metalness:.39,envMapIntensity:1.75,transparent:!0,opacity:.718,depthWrite:!1,flatShading:!0}):new kt({roughness:.72,metalness:.075,flatShading:!0});i.onBeforeCompile=kc,i.customProgramCacheKey=()=>"chip-focus-1";const a=new Ht(s?Mc():wc(n),i,o);return a.name=s?"Hot metal flakes":n?"Lens splinters":"Road debris",a.frustumCulled=!1,a.visible=!1,a.receiveShadow=!s,s||(a.setColorAt(0,new ft),a.instanceColor.setUsage(ne)),(n||s)&&(a.renderOrder=s?5:3),a.instanceMatrix.setUsage(ne),e.add(a),a}const Ts=16,Pa=()=>Array.from({length:Ts},()=>new Wt),sa=`
  uniform vec4 contactPoint[${Ts}];
  uniform vec4 motion[${Ts}];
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
`,na=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
`;function aa(e,t,o,s,n,i){const a=new Zn;a.setIndex(t.index);for(const[h,c]of Object.entries(t.attributes))a.setAttribute(h,c);a.instanceCount=0;const r=new et(a,new At({uniforms:o,transparent:!0,side:it,depthWrite:!1,forceSinglePass:!0,vertexShader:n,fragmentShader:`
      varying vec2 coord;
      varying float opacity;
      varying float light;
      uniform sampler2D turbulence;
      ${i}`}));return r.frustumCulled=!1,r.visible=!1,r.name=s,r.renderOrder=3,e.add(r),r}function zc(e,t){const o=new Ft(1,1,142,8);return aa(e,o,t,"Water displaced by bodywork",sa+`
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
    ${na}
  }`)}function fr(e,t){const o=[],s=[],n=[],i=ot(t);for(let r=0;r<e;r++){const h=i(),c=i(),l=i(),f=i(),d=o.length/3;for(const[u,m]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.push(u,m,0),s.push(h,c,l,f);n.push(d,d+1,d+2,d,d+2,d+3)}const a=new It;return a.setAttribute("position",new wt(o,3)),a.setAttribute("launch",new wt(s,4)),a.setIndex(n),a}function Sc(e,t){return aa(e,fr(288,801),t,"Aerated jets",`
    attribute vec4 launch;
    varying float seedOffset;`+sa+`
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
      ${na}
    }`)}function _c(e,t){return aa(e,fr(1352,641),t,"River droplets","attribute vec4 launch;"+sa+`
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
    ${na}
  }`)}class Cc{constructor(t,o){this.points=Pa(),this.motion=Pa();const s={turbulence:{value:o},contactPoint:{value:this.points},motion:{value:this.motion}};this.layers=[zc(t,s),Sc(t,s),_c(t,s)]}update(t,o){let s=0;if(t)for(let n=t.length-1;n>=0&&s<Ts;n--){const i=t[n],a=o-i.at;a<0||a>1.48||(this.points[s].set(i.x,i.y,i.z,a),this.motion[s].set(i.vx,i.vz,Math.max(0,-i.vy),i.strength),s++)}for(const n of this.layers)n.visible=s>0,n.geometry.instanceCount=s}dispose(){for(const t of this.layers)t.removeFromParent(),t.geometry.dispose(),t.material.dispose()}}const ue=K,wo=9.81,Pc=[8484723,13748150,3485997,6118745],Ac=[4995626,9598043,5523254,3288101],Dc=[16766846,16771462,12355911,9789479],Tc=[13945261,15328218,11736588,3684145],jc=[16766106,9728850,12095586,7951157],Fc=[15859706,12180443,13816003,8429989],Lc=[6358529,14100486,10424324,16746529],jo=e=>e()*2-1;function Rc(e,t,o,s,n){const i=[];let a=0,r=e.clone(),h=t.clone();for(let c=0;c<4;c++){const l={start:a,p:r.clone(),u:h.clone()};i.push(l);let f=.004;for(;a+f<o;){const d=r.x+h.x*f,u=r.z+h.z*f,m=s(d,u)+.01,p=r.y+(h.y-wo*.5*f)*f;if(p<=m&&h.y<wo*f){f=Math.max(.001,f-(p-m)/(h.y-wo*f)),r.addScaledVector(h,f),r.y=s(r.x,r.z)+.01,a+=f,h.y=(wo*f-h.y)*n,h.x*=.54,h.z*=.54;break}f+=lt((p-m)*.064,.023,.14)}if(a===l.start)break;if(c===3||h.y<.34){i.push({start:a,p:r.clone(),u:new ue,rest:!0});break}}return i}function Bc(e,t){const o=new je;ge(o,e,t);const s=new ue(e.x,e.y,e.z).applyQuaternion(o.quaternion).add(o.position),n=new ue(e.nx,e.ny,e.nz).applyQuaternion(o.quaternion),i=new ue(e.v||0,0,-e.u).applyQuaternion(o.quaternion);return e.point&&(s.copy(e.point),e.point.normal&&n.copy(e.point.normal),e.point.velocity&&i.copy(e.point.velocity)),{origin:s,change:n,v:i,frame:o}}function Uc(e,t,o){const{origin:s,change:n,v:i}=Bc(e,t),a=t.sample(e.s),r=Math.sin(a.heading),h=-Math.cos(a.heading),c=(x,b)=>{const v=x-a.x,w=b-a.z,S=w*r-v*h;return o&&(e.point?.outside||Math.abs(S)>t.width*.5+.63)?o(x,b):a.y+a.slope*(v*r+w*h)+a.bank*S},l=ot(13141*e.id+Math.round(e.at*120)),f=e.material==="bale",d=e.material==="post",u=e.material==="wood"||e.material==="tree"||e.material==="timber"||f,m=e.material==="steel"||e.material==="sign",p=e.glass,g=[],y=Math.max(0,Math.floor(e.stress*30+(e.breakaway?d?6:f?52:34:0)+(p?25:0)+e.delta));for(let x=0;x<Math.min(y,95);x++){const b=p&&x<25,v=!b&&m&&l()<.52,w=b?e.z<0?Fc:Lc:m?Pc:f?Dc:d?Tc:u?jc:Ac,S=new ft(w[Math.floor(l()*w.length)]),M=.007+(v?.006:b?.027:u?.097:.043)*l()**2,k=new ue(M*(u?1.95:1),M*(.15+l()*.32),M*(.34+l()*.47));b?k.set(M,8e-4+M*.034,M*.64):f?k.set(M*1.52,.0016,.0023):u?k.set(M*1.61,M*.12,M*.225):m?k.y*=.41:k.multiplyScalar(.72);const C=s.clone().add(new ue(jo(l)*.15,jo(l)*.115,jo(l)*.19)),_=i.clone().multiplyScalar(l()*.54),z=Math.min(9,1+.54*e.delta+(e.breakaway?.15*e.closing:0));_.addScaledVector(n,z*(l()-.49)),_.x+=jo(l)*z*.93,_.z+=jo(l)*z*.65,_.y+=.31+l()*(2.45+z*.43),v&&_.multiplyScalar(1.7);const A=v?.094+l()*.32:2.55+l()*2.46,D=Rc(C,_,A,c,v?.57:b?.53:.29);g.push({radius:k,chip:S,spark:v,optic:b,life:A,flights:D,spin:31*l()+8})}return g}function Ic(e,t){const o={cloud:{value:t},soot:{value:0}},s=new At({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:`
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
    `}),n=new Ht(new Ft,s,42);return n.frustumCulled=!1,n.visible=!1,n.name="Steam from radiator",n.renderOrder=2,e.add(n),n}class hr{constructor(t,o){this.world=o,this.parts=Ks(t,"chip",480),this.lenses=Ks(t,"glass",128),this.sparks=Ks(t,"spark",256),this.batches=[this.parts,this.lenses,this.sparks],this.map=cc(),this.steam=Ic(t,this.map),o.course?.stream&&(this.river=new Cc(t,this.map)),this.cache=new WeakMap,this.axis=new ue(1,0,0),this.speed=new ue,this.emission=new ue,this.slipstream=new ue,this.pose=new je}update(t,o,s=0){this.river?.update(t.excursion?.splashes,t.elapsed+s);const n=t.condition,i=this.parts,a=this.sparks,r=this.pose;this.steam.visible=!1;for(const v of this.batches)v.visible=!1,v.count=0;if(!n||!n.serial&&!n.radiator)return;const h=t.elapsed+s;for(const v of n.events){const w=h-v.at;if(w<0||w>5.02)continue;this.cache.has(v)||this.cache.set(v,Uc(v,t.track,this.world.ground));const S=this.cache.get(v);for(const M of S){if(w>=M.life)continue;const k=M.spark?a:M.optic?this.lenses:i;if(k.count===k.instanceMatrix.count)continue;const C=M.flights;let _=0;for(;_+1<C.length&&C[_+1].start<=w;)_++;const z=C[_],A=w-z.start;r.position.copy(z.p),z.rest||(r.position.addScaledVector(z.u,A),r.position.y-=wo*.5*A*A);const D=lt((M.life-w)*(M.spark?9:2),0,1);if(M.spark){this.speed.copy(z.u),this.speed.y-=wo*A;const P=(.0015+M.radius.x*.185)*D;r.scale.set(lt(this.speed.length()*.007,.013,.21)*D,P,P),r.quaternion.setFromUnitVectors(this.axis,this.speed.normalize())}else{const P=z.rest?0:w*M.spin;r.rotation.set(P*.712,M.spin+P,P*.428),r.scale.copy(M.radius).multiplyScalar(D),z.rest&&(r.position.y+=M.radius.y*.9-.0092),k.setColorAt(k.count,M.chip)}r.updateMatrix(),k.setMatrixAt(k.count++,r.matrix)}}for(const v of this.batches)v.count&&(v.visible=!0,v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0));const c=lt((n.temperature-114)/25,0,1)*lt(n.motor*1.7,0,1),l=_1(t,s)+c;if(l<.03)return;const f=this.steam;f.visible=!0,f.material.uniforms.soot.value=c;const d=C1(t.spec),u=n.rupture,m=u?lt(u.x,d.x-.28,d.x+.28):d.cap,p=Math.max(0,h-(u?.at??0)),g=Math.hypot(t.u,t.v),y=this.emission.set(m,d.vent,d.z);y.applyQuaternion(o.quaternion).add(o.position);const x=this.slipstream.set(-t.v,0,t.u).applyQuaternion(o.quaternion),b=r.matrix;for(let v=0;v<f.count;v++){const w=(v/f.count+p*.862)%1,S=.039+w*.264,M=w*w/(w+.088)*.76;r.position.copy(y).addScaledVector(x,M),r.position.x+=S*Math.sin(v*12.764+w*1.94),r.position.y+=w*(1.68+Math.sin(v)*.408)+w*w*.58,r.position.z+=S*Math.cos(v*10.4-1.42*w),b.identity().setPosition(r.position),b.elements[0]=.103+1.246*w+g*M*.13,b.elements[1]=.055*h+v*.048;const k=Math.max(0,1-w*(1+.075*g));b.elements[2]=w>p*.862?0:Math.min(.29,.384*l)*k*Math.min(1,11*w),f.setMatrixAt(v,b)}f.instanceMatrix.needsUpdate=!0}dispose(){for(const t of[...this.batches,this.steam])t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),t.dispose();this.river?.dispose(),this.map.dispose()}}function Vc(e,t,o=0){if(!Number.isFinite(t)||t>2.12||t<.65)return null;if(e){const n=Math.min(.325,.6-.153*t),i=t<=1.84?.887:Math.min(1,.887+.52*(t-1.84));return[n,i]}const s=Math.max(0,Math.min(.24,.493-.186*t+o*.33));return s>.03?[s,1]:null}function qo(e,t,o=0){if(e.scissorTest=!!t,!t)return;const s=Math.max(0,Math.floor(e.height*(t[0]-o))),n=Math.min(e.height,Math.ceil(e.height*(t[1]+o)));e.scissor.set(0,s,e.width,n-s)}function Ec(e,t,o,s){if(!s)return e.render(t,o);const{width:n,height:i}=e.domElement,a=e.getPixelRatio(),r=Math.floor(s[0]*i);e.setScissor(0,r/a,n/a,(Math.ceil(s[1]*i)-r)/a),e.setScissorTest(!0);try{e.render(t,o)}finally{e.setScissorTest(!1),e.setScissor(0,0,n/a,i/a)}}class qc extends ro{constructor(){super();const t=new ke;t.deleteAttribute("uv");const o=new kt({side:Kn}),s=new kt,n=new P1(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);const i=new et(t,o);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);const a=new Ht(t,s,6),r=new je;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),a.setMatrixAt(0,r.matrix),r.position.set(-5.607,-.754,-.758),r.rotation.set(0,.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),a.setMatrixAt(1,r.matrix),r.position.set(6.167,.857,7.803),r.rotation.set(0,.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),a.setMatrixAt(2,r.matrix),r.position.set(-2.017,.018,6.124),r.rotation.set(0,.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),a.setMatrixAt(3,r.matrix),r.position.set(2.291,-.756,-2.621),r.rotation.set(0,-.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),a.setMatrixAt(4,r.matrix),r.position.set(-2.193,-.369,-5.547),r.rotation.set(0,.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),a.setMatrixAt(5,r.matrix),this.add(a);const h=new et(t,lo(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const c=new et(t,lo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const l=new et(t,lo(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);const f=new et(t,lo(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const d=new et(t,lo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const u=new et(t,lo(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){const t=new Set;this.traverse(o=>{o.isMesh&&(t.add(o.geometry),t.add(o.material))});for(const o of t)o.dispose()}}function lo(e){return new xt({color:0,emissive:16777215,emissiveIntensity:e})}const{sin:Se,cos:Ee,PI:ia}=Math,js=2*ia,so=2694680,os=15984592,te=2236192,Nc=1977408,Oc=[11809569,9982499,12160323,3370360,6432807,2506341,5005117,12627342,3691602,8209968,6058627,3422274,6635858];function Wc(e,t,o){const s=ot(e),n=f=>f[Math.floor(s()*f.length)],i=s()<.42,a=t==="start"||t==="finish",r=a?13067545:n(Oc),h=n([4872818,3424600,3353644,5849390,5922138,2763052,2834514]),c=!o&&!a&&s()<.61,l=a?"peak":n(o?["wool","peak","wool","hood","peak","none"]:["peak","none","none","wool","none"]);return{lady:i,jacket:r,trousers:h,knit:c,role:t,marshal:a,headgear:l,length:n(i?[.94,.97,.925,.91]:[.964,.994,1.04,1.025,1.067]),size:i?.856+s()*.133:.955+s()*.223,hat:a?os:n([Nc,4929322,10629408,3620675,10054692,2564127]),accent:n([15062966,11808278,2309480,4794658,13732903]),face:n([16509400,15518633,16776440,14927797,16113612]),skin:n([11828569,14328956,14593164,14064500]),boots:n([so,4468768,1907481]),shade:.92+.11*s(),scarf:o&&s()<.6,belt:s()<.33,glasses:!o&&s()<.39,stache:!i&&s()<.53,hair:n([2627856,3351322,4796965,2104346]),pattern:c?n([1,1,1,3]):0,stripe:s()<.45||a,faceWide:.91+s()*.168,nose:.92+.15*s(),stance:s()}}const Po=[[0,0,0],[0,286,0],[0,557,23]];for(const e of[-1,1])Po.push([e*192,514,0],[e*192,212,0],[e*192,-52,0],[e*95,0,0],[e*95,-439,0],[e*95,-868,0]);Po.push([0,0,0]);class Gc{constructor(t){this.level=t,this.pos=[],this.index=[],this.col=[],this.uv=[],this.j=[],this.w=[],this.color=new ft}grid(t,o,s,n){const i=this.pos.length/3,a=Po[s];for(let r=0;r<=o;r++)for(let h=0;h<=t;h++){const[c,l,f,d,u=1,m=.982,p=.971,g=s,y=0]=n(h/t,r/o,h,r);this.pos.push((c+a[0])*.001,(l+a[1])*.001,(f+a[2])*.001);const x=this.color.setHex(d);if(this.col.push(x.r*u,x.g*u,x.b*u),this.uv.push(m,1-p),this.j.push(s,g,0,0),this.w.push(1-y,y,0,0),r<o&&h<t){const b=i+(t+1)*r+h,v=b+t+1;this.index.push(b,b+1,v,v,b+1,v+1)}}}loft(t,o,s,n=12,i=-1,a=0){const r=Math.max(5,Math.round(n*[.385,.64,1][this.level]));this.grid(r,s.length-1,t,(h,c,l,f)=>{const[d,u,m,p=0,g=0,y=1,x=o,b=t,v=0]=s[f],w=(h-.5)*js,S=a*(.46*Ee(4*w+f*.85)+.32*Se(w*7-f*.23)+.22*Ee(3*w-f*.98)),M=S*Math.min(u,m,16)/16,k=y*(1+S*.025);return[g+Se(w)*(u+M),d+M*.69,p+Ee(w)*(m+M),x,k,i<0?.982:i*.25+.008+.223*h,i<0?.971:.755+.183*(1-c),b,v]})}oval(t,o,s,n,i,a,r,h,c=10){const l=[],f=this.level===2?7:4;for(let d=0;d<=f;d++){const u=ia*(d/f-.5);l.push([n+r*Se(u),a*Ee(u),h*Ee(u),i,s,.79+.21*Se(u)])}this.loft(t,o,l,c)}panel(t,o,s,n,i,a,r=1){this.grid(1,1,t,(h,c)=>[...c?h?a:i:h?n:s,o,r])}finish(){const t=new It,o=(s,n,i)=>t.setAttribute(s,new wt(n,i));return o("position",this.pos,3),o("color",this.col,3),o("uv",this.uv,2),t.setAttribute("skinIndex",new A1(this.j,4)),o("skinWeight",this.w,4),t.setIndex(this.index),t.computeVertexNormals(),t}}function $c(e,t,o){const{lady:s,hat:n,hair:i,headgear:a}=t,r=[10,20,40][e.level],h=[8,16,24][e.level],c=a!=="none",l=238;if(e.grid(r,h,2,(m,p,g,y)=>{const x=(m-.5)*js,b=o[Number(s)*3920+y*(48/h)*80+g%r*(80/r)]/1.86,v=267*p,w=-41*at((v-188)*.014),S=1+.075*Se(p*ia*2),M=b*Se(x)*t.faceWide*S,k=b*Ee(x)*(Math.abs(x)<.35?t.nose:1)+w,C=.51+.49*at((v-32)/52),_=c?1-.53*at((v-124)/57):1;return[M,v,k,t.face,t.shade*_*C,.007+.986*m,(384*Number(s)+1+382*(1-p))/1024]}),t.stache&&e.level>0)for(const m of[-1,1])e.oval(2,i,17*m,93,99*t.nose,21,6,6),e.oval(2,i,32*m,89,95*t.nose,9,7,5);if(t.glasses&&e.level){for(const m of[-1,1])e.oval(2,1513241,38*m,146,91*t.nose,36,22,10),e.oval(2,4215388,38*m,149,95*t.nose,33,16,9),e.oval(2,so,70*m,147,47,5,4,36);e.oval(2,so,0,149,103,10,3.8,4)}if(s&&a!=="hood"&&(e.oval(2,i,0,137,-91,71,81,62,12),e.level>0&&e.oval(2,i,0,80,-107,45,77,39,12)),a==="none")return;const f=a==="wool",d=a==="hood",u=d?t.jacket:n;d&&e.loft(2,u,[[-26,130,103,-42],[46,115,96,-45],[164,103,93,-49],[222,94,83,-49],[260,67,70,-40],[279,4,4,-35]],19,0,3.1),e.loft(2,u,[[169,84,104,-9,0,.5],[172,101,119,-8,0,.64],[185,102,121,-8],[f?202:193,101,120,-8,0,.87],[204,97,115,-8,0,.63],[l,86,103,-11],[265,59,80,-19],[f?283:274,4,3,-23]],20,f?1:0,1.5),f&&t.stripe&&e.loft(2,t.accent,[[188,104,123,-8],[197,103,123,-8]],18),f||e.grid(e.level?16:6,2,2,(m,p)=>{const g=(m-.5)*2.65;return[(100+11*p)*Se(g),178-24*Se(g)**2-7*p,(102+56*p)*Ee(g)-8,u,.61+.39*p]})}function Yc(e,t){const{jacket:o,knit:s,accent:n,pattern:i,marshal:a}=t,r=t.size,h=s?167:177,c=t.lady?1.072:1,l=a?os:o,f=[[-7,121,84,1,0,.27],[-6,h+24,143,0,0,.49],[4,h+25,144,0,0,.75],[12,h+25,146,0,0,.74],[16,h+25,146,2,0,.5],[21,h+27,147,4],[38,h+26,149,5,0,.83],[56,h+16,137,3,0,.76],[79,h+18,146,3,0,.94,o,1,.04],[104,h+8,137,1,0,.72,o,1,.08],[122,h+9,137,1,0,.91,o,1,.11],[151,h+2,127,0,0,.95,o,1,.23],[224,h-2,130,0,0,1,o,1,.51],[302,h+10,134,3,0,.83,o,1,.84],[328,h+15,141*c,5,0,.92,o,1,.96],[380,194,139*c,7,0,1,o,1,1],[408,199,136*c,3,0,.92,l,1,1],[454,211,124,-1,0,.96,l,1,1],[478,215,119,-4,0,1,o,1,1],[512,196,105,-6,0,1,o,1,1],[539,159,93,-9,0,.95,o,1,1],[570,104,79,-5,0,.62,o,1,1],[575,71,68,-3,0,.46,o,1,1]].map(([m,p,g,...y])=>[m,p*r,g*Math.sqrt(r),...y]),d=r**.67;e.loft(0,t.trousers,[[-103,46*d,59*d,-18,0,.24],[-93,106*d,89*d,-12,0,.33],[-69,153*d,115*d,-11,0,.48],[-33,174*d,123*d,-9,0,.56],[19,177*d,123*d,-12,0,.41],[72,158*d,115*d,-8,0,.32],[84,71*d,58*d,-7,0,.21]],18,2,4.7),e.loft(0,o,f,22,i,s?3.7:6.3),e.loft(1,t.skin,[[237,70,69,-4,0,.48],[275,58,66,2,0,.61],[340,57,58,9,0,.67]],14);const u=t.scarf?n:s?o:t.hat;if(e.loft(1,u,[[234,98,93,13,0,.4],[245,106,99,16,0,.7],[258,101,94,18],[268,99,96,18,0,.67],[277,99,89,21],[t.scarf?314:284,89,83,18],[t.scarf?317:287,64,62,18,0,.44]],18,1,4.2),e.level>0&&!s){e.grid(3,f.length-2,0,(m,p,g,y)=>{const[x,,b,v,,w=1,,S,M]=f[y+1];return[(m-.5)*18,x,v+b+6-3*Math.abs(m-.5),g===1?so:n,w*.9,.982,.971,S,M]});for(const m of[-1,1]){const p=m*93*r;e.panel(1,l,[p-47,99,121],[p+47,99,121],[p-47,134,124],[p+47,134,124],.68),e.panel(1,o,[p-52,109,122],[p+52,109,122],[p-52,144,122],[p+52,144,122],1.03),e.level>1&&e.oval(1,so,p,117,131,5,5,4,7),Xc(t)&&e.panel(1,so,[4*m,10,159],[25*m,10,159],[95*m,268,98],[77*m,269,101],.68)}}}function Xc(e){return e.role==="camera"||e.belt}function Hc(e,t,o,s){const n=t.jacket,i=t.knit?54:63,a=Math.sqrt(t.size)*(t.knit?.84:.915),r=t.stripe?os:n,h=[[-582,32,31,0,0,.45,t.hat,s+1,1],[-567,46,43,0,0,.79,t.hat,s+1,1],[-529,45,46,0,0,.8,t.hat,s+1,1],[-524,55,54,0,0,.48,n,s+1,1],[-499,i,61,0,0,.91,n,s+1,1],[-471,i-4,56,0,0,.74,n,s+1,1],[-443,i+4,65,0,0,.96,n,s+1,1],[-381,i+9,68,0,0,.96,n,s+1,1],[-340,i+5,64,0,0,.87,n,s+1,.89],[-314,i+4,61,-6,0,.73,n,s+1,.69],[-301,i+6,68,-10,0,.89,n,s+1,.48],[-283,i-1,65,-5,0,.7,n,s+1,.22],[-253,i+8,69,-1,0,.95,n,s+1,.05],[-176,i+14,73],[-138,i+15,71,0,0,.8,r],[-106,i+20,77,0,0,.96,r],[-96,i+17,74],[-68,i+17,84],[-29,i+15,80],[4,i+11,76],[28,i-4,63],[41,39,39],[51,0,0]].map(([f,d,u,m=0,p=0,...g])=>[f,d*a,u*a,m,p+o*at((f+290)/240)*4,...g]);e.loft(s,n,h,14,t.pattern,5.1);const c=s+2,l=t.scarf?t.boots:t.skin;if(e.loft(c,l,[[-133,11,15,12],[-108,25,36,9],[-78,26,43,5],[-43,24,44,5],[-10,27,34],[13,28,30]],12),e.oval(c,l,-24*o,-61,34,15,41,21,8),e.level===2)for(let f=0;f<4;f++)e.oval(c,l,-11*o,-114+Math.abs(f-2)*5,(f-1.5)*18,14,39,10.6,7);else e.oval(c,l,-11*o,-112,2,18,37,35,7)}function Kc(e,t,o,s){const n=t.trousers,i=s+1,a=t.size**.67,r=[[-839,55,62,5,0,.35,n,i,1],[-833,69,82,5,0,.74,n,i,1],[-811,65,80,2,0,.96,n,i,1],[-788,58,72,2,0,.59,n,i,1],[-778,63,76,0,0,.88,n,i,1],[-745,58,69,-1,0,.92,n,i,1],[-673,61,72,-5,0,.94,n,i,1],[-564,69,82,-13,0,.91,n,i,1],[-501,69,79,-4,0,.82,n,i,1],[-474,68,71,2,0,.65,n,i,.82],[-454,71,78,6,0,1,n,i,.68],[-437,70,79,9,0,.96,n,i,.5],[-420,76,78,6,0,.71,n,i,.27],[-397,72,83,4,0,.85,n,i,.1],[-343,75,84,8],[-264,86,99,10],[-156,96,116,7],[-92,99,129,-1,0,.61,n,0,.16],[-42,100,124,-4,0,.4,n,0,.52],[16,97,111,-6,0,.38,n,0,.82],[42,78,88,-8,0,.2,n,0,1]].map(([c,l,f,d=0,u=0,...m])=>[c,l*a,f*a,d,u-o*at((c+211)/160)*17,...m]);e.loft(s,n,r,15,2,5.6);const h=t.boots;if(e.loft(s+2,h,[[-87,1,1,66,0,.11,te],[-85,52,124,61,0,.28,te],[-80,57,139,66,0,.54,te],[-64,58,141,66,0,.69,te],[-59,57,141,66,0,.75,t.knit?os:h],[-54,56,138,64],[-36,55,137,65],[-21,52,123,53],[-13,50,82,12],[32,51,69,0],[84,50,63,-4]],16),e.level===2)for(let c=0;c<4;c++)e.oval(s+2,6575686,0,-12+c*7,136-c*17,37-c*2.7,3.7,6,7)}function Zc(e,t){if(t.role==="camera"){e.loft(15,te,[[-47,1,1],[-45,88,41],[-38,88,43,0,0,.9,9670792],[-33,88,43],[34,88,43],[37,88,43,0,0,.9,12303276],[46,86,42,0,0,.7,12039599],[47,0,0]],14),e.oval(15,te,0,46,-7,31,16,24,8);const o=[[27,32,te],[39,36,te],[51,36,10919300],[55,38,te],[86,38,te],[91,41,4208694],[102,41,te],[105,35,te],[101,32,4084579],[103,0,791585]];e.grid(e.level===2?18:10,o.length-1,15,(s,n,i,a)=>{const[r,h,c]=o[a];return[Ee(s*js)*h,Se(s*js)*h,r,c]})}t.marshal&&(e.panel(15,so,[-94,-117,0],[94,-117,0],[-94,117,0],[94,117,0]),e.panel(15,os,[-84,-109,-3],[84,-109,-3],[-84,102,-3],[84,102,-3]),e.panel(15,9208438,[-40,89,-6],[40,89,-6],[-40,119,-6],[40,119,-6]),e.panel(15,13216377,[-79,-3,2],[79,-3,2],[-79,9,2],[79,9,2]))}function Qc(e,t,o){const s=new Gc(o);Yc(s,e),$c(s,e,t);for(const n of[-1,1]){const i=n<0?3:9;Hc(s,e,n,i),Kc(s,e,n,i+3)}return Zc(s,e),s.finish()}const Dt=K,Ao=Mt,{sin:jt,cos:oe,atan2:Bn,abs:Jc,sqrt:tl}=Math,el=(e,t)=>Bn(jt(t-e),oe(t-e)),ol=new Ws(0,0,0,"YXZ");new Dt;const dr=new Dt,Ot=new Dt,fo=new Dt,as=new Dt,ko=new Dt,Zs=new Dt,Qs=new Dt,Ke=new Dt,Fo=new Dt,Js=new Dt,le=new Dt,Oe=new Ao,to=new Ao,Un=new Ao,Aa=new Ao,Da=new Dt,Ta=new Dt,Fs=new Dt,Lo=new Dt,ja=new Dt;new Ao;const sl=e=>new Dt(...Po[e]).multiplyScalar(.001),Ls=Po.map((e,t)=>sl(t)),nl=Ls.map(e=>new Ao().makeTranslation(-e.x,-e.y,-e.z));function al(){return new D1(Po.map(()=>new T1),nl)}function Rs(e,t,o,s){o.setPosition(s),e.bones[t].matrixWorld.copy(o)}function zo(e,t,o,s,n,i,a){Oe.makeRotationFromEuler(ol.set(s,n,i)),Oe.scale(dr.setScalar(a)),Rs(e,t,Oe,o)}function Bs(e,t,o,s,n,i,a){Ot.subVectors(o,s);const r=Ot.length();Ot.normalize(),as.set(oe(a),0,-jt(a)),fo.crossVectors(as,Ot),fo.lengthSq()<.001&&fo.set(jt(a),0,oe(a)),fo.normalize(),as.crossVectors(Ot,fo).normalize(),Oe.makeBasis(as,Ot,fo),Oe.scale(dr.set(n,r/i,n)),Rs(e,t,Oe,o)}function ur(e,t,o,s,n){Ot.subVectors(t,e);const i=Ot.length();Ot.normalize();const a=(o*o-s*s+i*i)/Math.max(.001,2*i);ko.addScaledVector(Ot,-ko.dot(Ot)).normalize(),n.copy(e).addScaledVector(Ot,a).addScaledVector(ko,tl(Math.max(2e-5,o*o-a*a)))}const is=[[.384,0,-.17],[.178,0,0],[-.031,0,0],[-.24,.006,.09],[-.436,.071,.51],[-.541,.182,1.04],[-.497,.306,1.29],[-.306,.327,1.21],[-.093,.246,.94],[.143,.156,.53],[.325,.113,.11],[.414,.062,-.14]],Fa=[0,0,0];function il(e){const t=e*12,o=Math.floor(t),s=t-o;for(let n=0;n<3;n++){const i=is[(o+11)%12][n],a=is[o][n],r=is[(o+1)%12][n],h=is[(o+2)%12][n];Fa[n]=a+.5*s*(r-i+s*(2*i-5*a+4*r-h+s*(3*(a-r)+h-i)))}return Fa}function rl(e,t,o,s,n,i,a,r,h,c){const l=oe(a),f=jt(a),d=s.marshal?.114:.096+.031*s.stance,u=.042+.068*s.stance;for(const m of[-1,1]){const p=m<0?6:12,g=(i+(m===1?.5:0))%1,[y,x,b]=il(g),v=o*m*tt(d,.082,n),w=o*tt(-u*m,y,n);Ke.set(t.x+v*l+w*f,0,t.z-v*f+w*l);const S=c?h(Ke.x,Ke.z):t.y;Ke.y=S+o*(.084+n*x),Qs.copy(Ls[p]).applyMatrix4(e.bones[0].matrixWorld),ko.set(f+.117*m*l,0,l-.117*m*f),ur(Qs,Ke,.439*o,.429*o,Zs),Bs(e,p,Qs,Zs,o,.439,a),Bs(e,p+1,Zs,Ke,o,.429,a);const M=at(r.sx*f+r.sz*l,-.5,.5);zo(e,p+2,Ke,b*n-M*(1-n),a+.143*m*(1-n),at(r.sx*l-r.sz*f,-.42,.42)*(1-n),o)}}function cl(e,t,o,s,n,i,a,r,h,c,l){const f=t.role==="camera",d=s.marshal,u=oe(h),m=jt(h);(f||d)&&(Fs.set(-.03,.024,.185).applyMatrix4(to),f?(Lo.set(-.032,.121,.189).applyMatrix4(Un),Lo.lerp(Fs,1-l),Oe.copy(Un),Rs(e,15,Oe,Lo)):(Lo.set(.192,.031,.247).applyMatrix4(to),zo(e,15,Lo,.61,h-.234,.074,c)));for(const p of[-1,1]){const g=p<0?3:9,y=p*jt(i*rt-.078),x=f||d&&p>0,b=a*(t.role==="wave"&&p>0||t.role==="start"&&p<0?1:0),v=$(.03,.78,b);Fo.set(.179*p*s.size,.202+.042*v,.006+.027*l*Number(f)).applyMatrix4(to);const w=s.belt&&p===1&&!d&&!f,S=.026*jt(r*1.12+t.seed);if(x)f?le.set(p*.091,-.07,.004).applyMatrix4(e.bones[15].matrixWorld):le.set(.073,-.098,-.041).applyMatrix4(e.bones[15].matrixWorld);else{const k=jt(r*5.96+t.step*11),C=w?.148:.232*s.size+.012*s.stance,_=w?-.094:-.327+S*.37,z=w?.149:.114+S;le.set(p*tt(C,.418+.102*k,v),tt(_,.696+.018*oe(r*6.23),v),tt(z,.153+.057*oe(r*5.89),v)).applyMatrix4(to)}ja.set(p*(.154+.042*oe(i*rt)),.095+.185*y,.258+.255*y).applyMatrix4(to),x||le.lerp(ja,n),Ot.subVectors(le,Fo),Ot.length()>.557*c&&le.copy(Fo).addScaledVector(Ot.normalize(),.557*c);const M=p*(.32+.63*v+.23*n);f?ko.set(u*p*.73+m*.45,-1.21,-m*p*.73+u*.45):ko.set(u*M-m,-.62-v-.282*n,-m*M-u),ur(Fo,le,.302*c,.264*c,Js),Bs(e,g,Fo,Js,c,.302,h),Bs(e,g+1,Js,le,c,.264,h),x?zo(e,g+2,le,f?-2.74:-2.1,h+p*.24,-p*.13,c):(Aa.copy(e.bones[g+1].matrixWorld),Rs(e,g+2,Aa,le))}}function ll(e,t,o,s,n,i,a,r,h){const c=i.x-o.x,l=i.z-o.z,f=Math.hypot(c,l),d=t.step*rt,u=$(.16,3.8,o.speed),m=(t.step+o.walked/2.5)%1,p=1-$(24,78,f),g=jt(a*.76+d),y=o.look??el(o.yaw,Bn(c,l)),x=o.yaw+at(y,-.64,.64)*p*(1-u),b=s.length,v=(.018*g+.014*oe(d))*(1-u)-.021*u*oe(m*rt),w=u*(.055+.036*jt(2*m*rt-.25)),M=(h?r(o.x,o.z):o.y)+b*(.929-w+.005*jt(1.7*a+d));Ta.set(o.x+oe(x)*v,M,o.z-jt(x)*v);const k=x-.135*u*jt(m*rt);zo(e,0,Ta,.063*u,k,-.024*g,b);const C=x+.168*u*jt(m*rt)+.039*g,_=.035+.018*g+.276*u;Da.set(0,.286,0).applyMatrix4(e.bones[0].matrixWorld),zo(e,1,Da,_,C,.02*oe(d)-.055*u*jt(rt*m),b),to.copy(e.bones[1].matrixWorld);const z=x+at(y+o.yaw-x,-1.08,1.08)*p*(1-.83*u)+.047*g,A=at(Bn(M+b*.7-i.y-.81,f),-.31,.5),D=$(3.2,9,f)*(1-$(45,76,f))*(1-u)*(1-$(.94,1.43,Jc(y)));Fs.subVectors(Ls[2],Ls[1]).applyMatrix4(to),zo(e,2,Fs,.024+A*p+.026*jt(a*2.32+d)+.082*u,z,.033*g,b),Un.copy(e.bones[2].matrixWorld);const P=(1-u)*(1-$(12,48,f))*$(-.54,.26,jt(a*1.35+d)+.54);rl(e,o,b,s,u,m,x,n.nodes[o.node],r,h),cl(e,t,o,s,u,m,P,a,x,b,D)}let tn;async function fl(){return tn||(tn=new Uint8Array(await Xe("/people/profiles.bin","Missing spectator profiles"))),tn}function hl(e,t){const o=De(64,64,i=>{const a=i.createRadialGradient(32,32,1,32,32,32);a.addColorStop(0,"rgba(9,7,5,.79)"),a.addColorStop(.36,"rgba(10,9,7,.42)"),a.addColorStop(1,"rgba(13,10,7,0)"),i.fillStyle=a,i.fillRect(0,0,64,64)},!1),s=new se({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),n=new Ht(new Ft(1,1).rotateX(-Math.PI*.5),s,t*3);return n.frustumCulled=!1,n.instanceMatrix.setUsage(ne),e.group.add(n),n}function dl(e,t){const o=e.course.crowd,s=e.course.ground;if(!o.people.length)return;const n=new no(e.loader).load("/people/terrace.webp");n.colorSpace=Kt,n.anisotropy=4;const i=new kt({map:n,side:it,roughness:.846,vertexColors:!0});i.onBeforeCompile=m=>dt(m,e,.85),i.customProgramCacheKey=()=>"rally spectators";const a=new Map,r=j1(o),h=hl(e,o.people.length),c=o.people.map(m=>{const p=m.role==="wave"?"watch":m.role,g=p==="watch"?m.id%14:p==="camera"?m.group%6:m.id%3,y=p+g;if(!a.has(y)){const M=Wc(m.seed,p,e.forest||e.alpine);a.set(y,{style:M,levels:[0,1,2].map(k=>Qc(M,t,k))})}const{style:x,levels:b}=a.get(y),v={...x,stance:m.step,length:x.length*(.969+.062*(m.pace-4.29)/1.44)},w=new F1(b[0],i),S=al();return w.bindMode=L1,w.bind(S,new Mt),w.name="Roadside "+m.role,w.boundingSphere=new ts(new K,1.44),w.matrixAutoUpdate=!1,w.castShadow=w.receiveShadow=!0,w.layers.enable(es),w.visible=!1,e.group.add(w),{p:m,mesh:w,rig:S,kit:v,levels:b}}),l=new K(0,1,0),f=new K,d=new je;function u(m,p,g,y,x){d.quaternion.setFromUnitVectors(l,f),d.rotateY(x),d.position.set(m,s(m,p)+.024,p),d.scale.set(g,1,y),d.updateMatrix(),h.setMatrixAt(h.count++,d.matrix)}e.moveCrowd=(m,p,g,y)=>{const x=g.audience||r,b=g.rainClock??g.time??0,{distance:v}=Qn(y),w=v==="low"||v==="minimum",S=w?98:v==="medium"?136:172,M=m.position,k=p.position;h.count=0;for(const{p:C,mesh:_,kit:z,rig:A,levels:D}of c){const P=x[C.id];_.boundingSphere.center.set(P.x,P.y+.91,P.z);const j=_.boundingSphere.center.distanceToSquared(M);if(_.visible=j<S*S&&(P.x-k.x)**2+(P.z-k.z)**2>(R1-.26)**2,!_.visible)continue;const T=o.groups[C.group],L=T.nodes[P.node],F=j<576,R=F&&!w?2:j<2916?1:0;if(_.geometry=D[R],ll(A,C,P,z,T,k,b,s,F),!(j>3969)&&(f.set(-L.sx,1,-L.sz).normalize(),u(P.x,P.z,1.08,.81,P.yaw),F))for(const U of[8,14]){const B=A.bones[U].matrixWorld.elements,V=B[12],I=B[14];B[13]-s(V,I)<.164&&u(V+B[8]*.047,I+B[10]*.047,.31,.565,P.yaw)}}h.visible=h.count>0,h.visible&&(h.instanceMatrix.needsUpdate=!0)},e.disposeCrowd=m=>{for(const{rig:p}of c)p.dispose();for(const{levels:p}of a.values())for(const g of p)g&&m.add(g)}}function La(e=!1){const t=[],o=[],s=[],n=[];function i(r,h,c,l,f=-2,d=0){const u=J(l);t.push(r,h,c),o.push(u.r,u.g,u.b),s.push(f,d)}if(e)for(let r=0;r<2;r++){const h=t.length/3;for(const c of[-1,1])i(.129*c*r,.02,.129*c*(1-r),4344085),i(.19*c*r,.773,.19*c*(1-r),7897906);n.push(h,h+1,h+3,h+3,h+2,h)}else{for(let h=0;h<3;h++){const c=rt*h/3,l=t.length/3;i(.014*Math.cos(c),-.05,.014*Math.sin(c),5589034),i(.008*Math.cos(c),.84,.008*Math.sin(c),9209909);const f=(l+2)%6;n.push(l,l+1,f,f,l+1,f+1)}for(let h=0;h<8;h++){const c=.163+h*.089,l=2.38*h,f=Math.sin(l),d=Math.cos(l),u=.32-.097*Math.abs(h-3.63)*.35,m=t.length/3,p=h<3?6447400:h<6?5530922:7897906;i(.033*f-.119*d,c+.021,.033*d+.119*f,4344085,-5,-1),i(.033*f+.119*d,c+.021,.033*d-.119*f,5329692,-3,-1),i(.56*u*f-.136*d,c+.031,.56*u*d+.136*f,p,-5,0),i(.56*u*f+.136*d,c+.035,.56*u*d-.136*f,p,-3,0),i(u*f,c-.077,u*d,9209646,-4,1),i(.49*u*f,c+.094,.49*u*d,8223021,-4,0),i(0,c,0,5067811,-4,-1),n.push(m+6,m,m+5,m+5,m,m+2,m+5,m+2,m+4,m+6,m+5,m+1,m+1,m+5,m+3,m+3,m+5,m+4)}for(const[h,c,l]of[[-.012,.811,0],[.012,.811,0],[-.016,.874,.04],[.016,.874,.04],[-.023,.88,.107],[.023,.88,.107]])i(h,c,l,8483884);const r=t.length/3-6;n.push(r,r+1,r+2,r+2,r+1,r+3,r+2,r+3,r+4,r+4,r+3,r+5)}const a=t.length/3;for(const r of[-1,1])for(const h of[-1,1])i(.178*h,.87+.097*r,.11+.057*r,16763668,h,r);return n.push(a,a+1,a+2,a+2,a+1,a+3),ut(t,n,o,s)}function ul(e){const t=new xt({vertexColors:!0,side:it});return t.onBeforeCompile=o=>{dt(o,e),Ut(o,e,.57),o.uniforms.cropClock=e.lampUniforms.rainClock,o.vertexShader=`uniform float cropClock; varying vec2 blossom; varying float late;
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
      `)},t}const pr=[[881,1085,-1,36],[1124,1326,1,29],[1459,1644,-1,49],[2368,2477,1,27]],pl=`
  float radius=sqrt(stemCover);
  if(blossom.x> -1.5){
    transformed.y=.87+(transformed.y-.87)*radius;
  }
  transformed.xz*=radius;
  transformed.y*=.87+.13*stemCover;
`;function ml(e,t){return pr.some(([o,s,n,i])=>e>o&&e<s&&t*n>5.63&&t*n<i+2)}function gl(e){const t=ot(555419),o=Ho(e,La(),ul(e),165,32,{cast:!0,taper:pl}),s=e.sunflowers={count:0,clearance:1/0};for(const[n,i,a,r]of pr)for(let h=0;h<r/.7;h++){const c=(6.15+h*.7)*a;for(let l=n+t()*.4;l<i;){const f=e.track.sample(l);if(l+=.46/Math.max(.35,1-c*f.curvature),t()<.14)continue;const{x:d,z:u}=X(f,c+.1*(t()-.5),0,.13*(t()-.5)),m=W(.138*d,.132*u);if(m<.22||h*.7>r-6+2.6*m)continue;const p=e.nearest(d,u);if(p.d<5.96||p.lateral*a<0||Math.abs(p.s-f.s)>15)continue;const g=e.ground(d,u),y=1.135+.62*m+.46*t(),x=.78+.42*t(),b=J(16774094,.64+.48*t());o.add(d,g-.043,u,0,-.671+(t()-.5)*1.23,0,x,y,x,b)&&(s.count++,s.clearance=Math.min(p.d,s.clearance))}}o.finish(La(!0))}function xl(){const o=ot(751),s=new Uint8Array(512*256*4);for(let i=0;i<435;i++){const a=444*o()+34,r=256*(.18+.65*(o()+o())*.5),h=12+19*o(),c=o()*rt,l=(.55+.45*o())*(.6+.58*i/435)*(.5+r/256);for(let f=-Math.ceil(h);f<=h;f++)for(let d=-Math.ceil(h);d<=h;d++){const u=Math.floor(a+d),m=Math.floor(r+f),p=Math.atan2(f,d)+c,g=Math.hypot(d,f)/h,y=Math.cos(5*p),x=.755+.14*y+.063*Math.cos(2*p)+.034*Math.cos(28*p);if(g>x)continue;const b=y>.976&&g<x*.92,v=l*(.6+.32*g+(b?.34:0)+.17*o()+.15*y),w=(m*512+u)*4;s[w]=Math.min(255,158*v),s[w+1]=Math.min(255,182*v),s[w+2]=Math.min(255,66*v),s[w+3]=255}}const n=new ve(s,512,256);return n.colorSpace=Kt,n.generateMipmaps=!0,n.minFilter=be,n.magFilter=Gt,n.needsUpdate=!0,n}function Ra(e,t,o,s,n,i,a,r){const h=e.pos.length,c=h/3;for(const[l,f]of[[-1,0],[1,0],[-1,1],[1,1]]){const d=o.clone().addScaledVector(s,n*.5*l);d.y+=f*i,d.x-=s.z*a*f,d.z+=s.x*a*f,e.pos.push(d.x,d.y,d.z);const u=f?1.62:.77;e.col.push(u*r.r,u*r.g,u*r.b),e.uv.push((l+1)*.5,f)}e.idx.push(c,c+1,c+2,c+2,c+1,c+3),Ye(e,t,h,e.pos.length)}const Ze=(e,t)=>e.clone().setY(e.y+t);function vl(e,t,o,s){const{p:n,side:i,width:a,rows:r,begin:h,pitch:c,sections:l}=o,f=e.details,d={pos:[],idx:[],col:[],uv:[]},u=n.heading,m=new K(Math.cos(u)*i,0,Math.sin(u)*i),p=new K(-m.z,0,m.x);for(let y=0;y<r;y++){const x=y*c-a*.5;let b=null;const v=h+1.24*s(),w=y%7===5;for(let S=0;S<=l;S++){const M=X(n,(v+4.3*S)*i,0,x);if(M.y=e.ground(M.x,M.z),b){const k=e.course.panel(b,M,1.51,25+8*s(),783);e.vines.pieces.push(k),f.active=k;const C=(_,z)=>{const A=Ze(_,1.61+.28*s()).addScaledVector(p,.13*s()-.065);f.beam(Ze(_,-.18),A,z,z,J(12032886,.63+.44*s()))};C(b,S===1?.108:.079),S===l&&C(M,.108);for(const _ of[.72,1.3])f.beam(Ze(b,_),Ze(M,_),.017,.017,6574656);for(let _=0;_<4;_++){if(s()<(w?.19:.035))continue;const z=b.clone().lerp(M,(_+.44+s()*.26)*.25),A=Ze(z,.75).addScaledVector(p,.37*s()-.19);f.beam(Ze(z,-.011),A,.055,.051,4730908);const D=W(z.x*.114,z.z*.089),P=J(D<.29?13952683:D<.56?16777192:16769944,.87+.68*s()),j=(w?1.21:1.55)*(.79+.44*s()),T=Ze(A,-.491);for(const L of[-1,1])Ra(d,k,T.clone().addScaledVector(p,L*.264),m,1.68,j,L*(.17+.28*s()),P);Ra(d,k,T,p,1.53,j*.96,.26*(s()-.5),P)}f.active=null}b=M}}const g=new et(ut(d.pos,d.idx,d.col,d.uv),t);g.name="Vineyard • "+n.s,g.castShadow=g.receiveShadow=g.userData.obstacle=!0,g.layers.enable(gt),$e(g,d),e.put(g,397,!1,92)}function bl(e){const t=ot(18342),o=new xt({vertexColors:!0,map:xl(),alphaTest:.32,side:it});o.onBeforeCompile=n=>{dt(n,e),Ut(n,e,.57)},o.customProgramCacheKey=()=>"vineyard";const s=[[1910,1,39,13,9],[2096,-1,35,8.6,8],[2104,1,32,8.1,10]].map(([n,i,a,r,h])=>{const c=e.track.sample(n),l=2.69;return{p:c,side:i,rows:a,pitch:l,width:l*(a-1),begin:r,sections:h,u:Math.cos(c.heading),v:Math.sin(c.heading)}});e.vines={pieces:[],inside(n,i,a=0){return s.some(({p:r,side:h,width:c,begin:l,sections:f,u:d,v:u})=>{const m=n-r.x,p=i-r.z;if(Math.abs(m*u-p*d)>c*.5+a+.64)return!1;const g=h*(m*d+p*u);return g>=l-a&&g<=l+f*4.3+.66+a})}};for(const n of s)vl(e,o,n,t)}function yl(e){const t=new At({fog:!0,uniforms:{...B1.clone(U1.fog),ripples:{value:io(e)},windTime:e.lampUniforms?.rainClock||{value:0},sunRay:{value:new K(...Gs(e.track)).normalize()}},vertexShader:`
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
      }`}),o=new Ft(8600,8700).rotateX(-Math.PI/2).translate(0,e.waterLevel,-1675);o.computeBoundingSphere();const s=new et(o,t);s.layers.enable(gt),s.name="Laguna Razim",e.put(s,4700,!0)}function re(e,t,o=310){const s=[],n=[],i=[],a=[],r=[],h=ot(o),c=(p,g,y)=>X(e.track.sample(p),g,y),l=(p,g,y,x)=>{const b=s.length/3;return s.push(p.x,p.y,p.z),i.push(g,y),a.push(x.r,x.g,x.b),b};function f(p,g,y,x,b=1,v=3.6,w=16777215){const S=[p,g,y,x].map(T=>T.isVector3?T:c(...T)),[M,k,C,_]=S,z=h(),A=h(),D=(M.distanceTo(k)+_.distanceTo(C))*.5/v,P=(M.distanceTo(_)+k.distanceTo(C))*.5/v,j=s.length/3;for(const[T,L]of S.entries()){const F=typeof b=="number"?b:b[T];l(L,z+(T===1||T===2?D:0),A+(T>1?P:0),J(w,F))}n.push(j,j+1,j+2,j,j+2,j+3)}function d(p,g,y=1,x=3.6,b=16777215,v){const w=s.length;f(...p,y,x,b),f(...g.slice().reverse(),y,x,b);for(let S=0;S<4;S++){const M=(S+1)%4;f(p[M],p[S],g[S],g[M],y,x,b)}v&&Ye({parts:r},v,w,s.length)}function u(p,g,y,x,b,v,w,S,M,k){const C=_=>[[_,y,b],[_,x,b],[_,x,v],[_,y,v]];d(C(p),C(g),w,S,M,k)}function m(p,g=221,y=!0){if(!s.length)return;const x=new et(ut(s,n,a,i),p);return r.length&&$e(x,{parts:r}),x.name=t,x.castShadow=x.receiveShadow=x.userData.obstacle=y,x.layers.enable(gt),x.layers.enable(es),e.put(x,g,!1,165),x}return{P:c,vertex:l,quad:f,block:d,slab:u,ix:n,finish:m}}const wl={concrete_layers:"/ground/concrete_layers_diff.webp",old_stone_wall:"/ground/old_stone_wall_diff.webp",marble_cliff_06:"/ground/marble_cliff_06_diff.webp"};function _o(e,t="concrete_layers"){const o=new kt({side:it,roughness:.88,vertexColors:!0,map:e.texture(wl[t]),normalMap:e.texture("/ground/concrete_layers_nor_gl.webp",!0),normalScale:new mt(.65,.65)});return o.onBeforeCompile=s=>{dt(s,e,1.3),Ut(s,e,.61)},o}function Ml(e){const[t,o]=e.track.bridge,s=.5*(t+o),{track:n,details:i}=e,a=n.width*.5+1.19,r=ot(7429),h=re(e,"Bicaz • river arch"),c=re(e,"Bicaz • bridge parapets"),l=_o(e),f=_o(e,"old_stone_wall"),d=a+.427;Gi(e,d,a-.875,.147,.45);const u=(p,g,y=0)=>[s-.758*p+(6.96+y)*Math.sin(g),p,-2.81+(2.19+y)*Math.cos(g)],m=(p,g,y)=>[u(p,g,.01),u(p,y,.01),u(p,y,.378),u(p,g,.378)];for(let p=0;p<31;p++){const g=Math.PI*(p/31-.5),y=Math.PI*((p+1)/31-.5);h.quad(u(-d,g),u(d,g),u(d,y),u(-d,y),.21,3.54);for(const x of[-1,1]){const b=x*d,v=u(b,g),w=u(b,y);h.quad(v,w,[w[0],b,-.11],[v[0],b,-.11],[.49,.49,.78,.78],3.16,14605256);const S=M=>m(b+x*M,g+.002,y-.002);c.block(S(.037),S(-.21),.89+.43*r())}}for(const p of[-1,1]){const g=p*d,y=p*a;for(const v of[-1,1]){const[w]=u(g,v*Math.PI/2),S=s+v*12.23;h.quad([w,g,-5.7],[w,g,-.11],[S,g,-.11],[S,g,-5.7],[.24,.71,.67,.26],3.16);const[M]=u(-g,v*Math.PI/2);p===1&&h.quad([w,g,-5.7],[M,-g,-5.7],[M,-g,-2.81],[w,g,-2.81],.43,3.04)}const x=9,b=(o-t+2)/x;for(let v=0;v<=x;v++){const w=t-1+v*b,S=n.sample(w),M=v===0||v===x,k=M?.24:.138,C=M?1.136:1.021,_=y+p*k,z=e.course?.box(X(S,_,.083),2*k,2*k,C+.017,S.heading,"stone",M?0:189,M?0:19700);z&&!M&&(z.railFace=2),c.slab(w-k,w+k,_-k,_+k,.083,C,1.14+.26*r(),2.13,16777215,z),c.slab(w-k-.03,w+k+.03,_-k-.026,_+k+.026,C,C+.1,.87,2.13,16777215,z),i.active=z;const A=(T,L,F,R,U,B)=>i.box(X(S,_,L,T),F,R,U,S.heading,B);if(M)for(let T=0;T<5;T++){const L=w+(v?1:-1)*(k+.009),F=.202+T*.146,R=(U,B)=>X(n.sample(L),_+U*p,B);i.face(R(-.19,F),R(.19,F+.126),R(.19,F+.272),R(-.19,F+.146),T%2?3684145:15790295)}else A(-k-.009,.87,.146,.11,.025,4341302),A(-k-.03,.87,.119,.076,.018,p===1?12794137:14803151);if(i.active=null,v===x)break;c.slab(w,w+b-.009,p*(a-.83),p*(a+.467),-.19,.146,.86+.18*r()),c.slab(w,w+b-.009,p*(a-.875),p*(a-.83),-.09,.147,1.53,2.66,v%2?6973540:16381665);const D=n.sample(w+k),P=n.sample(w+b-(v===x-1?.24:.138)),j=(T,L)=>X(T,y+p*.14,L);i.active=e.course?.panel(j(D,.407),j(P,.407),.476,67,9150,"steel"),i.active&&(i.active.railFace=3);for(const T of[.46,.824]){const L=j(D,T),F=j(P,T);i.beam(L,F,.096,.083,J(4740179,.88+.33*r())),A(k+.039,T,.17,.147,.072,5128500),A(k+.046,T,.317,.055,.039,3683888)}i.active=null}}c.slab(t-.93,o+.93,-d,d,-.22,-.063,.61),h.finish(f,253),c.finish(l,274);for(const[p,g,y]of kl){const x=re(e,"Bicaz • wall "+p,p),b=re(e,"Bicaz • coping "+p,p+1),v=Math.ceil((g-p)/1.56),w=y*(n.width/2+.92);for(let S=0;S<v;S++){const M=tt(p,g,S/v),k=tt(p,g,(S+1)/v)-.022,C=n.sample(.5*(M+k)),_=S===0||S===v-1,z=.64+.24*r(),A=(_?.278:.414)+.05*r(),D=e.course?.box(X(C,w,-.084),.466,k-M,A+.187,C.heading,"stone",396,14600);x.slab(M,k,w-.222,w+.222,-.221,A,z,2.42,14604747,D),b.slab(M-.007,k+.007,w-.246,w+.246,A,A+.084,1.37*z,1.89,14933703,D),(S%5===1||_)&&A>.29&&(i.active=D,i.box(X(C,w-y*.228,A-.078),.038,.106,.166,C.heading,3749419),i.box(X(C,w-y*.25,A-.078),.015,.071,.133,C.heading,y>0?12074017:15131081),i.active=null)}x.finish(f,231),b.finish(l,231)}}const kl=[[1182,1253,1],[1282,1337,1],[1354,1439,1],[1447,1506,1],[1523,1627,1],[1657,1741,1],[1776,1836,1],[1840,1898,1],[2021,2103,-1],[2114,2171,-1],[2194,2296,-1],[2331,2363,-1],[2370,2474,-1],[2516,2620,-1],[2633,2686,-1],[2736,2782,-1],[2794,2847,-1]];function mr(e){const t=new kt({vertexColors:!0,side:it,roughness:.89,metalness:0,map:e.texture("/ground/marble_cliff_06_diff.webp"),normalMap:e.texture("/ground/marble_cliff_06_nor_gl.webp",!0),normalScale:new mt(.94,.94)}),o={cracks:{value:e.texture("/ground/marble_cliff_01_diff.webp")},seams:{value:e.texture("/ground/marble_cliff_01_nor_gl.webp",!0)},lichen:{value:e.texture("/ground/mossy_rock_diff.webp")},stonePatch:{value:io(e)}};return t.onBeforeCompile=s=>{dt(s,e,1.2),Ut(s,e,.57),Object.assign(s.uniforms,o),s.fragmentShader=`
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
      `)},t}const en=e=>1-2*Math.abs(.5-e),rs=[-3.68,-1.62,-.52,.07,.63,1.08,1.94,2.76,3.54,4.14,4.83,5.96,7.44,9.1,10.8,13.55,16.3,18.64,21.4,25.9,30.1,35.9,41.9,47.8,54,62,70,78,87,97,111,126,150];function zl(e){const t=mr(e),o=e.track,s=ot(2474),n=e.ledges=[],i=e.rockFeet=[];for(const a of I1){const[r,h,c,l,f,d]=a,u=Math.ceil((h-r)/(l<9?.77:1.43)),m=rs.findIndex(_=>_>=f*1.245),p=m+4,g=[],y=[],x=[],b=[],v=[],w=.74+.48*s(),S=10*s(),M=10*s(),k=c<0;for(let _=0;_<=u;_++){const z=tt(r,h,_/u),A=o.sample(z),D=V1(z,a),P=E1(z,a),j=y.length/3,T=Math.sin(.039*z)*.14+c*.173,L=.82+.48*W(.061*z,.87),F=1.77*W(.097*z,-9.6)-.74,R=e.ground(A.x+c*D*Math.cos(A.heading),A.z+c*D*Math.sin(A.heading)),U=at(R-A.y,-6,9),B=$(2,11,P);let V=null;for(let I=0;I<p;I++){const N=I>m,q=Math.min(1,Math.max(0,rs[Math.min(I,m)]/rs[m])),E=I<4?rs[I]:P*q,G=U+E,O=z+.247*G*c,H=en(W(O*.092,G*.041+M)),Y=en(W(O*.267,G*.086+M)),Z=G+.18*z+.51*H,nt=en(W(z*.038,Z*.299)),Q=W(.0395*z,.083*G),ct=W(.66*G,.68*z)-.5,st=$(.52,.92,nt)*.94+.23*Y,vt=at((G+3)*.07);let ht=D+(.43*st+.46*Y-.27)*L+ct*.17+.31*(Q-.5);ht+=d*Math.max(0,E-4.1)*(.51+1.07*Q),ht+=vt*B*(H*2.35+Y*1.35+.75*nt-2.27)*at(E*.14,.12,3.7),ht-=$(2.42,5.33,E)*(1-$(5.52,10,E))*F,ht=Math.max(E>3.6?3.4:4.39,ht);const zt=Math.abs(A.curvature);zt>.017&&c*A.curvature>0&&(ht=Math.min(ht,Math.max(D+.2,.88/zt)));let _t=G+Math.min(1,Math.max(0,E*.24))*(.45*(nt-.5)+.39*ct+1.58*(H-.5));if(N){const St=I-m;ht=V.offset+[0,1.86,5.6,8.2][St],_t=V.rise-(St===3?P+12:St*.89)}const bt=N?V.drift:at(E*.091,.22,1)*(.75*(Y-.5)+.15*ct),yt=X(A,c*ht,0,bt);if(yt.y=A.y+_t,I===m&&(V={offset:ht,rise:_t,drift:bt}),I===5&&(g[_]=yt,_%5===0&&i.push({x:yt.x,z:yt.z,top:P})),N&&I===m+1&&P>12&&s()<.35){const St=e.nearest(yt.x,yt.z);St.d>8&&yt.y>St.y+6&&n.push({x:yt.x,z:yt.z,y:yt.y-1.6,h:3.3+s()*8.6})}y.push(yt.x,yt.y,yt.z);const Qt=at($(-.3,4.5,E)*.47+.53),Lt=(.75+.42*H-.21*st+.28*Q)*w*Qt,ye=W(z*.094,G*.04)*.22;if(v.push(Lt*(.88+ye),Lt*.989,Lt*(1.09-ye)),x.push(S+(.123*z+T*_t*.095),M+(.123*yt.y-.032*z+.11*H)),_&&I){const St=j+I,Vt=St-p;k?b.push(Vt-1,St-1,St,Vt-1,St,Vt):b.push(Vt-1,St,St-1,Vt-1,Vt,St)}}}for(const _ of[0,u]){const z=y.length/3,A=o.sample(_===0?r:h);for(let P=0;P<p;P++){const j=3*(_*p+P),T=y[j],L=y[j+1],F=y[j+2],R=(T-A.x)*Math.cos(A.heading)+(F-A.z)*Math.sin(A.heading);y.push(T,L,F),x.push(S+R*.123,M+L*.123),v.push(v[j],v[j+1],v[j+2])}const D=z+p-1;for(let P=1;P<p-1;P++)_===0===k?b.push(D,z+P-1,z+P):b.push(D,z+P,z+P-1)}const C=new et(ut(y,b,v,x),t);if(C.name="Hășmaș • limestone "+r,C.castShadow=C.receiveShadow=C.userData.rockShadow=C.userData.obstacle=!0,C.layers.enable(gt),C.layers.enable(es),e.put(C,812,!1,290),e.course)for(let _=2;_<=u+1;_+=2){const z=g[_-2],A=g[Math.min(u,_)],D=A.clone().sub(z),P=z.clone().lerp(A,.5);P.y=Math.min(z.y,A.y)-4.5,e.course.box(P,.65+Math.hypot(D.x,D.z),.43,Math.max(8,f*.84),Math.atan2(D.z,D.x),"rock")}}}const he=4.05,eo=1.81,Sl=3.59,ks=(e,t=0)=>[(he+t)*Math.sin(e),eo+(Sl+t)*Math.cos(e)];function _l(e){const[t,o]=e.track.gallery,s=e.track.sample(t),n=e.track.sample(o),i=new Mt().makeRotationY(-s.heading);i.setPosition(s.x,s.y,s.z).invert();const a=_o(e,"marble_cliff_06");return a.normalMap=e.texture("/ground/marble_cliff_06_nor_gl.webp",!0),a.normalScale.set(.9,.9),a.onBeforeCompile=r=>{dt(r,e,1.43),r.uniforms.bore={value:i},r.uniforms.boreGrade={value:new mt(o-t,(n.y-s.y)/(o-t))},r.fragmentShader=`uniform mat4 bore; uniform vec2 boreGrade;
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
        vec3 vLamp=`)},a}function Cl(e){const[t,o]=e.track.gallery,s=re(e,"Bicaz • rock vault"),n=Math.ceil((o-t)*1.62),i=[[-he,-.46],[-he,.67],[-he,1.21]];for(let l=0;l<=32;l++)i.push(ks((l/32-.5)*Math.PI));i.push([he,1.21],[he,.67],[he,-.46]);const a=i.length;for(let l=0;l<=n;l++){const f=tt(t,o,l/n),d=e.track.sample(f),u=$(.98,3.8,Math.min(f-t,o-f));let m=0;for(let p=0;p<a;p++){const[g,y]=i[p];p&&(m+=Math.hypot(g-i[p-1][0],y-i[p-1][1]));const x=W(f*.69,m*1.37),b=W(f*.4+p*.023,3),v=u*(.034*W(f*.37,p*.41)+.012*x-.022),w=X(d,g*(1+v),y+Math.max(0,y-eo)*v),S=s.vertex(w,f*.169,.169*m,J(13158079,(.88+.34*x-.34*b)*(.48+.52*$(0,1.6,y))));l&&p&&s.ix.push(S-a-1,S-a,S,S-a-1,S,S-1)}}const r=re(e,"Bicaz • drainage"),h=e.details;for(const l of[-1,1])for(let f=0;f<34;f++){const d=t+f*2,u=e.track.sample(d+1),m=.065+.82*(1-$(.2,8,Math.min(d-t+1,o-d-1)));r.slab(d,d+1.984,l*3.86,l*4.29,-.16,.122,m),r.quad([d,l*3.855,0],[d+1.98,l*3.855,0],[d+1.98,l*3.855,.109],[d,l*3.855,.109],m*(f%2?.24:1.75)),e.course?.box(X(u,l*4.31,-.34),.9,2.025,4.14,u.heading,"rock"),h.beam(X(u,l*3.82,2.64,-1.02),X(u,l*3.82,2.64,1.01),.045,.043,2631464),f%3===0&&(h.box(X(u,l*3.98,.51),.21,.195,.055,u.heading,1315608),h.box(X(u,l*3.955,.51,-.034),.103,.14,.015,u.heading,l>0?14896919:14803151))}const c=re(e,"Bicaz • amber glass");for(let l=0;l<6;l++){const f=(l%2?-1:1)*3.68,d=tt(t,o,(l+.5)/6),u=e.track.sample(d);h.box(X(u,f,3.14),.44,.17,.97,u.heading,2499879),h.box(X(u,f*1.04,2.89),.061,.47,.064,u.heading,4078130),c.slab(d-.365,d+.365,f-.164,f+.164,2.986,3.07,1,1,16755796);for(let m=-2;m<=2;m++)h.box(X(u,f,2.982,m*.156),.35,.016,.018,u.heading,4143405)}c.finish(new se({vertexColors:!0,color:new ft(4,4,4)}),165,!1),s.finish(_l(e),195),r.finish(_o(e),158)}function Ba(e,t,o,s,n){const i=ot(847+Math.round(t)),a=(r,h,c)=>[t+o*c,...ks(r,h)];for(let r=0;r<31;r++){const h=(r/31-.5)*Math.PI,c=((r+1)/31-.5)*Math.PI;s.quad(a(h,0,0),a(c,0,0),[t,ks(c,1.22)[0],7.04],[t,ks(h,1.22)[0],7.04],[.67,.67,.91,.91],2.92);const l=r===15,f=l?-.216:-.15-.032*i(),d=u=>[a(h+.002,0,u),a(c-.002,0,u),a(c-.002,l?.669:.53,u),a(h+.002,l?.669:.53,u)];n.block(d(f),d(.22),1.12+.51*i(),2.85,16183260)}n.slab(t-o*.237,t+o*.21,-5.7,5.7,6.83,7.17,1.34),n.slab(t-o*.294,t+o*.23,-5.8,5.8,7.17,7.292,.94);for(const r of[-1,1]){const h=r*he;s.quad([t,h,-.49],[t,r*5.27,-.49],[t,r*5.27,eo],[t,h,eo],[.39,.53,.97,.79],3.1),s.quad([t,h,eo],[t,r*5.27,eo],[t,r*5.27,7.04],[t,r*5.26,7.04],.74,3.1);const c=t-o*3.37;s.quad([t,r*5.25,-.6],[c,r*8,-.6],[c,r*8,2.7],[t,r*5.25,7.04],[.34,.37,.77,.94],3.5);for(let f=0;f<5;f++){const d=f*.403-.17;n.slab(t-o*.163,t+o*.22,h,r*(he+.538),d,d+.391,1.11+.53*i())}n.slab(t-o*.201,t+o*.16,h,r*(he+.621),1.698,eo,1.72);const l=t-o*.194;for(let f=0;f<6;f++){const d=.14+.218*f;e.details.face(...[[l,r*4.13,d],[l,r*4.48,d+.19],[l,r*4.48,d+.408],[l,r*4.13,d+.218]].map(u=>n.P(...u)),f%2===0?2105373:15920857)}}}function Pl(e){const[t,o]=e.track.gallery,s=re(e,"Bicaz • tunnel spur"),n=ot(2558),i=42;for(let a=0;a<=76;a++){const r=tt(t,o,a/76),h=$(0,12,Math.min(r-t,o-r));for(let c=0;c<=i;c++){const l=tt(-21,21,c/i),f=a<20?1:-1,d=a===0||a===76?0:Math.min(1,Math.min(a,76-a)*.32),u=W(.099*r,.093*l),m=6.72+d*(8+9*u)+h*(5.17+12.6*u+4.18*W(.327*r,l*.298)),p=s.P(r+f*(.11-.97*d+1.77*d*W(l*.33,r*.241)),l,m);h>.39&&n()<.131&&e.ledges.push({x:p.x,z:p.z,y:p.y-2.17,h:5.25+n()*9});const g=s.vertex(p,(l+.24*m)*.128,(m*.8+r*.742)*.128,J(15592417,.63+.55*W(l*.37,r*.089)));a&&c&&s.ix.push(g-i-2,g-i-1,g,g-i-2,g,g-1)}}s.finish(mr(e),518).userData.rockShadow=!0}function Al(e,t){const o=re(e,"Bicaz • distance markers"),s=ot(7677),n=-e.track.width/2-.952;for(let i=0;i<14;i++){const a=238+i*6.28,r=e.track.sample(a),h=e.course?.box(X(r,n),.38,.36,.78,r.heading,"stone",132,4650),c=(f,d)=>[[a-d,n-d,f],[a+d,n-d,f],[a+d,n+d,f],[a-d,n+d,f]],l=1.19+s()*.52;o.block(c(-.24,.232),c(.715,.168),l,1.7,16248537,h),o.block(c(.715,.169),c(.779,.128),l*.93,1.7,16775132,h)}o.finish(t,236)}function Dl(e){const[t,o]=e.track.gallery,s=re(e,"Bicaz • portal walls"),n=re(e,"Bicaz • arch stones"),i=_o(e);Cl(e),Ba(e,t,1,s,n),Ba(e,o,-1,s,n),Pl(e),s.finish(_o(e,"old_stone_wall"),351),n.finish(i,328),Al(e,i)}const $t="#f2ecd8",Qe="#1b1b1b",Fe="#aa201b",cs="#123658",Tl="#e6ac2a",Ua=["#184889","#f3be2b","#bf2b20"],gr={start:[0,0,2048,236],finish:[0,236,2048,236],dacia:[0,472,1024,236],route:[1024,472,1024,236],flag:[0,708,475,316],stop:[475,708,316,316],go:[791,708,316,316],warning:[1107,708,316,316],ribbon:[1423,708,625,72],club:[1423,780,625,244]};function jl(e){return globalThis.document?.createElement?De(2048,1024,t=>{const o=(u,m,p,g,y)=>{t.fillStyle=y,t.fillRect(u,m,p,g)},s=ot(13401);function n(u,m,p,g,y,x=Qe,b='bold 144px "Barlow Condensed", Arial'){t.save(),t.font=b;const v=t.measureText(u);t.textBaseline="alphabetic",t.translate(m,p),t.scale(g/v.width,y/(v.actualBoundingBoxAscent||113)),t.fillStyle=x,t.fillText(u,0,0),t.restore()}function i(u,m,p,g,y,x){for(let b=0;b<x;b++)for(let v=0;v<y;v++)(v+b)%2===0&&o(u+p*v/y,m+g*b/x,p/y+.6,g/x+.6,Qe)}function a(u,m,p){const[g,y,x,b]=gr[u];t.save(),t.translate(g,y),t.beginPath(),t.rect(0,0,x,b),t.clip(),o(0,0,x,b,m),p(x,b),t.strokeStyle="#2d210f69",t.lineWidth=2,t.strokeRect(4,4,x-8,b-8),t.strokeStyle="#ffffff86",t.strokeRect(7,7,x-14,b-14),t.strokeStyle="#432e1b70",t.lineWidth=1.6,t.setLineDash([6,3]),t.strokeRect(12,12,x-24,b-24),t.restore()}const r='400 134px "Archivo Black", Arial',h=!!e.andes,c=h?"BOGOTÁ":"DACIA",l=h?"RALLY":"RALIUL",f=e.id.startsWith("rally-")?"FRAILEJONES":h?"CIRCUNVALAR":"CARPAȚILOR",d=(e.sign||e.name).toLocaleUpperCase("ro-RO");for(const u of[!1,!0])a(u?"finish":"start",$t,(m,p)=>{o(18,18,462,p-36,cs),n(c,46,155,405,85,$t,r),Ua.forEach((g,y)=>o(29+y*146,p-38,147,10,g));for(const g of[515,1443])i(g,28,90,180,2,4);n(h?u?"META":"SALIDA":u?"SOSIRE":"START",686,190,676,147,Qe,r),o(m-480,23,448,11,Fe),n(l,m-460,101,395,56,Fe,r),n(f,m-468,180,415,63,Qe),o(m-480,205,448,9,Fe);for(const g of[19,m-19])for(const y of[20,p-20])t.fillStyle="#95663e",t.beginPath(),t.arc(g,y,8,0,Math.PI*2),t.fill(),t.fillStyle="#31231a",t.beginPath(),t.arc(g,y,5,0,Math.PI*2),t.fill()});a("dacia",cs,()=>{n(c,164,165,696,113,$t,r),o(39,194,949,12,$t),o(39,24,949,11,$t)}),a("route",$t,()=>{o(21,22,989,12,Fe),n(l,68,128,255,68,Fe,r),n(f,363,128,591,67,cs,r),o(68,164,894,6,Fe),o(68,184,898,10,cs)}),a("club",$t,()=>{o(14,15,597,211,Fe),n("P.S. "+e.number,160,84,301,52,$t,r),n(d,33,185,550,78,$t)}),h?a("flag",$t,(u,m)=>{o(0,0,u,m*.5+1,"#fcd116"),o(0,m*.5,u,m*.25+1,"#003893"),o(0,m*.75,u,m*.25+1,"#ce1126")}):a("flag",$t,(u,m)=>Ua.forEach((p,g)=>o(Math.floor(g*u/3),0,u/3+1,m,p)));for(const u of["stop","go","warning"])a(u,$t,()=>{t.beginPath(),t.arc(158,158,135,0,2*Math.PI),t.fillStyle=u==="warning"?Tl:"#ce311e",t.fill(),t.strokeStyle=Qe,t.lineWidth=6,t.stroke(),t.translate(88,78),t.rotate(-.08),o(0,-5,9,174,Qe),u==="go"?o(5,0,135,89,Qe):(o(5,0,135,90,"#fff6de"),i(5,0,135,90,6,4),t.strokeRect(5,0,135,90))});a("ribbon",$t,(u,m)=>{t.transform(1,0,-.52,1,18,0);for(let p=0;p<4;p++)o(u*p/4,0,u/8,m,Fe)});for(let u=0;u<20690;u++){const m=s()<.52;t.globalAlpha=s()**2*.23,o(s()*2048,s()*1024,1+s()**5*17,.6+s()*2.5,m?$t:"#543e2a")}t.globalAlpha=1},!1):null}function Fl(e){const t=e.texture("/ground/canvas.webp",!0),o=new kt({map:jl(e.track),roughness:.89,side:it,vertexColors:!0});return o.onBeforeCompile=s=>{dt(s,e,1.22),s.uniforms.weave={value:t},s.vertexShader=`attribute vec2 reverseInk;varying vec2 verso;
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
      `)},o}class Ll{constructor(t,o,s){this.w=t,this.material=o,this.pos=[],this.uv=[],this.idx=[],this.col=[],this.back=[],this.panels=[],this.seed=s}put(t,o,s,n,{cols:i=18,rows:a=4,sag:r=0,luff:h=0,fly:c=!1,motion:l=0,plain:f=!1}={}){const d=this.pos.length/3,u=s.x-o.x,m=s.z-o.z,p=Math.hypot(u,m),g=-m/p,y=u/p,[x,b,v,w]=gr[t],S=this.seed+(o.x+o.z*.7)*.612,M=t==="flag"?.09:.18,k=l>0,C=[];for(let _=0;_<=i;_++){const z=_/i,A=(x+5+z*(v-10))/2048,D=(x+v-5-z*(v-10))/2048,P=4*z*(1-z),j=c?z*z:P;for(let T=0;T<=a;T++){const L=T/a,F=1-(b+w-4-L*(w-8))/1024,R=4*L*(1-L),U=3.1*z+S,B=.46*Math.sin(z*54+L*1.23+S)+.39*Math.sin(119*z-L*2.83)+.23*Math.sin(199*z-L*1.78),V=h*(.15+.85*R)*B*P,I=(.5+.5*R)*Math.sin(S+z*7)*P*.34*h,N=o.x+z*u+(V+I)*g,q=o.y+(s.y-o.y)*z+L*n-j*r+.007*B*P,E=o.z+z*m+(V+I)*y,G=1-M*(.36+.69*W(z*14,L*2+S))*(1.17-.6*L),O=f?1:1-.23*(1-Math.abs(B))*P,H=G*O;if(this.pos.push(N,q,E),this.col.push(H,H*.977,H*.94),this.uv.push(A,F),this.back.push(t==="flag"||t==="ribbon"?A:D,F),k&&C.push({px:N,py:q,pz:E,alpha:U,u:z,v:L,belly:R,ripple:V,span:P,fall:j}),_>0&&T>0){const Y=d+_*(a+1)+T;this.idx.push(Y-a-2,Y-1,Y-a-1,Y-1,Y,Y-a-1)}}}k&&this.panels.push({base:d,folds:C,nx:g,nz:y,dx:u,dz:m,fly:c,phase:S,motion:l})}bake(){const t=this.geometry=ut(this.pos,this.idx,this.col,this.uv);t.setAttribute("reverseInk",new wt(this.back,2)),t.attributes.normal.setUsage(ne),t.attributes.position.setUsage(ne),t.boundingSphere.radius+=1;const o=new et(t,this.material);return o.name="Course flags and timing banners",o.castShadow=o.receiveShadow=o.userData.obstacle=!0,o.layers.enable(gt),this.w.put(o,324,!0),this.update(0),this.pos=this.idx=this.uv=this.back=this.col=null,o}update(t){if(this.last===t)return;this.last=t;const o=this.geometry.attributes.position,s=this.w.climate.wind,n=t*(1.7+.61*s),i=Math.sin(.73*t+this.seed)*.24+.17*Math.sin(1.71*t);for(const{base:a,folds:r,nx:h,nz:c,dx:l,dz:f,fly:d,phase:u,motion:m}of this.panels){let p=a;for(const{px:g,py:y,pz:x,alpha:b,u:v,v:w,belly:S,span:M,fall:k}of r){const C=Math.sin(b+v*2.4-n),_=Math.sin(11.13*v-n*2+u+w*.78),z=Math.sin(21*v+u-3.54*n+w*1.91),A=d?v:M,D=d?.96:.44+.36*S+.2*(1-w),P=m*A*D,j=P*((.56+i)*C+.32*_+.106*z+(d?.5:.23)),T=P*(.41*C+.21*_+.087*z),L=d?(1.07-.43*i+.37*_)*.084*k:0;o.setXYZ(p++,g+h*j-l*L,y+T,x+c*j-f*L)}}o.needsUpdate=!0,this.geometry.computeVertexNormals()}}function Rl(e){const t=new kt({map:e.texture("/ground/straw.webp"),roughness:.96,normalMap:e.texture("/ground/straw_nor.webp",!0),vertexColors:!0,side:it});return t.normalScale.setScalar(.91),t.onBeforeCompile=o=>dt(o,e,1.3),t}function Bl(e,t,o){const s=[],n=[],i=[],a=[],r={},h={p:[],indices:[],col:[]},c=new q1(.58,.404,1.04,2,.079),{position:l,uv:f,normal:d}=c.attributes,u=ot(9941+Math.round(o));function m(g,y,x=1,b=0){const v=X(g,y);v.y=e.ground(v.x,v.z)-.038;const w={...g,heading:g.heading+b,bank:0},S=s.length,M=h.p.length,k=e.course?.box(v,.58,1.04,x*.398,w.heading,"bale",22*x,113*x);e.details.active=k;const C=(_,z,A)=>X(w,_,z,A);for(let _=0;_<x;_++){const z=s.length/3,A=b+(u()-.5)*.084,D=v.x+(u()-.5)*.037,P=v.z+(u()-.5)*.037,j=v.y+.202+_*.394,T=u(),L=u(),F=.81+.32*u(),R=(u()-.5)*.048;Object.assign(w,{heading:g.heading+A,x:D,y:j,z:P});const U=B=>Math.max(0,1-Math.abs(Math.abs(B)-.284)/.073);for(let B=0;B<l.count;B++){const V=l.getX(B),I=l.getY(B),N=l.getZ(B),q=W((V+T)*13+N*4.77,(N+L)*6+I*12)-.5,E=U(N),G=1+q*.12-.061*E,O=C(V*G,I*G+R*V,-N),H=F*(.96+.21*q+.21*I-.13*E)*(_===0?.81+.91*I:1)*(_<x-1?.89-.4*I:1);s.push(O.x,O.y,O.z);const Y=Math.abs(d.getZ(B))>.56;i.push(T+f.getX(B)*(Y?.76:1.04),L+.46*f.getY(B)),a.push(H*1.03,H,H*.82),n.push(z+B)}for(const B of[-.284,.284]){const V=F>.91?9663044:5917489;for(const I of[-1,1])e.details.beam(C(I*.279,-.143,B),C(I*.279,.143,B),.012,.013,V),e.details.beam(C(I*.279,.144,B),C(I*.228,.195,B),.013,.014,V),e.details.beam(C(I*.279,-.144,B),C(I*.228,-.195,B),.013,.014,V);e.details.beam(C(-.23,.196,B),C(.23,.196,B),.012,.013,V)}for(let B=0;B<123;B++){const V=u()>.5?1:-1,I=u()<.61,N=I?(u()-.5)*.53:V*.254,q=(u()-.5)*.357,E=I?V*.49:(u()-.5)*.93,G=.054+u()**2*.136,O=C(N,q,E),H=C(N+.12*(u()-.5),q+.116*(u()-.57),E+V*G),Y=h.p.length/3,Z=(.48+1.02*u())*F,nt=J(12817746,Z);h.p.push(...O,O.x+.004,O.y+.005,O.z,...H),h.col.push(...nt,...nt,...nt.multiplyScalar(1.11)),h.indices.push(Y,Y+1,Y+2)}}Ye(r,k,S,s.length),Ye(h,k,M,h.p.length),e.details.active=null}function p(){c.dispose();const g=new et(ut(s,n,a,i),t);$e(g,r),g.name="Bound straw",g.castShadow=g.receiveShadow=!0,g.layers.enable(gt),e.put(g,168);const y=new et(ut(h.p,h.indices,h.col),new xt({vertexColors:!0,side:it}));$e(y,h),y.receiveShadow=!0,e.put(y,33)}return{stack:m,finish:p}}const Ul=(e,t)=>e.edge?Math.max(e.edge(t,-1),e.edge(t,1)):e.width*.5;function Il(e,t,o){const s=Ul(e.track,t),n=[],i=[],a=[],r=o?24:1,h=o?2:1,c=s*2/r,l=o?3:84,f=o?c:.134;for(let m=0;m<r;m++)for(let p=0;p<h;p++){const g=(m+p)%2;for(let y=0;y<=l;y++){const x=(m+y/l)*c-s,b=n.length/3;for(let v=0;v<2;v++){const w=t+f*(p+v-h*.5),S=e.andes?$i(x):Ko(x,w,s,e.gravel),M=X(e.track.sample(w),x,S+.005);n.push(M.x,M.y,M.z);const k=.54+.35*W(x*8,w*16);i.push(...J(g?1644820:15328979,k))}y&&a.push(b-2,b,b-1,b-1,b,b+1)}}const d=new xt({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});d.onBeforeCompile=m=>dt(m,e,1.3);const u=new et(ut(n,a,i),d);u.name=o?"Finish line":"Starting line",u.receiveShadow=!0,e.put(u,146)}function Vl(e){const{track:t,details:o}=e,{circuit:s}=t,n=Fl(e),i=Rl(e),a=[],r=(c,l,f=0)=>{const d=X(t.sample(c),l);return d.y=e.ground(d.x,d.z)+f,d},h=(c,l,f=.012)=>e.cables?.run([c,l],f);for(const c of s?[!0]:[!1,!0]){let M=function(k,C,_,z=.735,A=1.35){const D=C*((t.edge?.(k,C)??u(C))+1.398);if(m(k,D))return;const P=t.sample(k),j=r(k,D,A),T=new K(Math.cos(P.heading),0,Math.sin(P.heading)),L=new K(Math.sin(P.heading),0,-Math.cos(P.heading));o.beam(r(k,D,-.13),j,.061,.071,5982262);const F=j.clone().addScaledVector(ho,-z*.5).addScaledVector(L,-.047);o.box(F,z+.036,z+.036,.031,P.heading,4537904);const R=F.clone().addScaledVector(ho,-z*.5).addScaledVector(L,-.02);g.put(_,R.clone().addScaledVector(T,-z*.5),R.clone().addScaledVector(T,z*.5),z,{cols:1,rows:1,plain:!0})};const l=s?0:c?t.length:9,f=t.sample(l),d=[-1,1].map(k=>t.edge?.(l,k)??t.width*.5),u=k=>d[k<0?0:1],m=(k,C)=>{const _=X(t.sample(k),C);return!!e.survey?.traffic?.(_.x,_.z)},p=k=>m(l,k*(u(k)+1.236))||m(l,k*(u(k)+.7))?.48:1.236,g=new Ll(e,n,l*.015),y=Bl(e,i,l);a.push({cloth:g,s:l});const x=(k,C,_=0)=>X(f,k,C,_),b=k=>u(k)+p(k),v=k=>b(k)-.15,w=4.64,S=1.04;g.put(c?"finish":"start",x(-v(-1),w-S),x(v(1),w-S),S,{cols:91,rows:10,sag:.248,luff:.051,motion:.126});for(const k of[-1,1]){const C=v(k),_=u(k),z=p(k)<1,A=k*b(k),D=k*.035,P=(U,B=0)=>x(A+U*D*.3,U,B);e.course?.post(P(0),.085,4.87,"timber");for(let U=0;U<18;U++){const V=U*.29-.25,I=U<8?U%2?11021601:15261385:U%2?9667185:10194038,N=.153-.0026*U;o.beam(P(V),P(V+.29+.002),N,N,I)}for(const U of[w-S,w]){const B=x(k*C,U);o.box(P(U),.173,.084,.173,f.heading,4471604);for(const V of[-.034,.034])h(P(U,V),B,.021);o.box(P(U-.15),.145,.037,.145,f.heading,3684150)}for(const U of[-1,1]){const B=l+U*2.35,V=A+k*(e.alpine&&k<0?.94:1.524);if(m(B,V))continue;const I=r(B,V,.24);o.beam(r(B,V,-.18),I,.054,.054,8545347),h(P(w-.15,U*.04),I,.015)}const j=e.forest?1.19:1.42,T=e.alpine?1:-1,L=P(w+.19),F=L.clone().add(X({...f,x:0,y:0,z:0,slope:0},T*j*.901,0,.4*j)),R=P(5.96);o.beam(P(4.77),R,.053,.055,10591112),o.box(R,.078,.091,.077,f.heading,13414252),g.put("flag",L,F,j*.635,{fly:!0,cols:26,rows:9,luff:.132,motion:e.alpine?.34:.27,sag:e.forest?.28:.145}),z||(y.stack(t.sample(l-.67),A,2),y.stack(t.sample(l+.57),A,2,k*.037),y.stack(t.sample(l-1.79),A+k*.07,1,k*.064));for(const U of[-1,1]){const B=U<0,V=c?B?-14.2:3.1:B?-22.1:3.3,I=c?B?3:6:B?6:3,N=3.46,q=k*(_+(e.alpine&&k<0?1.93:2.26));let E;for(let G=0;G<=I;G++){const O=l+V+G*N,H=t.edge?.(O,k)??_,Y=q+k*(H-_+.139*Math.sin(G*1.67)+.119*W(O,k));if(t.edge&&(z||m(O,Y)||m(O,Y+k*.5))){E=null;continue}const Z=1.021+.102*W(O,1),nt=r(O,Y,Z);o.beam(r(O,Y,-.18),nt,.067,.067,8676426);const Q=r(O,Y,.953);if(o.box(Q,.077,.064,.071,f.heading,14929323),E){const ct=k>0,st=ct?Q:E,vt=ct?E:Q;if(B?c?G===1:G===2||G===4:G===1||G===3){const zt=G===1||G===4?"dacia":"route";g.put(zt,st.clone().addScaledVector(ho,-.747),vt.clone().addScaledVector(ho,-.747),.77,{cols:27,rows:5,sag:.065,luff:.024,motion:.046})}else g.put("ribbon",st,vt,.069,{cols:17,rows:1,sag:.116,luff:.014,motion:.039})}E=Q}}}if(!s)if(c)for(const k of[-1,1])M(l-101,k,"warning",.796,1.51),M(l-3.72,k,"stop");else{M(2.42,1,"go",.68,1.25);const k=u(-1),C=r(l-2.85,-k-1.95,.79),_=r(l-2.85,-k-.55,.79);if(C.y=_.y=(C.y+_.y)*.5,!m(l-2.85,-k-1.2)){for(const z of[C,_])o.beam(z.clone().addScaledVector(ho,-1.03),z.clone().addScaledVector(ho,.59),.052,.052,7428157);g.put("club",C,_,.57,{cols:12,rows:3,sag:.016,luff:.014,motion:.024})}}g.bake(),y.finish(),Il(e,c?l:2.21,c)}e.waveFlags=(c,l)=>{for(const f of a){const d=Math.abs(f.s-c);d>170||f.cloth.update(d<48?l:Math.floor(l*15)/15)}}}const ho=new K(0,1,0),El=6;function ql(e){Nl(e);for(const[t,o,s]of e.track.closed)Ol(e,t,o,s)}function Nl(e){const{track:t}=e,o=[],s=[],n=[],i=(h,c,l,f)=>{const d=o.length/3;for(const[u,m]of[[0,0],[1,0],[0,1],[1,1]]){const p=h+u*l,g=c+(m-.5)*f,y=X(t.sample(p),g,$i(g)+.006);o.push(y.x,y.y,y.z),s.push(...J(15328979,.6+.35*W(g*7,p*9)))}n.push(d,d+1,d+2,d+1,d+3,d+2)};for(let h=0;h<El;h++){const{s:c,offset:l}=N1(t,h),f=c+2.55;i(f,l,.14,2.1);for(const d of[-1,1])i(f-1.1,l+d*1.05,1.24,.12)}const a=new xt({vertexColors:!0,side:it,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});a.onBeforeCompile=h=>dt(h,e,1.3);const r=new et(ut(o,n,s),a);r.name="Starting grid",r.receiveShadow=!0,e.put(r,146)}function Ol(e,t,o,s){const{track:n,details:i}=e,a=[];for(let c=t-1;c<=o+1;c+=.5){const l=X(n.sample(c),s*((s<0?n.sample(c).left:n.sample(c).right)+.6));l.y=e.ground(l.x,l.z),a.push(l)}let r=a[0],h=0;for(const c of a.slice(1)){const l=Math.hypot(c.x-r.x,c.z-r.z);if(l<1.7)continue;const f=Math.atan2(c.z-r.z,c.x-r.x),d={x:(c.x+r.x)/2,y:Math.min(c.y,r.y),z:(c.z+r.z)/2},u=h%2?15197402:11740959;i.box([d.x,d.y+.15,d.z],l-.05,.42,.52,f,u),i.box([d.x,d.y+.56,d.z],l-.05,.44,.24,f,u),e.course?.panel(r,c,.9,0,0,"concrete"),r=c,h++}}const Wl=new K(0,1,0),Gl=new K,In=new me,$l=new me,Go=new K,Vn=new K,$o=new K,bo=new K;function Ia(e,t,o,s){const n=t.seam+o*t.span,i=e.track.sample(n),a=t.side*(e.track.width*.5+1.24),r=X(i,a,.66);Go.set(Math.sin(i.heading),0,-Math.cos(i.heading));const h=Vn.set(Math.cos(i.heading),0,Math.sin(i.heading)).multiplyScalar(t.side),c=r.clone().addScaledVector(h,t.span*.83),l=at(r.y-e.ground(c.x,c.z)-.23,.42,t.span*.92),f=Math.max(0,s-t.at),d=(o>0?1.38:1.55)*(1-Math.exp(-7.3*f)*Math.cos(5.3*f)),u=(Math.asin(l/t.span)+.028)*$(.03,.93,f)+Math.sin(17*f)*.19*Math.exp(-3.2*f),m=new me().setFromAxisAngle(Wl,t.side*o*d),p=new me().setFromAxisAngle(Go,t.side*u);return{base:r,rotation:m.premultiply(p),age:f}}function Yl(e,t,o){const{s,t:n,hand:i}=e;let a=0,r,h=1/0;for(const c of t){const{hit:l}=c;if(!(o<l.at))if(l.open){const f=Math.abs(s-l.seam);f<h&&f<l.span-1e-5&&(h=f,r=c)}else{const f=o-l.at;a=Math.max(a,O1(l,s)*(1-Math.exp(-14*f)*Math.cos(23*f)))}}if(!r&&!a)return!1;if(bo.set(0,0,0),$o.copy(e.centre),Go.set(Math.sin(n.heading),0,-Math.cos(n.heading)),Vn.set(Math.cos(n.heading),0,Math.sin(n.heading)),r){const c=r.hit,l=h<1e-5?i:Math.sign(s-c.seam),{base:f,rotation:d,age:u}=l>0?r.a:r.b;bo.copy($o).sub(f).applyQuaternion(d).add(f).sub($o);const m=(1-h/c.span)**2*$(0,.41,u),p=c.side*m*(.65+.54*l);In.copy(d).multiply($l.setFromAxisAngle(Go,p)),bo.y+=m*(.13*l-.068)}else{const c=t[0].hit.side;bo.addScaledVector(Vn,a*c),bo.y=-a*a*.55,In.setFromAxisAngle(Go,c*a*1.04)}return!0}function Va(e,t,o){for(const s of e.parts){if(!s)continue;const n=s.g.attributes.position;s.original??=n.array.slice(),n.array.set(s.original)}if(t.length){for(const s of e.rows)if(Yl(s,t,o))for(let n=0;n<e.parts.length;n++){const i=e.parts[n];if(!i)continue;const a=i.g.attributes.position.array;for(let r=s.first[n];r<s.last[n];r+=3)Gl.fromArray(i.original,r).sub($o).applyQuaternion(In).add($o).add(bo).toArray(a,r)}}for(const s of e.parts)s&&(s.g.attributes.position.needsUpdate=!0,s.g.computeVertexNormals(),s.g.computeBoundingSphere(),t.length||(s.original=null))}function Xl(e,t){let o=null,s=-1/0,n=-1/0,i=[];return(a=[],r=0)=>{if(!(o===a&&(r===s||r>=n&&s>=n))){if(o!==a||r<s){o=a,n=-1/0;const h=new Set(i);i=[];for(const c of t){const l=a.filter(f=>f.side===c.side&&f.start===c.start&&f.station+3*f.step>=c.from&&f.station-3*f.step<=c.to);if(l.length){h.delete(c),c.hits=l,i.push(c);for(const f of l)n=Math.max(n,f.at+1.42)}}for(const c of h)Va(c,[],r),c.hits=null}s=r;for(const h of i){const c=h.hits.map(l=>l.open?{hit:l,a:Ia(e,l,1,r),b:Ia(e,l,-1,r)}:{hit:l});Va(h,c,r)}}}}const Hl=[[88,-151,.59],[80,-155,.72],[75,-153,.86],[12,-127,.96],[4,-123,1],[0,-114,.97],[0,-83,.87],[3,-75,.78],[9,-70,.83],[57,-29,.61],[68,-18,.47],[70,-12,.34],[70,12,.44],[68,18,.59],[57,29,.7],[9,70,.93],[3,75,.94],[0,83,1],[0,114,1],[4,123,1],[12,127,1],[75,153,.98],[80,155,1],[88,151,.9]];function Kl(e){const t=new kt({map:e.texture("/ground/rusty_metal_04_diff.webp"),roughness:.59,metalness:.61,envMapIntensity:.97,vertexColors:!0,side:it});return t.onBeforeCompile=o=>{dt(o,e,1.35),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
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
      `)},t}function on(){return{p:[],uv:[],col:[],idx:[]}}function sn(e,t,o,s,n,i){if(!t.p.length)return;const a=new et(ut(t.p,t.idx,t.col,t.uv),o);return a.name=n,a.castShadow=i,a.receiveShadow=!0,i&&a.layers.enable(gt),a.userData.loose=!0,e.put(a,s,!1,139),{g:a.geometry}}function Ea(e,t,o,s,n,i,a){const r=e.p.length/3,h=(c,l,f,d)=>{const u=X(t,o+s*c,l+n,f+i);e.p.push(...u),e.uv.push(f+i,l+n),e.col.push(d,.37,0)};h(-.015,0,0,1.33);for(let c=0;c<6;c++)h(-.001,Math.sin(c*rt/6)*a,Math.cos(c*rt/6)*a,.78);for(let c=0;c<6;c++)e.idx.push(r,r+1+c,r+1+(c+1)%6)}function Zl(e,t,o,s,n,i){const a=t.p.length/3;e.box(X(o,s+i*.018,n-.066),.064,.157,.031,o.heading,3619381),e.box(X(o,s,n),.116,.162,.036,o.heading,3158581);for(const[r,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.p.push(...X(o,s+r*.041,n+h*.059,-.023)),t.uv.push(.53+.036*r,.41+.057*h),t.col.push(1,0,i>0?.48:1);t.idx.push(a,a+1,a+2,a,a+2,a+3)}function Ql(e,t,o,s,n,i,a){const{track:r}=e,{count:h,step:c}=G1(t,o),l=s*(r.width*.5+1.24),f=d=>{const u=t+d*c,m=r.sample(u),p=1-$(0,5.47,Math.min(o-u,u-t)),g=.668+.053*(W(u*.27,s)-.5)-.763*p,y=l+s*(p*.116+.034*W(u*.461,s));return{s:u,t:m,edge:y,h:g}};for(let d=0;d<h;d+=32){const u=on(),m=on(),p=on(),g=[],y=new $s(e);y.bucket=()=>p,p.pos=p.p,p.uv=null;const x=()=>[u.p.length,m.p.length,p.p.length],b=Math.min(h,d+32);let v=-1;for(let S=d;S<b;S++)for(let M=0;M<=2;M++){const k=S*2+M,{s:C,t:_,edge:z,h:A}=f(k/2),D={s:C,t:_,centre:X(_,z,A),hand:M===2?-1:1,first:x()};g.push(D);const P=W(C*.067,s)*.82+.18*W(C*.783,s),j=u.p.length/3;for(const[B,[V,I,N]]of Hl.entries()){const q=X(_,z+s*V*.001,A+I*.001);if(u.p.push(...q),u.uv.push(C*.54,I*62e-5+.467+s*.178),u.col.push(N,P,0),B&&M){const E=j+B,G=v+B;u.idx.push(E-1,E,G-1,G-1,E,G)}}if(v=j,D.last=x(),M===1||M===2&&S+1!==h||A<.12)continue;const T=z+s*.233,L=A+.031,F=X(_,T,0),R=Math.min(A-.38,e.ground(F.x,F.z)-F.y-.14),U=(B,V,I,N,q)=>y.box(X(_,T+s*B,(L+R)*.5,V),I,L-R,N,_.heading,q);U(0,0,.123,.023,5396309),U(0,-.061,.12,.021,7961462),U(0,.061,.118,.016,6514530),y.box(X(_,z+s*.146,A),.123,.186,.157,_.heading,5593171),y.box(X(_,z+s*.06,A),.017,.055,.132,_.heading,9145219),Ea(m,_,z+s*.051,s,A,0,.025);for(const B of[-1,1])for(const V of[-1,1])Ea(m,_,z,s,A+B*.097,V*.067,.022);k%8===4&&A>.54&&Zl(y,u,_,z+s*.058,A+.219,s),D.last=x()}const w=[sn(e,u,n,e.range,"Zinc barrier",!0),sn(e,m,n,47,"Splice bolts",!1),sn(e,p,i,e.range,"Guardrail posts",!0)];a.push({start:t,side:s,from:t+d*c,to:t+b*c,rows:g,parts:w})}}function Jl(e){const t=W1(e.track);if(e.alpine&&t.push([-146,-28,-1],[e.track.length+34,e.track.length+153,-1]),e.forest&&t.push([-124,-31,-1],[e.track.length+45,e.track.length+111,1]),!t.length)return;const o=Kl(e),s=new xt({vertexColors:!0,side:it});s.onBeforeCompile=i=>dt(i,e,.64);const n=[];for(const i of t)Ql(e,...i,o,s,n);e.moveRails=Xl(e,n)}const Ro="#ca291c",qa="#164e88",Tt="#f5f2e3",ls="#141c22",xr=[14,15,2];function t0(e){function t(o,s,n,i,a,r=ls){o.font="900 "+a+"px Arial, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillStyle=r,o.fillText(s,n,i,460)}return De(2048,1024,o=>{function s(n,i,a){o.save(),o.translate(n%4*512,Math.floor(n/4)*256),o.fillStyle=i,o.fillRect(0,0,512,256),a(o),o.restore()}for(let n=0;n<2;n++){const{andes:i}=e;s(n,i?"#f0b80e":Tt,a=>{a.fillStyle=i?ls:Ro,n&&a.transform(-1,0,0,1,512,0),a.beginPath(),a.moveTo(64,0),a.lineTo(260,0),a.lineTo(454,128),a.lineTo(260,256),a.lineTo(64,256),a.lineTo(260,128),a.fill(),a.lineWidth=7,a.strokeStyle="#36372e",a.strokeRect(4,4,504,248)}),s(4+n,i?"#0d6a43":Tt,a=>{a.strokeStyle=i?Tt:ls,a.lineWidth=10,a.strokeRect(9,9,494,238);const r=e.id==="bicaz"?["Lacu Roșu","Bicaz-Chei"]:e.id==="dobrogea"?["Tulcea","Agighiol"]:i?e.signs:["Mărișel","Măguri"];t(a,r[n],256,140,Math.min(100,840/r[n].length),i?Tt:ls)}),s(6+n,qa,a=>{a.strokeStyle=Tt,a.lineWidth=8,a.strokeRect(10,10,492,236),t(a,n?"Păltiniș":"Bâlea Lac",255,137,94,Tt)})}s(8,"transparent",n=>{n.scale(2,1),n.lineJoin="round",n.fillStyle=Tt,n.strokeStyle=Ro,n.lineWidth=20,n.beginPath(),n.moveTo(128,18),n.lineTo(239,227),n.lineTo(17,227),n.closePath(),n.fill(),n.stroke(),t(n,"!",128,157,137)}),s(9,"transparent",n=>{n.scale(2,1),n.fillStyle=Tt,n.strokeStyle=Ro,n.lineWidth=22,n.beginPath(),n.arc(128,128,114,0,Math.PI*2),n.fill(),n.stroke(),t(n,"40",128,139,125)}),e.id==="bicaz"&&s(10,qa,n=>{n.strokeStyle=Tt,n.lineWidth=7,n.strokeRect(10,10,492,236),t(n,"Tunel",256,47,51,Tt),t(n,"Lacu Roșu",256,101,46,Tt),t(n,"Cheile Bicazului",256,151,47,Tt),t(n,"Lungime "+(e.gallery[1]-e.gallery[0])+" m",256,209,43,Tt)});for(const[n,i]of xr.entries())s(i,Tt,a=>{a.fillStyle=Ro,a.fillRect(0,0,512,78),a.save(),a.scale(2.4,1),t(a,"7C",107,44,68,Tt),t(a,1800+n*50,107,147,83),t(a,"m",107,220,53),a.restore()});for(let n=0;n<2;n++)s(12+n,Tt,i=>{i.fillStyle=Ro,i.fillRect(0,0,512,75),i.save(),i.scale(2,1),t(i,"SECTOR",128,43,50,Tt),t(i,String(n+1),128,173,170),i.restore()})},!1)}function e0(e){e.sightLines=[];const t=[],o=[],s=[],n={};let i;function a(h,c,l,f,d,u,m=!0,p=0){const g=X(h,c,l,p),y=u===8||u===9;if(m){e.sightLines.push({x:g.x,z:g.z,heading:h.heading,width:f});const w=X(h,c,l,p+.096),S=e.ground(w.x,w.z);(!i||Math.hypot(i.x-w.x,i.z-w.z)>.02)&&(i=e.course?.post({x:w.x,z:w.z,y:S},.05,g.y-S+d*.5,"sign",19+f*d*5,732)),i&&(i.faceWidth=Math.max(i.faceWidth||0,f),i.h=Math.max(i.h,g.y-S+d*.5)),e.details.active=i,e.details.box([w.x,(g.y+S)*.5-.12,w.z],.065,g.y-S+.35,.065,h.heading,9803922),y||e.details.box(X(h,c,l,p+.036),f,d,.058,h.heading,7567220);for(const M of y?[]:[-1,1])e.details.box(X(h,c,l+d*.36*M,p+.074),f*.87,.034,.022,h.heading,10066840),e.details.box(X(h,c,l+d*.36*M,p-.004),.015,.015,.013,h.heading,10067097)}const x=u%4,b=3-Math.floor(u/4),v=t.length/3;for(const[w,S]of[[0,0],[1,0],[1,1],[0,1]]){const M=(w-.5)*f;t.push(g.x+M*Math.cos(h.heading),g.y+(S-.5)*d,g.z+M*Math.sin(h.heading)),s.push((x+.009+.982*w)*.25,(b+.016+.968*S)*.25)}o.push(v,v+1,v+2,v,v+2,v+3),Ye(n,e.details.active,v*3,t.length),e.details.active=null}function r(){const h=globalThis.document?.createElement?t0(e.track):null,c=new xt({map:h,side:it,alphaTest:.49});c.onBeforeCompile=f=>dt(f,e,1.9);const l=new et(ut(t,o,null,s),c);$e(l,n),l.userData.obstacle=!0,l.castShadow=!1,l.receiveShadow=!0,l.layers.enable(es),e.group.add(l)}return{put:a,finish:r}}function o0(e){const{track:t,forest:o,alpine:s,details:n}=e,i=t.width/2,a=e0(e);if(Vl(e),t.circuit&&ql(e),!t.circuit)for(let r=0;r<t.splits.length;r++){const h=t.sample(t.splits[r]);a.put(h,(t.edge?.(h.s,1)??i)+1.04,1.44,.65,.82,12+r)}if(e.andes)return a.finish();if(Jl(e),s){if(a.put(t.sample(48),i+1.5,2.04,2.3,.77,6),t.gallery){const r=t.sample(t.gallery[0]-38);a.put(r,i+1.31,1.52,.88,.88,9),a.put(r,i+1.31,2.5,1.03,1.03,8)}for(let r=81;r<t.length;r+=47){if(t.falls&&Math.abs(r-t.falls)<11||t.gallery&&r>t.gallery[0]-1&&r<t.gallery[1]+1)continue;const h=t.sample(r),c=-Zo(r)*(i+.99);n.active=e.course?.post(X(h,c),.046,1.89,"post",6,151),n.box(X(h,c,.84),.067,2,.067,h.heading,12893609),n.box(X(h,c,1.68),.07,.42,.07,h.heading,11741208),n.active=null}for(const[r,h]of xr.entries()){const c=1800+50*r,l=t.points.find(d=>d.y+t.startAltitude>c);if(!l)continue;const f=i+.93;n.active=e.course?.box(X(l,f),.475,.34,.935,l.heading,"stone",140,5e3),n.box(X(l,f,.35),.47,1.12,.33,l.heading,14605256),n.box(X(l,f,.84),.475,.19,.34,l.heading,11415584),a.put(l,f,.55,.457,.76,h,!1,-.181)}}else e.steppe?(a.put(t.sample(48),i+1.77,1.81,2.34,.81,4),a.put(t.sample(2647),i+1.68,1.81,2.47,.85,5)):e.gorge?(a.put(t.sample(54),i+1.67,1.91,2.6,.89,4),a.put(t.sample(278),i+1.53,1.87,2.03,1.32,10),a.put(t.sample(300),i+1.05,1.65,.85,.85,9),a.put(t.sample(2976),i+1.67,1.91,2.6,.89,5)):o?a.put(t.sample(53),i+1.5,1.71,2.3,.77,7):(a.put(t.sample(66),i+1.67,1.91,2.6,.89,4),a.put(t.sample(1680),i+1.67,1.91,2.6,.89,5));for(let r=34-4*(o?34:22);r<t.length+116;r+=o?34:22){if(e.gorge&&(r>235&&r<334||r>1170&&r<2881)||r<34&&r>-31||r>t.length-12&&r<t.length+29||t.falls&&Math.abs(r-t.falls)<13||t.gallery&&r>t.gallery[0]-1&&r<t.gallery[1]+1||t.bridge&&r>t.bridge[0]-6&&r<t.bridge[1]+6)continue;const h=t.sample(r);for(const c of s?[-Zo(r)]:[-1,1]){const l=(i+(o?1.07:.89))*c;if(e.hamlet){const f=X(h,l);if(e.hamlet.clear(f.x,f.z,1.19))continue}n.active=e.course?.post(X(h,l),.077,.864,"post",9,241),n.box(X(h,l,.342),.135,1.05,.094,h.heading,15066327),n.box(X(h,l,.642),.141,.272,.098,h.heading,2435368),n.box(X(h,l,.64,-.054),.08,.099,.022,h.heading,c===1?12920342:14934223),n.active=null}}for(const r of t.notes){if(r.severity>4&&!r.hairpin)continue;const h=r.dir==="left"?1:-1,c=r.hairpin?6:r.severity<3?4:2;for(let l=0;l<c;l++){const f=t.sample(r.s+r.len*(.19+.57*l/(c-1))),d=h*(i+(s?1.35:1.55));a.put(f,d,1.43,.68,.78,h===1?1:0)}r.hairpin&&a.put(t.sample(r.s-32),i+1.13,1.37,.74,.72,8)}a.finish()}const xe=Object.fromEntries(Object.entries($1).map(([e,t])=>{if(!Mo[e])return[e,t];const o=[...t];return Mo[e].names.forEach((s,n)=>o[Mo[e].from+n]=s),[e,Array.from(o,s=>s??"")]})),vr=e=>/^(asfalto|destapado|grava$|roca_via|cemento_|losa_)/.test(e),nn=(e,t)=>e*32768+t,En=3,qn=4,s0=xe.a.map(e=>vr(e)?2:["anden","patio","i_qanden"].includes(e)?1:e==="prado"?En:e==="pasto"?qn:0),n0=(e,t)=>e.sheet==="a"?s0[t]:e.sheet==="b"?1:0;function a0({meshes:e,route:t},o,s){const n=e.filter(r=>r.tier==="far"&&r.sheet.startsWith("o-")),i=e.filter(r=>r.tier==="far"&&/^l(-|ejos$)/.test(r.sheet)),a=an([...e.filter(r=>r.sheet.startsWith("fondo")),...n],256,()=>32,o,i.length?an(i,1024,()=>64,o,s).height:s,i);return an(e.filter(r=>r.tier==="ground"),32,(r,h)=>t.distance(r*32+16,h*32+16)<66?64:16,o,a.height,n)}function an(e,t,o,s,n,i=[]){const a=new Map;function r(d,u){const m=nn(d,u);let p=a.get(m);if(!p){const g=o(d,u);p={n:g,step:t/g,h:new Float32Array((g+1)**2).fill(NaN),kind:new Uint8Array((g+1)**2)},a.set(m,p)}return p}const h=(d,u,m,p)=>{if(Math.abs(m-p)<.7)return m>p;const g=s(d,u).y;return Math.abs(m-g)<Math.abs(p-g)};for(const d of[...e,...i]){if(d===i[0])for(const y of a.values())y.open=y.h.map(x=>x===x?0:1);const{position:u,index:m,layer:p}=d,g=i.includes(d);for(let y=0;y<m.length;y+=3){const x=m[y]*3,b=m[y+1]*3,v=m[y+2]*3,w=u[x],S=u[x+1],M=u[x+2],k=u[b]-w,C=u[b+1]-S,_=u[b+2]-M,z=u[v]-w,A=u[v+1]-S,D=u[v+2]-M,P=k*D-_*z;if(Math.abs(P)<1e-5||Math.abs(P)<.25*Math.hypot(C*D-_*A,P,k*A-C*z))continue;const j=n0(d,p[m[y]]),T=w+Math.min(0,k,z),L=w+Math.max(0,k,z),F=M+Math.min(0,_,D),R=M+Math.max(0,_,D);for(let U=Math.floor((T-.001)/t);U<=Math.floor((L+.001)/t);U++)for(let B=Math.floor((F-.001)/t);B<=Math.floor((R+.001)/t);B++){if(g&&!a.has(nn(U,B)))continue;const{n:V,step:I,h:N,kind:q,open:E}=r(U,B),G=Math.max(0,Math.ceil((T-U*t)/I-.001)),O=Math.min(V,Math.floor((L-U*t)/I+.001)),H=Math.max(0,Math.ceil((F-B*t)/I-.001)),Y=Math.min(V,Math.floor((R-B*t)/I+.001));for(let Z=H;Z<=Y;Z++)for(let nt=G;nt<=O;nt++){const Q=U*t+nt*I,ct=B*t+Z*I,st=Q-w,vt=ct-M,ht=(st*D-vt*z)/P,zt=(k*vt-_*st)/P;if(ht<-.002||zt<-.002||ht+zt>1.002)continue;const _t=S+ht*C+zt*A,bt=nt+Z*(V+1);(g?!E[bt]||N[bt]>=_t:N[bt]===N[bt]&&!h(Q,ct,_t,N[bt]))||(N[bt]=_t,q[bt]=j)}}}}for(const[d,{n:u,step:m,h:p}]of a){const g=Math.floor(d/32768+.5),y=d-g*32768;let x=[];for(let b=0;b<p.length;b++)p[b]!==p[b]&&x.push(b);for(;x.length&&x.length<p.length;){const b=[];for(const v of x){const w=v%(u+1),S=(v-w)/(u+1);let M=0,k=0;for(const[C,_]of[[-1,0],[1,0],[0,-1],[0,1]]){if(w+C<0||S+_<0||w+C>u||S+_>u)continue;const z=p[v+C+_*(u+1)];z===z&&(M+=z,k++)}k&&b.push([v,M/k])}if(!b.length)break;for(const[v,w]of b)p[v]=w;x=x.filter(v=>p[v]!==p[v])}for(const b of x){const v=b%(u+1);p[b]=n(g*t+v*m,y*t+(b-v)/(u+1)*m)}}const c=(d,u)=>a.get(nn(Math.floor(d/t),Math.floor(u/t)));function l(d,u){const m=c(d,u);if(!m)return n(d,u);const{n:p,step:g,h:y}=m,x=(d-Math.floor(d/t)*t)/g,b=(u-Math.floor(u/t)*t)/g,v=Math.min(p-1,Math.floor(x)),w=Math.min(p-1,Math.floor(b)),S=x-v,M=b-w,k=v+w*(p+1);return(y[k]*(1-S)+y[k+1]*S)*(1-M)+(y[k+p+1]*(1-S)+y[k+p+2]*S)*M}function f(d,u){const m=c(d,u);if(!m)return 0;const{n:p,step:g,kind:y}=m;return y[Math.round((d-Math.floor(d/t)*t)/g)+Math.round((u-Math.floor(u/t)*t)/g)*(p+1)]}return{height:l,kind:f}}let Na=Promise.resolve();function i0(e,t,{fetched:o,open:s}){const n=e.map(i=>o(i));for(const i of n)i.catch(()=>{});return Promise.all(n.map((i,a)=>Na=Na.catch(()=>{}).then(async()=>{const r=await s(await i);try{t(r,a)}finally{r.close()}})))}const r0={async fetched(e){const t=await fetch(e);if(!t.ok)throw Error("HTTP "+t.status);return t.blob()},open:e=>createImageBitmap(e).catch(async()=>{const t=new Image,o=URL.createObjectURL(e);return t.close=()=>{URL.revokeObjectURL(o),t.src=""},t.src=o,await t.decode(),t})};function c0(e,t,o){if(!Nt||!globalThis.createImageBitmap){const n=new Yi(e);t.forEach((i,a)=>n.load(i,r=>o(r,a)));return}if(!t.length)return;const s=t[0];e.itemStart(s),i0(t.map(n=>e.resolveURL(n)),o,r0).catch(n=>{console.error(n),e.itemError(s)}).finally(()=>e.itemEnd(s))}const Et=512,Oa=4,fs="1.2",l0=/^(ladrillo|ladrillo_hueco|panete|lad_osc|lad_ocr|concreto)$/;function f0(e){const t=[...new Set(Object.values(Xi))].length,o=new Hi(new Uint8Array(Et*Et*4*t),Et,Et,t);return o.wrapS=o.wrapT=ae,o.minFilter=be,o.magFilter=Gt,o.generateMipmaps=!0,new Yi(e.loader).load("/circunvalar/pista/relieve.webp",s=>{const n=document.createElement("canvas");n.width=n.height=Et;const i=n.getContext("2d",{willReadFrequently:!0});for(let a=0;a<t;a++)i.drawImage(s,a%Oa*Et,Math.floor(a/Oa)*Et,Et,Et,0,0,Et,Et),o.image.data.set(i.getImageData(0,0,Et,Et).data,a*Et*Et*4);o.needsUpdate=!0,o.onUpdate=()=>{o.image.data=null,o.onUpdate=null}}),o}function h0(e,t){const o=(t??xe[e].map((s,n)=>n)).map(s=>{const n=xe[e][s];return Xi[n]??(l0.test(n)?-1:-2)});for(;o.length%4;)o.push(-2);return o}function d0(e,t,o){t.facadeRelief??=f0(t);const s=t.texture("/ground/white_plaster_02_diff.webp");Object.assign(e.uniforms,{relief:{value:t.facadeRelief},grain:{value:s},zenith:{value:new ft(t.climate.sky).multiplyScalar(t.climate.street?.35:1)}});const n=Array.from({length:o.length/4},(i,a)=>`vec4(${o.slice(4*a,4*a+4).map(r=>r.toFixed(1)).join()})`);e.fragmentShader=`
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
        here=${fs}*t*t;
        found=textureGrad(relief,vec3(spotUV+inward*here,kind),spanX,spanY).r*${fs};
        if(here>=found)break;
        before=here;
      }
      for(int i=0;i<4;i++){
        float mid=(before+here)*.5;
        if(mid>=textureGrad(relief,vec3(spotUV+inward*mid,kind),spanX,spanY).r*${fs})here=mid;else before=mid;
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
            dark=max(dark,smoothstep(.01,.06,here-up-textureGrad(relief,vec3(spotUV+outward*up,kind),spanX,spanY).r*${fs}));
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
  `)}const Nn={a:["/circunvalar/pista/a0.webp","/circunvalar/pista/a1.webp","/circunvalar/pista/a2.webp"],b:["/circunvalar/pista/b0.webp","/circunvalar/pista/b1.webp"],c:["/circunvalar/pista/c0.webp"],h:["/circunvalar/pista/h0.webp","/circunvalar/pista/h1.webp","/circunvalar/pista/h2.webp"],l:["/circunvalar/pista/luces.webp","/circunvalar/pista/luces1.webp","/circunvalar/pista/luces2.webp","/circunvalar/pista/luces3.webp"]},br={pintura:"/circunvalar/pista/pintura.webp",senales:"/circunvalar/pista/senales.webp",fondo0:"/circunvalar/pista/fondo0.webp",fondo1:"/circunvalar/pista/fondo1.webp",fondo2:"/circunvalar/pista/fondo2.webp",fondo3:"/circunvalar/pista/fondo3.webp",fondo4:"/circunvalar/pista/fondo4.webp",fondo5:"/circunvalar/pista/fondo5.webp",fondo6:"/circunvalar/pista/fondo6.webp",i_rmural:"/circunvalar/pista/i_rmural.webp",i_rtoreto:"/circunvalar/pista/i_rtoreto.webp",i_rvolqueta:"/circunvalar/pista/i_rvolqueta.webp",estaciones:"/circunvalar/pista/estaciones.webp"},On={...Jr,...Z1,...K1,...H1,...X1,...Y1},Wa={a:1024,b:512,c:512,h:512,l:512};for(const e in Mo)Nn[e][Mo[e].from/{a:16,b:64,c:32}[e]]=Mo[e].page;Object.assign(br,{bordes:"/circunvalar/cerros/bordes.webp",rotulos:"/circunvalar/cerros/rotulos.webp",letreros_n:"/circunvalar/norte/letreros.webp",letreros_c:"/circunvalar/calera/letreros.webp",letreros_s:"/circunvalar/septima/letreros.webp",letreros_y:"/circunvalar/yerbabuena/letreros.webp",letreros_t:"/circunvalar/tocancipa/letreros.webp",castillo_muro:"/circunvalar/yerbabuena/castillo_muro.webp",castillo_det:"/circunvalar/yerbabuena/castillo_det.webp"},Object.fromEntries(Object.entries(On).map(([e,[t]])=>[e,t])));function u0(e,t){const o=Wa[t]/({half:2,quarter:4}[e.textures]??1),s=e.trackLayers?.[t]??xe[t].map((u,m)=>m),n=s.length,i=t==="c",a=new Uint8Array(o*o*4*n),r=new Hi(a,o,o,n);if(r.colorSpace=Kt,r.wrapS=r.wrapT=ae,r.minFilter=be,r.magFilter=Gt,r.generateMipmaps=!0,r.anisotropy=8,!globalThis.document?.createElementNS)return r;const h=Wa[t],c=4096/h/(i?2:1),l=c*(4096/h),f=[...new Set(s.map(u=>Math.floor(u/l)))].filter(u=>Nn[t][u]);let d=f.length;return c0(e.loader,f.map(u=>Nn[t][u]),(u,m)=>{const p=f[m],g=document.createElement("canvas");g.width=o*(i?2:1),g.height=o;const y=g.getContext("2d",{willReadFrequently:!0}),x=h*(i?2:1);y.imageSmoothingQuality="high";for(let b=0;b<l;b++){const v=s.indexOf(p*l+b);if(v<0)continue;y.drawImage(u,b%c*x,Math.floor(b/c)*h,x,h,0,0,g.width,o);const w=y.getImageData(0,0,g.width,o).data,S=v*o*o*4;if(!i)a.set(w,S);else for(let M=0;M<o;M++)for(let k=0;k<o;k++){const C=4*(k+2*o*M),_=S+4*(k+o*M);a[_]=w[C],a[_+1]=w[C+1],a[_+2]=w[C+2],a[_+3]=w[C+4*o]}}g.width=g.height=0,--d===0&&(r.needsUpdate=!0,r.onUpdate=()=>{r.image.data=null,r.onUpdate=null})}),r}const rn=["pasto","prado","bosque","tierra","monte","paramo","hojarasca"],yr={near:".3*smoothstep(.6,1.,vFogDepth/edge)",far:`.78*smoothstep(900.,4600.,vFogDepth)*
        (1.-smoothstep(plain,plain+90.,(cameraPosition-vViewPosition*mat3(viewMatrix)).y))`};function Ga(e,t,o){if(o==="far"&&t.survey.horizon){e.uniforms.airReach=t1(t.climate),e.fragmentShader=e1+e.fragmentShader.replace("#include <fog_fragment>",`
      #ifdef USE_FOG
        gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,airVeil(vFogDepth));
      #endif`);return}e.uniforms.edge=t.edge,e.uniforms.plain={value:2660-t.survey.datum},e.fragmentShader=`uniform float edge,plain;
`+e.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
    #ifdef USE_FOG
      gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,${yr[o]});
    #endif`)}function p0(e){e.edge={value:2600};const t={},o=new Map,s=(d,u)=>{const m=xe[d].indexOf(u);return e.trackLayers?.[d]?e.trackLayers[d].indexOf(m):m},n=qe(e)?[]:[".3",".9"],i=e.track.settled?-1:s("c","hojarasca_via"),a=rn.map(d=>s("a",d)).filter(d=>d>=0);a.length||a.push(-1);const r=d=>t[d]??=u0(e,d);function h(d,u,m){const p=d==="c",g=r(d),y=new xt({side:p?it:Ln,alphaTest:p?.42:0,...m&&{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}}),x=e.textures==="full"&&!p&&d!=="h"&&h0(d,e.trackLayers?.[d]),b=d==="a"?e.texture("/ground/leafy_grass_diff.webp"):null,v=d==="a"&&e.survey.cover?rn.filter(M=>M!=="tierra").map(M=>s("a",M)).filter(M=>M>=0):[],w=d==="a"&&!e.survey.cover?["pasto","prado"].map(M=>s("a",M)).filter(M=>M>=0):[],S=d==="a"&&e.track.land==="septima"?s("a","anden"):-1;return y.onBeforeCompile=M=>{dt(M,e),Ut(M,e),u&&Ga(M,e,u),M.uniforms.layers={value:g},M.uniforms.sward={value:b},M.vertexShader=`attribute float layer;varying vec3 vPlace;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlace=vec3(uv,layer);`),M.fragmentShader=`precision highp sampler2DArray;uniform sampler2DArray layers;uniform sampler2D sward;varying vec3 vPlace;
`+M.fragmentShader.replace("#include <map_fragment>",`
          float slice=floor(vPlace.z+.5);
          vec4 texel=texture(layers,vec3(vPlace.xy,slice));
          ${d==="a"?`
            // Blades and stones for the ground close to the camera.
            if(slice==${a.map(z=>z.toFixed(1)).join("||slice==")}){
              vec3 spot=cameraPosition-vViewPosition*mat3(viewMatrix);
              float close=1.-smoothstep(9.,46.,length(vViewPosition));
              vec3 blades=texture2D(sward,spot.xz*.37).rgb;
              texel.rgb*=mix(1.,.45+4.4*dot(blades,vec3(.25,.62,.13)),close*${w.length?`(slice==${w.map(z=>z.toFixed(1)).join("||slice==")}?.45:.8)`:".8"});
              texel.rgb*=1.32;
              ${w.length?`if(slice==${s("a","bosque").toFixed(1)})texel.rgb*=1.35;   // undergrowth of the avenue
`:""}              ${w.length?`
              // The city mows the verges of the avenue: brighter grass, drier in patches.
              if(slice==${w.map(z=>z.toFixed(1)).join("||slice==")}){
                float worn=smoothstep(.7,1.5,texture2D(sward,spot.xz*.021).g/.11);
                texel.rgb*=${e.climate.street?"mix(vec3(1.15,1.3,1.05),vec3(1.2,1.25,1.1),worn)":"mix(vec3(1.38,1.88,.72),vec3(1.95,1.98,.95),worn)"};
              }`:""}
            }`:""}
          ${S>=0?`
            // Pavements of the Séptima: old grey concrete in slabs of a metre, stained by the traffic.
            if(slice==${S.toFixed(1)}){
              texel=texture(layers,vec3(vPlace.xy*.5,slice));
              float stain=texture2D(sward,vPlace.xy*.043).g+texture2D(sward,vPlace.yx*.0117+.37).g;
              texel.rgb=mix(texel.rgb,vec3(dot(texel.rgb,vec3(.3,.59,.11))),.45)*vec3(.7,.67,.61)*clamp(.72+2.*stain,.72,1.12);
            }`:""}
          ${p&&i>=0?`
            // Pine needles swept to the kerb: a dusty brown, not a rust red.
            if(slice==${i.toFixed(1)})texel.rgb=mix(texel.rgb,vec3(dot(texel.rgb,vec3(.3,.59,.11))),.45)*vec3(.88,.86,.84);`:""}
          ${m&&e.track.land==="septima"?`
            // White road paint stays white. Only the yellow keeps its colour.
            texel.rgb*=mix(vec3(1.),vec3(1.5,1.5,1.72),1.-smoothstep(.45,.7,(texel.r-texel.b)/max(.01,texel.r)));
            // The orange line of the bus lane has faded to salmon.
            if(texel.r>.6&&texel.g<.35*texel.r)texel.rgb=vec3(.85,.3,.15);`:""}
          diffuseColor*=texel;
          ${p?`
            // Coverage shrinks with every mip level. Keep thin bars solid.
            diffuseColor.a*=1.+.6*smoothstep(12.,70.,length(vViewPosition));`:""}
        `),x&&d0(M,e,x);const k=d==="a"&&rn.filter(z=>z!=="tierra").map(z=>s("a",z)).filter(z=>z>=0),[C,_]=v.length&&!qe(e)?n:[".5","1.5"];if(k?.length&&Cs(M,e,`(${k.map(z=>"slice=="+z.toFixed(1)).join("||")}?${C}:0.)`,_),v.length&&Hs(M,e,v.map(z=>"slice=="+z.toFixed(1)).join("||"),"diffuseColor*=texel;"),v.length&&!qe(e)&&(M.fragmentShader=M.fragmentShader.replace("#include <normal_fragment_begin>",`
        #include <normal_fragment_begin>
        if(${v.map(z=>"slice=="+z.toFixed(1)).join("||")}){
          vec3 level=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
          normal=level*sign(dot(level,normal)+.0001);
        }`)),v.length&&!e.track.settled){const z=A=>"("+(A.map(D=>s("a",D)).filter(D=>D>=0).map(D=>"slice=="+D.toFixed(1)).join("||")||"false")+")";ma(M,e,z(["tierra","roca","roca_clara"]),z(["pasto","prado","bosque","monte","paramo","hojarasca"]))}},y.customProgramCacheKey=()=>(w.length&&e.climate.street?"mown-night-":w.length?"mown-":"")+"bogota-track-"+(e.track.scrub?"scrub-":e.track.grazed?"grazed-":e.track.settled?e.track.land==="septima"?"septima-":"settled-":"")+(S>=0?"worn-":"")+(m?"mark-":"")+d+u+(e.survey.horizon?"wide":"")+(d==="a"?a:i)+(x||"")+(x&&e.climate.street?"night":"")+(v.length?"land"+v+(e.track.settled?"":"cut"):""),y.addEventListener("dispose",()=>{g.dispose(),e.facadeRelief?.dispose()}),y}function c(){const d=new kt({color:1583655,roughness:.16,metalness:0,envMapIntensity:1.6});return d.onBeforeCompile=u=>{u.uniforms.waterClock=e.lampUniforms.rainClock,u.fragmentShader=`uniform float waterClock;
`+u.fragmentShader.replace("#include <normal_fragment_maps>",`
        vec3 spot=cameraPosition-vViewPosition*mat3(viewMatrix);
        float away=length(vViewPosition),calm=1./(1.+away*.006);
        vec2 chop=vec2(sin(spot.x*.9+spot.z*.37+waterClock*1.3)+sin(spot.x*.31-spot.z*.77-waterClock*.8),
          sin(spot.z*1.1-spot.x*.43+waterClock*1.1)+sin(spot.z*.27+spot.x*.69+waterClock*.7));
        normal=normalize((viewMatrix*vec4(chop.x*.022*calm,1.,chop.y*.022*calm,0.)).xyz);`)},d.customProgramCacheKey=()=>"reservoir",d}function l(d,u){const m=e.texture(br[d]),p=d.startsWith("fondo")||!!On[d];m.flipY=!1,m.anisotropy=8;const g=new xt({map:m,side:p?Ln:it}),y=d==="bordes"&&!!e.survey.cover,x=!!On[d]&&!!e.survey.cover;p&&!x&&g.color.setScalar(1.75),(d==="senales"||d==="bordes"||d==="rotulos"||d==="estaciones")&&(g.alphaTest=.45),d==="bordes"&&Object.assign(g,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),d.startsWith("i_r")&&Object.assign(g,{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),d==="pintura"&&g.color.setRGB(...e.survey.cover?[1.75,1.62,1.45]:[2.35,2.18,1.95]),d==="pintura"&&Object.assign(g,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});const b=d==="rotulos"||d.startsWith("letreros"),v=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 if(!gl_FrontFacing)diffuseColor.rgb=vec3(.21,.22,.22);`)};return g.onBeforeCompile=w=>{dt(w,e,d==="senales"?1.9:1),Ut(w,e),b&&v(w),x&&Hs(w,e,d.startsWith("o-")?"near":"remote"),y&&Hs(w,e,"vMapUv.y<5./6."),y&&!e.track.settled&&ma(w,e,"(vMapUv.y>=5./6.)","false"),(x||d==="bordes")&&Cs(w,e,...n),u&&Ga(w,e,u)},g.customProgramCacheKey=()=>"bogota-plain-"+(e.track.scrub?"scrub-":e.track.grazed?"grazed-":e.track.settled?e.track.land==="septima"?"septima-":"settled-":"")+(d==="senales")+(b?"plate":"")+(d==="bordes")+u+(y?"fringe"+(e.track.settled?"":"cut"):x?d.startsWith("o-")?"land":"remote":""),g}function f(){const d=new At({uniforms:{layers:{value:r("l")},density:{value:e.scene.fog.density},power:{value:1.15*e.climate.street}},transparent:!0,depthWrite:!1,blending:Te,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`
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
        }`});return d.addEventListener("dispose",()=>t.l.dispose()),d}return{asphalt:()=>r("a"),paved:()=>e.survey.cover?[]:["asfalto_uni","asfalto_dual","asfalto_doble","asfalto_lat"].map(d=>s("a",d)).filter(d=>d>=0),hillPaved:()=>!e.survey.cover||qe(e)?[]:["asfalto_choachi","asfalto_liso","asfalto_gris","losa_calera"].map(d=>s("a",d)).filter(d=>d>=0),patched:()=>s("a","asfalto_gris"),loose:()=>["destapado","destapado_pasto","grava","roca_via"].map(d=>s("a",d)).filter(d=>d>=0),of(d,u){const m=d!=="l"&&u in yr?u:"",p=u==="mark",g=d+m+(p?"mark":"");return o.has(g)||o.set(g,d==="l"?f():d==="agua"?c():xe[d]?h(d,m,p):l(d,m)),o.get(g)}}}const m0={bogota:{fixed:[],added:[[-1496457,-1131703,198156,-27],[-1501596,-1131031,197725,52],[-1494354,-1128387,198507,-97],[-1510668,-1127438,196481,184],[-1487194,-1112157,201749,134],[-1444816,-1111717,211531,49],[-1485618,-1106071,202124,199],[-1481171,-1085728,204299,168],[-1466529,-1004598,221064,-88],[-1465165,-1002975,221272,-51],[-1470059,-971239,224438,116],[-1472192,-969179,224749,74],[-1478229,-962228,225408,99],[-1460281,-885944,237679,-98],[-1414308,-805038,246795,-279],[-1404821,-804053,247634,260],[-1403290,-802117,247863,203],[-1401636,-794666,248758,156],[-754360,-712072,332857,1],[-778797,-701629,330949,26],[-586771,-696525,338007,60],[-611428,-686429,337077,-228],[-613213,-684971,337124,-247],[-624081,-683783,336891,311],[-615481,-683253,337198,-255],[-618059,-681068,337205,-164],[-528947,-643871,333724,130],[-530989,-636749,333223,131],[-486363,-565103,330233,-140],[-474586,-531831,330461,254],[-469883,-528626,330195,271],[-421722,-484182,328603,-228],[-424612,-480522,329105,-204],[-208617,-480057,312137,-23],[8084,-459871,286148,264],[5215,-459746,286597,-254],[4456,-457247,286876,-131],[11234,-456025,285655,230],[6243,-453886,287148,-98],[14104,-452975,285350,226],[15167,-450651,285198,163],[14767,-447934,284829,122],[1136,-446111,287548,-264],[-1263,-444130,287977,-214],[13930,-440912,284383,-151],[-3810,-440510,288292,-216],[14587,-437337,284195,-141],[-9064,-434640,289075,101],[12886,-432184,283827,-203],[-412050,-431514,328095,-256],[12176,-430267,283781,-195],[-387868,-428569,326865,137],[-259518,-428362,318581,-71],[15445,-426791,283395,-5],[20987,-423126,282986,-149],[-386394,-422195,326823,-105],[-269927,-420846,320063,-212],[21539,-420113,282953,-144],[21486,-416706,282868,-164],[21409,-413297,282846,-148],[-382496,-412692,326434,-118],[22204,-410442,282823,-101],[-381385,-410012,326355,-99],[23938,-408341,282773,-89],[25197,-405711,282681,-128],[25897,-403013,282541,-126],[-378855,-400795,326252,194],[26957,-400187,282403,-111],[-377925,-398367,326352,194],[-118011,-397418,307790,-98],[-376994,-395938,326270,194],[30611,-392869,281539,-111],[31154,-388743,281234,-205],[25748,-386790,280986,79],[26276,-384658,280694,-133],[27072,-382824,280455,-116],[-301145,-372034,325748,-239],[48611,-370050,276216,-218],[46874,-368022,276479,-261],[43879,-366793,276688,-284],[51567,-366455,275227,-196],[-330855,-365353,327806,253],[-329021,-363511,327836,220],[39553,-362999,277051,-185],[49195,-361790,274695,-175],[27727,-361064,278660,-188],[37508,-360774,277157,-283],[-327890,-360675,327836,58],[33811,-360651,277331,72],[-320439,-360575,327779,11],[-325217,-360055,327872,277],[49369,-359716,274552,-128],[67235,-359252,269625,-215],[-322387,-359201,327924,309],[27268,-357657,278589,-163],[68458,-356177,268624,-198],[30358,-355505,277652,113],[26901,-354021,278467,-173],[28991,-352576,277819,119],[25917,-351328,278397,-203],[66080,-351004,268372,-141],[29186,-349805,277862,-178],[24674,-348349,278214,217],[61192,-348168,270228,-203],[27425,-347677,278073,-257],[45956,-347566,273911,-117],[47078,-344856,273715,-109],[-72287,-343626,303961,-203],[50169,-342087,273578,-73],[53093,-339799,273348,-98],[-48613,-339640,301465,-217],[-55775,-339561,302189,218],[-51731,-337321,301944,-281],[52591,-335801,272934,-213],[67665,-334928,268276,-159],[56779,-334889,271023,105],[-366812,-334080,330255,123],[50851,-332615,272930,-216],[52427,-328173,271473,-235],[2714,-263272,268092,273],[5692,-262160,267959,269],[12506,-259570,267707,292],[23577,-259422,267279,271],[33100,-242114,266206,-78],[37186,-235624,265789,-94],[38880,-233417,265627,-90],[42722,-225517,265126,199],[45227,-222029,264853,-77],[46396,-217448,264614,-162],[44174,-209577,264377,152],[46384,-202056,264700,191],[43781,-186264,266045,115],[41164,-169720,267205,-181],[39995,-164651,267117,-181],[38975,-161167,266944,-187],[37622,-156479,266800,-198],[36397,-154391,266860,-198],[-425728,-143677,320424,-14],[15130,-123194,268622,95],[10615,-113403,268797,-195],[8250,-110947,268915,112],[7876,-107338,268959,-177],[-11447,-82355,269893,94],[-483025,-43938,312095,65],[-10208,56285,265244,83],[-12194,57710,265628,131],[-539376,65392,300713,-177],[-13343,77893,265880,128],[-14732,80649,265564,104],[-542349,84927,298911,-136],[-17801,93306,264758,-166],[-19272,97874,264753,129],[-20698,99580,264853,150],[-19730,104576,264658,106],[-20064,107962,264627,148],[-542421,109831,297911,131],[-21592,109929,264832,148],[-19657,113419,264396,-120],[-23309,123629,263468,145],[-21816,126587,262069,131],[-549633,153719,298267,94],[-27005,154902,262383,-179],[-550350,156641,298604,-220],[-72480,164700,265440,4],[-61406,167198,264925,-45],[-70665,167456,265198,256],[-57440,173934,265104,238],[-54136,173956,265146,-37],[-50907,174755,265047,-28],[-49578,176827,264918,256],[-560960,186556,298672,104],[-114090,236361,267986,-211],[-574657,239766,291360,51],[-576751,253008,290675,165],[-576493,262534,291566,197],[-577448,267108,292028,84],[-582703,281994,294311,144],[-584391,298632,295570,82],[-134486,305168,264994,104],[-133584,307846,265075,-171],[-594732,317725,296076,148],[-598535,323443,295334,102],[-598953,325547,295436,105],[-600541,333444,295351,-189],[-602202,336263,295088,-133],[-604880,342807,294888,105],[-605156,344798,295080,81],[-605433,349380,295015,-208],[-153700,350968,265488,138],[-607340,352457,295353,-210],[-610970,352938,295401,120],[-608999,354889,295586,-178],[-154634,363026,264397,-183],[-594199,381904,299184,-299],[-599490,382803,298759,29],[-601572,384548,298695,-313],[-566590,409140,302204,195],[-564545,413999,302255,204],[-563405,416290,302216,195],[-171264,416413,260647,73],[-172724,420114,260987,-282],[-561282,421469,301981,194],[-557327,429391,301333,222],[-555727,431778,301107,242],[-534406,432848,299782,-287],[-540617,432939,300223,28],[-537376,433373,299938,-297],[-543246,433549,300356,13],[-552022,434500,300634,274],[-549120,434579,300705,281],[-546730,434942,300514,305],[-527556,435804,299313,-160],[-530723,439928,299151,-248],[-534068,442176,298942,-254],[-537425,442239,298708,61],[-538239,444524,298710,-251],[-544973,451251,297763,155],[-544716,454599,297486,156],[-243875,455452,268030,269],[-246416,455691,268309,-213],[-241946,456414,267882,237],[-542972,460686,297023,226],[-238455,463150,267225,234],[-537802,464706,296594,250],[-235575,465369,266794,282],[-232362,466187,266635,278],[-225603,466677,266680,-20],[-229715,467170,266460,282],[-249562,467206,269030,-183],[-533234,468120,296259,251],[-223424,468827,266172,285],[-251778,469392,269582,134],[-529731,470753,295941,249],[-250894,471739,269398,-191],[-216449,473845,265569,204],[-251791,475477,269619,-161],[-510451,478196,295170,292],[-505714,478212,295155,-61],[-251291,478497,269751,-147],[-502856,482263,295013,-131],[-251366,482384,270112,-177],[-252735,485044,270208,-237],[-254521,487100,270588,-185],[-501966,488812,294913,186],[-254476,490259,270901,-154],[-500809,491152,294594,193],[-254883,495618,270945,-179],[-255240,497495,271394,-116],[-251825,501522,271837,-121],[-251353,505811,272134,-152],[-251396,508063,272288,-165],[-479487,510119,292560,219],[-251684,511942,272493,-172],[-476847,513181,292195,243],[-252472,515607,271985,-225],[-256616,517427,273002,-299],[-457127,517429,291098,-310],[-460166,517864,291275,-297],[-454665,518178,290743,256],[-267769,518570,273831,-3],[-260498,518736,273206,-259],[-272822,519113,274227,26],[-263542,519974,273542,-294],[-266016,520063,273648,306],[-276372,520302,274498,35],[-279035,520474,274719,-5],[-282378,522499,275009,-262],[-275559,522574,274502,-280],[-451191,523409,290629,206],[-284634,524878,275265,-206],[-449707,526149,290513,217],[-429822,528513,288705,217],[-445008,529637,290116,288],[-438519,529705,289605,-274],[-287208,530476,275741,-209],[-409759,532962,286673,290],[-379892,533169,284377,48],[-413131,533694,286446,-282],[-288523,533812,275981,-182],[-406886,534210,286285,281],[-369467,534426,283659,307],[-367395,534813,283591,302],[-424273,535004,288043,-60],[-362809,535195,283223,294],[-404129,535450,286295,284],[-417195,535488,287241,-253],[-357005,535786,282820,308],[-354358,536024,282614,307],[-383471,536140,284720,85],[-352336,536194,282478,311],[-400539,536332,286105,279],[-288279,536751,276226,-120],[-347186,537216,282060,262],[-421624,537321,287768,313],[-396155,537458,285717,281],[-419509,537533,287308,-271],[-345021,539315,281766,188],[-342756,541049,281734,-158],[-289033,541776,277347,169],[-344744,542726,281524,138],[-288717,543946,277026,125],[-345404,545952,281266,127],[-289740,546508,276991,101],[-345719,549867,280991,179],[-291799,550649,277094,-262],[-293996,551695,277203,-292],[-299210,552092,277600,-312],[-345130,552437,280877,220],[-302288,552874,277914,-274],[-304437,554154,277868,-260],[-342382,554431,280470,262],[-340637,555558,280244,268],[-306710,555561,277974,-258],[-337229,556909,280159,273],[-334200,557748,280064,300],[-330982,558534,279508,297],[-312381,558820,278308,-269],[-328138,558976,279367,296],[-323917,559328,279146,300],[-318538,560077,279035,308],[-321579,560125,278778,302]]},calera:{fixed:[[61371,-37964,26902],[61134,-37667,26901],[60873,-37409,26899],[60611,-37152,26895],[60349,-36895,26888],[60080,-36628,26880],[59816,-36372,26873],[59552,-36119,26870],[59289,-35863,26872],[58550,-35209,26897],[54490,-33859,26820],[54845,-33726,26820],[55188,-33597,26819],[55533,-33470,26818],[55889,-33337,26819],[56630,-33266,26834],[56247,-33236,26824]],added:[[1046645,-1039281,295575,-141],[1081492,-1032671,299465,-13],[1078721,-1032200,299369,-9],[1086905,-1031622,299746,-9],[1076298,-1031440,299285,16],[1038462,-1026502,294549,-311],[1034731,-1026184,294120,-284],[1031905,-1024275,293790,-225],[1097126,-1024175,300799,-61],[1099572,-1021295,301075,-94],[1030633,-1020959,293586,-181],[1027954,-1017725,293325,109],[1029225,-1015639,293288,-171],[1026199,-1013668,292984,113],[1023634,-1009634,292571,111],[1021472,-1002930,292403,-226],[1013276,-990481,291074,-237],[1010551,-986318,290631,-213],[1009035,-983767,290393,-188],[1007690,-981423,290188,-220],[998733,-973878,288953,53],[1000854,-972866,289167,-248],[995378,-971237,288577,-264],[988920,-965334,287901,121],[987549,-961647,287709,115],[974751,-951993,286372,42],[971455,-951354,286053,18],[965671,-949977,285621,72],[963294,-947053,285346,94],[959252,-937063,284397,80],[956120,-935078,284040,49],[952741,-929470,283700,149],[952467,-926592,283619,116],[951513,-924670,283538,91],[948154,-917646,283097,-187],[947069,-914545,282974,-196],[942968,-908862,282698,131],[940499,-901257,282074,172],[931928,-879884,281431,-209],[929090,-877381,281600,-272],[924921,-866303,282052,-108],[925838,-862136,282073,-137],[913848,-853405,282904,53],[883707,-822513,284952,112],[882360,-819335,285090,86],[882665,-800524,285019,-154],[881901,-797691,284976,-213],[880025,-795209,284965,-249],[877409,-793203,284974,-260],[874394,-779706,285353,-178],[870254,-770394,285095,-204],[869144,-768173,285010,-213],[867854,-765476,284896,-190],[866535,-762920,284813,-199],[865091,-760502,284790,-201],[862877,-756746,284858,-196],[862560,-737244,284545,-188],[860304,-730705,284715,-160],[854807,-714029,285167,-200],[851311,-703103,285341,-186],[844755,-678962,284716,-173],[838963,-667524,284207,-224],[836977,-664310,284108,-200],[835137,-661221,283971,-200],[833857,-659073,283865,-211],[828795,-654153,283674,105],[820121,-645038,283198,32],[818589,-642641,283072,-305],[814531,-640837,282802,-268],[810169,-635590,282435,-236],[808175,-632761,282399,-221],[806504,-630086,282403,-216],[801992,-622607,282064,-210],[800681,-620268,281900,-197],[799231,-617906,281731,-237],[796300,-613282,281407,-224],[793657,-609116,281045,-195],[791776,-606729,280827,-221],[789163,-603942,280639,-245],[786809,-601483,280545,-224],[784386,-598981,280432,-211],[782498,-596939,280282,-209],[779917,-594129,280002,-232],[773235,-586828,279398,-221],[767727,-580899,279180,-231],[761768,-574529,279235,-223],[759249,-571849,279093,-232],[756713,-569129,278967,-244],[754518,-566829,278902,-242],[748983,-563176,278994,98],[746258,-560005,279181,74],[743259,-556675,279431,83],[714824,-538181,278899,70],[676833,-484602,273851,-147],[677236,-481177,273861,-174],[677348,-476748,273834,-135],[676261,-469224,273639,-182],[673861,-464895,273483,-244],[665785,-456045,273102,-243],[655295,-447604,272334,-291],[649549,-446647,271940,-273],[646158,-444986,271675,-251],[643407,-442602,271466,-213],[641476,-440465,271301,-221],[638766,-435796,271034,-205],[637871,-433205,270956,-198],[636697,-429290,270824,-165],[623200,-390420,269090,110],[582799,-345546,268965,-220],[580775,-342873,268950,-236],[576390,-338614,268754,-250],[-24777,1083222,266648,97],[-46874,1112092,266261,101],[-48124,1114710,266229,113]]},septima:{fixed:[[10748,-104812,25972],[10535,-104633,25969],[10759,-104478,25972],[10256,-104409,25966],[10503,-104289,25966],[9965,-104201,25961],[10101,-103983,25957],[9588,-103914,25953],[9857,-103804,25951],[9305,-103674,25947],[9632,-103640,25946],[9048,-103407,25941],[8813,-103103,25936],[8621,-102785,25930],[8463,-102452,25925],[8335,-102103,25919],[8246,-101724,25911],[8184,-101374,25904],[8129,-101020,25896],[8046,-100675,25887],[7906,-100371,25874],[7695,-100084,25859],[7458,-99797,25842],[7606,-99635,25841],[7221,-99518,25826],[7410,-99399,25827],[6976,-99266,25813],[6740,-99008,25802],[7049,-98947,25805],[6510,-98712,25792],[6801,-98635,25793],[6344,-98504,25784],[6600,-98382,25783],[6063,-98183,25773],[6221,-97954,25766],[5824,-97910,25772],[6047,-97686,25765],[5632,-97664,25776],[5879,-97413,25768],[5446,-97358,25777],[5691,-97087,25768],[5260,-97002,25778],[5512,-96736,25767],[5035,-96519,25780],[5293,-96265,25769],[4865,-96151,25779],[5098,-95846,25768],[4704,-95804,25778],[4963,-95555,25768],[4585,-95544,25777],[4829,-95265,25768],[4430,-95206,25776],[4702,-94990,25767],[4310,-94947,25775],[4180,-94661,25774],[4496,-94538,25767],[4051,-94380,25773],[4377,-94278,25767],[3919,-94096,25773],[4209,-93915,25768],[3734,-93690,25773],[4053,-93577,25768],[3549,-93291,25774],[3856,-93159,25769],[3381,-92928,25776],[3650,-92706,25771],[3259,-92663,25777],[3523,-92431,25772],[3139,-92403,25778],[3370,-92063,25772],[2971,-92008,25777],[3260,-91800,25771],[2777,-91512,25772],[3129,-91490,25768],[3025,-91194,25764],[2637,-91076,25770],[2935,-90901,25761],[2558,-90800,25769],[2856,-90597,25757],[2489,-90522,25767],[2784,-90228,25752],[2412,-90224,25766],[2353,-89943,25765],[2729,-89931,25751],[2649,-89395,25758],[2232,-89308,25762],[2182,-89026,25761],[2596,-88998,25758],[2103,-88571,25758],[2533,-88489,25752],[2488,-88205,25750],[2012,-88141,25753],[2429,-87867,25747],[1906,-87703,25747],[2365,-87534,25743],[1801,-87324,25740],[2270,-87204,25739],[1695,-86981,25734],[2175,-86886,25733],[2070,-86576,25727],[1549,-86547,25728],[1955,-86317,25723],[1425,-86173,25726],[1724,-85921,25720],[1324,-85883,25723],[1643,-85655,25720],[1195,-85511,25728],[1557,-85375,25722],[1460,-85112,25723],[1057,-85079,25736],[1350,-84806,25726],[975,-84805,25741],[1241,-84481,25732],[855,-84430,25747],[1154,-84203,25737],[752,-84121,25751],[609,-83705,25757],[981,-83664,25748],[862,-83330,25755],[445,-83260,25767],[772,-83057,25761],[308,-82842,25777],[685,-82774,25766],[191,-82459,25779],[582,-82455,25770],[37,-82036,25782],[390,-82025,25773],[-89,-81789,25785],[220,-81731,25776],[-241,-81511,25788],[29,-81414,25780],[-411,-81219,25788],[-150,-81130,25781],[-606,-80915,25787],[-326,-80854,25782],[-770,-80663,25786],[-516,-80557,25783],[-937,-80401,25786],[-692,-80280,25782],[-1136,-80078,25785],[-850,-80030,25781],[-1315,-79796,25784],[-1002,-79779,25780],[-1487,-79542,25785],[-1151,-79532,25779],[-1652,-79292,25786],[-1310,-79287,25779],[-1824,-79030,25788],[-1511,-79e3,25780],[-1689,-78723,25781],[-2049,-78691,25789],[-2398,-78284,25787],[-2008,-78279,25780],[-2646,-78081,25785],[-2282,-77998,25778],[-2282,-77998,25778],[-3022,-77803,25781],[-2586,-77762,25774],[-3364,-77561,25778],[-2874,-77555,25771],[-3174,-77348,25770],[-3714,-77315,25777],[-3422,-77181,25772],[-4052,-77033,25780],[-3725,-76944,25773],[-3985,-76597,25774],[-4144,-76172,25775],[-4486,-75970,25789],[-4219,-75846,25781],[-4555,-75678,25792],[-4307,-75440,25786],[-4613,-75383,25795],[-4380,-75103,25791],[-4680,-75036,25799],[-4448,-74790,25794],[-4744,-74715,25802],[-4512,-74457,25798],[-4778,-74406,25805],[-4541,-73992,25802],[-4794,-73950,25808],[-4531,-73715,25805],[-4801,-73641,25811],[-4782,-73342,25814],[-4495,-73293,25811],[-4767,-73011,25822],[-4471,-72877,25821],[-4743,-72649,25833],[-4453,-72551,25832],[-4712,-72284,25846],[-4429,-72174,25845],[-4699,-71992,25858],[-4419,-71870,25855],[-4695,-71673,25872],[-4423,-71467,25871],[-4708,-71356,25888],[-4445,-71148,25886],[-4742,-71045,25905],[-4466,-70868,25898],[-4780,-70727,25918],[-4492,-70491,25912],[-4790,-70405,25929],[-4513,-70150,25924],[-4823,-69874,25948],[-4538,-69658,25942],[-4846,-69595,25956],[-4590,-69272,25952],[-4885,-69171,25961],[-4623,-68944,25955],[-4907,-68889,25960],[-4637,-68586,25953],[-4914,-68575,25959],[-4914,-68261,25956],[-4631,-68229,25946],[-4608,-67808,25932],[-4891,-67753,25940],[-4590,-67529,25921],[-4863,-67198,25916],[-4562,-67185,25906],[-4532,-66826,25891],[-4825,-66807,25899],[-4791,-66371,25887],[-4499,-66356,25878],[-4471,-66070,25875],[-4755,-65891,25882],[-4441,-65736,25871],[-4731,-65452,25877],[-4427,-65391,25868],[-4705,-65051,25876],[-4395,-65020,25867],[-4660,-64642,25876],[-4309,-64462,25867],[-4538,-64139,25874],[-4238,-64118,25867],[-4426,-63739,25868],[-4135,-63707,25864],[-4339,-63406,25861],[-3997,-63183,25851],[-4246,-63035,25853],[-3906,-62899,25846],[-4168,-62711,25850],[-3817,-62527,25845],[-4075,-62361,25848],[-3749,-62220,25841],[-4004,-62046,25845],[-3695,-61880,25836],[-3991,-61551,25841],[-3721,-61393,25834],[-4062,-61167,25840],[-3806,-61037,25838],[-4191,-60740,25843],[-3913,-60694,25846],[-4022,-60344,25858],[-4321,-60327,25856],[-4144,-59947,25873],[-4492,-59771,25877],[-4257,-59557,25887],[-4588,-59379,25890],[-4342,-59112,25891],[-4653,-58960,25894],[-4369,-58799,25887],[-4365,-58466,25882],[-4647,-58395,25883],[-4352,-58180,25877],[-4641,-58015,25877],[-4336,-57860,25871],[-4629,-57669,25874],[-4329,-57546,25866],[-4324,-57260,25864],[-4600,-57230,25872],[-4334,-56875,25863],[-4633,-56797,25872],[-4430,-56494,25863],[-4780,-56430,25872],[-4563,-56205,25861],[-5007,-56085,25869],[-4735,-55928,25858],[-4916,-55691,25854],[-5314,-55644,25865],[-5079,-55464,25852],[-5239,-55228,25852],[-5630,-55134,25866],[-5400,-54963,25853],[-5774,-54883,25868],[-5557,-54661,25854],[-5974,-54458,25867],[-5697,-54356,25855],[-5813,-54101,25854],[-6132,-54090,25859],[-5942,-53819,25849],[-6328,-53713,25846],[-6591,-53367,25833],[-6228,-53354,25828],[-6430,-53125,25817],[-6835,-53097,25822],[-6699,-52837,25808],[-7180,-52690,25814],[-6882,-52623,25804],[-7321,-52443,25815],[-7123,-52177,25803],[-7436,-52114,25816],[-7481,-51812,25815],[-7201,-51785,25805],[-7511,-51490,25815],[-7225,-51388,25805],[-7538,-50905,25812],[-7242,-50880,25808],[-7561,-50615,25815],[-7243,-50580,25810],[-7581,-50339,25821],[-7299,-50203,25816],[-7411,-49813,25826],[-7724,-49768,25839],[-7837,-49493,25852],[-7559,-49418,25842],[-7699,-49127,25860],[-7699,-49127,25860],[-8078,-49042,25879],[-7945,-48724,25887],[-8307,-48716,25901],[-8484,-48470,25917],[-8166,-48398,25907],[-8718,-48096,25938],[-8866,-47758,25944],[-8608,-47676,25930],[-8963,-47328,25936],[-8689,-47315,25929],[-8711,-46911,25920],[-8995,-46734,25915],[-8731,-46539,25907],[-9031,-46319,25899],[-8801,-46053,25889],[-9121,-45837,25878],[-8860,-45762,25877],[-9193,-45539,25867],[-8939,-45385,25862],[-9277,-45239,25858],[-9277,-45239,25858],[-9054,-44919,25850],[-9130,-44632,25843],[-9505,-44474,25843],[-9505,-44474,25843],[-9225,-44346,25836],[-9358,-44023,25832],[-9358,-44023,25832],[-9653,-44021,25844],[-9743,-43753,25847],[-9477,-43693,25835],[-9477,-43693,25835],[-9545,-43386,25840],[-9844,-43242,25858],[-9573,-43031,25851],[-9862,-42882,25869],[-9592,-42712,25861],[-9883,-42515,25879],[-9616,-42306,25869],[-9904,-42151,25883],[-9636,-41953,25870],[-9940,-41719,25877],[-9695,-41376,25857],[-9984,-41336,25866],[-9746,-40996,25847],[-10027,-40966,25858],[-10054,-40666,25856],[-9784,-40637,25844],[-10058,-40360,25858],[-9772,-40282,25846],[-10011,-40039,25858],[-9713,-39962,25846],[-9918,-39647,25855],[-9598,-39508,25844],[-9826,-39292,25855],[-9519,-39206,25846],[-9726,-38912,25860],[-9429,-38873,25852],[-9649,-38603,25866],[-9351,-38536,25860],[-9587,-38272,25874],[-9298,-38076,25868],[-9569,-37863,25878],[-9301,-37521,25866],[-9571,-37512,25875],[-9568,-37152,25870],[-9304,-37074,25860],[-9574,-36859,25867],[-9297,-36652,25859],[-9579,-36498,25868],[-9615,-36127,25871],[-9380,-36049,25866],[-9803,-35799,25878],[-9499,-35786,25870],[-9994,-35600,25886],[-9740,-35467,25878],[-10208,-35391,25898],[-10022,-35179,25889],[-10437,-35169,25910],[-10245,-34971,25900],[-10712,-34903,25921],[-10468,-34747,25911],[-10920,-34641,25922],[-10712,-34459,25917],[-11153,-34218,25918],[-10896,-34115,25912],[-11264,-33879,25914],[-10988,-33804,25905],[-11328,-33574,25916],[-11045,-33347,25908],[-11333,-33021,25926],[-11056,-32907,25916],[-11339,-32721,25928],[-11065,-32467,25916],[-11350,-32248,25925],[-11075,-32050,25913],[-11354,-31841,25921],[-11375,-31566,25920],[-11097,-31545,25911],[-11428,-31277,25919],[-11145,-31264,25911],[-11279,-30888,25910],[-11612,-30812,25918],[-11429,-30511,25908],[-11757,-30459,25919],[-11507,-30258,25909],[-11837,-30096,25922],[-11524,-29926,25913],[-11530,-29645,25916],[-11844,-29527,25927],[-11557,-29231,25920],[-11842,-29174,25930],[-11848,-28881,25932],[-11570,-28768,25921],[-11853,-28568,25933],[-11572,-28368,25922],[-11858,-28247,25934],[-11572,-28055,25923],[-11855,-27967,25934],[-11572,-27666,25925],[-11853,-27647,25935],[-11855,-27320,25936],[-11573,-27288,25928],[-11565,-26928,25929],[-11850,-26807,25936],[-11561,-26553,25928],[-11572,-26266,25928],[-11833,-26259,25934],[-11572,-25970,25927],[-11812,-25965,25932],[-11555,-25660,25927],[-11774,-25619,25931],[-11511,-25363,25929],[-11731,-25215,25931],[-11462,-25021,25933],[-11697,-24898,25933],[-11413,-24699,25937],[-11657,-24539,25938],[-11365,-24391,25938],[-11613,-24198,25943],[-11301,-24095,25937],[-11521,-23873,25942],[-11214,-23832,25933],[-11097,-23575,25929],[-11409,-23572,25938],[-11308,-23297,25933],[-10977,-23265,25924],[-11201,-22995,25926],[-10832,-22757,25912],[-11104,-22725,25920],[-10990,-22392,25909],[-10685,-22260,25896],[-10812,-21868,25890],[-10490,-21716,25873],[-10382,-21444,25860],[-10638,-21377,25868],[-10269,-21159,25851],[-10541,-21107,25858],[-10164,-20892,25845],[-10421,-20761,25850],[-10002,-20490,25839],[-10307,-20426,25844],[-9854,-20109,25835],[-10105,-19902,25840],[-9732,-19756,25835],[-9983,-19613,25840],[-9640,-19469,25837],[-9854,-19307,25842],[-9546,-19118,25843],[-9745,-18989,25848],[-9497,-18840,25848],[-9679,-18662,25855],[-9461,-18547,25853],[-9438,-18226,25856],[-9644,-18199,25860],[-9622,-17859,25857],[-9410,-17842,25852],[-9598,-17507,25849],[-9351,-17477,25843],[-9575,-17147,25839],[-9298,-17090,25832],[-9272,-16751,25821],[-9544,-16723,25827],[-9527,-16430,25818],[-9240,-16332,25809],[-9502,-16038,25809],[-9202,-15773,25795],[-9480,-15751,25803],[-9455,-15432,25797],[-9175,-15394,25787],[-9155,-15115,25782],[-9422,-15006,25790],[-9130,-14803,25777],[-9403,-14607,25785],[-9088,-14461,25773],[-9347,-14197,25781],[-9038,-14167,25771],[-8978,-13867,25769],[-9262,-13838,25778],[-8879,-13484,25767],[-9148,-13416,25776],[-8760,-13153,25767],[-8657,-12887,25767],[-8951,-12862,25776],[-8512,-12569,25768],[-8816,-12560,25775],[-8692,-12295,25775],[-8370,-12267,25770],[-8561,-12010,25776],[-8213,-11935,25774],[-8430,-11725,25779],[-8054,-11590,25779],[-8281,-11425,25782],[-7910,-11282,25783],[-8126,-11143,25786],[-7764,-10975,25787],[-7971,-10884,25788],[-7803,-10641,25790],[-7551,-10576,25792],[-7393,-10310,25800],[-7505,-10226,25800],[-7263,-9992,25808],[-7372,-9938,25808],[-7315,-9620,25817],[-7211,-9489,25819],[-7309,-9263,25823],[-7263,-8900,25829],[-7131,-8532,25830],[-7024,-8260,25826],[-6918,-7963,25821],[-6772,-7645,25817],[-6621,-7318,25812],[-6483,-6992,25807],[-6341,-6661,25803],[-6206,-6328,25800],[-6090,-5967,25799],[-6090,-5966,25799],[-6006,-5584,25795],[-6006,-5584,25795],[-5968,-5279,25792],[-5941,-4961,25791],[-5921,-4665,25791],[-5909,-4351,25791],[-5889,-3987,25792],[-5890,-3606,25793],[-5903,-3294,25797],[-5920,-2973,25801],[-5925,-2653,25803],[-5929,-2052,25803],[-5917,-1690,25796],[-5861,-1334,25785],[-5819,-972,25779],[-5933,15,25772],[-6056,351,25770],[-6270,831,25769],[-6404,1140,25768],[-6535,1452,25768],[-1909,57282,25852]],added:[[72405,-991499,257999,-235],[-48110,-741570,257910,156],[-44573,-730923,258007,-159],[-43916,-716686,258475,-158],[-54695,-554315,258494,86],[-72131,-510888,257912,-145],[-84669,-478964,259114,-223],[-89539,-475560,259260,104],[-113697,-324684,259119,185],[-118723,-266061,259195,159],[-108821,-230290,259036,-153],[-105601,-219705,258695,-133],[-107526,-216270,258643,191],[-91935,-159885,257850,-176],[-57021,-6416,257640,-155],[-64988,17703,257545,-169],[-63299,24015,257481,-104],[-60128,35931,257614,-163],[-61461,39865,257602,-211],[-62794,42442,257608,-193],[-63960,44783,257637,-202],[-66455,49563,257629,-194],[-68914,54275,257673,-206],[-70237,56820,257728,-199],[-71534,59565,257800,-196],[-73035,65007,257924,-160],[-73329,67786,258003,-159],[-73757,70553,258012,-158],[-75810,73342,258102,143],[-74585,78569,258179,-165],[-74747,81229,258209,-149],[-75077,94187,257886,-152],[-74943,96596,257731,-154],[-74587,99305,257597,-146],[-73873,102238,257468,-124],[-69644,114166,257302,-124],[-67717,122991,257363,-137],[-67362,125789,257252,-140],[-66465,132120,257180,-139],[-65824,136468,257128,-139],[-65214,140392,257135,-135],[-63890,144457,257134,-122],[-61745,149123,257188,-115],[-60665,153452,257261,-140],[-58618,161560,257473,-100],[-55578,165959,257706,-101],[-51382,174280,257888,-140],[-51153,177117,258001,-146],[-51929,182634,258160,-187],[-54175,187584,258283,-199],[-54016,200197,258463,-120],[-51079,208775,258374,-123],[-50141,213505,258282,-125],[-49218,218718,258277,-137],[-49228,221635,258245,-152],[-51278,230260,258151,-197],[-52878,235894,257990,-180],[-51869,241953,257732,-84],[-50333,243748,257706,-80],[-46225,247875,257585,-90],[-47079,250173,257617,205],[-43681,255600,257373,-126],[-41880,260655,257293,-90],[-40223,262647,257381,-82],[-36128,267422,257410,-101],[-33868,270477,257418,-93],[-28899,277122,257494,-82],[-20712,289124,257843,-98],[-19232,292259,257861,-113],[-18148,294871,257860,-116],[-17183,297420,257861,-123],[-15859,310626,257742,-188],[-17840,316434,257631,-205],[-18874,318929,257595,-193],[-20994,323539,257526,-195],[-22994,331441,257418,-167],[-23569,334176,257393,-166],[-24201,337108,257344,-173],[-26366,339647,257373,148],[-26325,349868,257348,-159],[-26718,353316,257314,-174],[-27284,362181,257318,-154],[-27940,368188,257373,-159],[-28770,373369,257536,-163],[-33032,390394,257548,-159],[-33264,395172,257477,-157],[-33256,401062,257444,-144],[-33253,407177,257455,-158],[-33267,412768,257450,-157],[-33236,419254,257556,-151],[-33143,423862,257587,-145],[-33302,429961,257480,-156],[-32224,434893,257473,-126],[-29797,440257,257441,-112],[-27996,445232,257423,-123],[-28438,450944,257415,169],[-27566,454999,257381,170],[-25369,458322,257274,-142],[-24510,465465,257250,-141],[-24088,468410,257325,-130],[-23671,471285,257375,-143],[-24555,476560,257538,159],[-20969,489684,257952,-151],[-21473,513484,257647,-176],[-23349,519907,257523,-182],[-24480,524713,257448,-153],[-24475,530635,257431,-144],[-23899,540486,257375,-130],[-22849,543175,257368,-124],[-19990,553824,257697,-156],[-21754,557292,257900,157],[-19263,562368,258030,-147],[-17136,580569,258498,-172],[-19589,583068,258670,151],[-17321,587121,258722,-144],[-16746,594924,259046,-170],[-19230,600466,259259,181],[-15538,606248,259174,-146],[-18418,609383,259053,152],[-15126,611487,258863,-152],[-15008,616570,258579,-182],[-15588,627488,258047,-154],[-15849,630006,257956,-169],[-18755,630407,258061,134],[-17049,636183,257911,-156],[-18579,642443,258009,-162],[-20047,647232,258008,-186],[-22001,653139,258024,-166],[-25036,654043,258153,99],[-22776,655514,258006,-177],[-26526,664240,258062,-216],[-28519,666866,258070,-227],[-32459,671379,258116,-226],[-36597,672345,258252,86],[-34090,673647,258162,-226],[-39210,677114,258231,115],[-37819,681169,258247,-181],[-40949,681650,258244,122],[-38910,684071,258233,-170],[-39852,686852,258231,-185],[-40963,695939,258068,-137],[-41116,698658,258006,-175],[-41296,704405,257936,-146],[-44013,706255,258034,146],[-41205,710268,257820,-176],[-43919,710677,257902,149],[-43783,714665,257806,148],[-42345,721768,257566,-185],[-40209,724347,257472,-144],[-42954,724946,257517,-190],[-44936,726041,257487,134],[-43796,728490,257437,-195],[-40043,735053,257089,-179],[-41972,743211,256997,152],[-43480,764772,256928,-178],[-46400,776240,256935,-206],[-80249,885146,257216,-203],[-72833,953142,256590,-146],[-71480,968462,256703,-133],[-68117,972385,256673,-132]]},yerbabuena:{fixed:[],added:[[506959,107034,256136,156],[508836,109337,256119,-186],[508238,113946,256130,-172],[504758,122722,256032,142],[504222,126181,255917,132],[503748,129466,255811,144],[497049,153839,256313,121],[495113,164529,256519,-182],[489970,170943,256673,132],[488916,173217,256712,104],[485477,180661,256793,123],[486167,184174,256835,-182],[485119,186444,256880,-191],[483697,189528,256955,-209],[473054,201274,257478,75],[475955,201348,257420,-232],[470562,203584,257517,94],[460186,212938,257441,53]]},tocancipa:{fixed:[[103768,-61621,25676],[103646,-61550,25675],[103565,-61261,25678],[102772,-60593,25723],[102617,-60194,25741],[102434,-60051,25746],[102268,-59788,25754],[102089,-59585,25759],[101801,-59328,25764],[102729,-59209,25725],[101507,-59081,25765],[102385,-59027,25732],[101258,-58865,25765],[102043,-58848,25739],[101016,-58654,25765],[100986,-58440,25763],[100748,-58394,25765],[101109,-58264,25752],[100762,-58208,25763],[100503,-58114,25765],[100926,-57996,25752],[100554,-57961,25763],[100281,-57811,25766],[100748,-57733,25752],[100293,-57563,25765],[100097,-57486,25767],[100569,-57483,25754],[100411,-57213,25754],[100400,-56891,25753],[100219,-56485,25754],[100056,-56078,25754],[99281,-55435,25765],[99015,-53385,25749],[98211,-52624,25772],[98094,-52326,25774],[98025,-51771,25778],[97859,-51713,25779],[97740,-51389,25781],[97634,-51067,25782],[97524,-50698,25783],[97420,-50336,25785],[97225,-49593,25786],[97134,-49245,25787],[97037,-48880,25788],[96945,-48543,25789],[96842,-48181,25791],[96736,-47831,25793],[96634,-47530,25793],[96521,-47234,25792],[96391,-46936,25789],[96232,-46609,25783],[96047,-46284,25774],[95842,-45953,25761],[95616,-45628,25748],[96116,-45458,25731],[95293,-45204,25730],[95882,-45129,25721],[95007,-44867,25716],[95632,-44827,25711],[95079,-44745,25717],[94712,-44569,25704],[95364,-44536,25699],[94428,-44312,25693],[95091,-44259,25686],[94139,-44032,25681],[93915,-43800,25671],[93631,-43493,25659],[93293,-43092,25645],[92148,-41387,25632],[91971,-41101,25635],[91793,-40805,25638],[91509,-40342,25644],[91328,-40051,25647],[91139,-39754,25650],[89464,-36810,25660],[89592,-36616,25659],[89286,-36517,25662],[89417,-36339,25659],[89099,-36209,25663],[89267,-36103,25660],[88910,-35902,25664],[89003,-35687,25661],[88779,-35331,25662],[88845,-35181,25662],[88294,-35174,25665],[87858,-34505,25664],[87631,-34176,25664],[87408,-33842,25663],[87364,-33519,25663],[87091,-33340,25663],[87487,-33276,25662],[87340,-32787,25660],[87074,-32364,25658],[85661,-31017,25649],[85231,-29657,25636],[84074,-28616,25647],[83886,-28329,25649],[83698,-28029,25651],[83516,-27726,25653],[83341,-27418,25655],[83184,-27119,25656],[83026,-26803,25656],[82868,-26480,25657],[82708,-26158,25657],[80438,-21613,25665],[80217,-21149,25666],[80072,-20849,25667],[80055,-20522,25667],[80401,-20431,25655],[79848,-20427,25667],[79922,-20276,25667],[80129,-20186,25653],[79785,-20016,25666],[79993,-19910,25651],[80145,-19910,25651],[79504,-19764,25666],[79655,-19760,25666],[79864,-19647,25649],[79965,-19544,25648],[79327,-19414,25664],[79723,-19360,25646],[79154,-19072,25663],[79457,-18823,25641],[78976,-18722,25663],[78799,-18372,25662],[78477,-17718,25663],[78992,-17593,25634],[78809,-17237,25633],[78207,-17136,25665],[78627,-16888,25633],[78440,-16534,25633],[78256,-16192,25633],[78069,-15848,25633],[77892,-15521,25634],[77275,-15289,25676],[77727,-15195,25634],[77287,-15006,25677],[77568,-14859,25635],[76927,-14587,25677],[77392,-14478,25636],[76756,-14234,25677],[77222,-14108,25637],[77047,-13733,25638],[75300,-10479,25690],[74690,-7406,25685],[74576,-7080,25683],[74447,-6707,25679],[74318,-6329,25676],[74192,-5957,25672],[74060,-5567,25670],[73083,-4550,25667],[72967,-4210,25667],[71286,2437,25660],[71115,2532,25659],[71181,2769,25658],[70994,2888,25657],[70346,3554,25660],[70881,3575,25657],[70701,3682,25658],[70264,3823,25662],[70756,3942,25659],[70176,4140,25665],[70624,4312,25662],[70094,4458,25668],[70499,4677,25666],[69998,4884,25673],[70395,5037,25670],[69936,5316,25679],[70316,5470,25675],[70030,5697,25685],[69886,5754,25686],[70261,5879,25680],[69980,6128,25693],[69838,6157,25693],[70207,6275,25685],[69905,6560,25702],[69757,6590,25701],[70152,6672,25689],[69790,6982,25710],[69172,8258,25727],[67822,10921,25728],[65406,13341,25751],[65104,13650,25746],[64800,13957,25742],[64501,14255,25739],[64252,14503,25737],[63995,14758,25736],[64601,14883,25727],[64043,15236,25723],[63860,15604,25722],[59688,18572,25765],[60142,18951,25748],[59801,19169,25748],[59449,19367,25746],[59082,19539,25742],[58711,19692,25737],[58349,19834,25730],[56042,20184,25678],[55734,20302,25672],[55806,20421,25672],[55391,20434,25665],[55447,20559,25666],[55041,20566,25660],[55664,20623,25661],[55887,20685,25664],[55095,20691,25660],[54680,20700,25656],[55327,20749,25656],[54743,20822,25656],[54328,20827,25654],[55468,20841,25657],[54990,20876,25652],[53965,20945,25653],[54380,20953,25654],[55105,20978,25653],[54652,21002,25650],[53597,21061,25654],[54012,21074,25653],[54745,21113,25650],[54315,21128,25648],[53649,21188,25653],[53227,21196,25656],[54382,21249,25648],[53978,21255,25648],[53282,21321,25656],[52860,21331,25659],[54026,21382,25648],[52906,21459,25659],[50896,21976,25687],[48865,22464,25717],[48527,22521,25720],[48969,22583,25718],[47840,22625,25723],[47484,22676,25723],[47128,22724,25723],[46772,22767,25723],[46351,22808,25724],[46025,22836,25724],[45699,22862,25725],[45395,22886,25725],[44996,22917,25726],[44517,22955,25726],[33289,22960,25729],[44078,22993,25727],[45597,23007,25725],[43640,23035,25727],[43328,23067,25728],[43027,23100,25728],[32540,23118,25725],[32175,23148,25725],[42446,23163,25729],[31812,23187,25724],[47188,23188,25730],[41881,23227,25730],[46829,23237,25730],[45423,23252,25733],[41563,23266,25731],[46459,23281,25731],[36121,23293,25736],[41174,23314,25731],[46133,23317,25732],[36473,23336,25736],[32036,23342,25730],[45814,23350,25733],[41937,23357,25730],[31735,23383,25730],[45435,23387,25734],[32077,23475,25729],[38824,23505,25735],[30067,23514,25727],[41956,23559,25740],[42805,23615,25738],[29749,23648,25728],[42447,23648,25738],[42096,23682,25739],[35513,23711,25735],[41750,23715,25740],[41399,23749,25741],[41061,23782,25741],[36288,23792,25737],[29427,23799,25729],[40702,23815,25742],[36560,23825,25738],[40348,23847,25742],[36918,23870,25739],[39997,23877,25742],[29417,23957,25729],[29105,23964,25730],[28836,24116,25730],[29071,24137,25729],[28552,24296,25730],[28773,24317,25729],[29302,24394,25734],[28963,24436,25734],[28263,24490,25729],[29049,24542,25733],[27992,24694,25727],[26585,26330,25706],[26287,26470,25705],[26073,26736,25703],[26209,26784,25703],[26347,26943,25709],[26523,26947,25709],[25847,27014,25702],[26020,27018,25703],[26280,27226,25709],[26099,27228,25709],[25595,27307,25702],[26030,27515,25709],[25127,27812,25704],[25745,27834,25710],[24931,28010,25706],[25455,28142,25710],[24527,28395,25709],[25159,28440,25712],[24521,28585,25711],[24287,28788,25712],[23930,28911,25714],[24589,28970,25715],[23654,29140,25715],[23367,29366,25717],[23078,29577,25718],[22772,29786,25720],[22598,30060,25722],[20368,31166,25733],[20019,31350,25734],[19726,31511,25735],[20679,31512,25735],[19431,31681,25737],[20298,31713,25736],[19914,31912,25737],[19003,31942,25738],[18652,32161,25738],[18325,32366,25738],[18602,32595,25739],[18320,32745,25739],[17512,32861,25737],[17988,32925,25738],[17157,33055,25736],[17686,33088,25737],[16882,33189,25736],[17223,33327,25736],[16541,33357,25735],[16792,33540,25735],[16359,33749,25734],[15095,34072,25735],[15329,34247,25734],[14689,34272,25735],[15048,34385,25735],[14770,34522,25735],[14467,34671,25735],[14167,34819,25735],[13857,34972,25735],[13550,35123,25735],[12757,35210,25735],[13217,35285,25735],[12507,35336,25735],[12257,35462,25734],[12600,35587,25734],[12264,35752,25734],[11919,35924,25734],[11578,36096,25733],[11299,36237,25733],[10264,36470,25734],[10829,36476,25733],[10002,36604,25734],[10464,36662,25733],[10159,36818,25734],[9581,36819,25734],[9858,36971,25734],[9166,37033,25734],[8905,37168,25734],[9253,37281,25734],[8639,37304,25734],[8336,37457,25733],[8914,37457,25734],[8259,37603,25733],[8590,37630,25733],[7977,37633,25732],[2701,37736,25735],[1607,37740,25734],[3130,37796,25736],[2083,37798,25734],[7609,37802,25731],[7845,37805,25733],[8235,37817,25733],[3546,37852,25736],[2512,37856,25735],[3983,37908,25736],[2948,37917,25735],[-3835,37931,25729],[7226,37943,25730],[4400,37960,25736],[7448,37972,25732],[3384,37976,25736],[7876,37985,25732],[4804,38008,25735],[3764,38025,25736],[6806,38037,25730],[5971,38051,25732],[5234,38057,25735],[6373,38065,25731],[4145,38072,25736],[7046,38093,25732],[7601,38100,25733],[5769,38126,25734],[6630,38148,25733],[6192,38157,25733],[-6069,38732,25727],[-6360,38847,25728],[-6302,39082,25728],[-6574,39173,25729],[-6923,39294,25730],[-7262,39414,25732],[-7621,39545,25735],[-9251,40002,25745],[-14809,41960,25761],[-15131,42069,25770],[-14756,42185,25762],[-16275,42475,25809],[-16657,42615,25819],[-16951,42724,25822],[-17608,42964,25823],[-18010,43107,25820],[-18418,43254,25818],[-18363,43387,25818],[-21700,44494,25847],[-21616,44561,25846],[-21907,44675,25856],[-22041,44877,25862],[-24815,46884,25905],[-25029,47122,25894],[-25251,47370,25883],[-25509,47658,25870],[-25778,47955,25857],[-26073,48282,25844],[-26430,48698,25829],[-26742,49069,25816],[-26385,49198,25810],[-26724,49201,25814],[-26570,49313,25805],[-26971,49329,25807],[-26572,49517,25801],[-27120,49643,25799],[-26845,49969,25791],[-39378,57571,25669],[-43512,60892,25706],[-43762,61185,25712],[-44004,61470,25720],[-44237,61745,25727],[-44464,62015,25733],[-44720,62322,25738],[-44976,62629,25741],[-45211,62911,25742],[-45394,63133,25742],[-47834,65863,25734],[-48180,66208,25731],[-48448,66461,25728],[-48684,66668,25727],[-49132,67058,25726],[-49480,67332,25726],[-52268,68764,25758],[-52762,69213,25759],[-56023,71022,25756],[-56490,71260,25759],[-58777,73431,25746],[-59281,73804,25741],[-59651,74054,25740],[-62868,76743,25763],[-63367,77318,25759],[-63629,77620,25756],[-63892,77921,25754],[-64105,78160,25752],[-64313,78404,25750],[-64527,78659,25749],[-64738,78909,25748],[-65004,79225,25747],[-65596,79929,25748],[-65923,80316,25749],[-66117,80545,25750],[-66817,81358,25751],[-67084,81665,25750],[-67366,82003,25747],[-67651,82338,25743],[-67941,82668,25738],[-68689,83521,25726],[-68991,83886,25724],[-69240,84191,25723],[-69489,84495,25724],[-69726,84783,25725],[-69991,85100,25728],[-70197,85345,25730],[-70402,85591,25733],[-70979,86263,25741],[-71213,86527,25745],[-71704,87091,25750],[-71972,87406,25752],[-72231,87710,25753],[-72490,88015,25753],[-72741,88309,25753],[-72996,88609,25753],[-74949,90903,25751],[-75165,91158,25751],[-75389,91421,25751],[-75588,91655,25751],[-75796,91899,25751],[-79314,95551,25745],[-85839,103251,25746],[-92768,111357,25733],[-92978,111607,25733],[-93180,111846,25734],[-93390,112086,25735],[-93600,112329,25736],[-93808,112572,25737],[-94020,112821,25738],[-94244,113085,25739],[-94442,113319,25740],[-94649,113564,25740],[-96601,116409,25735],[-96807,116653,25735],[-97009,116892,25735],[-97253,117182,25735],[-97489,117463,25736],[-97722,117746,25738],[-97722,117747,25738],[-97951,118034,25740],[-98179,118313,25741],[-100323,120805,25745],[-100544,121061,25745],[-100750,121306,25746],[-100990,121593,25748],[-101237,121889,25749],[-101606,122320,25752],[-101819,122568,25754],[-102390,122711,25759],[-102038,122827,25756],[-102336,123162,25758],[-102635,123486,25761],[-105145,125826,25781],[-105418,126111,25795],[-105685,126403,25804],[-105921,126713,25815],[-108292,129738,25869],[-108592,130107,25891],[-108798,130370,25908],[-109016,130647,25926],[-110811,132279,26057],[-112798,133607,26169],[-113106,133807,26178],[-114810,134915,26112],[-121214,139031,25792],[-123232,140305,25758],[-123570,140519,25756],[-123909,140733,25756],[-124236,140939,25755],[-125251,141580,25757],[-125583,141790,25758],[-125921,142003,25759],[-126276,142227,25760],[-126631,142452,25761],[-126936,142644,25762],[-127246,142840,25763],[-130006,144335,25761],[-130232,144545,25760],[-130460,144759,25758],[-130691,144968,25755],[-130955,145162,25754],[-131396,145461,25751],[-131893,145796,25748],[-131893,145796,25748],[-132397,146120,25750],[-132662,146289,25752],[-133280,146683,25763],[-133651,146920,25775],[-139746,150631,25841],[-146964,151636,25734],[-147290,151667,25735],[-147728,151709,25738],[-148166,151751,25742],[-148465,151780,25745],[-148770,151809,25749],[-149181,151849,25755],[-149586,151889,25761]],added:[]},norte:{fixed:[],added:[[560280,-767059,263222,-155],[438741,-556889,261234,-302],[311530,-488912,260869,132],[309094,-479002,261153,110],[307317,-471367,261260,137],[306446,-465851,261134,136],[301815,-423793,263019,94],[251291,-406601,263738,-235],[247621,-404063,263656,90],[246236,-398650,263578,-215],[239990,-389168,263339,-233],[220841,-376945,262594,85],[217523,-374576,262521,49],[160201,-353589,260816,-294],[43352,-315543,262419,-39],[-33679,-252697,266522,-159],[-105506,-169057,271180,-184],[-108319,-163429,271290,-241],[-110202,-159466,271368,-238],[-114142,-150586,271570,-183],[-118359,-142401,271808,-185],[-139347,-116465,272875,-244],[-152976,-105575,273924,-215],[-195175,-76397,273843,-244],[-197991,-74497,273583,-266],[-373217,416344,261759,-194],[-386935,444977,262634,129],[-387926,447423,262705,110],[-387007,450262,262705,-175],[-390504,554375,261614,-145],[-519854,1125126,260017,-87],[-394866,1202331,258400,30],[-397335,1203377,258541,59],[-458193,1214765,257161,0],[-534402,1215565,257741,-26],[-466552,1215597,257130,0],[-469537,1215894,257134,20],[-472224,1216161,257147,10],[-490436,1217970,257409,0],[-513311,1220008,257659,20]]}},g0={bogota:[[-4484,-267478,267928,-2034,0],[-4610,-267224,267928,-2034,0],[-4736,-266971,267698,-2034,0],[-2330,-266423,267944,-2003,0],[-2446,-266170,267944,-2003,0],[-2561,-265919,267714,-2003,0],[-3709,-265750,268036,-386,0],[-3485,-265658,268036,-386,0],[-3263,-265568,267806,-386,0],[-3786,-265565,268056,-404,0],[-3558,-265469,268056,-404,0],[-3330,-265373,267827,-404,0],[7327,-262053,267540,-2027,0],[7197,-261787,267540,-2027,0],[7067,-261524,267310,-2027,0],[9312,-261107,267474,-1982,0],[9205,-260863,267474,-1982,0],[9100,-260620,267244,-1982,0],[34410,-152551,266410,2805,0],[34719,-152444,266640,2805,0],[35030,-152336,266640,2805,0],[34128,-151610,266466,2780,0],[34407,-151502,266696,2780,0],[34688,-151395,266696,2780,0],[-20386,94614,264264,3047,0],[-20082,94642,264494,3047,0],[-19777,94670,264494,3047,0],[-18368,94880,264354,-86,0],[-18127,94901,264354,-86,0],[-17888,94922,264124,-86,0],[-20566,96412,264245,3063,0],[-20252,96437,264475,3063,0],[-19935,96462,264475,3063,0],[-18567,96870,264320,-103,0],[-18344,96893,264320,-103,0],[-18123,96916,264090,-103,0],[-51885,174550,264503,1333,0],[-51940,174778,264733,1333,0],[-50142,174925,264410,1372,0],[-51995,175009,264733,1333,0],[-50188,175156,264640,1372,0],[-50235,175389,264640,1372,0],[-52806,175648,264759,-1760,0],[-52851,175881,264759,-1760,0],[-50645,176065,264645,-1770,0],[-52895,176112,264529,-1760,0],[-50693,176301,264645,-1770,0],[-50741,176536,264415,-1770,0],[-118349,237125,267491,2536,0],[-118137,237272,267721,2536,0],[-117923,237420,267721,2536,0],[-117193,238120,267643,-520,0],[-117002,238230,267643,-520,0],[-116812,238339,267413,-520,0],[-118416,240634,267538,-527,0],[-118189,240766,267538,-527,0],[-120130,240835,267342,2812,0],[-117963,240898,267308,-527,0],[-119897,240914,267572,2812,0],[-119661,240994,267572,2812,0],[-133596,303303,264282,2660,0],[-133390,303411,264512,2660,0],[-133182,303520,264512,2660,0],[-132457,304281,264463,-467,0],[-132232,304395,264463,-467,0],[-132009,304508,264234,-467,0],[-134662,305461,264416,2674,0],[-134451,305567,264646,2674,0],[-134239,305673,264646,2674,0],[-133721,306780,264632,-474,0],[-133513,306887,264632,-474,0],[-133308,306993,264402,-474,0],[-142290,320423,265260,2660,0],[-142082,320530,265490,2660,0],[-141873,320639,265490,2660,0],[-141299,321774,265373,-467,0],[-141074,321888,265373,-467,0],[-140851,322002,265143,-467,0],[-143202,322234,265246,2727,0],[-142975,322335,265476,2727,0],[-142745,322436,265476,2727,0],[-142119,323376,265366,-474,0],[-141908,323485,265366,-474,0],[-141698,323594,265136,-474,0],[-163221,383863,262546,3055,0],[-162960,383885,262776,3055,0],[-162698,383907,262776,3055,0],[-161895,384085,262752,-31,0],[-161680,384092,262752,-31,0],[-161467,384099,262522,-31,0],[-161444,387668,262190,39,0],[-161684,387677,262420,39,0],[-161926,387686,262420,39,0],[-162837,387698,262448,-3110,0],[-163124,387708,262448,-3110,0],[-163408,387718,262218,-3110,0],[-168074,413036,259750,2451,0],[-166571,413150,259879,-691,0],[-167910,413172,259980,2451,0],[-167745,413310,259980,2451,0],[-166351,413333,259879,-691,0],[-166132,413514,259649,-691,0],[-169826,414910,259860,2362,0],[-169674,415059,260090,2362,0],[-169521,415210,260090,2362,0],[-169379,415986,260132,-802,0],[-169215,416157,260132,-802,0],[-169051,416327,259902,-802,0],[-199614,488699,259380,538,0],[-199871,488853,259610,538,0],[-200130,489009,259610,538,0],[-200388,494397,259506,-414,0],[-200109,494519,259506,-414,0],[-199831,494641,259276,-414,0]],calera:[],septima:[[99568,-1042191,258975,2183,1],[99773,-1041888,259210,2183,1],[100013,-1041544,259210,2183,1],[97705,-1037998,259095,-930,1],[97923,-1037705,259095,-930,1],[98097,-1037461,258860,-930,1],[31330,-924331,257142,2720,1],[31520,-924239,257377,2720,1],[31787,-924117,257377,2720,1],[32557,-918852,257314,-386,1],[32856,-918729,257314,-386,1],[33083,-918630,257079,-386,1],[22356,-894017,256987,2960,1],[22588,-893969,257222,2960,1],[22896,-893914,257222,2960,1],[25450,-888690,257166,-142,1],[25752,-888647,257166,-142,1],[25974,-888609,256931,-142,1],[14002,-861590,256617,2830,1],[14207,-861518,256852,2830,1],[14490,-861427,256852,2830,1],[16148,-856818,256794,-304,1],[16444,-856724,256794,-304,1],[16665,-856648,256559,-304,1],[3458,-830219,257095,2822,1],[3702,-830132,257330,2822,1],[4016,-830029,257330,2822,1],[5631,-826181,257278,-312,1],[6062,-826043,257278,-312,1],[6447,-825912,257043,-312,1],[-10062,-803275,257218,2547,1],[-9787,-803083,257453,2547,1],[-9460,-802863,257453,2547,1],[-8640,-801159,257408,-566,1],[-8294,-800939,257408,-566,1],[-7997,-800744,257173,-566,1],[-25843,-781483,257215,2239,1],[-25678,-781266,257451,2239,1],[-25466,-780997,257450,2239,1],[-27237,-777263,257329,-1005,1],[-27024,-776931,257329,-1005,1],[-26849,-776645,257094,-1005,1],[-45175,-738346,257398,39,1],[-45481,-738340,257633,39,1],[-45850,-738326,257633,39,1],[-47222,-734500,257724,-3031,1],[-47671,-734451,257724,-3031,1],[-48073,-734414,257489,-3031,1],[-44575,-729984,257539,63,1],[-44880,-729971,257774,63,1],[-45249,-729948,257774,63,1],[-41334,-628329,258100,-2943,1],[-41767,-628240,258100,-2943,1],[-42153,-628167,257865,-2943,1],[-37808,-624402,257799,247,1],[-38094,-624335,258035,247,1],[-38444,-624245,258035,247,1],[-46590,-579233,258121,3142,1],[-45735,-579229,258356,3142,1],[-46186,-579228,258356,3142,1],[-43415,-575364,258260,16,1],[-43104,-575363,258025,16,1],[-43789,-575358,258260,16,1],[-75730,-506971,257501,3047,1],[-75328,-506926,257736,3047,1],[-74880,-506882,257736,3047,1],[-73137,-504300,257718,-103,1],[-72727,-504257,257718,-103,1],[-72372,-504214,257483,-103,1],[-91837,-456458,258069,2927,1],[-91562,-456392,258304,2927,1],[-91218,-456316,258304,2927,1],[-90920,-449542,258104,-239,1],[-90567,-449456,258104,-239,1],[-90280,-449380,257868,-239,1],[-100538,-408989,257930,3015,1],[-100223,-408941,258165,3015,1],[-99845,-408892,258165,3015,1],[-98207,-407653,258038,-79,1],[-97861,-407625,258038,-79,1],[-97585,-407597,257803,-79,1],[-105228,-351153,258496,2323,1],[-104990,-350890,258731,2323,1],[-104710,-350590,258731,2323,1],[-104470,-348294,258673,-746,1],[-104223,-348067,258673,-746,1],[-104033,-347883,258438,-746,1],[-117624,-305013,258547,2763,1],[-117330,-304889,258782,2763,1],[-116976,-304748,258782,2763,1],[-115692,-302031,258698,-55,1],[-115293,-302009,258698,-55,1],[-114953,-301985,258463,-55,1],[-114935,-239234,259020,-2830,1],[-115259,-239129,259020,-2830,1],[-115517,-239052,258785,-2830,1],[-110608,-235447,258646,421,1],[-110901,-235321,258881,421,1],[-111248,-235163,258881,421,1],[-94714,-163621,257761,-3094,1],[-95101,-163603,257761,-3094,1],[-95428,-163593,257526,-3094,1],[-92201,-163146,257445,71,1],[-92468,-163133,257680,71,1],[-92805,-163109,257680,71,1],[-72418,-90550,257857,-3007,2],[-72775,-90503,257857,-3007,2],[-73068,-90471,257621,-3007,2],[-58830,-45668,257505,-3071,2],[-59134,-45646,257505,-3071,2],[-59359,-45636,257270,-3071,2]],yerbabuena:[],tocancipa:[],norte:[]},Je=30,x0=9e6,$a=8192,wr=e=>e.id==="lasmonas-bogota",v0=e=>wr(e.track)?e.climate.street:Math.max(e.climate.street,.9);function Mr(e,t,o){const{fixed:s,added:n}=m0[e.land||"bogota"],i=h=>t.distance(h.x,h.z)<160,a=[...e.land?[]:J1,...s].map(([h,c,l])=>({x:h/10,z:c/10,y:l/10-o})).filter(i),r=wr(e)?[]:n.map(([h,c,l,f])=>({x:h/100,z:c/100,y:l/100-o,way:f/100})).filter(i);for(const{x:h,z:c,y:l,way:f}of r)a.push({x:h+Math.sin(f)*Yo,z:c+Math.cos(f)*Yo,y:l+zs});return{list:a,arms:r}}const Yo=1.9,zs=.3;function b0(e){const{route:t,datum:o}=e.survey,{list:s,arms:n}=Mr(e.track,t,o),i=v0(e);let a=0,r=0,h=0,c=0;s.length&&(a=h=1/0,r=c=-1/0);for(const{x:S,z:M}of s)a=Math.min(a,S),r=Math.max(r,S),h=Math.min(h,M),c=Math.max(c,M);const l=r-a+2*Je+8,f=c-h+2*Je+8,d=s.length?Math.max(2,Math.sqrt(l*f/x0),l/$a,f/$a):l,u=a-Je-4,m=h-Je-4,p=Math.ceil(l/d),g=Math.ceil(f/d),y=new Float32Array(p*g),x=new Float32Array(p*g),b=new Float32Array(p*g);for(const S of s){const M=e.ground(S.x,S.z),k=Math.max(4,Math.min(12,S.y-M)),C=(S.x-u)/d-.5,_=(S.z-m)/d-.5,z=Je/d;for(let A=Math.max(0,Math.ceil(_-z));A<=Math.min(g-1,_+z);A++)for(let D=Math.max(0,Math.ceil(C-z));D<=Math.min(p-1,C+z);D++){const P=((D-C)**2+(A-_)**2)*d*d,j=1-P/(Je*Je);if(j<=0)continue;const T=.85*i*(1+P/(k*k))**-1.5*j,L=D+A*p;y[L]+=T,T>x[L]&&(x[L]=T,b[L]=M)}}const v=new Uint16Array(p*g*2);for(let S=0;S<y.length;S++)v[2*S]=ze.toHalfFloat(y[S]),v[2*S+1]=ze.toHalfFloat(b[S]);const w=e.trackTextures=new ve(v,p,g,Q1,ee);w.name="Street lighting",w.magFilter=w.minFilter=Gt,w.needsUpdate=!0,e.lampUniforms.streetMap.value=w,e.lampUniforms.streetFrame.value.set(u,m,1/(d*p),1/(d*g)),n.length&&kr(e,n),s.length&&y0(e,s,i)}function kr(e,t){const o=[],s=(h,c,l,f)=>{const d=new ke(l,f,Math.hypot(c[1]-h[1],c[0]-h[0]));d.rotateX(-Math.atan2(c[1]-h[1],c[0]-h[0])),o.push(d.translate(0,(h[1]+c[1])/2,(h[0]+c[0])/2))};s([0,-.15],[Yo-.3,zs],.06,.06),s([Yo-.4,zs+.02],[Yo+.35,zs+.06],.26,.12);const n=t2(o),i=new xt({color:7304307}),a=new Ht(n,i,t.length),r=new Mt;t.forEach(({x:h,z:c,y:l,way:f},d)=>a.setMatrixAt(d,r.makeRotationY(f).setPosition(h,l,c))),a.computeBoundingSphere(),a.name="Circunvalar • lanterns",e.put(a,9e3,!0)}function y0(e,t,o){const s=new It;s.setAttribute("position",new wt(t.flatMap(a=>[a.x,a.y-.12,a.z]),3)),s.computeBoundingSphere();const n=new At({uniforms:{density:{value:e.scene.fog.density},power:{value:o}},transparent:!0,depthWrite:!1,blending:Te,vertexShader:`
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
      }`}),i=new Jn(s,n);i.name="Circunvalar • street lamps",i.layers.enable(gt),i.renderOrder=3,e.put(i,9e3,!0)}const w0=.13,Ya=.25,M0=(e,t,o)=>g0[e.land||"bogota"].flatMap(([s,n,i,a,r])=>{const h={x:s/100,z:n/100,y:i/100-o,way:a/1e3,painted:r>0};return r===2?[h,{...h,x:h.x-Math.sin(h.way)*Ya,z:h.z-Math.cos(h.way)*Ya,way:h.way+Math.PI,painted:!1}]:[h]}).filter(s=>t.distance(s.x,s.z)<400);function k0(e){const t=M0(e.track,e.survey.route,e.survey.datum);if(!t.length)return;const o=.02,s=({x:d,y:u,z:m,way:p},g=0)=>[d+Math.sin(p)*o,u+g,m+Math.cos(p)*o],n=new Mt,i=(d,u,m,p)=>{const g=new Ht(d,u,m.length);m.forEach(([y,x],b)=>g.setMatrixAt(b,n.makeRotationY(y.way).setPosition(...s(y,x)))),g.computeBoundingSphere(),g.name="Circunvalar • "+p,e.put(g,1200,!0)};i(new Ki(w0,20),new se({color:new ft(.25,3.2,1.1)}),t.map(d=>[d,0]),"green lights");const a=t.filter(d=>d.painted);if(a.length)for(const[d,u]of[[.32,2891780],[.64,3016710]])i(new Ft(.215,.215),new xt({color:u}),a.map(m=>[m,d]),"unlit lights");const r=new It;r.setAttribute("position",new wt(t.flatMap(d=>s(d)),3)),r.setAttribute("facing",new wt(t.flatMap(d=>[Math.sin(d.way),0,Math.cos(d.way)]),3)),r.computeBoundingSphere();const{night:h,street:c}=e.climate,l=new At({uniforms:{density:{value:e.scene.fog.density},power:{value:h?1:c?.8:.45}},transparent:!0,depthWrite:!1,blending:Te,vertexShader:`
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
      }`}),f=new Jn(r,l);f.name="Circunvalar • traffic lights",f.layers.enable(gt),f.renderOrder=3,e.put(f,1200,!0)}const z0={paleta:{2:1645593,3:1645593,6:5922138,7:5922138},pal_ext:{4:3750712,5:9738909,7:8014121,12:8092019,13:5978146,14:1119249},strada_metal:Object.fromEntries(Array.from({length:16},(e,t)=>[t,10197654])),strada_galv:Object.fromEntries(Array.from({length:16},(e,t)=>[t,12041411]))},S0=.05,_0=2,Bo=10;function C0({sheet:e,tier:t,position:o,uv:s,layer:n,index:i}){if(e!=="b"||t!=="detail")return null;const a=new Map(Object.entries(z0).map(([f,d])=>[xe.b.indexOf(f),d])),r=[],h=[],c=new Map,l=new ft;for(let f=0;f<i.length;f+=3){const d=[i[f],i[f+1],i[f+2]],u=a.get(n[d[0]]),m=s[2*d[0]],p=u?.[Math.floor((m-Math.floor(m))*16)];let g=p!==void 0&&Math.abs(s[2*d[1]]-m)<.03&&Math.abs(s[2*d[2]]-m)<.03;if(g){const y=d.map((w,S)=>{const M=d[(S+1)%3];return Math.hypot(o[3*w]-o[3*M],o[3*w+1]-o[3*M+1],o[3*w+2]-o[3*M+2])}),x=y.indexOf(Math.min(...y)),b=Math.max(...y),v=y[x]/2;if(g=b>_0&&2*v<S0,g){const w=d[x],S=d[(x+1)%3],M=d[(x+2)%3],k=[0,1,2].map(C=>(o[3*w+C]+o[3*S+C])/2).concat([0,1,2].map(C=>o[3*M+C]));if(g=Math.abs(k[1]-k[4])<.5*b,g){const C=[0,1,2].map(A=>k[A]+k[3+A]),_=(A,D,P)=>Math.hypot(r[A+D]-k[P],r[A+D+1]-k[P+1],r[A+D+2]-k[P+2])<.1;let z=!1;for(let A=0;A<8&&!z;A++){const D=C.map((P,j)=>Math.floor(P+(A>>j&1?.1:-.1))).join();z=!!c.get(D)?.some(P=>_(P,0,0)&&_(P,3,3)||_(P,0,3)&&_(P,3,0))}if(!z){const A=C.map(Math.floor).join();c.has(A)||c.set(A,[]),c.get(A).push(r.length)}z||(l.setHex(p),r.push(...k,Math.max(v,.006),l.r,l.g,l.b))}}}g||h.push(...d)}return r.length?{out:r,rest:h}:null}function cn(e,t){const o=new Map,s=t.map(a=>(o.has(a)||o.set(a,o.size),o.get(a))),n=[...o.keys()],i=(a,r)=>{const h=new a.constructor(n.length*r);return n.forEach((c,l)=>{for(let f=0;f<r;f++)h[l*r+f]=a[c*r+f]}),h};return{...e,position:i(e.position,3),normal:i(e.normal,4),uv:i(e.uv,2),layer:i(e.layer,1),index:new(n.length>65535?Uint32Array:Uint16Array)(s)}}function P0(e){const t={value:.002},o=new xt({transparent:!0,depthWrite:!1,side:it});return o.onBeforeCompile=s=>{s.uniforms.pixel=t,s.vertexShader=`attribute vec3 start,end,hue;attribute float half_;uniform float pixel;varying vec3 vHue;varying vec2 vWire;
`+s.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>","vec3 transformed=mix(start,end,position.x);").replace("#include <project_vertex>",`
        vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);
        vec3 across=cross(normalize((modelViewMatrix*vec4(end-start,0.)).xyz),normalize(mvPosition.xyz));
        across/=max(length(across),1e-4);
        float least=max(0.,-mvPosition.z)*pixel*.8,wide=max(half_,least);
        mvPosition.xyz+=across*wide*position.y*1.3;
        vHue=hue;
        vWire=vec2(position.y*1.3,min(1.,half_/max(least,1e-5))*(1.-smoothstep(${(e*.6).toFixed(1)},${e.toFixed(1)},-mvPosition.z)));
        gl_Position=projectionMatrix*mvPosition;`),s.fragmentShader=`varying vec3 vHue;varying vec2 vWire;
`+s.fragmentShader.replace("#include <map_fragment>",`diffuseColor.rgb*=vHue*.55;   // round, lit from above and dark below
        float soft=fwidth(vWire.x);
        diffuseColor.a*=pow(vWire.y,.85)*(1.-smoothstep(1.-.5*soft,1.+.5*soft,abs(vWire.x)));`)},o.customProgramCacheKey=()=>"wires",{mat:o,pixel:t}}function A0(e,t,o=420){const s=new Map;for(const r of t)for(let h=0;h<r.length;h+=Bo){const c=Math.floor(r[h]/256)+":"+Math.floor(r[h+2]/256);s.has(c)||s.set(c,[]);for(let l=0;l<Bo;l++)s.get(c).push(r[h+l])}const{mat:n,pixel:i}=P0(o),a=new mt;for(const r of s.values()){const h=new Zn,c=new e2(new Float32Array(r),Bo);h.setAttribute("position",new wt([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),h.setIndex([0,1,2,0,2,3]);for(const[u,m,p]of[["start",3,0],["end",3,3],["half_",1,6],["hue",3,7]])h.setAttribute(u,new o2(c,m,p));h.instanceCount=r.length/Bo;const l=new Ae,f=new K;for(let u=0;u<r.length;u+=Bo)l.expandByPoint(f.fromArray(r,u)),l.expandByPoint(f.fromArray(r,u+3));h.boundingBox=l,h.boundingSphere=l.getBoundingSphere(new ts);const d=new et(h,n);d.name="Circunvalar • wires",d.onBeforeRender=(u,m,p)=>{const g=u.getRenderTarget()?.height??u.getDrawingBufferSize(a).y;i.value=1/(p.projectionMatrix.elements[5]*g)},e.put(d,o,!1)}}const D0=260,T0=.45,j0=1.6,F0=60,L0=new Set(["a","b","h","estaciones"]),R0=(e,t,o,s)=>{const n=e[o]-e[t],i=e[o+1]-e[t+1],a=e[o+2]-e[t+2],r=e[s]-e[t],h=e[s+1]-e[t+1],c=e[s+2]-e[t+2];return Math.max(0,i,h)-Math.min(0,i,h)>j0?!1:Math.hypot(i*c-a*h,a*r-n*c,n*h-i*r)<T0*Math.max(Math.hypot(n,i,a),Math.hypot(r,h,c),Math.hypot(n-r,i-h,a-c))};function B0({tier:e,sheet:t,position:o},s){if(!L0.has(t)||e!=="near"&&!(e==="ground"&&t==="b"))return null;const n=[],i=[];for(let a=0;a<s.length;a+=3)(R0(o,3*s[a],3*s[a+1],3*s[a+2])?n:i).push(s[a],s[a+1],s[a+2]);return n.length<3*F0?null:{thin:n,rest:i}}function Xa(e,t=!1){const o=[],s=[],n=[],i=[],a=ot(77),r=(u,m,p)=>{const g=o.length/3;u.forEach((y,x)=>{o.push(...y),s.push(...m),n.push(...p[x])}),i.push(g,g+1,g+2,g,g+2,g+3)},h=[.085,.064,.043],c=[.034,.026,.018],l=t?7:5;if(t||!e)for(let u=0;u<l;u++){const m=2*Math.PI*u/l,p=2*Math.PI*(u+1)/l,g=(m+p)/2,y=(x,b,v)=>[Math.cos(x)*b,v,Math.sin(x)*b];r([y(m,.13,-.12),y(p,.13,-.12),y(p,.115,.58),y(m,.115,.58)],[Math.cos(g),.2,Math.sin(g)],[c,c,h,h])}const f=e?[[9,-.45,.46,.52],[11,.15,.52,.57],[10,.65,.5,.6],[7,1.15,.42,.62]]:[[4,-.3,.45,.53],[5,.3,.5,.57],[4,.95,.46,.6]];for(const[u,m,p,g]of f)for(let y=0;y<u;y++){const x=2*Math.PI*(y+.5*a())/u+m,b=Math.cos(x),v=Math.sin(x),w=m+.2*(a()-.5),S=e?.047+.013*a():.085,M=(D,P,j)=>[b*D-v*P,j,v*D+b*P],k=p*Math.cos(w),C=p*Math.sin(w),_=.85+.3*a(),z=[.31*_,.36*_,.21*_],A=[.13*_,.17*_,.085*_];if(!e){r([M(.04,-S*.4,g),M(.04,S*.4,g),M(k*.9,S*.55,g+C*.9),M(k*.9,-S*.55,g+C*.9)],[-b*Math.sin(w)*.5,.85,-v*Math.sin(w)*.5],[A,A,z,z]);continue}r([M(.05,-S*.5,g),M(.05,S*.5,g),M(k*.62,S,g+C*.8),M(k*.62,-S,g+C*.8)],[-b*Math.sin(w)*.6,.8,-v*Math.sin(w)*.6],[A,A,z,z]),r([M(k*.62,-S,g+C*.8),M(k*.62,S,g+C*.8),M(k,.004,g+C*.93),M(k,-.004,g+C*.93)],[b*.2,.95,v*.2],[z,z,z,z])}const d=new It;return d.setAttribute("position",new wt(o,3)),d.setAttribute("normal",new wt(s,3)),d.setAttribute("color",new wt(n,3)),d.setIndex(i),d}const Ha=192,Ka=48;function U0(e){const{rosettes:t,route:o,datum:s,cover:n}=e.survey;if(!t)return;const[i,a,r,h,c]=t,l=new Map;for(let w=0;w<i.length;w++){const S=i[w]/100,M=a[w]/100;if(o.distance(S,M)>150)continue;const k=n?.(S,M);if(k===Ps.pasture||k>=Ps.potato)continue;const C=Math.floor(S/Ha)+":"+Math.floor(M/Ha);l.has(C)||l.set(C,[]),l.get(C).push(w)}if(!l.size)return;const f=qe(e),d=Xa(f,f),u=f?null:Xa(!0),m=new xt({vertexColors:!0,side:it});m.onBeforeCompile=w=>{dt(w,e),Ut(w,e)},m.customProgramCacheKey=()=>"frailejones";const p=new Mt,g=new me,y=new K(0,1,0),x=new ft,b=ot(1913),v=(w,S,M,k)=>{const C=new Ht(w,m,S.length);C.name="Frailejones",S.forEach(([_,z],A)=>{C.setMatrixAt(A,p.fromArray(_)),C.setColorAt(A,x.setScalar(z))}),C.computeBoundingSphere(),C.castShadow=k,C.receiveShadow=!0,e.put(C,M,!1,k?60:20)};for(const w of l.values()){const S=new Map,M=w.map(k=>{const C=h[k]/100,_=Math.min(1.9,Math.max(c[k]/100,C*.55)),z=i[k]/100,A=a[k]/100;p.compose(new K(z,r[k]/100+2e3-s,A),g.setFromAxisAngle(y,b()*6.28),new K(_,C,_));const D=[p.toArray(),.8+.4*b()],P=Math.floor(z/Ka)+":"+Math.floor(A/Ka);return S.has(P)||S.set(P,[]),S.get(P).push(D),D});if(v(d,M,330,!0),u)for(const k of S.values())v(u,k,28,!1)}}const I0=new Set(xe.a.flatMap((e,t)=>vr(e)?[t]:[])),Za={ground:700,near:700,far:2600,glow:1600},Qa={ground:2600,near:2600,detail:330,mark:420,far:9e3,glow:9e3};function V0(e,t){const o=new It;return o.setAttribute("position",new Ct(e.position,3)),o.setAttribute("normal",new Ct(e.normal,4,!0)),o.setAttribute("uv",new Ct(e.uv,2)),xe[e.sheet]&&o.setAttribute("layer",new Ct(e.layer,1)),o.setIndex(new Ct(t??e.index,1)),o.computeBoundingSphere(),o}function E0(e,t,o,s){const{track:n}=e,{position:i,normal:a,uv:r,layer:h,index:c}=t,l=new Map,f=[],d=g=>{const y=i[3*g],x=i[3*g+2],b=e.nearest(y,x);if(b.d>16)return null;let v=b.s,w;for(let S=0;S<2;S++)w=n.sample(v),v+=((y-w.x)*Math.sin(w.heading)-(x-w.z)*Math.cos(w.heading))/Math.max(.6,1-w.curvature*b.lateral);return w=n.sample(v),Math.abs(i[3*g+1]-w.y)>3?null:[(y-w.x)*Math.cos(w.heading)+(x-w.z)*Math.sin(w.heading),v]},u=new Map,m=g=>(u.has(g)||u.set(g,d(g)),u.get(g)),p=(g,y)=>{const x=y?g:-1-g;return l.has(x)||(l.set(x,o.position.length/3),o.position.push(i[3*g],i[3*g+1],i[3*g+2]),o.normal.push(a[4*g]/127,a[4*g+1]/127,a[4*g+2]/127),o.uv.push(...y?u.get(g):[i[3*g]+9e3,i[3*g+2]]),o.pave.push(r[2*g],r[2*g+1],s("a",h[g]))),l.get(x)};for(let g=0;g<c.length;g+=3){const y=[c[g],c[g+1],c[g+2]];if(!I0.has(h[y[0]])){f.push(...y);continue}const x=y.map(m),b=x.every(Boolean)&&Math.max(...x.map(v=>v[1]))-Math.min(...x.map(v=>v[1]))<12;o.index.push(...y.map(v=>p(v,b)))}return f}function q0(e,t){const{survey:o}=e,s=a0(o,t,o);e.ground=s.height,e.nearest=t,e.farFromRoad=()=>!1,o.paved=(n,i)=>[1,2].includes(s.kind(n,i)),o.traffic=(n,i)=>s.kind(n,i)===2,o.lawn=(n,i)=>{const a=s.kind(n,i);return a===En||a===qn&&!o.cover},o.green=(n,i)=>[0,En,qn].includes(s.kind(n,i))&&o.cover?.(n,i)!==Ps.water&&!(o.truck&&o1(o.truck,n,i)),(globalThis.document?.createElementNS||e.drawTrack)&&O0(e)}function N0(e){const t={};for(const{sheet:o,layer:s}of e.survey.meshes)if(xe[o]&&(e.track.hills||o==="h"||o==="l")){const n=t[o]??=new Set;for(const i of s)n.add(i)}return Object.fromEntries(Object.entries(t).map(([o,s])=>[o,[...s].sort((n,i)=>n-i)]))}function O0(e){e.climate.street||(e.survey.meshes=e.survey.meshes.filter(a=>a.tier!=="glow"));const t=e.trackLayers=N0(e),o=(a,r)=>t[a]?t[a].indexOf(r):r;if(e.climate.street)b0(e);else{const{arms:a}=Mr(e.track,e.survey.route,e.survey.datum);a.length&&kr(e,a)}k0(e);const s=p0(e);e.trackMaterials=s;const n=e.asphalt=new Map,i=[];for(let a of e.survey.meshes){const r=a.tier==="ground";let h;if(r&&a.sheet==="a"){const f=a.position,d=Math.floor(f[0]/256)+":"+Math.floor(f[2]/256);n.has(d)||n.set(d,{position:[],normal:[],uv:[],pave:[],index:[]});const u=E0(e,a,n.get(d),o);if(!u.length)continue;h=new a.index.constructor(u)}const c=qe(e)?null:C0(a);if(c){if(i.push(c.out),!c.rest.length)continue;a=cn(a,c.rest)}t[a.sheet]&&(a.layer=a.layer.map(f=>o(a.sheet,f)));const l=qe(e)?null:B0(a,h??a.index);for(const[f,d]of l?[[cn(a,l.rest),Qa[a.tier]],[cn(a,l.thin),D0]]:[[a,Qa[a.tier]]]){if(!f.index.length)continue;const u=new et(V0(f,l?f.index:h),s.of(a.sheet,a.tier));u.name="Circunvalar • "+a.tier+" "+a.sheet;const m=a.tier==="glow",p=m||a.tier==="mark"||a.sheet==="pintura";u.castShadow=!p&&(a.tier==="near"||a.tier==="detail"),u.receiveShadow=!m&&a.tier!=="far",p&&(u.renderOrder=1),a.tier!=="detail"&&a.tier!=="mark"&&u.layers.enable(gt),!a.sheet.startsWith("fondo")&&Za[a.tier]&&(u.userData.visor=Math.min(Za[a.tier],d)),e.put(u,d,a.tier!=="detail"&&a.tier!=="mark",a.tier==="near"?500:1/0,a.tier==="near")}}A0(e,i),s1(e),n1(e),a1(e),U0(e),e.survey.meshes=null}function W0(e,t,o){const s=J(16777215,.95);for(const{position:n,normal:i,uv:a,pave:r,index:h}of e.asphalt?.values()??[]){if(!h.length)continue;const c=new It,l=n.length/3,f=(u,m,p)=>c.setAttribute(u,new wt(m,p));f("position",n,3),f("normal",i,3),f("uv",a,2),f("pave",r,3),f("color",new Float32Array(l*3).map((u,m)=>[s.r,s.g,s.b][m%3]),3),f("bed",new Float32Array(l*3).map((u,m)=>[0,.43,9][m%3]),3),f("damage",new Float32Array(l*3),3),o&&f("grade",Array.from({length:l*2},(u,m)=>-i[3*(m>>1)+(m&1?2:0)]),2),c.setIndex(h),c.computeBoundingSphere();const d=new et(c,t);d.name="Road surface",d.receiveShadow=!0,d.userData.visor=700,e.put(d,2600,!0)}e.asphalt=null}function G0(e){const{walls:t,datum:o}=e.survey,{course:s,track:n}=e,i=1+e.survey.stageIndex,[a,r,h,c,l,f,d,u]=t,{route:m}=e.survey;for(let p=0;p<a.length;p++){if(u[p]&&u[p]!==i)continue;const g=l[p]/100+2e3-o,y=(f[p]-l[p])/100,x={x:a[p]/100,y:g,z:r[p]/100},b={x:h[p]/100,y:g,z:c[p]/100},v=d[p]===3;m.distance(x.x,x.z)>70||(v?s.post(x,Math.max(.04,b.x),y,"steel"):s.panel(x,b,y,0,0,["concrete","steel","stone",,"wood"][d[p]]))}i1(e)}function $0(e,t,o,s){const{trees:n,route:i,hills:a,cover:r}=e.survey,[h,c,,l,f,d]=n;for(let u=0;u<h.length;u++){const m=h[u]*.1,p=c[u]*.1,g=Math.abs(l[u])*.05,y=d[u]>=64,x=d[u]===127,b=d[u]===126,v=b?4:y?d[u]-64:d[u];if(i.distance(m,p)>(v>31&&!x?42:260)||a&&Bi(a,m,p,e.ground(m,p)+g)||r&&r(m,p)>=Ps.potato)continue;const w=y?ot(h[u]*7919^c[u]):o,S=v>31?-1:v%16>>2,M=v%4,k=w(),C=S===2,_=x?0:b?12:v>31?k<.5?14:7:C?M<2?0:M<3?1:2:S===3?11:[4,6,12,4][(M+S)%4],z=.6*s(m*.031,p*.037)+.4*w(),A=x?5992784:C?4873541:v>31?z>.6?7307320:5926963:z>.68?7437895:z>.5?5991741:z>.33?4808247:5465930;t({x:m,z:p,surveyed:v<32||x,screen:x,gum:b,r:y?w:null,gone:l[u]<=0},_,g,f[u]*.05*(.9+.2*w()),J(A,.72+.56*w()))}if(r){r1(e,t),e.herd=c1(e);for(const{x:u,y:m,z:p,size:g}of e.herd)e.course.post({x:u,y:m,z:p},.55*g,1.4*g,"tree")}}const Us=6371624,Yt=8613972,Xo=9453869,So=7624266,Pe=2703175,pe=5321765,Ne=6636846,We=8478790,Is=3678489,Ss=5856083,ra=2565665,Ge=5058595,ca=6906454,Y0=4678247,zr=14802887,X0=[14012335,13356223,13942947,12175300,15261646,12437414];function ss(e,t){const o=(a,r,h)=>new K(t.x+t.cos*a-t.sin*h,t.y+r,t.z+t.sin*a+t.cos*h),s=(a,r,h,c,l,f,d)=>e.box(o(a,r,h),c,l,f,t.heading,d);function n(a,r,h,c,l){e.beam(o(...a),o(...r),h,c,l)}function i(a,r,h,c,l){e.face(o(...a),o(...r),o(...h),c?o(...c):null,l)}return{at:o,box:s,beam:n,face:i}}function Sr(e,t,o,s){const{face:n,beam:i,box:a}=t,{a:r,b:h,h:c,rise:l,hip:f}=e,d=o===Yt,u=r+(d?.71:.58),m=-h-.58,p=h+.62+s,g=u-f,y=c+l,x=s*.34,b=[-g,y,x],v=[g,y,x];for(const w of[m,p]){const S=[-u,c,w],M=[u,c,w];n(S,M,v,b,o),i(S,M,.17,d?.33:.15,d?Yt:pe),e.barn||(a(0,c+.025,w+Math.sign(w)*.109,2*u+.15,.086,.128,Ss),a(0,c-.097,w-Math.sign(w)*.04,u*2,.056,.073,Is));const k=Math.floor(2*u/.64);for(let C=0;C<k;C++){const _=u*((C+.5)*2/k-1),z=w-Math.sign(w)*.14,A=.53;i([_,c-.11,z],[_,c-.11+A*l/Math.abs(w-x),z-Math.sign(w)*A],.086,.096,Ge)}}for(const w of[-1,1]){const S=[u*w,c,m],M=[u*w,c,p],k=[g*w,y,x];if(n(S,M,k,null,o),i(S,M,.155,.187,pe),i(S,k,d?.19:.126,.112,d?Yt:Ge),i(M,k,d?.19:.126,.112,d?Yt:Ge),f<1.04){const C=x+(e.seed-.5)*.8,_=u-f*.28;a(w*_,c+.74,C,.14,.95,.76,Is),a(w*(_+.08),c+.74,C,.045,.72,.54,1381652);for(const z of[-.15,0,.15])a(w*(_+.11),c+.74,C+z,.035,.78,.056,We)}}if(a(0,c-.044,(m+p)/2,u*2-.07,.09,p-m-.08,pe),a(0,y+.036,x,2*g+.23,d?.31:.138,d?.42:.204,d?Yt:o),d)for(let w=-Math.floor(g);w<=Math.floor(g);w++)i([w,y+.22,x+.06],[w,y-.55,x-.46],.054,.058,We),i([w,y+.24,x-.06],[w,y-.53,x+.46],.054,.058,We)}function H0(e,t,o){const{box:s}=e;return function(i,a,r,h,c,l=!1){const f=i===0||i===2,d=i===2||i===-1?-1:1,u=(y,x,b,v,w,S,M)=>f?s(a+y,r+x,d*(t.b+b),v,w,S,M):s(d*(t.a+b),r+x,a+y,S,w,v,M),m=h*.5,p=c*.5;u(0,0,.046,h+.18,c+.174,.124,o),u(0,0,.117,h+.03,c+.044,.048,3156512),u(0,0,.143,h-.086,c-.09,.019,Pe);const g=t.kind==="timber"?12561798:zr;for(const y of[-1,1])u(0,y*p,.158,h+.12,.071,.074,g),u(y*m,0,.158,.068,c+.046,.074,g);if(u(0,.145*c,.157,h,.05,.058,g),u(0,0,.169,.054,c,.071,g),h>1.41)for(const y of[-1,1])u(y*m*.49,0,.151,.04,c,.044,g);if(u(0,-p-.079,.138,h+.32,.105,.311,12433056),u(0,p+.12,.108,h+.29,.091,.18,o),!!l)for(const y of[-1,1]){const x=y*(m+.136+h*.163);u(x,0,.069,h*.32,c+.112,.069,o);for(const b of[-p*.69,p*.69])u(x,b,.115,h*.31,.076,.034,4668717),u(x-y*h*.096,b,.143,.149,.04,.027,ra)}}}function K0(e,t,o,s,n){const{box:i,beam:a}=t,r=e.a+.06,h=e.b+s-.06,c=e.h-.076,l=e.kind==="glazed";i(0,n*.5-.225,e.b+s*.5,2*r,n+.45,s+.19,ca),i(0,n+.028,e.b+s*.5,2*r+.11,.108,s+.19,We),i(0,c-.113,h,2*r+.32,.202,.187,pe);for(const f of[-1,1]){const d=[.85,r*.57,r-.092];for(const g of d){const y=f*g;i(y,(c+n)*.5,h,.137,c-n,.134,o);for(const x of[.18,.29,c-n-.28])i(y,c-x,h,.212,.099,.206,o);if(!l)for(const x of[-1,1])Math.abs(y+x*.49)>r+.05||a([y,c-.714,h],[y+x*.552,c-.125,h],.085,.102,Ne)}const u=r-.86,m=f*(r+.85)*.5;i(m,n+.955,h,u,.092,.146,o),i(m,n+.16,h,u,.093,.127,pe);const p=Math.floor(u/.154);for(let g=0;g<p;g++){const y=f*(.85+u*(g+.5)/p);i(y,n+.557,h,.107,.743,.048,g%7?o:pe),l||i(y,n+.614,h+.014,.137,.157,.046,o)}if(i(r*f,n+.971,e.b+s/2,.132,.122,s,Ne),l){const g=c-n-1.08;i(m,n+1+g*.5,h-.089,u,g,.069,Pe);const y=Math.ceil(u/.61);for(let x=1;x<y;x++)i(f*(.85+x*u/y),n+1+g*.5,h-.024,.053,g,.063,o);i(m,c-.63,h-.021,u,.058,.068,zr),i(f*r,n+1+g*.5,e.b+s*.5,.073,g,s,Pe)}}}function Z0(e,t){const{box:o}=t,s=e.h+e.rise+.49,n=e.a*(e.seed>.47?-.47:.38),i=-.82;o(n,s-1.46,i,.6,2.92,.56,10585459),o(n,s-.16,i,.72,.146,.676,7879715),o(n,s+.011,i,.643,.19,.61,8472371),o(n,s+.153,i,.81,.091,.753,3944489),o(n,s+.219,i,.372,.099,.366,2432537),e.chimney=t.at(n,s+.24,i)}function Q0(e,t){const{a:o,b:s,h:n,seed:i,kind:a}=e,{box:r,beam:h}=t,c=a==="timber"||a==="gallery"&&i<.52,l=c?pe:X0[Math.min(5,Math.floor(i*6))],f=c?i<.27?Yt:6249043:a==="dairy"||i<.38?Xo:So,d=a==="glazed"?Y0:c?We:i>.6?4548181:i>.27?6566697:3690309,u=["glazed","gallery","timber"].includes(a)?1.37:0,m=.41+i*.29;if(r(0,m*.5-.54,0,2*o+.18,m+1.08,2*s+.18,ca),r(0,(n+m)/2,0,2*o,n-m,2*s,l),r(0,m+.072,0,2*o+.13,.116,2*s+.13,c?Is:10128762),r(0,n-.16,0,2*o+.18,.135,2*s+.15,c?Ne:14275517),c)for(const g of[-1,1])for(const y of[-1,1])for(let x=m+.093,b=0;x<n;x+=.205,b++){const v=(b&1)===1;r(g*o,x,y*s,v?.33:.195,.19,v?.195:.34,b%3?Ne:Ge)}Sr(e,t,f,u),Z0(e,t);const p=H0(t,e,d);for(const g of[-1,1]){const y=a==="lime"||a==="glazed",x=m+(c?1.38:1.42),b=y?1.36:1.22,v=c?.96:y?1.57:1.23;if(p(0,g*o*.59,x,v,b,!u||a==="gallery"),p(2,g*o*.59,x,v*.91,b,!1),a!=="timber"&&a!=="dairy")for(const S of[-1,1])p(g,S*s*.437,x,v*.84,b,a==="lime");else p(g,0,x,v,b,!0);r(g*(o+.15),(n-.09)/2,s-.18,.098,n-.09,.106,Ss),h([g*(o+.15),n-.37,s-.18],[g*(o+.15),n-.03,s+.56],.09,.092,Ss),h([g*(o+.15),.198,s-.18],[g*(o+.15),.064,s+.16],.102,.1,Ss)}if(r(0,m+1.079,s+.051,1.31,2.23,.126,d),r(0,m+1.038,s+.126,1.04,2.08,.109,Us),r(0,m+1.582,s+.191,.768,.656,.049,Pe),r(0,m+1.582,s+.224,.059,.663,.048,d),r(.364,m+.981,s+.244,.157,.042,.062,ra),u)K0(e,t,d,u,m);else{const g=m+2.32;h([-1.12,g+.33,s],[1.12,g+.33,s],.16,.124,pe),t.face([-1.21,g,s+.96],[1.21,g,s+.96],[1.21,g+.39,s],[-1.21,g+.39,s],f);for(const y of[-1,1])h([y*.92,g-.48,s],[y*.92,g,s+.88],.083,.095,Ge)}for(let g=0;g<3;g++){const y=m*(3-g)/3;r(0,(y-.18)*.5,s+u+.297*g+.192,1.63+g*.13,y+.18,.398,7696225)}}function J0(e,t){const{a:o,b:s,h:n,kind:i}=e,{box:a,beam:r}=t,h=i==="loft",c=h||e.seed<.19,l=e.seed>.48?6570545:pe;a(0,-.52,0,2*o+.13,1.41,2*s+.13,ca),a(0,n/2+.065,0,2*o,n-.13,2*s,l),Sr(e,t,c?Yt:e.seed>.64?5853257:So,0);const f=h?.94:1.66,d=n-.32;a(0,d*.5+.115,s+.049,f*2+.24,d,.124,Is);for(const u of[-1,1]){const m=u*f*.5;a(m,d*.5+.119,s+.116,f-.036,d-.13,.094,Us),r([u*.084,.31,s+.2],[u*(f-.12),d-.19,s+.2],.085,.117,We);for(const p of[.44,d-.29])a(m,p,s+.199,f-.09,.129,.054,Ne),a(u*f*.81,p,s+.261,f*.43,.049,.048,ra);a(u*(f+.102),n*.5,s+.104,.216,n,.231,pe);for(const p of[-s,-s*.52,0,s*.52,s])a(u*o,n*.5,p,.199,n,.219,Ne);if(r([u*(o+.085),.32,-s+.08],[u*(o+.085),n-.17,-.14],.11,.12,Ge),r([u*(o+.085),.32,s-.08],[u*(o+.085),n-.17,.14],.116,.13,Ge),!h){const p=(o+f)*.5;a(u*p,1.83,s+.069,1.16,.736,.094,Ne),a(u*p,1.83,s+.135,.98,.568,.064,1513493);for(const g of[-.24,0,.24])a(u*p+g,1.83,s+.198,.047,.571,.093,We);i==="stable"&&(a(u*(o-1.1),1.25,s+.122,1.386,2.32,.142,Us),a(u*(o-1.1),1.36,s+.231,1.44,.119,.119,We),a(u*o,n*.5,s+.05,.24,n,.21,Ge))}}a(0,n-.17,s+.112,f*2+.54,.257,.244,Ne)}function t5(e,t){const o=ss(e.details,t);t.barn?J0(t,o):Q0(t,o)}function e5(e,t,o,s,n,i){const{a,b:r,y:h,heading:c}=o,l=ss(t,o),{box:f,face:d,beam:u}=l,m=7828322,p=15131082,g=15261646,y=4668203,x=i===Yt,b=x?.27:.14,v=3.08,w=v+(x?2.16:1.75),S=r+1.72,M=-r-.58,k=.47,C=a+.57;e.buildings.push({x:o.x,z:o.z,r:Math.hypot(a,r)+1.2}),e.course.box({...o,y:h-1.6},2*a,2*r,4.78,c,"concrete"),e.course.box({...l.at(0,0,r+.73),y:h-1.41},a*2+.18,1.53,1.91,c,"stone"),f(0,-.55,0,2*a+.13,1.96,2*r+.163,m),f(0,1.735,0,2*a,2.67,2*r,g),f(0,.52,0,2*a+.031,.203,2*r+.036,n),f(0,-.28,r+.7,2*a+.02,1.32,1.5,11117709),f(0,.39,r+.73,2*a+.23,.113,1.58,p);for(const z of[M,S])if(d([-C,v,z],[C,v,z],[C,w,k],[-C,w,k],i),f(0,v-.048,z,2*C,b,.178,i),f(0,v-.158,z+.011,2*C+.06,.117,.136,n),x)for(let A=-C+.036;A<C;A+=.089){const D=.16+.096*s();f(A,v-.017,z+.088*Math.sign(z),.076,D,.031,J(12625534,.33+.5*s()))}f(0,w,k,2*C+.13,.158,.246,i),f(a*.46,w-.17,-.37,.54,1.84,.46,g),f(a*.46,w+.72,-.37,.68,.138,.59,7946028),f(a*.46,w+.79,-.37,.46,.057,.36,y);for(const z of[-1,1]){const A=z*a;d([A,v-.07,M+.4],[A,w,k],[A,v-.07,S-.32],null,g),f(A,v-.079,k,.13,.135,S-M-.65,n);for(const D of[M,S])u([z*C,v-.071,D],[z*C,w+.11,k],.15,.22,n),u([z*(C+.074),v-.094,D],[z*(C+.074),w+.084,k],.046,.043,p);for(let D=-1;D<=1;D++)f(A+z*.027,3.83,k+D*.21,.086,.36-Math.abs(D)*.08,.12,3421743);f(A+z*.042,1.71,0,.104,1.32,.97,n),f(A+z*.109,1.73,0,.062,1.13,.816,Pe),f(A+z*.154,1.73,0,.027,1.17,.054,p),f(A+z*.154,1.952,0,.028,.052,.84,p),f(A+z*.143,1.041,0,.217,.078,1.13,p)}const _=r+1.315;for(let z=-3;z<=3;z++){const A=z*(a-.13)/3;f(A,1.69,_,.117,2.6,.137,n),f(A,.619,_,.175,.42,.189,p),f(A,2.665,_,.169,.38,.172,n);for(const D of[-1,1])Math.abs(z+D)<=3&&u([A,2.424,_],[A+D*.377,2.85,_],.09,.076,n);if(!(z===-1||z===0||z===3))for(let D=1;D<=7;D++){const P=A+D/8*(a-.13)/3;f(P,.797,_,.084,.631,.047,D%2?n:p),f(P,.856,_,.146,.114,.064,n)}}f(0,2.899,_,2*a+.11,.168,.143,n),f(0,2.921,_+.08,2*a+.09,.045,.044,p);for(const z of[-1,1])f(z*(a-.13)*2/3,1.125,_,.6667*(a-.13),.082,.141,n);f(0,1.457,r+.043,1.152,2.07,.103,n),f(0,1.39,r+.109,.906,1.85,.074,4215890),f(0,1.875,r+.152,.718,.66,.042,Pe);for(const z of[-1,1])for(const A of[.41,.773]){const D=a*z*A,P=r+.068;f(D,1.698,P,1.171,1.397,.107,n),f(D,1.713,P+.069,1,1.211,.069,Pe),f(D,1.713,P+.115,.062,1.27,.048,p),f(D,1.949,P+.109,1.08,.061,.049,p),f(D,1,P+.013,1.33,.092,.271,p)}for(let z=0;z<3;z++)f(0,.336-.14*z,_+.265+z*.274,1.72+.16*z,.2,.39,m)}function o5(e,t,o,s,n,i){const a=e.details;let r=null;for(let h=-s;h<=s;h++){const c=e.track.sample(t+2.18*h),l=X(c,6.27*o);if(l.y=e.ground(l.x,l.z),r&&h!==0&&h!==1){a.active=e.course.panel(r,l,1.04,52,1240,"wood"),a.box(r.clone().setY(r.y+.446),.125,1.37,.126,c.heading,6574137);for(const f of[.265,.758])a.beam(r.clone().setY(r.y+f),l.clone().setY(l.y+f),.073,.081,6310449);for(let f=0;f<13;f++){const d=r.clone().lerp(l,(f+.51)/13),u=.85+i()*.086;d.y+=u*.5+.055,a.box(d,.051,u,.128,c.heading,J(n,.62+.49*i()))}a.active=null}r=l}}function s5(e,t){const o=ot(2918),s=[[74,1,16,5.25,2.58,3765653,Yt,6],[1742,-1,18,5.96,2.97,4682881,So,8],[2698,1,20,5.62,2.74,4684146,Xo,6],[2776,-1,14,5.49,2.47,2979488,Yt,8],[2814,-1,18,5.88,2.77,4747888,So,7],[2853,1,14,5.45,2.53,2647958,Yt,6],[2904,-1,16,5.74,2.71,6322791,Xo,7],[2955,1,17,5.21,2.49,3435922,Yt,7],[2998,1,14,5.65,2.76,5011841,So,6],[3065,-1,18,5.9,2.69,3695002,Yt,9],[3155,1,16,6.17,2.94,6976096,Xo,6]];for(const[n,i,a,r,h,c,l,f]of s){const d=e.track.sample(n),u=X(d,a*i),m=d.heading+i*Math.PI/2+.24*(o()-.5),{x:p,z:g}=u,y={x:p,z:g,a:r,b:h,heading:m,cos:Math.cos(m),sin:Math.sin(m)},{at:x}=ss(t,{...y,y:0});let b=-1/0;for(const v of[-1,0,1])for(const w of[-1,0,1]){const S=x(v*r,0,w*h);b=Math.max(b,e.ground(S.x,S.z))}y.y=b-.147,e5(e,t,y,o,c,l),o5(e,n,i,f,o()<.54?c:10126420,o)}}function Wn(e){return $(2306,2390,-e)*(1-$(2852,2967,-e))}function n5(e,t,o,s){if(t>-2306||t<-2967||o.d>148)return!1;const n=o.lateral<0,i=$(n?62:9,n?148:41,o.d),a=(n?.843:.684)*Wn(t)*(1-i)*(s>3?1:.73);return .69*W(e*.031,t*.021)+.31*W(t*.105,e*.127)<a}const a5=[[[2545,-62],[2576,-17],[2597,-9],[2638,-7.3],[2664,-8.6],[2676,-24],[2686,-55]],[[2699,36],[2707,12.6],[2734,8.7],[2784,6.6],[2805,9],[2825,32]],[[2757,-71],[2775,-32],[2782,-10],[2815,-7.4],[2856,-7.9],[2877,-11],[2892,-29],[2903,-63]],[[2911,-64],[2924,-23],[2947,-8.4],[2986,-7],[3003,-8.1],[3007,-17],[3031,-52]],[[3046,34],[3054,12],[3074,8.1],[3091,8.6],[3104,17.4],[3118,43]],[[3118,-35],[3128,-18],[3140,-10.7],[3151,-9],[3161,-10],[3178,-22]]];function i5(e){const t=e.details,o=ot(294714),s=[],n=()=>o()<.32?7630178:o()<.52?6577748:6116936;for(const i of a5){let a=null;for(let r=1;r<i.length;r++){const h=([p,g])=>X(e.track.sample(p),g),c=h(i[r-1]),l=h(i[r]),f=Math.max(1,Math.round(c.distanceTo(l)/(2.64+.66*o()))),d=Math.atan2(l.x-c.x,c.z-l.z),u=n(),m=o()<.39;for(let p=r===1?0:1;p<=f;p++){const g=c.clone().lerp(l,p===f?1:(p+.14*(o()-.5))/f);g.x+=.22*(o()-.5),g.z+=.22*(o()-.5),g.y=e.ground(g.x,g.z);const y=1.03+o()*.21,x=g.clone();x.x+=(o()-.5)*.136,x.z+=(o()-.5)*.136,x.y+=y;const b=g.clone();if(b.y-=.22,t.active=a?e.course?.panel(a.q,g,y,22,596):e.course?.post(g,.078,y,"wood",10,358),t.beam(b,x,.128,.136,n()),a){const v=(M,k)=>M.q.clone().lerp(M.tip,k),w=(M,k)=>(M.x+=Math.cos(d)*k,M.z+=Math.sin(d)*k,M),S={q:g,tip:x};for(const M of[.36,.826]){const k=.082*(M>.6?1:-1),C=w(v(a,M),k),_=w(v(S,M),k);t.beam(C.lerp(_,-.028),_.lerp(C,-.04),.048,.119+o()*.037,u)}m&&(p===1||p===f)&&t.beam(w(v(a,.2),.059),w(v(S,.89),.059),.044,.092,u)}t.active=null,a={q:g,tip:x},s.push(g)}}}e.hamlet.rails={posts:s,clear(i,a,r){return a>-2220||a<-3040?!1:s.some(h=>(i-h.x)**2+(a-h.z)**2<r*r+3.46)}}}function r5(e,t,o,s,n,i,a,r){const{pos:h,idx:c,col:l,uv:f}=e,d=h.length,u=Math.cos(i),m=Math.sin(i),p=24,g=o+s-.075,y=J(a()<.59?16770733:16773316,1.08+.41*a());function x(v,w,S,M,k,C){h.push(t.x+u*v-m*S,g+w,t.z+m*v+u*S);const _=M*(.31+.69*Math.min(1,1+w/s+.028));l.push(y.r*_,y.g*_,y.b*_),f.push(k,C)}const b=[[-1,.012,.51],[-1,.42,.71],[-1,.83,.96],[-1,.968,.9],[-.94,1,1.06],[-.66,1,.97],[-.64,.985,.61],[-.615,1,1.02],[.615,1,.99],[.64,.985,.61],[.66,1,.98],[.94,1,1.08],[1,.968,.96],[1,.83,1.02],[1,.42,.81],[1,.012,.48]];for(let v=0;v<b.length;v++){const[w,S,M]=b[v];for(let k=0;k<=p;k++){const C=k%p*rt/p,_=h.length/3,z=s*S*(1+.012*Math.sin(5*C+11*S)+.014*Math.cos(8*C+w)),A=Math.abs(w)===1,D=z*Math.cos(C),P=z*Math.sin(C),j=n*w+Math.sin(11*C+w*7)*.016;if(x(D,P,j,M*(.95+.13*a()),A?k/p*3:j/s,A?S*2:k/p*4),v&&k){const T=_-1-p;c.push(_-1,_,T-1,T-1,_,T)}}}for(let v=0;v<114;v++){const w=rt*a(),S=Math.sin(w),M=Math.cos(w),k=h.length/3,C=(a()*2-1)*n,_=a(),z=a(),A=.032+a()*.099;x(s*M,s*S,C,.95,z,_),x((s+A*.59)*M+S*A,(s+A*.59)*S-M*A,C+a()*.06-.03,1.17,z+.012,_+.135),x(s*M,s*S,C+.021,.86,z+.02,_),c.push(k,k+1,k+2)}Ye(e,r,d,h.length)}function c5(e,t){const o=ot(83712),s=new Map,n=new xt({map:t,vertexColors:!0,bumpMap:t,bumpScale:.0026,side:it});n.onBeforeCompile=r=>{dt(r,e),Ut(r,e,.31)};const i=e.bales=[];function a(r,h,c){const l=X(r,c*h,0,9*o()-4.5),{x:f,z:d}=l;if(e.nearest(f,d).d<6.55||e.control?.clear(f,d,1.5))return;const u=e.ground(f,d);if(u<e.waterLevel+2.6||Math.hypot(e.ground(f+1,d)-u,e.ground(f,d+1)-u)>.29||i.some(b=>(b.x-f)**2+(b.z-d)**2<12))return;const m=Math.floor(r.s/116);s.has(m)||s.set(m,{pos:[],idx:[],col:[],uv:[]});const p=.688+o()*.145,g=.594+.12*o(),y=1.84+.5*Math.sin(d*.014)+.27*o(),x=e.course?.box({x:f,y:u,z:d},p*2,g*2,p*1.94,y,"bale",163+64*o(),2730);i.push({x:f,y:u,z:d,radius:p,heading:y,id:x?.id}),r5(s.get(m),l,u,p,g,y,o,x)}for(const[r,h,c]of[[85,498,-1],[162,789,1],[506,807,-1],[1340,1513,1],[2243,2413,-1],[2470,2720,1]])for(let l=r;l<=h;l+=17+o()*27){const f=e.track.sample(l);o()<.63&&a(f,c,7.86+7.13*o());for(let d=20+o()*18;d<138;d+=16+o()*25)o()>.16&&a(f,c,d)}for(const r of s.values()){const h=ut(r.pos,r.idx,r.col,r.uv),c=new et(h,n);c.name="Bundled straw",c.castShadow=c.receiveShadow=c.userData.obstacle=!0,c.layers.enable(gt),$e(c,r),e.put(c,462,!1,205)}}const l5=[[61,-24,"gallery",-13,5],[77,-32,"loft",-66],[89,17,"dairy",17,-6],[84,34,"stable",-61],[127,26,"lime",-21,6],[111,37,"loft",12],[121,-19,"timber",18,-3],[176,-25,"church",16,0],[205,-42,"loft",-8],[188,19,"glazed",-11,-7],[210,22,"barn",12],[246,31,"gallery",29,-7],[251,17,"loft",-60],[258,-18,"lime",-7,-3],[276,-25,"barn",31],[318,-30,"stable",-13,2],[333,-44,"timber",-42],[358,63,"loft",-10],[548,-29,"barn",15,-9],[593,65,"loft",-12],[625,22,"timber",-16,-1],[648,29,"stable",22],[668,-18,"glazed",13,8],[692,-33,"barn",-52],[724,25,"dairy",28,8],[740,44,"gallery",-30],[775,-18,"lime",-17,-5],[791,-29,"loft",20],[860,48,"barn",-29],[993,-59,"loft",12],[1094,19,"stable",-22,-5],[1127,32,"timber",1,5],[1166,-27,"gallery",-8,3],[1186,-18,"loft",27],[1226,-19,"dairy",9,-5],[1248,-28,"stable",69],[1342,53,"loft",18],[1534,62,"barn",-7],[1592,26,"timber",23,6],[1616,24,"loft",41],[1672,-19,"gallery",-8,-4],[1690,-30,"barn",-58],[1711,22,"stable",-7,-7],[1723,36,"lime",-30],[1775,17,"glazed",9,1],[1793,24,"loft",64],[1819,-27,"timber",31,-2],[1806,-38,"barn",9],[1855,-20,"lime",-7,1],[1897,27,"dairy",19,7],[1915,40,"stable",-38],[1936,-28,"barn",-10,3],[1945,-44,"gallery",24],[2007,61,"loft",-26],[2100,-31,"timber",-28,8],[2168,56,"stable",-11],[2238,23,"glazed",22,4],[2240,38,"barn",-30],[2281,-17,"dairy",-8,-3],[2296,-33,"loft",11],[2316,26,"timber",-23,-9],[2334,19,"barn",47],[2373,18,"lime",9,3],[2362,37,"stable",-67],[2406,-19,"gallery",18,3],[2428,-27,"loft",-30],[2468,28,"barn",-3,0],[2483,41,"glazed",-53],[2590,-48,"loft",-8]],f5={gallery:[5.58,3.04,3.34,4.27,1.8],glazed:[5.12,3.59,3.67,3.57,2.1],timber:[4.35,2.95,3.09,4.21,.86],lime:[4.94,3.56,3.7,3.43,2.85],dairy:[4.16,3.32,3.28,3.23,.33],stable:[7.42,3.49,3.15,4.49,2.55],barn:[4.9,3.27,3.39,4.52,.62],loft:[3.15,2.21,2.52,3.42,.24],church:[4.45,8.48,5.85,5.42,2.25]},ln=(e,t)=>Math.floor(e/24)*16384+Math.floor(t/24),h5=[];function la(e,t){return{point:t.entry,heading:e.sample(t.gs).heading+t.side*Math.PI*.5}}function Ja(e,t){const o=t.x-e.x,s=t.z-e.z,n=Math.hypot(o,s);return{x:e.x,z:e.z,u:o/n,v:s/n,span:n}}function fn(e,t,o){const s=t-e.x,n=o-e.z,i=Math.abs(s*e.cos+n*e.sin)-e.a,a=-s*e.sin+n*e.cos,r=Math.abs(a)-e.b;return{distance:Math.max(i,r),side:i,front:a}}function ti(e,t,o){let s=1/0,n=4;for(const i of e.traces){const a=t-i.x,r=o-i.z,h=a*i.v-r*i.u,c=a*i.u+r*i.v,l=Math.max(0,-c,c-i.span),f=h*h+l*l;f>=s||(s=f,n=h)}return{d:Math.sqrt(s),side:n}}function d5(e,t){const o=new Map,s=e.width/2,n=l5.map(([c,l,f,d,u],m)=>{const p=e.sample(c),g=Math.sign(l),y=X(p,l),x=p.heading+g*Math.PI/2+d*Math.PI/180,b=Math.cos(x),v=Math.sin(x),w=f==="barn"||f==="stable"||f==="loft",S=W(m*13.47,6.53),M=f==="church"?0:S-.5,[k,C,_,z,A]=f5[f].map((q,E)=>q+M*[.91,.54,.34,.68,0][E]),D=t(y.x,y.z),P=u!==void 0,j=c+(u||0),T=e.sample(j),L=f==="church"?4.12:2.79+.41*S,F=X(T,g*(s+L)),R=X(T,g*(s-.17)),U={x:y.x-v*(C+(w?.29:1.04)),z:y.z+b*(C+(w?.29:1.04))},B=P?[Ja(R,F),Ja(F,U)]:[],V={x:y.x,z:y.z,y:D,s:c,d:l,angle:d,heading:x,side:g,cos:b,sin:v,kind:f,barn:w,a:k,b:C,h:_,rise:z,hip:A,seed:S,entry:F,start:R,door:U,gs:j,setback:L,traces:B,present:P},I=Math.hypot(k,C)+9,N=P?R:y;for(let q=Math.min(y.x,N.x)-I;q<Math.max(y.x,N.x)+I+24;q+=24)for(let E=Math.min(y.z,N.z)-I;E<Math.max(y.z,N.z)+I+24;E+=24){const G=ln(q,E);o.has(G)||o.set(G,[]),o.get(G).push(V)}return V}),i=(c,l)=>o.get(ln(c,l))||h5;for(const c of n){if(!c.present||c.barn||c.kind==="church"||c.seed<.56&&c.s!==625)continue;const l=la(e,c).heading;for(const f of c.seed>.67?[1,-1]:[-1,1]){const d=4.78+.83*c.seed,u=3.24+.92*c.seed,m={x:c.entry.x+f*d*Math.cos(l)+u*Math.sin(l),z:c.entry.z+f*d*Math.sin(l)-u*Math.cos(l),heading:l+c.angle*.006};if(!r(m.x,m.z,1.34)){c.well=m;break}}}function a(c,l,f,d){const u=$(1.59,4.86,d.d-s);if(!u)return f;let m=0,p=0,g=0;for(const y of i(c,l)){const{distance:x}=fn(y,c,l);if(x<=.57)return tt(f,y.y,u);if(x>=6.9)continue;const b=1-$(1.78,6.9,x),v=b/(x-.57)**2;m+=y.y*v,p+=v,g=Math.max(g,b)}return p?tt(f,m/p,u*g):f}function r(c,l,f=0){for(const d of i(c,l))if(d.well&&(c-d.well.x)**2+(l-d.well.z)**2<(1.14+f)**2||fn(d,c,l).distance<1.6+f||d.present&&ti(d,c,l).d<1.73+f)return!0;return!1}function h(c,l){let f=4,d=0,u=0,m=1;for(const p of i(c,l)){const{side:g,front:y,distance:x}=fn(p,c,l);if(p.well){const k=Math.hypot(c-p.well.x,l-p.well.z);m=Math.min(m,.46+.54*$(.42,1.2,k)),u=Math.max(u,.62*(1-$(.97,2.52,k)))}m=Math.min(m,.44+.56*$(-.32,1.73,x));const b=y-p.b,v=Math.max(g,Math.abs(b-1.42)-1.96),w=(1-$(.22,2.65,v))*(p.barn?.91:.64);if(u=Math.max(u,w),!p.present)continue;const S=ti(p,c,l),M=1-$(1.29,3.22,S.d);M<=d||(f=at(S.side,-3.9,3.9),d=M)}return[f,d,u,m]}return{sites:n,clear:r,height:a,features:h,near:(c,l)=>o.has(ln(c,l))}}const u5=[6636846,8478790,6177843,6570545],ei=[5979693,6508861,5321765,6570545],p5=6249043,hn=3483420,dn=2565406,uo=(e,t)=>new K(e.x,e.y+t,e.z),Uo=[-1,1];function oi(e,t,o,s,n,i){const a=e.details,r=t.distanceTo(o);if(r<.35)return;const h=Math.atan2(o.z-t.z,o.x-t.x),c=(s()-.47)*.081,l=()=>i[Math.floor(s()*4)],f=n===1?1.26:n===2?1.02:1.04;a.active=e.course?.panel(t,o,f,n===1?52:32,n===1?1380:784);const d=uo(o,f+.16*s());d.x+=c,a.beam(uo(o,-.29),d,.148,.157,l());const u=n===2?[.29,.62,.97]:[.34,f-.144];for(const g of u)a.beam(uo(t,g+.07*s()),uo(o,g+.07*s()),.082+.034*s(),.116+.025*s(),l());if(n!==1){a.active=null;return}const m=Math.max(2,Math.round(r/.208)),p=r/m-.043;for(let g=0;g<m;g++){const y=(g+.5)/m,x=t.clone().lerp(o,y),b=.5*x.y+.5*e.ground(x.x,x.z),v=f+.063*s()+.071*Math.sin(y*3.14);x.x+=Math.sin(h)*.074,x.z-=Math.cos(h)*.074,x.y=b+v*.5-.041;const w=l();a.box(x,p,v,.061,h,w);const S=new K(Math.cos(h)*p*.5,0,Math.sin(h)*p*.5),M=uo(x,v*.5);a.face(M.clone().sub(S),M.clone().add(S),uo(M,.078),null,w)}a.active=null}function m5(e,t){if(!globalThis.document?.createElement)return;const o=De(1024,512,(h,c,l)=>{h.fillStyle="#153352",h.fillRect(0,0,c,l),h.lineWidth=2,h.strokeStyle=h.fillStyle="#dee5db",h.textAlign="center",h.font="bold 44px Georgia";for(let f=0;f<t.length;f++){const d=f%8*128,u=(f>>3)*64;h.strokeRect(d+6,u+5,116,54),h.fillText(String(12+f*3+f%5),d+64,u+46)}},!1),s=[],n=[],i=[];for(let h=0;h<t.length;h++){const c=s.length/3;for(const[l,f,d]of[[0,0,0],[1,0,1],[1,1,2],[0,1,3]]){const u=t[h][d];s.push(u.x,u.y,u.z),i.push((h%8+.016+l*.968)/8,1-((h>>3)+.97-f*.94)/8)}n.push(c,c+1,c+2,c,c+2,c+3)}const a=new xt({map:o,side:it});a.onBeforeCompile=h=>dt(h,e,1.3);const r=new et(ut(s,n,null,i),a);r.receiveShadow=!0,e.put(r,125)}function g5(e,t,o){const s=ot(3662+t.s),n=e.details,{gs:i,side:a,kind:r}=t,h=r==="church"||r==="gallery"||r==="lime",c=h||t.seed>.33&&!t.barn,l=t.barn?0:t.seed<.49?-1:1,f=la(e.track,t),d=f.point,u=f.heading,m=Math.cos(u),p=Math.sin(u),g=e.ground(d.x,d.z),y=(T,L,F=0)=>new K(d.x+m*T-p*F,g+L,d.z+p*T+m*F),x=(T,L,F,R,U,B,V)=>n.box(y(T,L,F),R,U,B,u,V),b=(T,L,F,R,U)=>n.face(y(...T),y(...L),y(...F),y(...R),U),v=t.seed<.42?ei:u5,w=()=>v[Math.floor(s()*4)],S=v[1],M=v[0],k=t.barn?1.91:1.73,C=1.36,_=r==="church"?3.76:h?3.11:c?2.54:1.64,z=h?1.77:t.barn?1.14:1.41;function A(T,L){if(e.course?.post(y(T,0),.143,L,"timber"),x(T,L*.5-.16,0,.24,L+.32,.246,M),x(T,.18,0,.268,.494,.268,hn),x(T,L-.107,0,.318,.132,.308,S),x(T,L+.01,0,.369,.084,.368,M),!!c){for(const F of[.57,1.93])x(T,F,0,.264,.098,.264,S);for(let F=0;F<4;F++){const R=.77+F*.253,U=y(T,R-.117,.124),B=y(T+.077,R,.124),V=y(T,R+.117,.124),I=y(T-.077,R,.124),N=y(T,R,.147);n.face(U,B,N,null,S),n.face(B,V,N,null,M),n.face(V,I,N,null,S),n.face(I,U,N,null,hn)}}}function D(T,L,F){const R=T-F*.5,U=T+F*.5;x(T,L,.003,F-.34,.163,.264,S),x(T,L+.166,.003,F+.11,.124,.297,M);for(const B of Uo)b([R,L+.064,B*.476],[U,L+.064,B*.476],[U,L+.483,0],[R,L+.483,0],p5),x(T,L+.038,B*.47,F+.026,.079,.084,hn);x(T,L+.492,0,F+.187,.083,.086,S);for(const B of Uo){const V=T+B*(F*.5-.31);n.beam(y(V,L-.644),y(V-B*.555,L),.109,.112,M),x(V,L+.445,0,.105,.501,.116,S)}}function P(T,L,F,R,U){const B=Math.cos(F),V=Math.sin(F),I=(E,G,O)=>y(T+L*(E*B+O*V),G,O*B-E*V),N=u-L*F;n.active=e.course?.panel(I(0,0,0),I(R,0,0),U,51,1270);for(const E of[.35,U-.132])n.box(I(R*.5,E,0),R,.124,.114,N,M),n.box(I(.22,E,.086),.48,.06,.062,N,dn);const q=Math.floor(R/(t.barn?.284:.148));for(let E=0;E<q;E++){const G=(E+.5)/q,O=U+.12*Math.sin(G*3.14)+.04*s();n.box(I(R*G,(O+.112)/2,-.048),R/q-.036,O-.112,.093,N,w())}n.beam(I(.04,.31,.06),I(R-.06,U-.14,.06),.068,.108,S),n.box(I(R-.14,.996,.092),.222,.063,.071,N,dn),n.active=null}for(const T of Uo)A(T*k,h||T===l?_:1.67);const j=t.seed<.26||t.barn&&t.seed>.67;for(const T of Uo){const L=j?.87+s()*.65:s()*.024;P(T*(k-.134),-T,L,k-.158,z)}if(h&&D(0,_,k*2+.76),l){const T=Math.min(_,2.38);A(l*(k+C),T),c&&D(l*(k+C/2),T,C+.59),P(l*(k+C-.152),-l,t.seed>.83?.49:0,C-.31,z-.09);const L=l*(k+C);x(L,.98,.18,.375,.272,.211,t.seed<.36?4940888:8469033),x(L,1.13,.185,.411,.042,.239,3553077),x(L,1.047,.29,.269,.032,.019,dn),o.push([y(L-.169,1.29,.14),y(L+.169,1.29,.14),y(L+.169,1.46,.14),y(L-.169,1.46,.14)])}for(const T of Uo){const L=-T*a,F=k+(T===l?C:0),R=y(T*F,0);let B=11.4+5.73*s()+(h?2:0);for(const O of e.hamlet.sites){if(!O.present||O.side!==a)continue;const H=(O.gs-i)*L;H>0&&(B=Math.min(B,H*.493))}const V=Math.max(1,Math.round((B-F)/2.58));let I=R;const N=t.barn?2:t.kind==="glazed"||h?1:0;for(let O=1;O<=V;O++){const H=i+L*(F+(B-F)*O/V),Y=X(e.track.sample(H),a*(e.track.width*.5+t.setback+.09*(s()-.5)));Y.y=e.ground(Y.x,Y.z),oi(e,I,Y,s,N,v),I=Y}const q=2.53+.22*s(),E=e.track.sample(i+B*L),G=e.track.width*.5+t.setback;for(let O=1;O<=2+Math.floor(t.seed*5.7);O++){const H=X(E,a*(G+O*q),0,-L*O*.18);if(e.hamlet.clear(H.x,H.z,.6)||e.nearest(H.x,H.z).d<6.2)break;H.y=e.ground(H.x,H.z),oi(e,I,H,s,2,ei),I=H}}}function x5(e){const t=[];for(const o of e.hamlet.sites)o.present&&g5(e,o,t);t.length&&m5(e,t)}function fa(e){const t=new DataView(e);let o=0;const s=[],n=()=>{const i=t.getUint16(o,!0);return o+=2,i};for(;o<e.byteLength;){const i=n(),a=n(),r=[n(),n(),n()],h=new Float32Array(i*3),c=new Float32Array(i*3),l=new Float32Array(i*3),f=new Float32Array(i*2);for(let u=0;u<i;u++){let m=0;for(let y=0;y<3;y++){h[u*3+y]=t.getInt16(o+2*y,!0)/32767;const x=t.getInt8(o+y+6)*r[y];c[u*3+y]=x,m+=x*x}const p=1/Math.sqrt(m||1),g=.17+.83*t.getUint8(o+9)/255;for(let y=0;y<3;y++)c[u*3+y]*=p,l[u*3+y]=g;o+=10,f[u*2]=n()/65535,f[u*2+1]=n()/65535}const d=new Uint16Array(e,o,a);o+=a*2,s.push({pos:h,norm:c,col:l,uv:f,idx:d,extent:r})}return s}let un;async function v5(){return un||(un=fa(await Xe("/topography/stone.bin","Missing outcrops"))),un}const b5=[["/ground/rock_face_01_diff.webp","/ground/rock_face_01_nor_gl.webp"],["/ground/rock_face_02_diff.webp","/ground/rock_face_02_nor_gl.webp"],["/ground/boulder_01_diff.webp","/ground/boulder_01_nor_gl.webp"],["/ground/rock_moss_set_01_diff.webp","/ground/rock_moss_set_01_nor_gl.webp"],["/ground/mountainside_diff.webp","/ground/mountainside_nor_gl.webp"]];function Co(e,t){const[o,s]=b5[t],n=e.texture(o),i=e.texture(s,!0);n.flipY=i.flipY=!1;const a=new kt({map:n,normalMap:i,vertexColors:!0,normalScale:new mt(.87,.87),roughness:.98-.32*e.climate.wetness,envMapIntensity:.35,side:t<2||t===4?it:Ln});return a.onBeforeCompile=r=>{dt(r,e,.71),Ut(r,e,.81),r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float lum=dot(diffuseColor.rgb,vec3(.3,.55,.15));
      vec3 cool=vec3(.82,.92,1.02)*lum;
      float moss=smoothstep(.002,.047,diffuseColor.g-diffuseColor.b*1.14);
      diffuseColor.rgb=mix(cool,diffuseColor.rgb,.24+.53*moss);
      diffuseColor.rgb*=.87+clamp(lum*1.35,.03,.52);
    `)},a}function ns({pos:e,norm:t,col:o,uv:s,idx:n}){const i=new It;return i.setAttribute("position",new Ct(e,3)),i.setAttribute("normal",new Ct(t,3)),i.setAttribute("color",new Ct(o,3)),i.setAttribute("uv",new Ct(s,2)),i.setIndex(new Ct(n,1)),i.computeBoundingSphere(),i}function y5(e,t){const o=new Uint16Array(e.length),s=new Set;let n=0;for(let i=0;i<e.length;i+=3){const a=t[e[i]],r=t[e[i+1]],h=t[e[i+2]],c=Math.min(a,r,h),l=Math.max(a,r,h),f=(c*65536+(a+r+h-c-l))*65536+l;a===r||r===h||a===h||s.has(f)||(s.add(f),o[n++]=e[i],o[n++]=e[i+1],o[n++]=e[i+2])}return o.subarray(0,n)}function w5(e){const{pos:t}=e,o=new Map,s=new Set,n=[];for(let c=0;c<t.length;c+=3){const l=[t[c],t[c+1],t[c+2]].map(f=>Math.round(f*16384)).join(",");o.has(l)||o.set(l,o.size),n.push(o.get(l))}const i=e.idx=y5(e.idx,n);function a(c,l){const f=Math.min(c,l)*65536+Math.max(c,l);s.has(f)?s.delete(f):s.add(f)}for(let c=0;c<i.length;c+=3){const l=n[i[c]],f=n[i[c+1]],d=n[i[c+2]];a(l,f),a(f,d),a(d,l)}const r=new Set;for(const c of s)r.add(Math.floor(c/65536)),r.add(c%65536);const h=n.flatMap((c,l)=>r.has(c)?[l*3]:[]);return n.map((c,l)=>{if(r.has(c))return 1;const f=t[l*3],d=t[l*3+1],u=t[l*3+2];let m=.435**2;for(const p of h)m=Math.min(m,(f-t[p])**2+(d-t[p+1])**2+(u-t[p+2])**2);return 1-$(.011,.435,Math.sqrt(m))})}function M5(e){const{track:t,stones:o,ground:s}=e,n=ot(88245),i=t.width*.5,a=[o[0],o[1],o[9]].map(l=>({...l})),r=a.map(w5),h=[0,1,4].map(l=>Co(e,l)),c=new Map;for(let l=-29;l<t.length+48;l+=2.9+n()*5.6){const f=e.forest?n()<.52?-1:1:-Zo(l),d=W(l*.014,3);if(!(d<.21))for(let u=0;u<(e.forest?2:3);u++){if(n()>[.91,.73,.45][u]*at(d+.38))continue;const m=i+[4.74,11.3,25.9][u]+n()*[2.62,7.3,24][u],p=X(t.sample(l),m*f);if(e.cascade?.clear(p.x,p.z,[4,7,14][u])||e.forest&&(e.plots?.clear(p.x,p.z,4)||e.creek?.clear(p.x,p.z)))continue;const g=e.nearest(p.x,p.z),y=g.d-i-1.6;if(y<1.6)continue;const x=u?3:1.6,b=(s(p.x+x,p.z)-s(p.x-x,p.z))/(2*x),v=(s(p.x,p.z+x)-s(p.x,p.z-x))/(2*x),w=Math.hypot(b,v);if(w<(e.forest?.35:.52))continue;const S=b/w,M=v/w,k=Math.min(y*1.12,[5.8,11,19][u])*(.66+.48*n()),C=.81+n()*.31,_=n(),z=_<.33?0:_<.62?1:2,A=Math.floor(l/71)*a.length+z;c.has(A)||c.set(A,{pos:[],col:[],uv:[],idx:[],type:z});const D=c.get(A),P=D.pos.length/3,j=a[z],T=(n()-.5)*.53,L=.62+.42*n(),F=Math.abs(S*g.dx+M*g.dz)/(g.d||1),R=Math.min(k,y*.885)*(e.forest?.73:1);if(e.control?.clear(p.x,p.z,R+1.15))continue;const U=1/Math.sqrt(1+w*w),B=w*U,V=R*(1.17*U+.5*B);if(Math.sqrt(Math.max(0,1-F**2))*R+V>y+.73)continue;const I=j.extent[1]/j.extent[0],N=j.extent[2]/j.extent[0],q=[.505,.37,.14][z],E=Math.sqrt(1-q*q),G=[.065,.016,-.16][z],O=s(p.x,p.z),H=Math.cos(T),Y=Math.sin(T),Z=e.alpine&&W(p.x*13,p.z*17)>.5,nt=e.alpine?.74+W(p.x*.62,p.z*.76)*.62:1,Q=e.alpine?.44+W(p.x*.327,p.z*.553)*.86:1,ct=e.alpine?(W(p.z*2.7,p.x*4.8)-.5)*.6:0;for(let st=0;st<j.pos.length;st+=3){const vt=j.pos[st],ht=j.pos[st+1],zt=j.pos[st+2],_t=(ht*I*E-zt*N*q)*C*nt,bt=r[z][st/3],yt=1-Math.abs(vt-ct),Qt=R*((zt*N*E+ht*I*q+G)*(Q+yt*ct)-.17*bt),Lt=R*(_t*H+vt*Y),ye=R*(vt*H-_t*Y)*(Z?-1:1),St=Lt*U-Qt*B,Vt=p.x-M*ye+S*St,Rt=p.z+S*ye+M*St,He=s(Vt,Rt),Qr=.82*(O+Lt*B+Qt*U-He)+.18*Qt*Math.min(1.8,1/U),pa=He+Qr*(1-bt)-bt*R*.062-.05;D.pos.push(Vt,pa,Rt);const co=j.col[st]*L*(.81+.19*ht)*(.97-.44*bt)*(.61+.39*$(0,.33,pa-He));if(e.forest){const Xs=at((W(Vt*.63+zt*.87,Rt*.61)-.24)*2.3);D.col.push(co*(.63-.15*Xs),co*(.66+.11*Xs),co*(.58-.36*Xs))}else D.col.push(co*.98,co,co*1.09)}if(D.uv.push(...j.uv),Z)for(let st=0;st<j.idx.length;st+=3)D.idx.push(P+j.idx[st],P+j.idx[st+2],P+j.idx[st+1]);else for(const st of j.idx)D.idx.push(P+st)}}for(const l of c.values()){const f=new et(ut(l.pos,l.idx,l.col,l.uv),h[l.type]);f.castShadow=f.receiveShadow=!0,f.layers.enable(gt),f.name="Rock face",e.course?.stone.addMesh(f.geometry),e.put(f,324,!1,98)}}function k5(e){const{track:t,alpine:o,forest:s,stones:n}=e;if(e.andes)return;(o||s)&&M5(e);const i=ot(3571),a=t.width*.5,r=o?[2,3,7]:[3,4,5,6,7,8],h=Co(e,3),c=r.map(l=>new ce(e,ns(n[l]),l===2?Co(e,2):h,l===2?230:103,l===2?95:59,l===2));for(let l=-22;l<t.length+18;l+=.44+i()*(o?1.67:2.2)){const f=t.sample(l),d=o?(i()<.8?-1:1)*Zo(l):i()<.5?-1:1,u=W(l*.051,d*27);if(i()>(.22+u)*(o?1:s?.92:.43))continue;const m=o&&i()<.25,p=a+1.26+(m?1.58+i()*8.1:i()**1.56*5.7);if(t.gallery&&l>t.gallery[0]-2&&l<t.gallery[1]+2&&p<7.3)continue;const g=m?.63+i()**1.7*2.7:(.058+i()**2*.56)*(s?1.31:1),y=X(f,d*p),x=m?e.nearest(y.x,y.z).d:p,b=Math.min(g,(x-a-.91)*.54);if(b<.06)continue;const v=b*(.37+i()*.45),w=e.ground(y.x,y.z),S=J(o?14738914:12239242,.64+i()*.64),M=m?0:Math.floor(i()*(r.length-(o?1:0)))+(o?1:0),k=i()*.54-.27,C=i()*rt,_=i()*.72-.36,z=b*(.73+.56*i()),A=Math.max(.31,b*.57),D=Math.hypot(e.ground(y.x+A,y.z)-w,e.ground(y.x,y.z+A)-w)/A;if(D>1.17)continue;const P=$(.19,1.24,D);if(!c[M].add(y.x,w-(.09+.45*P)*v,y.z,k,C,_,b,v,z,S.multiplyScalar(1-.24*P))||!e.course||v<.078)continue;const T=w-(.09+.45*P)*v,L=T+v-w;e.course.stone.addStone(y.x,T,y.z,b,v,z,C),L>.399&&e.course.post({x:y.x,y:w-.12,z:y.z},.73*Math.min(b,z),.12+L,"rock")}for(const l of c)l.finish()}function z5(e){const t=[],o=[],s=[],n=[],i=ot(1276);for(const d of e.hamlet.sites)if(!(!d.chimney||d.seed<.61))for(let u=0;u<32;u++){const m=t.length/3,p=(u+.5*i())/32,g=i(),y=.73+.54*i();for(const[x,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(...d.chimney),o.push(x,b),s.push(p,g,y);n.push(m,m+1,m+2,m,m+2,m+3)}if(!t.length)return;const a=ut(t,n,null,o);a.setAttribute("parcel",new wt(s,3)),a.boundingSphere.radius+=28;const r=128,h=new Uint8Array(r*r);for(let d=0;d<r;d++)for(let u=0;u<r;u++)h[d+u*r]=Math.round(255*(.56*W(d/16,u/16,7)+.33*W(d/8,u/8,15)+.11*W(d/4,u/4,31)));const c=new ve(h,r,r,ta);c.wrapS=c.wrapT=ae,c.magFilter=Gt,c.minFilter=be,c.generateMipmaps=!0,c.needsUpdate=!0;const l=new At({uniforms:{billows:{value:c},wind:{value:e.climate.wind},clock:e.lampUniforms.rainClock},depthWrite:!1,transparent:!0,vertexShader:`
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
    `}),f=new et(a,l);f.renderOrder=2,f.name="Hearths",e.group.add(f)}let pn;async function S5(){return pn||(pn=fa(await Xe("/topography/yard.bin","Missing courtyard objects"))),pn}function _r(e,t,o){const s=e.ground(t.x,t.z);return ss(e.details,{x:t.x,z:t.z,y:s,heading:o,cos:Math.cos(o),sin:Math.sin(o)})}function _5(e,t,o){const s=_r(e,t,t.heading),{box:n,face:i,beam:a,at:r}=s,h=5979693,c=8478790,l=2696737;e.course?.box(r(0,-.55,0),1.46,1.21,1.45,t.heading,"stone"),n(0,.08,0,1.24,1.25,1.21,6906454),n(0,.73,0,1.16,.11,1.12,2367772);for(const f of[-1,1]){n(0,.796,f*.538,1.445,.164,.292,c),n(f*.578,.796,0,.293,.165,.79,c),n(f*.735,1.217,0,.143,2.81,.173,h),n(f*.735,1.667,0,.18,.262,.241,l),n(f*.735,2.301,0,.135,.142,1.431,c);for(const d of[-1,1])a([f*.735,1.947,0],[f*.735,2.32,d*.474],.078,.075,h),a([f*.735,2.81,0],[f*.735,2.21,d*.812],.112,.103,h);i([-1.07,2.203,f*.894],[1.07,2.203,f*.894],[1.07,2.88,0],[-1.07,2.88,0],5853257),n(0,2.16,f*.882,2.143,.106,.08,h)}n(0,2.87,0,2.198,.115,.149,c),n(0,1.66,0,1.92,.133,.137,c),n(.946,1.53,0,.064,.34,.052,l),n(1.054,1.389,0,.267,.059,.058,c);for(let f=0;f<7;f++)n(.148-f*.03,1.66,0,.025,.165,.165,10783582);a([-.042,1.66,.08],[-.045,.76,.08],.021,.021,11638895),o(1,r(-.32,.865,.49),t.heading+.23,.92,1.16)}function C5(e){e.lampUniforms&&z5(e);const t=[];if(e.yards){const n=e.texture("/ground/courtyard.webp");n.flipY=!1;const i=new xt({map:n,side:it,alphaTest:.32,vertexColors:!0,alphaToCoverage:!0});i.name="Courtyard objects",i.onBeforeCompile=r=>dt(r,e,1.24);const a={...e,hamlet:null};for(const r of e.yards)t.push(new ce(a,ns(r),i,94,83,!0))}function o(n,i,a,r,h=1){const c=e.yards?.[n];if(!c)return;const[l,f,d]=c.extent.map(u=>u*r/2e3);t[n].add(i.x,i.y+f,i.z,0,-a,0,l,f,d,J(16775663,h))}function s(n,i=.026){return n.y=e.ground(n.x,n.z)-i,n}for(const n of e.hamlet.sites){if(n.well&&_5(e,n.well,o),!t.length)continue;const i=ot(n.s*341),{at:a}=ss(e.details,n),r=n.seed>.51?-1:1;if(n.barn){if(n.seed<.69){const f=n.kind==="stable"?n.a*.53:n.a-.82;o(2,s(a(r*f,0,n.b+.68)),i()*rt,.96+.17*i(),1.42),i()>.65&&o(2,s(a(r*f,0,n.b+1.55)),i()*rt,.922,1.14)}(n.kind==="stable"||n.seed>.49)&&o(0,s(a(-r*(n.a+1.16),0,n.b-.78),.056),n.heading+.36*i(),.91+.18*i(),1.67);continue}if(!n.present)continue;const h=la(e.track,n),c=_r(e,h.point,h.heading),l=n.kind==="church"?9:n.seed<.54?0:4;for(let f=0;f<l;f++){const u=(f%2?1:-1)*(3.74+Math.floor(f*.5)*.51+.067*i()),m=s(c.at(u,0,.37+.091*i()));e.nearest(m.x,m.z).d>4.78&&o(4,m,rt*i(),2.13+.65*i(),1.52+.71*i())}if(n.kind!=="church"){if(n.kind==="gallery"||n.kind==="glazed"||n.seed<.27){const f=n.kind!=="dairy"&&n.kind!=="lime";for(const d of[-1,1]){const u=s(a(d*1.52,0,n.b+(f?1.86:.693)),.022),m=1.46+.47*i();o(3,u,i()*rt,m,1.25),u.y+=.179*m,o(4,u,i()*rt,1.58*m,2.4)}}i()<.67&&o(1,s(a(n.a+.49,0,n.b+.356)),i()*rt,1.02,1.34)}}for(const n of t)n.finish()}const Gn=[14012335,13356223,13942947,12175300,15261646,12437414],$n=[9323823,7682864,8802618,6249043,8209969];class Yn extends $s{constructor(t){super(t),this.finishes=new Map;const o=(n,i,a,r,h=null)=>{const c=n==="pane"?new kt({vertexColors:!0,side:it,roughness:.146,metalness:.37,envMapIntensity:.81}):new xt({vertexColors:!0,side:it,map:r,normalMap:h,normalScale:new mt(.77,.77)});c.name=n,c.onBeforeCompile=l=>{dt(l,t,.71),Ut(l,t,.26),t.forest||(l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
          outgoingLight+=diffuseColor.rgb*vec3(.078,.088,.103);
          #include <opaque_fragment>
        `))};for(const[l,f]of a)this.finishes.set(l,{type:n,scale:i,mat:c,tint:f})};t.forest||(o("plaster",3.1,Gn.map(n=>[n,J(n,1.96)]),t.texture("/ground/white_plaster_02_diff.webp")),o("thatch",2.45,[[Yt,J(16772545,1.77)]],t.texture("/ground/thatch_roof_angled_diff.webp"),t.texture("/ground/thatch_roof_angled_nor_gl.webp",!0)),o("gate",1.98,[[Us,J(15454898,1.38)]],t.texture("/ground/wooden_gate_diff.webp"),t.texture("/ground/wooden_gate_nor_gl.webp",!0)),o("ceramic",3.09,[[Xo,J(16180955,1.1)]],t.texture("/ground/clay_roof_tiles_03_diff.webp"),t.texture("/ground/clay_roof_tiles_03_nor_gl.webp",!0)),o("tile-old",2.47,[[So,J(16767939,1.56)]],t.texture("/ground/roof_tiles_14_diff.webp")),o("pane",2,[[Pe,J(Pe,.59)]],null)),o("stone",3.05,[6906454,7696225,10585459].map(n=>[n,J(14998988)]),t.texture("/ground/old_stone_wall_diff.webp")),o("tile",2.45,$n.map((n,i)=>[n,J([16773598,13942712,15848372,15192776,16047820][i])]),t.texture("/ground/clay_roof_tiles_diff.webp"),t.texture("/ground/clay_roof_tiles_nor_gl.webp",!0)),o("shingle",2.5,[[5853257,J(16244414)],[3683120,J(13220781)],[6249043,J(16445152)]],t.texture("/ground/roof_slates_02_diff.webp")),o("wood",1.85,[6570545,5321765,6636846,8478790,5979693,6177843,4402468,5912873,6508861,4548181,6566697,7630178,6577748,6116936].map(n=>[n,J(n,5.9).lerp(J(15194310),.42)]),t.texture("/ground/weathered_brown_planks_diff.webp"),t.texture("/ground/weathered_brown_planks_nor_gl.webp",!0))}face(t,o,s,n,i){const a=this.finishes.get(i);if(!a)return this.w.details.face(t,o,s,n,i,this.active);const r=a.type+":"+Math.floor(t.x/360)+":"+Math.floor(t.z/360);this.buckets.has(r)||this.buckets.set(r,{pos:[],col:[],idx:[],uv:[],mat:a.mat});const h=this.buckets.get(r),{pos:c,col:l,idx:f,uv:d}=h,u=c.length,m=o.clone().sub(t).cross(s.clone().sub(t)).normalize(),p=new K(m.z,0,-m.x).normalize();p.lengthSq()||p.set(1,0,0);const g=m.cross(p);g.y<0&&g.negate();const y=Math.sin(t.z*.58+t.x*.7),x=(v,w)=>{const S=v.clone().sub(t),M=w*(.93+.07*y);c.push(v.x,v.y,v.z),d.push(S.dot(p)/a.scale+y,S.dot(g)/a.scale),l.push(a.tint.r*M,a.tint.g*M,a.tint.b*M)};let b=c.length/3;if(n&&o.y-t.y>2.5&&(a.type==="plaster"||a.type==="wood"))for(const[v,w]of[[0,.5],[.13,1],[.8,1],[.94,.72],[1,.36]])x(t.clone().lerp(o,v),w),x(n.clone().lerp(s,v),w),v<1&&f.push(b,b+2,b+3,b,b+3,b+1),b+=2;else{const v=a.type==="wood"||a.type==="stone"?.61:.91;x(t,v),x(o,o.y>t.y?1:v),x(s,1),f.push(b,b+1,b+2),n&&(x(n,n.y>t.y?1:v),f.push(b,b+2,b+3))}this.active&&Ye(h,this.active,u,c.length)}finish(){for(const t of this.buckets.values()){const o=new et(ut(t.pos,t.idx,t.col,t.uv),t.mat);$e(o,t),o.layers.enable(gt),o.name="Building • "+t.mat.name,o.castShadow=o.receiveShadow=!0,this.w.put(o,this.w.forest?this.w.range:955)}this.buckets.clear()}}function Cr(e,t,o){const s=e.details,n=Math.cos(o),i=Math.sin(o),a=(c,l,f)=>new K(t.x+n*c-i*f,t.y+l,t.z+i*c+n*f),r=(c,l,f,d,u,m,p)=>s.box(a(c,l,f),d,u,m,o,p);function h(c,l,f,d,u,m=0){const p=l*.5,g=f*.5,y=a(0,c+d,-g+m),x=a(0,c+d,g-m);for(const b of[-1,1]){const v=a(b*p,c,g),w=a(b*p,c,-g);s.face(v,w,y,x,u),s.beam(v,w,.16,.17,3679257),s.beam(v,x,.15,.13,4861217),s.beam(w,y,.15,.13,4861217),s.face(a(-p,c,b*g),a(p,c,b*g),b>0?x:y,null,m===0?5912873:u)}s.beam(y,x,.15,.16,u)}return{at:a,box:r,roof:h}}function P5(e,t,o){const s=e.rand,{box:n,roof:i,at:a}=Cr(e,t,t.heading),r=o?6570545:e.forest?8478790:Gn[Math.floor(s()*Gn.length)],h=o?5853257:e.forest?3683120:$n[Math.floor(s()*$n.length)],c=3.1+s()*1.4,l=3.24+s()*2.2,f=(o?3.7:3.26)+s()*.8;if(e.course?.box(a(0,-2.48,0),2*c+.13,2*l+.13,f+2.48,t.heading,"timber"),n(0,-.96,0,2*c+.13,3.04,2*l+.13,6906454),n(0,f/2+.24,0,2*c,f-.48,2*l,r),i(f,2*c+1.22,2*l+1.34,c*(.76+s()*.32),h,o?.28:s()>.4?.08:2.41),o){for(let y=0;y<2;y++){const x=y?1:-1;n(x*.97,1.79,l+.055,1.89,2.88,.124,5321765),e.details.beam(a(x*.12,.58,l+.14),a(x*1.76,3.1,l+.14),.106,.094,8411707)}for(const y of[-1,1]){n(y*2.02,1.8,l+.085,.19,3.38,.22,4402468);for(const x of[.78,2.95])n(y*1.61,x,l+.19,.68,.069,.032,2631200);for(const x of[-l,-l*.45,0,l*.45,l])n(y*c,f*.5,x,.21,f,.18,5321765)}n(0,3.42,l+.08,4.52,.25,.23,4402468);return}n(-c*.57,f+1.43,-l*.48,.6,3.85,.56,10585459),n(-c*.57,f+3.36,-l*.48,.74,.18,.68,6568226),n(0,1.51,l+.06,1.17,2.15,.16,4402468),n(0,1.98,l+.16,.77,.66,.05,4149588);const d=s()>.45?4548181:6566697,u=e.forest||c>3.64,m=u?c+.41:1.04,p=u?1.79:1.05,g=e.details;g.face(a(-m,2.8,l+p),a(m,2.8,l+p),a(m,3.24,l-.02),a(-m,3.24,l-.02),h),n(0,2.76,l+p,m*2+.04,.155,.135,5321765),n(0,2.78,l+p+.082,m*2+.1,.079,.065,3619897),u&&n(0,.01,l+.78,2*c+.11,.72,1.57,6906454),n(0,f-.19,0,2*c+.12,.11,2*l+.1,14604231),n(0,.61,0,2*c+.15,.125,2*l+.16,10195325);for(const y of[-1,1]){const x=y*(m-.36);if(g.beam(a(x,3.17,l),a(x,2.71,l+p),.102,.1,5321765),u){for(const v of[x,y*.94])n(v,1.55,l+p-.32,.145,2.46,.145,6636846),n(v,2.57,l+p-.32,.23,.165,.22,6636846);n((x+y*.94)/2,1.17,l+p-.32,Math.abs(x)-.94,.118,.145,5321765);for(let v=1;v<11;v++)n(y*(.94+(Math.abs(x)-.94)*v/11),.75,l+p-.32,.107,.82,.057,6636846)}else g.beam(a(x,2.29,l),a(x,2.83,l+p*.8),.095,.095,5321765);const b=y*c*.63;n(b,1.99,l+.05,1.43,1.56,.12,14802120),n(b,1.99,l+.13,1.26,1.39,.06,3229259),n(b,1.99,l+.18,.088,1.42,.041,15327698),n(b,2.22,l+.18,1.28,.074,.04,15327698),n(b,1.18,l+.13,1.68,.125,.31,13287851),n(b,2.83,l+.1,1.6,.09,.21,14802120);for(const v of[-1,1]){n(b+.98*v,2,l+.072,.49,1.55,.09,d);for(const w of[1.43,2.51])n(b+.98*v,w,l+.136,.48,.074,.04,3879977)}n(y*(c+.11),f/2,l-.18,.096,f,.096,5526608),n(y*(c+.62),f,l*.015,.118,.125,2*l+1.36,4473921);for(let v=-1;v<2;v++)n(y*(c+.06),2,v*l*.62,.13,1.49,1.27,14604231),n(y*(c+.14),2,v*l*.62,.068,1.28,1.13,2965313),n(y*(c+.18),2,v*l*.62,.045,1.31,.087,14209206),n(y*(c+.18),2.22,v*l*.62,.045,.066,1.14,14209206),n(y*(c+.14),1.22,v*l*.62,.3,.11,1.46,11182477)}n(0,.35,l+.47,1.8,.24,.92,9734008),n(0,.18,l+(u?1.72:.8),2,.19,.99,9405047)}function A5(e,t){const{box:o,roof:s,at:n}=Cr(e,t,t.heading),i=e.details,a=5979693,r=3683120;o(0,-.78,0,8.52,3.54,16.3,7696225),o(0,3.45,0,8.24,5.25,16,a);for(let c=0;c<8;c++)o(0,1.1+c*.59,0,8.36,.1,16.09,4139552);s(5.85,10.8,18,5.42,r,2.25);for(const c of[-1,1])for(let l=0;l<5;l++){const f=c*4.29,d=-6.38+l*3;o(f,3.56,d,.11,2.28,1.16,11241316),o(f+c*.09,3.56,d,.12,2.06,1,2238244),o(f+c*.16,3.56,d,.064,2.08,.08,11572329),o(f+c*.16,3.94,d,.064,.08,1.02,11572329)}o(0,6.17,6.2,4.4,11.9,4.4,6177843),o(0,12.25,6.2,5.74,.3,5.74,3547420),o(0,12.02,6.2,5.21,.17,5.21,6636846),o(0,13.07,6.2,4.95,.11,4.95,8478790),o(0,14.48,6.2,5.51,.22,5.51,6636846),o(0,2.52,8.48,2.17,3.32,.19,4402468),o(0,4.39,8.55,2.74,.23,.27,8478790);for(const c of[-1,1]){o(c*1.17,2.52,8.55,.19,3.61,.27,8478790);for(let l=-6;l<=6;l++)o(c*2.39,12.74,6.2+l*.36,.08,.72,.08,6636846),o(l*.36,12.74,6.2+c*2.39,.08,.72,.08,6636846)}o(0,13.43,6.2,4.1,2.18,4.13,2236184);for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++)o(2.28*c,13.46,6.2+l*2.28,.19,2.31,.19,10846810);const h=(c,l,f,d,u)=>{const m=n(c,l+u,f);for(let p=0;p<8;p++){const g=p*rt/8,y=g+rt/8;i.face(n(c+Math.cos(g)*d,l,f+Math.sin(g)*d),n(c+Math.cos(y)*d,l,f+Math.sin(y)*d),m,null,r)}};h(0,14.55,6.2,4.66,2.22),h(0,15.2,6.2,2.47,11.8);for(const c of[-1,1])for(const l of[-1,1])h(c*2.17,15.04,6.2+l*2.17,.73,3.38);o(0,27.42,6.2,.13,1.83,.13,12560501),o(0,27.78,6.2,1.34,.13,.13,12560501)}function D5(e,t,o,s){const n=e.details,i=e.track,a=s*(i.width/2+2.85);let r;for(let h=t;h<=o;h+=2.92){const c=i.sample(h),l=X(c,a);l.y=e.ground(l.x,l.z);const f=1.04+e.rand()*.23;if(n.active=r?e.course?.panel(r,l,f):e.course?.post(l,.083,f,"wood",12,330),n.box([l.x,l.y+.46,l.z],.146,f+.28,.143,c.heading,6636846),r){if(o-t<20&&Math.sin(t*.351)>-.45)for(let d=1;d<13;d++){const u=r.clone().lerp(l,d/13);u.y+=.46,u.x-=s*Math.cos(c.heading)*.075,u.z-=s*Math.sin(c.heading)*.075,n.box(u,.059,1.11+.046*Math.sin(h+d*23),.156,c.heading,6636846)}for(const d of[.45,.9]){const u=new K(0,d,0);n.beam(r.clone().add(u),l.clone().add(u),.066,.136,8478790)}}n.active=null,r=l}}function _s(e,t,o,s){const n=e.details;let i;for(let a=t;a<o;a+=38){if(e.hamlet)for(let f=0;f<5;f++){const d=X(e.track.sample(a),s*7.04);if(!e.hamlet.clear(d.x,d.z,1.25))break;a+=1.75}const r=e.track.sample(a),h=X(r,s*7.04);h.y=e.ground(h.x,h.z);const c=7.1+e.rand()*.4;e.course?.post(h,.132,c,"timber"),n.box([h.x,h.y+c*.5-.3,h.z],.225,c+.74,.212,r.heading,6508861),n.box([h.x,h.y+c-.48,h.z],2.42,.15,.14,r.heading,5654847);const l=[];for(const f of[-1,0,1]){const d=X({...r,...h,bank:0},f,c-(f?.28:0));if(n.box(d,.175,.28,.138,r.heading,6651255),l.push(d),!i)continue;const u=i[f+1],m=[u];for(let p=1;p<=12;p++){const g=u.clone().lerp(d,p/12);g.y-=Math.sin(p/12*Math.PI)*.82,m.push(g)}e.cables.run(m,.021)}i=l}}function Pr(e){const o=new Uint8Array(262144);for(let n=0;n<o.length;n+=4)o.set([108,77,46,255],n);for(let n=0;n<10600;n++){const i=e()*256,a=e()*256,r=.57*Math.sin(rt*(3*i+2*a)/256)+.4*Math.cos(rt*5*i/256),h=8+e()*41,c=r+(e()-.5)*(n>8700?3.7:1.04),l=Math.sin(c),f=Math.cos(c),d=e()-.5,u=91+e()*154,m=u,p=u*.81+e()*12-5,g=u*.56+e()*17-9;for(let y=0;y<h;y++){const x=y/h,b=Math.floor(i+(l+d*x)*y)&255,w=((Math.floor(a+f*y)&255)*256+b)*4,S=.42+.47*Math.sin(x*Math.PI);o[w]+=(m-o[w])*S,o[w+1]+=(p-o[w+1])*S,o[w+2]+=(g-o[w+2])*S}}const s=new ve(o,256,256);return s.colorSpace=Kt,s.wrapS=s.wrapT=ae,s.magFilter=Gt,s.minFilter=be,s.generateMipmaps=!0,s.needsUpdate=!0,s}function T5(e){const t=ot(391),o=Pr(t),s=[[1.24,-.45],[1.63,.18],[1.72,.45],[1.61,.62],[1.75,.7],[1.69,1.02],[1.57,1.28],[1.65,1.32],[1.46,1.68],[1.32,1.97],[1.38,2.01],[1.23,2.26],[1,2.63],[.87,2.86],[.92,2.91],[.67,3.17],[.4,3.48],[.2,3.67],[0,3.73]],n=[],i=[],a=[],r=[],h=32;for(let f=0;f<s.length;f++){const[d,u]=s[f];for(let m=0;m<=h;m++){const p=rt*(m%h)/h,g=.042*Math.sin(5*p+u)+.029*Math.cos(11*p-u*2)+.031*Math.sin(17*p+5*u),y=d*(1+g),x=u+d*(.047*Math.sin(3*p+1.6*u)+.024*Math.sin(9*p-u)),b=(.85+g*1.6)*(f<2?.36:f===2?.71:[3,6,9,13].includes(f)?.64:1),v=n.length/3;if(n.push(Math.sin(p)*y+.094*Math.sin(u*1.7),x,Math.cos(p)*y*.94),a.push(b,b,b*(f<4?.81:1)),r.push(m/h*5,x*.77),m<h&&f<s.length-1){const w=v+h+1;i.push(v,v+1,w,w,v+1,w+1)}}}for(let f=0;f<450;f++){const d=[2,4,5,7,8,10,11,14,15][Math.floor(t()*9)],u=rt*t(),m=Math.sin(u),p=Math.cos(u),[g,y]=s[d],x=n.length/3,b=g*(1+.042*Math.sin(5*u+y)+.029*Math.cos(11*u-y*2)+.031*Math.sin(17*u+5*y)),v=y+g*(.047*Math.sin(3*u+1.6*y)+.024*Math.sin(9*u-y)),w=.013+.061*t(),S=.08+t()*.26,M=t(),k=t(),C=(t()-.5)*.24;for(const[_,z,A,D]of[[-w,-.066,.07,.63],[C,.19,-S,1.1],[w,-.066,.07,.73]])n.push(m*(b+z)+p*_+.094*Math.sin(y*1.7),v+A,p*(b+z)*.94-m*_),r.push(M+_,k+A),a.push(D,D,D);i.push(x,x+1,x+2)}const c=ut(n,i,a,r),l=new xt({map:o,bumpMap:o,bumpScale:.004,vertexColors:!0,side:it});return new ce(e,c,l,340,155,!0)}function j5(e){const{track:t,rand:o,details:s}=e,n=T5(e);for(let i=25;i<t.length;i+=11+o()*30){const a=t.sample(i),r=X(a,(o()>.5?-1:1)*(14+o()*66));if(e.nearest(r.x,r.z).d<9||e.hamlet?.clear(r.x,r.z,2.4)||e.buildings.some(u=>(r.x-u.x)**2+(r.z-u.z)**2<u.r*u.r))continue;const h=e.ground(r.x,r.z),c=.7+o()*.62,l=c*(1+.14*Math.sin(r.x)),f=o()*rt,d=J(16774879,.84+.34*o());e.hamlet?.rails.clear(r.x,r.z,2.4*c)||(n.add(r.x,h-.17,r.z,0,f,0,l,c,l,d),s.box([r.x,h+2.37*c,r.z],.096,4.79*c,.096,0,6570020))}n.finish()}function F5(e){for(const t of e.hamlet.sites)e.buildings.push({x:t.x,z:t.z,r:Math.hypot(t.a,t.b)+.91}),e.course?.box({...t,y:t.y-2.2},2*t.a,2*t.b,6,t.heading,t.barn?"timber":"concrete"),t.kind==="church"?A5(e,t):t5(e,t);x5(e),C5(e);for(const[t,o,s]of[[26,378,1],[522,936,-1],[1053,1284,-1],[1553,1796,1],[1796,2067,1],[2209,2542,-1]])_s(e,t,o,s);for(const[t,o,s]of[[377,438,-1],[918,980,-1],[1418,1521,1],[2038,2086,-1]])D5(e,t,o,s);i5(e),j5(e)}function L5(e){const t=new Yn(e),o={...e,details:t};for(const s of e.plots.sites){if(s.kind!=="cabin")continue;const n={...s,heading:s.heading+Math.sign(s.side)*Math.PI*.5};e.buildings.push({x:s.x,z:s.z,r:7}),P5(o,n,s.s===117||s.s===2090)}t.finish()}function R5(e){if(e.buildings=[],e.andes){e.survey&&G0(e);return}if(e.steppe){_s(e,-122,712,-1),_s(e,861,1503,1),_s(e,2504,3549,1),c5(e,Pr(ot(472)));const t=new Yn(e);s5(e,t),t.finish()}else if(e.forest)L5(e);else if(e.hamlet){const t=new Yn(e);F5({...e,details:t}),t.finish()}}function B5(e){const{track:t,details:o}=e,[s,n]=t.gallery,i=ot(7429),a=[],r=[],h=[],c=[],l=(C,_,z)=>X(t.sample(C),_,z),f=C=>5.26+C*.062,d=Math.round((n-s)/6),u=(n-s)/d,m=(C,_,z,A,D,P,j)=>o.box(l(C,_,z),A,D,P,t.sample(C).heading,j),p=(C,_,z,A,D)=>o.beam(l(...C),l(..._),z,A,D),g=(C,_,z,A,D=1,P=[.99,1.04,1.11])=>{const j=l(...C),T=l(..._),L=l(...z),F=l(...A),R=a.length/3,U=.215+i()*.054,B=T.distanceTo(j)*U,V=F.distanceTo(j)*U,I=i(),N=i();for(const[q,E]of[j,T,L,F].entries()){const G=(typeof D=="number"?D:D[q])*(.91+.14*i());h.push(G*P[0],G*P[1],G*P[2]),a.push(E.x,E.y,E.z)}c.push(I,N,I+B,N,I+B,N+V,I,N+V),r.push(R,R+1,R+2,R,R+2,R+3)},y=(C,_,z,A,D=!0)=>{const P=z.map(T=>[C,...T]),j=z.map(T=>[_,...T]);for(let T=0;T<z.length;T++){const L=(T+1)%z.length;g(P[T],j[T],j[L],P[L],A[T])}D&&(g(...P,.79),g(...j,.75))},x=5986128,b=3946804,v=10773293;for(let C=0;C<d;C++){const _=s+C*u,z=_+u,A=C===0||C===d-1,D=(_+z)*.5;e.course?.box(l(D,5.775,-1),1.35,u+.02,6.6,t.sample(D).heading,"concrete"),y(_,z,[[-6.33,f(-6.33)],[7.38,f(7.38)],[7.38,f(7.38)+.57],[-6.33,f(-6.33)+.57]],[[.55,.55,.084,.084],.74,.94,.71],A),y(_,z,[[-6.34,5.34],[-6.09,5.34],[-6.09,5.65],[-6.34,5.65]],[.44,.73,1.2,.82],A);const P=[_,_+.47,(_+z)*.5,z-.47,z],j=5.1,T=[-.58,.19,.64,2.1,4.35,f(j)],L=[.087,.23,.46,.51,.29,.098];for(let F=0;F<4;F++)for(let R=0;R<5;R++){const U=(B,V)=>L[V]*(.42+$(0,1.87,Math.min(P[B]-_,z-P[B]))*.7)*(1+1.23*(1-$(0,6,Math.min(P[B]-s,n-P[B]))));g([P[F+1],j,T[R]],[P[F],j,T[R]],[P[F],j,T[R+1]],[P[F+1],j,T[R+1]],[U(F+1,R),U(F,R),U(F,R+1),U(F+1,R+1)],R===1?[.95,1.04,.87]:void 0)}g([_,6.45,-1],[z,6.45,-1],[z,6.45,f(6.45)],[_,6.45,f(6.45)],.79),y(_,z,[[4.68,-.3],[5.16,-.3],[5.16,.135],[4.68,.125]],[.2,.2,.43,.32],A),y(_,z,[[-5.98,-1.62],[-5.29,-1.62],[-5.29,.19],[-5.98,.19]],[.2,.48,.73,.68],A),p([_,4.635,.008],[z,4.635,.008],.094,.035,2170394),p([_,5.097,.58],[z,5.097,.58],.012,.025,2368290);for(const F of[2.83,2.95])p([_,5.01,F],[z,5.01,F],.072,.075,i()<.36?4797226:x);m(_+3,5.024,2.893,.157,.29,.062,b);for(let F=0;F<6;F++){const R=_+i()*u,U=i()*2.49+.43,B=.017+i()*.088;g([R,5.094,U],[R+B,5.094,U],[R+.71*B,5.094,4.85],[R-.029,5.094,4.85],[.42,.4,.14,.12],[1.09,.92,.79])}m(_+1.46,-6.41,5.44,.47,.12,.19,x),p([_,-6.19,6.13],[z,-6.19,6.13],.044,.053,x),p([_,-6.19,5.84],[z,-6.19,5.84],.033,.036,x),m(_+3,-6.19,5.86,.049,.65,.051,b),C%3===1&&(m(_+3,4.993,2.55,.19,.34,.45,4671812),m(_+3,4.884,2.55,.043,.29,.39,7828838),m(_+3,4.864,2.55,.027,.093,.13,v))}for(let C=0;C<=d;C++){const _=s+C*u,z=C===0||C===d,A=z?.48:.272;if(e.course?.box(l(_,-5.61,-1.56),.66,A*2,6.1,t.sample(_).heading,"concrete"),y(_-A,_+A,[[-5.95,-1.56],[-5.3,-1.56],[-5.23,4.55],[-6.04,4.55]],[.3,[.22,.22,.52,.52],.22,.76]),y(_-A,_+A,[[-6.035,3.54],[-5.23,3.54],[-4.07,4.63],[-6.17,4.63]],[.19,.33,.31,.66]),y(_-A,_+A,[[4.09,5.14],[5.115,3.82],[5.115,5.56],[4.09,5.56]],[.16,.16,.17,.19]),y(_-A,_+A,[[-6.2,f(-6.2)-.43],[5.23,f(5.23)-.43],[5.23,f(5.23)+.01],[-6.2,f(-6.2)+.01]],[[.53,.53,.094,.094],.15,.42,.71]),m(_,-6.19,5.89,.063,.63,.055,b),m(_,5.083,1.486,.033,2.5,.053,2959653),m(_,5.006,2.86,.173,.35,.095,x),m(_,5.036,1.09,.127,.34,.162,2630945),m(_-.089,5.036,1.09,.087,.19,.032,13773067),!z)continue;const D=C===0?-1:1,P=_+A*D,j=P+D*6.4;g([j,7.93,-1.2],[P,6.11,-1.2],[P,6.11,f(6.11)],[j,7.93,1.27],.78),g([P,5.1,-1.2],[_,5.1,-1.2],[_,5.1,f(5.1)],[P,5.1,f(5.1)],.54),g([P,6.11,f(6.11)],[P,7.01,f(7.01)],[j,8.85,1.27],[j,7.93,1.27],.91),g([P,5.1,-1.2],[P,7.01,-1.2],[P,7.01,f(7.01)],[P,5.1,f(5.1)],.66),g([P,5.1,f(5.1)],[P,7.01,f(7.01)],[_,7.01,f(7.01)],[_,5.1,f(5.1)],.84),g([P,7.01,-1.2],[j,8.85,-1.2],[j,8.85,1.27],[P,7.01,f(7.01)],.8),g([_,6.45,-1.2],[P,7.01,-1.2],[P,7.01,f(7.01)],[_,6.45,f(6.45)],.8);for(const T of[-1,1]){const L=T*5.586,F=P+D*.083;m(F,L,1.85,.56,2.1,.056,1579545);for(let R=0;R<4;R++){const U=.85+R*.48,B=(V,I)=>l(F+D*.034,L+T*V,I);o.face(B(-.255,U),B(.255,U+.324),B(.255,U+.538),B(-.255,U+.215),R%2?14801596:14274479)}for(const R of[.873,2.838])m(F+.036*D,L,R,.041,.041,.021,x)}}const w=e.texture("/ground/concrete_layers_diff.webp"),S=e.texture("/ground/concrete_layers_nor_gl.webp",!0),M=new kt({map:w,normalMap:S,vertexColors:!0,normalScale:new mt(.97,.97),roughness:.82,envMapIntensity:.35,side:it});M.onBeforeCompile=C=>dt(C,e,1.5);const k=new et(ut(a,r,h,c),M);k.name="DN7C • Avalanche gallery",k.castShadow=k.receiveShadow=!0,k.layers.enable(gt),e.put(k,685)}function Ar(e){const t=[],o=[],s=[],n=[],i=Array.from({length:10},()=>new Wt),a={value:0},r=new Wt,h=new Wt,c=new K;e.disturbStream=(p,g)=>{if(a.value=0,h.w=0,p?.waterLoad){const{x,z:b}=p.location,v=e.creek.nearest(x,b);if(v){c.set(0,0,-1).applyQuaternion(p.rotation);const w=Math.max(.2,Math.hypot(c.x,c.z));r.set(x,b,c.x/w,c.z/w),h.set(v.flowX,v.flowZ,w,at(p.waterLoad*5))}}const y=p?.splashes;if(y)for(let x=y.length-1;x>=0&&a.value<i.length;x--){const b=y[x],v=g-b.at;v<0||v>2.32||i[a.value++].set(b.x+v*b.flowX*.78,b.z+v*b.flowZ*.78,v,b.strength)}};const l=e.creek.rows,f=l.map(()=>[]);e.stones&&U5(e,l,f);const d=new kt({roughness:.23,metalness:.025,side:it,vertexColors:!0,envMapIntensity:.46});d.onBeforeCompile=p=>{dt(p,e,.29),Ut(p,e,.71),p.uniforms.spills={value:i},p.uniforms.obstacle={value:r},p.uniforms.channel={value:h},p.uniforms.spillCount=a,p.uniforms.riverField={value:io(e)},Object.assign(p.uniforms,e.shallows?.uniforms||{roadReflection:{value:null},roadMatrix:{value:new Mt},reflectionStrength:{value:0}});const g=`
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
    `;p.vertexShader=g+p.vertexShader.replace("#include <project_vertex>",`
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
    `),p.fragmentShader=g+`
      uniform sampler2D roadReflection;
      uniform mat4 roadMatrix;
      uniform float reflectionStrength;
      uniform sampler2D riverField;
      float riverNoise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        return texture2D(riverField,(i+.5+f*f*(3.-2.*f))/256.).r;
      }
    `+p.fragmentShader.replace("#include <color_fragment>",`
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
      `)},d.defines={USE_UV:1};const u=24,m=e.gorge?174:l.length;for(let p=0;p<l.length;p++){const g=l[p];for(let y=0;y<=u;y++){const x=(y/u*2-1)*(g.radius+.89),b=g.x+g.dx*x,v=g.z+g.dz*x,w=W(b*1.63,v*1.37);let S=at((W(b*.51,v*.57)-.57)*2.4)*.26,M=0;for(const{offset:C,length:_,w:z}of f[p]){const A=(g.length-_)/z,P=at((4.1-A)*.227)*at(A+1.6)*at(1-Math.abs(x-C)/(z*(1.46+.15*A)));S+=P*(.9+.3*w),M+=P*(.13-.046*A)}S=at(S);const k=g.y+(w-.5)*(.047+.097*S+.49*g.steep)+M;if(t.push(b,k,v),o.push(Math.max(0,k-e.ground(b,v)),g.steep,S),n.push(x,g.length),p&&y){const C=t.length/3-1;s.push(C-1,C-u-2,C,C,C-u-2,C-u-1)}}if(p%m===0&&p>0||p===l.length-1){const y=ut(t,s,o,n),x=new et(y,d);x.name=e.gorge?"Bicaz • river":"Păltiniș • stream",x.receiveShadow=!0,e.put(x,e.gorge?324:145),t.splice(0,t.length-(u+1)*3),o.splice(0,o.length-(u+1)*3),n.splice(0,n.length-(u+1)*2),s.length=0}}}function U5(e,t,o){const s=Co(e,3),n={...e,creek:null},i=[4,6,8].map(r=>new ce(n,ns(e.stones[r]),s,76,42,!0)),a=ot(408);for(let r=0;r<t.length;r++){const h=t[r];for(let c=0;c<4;c++){const l=(a()-.5)*1.95,f=(c===1?l:Math.sign(l)*(.73+a()*.55))*h.radius,d=.09+Math.pow(a(),2.03)*(c===1?1.18:c===2?.35:.81),u=h.x+h.dx*f,m=h.z+h.dz*f,p=e.ground(u,m);if(p>h.y+1.57||e.nearest(u,m).d<Dr(e)+d)continue;const g=J(13355183,.46+.6*a()),y=i[Math.floor(a()*3)],x=a()*.12,b=a()*6.28,v=d*(.58+a()*.48);if(y.add(u,p-.07*d,m,x,b,0,d,v,d*(.6+a()*.77),g),p+v>h.y-.09&&p<h.y+.24)for(let w=Math.max(0,r-1);w<Math.min(t.length,r+5);w++)o[w].push({offset:f,length:h.length,w:.06+d*.87})}}for(const r of i)r.finish()}const Dr=e=>e.track.width*.5+1.19;function I5(e){const{track:t,details:o}=e,[s,n]=t.bridge,i=Dr(e),a=ot(3159);Gi(e,i+.21,t.width*.5+.478,.158,.57);const r={},h=[],c=[],l=[],f=[],d=(b,v,w)=>X(t.sample(b),v,w),u=(b,v,w,S,M,k,C)=>o.box(d(b,v,w),S,M,k,t.sample(b).heading,C);function m(b,v,w,S,M,k=.9,C=.67){const _=[b,v,w,S].map(L=>d(...L)),z=h.length/3,A=2+a()*1.76,D=a(),P=a(),j=_[0].distanceTo(_[1])/A,T=_[0].distanceTo(_[3])/A;for(let L=0;L<4;L++){const F=_[L],R=J(M,(L>1?k:C)*(.84+.31*a()));h.push(F.x,F.y,F.z),c.push(R.r,R.g,R.b),l.push(D+(L===1||L===2?j:0),P+(L>1?T:0))}f.push(z,z+1,z+2,z,z+2,z+3)}function p(b,v,w,S,M,k,C=16774367){const _=[[b,w],[v,w],[v,S],[b,S]];for(let z=0;z<4;z++){const A=_[z],D=_[(z+1)%4];m([...A,M],[...D,M],[...D,k],[...A,k],C,1.04,.59)}m(..._.map(z=>[...z,k]),C,1.08,1.06),m(..._.map(z=>[...z,M]),C,.49,.43)}const g=t.width*.5;p(s-1,n+1,-i-.21,i+.21,-.57,-.077);for(const b of[s-1.11,n+1.11]){p(b-1.5,b+1.5,-i-.48,i+.48,-7,-.32,13287851);for(const v of[-1,1]){const w=v*i;e.course?.box(d(b,w,-.38),.58,.76,1.53,t.sample(b).heading,"concrete"),p(b-.38,b+.38,w-.29,w+.29,-.38,1.08,16776434),p(b-.45,b+.45,w-.32,w+.32,1.078,1.153,12040366);const S=b+(b<s?-.395:.395),M=t.sample(b).heading;u(S,w,.627,.452,.831,.026,16181723);for(let k=0;k<3;k++){const C=.257+k*.245,_=S+(b<s?-.019:.019),z=d(_,w-.217*v,C),A=d(_,w+.217*v,C+.186),D=new K(0,.114,0);o.face(z,A,A.clone().add(D),z.clone().add(D),11478037)}o.box(d(b,w,1.249),.145,.192,.085,M,3681831),u(b-.047,w,1.249,.121,.137,.025,v>0?14956306:16248279)}}for(const b of[-1,1]){const v=b*i;for(let w=0;w<10;w++){const S=s-1+w*2;p(S,S+1.986,b*(g+.49),b*(i+.183),-.12,.158,w%3?16774636:14803667);for(let C=0;C<2;C++){const _=S+C,z=C?3553590:14275518;m([_,b*(g+.478),-.029],[_+.986,b*(g+.478),-.029],[_+.986,b*(g+.478),.153],[_,b*(g+.478),.153],z,1.36,.98)}if(w){const C=S,_=h.length,z=e.course?.box(d(C,v,.158),.17,.166,.92,t.sample(C).heading,"concrete",74,11900);z&&(z.railFace=2),p(C-.083,C+.083,v-.085,v+.085,.158,1.014),Ye(r,z,_,h.length),o.active=z,u(C,v,1.046,.202,.064,.21,6906964),u(C,v,.178,.24,.046,.251,6644562),w%2===0&&u(C,v-b*.096,.835,.035,.126,.069,b>0?14300193:15720143)}const M=S+(w?.083:.27),k=S+2-(w===9?.27:.083);o.active=e.course?.panel(d(M,v,.224),d(k,v,.224),.85,52,7300,"steel"),o.active&&(o.active.railFace=3);for(let C=1;C<=6;C++){const _=S+C*.292;u(_,v,.634,.026,.813,.031,a()<.25?7951410:5658951)}for(const C of[.271,.785,1.043])o.beam(d(M,v,C),d(k,v,C),C>1?.132:.071,C>1?.081:.054,C>1?8666413:7623236),o.beam(d(M,v,C+.035),d(k,v,C+.035),.076,.016,10714713);o.active=null}for(const w of[1.32,i-.66]){const S=b*w;o.beam(d(s,S,-.8),d(n,S,-.8),.079,.77,4669494);for(const M of[-.57,-1.16])o.beam(d(s,S,M),d(n,S,M),.34,.086,5983035)}}const y=new kt({map:e.texture("/ground/concrete_layers_diff.webp"),normalMap:e.texture("/ground/concrete_layers_nor_gl.webp",!0),vertexColors:!0,side:it,roughness:.72,envMapIntensity:.35});y.onBeforeCompile=b=>dt(b,e,1.34);const x=new et(ut(h,f,c,l),y);$e(x,r),x.name="Păltiniș • bridge",x.castShadow=x.receiveShadow=!0,x.layers.enable(gt),e.put(x,172),Ar(e)}function Tr(e,t){const o=new kt({roughness:.27,metalness:.012,vertexColors:!0,side:it,transparent:t,depthWrite:!t,envMapIntensity:.61});return o.forceSinglePass=!0,o.defines={USE_UV:1},o.onBeforeCompile=s=>{dt(s,e,.71),s.uniforms.flowNoise={value:io(e)},s.fragmentShader=`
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
      `)},o.customProgramCacheKey=()=>t?"braided falls":"mountain water",o}function V5(e){const{rows:t,pools:o,project:s}=e.cascade,n=[],i=[],a=[],r=[],h=21;let c=-1;for(const f of t){const{u:d,y:u,v:m,grade:p,time:g,width:y,length:x}=f;if(Math.abs(d)<5.36){c=-1;continue}const b=n.length/3,v=$(.12,1,p),w=o.reduce((S,M)=>Math.max(S,1-$(.2,2.18,Math.abs(M.u-d))),0);for(let S=0;S<=h;S++){const M=2*S/h-1,k=1-Math.abs(M),C=W(M*3.1+3.46,x*.57),_=W(M*12.18,x*2.54),z=1-$(.65,1,Math.abs(M)),A=W(.88*M+1.34,.83*x),D=v*(.27*(A-.5)+.081*Math.sin(.82*x+M)),P=s(d-((C-.45)*.41+.3*(A-.33))*v,m+M*(y+.44)+D,u),j=(C-.38)*.33+(_-.5)*.136-.39*(1-z);n.push(P.x,P.y+j,P.z),i.push(M*2.42+D*.28,g);const T=at(.196+.31*v+.42*C+.92*w+.051*_);if(a.push(v,T,$(0,.31,k)),S&&c>=0){const L=c+S,F=b+S;r.push(L-1,L,F-1,L,F,F-1)}}c=b}const l=new et(ut(n,r,a,i),Tr(e,!1));l.name="Alpine torrent",l.receiveShadow=!0,l.layers.enable(gt),e.put(l,431)}function E5(e){const{project:t,profile:o}=e.cascade,s=ot(83759),n=[],i=[],a=[],r=[];for(const[c,l]of[[11.75,13.71],[19.64,21.97],[29.99,34.02],[41.81,46.84]]){const f=o(l),d=o(c),u=f.y-d.y,m=Math.sqrt(2*u/9.81);for(let p=0;p<23;p++){const g=.81*(p/11-1)+.079*Math.sin(1.13*p+c)+.038*(s()-.5),y=(s()-.5)*.84,x=.011+.095*s()**1.4,b=.085+1.18*s();for(let v=0;v<=32;v++){const w=v/32,S=4*w*(1-w),M=l-(l-c+b)*w-.14*S*Math.cos(4*p),k=f.v+(d.v-f.v)*w+.22*Math.sin(w*5+p)*S,C=(f.width*(1-w)+d.width*w)*(1+.17*Math.sin(p+w*4)),_=f.y-(u+.17)*w*w+.13,z=n.length/3;for(const A of[-1,0,1]){const D=g*C+y*w+A*x*(1+.9*w+.29*Math.sin(v*2.47+p)),P=t(M+.054*Math.sin(.53*v+p+A),k+D,_);if(n.push(...P),a.push(p*1.71+D*2.58,w*m),i.push(.93,1,(A===0?1:.016)*$(-.1,.08,w)*(1-$(.93,1,w))),v&&A>-1){const j=z+A+1;r.push(j-4,j-3,j-1,j-3,j,j-1)}}}}}const h=new et(ut(n,r,i,a),Tr(e,!0));h.name="White water",h.renderOrder=1,e.put(h,325)}function q5(e){const{pools:t,project:o}=e.cascade,s=ot(71048),n=[],i=[],a=[],r=[],h=[];for(const d of t)for(let u=0;u<512;u++){const m=(s()-.5)*d.width*1.64,p=o(d.u-.4*s(),d.v+m,d.y+.13),g=o(d.u-1.6*s(),d.v+m+(s()-.5)*3.9,d.y+.66+3.68*s()).sub(p),y=s(),x=u<41,b=x?.52+.81*s():.009+.044*s()**2,v=x?1.46+.47*s():.42+.69*s(),w=n.length/3;for(const[S,M]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(...p),i.push(S,M),r.push(...g),h.push(y,b,v);a.push(w,w+1,w+2,w,w+2,w+3)}const c=ut(n,a,null,i);c.setAttribute("eject",new wt(r,3)),c.setAttribute("parcel",new wt(h,3)),c.boundingSphere.radius+=6;const l=new At({transparent:!0,depthWrite:!1,uniforms:{clock:e.lampUniforms.rainClock},vertexShader:`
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
    `}),f=new et(c,l);f.name="Spindrift",f.renderOrder=2,e.put(f,154)}function N5(e){const{project:t,profile:o}=e.cascade,s=ot(131),n=Co(e,2),i=Co(e,3);for(const h of[n,i])h.roughness=.45,h.envMapIntensity=.56;const a=[2,3,5,7].map(h=>new ce({...e,cascade:null},ns(e.stones[h]),h===2?n:i,h===2?285:148,115,!0));function r(h,c,l,f){const d=o(h);!f&&d.grade>.85&&(c=Math.sign(c)*Math.max(Math.abs(c),d.width+.46+l*1.09));const u=t(h,d.v+c,d.y);if(e.nearest(u.x,u.z).d<e.track.width*.5+1.4+l*1.35)return;const p=e.ground(u.x,u.z),g=f?Math.max(.15,u.y-p+l*(.21+.53*s())):l*(.53+.67*s());if(f&&g>l*2.35)return;const y=l*(.72+.42*s()),x=J(f?12635344:14278366,.31+.66*s()),b=l>1.17?0:1+Math.floor(s()*3),v=f?p:p-g*.27;a[b].add(u.x,v,u.z,.63*s()-.29,rt*s(),.81*s()-.42,l,g,y,x)}for(const h of[-1,1]){for(let c=6.9;c<69;c+=.18+s()*1.08){const l=.21+1.99*s()**1.69;r(c,h*(o(c).width+l*.81+.84*s()-.45),l,!1)}for(let c=9;c<67;c+=.92+2.01*s())o(c).grade<.75&&r(c,h*(.06+s()*.94)*o(c).width,.38+.92*s(),!0)}for(const[h,c,l]of[[11.75,2.89,1.14],[11.28,3.21,1.33],[12.15,3.46,1.28],[12.42,3.61,1.66],[12.01,4.52,1.79],[11.94,-3.18,1.13],[12.55,-3.25,1.32],[12.78,-3.78,1.54],[13.46,-3.14,1.23],[13.26,4.05,1.35],[13.96,2.73,1.44]])r(h,c,l,!1);for(const h of a)h.finish()}function O5(e){const{project:t,frame:o}=e.cascade,s=(n,i,a,r,h,c,l)=>e.details.box(t(n,i,a),r,h,c,o.heading,l);for(const n of[1,-1]){s(n*5.58,0,-.31,1.08,.67,6.17,5328712),s(n*5.63,0,.026,1.09,.135,6.24,9933959),s(n*5.69,0,-1.34,.33,1.89,3.8,1975076);for(const i of[-1,1])s(n*6.02,1.59*i,-1.32,1.32,2.77,.57,6842206),s(n*6.06,1.59*i,.097,1.46,.12,.66,9210238)}}function W5(e){e.stones&&N5(e),O5(e),V5(e),E5(e),q5(e)}let mn;async function G5(){return mn||(mn=fa(await Xe("/topography/wood.bin","Missing woodland scans"))),mn}function $5(){const t=new Uint8Array(262144),o=ot(237);for(let n=0;n<256;n++)for(let i=0;i<256;i++){const a=2*n/256-1,r=2*i/256-1,h=Math.hypot(a,r),c=Math.hypot(a+.096,r-.131)+.046*W(4*a,3*r),l=Math.sin(134*c+Math.sin(17*c+Math.cos(7*c)*.46)),f=h>.92+.045*W(7*a,7*r),d=.79+.32*o()+.21*W(a*28,r*1.3)+.21*W(a*2,r*4)-.19*Math.max(0,l)**3-.084*(Math.cos(14*c)+1),u=c>.2&&Math.sin(Math.atan2(r-.131,a+.096)*8+c*.18)>.999,m=at(d*(u?.53:1)*(f?.38:1),.2,1.3),p=c>.74?1.12:1;t.set([Math.min(255,176*p*m),132*p*m,94*p*m,255],(n+i*256)*4)}const s=new ve(t,256,256);return s.colorSpace=Kt,s.generateMipmaps=!0,s.magFilter=Gt,s.minFilter=be,s.needsUpdate=!0,s}function Y5(e){const t=ot(7241),o=new xt({map:e.texture("/ground/fir_tree_01_bark_diff.webp"),side:it}),s=new xt({map:$5(),side:it});for(const l of[o,s])l.onBeforeCompile=f=>dt(f,e,1.15);const n=new Wo(.955,1,1,13,2,!0),{uv:i}=n.attributes;for(let l=0;l<i.count;l++)i.setY(l,i.getY(l)*3.49);const a={...e,plots:null},r=new ce(a,n,o,117,65,!0),h=new ce(a,new Ki(1,13),s,117,65),c=new K;for(const l of e.plots.sites){if(l.kind!=="stack")continue;const{x:f,y:d,z:u,heading:m,u:p,v:g,side:y,s:x}=l,b=Math.sign(y),v=.133+t()*.053,w=Math.floor(3.1+t()*3.32),S=Math.floor(1.37/v),M=3.54+t()*.76;e.course?.box(l,2*S*v,M+.03,.17+w*v*1.67,m,"timber");for(const C of[-1,1]){const _=C*M*.33;e.details.box([f-g*_,d+.059,u+p*_],2*S*v+.28,.164,.142,m,5389871);const z=S*v+.05;for(const A of[-z,z]){const D=new K(f+p*A-g*_,d-.08,u+g*A+p*_),P=D.clone().add(new K(.076*p*Math.sign(A),.81+t()*.37,.076*g*Math.sign(A)));e.details.beam(D,P,.115,.126,7886138)}}const k=[];for(let C=0;C<w;C++){const _=S-C;for(let z=0;z<_;z++){const A=(z-.5*(_-1))*v*1.97,D=M+t()*.32-.11,P=v*(.984+.055*t()),j=(t()-.47)*.34,T=.133+P+C*v*1.67,L=t()*rt;c.set(f+p*A-g*j,d+T,u+g*A+p*j);const F=.81+.96*t()+.13*C;r.add(c.x,c.y,c.z,Math.PI*.5,-m,L,P,D,P,J(13350291,F));for(const R of[-1,1]){const U=c.x-g*R*D*.5005,B=c.z+p*R*D*.5005,V=v*(R<0?.973:.935),I=(.63+.59*t())*(C===0?.8:1);h.add(U,c.y,B,0,-m+(R<0?Math.PI:0),L,V,V,1,J(14866118,I)),R>0&&t()<.104&&k.push([U-g*.005,c.y,B+p*.005])}}}for(const C of k)e.details.box(C,.068,.025,.016,m,x%2?9907478:13289120);if(x%3===0)for(let C=0;C<2;C++){const _=(S*v+.37+.28*C)*b,z=f+p*_,A=u+g*_,D=e.ground(z,A)+v*.8;r.add(z,D,A,Math.PI*.5,-m+.065*C,t()*rt,v*.79,3.8,v*.79,J(15320485));for(const P of[-1,1])h.add(z+P*1.901*Math.sin(-m+.065*C),D,A+P*1.901*Math.cos(-m+.065*C),0,-m+.065*C,0,v*.76,v*.76,1,J(14796460))}}r.finish(),h.finish()}function X5(e){const o=[["/ground/tree_stump_01_diff.webp","/ground/tree_stump_01_nor_gl.webp"],["/ground/dead_tree_trunk_02_diff.webp","/ground/dead_tree_trunk_02_nor_gl.webp"]].map(([a,r],h)=>{const c=e.texture(a),l=e.texture(r,!0);c.flipY=l.flipY=!1;const f=new kt({map:c,normalMap:l,vertexColors:!0,normalScale:new mt(.97,.97),roughness:.67,envMapIntensity:.35});f.onBeforeCompile=u=>dt(u,e,.71);const d=ns(e.wood[h]);return new ce(e,d,f,72,48,!0)}),s=ot(8141),{track:n}=e,i=[116,344,625,969,1212,1501,1837,2104,2280,2501,2637,2961,3068];for(let a=5;a<n.length;a+=1.75+2.71*s()){const r=i.some(l=>Math.abs(a-l)<31);if(!r&&s()>.44)continue;const h=n.sample(a),c=s()<.5?-1:1;for(let l=0;l<(r?3:1);l++){const f=.59+.71*s(),d=s()<(r?.18:.53),u=n.width*.5+1.91+s()**1.45*12+(d?2.36:0),m=X(h,u*c,0,4*s()-2);if(e.plots.clear(m.x,m.z,d?1.86*f:.41*f)||e.nearest(m.x,m.z).d<n.width*.5+1.25+(d?2.3:.7)*f)continue;const p=e.ground(m.x,m.z),g=d?1:0,y=e.wood[g],x=d?-h.heading+Math.PI*.5+(s()-.5)*1.13:s()*rt,[b,v,w]=y.extent.map(S=>S*f/2e3);o[g].add(m.x,p+(d?.102:.043)*f,m.z,0,x,0,b,v,w,J(s()<.48?13952435:16379604,.62+.64*s()),1)}}for(const a of o)a.finish()}function H5(e){Y5(e),e.wood&&X5(e)}function K5(e){for(const t of e.control?.bays||[])t.awning&&(t.awning==="double"?(gn(e,t,-2.14,-.043,13287843,9848882),gn(e,t,1.66,.018,14145222,4214622)):gn(e,t,.48,-.115,15131091,6976104))}function gn(e,t,o,s,n,i){const a=e.details,r=ot(t.s*125+Math.round(100*o)),h=X(t,9.23,0,o);h.y=e.ground(h.x,h.z);const c=t.heading+s,l={...h,heading:c},f=(w,S,M)=>X(l,w,S,M),d=(w,S)=>{const M=f(w,0,S);return M.y=e.ground(M.x,M.z)-.036,M},u=1.49+.12*r(),m=2.24+.084*r(),p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([w,S])=>f(u*w,m,u*S)),g=f(.058,3.187+.23*r(),-.046),y=8486520;a.active=e.course?.box(h,2*u,2*u,g.y-h.y,c,"sign",38,828);for(const[w,S]of p.entries()){const M=p[(w+1)%4],k=S.clone().lerp(h,.043),C=d((w===0||w===3?-1:1)*u*.956,(w<2?-1:1)*u*.956);a.beam(C,k,.053,.054,y),a.box(C,.145,.154,.145,c,4736065),a.beam(S,M,.054,.084,y),a.beam(S,g,.049,.051,y);const _=S.clone().lerp(C,.238);a.beam(_,S.clone().lerp(M,.154),.037,.041,y),a.beam(_,S.clone().lerp(p[(w+3)%4],.154),.037,.041,y);const z=.873+.098*r(),A=(j,T)=>{const L=j.clone();return L.y-=T,L},D=21;let P;for(let j=0;j<=D;j++){const T=j/D,L=4*T*(1-T),F=L*(.046+.014*Math.sin(37*T+w*7)+.008*Math.sin(115*T)),R=A(S.clone().lerp(M,T),F*.8),U=A(R.clone().lerp(g,.51),.111*L+F),B=A(R,.22+.013*Math.sin(j*1.77)),V=A(B,.064);if(P){const I=J(n,z+.062*Math.sin(j*2.39));a.face(P.mid,U,g,null,I),a.face(P.hem,R,U,P.mid,I),a.face(P.edge,B,R,P.hem,I.multiplyScalar(.893)),a.face(P.fold,V,B,P.edge,i)}P={hem:R,mid:U,edge:B,fold:V}}a.beam(S,g,.023,.025,i)}a.active=null;const x=d(-.7,0),b=x.y+.835,v=(w,S,M)=>{const k=f(w,0,M);return k.y=b+S,k};a.active=e.course?.box(x,.78,2.1,1.16,c,"wood",27,524),a.box(v(-.7,0,0),.78,.084,2.1,c,7755315);for(const w of[-.84,.84])for(const S of[-1,1])a.beam(d(-.7-S*.32,w),v(-.7+S*.27,0,w),.075,.064,6047796);for(const w of[-.51,.21]){a.box(v(-.73,.135,w),.56,.161,.638,c,6373926);for(const S of[.11,.213])a.box(v(-1.02,S,w),.037,.067,.65,c,11768669);for(let S=0;S<4;S++){const M=w+.147*(S-1.5),k=.125+.092*r();a.box(v(-.794,.214+k*.5,M),.119,k,.118,c,S===1?6829338:10440475),a.box(v(-.794,.219+k,M),.12,.025,.119,c,11965777),a.box(v(-.855,.228+k*.48,M),.008,.063,.078,c,14339227)}}a.box(v(-.59,.281,.781),.156,.473,.155,c,i),a.box(v(-.59,.552,.781),.133,.075,.133,c,12104613),a.active=null}function Z5(e){const{track:t}=e;t.layby?t.dress?.(e):(o0(e),t.gallery&&!e.gorge&&B5(e),e.cascade&&W5(e),e.alpine&&K5(e),e.gorge?(zl(e),Dl(e),Ml(e),l1(e),Ar(e)):t.bridge&&I5(e),t.bridge&&e.forest&&H5(e),R5(e),e.steppe&&(yl(e),gl(e),bl(e)))}const jr=[[167,1,3],[544,1,5],[808,-1,3],[1414,1,3],[1812,-1,4],[2191,1,4],[2440,1,3],[2602,1,4,"ivory"],[2880,1,5,"double"],[3111,1,4]],Q5={circunvalar:[[46,1,4],[178,1,3],[352,-1,3],[590,1,4],[826,-1,5],[978,1,3],[1290,-1,3],[1552,1,4],[1830,-1,3],[2061,1,4],[2410,-1,3],[2676,1,4],[2925,-1,4],[3175,1,4],[-109,1,4]],balea:jr.map(([e,t,o])=>[e,t,o]),santa:[[61,1,3],[218,-1,2],[403,-1,3],[678,-1,4],[963,-1,3],[1102,1,4],[1330,-1,3],[1570,-1,2],[1789,1,4],[2006,-1,3],[2288,1,4],[2583,-1,3],[2669,-1,4],[2875,1,4],[3053,1,4],[-109,-1,3]],bicaz:[[129,1,4],[252,-1,3],[561,1,4],[704,1,3],[828,-1,5],[910,1,3],[1117,-1,4],[1323,-1,5],[1571,-1,3],[2007,1,4],[2610,1,3],[2896,1,4]],dobrogea:[[63,-1,4],[223,1,3],[460,-1,2],[591,-1,5],[926,1,5],[1148,1,2],[1336,-1,3],[1501,1,4],[1664,-1,3],[1887,1,4],[2219,1,4],[2372,-1,5],[2746,-1,3],[3221,1,4],[-109,-1,3]],apuseni:[[39,1,3],[148,-1,4],[229,1,3],[445,1,4],[574,-1,4],[765,1,5],[1134,-1,3],[1283,1,3],[1473,-1,4],[1794,1,5],[1922,-1,2],[2139,1,4],[2402,-1,4],[2689,-1,3],[2893,1,4],[3015,1,3],[3169,1,4],[3307,-1,5],[-117,1,3]]};function J5(e){const t=ot(e.length+77),o=[];for(let s=60+80*t();s<e.length-150;s+=190+150*t()){const n=e.notes.find(a=>a.s>s-70&&a.s<s+70),i=n?n.dir==="right"?-1:1:t()<.5?-1:1;o.push([Math.round(n?n.s-6:s),i,3+Math.floor(t()*2.4)])}return[...o,[-109,1,4]]}const si=.655,Me=25,ni=12,Fr=(e,t)=>(e.x-t.x)**2+(e.z-t.z)**2,t3=[-1,1,Me,-Me,Me-1,Me+1,-Me-1,-Me+1];function ai(e,t,o,s,n=.47){const i=e.near(t,o);if(!i)return!1;for(const a of i){if(a.y+a.h<s+.076||a.y>s+1.79)continue;const r=t-a.x,h=o-a.z;if(a.radius){if(r*r+h*h<(a.radius+n)**2)return!0}else if(Math.abs(r*a.co+h*a.si)<a.a+n&&Math.abs(h*a.co-r*a.si)<a.b+n)return!0}return!1}function e3(e,t,o,s){const n=t.ground,i=new Array(Me*ni);for(let a=0;a<Me;a++){const r=(a-12)*si,h=e.edge?.(o+r,s)??e.width*.5,c=e.sample(o+r),l=Math.cos(c.heading),f=Math.sin(c.heading);for(let d=0;d<ni;d++){const u=h+2.285+d*si;if(1-s*c.curvature*u<.62)continue;const m=c.x+s*l*u,p=c.z+s*f*u,g=n(m,p);if(t.traffic?.(m,p)||!Number.isFinite(g)||g<c.y-1.6||g>c.y+5||ai(t,m,p,g))continue;const y=(n(m+.216,p)-n(m-.216,p))/.432,x=(n(m,p+.216)-n(m,p-.216))/.432,b=Math.hypot(y,x);if(b>.68)continue;const v=a+Me*d;i[v]={i:a,j:d,n:v,x:m,y:g,z:p,slope:b,sx:y,sz:x,links:[]}}}for(const a of i)if(a)for(const r of t3){const h=i[a.n+r];if(!h||Math.abs(h.i-a.i)>1||Math.abs(h.y-a.y)>.414)continue;const c=Fr(a,h);if(c>1.55||Math.abs(a.y-h.y)>.61*Math.sqrt(c))continue;const l=(a.x+h.x)*.5,f=(a.z+h.z)*.5,d=(a.y+h.y)*.5;Math.abs(n(l,f)-d)>.179||ai(t,l,f,d,.345)||a.links.push(h.n)}return i}function o3(e,t){if(t.room!==void 0)return t.room;let o=0;const s=[t],n=new Set([t.n]),i=[0];for(let a=0;a<s.length;a++){const r=s[a],h=r.x-t.x,c=r.z-t.z;if(h*h+c*c>4.67**2){for(let l=0;l<12;l++)Math.abs(h*Math.cos(l*Math.PI/12)+c*Math.sin(l*Math.PI/12))>4.67&&(o|=1<<l);if(o===4095)return t.room=!0}if(!(i[a]>=10))for(const l of r.links)n.has(l)||(n.add(l),s.push(e[l]),i.push(i[a]+1))}return t.room=!1}function s3(e,t,o,s,n,i,a){const r=e3(e,t,o,s),h=ot(i),c=[],l=r.filter(d=>d&&d.j<=4&&d.slope<.51&&d.links.length>=3&&Math.abs(d.i-12)<10),f=e.sample(o);for(let d=0;d<n;d++){const u=12+(d-(n-1)*.5)*1.76,m=h()*1.97;let p=1/0,g;for(const y of l){const x=(y.i-u)**2+(y.j-m)**2*1.7+y.slope*3.25+h()*.78;x>=p||c.some(b=>Fr(y,b)<.868**2)||o3(r,y)&&(g=y,p=x)}if(!g||p>46)break;c.push(g)}return{s:o,side:s,nodes:r,homes:c,seed:i,desk:a,x:f.x,z:f.z,y:f.y,ox:s*Math.cos(f.heading),oz:s*Math.sin(f.heading)}}function n3(e,t){const o=e.id==="balea"?1:-1,s=[[4.8,1,3,"start"],[14.8,o,3],...Q5[e.id]||(e.andes?J5(e):[]),[-10,1,4],[e.length+6.6,o,3,"finish"]],n=[],i=[];for(const[a,r,h,c]of s){const l=a<0?e.length+a:a,f=e.length*8147+(l+41)*57+r*26819;let d;for(const m of c?[0,1.6,-1.6]:[0,6,-6,12,-12,21,-21]){const p=s3(e,t,l+m,r,h,f,c);if((!d||p.homes.length>d.homes.length)&&(d=p),d.homes.length===h)break}if(d.homes.length<(c?1:2))continue;d.ids=[];const u=ot(f+27003);for(let m=0;m<d.homes.length;m++){const p=d.homes[m],g=i.length;d.ids.push(g),i.push({id:g,group:n.length,home:p.n,seed:Math.floor(u()*1e8),yaw:Math.atan2(-d.ox,-d.oz)+r*(.4+u()*.44),role:c&&m===0?c:m===1&&u()<.52?"camera":u()<.48?"wave":"watch",step:u(),pace:4.29+1.44*u(),late:.052+.117*u()})}n.push(d)}return{groups:n,people:i}}function a3(e){const t=e.survey&&!e.alpine,o=t?new no(e.loader).load(e.steppe?"/env/steppe-sky.webp":"/env/meadow-sky.webp"):e.survey?null:new no(e.loader).load("/env/ridges.webp");o&&(o.wrapS=ae,t||(o.colorSpace=Kt));const s=new At({defines:e.survey?{OPEN_SKY:1}:{},uniforms:{landscape:{value:o},capture:{value:0},breeze:e.lampUniforms.rainClock,skyLight:{value:e.scene.environment},skySun:{value:new K(...Gs(e.track)).normalize()},opening:{value:0},night:{value:e.climate.night?1:0},dusk:{value:e.climate.sunAt&&!e.climate.noon?1:0},overcast:{value:e.climate.overcast||0},azure:{value:(e.climate.azure||0)*(1-(e.climate.overcast||0))},haze:{value:e.scene.fog.color},altitude:{value:e.alpine?.039:.078},climate:{value:e.alpine?.65:e.forest?.84:.08},axis:{value:e.alpine?.19:.25},daylight:{value:e.alpine?0:e.forest?.5:1}},vertexShader:`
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
    `,side:Kn,depthWrite:!1,depthTest:!0,toneMapped:!1});e.survey&&!e.alpine&&(s.defines.PLATEAU=1),e.forest&&!e.track.layby&&(s.defines.FOREST_SUN=1,e.updateSky=()=>{s.uniforms.opening.value=e.climate.opening||0});const n=new et(new Wi(1,32,18),s);n.layers.enable(gt),e.captureSky=i=>{s.uniforms.capture.value=i?1:0},n.frustumCulled=!1,n.renderOrder=900,e.group.add(n)}function i3(e,t,o,s,n){const i=$(.6,6,s+e.track.startAltitude);return s+.09*n+i*(1.71*n+.62*(W(t*.044,o*.053)-.5))}const r3=Ii+`
  uniform sampler2D bleached,soilDetail,soilN;
  uniform float seaLevel;
`,c3=`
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
`;function l3(e,t){e.map=t.texture("/ground/withered_grass_diff.webp"),e.normalMap=t.texture("/ground/withered_grass_nor_gl.webp",!0),e.normalScale.set(.66,.66);const o={bleached:{value:t.texture("/ground/grass_ground_diff.webp")},soilDetail:{value:t.texture("/ground/grass_path_3_diff.webp")},soilN:{value:t.texture("/ground/grass_path_3_nor_gl.webp",!0)},heathNoise:{value:io(t)},localLand:{value:Ui(t)},seaLevel:{value:t.waterLevel}};e.onBeforeCompile=s=>{dt(s,t),Ut(s,t),Object.assign(s.uniforms,o),s.fragmentShader=r3+s.fragmentShader.replace("#include <map_fragment>",c3).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 sampled=mix(texture2D(normalMap,root).xyz,texture2D(soilN,soil).xyz,bare)*2.-1.;
        sampled.xy*=normalScale;
        normal=normalize(tbn*sampled);
      `)},e.customProgramCacheKey=()=>"razim-fields"}const f3=Ii+`
  uniform sampler2D debrisMap,mossMap,cragMap,cragN;
  vec3 limestoneAt(sampler2D stone,vec3 p,vec3 blend){
    return texture2D(stone,p.zy).rgb*blend.x+
      texture2D(stone,p.xz).rgb*blend.y+texture2D(stone,p.xy).rgb*blend.z;
  }
`,h3=`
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
`;function d3(e,t){e.map=t.texture("/ground/leafy_grass_diff.webp"),e.normalMap=t.texture("/ground/leaves_forest_ground_nor_gl.webp",!0),e.normalScale.set(.79,.79);const o={debrisMap:{value:t.texture("/ground/leaves_forest_ground_diff.webp")},mossMap:{value:t.texture("/ground/mossy_rock_diff.webp")},cragMap:{value:t.texture("/ground/marble_cliff_06_diff.webp")},cragN:{value:t.texture("/ground/marble_cliff_06_nor_gl.webp",!0)},heathNoise:{value:io(t)},localLand:{value:Ui(t)}};e.onBeforeCompile=s=>{dt(s,t),Ut(s,t),Object.assign(s.uniforms,o),s.fragmentShader=f3+s.fragmentShader.replace("#include <map_fragment>",h3).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 scan=mix(texture2D(normalMap,root).xyz,limestoneAt(cragN,strataG,blendG),rock)*2.-1.;
        scan.xy*=normalScale;
        normal=normalize(tbn*scan);
      `)}}function u3(e){return{mineral:{value:e.texture("/ground/forest_leaves_02_diff.webp")},mineralN:{value:e.texture("/ground/forest_leaves_02_nor_gl.webp",!0)},loam:{value:io(e)}}}function p3(e,t){Object.assign(e.uniforms,t),e.fragmentShader=`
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
    `)}const ii={pos:3,col:3,uv:2,norm:3,yard:4};function m3(e,t,o){if(e===t)return o;const s=e.pos.length/3;for(const n in ii){const i=t[n],a=e[n];if(!i?.length)continue;const r=ii[n],h=o*r;for(let c=0;c<r;c++)a.push(i[h+c])}return s}function ri(e,t,o,s,n,i,a,r){if(!n&&!a){e.push(t,o,s);return}const h=n?i*n.ratio:0,c=n?n.ids[h+1]:o;if(a){const{ratio:l,ids:f}=a;for(let d=r*l;d<(r+1)*l;d++)e.push(c,f[d+1],f[d])}else e.push(c,s,t);if(n)for(let l=h+1;l<h+n.ratio;l++)e.push(n.ids[l],n.ids[l+1],s)}function Lr(e,t){for(const{i:o,j:s,n,base:i,batch:a}of e.values()){let c=function(m,p){const g=e.get(t(o+m,s+p));if(!g||g.n<=n)return;const y=g.n,x=y/n,b=m+p<0,v=m<0?y:p<0?y*(y+1):0,w=m?y+1:1,S=[];for(let M=0;M<=y;M++){const k=b?M:y-M;M%x===0?S.push(i+(m>0?n:p>0?n*r:0)+k/x*(m?r:1)):S.push(m3(a,g.batch,g.base+v+k*w))}return{ids:S,ratio:x}};const r=n+1,{idx:h}=a,l=c(-1,0),f=c(0,-1),d=c(1,0),u=c(0,1);for(let m=0;m<n;m++)for(let p=0;p<n;p++){const g=i+p+m*r,y=g+r;ri(h,g,y,g+1,p===0&&l,m,m===0&&f,p),ri(h,y+1,g+1,y,p===n-1&&d,n-m-1,m===n-1&&u,n-p-1)}}}function g3(e){const t=e.width*.5,o=e.id==="balea",s=e.id==="santa",n=e.sample(0),i=e.sample(e.length),a=o?jr.map(([f,d,,u],m)=>({...e.sample(f),s:f,side:d,awning:u,reach:7.85+.48*Math.cos(m*23),span:7.84+Math.sin(m*37)})):[];function r(f){for(const d of a)if(f.lateral*d.side>0&&Math.abs(f.s-d.s)<26)return d}function h(f,d){for(const u of a)if(Math.abs(f-u.x)<42&&Math.abs(d-u.z)<42)return!0;return Math.abs(f-n.x)<55&&Math.abs(d-n.z)<55||Math.abs(f-i.x)<55&&Math.abs(d-i.z)<55}function c(f){const d=r(f);if(d)return Math.max(f.d-t-d.reach,Math.abs(f.s-d.s)-d.span);const u=f.s>e.length*.5,m=f.s-(u?e.length:0),p=f.lateral>0,g=p?s?6.27:6.74:o?3.11:s?4.8:5.86,y=u?18:p?23:19,x=u?29:p?23:24;return Math.max(f.d-t-g,-m-y,m-x)}function l(f,d,u,m){if(!h(f,d))return u;const p=m(f,d),g=p.d-t;if(g<.72)return u;const y=$(.72,1.56,g)*(1-$(.03,o?7:4,c(p))),x=r(p);if(x){const b=Math.max(0,g-1.6),v=p.y-.096+.236*b+.115*Math.sin(p.s*.61+g*.72),w=x.awning?$(1.75,4.1,g)*(1-$(5.48,7.23,Math.abs(p.s-x.s))):0;return tt(u,tt(v,x.y+.47+.024*b,w),y)}return tt(u,p.y-.099+.008*g,y)}return{nearby:h,extent:c,grade:l,bays:a}}const pt=48,Pt=(e,t)=>e*32768+t;function x3(e){const{track:t,alpine:o,forest:s,survey:n}=e,i=[],a=new Map,r=new Map,h=t.circuit?0:t.layby?100:As+26;for(let x=-h;x<t.length+h+12;x+=4)i.push(t.sample(x));const c=t.width*.5,l=s&&t.bridge?r2(t):null,f=t.id==="apuseni"&&!t.layby;function d(x,b){const v=Pt(x,b);let w=r.get(v);if(w)return w;const S=x*pt,M=b*pt;let k=1/0,C=0,_=0,z=0,A=0;for(let D=0;D<i.length;D+=3){const P=i[D],j=P.x-S,T=P.z-M,L=j*j+T*T;k=Math.min(k,L);const F=1/(L+2500),R=F*F;C+=P.x*R,_+=P.y*R,z+=P.z*R,A+=R}return w={x:C/A,y:_/A,z:z/A,d:Math.sqrt(k)},r.set(v,w),w}function u(x,b){const v=Pt(x,b);if(a.has(v))return a.get(v);const w=(x+.5)*16,S=(b+.5)*16,M=[];let k=1/0;for(let _=0;_<i.length;_++){const z=i[_],A=(z.x-w)**2+(z.z-S)**2;A<k&&(k=A)}const C=(Math.sqrt(k)+(o?57:28))**2;for(let _=0;_<i.length-1;_++){const z=i[_];(z.x-w)**2+(z.z-S)**2<C&&M.push(_)}return a.set(v,M),M}function m(x,b){let v=1/0,w=0,S=0;for(const D of u(Math.floor(x/16),Math.floor(b/16))){const P=i[D],j=i[D+1],T=j.x-P.x,L=j.z-P.z,F=at(((x-P.x)*T+(b-P.z)*L)/(T*T+L*L||1)),R=(x-P.x-F*T)**2+(b-P.z-F*L)**2;R<v&&(v=R,S=D,w=F)}const M=i[S],k=i[S+1],C=x-tt(M.x,k.x,w),_=b-tt(M.z,k.z,w),z=Math.sqrt(v),A=C*(M.z-k.z)+_*(k.x-M.x)<0?-z:z;return{d:z,dx:C,dz:_,lateral:A,y:tt(M.y,k.y,w)+tt(M.bank||0,k.bank||0,w)*A,s:-h+(S+w)*4}}function p(x,b){if(!o){const A=W(x*.016+.46*b*.01,b*.012)-.5;return e.steppe?i3(e,x,b,n(x,b),A):n(x,b)+3.6*A+1.6*(W(x*.044,b*.053)-.5)}if(n.incise)return n(x,b)+n.incise(x,b);const v=x+32*W(x*.004,b*.003),w=W(v*.009+b*.007,b*.024),S=1-2*Math.abs(w-.48),M=W(x*.015-b*.012,b*.014),k=W(x*.065,b*.065),C=n(x,b),_=$(40,460,C),z=1-Math.abs(2*W(v*.022-b*.015,b*.013+7)-1);return C+(S-.59)*(9+31*_)+(M-.5)*(7+12*_)+(k-.5)*(3.2+6*_)+(z-.59)*_*32}function g(x,b,v){const w=v+31,S=w*w;let M=0,k=0;for(const C of u(Math.floor(x/16),Math.floor(b/16))){const _=i[C],z=x-_.x,A=b-_.z,D=z*z+A*A;if(D>=S)continue;const P=1-D/S,j=P*P*P/((D+55)*(D+55)),T=.72*z-.284*A;M+=j*(_.y+T),k+=j}return M/k}function y(x,b){if(n&&e.farFromRoad(x,b))return p(x,b);const v=Math.floor(x/pt),w=Math.floor(b/pt),S=x/pt-v,M=b/pt-w,k=d(v,w),C=d(v+1,w),_=d(v,w+1),z=d(v+1,w+1),A=tt(tt(k.d,C.d,S),tt(_.d,z.d,S),M),D=A<100?m(x,b):null,P=D?D.d:A,j=P-c,T=tt(tt(k.y,C.y,S),tt(_.y,z.y,S),M),L=x-tt(tt(k.x,C.x,S),tt(_.x,z.x,S),M),F=W(.117*x,.117*b)-.5,R=W(.031*x+22,.031*b)-.5,U=W(.008*x+51,.008*b)-.5,B=W(.002*x,.002*b)-.5;let V=T;if(o){if(V+=Math.max(-205,Math.min(245,.66*L)),V+=(B*134+U*87+R*21+F*4)*$(4,170,P),V+=Math.abs(L)*.16*$(95,480,Math.abs(L)),n){const E=p(x,b),G=tt(tt(k.z,C.z,S),tt(_.z,z.z,S),M),O=T-n(x-L,G),H=E+O*(1-$(88,341,P));if(V=tt(V,H,$(24,128,P)),D&&P<77&&j>1.92){const Y=g(x,b,P),Z=1-Math.abs(2*W(.089*x-.11*b,.077*b+.014*x)-1),nt=F*2.83+(Z-.57)*1.32+R*6.6+U*8.46,Q=Y+nt*$(4,26,P);V=tt(Q,V,$(14,77,P))}}}else if(n){const E=T+(B*23+U*26+R*6.4+F*.95)*$(4,67,P);if(V=e.steppe?tt(T+.18*(E-T),p(x,b),$(14,101,P)):tt(E,p(x,b),$(18,114,P)),f&&L<0&&P<97){const G=Wn(b)*$(0,14,-L)*(1-$(53,97,P)),O=(.18+.09*U+.055*R)*Math.max(0,P-c-2);V=tt(V,Math.min(V,T-O+1.86*R),G)}}else V+=(B*63+U*(s?48:32)+R*(s?12:5)+F*(s?2.8:.65))*$(2,115,P),V+=$(70,530,P)*(s?105:65),l&&(V=l(x,b,V));if(D&&e.gorge)return l2(D,V,j,F,R,U);if(!D||j>=49)return V;const I=Math.max(0,j-(o?2.02:e.creek?1.83:1.55)),N=at((D.dx-D.dz*.46)/Math.max(.5,P)*1.45,-1,1);let q=D.y-.095;if(o){const E=N*(N>0?1.02:.78)+.07;if(q+=I*E+$(0,7,I)*(1.7*F+R*3.6+U*4.8),t.gallery&&D.lateral>0){const[G,O]=t.gallery,H=$(-6,-1,Math.min(D.s-G,O-D.s));if(H>0){const Y=$(7.21,10.22,P),Z=Math.max(q,D.y+5.73+1.23*F+R);q=tt(q,tt(D.y-.23,Z,Y),H*(1-$(11,16,P)))}}if(n){const G=tt(q,V,$(3.13,13.2,j));if(!n.incise||I<.11)return G;const O=G-.26*x+.11*b,H=.73*b+.46*x,Y=W(O*.46+U,H*.229+R),Z=W(O*.18+.59*Y,H*.62+.48*R),nt=W(O*1.14+.27*Z,H*1.47+.86*Y),Q=(Y-.48)*1.26+(Z-.5)*.81+(nt-.53)*.48,ct=1-Math.abs(2*Y-1),st=$(.6,.81,ct)-.26,vt=.61+.46*N,ht=$(.18,3.8,I)*(1-$(21,46,I)),zt=1.16+.84*W(x*.046,b*.038),_t=Q+.71*st+.52*($(.44,.55,Z)-.5);return G+_t*ht*vt*zt}}else if(s){if(q+=I*(.15+.68*R+.72*U)+$(0,3,I)*(.72*F+R*1.6)-.18*$(.1,1,I),e.creek){const E=f2(D.s,D.lateral,I);q+=E*(.9+.34*R)+.37*$(.1,1.3,E)*F;const G=$(12,48,j);return tt(q,V,G)}}else q+=I*(.02+.14*U+.1*R)+$(0,3,I)*(.16*F+.46*R)-.24*$(.1,1,I),f&&D.lateral<0&&(q-=I*.19*Wn(b));return tt(q,V,$(o?8:6,49,j))}return{elevation:y,nearest:m,coarse:d}}function Rr(e,t){const o=new Map,s=new no(e.loader);t.addEventListener("dispose",()=>{for(const n of o.values())n.dispose();o.clear()}),e.texture=(n,i=!1)=>{if(o.has(n))return o.get(n);const a=globalThis.document?.createElementNS?s.load(n):new c2;return i||(a.colorSpace=Kt),a.wrapS=a.wrapT=ae,a.anisotropy=4,o.set(n,a),a}}function v3(e){const t=new xt({vertexColors:!0});if(Rr(e,t),e.gorge)return d3(t,e),t;if(e.steppe)return l3(t,e),t;if(e.survey&&!e.alpine)return f1(t,e),t;const o=e.forest?e.texture("/ground/mossy_rock_diff.webp"):e.texture("/ground/cliff_side_diff.webp"),s=e.forest?e.texture("/ground/mossy_rock_nor_gl.webp",!0):e.texture("/ground/cliff_side_nor_gl.webp",!0),n=e.forest?null:e.texture("/ground/aerial_grass_rock_diff.webp"),i=e.forest?u3(e):null,a=e.survey?h1(e):null;return t.map=e.forest?e.texture("/ground/leaves_forest_ground_diff.webp"):e.alpine?n:e.texture("/ground/grass_ground_diff.webp"),t.normalMap=e.forest?e.texture("/ground/leaves_forest_ground_nor_gl.webp",!0):e.alpine?e.texture("/ground/aerial_grass_rock_nor_gl.webp",!0):e.texture("/ground/grass_ground_nor_gl.webp",!0),t.normalScale.setScalar(.81),t.onBeforeCompile=r=>{if(dt(r,e),Ut(r,e),Object.assign(r.uniforms,{bedrock:{value:o},bedrockNormal:{value:s},meadow:{value:n},tintGround:{value:e.forest?new K(.69,.75,.66):e.alpine?new K(1.13,1.31,1.35):new K(1.23,1.56,1.24)}}),a)return d1(r,e,a);if(i)return p3(r,i);r.fragmentShader=`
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
    `)},t.customProgramCacheKey=()=>e.survey?"carpathian-hills":e.forest?"mossy-cut":"lowland",t}function b3(e,t,o){if(e.track.layby)return;const s=new xt({vertexColors:!0}),n=new Map,i=new Map,a=new ft(e.gorge?4279340:e.forest?4077606:e.alpine?6315573:8747580),r=new ft(e.alpine?6448488:5460038),h=new ft,c=l=>Math.max(1,l.n/4);for(const l of t.values()){const{i:f,j:d,h:u,n:m}=l;if(!e.survey&&m<=2)continue;const p=c(l),g=pt/p,y=m/p,x=Pt(Math.floor(f/16),Math.floor(d/16));n.has(x)||n.set(x,{pos:[],idx:[],col:[],norm:[]});const b=n.get(x),{pos:v,col:w,norm:S}=b,M=v.length/3,k=o.get(Pt(f,d)),C=k.batch.norm;i.set(Pt(f,d),{i:f,j:d,base:M,batch:b,n:p});for(let _=0;_<=p;_++)for(let z=0;z<=p;z++){const A=f*pt+z*g,D=d*pt+_*g,P=(z+_*(m+1))*y;let j=u[P];if((!z||z===p)!=(!_||_===p)){const F=!z||z===p,R=t.get(Pt(f+(F?z?1:-1:0),d+(F?0:_?1:-1)));if(R&&c(R)<p){const U=p/c(R),B=(F?_:z)%U,V=y*(F?m+1:1);j=tt(u[P-B*V],u[P+(U-B)*V],B/U)}}const T=(k.base+P)*3;S.push(C[T],C[T+1],C[T+2]);const L=Math.hypot(C[T],C[T+2])/C[T+1];h.copy(a).lerp(r,$(.3,.96,L)),h.multiplyScalar(.63+.43*W(A*.047,D*.047)),v.push(A,j-.07,D),w.push(h.r,h.g,h.b)}}Lr(i,Pt);for(const{pos:l,idx:f,col:d,norm:u}of n.values()){const m=new et(ut(l,f,d,null,u),s);m.name="Slope reflection",m.layers.set(gt),e.put(m,e.survey?4600:245,!0)}}function y3(e){const{track:t,alpine:o,forest:s}=e;e.gorge=t.id==="bicaz",e.steppe=t.id==="dobrogea",e.steppe&&(e.waterLevel=.91-t.startAltitude);const n=x3(e),i=new Map,a=new Map;if(e.andes&&e.survey)return Rr(e,e.trackTextures=new s2),q0(e,n.nearest);const r=t.layby?null:g3(t);r&&(e.control=r,r.clear=(z,A,D=0)=>r.nearby(z,A)&&r.extent(n.nearest(z,A))<D);const h=t.id==="apuseni"&&!t.layby;(s||e.gorge)&&t.bridge&&(e.creek=n2(t),s&&(e.plots=a2(t)));const{creek:c}=e,l=new Set,f=new Set,d=new Set;function u(z,A,D){for(let P=Math.floor((A.x-D)/pt);P<=Math.floor((A.x+D)/pt);P++)for(let j=Math.floor((A.z-D)/pt);j<=Math.floor((A.z+D)/pt);j++)z.add(Pt(P,j))}for(const z of e.plots?.sites||[])u(f,z,z.kind==="stack"?7:12);if(r)for(const z of[0,t.length])u(f,t.sample(z),26);for(const z of r?.bays||[])u(f,z,19);if(t.falls){e.cascade=i2(t);for(let z=0;z<e.cascade.rows.length;z+=13)u(d,e.cascade.rows[z].center,5)}e.farFromRoad=()=>!1;const m=h?e.hamlet=d5(t,n.elevation):null;if(m)for(const z of m.sites)u(f,z,12),z.present&&u(f,z.entry,9);if(c)for(const z of c.rows)u(l,z,25),u(f,z,6.6);function p(z,A){let D=n.elevation(z,A);if(r&&(D=r.grade(z,A,D,n.nearest)),e.cascade)return e.cascade.carve(z,A,D);if(m&&m.near(z,A))return m.height(z,A,D,n.nearest(z,A));if(!c)return D;const P=l.has(Pt(Math.floor(z/pt),Math.floor(A/pt)));if(!P&&!e.plots?.clear(z,A,5))return D;const j=n.nearest(z,A);return e.plots&&(D=e.plots.height(z,A,D,j)),P?c.channel(z,A,D,j):D}const g=e.survey?3590:o?1110:s?385:785,y=v3(e),x=t.sample(0);let b=x.x,v=x.x,w=x.z,S=x.z;const M=t.layby?80:As+6;for(let z=-M;z<t.length+M+20;z+=12){const A=t.sample(z);b=Math.min(b,A.x),v=Math.max(v,A.x),w=Math.min(w,A.z),S=Math.max(S,A.z)}const k=(z,A)=>Math.max(b-z,z-v,w-A,A-S);e.farFromRoad=(z,A)=>k(z,A)>342;for(let z=Math.floor((b-g)/pt);z<(v+g)/pt;z++)for(let A=Math.floor((w-g)/pt);A<(S+g)/pt;A++){const D=k((z+.5)*pt,(A+.5)*pt),P=e.survey&&D>370?D:n.coarse(z+.5,A+.5).d;if(P>g)continue;const j=o&&e.survey?.incise,T=d.has(Pt(z,A))?128:f.has(Pt(z,A))||j&&P<27?64:P<48?32:P<86?16:P<(j?612:164)?8:P<(j?1675:e.survey?615:327)?4:P<(j?2580:2070)?2:1;i.set(Pt(z,A),{i:z,j:A,n:T,step:pt/T,h:new Float32Array((T+1)*(T+1))})}for(const z of i.values()){const{i:A,j:D,n:P,step:j,h:T}=z;for(let L=0;L<=P;L++)for(let F=0;F<=P;F++)T[F+L*(P+1)]=p(A*pt+F*j,D*pt+L*j)}function C(z,A){const D=Math.floor(z/pt),P=Math.floor(A/pt),j=i.get(Pt(D,P));if(!j)return p(z,A);const{h:T,n:L,step:F}=j,R=(z-D*pt)/F,U=(A-P*pt)/F,B=Math.min(L-1,Math.floor(R)),V=Math.min(L-1,Math.floor(U)),I=R-B,N=U-V,q=B+(L+1)*V;return I+N<=1?T[q]*(1-I-N)+T[q+1]*I+T[q+L+1]*N:T[q+L+2]*(I+N-1)+T[q+1]*(1-N)+T[q+L+1]*(1-I)}for(const z of i.values()){const{i:A,j:D,n:P,h:j}=z;for(const[T,L]of[[-1,0],[1,0],[0,-1],[0,1]]){const F=i.get(Pt(A+T,D+L));if(!F||F.n>=P)continue;const R=P/F.n,U=(T===1?P:0)+(L===1?P*(P+1):0),B=T?P+1:1;for(let V=1;V<P;V++)if(V%R){const I=U+B*(V-V%R);j[U+B*V]=tt(j[I],j[I+B*R],V%R/R)}}}const _=new Map;for(const z of i.values()){const{i:A,j:D,n:P,step:j,h:T}=z,L=P===1?22:P===2?12:P>=64?2:5,F=Pt(Math.floor(A/L),Math.floor(D/L))+L*1e8;a.has(F)||a.set(F,{pos:[],idx:[],col:[],uv:[],norm:[],yard:[]});const R=a.get(F),{pos:U,col:B,uv:V,norm:I,yard:N}=R,q=U.length/3;_.set(Pt(A,D),{i:A,j:D,n:P,base:q,batch:R});for(let E=0;E<=P;E++)for(let G=0;G<=P;G++){const O=G+(P+1)*E,H=A*pt+G*j,Y=D*pt+E*j,Z=G===0?-1:G===P?1:0,nt=E===0?-1:E===P?1:0;let Q=j;Z&&(Q=Math.min(Q,i.get(Pt(A+Z,D))?.step??Q)),nt&&(Q=Math.min(Q,i.get(Pt(A,D+nt))?.step??Q)),Z&&nt&&(Q=Math.min(Q,i.get(Pt(A+Z,D+nt))?.step??Q));const ct=Z||nt,st=ct?C(H-Q,Y):T[O-1],vt=ct?C(H+Q,Y):T[O+1],ht=ct?C(H,Y-Q):T[O-P-1],zt=ct?C(H,Y+Q):T[O+P+1],_t=(vt-st)/(2*Q),bt=(zt-ht)/(2*Q),yt=Math.sqrt(_t*_t+bt*bt),Qt=1/Math.sqrt(1+yt*yt);I.push(-_t*Qt,Qt,-bt*Qt);let Lt=W(H*.033,Y*.033);if(e.cascade){const Rt=e.cascade.relative(H,Y);if(Rt){const He=1-$(Rt.width+.42,Rt.width+3.46,Math.abs(Rt.cross)),Do=$(5.05,6.45,Math.abs(Rt.u))*$(-45,-31,Rt.u)*(1-$(63,80,Rt.u));Lt-=1.88*He*Do}}e.steppe?Lt=Q<=6?Math.min(14,n.nearest(H,Y).d):14:!s&&!o&&!e.gorge&&(Lt=.2*Lt+.8*W(Math.floor((H+.4*Y)/27),Math.floor((Y-.4*H)/73)));const ye=e.survey?yt:$(o?.47:.38,o?1.07:.95,yt+.45*(W(.13*H,.13*Y)-.5));let St=(.79+.41*W(H*.11,Y*.11))*(.82+.37*W(H*.011,Y*.011));if((o||e.gorge)&&Q<3&&yt>.26){const Rt=T[O]*4-st-vt-ht-zt;St*=at(1+.25*Rt/Q,.46,1.21)}const Vt=s?2.45:o?7.3:5.7;V.push((H+T[O]*.43)/Vt,(-Y+T[O]*.24)/Vt),U.push(H,T[O],Y),B.push(ye,Lt,St),m&&e.survey&&(m.near(H,Y)?N.push(...m.features(H,Y)):N.push(4,0,0,1))}}Lr(_,Pt);for(const z of a.values()){const A=ut(z.pos,z.idx,z.col,z.uv,z.norm);z.yard.length&&A.setAttribute("yard",new wt(z.yard,4));const D=new et(A,y);D.receiveShadow=!0,e.put(D,e.survey?5e3:g,!0)}e.ground=C,e.nearest=n.nearest,b3(e,i,_)}const Ue=1024,Vs=Ue-1,Es=10,w3=()=>({s:0,x:0,scrub:0,liquid:0,at:0,defined:!1});class ha{constructor(){const t=this.data=new Float32Array(Ue*16);this.rows=new Int32Array(Ue),this.map=new ve(t,Ue,4,Ni,Ms),this.map.wrapS=ae,this.map.minFilter=this.map.magFilter=Rn,this.window=new mt,this.uniforms={tyrePaths:{value:this.map},trackWindow:{value:this.window}},this.previous=Array.from({length:4},w3),this.clear()}twin(){const t=new ha;return t.uniforms=this.uniforms,t}show(){this.uniforms.tyrePaths.value=this.map,this.uniforms.trackWindow.value=this.window}clear(){this.center=null,this.lastTime=-1,this.data.fill(-1),this.rows.fill(-1e5);for(const t of this.previous)t.defined=!1;this.map.needsUpdate=!0}invalidate(t){const o=t&Vs;if(this.rows[o]!==t){this.rows[o]=t;for(let s=0;s<4;s++){const n=(o+s*Ue)*4;this.data[n+1]=-1}}}update(t,o,s=0){if(!o.tyres)return;const n=o.time,i=Math.round(t*Es);if((n<this.lastTime||Math.abs(i-(this.center??i))>Ue/2)&&this.clear(),this.window.set(t,n),n===this.lastTime&&i===this.center)return;const a=o.tyres===this.contacts||o.penalty!==void 0&&o.penalty===this.penalty;if(this.penalty=o.penalty,this.contacts=o.tyres,this.center!==null){const h=Math.sign(i-this.center);for(let c=this.center;c!==i;c+=h)this.invalidate(c+h*(Ue/2))}const r=this.data;for(let h=0;h<4;h++){const c=o.tyres[h],l=this.previous[h],f=c.station==null?null:c.station-s;if(f==null||!Number.isFinite(c.across))continue;const d=c.across,u=f*Es,m=u-l.s,p=Math.abs((c.vx??0)-c.speed)+Math.abs(c.vy??0)*.72,g=lt((c.normal-.091)*1.46,0,1),y=Ce.smoothstep(p,.88,7.1),x=g*(y*(1-c.loose*.57)+c.loose*(.51+.26*c.wet)),b=g*(.38*c.wet+.62*c.water)*lt((o.speed-3)/46,0,1);if(a&&l.defined&&Math.abs(m)<115&&n-l.at<.29&&Math.abs(m)>1e-4){const w=Math.sign(m),S=w>0?Math.floor(l.s)+1:Math.ceil(l.s)-1;for(let M=S;w*(u-M)>=0;M+=w){this.invalidate(M);const k=((M&Vs)+h*Ue)*4,C=lt((M-l.s)/m,0,1),_=de(l.x,d,C),z=r[k+1]>=0&&Math.abs(r[k]-_)<.04?r[k+2]:0;r[k]=_,r[k+1]=de(l.at,n,C),r[k+2]=Math.max(z,de(l.scrub,x,C)),r[k+3]=de(l.liquid,b,C)}}l.s=u,l.x=d,l.scrub=x,l.liquid=b,l.at=n,l.defined=!0}this.lastTime=n,this.center=i,this.map.needsUpdate=!0}dispose(){this.map.dispose()}}const M3=`
  uniform highp sampler2D tyrePaths;
  uniform vec2 trackWindow;
  vec3 readPath(vec2 at,float width){
    float along=at.y*${Es}.;
    float weight=1.-smoothstep(27.,48.,abs(at.y-trackWindow.x));
    vec3 strongest=vec3(0.);
    if(weight<=.001)return strongest;
    int base=int(floor(along));
    float phase=fract(along);
    for(int i=0;i<4;i++){
      vec4 a=texelFetch(tyrePaths,ivec2(base & ${Vs},i),0);
      vec4 b=texelFetch(tyrePaths,ivec2((base+1) & ${Vs},i),0);
      if(min(a.y,b.y)<0.||abs(a.x-b.x)>.46||abs(a.y-b.y)>.41)continue;
      vec4 tap=mix(a,b,phase);
      float age=max(0.,trackWindow.y-tap.y);
      float sx=(a.x-b.x)*${Es}.;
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
`,k3={asphalt:["/road/asphalt_02_diff.webp","/road/asphalt_02_nor_gl.webp","/road/road_damaged_2_diff.webp","/road/road_damaged_2_nor_gl.webp","/road/worn_asphalt_diff.webp","/road/worn_asphalt_nor_gl.webp"],mixed:["/road/asphalt_02_diff.webp","/road/asphalt_02_nor_gl.webp","/road/rocky_trail_diff.webp","/road/rocky_trail_nor_gl.webp","/road/leaf_scattered_gravel_diff.webp","/road/leaf_scattered_gravel_nor_gl.webp"],gravel:["/road/brown_mud_rocks_01_diff.webp","/road/brown_mud_rocks_01_nor_gl.webp","/road/rocky_trail_diff.webp","/road/rocky_trail_nor_gl.webp","/road/leaf_scattered_gravel_diff.webp","/road/leaf_scattered_gravel_nor_gl.webp","/road/mud_forest_diff.webp","/road/mud_forest_nor_gl.webp"]};function z3(){const t=new Uint8Array(1048576),o=ot(1312);for(let n=0;n<512;n++)for(let i=0;i<512;i++){const a=4*(i+n*512),r=i/512,h=n/512;let c=0,l=.49;for(let f=4;f<=256;f*=2,l*=.52)c+=W(r*f,h*f,f-1)*l;t[a]=255*c,t[a+1]=255*W(r*8,h*8,7),t[a+2]=255*W(r*32,h*32,31),t[a+3]=255*o()}const s=new ve(t,512,512);return s.wrapS=s.wrapT=ae,s.minFilter=be,s.magFilter=Gt,s.generateMipmaps=!0,s.needsUpdate=!0,s}const S3=`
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
`,_3=`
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
        if(HILL_PAVED){
          laid*=HILL_TONE;
          #ifdef PATCHED
            // Years of repairs: straight-edged patches, a lane or two wide, most of them darker.
            if(slice==PATCHED&&abs(vPave.x-2.)<1.3){
              vec2 at=vec2((vPave.x-2.)*7.,vPave.y*9.),soft=max(fwidth(at)*.7,.02);
              for(int k=0;k<2;k++){
                float span=k==0?31.:11.,cell=floor(at.y/span);
                vec4 lot=fract(sin(vec4(1.,2.,3.,4.)*(cell*7.31+float(k)*3.7+1.9))*vec4(437.585,229.137,713.941,351.773));
                float from=(cell+.45*lot.x)*span,size=span*(.16+.38*lot.y);
                float left=k==0?floor(lot.z*3.)*3.3-4.95:lot.z*7.5-4.95,wide=k==0?(lot.w>.7?6.6:3.3):.8+1.8*lot.w;
                vec2 in0=smoothstep(-soft,soft,at-vec2(left,from)),in1=smoothstep(-soft,soft,vec2(left+wide,from+size)-at);
                float tone=fract(lot.x*17.3+lot.w*5.1);
                laid*=mix(1.,tone<.2?1.12:tone<.8?.64+.4*(tone-.2):1.,in0.x*in0.y*in1.x*in1.y);
              }
            }
          #endif
          #ifdef AGED_LINE
            // The yellow line of these roads has aged to ochre.
            laid*=mix(vec3(1.),vec3(.84,.72,1.35),smoothstep(.3,.6,1.-laid.b/max(laid.r,.001)));
          #endif
        }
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
`,C3=`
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
`,P3=`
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
`;function A3(e,t){const o=new no(e.loader),s=k3[e.andes&&e.track.surface!=="asphalt"?"mixed":e.track.surface].map((d,u)=>{const m=o.load(d);return m.wrapS=m.wrapT=ae,m.anisotropy=u<2?8:4,u%2===0&&(m.colorSpace=Kt),m}),n=z3();let i;if(t&&!e.track.layby){const{bytes:d,width:u,height:m}=u2(e.track);i=new ve(d,u,m,ta),i.minFilter=i.magFilter=Gt,i.needsUpdate=!0}const a=e.paths=e.track.layby?null:new ha,r=new kt({map:s[0],normalMap:s[1],vertexColors:!0,normalScale:new mt().setScalar(e.forest?.74:.82),roughness:e.forest?.91:.84,metalness:0});r.defines={...r.defines},t&&(r.defines.RAIN=1),e.gravel&&(r.defines.GRAVEL=1),e.steppe&&(r.defines.LOESS=1),e.track.layby&&(r.defines.UNMARKED=1),e.alpine&&(r.defines.CENTRE_LINE=1),e.gorge&&(r.defines.TUNNEL=1),e.andes&&(r.defines.ANDES=1);const h=e.andes?e.trackMaterials.loose():[],c=e.andes?e.trackMaterials.paved():[];c.length&&(r.defines.PAVED=c.map(d=>"slice=="+d.toFixed(1)).join("||"));const l=e.andes?e.trackMaterials.hillPaved():[];l.length&&Object.assign(r.defines,{HILL_PAVED:l.map(d=>"slice=="+d.toFixed(1)).join("||"),HILL_TONE:e.track.land==="septima"?"vec3(1.33,1.18,1.09)":e.track.grazed?"vec3(.95,.885,.83)":"vec3(1.05,.985,.88)"}),l.length&&e.track.grazed&&(r.defines.AGED_LINE=1);const f=e.track.land==="septima"?e.trackMaterials.patched():-1;return f>=0&&(r.defines.PATCHED=f.toFixed(1)),h.length&&(r.defines.LOOSE=h.map(d=>"slice=="+d.toFixed(1)).join("||")),r.onBeforeCompile=d=>{Ut(d,e,.76),a&&Object.assign(d.uniforms,a.uniforms),Object.assign(d.uniforms,e.lampUniforms,{weatherWetness:{value:e.climate.wetness},bridgeSpan:{value:new mt(...e.track.bridge||[1e5,-1e5])},silt:{value:s[6]},siltN:{value:s[7]},gallerySpan:{value:new mt(...e.track.gallery||[1e5,-1e5])},repairs:{value:s[2]},repairNormals:{value:s[3]},debris:{value:s[4]},debrisNormals:{value:s[5]},weather:{value:n},halfWidth:{value:e.andes?60:e.track.width*.5}}),t&&(Object.assign(d.uniforms,t.uniforms),d.vertexShader=`varying vec2 roadGrade;
attribute vec2 grade;
`+d.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 roadGrade=grade;`)),d.vertexShader=`varying vec3 vBed;
attribute vec3 bed;
attribute vec3 damage;
varying vec3 vDamage;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBed=bed;vDamage=damage;`),e.andes&&(d.uniforms.layers={value:e.trackMaterials.asphalt()},d.vertexShader=`varying vec3 vPave;
attribute vec3 pave;
`+d.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vPave=pave;`)),i&&(d.uniforms.ponds={value:i}),d.fragmentShader=p2(e)+S3+(i?m2:"")+(a?M3:"")+d.fragmentShader.replace("#include <map_fragment>",_3).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=mix(roughness+.13*(fine.b-.5),.29+.17*fine.r,wet);
        #ifdef GRAVEL
          roughnessFactor+=.22*(1.-rut*.52);
          roughnessFactor=mix(roughnessFactor,.24,joint);
        #endif
        roughnessFactor=clamp(mix(roughnessFactor,.093+.048*fine.r,water)+.1*paint,.085,1.);
      `).replace("#include <normal_fragment_maps>",C3).replace("#include <opaque_fragment>",P3+`
#include <opaque_fragment>`)},r.addEventListener("dispose",()=>{a?.dispose(),i?.dispose();for(const d of s.slice(2))d.dispose();n.dispose()}),r}function Br(e,t,o,s,n){const{bowl:i,rim:a,depth:r,lip:h}=v2(e,t,o,n),c=s-r+h,l=i>0?$(-.002,.005,e.level-c):0;return{y:i>0?Math.max(c,Math.min(s,e.level)):c,bowl:i,rim:a,pool:l}}function ci(e,t,o,s,n,i){const a=e.slice();for(const r of t)for(let h=-14;h<=14;h++){const c=r[o]+h*r[s]*.12;c>n+.003&&c<i-.003&&!e.some(l=>Math.abs(l-c)<.002)&&a.push(c)}return a.sort((r,h)=>r-h),a.filter((r,h)=>!h||r-a[h-1]>.002)}function D3(e,t,o,s){const n=s-t.length;let i=0,a=0;for(;i+1<t.length||a+1<o.length;)a+1===o.length||i+1<t.length&&t[i]+t[i+1]<=o[a]+o[a+1]?(e.push(n+i,n+i+1,s+a),i++):(e.push(s+a,n+i,s+a+1),a++)}function T3(e,t,o){const{track:s,gravel:n}=e,i=ot(Math.round(1024*o.s)),a=s.width*.5;function r(c,l){const f=o.d+Math.cos(c)*l*o.a,d=o.s+Math.sin(c)*l*o.b,u=X(s.sample(d),f,Ko(f,d,a,n)),m=Br(o,f,d,u.y,n);return u.y=m.y,m.pool>.25?null:u}const h=Math.round(24+180*o.depth);for(let c=0;c<h;c++){const l=i()*Math.PI*2,f=r(l,.78+i()**1.5*.92);if(!f)continue;const d=.005+i()**2*.026,u=J(n?9532502:7829109,.23+i()**2*1.14),m=t.pos.length/3;t.pos.push(f.x,f.y+d*.7,f.z),t.col.push(u.r,u.g,u.b);for(let p=0;p<4;p++){const g=l+p*Math.PI*.5,y=d*(.55+.67*i());t.pos.push(f.x+Math.cos(g)*y,f.y-.002,f.z+Math.sin(g)*y),t.col.push(u.r*.43,u.g*.43,u.b*.43),t.idx.push(m,m+(p+1)%4+1,m+p+1)}}if(!n)for(let c=0;c<5;c++){let l=i()*Math.PI*2;const f=.26+i()*.61;let d;for(let u=0;u<=6;u++){l+=(i()-.5)*.117;const m=r(l,1.02+u*f/6);if(!m)break;const p=t.pos.length/3,g=.008*(1-u/6);for(const y of[-1,1])t.pos.push(m.x+Math.sin(l)*g*y,m.y+.0027,m.z+Math.cos(l)*g*y),t.col.push(.013,.012,.011);d!==void 0&&t.idx.push(d,d+1,p,p,d+1,p+1),d=p}}}function j3(e){const{track:t,gravel:o}=e,s=t.width*.5,n=e.shallows=e.climate.wetness>0?new h2(t):null,i=A3(e,n);if(e.andes)return W0(e,i,n);const a=d2(t,!!n),r=ot(1321),h=new xt({vertexColors:!0,side:it}),c=o?36:14,l=Array.from({length:c+1},(u,m)=>s*(2*m/c-1)),f=[-s-2.4,-s-1.6,-s-.93,-s-.32,...l,s+.32,s+.93,s+1.6,s+2.4];function d(u,m){const p=[],g=[],y=[],x=[],b=[],v=[],w=[],S=a.filter(D=>D.s+D.b*1.72>=u&&D.s-D.b*1.72<=m),M=ci(Array.from({length:m-u+1},(D,P)=>u+P),S,"s","b",u,m);for(const D of t.bridge||[])for(const P of[-.25,-.15,-.095,-.048,.048,.095,.15,.25])D+P>u&&D+P<m&&M.push(D+P);t.bridge&&M.sort((D,P)=>D-P);const k={pos:[],idx:[],col:[]};let C;for(const D of M){const P=t.sample(D),j=S.filter(F=>Math.abs(F.s-D)<F.b*1.71),T=j.length?ci(f,j,"d","a",-s,s):f;C&&D3(g,C,T,p.length/3),C=T;for(const F of T){const R=Math.abs(F)<=s?4+(F/s+1)*c*.5:f.indexOf(F),U=X(P,F),B=Math.abs(F)-s,V=g2(D,F,s,o);if(t.layby){const q=((F+1.44-.13*Math.sin(1.6*D))/1.37)**2+((D-1.08)/4.2)**2;V.level+=.024+.239*(1-$(.34,1.32,q)),V.height*=.27}if(v.push(V.rut,V.level,V.trace),n){const q=Math.cos(P.heading),E=Math.sin(P.heading),G=P.bank-(t.layby?0:.04*F/(s*s));w.push(-q*G-E*P.slope,q*P.slope-E*G)}if(B>0){const q=Ko(Math.sign(F)*s,D,s,o),E=t.bridge,G=E?$(-1.5,0,Math.min(D-E[0],E[1]-D)):0,O=tt(B,.68*B,G);G>0&&U.copy(X(P,Math.sign(F)*(s+O))),U.y=tt(U.y+q-.028*O,e.ground(U.x,U.z)-.04,$(.5,2.22,O)*(1-G))}else U.y+=V.height+x2(t,D);const I=J(16777215,.82+W(D*.08,R*.65)*.23+W(D*.38,R*.76)*.12);if(B>0&&I.lerp(J(o?6904384:10196321),$(.45,2.3,B)*.85),o){const q=W(D*.062+F*.11,F*.21-D*.028),E=$(.15,.83,W(D*.017,1));I.multiplyScalar(.96+.12*W(D*.2,R)-.42*q*E)}const N=j.find(q=>Math.abs(F-q.d)<1.68*q.a);if(N){const q=Br(N,F,D,U.y,o),E=e.ground(U.x,U.z)+.004;U.y=Math.max(Math.min(E,U.y),q.y),b.push(q.bowl,q.rim,q.pool)}else b.push(0,0,0);p.push(U.x,U.y,U.z),y.push(I.r,I.g,I.b),x.push(F,D)}if(!Number.isInteger(D))continue;const L=(o?12:5)*W(D*.14,12);for(let F=0;F<L;F++){const R=r()<.5?1:-1,U=R*(s+.18-r()**2*(o?1.15:.49)),B=Math.min(s,Math.abs(U))*R,V=r()-.5,I=X(P,U,Ko(B,D,s,o)+.008,V),N=o&&r()<.65,q=J(N?r()<.65?9986343:11632950:8747113,.44+r()*.84),E=(.011+r()**2*.038)*(N?1.6:1),G=r()*6.28,O=Math.sin(G)*E,H=Math.cos(G)*E;if(S.some(Z=>Math.hypot((D+V-Z.s)/Z.b,(U-Z.d)/Z.a)<1.17))continue;const Y=k.pos.length/3;for(const[Z,nt,Q]of[[-1,0,0],[.1,.56,0],[.05,0,N?.14:.45],[1,0,.03],[-.1,-.46,0]]){const ct=Q>0?1:.64;k.pos.push(I.x+O*Z+H*nt,I.y+Q*E,I.z+H*Z-O*nt),k.col.push(q.r*ct,q.g*ct,q.b*ct)}k.idx.push(Y,Y+1,Y+2,Y+1,Y+3,Y+2,Y+3,Y+4,Y+2,Y+4,Y,Y+2)}}for(const D of S)D.s>=u&&D.s<m&&T3(e,k,D);const _=ut(p,g,y,x);_.setAttribute("bed",new wt(v,3)),n&&_.setAttribute("grade",new wt(w,2)),_.setAttribute("damage",new wt(b,3));const z=new et(_,i);z.name="Road surface",z.receiveShadow=!0,e.put(z,e.range,!0);const A=new et(ut(k.pos,k.idx,k.col),h);A.receiveShadow=!0,e.put(A,42)}for(let u=-82;u<t.length+88;u+=184)d(u,Math.min(t.length+88,u+184));t.layby||(d(-As,-82),d(t.length+88,t.length+As)),o||F3(e)}function F3(e){const t=[],o=[],s=[];for(const r of e.track.notes){if(r.severity>4)continue;const h=e.rand,c=r.dir==="right"?1:-1,l=c*(.4+h()*.86),f=r.s-5-h()*9,d=8+Math.round(h()*28);for(let u of[-1,1])for(let m=0;m<=d;m++){const p=m/d,g=u*.694+l*($(.05,1,p)-.73)+c*.08*p,y=e.track.sample(f+m);for(const v of[-1,1]){const w=g+.088*v,S=X(y,w,.007+Ko(w,f+m,e.track.width*.5,!1));t.push(S.x,S.y,S.z),s.push(v>0?1:0,p)}const x=t.length/3-4,b=e.track.potholes?.some(v=>Math.abs(v.s-(f+m-.5))<v.b+.5&&Math.abs(v.d-g)<v.a+.14);m&&!b&&o.push(x,x+1,x+2,x+1,x+3,x+2)}}if(!t.length)return;const n=De(32,128,(r,h,c)=>{for(let l=0;l<c;l++)for(let f=0;f<h;f++){const d=(.46+Math.sin(l*Math.PI/c)*.54)*Math.min(1,l/12,(c-l)/25)*Math.sin(f*Math.PI/h)**.32;r.fillStyle="rgba(16,14,12,"+d*(f%7===0?.34:.9)+")",r.fillRect(f,l,1,1)}},!1),i=new se({map:n,transparent:!0,opacity:.22,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),a=new et(ut(t,o,null,s),i);e.group.add(a)}const da=8,ua=10,Ur=9,xn=7,vn=14,Zt=512;function hs(e,t,o,s,n,i,a,r){const h=Math.sin(s),c=Math.cos(s),l=t+h*n,f=o-c*n,d=c*i*.5,u=h*i*.5,m=(t+l)/2+c*a,p=(o+f)/2+h*a;e.fillStyle=`rgb(${r.map(g=>Math.round(at(g,0,255))).join()})`,e.beginPath(),e.moveTo(t,o),e.quadraticCurveTo(m-d*2,p-u*2,l,f),e.quadraticCurveTo(m+d*2,p+u*2,t,o),e.fill()}function L3(e,t,o,s){e.strokeStyle="#5d4f3d",e.lineWidth=s,e.lineCap="round",e.beginPath(),e.moveTo(...t),e.lineTo(...o),e.stroke()}const li=(e,t)=>[e*t[0],e*t[1],e*t[2]];function R3(e,t,o){const s=[],n=[[.9,1,.95],[.95,1,.84],[.9,1,.82],[.97,1,.84]][o],i=[11,15,13,14][o];for(let a=0;a<i;a++){const r=(a+t())/i,h=a%2?1:-1,c=Zt*(.97-.72*r),l=Zt/2+(t()-.5)*26,f=Zt*(.19+.27*Math.sin(Math.PI*at(.18+.74*r,0,1)))*(.6+.55*t()),d=h*(1.25-.95*r)+(t()-.5)*.5,u=l+Math.sin(d)*f,m=c-Math.cos(d)*f*.72;L3(e,[Zt/2+(l-Zt/2)*.3,Math.min(Zt-2,c+18)],[tt(l,u,.9),tt(c,m,.9)],o?2.2:2.8);const p=[22,34,26,30][o];for(let g=0;g<p;g++){const y=.12+.88*(g+t())/p,x=tt(l,u,y)+(t()-.5)*15,b=tt(c,m,y)+(t()-.5)*15,v=t(),w=(70+104*v+34*(1-b/Zt))*(t()<.07?1.25:1);s.push([v,x,b,w,d])}}s.sort((a,r)=>a[0]-r[0]);for(const[,a,r,h,c]of s){const l=li(h,n);if(o===0){const f=Math.PI+(t()-.5)*1.15;hs(e,a,r,f,40+30*t(),8+4*t(),(t()-.5)*16,l)}else if(o===1){const f=c+(t()-.5)*2.2,d=22+14*t();for(let u=0;u<7;u++){const m=u/7,p=a+Math.sin(f)*d*m,g=r-Math.cos(f)*d*m;for(const y of[-1,1])hs(e,p,g,f+y*(1.05-.3*m),11*(1-.55*m),3,0,l)}}else if(o===2){const f=c+(t()-.5)*2.4;for(let d=-1;d<=1;d++)hs(e,a,r,f+d*.72,(d?17:23)*(.8+.4*t()),8.5+2*t(),0,li(h*(1-.09*Math.abs(d)),n))}else hs(e,a,r,c+(t()-.5)*3,15+10*t(),10+3*t(),0,l)}}let bn;function B3(){if(!bn){const t=ot(40417),o=Nt?.5:1;bn=De(4*Zt*o,2*Zt*o,s=>{s.scale(o,o);for(let n=0;n<2;n++)for(let i=0;i<4;i++)s.save(),s.translate(i*Zt,n*Zt),s.beginPath(),s.rect(3,3,Zt-6,Zt-6),s.clip(),R3(s,t,i),s.restore()},!1).image}const e=new ea(bn);return e.colorSpace=Kt,e}const Jt=K,Le={gum(e,t){const o=[];for(let n=0;n<11;n++){const i=(n+.6*e())/11,a=tt(.42,.93,i),r=n*2.4+e()*1.1,h=(.3-.17*i)*(.3+.95*e())*t;o.push([Math.cos(r)*h,a+(e()-.5)*.05,Math.sin(r)*h,.058+.05*e(),.06+.04*e()])}return o},dome(e,t,o,s=.5,n=.75){const i=[];for(let r=0;r<7;r++){const h=r*2.4+e()*.9,c=(r+.3+.5*e())/7,l=(1-.55*c*c)*(1-s*.5*e()),f=r<4?4:3;for(let d=0;d<f;d++){const u=(d+1)/f,m=.048+.05*e(),p=h+(e()-.5)*1.3*u,g=(t-m)*l*(.42+.58*u),y=tt(o+.1,.8,c)+.16*u*(.4+.9*e());i.push([Math.cos(p)*g,Math.min(y,1-m*n),Math.sin(p)*g,m*1.25,m*n])}}return i.push([.03*(e()-.5),.9,.03*(e()-.5),.1,.08]),i},thicket(e,t,o=8){const s=[],n=e()*rt;for(let i=0;i<o;i++){const a=i*2.4+e()*1.2,r=t*(.25+.75*Math.sqrt((i+.5)/o))*(.75+.3*Math.cos(a-n)),h=(.5+.45*e())*(1-.45*(r/t)**2);for(let c=.1;c<h;c+=.19)s.push([Math.cos(a)*r*(1-.3*c),c,Math.sin(a)*r*(1-.3*c),t*(.3+.1*e()),.16])}for(let i=0;i<4;i++){const a=e()*rt,r=t*.6*e();s.push([Math.cos(a)*r,.84+.08*e(),Math.sin(a)*r,.1+.05*e(),.1])}return s}};function Re({seed:e,aspect:t,cell:o,tufts:s,bare:n,thick:i,cards:a=20,size:r=1.5,hang:h=0,lean:c=.03,pale:l=1,inner:f=.6,twiggy:d=!1}){const u=ot(e),m={pos:[],uv:[],col:[],idx:[]},p={pos:[],uv:[],col:[],idx:[]},g=s(u),y=(u()-.5)*c*2,x=(u()-.5)*c*2,b=_=>new Jt(y*_*_+Math.sin(7*_)*c*.14,_,x*_*_);function v(_,z,A,D,P,j,T){const L=m.pos.length/3,F=z.clone().sub(_).normalize(),R=new Jt().crossVectors(F,Math.abs(F.y)>.94?new Jt(0,0,1):new Jt(0,1,0)).normalize(),U=new Jt().crossVectors(F,R);for(let B=0;B<=P;B++){const V=rt*B/P,I=R.clone().multiplyScalar(Math.cos(V)).addScaledVector(U,Math.sin(V));for(const[N,q,E]of[[_,A,j],[z,D,T]])m.pos.push(...N.clone().addScaledVector(I,q).toArray()),m.uv.push(B/P,N.y*7),m.col.push(E,E,E);if(B){const N=L+2*B;m.idx.push(N-2,N,N-1,N-1,N,N+1)}}}const w=[-.05,.03,.2,.4,.6,.8,.95].map(_=>[_,i*(_<0?1.7:_<.1?1.15:1)*(1.02-.9*Math.max(0,_))]);for(let _=1;_<w.length;_++){const[z,A]=w[_],[D,P]=w[_-1];v(b(D),b(z),P,A,d?4:7,l*(z>n+.15?.55:.95),l*(z>n?.5:.95))}const S=Math.max(...g.map(([_,,z])=>Math.hypot(_,z)));for(const[_,z,A,D,P]of g){const j=b(z).add(new Jt(_,0,A)),T=Math.hypot(_,A),L=b(Math.max(n*(.9+.4*u()),z-T*(.75+.4*u())-.03)),F=L.clone().lerp(j,.5);F.y-=T*.09,d?v(L,j,i*.42,i*.1,3,l*.6,l*.5):(v(L,F,i*.42,i*.26,4,l*.62,l*.56),v(F,j,i*.26,i*.08,3,l*.56,l*.5));const U=(.64+.5*at(.34+.5*(z-n)/(1-n)+.3*T/Math.max(.01,S),0,1))*(.86+.28*u());for(let B=0;B<a;B++){const V=1-2*(B+.5)/a,I=B*2.39996+u()*.7,N=Math.sqrt(1-V*V),q=new Jt(N*Math.cos(I),V,N*Math.sin(I)),E=.45+.55*Math.sqrt(u()),G=j.clone().add(new Jt(q.x*D*E,q.y*P*E,q.z*D*E)),O=q.clone().multiplyScalar(.9).add(new Jt(0,h?-.1:.55,0)).add(new Jt(u()-.5,u()-.5,u()-.5).multiplyScalar(.9)).normalize();h&&O.set(O.x*.5,1,O.z*.5).normalize();const H=new Jt().crossVectors(O,new Jt(u()-.5,u()-.5,u()-.5)).normalize(),Y=D*r*(.72+.5*u()),Z=p.pos.length/3,nt=Math.floor(0+o),Q=Math.floor(u()*2),ct=u()<.5?-1:1;for(const[st,vt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const ht=G.clone().addScaledVector(H,st*Y*.5).addScaledVector(O,vt*Y*.5);p.pos.push(...ht.toArray()),p.uv.push((nt+.5+st*ct*.49)/4,(Q+.5+vt*.49)/2);const zt=at(.5+.5*(ht.y-j.y)/(P*1.15),0,1),_t=at(ht.distanceTo(j)/(D*1.3),0,1),bt=U*(f+(1-f)*(.72*zt+.28*_t))*1.3;p.col.push(bt,bt,bt)}p.idx.push(Z,Z+1,Z+2,Z,Z+2,Z+3)}}const M=({pos:_,uv:z,col:A,idx:D})=>ut(_,D,A,z),k={aspect:t,wood:M(m),crown:M(p),layered:!0,atlas:2};let C=1;for(let _=1;_<p.pos.length;_+=3)C=Math.min(C,p.pos[_]);return k.foot=C,k}function Be(e){let t=0;for(const s of[e.crown,e.wood]){const n=s.attributes.position;for(let i=0;i<n.count;i++)t=Math.max(t,Math.hypot(n.getX(i),n.getZ(i)))}const o=Math.min(1,e.aspect*.49/t);if(o<1)for(const s of[e.crown,e.wood])s.scale(o,1,o),s.computeBoundingSphere();return e}let yn;function U3(e){return yn||(yn={4:Be(Re({seed:411,aspect:1.18,cell:1,bare:.27,thick:.013,cards:13,size:1.5,lean:.07,tufts:t=>Le.dome(t,.53,.27,.9,.6)})),6:Be(Re({seed:6023,aspect:.95,cell:2,bare:.24,thick:.0125,cards:13,size:1.5,tufts:t=>Le.dome(t,.42,.22,.5)})),11:Be(Re({seed:1107,aspect:1.25,cell:3,bare:.1,thick:.012,cards:13,size:1.5,lean:.05,tufts:t=>Le.dome(t,.53,.07,.8)})),12:Be(Re({seed:1213,aspect:.66,cell:1,bare:.27,thick:.0115,cards:13,size:1.5,tufts:t=>Le.dome(t,.34,.25,.8,.8)})),[da]:Be(Re({seed:811,aspect:.66,cell:0,bare:.38,thick:.0095,cards:13,size:1.8,hang:1,lean:.04,pale:1.9,inner:.42,tufts:t=>Le.gum(t,1)})),[ua]:Be(Re({seed:1021,aspect:.56,cell:0,bare:.34,thick:.0085,cards:13,size:1.7,hang:1,lean:.025,pale:1.8,inner:.42,tufts:t=>Le.gum(t,.8)})),[xn]:Be(Re({seed:719,aspect:e[xn].aspect,cell:3,bare:.04,thick:.01,cards:12,size:1.15,inner:.5,twiggy:!0,tufts:t=>Le.thicket(t,e[xn].aspect*.4)})),[vn]:Be(Re({seed:1423,aspect:e[vn].aspect,cell:2,bare:.04,thick:.01,cards:12,size:1.15,inner:.5,twiggy:!0,tufts:t=>Le.thicket(t,e[vn].aspect*.4,9)}))}),e.map((t,o)=>yn[o]||t)}function I3(e){const t=[-.12,.2,.6,1.075],o=[.12,.12,.12,.12];for(const s of[e.crown,e.wood]){const n=s.attributes.position;for(let i=0;i<n.count;i++){const a=n.getY(i),r=Math.hypot(n.getX(i),n.getZ(i))/e.aspect*2+.05;for(let h=0;h<3;h++)a>=t[h]-.02&&a<=t[h+1]+.02&&(o[h]=Math.max(o[h],Math.min(1,r)),o[h+1]=Math.max(o[h+1],Math.min(1,r)))}}return new Wt(...o)}function Ir(e,t,o,s,n){return e<3?o<.25+.5*s?Ur:e:(e===4||e===6||e===12)&&!n&&t>11&&o<.2+.7*s?o*7%1<.5?da:ua:e}const V3=[[22,62,87,49],[26,60,88,47],[22,61,89,70],[42,94,82,44],[18,28,100,77],[18,89,79,34],[18,67,99,69],[63,82,91,91],[18,100,68,30],[61,96,65,24],[18,88,88,37],[18,80,96,58],[18,81,93,74],[20,20,100,75],[45,77,73,73],[61,83,81,72]];function qs(e){if(!e)return new Ft(1,1.42).translate(0,.577,0);const t=new Ft(1,1.42,1,3),o=[1.075,.6,.2,-.12],s=t.attributes.position;for(let n=0;n<s.count;n++)s.setY(n,o[n>>1]);return t}const fi=V3.map(e=>new Wt(...e).multiplyScalar(.01));function E3(e,t,o){o&&(e.uniforms.crownWidths={value:t.models?fi.map((n,i)=>t.models[i]?.atlas===2?I3(t.models[i]):n):fi});const s=o?`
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
    `)}function q3(e){const t=ot(845809),o=[],s=368,{route:n}=e.survey,i=[];if(n){const a=1100+s*.71,[r,h,c,l]=n.bounds.map(f=>Math.floor(f/s));for(let f=r-4;f<=h+4;f++)for(let d=c-4;d<=l+4;d++)n.distance((f+.5)*s,(d+.5)*s)<a&&i.push([f,d])}else for(let a=-4;a<4;a++)for(let r=-11;r<4;r++)i.push([a,r]);for(const[a,r]of i){const h=[],c=a*s,l=r*s,f=41,d=s/f;for(let u=0;u<f;u++)for(let m=0;m<f;m++){const p=c+(m+t())*d,g=l+(u+t())*d,y=n?n.distance(p,g):Math.hypot(p,Math.max(0,g,-g-2600));if(y>(n?1100:1530)||n&&y<250||e.survey.green&&!e.survey.green(p,g))continue;const x=Vi(e.survey,p,g),b=W(.014*p,.017*g),v=$(.3,.86,x+.26*b),w=$(.65,.89,b)*(.27+.6*W(.061*p,.056*g));if(t()>(e.survey.cover?x>.5?.92:.012:v+w))continue;const S=!n&&y<309?e.nearest(p,g).d:y;if(S<127||t()>(n?$(245,300,S):$(127,203,S)))continue;const M=(8.6+7.61*b+6*x+7*t())*(.78+.22*v),k=J(e.andes?b>.55?6257214:4941112:b>.58?6055996:5661004,.51+.57*t()),C=e.trees?.length>=14,_=e.andes?t()<.5?4:t()<.6?6:0:C&&t()<.72?t()<.533?8:t()<.68?9:10:t()<.48?0:t()<.67?1:2,z=e.ground(p,g)-.35,A=M*((C?1.03:1.17)+.54*t());e.survey.hills&&Bi(e.survey.hills,p,g,z+M)||h.push({x:p,y:z,z:g,h:M,pigment:k,width:A,kind:_,a:t()})}h.length&&o.push(h)}return o}function N3(e,t,o){const s=new Mt;for(const n of q3(e)){const i=qs(e.trees?.length>=14),a=new ao(new Float32Array(n.length*2),2);i.setAttribute("cell",a);const r=new Ht(i,o,n.length);for(let h=0;h<n.length;h++){const c=n[h],l=e.native?Ir(c.kind,c.h,c.a*7.3%1,W(c.x*.019,c.z*.023)):c.kind,f=c.width*t[l].aspect;a.setXY(h,l%2*4+Math.floor(c.a*4),Math.floor(l/2)),s.set(f,0,.039*c.h,c.x,0,c.h,0,c.y,0,0,0,c.z,0,0,0,1),r.setMatrixAt(h,s),r.setColorAt(h,c.pigment)}r.computeBoundingSphere(),r.layers.enable(gt),r.name="Mărișel • distant spruce",r.renderOrder=-9,r.userData.visor=800,e.put(r,1410,!0)}}function O3(e){const t=[[.42,.82,.59],[2.67,1,.48],[4.4,.74,.72]];let o=0,s=1;function n(r,h){const c=[],l=[],f=[],d=[],{position:u,color:m,uv:p}=r.attributes;for(const[g,y,x]of t){const b=c.length/3,v=Math.cos(g),w=Math.sin(g);for(let S=0;S<u.count;S++){const M=u.getX(S),k=u.getY(S),C=u.getZ(S),z=x*(1-(1-k)**3)+M*1.12,A=C*1.28+.09*k*k,D=v*z-w*A,P=w*z+v*A,j=y*k*(.36+.64*k)-.01;o=Math.max(o,Math.hypot(D,P)),h&&(s=Math.min(s,j)),c.push(D,j,P);const T=.58+.52*$(.06,.84,j);l.push(m.getX(S)*T,m.getY(S)*T,m.getZ(S)*T),f.push(p.getX(S),p.getY(S))}for(const S of r.index.array)d.push(b+S)}return ut(c,d,l,f)}const i=n(e.wood,!1),a=n(e.crown,!0);return{wood:i,crown:a,aspect:2.08*o,foot:s,layered:!0,atlas:e.atlas}}function W3(e,t,o){const s=ot(1367),{track:n,ground:i}=e,a=n.width*.5,r=(h,c,l,f,d)=>{const u=X(c,l*f,0,(s()-.5)*7.89),{x:m,z:p}=u;if(n.gallery&&h>n.gallery[0]-4&&h<n.gallery[1]+4&&l<14||h<26&&l<a+5.23||h>n.length-14&&l<a+6.46||e.cascade?.clear(m,p,3.8))return;const g=i(m,p),y=Math.hypot(i(m+1.1,p)-g,i(m,p+1.1)-g)/1.1;if(y>1.16)return;const x=W(p*.028+3*m*.004,g*.01),b=W(m*.068,p*.077)*.6+.4*W(m*.026,p*.019),v=W(m*.18,p*.213),w=b+.21*v-.25*y+.081*s(),S=n.startAltitude+g,M=1-$(1671,1789,S+52*(x-.51));if(d&&M<.23)return;if(l>13&&x>.41&&M>.12&&s()<M**.76&&w>.225){const P=1.28+M*(3.74+12.81*s());if(!o(m,p,.67+.097*P))return;const j=P<4.2?9:s()<.46?3:s()<.78?10:s()<.45?13:1,T=J(b>.57?5728074:5530714,.76+.62*s());t(u,j,P,P*(.78+.49*s()),T);return}if(d||w<.47||l>71||s()>1-$(1911,2070,S))return;const C=.47+(.49+1.91*(w-.47))*(.47+1.11*s()),_=C*(.41+.34*s());if(!o(m,p,.46+.11*_))return;const z=s()<.61,A=z?15:s()<.51?7:14,D=z?v>.43?4742201:6057543:v>.66?8938802:8557378;t(u,A,_,C*(.71+.39*s()),J(D,(.81+.55*s())*(z?1.32:1.04)))};for(let h=-53;h<n.length+95;h+=3.27){const c=n.sample(h);for(const l of[-1,1])for(let f=0;f<9;f++){const d=a+1.89+64*s()**1.95;r(h,c,d,l,!1)}if(h<1087)for(let l=0;l<15;l++)r(h,c,66+168*s(),Zo(h),!0)}}const No=K,oo=48,G3={4:.32,6:.26,12:.31},$3=(e,t)=>Math.floor(e/oo)*65536+Math.floor(t/oo),po=.8,Vr=.064,Er=.32,qr=.59,Y3=e=>at(e*Vr+Er,qr,1),hi=`clamp(h*${Vr}+${Er},${qr},1.)`,Ns=128;function X3(e,t,o,s,n,i){const a=new ro,r=new Zi(-4,4,o.height/(o.width*.25),0,.1,8);r.position.z=3;const h=new se({map:n,vertexColors:!0,side:it,alphaTest:.32,toneMapped:!1}),c=i.map(m=>new se({map:m,vertexColors:!0,side:it,alphaTest:.48,toneMapped:!1})),l=new se({map:s,vertexColors:!0,side:it,toneMapped:!1});for(const[m,p]of t.entries())if(p)for(let g=0;g<4;g++){const y=new Xt;y.position.set(-3.5+m%2*4+g,Math.floor(m/2)+.094,0),y.scale.set(1/p.aspect,1/1.42,1);for(const[x,b]of[[p.wood,l],[p.crown,p.layered?c[p.atlas]:h]]){const v=new et(x,b);v.rotation.y=g*rt/4,y.add(v)}a.add(y)}const f=e.getRenderTarget(),d=e.getClearColor(new ft),u=e.getClearAlpha();try{e.setRenderTarget(o),e.setClearColor(0,0),e.clear(),e.render(a,r)}finally{e.setRenderTarget(f),e.setClearColor(d,u),h.dispose(),l.dispose();for(const m of c)m.dispose()}}function H3(e,t,o,s,n,i){const a=!!e.andes,r=new xt({map:o,side:it,vertexColors:!0,transparent:!0,forceSinglePass:!0}),h=new xt({map:s,vertexColors:!0,transparent:!0}),c=new se({map:t.texture,side:it,transparent:!0,forceSinglePass:!0,depthWrite:a,alphaTest:.31}),l=new va({map:t.texture,side:it,transparent:!0,forceSinglePass:!0,colorWrite:!1,alphaTest:.31}),f=new va({depthPacking:b2,map:t.texture,side:it,alphaTest:.31}),d=g=>E3(g,t,e.trees?.length>=14);f.onBeforeCompile=d,l.onBeforeCompile=g=>{d(g),Object.assign(g.uniforms,i),g.vertexShader=`
      uniform int overlapCount;
      uniform vec3 eye;
      uniform float threshold,forestRange;
      varying float strength;
    `+g.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float reach=distance(instanceMatrix[3].xz,eye.xz);
      float h=instanceMatrix[1].y;
      float zone=threshold*${hi};
      // Solid cards have already written their own depth.
      if(${a}||gl_InstanceID>=overlapCount||reach<.69*zone){
        gl_Position=vec4(0.,0.,2.,1.);
        return;
      }
      int species=int(cell.y)*2+(int(cell.x)/4);
      float limit=(species==7||species>=14)?${Ns.toFixed(1)}:forestRange;
      strength=smoothstep(.57*zone,.9226*zone,reach)*(1.-smoothstep(.79*limit,limit,reach));
    `),g.fragmentShader=`varying float strength;
`+g.fragmentShader.replace("#include <alphatest_fragment>",`
        diffuseColor.a*=strength;
        #include <alphatest_fragment>
      `)};function u(g,y,x,b=!1){const v=b?"gl_InstanceID<overlapCount":y?"lod<=0.":"lod>=1.";y&&(d(g),g.vertexShader=`varying vec4 support;
`+g.vertexShader.replace("vMapUv=(vec2(card.x",`
          // The stem is often narrower than the last mip's coverage.
          float scaleX=instanceMatrix[0].x;
          support.xyz=vec3(card.x*scaleX,card.y,instanceMatrix[1].y);
          vMapUv=(vec2(card.x`),g.fragmentShader=`varying vec4 support;
`+g.fragmentShader),Object.assign(g.uniforms,i);const w=`
      varying float lod;
      ${b?"uniform int overlapCount;":""}
      uniform vec3 eye;
      uniform float threshold;
      uniform float forestRange;
      uniform float windTime;
      uniform vec3 skyFill;
      uniform vec3 canopySun;
      uniform float sunStrength;
    `,S=x?`
      float wind=windTime+dot(instanceMatrix[3].xz,vec2(.43,.64));
      float gust=sin(wind)*.005+sin(wind*2.7+position.z*19.)*.0015;
      transformed.x+=gust*position.y*position.y;
      transformed.z+=gust*.58*position.y;
    `:"",k=x||y?`
      ${y?`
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
        float h=${y?"instanceMatrix[1].y":"length(instanceMatrix[1].xyz)"};
        float zone=threshold*${hi};
        lod=clamp((reach/zone-.57)/.43,0.,1.);
        // A tree's whole batch entry shares a root and height. Collapse
        // the unused representation before rasterising it. A zero-weight
        // card can cover most of the view as we pass under a large spruce.
        // Depth and reflection cameras still need their own silhouettes.
        if(${v}){
          gl_Position=vec4(0.,0.,2.,1.);
          return;
        }
        ${y?`
          int species=int(cell.y)*2+(int(cell.x)/4);
          float limit=(species==7||species>=14)?${Ns.toFixed(1)}:forestRange;
          // Keep the coverage independent from the near/detail transition.
          support.w=1.-smoothstep(limit*.79,limit,reach);
          ${a?`
            // Opaque crowns cannot fade out, and a dissolve shows its dots
            // against the sky. They rise out of the hillside instead.
            transformed.y*=support.w;
            if(support.w<.02){
              gl_Position=vec4(0.,0.,2.,1.);
              return;
            }
          `:""}
        `:""}
        ${S}
        ${k}
      `),g.fragmentShader=`varying float lod; uniform float clearDepth;
`+g.fragmentShader.replace("#include <alphatest_fragment>",`
        // Blend the fringe, retaining depth writes for the rest. A fixed
        // screen-door pattern shimmers as the car passes each tree line.
        ${y?"diffuseColor.rgb/=max(.19,diffuseColor.a);":""}
        float foliage=smoothstep(${y?".116,.697":".194,.71"},diffuseColor.a);
        float contribution=${y?"smoothstep(.0,.82,lod)*support.w":"1.-smoothstep(.18,1.,lod)"};
        ${y?`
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
        ${a?`
          // Dense mixed stands overlap in every order. A blended edge that
          // writes depth would show the sky in place of the tree behind it.
          // Cut the leaves out, and dissolve the two representations through
          // complementary pixels. Temporal antialiasing smooths the pattern.
          float pattern=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
          float swap=smoothstep(.45,.95,lod);
          if(foliage<${y?".42":".5"}||${y?"pattern>=swap":"pattern<swap"})discard;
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
          float block=(1.-getShadowMask())*(1.-lod)*(.16+.48*sunStrength)${a?"*.6":""};
          outgoingLight=diffuseColor.rgb*(1.-block*vec3(1.09,1.,.87));
          #include <opaque_fragment>
        `)),y||dt(g,e,x?.93:1.04),(x||y)&&Cs(g,e)}h.onBeforeCompile=g=>u(g,!1,!1),r.onBeforeCompile=g=>u(g,!1,!0);const m=n.map(g=>{const y=r.clone();return y.map=g,y.onBeforeCompile=r.onBeforeCompile,y.customProgramCacheKey=()=>"canopy-sway"+a,y});c.onBeforeCompile=g=>u(g,!0,!1);const p=c.clone();return p.depthWrite=!0,p.onBeforeCompile=g=>u(g,!0,!1,!0),p.customProgramCacheKey=()=>"canopy-depth-colour-"+a+t.height,h.customProgramCacheKey=()=>"conifer-wood"+a,r.customProgramCacheKey=()=>"canopy-sway"+a,c.customProgramCacheKey=()=>"canopy-distance-"+a+t.height,f.customProgramCacheKey=()=>"canopy-shadow-"+t.height,l.customProgramCacheKey=()=>"canopy-depth-"+a+t.height,{crown:r,layers:m,trunk:h,far:c,outer:p,depth:f,silhouette:l}}function K3(e){const{forest:t,alpine:o,track:s,gorge:n,steppe:i}=e,a=ot(579+s.length),r=new Map,h=new Map,c=e.trees?.length>=14,l=s.width*.5,f=!!s.land,d=s.land==="septima",u=(x,b)=>Math.floor(x/3)*65536+Math.floor(b/3);function m(x,b,v){const w=u(x,b);for(let S=-1;S<=1;S++)for(let M=-1;M<=1;M++){const k=h.get(w+65536*S+M);if(k&&k.some(C=>(x-C.x)**2+(b-C.z)**2<v**2))return!1}return h.has(w)||h.set(w,[]),h.get(w).push({x,z:b}),!0}function p(x,b,v,w,S){const{x:M,z:k}=x;if(i&&e.bales?.some(N=>(N.x-M)**2+(N.z-k)**2<(v>4?9:2.27))||e.cascade?.clear(M,k,1.86)||e.hamlet?.clear(M,k,v>4?1.67:.7)||s.clearView?.(M,k)||e.creek?.clear(M,k)||e.plots?.clear(M,k,.81))return;for(const N of e.sightLines){const q=N.heading,E=M-N.x,G=k-N.z,O=E*Math.sin(q)-G*Math.cos(q);if(O>1.3||O<-11)continue;const H=E*Math.cos(q)+G*Math.sin(q);if(Math.abs(H)<N.width*.5+Math.min(1.7,w*.53))return}const C=(x.perch??e.ground(M,k))-(n?Math.min(.54,.048+.025*v):.014),_=x.r??a,z=rt*_(),A=(_()-.47)*(To(b)?.087:.19);let D=w*(.79+.41*_());const P=(.73+.54*_())*(b===7?1.18:1);if(x.gone)return;const j=e.nearest(M,k);if(e.hamlet&&(n5(M,k,j,v)||e.hamlet.rails?.clear(M,k,v>4?1.38:.48)))return;if(i){if(ml(j.s,j.lateral)||e.vines?.inside(M,k,v>4?2.45:.73))return;if(v>4){const{s:N,lateral:q}=j,E=N<730?-7.04:N>837&&N<1510||N>2490?7.04:0;if(E&&Math.abs(q-E)<5.4)return}}if(e.control&&e.control.extent(j)<(v>4?1.52:.26))return;if(n&&x.perch===void 0){if(j.s>317&&j.s<414&&j.d<10)return;if(j.s>1070&&j.s<2900){const N=j.s<1958==j.lateral>0;if(j.d<(N?9.32:6.25))return}}const T=b===7||b===14?1.06:v<6?1.58:2.17,L=x.surveyed&&v>4&&j.d<l+T+.4&&j.d>l+.75&&e.survey.green(M,k);if(j.d<l+T&&!s.layby&&!L)return;L&&(f||(v=Math.max(v,8.2)),!To(b)&&!f&&(b=4)),d&&x.surveyed&&v>1.9&&v<7&&j.d<l+22&&!To(b)&&(v+=2.8);const F=d&&v<15&&b>3;if(f&&x.surveyed&&v>4&&(b<8||d&&b===12)&&j.d<l+14){b=b%2||v<9?12:6;const N=v*(F?1.2:.85);w=Math.max(w,N),D=Math.max(D,N)}e.andes&&e.survey&&x.surveyed&&b===11&&j.d<l+6&&(b=6);const R=b===15?e.pine:e.trees?.[b];if(R&&!s.layby){if(e.plots&&v>2)for(const E of e.plots.sites){if(E.kind!=="cabin"||Math.abs(E.s-j.s)>43)continue;const G=M-E.x,O=k-E.z,H=E.y+8.81-C;if(H<R.foot*v||C+v<E.y)continue;const Y=Math.abs(G*E.u+O*E.v)-6.21,Z=Math.abs(G*E.v-O*E.u)-5.29,nt=Math.hypot(Math.max(0,Y),Math.max(0,Z))-.22-Math.abs(A)*Math.min(H,v),Q=Math.min(1,nt/(Math.max(w,D)*R.aspect*.5));if(Q<.38)return;w*=Q,D*=Q}const N=j.y-C+3.68,q=e.andes&&e.survey&&x.surveyed&&(!L||f)&&v>(f?4:5)&&!To(b)?G3[b]:0;if(q&&N/q<16&&j.d<l+12){v=Math.max(v,N/q),f&&(w=Math.max(w,v*(F?1.12:.8)),D=Math.max(D,v*(F?1.02:.72)));const E=at((j.d-l+2.4)/(Math.max(w,D)*R.aspect*.5),f?.8:.5,1);w*=E,D*=E}else if(Math.min(R.foot,.178)*v<N){const E=j.d-l-.26-Math.abs(A)*at(N,0,v),G=Math.max(w,D)*R.aspect*.5,O=Math.min(1,E/G);if(O<.42&&!L)return;w*=L?Math.max(.95,O):O,D*=L?Math.max(.95,O):O,R.foot<.141&&(v*=Math.sqrt(O))}}const U=$3(M,k);r.has(U)||r.set(U,[]);const B=b===4||b===12,V=J(To(b)?15390924:B?16775668:16375749,P*(B?1.7:1.04));b!==7&&b<14&&x.perch===void 0&&v>2.65&&j.d<100&&e.course?.post({x:M,y:C,z:k},at(.013*v,.062,.36),v*.81,"tree");const I=x.screen?Ur:x.gum&&e.native?Math.abs(M*7.31)%1<.5?da:ua:e.native?Ir(b,v,(Math.sin(M*12.9898+k*78.233)*43758.5453%1+1)%1,W(M*.019,k*.023),d&&j.d<l+24||j.d<l+9):b;if(e.native&&x.gum)w=D=v*(.4+.1*(Math.abs(k*3.17)%1))/(R?.aspect??1);else if(e.native&&v>6&&!e.plots){const N=(R?.aspect??1)*.9,q=j.d-l-3.5,E=Math.min(v*(I===b?.62:.5),2*q)/N;w=Math.max(w,E*(I===b?1:.9)),D=Math.max(D,E*(I===b?.9:1))}e.native&&S.multiplyScalar(e.survey.cover&&!d&&!s.grazed?v>3?1.42:1.15:v>3?d?.86:s.grazed?.76:1.08:s.grazed||d?.88:1.12),r.get(U).push({x:M,y:C,z:k,kind:b,look:I,h:v,width:w,depth:D,lean:A,a:z,pigment:S,trunk:V})}const g=o?140:t?99:186;function y(x){if(s.layby||x>=0&&x<=s.length)return s.sample(x);const b=s.sample(at(x,0,s.length)),v=x-b.s;return b.x+=Math.sin(b.heading)*v,b.z-=Math.cos(b.heading)*v,b}if(e.andes&&e.survey)$0(e,p,a,W);else if(!o)for(let x=-133;x<s.length+163;x+=1.83){const b=y(x);for(const v of[-1,1]){const w=t?16:n?13:i?2:7;for(let S=0;S<w;S++){const M=(S+a())/w,k=l+(t?2.16:4)+M*g,C=X(b,k*v,0,(a()-.5)*(7+M*21)),{x:_,z}=C,A=W(.016*_,.018*z),D=W(.064*_,.052*z),P=W(x*.009+v*4,5.23+M);if(t){const I=(.32+.36*D+.47*A)*(.68+.46*P);if(a()>I||P<.235&&k<26)continue}else{const I=e.survey?Vi(e.survey,_,z):0;if(i&&(W(.009*_,.025*z)<.65||D<.63||e.ground(_,z)<e.waterLevel+1.4))continue;const N=at(2.66*A+.66*D-1.19)*(.56+.63*M);if(a()>Math.min(1,.84*N+.89*I+(n?.23:0)))continue}if(e.buildings.some(I=>(C.x-I.x)**2+(C.z-I.z)**2<(I.r+1.6)**2)||(k<34||k>52&&Math.abs(b.curvature)>.017)&&(x<0||x>s.length?Math.hypot(k,Math.max(0,-100-x,x-s.length-110)):e.nearest(_,z).d)<l+(t?2.21:n?2.56:4.71)||!m(_,z,t?2.41:n?3.58:4.12))continue;if(c&&!s.layby){const I=!t&&M<.23,N=W(_*.021+.36,z*.018),q=I&&e.hamlet?.near(_,z),E=i?0:n?.62+.48*A-.34*(1-M):t?.588+.41*D-.254*P-.105*(1-M):q?.11:I?.25+.33*D:.54+.34*A,G=a(),O=a(),H=G<E,Y=H?O<.19?0:O<.33?1:O<.42?2:O<.52?3:O<.723?8:O<.914?9:O<.986?10:13:O<.116?4:O<(q?.41:.636)?6:O<(q?.87:.76)?11:12,Z=at(.48*a()+.32*N+.18*D+.07*A),nt=(t?12.4:n?10.3:7.8)+(t?17:15.8)*Z,Q=H?Y===3?3.2+Z*10:Y===9?nt*(.41+.56*a()):nt:Y===11?3.3+6.6*Z:(q?4.7:6.4)+(t?13:10.73)*Z,ct=Q*(H?.79+.47*a():Y===4?.94+.62*a():.77+.434*a()),st=.61*W(_*.031,z*.037)+.39*a(),vt=(.668+.714*a())*(t?H?.88:1.37:H?.956:1.29),ht=H?Y===13?9070397:st>.62?6977098:st>.43?6123855:5466461:n?st>.78?12041561:st>.59?9479746:st>.395?7705665:5732408:i?st>.7?12696945:st>.53?10789974:9016392:t?st>.72?13258258:st>.535?14128935:st>.41?11903794:7768643:st>.78?11825191:st>.59?12031808:st>.395?9605952:6651975;p(C,Y,Q,ct,J(ht,vt));continue}const j=t?a()<.76+.47*D-.13*P:a()<at(D*1.35-.48),T=j?a()<.16?3:a()<(s.layby?.46:.29)?2:a()<.46?1:0:a()>.32?4:6,L=at(.39*a()+.46*A+.23*D),F=j?T===3?4+L*10:10.8+20*L:t?5+L*13:4+L*12.4,R=F*(j?.79+.47*a():t?.71+.53*a():.88+.77*a()),U=.59*W(_*.031,z*.037)+.41*a(),B=(.63+.59*a())*(t?1:j?.86:1.09),V=j?J(D>.47?6519656:6912081,B):J(U>.77?11825704:U>.57?12359222:U>.4?10263362:7899204,B);p(C,T,F,R,V)}}}if(!e.andes)for(let x=-48;x<s.length+70;x+=o?3.5:1.24){const b=y(x);for(const v of[-1,1]){const w=W(.065*x+v*42,.31);if(a()>(o?.52:t?1.25:n?1.49:i?.245:.84)*w)continue;const S=1+Math.floor(a()*(t?4:n?3:2));for(let M=0;M<S;M++){const k=l+1.41+a()**1.21*(t?9:o?6:8),C=X(b,k*v,0,(a()-.5)*5.7);if((x<10&&x>-10||x>s.length-8&&x<s.length+5)&&k<l+5.9||v>0&&x>33&&x<71&&k<l+4.4||e.buildings.some(F=>(C.x-F.x)**2+(C.z-F.z)**2<(F.r+.6)**2))continue;const _=!o&&a()<(t?.38:n?.31:i?0:.095)&&k>l+3,z=o?.22+.74*a():_?1.29+a()*5.28:.67+3.1*w*a(),A=z*(_?1.42:.93+.69*a()),D=W(C.x*.07,C.z*.07)*.74+.26*a(),P=n?D>.73?10333769:D>.58?8757301:D>.29?6982194:5339187:t&&!s.layby?D>.71?14177815:D>.584?14980916:D>.455?11118385:D>.32?9675338:6521907:D>.77?13668657:D>.61?12627266:D>.37?9871938:7702321,j=c&&W(C.x*1.05,C.z*1.73)>.57?14:7,T=o||!c?1.44:_?1.01:j===14?1.32:t?.798:.602,L=J(_?7702880:o?8618838:P,(.78+.74*a())*T);p(C,_?z<2.8?5:3:j,z,A,L)}}}if(n){const x=(v,w,S,M)=>{const k=M?1.16+4.4*a()**1.4:6.4+12.3*a(),C=a()<(M?.19:S>.74?.87:.42),_=C?M?3:a()<.46?1:8:M?a()<.28?14:7:a()<.43?6:11;m(v,w,M?1.64:3.26)&&p({x:v,z:w},_,k,k*(C?.67+.44*a():.84+.73*a()),J(C?5400648:M?a()<.5?7505977:9219387:8363592,.66+.74*a()))};let b=0;for(const v of e.creek.rows){if(b++%2)continue;const w=W(v.length*.044,.51);for(const S of[-1,1]){if(a()>.3+.77*w)continue;const M=S*(v.radius+.44+a()**1.84*8.46);x(v.x+M*v.dx,v.z+M*v.dz,w,Math.abs(M)<v.radius+2.25||a()<.38)}}for(let v=68;v<s.length-50;v+=1.17){const w=s.sample(v);for(const S of[-1,1]){if(v>1050&&v<2900&&S===(v<1958?1:-1))continue;const M=l+1.87+a()**1.23*19.76,k=X(w,M*S),C=e.ground(k.x,k.z),_=Math.hypot(e.ground(k.x+1,k.z)-C,e.ground(k.x,k.z+1)-C);_<2.1&&W(v*.045,M*.16)>.23&&x(k.x,k.z,_,M<7.2||a()<.51)}}}if(i&&c){const x=ot(289512);for(const b of e.buildings){const{s:v,lateral:w}=e.nearest(b.x,b.z),S=s.sample(v),M=Math.sign(w),k=Math.abs(w),C=4.26+x(),_=x()<.54?6:11;for(let z=0;z<5;z++)for(let A=-3;A<=3;A++){if(z<2&&Math.abs(A)<2||x()<.27)continue;const D=k+(z-.6)*C+(x()-.5)*1.25,P=X(S,D*M,0,A*C+x()*1.7),{x:j,z:T}=P;if(e.nearest(j,T).d<9.56||e.ground(j,T)<e.waterLevel+1.3||e.buildings.some(R=>(j-R.x)**2+(T-R.z)**2<(R.r+1.9)**2)||!m(j,T,3.38))continue;const L=3.81+x()*2.57+(z===4?2:0),F=x()<.14?12:_;p(P,F,L,L*(.92+.48*x()),J(F===12?9019472:x()<.57?6847026:9545280,.83+x()*.52))}}}for(const x of e.ledges||[])m(x.x,x.z,2.4)&&p({x:x.x,z:x.z,perch:x.y},a()>.5?9:1,x.h,x.h*(.62+.23*a()),J(5467717,.7+.81*a()));if(o&&c&&W3(e,p,m),t&&c&&!s.layby){const x=s.sample(s.length);for(let b=0;b<1480;b++){const v=s.length+112+a()*99,w=(a()-.5)*122,S=X(x,w,0,v-s.length);if(!m(S.x,S.z,2.4))continue;const M=16+14*W(.089*w,.047*v)+a()*11,k=a()<.39?8:a()<.28?10:a()<.7?1:0;p(S,k,M,M*(.46+.38*a()),J(6453084,.46+.32*a()))}}if(s.layby){for(let x=0;x<305;x++){const b=4.26+Math.pow(a(),1.38)*27,v=.31+a()*39-2*b*.26;if(e.nearest(b,v).d<l+1.18||!m(b,v,1.35))continue;const w=12+15*a(),S=Math.floor(3*a());p({x:b,z:v},S,w,w*(.78+a()*.45),J(6845520,.78+.53*a()))}for(let x=0;x<89;x++){const b=4.54+Math.pow(a(),1.32)*9.2,v=-2+15.2*a();if(e.nearest(b,v).d<l+.97||!m(b,v,.78))continue;const w=.55+2.86*a()**1.7,S=a()<.24,M=S?6714958:a()<.31?13010995:a()<.52?12233805:8491827;p({x:b,z:v},S?5:c?14:7,w,w*(1.12+.55*a()),J(M,.81+1.39*a()))}}return r}function Z3(e){let t=0;for(const o of e.values())t+=o.length;return Math.max(1,t)}function Q3(e){e.native=!!e.andes&&!!e.survey&&e.trees?.length>=14&&!qe(e),e.alpine&&e.trees?.[9]&&(e.pine=O3(e.trees[9]));const t=K3(e),o=e.pine?[1,3,7,9,10,13]:[7];let s=Array.from({length:Math.max(e.trees?.length||0,8)},(n,i)=>e.alpine&&!o.includes(i)?null:e.trees?.[i]??ga(i));if(e.trees?.length===14&&s.push(ga(7)),e.pine&&s.push(e.pine),e.andes)for(const n of[7,14])s[n]&&(s[n]=m1(s[n]));return e.native&&(s=U3(s)),e.woodland={beds:t,models:s,cell:oo},e.woodland}const di=yo?320:160;function J3(e){const t=new Map;for(const o of e.values())for(const s of o){const n=s.kind===7||s.kind>=14,i=Math.floor(s.x/di)+" "+Math.floor(s.z/di)+(n?" shrub":"");let a=t.get(i);a||t.set(i,a={shrub:n,trees:[]}),a.trees.push(s)}return[...t.values()]}function tf(e,t,o,s){const n=qs(e.trees?.length>=14),i=new Mt;return J3(t).map(({shrub:a,trees:r})=>{const h=new It;h.setIndex(n.index);for(const[m,p]of Object.entries(n.attributes))h.setAttribute(m,p);const c=new ao(new Float32Array(r.length*2),2);h.setAttribute("cell",c);const l=new Ht(h,s.far,r.length),f=new Ae,d=new No;let u=0;return r.forEach((m,p)=>{const g=m.width*o[m.look].aspect,y=-Math.sin(m.lean)*m.h;i.set(g,0,y*Math.cos(m.a),m.x,0,m.h,0,m.y,0,0,-y*Math.sin(m.a),m.z,0,0,0,1),l.setMatrixAt(p,i),l.setColorAt(p,m.pigment),c.setXY(p,m.look%2*4+Math.round(4*m.a/rt)%4,Math.floor(m.look/2)),u=Math.max(u,g+Math.abs(y)+.42*m.h),f.expandByPoint(d.set(m.x,m.y,m.z)).expandByPoint(d.set(m.x,m.y+m.h,m.z))}),l.boundingSphere=f.expandByScalar(u).getBoundingSphere(new ts),l.matrixAutoUpdate=!1,l.layers.enable(gt),l.castShadow=!0,l.customDepthMaterial=s.depth,l.name="Stand of trees",e.group.add(l),{o:l,shrub:a}})}function ef(e){const{beds:t,models:o}=Q3(e);e.canopy=u1(e,t);const s=e.texture("/ground/fir_tree_01_bark_diff.webp"),n=[];e.trees&&n.push(e.texture("/ground/canopy.webp")),e.trees?.length>6&&n.push(e.texture("/ground/stand.webp")),e.native&&n.push(B3());for(const P of n)P.anisotropy=1;const i=p1(),a=e.alpine?160:Nt?128:256,r=new _e(8*a,(o.length>8?16:8)*a,{minFilter:be,magFilter:Gt,generateMipmaps:!0,colorSpace:Kt,depthBuffer:!0});e.native&&(r.models=o);const h={overlapCount:{value:0},clearDepth:{value:0},eye:{value:new No},threshold:{value:40},windTime:{value:0},forestRange:{value:1270},skyFill:{value:new ft(1,1,1).multiplyScalar(e.climate.leaf)},canopySun:{value:new No(...Gs(e.track)).normalize()},sunStrength:{value:Math.min(1,e.climate.sun*.24)}},c=H3(e,r,i,s,n,h),l=e.survey&&!e.alpine;if(l&&!e.steppe){const P=c.far.clone();P.depthWrite=!0,P.onBeforeCompile=c.far.onBeforeCompile,P.customProgramCacheKey=c.far.customProgramCacheKey,N3(e,o,P)}e.prepareWoodland=P=>X3(P,o,r,s,i,n),e.disposeWoodland=()=>{r.dispose(),c.depth.dispose(),e.canopy?.map.dispose()};const f=[];function d(P,j,T){const L=new Ht(P,j,T);return L.count=0,L.frustumCulled=!1,L.matrixAutoUpdate=!1,L.instanceMatrix.setUsage(ne),L.instanceColor=new ao(new Float32Array(3*T),3),L.instanceColor.setUsage(ne),L.boundingSphere=new ts(new No,1),f.push(L),e.group.add(L),L}const u=o.map((P,j)=>{if(!P)return;const T=e.andes?480:j===7||j===14?283:228,L=d(P.wood,c.trunk,T);L.receiveShadow=!0;const F=d(P.crown,P.layered?c.layers[P.atlas]:c.crown,T);F.receiveShadow=!0,L.renderOrder=-7;const R=j===14||j===7||j===5||j===15;return F.renderOrder=R?-5.8:j===3||j===11?-5.9:-6,e.mirrorDetail?.register(L,null),e.mirrorDetail?.register(F,null),e.track.layby&&(L.layers.enable(gt),F.layers.enable(gt)),{trunk:L,crown:F}}),m=e.andes?tf(e,t,o,c):null,p=m?1:Z3(t),g=qs(e.trees?.length>=14),y=new ao(new Float32Array(p*2),2);y.setUsage(ne),g.setAttribute("cell",y);const x=d(g,c.outer,p);x.layers.enable(gt);let b;e.captureTrees=P=>{P&&(b=h.threshold.value),h.threshold.value=P&&!e.track.layby?.01:b};const v=qs(e.trees?.length>=14);v.setAttribute("cell",y);const w=new Ht(v,c.silhouette,1);w.instanceMatrix=x.instanceMatrix,w.boundingSphere=x.boundingSphere,w.count=0,w.matrixAutoUpdate=!1,w.frustumCulled=!1,w.castShadow=!0,w.customDepthMaterial=c.depth,w.renderOrder=-5,w.name="Crown depth and sunlight",e.group.add(w),e.mirrorDetail?.register(w,null);const S=new Ht(g,c.far,1);S.instanceMatrix=x.instanceMatrix,S.instanceColor=x.instanceColor,S.boundingSphere=x.boundingSphere,S.count=0,S.matrixAutoUpdate=!1,S.frustumCulled=!1,S.layers.enable(gt),S.renderOrder=-8,S.name="Crown transitions",e.group.add(S),x.renderOrder=-8.5;const M=new je,k=new No,C=16,_=new Array(1280*C);let z;function A(P,j){P.setMatrixAt(P.count,M.matrix),P.setColorAt(P.count++,j)}function D(P,j,T){const L=P.position;k.copy(L),h.threshold.value=T,h.forestRange.value=j,j=m?T+po:j+po;for(const q of f)q.count=0,q.boundingSphere.center.copy(L);const F=Math.floor((L.x-j)/oo),R=Math.floor((L.x+j)/oo),U=Math.floor((L.z-j)/oo),B=Math.floor((L.z+j)/oo);_.fill(null,0,Math.floor(j*C)+1);for(let q=F;q<=R;q++)for(let E=U;E<=B;E++){const G=t.get(q*65536+E);if(G)for(const O of G){const H=(O.x-L.x)**2+(O.z-L.z)**2;if(H>j*j||(O.kind===7||O.kind>=14)&&H>(Ns+po)**2)continue;const Y=Math.floor(Math.sqrt(H)*C);O.next=_[Y],_[Y]=O}}function V(q){for(let E=_[q];E;E=E.next){const G=T*Y3(E.h)+po;if(q<=G*C){const{trunk:nt,crown:Q}=u[E.look];nt.count<nt.instanceMatrix.count&&(M.position.set(E.x,E.y,E.z),M.rotation.set(0,E.a,E.lean,"YXZ"),M.scale.set(E.width,E.h,E.depth),M.updateMatrix(),A(nt,E.trunk),A(Q,E.pigment))}if(m)continue;const O=o[E.look],H=E.width*O.aspect,Y=-Math.sin(E.lean)*E.h;M.matrix.set(H,0,Y*Math.cos(E.a),E.x,0,E.h,0,E.y,0,0,-Y*Math.sin(E.a),E.z,0,0,0,1);const Z=Math.round(4*E.a/rt)%4;y.setXY(x.count,E.look%2*4+Z,Math.floor(E.look/2)),A(x,E.pigment)}}const I=Math.ceil((T+po)*C);for(let q=I;q>=0;q--)V(q);S.count=h.overlapCount.value=x.count,S.visible=S.count>0;for(let q=Math.floor(j*C);q>I;q--)V(q);function N(q,E){q.clearUpdateRanges(),q.addUpdateRange(0,E*q.itemSize),q.needsUpdate=!0}m||N(y,x.count),w.count=x.count,w.visible=x.count>0;for(const q of f)q.visible=q.count>0,q.visible&&(N(q.instanceMatrix,q.count),N(q.instanceColor,q.count))}e.updateWoodland=(P,j,T,L,F=0)=>{h.clearDepth.value=F,h.windTime.value=L===void 0?h.windTime.value+P*1.46:L*1.46,h.skyFill.value.setScalar(e.climate.leaf),h.sunStrength.value=Math.min(1,e.climate.sun*.24);const{plants:R}=Qn(T),U=R==="low"||R==="minimum",B=R==="high"||R==="ultra";h.eye.value.copy(j.position);const V=(e.forest?e.track.layby?212:344:e.alpine?442:e.gorge?865:l?1270:415)*({minimum:.6,low:.76,ultra:e.andes?1.35:1}[R]||1);if(m)for(const{o:I,shrub:N}of m){const q=(N?Ns:V)+I.boundingSphere.radius,E=j.position.distanceToSquared(I.boundingSphere.center);I.visible=E<q*q,I.renderOrder=-8.9+.8*Math.min(1,Math.sqrt(E)/2400)}z===R&&k.distanceToSquared(j.position)<po**2||(z=R,D(j,V,e.andes?{minimum:15,low:27,medium:40,high:52,ultra:72}[R]:U?21:e.track.layby?60:B?44:32))}}function of(e,t){const o=new xt({map:t,alphaTest:.39,alphaToCoverage:!0,side:it,vertexColors:!0});return o.customProgramCacheKey=()=>"leaf"+!!e.andes,o.onBeforeCompile=s=>{Ut(s,e,.85),dt(s,e,.86),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal=normalize(mix((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal,.23));
    `),Cs(s,e,".55","1.5")},o}function wn(e,t){const o=new ke(2,2,2,e,e,e),s=o.attributes.position,n=new Map,i=[],a=[],r=[],h=[];for(let l=0;l<s.count;l++){const f=s.getX(l),d=s.getY(l),u=s.getZ(l),m=Math.round(f*e)+32*Math.round(d*e)+1024*Math.round(u*e);if(!n.has(m)){n.set(m,a.length/3);const p=u+.24*f-.32*d,g=d-.29*u+.17*f,y=W(t+f*1.7+u*.74,1.53*g),x=W(p*6.2+t,g*7.9+f),b=Math.abs(W(3.9*p+t,1.2*g+f)-.48),v=Math.abs(W(f+p,4.2*g+t)-.52),w=Math.max(at(1-b*8),at(1-v*11)),S=(.82+.31*y+.105*x-.15*w-.094*d)/Math.pow(f**4+d**4+u**4,.25),M=f*S+.16*d,k=d*S+.14*u-.08*f,C=u*S+.09*d;a.push(M,k,C),h.push(C,k);const _=(.52+.5*at(d+.4)+.19*x)*(1-.42*w)*(.77+.35*y);r.push(_,_,_)}i.push(n.get(m))}const c=ut(a,Array.from(o.index.array,l=>i[l]),r,h);return o.dispose(),c}function sf(e){const t=e.rand,o=new xt({map:e.texture("/ground/rock_face_diff.webp"),normalMap:e.texture("/ground/rock_face_nor_gl.webp",!0),normalScale:new mt(.91,.91),vertexColors:!0});o.onBeforeCompile=c=>{dt(c,e,.8),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`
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
    `)};const s=new ce(e,wn(4,27),o,660,135,!0),n=new ce(e,wn(8,43),o,375,84,!0),i=new ce(e,wn(2,12),o,113,76,!1),{track:a,alpine:r}=e,h=a.width/2;for(let c=-48;c<a.length+72;c+=.9+t()*2.9){const l=a.sample(c);if(t()<(r?.79:.24)){const w=t()<.8?1:-1,S=X(l,(h+1.6+t()*3.2)*w),M=.09+.51*t()**3;i.add(S.x,e.ground(S.x,S.z),S.z,.12,t()*rt,.2,M,M*(.5+t()*.58),M*1.3,J(15066328,.68+.64*t()))}if(!r||t()>.68)continue;const f=h+5+t()**1.7*54,d=X(l,(t()<.89?1:-1)*f),u=e.nearest(d.x,d.z),m=Math.min(u.d-h-2,(1+t()*7)*(.3+1.13*W(c*.019,1)));if(m<.34)continue;const p=e.ground(d.x,d.z),g=t()<.57,y=J(g?15131093:16776946,.73+.56*t()),x=u.d-h<15&&m>1.15?n:s,b=Math.floor(W(c*.24,3)*4)*Math.PI*.5,v=Math.min(m,(u.d-h-1.42)*.59);x.add(d.x,p-.22*v,d.z,.19*t(),b-.36-l.heading+t()*.47,-.22+t()*.47,v*.86,v*(g?1.49:.68),v*1.07,y)}i.finish(),s.finish(),n.finish()}function nf(e){const{track:t,forest:o,alpine:s}=e,n=ot(1696),i=[],a=[],r=[];for(let f=0;f<16;f++){const d=f*2.39+n()*.3,u=Math.sin(d),m=Math.cos(d),p=.08+n()*.21,g=u*p,y=m*p,x=.22+n()*.52,b=(.66+n()*.51)*(1.12-.5*x),v=i.length/3,w=n()*rt,S=.009+n()*.017,M=S*Math.sin(w),k=S*Math.cos(w);i.push(g-M,0,y-k,g+M,0,y+k),i.push(g+x*u*.21-M*.75,b*.62,y+x*m*.21-k*.75,g+x*u*.21+M*.75,b*.62,y+x*m*.21+k*.75),i.push(g+x*u,b,y+x*m),a.push(v,v+1,v+2,v+2,v+1,v+3,v+2,v+3,v+4);const C=n()<.36;for(const _ of[.26,.25,.81,.94,1.35])r.push(_*(C?1.26:.79),_,_*(C?1.15:.8))}for(let f=0;f<3;f++){const d=rt*n(),u=Math.sin(d),m=Math.cos(d),p=.98+n()*.43,g=i.length/3;for(const[y,x,b,v,w]of[[0,.09,.009,0,.24],[1,.18,.007,.81,1.02],[2,.23,.033,.89,1.85],[3,.31,.002,1,2.1]]){for(const S of[-1,1])i.push(u*x+S*m*b,p*v,m*x-S*u*b),r.push(w*1.38,w,w*.96);if(y){const S=g+2*y;a.push(S-2,S-1,S,S,S-1,S+1)}}}const h=ut(i,a,r),c=new xt({vertexColors:!0,side:it}),l=Ho(e,h,c,33,21);for(let f=-14;f<t.length+12;f+=o?.49:.34){const d=t.sample(f);for(const u of[-1,1]){const m=W(f*.13,u);if(n()>.43+m)continue;const p=n();if(t.gallery&&f>t.gallery[0]-1&&f<t.gallery[1]+1)continue;const g=X(d,(t.width/2+.77+p*1.81)*u,0,n()*.58),y=e.ground(g.x,g.z),x=(.18+n()*.34)*(.58+m)*(.75+p*.55),b=W(f*.24,u*3)+.21*n()>.61,v=J(e.gorge||e.andes?b?10201154:7836996:b?s?13018465:14006377:o?8687684:10791256,.73+n()*.64);l.add(g.x,y-x*.18,g.z,0,n()*rt,0,x,x,x,v,.31)}}l.finish(null)}function af(e){e.stones?k5(e):sf(e),g1(e),e.hamlet&&x1(e),e.steppe&&v1(e),nf(e),cf(e),ef(e),b1(e)}function ui(e,t,o,s=.28){const n=of(e,e.texture(t));return n.alphaMap=e.texture(o,!0),n.alphaTest=s,n.alphaMap.anisotropy=2,n.map.anisotropy=2,n}function pi(e){const t=[],o=[],s=[],n=[],i=ot(4321),a={fir:[[308,798,668,407],[644,386,978,27],[177,320,440,40]],rowan:[[168,487,1012,17],[1008,1016,268,595]],fern:[[76,979,259,92],[292,808,485,16],[711,922,868,98]],herb:[[505,872,652,316],[681,849,822,417],[834,844,976,372]]};function r(h,c,l,f,d,u,m,p,g,y){const x=a[e],[b,v,w,S]=x[Math.floor(i()*x.length)],M=Math.cos(f),k=Math.sin(f),C=Math.cos(g),_=Math.sin(g),z=e==="fern"||e==="herb"?2:1,A=t.length/3;for(let D=0;D<=z;D++){const P=D/z,j=(.56+P*.49)*y,T=c+u*P+p*4*P*(1-P);for(const L of[-1,1]){const F=L*m*.5;t.push(h+d*P*M+F*k*C,T+F*_,l+d*P*k-F*M*C),e==="rowan"?o.push((b+(w-b)*P)/1024,1-(L<0?v:S)/1024):o.push((L<0?b:w)/1024,1-(v+(S-v)*P)/1024),n.push(j,j,j)}if(D){const L=A+(D-1)*2;s.push(L,L+1,L+2,L+2,L+1,L+3)}}}if(e==="fir")for(let h=0;h<78;h++){const c=(h+i())/78,l=.161+.803*c,f=h*2.399+i()*.62,d=(.148-.118*c)*(.76+i()*.46),u=d*(.35*c-.24-.24*i()),m=(.79+i()*.46)*(1+c*.24);r(0,l,0,f,d,u,d*.68,-d*.087,(i()-.5)*1.44,m);for(let p of[-1,1]){const g=d*.37;r(Math.cos(f)*g,l+u*.47,Math.sin(f)*g,f+p*.41,d*.56,u*.56,d*.46,0,p*(.4+i()*.85),m)}}else if(e==="rowan")for(let h=0;h<41;h++){const c=h*2.4+i()*.35,l=h/41,f=.42*Math.sqrt(1-(2*l-1)**2)*(.73+.34*i()),d=.29+l*.6;r(0,d,0,c,f,.06,.22,.025,.75-i()*1.5,.85);for(let u of[-1,1]){const m=f*.62;r(m*Math.cos(c),d+.06,m*Math.sin(c),c+u*(.45+i()*.54),.16+i()*.12,i()*.12-.05,.14,0,u*i()*1.4,.75+.63*i())}}else{const h=e==="fern";for(let c=0;c<(h?13:14);c++){const l=i(),f=2.4*c+i()*.5,d=(.22+l*(h?.62:.49))*(.58+i()*.5),u=(.92-(h?.77:.52)*l)*(.59+i()*.49),m=(h?.27:.191)*(.81+.42*i());r(0,.01,0,f,d,u,m,.058+l*(h?.26:.1),i()*1.8-.9,.76+i()*.63)}}return ut(t,s,n,o)}function rf(e){const o=new Uint8Array(4096);for(let a=0;a<32;a++)for(let r=0;r<32;r++){const h=((r+.5)/32*2-1)**2+((a+.5)/32*2-1)**2;o.set([255,255,255,Math.round(255*at(1-h)**2.1)],(a*32+r)*4)}const s=new ve(o,32,32);s.magFilter=s.minFilter=Gt,s.needsUpdate=!0;const n=new se({map:s,color:1445640,transparent:!0,opacity:.36,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),i=new Ft(1,1).rotateX(-Math.PI/2);return Ho(e,i,n,64,48,{receive:!1})}function cf(e){const{track:t,forest:o,alpine:s}=e,n=ot(t.length*22),i=ui(e,"/ground/shrub_02_diff.webp","/ground/shrub_02_alpha.webp"),a=Ho(e,pi("herb"),i,64,39),r=ui(e,"/ground/fern_02_diff.webp","/ground/fern_02_alpha.webp",.22),h=Ho(e,pi("fern"),r,64,39),c=rf(e),l=t.width*.5,f=t.land==="septima"?-22:t.length+23;for(let d=-22;d<f;d+=e.steppe?1.32:e.gorge?.593:o?1.01:.95){const u=t.sample(d);for(const m of[-1,1]){const p=W(d*.1,m*3);if(p<.15||n()>.25+p)continue;const g=n()<(e.steppe?.045:e.gorge?.81:o?.73:s?.024:.41),y=l+1.57+n()**1.67*(o?5.36:s?3.9:4.7);if(t.gallery&&d>t.gallery[0]-2&&d<t.gallery[1]+2&&y<6.82)continue;const x=at(W(d*.061,m*3.4)*1.06+n()*.39-.27),b=!e.gorge&&!e.andes&&x>.67,v=e.gorge||e.andes?new ft().setRGB(.76+x*.56,1.56-.41*x,.72-.27*x):b?new ft().setRGB(2.48,1.06-.65*x,.26):new ft().setRGB(.94+x*1.42,1.42-x*.46,.8-x*.62),w=(.48+p*.64+n()*.31)*(e.steppe?.57:s?.52:o?1.07:.96),S=2+Math.floor(p*5);for(let M=0;M<S;M++){const k=X(u,m*(y+n()*1.12-.56),0,n()*2.94-1.47),C=e.ground(k.x,k.z),_=(.54+n()*.72)*w*(g?1.18:1),z=_*(.82+n()*.45),A=n()*rt,D=n()*.27-.13,P=n()*.25-.12,j=.71+n()*.77,T=Math.hypot(e.ground(k.x+.52,k.z)-C,e.ground(k.x,k.z+.52)-C);if(!(T>.46)&&!e.survey?.lawn?.(k.x,k.z)&&!(e.andes&&(!e.track.hills||e.track.grazed)&&j<1.36)&&((g?h:a).add(k.x,C-(.075+.31*T)*_,k.z,D,A,P,z,_,z,v.clone().multiplyScalar(j)),_>.41)){const L=z*(g?1.31:1.04);c.add(k.x,C+.019,k.z,0,A,0,L,1,L,null,.5)}}}}a.finish(null),h.finish(null),c.finish(null)}function lf(e){const t=(n,i,a=0)=>new K((n-125)*.75-16+.8*a,i,-n+.6*a),o=[-295,-130,-48,92,171,291,394,489,575].map((n,i)=>{const a=t(n,0);return[n,e(a.x,a.z)+[19,31,42,37,29,33,45,36,19][i]]});function s(n){let i=1;for(;i<o.length-1&&o[i][0]<n;)i++;const[a,r]=o[i-1],[h,c]=o[i],l=(n-a)/(h-a);return tt(r,c,l)-(h-a)*l*(1-l)*.098}for(let n=1;n<o.length;n++){const i=o[n-1][0],a=o[n][0];let r=0;for(let h=i;h<=a;h+=2){const c=s(h);for(const l of[-1,1])for(const f of[-1.6,1.6]){const d=t(h+f,c,l*4.9);r=Math.max(r,e(d.x,d.z)+16-c)}}o[n-1][1]+=r,o[n][1]+=r}return{at:t,height:s,nodes:o}}function ff(e){const{at:t,height:o,nodes:s}=lf(e.ground),n=e.details,i=5725788,a=4602930,r=3224880,h=-Math.atan(.75),c=(m,p)=>e.cables.run(m,p);for(const[m,p]of s){const g=t(m,0),y=e.ground(g.x,g.z)-5.8,x=Math.ceil((p-y)/4.3),b=v=>{const w=v/x,S=tt(2.42,.84,w);return[[-1,-1],[-1,1],[1,1],[1,-1]].map(([M,k])=>t(m+M*S*.8,tt(y,p-.8,w),k*S))};for(let v=0;v<x;v++){const w=b(v),S=b(v+1);for(let M=0;M<4;M++){const k=(M+1)%4;if(n.beam(w[M],S[M],.166,.166,i),n.beam(S[M],S[k],.088,.088,i),n.beam(w[v%2?M:k],S[v%2?k:M],.092,.092,i),n.beam(w[v%2?k:M],S[v%2?M:k],.062,.062,i),v%3===0&&n.box(S[M],.26,.33,.23,h,a),!v){const C=w[M].clone();C.y=e.ground(C.x,C.z)-.61,n.box(C,.92,2.4,.91,h,8683640)}}}for(const v of[-1,1]){const w=t(m+.77,y,v*.245),S=t(m+.77,p+.42,v*.245);n.beam(w,S,.061,.061,r);for(const M of[-1,1]){const k=t(m+.54*M,p-.29,4.52*v),C=t(m+.54*M,p-.29,-4.52*v);n.beam(k,C,.156,.23,i),n.beam(t(m+.58*M,p-3.57,.77*v),t(m+.58*M,p-.29,4.07*v),.178,.18,i);for(let _=0;_<4;_++){const z=t(m+.62*M,p-.31,v*(.66+_*1.17));n.beam(z,z.clone().add(new K(0,1.06,0)),.047,.048,a)}c([t(m+.62*M,p+.72,v*.65),t(m+.62*M,p+.72,v*4.15)],.057)}n.beam(t(m-1.6,p-.135,v*3.5),t(m+1.6,p-.135,v*3.5),.44,.244,r);for(const M of[-1,1])n.box(t(m+M,p-.12,3.5*v),.53,.39,.39,h,7564635)}for(let v=y;v<p+.46;v+=.46)n.beam(t(m+.77,v,-.248),t(m+.77,v,.248),.029,.035,a);n.box(t(m,p-.45),1.69,.122,8.56,h+Math.PI*.5,i)}for(const m of[-1,1])for(let p=1;p<s.length;p++){const g=s[p-1][0],y=s[p][0];for(const[x,b]of[[0,.057],[.216,.024]]){const v=[];for(let w=0;w<=24;w++){const S=tt(g,y,w/24);v.push(t(S,o(S)-x,m*3.5))}c(v,b)}}const l=(m,p)=>{const g=new Xt,y=new Xt,x=new Xt;g.add(y,x),g.rotation.y=h;const b=F=>new $s({lampUniforms:e.lampUniforms,put(R){R.layers.enable(gt),F.add(R)}}),v=b(y),w=b(x);v.box([0,.146,0],.28,.19,2.87,0,r);for(const F of[-1.24,-.93,-.62,.62,.93,1.24]){v.box([0,.071,F],.325,.18,.22,0,i);for(const R of[-1,1])v.box([R*.17,.083,F],.046,.102,.107,0,a)}v.box([-.16*p,-.032,0],.22,.58,.67,0,r),v.finish();const S=13904151,M=15873569,k=2105889,C=15129791,_=(F,R,U,B,V,I,N)=>w.box([F,R,U],B,V,I,0,N),z=(F,R,U,B=r)=>w.beam(F,R,U,U,B);for(const F of[-1,1])z([-.27*p,-.12,F*.21],[0,-2.98,F*.74],.119),z([0,-1.69,F*.47],[.83*F,-3.02,F*1.17],.068);z([-.27*p,-.15,.22],[-.27*p,-.15,-.22],.149),z([-.17*p,-1.11,.41],[-.17*p,-1.11,-.41],.095),_(.03,-2.98,0,1.26,.194,1.91,i);const A=(F,R,U,B)=>[[R-B,F,U],[-R+B,F,U],[-R,F,U-B],[-R,F,-U+B],[-R+B,F,-U],[R-B,F,-U],[R,F,-U+B],[R,F,U-B]],D=[[-3.02,1.06,1.47,.24,C],[-3.14,1.29,1.71,.32,S],[-3.33,1.28,1.71,.31,k],[-3.38,1.279,1.72,.31,2307384],[-4.47,1.334,1.789,.328,M],[-4.59,1.335,1.789,.328,C],[-4.69,1.337,1.786,.329,S],[-5.34,1.275,1.722,.312,9312526],[-5.54,1.015,1.51,.27,i],[-5.61,1,1.49,.27,r]],P=D.map(F=>A(...F));for(let F=0;F<D.length-1;F++){const R=P[F],U=P[F+1],B=F===3;for(let V=0;V<8;V++){const I=(V+1)%8;if(w.face(R[V],R[I],U[I],U[V],B?V%2?3953493:1780532:D[F][4]),B&&(z(R[V],U[V],.067,S),!(V%2))){const N=(q,E)=>q[V].map((G,O)=>tt(G,q[I][O],E));for(const q of[.33,.67])z(N(R,q),N(U,q),.036,i)}}}_(0,-5.585,0,1.95,.069,2.98,k);for(const F of[-.77,0,.77])_(F,-5.64,0,.105,.093,2.83,r);for(const F of[-1.09,-.25,.25,1.09])_(0,-5.65,F,2.03,.12,.103,k);for(const F of[-1,1]){_(1.33*F,-4.67,0,.043,.039,2.774,i),_(0,-4.66,1.78*F,1.97,.048,.045,i);for(const R of[-.51,0,.51])z([1.278*F,-3.26,R],[1.317*F,-5.33,R],.044,k);z([1.339*F,-4.64,.108],[1.317*F,-4.99,.108],.046,C)}w.finish();const j=De(128,128,F=>{F.fillStyle="#cc271f",F.fillRect(0,0,128,128),F.fillStyle="#fff4d7",F.font="bold 112px sans-serif",F.textAlign="center",F.fillText(m,64,106)},!1),T=new et(new Ft(.53,.53),new xt({map:j}));T.position.set(0,-5,1.764),T.rotation.x=-.096,T.layers.enable(gt),x.add(T);const L=T.clone();return L.position.z*=-1,L.rotation.set(-.096,Math.PI,0,"YXZ"),x.add(L),g.name="Bâlea • "+m,e.group.add(g),(F,R)=>{g.position.copy(t(F,o(F),p*3.5)),y.rotation.x=Math.atan2(o(F+1.3)-o(F-1.3),3.25),x.rotation.z=.017*Math.sin(R*1.16+m)+.007*Math.sin(F*.26),x.rotation.x=.01*Math.cos(R*.88+F*.14)}},f=l(1,1),d=l(2,-1);let u=0;e.move=(m,p)=>{u=p??u+m;const g=404*Math.sin(.0092*u-.066);f(140+g,u),d(140-g,u)},e.move(0)}const hf=`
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
  }`,df=`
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
  }`;function uf(e){const t=[],o=[],s=[],n=[],i=[];function a(h,c){for(let l=0;l<h.length;l++){const f=t.length/3,d=h[l],u=h[Math.max(0,l-1)],p=h[Math.min(h.length-1,l+1)].clone().sub(u).normalize();for(const g of[-1,1])d.toArray(t,t.length),p.toArray(o,o.length),s.push(g),n.push(c);l&&i.push(f-2,f-1,f,f,f-1,f+1)}}function r(){if(!i.length)return;const h=new It,c=(m,p,g)=>h.setAttribute(m,new wt(p,g));c("position",t,3),c("along",o,3),c("across",s,1),c("gauge",n,1),h.setIndex(i),h.computeBoundingSphere();const l=new mt,f=new Wt,d=new At({vertexShader:hf,fragmentShader:df,uniforms:{pixels:{value:l},cableShade:{value:new ft(2633262)},fogRate:{value:e.climate.density}},transparent:!0,depthWrite:!1,side:it});d.forceSinglePass=!0;const u=new et(h,d);u.name="Suspended cables",u.layers.enable(gt),u.onBeforeRender=m=>{m.getCurrentViewport(f),l.set(Math.max(1,f.z),Math.max(1,f.w))},e.put(u,660)}return{run:a,finish:r}}function pf(e){const t=[],o=e.index.array,s=e.attributes.position,n=new K;for(let i=0;i<o.length;i+=288){const a=Math.min(i+288,o.length),r=new Ae;for(let h=i;h<a;h++)r.expandByPoint(n.fromBufferAttribute(s,o[h]));t.push({i,end:a,bounds:r})}return t}function mf({beds:e,models:t,cell:o},s){const n=new je,i=new WeakMap,a=new Qi,r=new K,h=t.map(l=>{if(!l)return null;const f=new Ae;for(const u of[l.wood,l.crown])u.boundingBox||u.computeBoundingBox(),f.union(u.boundingBox);const d=Math.max(-f.min.x,f.max.x,-f.min.z,f.max.z);return{box:f,reach:d,wood:l.wood,crown:l.crown}});let c=0;for(const l of e.values())for(const f of l){const d=h[f.kind];d&&(c=Math.max(c,d.reach*Math.max(f.width,f.depth)+f.h*Math.abs(f.lean)*1.1))}return(l,f,d)=>{const u=Math.floor((l.min.x-c)/o),m=Math.floor((l.max.x+c)/o),p=Math.floor((l.min.z-c)/o),g=Math.floor((l.max.z+c)/o),{x:y,z:x}=f.origin,{x:b,z:v}=f.direction,w=d.distanceTo(f.origin),S=1/Math.max(1e-8,b*b+v*v);for(let M=u;M<=m;M++)for(let k=p;k<=g;k++){const C=e.get(M*65536+k);if(C)for(const _ of C){const z=h[_.kind];if(!z)continue;const A=z.reach*Math.max(_.width,_.depth)+_.h*Math.abs(_.lean)*1.1,D=_.x-y,P=_.z-x,j=Math.min(w,Math.max(0,(D*b+P*v)*S));if((D-b*j)**2+(P-v*j)**2>A*A)continue;let T=i.get(_);if(T||(n.position.set(_.x,_.y,_.z),n.rotation.set(0,_.a,_.lean,"YXZ"),n.scale.set(_.width,_.h,_.depth),n.updateMatrix(),T={box:z.box.clone().applyMatrix4(n.matrix),inverse:n.matrix.clone().invert()},i.set(_,T)),!l.intersectsBox(T.box)||!f.intersectsBox(T.box))continue;a.copy(f).applyMatrix4(T.inverse),r.copy(d).applyMatrix4(T.inverse);const L=r.distanceToSquared(a.origin)*(1-.05/w)**2;if(s(z.wood,a,L)||s(z.crown,a,L,j<4?1:2))return!0}}return!1}}function gf(e){const t=new WeakMap,o=new Qi,s=new K,n=new K,i=new K,a=new K,r=new Ae,h=e.group.children.filter(d=>d.isMesh&&!d.isInstancedMesh&&d.geometry.index&&(d.userData.obstacle||d.castShadow&&!d.material.transparent));function c(d,u,m,p=1){t.has(d)||t.set(d,pf(d));const g=d.attributes.position,y=d.index.array;for(const x of t.get(d))if(!(u===o&&!x.bounds.intersectsBox(r))&&u.intersectsBox(x.bounds)){for(let b=x.i;b<x.end;b+=3)if(s.fromBufferAttribute(g,y[b]),n.fromBufferAttribute(g,y[b+1]),i.fromBufferAttribute(g,y[b+2]),!(!u.intersectTriangle(s,n,i,!1,a)||u.origin.distanceToSquared(a)>=m)&&--p===0)return!0}return!1}const l=e.woodland&&mf(e.woodland,c);function f(d,u){const m=u.distanceTo(d);if(m<.12)return!1;const p=(m-.05)**2;o.origin.copy(d),o.direction.subVectors(u,d).normalize();for(let g=.1;g<m-.16;g+=g<2?.36:.74)if(a.copy(d).addScaledVector(o.direction,g),a.y<e.ground(a.x,a.z)+.037)return!0;r.makeEmpty().expandByPoint(d).expandByPoint(u);for(const g of h){const y=g.geometry;if(!(y.boundingSphere&&!r.intersectsSphere(y.boundingSphere))&&c(y,o,p))return!0}return l?l(r,o,u):!1}return f}class xf{constructor(){this.items=[],this.drawn=[],this.shapes=new Set}register(t,o){o&&this.shapes.add(o),this.items.push({mesh:t,main:t.geometry,proxy:o})}enter(){for(const t of this.items){const{mesh:o,proxy:s}=t;o.visible&&(this.drawn.push(t),s?o.geometry=s:o.visible=!1)}}leave(){for(const{mesh:t,main:o}of this.drawn)t.geometry=o,t.visible=!0;this.drawn.length=0}dispose(){for(const t of this.shapes)t.dispose();this.shapes.clear(),this.items.length=0,this.drawn.length=0}}const vf=e=>Object.keys(e.attributes).sort();function bf(e){const{geometry:t,material:o}=e;return!e.isMesh||e.isInstancedMesh||t.isInstancedBufferGeometry||Array.isArray(o)||!t.index||e.onBeforeRender!==et.prototype.onBeforeRender||t.groups.length||e.userData.loose||t.drawRange.start||t.drawRange.count!==1/0||(e.updateMatrix(),!e.matrix.equals(yf))?null:[o.uuid,e.renderOrder,e.castShadow,e.receiveShadow,...vf(t).map(s=>{const n=t.attributes[s];return s+n.itemSize+n.normalized+n.array.constructor.name})].join()}const yf=new Mt;function wf(e){const t=e[0].geometry,o=new It,s=[];let n=0,i=0;for(const{geometry:{attributes:{position:c},index:l}}of e)n+=c.count,i+=l.count;for(const c of Object.keys(t.attributes)){const{itemSize:l,normalized:f,array:d}=t.attributes[c],u=new d.constructor(n*l);let m=0;for(const p of e){const g=p.geometry.attributes[c].array;u.set(g,m),m+=g.length}o.setAttribute(c,new Ct(u,l,f))}const a=n>65535?new Uint32Array(i):new Uint16Array(i);let r=0,h=0;for(const{geometry:{attributes:{position:c},index:{array:l}}}of e){for(let f=0;f<l.length;f++)a[h+f]=l[f]+r;s.push({start:h,count:l.length}),r+=c.count,h+=l.length}return o.setIndex(new Ct(a,1)),{geometry:o,parts:s}}const mi=new y2,Mf=new Mt;function kf(e,t,o,s,n){mi.setFromProjectionMatrix(Mf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let i=0,a=-1;for(const r of e)!r.near||!mi.intersectsSphere(r.ball)||(r.start===a?n[i-1]+=r.count:(s[i]=r.start*o,n[i++]=r.count),a=r.start+r.count);return i}function zf(e,t){const o=new Int32Array(t.length),s=new Int32Array(t.length),n=e.geometry.index.array.BYTES_PER_ELEMENT;e.onBeforeRender=(i,a,r)=>{const h=i.getContext(),c=i.extensions.get("WEBGL_multi_draw"),l=kf(t,r.pair??r,n,o,s),f=Object.getPrototypeOf(h).drawElements;h.drawElements=(d,u,m)=>{if(l)if(c&&l>1)c.multiDrawElementsWEBGL(d,s,0,m,o,0,l);else for(let p=0;p<l;p++)f.call(h,d,s[p],m,o[p])}},e.onAfterRender=i=>{delete i.getContext().drawElements}}function Sf(e,t){const o=new Map,s=[],n=[];for(const i of t){const a=bf(i.mesh);if(!a){s.push(i);continue}o.has(a)||o.set(a,[]),o.get(a).push(i)}for(const i of o.values()){if(i.length<2){s.push(...i);continue}const{geometry:a,parts:r}=wf(i.map(f=>f.mesh)),[{mesh:h}]=i,c=new et(a,h.material),l=new Ae;i.forEach((f,d)=>{r[d].ball=f.mesh.geometry.boundingSphere,l.union(r[d].ball.getBoundingBox(new Ae)),r[d].q=f,c.layers.mask|=f.mesh.layers.mask,e.remove(f.mesh),f.mesh=null}),a.boundingSphere=l.getBoundingSphere(new ts),Object.assign(c,{name:h.name,renderOrder:h.renderOrder,castShadow:h.castShadow,receiveShadow:h.receiveShadow,frustumCulled:!1,matrixAutoUpdate:!1}),c.userData.parts=r,zf(c,r),e.add(c),n.push({mesh:c,parts:r})}return{rest:s,welds:n}}function _f(e,t,o=Ji(t),{survey:s,stones:n,wood:i,trees:a,yards:r,faces:h,textures:c="full",weld:l=!1}={}){const f=new Xt;let d=[],u=[];f.name="Stage "+t.name,e.add(f);const m=new Oi().setURLModifier(Xn),p=new Promise((x,b)=>{m.onLoad=x,m.onError=()=>b(new Error("A surface texture could not be decoded"))});m.itemStart("stage");const g={track:t,scene:e,group:f,climate:o,loader:m,textures:c,survey:s,stones:n,wood:i,trees:a,yards:r,alpine:t.id==="balea",forest:t.id==="santa",gorge:t.id==="bicaz",steppe:t.id==="dobrogea",andes:!!t.andes,gravel:t.surface==="gravel"&&!t.andes,buildings:[],sightLines:[],mirrorDetail:new xf,shadowCentre:new mt(.5,.5),range:t.id==="balea"?1020:t.id==="santa"?365:t.id==="bicaz"?538:t.id==="dobrogea"?1230:t.andes?900:730,rand:ot(t.length+961),put(x,b,v=!1,w=1/0,S=!1){const M=x.boundingSphere||x.geometry.boundingSphere,k=x.layers.mask&(1<<gt|1<<es),C=(w+M.radius)**2;l&&x.userData.visor&&(b=Math.min(b,x.userData.visor));const _=x.material.userData?.rooted;d.push({mesh:x,range:b,always:v,block:S,rooted:_,center:M.center,radius:M.radius,nearSq:C,reflected:k,cuts:l&&!!x.userData.visor}),x.matrixAutoUpdate=!1,f.add(x)}};g.details=new $s(g),g.cables=uf(g),w2(g),a3(g),y3(g),g.course=new M2(g.ground,g.creek),g.course.paved=s?.paved,g.course.traffic=s?.traffic,j3(g),Z5(g),af(g),g.alpine&&ff(g),g.cables.finish(),g.details.finish(),t.layby||(g.course.crowd=n3(t,g.course),h&&dl(g,h)),g.moveProps=k2(g.course),l&&({rest:d,welds:u}=Sf(f,d)),m.itemEnd("stage");let y;return{ready:p,receiveLamps:(x,b)=>dt(x,g,b),fitLighting:g.fitLighting,lamps:g.lampUniforms,shadowCentre:g.shadowCentre,blocked(x,b){return y??=gf(g),y(x,b)},track:t,ground:g.ground,course:g.course,reflectionFar:s?4200:165,prepare(x){g.prepareWoodland?.(x)},capturing(x){g.captureSky(x),g.captureTrees(x)},rearView(x){x&&g.shallows?.reset(),g.captureTrees?.(x),x?g.mirrorDetail.enter():g.mirrorDetail.leave()},paths:g.paths,follow(x){g.paths=x,x?.show()},shallows:g.shallows,reflect(x,b,v,w,S,M=0,k=!0){g.shallows?.capture(x,g,b,v,w,S,M,k)},update(x,b,v,w,S,M,k,C){!M.excursion&&!M.field&&g.paths?.update(x,M,M.lapStart),g.moveProps?.(M.wreckage,M.debris),g.disturbStream?.(M.excursion,M.time),g.moveRails?.(M.barriers,M.time),g.moveCrowd?.(v,S,M,w),g.updateSky?.(),g.move?.(b,M.rainClock),g.waveFlags?.(x,M.rainClock),g.aimLights(b,S,M,k,C),g.updateWoodland?.(b,v,w,M.rainClock,k===2&&(M.excursion||M.field)?v.position.distanceTo(S.position)-1.12:0),g.shallows?.reset();const _=y1(g,v,w),{distance:z,cut:A=1}=Qn(w),D=S2[z]*A,P=z2[z]*A;g.edge&&(g.edge.value=P);const j=T=>(T.block?Math.min(T.range,P):T.range*(T.cuts?A:1)*(T.always?1:T.rooted?_:D))+T.radius;for(const{mesh:T,parts:L}of u){T.visible=!1;for(const F of L)F.near=v.position.distanceToSquared(F.q.center)<j(F.q)**2,F.near&&(T.visible=!0)}for(const T of d){const L=v.position.distanceToSquared(T.center);T.mesh.visible=L<j(T)**2,T.reflected&&T.nearSq!==1/0&&(L<T.nearSq?T.mesh.layers.mask|=T.reflected:T.mesh.layers.mask&=~T.reflected)}},dispose(){g.mirrorDetail.dispose(),g.shallows?.dispose(),g.cloudField?.dispose(),g.cover?.dispose(),g.scarp?.map.dispose(),g.trackTextures?.dispose(),g.disposeWoodland?.();const x=new Set;g.disposeCrowd?.(x),f.traverse(b=>{if(!(!b.isMesh&&!b.isPoints)){x.add(b.geometry),x.add(b.material),b.material.map&&x.add(b.material.map);for(const v of Object.values(b.material))v?.isTexture&&!v.isRenderTargetTexture&&x.add(v);for(const v of Object.values(b.material.uniforms||{}))v?.value?.isTexture&&v.value!==e.environment&&!v.value.isRenderTargetTexture&&x.add(v.value);b.material.uniforms?.pattern&&x.add(b.material.uniforms.pattern.value),b.isInstancedMesh&&x.add(b)}});for(const b of x)b.dispose();e.remove(f)}}}const we=577,gi=(we-1)*.5;function Cf(e,t){if(e.byteLength!==we*we*2)throw Error("Missing terrain heights");const o=new DataView(e);return function(n,i){const a=lt(n/16+gi,0,we-1),r=lt((i+864)/16+gi,0,we-1),h=Math.min(Math.floor(a),we-2),c=Math.min(Math.floor(r),we-2),l=(c*we+h)*2,f=l+we*2,d=de(o.getUint16(l,!0),o.getUint16(l+2,!0),a-h),u=de(o.getUint16(f,!0),o.getUint16(f+2,!0),a-h);return de(d,u,r-c)*.125-t}}function Pf(e){if(e.byteLength!==1024*1024)throw Error("Missing mountain relief");const t=new Uint8Array(e);return function(s,n){const i=s/6+511.5,a=(n+864)/6+511.5,r=Math.min(i,a,1023-i,1023-a);if(r<=0)return 0;const h=Math.floor(i),c=Math.floor(a),l=h+1024*c,f=de(t[l],t[l+1],i-h),d=de(t[l+1024],t[l+1025],i-h);return(de(f,d,a-c)-128)*.25*Math.min(1,r/24)}}const Af={balea:["/topography/balea.bin","/topography/balea-land.bin","/topography/balea-relief.bin"],apuseni:["/topography/apuseni.bin","/topography/apuseni-land.bin"],bicaz:["/topography/bicaz.bin","/topography/bicaz-land.bin"],dobrogea:["/topography/dobrogea.bin","/topography/dobrogea-land.bin"]},Mn=new Map;let kn;async function Df(e,t){return Xe(e,"Terrain unavailable for "+t)}async function Tf(e){if(e.andes)return kn?.track!==e&&(kn={track:e,survey:await w1(e)}),kn.survey;const t=Af[e.id];if(!(!t||e.layby)){if(!Mn.has(e.id)){const[o,s,n]=await Promise.all(t.map(a=>Df(a,e.name))),i=Cf(o,e.startAltitude);if(s.byteLength!==640*640*2)throw Error("Missing ground cover");i.land=new Uint8Array(s),n&&(i.incise=Pf(n)),Mn.set(e.id,i)}return Mn.get(e.id)}}class Nr{constructor(t,o,s=!1,n){this.showcase=s;const i=this.count=Math.floor((s?29800:8700)*(.36+.64*o.rain)),a=ot(3157),r=new Zn;r.setAttribute("position",new wt([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),r.setIndex([0,1,2,2,1,3]),r.setAttribute("drop",new ao(Float32Array.from({length:4*i},a),4));const h=new Wt(0,0,0,-1),c=new mt;if(n?.gallery){const[d,u]=n.gallery,m=n.sample((d+u)*.5);h.set(m.x,m.z,m.y,(u-d)*.5+.24),c.set(Math.sin(m.heading),-Math.cos(m.heading))}this.uniforms={spanGallery:{value:h},galleryAxis:{value:c},time:{value:0},screen:{value:new mt},wind:{value:o.wind},shutter:{value:s?.015:.016},strength:{value:o.rain},travel:{value:new K},pan:{value:new K},lightGain:{value:s?1.52:1.04},lamp:{value:new Mt},lit:{value:1},head:{value:new K(.55,.617,-2.035)},beams:{value:new mt(1,1)}};const l=new At({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:it,vertexShader:`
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
        }`});l.forceSinglePass=!0;const f=this.mesh=new et(r,l);f.frustumCulled=!1,f.renderOrder=10,t.add(f)}update(t,o,s,n,i,a,r=!0,h=null,c=!1,l=null){const f=this.uniforms;if(this.mesh.geometry.instanceCount=Math.floor(this.count*(s==="high"?1:s==="medium"?.67:.35)),this.clock=a?.wiper?.clock??(this.clock??0)+o,this.shutter??=f.shutter.value,f.time.value=this.clock+(h?.time||0),f.shutter.value=h?.0015:this.shutter,n.getDrawingBufferSize(f.screen.value),f.travel.value.set(a?.v||0,0,-(a?.u||0)).applyQuaternion(i.quaternion),f.pan.value.set(0,0,0),c){const d=f.pan.value.subVectors(i.position,t.position);d.y+=.786;const u=Math.max(1,d.lengthSq());d.cross(f.travel.value).multiplyScalar(1/u),f.travel.value.set(0,0,0)}if(l){f.lamp.value.copy(l.lampFrame.value),f.head.value.copy(l.headPosition.value);const d=l.bulbsOn.value;f.beams.value.set(d.x,d.y)}else f.lamp.value.compose(i.position,i.quaternion,i.scale).invert(),f.beams.value.set(1,1);f.lit.value=r?1:0}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}({...tr.santa});const qt={middle:-11,wide:51,high:47,x:.75,y:.6},Ie=Math.PI/180,xi=(e,t)=>t*e+(1-t)*e*e*e,jf=(e,t)=>[(qt.middle+qt.wide*xi(2*e-1,qt.x))*Ie,qt.high*xi(2*t-1,qt.y)*Ie],mo=e=>"("+e.toFixed(6)+")",Ff=`
  vec3 heading(vec2 q){
    vec2 t=q*2.-1.,k=vec2(${qt.x},${qt.y});
    vec2 a=k*t+(1.-k)*t*t*t;
    float az=${mo(qt.middle*Ie)}+${mo(qt.wide*Ie)}*a.x,el=${mo(qt.high*Ie)}*a.y;
    return vec3(sin(az)*cos(el),sin(el),-cos(az)*cos(el));
  }
  // The way back: solves the cubic for the place that shows a heading.
  vec2 placeOf(vec3 d){
    vec2 a=vec2((atan(d.x,-d.z)-${mo(qt.middle*Ie)})/${mo(qt.wide*Ie)},asin(clamp(d.y,-1.,1.))/${mo(qt.high*Ie)});
    vec2 k=vec2(${qt.x},${qt.y}),p=k/(1.-k),m=2.*sqrt(p/3.);
    return m*sinh(asinh(3.*a/(1.-k)/(p*m))/3.)*.5+.5;
  }`,ds={...tr.avenueDusk,wetness:1,shaft:0,rain:1,wind:2.4};function Lf({ancho:e,alto:t,ojo:o,frente:s},n){const i=new It,a=new Float32Array(3*e*t),r=[];for(let h=0;h<t;h++)for(let c=0;c<e;c++){const l=h*e+c,[f,d]=jf(c/(e-1),h/(t-1)),u=Math.exp(n[l]/65535*Math.log(400)),m=u*Math.cos(d);a[3*l]=o[0]+Math.sin(s+f)*m,a[3*l+1]=o[1]+Math.sin(d)*u,a[3*l+2]=o[2]-Math.cos(s+f)*m,c&&h&&r.push(l-e-1,l-e,l,l-e-1,l,l-1)}return i.setAttribute("position",new Ct(a,3)),i.setIndex(new Ct(new Uint32Array(r),1)),i}function Rf(e){const t=new DataView(e).getUint32(0,!0);return{place:JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),distances:new Uint16Array(e.slice(4+t))}}function Bf(e,t){return new At({name:"Cover",fog:!1,side:it,uniforms:{picture:{value:e},eye:{value:new K(...t.ojo)},ahead:{value:t.frente},toCar:{value:new Mt},axles:{value:new mt},reach:{value:2},lamp:{value:new K},mirror:{value:null},toMirror:{value:new Mt},time:{value:0}},vertexShader:`
      varying vec3 at;
      void main(){at=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      varying vec3 at;
      uniform sampler2D picture,mirror;uniform vec3 eye,lamp;uniform float ahead,time,reach;uniform vec2 axles;
      uniform mat4 toCar,toMirror;
      ${Ff}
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
      }`})}const vi=async(e,t)=>{const o=await new no().loadAsync(Xn(e));return o.colorSpace=t,o};class Uf{constructor(){this.camera=new Ve(30,1,.075,900),this.eye=new Ve,this.offset=this.target=0,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.clock=this.gap=0,window.addEventListener("pointermove",t=>{!this.reduced&&!Nt&&(this.target=(t.clientX/innerWidth-.5)*.09)})}async prepare(){const[t,o,s]=await Promise.all([vi("/circunvalar/titulo.webp",P2),vi("/circunvalar/titulo-alrededor.webp",Kt),Xe("/circunvalar/titulo.bin","Title scene could not be loaded")]),{place:n,distances:i}=Rf(s),a=this.scene=new ro;this.place=n,o.mapping=Hn,a.environment=o,a.environmentIntensity=1.15,a.fog=new oa(ds.fog,1e-6),this.picture=t,t.anisotropy=4,this.ground=new et(Lf(n,i),Bf(t,n)),this.ground.frustumCulled=!1,this.rain=new Nr(a,ds,!0),this.rain.uniforms.lightGain.value=4,this.rain.uniforms.shutter.value=.026;const r=this.sun=new Qo(ds.sunColor,1.5),h=new Qo(16767406,1.05);r.position.set(...n.sol).multiplyScalar(50),h.position.set(-9,8,-5),a.add(this.ground,r,r.target,h,new er(11120336,5917252,.8)),this.base=Math.hypot(n.ojo[0],n.ojo[2]),this.angle=Math.atan2(-n.ojo[0],-n.ojo[2])}upload(t){const{capabilities:o}=t,s=o.maxTextureSize;_2||(o.maxTextureSize=Math.max(s,2048)),t.initTexture(this.picture),o.maxTextureSize=s}async show(t,o,s,n,i,a){if(this.ready??=this.prepare().catch(d=>{throw this.ready=null,d}),this.exterior=o,this.optics=i,this.quality=a,await this.ready,this.exterior!==o)return;this.upload(t),s!==this.car&&(this.halos?.dispose(),this.halos=new Ys(this.scene,s),this.car=s);const r=this.model=o.root,{track:h,wheelbase:c,halfLength:l=2}=s.dynamics,f=this.ground.material.uniforms;this.scene.add(r),r.visible=!0,r.rotation.set(this.place.cabeceo,0,this.place.balanceo,"YXZ"),r.position.set(0,.004,Math.max(0,l-2.2)).applyEuler(r.rotation),r.updateMatrixWorld(!0),f.toCar.value.copy(r.matrixWorld).invert(),f.axles.value.set(h/2,c/2),f.reach.value=l,f.lamp.value.fromArray(s.headlights?.[0]??[.53,.61,-2]),f.lamp.value.x=Math.abs(f.lamp.value.x),this.rain.uniforms.head.value.copy(f.lamp.value),this.offset=this.target=0,this.dirty=!0}mirror(t){const{eye:o,camera:s,model:n}=this,i=new K(0,1,0).applyQuaternion(n.quaternion),a=new K().setFromMatrixPosition(n.matrixWorld);if(!this.under){const u=t.extensions.has("EXT_color_buffer_float");this.under=new _e(Nt?512:1024,Nt?256:576,{type:u?ee:C2,generateMipmaps:!0,minFilter:be})}const r=2*(s.position.dot(i)-a.dot(i)),h=new K(0,0,-1).transformDirection(s.matrixWorld).reflect(i);o.position.copy(s.position).addScaledVector(i,-r),o.up.set(0,1,0).transformDirection(s.matrixWorld).reflect(i),o.lookAt(h.add(o.position)),o.updateMatrixWorld(),o.projectionMatrix.copy(s.projectionMatrix),o.projectionMatrix.elements[8]*=-1,o.projectionMatrixInverse.copy(o.projectionMatrix).invert();const c=this.ground.material.uniforms,l=t.getRenderTarget(),f=t.getClearAlpha(),d=this.halos.group.visible;c.toMirror.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse),c.mirror.value=null,this.ground.visible=this.halos.group.visible=this.rain.mesh.visible=!1,t.setRenderTarget(this.under),t.setClearAlpha(0),t.clear(),t.render(this.scene,o),t.setRenderTarget(l),t.setClearAlpha(f),this.ground.visible=this.rain.mesh.visible=!0,this.halos.group.visible=d,c.mirror.value=this.under.texture}draw(t,o,s){if(this.gap+=s,!this.dirty&&!this.photo&&(this.reduced||this.gap<.029))return;this.photo=!1;const n=Math.min(this.gap,.083);this.gap=0,this.clock+=n,this.offset+=(this.target-this.offset)*(1-Math.exp(-4.2*n));const i=this.camera,a=this.angle+this.offset,r=this.base,h=o<=1.05,c=Math.max(h?Math.max(4.88,5.32*o):o<1.38?7.12:6.68,3.59*o),l=this.car.dynamics.halfLength>2.7?1.2:1,f=h?.036:o<1.38?.195:.178,d=h?Math.max(-.012,.12-.164*o):-.026;i.position.set(-Math.sin(a)*r,this.place.ojo[1],-Math.cos(a)*r),i.lookAt(0,this.place.mira,0),i.fov=Ce.radToDeg(2*Math.atan(Math.min(c*l/(2*r*o),.95))),i.setViewOffset(o,1,-o*f,-d,o,1),i.updateMatrixWorld();const u={steer:.145,heave:0,time:this.clock*.33};this.ground.material.uniforms.time.value=this.clock,this.exterior.setFinish?.(null,1,.5,!0),this.exterior.update(u),this.halos.update(this.model,i,1,u,3,!0),this.rain.update(i,n,this.quality,t,this.model,null,!0),(!Nt||this.dirty)&&this.mirror(t),this.optics&&this.quality!=="low"?this.optics.draw(t,this.scene,i,this.sun,ds,{mode:3,focus:r-.4,aperture:.35,reset:this.dirty}):(t.clear(),t.render(this.scene,i)),this.dirty=!1}rest(){this.picture?.dispose(),this.under?.dispose(),this.under=null}}const bi=[[0,0],[-.25,.17],[.25,-.38],[-.375,-.054],[.125,.28],[-.125,-.26],[.375,.054],[-.32,.37],[.32,-.17]];function Or(e,t,o=1){if(!(t>0)||t>.107||!o)return 0;const s=Ce.smoothstep(Math.abs(e),2.6,15);return Math.min(2.4,.0128*o*s/t)}const Wr=`
  uniform bool activeHistory,seeCar;
  uniform mat4 worldPrevious,bodyPrevious,eyeToBody;
  uniform vec4 bodyBounds;
  bool carAt(vec4 p){
    if(!seeCar||p.z< -85.)return false;
    vec3 loc=(eyeToBody*p).xyz;
    return loc.y>.036&&loc.y<bodyBounds.y&&loc.z>bodyBounds.z&&loc.z<bodyBounds.w&&abs(loc.x)<bodyBounds.x;
  }
`,If=Wr+`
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
  }`,zn=()=>({value:new Mt}),yi=()=>new _e(1,1,{depthBuffer:!1,type:ee});class Vf{constructor(){this.uniforms={history:{value:null},worldPrevious:zn(),bodyPrevious:zn(),eyeToBody:zn(),shutterJitter:{value:new mt},activeHistory:{value:!1},seeCar:{value:!1},bodyBounds:{value:new Wt},reconstruction:{value:0}},this.before=yi(),this.after=yi(),this.basis=new Mt,this.body=new Mt,this.lens=new Mt,this.position=new K,this.orientation=new me,this.index=0,this.shiftX=0,this.shiftY=0,this.mode=-1}start(t,o,s,n,i,a=!1,r=s,h=n,c=1){const l=this.uniforms;t.updateMatrixWorld();const f=!a&&i===this.lastCar&&o===this.mode&&this.before.width===s&&this.before.height===n&&t.position.distanceToSquared(this.position)<12&&Math.abs(t.quaternion.dot(this.orientation))>.993;l.activeHistory.value=f,l.seeCar.value=!!i,i?.userData.shutterBounds?l.bodyBounds.value.copy(i.userData.shutterBounds):l.bodyBounds.value.set(.926,1.53,-2.21,2.31),this.index=f&&c>0?(this.index+1)%bi.length:0;const[d,u]=bi[this.index],m=c*d/r,p=c*u/h;l.shutterJitter.value.set(f?this.shiftX-m:0,f?this.shiftY-p:0),this.shiftX=m,this.shiftY=p,l.reconstruction.value=1-r/s,this.lens.copy(t.projectionMatrix),t.projectionMatrix.elements[8]+=2*m,t.projectionMatrix.elements[9]+=2*p,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),this.before.setSize(s,n),this.after.setSize(s,n),l.history.value=this.before.texture,f&&(l.worldPrevious.value.multiplyMatrices(this.basis,t.matrixWorld),i&&(i.updateMatrixWorld(),l.eyeToBody.value.copy(i.matrixWorld).invert().multiply(t.matrixWorld),l.bodyPrevious.value.multiplyMatrices(this.basis,this.body).multiply(l.eyeToBody.value)))}complete(t,o,s){this.basis.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s&&this.body.copy(s.matrixWorld),this.position.copy(t.position),this.orientation.copy(t.quaternion),t.projectionMatrix.copy(this.lens),t.projectionMatrixInverse.copy(this.lens).invert(),this.lastCar=s,this.mode=o;const n=this.before;this.before=this.after,this.after=n}dispose(){this.before.dispose(),this.after.dispose()}}function Ef(e,t,o,s){return!Number.isFinite(e)||!(t>0)?0:Math.min(1.75,Math.abs(e)/t*o*Or(e,o,s))}class qf{constructor(){this.uniforms={wheelGeometry:{value:new Wt},hubMotion:{value:Array.from({length:4},()=>new Wt)},hubProjection:{value:new Mt},rolling:{value:!1}}}update(t,o,s,n,i){const a=this.uniforms;if(a.rolling.value=!1,!o||!s?.tyres||!(n>0)||!i)return;const{track:r,wheelbase:h,wheelRadius:c,tyreWidth:l=.164}=s.spec;a.wheelGeometry.value.set(r*.5,h*.5,c,l*.5);for(let f=0;f<4;f++){const d=Ef(s.tyres[f].speed,c,n,i),u=s.wheelSteer[f];a.hubMotion.value[f].set(c+s.wheelDrop[f],Math.sin(u),Math.cos(u),d),d>.013&&(a.rolling.value=!0)}a.rolling.value&&a.hubProjection.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(o.matrixWorld)}}const Nf=`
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
`;function Of(){const o=new Float32Array(262144),s=ot(3541);for(const[a,r]of[[4,.43],[8,.255],[16,.155],[32,.104],[64,.056]]){const h=Float32Array.from({length:a**3},s),c=64/a,l=a*a,f=Array.from({length:64},(u,m)=>{const p=Math.floor(m/c),g=m/c-p;return[p,(p+1)%a,g*g*(3-2*g)]});let d=0;for(const[u,m,p]of f)for(const[g,y,x]of f){const b=u*l+g*a,v=u*l+y*a,w=m*l+g*a,S=m*l+y*a,M=(1-x)*(1-p),k=x*(1-p),C=(1-x)*p,_=x*p;for(const[z,A,D]of f){const P=h[z+b]*M+h[z+v]*k+h[z+w]*C+h[z+S]*_,j=h[A+b]*M+h[A+v]*k+h[A+w]*C+h[A+S]*_;o[d++]+=r*(P+(j-P)*D)}}}const n=Uint8Array.from(o,a=>Math.min(255,Math.max(0,128+398*(a-.5)))),i=new A2(n,64,64,64);return i.format=ta,i.minFilter=i.magFilter=Gt,i.wrapR=i.wrapS=i.wrapT=ae,i.unpackAlignment=1,i.needsUpdate=!0,i}class Wf{constructor(){const t=this.buffer=new _e(1,1,{type:ee,depthBuffer:!1,minFilter:Rn,magFilter:Rn});this.uniforms={air:{value:t.texture},airSize:{value:new mt},banks:{value:Of()},occluder:{value:null},toSun:{value:new Mt},eyeToWorld:{value:new Mt},hazeData:{value:new Wt},fogTint:{value:new ft},sunTint:{value:new ft}}}draw(t,o,s,n,i,a,r,h,c){const l=this.uniforms;if(!i.mist||!n.shadow.map||!t.shadowMap.enabled){l.hazeData.value.set(0,0,0,0);return}const f=i.mist<.001?5:3.5,d=Math.ceil(r/f),u=Math.ceil(h/f);this.buffer.setSize(d,u),qo(this.buffer,c,.026),l.airSize.value.set(d,u),l.occluder.value=n.shadow.map.texture,l.toSun.value.multiplyMatrices(n.shadow.matrix,s.matrixWorld),l.eyeToWorld.value.copy(s.matrixWorld),l.hazeData.value.set(i.mist,i.mistSun,i.mistLift,i.seconds),l.fogTint.value.copy(a.color),l.sunTint.value.copy(n.color),t.setRenderTarget(this.buffer),t.render(o,s)}}const Gf=`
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
`,$f=`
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
`,Yf=`
  varying vec2 uv0;
  void main(){
    uv0 = uv;
    gl_Position=vec4(position.xy,0.,1.);
  }
`,Jo=`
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
`,Xf=Jo+`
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
`,Hf=Jo+Wr+Nf+$f+`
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
`,Kf=Jo+`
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
`;class wi{constructor(t){const o=new ba(1,1,ya);this.samples=Math.min(2,t.capabilities.maxSamples),this.level=0,this.sceneBuffer=new _e(1,1,{samples:this.samples,type:ee,depthTexture:o}),this.shading=new _e(1,1,{depthBuffer:!1}),this.size=new mt,this.frames=new Vf,this.wheels=new qf,this.mist=new Wf,this.uniforms={...this.mist.uniforms,...this.wheels.uniforms,...this.frames.uniforms,lensShift:{value:new mt},cabin:{value:!1},inspection:{value:!1},radiance:{value:this.sceneBuffer.texture},contact:{value:this.shading.texture},depths:{value:o},texel:{value:new mt},slope:{value:new mt},clipPlanes:{value:new mt},light:{value:new K},shutter:{value:0},shafts:{value:0},wet:{value:0},focusMetres:{value:0},iris:{value:1}};const s=new Ft(2,2),n=(i,a)=>{const r=new At({vertexShader:Yf,fragmentShader:i,uniforms:this.uniforms,depthWrite:!1,depthTest:!1,toneMapped:a}),h=new et(s,r);h.frustumCulled=!1;const c=new ro;return c.add(h),c};this.ambient=n(Xf,!1),this.scatter=n(Jo+Gf,!1),this.accumulate=n(Jo+If,!1),this.finish=n(Hf,!0),this.interior=n(Kf,!0),this.interior.children[0].material.transparent=!0}sampling(t){if(t===this.level)return;this.level=t;const o=t?0:this.samples;this.sceneBuffer.samples!==o&&(this.sceneBuffer.dispose(),this.sceneBuffer.samples=o)}draw(t,o,s,n,i,a){const{vehicle:r=null,mode:h,focus:c=0,car:l=null,reset:f=!1,dt:d=0,blur:u=1,band:m=null,level:p=0}=a;this.sampling(p);const g=this.uniforms;g.cabin.value=!1,g.inspection.value=!1,g.radiance.value=this.sceneBuffer.texture,g.depths.value=this.sceneBuffer.depthTexture,t.getDrawingBufferSize(this.size);const{x:y,y:x}=this.size,b=or(p,y,x),v=Math.round(y*b),w=Math.round(x*b);this.frames.start(s,h,y,x,l,f,v,w,D2(r?.speed)),this.sceneBuffer.setSize(v,w),this.shading.setSize(Math.ceil(y/2),Math.ceil(x/2)),qo(this.sceneBuffer,m,.054),qo(this.frames.after,m,.048),qo(this.shading,m,.01),g.texel.value.set(1/v,1/w),g.lensShift.value.set(s.projectionMatrix.elements[8],s.projectionMatrix.elements[9]),g.slope.value.set(1/s.projectionMatrix.elements[0],1/s.projectionMatrix.elements[5]),g.clipPlanes.value.set(s.near,1-s.near/s.far),g.shutter.value=Or(r?.u??0,d,u),this.wheels.update(s,l,r,d,u),g.wet.value=i.wetness,g.focusMetres.value=c,g.iris.value=a.aperture??1,g.shafts.value=i.shaft,t.setRenderTarget(this.sceneBuffer),t.clear(),t.render(o,s),g.light.value.subVectors(n.position,n.target.position).transformDirection(s.matrixWorldInverse),this.mist.draw(t,this.scatter,s,n,i,o.fog,v,w,m),t.setRenderTarget(this.shading),t.render(this.ambient,s),t.setRenderTarget(this.frames.after),t.render(this.accumulate,s),this.frames.complete(s,h,l),g.texel.value.set(1/y,1/x),g.radiance.value=this.frames.before.texture,t.setRenderTarget(a.film?.frame||null),t.clear(),Ec(t,this.finish,s,m)}drawInterior(t,o,s,n=!1){const i=this.uniforms,a=this.interiorBuffer??=new _e(1,1,{samples:this.samples,type:ee,depthTexture:new ba(1,1,ya)}),{x:r,y:h}=t.getDrawingBufferSize(this.size);a.setSize(r,h),this.shading.setSize(Math.ceil(r/2),Math.ceil(h/2)),qo(this.shading,null),i.cabin.value=!0,i.inspection.value=n,i.lensShift.value.set(s.projectionMatrix.elements[8],s.projectionMatrix.elements[9]),i.radiance.value=a.texture,i.depths.value=a.depthTexture,i.texel.value.set(1/r,1/h),i.slope.value.set(1/s.projectionMatrix.elements[0],1/s.projectionMatrix.elements[5]),i.clipPlanes.value.set(s.near,1-s.near/s.far),t.setRenderTarget(a),t.setClearColor(0,0),t.clear(),t.render(o,s),t.setRenderTarget(this.shading),t.render(this.ambient,s),t.setRenderTarget(null),t.render(this.interior,s)}}function Zf(e,t){const o=e.target.position,{camera:s,mapSize:n}=e.shadow,i=new K().crossVectors(s.up,t).normalize(),a=new K().crossVectors(t,i).normalize();function r(h,c){const l=o.dot(h);o.addScaledVector(h,Math.round(l/c)*c-l)}r(i,(s.right-s.left)/n.x),r(a,(s.top-s.bottom)/n.y),e.position.copy(o).add(t)}function Qf(e,t,o){const{camera:s}=e.shadow,n=s.right-s.left,i=s.top-s.bottom,a=new K().crossVectors(s.up,t).normalize(),r=new K().crossVectors(t,a).normalize(),h=.05*Math.min(n,i),c=new K;return(l,f=!1)=>{const d=e.target.position,u=f||l.distanceToSquared(d)>h*h;return u&&(d.copy(l),Zf(e,t)),c.subVectors(l,d),o.set(.5+c.dot(a)/n,.5+c.dot(r)/i),u}}function Jf(e){const t=Bt(672,966,e)*(1-Bt(1009,1212,e)),o=Bt(1280,1460,e)*(1-Bt(1460,1635,e)),s=Bt(1590,1734,e)*(1-Bt(1755,1870,e)),n=Bt(1800,2300,e);return Math.min(1,.018+.112*t+.252*o+.58*s+.982*n)}class t4{constructor(t,o,s,n,i){this.scene=s,this.track=t,this.base=o,this.sun=n,this.bounce=i,this.live={...o,seconds:0,opening:0,mist:0,mistLift:0,mistSun:0},this.cold=new ft(o.sunColor),this.warm=new ft(16762484),this.rainFog=new ft(o.fog),this.afterFog=new ft(9931895),this.blue=new ft(o.sky),this.fill=new ft(15000814),this.sample(0)}sample(t,o=0){const s=this.scene.fog,n=this.live,i=this.base;n.seconds=o;const a=this.track.sample(t);if(n.mistLift=a.y,this.track.id==="santa"&&!this.track.layby){const r=n.opening=Jf(t),h=Math.sqrt(r),c=Bt(696,954,t)*(1-Bt(1082,1357,t)),l=Bt(1960,2150,t)*(1-Bt(2310,2440,t));n.sun=i.sun+r*4.37,n.bounce=i.bounce-.27*r,n.environment=i.environment-.114*r,n.shaft=.042+.047*r,n.leaf=i.leaf+.076*r,n.mist=.00123+.0022*c+.0046*r+.0057*l,n.mistSun=.075+1.62*r,this.scene.environmentIntensity=n.environment,s.color.lerpColors(this.rainFog,this.afterFog,h*.91),s.density=i.density*(1-.49*r),this.sun.color.lerpColors(this.cold,this.warm,Math.min(1,h*1.38)),this.sun.intensity=n.sun,this.bounce.intensity=n.bounce,this.bounce.color.lerpColors(this.blue,this.fill,h)}else if(this.track.id==="bicaz"){const r=Bt(1010,1230,t)*(1-Bt(2710,2950,t)),h=Bt(316,336,t)*(1-Bt(392,411,t));n.opening=.54*(1-h),n.mist=(46e-5+.00117*r)*(1-.97*h),n.mistSun=.89+r*.33}else if(this.track.id==="apuseni")n.opening=.52,n.mist=79e-5,n.mistSun=.95;else if(this.track.id==="balea")n.mist=32e-5,n.mistSun=.28;else if(i.cloud){const r=Bt(i.cloud.from,i.cloud.full,a.y+this.track.datum);n.sun=i.sun+(i.cloud.sun-i.sun)*r,n.shaft=i.shaft*(1-.7*r),s.density=i.density+(i.cloud.density-i.density)*r*r,this.sun.intensity=n.sun}return n}}function Io(e,t){let o=0,s=1;for(;e>0;)s/=t,o+=s*(e%t),e=Math.floor(e/t);return o}function e4(e,t,o,s){if(!e)return{time:0,lensX:0,lensY:0,pixelX:0,pixelY:0};const n=e+1>>1,i=e&1?1:-1,a=Math.PI*Io(n,3),r=o>0?i*t/(2e3*o)*Math.sqrt(Io(n,5)):0;return{lensX:r*Math.cos(a),lensY:r*Math.sin(a),pixelX:i*(Io(n,7)-.5),pixelY:i*(Io(n,11)-.5),time:s>0?i*.5*Io(n,2)/s:0}}function o4(e,t,o,s,n){e.translateX(t.lensX),e.translateY(t.lensY);const i=e.projectionMatrix.elements;i[8]+=2*t.pixelX/s-i[0]*t.lensX/o,i[9]+=2*t.pixelY/n-i[5]*t.lensY/o,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}const s4=`
  varying vec2 coord;
  void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
`,n4=`
  uniform sampler2D frame;
  uniform float fraction;
  varying vec2 coord;
  void main(){
    gl_FragColor=vec4(texture2D(frame,coord).rgb,fraction);
  }
`,a4=`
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
`;class i4{constructor(){const t=()=>new _e(1,1,{depthBuffer:!1,type:ee});this.frame=t(),this.image=t(),this.samples=0,this.uniforms={frame:{value:this.frame.texture},film:{value:this.image.texture},sensitivity:{value:1},fraction:{value:1}},this.quad=new Ft(2,2);const o=(s,n)=>{const i=new At({vertexShader:s4,fragmentShader:s,uniforms:this.uniforms,depthTest:!1,depthWrite:!1,transparent:n,toneMapped:!n,blending:n?T2:j2}),a=new ro,r=new et(this.quad,i);return r.frustumCulled=!1,a.add(r),a};this.expose=o(n4,!0),this.display=o(a4,!1)}size(t,o){(this.frame.width!==t||this.frame.height!==o)&&(this.samples=0,this.frame.setSize(t,o),this.image.setSize(t,o))}add(t,o){t.setRenderTarget(this.image),this.samples||t.clear(),this.uniforms.fraction.value=1/++this.samples,t.render(this.expose,o),t.setRenderTarget(null)}show(t,o,s){this.uniforms.sensitivity.value=Math.pow(2,s),t.setRenderTarget(null),t.clear(),t.render(this.display,o)}dispose(){this.quad.dispose(),this.expose.children[0].material.dispose(),this.display.children[0].material.dispose(),this.frame.dispose(),this.image.dispose()}}const us=[{name:"Front",angle:-155,elevation:2.4,radius:7.7,focal:45},{name:"Rear",angle:27,elevation:6,radius:7.94,focal:44},{name:"Profile",angle:-88,elevation:1.55,radius:8.9,focal:51},{name:"Overhead",angle:148,elevation:48,radius:13.9,focal:42},{name:"Close-up",angle:-158,elevation:4,height:.62,pan:-1.64,radius:4.7,focal:78}],ps=[{id:"focal",label:"Lens",values:[16,20,24,28,32,35,38,40,42,44,45,48,50,51,55,60,65,70,75,78,80,85,90,100,110,120,135,150],format:e=>e+" mm"},{id:"aperture",label:"Aperture",values:[1.2,1.4,1.8,2,2.8,4,5.6,8,11,16,0],format:e=>e?"ƒ/"+e:"All in focus"},{id:"shutter",label:"Shutter",values:[0,2e3,1e3,500,250,125,80,60,40,30],format:e=>e?"1/"+e:"Freeze"},{id:"ev",label:"Exposure",values:Array.from({length:13},(e,t)=>(t-6)/3),format:e=>(e>0?"+":"")+e.toFixed(1)+" EV"},{id:"roll",label:"Roll",values:Array.from({length:51},(e,t)=>t-25),format:e=>(e>0?"+":"")+e+"°"}],Sn=["Car","Near side","Far side","Landscape"];function r4(e,t){return t===3?90:Math.max(.61,e+(t===1?-.86:t===2?.86:0))}const ms=41,c4=[[1,0,1],[-1,0,1],[1,8,1],[-1,8,1],[1,0,.68],[-1,0,.68],[1,16,1],[-1,16,1],[1,1,.42],[-1,1,.42],[1,25,.64],[-1,25,.64],[1,-3,.34],[-1,-3,.34]];function Gr(e,t){const o=t.halfWidth*.83,s=t.halfLength*.818;return[[0,.77,0],[0,.54,s],[0,.54,-s],[0,1.27,.26],[o,.51,s],[-o,.51,s],[o,.51,-s],[-o,.51,-s],[o,.48,0],[-o,.48,0]].map(n=>new K(...n).applyQuaternion(e.quaternion).add(e.position))}function $r(e,t,o,s=1/0){let n=0;for(let i=0;i<t.length&&n<s;i++)o(e,t[i])&&(n+=i<4?3:1);return n}function l4(e,t,o,s){if(!s)return;const n=e.v*s,i=-e.u*s;o.translateX(n),o.translateZ(i),o.rotateY(-e.rate*s),t.wheelSpin=e.wheelSpin.map((a,r)=>a+e.tyres[r].speed*s/e.spec.wheelRadius),e.wiper.running&&(t.sweep=lt(t.sweep+s/e.wiper.duration,Math.floor(t.sweep),Math.floor(t.sweep)+1))}class f4 extends F2{constructor(t){super(),this.hdr=t,this.film=t?new i4:null,this.done=0,this.dirty=!0,this.ev=0,this.aperture=2.8,this.shutter=125,this.targetPlane=0,this.setPose(0)}setPose(t){this.index=(t+us.length)%us.length,this.replayLens=!1,this.reset(),Object.assign(this,us[this.index]),this.findAngle=!0,this.depth=!1,this.targetPlane=0,this.invalidate()}fromTripod(t,o,s){const n=o.position.clone().sub(t.target).applyQuaternion(s.quaternion.clone().invert());this.angle=Math.atan2(n.x,n.z)*180/Math.PI,this.radius=n.length(),this.elevation=Math.asin(n.y/this.radius)*180/Math.PI,this.height=t.height,this.pan=t.pan,this.roll=t.roll,this.frameX=t.frameX,this.frameY=t.frameY;const i=o.aspect<1.38?1.38/o.aspect:1;this.focal=t.focal*i,this.replayLens=!0,this.findAngle=!1,this.invalidate()}change(t,o){if(t==="pose"){this.setPose(this.index+o);return}if(t==="focus")this.targetPlane=(this.targetPlane+o+Sn.length)%Sn.length;else{const s=ps.find(i=>i.id===t);if(!s)return;let n=s.values.indexOf(this[t]);if(n<0){const i=s.values.findIndex(a=>a>this[t]);n=(i<0?s.values.length:i)-(o>0?1:0)}this[t]=s.values[lt(n+o,0,s.values.length-1)]}t==="ev"?this.dirty=!0:this.invalidate()}get progress(){return this.done/ms}get controls(){const o=(this.hdr?ps:ps.filter(({id:s})=>!["aperture","shutter"].includes(s))).map(({id:s,label:n,format:i,values:a})=>({id:s,label:n,text:i(s==="focal"?Math.round(this[s]):this[s]),first:this[s]===a[0],last:this[s]===a.at(-1)}));return this.hdr&&o.splice(2,0,{id:"focus",label:"Focus",text:Sn[this.targetPlane]}),[{id:"pose",label:"Camera",text:this.replayLens?"Replay":us[this.index].name},...o]}orbit(t,o,s=!1){s?(this.frameX=lt(this.frameX+t,.108,.892),this.frameY=lt(this.frameY+o,.125,.875)):(this.angle=(this.angle+t*248)%360,this.elevation=lt(this.elevation+o*101,-12,84)),this.invalidate()}dolly(t){this.radius=lt(this.radius*Math.exp(t),2.72,this.replayLens?96:24),this.invalidate()}invalidate(){this.film&&(this.film.samples=0),this.done=0,this.dirty=!0}avoidObstacles(t,o,s,n){const{angle:i,radius:a,elevation:r,focal:h}=this,c=Gr(o,s.spec),l=ps[0].values;let f,d=1/0;for(const[u,m,p]of c4){this.angle=u*i,this.elevation=lt(r+m,-12,84),this.radius=Math.max(2.94,a*p),super.place(t,o,s,n);const g=$r(t.position,c,n.blocked,d);if(g>=d)continue;const y=h*this.radius/a;if(this.focal=l.reduce((x,b)=>Math.abs(x-y)<Math.abs(b-y)?x:b),d=g,f={angle:this.angle,elevation:this.elevation,radius:this.radius,focal:this.focal},g===0)break}Object.assign(this,f)}place(t,o,s,n){this.findAngle&&n?.blocked&&this.avoidObstacles(t,o,s,n),this.findAngle=!1,super.place(t,o,s,n),t.aspect<1.38&&(t.fov=2*Math.atan(Math.tan(t.fov*Math.PI/360)*1.38/t.aspect)*180/Math.PI),this.focusDepth=r4(t.position.distanceTo(this.target),this.targetPlane)}expose(t,o,s,n,i){const a=this.ray;t.position.sub(o.position),l4(s,n,o,a.time),t.position.add(o.position),sr(t,this),o4(t,a,this.focusDepth,i.width,i.height)}capture(){this.requested=!0}draw(t,o,s){const n=t.r,i=n.domElement;let a=this.done>=ms;if(!(!this.dirty&&!this.requested&&a)){if(!a||!this.hdr){this.film&&this.film.size(i.width,i.height),this.ray=e4(this.done,this.focal,this.aperture,this.shutter);const r=n.toneMappingExposure;this.hdr||(n.toneMappingExposure*=Math.pow(2,this.ev));try{t.draw(o,2,0,0,this)}finally{n.toneMappingExposure=r}this.done=this.hdr?this.film.samples:ms,a=this.done>=ms}if(this.film?.show(n,t.cam,this.ev),this.dirty=!1,a&&this.requested){this.requested=!1;const r=o.track.name+" "+Math.round(o.s)+"m "+Math.round(this.focal)+"mm";L2(i,r,h=>s(h?"Photo captured":"Capture unavailable"))}}}dispose(){this.film?.dispose()}}const h4={balea:[[384,4.07,1.19],[595,10.5,13],[843,-9,12],[1752,11.3,9.3],[1875,-9,14],[2069,11,15],[2295,-4.36,1.15],[2609,5.63,2.1],[2847,11,12],[3029,-6.2,1.86],[3177,10,7.8]],santa:[[341,-5,.81],[1030,-5.24,2.77],[1270,5.75,2.53],[2292,-4.21,.92],[2652,-5.6,1.35],[2861,4.62,3.8],[3064,-4.77,1.01],[3186,-5.6,2.1]],bicaz:[[324,3.8,.87],[415,-3.96,1.24],[612,-8.4,7],[806,10,6],[1375,4.92,1.13],[1955,-5.24,2.53],[2338,-4.43,1.38],[2700,3.7,.67]],dobrogea:[[160,7.8,1.4],[485,-9,4.5],[1217,7,.8],[1489,-5,1.1],[2170,14,7.7],[2352,11,5.8],[3178,-7,1.74]],apuseni:[[156,5.13,1.31],[622,-7,4.14],[1e3,7.44,6],[1810,4.7,.74],[2415,6.8,1.8],[2676,9.3,4.89],[2917,6.43,2.03],[3167,-6.2,1.37],[3482,5.6,1.21]]},Mi=[4.25,4.14,4.71,3.8,5.42,4.02,4.95,3.91,4.46],ki=[null,null,3,null,null,1,null,2,null,null,0,null,null,3],zi=e=>Math.round(e*Ds),Oo=(e,t,o)=>e.sample(t.start+(t.end-t.start)*o);function d4(e){const t=[];let o=e.start;for(const s of[...e.cuts,e.tick]){const n=t.length;for(;o<s;){const i=t.length,a=e.sample(o),r=Math.min(Mi[i%Mi.length],Math.max(3,76/Math.max(1,Math.abs(a.u))));let h=Math.min(s,o+zi(r));const c=s-h;c>0&&c<zi(1.86)&&(r+c/Ds<5.4?h=s:h=Math.floor((o+s)/2)),t.push({start:o,end:h,index:i,opening:i===n,closing:h===s}),o=h}}return t}const go=new K,_n=new K,Si=new me,gs=new K;function u4(e,t,o){Si.copy(e.quaternion).invert();let s=0;for(let n=0;n<8;n++){gs.set((n&1?1:-1)*(o.halfWidth+.105),n&2?1.46:0,(n&4?1:-1)*(o.halfLength+.048)).applyQuaternion(t.quaternion).add(t.position).sub(e.position).applyQuaternion(Si);const i=Math.max(Math.abs(gs.x)/e.aspect,Math.abs(gs.y));s=Math.max(s,i/Math.max(.15,-gs.z))}return .846*10.125/s}class p4 extends R2{constructor(t,o,s,n=!1){super({station:t,side:o,rise:s,height:.786,pan:-.13,frameY:.51}),this.broadcast=!0,this.wide=n,this.mic={}}place(t,o,s,n){super.place(t,o,s,n);const i=go.subVectors(t.position,this.target).length(),a=this.wide?.73:1,r=4.46*i/Math.sqrt(1+(i/26)**2),h=Math.min(1,t.aspect*9/16),c=lt(r*a,5,109)*h,l=u4(t,o,s.spec);this.focal=c/(1+(c/l)**10)**.1,t.fov=2*Math.atan(10.125/this.focal)*180/Math.PI,this.focus=this.wide?0:i,go.normalize(),_n.set(s.v,0,-s.u).applyQuaternion(o.quaternion);const f=s.track.sample(this.station).heading;this.mic.distance=i,this.mic.radial=_n.dot(go),this.mic.pan=Math.sign(this.side)*(go.z*Math.cos(f)-go.x*Math.sin(f)),this.mic.front=_n.set(0,0,-1).applyQuaternion(o.quaternion).dot(go),this.mic.listener??={track:s.track,s:this.station,offset:this.side,yaw:-Math.sign(this.side)*Math.PI*.5,cover:B2(s.track,this.station)}}}const m4=[.48,.06,.94,.28,.7,.001,.999];function g4(e,t,o,s){const n=new je;return m4.map(i=>(ge(n,Oo(e,t,i),s),Gr(n,o)))}function x4(e,t,o){const s=new je,n=[],i=t.end-.001;for(let a=t.start;ge(s,e.sample(a),o),n.push(new K(0,.786,-.13).applyQuaternion(s.quaternion).add(s.position)),a!==i;a=Math.min(i,a+8));return n}function v4(e,t){const o=new K,s=new K;for(let n=1;n<e.length;n++){o.subVectors(e[n],e[n-1]),s.subVectors(t,e[n-1]);const i=lt(s.dot(o)/Math.max(1e-5,o.lengthSq()),0,1);if(s.addScaledVector(o,-i).lengthSq()<3.05**2)return!0}return!1}function b4(e,t,o,s,n){const i=Oo(e,t,0),a=Oo(e,t,.999),r=Oo(e,t,.5),[h,c]=[Math.min(i.s,a.s),Math.max(i.s,a.s)],l=s.gallery&&c>s.gallery[0]&&h<s.gallery[1],f=h4[s.id]?.find(([D])=>D>=h&&D<c),d=a.s<i.s?-1:1,u=c-h<7,{index:m,opening:p,closing:g}=t,y=ki[m%ki.length];if(!p&&!g&&!f&&!u&&y!==null)return{mode:y};const x=m%2?1:-1,b=s.width*.5,v=f?.[0]??(p?Math.max(i.s+8,a.s-3):u?r.s+7.3*x:g?a.s-8*d:Oo(e,t,[.58,.44,.69,.38][m%4]).s),w=f?.[1]??x*(b+[1.72,.52,1.23,2.36][m%4]),S=f?.[2]??(p?.75:l?1.66:[1.37,.79,3.4,1.59,2.57][m%5]),M=[[v,w,S],[v,-w,S],[v+3.4,x*(b+.5),1.87],[v-3.1,-x*(b+.78),2.71],[r.s,x*(b+.29),3.7],[r.s,-x*(b+.38),3.21],[r.s,0,l?3.96:11.6]];if(p&&i.s<3&&c<40){const D=c<6?6.75:Math.max(18,c-1);M.unshift([D,-b+.09,1.08],[D,b-.12,1.18])}l&&M.unshift([v,4.02,1.51],[r.s,-4.28,1.64]);const k=g4(e,t,n,s),C=new K,_=x4(e,t,s);let z=1/0,A;for(const[D,P,j]of M){const T=new p4(D,P,j,j>4.5);if(T.anchor(C,s,o),v4(_,C))continue;let L=0;for(const F of k){if(C.distanceToSquared(F[0])<10.89){L=1/0;break}if(o.blocked&&(L+=$r(C,F,o.blocked,z-L)),L>=z)break}if(!(L>=z)&&(z=L,A=T,!L))break}return!A||z>7?{mode:m%2?3:2}:{mode:2,shot:A}}class y4{constructor(t,o){this.tape=t,this.world=o,this.clips=d4(t)}at(t){const o=this.clips.find(i=>i.end>t)??this.clips.at(-1);if(!o)return{mode:2};const{spec:s,track:n}=this.tape.chapters[0].state;return o.camera??=b4(this.tape,o,this.world,n,s)}}const Yr=2;function Xr(e,{wheelRadius:t,tyreWidth:o=.155,track:s,wheelbase:n,pickup:i}){const a=[],r=[],h=[],c=[];function l(d,u){const{position:m,normal:p}=d.attributes,g=new Map,y=new Uint32Array(m.count),x=[],b=a.length/3,v=u<0?120:u<.5?i?19:25:31;for(let M=0;M<m.count;M++){const k=m.getX(M),C=m.getY(M),_=m.getZ(M),z=Math.round(k*v)+512*(Math.round(C*v)+512*Math.round(_*v));let A=g.get(z);A===void 0?(A=a.length/3,g.set(z,A),a.push(k,C,_),r.push(p.getX(M),p.getY(M),p.getZ(M)),h.push(u,0),x.push(1)):(a[A*3]+=k,a[A*3+1]+=C,a[A*3+2]+=_,r[A*3]+=p.getX(M),r[A*3+1]+=p.getY(M),r[A*3+2]+=p.getZ(M),x[A-b]++),y[M]=A}for(let M=0;M<x.length;M++){const k=(M+b)*3;for(let C=0;C<3;C++)a[k+C]/=x[M];Math.hypot(r[k],r[k+1],r[k+2])<1e-5&&(r[k+1]=1)}const w=d.index?.array||null,S=new Set;for(let M=0;M<(w?.length||m.count);M+=3){const k=y[w?w[M]:M],C=y[w?w[M+1]:M+1],_=y[w?w[M+2]:M+2];if(k===C||k===_||C===_)continue;const z=Math.min(k,C,_),A=Math.max(k,C,_),D=k+C+_-A-z,P=(z*65536+D)*65536+A;S.has(P)||(S.add(P),c.push(k,C,_))}}for(const d of e)l(d.geometry,d.tone);for(const d of[-1,1])for(const u of[-1,1])for(const[m,p,g]of[[t,o-.008,.05],[t*.593,o+.005,.53],[t*.216,o+.022,.88]]){const y=new Wo(m,m,p,28).rotateZ(Math.PI/2).translate(d*s*.5,t,u*n*.5),x=h.length;l(y,g);for(let b=x+1;b<h.length;b+=2)h[b]=1;y.dispose()}const f=new It;return f.setAttribute("position",new wt(a,3)),f.setAttribute("normal",new wt(r,3)),f.setAttribute("ink",new wt(h,2)),f.setIndex(c),f.normalizeNormals(),f.computeBoundingSphere(),f.boundingSphere.radius+=.42,f}const w4=`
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
  }`,M4=`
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
  }`;function k4(e){return Ce.smoothstep(e,3.8,10.2)*(1-Ce.smoothstep(e,65,108))}function z4(e){const t=Math.abs(e);return Ce.lerp(.3,1,Ce.smoothstep(t,2.5,9))*(1-Ce.smoothstep(t,170,260))}class Os{constructor(t,o){const{panels:s,ride:n}=t.silhouette();this.geometry=Xr(s,o);const i=this.uniforms={hub:{value:new K(o.track*.5,o.wheelbase*.5,n)},chassis:{value:new Wt},fade:{value:0},stopLight:{value:0}},a=this.root=new Xt;a.name="Personal best",a.visible=!1;for(const r of[!0,!1]){const h=new At({uniforms:i,vertexShader:w4,fragmentShader:r?"void main(){gl_FragColor=vec4(0.);}":M4,side:it,transparent:!0,forceSinglePass:!0,depthWrite:r,colorWrite:!r,depthFunc:r?U2:I2}),c=new et(this.geometry,h);c.renderOrder=r?11:12,c.layers.set(Yr),a.add(c)}}update(t,o,s=!1,n=!1){const i=o?o.s-t.s:0,a=!o||s&&n&&Math.abs(i)<4&&Math.abs(o.offset-t.offset)<1.7?0:(s?z4:k4)(i);this.root.visible=a>0,a&&(ge(this.root,o,t.track),this.uniforms.fade.value=a,this.uniforms.chassis.value.set(o.roll,o.pitch,o.heave,o.steer),this.uniforms.stopLight.value=Math.min(1,o.brake*2.7))}dispose(){this.root.removeFromParent(),this.geometry.dispose(),this.root.children.forEach(t=>t.material.dispose())}}function Hr(e,t,o){return Math.abs(t.s-e.s)<2*o.halfLength+.5&&Math.abs(t.offset-e.offset)<2*o.halfWidth+.15}class S4{constructor(t,o,s){this.car=t,this.body=o,this.ghost=new Os(s,t.dynamics),this.spin=0,o&&(o.root.visible=!1)}addTo(t){t.add(this.ghost.root),this.body&&t.add(this.body.root)}update(t,o,s,n=0,i=!1){const{body:a}=this,r=o&&Hr(t,o,this.car.dynamics),h=!!o&&!!a&&!r;this.ghost.update(t,h?null:o,!0,i),a&&(a.root.visible=h&&Math.abs(o.s-t.s)<900,a.root.visible&&(ge(a.root,o,t.track),this.spin=(this.spin+o.speed*s/this.car.dynamics.wheelRadius)%(Math.PI*2),a.setFinish?.(null,n,0,o.lights),a.update({steer:o.steer,brake:lt(o.brake,0,1),roll:o.roll,pitch:o.pitch,heave:o.heave,rainClock:t.view?.rainClock,spin:this.spin,speed:Math.abs(o.speed)*3.6,gear:1})))}dispose(){this.ghost.dispose();const{body:t}=this;t&&(t.root.removeFromParent(),t.root.traverse(o=>{o.geometry?.dispose();for(const s of[o.material].flat())s?.dispose()}))}}const _4={south:6.5,north:6.3,autopista:6.9},ie=5.9,xo=1;let vo;function _i(){if(vo)return vo;const e=document.createElement("canvas"),t=e.getContext("2d");return e.width=1024,e.height=400,t.fillStyle="#14181b",t.fillRect(0,0,1024,400),t.fillStyle="#ffc329",t.fillRect(14,14,996,372),t.fillStyle="#14181b",t.textAlign="center",t.textBaseline="middle",t.font='italic 800 190px "Barlow Condensed",Impact,sans-serif',t.fillText("RADAR",512,140,940),t.font='800 92px "Barlow Condensed",Impact,sans-serif',t.fillText("RANKING DE LOS VALIENTES",512,300,940),vo=new ea(e),vo.colorSpace=Kt,vo.anisotropy=8,vo}class C4{constructor(t,o){const{track:s,course:n}=t;this.root=new Xt,this.root.name="Speed cameras",this.parts=[],this.posts=[],this.lights={},this.course=n;const i=(l,f=!0)=>{const d=new kt(l);return f&&(d.onBeforeCompile=u=>t.receiveLamps(u)),this.parts.push(d),d},a=i({color:9278873,roughness:.42,metalness:.55}),r=i({color:15001315,roughness:.5}),h=i({color:790547,roughness:.12,metalness:.3}),c=i({map:_i(),roughness:.55});o.lamps&&(c.emissive.set(16777215),c.emissiveMap=_i(),c.emissiveIntensity=.22);for(const[l,{way:f,s:d}]of Object.entries(V2)){const u=E2.find(M=>M.id===l),m=u?.sample(d);if(!m||u.land!==s.land)continue;const p=new Xt,g=(u.datum??0)-(s.datum??0),y=_4[f];p.position.set(m.x,m.y+g,m.z),p.rotation.y=-m.heading;const x=m.x+Math.cos(m.heading)*y,b=m.z+Math.sin(m.heading)*y,v=t.ground(x,b)-p.position.y-.3,w=(M,k,...C)=>{const _=new et(M,k);return _.position.set(...C),_.castShadow=_.receiveShadow=!0,this.parts.push(M),p.add(_),_};w(new Wo(.075,.12,ie+.35-v,14),a,y,(ie+.35+v)/2,0),w(new Wo(.055,.075,y-xo+.1,12).rotateZ(Math.PI/2),a,(y+xo)/2,ie,0),w(new ke(.34,.9,.26),r,y-.02,v+1.75,.16);for(const M of[xo+.35,xo+1.15])w(new ke(.26,.24,.52),r,M,ie-.24,.12),w(new ke(.32,.03,.62),a,M,ie-.1,.14),w(new Wo(.075,.075,.05,18).rotateX(Math.PI/2),h,M,ie-.25,.4);w(new ke(.3,.2,.16),h,xo+.75,ie-.25,.2),w(new ke(2.5,1,.05),a,y-1.9,ie-.12,.1),w(new Ft(2.46,.96),c,y-1.9,ie-.12,.13).castShadow=!1;const S=new Fn(new Ei({color:16777215,map:P4(),blending:Te,transparent:!0,depthWrite:!1,fog:!1}));S.position.set(xo+.75,ie-.25,.35),S.scale.setScalar(7),S.visible=!1,this.parts.push(S.material),this.lights[f]=S,p.add(S),this.root.add(p),n&&this.posts.push(n.post({x,y:p.position.y+v,z:b},.12,ie-v,"steel"))}}fire(t){this.lights[t]&&(this.lights[t].fired=performance.now())}update(t){if(yo&&t)for(const o of this.root.children)o.visible=o.position.distanceToSquared(t)<450**2;for(const o of Object.values(this.lights)){const s=o.fired?(performance.now()-o.fired)/1e3:1;o.visible=s<.3,o.material.opacity=1-s/.3}}dispose(){this.root.removeFromParent();for(const t of this.parts)t.dispose();for(const t of this.posts)this.course.drop(t)}}let Cn;function P4(){if(Cn)return Cn;const e=document.createElement("canvas"),t=e.getContext("2d");e.width=e.height=128;const o=t.createRadialGradient(64,64,0,64,64,64);return o.addColorStop(0,"#fff"),o.addColorStop(.12,"#ffffffd0"),o.addColorStop(.4,"#ffffff30"),o.addColorStop(1,"#fff0"),t.fillStyle=o,t.fillRect(0,0,128,128),Cn=new ea(e)}let Ci;function A4(){return Ci??=Xe("/circunvalar/trafico.bin","Missing city traffic").then(D4).catch(e=>{throw Ci=null,e})}function D4(e){const t=new DataView(e).getUint32(0,!0),o=4+t,{scale:s,models:n}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));return nr.map(({name:i})=>{const a=n.find(r=>r.name===i);return{...a,scale:s,lods:a.lods.map(r=>({position:new Int16Array(e,o+r.position,r.count*3),normal:new Int8Array(e,o+r.normal,r.count*3),color:new Uint8Array(e,o+r.color,r.count*4),hub:new Int16Array(e,o+r.hub,r.count*2),index:new Uint16Array(e,o+r.index,r.indices)}))}})}const T4=46,j4=560,Pn=[-1,1],Pi=[1],F4=`
  attribute vec4 skin;
  attribute vec2 hub;
  attribute vec3 tint;
  attribute vec4 state;
  varying vec3 vSkin,vGlow;
  varying float vKind;
`,L4=`
  float spin=state.z;
  mat2 roll=mat2(cos(spin),sin(spin),-sin(spin),cos(spin));
  bool wheel=hub.x>0.;
`;function R4(e){const t=new kt({roughness:.5,metalness:0,side:it,envMapIntensity:1});return t.name="City traffic",t.onBeforeCompile=o=>{e(o),o.vertexShader=F4+o.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        ${L4}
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
 totalEmissiveRadiance+=vGlow;`)},t}const Vo=new Mt,Eo=new Ws(0,0,0,"YXZ"),xs=new me,vs=new K,Ai=new K(1,1,1),bs=new ft,ys=new K;class B4{constructor(t,o,s,n=48,i=!0){this.library=t,this.root=new Xt,this.root.name="City traffic",this.dark=s.night?1:s.sunAt&&!s.noon?.7:s.rain?.55:0,this.material=R4(a=>o.receiveLamps(a,.75)),this.rich=i,this.meshes=t.map(a=>a.lods.map((r,h)=>{const c=new It,l=1/a.scale,f=new Float32Array(r.position.length),d=new Float32Array(r.hub.length);r.position.forEach((y,x)=>{f[x]=y*l}),r.hub.forEach((y,x)=>{d[x]=y*l}),c.setAttribute("position",new Ct(f,3)),c.setAttribute("normal",new Ct(r.normal,3,!0)),c.setAttribute("skin",new Ct(r.color,4,!0)),c.setAttribute("hub",new Ct(d,2)),c.setIndex(new Ct(r.index,1));const u=h?n:12,m=new ao(new Float32Array(u*3),3),p=new ao(new Float32Array(u*4),4);m.setUsage(ne),p.setUsage(ne),c.setAttribute("tint",m),c.setAttribute("state",p);const g=new Ht(c,this.material,u);return g.instanceMatrix.setUsage(ne),g.count=0,g.frustumCulled=!1,g.castShadow=!h,g.receiveShadow=!0,this.root.add(g),g})),this.contact=Kr(n),this.glow=V4(n*4+4),this.root.add(this.contact,this.glow),this.cameras=new C4(o,s),this.root.add(this.cameras.root)}update(t,o,s){if(this.root.visible=!!t,!t)return;this.cameras.update(o.position);for(const l of this.meshes)for(const f of l)f.count=0;const n=Math.sin(s*9.4)>-.1,{position:i,color:a}=this.glow.geometry.attributes;let r=0,h=0;const c=(l,f,d,u,m)=>{ys.set(l[0]*f,l[1],l[2]).applyMatrix4(Vo),i.setXYZ(h,ys.x,ys.y,ys.z),a.setXYZ(h++,d,u,m)};for(const l of t.cars){if(!l.active)continue;const f=t.pose(l),d=this.library[l.model];vs.set(f.x,f.y+.01,f.z);const u=vs.distanceTo(o.position);if(u>j4)continue;const m=l.hurt>0?0:Math.max(-.035,Math.min(.035,-(l.pull??0)*.006)),p=Math.sin(l.yaw),g=Math.cos(l.yaw);if(Eo.set(Math.atan(f.slope*g+f.bank*p),-f.bearing,Math.atan(f.bank*g-f.slope*p)),xs.setFromEuler(Eo),Vo.compose(vs,xs,Ai),r<this.contact.instanceMatrix.count&&u<200){const k=nr[l.model];this.contact.setMatrixAt(r++,U4.copy(Vo).multiply(I4.makeScale(k.halfWidth*(k.bike?1.7:2.5),1,k.halfLength*2.3)))}(m||l.lean)&&(Eo.x+=m,Eo.z-=l.lean??0,xs.setFromEuler(Eo),Vo.compose(vs,xs,Ai));const y=this.meshes[l.model],x=u<(this.rich?T4:26)&&y[0].count<y[0].instanceMatrix.count?y[0]:y[1],b=x.count;if(b>=x.instanceMatrix.count)continue;x.count++,x.setMatrixAt(b,Vo),bs.setHex(l.paint);const v=l.hurt>0?n?2:0:n?l.signal:0,{tint:w,state:S}=x.geometry.attributes;if(w.setXYZ(b,bs.r,bs.g,bs.b),S.setXYZW(b,l.brake,v,-l.spin/d.radius%(Math.PI*2),this.dark),d.beacon&&h+2<=i.count)for(const k of Pn){const C=Math.max(0,Math.cos(s*8.5+k*1.1))**5;c(d.beacon,k,1.5*C,.62*C,.06*C)}const M=((o.position.x-f.x)*Math.sin(f.bearing)-(o.position.z-f.z)*Math.cos(f.bearing))/Math.max(1,u);if(!(h+2>i.count)){if(M>.05&&this.dark&&d.head)for(const k of d.head[0]?Pn:Pi)c(d.head,k,...[1,.9,.7].map(C=>C*this.dark*Math.min(1,M*1.5)));else if(M<-.05&&d.tail&&(this.dark||l.brake)){const k=Math.min(1,.3*this.dark+.75*l.brake);for(const C of d.tail[0]?Pn:Pi)c(d.tail,C,k,.03*k,.01*k)}}}for(const l of this.meshes.flat())l.count&&(l.instanceMatrix.needsUpdate=!0,l.geometry.attributes.tint.needsUpdate=!0,l.geometry.attributes.state.needsUpdate=!0);this.contact.count=r,this.contact.instanceMatrix.needsUpdate=!0,this.glow.geometry.setDrawRange(0,h),i.needsUpdate=a.needsUpdate=!0}dispose(){this.root.removeFromParent(),this.cameras.dispose();for(const t of this.root.children)t.geometry.dispose(),t.dispose?.();this.material.dispose(),this.contact.material.dispose(),this.glow.material.dispose()}}const U4=new Mt,I4=new Mt;function Kr(e){const t=new Ft(1,1).rotateX(-Math.PI/2).translate(0,.03,0),o=new At({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){vec2 d=smoothstep(vec2(.55),vec2(1.),abs(p));gl_FragColor=vec4(0.,0.,0.,.62*(1.-d.x)*(1.-d.y));}"}),s=new Ht(t,o,e);return s.frustumCulled=!1,s.renderOrder=2,s.count=0,s}function V4(e){const t=new It;for(const n of["position","color"])t.setAttribute(n,new Ct(new Float32Array(e*3),3).setUsage(ne));t.setDrawRange(0,0);const o=new At({transparent:!0,depthWrite:!1,blending:Te,vertexShader:`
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
      }`}),s=new Jn(t,o);return s.frustumCulled=!1,s.renderOrder=3,s}const E4=new Mt,q4=62,N4=new ft(856598),Di=new ft(11120048),Ti=new ft(723724),O4=new ft(15328468),W4=new ft(10226954);function G4(e,t){const{panels:o}=e.silhouette(),s=Xr(o,t.dynamics),n=s.attributes.ink,i=new Float32Array(n.count*3),a=new Float32Array(n.count),r=new ft(t.livery.colour??"#d8d4c8");for(let f=0;f<n.count;f++){const d=n.getX(f),u=n.getY(f)>0,m=u?d<.3?Ti:Di:d<0?W4:d<.12?Ti:d<.3?N4:d>.985?O4:d>.905?Di:r;i.set([m.r,m.g,m.b],f*3),a[f]=u?0:d<0?1:d>.985?2:0}s.setAttribute("color",new Ct(i,3)),s.setAttribute("glow",new Ct(a,1)),s.deleteAttribute("ink");const h={value:new mt},c=new kt({vertexColors:!0,roughness:.42,metalness:.05,side:it});c.name="Rival from afar",c.onBeforeCompile=f=>{f.uniforms.lampState=h,f.vertexShader=`attribute float glow;
varying float vGlow;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vGlow=glow;`),f.fragmentShader=`uniform vec2 lampState;
varying float vGlow;
`+f.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      if(vGlow>1.5)totalEmissiveRadiance+=vec3(1.,.9,.72)*lampState.x*1.6;
      else if(vGlow>.5)totalEmissiveRadiance+=vec3(1.,.02,.008)*(lampState.x*.4+lampState.y*2.4);`)};const l=new et(s,c);return l.castShadow=l.receiveShadow=!0,l.visible=!1,{mesh:l,state:h}}function An(e){e.removeFromParent(),e.traverse(t=>{t.geometry?.dispose();for(const o of[t.material].flat())o?.dispose()})}class $4{constructor(t,{light:o=!1,own:s,ownCar:n}){Object.assign(this,{entries:t,light:o,own:s,ownCar:n}),this.root=new Xt,this.root.name="Race field",this.shades=Kr(t.length),this.root.add(this.shades),this.cars=[]}async load(){for(const{car:t}of this.entries){const s=this.light&&this.ownCar?.id===t.id?null:await t.exterior(),n=G4(s??this.own,t);s&&this.light&&An(s.root);const i=this.light?null:s;i&&(i.root.visible=!1,this.root.add(i.root)),this.root.add(n.mesh),this.cars.push({car:t,full:i,far:n,spin:0})}}update(t,o,s,n=2){const i=t.traffic;if(this.root.visible=!!i?.drivers,!this.root.visible)return;let a=0;i.drivers.forEach((r,h)=>{const c=this.cars[h],{v:l}=r;if(!c)return;const f=Math.abs(i.between(t.s,l.s)),d=!r.gone&&f<950,u=d&&!!c.full&&f<q4;if(c.far.mesh.visible=d&&!u,c.full&&(c.full.root.visible=u),!d)return;const m=!!(s.night||s.street||s.rain||s.overcast),p=u?c.full.root:c.far.mesh;if(ge(p,l),f<200&&(p.updateMatrixWorld(),this.shades.setMatrixAt(a++,E4.makeScale(l.spec.track*1.5,1,l.spec.wheelbase*1.62).premultiply(p.matrixWorld))),!u){c.far.state.value.set(+m,lt(l.brake*2.7,0,1));return}c.full.setFinish?.(null,s.wetness,0,m);const g=l.view;g.lights=m,g.rainClock=t.view.rainClock,c.full.update(g)}),this.shades.count=a,this.shades.instanceMatrix.needsUpdate=!0}dispose(){for(const{full:t,far:o}of this.cars)t&&An(t.root),An(o.mesh);this.cars=[],this.shades.geometry.dispose(),this.shades.material.dispose(),this.root.removeFromParent()}}const Dn=["minimum","low","medium","high","ultra"],ws=(e,t)=>Dn[Math.min(Dn.indexOf(e),Dn.indexOf(t))];function ji(e,t=0){const o=t?"low":"medium";return{...e,effects:ws(e.effects,"medium"),plants:ws(e.plants,o),distance:ws(e.distance,o),reflections:ws(e.reflections,"low"),shadows:e.shadows==="high"?"medium":e.shadows}}function Y4(e,t,o){const s=o?e:Math.floor(e/2),n=o?Math.floor(t/2):t;return o?[{x:0,y:t-n,w:s,h:n},{x:0,y:0,w:s,h:n}]:[{x:0,y:0,w:s,h:n},{x:e-s,y:0,w:s,h:n}]}const X4=["car","ext","cam","steady","chaseHeading","lastMode","lastShoulder","lastShot","wasFalling","frame","spray","crash","halos","probe","stageCar"],Fi=e=>Object.fromEntries(X4.map(t=>[t,e[t]]));class H4{constructor(t,o){this.view=t,this.stacked=o,this.strain=0,this.pane={width:1,height:1}}async load(t){const o=await t.exterior(),{view:s}=this;this.dispose();const n=s.cam.clone();this.second={car:t,ext:o,cam:n,steady:new ir,probe:new ar,frame:0,chaseHeading:null}}fit(t,o){this.panes=Y4(t,o,this.stacked);const{w:s,h:n}=this.panes[0];return this.second&&(this.second.cam.aspect=s/n,this.second.cam.updateProjectionMatrix()),s/n}prepare(){const{view:t,second:o}=this,{scene:s,world:n,climate:i}=t;if(this.world!==n&&(this.world=n,this.paths=[n.paths,n.paths?.twin()],o.spray?.dispose(),o.crash?.dispose(),o.halos?.dispose(),o.spray=new rr(s,i,o.car.dynamics),o.crash=new hr(s,n),o.halos=new Ys(s,o.car),o.stageCar=o.car),o.cam.far=t.cam.far,o.cam.layers.mask=t.cam.layers.mask,o.ext.prepareStage?.(),s.add(o.ext.root),!this.ghosts){this.ghosts=[new Os(o.ext,o.car.dynamics),new Os(t.ext,t.car.dynamics)];for(const a of this.ghosts)s.add(a.root)}}lend(t){const{view:o}=this,s=Fi(o);Object.assign(o,this.second);try{t()}finally{Object.assign(this.second,Fi(o)),Object.assign(o,s)}}forEach(t){t(0),this.lend(()=>t(1))}reset(t=null){const{view:o}=this;this.forEach(s=>{t!==null&&t!==s||(o.spray.clear(),this.paths[s]?.clear(),o.chaseHeading=null,o.frame=0)})}ease(t){const{view:o}=this;if(!o.adapts)return o.scalePixels(1);const{budget:s}=o;o.scalePixels(q2[s.observe(t,o.frameLimit,o.preset!=="auto")]),o.preset==="auto"&&s.short>2&&!this.strain&&(s.short=0,this.strain=1,o.easeScenery())}draw(t,o,s,n=0){const{view:i,second:a,pane:r}=this,{r:h,world:c}=i;this.ease(n);const l=[i.ext.root,a.ext.root],f=[i.halos,a.halos],d=[i.ext,a.ext].map(m=>(m.lampsOut??1)>.4),u=h.getViewport(this.viewport??=new Wt);h.setScissorTest(!0);try{this.forEach(m=>{const{vehicle:p,mode:g,shot:y,result:x}=t[m],b=t[1-m],v=l[1-m],w=this.ghosts[m],{x:S,y:M,w:k,h:C}=this.panes[m];h.setViewport(S,M,k,C),h.setScissor(S,M,k,C),r.width=Math.round(k*h.getPixelRatio()),r.height=Math.round(C*h.getPixelRatio()),c.follow(this.paths[m]),c.fitLighting(i.car,i.ext.root),this.showOther(t[m],b.vehicle,v,w),this.ghosts[1-m].root.visible=!1,this.follower=!!m,this.other={vehicle:b.vehicle,body:v,halos:f[1-m],out:d[1-m]},i.draw(p,y?2:g,x?0:o,s,y)})}finally{h.setScissorTest(!1),h.setViewport(u),c.follow(this.paths[0])}}aside(t){const{vehicle:o,body:s,halos:n,out:i}=this.other;s.visible?n.update(s,t,this.view.climate.wetness,o.view,2,o.lights&&i):n.group.visible=!1}showOther({vehicle:t,car:o,mode:s,shot:n},i,a,r){const h=i.excursion||t.excursion,c=t.s-i.s,l=!n&&s===2&&c>0&&c<o.chase.distance+i.spec.halfLength+.8&&Math.abs(i.offset-t.offset)<2.2,f=!h&&(l||Hr(t,i,i.spec));ge(a,i),a.visible=!f&&Math.abs(i.s-t.s)<900;const{s:d,offset:u,yaw:m,steer:p,brake:g}=i,{roll:y,pitch:x,heave:b}=i.view;r.update(t,f?{s:d,offset:u,yaw:m,steer:p,brake:g,roll:y,pitch:x,heave:b}:null,!0,!n&&s!==2),r.root.visible&&(ge(r.root,i),r.uniforms.fade.value=Math.min(.45,r.uniforms.fade.value))}dispose(){const{second:t,view:o}=this;this.ghosts?.forEach(s=>s.dispose()),this.ghosts=null,this.world&&this.world===o.world&&(this.paths[1]?.dispose(),o.world.fitLighting(o.car,o.ext.root)),this.world=null,t&&(t.spray?.dispose(),t.crash?.dispose(),t.halos?.dispose(),t.probe.dispose(),t.ext.root.removeFromParent(),t.ext.root.traverse(s=>{s.geometry?.dispose();for(const n of[s.material].flat())n?.dispose()}),this.second=null)}}const fe=K,Tn=e=>(e.lampsOut??1)>.4,K4=new me,Z4=new Ws;function Zr(e,t=!1){const o=new Qo(t?16773082:16770750,t?2.45:2.55);o.position.set(-90,120,65);const s=t?4:40;return Object.assign(o.shadow.camera,{near:1,far:t?16:300,left:-s,right:s,top:s,bottom:-s}),o.shadow.camera.updateProjectionMatrix(),o.shadow.mapSize.setScalar(t?1536:2048),o.shadow.normalBias=t?.0019:1.04*(2*s/o.shadow.mapSize.x),o.shadow.bias=t?-4e-6:-75e-6,o.castShadow=!0,e.add(o,o.target,new er(16776175,9208178,t?1.03:1.55)),o}const Li={bicaz:"/env/fields.hdr",dobrogea:"/env/steppe.hdr",balea:"/env/rainfront.hdr",santa:"/env/autumn.hdr",apuseni:"/env/fields.hdr",circunvalar:"/env/fields.hdr"},jn=new Map;function Ri(e){return jn.has(e)||jn.set(e,cr(Li[e]||Li.circunvalar).then(t=>(t.mapping=Hn,t))),jn.get(e)}function Q4(e){const t=new ro;t.environment=e,t.environmentIntensity=.72,t.background=new ft("#293039"),t.fog=new oa(2435632,.026),(t.userData.key=Zr(t,!0)).position.set(-3,6,-3);const s=t.userData.rim=new Qo(13625599,3.8);s.position.set(1,1,1.8),t.add(s);const n=t.userData.lift=new Xt;t.add(n);const i=t.userData.service=new Qo(16773849,1.16);i.position.set(1,-2,-3),i.visible=!1,t.add(i);const a=new kt({color:3291195,metalness:.08,roughness:.71}),r=t.userData.footprint=new mt;a.onBeforeCompile=c=>{c.uniforms.axles={value:r},c.vertexShader=`varying vec2 bay;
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
    `)};const h=new et(new Ft(200,200),a);h.rotation.x=-Math.PI/2,h.receiveShadow=!0,n.add(h);for(const c of[2.78,2.82]){const l=new et(new rc(c,c+.011,140),new se({color:12766154,transparent:!0,opacity:.22}));l.rotation.x=-Math.PI/2,l.position.y=.003,n.add(l)}return t}function J4(){const e={halfSpan:{value:1.22},extent:{value:2.17}},t=new At({uniforms:e,depthWrite:!1,toneMapped:!1,vertexShader:`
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
      }`}),o=new et(new Ft(80,40),t);return o.visible=!1,o.renderOrder=-2,o}class sh{constructor(t,o=!1){const s=N2(t,o||ka),n=this.r=new O2({canvas:t,context:s,alpha:!0});n.debug.checkShaderErrors=!yo,this.light=o||Nt,this.plainCover=o,Nt&&(n.capabilities.maxTextureSize=Math.min(n.capabilities.maxTextureSize,W2())),n.autoClear=!1,n.toneMapping=G2,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=$2,this.cam=new Ve(63,1,.13,1500),this.cam.layers.enable(Yr),this.steady=new ir,this.mirrors=new fc(n.extensions.has("EXT_color_buffer_float"));const i=new Y2(n),a=new qc;this.studio=Q4(i.fromScene(a,.032).texture),this.wall=J4(),this.studio.add(this.wall),this.ready=o||Nt?Promise.resolve():Ri("santa").then(r=>{this.env=r}),this.title=new Uf,i.dispose(),a.dispose(),this.fleet=new lc(o||Nt?1:3),this.probe=new ar,this.budget=new X2,this.adaptive="auto",this.frameLimit=0,this.share=1,this.strain=0,this.orbit=0,this.orbitY=0,this.zoom=1,this.frame=0,this.drag=null,this.lastInteraction=-10,this.headlamps=!1,this.garageClock=0,this.garageSteer=0,this.lampsMoving=0,t.addEventListener("pointerdown",r=>{this.garage&&(this.fixed&&this.fixed!==4&&this.fixed<6&&this.setAngle(0,!0),this.drag=[r.clientX,r.clientY],t.setPointerCapture(r.pointerId))}),t.addEventListener("pointermove",r=>{if(this.drag){if(this.fixed>=6){const h=this.fixed===7?-1:1;this.orbit+=(r.clientX-this.drag[0])*.008*h,this.orbitY=lt(this.orbitY+(r.clientY-this.drag[1])*.006,-.59,.48)}else this.fixed===4?(this.orbit=lt(this.orbit+(r.clientX-this.drag[0])*.002,-.5,.5),this.orbitY=lt(this.orbitY+(r.clientY-this.drag[1])*.002,-.33,.32)):(this.orbit+=(r.clientX-this.drag[0])*.009,this.orbitY=lt(this.orbitY+(r.clientY-this.drag[1])*.007,-.23,.77));this.drag=[r.clientX,r.clientY],this.lastInteraction=performance.now()/1e3}}),t.addEventListener("lostpointercapture",()=>{this.drag=null}),t.addEventListener("wheel",r=>{this.garage&&(r.preventDefault(),this.zoom=lt(this.zoom+r.deltaY*82e-5,this.fixed>=6?.38:.74,1.37))},{passive:!1}),this.resize()}resize(t=this.preset||"high",o=null){this.preset=t,this.budget.reset(),this.share=1;let s=H2(t,this.custom,this.strain);this.split&&(s=ji(s)),this.vr&&(s=wa(s,t==="auto")),this.base=s;const n=s.effects;if(this.easeScenery(),this.vr)return this.quality=n,this.r.shadowMap.enabled=s.shadows!=="off",this.fitShadow();const i=o?.width??innerWidth,a=o?.height??innerHeight;this.quality=n,this.aspect=this.split?this.split.fit(Math.max(1,i),Math.max(1,a)):Math.max(1,i)/Math.max(1,a),this.r.setPixelRatio(this.pixelRatio=o?1:Math.min(window.devicePixelRatio,Math.sqrt(K2[s.resolution]/(i*a)),s.resolution==="ultra"?2:1.6)),this.r.setSize(Math.max(1,i),Math.max(1,a),!1),this.cam.aspect=this.aspect,this.cam.updateProjectionMatrix(),this.title.dirty=!0,this.cockpit?.resize(this.aspect),this.r.shadowMap.enabled=s.shadows!=="off",this.fitShadow()}easeScenery(){this.vr?this.detail=wa(this.base,this.preset==="auto",this.vr.strain,this.vr.cut):this.split?this.detail=ji(this.base,this.split.strain):this.detail=Z2(this.base,this.preset==="auto"?Math.min(2,this.strain):0)}scalePixels(t){t===this.share||this.vr||(this.share=t,this.r.setPixelRatio(this.pixelRatio*t))}get adapts(){return this.adaptive==="on"||this.adaptive!=="off"&&(this.preset==="auto"||this.quality!=="high")}fitPixels(t,o){if(this.vr||this.split||this.quality==="high")return;if(!this.adapts||o?.film)return this.scalePixels(1);const s=o&&!o.broadcast?this.budget.step:this.budget.observe(t,this.frameLimit,!0),n=innerWidth*this.pixelRatio,i=innerHeight*this.pixelRatio;this.scalePixels(or(s,Math.max(n,i),Math.min(n,i)))}fitShadow(){const{sun:t,base:o}=this,s=Q2[o.shadows];if(!t||!s||t.shadow.mapSize.x===s)return;const{shadow:n}=t,{camera:i}=n;n.mapSize.setScalar(s),n.normalBias=1.04*(i.right-i.left)/s,n.map?.dispose(),n.map=null,this.frame=0}async setCar(t){if(this.car===t)return;const[o]=await Promise.all([this.fleet.load(t),this.ready]),[s,n]=o;this.ext?.root.removeFromParent(),this.ghost?.dispose(),this.ghost=null,this.title.exterior===this.ext&&(this.title.exterior=null,this.title.model=null),this.fleet.select(t,o),this.ext=s,this.cockpit=n,this.car=t,this.cockpit.scene.environment=this.env,this.cockpit.scene.environmentIntensity=.48,this.cockpit.resize(this.aspect),this.cockpit.setMirror(this.mirrors.centre.target.texture,this.mirrors.door.target.texture)}async setRival(t=null){if(this.rival?.car===t)return;const o=this.rivalTurn=(this.rivalTurn||0)+1;if(this.rival?.dispose(),this.rival=null,!t)return;const s=this.light?null:await t.exterior();o===this.rivalTurn&&(this.rival=new S4(t,s,s||this.ext),this.scene&&this.rival.addTo(this.scene))}async setField(t=null){const o=this.fieldTurn=(this.fieldTurn||0)+1;if(this.field?.dispose(),this.field=null,!t)return;const s=new $4(t,{light:this.light||Nt,own:this.ext,ownCar:this.car});if(await s.load(),o!==this.fieldTurn)return s.dispose();this.field=s,this.scene&&this.scene.add(s.root)}async setTraffic(t=!1){this.cityLibrary=t?await A4():null,!t&&(this.city?.dispose(),this.city=null)}async setSplit(t=null,o=!1){if(this.split?.dispose(),this.split=null,t){const s=new H4(this,o);await s.load(t),this.split=s}this.resize()}async cover(){if(this.plainCover){this.showroom(),this.garage=!1,this.ext.setFinish?.(),this.title.dirty=!0;return}this.garage=!1,!this.light&&this.r.extensions.has("EXT_color_buffer_float")&&(this.optics??=new wi(this.r)),await this.title.show(this.r,this.ext,this.car,this.env,this.optics,this.quality)}drawCover(t){if(this.scalePixels(1),!this.plainCover)return this.title.draw(this.r,this.aspect,t);if(!this.title.dirty&&!this.title.photo)return;const o=this.coverCam??=new Ve(26,1,.05,30),s=this.aspect,n=s>1.05,i=this.car.pickup?7.54:6.88;o.position.set(-5.09,1.52,-8.19),o.lookAt(0,.68,0),o.fov=2*Ce.radToDeg(Math.atan(Math.max(n?i/s:5.54/s,3.98)/19.35)),o.setViewOffset(s,1,n?-.178*s:-.015*s,n?.032:-.11,s,1),this.studioFrame(o),this.title.dirty=this.title.photo=!1}still(){return new f4(!!this.optics&&this.quality==="high")}director(t){return new y4(t,this.world)}preroll(t,o){this.frame=0,this.chaseHeading=null,this.spray.clear(),this.world.paths?.clear();const s=new J2(t),n=new je,i=Math.max(o-Ds*3,t.start,t.cuts.findLast(h=>h<=o)??0),a=!!this.optics&&this.quality==="high";let r=i;for(let h=i;h<=o;h=Math.min(o,h+(o-h>144?10:4))){const c=s.atTick(h);if(this.world.paths?.update(c.s,c.view),h>o-156&&(ge(n,c),this.spray.update(n,c,0,(h-r)/Ds,this.r.domElement,this.cam,this.sunVector,a,this.quality)),h===o)break;r=h}this.spray.flecks.uniforms.drift.value.set(0,0,0)}prepareStudio(){if(!this.light)return this.workshopLight??=yc(this.studio).catch(t=>{console.warn("Using the neutral inspection lights",t)})}showroom(t=!1){this.garage=!0,(!t||this.fixed===8&&!this.car.estate&&!this.car.pickup)&&(this.panels=new hc,this.fixed=0,this.orbit=-.82,this.orbitY=.015,this.zoom=1,this.pan=0),t||(this.headlamps=!1),this.ext.setFinish?.(null,0,0,this.headlamps),this.lastInteraction=performance.now()/1e3,this.studio.add(this.ext.root),this.studio.userData.footprint.set(this.car.dynamics.track/2,this.car.dynamics.wheelbase/2),this.ext.root.visible=!0,this.ext.root.position.set(0,-.002,0),this.ext.root.rotation.set(0,0,0),this.big=this.car.dynamics.halfLength>2.7?this.measure():null,this.garageSteer=this.fixed?0:.12,this.ext.update({...this.garagePose,rainClock:void 0}),this.ext.update(this.garagePose),this.drawGarage(0)}measure(){const t=new Ae,o=new Ae;this.ext.root.updateWorldMatrix(!0,!0),this.ext.root.traverseVisible(i=>{!i.isMesh||[i.material].flat().some(a=>a.transparent)||(i.geometry.boundingBox||i.geometry.computeBoundingBox(),t.union(o.copy(i.geometry.boundingBox).applyMatrix4(i.matrixWorld)))});const{min:s,max:n}=t;return{tall:n.y,length:n.z-s.z,width:2*Math.max(n.x,-s.x),middle:(s.z+n.z)/2,tail:n.z}}get garagePose(){return{...this.panels.pose,steer:this.garageSteer,lights:this.headlamps,rainClock:this.garageClock,occupied:!1}}switchLamps(){this.ext.update(this.garagePose),this.headlamps=!this.headlamps,this.ext.setFinish?.(null,0,0,this.headlamps),this.ext.update(this.garagePose),this.lampsMoving=1}setAngle(t,o=!1){this.fixed=t,this.panels.select(t),this.pan=0,o||(this.orbit=[-.82,0,-Math.PI*.5,Math.PI,0,Math.PI-25.6979*Math.PI/180,2.52,Math.PI*.5,Math.PI+.248][t]),this.orbitY=o?-.145:0,this.zoom=1,this.lastInteraction=performance.now()/1e3,this.garageSteer=0,this.ext.update(this.garagePose),document.querySelectorAll(".angles button").forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.act==="angle:"+t)))}studioFrame(t){this.vr||(this.shineLamps(t),this.r.clear(),this.optics&&this.quality==="high"?this.optics.drawInterior(this.r,this.studio,t,!0):this.r.render(this.studio,t))}shineLamps(t){const o=!!this.garage&&this.headlamps;o&&this.lampShow?.car!==this.car.livery&&(this.lampShow?.dispose(),this.lampShow=new pc(this.studio,this.car)),this.lampShow?.update(this.ext.root,t,o&&Tn(this.ext),this.fixed!==7)}serviceView(t){const o=this.fixed===6,s=this.serviceCamera??=new Ve(42,1,.022,30),n=this.orbit,i=this.panels.pose,a=i.open;this.ext.update({...t,...i,underside:!o,lights:this.headlamps,rainClock:this.garageClock,occupied:!1}),s.aspect=this.aspect;const r=Math.max(1,1.36/this.aspect),h=o?lt(1.075+this.orbitY,.46,1.53):lt(1.32+this.orbitY,.69,1.555),c=n-Math.PI,{rearEngine:l,pickup:f}=this.car,d=o?((l?1.67:1.88)+.76*(1-a))*r*this.zoom:Math.max(this.big?this.big.width*1.7:3.82,(this.big?this.big.length*1.75:f?7.88:7.27)/this.aspect)*this.zoom,u=d*Math.cos(h),m=o?new fe(.029,f?.79:.711,(l?1.476:f?-1.587:-1.46)+this.pan):new fe(.02,.261,(this.big?.middle??.052)+this.pan);s.position.set(Math.sin(n)*u,d*Math.sin(h)*(o?1:-1),-Math.cos(n)*u).add(m),s.up.set(0,1,0),o||s.up.set(Math.sin(c),0,-Math.cos(c)),s.lookAt(m),s.setViewOffset(this.aspect*1e3,1e3,(o?-27:this.aspect>1.3?-62:-38)*this.aspect,o?6:9,this.aspect*1e3,1e3),s.updateProjectionMatrix(),this.studioFrame(s)}cargoView(){const t=this.cargoCamera??=new Ve(42,1,.022,30),o=this.panels.pose,s=o.gate;this.ext.update(this.garagePose),t.aspect=this.aspect;const n=lt((1-this.zoom)*1.95,0,1)*s,i=this.car.pickup,a=this.orbit,r=i?lt(.61+.174*n+this.orbitY,.08,1.344):lt(.17+.084*n+this.orbitY,-.12,.555),h=(i?3.46+.085*s:3.69-.08*s)*Math.max(1,1.38/this.aspect)*this.zoom,c=h*Math.cos(r),l=i?new fe(this.pan,.913-.146*n,1.442+.067*s):new fe(this.pan,.978+.114*s-.298*n,1.726+.068*n);t.position.set(Math.sin(a)*c,h*Math.sin(r),-Math.cos(a)*c).add(l),t.lookAt(l),t.updateProjectionMatrix(),this.studioFrame(t)}drawGarage(t,o=null){if(this.vr)return;this.scalePixels(1),this.garageClock+=t,this.lampsMoving=Math.max(0,this.lampsMoving-t);const s=this.panels.advance(t,this.garageSound)||this.headlamps||this.lampsMoving>0,{key:n,rim:i,lift:a,photo:r,room:h,neutral:c}=this.studio.userData,l=this.fixed===6,f=this.fixed===7;if(this.studio.environmentIntensity=f?.36:l?.42:.653,n.position.set(...f?[-2,-3.6,.6]:l?[-1.8,4,1.3]:[-3,6,-3]),n.intensity=f?3.5:l?2.36:2.45,i.intensity=f?.43:l?1.35:3.64,a.visible=!f,this.studio.userData.service.visible=this.fixed===7,this.wall.visible=this.fixed>0&&this.fixed<4,h&&(a.visible=!1,h.visible=!f&&!this.wall.visible,this.studio.environment=h.visible?r:c,h.visible?(this.studio.environmentIntensity=l?.93:1.04,n.position.set(3.92,5.61,-2.36),n.intensity=l?2.16:1.88,i.position.set(-3.3,1.66,1.7),i.intensity=l?1.52:1.07):i.position.set(1,1,1.8)),this.fixed===8)return n.position.set(-2.12,1.79,4.3),n.intensity=1.58,i.intensity=.61,this.cargoView();if(this.fixed>=6)return this.serviceView(o);if(s&&this.ext.update(this.garagePose),this.fixed===5){const{big:x}=this,b=this.bootView??=Ma();Object.assign(b,Ma(),x&&{height:x.tall*.46,pan:x.tail-1.6,radius:x.tall*1.75,elevation:7,angle:30,roll:0});const v=this.cam;b.place(v,this.ext.root);const w=Math.min(1,this.aspect/.99)*(this.car.estate?.923:this.car.pickup?.845:this.car.rearEngine?1.04:1);v.fov=2*Math.atan(Math.tan(v.fov*Math.PI/360)*this.zoom/w)*180/Math.PI,v.aspect=this.aspect,v.updateProjectionMatrix(),this.studioFrame(v);return}if(this.fixed===4){const x=this.cockpit,b=this.inside??=new Ve(48,1,.022,6);b.position.set(...this.car.cabView??[.244,.152,.55]),b.rotation.set(-.468+this.orbitY,this.orbit,0,"YXZ"),b.fov=lt(2*Math.atan(.696/this.aspect)*180/Math.PI,43.5,78)*this.zoom,b.aspect=this.aspect,b.updateProjectionMatrix(),x.scene.environment=this.env,x.scene.environmentIntensity=.51,x.scene.background=this.env,x.scene.backgroundBlurriness=.026,x.scene.backgroundIntensity=.64,x.lightCabin?.(new fe(-2,3,-2),2.13,new ft(16775666),1.58),x.update({steeringAngle:.274,shake:0,lights:this.headlamps,rainClock:this.garageClock}),x.mirror.visible=!1,x.outside&&(x.outside.visible=!1),this.r.clear(),this.optics&&this.quality==="high"?this.optics.drawInterior(this.r,x.scene,b):this.r.render(x.scene,b),x.mirror.visible=!0,x.outside&&(x.outside.visible=!0),x.scene.background=null;return}if(this.fixed){const x=this.car.pickup,{big:b}=this,v=this.fixed===2,w=b&&v?b.middle:0,S=b?b.length/2+3:6,M=(b?Math.max(b.tall*1.32,(v?b.length*1.16:b.width*1.2)/this.aspect):Math.max(x?2.54:2.35,(v?x?5.72:5.4:2.55)/this.aspect))*this.zoom,k=M*this.aspect*.5,C=this.ortho??=new Zi;Object.assign(C,{left:-k,right:k,top:M*.5,bottom:-M*.5,near:.1,far:S*2+4}),C.position.set(Math.sin(this.orbit)*S,b?b.tall*.48:x?.768:.68,w-Math.cos(this.orbit)*S),C.lookAt(0,C.position.y,w),C.updateProjectionMatrix(),this.wall.quaternion.copy(C.quaternion),this.wall.position.set(-Math.sin(this.orbit)*(S-2),0,Math.cos(this.orbit)*(S-2));const{halfSpan:_,extent:z}=this.wall.material.uniforms;_.value=(v?this.car.dynamics.wheelbase:this.car.dynamics.track)*.5,z.value=v?b?b.length*.5:x?2.413:this.car.rearEngine?2.022:2.16:1.02,this.shineLamps(C),this.r.clear(),this.r.render(this.studio,C);return}!this.drag&&performance.now()/1e3-this.lastInteraction>4&&(this.orbit+=t*.1);const d=this.orbit,u=.19+this.orbitY,{big:m}=this,p=m?.middle??0,g=this.cam,y=(m?5.1+m.length*.85:this.car.pickup?8.405:this.car.rearEngine?7.41:7.8)*Math.max(1,1.53/this.aspect)*this.zoom;g.position.set(Math.sin(d)*y*Math.cos(u),.84+Math.sin(u)*y,p-Math.cos(d)*y*Math.cos(u)),g.fov=30,g.lookAt(0,m?m.tall*.42:this.car.pickup?.632:.55,p),g.updateProjectionMatrix(),this.studioFrame(g)}async race(t,o=Ji(t),s=()=>{}){s("files"),Nt&&this.title.rest?.(),this.garage=!1,this.chaseHeading=null,this.frame=0,this.budget.reset(),this.preset==="auto"&&this.strain>2&&this.resize();const{textures:n}=this.base;if(this.track!==t||this.climate!==o||this.textures!==n){this.textures=n,this.climate=o,this.world?.dispose?.(),this.city?.dispose(),this.city=null,this.sun?.shadow.dispose(),this.crash?.dispose(),this.spray?.dispose(),this.drizzle?.dispose(),this.halos?.dispose();const a=this.scene=new ro,r=t.id==="santa";a.fog=new oa(o.fog,o.density),a.background=a.fog.color;const[h,c,l,f,d,u,m]=await Promise.all([this.light?this.studio.environment:Ri(t.id),Tf(t),v5(),r?G5():null,M1(),t.id==="apuseni"?S5():null,t.layby?null:fl()]);s("world"),Nt&&await new Promise(y=>setTimeout(y)),a.environment=h;const p=c?.horizon;a.fog.density=k1(o,p),this.cam.far=p?xa:c?4600:1500,this.mirrorFar=p?xa:c?4600:380,a.environmentIntensity=o.environment,this.cockpit.scene.environment=a.environment,this.cockpit.scene.environmentIntensity=.24,this.sun=Zr(a),this.fitShadow(),this.sun.intensity=o.sun,this.sun.color.set(o.sunColor),this.sunVector=new fe(...Gs(t));const g=a.children.find(y=>y.isHemisphereLight);g.layers.enable(gt),this.sun.layers.enable(gt),g.color.set(o.sky),g.groundColor.set(o.ground),g.intensity=o.bounce,this.r.extensions.has("EXT_color_buffer_float")&&(this.optics??=new wi(this.r)),this.illumination=new t4(t,o,a,this.sun,g),this.world=_f(a,t,this.illumination.live,{survey:c,stones:l,wood:f,trees:d,yards:u,faces:m,textures:n,weld:yo}),this.track=t,this.aimSun=Qf(this.sun,this.sunVector,this.world.shadowCentre),this.roadAhead=new fe,s("pictures"),await this.world.ready,this.world.prepare(this.r),this.spray=new rr(a,o,this.car.dynamics),this.crash=new hr(a,this.world),this.halos=null,this.drizzle=o.rain?new Nr(a,o,!1,t):null}(!this.halos||this.stageCar!==this.car)&&(this.halos?.dispose(),this.stageCar=this.car,this.world.fitLighting(this.car,this.ext.root),this.halos=new Ys(this.scene,this.car)),this.cockpit.scene.environment=this.scene.environment,this.cockpit.scene.environmentIntensity=.24,this.ext.prepareStage?.(),this.spray.clear(),this.scene.add(this.ext.root),this.ghost&&(this.ghost.root.visible=!1,this.scene.add(this.ghost.root)),this.rival?.addTo(this.scene),this.field&&this.scene.add(this.field.root),this.cityLibrary&&(this.city??=new B4(this.cityLibrary,this.world,o,64,!Nt),this.scene.add(this.city.root)),this.split?.prepare();const i=[this.scene.uuid,this.ext.root.uuid,this.quality,this.rival?.ghost.root.uuid,this.city?.root.uuid,this.field?.root.uuid,this.split?.second.ext.root.uuid].join();this.warmed!==i&&(this.warmed=i,s("shaders"),await this.warm())}async warm(){const{r:t,scene:o,cam:s}=this,n=this.cockpit.scene,i=!!this.optics&&this.quality==="high",a=this.vr?.twins?.practice??(i?this.optics.sceneBuffer:null),r=t.getRenderTarget();t.setRenderTarget(a);const h=[t.compileAsync(o,s),t.compileAsync(n,this.cockpit.camera)];if(t.setRenderTarget(r),await Promise.all(h),ka||o!==this.scene)return;const c=[],l=[];for(const u of[o,n])u.traverse(m=>{m.visible||(c.push(m),m.visible=!0),m.frustumCulled&&(m.isMesh||m.isPoints||m.isLine)&&(l.push(m),m.frustumCulled=!1)});const f=new Wt;t.getScissor(f);const d=t.getScissorTest();try{a||(t.setScissor(0,0,1,1),t.setScissorTest(!0)),t.setRenderTarget(a),t.render(o,s),t.render(n,this.cockpit.camera)}finally{t.setRenderTarget(r),t.setScissor(f),t.setScissorTest(d);for(const u of c)u.visible=!1;for(const u of l)u.frustumCulled=!0}}draw(t,o,s,n=1,i=null,a=s,r=null,{duel:h=!1,rival:c=null}={}){const{vr:l}=this;if(l&&!l.live)return;this.fitPixels(a,i);const f=!!t.excursion;f&&(i?i.broadcast:!za)&&(o=2,i=null);const d=o===ac,u=ic(o),m=d!==this.lastShoulder||!za;this.wasFalling=f;const{track:p,yaw:g}=t,y=p.circuit?p.at(t.s):t.s,{cam:x,r:b,split:v}=this,w=l?.pane??v?.pane??b.domElement,S=this.ext.root,M=S.position;let k=ge(S,t),C=0;if(l){const{x:Z,y:nt,z:Q}=M;C=tc(S,t,l.ahead),k={...k,x:k.x+M.x-Z,y:k.y+M.y-nt,z:k.z+M.z-Q}}r&&!this.ghost&&this.ext.silhouette&&(this.ghost=new Os(this.ext,this.car.dynamics),this.scene.add(this.ghost.root)),this.ghost?.update(t,!h&&(f||t.field)?null:r,h,u!==2),this.rival?.update(t,c,s,this.climate.wetness,u!==2);const _=k.heading+g+C,z=S.rotation.x,A=S.rotation.z,D=t.view;D.lapStart=t.s-y;const P=t.lights??!0,j=lt(t.speed/130,0,1),T=lt(t.rate*.063+.108*Math.atan2(t.v,Math.max(3,Math.abs(t.u))),-.106,.106)*n,L=t.impact*Math.sin(t.elapsed*76)*.067+(t.scrape||0)*Math.sin(t.elapsed*123)*.006,F=t.shake*.061+t.bump*Math.sin(t.elapsed*78)*.012,R=(L+t.heave*1.16+F)*n;S.visible=u!==0,this.roadAhead.set(M.x+Math.sin(_)*13,M.y,M.z-Math.cos(_)*13);const U=this.aimSun(this.roadAhead,!this.frame);if((this.chaseHeading==null||this.lastMode!==2||this.lastShot)&&(this.chaseHeading=_),u===2&&i)i.place(x,S,t,this.world,n);else if(f)ec(x,t,this.world);else if(u===2){const Z=Math.atan2(t.v,Math.max(3,Math.abs(t.u))),nt=Math.min(1,Math.hypot(t.u,t.v)/6),Q=_+.59*Z*nt;this.chaseHeading+=Math.atan2(Math.sin(Q-this.chaseHeading),Math.cos(Q-this.chaseHeading))*(1-Math.exp(-4.86*s));const ct=this.chaseHeading,st=this.car.chase.distance+j*.3,vt=p.sample(y-st),ht=k.x-Math.sin(ct)*st,zt=k.z+Math.cos(ct)*st,_t=Math.cos(vt.heading),bt=Math.sin(vt.heading),yt=(ht-vt.x)*_t+(zt-vt.z)*bt,Qt=p.width*.5+.26,Lt=t.field?0:lt(yt,-Qt,Qt)-yt,ye=(yt+Lt)*vt.bank,St=oc(ht,vt.y,zt,this.car.chase.height+j*.18);if(x.position.set(ht+_t*Lt,vt.y+ye+St+R*.58,zt+bt*Lt),t.field){x.position.y=k.y+St+R*.58;const Do=x.position.y;sc(x.position,new fe(k.x,k.y+.83,k.z),this.world,.65),x.position.y=Do+this.steady.raise(x.position.y-Do,s)}const Vt=lt(_-ct,-.42,.42)*.54,Rt=ct+Vt,He=t.field?lt(t.field.grade*2.35,-.73,.45):k.slope*3.4;x.lookAt(k.x+Math.sin(Rt)*3.4,k.y+(this.car.chase.aim??1.13)+He+j*.11,k.z-Math.cos(Rt)*3.4),x.rotateZ((A*.23-D.roll*.24+L*.074)*n),x.fov=45+j*6}else{const Z=u===1,{origin:nt,rail:Q}=nc(t.spec.loads?.key),ct=Z?new fe(...this.car.hood.eye):new fe(...nt);Z||(d?ct.set(ct.x+Q.x,ct.y+Q.y,ct.z+Q.z):ct.x+=.02),x.position.copy(ct.applyQuaternion(S.quaternion).add(M)),x.position.y+=R;const st=Z?this.car.hood.tilt:d?Q.pitch:.048;x.rotation.set(z-st+D.pitch*(Z||d?.88:.51)*n+R*.28,-_-(Z?0:d?Q.yaw:T)+F*.087*t.bumpSide*n,A-D.roll*(Z||d?.91:.64)*n,"YXZ"),f&&x.quaternion.copy(S.quaternion).multiply(K4.setFromEuler(Z4.set(-st,Z||!d?0:-Q.yaw,0))),x.fov=d?Q.fov:(Z?62:58)+j*3}!i&&x.aspect<1.05&&(x.fov+=Math.min(26,38*(1.05-x.aspect))),this.field?.update(t,s,this.climate,u),this.city?.update(t.traffic,x,D.rainClock),i?this.steady.forget():this.steady.follow(x,M,f?"falling":t.field?"verge":"road",o,s),x.updateProjectionMatrix();const B=i?.film;B?i.expose(x,S,t,D,b.domElement):i&&sr(x,i);const V=this.illumination.sample(y,D.rainClock);D.rearCabin=!!i?.rearCabin;const{reflections:I}=this.detail??={reflections:this.quality},N=P&&Tn(this.ext);this.world.update(y,v?.follower?0:s,x,this.detail,S,D,u,N);let q=null;(S.visible||d&&this.quality!=="low")&&this.probe&&(q=l&&yo&&this.frame?this.probe.target.texture:this.probe.capture(b,this.scene,this.world,M,I,!this.frame||m||u!==this.lastMode));const E=!!l&&yo,G=E&&!l.mirrors,O=u||G?0:this.mirrors.pass(this.frame,E?"visor":I,m||this.lastMode!==u);if(G&&!u&&!(this.frame&&this.blank)&&this.mirrors.blank(b,this.scene.fog.color.clone().multiplyScalar(.3)),this.blank=G,(S.visible||O)&&this.probe){const Z=.21+.86*D.film.rear;this.ext.setFinish?.(q,this.climate.wetness,Z,P,D.cover)}this.ext.update(D,!!O),this.crash?.update(t,S,B?i.ray.time:0),this.drizzle?.update(x,s,this.quality,b,S,t,N,B?i.ray:null,i?.broadcast,this.world.lamps),(v||l)&&this.drizzle?.uniforms.screen.value.set(w.width,w.height),this.halos?.update(S,x,this.climate.wetness,D,u,P&&Tn(this.ext)),v?.aside(x);const H=!!this.optics&&this.quality==="high";if(this.spray?.update(S,t,u,s,w,x,this.sunVector,H,this.quality),this.spray){const Z=this.spray.flecks;Z.uniforms.shutter.value=B?.0025:.0128,B&&(Z.uniforms.seconds.value+=i.ray.time)}O&&E&&this.mirrors.capture(b,this.scene,this.world,this.ext,O,Math.min(160,this.mirrorFar));const Y=this.adapts&&!B?this.budget.step:0;if(!f&&Math.abs(t.offset)<p.width*.5+4&&this.world.reflect(b,x,y,I,S,Y,u===2),b.shadowMap.autoUpdate=U||u!==0||this.lastMode!==u,H){(m||u!==this.lastMode)&&this.budget.restart();const Z=this.adapts&&(!i||i.broadcast)?this.budget.observe(a,this.frameLimit):0;this.preset==="auto"&&this.budget.short>2&&this.strain<3&&(this.budget.short=0,this.strain++,this.easeScenery(),this.onStrain?.(this.strain));const nt=!u&&this.cropCabin!==!1&&!t.spec.fullScreen&&t.spec.loads?.key!=="renault4"?Vc(d,this.aspect,T):null;this.optics.draw(b,this.scene,x,this.sun,V,{vehicle:t,mode:u,focus:i?.focus||0,aperture:i?.aperture,car:u?S:null,dt:s,blur:this.blur,band:nt,level:Z,reset:!!B||!this.frame||m||i!==this.lastShot,film:B}),this.spray.draw(b,x,this.optics.frames.before.texture),B&&B.add(b,x)}else l?l.road(u,d,x.layers.mask):(b.clear(),b.render(this.scene,x));if(b.shadowMap.autoUpdate=!0,!u){if(O&&!E&&this.mirrors.capture(b,this.scene,this.world,this.ext,O,this.mirrorFar),this.cockpit.lightCabin){const Z=p.id==="santa",nt=V,Q=this.sunVector.clone().applyQuaternion(S.quaternion.clone().invert()),ct=D.cover||0;this.cockpit.lightCabin(Q,nt.sun*.89*(1-.88*ct),this.sun.color,nt.bounce*(Z?.87:1.04)*(1-.69*ct),{car:S,climate:nt,reflection:q,shadow:b.shadowMap.enabled?this.sun.shadow:null}),this.cockpit.scene.environmentRotation.y=_}this.cockpit.update({...D,track:p,s:y,shoulder:d,occupied:d||this.hands!==!1,aspect:l?16/9:this.aspect,shake:n,lateral:t.ay,forward:t.ax,shakeSpeed:t.shake,look:T,background:this.quality==="high"?this.optics?.frames.before:null}),l?l.cabin():this.optics&&this.quality==="high"?this.optics.drawInterior(b,this.cockpit.scene,this.cockpit.camera):(b.clearDepth(),b.render(this.cockpit.scene,this.cockpit.camera))}this.lastShoulder=d,this.lastMode=u,this.lastShot=i,this.frame++}}export{sh as RallyRenderer};
