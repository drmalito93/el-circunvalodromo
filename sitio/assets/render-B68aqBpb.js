import{p as Io,s as Rt,w as Qe,l as uo,n as ps,a as Bs,b as Hn,c as br,d as yr,e as wr,f as ms,u as Mr,g as kr,h as zr,i as Sr,t as _r,j as ai,k as Cr,m as Pr,o as Ar,q as ii,r as ri,v as Dr,x as Tr,y as jr,z as ci,A as Fr,B as Lr,C as Kn,D as Rr,E as Yo,F as Br,G as Ur,H as Ir,I as qr,J as Vr,K as Er,L as Nr,M as Wr,N as Zn}from"./survey-8GI_zolb.js";import{P as Te,W as ke,H as Zt,S as Ht,Q as ue,E as Ts,c as Ve,G as $t,a as gn,V as K,b as li,A as Ee,d as At,e as pt,B as je,M as J,f as ae,g as Bt,D as Or,F as fs,h as we,L as fi,i as Wt,j as Ne,k as me,R as hi,T as Ke,l as di,m as Tn,n as ee,o as jn,p as ge,q as ui,r as Fn,s as bt,I as Jt,C as ht,t as te,O as Gr,u as wt,v as Xt,w as Yt,x as pi,y as at,z as et,J as Ce,K as ct,N as $r,U as Yr,X as pe,Y as Je,Z as Xr,_ as xt,$ as Hr,a0 as it,a1 as Kr,a2 as Zr,a3 as rt,a4 as Y,a5 as St,a6 as tt,a7 as ft,a8 as Qr,a9 as Jr,aa as tc,ab as Ln,ac as Wo,ad as Rn,ae as ec,af as H,ag as N,ah as Z,ai as dt,aj as mt,ak as Ie,al as qe,am as js,an as oc,ao as sc,ap as mi,aq as nc,ar as ac,as as ic,at as rc,au as gi,av as qo,aw as cc,ax as lc,ay as fc,az as Fs,aA as hc,aB as Vo,aC as dc,aD as xi,aE as vi,aF as bi,aG as xn,aH as uc,aI as pc,aJ as mc,aK as gc,aL as xc,aM as yi,aN as Pt,aO as ie,aP as Bn,aQ as Lo,aR as vc,aS as bc,aT as yc,aU as wc,aV as Mc,aW as gs,aX as kc,aY as zc,aZ as Sc,a_ as _c,a$ as vn,b0 as ze,b1 as fe,b2 as Cc,b3 as Pc,b4 as Ac,b5 as Dc,b6 as Tc,b7 as jc,b8 as Fc,b9 as Lc,ba as Ze,bb as Vt,bc as Qn,bd as Rc,be as wi,bf as xo,bg as Mi,bh as Bc,bi as Uc,bj as Ic,bk as qc,bl as ki,bm as Vc,bn as zi,bo as Un,bp as Eo,bq as Si,br as Ec,bs as Nc,bt as Wc,bu as Oc,bv as Jn,bw as ta,bx as Gc,by as _i,bz as Lt,bA as $c,bB as Yc,bC as Xc,bD as Ci,bE as Hc,bF as Kc,bG as Zc,bH as xs,bI as Qc,bJ as Jc,bK as tl,bL as el,bM as Pi,bN as Ai,bO as Di,bP as Ti,bQ as ol,bR as sl,bS as nl,bT as al,bU as il,bV as rl,bW as cl,bX as ll,bY as fl,bZ as ea,b_ as hl,b$ as dl,c0 as ul,c1 as pl,c2 as oa,c3 as sa,c4 as ml,c5 as gl,c6 as xl,c7 as vl,c8 as bl,c9 as yl,ca as wl,cb as Ml}from"./index-BnTWEsII.js";import{m as kl,S as ji}from"./weather-CJrYiiuI.js";function na([e,t],o){function s(n){if(n.geometry&&o(n.geometry),!!n.material)for(const a of Array.isArray(n.material)?n.material:[n.material]){o(a);for(const[i,r]of Object.entries(a))r?.isTexture&&!r.isRenderTargetTexture&&i!=="envMap"&&o(r)}}e.root.traverse(s),t.scene.traverse(s)}class zl{constructor(t=3){this.limit=Math.max(1,t),this.models=new Map}async load(t){return this.models.get(t)??Promise.all([t.exterior(),t.cockpit()])}select(t,o){const s=this.models;if(s.delete(t),s.set(t,o),s.size<=this.limit)return;const n=s.keys().next().value,a=new Set;na(s.get(n),i=>a.add(i)),s.delete(n);for(const i of s.values())na(i,r=>a.delete(r));for(const i of a)i.dispose()}}class aa{constructor(t,o,s){this.defaultSize=[t,o],this.eye=new Te(12,t/o,.055,380),this.target=new ke(t,o,s?{type:Zt}:{colorSpace:Ht}),this.target.texture.name="Driving mirror",this.ray=new ue,this.angles=new Ts(0,0,0,"YXZ")}aim(t,{point:o,down:s,out:n=0,fov:a,aspect:i,pixels:r=this.defaultSize},h){const f=this.eye,[c,l]=r,d=i??c/l;(this.target.width!==c||this.target.height!==l)&&this.target.setSize(c,l),(f.fov!==a||f.far!==h||f.aspect!==d)&&(f.aspect=d,f.far=h,f.fov=a,f.updateProjectionMatrix()),f.position.fromArray(o).applyMatrix4(t.matrixWorld),t.getWorldQuaternion(f.quaternion),this.ray.setFromEuler(this.angles.set(-s,Math.PI-n,0)),f.quaternion.multiply(this.ray)}render(t,o){t.setRenderTarget(this.target),t.clear(),t.render(o,this.eye)}}class Sl{constructor(t){this.centre=new aa(456,120,t),this.door=new aa(224,128,t)}pass(t,o,s){if(s||t===0)return 3;const n=o==="high"?3:o==="medium"?5:o==="minimum"?12:8,a=t%n;return a===0?1:a===Math.floor(n/2)?2:0}capture(t,o,s,n,a,i){const{root:r,mirrors:h}=n;if(!a||!h)return;const{frame:f,centre:c,door:l}=h,d=r.visible,u=t.shadowMap.autoUpdate,p=t.getRenderTarget();try{t.shadowMap.autoUpdate=!1,s.rearView(!0),r.visible=!0,h.seeThrough?.(!0),f.updateWorldMatrix(!0,!1),a&1&&(this.centre.aim(f,c,i),this.centre.render(t,o)),a&2&&(this.door.aim(f,l,i),this.door.render(t,o))}finally{s.rearView(!1),r.visible=d,h.seeThrough?.(!1),t.shadowMap.autoUpdate=u,t.setRenderTarget(p)}}dispose(){this.centre.target.dispose(),this.door.target.dispose()}}class ia{constructor(t,o,s){this.name=t,this.rise=o,this.fall=s,this.up=!1,this.phase=0,this.delay=null}advance(t,o){if(this.up){if(this.phase===1)return!1;this.delay===null&&(o?.("lift"+this.name),this.delay=.075);const s=Math.min(this.delay,t);this.delay-=s,this.phase=Math.min(1,this.phase+(t-s)/this.rise)}else{if(!this.phase)return this.delay=null,!1;this.phase=Math.max(0,this.phase-t/this.fall),this.phase||(this.delay=null,o?.("shut"+this.name))}return!0}get opening(){return this.phase*(2-this.phase)}}class _l{constructor(){this.hatch=new ia("Hatch",1.02,.58),this.bonnet=new ia("Bonnet",.83,.47),this.active=null}select(t){const o=t===8?this.hatch:t===6?this.bonnet:null;this.active!==o&&(this.active&&(this.active.up=!1),this.active=o,o&&(o.up=!0))}toggle(){this.active&&(this.active.up=!this.active.up)}advance(t,o){if(!(t>0))return!1;const s=this.bonnet.advance(t,o),n=this.hatch.advance(t,o);return s||n}get pose(){return{gate:this.hatch.opening,open:this.bonnet.opening,inspection:this.hatch.up||this.hatch.phase>0}}}function Cl([e,t,o]){const s=new At({transparent:!0,depthWrite:!1,blending:Ee,uniforms:{head:{value:new K(Math.abs(e),t,o)},bulbs:{value:new pt(1,1)},illumination:{value:0},driver:{value:new K}},vertexShader:`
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
    `}),n=new je(3.58,1.61,4.15).translate(0,t-.108,o-1.947);return new J(n,s)}class Ls{constructor(t,o){this.flares=[];const s=this.map=Ve(128,128,a=>{const i=a.createRadialGradient(64,64,0,64,64,64);for(const[r,h]of[[0,1],[.061,.86],[.14,.54],[.25,.24],[.53,.054],[1,0]])i.addColorStop(r,"rgba(255,255,255,"+h+")");a.fillStyle=i,a.fillRect(0,0,128,128)},!1),n=a=>new li({map:s,color:a,opacity:.38,depthWrite:!1,transparent:!0,blending:Ee});this.front=n(o.lampGlow?.colour??16770734),this.strength=o.lampGlow?.strength??1,this.stop=n(16717834),this.rear=n(16720401),this.group=new $t,this.shaft=Cl(o.headlights?.[0]||[.53,.61,-2.012]),this.shaft.layers.set(3),this.group.add(this.shaft);for(const[a,i,r]of o.headlights||[]){const h=new gn(this.front);h.scale.set(1.08,.75,1),this.flares.push({glow:h,source:new K(a,i,r)}),this.group.add(h)}for(const a of[-1,1])for(const i of[!1,!0]){const r=new gn(i?this.stop:this.rear);r.scale.set(i?.52:.41,i?.397:.32,1);const[h,f,c]=o.rearLights?.[i?"stop":"tail"]||[.589,.599,2.178];this.flares.push({glow:r,source:new K(a*h,f,c)}),this.group.add(r)}t.add(this.group)}update(t,o,s,n,a,i=!0){const r=this.group;if(r.visible=a===2||a===3,!r.visible)return;o.layers.enable(3),r.position.copy(t.position),r.quaternion.copy(t.quaternion),r.translateY(.442+(n.heave||0)),r.rotateX(n.pitch||0),r.rotateZ(-(n.roll||0)),r.translateY(-.442),r.updateMatrixWorld(!0);const h=this.shaft.material.uniforms,f=r.worldToLocal(h.driver.value.copy(o.position)),c=n.condition?.lamps||0;h.bulbs.value.set(c&1?0:1,c&2?0:1);for(const{glow:d,source:u}of this.flares)d.visible=!(c&(u.x<0?1:2)*(u.z<0?1:4)),d.position.copy(f).sub(u).setLength(.087).add(u);const l=-f.z/Math.max(.05,f.length());this.shaft.visible=i&&(c&3)!==3&&l>.04&&s>.02,h.illumination.value=.32*s*Math.min(1,l*1.4),this.front.opacity=i?Math.max(0,l)*(.22+.28*s)*this.strength:0,this.rear.opacity=i?.265*Math.max(0,-l):0,this.stop.opacity=Math.min(1,(n.brake||0)*2.7)*.81*Math.max(0,-l)}dispose(){this.map.dispose(),this.rear.dispose(),this.front.dispose(),this.stop.dispose(),this.shaft.geometry.dispose(),this.shaft.material.dispose(),this.group.removeFromParent()}}const Pl={};class Al{constructor(t,o){this.car=o.livery,this.halos=new Ls(t,o),this.halos.strength*=2.2;const s=this.map=Ve(128,256,(a,i,r)=>{for(let h=0;h<r;h++){const f=h/(r-1),c=i*(.16+.32*f),l=Math.min(1,f/.13),d=(1-f)**1.7,u=a.createLinearGradient(i/2-c,0,i/2+c,0);for(let p=0;p<=8;p++){const m=p/4-1,g=l*d*Math.exp(-3.2*m*m)*(1-m**8);u.addColorStop(p/8,`rgba(255,255,255,${g.toFixed(3)})`)}a.fillStyle=u,a.fillRect(0,h,i,1)}},!1);this.material=new ae({map:s,color:o.lampGlow?.colour??16770734,opacity:.75,transparent:!0,depthWrite:!1,blending:Ee,fog:!1}),this.shape=new Bt(1,1).rotateX(-Math.PI/2),this.pools=new $t,this.pools.name="Light on the floor";const n=(o.headlights||[]).reduce((a,i)=>Math.abs(i[0])>Math.abs(a?.[0]||0)?i:a,null);if(n)for(const a of[-1,1]){const i=new J(this.shape,this.material);i.scale.set(2.3,1,3.1),i.rotation.y=Math.PI,i.position.set(a*Math.abs(n[0]),.006,n[2]-1.62),this.pools.add(i)}t.add(this.pools)}update(t,o,s,n=!0){this.pools.visible=s&&n,s?this.halos.update(t,o,0,Pl,2,!0):this.halos.group.visible=!1}dispose(){this.halos.dispose(),this.map.dispose(),this.material.dispose(),this.shape.dispose(),this.pools.removeFromParent()}}class Dl extends Or{constructor(t){super(t),this.type=Zt}parse(t){const i=function(z,C){switch(z){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(C||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(C||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(C||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(C||""))}},l=function(z,C,_){C=C||1024;let A=z.pos,D=-1,P=0,j="",T=String.fromCharCode.apply(null,new Uint16Array(z.subarray(A,A+128)));for(;0>(D=T.indexOf(`
`))&&P<C&&A<z.byteLength;)j+=T,P+=T.length,A+=128,T+=String.fromCharCode.apply(null,new Uint16Array(z.subarray(A,A+128)));return-1<D?(z.pos+=P+D+1,j+T.slice(0,D)):!1},d=function(z){const C=/^#\?(\S+)/,_=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,S=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,A=/^\s*FORMAT=(\S+)\s*$/,D=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,P={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let j,T;for((z.pos>=z.byteLength||!(j=l(z)))&&i(1,"no header found"),(T=j.match(C))||i(3,"bad initial token"),P.valid|=1,P.programtype=T[1],P.string+=j+`
`;j=l(z),j!==!1;){if(P.string+=j+`
`,j.charAt(0)==="#"){P.comments+=j+`
`;continue}if((T=j.match(_))&&(P.gamma=parseFloat(T[1])),(T=j.match(S))&&(P.exposure=parseFloat(T[1])),(T=j.match(A))&&(P.valid|=2,P.format=T[1]),(T=j.match(D))&&(P.valid|=4,P.height=parseInt(T[1],10),P.width=parseInt(T[2],10)),P.valid&2&&P.valid&4)break}return P.valid&2||i(3,"missing format specifier"),P.valid&4||i(3,"missing image size specifier"),P},u=function(z,C,_){const S=C;if(S<8||S>32767||z[0]!==2||z[1]!==2||z[2]&128)return new Uint8Array(z);S!==(z[2]<<8|z[3])&&i(3,"wrong scanline width");const A=new Uint8Array(4*C*_);A.length||i(4,"unable to allocate buffer space");let D=0,P=0;const j=4*S,T=new Uint8Array(4),L=new Uint8Array(j);let F=_;for(;F>0&&P<z.byteLength;){P+4>z.byteLength&&i(1),T[0]=z[P++],T[1]=z[P++],T[2]=z[P++],T[3]=z[P++],(T[0]!=2||T[1]!=2||(T[2]<<8|T[3])!=S)&&i(3,"bad rgbe scanline format");let R=0,B;for(;R<j&&P<z.byteLength;){B=z[P++];const I=B>128;if(I&&(B-=128),(B===0||R+B>j)&&i(3,"bad scanline data"),I){const q=z[P++];for(let W=0;W<B;W++)L[R++]=q}else L.set(z.subarray(P,P+B),R),R+=B,P+=B}const U=S;for(let I=0;I<U;I++){let q=0;A[D]=L[I+q],q+=S,A[D+1]=L[I+q],q+=S,A[D+2]=L[I+q],q+=S,A[D+3]=L[I+q],D+=4}F--}return A},p=function(z,C,_,S){const A=z[C+3],D=Math.pow(2,A-128)/255;_[S+0]=z[C+0]*D,_[S+1]=z[C+1]*D,_[S+2]=z[C+2]*D,_[S+3]=1},m=function(z,C,_,S){const A=z[C+3],D=Math.pow(2,A-128)/255;_[S+0]=we.toHalfFloat(Math.min(z[C+0]*D,65504)),_[S+1]=we.toHalfFloat(Math.min(z[C+1]*D,65504)),_[S+2]=we.toHalfFloat(Math.min(z[C+2]*D,65504)),_[S+3]=we.toHalfFloat(1)},g=new Uint8Array(t);g.pos=0;const x=d(g),v=x.width,y=x.height,b=u(g.subarray(g.pos),v,y);let w,M,k;switch(this.type){case fs:k=b.length/4;const z=new Float32Array(k*4);for(let _=0;_<k;_++)p(b,_*4,z,_*4);w=z,M=fs;break;case Zt:k=b.length/4;const C=new Uint16Array(k*4);for(let _=0;_<k;_++)m(b,_*4,C,_*4);w=C,M=Zt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:v,height:y,data:w,header:x.string,gamma:x.gamma,exposure:x.exposure,type:M}}setDataType(t){return this.type=t,this}load(t,o,s,n){function a(i,r){switch(i.type){case fs:case Zt:i.colorSpace=fi,i.minFilter=Wt,i.magFilter=Wt,i.generateMipmaps=!1,i.flipY=!0;break}o&&o(i,r)}return super.load(t,a,s,n)}}async function Fi(e){const t=await Ne(e,"Lighting map could not be loaded"),{data:o,width:s,height:n,type:a}=new Dl().parse(t),i=new me(o,s,n,hi,a);return i.colorSpace=fi,i.minFilter=i.magFilter=Wt,i.flipY=!0,i.needsUpdate=!0,i}const Li=`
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
`;function Tl(e){const t=new J(new ui(5,32,20),new At({uniforms:{workshop:{value:e}},depthWrite:!1,side:Fn,vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w;
      }
    `,fragmentShader:Li+`
      varying vec3 direction;
      void main(){
        gl_FragColor=vec4(room(normalize(direction)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}));return t.frustumCulled=!1,t.renderOrder=-10,t.name="Workshop walls",t}const jl=`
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
`;function Fl(e,t,o,s){const n=new bt({name:"Worn workshop floor",color:6711142,fog:!1,map:t,normalMap:o,normalScale:new pt(.29,.29),metalness:.09,roughness:.7});n.onBeforeCompile=i=>{i.uniforms.axles={value:s},i.uniforms.workshop={value:e},i.vertexShader=`varying vec3 here;
`+i.vertexShader.replace("#include <begin_vertex>",`
      here=(modelMatrix*vec4(position,1.)).xyz;
      #include <begin_vertex>
    `),i.fragmentShader=Li+`varying vec3 here;uniform vec2 axles;
`+i.fragmentShader.replace("#include <shadowmap_pars_fragment>",jl).replace("#include <map_fragment>",`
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
      `)};const a=new J(new Bt(19,19),n);return a.rotation.x=-Math.PI*.5,a.receiveShadow=!0,a}function Ll(e){const{width:t,data:o}=e.image,s=new Uint16Array(t*4),n=Math.round(t*.38)*4;for(let a=0;a<o.length;a+=s.length)s.set(o.subarray(a,a+s.length)),o.set(s.subarray(n),a),o.set(s.subarray(0,n),a+s.length-n);for(let a=0;a<o.length;a+=4){const i=we.fromHalfFloat(o[a+1]),r=i>1.55?Math.pow(1.55/i,.825):1;for(let h=0;h<3;h++){const f=we.fromHalfFloat(o[a+h]);o[a+h]=we.toHalfFloat(Math.min(128,f*r*(h===0?.81:h===2?1.27:1.02)))}}e.mapping=jn,e.wrapS=ee,e.generateMipmaps=!0,e.minFilter=ge,e.needsUpdate=!0}async function Rl(e){const t=new Ke(new di().setURLModifier(Tn)),[o,s,n]=await Promise.all([Fi("/env/workshop.hdr"),t.loadAsync("/ground/concrete_layers_diff.webp"),t.loadAsync("/ground/concrete_layers_nor_gl.webp")]);Ll(o),s.colorSpace=Ht;for(const h of[s,n])h.wrapS=h.wrapT=ee,h.repeat.setScalar(19/4.2),h.anisotropy=6;const{lift:a,footprint:i}=e.userData,r=new $t;r.add(Tl(o),Fl(o,s,n,i)),e.add(r),e.userData.room=r,e.userData.photo=o,e.userData.neutral=e.environment,a.visible=!1}function Bl(e){const t=e?[[-.93,.23],[-.75,-.72],[.29,-.86],[.97,-.15],[.77,.013],[.63,.69],[-.39,.94]]:[[-.92,.25],[-.64,-.67],[.13,-.94],[.78,-.57],[.99,.23],[.48,.78],[-.54,.67]],o=(f,c,l,d)=>t.map(([u,p],m)=>[u*f+l,c+.13*Math.sin(m*3.47)+u*.086+p*.072,p*f+d]),s=o(e?.91:.672,.83,.051,.035),n=o(1,.17,0,0),a=o(e?.923:.797,-.81,-.043,.014),i=[],r=(f,c,l)=>i.push(...f,...c,...l);for(let f=0;f<t.length;f++){const c=(f+1)%t.length;r([0,1.02,0],s[c],s[f]),r([0,-.94,0],a[f],a[c]);for(const[l,d]of[[s,n],[n,a]])r(l[f],l[c],d[f]),r(d[f],l[c],d[c])}const h=new Xt;return h.setAttribute("position",new wt(i,3)),h.computeVertexNormals(),h}function Ul(){const e=new Gr(1),t=e.attributes.position,o=[];for(let s=0;s<t.count;s++){const n=t.getX(s);t.setX(s,n>.9?.18:n<-.9?-1:0),o.push(...n>.9?[10,6.12,2.4]:n<-.9?[.38,.014,.002]:[5.46,1.48,.12])}return e.setAttribute("color",new wt(o,3)),e}function Il(e){e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec4 chipCentre=modelViewMatrix*instanceMatrix[3];
    float distanceToLens=-chipCentre.z;
    transformed*=smoothstep(.095,.92,distanceToLens);
  `)}function Us(e,t,o){const s=t==="spark",n=t==="glass",a=s?new ae({vertexColors:!0,transparent:!0,blending:Ee,depthWrite:!1,toneMapped:!1}):n?new bt({roughness:.146,metalness:.39,envMapIntensity:1.75,transparent:!0,opacity:.718,depthWrite:!1,flatShading:!0}):new bt({roughness:.72,metalness:.075,flatShading:!0});a.onBeforeCompile=Il,a.customProgramCacheKey=()=>"chip-focus-1";const i=new Jt(s?Ul():Bl(n),a,o);return i.name=s?"Hot metal flakes":n?"Lens splinters":"Road debris",i.frustumCulled=!1,i.visible=!1,i.receiveShadow=!s,s||(i.setColorAt(0,new ht),i.instanceColor.setUsage(te)),(n||s)&&(i.renderOrder=s?5:3),i.instanceMatrix.setUsage(te),e.add(i),i}const vs=16,ra=()=>Array.from({length:vs},()=>new Yt),In=`
  uniform vec4 contactPoint[${vs}];
  uniform vec4 motion[${vs}];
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
`,qn=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
`;function Vn(e,t,o,s,n,a){const i=new pi;i.setIndex(t.index);for(const[h,f]of Object.entries(t.attributes))i.setAttribute(h,f);i.instanceCount=0;const r=new J(i,new At({uniforms:o,transparent:!0,side:at,depthWrite:!1,forceSinglePass:!0,vertexShader:n,fragmentShader:`
      varying vec2 coord;
      varying float opacity;
      varying float light;
      uniform sampler2D turbulence;
      ${a}`}));return r.frustumCulled=!1,r.visible=!1,r.name=s,r.renderOrder=3,e.add(r),r}function ql(e,t){const o=new Bt(1,1,142,8);return Vn(e,o,t,"Water displaced by bodywork",In+`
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
    ${qn}
  }`)}function Ri(e,t){const o=[],s=[],n=[],a=et(t);for(let r=0;r<e;r++){const h=a(),f=a(),c=a(),l=a(),d=o.length/3;for(const[u,p]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.push(u,p,0),s.push(h,f,c,l);n.push(d,d+1,d+2,d,d+2,d+3)}const i=new Xt;return i.setAttribute("position",new wt(o,3)),i.setAttribute("launch",new wt(s,4)),i.setIndex(n),i}function Vl(e,t){return Vn(e,Ri(288,801),t,"Aerated jets",`
    attribute vec4 launch;
    varying float seedOffset;`+In+`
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
      ${qn}
    }`)}function El(e,t){return Vn(e,Ri(1352,641),t,"River droplets","attribute vec4 launch;"+In+`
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
    ${qn}
  }`)}class Nl{constructor(t,o){this.points=ra(),this.motion=ra();const s={turbulence:{value:o},contactPoint:{value:this.points},motion:{value:this.motion}};this.layers=[ql(t,s),Vl(t,s),El(t,s)]}update(t,o){let s=0;if(t)for(let n=t.length-1;n>=0&&s<vs;n--){const a=t[n],i=o-a.at;i<0||i>1.48||(this.points[s].set(a.x,a.y,a.z,i),this.motion[s].set(a.vx,a.vz,Math.max(0,-a.vy),a.strength),s++)}for(const n of this.layers)n.visible=s>0,n.geometry.instanceCount=s}dispose(){for(const t of this.layers)t.removeFromParent(),t.geometry.dispose(),t.material.dispose()}}const he=K,ho=9.81,Wl=[8484723,13748150,3485997,6118745],Ol=[4995626,9598043,5523254,3288101],Gl=[16766846,16771462,12355911,9789479],$l=[13945261,15328218,11736588,3684145],Yl=[16766106,9728850,12095586,7951157],Xl=[15859706,12180443,13816003,8429989],Hl=[6358529,14100486,10424324,16746529],ko=e=>e()*2-1;function Kl(e,t,o,s,n){const a=[];let i=0,r=e.clone(),h=t.clone();for(let f=0;f<4;f++){const c={start:i,p:r.clone(),u:h.clone()};a.push(c);let l=.004;for(;i+l<o;){const d=r.x+h.x*l,u=r.z+h.z*l,p=s(d,u)+.01,m=r.y+(h.y-ho*.5*l)*l;if(m<=p&&h.y<ho*l){l=Math.max(.001,l-(m-p)/(h.y-ho*l)),r.addScaledVector(h,l),r.y=s(r.x,r.z)+.01,i+=l,h.y=(ho*l-h.y)*n,h.x*=.54,h.z*=.54;break}l+=ct((m-p)*.064,.023,.14)}if(i===c.start)break;if(f===3||h.y<.34){a.push({start:i,p:r.clone(),u:new he,rest:!0});break}}return a}function Zl(e,t){const o=new Ce;pe(o,e,t);const s=new he(e.x,e.y,e.z).applyQuaternion(o.quaternion).add(o.position),n=new he(e.nx,e.ny,e.nz).applyQuaternion(o.quaternion),a=new he(e.v||0,0,-e.u).applyQuaternion(o.quaternion);return e.point&&(s.copy(e.point),e.point.normal&&n.copy(e.point.normal),e.point.velocity&&a.copy(e.point.velocity)),{origin:s,change:n,v:a,frame:o}}function Ql(e,t,o){const{origin:s,change:n,v:a}=Zl(e,t),i=t.sample(e.s),r=Math.sin(i.heading),h=-Math.cos(i.heading),f=(v,y)=>{const b=v-i.x,w=y-i.z,M=w*r-b*h;return o&&(e.point?.outside||Math.abs(M)>t.width*.5+.63)?o(v,y):i.y+i.slope*(b*r+w*h)+i.bank*M},c=et(13141*e.id+Math.round(e.at*120)),l=e.material==="bale",d=e.material==="post",u=e.material==="wood"||e.material==="tree"||e.material==="timber"||l,p=e.material==="steel"||e.material==="sign",m=e.glass,g=[],x=Math.max(0,Math.floor(e.stress*30+(e.breakaway?d?6:l?52:34:0)+(m?25:0)+e.delta));for(let v=0;v<Math.min(x,95);v++){const y=m&&v<25,b=!y&&p&&c()<.52,w=y?e.z<0?Xl:Hl:p?Wl:l?Gl:d?$l:u?Yl:Ol,M=new ht(w[Math.floor(c()*w.length)]),k=.007+(b?.006:y?.027:u?.097:.043)*c()**2,z=new he(k*(u?1.95:1),k*(.15+c()*.32),k*(.34+c()*.47));y?z.set(k,8e-4+k*.034,k*.64):l?z.set(k*1.52,.0016,.0023):u?z.set(k*1.61,k*.12,k*.225):p?z.y*=.41:z.multiplyScalar(.72);const C=s.clone().add(new he(ko(c)*.15,ko(c)*.115,ko(c)*.19)),_=a.clone().multiplyScalar(c()*.54),S=Math.min(9,1+.54*e.delta+(e.breakaway?.15*e.closing:0));_.addScaledVector(n,S*(c()-.49)),_.x+=ko(c)*S*.93,_.z+=ko(c)*S*.65,_.y+=.31+c()*(2.45+S*.43),b&&_.multiplyScalar(1.7);const A=b?.094+c()*.32:2.55+c()*2.46,D=Kl(C,_,A,f,b?.57:y?.53:.29);g.push({radius:z,chip:M,spark:b,optic:y,life:A,flights:D,spin:31*c()+8})}return g}function Jl(e,t){const o={cloud:{value:t},soot:{value:0}},s=new At({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:`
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
    `}),n=new Jt(new Bt,s,42);return n.frustumCulled=!1,n.visible=!1,n.name="Steam from radiator",n.renderOrder=2,e.add(n),n}class Bi{constructor(t,o){this.world=o,this.parts=Us(t,"chip",480),this.lenses=Us(t,"glass",128),this.sparks=Us(t,"spark",256),this.batches=[this.parts,this.lenses,this.sparks],this.map=kl(),this.steam=Jl(t,this.map),o.course?.stream&&(this.river=new Nl(t,this.map)),this.cache=new WeakMap,this.axis=new he(1,0,0),this.speed=new he,this.emission=new he,this.slipstream=new he,this.pose=new Ce}update(t,o,s=0){this.river?.update(t.excursion?.splashes,t.elapsed+s);const n=t.condition,a=this.parts,i=this.sparks,r=this.pose;this.steam.visible=!1;for(const b of this.batches)b.visible=!1,b.count=0;if(!n||!n.serial&&!n.radiator)return;const h=t.elapsed+s;for(const b of n.events){const w=h-b.at;if(w<0||w>5.02)continue;this.cache.has(b)||this.cache.set(b,Ql(b,t.track,this.world.ground));const M=this.cache.get(b);for(const k of M){if(w>=k.life)continue;const z=k.spark?i:k.optic?this.lenses:a;if(z.count===z.instanceMatrix.count)continue;const C=k.flights;let _=0;for(;_+1<C.length&&C[_+1].start<=w;)_++;const S=C[_],A=w-S.start;r.position.copy(S.p),S.rest||(r.position.addScaledVector(S.u,A),r.position.y-=ho*.5*A*A);const D=ct((k.life-w)*(k.spark?9:2),0,1);if(k.spark){this.speed.copy(S.u),this.speed.y-=ho*A;const P=(.0015+k.radius.x*.185)*D;r.scale.set(ct(this.speed.length()*.007,.013,.21)*D,P,P),r.quaternion.setFromUnitVectors(this.axis,this.speed.normalize())}else{const P=S.rest?0:w*k.spin;r.rotation.set(P*.712,k.spin+P,P*.428),r.scale.copy(k.radius).multiplyScalar(D),S.rest&&(r.position.y+=k.radius.y*.9-.0092),z.setColorAt(z.count,k.chip)}r.updateMatrix(),z.setMatrixAt(z.count++,r.matrix)}}for(const b of this.batches)b.count&&(b.visible=!0,b.instanceMatrix.needsUpdate=!0,b.instanceColor&&(b.instanceColor.needsUpdate=!0));const f=ct((n.temperature-114)/25,0,1)*ct(n.motor*1.7,0,1),c=$r(t,s)+f;if(c<.03)return;const l=this.steam;l.visible=!0,l.material.uniforms.soot.value=f;const d=Yr(t.spec),u=n.rupture,p=u?ct(u.x,d.x-.28,d.x+.28):d.cap,m=Math.max(0,h-(u?.at??0)),g=Math.hypot(t.u,t.v),x=this.emission.set(p,d.vent,d.z);x.applyQuaternion(o.quaternion).add(o.position);const v=this.slipstream.set(-t.v,0,t.u).applyQuaternion(o.quaternion),y=r.matrix;for(let b=0;b<l.count;b++){const w=(b/l.count+m*.862)%1,M=.039+w*.264,k=w*w/(w+.088)*.76;r.position.copy(x).addScaledVector(v,k),r.position.x+=M*Math.sin(b*12.764+w*1.94),r.position.y+=w*(1.68+Math.sin(b)*.408)+w*w*.58,r.position.z+=M*Math.cos(b*10.4-1.42*w),y.identity().setPosition(r.position),y.elements[0]=.103+1.246*w+g*k*.13,y.elements[1]=.055*h+b*.048;const z=Math.max(0,1-w*(1+.075*g));y.elements[2]=w>m*.862?0:Math.min(.29,.384*c)*z*Math.min(1,11*w),l.setMatrixAt(b,y)}l.instanceMatrix.needsUpdate=!0}dispose(){for(const t of[...this.batches,this.steam])t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),t.dispose();this.river?.dispose(),this.map.dispose()}}function t1(e,t,o=0){if(!Number.isFinite(t)||t>2.12||t<.65)return null;if(e){const n=Math.min(.325,.6-.153*t),a=t<=1.84?.887:Math.min(1,.887+.52*(t-1.84));return[n,a]}const s=Math.max(0,Math.min(.24,.493-.186*t+o*.33));return s>.03?[s,1]:null}function To(e,t,o=0){if(e.scissorTest=!!t,!t)return;const s=Math.max(0,Math.floor(e.height*(t[0]-o))),n=Math.min(e.height,Math.ceil(e.height*(t[1]+o)));e.scissor.set(0,s,e.width,n-s)}function e1(e,t,o,s){if(!s)return e.render(t,o);const{width:n,height:a}=e.domElement,i=e.getPixelRatio(),r=Math.floor(s[0]*a);e.setScissor(0,r/i,n/i,(Math.ceil(s[1]*a)-r)/i),e.setScissorTest(!0);try{e.render(t,o)}finally{e.setScissorTest(!1),e.setScissor(0,0,n/i,a/i)}}class o1 extends Je{constructor(){super();const t=new je;t.deleteAttribute("uv");const o=new bt({side:Fn}),s=new bt,n=new Xr(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);const a=new J(t,o);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const i=new Jt(t,s,6),r=new Ce;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),i.setMatrixAt(0,r.matrix),r.position.set(-5.607,-.754,-.758),r.rotation.set(0,.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),i.setMatrixAt(1,r.matrix),r.position.set(6.167,.857,7.803),r.rotation.set(0,.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),i.setMatrixAt(2,r.matrix),r.position.set(-2.017,.018,6.124),r.rotation.set(0,.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),i.setMatrixAt(3,r.matrix),r.position.set(2.291,-.756,-2.621),r.rotation.set(0,-.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),i.setMatrixAt(4,r.matrix),r.position.set(-2.193,-.369,-5.547),r.rotation.set(0,.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),i.setMatrixAt(5,r.matrix),this.add(i);const h=new J(t,eo(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const f=new J(t,eo(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const c=new J(t,eo(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);const l=new J(t,eo(43));l.position.set(-.462,8.89,14.52),l.scale.set(4.38,5.441,.088),this.add(l);const d=new J(t,eo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const u=new J(t,eo(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){const t=new Set;this.traverse(o=>{o.isMesh&&(t.add(o.geometry),t.add(o.material))});for(const o of t)o.dispose()}}function eo(e){return new xt({color:0,emissive:16777215,emissiveIntensity:e})}const{sin:Me,cos:Fe,PI:En}=Math,bs=2*En,He=2694680,Oo=15984592,Kt=2236192,s1=1977408,n1=[11809569,9982499,12160323,3370360,6432807,2506341,5005117,12627342,3691602,8209968,6058627,3422274,6635858];function a1(e,t,o){const s=et(e),n=l=>l[Math.floor(s()*l.length)],a=s()<.42,i=t==="start"||t==="finish",r=i?13067545:n(n1),h=n([4872818,3424600,3353644,5849390,5922138,2763052,2834514]),f=!o&&!i&&s()<.61,c=i?"peak":n(o?["wool","peak","wool","hood","peak","none"]:["peak","none","none","wool","none"]);return{lady:a,jacket:r,trousers:h,knit:f,role:t,marshal:i,headgear:c,length:n(a?[.94,.97,.925,.91]:[.964,.994,1.04,1.025,1.067]),size:a?.856+s()*.133:.955+s()*.223,hat:i?Oo:n([s1,4929322,10629408,3620675,10054692,2564127]),accent:n([15062966,11808278,2309480,4794658,13732903]),face:n([16509400,15518633,16776440,14927797,16113612]),skin:n([11828569,14328956,14593164,14064500]),boots:n([He,4468768,1907481]),shade:.92+.11*s(),scarf:o&&s()<.6,belt:s()<.33,glasses:!o&&s()<.39,stache:!a&&s()<.53,hair:n([2627856,3351322,4796965,2104346]),pattern:f?n([1,1,1,3]):0,stripe:s()<.45||i,faceWide:.91+s()*.168,nose:.92+.15*s(),stance:s()}}const yo=[[0,0,0],[0,286,0],[0,557,23]];for(const e of[-1,1])yo.push([e*192,514,0],[e*192,212,0],[e*192,-52,0],[e*95,0,0],[e*95,-439,0],[e*95,-868,0]);yo.push([0,0,0]);class i1{constructor(t){this.level=t,this.pos=[],this.index=[],this.col=[],this.uv=[],this.j=[],this.w=[],this.color=new ht}grid(t,o,s,n){const a=this.pos.length/3,i=yo[s];for(let r=0;r<=o;r++)for(let h=0;h<=t;h++){const[f,c,l,d,u=1,p=.982,m=.971,g=s,x=0]=n(h/t,r/o,h,r);this.pos.push((f+i[0])*.001,(c+i[1])*.001,(l+i[2])*.001);const v=this.color.setHex(d);if(this.col.push(v.r*u,v.g*u,v.b*u),this.uv.push(p,1-m),this.j.push(s,g,0,0),this.w.push(1-x,x,0,0),r<o&&h<t){const y=a+(t+1)*r+h,b=y+t+1;this.index.push(y,y+1,b,b,y+1,b+1)}}}loft(t,o,s,n=12,a=-1,i=0){const r=Math.max(5,Math.round(n*[.385,.64,1][this.level]));this.grid(r,s.length-1,t,(h,f,c,l)=>{const[d,u,p,m=0,g=0,x=1,v=o,y=t,b=0]=s[l],w=(h-.5)*bs,M=i*(.46*Fe(4*w+l*.85)+.32*Me(w*7-l*.23)+.22*Fe(3*w-l*.98)),k=M*Math.min(u,p,16)/16,z=x*(1+M*.025);return[g+Me(w)*(u+k),d+k*.69,m+Fe(w)*(p+k),v,z,a<0?.982:a*.25+.008+.223*h,a<0?.971:.755+.183*(1-f),y,b]})}oval(t,o,s,n,a,i,r,h,f=10){const c=[],l=this.level===2?7:4;for(let d=0;d<=l;d++){const u=En*(d/l-.5);c.push([n+r*Me(u),i*Fe(u),h*Fe(u),a,s,.79+.21*Me(u)])}this.loft(t,o,c,f)}panel(t,o,s,n,a,i,r=1){this.grid(1,1,t,(h,f)=>[...f?h?i:a:h?n:s,o,r])}finish(){const t=new Xt,o=(s,n,a)=>t.setAttribute(s,new wt(n,a));return o("position",this.pos,3),o("color",this.col,3),o("uv",this.uv,2),t.setAttribute("skinIndex",new Hr(this.j,4)),o("skinWeight",this.w,4),t.setIndex(this.index),t.computeVertexNormals(),t}}function r1(e,t,o){const{lady:s,hat:n,hair:a,headgear:i}=t,r=[10,20,40][e.level],h=[8,16,24][e.level],f=i!=="none",c=238;if(e.grid(r,h,2,(p,m,g,x)=>{const v=(p-.5)*bs,y=o[Number(s)*3920+x*(48/h)*80+g%r*(80/r)]/1.86,b=267*m,w=-41*it((b-188)*.014),M=1+.075*Me(m*En*2),k=y*Me(v)*t.faceWide*M,z=y*Fe(v)*(Math.abs(v)<.35?t.nose:1)+w,C=.51+.49*it((b-32)/52),_=f?1-.53*it((b-124)/57):1;return[k,b,z,t.face,t.shade*_*C,.007+.986*p,(384*Number(s)+1+382*(1-m))/1024]}),t.stache&&e.level>0)for(const p of[-1,1])e.oval(2,a,17*p,93,99*t.nose,21,6,6),e.oval(2,a,32*p,89,95*t.nose,9,7,5);if(t.glasses&&e.level){for(const p of[-1,1])e.oval(2,1513241,38*p,146,91*t.nose,36,22,10),e.oval(2,4215388,38*p,149,95*t.nose,33,16,9),e.oval(2,He,70*p,147,47,5,4,36);e.oval(2,He,0,149,103,10,3.8,4)}if(s&&i!=="hood"&&(e.oval(2,a,0,137,-91,71,81,62,12),e.level>0&&e.oval(2,a,0,80,-107,45,77,39,12)),i==="none")return;const l=i==="wool",d=i==="hood",u=d?t.jacket:n;d&&e.loft(2,u,[[-26,130,103,-42],[46,115,96,-45],[164,103,93,-49],[222,94,83,-49],[260,67,70,-40],[279,4,4,-35]],19,0,3.1),e.loft(2,u,[[169,84,104,-9,0,.5],[172,101,119,-8,0,.64],[185,102,121,-8],[l?202:193,101,120,-8,0,.87],[204,97,115,-8,0,.63],[c,86,103,-11],[265,59,80,-19],[l?283:274,4,3,-23]],20,l?1:0,1.5),l&&t.stripe&&e.loft(2,t.accent,[[188,104,123,-8],[197,103,123,-8]],18),l||e.grid(e.level?16:6,2,2,(p,m)=>{const g=(p-.5)*2.65;return[(100+11*m)*Me(g),178-24*Me(g)**2-7*m,(102+56*m)*Fe(g)-8,u,.61+.39*m]})}function c1(e,t){const{jacket:o,knit:s,accent:n,pattern:a,marshal:i}=t,r=t.size,h=s?167:177,f=t.lady?1.072:1,c=i?Oo:o,l=[[-7,121,84,1,0,.27],[-6,h+24,143,0,0,.49],[4,h+25,144,0,0,.75],[12,h+25,146,0,0,.74],[16,h+25,146,2,0,.5],[21,h+27,147,4],[38,h+26,149,5,0,.83],[56,h+16,137,3,0,.76],[79,h+18,146,3,0,.94,o,1,.04],[104,h+8,137,1,0,.72,o,1,.08],[122,h+9,137,1,0,.91,o,1,.11],[151,h+2,127,0,0,.95,o,1,.23],[224,h-2,130,0,0,1,o,1,.51],[302,h+10,134,3,0,.83,o,1,.84],[328,h+15,141*f,5,0,.92,o,1,.96],[380,194,139*f,7,0,1,o,1,1],[408,199,136*f,3,0,.92,c,1,1],[454,211,124,-1,0,.96,c,1,1],[478,215,119,-4,0,1,o,1,1],[512,196,105,-6,0,1,o,1,1],[539,159,93,-9,0,.95,o,1,1],[570,104,79,-5,0,.62,o,1,1],[575,71,68,-3,0,.46,o,1,1]].map(([p,m,g,...x])=>[p,m*r,g*Math.sqrt(r),...x]),d=r**.67;e.loft(0,t.trousers,[[-103,46*d,59*d,-18,0,.24],[-93,106*d,89*d,-12,0,.33],[-69,153*d,115*d,-11,0,.48],[-33,174*d,123*d,-9,0,.56],[19,177*d,123*d,-12,0,.41],[72,158*d,115*d,-8,0,.32],[84,71*d,58*d,-7,0,.21]],18,2,4.7),e.loft(0,o,l,22,a,s?3.7:6.3),e.loft(1,t.skin,[[237,70,69,-4,0,.48],[275,58,66,2,0,.61],[340,57,58,9,0,.67]],14);const u=t.scarf?n:s?o:t.hat;if(e.loft(1,u,[[234,98,93,13,0,.4],[245,106,99,16,0,.7],[258,101,94,18],[268,99,96,18,0,.67],[277,99,89,21],[t.scarf?314:284,89,83,18],[t.scarf?317:287,64,62,18,0,.44]],18,1,4.2),e.level>0&&!s){e.grid(3,l.length-2,0,(p,m,g,x)=>{const[v,,y,b,,w=1,,M,k]=l[x+1];return[(p-.5)*18,v,b+y+6-3*Math.abs(p-.5),g===1?He:n,w*.9,.982,.971,M,k]});for(const p of[-1,1]){const m=p*93*r;e.panel(1,c,[m-47,99,121],[m+47,99,121],[m-47,134,124],[m+47,134,124],.68),e.panel(1,o,[m-52,109,122],[m+52,109,122],[m-52,144,122],[m+52,144,122],1.03),e.level>1&&e.oval(1,He,m,117,131,5,5,4,7),l1(t)&&e.panel(1,He,[4*p,10,159],[25*p,10,159],[95*p,268,98],[77*p,269,101],.68)}}}function l1(e){return e.role==="camera"||e.belt}function f1(e,t,o,s){const n=t.jacket,a=t.knit?54:63,i=Math.sqrt(t.size)*(t.knit?.84:.915),r=t.stripe?Oo:n,h=[[-582,32,31,0,0,.45,t.hat,s+1,1],[-567,46,43,0,0,.79,t.hat,s+1,1],[-529,45,46,0,0,.8,t.hat,s+1,1],[-524,55,54,0,0,.48,n,s+1,1],[-499,a,61,0,0,.91,n,s+1,1],[-471,a-4,56,0,0,.74,n,s+1,1],[-443,a+4,65,0,0,.96,n,s+1,1],[-381,a+9,68,0,0,.96,n,s+1,1],[-340,a+5,64,0,0,.87,n,s+1,.89],[-314,a+4,61,-6,0,.73,n,s+1,.69],[-301,a+6,68,-10,0,.89,n,s+1,.48],[-283,a-1,65,-5,0,.7,n,s+1,.22],[-253,a+8,69,-1,0,.95,n,s+1,.05],[-176,a+14,73],[-138,a+15,71,0,0,.8,r],[-106,a+20,77,0,0,.96,r],[-96,a+17,74],[-68,a+17,84],[-29,a+15,80],[4,a+11,76],[28,a-4,63],[41,39,39],[51,0,0]].map(([l,d,u,p=0,m=0,...g])=>[l,d*i,u*i,p,m+o*it((l+290)/240)*4,...g]);e.loft(s,n,h,14,t.pattern,5.1);const f=s+2,c=t.scarf?t.boots:t.skin;if(e.loft(f,c,[[-133,11,15,12],[-108,25,36,9],[-78,26,43,5],[-43,24,44,5],[-10,27,34],[13,28,30]],12),e.oval(f,c,-24*o,-61,34,15,41,21,8),e.level===2)for(let l=0;l<4;l++)e.oval(f,c,-11*o,-114+Math.abs(l-2)*5,(l-1.5)*18,14,39,10.6,7);else e.oval(f,c,-11*o,-112,2,18,37,35,7)}function h1(e,t,o,s){const n=t.trousers,a=s+1,i=t.size**.67,r=[[-839,55,62,5,0,.35,n,a,1],[-833,69,82,5,0,.74,n,a,1],[-811,65,80,2,0,.96,n,a,1],[-788,58,72,2,0,.59,n,a,1],[-778,63,76,0,0,.88,n,a,1],[-745,58,69,-1,0,.92,n,a,1],[-673,61,72,-5,0,.94,n,a,1],[-564,69,82,-13,0,.91,n,a,1],[-501,69,79,-4,0,.82,n,a,1],[-474,68,71,2,0,.65,n,a,.82],[-454,71,78,6,0,1,n,a,.68],[-437,70,79,9,0,.96,n,a,.5],[-420,76,78,6,0,.71,n,a,.27],[-397,72,83,4,0,.85,n,a,.1],[-343,75,84,8],[-264,86,99,10],[-156,96,116,7],[-92,99,129,-1,0,.61,n,0,.16],[-42,100,124,-4,0,.4,n,0,.52],[16,97,111,-6,0,.38,n,0,.82],[42,78,88,-8,0,.2,n,0,1]].map(([f,c,l,d=0,u=0,...p])=>[f,c*i,l*i,d,u-o*it((f+211)/160)*17,...p]);e.loft(s,n,r,15,2,5.6);const h=t.boots;if(e.loft(s+2,h,[[-87,1,1,66,0,.11,Kt],[-85,52,124,61,0,.28,Kt],[-80,57,139,66,0,.54,Kt],[-64,58,141,66,0,.69,Kt],[-59,57,141,66,0,.75,t.knit?Oo:h],[-54,56,138,64],[-36,55,137,65],[-21,52,123,53],[-13,50,82,12],[32,51,69,0],[84,50,63,-4]],16),e.level===2)for(let f=0;f<4;f++)e.oval(s+2,6575686,0,-12+f*7,136-f*17,37-f*2.7,3.7,6,7)}function d1(e,t){if(t.role==="camera"){e.loft(15,Kt,[[-47,1,1],[-45,88,41],[-38,88,43,0,0,.9,9670792],[-33,88,43],[34,88,43],[37,88,43,0,0,.9,12303276],[46,86,42,0,0,.7,12039599],[47,0,0]],14),e.oval(15,Kt,0,46,-7,31,16,24,8);const o=[[27,32,Kt],[39,36,Kt],[51,36,10919300],[55,38,Kt],[86,38,Kt],[91,41,4208694],[102,41,Kt],[105,35,Kt],[101,32,4084579],[103,0,791585]];e.grid(e.level===2?18:10,o.length-1,15,(s,n,a,i)=>{const[r,h,f]=o[i];return[Fe(s*bs)*h,Me(s*bs)*h,r,f]})}t.marshal&&(e.panel(15,He,[-94,-117,0],[94,-117,0],[-94,117,0],[94,117,0]),e.panel(15,Oo,[-84,-109,-3],[84,-109,-3],[-84,102,-3],[84,102,-3]),e.panel(15,9208438,[-40,89,-6],[40,89,-6],[-40,119,-6],[40,119,-6]),e.panel(15,13216377,[-79,-3,2],[79,-3,2],[-79,9,2],[79,9,2]))}function u1(e,t,o){const s=new i1(o);c1(s,e),r1(s,e,t);for(const n of[-1,1]){const a=n<0?3:9;f1(s,e,n,a),h1(s,e,n,a+3)}return d1(s,e),s.finish()}const Dt=K,wo=St,{sin:jt,cos:Qt,atan2:bn,abs:p1,sqrt:m1}=Math,g1=(e,t)=>bn(jt(t-e),Qt(t-e)),x1=new Ts(0,0,0,"YXZ");new Dt;const Ui=new Dt,Nt=new Dt,oo=new Dt,Xo=new Dt,po=new Dt,Is=new Dt,qs=new Dt,We=new Dt,zo=new Dt,Vs=new Dt,re=new Dt,Re=new wo,$e=new wo,yn=new wo,ca=new wo,la=new Dt,fa=new Dt,ys=new Dt,So=new Dt,ha=new Dt;new wo;const v1=e=>new Dt(...yo[e]).multiplyScalar(.001),ws=yo.map((e,t)=>v1(t)),b1=ws.map(e=>new wo().makeTranslation(-e.x,-e.y,-e.z));function y1(){return new Kr(yo.map(()=>new Zr),b1)}function Ms(e,t,o,s){o.setPosition(s),e.bones[t].matrixWorld.copy(o)}function mo(e,t,o,s,n,a,i){Re.makeRotationFromEuler(x1.set(s,n,a)),Re.scale(Ui.setScalar(i)),Ms(e,t,Re,o)}function ks(e,t,o,s,n,a,i){Nt.subVectors(o,s);const r=Nt.length();Nt.normalize(),Xo.set(Qt(i),0,-jt(i)),oo.crossVectors(Xo,Nt),oo.lengthSq()<.001&&oo.set(jt(i),0,Qt(i)),oo.normalize(),Xo.crossVectors(Nt,oo).normalize(),Re.makeBasis(Xo,Nt,oo),Re.scale(Ui.set(n,r/a,n)),Ms(e,t,Re,o)}function Ii(e,t,o,s,n){Nt.subVectors(t,e);const a=Nt.length();Nt.normalize();const i=(o*o-s*s+a*a)/Math.max(.001,2*a);po.addScaledVector(Nt,-po.dot(Nt)).normalize(),n.copy(e).addScaledVector(Nt,i).addScaledVector(po,m1(Math.max(2e-5,o*o-i*i)))}const Ho=[[.384,0,-.17],[.178,0,0],[-.031,0,0],[-.24,.006,.09],[-.436,.071,.51],[-.541,.182,1.04],[-.497,.306,1.29],[-.306,.327,1.21],[-.093,.246,.94],[.143,.156,.53],[.325,.113,.11],[.414,.062,-.14]],da=[0,0,0];function w1(e){const t=e*12,o=Math.floor(t),s=t-o;for(let n=0;n<3;n++){const a=Ho[(o+11)%12][n],i=Ho[o][n],r=Ho[(o+1)%12][n],h=Ho[(o+2)%12][n];da[n]=i+.5*s*(r-a+s*(2*a-5*i+4*r-h+s*(3*(i-r)+h-a)))}return da}function M1(e,t,o,s,n,a,i,r,h,f){const c=Qt(i),l=jt(i),d=s.marshal?.114:.096+.031*s.stance,u=.042+.068*s.stance;for(const p of[-1,1]){const m=p<0?6:12,g=(a+(p===1?.5:0))%1,[x,v,y]=w1(g),b=o*p*tt(d,.082,n),w=o*tt(-u*p,x,n);We.set(t.x+b*c+w*l,0,t.z-b*l+w*c);const M=f?h(We.x,We.z):t.y;We.y=M+o*(.084+n*v),qs.copy(ws[m]).applyMatrix4(e.bones[0].matrixWorld),po.set(l+.117*p*c,0,c-.117*p*l),Ii(qs,We,.439*o,.429*o,Is),ks(e,m,qs,Is,o,.439,i),ks(e,m+1,Is,We,o,.429,i);const k=it(r.sx*l+r.sz*c,-.5,.5);mo(e,m+2,We,y*n-k*(1-n),i+.143*p*(1-n),it(r.sx*c-r.sz*l,-.42,.42)*(1-n),o)}}function k1(e,t,o,s,n,a,i,r,h,f,c){const l=t.role==="camera",d=s.marshal,u=Qt(h),p=jt(h);(l||d)&&(ys.set(-.03,.024,.185).applyMatrix4($e),l?(So.set(-.032,.121,.189).applyMatrix4(yn),So.lerp(ys,1-c),Re.copy(yn),Ms(e,15,Re,So)):(So.set(.192,.031,.247).applyMatrix4($e),mo(e,15,So,.61,h-.234,.074,f)));for(const m of[-1,1]){const g=m<0?3:9,x=m*jt(a*rt-.078),v=l||d&&m>0,y=i*(t.role==="wave"&&m>0||t.role==="start"&&m<0?1:0),b=Y(.03,.78,y);zo.set(.179*m*s.size,.202+.042*b,.006+.027*c*Number(l)).applyMatrix4($e);const w=s.belt&&m===1&&!d&&!l,M=.026*jt(r*1.12+t.seed);if(v)l?re.set(m*.091,-.07,.004).applyMatrix4(e.bones[15].matrixWorld):re.set(.073,-.098,-.041).applyMatrix4(e.bones[15].matrixWorld);else{const z=jt(r*5.96+t.step*11),C=w?.148:.232*s.size+.012*s.stance,_=w?-.094:-.327+M*.37,S=w?.149:.114+M;re.set(m*tt(C,.418+.102*z,b),tt(_,.696+.018*Qt(r*6.23),b),tt(S,.153+.057*Qt(r*5.89),b)).applyMatrix4($e)}ha.set(m*(.154+.042*Qt(a*rt)),.095+.185*x,.258+.255*x).applyMatrix4($e),v||re.lerp(ha,n),Nt.subVectors(re,zo),Nt.length()>.557*f&&re.copy(zo).addScaledVector(Nt.normalize(),.557*f);const k=m*(.32+.63*b+.23*n);l?po.set(u*m*.73+p*.45,-1.21,-p*m*.73+u*.45):po.set(u*k-p,-.62-b-.282*n,-p*k-u),Ii(zo,re,.302*f,.264*f,Vs),ks(e,g,zo,Vs,f,.302,h),ks(e,g+1,Vs,re,f,.264,h),v?mo(e,g+2,re,l?-2.74:-2.1,h+m*.24,-m*.13,f):(ca.copy(e.bones[g+1].matrixWorld),Ms(e,g+2,ca,re))}}function z1(e,t,o,s,n,a,i,r,h){const f=a.x-o.x,c=a.z-o.z,l=Math.hypot(f,c),d=t.step*rt,u=Y(.16,3.8,o.speed),p=(t.step+o.walked/2.5)%1,m=1-Y(24,78,l),g=jt(i*.76+d),x=o.look??g1(o.yaw,bn(f,c)),v=o.yaw+it(x,-.64,.64)*m*(1-u),y=s.length,b=(.018*g+.014*Qt(d))*(1-u)-.021*u*Qt(p*rt),w=u*(.055+.036*jt(2*p*rt-.25)),k=(h?r(o.x,o.z):o.y)+y*(.929-w+.005*jt(1.7*i+d));fa.set(o.x+Qt(v)*b,k,o.z-jt(v)*b);const z=v-.135*u*jt(p*rt);mo(e,0,fa,.063*u,z,-.024*g,y);const C=v+.168*u*jt(p*rt)+.039*g,_=.035+.018*g+.276*u;la.set(0,.286,0).applyMatrix4(e.bones[0].matrixWorld),mo(e,1,la,_,C,.02*Qt(d)-.055*u*jt(rt*p),y),$e.copy(e.bones[1].matrixWorld);const S=v+it(x+o.yaw-v,-1.08,1.08)*m*(1-.83*u)+.047*g,A=it(bn(k+y*.7-a.y-.81,l),-.31,.5),D=Y(3.2,9,l)*(1-Y(45,76,l))*(1-u)*(1-Y(.94,1.43,p1(x)));ys.subVectors(ws[2],ws[1]).applyMatrix4($e),mo(e,2,ys,.024+A*m+.026*jt(i*2.32+d)+.082*u,S,.033*g,y),yn.copy(e.bones[2].matrixWorld);const P=(1-u)*(1-Y(12,48,l))*Y(-.54,.26,jt(i*1.35+d)+.54);M1(e,o,y,s,u,p,v,n.nodes[o.node],r,h),k1(e,t,o,s,u,p,P,i,v,y,D)}let Es;async function S1(){return Es||(Es=new Uint8Array(await Ne("/people/profiles.bin","Missing spectator profiles"))),Es}function _1(e,t){const o=Ve(64,64,a=>{const i=a.createRadialGradient(32,32,1,32,32,32);i.addColorStop(0,"rgba(9,7,5,.79)"),i.addColorStop(.36,"rgba(10,9,7,.42)"),i.addColorStop(1,"rgba(13,10,7,0)"),a.fillStyle=i,a.fillRect(0,0,64,64)},!1),s=new ae({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),n=new Jt(new Bt(1,1).rotateX(-Math.PI*.5),s,t*3);return n.frustumCulled=!1,n.instanceMatrix.setUsage(te),e.group.add(n),n}function C1(e,t){const o=e.course.crowd,s=e.course.ground;if(!o.people.length)return;const n=new Ke(e.loader).load("/people/terrace.webp");n.colorSpace=Ht,n.anisotropy=4;const a=new bt({map:n,side:at,roughness:.846,vertexColors:!0});a.onBeforeCompile=p=>ft(p,e,.85),a.customProgramCacheKey=()=>"rally spectators";const i=new Map,r=Qr(o),h=_1(e,o.people.length),f=o.people.map(p=>{const m=p.role==="wave"?"watch":p.role,g=m==="watch"?p.id%14:m==="camera"?p.group%6:p.id%3,x=m+g;if(!i.has(x)){const k=a1(p.seed,m,e.forest||e.alpine);i.set(x,{style:k,levels:[0,1,2].map(z=>u1(k,t,z))})}const{style:v,levels:y}=i.get(x),b={...v,stance:p.step,length:v.length*(.969+.062*(p.pace-4.29)/1.44)},w=new Jr(y[0],a),M=y1();return w.bindMode=tc,w.bind(M,new St),w.name="Roadside "+p.role,w.boundingSphere=new Ln(new K,1.44),w.matrixAutoUpdate=!1,w.castShadow=w.receiveShadow=!0,w.layers.enable(Wo),w.visible=!1,e.group.add(w),{p,mesh:w,rig:M,kit:b,levels:y}}),c=new K(0,1,0),l=new K,d=new Ce;function u(p,m,g,x,v){d.quaternion.setFromUnitVectors(c,l),d.rotateY(v),d.position.set(p,s(p,m)+.024,m),d.scale.set(g,1,x),d.updateMatrix(),h.setMatrixAt(h.count++,d.matrix)}e.moveCrowd=(p,m,g,x)=>{const v=g.audience||r,y=g.rainClock??g.time??0,{distance:b}=Rn(x),w=b==="low"||b==="minimum",M=w?98:b==="medium"?136:172,k=p.position,z=m.position;h.count=0;for(const{p:C,mesh:_,kit:S,rig:A,levels:D}of f){const P=v[C.id];_.boundingSphere.center.set(P.x,P.y+.91,P.z);const j=_.boundingSphere.center.distanceToSquared(k);if(_.visible=j<M*M&&(P.x-z.x)**2+(P.z-z.z)**2>(ec-.26)**2,!_.visible)continue;const T=o.groups[C.group],L=T.nodes[P.node],F=j<576,R=F&&!w?2:j<2916?1:0;if(_.geometry=D[R],z1(A,C,P,S,T,z,y,s,F),!(j>3969)&&(l.set(-L.sx,1,-L.sz).normalize(),u(P.x,P.z,1.08,.81,P.yaw),F))for(const B of[8,14]){const U=A.bones[B].matrixWorld.elements,I=U[12],q=U[14];U[13]-s(I,q)<.164&&u(I+U[8]*.047,q+U[10]*.047,.31,.565,P.yaw)}}h.visible=h.count>0,h.visible&&(h.instanceMatrix.needsUpdate=!0)},e.disposeCrowd=p=>{for(const{rig:m}of f)m.dispose();for(const{levels:m}of i.values())for(const g of m)g&&p.add(g)}}function ua(e=!1){const t=[],o=[],s=[],n=[];function a(r,h,f,c,l=-2,d=0){const u=Z(c);t.push(r,h,f),o.push(u.r,u.g,u.b),s.push(l,d)}if(e)for(let r=0;r<2;r++){const h=t.length/3;for(const f of[-1,1])a(.129*f*r,.02,.129*f*(1-r),4344085),a(.19*f*r,.773,.19*f*(1-r),7897906);n.push(h,h+1,h+3,h+3,h+2,h)}else{for(let h=0;h<3;h++){const f=rt*h/3,c=t.length/3;a(.014*Math.cos(f),-.05,.014*Math.sin(f),5589034),a(.008*Math.cos(f),.84,.008*Math.sin(f),9209909);const l=(c+2)%6;n.push(c,c+1,l,l,c+1,l+1)}for(let h=0;h<8;h++){const f=.163+h*.089,c=2.38*h,l=Math.sin(c),d=Math.cos(c),u=.32-.097*Math.abs(h-3.63)*.35,p=t.length/3,m=h<3?6447400:h<6?5530922:7897906;a(.033*l-.119*d,f+.021,.033*d+.119*l,4344085,-5,-1),a(.033*l+.119*d,f+.021,.033*d-.119*l,5329692,-3,-1),a(.56*u*l-.136*d,f+.031,.56*u*d+.136*l,m,-5,0),a(.56*u*l+.136*d,f+.035,.56*u*d-.136*l,m,-3,0),a(u*l,f-.077,u*d,9209646,-4,1),a(.49*u*l,f+.094,.49*u*d,8223021,-4,0),a(0,f,0,5067811,-4,-1),n.push(p+6,p,p+5,p+5,p,p+2,p+5,p+2,p+4,p+6,p+5,p+1,p+1,p+5,p+3,p+3,p+5,p+4)}for(const[h,f,c]of[[-.012,.811,0],[.012,.811,0],[-.016,.874,.04],[.016,.874,.04],[-.023,.88,.107],[.023,.88,.107]])a(h,f,c,8483884);const r=t.length/3-6;n.push(r,r+1,r+2,r+2,r+1,r+3,r+2,r+3,r+4,r+4,r+3,r+5)}const i=t.length/3;for(const r of[-1,1])for(const h of[-1,1])a(.178*h,.87+.097*r,.11+.057*r,16763668,h,r);return n.push(i,i+1,i+2,i+2,i+1,i+3),dt(t,n,o,s)}function P1(e){const t=new xt({vertexColors:!0,side:at});return t.onBeforeCompile=o=>{ft(o,e),Rt(o,e,.57),o.uniforms.cropClock=e.lampUniforms.rainClock,o.vertexShader=`uniform float cropClock; varying vec2 blossom; varying float late;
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
      `)},t}const qi=[[881,1085,-1,36],[1124,1326,1,29],[1459,1644,-1,49],[2368,2477,1,27]],A1=`
  float radius=sqrt(stemCover);
  if(blossom.x> -1.5){
    transformed.y=.87+(transformed.y-.87)*radius;
  }
  transformed.xz*=radius;
  transformed.y*=.87+.13*stemCover;
`;function D1(e,t){return qi.some(([o,s,n,a])=>e>o&&e<s&&t*n>5.63&&t*n<a+2)}function T1(e){const t=et(555419),o=Io(e,ua(),P1(e),165,32,{cast:!0,taper:A1}),s=e.sunflowers={count:0,clearance:1/0};for(const[n,a,i,r]of qi)for(let h=0;h<r/.7;h++){const f=(6.15+h*.7)*i;for(let c=n+t()*.4;c<a;){const l=e.track.sample(c);if(c+=.46/Math.max(.35,1-f*l.curvature),t()<.14)continue;const{x:d,z:u}=H(l,f+.1*(t()-.5),0,.13*(t()-.5)),p=N(.138*d,.132*u);if(p<.22||h*.7>r-6+2.6*p)continue;const m=e.nearest(d,u);if(m.d<5.96||m.lateral*i<0||Math.abs(m.s-l.s)>15)continue;const g=e.ground(d,u),x=1.135+.62*p+.46*t(),v=.78+.42*t(),y=Z(16774094,.64+.48*t());o.add(d,g-.043,u,0,-.671+(t()-.5)*1.23,0,v,x,v,y)&&(s.count++,s.clearance=Math.min(m.d,s.clearance))}}o.finish(ua(!0))}function j1(){const o=et(751),s=new Uint8Array(512*256*4);for(let a=0;a<435;a++){const i=444*o()+34,r=256*(.18+.65*(o()+o())*.5),h=12+19*o(),f=o()*rt,c=(.55+.45*o())*(.6+.58*a/435)*(.5+r/256);for(let l=-Math.ceil(h);l<=h;l++)for(let d=-Math.ceil(h);d<=h;d++){const u=Math.floor(i+d),p=Math.floor(r+l),m=Math.atan2(l,d)+f,g=Math.hypot(d,l)/h,x=Math.cos(5*m),v=.755+.14*x+.063*Math.cos(2*m)+.034*Math.cos(28*m);if(g>v)continue;const y=x>.976&&g<v*.92,b=c*(.6+.32*g+(y?.34:0)+.17*o()+.15*x),w=(p*512+u)*4;s[w]=Math.min(255,158*b),s[w+1]=Math.min(255,182*b),s[w+2]=Math.min(255,66*b),s[w+3]=255}}const n=new me(s,512,256);return n.colorSpace=Ht,n.generateMipmaps=!0,n.minFilter=ge,n.magFilter=Wt,n.needsUpdate=!0,n}function pa(e,t,o,s,n,a,i,r){const h=e.pos.length,f=h/3;for(const[c,l]of[[-1,0],[1,0],[-1,1],[1,1]]){const d=o.clone().addScaledVector(s,n*.5*c);d.y+=l*a,d.x-=s.z*i*l,d.z+=s.x*i*l,e.pos.push(d.x,d.y,d.z);const u=l?1.62:.77;e.col.push(u*r.r,u*r.g,u*r.b),e.uv.push((c+1)*.5,l)}e.idx.push(f,f+1,f+2,f+2,f+1,f+3),qe(e,t,h,e.pos.length)}const Oe=(e,t)=>e.clone().setY(e.y+t);function F1(e,t,o,s){const{p:n,side:a,width:i,rows:r,begin:h,pitch:f,sections:c}=o,l=e.details,d={pos:[],idx:[],col:[],uv:[]},u=n.heading,p=new K(Math.cos(u)*a,0,Math.sin(u)*a),m=new K(-p.z,0,p.x);for(let x=0;x<r;x++){const v=x*f-i*.5;let y=null;const b=h+1.24*s(),w=x%7===5;for(let M=0;M<=c;M++){const k=H(n,(b+4.3*M)*a,0,v);if(k.y=e.ground(k.x,k.z),y){const z=e.course.panel(y,k,1.51,25+8*s(),783);e.vines.pieces.push(z),l.active=z;const C=(_,S)=>{const A=Oe(_,1.61+.28*s()).addScaledVector(m,.13*s()-.065);l.beam(Oe(_,-.18),A,S,S,Z(12032886,.63+.44*s()))};C(y,M===1?.108:.079),M===c&&C(k,.108);for(const _ of[.72,1.3])l.beam(Oe(y,_),Oe(k,_),.017,.017,6574656);for(let _=0;_<4;_++){if(s()<(w?.19:.035))continue;const S=y.clone().lerp(k,(_+.44+s()*.26)*.25),A=Oe(S,.75).addScaledVector(m,.37*s()-.19);l.beam(Oe(S,-.011),A,.055,.051,4730908);const D=N(S.x*.114,S.z*.089),P=Z(D<.29?13952683:D<.56?16777192:16769944,.87+.68*s()),j=(w?1.21:1.55)*(.79+.44*s()),T=Oe(A,-.491);for(const L of[-1,1])pa(d,z,T.clone().addScaledVector(m,L*.264),p,1.68,j,L*(.17+.28*s()),P);pa(d,z,T,m,1.53,j*.96,.26*(s()-.5),P)}l.active=null}y=k}}const g=new J(dt(d.pos,d.idx,d.col,d.uv),t);g.name="Vineyard • "+n.s,g.castShadow=g.receiveShadow=g.userData.obstacle=!0,g.layers.enable(mt),Ie(g,d),e.put(g,397,!1,92)}function L1(e){const t=et(18342),o=new xt({vertexColors:!0,map:j1(),alphaTest:.32,side:at});o.onBeforeCompile=n=>{ft(n,e),Rt(n,e,.57)},o.customProgramCacheKey=()=>"vineyard";const s=[[1910,1,39,13,9],[2096,-1,35,8.6,8],[2104,1,32,8.1,10]].map(([n,a,i,r,h])=>{const f=e.track.sample(n),c=2.69;return{p:f,side:a,rows:i,pitch:c,width:c*(i-1),begin:r,sections:h,u:Math.cos(f.heading),v:Math.sin(f.heading)}});e.vines={pieces:[],inside(n,a,i=0){return s.some(({p:r,side:h,width:f,begin:c,sections:l,u:d,v:u})=>{const p=n-r.x,m=a-r.z;if(Math.abs(p*u-m*d)>f*.5+i+.64)return!1;const g=h*(p*d+m*u);return g>=c-i&&g<=c+l*4.3+.66+i})}};for(const n of s)F1(e,o,n,t)}function R1(e){const t=new At({fog:!0,uniforms:{...oc.clone(sc.fog),ripples:{value:Qe(e)},windTime:e.lampUniforms?.rainClock||{value:0},sunRay:{value:new K(...js(e.track)).normalize()}},vertexShader:`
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
      }`}),o=new Bt(8600,8700).rotateX(-Math.PI/2).translate(0,e.waterLevel,-1675);o.computeBoundingSphere();const s=new J(o,t);s.layers.enable(mt),s.name="Laguna Razim",e.put(s,4700,!0)}function ne(e,t,o=310){const s=[],n=[],a=[],i=[],r=[],h=et(o),f=(m,g,x)=>H(e.track.sample(m),g,x),c=(m,g,x,v)=>{const y=s.length/3;return s.push(m.x,m.y,m.z),a.push(g,x),i.push(v.r,v.g,v.b),y};function l(m,g,x,v,y=1,b=3.6,w=16777215){const M=[m,g,x,v].map(T=>T.isVector3?T:f(...T)),[k,z,C,_]=M,S=h(),A=h(),D=(k.distanceTo(z)+_.distanceTo(C))*.5/b,P=(k.distanceTo(_)+z.distanceTo(C))*.5/b,j=s.length/3;for(const[T,L]of M.entries()){const F=typeof y=="number"?y:y[T];c(L,S+(T===1||T===2?D:0),A+(T>1?P:0),Z(w,F))}n.push(j,j+1,j+2,j,j+2,j+3)}function d(m,g,x=1,v=3.6,y=16777215,b){const w=s.length;l(...m,x,v,y),l(...g.slice().reverse(),x,v,y);for(let M=0;M<4;M++){const k=(M+1)%4;l(m[k],m[M],g[M],g[k],x,v,y)}b&&qe({parts:r},b,w,s.length)}function u(m,g,x,v,y,b,w,M,k,z){const C=_=>[[_,x,y],[_,v,y],[_,v,b],[_,x,b]];d(C(m),C(g),w,M,k,z)}function p(m,g=221,x=!0){if(!s.length)return;const v=new J(dt(s,n,i,a),m);return r.length&&Ie(v,{parts:r}),v.name=t,v.castShadow=v.receiveShadow=v.userData.obstacle=x,v.layers.enable(mt),v.layers.enable(Wo),e.put(v,g,!1,165),v}return{P:f,vertex:c,quad:l,block:d,slab:u,ix:n,finish:p}}const B1={concrete_layers:"/ground/concrete_layers_diff.webp",old_stone_wall:"/ground/old_stone_wall_diff.webp",marble_cliff_06:"/ground/marble_cliff_06_diff.webp"};function vo(e,t="concrete_layers"){const o=new bt({side:at,roughness:.88,vertexColors:!0,map:e.texture(B1[t]),normalMap:e.texture("/ground/concrete_layers_nor_gl.webp",!0),normalScale:new pt(.65,.65)});return o.onBeforeCompile=s=>{ft(s,e,1.3),Rt(s,e,.61)},o}function U1(e){const[t,o]=e.track.bridge,s=.5*(t+o),{track:n,details:a}=e,i=n.width*.5+1.19,r=et(7429),h=ne(e,"Bicaz • river arch"),f=ne(e,"Bicaz • bridge parapets"),c=vo(e),l=vo(e,"old_stone_wall"),d=i+.427;mi(e,d,i-.875,.147,.45);const u=(m,g,x=0)=>[s-.758*m+(6.96+x)*Math.sin(g),m,-2.81+(2.19+x)*Math.cos(g)],p=(m,g,x)=>[u(m,g,.01),u(m,x,.01),u(m,x,.378),u(m,g,.378)];for(let m=0;m<31;m++){const g=Math.PI*(m/31-.5),x=Math.PI*((m+1)/31-.5);h.quad(u(-d,g),u(d,g),u(d,x),u(-d,x),.21,3.54);for(const v of[-1,1]){const y=v*d,b=u(y,g),w=u(y,x);h.quad(b,w,[w[0],y,-.11],[b[0],y,-.11],[.49,.49,.78,.78],3.16,14605256);const M=k=>p(y+v*k,g+.002,x-.002);f.block(M(.037),M(-.21),.89+.43*r())}}for(const m of[-1,1]){const g=m*d,x=m*i;for(const b of[-1,1]){const[w]=u(g,b*Math.PI/2),M=s+b*12.23;h.quad([w,g,-5.7],[w,g,-.11],[M,g,-.11],[M,g,-5.7],[.24,.71,.67,.26],3.16);const[k]=u(-g,b*Math.PI/2);m===1&&h.quad([w,g,-5.7],[k,-g,-5.7],[k,-g,-2.81],[w,g,-2.81],.43,3.04)}const v=9,y=(o-t+2)/v;for(let b=0;b<=v;b++){const w=t-1+b*y,M=n.sample(w),k=b===0||b===v,z=k?.24:.138,C=k?1.136:1.021,_=x+m*z,S=e.course?.box(H(M,_,.083),2*z,2*z,C+.017,M.heading,"stone",k?0:189,k?0:19700);S&&!k&&(S.railFace=2),f.slab(w-z,w+z,_-z,_+z,.083,C,1.14+.26*r(),2.13,16777215,S),f.slab(w-z-.03,w+z+.03,_-z-.026,_+z+.026,C,C+.1,.87,2.13,16777215,S),a.active=S;const A=(T,L,F,R,B,U)=>a.box(H(M,_,L,T),F,R,B,M.heading,U);if(k)for(let T=0;T<5;T++){const L=w+(b?1:-1)*(z+.009),F=.202+T*.146,R=(B,U)=>H(n.sample(L),_+B*m,U);a.face(R(-.19,F),R(.19,F+.126),R(.19,F+.272),R(-.19,F+.146),T%2?3684145:15790295)}else A(-z-.009,.87,.146,.11,.025,4341302),A(-z-.03,.87,.119,.076,.018,m===1?12794137:14803151);if(a.active=null,b===v)break;f.slab(w,w+y-.009,m*(i-.83),m*(i+.467),-.19,.146,.86+.18*r()),f.slab(w,w+y-.009,m*(i-.875),m*(i-.83),-.09,.147,1.53,2.66,b%2?6973540:16381665);const D=n.sample(w+z),P=n.sample(w+y-(b===v-1?.24:.138)),j=(T,L)=>H(T,x+m*.14,L);a.active=e.course?.panel(j(D,.407),j(P,.407),.476,67,9150,"steel"),a.active&&(a.active.railFace=3);for(const T of[.46,.824]){const L=j(D,T),F=j(P,T);a.beam(L,F,.096,.083,Z(4740179,.88+.33*r())),A(z+.039,T,.17,.147,.072,5128500),A(z+.046,T,.317,.055,.039,3683888)}a.active=null}}f.slab(t-.93,o+.93,-d,d,-.22,-.063,.61),h.finish(l,253),f.finish(c,274);for(const[m,g,x]of I1){const v=ne(e,"Bicaz • wall "+m,m),y=ne(e,"Bicaz • coping "+m,m+1),b=Math.ceil((g-m)/1.56),w=x*(n.width/2+.92);for(let M=0;M<b;M++){const k=tt(m,g,M/b),z=tt(m,g,(M+1)/b)-.022,C=n.sample(.5*(k+z)),_=M===0||M===b-1,S=.64+.24*r(),A=(_?.278:.414)+.05*r(),D=e.course?.box(H(C,w,-.084),.466,z-k,A+.187,C.heading,"stone",396,14600);v.slab(k,z,w-.222,w+.222,-.221,A,S,2.42,14604747,D),y.slab(k-.007,z+.007,w-.246,w+.246,A,A+.084,1.37*S,1.89,14933703,D),(M%5===1||_)&&A>.29&&(a.active=D,a.box(H(C,w-x*.228,A-.078),.038,.106,.166,C.heading,3749419),a.box(H(C,w-x*.25,A-.078),.015,.071,.133,C.heading,x>0?12074017:15131081),a.active=null)}v.finish(l,231),y.finish(c,231)}}const I1=[[1182,1253,1],[1282,1337,1],[1354,1439,1],[1447,1506,1],[1523,1627,1],[1657,1741,1],[1776,1836,1],[1840,1898,1],[2021,2103,-1],[2114,2171,-1],[2194,2296,-1],[2331,2363,-1],[2370,2474,-1],[2516,2620,-1],[2633,2686,-1],[2736,2782,-1],[2794,2847,-1]];function Vi(e){const t=new bt({vertexColors:!0,side:at,roughness:.89,metalness:0,map:e.texture("/ground/marble_cliff_06_diff.webp"),normalMap:e.texture("/ground/marble_cliff_06_nor_gl.webp",!0),normalScale:new pt(.94,.94)}),o={cracks:{value:e.texture("/ground/marble_cliff_01_diff.webp")},seams:{value:e.texture("/ground/marble_cliff_01_nor_gl.webp",!0)},lichen:{value:e.texture("/ground/mossy_rock_diff.webp")},stonePatch:{value:Qe(e)}};return t.onBeforeCompile=s=>{ft(s,e,1.2),Rt(s,e,.57),Object.assign(s.uniforms,o),s.fragmentShader=`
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
      `)},t}const Ns=e=>1-2*Math.abs(.5-e),Ko=[-3.68,-1.62,-.52,.07,.63,1.08,1.94,2.76,3.54,4.14,4.83,5.96,7.44,9.1,10.8,13.55,16.3,18.64,21.4,25.9,30.1,35.9,41.9,47.8,54,62,70,78,87,97,111,126,150];function q1(e){const t=Vi(e),o=e.track,s=et(2474),n=e.ledges=[],a=e.rockFeet=[];for(const i of nc){const[r,h,f,c,l,d]=i,u=Math.ceil((h-r)/(c<9?.77:1.43)),p=Ko.findIndex(_=>_>=l*1.245),m=p+4,g=[],x=[],v=[],y=[],b=[],w=.74+.48*s(),M=10*s(),k=10*s(),z=f<0;for(let _=0;_<=u;_++){const S=tt(r,h,_/u),A=o.sample(S),D=ac(S,i),P=ic(S,i),j=x.length/3,T=Math.sin(.039*S)*.14+f*.173,L=.82+.48*N(.061*S,.87),F=1.77*N(.097*S,-9.6)-.74,R=e.ground(A.x+f*D*Math.cos(A.heading),A.z+f*D*Math.sin(A.heading)),B=it(R-A.y,-6,9),U=Y(2,11,P);let I=null;for(let q=0;q<m;q++){const W=q>p,E=Math.min(1,Math.max(0,Ko[Math.min(q,p)]/Ko[p])),V=q<4?Ko[q]:P*E,G=B+V,X=S+.247*G*f,O=Ns(N(X*.092,G*.041+k)),$=Ns(N(X*.267,G*.086+k)),Q=G+.18*S+.51*O,ot=Ns(N(S*.038,Q*.299)),st=N(.0395*S,.083*G),nt=N(.66*G,.68*S)-.5,lt=Y(.52,.92,ot)*.94+.23*$,Mt=it((G+3)*.07);let gt=D+(.43*lt+.46*$-.27)*L+nt*.17+.31*(st-.5);gt+=d*Math.max(0,V-4.1)*(.51+1.07*st),gt+=Mt*U*(O*2.35+$*1.35+.75*ot-2.27)*it(V*.14,.12,3.7),gt-=Y(2.42,5.33,V)*(1-Y(5.52,10,V))*F,gt=Math.max(V>3.6?3.4:4.39,gt);const _t=Math.abs(A.curvature);_t>.017&&f*A.curvature>0&&(gt=Math.min(gt,Math.max(D+.2,.88/_t)));let zt=G+Math.min(1,Math.max(0,V*.24))*(.45*(ot-.5)+.39*nt+1.58*(O-.5));if(W){const yt=q-p;gt=I.offset+[0,1.86,5.6,8.2][yt],zt=I.rise-(yt===3?P+12:yt*.89)}const kt=W?I.drift:it(V*.091,.22,1)*(.75*($-.5)+.15*nt),vt=H(A,f*gt,0,kt);if(vt.y=A.y+zt,q===p&&(I={offset:gt,rise:zt,drift:kt}),q===5&&(g[_]=vt,_%5===0&&a.push({x:vt.x,z:vt.z,top:P})),W&&q===p+1&&P>12&&s()<.35){const yt=e.nearest(vt.x,vt.z);yt.d>8&&vt.y>yt.y+6&&n.push({x:vt.x,z:vt.z,y:vt.y-1.6,h:3.3+s()*8.6})}x.push(vt.x,vt.y,vt.z);const oe=it(Y(-.3,4.5,V)*.47+.53),Ut=(.75+.42*O-.21*lt+.28*st)*w*oe,xe=N(S*.094,G*.04)*.22;if(b.push(Ut*(.88+xe),Ut*.989,Ut*(1.09-xe)),v.push(M+(.123*S+T*zt*.095),k+(.123*vt.y-.032*S+.11*O)),_&&q){const yt=j+q,It=yt-m;z?y.push(It-1,yt-1,yt,It-1,yt,It):y.push(It-1,yt,yt-1,It-1,It,yt)}}}for(const _ of[0,u]){const S=x.length/3,A=o.sample(_===0?r:h);for(let P=0;P<m;P++){const j=3*(_*m+P),T=x[j],L=x[j+1],F=x[j+2],R=(T-A.x)*Math.cos(A.heading)+(F-A.z)*Math.sin(A.heading);x.push(T,L,F),v.push(M+R*.123,k+L*.123),b.push(b[j],b[j+1],b[j+2])}const D=S+m-1;for(let P=1;P<m-1;P++)_===0===z?y.push(D,S+P-1,S+P):y.push(D,S+P,S+P-1)}const C=new J(dt(x,y,b,v),t);if(C.name="Hășmaș • limestone "+r,C.castShadow=C.receiveShadow=C.userData.rockShadow=C.userData.obstacle=!0,C.layers.enable(mt),C.layers.enable(Wo),e.put(C,812,!1,290),e.course)for(let _=2;_<=u+1;_+=2){const S=g[_-2],A=g[Math.min(u,_)],D=A.clone().sub(S),P=S.clone().lerp(A,.5);P.y=Math.min(S.y,A.y)-4.5,e.course.box(P,.65+Math.hypot(D.x,D.z),.43,Math.max(8,l*.84),Math.atan2(D.z,D.x),"rock")}}}const le=4.05,Ye=1.81,V1=3.59,hs=(e,t=0)=>[(le+t)*Math.sin(e),Ye+(V1+t)*Math.cos(e)];function E1(e){const[t,o]=e.track.gallery,s=e.track.sample(t),n=e.track.sample(o),a=new St().makeRotationY(-s.heading);a.setPosition(s.x,s.y,s.z).invert();const i=vo(e,"marble_cliff_06");return i.normalMap=e.texture("/ground/marble_cliff_06_nor_gl.webp",!0),i.normalScale.set(.9,.9),i.onBeforeCompile=r=>{ft(r,e,1.43),r.uniforms.bore={value:a},r.uniforms.boreGrade={value:new pt(o-t,(n.y-s.y)/(o-t))},r.fragmentShader=`uniform mat4 bore; uniform vec2 boreGrade;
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
        vec3 vLamp=`)},i}function N1(e){const[t,o]=e.track.gallery,s=ne(e,"Bicaz • rock vault"),n=Math.ceil((o-t)*1.62),a=[[-le,-.46],[-le,.67],[-le,1.21]];for(let c=0;c<=32;c++)a.push(hs((c/32-.5)*Math.PI));a.push([le,1.21],[le,.67],[le,-.46]);const i=a.length;for(let c=0;c<=n;c++){const l=tt(t,o,c/n),d=e.track.sample(l),u=Y(.98,3.8,Math.min(l-t,o-l));let p=0;for(let m=0;m<i;m++){const[g,x]=a[m];m&&(p+=Math.hypot(g-a[m-1][0],x-a[m-1][1]));const v=N(l*.69,p*1.37),y=N(l*.4+m*.023,3),b=u*(.034*N(l*.37,m*.41)+.012*v-.022),w=H(d,g*(1+b),x+Math.max(0,x-Ye)*b),M=s.vertex(w,l*.169,.169*p,Z(13158079,(.88+.34*v-.34*y)*(.48+.52*Y(0,1.6,x))));c&&m&&s.ix.push(M-i-1,M-i,M,M-i-1,M,M-1)}}const r=ne(e,"Bicaz • drainage"),h=e.details;for(const c of[-1,1])for(let l=0;l<34;l++){const d=t+l*2,u=e.track.sample(d+1),p=.065+.82*(1-Y(.2,8,Math.min(d-t+1,o-d-1)));r.slab(d,d+1.984,c*3.86,c*4.29,-.16,.122,p),r.quad([d,c*3.855,0],[d+1.98,c*3.855,0],[d+1.98,c*3.855,.109],[d,c*3.855,.109],p*(l%2?.24:1.75)),e.course?.box(H(u,c*4.31,-.34),.9,2.025,4.14,u.heading,"rock"),h.beam(H(u,c*3.82,2.64,-1.02),H(u,c*3.82,2.64,1.01),.045,.043,2631464),l%3===0&&(h.box(H(u,c*3.98,.51),.21,.195,.055,u.heading,1315608),h.box(H(u,c*3.955,.51,-.034),.103,.14,.015,u.heading,c>0?14896919:14803151))}const f=ne(e,"Bicaz • amber glass");for(let c=0;c<6;c++){const l=(c%2?-1:1)*3.68,d=tt(t,o,(c+.5)/6),u=e.track.sample(d);h.box(H(u,l,3.14),.44,.17,.97,u.heading,2499879),h.box(H(u,l*1.04,2.89),.061,.47,.064,u.heading,4078130),f.slab(d-.365,d+.365,l-.164,l+.164,2.986,3.07,1,1,16755796);for(let p=-2;p<=2;p++)h.box(H(u,l,2.982,p*.156),.35,.016,.018,u.heading,4143405)}f.finish(new ae({vertexColors:!0,color:new ht(4,4,4)}),165,!1),s.finish(E1(e),195),r.finish(vo(e),158)}function ma(e,t,o,s,n){const a=et(847+Math.round(t)),i=(r,h,f)=>[t+o*f,...hs(r,h)];for(let r=0;r<31;r++){const h=(r/31-.5)*Math.PI,f=((r+1)/31-.5)*Math.PI;s.quad(i(h,0,0),i(f,0,0),[t,hs(f,1.22)[0],7.04],[t,hs(h,1.22)[0],7.04],[.67,.67,.91,.91],2.92);const c=r===15,l=c?-.216:-.15-.032*a(),d=u=>[i(h+.002,0,u),i(f-.002,0,u),i(f-.002,c?.669:.53,u),i(h+.002,c?.669:.53,u)];n.block(d(l),d(.22),1.12+.51*a(),2.85,16183260)}n.slab(t-o*.237,t+o*.21,-5.7,5.7,6.83,7.17,1.34),n.slab(t-o*.294,t+o*.23,-5.8,5.8,7.17,7.292,.94);for(const r of[-1,1]){const h=r*le;s.quad([t,h,-.49],[t,r*5.27,-.49],[t,r*5.27,Ye],[t,h,Ye],[.39,.53,.97,.79],3.1),s.quad([t,h,Ye],[t,r*5.27,Ye],[t,r*5.27,7.04],[t,r*5.26,7.04],.74,3.1);const f=t-o*3.37;s.quad([t,r*5.25,-.6],[f,r*8,-.6],[f,r*8,2.7],[t,r*5.25,7.04],[.34,.37,.77,.94],3.5);for(let l=0;l<5;l++){const d=l*.403-.17;n.slab(t-o*.163,t+o*.22,h,r*(le+.538),d,d+.391,1.11+.53*a())}n.slab(t-o*.201,t+o*.16,h,r*(le+.621),1.698,Ye,1.72);const c=t-o*.194;for(let l=0;l<6;l++){const d=.14+.218*l;e.details.face(...[[c,r*4.13,d],[c,r*4.48,d+.19],[c,r*4.48,d+.408],[c,r*4.13,d+.218]].map(u=>n.P(...u)),l%2===0?2105373:15920857)}}}function W1(e){const[t,o]=e.track.gallery,s=ne(e,"Bicaz • tunnel spur"),n=et(2558),a=42;for(let i=0;i<=76;i++){const r=tt(t,o,i/76),h=Y(0,12,Math.min(r-t,o-r));for(let f=0;f<=a;f++){const c=tt(-21,21,f/a),l=i<20?1:-1,d=i===0||i===76?0:Math.min(1,Math.min(i,76-i)*.32),u=N(.099*r,.093*c),p=6.72+d*(8+9*u)+h*(5.17+12.6*u+4.18*N(.327*r,c*.298)),m=s.P(r+l*(.11-.97*d+1.77*d*N(c*.33,r*.241)),c,p);h>.39&&n()<.131&&e.ledges.push({x:m.x,z:m.z,y:m.y-2.17,h:5.25+n()*9});const g=s.vertex(m,(c+.24*p)*.128,(p*.8+r*.742)*.128,Z(15592417,.63+.55*N(c*.37,r*.089)));i&&f&&s.ix.push(g-a-2,g-a-1,g,g-a-2,g,g-1)}}s.finish(Vi(e),518).userData.rockShadow=!0}function O1(e,t){const o=ne(e,"Bicaz • distance markers"),s=et(7677),n=-e.track.width/2-.952;for(let a=0;a<14;a++){const i=238+a*6.28,r=e.track.sample(i),h=e.course?.box(H(r,n),.38,.36,.78,r.heading,"stone",132,4650),f=(l,d)=>[[i-d,n-d,l],[i+d,n-d,l],[i+d,n+d,l],[i-d,n+d,l]],c=1.19+s()*.52;o.block(f(-.24,.232),f(.715,.168),c,1.7,16248537,h),o.block(f(.715,.169),f(.779,.128),c*.93,1.7,16775132,h)}o.finish(t,236)}function G1(e){const[t,o]=e.track.gallery,s=ne(e,"Bicaz • portal walls"),n=ne(e,"Bicaz • arch stones"),a=vo(e);N1(e),ma(e,t,1,s,n),ma(e,o,-1,s,n),W1(e),s.finish(vo(e,"old_stone_wall"),351),n.finish(a,328),O1(e,a)}const Ot="#f2ecd8",Ge="#1b1b1b",Pe="#aa201b",Zo="#123658",$1="#e6ac2a",ga=["#184889","#f3be2b","#bf2b20"],Ei={start:[0,0,2048,236],finish:[0,236,2048,236],dacia:[0,472,1024,236],route:[1024,472,1024,236],flag:[0,708,475,316],stop:[475,708,316,316],go:[791,708,316,316],warning:[1107,708,316,316],ribbon:[1423,708,625,72],club:[1423,780,625,244]};function Y1(e){return globalThis.document?.createElement?Ve(2048,1024,t=>{const o=(u,p,m,g,x)=>{t.fillStyle=x,t.fillRect(u,p,m,g)},s=et(13401);function n(u,p,m,g,x,v=Ge,y='bold 144px "Barlow Condensed", Arial'){t.save(),t.font=y;const b=t.measureText(u);t.textBaseline="alphabetic",t.translate(p,m),t.scale(g/b.width,x/(b.actualBoundingBoxAscent||113)),t.fillStyle=v,t.fillText(u,0,0),t.restore()}function a(u,p,m,g,x,v){for(let y=0;y<v;y++)for(let b=0;b<x;b++)(b+y)%2===0&&o(u+m*b/x,p+g*y/v,m/x+.6,g/v+.6,Ge)}function i(u,p,m){const[g,x,v,y]=Ei[u];t.save(),t.translate(g,x),t.beginPath(),t.rect(0,0,v,y),t.clip(),o(0,0,v,y,p),m(v,y),t.strokeStyle="#2d210f69",t.lineWidth=2,t.strokeRect(4,4,v-8,y-8),t.strokeStyle="#ffffff86",t.strokeRect(7,7,v-14,y-14),t.strokeStyle="#432e1b70",t.lineWidth=1.6,t.setLineDash([6,3]),t.strokeRect(12,12,v-24,y-24),t.restore()}const r='400 134px "Archivo Black", Arial',h=!!e.andes,f=h?"BOGOTÁ":"DACIA",c=h?"RALLY":"RALIUL",l=e.id.startsWith("rally-")?"FRAILEJONES":h?"CIRCUNVALAR":"CARPAȚILOR",d=(e.sign||e.name).toLocaleUpperCase("ro-RO");for(const u of[!1,!0])i(u?"finish":"start",Ot,(p,m)=>{o(18,18,462,m-36,Zo),n(f,46,155,405,85,Ot,r),ga.forEach((g,x)=>o(29+x*146,m-38,147,10,g));for(const g of[515,1443])a(g,28,90,180,2,4);n(h?u?"META":"SALIDA":u?"SOSIRE":"START",686,190,676,147,Ge,r),o(p-480,23,448,11,Pe),n(c,p-460,101,395,56,Pe,r),n(l,p-468,180,415,63,Ge),o(p-480,205,448,9,Pe);for(const g of[19,p-19])for(const x of[20,m-20])t.fillStyle="#95663e",t.beginPath(),t.arc(g,x,8,0,Math.PI*2),t.fill(),t.fillStyle="#31231a",t.beginPath(),t.arc(g,x,5,0,Math.PI*2),t.fill()});i("dacia",Zo,()=>{n(f,164,165,696,113,Ot,r),o(39,194,949,12,Ot),o(39,24,949,11,Ot)}),i("route",Ot,()=>{o(21,22,989,12,Pe),n(c,68,128,255,68,Pe,r),n(l,363,128,591,67,Zo,r),o(68,164,894,6,Pe),o(68,184,898,10,Zo)}),i("club",Ot,()=>{o(14,15,597,211,Pe),n("P.S. "+e.number,160,84,301,52,Ot,r),n(d,33,185,550,78,Ot)}),h?i("flag",Ot,(u,p)=>{o(0,0,u,p*.5+1,"#fcd116"),o(0,p*.5,u,p*.25+1,"#003893"),o(0,p*.75,u,p*.25+1,"#ce1126")}):i("flag",Ot,(u,p)=>ga.forEach((m,g)=>o(Math.floor(g*u/3),0,u/3+1,p,m)));for(const u of["stop","go","warning"])i(u,Ot,()=>{t.beginPath(),t.arc(158,158,135,0,2*Math.PI),t.fillStyle=u==="warning"?$1:"#ce311e",t.fill(),t.strokeStyle=Ge,t.lineWidth=6,t.stroke(),t.translate(88,78),t.rotate(-.08),o(0,-5,9,174,Ge),u==="go"?o(5,0,135,89,Ge):(o(5,0,135,90,"#fff6de"),a(5,0,135,90,6,4),t.strokeRect(5,0,135,90))});i("ribbon",Ot,(u,p)=>{t.transform(1,0,-.52,1,18,0);for(let m=0;m<4;m++)o(u*m/4,0,u/8,p,Pe)});for(let u=0;u<20690;u++){const p=s()<.52;t.globalAlpha=s()**2*.23,o(s()*2048,s()*1024,1+s()**5*17,.6+s()*2.5,p?Ot:"#543e2a")}t.globalAlpha=1},!1):null}function X1(e){const t=e.texture("/ground/canvas.webp",!0),o=new bt({map:Y1(e.track),roughness:.89,side:at,vertexColors:!0});return o.onBeforeCompile=s=>{ft(s,e,1.22),s.uniforms.weave={value:t},s.vertexShader=`attribute vec2 reverseInk;varying vec2 verso;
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
      `)},o}class H1{constructor(t,o,s){this.w=t,this.material=o,this.pos=[],this.uv=[],this.idx=[],this.col=[],this.back=[],this.panels=[],this.seed=s}put(t,o,s,n,{cols:a=18,rows:i=4,sag:r=0,luff:h=0,fly:f=!1,motion:c=0,plain:l=!1}={}){const d=this.pos.length/3,u=s.x-o.x,p=s.z-o.z,m=Math.hypot(u,p),g=-p/m,x=u/m,[v,y,b,w]=Ei[t],M=this.seed+(o.x+o.z*.7)*.612,k=t==="flag"?.09:.18,z=c>0,C=[];for(let _=0;_<=a;_++){const S=_/a,A=(v+5+S*(b-10))/2048,D=(v+b-5-S*(b-10))/2048,P=4*S*(1-S),j=f?S*S:P;for(let T=0;T<=i;T++){const L=T/i,F=1-(y+w-4-L*(w-8))/1024,R=4*L*(1-L),B=3.1*S+M,U=.46*Math.sin(S*54+L*1.23+M)+.39*Math.sin(119*S-L*2.83)+.23*Math.sin(199*S-L*1.78),I=h*(.15+.85*R)*U*P,q=(.5+.5*R)*Math.sin(M+S*7)*P*.34*h,W=o.x+S*u+(I+q)*g,E=o.y+(s.y-o.y)*S+L*n-j*r+.007*U*P,V=o.z+S*p+(I+q)*x,G=1-k*(.36+.69*N(S*14,L*2+M))*(1.17-.6*L),X=l?1:1-.23*(1-Math.abs(U))*P,O=G*X;if(this.pos.push(W,E,V),this.col.push(O,O*.977,O*.94),this.uv.push(A,F),this.back.push(t==="flag"||t==="ribbon"?A:D,F),z&&C.push({px:W,py:E,pz:V,alpha:B,u:S,v:L,belly:R,ripple:I,span:P,fall:j}),_>0&&T>0){const $=d+_*(i+1)+T;this.idx.push($-i-2,$-1,$-i-1,$-1,$,$-i-1)}}}z&&this.panels.push({base:d,folds:C,nx:g,nz:x,dx:u,dz:p,fly:f,phase:M,motion:c})}bake(){const t=this.geometry=dt(this.pos,this.idx,this.col,this.uv);t.setAttribute("reverseInk",new wt(this.back,2)),t.attributes.normal.setUsage(te),t.attributes.position.setUsage(te),t.boundingSphere.radius+=1;const o=new J(t,this.material);return o.name="Course flags and timing banners",o.castShadow=o.receiveShadow=o.userData.obstacle=!0,o.layers.enable(mt),this.w.put(o,324,!0),this.update(0),this.pos=this.idx=this.uv=this.back=this.col=null,o}update(t){if(this.last===t)return;this.last=t;const o=this.geometry.attributes.position,s=this.w.climate.wind,n=t*(1.7+.61*s),a=Math.sin(.73*t+this.seed)*.24+.17*Math.sin(1.71*t);for(const{base:i,folds:r,nx:h,nz:f,dx:c,dz:l,fly:d,phase:u,motion:p}of this.panels){let m=i;for(const{px:g,py:x,pz:v,alpha:y,u:b,v:w,belly:M,span:k,fall:z}of r){const C=Math.sin(y+b*2.4-n),_=Math.sin(11.13*b-n*2+u+w*.78),S=Math.sin(21*b+u-3.54*n+w*1.91),A=d?b:k,D=d?.96:.44+.36*M+.2*(1-w),P=p*A*D,j=P*((.56+a)*C+.32*_+.106*S+(d?.5:.23)),T=P*(.41*C+.21*_+.087*S),L=d?(1.07-.43*a+.37*_)*.084*z:0;o.setXYZ(m++,g+h*j-c*L,x+T,v+f*j-l*L)}}o.needsUpdate=!0,this.geometry.computeVertexNormals()}}function K1(e){const t=new bt({map:e.texture("/ground/straw.webp"),roughness:.96,normalMap:e.texture("/ground/straw_nor.webp",!0),vertexColors:!0,side:at});return t.normalScale.setScalar(.91),t.onBeforeCompile=o=>ft(o,e,1.3),t}function Z1(e,t,o){const s=[],n=[],a=[],i=[],r={},h={p:[],indices:[],col:[]},f=new rc(.58,.404,1.04,2,.079),{position:c,uv:l,normal:d}=f.attributes,u=et(9941+Math.round(o));function p(g,x,v=1,y=0){const b=H(g,x);b.y=e.ground(b.x,b.z)-.038;const w={...g,heading:g.heading+y,bank:0},M=s.length,k=h.p.length,z=e.course?.box(b,.58,1.04,v*.398,w.heading,"bale",22*v,113*v);e.details.active=z;const C=(_,S,A)=>H(w,_,S,A);for(let _=0;_<v;_++){const S=s.length/3,A=y+(u()-.5)*.084,D=b.x+(u()-.5)*.037,P=b.z+(u()-.5)*.037,j=b.y+.202+_*.394,T=u(),L=u(),F=.81+.32*u(),R=(u()-.5)*.048;Object.assign(w,{heading:g.heading+A,x:D,y:j,z:P});const B=U=>Math.max(0,1-Math.abs(Math.abs(U)-.284)/.073);for(let U=0;U<c.count;U++){const I=c.getX(U),q=c.getY(U),W=c.getZ(U),E=N((I+T)*13+W*4.77,(W+L)*6+q*12)-.5,V=B(W),G=1+E*.12-.061*V,X=C(I*G,q*G+R*I,-W),O=F*(.96+.21*E+.21*q-.13*V)*(_===0?.81+.91*q:1)*(_<v-1?.89-.4*q:1);s.push(X.x,X.y,X.z);const $=Math.abs(d.getZ(U))>.56;a.push(T+l.getX(U)*($?.76:1.04),L+.46*l.getY(U)),i.push(O*1.03,O,O*.82),n.push(S+U)}for(const U of[-.284,.284]){const I=F>.91?9663044:5917489;for(const q of[-1,1])e.details.beam(C(q*.279,-.143,U),C(q*.279,.143,U),.012,.013,I),e.details.beam(C(q*.279,.144,U),C(q*.228,.195,U),.013,.014,I),e.details.beam(C(q*.279,-.144,U),C(q*.228,-.195,U),.013,.014,I);e.details.beam(C(-.23,.196,U),C(.23,.196,U),.012,.013,I)}for(let U=0;U<123;U++){const I=u()>.5?1:-1,q=u()<.61,W=q?(u()-.5)*.53:I*.254,E=(u()-.5)*.357,V=q?I*.49:(u()-.5)*.93,G=.054+u()**2*.136,X=C(W,E,V),O=C(W+.12*(u()-.5),E+.116*(u()-.57),V+I*G),$=h.p.length/3,Q=(.48+1.02*u())*F,ot=Z(12817746,Q);h.p.push(...X,X.x+.004,X.y+.005,X.z,...O),h.col.push(...ot,...ot,...ot.multiplyScalar(1.11)),h.indices.push($,$+1,$+2)}}qe(r,z,M,s.length),qe(h,z,k,h.p.length),e.details.active=null}function m(){f.dispose();const g=new J(dt(s,n,i,a),t);Ie(g,r),g.name="Bound straw",g.castShadow=g.receiveShadow=!0,g.layers.enable(mt),e.put(g,168);const x=new J(dt(h.p,h.indices,h.col),new xt({vertexColors:!0,side:at}));Ie(x,h),x.receiveShadow=!0,e.put(x,33)}return{stack:p,finish:m}}const Q1=(e,t)=>e.edge?Math.max(e.edge(t,-1),e.edge(t,1)):e.width*.5;function J1(e,t,o){const s=Q1(e.track,t),n=[],a=[],i=[],r=o?24:1,h=o?2:1,f=s*2/r,c=o?3:84,l=o?f:.134;for(let p=0;p<r;p++)for(let m=0;m<h;m++){const g=(p+m)%2;for(let x=0;x<=c;x++){const v=(p+x/c)*f-s,y=n.length/3;for(let b=0;b<2;b++){const w=t+l*(m+b-h*.5),M=e.andes?gi(v):qo(v,w,s,e.gravel),k=H(e.track.sample(w),v,M+.005);n.push(k.x,k.y,k.z);const z=.54+.35*N(v*8,w*16);a.push(...Z(g?1644820:15328979,z))}x&&i.push(y-2,y,y-1,y-1,y,y+1)}}const d=new xt({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});d.onBeforeCompile=p=>ft(p,e,1.3);const u=new J(dt(n,i,a),d);u.name=o?"Finish line":"Starting line",u.receiveShadow=!0,e.put(u,146)}function tf(e){const{track:t,details:o}=e,{circuit:s}=t,n=X1(e),a=K1(e),i=[],r=(f,c,l=0)=>{const d=H(t.sample(f),c);return d.y=e.ground(d.x,d.z)+l,d},h=(f,c,l=.012)=>e.cables?.run([f,c],l);for(const f of s?[!0]:[!1,!0]){let k=function(z,C,_,S=.735,A=1.35){const D=C*((t.edge?.(z,C)??u(C))+1.398);if(p(z,D))return;const P=t.sample(z),j=r(z,D,A),T=new K(Math.cos(P.heading),0,Math.sin(P.heading)),L=new K(Math.sin(P.heading),0,-Math.cos(P.heading));o.beam(r(z,D,-.13),j,.061,.071,5982262);const F=j.clone().addScaledVector(so,-S*.5).addScaledVector(L,-.047);o.box(F,S+.036,S+.036,.031,P.heading,4537904);const R=F.clone().addScaledVector(so,-S*.5).addScaledVector(L,-.02);g.put(_,R.clone().addScaledVector(T,-S*.5),R.clone().addScaledVector(T,S*.5),S,{cols:1,rows:1,plain:!0})};const c=s?0:f?t.length:9,l=t.sample(c),d=[-1,1].map(z=>t.edge?.(c,z)??t.width*.5),u=z=>d[z<0?0:1],p=(z,C)=>{const _=H(t.sample(z),C);return!!e.survey?.traffic?.(_.x,_.z)},m=z=>p(c,z*(u(z)+1.236))||p(c,z*(u(z)+.7))?.48:1.236,g=new H1(e,n,c*.015),x=Z1(e,a,c);i.push({cloth:g,s:c});const v=(z,C,_=0)=>H(l,z,C,_),y=z=>u(z)+m(z),b=z=>y(z)-.15,w=4.64,M=1.04;g.put(f?"finish":"start",v(-b(-1),w-M),v(b(1),w-M),M,{cols:91,rows:10,sag:.248,luff:.051,motion:.126});for(const z of[-1,1]){const C=b(z),_=u(z),S=m(z)<1,A=z*y(z),D=z*.035,P=(B,U=0)=>v(A+B*D*.3,B,U);e.course?.post(P(0),.085,4.87,"timber");for(let B=0;B<18;B++){const I=B*.29-.25,q=B<8?B%2?11021601:15261385:B%2?9667185:10194038,W=.153-.0026*B;o.beam(P(I),P(I+.29+.002),W,W,q)}for(const B of[w-M,w]){const U=v(z*C,B);o.box(P(B),.173,.084,.173,l.heading,4471604);for(const I of[-.034,.034])h(P(B,I),U,.021);o.box(P(B-.15),.145,.037,.145,l.heading,3684150)}for(const B of[-1,1]){const U=c+B*2.35,I=A+z*(e.alpine&&z<0?.94:1.524);if(p(U,I))continue;const q=r(U,I,.24);o.beam(r(U,I,-.18),q,.054,.054,8545347),h(P(w-.15,B*.04),q,.015)}const j=e.forest?1.19:1.42,T=e.alpine?1:-1,L=P(w+.19),F=L.clone().add(H({...l,x:0,y:0,z:0,slope:0},T*j*.901,0,.4*j)),R=P(5.96);o.beam(P(4.77),R,.053,.055,10591112),o.box(R,.078,.091,.077,l.heading,13414252),g.put("flag",L,F,j*.635,{fly:!0,cols:26,rows:9,luff:.132,motion:e.alpine?.34:.27,sag:e.forest?.28:.145}),S||(x.stack(t.sample(c-.67),A,2),x.stack(t.sample(c+.57),A,2,z*.037),x.stack(t.sample(c-1.79),A+z*.07,1,z*.064));for(const B of[-1,1]){const U=B<0,I=f?U?-14.2:3.1:U?-22.1:3.3,q=f?U?3:6:U?6:3,W=3.46,E=z*(_+(e.alpine&&z<0?1.93:2.26));let V;for(let G=0;G<=q;G++){const X=c+I+G*W,O=t.edge?.(X,z)??_,$=E+z*(O-_+.139*Math.sin(G*1.67)+.119*N(X,z));if(t.edge&&(S||p(X,$)||p(X,$+z*.5))){V=null;continue}const Q=1.021+.102*N(X,1),ot=r(X,$,Q);o.beam(r(X,$,-.18),ot,.067,.067,8676426);const st=r(X,$,.953);if(o.box(st,.077,.064,.071,l.heading,14929323),V){const nt=z>0,lt=nt?st:V,Mt=nt?V:st;if(U?f?G===1:G===2||G===4:G===1||G===3){const _t=G===1||G===4?"dacia":"route";g.put(_t,lt.clone().addScaledVector(so,-.747),Mt.clone().addScaledVector(so,-.747),.77,{cols:27,rows:5,sag:.065,luff:.024,motion:.046})}else g.put("ribbon",lt,Mt,.069,{cols:17,rows:1,sag:.116,luff:.014,motion:.039})}V=st}}}if(!s)if(f)for(const z of[-1,1])k(c-101,z,"warning",.796,1.51),k(c-3.72,z,"stop");else{k(2.42,1,"go",.68,1.25);const z=u(-1),C=r(c-2.85,-z-1.95,.79),_=r(c-2.85,-z-.55,.79);if(C.y=_.y=(C.y+_.y)*.5,!p(c-2.85,-z-1.2)){for(const S of[C,_])o.beam(S.clone().addScaledVector(so,-1.03),S.clone().addScaledVector(so,.59),.052,.052,7428157);g.put("club",C,_,.57,{cols:12,rows:3,sag:.016,luff:.014,motion:.024})}}g.bake(),x.finish(),J1(e,f?c:2.21,f)}e.waveFlags=(f,c)=>{for(const l of i){const d=Math.abs(l.s-f);d>170||l.cloth.update(d<48?c:Math.floor(c*15)/15)}}}const so=new K(0,1,0),ef=6;function of(e){sf(e);for(const[t,o,s]of e.track.closed)nf(e,t,o,s)}function sf(e){const{track:t}=e,o=[],s=[],n=[],a=(h,f,c,l)=>{const d=o.length/3;for(const[u,p]of[[0,0],[1,0],[0,1],[1,1]]){const m=h+u*c,g=f+(p-.5)*l,x=H(t.sample(m),g,gi(g)+.006);o.push(x.x,x.y,x.z),s.push(...Z(15328979,.6+.35*N(g*7,m*9)))}n.push(d,d+1,d+2,d+1,d+3,d+2)};for(let h=0;h<ef;h++){const{s:f,offset:c}=cc(t,h),l=f+2.55;a(l,c,.14,2.1);for(const d of[-1,1])a(l-1.1,c+d*1.05,1.24,.12)}const i=new xt({vertexColors:!0,side:at,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});i.onBeforeCompile=h=>ft(h,e,1.3);const r=new J(dt(o,n,s),i);r.name="Starting grid",r.receiveShadow=!0,e.put(r,146)}function nf(e,t,o,s){const{track:n,details:a}=e,i=[];for(let f=t-1;f<=o+1;f+=.5){const c=H(n.sample(f),s*((s<0?n.sample(f).left:n.sample(f).right)+.6));c.y=e.ground(c.x,c.z),i.push(c)}let r=i[0],h=0;for(const f of i.slice(1)){const c=Math.hypot(f.x-r.x,f.z-r.z);if(c<1.7)continue;const l=Math.atan2(f.z-r.z,f.x-r.x),d={x:(f.x+r.x)/2,y:Math.min(f.y,r.y),z:(f.z+r.z)/2},u=h%2?15197402:11740959;a.box([d.x,d.y+.15,d.z],c-.05,.42,.52,l,u),a.box([d.x,d.y+.56,d.z],c-.05,.44,.24,l,u),e.course?.panel(r,f,.9,0,0,"concrete"),r=f,h++}}const af=new K(0,1,0),rf=new K,wn=new ue,cf=new ue,Ro=new K,Mn=new K,Bo=new K,fo=new K;function xa(e,t,o,s){const n=t.seam+o*t.span,a=e.track.sample(n),i=t.side*(e.track.width*.5+1.24),r=H(a,i,.66);Ro.set(Math.sin(a.heading),0,-Math.cos(a.heading));const h=Mn.set(Math.cos(a.heading),0,Math.sin(a.heading)).multiplyScalar(t.side),f=r.clone().addScaledVector(h,t.span*.83),c=it(r.y-e.ground(f.x,f.z)-.23,.42,t.span*.92),l=Math.max(0,s-t.at),d=(o>0?1.38:1.55)*(1-Math.exp(-7.3*l)*Math.cos(5.3*l)),u=(Math.asin(c/t.span)+.028)*Y(.03,.93,l)+Math.sin(17*l)*.19*Math.exp(-3.2*l),p=new ue().setFromAxisAngle(af,t.side*o*d),m=new ue().setFromAxisAngle(Ro,t.side*u);return{base:r,rotation:p.premultiply(m),age:l}}function lf(e,t,o){const{s,t:n,hand:a}=e;let i=0,r,h=1/0;for(const f of t){const{hit:c}=f;if(!(o<c.at))if(c.open){const l=Math.abs(s-c.seam);l<h&&l<c.span-1e-5&&(h=l,r=f)}else{const l=o-c.at;i=Math.max(i,lc(c,s)*(1-Math.exp(-14*l)*Math.cos(23*l)))}}if(!r&&!i)return!1;if(fo.set(0,0,0),Bo.copy(e.centre),Ro.set(Math.sin(n.heading),0,-Math.cos(n.heading)),Mn.set(Math.cos(n.heading),0,Math.sin(n.heading)),r){const f=r.hit,c=h<1e-5?a:Math.sign(s-f.seam),{base:l,rotation:d,age:u}=c>0?r.a:r.b;fo.copy(Bo).sub(l).applyQuaternion(d).add(l).sub(Bo);const p=(1-h/f.span)**2*Y(0,.41,u),m=f.side*p*(.65+.54*c);wn.copy(d).multiply(cf.setFromAxisAngle(Ro,m)),fo.y+=p*(.13*c-.068)}else{const f=t[0].hit.side;fo.addScaledVector(Mn,i*f),fo.y=-i*i*.55,wn.setFromAxisAngle(Ro,f*i*1.04)}return!0}function va(e,t,o){for(const s of e.parts){if(!s)continue;const n=s.g.attributes.position;s.original??=n.array.slice(),n.array.set(s.original)}if(t.length){for(const s of e.rows)if(lf(s,t,o))for(let n=0;n<e.parts.length;n++){const a=e.parts[n];if(!a)continue;const i=a.g.attributes.position.array;for(let r=s.first[n];r<s.last[n];r+=3)rf.fromArray(a.original,r).sub(Bo).applyQuaternion(wn).add(Bo).add(fo).toArray(i,r)}}for(const s of e.parts)s&&(s.g.attributes.position.needsUpdate=!0,s.g.computeVertexNormals(),s.g.computeBoundingSphere(),t.length||(s.original=null))}function ff(e,t){let o=null,s=-1/0,n=-1/0,a=[];return(i=[],r=0)=>{if(!(o===i&&(r===s||r>=n&&s>=n))){if(o!==i||r<s){o=i,n=-1/0;const h=new Set(a);a=[];for(const f of t){const c=i.filter(l=>l.side===f.side&&l.start===f.start&&l.station+3*l.step>=f.from&&l.station-3*l.step<=f.to);if(c.length){h.delete(f),f.hits=c,a.push(f);for(const l of c)n=Math.max(n,l.at+1.42)}}for(const f of h)va(f,[],r),f.hits=null}s=r;for(const h of a){const f=h.hits.map(c=>c.open?{hit:c,a:xa(e,c,1,r),b:xa(e,c,-1,r)}:{hit:c});va(h,f,r)}}}}const hf=[[88,-151,.59],[80,-155,.72],[75,-153,.86],[12,-127,.96],[4,-123,1],[0,-114,.97],[0,-83,.87],[3,-75,.78],[9,-70,.83],[57,-29,.61],[68,-18,.47],[70,-12,.34],[70,12,.44],[68,18,.59],[57,29,.7],[9,70,.93],[3,75,.94],[0,83,1],[0,114,1],[4,123,1],[12,127,1],[75,153,.98],[80,155,1],[88,151,.9]];function df(e){const t=new bt({map:e.texture("/ground/rusty_metal_04_diff.webp"),roughness:.59,metalness:.61,envMapIntensity:.97,vertexColors:!0,side:at});return t.onBeforeCompile=o=>{ft(o,e,1.35),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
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
      `)},t}function Ws(){return{p:[],uv:[],col:[],idx:[]}}function Os(e,t,o,s,n,a){if(!t.p.length)return;const i=new J(dt(t.p,t.idx,t.col,t.uv),o);return i.name=n,i.castShadow=a,i.receiveShadow=!0,a&&i.layers.enable(mt),e.put(i,s,!1,139),{g:i.geometry}}function ba(e,t,o,s,n,a,i){const r=e.p.length/3,h=(f,c,l,d)=>{const u=H(t,o+s*f,c+n,l+a);e.p.push(...u),e.uv.push(l+a,c+n),e.col.push(d,.37,0)};h(-.015,0,0,1.33);for(let f=0;f<6;f++)h(-.001,Math.sin(f*rt/6)*i,Math.cos(f*rt/6)*i,.78);for(let f=0;f<6;f++)e.idx.push(r,r+1+f,r+1+(f+1)%6)}function uf(e,t,o,s,n,a){const i=t.p.length/3;e.box(H(o,s+a*.018,n-.066),.064,.157,.031,o.heading,3619381),e.box(H(o,s,n),.116,.162,.036,o.heading,3158581);for(const[r,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.p.push(...H(o,s+r*.041,n+h*.059,-.023)),t.uv.push(.53+.036*r,.41+.057*h),t.col.push(1,0,a>0?.48:1);t.idx.push(i,i+1,i+2,i,i+2,i+3)}function pf(e,t,o,s,n,a,i){const{track:r}=e,{count:h,step:f}=hc(t,o),c=s*(r.width*.5+1.24),l=d=>{const u=t+d*f,p=r.sample(u),m=1-Y(0,5.47,Math.min(o-u,u-t)),g=.668+.053*(N(u*.27,s)-.5)-.763*m,x=c+s*(m*.116+.034*N(u*.461,s));return{s:u,t:p,edge:x,h:g}};for(let d=0;d<h;d+=32){const u=Ws(),p=Ws(),m=Ws(),g=[],x=new Fs(e);x.bucket=()=>m,m.pos=m.p,m.uv=null;const v=()=>[u.p.length,p.p.length,m.p.length],y=Math.min(h,d+32);let b=-1;for(let M=d;M<y;M++)for(let k=0;k<=2;k++){const z=M*2+k,{s:C,t:_,edge:S,h:A}=l(z/2),D={s:C,t:_,centre:H(_,S,A),hand:k===2?-1:1,first:v()};g.push(D);const P=N(C*.067,s)*.82+.18*N(C*.783,s),j=u.p.length/3;for(const[U,[I,q,W]]of hf.entries()){const E=H(_,S+s*I*.001,A+q*.001);if(u.p.push(...E),u.uv.push(C*.54,q*62e-5+.467+s*.178),u.col.push(W,P,0),U&&k){const V=j+U,G=b+U;u.idx.push(V-1,V,G-1,G-1,V,G)}}if(b=j,D.last=v(),k===1||k===2&&M+1!==h||A<.12)continue;const T=S+s*.233,L=A+.031,F=H(_,T,0),R=Math.min(A-.38,e.ground(F.x,F.z)-F.y-.14),B=(U,I,q,W,E)=>x.box(H(_,T+s*U,(L+R)*.5,I),q,L-R,W,_.heading,E);B(0,0,.123,.023,5396309),B(0,-.061,.12,.021,7961462),B(0,.061,.118,.016,6514530),x.box(H(_,S+s*.146,A),.123,.186,.157,_.heading,5593171),x.box(H(_,S+s*.06,A),.017,.055,.132,_.heading,9145219),ba(p,_,S+s*.051,s,A,0,.025);for(const U of[-1,1])for(const I of[-1,1])ba(p,_,S,s,A+U*.097,I*.067,.022);z%8===4&&A>.54&&uf(x,u,_,S+s*.058,A+.219,s),D.last=v()}const w=[Os(e,u,n,e.range,"Zinc barrier",!0),Os(e,p,n,47,"Splice bolts",!1),Os(e,m,a,e.range,"Guardrail posts",!0)];i.push({start:t,side:s,from:t+d*f,to:t+y*f,rows:g,parts:w})}}function mf(e){const t=fc(e.track);if(e.alpine&&t.push([-146,-28,-1],[e.track.length+34,e.track.length+153,-1]),e.forest&&t.push([-124,-31,-1],[e.track.length+45,e.track.length+111,1]),!t.length)return;const o=df(e),s=new xt({vertexColors:!0,side:at});s.onBeforeCompile=a=>ft(a,e,.64);const n=[];for(const a of t)pf(e,...a,o,s,n);e.moveRails=ff(e,n)}const _o="#ca291c",ya="#164e88",Tt="#f5f2e3",Qo="#141c22",Ni=[14,15,2];function gf(e){function t(o,s,n,a,i,r=Qo){o.font="900 "+i+"px Arial, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillStyle=r,o.fillText(s,n,a,460)}return Ve(2048,1024,o=>{function s(n,a,i){o.save(),o.translate(n%4*512,Math.floor(n/4)*256),o.fillStyle=a,o.fillRect(0,0,512,256),i(o),o.restore()}for(let n=0;n<2;n++){const{andes:a}=e;s(n,a?"#f0b80e":Tt,i=>{i.fillStyle=a?Qo:_o,n&&i.transform(-1,0,0,1,512,0),i.beginPath(),i.moveTo(64,0),i.lineTo(260,0),i.lineTo(454,128),i.lineTo(260,256),i.lineTo(64,256),i.lineTo(260,128),i.fill(),i.lineWidth=7,i.strokeStyle="#36372e",i.strokeRect(4,4,504,248)}),s(4+n,a?"#0d6a43":Tt,i=>{i.strokeStyle=a?Tt:Qo,i.lineWidth=10,i.strokeRect(9,9,494,238);const r=e.id==="bicaz"?["Lacu Roșu","Bicaz-Chei"]:e.id==="dobrogea"?["Tulcea","Agighiol"]:a?e.signs:["Mărișel","Măguri"];t(i,r[n],256,140,Math.min(100,840/r[n].length),a?Tt:Qo)}),s(6+n,ya,i=>{i.strokeStyle=Tt,i.lineWidth=8,i.strokeRect(10,10,492,236),t(i,n?"Păltiniș":"Bâlea Lac",255,137,94,Tt)})}s(8,"transparent",n=>{n.scale(2,1),n.lineJoin="round",n.fillStyle=Tt,n.strokeStyle=_o,n.lineWidth=20,n.beginPath(),n.moveTo(128,18),n.lineTo(239,227),n.lineTo(17,227),n.closePath(),n.fill(),n.stroke(),t(n,"!",128,157,137)}),s(9,"transparent",n=>{n.scale(2,1),n.fillStyle=Tt,n.strokeStyle=_o,n.lineWidth=22,n.beginPath(),n.arc(128,128,114,0,Math.PI*2),n.fill(),n.stroke(),t(n,"40",128,139,125)}),e.id==="bicaz"&&s(10,ya,n=>{n.strokeStyle=Tt,n.lineWidth=7,n.strokeRect(10,10,492,236),t(n,"Tunel",256,47,51,Tt),t(n,"Lacu Roșu",256,101,46,Tt),t(n,"Cheile Bicazului",256,151,47,Tt),t(n,"Lungime "+(e.gallery[1]-e.gallery[0])+" m",256,209,43,Tt)});for(const[n,a]of Ni.entries())s(a,Tt,i=>{i.fillStyle=_o,i.fillRect(0,0,512,78),i.save(),i.scale(2.4,1),t(i,"7C",107,44,68,Tt),t(i,1800+n*50,107,147,83),t(i,"m",107,220,53),i.restore()});for(let n=0;n<2;n++)s(12+n,Tt,a=>{a.fillStyle=_o,a.fillRect(0,0,512,75),a.save(),a.scale(2,1),t(a,"SECTOR",128,43,50,Tt),t(a,String(n+1),128,173,170),a.restore()})},!1)}function xf(e){e.sightLines=[];const t=[],o=[],s=[],n={};let a;function i(h,f,c,l,d,u,p=!0,m=0){const g=H(h,f,c,m),x=u===8||u===9;if(p){e.sightLines.push({x:g.x,z:g.z,heading:h.heading,width:l});const w=H(h,f,c,m+.096),M=e.ground(w.x,w.z);(!a||Math.hypot(a.x-w.x,a.z-w.z)>.02)&&(a=e.course?.post({x:w.x,z:w.z,y:M},.05,g.y-M+d*.5,"sign",19+l*d*5,732)),a&&(a.faceWidth=Math.max(a.faceWidth||0,l),a.h=Math.max(a.h,g.y-M+d*.5)),e.details.active=a,e.details.box([w.x,(g.y+M)*.5-.12,w.z],.065,g.y-M+.35,.065,h.heading,9803922),x||e.details.box(H(h,f,c,m+.036),l,d,.058,h.heading,7567220);for(const k of x?[]:[-1,1])e.details.box(H(h,f,c+d*.36*k,m+.074),l*.87,.034,.022,h.heading,10066840),e.details.box(H(h,f,c+d*.36*k,m-.004),.015,.015,.013,h.heading,10067097)}const v=u%4,y=3-Math.floor(u/4),b=t.length/3;for(const[w,M]of[[0,0],[1,0],[1,1],[0,1]]){const k=(w-.5)*l;t.push(g.x+k*Math.cos(h.heading),g.y+(M-.5)*d,g.z+k*Math.sin(h.heading)),s.push((v+.009+.982*w)*.25,(y+.016+.968*M)*.25)}o.push(b,b+1,b+2,b,b+2,b+3),qe(n,e.details.active,b*3,t.length),e.details.active=null}function r(){const h=globalThis.document?.createElement?gf(e.track):null,f=new xt({map:h,side:at,alphaTest:.49});f.onBeforeCompile=l=>ft(l,e,1.9);const c=new J(dt(t,o,null,s),f);Ie(c,n),c.userData.obstacle=!0,c.castShadow=!1,c.receiveShadow=!0,c.layers.enable(Wo),e.group.add(c)}return{put:i,finish:r}}function vf(e){const{track:t,forest:o,alpine:s,details:n}=e,a=t.width/2,i=xf(e);if(tf(e),t.circuit&&of(e),!t.circuit)for(let r=0;r<t.splits.length;r++){const h=t.sample(t.splits[r]);i.put(h,(t.edge?.(h.s,1)??a)+1.04,1.44,.65,.82,12+r)}if(e.andes)return i.finish();if(mf(e),s){if(i.put(t.sample(48),a+1.5,2.04,2.3,.77,6),t.gallery){const r=t.sample(t.gallery[0]-38);i.put(r,a+1.31,1.52,.88,.88,9),i.put(r,a+1.31,2.5,1.03,1.03,8)}for(let r=81;r<t.length;r+=47){if(t.falls&&Math.abs(r-t.falls)<11||t.gallery&&r>t.gallery[0]-1&&r<t.gallery[1]+1)continue;const h=t.sample(r),f=-Vo(r)*(a+.99);n.active=e.course?.post(H(h,f),.046,1.89,"post",6,151),n.box(H(h,f,.84),.067,2,.067,h.heading,12893609),n.box(H(h,f,1.68),.07,.42,.07,h.heading,11741208),n.active=null}for(const[r,h]of Ni.entries()){const f=1800+50*r,c=t.points.find(d=>d.y+t.startAltitude>f);if(!c)continue;const l=a+.93;n.active=e.course?.box(H(c,l),.475,.34,.935,c.heading,"stone",140,5e3),n.box(H(c,l,.35),.47,1.12,.33,c.heading,14605256),n.box(H(c,l,.84),.475,.19,.34,c.heading,11415584),i.put(c,l,.55,.457,.76,h,!1,-.181)}}else e.steppe?(i.put(t.sample(48),a+1.77,1.81,2.34,.81,4),i.put(t.sample(2647),a+1.68,1.81,2.47,.85,5)):e.gorge?(i.put(t.sample(54),a+1.67,1.91,2.6,.89,4),i.put(t.sample(278),a+1.53,1.87,2.03,1.32,10),i.put(t.sample(300),a+1.05,1.65,.85,.85,9),i.put(t.sample(2976),a+1.67,1.91,2.6,.89,5)):o?i.put(t.sample(53),a+1.5,1.71,2.3,.77,7):(i.put(t.sample(66),a+1.67,1.91,2.6,.89,4),i.put(t.sample(1680),a+1.67,1.91,2.6,.89,5));for(let r=34-4*(o?34:22);r<t.length+116;r+=o?34:22){if(e.gorge&&(r>235&&r<334||r>1170&&r<2881)||r<34&&r>-31||r>t.length-12&&r<t.length+29||t.falls&&Math.abs(r-t.falls)<13||t.gallery&&r>t.gallery[0]-1&&r<t.gallery[1]+1||t.bridge&&r>t.bridge[0]-6&&r<t.bridge[1]+6)continue;const h=t.sample(r);for(const f of s?[-Vo(r)]:[-1,1]){const c=(a+(o?1.07:.89))*f;if(e.hamlet){const l=H(h,c);if(e.hamlet.clear(l.x,l.z,1.19))continue}n.active=e.course?.post(H(h,c),.077,.864,"post",9,241),n.box(H(h,c,.342),.135,1.05,.094,h.heading,15066327),n.box(H(h,c,.642),.141,.272,.098,h.heading,2435368),n.box(H(h,c,.64,-.054),.08,.099,.022,h.heading,f===1?12920342:14934223),n.active=null}}for(const r of t.notes){if(r.severity>4&&!r.hairpin)continue;const h=r.dir==="left"?1:-1,f=r.hairpin?6:r.severity<3?4:2;for(let c=0;c<f;c++){const l=t.sample(r.s+r.len*(.19+.57*c/(f-1))),d=h*(a+(s?1.35:1.55));i.put(l,d,1.43,.68,.78,h===1?1:0)}r.hairpin&&i.put(t.sample(r.s-32),a+1.13,1.37,.74,.72,8)}i.finish()}const _e=Object.fromEntries(Object.entries(dc).map(([e,t])=>{if(!uo[e])return[e,t];const o=[...t];return uo[e].names.forEach((s,n)=>o[uo[e].from+n]=s),[e,Array.from(o,s=>s??"")]})),Wi=e=>/^(asfalto|destapado|grava$|roca_via|cemento_|losa_)/.test(e),Gs=(e,t)=>e*32768+t,kn=3,zn=4,bf=_e.a.map(e=>Wi(e)?2:["anden","patio","i_qanden"].includes(e)?1:e==="prado"?kn:e==="pasto"?zn:0),yf=(e,t)=>e.sheet==="a"?bf[t]:e.sheet==="b"?1:0;function wf({meshes:e,route:t},o,s){const n=e.filter(r=>r.tier==="far"&&r.sheet.startsWith("o-")),a=e.filter(r=>r.tier==="far"&&/^l(-|ejos$)/.test(r.sheet)),i=$s([...e.filter(r=>r.sheet.startsWith("fondo")),...n],256,()=>32,o,a.length?$s(a,1024,()=>64,o,s).height:s,a);return $s(e.filter(r=>r.tier==="ground"),32,(r,h)=>t.distance(r*32+16,h*32+16)<66?64:16,o,i.height,n)}function $s(e,t,o,s,n,a=[]){const i=new Map;function r(d,u){const p=Gs(d,u);let m=i.get(p);if(!m){const g=o(d,u);m={n:g,step:t/g,h:new Float32Array((g+1)**2).fill(NaN),kind:new Uint8Array((g+1)**2)},i.set(p,m)}return m}const h=(d,u,p,m)=>{if(Math.abs(p-m)<.7)return p>m;const g=s(d,u).y;return Math.abs(p-g)<Math.abs(m-g)};for(const d of[...e,...a]){if(d===a[0])for(const x of i.values())x.open=x.h.map(v=>v===v?0:1);const{position:u,index:p,layer:m}=d,g=a.includes(d);for(let x=0;x<p.length;x+=3){const v=p[x]*3,y=p[x+1]*3,b=p[x+2]*3,w=u[v],M=u[v+1],k=u[v+2],z=u[y]-w,C=u[y+1]-M,_=u[y+2]-k,S=u[b]-w,A=u[b+1]-M,D=u[b+2]-k,P=z*D-_*S;if(Math.abs(P)<1e-5||Math.abs(P)<.25*Math.hypot(C*D-_*A,P,z*A-C*S))continue;const j=yf(d,m[p[x]]),T=w+Math.min(0,z,S),L=w+Math.max(0,z,S),F=k+Math.min(0,_,D),R=k+Math.max(0,_,D);for(let B=Math.floor((T-.001)/t);B<=Math.floor((L+.001)/t);B++)for(let U=Math.floor((F-.001)/t);U<=Math.floor((R+.001)/t);U++){if(g&&!i.has(Gs(B,U)))continue;const{n:I,step:q,h:W,kind:E,open:V}=r(B,U),G=Math.max(0,Math.ceil((T-B*t)/q-.001)),X=Math.min(I,Math.floor((L-B*t)/q+.001)),O=Math.max(0,Math.ceil((F-U*t)/q-.001)),$=Math.min(I,Math.floor((R-U*t)/q+.001));for(let Q=O;Q<=$;Q++)for(let ot=G;ot<=X;ot++){const st=B*t+ot*q,nt=U*t+Q*q,lt=st-w,Mt=nt-k,gt=(lt*D-Mt*S)/P,_t=(z*Mt-_*lt)/P;if(gt<-.002||_t<-.002||gt+_t>1.002)continue;const zt=M+gt*C+_t*A,kt=ot+Q*(I+1);(g?!V[kt]||W[kt]>=zt:W[kt]===W[kt]&&!h(st,nt,zt,W[kt]))||(W[kt]=zt,E[kt]=j)}}}}for(const[d,{n:u,step:p,h:m}]of i){const g=Math.floor(d/32768+.5),x=d-g*32768;let v=[];for(let y=0;y<m.length;y++)m[y]!==m[y]&&v.push(y);for(;v.length&&v.length<m.length;){const y=[];for(const b of v){const w=b%(u+1),M=(b-w)/(u+1);let k=0,z=0;for(const[C,_]of[[-1,0],[1,0],[0,-1],[0,1]]){if(w+C<0||M+_<0||w+C>u||M+_>u)continue;const S=m[b+C+_*(u+1)];S===S&&(k+=S,z++)}z&&y.push([b,k/z])}if(!y.length)break;for(const[b,w]of y)m[b]=w;v=v.filter(b=>m[b]!==m[b])}for(const y of v){const b=y%(u+1);m[y]=n(g*t+b*p,x*t+(y-b)/(u+1)*p)}}const f=(d,u)=>i.get(Gs(Math.floor(d/t),Math.floor(u/t)));function c(d,u){const p=f(d,u);if(!p)return n(d,u);const{n:m,step:g,h:x}=p,v=(d-Math.floor(d/t)*t)/g,y=(u-Math.floor(u/t)*t)/g,b=Math.min(m-1,Math.floor(v)),w=Math.min(m-1,Math.floor(y)),M=v-b,k=y-w,z=b+w*(m+1);return(x[z]*(1-M)+x[z+1]*M)*(1-k)+(x[z+m+1]*(1-M)+x[z+m+2]*M)*k}function l(d,u){const p=f(d,u);if(!p)return 0;const{n:m,step:g,kind:x}=p;return x[Math.round((d-Math.floor(d/t)*t)/g)+Math.round((u-Math.floor(u/t)*t)/g)*(m+1)]}return{height:c,kind:l}}const qt=512,wa=4,Jo="1.2",Mf=/^(ladrillo|ladrillo_hueco|panete|lad_osc|lad_ocr|concreto)$/;function kf(e){const t=[...new Set(Object.values(xi))].length,o=new vi(new Uint8Array(qt*qt*4*t),qt,qt,t);return o.wrapS=o.wrapT=ee,o.minFilter=ge,o.magFilter=Wt,o.generateMipmaps=!0,new bi(e.loader).load("/circunvalar/pista/relieve.webp",s=>{const n=document.createElement("canvas");n.width=n.height=qt;const a=n.getContext("2d",{willReadFrequently:!0});for(let i=0;i<t;i++)a.drawImage(s,i%wa*qt,Math.floor(i/wa)*qt,qt,qt,0,0,qt,qt),o.image.data.set(a.getImageData(0,0,qt,qt).data,i*qt*qt*4);o.needsUpdate=!0,o.onUpdate=()=>{o.image.data=null,o.onUpdate=null}}),o}function zf(e,t){const o=(t??_e[e].map((s,n)=>n)).map(s=>{const n=_e[e][s];return xi[n]??(Mf.test(n)?-1:-2)});for(;o.length%4;)o.push(-2);return o}function Sf(e,t,o){t.facadeRelief??=kf(t);const s=t.texture("/ground/white_plaster_02_diff.webp");Object.assign(e.uniforms,{relief:{value:t.facadeRelief},grain:{value:s},zenith:{value:new ht(t.climate.sky).multiplyScalar(t.climate.street?.35:1)}});const n=Array.from({length:o.length/4},(a,i)=>`vec4(${o.slice(4*i,4*i+4).map(r=>r.toFixed(1)).join()})`);e.fragmentShader=`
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
        here=${Jo}*t*t;
        found=textureGrad(relief,vec3(spotUV+inward*here,kind),spanX,spanY).r*${Jo};
        if(here>=found)break;
        before=here;
      }
      for(int i=0;i<4;i++){
        float mid=(before+here)*.5;
        if(mid>=textureGrad(relief,vec3(spotUV+inward*mid,kind),spanX,spanY).r*${Jo})here=mid;else before=mid;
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
            dark=max(dark,smoothstep(.01,.06,here-up-textureGrad(relief,vec3(spotUV+outward*up,kind),spanX,spanY).r*${Jo}));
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
  `)}const Sn={a:["/circunvalar/pista/a0.webp","/circunvalar/pista/a1.webp","/circunvalar/pista/a2.webp"],b:["/circunvalar/pista/b0.webp","/circunvalar/pista/b1.webp"],c:["/circunvalar/pista/c0.webp"],h:["/circunvalar/pista/h0.webp","/circunvalar/pista/h1.webp"],l:["/circunvalar/pista/luces.webp","/circunvalar/pista/luces1.webp","/circunvalar/pista/luces2.webp"]},Oi={pintura:"/circunvalar/pista/pintura.webp",senales:"/circunvalar/pista/senales.webp",fondo0:"/circunvalar/pista/fondo0.webp",fondo1:"/circunvalar/pista/fondo1.webp",fondo2:"/circunvalar/pista/fondo2.webp",fondo3:"/circunvalar/pista/fondo3.webp",fondo4:"/circunvalar/pista/fondo4.webp",fondo5:"/circunvalar/pista/fondo5.webp",fondo6:"/circunvalar/pista/fondo6.webp",i_rmural:"/circunvalar/pista/i_rmural.webp",i_rtoreto:"/circunvalar/pista/i_rtoreto.webp",i_rvolqueta:"/circunvalar/pista/i_rvolqueta.webp"},_n={...br,...mc,...pc,...uc},Ma={a:1024,b:512,c:512,h:512,l:512};for(const e in uo)Sn[e][uo[e].from/{a:16,b:64,c:32}[e]]=uo[e].page;Object.assign(Oi,{bordes:"/circunvalar/cerros/bordes.webp",rotulos:"/circunvalar/cerros/rotulos.webp",letreros_n:"/circunvalar/norte/letreros.webp",letreros_c:"/circunvalar/calera/letreros.webp",letreros_s:"/circunvalar/septima/letreros.webp"},Object.fromEntries(Object.entries(_n).map(([e,[t]])=>[e,t])));function _f(e,t){const o=Ma[t]/({half:2,quarter:4}[e.textures]??1),s=e.trackLayers?.[t]??_e[t].map((p,m)=>m),n=s.length,a=t==="c",i=new Uint8Array(o*o*4*n),r=new vi(i,o,o,n);if(r.colorSpace=Ht,r.wrapS=r.wrapT=ee,r.minFilter=ge,r.magFilter=Wt,r.generateMipmaps=!0,r.anisotropy=8,!globalThis.document?.createElementNS)return r;const h=Ma[t],f=4096/h/(a?2:1),c=f*(4096/h),l=new bi(e.loader),d=[...new Set(s.map(p=>Math.floor(p/c)))].filter(p=>Sn[t][p]);let u=d.length;return d.forEach(p=>l.load(Sn[t][p],m=>{const g=document.createElement("canvas");g.width=o*(a?2:1),g.height=o;const x=g.getContext("2d",{willReadFrequently:!0}),v=h*(a?2:1);x.imageSmoothingQuality="high";for(let y=0;y<c;y++){const b=s.indexOf(p*c+y);if(b<0)continue;x.drawImage(m,y%f*v,Math.floor(y/f)*h,v,h,0,0,g.width,o);const w=x.getImageData(0,0,g.width,o).data,M=b*o*o*4;if(!a)i.set(w,M);else for(let k=0;k<o;k++)for(let z=0;z<o;z++){const C=4*(z+2*o*k),_=M+4*(z+o*k);i[_]=w[C],i[_+1]=w[C+1],i[_+2]=w[C+2],i[_+3]=w[C+4*o]}}--u===0&&(r.needsUpdate=!0,r.onUpdate=()=>{r.image.data=null,r.onUpdate=null})})),r}const Ys=["pasto","prado","bosque","tierra","monte","paramo","hojarasca"],Gi={near:".3*smoothstep(.6,1.,vFogDepth/edge)",far:`.78*smoothstep(900.,4600.,vFogDepth)*
        (1.-smoothstep(plain,plain+90.,(cameraPosition-vViewPosition*mat3(viewMatrix)).y))`};function ka(e,t,o){if(o==="far"&&t.survey.horizon){e.uniforms.airReach=yr(t.climate),e.fragmentShader=wr+e.fragmentShader.replace("#include <fog_fragment>",`
      #ifdef USE_FOG
        gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,airVeil(vFogDepth));
      #endif`);return}e.uniforms.edge=t.edge,e.uniforms.plain={value:2660-t.survey.datum},e.fragmentShader=`uniform float edge,plain;
`+e.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
    #ifdef USE_FOG
      gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,${Gi[o]});
    #endif`)}function Cf(e){e.edge={value:2600};const t={},o=new Map,s=(d,u)=>{const p=_e[d].indexOf(u);return e.trackLayers?.[d]?e.trackLayers[d].indexOf(p):p},n=e.track.settled?-1:s("c","hojarasca_via"),a=s("c","semaforo_v"),i=Ys.map(d=>s("a",d)).filter(d=>d>=0);i.length||i.push(-1);const r=d=>t[d]??=_f(e,d);function h(d,u,p){const m=d==="c",g=r(d),x=new xt({side:m?at:xn,alphaTest:m?.42:0,...p&&{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}}),v=e.textures==="full"&&!m&&d!=="h"&&zf(d,e.trackLayers?.[d]),y=d==="a"?e.texture("/ground/leafy_grass_diff.webp"):null,b=d==="a"&&e.survey.cover?Ys.filter(k=>k!=="tierra").map(k=>s("a",k)).filter(k=>k>=0):[],w=d==="a"&&!e.survey.cover?["pasto","prado"].map(k=>s("a",k)).filter(k=>k>=0):[],M=d==="a"&&e.track.land==="septima"?s("a","anden"):-1;return x.onBeforeCompile=k=>{ft(k,e),Rt(k,e),u&&ka(k,e,u),k.uniforms.layers={value:g},k.uniforms.sward={value:y},k.vertexShader=`attribute float layer;varying vec3 vPlace;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlace=vec3(uv,layer);`),k.fragmentShader=`precision highp sampler2DArray;uniform sampler2DArray layers;uniform sampler2D sward;varying vec3 vPlace;
`+k.fragmentShader.replace("#include <map_fragment>",`
          float slice=floor(vPlace.z+.5);
          vec4 texel=texture(layers,vec3(vPlace.xy,slice));
          ${d==="a"?`
            // Blades and stones for the ground close to the camera.
            if(slice==${i.map(C=>C.toFixed(1)).join("||slice==")}){
              vec3 spot=cameraPosition-vViewPosition*mat3(viewMatrix);
              float close=1.-smoothstep(9.,46.,length(vViewPosition));
              vec3 blades=texture2D(sward,spot.xz*.37).rgb;
              texel.rgb*=mix(1.,.45+4.4*dot(blades,vec3(.25,.62,.13)),close*${w.length?`(slice==${w.map(C=>C.toFixed(1)).join("||slice==")}?.45:.8)`:".8"});
              texel.rgb*=1.32;
              ${w.length?`
              // The city mows the verges of the avenue: brighter grass, drier in patches.
              if(slice==${w.map(C=>C.toFixed(1)).join("||slice==")}){
                float worn=smoothstep(.7,1.5,texture2D(sward,spot.xz*.021).g/.11);
                texel.rgb*=${e.climate.street?"mix(vec3(1.15,1.3,1.05),vec3(1.2,1.25,1.1),worn)":"mix(vec3(1.38,1.88,.72),vec3(1.95,1.98,.95),worn)"};
              }`:""}
            }`:""}
          ${M>=0?`
            // Pavements of the Séptima: old grey concrete in slabs of a metre, stained by the traffic.
            if(slice==${M.toFixed(1)}){
              texel=texture(layers,vec3(vPlace.xy*.5,slice));
              float stain=texture2D(sward,vPlace.xy*.043).g+texture2D(sward,vPlace.yx*.0117+.37).g;
              texel.rgb=mix(texel.rgb,vec3(dot(texel.rgb,vec3(.3,.59,.11))),.45)*vec3(.7,.67,.61)*clamp(.72+2.*stain,.72,1.12);
            }`:""}
          ${m&&n>=0?`
            // Pine needles swept to the kerb: a dusty brown, not a rust red.
            if(slice==${n.toFixed(1)})texel.rgb=mix(texel.rgb,vec3(dot(texel.rgb,vec3(.3,.59,.11))),.45)*vec3(.88,.86,.84);`:""}
          diffuseColor*=texel;
          ${m?`
            // Coverage shrinks with every mip level. Keep thin bars solid.
            diffuseColor.a*=1.+.6*smoothstep(12.,70.,length(vViewPosition));`:""}
        `).replace("#include <opaque_fragment>",`
          ${m?`if(slice==${a.toFixed(1)}&&texel.g>texel.r*1.3)outgoingLight+=texel.rgb*2.6;`:""}
          #include <opaque_fragment>
        `),v&&Sf(k,e,v);const z=d==="a"&&Ys.filter(C=>C!=="tierra").map(C=>s("a",C)).filter(C=>C>=0);if(z?.length&&ps(k,e,`(${z.map(C=>"slice=="+C.toFixed(1)).join("||")}?.5:0.)`,"1.5"),b.length&&Bs(k,e,b.map(C=>"slice=="+C.toFixed(1)).join("||"),"diffuseColor*=texel;"),b.length&&!e.track.settled){const C=_=>"("+(_.map(S=>s("a",S)).filter(S=>S>=0).map(S=>"slice=="+S.toFixed(1)).join("||")||"false")+")";Hn(k,e,C(["tierra","roca","roca_clara"]),C(["pasto","prado","bosque","monte","paramo","hojarasca"]))}},x.customProgramCacheKey=()=>(w.length&&e.climate.street?"mown-night-":w.length?"mown-":"")+"bogota-track-"+(e.track.grazed?"grazed-":"")+(M>=0?"worn-":"")+d+u+(e.survey.horizon?"wide":"")+(d==="a"?i:a+"-"+n)+(v||"")+(v&&e.climate.street?"night":"")+(b.length?"land"+b+(e.track.settled?"":"cut"):""),x.addEventListener("dispose",()=>{g.dispose(),e.facadeRelief?.dispose()}),x}function f(){const d=new bt({color:1583655,roughness:.16,metalness:0,envMapIntensity:1.6});return d.onBeforeCompile=u=>{u.uniforms.waterClock=e.lampUniforms.rainClock,u.fragmentShader=`uniform float waterClock;
`+u.fragmentShader.replace("#include <normal_fragment_maps>",`
        vec3 spot=cameraPosition-vViewPosition*mat3(viewMatrix);
        float away=length(vViewPosition),calm=1./(1.+away*.006);
        vec2 chop=vec2(sin(spot.x*.9+spot.z*.37+waterClock*1.3)+sin(spot.x*.31-spot.z*.77-waterClock*.8),
          sin(spot.z*1.1-spot.x*.43+waterClock*1.1)+sin(spot.z*.27+spot.x*.69+waterClock*.7));
        normal=normalize((viewMatrix*vec4(chop.x*.022*calm,1.,chop.y*.022*calm,0.)).xyz);`)},d.customProgramCacheKey=()=>"reservoir",d}function c(d,u){const p=e.texture(Oi[d]),m=d.startsWith("fondo")||!!_n[d];p.flipY=!1,p.anisotropy=8;const g=new xt({map:p,side:m?xn:at}),x=d==="bordes"&&!!e.survey.cover,v=!!_n[d]&&!!e.survey.cover;m&&!v&&g.color.setScalar(1.75),(d==="senales"||d==="bordes"||d==="rotulos")&&(g.alphaTest=.45),d==="bordes"&&Object.assign(g,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),d.startsWith("i_r")&&Object.assign(g,{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),d==="pintura"&&g.color.setRGB(...e.survey.cover?[1.75,1.62,1.45]:[2.35,2.18,1.95]),d==="pintura"&&Object.assign(g,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});const y=d==="rotulos"||d.startsWith("letreros"),b=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 if(!gl_FrontFacing)diffuseColor.rgb=vec3(.21,.22,.22);`)};return g.onBeforeCompile=w=>{ft(w,e,d==="senales"?1.9:1),Rt(w,e),y&&b(w),v&&Bs(w,e,d.startsWith("o-")?"near":"remote"),x&&Bs(w,e,"vMapUv.y<5./6."),x&&!e.track.settled&&Hn(w,e,"(vMapUv.y>=5./6.)","false"),(v||d==="bordes")&&ps(w,e),u&&ka(w,e,u)},g.customProgramCacheKey=()=>"bogota-plain-"+(e.track.grazed?"grazed-":"")+(d==="senales")+(y?"plate":"")+(d==="bordes")+u+(x?"fringe"+(e.track.settled?"":"cut"):v?d.startsWith("o-")?"land":"remote":""),g}function l(){const d=new At({uniforms:{layers:{value:r("l")},density:{value:e.scene.fog.density},power:{value:1.15*e.climate.street}},transparent:!0,depthWrite:!1,blending:Ee,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`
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
        }`});return d.addEventListener("dispose",()=>t.l.dispose()),d}return{asphalt:()=>r("a"),paved:()=>e.survey.cover?[]:["asfalto_uni","asfalto_dual","asfalto_doble","asfalto_lat"].map(d=>s("a",d)).filter(d=>d>=0),hillPaved:()=>!e.survey.cover||e.track.settled?[]:["asfalto_choachi","asfalto_liso","asfalto_gris","losa_calera"].map(d=>s("a",d)).filter(d=>d>=0),loose:()=>["destapado","destapado_pasto","grava","roca_via"].map(d=>s("a",d)).filter(d=>d>=0),of(d,u){const p=d!=="l"&&u in Gi?u:"",m=u==="mark",g=d+p+(m?"mark":"");return o.has(g)||o.set(g,d==="l"?l():d==="agua"?f():_e[d]?h(d,p,m):c(d,p)),o.get(g)}}}const ve=2,Xs=30;function Pf(e){const{route:t,datum:o}=e.survey,s=gc.map(([x,v,y])=>({x:x/10,z:v/10,y:y/10-o})).filter(x=>t.distance(x.x,x.z)<160),[n,a,i,r]=t.bounds,h=n-190,f=i-190,c=Math.ceil((a-n+380)/ve),l=Math.ceil((r-i+380)/ve),d=new Float32Array(c*l),u=new Float32Array(c*l),p=new Float32Array(c*l);for(const x of s){const v=e.ground(x.x,x.z),y=Math.max(4,Math.min(12,x.y-v)),b=(x.x-h)/ve-.5,w=(x.z-f)/ve-.5,M=Xs/ve;for(let k=Math.max(0,Math.ceil(w-M));k<=Math.min(l-1,w+M);k++)for(let z=Math.max(0,Math.ceil(b-M));z<=Math.min(c-1,b+M);z++){const C=((z-b)**2+(k-w)**2)*ve*ve,_=1-C/(Xs*Xs);if(_<=0)continue;const S=.85*e.climate.street*(1+C/(y*y))**-1.5*_,A=z+k*c;d[A]+=S,S>u[A]&&(u[A]=S,p[A]=v)}}const m=new Uint16Array(c*l*2);for(let x=0;x<d.length;x++)m[2*x]=we.toHalfFloat(d[x]),m[2*x+1]=we.toHalfFloat(p[x]);const g=e.trackTextures=new me(m,c,l,xc,Zt);g.name="Street lighting",g.magFilter=g.minFilter=Wt,g.needsUpdate=!0,e.lampUniforms.streetMap.value=g,e.lampUniforms.streetFrame.value.set(h,f,1/(ve*c),1/(ve*l)),Af(e,s)}function Af(e,t){const o=new Xt;o.setAttribute("position",new wt(t.flatMap(a=>[a.x,a.y-.12,a.z]),3)),o.computeBoundingSphere();const s=new At({uniforms:{density:{value:e.scene.fog.density},power:{value:e.climate.street}},transparent:!0,depthWrite:!1,blending:Ee,vertexShader:`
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
      }`}),n=new yi(o,s);n.name="Circunvalar • street lamps",n.layers.enable(mt),n.renderOrder=3,e.put(n,9e3,!0)}function Df(){const e=[],t=[],o=[],s=[],n=et(77),a=(c,l,d)=>{const u=e.length/3;c.forEach((p,m)=>{e.push(...p),t.push(...l),o.push(...d[m])}),s.push(u,u+1,u+2,u,u+2,u+3)},i=[.085,.064,.043],r=[.034,.026,.018],h=7;for(let c=0;c<h;c++){const l=2*Math.PI*c/h,d=2*Math.PI*(c+1)/h,u=(l+d)/2,p=(m,g,x)=>[Math.cos(m)*g,x,Math.sin(m)*g];a([p(l,.13,-.12),p(d,.13,-.12),p(d,.115,.58),p(l,.115,.58)],[Math.cos(u),.2,Math.sin(u)],[r,r,i,i])}for(const[c,l,d,u]of[[9,-.45,.46,.52],[11,.15,.52,.57],[10,.65,.5,.6],[7,1.15,.42,.62]])for(let p=0;p<c;p++){const m=2*Math.PI*(p+.5*n())/c+l,g=Math.cos(m),x=Math.sin(m),v=l+.2*(n()-.5),y=.047+.013*n(),b=(_,S,A)=>[g*_-x*S,A,x*_+g*S],w=d*Math.cos(v),M=d*Math.sin(v),k=.85+.3*n(),z=[.31*k,.36*k,.21*k],C=[.13*k,.17*k,.085*k];a([b(.05,-y*.5,u),b(.05,y*.5,u),b(w*.62,y,u+M*.8),b(w*.62,-y,u+M*.8)],[-g*Math.sin(v)*.6,.8,-x*Math.sin(v)*.6],[C,C,z,z]),a([b(w*.62,-y,u+M*.8),b(w*.62,y,u+M*.8),b(w,.004,u+M*.93),b(w,-.004,u+M*.93)],[g*.2,.95,x*.2],[z,z,z,z])}const f=new Xt;return f.setAttribute("position",new wt(e,3)),f.setAttribute("normal",new wt(t,3)),f.setAttribute("color",new wt(o,3)),f.setIndex(s),f}const za=192;function Tf(e){const{rosettes:t,route:o,datum:s,cover:n}=e.survey;if(!t)return;const[a,i,r,h,f]=t,c=new Map;for(let v=0;v<a.length;v++){const y=a[v]/100,b=i[v]/100;if(o.distance(y,b)>150)continue;const w=n?.(y,b);if(w===ms.pasture||w>=ms.potato)continue;const M=Math.floor(y/za)+":"+Math.floor(b/za);c.has(M)||c.set(M,[]),c.get(M).push(v)}if(!c.size)return;const l=Df(),d=new xt({vertexColors:!0,side:at});d.onBeforeCompile=v=>{ft(v,e),Rt(v,e)},d.customProgramCacheKey=()=>"frailejones";const u=new St,p=new ue,m=new K(0,1,0),g=new ht,x=et(1913);for(const v of c.values()){const y=new Jt(l,d,v.length);y.name="Frailejones",v.forEach((b,w)=>{const M=h[b]/100,k=Math.min(1.9,Math.max(f[b]/100,M*.55));u.compose(new K(a[b]/100,r[b]/100+2e3-s,i[b]/100),p.setFromAxisAngle(m,x()*6.28),new K(k,M,k)),y.setMatrixAt(w,u),y.setColorAt(w,g.setScalar(.8+.4*x()))}),y.computeBoundingSphere(),y.castShadow=y.receiveShadow=!0,e.put(y,330,!1,60)}}const jf=new Set(_e.a.flatMap((e,t)=>Wi(e)?[t]:[])),Ff={ground:2600,near:2600,detail:330,mark:420,far:9e3,glow:9e3};function Lf(e,t){const o=new Xt;return o.setAttribute("position",new Pt(e.position,3)),o.setAttribute("normal",new Pt(e.normal,4,!0)),o.setAttribute("uv",new Pt(e.uv,2)),_e[e.sheet]&&o.setAttribute("layer",new Pt(e.layer,1)),o.setIndex(new Pt(t??e.index,1)),o.computeBoundingSphere(),o}function Rf(e,t,o,s){const{track:n}=e,{position:a,normal:i,uv:r,layer:h,index:f}=t,c=new Map,l=[],d=g=>{const x=a[3*g],v=a[3*g+2],y=e.nearest(x,v);if(y.d>16)return null;let b=y.s,w;for(let M=0;M<2;M++)w=n.sample(b),b+=((x-w.x)*Math.sin(w.heading)-(v-w.z)*Math.cos(w.heading))/Math.max(.6,1-w.curvature*y.lateral);return w=n.sample(b),Math.abs(a[3*g+1]-w.y)>3?null:[(x-w.x)*Math.cos(w.heading)+(v-w.z)*Math.sin(w.heading),b]},u=new Map,p=g=>(u.has(g)||u.set(g,d(g)),u.get(g)),m=(g,x)=>{const v=x?g:-1-g;return c.has(v)||(c.set(v,o.position.length/3),o.position.push(a[3*g],a[3*g+1],a[3*g+2]),o.normal.push(i[4*g]/127,i[4*g+1]/127,i[4*g+2]/127),o.uv.push(...x?u.get(g):[a[3*g]+9e3,a[3*g+2]]),o.pave.push(r[2*g],r[2*g+1],s("a",h[g]))),c.get(v)};for(let g=0;g<f.length;g+=3){const x=[f[g],f[g+1],f[g+2]];if(!jf.has(h[x[0]])){l.push(...x);continue}const v=x.map(p),y=v.every(Boolean)&&Math.max(...v.map(b=>b[1]))-Math.min(...v.map(b=>b[1]))<12;o.index.push(...x.map(b=>m(b,y)))}return l}function Bf(e,t){const{survey:o}=e,s=wf(o,t,o);e.ground=s.height,e.nearest=t,e.farFromRoad=()=>!1,o.paved=(n,a)=>[1,2].includes(s.kind(n,a)),o.traffic=(n,a)=>s.kind(n,a)===2,o.lawn=(n,a)=>{const i=s.kind(n,a);return i===kn||i===zn&&!o.cover},o.green=(n,a)=>[0,kn,zn].includes(s.kind(n,a))&&o.cover?.(n,a)!==ms.water&&!(o.truck&&Mr(o.truck,n,a)),(globalThis.document?.createElementNS||e.drawTrack)&&If(e)}function Uf(e){const t={};for(const{sheet:o,layer:s}of e.survey.meshes)if(_e[o]&&(e.track.hills||o==="h"||o==="l")){const n=t[o]??=new Set;for(const a of s)n.add(a)}return Object.fromEntries(Object.entries(t).map(([o,s])=>[o,[...s].sort((n,a)=>n-a)]))}function If(e){e.climate.street||(e.survey.meshes=e.survey.meshes.filter(a=>a.tier!=="glow"));const t=e.trackLayers=Uf(e),o=(a,i)=>t[a]?t[a].indexOf(i):i;e.climate.street&&Pf(e);const s=Cf(e);e.trackMaterials=s;const n=e.asphalt=new Map;for(const a of e.survey.meshes){const i=a.tier==="ground";let r;if(i&&a.sheet==="a"){const l=a.position,d=Math.floor(l[0]/256)+":"+Math.floor(l[2]/256);n.has(d)||n.set(d,{position:[],normal:[],uv:[],pave:[],index:[]});const u=Rf(e,a,n.get(d),o);if(!u.length)continue;r=new a.index.constructor(u)}t[a.sheet]&&(a.layer=a.layer.map(l=>o(a.sheet,l)));const h=new J(Lf(a,r),s.of(a.sheet,a.tier));h.name="Circunvalar • "+a.tier+" "+a.sheet;const f=a.tier==="glow",c=f||a.tier==="mark"||a.sheet==="pintura";h.castShadow=!c&&(a.tier==="near"||a.tier==="detail"),h.receiveShadow=!f&&a.tier!=="far",c&&(h.renderOrder=1),a.tier!=="detail"&&a.tier!=="mark"&&h.layers.enable(mt),e.put(h,Ff[a.tier],a.tier!=="detail"&&a.tier!=="mark",a.tier==="near"?500:1/0,a.tier==="near")}kr(e),zr(e),Sr(e),Tf(e),e.survey.meshes=null}function qf(e,t,o){const s=Z(16777215,.95);for(const{position:n,normal:a,uv:i,pave:r,index:h}of e.asphalt?.values()??[]){if(!h.length)continue;const f=new Xt,c=n.length/3,l=(u,p,m)=>f.setAttribute(u,new wt(p,m));l("position",n,3),l("normal",a,3),l("uv",i,2),l("pave",r,3),l("color",new Float32Array(c*3).map((u,p)=>[s.r,s.g,s.b][p%3]),3),l("bed",new Float32Array(c*3).map((u,p)=>[0,.43,9][p%3]),3),l("damage",new Float32Array(c*3),3),o&&l("grade",Array.from({length:c*2},(u,p)=>-a[3*(p>>1)+(p&1?2:0)]),2),f.setIndex(h),f.computeBoundingSphere();const d=new J(f,t);d.name="Road surface",d.receiveShadow=!0,e.put(d,2600,!0)}e.asphalt=null}function Vf(e){const{walls:t,datum:o}=e.survey,{course:s,track:n}=e,a=1+e.survey.stageIndex,[i,r,h,f,c,l,d,u]=t,{route:p}=e.survey;for(let m=0;m<i.length;m++){if(u[m]&&u[m]!==a)continue;const g=c[m]/100+2e3-o,x=(l[m]-c[m])/100,v={x:i[m]/100,y:g,z:r[m]/100},y={x:h[m]/100,y:g,z:f[m]/100},b=d[m]===3;p.distance(v.x,v.z)>70||(b?s.post(v,Math.max(.04,y.x),x,"steel"):s.panel(v,y,x,0,0,["concrete","steel","stone",,"wood"][d[m]]))}_r(e)}function Ef(e,t,o,s){const{trees:n,route:a,hills:i,cover:r}=e.survey,[h,f,,c,l,d]=n;for(let u=0;u<h.length;u++){const p=h[u]*.1,m=f[u]*.1,g=c[u]*.05,x=d[u];if(a.distance(p,m)>(x>31?42:260)||i&&ai(i,p,m,e.ground(p,m)+g)||r&&r(p,m)>=ms.potato)continue;const v=x>31?-1:x%16>>2,y=x%4,b=o(),w=v===2,M=x>31?b<.5?14:7:w?y<2?0:y<3?1:2:v===3?11:[4,6,12,4][(y+v)%4],k=.6*s(p*.031,m*.037)+.4*o(),z=w?4873541:x>31?k>.6?7307320:5926963:k>.68?7437895:k>.5?5991741:k>.33?4808247:5465930;t({x:p,z:m,surveyed:x<32},M,g,l[u]*.05*(.9+.2*o()),Z(z,.72+.56*o()))}if(r){Cr(e,t),e.herd=Pr(e);for(const{x:u,y:p,z:m,size:g}of e.herd)e.course.post({x:u,y:p,z:m},.55*g,1.4*g,"tree")}}const zs=6371624,Gt=8613972,Uo=9453869,go=7624266,Se=2703175,de=5321765,Le=6636846,Be=8478790,Ss=3678489,ds=5856083,Nn=2565665,Ue=5058595,Wn=6906454,Nf=4678247,$i=14802887,Wf=[14012335,13356223,13942947,12175300,15261646,12437414];function Go(e,t){const o=(i,r,h)=>new K(t.x+t.cos*i-t.sin*h,t.y+r,t.z+t.sin*i+t.cos*h),s=(i,r,h,f,c,l,d)=>e.box(o(i,r,h),f,c,l,t.heading,d);function n(i,r,h,f,c){e.beam(o(...i),o(...r),h,f,c)}function a(i,r,h,f,c){e.face(o(...i),o(...r),o(...h),f?o(...f):null,c)}return{at:o,box:s,beam:n,face:a}}function Yi(e,t,o,s){const{face:n,beam:a,box:i}=t,{a:r,b:h,h:f,rise:c,hip:l}=e,d=o===Gt,u=r+(d?.71:.58),p=-h-.58,m=h+.62+s,g=u-l,x=f+c,v=s*.34,y=[-g,x,v],b=[g,x,v];for(const w of[p,m]){const M=[-u,f,w],k=[u,f,w];n(M,k,b,y,o),a(M,k,.17,d?.33:.15,d?Gt:de),e.barn||(i(0,f+.025,w+Math.sign(w)*.109,2*u+.15,.086,.128,ds),i(0,f-.097,w-Math.sign(w)*.04,u*2,.056,.073,Ss));const z=Math.floor(2*u/.64);for(let C=0;C<z;C++){const _=u*((C+.5)*2/z-1),S=w-Math.sign(w)*.14,A=.53;a([_,f-.11,S],[_,f-.11+A*c/Math.abs(w-v),S-Math.sign(w)*A],.086,.096,Ue)}}for(const w of[-1,1]){const M=[u*w,f,p],k=[u*w,f,m],z=[g*w,x,v];if(n(M,k,z,null,o),a(M,k,.155,.187,de),a(M,z,d?.19:.126,.112,d?Gt:Ue),a(k,z,d?.19:.126,.112,d?Gt:Ue),l<1.04){const C=v+(e.seed-.5)*.8,_=u-l*.28;i(w*_,f+.74,C,.14,.95,.76,Ss),i(w*(_+.08),f+.74,C,.045,.72,.54,1381652);for(const S of[-.15,0,.15])i(w*(_+.11),f+.74,C+S,.035,.78,.056,Be)}}if(i(0,f-.044,(p+m)/2,u*2-.07,.09,m-p-.08,de),i(0,x+.036,v,2*g+.23,d?.31:.138,d?.42:.204,d?Gt:o),d)for(let w=-Math.floor(g);w<=Math.floor(g);w++)a([w,x+.22,v+.06],[w,x-.55,v-.46],.054,.058,Be),a([w,x+.24,v-.06],[w,x-.53,v+.46],.054,.058,Be)}function Of(e,t,o){const{box:s}=e;return function(a,i,r,h,f,c=!1){const l=a===0||a===2,d=a===2||a===-1?-1:1,u=(x,v,y,b,w,M,k)=>l?s(i+x,r+v,d*(t.b+y),b,w,M,k):s(d*(t.a+y),r+v,i+x,M,w,b,k),p=h*.5,m=f*.5;u(0,0,.046,h+.18,f+.174,.124,o),u(0,0,.117,h+.03,f+.044,.048,3156512),u(0,0,.143,h-.086,f-.09,.019,Se);const g=t.kind==="timber"?12561798:$i;for(const x of[-1,1])u(0,x*m,.158,h+.12,.071,.074,g),u(x*p,0,.158,.068,f+.046,.074,g);if(u(0,.145*f,.157,h,.05,.058,g),u(0,0,.169,.054,f,.071,g),h>1.41)for(const x of[-1,1])u(x*p*.49,0,.151,.04,f,.044,g);if(u(0,-m-.079,.138,h+.32,.105,.311,12433056),u(0,m+.12,.108,h+.29,.091,.18,o),!!c)for(const x of[-1,1]){const v=x*(p+.136+h*.163);u(v,0,.069,h*.32,f+.112,.069,o);for(const y of[-m*.69,m*.69])u(v,y,.115,h*.31,.076,.034,4668717),u(v-x*h*.096,y,.143,.149,.04,.027,Nn)}}}function Gf(e,t,o,s,n){const{box:a,beam:i}=t,r=e.a+.06,h=e.b+s-.06,f=e.h-.076,c=e.kind==="glazed";a(0,n*.5-.225,e.b+s*.5,2*r,n+.45,s+.19,Wn),a(0,n+.028,e.b+s*.5,2*r+.11,.108,s+.19,Be),a(0,f-.113,h,2*r+.32,.202,.187,de);for(const l of[-1,1]){const d=[.85,r*.57,r-.092];for(const g of d){const x=l*g;a(x,(f+n)*.5,h,.137,f-n,.134,o);for(const v of[.18,.29,f-n-.28])a(x,f-v,h,.212,.099,.206,o);if(!c)for(const v of[-1,1])Math.abs(x+v*.49)>r+.05||i([x,f-.714,h],[x+v*.552,f-.125,h],.085,.102,Le)}const u=r-.86,p=l*(r+.85)*.5;a(p,n+.955,h,u,.092,.146,o),a(p,n+.16,h,u,.093,.127,de);const m=Math.floor(u/.154);for(let g=0;g<m;g++){const x=l*(.85+u*(g+.5)/m);a(x,n+.557,h,.107,.743,.048,g%7?o:de),c||a(x,n+.614,h+.014,.137,.157,.046,o)}if(a(r*l,n+.971,e.b+s/2,.132,.122,s,Le),c){const g=f-n-1.08;a(p,n+1+g*.5,h-.089,u,g,.069,Se);const x=Math.ceil(u/.61);for(let v=1;v<x;v++)a(l*(.85+v*u/x),n+1+g*.5,h-.024,.053,g,.063,o);a(p,f-.63,h-.021,u,.058,.068,$i),a(l*r,n+1+g*.5,e.b+s*.5,.073,g,s,Se)}}}function $f(e,t){const{box:o}=t,s=e.h+e.rise+.49,n=e.a*(e.seed>.47?-.47:.38),a=-.82;o(n,s-1.46,a,.6,2.92,.56,10585459),o(n,s-.16,a,.72,.146,.676,7879715),o(n,s+.011,a,.643,.19,.61,8472371),o(n,s+.153,a,.81,.091,.753,3944489),o(n,s+.219,a,.372,.099,.366,2432537),e.chimney=t.at(n,s+.24,a)}function Yf(e,t){const{a:o,b:s,h:n,seed:a,kind:i}=e,{box:r,beam:h}=t,f=i==="timber"||i==="gallery"&&a<.52,c=f?de:Wf[Math.min(5,Math.floor(a*6))],l=f?a<.27?Gt:6249043:i==="dairy"||a<.38?Uo:go,d=i==="glazed"?Nf:f?Be:a>.6?4548181:a>.27?6566697:3690309,u=["glazed","gallery","timber"].includes(i)?1.37:0,p=.41+a*.29;if(r(0,p*.5-.54,0,2*o+.18,p+1.08,2*s+.18,Wn),r(0,(n+p)/2,0,2*o,n-p,2*s,c),r(0,p+.072,0,2*o+.13,.116,2*s+.13,f?Ss:10128762),r(0,n-.16,0,2*o+.18,.135,2*s+.15,f?Le:14275517),f)for(const g of[-1,1])for(const x of[-1,1])for(let v=p+.093,y=0;v<n;v+=.205,y++){const b=(y&1)===1;r(g*o,v,x*s,b?.33:.195,.19,b?.195:.34,y%3?Le:Ue)}Yi(e,t,l,u),$f(e,t);const m=Of(t,e,d);for(const g of[-1,1]){const x=i==="lime"||i==="glazed",v=p+(f?1.38:1.42),y=x?1.36:1.22,b=f?.96:x?1.57:1.23;if(m(0,g*o*.59,v,b,y,!u||i==="gallery"),m(2,g*o*.59,v,b*.91,y,!1),i!=="timber"&&i!=="dairy")for(const M of[-1,1])m(g,M*s*.437,v,b*.84,y,i==="lime");else m(g,0,v,b,y,!0);r(g*(o+.15),(n-.09)/2,s-.18,.098,n-.09,.106,ds),h([g*(o+.15),n-.37,s-.18],[g*(o+.15),n-.03,s+.56],.09,.092,ds),h([g*(o+.15),.198,s-.18],[g*(o+.15),.064,s+.16],.102,.1,ds)}if(r(0,p+1.079,s+.051,1.31,2.23,.126,d),r(0,p+1.038,s+.126,1.04,2.08,.109,zs),r(0,p+1.582,s+.191,.768,.656,.049,Se),r(0,p+1.582,s+.224,.059,.663,.048,d),r(.364,p+.981,s+.244,.157,.042,.062,Nn),u)Gf(e,t,d,u,p);else{const g=p+2.32;h([-1.12,g+.33,s],[1.12,g+.33,s],.16,.124,de),t.face([-1.21,g,s+.96],[1.21,g,s+.96],[1.21,g+.39,s],[-1.21,g+.39,s],l);for(const x of[-1,1])h([x*.92,g-.48,s],[x*.92,g,s+.88],.083,.095,Ue)}for(let g=0;g<3;g++){const x=p*(3-g)/3;r(0,(x-.18)*.5,s+u+.297*g+.192,1.63+g*.13,x+.18,.398,7696225)}}function Xf(e,t){const{a:o,b:s,h:n,kind:a}=e,{box:i,beam:r}=t,h=a==="loft",f=h||e.seed<.19,c=e.seed>.48?6570545:de;i(0,-.52,0,2*o+.13,1.41,2*s+.13,Wn),i(0,n/2+.065,0,2*o,n-.13,2*s,c),Yi(e,t,f?Gt:e.seed>.64?5853257:go,0);const l=h?.94:1.66,d=n-.32;i(0,d*.5+.115,s+.049,l*2+.24,d,.124,Ss);for(const u of[-1,1]){const p=u*l*.5;i(p,d*.5+.119,s+.116,l-.036,d-.13,.094,zs),r([u*.084,.31,s+.2],[u*(l-.12),d-.19,s+.2],.085,.117,Be);for(const m of[.44,d-.29])i(p,m,s+.199,l-.09,.129,.054,Le),i(u*l*.81,m,s+.261,l*.43,.049,.048,Nn);i(u*(l+.102),n*.5,s+.104,.216,n,.231,de);for(const m of[-s,-s*.52,0,s*.52,s])i(u*o,n*.5,m,.199,n,.219,Le);if(r([u*(o+.085),.32,-s+.08],[u*(o+.085),n-.17,-.14],.11,.12,Ue),r([u*(o+.085),.32,s-.08],[u*(o+.085),n-.17,.14],.116,.13,Ue),!h){const m=(o+l)*.5;i(u*m,1.83,s+.069,1.16,.736,.094,Le),i(u*m,1.83,s+.135,.98,.568,.064,1513493);for(const g of[-.24,0,.24])i(u*m+g,1.83,s+.198,.047,.571,.093,Be);a==="stable"&&(i(u*(o-1.1),1.25,s+.122,1.386,2.32,.142,zs),i(u*(o-1.1),1.36,s+.231,1.44,.119,.119,Be),i(u*o,n*.5,s+.05,.24,n,.21,Ue))}}i(0,n-.17,s+.112,l*2+.54,.257,.244,Le)}function Hf(e,t){const o=Go(e.details,t);t.barn?Xf(t,o):Yf(t,o)}function Kf(e,t,o,s,n,a){const{a:i,b:r,y:h,heading:f}=o,c=Go(t,o),{box:l,face:d,beam:u}=c,p=7828322,m=15131082,g=15261646,x=4668203,v=a===Gt,y=v?.27:.14,b=3.08,w=b+(v?2.16:1.75),M=r+1.72,k=-r-.58,z=.47,C=i+.57;e.buildings.push({x:o.x,z:o.z,r:Math.hypot(i,r)+1.2}),e.course.box({...o,y:h-1.6},2*i,2*r,4.78,f,"concrete"),e.course.box({...c.at(0,0,r+.73),y:h-1.41},i*2+.18,1.53,1.91,f,"stone"),l(0,-.55,0,2*i+.13,1.96,2*r+.163,p),l(0,1.735,0,2*i,2.67,2*r,g),l(0,.52,0,2*i+.031,.203,2*r+.036,n),l(0,-.28,r+.7,2*i+.02,1.32,1.5,11117709),l(0,.39,r+.73,2*i+.23,.113,1.58,m);for(const S of[k,M])if(d([-C,b,S],[C,b,S],[C,w,z],[-C,w,z],a),l(0,b-.048,S,2*C,y,.178,a),l(0,b-.158,S+.011,2*C+.06,.117,.136,n),v)for(let A=-C+.036;A<C;A+=.089){const D=.16+.096*s();l(A,b-.017,S+.088*Math.sign(S),.076,D,.031,Z(12625534,.33+.5*s()))}l(0,w,z,2*C+.13,.158,.246,a),l(i*.46,w-.17,-.37,.54,1.84,.46,g),l(i*.46,w+.72,-.37,.68,.138,.59,7946028),l(i*.46,w+.79,-.37,.46,.057,.36,x);for(const S of[-1,1]){const A=S*i;d([A,b-.07,k+.4],[A,w,z],[A,b-.07,M-.32],null,g),l(A,b-.079,z,.13,.135,M-k-.65,n);for(const D of[k,M])u([S*C,b-.071,D],[S*C,w+.11,z],.15,.22,n),u([S*(C+.074),b-.094,D],[S*(C+.074),w+.084,z],.046,.043,m);for(let D=-1;D<=1;D++)l(A+S*.027,3.83,z+D*.21,.086,.36-Math.abs(D)*.08,.12,3421743);l(A+S*.042,1.71,0,.104,1.32,.97,n),l(A+S*.109,1.73,0,.062,1.13,.816,Se),l(A+S*.154,1.73,0,.027,1.17,.054,m),l(A+S*.154,1.952,0,.028,.052,.84,m),l(A+S*.143,1.041,0,.217,.078,1.13,m)}const _=r+1.315;for(let S=-3;S<=3;S++){const A=S*(i-.13)/3;l(A,1.69,_,.117,2.6,.137,n),l(A,.619,_,.175,.42,.189,m),l(A,2.665,_,.169,.38,.172,n);for(const D of[-1,1])Math.abs(S+D)<=3&&u([A,2.424,_],[A+D*.377,2.85,_],.09,.076,n);if(!(S===-1||S===0||S===3))for(let D=1;D<=7;D++){const P=A+D/8*(i-.13)/3;l(P,.797,_,.084,.631,.047,D%2?n:m),l(P,.856,_,.146,.114,.064,n)}}l(0,2.899,_,2*i+.11,.168,.143,n),l(0,2.921,_+.08,2*i+.09,.045,.044,m);for(const S of[-1,1])l(S*(i-.13)*2/3,1.125,_,.6667*(i-.13),.082,.141,n);l(0,1.457,r+.043,1.152,2.07,.103,n),l(0,1.39,r+.109,.906,1.85,.074,4215890),l(0,1.875,r+.152,.718,.66,.042,Se);for(const S of[-1,1])for(const A of[.41,.773]){const D=i*S*A,P=r+.068;l(D,1.698,P,1.171,1.397,.107,n),l(D,1.713,P+.069,1,1.211,.069,Se),l(D,1.713,P+.115,.062,1.27,.048,m),l(D,1.949,P+.109,1.08,.061,.049,m),l(D,1,P+.013,1.33,.092,.271,m)}for(let S=0;S<3;S++)l(0,.336-.14*S,_+.265+S*.274,1.72+.16*S,.2,.39,p)}function Zf(e,t,o,s,n,a){const i=e.details;let r=null;for(let h=-s;h<=s;h++){const f=e.track.sample(t+2.18*h),c=H(f,6.27*o);if(c.y=e.ground(c.x,c.z),r&&h!==0&&h!==1){i.active=e.course.panel(r,c,1.04,52,1240,"wood"),i.box(r.clone().setY(r.y+.446),.125,1.37,.126,f.heading,6574137);for(const l of[.265,.758])i.beam(r.clone().setY(r.y+l),c.clone().setY(c.y+l),.073,.081,6310449);for(let l=0;l<13;l++){const d=r.clone().lerp(c,(l+.51)/13),u=.85+a()*.086;d.y+=u*.5+.055,i.box(d,.051,u,.128,f.heading,Z(n,.62+.49*a()))}i.active=null}r=c}}function Qf(e,t){const o=et(2918),s=[[74,1,16,5.25,2.58,3765653,Gt,6],[1742,-1,18,5.96,2.97,4682881,go,8],[2698,1,20,5.62,2.74,4684146,Uo,6],[2776,-1,14,5.49,2.47,2979488,Gt,8],[2814,-1,18,5.88,2.77,4747888,go,7],[2853,1,14,5.45,2.53,2647958,Gt,6],[2904,-1,16,5.74,2.71,6322791,Uo,7],[2955,1,17,5.21,2.49,3435922,Gt,7],[2998,1,14,5.65,2.76,5011841,go,6],[3065,-1,18,5.9,2.69,3695002,Gt,9],[3155,1,16,6.17,2.94,6976096,Uo,6]];for(const[n,a,i,r,h,f,c,l]of s){const d=e.track.sample(n),u=H(d,i*a),p=d.heading+a*Math.PI/2+.24*(o()-.5),{x:m,z:g}=u,x={x:m,z:g,a:r,b:h,heading:p,cos:Math.cos(p),sin:Math.sin(p)},{at:v}=Go(t,{...x,y:0});let y=-1/0;for(const b of[-1,0,1])for(const w of[-1,0,1]){const M=v(b*r,0,w*h);y=Math.max(y,e.ground(M.x,M.z))}x.y=y-.147,Kf(e,t,x,o,f,c),Zf(e,n,a,l,o()<.54?f:10126420,o)}}function Cn(e){return Y(2306,2390,-e)*(1-Y(2852,2967,-e))}function Jf(e,t,o,s){if(t>-2306||t<-2967||o.d>148)return!1;const n=o.lateral<0,a=Y(n?62:9,n?148:41,o.d),i=(n?.843:.684)*Cn(t)*(1-a)*(s>3?1:.73);return .69*N(e*.031,t*.021)+.31*N(t*.105,e*.127)<i}const th=[[[2545,-62],[2576,-17],[2597,-9],[2638,-7.3],[2664,-8.6],[2676,-24],[2686,-55]],[[2699,36],[2707,12.6],[2734,8.7],[2784,6.6],[2805,9],[2825,32]],[[2757,-71],[2775,-32],[2782,-10],[2815,-7.4],[2856,-7.9],[2877,-11],[2892,-29],[2903,-63]],[[2911,-64],[2924,-23],[2947,-8.4],[2986,-7],[3003,-8.1],[3007,-17],[3031,-52]],[[3046,34],[3054,12],[3074,8.1],[3091,8.6],[3104,17.4],[3118,43]],[[3118,-35],[3128,-18],[3140,-10.7],[3151,-9],[3161,-10],[3178,-22]]];function eh(e){const t=e.details,o=et(294714),s=[],n=()=>o()<.32?7630178:o()<.52?6577748:6116936;for(const a of th){let i=null;for(let r=1;r<a.length;r++){const h=([m,g])=>H(e.track.sample(m),g),f=h(a[r-1]),c=h(a[r]),l=Math.max(1,Math.round(f.distanceTo(c)/(2.64+.66*o()))),d=Math.atan2(c.x-f.x,f.z-c.z),u=n(),p=o()<.39;for(let m=r===1?0:1;m<=l;m++){const g=f.clone().lerp(c,m===l?1:(m+.14*(o()-.5))/l);g.x+=.22*(o()-.5),g.z+=.22*(o()-.5),g.y=e.ground(g.x,g.z);const x=1.03+o()*.21,v=g.clone();v.x+=(o()-.5)*.136,v.z+=(o()-.5)*.136,v.y+=x;const y=g.clone();if(y.y-=.22,t.active=i?e.course?.panel(i.q,g,x,22,596):e.course?.post(g,.078,x,"wood",10,358),t.beam(y,v,.128,.136,n()),i){const b=(k,z)=>k.q.clone().lerp(k.tip,z),w=(k,z)=>(k.x+=Math.cos(d)*z,k.z+=Math.sin(d)*z,k),M={q:g,tip:v};for(const k of[.36,.826]){const z=.082*(k>.6?1:-1),C=w(b(i,k),z),_=w(b(M,k),z);t.beam(C.lerp(_,-.028),_.lerp(C,-.04),.048,.119+o()*.037,u)}p&&(m===1||m===l)&&t.beam(w(b(i,.2),.059),w(b(M,.89),.059),.044,.092,u)}t.active=null,i={q:g,tip:v},s.push(g)}}}e.hamlet.rails={posts:s,clear(a,i,r){return i>-2220||i<-3040?!1:s.some(h=>(a-h.x)**2+(i-h.z)**2<r*r+3.46)}}}function oh(e,t,o,s,n,a,i,r){const{pos:h,idx:f,col:c,uv:l}=e,d=h.length,u=Math.cos(a),p=Math.sin(a),m=24,g=o+s-.075,x=Z(i()<.59?16770733:16773316,1.08+.41*i());function v(b,w,M,k,z,C){h.push(t.x+u*b-p*M,g+w,t.z+p*b+u*M);const _=k*(.31+.69*Math.min(1,1+w/s+.028));c.push(x.r*_,x.g*_,x.b*_),l.push(z,C)}const y=[[-1,.012,.51],[-1,.42,.71],[-1,.83,.96],[-1,.968,.9],[-.94,1,1.06],[-.66,1,.97],[-.64,.985,.61],[-.615,1,1.02],[.615,1,.99],[.64,.985,.61],[.66,1,.98],[.94,1,1.08],[1,.968,.96],[1,.83,1.02],[1,.42,.81],[1,.012,.48]];for(let b=0;b<y.length;b++){const[w,M,k]=y[b];for(let z=0;z<=m;z++){const C=z%m*rt/m,_=h.length/3,S=s*M*(1+.012*Math.sin(5*C+11*M)+.014*Math.cos(8*C+w)),A=Math.abs(w)===1,D=S*Math.cos(C),P=S*Math.sin(C),j=n*w+Math.sin(11*C+w*7)*.016;if(v(D,P,j,k*(.95+.13*i()),A?z/m*3:j/s,A?M*2:z/m*4),b&&z){const T=_-1-m;f.push(_-1,_,T-1,T-1,_,T)}}}for(let b=0;b<114;b++){const w=rt*i(),M=Math.sin(w),k=Math.cos(w),z=h.length/3,C=(i()*2-1)*n,_=i(),S=i(),A=.032+i()*.099;v(s*k,s*M,C,.95,S,_),v((s+A*.59)*k+M*A,(s+A*.59)*M-k*A,C+i()*.06-.03,1.17,S+.012,_+.135),v(s*k,s*M,C+.021,.86,S+.02,_),f.push(z,z+1,z+2)}qe(e,r,d,h.length)}function sh(e,t){const o=et(83712),s=new Map,n=new xt({map:t,vertexColors:!0,bumpMap:t,bumpScale:.0026,side:at});n.onBeforeCompile=r=>{ft(r,e),Rt(r,e,.31)};const a=e.bales=[];function i(r,h,f){const c=H(r,f*h,0,9*o()-4.5),{x:l,z:d}=c;if(e.nearest(l,d).d<6.55||e.control?.clear(l,d,1.5))return;const u=e.ground(l,d);if(u<e.waterLevel+2.6||Math.hypot(e.ground(l+1,d)-u,e.ground(l,d+1)-u)>.29||a.some(y=>(y.x-l)**2+(y.z-d)**2<12))return;const p=Math.floor(r.s/116);s.has(p)||s.set(p,{pos:[],idx:[],col:[],uv:[]});const m=.688+o()*.145,g=.594+.12*o(),x=1.84+.5*Math.sin(d*.014)+.27*o(),v=e.course?.box({x:l,y:u,z:d},m*2,g*2,m*1.94,x,"bale",163+64*o(),2730);a.push({x:l,y:u,z:d,radius:m,heading:x,id:v?.id}),oh(s.get(p),c,u,m,g,x,o,v)}for(const[r,h,f]of[[85,498,-1],[162,789,1],[506,807,-1],[1340,1513,1],[2243,2413,-1],[2470,2720,1]])for(let c=r;c<=h;c+=17+o()*27){const l=e.track.sample(c);o()<.63&&i(l,f,7.86+7.13*o());for(let d=20+o()*18;d<138;d+=16+o()*25)o()>.16&&i(l,f,d)}for(const r of s.values()){const h=dt(r.pos,r.idx,r.col,r.uv),f=new J(h,n);f.name="Bundled straw",f.castShadow=f.receiveShadow=f.userData.obstacle=!0,f.layers.enable(mt),Ie(f,r),e.put(f,462,!1,205)}}const nh=[[61,-24,"gallery",-13,5],[77,-32,"loft",-66],[89,17,"dairy",17,-6],[84,34,"stable",-61],[127,26,"lime",-21,6],[111,37,"loft",12],[121,-19,"timber",18,-3],[176,-25,"church",16,0],[205,-42,"loft",-8],[188,19,"glazed",-11,-7],[210,22,"barn",12],[246,31,"gallery",29,-7],[251,17,"loft",-60],[258,-18,"lime",-7,-3],[276,-25,"barn",31],[318,-30,"stable",-13,2],[333,-44,"timber",-42],[358,63,"loft",-10],[548,-29,"barn",15,-9],[593,65,"loft",-12],[625,22,"timber",-16,-1],[648,29,"stable",22],[668,-18,"glazed",13,8],[692,-33,"barn",-52],[724,25,"dairy",28,8],[740,44,"gallery",-30],[775,-18,"lime",-17,-5],[791,-29,"loft",20],[860,48,"barn",-29],[993,-59,"loft",12],[1094,19,"stable",-22,-5],[1127,32,"timber",1,5],[1166,-27,"gallery",-8,3],[1186,-18,"loft",27],[1226,-19,"dairy",9,-5],[1248,-28,"stable",69],[1342,53,"loft",18],[1534,62,"barn",-7],[1592,26,"timber",23,6],[1616,24,"loft",41],[1672,-19,"gallery",-8,-4],[1690,-30,"barn",-58],[1711,22,"stable",-7,-7],[1723,36,"lime",-30],[1775,17,"glazed",9,1],[1793,24,"loft",64],[1819,-27,"timber",31,-2],[1806,-38,"barn",9],[1855,-20,"lime",-7,1],[1897,27,"dairy",19,7],[1915,40,"stable",-38],[1936,-28,"barn",-10,3],[1945,-44,"gallery",24],[2007,61,"loft",-26],[2100,-31,"timber",-28,8],[2168,56,"stable",-11],[2238,23,"glazed",22,4],[2240,38,"barn",-30],[2281,-17,"dairy",-8,-3],[2296,-33,"loft",11],[2316,26,"timber",-23,-9],[2334,19,"barn",47],[2373,18,"lime",9,3],[2362,37,"stable",-67],[2406,-19,"gallery",18,3],[2428,-27,"loft",-30],[2468,28,"barn",-3,0],[2483,41,"glazed",-53],[2590,-48,"loft",-8]],ah={gallery:[5.58,3.04,3.34,4.27,1.8],glazed:[5.12,3.59,3.67,3.57,2.1],timber:[4.35,2.95,3.09,4.21,.86],lime:[4.94,3.56,3.7,3.43,2.85],dairy:[4.16,3.32,3.28,3.23,.33],stable:[7.42,3.49,3.15,4.49,2.55],barn:[4.9,3.27,3.39,4.52,.62],loft:[3.15,2.21,2.52,3.42,.24],church:[4.45,8.48,5.85,5.42,2.25]},Hs=(e,t)=>Math.floor(e/24)*16384+Math.floor(t/24),ih=[];function On(e,t){return{point:t.entry,heading:e.sample(t.gs).heading+t.side*Math.PI*.5}}function Sa(e,t){const o=t.x-e.x,s=t.z-e.z,n=Math.hypot(o,s);return{x:e.x,z:e.z,u:o/n,v:s/n,span:n}}function Ks(e,t,o){const s=t-e.x,n=o-e.z,a=Math.abs(s*e.cos+n*e.sin)-e.a,i=-s*e.sin+n*e.cos,r=Math.abs(i)-e.b;return{distance:Math.max(a,r),side:a,front:i}}function _a(e,t,o){let s=1/0,n=4;for(const a of e.traces){const i=t-a.x,r=o-a.z,h=i*a.v-r*a.u,f=i*a.u+r*a.v,c=Math.max(0,-f,f-a.span),l=h*h+c*c;l>=s||(s=l,n=h)}return{d:Math.sqrt(s),side:n}}function rh(e,t){const o=new Map,s=e.width/2,n=nh.map(([f,c,l,d,u],p)=>{const m=e.sample(f),g=Math.sign(c),x=H(m,c),v=m.heading+g*Math.PI/2+d*Math.PI/180,y=Math.cos(v),b=Math.sin(v),w=l==="barn"||l==="stable"||l==="loft",M=N(p*13.47,6.53),k=l==="church"?0:M-.5,[z,C,_,S,A]=ah[l].map((E,V)=>E+k*[.91,.54,.34,.68,0][V]),D=t(x.x,x.z),P=u!==void 0,j=f+(u||0),T=e.sample(j),L=l==="church"?4.12:2.79+.41*M,F=H(T,g*(s+L)),R=H(T,g*(s-.17)),B={x:x.x-b*(C+(w?.29:1.04)),z:x.z+y*(C+(w?.29:1.04))},U=P?[Sa(R,F),Sa(F,B)]:[],I={x:x.x,z:x.z,y:D,s:f,d:c,angle:d,heading:v,side:g,cos:y,sin:b,kind:l,barn:w,a:z,b:C,h:_,rise:S,hip:A,seed:M,entry:F,start:R,door:B,gs:j,setback:L,traces:U,present:P},q=Math.hypot(z,C)+9,W=P?R:x;for(let E=Math.min(x.x,W.x)-q;E<Math.max(x.x,W.x)+q+24;E+=24)for(let V=Math.min(x.z,W.z)-q;V<Math.max(x.z,W.z)+q+24;V+=24){const G=Hs(E,V);o.has(G)||o.set(G,[]),o.get(G).push(I)}return I}),a=(f,c)=>o.get(Hs(f,c))||ih;for(const f of n){if(!f.present||f.barn||f.kind==="church"||f.seed<.56&&f.s!==625)continue;const c=On(e,f).heading;for(const l of f.seed>.67?[1,-1]:[-1,1]){const d=4.78+.83*f.seed,u=3.24+.92*f.seed,p={x:f.entry.x+l*d*Math.cos(c)+u*Math.sin(c),z:f.entry.z+l*d*Math.sin(c)-u*Math.cos(c),heading:c+f.angle*.006};if(!r(p.x,p.z,1.34)){f.well=p;break}}}function i(f,c,l,d){const u=Y(1.59,4.86,d.d-s);if(!u)return l;let p=0,m=0,g=0;for(const x of a(f,c)){const{distance:v}=Ks(x,f,c);if(v<=.57)return tt(l,x.y,u);if(v>=6.9)continue;const y=1-Y(1.78,6.9,v),b=y/(v-.57)**2;p+=x.y*b,m+=b,g=Math.max(g,y)}return m?tt(l,p/m,u*g):l}function r(f,c,l=0){for(const d of a(f,c))if(d.well&&(f-d.well.x)**2+(c-d.well.z)**2<(1.14+l)**2||Ks(d,f,c).distance<1.6+l||d.present&&_a(d,f,c).d<1.73+l)return!0;return!1}function h(f,c){let l=4,d=0,u=0,p=1;for(const m of a(f,c)){const{side:g,front:x,distance:v}=Ks(m,f,c);if(m.well){const z=Math.hypot(f-m.well.x,c-m.well.z);p=Math.min(p,.46+.54*Y(.42,1.2,z)),u=Math.max(u,.62*(1-Y(.97,2.52,z)))}p=Math.min(p,.44+.56*Y(-.32,1.73,v));const y=x-m.b,b=Math.max(g,Math.abs(y-1.42)-1.96),w=(1-Y(.22,2.65,b))*(m.barn?.91:.64);if(u=Math.max(u,w),!m.present)continue;const M=_a(m,f,c),k=1-Y(1.29,3.22,M.d);k<=d||(l=it(M.side,-3.9,3.9),d=k)}return[l,d,u,p]}return{sites:n,clear:r,height:i,features:h,near:(f,c)=>o.has(Hs(f,c))}}const ch=[6636846,8478790,6177843,6570545],Ca=[5979693,6508861,5321765,6570545],lh=6249043,Zs=3483420,Qs=2565406,no=(e,t)=>new K(e.x,e.y+t,e.z),Co=[-1,1];function Pa(e,t,o,s,n,a){const i=e.details,r=t.distanceTo(o);if(r<.35)return;const h=Math.atan2(o.z-t.z,o.x-t.x),f=(s()-.47)*.081,c=()=>a[Math.floor(s()*4)],l=n===1?1.26:n===2?1.02:1.04;i.active=e.course?.panel(t,o,l,n===1?52:32,n===1?1380:784);const d=no(o,l+.16*s());d.x+=f,i.beam(no(o,-.29),d,.148,.157,c());const u=n===2?[.29,.62,.97]:[.34,l-.144];for(const g of u)i.beam(no(t,g+.07*s()),no(o,g+.07*s()),.082+.034*s(),.116+.025*s(),c());if(n!==1){i.active=null;return}const p=Math.max(2,Math.round(r/.208)),m=r/p-.043;for(let g=0;g<p;g++){const x=(g+.5)/p,v=t.clone().lerp(o,x),y=.5*v.y+.5*e.ground(v.x,v.z),b=l+.063*s()+.071*Math.sin(x*3.14);v.x+=Math.sin(h)*.074,v.z-=Math.cos(h)*.074,v.y=y+b*.5-.041;const w=c();i.box(v,m,b,.061,h,w);const M=new K(Math.cos(h)*m*.5,0,Math.sin(h)*m*.5),k=no(v,b*.5);i.face(k.clone().sub(M),k.clone().add(M),no(k,.078),null,w)}i.active=null}function fh(e,t){if(!globalThis.document?.createElement)return;const o=Ve(1024,512,(h,f,c)=>{h.fillStyle="#153352",h.fillRect(0,0,f,c),h.lineWidth=2,h.strokeStyle=h.fillStyle="#dee5db",h.textAlign="center",h.font="bold 44px Georgia";for(let l=0;l<t.length;l++){const d=l%8*128,u=(l>>3)*64;h.strokeRect(d+6,u+5,116,54),h.fillText(String(12+l*3+l%5),d+64,u+46)}},!1),s=[],n=[],a=[];for(let h=0;h<t.length;h++){const f=s.length/3;for(const[c,l,d]of[[0,0,0],[1,0,1],[1,1,2],[0,1,3]]){const u=t[h][d];s.push(u.x,u.y,u.z),a.push((h%8+.016+c*.968)/8,1-((h>>3)+.97-l*.94)/8)}n.push(f,f+1,f+2,f,f+2,f+3)}const i=new xt({map:o,side:at});i.onBeforeCompile=h=>ft(h,e,1.3);const r=new J(dt(s,n,null,a),i);r.receiveShadow=!0,e.put(r,125)}function hh(e,t,o){const s=et(3662+t.s),n=e.details,{gs:a,side:i,kind:r}=t,h=r==="church"||r==="gallery"||r==="lime",f=h||t.seed>.33&&!t.barn,c=t.barn?0:t.seed<.49?-1:1,l=On(e.track,t),d=l.point,u=l.heading,p=Math.cos(u),m=Math.sin(u),g=e.ground(d.x,d.z),x=(T,L,F=0)=>new K(d.x+p*T-m*F,g+L,d.z+m*T+p*F),v=(T,L,F,R,B,U,I)=>n.box(x(T,L,F),R,B,U,u,I),y=(T,L,F,R,B)=>n.face(x(...T),x(...L),x(...F),x(...R),B),b=t.seed<.42?Ca:ch,w=()=>b[Math.floor(s()*4)],M=b[1],k=b[0],z=t.barn?1.91:1.73,C=1.36,_=r==="church"?3.76:h?3.11:f?2.54:1.64,S=h?1.77:t.barn?1.14:1.41;function A(T,L){if(e.course?.post(x(T,0),.143,L,"timber"),v(T,L*.5-.16,0,.24,L+.32,.246,k),v(T,.18,0,.268,.494,.268,Zs),v(T,L-.107,0,.318,.132,.308,M),v(T,L+.01,0,.369,.084,.368,k),!!f){for(const F of[.57,1.93])v(T,F,0,.264,.098,.264,M);for(let F=0;F<4;F++){const R=.77+F*.253,B=x(T,R-.117,.124),U=x(T+.077,R,.124),I=x(T,R+.117,.124),q=x(T-.077,R,.124),W=x(T,R,.147);n.face(B,U,W,null,M),n.face(U,I,W,null,k),n.face(I,q,W,null,M),n.face(q,B,W,null,Zs)}}}function D(T,L,F){const R=T-F*.5,B=T+F*.5;v(T,L,.003,F-.34,.163,.264,M),v(T,L+.166,.003,F+.11,.124,.297,k);for(const U of Co)y([R,L+.064,U*.476],[B,L+.064,U*.476],[B,L+.483,0],[R,L+.483,0],lh),v(T,L+.038,U*.47,F+.026,.079,.084,Zs);v(T,L+.492,0,F+.187,.083,.086,M);for(const U of Co){const I=T+U*(F*.5-.31);n.beam(x(I,L-.644),x(I-U*.555,L),.109,.112,k),v(I,L+.445,0,.105,.501,.116,M)}}function P(T,L,F,R,B){const U=Math.cos(F),I=Math.sin(F),q=(V,G,X)=>x(T+L*(V*U+X*I),G,X*U-V*I),W=u-L*F;n.active=e.course?.panel(q(0,0,0),q(R,0,0),B,51,1270);for(const V of[.35,B-.132])n.box(q(R*.5,V,0),R,.124,.114,W,k),n.box(q(.22,V,.086),.48,.06,.062,W,Qs);const E=Math.floor(R/(t.barn?.284:.148));for(let V=0;V<E;V++){const G=(V+.5)/E,X=B+.12*Math.sin(G*3.14)+.04*s();n.box(q(R*G,(X+.112)/2,-.048),R/E-.036,X-.112,.093,W,w())}n.beam(q(.04,.31,.06),q(R-.06,B-.14,.06),.068,.108,M),n.box(q(R-.14,.996,.092),.222,.063,.071,W,Qs),n.active=null}for(const T of Co)A(T*z,h||T===c?_:1.67);const j=t.seed<.26||t.barn&&t.seed>.67;for(const T of Co){const L=j?.87+s()*.65:s()*.024;P(T*(z-.134),-T,L,z-.158,S)}if(h&&D(0,_,z*2+.76),c){const T=Math.min(_,2.38);A(c*(z+C),T),f&&D(c*(z+C/2),T,C+.59),P(c*(z+C-.152),-c,t.seed>.83?.49:0,C-.31,S-.09);const L=c*(z+C);v(L,.98,.18,.375,.272,.211,t.seed<.36?4940888:8469033),v(L,1.13,.185,.411,.042,.239,3553077),v(L,1.047,.29,.269,.032,.019,Qs),o.push([x(L-.169,1.29,.14),x(L+.169,1.29,.14),x(L+.169,1.46,.14),x(L-.169,1.46,.14)])}for(const T of Co){const L=-T*i,F=z+(T===c?C:0),R=x(T*F,0);let U=11.4+5.73*s()+(h?2:0);for(const X of e.hamlet.sites){if(!X.present||X.side!==i)continue;const O=(X.gs-a)*L;O>0&&(U=Math.min(U,O*.493))}const I=Math.max(1,Math.round((U-F)/2.58));let q=R;const W=t.barn?2:t.kind==="glazed"||h?1:0;for(let X=1;X<=I;X++){const O=a+L*(F+(U-F)*X/I),$=H(e.track.sample(O),i*(e.track.width*.5+t.setback+.09*(s()-.5)));$.y=e.ground($.x,$.z),Pa(e,q,$,s,W,b),q=$}const E=2.53+.22*s(),V=e.track.sample(a+U*L),G=e.track.width*.5+t.setback;for(let X=1;X<=2+Math.floor(t.seed*5.7);X++){const O=H(V,i*(G+X*E),0,-L*X*.18);if(e.hamlet.clear(O.x,O.z,.6)||e.nearest(O.x,O.z).d<6.2)break;O.y=e.ground(O.x,O.z),Pa(e,q,O,s,2,Ca),q=O}}}function dh(e){const t=[];for(const o of e.hamlet.sites)o.present&&hh(e,o,t);t.length&&fh(e,t)}function Gn(e){const t=new DataView(e);let o=0;const s=[],n=()=>{const a=t.getUint16(o,!0);return o+=2,a};for(;o<e.byteLength;){const a=n(),i=n(),r=[n(),n(),n()],h=new Float32Array(a*3),f=new Float32Array(a*3),c=new Float32Array(a*3),l=new Float32Array(a*2);for(let u=0;u<a;u++){let p=0;for(let x=0;x<3;x++){h[u*3+x]=t.getInt16(o+2*x,!0)/32767;const v=t.getInt8(o+x+6)*r[x];f[u*3+x]=v,p+=v*v}const m=1/Math.sqrt(p||1),g=.17+.83*t.getUint8(o+9)/255;for(let x=0;x<3;x++)f[u*3+x]*=m,c[u*3+x]=g;o+=10,l[u*2]=n()/65535,l[u*2+1]=n()/65535}const d=new Uint16Array(e,o,i);o+=i*2,s.push({pos:h,norm:f,col:c,uv:l,idx:d,extent:r})}return s}let Js;async function uh(){return Js||(Js=Gn(await Ne("/topography/stone.bin","Missing outcrops"))),Js}const ph=[["/ground/rock_face_01_diff.webp","/ground/rock_face_01_nor_gl.webp"],["/ground/rock_face_02_diff.webp","/ground/rock_face_02_nor_gl.webp"],["/ground/boulder_01_diff.webp","/ground/boulder_01_nor_gl.webp"],["/ground/rock_moss_set_01_diff.webp","/ground/rock_moss_set_01_nor_gl.webp"],["/ground/mountainside_diff.webp","/ground/mountainside_nor_gl.webp"]];function bo(e,t){const[o,s]=ph[t],n=e.texture(o),a=e.texture(s,!0);n.flipY=a.flipY=!1;const i=new bt({map:n,normalMap:a,vertexColors:!0,normalScale:new pt(.87,.87),roughness:.98-.32*e.climate.wetness,envMapIntensity:.35,side:t<2||t===4?at:xn});return i.onBeforeCompile=r=>{ft(r,e,.71),Rt(r,e,.81),r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float lum=dot(diffuseColor.rgb,vec3(.3,.55,.15));
      vec3 cool=vec3(.82,.92,1.02)*lum;
      float moss=smoothstep(.002,.047,diffuseColor.g-diffuseColor.b*1.14);
      diffuseColor.rgb=mix(cool,diffuseColor.rgb,.24+.53*moss);
      diffuseColor.rgb*=.87+clamp(lum*1.35,.03,.52);
    `)},i}function $o({pos:e,norm:t,col:o,uv:s,idx:n}){const a=new Xt;return a.setAttribute("position",new Pt(e,3)),a.setAttribute("normal",new Pt(t,3)),a.setAttribute("color",new Pt(o,3)),a.setAttribute("uv",new Pt(s,2)),a.setIndex(new Pt(n,1)),a.computeBoundingSphere(),a}function mh(e,t){const o=new Uint16Array(e.length),s=new Set;let n=0;for(let a=0;a<e.length;a+=3){const i=t[e[a]],r=t[e[a+1]],h=t[e[a+2]],f=Math.min(i,r,h),c=Math.max(i,r,h),l=(f*65536+(i+r+h-f-c))*65536+c;i===r||r===h||i===h||s.has(l)||(s.add(l),o[n++]=e[a],o[n++]=e[a+1],o[n++]=e[a+2])}return o.subarray(0,n)}function gh(e){const{pos:t}=e,o=new Map,s=new Set,n=[];for(let f=0;f<t.length;f+=3){const c=[t[f],t[f+1],t[f+2]].map(l=>Math.round(l*16384)).join(",");o.has(c)||o.set(c,o.size),n.push(o.get(c))}const a=e.idx=mh(e.idx,n);function i(f,c){const l=Math.min(f,c)*65536+Math.max(f,c);s.has(l)?s.delete(l):s.add(l)}for(let f=0;f<a.length;f+=3){const c=n[a[f]],l=n[a[f+1]],d=n[a[f+2]];i(c,l),i(l,d),i(d,c)}const r=new Set;for(const f of s)r.add(Math.floor(f/65536)),r.add(f%65536);const h=n.flatMap((f,c)=>r.has(f)?[c*3]:[]);return n.map((f,c)=>{if(r.has(f))return 1;const l=t[c*3],d=t[c*3+1],u=t[c*3+2];let p=.435**2;for(const m of h)p=Math.min(p,(l-t[m])**2+(d-t[m+1])**2+(u-t[m+2])**2);return 1-Y(.011,.435,Math.sqrt(p))})}function xh(e){const{track:t,stones:o,ground:s}=e,n=et(88245),a=t.width*.5,i=[o[0],o[1],o[9]].map(c=>({...c})),r=i.map(gh),h=[0,1,4].map(c=>bo(e,c)),f=new Map;for(let c=-29;c<t.length+48;c+=2.9+n()*5.6){const l=e.forest?n()<.52?-1:1:-Vo(c),d=N(c*.014,3);if(!(d<.21))for(let u=0;u<(e.forest?2:3);u++){if(n()>[.91,.73,.45][u]*it(d+.38))continue;const p=a+[4.74,11.3,25.9][u]+n()*[2.62,7.3,24][u],m=H(t.sample(c),p*l);if(e.cascade?.clear(m.x,m.z,[4,7,14][u])||e.forest&&(e.plots?.clear(m.x,m.z,4)||e.creek?.clear(m.x,m.z)))continue;const g=e.nearest(m.x,m.z),x=g.d-a-1.6;if(x<1.6)continue;const v=u?3:1.6,y=(s(m.x+v,m.z)-s(m.x-v,m.z))/(2*v),b=(s(m.x,m.z+v)-s(m.x,m.z-v))/(2*v),w=Math.hypot(y,b);if(w<(e.forest?.35:.52))continue;const M=y/w,k=b/w,z=Math.min(x*1.12,[5.8,11,19][u])*(.66+.48*n()),C=.81+n()*.31,_=n(),S=_<.33?0:_<.62?1:2,A=Math.floor(c/71)*i.length+S;f.has(A)||f.set(A,{pos:[],col:[],uv:[],idx:[],type:S});const D=f.get(A),P=D.pos.length/3,j=i[S],T=(n()-.5)*.53,L=.62+.42*n(),F=Math.abs(M*g.dx+k*g.dz)/(g.d||1),R=Math.min(z,x*.885)*(e.forest?.73:1);if(e.control?.clear(m.x,m.z,R+1.15))continue;const B=1/Math.sqrt(1+w*w),U=w*B,I=R*(1.17*B+.5*U);if(Math.sqrt(Math.max(0,1-F**2))*R+I>x+.73)continue;const q=j.extent[1]/j.extent[0],W=j.extent[2]/j.extent[0],E=[.505,.37,.14][S],V=Math.sqrt(1-E*E),G=[.065,.016,-.16][S],X=s(m.x,m.z),O=Math.cos(T),$=Math.sin(T),Q=e.alpine&&N(m.x*13,m.z*17)>.5,ot=e.alpine?.74+N(m.x*.62,m.z*.76)*.62:1,st=e.alpine?.44+N(m.x*.327,m.z*.553)*.86:1,nt=e.alpine?(N(m.z*2.7,m.x*4.8)-.5)*.6:0;for(let lt=0;lt<j.pos.length;lt+=3){const Mt=j.pos[lt],gt=j.pos[lt+1],_t=j.pos[lt+2],zt=(gt*q*V-_t*W*E)*C*ot,kt=r[S][lt/3],vt=1-Math.abs(Mt-nt),oe=R*((_t*W*V+gt*q*E+G)*(st+vt*nt)-.17*kt),Ut=R*(zt*O+Mt*$),xe=R*(Mt*O-zt*$)*(Q?-1:1),yt=Ut*B-oe*U,It=m.x-k*xe+M*yt,Ft=m.z+M*xe+k*yt,Mo=s(It,Ft),vr=.82*(X+Ut*U+oe*B-Mo)+.18*oe*Math.min(1.8,1/B),Xn=Mo+vr*(1-kt)-kt*R*.062-.05;D.pos.push(It,Xn,Ft);const to=j.col[lt]*L*(.81+.19*gt)*(.97-.44*kt)*(.61+.39*Y(0,.33,Xn-Mo));if(e.forest){const Rs=it((N(It*.63+_t*.87,Ft*.61)-.24)*2.3);D.col.push(to*(.63-.15*Rs),to*(.66+.11*Rs),to*(.58-.36*Rs))}else D.col.push(to*.98,to,to*1.09)}if(D.uv.push(...j.uv),Q)for(let lt=0;lt<j.idx.length;lt+=3)D.idx.push(P+j.idx[lt],P+j.idx[lt+2],P+j.idx[lt+1]);else for(const lt of j.idx)D.idx.push(P+lt)}}for(const c of f.values()){const l=new J(dt(c.pos,c.idx,c.col,c.uv),h[c.type]);l.castShadow=l.receiveShadow=!0,l.layers.enable(mt),l.name="Rock face",e.course?.stone.addMesh(l.geometry),e.put(l,324,!1,98)}}function vh(e){const{track:t,alpine:o,forest:s,stones:n}=e;if(e.andes)return;(o||s)&&xh(e);const a=et(3571),i=t.width*.5,r=o?[2,3,7]:[3,4,5,6,7,8],h=bo(e,3),f=r.map(c=>new ie(e,$o(n[c]),c===2?bo(e,2):h,c===2?230:103,c===2?95:59,c===2));for(let c=-22;c<t.length+18;c+=.44+a()*(o?1.67:2.2)){const l=t.sample(c),d=o?(a()<.8?-1:1)*Vo(c):a()<.5?-1:1,u=N(c*.051,d*27);if(a()>(.22+u)*(o?1:s?.92:.43))continue;const p=o&&a()<.25,m=i+1.26+(p?1.58+a()*8.1:a()**1.56*5.7);if(t.gallery&&c>t.gallery[0]-2&&c<t.gallery[1]+2&&m<7.3)continue;const g=p?.63+a()**1.7*2.7:(.058+a()**2*.56)*(s?1.31:1),x=H(l,d*m),v=p?e.nearest(x.x,x.z).d:m,y=Math.min(g,(v-i-.91)*.54);if(y<.06)continue;const b=y*(.37+a()*.45),w=e.ground(x.x,x.z),M=Z(o?14738914:12239242,.64+a()*.64),k=p?0:Math.floor(a()*(r.length-(o?1:0)))+(o?1:0),z=a()*.54-.27,C=a()*rt,_=a()*.72-.36,S=y*(.73+.56*a()),A=Math.max(.31,y*.57),D=Math.hypot(e.ground(x.x+A,x.z)-w,e.ground(x.x,x.z+A)-w)/A;if(D>1.17)continue;const P=Y(.19,1.24,D);if(!f[k].add(x.x,w-(.09+.45*P)*b,x.z,z,C,_,y,b,S,M.multiplyScalar(1-.24*P))||!e.course||b<.078)continue;const T=w-(.09+.45*P)*b,L=T+b-w;e.course.stone.addStone(x.x,T,x.z,y,b,S,C),L>.399&&e.course.post({x:x.x,y:w-.12,z:x.z},.73*Math.min(y,S),.12+L,"rock")}for(const c of f)c.finish()}function bh(e){const t=[],o=[],s=[],n=[],a=et(1276);for(const d of e.hamlet.sites)if(!(!d.chimney||d.seed<.61))for(let u=0;u<32;u++){const p=t.length/3,m=(u+.5*a())/32,g=a(),x=.73+.54*a();for(const[v,y]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(...d.chimney),o.push(v,y),s.push(m,g,x);n.push(p,p+1,p+2,p,p+2,p+3)}if(!t.length)return;const i=dt(t,n,null,o);i.setAttribute("parcel",new wt(s,3)),i.boundingSphere.radius+=28;const r=128,h=new Uint8Array(r*r);for(let d=0;d<r;d++)for(let u=0;u<r;u++)h[d+u*r]=Math.round(255*(.56*N(d/16,u/16,7)+.33*N(d/8,u/8,15)+.11*N(d/4,u/4,31)));const f=new me(h,r,r,Bn);f.wrapS=f.wrapT=ee,f.magFilter=Wt,f.minFilter=ge,f.generateMipmaps=!0,f.needsUpdate=!0;const c=new At({uniforms:{billows:{value:f},wind:{value:e.climate.wind},clock:e.lampUniforms.rainClock},depthWrite:!1,transparent:!0,vertexShader:`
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
    `}),l=new J(i,c);l.renderOrder=2,l.name="Hearths",e.group.add(l)}let tn;async function yh(){return tn||(tn=Gn(await Ne("/topography/yard.bin","Missing courtyard objects"))),tn}function Xi(e,t,o){const s=e.ground(t.x,t.z);return Go(e.details,{x:t.x,z:t.z,y:s,heading:o,cos:Math.cos(o),sin:Math.sin(o)})}function wh(e,t,o){const s=Xi(e,t,t.heading),{box:n,face:a,beam:i,at:r}=s,h=5979693,f=8478790,c=2696737;e.course?.box(r(0,-.55,0),1.46,1.21,1.45,t.heading,"stone"),n(0,.08,0,1.24,1.25,1.21,6906454),n(0,.73,0,1.16,.11,1.12,2367772);for(const l of[-1,1]){n(0,.796,l*.538,1.445,.164,.292,f),n(l*.578,.796,0,.293,.165,.79,f),n(l*.735,1.217,0,.143,2.81,.173,h),n(l*.735,1.667,0,.18,.262,.241,c),n(l*.735,2.301,0,.135,.142,1.431,f);for(const d of[-1,1])i([l*.735,1.947,0],[l*.735,2.32,d*.474],.078,.075,h),i([l*.735,2.81,0],[l*.735,2.21,d*.812],.112,.103,h);a([-1.07,2.203,l*.894],[1.07,2.203,l*.894],[1.07,2.88,0],[-1.07,2.88,0],5853257),n(0,2.16,l*.882,2.143,.106,.08,h)}n(0,2.87,0,2.198,.115,.149,f),n(0,1.66,0,1.92,.133,.137,f),n(.946,1.53,0,.064,.34,.052,c),n(1.054,1.389,0,.267,.059,.058,f);for(let l=0;l<7;l++)n(.148-l*.03,1.66,0,.025,.165,.165,10783582);i([-.042,1.66,.08],[-.045,.76,.08],.021,.021,11638895),o(1,r(-.32,.865,.49),t.heading+.23,.92,1.16)}function Mh(e){e.lampUniforms&&bh(e);const t=[];if(e.yards){const n=e.texture("/ground/courtyard.webp");n.flipY=!1;const a=new xt({map:n,side:at,alphaTest:.32,vertexColors:!0,alphaToCoverage:!0});a.name="Courtyard objects",a.onBeforeCompile=r=>ft(r,e,1.24);const i={...e,hamlet:null};for(const r of e.yards)t.push(new ie(i,$o(r),a,94,83,!0))}function o(n,a,i,r,h=1){const f=e.yards?.[n];if(!f)return;const[c,l,d]=f.extent.map(u=>u*r/2e3);t[n].add(a.x,a.y+l,a.z,0,-i,0,c,l,d,Z(16775663,h))}function s(n,a=.026){return n.y=e.ground(n.x,n.z)-a,n}for(const n of e.hamlet.sites){if(n.well&&wh(e,n.well,o),!t.length)continue;const a=et(n.s*341),{at:i}=Go(e.details,n),r=n.seed>.51?-1:1;if(n.barn){if(n.seed<.69){const l=n.kind==="stable"?n.a*.53:n.a-.82;o(2,s(i(r*l,0,n.b+.68)),a()*rt,.96+.17*a(),1.42),a()>.65&&o(2,s(i(r*l,0,n.b+1.55)),a()*rt,.922,1.14)}(n.kind==="stable"||n.seed>.49)&&o(0,s(i(-r*(n.a+1.16),0,n.b-.78),.056),n.heading+.36*a(),.91+.18*a(),1.67);continue}if(!n.present)continue;const h=On(e.track,n),f=Xi(e,h.point,h.heading),c=n.kind==="church"?9:n.seed<.54?0:4;for(let l=0;l<c;l++){const u=(l%2?1:-1)*(3.74+Math.floor(l*.5)*.51+.067*a()),p=s(f.at(u,0,.37+.091*a()));e.nearest(p.x,p.z).d>4.78&&o(4,p,rt*a(),2.13+.65*a(),1.52+.71*a())}if(n.kind!=="church"){if(n.kind==="gallery"||n.kind==="glazed"||n.seed<.27){const l=n.kind!=="dairy"&&n.kind!=="lime";for(const d of[-1,1]){const u=s(i(d*1.52,0,n.b+(l?1.86:.693)),.022),p=1.46+.47*a();o(3,u,a()*rt,p,1.25),u.y+=.179*p,o(4,u,a()*rt,1.58*p,2.4)}}a()<.67&&o(1,s(i(n.a+.49,0,n.b+.356)),a()*rt,1.02,1.34)}}for(const n of t)n.finish()}const Pn=[14012335,13356223,13942947,12175300,15261646,12437414],An=[9323823,7682864,8802618,6249043,8209969];class Dn extends Fs{constructor(t){super(t),this.finishes=new Map;const o=(n,a,i,r,h=null)=>{const f=n==="pane"?new bt({vertexColors:!0,side:at,roughness:.146,metalness:.37,envMapIntensity:.81}):new xt({vertexColors:!0,side:at,map:r,normalMap:h,normalScale:new pt(.77,.77)});f.name=n,f.onBeforeCompile=c=>{ft(c,t,.71),Rt(c,t,.26),t.forest||(c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`
          outgoingLight+=diffuseColor.rgb*vec3(.078,.088,.103);
          #include <opaque_fragment>
        `))};for(const[c,l]of i)this.finishes.set(c,{type:n,scale:a,mat:f,tint:l})};t.forest||(o("plaster",3.1,Pn.map(n=>[n,Z(n,1.96)]),t.texture("/ground/white_plaster_02_diff.webp")),o("thatch",2.45,[[Gt,Z(16772545,1.77)]],t.texture("/ground/thatch_roof_angled_diff.webp"),t.texture("/ground/thatch_roof_angled_nor_gl.webp",!0)),o("gate",1.98,[[zs,Z(15454898,1.38)]],t.texture("/ground/wooden_gate_diff.webp"),t.texture("/ground/wooden_gate_nor_gl.webp",!0)),o("ceramic",3.09,[[Uo,Z(16180955,1.1)]],t.texture("/ground/clay_roof_tiles_03_diff.webp"),t.texture("/ground/clay_roof_tiles_03_nor_gl.webp",!0)),o("tile-old",2.47,[[go,Z(16767939,1.56)]],t.texture("/ground/roof_tiles_14_diff.webp")),o("pane",2,[[Se,Z(Se,.59)]],null)),o("stone",3.05,[6906454,7696225,10585459].map(n=>[n,Z(14998988)]),t.texture("/ground/old_stone_wall_diff.webp")),o("tile",2.45,An.map((n,a)=>[n,Z([16773598,13942712,15848372,15192776,16047820][a])]),t.texture("/ground/clay_roof_tiles_diff.webp"),t.texture("/ground/clay_roof_tiles_nor_gl.webp",!0)),o("shingle",2.5,[[5853257,Z(16244414)],[3683120,Z(13220781)],[6249043,Z(16445152)]],t.texture("/ground/roof_slates_02_diff.webp")),o("wood",1.85,[6570545,5321765,6636846,8478790,5979693,6177843,4402468,5912873,6508861,4548181,6566697,7630178,6577748,6116936].map(n=>[n,Z(n,5.9).lerp(Z(15194310),.42)]),t.texture("/ground/weathered_brown_planks_diff.webp"),t.texture("/ground/weathered_brown_planks_nor_gl.webp",!0))}face(t,o,s,n,a){const i=this.finishes.get(a);if(!i)return this.w.details.face(t,o,s,n,a,this.active);const r=i.type+":"+Math.floor(t.x/360)+":"+Math.floor(t.z/360);this.buckets.has(r)||this.buckets.set(r,{pos:[],col:[],idx:[],uv:[],mat:i.mat});const h=this.buckets.get(r),{pos:f,col:c,idx:l,uv:d}=h,u=f.length,p=o.clone().sub(t).cross(s.clone().sub(t)).normalize(),m=new K(p.z,0,-p.x).normalize();m.lengthSq()||m.set(1,0,0);const g=p.cross(m);g.y<0&&g.negate();const x=Math.sin(t.z*.58+t.x*.7),v=(b,w)=>{const M=b.clone().sub(t),k=w*(.93+.07*x);f.push(b.x,b.y,b.z),d.push(M.dot(m)/i.scale+x,M.dot(g)/i.scale),c.push(i.tint.r*k,i.tint.g*k,i.tint.b*k)};let y=f.length/3;if(n&&o.y-t.y>2.5&&(i.type==="plaster"||i.type==="wood"))for(const[b,w]of[[0,.5],[.13,1],[.8,1],[.94,.72],[1,.36]])v(t.clone().lerp(o,b),w),v(n.clone().lerp(s,b),w),b<1&&l.push(y,y+2,y+3,y,y+3,y+1),y+=2;else{const b=i.type==="wood"||i.type==="stone"?.61:.91;v(t,b),v(o,o.y>t.y?1:b),v(s,1),l.push(y,y+1,y+2),n&&(v(n,n.y>t.y?1:b),l.push(y,y+2,y+3))}this.active&&qe(h,this.active,u,f.length)}finish(){for(const t of this.buckets.values()){const o=new J(dt(t.pos,t.idx,t.col,t.uv),t.mat);Ie(o,t),o.layers.enable(mt),o.name="Building • "+t.mat.name,o.castShadow=o.receiveShadow=!0,this.w.put(o,this.w.forest?this.w.range:955)}this.buckets.clear()}}function Hi(e,t,o){const s=e.details,n=Math.cos(o),a=Math.sin(o),i=(f,c,l)=>new K(t.x+n*f-a*l,t.y+c,t.z+a*f+n*l),r=(f,c,l,d,u,p,m)=>s.box(i(f,c,l),d,u,p,o,m);function h(f,c,l,d,u,p=0){const m=c*.5,g=l*.5,x=i(0,f+d,-g+p),v=i(0,f+d,g-p);for(const y of[-1,1]){const b=i(y*m,f,g),w=i(y*m,f,-g);s.face(b,w,x,v,u),s.beam(b,w,.16,.17,3679257),s.beam(b,v,.15,.13,4861217),s.beam(w,x,.15,.13,4861217),s.face(i(-m,f,y*g),i(m,f,y*g),y>0?v:x,null,p===0?5912873:u)}s.beam(x,v,.15,.16,u)}return{at:i,box:r,roof:h}}function kh(e,t,o){const s=e.rand,{box:n,roof:a,at:i}=Hi(e,t,t.heading),r=o?6570545:e.forest?8478790:Pn[Math.floor(s()*Pn.length)],h=o?5853257:e.forest?3683120:An[Math.floor(s()*An.length)],f=3.1+s()*1.4,c=3.24+s()*2.2,l=(o?3.7:3.26)+s()*.8;if(e.course?.box(i(0,-2.48,0),2*f+.13,2*c+.13,l+2.48,t.heading,"timber"),n(0,-.96,0,2*f+.13,3.04,2*c+.13,6906454),n(0,l/2+.24,0,2*f,l-.48,2*c,r),a(l,2*f+1.22,2*c+1.34,f*(.76+s()*.32),h,o?.28:s()>.4?.08:2.41),o){for(let x=0;x<2;x++){const v=x?1:-1;n(v*.97,1.79,c+.055,1.89,2.88,.124,5321765),e.details.beam(i(v*.12,.58,c+.14),i(v*1.76,3.1,c+.14),.106,.094,8411707)}for(const x of[-1,1]){n(x*2.02,1.8,c+.085,.19,3.38,.22,4402468);for(const v of[.78,2.95])n(x*1.61,v,c+.19,.68,.069,.032,2631200);for(const v of[-c,-c*.45,0,c*.45,c])n(x*f,l*.5,v,.21,l,.18,5321765)}n(0,3.42,c+.08,4.52,.25,.23,4402468);return}n(-f*.57,l+1.43,-c*.48,.6,3.85,.56,10585459),n(-f*.57,l+3.36,-c*.48,.74,.18,.68,6568226),n(0,1.51,c+.06,1.17,2.15,.16,4402468),n(0,1.98,c+.16,.77,.66,.05,4149588);const d=s()>.45?4548181:6566697,u=e.forest||f>3.64,p=u?f+.41:1.04,m=u?1.79:1.05,g=e.details;g.face(i(-p,2.8,c+m),i(p,2.8,c+m),i(p,3.24,c-.02),i(-p,3.24,c-.02),h),n(0,2.76,c+m,p*2+.04,.155,.135,5321765),n(0,2.78,c+m+.082,p*2+.1,.079,.065,3619897),u&&n(0,.01,c+.78,2*f+.11,.72,1.57,6906454),n(0,l-.19,0,2*f+.12,.11,2*c+.1,14604231),n(0,.61,0,2*f+.15,.125,2*c+.16,10195325);for(const x of[-1,1]){const v=x*(p-.36);if(g.beam(i(v,3.17,c),i(v,2.71,c+m),.102,.1,5321765),u){for(const b of[v,x*.94])n(b,1.55,c+m-.32,.145,2.46,.145,6636846),n(b,2.57,c+m-.32,.23,.165,.22,6636846);n((v+x*.94)/2,1.17,c+m-.32,Math.abs(v)-.94,.118,.145,5321765);for(let b=1;b<11;b++)n(x*(.94+(Math.abs(v)-.94)*b/11),.75,c+m-.32,.107,.82,.057,6636846)}else g.beam(i(v,2.29,c),i(v,2.83,c+m*.8),.095,.095,5321765);const y=x*f*.63;n(y,1.99,c+.05,1.43,1.56,.12,14802120),n(y,1.99,c+.13,1.26,1.39,.06,3229259),n(y,1.99,c+.18,.088,1.42,.041,15327698),n(y,2.22,c+.18,1.28,.074,.04,15327698),n(y,1.18,c+.13,1.68,.125,.31,13287851),n(y,2.83,c+.1,1.6,.09,.21,14802120);for(const b of[-1,1]){n(y+.98*b,2,c+.072,.49,1.55,.09,d);for(const w of[1.43,2.51])n(y+.98*b,w,c+.136,.48,.074,.04,3879977)}n(x*(f+.11),l/2,c-.18,.096,l,.096,5526608),n(x*(f+.62),l,c*.015,.118,.125,2*c+1.36,4473921);for(let b=-1;b<2;b++)n(x*(f+.06),2,b*c*.62,.13,1.49,1.27,14604231),n(x*(f+.14),2,b*c*.62,.068,1.28,1.13,2965313),n(x*(f+.18),2,b*c*.62,.045,1.31,.087,14209206),n(x*(f+.18),2.22,b*c*.62,.045,.066,1.14,14209206),n(x*(f+.14),1.22,b*c*.62,.3,.11,1.46,11182477)}n(0,.35,c+.47,1.8,.24,.92,9734008),n(0,.18,c+(u?1.72:.8),2,.19,.99,9405047)}function zh(e,t){const{box:o,roof:s,at:n}=Hi(e,t,t.heading),a=e.details,i=5979693,r=3683120;o(0,-.78,0,8.52,3.54,16.3,7696225),o(0,3.45,0,8.24,5.25,16,i);for(let f=0;f<8;f++)o(0,1.1+f*.59,0,8.36,.1,16.09,4139552);s(5.85,10.8,18,5.42,r,2.25);for(const f of[-1,1])for(let c=0;c<5;c++){const l=f*4.29,d=-6.38+c*3;o(l,3.56,d,.11,2.28,1.16,11241316),o(l+f*.09,3.56,d,.12,2.06,1,2238244),o(l+f*.16,3.56,d,.064,2.08,.08,11572329),o(l+f*.16,3.94,d,.064,.08,1.02,11572329)}o(0,6.17,6.2,4.4,11.9,4.4,6177843),o(0,12.25,6.2,5.74,.3,5.74,3547420),o(0,12.02,6.2,5.21,.17,5.21,6636846),o(0,13.07,6.2,4.95,.11,4.95,8478790),o(0,14.48,6.2,5.51,.22,5.51,6636846),o(0,2.52,8.48,2.17,3.32,.19,4402468),o(0,4.39,8.55,2.74,.23,.27,8478790);for(const f of[-1,1]){o(f*1.17,2.52,8.55,.19,3.61,.27,8478790);for(let c=-6;c<=6;c++)o(f*2.39,12.74,6.2+c*.36,.08,.72,.08,6636846),o(c*.36,12.74,6.2+f*2.39,.08,.72,.08,6636846)}o(0,13.43,6.2,4.1,2.18,4.13,2236184);for(let f=-1;f<=1;f++)for(let c=-1;c<=1;c++)o(2.28*f,13.46,6.2+c*2.28,.19,2.31,.19,10846810);const h=(f,c,l,d,u)=>{const p=n(f,c+u,l);for(let m=0;m<8;m++){const g=m*rt/8,x=g+rt/8;a.face(n(f+Math.cos(g)*d,c,l+Math.sin(g)*d),n(f+Math.cos(x)*d,c,l+Math.sin(x)*d),p,null,r)}};h(0,14.55,6.2,4.66,2.22),h(0,15.2,6.2,2.47,11.8);for(const f of[-1,1])for(const c of[-1,1])h(f*2.17,15.04,6.2+c*2.17,.73,3.38);o(0,27.42,6.2,.13,1.83,.13,12560501),o(0,27.78,6.2,1.34,.13,.13,12560501)}function Sh(e,t,o,s){const n=e.details,a=e.track,i=s*(a.width/2+2.85);let r;for(let h=t;h<=o;h+=2.92){const f=a.sample(h),c=H(f,i);c.y=e.ground(c.x,c.z);const l=1.04+e.rand()*.23;if(n.active=r?e.course?.panel(r,c,l):e.course?.post(c,.083,l,"wood",12,330),n.box([c.x,c.y+.46,c.z],.146,l+.28,.143,f.heading,6636846),r){if(o-t<20&&Math.sin(t*.351)>-.45)for(let d=1;d<13;d++){const u=r.clone().lerp(c,d/13);u.y+=.46,u.x-=s*Math.cos(f.heading)*.075,u.z-=s*Math.sin(f.heading)*.075,n.box(u,.059,1.11+.046*Math.sin(h+d*23),.156,f.heading,6636846)}for(const d of[.45,.9]){const u=new K(0,d,0);n.beam(r.clone().add(u),c.clone().add(u),.066,.136,8478790)}}n.active=null,r=c}}function us(e,t,o,s){const n=e.details;let a;for(let i=t;i<o;i+=38){if(e.hamlet)for(let l=0;l<5;l++){const d=H(e.track.sample(i),s*7.04);if(!e.hamlet.clear(d.x,d.z,1.25))break;i+=1.75}const r=e.track.sample(i),h=H(r,s*7.04);h.y=e.ground(h.x,h.z);const f=7.1+e.rand()*.4;e.course?.post(h,.132,f,"timber"),n.box([h.x,h.y+f*.5-.3,h.z],.225,f+.74,.212,r.heading,6508861),n.box([h.x,h.y+f-.48,h.z],2.42,.15,.14,r.heading,5654847);const c=[];for(const l of[-1,0,1]){const d=H({...r,...h,bank:0},l,f-(l?.28:0));if(n.box(d,.175,.28,.138,r.heading,6651255),c.push(d),!a)continue;const u=a[l+1],p=[u];for(let m=1;m<=12;m++){const g=u.clone().lerp(d,m/12);g.y-=Math.sin(m/12*Math.PI)*.82,p.push(g)}e.cables.run(p,.021)}a=c}}function Ki(e){const o=new Uint8Array(262144);for(let n=0;n<o.length;n+=4)o.set([108,77,46,255],n);for(let n=0;n<10600;n++){const a=e()*256,i=e()*256,r=.57*Math.sin(rt*(3*a+2*i)/256)+.4*Math.cos(rt*5*a/256),h=8+e()*41,f=r+(e()-.5)*(n>8700?3.7:1.04),c=Math.sin(f),l=Math.cos(f),d=e()-.5,u=91+e()*154,p=u,m=u*.81+e()*12-5,g=u*.56+e()*17-9;for(let x=0;x<h;x++){const v=x/h,y=Math.floor(a+(c+d*v)*x)&255,w=((Math.floor(i+l*x)&255)*256+y)*4,M=.42+.47*Math.sin(v*Math.PI);o[w]+=(p-o[w])*M,o[w+1]+=(m-o[w+1])*M,o[w+2]+=(g-o[w+2])*M}}const s=new me(o,256,256);return s.colorSpace=Ht,s.wrapS=s.wrapT=ee,s.magFilter=Wt,s.minFilter=ge,s.generateMipmaps=!0,s.needsUpdate=!0,s}function _h(e){const t=et(391),o=Ki(t),s=[[1.24,-.45],[1.63,.18],[1.72,.45],[1.61,.62],[1.75,.7],[1.69,1.02],[1.57,1.28],[1.65,1.32],[1.46,1.68],[1.32,1.97],[1.38,2.01],[1.23,2.26],[1,2.63],[.87,2.86],[.92,2.91],[.67,3.17],[.4,3.48],[.2,3.67],[0,3.73]],n=[],a=[],i=[],r=[],h=32;for(let l=0;l<s.length;l++){const[d,u]=s[l];for(let p=0;p<=h;p++){const m=rt*(p%h)/h,g=.042*Math.sin(5*m+u)+.029*Math.cos(11*m-u*2)+.031*Math.sin(17*m+5*u),x=d*(1+g),v=u+d*(.047*Math.sin(3*m+1.6*u)+.024*Math.sin(9*m-u)),y=(.85+g*1.6)*(l<2?.36:l===2?.71:[3,6,9,13].includes(l)?.64:1),b=n.length/3;if(n.push(Math.sin(m)*x+.094*Math.sin(u*1.7),v,Math.cos(m)*x*.94),i.push(y,y,y*(l<4?.81:1)),r.push(p/h*5,v*.77),p<h&&l<s.length-1){const w=b+h+1;a.push(b,b+1,w,w,b+1,w+1)}}}for(let l=0;l<450;l++){const d=[2,4,5,7,8,10,11,14,15][Math.floor(t()*9)],u=rt*t(),p=Math.sin(u),m=Math.cos(u),[g,x]=s[d],v=n.length/3,y=g*(1+.042*Math.sin(5*u+x)+.029*Math.cos(11*u-x*2)+.031*Math.sin(17*u+5*x)),b=x+g*(.047*Math.sin(3*u+1.6*x)+.024*Math.sin(9*u-x)),w=.013+.061*t(),M=.08+t()*.26,k=t(),z=t(),C=(t()-.5)*.24;for(const[_,S,A,D]of[[-w,-.066,.07,.63],[C,.19,-M,1.1],[w,-.066,.07,.73]])n.push(p*(y+S)+m*_+.094*Math.sin(x*1.7),b+A,m*(y+S)*.94-p*_),r.push(k+_,z+A),i.push(D,D,D);a.push(v,v+1,v+2)}const f=dt(n,a,i,r),c=new xt({map:o,bumpMap:o,bumpScale:.004,vertexColors:!0,side:at});return new ie(e,f,c,340,155,!0)}function Ch(e){const{track:t,rand:o,details:s}=e,n=_h(e);for(let a=25;a<t.length;a+=11+o()*30){const i=t.sample(a),r=H(i,(o()>.5?-1:1)*(14+o()*66));if(e.nearest(r.x,r.z).d<9||e.hamlet?.clear(r.x,r.z,2.4)||e.buildings.some(u=>(r.x-u.x)**2+(r.z-u.z)**2<u.r*u.r))continue;const h=e.ground(r.x,r.z),f=.7+o()*.62,c=f*(1+.14*Math.sin(r.x)),l=o()*rt,d=Z(16774879,.84+.34*o());e.hamlet?.rails.clear(r.x,r.z,2.4*f)||(n.add(r.x,h-.17,r.z,0,l,0,c,f,c,d),s.box([r.x,h+2.37*f,r.z],.096,4.79*f,.096,0,6570020))}n.finish()}function Ph(e){for(const t of e.hamlet.sites)e.buildings.push({x:t.x,z:t.z,r:Math.hypot(t.a,t.b)+.91}),e.course?.box({...t,y:t.y-2.2},2*t.a,2*t.b,6,t.heading,t.barn?"timber":"concrete"),t.kind==="church"?zh(e,t):Hf(e,t);dh(e),Mh(e);for(const[t,o,s]of[[26,378,1],[522,936,-1],[1053,1284,-1],[1553,1796,1],[1796,2067,1],[2209,2542,-1]])us(e,t,o,s);for(const[t,o,s]of[[377,438,-1],[918,980,-1],[1418,1521,1],[2038,2086,-1]])Sh(e,t,o,s);eh(e),Ch(e)}function Ah(e){const t=new Dn(e),o={...e,details:t};for(const s of e.plots.sites){if(s.kind!=="cabin")continue;const n={...s,heading:s.heading+Math.sign(s.side)*Math.PI*.5};e.buildings.push({x:s.x,z:s.z,r:7}),kh(o,n,s.s===117||s.s===2090)}t.finish()}function Dh(e){if(e.buildings=[],e.andes){e.survey&&Vf(e);return}if(e.steppe){us(e,-122,712,-1),us(e,861,1503,1),us(e,2504,3549,1),sh(e,Ki(et(472)));const t=new Dn(e);Qf(e,t),t.finish()}else if(e.forest)Ah(e);else if(e.hamlet){const t=new Dn(e);Ph({...e,details:t}),t.finish()}}function Th(e){const{track:t,details:o}=e,[s,n]=t.gallery,a=et(7429),i=[],r=[],h=[],f=[],c=(C,_,S)=>H(t.sample(C),_,S),l=C=>5.26+C*.062,d=Math.round((n-s)/6),u=(n-s)/d,p=(C,_,S,A,D,P,j)=>o.box(c(C,_,S),A,D,P,t.sample(C).heading,j),m=(C,_,S,A,D)=>o.beam(c(...C),c(..._),S,A,D),g=(C,_,S,A,D=1,P=[.99,1.04,1.11])=>{const j=c(...C),T=c(..._),L=c(...S),F=c(...A),R=i.length/3,B=.215+a()*.054,U=T.distanceTo(j)*B,I=F.distanceTo(j)*B,q=a(),W=a();for(const[E,V]of[j,T,L,F].entries()){const G=(typeof D=="number"?D:D[E])*(.91+.14*a());h.push(G*P[0],G*P[1],G*P[2]),i.push(V.x,V.y,V.z)}f.push(q,W,q+U,W,q+U,W+I,q,W+I),r.push(R,R+1,R+2,R,R+2,R+3)},x=(C,_,S,A,D=!0)=>{const P=S.map(T=>[C,...T]),j=S.map(T=>[_,...T]);for(let T=0;T<S.length;T++){const L=(T+1)%S.length;g(P[T],j[T],j[L],P[L],A[T])}D&&(g(...P,.79),g(...j,.75))},v=5986128,y=3946804,b=10773293;for(let C=0;C<d;C++){const _=s+C*u,S=_+u,A=C===0||C===d-1,D=(_+S)*.5;e.course?.box(c(D,5.775,-1),1.35,u+.02,6.6,t.sample(D).heading,"concrete"),x(_,S,[[-6.33,l(-6.33)],[7.38,l(7.38)],[7.38,l(7.38)+.57],[-6.33,l(-6.33)+.57]],[[.55,.55,.084,.084],.74,.94,.71],A),x(_,S,[[-6.34,5.34],[-6.09,5.34],[-6.09,5.65],[-6.34,5.65]],[.44,.73,1.2,.82],A);const P=[_,_+.47,(_+S)*.5,S-.47,S],j=5.1,T=[-.58,.19,.64,2.1,4.35,l(j)],L=[.087,.23,.46,.51,.29,.098];for(let F=0;F<4;F++)for(let R=0;R<5;R++){const B=(U,I)=>L[I]*(.42+Y(0,1.87,Math.min(P[U]-_,S-P[U]))*.7)*(1+1.23*(1-Y(0,6,Math.min(P[U]-s,n-P[U]))));g([P[F+1],j,T[R]],[P[F],j,T[R]],[P[F],j,T[R+1]],[P[F+1],j,T[R+1]],[B(F+1,R),B(F,R),B(F,R+1),B(F+1,R+1)],R===1?[.95,1.04,.87]:void 0)}g([_,6.45,-1],[S,6.45,-1],[S,6.45,l(6.45)],[_,6.45,l(6.45)],.79),x(_,S,[[4.68,-.3],[5.16,-.3],[5.16,.135],[4.68,.125]],[.2,.2,.43,.32],A),x(_,S,[[-5.98,-1.62],[-5.29,-1.62],[-5.29,.19],[-5.98,.19]],[.2,.48,.73,.68],A),m([_,4.635,.008],[S,4.635,.008],.094,.035,2170394),m([_,5.097,.58],[S,5.097,.58],.012,.025,2368290);for(const F of[2.83,2.95])m([_,5.01,F],[S,5.01,F],.072,.075,a()<.36?4797226:v);p(_+3,5.024,2.893,.157,.29,.062,y);for(let F=0;F<6;F++){const R=_+a()*u,B=a()*2.49+.43,U=.017+a()*.088;g([R,5.094,B],[R+U,5.094,B],[R+.71*U,5.094,4.85],[R-.029,5.094,4.85],[.42,.4,.14,.12],[1.09,.92,.79])}p(_+1.46,-6.41,5.44,.47,.12,.19,v),m([_,-6.19,6.13],[S,-6.19,6.13],.044,.053,v),m([_,-6.19,5.84],[S,-6.19,5.84],.033,.036,v),p(_+3,-6.19,5.86,.049,.65,.051,y),C%3===1&&(p(_+3,4.993,2.55,.19,.34,.45,4671812),p(_+3,4.884,2.55,.043,.29,.39,7828838),p(_+3,4.864,2.55,.027,.093,.13,b))}for(let C=0;C<=d;C++){const _=s+C*u,S=C===0||C===d,A=S?.48:.272;if(e.course?.box(c(_,-5.61,-1.56),.66,A*2,6.1,t.sample(_).heading,"concrete"),x(_-A,_+A,[[-5.95,-1.56],[-5.3,-1.56],[-5.23,4.55],[-6.04,4.55]],[.3,[.22,.22,.52,.52],.22,.76]),x(_-A,_+A,[[-6.035,3.54],[-5.23,3.54],[-4.07,4.63],[-6.17,4.63]],[.19,.33,.31,.66]),x(_-A,_+A,[[4.09,5.14],[5.115,3.82],[5.115,5.56],[4.09,5.56]],[.16,.16,.17,.19]),x(_-A,_+A,[[-6.2,l(-6.2)-.43],[5.23,l(5.23)-.43],[5.23,l(5.23)+.01],[-6.2,l(-6.2)+.01]],[[.53,.53,.094,.094],.15,.42,.71]),p(_,-6.19,5.89,.063,.63,.055,y),p(_,5.083,1.486,.033,2.5,.053,2959653),p(_,5.006,2.86,.173,.35,.095,v),p(_,5.036,1.09,.127,.34,.162,2630945),p(_-.089,5.036,1.09,.087,.19,.032,13773067),!S)continue;const D=C===0?-1:1,P=_+A*D,j=P+D*6.4;g([j,7.93,-1.2],[P,6.11,-1.2],[P,6.11,l(6.11)],[j,7.93,1.27],.78),g([P,5.1,-1.2],[_,5.1,-1.2],[_,5.1,l(5.1)],[P,5.1,l(5.1)],.54),g([P,6.11,l(6.11)],[P,7.01,l(7.01)],[j,8.85,1.27],[j,7.93,1.27],.91),g([P,5.1,-1.2],[P,7.01,-1.2],[P,7.01,l(7.01)],[P,5.1,l(5.1)],.66),g([P,5.1,l(5.1)],[P,7.01,l(7.01)],[_,7.01,l(7.01)],[_,5.1,l(5.1)],.84),g([P,7.01,-1.2],[j,8.85,-1.2],[j,8.85,1.27],[P,7.01,l(7.01)],.8),g([_,6.45,-1.2],[P,7.01,-1.2],[P,7.01,l(7.01)],[_,6.45,l(6.45)],.8);for(const T of[-1,1]){const L=T*5.586,F=P+D*.083;p(F,L,1.85,.56,2.1,.056,1579545);for(let R=0;R<4;R++){const B=.85+R*.48,U=(I,q)=>c(F+D*.034,L+T*I,q);o.face(U(-.255,B),U(.255,B+.324),U(.255,B+.538),U(-.255,B+.215),R%2?14801596:14274479)}for(const R of[.873,2.838])p(F+.036*D,L,R,.041,.041,.021,v)}}const w=e.texture("/ground/concrete_layers_diff.webp"),M=e.texture("/ground/concrete_layers_nor_gl.webp",!0),k=new bt({map:w,normalMap:M,vertexColors:!0,normalScale:new pt(.97,.97),roughness:.82,envMapIntensity:.35,side:at});k.onBeforeCompile=C=>ft(C,e,1.5);const z=new J(dt(i,r,h,f),k);z.name="DN7C • Avalanche gallery",z.castShadow=z.receiveShadow=!0,z.layers.enable(mt),e.put(z,685)}function Zi(e){const t=[],o=[],s=[],n=[],a=Array.from({length:10},()=>new Yt),i={value:0},r=new Yt,h=new Yt,f=new K;e.disturbStream=(m,g)=>{if(i.value=0,h.w=0,m?.waterLoad){const{x:v,z:y}=m.location,b=e.creek.nearest(v,y);if(b){f.set(0,0,-1).applyQuaternion(m.rotation);const w=Math.max(.2,Math.hypot(f.x,f.z));r.set(v,y,f.x/w,f.z/w),h.set(b.flowX,b.flowZ,w,it(m.waterLoad*5))}}const x=m?.splashes;if(x)for(let v=x.length-1;v>=0&&i.value<a.length;v--){const y=x[v],b=g-y.at;b<0||b>2.32||a[i.value++].set(y.x+b*y.flowX*.78,y.z+b*y.flowZ*.78,b,y.strength)}};const c=e.creek.rows,l=c.map(()=>[]);e.stones&&jh(e,c,l);const d=new bt({roughness:.23,metalness:.025,side:at,vertexColors:!0,envMapIntensity:.46});d.onBeforeCompile=m=>{ft(m,e,.29),Rt(m,e,.71),m.uniforms.spills={value:a},m.uniforms.obstacle={value:r},m.uniforms.channel={value:h},m.uniforms.spillCount=i,m.uniforms.riverField={value:Qe(e)},Object.assign(m.uniforms,e.shallows?.uniforms||{roadReflection:{value:null},roadMatrix:{value:new St},reflectionStrength:{value:0}});const g=`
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
      `)},d.defines={USE_UV:1};const u=24,p=e.gorge?174:c.length;for(let m=0;m<c.length;m++){const g=c[m];for(let x=0;x<=u;x++){const v=(x/u*2-1)*(g.radius+.89),y=g.x+g.dx*v,b=g.z+g.dz*v,w=N(y*1.63,b*1.37);let M=it((N(y*.51,b*.57)-.57)*2.4)*.26,k=0;for(const{offset:C,length:_,w:S}of l[m]){const A=(g.length-_)/S,P=it((4.1-A)*.227)*it(A+1.6)*it(1-Math.abs(v-C)/(S*(1.46+.15*A)));M+=P*(.9+.3*w),k+=P*(.13-.046*A)}M=it(M);const z=g.y+(w-.5)*(.047+.097*M+.49*g.steep)+k;if(t.push(y,z,b),o.push(Math.max(0,z-e.ground(y,b)),g.steep,M),n.push(v,g.length),m&&x){const C=t.length/3-1;s.push(C-1,C-u-2,C,C,C-u-2,C-u-1)}}if(m%p===0&&m>0||m===c.length-1){const x=dt(t,s,o,n),v=new J(x,d);v.name=e.gorge?"Bicaz • river":"Păltiniș • stream",v.receiveShadow=!0,e.put(v,e.gorge?324:145),t.splice(0,t.length-(u+1)*3),o.splice(0,o.length-(u+1)*3),n.splice(0,n.length-(u+1)*2),s.length=0}}}function jh(e,t,o){const s=bo(e,3),n={...e,creek:null},a=[4,6,8].map(r=>new ie(n,$o(e.stones[r]),s,76,42,!0)),i=et(408);for(let r=0;r<t.length;r++){const h=t[r];for(let f=0;f<4;f++){const c=(i()-.5)*1.95,l=(f===1?c:Math.sign(c)*(.73+i()*.55))*h.radius,d=.09+Math.pow(i(),2.03)*(f===1?1.18:f===2?.35:.81),u=h.x+h.dx*l,p=h.z+h.dz*l,m=e.ground(u,p);if(m>h.y+1.57||e.nearest(u,p).d<Qi(e)+d)continue;const g=Z(13355183,.46+.6*i()),x=a[Math.floor(i()*3)],v=i()*.12,y=i()*6.28,b=d*(.58+i()*.48);if(x.add(u,m-.07*d,p,v,y,0,d,b,d*(.6+i()*.77),g),m+b>h.y-.09&&m<h.y+.24)for(let w=Math.max(0,r-1);w<Math.min(t.length,r+5);w++)o[w].push({offset:l,length:h.length,w:.06+d*.87})}}for(const r of a)r.finish()}const Qi=e=>e.track.width*.5+1.19;function Fh(e){const{track:t,details:o}=e,[s,n]=t.bridge,a=Qi(e),i=et(3159);mi(e,a+.21,t.width*.5+.478,.158,.57);const r={},h=[],f=[],c=[],l=[],d=(y,b,w)=>H(t.sample(y),b,w),u=(y,b,w,M,k,z,C)=>o.box(d(y,b,w),M,k,z,t.sample(y).heading,C);function p(y,b,w,M,k,z=.9,C=.67){const _=[y,b,w,M].map(L=>d(...L)),S=h.length/3,A=2+i()*1.76,D=i(),P=i(),j=_[0].distanceTo(_[1])/A,T=_[0].distanceTo(_[3])/A;for(let L=0;L<4;L++){const F=_[L],R=Z(k,(L>1?z:C)*(.84+.31*i()));h.push(F.x,F.y,F.z),f.push(R.r,R.g,R.b),c.push(D+(L===1||L===2?j:0),P+(L>1?T:0))}l.push(S,S+1,S+2,S,S+2,S+3)}function m(y,b,w,M,k,z,C=16774367){const _=[[y,w],[b,w],[b,M],[y,M]];for(let S=0;S<4;S++){const A=_[S],D=_[(S+1)%4];p([...A,k],[...D,k],[...D,z],[...A,z],C,1.04,.59)}p(..._.map(S=>[...S,z]),C,1.08,1.06),p(..._.map(S=>[...S,k]),C,.49,.43)}const g=t.width*.5;m(s-1,n+1,-a-.21,a+.21,-.57,-.077);for(const y of[s-1.11,n+1.11]){m(y-1.5,y+1.5,-a-.48,a+.48,-7,-.32,13287851);for(const b of[-1,1]){const w=b*a;e.course?.box(d(y,w,-.38),.58,.76,1.53,t.sample(y).heading,"concrete"),m(y-.38,y+.38,w-.29,w+.29,-.38,1.08,16776434),m(y-.45,y+.45,w-.32,w+.32,1.078,1.153,12040366);const M=y+(y<s?-.395:.395),k=t.sample(y).heading;u(M,w,.627,.452,.831,.026,16181723);for(let z=0;z<3;z++){const C=.257+z*.245,_=M+(y<s?-.019:.019),S=d(_,w-.217*b,C),A=d(_,w+.217*b,C+.186),D=new K(0,.114,0);o.face(S,A,A.clone().add(D),S.clone().add(D),11478037)}o.box(d(y,w,1.249),.145,.192,.085,k,3681831),u(y-.047,w,1.249,.121,.137,.025,b>0?14956306:16248279)}}for(const y of[-1,1]){const b=y*a;for(let w=0;w<10;w++){const M=s-1+w*2;m(M,M+1.986,y*(g+.49),y*(a+.183),-.12,.158,w%3?16774636:14803667);for(let C=0;C<2;C++){const _=M+C,S=C?3553590:14275518;p([_,y*(g+.478),-.029],[_+.986,y*(g+.478),-.029],[_+.986,y*(g+.478),.153],[_,y*(g+.478),.153],S,1.36,.98)}if(w){const C=M,_=h.length,S=e.course?.box(d(C,b,.158),.17,.166,.92,t.sample(C).heading,"concrete",74,11900);S&&(S.railFace=2),m(C-.083,C+.083,b-.085,b+.085,.158,1.014),qe(r,S,_,h.length),o.active=S,u(C,b,1.046,.202,.064,.21,6906964),u(C,b,.178,.24,.046,.251,6644562),w%2===0&&u(C,b-y*.096,.835,.035,.126,.069,y>0?14300193:15720143)}const k=M+(w?.083:.27),z=M+2-(w===9?.27:.083);o.active=e.course?.panel(d(k,b,.224),d(z,b,.224),.85,52,7300,"steel"),o.active&&(o.active.railFace=3);for(let C=1;C<=6;C++){const _=M+C*.292;u(_,b,.634,.026,.813,.031,i()<.25?7951410:5658951)}for(const C of[.271,.785,1.043])o.beam(d(k,b,C),d(z,b,C),C>1?.132:.071,C>1?.081:.054,C>1?8666413:7623236),o.beam(d(k,b,C+.035),d(z,b,C+.035),.076,.016,10714713);o.active=null}for(const w of[1.32,a-.66]){const M=y*w;o.beam(d(s,M,-.8),d(n,M,-.8),.079,.77,4669494);for(const k of[-.57,-1.16])o.beam(d(s,M,k),d(n,M,k),.34,.086,5983035)}}const x=new bt({map:e.texture("/ground/concrete_layers_diff.webp"),normalMap:e.texture("/ground/concrete_layers_nor_gl.webp",!0),vertexColors:!0,side:at,roughness:.72,envMapIntensity:.35});x.onBeforeCompile=y=>ft(y,e,1.34);const v=new J(dt(h,l,f,c),x);Ie(v,r),v.name="Păltiniș • bridge",v.castShadow=v.receiveShadow=!0,v.layers.enable(mt),e.put(v,172),Zi(e)}function Ji(e,t){const o=new bt({roughness:.27,metalness:.012,vertexColors:!0,side:at,transparent:t,depthWrite:!t,envMapIntensity:.61});return o.forceSinglePass=!0,o.defines={USE_UV:1},o.onBeforeCompile=s=>{ft(s,e,.71),s.uniforms.flowNoise={value:Qe(e)},s.fragmentShader=`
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
      `)},o.customProgramCacheKey=()=>t?"braided falls":"mountain water",o}function Lh(e){const{rows:t,pools:o,project:s}=e.cascade,n=[],a=[],i=[],r=[],h=21;let f=-1;for(const l of t){const{u:d,y:u,v:p,grade:m,time:g,width:x,length:v}=l;if(Math.abs(d)<5.36){f=-1;continue}const y=n.length/3,b=Y(.12,1,m),w=o.reduce((M,k)=>Math.max(M,1-Y(.2,2.18,Math.abs(k.u-d))),0);for(let M=0;M<=h;M++){const k=2*M/h-1,z=1-Math.abs(k),C=N(k*3.1+3.46,v*.57),_=N(k*12.18,v*2.54),S=1-Y(.65,1,Math.abs(k)),A=N(.88*k+1.34,.83*v),D=b*(.27*(A-.5)+.081*Math.sin(.82*v+k)),P=s(d-((C-.45)*.41+.3*(A-.33))*b,p+k*(x+.44)+D,u),j=(C-.38)*.33+(_-.5)*.136-.39*(1-S);n.push(P.x,P.y+j,P.z),a.push(k*2.42+D*.28,g);const T=it(.196+.31*b+.42*C+.92*w+.051*_);if(i.push(b,T,Y(0,.31,z)),M&&f>=0){const L=f+M,F=y+M;r.push(L-1,L,F-1,L,F,F-1)}}f=y}const c=new J(dt(n,r,i,a),Ji(e,!1));c.name="Alpine torrent",c.receiveShadow=!0,c.layers.enable(mt),e.put(c,431)}function Rh(e){const{project:t,profile:o}=e.cascade,s=et(83759),n=[],a=[],i=[],r=[];for(const[f,c]of[[11.75,13.71],[19.64,21.97],[29.99,34.02],[41.81,46.84]]){const l=o(c),d=o(f),u=l.y-d.y,p=Math.sqrt(2*u/9.81);for(let m=0;m<23;m++){const g=.81*(m/11-1)+.079*Math.sin(1.13*m+f)+.038*(s()-.5),x=(s()-.5)*.84,v=.011+.095*s()**1.4,y=.085+1.18*s();for(let b=0;b<=32;b++){const w=b/32,M=4*w*(1-w),k=c-(c-f+y)*w-.14*M*Math.cos(4*m),z=l.v+(d.v-l.v)*w+.22*Math.sin(w*5+m)*M,C=(l.width*(1-w)+d.width*w)*(1+.17*Math.sin(m+w*4)),_=l.y-(u+.17)*w*w+.13,S=n.length/3;for(const A of[-1,0,1]){const D=g*C+x*w+A*v*(1+.9*w+.29*Math.sin(b*2.47+m)),P=t(k+.054*Math.sin(.53*b+m+A),z+D,_);if(n.push(...P),i.push(m*1.71+D*2.58,w*p),a.push(.93,1,(A===0?1:.016)*Y(-.1,.08,w)*(1-Y(.93,1,w))),b&&A>-1){const j=S+A+1;r.push(j-4,j-3,j-1,j-3,j,j-1)}}}}}const h=new J(dt(n,r,a,i),Ji(e,!0));h.name="White water",h.renderOrder=1,e.put(h,325)}function Bh(e){const{pools:t,project:o}=e.cascade,s=et(71048),n=[],a=[],i=[],r=[],h=[];for(const d of t)for(let u=0;u<512;u++){const p=(s()-.5)*d.width*1.64,m=o(d.u-.4*s(),d.v+p,d.y+.13),g=o(d.u-1.6*s(),d.v+p+(s()-.5)*3.9,d.y+.66+3.68*s()).sub(m),x=s(),v=u<41,y=v?.52+.81*s():.009+.044*s()**2,b=v?1.46+.47*s():.42+.69*s(),w=n.length/3;for(const[M,k]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(...m),a.push(M,k),r.push(...g),h.push(x,y,b);i.push(w,w+1,w+2,w,w+2,w+3)}const f=dt(n,i,null,a);f.setAttribute("eject",new wt(r,3)),f.setAttribute("parcel",new wt(h,3)),f.boundingSphere.radius+=6;const c=new At({transparent:!0,depthWrite:!1,uniforms:{clock:e.lampUniforms.rainClock},vertexShader:`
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
    `}),l=new J(f,c);l.name="Spindrift",l.renderOrder=2,e.put(l,154)}function Uh(e){const{project:t,profile:o}=e.cascade,s=et(131),n=bo(e,2),a=bo(e,3);for(const h of[n,a])h.roughness=.45,h.envMapIntensity=.56;const i=[2,3,5,7].map(h=>new ie({...e,cascade:null},$o(e.stones[h]),h===2?n:a,h===2?285:148,115,!0));function r(h,f,c,l){const d=o(h);!l&&d.grade>.85&&(f=Math.sign(f)*Math.max(Math.abs(f),d.width+.46+c*1.09));const u=t(h,d.v+f,d.y);if(e.nearest(u.x,u.z).d<e.track.width*.5+1.4+c*1.35)return;const m=e.ground(u.x,u.z),g=l?Math.max(.15,u.y-m+c*(.21+.53*s())):c*(.53+.67*s());if(l&&g>c*2.35)return;const x=c*(.72+.42*s()),v=Z(l?12635344:14278366,.31+.66*s()),y=c>1.17?0:1+Math.floor(s()*3),b=l?m:m-g*.27;i[y].add(u.x,b,u.z,.63*s()-.29,rt*s(),.81*s()-.42,c,g,x,v)}for(const h of[-1,1]){for(let f=6.9;f<69;f+=.18+s()*1.08){const c=.21+1.99*s()**1.69;r(f,h*(o(f).width+c*.81+.84*s()-.45),c,!1)}for(let f=9;f<67;f+=.92+2.01*s())o(f).grade<.75&&r(f,h*(.06+s()*.94)*o(f).width,.38+.92*s(),!0)}for(const[h,f,c]of[[11.75,2.89,1.14],[11.28,3.21,1.33],[12.15,3.46,1.28],[12.42,3.61,1.66],[12.01,4.52,1.79],[11.94,-3.18,1.13],[12.55,-3.25,1.32],[12.78,-3.78,1.54],[13.46,-3.14,1.23],[13.26,4.05,1.35],[13.96,2.73,1.44]])r(h,f,c,!1);for(const h of i)h.finish()}function Ih(e){const{project:t,frame:o}=e.cascade,s=(n,a,i,r,h,f,c)=>e.details.box(t(n,a,i),r,h,f,o.heading,c);for(const n of[1,-1]){s(n*5.58,0,-.31,1.08,.67,6.17,5328712),s(n*5.63,0,.026,1.09,.135,6.24,9933959),s(n*5.69,0,-1.34,.33,1.89,3.8,1975076);for(const a of[-1,1])s(n*6.02,1.59*a,-1.32,1.32,2.77,.57,6842206),s(n*6.06,1.59*a,.097,1.46,.12,.66,9210238)}}function qh(e){e.stones&&Uh(e),Ih(e),Lh(e),Rh(e),Bh(e)}let en;async function Vh(){return en||(en=Gn(await Ne("/topography/wood.bin","Missing woodland scans"))),en}function Eh(){const t=new Uint8Array(262144),o=et(237);for(let n=0;n<256;n++)for(let a=0;a<256;a++){const i=2*n/256-1,r=2*a/256-1,h=Math.hypot(i,r),f=Math.hypot(i+.096,r-.131)+.046*N(4*i,3*r),c=Math.sin(134*f+Math.sin(17*f+Math.cos(7*f)*.46)),l=h>.92+.045*N(7*i,7*r),d=.79+.32*o()+.21*N(i*28,r*1.3)+.21*N(i*2,r*4)-.19*Math.max(0,c)**3-.084*(Math.cos(14*f)+1),u=f>.2&&Math.sin(Math.atan2(r-.131,i+.096)*8+f*.18)>.999,p=it(d*(u?.53:1)*(l?.38:1),.2,1.3),m=f>.74?1.12:1;t.set([Math.min(255,176*m*p),132*m*p,94*m*p,255],(n+a*256)*4)}const s=new me(t,256,256);return s.colorSpace=Ht,s.generateMipmaps=!0,s.magFilter=Wt,s.minFilter=ge,s.needsUpdate=!0,s}function Nh(e){const t=et(7241),o=new xt({map:e.texture("/ground/fir_tree_01_bark_diff.webp"),side:at}),s=new xt({map:Eh(),side:at});for(const c of[o,s])c.onBeforeCompile=l=>ft(l,e,1.15);const n=new Lo(.955,1,1,13,2,!0),{uv:a}=n.attributes;for(let c=0;c<a.count;c++)a.setY(c,a.getY(c)*3.49);const i={...e,plots:null},r=new ie(i,n,o,117,65,!0),h=new ie(i,new vc(1,13),s,117,65),f=new K;for(const c of e.plots.sites){if(c.kind!=="stack")continue;const{x:l,y:d,z:u,heading:p,u:m,v:g,side:x,s:v}=c,y=Math.sign(x),b=.133+t()*.053,w=Math.floor(3.1+t()*3.32),M=Math.floor(1.37/b),k=3.54+t()*.76;e.course?.box(c,2*M*b,k+.03,.17+w*b*1.67,p,"timber");for(const C of[-1,1]){const _=C*k*.33;e.details.box([l-g*_,d+.059,u+m*_],2*M*b+.28,.164,.142,p,5389871);const S=M*b+.05;for(const A of[-S,S]){const D=new K(l+m*A-g*_,d-.08,u+g*A+m*_),P=D.clone().add(new K(.076*m*Math.sign(A),.81+t()*.37,.076*g*Math.sign(A)));e.details.beam(D,P,.115,.126,7886138)}}const z=[];for(let C=0;C<w;C++){const _=M-C;for(let S=0;S<_;S++){const A=(S-.5*(_-1))*b*1.97,D=k+t()*.32-.11,P=b*(.984+.055*t()),j=(t()-.47)*.34,T=.133+P+C*b*1.67,L=t()*rt;f.set(l+m*A-g*j,d+T,u+g*A+m*j);const F=.81+.96*t()+.13*C;r.add(f.x,f.y,f.z,Math.PI*.5,-p,L,P,D,P,Z(13350291,F));for(const R of[-1,1]){const B=f.x-g*R*D*.5005,U=f.z+m*R*D*.5005,I=b*(R<0?.973:.935),q=(.63+.59*t())*(C===0?.8:1);h.add(B,f.y,U,0,-p+(R<0?Math.PI:0),L,I,I,1,Z(14866118,q)),R>0&&t()<.104&&z.push([B-g*.005,f.y,U+m*.005])}}}for(const C of z)e.details.box(C,.068,.025,.016,p,v%2?9907478:13289120);if(v%3===0)for(let C=0;C<2;C++){const _=(M*b+.37+.28*C)*y,S=l+m*_,A=u+g*_,D=e.ground(S,A)+b*.8;r.add(S,D,A,Math.PI*.5,-p+.065*C,t()*rt,b*.79,3.8,b*.79,Z(15320485));for(const P of[-1,1])h.add(S+P*1.901*Math.sin(-p+.065*C),D,A+P*1.901*Math.cos(-p+.065*C),0,-p+.065*C,0,b*.76,b*.76,1,Z(14796460))}}r.finish(),h.finish()}function Wh(e){const o=[["/ground/tree_stump_01_diff.webp","/ground/tree_stump_01_nor_gl.webp"],["/ground/dead_tree_trunk_02_diff.webp","/ground/dead_tree_trunk_02_nor_gl.webp"]].map(([i,r],h)=>{const f=e.texture(i),c=e.texture(r,!0);f.flipY=c.flipY=!1;const l=new bt({map:f,normalMap:c,vertexColors:!0,normalScale:new pt(.97,.97),roughness:.67,envMapIntensity:.35});l.onBeforeCompile=u=>ft(u,e,.71);const d=$o(e.wood[h]);return new ie(e,d,l,72,48,!0)}),s=et(8141),{track:n}=e,a=[116,344,625,969,1212,1501,1837,2104,2280,2501,2637,2961,3068];for(let i=5;i<n.length;i+=1.75+2.71*s()){const r=a.some(c=>Math.abs(i-c)<31);if(!r&&s()>.44)continue;const h=n.sample(i),f=s()<.5?-1:1;for(let c=0;c<(r?3:1);c++){const l=.59+.71*s(),d=s()<(r?.18:.53),u=n.width*.5+1.91+s()**1.45*12+(d?2.36:0),p=H(h,u*f,0,4*s()-2);if(e.plots.clear(p.x,p.z,d?1.86*l:.41*l)||e.nearest(p.x,p.z).d<n.width*.5+1.25+(d?2.3:.7)*l)continue;const m=e.ground(p.x,p.z),g=d?1:0,x=e.wood[g],v=d?-h.heading+Math.PI*.5+(s()-.5)*1.13:s()*rt,[y,b,w]=x.extent.map(M=>M*l/2e3);o[g].add(p.x,m+(d?.102:.043)*l,p.z,0,v,0,y,b,w,Z(s()<.48?13952435:16379604,.62+.64*s()),1)}}for(const i of o)i.finish()}function Oh(e){Nh(e),e.wood&&Wh(e)}function Gh(e){for(const t of e.control?.bays||[])t.awning&&(t.awning==="double"?(on(e,t,-2.14,-.043,13287843,9848882),on(e,t,1.66,.018,14145222,4214622)):on(e,t,.48,-.115,15131091,6976104))}function on(e,t,o,s,n,a){const i=e.details,r=et(t.s*125+Math.round(100*o)),h=H(t,9.23,0,o);h.y=e.ground(h.x,h.z);const f=t.heading+s,c={...h,heading:f},l=(w,M,k)=>H(c,w,M,k),d=(w,M)=>{const k=l(w,0,M);return k.y=e.ground(k.x,k.z)-.036,k},u=1.49+.12*r(),p=2.24+.084*r(),m=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([w,M])=>l(u*w,p,u*M)),g=l(.058,3.187+.23*r(),-.046),x=8486520;i.active=e.course?.box(h,2*u,2*u,g.y-h.y,f,"sign",38,828);for(const[w,M]of m.entries()){const k=m[(w+1)%4],z=M.clone().lerp(h,.043),C=d((w===0||w===3?-1:1)*u*.956,(w<2?-1:1)*u*.956);i.beam(C,z,.053,.054,x),i.box(C,.145,.154,.145,f,4736065),i.beam(M,k,.054,.084,x),i.beam(M,g,.049,.051,x);const _=M.clone().lerp(C,.238);i.beam(_,M.clone().lerp(k,.154),.037,.041,x),i.beam(_,M.clone().lerp(m[(w+3)%4],.154),.037,.041,x);const S=.873+.098*r(),A=(j,T)=>{const L=j.clone();return L.y-=T,L},D=21;let P;for(let j=0;j<=D;j++){const T=j/D,L=4*T*(1-T),F=L*(.046+.014*Math.sin(37*T+w*7)+.008*Math.sin(115*T)),R=A(M.clone().lerp(k,T),F*.8),B=A(R.clone().lerp(g,.51),.111*L+F),U=A(R,.22+.013*Math.sin(j*1.77)),I=A(U,.064);if(P){const q=Z(n,S+.062*Math.sin(j*2.39));i.face(P.mid,B,g,null,q),i.face(P.hem,R,B,P.mid,q),i.face(P.edge,U,R,P.hem,q.multiplyScalar(.893)),i.face(P.fold,I,U,P.edge,a)}P={hem:R,mid:B,edge:U,fold:I}}i.beam(M,g,.023,.025,a)}i.active=null;const v=d(-.7,0),y=v.y+.835,b=(w,M,k)=>{const z=l(w,0,k);return z.y=y+M,z};i.active=e.course?.box(v,.78,2.1,1.16,f,"wood",27,524),i.box(b(-.7,0,0),.78,.084,2.1,f,7755315);for(const w of[-.84,.84])for(const M of[-1,1])i.beam(d(-.7-M*.32,w),b(-.7+M*.27,0,w),.075,.064,6047796);for(const w of[-.51,.21]){i.box(b(-.73,.135,w),.56,.161,.638,f,6373926);for(const M of[.11,.213])i.box(b(-1.02,M,w),.037,.067,.65,f,11768669);for(let M=0;M<4;M++){const k=w+.147*(M-1.5),z=.125+.092*r();i.box(b(-.794,.214+z*.5,k),.119,z,.118,f,M===1?6829338:10440475),i.box(b(-.794,.219+z,k),.12,.025,.119,f,11965777),i.box(b(-.855,.228+z*.48,k),.008,.063,.078,f,14339227)}}i.box(b(-.59,.281,.781),.156,.473,.155,f,a),i.box(b(-.59,.552,.781),.133,.075,.133,f,12104613),i.active=null}function $h(e){const{track:t}=e;t.layby?t.dress?.(e):(vf(e),t.gallery&&!e.gorge&&Th(e),e.cascade&&qh(e),e.alpine&&Gh(e),e.gorge?(q1(e),G1(e),U1(e),Ar(e),Zi(e)):t.bridge&&Fh(e),t.bridge&&e.forest&&Oh(e),Dh(e),e.steppe&&(R1(e),T1(e),L1(e)))}const tr=[[167,1,3],[544,1,5],[808,-1,3],[1414,1,3],[1812,-1,4],[2191,1,4],[2440,1,3],[2602,1,4,"ivory"],[2880,1,5,"double"],[3111,1,4]],Yh={circunvalar:[[46,1,4],[178,1,3],[352,-1,3],[590,1,4],[826,-1,5],[978,1,3],[1290,-1,3],[1552,1,4],[1830,-1,3],[2061,1,4],[2410,-1,3],[2676,1,4],[2925,-1,4],[3175,1,4],[-109,1,4]],balea:tr.map(([e,t,o])=>[e,t,o]),santa:[[61,1,3],[218,-1,2],[403,-1,3],[678,-1,4],[963,-1,3],[1102,1,4],[1330,-1,3],[1570,-1,2],[1789,1,4],[2006,-1,3],[2288,1,4],[2583,-1,3],[2669,-1,4],[2875,1,4],[3053,1,4],[-109,-1,3]],bicaz:[[129,1,4],[252,-1,3],[561,1,4],[704,1,3],[828,-1,5],[910,1,3],[1117,-1,4],[1323,-1,5],[1571,-1,3],[2007,1,4],[2610,1,3],[2896,1,4]],dobrogea:[[63,-1,4],[223,1,3],[460,-1,2],[591,-1,5],[926,1,5],[1148,1,2],[1336,-1,3],[1501,1,4],[1664,-1,3],[1887,1,4],[2219,1,4],[2372,-1,5],[2746,-1,3],[3221,1,4],[-109,-1,3]],apuseni:[[39,1,3],[148,-1,4],[229,1,3],[445,1,4],[574,-1,4],[765,1,5],[1134,-1,3],[1283,1,3],[1473,-1,4],[1794,1,5],[1922,-1,2],[2139,1,4],[2402,-1,4],[2689,-1,3],[2893,1,4],[3015,1,3],[3169,1,4],[3307,-1,5],[-117,1,3]]};function Xh(e){const t=et(e.length+77),o=[];for(let s=60+80*t();s<e.length-150;s+=190+150*t()){const n=e.notes.find(i=>i.s>s-70&&i.s<s+70),a=n?n.dir==="right"?-1:1:t()<.5?-1:1;o.push([Math.round(n?n.s-6:s),a,3+Math.floor(t()*2.4)])}return[...o,[-109,1,4]]}const Aa=.655,ye=25,Da=12,er=(e,t)=>(e.x-t.x)**2+(e.z-t.z)**2,Hh=[-1,1,ye,-ye,ye-1,ye+1,-ye-1,-ye+1];function Ta(e,t,o,s,n=.47){const a=e.near(t,o);if(!a)return!1;for(const i of a){if(i.y+i.h<s+.076||i.y>s+1.79)continue;const r=t-i.x,h=o-i.z;if(i.radius){if(r*r+h*h<(i.radius+n)**2)return!0}else if(Math.abs(r*i.co+h*i.si)<i.a+n&&Math.abs(h*i.co-r*i.si)<i.b+n)return!0}return!1}function Kh(e,t,o,s){const n=t.ground,a=new Array(ye*Da);for(let i=0;i<ye;i++){const r=(i-12)*Aa,h=e.edge?.(o+r,s)??e.width*.5,f=e.sample(o+r),c=Math.cos(f.heading),l=Math.sin(f.heading);for(let d=0;d<Da;d++){const u=h+2.285+d*Aa;if(1-s*f.curvature*u<.62)continue;const p=f.x+s*c*u,m=f.z+s*l*u,g=n(p,m);if(t.traffic?.(p,m)||!Number.isFinite(g)||g<f.y-1.6||g>f.y+5||Ta(t,p,m,g))continue;const x=(n(p+.216,m)-n(p-.216,m))/.432,v=(n(p,m+.216)-n(p,m-.216))/.432,y=Math.hypot(x,v);if(y>.68)continue;const b=i+ye*d;a[b]={i,j:d,n:b,x:p,y:g,z:m,slope:y,sx:x,sz:v,links:[]}}}for(const i of a)if(i)for(const r of Hh){const h=a[i.n+r];if(!h||Math.abs(h.i-i.i)>1||Math.abs(h.y-i.y)>.414)continue;const f=er(i,h);if(f>1.55||Math.abs(i.y-h.y)>.61*Math.sqrt(f))continue;const c=(i.x+h.x)*.5,l=(i.z+h.z)*.5,d=(i.y+h.y)*.5;Math.abs(n(c,l)-d)>.179||Ta(t,c,l,d,.345)||i.links.push(h.n)}return a}function Zh(e,t){if(t.room!==void 0)return t.room;let o=0;const s=[t],n=new Set([t.n]),a=[0];for(let i=0;i<s.length;i++){const r=s[i],h=r.x-t.x,f=r.z-t.z;if(h*h+f*f>4.67**2){for(let c=0;c<12;c++)Math.abs(h*Math.cos(c*Math.PI/12)+f*Math.sin(c*Math.PI/12))>4.67&&(o|=1<<c);if(o===4095)return t.room=!0}if(!(a[i]>=10))for(const c of r.links)n.has(c)||(n.add(c),s.push(e[c]),a.push(a[i]+1))}return t.room=!1}function Qh(e,t,o,s,n,a,i){const r=Kh(e,t,o,s),h=et(a),f=[],c=r.filter(d=>d&&d.j<=4&&d.slope<.51&&d.links.length>=3&&Math.abs(d.i-12)<10),l=e.sample(o);for(let d=0;d<n;d++){const u=12+(d-(n-1)*.5)*1.76,p=h()*1.97;let m=1/0,g;for(const x of c){const v=(x.i-u)**2+(x.j-p)**2*1.7+x.slope*3.25+h()*.78;v>=m||f.some(y=>er(x,y)<.868**2)||Zh(r,x)&&(g=x,m=v)}if(!g||m>46)break;f.push(g)}return{s:o,side:s,nodes:r,homes:f,seed:a,desk:i,x:l.x,z:l.z,y:l.y,ox:s*Math.cos(l.heading),oz:s*Math.sin(l.heading)}}function Jh(e,t){const o=e.id==="balea"?1:-1,s=[[4.8,1,3,"start"],[14.8,o,3],...Yh[e.id]||(e.andes?Xh(e):[]),[-10,1,4],[e.length+6.6,o,3,"finish"]],n=[],a=[];for(const[i,r,h,f]of s){const c=i<0?e.length+i:i,l=e.length*8147+(c+41)*57+r*26819;let d;for(const p of f?[0,1.6,-1.6]:[0,6,-6,12,-12,21,-21]){const m=Qh(e,t,c+p,r,h,l,f);if((!d||m.homes.length>d.homes.length)&&(d=m),d.homes.length===h)break}if(d.homes.length<(f?1:2))continue;d.ids=[];const u=et(l+27003);for(let p=0;p<d.homes.length;p++){const m=d.homes[p],g=a.length;d.ids.push(g),a.push({id:g,group:n.length,home:m.n,seed:Math.floor(u()*1e8),yaw:Math.atan2(-d.ox,-d.oz)+r*(.4+u()*.44),role:f&&p===0?f:p===1&&u()<.52?"camera":u()<.48?"wave":"watch",step:u(),pace:4.29+1.44*u(),late:.052+.117*u()})}n.push(d)}return{groups:n,people:a}}function t0(e){const t=e.survey&&!e.alpine,o=t?new Ke(e.loader).load(e.steppe?"/env/steppe-sky.webp":"/env/meadow-sky.webp"):e.survey?null:new Ke(e.loader).load("/env/ridges.webp");o&&(o.wrapS=ee,t||(o.colorSpace=Ht));const s=new At({defines:e.survey?{OPEN_SKY:1}:{},uniforms:{landscape:{value:o},capture:{value:0},breeze:e.lampUniforms.rainClock,skyLight:{value:e.scene.environment},skySun:{value:new K(...js(e.track)).normalize()},opening:{value:0},night:{value:e.climate.night?1:0},dusk:{value:e.climate.sunAt&&!e.climate.noon?1:0},overcast:{value:e.climate.overcast||0},azure:{value:(e.climate.azure||0)*(1-(e.climate.overcast||0))},haze:{value:e.scene.fog.color},altitude:{value:e.alpine?.039:.078},climate:{value:e.alpine?.65:e.forest?.84:.08},axis:{value:e.alpine?.19:.25},daylight:{value:e.alpine?0:e.forest?.5:1}},vertexShader:`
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
    `,side:Fn,depthWrite:!1,depthTest:!0,toneMapped:!1});e.survey&&!e.alpine&&(s.defines.PLATEAU=1),e.forest&&!e.track.layby&&(s.defines.FOREST_SUN=1,e.updateSky=()=>{s.uniforms.opening.value=e.climate.opening||0});const n=new J(new ui(1,32,18),s);n.layers.enable(mt),e.captureSky=a=>{s.uniforms.capture.value=a?1:0},n.frustumCulled=!1,n.renderOrder=900,e.group.add(n)}function e0(e,t,o,s,n){const a=Y(.6,6,s+e.track.startAltitude);return s+.09*n+a*(1.71*n+.62*(N(t*.044,o*.053)-.5))}const o0=ri+`
  uniform sampler2D bleached,soilDetail,soilN;
  uniform float seaLevel;
`,s0=`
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
`;function n0(e,t){e.map=t.texture("/ground/withered_grass_diff.webp"),e.normalMap=t.texture("/ground/withered_grass_nor_gl.webp",!0),e.normalScale.set(.66,.66);const o={bleached:{value:t.texture("/ground/grass_ground_diff.webp")},soilDetail:{value:t.texture("/ground/grass_path_3_diff.webp")},soilN:{value:t.texture("/ground/grass_path_3_nor_gl.webp",!0)},heathNoise:{value:Qe(t)},localLand:{value:ii(t)},seaLevel:{value:t.waterLevel}};e.onBeforeCompile=s=>{ft(s,t),Rt(s,t),Object.assign(s.uniforms,o),s.fragmentShader=o0+s.fragmentShader.replace("#include <map_fragment>",s0).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 sampled=mix(texture2D(normalMap,root).xyz,texture2D(soilN,soil).xyz,bare)*2.-1.;
        sampled.xy*=normalScale;
        normal=normalize(tbn*sampled);
      `)},e.customProgramCacheKey=()=>"razim-fields"}const a0=ri+`
  uniform sampler2D debrisMap,mossMap,cragMap,cragN;
  vec3 limestoneAt(sampler2D stone,vec3 p,vec3 blend){
    return texture2D(stone,p.zy).rgb*blend.x+
      texture2D(stone,p.xz).rgb*blend.y+texture2D(stone,p.xy).rgb*blend.z;
  }
`,i0=`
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
`;function r0(e,t){e.map=t.texture("/ground/leafy_grass_diff.webp"),e.normalMap=t.texture("/ground/leaves_forest_ground_nor_gl.webp",!0),e.normalScale.set(.79,.79);const o={debrisMap:{value:t.texture("/ground/leaves_forest_ground_diff.webp")},mossMap:{value:t.texture("/ground/mossy_rock_diff.webp")},cragMap:{value:t.texture("/ground/marble_cliff_06_diff.webp")},cragN:{value:t.texture("/ground/marble_cliff_06_nor_gl.webp",!0)},heathNoise:{value:Qe(t)},localLand:{value:ii(t)}};e.onBeforeCompile=s=>{ft(s,t),Rt(s,t),Object.assign(s.uniforms,o),s.fragmentShader=a0+s.fragmentShader.replace("#include <map_fragment>",i0).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 scan=mix(texture2D(normalMap,root).xyz,limestoneAt(cragN,strataG,blendG),rock)*2.-1.;
        scan.xy*=normalScale;
        normal=normalize(tbn*scan);
      `)}}function c0(e){return{mineral:{value:e.texture("/ground/forest_leaves_02_diff.webp")},mineralN:{value:e.texture("/ground/forest_leaves_02_nor_gl.webp",!0)},loam:{value:Qe(e)}}}function l0(e,t){Object.assign(e.uniforms,t),e.fragmentShader=`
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
    `)}const ja={pos:3,col:3,uv:2,norm:3,yard:4};function f0(e,t,o){if(e===t)return o;const s=e.pos.length/3;for(const n in ja){const a=t[n],i=e[n];if(!a?.length)continue;const r=ja[n],h=o*r;for(let f=0;f<r;f++)i.push(a[h+f])}return s}function Fa(e,t,o,s,n,a,i,r){if(!n&&!i){e.push(t,o,s);return}const h=n?a*n.ratio:0,f=n?n.ids[h+1]:o;if(i){const{ratio:c,ids:l}=i;for(let d=r*c;d<(r+1)*c;d++)e.push(f,l[d+1],l[d])}else e.push(f,s,t);if(n)for(let c=h+1;c<h+n.ratio;c++)e.push(n.ids[c],n.ids[c+1],s)}function or(e,t){for(const{i:o,j:s,n,base:a,batch:i}of e.values()){let f=function(p,m){const g=e.get(t(o+p,s+m));if(!g||g.n<=n)return;const x=g.n,v=x/n,y=p+m<0,b=p<0?x:m<0?x*(x+1):0,w=p?x+1:1,M=[];for(let k=0;k<=x;k++){const z=y?k:x-k;k%v===0?M.push(a+(p>0?n:m>0?n*r:0)+z/v*(p?r:1)):M.push(f0(i,g.batch,g.base+b+z*w))}return{ids:M,ratio:v}};const r=n+1,{idx:h}=i,c=f(-1,0),l=f(0,-1),d=f(1,0),u=f(0,1);for(let p=0;p<n;p++)for(let m=0;m<n;m++){const g=a+m+p*r,x=g+r;Fa(h,g,x,g+1,m===0&&c,p,p===0&&l,m),Fa(h,x+1,g+1,x,m===n-1&&d,n-p-1,p===n-1&&u,n-m-1)}}}function h0(e){const t=e.width*.5,o=e.id==="balea",s=e.id==="santa",n=e.sample(0),a=e.sample(e.length),i=o?tr.map(([l,d,,u],p)=>({...e.sample(l),s:l,side:d,awning:u,reach:7.85+.48*Math.cos(p*23),span:7.84+Math.sin(p*37)})):[];function r(l){for(const d of i)if(l.lateral*d.side>0&&Math.abs(l.s-d.s)<26)return d}function h(l,d){for(const u of i)if(Math.abs(l-u.x)<42&&Math.abs(d-u.z)<42)return!0;return Math.abs(l-n.x)<55&&Math.abs(d-n.z)<55||Math.abs(l-a.x)<55&&Math.abs(d-a.z)<55}function f(l){const d=r(l);if(d)return Math.max(l.d-t-d.reach,Math.abs(l.s-d.s)-d.span);const u=l.s>e.length*.5,p=l.s-(u?e.length:0),m=l.lateral>0,g=m?s?6.27:6.74:o?3.11:s?4.8:5.86,x=u?18:m?23:19,v=u?29:m?23:24;return Math.max(l.d-t-g,-p-x,p-v)}function c(l,d,u,p){if(!h(l,d))return u;const m=p(l,d),g=m.d-t;if(g<.72)return u;const x=Y(.72,1.56,g)*(1-Y(.03,o?7:4,f(m))),v=r(m);if(v){const y=Math.max(0,g-1.6),b=m.y-.096+.236*y+.115*Math.sin(m.s*.61+g*.72),w=v.awning?Y(1.75,4.1,g)*(1-Y(5.48,7.23,Math.abs(m.s-v.s))):0;return tt(u,tt(b,v.y+.47+.024*y,w),x)}return tt(u,m.y-.099+.008*g,x)}return{nearby:h,extent:f,grade:c,bays:i}}const ut=48,Ct=(e,t)=>e*32768+t;function d0(e){const{track:t,alpine:o,forest:s,survey:n}=e,a=[],i=new Map,r=new Map,h=t.circuit?0:t.layby?100:gs+26;for(let v=-h;v<t.length+h+12;v+=4)a.push(t.sample(v));const f=t.width*.5,c=s&&t.bridge?kc(t):null,l=t.id==="apuseni"&&!t.layby;function d(v,y){const b=Ct(v,y);let w=r.get(b);if(w)return w;const M=v*ut,k=y*ut;let z=1/0,C=0,_=0,S=0,A=0;for(let D=0;D<a.length;D+=3){const P=a[D],j=P.x-M,T=P.z-k,L=j*j+T*T;z=Math.min(z,L);const F=1/(L+2500),R=F*F;C+=P.x*R,_+=P.y*R,S+=P.z*R,A+=R}return w={x:C/A,y:_/A,z:S/A,d:Math.sqrt(z)},r.set(b,w),w}function u(v,y){const b=Ct(v,y);if(i.has(b))return i.get(b);const w=(v+.5)*16,M=(y+.5)*16,k=[];let z=1/0;for(let _=0;_<a.length;_++){const S=a[_],A=(S.x-w)**2+(S.z-M)**2;A<z&&(z=A)}const C=(Math.sqrt(z)+(o?57:28))**2;for(let _=0;_<a.length-1;_++){const S=a[_];(S.x-w)**2+(S.z-M)**2<C&&k.push(_)}return i.set(b,k),k}function p(v,y){let b=1/0,w=0,M=0;for(const D of u(Math.floor(v/16),Math.floor(y/16))){const P=a[D],j=a[D+1],T=j.x-P.x,L=j.z-P.z,F=it(((v-P.x)*T+(y-P.z)*L)/(T*T+L*L||1)),R=(v-P.x-F*T)**2+(y-P.z-F*L)**2;R<b&&(b=R,M=D,w=F)}const k=a[M],z=a[M+1],C=v-tt(k.x,z.x,w),_=y-tt(k.z,z.z,w),S=Math.sqrt(b),A=C*(k.z-z.z)+_*(z.x-k.x)<0?-S:S;return{d:S,dx:C,dz:_,lateral:A,y:tt(k.y,z.y,w)+tt(k.bank||0,z.bank||0,w)*A,s:-h+(M+w)*4}}function m(v,y){if(!o){const A=N(v*.016+.46*y*.01,y*.012)-.5;return e.steppe?e0(e,v,y,n(v,y),A):n(v,y)+3.6*A+1.6*(N(v*.044,y*.053)-.5)}if(n.incise)return n(v,y)+n.incise(v,y);const b=v+32*N(v*.004,y*.003),w=N(b*.009+y*.007,y*.024),M=1-2*Math.abs(w-.48),k=N(v*.015-y*.012,y*.014),z=N(v*.065,y*.065),C=n(v,y),_=Y(40,460,C),S=1-Math.abs(2*N(b*.022-y*.015,y*.013+7)-1);return C+(M-.59)*(9+31*_)+(k-.5)*(7+12*_)+(z-.5)*(3.2+6*_)+(S-.59)*_*32}function g(v,y,b){const w=b+31,M=w*w;let k=0,z=0;for(const C of u(Math.floor(v/16),Math.floor(y/16))){const _=a[C],S=v-_.x,A=y-_.z,D=S*S+A*A;if(D>=M)continue;const P=1-D/M,j=P*P*P/((D+55)*(D+55)),T=.72*S-.284*A;k+=j*(_.y+T),z+=j}return k/z}function x(v,y){if(n&&e.farFromRoad(v,y))return m(v,y);const b=Math.floor(v/ut),w=Math.floor(y/ut),M=v/ut-b,k=y/ut-w,z=d(b,w),C=d(b+1,w),_=d(b,w+1),S=d(b+1,w+1),A=tt(tt(z.d,C.d,M),tt(_.d,S.d,M),k),D=A<100?p(v,y):null,P=D?D.d:A,j=P-f,T=tt(tt(z.y,C.y,M),tt(_.y,S.y,M),k),L=v-tt(tt(z.x,C.x,M),tt(_.x,S.x,M),k),F=N(.117*v,.117*y)-.5,R=N(.031*v+22,.031*y)-.5,B=N(.008*v+51,.008*y)-.5,U=N(.002*v,.002*y)-.5;let I=T;if(o){if(I+=Math.max(-205,Math.min(245,.66*L)),I+=(U*134+B*87+R*21+F*4)*Y(4,170,P),I+=Math.abs(L)*.16*Y(95,480,Math.abs(L)),n){const V=m(v,y),G=tt(tt(z.z,C.z,M),tt(_.z,S.z,M),k),X=T-n(v-L,G),O=V+X*(1-Y(88,341,P));if(I=tt(I,O,Y(24,128,P)),D&&P<77&&j>1.92){const $=g(v,y,P),Q=1-Math.abs(2*N(.089*v-.11*y,.077*y+.014*v)-1),ot=F*2.83+(Q-.57)*1.32+R*6.6+B*8.46,st=$+ot*Y(4,26,P);I=tt(st,I,Y(14,77,P))}}}else if(n){const V=T+(U*23+B*26+R*6.4+F*.95)*Y(4,67,P);if(I=e.steppe?tt(T+.18*(V-T),m(v,y),Y(14,101,P)):tt(V,m(v,y),Y(18,114,P)),l&&L<0&&P<97){const G=Cn(y)*Y(0,14,-L)*(1-Y(53,97,P)),X=(.18+.09*B+.055*R)*Math.max(0,P-f-2);I=tt(I,Math.min(I,T-X+1.86*R),G)}}else I+=(U*63+B*(s?48:32)+R*(s?12:5)+F*(s?2.8:.65))*Y(2,115,P),I+=Y(70,530,P)*(s?105:65),c&&(I=c(v,y,I));if(D&&e.gorge)return Sc(D,I,j,F,R,B);if(!D||j>=49)return I;const q=Math.max(0,j-(o?2.02:e.creek?1.83:1.55)),W=it((D.dx-D.dz*.46)/Math.max(.5,P)*1.45,-1,1);let E=D.y-.095;if(o){const V=W*(W>0?1.02:.78)+.07;if(E+=q*V+Y(0,7,q)*(1.7*F+R*3.6+B*4.8),t.gallery&&D.lateral>0){const[G,X]=t.gallery,O=Y(-6,-1,Math.min(D.s-G,X-D.s));if(O>0){const $=Y(7.21,10.22,P),Q=Math.max(E,D.y+5.73+1.23*F+R);E=tt(E,tt(D.y-.23,Q,$),O*(1-Y(11,16,P)))}}if(n){const G=tt(E,I,Y(3.13,13.2,j));if(!n.incise||q<.11)return G;const X=G-.26*v+.11*y,O=.73*y+.46*v,$=N(X*.46+B,O*.229+R),Q=N(X*.18+.59*$,O*.62+.48*R),ot=N(X*1.14+.27*Q,O*1.47+.86*$),st=($-.48)*1.26+(Q-.5)*.81+(ot-.53)*.48,nt=1-Math.abs(2*$-1),lt=Y(.6,.81,nt)-.26,Mt=.61+.46*W,gt=Y(.18,3.8,q)*(1-Y(21,46,q)),_t=1.16+.84*N(v*.046,y*.038),zt=st+.71*lt+.52*(Y(.44,.55,Q)-.5);return G+zt*gt*Mt*_t}}else if(s){if(E+=q*(.15+.68*R+.72*B)+Y(0,3,q)*(.72*F+R*1.6)-.18*Y(.1,1,q),e.creek){const V=_c(D.s,D.lateral,q);E+=V*(.9+.34*R)+.37*Y(.1,1.3,V)*F;const G=Y(12,48,j);return tt(E,I,G)}}else E+=q*(.02+.14*B+.1*R)+Y(0,3,q)*(.16*F+.46*R)-.24*Y(.1,1,q),l&&D.lateral<0&&(E-=q*.19*Cn(y));return tt(E,I,Y(o?8:6,49,j))}return{elevation:x,nearest:p,coarse:d}}function sr(e,t){const o=new Map,s=new Ke(e.loader);t.addEventListener("dispose",()=>{for(const n of o.values())n.dispose();o.clear()}),e.texture=(n,a=!1)=>{if(o.has(n))return o.get(n);const i=globalThis.document?.createElementNS?s.load(n):new zc;return a||(i.colorSpace=Ht),i.wrapS=i.wrapT=ee,i.anisotropy=4,o.set(n,i),i}}function u0(e){const t=new xt({vertexColors:!0});if(sr(e,t),e.gorge)return r0(t,e),t;if(e.steppe)return n0(t,e),t;if(e.survey&&!e.alpine)return Dr(t,e),t;const o=e.forest?e.texture("/ground/mossy_rock_diff.webp"):e.texture("/ground/cliff_side_diff.webp"),s=e.forest?e.texture("/ground/mossy_rock_nor_gl.webp",!0):e.texture("/ground/cliff_side_nor_gl.webp",!0),n=e.forest?null:e.texture("/ground/aerial_grass_rock_diff.webp"),a=e.forest?c0(e):null,i=e.survey?Tr(e):null;return t.map=e.forest?e.texture("/ground/leaves_forest_ground_diff.webp"):e.alpine?n:e.texture("/ground/grass_ground_diff.webp"),t.normalMap=e.forest?e.texture("/ground/leaves_forest_ground_nor_gl.webp",!0):e.alpine?e.texture("/ground/aerial_grass_rock_nor_gl.webp",!0):e.texture("/ground/grass_ground_nor_gl.webp",!0),t.normalScale.setScalar(.81),t.onBeforeCompile=r=>{if(ft(r,e),Rt(r,e),Object.assign(r.uniforms,{bedrock:{value:o},bedrockNormal:{value:s},meadow:{value:n},tintGround:{value:e.forest?new K(.69,.75,.66):e.alpine?new K(1.13,1.31,1.35):new K(1.23,1.56,1.24)}}),i)return jr(r,e,i);if(a)return l0(r,a);r.fragmentShader=`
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
    `)},t.customProgramCacheKey=()=>e.survey?"carpathian-hills":e.forest?"mossy-cut":"lowland",t}function p0(e,t,o){if(e.track.layby)return;const s=new xt({vertexColors:!0}),n=new Map,a=new Map,i=new ht(e.gorge?4279340:e.forest?4077606:e.alpine?6315573:8747580),r=new ht(e.alpine?6448488:5460038),h=new ht,f=c=>Math.max(1,c.n/4);for(const c of t.values()){const{i:l,j:d,h:u,n:p}=c;if(!e.survey&&p<=2)continue;const m=f(c),g=ut/m,x=p/m,v=Ct(Math.floor(l/16),Math.floor(d/16));n.has(v)||n.set(v,{pos:[],idx:[],col:[],norm:[]});const y=n.get(v),{pos:b,col:w,norm:M}=y,k=b.length/3,z=o.get(Ct(l,d)),C=z.batch.norm;a.set(Ct(l,d),{i:l,j:d,base:k,batch:y,n:m});for(let _=0;_<=m;_++)for(let S=0;S<=m;S++){const A=l*ut+S*g,D=d*ut+_*g,P=(S+_*(p+1))*x;let j=u[P];if((!S||S===m)!=(!_||_===m)){const F=!S||S===m,R=t.get(Ct(l+(F?S?1:-1:0),d+(F?0:_?1:-1)));if(R&&f(R)<m){const B=m/f(R),U=(F?_:S)%B,I=x*(F?p+1:1);j=tt(u[P-U*I],u[P+(B-U)*I],U/B)}}const T=(z.base+P)*3;M.push(C[T],C[T+1],C[T+2]);const L=Math.hypot(C[T],C[T+2])/C[T+1];h.copy(i).lerp(r,Y(.3,.96,L)),h.multiplyScalar(.63+.43*N(A*.047,D*.047)),b.push(A,j-.07,D),w.push(h.r,h.g,h.b)}}or(a,Ct);for(const{pos:c,idx:l,col:d,norm:u}of n.values()){const p=new J(dt(c,l,d,null,u),s);p.name="Slope reflection",p.layers.set(mt),e.put(p,e.survey?4600:245,!0)}}function m0(e){const{track:t,alpine:o,forest:s}=e;e.gorge=t.id==="bicaz",e.steppe=t.id==="dobrogea",e.steppe&&(e.waterLevel=.91-t.startAltitude);const n=d0(e),a=new Map,i=new Map;if(e.andes&&e.survey)return sr(e,e.trackTextures=new bc),Bf(e,n.nearest);const r=t.layby?null:h0(t);r&&(e.control=r,r.clear=(S,A,D=0)=>r.nearby(S,A)&&r.extent(n.nearest(S,A))<D);const h=t.id==="apuseni"&&!t.layby;(s||e.gorge)&&t.bridge&&(e.creek=yc(t),s&&(e.plots=wc(t)));const{creek:f}=e,c=new Set,l=new Set,d=new Set;function u(S,A,D){for(let P=Math.floor((A.x-D)/ut);P<=Math.floor((A.x+D)/ut);P++)for(let j=Math.floor((A.z-D)/ut);j<=Math.floor((A.z+D)/ut);j++)S.add(Ct(P,j))}for(const S of e.plots?.sites||[])u(l,S,S.kind==="stack"?7:12);if(r)for(const S of[0,t.length])u(l,t.sample(S),26);for(const S of r?.bays||[])u(l,S,19);if(t.falls){e.cascade=Mc(t);for(let S=0;S<e.cascade.rows.length;S+=13)u(d,e.cascade.rows[S].center,5)}e.farFromRoad=()=>!1;const p=h?e.hamlet=rh(t,n.elevation):null;if(p)for(const S of p.sites)u(l,S,12),S.present&&u(l,S.entry,9);if(f)for(const S of f.rows)u(c,S,25),u(l,S,6.6);function m(S,A){let D=n.elevation(S,A);if(r&&(D=r.grade(S,A,D,n.nearest)),e.cascade)return e.cascade.carve(S,A,D);if(p&&p.near(S,A))return p.height(S,A,D,n.nearest(S,A));if(!f)return D;const P=c.has(Ct(Math.floor(S/ut),Math.floor(A/ut)));if(!P&&!e.plots?.clear(S,A,5))return D;const j=n.nearest(S,A);return e.plots&&(D=e.plots.height(S,A,D,j)),P?f.channel(S,A,D,j):D}const g=e.survey?3590:o?1110:s?385:785,x=u0(e),v=t.sample(0);let y=v.x,b=v.x,w=v.z,M=v.z;const k=t.layby?80:gs+6;for(let S=-k;S<t.length+k+20;S+=12){const A=t.sample(S);y=Math.min(y,A.x),b=Math.max(b,A.x),w=Math.min(w,A.z),M=Math.max(M,A.z)}const z=(S,A)=>Math.max(y-S,S-b,w-A,A-M);e.farFromRoad=(S,A)=>z(S,A)>342;for(let S=Math.floor((y-g)/ut);S<(b+g)/ut;S++)for(let A=Math.floor((w-g)/ut);A<(M+g)/ut;A++){const D=z((S+.5)*ut,(A+.5)*ut),P=e.survey&&D>370?D:n.coarse(S+.5,A+.5).d;if(P>g)continue;const j=o&&e.survey?.incise,T=d.has(Ct(S,A))?128:l.has(Ct(S,A))||j&&P<27?64:P<48?32:P<86?16:P<(j?612:164)?8:P<(j?1675:e.survey?615:327)?4:P<(j?2580:2070)?2:1;a.set(Ct(S,A),{i:S,j:A,n:T,step:ut/T,h:new Float32Array((T+1)*(T+1))})}for(const S of a.values()){const{i:A,j:D,n:P,step:j,h:T}=S;for(let L=0;L<=P;L++)for(let F=0;F<=P;F++)T[F+L*(P+1)]=m(A*ut+F*j,D*ut+L*j)}function C(S,A){const D=Math.floor(S/ut),P=Math.floor(A/ut),j=a.get(Ct(D,P));if(!j)return m(S,A);const{h:T,n:L,step:F}=j,R=(S-D*ut)/F,B=(A-P*ut)/F,U=Math.min(L-1,Math.floor(R)),I=Math.min(L-1,Math.floor(B)),q=R-U,W=B-I,E=U+(L+1)*I;return q+W<=1?T[E]*(1-q-W)+T[E+1]*q+T[E+L+1]*W:T[E+L+2]*(q+W-1)+T[E+1]*(1-W)+T[E+L+1]*(1-q)}for(const S of a.values()){const{i:A,j:D,n:P,h:j}=S;for(const[T,L]of[[-1,0],[1,0],[0,-1],[0,1]]){const F=a.get(Ct(A+T,D+L));if(!F||F.n>=P)continue;const R=P/F.n,B=(T===1?P:0)+(L===1?P*(P+1):0),U=T?P+1:1;for(let I=1;I<P;I++)if(I%R){const q=B+U*(I-I%R);j[B+U*I]=tt(j[q],j[q+U*R],I%R/R)}}}const _=new Map;for(const S of a.values()){const{i:A,j:D,n:P,step:j,h:T}=S,L=P===1?22:P===2?12:P>=64?2:5,F=Ct(Math.floor(A/L),Math.floor(D/L))+L*1e8;i.has(F)||i.set(F,{pos:[],idx:[],col:[],uv:[],norm:[],yard:[]});const R=i.get(F),{pos:B,col:U,uv:I,norm:q,yard:W}=R,E=B.length/3;_.set(Ct(A,D),{i:A,j:D,n:P,base:E,batch:R});for(let V=0;V<=P;V++)for(let G=0;G<=P;G++){const X=G+(P+1)*V,O=A*ut+G*j,$=D*ut+V*j,Q=G===0?-1:G===P?1:0,ot=V===0?-1:V===P?1:0;let st=j;Q&&(st=Math.min(st,a.get(Ct(A+Q,D))?.step??st)),ot&&(st=Math.min(st,a.get(Ct(A,D+ot))?.step??st)),Q&&ot&&(st=Math.min(st,a.get(Ct(A+Q,D+ot))?.step??st));const nt=Q||ot,lt=nt?C(O-st,$):T[X-1],Mt=nt?C(O+st,$):T[X+1],gt=nt?C(O,$-st):T[X-P-1],_t=nt?C(O,$+st):T[X+P+1],zt=(Mt-lt)/(2*st),kt=(_t-gt)/(2*st),vt=Math.sqrt(zt*zt+kt*kt),oe=1/Math.sqrt(1+vt*vt);q.push(-zt*oe,oe,-kt*oe);let Ut=N(O*.033,$*.033);if(e.cascade){const Ft=e.cascade.relative(O,$);if(Ft){const Mo=1-Y(Ft.width+.42,Ft.width+3.46,Math.abs(Ft.cross)),Yn=Y(5.05,6.45,Math.abs(Ft.u))*Y(-45,-31,Ft.u)*(1-Y(63,80,Ft.u));Ut-=1.88*Mo*Yn}}e.steppe?Ut=st<=6?Math.min(14,n.nearest(O,$).d):14:!s&&!o&&!e.gorge&&(Ut=.2*Ut+.8*N(Math.floor((O+.4*$)/27),Math.floor(($-.4*O)/73)));const xe=e.survey?vt:Y(o?.47:.38,o?1.07:.95,vt+.45*(N(.13*O,.13*$)-.5));let yt=(.79+.41*N(O*.11,$*.11))*(.82+.37*N(O*.011,$*.011));if((o||e.gorge)&&st<3&&vt>.26){const Ft=T[X]*4-lt-Mt-gt-_t;yt*=it(1+.25*Ft/st,.46,1.21)}const It=s?2.45:o?7.3:5.7;I.push((O+T[X]*.43)/It,(-$+T[X]*.24)/It),B.push(O,T[X],$),U.push(xe,Ut,yt),p&&e.survey&&(p.near(O,$)?W.push(...p.features(O,$)):W.push(4,0,0,1))}}or(_,Ct);for(const S of i.values()){const A=dt(S.pos,S.idx,S.col,S.uv,S.norm);S.yard.length&&A.setAttribute("yard",new wt(S.yard,4));const D=new J(A,x);D.receiveShadow=!0,e.put(D,e.survey?5e3:g,!0)}e.ground=C,e.nearest=n.nearest,p0(e,a,_)}const Ae=1024,_s=Ae-1,Cs=10,g0=()=>({s:0,x:0,scrub:0,liquid:0,at:0,defined:!1});class $n{constructor(){const t=this.data=new Float32Array(Ae*16);this.rows=new Int32Array(Ae),this.map=new me(t,Ae,4,hi,fs),this.map.wrapS=ee,this.map.minFilter=this.map.magFilter=vn,this.window=new pt,this.uniforms={tyrePaths:{value:this.map},trackWindow:{value:this.window}},this.previous=Array.from({length:4},g0),this.clear()}twin(){const t=new $n;return t.uniforms=this.uniforms,t}show(){this.uniforms.tyrePaths.value=this.map,this.uniforms.trackWindow.value=this.window}clear(){this.center=null,this.lastTime=-1,this.data.fill(-1),this.rows.fill(-1e5);for(const t of this.previous)t.defined=!1;this.map.needsUpdate=!0}invalidate(t){const o=t&_s;if(this.rows[o]!==t){this.rows[o]=t;for(let s=0;s<4;s++){const n=(o+s*Ae)*4;this.data[n+1]=-1}}}update(t,o,s=0){if(!o.tyres)return;const n=o.time,a=Math.round(t*Cs);if((n<this.lastTime||Math.abs(a-(this.center??a))>Ae/2)&&this.clear(),this.window.set(t,n),n===this.lastTime&&a===this.center)return;const i=o.tyres===this.contacts||o.penalty!==void 0&&o.penalty===this.penalty;if(this.penalty=o.penalty,this.contacts=o.tyres,this.center!==null){const h=Math.sign(a-this.center);for(let f=this.center;f!==a;f+=h)this.invalidate(f+h*(Ae/2))}const r=this.data;for(let h=0;h<4;h++){const f=o.tyres[h],c=this.previous[h],l=f.station==null?null:f.station-s;if(l==null||!Number.isFinite(f.across))continue;const d=f.across,u=l*Cs,p=u-c.s,m=Math.abs((f.vx??0)-f.speed)+Math.abs(f.vy??0)*.72,g=ct((f.normal-.091)*1.46,0,1),x=ze.smoothstep(m,.88,7.1),v=g*(x*(1-f.loose*.57)+f.loose*(.51+.26*f.wet)),y=g*(.38*f.wet+.62*f.water)*ct((o.speed-3)/46,0,1);if(i&&c.defined&&Math.abs(p)<115&&n-c.at<.29&&Math.abs(p)>1e-4){const w=Math.sign(p),M=w>0?Math.floor(c.s)+1:Math.ceil(c.s)-1;for(let k=M;w*(u-k)>=0;k+=w){this.invalidate(k);const z=((k&_s)+h*Ae)*4,C=ct((k-c.s)/p,0,1),_=fe(c.x,d,C),S=r[z+1]>=0&&Math.abs(r[z]-_)<.04?r[z+2]:0;r[z]=_,r[z+1]=fe(c.at,n,C),r[z+2]=Math.max(S,fe(c.scrub,v,C)),r[z+3]=fe(c.liquid,y,C)}}c.s=u,c.x=d,c.scrub=v,c.liquid=y,c.at=n,c.defined=!0}this.lastTime=n,this.center=a,this.map.needsUpdate=!0}dispose(){this.map.dispose()}}const x0=`
  uniform highp sampler2D tyrePaths;
  uniform vec2 trackWindow;
  vec3 readPath(vec2 at,float width){
    float along=at.y*${Cs}.;
    float weight=1.-smoothstep(27.,48.,abs(at.y-trackWindow.x));
    vec3 strongest=vec3(0.);
    if(weight<=.001)return strongest;
    int base=int(floor(along));
    float phase=fract(along);
    for(int i=0;i<4;i++){
      vec4 a=texelFetch(tyrePaths,ivec2(base & ${_s},i),0);
      vec4 b=texelFetch(tyrePaths,ivec2((base+1) & ${_s},i),0);
      if(min(a.y,b.y)<0.||abs(a.x-b.x)>.46||abs(a.y-b.y)>.41)continue;
      vec4 tap=mix(a,b,phase);
      float age=max(0.,trackWindow.y-tap.y);
      float sx=(a.x-b.x)*${Cs}.;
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
`,v0={asphalt:["/road/asphalt_02_diff.webp","/road/asphalt_02_nor_gl.webp","/road/road_damaged_2_diff.webp","/road/road_damaged_2_nor_gl.webp","/road/worn_asphalt_diff.webp","/road/worn_asphalt_nor_gl.webp"],mixed:["/road/asphalt_02_diff.webp","/road/asphalt_02_nor_gl.webp","/road/rocky_trail_diff.webp","/road/rocky_trail_nor_gl.webp","/road/leaf_scattered_gravel_diff.webp","/road/leaf_scattered_gravel_nor_gl.webp"],gravel:["/road/brown_mud_rocks_01_diff.webp","/road/brown_mud_rocks_01_nor_gl.webp","/road/rocky_trail_diff.webp","/road/rocky_trail_nor_gl.webp","/road/leaf_scattered_gravel_diff.webp","/road/leaf_scattered_gravel_nor_gl.webp","/road/mud_forest_diff.webp","/road/mud_forest_nor_gl.webp"]};function b0(){const t=new Uint8Array(1048576),o=et(1312);for(let n=0;n<512;n++)for(let a=0;a<512;a++){const i=4*(a+n*512),r=a/512,h=n/512;let f=0,c=.49;for(let l=4;l<=256;l*=2,c*=.52)f+=N(r*l,h*l,l-1)*c;t[i]=255*f,t[i+1]=255*N(r*8,h*8,7),t[i+2]=255*N(r*32,h*32,31),t[i+3]=255*o()}const s=new me(t,512,512);return s.wrapS=s.wrapT=ee,s.minFilter=ge,s.magFilter=Wt,s.generateMipmaps=!0,s.needsUpdate=!0,s}const y0=`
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
`,w0=`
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
        if(HILL_PAVED)laid*=vec3(1.05,.985,.88);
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
`,M0=`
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
`,k0=`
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
`;function z0(e,t){const o=new Ke(e.loader),s=v0[e.andes&&e.track.surface!=="asphalt"?"mixed":e.track.surface].map((l,d)=>{const u=o.load(l);return u.wrapS=u.wrapT=ee,u.anisotropy=d<2?8:4,d%2===0&&(u.colorSpace=Ht),u}),n=b0();let a;if(t&&!e.track.layby){const{bytes:l,width:d,height:u}=Ac(e.track);a=new me(l,d,u,Bn),a.minFilter=a.magFilter=Wt,a.needsUpdate=!0}const i=e.paths=e.track.layby?null:new $n,r=new bt({map:s[0],normalMap:s[1],vertexColors:!0,normalScale:new pt().setScalar(e.forest?.74:.82),roughness:e.forest?.91:.84,metalness:0});r.defines={...r.defines},t&&(r.defines.RAIN=1),e.gravel&&(r.defines.GRAVEL=1),e.steppe&&(r.defines.LOESS=1),e.track.layby&&(r.defines.UNMARKED=1),e.alpine&&(r.defines.CENTRE_LINE=1),e.gorge&&(r.defines.TUNNEL=1),e.andes&&(r.defines.ANDES=1);const h=e.andes?e.trackMaterials.loose():[],f=e.andes?e.trackMaterials.paved():[];f.length&&(r.defines.PAVED=f.map(l=>"slice=="+l.toFixed(1)).join("||"));const c=e.andes?e.trackMaterials.hillPaved():[];return c.length&&(r.defines.HILL_PAVED=c.map(l=>"slice=="+l.toFixed(1)).join("||")),h.length&&(r.defines.LOOSE=h.map(l=>"slice=="+l.toFixed(1)).join("||")),r.onBeforeCompile=l=>{Rt(l,e,.76),i&&Object.assign(l.uniforms,i.uniforms),Object.assign(l.uniforms,e.lampUniforms,{weatherWetness:{value:e.climate.wetness},bridgeSpan:{value:new pt(...e.track.bridge||[1e5,-1e5])},silt:{value:s[6]},siltN:{value:s[7]},gallerySpan:{value:new pt(...e.track.gallery||[1e5,-1e5])},repairs:{value:s[2]},repairNormals:{value:s[3]},debris:{value:s[4]},debrisNormals:{value:s[5]},weather:{value:n},halfWidth:{value:e.andes?60:e.track.width*.5}}),t&&(Object.assign(l.uniforms,t.uniforms),l.vertexShader=`varying vec2 roadGrade;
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
 vPave=pave;`)),a&&(l.uniforms.ponds={value:a}),l.fragmentShader=Dc(e)+y0+(a?Tc:"")+(i?x0:"")+l.fragmentShader.replace("#include <map_fragment>",w0).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=mix(roughness+.13*(fine.b-.5),.29+.17*fine.r,wet);
        #ifdef GRAVEL
          roughnessFactor+=.22*(1.-rut*.52);
          roughnessFactor=mix(roughnessFactor,.24,joint);
        #endif
        roughnessFactor=clamp(mix(roughnessFactor,.093+.048*fine.r,water)+.1*paint,.085,1.);
      `).replace("#include <normal_fragment_maps>",M0).replace("#include <opaque_fragment>",k0+`
#include <opaque_fragment>`)},r.addEventListener("dispose",()=>{i?.dispose(),a?.dispose();for(const l of s.slice(2))l.dispose();n.dispose()}),r}function nr(e,t,o,s,n){const{bowl:a,rim:i,depth:r,lip:h}=Lc(e,t,o,n),f=s-r+h,c=a>0?Y(-.002,.005,e.level-f):0;return{y:a>0?Math.max(f,Math.min(s,e.level)):f,bowl:a,rim:i,pool:c}}function La(e,t,o,s,n,a){const i=e.slice();for(const r of t)for(let h=-14;h<=14;h++){const f=r[o]+h*r[s]*.12;f>n+.003&&f<a-.003&&!e.some(c=>Math.abs(c-f)<.002)&&i.push(f)}return i.sort((r,h)=>r-h),i.filter((r,h)=>!h||r-i[h-1]>.002)}function S0(e,t,o,s){const n=s-t.length;let a=0,i=0;for(;a+1<t.length||i+1<o.length;)i+1===o.length||a+1<t.length&&t[a]+t[a+1]<=o[i]+o[i+1]?(e.push(n+a,n+a+1,s+i),a++):(e.push(s+i,n+a,s+i+1),i++)}function _0(e,t,o){const{track:s,gravel:n}=e,a=et(Math.round(1024*o.s)),i=s.width*.5;function r(f,c){const l=o.d+Math.cos(f)*c*o.a,d=o.s+Math.sin(f)*c*o.b,u=H(s.sample(d),l,qo(l,d,i,n)),p=nr(o,l,d,u.y,n);return u.y=p.y,p.pool>.25?null:u}const h=Math.round(24+180*o.depth);for(let f=0;f<h;f++){const c=a()*Math.PI*2,l=r(c,.78+a()**1.5*.92);if(!l)continue;const d=.005+a()**2*.026,u=Z(n?9532502:7829109,.23+a()**2*1.14),p=t.pos.length/3;t.pos.push(l.x,l.y+d*.7,l.z),t.col.push(u.r,u.g,u.b);for(let m=0;m<4;m++){const g=c+m*Math.PI*.5,x=d*(.55+.67*a());t.pos.push(l.x+Math.cos(g)*x,l.y-.002,l.z+Math.sin(g)*x),t.col.push(u.r*.43,u.g*.43,u.b*.43),t.idx.push(p,p+(m+1)%4+1,p+m+1)}}if(!n)for(let f=0;f<5;f++){let c=a()*Math.PI*2;const l=.26+a()*.61;let d;for(let u=0;u<=6;u++){c+=(a()-.5)*.117;const p=r(c,1.02+u*l/6);if(!p)break;const m=t.pos.length/3,g=.008*(1-u/6);for(const x of[-1,1])t.pos.push(p.x+Math.sin(c)*g*x,p.y+.0027,p.z+Math.cos(c)*g*x),t.col.push(.013,.012,.011);d!==void 0&&t.idx.push(d,d+1,m,m,d+1,m+1),d=m}}}function C0(e){const{track:t,gravel:o}=e,s=t.width*.5,n=e.shallows=e.climate.wetness>0?new Cc(t):null,a=z0(e,n);if(e.andes)return qf(e,a,n);const i=Pc(t,!!n),r=et(1321),h=new xt({vertexColors:!0,side:at}),f=o?36:14,c=Array.from({length:f+1},(u,p)=>s*(2*p/f-1)),l=[-s-2.4,-s-1.6,-s-.93,-s-.32,...c,s+.32,s+.93,s+1.6,s+2.4];function d(u,p){const m=[],g=[],x=[],v=[],y=[],b=[],w=[],M=i.filter(D=>D.s+D.b*1.72>=u&&D.s-D.b*1.72<=p),k=La(Array.from({length:p-u+1},(D,P)=>u+P),M,"s","b",u,p);for(const D of t.bridge||[])for(const P of[-.25,-.15,-.095,-.048,.048,.095,.15,.25])D+P>u&&D+P<p&&k.push(D+P);t.bridge&&k.sort((D,P)=>D-P);const z={pos:[],idx:[],col:[]};let C;for(const D of k){const P=t.sample(D),j=M.filter(F=>Math.abs(F.s-D)<F.b*1.71),T=j.length?La(l,j,"d","a",-s,s):l;C&&S0(g,C,T,m.length/3),C=T;for(const F of T){const R=Math.abs(F)<=s?4+(F/s+1)*f*.5:l.indexOf(F),B=H(P,F),U=Math.abs(F)-s,I=jc(D,F,s,o);if(t.layby){const E=((F+1.44-.13*Math.sin(1.6*D))/1.37)**2+((D-1.08)/4.2)**2;I.level+=.024+.239*(1-Y(.34,1.32,E)),I.height*=.27}if(b.push(I.rut,I.level,I.trace),n){const E=Math.cos(P.heading),V=Math.sin(P.heading),G=P.bank-(t.layby?0:.04*F/(s*s));w.push(-E*G-V*P.slope,E*P.slope-V*G)}if(U>0){const E=qo(Math.sign(F)*s,D,s,o),V=t.bridge,G=V?Y(-1.5,0,Math.min(D-V[0],V[1]-D)):0,X=tt(U,.68*U,G);G>0&&B.copy(H(P,Math.sign(F)*(s+X))),B.y=tt(B.y+E-.028*X,e.ground(B.x,B.z)-.04,Y(.5,2.22,X)*(1-G))}else B.y+=I.height+Fc(t,D);const q=Z(16777215,.82+N(D*.08,R*.65)*.23+N(D*.38,R*.76)*.12);if(U>0&&q.lerp(Z(o?6904384:10196321),Y(.45,2.3,U)*.85),o){const E=N(D*.062+F*.11,F*.21-D*.028),V=Y(.15,.83,N(D*.017,1));q.multiplyScalar(.96+.12*N(D*.2,R)-.42*E*V)}const W=j.find(E=>Math.abs(F-E.d)<1.68*E.a);if(W){const E=nr(W,F,D,B.y,o),V=e.ground(B.x,B.z)+.004;B.y=Math.max(Math.min(V,B.y),E.y),y.push(E.bowl,E.rim,E.pool)}else y.push(0,0,0);m.push(B.x,B.y,B.z),x.push(q.r,q.g,q.b),v.push(F,D)}if(!Number.isInteger(D))continue;const L=(o?12:5)*N(D*.14,12);for(let F=0;F<L;F++){const R=r()<.5?1:-1,B=R*(s+.18-r()**2*(o?1.15:.49)),U=Math.min(s,Math.abs(B))*R,I=r()-.5,q=H(P,B,qo(U,D,s,o)+.008,I),W=o&&r()<.65,E=Z(W?r()<.65?9986343:11632950:8747113,.44+r()*.84),V=(.011+r()**2*.038)*(W?1.6:1),G=r()*6.28,X=Math.sin(G)*V,O=Math.cos(G)*V;if(M.some(Q=>Math.hypot((D+I-Q.s)/Q.b,(B-Q.d)/Q.a)<1.17))continue;const $=z.pos.length/3;for(const[Q,ot,st]of[[-1,0,0],[.1,.56,0],[.05,0,W?.14:.45],[1,0,.03],[-.1,-.46,0]]){const nt=st>0?1:.64;z.pos.push(q.x+X*Q+O*ot,q.y+st*V,q.z+O*Q-X*ot),z.col.push(E.r*nt,E.g*nt,E.b*nt)}z.idx.push($,$+1,$+2,$+1,$+3,$+2,$+3,$+4,$+2,$+4,$,$+2)}}for(const D of M)D.s>=u&&D.s<p&&_0(e,z,D);const _=dt(m,g,x,v);_.setAttribute("bed",new wt(b,3)),n&&_.setAttribute("grade",new wt(w,2)),_.setAttribute("damage",new wt(y,3));const S=new J(_,a);S.name="Road surface",S.receiveShadow=!0,e.put(S,e.range,!0);const A=new J(dt(z.pos,z.idx,z.col),h);A.receiveShadow=!0,e.put(A,42)}for(let u=-82;u<t.length+88;u+=184)d(u,Math.min(t.length+88,u+184));t.layby||(d(-gs,-82),d(t.length+88,t.length+gs)),o||P0(e)}function P0(e){const t=[],o=[],s=[];for(const r of e.track.notes){if(r.severity>4)continue;const h=e.rand,f=r.dir==="right"?1:-1,c=f*(.4+h()*.86),l=r.s-5-h()*9,d=8+Math.round(h()*28);for(let u of[-1,1])for(let p=0;p<=d;p++){const m=p/d,g=u*.694+c*(Y(.05,1,m)-.73)+f*.08*m,x=e.track.sample(l+p);for(const b of[-1,1]){const w=g+.088*b,M=H(x,w,.007+qo(w,l+p,e.track.width*.5,!1));t.push(M.x,M.y,M.z),s.push(b>0?1:0,m)}const v=t.length/3-4,y=e.track.potholes?.some(b=>Math.abs(b.s-(l+p-.5))<b.b+.5&&Math.abs(b.d-g)<b.a+.14);p&&!y&&o.push(v,v+1,v+2,v+1,v+3,v+2)}}if(!t.length)return;const n=Ve(32,128,(r,h,f)=>{for(let c=0;c<f;c++)for(let l=0;l<h;l++){const d=(.46+Math.sin(c*Math.PI/f)*.54)*Math.min(1,c/12,(f-c)/25)*Math.sin(l*Math.PI/h)**.32;r.fillStyle="rgba(16,14,12,"+d*(l%7===0?.34:.9)+")",r.fillRect(l,c,1,1)}},!1),a=new ae({map:n,transparent:!0,opacity:.22,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),i=new J(dt(t,o,null,s),a);e.group.add(i)}const A0=[[22,62,87,49],[26,60,88,47],[22,61,89,70],[42,94,82,44],[18,28,100,77],[18,89,79,34],[18,67,99,69],[63,82,91,91],[18,100,68,30],[61,96,65,24],[18,88,88,37],[18,80,96,58],[18,81,93,74],[20,20,100,75],[45,77,73,73],[61,83,81,72]];function Ps(e){if(!e)return new Bt(1,1.42).translate(0,.577,0);const t=new Bt(1,1.42,1,3),o=[1.075,.6,.2,-.12],s=t.attributes.position;for(let n=0;n<s.count;n++)s.setY(n,o[n>>1]);return t}const D0=A0.map(e=>new Yt(...e).multiplyScalar(.01));function T0(e,t,o){o&&(e.uniforms.crownWidths={value:D0});const s=o?`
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
    `)}function j0(e){const t=et(845809),o=[],s=368,{route:n}=e.survey,a=[];if(n){const i=1100+s*.71,[r,h,f,c]=n.bounds.map(l=>Math.floor(l/s));for(let l=r-4;l<=h+4;l++)for(let d=f-4;d<=c+4;d++)n.distance((l+.5)*s,(d+.5)*s)<i&&a.push([l,d])}else for(let i=-4;i<4;i++)for(let r=-11;r<4;r++)a.push([i,r]);for(const[i,r]of a){const h=[],f=i*s,c=r*s,l=41,d=s/l;for(let u=0;u<l;u++)for(let p=0;p<l;p++){const m=f+(p+t())*d,g=c+(u+t())*d,x=n?n.distance(m,g):Math.hypot(m,Math.max(0,g,-g-2600));if(x>(n?1100:1530)||n&&x<250||e.survey.green&&!e.survey.green(m,g))continue;const v=ci(e.survey,m,g),y=N(.014*m,.017*g),b=Y(.3,.86,v+.26*y),w=Y(.65,.89,y)*(.27+.6*N(.061*m,.056*g));if(t()>(e.survey.cover?v>.5?.92:.012:b+w))continue;const M=!n&&x<309?e.nearest(m,g).d:x;if(M<127||t()>(n?Y(245,300,M):Y(127,203,M)))continue;const k=(8.6+7.61*y+6*v+7*t())*(.78+.22*b),z=Z(e.andes?y>.55?6257214:4941112:y>.58?6055996:5661004,.51+.57*t()),C=e.trees?.length>=14,_=e.andes?t()<.5?4:t()<.6?6:0:C&&t()<.72?t()<.533?8:t()<.68?9:10:t()<.48?0:t()<.67?1:2,S=e.ground(m,g)-.35,A=k*((C?1.03:1.17)+.54*t());e.survey.hills&&ai(e.survey.hills,m,g,S+k)||h.push({x:m,y:S,z:g,h:k,pigment:z,width:A,kind:_,a:t()})}h.length&&o.push(h)}return o}function F0(e,t,o){const s=new St;for(const n of j0(e)){const a=Ps(e.trees?.length>=14),i=new Ze(new Float32Array(n.length*2),2);a.setAttribute("cell",i);const r=new Jt(a,o,n.length);for(let h=0;h<n.length;h++){const f=n[h],c=f.width*t[f.kind].aspect;i.setXY(h,f.kind%2*4+Math.floor(f.a*4),Math.floor(f.kind/2)),s.set(c,0,.039*f.h,f.x,0,f.h,0,f.y,0,0,0,f.z,0,0,0,1),r.setMatrixAt(h,s),r.setColorAt(h,f.pigment)}r.computeBoundingSphere(),r.layers.enable(mt),r.name="Mărișel • distant spruce",r.renderOrder=-9,e.put(r,1410,!0)}}function L0(e){const t=[[.42,.82,.59],[2.67,1,.48],[4.4,.74,.72]];let o=0,s=1;function n(r,h){const f=[],c=[],l=[],d=[],{position:u,color:p,uv:m}=r.attributes;for(const[g,x,v]of t){const y=f.length/3,b=Math.cos(g),w=Math.sin(g);for(let M=0;M<u.count;M++){const k=u.getX(M),z=u.getY(M),C=u.getZ(M),S=v*(1-(1-z)**3)+k*1.12,A=C*1.28+.09*z*z,D=b*S-w*A,P=w*S+b*A,j=x*z*(.36+.64*z)-.01;o=Math.max(o,Math.hypot(D,P)),h&&(s=Math.min(s,j)),f.push(D,j,P);const T=.58+.52*Y(.06,.84,j);c.push(p.getX(M)*T,p.getY(M)*T,p.getZ(M)*T),l.push(m.getX(M),m.getY(M))}for(const M of r.index.array)d.push(y+M)}return dt(f,d,c,l)}const a=n(e.wood,!1),i=n(e.crown,!0);return{wood:a,crown:i,aspect:2.08*o,foot:s,layered:!0,atlas:e.atlas}}function R0(e,t,o){const s=et(1367),{track:n,ground:a}=e,i=n.width*.5,r=(h,f,c,l,d)=>{const u=H(f,c*l,0,(s()-.5)*7.89),{x:p,z:m}=u;if(n.gallery&&h>n.gallery[0]-4&&h<n.gallery[1]+4&&c<14||h<26&&c<i+5.23||h>n.length-14&&c<i+6.46||e.cascade?.clear(p,m,3.8))return;const g=a(p,m),x=Math.hypot(a(p+1.1,m)-g,a(p,m+1.1)-g)/1.1;if(x>1.16)return;const v=N(m*.028+3*p*.004,g*.01),y=N(p*.068,m*.077)*.6+.4*N(p*.026,m*.019),b=N(p*.18,m*.213),w=y+.21*b-.25*x+.081*s(),M=n.startAltitude+g,k=1-Y(1671,1789,M+52*(v-.51));if(d&&k<.23)return;if(c>13&&v>.41&&k>.12&&s()<k**.76&&w>.225){const P=1.28+k*(3.74+12.81*s());if(!o(p,m,.67+.097*P))return;const j=P<4.2?9:s()<.46?3:s()<.78?10:s()<.45?13:1,T=Z(y>.57?5728074:5530714,.76+.62*s());t(u,j,P,P*(.78+.49*s()),T);return}if(d||w<.47||c>71||s()>1-Y(1911,2070,M))return;const C=.47+(.49+1.91*(w-.47))*(.47+1.11*s()),_=C*(.41+.34*s());if(!o(p,m,.46+.11*_))return;const S=s()<.61,A=S?15:s()<.51?7:14,D=S?b>.43?4742201:6057543:b>.66?8938802:8557378;t(u,A,_,C*(.71+.39*s()),Z(D,(.81+.55*s())*(S?1.32:1.04)))};for(let h=-53;h<n.length+95;h+=3.27){const f=n.sample(h);for(const c of[-1,1])for(let l=0;l<9;l++){const d=i+1.89+64*s()**1.95;r(h,f,d,c,!1)}if(h<1087)for(let c=0;c<15;c++)r(h,f,66+168*s(),Vo(h),!0)}}const jo=K,Xe=48,B0={4:.32,6:.26,12:.31},U0=(e,t)=>Math.floor(e/Xe)*65536+Math.floor(t/Xe),ao=.8,ar=.064,ir=.32,rr=.59,I0=e=>it(e*ar+ir,rr,1),Ra=`clamp(h*${ar}+${ir},${rr},1.)`,As=128;function q0(e,t,o,s,n,a){const i=new Je,r=new wi(-4,4,o.height/(o.width*.25),0,.1,8);r.position.z=3;const h=new ae({map:n,vertexColors:!0,side:at,alphaTest:.32,toneMapped:!1}),f=a.map(p=>new ae({map:p,vertexColors:!0,side:at,alphaTest:.48,toneMapped:!1})),c=new ae({map:s,vertexColors:!0,side:at,toneMapped:!1});for(const[p,m]of t.entries())if(m)for(let g=0;g<4;g++){const x=new $t;x.position.set(-3.5+p%2*4+g,Math.floor(p/2)+.094,0),x.scale.set(1/m.aspect,1/1.42,1);for(const[v,y]of[[m.wood,c],[m.crown,m.layered?f[m.atlas]:h]]){const b=new J(v,y);b.rotation.y=g*rt/4,x.add(b)}i.add(x)}const l=e.getRenderTarget(),d=e.getClearColor(new ht),u=e.getClearAlpha();try{e.setRenderTarget(o),e.setClearColor(0,0),e.clear(),e.render(i,r)}finally{e.setRenderTarget(l),e.setClearColor(d,u),h.dispose(),c.dispose();for(const p of f)p.dispose()}}function V0(e,t,o,s,n,a){const i=!!e.andes,r=new xt({map:o,side:at,vertexColors:!0,transparent:!0,forceSinglePass:!0}),h=new xt({map:s,vertexColors:!0,transparent:!0}),f=new ae({map:t.texture,side:at,transparent:!0,forceSinglePass:!0,depthWrite:i,alphaTest:.31}),c=new Qn({map:t.texture,side:at,transparent:!0,forceSinglePass:!0,colorWrite:!1,alphaTest:.31}),l=new Qn({depthPacking:Rc,map:t.texture,side:at,alphaTest:.31}),d=g=>T0(g,t,e.trees?.length>=14);l.onBeforeCompile=d,c.onBeforeCompile=g=>{d(g),Object.assign(g.uniforms,a),g.vertexShader=`
      uniform int overlapCount;
      uniform vec3 eye;
      uniform float threshold,forestRange;
      varying float strength;
    `+g.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float reach=distance(instanceMatrix[3].xz,eye.xz);
      float h=instanceMatrix[1].y;
      float zone=threshold*${Ra};
      // Solid cards have already written their own depth.
      if(${i}||gl_InstanceID>=overlapCount||reach<.69*zone){
        gl_Position=vec4(0.,0.,2.,1.);
        return;
      }
      int species=int(cell.y)*2+(int(cell.x)/4);
      float limit=(species==7||species>=14)?${As.toFixed(1)}:forestRange;
      strength=smoothstep(.57*zone,.9226*zone,reach)*(1.-smoothstep(.79*limit,limit,reach));
    `),g.fragmentShader=`varying float strength;
`+g.fragmentShader.replace("#include <alphatest_fragment>",`
        diffuseColor.a*=strength;
        #include <alphatest_fragment>
      `)};function u(g,x,v,y=!1){const b=y?"gl_InstanceID<overlapCount":x?"lod<=0.":"lod>=1.";x&&(d(g),g.vertexShader=`varying vec4 support;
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
    `,M=v?`
      float wind=windTime+dot(instanceMatrix[3].xz,vec2(.43,.64));
      float gust=sin(wind)*.005+sin(wind*2.7+position.z*19.)*.0015;
      transformed.x+=gust*position.y*position.y;
      transformed.z+=gust*.58*position.y;
    `:"",z=v||x?`
      ${x?`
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
        float h=${x?"instanceMatrix[1].y":"length(instanceMatrix[1].xyz)"};
        float zone=threshold*${Ra};
        lod=clamp((reach/zone-.57)/.43,0.,1.);
        // A tree's whole batch entry shares a root and height. Collapse
        // the unused representation before rasterising it. A zero-weight
        // card can cover most of the view as we pass under a large spruce.
        // Depth and reflection cameras still need their own silhouettes.
        if(${b}){
          gl_Position=vec4(0.,0.,2.,1.);
          return;
        }
        ${x?`
          int species=int(cell.y)*2+(int(cell.x)/4);
          float limit=(species==7||species>=14)?${As.toFixed(1)}:forestRange;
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
      `),g.fragmentShader=`varying float lod; uniform float clearDepth;
`+g.fragmentShader.replace("#include <alphatest_fragment>",`
        // Blend the fringe, retaining depth writes for the rest. A fixed
        // screen-door pattern shimmers as the car passes each tree line.
        ${x?"diffuseColor.rgb/=max(.19,diffuseColor.a);":""}
        float foliage=smoothstep(${x?".116,.697":".194,.71"},diffuseColor.a);
        float contribution=${x?"smoothstep(.0,.82,lod)*support.w":"1.-smoothstep(.18,1.,lod)"};
        ${x?`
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
          if(foliage<${x?".42":".5"}||${x?"pattern>=swap":"pattern<swap"})discard;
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
      `),v&&(g.fragmentShader=`uniform float sunStrength;
`+g.fragmentShader.replace("#include <shadowmap_pars_fragment>",`
          #include <shadowmap_pars_fragment>
          #include <shadowmask_pars_fragment>
        `).replace("#include <opaque_fragment>",`
          float block=(1.-getShadowMask())*(1.-lod)*(.16+.48*sunStrength)${i?"*.6":""};
          outgoingLight=diffuseColor.rgb*(1.-block*vec3(1.09,1.,.87));
          #include <opaque_fragment>
        `)),x||ft(g,e,v?.93:1.04),(v||x)&&ps(g,e)}h.onBeforeCompile=g=>u(g,!1,!1),r.onBeforeCompile=g=>u(g,!1,!0);const p=n.map(g=>{const x=r.clone();return x.map=g,x.onBeforeCompile=r.onBeforeCompile,x.customProgramCacheKey=()=>"canopy-sway"+i,x});f.onBeforeCompile=g=>u(g,!0,!1);const m=f.clone();return m.depthWrite=!0,m.onBeforeCompile=g=>u(g,!0,!1,!0),m.customProgramCacheKey=()=>"canopy-depth-colour-"+i+t.height,h.customProgramCacheKey=()=>"conifer-wood"+i,r.customProgramCacheKey=()=>"canopy-sway"+i,f.customProgramCacheKey=()=>"canopy-distance-"+i+t.height,l.customProgramCacheKey=()=>"canopy-shadow-"+t.height,c.customProgramCacheKey=()=>"canopy-depth-"+i+t.height,{crown:r,layers:p,trunk:h,far:f,outer:m,depth:l,silhouette:c}}function E0(e){const{forest:t,alpine:o,track:s,gorge:n,steppe:a}=e,i=et(579+s.length),r=new Map,h=new Map,f=e.trees?.length>=14,c=s.width*.5,l=!!s.land,d=(x,v)=>Math.floor(x/3)*65536+Math.floor(v/3);function u(x,v,y){const b=d(x,v);for(let w=-1;w<=1;w++)for(let M=-1;M<=1;M++){const k=h.get(b+65536*w+M);if(k&&k.some(z=>(x-z.x)**2+(v-z.z)**2<y**2))return!1}return h.has(b)||h.set(b,[]),h.get(b).push({x,z:v}),!0}function p(x,v,y,b,w){const{x:M,z:k}=x;if(a&&e.bales?.some(B=>(B.x-M)**2+(B.z-k)**2<(y>4?9:2.27))||e.cascade?.clear(M,k,1.86)||e.hamlet?.clear(M,k,y>4?1.67:.7)||s.clearView?.(M,k)||e.creek?.clear(M,k)||e.plots?.clear(M,k,.81))return;for(const B of e.sightLines){const U=B.heading,I=M-B.x,q=k-B.z,W=I*Math.sin(U)-q*Math.cos(U);if(W>1.3||W<-11)continue;const E=I*Math.cos(U)+q*Math.sin(U);if(Math.abs(E)<B.width*.5+Math.min(1.7,b*.53))return}const z=(x.perch??e.ground(M,k))-(n?Math.min(.54,.048+.025*y):.014),C=rt*i(),_=(i()-.47)*(Yo(v)?.087:.19);let S=b*(.79+.41*i());const A=(.73+.54*i())*(v===7?1.18:1),D=e.nearest(M,k);if(e.hamlet&&(Jf(M,k,D,y)||e.hamlet.rails?.clear(M,k,y>4?1.38:.48)))return;if(a){if(D1(D.s,D.lateral)||e.vines?.inside(M,k,y>4?2.45:.73))return;if(y>4){const{s:B,lateral:U}=D,I=B<730?-7.04:B>837&&B<1510||B>2490?7.04:0;if(I&&Math.abs(U-I)<5.4)return}}if(e.control&&e.control.extent(D)<(y>4?1.52:.26))return;if(n&&x.perch===void 0){if(D.s>317&&D.s<414&&D.d<10)return;if(D.s>1070&&D.s<2900){const B=D.s<1958==D.lateral>0;if(D.d<(B?9.32:6.25))return}}const P=v===7||v===14?1.06:y<6?1.58:2.17,j=x.surveyed&&y>4&&D.d<c+P+.4&&D.d>c+.75&&e.survey.green(M,k);if(D.d<c+P&&!s.layby&&!j)return;j&&(l||(y=Math.max(y,8.2)),!Yo(v)&&!l&&(v=4)),l&&x.surveyed&&y>4&&v<8&&D.d<c+14&&(v=v%2||y<9?12:6,b=Math.max(b,y*.85),S=Math.max(S,y*.85)),e.andes&&e.survey&&x.surveyed&&v===11&&D.d<c+6&&(v=6);const T=v===15?e.pine:e.trees?.[v];if(T&&!s.layby){if(e.plots&&y>2)for(const I of e.plots.sites){if(I.kind!=="cabin"||Math.abs(I.s-D.s)>43)continue;const q=M-I.x,W=k-I.z,E=I.y+8.81-z;if(E<T.foot*y||z+y<I.y)continue;const V=Math.abs(q*I.u+W*I.v)-6.21,G=Math.abs(q*I.v-W*I.u)-5.29,X=Math.hypot(Math.max(0,V),Math.max(0,G))-.22-Math.abs(_)*Math.min(E,y),O=Math.min(1,X/(Math.max(b,S)*T.aspect*.5));if(O<.38)return;b*=O,S*=O}const B=D.y-z+3.68,U=e.andes&&e.survey&&x.surveyed&&(!j||l)&&y>(l?4:5)&&!Yo(v)?B0[v]:0;if(U&&B/U<16&&D.d<c+12){y=Math.max(y,B/U),l&&(b=Math.max(b,y*.8),S=Math.max(S,y*.72));const I=it((D.d-c+2.4)/(Math.max(b,S)*T.aspect*.5),l?.8:.5,1);b*=I,S*=I}else if(Math.min(T.foot,.178)*y<B){const I=D.d-c-.26-Math.abs(_)*it(B,0,y),q=Math.max(b,S)*T.aspect*.5,W=Math.min(1,I/q);if(W<.42&&!j)return;b*=j?Math.max(.95,W):W,S*=j?Math.max(.95,W):W,T.foot<.141&&(y*=Math.sqrt(W))}}const L=U0(M,k);r.has(L)||r.set(L,[]);const F=v===4||v===12,R=Z(Yo(v)?15390924:F?16775668:16375749,A*(F?1.7:1.04));v!==7&&v<14&&x.perch===void 0&&y>2.65&&D.d<100&&e.course?.post({x:M,y:z,z:k},it(.013*y,.062,.36),y*.81,"tree"),r.get(L).push({x:M,y:z,z:k,kind:v,h:y,width:b,depth:S,lean:_,a:C,pigment:w,trunk:R})}const m=o?140:t?99:186;function g(x){if(s.layby||x>=0&&x<=s.length)return s.sample(x);const v=s.sample(it(x,0,s.length)),y=x-v.s;return v.x+=Math.sin(v.heading)*y,v.z-=Math.cos(v.heading)*y,v}if(e.andes&&e.survey)Ef(e,p,i,N);else if(!o)for(let x=-133;x<s.length+163;x+=1.83){const v=g(x);for(const y of[-1,1]){const b=t?16:n?13:a?2:7;for(let w=0;w<b;w++){const M=(w+i())/b,k=c+(t?2.16:4)+M*m,z=H(v,k*y,0,(i()-.5)*(7+M*21)),{x:C,z:_}=z,S=N(.016*C,.018*_),A=N(.064*C,.052*_),D=N(x*.009+y*4,5.23+M);if(t){const I=(.32+.36*A+.47*S)*(.68+.46*D);if(i()>I||D<.235&&k<26)continue}else{const I=e.survey?ci(e.survey,C,_):0;if(a&&(N(.009*C,.025*_)<.65||A<.63||e.ground(C,_)<e.waterLevel+1.4))continue;const q=it(2.66*S+.66*A-1.19)*(.56+.63*M);if(i()>Math.min(1,.84*q+.89*I+(n?.23:0)))continue}if(e.buildings.some(I=>(z.x-I.x)**2+(z.z-I.z)**2<(I.r+1.6)**2)||(k<34||k>52&&Math.abs(v.curvature)>.017)&&(x<0||x>s.length?Math.hypot(k,Math.max(0,-100-x,x-s.length-110)):e.nearest(C,_).d)<c+(t?2.21:n?2.56:4.71)||!u(C,_,t?2.41:n?3.58:4.12))continue;if(f&&!s.layby){const I=!t&&M<.23,q=N(C*.021+.36,_*.018),W=I&&e.hamlet?.near(C,_),E=a?0:n?.62+.48*S-.34*(1-M):t?.588+.41*A-.254*D-.105*(1-M):W?.11:I?.25+.33*A:.54+.34*S,V=i(),G=i(),X=V<E,O=X?G<.19?0:G<.33?1:G<.42?2:G<.52?3:G<.723?8:G<.914?9:G<.986?10:13:G<.116?4:G<(W?.41:.636)?6:G<(W?.87:.76)?11:12,$=it(.48*i()+.32*q+.18*A+.07*S),Q=(t?12.4:n?10.3:7.8)+(t?17:15.8)*$,ot=X?O===3?3.2+$*10:O===9?Q*(.41+.56*i()):Q:O===11?3.3+6.6*$:(W?4.7:6.4)+(t?13:10.73)*$,st=ot*(X?.79+.47*i():O===4?.94+.62*i():.77+.434*i()),nt=.61*N(C*.031,_*.037)+.39*i(),lt=(.668+.714*i())*(t?X?.88:1.37:X?.956:1.29),Mt=X?O===13?9070397:nt>.62?6977098:nt>.43?6123855:5466461:n?nt>.78?12041561:nt>.59?9479746:nt>.395?7705665:5732408:a?nt>.7?12696945:nt>.53?10789974:9016392:t?nt>.72?13258258:nt>.535?14128935:nt>.41?11903794:7768643:nt>.78?11825191:nt>.59?12031808:nt>.395?9605952:6651975;p(z,O,ot,st,Z(Mt,lt));continue}const P=t?i()<.76+.47*A-.13*D:i()<it(A*1.35-.48),j=P?i()<.16?3:i()<(s.layby?.46:.29)?2:i()<.46?1:0:i()>.32?4:6,T=it(.39*i()+.46*S+.23*A),L=P?j===3?4+T*10:10.8+20*T:t?5+T*13:4+T*12.4,F=L*(P?.79+.47*i():t?.71+.53*i():.88+.77*i()),R=.59*N(C*.031,_*.037)+.41*i(),B=(.63+.59*i())*(t?1:P?.86:1.09),U=P?Z(A>.47?6519656:6912081,B):Z(R>.77?11825704:R>.57?12359222:R>.4?10263362:7899204,B);p(z,j,L,F,U)}}}if(!e.andes)for(let x=-48;x<s.length+70;x+=o?3.5:1.24){const v=g(x);for(const y of[-1,1]){const b=N(.065*x+y*42,.31);if(i()>(o?.52:t?1.25:n?1.49:a?.245:.84)*b)continue;const w=1+Math.floor(i()*(t?4:n?3:2));for(let M=0;M<w;M++){const k=c+1.41+i()**1.21*(t?9:o?6:8),z=H(v,k*y,0,(i()-.5)*5.7);if((x<10&&x>-10||x>s.length-8&&x<s.length+5)&&k<c+5.9||y>0&&x>33&&x<71&&k<c+4.4||e.buildings.some(L=>(z.x-L.x)**2+(z.z-L.z)**2<(L.r+.6)**2))continue;const C=!o&&i()<(t?.38:n?.31:a?0:.095)&&k>c+3,_=o?.22+.74*i():C?1.29+i()*5.28:.67+3.1*b*i(),S=_*(C?1.42:.93+.69*i()),A=N(z.x*.07,z.z*.07)*.74+.26*i(),D=n?A>.73?10333769:A>.58?8757301:A>.29?6982194:5339187:t&&!s.layby?A>.71?14177815:A>.584?14980916:A>.455?11118385:A>.32?9675338:6521907:A>.77?13668657:A>.61?12627266:A>.37?9871938:7702321,P=f&&N(z.x*1.05,z.z*1.73)>.57?14:7,j=o||!f?1.44:C?1.01:P===14?1.32:t?.798:.602,T=Z(C?7702880:o?8618838:D,(.78+.74*i())*j);p(z,C?_<2.8?5:3:P,_,S,T)}}}if(n){const x=(y,b,w,M)=>{const k=M?1.16+4.4*i()**1.4:6.4+12.3*i(),z=i()<(M?.19:w>.74?.87:.42),C=z?M?3:i()<.46?1:8:M?i()<.28?14:7:i()<.43?6:11;u(y,b,M?1.64:3.26)&&p({x:y,z:b},C,k,k*(z?.67+.44*i():.84+.73*i()),Z(z?5400648:M?i()<.5?7505977:9219387:8363592,.66+.74*i()))};let v=0;for(const y of e.creek.rows){if(v++%2)continue;const b=N(y.length*.044,.51);for(const w of[-1,1]){if(i()>.3+.77*b)continue;const M=w*(y.radius+.44+i()**1.84*8.46);x(y.x+M*y.dx,y.z+M*y.dz,b,Math.abs(M)<y.radius+2.25||i()<.38)}}for(let y=68;y<s.length-50;y+=1.17){const b=s.sample(y);for(const w of[-1,1]){if(y>1050&&y<2900&&w===(y<1958?1:-1))continue;const M=c+1.87+i()**1.23*19.76,k=H(b,M*w),z=e.ground(k.x,k.z),C=Math.hypot(e.ground(k.x+1,k.z)-z,e.ground(k.x,k.z+1)-z);C<2.1&&N(y*.045,M*.16)>.23&&x(k.x,k.z,C,M<7.2||i()<.51)}}}if(a&&f){const x=et(289512);for(const v of e.buildings){const{s:y,lateral:b}=e.nearest(v.x,v.z),w=s.sample(y),M=Math.sign(b),k=Math.abs(b),z=4.26+x(),C=x()<.54?6:11;for(let _=0;_<5;_++)for(let S=-3;S<=3;S++){if(_<2&&Math.abs(S)<2||x()<.27)continue;const A=k+(_-.6)*z+(x()-.5)*1.25,D=H(w,A*M,0,S*z+x()*1.7),{x:P,z:j}=D;if(e.nearest(P,j).d<9.56||e.ground(P,j)<e.waterLevel+1.3||e.buildings.some(F=>(P-F.x)**2+(j-F.z)**2<(F.r+1.9)**2)||!u(P,j,3.38))continue;const T=3.81+x()*2.57+(_===4?2:0),L=x()<.14?12:C;p(D,L,T,T*(.92+.48*x()),Z(L===12?9019472:x()<.57?6847026:9545280,.83+x()*.52))}}}for(const x of e.ledges||[])u(x.x,x.z,2.4)&&p({x:x.x,z:x.z,perch:x.y},i()>.5?9:1,x.h,x.h*(.62+.23*i()),Z(5467717,.7+.81*i()));if(o&&f&&R0(e,p,u),t&&f&&!s.layby){const x=s.sample(s.length);for(let v=0;v<1480;v++){const y=s.length+112+i()*99,b=(i()-.5)*122,w=H(x,b,0,y-s.length);if(!u(w.x,w.z,2.4))continue;const M=16+14*N(.089*b,.047*y)+i()*11,k=i()<.39?8:i()<.28?10:i()<.7?1:0;p(w,k,M,M*(.46+.38*i()),Z(6453084,.46+.32*i()))}}if(s.layby){for(let x=0;x<305;x++){const v=4.26+Math.pow(i(),1.38)*27,y=.31+i()*39-2*v*.26;if(e.nearest(v,y).d<c+1.18||!u(v,y,1.35))continue;const b=12+15*i(),w=Math.floor(3*i());p({x:v,z:y},w,b,b*(.78+i()*.45),Z(6845520,.78+.53*i()))}for(let x=0;x<89;x++){const v=4.54+Math.pow(i(),1.32)*9.2,y=-2+15.2*i();if(e.nearest(v,y).d<c+.97||!u(v,y,.78))continue;const b=.55+2.86*i()**1.7,w=i()<.24,M=w?6714958:i()<.31?13010995:i()<.52?12233805:8491827;p({x:v,z:y},w?5:f?14:7,b,b*(1.12+.55*i()),Z(M,.81+1.39*i()))}}return r}function N0(e){let t=0;for(const o of e.values())t+=o.length;return Math.max(1,t)}function W0(e){e.alpine&&e.trees?.[9]&&(e.pine=L0(e.trees[9]));const t=E0(e),o=e.pine?[1,3,7,9,10,13]:[7],s=Array.from({length:Math.max(e.trees?.length||0,8)},(n,a)=>e.alpine&&!o.includes(a)?null:e.trees?.[a]??Kn(a));if(e.trees?.length===14&&s.push(Kn(7)),e.pine&&s.push(e.pine),e.andes)for(const n of[7,14])s[n]&&(s[n]=Rr(s[n]));return e.woodland={beds:t,models:s,cell:Xe},e.woodland}const Ba=160;function O0(e){const t=new Map;for(const o of e.values())for(const s of o){const n=s.kind===7||s.kind>=14,a=Math.floor(s.x/Ba)+" "+Math.floor(s.z/Ba)+(n?" shrub":"");let i=t.get(a);i||t.set(a,i={shrub:n,trees:[]}),i.trees.push(s)}return[...t.values()]}function G0(e,t,o,s){const n=Ps(e.trees?.length>=14),a=new St;return O0(t).map(({shrub:i,trees:r})=>{const h=new Xt;h.setIndex(n.index);for(const[p,m]of Object.entries(n.attributes))h.setAttribute(p,m);const f=new Ze(new Float32Array(r.length*2),2);h.setAttribute("cell",f);const c=new Jt(h,s.far,r.length),l=new xo,d=new jo;let u=0;return r.forEach((p,m)=>{const g=p.width*o[p.kind].aspect,x=-Math.sin(p.lean)*p.h;a.set(g,0,x*Math.cos(p.a),p.x,0,p.h,0,p.y,0,0,-x*Math.sin(p.a),p.z,0,0,0,1),c.setMatrixAt(m,a),c.setColorAt(m,p.pigment),f.setXY(m,p.kind%2*4+Math.round(4*p.a/rt)%4,Math.floor(p.kind/2)),u=Math.max(u,g+Math.abs(x)+.42*p.h),l.expandByPoint(d.set(p.x,p.y,p.z)).expandByPoint(d.set(p.x,p.y+p.h,p.z))}),c.boundingSphere=l.expandByScalar(u).getBoundingSphere(new Ln),c.matrixAutoUpdate=!1,c.layers.enable(mt),c.castShadow=!0,c.customDepthMaterial=s.depth,c.name="Stand of trees",e.group.add(c),{o:c,shrub:i}})}function $0(e){const{beds:t,models:o}=W0(e);e.canopy=Fr(e,t);const s=e.texture("/ground/fir_tree_01_bark_diff.webp"),n=[];e.trees&&n.push(e.texture("/ground/canopy.webp")),e.trees?.length>6&&n.push(e.texture("/ground/stand.webp"));for(const P of n)P.anisotropy=1;const a=Lr(),i=e.alpine?160:Vt?128:256,r=new ke(8*i,(o.length>8?16:8)*i,{minFilter:ge,magFilter:Wt,generateMipmaps:!0,colorSpace:Ht,depthBuffer:!0}),h={overlapCount:{value:0},clearDepth:{value:0},eye:{value:new jo},threshold:{value:40},windTime:{value:0},forestRange:{value:1270},skyFill:{value:new ht(1,1,1).multiplyScalar(e.climate.leaf)},canopySun:{value:new jo(...js(e.track)).normalize()},sunStrength:{value:Math.min(1,e.climate.sun*.24)}},f=V0(e,r,a,s,n,h),c=e.survey&&!e.alpine;if(c&&!e.steppe){const P=f.far.clone();P.depthWrite=!0,P.onBeforeCompile=f.far.onBeforeCompile,P.customProgramCacheKey=f.far.customProgramCacheKey,F0(e,o,P)}e.prepareWoodland=P=>q0(P,o,r,s,a,n),e.disposeWoodland=()=>{r.dispose(),f.depth.dispose(),e.canopy?.map.dispose()};const l=[];function d(P,j,T){const L=new Jt(P,j,T);return L.count=0,L.frustumCulled=!1,L.matrixAutoUpdate=!1,L.instanceMatrix.setUsage(te),L.instanceColor=new Ze(new Float32Array(3*T),3),L.instanceColor.setUsage(te),L.boundingSphere=new Ln(new jo,1),l.push(L),e.group.add(L),L}const u=o.map((P,j)=>{if(!P)return;const T=e.andes?480:j===7||j===14?283:228,L=d(P.wood,f.trunk,T);L.receiveShadow=!0;const F=d(P.crown,P.layered?f.layers[P.atlas]:f.crown,T);F.receiveShadow=!0,L.renderOrder=-7;const R=j===14||j===7||j===5||j===15;return F.renderOrder=R?-5.8:j===3||j===11?-5.9:-6,e.mirrorDetail?.register(L,null),e.mirrorDetail?.register(F,null),e.track.layby&&(L.layers.enable(mt),F.layers.enable(mt)),{trunk:L,crown:F}}),p=e.andes?G0(e,t,o,f):null,m=p?1:N0(t),g=Ps(e.trees?.length>=14),x=new Ze(new Float32Array(m*2),2);x.setUsage(te),g.setAttribute("cell",x);const v=d(g,f.outer,m);v.layers.enable(mt);let y;e.captureTrees=P=>{P&&(y=h.threshold.value),h.threshold.value=P&&!e.track.layby?.01:y};const b=Ps(e.trees?.length>=14);b.setAttribute("cell",x);const w=new Jt(b,f.silhouette,1);w.instanceMatrix=v.instanceMatrix,w.boundingSphere=v.boundingSphere,w.count=0,w.matrixAutoUpdate=!1,w.frustumCulled=!1,w.castShadow=!0,w.customDepthMaterial=f.depth,w.renderOrder=-5,w.name="Crown depth and sunlight",e.group.add(w),e.mirrorDetail?.register(w,null);const M=new Jt(g,f.far,1);M.instanceMatrix=v.instanceMatrix,M.instanceColor=v.instanceColor,M.boundingSphere=v.boundingSphere,M.count=0,M.matrixAutoUpdate=!1,M.frustumCulled=!1,M.layers.enable(mt),M.renderOrder=-8,M.name="Crown transitions",e.group.add(M),v.renderOrder=-8.5;const k=new Ce,z=new jo,C=16,_=new Array(1280*C);let S;function A(P,j){P.setMatrixAt(P.count,k.matrix),P.setColorAt(P.count++,j)}function D(P,j,T){const L=P.position;z.copy(L),h.threshold.value=T,h.forestRange.value=j,j=p?T+ao:j+ao;for(const E of l)E.count=0,E.boundingSphere.center.copy(L);const F=Math.floor((L.x-j)/Xe),R=Math.floor((L.x+j)/Xe),B=Math.floor((L.z-j)/Xe),U=Math.floor((L.z+j)/Xe);_.fill(null,0,Math.floor(j*C)+1);for(let E=F;E<=R;E++)for(let V=B;V<=U;V++){const G=t.get(E*65536+V);if(G)for(const X of G){const O=(X.x-L.x)**2+(X.z-L.z)**2;if(O>j*j||(X.kind===7||X.kind>=14)&&O>(As+ao)**2)continue;const $=Math.floor(Math.sqrt(O)*C);X.next=_[$],_[$]=X}}function I(E){for(let V=_[E];V;V=V.next){const G=T*I0(V.h)+ao;if(E<=G*C){const{trunk:ot,crown:st}=u[V.kind];ot.count<ot.instanceMatrix.count&&(k.position.set(V.x,V.y,V.z),k.rotation.set(0,V.a,V.lean,"YXZ"),k.scale.set(V.width,V.h,V.depth),k.updateMatrix(),A(ot,V.trunk),A(st,V.pigment))}if(p)continue;const X=o[V.kind],O=V.width*X.aspect,$=-Math.sin(V.lean)*V.h;k.matrix.set(O,0,$*Math.cos(V.a),V.x,0,V.h,0,V.y,0,0,-$*Math.sin(V.a),V.z,0,0,0,1);const Q=Math.round(4*V.a/rt)%4;x.setXY(v.count,V.kind%2*4+Q,Math.floor(V.kind/2)),A(v,V.pigment)}}const q=Math.ceil((T+ao)*C);for(let E=q;E>=0;E--)I(E);M.count=h.overlapCount.value=v.count,M.visible=M.count>0;for(let E=Math.floor(j*C);E>q;E--)I(E);function W(E,V){E.clearUpdateRanges(),E.addUpdateRange(0,V*E.itemSize),E.needsUpdate=!0}p||W(x,v.count),w.count=v.count,w.visible=v.count>0;for(const E of l)E.visible=E.count>0,E.visible&&(W(E.instanceMatrix,E.count),W(E.instanceColor,E.count))}e.updateWoodland=(P,j,T,L,F=0)=>{h.clearDepth.value=F,h.windTime.value=L===void 0?h.windTime.value+P*1.46:L*1.46,h.skyFill.value.setScalar(e.climate.leaf),h.sunStrength.value=Math.min(1,e.climate.sun*.24);const{plants:R}=Rn(T),B=R==="low"||R==="minimum",U=R==="high"||R==="ultra";h.eye.value.copy(j.position);const I=(e.forest?e.track.layby?212:344:e.alpine?442:e.gorge?865:c?1270:415)*({minimum:.6,low:.76,ultra:e.andes?1.35:1}[R]||1);if(p)for(const{o:q,shrub:W}of p){const E=(W?As:I)+q.boundingSphere.radius,V=j.position.distanceToSquared(q.boundingSphere.center);q.visible=V<E*E,q.renderOrder=-8.9+.8*Math.min(1,Math.sqrt(V)/2400)}S===R&&z.distanceToSquared(j.position)<ao**2||(S=R,D(j,I,e.andes?{minimum:15,low:27,medium:40,high:52,ultra:72}[R]:B?21:e.track.layby?60:U?44:32))}}function Y0(e,t){const o=new xt({map:t,alphaTest:.39,alphaToCoverage:!0,side:at,vertexColors:!0});return o.customProgramCacheKey=()=>"leaf"+!!e.andes,o.onBeforeCompile=s=>{Rt(s,e,.85),ft(s,e,.86),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal=normalize(mix((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal,.23));
    `),ps(s,e,".55","1.5")},o}function sn(e,t){const o=new je(2,2,2,e,e,e),s=o.attributes.position,n=new Map,a=[],i=[],r=[],h=[];for(let c=0;c<s.count;c++){const l=s.getX(c),d=s.getY(c),u=s.getZ(c),p=Math.round(l*e)+32*Math.round(d*e)+1024*Math.round(u*e);if(!n.has(p)){n.set(p,i.length/3);const m=u+.24*l-.32*d,g=d-.29*u+.17*l,x=N(t+l*1.7+u*.74,1.53*g),v=N(m*6.2+t,g*7.9+l),y=Math.abs(N(3.9*m+t,1.2*g+l)-.48),b=Math.abs(N(l+m,4.2*g+t)-.52),w=Math.max(it(1-y*8),it(1-b*11)),M=(.82+.31*x+.105*v-.15*w-.094*d)/Math.pow(l**4+d**4+u**4,.25),k=l*M+.16*d,z=d*M+.14*u-.08*l,C=u*M+.09*d;i.push(k,z,C),h.push(C,z);const _=(.52+.5*it(d+.4)+.19*v)*(1-.42*w)*(.77+.35*x);r.push(_,_,_)}a.push(n.get(p))}const f=dt(i,Array.from(o.index.array,c=>a[c]),r,h);return o.dispose(),f}function X0(e){const t=e.rand,o=new xt({map:e.texture("/ground/rock_face_diff.webp"),normalMap:e.texture("/ground/rock_face_nor_gl.webp",!0),normalScale:new pt(.91,.91),vertexColors:!0});o.onBeforeCompile=f=>{ft(f,e,.8),f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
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
    `)};const s=new ie(e,sn(4,27),o,660,135,!0),n=new ie(e,sn(8,43),o,375,84,!0),a=new ie(e,sn(2,12),o,113,76,!1),{track:i,alpine:r}=e,h=i.width/2;for(let f=-48;f<i.length+72;f+=.9+t()*2.9){const c=i.sample(f);if(t()<(r?.79:.24)){const w=t()<.8?1:-1,M=H(c,(h+1.6+t()*3.2)*w),k=.09+.51*t()**3;a.add(M.x,e.ground(M.x,M.z),M.z,.12,t()*rt,.2,k,k*(.5+t()*.58),k*1.3,Z(15066328,.68+.64*t()))}if(!r||t()>.68)continue;const l=h+5+t()**1.7*54,d=H(c,(t()<.89?1:-1)*l),u=e.nearest(d.x,d.z),p=Math.min(u.d-h-2,(1+t()*7)*(.3+1.13*N(f*.019,1)));if(p<.34)continue;const m=e.ground(d.x,d.z),g=t()<.57,x=Z(g?15131093:16776946,.73+.56*t()),v=u.d-h<15&&p>1.15?n:s,y=Math.floor(N(f*.24,3)*4)*Math.PI*.5,b=Math.min(p,(u.d-h-1.42)*.59);v.add(d.x,m-.22*b,d.z,.19*t(),y-.36-c.heading+t()*.47,-.22+t()*.47,b*.86,b*(g?1.49:.68),b*1.07,x)}a.finish(),s.finish(),n.finish()}function H0(e){const{track:t,forest:o,alpine:s}=e,n=et(1696),a=[],i=[],r=[];for(let l=0;l<16;l++){const d=l*2.39+n()*.3,u=Math.sin(d),p=Math.cos(d),m=.08+n()*.21,g=u*m,x=p*m,v=.22+n()*.52,y=(.66+n()*.51)*(1.12-.5*v),b=a.length/3,w=n()*rt,M=.009+n()*.017,k=M*Math.sin(w),z=M*Math.cos(w);a.push(g-k,0,x-z,g+k,0,x+z),a.push(g+v*u*.21-k*.75,y*.62,x+v*p*.21-z*.75,g+v*u*.21+k*.75,y*.62,x+v*p*.21+z*.75),a.push(g+v*u,y,x+v*p),i.push(b,b+1,b+2,b+2,b+1,b+3,b+2,b+3,b+4);const C=n()<.36;for(const _ of[.26,.25,.81,.94,1.35])r.push(_*(C?1.26:.79),_,_*(C?1.15:.8))}for(let l=0;l<3;l++){const d=rt*n(),u=Math.sin(d),p=Math.cos(d),m=.98+n()*.43,g=a.length/3;for(const[x,v,y,b,w]of[[0,.09,.009,0,.24],[1,.18,.007,.81,1.02],[2,.23,.033,.89,1.85],[3,.31,.002,1,2.1]]){for(const M of[-1,1])a.push(u*v+M*p*y,m*b,p*v-M*u*y),r.push(w*1.38,w,w*.96);if(x){const M=g+2*x;i.push(M-2,M-1,M,M,M-1,M+1)}}}const h=dt(a,i,r),f=new xt({vertexColors:!0,side:at}),c=Io(e,h,f,33,21);for(let l=-14;l<t.length+12;l+=o?.49:.34){const d=t.sample(l);for(const u of[-1,1]){const p=N(l*.13,u);if(n()>.43+p)continue;const m=n();if(t.gallery&&l>t.gallery[0]-1&&l<t.gallery[1]+1)continue;const g=H(d,(t.width/2+.77+m*1.81)*u,0,n()*.58),x=e.ground(g.x,g.z),v=(.18+n()*.34)*(.58+p)*(.75+m*.55),y=N(l*.24,u*3)+.21*n()>.61,b=Z(e.gorge||e.andes?y?10201154:7836996:y?s?13018465:14006377:o?8687684:10791256,.73+n()*.64);c.add(g.x,x-v*.18,g.z,0,n()*rt,0,v,v,v,b,.31)}}c.finish(null)}function K0(e){e.stones?vh(e):X0(e),Br(e),e.hamlet&&Ur(e),e.steppe&&Ir(e),H0(e),Q0(e),$0(e),qr(e)}function Ua(e,t,o,s=.28){const n=Y0(e,e.texture(t));return n.alphaMap=e.texture(o,!0),n.alphaTest=s,n.alphaMap.anisotropy=2,n.map.anisotropy=2,n}function Ia(e){const t=[],o=[],s=[],n=[],a=et(4321),i={fir:[[308,798,668,407],[644,386,978,27],[177,320,440,40]],rowan:[[168,487,1012,17],[1008,1016,268,595]],fern:[[76,979,259,92],[292,808,485,16],[711,922,868,98]],herb:[[505,872,652,316],[681,849,822,417],[834,844,976,372]]};function r(h,f,c,l,d,u,p,m,g,x){const v=i[e],[y,b,w,M]=v[Math.floor(a()*v.length)],k=Math.cos(l),z=Math.sin(l),C=Math.cos(g),_=Math.sin(g),S=e==="fern"||e==="herb"?2:1,A=t.length/3;for(let D=0;D<=S;D++){const P=D/S,j=(.56+P*.49)*x,T=f+u*P+m*4*P*(1-P);for(const L of[-1,1]){const F=L*p*.5;t.push(h+d*P*k+F*z*C,T+F*_,c+d*P*z-F*k*C),e==="rowan"?o.push((y+(w-y)*P)/1024,1-(L<0?b:M)/1024):o.push((L<0?y:w)/1024,1-(b+(M-b)*P)/1024),n.push(j,j,j)}if(D){const L=A+(D-1)*2;s.push(L,L+1,L+2,L+2,L+1,L+3)}}}if(e==="fir")for(let h=0;h<78;h++){const f=(h+a())/78,c=.161+.803*f,l=h*2.399+a()*.62,d=(.148-.118*f)*(.76+a()*.46),u=d*(.35*f-.24-.24*a()),p=(.79+a()*.46)*(1+f*.24);r(0,c,0,l,d,u,d*.68,-d*.087,(a()-.5)*1.44,p);for(let m of[-1,1]){const g=d*.37;r(Math.cos(l)*g,c+u*.47,Math.sin(l)*g,l+m*.41,d*.56,u*.56,d*.46,0,m*(.4+a()*.85),p)}}else if(e==="rowan")for(let h=0;h<41;h++){const f=h*2.4+a()*.35,c=h/41,l=.42*Math.sqrt(1-(2*c-1)**2)*(.73+.34*a()),d=.29+c*.6;r(0,d,0,f,l,.06,.22,.025,.75-a()*1.5,.85);for(let u of[-1,1]){const p=l*.62;r(p*Math.cos(f),d+.06,p*Math.sin(f),f+u*(.45+a()*.54),.16+a()*.12,a()*.12-.05,.14,0,u*a()*1.4,.75+.63*a())}}else{const h=e==="fern";for(let f=0;f<(h?13:14);f++){const c=a(),l=2.4*f+a()*.5,d=(.22+c*(h?.62:.49))*(.58+a()*.5),u=(.92-(h?.77:.52)*c)*(.59+a()*.49),p=(h?.27:.191)*(.81+.42*a());r(0,.01,0,l,d,u,p,.058+c*(h?.26:.1),a()*1.8-.9,.76+a()*.63)}}return dt(t,s,n,o)}function Z0(e){const o=new Uint8Array(4096);for(let i=0;i<32;i++)for(let r=0;r<32;r++){const h=((r+.5)/32*2-1)**2+((i+.5)/32*2-1)**2;o.set([255,255,255,Math.round(255*it(1-h)**2.1)],(i*32+r)*4)}const s=new me(o,32,32);s.magFilter=s.minFilter=Wt,s.needsUpdate=!0;const n=new ae({map:s,color:1445640,transparent:!0,opacity:.36,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),a=new Bt(1,1).rotateX(-Math.PI/2);return Io(e,a,n,64,48,{receive:!1})}function Q0(e){const{track:t,forest:o,alpine:s}=e,n=et(t.length*22),a=Ua(e,"/ground/shrub_02_diff.webp","/ground/shrub_02_alpha.webp"),i=Io(e,Ia("herb"),a,64,39),r=Ua(e,"/ground/fern_02_diff.webp","/ground/fern_02_alpha.webp",.22),h=Io(e,Ia("fern"),r,64,39),f=Z0(e),c=t.width*.5;for(let l=-22;l<t.length+23;l+=e.steppe?1.32:e.gorge?.593:o?1.01:.95){const d=t.sample(l);for(const u of[-1,1]){const p=N(l*.1,u*3);if(p<.15||n()>.25+p)continue;const m=n()<(e.steppe?.045:e.gorge?.81:o?.73:s?.024:.41),g=c+1.57+n()**1.67*(o?5.36:s?3.9:4.7);if(t.gallery&&l>t.gallery[0]-2&&l<t.gallery[1]+2&&g<6.82)continue;const x=it(N(l*.061,u*3.4)*1.06+n()*.39-.27),v=!e.gorge&&!e.andes&&x>.67,y=e.gorge||e.andes?new ht().setRGB(.76+x*.56,1.56-.41*x,.72-.27*x):v?new ht().setRGB(2.48,1.06-.65*x,.26):new ht().setRGB(.94+x*1.42,1.42-x*.46,.8-x*.62),b=(.48+p*.64+n()*.31)*(e.steppe?.57:s?.52:o?1.07:.96),w=2+Math.floor(p*5);for(let M=0;M<w;M++){const k=H(d,u*(g+n()*1.12-.56),0,n()*2.94-1.47),z=e.ground(k.x,k.z),C=(.54+n()*.72)*b*(m?1.18:1),_=C*(.82+n()*.45),S=n()*rt,A=n()*.27-.13,D=n()*.25-.12,P=.71+n()*.77,j=Math.hypot(e.ground(k.x+.52,k.z)-z,e.ground(k.x,k.z+.52)-z);if(!(j>.46)&&!e.survey?.lawn?.(k.x,k.z)&&!(e.andes&&(!e.track.hills||e.track.grazed)&&P<1.36)&&((m?h:i).add(k.x,z-(.075+.31*j)*C,k.z,A,S,D,_,C,_,y.clone().multiplyScalar(P)),C>.41)){const T=_*(m?1.31:1.04);f.add(k.x,z+.019,k.z,0,S,0,T,1,T,null,.5)}}}}i.finish(null),h.finish(null),f.finish(null)}function J0(e){const t=(n,a,i=0)=>new K((n-125)*.75-16+.8*i,a,-n+.6*i),o=[-295,-130,-48,92,171,291,394,489,575].map((n,a)=>{const i=t(n,0);return[n,e(i.x,i.z)+[19,31,42,37,29,33,45,36,19][a]]});function s(n){let a=1;for(;a<o.length-1&&o[a][0]<n;)a++;const[i,r]=o[a-1],[h,f]=o[a],c=(n-i)/(h-i);return tt(r,f,c)-(h-i)*c*(1-c)*.098}for(let n=1;n<o.length;n++){const a=o[n-1][0],i=o[n][0];let r=0;for(let h=a;h<=i;h+=2){const f=s(h);for(const c of[-1,1])for(const l of[-1.6,1.6]){const d=t(h+l,f,c*4.9);r=Math.max(r,e(d.x,d.z)+16-f)}}o[n-1][1]+=r,o[n][1]+=r}return{at:t,height:s,nodes:o}}function td(e){const{at:t,height:o,nodes:s}=J0(e.ground),n=e.details,a=5725788,i=4602930,r=3224880,h=-Math.atan(.75),f=(p,m)=>e.cables.run(p,m);for(const[p,m]of s){const g=t(p,0),x=e.ground(g.x,g.z)-5.8,v=Math.ceil((m-x)/4.3),y=b=>{const w=b/v,M=tt(2.42,.84,w);return[[-1,-1],[-1,1],[1,1],[1,-1]].map(([k,z])=>t(p+k*M*.8,tt(x,m-.8,w),z*M))};for(let b=0;b<v;b++){const w=y(b),M=y(b+1);for(let k=0;k<4;k++){const z=(k+1)%4;if(n.beam(w[k],M[k],.166,.166,a),n.beam(M[k],M[z],.088,.088,a),n.beam(w[b%2?k:z],M[b%2?z:k],.092,.092,a),n.beam(w[b%2?z:k],M[b%2?k:z],.062,.062,a),b%3===0&&n.box(M[k],.26,.33,.23,h,i),!b){const C=w[k].clone();C.y=e.ground(C.x,C.z)-.61,n.box(C,.92,2.4,.91,h,8683640)}}}for(const b of[-1,1]){const w=t(p+.77,x,b*.245),M=t(p+.77,m+.42,b*.245);n.beam(w,M,.061,.061,r);for(const k of[-1,1]){const z=t(p+.54*k,m-.29,4.52*b),C=t(p+.54*k,m-.29,-4.52*b);n.beam(z,C,.156,.23,a),n.beam(t(p+.58*k,m-3.57,.77*b),t(p+.58*k,m-.29,4.07*b),.178,.18,a);for(let _=0;_<4;_++){const S=t(p+.62*k,m-.31,b*(.66+_*1.17));n.beam(S,S.clone().add(new K(0,1.06,0)),.047,.048,i)}f([t(p+.62*k,m+.72,b*.65),t(p+.62*k,m+.72,b*4.15)],.057)}n.beam(t(p-1.6,m-.135,b*3.5),t(p+1.6,m-.135,b*3.5),.44,.244,r);for(const k of[-1,1])n.box(t(p+k,m-.12,3.5*b),.53,.39,.39,h,7564635)}for(let b=x;b<m+.46;b+=.46)n.beam(t(p+.77,b,-.248),t(p+.77,b,.248),.029,.035,i);n.box(t(p,m-.45),1.69,.122,8.56,h+Math.PI*.5,a)}for(const p of[-1,1])for(let m=1;m<s.length;m++){const g=s[m-1][0],x=s[m][0];for(const[v,y]of[[0,.057],[.216,.024]]){const b=[];for(let w=0;w<=24;w++){const M=tt(g,x,w/24);b.push(t(M,o(M)-v,p*3.5))}f(b,y)}}const c=(p,m)=>{const g=new $t,x=new $t,v=new $t;g.add(x,v),g.rotation.y=h;const y=F=>new Fs({lampUniforms:e.lampUniforms,put(R){R.layers.enable(mt),F.add(R)}}),b=y(x),w=y(v);b.box([0,.146,0],.28,.19,2.87,0,r);for(const F of[-1.24,-.93,-.62,.62,.93,1.24]){b.box([0,.071,F],.325,.18,.22,0,a);for(const R of[-1,1])b.box([R*.17,.083,F],.046,.102,.107,0,i)}b.box([-.16*m,-.032,0],.22,.58,.67,0,r),b.finish();const M=13904151,k=15873569,z=2105889,C=15129791,_=(F,R,B,U,I,q,W)=>w.box([F,R,B],U,I,q,0,W),S=(F,R,B,U=r)=>w.beam(F,R,B,B,U);for(const F of[-1,1])S([-.27*m,-.12,F*.21],[0,-2.98,F*.74],.119),S([0,-1.69,F*.47],[.83*F,-3.02,F*1.17],.068);S([-.27*m,-.15,.22],[-.27*m,-.15,-.22],.149),S([-.17*m,-1.11,.41],[-.17*m,-1.11,-.41],.095),_(.03,-2.98,0,1.26,.194,1.91,a);const A=(F,R,B,U)=>[[R-U,F,B],[-R+U,F,B],[-R,F,B-U],[-R,F,-B+U],[-R+U,F,-B],[R-U,F,-B],[R,F,-B+U],[R,F,B-U]],D=[[-3.02,1.06,1.47,.24,C],[-3.14,1.29,1.71,.32,M],[-3.33,1.28,1.71,.31,z],[-3.38,1.279,1.72,.31,2307384],[-4.47,1.334,1.789,.328,k],[-4.59,1.335,1.789,.328,C],[-4.69,1.337,1.786,.329,M],[-5.34,1.275,1.722,.312,9312526],[-5.54,1.015,1.51,.27,a],[-5.61,1,1.49,.27,r]],P=D.map(F=>A(...F));for(let F=0;F<D.length-1;F++){const R=P[F],B=P[F+1],U=F===3;for(let I=0;I<8;I++){const q=(I+1)%8;if(w.face(R[I],R[q],B[q],B[I],U?I%2?3953493:1780532:D[F][4]),U&&(S(R[I],B[I],.067,M),!(I%2))){const W=(E,V)=>E[I].map((G,X)=>tt(G,E[q][X],V));for(const E of[.33,.67])S(W(R,E),W(B,E),.036,a)}}}_(0,-5.585,0,1.95,.069,2.98,z);for(const F of[-.77,0,.77])_(F,-5.64,0,.105,.093,2.83,r);for(const F of[-1.09,-.25,.25,1.09])_(0,-5.65,F,2.03,.12,.103,z);for(const F of[-1,1]){_(1.33*F,-4.67,0,.043,.039,2.774,a),_(0,-4.66,1.78*F,1.97,.048,.045,a);for(const R of[-.51,0,.51])S([1.278*F,-3.26,R],[1.317*F,-5.33,R],.044,z);S([1.339*F,-4.64,.108],[1.317*F,-4.99,.108],.046,C)}w.finish();const j=Ve(128,128,F=>{F.fillStyle="#cc271f",F.fillRect(0,0,128,128),F.fillStyle="#fff4d7",F.font="bold 112px sans-serif",F.textAlign="center",F.fillText(p,64,106)},!1),T=new J(new Bt(.53,.53),new xt({map:j}));T.position.set(0,-5,1.764),T.rotation.x=-.096,T.layers.enable(mt),v.add(T);const L=T.clone();return L.position.z*=-1,L.rotation.set(-.096,Math.PI,0,"YXZ"),v.add(L),g.name="Bâlea • "+p,e.group.add(g),(F,R)=>{g.position.copy(t(F,o(F),m*3.5)),x.rotation.x=Math.atan2(o(F+1.3)-o(F-1.3),3.25),v.rotation.z=.017*Math.sin(R*1.16+p)+.007*Math.sin(F*.26),v.rotation.x=.01*Math.cos(R*.88+F*.14)}},l=c(1,1),d=c(2,-1);let u=0;e.move=(p,m)=>{u=m??u+p;const g=404*Math.sin(.0092*u-.066);l(140+g,u),d(140-g,u)},e.move(0)}const ed=`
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
  }`,od=`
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
  }`;function sd(e){const t=[],o=[],s=[],n=[],a=[];function i(h,f){for(let c=0;c<h.length;c++){const l=t.length/3,d=h[c],u=h[Math.max(0,c-1)],m=h[Math.min(h.length-1,c+1)].clone().sub(u).normalize();for(const g of[-1,1])d.toArray(t,t.length),m.toArray(o,o.length),s.push(g),n.push(f);c&&a.push(l-2,l-1,l,l,l-1,l+1)}}function r(){if(!a.length)return;const h=new Xt,f=(p,m,g)=>h.setAttribute(p,new wt(m,g));f("position",t,3),f("along",o,3),f("across",s,1),f("gauge",n,1),h.setIndex(a),h.computeBoundingSphere();const c=new pt,l=new Yt,d=new At({vertexShader:ed,fragmentShader:od,uniforms:{pixels:{value:c},cableShade:{value:new ht(2633262)},fogRate:{value:e.climate.density}},transparent:!0,depthWrite:!1,side:at});d.forceSinglePass=!0;const u=new J(h,d);u.name="Suspended cables",u.layers.enable(mt),u.onBeforeRender=p=>{p.getCurrentViewport(l),c.set(Math.max(1,l.z),Math.max(1,l.w))},e.put(u,660)}return{run:i,finish:r}}function nd(e){const t=[],o=e.index.array,s=e.attributes.position,n=new K;for(let a=0;a<o.length;a+=288){const i=Math.min(a+288,o.length),r=new xo;for(let h=a;h<i;h++)r.expandByPoint(n.fromBufferAttribute(s,o[h]));t.push({i:a,end:i,bounds:r})}return t}function ad({beds:e,models:t,cell:o},s){const n=new Ce,a=new WeakMap,i=new Mi,r=new K,h=t.map(c=>{if(!c)return null;const l=new xo;for(const u of[c.wood,c.crown])u.boundingBox||u.computeBoundingBox(),l.union(u.boundingBox);const d=Math.max(-l.min.x,l.max.x,-l.min.z,l.max.z);return{box:l,reach:d,wood:c.wood,crown:c.crown}});let f=0;for(const c of e.values())for(const l of c){const d=h[l.kind];d&&(f=Math.max(f,d.reach*Math.max(l.width,l.depth)+l.h*Math.abs(l.lean)*1.1))}return(c,l,d)=>{const u=Math.floor((c.min.x-f)/o),p=Math.floor((c.max.x+f)/o),m=Math.floor((c.min.z-f)/o),g=Math.floor((c.max.z+f)/o),{x,z:v}=l.origin,{x:y,z:b}=l.direction,w=d.distanceTo(l.origin),M=1/Math.max(1e-8,y*y+b*b);for(let k=u;k<=p;k++)for(let z=m;z<=g;z++){const C=e.get(k*65536+z);if(C)for(const _ of C){const S=h[_.kind];if(!S)continue;const A=S.reach*Math.max(_.width,_.depth)+_.h*Math.abs(_.lean)*1.1,D=_.x-x,P=_.z-v,j=Math.min(w,Math.max(0,(D*y+P*b)*M));if((D-y*j)**2+(P-b*j)**2>A*A)continue;let T=a.get(_);if(T||(n.position.set(_.x,_.y,_.z),n.rotation.set(0,_.a,_.lean,"YXZ"),n.scale.set(_.width,_.h,_.depth),n.updateMatrix(),T={box:S.box.clone().applyMatrix4(n.matrix),inverse:n.matrix.clone().invert()},a.set(_,T)),!c.intersectsBox(T.box)||!l.intersectsBox(T.box))continue;i.copy(l).applyMatrix4(T.inverse),r.copy(d).applyMatrix4(T.inverse);const L=r.distanceToSquared(i.origin)*(1-.05/w)**2;if(s(S.wood,i,L)||s(S.crown,i,L,j<4?1:2))return!0}}return!1}}function id(e){const t=new WeakMap,o=new Mi,s=new K,n=new K,a=new K,i=new K,r=new xo,h=e.group.children.filter(d=>d.isMesh&&!d.isInstancedMesh&&d.geometry.index&&(d.userData.obstacle||d.castShadow&&!d.material.transparent));function f(d,u,p,m=1){t.has(d)||t.set(d,nd(d));const g=d.attributes.position,x=d.index.array;for(const v of t.get(d))if(!(u===o&&!v.bounds.intersectsBox(r))&&u.intersectsBox(v.bounds)){for(let y=v.i;y<v.end;y+=3)if(s.fromBufferAttribute(g,x[y]),n.fromBufferAttribute(g,x[y+1]),a.fromBufferAttribute(g,x[y+2]),!(!u.intersectTriangle(s,n,a,!1,i)||u.origin.distanceToSquared(i)>=p)&&--m===0)return!0}return!1}const c=e.woodland&&ad(e.woodland,f);function l(d,u){const p=u.distanceTo(d);if(p<.12)return!1;const m=(p-.05)**2;o.origin.copy(d),o.direction.subVectors(u,d).normalize();for(let g=.1;g<p-.16;g+=g<2?.36:.74)if(i.copy(d).addScaledVector(o.direction,g),i.y<e.ground(i.x,i.z)+.037)return!0;r.makeEmpty().expandByPoint(d).expandByPoint(u);for(const g of h){const x=g.geometry;if(!(x.boundingSphere&&!r.intersectsSphere(x.boundingSphere))&&f(x,o,m))return!0}return c?c(r,o,u):!1}return l}class rd{constructor(){this.items=[],this.drawn=[],this.shapes=new Set}register(t,o){o&&this.shapes.add(o),this.items.push({mesh:t,main:t.geometry,proxy:o})}enter(){for(const t of this.items){const{mesh:o,proxy:s}=t;o.visible&&(this.drawn.push(t),s?o.geometry=s:o.visible=!1)}}leave(){for(const{mesh:t,main:o}of this.drawn)t.geometry=o,t.visible=!0;this.drawn.length=0}dispose(){for(const t of this.shapes)t.dispose();this.shapes.clear(),this.items.length=0,this.drawn.length=0}}function cd(e,t,o=ki(t),{survey:s,stones:n,wood:a,trees:i,yards:r,faces:h,textures:f="full"}={}){const c=new $t,l=[];c.name="Stage "+t.name,e.add(c);const d=new di().setURLModifier(Tn),u=new Promise((g,x)=>{d.onLoad=g,d.onError=()=>x(new Error("A surface texture could not be decoded"))});d.itemStart("stage");const p={track:t,scene:e,group:c,climate:o,loader:d,textures:f,survey:s,stones:n,wood:a,trees:i,yards:r,alpine:t.id==="balea",forest:t.id==="santa",gorge:t.id==="bicaz",steppe:t.id==="dobrogea",andes:!!t.andes,gravel:t.surface==="gravel"&&!t.andes,buildings:[],sightLines:[],mirrorDetail:new rd,shadowCentre:new pt(.5,.5),range:t.id==="balea"?1020:t.id==="santa"?365:t.id==="bicaz"?538:t.id==="dobrogea"?1230:t.andes?900:730,rand:et(t.length+961),put(g,x,v=!1,y=1/0,b=!1){const w=g.boundingSphere||g.geometry.boundingSphere,M=g.layers.mask&(1<<mt|1<<Wo),k=(y+w.radius)**2,z=g.material.userData?.rooted;l.push({mesh:g,range:x,always:v,block:b,rooted:z,center:w.center,radius:w.radius,nearSq:k,reflected:M}),g.matrixAutoUpdate=!1,c.add(g)}};p.details=new Fs(p),p.cables=sd(p),Bc(p),t0(p),m0(p),p.course=new Uc(p.ground,p.creek),p.course.paved=s?.paved,p.course.traffic=s?.traffic,C0(p),$h(p),K0(p),p.alpine&&td(p),p.cables.finish(),p.details.finish(),t.layby||(p.course.crowd=Jh(t,p.course),h&&C1(p,h)),p.moveProps=Ic(p.course),d.itemEnd("stage");let m;return{ready:u,receiveLamps:(g,x)=>ft(g,p,x),fitLighting:p.fitLighting,lamps:p.lampUniforms,shadowCentre:p.shadowCentre,blocked(g,x){return m??=id(p),m(g,x)},track:t,ground:p.ground,course:p.course,reflectionFar:s?4200:165,prepare(g){p.prepareWoodland?.(g)},capturing(g){p.captureSky(g),p.captureTrees(g)},rearView(g){g&&p.shallows?.reset(),p.captureTrees?.(g),g?p.mirrorDetail.enter():p.mirrorDetail.leave()},paths:p.paths,follow(g){p.paths=g,g?.show()},shallows:p.shallows,reflect(g,x,v,y,b,w=0,M=!0){p.shallows?.capture(g,p,x,v,y,b,w,M)},update(g,x,v,y,b,w,M,k){!w.excursion&&!w.field&&p.paths?.update(g,w,w.lapStart),p.moveProps?.(w.wreckage,w.debris),p.disturbStream?.(w.excursion,w.time),p.moveRails?.(w.barriers,w.time),p.moveCrowd?.(v,b,w,y),p.updateSky?.(),p.move?.(x,w.rainClock),p.waveFlags?.(g,w.rainClock),p.aimLights(x,b,w,M,k),p.updateWoodland?.(x,v,y,w.rainClock,M===2&&(w.excursion||w.field)?v.position.distanceTo(b.position)-1.12:0),p.shallows?.reset();const z=Vr(p,v,y),{distance:C}=Rn(y),_=Vc[C],S=qc[C];p.edge&&(p.edge.value=S);for(const A of l){const D=(A.block?Math.min(A.range,S):A.range*(A.always?1:A.rooted?z:_))+A.radius,P=v.position.distanceToSquared(A.center);A.mesh.visible=P<D*D,A.reflected&&A.nearSq!==1/0&&(P<A.nearSq?A.mesh.layers.mask|=A.reflected:A.mesh.layers.mask&=~A.reflected)}},dispose(){p.mirrorDetail.dispose(),p.shallows?.dispose(),p.cloudField?.dispose(),p.cover?.dispose(),p.scarp?.map.dispose(),p.trackTextures?.dispose(),p.disposeWoodland?.();const g=new Set;p.disposeCrowd?.(g),c.traverse(x=>{if(!(!x.isMesh&&!x.isPoints)){g.add(x.geometry),g.add(x.material),x.material.map&&g.add(x.material.map);for(const v of Object.values(x.material))v?.isTexture&&!v.isRenderTargetTexture&&g.add(v);for(const v of Object.values(x.material.uniforms||{}))v?.value?.isTexture&&v.value!==e.environment&&!v.value.isRenderTargetTexture&&g.add(v.value);x.material.uniforms?.pattern&&g.add(x.material.uniforms.pattern.value),x.isInstancedMesh&&g.add(x)}});for(const x of g)x.dispose();e.remove(c)}}}const be=577,qa=(be-1)*.5;function ld(e,t){if(e.byteLength!==be*be*2)throw Error("Missing terrain heights");const o=new DataView(e);return function(n,a){const i=ct(n/16+qa,0,be-1),r=ct((a+864)/16+qa,0,be-1),h=Math.min(Math.floor(i),be-2),f=Math.min(Math.floor(r),be-2),c=(f*be+h)*2,l=c+be*2,d=fe(o.getUint16(c,!0),o.getUint16(c+2,!0),i-h),u=fe(o.getUint16(l,!0),o.getUint16(l+2,!0),i-h);return fe(d,u,r-f)*.125-t}}function fd(e){if(e.byteLength!==1024*1024)throw Error("Missing mountain relief");const t=new Uint8Array(e);return function(s,n){const a=s/6+511.5,i=(n+864)/6+511.5,r=Math.min(a,i,1023-a,1023-i);if(r<=0)return 0;const h=Math.floor(a),f=Math.floor(i),c=h+1024*f,l=fe(t[c],t[c+1],a-h),d=fe(t[c+1024],t[c+1025],a-h);return(fe(l,d,i-f)-128)*.25*Math.min(1,r/24)}}const hd={balea:["/topography/balea.bin","/topography/balea-land.bin","/topography/balea-relief.bin"],apuseni:["/topography/apuseni.bin","/topography/apuseni-land.bin"],bicaz:["/topography/bicaz.bin","/topography/bicaz-land.bin"],dobrogea:["/topography/dobrogea.bin","/topography/dobrogea-land.bin"]},nn=new Map;let an;async function dd(e,t){return Ne(e,"Terrain unavailable for "+t)}async function ud(e){if(e.andes)return an?.track!==e&&(an={track:e,survey:await Er(e)}),an.survey;const t=hd[e.id];if(!(!t||e.layby)){if(!nn.has(e.id)){const[o,s,n]=await Promise.all(t.map(i=>dd(i,e.name))),a=ld(o,e.startAltitude);if(s.byteLength!==640*640*2)throw Error("Missing ground cover");a.land=new Uint8Array(s),n&&(a.incise=fd(n)),nn.set(e.id,a)}return nn.get(e.id)}}class cr{constructor(t,o,s=!1,n){this.showcase=s;const a=this.count=Math.floor((s?29800:8700)*(.36+.64*o.rain)),i=et(3157),r=new pi;r.setAttribute("position",new wt([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),r.setIndex([0,1,2,2,1,3]),r.setAttribute("drop",new Ze(Float32Array.from({length:4*a},i),4));const h=new Yt(0,0,0,-1),f=new pt;if(n?.gallery){const[d,u]=n.gallery,p=n.sample((d+u)*.5);h.set(p.x,p.z,p.y,(u-d)*.5+.24),f.set(Math.sin(p.heading),-Math.cos(p.heading))}this.uniforms={spanGallery:{value:h},galleryAxis:{value:f},time:{value:0},screen:{value:new pt},wind:{value:o.wind},shutter:{value:s?.015:.016},strength:{value:o.rain},travel:{value:new K},pan:{value:new K},lightGain:{value:s?1.52:1.04},lamp:{value:new St},lit:{value:1},head:{value:new K(.55,.617,-2.035)},beams:{value:new pt(1,1)}};const c=new At({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:at,vertexShader:`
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
        }`});c.forceSinglePass=!0;const l=this.mesh=new J(r,c);l.frustumCulled=!1,l.renderOrder=10,t.add(l)}update(t,o,s,n,a,i,r=!0,h=null,f=!1,c=null){const l=this.uniforms;if(this.mesh.geometry.instanceCount=Math.floor(this.count*(s==="high"?1:s==="medium"?.67:.35)),this.clock=i?.wiper?.clock??(this.clock??0)+o,this.shutter??=l.shutter.value,l.time.value=this.clock+(h?.time||0),l.shutter.value=h?.0015:this.shutter,n.getDrawingBufferSize(l.screen.value),l.travel.value.set(i?.v||0,0,-(i?.u||0)).applyQuaternion(a.quaternion),l.pan.value.set(0,0,0),f){const d=l.pan.value.subVectors(a.position,t.position);d.y+=.786;const u=Math.max(1,d.lengthSq());d.cross(l.travel.value).multiplyScalar(1/u),l.travel.value.set(0,0,0)}if(c){l.lamp.value.copy(c.lampFrame.value),l.head.value.copy(c.headPosition.value);const d=c.bulbsOn.value;l.beams.value.set(d.x,d.y)}else l.lamp.value.compose(a.position,a.quaternion,a.scale).invert(),l.beams.value.set(1,1);l.lit.value=r?1:0}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}({...zi.santa});const Et={middle:-11,wide:51,high:47,x:.75,y:.6},De=Math.PI/180,Va=(e,t)=>t*e+(1-t)*e*e*e,pd=(e,t)=>[(Et.middle+Et.wide*Va(2*e-1,Et.x))*De,Et.high*Va(2*t-1,Et.y)*De],io=e=>"("+e.toFixed(6)+")",md=`
  vec3 heading(vec2 q){
    vec2 t=q*2.-1.,k=vec2(${Et.x},${Et.y});
    vec2 a=k*t+(1.-k)*t*t*t;
    float az=${io(Et.middle*De)}+${io(Et.wide*De)}*a.x,el=${io(Et.high*De)}*a.y;
    return vec3(sin(az)*cos(el),sin(el),-cos(az)*cos(el));
  }
  // The way back: solves the cubic for the place that shows a heading.
  vec2 placeOf(vec3 d){
    vec2 a=vec2((atan(d.x,-d.z)-${io(Et.middle*De)})/${io(Et.wide*De)},asin(clamp(d.y,-1.,1.))/${io(Et.high*De)});
    vec2 k=vec2(${Et.x},${Et.y}),p=k/(1.-k),m=2.*sqrt(p/3.);
    return m*sinh(asinh(3.*a/(1.-k)/(p*m))/3.)*.5+.5;
  }`,ts={...zi.avenueDusk,wetness:1,shaft:0,rain:1,wind:2.4};function gd({ancho:e,alto:t,ojo:o,frente:s},n){const a=new Xt,i=new Float32Array(3*e*t),r=[];for(let h=0;h<t;h++)for(let f=0;f<e;f++){const c=h*e+f,[l,d]=pd(f/(e-1),h/(t-1)),u=Math.exp(n[c]/65535*Math.log(400)),p=u*Math.cos(d);i[3*c]=o[0]+Math.sin(s+l)*p,i[3*c+1]=o[1]+Math.sin(d)*u,i[3*c+2]=o[2]-Math.cos(s+l)*p,f&&h&&r.push(c-e-1,c-e,c,c-e-1,c,c-1)}return a.setAttribute("position",new Pt(i,3)),a.setIndex(new Pt(new Uint32Array(r),1)),a}function xd(e){const t=new DataView(e).getUint32(0,!0);return{place:JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),distances:new Uint16Array(e.slice(4+t))}}function vd(e,t){return new At({name:"Cover",fog:!1,side:at,uniforms:{picture:{value:e},eye:{value:new K(...t.ojo)},ahead:{value:t.frente},toCar:{value:new St},axles:{value:new pt},reach:{value:2},lamp:{value:new K},mirror:{value:null},toMirror:{value:new St},time:{value:0}},vertexShader:`
      varying vec3 at;
      void main(){at=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      varying vec3 at;
      uniform sampler2D picture,mirror;uniform vec3 eye,lamp;uniform float ahead,time,reach;uniform vec2 axles;
      uniform mat4 toCar,toMirror;
      ${md}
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
      }`})}const Ea=async(e,t)=>{const o=await new Ke().loadAsync(Tn(e));return o.colorSpace=t,o};class bd{constructor(){this.camera=new Te(30,1,.075,900),this.eye=new Te,this.offset=this.target=0,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.clock=this.gap=0,window.addEventListener("pointermove",t=>{!this.reduced&&!Vt&&(this.target=(t.clientX/innerWidth-.5)*.09)})}async prepare(){const[t,o,s]=await Promise.all([Ea("/circunvalar/titulo.webp",Wc),Ea("/circunvalar/titulo-alrededor.webp",Ht),Ne("/circunvalar/titulo.bin","Title scene could not be loaded")]),{place:n,distances:a}=xd(s),i=this.scene=new Je;this.place=n,o.mapping=jn,i.environment=o,i.environmentIntensity=1.15,i.fog=new Un(ts.fog,1e-6),this.picture=t,t.anisotropy=4,this.ground=new J(gd(n,a),vd(t,n)),this.ground.frustumCulled=!1,this.rain=new cr(i,ts,!0),this.rain.uniforms.lightGain.value=4,this.rain.uniforms.shutter.value=.026;const r=this.sun=new Eo(ts.sunColor,1.5),h=new Eo(16767406,1.05);r.position.set(...n.sol).multiplyScalar(50),h.position.set(-9,8,-5),i.add(this.ground,r,r.target,h,new Si(11120336,5917252,.8)),this.base=Math.hypot(n.ojo[0],n.ojo[2]),this.angle=Math.atan2(-n.ojo[0],-n.ojo[2])}upload(t){const{capabilities:o}=t,s=o.maxTextureSize;Ec||(o.maxTextureSize=Math.max(s,2048)),t.initTexture(this.picture),o.maxTextureSize=s}async show(t,o,s,n,a,i){if(this.ready??=this.prepare().catch(d=>{throw this.ready=null,d}),this.exterior=o,this.optics=a,this.quality=i,await this.ready,this.exterior!==o)return;this.upload(t),s!==this.car&&(this.halos?.dispose(),this.halos=new Ls(this.scene,s),this.car=s);const r=this.model=o.root,{track:h,wheelbase:f,halfLength:c=2}=s.dynamics,l=this.ground.material.uniforms;this.scene.add(r),r.visible=!0,r.rotation.set(this.place.cabeceo,0,this.place.balanceo,"YXZ"),r.position.set(0,.004,Math.max(0,c-2.2)).applyEuler(r.rotation),r.updateMatrixWorld(!0),l.toCar.value.copy(r.matrixWorld).invert(),l.axles.value.set(h/2,f/2),l.reach.value=c,l.lamp.value.fromArray(s.headlights?.[0]??[.53,.61,-2]),l.lamp.value.x=Math.abs(l.lamp.value.x),this.rain.uniforms.head.value.copy(l.lamp.value),this.offset=this.target=0,this.dirty=!0}mirror(t){const{eye:o,camera:s,model:n}=this,a=new K(0,1,0).applyQuaternion(n.quaternion),i=new K().setFromMatrixPosition(n.matrixWorld);if(!this.under){const u=t.extensions.has("EXT_color_buffer_float");this.under=new ke(Vt?512:1024,Vt?256:576,{type:u?Zt:Nc,generateMipmaps:!0,minFilter:ge})}const r=2*(s.position.dot(a)-i.dot(a)),h=new K(0,0,-1).transformDirection(s.matrixWorld).reflect(a);o.position.copy(s.position).addScaledVector(a,-r),o.up.set(0,1,0).transformDirection(s.matrixWorld).reflect(a),o.lookAt(h.add(o.position)),o.updateMatrixWorld(),o.projectionMatrix.copy(s.projectionMatrix),o.projectionMatrix.elements[8]*=-1,o.projectionMatrixInverse.copy(o.projectionMatrix).invert();const f=this.ground.material.uniforms,c=t.getRenderTarget(),l=t.getClearAlpha(),d=this.halos.group.visible;f.toMirror.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse),f.mirror.value=null,this.ground.visible=this.halos.group.visible=this.rain.mesh.visible=!1,t.setRenderTarget(this.under),t.setClearAlpha(0),t.clear(),t.render(this.scene,o),t.setRenderTarget(c),t.setClearAlpha(l),this.ground.visible=this.rain.mesh.visible=!0,this.halos.group.visible=d,f.mirror.value=this.under.texture}draw(t,o,s){if(this.gap+=s,!this.dirty&&!this.photo&&(this.reduced||this.gap<.029))return;this.photo=!1;const n=Math.min(this.gap,.083);this.gap=0,this.clock+=n,this.offset+=(this.target-this.offset)*(1-Math.exp(-4.2*n));const a=this.camera,i=this.angle+this.offset,r=this.base,h=o<=1.05,f=Math.max(h?Math.max(4.88,5.32*o):o<1.38?7.12:6.68,3.59*o),c=this.car.dynamics.halfLength>2.7?1.2:1,l=h?.036:o<1.38?.195:.178,d=h?Math.max(-.012,.12-.164*o):-.026;a.position.set(-Math.sin(i)*r,this.place.ojo[1],-Math.cos(i)*r),a.lookAt(0,this.place.mira,0),a.fov=ze.radToDeg(2*Math.atan(Math.min(f*c/(2*r*o),.95))),a.setViewOffset(o,1,-o*l,-d,o,1),a.updateMatrixWorld();const u={steer:.145,heave:0,time:this.clock*.33};this.ground.material.uniforms.time.value=this.clock,this.exterior.setFinish?.(null,1,.5,!0),this.exterior.update(u),this.halos.update(this.model,a,1,u,3,!0),this.rain.update(a,n,this.quality,t,this.model,null,!0),(!Vt||this.dirty)&&this.mirror(t),this.optics&&this.quality!=="low"?this.optics.draw(t,this.scene,a,this.sun,ts,{mode:3,focus:r-.4,aperture:.35,reset:this.dirty}):(t.clear(),t.render(this.scene,a)),this.dirty=!1}rest(){this.picture?.dispose(),this.under?.dispose(),this.under=null}}const Na=[[0,0],[-.25,.17],[.25,-.38],[-.375,-.054],[.125,.28],[-.125,-.26],[.375,.054],[-.32,.37],[.32,-.17]];function lr(e,t,o=1){if(!(t>0)||t>.107||!o)return 0;const s=ze.smoothstep(Math.abs(e),2.6,15);return Math.min(2.4,.0128*o*s/t)}const fr=`
  uniform bool activeHistory,seeCar;
  uniform mat4 worldPrevious,bodyPrevious,eyeToBody;
  uniform vec4 bodyBounds;
  bool carAt(vec4 p){
    if(!seeCar||p.z< -85.)return false;
    vec3 loc=(eyeToBody*p).xyz;
    return loc.y>.036&&loc.y<bodyBounds.y&&loc.z>bodyBounds.z&&loc.z<bodyBounds.w&&abs(loc.x)<bodyBounds.x;
  }
`,yd=fr+`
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
  }`,rn=()=>({value:new St}),Wa=()=>new ke(1,1,{depthBuffer:!1,type:Zt});class wd{constructor(){this.uniforms={history:{value:null},worldPrevious:rn(),bodyPrevious:rn(),eyeToBody:rn(),shutterJitter:{value:new pt},activeHistory:{value:!1},seeCar:{value:!1},bodyBounds:{value:new Yt},reconstruction:{value:0}},this.before=Wa(),this.after=Wa(),this.basis=new St,this.body=new St,this.lens=new St,this.position=new K,this.orientation=new ue,this.index=0,this.shiftX=0,this.shiftY=0,this.mode=-1}start(t,o,s,n,a,i=!1,r=s,h=n,f=1){const c=this.uniforms;t.updateMatrixWorld();const l=!i&&a===this.lastCar&&o===this.mode&&this.before.width===s&&this.before.height===n&&t.position.distanceToSquared(this.position)<12&&Math.abs(t.quaternion.dot(this.orientation))>.993;c.activeHistory.value=l,c.seeCar.value=!!a,a?.userData.shutterBounds?c.bodyBounds.value.copy(a.userData.shutterBounds):c.bodyBounds.value.set(.926,1.53,-2.21,2.31),this.index=l&&f>0?(this.index+1)%Na.length:0;const[d,u]=Na[this.index],p=f*d/r,m=f*u/h;c.shutterJitter.value.set(l?this.shiftX-p:0,l?this.shiftY-m:0),this.shiftX=p,this.shiftY=m,c.reconstruction.value=1-r/s,this.lens.copy(t.projectionMatrix),t.projectionMatrix.elements[8]+=2*p,t.projectionMatrix.elements[9]+=2*m,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),this.before.setSize(s,n),this.after.setSize(s,n),c.history.value=this.before.texture,l&&(c.worldPrevious.value.multiplyMatrices(this.basis,t.matrixWorld),a&&(a.updateMatrixWorld(),c.eyeToBody.value.copy(a.matrixWorld).invert().multiply(t.matrixWorld),c.bodyPrevious.value.multiplyMatrices(this.basis,this.body).multiply(c.eyeToBody.value)))}complete(t,o,s){this.basis.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s&&this.body.copy(s.matrixWorld),this.position.copy(t.position),this.orientation.copy(t.quaternion),t.projectionMatrix.copy(this.lens),t.projectionMatrixInverse.copy(this.lens).invert(),this.lastCar=s,this.mode=o;const n=this.before;this.before=this.after,this.after=n}dispose(){this.before.dispose(),this.after.dispose()}}function Md(e,t,o,s){return!Number.isFinite(e)||!(t>0)?0:Math.min(1.75,Math.abs(e)/t*o*lr(e,o,s))}class kd{constructor(){this.uniforms={wheelGeometry:{value:new Yt},hubMotion:{value:Array.from({length:4},()=>new Yt)},hubProjection:{value:new St},rolling:{value:!1}}}update(t,o,s,n,a){const i=this.uniforms;if(i.rolling.value=!1,!o||!s?.tyres||!(n>0)||!a)return;const{track:r,wheelbase:h,wheelRadius:f,tyreWidth:c=.164}=s.spec;i.wheelGeometry.value.set(r*.5,h*.5,f,c*.5);for(let l=0;l<4;l++){const d=Md(s.tyres[l].speed,f,n,a),u=s.wheelSteer[l];i.hubMotion.value[l].set(f+s.wheelDrop[l],Math.sin(u),Math.cos(u),d),d>.013&&(i.rolling.value=!0)}i.rolling.value&&i.hubProjection.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(o.matrixWorld)}}const zd=`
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
`;function Sd(){const o=new Float32Array(262144),s=et(3541);for(const[i,r]of[[4,.43],[8,.255],[16,.155],[32,.104],[64,.056]]){const h=Float32Array.from({length:i**3},s),f=64/i,c=i*i,l=Array.from({length:64},(u,p)=>{const m=Math.floor(p/f),g=p/f-m;return[m,(m+1)%i,g*g*(3-2*g)]});let d=0;for(const[u,p,m]of l)for(const[g,x,v]of l){const y=u*c+g*i,b=u*c+x*i,w=p*c+g*i,M=p*c+x*i,k=(1-v)*(1-m),z=v*(1-m),C=(1-v)*m,_=v*m;for(const[S,A,D]of l){const P=h[S+y]*k+h[S+b]*z+h[S+w]*C+h[S+M]*_,j=h[A+y]*k+h[A+b]*z+h[A+w]*C+h[A+M]*_;o[d++]+=r*(P+(j-P)*D)}}}const n=Uint8Array.from(o,i=>Math.min(255,Math.max(0,128+398*(i-.5)))),a=new Oc(n,64,64,64);return a.format=Bn,a.minFilter=a.magFilter=Wt,a.wrapR=a.wrapS=a.wrapT=ee,a.unpackAlignment=1,a.needsUpdate=!0,a}class _d{constructor(){const t=this.buffer=new ke(1,1,{type:Zt,depthBuffer:!1,minFilter:vn,magFilter:vn});this.uniforms={air:{value:t.texture},airSize:{value:new pt},banks:{value:Sd()},occluder:{value:null},toSun:{value:new St},eyeToWorld:{value:new St},hazeData:{value:new Yt},fogTint:{value:new ht},sunTint:{value:new ht}}}draw(t,o,s,n,a,i,r,h,f){const c=this.uniforms;if(!a.mist||!n.shadow.map||!t.shadowMap.enabled){c.hazeData.value.set(0,0,0,0);return}const l=a.mist<.001?5:3.5,d=Math.ceil(r/l),u=Math.ceil(h/l);this.buffer.setSize(d,u),To(this.buffer,f,.026),c.airSize.value.set(d,u),c.occluder.value=n.shadow.map.texture,c.toSun.value.multiplyMatrices(n.shadow.matrix,s.matrixWorld),c.eyeToWorld.value.copy(s.matrixWorld),c.hazeData.value.set(a.mist,a.mistSun,a.mistLift,a.seconds),c.fogTint.value.copy(i.color),c.sunTint.value.copy(n.color),t.setRenderTarget(this.buffer),t.render(o,s)}}const Cd=`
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
`,Pd=`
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
`,Ad=`
  varying vec2 uv0;
  void main(){
    uv0 = uv;
    gl_Position=vec4(position.xy,0.,1.);
  }
`,No=`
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
`,Dd=No+`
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
`,Td=No+fr+zd+Pd+`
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
`,jd=No+`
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
`;class Oa{constructor(t){const o=new Jn(1,1,ta);this.samples=Math.min(2,t.capabilities.maxSamples),this.level=0,this.sceneBuffer=new ke(1,1,{samples:this.samples,type:Zt,depthTexture:o}),this.shading=new ke(1,1,{depthBuffer:!1}),this.size=new pt,this.frames=new wd,this.wheels=new kd,this.mist=new _d,this.uniforms={...this.mist.uniforms,...this.wheels.uniforms,...this.frames.uniforms,lensShift:{value:new pt},cabin:{value:!1},inspection:{value:!1},radiance:{value:this.sceneBuffer.texture},contact:{value:this.shading.texture},depths:{value:o},texel:{value:new pt},slope:{value:new pt},clipPlanes:{value:new pt},light:{value:new K},shutter:{value:0},shafts:{value:0},wet:{value:0},focusMetres:{value:0},iris:{value:1}};const s=new Bt(2,2),n=(a,i)=>{const r=new At({vertexShader:Ad,fragmentShader:a,uniforms:this.uniforms,depthWrite:!1,depthTest:!1,toneMapped:i}),h=new J(s,r);h.frustumCulled=!1;const f=new Je;return f.add(h),f};this.ambient=n(Dd,!1),this.scatter=n(No+Cd,!1),this.accumulate=n(No+yd,!1),this.finish=n(Td,!0),this.interior=n(jd,!0),this.interior.children[0].material.transparent=!0}sampling(t){if(t===this.level)return;this.level=t;const o=t?0:this.samples;this.sceneBuffer.samples!==o&&(this.sceneBuffer.dispose(),this.sceneBuffer.samples=o)}draw(t,o,s,n,a,i){const{vehicle:r=null,mode:h,focus:f=0,car:c=null,reset:l=!1,dt:d=0,blur:u=1,band:p=null,level:m=0}=i;this.sampling(m);const g=this.uniforms;g.cabin.value=!1,g.inspection.value=!1,g.radiance.value=this.sceneBuffer.texture,g.depths.value=this.sceneBuffer.depthTexture,t.getDrawingBufferSize(this.size);const{x,y:v}=this.size,y=_i(m,x,v),b=Math.round(x*y),w=Math.round(v*y);this.frames.start(s,h,x,v,c,l,b,w,Gc(r?.speed)),this.sceneBuffer.setSize(b,w),this.shading.setSize(Math.ceil(x/2),Math.ceil(v/2)),To(this.sceneBuffer,p,.054),To(this.frames.after,p,.048),To(this.shading,p,.01),g.texel.value.set(1/b,1/w),g.lensShift.value.set(s.projectionMatrix.elements[8],s.projectionMatrix.elements[9]),g.slope.value.set(1/s.projectionMatrix.elements[0],1/s.projectionMatrix.elements[5]),g.clipPlanes.value.set(s.near,1-s.near/s.far),g.shutter.value=lr(r?.u??0,d,u),this.wheels.update(s,c,r,d,u),g.wet.value=a.wetness,g.focusMetres.value=f,g.iris.value=i.aperture??1,g.shafts.value=a.shaft,t.setRenderTarget(this.sceneBuffer),t.clear(),t.render(o,s),g.light.value.subVectors(n.position,n.target.position).transformDirection(s.matrixWorldInverse),this.mist.draw(t,this.scatter,s,n,a,o.fog,b,w,p),t.setRenderTarget(this.shading),t.render(this.ambient,s),t.setRenderTarget(this.frames.after),t.render(this.accumulate,s),this.frames.complete(s,h,c),g.texel.value.set(1/x,1/v),g.radiance.value=this.frames.before.texture,t.setRenderTarget(i.film?.frame||null),t.clear(),e1(t,this.finish,s,p)}drawInterior(t,o,s,n=!1){const a=this.uniforms,i=this.interiorBuffer??=new ke(1,1,{samples:this.samples,type:Zt,depthTexture:new Jn(1,1,ta)}),{x:r,y:h}=t.getDrawingBufferSize(this.size);i.setSize(r,h),this.shading.setSize(Math.ceil(r/2),Math.ceil(h/2)),To(this.shading,null),a.cabin.value=!0,a.inspection.value=n,a.lensShift.value.set(s.projectionMatrix.elements[8],s.projectionMatrix.elements[9]),a.radiance.value=i.texture,a.depths.value=i.depthTexture,a.texel.value.set(1/r,1/h),a.slope.value.set(1/s.projectionMatrix.elements[0],1/s.projectionMatrix.elements[5]),a.clipPlanes.value.set(s.near,1-s.near/s.far),t.setRenderTarget(i),t.setClearColor(0,0),t.clear(),t.render(o,s),t.setRenderTarget(this.shading),t.render(this.ambient,s),t.setRenderTarget(null),t.render(this.interior,s)}}function Fd(e,t){const o=e.target.position,{camera:s,mapSize:n}=e.shadow,a=new K().crossVectors(s.up,t).normalize(),i=new K().crossVectors(t,a).normalize();function r(h,f){const c=o.dot(h);o.addScaledVector(h,Math.round(c/f)*f-c)}r(a,(s.right-s.left)/n.x),r(i,(s.top-s.bottom)/n.y),e.position.copy(o).add(t)}function Ld(e,t,o){const{camera:s}=e.shadow,n=s.right-s.left,a=s.top-s.bottom,i=new K().crossVectors(s.up,t).normalize(),r=new K().crossVectors(t,i).normalize(),h=.05*Math.min(n,a),f=new K;return(c,l=!1)=>{const d=e.target.position,u=l||c.distanceToSquared(d)>h*h;return u&&(d.copy(c),Fd(e,t)),f.subVectors(c,d),o.set(.5+f.dot(i)/n,.5+f.dot(r)/a),u}}function Rd(e){const t=Lt(672,966,e)*(1-Lt(1009,1212,e)),o=Lt(1280,1460,e)*(1-Lt(1460,1635,e)),s=Lt(1590,1734,e)*(1-Lt(1755,1870,e)),n=Lt(1800,2300,e);return Math.min(1,.018+.112*t+.252*o+.58*s+.982*n)}class Bd{constructor(t,o,s,n,a){this.scene=s,this.track=t,this.base=o,this.sun=n,this.bounce=a,this.live={...o,seconds:0,opening:0,mist:0,mistLift:0,mistSun:0},this.cold=new ht(o.sunColor),this.warm=new ht(16762484),this.rainFog=new ht(o.fog),this.afterFog=new ht(9931895),this.blue=new ht(o.sky),this.fill=new ht(15000814),this.sample(0)}sample(t,o=0){const s=this.scene.fog,n=this.live,a=this.base;n.seconds=o;const i=this.track.sample(t);if(n.mistLift=i.y,this.track.id==="santa"&&!this.track.layby){const r=n.opening=Rd(t),h=Math.sqrt(r),f=Lt(696,954,t)*(1-Lt(1082,1357,t)),c=Lt(1960,2150,t)*(1-Lt(2310,2440,t));n.sun=a.sun+r*4.37,n.bounce=a.bounce-.27*r,n.environment=a.environment-.114*r,n.shaft=.042+.047*r,n.leaf=a.leaf+.076*r,n.mist=.00123+.0022*f+.0046*r+.0057*c,n.mistSun=.075+1.62*r,this.scene.environmentIntensity=n.environment,s.color.lerpColors(this.rainFog,this.afterFog,h*.91),s.density=a.density*(1-.49*r),this.sun.color.lerpColors(this.cold,this.warm,Math.min(1,h*1.38)),this.sun.intensity=n.sun,this.bounce.intensity=n.bounce,this.bounce.color.lerpColors(this.blue,this.fill,h)}else if(this.track.id==="bicaz"){const r=Lt(1010,1230,t)*(1-Lt(2710,2950,t)),h=Lt(316,336,t)*(1-Lt(392,411,t));n.opening=.54*(1-h),n.mist=(46e-5+.00117*r)*(1-.97*h),n.mistSun=.89+r*.33}else if(this.track.id==="apuseni")n.opening=.52,n.mist=79e-5,n.mistSun=.95;else if(this.track.id==="balea")n.mist=32e-5,n.mistSun=.28;else if(a.cloud){const r=Lt(a.cloud.from,a.cloud.full,i.y+this.track.datum);n.sun=a.sun+(a.cloud.sun-a.sun)*r,n.shaft=a.shaft*(1-.7*r),s.density=a.density+(a.cloud.density-a.density)*r*r,this.sun.intensity=n.sun}return n}}function Po(e,t){let o=0,s=1;for(;e>0;)s/=t,o+=s*(e%t),e=Math.floor(e/t);return o}function Ud(e,t,o,s){if(!e)return{time:0,lensX:0,lensY:0,pixelX:0,pixelY:0};const n=e+1>>1,a=e&1?1:-1,i=Math.PI*Po(n,3),r=o>0?a*t/(2e3*o)*Math.sqrt(Po(n,5)):0;return{lensX:r*Math.cos(i),lensY:r*Math.sin(i),pixelX:a*(Po(n,7)-.5),pixelY:a*(Po(n,11)-.5),time:s>0?a*.5*Po(n,2)/s:0}}function Id(e,t,o,s,n){e.translateX(t.lensX),e.translateY(t.lensY);const a=e.projectionMatrix.elements;a[8]+=2*t.pixelX/s-a[0]*t.lensX/o,a[9]+=2*t.pixelY/n-a[5]*t.lensY/o,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}const qd=`
  varying vec2 coord;
  void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
`,Vd=`
  uniform sampler2D frame;
  uniform float fraction;
  varying vec2 coord;
  void main(){
    gl_FragColor=vec4(texture2D(frame,coord).rgb,fraction);
  }
`,Ed=`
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
`;class Nd{constructor(){const t=()=>new ke(1,1,{depthBuffer:!1,type:Zt});this.frame=t(),this.image=t(),this.samples=0,this.uniforms={frame:{value:this.frame.texture},film:{value:this.image.texture},sensitivity:{value:1},fraction:{value:1}},this.quad=new Bt(2,2);const o=(s,n)=>{const a=new At({vertexShader:qd,fragmentShader:s,uniforms:this.uniforms,depthTest:!1,depthWrite:!1,transparent:n,toneMapped:!n,blending:n?$c:Yc}),i=new Je,r=new J(this.quad,a);return r.frustumCulled=!1,i.add(r),i};this.expose=o(Vd,!0),this.display=o(Ed,!1)}size(t,o){(this.frame.width!==t||this.frame.height!==o)&&(this.samples=0,this.frame.setSize(t,o),this.image.setSize(t,o))}add(t,o){t.setRenderTarget(this.image),this.samples||t.clear(),this.uniforms.fraction.value=1/++this.samples,t.render(this.expose,o),t.setRenderTarget(null)}show(t,o,s){this.uniforms.sensitivity.value=Math.pow(2,s),t.setRenderTarget(null),t.clear(),t.render(this.display,o)}dispose(){this.quad.dispose(),this.expose.children[0].material.dispose(),this.display.children[0].material.dispose(),this.frame.dispose(),this.image.dispose()}}const es=[{name:"Front",angle:-155,elevation:2.4,radius:7.7,focal:45},{name:"Rear",angle:27,elevation:6,radius:7.94,focal:44},{name:"Profile",angle:-88,elevation:1.55,radius:8.9,focal:51},{name:"Overhead",angle:148,elevation:48,radius:13.9,focal:42},{name:"Close-up",angle:-158,elevation:4,height:.62,pan:-1.64,radius:4.7,focal:78}],os=[{id:"focal",label:"Lens",values:[16,20,24,28,32,35,38,40,42,44,45,48,50,51,55,60,65,70,75,78,80,85,90,100,110,120,135,150],format:e=>e+" mm"},{id:"aperture",label:"Aperture",values:[1.2,1.4,1.8,2,2.8,4,5.6,8,11,16,0],format:e=>e?"ƒ/"+e:"All in focus"},{id:"shutter",label:"Shutter",values:[0,2e3,1e3,500,250,125,80,60,40,30],format:e=>e?"1/"+e:"Freeze"},{id:"ev",label:"Exposure",values:Array.from({length:13},(e,t)=>(t-6)/3),format:e=>(e>0?"+":"")+e.toFixed(1)+" EV"},{id:"roll",label:"Roll",values:Array.from({length:51},(e,t)=>t-25),format:e=>(e>0?"+":"")+e+"°"}],cn=["Car","Near side","Far side","Landscape"];function Wd(e,t){return t===3?90:Math.max(.61,e+(t===1?-.86:t===2?.86:0))}const ss=41,Od=[[1,0,1],[-1,0,1],[1,8,1],[-1,8,1],[1,0,.68],[-1,0,.68],[1,16,1],[-1,16,1],[1,1,.42],[-1,1,.42],[1,25,.64],[-1,25,.64],[1,-3,.34],[-1,-3,.34]];function hr(e,t){const o=t.halfWidth*.83,s=t.halfLength*.818;return[[0,.77,0],[0,.54,s],[0,.54,-s],[0,1.27,.26],[o,.51,s],[-o,.51,s],[o,.51,-s],[-o,.51,-s],[o,.48,0],[-o,.48,0]].map(n=>new K(...n).applyQuaternion(e.quaternion).add(e.position))}function dr(e,t,o,s=1/0){let n=0;for(let a=0;a<t.length&&n<s;a++)o(e,t[a])&&(n+=a<4?3:1);return n}function Gd(e,t,o,s){if(!s)return;const n=e.v*s,a=-e.u*s;o.translateX(n),o.translateZ(a),o.rotateY(-e.rate*s),t.wheelSpin=e.wheelSpin.map((i,r)=>i+e.tyres[r].speed*s/e.spec.wheelRadius),e.wiper.running&&(t.sweep=ct(t.sweep+s/e.wiper.duration,Math.floor(t.sweep),Math.floor(t.sweep)+1))}class $d extends Xc{constructor(t){super(),this.hdr=t,this.film=t?new Nd:null,this.done=0,this.dirty=!0,this.ev=0,this.aperture=2.8,this.shutter=125,this.targetPlane=0,this.setPose(0)}setPose(t){this.index=(t+es.length)%es.length,this.replayLens=!1,this.reset(),Object.assign(this,es[this.index]),this.findAngle=!0,this.depth=!1,this.targetPlane=0,this.invalidate()}fromTripod(t,o,s){const n=o.position.clone().sub(t.target).applyQuaternion(s.quaternion.clone().invert());this.angle=Math.atan2(n.x,n.z)*180/Math.PI,this.radius=n.length(),this.elevation=Math.asin(n.y/this.radius)*180/Math.PI,this.height=t.height,this.pan=t.pan,this.roll=t.roll,this.frameX=t.frameX,this.frameY=t.frameY;const a=o.aspect<1.38?1.38/o.aspect:1;this.focal=t.focal*a,this.replayLens=!0,this.findAngle=!1,this.invalidate()}change(t,o){if(t==="pose"){this.setPose(this.index+o);return}if(t==="focus")this.targetPlane=(this.targetPlane+o+cn.length)%cn.length;else{const s=os.find(a=>a.id===t);if(!s)return;let n=s.values.indexOf(this[t]);if(n<0){const a=s.values.findIndex(i=>i>this[t]);n=(a<0?s.values.length:a)-(o>0?1:0)}this[t]=s.values[ct(n+o,0,s.values.length-1)]}t==="ev"?this.dirty=!0:this.invalidate()}get progress(){return this.done/ss}get controls(){const o=(this.hdr?os:os.filter(({id:s})=>!["aperture","shutter"].includes(s))).map(({id:s,label:n,format:a,values:i})=>({id:s,label:n,text:a(s==="focal"?Math.round(this[s]):this[s]),first:this[s]===i[0],last:this[s]===i.at(-1)}));return this.hdr&&o.splice(2,0,{id:"focus",label:"Focus",text:cn[this.targetPlane]}),[{id:"pose",label:"Camera",text:this.replayLens?"Replay":es[this.index].name},...o]}orbit(t,o,s=!1){s?(this.frameX=ct(this.frameX+t,.108,.892),this.frameY=ct(this.frameY+o,.125,.875)):(this.angle=(this.angle+t*248)%360,this.elevation=ct(this.elevation+o*101,-12,84)),this.invalidate()}dolly(t){this.radius=ct(this.radius*Math.exp(t),2.72,this.replayLens?96:24),this.invalidate()}invalidate(){this.film&&(this.film.samples=0),this.done=0,this.dirty=!0}avoidObstacles(t,o,s,n){const{angle:a,radius:i,elevation:r,focal:h}=this,f=hr(o,s.spec),c=os[0].values;let l,d=1/0;for(const[u,p,m]of Od){this.angle=u*a,this.elevation=ct(r+p,-12,84),this.radius=Math.max(2.94,i*m),super.place(t,o,s,n);const g=dr(t.position,f,n.blocked,d);if(g>=d)continue;const x=h*this.radius/i;if(this.focal=c.reduce((v,y)=>Math.abs(v-x)<Math.abs(y-x)?v:y),d=g,l={angle:this.angle,elevation:this.elevation,radius:this.radius,focal:this.focal},g===0)break}Object.assign(this,l)}place(t,o,s,n){this.findAngle&&n?.blocked&&this.avoidObstacles(t,o,s,n),this.findAngle=!1,super.place(t,o,s,n),t.aspect<1.38&&(t.fov=2*Math.atan(Math.tan(t.fov*Math.PI/360)*1.38/t.aspect)*180/Math.PI),this.focusDepth=Wd(t.position.distanceTo(this.target),this.targetPlane)}expose(t,o,s,n,a){const i=this.ray;t.position.sub(o.position),Gd(s,n,o,i.time),t.position.add(o.position),Ci(t,this),Id(t,i,this.focusDepth,a.width,a.height)}capture(){this.requested=!0}draw(t,o,s){const n=t.r,a=n.domElement;let i=this.done>=ss;if(!(!this.dirty&&!this.requested&&i)){if(!i||!this.hdr){this.film&&this.film.size(a.width,a.height),this.ray=Ud(this.done,this.focal,this.aperture,this.shutter);const r=n.toneMappingExposure;this.hdr||(n.toneMappingExposure*=Math.pow(2,this.ev));try{t.draw(o,2,0,0,this)}finally{n.toneMappingExposure=r}this.done=this.hdr?this.film.samples:ss,i=this.done>=ss}if(this.film?.show(n,t.cam,this.ev),this.dirty=!1,i&&this.requested){this.requested=!1;const r=o.track.name+" "+Math.round(o.s)+"m "+Math.round(this.focal)+"mm";Hc(a,r,h=>s(h?"Photo captured":"Capture unavailable"))}}}dispose(){this.film?.dispose()}}const Yd={balea:[[384,4.07,1.19],[595,10.5,13],[843,-9,12],[1752,11.3,9.3],[1875,-9,14],[2069,11,15],[2295,-4.36,1.15],[2609,5.63,2.1],[2847,11,12],[3029,-6.2,1.86],[3177,10,7.8]],santa:[[341,-5,.81],[1030,-5.24,2.77],[1270,5.75,2.53],[2292,-4.21,.92],[2652,-5.6,1.35],[2861,4.62,3.8],[3064,-4.77,1.01],[3186,-5.6,2.1]],bicaz:[[324,3.8,.87],[415,-3.96,1.24],[612,-8.4,7],[806,10,6],[1375,4.92,1.13],[1955,-5.24,2.53],[2338,-4.43,1.38],[2700,3.7,.67]],dobrogea:[[160,7.8,1.4],[485,-9,4.5],[1217,7,.8],[1489,-5,1.1],[2170,14,7.7],[2352,11,5.8],[3178,-7,1.74]],apuseni:[[156,5.13,1.31],[622,-7,4.14],[1e3,7.44,6],[1810,4.7,.74],[2415,6.8,1.8],[2676,9.3,4.89],[2917,6.43,2.03],[3167,-6.2,1.37],[3482,5.6,1.21]]},Ga=[4.25,4.14,4.71,3.8,5.42,4.02,4.95,3.91,4.46],$a=[null,null,3,null,null,1,null,2,null,null,0,null,null,3],Ya=e=>Math.round(e*xs),Fo=(e,t,o)=>e.sample(t.start+(t.end-t.start)*o);function Xd(e){const t=[];let o=e.start;for(const s of[...e.cuts,e.tick]){const n=t.length;for(;o<s;){const a=t.length,i=e.sample(o),r=Math.min(Ga[a%Ga.length],Math.max(3,76/Math.max(1,Math.abs(i.u))));let h=Math.min(s,o+Ya(r));const f=s-h;f>0&&f<Ya(1.86)&&(r+f/xs<5.4?h=s:h=Math.floor((o+s)/2)),t.push({start:o,end:h,index:a,opening:a===n,closing:h===s}),o=h}}return t}const ro=new K,ln=new K,Xa=new ue,ns=new K;function Hd(e,t,o){Xa.copy(e.quaternion).invert();let s=0;for(let n=0;n<8;n++){ns.set((n&1?1:-1)*(o.halfWidth+.105),n&2?1.46:0,(n&4?1:-1)*(o.halfLength+.048)).applyQuaternion(t.quaternion).add(t.position).sub(e.position).applyQuaternion(Xa);const a=Math.max(Math.abs(ns.x)/e.aspect,Math.abs(ns.y));s=Math.max(s,a/Math.max(.15,-ns.z))}return .846*10.125/s}class Kd extends Kc{constructor(t,o,s,n=!1){super({station:t,side:o,rise:s,height:.786,pan:-.13,frameY:.51}),this.broadcast=!0,this.wide=n,this.mic={}}place(t,o,s,n){super.place(t,o,s,n);const a=ro.subVectors(t.position,this.target).length(),i=this.wide?.73:1,r=4.46*a/Math.sqrt(1+(a/26)**2),h=Math.min(1,t.aspect*9/16),f=ct(r*i,5,109)*h,c=Hd(t,o,s.spec);this.focal=f/(1+(f/c)**10)**.1,t.fov=2*Math.atan(10.125/this.focal)*180/Math.PI,this.focus=this.wide?0:a,ro.normalize(),ln.set(s.v,0,-s.u).applyQuaternion(o.quaternion);const l=s.track.sample(this.station).heading;this.mic.distance=a,this.mic.radial=ln.dot(ro),this.mic.pan=Math.sign(this.side)*(ro.z*Math.cos(l)-ro.x*Math.sin(l)),this.mic.front=ln.set(0,0,-1).applyQuaternion(o.quaternion).dot(ro),this.mic.listener??={track:s.track,s:this.station,offset:this.side,yaw:-Math.sign(this.side)*Math.PI*.5,cover:Zc(s.track,this.station)}}}const Zd=[.48,.06,.94,.28,.7,.001,.999];function Qd(e,t,o,s){const n=new Ce;return Zd.map(a=>(pe(n,Fo(e,t,a),s),hr(n,o)))}function Jd(e,t,o){const s=new Ce,n=[],a=t.end-.001;for(let i=t.start;pe(s,e.sample(i),o),n.push(new K(0,.786,-.13).applyQuaternion(s.quaternion).add(s.position)),i!==a;i=Math.min(a,i+8));return n}function tu(e,t){const o=new K,s=new K;for(let n=1;n<e.length;n++){o.subVectors(e[n],e[n-1]),s.subVectors(t,e[n-1]);const a=ct(s.dot(o)/Math.max(1e-5,o.lengthSq()),0,1);if(s.addScaledVector(o,-a).lengthSq()<3.05**2)return!0}return!1}function eu(e,t,o,s,n){const a=Fo(e,t,0),i=Fo(e,t,.999),r=Fo(e,t,.5),[h,f]=[Math.min(a.s,i.s),Math.max(a.s,i.s)],c=s.gallery&&f>s.gallery[0]&&h<s.gallery[1],l=Yd[s.id]?.find(([D])=>D>=h&&D<f),d=i.s<a.s?-1:1,u=f-h<7,{index:p,opening:m,closing:g}=t,x=$a[p%$a.length];if(!m&&!g&&!l&&!u&&x!==null)return{mode:x};const v=p%2?1:-1,y=s.width*.5,b=l?.[0]??(m?Math.max(a.s+8,i.s-3):u?r.s+7.3*v:g?i.s-8*d:Fo(e,t,[.58,.44,.69,.38][p%4]).s),w=l?.[1]??v*(y+[1.72,.52,1.23,2.36][p%4]),M=l?.[2]??(m?.75:c?1.66:[1.37,.79,3.4,1.59,2.57][p%5]),k=[[b,w,M],[b,-w,M],[b+3.4,v*(y+.5),1.87],[b-3.1,-v*(y+.78),2.71],[r.s,v*(y+.29),3.7],[r.s,-v*(y+.38),3.21],[r.s,0,c?3.96:11.6]];if(m&&a.s<3&&f<40){const D=f<6?6.75:Math.max(18,f-1);k.unshift([D,-y+.09,1.08],[D,y-.12,1.18])}c&&k.unshift([b,4.02,1.51],[r.s,-4.28,1.64]);const z=Qd(e,t,n,s),C=new K,_=Jd(e,t,s);let S=1/0,A;for(const[D,P,j]of k){const T=new Kd(D,P,j,j>4.5);if(T.anchor(C,s,o),tu(_,C))continue;let L=0;for(const F of z){if(C.distanceToSquared(F[0])<10.89){L=1/0;break}if(o.blocked&&(L+=dr(C,F,o.blocked,S-L)),L>=S)break}if(!(L>=S)&&(S=L,A=T,!L))break}return!A||S>7?{mode:p%2?3:2}:{mode:2,shot:A}}class ou{constructor(t,o){this.tape=t,this.world=o,this.clips=Xd(t)}at(t){const o=this.clips.find(a=>a.end>t)??this.clips.at(-1);if(!o)return{mode:2};const{spec:s,track:n}=this.tape.chapters[0].state;return o.camera??=eu(this.tape,o,this.world,n,s)}}const ur=2;function pr(e,{wheelRadius:t,tyreWidth:o=.155,track:s,wheelbase:n,pickup:a}){const i=[],r=[],h=[],f=[];function c(d,u){const{position:p,normal:m}=d.attributes,g=new Map,x=new Uint32Array(p.count),v=[],y=i.length/3,b=u<0?120:u<.5?a?19:25:31;for(let k=0;k<p.count;k++){const z=p.getX(k),C=p.getY(k),_=p.getZ(k),S=Math.round(z*b)+512*(Math.round(C*b)+512*Math.round(_*b));let A=g.get(S);A===void 0?(A=i.length/3,g.set(S,A),i.push(z,C,_),r.push(m.getX(k),m.getY(k),m.getZ(k)),h.push(u,0),v.push(1)):(i[A*3]+=z,i[A*3+1]+=C,i[A*3+2]+=_,r[A*3]+=m.getX(k),r[A*3+1]+=m.getY(k),r[A*3+2]+=m.getZ(k),v[A-y]++),x[k]=A}for(let k=0;k<v.length;k++){const z=(k+y)*3;for(let C=0;C<3;C++)i[z+C]/=v[k];Math.hypot(r[z],r[z+1],r[z+2])<1e-5&&(r[z+1]=1)}const w=d.index?.array||null,M=new Set;for(let k=0;k<(w?.length||p.count);k+=3){const z=x[w?w[k]:k],C=x[w?w[k+1]:k+1],_=x[w?w[k+2]:k+2];if(z===C||z===_||C===_)continue;const S=Math.min(z,C,_),A=Math.max(z,C,_),D=z+C+_-A-S,P=(S*65536+D)*65536+A;M.has(P)||(M.add(P),f.push(z,C,_))}}for(const d of e)c(d.geometry,d.tone);for(const d of[-1,1])for(const u of[-1,1])for(const[p,m,g]of[[t,o-.008,.05],[t*.593,o+.005,.53],[t*.216,o+.022,.88]]){const x=new Lo(p,p,m,28).rotateZ(Math.PI/2).translate(d*s*.5,t,u*n*.5),v=h.length;c(x,g);for(let y=v+1;y<h.length;y+=2)h[y]=1;x.dispose()}const l=new Xt;return l.setAttribute("position",new wt(i,3)),l.setAttribute("normal",new wt(r,3)),l.setAttribute("ink",new wt(h,2)),l.setIndex(f),l.normalizeNormals(),l.computeBoundingSphere(),l.boundingSphere.radius+=.42,l}const su=`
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
  }`,nu=`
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
  }`;function au(e){return ze.smoothstep(e,3.8,10.2)*(1-ze.smoothstep(e,65,108))}function iu(e){const t=Math.abs(e);return ze.lerp(.3,1,ze.smoothstep(t,2.5,9))*(1-ze.smoothstep(t,170,260))}class Ds{constructor(t,o){const{panels:s,ride:n}=t.silhouette();this.geometry=pr(s,o);const a=this.uniforms={hub:{value:new K(o.track*.5,o.wheelbase*.5,n)},chassis:{value:new Yt},fade:{value:0},stopLight:{value:0}},i=this.root=new $t;i.name="Personal best",i.visible=!1;for(const r of[!0,!1]){const h=new At({uniforms:a,vertexShader:su,fragmentShader:r?"void main(){gl_FragColor=vec4(0.);}":nu,side:at,transparent:!0,forceSinglePass:!0,depthWrite:r,colorWrite:!r,depthFunc:r?Qc:Jc}),f=new J(this.geometry,h);f.renderOrder=r?11:12,f.layers.set(ur),i.add(f)}}update(t,o,s=!1,n=!1){const a=o?o.s-t.s:0,i=!o||s&&n&&Math.abs(a)<4&&Math.abs(o.offset-t.offset)<1.7?0:(s?iu:au)(a);this.root.visible=i>0,i&&(pe(this.root,o,t.track),this.uniforms.fade.value=i,this.uniforms.chassis.value.set(o.roll,o.pitch,o.heave,o.steer),this.uniforms.stopLight.value=Math.min(1,o.brake*2.7))}dispose(){this.root.removeFromParent(),this.geometry.dispose(),this.root.children.forEach(t=>t.material.dispose())}}function mr(e,t,o){return Math.abs(t.s-e.s)<2*o.halfLength+.5&&Math.abs(t.offset-e.offset)<2*o.halfWidth+.15}class ru{constructor(t,o,s){this.car=t,this.body=o,this.ghost=new Ds(s,t.dynamics),this.spin=0,o&&(o.root.visible=!1)}addTo(t){t.add(this.ghost.root),this.body&&t.add(this.body.root)}update(t,o,s,n=0,a=!1){const{body:i}=this,r=o&&mr(t,o,this.car.dynamics),h=!!o&&!!i&&!r;this.ghost.update(t,h?null:o,!0,a),i&&(i.root.visible=h&&Math.abs(o.s-t.s)<900,i.root.visible&&(pe(i.root,o,t.track),this.spin=(this.spin+o.speed*s/this.car.dynamics.wheelRadius)%(Math.PI*2),i.setFinish?.(null,n,0,o.lights),i.update({steer:o.steer,brake:ct(o.brake,0,1),roll:o.roll,pitch:o.pitch,heave:o.heave,rainClock:t.view?.rainClock,spin:this.spin,speed:Math.abs(o.speed)*3.6,gear:1})))}dispose(){this.ghost.dispose();const{body:t}=this;t&&(t.root.removeFromParent(),t.root.traverse(o=>{o.geometry?.dispose();for(const s of[o.material].flat())s?.dispose()}))}}const cu={south:6.5,north:6.3},se=5.9,co=1;let lo;function Ha(){if(lo)return lo;const e=document.createElement("canvas"),t=e.getContext("2d");return e.width=1024,e.height=400,t.fillStyle="#14181b",t.fillRect(0,0,1024,400),t.fillStyle="#ffc329",t.fillRect(14,14,996,372),t.fillStyle="#14181b",t.textAlign="center",t.textBaseline="middle",t.font='italic 800 190px "Barlow Condensed",Impact,sans-serif',t.fillText("RADAR",512,140,940),t.font='800 92px "Barlow Condensed",Impact,sans-serif',t.fillText("RANKING DE LOS VALIENTES",512,300,940),lo=new Pi(e),lo.colorSpace=Ht,lo.anisotropy=8,lo}class lu{constructor(t,o){const{track:s,course:n}=t;this.root=new $t,this.root.name="Speed cameras",this.parts=[],this.posts=[],this.lights={},this.course=n;const a=(c,l=!0)=>{const d=new bt(c);return l&&(d.onBeforeCompile=u=>t.receiveLamps(u)),this.parts.push(d),d},i=a({color:9278873,roughness:.42,metalness:.55}),r=a({color:15001315,roughness:.5}),h=a({color:790547,roughness:.12,metalness:.3}),f=a({map:Ha(),roughness:.55});o.lamps&&(f.emissive.set(16777215),f.emissiveMap=Ha(),f.emissiveIntensity=.22);for(const[c,{way:l,s:d}]of Object.entries(tl)){const u=el.find(k=>k.id===c),p=u?.sample(d);if(!p)continue;const m=new $t,g=(u.datum??0)-(s.datum??0),x=cu[l];m.position.set(p.x,p.y+g,p.z),m.rotation.y=-p.heading;const v=p.x+Math.cos(p.heading)*x,y=p.z+Math.sin(p.heading)*x,b=t.ground(v,y)-m.position.y-.3,w=(k,z,...C)=>{const _=new J(k,z);return _.position.set(...C),_.castShadow=_.receiveShadow=!0,this.parts.push(k),m.add(_),_};w(new Lo(.075,.12,se+.35-b,14),i,x,(se+.35+b)/2,0),w(new Lo(.055,.075,x-co+.1,12).rotateZ(Math.PI/2),i,(x+co)/2,se,0),w(new je(.34,.9,.26),r,x-.02,b+1.75,.16);for(const k of[co+.35,co+1.15])w(new je(.26,.24,.52),r,k,se-.24,.12),w(new je(.32,.03,.62),i,k,se-.1,.14),w(new Lo(.075,.075,.05,18).rotateX(Math.PI/2),h,k,se-.25,.4);w(new je(.3,.2,.16),h,co+.75,se-.25,.2),w(new je(2.5,1,.05),i,x-1.9,se-.12,.1),w(new Bt(2.46,.96),f,x-1.9,se-.12,.13).castShadow=!1;const M=new gn(new li({color:16777215,map:fu(),blending:Ee,transparent:!0,depthWrite:!1,fog:!1}));M.position.set(co+.75,se-.25,.35),M.scale.setScalar(7),M.visible=!1,this.parts.push(M.material),this.lights[l]=M,m.add(M),this.root.add(m),n&&this.posts.push(n.post({x:v,y:m.position.y+b,z:y},.12,se-b,"steel"))}}fire(t){this.lights[t]&&(this.lights[t].fired=performance.now())}update(){for(const t of Object.values(this.lights)){const o=t.fired?(performance.now()-t.fired)/1e3:1;t.visible=o<.3,t.material.opacity=1-o/.3}}dispose(){this.root.removeFromParent();for(const t of this.parts)t.dispose();for(const t of this.posts)this.course.drop(t)}}let fn;function fu(){if(fn)return fn;const e=document.createElement("canvas"),t=e.getContext("2d");e.width=e.height=128;const o=t.createRadialGradient(64,64,0,64,64,64);return o.addColorStop(0,"#fff"),o.addColorStop(.12,"#ffffffd0"),o.addColorStop(.4,"#ffffff30"),o.addColorStop(1,"#fff0"),t.fillStyle=o,t.fillRect(0,0,128,128),fn=new Pi(e)}let Ka;function hu(){return Ka??=Ne("/circunvalar/trafico.bin","Missing city traffic").then(du).catch(e=>{throw Ka=null,e})}function du(e){const t=new DataView(e).getUint32(0,!0),o=4+t,{scale:s,models:n}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));return Ai.map(({name:a})=>{const i=n.find(r=>r.name===a);return{...i,scale:s,lods:i.lods.map(r=>({position:new Int16Array(e,o+r.position,r.count*3),normal:new Int8Array(e,o+r.normal,r.count*3),color:new Uint8Array(e,o+r.color,r.count*4),hub:new Int16Array(e,o+r.hub,r.count*2),index:new Uint16Array(e,o+r.index,r.indices)}))}})}const uu=46,pu=560,hn=[-1,1],Za=[1],mu=`
  attribute vec4 skin;
  attribute vec2 hub;
  attribute vec3 tint;
  attribute vec4 state;
  varying vec3 vSkin,vGlow;
  varying float vKind;
`,gu=`
  float spin=state.z;
  mat2 roll=mat2(cos(spin),sin(spin),-sin(spin),cos(spin));
  bool wheel=hub.x>0.;
`;function xu(e){const t=new bt({roughness:.5,metalness:0,side:at,envMapIntensity:1});return t.name="City traffic",t.onBeforeCompile=o=>{e(o),o.vertexShader=mu+o.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        ${gu}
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
 totalEmissiveRadiance+=vGlow;`)},t}const Ao=new St,Do=new Ts(0,0,0,"YXZ"),as=new ue,is=new K,Qa=new K(1,1,1),rs=new ht,cs=new K;class vu{constructor(t,o,s,n=48,a=!0){this.library=t,this.root=new $t,this.root.name="City traffic",this.dark=s.night?1:s.sunAt&&!s.noon?.7:s.rain?.55:0,this.material=xu(i=>o.receiveLamps(i,.75)),this.rich=a,this.meshes=t.map(i=>i.lods.map((r,h)=>{const f=new Xt,c=1/i.scale,l=new Float32Array(r.position.length),d=new Float32Array(r.hub.length);r.position.forEach((x,v)=>{l[v]=x*c}),r.hub.forEach((x,v)=>{d[v]=x*c}),f.setAttribute("position",new Pt(l,3)),f.setAttribute("normal",new Pt(r.normal,3,!0)),f.setAttribute("skin",new Pt(r.color,4,!0)),f.setAttribute("hub",new Pt(d,2)),f.setIndex(new Pt(r.index,1));const u=h?n:12,p=new Ze(new Float32Array(u*3),3),m=new Ze(new Float32Array(u*4),4);p.setUsage(te),m.setUsage(te),f.setAttribute("tint",p),f.setAttribute("state",m);const g=new Jt(f,this.material,u);return g.instanceMatrix.setUsage(te),g.count=0,g.frustumCulled=!1,g.castShadow=!h,g.receiveShadow=!0,this.root.add(g),g})),this.contact=gr(n),this.glow=wu(n*4+4),this.root.add(this.contact,this.glow),this.cameras=new lu(o,s),this.root.add(this.cameras.root)}update(t,o,s){if(this.root.visible=!!t,!t)return;this.cameras.update();for(const c of this.meshes)for(const l of c)l.count=0;const n=Math.sin(s*9.4)>-.1,{position:a,color:i}=this.glow.geometry.attributes;let r=0,h=0;const f=(c,l,d,u,p)=>{cs.set(c[0]*l,c[1],c[2]).applyMatrix4(Ao),a.setXYZ(h,cs.x,cs.y,cs.z),i.setXYZ(h++,d,u,p)};for(const c of t.cars){if(!c.active)continue;const l=t.pose(c),d=this.library[c.model];is.set(l.x,l.y+.01,l.z);const u=is.distanceTo(o.position);if(u>pu)continue;const p=c.hurt>0?0:Math.max(-.035,Math.min(.035,-(c.pull??0)*.006)),m=Math.sin(c.yaw),g=Math.cos(c.yaw);if(Do.set(Math.atan(l.slope*g+l.bank*m),-l.bearing,Math.atan(l.bank*g-l.slope*m)),as.setFromEuler(Do),Ao.compose(is,as,Qa),r<this.contact.instanceMatrix.count&&u<200){const z=Ai[c.model];this.contact.setMatrixAt(r++,bu.copy(Ao).multiply(yu.makeScale(z.halfWidth*(z.bike?1.7:2.5),1,z.halfLength*2.3)))}(p||c.lean)&&(Do.x+=p,Do.z-=c.lean??0,as.setFromEuler(Do),Ao.compose(is,as,Qa));const x=this.meshes[c.model],v=u<(this.rich?uu:26)&&x[0].count<x[0].instanceMatrix.count?x[0]:x[1],y=v.count;if(y>=v.instanceMatrix.count)continue;v.count++,v.setMatrixAt(y,Ao),rs.setHex(c.paint);const b=c.hurt>0?n?2:0:n?c.signal:0,{tint:w,state:M}=v.geometry.attributes;if(w.setXYZ(y,rs.r,rs.g,rs.b),M.setXYZW(y,c.brake,b,-c.spin/d.radius%(Math.PI*2),this.dark),d.beacon&&h+2<=a.count)for(const z of hn){const C=Math.max(0,Math.cos(s*8.5+z*1.1))**5;f(d.beacon,z,1.5*C,.62*C,.06*C)}const k=((o.position.x-l.x)*Math.sin(l.bearing)-(o.position.z-l.z)*Math.cos(l.bearing))/Math.max(1,u);if(!(h+2>a.count)){if(k>.05&&this.dark&&d.head)for(const z of d.head[0]?hn:Za)f(d.head,z,...[1,.9,.7].map(C=>C*this.dark*Math.min(1,k*1.5)));else if(k<-.05&&d.tail&&(this.dark||c.brake)){const z=Math.min(1,.3*this.dark+.75*c.brake);for(const C of d.tail[0]?hn:Za)f(d.tail,C,z,.03*z,.01*z)}}}for(const c of this.meshes.flat())c.count&&(c.instanceMatrix.needsUpdate=!0,c.geometry.attributes.tint.needsUpdate=!0,c.geometry.attributes.state.needsUpdate=!0);this.contact.count=r,this.contact.instanceMatrix.needsUpdate=!0,this.glow.geometry.setDrawRange(0,h),a.needsUpdate=i.needsUpdate=!0}dispose(){this.root.removeFromParent(),this.cameras.dispose();for(const t of this.root.children)t.geometry.dispose(),t.dispose?.();this.material.dispose(),this.contact.material.dispose(),this.glow.material.dispose()}}const bu=new St,yu=new St;function gr(e){const t=new Bt(1,1).rotateX(-Math.PI/2).translate(0,.03,0),o=new At({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){vec2 d=smoothstep(vec2(.55),vec2(1.),abs(p));gl_FragColor=vec4(0.,0.,0.,.62*(1.-d.x)*(1.-d.y));}"}),s=new Jt(t,o,e);return s.frustumCulled=!1,s.renderOrder=2,s.count=0,s}function wu(e){const t=new Xt;for(const n of["position","color"])t.setAttribute(n,new Pt(new Float32Array(e*3),3).setUsage(te));t.setDrawRange(0,0);const o=new At({transparent:!0,depthWrite:!1,blending:Ee,vertexShader:`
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
      }`}),s=new yi(t,o);return s.frustumCulled=!1,s.renderOrder=3,s}const Mu=new St,ku=62,zu=new ht(856598),Ja=new ht(11120048),ti=new ht(723724),Su=new ht(15328468),_u=new ht(10226954);function Cu(e,t){const{panels:o}=e.silhouette(),s=pr(o,t.dynamics),n=s.attributes.ink,a=new Float32Array(n.count*3),i=new Float32Array(n.count),r=new ht(t.livery.colour??"#d8d4c8");for(let l=0;l<n.count;l++){const d=n.getX(l),u=n.getY(l)>0,p=u?d<.3?ti:Ja:d<0?_u:d<.12?ti:d<.3?zu:d>.985?Su:d>.905?Ja:r;a.set([p.r,p.g,p.b],l*3),i[l]=u?0:d<0?1:d>.985?2:0}s.setAttribute("color",new Pt(a,3)),s.setAttribute("glow",new Pt(i,1)),s.deleteAttribute("ink");const h={value:new pt},f=new bt({vertexColors:!0,roughness:.42,metalness:.05,side:at});f.name="Rival from afar",f.onBeforeCompile=l=>{l.uniforms.lampState=h,l.vertexShader=`attribute float glow;
varying float vGlow;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vGlow=glow;`),l.fragmentShader=`uniform vec2 lampState;
varying float vGlow;
`+l.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      if(vGlow>1.5)totalEmissiveRadiance+=vec3(1.,.9,.72)*lampState.x*1.6;
      else if(vGlow>.5)totalEmissiveRadiance+=vec3(1.,.02,.008)*(lampState.x*.4+lampState.y*2.4);`)};const c=new J(s,f);return c.castShadow=c.receiveShadow=!0,c.visible=!1,{mesh:c,state:h}}function dn(e){e.removeFromParent(),e.traverse(t=>{t.geometry?.dispose();for(const o of[t.material].flat())o?.dispose()})}class Pu{constructor(t,{light:o=!1,own:s,ownCar:n}){Object.assign(this,{entries:t,light:o,own:s,ownCar:n}),this.root=new $t,this.root.name="Race field",this.shades=gr(t.length),this.root.add(this.shades),this.cars=[]}async load(){for(const{car:t}of this.entries){const s=this.light&&this.ownCar?.id===t.id?null:await t.exterior(),n=Cu(s??this.own,t);s&&this.light&&dn(s.root);const a=this.light?null:s;a&&(a.root.visible=!1,this.root.add(a.root)),this.root.add(n.mesh),this.cars.push({car:t,full:a,far:n,spin:0})}}update(t,o,s,n=2){const a=t.traffic;if(this.root.visible=!!a?.drivers,!this.root.visible)return;let i=0;a.drivers.forEach((r,h)=>{const f=this.cars[h],{v:c}=r;if(!f)return;const l=Math.abs(a.between(t.s,c.s)),d=!r.gone&&l<950,u=d&&!!f.full&&l<ku;if(f.far.mesh.visible=d&&!u,f.full&&(f.full.root.visible=u),!d)return;const p=!!(s.night||s.street||s.rain||s.overcast),m=u?f.full.root:f.far.mesh;if(pe(m,c),l<200&&(m.updateMatrixWorld(),this.shades.setMatrixAt(i++,Mu.makeScale(c.spec.track*1.5,1,c.spec.wheelbase*1.62).premultiply(m.matrixWorld))),!u){f.far.state.value.set(+p,ct(c.brake*2.7,0,1));return}f.full.setFinish?.(null,s.wetness,0,p);const g=c.view;g.lights=p,g.rainClock=t.view.rainClock,f.full.update(g)}),this.shades.count=i,this.shades.instanceMatrix.needsUpdate=!0}dispose(){for(const{full:t,far:o}of this.cars)t&&dn(t.root),dn(o.mesh);this.cars=[],this.shades.geometry.dispose(),this.shades.material.dispose(),this.root.removeFromParent()}}const un=["minimum","low","medium","high","ultra"],ls=(e,t)=>un[Math.min(un.indexOf(e),un.indexOf(t))];function ei(e,t=0){const o=t?"low":"medium";return{...e,effects:ls(e.effects,"medium"),plants:ls(e.plants,o),distance:ls(e.distance,o),reflections:ls(e.reflections,"low"),shadows:e.shadows==="high"?"medium":e.shadows}}function Au(e,t,o){const s=o?e:Math.floor(e/2),n=o?Math.floor(t/2):t;return o?[{x:0,y:t-n,w:s,h:n},{x:0,y:0,w:s,h:n}]:[{x:0,y:0,w:s,h:n},{x:e-s,y:0,w:s,h:n}]}const Du=["car","ext","cam","steady","chaseHeading","lastMode","lastShoulder","lastShot","wasFalling","frame","spray","crash","halos","probe","stageCar"],oi=e=>Object.fromEntries(Du.map(t=>[t,e[t]]));class Tu{constructor(t,o){this.view=t,this.stacked=o,this.strain=0,this.pane={width:1,height:1}}async load(t){const o=await t.exterior(),{view:s}=this;this.dispose();const n=s.cam.clone();this.second={car:t,ext:o,cam:n,steady:new Ti,probe:new Di,frame:0,chaseHeading:null}}fit(t,o){this.panes=Au(t,o,this.stacked);const{w:s,h:n}=this.panes[0];return this.second&&(this.second.cam.aspect=s/n,this.second.cam.updateProjectionMatrix()),s/n}prepare(){const{view:t,second:o}=this,{scene:s,world:n,climate:a}=t;if(this.world!==n&&(this.world=n,this.paths=[n.paths,n.paths?.twin()],o.spray?.dispose(),o.crash?.dispose(),o.halos?.dispose(),o.spray=new ji(s,a,o.car.dynamics),o.crash=new Bi(s,n),o.halos=new Ls(s,o.car),o.stageCar=o.car),o.cam.far=t.cam.far,o.cam.layers.mask=t.cam.layers.mask,o.ext.prepareStage?.(),s.add(o.ext.root),!this.ghosts){this.ghosts=[new Ds(o.ext,o.car.dynamics),new Ds(t.ext,t.car.dynamics)];for(const i of this.ghosts)s.add(i.root)}}lend(t){const{view:o}=this,s=oi(o);Object.assign(o,this.second);try{t()}finally{Object.assign(this.second,oi(o)),Object.assign(o,s)}}forEach(t){t(0),this.lend(()=>t(1))}reset(t=null){const{view:o}=this;this.forEach(s=>{t!==null&&t!==s||(o.spray.clear(),this.paths[s]?.clear(),o.chaseHeading=null,o.frame=0)})}ease(t){const{view:o}=this;if(!o.adapts)return o.scalePixels(1);const{budget:s}=o;o.scalePixels(ol[s.observe(t,o.frameLimit,o.preset!=="auto")]),o.preset==="auto"&&s.short>2&&!this.strain&&(s.short=0,this.strain=1,o.easeScenery())}draw(t,o,s,n=0){const{view:a,second:i,pane:r}=this,{r:h,world:f}=a;this.ease(n);const c=[a.ext.root,i.ext.root],l=[a.halos,i.halos],d=[a.ext,i.ext].map(p=>(p.lampsOut??1)>.4),u=h.getViewport(this.viewport??=new Yt);h.setScissorTest(!0);try{this.forEach(p=>{const{vehicle:m,mode:g,shot:x,result:v}=t[p],y=t[1-p],b=c[1-p],w=this.ghosts[p],{x:M,y:k,w:z,h:C}=this.panes[p];h.setViewport(M,k,z,C),h.setScissor(M,k,z,C),r.width=Math.round(z*h.getPixelRatio()),r.height=Math.round(C*h.getPixelRatio()),f.follow(this.paths[p]),f.fitLighting(a.car,a.ext.root),this.showOther(t[p],y.vehicle,b,w),this.ghosts[1-p].root.visible=!1,this.follower=!!p,this.other={vehicle:y.vehicle,body:b,halos:l[1-p],out:d[1-p]},a.draw(m,x?2:g,v?0:o,s,x)})}finally{h.setScissorTest(!1),h.setViewport(u),f.follow(this.paths[0])}}aside(t){const{vehicle:o,body:s,halos:n,out:a}=this.other;s.visible?n.update(s,t,this.view.climate.wetness,o.view,2,o.lights&&a):n.group.visible=!1}showOther({vehicle:t,car:o,mode:s,shot:n},a,i,r){const h=a.excursion||t.excursion,f=t.s-a.s,c=!n&&s===2&&f>0&&f<o.chase.distance+a.spec.halfLength+.8&&Math.abs(a.offset-t.offset)<2.2,l=!h&&(c||mr(t,a,a.spec));pe(i,a),i.visible=!l&&Math.abs(a.s-t.s)<900;const{s:d,offset:u,yaw:p,steer:m,brake:g}=a,{roll:x,pitch:v,heave:y}=a.view;r.update(t,l?{s:d,offset:u,yaw:p,steer:m,brake:g,roll:x,pitch:v,heave:y}:null,!0,!n&&s!==2),r.root.visible&&(pe(r.root,a),r.uniforms.fade.value=Math.min(.45,r.uniforms.fade.value))}dispose(){const{second:t,view:o}=this;this.ghosts?.forEach(s=>s.dispose()),this.ghosts=null,this.world&&this.world===o.world&&(this.paths[1]?.dispose(),o.world.fitLighting(o.car,o.ext.root)),this.world=null,t&&(t.spray?.dispose(),t.crash?.dispose(),t.halos?.dispose(),t.probe.dispose(),t.ext.root.removeFromParent(),t.ext.root.traverse(s=>{s.geometry?.dispose();for(const n of[s.material].flat())n?.dispose()}),this.second=null)}}const ce=K,pn=e=>(e.lampsOut??1)>.4,ju=new ue,Fu=new Ts;function xr(e,t=!1){const o=new Eo(t?16773082:16770750,t?2.45:2.55);o.position.set(-90,120,65);const s=t?4:40;return Object.assign(o.shadow.camera,{near:1,far:t?16:300,left:-s,right:s,top:s,bottom:-s}),o.shadow.camera.updateProjectionMatrix(),o.shadow.mapSize.setScalar(t?1536:2048),o.shadow.normalBias=t?.0019:1.04*(2*s/o.shadow.mapSize.x),o.shadow.bias=t?-4e-6:-75e-6,o.castShadow=!0,e.add(o,o.target,new Si(16776175,9208178,t?1.03:1.55)),o}const si={bicaz:"/env/fields.hdr",dobrogea:"/env/steppe.hdr",balea:"/env/rainfront.hdr",santa:"/env/autumn.hdr",apuseni:"/env/fields.hdr",circunvalar:"/env/fields.hdr"},mn=new Map;function ni(e){return mn.has(e)||mn.set(e,Fi(si[e]||si.circunvalar).then(t=>(t.mapping=jn,t))),mn.get(e)}function Lu(e){const t=new Je;t.environment=e,t.environmentIntensity=.72,t.background=new ht("#293039"),t.fog=new Un(2435632,.026),(t.userData.key=xr(t,!0)).position.set(-3,6,-3);const s=t.userData.rim=new Eo(13625599,3.8);s.position.set(1,1,1.8),t.add(s);const n=t.userData.lift=new $t;t.add(n);const a=t.userData.service=new Eo(16773849,1.16);a.position.set(1,-2,-3),a.visible=!1,t.add(a);const i=new bt({color:3291195,metalness:.08,roughness:.71}),r=t.userData.footprint=new pt;i.onBeforeCompile=f=>{f.uniforms.axles={value:r},f.vertexShader=`varying vec2 bay;
`+f.vertexShader.replace("#include <begin_vertex>",`
      bay=position.xy;
      #include <begin_vertex>
    `),f.fragmentShader=`varying vec2 bay;uniform vec2 axles;
`+f.fragmentShader.replace("#include <opaque_fragment>",`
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
    `)};const h=new J(new Bt(200,200),i);h.rotation.x=-Math.PI/2,h.receiveShadow=!0,n.add(h);for(const f of[2.78,2.82]){const c=new J(new Ml(f,f+.011,140),new ae({color:12766154,transparent:!0,opacity:.22}));c.rotation.x=-Math.PI/2,c.position.y=.003,n.add(c)}return t}function Ru(){const e={halfSpan:{value:1.22},extent:{value:2.17}},t=new At({uniforms:e,depthWrite:!1,toneMapped:!1,vertexShader:`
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
      }`}),o=new J(new Bt(80,40),t);return o.visible=!1,o.renderOrder=-2,o}class qu{constructor(t,o=!1){const s=sl(t,o||Vt),n=this.r=new nl({canvas:t,context:s,alpha:!0});this.light=o||Vt,this.plainCover=o,Vt&&(n.capabilities.maxTextureSize=Math.min(n.capabilities.maxTextureSize,al())),n.autoClear=!1,n.toneMapping=il,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=rl,this.cam=new Te(63,1,.13,1500),this.cam.layers.enable(ur),this.steady=new Ti,this.mirrors=new Sl(n.extensions.has("EXT_color_buffer_float"));const a=new cl(n),i=new o1;this.studio=Lu(a.fromScene(i,.032).texture),this.wall=Ru(),this.studio.add(this.wall),this.ready=o||Vt?Promise.resolve():ni("santa").then(r=>{this.env=r}),this.title=new bd,a.dispose(),i.dispose(),this.fleet=new zl(o||Vt?1:3),this.probe=new Di,this.budget=new ll,this.adaptive="auto",this.frameLimit=0,this.share=1,this.strain=0,this.orbit=0,this.orbitY=0,this.zoom=1,this.frame=0,this.drag=null,this.lastInteraction=-10,this.headlamps=!1,this.garageClock=0,this.garageSteer=0,this.lampsMoving=0,t.addEventListener("pointerdown",r=>{this.garage&&(this.fixed&&this.fixed!==4&&this.fixed<6&&this.setAngle(0,!0),this.drag=[r.clientX,r.clientY],t.setPointerCapture(r.pointerId))}),t.addEventListener("pointermove",r=>{if(this.drag){if(this.fixed>=6){const h=this.fixed===7?-1:1;this.orbit+=(r.clientX-this.drag[0])*.008*h,this.orbitY=ct(this.orbitY+(r.clientY-this.drag[1])*.006,-.59,.48)}else this.fixed===4?(this.orbit=ct(this.orbit+(r.clientX-this.drag[0])*.002,-.5,.5),this.orbitY=ct(this.orbitY+(r.clientY-this.drag[1])*.002,-.33,.32)):(this.orbit+=(r.clientX-this.drag[0])*.009,this.orbitY=ct(this.orbitY+(r.clientY-this.drag[1])*.007,-.23,.77));this.drag=[r.clientX,r.clientY],this.lastInteraction=performance.now()/1e3}}),t.addEventListener("lostpointercapture",()=>{this.drag=null}),t.addEventListener("wheel",r=>{this.garage&&(r.preventDefault(),this.zoom=ct(this.zoom+r.deltaY*82e-5,this.fixed>=6?.38:.74,1.37))},{passive:!1}),this.resize()}resize(t=this.preset||"high",o=null){this.preset=t,this.budget.reset(),this.share=1;let s=fl(t,this.custom,this.strain);this.split&&(s=ei(s)),this.vr&&(s=ea(s,t==="auto")),this.base=s;const n=s.effects;if(this.easeScenery(),this.vr)return this.quality=n,this.r.shadowMap.enabled=s.shadows!=="off",this.fitShadow();const a=o?.width??innerWidth,i=o?.height??innerHeight;this.quality=n,this.aspect=this.split?this.split.fit(Math.max(1,a),Math.max(1,i)):Math.max(1,a)/Math.max(1,i),this.r.setPixelRatio(this.pixelRatio=o?1:Math.min(window.devicePixelRatio,Math.sqrt(hl[s.resolution]/(a*i)),s.resolution==="ultra"?2:1.6)),this.r.setSize(Math.max(1,a),Math.max(1,i),!1),this.cam.aspect=this.aspect,this.cam.updateProjectionMatrix(),this.title.dirty=!0,this.cockpit?.resize(this.aspect),this.r.shadowMap.enabled=s.shadows!=="off",this.fitShadow()}easeScenery(){this.vr?this.detail=ea(this.base,this.preset==="auto",this.vr.strain):this.split?this.detail=ei(this.base,this.split.strain):this.detail=dl(this.base,this.preset==="auto"?Math.min(2,this.strain):0)}scalePixels(t){t===this.share||this.vr||(this.share=t,this.r.setPixelRatio(this.pixelRatio*t))}get adapts(){return this.adaptive==="on"||this.adaptive!=="off"&&(this.preset==="auto"||this.quality!=="high")}fitPixels(t,o){if(this.vr||this.split||this.quality==="high")return;if(!this.adapts||o?.film)return this.scalePixels(1);const s=o&&!o.broadcast?this.budget.step:this.budget.observe(t,this.frameLimit,!0),n=innerWidth*this.pixelRatio,a=innerHeight*this.pixelRatio;this.scalePixels(_i(s,Math.max(n,a),Math.min(n,a)))}fitShadow(){const{sun:t,base:o}=this,s=ul[o.shadows];if(!t||!s||t.shadow.mapSize.x===s)return;const{shadow:n}=t,{camera:a}=n;n.mapSize.setScalar(s),n.normalBias=1.04*(a.right-a.left)/s,n.map?.dispose(),n.map=null,this.frame=0}async setCar(t){if(this.car===t)return;const[o]=await Promise.all([this.fleet.load(t),this.ready]),[s,n]=o;this.ext?.root.removeFromParent(),this.ghost?.dispose(),this.ghost=null,this.title.exterior===this.ext&&(this.title.exterior=null,this.title.model=null),this.fleet.select(t,o),this.ext=s,this.cockpit=n,this.car=t,this.cockpit.scene.environment=this.env,this.cockpit.scene.environmentIntensity=.48,this.cockpit.resize(this.aspect),this.cockpit.setMirror(this.mirrors.centre.target.texture,this.mirrors.door.target.texture)}async setRival(t=null){if(this.rival?.car===t)return;const o=this.rivalTurn=(this.rivalTurn||0)+1;if(this.rival?.dispose(),this.rival=null,!t)return;const s=this.light?null:await t.exterior();o===this.rivalTurn&&(this.rival=new ru(t,s,s||this.ext),this.scene&&this.rival.addTo(this.scene))}async setField(t=null){const o=this.fieldTurn=(this.fieldTurn||0)+1;if(this.field?.dispose(),this.field=null,!t)return;const s=new Pu(t,{light:this.light||Vt,own:this.ext,ownCar:this.car});if(await s.load(),o!==this.fieldTurn)return s.dispose();this.field=s,this.scene&&this.scene.add(s.root)}async setTraffic(t=!1){this.cityLibrary=t?await hu():null,!t&&(this.city?.dispose(),this.city=null)}async setSplit(t=null,o=!1){if(this.split?.dispose(),this.split=null,t){const s=new Tu(this,o);await s.load(t),this.split=s}this.resize()}async cover(){if(this.plainCover){this.showroom(),this.garage=!1,this.ext.setFinish?.(),this.title.dirty=!0;return}this.garage=!1,!this.light&&this.r.extensions.has("EXT_color_buffer_float")&&(this.optics??=new Oa(this.r)),await this.title.show(this.r,this.ext,this.car,this.env,this.optics,this.quality)}drawCover(t){if(this.scalePixels(1),!this.plainCover)return this.title.draw(this.r,this.aspect,t);if(!this.title.dirty&&!this.title.photo)return;const o=this.coverCam??=new Te(26,1,.05,30),s=this.aspect,n=s>1.05,a=this.car.pickup?7.54:6.88;o.position.set(-5.09,1.52,-8.19),o.lookAt(0,.68,0),o.fov=2*ze.radToDeg(Math.atan(Math.max(n?a/s:5.54/s,3.98)/19.35)),o.setViewOffset(s,1,n?-.178*s:-.015*s,n?.032:-.11,s,1),this.studioFrame(o),this.title.dirty=this.title.photo=!1}still(){return new $d(!!this.optics&&this.quality==="high")}director(t){return new ou(t,this.world)}preroll(t,o){this.frame=0,this.chaseHeading=null,this.spray.clear(),this.world.paths?.clear();const s=new pl(t),n=new Ce,a=Math.max(o-xs*3,t.start,t.cuts.findLast(h=>h<=o)??0),i=!!this.optics&&this.quality==="high";let r=a;for(let h=a;h<=o;h=Math.min(o,h+(o-h>144?10:4))){const f=s.atTick(h);if(this.world.paths?.update(f.s,f.view),h>o-156&&(pe(n,f),this.spray.update(n,f,0,(h-r)/xs,this.r.domElement,this.cam,this.sunVector,i,this.quality)),h===o)break;r=h}this.spray.flecks.uniforms.drift.value.set(0,0,0)}prepareStudio(){if(!this.light)return this.workshopLight??=Rl(this.studio).catch(t=>{console.warn("Using the neutral inspection lights",t)})}showroom(t=!1){this.garage=!0,(!t||this.fixed===8&&!this.car.estate&&!this.car.pickup)&&(this.panels=new _l,this.fixed=0,this.orbit=-.82,this.orbitY=.015,this.zoom=1,this.pan=0),t||(this.headlamps=!1),this.ext.setFinish?.(null,0,0,this.headlamps),this.lastInteraction=performance.now()/1e3,this.studio.add(this.ext.root),this.studio.userData.footprint.set(this.car.dynamics.track/2,this.car.dynamics.wheelbase/2),this.ext.root.visible=!0,this.ext.root.position.set(0,-.002,0),this.ext.root.rotation.set(0,0,0),this.big=this.car.dynamics.halfLength>2.7?this.measure():null,this.garageSteer=this.fixed?0:.12,this.ext.update({...this.garagePose,rainClock:void 0}),this.ext.update(this.garagePose),this.drawGarage(0)}measure(){const t=new xo,o=new xo;this.ext.root.updateWorldMatrix(!0,!0),this.ext.root.traverseVisible(a=>{!a.isMesh||[a.material].flat().some(i=>i.transparent)||(a.geometry.boundingBox||a.geometry.computeBoundingBox(),t.union(o.copy(a.geometry.boundingBox).applyMatrix4(a.matrixWorld)))});const{min:s,max:n}=t;return{tall:n.y,length:n.z-s.z,width:2*Math.max(n.x,-s.x),middle:(s.z+n.z)/2,tail:n.z}}get garagePose(){return{...this.panels.pose,steer:this.garageSteer,lights:this.headlamps,rainClock:this.garageClock,occupied:!1}}switchLamps(){this.ext.update(this.garagePose),this.headlamps=!this.headlamps,this.ext.setFinish?.(null,0,0,this.headlamps),this.ext.update(this.garagePose),this.lampsMoving=1}setAngle(t,o=!1){this.fixed=t,this.panels.select(t),this.pan=0,o||(this.orbit=[-.82,0,-Math.PI*.5,Math.PI,0,Math.PI-25.6979*Math.PI/180,2.52,Math.PI*.5,Math.PI+.248][t]),this.orbitY=o?-.145:0,this.zoom=1,this.lastInteraction=performance.now()/1e3,this.garageSteer=0,this.ext.update(this.garagePose),document.querySelectorAll(".angles button").forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.act==="angle:"+t)))}studioFrame(t){this.vr||(this.shineLamps(t),this.r.clear(),this.optics&&this.quality==="high"?this.optics.drawInterior(this.r,this.studio,t,!0):this.r.render(this.studio,t))}shineLamps(t){const o=!!this.garage&&this.headlamps;o&&this.lampShow?.car!==this.car.livery&&(this.lampShow?.dispose(),this.lampShow=new Al(this.studio,this.car)),this.lampShow?.update(this.ext.root,t,o&&pn(this.ext),this.fixed!==7)}serviceView(t){const o=this.fixed===6,s=this.serviceCamera??=new Te(42,1,.022,30),n=this.orbit,a=this.panels.pose,i=a.open;this.ext.update({...t,...a,underside:!o,lights:this.headlamps,rainClock:this.garageClock,occupied:!1}),s.aspect=this.aspect;const r=Math.max(1,1.36/this.aspect),h=o?ct(1.075+this.orbitY,.46,1.53):ct(1.32+this.orbitY,.69,1.555),f=n-Math.PI,{rearEngine:c,pickup:l}=this.car,d=o?((c?1.67:1.88)+.76*(1-i))*r*this.zoom:Math.max(this.big?this.big.width*1.7:3.82,(this.big?this.big.length*1.75:l?7.88:7.27)/this.aspect)*this.zoom,u=d*Math.cos(h),p=o?new ce(.029,l?.79:.711,(c?1.476:l?-1.587:-1.46)+this.pan):new ce(.02,.261,(this.big?.middle??.052)+this.pan);s.position.set(Math.sin(n)*u,d*Math.sin(h)*(o?1:-1),-Math.cos(n)*u).add(p),s.up.set(0,1,0),o||s.up.set(Math.sin(f),0,-Math.cos(f)),s.lookAt(p),s.setViewOffset(this.aspect*1e3,1e3,(o?-27:this.aspect>1.3?-62:-38)*this.aspect,o?6:9,this.aspect*1e3,1e3),s.updateProjectionMatrix(),this.studioFrame(s)}cargoView(){const t=this.cargoCamera??=new Te(42,1,.022,30),o=this.panels.pose,s=o.gate;this.ext.update(this.garagePose),t.aspect=this.aspect;const n=ct((1-this.zoom)*1.95,0,1)*s,a=this.car.pickup,i=this.orbit,r=a?ct(.61+.174*n+this.orbitY,.08,1.344):ct(.17+.084*n+this.orbitY,-.12,.555),h=(a?3.46+.085*s:3.69-.08*s)*Math.max(1,1.38/this.aspect)*this.zoom,f=h*Math.cos(r),c=a?new ce(this.pan,.913-.146*n,1.442+.067*s):new ce(this.pan,.978+.114*s-.298*n,1.726+.068*n);t.position.set(Math.sin(i)*f,h*Math.sin(r),-Math.cos(i)*f).add(c),t.lookAt(c),t.updateProjectionMatrix(),this.studioFrame(t)}drawGarage(t,o=null){if(this.vr)return;this.scalePixels(1),this.garageClock+=t,this.lampsMoving=Math.max(0,this.lampsMoving-t);const s=this.panels.advance(t,this.garageSound)||this.headlamps||this.lampsMoving>0,{key:n,rim:a,lift:i,photo:r,room:h,neutral:f}=this.studio.userData,c=this.fixed===6,l=this.fixed===7;if(this.studio.environmentIntensity=l?.36:c?.42:.653,n.position.set(...l?[-2,-3.6,.6]:c?[-1.8,4,1.3]:[-3,6,-3]),n.intensity=l?3.5:c?2.36:2.45,a.intensity=l?.43:c?1.35:3.64,i.visible=!l,this.studio.userData.service.visible=this.fixed===7,this.wall.visible=this.fixed>0&&this.fixed<4,h&&(i.visible=!1,h.visible=!l&&!this.wall.visible,this.studio.environment=h.visible?r:f,h.visible?(this.studio.environmentIntensity=c?.93:1.04,n.position.set(3.92,5.61,-2.36),n.intensity=c?2.16:1.88,a.position.set(-3.3,1.66,1.7),a.intensity=c?1.52:1.07):a.position.set(1,1,1.8)),this.fixed===8)return n.position.set(-2.12,1.79,4.3),n.intensity=1.58,a.intensity=.61,this.cargoView();if(this.fixed>=6)return this.serviceView(o);if(s&&this.ext.update(this.garagePose),this.fixed===5){const{big:v}=this,y=this.bootView??=oa();Object.assign(y,oa(),v&&{height:v.tall*.46,pan:v.tail-1.6,radius:v.tall*1.75,elevation:7,angle:30,roll:0});const b=this.cam;y.place(b,this.ext.root);const w=Math.min(1,this.aspect/.99)*(this.car.estate?.923:this.car.pickup?.845:this.car.rearEngine?1.04:1);b.fov=2*Math.atan(Math.tan(b.fov*Math.PI/360)*this.zoom/w)*180/Math.PI,b.aspect=this.aspect,b.updateProjectionMatrix(),this.studioFrame(b);return}if(this.fixed===4){const v=this.cockpit,y=this.inside??=new Te(48,1,.022,6);y.position.set(...this.car.cabView??[.244,.152,.55]),y.rotation.set(-.468+this.orbitY,this.orbit,0,"YXZ"),y.fov=ct(2*Math.atan(.696/this.aspect)*180/Math.PI,43.5,78)*this.zoom,y.aspect=this.aspect,y.updateProjectionMatrix(),v.scene.environment=this.env,v.scene.environmentIntensity=.51,v.scene.background=this.env,v.scene.backgroundBlurriness=.026,v.scene.backgroundIntensity=.64,v.lightCabin?.(new ce(-2,3,-2),2.13,new ht(16775666),1.58),v.update({steeringAngle:.274,shake:0,lights:this.headlamps,rainClock:this.garageClock}),v.mirror.visible=!1,v.outside&&(v.outside.visible=!1),this.r.clear(),this.optics&&this.quality==="high"?this.optics.drawInterior(this.r,v.scene,y):this.r.render(v.scene,y),v.mirror.visible=!0,v.outside&&(v.outside.visible=!0),v.scene.background=null;return}if(this.fixed){const v=this.car.pickup,{big:y}=this,b=this.fixed===2,w=y&&b?y.middle:0,M=y?y.length/2+3:6,k=(y?Math.max(y.tall*1.32,(b?y.length*1.16:y.width*1.2)/this.aspect):Math.max(v?2.54:2.35,(b?v?5.72:5.4:2.55)/this.aspect))*this.zoom,z=k*this.aspect*.5,C=this.ortho??=new wi;Object.assign(C,{left:-z,right:z,top:k*.5,bottom:-k*.5,near:.1,far:M*2+4}),C.position.set(Math.sin(this.orbit)*M,y?y.tall*.48:v?.768:.68,w-Math.cos(this.orbit)*M),C.lookAt(0,C.position.y,w),C.updateProjectionMatrix(),this.wall.quaternion.copy(C.quaternion),this.wall.position.set(-Math.sin(this.orbit)*(M-2),0,Math.cos(this.orbit)*(M-2));const{halfSpan:_,extent:S}=this.wall.material.uniforms;_.value=(b?this.car.dynamics.wheelbase:this.car.dynamics.track)*.5,S.value=b?y?y.length*.5:v?2.413:this.car.rearEngine?2.022:2.16:1.02,this.shineLamps(C),this.r.clear(),this.r.render(this.studio,C);return}!this.drag&&performance.now()/1e3-this.lastInteraction>4&&(this.orbit+=t*.1);const d=this.orbit,u=.19+this.orbitY,{big:p}=this,m=p?.middle??0,g=this.cam,x=(p?5.1+p.length*.85:this.car.pickup?8.405:this.car.rearEngine?7.41:7.8)*Math.max(1,1.53/this.aspect)*this.zoom;g.position.set(Math.sin(d)*x*Math.cos(u),.84+Math.sin(u)*x,m-Math.cos(d)*x*Math.cos(u)),g.fov=30,g.lookAt(0,p?p.tall*.42:this.car.pickup?.632:.55,m),g.updateProjectionMatrix(),this.studioFrame(g)}async race(t,o=ki(t),s=()=>{}){s("files"),Vt&&this.title.rest?.(),this.garage=!1,this.chaseHeading=null,this.frame=0,this.budget.reset(),this.preset==="auto"&&this.strain>2&&this.resize();const{textures:n}=this.base;if(this.track!==t||this.climate!==o||this.textures!==n){this.textures=n,this.climate=o,this.world?.dispose?.(),this.city?.dispose(),this.city=null,this.sun?.shadow.dispose(),this.crash?.dispose(),this.spray?.dispose(),this.drizzle?.dispose(),this.halos?.dispose();const i=this.scene=new Je,r=t.id==="santa";i.fog=new Un(o.fog,o.density),i.background=i.fog.color;const[h,f,c,l,d,u,p]=await Promise.all([this.light?this.studio.environment:ni(t.id),ud(t),uh(),r?Vh():null,Nr(),t.id==="apuseni"?yh():null,t.layby?null:S1()]);s("world"),Vt&&await new Promise(x=>setTimeout(x)),i.environment=h;const m=f?.horizon;i.fog.density=Wr(o,m),this.cam.far=m?Zn:f?4600:1500,this.mirrorFar=m?Zn:f?4600:380,i.environmentIntensity=o.environment,this.cockpit.scene.environment=i.environment,this.cockpit.scene.environmentIntensity=.24,this.sun=xr(i),this.fitShadow(),this.sun.intensity=o.sun,this.sun.color.set(o.sunColor),this.sunVector=new ce(...js(t));const g=i.children.find(x=>x.isHemisphereLight);g.layers.enable(mt),this.sun.layers.enable(mt),g.color.set(o.sky),g.groundColor.set(o.ground),g.intensity=o.bounce,this.r.extensions.has("EXT_color_buffer_float")&&(this.optics??=new Oa(this.r)),this.illumination=new Bd(t,o,i,this.sun,g),this.world=cd(i,t,this.illumination.live,{survey:f,stones:c,wood:l,trees:d,yards:u,faces:p,textures:n}),this.track=t,this.aimSun=Ld(this.sun,this.sunVector,this.world.shadowCentre),this.roadAhead=new ce,s("pictures"),await this.world.ready,this.world.prepare(this.r),this.spray=new ji(i,o,this.car.dynamics),this.crash=new Bi(i,this.world),this.halos=null,this.drizzle=o.rain?new cr(i,o,!1,t):null}(!this.halos||this.stageCar!==this.car)&&(this.halos?.dispose(),this.stageCar=this.car,this.world.fitLighting(this.car,this.ext.root),this.halos=new Ls(this.scene,this.car)),this.cockpit.scene.environment=this.scene.environment,this.cockpit.scene.environmentIntensity=.24,this.ext.prepareStage?.(),this.spray.clear(),this.scene.add(this.ext.root),this.ghost&&(this.ghost.root.visible=!1,this.scene.add(this.ghost.root)),this.rival?.addTo(this.scene),this.field&&this.scene.add(this.field.root),this.cityLibrary&&(this.city??=new vu(this.cityLibrary,this.world,o,64,!Vt),this.scene.add(this.city.root)),this.split?.prepare();const a=[this.scene.uuid,this.ext.root.uuid,this.quality,this.rival?.ghost.root.uuid,this.city?.root.uuid,this.field?.root.uuid,this.split?.second.ext.root.uuid].join();this.warmed!==a&&(this.warmed=a,s("shaders"),await this.warm())}async warm(){const{r:t,scene:o,cam:s}=this,n=this.cockpit.scene,i=!!this.optics&&this.quality==="high"?this.optics.sceneBuffer:null,r=t.getRenderTarget();t.setRenderTarget(i);const h=[t.compileAsync(o,s),t.compileAsync(n,this.cockpit.camera)];if(t.setRenderTarget(r),await Promise.all(h),Vt||o!==this.scene)return;const f=[],c=[];for(const u of[o,n])u.traverse(p=>{p.visible||(f.push(p),p.visible=!0),p.frustumCulled&&(p.isMesh||p.isPoints||p.isLine)&&(c.push(p),p.frustumCulled=!1)});const l=new Yt;t.getScissor(l);const d=t.getScissorTest();try{i||(t.setScissor(0,0,1,1),t.setScissorTest(!0)),t.setRenderTarget(i),t.render(o,s),t.render(n,this.cockpit.camera)}finally{t.setRenderTarget(r),t.setScissor(l),t.setScissorTest(d);for(const u of f)u.visible=!1;for(const u of c)u.frustumCulled=!0}}draw(t,o,s,n=1,a=null,i=s,r=null,{duel:h=!1,rival:f=null}={}){const{vr:c}=this;if(c&&!c.live)return;this.fitPixels(i,a);const l=!!t.excursion;l&&(a?a.broadcast:!sa)&&(o=2,a=null);const d=o===yl,u=wl(o),p=d!==this.lastShoulder||!sa;this.wasFalling=l;const{track:m,yaw:g}=t,x=m.circuit?m.at(t.s):t.s,{cam:v,r:y,split:b}=this,w=c?.pane??b?.pane??y.domElement,M=this.ext.root,k=M.position;let z=pe(M,t),C=0;if(c){const{x:O,y:$,z:Q}=k;C=ml(M,t,c.ahead),z={...z,x:z.x+k.x-O,y:z.y+k.y-$,z:z.z+k.z-Q}}r&&!this.ghost&&this.ext.silhouette&&(this.ghost=new Ds(this.ext,this.car.dynamics),this.scene.add(this.ghost.root)),this.ghost?.update(t,!h&&(l||t.field)?null:r,h,u!==2),this.rival?.update(t,f,s,this.climate.wetness,u!==2);const _=z.heading+g+C,S=M.rotation.x,A=M.rotation.z,D=t.view;D.lapStart=t.s-x;const P=t.lights??!0,j=ct(t.speed/130,0,1),T=ct(t.rate*.063+.108*Math.atan2(t.v,Math.max(3,Math.abs(t.u))),-.106,.106)*n,L=t.impact*Math.sin(t.elapsed*76)*.067+(t.scrape||0)*Math.sin(t.elapsed*123)*.006,F=t.shake*.061+t.bump*Math.sin(t.elapsed*78)*.012,R=(L+t.heave*1.16+F)*n;M.visible=u!==0,this.roadAhead.set(k.x+Math.sin(_)*13,k.y,k.z-Math.cos(_)*13);const B=this.aimSun(this.roadAhead,!this.frame);if((this.chaseHeading==null||this.lastMode!==2||this.lastShot)&&(this.chaseHeading=_),u===2&&a)a.place(v,M,t,this.world,n);else if(l)gl(v,t,this.world);else if(u===2){const O=Math.atan2(t.v,Math.max(3,Math.abs(t.u))),$=Math.min(1,Math.hypot(t.u,t.v)/6),Q=_+.59*O*$;this.chaseHeading+=Math.atan2(Math.sin(Q-this.chaseHeading),Math.cos(Q-this.chaseHeading))*(1-Math.exp(-4.86*s));const ot=this.chaseHeading,st=this.car.chase.distance+j*.3,nt=m.sample(x-st),lt=z.x-Math.sin(ot)*st,Mt=z.z+Math.cos(ot)*st,gt=Math.cos(nt.heading),_t=Math.sin(nt.heading),zt=(lt-nt.x)*gt+(Mt-nt.z)*_t,kt=m.width*.5+.26,vt=t.field?0:ct(zt,-kt,kt)-zt,oe=(zt+vt)*nt.bank,Ut=xl(lt,nt.y,Mt,this.car.chase.height+j*.18);if(v.position.set(lt+gt*vt,nt.y+oe+Ut+R*.58,Mt+_t*vt),t.field){v.position.y=z.y+Ut+R*.58;const Ft=v.position.y;vl(v.position,new ce(z.x,z.y+.83,z.z),this.world,.65),v.position.y=Ft+this.steady.raise(v.position.y-Ft,s)}const xe=ct(_-ot,-.42,.42)*.54,yt=ot+xe,It=t.field?ct(t.field.grade*2.35,-.73,.45):z.slope*3.4;v.lookAt(z.x+Math.sin(yt)*3.4,z.y+(this.car.chase.aim??1.13)+It+j*.11,z.z-Math.cos(yt)*3.4),v.rotateZ((A*.23-D.roll*.24+L*.074)*n),v.fov=45+j*6}else{const O=u===1,{origin:$,rail:Q}=bl(t.spec.loads?.key),ot=O?new ce(...this.car.hood.eye):new ce(...$);O||(d?ot.set(ot.x+Q.x,ot.y+Q.y,ot.z+Q.z):ot.x+=.02),v.position.copy(ot.applyQuaternion(M.quaternion).add(k)),v.position.y+=R;const st=O?this.car.hood.tilt:d?Q.pitch:.048;v.rotation.set(S-st+D.pitch*(O||d?.88:.51)*n+R*.28,-_-(O?0:d?Q.yaw:T)+F*.087*t.bumpSide*n,A-D.roll*(O||d?.91:.64)*n,"YXZ"),l&&v.quaternion.copy(M.quaternion).multiply(ju.setFromEuler(Fu.set(-st,O||!d?0:-Q.yaw,0))),v.fov=d?Q.fov:(O?62:58)+j*3}!a&&v.aspect<1.05&&(v.fov+=Math.min(26,38*(1.05-v.aspect))),this.field?.update(t,s,this.climate,u),this.city?.update(t.traffic,v,D.rainClock),a?this.steady.forget():this.steady.follow(v,k,l?"falling":t.field?"verge":"road",o,s),v.updateProjectionMatrix();const U=a?.film;U?a.expose(v,M,t,D,y.domElement):a&&Ci(v,a);const I=this.illumination.sample(x,D.rainClock);D.rearCabin=!!a?.rearCabin;const{reflections:q}=this.detail??={reflections:this.quality},W=P&&pn(this.ext);this.world.update(x,b?.follower?0:s,v,this.detail,M,D,u,W);let E=null;(M.visible||d&&this.quality!=="low")&&this.probe&&(E=this.probe.capture(y,this.scene,this.world,k,q,!this.frame||p||u!==this.lastMode));const V=u?0:this.mirrors.pass(this.frame,q,p||this.lastMode!==u);if((M.visible||V)&&this.probe){const O=.21+.86*D.film.rear;this.ext.setFinish?.(E,this.climate.wetness,O,P,D.cover)}this.ext.update(D,!!V),this.crash?.update(t,M,U?a.ray.time:0),this.drizzle?.update(v,s,this.quality,y,M,t,W,U?a.ray:null,a?.broadcast,this.world.lamps),(b||c)&&this.drizzle?.uniforms.screen.value.set(w.width,w.height),this.halos?.update(M,v,this.climate.wetness,D,u,P&&pn(this.ext)),b?.aside(v);const G=!!this.optics&&this.quality==="high";if(this.spray?.update(M,t,u,s,w,v,this.sunVector,G,this.quality),this.spray){const O=this.spray.flecks;O.uniforms.shutter.value=U?.0025:.0128,U&&(O.uniforms.seconds.value+=a.ray.time)}const X=this.adapts&&!U?this.budget.step:0;if(!l&&Math.abs(t.offset)<m.width*.5+4&&this.world.reflect(y,v,x,q,M,X,u===2),y.shadowMap.autoUpdate=B||u!==0||this.lastMode!==u,G){(p||u!==this.lastMode)&&this.budget.restart();const O=this.adapts&&(!a||a.broadcast)?this.budget.observe(i,this.frameLimit):0;this.preset==="auto"&&this.budget.short>2&&this.strain<3&&(this.budget.short=0,this.strain++,this.easeScenery(),this.onStrain?.(this.strain));const $=!u&&this.cropCabin!==!1&&!t.spec.fullScreen&&t.spec.loads?.key!=="renault4"?t1(d,this.aspect,T):null;this.optics.draw(y,this.scene,v,this.sun,I,{vehicle:t,mode:u,focus:a?.focus||0,aperture:a?.aperture,car:u?M:null,dt:s,blur:this.blur,band:$,level:O,reset:!!U||!this.frame||p||a!==this.lastShot,film:U}),this.spray.draw(y,v,this.optics.frames.before.texture),U&&U.add(y,v)}else c?c.road(u,d,v.layers.mask):(y.clear(),y.render(this.scene,v));if(y.shadowMap.autoUpdate=!0,!u){if(V&&this.mirrors.capture(y,this.scene,this.world,this.ext,V,this.mirrorFar),this.cockpit.lightCabin){const O=m.id==="santa",$=I,Q=this.sunVector.clone().applyQuaternion(M.quaternion.clone().invert()),ot=D.cover||0;this.cockpit.lightCabin(Q,$.sun*.89*(1-.88*ot),this.sun.color,$.bounce*(O?.87:1.04)*(1-.69*ot),{car:M,climate:$,reflection:E,shadow:y.shadowMap.enabled?this.sun.shadow:null}),this.cockpit.scene.environmentRotation.y=_}this.cockpit.update({...D,track:m,s:x,shoulder:d,occupied:d||this.hands!==!1,aspect:c?16/9:this.aspect,shake:n,lateral:t.ay,forward:t.ax,shakeSpeed:t.shake,look:T,background:this.quality==="high"?this.optics?.frames.before:null}),c?c.cabin():this.optics&&this.quality==="high"?this.optics.drawInterior(y,this.cockpit.scene,this.cockpit.camera):(y.clearDepth(),y.render(this.cockpit.scene,this.cockpit.camera))}this.lastShoulder=d,this.lastMode=u,this.lastShot=a,this.frame++}}export{qu as RallyRenderer};
