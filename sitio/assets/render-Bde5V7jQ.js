import{p as Zo,s as It,w as ro,l as ko,k as Ve,n as Ps,a as Xs,b as Hs,c as Jr,d as t1,e as e1,f as As,u as o1,g as s1,h as n1,i as a1,t as i1,j as Ri,m as r1,o as c1,q as l1,r as Bi,v as Ui,x as f1,y as h1,z as d1,A as Ii,B as u1,C as p1,D as ga,E as m1,F as Fo,G as g1,H as x1,I as v1,J as b1,K as y1,L as w1,M as M1,N as k1,O as xa}from"./survey-DKgb_gRG.js";import{c as De,G as Xt,S as Fn,V as K,a as Ei,A as Te,b as At,d as mt,B as ze,M as et,e as se,P as Lt,D as z1,H as ie,F as ks,f as Se,L as Vi,g as Et,h as Xe,i as le,R as qi,T as ao,j as Ni,k as Xn,l as Zt,m as Qt,E as Hn,n as fe,o as Oi,p as Kn,q as kt,I as Ht,C as ht,r as ne,O as S1,s as wt,t as Vt,u as Gt,v as Zn,w as it,x as ot,y as je,z as lt,J as _1,K as C1,N as ve,Q as co,U as P1,W as xt,X as A1,Y as at,Z as D1,_ as T1,$ as rt,a0 as $,a1 as Mt,a2 as Qn,a3 as tt,a4 as dt,a5 as j1,a6 as F1,a7 as L1,a8 as Ao,a9 as os,aa as Jn,ab as R1,ac as X,ad as W,ae as J,af as ut,ag as gt,ah as $e,ai as Ye,aj as Ws,ak as B1,al as U1,am as Wi,an as I1,ao as E1,ap as V1,aq as q1,ar as Gi,as as Qo,at as N1,au as Ae,av as O1,aw as W1,ax as Gs,ay as G1,az as Jo,aA as $1,aB as Dt,aC as $i,aD as Yi,aE as Xi,aF as Ln,aG as Y1,aH as X1,aI as H1,aJ as K1,aK as Z1,aL as Q1,aM as J1,aN as t2,aO as ta,aP as Hi,aQ as e2,aR as o2,aS as be,aT as Ct,aU as ce,aV as ea,aW as $o,aX as s2,aY as n2,aZ as a2,a_ as i2,a$ as Ds,b0 as r2,b1 as c2,b2 as l2,b3 as f2,b4 as Rn,b5 as Ce,b6 as me,b7 as h2,b8 as d2,b9 as u2,ba as p2,bb as m2,bc as g2,bd as x2,be as v2,bf as oa,bg as io,bh as Ne,bi as va,bj as b2,bk as Ki,bl as wo,bm as Zi,bn as y2,bo as w2,bp as M2,bq as k2,br as Qi,bs as z2,bt as S2,bu as Ji,bv as to,bw as sa,bx as ts,by as tr,bz as _2,bA as C2,bB as P2,bC as A2,bD as ba,bE as ya,bF as D2,bG as er,bH as Ut,bI as T2,bJ as j2,bK as F2,bL as or,bM as L2,bN as R2,bO as B2,bP as Ts,bQ as U2,bR as I2,bS as E2,bT as V2,bU as sr,bV as nr,bW as ar,bX as q2,bY as N2,bZ as O2,b_ as W2,b$ as G2,c0 as $2,c1 as Y2,c2 as X2,c3 as H2,c4 as wa,c5 as K2,c6 as Z2,c7 as Q2,c8 as J2,c9 as Ma,ca as ka,cb as za,cc as tc,cd as ec,ce as oc,cf as sc,cg as nc,ch as ac,ci as ic,cj as rc}from"./index-ZmRNaiSe.js";import{D as cc}from"./rearview-D23_qilS.js";import{m as lc,S as ir}from"./weather-DjXV8_H-.js";function Sa([t,e],o){function s(n){if(n.geometry&&o(n.geometry),!!n.material)for(const i of Array.isArray(n.material)?n.material:[n.material]){o(i);for(const[a,r]of Object.entries(i))r?.isTexture&&!r.isRenderTargetTexture&&a!=="envMap"&&o(r)}}t.root.traverse(s),e.scene.traverse(s)}class fc{constructor(e=3){this.limit=Math.max(1,e),this.models=new Map}async load(e){return this.models.get(e)??Promise.all([e.exterior(),e.cockpit()])}select(e,o){const s=this.models;if(s.delete(e),s.set(e,o),s.size<=this.limit)return;const n=s.keys().next().value,i=new Set;Sa(s.get(n),a=>i.add(a)),s.delete(n);for(const a of s.values())Sa(a,r=>i.delete(r));for(const a of i)a.dispose()}}class _a{constructor(e,o,s){this.name=e,this.rise=o,this.fall=s,this.up=!1,this.phase=0,this.delay=null}advance(e,o){if(this.up){if(this.phase===1)return!1;this.delay===null&&(o?.("lift"+this.name),this.delay=.075);const s=Math.min(this.delay,e);this.delay-=s,this.phase=Math.min(1,this.phase+(e-s)/this.rise)}else{if(!this.phase)return this.delay=null,!1;this.phase=Math.max(0,this.phase-e/this.fall),this.phase||(this.delay=null,o?.("shut"+this.name))}return!0}get opening(){return this.phase*(2-this.phase)}}class hc{constructor(){this.hatch=new _a("Hatch",1.02,.58),this.bonnet=new _a("Bonnet",.83,.47),this.active=null}select(e){const o=e===8?this.hatch:e===6?this.bonnet:null;this.active!==o&&(this.active&&(this.active.up=!1),this.active=o,o&&(o.up=!0))}toggle(){this.active&&(this.active.up=!this.active.up)}advance(e,o){if(!(e>0))return!1;const s=this.bonnet.advance(e,o),n=this.hatch.advance(e,o);return s||n}get pose(){return{gate:this.hatch.opening,open:this.bonnet.opening,inspection:this.hatch.up||this.hatch.phase>0}}}function dc([t,e,o]){const s=new At({transparent:!0,depthWrite:!1,blending:Te,uniforms:{head:{value:new K(Math.abs(t),e,o)},bulbs:{value:new mt(1,1)},illumination:{value:0},driver:{value:new K}},vertexShader:`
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
    `}),n=new ze(3.58,1.61,4.15).translate(0,e-.108,o-1.947);return new et(n,s)}class $s{constructor(e,o){this.flares=[];const s=this.map=De(128,128,i=>{const a=i.createRadialGradient(64,64,0,64,64,64);for(const[r,h]of[[0,1],[.061,.86],[.14,.54],[.25,.24],[.53,.054],[1,0]])a.addColorStop(r,"rgba(255,255,255,"+h+")");i.fillStyle=a,i.fillRect(0,0,128,128)},!1),n=i=>new Ei({map:s,color:i,opacity:.38,depthWrite:!1,transparent:!0,blending:Te});this.front=n(o.lampGlow?.colour??16770734),this.strength=o.lampGlow?.strength??1,this.stop=n(16717834),this.rear=n(16720401),this.group=new Xt,this.shaft=dc(o.headlights?.[0]||[.53,.61,-2.012]),this.shaft.layers.set(3),this.group.add(this.shaft);for(const[i,a,r]of o.headlights||[]){const h=new Fn(this.front);h.scale.set(1.08,.75,1),this.flares.push({glow:h,source:new K(i,a,r)}),this.group.add(h)}for(const i of[-1,1])for(const a of[!1,!0]){const r=new Fn(a?this.stop:this.rear);r.scale.set(a?.52:.41,a?.397:.32,1);const[h,c,l]=o.rearLights?.[a?"stop":"tail"]||[.589,.599,2.178];this.flares.push({glow:r,source:new K(i*h,c,l)}),this.group.add(r)}e.add(this.group)}update(e,o,s,n,i,a=!0){const r=this.group;if(r.visible=i===2||i===3,!r.visible)return;o.layers.enable(3),r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.translateY(.442+(n.heave||0)),r.rotateX(n.pitch||0),r.rotateZ(-(n.roll||0)),r.translateY(-.442),r.updateMatrixWorld(!0);const h=this.shaft.material.uniforms,c=r.worldToLocal(h.driver.value.copy(o.position)),l=n.condition?.lamps||0;h.bulbs.value.set(l&1?0:1,l&2?0:1);for(const{glow:d,source:u}of this.flares)d.visible=!(l&(u.x<0?1:2)*(u.z<0?1:4)),d.position.copy(c).sub(u).setLength(.087).add(u);const f=-c.z/Math.max(.05,c.length());this.shaft.visible=a&&(l&3)!==3&&f>.04&&s>.02,h.illumination.value=.32*s*Math.min(1,f*1.4),this.front.opacity=a?Math.max(0,f)*(.22+.28*s)*this.strength:0,this.rear.opacity=a?.265*Math.max(0,-f):0,this.stop.opacity=Math.min(1,(n.brake||0)*2.7)*.81*Math.max(0,-f)}dispose(){this.map.dispose(),this.rear.dispose(),this.front.dispose(),this.stop.dispose(),this.shaft.geometry.dispose(),this.shaft.material.dispose(),this.group.removeFromParent()}}const uc={};class pc{constructor(e,o){this.car=o.livery,this.halos=new $s(e,o),this.halos.strength*=2.2;const s=this.map=De(128,256,(i,a,r)=>{for(let h=0;h<r;h++){const c=h/(r-1),l=a*(.16+.32*c),f=Math.min(1,c/.13),d=(1-c)**1.7,u=i.createLinearGradient(a/2-l,0,a/2+l,0);for(let p=0;p<=8;p++){const m=p/4-1,g=f*d*Math.exp(-3.2*m*m)*(1-m**8);u.addColorStop(p/8,`rgba(255,255,255,${g.toFixed(3)})`)}i.fillStyle=u,i.fillRect(0,h,a,1)}},!1);this.material=new se({map:s,color:o.lampGlow?.colour??16770734,opacity:.75,transparent:!0,depthWrite:!1,blending:Te,fog:!1}),this.shape=new Lt(1,1).rotateX(-Math.PI/2),this.pools=new Xt,this.pools.name="Light on the floor";const n=(o.headlights||[]).reduce((i,a)=>Math.abs(a[0])>Math.abs(i?.[0]||0)?a:i,null);if(n)for(const i of[-1,1]){const a=new et(this.shape,this.material);a.scale.set(2.3,1,3.1),a.rotation.y=Math.PI,a.position.set(i*Math.abs(n[0]),.006,n[2]-1.62),this.pools.add(a)}e.add(this.pools)}update(e,o,s,n=!0){this.pools.visible=s&&n,s?this.halos.update(e,o,0,uc,2,!0):this.halos.group.visible=!1}dispose(){this.halos.dispose(),this.map.dispose(),this.material.dispose(),this.shape.dispose(),this.pools.removeFromParent()}}class mc extends z1{constructor(e){super(e),this.type=ie}parse(e){const a=function(M,C){switch(M){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(C||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(C||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(C||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(C||""))}},f=function(M,C,S){C=C||1024;let P=M.pos,D=-1,A=0,T="",j=String.fromCharCode.apply(null,new Uint16Array(M.subarray(P,P+128)));for(;0>(D=j.indexOf(`
`))&&A<C&&P<M.byteLength;)T+=j,A+=j.length,P+=128,j+=String.fromCharCode.apply(null,new Uint16Array(M.subarray(P,P+128)));return-1<D?(M.pos+=A+D+1,T+j.slice(0,D)):!1},d=function(M){const C=/^#\?(\S+)/,S=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,_=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*FORMAT=(\S+)\s*$/,D=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,A={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let T,j;for((M.pos>=M.byteLength||!(T=f(M)))&&a(1,"no header found"),(j=T.match(C))||a(3,"bad initial token"),A.valid|=1,A.programtype=j[1],A.string+=T+`
`;T=f(M),T!==!1;){if(A.string+=T+`
`,T.charAt(0)==="#"){A.comments+=T+`
`;continue}if((j=T.match(S))&&(A.gamma=parseFloat(j[1])),(j=T.match(_))&&(A.exposure=parseFloat(j[1])),(j=T.match(P))&&(A.valid|=2,A.format=j[1]),(j=T.match(D))&&(A.valid|=4,A.height=parseInt(j[1],10),A.width=parseInt(j[2],10)),A.valid&2&&A.valid&4)break}return A.valid&2||a(3,"missing format specifier"),A.valid&4||a(3,"missing image size specifier"),A},u=function(M,C,S){const _=C;if(_<8||_>32767||M[0]!==2||M[1]!==2||M[2]&128)return new Uint8Array(M);_!==(M[2]<<8|M[3])&&a(3,"wrong scanline width");const P=new Uint8Array(4*C*S);P.length||a(4,"unable to allocate buffer space");let D=0,A=0;const T=4*_,j=new Uint8Array(4),L=new Uint8Array(T);let F=S;for(;F>0&&A<M.byteLength;){A+4>M.byteLength&&a(1),j[0]=M[A++],j[1]=M[A++],j[2]=M[A++],j[3]=M[A++],(j[0]!=2||j[1]!=2||(j[2]<<8|j[3])!=_)&&a(3,"bad rgbe scanline format");let R=0,U;for(;R<T&&A<M.byteLength;){U=M[A++];const E=U>128;if(E&&(U-=128),(U===0||R+U>T)&&a(3,"bad scanline data"),E){const I=M[A++];for(let N=0;N<U;N++)L[R++]=I}else L.set(M.subarray(A,A+U),R),R+=U,A+=U}const B=_;for(let E=0;E<B;E++){let I=0;P[D]=L[E+I],I+=_,P[D+1]=L[E+I],I+=_,P[D+2]=L[E+I],I+=_,P[D+3]=L[E+I],D+=4}F--}return P},p=function(M,C,S,_){const P=M[C+3],D=Math.pow(2,P-128)/255;S[_+0]=M[C+0]*D,S[_+1]=M[C+1]*D,S[_+2]=M[C+2]*D,S[_+3]=1},m=function(M,C,S,_){const P=M[C+3],D=Math.pow(2,P-128)/255;S[_+0]=Se.toHalfFloat(Math.min(M[C+0]*D,65504)),S[_+1]=Se.toHalfFloat(Math.min(M[C+1]*D,65504)),S[_+2]=Se.toHalfFloat(Math.min(M[C+2]*D,65504)),S[_+3]=Se.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;const y=d(g),x=y.width,w=y.height,v=u(g.subarray(g.pos),x,w);let b,k,z;switch(this.type){case ks:z=v.length/4;const M=new Float32Array(z*4);for(let S=0;S<z;S++)p(v,S*4,M,S*4);b=M,k=ks;break;case ie:z=v.length/4;const C=new Uint16Array(z*4);for(let S=0;S<z;S++)m(v,S*4,C,S*4);b=C,k=ie;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:x,height:w,data:b,header:y.string,gamma:y.gamma,exposure:y.exposure,type:k}}setDataType(e){return this.type=e,this}load(e,o,s,n){function i(a,r){switch(a.type){case ks:case ie:a.colorSpace=Vi,a.minFilter=Et,a.magFilter=Et,a.generateMipmaps=!1,a.flipY=!0;break}o&&o(a,r)}return super.load(e,i,s,n)}}async function rr(t){const e=await Xe(t,"Lighting map could not be loaded"),{data:o,width:s,height:n,type:i}=new mc().parse(e),a=new le(o,s,n,qi,i);return a.colorSpace=Vi,a.minFilter=a.magFilter=Et,a.flipY=!0,a.needsUpdate=!0,a}const cr=`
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
`;function gc(t){const e=new et(new Oi(5,32,20),new At({uniforms:{workshop:{value:t}},depthWrite:!1,side:Kn,vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w;
      }
    `,fragmentShader:cr+`
      varying vec3 direction;
      void main(){
        gl_FragColor=vec4(room(normalize(direction)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}));return e.frustumCulled=!1,e.renderOrder=-10,e.name="Workshop walls",e}const xc=`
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
`;function vc(t,e,o,s){const n=new kt({name:"Worn workshop floor",color:6711142,fog:!1,map:e,normalMap:o,normalScale:new mt(.29,.29),metalness:.09,roughness:.7});n.onBeforeCompile=a=>{a.uniforms.axles={value:s},a.uniforms.workshop={value:t},a.vertexShader=`varying vec3 here;
`+a.vertexShader.replace("#include <begin_vertex>",`
      here=(modelMatrix*vec4(position,1.)).xyz;
      #include <begin_vertex>
    `),a.fragmentShader=cr+`varying vec3 here;uniform vec2 axles;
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
      `)};const i=new et(new Lt(19,19),n);return i.rotation.x=-Math.PI*.5,i.receiveShadow=!0,i}function bc(t){const{width:e,data:o}=t.image,s=new Uint16Array(e*4),n=Math.round(e*.38)*4;for(let i=0;i<o.length;i+=s.length)s.set(o.subarray(i,i+s.length)),o.set(s.subarray(n),i),o.set(s.subarray(0,n),i+s.length-n);for(let i=0;i<o.length;i+=4){const a=Se.fromHalfFloat(o[i+1]),r=a>1.55?Math.pow(1.55/a,.825):1;for(let h=0;h<3;h++){const c=Se.fromHalfFloat(o[i+h]);o[i+h]=Se.toHalfFloat(Math.min(128,c*r*(h===0?.81:h===2?1.27:1.02)))}}t.mapping=Hn,t.wrapS=Qt,t.generateMipmaps=!0,t.minFilter=fe,t.needsUpdate=!0}async function yc(t){const e=new ao(new Ni().setURLModifier(Xn)),[o,s,n]=await Promise.all([rr("/env/workshop.hdr"),e.loadAsync("/ground/concrete_layers_diff.webp"),e.loadAsync("/ground/concrete_layers_nor_gl.webp")]);bc(o),s.colorSpace=Zt;for(const h of[s,n])h.wrapS=h.wrapT=Qt,h.repeat.setScalar(19/4.2),h.anisotropy=6;const{lift:i,footprint:a}=t.userData,r=new Xt;r.add(gc(o),vc(o,s,n,a)),t.add(r),t.userData.room=r,t.userData.photo=o,t.userData.neutral=t.environment,i.visible=!1}function wc(t){const e=t?[[-.93,.23],[-.75,-.72],[.29,-.86],[.97,-.15],[.77,.013],[.63,.69],[-.39,.94]]:[[-.92,.25],[-.64,-.67],[.13,-.94],[.78,-.57],[.99,.23],[.48,.78],[-.54,.67]],o=(c,l,f,d)=>e.map(([u,p],m)=>[u*c+f,l+.13*Math.sin(m*3.47)+u*.086+p*.072,p*c+d]),s=o(t?.91:.672,.83,.051,.035),n=o(1,.17,0,0),i=o(t?.923:.797,-.81,-.043,.014),a=[],r=(c,l,f)=>a.push(...c,...l,...f);for(let c=0;c<e.length;c++){const l=(c+1)%e.length;r([0,1.02,0],s[l],s[c]),r([0,-.94,0],i[c],i[l]);for(const[f,d]of[[s,n],[n,i]])r(f[c],f[l],d[c]),r(d[c],f[l],d[l])}const h=new Vt;return h.setAttribute("position",new wt(a,3)),h.computeVertexNormals(),h}function Mc(){const t=new S1(1),e=t.attributes.position,o=[];for(let s=0;s<e.count;s++){const n=e.getX(s);e.setX(s,n>.9?.18:n<-.9?-1:0),o.push(...n>.9?[10,6.12,2.4]:n<-.9?[.38,.014,.002]:[5.46,1.48,.12])}return t.setAttribute("color",new wt(o,3)),t}function kc(t){t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec4 chipCentre=modelViewMatrix*instanceMatrix[3];
    float distanceToLens=-chipCentre.z;
    transformed*=smoothstep(.095,.92,distanceToLens);
  `)}function Ks(t,e,o){const s=e==="spark",n=e==="glass",i=s?new se({vertexColors:!0,transparent:!0,blending:Te,depthWrite:!1,toneMapped:!1}):n?new kt({roughness:.146,metalness:.39,envMapIntensity:1.75,transparent:!0,opacity:.718,depthWrite:!1,flatShading:!0}):new kt({roughness:.72,metalness:.075,flatShading:!0});i.onBeforeCompile=kc,i.customProgramCacheKey=()=>"chip-focus-1";const a=new Ht(s?Mc():wc(n),i,o);return a.name=s?"Hot metal flakes":n?"Lens splinters":"Road debris",a.frustumCulled=!1,a.visible=!1,a.receiveShadow=!s,s||(a.setColorAt(0,new ht),a.instanceColor.setUsage(ne)),(n||s)&&(a.renderOrder=s?5:3),a.instanceMatrix.setUsage(ne),t.add(a),a}const js=16,Ca=()=>Array.from({length:js},()=>new Gt),na=`
  uniform vec4 contactPoint[${js}];
  uniform vec4 motion[${js}];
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
`,aa=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
`;function ia(t,e,o,s,n,i){const a=new Zn;a.setIndex(e.index);for(const[h,c]of Object.entries(e.attributes))a.setAttribute(h,c);a.instanceCount=0;const r=new et(a,new At({uniforms:o,transparent:!0,side:it,depthWrite:!1,forceSinglePass:!0,vertexShader:n,fragmentShader:`
      varying vec2 coord;
      varying float opacity;
      varying float light;
      uniform sampler2D turbulence;
      ${i}`}));return r.frustumCulled=!1,r.visible=!1,r.name=s,r.renderOrder=3,t.add(r),r}function zc(t,e){const o=new Lt(1,1,142,8);return ia(t,o,e,"Water displaced by bodywork",na+`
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
    ${aa}
  }`)}function lr(t,e){const o=[],s=[],n=[],i=ot(e);for(let r=0;r<t;r++){const h=i(),c=i(),l=i(),f=i(),d=o.length/3;for(const[u,p]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.push(u,p,0),s.push(h,c,l,f);n.push(d,d+1,d+2,d,d+2,d+3)}const a=new Vt;return a.setAttribute("position",new wt(o,3)),a.setAttribute("launch",new wt(s,4)),a.setIndex(n),a}function Sc(t,e){return ia(t,lr(288,801),e,"Aerated jets",`
    attribute vec4 launch;
    varying float seedOffset;`+na+`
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
      ${aa}
    }`)}function _c(t,e){return ia(t,lr(1352,641),e,"River droplets","attribute vec4 launch;"+na+`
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
    ${aa}
  }`)}class Cc{constructor(e,o){this.points=Ca(),this.motion=Ca();const s={turbulence:{value:o},contactPoint:{value:this.points},motion:{value:this.motion}};this.layers=[zc(e,s),Sc(e,s),_c(e,s)]}update(e,o){let s=0;if(e)for(let n=e.length-1;n>=0&&s<js;n--){const i=e[n],a=o-i.at;a<0||a>1.48||(this.points[s].set(i.x,i.y,i.z,a),this.motion[s].set(i.vx,i.vz,Math.max(0,-i.vy),i.strength),s++)}for(const n of this.layers)n.visible=s>0,n.geometry.instanceCount=s}dispose(){for(const e of this.layers)e.removeFromParent(),e.geometry.dispose(),e.material.dispose()}}const ge=K,Mo=9.81,Pc=[8484723,13748150,3485997,6118745],Ac=[4995626,9598043,5523254,3288101],Dc=[16766846,16771462,12355911,9789479],Tc=[13945261,15328218,11736588,3684145],jc=[16766106,9728850,12095586,7951157],Fc=[15859706,12180443,13816003,8429989],Lc=[6358529,14100486,10424324,16746529],Lo=t=>t()*2-1;function Rc(t,e,o,s,n){const i=[];let a=0,r=t.clone(),h=e.clone();for(let c=0;c<4;c++){const l={start:a,p:r.clone(),u:h.clone()};i.push(l);let f=.004;for(;a+f<o;){const d=r.x+h.x*f,u=r.z+h.z*f,p=s(d,u)+.01,m=r.y+(h.y-Mo*.5*f)*f;if(m<=p&&h.y<Mo*f){f=Math.max(.001,f-(m-p)/(h.y-Mo*f)),r.addScaledVector(h,f),r.y=s(r.x,r.z)+.01,a+=f,h.y=(Mo*f-h.y)*n,h.x*=.54,h.z*=.54;break}f+=lt((m-p)*.064,.023,.14)}if(a===l.start)break;if(c===3||h.y<.34){i.push({start:a,p:r.clone(),u:new ge,rest:!0});break}}return i}function Bc(t,e){const o=new je;ve(o,t,e);const s=new ge(t.x,t.y,t.z).applyQuaternion(o.quaternion).add(o.position),n=new ge(t.nx,t.ny,t.nz).applyQuaternion(o.quaternion),i=new ge(t.v||0,0,-t.u).applyQuaternion(o.quaternion);return t.point&&(s.copy(t.point),t.point.normal&&n.copy(t.point.normal),t.point.velocity&&i.copy(t.point.velocity)),{origin:s,change:n,v:i,frame:o}}function Uc(t,e,o){const{origin:s,change:n,v:i}=Bc(t,e),a=e.sample(t.s),r=Math.sin(a.heading),h=-Math.cos(a.heading),c=(x,w)=>{const v=x-a.x,b=w-a.z,k=b*r-v*h;return o&&(t.point?.outside||Math.abs(k)>e.width*.5+.63)?o(x,w):a.y+a.slope*(v*r+b*h)+a.bank*k},l=ot(13141*t.id+Math.round(t.at*120)),f=t.material==="bale",d=t.material==="post",u=t.material==="wood"||t.material==="tree"||t.material==="timber"||f,p=t.material==="steel"||t.material==="sign",m=t.glass,g=[],y=Math.max(0,Math.floor(t.stress*30+(t.breakaway?d?6:f?52:34:0)+(m?25:0)+t.delta));for(let x=0;x<Math.min(y,95);x++){const w=m&&x<25,v=!w&&p&&l()<.52,b=w?t.z<0?Fc:Lc:p?Pc:f?Dc:d?Tc:u?jc:Ac,k=new ht(b[Math.floor(l()*b.length)]),z=.007+(v?.006:w?.027:u?.097:.043)*l()**2,M=new ge(z*(u?1.95:1),z*(.15+l()*.32),z*(.34+l()*.47));w?M.set(z,8e-4+z*.034,z*.64):f?M.set(z*1.52,.0016,.0023):u?M.set(z*1.61,z*.12,z*.225):p?M.y*=.41:M.multiplyScalar(.72);const C=s.clone().add(new ge(Lo(l)*.15,Lo(l)*.115,Lo(l)*.19)),S=i.clone().multiplyScalar(l()*.54),_=Math.min(9,1+.54*t.delta+(t.breakaway?.15*t.closing:0));S.addScaledVector(n,_*(l()-.49)),S.x+=Lo(l)*_*.93,S.z+=Lo(l)*_*.65,S.y+=.31+l()*(2.45+_*.43),v&&S.multiplyScalar(1.7);const P=v?.094+l()*.32:2.55+l()*2.46,D=Rc(C,S,P,c,v?.57:w?.53:.29);g.push({radius:M,chip:k,spark:v,optic:w,life:P,flights:D,spin:31*l()+8})}return g}function Ic(t,e){const o={cloud:{value:e},soot:{value:0}},s=new At({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:`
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
    `}),n=new Ht(new Lt,s,42);return n.frustumCulled=!1,n.visible=!1,n.name="Steam from radiator",n.renderOrder=2,t.add(n),n}class fr{constructor(e,o){this.world=o,this.parts=Ks(e,"chip",480),this.lenses=Ks(e,"glass",128),this.sparks=Ks(e,"spark",256),this.batches=[this.parts,this.lenses,this.sparks],this.map=lc(),this.steam=Ic(e,this.map),o.course?.stream&&(this.river=new Cc(e,this.map)),this.cache=new WeakMap,this.axis=new ge(1,0,0),this.speed=new ge,this.emission=new ge,this.slipstream=new ge,this.pose=new je}update(e,o,s=0){this.river?.update(e.excursion?.splashes,e.elapsed+s);const n=e.condition,i=this.parts,a=this.sparks,r=this.pose;this.steam.visible=!1;for(const v of this.batches)v.visible=!1,v.count=0;if(!n||!n.serial&&!n.radiator)return;const h=e.elapsed+s;for(const v of n.events){const b=h-v.at;if(b<0||b>5.02)continue;this.cache.has(v)||this.cache.set(v,Uc(v,e.track,this.world.ground));const k=this.cache.get(v);for(const z of k){if(b>=z.life)continue;const M=z.spark?a:z.optic?this.lenses:i;if(M.count===M.instanceMatrix.count)continue;const C=z.flights;let S=0;for(;S+1<C.length&&C[S+1].start<=b;)S++;const _=C[S],P=b-_.start;r.position.copy(_.p),_.rest||(r.position.addScaledVector(_.u,P),r.position.y-=Mo*.5*P*P);const D=lt((z.life-b)*(z.spark?9:2),0,1);if(z.spark){this.speed.copy(_.u),this.speed.y-=Mo*P;const A=(.0015+z.radius.x*.185)*D;r.scale.set(lt(this.speed.length()*.007,.013,.21)*D,A,A),r.quaternion.setFromUnitVectors(this.axis,this.speed.normalize())}else{const A=_.rest?0:b*z.spin;r.rotation.set(A*.712,z.spin+A,A*.428),r.scale.copy(z.radius).multiplyScalar(D),_.rest&&(r.position.y+=z.radius.y*.9-.0092),M.setColorAt(M.count,z.chip)}r.updateMatrix(),M.setMatrixAt(M.count++,r.matrix)}}for(const v of this.batches)v.count&&(v.visible=!0,v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0));const c=lt((n.temperature-114)/25,0,1)*lt(n.motor*1.7,0,1),l=_1(e,s)+c;if(l<.03)return;const f=this.steam;f.visible=!0,f.material.uniforms.soot.value=c;const d=C1(e.spec),u=n.rupture,p=u?lt(u.x,d.x-.28,d.x+.28):d.cap,m=Math.max(0,h-(u?.at??0)),g=Math.hypot(e.u,e.v),y=this.emission.set(p,d.vent,d.z);y.applyQuaternion(o.quaternion).add(o.position);const x=this.slipstream.set(-e.v,0,e.u).applyQuaternion(o.quaternion),w=r.matrix;for(let v=0;v<f.count;v++){const b=(v/f.count+m*.862)%1,k=.039+b*.264,z=b*b/(b+.088)*.76;r.position.copy(y).addScaledVector(x,z),r.position.x+=k*Math.sin(v*12.764+b*1.94),r.position.y+=b*(1.68+Math.sin(v)*.408)+b*b*.58,r.position.z+=k*Math.cos(v*10.4-1.42*b),w.identity().setPosition(r.position),w.elements[0]=.103+1.246*b+g*z*.13,w.elements[1]=.055*h+v*.048;const M=Math.max(0,1-b*(1+.075*g));w.elements[2]=b>m*.862?0:Math.min(.29,.384*l)*M*Math.min(1,11*b),f.setMatrixAt(v,w)}f.instanceMatrix.needsUpdate=!0}dispose(){for(const e of[...this.batches,this.steam])e.removeFromParent(),e.geometry.dispose(),e.material.dispose(),e.dispose();this.river?.dispose(),this.map.dispose()}}function Ec(t,e,o=0){if(!Number.isFinite(e)||e>2.12||e<.65)return null;if(t){const n=Math.min(.325,.6-.153*e),i=e<=1.84?.887:Math.min(1,.887+.52*(e-1.84));return[n,i]}const s=Math.max(0,Math.min(.24,.493-.186*e+o*.33));return s>.03?[s,1]:null}function Oo(t,e,o=0){if(t.scissorTest=!!e,!e)return;const s=Math.max(0,Math.floor(t.height*(e[0]-o))),n=Math.min(t.height,Math.ceil(t.height*(e[1]+o)));t.scissor.set(0,s,t.width,n-s)}function Vc(t,e,o,s){if(!s)return t.render(e,o);const{width:n,height:i}=t.domElement,a=t.getPixelRatio(),r=Math.floor(s[0]*i);t.setScissor(0,r/a,n/a,(Math.ceil(s[1]*i)-r)/a),t.setScissorTest(!0);try{t.render(e,o)}finally{t.setScissorTest(!1),t.setScissor(0,0,n/a,i/a)}}class qc extends co{constructor(){super();const e=new ze;e.deleteAttribute("uv");const o=new kt({side:Kn}),s=new kt,n=new P1(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);const i=new et(e,o);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);const a=new Ht(e,s,6),r=new je;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),a.setMatrixAt(0,r.matrix),r.position.set(-5.607,-.754,-.758),r.rotation.set(0,.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),a.setMatrixAt(1,r.matrix),r.position.set(6.167,.857,7.803),r.rotation.set(0,.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),a.setMatrixAt(2,r.matrix),r.position.set(-2.017,.018,6.124),r.rotation.set(0,.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),a.setMatrixAt(3,r.matrix),r.position.set(2.291,-.756,-2.621),r.rotation.set(0,-.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),a.setMatrixAt(4,r.matrix),r.position.set(-2.193,-.369,-5.547),r.rotation.set(0,.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),a.setMatrixAt(5,r.matrix),this.add(a);const h=new et(e,fo(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const c=new et(e,fo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const l=new et(e,fo(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);const f=new et(e,fo(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const d=new et(e,fo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const u=new et(e,fo(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){const e=new Set;this.traverse(o=>{o.isMesh&&(e.add(o.geometry),e.add(o.material))});for(const o of e)o.dispose()}}function fo(t){return new xt({color:0,emissive:16777215,emissiveIntensity:t})}const{sin:_e,cos:Ee,PI:ra}=Math,Fs=2*ra,no=2694680,ss=15984592,ee=2236192,Nc=1977408,Oc=[11809569,9982499,12160323,3370360,6432807,2506341,5005117,12627342,3691602,8209968,6058627,3422274,6635858];function Wc(t,e,o){const s=ot(t),n=f=>f[Math.floor(s()*f.length)],i=s()<.42,a=e==="start"||e==="finish",r=a?13067545:n(Oc),h=n([4872818,3424600,3353644,5849390,5922138,2763052,2834514]),c=!o&&!a&&s()<.61,l=a?"peak":n(o?["wool","peak","wool","hood","peak","none"]:["peak","none","none","wool","none"]);return{lady:i,jacket:r,trousers:h,knit:c,role:e,marshal:a,headgear:l,length:n(i?[.94,.97,.925,.91]:[.964,.994,1.04,1.025,1.067]),size:i?.856+s()*.133:.955+s()*.223,hat:a?ss:n([Nc,4929322,10629408,3620675,10054692,2564127]),accent:n([15062966,11808278,2309480,4794658,13732903]),face:n([16509400,15518633,16776440,14927797,16113612]),skin:n([11828569,14328956,14593164,14064500]),boots:n([no,4468768,1907481]),shade:.92+.11*s(),scarf:o&&s()<.6,belt:s()<.33,glasses:!o&&s()<.39,stache:!i&&s()<.53,hair:n([2627856,3351322,4796965,2104346]),pattern:c?n([1,1,1,3]):0,stripe:s()<.45||a,faceWide:.91+s()*.168,nose:.92+.15*s(),stance:s()}}const Do=[[0,0,0],[0,286,0],[0,557,23]];for(const t of[-1,1])Do.push([t*192,514,0],[t*192,212,0],[t*192,-52,0],[t*95,0,0],[t*95,-439,0],[t*95,-868,0]);Do.push([0,0,0]);class Gc{constructor(e){this.level=e,this.pos=[],this.index=[],this.col=[],this.uv=[],this.j=[],this.w=[],this.color=new ht}grid(e,o,s,n){const i=this.pos.length/3,a=Do[s];for(let r=0;r<=o;r++)for(let h=0;h<=e;h++){const[c,l,f,d,u=1,p=.982,m=.971,g=s,y=0]=n(h/e,r/o,h,r);this.pos.push((c+a[0])*.001,(l+a[1])*.001,(f+a[2])*.001);const x=this.color.setHex(d);if(this.col.push(x.r*u,x.g*u,x.b*u),this.uv.push(p,1-m),this.j.push(s,g,0,0),this.w.push(1-y,y,0,0),r<o&&h<e){const w=i+(e+1)*r+h,v=w+e+1;this.index.push(w,w+1,v,v,w+1,v+1)}}}loft(e,o,s,n=12,i=-1,a=0){const r=Math.max(5,Math.round(n*[.385,.64,1][this.level]));this.grid(r,s.length-1,e,(h,c,l,f)=>{const[d,u,p,m=0,g=0,y=1,x=o,w=e,v=0]=s[f],b=(h-.5)*Fs,k=a*(.46*Ee(4*b+f*.85)+.32*_e(b*7-f*.23)+.22*Ee(3*b-f*.98)),z=k*Math.min(u,p,16)/16,M=y*(1+k*.025);return[g+_e(b)*(u+z),d+z*.69,m+Ee(b)*(p+z),x,M,i<0?.982:i*.25+.008+.223*h,i<0?.971:.755+.183*(1-c),w,v]})}oval(e,o,s,n,i,a,r,h,c=10){const l=[],f=this.level===2?7:4;for(let d=0;d<=f;d++){const u=ra*(d/f-.5);l.push([n+r*_e(u),a*Ee(u),h*Ee(u),i,s,.79+.21*_e(u)])}this.loft(e,o,l,c)}panel(e,o,s,n,i,a,r=1){this.grid(1,1,e,(h,c)=>[...c?h?a:i:h?n:s,o,r])}finish(){const e=new Vt,o=(s,n,i)=>e.setAttribute(s,new wt(n,i));return o("position",this.pos,3),o("color",this.col,3),o("uv",this.uv,2),e.setAttribute("skinIndex",new A1(this.j,4)),o("skinWeight",this.w,4),e.setIndex(this.index),e.computeVertexNormals(),e}}function $c(t,e,o){const{lady:s,hat:n,hair:i,headgear:a}=e,r=[10,20,40][t.level],h=[8,16,24][t.level],c=a!=="none",l=238;if(t.grid(r,h,2,(p,m,g,y)=>{const x=(p-.5)*Fs,w=o[Number(s)*3920+y*(48/h)*80+g%r*(80/r)]/1.86,v=267*m,b=-41*at((v-188)*.014),k=1+.075*_e(m*ra*2),z=w*_e(x)*e.faceWide*k,M=w*Ee(x)*(Math.abs(x)<.35?e.nose:1)+b,C=.51+.49*at((v-32)/52),S=c?1-.53*at((v-124)/57):1;return[z,v,M,e.face,e.shade*S*C,.007+.986*p,(384*Number(s)+1+382*(1-m))/1024]}),e.stache&&t.level>0)for(const p of[-1,1])t.oval(2,i,17*p,93,99*e.nose,21,6,6),t.oval(2,i,32*p,89,95*e.nose,9,7,5);if(e.glasses&&t.level){for(const p of[-1,1])t.oval(2,1513241,38*p,146,91*e.nose,36,22,10),t.oval(2,4215388,38*p,149,95*e.nose,33,16,9),t.oval(2,no,70*p,147,47,5,4,36);t.oval(2,no,0,149,103,10,3.8,4)}if(s&&a!=="hood"&&(t.oval(2,i,0,137,-91,71,81,62,12),t.level>0&&t.oval(2,i,0,80,-107,45,77,39,12)),a==="none")return;const f=a==="wool",d=a==="hood",u=d?e.jacket:n;d&&t.loft(2,u,[[-26,130,103,-42],[46,115,96,-45],[164,103,93,-49],[222,94,83,-49],[260,67,70,-40],[279,4,4,-35]],19,0,3.1),t.loft(2,u,[[169,84,104,-9,0,.5],[172,101,119,-8,0,.64],[185,102,121,-8],[f?202:193,101,120,-8,0,.87],[204,97,115,-8,0,.63],[l,86,103,-11],[265,59,80,-19],[f?283:274,4,3,-23]],20,f?1:0,1.5),f&&e.stripe&&t.loft(2,e.accent,[[188,104,123,-8],[197,103,123,-8]],18),f||t.grid(t.level?16:6,2,2,(p,m)=>{const g=(p-.5)*2.65;return[(100+11*m)*_e(g),178-24*_e(g)**2-7*m,(102+56*m)*Ee(g)-8,u,.61+.39*m]})}function Yc(t,e){const{jacket:o,knit:s,accent:n,pattern:i,marshal:a}=e,r=e.size,h=s?167:177,c=e.lady?1.072:1,l=a?ss:o,f=[[-7,121,84,1,0,.27],[-6,h+24,143,0,0,.49],[4,h+25,144,0,0,.75],[12,h+25,146,0,0,.74],[16,h+25,146,2,0,.5],[21,h+27,147,4],[38,h+26,149,5,0,.83],[56,h+16,137,3,0,.76],[79,h+18,146,3,0,.94,o,1,.04],[104,h+8,137,1,0,.72,o,1,.08],[122,h+9,137,1,0,.91,o,1,.11],[151,h+2,127,0,0,.95,o,1,.23],[224,h-2,130,0,0,1,o,1,.51],[302,h+10,134,3,0,.83,o,1,.84],[328,h+15,141*c,5,0,.92,o,1,.96],[380,194,139*c,7,0,1,o,1,1],[408,199,136*c,3,0,.92,l,1,1],[454,211,124,-1,0,.96,l,1,1],[478,215,119,-4,0,1,o,1,1],[512,196,105,-6,0,1,o,1,1],[539,159,93,-9,0,.95,o,1,1],[570,104,79,-5,0,.62,o,1,1],[575,71,68,-3,0,.46,o,1,1]].map(([p,m,g,...y])=>[p,m*r,g*Math.sqrt(r),...y]),d=r**.67;t.loft(0,e.trousers,[[-103,46*d,59*d,-18,0,.24],[-93,106*d,89*d,-12,0,.33],[-69,153*d,115*d,-11,0,.48],[-33,174*d,123*d,-9,0,.56],[19,177*d,123*d,-12,0,.41],[72,158*d,115*d,-8,0,.32],[84,71*d,58*d,-7,0,.21]],18,2,4.7),t.loft(0,o,f,22,i,s?3.7:6.3),t.loft(1,e.skin,[[237,70,69,-4,0,.48],[275,58,66,2,0,.61],[340,57,58,9,0,.67]],14);const u=e.scarf?n:s?o:e.hat;if(t.loft(1,u,[[234,98,93,13,0,.4],[245,106,99,16,0,.7],[258,101,94,18],[268,99,96,18,0,.67],[277,99,89,21],[e.scarf?314:284,89,83,18],[e.scarf?317:287,64,62,18,0,.44]],18,1,4.2),t.level>0&&!s){t.grid(3,f.length-2,0,(p,m,g,y)=>{const[x,,w,v,,b=1,,k,z]=f[y+1];return[(p-.5)*18,x,v+w+6-3*Math.abs(p-.5),g===1?no:n,b*.9,.982,.971,k,z]});for(const p of[-1,1]){const m=p*93*r;t.panel(1,l,[m-47,99,121],[m+47,99,121],[m-47,134,124],[m+47,134,124],.68),t.panel(1,o,[m-52,109,122],[m+52,109,122],[m-52,144,122],[m+52,144,122],1.03),t.level>1&&t.oval(1,no,m,117,131,5,5,4,7),Xc(e)&&t.panel(1,no,[4*p,10,159],[25*p,10,159],[95*p,268,98],[77*p,269,101],.68)}}}function Xc(t){return t.role==="camera"||t.belt}function Hc(t,e,o,s){const n=e.jacket,i=e.knit?54:63,a=Math.sqrt(e.size)*(e.knit?.84:.915),r=e.stripe?ss:n,h=[[-582,32,31,0,0,.45,e.hat,s+1,1],[-567,46,43,0,0,.79,e.hat,s+1,1],[-529,45,46,0,0,.8,e.hat,s+1,1],[-524,55,54,0,0,.48,n,s+1,1],[-499,i,61,0,0,.91,n,s+1,1],[-471,i-4,56,0,0,.74,n,s+1,1],[-443,i+4,65,0,0,.96,n,s+1,1],[-381,i+9,68,0,0,.96,n,s+1,1],[-340,i+5,64,0,0,.87,n,s+1,.89],[-314,i+4,61,-6,0,.73,n,s+1,.69],[-301,i+6,68,-10,0,.89,n,s+1,.48],[-283,i-1,65,-5,0,.7,n,s+1,.22],[-253,i+8,69,-1,0,.95,n,s+1,.05],[-176,i+14,73],[-138,i+15,71,0,0,.8,r],[-106,i+20,77,0,0,.96,r],[-96,i+17,74],[-68,i+17,84],[-29,i+15,80],[4,i+11,76],[28,i-4,63],[41,39,39],[51,0,0]].map(([f,d,u,p=0,m=0,...g])=>[f,d*a,u*a,p,m+o*at((f+290)/240)*4,...g]);t.loft(s,n,h,14,e.pattern,5.1);const c=s+2,l=e.scarf?e.boots:e.skin;if(t.loft(c,l,[[-133,11,15,12],[-108,25,36,9],[-78,26,43,5],[-43,24,44,5],[-10,27,34],[13,28,30]],12),t.oval(c,l,-24*o,-61,34,15,41,21,8),t.level===2)for(let f=0;f<4;f++)t.oval(c,l,-11*o,-114+Math.abs(f-2)*5,(f-1.5)*18,14,39,10.6,7);else t.oval(c,l,-11*o,-112,2,18,37,35,7)}function Kc(t,e,o,s){const n=e.trousers,i=s+1,a=e.size**.67,r=[[-839,55,62,5,0,.35,n,i,1],[-833,69,82,5,0,.74,n,i,1],[-811,65,80,2,0,.96,n,i,1],[-788,58,72,2,0,.59,n,i,1],[-778,63,76,0,0,.88,n,i,1],[-745,58,69,-1,0,.92,n,i,1],[-673,61,72,-5,0,.94,n,i,1],[-564,69,82,-13,0,.91,n,i,1],[-501,69,79,-4,0,.82,n,i,1],[-474,68,71,2,0,.65,n,i,.82],[-454,71,78,6,0,1,n,i,.68],[-437,70,79,9,0,.96,n,i,.5],[-420,76,78,6,0,.71,n,i,.27],[-397,72,83,4,0,.85,n,i,.1],[-343,75,84,8],[-264,86,99,10],[-156,96,116,7],[-92,99,129,-1,0,.61,n,0,.16],[-42,100,124,-4,0,.4,n,0,.52],[16,97,111,-6,0,.38,n,0,.82],[42,78,88,-8,0,.2,n,0,1]].map(([c,l,f,d=0,u=0,...p])=>[c,l*a,f*a,d,u-o*at((c+211)/160)*17,...p]);t.loft(s,n,r,15,2,5.6);const h=e.boots;if(t.loft(s+2,h,[[-87,1,1,66,0,.11,ee],[-85,52,124,61,0,.28,ee],[-80,57,139,66,0,.54,ee],[-64,58,141,66,0,.69,ee],[-59,57,141,66,0,.75,e.knit?ss:h],[-54,56,138,64],[-36,55,137,65],[-21,52,123,53],[-13,50,82,12],[32,51,69,0],[84,50,63,-4]],16),t.level===2)for(let c=0;c<4;c++)t.oval(s+2,6575686,0,-12+c*7,136-c*17,37-c*2.7,3.7,6,7)}function Zc(t,e){if(e.role==="camera"){t.loft(15,ee,[[-47,1,1],[-45,88,41],[-38,88,43,0,0,.9,9670792],[-33,88,43],[34,88,43],[37,88,43,0,0,.9,12303276],[46,86,42,0,0,.7,12039599],[47,0,0]],14),t.oval(15,ee,0,46,-7,31,16,24,8);const o=[[27,32,ee],[39,36,ee],[51,36,10919300],[55,38,ee],[86,38,ee],[91,41,4208694],[102,41,ee],[105,35,ee],[101,32,4084579],[103,0,791585]];t.grid(t.level===2?18:10,o.length-1,15,(s,n,i,a)=>{const[r,h,c]=o[a];return[Ee(s*Fs)*h,_e(s*Fs)*h,r,c]})}e.marshal&&(t.panel(15,no,[-94,-117,0],[94,-117,0],[-94,117,0],[94,117,0]),t.panel(15,ss,[-84,-109,-3],[84,-109,-3],[-84,102,-3],[84,102,-3]),t.panel(15,9208438,[-40,89,-6],[40,89,-6],[-40,119,-6],[40,119,-6]),t.panel(15,13216377,[-79,-3,2],[79,-3,2],[-79,9,2],[79,9,2]))}function Qc(t,e,o){const s=new Gc(o);Yc(s,t),$c(s,t,e);for(const n of[-1,1]){const i=n<0?3:9;Hc(s,t,n,i),Kc(s,t,n,i+3)}return Zc(s,t),s.finish()}const Tt=K,To=Mt,{sin:Ft,cos:oe,atan2:Bn,abs:Jc,sqrt:tl}=Math,el=(t,e)=>Bn(Ft(e-t),oe(e-t)),ol=new Qn(0,0,0,"YXZ");new Tt;const hr=new Tt,Wt=new Tt,ho=new Tt,is=new Tt,zo=new Tt,Zs=new Tt,Qs=new Tt,Ke=new Tt,Ro=new Tt,Js=new Tt,he=new Tt,Oe=new To,eo=new To,Un=new To,Pa=new To,Aa=new Tt,Da=new Tt,Ls=new Tt,Bo=new Tt,Ta=new Tt;new To;const sl=t=>new Tt(...Do[t]).multiplyScalar(.001),Rs=Do.map((t,e)=>sl(e)),nl=Rs.map(t=>new To().makeTranslation(-t.x,-t.y,-t.z));function al(){return new D1(Do.map(()=>new T1),nl)}function Bs(t,e,o,s){o.setPosition(s),t.bones[e].matrixWorld.copy(o)}function So(t,e,o,s,n,i,a){Oe.makeRotationFromEuler(ol.set(s,n,i)),Oe.scale(hr.setScalar(a)),Bs(t,e,Oe,o)}function Us(t,e,o,s,n,i,a){Wt.subVectors(o,s);const r=Wt.length();Wt.normalize(),is.set(oe(a),0,-Ft(a)),ho.crossVectors(is,Wt),ho.lengthSq()<.001&&ho.set(Ft(a),0,oe(a)),ho.normalize(),is.crossVectors(Wt,ho).normalize(),Oe.makeBasis(is,Wt,ho),Oe.scale(hr.set(n,r/i,n)),Bs(t,e,Oe,o)}function dr(t,e,o,s,n){Wt.subVectors(e,t);const i=Wt.length();Wt.normalize();const a=(o*o-s*s+i*i)/Math.max(.001,2*i);zo.addScaledVector(Wt,-zo.dot(Wt)).normalize(),n.copy(t).addScaledVector(Wt,a).addScaledVector(zo,tl(Math.max(2e-5,o*o-a*a)))}const rs=[[.384,0,-.17],[.178,0,0],[-.031,0,0],[-.24,.006,.09],[-.436,.071,.51],[-.541,.182,1.04],[-.497,.306,1.29],[-.306,.327,1.21],[-.093,.246,.94],[.143,.156,.53],[.325,.113,.11],[.414,.062,-.14]],ja=[0,0,0];function il(t){const e=t*12,o=Math.floor(e),s=e-o;for(let n=0;n<3;n++){const i=rs[(o+11)%12][n],a=rs[o][n],r=rs[(o+1)%12][n],h=rs[(o+2)%12][n];ja[n]=a+.5*s*(r-i+s*(2*i-5*a+4*r-h+s*(3*(a-r)+h-i)))}return ja}function rl(t,e,o,s,n,i,a,r,h,c){const l=oe(a),f=Ft(a),d=s.marshal?.114:.096+.031*s.stance,u=.042+.068*s.stance;for(const p of[-1,1]){const m=p<0?6:12,g=(i+(p===1?.5:0))%1,[y,x,w]=il(g),v=o*p*tt(d,.082,n),b=o*tt(-u*p,y,n);Ke.set(e.x+v*l+b*f,0,e.z-v*f+b*l);const k=c?h(Ke.x,Ke.z):e.y;Ke.y=k+o*(.084+n*x),Qs.copy(Rs[m]).applyMatrix4(t.bones[0].matrixWorld),zo.set(f+.117*p*l,0,l-.117*p*f),dr(Qs,Ke,.439*o,.429*o,Zs),Us(t,m,Qs,Zs,o,.439,a),Us(t,m+1,Zs,Ke,o,.429,a);const z=at(r.sx*f+r.sz*l,-.5,.5);So(t,m+2,Ke,w*n-z*(1-n),a+.143*p*(1-n),at(r.sx*l-r.sz*f,-.42,.42)*(1-n),o)}}function cl(t,e,o,s,n,i,a,r,h,c,l){const f=e.role==="camera",d=s.marshal,u=oe(h),p=Ft(h);(f||d)&&(Ls.set(-.03,.024,.185).applyMatrix4(eo),f?(Bo.set(-.032,.121,.189).applyMatrix4(Un),Bo.lerp(Ls,1-l),Oe.copy(Un),Bs(t,15,Oe,Bo)):(Bo.set(.192,.031,.247).applyMatrix4(eo),So(t,15,Bo,.61,h-.234,.074,c)));for(const m of[-1,1]){const g=m<0?3:9,y=m*Ft(i*rt-.078),x=f||d&&m>0,w=a*(e.role==="wave"&&m>0||e.role==="start"&&m<0?1:0),v=$(.03,.78,w);Ro.set(.179*m*s.size,.202+.042*v,.006+.027*l*Number(f)).applyMatrix4(eo);const b=s.belt&&m===1&&!d&&!f,k=.026*Ft(r*1.12+e.seed);if(x)f?he.set(m*.091,-.07,.004).applyMatrix4(t.bones[15].matrixWorld):he.set(.073,-.098,-.041).applyMatrix4(t.bones[15].matrixWorld);else{const M=Ft(r*5.96+e.step*11),C=b?.148:.232*s.size+.012*s.stance,S=b?-.094:-.327+k*.37,_=b?.149:.114+k;he.set(m*tt(C,.418+.102*M,v),tt(S,.696+.018*oe(r*6.23),v),tt(_,.153+.057*oe(r*5.89),v)).applyMatrix4(eo)}Ta.set(m*(.154+.042*oe(i*rt)),.095+.185*y,.258+.255*y).applyMatrix4(eo),x||he.lerp(Ta,n),Wt.subVectors(he,Ro),Wt.length()>.557*c&&he.copy(Ro).addScaledVector(Wt.normalize(),.557*c);const z=m*(.32+.63*v+.23*n);f?zo.set(u*m*.73+p*.45,-1.21,-p*m*.73+u*.45):zo.set(u*z-p,-.62-v-.282*n,-p*z-u),dr(Ro,he,.302*c,.264*c,Js),Us(t,g,Ro,Js,c,.302,h),Us(t,g+1,Js,he,c,.264,h),x?So(t,g+2,he,f?-2.74:-2.1,h+m*.24,-m*.13,c):(Pa.copy(t.bones[g+1].matrixWorld),Bs(t,g+2,Pa,he))}}function ll(t,e,o,s,n,i,a,r,h){const c=i.x-o.x,l=i.z-o.z,f=Math.hypot(c,l),d=e.step*rt,u=$(.16,3.8,o.speed),p=(e.step+o.walked/2.5)%1,m=1-$(24,78,f),g=Ft(a*.76+d),y=o.look??el(o.yaw,Bn(c,l)),x=o.yaw+at(y,-.64,.64)*m*(1-u),w=s.length,v=(.018*g+.014*oe(d))*(1-u)-.021*u*oe(p*rt),b=u*(.055+.036*Ft(2*p*rt-.25)),z=(h?r(o.x,o.z):o.y)+w*(.929-b+.005*Ft(1.7*a+d));Da.set(o.x+oe(x)*v,z,o.z-Ft(x)*v);const M=x-.135*u*Ft(p*rt);So(t,0,Da,.063*u,M,-.024*g,w);const C=x+.168*u*Ft(p*rt)+.039*g,S=.035+.018*g+.276*u;Aa.set(0,.286,0).applyMatrix4(t.bones[0].matrixWorld),So(t,1,Aa,S,C,.02*oe(d)-.055*u*Ft(rt*p),w),eo.copy(t.bones[1].matrixWorld);const _=x+at(y+o.yaw-x,-1.08,1.08)*m*(1-.83*u)+.047*g,P=at(Bn(z+w*.7-i.y-.81,f),-.31,.5),D=$(3.2,9,f)*(1-$(45,76,f))*(1-u)*(1-$(.94,1.43,Jc(y)));Ls.subVectors(Rs[2],Rs[1]).applyMatrix4(eo),So(t,2,Ls,.024+P*m+.026*Ft(a*2.32+d)+.082*u,_,.033*g,w),Un.copy(t.bones[2].matrixWorld);const A=(1-u)*(1-$(12,48,f))*$(-.54,.26,Ft(a*1.35+d)+.54);rl(t,o,w,s,u,p,x,n.nodes[o.node],r,h),cl(t,e,o,s,u,p,A,a,x,w,D)}let tn;async function fl(){return tn||(tn=new Uint8Array(await Xe("/people/profiles.bin","Missing spectator profiles"))),tn}function hl(t,e){const o=De(64,64,i=>{const a=i.createRadialGradient(32,32,1,32,32,32);a.addColorStop(0,"rgba(9,7,5,.79)"),a.addColorStop(.36,"rgba(10,9,7,.42)"),a.addColorStop(1,"rgba(13,10,7,0)"),i.fillStyle=a,i.fillRect(0,0,64,64)},!1),s=new se({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),n=new Ht(new Lt(1,1).rotateX(-Math.PI*.5),s,e*3);return n.frustumCulled=!1,n.instanceMatrix.setUsage(ne),t.group.add(n),n}function dl(t,e){const o=t.course.crowd,s=t.course.ground;if(!o.people.length)return;const n=new ao(t.loader).load("/people/terrace.webp");n.colorSpace=Zt,n.anisotropy=4;const i=new kt({map:n,side:it,roughness:.846,vertexColors:!0});i.onBeforeCompile=p=>dt(p,t,.85),i.customProgramCacheKey=()=>"rally spectators";const a=new Map,r=j1(o),h=hl(t,o.people.length),c=o.people.map(p=>{const m=p.role==="wave"?"watch":p.role,g=m==="watch"?p.id%14:m==="camera"?p.group%6:p.id%3,y=m+g;if(!a.has(y)){const z=Wc(p.seed,m,t.forest||t.alpine);a.set(y,{style:z,levels:[0,1,2].map(M=>Qc(z,e,M))})}const{style:x,levels:w}=a.get(y),v={...x,stance:p.step,length:x.length*(.969+.062*(p.pace-4.29)/1.44)},b=new F1(w[0],i),k=al();return b.bindMode=L1,b.bind(k,new Mt),b.name="Roadside "+p.role,b.boundingSphere=new Ao(new K,1.44),b.matrixAutoUpdate=!1,b.castShadow=b.receiveShadow=!0,b.layers.enable(os),b.visible=!1,t.group.add(b),{p,mesh:b,rig:k,kit:v,levels:w}}),l=new K(0,1,0),f=new K,d=new je;function u(p,m,g,y,x){d.quaternion.setFromUnitVectors(l,f),d.rotateY(x),d.position.set(p,s(p,m)+.024,m),d.scale.set(g,1,y),d.updateMatrix(),h.setMatrixAt(h.count++,d.matrix)}t.moveCrowd=(p,m,g,y)=>{const x=g.audience||r,w=g.rainClock??g.time??0,{distance:v}=Jn(y),b=v==="low"||v==="minimum",k=b?98:v==="medium"?136:172,z=p.position,M=m.position;h.count=0;for(const{p:C,mesh:S,kit:_,rig:P,levels:D}of c){const A=x[C.id];S.boundingSphere.center.set(A.x,A.y+.91,A.z);const T=S.boundingSphere.center.distanceToSquared(z);if(S.visible=T<k*k&&(A.x-M.x)**2+(A.z-M.z)**2>(R1-.26)**2,!S.visible)continue;const j=o.groups[C.group],L=j.nodes[A.node],F=T<576,R=F&&!b?2:T<2916?1:0;if(S.geometry=D[R],ll(P,C,A,_,j,M,w,s,F),!(T>3969)&&(f.set(-L.sx,1,-L.sz).normalize(),u(A.x,A.z,1.08,.81,A.yaw),F))for(const U of[8,14]){const B=P.bones[U].matrixWorld.elements,E=B[12],I=B[14];B[13]-s(E,I)<.164&&u(E+B[8]*.047,I+B[10]*.047,.31,.565,A.yaw)}}h.visible=h.count>0,h.visible&&(h.instanceMatrix.needsUpdate=!0)},t.disposeCrowd=p=>{for(const{rig:m}of c)m.dispose();for(const{levels:m}of a.values())for(const g of m)g&&p.add(g)}}function Fa(t=!1){const e=[],o=[],s=[],n=[];function i(r,h,c,l,f=-2,d=0){const u=J(l);e.push(r,h,c),o.push(u.r,u.g,u.b),s.push(f,d)}if(t)for(let r=0;r<2;r++){const h=e.length/3;for(const c of[-1,1])i(.129*c*r,.02,.129*c*(1-r),4344085),i(.19*c*r,.773,.19*c*(1-r),7897906);n.push(h,h+1,h+3,h+3,h+2,h)}else{for(let h=0;h<3;h++){const c=rt*h/3,l=e.length/3;i(.014*Math.cos(c),-.05,.014*Math.sin(c),5589034),i(.008*Math.cos(c),.84,.008*Math.sin(c),9209909);const f=(l+2)%6;n.push(l,l+1,f,f,l+1,f+1)}for(let h=0;h<8;h++){const c=.163+h*.089,l=2.38*h,f=Math.sin(l),d=Math.cos(l),u=.32-.097*Math.abs(h-3.63)*.35,p=e.length/3,m=h<3?6447400:h<6?5530922:7897906;i(.033*f-.119*d,c+.021,.033*d+.119*f,4344085,-5,-1),i(.033*f+.119*d,c+.021,.033*d-.119*f,5329692,-3,-1),i(.56*u*f-.136*d,c+.031,.56*u*d+.136*f,m,-5,0),i(.56*u*f+.136*d,c+.035,.56*u*d-.136*f,m,-3,0),i(u*f,c-.077,u*d,9209646,-4,1),i(.49*u*f,c+.094,.49*u*d,8223021,-4,0),i(0,c,0,5067811,-4,-1),n.push(p+6,p,p+5,p+5,p,p+2,p+5,p+2,p+4,p+6,p+5,p+1,p+1,p+5,p+3,p+3,p+5,p+4)}for(const[h,c,l]of[[-.012,.811,0],[.012,.811,0],[-.016,.874,.04],[.016,.874,.04],[-.023,.88,.107],[.023,.88,.107]])i(h,c,l,8483884);const r=e.length/3-6;n.push(r,r+1,r+2,r+2,r+1,r+3,r+2,r+3,r+4,r+4,r+3,r+5)}const a=e.length/3;for(const r of[-1,1])for(const h of[-1,1])i(.178*h,.87+.097*r,.11+.057*r,16763668,h,r);return n.push(a,a+1,a+2,a+2,a+1,a+3),ut(e,n,o,s)}function ul(t){const e=new xt({vertexColors:!0,side:it});return e.onBeforeCompile=o=>{dt(o,t),It(o,t,.57),o.uniforms.cropClock=t.lampUniforms.rainClock,o.vertexShader=`uniform float cropClock; varying vec2 blossom; varying float late;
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
      `)},e}const ur=[[881,1085,-1,36],[1124,1326,1,29],[1459,1644,-1,49],[2368,2477,1,27]],pl=`
  float radius=sqrt(stemCover);
  if(blossom.x> -1.5){
    transformed.y=.87+(transformed.y-.87)*radius;
  }
  transformed.xz*=radius;
  transformed.y*=.87+.13*stemCover;
`;function ml(t,e){return ur.some(([o,s,n,i])=>t>o&&t<s&&e*n>5.63&&e*n<i+2)}function gl(t){const e=ot(555419),o=Zo(t,Fa(),ul(t),165,32,{cast:!0,taper:pl}),s=t.sunflowers={count:0,clearance:1/0};for(const[n,i,a,r]of ur)for(let h=0;h<r/.7;h++){const c=(6.15+h*.7)*a;for(let l=n+e()*.4;l<i;){const f=t.track.sample(l);if(l+=.46/Math.max(.35,1-c*f.curvature),e()<.14)continue;const{x:d,z:u}=X(f,c+.1*(e()-.5),0,.13*(e()-.5)),p=W(.138*d,.132*u);if(p<.22||h*.7>r-6+2.6*p)continue;const m=t.nearest(d,u);if(m.d<5.96||m.lateral*a<0||Math.abs(m.s-f.s)>15)continue;const g=t.ground(d,u),y=1.135+.62*p+.46*e(),x=.78+.42*e(),w=J(16774094,.64+.48*e());o.add(d,g-.043,u,0,-.671+(e()-.5)*1.23,0,x,y,x,w)&&(s.count++,s.clearance=Math.min(m.d,s.clearance))}}o.finish(Fa(!0))}function xl(){const o=ot(751),s=new Uint8Array(512*256*4);for(let i=0;i<435;i++){const a=444*o()+34,r=256*(.18+.65*(o()+o())*.5),h=12+19*o(),c=o()*rt,l=(.55+.45*o())*(.6+.58*i/435)*(.5+r/256);for(let f=-Math.ceil(h);f<=h;f++)for(let d=-Math.ceil(h);d<=h;d++){const u=Math.floor(a+d),p=Math.floor(r+f),m=Math.atan2(f,d)+c,g=Math.hypot(d,f)/h,y=Math.cos(5*m),x=.755+.14*y+.063*Math.cos(2*m)+.034*Math.cos(28*m);if(g>x)continue;const w=y>.976&&g<x*.92,v=l*(.6+.32*g+(w?.34:0)+.17*o()+.15*y),b=(p*512+u)*4;s[b]=Math.min(255,158*v),s[b+1]=Math.min(255,182*v),s[b+2]=Math.min(255,66*v),s[b+3]=255}}const n=new le(s,512,256);return n.colorSpace=Zt,n.generateMipmaps=!0,n.minFilter=fe,n.magFilter=Et,n.needsUpdate=!0,n}function La(t,e,o,s,n,i,a,r){const h=t.pos.length,c=h/3;for(const[l,f]of[[-1,0],[1,0],[-1,1],[1,1]]){const d=o.clone().addScaledVector(s,n*.5*l);d.y+=f*i,d.x-=s.z*a*f,d.z+=s.x*a*f,t.pos.push(d.x,d.y,d.z);const u=f?1.62:.77;t.col.push(u*r.r,u*r.g,u*r.b),t.uv.push((l+1)*.5,f)}t.idx.push(c,c+1,c+2,c+2,c+1,c+3),Ye(t,e,h,t.pos.length)}const Ze=(t,e)=>t.clone().setY(t.y+e);function vl(t,e,o,s){const{p:n,side:i,width:a,rows:r,begin:h,pitch:c,sections:l}=o,f=t.details,d={pos:[],idx:[],col:[],uv:[]},u=n.heading,p=new K(Math.cos(u)*i,0,Math.sin(u)*i),m=new K(-p.z,0,p.x);for(let y=0;y<r;y++){const x=y*c-a*.5;let w=null;const v=h+1.24*s(),b=y%7===5;for(let k=0;k<=l;k++){const z=X(n,(v+4.3*k)*i,0,x);if(z.y=t.ground(z.x,z.z),w){const M=t.course.panel(w,z,1.51,25+8*s(),783);t.vines.pieces.push(M),f.active=M;const C=(S,_)=>{const P=Ze(S,1.61+.28*s()).addScaledVector(m,.13*s()-.065);f.beam(Ze(S,-.18),P,_,_,J(12032886,.63+.44*s()))};C(w,k===1?.108:.079),k===l&&C(z,.108);for(const S of[.72,1.3])f.beam(Ze(w,S),Ze(z,S),.017,.017,6574656);for(let S=0;S<4;S++){if(s()<(b?.19:.035))continue;const _=w.clone().lerp(z,(S+.44+s()*.26)*.25),P=Ze(_,.75).addScaledVector(m,.37*s()-.19);f.beam(Ze(_,-.011),P,.055,.051,4730908);const D=W(_.x*.114,_.z*.089),A=J(D<.29?13952683:D<.56?16777192:16769944,.87+.68*s()),T=(b?1.21:1.55)*(.79+.44*s()),j=Ze(P,-.491);for(const L of[-1,1])La(d,M,j.clone().addScaledVector(m,L*.264),p,1.68,T,L*(.17+.28*s()),A);La(d,M,j,m,1.53,T*.96,.26*(s()-.5),A)}f.active=null}w=z}}const g=new et(ut(d.pos,d.idx,d.col,d.uv),e);g.name="Vineyard • "+n.s,g.castShadow=g.receiveShadow=g.userData.obstacle=!0,g.layers.enable(gt),$e(g,d),t.put(g,397,!1,92)}function bl(t){const e=ot(18342),o=new xt({vertexColors:!0,map:xl(),alphaTest:.32,side:it});o.onBeforeCompile=n=>{dt(n,t),It(n,t,.57)},o.customProgramCacheKey=()=>"vineyard";const s=[[1910,1,39,13,9],[2096,-1,35,8.6,8],[2104,1,32,8.1,10]].map(([n,i,a,r,h])=>{const c=t.track.sample(n),l=2.69;return{p:c,side:i,rows:a,pitch:l,width:l*(a-1),begin:r,sections:h,u:Math.cos(c.heading),v:Math.sin(c.heading)}});t.vines={pieces:[],inside(n,i,a=0){return s.some(({p:r,side:h,width:c,begin:l,sections:f,u:d,v:u})=>{const p=n-r.x,m=i-r.z;if(Math.abs(p*u-m*d)>c*.5+a+.64)return!1;const g=h*(p*d+m*u);return g>=l-a&&g<=l+f*4.3+.66+a})}};for(const n of s)vl(t,o,n,e)}function yl(t){const e=new At({fog:!0,uniforms:{...B1.clone(U1.fog),ripples:{value:ro(t)},windTime:t.lampUniforms?.rainClock||{value:0},sunRay:{value:new K(...Ws(t.track)).normalize()}},vertexShader:`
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
      }`}),o=new Lt(8600,8700).rotateX(-Math.PI/2).translate(0,t.waterLevel,-1675);o.computeBoundingSphere();const s=new et(o,e);s.layers.enable(gt),s.name="Laguna Razim",t.put(s,4700,!0)}function re(t,e,o=310){const s=[],n=[],i=[],a=[],r=[],h=ot(o),c=(m,g,y)=>X(t.track.sample(m),g,y),l=(m,g,y,x)=>{const w=s.length/3;return s.push(m.x,m.y,m.z),i.push(g,y),a.push(x.r,x.g,x.b),w};function f(m,g,y,x,w=1,v=3.6,b=16777215){const k=[m,g,y,x].map(j=>j.isVector3?j:c(...j)),[z,M,C,S]=k,_=h(),P=h(),D=(z.distanceTo(M)+S.distanceTo(C))*.5/v,A=(z.distanceTo(S)+M.distanceTo(C))*.5/v,T=s.length/3;for(const[j,L]of k.entries()){const F=typeof w=="number"?w:w[j];l(L,_+(j===1||j===2?D:0),P+(j>1?A:0),J(b,F))}n.push(T,T+1,T+2,T,T+2,T+3)}function d(m,g,y=1,x=3.6,w=16777215,v){const b=s.length;f(...m,y,x,w),f(...g.slice().reverse(),y,x,w);for(let k=0;k<4;k++){const z=(k+1)%4;f(m[z],m[k],g[k],g[z],y,x,w)}v&&Ye({parts:r},v,b,s.length)}function u(m,g,y,x,w,v,b,k,z,M){const C=S=>[[S,y,w],[S,x,w],[S,x,v],[S,y,v]];d(C(m),C(g),b,k,z,M)}function p(m,g=221,y=!0){if(!s.length)return;const x=new et(ut(s,n,a,i),m);return r.length&&$e(x,{parts:r}),x.name=e,x.castShadow=x.receiveShadow=x.userData.obstacle=y,x.layers.enable(gt),x.layers.enable(os),t.put(x,g,!1,165),x}return{P:c,vertex:l,quad:f,block:d,slab:u,ix:n,finish:p}}const wl={concrete_layers:"/ground/concrete_layers_diff.webp",old_stone_wall:"/ground/old_stone_wall_diff.webp",marble_cliff_06:"/ground/marble_cliff_06_diff.webp"};function Co(t,e="concrete_layers"){const o=new kt({side:it,roughness:.88,vertexColors:!0,map:t.texture(wl[e]),normalMap:t.texture("/ground/concrete_layers_nor_gl.webp",!0),normalScale:new mt(.65,.65)});return o.onBeforeCompile=s=>{dt(s,t,1.3),It(s,t,.61)},o}function Ml(t){const[e,o]=t.track.bridge,s=.5*(e+o),{track:n,details:i}=t,a=n.width*.5+1.19,r=ot(7429),h=re(t,"Bicaz • river arch"),c=re(t,"Bicaz • bridge parapets"),l=Co(t),f=Co(t,"old_stone_wall"),d=a+.427;Wi(t,d,a-.875,.147,.45);const u=(m,g,y=0)=>[s-.758*m+(6.96+y)*Math.sin(g),m,-2.81+(2.19+y)*Math.cos(g)],p=(m,g,y)=>[u(m,g,.01),u(m,y,.01),u(m,y,.378),u(m,g,.378)];for(let m=0;m<31;m++){const g=Math.PI*(m/31-.5),y=Math.PI*((m+1)/31-.5);h.quad(u(-d,g),u(d,g),u(d,y),u(-d,y),.21,3.54);for(const x of[-1,1]){const w=x*d,v=u(w,g),b=u(w,y);h.quad(v,b,[b[0],w,-.11],[v[0],w,-.11],[.49,.49,.78,.78],3.16,14605256);const k=z=>p(w+x*z,g+.002,y-.002);c.block(k(.037),k(-.21),.89+.43*r())}}for(const m of[-1,1]){const g=m*d,y=m*a;for(const v of[-1,1]){const[b]=u(g,v*Math.PI/2),k=s+v*12.23;h.quad([b,g,-5.7],[b,g,-.11],[k,g,-.11],[k,g,-5.7],[.24,.71,.67,.26],3.16);const[z]=u(-g,v*Math.PI/2);m===1&&h.quad([b,g,-5.7],[z,-g,-5.7],[z,-g,-2.81],[b,g,-2.81],.43,3.04)}const x=9,w=(o-e+2)/x;for(let v=0;v<=x;v++){const b=e-1+v*w,k=n.sample(b),z=v===0||v===x,M=z?.24:.138,C=z?1.136:1.021,S=y+m*M,_=t.course?.box(X(k,S,.083),2*M,2*M,C+.017,k.heading,"stone",z?0:189,z?0:19700);_&&!z&&(_.railFace=2),c.slab(b-M,b+M,S-M,S+M,.083,C,1.14+.26*r(),2.13,16777215,_),c.slab(b-M-.03,b+M+.03,S-M-.026,S+M+.026,C,C+.1,.87,2.13,16777215,_),i.active=_;const P=(j,L,F,R,U,B)=>i.box(X(k,S,L,j),F,R,U,k.heading,B);if(z)for(let j=0;j<5;j++){const L=b+(v?1:-1)*(M+.009),F=.202+j*.146,R=(U,B)=>X(n.sample(L),S+U*m,B);i.face(R(-.19,F),R(.19,F+.126),R(.19,F+.272),R(-.19,F+.146),j%2?3684145:15790295)}else P(-M-.009,.87,.146,.11,.025,4341302),P(-M-.03,.87,.119,.076,.018,m===1?12794137:14803151);if(i.active=null,v===x)break;c.slab(b,b+w-.009,m*(a-.83),m*(a+.467),-.19,.146,.86+.18*r()),c.slab(b,b+w-.009,m*(a-.875),m*(a-.83),-.09,.147,1.53,2.66,v%2?6973540:16381665);const D=n.sample(b+M),A=n.sample(b+w-(v===x-1?.24:.138)),T=(j,L)=>X(j,y+m*.14,L);i.active=t.course?.panel(T(D,.407),T(A,.407),.476,67,9150,"steel"),i.active&&(i.active.railFace=3);for(const j of[.46,.824]){const L=T(D,j),F=T(A,j);i.beam(L,F,.096,.083,J(4740179,.88+.33*r())),P(M+.039,j,.17,.147,.072,5128500),P(M+.046,j,.317,.055,.039,3683888)}i.active=null}}c.slab(e-.93,o+.93,-d,d,-.22,-.063,.61),h.finish(f,253),c.finish(l,274);for(const[m,g,y]of kl){const x=re(t,"Bicaz • wall "+m,m),w=re(t,"Bicaz • coping "+m,m+1),v=Math.ceil((g-m)/1.56),b=y*(n.width/2+.92);for(let k=0;k<v;k++){const z=tt(m,g,k/v),M=tt(m,g,(k+1)/v)-.022,C=n.sample(.5*(z+M)),S=k===0||k===v-1,_=.64+.24*r(),P=(S?.278:.414)+.05*r(),D=t.course?.box(X(C,b,-.084),.466,M-z,P+.187,C.heading,"stone",396,14600);x.slab(z,M,b-.222,b+.222,-.221,P,_,2.42,14604747,D),w.slab(z-.007,M+.007,b-.246,b+.246,P,P+.084,1.37*_,1.89,14933703,D),(k%5===1||S)&&P>.29&&(i.active=D,i.box(X(C,b-y*.228,P-.078),.038,.106,.166,C.heading,3749419),i.box(X(C,b-y*.25,P-.078),.015,.071,.133,C.heading,y>0?12074017:15131081),i.active=null)}x.finish(f,231),w.finish(l,231)}}const kl=[[1182,1253,1],[1282,1337,1],[1354,1439,1],[1447,1506,1],[1523,1627,1],[1657,1741,1],[1776,1836,1],[1840,1898,1],[2021,2103,-1],[2114,2171,-1],[2194,2296,-1],[2331,2363,-1],[2370,2474,-1],[2516,2620,-1],[2633,2686,-1],[2736,2782,-1],[2794,2847,-1]];function pr(t){const e=new kt({vertexColors:!0,side:it,roughness:.89,metalness:0,map:t.texture("/ground/marble_cliff_06_diff.webp"),normalMap:t.texture("/ground/marble_cliff_06_nor_gl.webp",!0),normalScale:new mt(.94,.94)}),o={cracks:{value:t.texture("/ground/marble_cliff_01_diff.webp")},seams:{value:t.texture("/ground/marble_cliff_01_nor_gl.webp",!0)},lichen:{value:t.texture("/ground/mossy_rock_diff.webp")},stonePatch:{value:ro(t)}};return e.onBeforeCompile=s=>{dt(s,t,1.2),It(s,t,.57),Object.assign(s.uniforms,o),s.fragmentShader=`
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
      `)},e}const en=t=>1-2*Math.abs(.5-t),cs=[-3.68,-1.62,-.52,.07,.63,1.08,1.94,2.76,3.54,4.14,4.83,5.96,7.44,9.1,10.8,13.55,16.3,18.64,21.4,25.9,30.1,35.9,41.9,47.8,54,62,70,78,87,97,111,126,150];function zl(t){const e=pr(t),o=t.track,s=ot(2474),n=t.ledges=[],i=t.rockFeet=[];for(const a of I1){const[r,h,c,l,f,d]=a,u=Math.ceil((h-r)/(l<9?.77:1.43)),p=cs.findIndex(S=>S>=f*1.245),m=p+4,g=[],y=[],x=[],w=[],v=[],b=.74+.48*s(),k=10*s(),z=10*s(),M=c<0;for(let S=0;S<=u;S++){const _=tt(r,h,S/u),P=o.sample(_),D=E1(_,a),A=V1(_,a),T=y.length/3,j=Math.sin(.039*_)*.14+c*.173,L=.82+.48*W(.061*_,.87),F=1.77*W(.097*_,-9.6)-.74,R=t.ground(P.x+c*D*Math.cos(P.heading),P.z+c*D*Math.sin(P.heading)),U=at(R-P.y,-6,9),B=$(2,11,A);let E=null;for(let I=0;I<m;I++){const N=I>p,q=Math.min(1,Math.max(0,cs[Math.min(I,p)]/cs[p])),V=I<4?cs[I]:A*q,G=U+V,O=_+.247*G*c,H=en(W(O*.092,G*.041+z)),Y=en(W(O*.267,G*.086+z)),Z=G+.18*_+.51*H,nt=en(W(_*.038,Z*.299)),Q=W(.0395*_,.083*G),ct=W(.66*G,.68*_)-.5,st=$(.52,.92,nt)*.94+.23*Y,vt=at((G+3)*.07);let ft=D+(.43*st+.46*Y-.27)*L+ct*.17+.31*(Q-.5);ft+=d*Math.max(0,V-4.1)*(.51+1.07*Q),ft+=vt*B*(H*2.35+Y*1.35+.75*nt-2.27)*at(V*.14,.12,3.7),ft-=$(2.42,5.33,V)*(1-$(5.52,10,V))*F,ft=Math.max(V>3.6?3.4:4.39,ft);const zt=Math.abs(P.curvature);zt>.017&&c*P.curvature>0&&(ft=Math.min(ft,Math.max(D+.2,.88/zt)));let _t=G+Math.min(1,Math.max(0,V*.24))*(.45*(nt-.5)+.39*ct+1.58*(H-.5));if(N){const St=I-p;ft=E.offset+[0,1.86,5.6,8.2][St],_t=E.rise-(St===3?A+12:St*.89)}const bt=N?E.drift:at(V*.091,.22,1)*(.75*(Y-.5)+.15*ct),yt=X(P,c*ft,0,bt);if(yt.y=P.y+_t,I===p&&(E={offset:ft,rise:_t,drift:bt}),I===5&&(g[S]=yt,S%5===0&&i.push({x:yt.x,z:yt.z,top:A})),N&&I===p+1&&A>12&&s()<.35){const St=t.nearest(yt.x,yt.z);St.d>8&&yt.y>St.y+6&&n.push({x:yt.x,z:yt.z,y:yt.y-1.6,h:3.3+s()*8.6})}y.push(yt.x,yt.y,yt.z);const Jt=at($(-.3,4.5,V)*.47+.53),Rt=(.75+.42*H-.21*st+.28*Q)*b*Jt,we=W(_*.094,G*.04)*.22;if(v.push(Rt*(.88+we),Rt*.989,Rt*(1.09-we)),x.push(k+(.123*_+j*_t*.095),z+(.123*yt.y-.032*_+.11*H)),S&&I){const St=T+I,qt=St-m;M?w.push(qt-1,St-1,St,qt-1,St,qt):w.push(qt-1,St,St-1,qt-1,qt,St)}}}for(const S of[0,u]){const _=y.length/3,P=o.sample(S===0?r:h);for(let A=0;A<m;A++){const T=3*(S*m+A),j=y[T],L=y[T+1],F=y[T+2],R=(j-P.x)*Math.cos(P.heading)+(F-P.z)*Math.sin(P.heading);y.push(j,L,F),x.push(k+R*.123,z+L*.123),v.push(v[T],v[T+1],v[T+2])}const D=_+m-1;for(let A=1;A<m-1;A++)S===0===M?w.push(D,_+A-1,_+A):w.push(D,_+A,_+A-1)}const C=new et(ut(y,w,v,x),e);if(C.name="Hășmaș • limestone "+r,C.castShadow=C.receiveShadow=C.userData.rockShadow=C.userData.obstacle=!0,C.layers.enable(gt),C.layers.enable(os),t.put(C,812,!1,290),t.course)for(let S=2;S<=u+1;S+=2){const _=g[S-2],P=g[Math.min(u,S)],D=P.clone().sub(_),A=_.clone().lerp(P,.5);A.y=Math.min(_.y,P.y)-4.5,t.course.box(A,.65+Math.hypot(D.x,D.z),.43,Math.max(8,f*.84),Math.atan2(D.z,D.x),"rock")}}}const pe=4.05,oo=1.81,Sl=3.59,zs=(t,e=0)=>[(pe+e)*Math.sin(t),oo+(Sl+e)*Math.cos(t)];function _l(t){const[e,o]=t.track.gallery,s=t.track.sample(e),n=t.track.sample(o),i=new Mt().makeRotationY(-s.heading);i.setPosition(s.x,s.y,s.z).invert();const a=Co(t,"marble_cliff_06");return a.normalMap=t.texture("/ground/marble_cliff_06_nor_gl.webp",!0),a.normalScale.set(.9,.9),a.onBeforeCompile=r=>{dt(r,t,1.43),r.uniforms.bore={value:i},r.uniforms.boreGrade={value:new mt(o-e,(n.y-s.y)/(o-e))},r.fragmentShader=`uniform mat4 bore; uniform vec2 boreGrade;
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
        vec3 vLamp=`)},a}function Cl(t){const[e,o]=t.track.gallery,s=re(t,"Bicaz • rock vault"),n=Math.ceil((o-e)*1.62),i=[[-pe,-.46],[-pe,.67],[-pe,1.21]];for(let l=0;l<=32;l++)i.push(zs((l/32-.5)*Math.PI));i.push([pe,1.21],[pe,.67],[pe,-.46]);const a=i.length;for(let l=0;l<=n;l++){const f=tt(e,o,l/n),d=t.track.sample(f),u=$(.98,3.8,Math.min(f-e,o-f));let p=0;for(let m=0;m<a;m++){const[g,y]=i[m];m&&(p+=Math.hypot(g-i[m-1][0],y-i[m-1][1]));const x=W(f*.69,p*1.37),w=W(f*.4+m*.023,3),v=u*(.034*W(f*.37,m*.41)+.012*x-.022),b=X(d,g*(1+v),y+Math.max(0,y-oo)*v),k=s.vertex(b,f*.169,.169*p,J(13158079,(.88+.34*x-.34*w)*(.48+.52*$(0,1.6,y))));l&&m&&s.ix.push(k-a-1,k-a,k,k-a-1,k,k-1)}}const r=re(t,"Bicaz • drainage"),h=t.details;for(const l of[-1,1])for(let f=0;f<34;f++){const d=e+f*2,u=t.track.sample(d+1),p=.065+.82*(1-$(.2,8,Math.min(d-e+1,o-d-1)));r.slab(d,d+1.984,l*3.86,l*4.29,-.16,.122,p),r.quad([d,l*3.855,0],[d+1.98,l*3.855,0],[d+1.98,l*3.855,.109],[d,l*3.855,.109],p*(f%2?.24:1.75)),t.course?.box(X(u,l*4.31,-.34),.9,2.025,4.14,u.heading,"rock"),h.beam(X(u,l*3.82,2.64,-1.02),X(u,l*3.82,2.64,1.01),.045,.043,2631464),f%3===0&&(h.box(X(u,l*3.98,.51),.21,.195,.055,u.heading,1315608),h.box(X(u,l*3.955,.51,-.034),.103,.14,.015,u.heading,l>0?14896919:14803151))}const c=re(t,"Bicaz • amber glass");for(let l=0;l<6;l++){const f=(l%2?-1:1)*3.68,d=tt(e,o,(l+.5)/6),u=t.track.sample(d);h.box(X(u,f,3.14),.44,.17,.97,u.heading,2499879),h.box(X(u,f*1.04,2.89),.061,.47,.064,u.heading,4078130),c.slab(d-.365,d+.365,f-.164,f+.164,2.986,3.07,1,1,16755796);for(let p=-2;p<=2;p++)h.box(X(u,f,2.982,p*.156),.35,.016,.018,u.heading,4143405)}c.finish(new se({vertexColors:!0,color:new ht(4,4,4)}),165,!1),s.finish(_l(t),195),r.finish(Co(t),158)}function Ra(t,e,o,s,n){const i=ot(847+Math.round(e)),a=(r,h,c)=>[e+o*c,...zs(r,h)];for(let r=0;r<31;r++){const h=(r/31-.5)*Math.PI,c=((r+1)/31-.5)*Math.PI;s.quad(a(h,0,0),a(c,0,0),[e,zs(c,1.22)[0],7.04],[e,zs(h,1.22)[0],7.04],[.67,.67,.91,.91],2.92);const l=r===15,f=l?-.216:-.15-.032*i(),d=u=>[a(h+.002,0,u),a(c-.002,0,u),a(c-.002,l?.669:.53,u),a(h+.002,l?.669:.53,u)];n.block(d(f),d(.22),1.12+.51*i(),2.85,16183260)}n.slab(e-o*.237,e+o*.21,-5.7,5.7,6.83,7.17,1.34),n.slab(e-o*.294,e+o*.23,-5.8,5.8,7.17,7.292,.94);for(const r of[-1,1]){const h=r*pe;s.quad([e,h,-.49],[e,r*5.27,-.49],[e,r*5.27,oo],[e,h,oo],[.39,.53,.97,.79],3.1),s.quad([e,h,oo],[e,r*5.27,oo],[e,r*5.27,7.04],[e,r*5.26,7.04],.74,3.1);const c=e-o*3.37;s.quad([e,r*5.25,-.6],[c,r*8,-.6],[c,r*8,2.7],[e,r*5.25,7.04],[.34,.37,.77,.94],3.5);for(let f=0;f<5;f++){const d=f*.403-.17;n.slab(e-o*.163,e+o*.22,h,r*(pe+.538),d,d+.391,1.11+.53*i())}n.slab(e-o*.201,e+o*.16,h,r*(pe+.621),1.698,oo,1.72);const l=e-o*.194;for(let f=0;f<6;f++){const d=.14+.218*f;t.details.face(...[[l,r*4.13,d],[l,r*4.48,d+.19],[l,r*4.48,d+.408],[l,r*4.13,d+.218]].map(u=>n.P(...u)),f%2===0?2105373:15920857)}}}function Pl(t){const[e,o]=t.track.gallery,s=re(t,"Bicaz • tunnel spur"),n=ot(2558),i=42;for(let a=0;a<=76;a++){const r=tt(e,o,a/76),h=$(0,12,Math.min(r-e,o-r));for(let c=0;c<=i;c++){const l=tt(-21,21,c/i),f=a<20?1:-1,d=a===0||a===76?0:Math.min(1,Math.min(a,76-a)*.32),u=W(.099*r,.093*l),p=6.72+d*(8+9*u)+h*(5.17+12.6*u+4.18*W(.327*r,l*.298)),m=s.P(r+f*(.11-.97*d+1.77*d*W(l*.33,r*.241)),l,p);h>.39&&n()<.131&&t.ledges.push({x:m.x,z:m.z,y:m.y-2.17,h:5.25+n()*9});const g=s.vertex(m,(l+.24*p)*.128,(p*.8+r*.742)*.128,J(15592417,.63+.55*W(l*.37,r*.089)));a&&c&&s.ix.push(g-i-2,g-i-1,g,g-i-2,g,g-1)}}s.finish(pr(t),518).userData.rockShadow=!0}function Al(t,e){const o=re(t,"Bicaz • distance markers"),s=ot(7677),n=-t.track.width/2-.952;for(let i=0;i<14;i++){const a=238+i*6.28,r=t.track.sample(a),h=t.course?.box(X(r,n),.38,.36,.78,r.heading,"stone",132,4650),c=(f,d)=>[[a-d,n-d,f],[a+d,n-d,f],[a+d,n+d,f],[a-d,n+d,f]],l=1.19+s()*.52;o.block(c(-.24,.232),c(.715,.168),l,1.7,16248537,h),o.block(c(.715,.169),c(.779,.128),l*.93,1.7,16775132,h)}o.finish(e,236)}function Dl(t){const[e,o]=t.track.gallery,s=re(t,"Bicaz • portal walls"),n=re(t,"Bicaz • arch stones"),i=Co(t);Cl(t),Ra(t,e,1,s,n),Ra(t,o,-1,s,n),Pl(t),s.finish(Co(t,"old_stone_wall"),351),n.finish(i,328),Al(t,i)}const $t="#f2ecd8",Qe="#1b1b1b",Fe="#aa201b",ls="#123658",Tl="#e6ac2a",Ba=["#184889","#f3be2b","#bf2b20"],mr={start:[0,0,2048,236],finish:[0,236,2048,236],dacia:[0,472,1024,236],route:[1024,472,1024,236],flag:[0,708,475,316],stop:[475,708,316,316],go:[791,708,316,316],warning:[1107,708,316,316],ribbon:[1423,708,625,72],club:[1423,780,625,244]};function jl(t){return globalThis.document?.createElement?De(2048,1024,e=>{const o=(u,p,m,g,y)=>{e.fillStyle=y,e.fillRect(u,p,m,g)},s=ot(13401);function n(u,p,m,g,y,x=Qe,w='bold 144px "Barlow Condensed", Arial'){e.save(),e.font=w;const v=e.measureText(u);e.textBaseline="alphabetic",e.translate(p,m),e.scale(g/v.width,y/(v.actualBoundingBoxAscent||113)),e.fillStyle=x,e.fillText(u,0,0),e.restore()}function i(u,p,m,g,y,x){for(let w=0;w<x;w++)for(let v=0;v<y;v++)(v+w)%2===0&&o(u+m*v/y,p+g*w/x,m/y+.6,g/x+.6,Qe)}function a(u,p,m){const[g,y,x,w]=mr[u];e.save(),e.translate(g,y),e.beginPath(),e.rect(0,0,x,w),e.clip(),o(0,0,x,w,p),m(x,w),e.strokeStyle="#2d210f69",e.lineWidth=2,e.strokeRect(4,4,x-8,w-8),e.strokeStyle="#ffffff86",e.strokeRect(7,7,x-14,w-14),e.strokeStyle="#432e1b70",e.lineWidth=1.6,e.setLineDash([6,3]),e.strokeRect(12,12,x-24,w-24),e.restore()}const r='400 134px "Archivo Black", Arial',h=!!t.andes,c=h?"BOGOTÁ":"DACIA",l=h?"RALLY":"RALIUL",f=t.id.startsWith("rally-")?"FRAILEJONES":h?"CIRCUNVALAR":"CARPAȚILOR",d=(t.sign||t.name).toLocaleUpperCase("ro-RO");for(const u of[!1,!0])a(u?"finish":"start",$t,(p,m)=>{o(18,18,462,m-36,ls),n(c,46,155,405,85,$t,r),Ba.forEach((g,y)=>o(29+y*146,m-38,147,10,g));for(const g of[515,1443])i(g,28,90,180,2,4);n(h?u?"META":"SALIDA":u?"SOSIRE":"START",686,190,676,147,Qe,r),o(p-480,23,448,11,Fe),n(l,p-460,101,395,56,Fe,r),n(f,p-468,180,415,63,Qe),o(p-480,205,448,9,Fe);for(const g of[19,p-19])for(const y of[20,m-20])e.fillStyle="#95663e",e.beginPath(),e.arc(g,y,8,0,Math.PI*2),e.fill(),e.fillStyle="#31231a",e.beginPath(),e.arc(g,y,5,0,Math.PI*2),e.fill()});a("dacia",ls,()=>{n(c,164,165,696,113,$t,r),o(39,194,949,12,$t),o(39,24,949,11,$t)}),a("route",$t,()=>{o(21,22,989,12,Fe),n(l,68,128,255,68,Fe,r),n(f,363,128,591,67,ls,r),o(68,164,894,6,Fe),o(68,184,898,10,ls)}),a("club",$t,()=>{o(14,15,597,211,Fe),n("P.S. "+t.number,160,84,301,52,$t,r),n(d,33,185,550,78,$t)}),h?a("flag",$t,(u,p)=>{o(0,0,u,p*.5+1,"#fcd116"),o(0,p*.5,u,p*.25+1,"#003893"),o(0,p*.75,u,p*.25+1,"#ce1126")}):a("flag",$t,(u,p)=>Ba.forEach((m,g)=>o(Math.floor(g*u/3),0,u/3+1,p,m)));for(const u of["stop","go","warning"])a(u,$t,()=>{e.beginPath(),e.arc(158,158,135,0,2*Math.PI),e.fillStyle=u==="warning"?Tl:"#ce311e",e.fill(),e.strokeStyle=Qe,e.lineWidth=6,e.stroke(),e.translate(88,78),e.rotate(-.08),o(0,-5,9,174,Qe),u==="go"?o(5,0,135,89,Qe):(o(5,0,135,90,"#fff6de"),i(5,0,135,90,6,4),e.strokeRect(5,0,135,90))});a("ribbon",$t,(u,p)=>{e.transform(1,0,-.52,1,18,0);for(let m=0;m<4;m++)o(u*m/4,0,u/8,p,Fe)});for(let u=0;u<20690;u++){const p=s()<.52;e.globalAlpha=s()**2*.23,o(s()*2048,s()*1024,1+s()**5*17,.6+s()*2.5,p?$t:"#543e2a")}e.globalAlpha=1},!1):null}function Fl(t){const e=t.texture("/ground/canvas.webp",!0),o=new kt({map:jl(t.track),roughness:.89,side:it,vertexColors:!0});return o.onBeforeCompile=s=>{dt(s,t,1.22),s.uniforms.weave={value:e},s.vertexShader=`attribute vec2 reverseInk;varying vec2 verso;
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
      `)},o}class Ll{constructor(e,o,s){this.w=e,this.material=o,this.pos=[],this.uv=[],this.idx=[],this.col=[],this.back=[],this.panels=[],this.seed=s}put(e,o,s,n,{cols:i=18,rows:a=4,sag:r=0,luff:h=0,fly:c=!1,motion:l=0,plain:f=!1}={}){const d=this.pos.length/3,u=s.x-o.x,p=s.z-o.z,m=Math.hypot(u,p),g=-p/m,y=u/m,[x,w,v,b]=mr[e],k=this.seed+(o.x+o.z*.7)*.612,z=e==="flag"?.09:.18,M=l>0,C=[];for(let S=0;S<=i;S++){const _=S/i,P=(x+5+_*(v-10))/2048,D=(x+v-5-_*(v-10))/2048,A=4*_*(1-_),T=c?_*_:A;for(let j=0;j<=a;j++){const L=j/a,F=1-(w+b-4-L*(b-8))/1024,R=4*L*(1-L),U=3.1*_+k,B=.46*Math.sin(_*54+L*1.23+k)+.39*Math.sin(119*_-L*2.83)+.23*Math.sin(199*_-L*1.78),E=h*(.15+.85*R)*B*A,I=(.5+.5*R)*Math.sin(k+_*7)*A*.34*h,N=o.x+_*u+(E+I)*g,q=o.y+(s.y-o.y)*_+L*n-T*r+.007*B*A,V=o.z+_*p+(E+I)*y,G=1-z*(.36+.69*W(_*14,L*2+k))*(1.17-.6*L),O=f?1:1-.23*(1-Math.abs(B))*A,H=G*O;if(this.pos.push(N,q,V),this.col.push(H,H*.977,H*.94),this.uv.push(P,F),this.back.push(e==="flag"||e==="ribbon"?P:D,F),M&&C.push({px:N,py:q,pz:V,alpha:U,u:_,v:L,belly:R,ripple:E,span:A,fall:T}),S>0&&j>0){const Y=d+S*(a+1)+j;this.idx.push(Y-a-2,Y-1,Y-a-1,Y-1,Y,Y-a-1)}}}M&&this.panels.push({base:d,folds:C,nx:g,nz:y,dx:u,dz:p,fly:c,phase:k,motion:l})}bake(){const e=this.geometry=ut(this.pos,this.idx,this.col,this.uv);e.setAttribute("reverseInk",new wt(this.back,2)),e.attributes.normal.setUsage(ne),e.attributes.position.setUsage(ne),e.boundingSphere.radius+=1;const o=new et(e,this.material);return o.name="Course flags and timing banners",o.castShadow=o.receiveShadow=o.userData.obstacle=!0,o.layers.enable(gt),this.w.put(o,324,!0),this.update(0),this.pos=this.idx=this.uv=this.back=this.col=null,o}update(e){if(this.last===e)return;this.last=e;const o=this.geometry.attributes.position,s=this.w.climate.wind,n=e*(1.7+.61*s),i=Math.sin(.73*e+this.seed)*.24+.17*Math.sin(1.71*e);for(const{base:a,folds:r,nx:h,nz:c,dx:l,dz:f,fly:d,phase:u,motion:p}of this.panels){let m=a;for(const{px:g,py:y,pz:x,alpha:w,u:v,v:b,belly:k,span:z,fall:M}of r){const C=Math.sin(w+v*2.4-n),S=Math.sin(11.13*v-n*2+u+b*.78),_=Math.sin(21*v+u-3.54*n+b*1.91),P=d?v:z,D=d?.96:.44+.36*k+.2*(1-b),A=p*P*D,T=A*((.56+i)*C+.32*S+.106*_+(d?.5:.23)),j=A*(.41*C+.21*S+.087*_),L=d?(1.07-.43*i+.37*S)*.084*M:0;o.setXYZ(m++,g+h*T-l*L,y+j,x+c*T-f*L)}}o.needsUpdate=!0,this.geometry.computeVertexNormals()}}function Rl(t){const e=new kt({map:t.texture("/ground/straw.webp"),roughness:.96,normalMap:t.texture("/ground/straw_nor.webp",!0),vertexColors:!0,side:it});return e.normalScale.setScalar(.91),e.onBeforeCompile=o=>dt(o,t,1.3),e}function Bl(t,e,o){const s=[],n=[],i=[],a=[],r={},h={p:[],indices:[],col:[]},c=new q1(.58,.404,1.04,2,.079),{position:l,uv:f,normal:d}=c.attributes,u=ot(9941+Math.round(o));function p(g,y,x=1,w=0){const v=X(g,y);v.y=t.ground(v.x,v.z)-.038;const b={...g,heading:g.heading+w,bank:0},k=s.length,z=h.p.length,M=t.course?.box(v,.58,1.04,x*.398,b.heading,"bale",22*x,113*x);t.details.active=M;const C=(S,_,P)=>X(b,S,_,P);for(let S=0;S<x;S++){const _=s.length/3,P=w+(u()-.5)*.084,D=v.x+(u()-.5)*.037,A=v.z+(u()-.5)*.037,T=v.y+.202+S*.394,j=u(),L=u(),F=.81+.32*u(),R=(u()-.5)*.048;Object.assign(b,{heading:g.heading+P,x:D,y:T,z:A});const U=B=>Math.max(0,1-Math.abs(Math.abs(B)-.284)/.073);for(let B=0;B<l.count;B++){const E=l.getX(B),I=l.getY(B),N=l.getZ(B),q=W((E+j)*13+N*4.77,(N+L)*6+I*12)-.5,V=U(N),G=1+q*.12-.061*V,O=C(E*G,I*G+R*E,-N),H=F*(.96+.21*q+.21*I-.13*V)*(S===0?.81+.91*I:1)*(S<x-1?.89-.4*I:1);s.push(O.x,O.y,O.z);const Y=Math.abs(d.getZ(B))>.56;i.push(j+f.getX(B)*(Y?.76:1.04),L+.46*f.getY(B)),a.push(H*1.03,H,H*.82),n.push(_+B)}for(const B of[-.284,.284]){const E=F>.91?9663044:5917489;for(const I of[-1,1])t.details.beam(C(I*.279,-.143,B),C(I*.279,.143,B),.012,.013,E),t.details.beam(C(I*.279,.144,B),C(I*.228,.195,B),.013,.014,E),t.details.beam(C(I*.279,-.144,B),C(I*.228,-.195,B),.013,.014,E);t.details.beam(C(-.23,.196,B),C(.23,.196,B),.012,.013,E)}for(let B=0;B<123;B++){const E=u()>.5?1:-1,I=u()<.61,N=I?(u()-.5)*.53:E*.254,q=(u()-.5)*.357,V=I?E*.49:(u()-.5)*.93,G=.054+u()**2*.136,O=C(N,q,V),H=C(N+.12*(u()-.5),q+.116*(u()-.57),V+E*G),Y=h.p.length/3,Z=(.48+1.02*u())*F,nt=J(12817746,Z);h.p.push(...O,O.x+.004,O.y+.005,O.z,...H),h.col.push(...nt,...nt,...nt.multiplyScalar(1.11)),h.indices.push(Y,Y+1,Y+2)}}Ye(r,M,k,s.length),Ye(h,M,z,h.p.length),t.details.active=null}function m(){c.dispose();const g=new et(ut(s,n,a,i),e);$e(g,r),g.name="Bound straw",g.castShadow=g.receiveShadow=!0,g.layers.enable(gt),t.put(g,168);const y=new et(ut(h.p,h.indices,h.col),new xt({vertexColors:!0,side:it}));$e(y,h),y.receiveShadow=!0,t.put(y,33)}return{stack:p,finish:m}}const Ul=(t,e)=>t.edge?Math.max(t.edge(e,-1),t.edge(e,1)):t.width*.5;function Il(t,e,o){const s=Ul(t.track,e),n=[],i=[],a=[],r=o?24:1,h=o?2:1,c=s*2/r,l=o?3:84,f=o?c:.134;for(let p=0;p<r;p++)for(let m=0;m<h;m++){const g=(p+m)%2;for(let y=0;y<=l;y++){const x=(p+y/l)*c-s,w=n.length/3;for(let v=0;v<2;v++){const b=e+f*(m+v-h*.5),k=t.andes?Gi(x):Qo(x,b,s,t.gravel),z=X(t.track.sample(b),x,k+.005);n.push(z.x,z.y,z.z);const M=.54+.35*W(x*8,b*16);i.push(...J(g?1644820:15328979,M))}y&&a.push(w-2,w,w-1,w-1,w,w+1)}}const d=new xt({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});d.onBeforeCompile=p=>dt(p,t,1.3);const u=new et(ut(n,a,i),d);u.name=o?"Finish line":"Starting line",u.receiveShadow=!0,t.put(u,146)}function El(t){const{track:e,details:o}=t,{circuit:s}=e,n=Fl(t),i=Rl(t),a=[],r=(c,l,f=0)=>{const d=X(e.sample(c),l);return d.y=t.ground(d.x,d.z)+f,d},h=(c,l,f=.012)=>t.cables?.run([c,l],f);for(const c of s?[!0]:[!1,!0]){let z=function(M,C,S,_=.735,P=1.35){const D=C*((e.edge?.(M,C)??u(C))+1.398);if(p(M,D))return;const A=e.sample(M),T=r(M,D,P),j=new K(Math.cos(A.heading),0,Math.sin(A.heading)),L=new K(Math.sin(A.heading),0,-Math.cos(A.heading));o.beam(r(M,D,-.13),T,.061,.071,5982262);const F=T.clone().addScaledVector(uo,-_*.5).addScaledVector(L,-.047);o.box(F,_+.036,_+.036,.031,A.heading,4537904);const R=F.clone().addScaledVector(uo,-_*.5).addScaledVector(L,-.02);g.put(S,R.clone().addScaledVector(j,-_*.5),R.clone().addScaledVector(j,_*.5),_,{cols:1,rows:1,plain:!0})};const l=s?0:c?e.length:9,f=e.sample(l),d=[-1,1].map(M=>e.edge?.(l,M)??e.width*.5),u=M=>d[M<0?0:1],p=(M,C)=>{const S=X(e.sample(M),C);return!!t.survey?.traffic?.(S.x,S.z)},m=M=>p(l,M*(u(M)+1.236))||p(l,M*(u(M)+.7))?.48:1.236,g=new Ll(t,n,l*.015),y=Bl(t,i,l);a.push({cloth:g,s:l});const x=(M,C,S=0)=>X(f,M,C,S),w=M=>u(M)+m(M),v=M=>w(M)-.15,b=4.64,k=1.04;g.put(c?"finish":"start",x(-v(-1),b-k),x(v(1),b-k),k,{cols:91,rows:10,sag:.248,luff:.051,motion:.126});for(const M of[-1,1]){const C=v(M),S=u(M),_=m(M)<1,P=M*w(M),D=M*.035,A=(U,B=0)=>x(P+U*D*.3,U,B);t.course?.post(A(0),.085,4.87,"timber");for(let U=0;U<18;U++){const E=U*.29-.25,I=U<8?U%2?11021601:15261385:U%2?9667185:10194038,N=.153-.0026*U;o.beam(A(E),A(E+.29+.002),N,N,I)}for(const U of[b-k,b]){const B=x(M*C,U);o.box(A(U),.173,.084,.173,f.heading,4471604);for(const E of[-.034,.034])h(A(U,E),B,.021);o.box(A(U-.15),.145,.037,.145,f.heading,3684150)}for(const U of[-1,1]){const B=l+U*2.35,E=P+M*(t.alpine&&M<0?.94:1.524);if(p(B,E))continue;const I=r(B,E,.24);o.beam(r(B,E,-.18),I,.054,.054,8545347),h(A(b-.15,U*.04),I,.015)}const T=t.forest?1.19:1.42,j=t.alpine?1:-1,L=A(b+.19),F=L.clone().add(X({...f,x:0,y:0,z:0,slope:0},j*T*.901,0,.4*T)),R=A(5.96);o.beam(A(4.77),R,.053,.055,10591112),o.box(R,.078,.091,.077,f.heading,13414252),g.put("flag",L,F,T*.635,{fly:!0,cols:26,rows:9,luff:.132,motion:t.alpine?.34:.27,sag:t.forest?.28:.145}),_||(y.stack(e.sample(l-.67),P,2),y.stack(e.sample(l+.57),P,2,M*.037),y.stack(e.sample(l-1.79),P+M*.07,1,M*.064));for(const U of[-1,1]){const B=U<0,E=c?B?-14.2:3.1:B?-22.1:3.3,I=c?B?3:6:B?6:3,N=3.46,q=M*(S+(t.alpine&&M<0?1.93:2.26));let V;for(let G=0;G<=I;G++){const O=l+E+G*N,H=e.edge?.(O,M)??S,Y=q+M*(H-S+.139*Math.sin(G*1.67)+.119*W(O,M));if(e.edge&&(_||p(O,Y)||p(O,Y+M*.5))){V=null;continue}const Z=1.021+.102*W(O,1),nt=r(O,Y,Z);o.beam(r(O,Y,-.18),nt,.067,.067,8676426);const Q=r(O,Y,.953);if(o.box(Q,.077,.064,.071,f.heading,14929323),V){const ct=M>0,st=ct?Q:V,vt=ct?V:Q;if(B?c?G===1:G===2||G===4:G===1||G===3){const zt=G===1||G===4?"dacia":"route";g.put(zt,st.clone().addScaledVector(uo,-.747),vt.clone().addScaledVector(uo,-.747),.77,{cols:27,rows:5,sag:.065,luff:.024,motion:.046})}else g.put("ribbon",st,vt,.069,{cols:17,rows:1,sag:.116,luff:.014,motion:.039})}V=Q}}}if(!s)if(c)for(const M of[-1,1])z(l-101,M,"warning",.796,1.51),z(l-3.72,M,"stop");else{z(2.42,1,"go",.68,1.25);const M=u(-1),C=r(l-2.85,-M-1.95,.79),S=r(l-2.85,-M-.55,.79);if(C.y=S.y=(C.y+S.y)*.5,!p(l-2.85,-M-1.2)){for(const _ of[C,S])o.beam(_.clone().addScaledVector(uo,-1.03),_.clone().addScaledVector(uo,.59),.052,.052,7428157);g.put("club",C,S,.57,{cols:12,rows:3,sag:.016,luff:.014,motion:.024})}}g.bake(),y.finish(),Il(t,c?l:2.21,c)}t.waveFlags=(c,l)=>{for(const f of a){const d=Math.abs(f.s-c);d>170||f.cloth.update(d<48?l:Math.floor(l*15)/15)}}}const uo=new K(0,1,0),Vl=6;function ql(t){Nl(t);for(const[e,o,s]of t.track.closed)Ol(t,e,o,s)}function Nl(t){const{track:e}=t,o=[],s=[],n=[],i=(h,c,l,f)=>{const d=o.length/3;for(const[u,p]of[[0,0],[1,0],[0,1],[1,1]]){const m=h+u*l,g=c+(p-.5)*f,y=X(e.sample(m),g,Gi(g)+.006);o.push(y.x,y.y,y.z),s.push(...J(15328979,.6+.35*W(g*7,m*9)))}n.push(d,d+1,d+2,d+1,d+3,d+2)};for(let h=0;h<Vl;h++){const{s:c,offset:l}=N1(e,h),f=c+2.55;i(f,l,.14,2.1);for(const d of[-1,1])i(f-1.1,l+d*1.05,1.24,.12)}const a=new xt({vertexColors:!0,side:it,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});a.onBeforeCompile=h=>dt(h,t,1.3);const r=new et(ut(o,n,s),a);r.name="Starting grid",r.receiveShadow=!0,t.put(r,146)}function Ol(t,e,o,s){const{track:n,details:i}=t,a=[];for(let c=e-1;c<=o+1;c+=.5){const l=X(n.sample(c),s*((s<0?n.sample(c).left:n.sample(c).right)+.6));l.y=t.ground(l.x,l.z),a.push(l)}let r=a[0],h=0;for(const c of a.slice(1)){const l=Math.hypot(c.x-r.x,c.z-r.z);if(l<1.7)continue;const f=Math.atan2(c.z-r.z,c.x-r.x),d={x:(c.x+r.x)/2,y:Math.min(c.y,r.y),z:(c.z+r.z)/2},u=h%2?15197402:11740959;i.box([d.x,d.y+.15,d.z],l-.05,.42,.52,f,u),i.box([d.x,d.y+.56,d.z],l-.05,.44,.24,f,u),t.course?.panel(r,c,.9,0,0,"concrete"),r=c,h++}}const Wl=new K(0,1,0),Gl=new K,In=new Ae,$l=new Ae,Yo=new K,En=new K,Xo=new K,yo=new K;function Ua(t,e,o,s){const n=e.seam+o*e.span,i=t.track.sample(n),a=e.side*(t.track.width*.5+1.24),r=X(i,a,.66);Yo.set(Math.sin(i.heading),0,-Math.cos(i.heading));const h=En.set(Math.cos(i.heading),0,Math.sin(i.heading)).multiplyScalar(e.side),c=r.clone().addScaledVector(h,e.span*.83),l=at(r.y-t.ground(c.x,c.z)-.23,.42,e.span*.92),f=Math.max(0,s-e.at),d=(o>0?1.38:1.55)*(1-Math.exp(-7.3*f)*Math.cos(5.3*f)),u=(Math.asin(l/e.span)+.028)*$(.03,.93,f)+Math.sin(17*f)*.19*Math.exp(-3.2*f),p=new Ae().setFromAxisAngle(Wl,e.side*o*d),m=new Ae().setFromAxisAngle(Yo,e.side*u);return{base:r,rotation:p.premultiply(m),age:f}}function Yl(t,e,o){const{s,t:n,hand:i}=t;let a=0,r,h=1/0;for(const c of e){const{hit:l}=c;if(!(o<l.at))if(l.open){const f=Math.abs(s-l.seam);f<h&&f<l.span-1e-5&&(h=f,r=c)}else{const f=o-l.at;a=Math.max(a,O1(l,s)*(1-Math.exp(-14*f)*Math.cos(23*f)))}}if(!r&&!a)return!1;if(yo.set(0,0,0),Xo.copy(t.centre),Yo.set(Math.sin(n.heading),0,-Math.cos(n.heading)),En.set(Math.cos(n.heading),0,Math.sin(n.heading)),r){const c=r.hit,l=h<1e-5?i:Math.sign(s-c.seam),{base:f,rotation:d,age:u}=l>0?r.a:r.b;yo.copy(Xo).sub(f).applyQuaternion(d).add(f).sub(Xo);const p=(1-h/c.span)**2*$(0,.41,u),m=c.side*p*(.65+.54*l);In.copy(d).multiply($l.setFromAxisAngle(Yo,m)),yo.y+=p*(.13*l-.068)}else{const c=e[0].hit.side;yo.addScaledVector(En,a*c),yo.y=-a*a*.55,In.setFromAxisAngle(Yo,c*a*1.04)}return!0}function Ia(t,e,o){for(const s of t.parts){if(!s)continue;const n=s.g.attributes.position;s.original??=n.array.slice(),n.array.set(s.original)}if(e.length){for(const s of t.rows)if(Yl(s,e,o))for(let n=0;n<t.parts.length;n++){const i=t.parts[n];if(!i)continue;const a=i.g.attributes.position.array;for(let r=s.first[n];r<s.last[n];r+=3)Gl.fromArray(i.original,r).sub(Xo).applyQuaternion(In).add(Xo).add(yo).toArray(a,r)}}for(const s of t.parts)s&&(s.g.attributes.position.needsUpdate=!0,s.g.computeVertexNormals(),s.g.computeBoundingSphere(),e.length||(s.original=null))}function Xl(t,e){let o=null,s=-1/0,n=-1/0,i=[];return(a=[],r=0)=>{if(!(o===a&&(r===s||r>=n&&s>=n))){if(o!==a||r<s){o=a,n=-1/0;const h=new Set(i);i=[];for(const c of e){const l=a.filter(f=>f.side===c.side&&f.start===c.start&&f.station+3*f.step>=c.from&&f.station-3*f.step<=c.to);if(l.length){h.delete(c),c.hits=l,i.push(c);for(const f of l)n=Math.max(n,f.at+1.42)}}for(const c of h)Ia(c,[],r),c.hits=null}s=r;for(const h of i){const c=h.hits.map(l=>l.open?{hit:l,a:Ua(t,l,1,r),b:Ua(t,l,-1,r)}:{hit:l});Ia(h,c,r)}}}}const Hl=[[88,-151,.59],[80,-155,.72],[75,-153,.86],[12,-127,.96],[4,-123,1],[0,-114,.97],[0,-83,.87],[3,-75,.78],[9,-70,.83],[57,-29,.61],[68,-18,.47],[70,-12,.34],[70,12,.44],[68,18,.59],[57,29,.7],[9,70,.93],[3,75,.94],[0,83,1],[0,114,1],[4,123,1],[12,127,1],[75,153,.98],[80,155,1],[88,151,.9]];function Kl(t){const e=new kt({map:t.texture("/ground/rusty_metal_04_diff.webp"),roughness:.59,metalness:.61,envMapIntensity:.97,vertexColors:!0,side:it});return e.onBeforeCompile=o=>{dt(o,t,1.35),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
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
      `)},e}function on(){return{p:[],uv:[],col:[],idx:[]}}function sn(t,e,o,s,n,i){if(!e.p.length)return;const a=new et(ut(e.p,e.idx,e.col,e.uv),o);return a.name=n,a.castShadow=i,a.receiveShadow=!0,i&&a.layers.enable(gt),a.userData.loose=!0,t.put(a,s,!1,139),{g:a.geometry}}function Ea(t,e,o,s,n,i,a){const r=t.p.length/3,h=(c,l,f,d)=>{const u=X(e,o+s*c,l+n,f+i);t.p.push(...u),t.uv.push(f+i,l+n),t.col.push(d,.37,0)};h(-.015,0,0,1.33);for(let c=0;c<6;c++)h(-.001,Math.sin(c*rt/6)*a,Math.cos(c*rt/6)*a,.78);for(let c=0;c<6;c++)t.idx.push(r,r+1+c,r+1+(c+1)%6)}function Zl(t,e,o,s,n,i){const a=e.p.length/3;t.box(X(o,s+i*.018,n-.066),.064,.157,.031,o.heading,3619381),t.box(X(o,s,n),.116,.162,.036,o.heading,3158581);for(const[r,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.p.push(...X(o,s+r*.041,n+h*.059,-.023)),e.uv.push(.53+.036*r,.41+.057*h),e.col.push(1,0,i>0?.48:1);e.idx.push(a,a+1,a+2,a,a+2,a+3)}function Ql(t,e,o,s,n,i,a){const{track:r}=t,{count:h,step:c}=G1(e,o),l=s*(r.width*.5+1.24),f=d=>{const u=e+d*c,p=r.sample(u),m=1-$(0,5.47,Math.min(o-u,u-e)),g=.668+.053*(W(u*.27,s)-.5)-.763*m,y=l+s*(m*.116+.034*W(u*.461,s));return{s:u,t:p,edge:y,h:g}};for(let d=0;d<h;d+=32){const u=on(),p=on(),m=on(),g=[],y=new Gs(t);y.bucket=()=>m,m.pos=m.p,m.uv=null;const x=()=>[u.p.length,p.p.length,m.p.length],w=Math.min(h,d+32);let v=-1;for(let k=d;k<w;k++)for(let z=0;z<=2;z++){const M=k*2+z,{s:C,t:S,edge:_,h:P}=f(M/2),D={s:C,t:S,centre:X(S,_,P),hand:z===2?-1:1,first:x()};g.push(D);const A=W(C*.067,s)*.82+.18*W(C*.783,s),T=u.p.length/3;for(const[B,[E,I,N]]of Hl.entries()){const q=X(S,_+s*E*.001,P+I*.001);if(u.p.push(...q),u.uv.push(C*.54,I*62e-5+.467+s*.178),u.col.push(N,A,0),B&&z){const V=T+B,G=v+B;u.idx.push(V-1,V,G-1,G-1,V,G)}}if(v=T,D.last=x(),z===1||z===2&&k+1!==h||P<.12)continue;const j=_+s*.233,L=P+.031,F=X(S,j,0),R=Math.min(P-.38,t.ground(F.x,F.z)-F.y-.14),U=(B,E,I,N,q)=>y.box(X(S,j+s*B,(L+R)*.5,E),I,L-R,N,S.heading,q);U(0,0,.123,.023,5396309),U(0,-.061,.12,.021,7961462),U(0,.061,.118,.016,6514530),y.box(X(S,_+s*.146,P),.123,.186,.157,S.heading,5593171),y.box(X(S,_+s*.06,P),.017,.055,.132,S.heading,9145219),Ea(p,S,_+s*.051,s,P,0,.025);for(const B of[-1,1])for(const E of[-1,1])Ea(p,S,_,s,P+B*.097,E*.067,.022);M%8===4&&P>.54&&Zl(y,u,S,_+s*.058,P+.219,s),D.last=x()}const b=[sn(t,u,n,t.range,"Zinc barrier",!0),sn(t,p,n,47,"Splice bolts",!1),sn(t,m,i,t.range,"Guardrail posts",!0)];a.push({start:e,side:s,from:e+d*c,to:e+w*c,rows:g,parts:b})}}function Jl(t){const e=W1(t.track);if(t.alpine&&e.push([-146,-28,-1],[t.track.length+34,t.track.length+153,-1]),t.forest&&e.push([-124,-31,-1],[t.track.length+45,t.track.length+111,1]),!e.length)return;const o=Kl(t),s=new xt({vertexColors:!0,side:it});s.onBeforeCompile=i=>dt(i,t,.64);const n=[];for(const i of e)Ql(t,...i,o,s,n);t.moveRails=Xl(t,n)}const Uo="#ca291c",Va="#164e88",jt="#f5f2e3",fs="#141c22",gr=[14,15,2];function t0(t){function e(o,s,n,i,a,r=fs){o.font="900 "+a+"px Arial, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillStyle=r,o.fillText(s,n,i,460)}return De(2048,1024,o=>{function s(n,i,a){o.save(),o.translate(n%4*512,Math.floor(n/4)*256),o.fillStyle=i,o.fillRect(0,0,512,256),a(o),o.restore()}for(let n=0;n<2;n++){const{andes:i}=t;s(n,i?"#f0b80e":jt,a=>{a.fillStyle=i?fs:Uo,n&&a.transform(-1,0,0,1,512,0),a.beginPath(),a.moveTo(64,0),a.lineTo(260,0),a.lineTo(454,128),a.lineTo(260,256),a.lineTo(64,256),a.lineTo(260,128),a.fill(),a.lineWidth=7,a.strokeStyle="#36372e",a.strokeRect(4,4,504,248)}),s(4+n,i?"#0d6a43":jt,a=>{a.strokeStyle=i?jt:fs,a.lineWidth=10,a.strokeRect(9,9,494,238);const r=t.id==="bicaz"?["Lacu Roșu","Bicaz-Chei"]:t.id==="dobrogea"?["Tulcea","Agighiol"]:i?t.signs:["Mărișel","Măguri"];e(a,r[n],256,140,Math.min(100,840/r[n].length),i?jt:fs)}),s(6+n,Va,a=>{a.strokeStyle=jt,a.lineWidth=8,a.strokeRect(10,10,492,236),e(a,n?"Păltiniș":"Bâlea Lac",255,137,94,jt)})}s(8,"transparent",n=>{n.scale(2,1),n.lineJoin="round",n.fillStyle=jt,n.strokeStyle=Uo,n.lineWidth=20,n.beginPath(),n.moveTo(128,18),n.lineTo(239,227),n.lineTo(17,227),n.closePath(),n.fill(),n.stroke(),e(n,"!",128,157,137)}),s(9,"transparent",n=>{n.scale(2,1),n.fillStyle=jt,n.strokeStyle=Uo,n.lineWidth=22,n.beginPath(),n.arc(128,128,114,0,Math.PI*2),n.fill(),n.stroke(),e(n,"40",128,139,125)}),t.id==="bicaz"&&s(10,Va,n=>{n.strokeStyle=jt,n.lineWidth=7,n.strokeRect(10,10,492,236),e(n,"Tunel",256,47,51,jt),e(n,"Lacu Roșu",256,101,46,jt),e(n,"Cheile Bicazului",256,151,47,jt),e(n,"Lungime "+(t.gallery[1]-t.gallery[0])+" m",256,209,43,jt)});for(const[n,i]of gr.entries())s(i,jt,a=>{a.fillStyle=Uo,a.fillRect(0,0,512,78),a.save(),a.scale(2.4,1),e(a,"7C",107,44,68,jt),e(a,1800+n*50,107,147,83),e(a,"m",107,220,53),a.restore()});for(let n=0;n<2;n++)s(12+n,jt,i=>{i.fillStyle=Uo,i.fillRect(0,0,512,75),i.save(),i.scale(2,1),e(i,"SECTOR",128,43,50,jt),e(i,String(n+1),128,173,170),i.restore()})},!1)}function e0(t){t.sightLines=[];const e=[],o=[],s=[],n={};let i;function a(h,c,l,f,d,u,p=!0,m=0){const g=X(h,c,l,m),y=u===8||u===9;if(p){t.sightLines.push({x:g.x,z:g.z,heading:h.heading,width:f});const b=X(h,c,l,m+.096),k=t.ground(b.x,b.z);(!i||Math.hypot(i.x-b.x,i.z-b.z)>.02)&&(i=t.course?.post({x:b.x,z:b.z,y:k},.05,g.y-k+d*.5,"sign",19+f*d*5,732)),i&&(i.faceWidth=Math.max(i.faceWidth||0,f),i.h=Math.max(i.h,g.y-k+d*.5)),t.details.active=i,t.details.box([b.x,(g.y+k)*.5-.12,b.z],.065,g.y-k+.35,.065,h.heading,9803922),y||t.details.box(X(h,c,l,m+.036),f,d,.058,h.heading,7567220);for(const z of y?[]:[-1,1])t.details.box(X(h,c,l+d*.36*z,m+.074),f*.87,.034,.022,h.heading,10066840),t.details.box(X(h,c,l+d*.36*z,m-.004),.015,.015,.013,h.heading,10067097)}const x=u%4,w=3-Math.floor(u/4),v=e.length/3;for(const[b,k]of[[0,0],[1,0],[1,1],[0,1]]){const z=(b-.5)*f;e.push(g.x+z*Math.cos(h.heading),g.y+(k-.5)*d,g.z+z*Math.sin(h.heading)),s.push((x+.009+.982*b)*.25,(w+.016+.968*k)*.25)}o.push(v,v+1,v+2,v,v+2,v+3),Ye(n,t.details.active,v*3,e.length),t.details.active=null}function r(){const h=globalThis.document?.createElement?t0(t.track):null,c=new xt({map:h,side:it,alphaTest:.49});c.onBeforeCompile=f=>dt(f,t,1.9);const l=new et(ut(e,o,null,s),c);$e(l,n),l.userData.obstacle=!0,l.castShadow=!1,l.receiveShadow=!0,l.layers.enable(os),t.group.add(l)}return{put:a,finish:r}}function o0(t){const{track:e,forest:o,alpine:s,details:n}=t,i=e.width/2,a=e0(t);if(El(t),e.circuit&&ql(t),!e.circuit)for(let r=0;r<e.splits.length;r++){const h=e.sample(e.splits[r]);a.put(h,(e.edge?.(h.s,1)??i)+1.04,1.44,.65,.82,12+r)}if(t.andes)return a.finish();if(Jl(t),s){if(a.put(e.sample(48),i+1.5,2.04,2.3,.77,6),e.gallery){const r=e.sample(e.gallery[0]-38);a.put(r,i+1.31,1.52,.88,.88,9),a.put(r,i+1.31,2.5,1.03,1.03,8)}for(let r=81;r<e.length;r+=47){if(e.falls&&Math.abs(r-e.falls)<11||e.gallery&&r>e.gallery[0]-1&&r<e.gallery[1]+1)continue;const h=e.sample(r),c=-Jo(r)*(i+.99);n.active=t.course?.post(X(h,c),.046,1.89,"post",6,151),n.box(X(h,c,.84),.067,2,.067,h.heading,12893609),n.box(X(h,c,1.68),.07,.42,.07,h.heading,11741208),n.active=null}for(const[r,h]of gr.entries()){const c=1800+50*r,l=e.points.find(d=>d.y+e.startAltitude>c);if(!l)continue;const f=i+.93;n.active=t.course?.box(X(l,f),.475,.34,.935,l.heading,"stone",140,5e3),n.box(X(l,f,.35),.47,1.12,.33,l.heading,14605256),n.box(X(l,f,.84),.475,.19,.34,l.heading,11415584),a.put(l,f,.55,.457,.76,h,!1,-.181)}}else t.steppe?(a.put(e.sample(48),i+1.77,1.81,2.34,.81,4),a.put(e.sample(2647),i+1.68,1.81,2.47,.85,5)):t.gorge?(a.put(e.sample(54),i+1.67,1.91,2.6,.89,4),a.put(e.sample(278),i+1.53,1.87,2.03,1.32,10),a.put(e.sample(300),i+1.05,1.65,.85,.85,9),a.put(e.sample(2976),i+1.67,1.91,2.6,.89,5)):o?a.put(e.sample(53),i+1.5,1.71,2.3,.77,7):(a.put(e.sample(66),i+1.67,1.91,2.6,.89,4),a.put(e.sample(1680),i+1.67,1.91,2.6,.89,5));for(let r=34-4*(o?34:22);r<e.length+116;r+=o?34:22){if(t.gorge&&(r>235&&r<334||r>1170&&r<2881)||r<34&&r>-31||r>e.length-12&&r<e.length+29||e.falls&&Math.abs(r-e.falls)<13||e.gallery&&r>e.gallery[0]-1&&r<e.gallery[1]+1||e.bridge&&r>e.bridge[0]-6&&r<e.bridge[1]+6)continue;const h=e.sample(r);for(const c of s?[-Jo(r)]:[-1,1]){const l=(i+(o?1.07:.89))*c;if(t.hamlet){const f=X(h,l);if(t.hamlet.clear(f.x,f.z,1.19))continue}n.active=t.course?.post(X(h,l),.077,.864,"post",9,241),n.box(X(h,l,.342),.135,1.05,.094,h.heading,15066327),n.box(X(h,l,.642),.141,.272,.098,h.heading,2435368),n.box(X(h,l,.64,-.054),.08,.099,.022,h.heading,c===1?12920342:14934223),n.active=null}}for(const r of e.notes){if(r.severity>4&&!r.hairpin)continue;const h=r.dir==="left"?1:-1,c=r.hairpin?6:r.severity<3?4:2;for(let l=0;l<c;l++){const f=e.sample(r.s+r.len*(.19+.57*l/(c-1))),d=h*(i+(s?1.35:1.55));a.put(f,d,1.43,.68,.78,h===1?1:0)}r.hairpin&&a.put(e.sample(r.s-32),i+1.13,1.37,.74,.72,8)}a.finish()}const ye=Object.fromEntries(Object.entries($1).map(([t,e])=>{if(!ko[t])return[t,e];const o=[...e];return ko[t].names.forEach((s,n)=>o[ko[t].from+n]=s),[t,Array.from(o,s=>s??"")]})),xr=t=>/^(asfalto|destapado|grava$|roca_via|cemento_|losa_)/.test(t),nn=(t,e)=>t*32768+e,Vn=3,qn=4,s0=ye.a.map(t=>xr(t)?2:["anden","patio","i_qanden"].includes(t)?1:t==="prado"?Vn:t==="pasto"?qn:0),n0=(t,e)=>t.sheet==="a"?s0[e]:t.sheet==="b"?1:0;function a0({meshes:t,route:e},o,s){const n=t.filter(r=>r.tier==="far"&&r.sheet.startsWith("o-")),i=t.filter(r=>r.tier==="far"&&/^l(-|ejos$)/.test(r.sheet)),a=an([...t.filter(r=>r.sheet.startsWith("fondo")),...n],256,()=>32,o,i.length?an(i,1024,()=>64,o,s).height:s,i);return an(t.filter(r=>r.tier==="ground"),32,(r,h)=>e.distance(r*32+16,h*32+16)<66?64:16,o,a.height,n)}function an(t,e,o,s,n,i=[]){const a=new Map;function r(d,u){const p=nn(d,u);let m=a.get(p);if(!m){const g=o(d,u);m={n:g,step:e/g,h:new Float32Array((g+1)**2).fill(NaN),kind:new Uint8Array((g+1)**2)},a.set(p,m)}return m}const h=(d,u,p,m)=>{if(Math.abs(p-m)<.7)return p>m;const g=s(d,u).y;return Math.abs(p-g)<Math.abs(m-g)};for(const d of[...t,...i]){if(d===i[0])for(const y of a.values())y.open=y.h.map(x=>x===x?0:1);const{position:u,index:p,layer:m}=d,g=i.includes(d);for(let y=0;y<p.length;y+=3){const x=p[y]*3,w=p[y+1]*3,v=p[y+2]*3,b=u[x],k=u[x+1],z=u[x+2],M=u[w]-b,C=u[w+1]-k,S=u[w+2]-z,_=u[v]-b,P=u[v+1]-k,D=u[v+2]-z,A=M*D-S*_;if(Math.abs(A)<1e-5||Math.abs(A)<.25*Math.hypot(C*D-S*P,A,M*P-C*_))continue;const T=n0(d,m[p[y]]),j=b+Math.min(0,M,_),L=b+Math.max(0,M,_),F=z+Math.min(0,S,D),R=z+Math.max(0,S,D);for(let U=Math.floor((j-.001)/e);U<=Math.floor((L+.001)/e);U++)for(let B=Math.floor((F-.001)/e);B<=Math.floor((R+.001)/e);B++){if(g&&!a.has(nn(U,B)))continue;const{n:E,step:I,h:N,kind:q,open:V}=r(U,B),G=Math.max(0,Math.ceil((j-U*e)/I-.001)),O=Math.min(E,Math.floor((L-U*e)/I+.001)),H=Math.max(0,Math.ceil((F-B*e)/I-.001)),Y=Math.min(E,Math.floor((R-B*e)/I+.001));for(let Z=H;Z<=Y;Z++)for(let nt=G;nt<=O;nt++){const Q=U*e+nt*I,ct=B*e+Z*I,st=Q-b,vt=ct-z,ft=(st*D-vt*_)/A,zt=(M*vt-S*st)/A;if(ft<-.002||zt<-.002||ft+zt>1.002)continue;const _t=k+ft*C+zt*P,bt=nt+Z*(E+1);(g?!V[bt]||N[bt]>=_t:N[bt]===N[bt]&&!h(Q,ct,_t,N[bt]))||(N[bt]=_t,q[bt]=T)}}}}for(const[d,{n:u,step:p,h:m}]of a){const g=Math.floor(d/32768+.5),y=d-g*32768;let x=[];for(let w=0;w<m.length;w++)m[w]!==m[w]&&x.push(w);for(;x.length&&x.length<m.length;){const w=[];for(const v of x){const b=v%(u+1),k=(v-b)/(u+1);let z=0,M=0;for(const[C,S]of[[-1,0],[1,0],[0,-1],[0,1]]){if(b+C<0||k+S<0||b+C>u||k+S>u)continue;const _=m[v+C+S*(u+1)];_===_&&(z+=_,M++)}M&&w.push([v,z/M])}if(!w.length)break;for(const[v,b]of w)m[v]=b;x=x.filter(v=>m[v]!==m[v])}for(const w of x){const v=w%(u+1);m[w]=n(g*e+v*p,y*e+(w-v)/(u+1)*p)}}const c=(d,u)=>a.get(nn(Math.floor(d/e),Math.floor(u/e)));function l(d,u){const p=c(d,u);if(!p)return n(d,u);const{n:m,step:g,h:y}=p,x=(d-Math.floor(d/e)*e)/g,w=(u-Math.floor(u/e)*e)/g,v=Math.min(m-1,Math.floor(x)),b=Math.min(m-1,Math.floor(w)),k=x-v,z=w-b,M=v+b*(m+1);return(y[M]*(1-k)+y[M+1]*k)*(1-z)+(y[M+m+1]*(1-k)+y[M+m+2]*k)*z}function f(d,u){const p=c(d,u);if(!p)return 0;const{n:m,step:g,kind:y}=p;return y[Math.round((d-Math.floor(d/e)*e)/g)+Math.round((u-Math.floor(u/e)*e)/g)*(m+1)]}return{height:l,kind:f}}let qa=Promise.resolve();function i0(t,e,{fetched:o,open:s}){const n=t.map(i=>o(i));for(const i of n)i.catch(()=>{});return Promise.all(n.map((i,a)=>qa=qa.catch(()=>{}).then(async()=>{const r=await s(await i);try{e(r,a)}finally{r.close()}})))}const r0={async fetched(t){const e=await fetch(t);if(!e.ok)throw Error("HTTP "+e.status);return e.blob()},open:t=>createImageBitmap(t).catch(async()=>{const e=new Image,o=URL.createObjectURL(t);return e.close=()=>{URL.revokeObjectURL(o),e.src=""},e.src=o,await e.decode(),e})};function c0(t,e,o){if(!Dt||!globalThis.createImageBitmap){const n=new $i(t);e.forEach((i,a)=>n.load(i,r=>o(r,a)));return}if(!e.length)return;const s=e[0];t.itemStart(s),i0(e.map(n=>t.resolveURL(n)),o,r0).catch(n=>{console.error(n),t.itemError(s)}).finally(()=>t.itemEnd(s))}const Nt=512,Na=4,hs="1.2",l0=/^(ladrillo|ladrillo_hueco|panete|lad_osc|lad_ocr|concreto)$/;function f0(t){const e=[...new Set(Object.values(Yi))].length,o=new Xi(new Uint8Array(Nt*Nt*4*e),Nt,Nt,e);return o.wrapS=o.wrapT=Qt,o.minFilter=fe,o.magFilter=Et,o.generateMipmaps=!0,new $i(t.loader).load("/circunvalar/pista/relieve.webp",s=>{const n=document.createElement("canvas");n.width=n.height=Nt;const i=n.getContext("2d",{willReadFrequently:!0});for(let a=0;a<e;a++)i.drawImage(s,a%Na*Nt,Math.floor(a/Na)*Nt,Nt,Nt,0,0,Nt,Nt),o.image.data.set(i.getImageData(0,0,Nt,Nt).data,a*Nt*Nt*4);o.needsUpdate=!0,o.onUpdate=()=>{o.image.data=null,o.onUpdate=null}}),o}function h0(t,e){const o=(e??ye[t].map((s,n)=>n)).map(s=>{const n=ye[t][s];return Yi[n]??(l0.test(n)?-1:-2)});for(;o.length%4;)o.push(-2);return o}function d0(t,e,o){e.facadeRelief??=f0(e);const s=e.texture("/ground/white_plaster_02_diff.webp");Object.assign(t.uniforms,{relief:{value:e.facadeRelief},grain:{value:s},zenith:{value:new ht(e.climate.sky).multiplyScalar(e.climate.street?.35:1)}});const n=Array.from({length:o.length/4},(i,a)=>`vec4(${o.slice(4*a,4*a+4).map(r=>r.toFixed(1)).join()})`);t.fragmentShader=`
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
  `+t.fragmentShader.replace("vec4 texel=texture(layers,vec3(vPlace.xy,slice));",`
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
        here=${hs}*t*t;
        found=textureGrad(relief,vec3(spotUV+inward*here,kind),spanX,spanY).r*${hs};
        if(here>=found)break;
        before=here;
      }
      for(int i=0;i<4;i++){
        float mid=(before+here)*.5;
        if(mid>=textureGrad(relief,vec3(spotUV+inward*mid,kind),spanX,spanY).r*${hs})here=mid;else before=mid;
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
            dark=max(dark,smoothstep(.01,.06,here-up-textureGrad(relief,vec3(spotUV+outward*up,kind),spanX,spanY).r*${hs}));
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
      outgoingLight=mix(outgoingLight,seen*${e.climate.street?".12":".95"},min(amount,.85));
      #if NUM_DIR_LIGHTS>0
        outgoingLight+=directionalLights[0].color*glassy*sunlit*pow(max(dot(bounced,directionalLights[0].direction),0.),900.)*2.5;
      #endif
    }
    #include <opaque_fragment>
  `)}const Nn={a:["/circunvalar/pista/a0.webp","/circunvalar/pista/a1.webp","/circunvalar/pista/a2.webp"],b:["/circunvalar/pista/b0.webp","/circunvalar/pista/b1.webp"],c:["/circunvalar/pista/c0.webp"],h:["/circunvalar/pista/h0.webp","/circunvalar/pista/h1.webp","/circunvalar/pista/h2.webp"],l:["/circunvalar/pista/luces.webp","/circunvalar/pista/luces1.webp","/circunvalar/pista/luces2.webp","/circunvalar/pista/luces3.webp"]},vr={pintura:"/circunvalar/pista/pintura.webp",senales:"/circunvalar/pista/senales.webp",fondo0:"/circunvalar/pista/fondo0.webp",fondo1:"/circunvalar/pista/fondo1.webp",fondo2:"/circunvalar/pista/fondo2.webp",fondo3:"/circunvalar/pista/fondo3.webp",fondo4:"/circunvalar/pista/fondo4.webp",fondo5:"/circunvalar/pista/fondo5.webp",fondo6:"/circunvalar/pista/fondo6.webp",i_rmural:"/circunvalar/pista/i_rmural.webp",i_rtoreto:"/circunvalar/pista/i_rtoreto.webp",i_rvolqueta:"/circunvalar/pista/i_rvolqueta.webp",estaciones:"/circunvalar/pista/estaciones.webp"},On={...Jr,...Z1,...K1,...H1,...X1,...Y1},Oa={a:1024,b:512,c:512,h:512,l:512};for(const t in ko)Nn[t][ko[t].from/{a:16,b:64,c:32}[t]]=ko[t].page;Object.assign(vr,{bordes:"/circunvalar/cerros/bordes.webp",rotulos:"/circunvalar/cerros/rotulos.webp",letreros_n:"/circunvalar/norte/letreros.webp",letreros_c:"/circunvalar/calera/letreros.webp",letreros_s:"/circunvalar/septima/letreros.webp",letreros_y:"/circunvalar/yerbabuena/letreros.webp",letreros_t:"/circunvalar/tocancipa/letreros.webp",castillo_muro:"/circunvalar/yerbabuena/castillo_muro.webp",castillo_det:"/circunvalar/yerbabuena/castillo_det.webp"},Object.fromEntries(Object.entries(On).map(([t,[e]])=>[t,e])));function u0(t,e){const o=Oa[e]/({half:2,quarter:4}[t.textures]??1),s=t.trackLayers?.[e]??ye[e].map((u,p)=>p),n=s.length,i=e==="c",a=new Uint8Array(o*o*4*n),r=new Xi(a,o,o,n);if(r.colorSpace=Zt,r.wrapS=r.wrapT=Qt,r.minFilter=fe,r.magFilter=Et,r.generateMipmaps=!0,r.anisotropy=8,!globalThis.document?.createElementNS)return r;const h=Oa[e],c=4096/h/(i?2:1),l=c*(4096/h),f=[...new Set(s.map(u=>Math.floor(u/l)))].filter(u=>Nn[e][u]);let d=f.length;return c0(t.loader,f.map(u=>Nn[e][u]),(u,p)=>{const m=f[p],g=document.createElement("canvas");g.width=o*(i?2:1),g.height=o;const y=g.getContext("2d",{willReadFrequently:!0}),x=h*(i?2:1);y.imageSmoothingQuality="high";for(let w=0;w<l;w++){const v=s.indexOf(m*l+w);if(v<0)continue;y.drawImage(u,w%c*x,Math.floor(w/c)*h,x,h,0,0,g.width,o);const b=y.getImageData(0,0,g.width,o).data,k=v*o*o*4;if(!i)a.set(b,k);else for(let z=0;z<o;z++)for(let M=0;M<o;M++){const C=4*(M+2*o*z),S=k+4*(M+o*z);a[S]=b[C],a[S+1]=b[C+1],a[S+2]=b[C+2],a[S+3]=b[C+4*o]}}g.width=g.height=0,--d===0&&(r.needsUpdate=!0,r.onUpdate=()=>{r.image.data=null,r.onUpdate=null})}),r}const rn=["pasto","prado","bosque","tierra","monte","paramo","hojarasca"],br={near:".3*smoothstep(.6,1.,vFogDepth/edge)",far:`.78*smoothstep(900.,4600.,vFogDepth)*
        (1.-smoothstep(plain,plain+90.,(cameraPosition-vViewPosition*mat3(viewMatrix)).y))`};function Wa(t,e,o){if(o==="far"&&e.survey.horizon){t.uniforms.airReach=t1(e.climate),t.fragmentShader=e1+t.fragmentShader.replace("#include <fog_fragment>",`
      #ifdef USE_FOG
        gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,airVeil(vFogDepth));
      #endif`);return}t.uniforms.edge=e.edge,t.uniforms.plain={value:2660-e.survey.datum},t.fragmentShader=`uniform float edge,plain;
`+t.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
    #ifdef USE_FOG
      gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,${br[o]});
    #endif`)}function p0(t){t.edge={value:2600};const e={},o=new Map,s=(d,u)=>{const p=ye[d].indexOf(u);return t.trackLayers?.[d]?t.trackLayers[d].indexOf(p):p},n=Ve(t)?[]:[".3",".9"],i=t.track.settled?-1:s("c","hojarasca_via"),a=rn.map(d=>s("a",d)).filter(d=>d>=0);a.length||a.push(-1);const r=d=>e[d]??=u0(t,d);function h(d,u,p){const m=d==="c",g=r(d),y=new xt({side:m?it:Ln,alphaTest:m?.42:0,...p&&{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}}),x=t.textures==="full"&&!m&&d!=="h"&&h0(d,t.trackLayers?.[d]),w=d==="a"?t.texture("/ground/leafy_grass_diff.webp"):null,v=d==="a"&&t.survey.cover?rn.filter(M=>M!=="tierra").map(M=>s("a",M)).filter(M=>M>=0):[],b=d==="a"&&!t.survey.cover?["pasto","prado"].map(M=>s("a",M)).filter(M=>M>=0):[],k=d==="a"&&t.track.land==="septima"?s("a","anden"):-1,z=d==="a"&&t.track.land==="septima"?s("a","grava"):-1;return y.onBeforeCompile=M=>{dt(M,t),It(M,t),u&&Wa(M,t,u),M.uniforms.layers={value:g},M.uniforms.sward={value:w},M.vertexShader=`attribute float layer;varying vec3 vPlace;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlace=vec3(uv,layer);`),M.fragmentShader=`precision highp sampler2DArray;uniform sampler2DArray layers;uniform sampler2D sward;varying vec3 vPlace;
`+M.fragmentShader.replace("#include <map_fragment>",`
          float slice=floor(vPlace.z+.5);
          vec4 texel=texture(layers,vec3(vPlace.xy,slice));
          ${d==="a"?`
            // Blades and stones for the ground close to the camera.
            if(slice==${a.map(P=>P.toFixed(1)).join("||slice==")}){
              vec3 spot=cameraPosition-vViewPosition*mat3(viewMatrix);
              float close=1.-smoothstep(9.,46.,length(vViewPosition));
              vec3 blades=texture2D(sward,spot.xz*.37).rgb;
              texel.rgb*=mix(1.,.45+4.4*dot(blades,vec3(.25,.62,.13)),close*${b.length?`(slice==${b.map(P=>P.toFixed(1)).join("||slice==")}?.45:.8)`:".8"});
              texel.rgb*=1.32;
              ${b.length?`if(slice==${s("a","bosque").toFixed(1)})texel.rgb*=1.35;   // undergrowth of the avenue
`:""}              ${b.length?`
              // The city mows the verges of the avenue: brighter grass, drier in patches.
              if(slice==${b.map(P=>P.toFixed(1)).join("||slice==")}){
                float worn=smoothstep(.7,1.5,texture2D(sward,spot.xz*.021).g/.11);
                texel.rgb*=${t.climate.street?"mix(vec3(1.15,1.3,1.05),vec3(1.2,1.25,1.1),worn)":"mix(vec3(1.38,1.88,.72),vec3(1.95,1.98,.95),worn)"};
              }`:""}
            }`:""}
          ${k>=0?`
            // Pavements of the Séptima: old grey concrete in slabs of a metre, stained by the traffic.
            if(slice==${k.toFixed(1)}){
              texel=texture(layers,vec3(vPlace.xy*.5,slice));
              float stain=texture2D(sward,vPlace.xy*.043).g+texture2D(sward,vPlace.yx*.0117+.37).g;
              texel.rgb=mix(texel.rgb,vec3(dot(texel.rgb,vec3(.3,.59,.11))),.45)*vec3(.7,.67,.61)*clamp(.72+2.*stain,.72,1.12);
            }`:""}
          ${m&&i>=0?`
            // Pine needles swept to the kerb: a dusty brown, not a rust red.
            if(slice==${i.toFixed(1)})texel.rgb=mix(texel.rgb,vec3(dot(texel.rgb,vec3(.3,.59,.11))),.45)*vec3(.88,.86,.84);`:""}
          ${p&&t.track.land==="septima"?`
            // White road paint stays white. Only the yellow keeps its colour.
            texel.rgb*=mix(vec3(1.),vec3(1.5,1.5,1.72),1.-smoothstep(.45,.7,(texel.r-texel.b)/max(.01,texel.r)));
            // The orange line of the bus lane has faded to salmon.
            if(texel.r>.6&&texel.g<.35*texel.r)texel.rgb=vec3(.85,.3,.15);`:""}
          ${z>=0?`
            // Dirt bays of the Séptima: damp brown earth trodden by trucks, not pale sand.
            if(slice==${z.toFixed(1)})texel.rgb=mix(texel.rgb,vec3(dot(texel.rgb,vec3(.3,.59,.11))),.3)*vec3(.46,.42,.39);`:""}
          diffuseColor*=texel;
          ${m?`
            // Coverage shrinks with every mip level. Keep thin bars solid.
            diffuseColor.a*=1.+.6*smoothstep(12.,70.,length(vViewPosition));`:""}
        `),x&&d0(M,t,x);const C=d==="a"&&rn.filter(P=>P!=="tierra").map(P=>s("a",P)).filter(P=>P>=0),[S,_]=v.length&&!Ve(t)?n:[".5","1.5"];if(C?.length&&Ps(M,t,`(${C.map(P=>"slice=="+P.toFixed(1)).join("||")}?${S}:0.)`,_),v.length&&Xs(M,t,v.map(P=>"slice=="+P.toFixed(1)).join("||"),"diffuseColor*=texel;"),v.length&&!Ve(t)&&(M.fragmentShader=M.fragmentShader.replace("#include <normal_fragment_begin>",`
        #include <normal_fragment_begin>
        if(${v.map(P=>"slice=="+P.toFixed(1)).join("||")}){
          vec3 level=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
          normal=level*sign(dot(level,normal)+.0001);
        }`)),v.length&&!t.track.settled){const P=D=>"("+(D.map(A=>s("a",A)).filter(A=>A>=0).map(A=>"slice=="+A.toFixed(1)).join("||")||"false")+")";Hs(M,t,P(["tierra","roca","roca_clara"]),P(["pasto","prado","bosque","monte","paramo","hojarasca"]))}else v.length&&t.track.land==="septima"&&Hs(M,t,"slice=="+s("a","roca").toFixed(1),"false")},y.customProgramCacheKey=()=>(b.length&&t.climate.street?"mown-night-":b.length?"mown-":"")+"bogota-track-"+(t.track.scrub?"scrub-":t.track.grazed?"grazed-":t.track.settled?t.track.land==="septima"?"septima-":"settled-":"")+(k>=0?"worn-":"")+(p?"mark-":"")+d+u+(t.survey.horizon?"wide":"")+(d==="a"?a:i)+(x||"")+(x&&t.climate.street?"night":"")+(v.length?"land"+v+(t.track.settled?"":"cut"):""),y.addEventListener("dispose",()=>{g.dispose(),t.facadeRelief?.dispose()}),y}function c(){const d=new kt({color:1583655,roughness:.16,metalness:0,envMapIntensity:1.6});return d.onBeforeCompile=u=>{u.uniforms.waterClock=t.lampUniforms.rainClock,u.fragmentShader=`uniform float waterClock;
`+u.fragmentShader.replace("#include <normal_fragment_maps>",`
        vec3 spot=cameraPosition-vViewPosition*mat3(viewMatrix);
        float away=length(vViewPosition),calm=1./(1.+away*.006);
        vec2 chop=vec2(sin(spot.x*.9+spot.z*.37+waterClock*1.3)+sin(spot.x*.31-spot.z*.77-waterClock*.8),
          sin(spot.z*1.1-spot.x*.43+waterClock*1.1)+sin(spot.z*.27+spot.x*.69+waterClock*.7));
        normal=normalize((viewMatrix*vec4(chop.x*.022*calm,1.,chop.y*.022*calm,0.)).xyz);`)},d.customProgramCacheKey=()=>"reservoir",d}function l(d,u){const p=t.texture(vr[d]),m=d.startsWith("fondo")||!!On[d];p.flipY=!1,p.anisotropy=8;const g=new xt({map:p,side:m?Ln:it}),y=d==="bordes"&&!!t.survey.cover,x=!!On[d]&&!!t.survey.cover;m&&!x&&g.color.setScalar(1.75),(d==="senales"||d==="bordes"||d==="rotulos"||d==="estaciones")&&(g.alphaTest=.45),d==="bordes"&&Object.assign(g,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),d.startsWith("i_r")&&Object.assign(g,{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),d==="pintura"&&g.color.setRGB(...t.survey.cover?[1.75,1.62,1.45]:[2.35,2.18,1.95]),d==="pintura"&&Object.assign(g,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});const w=d==="rotulos"||d.startsWith("letreros"),v=b=>{b.fragmentShader=b.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 if(!gl_FrontFacing)diffuseColor.rgb=vec3(.21,.22,.22);`)};return g.onBeforeCompile=b=>{dt(b,t,d==="senales"?1.9:1),It(b,t),w&&v(b),x&&Xs(b,t,d.startsWith("o-")?"near":"remote"),y&&Xs(b,t,"vMapUv.y<5./6."),y&&!t.track.settled&&Hs(b,t,"(vMapUv.y>=5./6.)","false"),(x||d==="bordes")&&Ps(b,t,...n),u&&Wa(b,t,u)},g.customProgramCacheKey=()=>"bogota-plain-"+(t.track.scrub?"scrub-":t.track.grazed?"grazed-":t.track.settled?t.track.land==="septima"?"septima-":"settled-":"")+(d==="senales")+(w?"plate":"")+(d==="bordes")+u+(y?"fringe"+(t.track.settled?"":"cut"):x?d.startsWith("o-")?"land":"remote":""),g}function f(){const d=new At({uniforms:{layers:{value:r("l")},density:{value:t.scene.fog.density},power:{value:1.15*t.climate.street}},transparent:!0,depthWrite:!1,blending:Te,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`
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
        }`});return d.addEventListener("dispose",()=>e.l.dispose()),d}return{asphalt:()=>r("a"),paved:()=>t.survey.cover?[]:["asfalto_uni","asfalto_dual","asfalto_doble","asfalto_lat"].map(d=>s("a",d)).filter(d=>d>=0),country:()=>s("a","asfalto_choachi"),hillPaved:()=>!t.survey.cover||Ve(t)?[]:["asfalto_choachi","asfalto_liso","asfalto_gris","losa_calera"].map(d=>s("a",d)).filter(d=>d>=0),patched:()=>s("a","asfalto_gris"),loose:()=>["destapado","destapado_pasto","grava","roca_via"].map(d=>s("a",d)).filter(d=>d>=0),of(d,u){const p=d!=="l"&&u in br?u:"",m=u==="mark",g=d+p+(m?"mark":"");return o.has(g)||o.set(g,d==="l"?f():d==="agua"?c():ye[d]?h(d,p,m):l(d,p)),o.get(g)}}}const m0={bogota:{fixed:[],added:[[-1496457,-1131703,198156,-27],[-1501596,-1131031,197725,52],[-1494354,-1128387,198507,-97],[-1510668,-1127438,196481,184],[-1487194,-1112157,201749,134],[-1444816,-1111717,211531,49],[-1485618,-1106071,202124,199],[-1481171,-1085728,204299,168],[-1466529,-1004598,221064,-88],[-1465165,-1002975,221272,-51],[-1470059,-971239,224438,116],[-1472192,-969179,224749,74],[-1478229,-962228,225408,99],[-1460281,-885944,237679,-98],[-1414308,-805038,246795,-279],[-1404821,-804053,247634,260],[-1403290,-802117,247863,203],[-1401636,-794666,248758,156],[-754360,-712072,332857,1],[-778797,-701629,330949,26],[-586771,-696525,338007,60],[-611428,-686429,337077,-228],[-613213,-684971,337124,-247],[-624081,-683783,336891,311],[-615481,-683253,337198,-255],[-618059,-681068,337205,-164],[-528947,-643871,333724,130],[-530989,-636749,333223,131],[-486363,-565103,330233,-140],[-474586,-531831,330461,254],[-469883,-528626,330195,271],[-421722,-484182,328603,-228],[-424612,-480522,329105,-204],[-208617,-480057,312137,-23],[8084,-459871,286148,264],[5215,-459746,286597,-254],[4456,-457247,286876,-131],[11234,-456025,285655,230],[6243,-453886,287148,-98],[14104,-452975,285350,226],[15167,-450651,285198,163],[14767,-447934,284829,122],[1136,-446111,287548,-264],[-1263,-444130,287977,-214],[13930,-440912,284383,-151],[-3810,-440510,288292,-216],[14587,-437337,284195,-141],[-9064,-434640,289075,101],[12886,-432184,283827,-203],[-412050,-431514,328095,-256],[12176,-430267,283781,-195],[-387868,-428569,326865,137],[-259518,-428362,318581,-71],[15445,-426791,283395,-5],[20987,-423126,282986,-149],[-386394,-422195,326823,-105],[-269927,-420846,320063,-212],[21539,-420113,282953,-144],[21486,-416706,282868,-164],[21409,-413297,282846,-148],[-382496,-412692,326434,-118],[22204,-410442,282823,-101],[-381385,-410012,326355,-99],[23938,-408341,282773,-89],[25197,-405711,282681,-128],[25897,-403013,282541,-126],[-378855,-400795,326252,194],[26957,-400187,282403,-111],[-377925,-398367,326352,194],[-118011,-397418,307790,-98],[-376994,-395938,326270,194],[30611,-392869,281539,-111],[31154,-388743,281234,-205],[25748,-386790,280986,79],[26276,-384658,280694,-133],[27072,-382824,280455,-116],[-301145,-372034,325748,-239],[48611,-370050,276216,-218],[46874,-368022,276479,-261],[43879,-366793,276688,-284],[51567,-366455,275227,-196],[-330855,-365353,327806,253],[-329021,-363511,327836,220],[39553,-362999,277051,-185],[49195,-361790,274695,-175],[27727,-361064,278660,-188],[37508,-360774,277157,-283],[-327890,-360675,327836,58],[33811,-360651,277331,72],[-320439,-360575,327779,11],[-325217,-360055,327872,277],[49369,-359716,274552,-128],[67235,-359252,269625,-215],[-322387,-359201,327924,309],[27268,-357657,278589,-163],[68458,-356177,268624,-198],[30358,-355505,277652,113],[26901,-354021,278467,-173],[28991,-352576,277819,119],[25917,-351328,278397,-203],[66080,-351004,268372,-141],[29186,-349805,277862,-178],[24674,-348349,278214,217],[61192,-348168,270228,-203],[27425,-347677,278073,-257],[45956,-347566,273911,-117],[47078,-344856,273715,-109],[-72287,-343626,303961,-203],[50169,-342087,273578,-73],[53093,-339799,273348,-98],[-48613,-339640,301465,-217],[-55775,-339561,302189,218],[-51731,-337321,301944,-281],[52591,-335801,272934,-213],[67665,-334928,268276,-159],[56779,-334889,271023,105],[-366812,-334080,330255,123],[50851,-332615,272930,-216],[52427,-328173,271473,-235],[2714,-263272,268092,273],[5692,-262160,267959,269],[12506,-259570,267707,292],[23577,-259422,267279,271],[33100,-242114,266206,-78],[37186,-235624,265789,-94],[38880,-233417,265627,-90],[42722,-225517,265126,199],[45227,-222029,264853,-77],[46396,-217448,264614,-162],[44174,-209577,264377,152],[46384,-202056,264700,191],[43781,-186264,266045,115],[41164,-169720,267205,-181],[39995,-164651,267117,-181],[38975,-161167,266944,-187],[37622,-156479,266800,-198],[36397,-154391,266860,-198],[-425728,-143677,320424,-14],[15130,-123194,268622,95],[10615,-113403,268797,-195],[8250,-110947,268915,112],[7876,-107338,268959,-177],[-11447,-82355,269893,94],[-483025,-43938,312095,65],[-10208,56285,265244,83],[-12194,57710,265628,131],[-539376,65392,300713,-177],[-13343,77893,265880,128],[-14732,80649,265564,104],[-542349,84927,298911,-136],[-17801,93306,264758,-166],[-19272,97874,264753,129],[-20698,99580,264853,150],[-19730,104576,264658,106],[-20064,107962,264627,148],[-542421,109831,297911,131],[-21592,109929,264832,148],[-19657,113419,264396,-120],[-23309,123629,263468,145],[-21816,126587,262069,131],[-549633,153719,298267,94],[-27005,154902,262383,-179],[-550350,156641,298604,-220],[-72480,164700,265440,4],[-61406,167198,264925,-45],[-70665,167456,265198,256],[-57440,173934,265104,238],[-54136,173956,265146,-37],[-50907,174755,265047,-28],[-49578,176827,264918,256],[-560960,186556,298672,104],[-114090,236361,267986,-211],[-574657,239766,291360,51],[-576751,253008,290675,165],[-576493,262534,291566,197],[-577448,267108,292028,84],[-582703,281994,294311,144],[-584391,298632,295570,82],[-134486,305168,264994,104],[-133584,307846,265075,-171],[-594732,317725,296076,148],[-598535,323443,295334,102],[-598953,325547,295436,105],[-600541,333444,295351,-189],[-602202,336263,295088,-133],[-604880,342807,294888,105],[-605156,344798,295080,81],[-605433,349380,295015,-208],[-153700,350968,265488,138],[-607340,352457,295353,-210],[-610970,352938,295401,120],[-608999,354889,295586,-178],[-154634,363026,264397,-183],[-594199,381904,299184,-299],[-599490,382803,298759,29],[-601572,384548,298695,-313],[-566590,409140,302204,195],[-564545,413999,302255,204],[-563405,416290,302216,195],[-171264,416413,260647,73],[-172724,420114,260987,-282],[-561282,421469,301981,194],[-557327,429391,301333,222],[-555727,431778,301107,242],[-534406,432848,299782,-287],[-540617,432939,300223,28],[-537376,433373,299938,-297],[-543246,433549,300356,13],[-552022,434500,300634,274],[-549120,434579,300705,281],[-546730,434942,300514,305],[-527556,435804,299313,-160],[-530723,439928,299151,-248],[-534068,442176,298942,-254],[-537425,442239,298708,61],[-538239,444524,298710,-251],[-544973,451251,297763,155],[-544716,454599,297486,156],[-243875,455452,268030,269],[-246416,455691,268309,-213],[-241946,456414,267882,237],[-542972,460686,297023,226],[-238455,463150,267225,234],[-537802,464706,296594,250],[-235575,465369,266794,282],[-232362,466187,266635,278],[-225603,466677,266680,-20],[-229715,467170,266460,282],[-249562,467206,269030,-183],[-533234,468120,296259,251],[-223424,468827,266172,285],[-251778,469392,269582,134],[-529731,470753,295941,249],[-250894,471739,269398,-191],[-216449,473845,265569,204],[-251791,475477,269619,-161],[-510451,478196,295170,292],[-505714,478212,295155,-61],[-251291,478497,269751,-147],[-502856,482263,295013,-131],[-251366,482384,270112,-177],[-252735,485044,270208,-237],[-254521,487100,270588,-185],[-501966,488812,294913,186],[-254476,490259,270901,-154],[-500809,491152,294594,193],[-254883,495618,270945,-179],[-255240,497495,271394,-116],[-251825,501522,271837,-121],[-251353,505811,272134,-152],[-251396,508063,272288,-165],[-479487,510119,292560,219],[-251684,511942,272493,-172],[-476847,513181,292195,243],[-252472,515607,271985,-225],[-256616,517427,273002,-299],[-457127,517429,291098,-310],[-460166,517864,291275,-297],[-454665,518178,290743,256],[-267769,518570,273831,-3],[-260498,518736,273206,-259],[-272822,519113,274227,26],[-263542,519974,273542,-294],[-266016,520063,273648,306],[-276372,520302,274498,35],[-279035,520474,274719,-5],[-282378,522499,275009,-262],[-275559,522574,274502,-280],[-451191,523409,290629,206],[-284634,524878,275265,-206],[-449707,526149,290513,217],[-429822,528513,288705,217],[-445008,529637,290116,288],[-438519,529705,289605,-274],[-287208,530476,275741,-209],[-409759,532962,286673,290],[-379892,533169,284377,48],[-413131,533694,286446,-282],[-288523,533812,275981,-182],[-406886,534210,286285,281],[-369467,534426,283659,307],[-367395,534813,283591,302],[-424273,535004,288043,-60],[-362809,535195,283223,294],[-404129,535450,286295,284],[-417195,535488,287241,-253],[-357005,535786,282820,308],[-354358,536024,282614,307],[-383471,536140,284720,85],[-352336,536194,282478,311],[-400539,536332,286105,279],[-288279,536751,276226,-120],[-347186,537216,282060,262],[-421624,537321,287768,313],[-396155,537458,285717,281],[-419509,537533,287308,-271],[-345021,539315,281766,188],[-342756,541049,281734,-158],[-289033,541776,277347,169],[-344744,542726,281524,138],[-288717,543946,277026,125],[-345404,545952,281266,127],[-289740,546508,276991,101],[-345719,549867,280991,179],[-291799,550649,277094,-262],[-293996,551695,277203,-292],[-299210,552092,277600,-312],[-345130,552437,280877,220],[-302288,552874,277914,-274],[-304437,554154,277868,-260],[-342382,554431,280470,262],[-340637,555558,280244,268],[-306710,555561,277974,-258],[-337229,556909,280159,273],[-334200,557748,280064,300],[-330982,558534,279508,297],[-312381,558820,278308,-269],[-328138,558976,279367,296],[-323917,559328,279146,300],[-318538,560077,279035,308],[-321579,560125,278778,302]]},calera:{fixed:[[61371,-37964,26902],[61134,-37667,26901],[60873,-37409,26899],[60611,-37152,26895],[60349,-36895,26888],[60080,-36628,26880],[59816,-36372,26873],[59552,-36119,26870],[59289,-35863,26872],[58550,-35209,26897],[54490,-33859,26820],[54845,-33726,26820],[55188,-33597,26819],[55533,-33470,26818],[55889,-33337,26819],[56630,-33266,26834],[56247,-33236,26824]],added:[[1046645,-1039281,295575,-141],[1081492,-1032671,299465,-13],[1078721,-1032200,299369,-9],[1086905,-1031622,299746,-9],[1076298,-1031440,299285,16],[1038462,-1026502,294549,-311],[1034731,-1026184,294120,-284],[1031905,-1024275,293790,-225],[1097126,-1024175,300799,-61],[1099572,-1021295,301075,-94],[1030633,-1020959,293586,-181],[1027954,-1017725,293325,109],[1029225,-1015639,293288,-171],[1026199,-1013668,292984,113],[1023634,-1009634,292571,111],[1021472,-1002930,292403,-226],[1013276,-990481,291074,-237],[1010551,-986318,290631,-213],[1009035,-983767,290393,-188],[1007690,-981423,290188,-220],[998733,-973878,288953,53],[1000854,-972866,289167,-248],[995378,-971237,288577,-264],[988920,-965334,287901,121],[987549,-961647,287709,115],[974751,-951993,286372,42],[971455,-951354,286053,18],[965671,-949977,285621,72],[963294,-947053,285346,94],[959252,-937063,284397,80],[956120,-935078,284040,49],[952741,-929470,283700,149],[952467,-926592,283619,116],[951513,-924670,283538,91],[948154,-917646,283097,-187],[947069,-914545,282974,-196],[942968,-908862,282698,131],[940499,-901257,282074,172],[931928,-879884,281431,-209],[929090,-877381,281600,-272],[924921,-866303,282052,-108],[925838,-862136,282073,-137],[913848,-853405,282904,53],[883707,-822513,284952,112],[882360,-819335,285090,86],[882665,-800524,285019,-154],[881901,-797691,284976,-213],[880025,-795209,284965,-249],[877409,-793203,284974,-260],[874394,-779706,285353,-178],[870254,-770394,285095,-204],[869144,-768173,285010,-213],[867854,-765476,284896,-190],[866535,-762920,284813,-199],[865091,-760502,284790,-201],[862877,-756746,284858,-196],[862560,-737244,284545,-188],[860304,-730705,284715,-160],[854807,-714029,285167,-200],[851311,-703103,285341,-186],[844755,-678962,284716,-173],[838963,-667524,284207,-224],[836977,-664310,284108,-200],[835137,-661221,283971,-200],[833857,-659073,283865,-211],[828795,-654153,283674,105],[820121,-645038,283198,32],[818589,-642641,283072,-305],[814531,-640837,282802,-268],[810169,-635590,282435,-236],[808175,-632761,282399,-221],[806504,-630086,282403,-216],[801992,-622607,282064,-210],[800681,-620268,281900,-197],[799231,-617906,281731,-237],[796300,-613282,281407,-224],[793657,-609116,281045,-195],[791776,-606729,280827,-221],[789163,-603942,280639,-245],[786809,-601483,280545,-224],[784386,-598981,280432,-211],[782498,-596939,280282,-209],[779917,-594129,280002,-232],[773235,-586828,279398,-221],[767727,-580899,279180,-231],[761768,-574529,279235,-223],[759249,-571849,279093,-232],[756713,-569129,278967,-244],[754518,-566829,278902,-242],[748983,-563176,278994,98],[746258,-560005,279181,74],[743259,-556675,279431,83],[714824,-538181,278899,70],[676833,-484602,273851,-147],[677236,-481177,273861,-174],[677348,-476748,273834,-135],[676261,-469224,273639,-182],[673861,-464895,273483,-244],[665785,-456045,273102,-243],[655295,-447604,272334,-291],[649549,-446647,271940,-273],[646158,-444986,271675,-251],[643407,-442602,271466,-213],[641476,-440465,271301,-221],[638766,-435796,271034,-205],[637871,-433205,270956,-198],[636697,-429290,270824,-165],[623200,-390420,269090,110],[582799,-345546,268965,-220],[580775,-342873,268950,-236],[576390,-338614,268754,-250],[-24777,1083222,266648,97],[-46874,1112092,266261,101],[-48124,1114710,266229,113]]},septima:{fixed:[[10748,-104812,25972],[10535,-104633,25969],[10759,-104478,25972],[10256,-104409,25966],[10503,-104289,25966],[9965,-104201,25961],[10101,-103983,25957],[9588,-103914,25953],[9857,-103804,25951],[9305,-103674,25947],[9632,-103640,25946],[9048,-103407,25941],[8813,-103103,25936],[8621,-102785,25930],[8463,-102452,25925],[8335,-102103,25919],[8246,-101724,25911],[8184,-101374,25904],[8129,-101020,25896],[8046,-100675,25887],[7906,-100371,25874],[7695,-100084,25859],[7458,-99797,25842],[7606,-99635,25841],[7221,-99518,25826],[7410,-99399,25827],[6976,-99266,25813],[6740,-99008,25802],[7049,-98947,25805],[6510,-98712,25792],[6801,-98635,25793],[6344,-98504,25784],[6600,-98382,25783],[6063,-98183,25773],[6221,-97954,25766],[5824,-97910,25772],[6047,-97686,25765],[5632,-97664,25776],[5879,-97413,25768],[5446,-97358,25777],[5691,-97087,25768],[5260,-97002,25778],[5512,-96736,25767],[5035,-96519,25780],[5293,-96265,25769],[4865,-96151,25779],[5098,-95846,25768],[4704,-95804,25778],[4963,-95555,25768],[4585,-95544,25777],[4829,-95265,25768],[4430,-95206,25776],[4702,-94990,25767],[4310,-94947,25775],[4180,-94661,25774],[4496,-94538,25767],[4051,-94380,25773],[4377,-94278,25767],[3919,-94096,25773],[4209,-93915,25768],[3734,-93690,25773],[4053,-93577,25768],[3549,-93291,25774],[3856,-93159,25769],[3381,-92928,25776],[3650,-92706,25771],[3259,-92663,25777],[3523,-92431,25772],[3139,-92403,25778],[3370,-92063,25772],[2971,-92008,25777],[3260,-91800,25771],[2777,-91512,25772],[3129,-91490,25768],[3025,-91194,25764],[2637,-91076,25770],[2935,-90901,25761],[2558,-90800,25769],[2856,-90597,25757],[2489,-90522,25767],[2784,-90228,25752],[2412,-90224,25766],[2353,-89943,25765],[2729,-89931,25751],[2649,-89395,25758],[2232,-89308,25762],[2182,-89026,25761],[2596,-88998,25758],[2103,-88571,25758],[2533,-88489,25752],[2488,-88205,25750],[2012,-88141,25753],[2429,-87867,25747],[1906,-87703,25747],[2365,-87534,25743],[1801,-87324,25740],[2270,-87204,25739],[1695,-86981,25734],[2175,-86886,25733],[2070,-86576,25727],[1549,-86547,25728],[1955,-86317,25723],[1425,-86173,25726],[1724,-85921,25720],[1324,-85883,25723],[1643,-85655,25720],[1195,-85511,25728],[1557,-85375,25722],[1460,-85112,25723],[1057,-85079,25736],[1350,-84806,25726],[975,-84805,25741],[1241,-84481,25732],[855,-84430,25747],[1154,-84203,25737],[752,-84121,25751],[609,-83705,25757],[981,-83664,25748],[862,-83330,25755],[445,-83260,25767],[772,-83057,25761],[308,-82842,25777],[685,-82774,25766],[191,-82459,25779],[582,-82455,25770],[37,-82036,25782],[390,-82025,25773],[-89,-81789,25785],[220,-81731,25776],[-241,-81511,25788],[29,-81414,25780],[-411,-81219,25788],[-150,-81130,25781],[-606,-80915,25787],[-326,-80854,25782],[-770,-80663,25786],[-516,-80557,25783],[-937,-80401,25786],[-692,-80280,25782],[-1136,-80078,25785],[-850,-80030,25781],[-1315,-79796,25784],[-1002,-79779,25780],[-1487,-79542,25785],[-1151,-79532,25779],[-1652,-79292,25786],[-1310,-79287,25779],[-1824,-79030,25788],[-1511,-79e3,25780],[-1689,-78723,25781],[-2049,-78691,25789],[-2398,-78284,25787],[-2008,-78279,25780],[-2646,-78081,25785],[-2282,-77998,25778],[-2282,-77998,25778],[-3022,-77803,25781],[-2586,-77762,25774],[-3364,-77561,25778],[-2874,-77555,25771],[-3174,-77348,25770],[-3714,-77315,25777],[-3422,-77181,25772],[-4052,-77033,25780],[-3725,-76944,25773],[-3985,-76597,25774],[-4144,-76172,25775],[-4486,-75970,25789],[-4219,-75846,25781],[-4555,-75678,25792],[-4307,-75440,25786],[-4613,-75383,25795],[-4380,-75103,25791],[-4680,-75036,25799],[-4448,-74790,25794],[-4744,-74715,25802],[-4512,-74457,25798],[-4778,-74406,25805],[-4541,-73992,25802],[-4794,-73950,25808],[-4531,-73715,25805],[-4801,-73641,25811],[-4782,-73342,25814],[-4495,-73293,25811],[-4767,-73011,25822],[-4471,-72877,25821],[-4743,-72649,25833],[-4453,-72551,25832],[-4712,-72284,25846],[-4429,-72174,25845],[-4699,-71992,25858],[-4419,-71870,25855],[-4695,-71673,25872],[-4423,-71467,25871],[-4708,-71356,25888],[-4445,-71148,25886],[-4742,-71045,25905],[-4466,-70868,25898],[-4780,-70727,25918],[-4492,-70491,25912],[-4790,-70405,25929],[-4513,-70150,25924],[-4823,-69874,25948],[-4538,-69658,25942],[-4846,-69595,25956],[-4590,-69272,25952],[-4885,-69171,25961],[-4623,-68944,25955],[-4907,-68889,25960],[-4637,-68586,25953],[-4914,-68575,25959],[-4914,-68261,25956],[-4631,-68229,25946],[-4608,-67808,25932],[-4891,-67753,25940],[-4590,-67529,25921],[-4863,-67198,25916],[-4562,-67185,25906],[-4532,-66826,25891],[-4825,-66807,25899],[-4791,-66371,25887],[-4499,-66356,25878],[-4471,-66070,25875],[-4755,-65891,25882],[-4441,-65736,25871],[-4731,-65452,25877],[-4427,-65391,25868],[-4705,-65051,25876],[-4395,-65020,25867],[-4660,-64642,25876],[-4309,-64462,25867],[-4538,-64139,25874],[-4238,-64118,25867],[-4426,-63739,25868],[-4135,-63707,25864],[-4339,-63406,25861],[-3997,-63183,25851],[-4246,-63035,25853],[-3906,-62899,25846],[-4168,-62711,25850],[-3817,-62527,25845],[-4075,-62361,25848],[-3749,-62220,25841],[-4004,-62046,25845],[-3695,-61880,25836],[-3991,-61551,25841],[-3721,-61393,25834],[-4062,-61167,25840],[-3806,-61037,25838],[-4191,-60740,25843],[-3913,-60694,25846],[-4022,-60344,25858],[-4321,-60327,25856],[-4144,-59947,25873],[-4492,-59771,25877],[-4257,-59557,25887],[-4588,-59379,25890],[-4342,-59112,25891],[-4653,-58960,25894],[-4369,-58799,25887],[-4365,-58466,25882],[-4647,-58395,25883],[-4352,-58180,25877],[-4641,-58015,25877],[-4336,-57860,25871],[-4629,-57669,25874],[-4329,-57546,25866],[-4324,-57260,25864],[-4600,-57230,25872],[-4334,-56875,25863],[-4633,-56797,25872],[-4430,-56494,25863],[-4780,-56430,25872],[-4563,-56205,25861],[-5007,-56085,25869],[-4735,-55928,25858],[-4916,-55691,25854],[-5314,-55644,25865],[-5079,-55464,25852],[-5239,-55228,25852],[-5630,-55134,25866],[-5400,-54963,25853],[-5774,-54883,25868],[-5557,-54661,25854],[-5974,-54458,25867],[-5697,-54356,25855],[-5813,-54101,25854],[-6132,-54090,25859],[-5942,-53819,25849],[-6328,-53713,25846],[-6591,-53367,25833],[-6228,-53354,25828],[-6430,-53125,25817],[-6835,-53097,25822],[-6699,-52837,25808],[-7180,-52690,25814],[-6882,-52623,25804],[-7321,-52443,25815],[-7123,-52177,25803],[-7436,-52114,25816],[-7481,-51812,25815],[-7201,-51785,25805],[-7511,-51490,25815],[-7225,-51388,25805],[-7538,-50905,25812],[-7242,-50880,25808],[-7561,-50615,25815],[-7243,-50580,25810],[-7581,-50339,25821],[-7299,-50203,25816],[-7411,-49813,25826],[-7724,-49768,25839],[-7837,-49493,25852],[-7559,-49418,25842],[-7699,-49127,25860],[-7699,-49127,25860],[-8078,-49042,25879],[-7945,-48724,25887],[-8307,-48716,25901],[-8484,-48470,25917],[-8166,-48398,25907],[-8718,-48096,25938],[-8866,-47758,25944],[-8608,-47676,25930],[-8963,-47328,25936],[-8689,-47315,25929],[-8711,-46911,25920],[-8995,-46734,25915],[-8731,-46539,25907],[-9031,-46319,25899],[-8801,-46053,25889],[-9121,-45837,25878],[-8860,-45762,25877],[-9193,-45539,25867],[-8939,-45385,25862],[-9277,-45239,25858],[-9277,-45239,25858],[-9054,-44919,25850],[-9130,-44632,25843],[-9505,-44474,25843],[-9505,-44474,25843],[-9225,-44346,25836],[-9358,-44023,25832],[-9358,-44023,25832],[-9653,-44021,25844],[-9743,-43753,25847],[-9477,-43693,25835],[-9477,-43693,25835],[-9545,-43386,25840],[-9844,-43242,25858],[-9573,-43031,25851],[-9862,-42882,25869],[-9592,-42712,25861],[-9883,-42515,25879],[-9616,-42306,25869],[-9904,-42151,25883],[-9636,-41953,25870],[-9940,-41719,25877],[-9695,-41376,25857],[-9984,-41336,25866],[-9746,-40996,25847],[-10027,-40966,25858],[-10054,-40666,25856],[-9784,-40637,25844],[-10058,-40360,25858],[-9772,-40282,25846],[-10011,-40039,25858],[-9713,-39962,25846],[-9918,-39647,25855],[-9598,-39508,25844],[-9826,-39292,25855],[-9519,-39206,25846],[-9726,-38912,25860],[-9429,-38873,25852],[-9649,-38603,25866],[-9351,-38536,25860],[-9587,-38272,25874],[-9298,-38076,25868],[-9569,-37863,25878],[-9301,-37521,25866],[-9571,-37512,25875],[-9568,-37152,25870],[-9304,-37074,25860],[-9574,-36859,25867],[-9297,-36652,25859],[-9579,-36498,25868],[-9615,-36127,25871],[-9380,-36049,25866],[-9803,-35799,25878],[-9499,-35786,25870],[-9994,-35600,25886],[-9740,-35467,25878],[-10208,-35391,25898],[-10022,-35179,25889],[-10437,-35169,25910],[-10245,-34971,25900],[-10712,-34903,25921],[-10468,-34747,25911],[-10920,-34641,25922],[-10712,-34459,25917],[-11153,-34218,25918],[-10896,-34115,25912],[-11264,-33879,25914],[-10988,-33804,25905],[-11328,-33574,25916],[-11045,-33347,25908],[-11333,-33021,25926],[-11056,-32907,25916],[-11339,-32721,25928],[-11065,-32467,25916],[-11350,-32248,25925],[-11075,-32050,25913],[-11354,-31841,25921],[-11375,-31566,25920],[-11097,-31545,25911],[-11428,-31277,25919],[-11145,-31264,25911],[-11279,-30888,25910],[-11612,-30812,25918],[-11429,-30511,25908],[-11757,-30459,25919],[-11507,-30258,25909],[-11837,-30096,25922],[-11524,-29926,25913],[-11530,-29645,25916],[-11844,-29527,25927],[-11557,-29231,25920],[-11842,-29174,25930],[-11848,-28881,25932],[-11570,-28768,25921],[-11853,-28568,25933],[-11572,-28368,25922],[-11858,-28247,25934],[-11572,-28055,25923],[-11855,-27967,25934],[-11572,-27666,25925],[-11853,-27647,25935],[-11855,-27320,25936],[-11573,-27288,25928],[-11565,-26928,25929],[-11850,-26807,25936],[-11561,-26553,25928],[-11572,-26266,25928],[-11833,-26259,25934],[-11572,-25970,25927],[-11812,-25965,25932],[-11555,-25660,25927],[-11774,-25619,25931],[-11511,-25363,25929],[-11731,-25215,25931],[-11462,-25021,25933],[-11697,-24898,25933],[-11413,-24699,25937],[-11657,-24539,25938],[-11365,-24391,25938],[-11613,-24198,25943],[-11301,-24095,25937],[-11521,-23873,25942],[-11214,-23832,25933],[-11097,-23575,25929],[-11409,-23572,25938],[-11308,-23297,25933],[-10977,-23265,25924],[-11201,-22995,25926],[-10832,-22757,25912],[-11104,-22725,25920],[-10990,-22392,25909],[-10685,-22260,25896],[-10812,-21868,25890],[-10490,-21716,25873],[-10382,-21444,25860],[-10638,-21377,25868],[-10269,-21159,25851],[-10541,-21107,25858],[-10164,-20892,25845],[-10421,-20761,25850],[-10002,-20490,25839],[-10307,-20426,25844],[-9854,-20109,25835],[-10105,-19902,25840],[-9732,-19756,25835],[-9983,-19613,25840],[-9640,-19469,25837],[-9854,-19307,25842],[-9546,-19118,25843],[-9745,-18989,25848],[-9497,-18840,25848],[-9679,-18662,25855],[-9461,-18547,25853],[-9438,-18226,25856],[-9644,-18199,25860],[-9622,-17859,25857],[-9410,-17842,25852],[-9598,-17507,25849],[-9351,-17477,25843],[-9575,-17147,25839],[-9298,-17090,25832],[-9272,-16751,25821],[-9544,-16723,25827],[-9527,-16430,25818],[-9240,-16332,25809],[-9502,-16038,25809],[-9202,-15773,25795],[-9480,-15751,25803],[-9455,-15432,25797],[-9175,-15394,25787],[-9155,-15115,25782],[-9422,-15006,25790],[-9130,-14803,25777],[-9403,-14607,25785],[-9088,-14461,25773],[-9347,-14197,25781],[-9038,-14167,25771],[-8978,-13867,25769],[-9262,-13838,25778],[-8879,-13484,25767],[-9148,-13416,25776],[-8760,-13153,25767],[-8657,-12887,25767],[-8951,-12862,25776],[-8512,-12569,25768],[-8816,-12560,25775],[-8692,-12295,25775],[-8370,-12267,25770],[-8561,-12010,25776],[-8213,-11935,25774],[-8430,-11725,25779],[-8054,-11590,25779],[-8281,-11425,25782],[-7910,-11282,25783],[-8126,-11143,25786],[-7764,-10975,25787],[-7971,-10884,25788],[-7803,-10641,25790],[-7551,-10576,25792],[-7393,-10310,25800],[-7505,-10226,25800],[-7263,-9992,25808],[-7372,-9938,25808],[-7315,-9620,25817],[-7211,-9489,25819],[-7309,-9263,25823],[-7263,-8900,25829],[-7131,-8532,25830],[-7024,-8260,25826],[-6918,-7963,25821],[-6772,-7645,25817],[-6621,-7318,25812],[-6483,-6992,25807],[-6341,-6661,25803],[-6206,-6328,25800],[-6090,-5967,25799],[-6090,-5966,25799],[-6006,-5584,25795],[-6006,-5584,25795],[-5968,-5279,25792],[-5941,-4961,25791],[-5921,-4665,25791],[-5909,-4351,25791],[-5889,-3987,25792],[-5890,-3606,25793],[-5903,-3294,25797],[-5920,-2973,25801],[-5925,-2653,25803],[-5929,-2052,25803],[-5917,-1690,25796],[-5861,-1334,25785],[-5819,-972,25779],[-5933,15,25772],[-6056,351,25770],[-6270,831,25769],[-6404,1140,25768],[-6535,1452,25768],[-1909,57282,25852]],added:[[72405,-991499,257999,-235],[-48110,-741570,257910,156],[-44573,-730923,258007,-159],[-43916,-716686,258475,-158],[-54695,-554315,258494,86],[-72131,-510888,257912,-145],[-84669,-478964,259114,-223],[-89539,-475560,259260,104],[-113697,-324684,259119,185],[-118723,-266061,259195,159],[-108821,-230290,259036,-153],[-105601,-219705,258695,-133],[-107526,-216270,258643,191],[-91935,-159885,257850,-176],[-57021,-6416,257640,-155],[-64988,17703,257545,-169],[-63299,24015,257481,-104],[-60128,35931,257614,-163],[-61461,39865,257602,-211],[-62794,42442,257608,-193],[-63960,44783,257637,-202],[-66455,49563,257629,-194],[-68914,54275,257673,-206],[-70237,56820,257728,-199],[-71534,59565,257800,-196],[-73035,65007,257924,-160],[-73329,67786,258003,-159],[-73757,70553,258012,-158],[-75810,73342,258102,143],[-74585,78569,258179,-165],[-74747,81229,258209,-149],[-75077,94187,257886,-152],[-74943,96596,257731,-154],[-74587,99305,257597,-146],[-73873,102238,257468,-124],[-69644,114166,257302,-124],[-67717,122991,257363,-137],[-67362,125789,257252,-140],[-66465,132120,257180,-139],[-65824,136468,257128,-139],[-65214,140392,257135,-135],[-63890,144457,257134,-122],[-61745,149123,257188,-115],[-60665,153452,257261,-140],[-58618,161560,257473,-100],[-55578,165959,257706,-101],[-51382,174280,257888,-140],[-51153,177117,258001,-146],[-51929,182634,258160,-187],[-54175,187584,258283,-199],[-54016,200197,258463,-120],[-51079,208775,258374,-123],[-50141,213505,258282,-125],[-49218,218718,258277,-137],[-49228,221635,258245,-152],[-51278,230260,258151,-197],[-52878,235894,257990,-180],[-51869,241953,257732,-84],[-50333,243748,257706,-80],[-46225,247875,257585,-90],[-47079,250173,257617,205],[-43681,255600,257373,-126],[-41880,260655,257293,-90],[-40223,262647,257381,-82],[-36128,267422,257410,-101],[-33868,270477,257418,-93],[-28899,277122,257494,-82],[-20712,289124,257843,-98],[-19232,292259,257861,-113],[-18148,294871,257860,-116],[-17183,297420,257861,-123],[-15859,310626,257742,-188],[-17840,316434,257631,-205],[-18874,318929,257595,-193],[-20994,323539,257526,-195],[-22994,331441,257418,-167],[-23569,334176,257393,-166],[-24201,337108,257344,-173],[-26366,339647,257373,148],[-26325,349868,257348,-159],[-26718,353316,257314,-174],[-27284,362181,257318,-154],[-27940,368188,257373,-159],[-28770,373369,257536,-163],[-33032,390394,257548,-159],[-33264,395172,257477,-157],[-33256,401062,257444,-144],[-33253,407177,257455,-158],[-33267,412768,257450,-157],[-33236,419254,257556,-151],[-33143,423862,257587,-145],[-33302,429961,257480,-156],[-32224,434893,257473,-126],[-29797,440257,257441,-112],[-27996,445232,257423,-123],[-28438,450944,257415,169],[-27566,454999,257381,170],[-25369,458322,257274,-142],[-24510,465465,257250,-141],[-24088,468410,257325,-130],[-23671,471285,257375,-143],[-24555,476560,257538,159],[-20969,489684,257952,-151],[-21473,513484,257647,-176],[-23349,519907,257523,-182],[-24480,524713,257448,-153],[-24475,530635,257431,-144],[-23899,540486,257375,-130],[-22849,543175,257368,-124],[-19990,553824,257697,-156],[-21754,557292,257900,157],[-19263,562368,258030,-147],[-17136,580569,258498,-172],[-19589,583068,258670,151],[-17321,587121,258722,-144],[-16746,594924,259046,-170],[-19230,600466,259259,181],[-15538,606248,259174,-146],[-18418,609383,259053,152],[-15126,611487,258863,-152],[-15008,616570,258579,-182],[-15588,627488,258047,-154],[-15849,630006,257956,-169],[-18755,630407,258061,134],[-17049,636183,257911,-156],[-18579,642443,258009,-162],[-20047,647232,258008,-186],[-22001,653139,258024,-166],[-25036,654043,258153,99],[-22776,655514,258006,-177],[-26526,664240,258062,-216],[-28519,666866,258070,-227],[-32459,671379,258116,-226],[-36597,672345,258252,86],[-34090,673647,258162,-226],[-39210,677114,258231,115],[-37819,681169,258247,-181],[-40949,681650,258244,122],[-38910,684071,258233,-170],[-39852,686852,258231,-185],[-40963,695939,258068,-137],[-41116,698658,258006,-175],[-41296,704405,257936,-146],[-44013,706255,258034,146],[-41205,710268,257820,-176],[-43919,710677,257902,149],[-43783,714665,257806,148],[-42345,721768,257566,-185],[-40209,724347,257472,-144],[-42954,724946,257517,-190],[-44936,726041,257487,134],[-43796,728490,257437,-195],[-40043,735053,257089,-179],[-41972,743211,256997,152],[-43480,764772,256928,-178],[-46400,776240,256935,-206],[-80249,885146,257216,-203],[-72833,953142,256590,-146],[-71480,968462,256703,-133],[-68117,972385,256673,-132]]},yerbabuena:{fixed:[],added:[[506959,107034,256136,156],[508836,109337,256119,-186],[508238,113946,256130,-172],[504758,122722,256032,142],[504222,126181,255917,132],[503748,129466,255811,144],[497049,153839,256313,121],[495113,164529,256519,-182],[489970,170943,256673,132],[488916,173217,256712,104],[485477,180661,256793,123],[486167,184174,256835,-182],[485119,186444,256880,-191],[483697,189528,256955,-209],[473054,201274,257478,75],[475955,201348,257420,-232],[470562,203584,257517,94],[460186,212938,257441,53]]},tocancipa:{fixed:[[103768,-61621,25676],[103646,-61550,25675],[103565,-61261,25678],[102772,-60593,25723],[102617,-60194,25741],[102434,-60051,25746],[102268,-59788,25754],[102089,-59585,25759],[101801,-59328,25764],[102729,-59209,25725],[101507,-59081,25765],[102385,-59027,25732],[101258,-58865,25765],[102043,-58848,25739],[101016,-58654,25765],[100986,-58440,25763],[100748,-58394,25765],[101109,-58264,25752],[100762,-58208,25763],[100503,-58114,25765],[100926,-57996,25752],[100554,-57961,25763],[100281,-57811,25766],[100748,-57733,25752],[100293,-57563,25765],[100097,-57486,25767],[100569,-57483,25754],[100411,-57213,25754],[100400,-56891,25753],[100219,-56485,25754],[100056,-56078,25754],[99281,-55435,25765],[99015,-53385,25749],[98211,-52624,25772],[98094,-52326,25774],[98025,-51771,25778],[97859,-51713,25779],[97740,-51389,25781],[97634,-51067,25782],[97524,-50698,25783],[97420,-50336,25785],[97225,-49593,25786],[97134,-49245,25787],[97037,-48880,25788],[96945,-48543,25789],[96842,-48181,25791],[96736,-47831,25793],[96634,-47530,25793],[96521,-47234,25792],[96391,-46936,25789],[96232,-46609,25783],[96047,-46284,25774],[95842,-45953,25761],[95616,-45628,25748],[96116,-45458,25731],[95293,-45204,25730],[95882,-45129,25721],[95007,-44867,25716],[95632,-44827,25711],[95079,-44745,25717],[94712,-44569,25704],[95364,-44536,25699],[94428,-44312,25693],[95091,-44259,25686],[94139,-44032,25681],[93915,-43800,25671],[93631,-43493,25659],[93293,-43092,25645],[92148,-41387,25632],[91971,-41101,25635],[91793,-40805,25638],[91509,-40342,25644],[91328,-40051,25647],[91139,-39754,25650],[89464,-36810,25660],[89592,-36616,25659],[89286,-36517,25662],[89417,-36339,25659],[89099,-36209,25663],[89267,-36103,25660],[88910,-35902,25664],[89003,-35687,25661],[88779,-35331,25662],[88845,-35181,25662],[88294,-35174,25665],[87858,-34505,25664],[87631,-34176,25664],[87408,-33842,25663],[87364,-33519,25663],[87091,-33340,25663],[87487,-33276,25662],[87340,-32787,25660],[87074,-32364,25658],[85661,-31017,25649],[85231,-29657,25636],[84074,-28616,25647],[83886,-28329,25649],[83698,-28029,25651],[83516,-27726,25653],[83341,-27418,25655],[83184,-27119,25656],[83026,-26803,25656],[82868,-26480,25657],[82708,-26158,25657],[80438,-21613,25665],[80217,-21149,25666],[80072,-20849,25667],[80055,-20522,25667],[80401,-20431,25655],[79848,-20427,25667],[79922,-20276,25667],[80129,-20186,25653],[79785,-20016,25666],[79993,-19910,25651],[80145,-19910,25651],[79504,-19764,25666],[79655,-19760,25666],[79864,-19647,25649],[79965,-19544,25648],[79327,-19414,25664],[79723,-19360,25646],[79154,-19072,25663],[79457,-18823,25641],[78976,-18722,25663],[78799,-18372,25662],[78477,-17718,25663],[78992,-17593,25634],[78809,-17237,25633],[78207,-17136,25665],[78627,-16888,25633],[78440,-16534,25633],[78256,-16192,25633],[78069,-15848,25633],[77892,-15521,25634],[77275,-15289,25676],[77727,-15195,25634],[77287,-15006,25677],[77568,-14859,25635],[76927,-14587,25677],[77392,-14478,25636],[76756,-14234,25677],[77222,-14108,25637],[77047,-13733,25638],[75300,-10479,25690],[74690,-7406,25685],[74576,-7080,25683],[74447,-6707,25679],[74318,-6329,25676],[74192,-5957,25672],[74060,-5567,25670],[73083,-4550,25667],[72967,-4210,25667],[71286,2437,25660],[71115,2532,25659],[71181,2769,25658],[70994,2888,25657],[70346,3554,25660],[70881,3575,25657],[70701,3682,25658],[70264,3823,25662],[70756,3942,25659],[70176,4140,25665],[70624,4312,25662],[70094,4458,25668],[70499,4677,25666],[69998,4884,25673],[70395,5037,25670],[69936,5316,25679],[70316,5470,25675],[70030,5697,25685],[69886,5754,25686],[70261,5879,25680],[69980,6128,25693],[69838,6157,25693],[70207,6275,25685],[69905,6560,25702],[69757,6590,25701],[70152,6672,25689],[69790,6982,25710],[69172,8258,25727],[67822,10921,25728],[65406,13341,25751],[65104,13650,25746],[64800,13957,25742],[64501,14255,25739],[64252,14503,25737],[63995,14758,25736],[64601,14883,25727],[64043,15236,25723],[63860,15604,25722],[59688,18572,25765],[60142,18951,25748],[59801,19169,25748],[59449,19367,25746],[59082,19539,25742],[58711,19692,25737],[58349,19834,25730],[56042,20184,25678],[55734,20302,25672],[55806,20421,25672],[55391,20434,25665],[55447,20559,25666],[55041,20566,25660],[55664,20623,25661],[55887,20685,25664],[55095,20691,25660],[54680,20700,25656],[55327,20749,25656],[54743,20822,25656],[54328,20827,25654],[55468,20841,25657],[54990,20876,25652],[53965,20945,25653],[54380,20953,25654],[55105,20978,25653],[54652,21002,25650],[53597,21061,25654],[54012,21074,25653],[54745,21113,25650],[54315,21128,25648],[53649,21188,25653],[53227,21196,25656],[54382,21249,25648],[53978,21255,25648],[53282,21321,25656],[52860,21331,25659],[54026,21382,25648],[52906,21459,25659],[50896,21976,25687],[48865,22464,25717],[48527,22521,25720],[48969,22583,25718],[47840,22625,25723],[47484,22676,25723],[47128,22724,25723],[46772,22767,25723],[46351,22808,25724],[46025,22836,25724],[45699,22862,25725],[45395,22886,25725],[44996,22917,25726],[44517,22955,25726],[33289,22960,25729],[44078,22993,25727],[45597,23007,25725],[43640,23035,25727],[43328,23067,25728],[43027,23100,25728],[32540,23118,25725],[32175,23148,25725],[42446,23163,25729],[31812,23187,25724],[47188,23188,25730],[41881,23227,25730],[46829,23237,25730],[45423,23252,25733],[41563,23266,25731],[46459,23281,25731],[36121,23293,25736],[41174,23314,25731],[46133,23317,25732],[36473,23336,25736],[32036,23342,25730],[45814,23350,25733],[41937,23357,25730],[31735,23383,25730],[45435,23387,25734],[32077,23475,25729],[38824,23505,25735],[30067,23514,25727],[41956,23559,25740],[42805,23615,25738],[29749,23648,25728],[42447,23648,25738],[42096,23682,25739],[35513,23711,25735],[41750,23715,25740],[41399,23749,25741],[41061,23782,25741],[36288,23792,25737],[29427,23799,25729],[40702,23815,25742],[36560,23825,25738],[40348,23847,25742],[36918,23870,25739],[39997,23877,25742],[29417,23957,25729],[29105,23964,25730],[28836,24116,25730],[29071,24137,25729],[28552,24296,25730],[28773,24317,25729],[29302,24394,25734],[28963,24436,25734],[28263,24490,25729],[29049,24542,25733],[27992,24694,25727],[26585,26330,25706],[26287,26470,25705],[26073,26736,25703],[26209,26784,25703],[26347,26943,25709],[26523,26947,25709],[25847,27014,25702],[26020,27018,25703],[26280,27226,25709],[26099,27228,25709],[25595,27307,25702],[26030,27515,25709],[25127,27812,25704],[25745,27834,25710],[24931,28010,25706],[25455,28142,25710],[24527,28395,25709],[25159,28440,25712],[24521,28585,25711],[24287,28788,25712],[23930,28911,25714],[24589,28970,25715],[23654,29140,25715],[23367,29366,25717],[23078,29577,25718],[22772,29786,25720],[22598,30060,25722],[20368,31166,25733],[20019,31350,25734],[19726,31511,25735],[20679,31512,25735],[19431,31681,25737],[20298,31713,25736],[19914,31912,25737],[19003,31942,25738],[18652,32161,25738],[18325,32366,25738],[18602,32595,25739],[18320,32745,25739],[17512,32861,25737],[17988,32925,25738],[17157,33055,25736],[17686,33088,25737],[16882,33189,25736],[17223,33327,25736],[16541,33357,25735],[16792,33540,25735],[16359,33749,25734],[15095,34072,25735],[15329,34247,25734],[14689,34272,25735],[15048,34385,25735],[14770,34522,25735],[14467,34671,25735],[14167,34819,25735],[13857,34972,25735],[13550,35123,25735],[12757,35210,25735],[13217,35285,25735],[12507,35336,25735],[12257,35462,25734],[12600,35587,25734],[12264,35752,25734],[11919,35924,25734],[11578,36096,25733],[11299,36237,25733],[10264,36470,25734],[10829,36476,25733],[10002,36604,25734],[10464,36662,25733],[10159,36818,25734],[9581,36819,25734],[9858,36971,25734],[9166,37033,25734],[8905,37168,25734],[9253,37281,25734],[8639,37304,25734],[8336,37457,25733],[8914,37457,25734],[8259,37603,25733],[8590,37630,25733],[7977,37633,25732],[2701,37736,25735],[1607,37740,25734],[3130,37796,25736],[2083,37798,25734],[7609,37802,25731],[7845,37805,25733],[8235,37817,25733],[3546,37852,25736],[2512,37856,25735],[3983,37908,25736],[2948,37917,25735],[-3835,37931,25729],[7226,37943,25730],[4400,37960,25736],[7448,37972,25732],[3384,37976,25736],[7876,37985,25732],[4804,38008,25735],[3764,38025,25736],[6806,38037,25730],[5971,38051,25732],[5234,38057,25735],[6373,38065,25731],[4145,38072,25736],[7046,38093,25732],[7601,38100,25733],[5769,38126,25734],[6630,38148,25733],[6192,38157,25733],[-6069,38732,25727],[-6360,38847,25728],[-6302,39082,25728],[-6574,39173,25729],[-6923,39294,25730],[-7262,39414,25732],[-7621,39545,25735],[-9251,40002,25745],[-14809,41960,25761],[-15131,42069,25770],[-14756,42185,25762],[-16275,42475,25809],[-16657,42615,25819],[-16951,42724,25822],[-17608,42964,25823],[-18010,43107,25820],[-18418,43254,25818],[-18363,43387,25818],[-21700,44494,25847],[-21616,44561,25846],[-21907,44675,25856],[-22041,44877,25862],[-24815,46884,25905],[-25029,47122,25894],[-25251,47370,25883],[-25509,47658,25870],[-25778,47955,25857],[-26073,48282,25844],[-26430,48698,25829],[-26742,49069,25816],[-26385,49198,25810],[-26724,49201,25814],[-26570,49313,25805],[-26971,49329,25807],[-26572,49517,25801],[-27120,49643,25799],[-26845,49969,25791],[-39378,57571,25669],[-43512,60892,25706],[-43762,61185,25712],[-44004,61470,25720],[-44237,61745,25727],[-44464,62015,25733],[-44720,62322,25738],[-44976,62629,25741],[-45211,62911,25742],[-45394,63133,25742],[-47834,65863,25734],[-48180,66208,25731],[-48448,66461,25728],[-48684,66668,25727],[-49132,67058,25726],[-49480,67332,25726],[-52268,68764,25758],[-52762,69213,25759],[-56023,71022,25756],[-56490,71260,25759],[-58777,73431,25746],[-59281,73804,25741],[-59651,74054,25740],[-62868,76743,25763],[-63367,77318,25759],[-63629,77620,25756],[-63892,77921,25754],[-64105,78160,25752],[-64313,78404,25750],[-64527,78659,25749],[-64738,78909,25748],[-65004,79225,25747],[-65596,79929,25748],[-65923,80316,25749],[-66117,80545,25750],[-66817,81358,25751],[-67084,81665,25750],[-67366,82003,25747],[-67651,82338,25743],[-67941,82668,25738],[-68689,83521,25726],[-68991,83886,25724],[-69240,84191,25723],[-69489,84495,25724],[-69726,84783,25725],[-69991,85100,25728],[-70197,85345,25730],[-70402,85591,25733],[-70979,86263,25741],[-71213,86527,25745],[-71704,87091,25750],[-71972,87406,25752],[-72231,87710,25753],[-72490,88015,25753],[-72741,88309,25753],[-72996,88609,25753],[-74949,90903,25751],[-75165,91158,25751],[-75389,91421,25751],[-75588,91655,25751],[-75796,91899,25751],[-79314,95551,25745],[-85839,103251,25746],[-92768,111357,25733],[-92978,111607,25733],[-93180,111846,25734],[-93390,112086,25735],[-93600,112329,25736],[-93808,112572,25737],[-94020,112821,25738],[-94244,113085,25739],[-94442,113319,25740],[-94649,113564,25740],[-96601,116409,25735],[-96807,116653,25735],[-97009,116892,25735],[-97253,117182,25735],[-97489,117463,25736],[-97722,117746,25738],[-97722,117747,25738],[-97951,118034,25740],[-98179,118313,25741],[-100323,120805,25745],[-100544,121061,25745],[-100750,121306,25746],[-100990,121593,25748],[-101237,121889,25749],[-101606,122320,25752],[-101819,122568,25754],[-102390,122711,25759],[-102038,122827,25756],[-102336,123162,25758],[-102635,123486,25761],[-105145,125826,25781],[-105418,126111,25795],[-105685,126403,25804],[-105921,126713,25815],[-108292,129738,25869],[-108592,130107,25891],[-108798,130370,25908],[-109016,130647,25926],[-110811,132279,26057],[-112798,133607,26169],[-113106,133807,26178],[-114810,134915,26112],[-121214,139031,25792],[-123232,140305,25758],[-123570,140519,25756],[-123909,140733,25756],[-124236,140939,25755],[-125251,141580,25757],[-125583,141790,25758],[-125921,142003,25759],[-126276,142227,25760],[-126631,142452,25761],[-126936,142644,25762],[-127246,142840,25763],[-130006,144335,25761],[-130232,144545,25760],[-130460,144759,25758],[-130691,144968,25755],[-130955,145162,25754],[-131396,145461,25751],[-131893,145796,25748],[-131893,145796,25748],[-132397,146120,25750],[-132662,146289,25752],[-133280,146683,25763],[-133651,146920,25775],[-139746,150631,25841],[-146964,151636,25734],[-147290,151667,25735],[-147728,151709,25738],[-148166,151751,25742],[-148465,151780,25745],[-148770,151809,25749],[-149181,151849,25755],[-149586,151889,25761]],added:[]},norte:{fixed:[],added:[[560280,-767059,263222,-155],[438741,-556889,261234,-302],[311530,-488912,260869,132],[309094,-479002,261153,110],[307317,-471367,261260,137],[306446,-465851,261134,136],[301815,-423793,263019,94],[251291,-406601,263738,-235],[247621,-404063,263656,90],[246236,-398650,263578,-215],[239990,-389168,263339,-233],[220841,-376945,262594,85],[217523,-374576,262521,49],[160201,-353589,260816,-294],[43352,-315543,262419,-39],[-33679,-252697,266522,-159],[-105506,-169057,271180,-184],[-108319,-163429,271290,-241],[-110202,-159466,271368,-238],[-114142,-150586,271570,-183],[-118359,-142401,271808,-185],[-139347,-116465,272875,-244],[-152976,-105575,273924,-215],[-195175,-76397,273843,-244],[-197991,-74497,273583,-266],[-373217,416344,261759,-194],[-386935,444977,262634,129],[-387926,447423,262705,110],[-387007,450262,262705,-175],[-390504,554375,261614,-145],[-519854,1125126,260017,-87],[-394866,1202331,258400,30],[-397335,1203377,258541,59],[-458193,1214765,257161,0],[-534402,1215565,257741,-26],[-466552,1215597,257130,0],[-469537,1215894,257134,20],[-472224,1216161,257147,10],[-490436,1217970,257409,0],[-513311,1220008,257659,20]]}},g0={bogota:[[-4484,-267478,267928,-2034,0],[-4610,-267224,267928,-2034,0],[-4736,-266971,267698,-2034,0],[-2330,-266423,267944,-2003,0],[-2446,-266170,267944,-2003,0],[-2561,-265919,267714,-2003,0],[-3709,-265750,268036,-386,0],[-3485,-265658,268036,-386,0],[-3263,-265568,267806,-386,0],[-3786,-265565,268056,-404,0],[-3558,-265469,268056,-404,0],[-3330,-265373,267827,-404,0],[7327,-262053,267540,-2027,0],[7197,-261787,267540,-2027,0],[7067,-261524,267310,-2027,0],[9312,-261107,267474,-1982,0],[9205,-260863,267474,-1982,0],[9100,-260620,267244,-1982,0],[34410,-152551,266410,2805,0],[34719,-152444,266640,2805,0],[35030,-152336,266640,2805,0],[34128,-151610,266466,2780,0],[34407,-151502,266696,2780,0],[34688,-151395,266696,2780,0],[-20386,94614,264264,3047,0],[-20082,94642,264494,3047,0],[-19777,94670,264494,3047,0],[-18368,94880,264354,-86,0],[-18127,94901,264354,-86,0],[-17888,94922,264124,-86,0],[-20566,96412,264245,3063,0],[-20252,96437,264475,3063,0],[-19935,96462,264475,3063,0],[-18567,96870,264320,-103,0],[-18344,96893,264320,-103,0],[-18123,96916,264090,-103,0],[-51885,174550,264503,1333,0],[-51940,174778,264733,1333,0],[-50142,174925,264410,1372,0],[-51995,175009,264733,1333,0],[-50188,175156,264640,1372,0],[-50235,175389,264640,1372,0],[-52806,175648,264759,-1760,0],[-52851,175881,264759,-1760,0],[-50645,176065,264645,-1770,0],[-52895,176112,264529,-1760,0],[-50693,176301,264645,-1770,0],[-50741,176536,264415,-1770,0],[-118349,237125,267491,2536,0],[-118137,237272,267721,2536,0],[-117923,237420,267721,2536,0],[-117193,238120,267643,-520,0],[-117002,238230,267643,-520,0],[-116812,238339,267413,-520,0],[-118416,240634,267538,-527,0],[-118189,240766,267538,-527,0],[-120130,240835,267342,2812,0],[-117963,240898,267308,-527,0],[-119897,240914,267572,2812,0],[-119661,240994,267572,2812,0],[-133596,303303,264282,2660,0],[-133390,303411,264512,2660,0],[-133182,303520,264512,2660,0],[-132457,304281,264463,-467,0],[-132232,304395,264463,-467,0],[-132009,304508,264234,-467,0],[-134662,305461,264416,2674,0],[-134451,305567,264646,2674,0],[-134239,305673,264646,2674,0],[-133721,306780,264632,-474,0],[-133513,306887,264632,-474,0],[-133308,306993,264402,-474,0],[-142290,320423,265260,2660,0],[-142082,320530,265490,2660,0],[-141873,320639,265490,2660,0],[-141299,321774,265373,-467,0],[-141074,321888,265373,-467,0],[-140851,322002,265143,-467,0],[-143202,322234,265246,2727,0],[-142975,322335,265476,2727,0],[-142745,322436,265476,2727,0],[-142119,323376,265366,-474,0],[-141908,323485,265366,-474,0],[-141698,323594,265136,-474,0],[-163221,383863,262546,3055,0],[-162960,383885,262776,3055,0],[-162698,383907,262776,3055,0],[-161895,384085,262752,-31,0],[-161680,384092,262752,-31,0],[-161467,384099,262522,-31,0],[-161444,387668,262190,39,0],[-161684,387677,262420,39,0],[-161926,387686,262420,39,0],[-162837,387698,262448,-3110,0],[-163124,387708,262448,-3110,0],[-163408,387718,262218,-3110,0],[-168074,413036,259750,2451,0],[-166571,413150,259879,-691,0],[-167910,413172,259980,2451,0],[-167745,413310,259980,2451,0],[-166351,413333,259879,-691,0],[-166132,413514,259649,-691,0],[-169826,414910,259860,2362,0],[-169674,415059,260090,2362,0],[-169521,415210,260090,2362,0],[-169379,415986,260132,-802,0],[-169215,416157,260132,-802,0],[-169051,416327,259902,-802,0],[-199614,488699,259380,538,0],[-199871,488853,259610,538,0],[-200130,489009,259610,538,0],[-200388,494397,259506,-414,0],[-200109,494519,259506,-414,0],[-199831,494641,259276,-414,0]],calera:[],septima:[[99568,-1042191,258975,2183,1],[99773,-1041888,259210,2183,1],[100013,-1041544,259210,2183,1],[97705,-1037998,259095,-930,1],[97923,-1037705,259095,-930,1],[98097,-1037461,258860,-930,1],[31330,-924331,257142,2720,1],[31520,-924239,257377,2720,1],[31787,-924117,257377,2720,1],[32557,-918852,257314,-386,1],[32856,-918729,257314,-386,1],[33083,-918630,257079,-386,1],[22356,-894017,256987,2960,1],[22588,-893969,257222,2960,1],[22896,-893914,257222,2960,1],[25450,-888690,257166,-142,1],[25752,-888647,257166,-142,1],[25974,-888609,256931,-142,1],[14002,-861590,256617,2830,1],[14207,-861518,256852,2830,1],[14490,-861427,256852,2830,1],[16148,-856818,256794,-304,1],[16444,-856724,256794,-304,1],[16665,-856648,256559,-304,1],[3458,-830219,257095,2822,1],[3702,-830132,257330,2822,1],[4016,-830029,257330,2822,1],[5631,-826181,257278,-312,1],[6062,-826043,257278,-312,1],[6447,-825912,257043,-312,1],[-10062,-803275,257218,2547,1],[-9787,-803083,257453,2547,1],[-9460,-802863,257453,2547,1],[-8640,-801159,257408,-566,1],[-8294,-800939,257408,-566,1],[-7997,-800744,257173,-566,1],[-25843,-781483,257215,2239,1],[-25678,-781266,257451,2239,1],[-25466,-780997,257450,2239,1],[-27237,-777263,257329,-1005,1],[-27024,-776931,257329,-1005,1],[-26849,-776645,257094,-1005,1],[-45175,-738346,257398,39,1],[-45481,-738340,257633,39,1],[-45850,-738326,257633,39,1],[-47222,-734500,257724,-3031,1],[-47671,-734451,257724,-3031,1],[-48073,-734414,257489,-3031,1],[-44575,-729984,257539,63,1],[-44880,-729971,257774,63,1],[-45249,-729948,257774,63,1],[-41334,-628329,258100,-2943,1],[-41767,-628240,258100,-2943,1],[-42153,-628167,257865,-2943,1],[-37808,-624402,257799,247,1],[-38094,-624335,258035,247,1],[-38444,-624245,258035,247,1],[-46590,-579233,258121,3142,1],[-45735,-579229,258356,3142,1],[-46186,-579228,258356,3142,1],[-43415,-575364,258260,16,1],[-43104,-575363,258025,16,1],[-43789,-575358,258260,16,1],[-75730,-506971,257501,3047,1],[-75328,-506926,257736,3047,1],[-74880,-506882,257736,3047,1],[-73137,-504300,257718,-103,1],[-72727,-504257,257718,-103,1],[-72372,-504214,257483,-103,1],[-91837,-456458,258069,2927,1],[-91562,-456392,258304,2927,1],[-91218,-456316,258304,2927,1],[-90920,-449542,258104,-239,1],[-90567,-449456,258104,-239,1],[-90280,-449380,257868,-239,1],[-100538,-408989,257930,3015,1],[-100223,-408941,258165,3015,1],[-99845,-408892,258165,3015,1],[-98207,-407653,258038,-79,1],[-97861,-407625,258038,-79,1],[-97585,-407597,257803,-79,1],[-105228,-351153,258496,2323,1],[-104990,-350890,258731,2323,1],[-104710,-350590,258731,2323,1],[-104470,-348294,258673,-746,1],[-104223,-348067,258673,-746,1],[-104033,-347883,258438,-746,1],[-117624,-305013,258547,2763,1],[-117330,-304889,258782,2763,1],[-116976,-304748,258782,2763,1],[-115692,-302031,258698,-55,1],[-115293,-302009,258698,-55,1],[-114953,-301985,258463,-55,1],[-114935,-239234,259020,-2830,1],[-115259,-239129,259020,-2830,1],[-115517,-239052,258785,-2830,1],[-110608,-235447,258646,421,1],[-110901,-235321,258881,421,1],[-111248,-235163,258881,421,1],[-94714,-163621,257761,-3094,1],[-95101,-163603,257761,-3094,1],[-95428,-163593,257526,-3094,1],[-92201,-163146,257445,71,1],[-92468,-163133,257680,71,1],[-92805,-163109,257680,71,1],[-72418,-90550,257857,-3007,2],[-72775,-90503,257857,-3007,2],[-73068,-90471,257621,-3007,2],[-58830,-45668,257505,-3071,2],[-59134,-45646,257505,-3071,2],[-59359,-45636,257270,-3071,2]],yerbabuena:[],tocancipa:[],norte:[]},Je=30,x0=9e6,Ga=8192,yr=t=>t.id==="lasmonas-bogota",v0=t=>yr(t.track)?t.climate.street:Math.max(t.climate.street,.9);function wr(t,e,o){const{fixed:s,added:n}=m0[t.land||"bogota"],i=h=>e.distance(h.x,h.z)<160,a=[...t.land?[]:J1,...s].map(([h,c,l])=>({x:h/10,z:c/10,y:l/10-o})).filter(i),r=yr(t)?[]:n.map(([h,c,l,f])=>({x:h/100,z:c/100,y:l/100-o,way:f/100})).filter(i);for(const{x:h,z:c,y:l,way:f}of r)a.push({x:h+Math.sin(f)*Ho,z:c+Math.cos(f)*Ho,y:l+Ss});return{list:a,arms:r}}const Ho=1.9,Ss=.3;function b0(t){const{route:e,datum:o}=t.survey,{list:s,arms:n}=wr(t.track,e,o),i=v0(t);let a=0,r=0,h=0,c=0;s.length&&(a=h=1/0,r=c=-1/0);for(const{x:k,z}of s)a=Math.min(a,k),r=Math.max(r,k),h=Math.min(h,z),c=Math.max(c,z);const l=r-a+2*Je+8,f=c-h+2*Je+8,d=s.length?Math.max(2,Math.sqrt(l*f/x0),l/Ga,f/Ga):l,u=a-Je-4,p=h-Je-4,m=Math.ceil(l/d),g=Math.ceil(f/d),y=new Float32Array(m*g),x=new Float32Array(m*g),w=new Float32Array(m*g);for(const k of s){const z=t.ground(k.x,k.z),M=Math.max(4,Math.min(12,k.y-z)),C=(k.x-u)/d-.5,S=(k.z-p)/d-.5,_=Je/d;for(let P=Math.max(0,Math.ceil(S-_));P<=Math.min(g-1,S+_);P++)for(let D=Math.max(0,Math.ceil(C-_));D<=Math.min(m-1,C+_);D++){const A=((D-C)**2+(P-S)**2)*d*d,T=1-A/(Je*Je);if(T<=0)continue;const j=.85*i*(1+A/(M*M))**-1.5*T,L=D+P*m;y[L]+=j,j>x[L]&&(x[L]=j,w[L]=z)}}const v=new Uint16Array(m*g*2);for(let k=0;k<y.length;k++)v[2*k]=Se.toHalfFloat(y[k]),v[2*k+1]=Se.toHalfFloat(w[k]);const b=t.trackTextures=new le(v,m,g,Q1,ie);b.name="Street lighting",b.magFilter=b.minFilter=Et,b.needsUpdate=!0,t.lampUniforms.streetMap.value=b,t.lampUniforms.streetFrame.value.set(u,p,1/(d*m),1/(d*g)),n.length&&Mr(t,n),s.length&&y0(t,s,i)}function Mr(t,e){const o=[],s=(h,c,l,f)=>{const d=new ze(l,f,Math.hypot(c[1]-h[1],c[0]-h[0]));d.rotateX(-Math.atan2(c[1]-h[1],c[0]-h[0])),o.push(d.translate(0,(h[1]+c[1])/2,(h[0]+c[0])/2))};s([0,-.15],[Ho-.3,Ss],.06,.06),s([Ho-.4,Ss+.02],[Ho+.35,Ss+.06],.26,.12);const n=t2(o),i=new xt({color:7304307}),a=new Ht(n,i,e.length),r=new Mt;e.forEach(({x:h,z:c,y:l,way:f},d)=>a.setMatrixAt(d,r.makeRotationY(f).setPosition(h,l,c))),a.computeBoundingSphere(),a.name="Circunvalar • lanterns",t.put(a,9e3,!0)}function y0(t,e,o){const s=new Vt;s.setAttribute("position",new wt(e.flatMap(a=>[a.x,a.y-.12,a.z]),3)),s.computeBoundingSphere();const n=new At({uniforms:{density:{value:t.scene.fog.density},power:{value:o}},transparent:!0,depthWrite:!1,blending:Te,vertexShader:`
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
      }`}),i=new ta(s,n);i.name="Circunvalar • street lamps",i.layers.enable(gt),i.renderOrder=3,t.put(i,9e3,!0)}const w0=.13,$a=.25,M0=(t,e,o)=>g0[t.land||"bogota"].flatMap(([s,n,i,a,r])=>{const h={x:s/100,z:n/100,y:i/100-o,way:a/1e3,painted:r>0};return r===2?[h,{...h,x:h.x-Math.sin(h.way)*$a,z:h.z-Math.cos(h.way)*$a,way:h.way+Math.PI,painted:!1}]:[h]}).filter(s=>e.distance(s.x,s.z)<400);function k0(t){const e=M0(t.track,t.survey.route,t.survey.datum);if(!e.length)return;const o=.02,s=({x:d,y:u,z:p,way:m},g=0)=>[d+Math.sin(m)*o,u+g,p+Math.cos(m)*o],n=new Mt,i=(d,u,p,m)=>{const g=new Ht(d,u,p.length);p.forEach(([y,x],w)=>g.setMatrixAt(w,n.makeRotationY(y.way).setPosition(...s(y,x)))),g.computeBoundingSphere(),g.name="Circunvalar • "+m,t.put(g,1200,!0)};i(new Hi(w0,20),new se({color:new ht(.25,3.2,1.1)}),e.map(d=>[d,0]),"green lights");const a=e.filter(d=>d.painted);if(a.length)for(const[d,u]of[[.32,2891780],[.64,3016710]])i(new Lt(.215,.215),new xt({color:u}),a.map(p=>[p,d]),"unlit lights");const r=new Vt;r.setAttribute("position",new wt(e.flatMap(d=>s(d)),3)),r.setAttribute("facing",new wt(e.flatMap(d=>[Math.sin(d.way),0,Math.cos(d.way)]),3)),r.computeBoundingSphere();const{night:h,street:c}=t.climate,l=new At({uniforms:{density:{value:t.scene.fog.density},power:{value:h?1:c?.8:.45}},transparent:!0,depthWrite:!1,blending:Te,vertexShader:`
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
      }`}),f=new ta(r,l);f.name="Circunvalar • traffic lights",f.layers.enable(gt),f.renderOrder=3,t.put(f,1200,!0)}const z0={paleta:{2:1645593,3:1645593,6:5922138,7:5922138},pal_ext:{4:3750712,5:9738909,7:8014121,12:8092019,13:5978146,14:1119249},strada_metal:Object.fromEntries(Array.from({length:16},(t,e)=>[e,10197654])),strada_galv:Object.fromEntries(Array.from({length:16},(t,e)=>[e,12041411]))},S0=.05,_0=2,Io=10;function C0({sheet:t,tier:e,position:o,uv:s,layer:n,index:i}){if(t!=="b"||e!=="detail")return null;const a=new Map(Object.entries(z0).map(([f,d])=>[ye.b.indexOf(f),d])),r=[],h=[],c=new Map,l=new ht;for(let f=0;f<i.length;f+=3){const d=[i[f],i[f+1],i[f+2]],u=a.get(n[d[0]]),p=s[2*d[0]],m=u?.[Math.floor((p-Math.floor(p))*16)];let g=m!==void 0&&Math.abs(s[2*d[1]]-p)<.03&&Math.abs(s[2*d[2]]-p)<.03;if(g){const y=d.map((b,k)=>{const z=d[(k+1)%3];return Math.hypot(o[3*b]-o[3*z],o[3*b+1]-o[3*z+1],o[3*b+2]-o[3*z+2])}),x=y.indexOf(Math.min(...y)),w=Math.max(...y),v=y[x]/2;if(g=w>_0&&2*v<S0,g){const b=d[x],k=d[(x+1)%3],z=d[(x+2)%3],M=[0,1,2].map(C=>(o[3*b+C]+o[3*k+C])/2).concat([0,1,2].map(C=>o[3*z+C]));if(g=Math.abs(M[1]-M[4])<.5*w,g){const C=[0,1,2].map(P=>M[P]+M[3+P]),S=(P,D,A)=>Math.hypot(r[P+D]-M[A],r[P+D+1]-M[A+1],r[P+D+2]-M[A+2])<.1;let _=!1;for(let P=0;P<8&&!_;P++){const D=C.map((A,T)=>Math.floor(A+(P>>T&1?.1:-.1))).join();_=!!c.get(D)?.some(A=>S(A,0,0)&&S(A,3,3)||S(A,0,3)&&S(A,3,0))}if(!_){const P=C.map(Math.floor).join();c.has(P)||c.set(P,[]),c.get(P).push(r.length)}_||(l.setHex(m),r.push(...M,Math.max(v,.006),l.r,l.g,l.b))}}}g||h.push(...d)}return r.length?{out:r,rest:h}:null}function cn(t,e){const o=new Map,s=e.map(a=>(o.has(a)||o.set(a,o.size),o.get(a))),n=[...o.keys()],i=(a,r)=>{const h=new a.constructor(n.length*r);return n.forEach((c,l)=>{for(let f=0;f<r;f++)h[l*r+f]=a[c*r+f]}),h};return{...t,position:i(t.position,3),normal:i(t.normal,4),uv:i(t.uv,2),layer:i(t.layer,1),index:new(n.length>65535?Uint32Array:Uint16Array)(s)}}function P0(t){const e={value:.002},o=new xt({transparent:!0,depthWrite:!1,side:it});return o.onBeforeCompile=s=>{s.uniforms.pixel=e,s.vertexShader=`attribute vec3 start,end,hue;attribute float half_;uniform float pixel;varying vec3 vHue;varying vec2 vWire;
`+s.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>","vec3 transformed=mix(start,end,position.x);").replace("#include <project_vertex>",`
        vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);
        vec3 across=cross(normalize((modelViewMatrix*vec4(end-start,0.)).xyz),normalize(mvPosition.xyz));
        across/=max(length(across),1e-4);
        float least=max(0.,-mvPosition.z)*pixel*.8,wide=max(half_,least);
        mvPosition.xyz+=across*wide*position.y*1.3;
        vHue=hue;
        vWire=vec2(position.y*1.3,min(1.,half_/max(least,1e-5))*(1.-smoothstep(${(t*.6).toFixed(1)},${t.toFixed(1)},-mvPosition.z)));
        gl_Position=projectionMatrix*mvPosition;`),s.fragmentShader=`varying vec3 vHue;varying vec2 vWire;
`+s.fragmentShader.replace("#include <map_fragment>",`diffuseColor.rgb*=vHue*.55;   // round, lit from above and dark below
        float soft=fwidth(vWire.x);
        diffuseColor.a*=pow(vWire.y,.85)*(1.-smoothstep(1.-.5*soft,1.+.5*soft,abs(vWire.x)));`)},o.customProgramCacheKey=()=>"wires",{mat:o,pixel:e}}function A0(t,e,o=420){const s=new Map;for(const r of e)for(let h=0;h<r.length;h+=Io){const c=Math.floor(r[h]/256)+":"+Math.floor(r[h+2]/256);s.has(c)||s.set(c,[]);for(let l=0;l<Io;l++)s.get(c).push(r[h+l])}const{mat:n,pixel:i}=P0(o),a=new mt;for(const r of s.values()){const h=new Zn,c=new e2(new Float32Array(r),Io);h.setAttribute("position",new wt([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),h.setIndex([0,1,2,0,2,3]);for(const[u,p,m]of[["start",3,0],["end",3,3],["half_",1,6],["hue",3,7]])h.setAttribute(u,new o2(c,p,m));h.instanceCount=r.length/Io;const l=new be,f=new K;for(let u=0;u<r.length;u+=Io)l.expandByPoint(f.fromArray(r,u)),l.expandByPoint(f.fromArray(r,u+3));h.boundingBox=l,h.boundingSphere=l.getBoundingSphere(new Ao);const d=new et(h,n);d.name="Circunvalar • wires",d.onBeforeRender=(u,p,m)=>{const g=u.getRenderTarget()?.height??u.getDrawingBufferSize(a).y;i.value=1/(m.projectionMatrix.elements[5]*g)},t.put(d,o,!1)}}const D0=260,T0=.45,j0=1.6,F0=60,L0=new Set(["a","b","h","estaciones"]),R0=(t,e,o,s)=>{const n=t[o]-t[e],i=t[o+1]-t[e+1],a=t[o+2]-t[e+2],r=t[s]-t[e],h=t[s+1]-t[e+1],c=t[s+2]-t[e+2];return Math.max(0,i,h)-Math.min(0,i,h)>j0?!1:Math.hypot(i*c-a*h,a*r-n*c,n*h-i*r)<T0*Math.max(Math.hypot(n,i,a),Math.hypot(r,h,c),Math.hypot(n-r,i-h,a-c))};function B0({tier:t,sheet:e,position:o},s){if(!L0.has(e)||t!=="near"&&!(t==="ground"&&e==="b"))return null;const n=[],i=[];for(let a=0;a<s.length;a+=3)(R0(o,3*s[a],3*s[a+1],3*s[a+2])?n:i).push(s[a],s[a+1],s[a+2]);return n.length<3*F0?null:{thin:n,rest:i}}function Ya(t,e=!1){const o=[],s=[],n=[],i=[],a=ot(77),r=(u,p,m)=>{const g=o.length/3;u.forEach((y,x)=>{o.push(...y),s.push(...p),n.push(...m[x])}),i.push(g,g+1,g+2,g,g+2,g+3)},h=[.085,.064,.043],c=[.034,.026,.018],l=e?7:5;if(e||!t)for(let u=0;u<l;u++){const p=2*Math.PI*u/l,m=2*Math.PI*(u+1)/l,g=(p+m)/2,y=(x,w,v)=>[Math.cos(x)*w,v,Math.sin(x)*w];r([y(p,.13,-.12),y(m,.13,-.12),y(m,.115,.58),y(p,.115,.58)],[Math.cos(g),.2,Math.sin(g)],[c,c,h,h])}const f=t?[[9,-.45,.46,.52],[11,.15,.52,.57],[10,.65,.5,.6],[7,1.15,.42,.62]]:[[4,-.3,.45,.53],[5,.3,.5,.57],[4,.95,.46,.6]];for(const[u,p,m,g]of f)for(let y=0;y<u;y++){const x=2*Math.PI*(y+.5*a())/u+p,w=Math.cos(x),v=Math.sin(x),b=p+.2*(a()-.5),k=t?.047+.013*a():.085,z=(D,A,T)=>[w*D-v*A,T,v*D+w*A],M=m*Math.cos(b),C=m*Math.sin(b),S=.85+.3*a(),_=[.31*S,.36*S,.21*S],P=[.13*S,.17*S,.085*S];if(!t){r([z(.04,-k*.4,g),z(.04,k*.4,g),z(M*.9,k*.55,g+C*.9),z(M*.9,-k*.55,g+C*.9)],[-w*Math.sin(b)*.5,.85,-v*Math.sin(b)*.5],[P,P,_,_]);continue}r([z(.05,-k*.5,g),z(.05,k*.5,g),z(M*.62,k,g+C*.8),z(M*.62,-k,g+C*.8)],[-w*Math.sin(b)*.6,.8,-v*Math.sin(b)*.6],[P,P,_,_]),r([z(M*.62,-k,g+C*.8),z(M*.62,k,g+C*.8),z(M,.004,g+C*.93),z(M,-.004,g+C*.93)],[w*.2,.95,v*.2],[_,_,_,_])}const d=new Vt;return d.setAttribute("position",new wt(o,3)),d.setAttribute("normal",new wt(s,3)),d.setAttribute("color",new wt(n,3)),d.setIndex(i),d}const Xa=192,Ha=48;function U0(t){const{rosettes:e,route:o,datum:s,cover:n}=t.survey;if(!e)return;const[i,a,r,h,c]=e,l=new Map;for(let b=0;b<i.length;b++){const k=i[b]/100,z=a[b]/100;if(o.distance(k,z)>150)continue;const M=n?.(k,z);if(M===As.pasture||M>=As.potato)continue;const C=Math.floor(k/Xa)+":"+Math.floor(z/Xa);l.has(C)||l.set(C,[]),l.get(C).push(b)}if(!l.size)return;const f=Ve(t),d=Ya(f,f),u=f?null:Ya(!0),p=new xt({vertexColors:!0,side:it});p.onBeforeCompile=b=>{dt(b,t),It(b,t)},p.customProgramCacheKey=()=>"frailejones";const m=new Mt,g=new Ae,y=new K(0,1,0),x=new ht,w=ot(1913),v=(b,k,z,M)=>{const C=new Ht(b,p,k.length);C.name="Frailejones",k.forEach(([S,_],P)=>{C.setMatrixAt(P,m.fromArray(S)),C.setColorAt(P,x.setScalar(_))}),C.computeBoundingSphere(),C.castShadow=M,C.receiveShadow=!0,t.put(C,z,!1,M?60:20)};for(const b of l.values()){const k=new Map,z=b.map(M=>{const C=h[M]/100,S=Math.min(1.9,Math.max(c[M]/100,C*.55)),_=i[M]/100,P=a[M]/100;m.compose(new K(_,r[M]/100+2e3-s,P),g.setFromAxisAngle(y,w()*6.28),new K(S,C,S));const D=[m.toArray(),.8+.4*w()],A=Math.floor(_/Ha)+":"+Math.floor(P/Ha);return k.has(A)||k.set(A,[]),k.get(A).push(D),D});if(v(d,z,330,!0),u)for(const M of k.values())v(u,M,28,!1)}}const I0=new Set(ye.a.flatMap((t,e)=>xr(t)?[e]:[])),Ka={ground:700,near:700,far:2600,glow:1600},Za={ground:2600,near:2600,detail:330,mark:420,far:9e3,glow:9e3};function E0(t,e){const o=new Vt;return o.setAttribute("position",new Ct(t.position,3)),o.setAttribute("normal",new Ct(t.normal,4,!0)),o.setAttribute("uv",new Ct(t.uv,2)),ye[t.sheet]&&o.setAttribute("layer",new Ct(t.layer,1)),o.setIndex(new Ct(e??t.index,1)),o.computeBoundingSphere(),o}function V0(t,e,o,s){const{track:n}=t,{position:i,normal:a,uv:r,layer:h,index:c}=e,l=new Map,f=[],d=g=>{const y=i[3*g],x=i[3*g+2],w=t.nearest(y,x);if(w.d>16)return null;let v=w.s,b;for(let k=0;k<2;k++)b=n.sample(v),v+=((y-b.x)*Math.sin(b.heading)-(x-b.z)*Math.cos(b.heading))/Math.max(.6,1-b.curvature*w.lateral);return b=n.sample(v),Math.abs(i[3*g+1]-b.y)>3?null:[(y-b.x)*Math.cos(b.heading)+(x-b.z)*Math.sin(b.heading),v]},u=new Map,p=g=>(u.has(g)||u.set(g,d(g)),u.get(g)),m=(g,y)=>{const x=y?g:-1-g;return l.has(x)||(l.set(x,o.position.length/3),o.position.push(i[3*g],i[3*g+1],i[3*g+2]),o.normal.push(a[4*g]/127,a[4*g+1]/127,a[4*g+2]/127),o.uv.push(...y?u.get(g):[i[3*g]+9e3,i[3*g+2]]),o.pave.push(r[2*g],r[2*g+1],s("a",h[g]))),l.get(x)};for(let g=0;g<c.length;g+=3){const y=[c[g],c[g+1],c[g+2]];if(!I0.has(h[y[0]])){f.push(...y);continue}const x=y.map(p),w=x.every(Boolean)&&Math.max(...x.map(v=>v[1]))-Math.min(...x.map(v=>v[1]))<12;o.index.push(...y.map(v=>m(v,w)))}return f}function q0(t,e){const{survey:o}=t,s=a0(o,e,o);t.ground=s.height,t.nearest=e,t.farFromRoad=()=>!1,o.paved=(n,i)=>[1,2].includes(s.kind(n,i)),o.traffic=(n,i)=>s.kind(n,i)===2,o.lawn=(n,i)=>{const a=s.kind(n,i);return a===Vn||a===qn&&!o.cover},o.green=(n,i)=>[0,Vn,qn].includes(s.kind(n,i))&&o.cover?.(n,i)!==As.water&&!(o.truck&&o1(o.truck,n,i)),(globalThis.document?.createElementNS||t.drawTrack)&&O0(t)}function N0(t){const e={};for(const{sheet:o,layer:s}of t.survey.meshes)if(ye[o]&&(t.track.hills||o==="h"||o==="l")){const n=e[o]??=new Set;for(const i of s)n.add(i)}return Object.fromEntries(Object.entries(e).map(([o,s])=>[o,[...s].sort((n,i)=>n-i)]))}function O0(t){t.climate.street||(t.survey.meshes=t.survey.meshes.filter(a=>a.tier!=="glow"));const e=t.trackLayers=N0(t),o=(a,r)=>e[a]?e[a].indexOf(r):r;if(t.climate.street)b0(t);else{const{arms:a}=wr(t.track,t.survey.route,t.survey.datum);a.length&&Mr(t,a)}k0(t);const s=p0(t);t.trackMaterials=s;const n=t.asphalt=new Map,i=[];for(let a of t.survey.meshes){const r=a.tier==="ground";let h;if(r&&a.sheet==="a"){const f=a.position,d=Math.floor(f[0]/256)+":"+Math.floor(f[2]/256);n.has(d)||n.set(d,{position:[],normal:[],uv:[],pave:[],index:[]});const u=V0(t,a,n.get(d),o);if(!u.length)continue;h=new a.index.constructor(u)}const c=Ve(t)?null:C0(a);if(c){if(i.push(c.out),!c.rest.length)continue;a=cn(a,c.rest)}e[a.sheet]&&(a.layer=a.layer.map(f=>o(a.sheet,f)));const l=Ve(t)?null:B0(a,h??a.index);for(const[f,d]of l?[[cn(a,l.rest),Za[a.tier]],[cn(a,l.thin),D0]]:[[a,Za[a.tier]]]){if(!f.index.length)continue;const u=new et(E0(f,l?f.index:h),s.of(a.sheet,a.tier));u.name="Circunvalar • "+a.tier+" "+a.sheet;const p=a.tier==="glow",m=p||a.tier==="mark"||a.sheet==="pintura";u.castShadow=!m&&(a.tier==="near"||a.tier==="detail"),u.receiveShadow=!p&&a.tier!=="far",m&&(u.renderOrder=1),a.tier!=="detail"&&a.tier!=="mark"&&u.layers.enable(gt),!a.sheet.startsWith("fondo")&&Ka[a.tier]&&(u.userData.visor=Math.min(Ka[a.tier],d)),a.tier==="far"&&!a.sheet.startsWith("fondo")&&(u.userData.distant=1500),t.put(u,d,a.tier!=="detail"&&a.tier!=="mark",a.tier==="near"?500:1/0,a.tier==="near")}}A0(t,i),s1(t),n1(t),a1(t),U0(t),t.survey.meshes=null}function W0(t,e,o){const s=J(16777215,.95);for(const{position:n,normal:i,uv:a,pave:r,index:h}of t.asphalt?.values()??[]){if(!h.length)continue;const c=new Vt,l=n.length/3,f=(u,p,m)=>c.setAttribute(u,new wt(p,m));f("position",n,3),f("normal",i,3),f("uv",a,2),f("pave",r,3),f("color",new Float32Array(l*3).map((u,p)=>[s.r,s.g,s.b][p%3]),3),f("bed",new Float32Array(l*3).map((u,p)=>[0,.43,9][p%3]),3),f("damage",new Float32Array(l*3),3),o&&f("grade",Array.from({length:l*2},(u,p)=>-i[3*(p>>1)+(p&1?2:0)]),2),c.setIndex(h),c.computeBoundingSphere();const d=new et(c,e);d.name="Road surface",d.receiveShadow=!0,d.userData.visor=700,t.put(d,2600,!0)}t.asphalt=null}function G0(t){const{walls:e,datum:o}=t.survey,{course:s,track:n}=t,i=1+t.survey.stageIndex,[a,r,h,c,l,f,d,u]=e,{route:p}=t.survey;for(let m=0;m<a.length;m++){if(u[m]&&u[m]!==i)continue;const g=l[m]/100+2e3-o,y=(f[m]-l[m])/100,x={x:a[m]/100,y:g,z:r[m]/100},w={x:h[m]/100,y:g,z:c[m]/100},v=d[m]===3;p.distance(x.x,x.z)>70||(v?s.post(x,Math.max(.04,w.x),y,"steel"):s.panel(x,w,y,0,0,["concrete","steel","stone",,"wood"][d[m]]))}i1(t)}function $0(t,e,o,s){const{trees:n,route:i,hills:a,cover:r}=t.survey,[h,c,,l,f,d]=n;for(let u=0;u<h.length;u++){const p=h[u]*.1,m=c[u]*.1,g=Math.abs(l[u])*.05,y=d[u]>=64,x=d[u]===127,w=d[u]===126,v=w?4:y?d[u]-64:d[u];if(i.distance(p,m)>(v>31&&!x?42:260)||a&&Ri(a,p,m,t.ground(p,m)+g)||r&&r(p,m)>=As.potato)continue;const b=y?ot(h[u]*7919^c[u]):o,k=v>31?-1:v%16>>2,z=v%4,M=b(),C=k===2,S=x?0:w?12:v>31?M<.5?14:7:C?z<2?0:z<3?1:2:k===3?11:[4,6,12,4][(z+k)%4],_=.6*s(p*.031,m*.037)+.4*b(),P=x?5992784:C?4873541:v>31?_>.6?7307320:5926963:_>.68?7437895:_>.5?5991741:_>.33?4808247:5465930;e({x:p,z:m,surveyed:v<32||x,screen:x,gum:w,r:y?b:null,gone:l[u]<=0},S,g,f[u]*.05*(.9+.2*b()),J(P,.72+.56*b()))}if(r){r1(t,e),t.herd=c1(t);for(const{x:u,y:p,z:m,size:g}of t.herd)t.course.post({x:u,y:p,z:m},.55*g,1.4*g,"tree")}}const Is=6371624,Yt=8613972,Ko=9453869,_o=7624266,Pe=2703175,xe=5321765,qe=6636846,We=8478790,Es=3678489,_s=5856083,ca=2565665,Ge=5058595,la=6906454,Y0=4678247,kr=14802887,X0=[14012335,13356223,13942947,12175300,15261646,12437414];function ns(t,e){const o=(a,r,h)=>new K(e.x+e.cos*a-e.sin*h,e.y+r,e.z+e.sin*a+e.cos*h),s=(a,r,h,c,l,f,d)=>t.box(o(a,r,h),c,l,f,e.heading,d);function n(a,r,h,c,l){t.beam(o(...a),o(...r),h,c,l)}function i(a,r,h,c,l){t.face(o(...a),o(...r),o(...h),c?o(...c):null,l)}return{at:o,box:s,beam:n,face:i}}function zr(t,e,o,s){const{face:n,beam:i,box:a}=e,{a:r,b:h,h:c,rise:l,hip:f}=t,d=o===Yt,u=r+(d?.71:.58),p=-h-.58,m=h+.62+s,g=u-f,y=c+l,x=s*.34,w=[-g,y,x],v=[g,y,x];for(const b of[p,m]){const k=[-u,c,b],z=[u,c,b];n(k,z,v,w,o),i(k,z,.17,d?.33:.15,d?Yt:xe),t.barn||(a(0,c+.025,b+Math.sign(b)*.109,2*u+.15,.086,.128,_s),a(0,c-.097,b-Math.sign(b)*.04,u*2,.056,.073,Es));const M=Math.floor(2*u/.64);for(let C=0;C<M;C++){const S=u*((C+.5)*2/M-1),_=b-Math.sign(b)*.14,P=.53;i([S,c-.11,_],[S,c-.11+P*l/Math.abs(b-x),_-Math.sign(b)*P],.086,.096,Ge)}}for(const b of[-1,1]){const k=[u*b,c,p],z=[u*b,c,m],M=[g*b,y,x];if(n(k,z,M,null,o),i(k,z,.155,.187,xe),i(k,M,d?.19:.126,.112,d?Yt:Ge),i(z,M,d?.19:.126,.112,d?Yt:Ge),f<1.04){const C=x+(t.seed-.5)*.8,S=u-f*.28;a(b*S,c+.74,C,.14,.95,.76,Es),a(b*(S+.08),c+.74,C,.045,.72,.54,1381652);for(const _ of[-.15,0,.15])a(b*(S+.11),c+.74,C+_,.035,.78,.056,We)}}if(a(0,c-.044,(p+m)/2,u*2-.07,.09,m-p-.08,xe),a(0,y+.036,x,2*g+.23,d?.31:.138,d?.42:.204,d?Yt:o),d)for(let b=-Math.floor(g);b<=Math.floor(g);b++)i([b,y+.22,x+.06],[b,y-.55,x-.46],.054,.058,We),i([b,y+.24,x-.06],[b,y-.53,x+.46],.054,.058,We)}function H0(t,e,o){const{box:s}=t;return function(i,a,r,h,c,l=!1){const f=i===0||i===2,d=i===2||i===-1?-1:1,u=(y,x,w,v,b,k,z)=>f?s(a+y,r+x,d*(e.b+w),v,b,k,z):s(d*(e.a+w),r+x,a+y,k,b,v,z),p=h*.5,m=c*.5;u(0,0,.046,h+.18,c+.174,.124,o),u(0,0,.117,h+.03,c+.044,.048,3156512),u(0,0,.143,h-.086,c-.09,.019,Pe);const g=e.kind==="timber"?12561798:kr;for(const y of[-1,1])u(0,y*m,.158,h+.12,.071,.074,g),u(y*p,0,.158,.068,c+.046,.074,g);if(u(0,.145*c,.157,h,.05,.058,g),u(0,0,.169,.054,c,.071,g),h>1.41)for(const y of[-1,1])u(y*p*.49,0,.151,.04,c,.044,g);if(u(0,-m-.079,.138,h+.32,.105,.311,12433056),u(0,m+.12,.108,h+.29,.091,.18,o),!!l)for(const y of[-1,1]){const x=y*(p+.136+h*.163);u(x,0,.069,h*.32,c+.112,.069,o);for(const w of[-m*.69,m*.69])u(x,w,.115,h*.31,.076,.034,4668717),u(x-y*h*.096,w,.143,.149,.04,.027,ca)}}}function K0(t,e,o,s,n){const{box:i,beam:a}=e,r=t.a+.06,h=t.b+s-.06,c=t.h-.076,l=t.kind==="glazed";i(0,n*.5-.225,t.b+s*.5,2*r,n+.45,s+.19,la),i(0,n+.028,t.b+s*.5,2*r+.11,.108,s+.19,We),i(0,c-.113,h,2*r+.32,.202,.187,xe);for(const f of[-1,1]){const d=[.85,r*.57,r-.092];for(const g of d){const y=f*g;i(y,(c+n)*.5,h,.137,c-n,.134,o);for(const x of[.18,.29,c-n-.28])i(y,c-x,h,.212,.099,.206,o);if(!l)for(const x of[-1,1])Math.abs(y+x*.49)>r+.05||a([y,c-.714,h],[y+x*.552,c-.125,h],.085,.102,qe)}const u=r-.86,p=f*(r+.85)*.5;i(p,n+.955,h,u,.092,.146,o),i(p,n+.16,h,u,.093,.127,xe);const m=Math.floor(u/.154);for(let g=0;g<m;g++){const y=f*(.85+u*(g+.5)/m);i(y,n+.557,h,.107,.743,.048,g%7?o:xe),l||i(y,n+.614,h+.014,.137,.157,.046,o)}if(i(r*f,n+.971,t.b+s/2,.132,.122,s,qe),l){const g=c-n-1.08;i(p,n+1+g*.5,h-.089,u,g,.069,Pe);const y=Math.ceil(u/.61);for(let x=1;x<y;x++)i(f*(.85+x*u/y),n+1+g*.5,h-.024,.053,g,.063,o);i(p,c-.63,h-.021,u,.058,.068,kr),i(f*r,n+1+g*.5,t.b+s*.5,.073,g,s,Pe)}}}function Z0(t,e){const{box:o}=e,s=t.h+t.rise+.49,n=t.a*(t.seed>.47?-.47:.38),i=-.82;o(n,s-1.46,i,.6,2.92,.56,10585459),o(n,s-.16,i,.72,.146,.676,7879715),o(n,s+.011,i,.643,.19,.61,8472371),o(n,s+.153,i,.81,.091,.753,3944489),o(n,s+.219,i,.372,.099,.366,2432537),t.chimney=e.at(n,s+.24,i)}function Q0(t,e){const{a:o,b:s,h:n,seed:i,kind:a}=t,{box:r,beam:h}=e,c=a==="timber"||a==="gallery"&&i<.52,l=c?xe:X0[Math.min(5,Math.floor(i*6))],f=c?i<.27?Yt:6249043:a==="dairy"||i<.38?Ko:_o,d=a==="glazed"?Y0:c?We:i>.6?4548181:i>.27?6566697:3690309,u=["glazed","gallery","timber"].includes(a)?1.37:0,p=.41+i*.29;if(r(0,p*.5-.54,0,2*o+.18,p+1.08,2*s+.18,la),r(0,(n+p)/2,0,2*o,n-p,2*s,l),r(0,p+.072,0,2*o+.13,.116,2*s+.13,c?Es:10128762),r(0,n-.16,0,2*o+.18,.135,2*s+.15,c?qe:14275517),c)for(const g of[-1,1])for(const y of[-1,1])for(let x=p+.093,w=0;x<n;x+=.205,w++){const v=(w&1)===1;r(g*o,x,y*s,v?.33:.195,.19,v?.195:.34,w%3?qe:Ge)}zr(t,e,f,u),Z0(t,e);const m=H0(e,t,d);for(const g of[-1,1]){const y=a==="lime"||a==="glazed",x=p+(c?1.38:1.42),w=y?1.36:1.22,v=c?.96:y?1.57:1.23;if(m(0,g*o*.59,x,v,w,!u||a==="gallery"),m(2,g*o*.59,x,v*.91,w,!1),a!=="timber"&&a!=="dairy")for(const k of[-1,1])m(g,k*s*.437,x,v*.84,w,a==="lime");else m(g,0,x,v,w,!0);r(g*(o+.15),(n-.09)/2,s-.18,.098,n-.09,.106,_s),h([g*(o+.15),n-.37,s-.18],[g*(o+.15),n-.03,s+.56],.09,.092,_s),h([g*(o+.15),.198,s-.18],[g*(o+.15),.064,s+.16],.102,.1,_s)}if(r(0,p+1.079,s+.051,1.31,2.23,.126,d),r(0,p+1.038,s+.126,1.04,2.08,.109,Is),r(0,p+1.582,s+.191,.768,.656,.049,Pe),r(0,p+1.582,s+.224,.059,.663,.048,d),r(.364,p+.981,s+.244,.157,.042,.062,ca),u)K0(t,e,d,u,p);else{const g=p+2.32;h([-1.12,g+.33,s],[1.12,g+.33,s],.16,.124,xe),e.face([-1.21,g,s+.96],[1.21,g,s+.96],[1.21,g+.39,s],[-1.21,g+.39,s],f);for(const y of[-1,1])h([y*.92,g-.48,s],[y*.92,g,s+.88],.083,.095,Ge)}for(let g=0;g<3;g++){const y=p*(3-g)/3;r(0,(y-.18)*.5,s+u+.297*g+.192,1.63+g*.13,y+.18,.398,7696225)}}function J0(t,e){const{a:o,b:s,h:n,kind:i}=t,{box:a,beam:r}=e,h=i==="loft",c=h||t.seed<.19,l=t.seed>.48?6570545:xe;a(0,-.52,0,2*o+.13,1.41,2*s+.13,la),a(0,n/2+.065,0,2*o,n-.13,2*s,l),zr(t,e,c?Yt:t.seed>.64?5853257:_o,0);const f=h?.94:1.66,d=n-.32;a(0,d*.5+.115,s+.049,f*2+.24,d,.124,Es);for(const u of[-1,1]){const p=u*f*.5;a(p,d*.5+.119,s+.116,f-.036,d-.13,.094,Is),r([u*.084,.31,s+.2],[u*(f-.12),d-.19,s+.2],.085,.117,We);for(const m of[.44,d-.29])a(p,m,s+.199,f-.09,.129,.054,qe),a(u*f*.81,m,s+.261,f*.43,.049,.048,ca);a(u*(f+.102),n*.5,s+.104,.216,n,.231,xe);for(const m of[-s,-s*.52,0,s*.52,s])a(u*o,n*.5,m,.199,n,.219,qe);if(r([u*(o+.085),.32,-s+.08],[u*(o+.085),n-.17,-.14],.11,.12,Ge),r([u*(o+.085),.32,s-.08],[u*(o+.085),n-.17,.14],.116,.13,Ge),!h){const m=(o+f)*.5;a(u*m,1.83,s+.069,1.16,.736,.094,qe),a(u*m,1.83,s+.135,.98,.568,.064,1513493);for(const g of[-.24,0,.24])a(u*m+g,1.83,s+.198,.047,.571,.093,We);i==="stable"&&(a(u*(o-1.1),1.25,s+.122,1.386,2.32,.142,Is),a(u*(o-1.1),1.36,s+.231,1.44,.119,.119,We),a(u*o,n*.5,s+.05,.24,n,.21,Ge))}}a(0,n-.17,s+.112,f*2+.54,.257,.244,qe)}function t5(t,e){const o=ns(t.details,e);e.barn?J0(e,o):Q0(e,o)}function e5(t,e,o,s,n,i){const{a,b:r,y:h,heading:c}=o,l=ns(e,o),{box:f,face:d,beam:u}=l,p=7828322,m=15131082,g=15261646,y=4668203,x=i===Yt,w=x?.27:.14,v=3.08,b=v+(x?2.16:1.75),k=r+1.72,z=-r-.58,M=.47,C=a+.57;t.buildings.push({x:o.x,z:o.z,r:Math.hypot(a,r)+1.2}),t.course.box({...o,y:h-1.6},2*a,2*r,4.78,c,"concrete"),t.course.box({...l.at(0,0,r+.73),y:h-1.41},a*2+.18,1.53,1.91,c,"stone"),f(0,-.55,0,2*a+.13,1.96,2*r+.163,p),f(0,1.735,0,2*a,2.67,2*r,g),f(0,.52,0,2*a+.031,.203,2*r+.036,n),f(0,-.28,r+.7,2*a+.02,1.32,1.5,11117709),f(0,.39,r+.73,2*a+.23,.113,1.58,m);for(const _ of[z,k])if(d([-C,v,_],[C,v,_],[C,b,M],[-C,b,M],i),f(0,v-.048,_,2*C,w,.178,i),f(0,v-.158,_+.011,2*C+.06,.117,.136,n),x)for(let P=-C+.036;P<C;P+=.089){const D=.16+.096*s();f(P,v-.017,_+.088*Math.sign(_),.076,D,.031,J(12625534,.33+.5*s()))}f(0,b,M,2*C+.13,.158,.246,i),f(a*.46,b-.17,-.37,.54,1.84,.46,g),f(a*.46,b+.72,-.37,.68,.138,.59,7946028),f(a*.46,b+.79,-.37,.46,.057,.36,y);for(const _ of[-1,1]){const P=_*a;d([P,v-.07,z+.4],[P,b,M],[P,v-.07,k-.32],null,g),f(P,v-.079,M,.13,.135,k-z-.65,n);for(const D of[z,k])u([_*C,v-.071,D],[_*C,b+.11,M],.15,.22,n),u([_*(C+.074),v-.094,D],[_*(C+.074),b+.084,M],.046,.043,m);for(let D=-1;D<=1;D++)f(P+_*.027,3.83,M+D*.21,.086,.36-Math.abs(D)*.08,.12,3421743);f(P+_*.042,1.71,0,.104,1.32,.97,n),f(P+_*.109,1.73,0,.062,1.13,.816,Pe),f(P+_*.154,1.73,0,.027,1.17,.054,m),f(P+_*.154,1.952,0,.028,.052,.84,m),f(P+_*.143,1.041,0,.217,.078,1.13,m)}const S=r+1.315;for(let _=-3;_<=3;_++){const P=_*(a-.13)/3;f(P,1.69,S,.117,2.6,.137,n),f(P,.619,S,.175,.42,.189,m),f(P,2.665,S,.169,.38,.172,n);for(const D of[-1,1])Math.abs(_+D)<=3&&u([P,2.424,S],[P+D*.377,2.85,S],.09,.076,n);if(!(_===-1||_===0||_===3))for(let D=1;D<=7;D++){const A=P+D/8*(a-.13)/3;f(A,.797,S,.084,.631,.047,D%2?n:m),f(A,.856,S,.146,.114,.064,n)}}f(0,2.899,S,2*a+.11,.168,.143,n),f(0,2.921,S+.08,2*a+.09,.045,.044,m);for(const _ of[-1,1])f(_*(a-.13)*2/3,1.125,S,.6667*(a-.13),.082,.141,n);f(0,1.457,r+.043,1.152,2.07,.103,n),f(0,1.39,r+.109,.906,1.85,.074,4215890),f(0,1.875,r+.152,.718,.66,.042,Pe);for(const _ of[-1,1])for(const P of[.41,.773]){const D=a*_*P,A=r+.068;f(D,1.698,A,1.171,1.397,.107,n),f(D,1.713,A+.069,1,1.211,.069,Pe),f(D,1.713,A+.115,.062,1.27,.048,m),f(D,1.949,A+.109,1.08,.061,.049,m),f(D,1,A+.013,1.33,.092,.271,m)}for(let _=0;_<3;_++)f(0,.336-.14*_,S+.265+_*.274,1.72+.16*_,.2,.39,p)}function o5(t,e,o,s,n,i){const a=t.details;let r=null;for(let h=-s;h<=s;h++){const c=t.track.sample(e+2.18*h),l=X(c,6.27*o);if(l.y=t.ground(l.x,l.z),r&&h!==0&&h!==1){a.active=t.course.panel(r,l,1.04,52,1240,"wood"),a.box(r.clone().setY(r.y+.446),.125,1.37,.126,c.heading,6574137);for(const f of[.265,.758])a.beam(r.clone().setY(r.y+f),l.clone().setY(l.y+f),.073,.081,6310449);for(let f=0;f<13;f++){const d=r.clone().lerp(l,(f+.51)/13),u=.85+i()*.086;d.y+=u*.5+.055,a.box(d,.051,u,.128,c.heading,J(n,.62+.49*i()))}a.active=null}r=l}}function s5(t,e){const o=ot(2918),s=[[74,1,16,5.25,2.58,3765653,Yt,6],[1742,-1,18,5.96,2.97,4682881,_o,8],[2698,1,20,5.62,2.74,4684146,Ko,6],[2776,-1,14,5.49,2.47,2979488,Yt,8],[2814,-1,18,5.88,2.77,4747888,_o,7],[2853,1,14,5.45,2.53,2647958,Yt,6],[2904,-1,16,5.74,2.71,6322791,Ko,7],[2955,1,17,5.21,2.49,3435922,Yt,7],[2998,1,14,5.65,2.76,5011841,_o,6],[3065,-1,18,5.9,2.69,3695002,Yt,9],[3155,1,16,6.17,2.94,6976096,Ko,6]];for(const[n,i,a,r,h,c,l,f]of s){const d=t.track.sample(n),u=X(d,a*i),p=d.heading+i*Math.PI/2+.24*(o()-.5),{x:m,z:g}=u,y={x:m,z:g,a:r,b:h,heading:p,cos:Math.cos(p),sin:Math.sin(p)},{at:x}=ns(e,{...y,y:0});let w=-1/0;for(const v of[-1,0,1])for(const b of[-1,0,1]){const k=x(v*r,0,b*h);w=Math.max(w,t.ground(k.x,k.z))}y.y=w-.147,e5(t,e,y,o,c,l),o5(t,n,i,f,o()<.54?c:10126420,o)}}function Wn(t){return $(2306,2390,-t)*(1-$(2852,2967,-t))}function n5(t,e,o,s){if(e>-2306||e<-2967||o.d>148)return!1;const n=o.lateral<0,i=$(n?62:9,n?148:41,o.d),a=(n?.843:.684)*Wn(e)*(1-i)*(s>3?1:.73);return .69*W(t*.031,e*.021)+.31*W(e*.105,t*.127)<a}const a5=[[[2545,-62],[2576,-17],[2597,-9],[2638,-7.3],[2664,-8.6],[2676,-24],[2686,-55]],[[2699,36],[2707,12.6],[2734,8.7],[2784,6.6],[2805,9],[2825,32]],[[2757,-71],[2775,-32],[2782,-10],[2815,-7.4],[2856,-7.9],[2877,-11],[2892,-29],[2903,-63]],[[2911,-64],[2924,-23],[2947,-8.4],[2986,-7],[3003,-8.1],[3007,-17],[3031,-52]],[[3046,34],[3054,12],[3074,8.1],[3091,8.6],[3104,17.4],[3118,43]],[[3118,-35],[3128,-18],[3140,-10.7],[3151,-9],[3161,-10],[3178,-22]]];function i5(t){const e=t.details,o=ot(294714),s=[],n=()=>o()<.32?7630178:o()<.52?6577748:6116936;for(const i of a5){let a=null;for(let r=1;r<i.length;r++){const h=([m,g])=>X(t.track.sample(m),g),c=h(i[r-1]),l=h(i[r]),f=Math.max(1,Math.round(c.distanceTo(l)/(2.64+.66*o()))),d=Math.atan2(l.x-c.x,c.z-l.z),u=n(),p=o()<.39;for(let m=r===1?0:1;m<=f;m++){const g=c.clone().lerp(l,m===f?1:(m+.14*(o()-.5))/f);g.x+=.22*(o()-.5),g.z+=.22*(o()-.5),g.y=t.ground(g.x,g.z);const y=1.03+o()*.21,x=g.clone();x.x+=(o()-.5)*.136,x.z+=(o()-.5)*.136,x.y+=y;const w=g.clone();if(w.y-=.22,e.active=a?t.course?.panel(a.q,g,y,22,596):t.course?.post(g,.078,y,"wood",10,358),e.beam(w,x,.128,.136,n()),a){const v=(z,M)=>z.q.clone().lerp(z.tip,M),b=(z,M)=>(z.x+=Math.cos(d)*M,z.z+=Math.sin(d)*M,z),k={q:g,tip:x};for(const z of[.36,.826]){const M=.082*(z>.6?1:-1),C=b(v(a,z),M),S=b(v(k,z),M);e.beam(C.lerp(S,-.028),S.lerp(C,-.04),.048,.119+o()*.037,u)}p&&(m===1||m===f)&&e.beam(b(v(a,.2),.059),b(v(k,.89),.059),.044,.092,u)}e.active=null,a={q:g,tip:x},s.push(g)}}}t.hamlet.rails={posts:s,clear(i,a,r){return a>-2220||a<-3040?!1:s.some(h=>(i-h.x)**2+(a-h.z)**2<r*r+3.46)}}}function r5(t,e,o,s,n,i,a,r){const{pos:h,idx:c,col:l,uv:f}=t,d=h.length,u=Math.cos(i),p=Math.sin(i),m=24,g=o+s-.075,y=J(a()<.59?16770733:16773316,1.08+.41*a());function x(v,b,k,z,M,C){h.push(e.x+u*v-p*k,g+b,e.z+p*v+u*k);const S=z*(.31+.69*Math.min(1,1+b/s+.028));l.push(y.r*S,y.g*S,y.b*S),f.push(M,C)}const w=[[-1,.012,.51],[-1,.42,.71],[-1,.83,.96],[-1,.968,.9],[-.94,1,1.06],[-.66,1,.97],[-.64,.985,.61],[-.615,1,1.02],[.615,1,.99],[.64,.985,.61],[.66,1,.98],[.94,1,1.08],[1,.968,.96],[1,.83,1.02],[1,.42,.81],[1,.012,.48]];for(let v=0;v<w.length;v++){const[b,k,z]=w[v];for(let M=0;M<=m;M++){const C=M%m*rt/m,S=h.length/3,_=s*k*(1+.012*Math.sin(5*C+11*k)+.014*Math.cos(8*C+b)),P=Math.abs(b)===1,D=_*Math.cos(C),A=_*Math.sin(C),T=n*b+Math.sin(11*C+b*7)*.016;if(x(D,A,T,z*(.95+.13*a()),P?M/m*3:T/s,P?k*2:M/m*4),v&&M){const j=S-1-m;c.push(S-1,S,j-1,j-1,S,j)}}}for(let v=0;v<114;v++){const b=rt*a(),k=Math.sin(b),z=Math.cos(b),M=h.length/3,C=(a()*2-1)*n,S=a(),_=a(),P=.032+a()*.099;x(s*z,s*k,C,.95,_,S),x((s+P*.59)*z+k*P,(s+P*.59)*k-z*P,C+a()*.06-.03,1.17,_+.012,S+.135),x(s*z,s*k,C+.021,.86,_+.02,S),c.push(M,M+1,M+2)}Ye(t,r,d,h.length)}function c5(t,e){const o=ot(83712),s=new Map,n=new xt({map:e,vertexColors:!0,bumpMap:e,bumpScale:.0026,side:it});n.onBeforeCompile=r=>{dt(r,t),It(r,t,.31)};const i=t.bales=[];function a(r,h,c){const l=X(r,c*h,0,9*o()-4.5),{x:f,z:d}=l;if(t.nearest(f,d).d<6.55||t.control?.clear(f,d,1.5))return;const u=t.ground(f,d);if(u<t.waterLevel+2.6||Math.hypot(t.ground(f+1,d)-u,t.ground(f,d+1)-u)>.29||i.some(w=>(w.x-f)**2+(w.z-d)**2<12))return;const p=Math.floor(r.s/116);s.has(p)||s.set(p,{pos:[],idx:[],col:[],uv:[]});const m=.688+o()*.145,g=.594+.12*o(),y=1.84+.5*Math.sin(d*.014)+.27*o(),x=t.course?.box({x:f,y:u,z:d},m*2,g*2,m*1.94,y,"bale",163+64*o(),2730);i.push({x:f,y:u,z:d,radius:m,heading:y,id:x?.id}),r5(s.get(p),l,u,m,g,y,o,x)}for(const[r,h,c]of[[85,498,-1],[162,789,1],[506,807,-1],[1340,1513,1],[2243,2413,-1],[2470,2720,1]])for(let l=r;l<=h;l+=17+o()*27){const f=t.track.sample(l);o()<.63&&a(f,c,7.86+7.13*o());for(let d=20+o()*18;d<138;d+=16+o()*25)o()>.16&&a(f,c,d)}for(const r of s.values()){const h=ut(r.pos,r.idx,r.col,r.uv),c=new et(h,n);c.name="Bundled straw",c.castShadow=c.receiveShadow=c.userData.obstacle=!0,c.layers.enable(gt),$e(c,r),t.put(c,462,!1,205)}}const l5=[[61,-24,"gallery",-13,5],[77,-32,"loft",-66],[89,17,"dairy",17,-6],[84,34,"stable",-61],[127,26,"lime",-21,6],[111,37,"loft",12],[121,-19,"timber",18,-3],[176,-25,"church",16,0],[205,-42,"loft",-8],[188,19,"glazed",-11,-7],[210,22,"barn",12],[246,31,"gallery",29,-7],[251,17,"loft",-60],[258,-18,"lime",-7,-3],[276,-25,"barn",31],[318,-30,"stable",-13,2],[333,-44,"timber",-42],[358,63,"loft",-10],[548,-29,"barn",15,-9],[593,65,"loft",-12],[625,22,"timber",-16,-1],[648,29,"stable",22],[668,-18,"glazed",13,8],[692,-33,"barn",-52],[724,25,"dairy",28,8],[740,44,"gallery",-30],[775,-18,"lime",-17,-5],[791,-29,"loft",20],[860,48,"barn",-29],[993,-59,"loft",12],[1094,19,"stable",-22,-5],[1127,32,"timber",1,5],[1166,-27,"gallery",-8,3],[1186,-18,"loft",27],[1226,-19,"dairy",9,-5],[1248,-28,"stable",69],[1342,53,"loft",18],[1534,62,"barn",-7],[1592,26,"timber",23,6],[1616,24,"loft",41],[1672,-19,"gallery",-8,-4],[1690,-30,"barn",-58],[1711,22,"stable",-7,-7],[1723,36,"lime",-30],[1775,17,"glazed",9,1],[1793,24,"loft",64],[1819,-27,"timber",31,-2],[1806,-38,"barn",9],[1855,-20,"lime",-7,1],[1897,27,"dairy",19,7],[1915,40,"stable",-38],[1936,-28,"barn",-10,3],[1945,-44,"gallery",24],[2007,61,"loft",-26],[2100,-31,"timber",-28,8],[2168,56,"stable",-11],[2238,23,"glazed",22,4],[2240,38,"barn",-30],[2281,-17,"dairy",-8,-3],[2296,-33,"loft",11],[2316,26,"timber",-23,-9],[2334,19,"barn",47],[2373,18,"lime",9,3],[2362,37,"stable",-67],[2406,-19,"gallery",18,3],[2428,-27,"loft",-30],[2468,28,"barn",-3,0],[2483,41,"glazed",-53],[2590,-48,"loft",-8]],f5={gallery:[5.58,3.04,3.34,4.27,1.8],glazed:[5.12,3.59,3.67,3.57,2.1],timber:[4.35,2.95,3.09,4.21,.86],lime:[4.94,3.56,3.7,3.43,2.85],dairy:[4.16,3.32,3.28,3.23,.33],stable:[7.42,3.49,3.15,4.49,2.55],barn:[4.9,3.27,3.39,4.52,.62],loft:[3.15,2.21,2.52,3.42,.24],church:[4.45,8.48,5.85,5.42,2.25]},ln=(t,e)=>Math.floor(t/24)*16384+Math.floor(e/24),h5=[];function fa(t,e){return{point:e.entry,heading:t.sample(e.gs).heading+e.side*Math.PI*.5}}function Qa(t,e){const o=e.x-t.x,s=e.z-t.z,n=Math.hypot(o,s);return{x:t.x,z:t.z,u:o/n,v:s/n,span:n}}function fn(t,e,o){const s=e-t.x,n=o-t.z,i=Math.abs(s*t.cos+n*t.sin)-t.a,a=-s*t.sin+n*t.cos,r=Math.abs(a)-t.b;return{distance:Math.max(i,r),side:i,front:a}}function Ja(t,e,o){let s=1/0,n=4;for(const i of t.traces){const a=e-i.x,r=o-i.z,h=a*i.v-r*i.u,c=a*i.u+r*i.v,l=Math.max(0,-c,c-i.span),f=h*h+l*l;f>=s||(s=f,n=h)}return{d:Math.sqrt(s),side:n}}function d5(t,e){const o=new Map,s=t.width/2,n=l5.map(([c,l,f,d,u],p)=>{const m=t.sample(c),g=Math.sign(l),y=X(m,l),x=m.heading+g*Math.PI/2+d*Math.PI/180,w=Math.cos(x),v=Math.sin(x),b=f==="barn"||f==="stable"||f==="loft",k=W(p*13.47,6.53),z=f==="church"?0:k-.5,[M,C,S,_,P]=f5[f].map((q,V)=>q+z*[.91,.54,.34,.68,0][V]),D=e(y.x,y.z),A=u!==void 0,T=c+(u||0),j=t.sample(T),L=f==="church"?4.12:2.79+.41*k,F=X(j,g*(s+L)),R=X(j,g*(s-.17)),U={x:y.x-v*(C+(b?.29:1.04)),z:y.z+w*(C+(b?.29:1.04))},B=A?[Qa(R,F),Qa(F,U)]:[],E={x:y.x,z:y.z,y:D,s:c,d:l,angle:d,heading:x,side:g,cos:w,sin:v,kind:f,barn:b,a:M,b:C,h:S,rise:_,hip:P,seed:k,entry:F,start:R,door:U,gs:T,setback:L,traces:B,present:A},I=Math.hypot(M,C)+9,N=A?R:y;for(let q=Math.min(y.x,N.x)-I;q<Math.max(y.x,N.x)+I+24;q+=24)for(let V=Math.min(y.z,N.z)-I;V<Math.max(y.z,N.z)+I+24;V+=24){const G=ln(q,V);o.has(G)||o.set(G,[]),o.get(G).push(E)}return E}),i=(c,l)=>o.get(ln(c,l))||h5;for(const c of n){if(!c.present||c.barn||c.kind==="church"||c.seed<.56&&c.s!==625)continue;const l=fa(t,c).heading;for(const f of c.seed>.67?[1,-1]:[-1,1]){const d=4.78+.83*c.seed,u=3.24+.92*c.seed,p={x:c.entry.x+f*d*Math.cos(l)+u*Math.sin(l),z:c.entry.z+f*d*Math.sin(l)-u*Math.cos(l),heading:l+c.angle*.006};if(!r(p.x,p.z,1.34)){c.well=p;break}}}function a(c,l,f,d){const u=$(1.59,4.86,d.d-s);if(!u)return f;let p=0,m=0,g=0;for(const y of i(c,l)){const{distance:x}=fn(y,c,l);if(x<=.57)return tt(f,y.y,u);if(x>=6.9)continue;const w=1-$(1.78,6.9,x),v=w/(x-.57)**2;p+=y.y*v,m+=v,g=Math.max(g,w)}return m?tt(f,p/m,u*g):f}function r(c,l,f=0){for(const d of i(c,l))if(d.well&&(c-d.well.x)**2+(l-d.well.z)**2<(1.14+f)**2||fn(d,c,l).distance<1.6+f||d.present&&Ja(d,c,l).d<1.73+f)return!0;return!1}function h(c,l){let f=4,d=0,u=0,p=1;for(const m of i(c,l)){const{side:g,front:y,distance:x}=fn(m,c,l);if(m.well){const M=Math.hypot(c-m.well.x,l-m.well.z);p=Math.min(p,.46+.54*$(.42,1.2,M)),u=Math.max(u,.62*(1-$(.97,2.52,M)))}p=Math.min(p,.44+.56*$(-.32,1.73,x));const w=y-m.b,v=Math.max(g,Math.abs(w-1.42)-1.96),b=(1-$(.22,2.65,v))*(m.barn?.91:.64);if(u=Math.max(u,b),!m.present)continue;const k=Ja(m,c,l),z=1-$(1.29,3.22,k.d);z<=d||(f=at(k.side,-3.9,3.9),d=z)}return[f,d,u,p]}return{sites:n,clear:r,height:a,features:h,near:(c,l)=>o.has(ln(c,l))}}const u5=[6636846,8478790,6177843,6570545],ti=[5979693,6508861,5321765,6570545],p5=6249043,hn=3483420,dn=2565406,po=(t,e)=>new K(t.x,t.y+e,t.z),Eo=[-1,1];function ei(t,e,o,s,n,i){const a=t.details,r=e.distanceTo(o);if(r<.35)return;const h=Math.atan2(o.z-e.z,o.x-e.x),c=(s()-.47)*.081,l=()=>i[Math.floor(s()*4)],f=n===1?1.26:n===2?1.02:1.04;a.active=t.course?.panel(e,o,f,n===1?52:32,n===1?1380:784);const d=po(o,f+.16*s());d.x+=c,a.beam(po(o,-.29),d,.148,.157,l());const u=n===2?[.29,.62,.97]:[.34,f-.144];for(const g of u)a.beam(po(e,g+.07*s()),po(o,g+.07*s()),.082+.034*s(),.116+.025*s(),l());if(n!==1){a.active=null;return}const p=Math.max(2,Math.round(r/.208)),m=r/p-.043;for(let g=0;g<p;g++){const y=(g+.5)/p,x=e.clone().lerp(o,y),w=.5*x.y+.5*t.ground(x.x,x.z),v=f+.063*s()+.071*Math.sin(y*3.14);x.x+=Math.sin(h)*.074,x.z-=Math.cos(h)*.074,x.y=w+v*.5-.041;const b=l();a.box(x,m,v,.061,h,b);const k=new K(Math.cos(h)*m*.5,0,Math.sin(h)*m*.5),z=po(x,v*.5);a.face(z.clone().sub(k),z.clone().add(k),po(z,.078),null,b)}a.active=null}function m5(t,e){if(!globalThis.document?.createElement)return;const o=De(1024,512,(h,c,l)=>{h.fillStyle="#153352",h.fillRect(0,0,c,l),h.lineWidth=2,h.strokeStyle=h.fillStyle="#dee5db",h.textAlign="center",h.font="bold 44px Georgia";for(let f=0;f<e.length;f++){const d=f%8*128,u=(f>>3)*64;h.strokeRect(d+6,u+5,116,54),h.fillText(String(12+f*3+f%5),d+64,u+46)}},!1),s=[],n=[],i=[];for(let h=0;h<e.length;h++){const c=s.length/3;for(const[l,f,d]of[[0,0,0],[1,0,1],[1,1,2],[0,1,3]]){const u=e[h][d];s.push(u.x,u.y,u.z),i.push((h%8+.016+l*.968)/8,1-((h>>3)+.97-f*.94)/8)}n.push(c,c+1,c+2,c,c+2,c+3)}const a=new xt({map:o,side:it});a.onBeforeCompile=h=>dt(h,t,1.3);const r=new et(ut(s,n,null,i),a);r.receiveShadow=!0,t.put(r,125)}function g5(t,e,o){const s=ot(3662+e.s),n=t.details,{gs:i,side:a,kind:r}=e,h=r==="church"||r==="gallery"||r==="lime",c=h||e.seed>.33&&!e.barn,l=e.barn?0:e.seed<.49?-1:1,f=fa(t.track,e),d=f.point,u=f.heading,p=Math.cos(u),m=Math.sin(u),g=t.ground(d.x,d.z),y=(j,L,F=0)=>new K(d.x+p*j-m*F,g+L,d.z+m*j+p*F),x=(j,L,F,R,U,B,E)=>n.box(y(j,L,F),R,U,B,u,E),w=(j,L,F,R,U)=>n.face(y(...j),y(...L),y(...F),y(...R),U),v=e.seed<.42?ti:u5,b=()=>v[Math.floor(s()*4)],k=v[1],z=v[0],M=e.barn?1.91:1.73,C=1.36,S=r==="church"?3.76:h?3.11:c?2.54:1.64,_=h?1.77:e.barn?1.14:1.41;function P(j,L){if(t.course?.post(y(j,0),.143,L,"timber"),x(j,L*.5-.16,0,.24,L+.32,.246,z),x(j,.18,0,.268,.494,.268,hn),x(j,L-.107,0,.318,.132,.308,k),x(j,L+.01,0,.369,.084,.368,z),!!c){for(const F of[.57,1.93])x(j,F,0,.264,.098,.264,k);for(let F=0;F<4;F++){const R=.77+F*.253,U=y(j,R-.117,.124),B=y(j+.077,R,.124),E=y(j,R+.117,.124),I=y(j-.077,R,.124),N=y(j,R,.147);n.face(U,B,N,null,k),n.face(B,E,N,null,z),n.face(E,I,N,null,k),n.face(I,U,N,null,hn)}}}function D(j,L,F){const R=j-F*.5,U=j+F*.5;x(j,L,.003,F-.34,.163,.264,k),x(j,L+.166,.003,F+.11,.124,.297,z);for(const B of Eo)w([R,L+.064,B*.476],[U,L+.064,B*.476],[U,L+.483,0],[R,L+.483,0],p5),x(j,L+.038,B*.47,F+.026,.079,.084,hn);x(j,L+.492,0,F+.187,.083,.086,k);for(const B of Eo){const E=j+B*(F*.5-.31);n.beam(y(E,L-.644),y(E-B*.555,L),.109,.112,z),x(E,L+.445,0,.105,.501,.116,k)}}function A(j,L,F,R,U){const B=Math.cos(F),E=Math.sin(F),I=(V,G,O)=>y(j+L*(V*B+O*E),G,O*B-V*E),N=u-L*F;n.active=t.course?.panel(I(0,0,0),I(R,0,0),U,51,1270);for(const V of[.35,U-.132])n.box(I(R*.5,V,0),R,.124,.114,N,z),n.box(I(.22,V,.086),.48,.06,.062,N,dn);const q=Math.floor(R/(e.barn?.284:.148));for(let V=0;V<q;V++){const G=(V+.5)/q,O=U+.12*Math.sin(G*3.14)+.04*s();n.box(I(R*G,(O+.112)/2,-.048),R/q-.036,O-.112,.093,N,b())}n.beam(I(.04,.31,.06),I(R-.06,U-.14,.06),.068,.108,k),n.box(I(R-.14,.996,.092),.222,.063,.071,N,dn),n.active=null}for(const j of Eo)P(j*M,h||j===l?S:1.67);const T=e.seed<.26||e.barn&&e.seed>.67;for(const j of Eo){const L=T?.87+s()*.65:s()*.024;A(j*(M-.134),-j,L,M-.158,_)}if(h&&D(0,S,M*2+.76),l){const j=Math.min(S,2.38);P(l*(M+C),j),c&&D(l*(M+C/2),j,C+.59),A(l*(M+C-.152),-l,e.seed>.83?.49:0,C-.31,_-.09);const L=l*(M+C);x(L,.98,.18,.375,.272,.211,e.seed<.36?4940888:8469033),x(L,1.13,.185,.411,.042,.239,3553077),x(L,1.047,.29,.269,.032,.019,dn),o.push([y(L-.169,1.29,.14),y(L+.169,1.29,.14),y(L+.169,1.46,.14),y(L-.169,1.46,.14)])}for(const j of Eo){const L=-j*a,F=M+(j===l?C:0),R=y(j*F,0);let B=11.4+5.73*s()+(h?2:0);for(const O of t.hamlet.sites){if(!O.present||O.side!==a)continue;const H=(O.gs-i)*L;H>0&&(B=Math.min(B,H*.493))}const E=Math.max(1,Math.round((B-F)/2.58));let I=R;const N=e.barn?2:e.kind==="glazed"||h?1:0;for(let O=1;O<=E;O++){const H=i+L*(F+(B-F)*O/E),Y=X(t.track.sample(H),a*(t.track.width*.5+e.setback+.09*(s()-.5)));Y.y=t.ground(Y.x,Y.z),ei(t,I,Y,s,N,v),I=Y}const q=2.53+.22*s(),V=t.track.sample(i+B*L),G=t.track.width*.5+e.setback;for(let O=1;O<=2+Math.floor(e.seed*5.7);O++){const H=X(V,a*(G+O*q),0,-L*O*.18);if(t.hamlet.clear(H.x,H.z,.6)||t.nearest(H.x,H.z).d<6.2)break;H.y=t.ground(H.x,H.z),ei(t,I,H,s,2,ti),I=H}}}function x5(t){const e=[];for(const o of t.hamlet.sites)o.present&&g5(t,o,e);e.length&&m5(t,e)}function ha(t){const e=new DataView(t);let o=0;const s=[],n=()=>{const i=e.getUint16(o,!0);return o+=2,i};for(;o<t.byteLength;){const i=n(),a=n(),r=[n(),n(),n()],h=new Float32Array(i*3),c=new Float32Array(i*3),l=new Float32Array(i*3),f=new Float32Array(i*2);for(let u=0;u<i;u++){let p=0;for(let y=0;y<3;y++){h[u*3+y]=e.getInt16(o+2*y,!0)/32767;const x=e.getInt8(o+y+6)*r[y];c[u*3+y]=x,p+=x*x}const m=1/Math.sqrt(p||1),g=.17+.83*e.getUint8(o+9)/255;for(let y=0;y<3;y++)c[u*3+y]*=m,l[u*3+y]=g;o+=10,f[u*2]=n()/65535,f[u*2+1]=n()/65535}const d=new Uint16Array(t,o,a);o+=a*2,s.push({pos:h,norm:c,col:l,uv:f,idx:d,extent:r})}return s}let un;async function v5(){return un||(un=ha(await Xe("/topography/stone.bin","Missing outcrops"))),un}const b5=[["/ground/rock_face_01_diff.webp","/ground/rock_face_01_nor_gl.webp"],["/ground/rock_face_02_diff.webp","/ground/rock_face_02_nor_gl.webp"],["/ground/boulder_01_diff.webp","/ground/boulder_01_nor_gl.webp"],["/ground/rock_moss_set_01_diff.webp","/ground/rock_moss_set_01_nor_gl.webp"],["/ground/mountainside_diff.webp","/ground/mountainside_nor_gl.webp"]];function Po(t,e){const[o,s]=b5[e],n=t.texture(o),i=t.texture(s,!0);n.flipY=i.flipY=!1;const a=new kt({map:n,normalMap:i,vertexColors:!0,normalScale:new mt(.87,.87),roughness:.98-.32*t.climate.wetness,envMapIntensity:.35,side:e<2||e===4?it:Ln});return a.onBeforeCompile=r=>{dt(r,t,.71),It(r,t,.81),r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float lum=dot(diffuseColor.rgb,vec3(.3,.55,.15));
      vec3 cool=vec3(.82,.92,1.02)*lum;
      float moss=smoothstep(.002,.047,diffuseColor.g-diffuseColor.b*1.14);
      diffuseColor.rgb=mix(cool,diffuseColor.rgb,.24+.53*moss);
      diffuseColor.rgb*=.87+clamp(lum*1.35,.03,.52);
    `)},a}function as({pos:t,norm:e,col:o,uv:s,idx:n}){const i=new Vt;return i.setAttribute("position",new Ct(t,3)),i.setAttribute("normal",new Ct(e,3)),i.setAttribute("color",new Ct(o,3)),i.setAttribute("uv",new Ct(s,2)),i.setIndex(new Ct(n,1)),i.computeBoundingSphere(),i}function y5(t,e){const o=new Uint16Array(t.length),s=new Set;let n=0;for(let i=0;i<t.length;i+=3){const a=e[t[i]],r=e[t[i+1]],h=e[t[i+2]],c=Math.min(a,r,h),l=Math.max(a,r,h),f=(c*65536+(a+r+h-c-l))*65536+l;a===r||r===h||a===h||s.has(f)||(s.add(f),o[n++]=t[i],o[n++]=t[i+1],o[n++]=t[i+2])}return o.subarray(0,n)}function w5(t){const{pos:e}=t,o=new Map,s=new Set,n=[];for(let c=0;c<e.length;c+=3){const l=[e[c],e[c+1],e[c+2]].map(f=>Math.round(f*16384)).join(",");o.has(l)||o.set(l,o.size),n.push(o.get(l))}const i=t.idx=y5(t.idx,n);function a(c,l){const f=Math.min(c,l)*65536+Math.max(c,l);s.has(f)?s.delete(f):s.add(f)}for(let c=0;c<i.length;c+=3){const l=n[i[c]],f=n[i[c+1]],d=n[i[c+2]];a(l,f),a(f,d),a(d,l)}const r=new Set;for(const c of s)r.add(Math.floor(c/65536)),r.add(c%65536);const h=n.flatMap((c,l)=>r.has(c)?[l*3]:[]);return n.map((c,l)=>{if(r.has(c))return 1;const f=e[l*3],d=e[l*3+1],u=e[l*3+2];let p=.435**2;for(const m of h)p=Math.min(p,(f-e[m])**2+(d-e[m+1])**2+(u-e[m+2])**2);return 1-$(.011,.435,Math.sqrt(p))})}function M5(t){const{track:e,stones:o,ground:s}=t,n=ot(88245),i=e.width*.5,a=[o[0],o[1],o[9]].map(l=>({...l})),r=a.map(w5),h=[0,1,4].map(l=>Po(t,l)),c=new Map;for(let l=-29;l<e.length+48;l+=2.9+n()*5.6){const f=t.forest?n()<.52?-1:1:-Jo(l),d=W(l*.014,3);if(!(d<.21))for(let u=0;u<(t.forest?2:3);u++){if(n()>[.91,.73,.45][u]*at(d+.38))continue;const p=i+[4.74,11.3,25.9][u]+n()*[2.62,7.3,24][u],m=X(e.sample(l),p*f);if(t.cascade?.clear(m.x,m.z,[4,7,14][u])||t.forest&&(t.plots?.clear(m.x,m.z,4)||t.creek?.clear(m.x,m.z)))continue;const g=t.nearest(m.x,m.z),y=g.d-i-1.6;if(y<1.6)continue;const x=u?3:1.6,w=(s(m.x+x,m.z)-s(m.x-x,m.z))/(2*x),v=(s(m.x,m.z+x)-s(m.x,m.z-x))/(2*x),b=Math.hypot(w,v);if(b<(t.forest?.35:.52))continue;const k=w/b,z=v/b,M=Math.min(y*1.12,[5.8,11,19][u])*(.66+.48*n()),C=.81+n()*.31,S=n(),_=S<.33?0:S<.62?1:2,P=Math.floor(l/71)*a.length+_;c.has(P)||c.set(P,{pos:[],col:[],uv:[],idx:[],type:_});const D=c.get(P),A=D.pos.length/3,T=a[_],j=(n()-.5)*.53,L=.62+.42*n(),F=Math.abs(k*g.dx+z*g.dz)/(g.d||1),R=Math.min(M,y*.885)*(t.forest?.73:1);if(t.control?.clear(m.x,m.z,R+1.15))continue;const U=1/Math.sqrt(1+b*b),B=b*U,E=R*(1.17*U+.5*B);if(Math.sqrt(Math.max(0,1-F**2))*R+E>y+.73)continue;const I=T.extent[1]/T.extent[0],N=T.extent[2]/T.extent[0],q=[.505,.37,.14][_],V=Math.sqrt(1-q*q),G=[.065,.016,-.16][_],O=s(m.x,m.z),H=Math.cos(j),Y=Math.sin(j),Z=t.alpine&&W(m.x*13,m.z*17)>.5,nt=t.alpine?.74+W(m.x*.62,m.z*.76)*.62:1,Q=t.alpine?.44+W(m.x*.327,m.z*.553)*.86:1,ct=t.alpine?(W(m.z*2.7,m.x*4.8)-.5)*.6:0;for(let st=0;st<T.pos.length;st+=3){const vt=T.pos[st],ft=T.pos[st+1],zt=T.pos[st+2],_t=(ft*I*V-zt*N*q)*C*nt,bt=r[_][st/3],yt=1-Math.abs(vt-ct),Jt=R*((zt*N*V+ft*I*q+G)*(Q+yt*ct)-.17*bt),Rt=R*(_t*H+vt*Y),we=R*(vt*H-_t*Y)*(Z?-1:1),St=Rt*U-Jt*B,qt=m.x-z*we+k*St,Bt=m.z+k*we+z*St,He=s(qt,Bt),Qr=.82*(O+Rt*B+Jt*U-He)+.18*Jt*Math.min(1.8,1/U),ma=He+Qr*(1-bt)-bt*R*.062-.05;D.pos.push(qt,ma,Bt);const lo=T.col[st]*L*(.81+.19*ft)*(.97-.44*bt)*(.61+.39*$(0,.33,ma-He));if(t.forest){const Ys=at((W(qt*.63+zt*.87,Bt*.61)-.24)*2.3);D.col.push(lo*(.63-.15*Ys),lo*(.66+.11*Ys),lo*(.58-.36*Ys))}else D.col.push(lo*.98,lo,lo*1.09)}if(D.uv.push(...T.uv),Z)for(let st=0;st<T.idx.length;st+=3)D.idx.push(A+T.idx[st],A+T.idx[st+2],A+T.idx[st+1]);else for(const st of T.idx)D.idx.push(A+st)}}for(const l of c.values()){const f=new et(ut(l.pos,l.idx,l.col,l.uv),h[l.type]);f.castShadow=f.receiveShadow=!0,f.layers.enable(gt),f.name="Rock face",t.course?.stone.addMesh(f.geometry),t.put(f,324,!1,98)}}function k5(t){const{track:e,alpine:o,forest:s,stones:n}=t;if(t.andes)return;(o||s)&&M5(t);const i=ot(3571),a=e.width*.5,r=o?[2,3,7]:[3,4,5,6,7,8],h=Po(t,3),c=r.map(l=>new ce(t,as(n[l]),l===2?Po(t,2):h,l===2?230:103,l===2?95:59,l===2));for(let l=-22;l<e.length+18;l+=.44+i()*(o?1.67:2.2)){const f=e.sample(l),d=o?(i()<.8?-1:1)*Jo(l):i()<.5?-1:1,u=W(l*.051,d*27);if(i()>(.22+u)*(o?1:s?.92:.43))continue;const p=o&&i()<.25,m=a+1.26+(p?1.58+i()*8.1:i()**1.56*5.7);if(e.gallery&&l>e.gallery[0]-2&&l<e.gallery[1]+2&&m<7.3)continue;const g=p?.63+i()**1.7*2.7:(.058+i()**2*.56)*(s?1.31:1),y=X(f,d*m),x=p?t.nearest(y.x,y.z).d:m,w=Math.min(g,(x-a-.91)*.54);if(w<.06)continue;const v=w*(.37+i()*.45),b=t.ground(y.x,y.z),k=J(o?14738914:12239242,.64+i()*.64),z=p?0:Math.floor(i()*(r.length-(o?1:0)))+(o?1:0),M=i()*.54-.27,C=i()*rt,S=i()*.72-.36,_=w*(.73+.56*i()),P=Math.max(.31,w*.57),D=Math.hypot(t.ground(y.x+P,y.z)-b,t.ground(y.x,y.z+P)-b)/P;if(D>1.17)continue;const A=$(.19,1.24,D);if(!c[z].add(y.x,b-(.09+.45*A)*v,y.z,M,C,S,w,v,_,k.multiplyScalar(1-.24*A))||!t.course||v<.078)continue;const j=b-(.09+.45*A)*v,L=j+v-b;t.course.stone.addStone(y.x,j,y.z,w,v,_,C),L>.399&&t.course.post({x:y.x,y:b-.12,z:y.z},.73*Math.min(w,_),.12+L,"rock")}for(const l of c)l.finish()}function z5(t){const e=[],o=[],s=[],n=[],i=ot(1276);for(const d of t.hamlet.sites)if(!(!d.chimney||d.seed<.61))for(let u=0;u<32;u++){const p=e.length/3,m=(u+.5*i())/32,g=i(),y=.73+.54*i();for(const[x,w]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(...d.chimney),o.push(x,w),s.push(m,g,y);n.push(p,p+1,p+2,p,p+2,p+3)}if(!e.length)return;const a=ut(e,n,null,o);a.setAttribute("parcel",new wt(s,3)),a.boundingSphere.radius+=28;const r=128,h=new Uint8Array(r*r);for(let d=0;d<r;d++)for(let u=0;u<r;u++)h[d+u*r]=Math.round(255*(.56*W(d/16,u/16,7)+.33*W(d/8,u/8,15)+.11*W(d/4,u/4,31)));const c=new le(h,r,r,ea);c.wrapS=c.wrapT=Qt,c.magFilter=Et,c.minFilter=fe,c.generateMipmaps=!0,c.needsUpdate=!0;const l=new At({uniforms:{billows:{value:c},wind:{value:t.climate.wind},clock:t.lampUniforms.rainClock},depthWrite:!1,transparent:!0,vertexShader:`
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
    `}),f=new et(a,l);f.renderOrder=2,f.name="Hearths",t.group.add(f)}let pn;async function S5(){return pn||(pn=ha(await Xe("/topography/yard.bin","Missing courtyard objects"))),pn}function Sr(t,e,o){const s=t.ground(e.x,e.z);return ns(t.details,{x:e.x,z:e.z,y:s,heading:o,cos:Math.cos(o),sin:Math.sin(o)})}function _5(t,e,o){const s=Sr(t,e,e.heading),{box:n,face:i,beam:a,at:r}=s,h=5979693,c=8478790,l=2696737;t.course?.box(r(0,-.55,0),1.46,1.21,1.45,e.heading,"stone"),n(0,.08,0,1.24,1.25,1.21,6906454),n(0,.73,0,1.16,.11,1.12,2367772);for(const f of[-1,1]){n(0,.796,f*.538,1.445,.164,.292,c),n(f*.578,.796,0,.293,.165,.79,c),n(f*.735,1.217,0,.143,2.81,.173,h),n(f*.735,1.667,0,.18,.262,.241,l),n(f*.735,2.301,0,.135,.142,1.431,c);for(const d of[-1,1])a([f*.735,1.947,0],[f*.735,2.32,d*.474],.078,.075,h),a([f*.735,2.81,0],[f*.735,2.21,d*.812],.112,.103,h);i([-1.07,2.203,f*.894],[1.07,2.203,f*.894],[1.07,2.88,0],[-1.07,2.88,0],5853257),n(0,2.16,f*.882,2.143,.106,.08,h)}n(0,2.87,0,2.198,.115,.149,c),n(0,1.66,0,1.92,.133,.137,c),n(.946,1.53,0,.064,.34,.052,l),n(1.054,1.389,0,.267,.059,.058,c);for(let f=0;f<7;f++)n(.148-f*.03,1.66,0,.025,.165,.165,10783582);a([-.042,1.66,.08],[-.045,.76,.08],.021,.021,11638895),o(1,r(-.32,.865,.49),e.heading+.23,.92,1.16)}function C5(t){t.lampUniforms&&z5(t);const e=[];if(t.yards){const n=t.texture("/ground/courtyard.webp");n.flipY=!1;const i=new xt({map:n,side:it,alphaTest:.32,vertexColors:!0,alphaToCoverage:!0});i.name="Courtyard objects",i.onBeforeCompile=r=>dt(r,t,1.24);const a={...t,hamlet:null};for(const r of t.yards)e.push(new ce(a,as(r),i,94,83,!0))}function o(n,i,a,r,h=1){const c=t.yards?.[n];if(!c)return;const[l,f,d]=c.extent.map(u=>u*r/2e3);e[n].add(i.x,i.y+f,i.z,0,-a,0,l,f,d,J(16775663,h))}function s(n,i=.026){return n.y=t.ground(n.x,n.z)-i,n}for(const n of t.hamlet.sites){if(n.well&&_5(t,n.well,o),!e.length)continue;const i=ot(n.s*341),{at:a}=ns(t.details,n),r=n.seed>.51?-1:1;if(n.barn){if(n.seed<.69){const f=n.kind==="stable"?n.a*.53:n.a-.82;o(2,s(a(r*f,0,n.b+.68)),i()*rt,.96+.17*i(),1.42),i()>.65&&o(2,s(a(r*f,0,n.b+1.55)),i()*rt,.922,1.14)}(n.kind==="stable"||n.seed>.49)&&o(0,s(a(-r*(n.a+1.16),0,n.b-.78),.056),n.heading+.36*i(),.91+.18*i(),1.67);continue}if(!n.present)continue;const h=fa(t.track,n),c=Sr(t,h.point,h.heading),l=n.kind==="church"?9:n.seed<.54?0:4;for(let f=0;f<l;f++){const u=(f%2?1:-1)*(3.74+Math.floor(f*.5)*.51+.067*i()),p=s(c.at(u,0,.37+.091*i()));t.nearest(p.x,p.z).d>4.78&&o(4,p,rt*i(),2.13+.65*i(),1.52+.71*i())}if(n.kind!=="church"){if(n.kind==="gallery"||n.kind==="glazed"||n.seed<.27){const f=n.kind!=="dairy"&&n.kind!=="lime";for(const d of[-1,1]){const u=s(a(d*1.52,0,n.b+(f?1.86:.693)),.022),p=1.46+.47*i();o(3,u,i()*rt,p,1.25),u.y+=.179*p,o(4,u,i()*rt,1.58*p,2.4)}}i()<.67&&o(1,s(a(n.a+.49,0,n.b+.356)),i()*rt,1.02,1.34)}}for(const n of e)n.finish()}const Gn=[14012335,13356223,13942947,12175300,15261646,12437414],$n=[9323823,7682864,8802618,6249043,8209969];class Yn extends Gs{constructor(e){super(e),this.finishes=new Map;const o=(n,i,a,r,h=null)=>{const c=n==="pane"?new kt({vertexColors:!0,side:it,roughness:.146,metalness:.37,envMapIntensity:.81}):new xt({vertexColors:!0,side:it,map:r,normalMap:h,normalScale:new mt(.77,.77)});c.name=n,c.onBeforeCompile=l=>{dt(l,e,.71),It(l,e,.26),e.forest||(l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
          outgoingLight+=diffuseColor.rgb*vec3(.078,.088,.103);
          #include <opaque_fragment>
        `))};for(const[l,f]of a)this.finishes.set(l,{type:n,scale:i,mat:c,tint:f})};e.forest||(o("plaster",3.1,Gn.map(n=>[n,J(n,1.96)]),e.texture("/ground/white_plaster_02_diff.webp")),o("thatch",2.45,[[Yt,J(16772545,1.77)]],e.texture("/ground/thatch_roof_angled_diff.webp"),e.texture("/ground/thatch_roof_angled_nor_gl.webp",!0)),o("gate",1.98,[[Is,J(15454898,1.38)]],e.texture("/ground/wooden_gate_diff.webp"),e.texture("/ground/wooden_gate_nor_gl.webp",!0)),o("ceramic",3.09,[[Ko,J(16180955,1.1)]],e.texture("/ground/clay_roof_tiles_03_diff.webp"),e.texture("/ground/clay_roof_tiles_03_nor_gl.webp",!0)),o("tile-old",2.47,[[_o,J(16767939,1.56)]],e.texture("/ground/roof_tiles_14_diff.webp")),o("pane",2,[[Pe,J(Pe,.59)]],null)),o("stone",3.05,[6906454,7696225,10585459].map(n=>[n,J(14998988)]),e.texture("/ground/old_stone_wall_diff.webp")),o("tile",2.45,$n.map((n,i)=>[n,J([16773598,13942712,15848372,15192776,16047820][i])]),e.texture("/ground/clay_roof_tiles_diff.webp"),e.texture("/ground/clay_roof_tiles_nor_gl.webp",!0)),o("shingle",2.5,[[5853257,J(16244414)],[3683120,J(13220781)],[6249043,J(16445152)]],e.texture("/ground/roof_slates_02_diff.webp")),o("wood",1.85,[6570545,5321765,6636846,8478790,5979693,6177843,4402468,5912873,6508861,4548181,6566697,7630178,6577748,6116936].map(n=>[n,J(n,5.9).lerp(J(15194310),.42)]),e.texture("/ground/weathered_brown_planks_diff.webp"),e.texture("/ground/weathered_brown_planks_nor_gl.webp",!0))}face(e,o,s,n,i){const a=this.finishes.get(i);if(!a)return this.w.details.face(e,o,s,n,i,this.active);const r=a.type+":"+Math.floor(e.x/360)+":"+Math.floor(e.z/360);this.buckets.has(r)||this.buckets.set(r,{pos:[],col:[],idx:[],uv:[],mat:a.mat});const h=this.buckets.get(r),{pos:c,col:l,idx:f,uv:d}=h,u=c.length,p=o.clone().sub(e).cross(s.clone().sub(e)).normalize(),m=new K(p.z,0,-p.x).normalize();m.lengthSq()||m.set(1,0,0);const g=p.cross(m);g.y<0&&g.negate();const y=Math.sin(e.z*.58+e.x*.7),x=(v,b)=>{const k=v.clone().sub(e),z=b*(.93+.07*y);c.push(v.x,v.y,v.z),d.push(k.dot(m)/a.scale+y,k.dot(g)/a.scale),l.push(a.tint.r*z,a.tint.g*z,a.tint.b*z)};let w=c.length/3;if(n&&o.y-e.y>2.5&&(a.type==="plaster"||a.type==="wood"))for(const[v,b]of[[0,.5],[.13,1],[.8,1],[.94,.72],[1,.36]])x(e.clone().lerp(o,v),b),x(n.clone().lerp(s,v),b),v<1&&f.push(w,w+2,w+3,w,w+3,w+1),w+=2;else{const v=a.type==="wood"||a.type==="stone"?.61:.91;x(e,v),x(o,o.y>e.y?1:v),x(s,1),f.push(w,w+1,w+2),n&&(x(n,n.y>e.y?1:v),f.push(w,w+2,w+3))}this.active&&Ye(h,this.active,u,c.length)}finish(){for(const e of this.buckets.values()){const o=new et(ut(e.pos,e.idx,e.col,e.uv),e.mat);$e(o,e),o.layers.enable(gt),o.name="Building • "+e.mat.name,o.castShadow=o.receiveShadow=!0,this.w.put(o,this.w.forest?this.w.range:955)}this.buckets.clear()}}function _r(t,e,o){const s=t.details,n=Math.cos(o),i=Math.sin(o),a=(c,l,f)=>new K(e.x+n*c-i*f,e.y+l,e.z+i*c+n*f),r=(c,l,f,d,u,p,m)=>s.box(a(c,l,f),d,u,p,o,m);function h(c,l,f,d,u,p=0){const m=l*.5,g=f*.5,y=a(0,c+d,-g+p),x=a(0,c+d,g-p);for(const w of[-1,1]){const v=a(w*m,c,g),b=a(w*m,c,-g);s.face(v,b,y,x,u),s.beam(v,b,.16,.17,3679257),s.beam(v,x,.15,.13,4861217),s.beam(b,y,.15,.13,4861217),s.face(a(-m,c,w*g),a(m,c,w*g),w>0?x:y,null,p===0?5912873:u)}s.beam(y,x,.15,.16,u)}return{at:a,box:r,roof:h}}function P5(t,e,o){const s=t.rand,{box:n,roof:i,at:a}=_r(t,e,e.heading),r=o?6570545:t.forest?8478790:Gn[Math.floor(s()*Gn.length)],h=o?5853257:t.forest?3683120:$n[Math.floor(s()*$n.length)],c=3.1+s()*1.4,l=3.24+s()*2.2,f=(o?3.7:3.26)+s()*.8;if(t.course?.box(a(0,-2.48,0),2*c+.13,2*l+.13,f+2.48,e.heading,"timber"),n(0,-.96,0,2*c+.13,3.04,2*l+.13,6906454),n(0,f/2+.24,0,2*c,f-.48,2*l,r),i(f,2*c+1.22,2*l+1.34,c*(.76+s()*.32),h,o?.28:s()>.4?.08:2.41),o){for(let y=0;y<2;y++){const x=y?1:-1;n(x*.97,1.79,l+.055,1.89,2.88,.124,5321765),t.details.beam(a(x*.12,.58,l+.14),a(x*1.76,3.1,l+.14),.106,.094,8411707)}for(const y of[-1,1]){n(y*2.02,1.8,l+.085,.19,3.38,.22,4402468);for(const x of[.78,2.95])n(y*1.61,x,l+.19,.68,.069,.032,2631200);for(const x of[-l,-l*.45,0,l*.45,l])n(y*c,f*.5,x,.21,f,.18,5321765)}n(0,3.42,l+.08,4.52,.25,.23,4402468);return}n(-c*.57,f+1.43,-l*.48,.6,3.85,.56,10585459),n(-c*.57,f+3.36,-l*.48,.74,.18,.68,6568226),n(0,1.51,l+.06,1.17,2.15,.16,4402468),n(0,1.98,l+.16,.77,.66,.05,4149588);const d=s()>.45?4548181:6566697,u=t.forest||c>3.64,p=u?c+.41:1.04,m=u?1.79:1.05,g=t.details;g.face(a(-p,2.8,l+m),a(p,2.8,l+m),a(p,3.24,l-.02),a(-p,3.24,l-.02),h),n(0,2.76,l+m,p*2+.04,.155,.135,5321765),n(0,2.78,l+m+.082,p*2+.1,.079,.065,3619897),u&&n(0,.01,l+.78,2*c+.11,.72,1.57,6906454),n(0,f-.19,0,2*c+.12,.11,2*l+.1,14604231),n(0,.61,0,2*c+.15,.125,2*l+.16,10195325);for(const y of[-1,1]){const x=y*(p-.36);if(g.beam(a(x,3.17,l),a(x,2.71,l+m),.102,.1,5321765),u){for(const v of[x,y*.94])n(v,1.55,l+m-.32,.145,2.46,.145,6636846),n(v,2.57,l+m-.32,.23,.165,.22,6636846);n((x+y*.94)/2,1.17,l+m-.32,Math.abs(x)-.94,.118,.145,5321765);for(let v=1;v<11;v++)n(y*(.94+(Math.abs(x)-.94)*v/11),.75,l+m-.32,.107,.82,.057,6636846)}else g.beam(a(x,2.29,l),a(x,2.83,l+m*.8),.095,.095,5321765);const w=y*c*.63;n(w,1.99,l+.05,1.43,1.56,.12,14802120),n(w,1.99,l+.13,1.26,1.39,.06,3229259),n(w,1.99,l+.18,.088,1.42,.041,15327698),n(w,2.22,l+.18,1.28,.074,.04,15327698),n(w,1.18,l+.13,1.68,.125,.31,13287851),n(w,2.83,l+.1,1.6,.09,.21,14802120);for(const v of[-1,1]){n(w+.98*v,2,l+.072,.49,1.55,.09,d);for(const b of[1.43,2.51])n(w+.98*v,b,l+.136,.48,.074,.04,3879977)}n(y*(c+.11),f/2,l-.18,.096,f,.096,5526608),n(y*(c+.62),f,l*.015,.118,.125,2*l+1.36,4473921);for(let v=-1;v<2;v++)n(y*(c+.06),2,v*l*.62,.13,1.49,1.27,14604231),n(y*(c+.14),2,v*l*.62,.068,1.28,1.13,2965313),n(y*(c+.18),2,v*l*.62,.045,1.31,.087,14209206),n(y*(c+.18),2.22,v*l*.62,.045,.066,1.14,14209206),n(y*(c+.14),1.22,v*l*.62,.3,.11,1.46,11182477)}n(0,.35,l+.47,1.8,.24,.92,9734008),n(0,.18,l+(u?1.72:.8),2,.19,.99,9405047)}function A5(t,e){const{box:o,roof:s,at:n}=_r(t,e,e.heading),i=t.details,a=5979693,r=3683120;o(0,-.78,0,8.52,3.54,16.3,7696225),o(0,3.45,0,8.24,5.25,16,a);for(let c=0;c<8;c++)o(0,1.1+c*.59,0,8.36,.1,16.09,4139552);s(5.85,10.8,18,5.42,r,2.25);for(const c of[-1,1])for(let l=0;l<5;l++){const f=c*4.29,d=-6.38+l*3;o(f,3.56,d,.11,2.28,1.16,11241316),o(f+c*.09,3.56,d,.12,2.06,1,2238244),o(f+c*.16,3.56,d,.064,2.08,.08,11572329),o(f+c*.16,3.94,d,.064,.08,1.02,11572329)}o(0,6.17,6.2,4.4,11.9,4.4,6177843),o(0,12.25,6.2,5.74,.3,5.74,3547420),o(0,12.02,6.2,5.21,.17,5.21,6636846),o(0,13.07,6.2,4.95,.11,4.95,8478790),o(0,14.48,6.2,5.51,.22,5.51,6636846),o(0,2.52,8.48,2.17,3.32,.19,4402468),o(0,4.39,8.55,2.74,.23,.27,8478790);for(const c of[-1,1]){o(c*1.17,2.52,8.55,.19,3.61,.27,8478790);for(let l=-6;l<=6;l++)o(c*2.39,12.74,6.2+l*.36,.08,.72,.08,6636846),o(l*.36,12.74,6.2+c*2.39,.08,.72,.08,6636846)}o(0,13.43,6.2,4.1,2.18,4.13,2236184);for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++)o(2.28*c,13.46,6.2+l*2.28,.19,2.31,.19,10846810);const h=(c,l,f,d,u)=>{const p=n(c,l+u,f);for(let m=0;m<8;m++){const g=m*rt/8,y=g+rt/8;i.face(n(c+Math.cos(g)*d,l,f+Math.sin(g)*d),n(c+Math.cos(y)*d,l,f+Math.sin(y)*d),p,null,r)}};h(0,14.55,6.2,4.66,2.22),h(0,15.2,6.2,2.47,11.8);for(const c of[-1,1])for(const l of[-1,1])h(c*2.17,15.04,6.2+l*2.17,.73,3.38);o(0,27.42,6.2,.13,1.83,.13,12560501),o(0,27.78,6.2,1.34,.13,.13,12560501)}function D5(t,e,o,s){const n=t.details,i=t.track,a=s*(i.width/2+2.85);let r;for(let h=e;h<=o;h+=2.92){const c=i.sample(h),l=X(c,a);l.y=t.ground(l.x,l.z);const f=1.04+t.rand()*.23;if(n.active=r?t.course?.panel(r,l,f):t.course?.post(l,.083,f,"wood",12,330),n.box([l.x,l.y+.46,l.z],.146,f+.28,.143,c.heading,6636846),r){if(o-e<20&&Math.sin(e*.351)>-.45)for(let d=1;d<13;d++){const u=r.clone().lerp(l,d/13);u.y+=.46,u.x-=s*Math.cos(c.heading)*.075,u.z-=s*Math.sin(c.heading)*.075,n.box(u,.059,1.11+.046*Math.sin(h+d*23),.156,c.heading,6636846)}for(const d of[.45,.9]){const u=new K(0,d,0);n.beam(r.clone().add(u),l.clone().add(u),.066,.136,8478790)}}n.active=null,r=l}}function Cs(t,e,o,s){const n=t.details;let i;for(let a=e;a<o;a+=38){if(t.hamlet)for(let f=0;f<5;f++){const d=X(t.track.sample(a),s*7.04);if(!t.hamlet.clear(d.x,d.z,1.25))break;a+=1.75}const r=t.track.sample(a),h=X(r,s*7.04);h.y=t.ground(h.x,h.z);const c=7.1+t.rand()*.4;t.course?.post(h,.132,c,"timber"),n.box([h.x,h.y+c*.5-.3,h.z],.225,c+.74,.212,r.heading,6508861),n.box([h.x,h.y+c-.48,h.z],2.42,.15,.14,r.heading,5654847);const l=[];for(const f of[-1,0,1]){const d=X({...r,...h,bank:0},f,c-(f?.28:0));if(n.box(d,.175,.28,.138,r.heading,6651255),l.push(d),!i)continue;const u=i[f+1],p=[u];for(let m=1;m<=12;m++){const g=u.clone().lerp(d,m/12);g.y-=Math.sin(m/12*Math.PI)*.82,p.push(g)}t.cables.run(p,.021)}i=l}}function Cr(t){const o=new Uint8Array(262144);for(let n=0;n<o.length;n+=4)o.set([108,77,46,255],n);for(let n=0;n<10600;n++){const i=t()*256,a=t()*256,r=.57*Math.sin(rt*(3*i+2*a)/256)+.4*Math.cos(rt*5*i/256),h=8+t()*41,c=r+(t()-.5)*(n>8700?3.7:1.04),l=Math.sin(c),f=Math.cos(c),d=t()-.5,u=91+t()*154,p=u,m=u*.81+t()*12-5,g=u*.56+t()*17-9;for(let y=0;y<h;y++){const x=y/h,w=Math.floor(i+(l+d*x)*y)&255,b=((Math.floor(a+f*y)&255)*256+w)*4,k=.42+.47*Math.sin(x*Math.PI);o[b]+=(p-o[b])*k,o[b+1]+=(m-o[b+1])*k,o[b+2]+=(g-o[b+2])*k}}const s=new le(o,256,256);return s.colorSpace=Zt,s.wrapS=s.wrapT=Qt,s.magFilter=Et,s.minFilter=fe,s.generateMipmaps=!0,s.needsUpdate=!0,s}function T5(t){const e=ot(391),o=Cr(e),s=[[1.24,-.45],[1.63,.18],[1.72,.45],[1.61,.62],[1.75,.7],[1.69,1.02],[1.57,1.28],[1.65,1.32],[1.46,1.68],[1.32,1.97],[1.38,2.01],[1.23,2.26],[1,2.63],[.87,2.86],[.92,2.91],[.67,3.17],[.4,3.48],[.2,3.67],[0,3.73]],n=[],i=[],a=[],r=[],h=32;for(let f=0;f<s.length;f++){const[d,u]=s[f];for(let p=0;p<=h;p++){const m=rt*(p%h)/h,g=.042*Math.sin(5*m+u)+.029*Math.cos(11*m-u*2)+.031*Math.sin(17*m+5*u),y=d*(1+g),x=u+d*(.047*Math.sin(3*m+1.6*u)+.024*Math.sin(9*m-u)),w=(.85+g*1.6)*(f<2?.36:f===2?.71:[3,6,9,13].includes(f)?.64:1),v=n.length/3;if(n.push(Math.sin(m)*y+.094*Math.sin(u*1.7),x,Math.cos(m)*y*.94),a.push(w,w,w*(f<4?.81:1)),r.push(p/h*5,x*.77),p<h&&f<s.length-1){const b=v+h+1;i.push(v,v+1,b,b,v+1,b+1)}}}for(let f=0;f<450;f++){const d=[2,4,5,7,8,10,11,14,15][Math.floor(e()*9)],u=rt*e(),p=Math.sin(u),m=Math.cos(u),[g,y]=s[d],x=n.length/3,w=g*(1+.042*Math.sin(5*u+y)+.029*Math.cos(11*u-y*2)+.031*Math.sin(17*u+5*y)),v=y+g*(.047*Math.sin(3*u+1.6*y)+.024*Math.sin(9*u-y)),b=.013+.061*e(),k=.08+e()*.26,z=e(),M=e(),C=(e()-.5)*.24;for(const[S,_,P,D]of[[-b,-.066,.07,.63],[C,.19,-k,1.1],[b,-.066,.07,.73]])n.push(p*(w+_)+m*S+.094*Math.sin(y*1.7),v+P,m*(w+_)*.94-p*S),r.push(z+S,M+P),a.push(D,D,D);i.push(x,x+1,x+2)}const c=ut(n,i,a,r),l=new xt({map:o,bumpMap:o,bumpScale:.004,vertexColors:!0,side:it});return new ce(t,c,l,340,155,!0)}function j5(t){const{track:e,rand:o,details:s}=t,n=T5(t);for(let i=25;i<e.length;i+=11+o()*30){const a=e.sample(i),r=X(a,(o()>.5?-1:1)*(14+o()*66));if(t.nearest(r.x,r.z).d<9||t.hamlet?.clear(r.x,r.z,2.4)||t.buildings.some(u=>(r.x-u.x)**2+(r.z-u.z)**2<u.r*u.r))continue;const h=t.ground(r.x,r.z),c=.7+o()*.62,l=c*(1+.14*Math.sin(r.x)),f=o()*rt,d=J(16774879,.84+.34*o());t.hamlet?.rails.clear(r.x,r.z,2.4*c)||(n.add(r.x,h-.17,r.z,0,f,0,l,c,l,d),s.box([r.x,h+2.37*c,r.z],.096,4.79*c,.096,0,6570020))}n.finish()}function F5(t){for(const e of t.hamlet.sites)t.buildings.push({x:e.x,z:e.z,r:Math.hypot(e.a,e.b)+.91}),t.course?.box({...e,y:e.y-2.2},2*e.a,2*e.b,6,e.heading,e.barn?"timber":"concrete"),e.kind==="church"?A5(t,e):t5(t,e);x5(t),C5(t);for(const[e,o,s]of[[26,378,1],[522,936,-1],[1053,1284,-1],[1553,1796,1],[1796,2067,1],[2209,2542,-1]])Cs(t,e,o,s);for(const[e,o,s]of[[377,438,-1],[918,980,-1],[1418,1521,1],[2038,2086,-1]])D5(t,e,o,s);i5(t),j5(t)}function L5(t){const e=new Yn(t),o={...t,details:e};for(const s of t.plots.sites){if(s.kind!=="cabin")continue;const n={...s,heading:s.heading+Math.sign(s.side)*Math.PI*.5};t.buildings.push({x:s.x,z:s.z,r:7}),P5(o,n,s.s===117||s.s===2090)}e.finish()}function R5(t){if(t.buildings=[],t.andes){t.survey&&G0(t);return}if(t.steppe){Cs(t,-122,712,-1),Cs(t,861,1503,1),Cs(t,2504,3549,1),c5(t,Cr(ot(472)));const e=new Yn(t);s5(t,e),e.finish()}else if(t.forest)L5(t);else if(t.hamlet){const e=new Yn(t);F5({...t,details:e}),e.finish()}}function B5(t){const{track:e,details:o}=t,[s,n]=e.gallery,i=ot(7429),a=[],r=[],h=[],c=[],l=(C,S,_)=>X(e.sample(C),S,_),f=C=>5.26+C*.062,d=Math.round((n-s)/6),u=(n-s)/d,p=(C,S,_,P,D,A,T)=>o.box(l(C,S,_),P,D,A,e.sample(C).heading,T),m=(C,S,_,P,D)=>o.beam(l(...C),l(...S),_,P,D),g=(C,S,_,P,D=1,A=[.99,1.04,1.11])=>{const T=l(...C),j=l(...S),L=l(..._),F=l(...P),R=a.length/3,U=.215+i()*.054,B=j.distanceTo(T)*U,E=F.distanceTo(T)*U,I=i(),N=i();for(const[q,V]of[T,j,L,F].entries()){const G=(typeof D=="number"?D:D[q])*(.91+.14*i());h.push(G*A[0],G*A[1],G*A[2]),a.push(V.x,V.y,V.z)}c.push(I,N,I+B,N,I+B,N+E,I,N+E),r.push(R,R+1,R+2,R,R+2,R+3)},y=(C,S,_,P,D=!0)=>{const A=_.map(j=>[C,...j]),T=_.map(j=>[S,...j]);for(let j=0;j<_.length;j++){const L=(j+1)%_.length;g(A[j],T[j],T[L],A[L],P[j])}D&&(g(...A,.79),g(...T,.75))},x=5986128,w=3946804,v=10773293;for(let C=0;C<d;C++){const S=s+C*u,_=S+u,P=C===0||C===d-1,D=(S+_)*.5;t.course?.box(l(D,5.775,-1),1.35,u+.02,6.6,e.sample(D).heading,"concrete"),y(S,_,[[-6.33,f(-6.33)],[7.38,f(7.38)],[7.38,f(7.38)+.57],[-6.33,f(-6.33)+.57]],[[.55,.55,.084,.084],.74,.94,.71],P),y(S,_,[[-6.34,5.34],[-6.09,5.34],[-6.09,5.65],[-6.34,5.65]],[.44,.73,1.2,.82],P);const A=[S,S+.47,(S+_)*.5,_-.47,_],T=5.1,j=[-.58,.19,.64,2.1,4.35,f(T)],L=[.087,.23,.46,.51,.29,.098];for(let F=0;F<4;F++)for(let R=0;R<5;R++){const U=(B,E)=>L[E]*(.42+$(0,1.87,Math.min(A[B]-S,_-A[B]))*.7)*(1+1.23*(1-$(0,6,Math.min(A[B]-s,n-A[B]))));g([A[F+1],T,j[R]],[A[F],T,j[R]],[A[F],T,j[R+1]],[A[F+1],T,j[R+1]],[U(F+1,R),U(F,R),U(F,R+1),U(F+1,R+1)],R===1?[.95,1.04,.87]:void 0)}g([S,6.45,-1],[_,6.45,-1],[_,6.45,f(6.45)],[S,6.45,f(6.45)],.79),y(S,_,[[4.68,-.3],[5.16,-.3],[5.16,.135],[4.68,.125]],[.2,.2,.43,.32],P),y(S,_,[[-5.98,-1.62],[-5.29,-1.62],[-5.29,.19],[-5.98,.19]],[.2,.48,.73,.68],P),m([S,4.635,.008],[_,4.635,.008],.094,.035,2170394),m([S,5.097,.58],[_,5.097,.58],.012,.025,2368290);for(const F of[2.83,2.95])m([S,5.01,F],[_,5.01,F],.072,.075,i()<.36?4797226:x);p(S+3,5.024,2.893,.157,.29,.062,w);for(let F=0;F<6;F++){const R=S+i()*u,U=i()*2.49+.43,B=.017+i()*.088;g([R,5.094,U],[R+B,5.094,U],[R+.71*B,5.094,4.85],[R-.029,5.094,4.85],[.42,.4,.14,.12],[1.09,.92,.79])}p(S+1.46,-6.41,5.44,.47,.12,.19,x),m([S,-6.19,6.13],[_,-6.19,6.13],.044,.053,x),m([S,-6.19,5.84],[_,-6.19,5.84],.033,.036,x),p(S+3,-6.19,5.86,.049,.65,.051,w),C%3===1&&(p(S+3,4.993,2.55,.19,.34,.45,4671812),p(S+3,4.884,2.55,.043,.29,.39,7828838),p(S+3,4.864,2.55,.027,.093,.13,v))}for(let C=0;C<=d;C++){const S=s+C*u,_=C===0||C===d,P=_?.48:.272;if(t.course?.box(l(S,-5.61,-1.56),.66,P*2,6.1,e.sample(S).heading,"concrete"),y(S-P,S+P,[[-5.95,-1.56],[-5.3,-1.56],[-5.23,4.55],[-6.04,4.55]],[.3,[.22,.22,.52,.52],.22,.76]),y(S-P,S+P,[[-6.035,3.54],[-5.23,3.54],[-4.07,4.63],[-6.17,4.63]],[.19,.33,.31,.66]),y(S-P,S+P,[[4.09,5.14],[5.115,3.82],[5.115,5.56],[4.09,5.56]],[.16,.16,.17,.19]),y(S-P,S+P,[[-6.2,f(-6.2)-.43],[5.23,f(5.23)-.43],[5.23,f(5.23)+.01],[-6.2,f(-6.2)+.01]],[[.53,.53,.094,.094],.15,.42,.71]),p(S,-6.19,5.89,.063,.63,.055,w),p(S,5.083,1.486,.033,2.5,.053,2959653),p(S,5.006,2.86,.173,.35,.095,x),p(S,5.036,1.09,.127,.34,.162,2630945),p(S-.089,5.036,1.09,.087,.19,.032,13773067),!_)continue;const D=C===0?-1:1,A=S+P*D,T=A+D*6.4;g([T,7.93,-1.2],[A,6.11,-1.2],[A,6.11,f(6.11)],[T,7.93,1.27],.78),g([A,5.1,-1.2],[S,5.1,-1.2],[S,5.1,f(5.1)],[A,5.1,f(5.1)],.54),g([A,6.11,f(6.11)],[A,7.01,f(7.01)],[T,8.85,1.27],[T,7.93,1.27],.91),g([A,5.1,-1.2],[A,7.01,-1.2],[A,7.01,f(7.01)],[A,5.1,f(5.1)],.66),g([A,5.1,f(5.1)],[A,7.01,f(7.01)],[S,7.01,f(7.01)],[S,5.1,f(5.1)],.84),g([A,7.01,-1.2],[T,8.85,-1.2],[T,8.85,1.27],[A,7.01,f(7.01)],.8),g([S,6.45,-1.2],[A,7.01,-1.2],[A,7.01,f(7.01)],[S,6.45,f(6.45)],.8);for(const j of[-1,1]){const L=j*5.586,F=A+D*.083;p(F,L,1.85,.56,2.1,.056,1579545);for(let R=0;R<4;R++){const U=.85+R*.48,B=(E,I)=>l(F+D*.034,L+j*E,I);o.face(B(-.255,U),B(.255,U+.324),B(.255,U+.538),B(-.255,U+.215),R%2?14801596:14274479)}for(const R of[.873,2.838])p(F+.036*D,L,R,.041,.041,.021,x)}}const b=t.texture("/ground/concrete_layers_diff.webp"),k=t.texture("/ground/concrete_layers_nor_gl.webp",!0),z=new kt({map:b,normalMap:k,vertexColors:!0,normalScale:new mt(.97,.97),roughness:.82,envMapIntensity:.35,side:it});z.onBeforeCompile=C=>dt(C,t,1.5);const M=new et(ut(a,r,h,c),z);M.name="DN7C • Avalanche gallery",M.castShadow=M.receiveShadow=!0,M.layers.enable(gt),t.put(M,685)}function Pr(t){const e=[],o=[],s=[],n=[],i=Array.from({length:10},()=>new Gt),a={value:0},r=new Gt,h=new Gt,c=new K;t.disturbStream=(m,g)=>{if(a.value=0,h.w=0,m?.waterLoad){const{x,z:w}=m.location,v=t.creek.nearest(x,w);if(v){c.set(0,0,-1).applyQuaternion(m.rotation);const b=Math.max(.2,Math.hypot(c.x,c.z));r.set(x,w,c.x/b,c.z/b),h.set(v.flowX,v.flowZ,b,at(m.waterLoad*5))}}const y=m?.splashes;if(y)for(let x=y.length-1;x>=0&&a.value<i.length;x--){const w=y[x],v=g-w.at;v<0||v>2.32||i[a.value++].set(w.x+v*w.flowX*.78,w.z+v*w.flowZ*.78,v,w.strength)}};const l=t.creek.rows,f=l.map(()=>[]);t.stones&&U5(t,l,f);const d=new kt({roughness:.23,metalness:.025,side:it,vertexColors:!0,envMapIntensity:.46});d.onBeforeCompile=m=>{dt(m,t,.29),It(m,t,.71),m.uniforms.spills={value:i},m.uniforms.obstacle={value:r},m.uniforms.channel={value:h},m.uniforms.spillCount=a,m.uniforms.riverField={value:ro(t)},Object.assign(m.uniforms,t.shallows?.uniforms||{roadReflection:{value:null},roadMatrix:{value:new Mt},reflectionStrength:{value:0}});const g=`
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
      `)},d.defines={USE_UV:1};const u=24,p=t.gorge?174:l.length;for(let m=0;m<l.length;m++){const g=l[m];for(let y=0;y<=u;y++){const x=(y/u*2-1)*(g.radius+.89),w=g.x+g.dx*x,v=g.z+g.dz*x,b=W(w*1.63,v*1.37);let k=at((W(w*.51,v*.57)-.57)*2.4)*.26,z=0;for(const{offset:C,length:S,w:_}of f[m]){const P=(g.length-S)/_,A=at((4.1-P)*.227)*at(P+1.6)*at(1-Math.abs(x-C)/(_*(1.46+.15*P)));k+=A*(.9+.3*b),z+=A*(.13-.046*P)}k=at(k);const M=g.y+(b-.5)*(.047+.097*k+.49*g.steep)+z;if(e.push(w,M,v),o.push(Math.max(0,M-t.ground(w,v)),g.steep,k),n.push(x,g.length),m&&y){const C=e.length/3-1;s.push(C-1,C-u-2,C,C,C-u-2,C-u-1)}}if(m%p===0&&m>0||m===l.length-1){const y=ut(e,s,o,n),x=new et(y,d);x.name=t.gorge?"Bicaz • river":"Păltiniș • stream",x.receiveShadow=!0,t.put(x,t.gorge?324:145),e.splice(0,e.length-(u+1)*3),o.splice(0,o.length-(u+1)*3),n.splice(0,n.length-(u+1)*2),s.length=0}}}function U5(t,e,o){const s=Po(t,3),n={...t,creek:null},i=[4,6,8].map(r=>new ce(n,as(t.stones[r]),s,76,42,!0)),a=ot(408);for(let r=0;r<e.length;r++){const h=e[r];for(let c=0;c<4;c++){const l=(a()-.5)*1.95,f=(c===1?l:Math.sign(l)*(.73+a()*.55))*h.radius,d=.09+Math.pow(a(),2.03)*(c===1?1.18:c===2?.35:.81),u=h.x+h.dx*f,p=h.z+h.dz*f,m=t.ground(u,p);if(m>h.y+1.57||t.nearest(u,p).d<Ar(t)+d)continue;const g=J(13355183,.46+.6*a()),y=i[Math.floor(a()*3)],x=a()*.12,w=a()*6.28,v=d*(.58+a()*.48);if(y.add(u,m-.07*d,p,x,w,0,d,v,d*(.6+a()*.77),g),m+v>h.y-.09&&m<h.y+.24)for(let b=Math.max(0,r-1);b<Math.min(e.length,r+5);b++)o[b].push({offset:f,length:h.length,w:.06+d*.87})}}for(const r of i)r.finish()}const Ar=t=>t.track.width*.5+1.19;function I5(t){const{track:e,details:o}=t,[s,n]=e.bridge,i=Ar(t),a=ot(3159);Wi(t,i+.21,e.width*.5+.478,.158,.57);const r={},h=[],c=[],l=[],f=[],d=(w,v,b)=>X(e.sample(w),v,b),u=(w,v,b,k,z,M,C)=>o.box(d(w,v,b),k,z,M,e.sample(w).heading,C);function p(w,v,b,k,z,M=.9,C=.67){const S=[w,v,b,k].map(L=>d(...L)),_=h.length/3,P=2+a()*1.76,D=a(),A=a(),T=S[0].distanceTo(S[1])/P,j=S[0].distanceTo(S[3])/P;for(let L=0;L<4;L++){const F=S[L],R=J(z,(L>1?M:C)*(.84+.31*a()));h.push(F.x,F.y,F.z),c.push(R.r,R.g,R.b),l.push(D+(L===1||L===2?T:0),A+(L>1?j:0))}f.push(_,_+1,_+2,_,_+2,_+3)}function m(w,v,b,k,z,M,C=16774367){const S=[[w,b],[v,b],[v,k],[w,k]];for(let _=0;_<4;_++){const P=S[_],D=S[(_+1)%4];p([...P,z],[...D,z],[...D,M],[...P,M],C,1.04,.59)}p(...S.map(_=>[..._,M]),C,1.08,1.06),p(...S.map(_=>[..._,z]),C,.49,.43)}const g=e.width*.5;m(s-1,n+1,-i-.21,i+.21,-.57,-.077);for(const w of[s-1.11,n+1.11]){m(w-1.5,w+1.5,-i-.48,i+.48,-7,-.32,13287851);for(const v of[-1,1]){const b=v*i;t.course?.box(d(w,b,-.38),.58,.76,1.53,e.sample(w).heading,"concrete"),m(w-.38,w+.38,b-.29,b+.29,-.38,1.08,16776434),m(w-.45,w+.45,b-.32,b+.32,1.078,1.153,12040366);const k=w+(w<s?-.395:.395),z=e.sample(w).heading;u(k,b,.627,.452,.831,.026,16181723);for(let M=0;M<3;M++){const C=.257+M*.245,S=k+(w<s?-.019:.019),_=d(S,b-.217*v,C),P=d(S,b+.217*v,C+.186),D=new K(0,.114,0);o.face(_,P,P.clone().add(D),_.clone().add(D),11478037)}o.box(d(w,b,1.249),.145,.192,.085,z,3681831),u(w-.047,b,1.249,.121,.137,.025,v>0?14956306:16248279)}}for(const w of[-1,1]){const v=w*i;for(let b=0;b<10;b++){const k=s-1+b*2;m(k,k+1.986,w*(g+.49),w*(i+.183),-.12,.158,b%3?16774636:14803667);for(let C=0;C<2;C++){const S=k+C,_=C?3553590:14275518;p([S,w*(g+.478),-.029],[S+.986,w*(g+.478),-.029],[S+.986,w*(g+.478),.153],[S,w*(g+.478),.153],_,1.36,.98)}if(b){const C=k,S=h.length,_=t.course?.box(d(C,v,.158),.17,.166,.92,e.sample(C).heading,"concrete",74,11900);_&&(_.railFace=2),m(C-.083,C+.083,v-.085,v+.085,.158,1.014),Ye(r,_,S,h.length),o.active=_,u(C,v,1.046,.202,.064,.21,6906964),u(C,v,.178,.24,.046,.251,6644562),b%2===0&&u(C,v-w*.096,.835,.035,.126,.069,w>0?14300193:15720143)}const z=k+(b?.083:.27),M=k+2-(b===9?.27:.083);o.active=t.course?.panel(d(z,v,.224),d(M,v,.224),.85,52,7300,"steel"),o.active&&(o.active.railFace=3);for(let C=1;C<=6;C++){const S=k+C*.292;u(S,v,.634,.026,.813,.031,a()<.25?7951410:5658951)}for(const C of[.271,.785,1.043])o.beam(d(z,v,C),d(M,v,C),C>1?.132:.071,C>1?.081:.054,C>1?8666413:7623236),o.beam(d(z,v,C+.035),d(M,v,C+.035),.076,.016,10714713);o.active=null}for(const b of[1.32,i-.66]){const k=w*b;o.beam(d(s,k,-.8),d(n,k,-.8),.079,.77,4669494);for(const z of[-.57,-1.16])o.beam(d(s,k,z),d(n,k,z),.34,.086,5983035)}}const y=new kt({map:t.texture("/ground/concrete_layers_diff.webp"),normalMap:t.texture("/ground/concrete_layers_nor_gl.webp",!0),vertexColors:!0,side:it,roughness:.72,envMapIntensity:.35});y.onBeforeCompile=w=>dt(w,t,1.34);const x=new et(ut(h,f,c,l),y);$e(x,r),x.name="Păltiniș • bridge",x.castShadow=x.receiveShadow=!0,x.layers.enable(gt),t.put(x,172),Pr(t)}function Dr(t,e){const o=new kt({roughness:.27,metalness:.012,vertexColors:!0,side:it,transparent:e,depthWrite:!e,envMapIntensity:.61});return o.forceSinglePass=!0,o.defines={USE_UV:1},o.onBeforeCompile=s=>{dt(s,t,.71),s.uniforms.flowNoise={value:ro(t)},s.fragmentShader=`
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
        ${e?`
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
      `)},o.customProgramCacheKey=()=>e?"braided falls":"mountain water",o}function E5(t){const{rows:e,pools:o,project:s}=t.cascade,n=[],i=[],a=[],r=[],h=21;let c=-1;for(const f of e){const{u:d,y:u,v:p,grade:m,time:g,width:y,length:x}=f;if(Math.abs(d)<5.36){c=-1;continue}const w=n.length/3,v=$(.12,1,m),b=o.reduce((k,z)=>Math.max(k,1-$(.2,2.18,Math.abs(z.u-d))),0);for(let k=0;k<=h;k++){const z=2*k/h-1,M=1-Math.abs(z),C=W(z*3.1+3.46,x*.57),S=W(z*12.18,x*2.54),_=1-$(.65,1,Math.abs(z)),P=W(.88*z+1.34,.83*x),D=v*(.27*(P-.5)+.081*Math.sin(.82*x+z)),A=s(d-((C-.45)*.41+.3*(P-.33))*v,p+z*(y+.44)+D,u),T=(C-.38)*.33+(S-.5)*.136-.39*(1-_);n.push(A.x,A.y+T,A.z),i.push(z*2.42+D*.28,g);const j=at(.196+.31*v+.42*C+.92*b+.051*S);if(a.push(v,j,$(0,.31,M)),k&&c>=0){const L=c+k,F=w+k;r.push(L-1,L,F-1,L,F,F-1)}}c=w}const l=new et(ut(n,r,a,i),Dr(t,!1));l.name="Alpine torrent",l.receiveShadow=!0,l.layers.enable(gt),t.put(l,431)}function V5(t){const{project:e,profile:o}=t.cascade,s=ot(83759),n=[],i=[],a=[],r=[];for(const[c,l]of[[11.75,13.71],[19.64,21.97],[29.99,34.02],[41.81,46.84]]){const f=o(l),d=o(c),u=f.y-d.y,p=Math.sqrt(2*u/9.81);for(let m=0;m<23;m++){const g=.81*(m/11-1)+.079*Math.sin(1.13*m+c)+.038*(s()-.5),y=(s()-.5)*.84,x=.011+.095*s()**1.4,w=.085+1.18*s();for(let v=0;v<=32;v++){const b=v/32,k=4*b*(1-b),z=l-(l-c+w)*b-.14*k*Math.cos(4*m),M=f.v+(d.v-f.v)*b+.22*Math.sin(b*5+m)*k,C=(f.width*(1-b)+d.width*b)*(1+.17*Math.sin(m+b*4)),S=f.y-(u+.17)*b*b+.13,_=n.length/3;for(const P of[-1,0,1]){const D=g*C+y*b+P*x*(1+.9*b+.29*Math.sin(v*2.47+m)),A=e(z+.054*Math.sin(.53*v+m+P),M+D,S);if(n.push(...A),a.push(m*1.71+D*2.58,b*p),i.push(.93,1,(P===0?1:.016)*$(-.1,.08,b)*(1-$(.93,1,b))),v&&P>-1){const T=_+P+1;r.push(T-4,T-3,T-1,T-3,T,T-1)}}}}}const h=new et(ut(n,r,i,a),Dr(t,!0));h.name="White water",h.renderOrder=1,t.put(h,325)}function q5(t){const{pools:e,project:o}=t.cascade,s=ot(71048),n=[],i=[],a=[],r=[],h=[];for(const d of e)for(let u=0;u<512;u++){const p=(s()-.5)*d.width*1.64,m=o(d.u-.4*s(),d.v+p,d.y+.13),g=o(d.u-1.6*s(),d.v+p+(s()-.5)*3.9,d.y+.66+3.68*s()).sub(m),y=s(),x=u<41,w=x?.52+.81*s():.009+.044*s()**2,v=x?1.46+.47*s():.42+.69*s(),b=n.length/3;for(const[k,z]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(...m),i.push(k,z),r.push(...g),h.push(y,w,v);a.push(b,b+1,b+2,b,b+2,b+3)}const c=ut(n,a,null,i);c.setAttribute("eject",new wt(r,3)),c.setAttribute("parcel",new wt(h,3)),c.boundingSphere.radius+=6;const l=new At({transparent:!0,depthWrite:!1,uniforms:{clock:t.lampUniforms.rainClock},vertexShader:`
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
    `}),f=new et(c,l);f.name="Spindrift",f.renderOrder=2,t.put(f,154)}function N5(t){const{project:e,profile:o}=t.cascade,s=ot(131),n=Po(t,2),i=Po(t,3);for(const h of[n,i])h.roughness=.45,h.envMapIntensity=.56;const a=[2,3,5,7].map(h=>new ce({...t,cascade:null},as(t.stones[h]),h===2?n:i,h===2?285:148,115,!0));function r(h,c,l,f){const d=o(h);!f&&d.grade>.85&&(c=Math.sign(c)*Math.max(Math.abs(c),d.width+.46+l*1.09));const u=e(h,d.v+c,d.y);if(t.nearest(u.x,u.z).d<t.track.width*.5+1.4+l*1.35)return;const m=t.ground(u.x,u.z),g=f?Math.max(.15,u.y-m+l*(.21+.53*s())):l*(.53+.67*s());if(f&&g>l*2.35)return;const y=l*(.72+.42*s()),x=J(f?12635344:14278366,.31+.66*s()),w=l>1.17?0:1+Math.floor(s()*3),v=f?m:m-g*.27;a[w].add(u.x,v,u.z,.63*s()-.29,rt*s(),.81*s()-.42,l,g,y,x)}for(const h of[-1,1]){for(let c=6.9;c<69;c+=.18+s()*1.08){const l=.21+1.99*s()**1.69;r(c,h*(o(c).width+l*.81+.84*s()-.45),l,!1)}for(let c=9;c<67;c+=.92+2.01*s())o(c).grade<.75&&r(c,h*(.06+s()*.94)*o(c).width,.38+.92*s(),!0)}for(const[h,c,l]of[[11.75,2.89,1.14],[11.28,3.21,1.33],[12.15,3.46,1.28],[12.42,3.61,1.66],[12.01,4.52,1.79],[11.94,-3.18,1.13],[12.55,-3.25,1.32],[12.78,-3.78,1.54],[13.46,-3.14,1.23],[13.26,4.05,1.35],[13.96,2.73,1.44]])r(h,c,l,!1);for(const h of a)h.finish()}function O5(t){const{project:e,frame:o}=t.cascade,s=(n,i,a,r,h,c,l)=>t.details.box(e(n,i,a),r,h,c,o.heading,l);for(const n of[1,-1]){s(n*5.58,0,-.31,1.08,.67,6.17,5328712),s(n*5.63,0,.026,1.09,.135,6.24,9933959),s(n*5.69,0,-1.34,.33,1.89,3.8,1975076);for(const i of[-1,1])s(n*6.02,1.59*i,-1.32,1.32,2.77,.57,6842206),s(n*6.06,1.59*i,.097,1.46,.12,.66,9210238)}}function W5(t){t.stones&&N5(t),O5(t),E5(t),V5(t),q5(t)}let mn;async function G5(){return mn||(mn=ha(await Xe("/topography/wood.bin","Missing woodland scans"))),mn}function $5(){const e=new Uint8Array(262144),o=ot(237);for(let n=0;n<256;n++)for(let i=0;i<256;i++){const a=2*n/256-1,r=2*i/256-1,h=Math.hypot(a,r),c=Math.hypot(a+.096,r-.131)+.046*W(4*a,3*r),l=Math.sin(134*c+Math.sin(17*c+Math.cos(7*c)*.46)),f=h>.92+.045*W(7*a,7*r),d=.79+.32*o()+.21*W(a*28,r*1.3)+.21*W(a*2,r*4)-.19*Math.max(0,l)**3-.084*(Math.cos(14*c)+1),u=c>.2&&Math.sin(Math.atan2(r-.131,a+.096)*8+c*.18)>.999,p=at(d*(u?.53:1)*(f?.38:1),.2,1.3),m=c>.74?1.12:1;e.set([Math.min(255,176*m*p),132*m*p,94*m*p,255],(n+i*256)*4)}const s=new le(e,256,256);return s.colorSpace=Zt,s.generateMipmaps=!0,s.magFilter=Et,s.minFilter=fe,s.needsUpdate=!0,s}function Y5(t){const e=ot(7241),o=new xt({map:t.texture("/ground/fir_tree_01_bark_diff.webp"),side:it}),s=new xt({map:$5(),side:it});for(const l of[o,s])l.onBeforeCompile=f=>dt(f,t,1.15);const n=new $o(.955,1,1,13,2,!0),{uv:i}=n.attributes;for(let l=0;l<i.count;l++)i.setY(l,i.getY(l)*3.49);const a={...t,plots:null},r=new ce(a,n,o,117,65,!0),h=new ce(a,new Hi(1,13),s,117,65),c=new K;for(const l of t.plots.sites){if(l.kind!=="stack")continue;const{x:f,y:d,z:u,heading:p,u:m,v:g,side:y,s:x}=l,w=Math.sign(y),v=.133+e()*.053,b=Math.floor(3.1+e()*3.32),k=Math.floor(1.37/v),z=3.54+e()*.76;t.course?.box(l,2*k*v,z+.03,.17+b*v*1.67,p,"timber");for(const C of[-1,1]){const S=C*z*.33;t.details.box([f-g*S,d+.059,u+m*S],2*k*v+.28,.164,.142,p,5389871);const _=k*v+.05;for(const P of[-_,_]){const D=new K(f+m*P-g*S,d-.08,u+g*P+m*S),A=D.clone().add(new K(.076*m*Math.sign(P),.81+e()*.37,.076*g*Math.sign(P)));t.details.beam(D,A,.115,.126,7886138)}}const M=[];for(let C=0;C<b;C++){const S=k-C;for(let _=0;_<S;_++){const P=(_-.5*(S-1))*v*1.97,D=z+e()*.32-.11,A=v*(.984+.055*e()),T=(e()-.47)*.34,j=.133+A+C*v*1.67,L=e()*rt;c.set(f+m*P-g*T,d+j,u+g*P+m*T);const F=.81+.96*e()+.13*C;r.add(c.x,c.y,c.z,Math.PI*.5,-p,L,A,D,A,J(13350291,F));for(const R of[-1,1]){const U=c.x-g*R*D*.5005,B=c.z+m*R*D*.5005,E=v*(R<0?.973:.935),I=(.63+.59*e())*(C===0?.8:1);h.add(U,c.y,B,0,-p+(R<0?Math.PI:0),L,E,E,1,J(14866118,I)),R>0&&e()<.104&&M.push([U-g*.005,c.y,B+m*.005])}}}for(const C of M)t.details.box(C,.068,.025,.016,p,x%2?9907478:13289120);if(x%3===0)for(let C=0;C<2;C++){const S=(k*v+.37+.28*C)*w,_=f+m*S,P=u+g*S,D=t.ground(_,P)+v*.8;r.add(_,D,P,Math.PI*.5,-p+.065*C,e()*rt,v*.79,3.8,v*.79,J(15320485));for(const A of[-1,1])h.add(_+A*1.901*Math.sin(-p+.065*C),D,P+A*1.901*Math.cos(-p+.065*C),0,-p+.065*C,0,v*.76,v*.76,1,J(14796460))}}r.finish(),h.finish()}function X5(t){const o=[["/ground/tree_stump_01_diff.webp","/ground/tree_stump_01_nor_gl.webp"],["/ground/dead_tree_trunk_02_diff.webp","/ground/dead_tree_trunk_02_nor_gl.webp"]].map(([a,r],h)=>{const c=t.texture(a),l=t.texture(r,!0);c.flipY=l.flipY=!1;const f=new kt({map:c,normalMap:l,vertexColors:!0,normalScale:new mt(.97,.97),roughness:.67,envMapIntensity:.35});f.onBeforeCompile=u=>dt(u,t,.71);const d=as(t.wood[h]);return new ce(t,d,f,72,48,!0)}),s=ot(8141),{track:n}=t,i=[116,344,625,969,1212,1501,1837,2104,2280,2501,2637,2961,3068];for(let a=5;a<n.length;a+=1.75+2.71*s()){const r=i.some(l=>Math.abs(a-l)<31);if(!r&&s()>.44)continue;const h=n.sample(a),c=s()<.5?-1:1;for(let l=0;l<(r?3:1);l++){const f=.59+.71*s(),d=s()<(r?.18:.53),u=n.width*.5+1.91+s()**1.45*12+(d?2.36:0),p=X(h,u*c,0,4*s()-2);if(t.plots.clear(p.x,p.z,d?1.86*f:.41*f)||t.nearest(p.x,p.z).d<n.width*.5+1.25+(d?2.3:.7)*f)continue;const m=t.ground(p.x,p.z),g=d?1:0,y=t.wood[g],x=d?-h.heading+Math.PI*.5+(s()-.5)*1.13:s()*rt,[w,v,b]=y.extent.map(k=>k*f/2e3);o[g].add(p.x,m+(d?.102:.043)*f,p.z,0,x,0,w,v,b,J(s()<.48?13952435:16379604,.62+.64*s()),1)}}for(const a of o)a.finish()}function H5(t){Y5(t),t.wood&&X5(t)}function K5(t){for(const e of t.control?.bays||[])e.awning&&(e.awning==="double"?(gn(t,e,-2.14,-.043,13287843,9848882),gn(t,e,1.66,.018,14145222,4214622)):gn(t,e,.48,-.115,15131091,6976104))}function gn(t,e,o,s,n,i){const a=t.details,r=ot(e.s*125+Math.round(100*o)),h=X(e,9.23,0,o);h.y=t.ground(h.x,h.z);const c=e.heading+s,l={...h,heading:c},f=(b,k,z)=>X(l,b,k,z),d=(b,k)=>{const z=f(b,0,k);return z.y=t.ground(z.x,z.z)-.036,z},u=1.49+.12*r(),p=2.24+.084*r(),m=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,k])=>f(u*b,p,u*k)),g=f(.058,3.187+.23*r(),-.046),y=8486520;a.active=t.course?.box(h,2*u,2*u,g.y-h.y,c,"sign",38,828);for(const[b,k]of m.entries()){const z=m[(b+1)%4],M=k.clone().lerp(h,.043),C=d((b===0||b===3?-1:1)*u*.956,(b<2?-1:1)*u*.956);a.beam(C,M,.053,.054,y),a.box(C,.145,.154,.145,c,4736065),a.beam(k,z,.054,.084,y),a.beam(k,g,.049,.051,y);const S=k.clone().lerp(C,.238);a.beam(S,k.clone().lerp(z,.154),.037,.041,y),a.beam(S,k.clone().lerp(m[(b+3)%4],.154),.037,.041,y);const _=.873+.098*r(),P=(T,j)=>{const L=T.clone();return L.y-=j,L},D=21;let A;for(let T=0;T<=D;T++){const j=T/D,L=4*j*(1-j),F=L*(.046+.014*Math.sin(37*j+b*7)+.008*Math.sin(115*j)),R=P(k.clone().lerp(z,j),F*.8),U=P(R.clone().lerp(g,.51),.111*L+F),B=P(R,.22+.013*Math.sin(T*1.77)),E=P(B,.064);if(A){const I=J(n,_+.062*Math.sin(T*2.39));a.face(A.mid,U,g,null,I),a.face(A.hem,R,U,A.mid,I),a.face(A.edge,B,R,A.hem,I.multiplyScalar(.893)),a.face(A.fold,E,B,A.edge,i)}A={hem:R,mid:U,edge:B,fold:E}}a.beam(k,g,.023,.025,i)}a.active=null;const x=d(-.7,0),w=x.y+.835,v=(b,k,z)=>{const M=f(b,0,z);return M.y=w+k,M};a.active=t.course?.box(x,.78,2.1,1.16,c,"wood",27,524),a.box(v(-.7,0,0),.78,.084,2.1,c,7755315);for(const b of[-.84,.84])for(const k of[-1,1])a.beam(d(-.7-k*.32,b),v(-.7+k*.27,0,b),.075,.064,6047796);for(const b of[-.51,.21]){a.box(v(-.73,.135,b),.56,.161,.638,c,6373926);for(const k of[.11,.213])a.box(v(-1.02,k,b),.037,.067,.65,c,11768669);for(let k=0;k<4;k++){const z=b+.147*(k-1.5),M=.125+.092*r();a.box(v(-.794,.214+M*.5,z),.119,M,.118,c,k===1?6829338:10440475),a.box(v(-.794,.219+M,z),.12,.025,.119,c,11965777),a.box(v(-.855,.228+M*.48,z),.008,.063,.078,c,14339227)}}a.box(v(-.59,.281,.781),.156,.473,.155,c,i),a.box(v(-.59,.552,.781),.133,.075,.133,c,12104613),a.active=null}function Z5(t){const{track:e}=t;e.layby?e.dress?.(t):(o0(t),e.gallery&&!t.gorge&&B5(t),t.cascade&&W5(t),t.alpine&&K5(t),t.gorge?(zl(t),Dl(t),Ml(t),l1(t),Pr(t)):e.bridge&&I5(t),e.bridge&&t.forest&&H5(t),R5(t),t.steppe&&(yl(t),gl(t),bl(t)))}const Tr=[[167,1,3],[544,1,5],[808,-1,3],[1414,1,3],[1812,-1,4],[2191,1,4],[2440,1,3],[2602,1,4,"ivory"],[2880,1,5,"double"],[3111,1,4]],Q5={circunvalar:[[46,1,4],[178,1,3],[352,-1,3],[590,1,4],[826,-1,5],[978,1,3],[1290,-1,3],[1552,1,4],[1830,-1,3],[2061,1,4],[2410,-1,3],[2676,1,4],[2925,-1,4],[3175,1,4],[-109,1,4]],balea:Tr.map(([t,e,o])=>[t,e,o]),santa:[[61,1,3],[218,-1,2],[403,-1,3],[678,-1,4],[963,-1,3],[1102,1,4],[1330,-1,3],[1570,-1,2],[1789,1,4],[2006,-1,3],[2288,1,4],[2583,-1,3],[2669,-1,4],[2875,1,4],[3053,1,4],[-109,-1,3]],bicaz:[[129,1,4],[252,-1,3],[561,1,4],[704,1,3],[828,-1,5],[910,1,3],[1117,-1,4],[1323,-1,5],[1571,-1,3],[2007,1,4],[2610,1,3],[2896,1,4]],dobrogea:[[63,-1,4],[223,1,3],[460,-1,2],[591,-1,5],[926,1,5],[1148,1,2],[1336,-1,3],[1501,1,4],[1664,-1,3],[1887,1,4],[2219,1,4],[2372,-1,5],[2746,-1,3],[3221,1,4],[-109,-1,3]],apuseni:[[39,1,3],[148,-1,4],[229,1,3],[445,1,4],[574,-1,4],[765,1,5],[1134,-1,3],[1283,1,3],[1473,-1,4],[1794,1,5],[1922,-1,2],[2139,1,4],[2402,-1,4],[2689,-1,3],[2893,1,4],[3015,1,3],[3169,1,4],[3307,-1,5],[-117,1,3]]};function J5(t){const e=ot(t.length+77),o=[];for(let s=60+80*e();s<t.length-150;s+=190+150*e()){const n=t.notes.find(a=>a.s>s-70&&a.s<s+70),i=n?n.dir==="right"?-1:1:e()<.5?-1:1;o.push([Math.round(n?n.s-6:s),i,3+Math.floor(e()*2.4)])}return[...o,[-109,1,4]]}const oi=.655,ke=25,si=12,jr=(t,e)=>(t.x-e.x)**2+(t.z-e.z)**2,t3=[-1,1,ke,-ke,ke-1,ke+1,-ke-1,-ke+1];function ni(t,e,o,s,n=.47){const i=t.near(e,o);if(!i)return!1;for(const a of i){if(a.y+a.h<s+.076||a.y>s+1.79)continue;const r=e-a.x,h=o-a.z;if(a.radius){if(r*r+h*h<(a.radius+n)**2)return!0}else if(Math.abs(r*a.co+h*a.si)<a.a+n&&Math.abs(h*a.co-r*a.si)<a.b+n)return!0}return!1}function e3(t,e,o,s){const n=e.ground,i=new Array(ke*si);for(let a=0;a<ke;a++){const r=(a-12)*oi,h=t.edge?.(o+r,s)??t.width*.5,c=t.sample(o+r),l=Math.cos(c.heading),f=Math.sin(c.heading);for(let d=0;d<si;d++){const u=h+2.285+d*oi;if(1-s*c.curvature*u<.62)continue;const p=c.x+s*l*u,m=c.z+s*f*u,g=n(p,m);if(e.traffic?.(p,m)||!Number.isFinite(g)||g<c.y-1.6||g>c.y+5||ni(e,p,m,g))continue;const y=(n(p+.216,m)-n(p-.216,m))/.432,x=(n(p,m+.216)-n(p,m-.216))/.432,w=Math.hypot(y,x);if(w>.68)continue;const v=a+ke*d;i[v]={i:a,j:d,n:v,x:p,y:g,z:m,slope:w,sx:y,sz:x,links:[]}}}for(const a of i)if(a)for(const r of t3){const h=i[a.n+r];if(!h||Math.abs(h.i-a.i)>1||Math.abs(h.y-a.y)>.414)continue;const c=jr(a,h);if(c>1.55||Math.abs(a.y-h.y)>.61*Math.sqrt(c))continue;const l=(a.x+h.x)*.5,f=(a.z+h.z)*.5,d=(a.y+h.y)*.5;Math.abs(n(l,f)-d)>.179||ni(e,l,f,d,.345)||a.links.push(h.n)}return i}function o3(t,e){if(e.room!==void 0)return e.room;let o=0;const s=[e],n=new Set([e.n]),i=[0];for(let a=0;a<s.length;a++){const r=s[a],h=r.x-e.x,c=r.z-e.z;if(h*h+c*c>4.67**2){for(let l=0;l<12;l++)Math.abs(h*Math.cos(l*Math.PI/12)+c*Math.sin(l*Math.PI/12))>4.67&&(o|=1<<l);if(o===4095)return e.room=!0}if(!(i[a]>=10))for(const l of r.links)n.has(l)||(n.add(l),s.push(t[l]),i.push(i[a]+1))}return e.room=!1}function s3(t,e,o,s,n,i,a){const r=e3(t,e,o,s),h=ot(i),c=[],l=r.filter(d=>d&&d.j<=4&&d.slope<.51&&d.links.length>=3&&Math.abs(d.i-12)<10),f=t.sample(o);for(let d=0;d<n;d++){const u=12+(d-(n-1)*.5)*1.76,p=h()*1.97;let m=1/0,g;for(const y of l){const x=(y.i-u)**2+(y.j-p)**2*1.7+y.slope*3.25+h()*.78;x>=m||c.some(w=>jr(y,w)<.868**2)||o3(r,y)&&(g=y,m=x)}if(!g||m>46)break;c.push(g)}return{s:o,side:s,nodes:r,homes:c,seed:i,desk:a,x:f.x,z:f.z,y:f.y,ox:s*Math.cos(f.heading),oz:s*Math.sin(f.heading)}}function n3(t,e){const o=t.id==="balea"?1:-1,s=[[4.8,1,3,"start"],[14.8,o,3],...Q5[t.id]||(t.andes?J5(t):[]),[-10,1,4],[t.length+6.6,o,3,"finish"]],n=[],i=[];for(const[a,r,h,c]of s){const l=a<0?t.length+a:a,f=t.length*8147+(l+41)*57+r*26819;let d;for(const p of c?[0,1.6,-1.6]:[0,6,-6,12,-12,21,-21]){const m=s3(t,e,l+p,r,h,f,c);if((!d||m.homes.length>d.homes.length)&&(d=m),d.homes.length===h)break}if(d.homes.length<(c?1:2))continue;d.ids=[];const u=ot(f+27003);for(let p=0;p<d.homes.length;p++){const m=d.homes[p],g=i.length;d.ids.push(g),i.push({id:g,group:n.length,home:m.n,seed:Math.floor(u()*1e8),yaw:Math.atan2(-d.ox,-d.oz)+r*(.4+u()*.44),role:c&&p===0?c:p===1&&u()<.52?"camera":u()<.48?"wave":"watch",step:u(),pace:4.29+1.44*u(),late:.052+.117*u()})}n.push(d)}return{groups:n,people:i}}function a3(t){const e=t.survey&&!t.alpine,o=e?new ao(t.loader).load(t.steppe?"/env/steppe-sky.webp":"/env/meadow-sky.webp"):t.survey?null:new ao(t.loader).load("/env/ridges.webp");o&&(o.wrapS=Qt,e||(o.colorSpace=Zt));const s=new At({defines:t.survey?{OPEN_SKY:1}:{},uniforms:{landscape:{value:o},capture:{value:0},breeze:t.lampUniforms.rainClock,skyLight:{value:t.scene.environment},skySun:{value:new K(...Ws(t.track)).normalize()},opening:{value:0},night:{value:t.climate.night?1:0},dusk:{value:t.climate.sunAt&&!t.climate.noon?1:0},overcast:{value:t.climate.overcast||0},azure:{value:(t.climate.azure||0)*(1-(t.climate.overcast||0))},haze:{value:t.scene.fog.color},altitude:{value:t.alpine?.039:.078},climate:{value:t.alpine?.65:t.forest?.84:.08},axis:{value:t.alpine?.19:.25},daylight:{value:t.alpine?0:t.forest?.5:1}},vertexShader:`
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
    `,side:Kn,depthWrite:!1,depthTest:!0,toneMapped:!1});t.survey&&!t.alpine&&(s.defines.PLATEAU=1),t.forest&&!t.track.layby&&(s.defines.FOREST_SUN=1,t.updateSky=()=>{s.uniforms.opening.value=t.climate.opening||0});const n=new et(new Oi(1,32,18),s);n.layers.enable(gt),t.captureSky=i=>{s.uniforms.capture.value=i?1:0},n.frustumCulled=!1,n.renderOrder=900,t.group.add(n)}function i3(t,e,o,s,n){const i=$(.6,6,s+t.track.startAltitude);return s+.09*n+i*(1.71*n+.62*(W(e*.044,o*.053)-.5))}const r3=Ui+`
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
`;function l3(t,e){t.map=e.texture("/ground/withered_grass_diff.webp"),t.normalMap=e.texture("/ground/withered_grass_nor_gl.webp",!0),t.normalScale.set(.66,.66);const o={bleached:{value:e.texture("/ground/grass_ground_diff.webp")},soilDetail:{value:e.texture("/ground/grass_path_3_diff.webp")},soilN:{value:e.texture("/ground/grass_path_3_nor_gl.webp",!0)},heathNoise:{value:ro(e)},localLand:{value:Bi(e)},seaLevel:{value:e.waterLevel}};t.onBeforeCompile=s=>{dt(s,e),It(s,e),Object.assign(s.uniforms,o),s.fragmentShader=r3+s.fragmentShader.replace("#include <map_fragment>",c3).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 sampled=mix(texture2D(normalMap,root).xyz,texture2D(soilN,soil).xyz,bare)*2.-1.;
        sampled.xy*=normalScale;
        normal=normalize(tbn*sampled);
      `)},t.customProgramCacheKey=()=>"razim-fields"}const f3=Ui+`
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
`;function d3(t,e){t.map=e.texture("/ground/leafy_grass_diff.webp"),t.normalMap=e.texture("/ground/leaves_forest_ground_nor_gl.webp",!0),t.normalScale.set(.79,.79);const o={debrisMap:{value:e.texture("/ground/leaves_forest_ground_diff.webp")},mossMap:{value:e.texture("/ground/mossy_rock_diff.webp")},cragMap:{value:e.texture("/ground/marble_cliff_06_diff.webp")},cragN:{value:e.texture("/ground/marble_cliff_06_nor_gl.webp",!0)},heathNoise:{value:ro(e)},localLand:{value:Bi(e)}};t.onBeforeCompile=s=>{dt(s,e),It(s,e),Object.assign(s.uniforms,o),s.fragmentShader=f3+s.fragmentShader.replace("#include <map_fragment>",h3).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 scan=mix(texture2D(normalMap,root).xyz,limestoneAt(cragN,strataG,blendG),rock)*2.-1.;
        scan.xy*=normalScale;
        normal=normalize(tbn*scan);
      `)}}function u3(t){return{mineral:{value:t.texture("/ground/forest_leaves_02_diff.webp")},mineralN:{value:t.texture("/ground/forest_leaves_02_nor_gl.webp",!0)},loam:{value:ro(t)}}}function p3(t,e){Object.assign(t.uniforms,e),t.fragmentShader=`
    uniform sampler2D mineral,mineralN,loam,bedrock,bedrockNormal;
    uniform vec3 tintGround;
    float soilNoise(vec2 p){
      vec2 i=floor(p),f=fract(p);
      return texture2D(loam,(i+.5+f*f*(3.-2.*f))/256.).r;
    }
  `+t.fragmentShader.replace("#include <color_fragment>","").replace("#include <map_fragment>",`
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
    `)}const ai={pos:3,col:3,uv:2,norm:3,yard:4};function m3(t,e,o){if(t===e)return o;const s=t.pos.length/3;for(const n in ai){const i=e[n],a=t[n];if(!i?.length)continue;const r=ai[n],h=o*r;for(let c=0;c<r;c++)a.push(i[h+c])}return s}function ii(t,e,o,s,n,i,a,r){if(!n&&!a){t.push(e,o,s);return}const h=n?i*n.ratio:0,c=n?n.ids[h+1]:o;if(a){const{ratio:l,ids:f}=a;for(let d=r*l;d<(r+1)*l;d++)t.push(c,f[d+1],f[d])}else t.push(c,s,e);if(n)for(let l=h+1;l<h+n.ratio;l++)t.push(n.ids[l],n.ids[l+1],s)}function Fr(t,e){for(const{i:o,j:s,n,base:i,batch:a}of t.values()){let c=function(p,m){const g=t.get(e(o+p,s+m));if(!g||g.n<=n)return;const y=g.n,x=y/n,w=p+m<0,v=p<0?y:m<0?y*(y+1):0,b=p?y+1:1,k=[];for(let z=0;z<=y;z++){const M=w?z:y-z;z%x===0?k.push(i+(p>0?n:m>0?n*r:0)+M/x*(p?r:1)):k.push(m3(a,g.batch,g.base+v+M*b))}return{ids:k,ratio:x}};const r=n+1,{idx:h}=a,l=c(-1,0),f=c(0,-1),d=c(1,0),u=c(0,1);for(let p=0;p<n;p++)for(let m=0;m<n;m++){const g=i+m+p*r,y=g+r;ii(h,g,y,g+1,m===0&&l,p,p===0&&f,m),ii(h,y+1,g+1,y,m===n-1&&d,n-p-1,p===n-1&&u,n-m-1)}}}function g3(t){const e=t.width*.5,o=t.id==="balea",s=t.id==="santa",n=t.sample(0),i=t.sample(t.length),a=o?Tr.map(([f,d,,u],p)=>({...t.sample(f),s:f,side:d,awning:u,reach:7.85+.48*Math.cos(p*23),span:7.84+Math.sin(p*37)})):[];function r(f){for(const d of a)if(f.lateral*d.side>0&&Math.abs(f.s-d.s)<26)return d}function h(f,d){for(const u of a)if(Math.abs(f-u.x)<42&&Math.abs(d-u.z)<42)return!0;return Math.abs(f-n.x)<55&&Math.abs(d-n.z)<55||Math.abs(f-i.x)<55&&Math.abs(d-i.z)<55}function c(f){const d=r(f);if(d)return Math.max(f.d-e-d.reach,Math.abs(f.s-d.s)-d.span);const u=f.s>t.length*.5,p=f.s-(u?t.length:0),m=f.lateral>0,g=m?s?6.27:6.74:o?3.11:s?4.8:5.86,y=u?18:m?23:19,x=u?29:m?23:24;return Math.max(f.d-e-g,-p-y,p-x)}function l(f,d,u,p){if(!h(f,d))return u;const m=p(f,d),g=m.d-e;if(g<.72)return u;const y=$(.72,1.56,g)*(1-$(.03,o?7:4,c(m))),x=r(m);if(x){const w=Math.max(0,g-1.6),v=m.y-.096+.236*w+.115*Math.sin(m.s*.61+g*.72),b=x.awning?$(1.75,4.1,g)*(1-$(5.48,7.23,Math.abs(m.s-x.s))):0;return tt(u,tt(v,x.y+.47+.024*w,b),y)}return tt(u,m.y-.099+.008*g,y)}return{nearby:h,extent:c,grade:l,bays:a}}const pt=48,Pt=(t,e)=>t*32768+e;function x3(t){const{track:e,alpine:o,forest:s,survey:n}=t,i=[],a=new Map,r=new Map,h=e.circuit?0:e.layby?100:Ds+26;for(let x=-h;x<e.length+h+12;x+=4)i.push(e.sample(x));const c=e.width*.5,l=s&&e.bridge?r2(e):null,f=e.id==="apuseni"&&!e.layby;function d(x,w){const v=Pt(x,w);let b=r.get(v);if(b)return b;const k=x*pt,z=w*pt;let M=1/0,C=0,S=0,_=0,P=0;for(let D=0;D<i.length;D+=3){const A=i[D],T=A.x-k,j=A.z-z,L=T*T+j*j;M=Math.min(M,L);const F=1/(L+2500),R=F*F;C+=A.x*R,S+=A.y*R,_+=A.z*R,P+=R}return b={x:C/P,y:S/P,z:_/P,d:Math.sqrt(M)},r.set(v,b),b}function u(x,w){const v=Pt(x,w);if(a.has(v))return a.get(v);const b=(x+.5)*16,k=(w+.5)*16,z=[];let M=1/0;for(let S=0;S<i.length;S++){const _=i[S],P=(_.x-b)**2+(_.z-k)**2;P<M&&(M=P)}const C=(Math.sqrt(M)+(o?57:28))**2;for(let S=0;S<i.length-1;S++){const _=i[S];(_.x-b)**2+(_.z-k)**2<C&&z.push(S)}return a.set(v,z),z}function p(x,w){let v=1/0,b=0,k=0;for(const D of u(Math.floor(x/16),Math.floor(w/16))){const A=i[D],T=i[D+1],j=T.x-A.x,L=T.z-A.z,F=at(((x-A.x)*j+(w-A.z)*L)/(j*j+L*L||1)),R=(x-A.x-F*j)**2+(w-A.z-F*L)**2;R<v&&(v=R,k=D,b=F)}const z=i[k],M=i[k+1],C=x-tt(z.x,M.x,b),S=w-tt(z.z,M.z,b),_=Math.sqrt(v),P=C*(z.z-M.z)+S*(M.x-z.x)<0?-_:_;return{d:_,dx:C,dz:S,lateral:P,y:tt(z.y,M.y,b)+tt(z.bank||0,M.bank||0,b)*P,s:-h+(k+b)*4}}function m(x,w){if(!o){const P=W(x*.016+.46*w*.01,w*.012)-.5;return t.steppe?i3(t,x,w,n(x,w),P):n(x,w)+3.6*P+1.6*(W(x*.044,w*.053)-.5)}if(n.incise)return n(x,w)+n.incise(x,w);const v=x+32*W(x*.004,w*.003),b=W(v*.009+w*.007,w*.024),k=1-2*Math.abs(b-.48),z=W(x*.015-w*.012,w*.014),M=W(x*.065,w*.065),C=n(x,w),S=$(40,460,C),_=1-Math.abs(2*W(v*.022-w*.015,w*.013+7)-1);return C+(k-.59)*(9+31*S)+(z-.5)*(7+12*S)+(M-.5)*(3.2+6*S)+(_-.59)*S*32}function g(x,w,v){const b=v+31,k=b*b;let z=0,M=0;for(const C of u(Math.floor(x/16),Math.floor(w/16))){const S=i[C],_=x-S.x,P=w-S.z,D=_*_+P*P;if(D>=k)continue;const A=1-D/k,T=A*A*A/((D+55)*(D+55)),j=.72*_-.284*P;z+=T*(S.y+j),M+=T}return z/M}function y(x,w){if(n&&t.farFromRoad(x,w))return m(x,w);const v=Math.floor(x/pt),b=Math.floor(w/pt),k=x/pt-v,z=w/pt-b,M=d(v,b),C=d(v+1,b),S=d(v,b+1),_=d(v+1,b+1),P=tt(tt(M.d,C.d,k),tt(S.d,_.d,k),z),D=P<100?p(x,w):null,A=D?D.d:P,T=A-c,j=tt(tt(M.y,C.y,k),tt(S.y,_.y,k),z),L=x-tt(tt(M.x,C.x,k),tt(S.x,_.x,k),z),F=W(.117*x,.117*w)-.5,R=W(.031*x+22,.031*w)-.5,U=W(.008*x+51,.008*w)-.5,B=W(.002*x,.002*w)-.5;let E=j;if(o){if(E+=Math.max(-205,Math.min(245,.66*L)),E+=(B*134+U*87+R*21+F*4)*$(4,170,A),E+=Math.abs(L)*.16*$(95,480,Math.abs(L)),n){const V=m(x,w),G=tt(tt(M.z,C.z,k),tt(S.z,_.z,k),z),O=j-n(x-L,G),H=V+O*(1-$(88,341,A));if(E=tt(E,H,$(24,128,A)),D&&A<77&&T>1.92){const Y=g(x,w,A),Z=1-Math.abs(2*W(.089*x-.11*w,.077*w+.014*x)-1),nt=F*2.83+(Z-.57)*1.32+R*6.6+U*8.46,Q=Y+nt*$(4,26,A);E=tt(Q,E,$(14,77,A))}}}else if(n){const V=j+(B*23+U*26+R*6.4+F*.95)*$(4,67,A);if(E=t.steppe?tt(j+.18*(V-j),m(x,w),$(14,101,A)):tt(V,m(x,w),$(18,114,A)),f&&L<0&&A<97){const G=Wn(w)*$(0,14,-L)*(1-$(53,97,A)),O=(.18+.09*U+.055*R)*Math.max(0,A-c-2);E=tt(E,Math.min(E,j-O+1.86*R),G)}}else E+=(B*63+U*(s?48:32)+R*(s?12:5)+F*(s?2.8:.65))*$(2,115,A),E+=$(70,530,A)*(s?105:65),l&&(E=l(x,w,E));if(D&&t.gorge)return l2(D,E,T,F,R,U);if(!D||T>=49)return E;const I=Math.max(0,T-(o?2.02:t.creek?1.83:1.55)),N=at((D.dx-D.dz*.46)/Math.max(.5,A)*1.45,-1,1);let q=D.y-.095;if(o){const V=N*(N>0?1.02:.78)+.07;if(q+=I*V+$(0,7,I)*(1.7*F+R*3.6+U*4.8),e.gallery&&D.lateral>0){const[G,O]=e.gallery,H=$(-6,-1,Math.min(D.s-G,O-D.s));if(H>0){const Y=$(7.21,10.22,A),Z=Math.max(q,D.y+5.73+1.23*F+R);q=tt(q,tt(D.y-.23,Z,Y),H*(1-$(11,16,A)))}}if(n){const G=tt(q,E,$(3.13,13.2,T));if(!n.incise||I<.11)return G;const O=G-.26*x+.11*w,H=.73*w+.46*x,Y=W(O*.46+U,H*.229+R),Z=W(O*.18+.59*Y,H*.62+.48*R),nt=W(O*1.14+.27*Z,H*1.47+.86*Y),Q=(Y-.48)*1.26+(Z-.5)*.81+(nt-.53)*.48,ct=1-Math.abs(2*Y-1),st=$(.6,.81,ct)-.26,vt=.61+.46*N,ft=$(.18,3.8,I)*(1-$(21,46,I)),zt=1.16+.84*W(x*.046,w*.038),_t=Q+.71*st+.52*($(.44,.55,Z)-.5);return G+_t*ft*vt*zt}}else if(s){if(q+=I*(.15+.68*R+.72*U)+$(0,3,I)*(.72*F+R*1.6)-.18*$(.1,1,I),t.creek){const V=f2(D.s,D.lateral,I);q+=V*(.9+.34*R)+.37*$(.1,1.3,V)*F;const G=$(12,48,T);return tt(q,E,G)}}else q+=I*(.02+.14*U+.1*R)+$(0,3,I)*(.16*F+.46*R)-.24*$(.1,1,I),f&&D.lateral<0&&(q-=I*.19*Wn(w));return tt(q,E,$(o?8:6,49,T))}return{elevation:y,nearest:p,coarse:d}}function Lr(t,e){const o=new Map,s=new ao(t.loader);e.addEventListener("dispose",()=>{for(const n of o.values())n.dispose();o.clear()}),t.texture=(n,i=!1)=>{if(o.has(n))return o.get(n);const a=globalThis.document?.createElementNS?s.load(n):new c2;return i||(a.colorSpace=Zt),a.wrapS=a.wrapT=Qt,a.anisotropy=4,o.set(n,a),a}}function v3(t){const e=new xt({vertexColors:!0});if(Lr(t,e),t.gorge)return d3(e,t),e;if(t.steppe)return l3(e,t),e;if(t.survey&&!t.alpine)return f1(e,t),e;const o=t.forest?t.texture("/ground/mossy_rock_diff.webp"):t.texture("/ground/cliff_side_diff.webp"),s=t.forest?t.texture("/ground/mossy_rock_nor_gl.webp",!0):t.texture("/ground/cliff_side_nor_gl.webp",!0),n=t.forest?null:t.texture("/ground/aerial_grass_rock_diff.webp"),i=t.forest?u3(t):null,a=t.survey?h1(t):null;return e.map=t.forest?t.texture("/ground/leaves_forest_ground_diff.webp"):t.alpine?n:t.texture("/ground/grass_ground_diff.webp"),e.normalMap=t.forest?t.texture("/ground/leaves_forest_ground_nor_gl.webp",!0):t.alpine?t.texture("/ground/aerial_grass_rock_nor_gl.webp",!0):t.texture("/ground/grass_ground_nor_gl.webp",!0),e.normalScale.setScalar(.81),e.onBeforeCompile=r=>{if(dt(r,t),It(r,t),Object.assign(r.uniforms,{bedrock:{value:o},bedrockNormal:{value:s},meadow:{value:n},tintGround:{value:t.forest?new K(.69,.75,.66):t.alpine?new K(1.13,1.31,1.35):new K(1.23,1.56,1.24)}}),a)return d1(r,t,a);if(i)return p3(r,i);r.fragmentShader=`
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
    `)},e.customProgramCacheKey=()=>t.survey?"carpathian-hills":t.forest?"mossy-cut":"lowland",e}function b3(t,e,o){if(t.track.layby)return;const s=new xt({vertexColors:!0}),n=new Map,i=new Map,a=new ht(t.gorge?4279340:t.forest?4077606:t.alpine?6315573:8747580),r=new ht(t.alpine?6448488:5460038),h=new ht,c=l=>Math.max(1,l.n/4);for(const l of e.values()){const{i:f,j:d,h:u,n:p}=l;if(!t.survey&&p<=2)continue;const m=c(l),g=pt/m,y=p/m,x=Pt(Math.floor(f/16),Math.floor(d/16));n.has(x)||n.set(x,{pos:[],idx:[],col:[],norm:[]});const w=n.get(x),{pos:v,col:b,norm:k}=w,z=v.length/3,M=o.get(Pt(f,d)),C=M.batch.norm;i.set(Pt(f,d),{i:f,j:d,base:z,batch:w,n:m});for(let S=0;S<=m;S++)for(let _=0;_<=m;_++){const P=f*pt+_*g,D=d*pt+S*g,A=(_+S*(p+1))*y;let T=u[A];if((!_||_===m)!=(!S||S===m)){const F=!_||_===m,R=e.get(Pt(f+(F?_?1:-1:0),d+(F?0:S?1:-1)));if(R&&c(R)<m){const U=m/c(R),B=(F?S:_)%U,E=y*(F?p+1:1);T=tt(u[A-B*E],u[A+(U-B)*E],B/U)}}const j=(M.base+A)*3;k.push(C[j],C[j+1],C[j+2]);const L=Math.hypot(C[j],C[j+2])/C[j+1];h.copy(a).lerp(r,$(.3,.96,L)),h.multiplyScalar(.63+.43*W(P*.047,D*.047)),v.push(P,T-.07,D),b.push(h.r,h.g,h.b)}}Fr(i,Pt);for(const{pos:l,idx:f,col:d,norm:u}of n.values()){const p=new et(ut(l,f,d,null,u),s);p.name="Slope reflection",p.layers.set(gt),t.put(p,t.survey?4600:245,!0)}}function y3(t){const{track:e,alpine:o,forest:s}=t;t.gorge=e.id==="bicaz",t.steppe=e.id==="dobrogea",t.steppe&&(t.waterLevel=.91-e.startAltitude);const n=x3(t),i=new Map,a=new Map;if(t.andes&&t.survey)return Lr(t,t.trackTextures=new s2),q0(t,n.nearest);const r=e.layby?null:g3(e);r&&(t.control=r,r.clear=(_,P,D=0)=>r.nearby(_,P)&&r.extent(n.nearest(_,P))<D);const h=e.id==="apuseni"&&!e.layby;(s||t.gorge)&&e.bridge&&(t.creek=n2(e),s&&(t.plots=a2(e)));const{creek:c}=t,l=new Set,f=new Set,d=new Set;function u(_,P,D){for(let A=Math.floor((P.x-D)/pt);A<=Math.floor((P.x+D)/pt);A++)for(let T=Math.floor((P.z-D)/pt);T<=Math.floor((P.z+D)/pt);T++)_.add(Pt(A,T))}for(const _ of t.plots?.sites||[])u(f,_,_.kind==="stack"?7:12);if(r)for(const _ of[0,e.length])u(f,e.sample(_),26);for(const _ of r?.bays||[])u(f,_,19);if(e.falls){t.cascade=i2(e);for(let _=0;_<t.cascade.rows.length;_+=13)u(d,t.cascade.rows[_].center,5)}t.farFromRoad=()=>!1;const p=h?t.hamlet=d5(e,n.elevation):null;if(p)for(const _ of p.sites)u(f,_,12),_.present&&u(f,_.entry,9);if(c)for(const _ of c.rows)u(l,_,25),u(f,_,6.6);function m(_,P){let D=n.elevation(_,P);if(r&&(D=r.grade(_,P,D,n.nearest)),t.cascade)return t.cascade.carve(_,P,D);if(p&&p.near(_,P))return p.height(_,P,D,n.nearest(_,P));if(!c)return D;const A=l.has(Pt(Math.floor(_/pt),Math.floor(P/pt)));if(!A&&!t.plots?.clear(_,P,5))return D;const T=n.nearest(_,P);return t.plots&&(D=t.plots.height(_,P,D,T)),A?c.channel(_,P,D,T):D}const g=t.survey?3590:o?1110:s?385:785,y=v3(t),x=e.sample(0);let w=x.x,v=x.x,b=x.z,k=x.z;const z=e.layby?80:Ds+6;for(let _=-z;_<e.length+z+20;_+=12){const P=e.sample(_);w=Math.min(w,P.x),v=Math.max(v,P.x),b=Math.min(b,P.z),k=Math.max(k,P.z)}const M=(_,P)=>Math.max(w-_,_-v,b-P,P-k);t.farFromRoad=(_,P)=>M(_,P)>342;for(let _=Math.floor((w-g)/pt);_<(v+g)/pt;_++)for(let P=Math.floor((b-g)/pt);P<(k+g)/pt;P++){const D=M((_+.5)*pt,(P+.5)*pt),A=t.survey&&D>370?D:n.coarse(_+.5,P+.5).d;if(A>g)continue;const T=o&&t.survey?.incise,j=d.has(Pt(_,P))?128:f.has(Pt(_,P))||T&&A<27?64:A<48?32:A<86?16:A<(T?612:164)?8:A<(T?1675:t.survey?615:327)?4:A<(T?2580:2070)?2:1;i.set(Pt(_,P),{i:_,j:P,n:j,step:pt/j,h:new Float32Array((j+1)*(j+1))})}for(const _ of i.values()){const{i:P,j:D,n:A,step:T,h:j}=_;for(let L=0;L<=A;L++)for(let F=0;F<=A;F++)j[F+L*(A+1)]=m(P*pt+F*T,D*pt+L*T)}function C(_,P){const D=Math.floor(_/pt),A=Math.floor(P/pt),T=i.get(Pt(D,A));if(!T)return m(_,P);const{h:j,n:L,step:F}=T,R=(_-D*pt)/F,U=(P-A*pt)/F,B=Math.min(L-1,Math.floor(R)),E=Math.min(L-1,Math.floor(U)),I=R-B,N=U-E,q=B+(L+1)*E;return I+N<=1?j[q]*(1-I-N)+j[q+1]*I+j[q+L+1]*N:j[q+L+2]*(I+N-1)+j[q+1]*(1-N)+j[q+L+1]*(1-I)}for(const _ of i.values()){const{i:P,j:D,n:A,h:T}=_;for(const[j,L]of[[-1,0],[1,0],[0,-1],[0,1]]){const F=i.get(Pt(P+j,D+L));if(!F||F.n>=A)continue;const R=A/F.n,U=(j===1?A:0)+(L===1?A*(A+1):0),B=j?A+1:1;for(let E=1;E<A;E++)if(E%R){const I=U+B*(E-E%R);T[U+B*E]=tt(T[I],T[I+B*R],E%R/R)}}}const S=new Map;for(const _ of i.values()){const{i:P,j:D,n:A,step:T,h:j}=_,L=A===1?22:A===2?12:A>=64?2:5,F=Pt(Math.floor(P/L),Math.floor(D/L))+L*1e8;a.has(F)||a.set(F,{pos:[],idx:[],col:[],uv:[],norm:[],yard:[]});const R=a.get(F),{pos:U,col:B,uv:E,norm:I,yard:N}=R,q=U.length/3;S.set(Pt(P,D),{i:P,j:D,n:A,base:q,batch:R});for(let V=0;V<=A;V++)for(let G=0;G<=A;G++){const O=G+(A+1)*V,H=P*pt+G*T,Y=D*pt+V*T,Z=G===0?-1:G===A?1:0,nt=V===0?-1:V===A?1:0;let Q=T;Z&&(Q=Math.min(Q,i.get(Pt(P+Z,D))?.step??Q)),nt&&(Q=Math.min(Q,i.get(Pt(P,D+nt))?.step??Q)),Z&&nt&&(Q=Math.min(Q,i.get(Pt(P+Z,D+nt))?.step??Q));const ct=Z||nt,st=ct?C(H-Q,Y):j[O-1],vt=ct?C(H+Q,Y):j[O+1],ft=ct?C(H,Y-Q):j[O-A-1],zt=ct?C(H,Y+Q):j[O+A+1],_t=(vt-st)/(2*Q),bt=(zt-ft)/(2*Q),yt=Math.sqrt(_t*_t+bt*bt),Jt=1/Math.sqrt(1+yt*yt);I.push(-_t*Jt,Jt,-bt*Jt);let Rt=W(H*.033,Y*.033);if(t.cascade){const Bt=t.cascade.relative(H,Y);if(Bt){const He=1-$(Bt.width+.42,Bt.width+3.46,Math.abs(Bt.cross)),jo=$(5.05,6.45,Math.abs(Bt.u))*$(-45,-31,Bt.u)*(1-$(63,80,Bt.u));Rt-=1.88*He*jo}}t.steppe?Rt=Q<=6?Math.min(14,n.nearest(H,Y).d):14:!s&&!o&&!t.gorge&&(Rt=.2*Rt+.8*W(Math.floor((H+.4*Y)/27),Math.floor((Y-.4*H)/73)));const we=t.survey?yt:$(o?.47:.38,o?1.07:.95,yt+.45*(W(.13*H,.13*Y)-.5));let St=(.79+.41*W(H*.11,Y*.11))*(.82+.37*W(H*.011,Y*.011));if((o||t.gorge)&&Q<3&&yt>.26){const Bt=j[O]*4-st-vt-ft-zt;St*=at(1+.25*Bt/Q,.46,1.21)}const qt=s?2.45:o?7.3:5.7;E.push((H+j[O]*.43)/qt,(-Y+j[O]*.24)/qt),U.push(H,j[O],Y),B.push(we,Rt,St),p&&t.survey&&(p.near(H,Y)?N.push(...p.features(H,Y)):N.push(4,0,0,1))}}Fr(S,Pt);for(const _ of a.values()){const P=ut(_.pos,_.idx,_.col,_.uv,_.norm);_.yard.length&&P.setAttribute("yard",new wt(_.yard,4));const D=new et(P,y);D.receiveShadow=!0,t.put(D,t.survey?5e3:g,!0)}t.ground=C,t.nearest=n.nearest,b3(t,i,S)}const Ue=1024,Vs=Ue-1,qs=10,w3=()=>({s:0,x:0,scrub:0,liquid:0,at:0,defined:!1});class da{constructor(){const e=this.data=new Float32Array(Ue*16);this.rows=new Int32Array(Ue),this.map=new le(e,Ue,4,qi,ks),this.map.wrapS=Qt,this.map.minFilter=this.map.magFilter=Rn,this.window=new mt,this.uniforms={tyrePaths:{value:this.map},trackWindow:{value:this.window}},this.previous=Array.from({length:4},w3),this.clear()}twin(){const e=new da;return e.uniforms=this.uniforms,e}show(){this.uniforms.tyrePaths.value=this.map,this.uniforms.trackWindow.value=this.window}clear(){this.center=null,this.lastTime=-1,this.data.fill(-1),this.rows.fill(-1e5);for(const e of this.previous)e.defined=!1;this.map.needsUpdate=!0}invalidate(e){const o=e&Vs;if(this.rows[o]!==e){this.rows[o]=e;for(let s=0;s<4;s++){const n=(o+s*Ue)*4;this.data[n+1]=-1}}}update(e,o,s=0){if(!o.tyres)return;const n=o.time,i=Math.round(e*qs);if((n<this.lastTime||Math.abs(i-(this.center??i))>Ue/2)&&this.clear(),this.window.set(e,n),n===this.lastTime&&i===this.center)return;const a=o.tyres===this.contacts||o.penalty!==void 0&&o.penalty===this.penalty;if(this.penalty=o.penalty,this.contacts=o.tyres,this.center!==null){const h=Math.sign(i-this.center);for(let c=this.center;c!==i;c+=h)this.invalidate(c+h*(Ue/2))}const r=this.data;for(let h=0;h<4;h++){const c=o.tyres[h],l=this.previous[h],f=c.station==null?null:c.station-s;if(f==null||!Number.isFinite(c.across))continue;const d=c.across,u=f*qs,p=u-l.s,m=Math.abs((c.vx??0)-c.speed)+Math.abs(c.vy??0)*.72,g=lt((c.normal-.091)*1.46,0,1),y=Ce.smoothstep(m,.88,7.1),x=g*(y*(1-c.loose*.57)+c.loose*(.51+.26*c.wet)),w=g*(.38*c.wet+.62*c.water)*lt((o.speed-3)/46,0,1);if(a&&l.defined&&Math.abs(p)<115&&n-l.at<.29&&Math.abs(p)>1e-4){const b=Math.sign(p),k=b>0?Math.floor(l.s)+1:Math.ceil(l.s)-1;for(let z=k;b*(u-z)>=0;z+=b){this.invalidate(z);const M=((z&Vs)+h*Ue)*4,C=lt((z-l.s)/p,0,1),S=me(l.x,d,C),_=r[M+1]>=0&&Math.abs(r[M]-S)<.04?r[M+2]:0;r[M]=S,r[M+1]=me(l.at,n,C),r[M+2]=Math.max(_,me(l.scrub,x,C)),r[M+3]=me(l.liquid,w,C)}}l.s=u,l.x=d,l.scrub=x,l.liquid=w,l.at=n,l.defined=!0}this.lastTime=n,this.center=i,this.map.needsUpdate=!0}dispose(){this.map.dispose()}}const M3=`
  uniform highp sampler2D tyrePaths;
  uniform vec2 trackWindow;
  vec3 readPath(vec2 at,float width){
    float along=at.y*${qs}.;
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
      float sx=(a.x-b.x)*${qs}.;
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
`,k3={asphalt:["/road/asphalt_02_diff.webp","/road/asphalt_02_nor_gl.webp","/road/road_damaged_2_diff.webp","/road/road_damaged_2_nor_gl.webp","/road/worn_asphalt_diff.webp","/road/worn_asphalt_nor_gl.webp"],mixed:["/road/asphalt_02_diff.webp","/road/asphalt_02_nor_gl.webp","/road/rocky_trail_diff.webp","/road/rocky_trail_nor_gl.webp","/road/leaf_scattered_gravel_diff.webp","/road/leaf_scattered_gravel_nor_gl.webp"],gravel:["/road/brown_mud_rocks_01_diff.webp","/road/brown_mud_rocks_01_nor_gl.webp","/road/rocky_trail_diff.webp","/road/rocky_trail_nor_gl.webp","/road/leaf_scattered_gravel_diff.webp","/road/leaf_scattered_gravel_nor_gl.webp","/road/mud_forest_diff.webp","/road/mud_forest_nor_gl.webp"]};function z3(){const e=new Uint8Array(1048576),o=ot(1312);for(let n=0;n<512;n++)for(let i=0;i<512;i++){const a=4*(i+n*512),r=i/512,h=n/512;let c=0,l=.49;for(let f=4;f<=256;f*=2,l*=.52)c+=W(r*f,h*f,f-1)*l;e[a]=255*c,e[a+1]=255*W(r*8,h*8,7),e[a+2]=255*W(r*32,h*32,31),e[a+3]=255*o()}const s=new le(e,512,512);return s.wrapS=s.wrapT=Qt,s.minFilter=fe,s.magFilter=Et,s.generateMipmaps=!0,s.needsUpdate=!0,s}const S3=`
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
            laid*=mix(vec3(1.),AGED_LINE,smoothstep(.3,.6,1.-laid.b/max(laid.r,.001)));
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
`;function A3(t,e){const o=new ao(t.loader),s=k3[t.andes&&t.track.surface!=="asphalt"?"mixed":t.track.surface].map((d,u)=>{const p=o.load(d);return p.wrapS=p.wrapT=Qt,p.anisotropy=u<2?8:4,u%2===0&&(p.colorSpace=Zt),p}),n=z3();let i;if(e&&!t.track.layby){const{bytes:d,width:u,height:p}=u2(t.track);i=new le(d,u,p,ea),i.minFilter=i.magFilter=Et,i.needsUpdate=!0}const a=t.paths=t.track.layby?null:new da,r=new kt({map:s[0],normalMap:s[1],vertexColors:!0,normalScale:new mt().setScalar(t.forest?.74:.82),roughness:t.forest?.91:.84,metalness:0});r.defines={...r.defines},e&&(r.defines.RAIN=1),t.gravel&&(r.defines.GRAVEL=1),t.steppe&&(r.defines.LOESS=1),t.track.layby&&(r.defines.UNMARKED=1),t.alpine&&(r.defines.CENTRE_LINE=1),t.gorge&&(r.defines.TUNNEL=1),t.andes&&(r.defines.ANDES=1);const h=t.andes?t.trackMaterials.loose():[],c=t.andes?t.trackMaterials.paved():[];c.length&&(r.defines.PAVED=c.map(d=>"slice=="+d.toFixed(1)).join("||"));const l=t.andes?t.trackMaterials.hillPaved():[];l.length&&Object.assign(r.defines,{HILL_PAVED:l.map(d=>"slice=="+d.toFixed(1)).join("||"),HILL_TONE:t.track.land==="septima"?`(slice==${t.trackMaterials.country().toFixed(1)}?vec3(1.8,1.62,1.58):vec3(1.33,1.18,1.09))`:t.track.grazed?"vec3(.95,.885,.83)":"vec3(1.05,.985,.88)"}),l.length&&(t.track.grazed||t.track.land==="septima")&&(r.defines.AGED_LINE=t.track.grazed?"vec3(.84,.72,1.35)":"vec3(.78,.77,1.3)");const f=t.track.land==="septima"?t.trackMaterials.patched():-1;return f>=0&&(r.defines.PATCHED=f.toFixed(1)),h.length&&(r.defines.LOOSE=h.map(d=>"slice=="+d.toFixed(1)).join("||")),r.onBeforeCompile=d=>{It(d,t,.76),a&&Object.assign(d.uniforms,a.uniforms),Object.assign(d.uniforms,t.lampUniforms,{weatherWetness:{value:t.climate.wetness},bridgeSpan:{value:new mt(...t.track.bridge||[1e5,-1e5])},silt:{value:s[6]},siltN:{value:s[7]},gallerySpan:{value:new mt(...t.track.gallery||[1e5,-1e5])},repairs:{value:s[2]},repairNormals:{value:s[3]},debris:{value:s[4]},debrisNormals:{value:s[5]},weather:{value:n},halfWidth:{value:t.andes?60:t.track.width*.5}}),e&&(Object.assign(d.uniforms,e.uniforms),d.vertexShader=`varying vec2 roadGrade;
attribute vec2 grade;
`+d.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 roadGrade=grade;`)),d.vertexShader=`varying vec3 vBed;
attribute vec3 bed;
attribute vec3 damage;
varying vec3 vDamage;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBed=bed;vDamage=damage;`),t.andes&&(d.uniforms.layers={value:t.trackMaterials.asphalt()},d.vertexShader=`varying vec3 vPave;
attribute vec3 pave;
`+d.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vPave=pave;`)),i&&(d.uniforms.ponds={value:i}),d.fragmentShader=p2(t)+S3+(i?m2:"")+(a?M3:"")+d.fragmentShader.replace("#include <map_fragment>",_3).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=mix(roughness+.13*(fine.b-.5),.29+.17*fine.r,wet);
        #ifdef GRAVEL
          roughnessFactor+=.22*(1.-rut*.52);
          roughnessFactor=mix(roughnessFactor,.24,joint);
        #endif
        roughnessFactor=clamp(mix(roughnessFactor,.093+.048*fine.r,water)+.1*paint,.085,1.);
      `).replace("#include <normal_fragment_maps>",C3).replace("#include <opaque_fragment>",P3+`
#include <opaque_fragment>`)},r.addEventListener("dispose",()=>{a?.dispose(),i?.dispose();for(const d of s.slice(2))d.dispose();n.dispose()}),r}function Rr(t,e,o,s,n){const{bowl:i,rim:a,depth:r,lip:h}=v2(t,e,o,n),c=s-r+h,l=i>0?$(-.002,.005,t.level-c):0;return{y:i>0?Math.max(c,Math.min(s,t.level)):c,bowl:i,rim:a,pool:l}}function ri(t,e,o,s,n,i){const a=t.slice();for(const r of e)for(let h=-14;h<=14;h++){const c=r[o]+h*r[s]*.12;c>n+.003&&c<i-.003&&!t.some(l=>Math.abs(l-c)<.002)&&a.push(c)}return a.sort((r,h)=>r-h),a.filter((r,h)=>!h||r-a[h-1]>.002)}function D3(t,e,o,s){const n=s-e.length;let i=0,a=0;for(;i+1<e.length||a+1<o.length;)a+1===o.length||i+1<e.length&&e[i]+e[i+1]<=o[a]+o[a+1]?(t.push(n+i,n+i+1,s+a),i++):(t.push(s+a,n+i,s+a+1),a++)}function T3(t,e,o){const{track:s,gravel:n}=t,i=ot(Math.round(1024*o.s)),a=s.width*.5;function r(c,l){const f=o.d+Math.cos(c)*l*o.a,d=o.s+Math.sin(c)*l*o.b,u=X(s.sample(d),f,Qo(f,d,a,n)),p=Rr(o,f,d,u.y,n);return u.y=p.y,p.pool>.25?null:u}const h=Math.round(24+180*o.depth);for(let c=0;c<h;c++){const l=i()*Math.PI*2,f=r(l,.78+i()**1.5*.92);if(!f)continue;const d=.005+i()**2*.026,u=J(n?9532502:7829109,.23+i()**2*1.14),p=e.pos.length/3;e.pos.push(f.x,f.y+d*.7,f.z),e.col.push(u.r,u.g,u.b);for(let m=0;m<4;m++){const g=l+m*Math.PI*.5,y=d*(.55+.67*i());e.pos.push(f.x+Math.cos(g)*y,f.y-.002,f.z+Math.sin(g)*y),e.col.push(u.r*.43,u.g*.43,u.b*.43),e.idx.push(p,p+(m+1)%4+1,p+m+1)}}if(!n)for(let c=0;c<5;c++){let l=i()*Math.PI*2;const f=.26+i()*.61;let d;for(let u=0;u<=6;u++){l+=(i()-.5)*.117;const p=r(l,1.02+u*f/6);if(!p)break;const m=e.pos.length/3,g=.008*(1-u/6);for(const y of[-1,1])e.pos.push(p.x+Math.sin(l)*g*y,p.y+.0027,p.z+Math.cos(l)*g*y),e.col.push(.013,.012,.011);d!==void 0&&e.idx.push(d,d+1,m,m,d+1,m+1),d=m}}}function j3(t){const{track:e,gravel:o}=t,s=e.width*.5,n=t.shallows=t.climate.wetness>0?new h2(e):null,i=A3(t,n);if(t.andes)return W0(t,i,n);const a=d2(e,!!n),r=ot(1321),h=new xt({vertexColors:!0,side:it}),c=o?36:14,l=Array.from({length:c+1},(u,p)=>s*(2*p/c-1)),f=[-s-2.4,-s-1.6,-s-.93,-s-.32,...l,s+.32,s+.93,s+1.6,s+2.4];function d(u,p){const m=[],g=[],y=[],x=[],w=[],v=[],b=[],k=a.filter(D=>D.s+D.b*1.72>=u&&D.s-D.b*1.72<=p),z=ri(Array.from({length:p-u+1},(D,A)=>u+A),k,"s","b",u,p);for(const D of e.bridge||[])for(const A of[-.25,-.15,-.095,-.048,.048,.095,.15,.25])D+A>u&&D+A<p&&z.push(D+A);e.bridge&&z.sort((D,A)=>D-A);const M={pos:[],idx:[],col:[]};let C;for(const D of z){const A=e.sample(D),T=k.filter(F=>Math.abs(F.s-D)<F.b*1.71),j=T.length?ri(f,T,"d","a",-s,s):f;C&&D3(g,C,j,m.length/3),C=j;for(const F of j){const R=Math.abs(F)<=s?4+(F/s+1)*c*.5:f.indexOf(F),U=X(A,F),B=Math.abs(F)-s,E=g2(D,F,s,o);if(e.layby){const q=((F+1.44-.13*Math.sin(1.6*D))/1.37)**2+((D-1.08)/4.2)**2;E.level+=.024+.239*(1-$(.34,1.32,q)),E.height*=.27}if(v.push(E.rut,E.level,E.trace),n){const q=Math.cos(A.heading),V=Math.sin(A.heading),G=A.bank-(e.layby?0:.04*F/(s*s));b.push(-q*G-V*A.slope,q*A.slope-V*G)}if(B>0){const q=Qo(Math.sign(F)*s,D,s,o),V=e.bridge,G=V?$(-1.5,0,Math.min(D-V[0],V[1]-D)):0,O=tt(B,.68*B,G);G>0&&U.copy(X(A,Math.sign(F)*(s+O))),U.y=tt(U.y+q-.028*O,t.ground(U.x,U.z)-.04,$(.5,2.22,O)*(1-G))}else U.y+=E.height+x2(e,D);const I=J(16777215,.82+W(D*.08,R*.65)*.23+W(D*.38,R*.76)*.12);if(B>0&&I.lerp(J(o?6904384:10196321),$(.45,2.3,B)*.85),o){const q=W(D*.062+F*.11,F*.21-D*.028),V=$(.15,.83,W(D*.017,1));I.multiplyScalar(.96+.12*W(D*.2,R)-.42*q*V)}const N=T.find(q=>Math.abs(F-q.d)<1.68*q.a);if(N){const q=Rr(N,F,D,U.y,o),V=t.ground(U.x,U.z)+.004;U.y=Math.max(Math.min(V,U.y),q.y),w.push(q.bowl,q.rim,q.pool)}else w.push(0,0,0);m.push(U.x,U.y,U.z),y.push(I.r,I.g,I.b),x.push(F,D)}if(!Number.isInteger(D))continue;const L=(o?12:5)*W(D*.14,12);for(let F=0;F<L;F++){const R=r()<.5?1:-1,U=R*(s+.18-r()**2*(o?1.15:.49)),B=Math.min(s,Math.abs(U))*R,E=r()-.5,I=X(A,U,Qo(B,D,s,o)+.008,E),N=o&&r()<.65,q=J(N?r()<.65?9986343:11632950:8747113,.44+r()*.84),V=(.011+r()**2*.038)*(N?1.6:1),G=r()*6.28,O=Math.sin(G)*V,H=Math.cos(G)*V;if(k.some(Z=>Math.hypot((D+E-Z.s)/Z.b,(U-Z.d)/Z.a)<1.17))continue;const Y=M.pos.length/3;for(const[Z,nt,Q]of[[-1,0,0],[.1,.56,0],[.05,0,N?.14:.45],[1,0,.03],[-.1,-.46,0]]){const ct=Q>0?1:.64;M.pos.push(I.x+O*Z+H*nt,I.y+Q*V,I.z+H*Z-O*nt),M.col.push(q.r*ct,q.g*ct,q.b*ct)}M.idx.push(Y,Y+1,Y+2,Y+1,Y+3,Y+2,Y+3,Y+4,Y+2,Y+4,Y,Y+2)}}for(const D of k)D.s>=u&&D.s<p&&T3(t,M,D);const S=ut(m,g,y,x);S.setAttribute("bed",new wt(v,3)),n&&S.setAttribute("grade",new wt(b,2)),S.setAttribute("damage",new wt(w,3));const _=new et(S,i);_.name="Road surface",_.receiveShadow=!0,t.put(_,t.range,!0);const P=new et(ut(M.pos,M.idx,M.col),h);P.receiveShadow=!0,t.put(P,42)}for(let u=-82;u<e.length+88;u+=184)d(u,Math.min(e.length+88,u+184));e.layby||(d(-Ds,-82),d(e.length+88,e.length+Ds)),o||F3(t)}function F3(t){const e=[],o=[],s=[];for(const r of t.track.notes){if(r.severity>4)continue;const h=t.rand,c=r.dir==="right"?1:-1,l=c*(.4+h()*.86),f=r.s-5-h()*9,d=8+Math.round(h()*28);for(let u of[-1,1])for(let p=0;p<=d;p++){const m=p/d,g=u*.694+l*($(.05,1,m)-.73)+c*.08*m,y=t.track.sample(f+p);for(const v of[-1,1]){const b=g+.088*v,k=X(y,b,.007+Qo(b,f+p,t.track.width*.5,!1));e.push(k.x,k.y,k.z),s.push(v>0?1:0,m)}const x=e.length/3-4,w=t.track.potholes?.some(v=>Math.abs(v.s-(f+p-.5))<v.b+.5&&Math.abs(v.d-g)<v.a+.14);p&&!w&&o.push(x,x+1,x+2,x+1,x+3,x+2)}}if(!e.length)return;const n=De(32,128,(r,h,c)=>{for(let l=0;l<c;l++)for(let f=0;f<h;f++){const d=(.46+Math.sin(l*Math.PI/c)*.54)*Math.min(1,l/12,(c-l)/25)*Math.sin(f*Math.PI/h)**.32;r.fillStyle="rgba(16,14,12,"+d*(f%7===0?.34:.9)+")",r.fillRect(f,l,1,1)}},!1),i=new se({map:n,transparent:!0,opacity:.22,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),a=new et(ut(e,o,null,s),i);t.group.add(a)}const ua=8,pa=10,Br=9,xn=7,vn=14,Kt=512;function ds(t,e,o,s,n,i,a,r){const h=Math.sin(s),c=Math.cos(s),l=e+h*n,f=o-c*n,d=c*i*.5,u=h*i*.5,p=(e+l)/2+c*a,m=(o+f)/2+h*a;t.fillStyle=`rgb(${r.map(g=>Math.round(at(g,0,255))).join()})`,t.beginPath(),t.moveTo(e,o),t.quadraticCurveTo(p-d*2,m-u*2,l,f),t.quadraticCurveTo(p+d*2,m+u*2,e,o),t.fill()}function L3(t,e,o,s){t.strokeStyle="#5d4f3d",t.lineWidth=s,t.lineCap="round",t.beginPath(),t.moveTo(...e),t.lineTo(...o),t.stroke()}const ci=(t,e)=>[t*e[0],t*e[1],t*e[2]];function R3(t,e,o){const s=[],n=[[.9,1,.95],[.95,1,.84],[.9,1,.82],[.97,1,.84]][o],i=[11,15,13,14][o];for(let a=0;a<i;a++){const r=(a+e())/i,h=a%2?1:-1,c=Kt*(.97-.72*r),l=Kt/2+(e()-.5)*26,f=Kt*(.19+.27*Math.sin(Math.PI*at(.18+.74*r,0,1)))*(.6+.55*e()),d=h*(1.25-.95*r)+(e()-.5)*.5,u=l+Math.sin(d)*f,p=c-Math.cos(d)*f*.72;L3(t,[Kt/2+(l-Kt/2)*.3,Math.min(Kt-2,c+18)],[tt(l,u,.9),tt(c,p,.9)],o?2.2:2.8);const m=[22,34,26,30][o];for(let g=0;g<m;g++){const y=.12+.88*(g+e())/m,x=tt(l,u,y)+(e()-.5)*15,w=tt(c,p,y)+(e()-.5)*15,v=e(),b=(70+104*v+34*(1-w/Kt))*(e()<.07?1.25:1);s.push([v,x,w,b,d])}}s.sort((a,r)=>a[0]-r[0]);for(const[,a,r,h,c]of s){const l=ci(h,n);if(o===0){const f=Math.PI+(e()-.5)*1.15;ds(t,a,r,f,40+30*e(),8+4*e(),(e()-.5)*16,l)}else if(o===1){const f=c+(e()-.5)*2.2,d=22+14*e();for(let u=0;u<7;u++){const p=u/7,m=a+Math.sin(f)*d*p,g=r-Math.cos(f)*d*p;for(const y of[-1,1])ds(t,m,g,f+y*(1.05-.3*p),11*(1-.55*p),3,0,l)}}else if(o===2){const f=c+(e()-.5)*2.4;for(let d=-1;d<=1;d++)ds(t,a,r,f+d*.72,(d?17:23)*(.8+.4*e()),8.5+2*e(),0,ci(h*(1-.09*Math.abs(d)),n))}else ds(t,a,r,c+(e()-.5)*3,15+10*e(),10+3*e(),0,l)}}let bn;function B3(t){if(!Dt)return t.texture("/ground/hojas.webp");if(!bn){const o=ot(40417),s=Dt?.5:1;bn=De(4*Kt*s,2*Kt*s,n=>{n.scale(s,s);for(let i=0;i<2;i++)for(let a=0;a<4;a++)n.save(),n.translate(a*Kt,i*Kt),n.beginPath(),n.rect(3,3,Kt-6,Kt-6),n.clip(),R3(n,o,a),n.restore()},!1).image}const e=new oa(bn);return e.colorSpace=Zt,e}let de;function U3(){if(de)return de;const t=Dt?128:256,e=ot(70411),o=new Float32Array(t*t),s=new Float32Array(t*t).fill(.3);for(let r=0;r<620;r++){const h=e()*t,c=e()*t,l=e()*rt,f=t*(.022+.022*e()),d=f*(.34+.2*e()),u=r/620,p=.25+.5*u+.3*(e()-.5),m=Math.cos(l),g=Math.sin(l),y=Math.ceil(f);for(let x=-y;x<=y;x++)for(let w=-y;w<=y;w++){const v=((w*m+x*g)/f)**2+((x*m-w*g)/d)**2;if(v>1)continue;const b=(Math.floor(c+x)+t)%t*t+(Math.floor(h+w)+t)%t;o[b]=1,s[b]=p*(1-.25*v)}}const n=r=>r.reduce((h,c)=>h+c,0)/r.length,i=[n(o),n(s)],a=new Uint8Array(t*t*4);for(let r=0;r<t*t;r++)a.set([o[r]-i[0],s[r]-i[1],0,.5].map(h=>255*at(h+.5,0,1)),4*r);return de=new le(a,t,t),de.wrapS=de.wrapT=Qt,de.minFilter=fe,de.magFilter=Et,de.generateMipmaps=!0,de.needsUpdate=!0,de}const te=K,Le={gum(t,e){const o=[];for(let n=0;n<11;n++){const i=(n+.6*t())/11,a=tt(.42,.93,i),r=n*2.4+t()*1.1,h=(.3-.17*i)*(.3+.95*t())*e;o.push([Math.cos(r)*h,a+(t()-.5)*.05,Math.sin(r)*h,.058+.05*t(),.06+.04*t()])}return o},dome(t,e,o,s=.5,n=.75){const i=[];for(let r=0;r<7;r++){const h=r*2.4+t()*.9,c=(r+.3+.5*t())/7,l=(1-.55*c*c)*(1-s*.5*t()),f=r<4?4:3;for(let d=0;d<f;d++){const u=(d+1)/f,p=.048+.05*t(),m=h+(t()-.5)*1.3*u,g=(e-p)*l*(.42+.58*u),y=tt(o+.1,.8,c)+.16*u*(.4+.9*t());i.push([Math.cos(m)*g,Math.min(y,1-p*n),Math.sin(m)*g,p*1.25,p*n])}}return i.push([.03*(t()-.5),.9,.03*(t()-.5),.1,.08]),i},thicket(t,e,o=8){const s=[],n=t()*rt;for(let i=0;i<o;i++){const a=i*2.4+t()*1.2,r=e*(.25+.75*Math.sqrt((i+.5)/o))*(.75+.3*Math.cos(a-n)),h=(.5+.45*t())*(1-.45*(r/e)**2);for(let c=.1;c<h;c+=.19)s.push([Math.cos(a)*r*(1-.3*c),c,Math.sin(a)*r*(1-.3*c),e*(.3+.1*t()),.16])}for(let i=0;i<4;i++){const a=t()*rt,r=e*.6*t();s.push([Math.cos(a)*r,.84+.08*t(),Math.sin(a)*r,.1+.05*t(),.1])}return s}};function Re({seed:t,aspect:e,cell:o,tufts:s,bare:n,thick:i,cards:a=20,size:r=1.5,hang:h=0,lean:c=.03,pale:l=1,inner:f=.6,twiggy:d=!1}){const u=ot(t),p={pos:[],uv:[],col:[],idx:[]},m={pos:[],uv:[],col:[],idx:[]},g=s(u),y=(u()-.5)*c*2,x=(u()-.5)*c*2,w=S=>new te(y*S*S+Math.sin(7*S)*c*.14,S,x*S*S);function v(S,_,P,D,A,T,j){const L=p.pos.length/3,F=_.clone().sub(S).normalize(),R=new te().crossVectors(F,Math.abs(F.y)>.94?new te(0,0,1):new te(0,1,0)).normalize(),U=new te().crossVectors(F,R);for(let B=0;B<=A;B++){const E=rt*B/A,I=R.clone().multiplyScalar(Math.cos(E)).addScaledVector(U,Math.sin(E));for(const[N,q,V]of[[S,P,T],[_,D,j]])p.pos.push(...N.clone().addScaledVector(I,q).toArray()),p.uv.push(B/A,N.y*7),p.col.push(V,V,V);if(B){const N=L+2*B;p.idx.push(N-2,N,N-1,N-1,N,N+1)}}}const b=[-.05,.03,.2,.4,.6,.8,.95].map(S=>[S,i*(S<0?1.7:S<.1?1.15:1)*(1.02-.9*Math.max(0,S))]);for(let S=1;S<b.length;S++){const[_,P]=b[S],[D,A]=b[S-1];v(w(D),w(_),A,P,d?4:7,l*(_>n+.15?.55:.95),l*(_>n?.5:.95))}const k=Math.max(...g.map(([S,,_])=>Math.hypot(S,_)));for(const[S,_,P,D,A]of g){const T=w(_).add(new te(S,0,P)),j=Math.hypot(S,P),L=w(Math.max(n*(.9+.4*u()),_-j*(.75+.4*u())-.03)),F=L.clone().lerp(T,.5);F.y-=j*.09,d?v(L,T,i*.42,i*.1,3,l*.6,l*.5):(v(L,F,i*.42,i*.26,4,l*.62,l*.56),v(F,T,i*.26,i*.08,3,l*.56,l*.5));const U=(.64+.5*at(.34+.5*(_-n)/(1-n)+.3*j/Math.max(.01,k),0,1))*(.86+.28*u());for(let B=0;B<a;B++){const E=1-2*(B+.5)/a,I=B*2.39996+u()*.7,N=Math.sqrt(1-E*E),q=new te(N*Math.cos(I),E,N*Math.sin(I)),V=.45+.55*Math.sqrt(u()),G=T.clone().add(new te(q.x*D*V,q.y*A*V,q.z*D*V)),O=q.clone().multiplyScalar(.9).add(new te(0,h?-.1:.55,0)).add(new te(u()-.5,u()-.5,u()-.5).multiplyScalar(.9)).normalize();h&&O.set(O.x*.5,1,O.z*.5).normalize();const H=new te().crossVectors(O,new te(u()-.5,u()-.5,u()-.5)).normalize(),Y=D*r*(.72+.5*u()),Z=m.pos.length/3,nt=Math.floor(0+o),Q=Math.floor(u()*2),ct=u()<.5?-1:1;for(const[st,vt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const ft=G.clone().addScaledVector(H,st*Y*.5).addScaledVector(O,vt*Y*.5);m.pos.push(...ft.toArray()),m.uv.push((nt+.5+st*ct*.49)/4,(Q+.5+vt*.49)/2);const zt=at(.5+.5*(ft.y-T.y)/(A*1.15),0,1),_t=at(ft.distanceTo(T)/(D*1.3),0,1),bt=U*(f+(1-f)*(.72*zt+.28*_t))*1.3;m.col.push(bt,bt,bt)}m.idx.push(Z,Z+1,Z+2,Z,Z+2,Z+3)}}const z=({pos:S,uv:_,col:P,idx:D})=>ut(S,D,P,_),M={aspect:e,wood:z(p),crown:z(m),layered:!0,atlas:2};let C=1;for(let S=1;S<m.pos.length;S+=3)C=Math.min(C,m.pos[S]);return M.foot=C,M}function Be(t){let e=0;for(const s of[t.crown,t.wood]){const n=s.attributes.position;for(let i=0;i<n.count;i++)e=Math.max(e,Math.hypot(n.getX(i),n.getZ(i)))}const o=Math.min(1,t.aspect*.49/e);if(o<1)for(const s of[t.crown,t.wood])s.scale(o,1,o),s.computeBoundingSphere();return t}let yn;function I3(t){return yn||(yn={4:Be(Re({seed:411,aspect:1.18,cell:1,bare:.27,thick:.013,cards:13,size:1.5,lean:.07,tufts:e=>Le.dome(e,.53,.27,.9,.6)})),6:Be(Re({seed:6023,aspect:.95,cell:2,bare:.24,thick:.0125,cards:13,size:1.5,tufts:e=>Le.dome(e,.42,.22,.5)})),11:Be(Re({seed:1107,aspect:1.25,cell:3,bare:.1,thick:.012,cards:13,size:1.5,lean:.05,tufts:e=>Le.dome(e,.53,.07,.8)})),12:Be(Re({seed:1213,aspect:.66,cell:1,bare:.27,thick:.0115,cards:13,size:1.5,tufts:e=>Le.dome(e,.34,.25,.8,.8)})),[ua]:Be(Re({seed:811,aspect:.66,cell:0,bare:.38,thick:.0095,cards:13,size:1.8,hang:1,lean:.04,pale:1.9,inner:.42,tufts:e=>Le.gum(e,1)})),[pa]:Be(Re({seed:1021,aspect:.56,cell:0,bare:.34,thick:.0085,cards:13,size:1.7,hang:1,lean:.025,pale:1.8,inner:.42,tufts:e=>Le.gum(e,.8)})),[xn]:Be(Re({seed:719,aspect:t[xn].aspect,cell:3,bare:.04,thick:.01,cards:12,size:1.15,inner:.5,twiggy:!0,tufts:e=>Le.thicket(e,t[xn].aspect*.4)})),[vn]:Be(Re({seed:1423,aspect:t[vn].aspect,cell:2,bare:.04,thick:.01,cards:12,size:1.15,inner:.5,twiggy:!0,tufts:e=>Le.thicket(e,t[vn].aspect*.4,9)}))}),t.map((e,o)=>yn[o]||e)}function E3(t){const e=[-.12,.2,.6,1.075],o=[.12,.12,.12,.12];for(const s of[t.crown,t.wood]){const n=s.attributes.position;for(let i=0;i<n.count;i++){const a=n.getY(i),r=Math.hypot(n.getX(i),n.getZ(i))/t.aspect*2+.05;for(let h=0;h<3;h++)a>=e[h]-.02&&a<=e[h+1]+.02&&(o[h]=Math.max(o[h],Math.min(1,r)),o[h+1]=Math.max(o[h+1],Math.min(1,r)))}}return new Gt(...o)}function Ur(t,e,o,s,n){return t<3?o<.25+.5*s?Br:t:(t===4||t===6||t===12)&&!n&&e>11&&o<.2+.7*s?o*7%1<.5?ua:pa:t}const V3=[[22,62,87,49],[26,60,88,47],[22,61,89,70],[42,94,82,44],[18,28,100,77],[18,89,79,34],[18,67,99,69],[63,82,91,91],[18,100,68,30],[61,96,65,24],[18,88,88,37],[18,80,96,58],[18,81,93,74],[20,20,100,75],[45,77,73,73],[61,83,81,72]];function Ns(t){if(!t)return new Lt(1,1.42).translate(0,.577,0);const e=new Lt(1,1.42,1,3),o=[1.075,.6,.2,-.12],s=e.attributes.position;for(let n=0;n<s.count;n++)s.setY(n,o[n>>1]);return e}const li=V3.map(t=>new Gt(...t).multiplyScalar(.01));function q3(t,e,o){o&&(t.uniforms.crownWidths={value:e.models?li.map((n,i)=>e.models[i]?.atlas===2?E3(e.models[i]):n):li});const s=o?`
    int kind=int(cell.y)*2+(int(cell.x)/4);
    int row=3-gl_VertexID/2;
    card.x*=crownWidths[kind][row];
    if(kind==14&&row==3)card.y=1.158;
  `:"";t.vertexShader=`attribute vec2 cell; uniform vec4 crownWidths[16];
`+t.vertexShader.replace("#include <uv_vertex>",`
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
      vMapUv=(vec2(card.x+.5,card.y/1.42+.094)+cell)*vec2(.125,${(e.width/(4*e.height)).toFixed(5)});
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
    `)}function N3(t){const e=ot(845809),o=[],s=368,{route:n}=t.survey,i=[];if(n){const a=1100+s*.71,[r,h,c,l]=n.bounds.map(f=>Math.floor(f/s));for(let f=r-4;f<=h+4;f++)for(let d=c-4;d<=l+4;d++)n.distance((f+.5)*s,(d+.5)*s)<a&&i.push([f,d])}else for(let a=-4;a<4;a++)for(let r=-11;r<4;r++)i.push([a,r]);for(const[a,r]of i){const h=[],c=a*s,l=r*s,f=41,d=s/f;for(let u=0;u<f;u++)for(let p=0;p<f;p++){const m=c+(p+e())*d,g=l+(u+e())*d,y=n?n.distance(m,g):Math.hypot(m,Math.max(0,g,-g-2600));if(y>(n?1100:1530)||n&&y<250||t.survey.green&&!t.survey.green(m,g))continue;const x=Ii(t.survey,m,g),w=W(.014*m,.017*g),v=$(.3,.86,x+.26*w),b=$(.65,.89,w)*(.27+.6*W(.061*m,.056*g));if(e()>(t.survey.cover?x>.5?.92:.012:v+b))continue;const k=!n&&y<309?t.nearest(m,g).d:y;if(k<127||e()>(n?$(245,300,k):$(127,203,k)))continue;const z=(8.6+7.61*w+6*x+7*e())*(.78+.22*v),M=J(t.andes?w>.55?6257214:4941112:w>.58?6055996:5661004,.51+.57*e()),C=t.trees?.length>=14,S=t.andes?e()<.5?4:e()<.6?6:0:C&&e()<.72?e()<.533?8:e()<.68?9:10:e()<.48?0:e()<.67?1:2,_=t.ground(m,g)-.35,P=z*((C?1.03:1.17)+.54*e());t.survey.hills&&Ri(t.survey.hills,m,g,_+z)||h.push({x:m,y:_,z:g,h:z,pigment:M,width:P,kind:S,a:e()})}h.length&&o.push(h)}return o}function O3(t,e,o){const s=new Mt;for(const n of N3(t)){const i=Ns(t.trees?.length>=14),a=new io(new Float32Array(n.length*2),2);i.setAttribute("cell",a);const r=new Ht(i,o,n.length);for(let h=0;h<n.length;h++){const c=n[h],l=t.native?Ur(c.kind,c.h,c.a*7.3%1,W(c.x*.019,c.z*.023)):c.kind,f=c.width*e[l].aspect;a.setXY(h,l%2*4+Math.floor(c.a*4),Math.floor(l/2)),s.set(f,0,.039*c.h,c.x,0,c.h,0,c.y,0,0,0,c.z,0,0,0,1),r.setMatrixAt(h,s),r.setColorAt(h,c.pigment)}r.computeBoundingSphere(),r.layers.enable(gt),r.name="Mărișel • distant spruce",r.renderOrder=-9,r.userData.visor=800,t.put(r,1410,!0)}}function W3(t){const e=[[.42,.82,.59],[2.67,1,.48],[4.4,.74,.72]];let o=0,s=1;function n(r,h){const c=[],l=[],f=[],d=[],{position:u,color:p,uv:m}=r.attributes;for(const[g,y,x]of e){const w=c.length/3,v=Math.cos(g),b=Math.sin(g);for(let k=0;k<u.count;k++){const z=u.getX(k),M=u.getY(k),C=u.getZ(k),_=x*(1-(1-M)**3)+z*1.12,P=C*1.28+.09*M*M,D=v*_-b*P,A=b*_+v*P,T=y*M*(.36+.64*M)-.01;o=Math.max(o,Math.hypot(D,A)),h&&(s=Math.min(s,T)),c.push(D,T,A);const j=.58+.52*$(.06,.84,T);l.push(p.getX(k)*j,p.getY(k)*j,p.getZ(k)*j),f.push(m.getX(k),m.getY(k))}for(const k of r.index.array)d.push(w+k)}return ut(c,d,l,f)}const i=n(t.wood,!1),a=n(t.crown,!0);return{wood:i,crown:a,aspect:2.08*o,foot:s,layered:!0,atlas:t.atlas}}function G3(t,e,o){const s=ot(1367),{track:n,ground:i}=t,a=n.width*.5,r=(h,c,l,f,d)=>{const u=X(c,l*f,0,(s()-.5)*7.89),{x:p,z:m}=u;if(n.gallery&&h>n.gallery[0]-4&&h<n.gallery[1]+4&&l<14||h<26&&l<a+5.23||h>n.length-14&&l<a+6.46||t.cascade?.clear(p,m,3.8))return;const g=i(p,m),y=Math.hypot(i(p+1.1,m)-g,i(p,m+1.1)-g)/1.1;if(y>1.16)return;const x=W(m*.028+3*p*.004,g*.01),w=W(p*.068,m*.077)*.6+.4*W(p*.026,m*.019),v=W(p*.18,m*.213),b=w+.21*v-.25*y+.081*s(),k=n.startAltitude+g,z=1-$(1671,1789,k+52*(x-.51));if(d&&z<.23)return;if(l>13&&x>.41&&z>.12&&s()<z**.76&&b>.225){const A=1.28+z*(3.74+12.81*s());if(!o(p,m,.67+.097*A))return;const T=A<4.2?9:s()<.46?3:s()<.78?10:s()<.45?13:1,j=J(w>.57?5728074:5530714,.76+.62*s());e(u,T,A,A*(.78+.49*s()),j);return}if(d||b<.47||l>71||s()>1-$(1911,2070,k))return;const C=.47+(.49+1.91*(b-.47))*(.47+1.11*s()),S=C*(.41+.34*s());if(!o(p,m,.46+.11*S))return;const _=s()<.61,P=_?15:s()<.51?7:14,D=_?v>.43?4742201:6057543:v>.66?8938802:8557378;e(u,P,S,C*(.71+.39*s()),J(D,(.81+.55*s())*(_?1.32:1.04)))};for(let h=-53;h<n.length+95;h+=3.27){const c=n.sample(h);for(const l of[-1,1])for(let f=0;f<9;f++){const d=a+1.89+64*s()**1.95;r(h,c,d,l,!1)}if(h<1087)for(let l=0;l<15;l++)r(h,c,66+168*s(),Jo(h),!0)}}const Wo=K,so=48,$3={4:.32,6:.26,12:.31},Y3=(t,e)=>Math.floor(t/so)*65536+Math.floor(e/so),mo=.8,Ir=.064,Er=.32,Vr=.59,X3=(t,e=Vr)=>at(t*Ir+Er,e,1),qr=t=>t.native?.38:Vr,fi=t=>`clamp(h*${Ir}+${Er},${qr(t)},1.)`,H3=128,K3={minimum:128,low:128,medium:180,high:250,ultra:340};function Z3(t,e,o,s,n,i){const a=new co,r=new Ki(-4,4,o.height/(o.width*.25),0,.1,8);r.position.z=3;const h=new se({map:n,vertexColors:!0,side:it,alphaTest:.32,toneMapped:!1}),c=i.map(p=>new se({map:p,vertexColors:!0,side:it,alphaTest:.48,toneMapped:!1})),l=new se({map:s,vertexColors:!0,side:it,toneMapped:!1});for(const[p,m]of e.entries())if(m)for(let g=0;g<4;g++){const y=new Xt;y.position.set(-3.5+p%2*4+g,Math.floor(p/2)+.094,0),y.scale.set(1/m.aspect,1/1.42,1);for(const[x,w]of[[m.wood,l],[m.crown,m.layered?c[m.atlas]:h]]){const v=new et(x,w);v.rotation.y=g*rt/4,y.add(v)}a.add(y)}const f=t.getRenderTarget(),d=t.getClearColor(new ht),u=t.getClearAlpha();try{t.setRenderTarget(o),t.setClearColor(0,0),t.clear(),t.render(a,r)}finally{t.setRenderTarget(f),t.setClearColor(d,u),h.dispose(),l.dispose();for(const p of c)p.dispose()}}function Q3(t,e,o,s,n,i){const a=!!t.andes,r=!!t.native;r&&(i.clutter={value:U3()});const h=new xt({map:o,side:it,vertexColors:!0,transparent:!0,forceSinglePass:!0}),c=new xt({map:s,vertexColors:!0,transparent:!0}),l=new se({map:e.texture,side:it,transparent:!0,forceSinglePass:!0,depthWrite:a,alphaTest:.31}),f=new va({map:e.texture,side:it,transparent:!0,forceSinglePass:!0,colorWrite:!1,alphaTest:.31}),d=new va({depthPacking:b2,map:e.texture,side:it,alphaTest:.31}),u=y=>q3(y,e,t.trees?.length>=14);d.onBeforeCompile=u,f.onBeforeCompile=y=>{u(y),Object.assign(y.uniforms,i),y.vertexShader=`
      uniform int overlapCount;
      uniform vec3 eye;
      uniform float threshold,forestRange,shrubRange;
      varying float strength;
    `+y.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float reach=distance(instanceMatrix[3].xz,eye.xz);
      float h=instanceMatrix[1].y;
      float zone=threshold*${fi(t)};
      // Solid cards have already written their own depth.
      if(${a}||gl_InstanceID>=overlapCount||reach<.69*zone){
        gl_Position=vec4(0.,0.,2.,1.);
        return;
      }
      int species=int(cell.y)*2+(int(cell.x)/4);
      float limit=(species==7||species>=14)?shrubRange:forestRange;
      strength=smoothstep(.57*zone,.9226*zone,reach)*(1.-smoothstep(.79*limit,limit,reach));
    `),y.fragmentShader=`varying float strength;
`+y.fragmentShader.replace("#include <alphatest_fragment>",`
        diffuseColor.a*=strength;
        #include <alphatest_fragment>
      `)};function p(y,x,w,v=!1){const b=v?"gl_InstanceID<overlapCount":x?"lod<=0.":"lod>=1.";x&&(u(y),y.vertexShader=(r?`varying vec4 leafAt;
`:"")+`varying vec4 support;
`+y.vertexShader.replace("vMapUv=(vec2(card.x",`
          // The stem is often narrower than the last mip's coverage.
          float scaleX=instanceMatrix[0].x;
          support.xyz=vec3(card.x*scaleX,card.y,instanceMatrix[1].y);
          ${r?`leafAt=vec4(support.x+fract(instanceMatrix[3].x*.37)*9.,card.y*support.z+fract(instanceMatrix[3].z*.41)*9.,
            dot(canopySun,right),canopySun.y);`:""}
          vMapUv=(vec2(card.x`),y.fragmentShader=(r?`varying vec4 leafAt;uniform sampler2D clutter;uniform float sunStrength;
`:"")+`varying vec4 support;
`+y.fragmentShader),Object.assign(y.uniforms,i);const k=`
      varying float lod;
      ${v?"uniform int overlapCount;":""}
      uniform vec3 eye;
      uniform float threshold;
      uniform float forestRange,shrubRange;
      uniform float windTime;
      uniform vec3 skyFill;
      uniform vec3 canopySun;
      uniform float sunStrength;
    `,z=w?`
      float wind=windTime+dot(instanceMatrix[3].xz,vec2(.43,.64));
      float gust=sin(wind)*.005+sin(wind*2.7+position.z*19.)*.0015;
      transformed.x+=gust*position.y*position.y;
      transformed.z+=gust*.58*position.y;
    `:"",C=w||x?`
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
    `:"";y.vertexShader=k+y.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec3 rootToEye=instanceMatrix[3].xyz-eye;
        float reach=length(rootToEye.xz);
        float h=${x?"instanceMatrix[1].y":"length(instanceMatrix[1].xyz)"};
        float zone=threshold*${fi(t)};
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
          float limit=(species==7||species>=14)?shrubRange:forestRange;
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
        ${z}
        ${C}
      `),y.fragmentShader=`varying float lod; uniform float clearDepth;
`+y.fragmentShader.replace("#include <alphatest_fragment>",`
        // Blend the fringe, retaining depth writes for the rest. A fixed
        // screen-door pattern shimmers as the car passes each tree line.
        ${x?"diffuseColor.rgb/=max(.19,diffuseColor.a);":""}
        ${x&&r?`
          vec2 leaf=texture2D(clutter,leafAt.xy*.27).rg-.5;
          vec2 tuft=texture2D(clutter,leafAt.yx*vec2(.083,.071)).rg-.5;
          float crown=smoothstep(.16,.34,support.y);
          // Lit from the side of the sun: brighter than what stands towards it.
          vec2 toSun=leafAt.zw*vec2(.0042,.0042*${(e.width/(4*e.height)*8/1.42).toFixed(4)});
          vec4 ahead=texture2D(map,vMapUv+toSun);
          float relief=clamp(1.-ahead.a*(.55+.9*dot(ahead.rgb,vec3(.34))/max(.19,ahead.a)),-.4,.6);
          // What shows is mostly the bright part of the pattern: take that back.
          diffuseColor.rgb*=1.+crown*(1.2*leaf.g+.7*tuft.g+sunStrength*.4*relief-.24);
          diffuseColor.a+=crown*(1.*leaf.r+.45*tuft.r-.06)*smoothstep(.07,.42,diffuseColor.a);
        `:""}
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
          diffuseColor.rgb=mix(diffuseColor.rgb,${t.native?"vec3(.105,.092,.072)":"vec3(.042,.033,.019)"},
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
          ${r?x?"if(foliage<.42||.5+.5*leaf.r+.9*tuft.r<mix(1.25,-.25,smoothstep(.7,.88,lod)))discard;":"if(foliage<mix(.5,1.01,smoothstep(.84,.99,lod)))discard;":`if(foliage<${x?".42":".5"}||${x?"pattern>=swap":"pattern<swap"})discard;`}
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
      `),w&&(y.fragmentShader=`uniform float sunStrength;
`+y.fragmentShader.replace("#include <shadowmap_pars_fragment>",`
          #include <shadowmap_pars_fragment>
          #include <shadowmask_pars_fragment>
        `).replace("#include <opaque_fragment>",`
          float block=(1.-getShadowMask())*(1.-lod)*(.16+.48*sunStrength)${a?"*.6":""};
          outgoingLight=diffuseColor.rgb*(1.-block*vec3(1.09,1.,.87));
          #include <opaque_fragment>
        `)),x||dt(y,t,w?.93:1.04),(w||x)&&Ps(y,t)}c.onBeforeCompile=y=>p(y,!1,!1),h.onBeforeCompile=y=>p(y,!1,!0);const m=n.map(y=>{const x=h.clone();return x.map=y,x.onBeforeCompile=h.onBeforeCompile,x.customProgramCacheKey=()=>"canopy-sway"+a,x});l.onBeforeCompile=y=>p(y,!0,!1);const g=l.clone();return g.depthWrite=!0,g.onBeforeCompile=y=>p(y,!0,!1,!0),g.customProgramCacheKey=()=>"canopy-depth-colour-"+a+r+e.height,c.customProgramCacheKey=()=>"conifer-wood"+a,h.customProgramCacheKey=()=>"canopy-sway"+a,l.customProgramCacheKey=()=>"canopy-distance-"+a+r+e.height,d.customProgramCacheKey=()=>"canopy-shadow-"+e.height,f.customProgramCacheKey=()=>"canopy-depth-"+a+e.height,{crown:h,layers:m,trunk:c,far:l,outer:g,depth:d,silhouette:f}}function J3(t){const{forest:e,alpine:o,track:s,gorge:n,steppe:i}=t,a=ot(579+s.length),r=new Map,h=new Map,c=t.trees?.length>=14,l=s.width*.5,f=!!s.land,d=s.land==="septima",u=(x,w)=>Math.floor(x/3)*65536+Math.floor(w/3);function p(x,w,v){const b=u(x,w);for(let k=-1;k<=1;k++)for(let z=-1;z<=1;z++){const M=h.get(b+65536*k+z);if(M&&M.some(C=>(x-C.x)**2+(w-C.z)**2<v**2))return!1}return h.has(b)||h.set(b,[]),h.get(b).push({x,z:w}),!0}function m(x,w,v,b,k){const{x:z,z:M}=x;if(i&&t.bales?.some(N=>(N.x-z)**2+(N.z-M)**2<(v>4?9:2.27))||t.cascade?.clear(z,M,1.86)||t.hamlet?.clear(z,M,v>4?1.67:.7)||s.clearView?.(z,M)||t.creek?.clear(z,M)||t.plots?.clear(z,M,.81))return;for(const N of t.sightLines){const q=N.heading,V=z-N.x,G=M-N.z,O=V*Math.sin(q)-G*Math.cos(q);if(O>1.3||O<-11)continue;const H=V*Math.cos(q)+G*Math.sin(q);if(Math.abs(H)<N.width*.5+Math.min(1.7,b*.53))return}const C=(x.perch??t.ground(z,M))-(n?Math.min(.54,.048+.025*v):.014),S=x.r??a,_=rt*S(),P=(S()-.47)*(Fo(w)?.087:.19);let D=b*(.79+.41*S());const A=(.73+.54*S())*(w===7?1.18:1);if(x.gone)return;const T=t.nearest(z,M);if(t.hamlet&&(n5(z,M,T,v)||t.hamlet.rails?.clear(z,M,v>4?1.38:.48)))return;if(i){if(ml(T.s,T.lateral)||t.vines?.inside(z,M,v>4?2.45:.73))return;if(v>4){const{s:N,lateral:q}=T,V=N<730?-7.04:N>837&&N<1510||N>2490?7.04:0;if(V&&Math.abs(q-V)<5.4)return}}if(t.control&&t.control.extent(T)<(v>4?1.52:.26))return;if(n&&x.perch===void 0){if(T.s>317&&T.s<414&&T.d<10)return;if(T.s>1070&&T.s<2900){const N=T.s<1958==T.lateral>0;if(T.d<(N?9.32:6.25))return}}const j=w===7||w===14?1.06:v<6?1.58:2.17,L=x.surveyed&&v>4&&T.d<l+j+.4&&T.d>l+.75&&t.survey.green(z,M);if(T.d<l+j&&!s.layby&&!L)return;L&&(f||(v=Math.max(v,8.2)),!Fo(w)&&!f&&(w=4)),d&&x.surveyed&&v>1.9&&v<7&&T.d<l+22&&!Fo(w)&&(v+=2.8);const F=d&&v<15&&w>3;if(f&&x.surveyed&&v>4&&(w<8||d&&w===12)&&T.d<l+14){w=w%2||v<9?12:6;const N=v*(F?1.2:.85);b=Math.max(b,N),D=Math.max(D,N)}t.andes&&t.survey&&x.surveyed&&w===11&&T.d<l+6&&(w=6);const R=w===15?t.pine:t.trees?.[w];if(R&&!s.layby){if(t.plots&&v>2)for(const V of t.plots.sites){if(V.kind!=="cabin"||Math.abs(V.s-T.s)>43)continue;const G=z-V.x,O=M-V.z,H=V.y+8.81-C;if(H<R.foot*v||C+v<V.y)continue;const Y=Math.abs(G*V.u+O*V.v)-6.21,Z=Math.abs(G*V.v-O*V.u)-5.29,nt=Math.hypot(Math.max(0,Y),Math.max(0,Z))-.22-Math.abs(P)*Math.min(H,v),Q=Math.min(1,nt/(Math.max(b,D)*R.aspect*.5));if(Q<.38)return;b*=Q,D*=Q}const N=T.y-C+3.68,q=t.andes&&t.survey&&x.surveyed&&(!L||f)&&v>(f?4:5)&&!Fo(w)?$3[w]:0;if(q&&N/q<16&&T.d<l+12){v=Math.max(v,N/q),f&&(b=Math.max(b,v*(F?1.12:.8)),D=Math.max(D,v*(F?1.02:.72)));const V=at((T.d-l+2.4)/(Math.max(b,D)*R.aspect*.5),f?.8:.5,1);b*=V,D*=V}else if(Math.min(R.foot,.178)*v<N){const V=T.d-l-.26-Math.abs(P)*at(N,0,v),G=Math.max(b,D)*R.aspect*.5,O=Math.min(1,V/G);if(O<.42&&!L)return;b*=L?Math.max(.95,O):O,D*=L?Math.max(.95,O):O,R.foot<.141&&(v*=Math.sqrt(O))}}const U=Y3(z,M);r.has(U)||r.set(U,[]);const B=w===4||w===12,E=J(Fo(w)?15390924:B?16775668:16375749,A*(B?1.7:1.04));w!==7&&w<14&&x.perch===void 0&&v>2.65&&T.d<100&&t.course?.post({x:z,y:C,z:M},at(.013*v,.062,.36),v*.81,"tree");const I=x.screen?Br:x.gum&&t.native?Math.abs(z*7.31)%1<.5?ua:pa:t.native?Ur(w,v,(Math.sin(z*12.9898+M*78.233)*43758.5453%1+1)%1,W(z*.019,M*.023),d&&T.d<l+24||T.d<l+9):w;if(t.native&&x.gum)b=D=v*(.4+.1*(Math.abs(M*3.17)%1))/(R?.aspect??1);else if(t.native&&v>6&&!t.plots){const N=(R?.aspect??1)*.9,q=T.d-l-3.5,V=Math.min(v*(I===w?.62:.5),2*q)/N;b=Math.max(b,V*(I===w?1:.9)),D=Math.max(D,V*(I===w?.9:1))}t.native&&k.multiplyScalar(t.survey.cover&&!d&&!s.grazed?v>3?1.42:1.15:v>3?d?.86:s.grazed?.76:1.08:s.grazed||d?.88:1.12),r.get(U).push({x:z,y:C,z:M,kind:w,look:I,h:v,width:b,depth:D,lean:P,a:_,pigment:k,trunk:E})}const g=o?140:e?99:186;function y(x){if(s.layby||x>=0&&x<=s.length)return s.sample(x);const w=s.sample(at(x,0,s.length)),v=x-w.s;return w.x+=Math.sin(w.heading)*v,w.z-=Math.cos(w.heading)*v,w}if(t.andes&&t.survey)$0(t,m,a,W);else if(!o)for(let x=-133;x<s.length+163;x+=1.83){const w=y(x);for(const v of[-1,1]){const b=e?16:n?13:i?2:7;for(let k=0;k<b;k++){const z=(k+a())/b,M=l+(e?2.16:4)+z*g,C=X(w,M*v,0,(a()-.5)*(7+z*21)),{x:S,z:_}=C,P=W(.016*S,.018*_),D=W(.064*S,.052*_),A=W(x*.009+v*4,5.23+z);if(e){const I=(.32+.36*D+.47*P)*(.68+.46*A);if(a()>I||A<.235&&M<26)continue}else{const I=t.survey?Ii(t.survey,S,_):0;if(i&&(W(.009*S,.025*_)<.65||D<.63||t.ground(S,_)<t.waterLevel+1.4))continue;const N=at(2.66*P+.66*D-1.19)*(.56+.63*z);if(a()>Math.min(1,.84*N+.89*I+(n?.23:0)))continue}if(t.buildings.some(I=>(C.x-I.x)**2+(C.z-I.z)**2<(I.r+1.6)**2)||(M<34||M>52&&Math.abs(w.curvature)>.017)&&(x<0||x>s.length?Math.hypot(M,Math.max(0,-100-x,x-s.length-110)):t.nearest(S,_).d)<l+(e?2.21:n?2.56:4.71)||!p(S,_,e?2.41:n?3.58:4.12))continue;if(c&&!s.layby){const I=!e&&z<.23,N=W(S*.021+.36,_*.018),q=I&&t.hamlet?.near(S,_),V=i?0:n?.62+.48*P-.34*(1-z):e?.588+.41*D-.254*A-.105*(1-z):q?.11:I?.25+.33*D:.54+.34*P,G=a(),O=a(),H=G<V,Y=H?O<.19?0:O<.33?1:O<.42?2:O<.52?3:O<.723?8:O<.914?9:O<.986?10:13:O<.116?4:O<(q?.41:.636)?6:O<(q?.87:.76)?11:12,Z=at(.48*a()+.32*N+.18*D+.07*P),nt=(e?12.4:n?10.3:7.8)+(e?17:15.8)*Z,Q=H?Y===3?3.2+Z*10:Y===9?nt*(.41+.56*a()):nt:Y===11?3.3+6.6*Z:(q?4.7:6.4)+(e?13:10.73)*Z,ct=Q*(H?.79+.47*a():Y===4?.94+.62*a():.77+.434*a()),st=.61*W(S*.031,_*.037)+.39*a(),vt=(.668+.714*a())*(e?H?.88:1.37:H?.956:1.29),ft=H?Y===13?9070397:st>.62?6977098:st>.43?6123855:5466461:n?st>.78?12041561:st>.59?9479746:st>.395?7705665:5732408:i?st>.7?12696945:st>.53?10789974:9016392:e?st>.72?13258258:st>.535?14128935:st>.41?11903794:7768643:st>.78?11825191:st>.59?12031808:st>.395?9605952:6651975;m(C,Y,Q,ct,J(ft,vt));continue}const T=e?a()<.76+.47*D-.13*A:a()<at(D*1.35-.48),j=T?a()<.16?3:a()<(s.layby?.46:.29)?2:a()<.46?1:0:a()>.32?4:6,L=at(.39*a()+.46*P+.23*D),F=T?j===3?4+L*10:10.8+20*L:e?5+L*13:4+L*12.4,R=F*(T?.79+.47*a():e?.71+.53*a():.88+.77*a()),U=.59*W(S*.031,_*.037)+.41*a(),B=(.63+.59*a())*(e?1:T?.86:1.09),E=T?J(D>.47?6519656:6912081,B):J(U>.77?11825704:U>.57?12359222:U>.4?10263362:7899204,B);m(C,j,F,R,E)}}}if(!t.andes)for(let x=-48;x<s.length+70;x+=o?3.5:1.24){const w=y(x);for(const v of[-1,1]){const b=W(.065*x+v*42,.31);if(a()>(o?.52:e?1.25:n?1.49:i?.245:.84)*b)continue;const k=1+Math.floor(a()*(e?4:n?3:2));for(let z=0;z<k;z++){const M=l+1.41+a()**1.21*(e?9:o?6:8),C=X(w,M*v,0,(a()-.5)*5.7);if((x<10&&x>-10||x>s.length-8&&x<s.length+5)&&M<l+5.9||v>0&&x>33&&x<71&&M<l+4.4||t.buildings.some(F=>(C.x-F.x)**2+(C.z-F.z)**2<(F.r+.6)**2))continue;const S=!o&&a()<(e?.38:n?.31:i?0:.095)&&M>l+3,_=o?.22+.74*a():S?1.29+a()*5.28:.67+3.1*b*a(),P=_*(S?1.42:.93+.69*a()),D=W(C.x*.07,C.z*.07)*.74+.26*a(),A=n?D>.73?10333769:D>.58?8757301:D>.29?6982194:5339187:e&&!s.layby?D>.71?14177815:D>.584?14980916:D>.455?11118385:D>.32?9675338:6521907:D>.77?13668657:D>.61?12627266:D>.37?9871938:7702321,T=c&&W(C.x*1.05,C.z*1.73)>.57?14:7,j=o||!c?1.44:S?1.01:T===14?1.32:e?.798:.602,L=J(S?7702880:o?8618838:A,(.78+.74*a())*j);m(C,S?_<2.8?5:3:T,_,P,L)}}}if(n){const x=(v,b,k,z)=>{const M=z?1.16+4.4*a()**1.4:6.4+12.3*a(),C=a()<(z?.19:k>.74?.87:.42),S=C?z?3:a()<.46?1:8:z?a()<.28?14:7:a()<.43?6:11;p(v,b,z?1.64:3.26)&&m({x:v,z:b},S,M,M*(C?.67+.44*a():.84+.73*a()),J(C?5400648:z?a()<.5?7505977:9219387:8363592,.66+.74*a()))};let w=0;for(const v of t.creek.rows){if(w++%2)continue;const b=W(v.length*.044,.51);for(const k of[-1,1]){if(a()>.3+.77*b)continue;const z=k*(v.radius+.44+a()**1.84*8.46);x(v.x+z*v.dx,v.z+z*v.dz,b,Math.abs(z)<v.radius+2.25||a()<.38)}}for(let v=68;v<s.length-50;v+=1.17){const b=s.sample(v);for(const k of[-1,1]){if(v>1050&&v<2900&&k===(v<1958?1:-1))continue;const z=l+1.87+a()**1.23*19.76,M=X(b,z*k),C=t.ground(M.x,M.z),S=Math.hypot(t.ground(M.x+1,M.z)-C,t.ground(M.x,M.z+1)-C);S<2.1&&W(v*.045,z*.16)>.23&&x(M.x,M.z,S,z<7.2||a()<.51)}}}if(i&&c){const x=ot(289512);for(const w of t.buildings){const{s:v,lateral:b}=t.nearest(w.x,w.z),k=s.sample(v),z=Math.sign(b),M=Math.abs(b),C=4.26+x(),S=x()<.54?6:11;for(let _=0;_<5;_++)for(let P=-3;P<=3;P++){if(_<2&&Math.abs(P)<2||x()<.27)continue;const D=M+(_-.6)*C+(x()-.5)*1.25,A=X(k,D*z,0,P*C+x()*1.7),{x:T,z:j}=A;if(t.nearest(T,j).d<9.56||t.ground(T,j)<t.waterLevel+1.3||t.buildings.some(R=>(T-R.x)**2+(j-R.z)**2<(R.r+1.9)**2)||!p(T,j,3.38))continue;const L=3.81+x()*2.57+(_===4?2:0),F=x()<.14?12:S;m(A,F,L,L*(.92+.48*x()),J(F===12?9019472:x()<.57?6847026:9545280,.83+x()*.52))}}}for(const x of t.ledges||[])p(x.x,x.z,2.4)&&m({x:x.x,z:x.z,perch:x.y},a()>.5?9:1,x.h,x.h*(.62+.23*a()),J(5467717,.7+.81*a()));if(o&&c&&G3(t,m,p),e&&c&&!s.layby){const x=s.sample(s.length);for(let w=0;w<1480;w++){const v=s.length+112+a()*99,b=(a()-.5)*122,k=X(x,b,0,v-s.length);if(!p(k.x,k.z,2.4))continue;const z=16+14*W(.089*b,.047*v)+a()*11,M=a()<.39?8:a()<.28?10:a()<.7?1:0;m(k,M,z,z*(.46+.38*a()),J(6453084,.46+.32*a()))}}if(s.layby){for(let x=0;x<305;x++){const w=4.26+Math.pow(a(),1.38)*27,v=.31+a()*39-2*w*.26;if(t.nearest(w,v).d<l+1.18||!p(w,v,1.35))continue;const b=12+15*a(),k=Math.floor(3*a());m({x:w,z:v},k,b,b*(.78+a()*.45),J(6845520,.78+.53*a()))}for(let x=0;x<89;x++){const w=4.54+Math.pow(a(),1.32)*9.2,v=-2+15.2*a();if(t.nearest(w,v).d<l+.97||!p(w,v,.78))continue;const b=.55+2.86*a()**1.7,k=a()<.24,z=k?6714958:a()<.31?13010995:a()<.52?12233805:8491827;m({x:w,z:v},k?5:c?14:7,b,b*(1.12+.55*a()),J(z,.81+1.39*a()))}}return r}function tf(t){let e=0;for(const o of t.values())e+=o.length;return Math.max(1,e)}function ef(t){t.native=!!t.andes&&!!t.survey&&t.trees?.length>=14&&!Ve(t),t.alpine&&t.trees?.[9]&&(t.pine=W3(t.trees[9]));const e=J3(t),o=t.pine?[1,3,7,9,10,13]:[7];let s=Array.from({length:Math.max(t.trees?.length||0,8)},(n,i)=>t.alpine&&!o.includes(i)?null:t.trees?.[i]??ga(i));if(t.trees?.length===14&&s.push(ga(7)),t.pine&&s.push(t.pine),t.andes)for(const n of[7,14])s[n]&&(s[n]=m1(s[n]));return t.native&&(s=I3(s)),t.woodland={beds:e,models:s,cell:so},t.woodland}const hi=wo?320:160;function of(t){const e=new Map;for(const o of t.values())for(const s of o){const n=s.kind===7||s.kind>=14,i=Math.floor(s.x/hi)+" "+Math.floor(s.z/hi)+(n?" shrub":"");let a=e.get(i);a||e.set(i,a={shrub:n,trees:[]}),a.trees.push(s)}return[...e.values()]}function sf(t,e,o,s){const n=Ns(t.trees?.length>=14),i=new Mt;return of(e).map(({shrub:a,trees:r})=>{const h=new Vt;h.setIndex(n.index);for(const[p,m]of Object.entries(n.attributes))h.setAttribute(p,m);const c=new io(new Float32Array(r.length*2),2);h.setAttribute("cell",c);const l=new Ht(h,s.far,r.length),f=new be,d=new Wo;let u=0;return r.forEach((p,m)=>{const g=p.width*o[p.look].aspect,y=-Math.sin(p.lean)*p.h;i.set(g,0,y*Math.cos(p.a),p.x,0,p.h,0,p.y,0,0,-y*Math.sin(p.a),p.z,0,0,0,1),l.setMatrixAt(m,i),l.setColorAt(m,p.pigment),c.setXY(m,p.look%2*4+Math.round(4*p.a/rt)%4,Math.floor(p.look/2)),u=Math.max(u,g+Math.abs(y)+.42*p.h),f.expandByPoint(d.set(p.x,p.y,p.z)).expandByPoint(d.set(p.x,p.y+p.h,p.z))}),l.boundingSphere=f.expandByScalar(u).getBoundingSphere(new Ao),l.matrixAutoUpdate=!1,l.layers.enable(gt),l.castShadow=!0,l.customDepthMaterial=s.depth,l.name="Stand of trees",t.group.add(l),{o:l,shrub:a}})}function nf(t){const{beds:e,models:o}=ef(t);t.canopy=u1(t,e);const s=t.texture("/ground/fir_tree_01_bark_diff.webp"),n=[];t.trees&&n.push(t.texture("/ground/canopy.webp")),t.trees?.length>6&&n.push(t.texture("/ground/stand.webp")),t.native&&n.push(B3(t));for(const A of n)A.anisotropy=1;const i=p1(),a=t.alpine?160:Dt?128:256,r=new Ne(8*a,(o.length>8?16:8)*a,{minFilter:fe,magFilter:Et,generateMipmaps:!0,colorSpace:Zt,depthBuffer:!0});t.native&&(r.models=o);const h={overlapCount:{value:0},clearDepth:{value:0},eye:{value:new Wo},threshold:{value:40},windTime:{value:0},forestRange:{value:1270},shrubRange:{value:H3},skyFill:{value:new ht(1,1,1).multiplyScalar(t.climate.leaf)},canopySun:{value:new Wo(...Ws(t.track)).normalize()},sunStrength:{value:Math.min(1,t.climate.sun*.24)}},c=Q3(t,r,i,s,n,h),l=t.survey&&!t.alpine;if(l&&!t.steppe){const A=c.far.clone();A.depthWrite=!0,A.onBeforeCompile=c.far.onBeforeCompile,A.customProgramCacheKey=c.far.customProgramCacheKey,O3(t,o,A)}t.prepareWoodland=A=>Z3(A,o,r,s,i,n),t.disposeWoodland=()=>{r.dispose(),c.depth.dispose(),t.canopy?.map.dispose()};const f=[];function d(A,T,j){const L=new Ht(A,T,j);return L.count=0,L.frustumCulled=!1,L.matrixAutoUpdate=!1,L.instanceMatrix.setUsage(ne),L.instanceColor=new io(new Float32Array(3*j),3),L.instanceColor.setUsage(ne),L.boundingSphere=new Ao(new Wo,1),f.push(L),t.group.add(L),L}const u=o.map((A,T)=>{if(!A)return;const j=t.native?900:t.andes?480:T===7||T===14?283:228,L=d(A.wood,c.trunk,j);L.receiveShadow=!0;const F=d(A.crown,A.layered?c.layers[A.atlas]:c.crown,j);F.receiveShadow=!0,L.renderOrder=-7;const R=T===14||T===7||T===5||T===15;return F.renderOrder=R?-5.8:T===3||T===11?-5.9:-6,t.mirrorDetail?.register(L,null),t.mirrorDetail?.register(F,null),t.track.layby&&(L.layers.enable(gt),F.layers.enable(gt)),{trunk:L,crown:F}}),p=t.andes?sf(t,e,o,c):null,m=p?1:tf(e),g=Ns(t.trees?.length>=14),y=new io(new Float32Array(m*2),2);y.setUsage(ne),g.setAttribute("cell",y);const x=d(g,c.outer,m);x.layers.enable(gt);let w;t.captureTrees=A=>{A&&(w=h.threshold.value),h.threshold.value=A&&!t.track.layby?.01:w};const v=Ns(t.trees?.length>=14);v.setAttribute("cell",y);const b=new Ht(v,c.silhouette,1);b.instanceMatrix=x.instanceMatrix,b.boundingSphere=x.boundingSphere,b.count=0,b.matrixAutoUpdate=!1,b.frustumCulled=!1,b.castShadow=!0,b.customDepthMaterial=c.depth,b.renderOrder=-5,b.name="Crown depth and sunlight",t.group.add(b),t.mirrorDetail?.register(b,null);const k=new Ht(g,c.far,1);k.instanceMatrix=x.instanceMatrix,k.instanceColor=x.instanceColor,k.boundingSphere=x.boundingSphere,k.count=0,k.matrixAutoUpdate=!1,k.frustumCulled=!1,k.layers.enable(gt),k.renderOrder=-8,k.name="Crown transitions",t.group.add(k),x.renderOrder=-8.5;const z=new je,M=new Wo,C=16,S=new Array(1280*C);let _;function P(A,T){A.setMatrixAt(A.count,z.matrix),A.setColorAt(A.count++,T)}function D(A,T,j){const L=A.position;M.copy(L),h.threshold.value=j,h.forestRange.value=T,T=p?j+mo:T+mo;for(const q of f)q.count=0,q.boundingSphere.center.copy(L);const F=Math.floor((L.x-T)/so),R=Math.floor((L.x+T)/so),U=Math.floor((L.z-T)/so),B=Math.floor((L.z+T)/so);S.fill(null,0,Math.floor(T*C)+1);for(let q=F;q<=R;q++)for(let V=U;V<=B;V++){const G=e.get(q*65536+V);if(G)for(const O of G){const H=(O.x-L.x)**2+(O.z-L.z)**2;if(H>T*T||(O.kind===7||O.kind>=14)&&H>(h.shrubRange.value+mo)**2)continue;const Y=Math.floor(Math.sqrt(H)*C);O.next=S[Y],S[Y]=O}}function E(q){for(let V=S[q];V;V=V.next){const G=j*X3(V.h,qr(t))+mo;if(q<=G*C){const{trunk:nt,crown:Q}=u[V.look];nt.count<nt.instanceMatrix.count&&(z.position.set(V.x,V.y,V.z),z.rotation.set(0,V.a,V.lean,"YXZ"),z.scale.set(V.width,V.h,V.depth),z.updateMatrix(),P(nt,V.trunk),P(Q,V.pigment))}if(p)continue;const O=o[V.look],H=V.width*O.aspect,Y=-Math.sin(V.lean)*V.h;z.matrix.set(H,0,Y*Math.cos(V.a),V.x,0,V.h,0,V.y,0,0,-Y*Math.sin(V.a),V.z,0,0,0,1);const Z=Math.round(4*V.a/rt)%4;y.setXY(x.count,V.look%2*4+Z,Math.floor(V.look/2)),P(x,V.pigment)}}const I=Math.ceil((j+mo)*C);for(let q=I;q>=0;q--)E(q);k.count=h.overlapCount.value=x.count,k.visible=k.count>0;for(let q=Math.floor(T*C);q>I;q--)E(q);function N(q,V){q.clearUpdateRanges(),q.addUpdateRange(0,V*q.itemSize),q.needsUpdate=!0}p||N(y,x.count),b.count=x.count,b.visible=x.count>0;for(const q of f)q.visible=q.count>0,q.visible&&(N(q.instanceMatrix,q.count),N(q.instanceColor,q.count))}t.updateWoodland=(A,T,j,L,F=0)=>{h.clearDepth.value=F,h.windTime.value=L===void 0?h.windTime.value+A*1.46:L*1.46,h.skyFill.value.setScalar(t.climate.leaf),h.sunStrength.value=Math.min(1,t.climate.sun*.24);const{plants:R}=Jn(j),U=R==="low"||R==="minimum",B=R==="high"||R==="ultra";h.eye.value.copy(T.position);const E=(t.forest?t.track.layby?212:344:t.alpine?442:t.gorge?865:l?1270:415)*({minimum:.6,low:.76,ultra:t.andes?1.35:1}[R]||1);if(t.native&&(h.shrubRange.value=K3[R]),p)for(const{o:I,shrub:N}of p){const q=(N?h.shrubRange.value:E)+I.boundingSphere.radius,V=T.position.distanceToSquared(I.boundingSphere.center);I.visible=V<q*q,I.renderOrder=-8.9+.8*Math.min(1,Math.sqrt(V)/2400)}_===R&&M.distanceToSquared(T.position)<mo**2||(_=R,D(T,E,t.native?{minimum:15,low:30,medium:52,high:70,ultra:105}[R]:t.andes?{minimum:15,low:27,medium:40,high:52,ultra:72}[R]:U?21:t.track.layby?60:B?44:32))}}function af(t,e){const o=new xt({map:e,alphaTest:.39,alphaToCoverage:!0,side:it,vertexColors:!0});return o.customProgramCacheKey=()=>"leaf"+!!t.andes,o.onBeforeCompile=s=>{It(s,t,.85),dt(s,t,.86),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal=normalize(mix((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal,.23));
    `),Ps(s,t,".55","1.5")},o}function wn(t,e){const o=new ze(2,2,2,t,t,t),s=o.attributes.position,n=new Map,i=[],a=[],r=[],h=[];for(let l=0;l<s.count;l++){const f=s.getX(l),d=s.getY(l),u=s.getZ(l),p=Math.round(f*t)+32*Math.round(d*t)+1024*Math.round(u*t);if(!n.has(p)){n.set(p,a.length/3);const m=u+.24*f-.32*d,g=d-.29*u+.17*f,y=W(e+f*1.7+u*.74,1.53*g),x=W(m*6.2+e,g*7.9+f),w=Math.abs(W(3.9*m+e,1.2*g+f)-.48),v=Math.abs(W(f+m,4.2*g+e)-.52),b=Math.max(at(1-w*8),at(1-v*11)),k=(.82+.31*y+.105*x-.15*b-.094*d)/Math.pow(f**4+d**4+u**4,.25),z=f*k+.16*d,M=d*k+.14*u-.08*f,C=u*k+.09*d;a.push(z,M,C),h.push(C,M);const S=(.52+.5*at(d+.4)+.19*x)*(1-.42*b)*(.77+.35*y);r.push(S,S,S)}i.push(n.get(p))}const c=ut(a,Array.from(o.index.array,l=>i[l]),r,h);return o.dispose(),c}function rf(t){const e=t.rand,o=new xt({map:t.texture("/ground/rock_face_diff.webp"),normalMap:t.texture("/ground/rock_face_nor_gl.webp",!0),normalScale:new mt(.91,.91),vertexColors:!0});o.onBeforeCompile=c=>{dt(c,t,.8),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`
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
    `)};const s=new ce(t,wn(4,27),o,660,135,!0),n=new ce(t,wn(8,43),o,375,84,!0),i=new ce(t,wn(2,12),o,113,76,!1),{track:a,alpine:r}=t,h=a.width/2;for(let c=-48;c<a.length+72;c+=.9+e()*2.9){const l=a.sample(c);if(e()<(r?.79:.24)){const b=e()<.8?1:-1,k=X(l,(h+1.6+e()*3.2)*b),z=.09+.51*e()**3;i.add(k.x,t.ground(k.x,k.z),k.z,.12,e()*rt,.2,z,z*(.5+e()*.58),z*1.3,J(15066328,.68+.64*e()))}if(!r||e()>.68)continue;const f=h+5+e()**1.7*54,d=X(l,(e()<.89?1:-1)*f),u=t.nearest(d.x,d.z),p=Math.min(u.d-h-2,(1+e()*7)*(.3+1.13*W(c*.019,1)));if(p<.34)continue;const m=t.ground(d.x,d.z),g=e()<.57,y=J(g?15131093:16776946,.73+.56*e()),x=u.d-h<15&&p>1.15?n:s,w=Math.floor(W(c*.24,3)*4)*Math.PI*.5,v=Math.min(p,(u.d-h-1.42)*.59);x.add(d.x,m-.22*v,d.z,.19*e(),w-.36-l.heading+e()*.47,-.22+e()*.47,v*.86,v*(g?1.49:.68),v*1.07,y)}i.finish(),s.finish(),n.finish()}function cf(t){const{track:e,forest:o,alpine:s}=t,n=ot(1696),i=[],a=[],r=[];for(let f=0;f<16;f++){const d=f*2.39+n()*.3,u=Math.sin(d),p=Math.cos(d),m=.08+n()*.21,g=u*m,y=p*m,x=.22+n()*.52,w=(.66+n()*.51)*(1.12-.5*x),v=i.length/3,b=n()*rt,k=.009+n()*.017,z=k*Math.sin(b),M=k*Math.cos(b);i.push(g-z,0,y-M,g+z,0,y+M),i.push(g+x*u*.21-z*.75,w*.62,y+x*p*.21-M*.75,g+x*u*.21+z*.75,w*.62,y+x*p*.21+M*.75),i.push(g+x*u,w,y+x*p),a.push(v,v+1,v+2,v+2,v+1,v+3,v+2,v+3,v+4);const C=n()<.36;for(const S of[.26,.25,.81,.94,1.35])r.push(S*(C?1.26:.79),S,S*(C?1.15:.8))}for(let f=0;f<3;f++){const d=rt*n(),u=Math.sin(d),p=Math.cos(d),m=.98+n()*.43,g=i.length/3;for(const[y,x,w,v,b]of[[0,.09,.009,0,.24],[1,.18,.007,.81,1.02],[2,.23,.033,.89,1.85],[3,.31,.002,1,2.1]]){for(const k of[-1,1])i.push(u*x+k*p*w,m*v,p*x-k*u*w),r.push(b*1.38,b,b*.96);if(y){const k=g+2*y;a.push(k-2,k-1,k,k,k-1,k+1)}}}const h=ut(i,a,r),c=new xt({vertexColors:!0,side:it}),l=Zo(t,h,c,33,21);for(let f=-14;f<e.length+12;f+=o?.49:.34){const d=e.sample(f);for(const u of[-1,1]){const p=W(f*.13,u);if(n()>.43+p)continue;const m=n();if(e.gallery&&f>e.gallery[0]-1&&f<e.gallery[1]+1)continue;const g=X(d,(e.width/2+.77+m*1.81)*u,0,n()*.58),y=t.ground(g.x,g.z),x=(.18+n()*.34)*(.58+p)*(.75+m*.55),w=W(f*.24,u*3)+.21*n()>.61,v=J(t.gorge||t.andes?w?10201154:7836996:w?s?13018465:14006377:o?8687684:10791256,.73+n()*.64);l.add(g.x,y-x*.18,g.z,0,n()*rt,0,x,x,x,v,.31)}}l.finish(null)}function lf(t){t.stones?k5(t):rf(t),g1(t),t.hamlet&&x1(t),t.steppe&&v1(t),cf(t),hf(t),nf(t),b1(t)}function di(t,e,o,s=.28){const n=af(t,t.texture(e));return n.alphaMap=t.texture(o,!0),n.alphaTest=s,n.alphaMap.anisotropy=2,n.map.anisotropy=2,n}function ui(t){const e=[],o=[],s=[],n=[],i=ot(4321),a={fir:[[308,798,668,407],[644,386,978,27],[177,320,440,40]],rowan:[[168,487,1012,17],[1008,1016,268,595]],fern:[[76,979,259,92],[292,808,485,16],[711,922,868,98]],herb:[[505,872,652,316],[681,849,822,417],[834,844,976,372]]};function r(h,c,l,f,d,u,p,m,g,y){const x=a[t],[w,v,b,k]=x[Math.floor(i()*x.length)],z=Math.cos(f),M=Math.sin(f),C=Math.cos(g),S=Math.sin(g),_=t==="fern"||t==="herb"?2:1,P=e.length/3;for(let D=0;D<=_;D++){const A=D/_,T=(.56+A*.49)*y,j=c+u*A+m*4*A*(1-A);for(const L of[-1,1]){const F=L*p*.5;e.push(h+d*A*z+F*M*C,j+F*S,l+d*A*M-F*z*C),t==="rowan"?o.push((w+(b-w)*A)/1024,1-(L<0?v:k)/1024):o.push((L<0?w:b)/1024,1-(v+(k-v)*A)/1024),n.push(T,T,T)}if(D){const L=P+(D-1)*2;s.push(L,L+1,L+2,L+2,L+1,L+3)}}}if(t==="fir")for(let h=0;h<78;h++){const c=(h+i())/78,l=.161+.803*c,f=h*2.399+i()*.62,d=(.148-.118*c)*(.76+i()*.46),u=d*(.35*c-.24-.24*i()),p=(.79+i()*.46)*(1+c*.24);r(0,l,0,f,d,u,d*.68,-d*.087,(i()-.5)*1.44,p);for(let m of[-1,1]){const g=d*.37;r(Math.cos(f)*g,l+u*.47,Math.sin(f)*g,f+m*.41,d*.56,u*.56,d*.46,0,m*(.4+i()*.85),p)}}else if(t==="rowan")for(let h=0;h<41;h++){const c=h*2.4+i()*.35,l=h/41,f=.42*Math.sqrt(1-(2*l-1)**2)*(.73+.34*i()),d=.29+l*.6;r(0,d,0,c,f,.06,.22,.025,.75-i()*1.5,.85);for(let u of[-1,1]){const p=f*.62;r(p*Math.cos(c),d+.06,p*Math.sin(c),c+u*(.45+i()*.54),.16+i()*.12,i()*.12-.05,.14,0,u*i()*1.4,.75+.63*i())}}else{const h=t==="fern";for(let c=0;c<(h?13:14);c++){const l=i(),f=2.4*c+i()*.5,d=(.22+l*(h?.62:.49))*(.58+i()*.5),u=(.92-(h?.77:.52)*l)*(.59+i()*.49),p=(h?.27:.191)*(.81+.42*i());r(0,.01,0,f,d,u,p,.058+l*(h?.26:.1),i()*1.8-.9,.76+i()*.63)}}return ut(e,s,n,o)}function ff(t){const o=new Uint8Array(4096);for(let a=0;a<32;a++)for(let r=0;r<32;r++){const h=((r+.5)/32*2-1)**2+((a+.5)/32*2-1)**2;o.set([255,255,255,Math.round(255*at(1-h)**2.1)],(a*32+r)*4)}const s=new le(o,32,32);s.magFilter=s.minFilter=Et,s.needsUpdate=!0;const n=new se({map:s,color:1445640,transparent:!0,opacity:.36,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),i=new Lt(1,1).rotateX(-Math.PI/2);return Zo(t,i,n,64,48,{receive:!1})}function hf(t){const{track:e,forest:o,alpine:s}=t,n=ot(e.length*22),i=di(t,"/ground/shrub_02_diff.webp","/ground/shrub_02_alpha.webp"),a=Zo(t,ui("herb"),i,64,39),r=di(t,"/ground/fern_02_diff.webp","/ground/fern_02_alpha.webp",.22),h=Zo(t,ui("fern"),r,64,39),c=ff(t),l=e.width*.5,f=e.land==="septima"?-22:e.length+23;for(let d=-22;d<f;d+=t.steppe?1.32:t.gorge?.593:o?1.01:.95){const u=e.sample(d);for(const p of[-1,1]){const m=W(d*.1,p*3);if(m<.15||n()>.25+m)continue;const g=n()<(t.steppe?.045:t.gorge?.81:o?.73:s?.024:.41),y=l+1.57+n()**1.67*(o?5.36:s?3.9:4.7);if(e.gallery&&d>e.gallery[0]-2&&d<e.gallery[1]+2&&y<6.82)continue;const x=at(W(d*.061,p*3.4)*1.06+n()*.39-.27),w=!t.gorge&&!t.andes&&x>.67,v=t.gorge||t.andes?new ht().setRGB(.76+x*.56,1.56-.41*x,.72-.27*x):w?new ht().setRGB(2.48,1.06-.65*x,.26):new ht().setRGB(.94+x*1.42,1.42-x*.46,.8-x*.62),b=(.48+m*.64+n()*.31)*(t.steppe?.57:s?.52:o?1.07:.96),k=2+Math.floor(m*5);for(let z=0;z<k;z++){const M=X(u,p*(y+n()*1.12-.56),0,n()*2.94-1.47),C=t.ground(M.x,M.z),S=(.54+n()*.72)*b*(g?1.18:1),_=S*(.82+n()*.45),P=n()*rt,D=n()*.27-.13,A=n()*.25-.12,T=.71+n()*.77,j=Math.hypot(t.ground(M.x+.52,M.z)-C,t.ground(M.x,M.z+.52)-C);if(!(j>.46)&&!t.survey?.lawn?.(M.x,M.z)&&!(t.andes&&(!t.track.hills||t.track.grazed)&&T<1.36)&&((g?h:a).add(M.x,C-(.075+.31*j)*S,M.z,D,P,A,_,S,_,v.clone().multiplyScalar(T)),S>.41)){const L=_*(g?1.31:1.04);c.add(M.x,C+.019,M.z,0,P,0,L,1,L,null,.5)}}}}a.finish(null),h.finish(null),c.finish(null)}function df(t){const e=(n,i,a=0)=>new K((n-125)*.75-16+.8*a,i,-n+.6*a),o=[-295,-130,-48,92,171,291,394,489,575].map((n,i)=>{const a=e(n,0);return[n,t(a.x,a.z)+[19,31,42,37,29,33,45,36,19][i]]});function s(n){let i=1;for(;i<o.length-1&&o[i][0]<n;)i++;const[a,r]=o[i-1],[h,c]=o[i],l=(n-a)/(h-a);return tt(r,c,l)-(h-a)*l*(1-l)*.098}for(let n=1;n<o.length;n++){const i=o[n-1][0],a=o[n][0];let r=0;for(let h=i;h<=a;h+=2){const c=s(h);for(const l of[-1,1])for(const f of[-1.6,1.6]){const d=e(h+f,c,l*4.9);r=Math.max(r,t(d.x,d.z)+16-c)}}o[n-1][1]+=r,o[n][1]+=r}return{at:e,height:s,nodes:o}}function uf(t){const{at:e,height:o,nodes:s}=df(t.ground),n=t.details,i=5725788,a=4602930,r=3224880,h=-Math.atan(.75),c=(p,m)=>t.cables.run(p,m);for(const[p,m]of s){const g=e(p,0),y=t.ground(g.x,g.z)-5.8,x=Math.ceil((m-y)/4.3),w=v=>{const b=v/x,k=tt(2.42,.84,b);return[[-1,-1],[-1,1],[1,1],[1,-1]].map(([z,M])=>e(p+z*k*.8,tt(y,m-.8,b),M*k))};for(let v=0;v<x;v++){const b=w(v),k=w(v+1);for(let z=0;z<4;z++){const M=(z+1)%4;if(n.beam(b[z],k[z],.166,.166,i),n.beam(k[z],k[M],.088,.088,i),n.beam(b[v%2?z:M],k[v%2?M:z],.092,.092,i),n.beam(b[v%2?M:z],k[v%2?z:M],.062,.062,i),v%3===0&&n.box(k[z],.26,.33,.23,h,a),!v){const C=b[z].clone();C.y=t.ground(C.x,C.z)-.61,n.box(C,.92,2.4,.91,h,8683640)}}}for(const v of[-1,1]){const b=e(p+.77,y,v*.245),k=e(p+.77,m+.42,v*.245);n.beam(b,k,.061,.061,r);for(const z of[-1,1]){const M=e(p+.54*z,m-.29,4.52*v),C=e(p+.54*z,m-.29,-4.52*v);n.beam(M,C,.156,.23,i),n.beam(e(p+.58*z,m-3.57,.77*v),e(p+.58*z,m-.29,4.07*v),.178,.18,i);for(let S=0;S<4;S++){const _=e(p+.62*z,m-.31,v*(.66+S*1.17));n.beam(_,_.clone().add(new K(0,1.06,0)),.047,.048,a)}c([e(p+.62*z,m+.72,v*.65),e(p+.62*z,m+.72,v*4.15)],.057)}n.beam(e(p-1.6,m-.135,v*3.5),e(p+1.6,m-.135,v*3.5),.44,.244,r);for(const z of[-1,1])n.box(e(p+z,m-.12,3.5*v),.53,.39,.39,h,7564635)}for(let v=y;v<m+.46;v+=.46)n.beam(e(p+.77,v,-.248),e(p+.77,v,.248),.029,.035,a);n.box(e(p,m-.45),1.69,.122,8.56,h+Math.PI*.5,i)}for(const p of[-1,1])for(let m=1;m<s.length;m++){const g=s[m-1][0],y=s[m][0];for(const[x,w]of[[0,.057],[.216,.024]]){const v=[];for(let b=0;b<=24;b++){const k=tt(g,y,b/24);v.push(e(k,o(k)-x,p*3.5))}c(v,w)}}const l=(p,m)=>{const g=new Xt,y=new Xt,x=new Xt;g.add(y,x),g.rotation.y=h;const w=F=>new Gs({lampUniforms:t.lampUniforms,put(R){R.layers.enable(gt),F.add(R)}}),v=w(y),b=w(x);v.box([0,.146,0],.28,.19,2.87,0,r);for(const F of[-1.24,-.93,-.62,.62,.93,1.24]){v.box([0,.071,F],.325,.18,.22,0,i);for(const R of[-1,1])v.box([R*.17,.083,F],.046,.102,.107,0,a)}v.box([-.16*m,-.032,0],.22,.58,.67,0,r),v.finish();const k=13904151,z=15873569,M=2105889,C=15129791,S=(F,R,U,B,E,I,N)=>b.box([F,R,U],B,E,I,0,N),_=(F,R,U,B=r)=>b.beam(F,R,U,U,B);for(const F of[-1,1])_([-.27*m,-.12,F*.21],[0,-2.98,F*.74],.119),_([0,-1.69,F*.47],[.83*F,-3.02,F*1.17],.068);_([-.27*m,-.15,.22],[-.27*m,-.15,-.22],.149),_([-.17*m,-1.11,.41],[-.17*m,-1.11,-.41],.095),S(.03,-2.98,0,1.26,.194,1.91,i);const P=(F,R,U,B)=>[[R-B,F,U],[-R+B,F,U],[-R,F,U-B],[-R,F,-U+B],[-R+B,F,-U],[R-B,F,-U],[R,F,-U+B],[R,F,U-B]],D=[[-3.02,1.06,1.47,.24,C],[-3.14,1.29,1.71,.32,k],[-3.33,1.28,1.71,.31,M],[-3.38,1.279,1.72,.31,2307384],[-4.47,1.334,1.789,.328,z],[-4.59,1.335,1.789,.328,C],[-4.69,1.337,1.786,.329,k],[-5.34,1.275,1.722,.312,9312526],[-5.54,1.015,1.51,.27,i],[-5.61,1,1.49,.27,r]],A=D.map(F=>P(...F));for(let F=0;F<D.length-1;F++){const R=A[F],U=A[F+1],B=F===3;for(let E=0;E<8;E++){const I=(E+1)%8;if(b.face(R[E],R[I],U[I],U[E],B?E%2?3953493:1780532:D[F][4]),B&&(_(R[E],U[E],.067,k),!(E%2))){const N=(q,V)=>q[E].map((G,O)=>tt(G,q[I][O],V));for(const q of[.33,.67])_(N(R,q),N(U,q),.036,i)}}}S(0,-5.585,0,1.95,.069,2.98,M);for(const F of[-.77,0,.77])S(F,-5.64,0,.105,.093,2.83,r);for(const F of[-1.09,-.25,.25,1.09])S(0,-5.65,F,2.03,.12,.103,M);for(const F of[-1,1]){S(1.33*F,-4.67,0,.043,.039,2.774,i),S(0,-4.66,1.78*F,1.97,.048,.045,i);for(const R of[-.51,0,.51])_([1.278*F,-3.26,R],[1.317*F,-5.33,R],.044,M);_([1.339*F,-4.64,.108],[1.317*F,-4.99,.108],.046,C)}b.finish();const T=De(128,128,F=>{F.fillStyle="#cc271f",F.fillRect(0,0,128,128),F.fillStyle="#fff4d7",F.font="bold 112px sans-serif",F.textAlign="center",F.fillText(p,64,106)},!1),j=new et(new Lt(.53,.53),new xt({map:T}));j.position.set(0,-5,1.764),j.rotation.x=-.096,j.layers.enable(gt),x.add(j);const L=j.clone();return L.position.z*=-1,L.rotation.set(-.096,Math.PI,0,"YXZ"),x.add(L),g.name="Bâlea • "+p,t.group.add(g),(F,R)=>{g.position.copy(e(F,o(F),m*3.5)),y.rotation.x=Math.atan2(o(F+1.3)-o(F-1.3),3.25),x.rotation.z=.017*Math.sin(R*1.16+p)+.007*Math.sin(F*.26),x.rotation.x=.01*Math.cos(R*.88+F*.14)}},f=l(1,1),d=l(2,-1);let u=0;t.move=(p,m)=>{u=m??u+p;const g=404*Math.sin(.0092*u-.066);f(140+g,u),d(140-g,u)},t.move(0)}const pf=`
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
  }`,mf=`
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
  }`;function gf(t){const e=[],o=[],s=[],n=[],i=[];function a(h,c){for(let l=0;l<h.length;l++){const f=e.length/3,d=h[l],u=h[Math.max(0,l-1)],m=h[Math.min(h.length-1,l+1)].clone().sub(u).normalize();for(const g of[-1,1])d.toArray(e,e.length),m.toArray(o,o.length),s.push(g),n.push(c);l&&i.push(f-2,f-1,f,f,f-1,f+1)}}function r(){if(!i.length)return;const h=new Vt,c=(p,m,g)=>h.setAttribute(p,new wt(m,g));c("position",e,3),c("along",o,3),c("across",s,1),c("gauge",n,1),h.setIndex(i),h.computeBoundingSphere();const l=new mt,f=new Gt,d=new At({vertexShader:pf,fragmentShader:mf,uniforms:{pixels:{value:l},cableShade:{value:new ht(2633262)},fogRate:{value:t.climate.density}},transparent:!0,depthWrite:!1,side:it});d.forceSinglePass=!0;const u=new et(h,d);u.name="Suspended cables",u.layers.enable(gt),u.onBeforeRender=p=>{p.getCurrentViewport(f),l.set(Math.max(1,f.z),Math.max(1,f.w))},t.put(u,660)}return{run:a,finish:r}}function xf(t){const e=[],o=t.index.array,s=t.attributes.position,n=new K;for(let i=0;i<o.length;i+=288){const a=Math.min(i+288,o.length),r=new be;for(let h=i;h<a;h++)r.expandByPoint(n.fromBufferAttribute(s,o[h]));e.push({i,end:a,bounds:r})}return e}function vf({beds:t,models:e,cell:o},s){const n=new je,i=new WeakMap,a=new Zi,r=new K,h=e.map(l=>{if(!l)return null;const f=new be;for(const u of[l.wood,l.crown])u.boundingBox||u.computeBoundingBox(),f.union(u.boundingBox);const d=Math.max(-f.min.x,f.max.x,-f.min.z,f.max.z);return{box:f,reach:d,wood:l.wood,crown:l.crown}});let c=0;for(const l of t.values())for(const f of l){const d=h[f.kind];d&&(c=Math.max(c,d.reach*Math.max(f.width,f.depth)+f.h*Math.abs(f.lean)*1.1))}return(l,f,d)=>{const u=Math.floor((l.min.x-c)/o),p=Math.floor((l.max.x+c)/o),m=Math.floor((l.min.z-c)/o),g=Math.floor((l.max.z+c)/o),{x:y,z:x}=f.origin,{x:w,z:v}=f.direction,b=d.distanceTo(f.origin),k=1/Math.max(1e-8,w*w+v*v);for(let z=u;z<=p;z++)for(let M=m;M<=g;M++){const C=t.get(z*65536+M);if(C)for(const S of C){const _=h[S.kind];if(!_)continue;const P=_.reach*Math.max(S.width,S.depth)+S.h*Math.abs(S.lean)*1.1,D=S.x-y,A=S.z-x,T=Math.min(b,Math.max(0,(D*w+A*v)*k));if((D-w*T)**2+(A-v*T)**2>P*P)continue;let j=i.get(S);if(j||(n.position.set(S.x,S.y,S.z),n.rotation.set(0,S.a,S.lean,"YXZ"),n.scale.set(S.width,S.h,S.depth),n.updateMatrix(),j={box:_.box.clone().applyMatrix4(n.matrix),inverse:n.matrix.clone().invert()},i.set(S,j)),!l.intersectsBox(j.box)||!f.intersectsBox(j.box))continue;a.copy(f).applyMatrix4(j.inverse),r.copy(d).applyMatrix4(j.inverse);const L=r.distanceToSquared(a.origin)*(1-.05/b)**2;if(s(_.wood,a,L)||s(_.crown,a,L,T<4?1:2))return!0}}return!1}}function bf(t){const e=new WeakMap,o=new Zi,s=new K,n=new K,i=new K,a=new K,r=new be,h=t.group.children.filter(d=>d.isMesh&&!d.isInstancedMesh&&d.geometry.index&&(d.userData.obstacle||d.castShadow&&!d.material.transparent));function c(d,u,p,m=1){e.has(d)||e.set(d,xf(d));const g=d.attributes.position,y=d.index.array;for(const x of e.get(d))if(!(u===o&&!x.bounds.intersectsBox(r))&&u.intersectsBox(x.bounds)){for(let w=x.i;w<x.end;w+=3)if(s.fromBufferAttribute(g,y[w]),n.fromBufferAttribute(g,y[w+1]),i.fromBufferAttribute(g,y[w+2]),!(!u.intersectTriangle(s,n,i,!1,a)||u.origin.distanceToSquared(a)>=p)&&--m===0)return!0}return!1}const l=t.woodland&&vf(t.woodland,c);function f(d,u){const p=u.distanceTo(d);if(p<.12)return!1;const m=(p-.05)**2;o.origin.copy(d),o.direction.subVectors(u,d).normalize();for(let g=.1;g<p-.16;g+=g<2?.36:.74)if(a.copy(d).addScaledVector(o.direction,g),a.y<t.ground(a.x,a.z)+.037)return!0;r.makeEmpty().expandByPoint(d).expandByPoint(u);for(const g of h){const y=g.geometry;if(!(y.boundingSphere&&!r.intersectsSphere(y.boundingSphere))&&c(y,o,m))return!0}return l?l(r,o,u):!1}return f}class yf{constructor(){this.items=[],this.drawn=[],this.shapes=new Set}register(e,o){o&&this.shapes.add(o),this.items.push({mesh:e,main:e.geometry,proxy:o})}enter(){for(const e of this.items){const{mesh:o,proxy:s}=e;o.visible&&(this.drawn.push(e),s?o.geometry=s:o.visible=!1)}}leave(){for(const{mesh:e,main:o}of this.drawn)e.geometry=o,e.visible=!0;this.drawn.length=0}dispose(){for(const e of this.shapes)e.dispose();this.shapes.clear(),this.items.length=0,this.drawn.length=0}}const wf=t=>Object.keys(t.attributes).sort();function Mf(t){const{geometry:e,material:o}=t;return!t.isMesh||t.isInstancedMesh||e.isInstancedBufferGeometry||Array.isArray(o)||!e.index||t.onBeforeRender!==et.prototype.onBeforeRender||e.groups.length||t.userData.loose||e.drawRange.start||e.drawRange.count!==1/0||(t.updateMatrix(),!t.matrix.equals(kf))?null:[o.uuid,t.renderOrder,t.castShadow,t.receiveShadow,...wf(e).map(s=>{const n=e.attributes[s];return s+n.itemSize+n.normalized+n.array.constructor.name})].join()}const kf=new Mt,zf=480;function Sf(t,e,o){const s=new Map;for(let a=0;a<e.length;a+=3){const r=3*e[a],h=3*e[a+1],c=3*e[a+2],l=Math.floor((t[r]+t[h]+t[c])/(3*o)),f=Math.floor((t[r+2]+t[h+2]+t[c+2])/(3*o)),d=(l+4096)*8192+(l&1?4096-f:f+4096);s.has(d)||s.set(d,[]),s.get(d).push(e[a],e[a+1],e[a+2])}const n=new be,i=new K;return[...s].sort((a,r)=>a[0]-r[0]).map(([,a])=>{n.makeEmpty();for(const r of a)n.expandByPoint(i.fromArray(t,3*r));return{index:a,ball:n.getBoundingSphere(new Ao)}})}function _f(t){const e=t[0].geometry,o=new Vt,s=[];let n=0,i=0;for(const{geometry:{attributes:{position:c},index:l}}of t)n+=c.count,i+=l.count;for(const c of Object.keys(e.attributes)){const{itemSize:l,normalized:f,array:d}=e.attributes[c],u=new d.constructor(n*l);let p=0;for(const m of t){const g=m.geometry.attributes[c].array;u.set(g,p),p+=g.length}o.setAttribute(c,new Ct(u,l,f))}const a=n>65535?new Uint32Array(i):new Uint16Array(i);let r=0,h=0;for(const c of t){const{position:l}=c.geometry.attributes,{array:f}=c.geometry.index,d=c.geometry.boundingSphere;for(const u of f.length<3*zf?[{index:f,ball:d}]:Sf(l.array,f,d.radius>400?384:96)){for(let p=0;p<u.index.length;p++)a[h+p]=u.index[p]+r;s.push({start:h,count:u.index.length,ball:u.ball,mesh:c}),h+=u.index.length}r+=l.count}return o.setIndex(new Ct(a,1)),{geometry:o,parts:s}}const pi=new y2,Cf=new Mt;function Pf(t,e,o,s,n){pi.setFromProjectionMatrix(Cf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let i=0,a=-1;for(const r of t)!r.near||!pi.intersectsSphere(r.ball)||(r.start===a?n[i-1]+=r.count:(s[i]=r.start*o,n[i++]=r.count),a=r.start+r.count);return i}function Af(t,e){const o=new Int32Array(e.length),s=new Int32Array(e.length),n=t.geometry.index.array.BYTES_PER_ELEMENT;t.onBeforeRender=(i,a,r)=>{const h=i.getContext(),c=i.extensions.get("WEBGL_multi_draw"),l=Pf(e,r.pair??r,n,o,s),f=Object.getPrototypeOf(h).drawElements;h.drawElements=(d,u,p)=>{if(l)if(c&&l>1)c.multiDrawElementsWEBGL(d,s,0,p,o,0,l);else for(let m=0;m<l;m++)f.call(h,d,s[m],p,o[m])}},t.onAfterRender=i=>{delete i.getContext().drawElements}}function Df(t,e){const o=new Map,s=[],n=[];for(const i of e){const a=Mf(i.mesh);if(!a){s.push(i);continue}o.has(a)||o.set(a,[]),o.get(a).push(i)}for(const i of o.values()){if(i.length<2){s.push(...i);continue}const{geometry:a,parts:r}=_f(i.map(d=>d.mesh)),[{mesh:h}]=i,c=new et(a,h.material),l=new be,f=new Map(i.map(d=>[d.mesh,d]));for(const d of r)d.q=f.get(d.mesh),delete d.mesh;for(const d of i)l.union(d.mesh.geometry.boundingSphere.getBoundingBox(new be)),c.layers.mask|=d.mesh.layers.mask,t.remove(d.mesh),d.mesh=null;a.boundingSphere=l.getBoundingSphere(new Ao),Object.assign(c,{name:h.name,renderOrder:h.renderOrder,castShadow:h.castShadow,receiveShadow:h.receiveShadow,frustumCulled:!1,matrixAutoUpdate:!1}),c.userData.parts=r,Af(c,r),t.add(c),n.push({mesh:c,parts:r})}return{rest:s,welds:n}}function Tf({mesh:t,center:e,radius:o},s){const n=s.distanceTo(e)-o,{distant:i=1/0}=t.userData;return n>i||n>0&&o<.006*n}function jf(t,e,o=Qi(e),{survey:s,stones:n,wood:i,trees:a,yards:r,faces:h,textures:c="full",weld:l=!1}={}){const f=new Xt;let d=[],u=[];f.name="Stage "+e.name,t.add(f);const p=new Ni().setURLModifier(Xn),m=new Promise((v,b)=>{p.onLoad=v,p.onError=()=>b(new Error("A surface texture could not be decoded"))});p.itemStart("stage");const g={track:e,scene:t,group:f,climate:o,loader:p,textures:c,survey:s,stones:n,wood:i,trees:a,yards:r,alpine:e.id==="balea",forest:e.id==="santa",gorge:e.id==="bicaz",steppe:e.id==="dobrogea",andes:!!e.andes,gravel:e.surface==="gravel"&&!e.andes,buildings:[],sightLines:[],mirrorDetail:new yf,shadowCentre:new mt(.5,.5),range:e.id==="balea"?1020:e.id==="santa"?365:e.id==="bicaz"?538:e.id==="dobrogea"?1230:e.andes?900:730,rand:ot(e.length+961),put(v,b,k=!1,z=1/0,M=!1){const C=v.boundingSphere||v.geometry.boundingSphere,S=v.layers.mask&(1<<gt|1<<os),_=(z+C.radius)**2;l&&v.userData.visor&&(b=Math.min(b,v.userData.visor));const P=v.material.userData?.rooted;d.push({mesh:v,range:b,always:k,block:M,rooted:P,center:C.center,radius:C.radius,nearSq:_,reflected:S,cuts:l&&!!v.userData.visor}),v.matrixAutoUpdate=!1,f.add(v)}};g.details=new Gs(g),g.cables=gf(g),w2(g),a3(g),y3(g),g.course=new M2(g.ground,g.creek),g.course.paved=s?.paved,g.course.traffic=s?.traffic,j3(g),Z5(g),lf(g),g.alpine&&uf(g),g.cables.finish(),g.details.finish(),e.layby||(g.course.crowd=n3(e,g.course),h&&dl(g,h)),g.moveProps=k2(g.course),l&&({rest:d,welds:u}=Df(f,d)),p.itemEnd("stage");let y;const x=[],w=new K;return{ready:m,receiveLamps:(v,b)=>dt(v,g,b),fitLighting:g.fitLighting,lamps:g.lampUniforms,shadowCentre:g.shadowCentre,blocked(v,b){return y??=bf(g),y(v,b)},track:e,ground:g.ground,course:g.course,reflectionFar:s?4200:165,prepare(v){g.prepareWoodland?.(v)},capturing(v){g.captureSky(v),g.captureTrees(v)},rearView(v){if(v&&g.shallows?.reset(),g.captureTrees?.(v),v?g.mirrorDetail.enter():g.mirrorDetail.leave(),!l){if(!v){for(const b of x)b.visible=!0;x.length=0;return}for(const b of d)!b.mesh.visible||!Tf(b,w)||(b.mesh.visible=!1,x.push(b.mesh))}},paths:g.paths,follow(v){g.paths=v,v?.show()},shallows:g.shallows,reflect(v,b,k,z,M,C=0,S=!0){g.shallows?.capture(v,g,b,k,z,M,C,S)},update(v,b,k,z,M,C,S,_){!C.excursion&&!C.field&&g.paths?.update(v,C,C.lapStart),g.moveProps?.(C.wreckage,C.debris),g.disturbStream?.(C.excursion,C.time),g.moveRails?.(C.barriers,C.time),g.moveCrowd?.(k,M,C,z),g.updateSky?.(),g.move?.(b,C.rainClock),g.waveFlags?.(v,C.rainClock),g.aimLights(b,M,C,S,_),g.updateWoodland?.(b,k,z,C.rainClock,S===2&&(C.excursion||C.field)?k.position.distanceTo(M.position)-1.12:0),g.shallows?.reset(),w.copy(k.position);const P=y1(g,k,z),{distance:D,cut:A=1}=Jn(z),T=S2[D]*A,j=z2[D]*A;g.edge&&(g.edge.value=j);const L=F=>(F.block?Math.min(F.range,j):F.range*(F.cuts?A:1)*(F.always?1:F.rooted?P:T))+F.radius;for(const{mesh:F,parts:R}of u){F.visible=!1;let U,B;for(const E of R)E.q!==U&&(U=E.q,B=k.position.distanceToSquared(U.center)<L(U)**2,B&&(F.visible=!0)),E.near=B}for(const F of d){const R=k.position.distanceToSquared(F.center);F.mesh.visible=R<L(F)**2,F.reflected&&F.nearSq!==1/0&&(R<F.nearSq?F.mesh.layers.mask|=F.reflected:F.mesh.layers.mask&=~F.reflected)}},dispose(){g.mirrorDetail.dispose(),g.shallows?.dispose(),g.cloudField?.dispose(),g.cover?.dispose(),g.scarp?.map.dispose(),g.trackTextures?.dispose(),g.disposeWoodland?.();const v=new Set;g.disposeCrowd?.(v),f.traverse(b=>{if(!(!b.isMesh&&!b.isPoints)){v.add(b.geometry),v.add(b.material),b.material.map&&v.add(b.material.map);for(const k of Object.values(b.material))k?.isTexture&&!k.isRenderTargetTexture&&v.add(k);for(const k of Object.values(b.material.uniforms||{}))k?.value?.isTexture&&k.value!==t.environment&&!k.value.isRenderTargetTexture&&v.add(k.value);b.material.uniforms?.pattern&&v.add(b.material.uniforms.pattern.value),b.isInstancedMesh&&v.add(b)}});for(const b of v)b.dispose();t.remove(f)}}}const Me=577,mi=(Me-1)*.5;function Ff(t,e){if(t.byteLength!==Me*Me*2)throw Error("Missing terrain heights");const o=new DataView(t);return function(n,i){const a=lt(n/16+mi,0,Me-1),r=lt((i+864)/16+mi,0,Me-1),h=Math.min(Math.floor(a),Me-2),c=Math.min(Math.floor(r),Me-2),l=(c*Me+h)*2,f=l+Me*2,d=me(o.getUint16(l,!0),o.getUint16(l+2,!0),a-h),u=me(o.getUint16(f,!0),o.getUint16(f+2,!0),a-h);return me(d,u,r-c)*.125-e}}function Lf(t){if(t.byteLength!==1024*1024)throw Error("Missing mountain relief");const e=new Uint8Array(t);return function(s,n){const i=s/6+511.5,a=(n+864)/6+511.5,r=Math.min(i,a,1023-i,1023-a);if(r<=0)return 0;const h=Math.floor(i),c=Math.floor(a),l=h+1024*c,f=me(e[l],e[l+1],i-h),d=me(e[l+1024],e[l+1025],i-h);return(me(f,d,a-c)-128)*.25*Math.min(1,r/24)}}const Rf={balea:["/topography/balea.bin","/topography/balea-land.bin","/topography/balea-relief.bin"],apuseni:["/topography/apuseni.bin","/topography/apuseni-land.bin"],bicaz:["/topography/bicaz.bin","/topography/bicaz-land.bin"],dobrogea:["/topography/dobrogea.bin","/topography/dobrogea-land.bin"]},Mn=new Map;let kn;async function Bf(t,e){return Xe(t,"Terrain unavailable for "+e)}async function Uf(t){if(t.andes)return kn?.track!==t&&(kn={track:t,survey:await w1(t)}),kn.survey;const e=Rf[t.id];if(!(!e||t.layby)){if(!Mn.has(t.id)){const[o,s,n]=await Promise.all(e.map(a=>Bf(a,t.name))),i=Ff(o,t.startAltitude);if(s.byteLength!==640*640*2)throw Error("Missing ground cover");i.land=new Uint8Array(s),n&&(i.incise=Lf(n)),Mn.set(t.id,i)}return Mn.get(t.id)}}class Nr{constructor(e,o,s=!1,n){this.showcase=s;const i=this.count=Math.floor((s?29800:8700)*(.36+.64*o.rain)),a=ot(3157),r=new Zn;r.setAttribute("position",new wt([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),r.setIndex([0,1,2,2,1,3]),r.setAttribute("drop",new io(Float32Array.from({length:4*i},a),4));const h=new Gt(0,0,0,-1),c=new mt;if(n?.gallery){const[d,u]=n.gallery,p=n.sample((d+u)*.5);h.set(p.x,p.z,p.y,(u-d)*.5+.24),c.set(Math.sin(p.heading),-Math.cos(p.heading))}this.uniforms={spanGallery:{value:h},galleryAxis:{value:c},time:{value:0},screen:{value:new mt},wind:{value:o.wind},shutter:{value:s?.015:.016},strength:{value:o.rain},travel:{value:new K},pan:{value:new K},lightGain:{value:s?1.52:1.04},lamp:{value:new Mt},lit:{value:1},head:{value:new K(.55,.617,-2.035)},beams:{value:new mt(1,1)}};const l=new At({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:it,vertexShader:`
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
        }`});l.forceSinglePass=!0;const f=this.mesh=new et(r,l);f.frustumCulled=!1,f.renderOrder=10,e.add(f)}update(e,o,s,n,i,a,r=!0,h=null,c=!1,l=null){const f=this.uniforms;if(this.mesh.geometry.instanceCount=Math.floor(this.count*(s==="high"?1:s==="medium"?.67:.35)),this.clock=a?.wiper?.clock??(this.clock??0)+o,this.shutter??=f.shutter.value,f.time.value=this.clock+(h?.time||0),f.shutter.value=h?.0015:this.shutter,n.getDrawingBufferSize(f.screen.value),f.travel.value.set(a?.v||0,0,-(a?.u||0)).applyQuaternion(i.quaternion),f.pan.value.set(0,0,0),c){const d=f.pan.value.subVectors(i.position,e.position);d.y+=.786;const u=Math.max(1,d.lengthSq());d.cross(f.travel.value).multiplyScalar(1/u),f.travel.value.set(0,0,0)}if(l){f.lamp.value.copy(l.lampFrame.value),f.head.value.copy(l.headPosition.value);const d=l.bulbsOn.value;f.beams.value.set(d.x,d.y)}else f.lamp.value.compose(i.position,i.quaternion,i.scale).invert(),f.beams.value.set(1,1);f.lit.value=r?1:0}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}({...Ji.santa});const Ot={middle:-11,wide:51,high:47,x:.75,y:.6},Ie=Math.PI/180,gi=(t,e)=>e*t+(1-e)*t*t*t,If=(t,e)=>[(Ot.middle+Ot.wide*gi(2*t-1,Ot.x))*Ie,Ot.high*gi(2*e-1,Ot.y)*Ie],go=t=>"("+t.toFixed(6)+")",Ef=`
  vec3 heading(vec2 q){
    vec2 t=q*2.-1.,k=vec2(${Ot.x},${Ot.y});
    vec2 a=k*t+(1.-k)*t*t*t;
    float az=${go(Ot.middle*Ie)}+${go(Ot.wide*Ie)}*a.x,el=${go(Ot.high*Ie)}*a.y;
    return vec3(sin(az)*cos(el),sin(el),-cos(az)*cos(el));
  }
  // The way back: solves the cubic for the place that shows a heading.
  vec2 placeOf(vec3 d){
    vec2 a=vec2((atan(d.x,-d.z)-${go(Ot.middle*Ie)})/${go(Ot.wide*Ie)},asin(clamp(d.y,-1.,1.))/${go(Ot.high*Ie)});
    vec2 k=vec2(${Ot.x},${Ot.y}),p=k/(1.-k),m=2.*sqrt(p/3.);
    return m*sinh(asinh(3.*a/(1.-k)/(p*m))/3.)*.5+.5;
  }`,us={...Ji.avenueDusk,wetness:1,shaft:0,rain:1,wind:2.4};function Vf({ancho:t,alto:e,ojo:o,frente:s},n){const i=new Vt,a=new Float32Array(3*t*e),r=[];for(let h=0;h<e;h++)for(let c=0;c<t;c++){const l=h*t+c,[f,d]=If(c/(t-1),h/(e-1)),u=Math.exp(n[l]/65535*Math.log(400)),p=u*Math.cos(d);a[3*l]=o[0]+Math.sin(s+f)*p,a[3*l+1]=o[1]+Math.sin(d)*u,a[3*l+2]=o[2]-Math.cos(s+f)*p,c&&h&&r.push(l-t-1,l-t,l,l-t-1,l,l-1)}return i.setAttribute("position",new Ct(a,3)),i.setIndex(new Ct(new Uint32Array(r),1)),i}function qf(t){const e=new DataView(t).getUint32(0,!0);return{place:JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),distances:new Uint16Array(t.slice(4+e))}}function Nf(t,e){return new At({name:"Cover",fog:!1,side:it,uniforms:{picture:{value:t},eye:{value:new K(...e.ojo)},ahead:{value:e.frente},toCar:{value:new Mt},axles:{value:new mt},reach:{value:2},lamp:{value:new K},mirror:{value:null},toMirror:{value:new Mt},time:{value:0}},vertexShader:`
      varying vec3 at;
      void main(){at=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      varying vec3 at;
      uniform sampler2D picture,mirror;uniform vec3 eye,lamp;uniform float ahead,time,reach;uniform vec2 axles;
      uniform mat4 toCar,toMirror;
      ${Ef}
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
      }`})}const xi=async(t,e)=>{const o=await new ao().loadAsync(Xn(t));return o.colorSpace=e,o};class Of{constructor(){this.camera=new to(30,1,.075,900),this.eye=new to,this.offset=this.target=0,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.clock=this.gap=0,window.addEventListener("pointermove",e=>{!this.reduced&&!Dt&&(this.target=(e.clientX/innerWidth-.5)*.09)})}async prepare(){const[e,o,s]=await Promise.all([xi("/circunvalar/titulo.webp",P2),xi("/circunvalar/titulo-alrededor.webp",Zt),Xe("/circunvalar/titulo.bin","Title scene could not be loaded")]),{place:n,distances:i}=qf(s),a=this.scene=new co;this.place=n,o.mapping=Hn,a.environment=o,a.environmentIntensity=1.15,a.fog=new sa(us.fog,1e-6),this.picture=e,e.anisotropy=4,this.ground=new et(Vf(n,i),Nf(e,n)),this.ground.frustumCulled=!1,this.rain=new Nr(a,us,!0),this.rain.uniforms.lightGain.value=4,this.rain.uniforms.shutter.value=.026;const r=this.sun=new ts(us.sunColor,1.5),h=new ts(16767406,1.05);r.position.set(...n.sol).multiplyScalar(50),h.position.set(-9,8,-5),a.add(this.ground,r,r.target,h,new tr(11120336,5917252,.8)),this.base=Math.hypot(n.ojo[0],n.ojo[2]),this.angle=Math.atan2(-n.ojo[0],-n.ojo[2])}upload(e){const{capabilities:o}=e,s=o.maxTextureSize;_2||(o.maxTextureSize=Math.max(s,2048)),e.initTexture(this.picture),o.maxTextureSize=s}async show(e,o,s,n,i,a){if(this.ready??=this.prepare().catch(d=>{throw this.ready=null,d}),this.exterior=o,this.optics=i,this.quality=a,await this.ready,this.exterior!==o)return;this.upload(e),s!==this.car&&(this.halos?.dispose(),this.halos=new $s(this.scene,s),this.car=s);const r=this.model=o.root,{track:h,wheelbase:c,halfLength:l=2}=s.dynamics,f=this.ground.material.uniforms;this.scene.add(r),r.visible=!0,r.rotation.set(this.place.cabeceo,0,this.place.balanceo,"YXZ"),r.position.set(0,.004,Math.max(0,l-2.2)).applyEuler(r.rotation),r.updateMatrixWorld(!0),f.toCar.value.copy(r.matrixWorld).invert(),f.axles.value.set(h/2,c/2),f.reach.value=l,f.lamp.value.fromArray(s.headlights?.[0]??[.53,.61,-2]),f.lamp.value.x=Math.abs(f.lamp.value.x),this.rain.uniforms.head.value.copy(f.lamp.value),this.offset=this.target=0,this.dirty=!0}mirror(e){const{eye:o,camera:s,model:n}=this,i=new K(0,1,0).applyQuaternion(n.quaternion),a=new K().setFromMatrixPosition(n.matrixWorld);if(!this.under){const u=e.extensions.has("EXT_color_buffer_float");this.under=new Ne(Dt?512:1024,Dt?256:576,{type:u?ie:C2,generateMipmaps:!0,minFilter:fe})}const r=2*(s.position.dot(i)-a.dot(i)),h=new K(0,0,-1).transformDirection(s.matrixWorld).reflect(i);o.position.copy(s.position).addScaledVector(i,-r),o.up.set(0,1,0).transformDirection(s.matrixWorld).reflect(i),o.lookAt(h.add(o.position)),o.updateMatrixWorld(),o.projectionMatrix.copy(s.projectionMatrix),o.projectionMatrix.elements[8]*=-1,o.projectionMatrixInverse.copy(o.projectionMatrix).invert();const c=this.ground.material.uniforms,l=e.getRenderTarget(),f=e.getClearAlpha(),d=this.halos.group.visible;c.toMirror.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse),c.mirror.value=null,this.ground.visible=this.halos.group.visible=this.rain.mesh.visible=!1,e.setRenderTarget(this.under),e.setClearAlpha(0),e.clear(),e.render(this.scene,o),e.setRenderTarget(l),e.setClearAlpha(f),this.ground.visible=this.rain.mesh.visible=!0,this.halos.group.visible=d,c.mirror.value=this.under.texture}draw(e,o,s){if(this.gap+=s,!this.dirty&&!this.photo&&(this.reduced||this.gap<.029))return;this.photo=!1;const n=Math.min(this.gap,.083);this.gap=0,this.clock+=n,this.offset+=(this.target-this.offset)*(1-Math.exp(-4.2*n));const i=this.camera,a=this.angle+this.offset,r=this.base,h=o<=1.05,c=Math.max(h?Math.max(4.88,5.32*o):o<1.38?7.12:6.68,3.59*o),l=this.car.dynamics.halfLength>2.7?1.2:1,f=h?.036:o<1.38?.195:.178,d=h?Math.max(-.012,.12-.164*o):-.026;i.position.set(-Math.sin(a)*r,this.place.ojo[1],-Math.cos(a)*r),i.lookAt(0,this.place.mira,0),i.fov=Ce.radToDeg(2*Math.atan(Math.min(c*l/(2*r*o),.95))),i.setViewOffset(o,1,-o*f,-d,o,1),i.updateMatrixWorld();const u={steer:.145,heave:0,time:this.clock*.33};this.ground.material.uniforms.time.value=this.clock,this.exterior.setFinish?.(null,1,.5,!0),this.exterior.update(u),this.halos.update(this.model,i,1,u,3,!0),this.rain.update(i,n,this.quality,e,this.model,null,!0),(!Dt||this.dirty)&&this.mirror(e),this.optics&&this.quality!=="low"?this.optics.draw(e,this.scene,i,this.sun,us,{mode:3,focus:r-.4,aperture:.35,reset:this.dirty}):(e.clear(),e.render(this.scene,i)),this.dirty=!1}rest(){this.picture?.dispose(),this.under?.dispose(),this.under=null}}const vi=[[0,0],[-.25,.17],[.25,-.38],[-.375,-.054],[.125,.28],[-.125,-.26],[.375,.054],[-.32,.37],[.32,-.17]];function Or(t,e,o=1){if(!(e>0)||e>.107||!o)return 0;const s=Ce.smoothstep(Math.abs(t),2.6,15);return Math.min(2.4,.0128*o*s/e)}const Wr=`
  uniform bool activeHistory,seeCar;
  uniform mat4 worldPrevious,bodyPrevious,eyeToBody;
  uniform vec4 bodyBounds;
  bool carAt(vec4 p){
    if(!seeCar||p.z< -85.)return false;
    vec3 loc=(eyeToBody*p).xyz;
    return loc.y>.036&&loc.y<bodyBounds.y&&loc.z>bodyBounds.z&&loc.z<bodyBounds.w&&abs(loc.x)<bodyBounds.x;
  }
`,Wf=Wr+`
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
  }`,zn=()=>({value:new Mt}),bi=()=>new Ne(1,1,{depthBuffer:!1,type:ie});class Gf{constructor(){this.uniforms={history:{value:null},worldPrevious:zn(),bodyPrevious:zn(),eyeToBody:zn(),shutterJitter:{value:new mt},activeHistory:{value:!1},seeCar:{value:!1},bodyBounds:{value:new Gt},reconstruction:{value:0}},this.before=bi(),this.after=bi(),this.basis=new Mt,this.body=new Mt,this.lens=new Mt,this.position=new K,this.orientation=new Ae,this.index=0,this.shiftX=0,this.shiftY=0,this.mode=-1}start(e,o,s,n,i,a=!1,r=s,h=n,c=1){const l=this.uniforms;e.updateMatrixWorld();const f=!a&&i===this.lastCar&&o===this.mode&&this.before.width===s&&this.before.height===n&&e.position.distanceToSquared(this.position)<12&&Math.abs(e.quaternion.dot(this.orientation))>.993;l.activeHistory.value=f,l.seeCar.value=!!i,i?.userData.shutterBounds?l.bodyBounds.value.copy(i.userData.shutterBounds):l.bodyBounds.value.set(.926,1.53,-2.21,2.31),this.index=f&&c>0?(this.index+1)%vi.length:0;const[d,u]=vi[this.index],p=c*d/r,m=c*u/h;l.shutterJitter.value.set(f?this.shiftX-p:0,f?this.shiftY-m:0),this.shiftX=p,this.shiftY=m,l.reconstruction.value=1-r/s,this.lens.copy(e.projectionMatrix),e.projectionMatrix.elements[8]+=2*p,e.projectionMatrix.elements[9]+=2*m,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),this.before.setSize(s,n),this.after.setSize(s,n),l.history.value=this.before.texture,f&&(l.worldPrevious.value.multiplyMatrices(this.basis,e.matrixWorld),i&&(i.updateMatrixWorld(),l.eyeToBody.value.copy(i.matrixWorld).invert().multiply(e.matrixWorld),l.bodyPrevious.value.multiplyMatrices(this.basis,this.body).multiply(l.eyeToBody.value)))}complete(e,o,s){this.basis.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s&&this.body.copy(s.matrixWorld),this.position.copy(e.position),this.orientation.copy(e.quaternion),e.projectionMatrix.copy(this.lens),e.projectionMatrixInverse.copy(this.lens).invert(),this.lastCar=s,this.mode=o;const n=this.before;this.before=this.after,this.after=n}dispose(){this.before.dispose(),this.after.dispose()}}function $f(t,e,o,s){return!Number.isFinite(t)||!(e>0)?0:Math.min(1.75,Math.abs(t)/e*o*Or(t,o,s))}class Yf{constructor(){this.uniforms={wheelGeometry:{value:new Gt},hubMotion:{value:Array.from({length:4},()=>new Gt)},hubProjection:{value:new Mt},rolling:{value:!1}}}update(e,o,s,n,i){const a=this.uniforms;if(a.rolling.value=!1,!o||!s?.tyres||!(n>0)||!i)return;const{track:r,wheelbase:h,wheelRadius:c,tyreWidth:l=.164}=s.spec;a.wheelGeometry.value.set(r*.5,h*.5,c,l*.5);for(let f=0;f<4;f++){const d=$f(s.tyres[f].speed,c,n,i),u=s.wheelSteer[f];a.hubMotion.value[f].set(c+s.wheelDrop[f],Math.sin(u),Math.cos(u),d),d>.013&&(a.rolling.value=!0)}a.rolling.value&&a.hubProjection.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(o.matrixWorld)}}const Xf=`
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
`;function Hf(){const o=new Float32Array(262144),s=ot(3541);for(const[a,r]of[[4,.43],[8,.255],[16,.155],[32,.104],[64,.056]]){const h=Float32Array.from({length:a**3},s),c=64/a,l=a*a,f=Array.from({length:64},(u,p)=>{const m=Math.floor(p/c),g=p/c-m;return[m,(m+1)%a,g*g*(3-2*g)]});let d=0;for(const[u,p,m]of f)for(const[g,y,x]of f){const w=u*l+g*a,v=u*l+y*a,b=p*l+g*a,k=p*l+y*a,z=(1-x)*(1-m),M=x*(1-m),C=(1-x)*m,S=x*m;for(const[_,P,D]of f){const A=h[_+w]*z+h[_+v]*M+h[_+b]*C+h[_+k]*S,T=h[P+w]*z+h[P+v]*M+h[P+b]*C+h[P+k]*S;o[d++]+=r*(A+(T-A)*D)}}}const n=Uint8Array.from(o,a=>Math.min(255,Math.max(0,128+398*(a-.5)))),i=new A2(n,64,64,64);return i.format=ea,i.minFilter=i.magFilter=Et,i.wrapR=i.wrapS=i.wrapT=Qt,i.unpackAlignment=1,i.needsUpdate=!0,i}class Kf{constructor(){const e=this.buffer=new Ne(1,1,{type:ie,depthBuffer:!1,minFilter:Rn,magFilter:Rn});this.uniforms={air:{value:e.texture},airSize:{value:new mt},banks:{value:Hf()},occluder:{value:null},toSun:{value:new Mt},eyeToWorld:{value:new Mt},hazeData:{value:new Gt},fogTint:{value:new ht},sunTint:{value:new ht}}}draw(e,o,s,n,i,a,r,h,c){const l=this.uniforms;if(!i.mist||!n.shadow.map||!e.shadowMap.enabled){l.hazeData.value.set(0,0,0,0);return}const f=i.mist<.001?5:3.5,d=Math.ceil(r/f),u=Math.ceil(h/f);this.buffer.setSize(d,u),Oo(this.buffer,c,.026),l.airSize.value.set(d,u),l.occluder.value=n.shadow.map.texture,l.toSun.value.multiplyMatrices(n.shadow.matrix,s.matrixWorld),l.eyeToWorld.value.copy(s.matrixWorld),l.hazeData.value.set(i.mist,i.mistSun,i.mistLift,i.seconds),l.fogTint.value.copy(a.color),l.sunTint.value.copy(n.color),e.setRenderTarget(this.buffer),e.render(o,s)}}const Zf=`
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
`,Qf=`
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
`,Jf=`
  varying vec2 uv0;
  void main(){
    uv0 = uv;
    gl_Position=vec4(position.xy,0.,1.);
  }
`,es=`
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
`,t4=es+`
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
`,e4=es+Wr+Xf+Qf+`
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
`,o4=es+`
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
`;class yi{constructor(e){const o=new ba(1,1,ya);this.samples=Math.min(2,e.capabilities.maxSamples),this.level=0,this.sceneBuffer=new Ne(1,1,{samples:this.samples,type:ie,depthTexture:o}),this.shading=new Ne(1,1,{depthBuffer:!1}),this.size=new mt,this.frames=new Gf,this.wheels=new Yf,this.mist=new Kf,this.uniforms={...this.mist.uniforms,...this.wheels.uniforms,...this.frames.uniforms,lensShift:{value:new mt},cabin:{value:!1},inspection:{value:!1},radiance:{value:this.sceneBuffer.texture},contact:{value:this.shading.texture},depths:{value:o},texel:{value:new mt},slope:{value:new mt},clipPlanes:{value:new mt},light:{value:new K},shutter:{value:0},shafts:{value:0},wet:{value:0},focusMetres:{value:0},iris:{value:1}};const s=new Lt(2,2),n=(i,a)=>{const r=new At({vertexShader:Jf,fragmentShader:i,uniforms:this.uniforms,depthWrite:!1,depthTest:!1,toneMapped:a}),h=new et(s,r);h.frustumCulled=!1;const c=new co;return c.add(h),c};this.ambient=n(t4,!1),this.scatter=n(es+Zf,!1),this.accumulate=n(es+Wf,!1),this.finish=n(e4,!0),this.interior=n(o4,!0),this.interior.children[0].material.transparent=!0}sampling(e){if(e===this.level)return;this.level=e;const o=e?0:this.samples;this.sceneBuffer.samples!==o&&(this.sceneBuffer.dispose(),this.sceneBuffer.samples=o)}draw(e,o,s,n,i,a){const{vehicle:r=null,mode:h,focus:c=0,car:l=null,reset:f=!1,dt:d=0,blur:u=1,band:p=null,level:m=0}=a;this.sampling(m);const g=this.uniforms;g.cabin.value=!1,g.inspection.value=!1,g.radiance.value=this.sceneBuffer.texture,g.depths.value=this.sceneBuffer.depthTexture,e.getDrawingBufferSize(this.size);const{x:y,y:x}=this.size,w=er(m,y,x),v=Math.round(y*w),b=Math.round(x*w);this.frames.start(s,h,y,x,l,f,v,b,D2(r?.speed)),this.sceneBuffer.setSize(v,b),this.shading.setSize(Math.ceil(y/2),Math.ceil(x/2)),Oo(this.sceneBuffer,p,.054),Oo(this.frames.after,p,.048),Oo(this.shading,p,.01),g.texel.value.set(1/v,1/b),g.lensShift.value.set(s.projectionMatrix.elements[8],s.projectionMatrix.elements[9]),g.slope.value.set(1/s.projectionMatrix.elements[0],1/s.projectionMatrix.elements[5]),g.clipPlanes.value.set(s.near,1-s.near/s.far),g.shutter.value=Or(r?.u??0,d,u),this.wheels.update(s,l,r,d,u),g.wet.value=i.wetness,g.focusMetres.value=c,g.iris.value=a.aperture??1,g.shafts.value=i.shaft,e.setRenderTarget(this.sceneBuffer),e.clear(),e.render(o,s),g.light.value.subVectors(n.position,n.target.position).transformDirection(s.matrixWorldInverse),this.mist.draw(e,this.scatter,s,n,i,o.fog,v,b,p),e.setRenderTarget(this.shading),e.render(this.ambient,s),e.setRenderTarget(this.frames.after),e.render(this.accumulate,s),this.frames.complete(s,h,l),g.texel.value.set(1/y,1/x),g.radiance.value=this.frames.before.texture,e.setRenderTarget(a.film?.frame||null),e.clear(),Vc(e,this.finish,s,p)}drawInterior(e,o,s,n=!1){const i=this.uniforms,a=this.interiorBuffer??=new Ne(1,1,{samples:this.samples,type:ie,depthTexture:new ba(1,1,ya)}),{x:r,y:h}=e.getDrawingBufferSize(this.size);a.setSize(r,h),this.shading.setSize(Math.ceil(r/2),Math.ceil(h/2)),Oo(this.shading,null),i.cabin.value=!0,i.inspection.value=n,i.lensShift.value.set(s.projectionMatrix.elements[8],s.projectionMatrix.elements[9]),i.radiance.value=a.texture,i.depths.value=a.depthTexture,i.texel.value.set(1/r,1/h),i.slope.value.set(1/s.projectionMatrix.elements[0],1/s.projectionMatrix.elements[5]),i.clipPlanes.value.set(s.near,1-s.near/s.far),e.setRenderTarget(a),e.setClearColor(0,0),e.clear(),e.render(o,s),e.setRenderTarget(this.shading),e.render(this.ambient,s),e.setRenderTarget(null),e.render(this.interior,s)}}function s4(t,e){const o=t.target.position,{camera:s,mapSize:n}=t.shadow,i=new K().crossVectors(s.up,e).normalize(),a=new K().crossVectors(e,i).normalize();function r(h,c){const l=o.dot(h);o.addScaledVector(h,Math.round(l/c)*c-l)}r(i,(s.right-s.left)/n.x),r(a,(s.top-s.bottom)/n.y),t.position.copy(o).add(e)}function n4(t,e,o){const{camera:s}=t.shadow,n=s.right-s.left,i=s.top-s.bottom,a=new K().crossVectors(s.up,e).normalize(),r=new K().crossVectors(e,a).normalize(),h=.05*Math.min(n,i),c=new K;return(l,f=!1)=>{const d=t.target.position,u=f||l.distanceToSquared(d)>h*h;return u&&(d.copy(l),s4(t,e)),c.subVectors(l,d),o.set(.5+c.dot(a)/n,.5+c.dot(r)/i),u}}function a4(t){const e=Ut(672,966,t)*(1-Ut(1009,1212,t)),o=Ut(1280,1460,t)*(1-Ut(1460,1635,t)),s=Ut(1590,1734,t)*(1-Ut(1755,1870,t)),n=Ut(1800,2300,t);return Math.min(1,.018+.112*e+.252*o+.58*s+.982*n)}class i4{constructor(e,o,s,n,i){this.scene=s,this.track=e,this.base=o,this.sun=n,this.bounce=i,this.live={...o,seconds:0,opening:0,mist:0,mistLift:0,mistSun:0},this.cold=new ht(o.sunColor),this.warm=new ht(16762484),this.rainFog=new ht(o.fog),this.afterFog=new ht(9931895),this.blue=new ht(o.sky),this.fill=new ht(15000814),this.sample(0)}sample(e,o=0){const s=this.scene.fog,n=this.live,i=this.base;n.seconds=o;const a=this.track.sample(e);if(n.mistLift=a.y,this.track.id==="santa"&&!this.track.layby){const r=n.opening=a4(e),h=Math.sqrt(r),c=Ut(696,954,e)*(1-Ut(1082,1357,e)),l=Ut(1960,2150,e)*(1-Ut(2310,2440,e));n.sun=i.sun+r*4.37,n.bounce=i.bounce-.27*r,n.environment=i.environment-.114*r,n.shaft=.042+.047*r,n.leaf=i.leaf+.076*r,n.mist=.00123+.0022*c+.0046*r+.0057*l,n.mistSun=.075+1.62*r,this.scene.environmentIntensity=n.environment,s.color.lerpColors(this.rainFog,this.afterFog,h*.91),s.density=i.density*(1-.49*r),this.sun.color.lerpColors(this.cold,this.warm,Math.min(1,h*1.38)),this.sun.intensity=n.sun,this.bounce.intensity=n.bounce,this.bounce.color.lerpColors(this.blue,this.fill,h)}else if(this.track.id==="bicaz"){const r=Ut(1010,1230,e)*(1-Ut(2710,2950,e)),h=Ut(316,336,e)*(1-Ut(392,411,e));n.opening=.54*(1-h),n.mist=(46e-5+.00117*r)*(1-.97*h),n.mistSun=.89+r*.33}else if(this.track.id==="apuseni")n.opening=.52,n.mist=79e-5,n.mistSun=.95;else if(this.track.id==="balea")n.mist=32e-5,n.mistSun=.28;else if(i.cloud){const r=Ut(i.cloud.from,i.cloud.full,a.y+this.track.datum);n.sun=i.sun+(i.cloud.sun-i.sun)*r,n.shaft=i.shaft*(1-.7*r),s.density=i.density+(i.cloud.density-i.density)*r*r,this.sun.intensity=n.sun}return n}}function Vo(t,e){let o=0,s=1;for(;t>0;)s/=e,o+=s*(t%e),t=Math.floor(t/e);return o}function r4(t,e,o,s){if(!t)return{time:0,lensX:0,lensY:0,pixelX:0,pixelY:0};const n=t+1>>1,i=t&1?1:-1,a=Math.PI*Vo(n,3),r=o>0?i*e/(2e3*o)*Math.sqrt(Vo(n,5)):0;return{lensX:r*Math.cos(a),lensY:r*Math.sin(a),pixelX:i*(Vo(n,7)-.5),pixelY:i*(Vo(n,11)-.5),time:s>0?i*.5*Vo(n,2)/s:0}}function c4(t,e,o,s,n){t.translateX(e.lensX),t.translateY(e.lensY);const i=t.projectionMatrix.elements;i[8]+=2*e.pixelX/s-i[0]*e.lensX/o,i[9]+=2*e.pixelY/n-i[5]*e.lensY/o,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}const l4=`
  varying vec2 coord;
  void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
`,f4=`
  uniform sampler2D frame;
  uniform float fraction;
  varying vec2 coord;
  void main(){
    gl_FragColor=vec4(texture2D(frame,coord).rgb,fraction);
  }
`,h4=`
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
`;class d4{constructor(){const e=()=>new Ne(1,1,{depthBuffer:!1,type:ie});this.frame=e(),this.image=e(),this.samples=0,this.uniforms={frame:{value:this.frame.texture},film:{value:this.image.texture},sensitivity:{value:1},fraction:{value:1}},this.quad=new Lt(2,2);const o=(s,n)=>{const i=new At({vertexShader:l4,fragmentShader:s,uniforms:this.uniforms,depthTest:!1,depthWrite:!1,transparent:n,toneMapped:!n,blending:n?T2:j2}),a=new co,r=new et(this.quad,i);return r.frustumCulled=!1,a.add(r),a};this.expose=o(f4,!0),this.display=o(h4,!1)}size(e,o){(this.frame.width!==e||this.frame.height!==o)&&(this.samples=0,this.frame.setSize(e,o),this.image.setSize(e,o))}add(e,o){e.setRenderTarget(this.image),this.samples||e.clear(),this.uniforms.fraction.value=1/++this.samples,e.render(this.expose,o),e.setRenderTarget(null)}show(e,o,s){this.uniforms.sensitivity.value=Math.pow(2,s),e.setRenderTarget(null),e.clear(),e.render(this.display,o)}dispose(){this.quad.dispose(),this.expose.children[0].material.dispose(),this.display.children[0].material.dispose(),this.frame.dispose(),this.image.dispose()}}const ps=[{name:"Front",angle:-155,elevation:2.4,radius:7.7,focal:45},{name:"Rear",angle:27,elevation:6,radius:7.94,focal:44},{name:"Profile",angle:-88,elevation:1.55,radius:8.9,focal:51},{name:"Overhead",angle:148,elevation:48,radius:13.9,focal:42},{name:"Close-up",angle:-158,elevation:4,height:.62,pan:-1.64,radius:4.7,focal:78}],ms=[{id:"focal",label:"Lens",values:[16,20,24,28,32,35,38,40,42,44,45,48,50,51,55,60,65,70,75,78,80,85,90,100,110,120,135,150],format:t=>t+" mm"},{id:"aperture",label:"Aperture",values:[1.2,1.4,1.8,2,2.8,4,5.6,8,11,16,0],format:t=>t?"ƒ/"+t:"All in focus"},{id:"shutter",label:"Shutter",values:[0,2e3,1e3,500,250,125,80,60,40,30],format:t=>t?"1/"+t:"Freeze"},{id:"ev",label:"Exposure",values:Array.from({length:13},(t,e)=>(e-6)/3),format:t=>(t>0?"+":"")+t.toFixed(1)+" EV"},{id:"roll",label:"Roll",values:Array.from({length:51},(t,e)=>e-25),format:t=>(t>0?"+":"")+t+"°"}],Sn=["Car","Near side","Far side","Landscape"];function u4(t,e){return e===3?90:Math.max(.61,t+(e===1?-.86:e===2?.86:0))}const gs=41,p4=[[1,0,1],[-1,0,1],[1,8,1],[-1,8,1],[1,0,.68],[-1,0,.68],[1,16,1],[-1,16,1],[1,1,.42],[-1,1,.42],[1,25,.64],[-1,25,.64],[1,-3,.34],[-1,-3,.34]];function Gr(t,e){const o=e.halfWidth*.83,s=e.halfLength*.818;return[[0,.77,0],[0,.54,s],[0,.54,-s],[0,1.27,.26],[o,.51,s],[-o,.51,s],[o,.51,-s],[-o,.51,-s],[o,.48,0],[-o,.48,0]].map(n=>new K(...n).applyQuaternion(t.quaternion).add(t.position))}function $r(t,e,o,s=1/0){let n=0;for(let i=0;i<e.length&&n<s;i++)o(t,e[i])&&(n+=i<4?3:1);return n}function m4(t,e,o,s){if(!s)return;const n=t.v*s,i=-t.u*s;o.translateX(n),o.translateZ(i),o.rotateY(-t.rate*s),e.wheelSpin=t.wheelSpin.map((a,r)=>a+t.tyres[r].speed*s/t.spec.wheelRadius),t.wiper.running&&(e.sweep=lt(e.sweep+s/t.wiper.duration,Math.floor(e.sweep),Math.floor(e.sweep)+1))}class g4 extends F2{constructor(e){super(),this.hdr=e,this.film=e?new d4:null,this.done=0,this.dirty=!0,this.ev=0,this.aperture=2.8,this.shutter=125,this.targetPlane=0,this.setPose(0)}setPose(e){this.index=(e+ps.length)%ps.length,this.replayLens=!1,this.reset(),Object.assign(this,ps[this.index]),this.findAngle=!0,this.depth=!1,this.targetPlane=0,this.invalidate()}fromTripod(e,o,s){const n=o.position.clone().sub(e.target).applyQuaternion(s.quaternion.clone().invert());this.angle=Math.atan2(n.x,n.z)*180/Math.PI,this.radius=n.length(),this.elevation=Math.asin(n.y/this.radius)*180/Math.PI,this.height=e.height,this.pan=e.pan,this.roll=e.roll,this.frameX=e.frameX,this.frameY=e.frameY;const i=o.aspect<1.38?1.38/o.aspect:1;this.focal=e.focal*i,this.replayLens=!0,this.findAngle=!1,this.invalidate()}change(e,o){if(e==="pose"){this.setPose(this.index+o);return}if(e==="focus")this.targetPlane=(this.targetPlane+o+Sn.length)%Sn.length;else{const s=ms.find(i=>i.id===e);if(!s)return;let n=s.values.indexOf(this[e]);if(n<0){const i=s.values.findIndex(a=>a>this[e]);n=(i<0?s.values.length:i)-(o>0?1:0)}this[e]=s.values[lt(n+o,0,s.values.length-1)]}e==="ev"?this.dirty=!0:this.invalidate()}get progress(){return this.done/gs}get controls(){const o=(this.hdr?ms:ms.filter(({id:s})=>!["aperture","shutter"].includes(s))).map(({id:s,label:n,format:i,values:a})=>({id:s,label:n,text:i(s==="focal"?Math.round(this[s]):this[s]),first:this[s]===a[0],last:this[s]===a.at(-1)}));return this.hdr&&o.splice(2,0,{id:"focus",label:"Focus",text:Sn[this.targetPlane]}),[{id:"pose",label:"Camera",text:this.replayLens?"Replay":ps[this.index].name},...o]}orbit(e,o,s=!1){s?(this.frameX=lt(this.frameX+e,.108,.892),this.frameY=lt(this.frameY+o,.125,.875)):(this.angle=(this.angle+e*248)%360,this.elevation=lt(this.elevation+o*101,-12,84)),this.invalidate()}dolly(e){this.radius=lt(this.radius*Math.exp(e),2.72,this.replayLens?96:24),this.invalidate()}invalidate(){this.film&&(this.film.samples=0),this.done=0,this.dirty=!0}avoidObstacles(e,o,s,n){const{angle:i,radius:a,elevation:r,focal:h}=this,c=Gr(o,s.spec),l=ms[0].values;let f,d=1/0;for(const[u,p,m]of p4){this.angle=u*i,this.elevation=lt(r+p,-12,84),this.radius=Math.max(2.94,a*m),super.place(e,o,s,n);const g=$r(e.position,c,n.blocked,d);if(g>=d)continue;const y=h*this.radius/a;if(this.focal=l.reduce((x,w)=>Math.abs(x-y)<Math.abs(w-y)?x:w),d=g,f={angle:this.angle,elevation:this.elevation,radius:this.radius,focal:this.focal},g===0)break}Object.assign(this,f)}place(e,o,s,n){this.findAngle&&n?.blocked&&this.avoidObstacles(e,o,s,n),this.findAngle=!1,super.place(e,o,s,n),e.aspect<1.38&&(e.fov=2*Math.atan(Math.tan(e.fov*Math.PI/360)*1.38/e.aspect)*180/Math.PI),this.focusDepth=u4(e.position.distanceTo(this.target),this.targetPlane)}expose(e,o,s,n,i){const a=this.ray;e.position.sub(o.position),m4(s,n,o,a.time),e.position.add(o.position),or(e,this),c4(e,a,this.focusDepth,i.width,i.height)}capture(){this.requested=!0}draw(e,o,s){const n=e.r,i=n.domElement;let a=this.done>=gs;if(!(!this.dirty&&!this.requested&&a)){if(!a||!this.hdr){this.film&&this.film.size(i.width,i.height),this.ray=r4(this.done,this.focal,this.aperture,this.shutter);const r=n.toneMappingExposure;this.hdr||(n.toneMappingExposure*=Math.pow(2,this.ev));try{e.draw(o,2,0,0,this)}finally{n.toneMappingExposure=r}this.done=this.hdr?this.film.samples:gs,a=this.done>=gs}if(this.film?.show(n,e.cam,this.ev),this.dirty=!1,a&&this.requested){this.requested=!1;const r=o.track.name+" "+Math.round(o.s)+"m "+Math.round(this.focal)+"mm";L2(i,r,h=>s(h?"Photo captured":"Capture unavailable"))}}}dispose(){this.film?.dispose()}}const x4={balea:[[384,4.07,1.19],[595,10.5,13],[843,-9,12],[1752,11.3,9.3],[1875,-9,14],[2069,11,15],[2295,-4.36,1.15],[2609,5.63,2.1],[2847,11,12],[3029,-6.2,1.86],[3177,10,7.8]],santa:[[341,-5,.81],[1030,-5.24,2.77],[1270,5.75,2.53],[2292,-4.21,.92],[2652,-5.6,1.35],[2861,4.62,3.8],[3064,-4.77,1.01],[3186,-5.6,2.1]],bicaz:[[324,3.8,.87],[415,-3.96,1.24],[612,-8.4,7],[806,10,6],[1375,4.92,1.13],[1955,-5.24,2.53],[2338,-4.43,1.38],[2700,3.7,.67]],dobrogea:[[160,7.8,1.4],[485,-9,4.5],[1217,7,.8],[1489,-5,1.1],[2170,14,7.7],[2352,11,5.8],[3178,-7,1.74]],apuseni:[[156,5.13,1.31],[622,-7,4.14],[1e3,7.44,6],[1810,4.7,.74],[2415,6.8,1.8],[2676,9.3,4.89],[2917,6.43,2.03],[3167,-6.2,1.37],[3482,5.6,1.21]]},wi=[4.25,4.14,4.71,3.8,5.42,4.02,4.95,3.91,4.46],Mi=[null,null,3,null,null,1,null,2,null,null,0,null,null,3],ki=t=>Math.round(t*Ts),Go=(t,e,o)=>t.sample(e.start+(e.end-e.start)*o);function v4(t){const e=[];let o=t.start;for(const s of[...t.cuts,t.tick]){const n=e.length;for(;o<s;){const i=e.length,a=t.sample(o),r=Math.min(wi[i%wi.length],Math.max(3,76/Math.max(1,Math.abs(a.u))));let h=Math.min(s,o+ki(r));const c=s-h;c>0&&c<ki(1.86)&&(r+c/Ts<5.4?h=s:h=Math.floor((o+s)/2)),e.push({start:o,end:h,index:i,opening:i===n,closing:h===s}),o=h}}return e}const xo=new K,_n=new K,zi=new Ae,xs=new K;function b4(t,e,o){zi.copy(t.quaternion).invert();let s=0;for(let n=0;n<8;n++){xs.set((n&1?1:-1)*(o.halfWidth+.105),n&2?1.46:0,(n&4?1:-1)*(o.halfLength+.048)).applyQuaternion(e.quaternion).add(e.position).sub(t.position).applyQuaternion(zi);const i=Math.max(Math.abs(xs.x)/t.aspect,Math.abs(xs.y));s=Math.max(s,i/Math.max(.15,-xs.z))}return .846*10.125/s}class y4 extends R2{constructor(e,o,s,n=!1){super({station:e,side:o,rise:s,height:.786,pan:-.13,frameY:.51}),this.broadcast=!0,this.wide=n,this.mic={}}place(e,o,s,n){super.place(e,o,s,n);const i=xo.subVectors(e.position,this.target).length(),a=this.wide?.73:1,r=4.46*i/Math.sqrt(1+(i/26)**2),h=Math.min(1,e.aspect*9/16),c=lt(r*a,5,109)*h,l=b4(e,o,s.spec);this.focal=c/(1+(c/l)**10)**.1,e.fov=2*Math.atan(10.125/this.focal)*180/Math.PI,this.focus=this.wide?0:i,xo.normalize(),_n.set(s.v,0,-s.u).applyQuaternion(o.quaternion);const f=s.track.sample(this.station).heading;this.mic.distance=i,this.mic.radial=_n.dot(xo),this.mic.pan=Math.sign(this.side)*(xo.z*Math.cos(f)-xo.x*Math.sin(f)),this.mic.front=_n.set(0,0,-1).applyQuaternion(o.quaternion).dot(xo),this.mic.listener??={track:s.track,s:this.station,offset:this.side,yaw:-Math.sign(this.side)*Math.PI*.5,cover:B2(s.track,this.station)}}}const w4=[.48,.06,.94,.28,.7,.001,.999];function M4(t,e,o,s){const n=new je;return w4.map(i=>(ve(n,Go(t,e,i),s),Gr(n,o)))}function k4(t,e,o){const s=new je,n=[],i=e.end-.001;for(let a=e.start;ve(s,t.sample(a),o),n.push(new K(0,.786,-.13).applyQuaternion(s.quaternion).add(s.position)),a!==i;a=Math.min(i,a+8));return n}function z4(t,e){const o=new K,s=new K;for(let n=1;n<t.length;n++){o.subVectors(t[n],t[n-1]),s.subVectors(e,t[n-1]);const i=lt(s.dot(o)/Math.max(1e-5,o.lengthSq()),0,1);if(s.addScaledVector(o,-i).lengthSq()<3.05**2)return!0}return!1}function S4(t,e,o,s,n){const i=Go(t,e,0),a=Go(t,e,.999),r=Go(t,e,.5),[h,c]=[Math.min(i.s,a.s),Math.max(i.s,a.s)],l=s.gallery&&c>s.gallery[0]&&h<s.gallery[1],f=x4[s.id]?.find(([D])=>D>=h&&D<c),d=a.s<i.s?-1:1,u=c-h<7,{index:p,opening:m,closing:g}=e,y=Mi[p%Mi.length];if(!m&&!g&&!f&&!u&&y!==null)return{mode:y};const x=p%2?1:-1,w=s.width*.5,v=f?.[0]??(m?Math.max(i.s+8,a.s-3):u?r.s+7.3*x:g?a.s-8*d:Go(t,e,[.58,.44,.69,.38][p%4]).s),b=f?.[1]??x*(w+[1.72,.52,1.23,2.36][p%4]),k=f?.[2]??(m?.75:l?1.66:[1.37,.79,3.4,1.59,2.57][p%5]),z=[[v,b,k],[v,-b,k],[v+3.4,x*(w+.5),1.87],[v-3.1,-x*(w+.78),2.71],[r.s,x*(w+.29),3.7],[r.s,-x*(w+.38),3.21],[r.s,0,l?3.96:11.6]];if(m&&i.s<3&&c<40){const D=c<6?6.75:Math.max(18,c-1);z.unshift([D,-w+.09,1.08],[D,w-.12,1.18])}l&&z.unshift([v,4.02,1.51],[r.s,-4.28,1.64]);const M=M4(t,e,n,s),C=new K,S=k4(t,e,s);let _=1/0,P;for(const[D,A,T]of z){const j=new y4(D,A,T,T>4.5);if(j.anchor(C,s,o),z4(S,C))continue;let L=0;for(const F of M){if(C.distanceToSquared(F[0])<10.89){L=1/0;break}if(o.blocked&&(L+=$r(C,F,o.blocked,_-L)),L>=_)break}if(!(L>=_)&&(_=L,P=j,!L))break}return!P||_>7?{mode:p%2?3:2}:{mode:2,shot:P}}class _4{constructor(e,o){this.tape=e,this.world=o,this.clips=v4(e)}at(e){const o=this.clips.find(i=>i.end>e)??this.clips.at(-1);if(!o)return{mode:2};const{spec:s,track:n}=this.tape.chapters[0].state;return o.camera??=S4(this.tape,o,this.world,n,s)}}const Yr=2;function Xr(t,{wheelRadius:e,tyreWidth:o=.155,track:s,wheelbase:n,pickup:i}){const a=[],r=[],h=[],c=[];function l(d,u){const{position:p,normal:m}=d.attributes,g=new Map,y=new Uint32Array(p.count),x=[],w=a.length/3,v=u<0?120:u<.5?i?19:25:31;for(let z=0;z<p.count;z++){const M=p.getX(z),C=p.getY(z),S=p.getZ(z),_=Math.round(M*v)+512*(Math.round(C*v)+512*Math.round(S*v));let P=g.get(_);P===void 0?(P=a.length/3,g.set(_,P),a.push(M,C,S),r.push(m.getX(z),m.getY(z),m.getZ(z)),h.push(u,0),x.push(1)):(a[P*3]+=M,a[P*3+1]+=C,a[P*3+2]+=S,r[P*3]+=m.getX(z),r[P*3+1]+=m.getY(z),r[P*3+2]+=m.getZ(z),x[P-w]++),y[z]=P}for(let z=0;z<x.length;z++){const M=(z+w)*3;for(let C=0;C<3;C++)a[M+C]/=x[z];Math.hypot(r[M],r[M+1],r[M+2])<1e-5&&(r[M+1]=1)}const b=d.index?.array||null,k=new Set;for(let z=0;z<(b?.length||p.count);z+=3){const M=y[b?b[z]:z],C=y[b?b[z+1]:z+1],S=y[b?b[z+2]:z+2];if(M===C||M===S||C===S)continue;const _=Math.min(M,C,S),P=Math.max(M,C,S),D=M+C+S-P-_,A=(_*65536+D)*65536+P;k.has(A)||(k.add(A),c.push(M,C,S))}}for(const d of t)l(d.geometry,d.tone);for(const d of[-1,1])for(const u of[-1,1])for(const[p,m,g]of[[e,o-.008,.05],[e*.593,o+.005,.53],[e*.216,o+.022,.88]]){const y=new $o(p,p,m,28).rotateZ(Math.PI/2).translate(d*s*.5,e,u*n*.5),x=h.length;l(y,g);for(let w=x+1;w<h.length;w+=2)h[w]=1;y.dispose()}const f=new Vt;return f.setAttribute("position",new wt(a,3)),f.setAttribute("normal",new wt(r,3)),f.setAttribute("ink",new wt(h,2)),f.setIndex(c),f.normalizeNormals(),f.computeBoundingSphere(),f.boundingSphere.radius+=.42,f}const C4=`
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
  }`,P4=`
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
  }`;function A4(t){return Ce.smoothstep(t,3.8,10.2)*(1-Ce.smoothstep(t,65,108))}function D4(t){const e=Math.abs(t);return Ce.lerp(.3,1,Ce.smoothstep(e,2.5,9))*(1-Ce.smoothstep(e,170,260))}class Os{constructor(e,o){const{panels:s,ride:n}=e.silhouette();this.geometry=Xr(s,o);const i=this.uniforms={hub:{value:new K(o.track*.5,o.wheelbase*.5,n)},chassis:{value:new Gt},fade:{value:0},stopLight:{value:0}},a=this.root=new Xt;a.name="Personal best",a.visible=!1;for(const r of[!0,!1]){const h=new At({uniforms:i,vertexShader:C4,fragmentShader:r?"void main(){gl_FragColor=vec4(0.);}":P4,side:it,transparent:!0,forceSinglePass:!0,depthWrite:r,colorWrite:!r,depthFunc:r?U2:I2}),c=new et(this.geometry,h);c.renderOrder=r?11:12,c.layers.set(Yr),a.add(c)}}update(e,o,s=!1,n=!1){const i=o?o.s-e.s:0,a=!o||s&&n&&Math.abs(i)<4&&Math.abs(o.offset-e.offset)<1.7?0:(s?D4:A4)(i);this.root.visible=a>0,a&&(ve(this.root,o,e.track),this.uniforms.fade.value=a,this.uniforms.chassis.value.set(o.roll,o.pitch,o.heave,o.steer),this.uniforms.stopLight.value=Math.min(1,o.brake*2.7))}dispose(){this.root.removeFromParent(),this.geometry.dispose(),this.root.children.forEach(e=>e.material.dispose())}}function Hr(t,e,o){return Math.abs(e.s-t.s)<2*o.halfLength+.5&&Math.abs(e.offset-t.offset)<2*o.halfWidth+.15}class T4{constructor(e,o,s){this.car=e,this.body=o,this.ghost=new Os(s,e.dynamics),this.spin=0,o&&(o.root.visible=!1)}addTo(e){e.add(this.ghost.root),this.body&&e.add(this.body.root)}update(e,o,s,n=0,i=!1){const{body:a}=this,r=o&&Hr(e,o,this.car.dynamics),h=!!o&&!!a&&!r;this.ghost.update(e,h?null:o,!0,i),a&&(a.root.visible=h&&Math.abs(o.s-e.s)<900,a.root.visible&&(ve(a.root,o,e.track),this.spin=(this.spin+o.speed*s/this.car.dynamics.wheelRadius)%(Math.PI*2),a.setFinish?.(null,n,0,o.lights),a.update({steer:o.steer,brake:lt(o.brake,0,1),roll:o.roll,pitch:o.pitch,heave:o.heave,rainClock:e.view?.rainClock,spin:this.spin,speed:Math.abs(o.speed)*3.6,gear:1})))}dispose(){this.ghost.dispose();const{body:e}=this;e&&(e.root.removeFromParent(),e.root.traverse(o=>{o.geometry?.dispose();for(const s of[o.material].flat())s?.dispose()}))}}const j4={south:6.5,north:6.3,autopista:6.9},ae=5.9,vo=1;let bo;function Si(){if(bo)return bo;const t=document.createElement("canvas"),e=t.getContext("2d");return t.width=1024,t.height=400,e.fillStyle="#14181b",e.fillRect(0,0,1024,400),e.fillStyle="#ffc329",e.fillRect(14,14,996,372),e.fillStyle="#14181b",e.textAlign="center",e.textBaseline="middle",e.font='italic 800 190px "Barlow Condensed",Impact,sans-serif',e.fillText("RADAR",512,140,940),e.font='800 92px "Barlow Condensed",Impact,sans-serif',e.fillText("RANKING DE LOS VALIENTES",512,300,940),bo=new oa(t),bo.colorSpace=Zt,bo.anisotropy=8,bo}class F4{constructor(e,o){const{track:s,course:n}=e;this.root=new Xt,this.root.name="Speed cameras",this.parts=[],this.posts=[],this.lights={},this.course=n;const i=(l,f=!0)=>{const d=new kt(l);return f&&(d.onBeforeCompile=u=>e.receiveLamps(u)),this.parts.push(d),d},a=i({color:9278873,roughness:.42,metalness:.55}),r=i({color:15001315,roughness:.5}),h=i({color:790547,roughness:.12,metalness:.3}),c=i({map:Si(),roughness:.55});o.lamps&&(c.emissive.set(16777215),c.emissiveMap=Si(),c.emissiveIntensity=.22);for(const[l,{way:f,s:d}]of Object.entries(E2)){const u=V2.find(z=>z.id===l),p=u?.sample(d);if(!p||u.land!==s.land)continue;const m=new Xt,g=(u.datum??0)-(s.datum??0),y=j4[f];m.position.set(p.x,p.y+g,p.z),m.rotation.y=-p.heading;const x=p.x+Math.cos(p.heading)*y,w=p.z+Math.sin(p.heading)*y,v=e.ground(x,w)-m.position.y-.3,b=(z,M,...C)=>{const S=new et(z,M);return S.position.set(...C),S.castShadow=S.receiveShadow=!0,this.parts.push(z),m.add(S),S};b(new $o(.075,.12,ae+.35-v,14),a,y,(ae+.35+v)/2,0),b(new $o(.055,.075,y-vo+.1,12).rotateZ(Math.PI/2),a,(y+vo)/2,ae,0),b(new ze(.34,.9,.26),r,y-.02,v+1.75,.16);for(const z of[vo+.35,vo+1.15])b(new ze(.26,.24,.52),r,z,ae-.24,.12),b(new ze(.32,.03,.62),a,z,ae-.1,.14),b(new $o(.075,.075,.05,18).rotateX(Math.PI/2),h,z,ae-.25,.4);b(new ze(.3,.2,.16),h,vo+.75,ae-.25,.2),b(new ze(2.5,1,.05),a,y-1.9,ae-.12,.1),b(new Lt(2.46,.96),c,y-1.9,ae-.12,.13).castShadow=!1;const k=new Fn(new Ei({color:16777215,map:L4(),blending:Te,transparent:!0,depthWrite:!1,fog:!1}));k.position.set(vo+.75,ae-.25,.35),k.scale.setScalar(7),k.visible=!1,this.parts.push(k.material),this.lights[f]=k,m.add(k),this.root.add(m),n&&this.posts.push(n.post({x,y:m.position.y+v,z:w},.12,ae-v,"steel"))}}fire(e){this.lights[e]&&(this.lights[e].fired=performance.now())}update(e){if(wo&&e)for(const o of this.root.children)o.visible=o.position.distanceToSquared(e)<450**2;for(const o of Object.values(this.lights)){const s=o.fired?(performance.now()-o.fired)/1e3:1;o.visible=s<.3,o.material.opacity=1-s/.3}}dispose(){this.root.removeFromParent();for(const e of this.parts)e.dispose();for(const e of this.posts)this.course.drop(e)}}let Cn;function L4(){if(Cn)return Cn;const t=document.createElement("canvas"),e=t.getContext("2d");t.width=t.height=128;const o=e.createRadialGradient(64,64,0,64,64,64);return o.addColorStop(0,"#fff"),o.addColorStop(.12,"#ffffffd0"),o.addColorStop(.4,"#ffffff30"),o.addColorStop(1,"#fff0"),e.fillStyle=o,e.fillRect(0,0,128,128),Cn=new oa(t)}let _i;function R4(){return _i??=Xe("/circunvalar/trafico.bin","Missing city traffic").then(B4).catch(t=>{throw _i=null,t})}function B4(t){const e=new DataView(t).getUint32(0,!0),o=4+e,{scale:s,models:n}=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e)));return sr.map(({name:i})=>{const a=n.find(r=>r.name===i);return{...a,scale:s,lods:a.lods.map(r=>({position:new Int16Array(t,o+r.position,r.count*3),normal:new Int8Array(t,o+r.normal,r.count*3),color:new Uint8Array(t,o+r.color,r.count*4),hub:new Int16Array(t,o+r.hub,r.count*2),index:new Uint16Array(t,o+r.index,r.indices)}))}})}const U4=46,I4=560,Pn=[-1,1],Ci=[1],E4=`
  attribute vec4 skin;
  attribute vec2 hub;
  attribute vec3 tint;
  attribute vec4 state;
  varying vec3 vSkin,vGlow;
  varying float vKind;
`,V4=`
  float spin=state.z;
  mat2 roll=mat2(cos(spin),sin(spin),-sin(spin),cos(spin));
  bool wheel=hub.x>0.;
`;function q4(t){const e=new kt({roughness:.5,metalness:0,side:it,envMapIntensity:1});return e.name="City traffic",e.onBeforeCompile=o=>{t(o),o.vertexShader=E4+o.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        ${V4}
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
 totalEmissiveRadiance+=vGlow;`)},e}const qo=new Mt,No=new Qn(0,0,0,"YXZ"),vs=new Ae,bs=new K,Pi=new K(1,1,1),ys=new ht,ws=new K;class N4{constructor(e,o,s,n=48,i=!0){this.library=e,this.root=new Xt,this.root.name="City traffic",this.dark=s.night?1:s.sunAt&&!s.noon?.7:s.rain?.55:0,this.material=q4(a=>o.receiveLamps(a,.75)),this.rich=i,this.meshes=e.map(a=>a.lods.map((r,h)=>{const c=new Vt,l=1/a.scale,f=new Float32Array(r.position.length),d=new Float32Array(r.hub.length);r.position.forEach((y,x)=>{f[x]=y*l}),r.hub.forEach((y,x)=>{d[x]=y*l}),c.setAttribute("position",new Ct(f,3)),c.setAttribute("normal",new Ct(r.normal,3,!0)),c.setAttribute("skin",new Ct(r.color,4,!0)),c.setAttribute("hub",new Ct(d,2)),c.setIndex(new Ct(r.index,1));const u=h?n:12,p=new io(new Float32Array(u*3),3),m=new io(new Float32Array(u*4),4);p.setUsage(ne),m.setUsage(ne),c.setAttribute("tint",p),c.setAttribute("state",m);const g=new Ht(c,this.material,u);return g.instanceMatrix.setUsage(ne),g.count=0,g.frustumCulled=!1,g.castShadow=!h,g.receiveShadow=!0,this.root.add(g),g})),this.contact=Kr(n),this.glow=G4(n*4+4),this.root.add(this.contact,this.glow),this.cameras=new F4(o,s),this.root.add(this.cameras.root)}update(e,o,s){if(this.root.visible=!!e,!e)return;this.cameras.update(o.position);for(const l of this.meshes)for(const f of l)f.count=0;const n=Math.sin(s*9.4)>-.1,{position:i,color:a}=this.glow.geometry.attributes;let r=0,h=0;const c=(l,f,d,u,p)=>{ws.set(l[0]*f,l[1],l[2]).applyMatrix4(qo),i.setXYZ(h,ws.x,ws.y,ws.z),a.setXYZ(h++,d,u,p)};for(const l of e.cars){if(!l.active)continue;const f=e.pose(l),d=this.library[l.model];bs.set(f.x,f.y+.01,f.z);const u=bs.distanceTo(o.position);if(u>I4)continue;const p=l.hurt>0?0:Math.max(-.035,Math.min(.035,-(l.pull??0)*.006)),m=Math.sin(l.yaw),g=Math.cos(l.yaw);if(No.set(Math.atan(f.slope*g+f.bank*m),-f.bearing,Math.atan(f.bank*g-f.slope*m)),vs.setFromEuler(No),qo.compose(bs,vs,Pi),r<this.contact.instanceMatrix.count&&u<200){const M=sr[l.model];this.contact.setMatrixAt(r++,O4.copy(qo).multiply(W4.makeScale(M.halfWidth*(M.bike?1.7:2.5),1,M.halfLength*2.3)))}(p||l.lean)&&(No.x+=p,No.z-=l.lean??0,vs.setFromEuler(No),qo.compose(bs,vs,Pi));const y=this.meshes[l.model],x=u<(this.rich?U4:26)&&y[0].count<y[0].instanceMatrix.count?y[0]:y[1],w=x.count;if(w>=x.instanceMatrix.count)continue;x.count++,x.setMatrixAt(w,qo),ys.setHex(l.paint);const v=l.hurt>0?n?2:0:n?l.signal:0,{tint:b,state:k}=x.geometry.attributes;if(b.setXYZ(w,ys.r,ys.g,ys.b),k.setXYZW(w,l.brake,v,-l.spin/d.radius%(Math.PI*2),this.dark),d.beacon&&h+2<=i.count)for(const M of Pn){const C=Math.max(0,Math.cos(s*8.5+M*1.1))**5;c(d.beacon,M,1.5*C,.62*C,.06*C)}const z=((o.position.x-f.x)*Math.sin(f.bearing)-(o.position.z-f.z)*Math.cos(f.bearing))/Math.max(1,u);if(!(h+2>i.count)){if(z>.05&&this.dark&&d.head)for(const M of d.head[0]?Pn:Ci)c(d.head,M,...[1,.9,.7].map(C=>C*this.dark*Math.min(1,z*1.5)));else if(z<-.05&&d.tail&&(this.dark||l.brake)){const M=Math.min(1,.3*this.dark+.75*l.brake);for(const C of d.tail[0]?Pn:Ci)c(d.tail,C,M,.03*M,.01*M)}}}for(const l of this.meshes.flat())l.count&&(l.instanceMatrix.needsUpdate=!0,l.geometry.attributes.tint.needsUpdate=!0,l.geometry.attributes.state.needsUpdate=!0);this.contact.count=r,this.contact.instanceMatrix.needsUpdate=!0,this.glow.geometry.setDrawRange(0,h),i.needsUpdate=a.needsUpdate=!0}dispose(){this.root.removeFromParent(),this.cameras.dispose();for(const e of this.root.children)e.geometry.dispose(),e.dispose?.();this.material.dispose(),this.contact.material.dispose(),this.glow.material.dispose()}}const O4=new Mt,W4=new Mt;function Kr(t){const e=new Lt(1,1).rotateX(-Math.PI/2).translate(0,.03,0),o=new At({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){vec2 d=smoothstep(vec2(.55),vec2(1.),abs(p));gl_FragColor=vec4(0.,0.,0.,.62*(1.-d.x)*(1.-d.y));}"}),s=new Ht(e,o,t);return s.frustumCulled=!1,s.renderOrder=2,s.count=0,s}function G4(t){const e=new Vt;for(const n of["position","color"])e.setAttribute(n,new Ct(new Float32Array(t*3),3).setUsage(ne));e.setDrawRange(0,0);const o=new At({transparent:!0,depthWrite:!1,blending:Te,vertexShader:`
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
      }`}),s=new ta(e,o);return s.frustumCulled=!1,s.renderOrder=3,s}const $4=new Mt,Y4=62,X4=new ht(856598),Ai=new ht(11120048),Di=new ht(723724),H4=new ht(15328468),K4=new ht(10226954);function Z4(t,e){const{panels:o}=t.silhouette(),s=Xr(o,e.dynamics),n=s.attributes.ink,i=new Float32Array(n.count*3),a=new Float32Array(n.count),r=new ht(e.livery.colour??"#d8d4c8");for(let f=0;f<n.count;f++){const d=n.getX(f),u=n.getY(f)>0,p=u?d<.3?Di:Ai:d<0?K4:d<.12?Di:d<.3?X4:d>.985?H4:d>.905?Ai:r;i.set([p.r,p.g,p.b],f*3),a[f]=u?0:d<0?1:d>.985?2:0}s.setAttribute("color",new Ct(i,3)),s.setAttribute("glow",new Ct(a,1)),s.deleteAttribute("ink");const h={value:new mt},c=new kt({vertexColors:!0,roughness:.42,metalness:.05,side:it});c.name="Rival from afar",c.onBeforeCompile=f=>{f.uniforms.lampState=h,f.vertexShader=`attribute float glow;
varying float vGlow;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vGlow=glow;`),f.fragmentShader=`uniform vec2 lampState;
varying float vGlow;
`+f.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      if(vGlow>1.5)totalEmissiveRadiance+=vec3(1.,.9,.72)*lampState.x*1.6;
      else if(vGlow>.5)totalEmissiveRadiance+=vec3(1.,.02,.008)*(lampState.x*.4+lampState.y*2.4);`)};const l=new et(s,c);return l.castShadow=l.receiveShadow=!0,l.visible=!1,{mesh:l,state:h}}function An(t){t.removeFromParent(),t.traverse(e=>{e.geometry?.dispose();for(const o of[e.material].flat())o?.dispose()})}class Q4{constructor(e,{light:o=!1,own:s,ownCar:n}){Object.assign(this,{entries:e,light:o,own:s,ownCar:n}),this.root=new Xt,this.root.name="Race field",this.shades=Kr(e.length),this.root.add(this.shades),this.cars=[]}async load(){for(const{car:e}of this.entries){const s=this.light&&this.ownCar?.id===e.id?null:await e.exterior(),n=Z4(s??this.own,e);s&&this.light&&An(s.root);const i=this.light?null:s;i&&(i.root.visible=!1,this.root.add(i.root)),this.root.add(n.mesh),this.cars.push({car:e,full:i,far:n,spin:0})}}update(e,o,s,n=2){const i=e.traffic;if(this.root.visible=!!i?.drivers,!this.root.visible)return;let a=0;i.drivers.forEach((r,h)=>{const c=this.cars[h],{v:l}=r;if(!c)return;const f=Math.abs(i.between(e.s,l.s)),d=!r.gone&&f<950,u=d&&!!c.full&&f<Y4;if(c.far.mesh.visible=d&&!u,c.full&&(c.full.root.visible=u),!d)return;const p=!!(s.night||s.street||s.rain||s.overcast),m=u?c.full.root:c.far.mesh;if(ve(m,l),f<200&&(m.updateMatrixWorld(),this.shades.setMatrixAt(a++,$4.makeScale(l.spec.track*1.5,1,l.spec.wheelbase*1.62).premultiply(m.matrixWorld))),!u){c.far.state.value.set(+p,lt(l.brake*2.7,0,1));return}c.full.setFinish?.(null,s.wetness,0,p);const g=l.view;g.lights=p,g.rainClock=e.view.rainClock,c.full.update(g)}),this.shades.count=a,this.shades.instanceMatrix.needsUpdate=!0}dispose(){for(const{full:e,far:o}of this.cars)e&&An(e.root),An(o.mesh);this.cars=[],this.shades.geometry.dispose(),this.shades.material.dispose(),this.root.removeFromParent()}}const Dn=["minimum","low","medium","high","ultra"],Ms=(t,e)=>Dn[Math.min(Dn.indexOf(t),Dn.indexOf(e))];function Ti(t,e=0){const o=e?"low":"medium";return{...t,effects:Ms(t.effects,"medium"),plants:Ms(t.plants,o),distance:Ms(t.distance,o),reflections:Ms(t.reflections,"low"),shadows:t.shadows==="high"?"medium":t.shadows}}function J4(t,e,o){const s=o?t:Math.floor(t/2),n=o?Math.floor(e/2):e;return o?[{x:0,y:e-n,w:s,h:n},{x:0,y:0,w:s,h:n}]:[{x:0,y:0,w:s,h:n},{x:t-s,y:0,w:s,h:n}]}const th=["car","ext","cam","steady","chaseHeading","lastMode","lastShoulder","lastShot","wasFalling","frame","spray","crash","halos","probe","stageCar"],ji=t=>Object.fromEntries(th.map(e=>[e,t[e]]));class eh{constructor(e,o){this.view=e,this.stacked=o,this.strain=0,this.pane={width:1,height:1}}async load(e){const o=await e.exterior(),{view:s}=this;this.dispose();const n=s.cam.clone();this.second={car:e,ext:o,cam:n,steady:new ar,probe:new nr,frame:0,chaseHeading:null}}fit(e,o){this.panes=J4(e,o,this.stacked);const{w:s,h:n}=this.panes[0];return this.second&&(this.second.cam.aspect=s/n,this.second.cam.updateProjectionMatrix()),s/n}prepare(){const{view:e,second:o}=this,{scene:s,world:n,climate:i}=e;if(this.world!==n&&(this.world=n,this.paths=[n.paths,n.paths?.twin()],o.spray?.dispose(),o.crash?.dispose(),o.halos?.dispose(),o.spray=new ir(s,i,o.car.dynamics),o.crash=new fr(s,n),o.halos=new $s(s,o.car),o.stageCar=o.car),o.cam.far=e.cam.far,o.cam.layers.mask=e.cam.layers.mask,o.ext.prepareStage?.(),s.add(o.ext.root),!this.ghosts){this.ghosts=[new Os(o.ext,o.car.dynamics),new Os(e.ext,e.car.dynamics)];for(const a of this.ghosts)s.add(a.root)}}lend(e){const{view:o}=this,s=ji(o);Object.assign(o,this.second);try{e()}finally{Object.assign(this.second,ji(o)),Object.assign(o,s)}}forEach(e){e(0),this.lend(()=>e(1))}reset(e=null){const{view:o}=this;this.forEach(s=>{e!==null&&e!==s||(o.spray.clear(),this.paths[s]?.clear(),o.chaseHeading=null,o.frame=0)})}ease(e){const{view:o}=this;if(!o.adapts)return o.scalePixels(1);const{budget:s}=o;o.scalePixels(q2[s.observe(e,o.frameLimit,o.preset!=="auto")]),o.preset==="auto"&&s.short>2&&!this.strain&&(s.short=0,this.strain=1,o.easeScenery())}draw(e,o,s,n=0){const{view:i,second:a,pane:r}=this,{r:h,world:c}=i;this.ease(n);const l=[i.ext.root,a.ext.root],f=[i.halos,a.halos],d=[i.ext,a.ext].map(p=>(p.lampsOut??1)>.4),u=h.getViewport(this.viewport??=new Gt);h.setScissorTest(!0);try{this.forEach(p=>{const{vehicle:m,mode:g,shot:y,result:x}=e[p],w=e[1-p],v=l[1-p],b=this.ghosts[p],{x:k,y:z,w:M,h:C}=this.panes[p];h.setViewport(k,z,M,C),h.setScissor(k,z,M,C),r.width=Math.round(M*h.getPixelRatio()),r.height=Math.round(C*h.getPixelRatio()),c.follow(this.paths[p]),c.fitLighting(i.car,i.ext.root),this.showOther(e[p],w.vehicle,v,b),this.ghosts[1-p].root.visible=!1,this.follower=!!p,this.other={vehicle:w.vehicle,body:v,halos:f[1-p],out:d[1-p]},i.draw(m,y?2:g,x?0:o,s,y)})}finally{h.setScissorTest(!1),h.setViewport(u),c.follow(this.paths[0])}}aside(e){const{vehicle:o,body:s,halos:n,out:i}=this.other;s.visible?n.update(s,e,this.view.climate.wetness,o.view,2,o.lights&&i):n.group.visible=!1}showOther({vehicle:e,car:o,mode:s,shot:n},i,a,r){const h=i.excursion||e.excursion,c=e.s-i.s,l=!n&&s===2&&c>0&&c<o.chase.distance+i.spec.halfLength+.8&&Math.abs(i.offset-e.offset)<2.2,f=!h&&(l||Hr(e,i,i.spec));ve(a,i),a.visible=!f&&Math.abs(i.s-e.s)<900;const{s:d,offset:u,yaw:p,steer:m,brake:g}=i,{roll:y,pitch:x,heave:w}=i.view;r.update(e,f?{s:d,offset:u,yaw:p,steer:m,brake:g,roll:y,pitch:x,heave:w}:null,!0,!n&&s!==2),r.root.visible&&(ve(r.root,i),r.uniforms.fade.value=Math.min(.45,r.uniforms.fade.value))}dispose(){const{second:e,view:o}=this;this.ghosts?.forEach(s=>s.dispose()),this.ghosts=null,this.world&&this.world===o.world&&(this.paths[1]?.dispose(),o.world.fitLighting(o.car,o.ext.root)),this.world=null,e&&(e.spray?.dispose(),e.crash?.dispose(),e.halos?.dispose(),e.probe.dispose(),e.ext.root.removeFromParent(),e.ext.root.traverse(s=>{s.geometry?.dispose();for(const n of[s.material].flat())n?.dispose()}),this.second=null)}}const ue=K,Tn=t=>(t.lampsOut??1)>.4,oh=new Ae,sh=new Qn;function Zr(t,e=!1){const o=new ts(e?16773082:16770750,e?2.45:2.55);o.position.set(-90,120,65);const s=e?4:40;return Object.assign(o.shadow.camera,{near:1,far:e?16:300,left:-s,right:s,top:s,bottom:-s}),o.shadow.camera.updateProjectionMatrix(),o.shadow.mapSize.setScalar(e?1536:2048),o.shadow.normalBias=e?.0019:1.04*(2*s/o.shadow.mapSize.x),o.shadow.bias=e?-4e-6:-75e-6,o.castShadow=!0,t.add(o,o.target,new tr(16776175,9208178,e?1.03:1.55)),o}const Fi={bicaz:"/env/fields.hdr",dobrogea:"/env/steppe.hdr",balea:"/env/rainfront.hdr",santa:"/env/autumn.hdr",apuseni:"/env/fields.hdr",circunvalar:"/env/fields.hdr"},jn=new Map;function Li(t){return jn.has(t)||jn.set(t,rr(Fi[t]||Fi.circunvalar).then(e=>(e.mapping=Hn,e))),jn.get(t)}function nh(t){const e=new co;e.environment=t,e.environmentIntensity=.72,e.background=new ht("#293039"),e.fog=new sa(2435632,.026),(e.userData.key=Zr(e,!0)).position.set(-3,6,-3);const s=e.userData.rim=new ts(13625599,3.8);s.position.set(1,1,1.8),e.add(s);const n=e.userData.lift=new Xt;e.add(n);const i=e.userData.service=new ts(16773849,1.16);i.position.set(1,-2,-3),i.visible=!1,e.add(i);const a=new kt({color:3291195,metalness:.08,roughness:.71}),r=e.userData.footprint=new mt;a.onBeforeCompile=c=>{c.uniforms.axles={value:r},c.vertexShader=`varying vec2 bay;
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
    `)};const h=new et(new Lt(200,200),a);h.rotation.x=-Math.PI/2,h.receiveShadow=!0,n.add(h);for(const c of[2.78,2.82]){const l=new et(new rc(c,c+.011,140),new se({color:12766154,transparent:!0,opacity:.22}));l.rotation.x=-Math.PI/2,l.position.y=.003,n.add(l)}return e}function ah(){const t={halfSpan:{value:1.22},extent:{value:2.17}},e=new At({uniforms:t,depthWrite:!1,toneMapped:!1,vertexShader:`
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
      }`}),o=new et(new Lt(80,40),e);return o.visible=!1,o.renderOrder=-2,o}class fh{constructor(e,o=!1){const s=N2(e,o||ka),n=this.r=new O2({canvas:e,context:s,alpha:!0});n.debug.checkShaderErrors=!wo,this.light=o||Dt,this.plainCover=o,Dt&&(n.capabilities.maxTextureSize=Math.min(n.capabilities.maxTextureSize,W2())),n.autoClear=!1,n.toneMapping=G2,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=$2,this.cam=new to(63,1,.13,1500),this.cam.layers.enable(Yr),this.steady=new ar,this.mirrors=new cc(n.extensions.has("EXT_color_buffer_float"),Dt?0:4);const i=new Y2(n),a=new qc;this.studio=nh(i.fromScene(a,.032).texture),this.wall=ah(),this.studio.add(this.wall),this.ready=o||Dt?Promise.resolve():Li("santa").then(r=>{this.env=r}),this.title=new Of,i.dispose(),a.dispose(),this.fleet=new fc(o||Dt?1:3),this.probe=new nr,this.budget=new X2,this.adaptive="auto",this.frameLimit=0,this.share=1,this.strain=0,this.orbit=0,this.orbitY=0,this.zoom=1,this.frame=0,this.drag=null,this.lastInteraction=-10,this.headlamps=!1,this.garageClock=0,this.garageSteer=0,this.lampsMoving=0,e.addEventListener("pointerdown",r=>{this.garage&&(this.fixed&&this.fixed!==4&&this.fixed<6&&this.setAngle(0,!0),this.drag=[r.clientX,r.clientY],e.setPointerCapture(r.pointerId))}),e.addEventListener("pointermove",r=>{if(this.drag){if(this.fixed>=6){const h=this.fixed===7?-1:1;this.orbit+=(r.clientX-this.drag[0])*.008*h,this.orbitY=lt(this.orbitY+(r.clientY-this.drag[1])*.006,-.59,.48)}else this.fixed===4?(this.orbit=lt(this.orbit+(r.clientX-this.drag[0])*.002,-.5,.5),this.orbitY=lt(this.orbitY+(r.clientY-this.drag[1])*.002,-.33,.32)):(this.orbit+=(r.clientX-this.drag[0])*.009,this.orbitY=lt(this.orbitY+(r.clientY-this.drag[1])*.007,-.23,.77));this.drag=[r.clientX,r.clientY],this.lastInteraction=performance.now()/1e3}}),e.addEventListener("lostpointercapture",()=>{this.drag=null}),e.addEventListener("wheel",r=>{this.garage&&(r.preventDefault(),this.zoom=lt(this.zoom+r.deltaY*82e-5,this.fixed>=6?.38:.74,1.37))},{passive:!1}),this.resize()}resize(e=this.preset||"high",o=null){this.preset=e,this.budget.reset(),this.share=1;let s=H2(e,this.custom,this.strain);this.split&&(s=Ti(s)),this.vr&&(s=wa(s,e==="auto")),this.base=s;const n=s.effects;if(this.easeScenery(),this.vr)return this.quality=n,this.r.shadowMap.enabled=s.shadows!=="off",this.fitShadow();const i=o?.width??innerWidth,a=o?.height??innerHeight;this.quality=n,this.aspect=this.split?this.split.fit(Math.max(1,i),Math.max(1,a)):Math.max(1,i)/Math.max(1,a),this.r.setPixelRatio(this.pixelRatio=o?1:Math.min(window.devicePixelRatio,Math.sqrt(K2[s.resolution]/(i*a)),s.resolution==="ultra"?2:1.6)),this.r.setSize(Math.max(1,i),Math.max(1,a),!1),this.cam.aspect=this.aspect,this.cam.updateProjectionMatrix(),this.title.dirty=!0,this.cockpit?.resize(this.aspect),this.r.shadowMap.enabled=s.shadows!=="off",this.fitShadow()}easeScenery(){this.vr?this.detail=wa(this.base,this.preset==="auto",this.vr.strain,this.vr.cut):this.split?this.detail=Ti(this.base,this.split.strain):this.detail=Z2(this.base,this.preset==="auto"?Math.min(2,this.strain):0)}scalePixels(e){e===this.share||this.vr||(this.share=e,this.r.setPixelRatio(this.pixelRatio*e))}get adapts(){return this.adaptive==="on"||this.adaptive!=="off"&&(this.preset==="auto"||this.quality!=="high")}fitPixels(e,o){if(this.vr||this.split||this.quality==="high")return;if(!this.adapts||o?.film)return this.scalePixels(1);const s=o&&!o.broadcast?this.budget.step:this.budget.observe(e,this.frameLimit,!0),n=innerWidth*this.pixelRatio,i=innerHeight*this.pixelRatio;this.scalePixels(er(s,Math.max(n,i),Math.min(n,i)))}fitShadow(){const{sun:e,base:o}=this,s=Q2[o.shadows];if(!e||!s||e.shadow.mapSize.x===s)return;const{shadow:n}=e,{camera:i}=n;n.mapSize.setScalar(s),n.normalBias=1.04*(i.right-i.left)/s,n.map?.dispose(),n.map=null,this.frame=0}async setCar(e){if(this.car===e)return;const[o]=await Promise.all([this.fleet.load(e),this.ready]),[s,n]=o;this.ext?.root.removeFromParent(),this.ghost?.dispose(),this.ghost=null,this.title.exterior===this.ext&&(this.title.exterior=null,this.title.model=null),this.fleet.select(e,o),this.ext=s,this.cockpit=n,this.car=e,this.cockpit.scene.environment=this.env,this.cockpit.scene.environmentIntensity=.48,this.cockpit.resize(this.aspect),this.cockpit.setMirror(this.mirrors.centre.target.texture,this.mirrors.door.target.texture,this.mirrors)}async setRival(e=null){if(this.rival?.car===e)return;const o=this.rivalTurn=(this.rivalTurn||0)+1;if(this.rival?.dispose(),this.rival=null,!e)return;const s=this.light?null:await e.exterior();o===this.rivalTurn&&(this.rival=new T4(e,s,s||this.ext),this.scene&&this.rival.addTo(this.scene))}async setField(e=null){const o=this.fieldTurn=(this.fieldTurn||0)+1;if(this.field?.dispose(),this.field=null,!e)return;const s=new Q4(e,{light:this.light||Dt,own:this.ext,ownCar:this.car});if(await s.load(),o!==this.fieldTurn)return s.dispose();this.field=s,this.scene&&this.scene.add(s.root)}async setTraffic(e=!1){this.cityLibrary=e?await R4():null,!e&&(this.city?.dispose(),this.city=null)}async setSplit(e=null,o=!1){if(this.split?.dispose(),this.split=null,e){const s=new eh(this,o);await s.load(e),this.split=s}this.resize()}async cover(){if(this.plainCover){this.showroom(),this.garage=!1,this.ext.setFinish?.(),this.title.dirty=!0;return}this.garage=!1,!this.light&&this.r.extensions.has("EXT_color_buffer_float")&&(this.optics??=new yi(this.r)),await this.title.show(this.r,this.ext,this.car,this.env,this.optics,this.quality)}drawCover(e){if(this.scalePixels(1),!this.plainCover)return this.title.draw(this.r,this.aspect,e);if(!this.title.dirty&&!this.title.photo)return;const o=this.coverCam??=new to(26,1,.05,30),s=this.aspect,n=s>1.05,i=this.car.pickup?7.54:6.88;o.position.set(-5.09,1.52,-8.19),o.lookAt(0,.68,0),o.fov=2*Ce.radToDeg(Math.atan(Math.max(n?i/s:5.54/s,3.98)/19.35)),o.setViewOffset(s,1,n?-.178*s:-.015*s,n?.032:-.11,s,1),this.studioFrame(o),this.title.dirty=this.title.photo=!1}still(){return new g4(!!this.optics&&this.quality==="high")}director(e){return new _4(e,this.world)}preroll(e,o){this.frame=0,this.chaseHeading=null,this.spray.clear(),this.world.paths?.clear();const s=new J2(e),n=new je,i=Math.max(o-Ts*3,e.start,e.cuts.findLast(h=>h<=o)??0),a=!!this.optics&&this.quality==="high";let r=i;for(let h=i;h<=o;h=Math.min(o,h+(o-h>144?10:4))){const c=s.atTick(h);if(this.world.paths?.update(c.s,c.view),h>o-156&&(ve(n,c),this.spray.update(n,c,0,(h-r)/Ts,this.r.domElement,this.cam,this.sunVector,a,this.quality)),h===o)break;r=h}this.spray.flecks.uniforms.drift.value.set(0,0,0)}prepareStudio(){if(!this.light)return this.workshopLight??=yc(this.studio).catch(e=>{console.warn("Using the neutral inspection lights",e)})}showroom(e=!1){this.garage=!0,(!e||this.fixed===8&&!this.car.estate&&!this.car.pickup)&&(this.panels=new hc,this.fixed=0,this.orbit=-.82,this.orbitY=.015,this.zoom=1,this.pan=0),e||(this.headlamps=!1),this.ext.setFinish?.(null,0,0,this.headlamps),this.lastInteraction=performance.now()/1e3,this.studio.add(this.ext.root),this.studio.userData.footprint.set(this.car.dynamics.track/2,this.car.dynamics.wheelbase/2),this.ext.root.visible=!0,this.ext.root.position.set(0,-.002,0),this.ext.root.rotation.set(0,0,0),this.big=this.car.dynamics.halfLength>2.7?this.measure():null,this.garageSteer=this.fixed?0:.12,this.ext.update({...this.garagePose,rainClock:void 0}),this.ext.update(this.garagePose),this.drawGarage(0)}measure(){const e=new be,o=new be;this.ext.root.updateWorldMatrix(!0,!0),this.ext.root.traverseVisible(i=>{!i.isMesh||[i.material].flat().some(a=>a.transparent)||(i.geometry.boundingBox||i.geometry.computeBoundingBox(),e.union(o.copy(i.geometry.boundingBox).applyMatrix4(i.matrixWorld)))});const{min:s,max:n}=e;return{tall:n.y,length:n.z-s.z,width:2*Math.max(n.x,-s.x),middle:(s.z+n.z)/2,tail:n.z}}get garagePose(){return{...this.panels.pose,steer:this.garageSteer,lights:this.headlamps,rainClock:this.garageClock,occupied:!1}}switchLamps(){this.ext.update(this.garagePose),this.headlamps=!this.headlamps,this.ext.setFinish?.(null,0,0,this.headlamps),this.ext.update(this.garagePose),this.lampsMoving=1}setAngle(e,o=!1){this.fixed=e,this.panels.select(e),this.pan=0,o||(this.orbit=[-.82,0,-Math.PI*.5,Math.PI,0,Math.PI-25.6979*Math.PI/180,2.52,Math.PI*.5,Math.PI+.248][e]),this.orbitY=o?-.145:0,this.zoom=1,this.lastInteraction=performance.now()/1e3,this.garageSteer=0,this.ext.update(this.garagePose),document.querySelectorAll(".angles button").forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.act==="angle:"+e)))}studioFrame(e){this.vr||(this.shineLamps(e),this.r.clear(),this.optics&&this.quality==="high"?this.optics.drawInterior(this.r,this.studio,e,!0):this.r.render(this.studio,e))}shineLamps(e){const o=!!this.garage&&this.headlamps;o&&this.lampShow?.car!==this.car.livery&&(this.lampShow?.dispose(),this.lampShow=new pc(this.studio,this.car)),this.lampShow?.update(this.ext.root,e,o&&Tn(this.ext),this.fixed!==7)}serviceView(e){const o=this.fixed===6,s=this.serviceCamera??=new to(42,1,.022,30),n=this.orbit,i=this.panels.pose,a=i.open;this.ext.update({...e,...i,underside:!o,lights:this.headlamps,rainClock:this.garageClock,occupied:!1}),s.aspect=this.aspect;const r=Math.max(1,1.36/this.aspect),h=o?lt(1.075+this.orbitY,.46,1.53):lt(1.32+this.orbitY,.69,1.555),c=n-Math.PI,{rearEngine:l,pickup:f}=this.car,d=o?((l?1.67:1.88)+.76*(1-a))*r*this.zoom:Math.max(this.big?this.big.width*1.7:3.82,(this.big?this.big.length*1.75:f?7.88:7.27)/this.aspect)*this.zoom,u=d*Math.cos(h),p=o?new ue(.029,f?.79:.711,(l?1.476:f?-1.587:-1.46)+this.pan):new ue(.02,.261,(this.big?.middle??.052)+this.pan);s.position.set(Math.sin(n)*u,d*Math.sin(h)*(o?1:-1),-Math.cos(n)*u).add(p),s.up.set(0,1,0),o||s.up.set(Math.sin(c),0,-Math.cos(c)),s.lookAt(p),s.setViewOffset(this.aspect*1e3,1e3,(o?-27:this.aspect>1.3?-62:-38)*this.aspect,o?6:9,this.aspect*1e3,1e3),s.updateProjectionMatrix(),this.studioFrame(s)}cargoView(){const e=this.cargoCamera??=new to(42,1,.022,30),o=this.panels.pose,s=o.gate;this.ext.update(this.garagePose),e.aspect=this.aspect;const n=lt((1-this.zoom)*1.95,0,1)*s,i=this.car.pickup,a=this.orbit,r=i?lt(.61+.174*n+this.orbitY,.08,1.344):lt(.17+.084*n+this.orbitY,-.12,.555),h=(i?3.46+.085*s:3.69-.08*s)*Math.max(1,1.38/this.aspect)*this.zoom,c=h*Math.cos(r),l=i?new ue(this.pan,.913-.146*n,1.442+.067*s):new ue(this.pan,.978+.114*s-.298*n,1.726+.068*n);e.position.set(Math.sin(a)*c,h*Math.sin(r),-Math.cos(a)*c).add(l),e.lookAt(l),e.updateProjectionMatrix(),this.studioFrame(e)}drawGarage(e,o=null){if(this.vr)return;this.scalePixels(1),this.garageClock+=e,this.lampsMoving=Math.max(0,this.lampsMoving-e);const s=this.panels.advance(e,this.garageSound)||this.headlamps||this.lampsMoving>0,{key:n,rim:i,lift:a,photo:r,room:h,neutral:c}=this.studio.userData,l=this.fixed===6,f=this.fixed===7;if(this.studio.environmentIntensity=f?.36:l?.42:.653,n.position.set(...f?[-2,-3.6,.6]:l?[-1.8,4,1.3]:[-3,6,-3]),n.intensity=f?3.5:l?2.36:2.45,i.intensity=f?.43:l?1.35:3.64,a.visible=!f,this.studio.userData.service.visible=this.fixed===7,this.wall.visible=this.fixed>0&&this.fixed<4,h&&(a.visible=!1,h.visible=!f&&!this.wall.visible,this.studio.environment=h.visible?r:c,h.visible?(this.studio.environmentIntensity=l?.93:1.04,n.position.set(3.92,5.61,-2.36),n.intensity=l?2.16:1.88,i.position.set(-3.3,1.66,1.7),i.intensity=l?1.52:1.07):i.position.set(1,1,1.8)),this.fixed===8)return n.position.set(-2.12,1.79,4.3),n.intensity=1.58,i.intensity=.61,this.cargoView();if(this.fixed>=6)return this.serviceView(o);if(s&&this.ext.update(this.garagePose),this.fixed===5){const{big:x}=this,w=this.bootView??=Ma();Object.assign(w,Ma(),x&&{height:x.tall*.46,pan:x.tail-1.6,radius:x.tall*1.75,elevation:7,angle:30,roll:0});const v=this.cam;w.place(v,this.ext.root);const b=Math.min(1,this.aspect/.99)*(this.car.estate?.923:this.car.pickup?.845:this.car.rearEngine?1.04:1);v.fov=2*Math.atan(Math.tan(v.fov*Math.PI/360)*this.zoom/b)*180/Math.PI,v.aspect=this.aspect,v.updateProjectionMatrix(),this.studioFrame(v);return}if(this.fixed===4){const x=this.cockpit,w=this.inside??=new to(48,1,.022,6);w.position.set(...this.car.cabView??[.244,.152,.55]),w.rotation.set(-.468+this.orbitY,this.orbit,0,"YXZ"),w.fov=lt(2*Math.atan(.696/this.aspect)*180/Math.PI,43.5,78)*this.zoom,w.aspect=this.aspect,w.updateProjectionMatrix(),x.scene.environment=this.env,x.scene.environmentIntensity=.51,x.scene.background=this.env,x.scene.backgroundBlurriness=.026,x.scene.backgroundIntensity=.64,x.lightCabin?.(new ue(-2,3,-2),2.13,new ht(16775666),1.58),x.update({steeringAngle:.274,shake:0,lights:this.headlamps,rainClock:this.garageClock}),x.mirror.visible=!1,x.outside&&(x.outside.visible=!1),this.r.clear(),this.optics&&this.quality==="high"?this.optics.drawInterior(this.r,x.scene,w):this.r.render(x.scene,w),x.mirror.visible=!0,x.outside&&(x.outside.visible=!0),x.scene.background=null;return}if(this.fixed){const x=this.car.pickup,{big:w}=this,v=this.fixed===2,b=w&&v?w.middle:0,k=w?w.length/2+3:6,z=(w?Math.max(w.tall*1.32,(v?w.length*1.16:w.width*1.2)/this.aspect):Math.max(x?2.54:2.35,(v?x?5.72:5.4:2.55)/this.aspect))*this.zoom,M=z*this.aspect*.5,C=this.ortho??=new Ki;Object.assign(C,{left:-M,right:M,top:z*.5,bottom:-z*.5,near:.1,far:k*2+4}),C.position.set(Math.sin(this.orbit)*k,w?w.tall*.48:x?.768:.68,b-Math.cos(this.orbit)*k),C.lookAt(0,C.position.y,b),C.updateProjectionMatrix(),this.wall.quaternion.copy(C.quaternion),this.wall.position.set(-Math.sin(this.orbit)*(k-2),0,Math.cos(this.orbit)*(k-2));const{halfSpan:S,extent:_}=this.wall.material.uniforms;S.value=(v?this.car.dynamics.wheelbase:this.car.dynamics.track)*.5,_.value=v?w?w.length*.5:x?2.413:this.car.rearEngine?2.022:2.16:1.02,this.shineLamps(C),this.r.clear(),this.r.render(this.studio,C);return}!this.drag&&performance.now()/1e3-this.lastInteraction>4&&(this.orbit+=e*.1);const d=this.orbit,u=.19+this.orbitY,{big:p}=this,m=p?.middle??0,g=this.cam,y=(p?5.1+p.length*.85:this.car.pickup?8.405:this.car.rearEngine?7.41:7.8)*Math.max(1,1.53/this.aspect)*this.zoom;g.position.set(Math.sin(d)*y*Math.cos(u),.84+Math.sin(u)*y,m-Math.cos(d)*y*Math.cos(u)),g.fov=30,g.lookAt(0,p?p.tall*.42:this.car.pickup?.632:.55,m),g.updateProjectionMatrix(),this.studioFrame(g)}async race(e,o=Qi(e),s=()=>{}){s("files"),Dt&&this.title.rest?.(),this.garage=!1,this.chaseHeading=null,this.frame=0,this.budget.reset(),this.preset==="auto"&&this.strain>2&&this.resize();const{textures:n}=this.base;if(this.track!==e||this.climate!==o||this.textures!==n){this.textures=n,this.climate=o,this.world?.dispose?.(),this.city?.dispose(),this.city=null,this.sun?.shadow.dispose(),this.crash?.dispose(),this.spray?.dispose(),this.drizzle?.dispose(),this.halos?.dispose();const a=this.scene=new co,r=e.id==="santa";a.fog=new sa(o.fog,o.density),a.background=a.fog.color;const[h,c,l,f,d,u,p]=await Promise.all([this.light?this.studio.environment:Li(e.id),Uf(e),v5(),r?G5():null,M1(),e.id==="apuseni"?S5():null,e.layby?null:fl()]);s("world"),Dt&&await new Promise(y=>setTimeout(y)),a.environment=h;const m=c?.horizon;a.fog.density=k1(o,m),this.cam.far=m?xa:c?4600:1500,this.mirrorFar=m?xa:c?4600:380,a.environmentIntensity=o.environment,this.cockpit.scene.environment=a.environment,this.cockpit.scene.environmentIntensity=.24,this.sun=Zr(a),this.fitShadow(),this.sun.intensity=o.sun,this.sun.color.set(o.sunColor),this.sunVector=new ue(...Ws(e));const g=a.children.find(y=>y.isHemisphereLight);g.layers.enable(gt),this.sun.layers.enable(gt),g.color.set(o.sky),g.groundColor.set(o.ground),g.intensity=o.bounce,this.r.extensions.has("EXT_color_buffer_float")&&(this.optics??=new yi(this.r)),this.illumination=new i4(e,o,a,this.sun,g),this.world=jf(a,e,this.illumination.live,{survey:c,stones:l,wood:f,trees:d,yards:u,faces:p,textures:n,weld:wo}),this.track=e,this.aimSun=n4(this.sun,this.sunVector,this.world.shadowCentre),this.roadAhead=new ue,s("pictures"),await this.world.ready,this.world.prepare(this.r),this.spray=new ir(a,o,this.car.dynamics),this.crash=new fr(a,this.world),this.halos=null,this.drizzle=o.rain?new Nr(a,o,!1,e):null}(!this.halos||this.stageCar!==this.car)&&(this.halos?.dispose(),this.stageCar=this.car,this.world.fitLighting(this.car,this.ext.root),this.halos=new $s(this.scene,this.car)),this.cockpit.scene.environment=this.scene.environment,this.cockpit.scene.environmentIntensity=.24,this.ext.prepareStage?.(),this.spray.clear(),this.scene.add(this.ext.root),this.ghost&&(this.ghost.root.visible=!1,this.scene.add(this.ghost.root)),this.rival?.addTo(this.scene),this.field&&this.scene.add(this.field.root),this.cityLibrary&&(this.city??=new N4(this.cityLibrary,this.world,o,64,!Dt),this.scene.add(this.city.root)),this.split?.prepare();const i=[this.scene.uuid,this.ext.root.uuid,this.quality,this.rival?.ghost.root.uuid,this.city?.root.uuid,this.field?.root.uuid,this.split?.second.ext.root.uuid].join();this.warmed!==i&&(this.warmed=i,s("shaders"),await this.warm())}async warm(){const{r:e,scene:o,cam:s}=this,n=this.cockpit.scene,i=!!this.optics&&this.quality==="high",a=this.vr?.twins?.practice??(i?this.optics.sceneBuffer:null),r=e.getRenderTarget();e.setRenderTarget(a);const h=[e.compileAsync(o,s),e.compileAsync(n,this.cockpit.camera)];if(e.setRenderTarget(r),await Promise.all(h),ka||o!==this.scene)return;const c=[],l=[];for(const u of[o,n])u.traverse(p=>{p.visible||(c.push(p),p.visible=!0),p.frustumCulled&&(p.isMesh||p.isPoints||p.isLine)&&(l.push(p),p.frustumCulled=!1)});const f=new Gt;e.getScissor(f);const d=e.getScissorTest();try{a||(e.setScissor(0,0,1,1),e.setScissorTest(!0)),e.setRenderTarget(a),e.render(o,s),e.render(n,this.cockpit.camera)}finally{e.setRenderTarget(r),e.setScissor(f),e.setScissorTest(d);for(const u of c)u.visible=!1;for(const u of l)u.frustumCulled=!0}}draw(e,o,s,n=1,i=null,a=s,r=null,{duel:h=!1,rival:c=null}={}){const{vr:l}=this;if(l&&!l.live)return;this.fitPixels(a,i);const f=!!e.excursion;f&&(i?i.broadcast:!za)&&(o=2,i=null);const d=o===ac,u=ic(o),p=d!==this.lastShoulder||!za;this.wasFalling=f;const{track:m,yaw:g}=e,y=m.circuit?m.at(e.s):e.s,{cam:x,r:w,split:v}=this,b=l?.pane??v?.pane??w.domElement,k=this.ext.root,z=k.position;let M=ve(k,e),C=0;if(l){const{x:Z,y:nt,z:Q}=z;C=tc(k,e,l.ahead),M={...M,x:M.x+z.x-Z,y:M.y+z.y-nt,z:M.z+z.z-Q}}r&&!this.ghost&&this.ext.silhouette&&(this.ghost=new Os(this.ext,this.car.dynamics),this.scene.add(this.ghost.root)),this.ghost?.update(e,!h&&(f||e.field)?null:r,h,u!==2),this.rival?.update(e,c,s,this.climate.wetness,u!==2);const S=M.heading+g+C,_=k.rotation.x,P=k.rotation.z,D=e.view;D.lapStart=e.s-y;const A=e.lights??!0,T=lt(e.speed/130,0,1),j=lt(e.rate*.063+.108*Math.atan2(e.v,Math.max(3,Math.abs(e.u))),-.106,.106)*n,L=e.impact*Math.sin(e.elapsed*76)*.067+(e.scrape||0)*Math.sin(e.elapsed*123)*.006,F=e.shake*.061+e.bump*Math.sin(e.elapsed*78)*.012,R=(L+e.heave*1.16+F)*n;k.visible=u!==0,this.roadAhead.set(z.x+Math.sin(S)*13,z.y,z.z-Math.cos(S)*13);const U=this.aimSun(this.roadAhead,!this.frame);if((this.chaseHeading==null||this.lastMode!==2||this.lastShot)&&(this.chaseHeading=S),u===2&&i)i.place(x,k,e,this.world,n);else if(f)ec(x,e,this.world);else if(u===2){const Z=Math.atan2(e.v,Math.max(3,Math.abs(e.u))),nt=Math.min(1,Math.hypot(e.u,e.v)/6),Q=S+.59*Z*nt;this.chaseHeading+=Math.atan2(Math.sin(Q-this.chaseHeading),Math.cos(Q-this.chaseHeading))*(1-Math.exp(-4.86*s));const ct=this.chaseHeading,st=this.car.chase.distance+T*.3,vt=m.sample(y-st),ft=M.x-Math.sin(ct)*st,zt=M.z+Math.cos(ct)*st,_t=Math.cos(vt.heading),bt=Math.sin(vt.heading),yt=(ft-vt.x)*_t+(zt-vt.z)*bt,Jt=m.width*.5+.26,Rt=e.field?0:lt(yt,-Jt,Jt)-yt,we=(yt+Rt)*vt.bank,St=oc(ft,vt.y,zt,this.car.chase.height+T*.18);if(x.position.set(ft+_t*Rt,vt.y+we+St+R*.58,zt+bt*Rt),e.field){x.position.y=M.y+St+R*.58;const jo=x.position.y;sc(x.position,new ue(M.x,M.y+.83,M.z),this.world,.65),x.position.y=jo+this.steady.raise(x.position.y-jo,s)}const qt=lt(S-ct,-.42,.42)*.54,Bt=ct+qt,He=e.field?lt(e.field.grade*2.35,-.73,.45):M.slope*3.4;x.lookAt(M.x+Math.sin(Bt)*3.4,M.y+(this.car.chase.aim??1.13)+He+T*.11,M.z-Math.cos(Bt)*3.4),x.rotateZ((P*.23-D.roll*.24+L*.074)*n),x.fov=45+T*6}else{const Z=u===1,{origin:nt,rail:Q}=nc(e.spec.loads?.key),ct=Z?new ue(...this.car.hood.eye):new ue(...nt);Z||(d?ct.set(ct.x+Q.x,ct.y+Q.y,ct.z+Q.z):ct.x+=.02),x.position.copy(ct.applyQuaternion(k.quaternion).add(z)),x.position.y+=R;const st=Z?this.car.hood.tilt:d?Q.pitch:.048;x.rotation.set(_-st+D.pitch*(Z||d?.88:.51)*n+R*.28,-S-(Z?0:d?Q.yaw:j)+F*.087*e.bumpSide*n,P-D.roll*(Z||d?.91:.64)*n,"YXZ"),f&&x.quaternion.copy(k.quaternion).multiply(oh.setFromEuler(sh.set(-st,Z||!d?0:-Q.yaw,0))),x.fov=d?Q.fov:(Z?62:58)+T*3}!i&&x.aspect<1.05&&(x.fov+=Math.min(26,38*(1.05-x.aspect))),this.field?.update(e,s,this.climate,u),this.city?.update(e.traffic,x,D.rainClock),i?this.steady.forget():this.steady.follow(x,z,f?"falling":e.field?"verge":"road",o,s),x.updateProjectionMatrix();const B=i?.film;B?i.expose(x,k,e,D,w.domElement):i&&or(x,i);const E=this.illumination.sample(y,D.rainClock);D.rearCabin=!!i?.rearCabin;const{reflections:I}=this.detail??={reflections:this.quality},N=A&&Tn(this.ext);this.world.update(y,v?.follower?0:s,x,this.detail,k,D,u,N);let q=null;(k.visible||d&&this.quality!=="low")&&this.probe&&(q=l&&wo&&this.frame?this.probe.target.texture:this.probe.capture(w,this.scene,this.world,z,I,!this.frame||p||u!==this.lastMode));const V=!!l&&wo,G=V&&!l.mirrors,O=u||G?0:this.mirrors.pass(this.frame,V?"visor":I,p||this.lastMode!==u);if(G&&!u&&!(this.frame&&this.blank)&&this.mirrors.blank(w,this.scene.fog.color.clone().multiplyScalar(.3)),this.blank=G,(k.visible||O)&&this.probe){const Z=.21+.86*D.film.rear;this.ext.setFinish?.(q,this.climate.wetness,Z,A,D.cover)}this.ext.update(D,!!O),this.crash?.update(e,k,B?i.ray.time:0),this.drizzle?.update(x,s,this.quality,w,k,e,N,B?i.ray:null,i?.broadcast,this.world.lamps),(v||l)&&this.drizzle?.uniforms.screen.value.set(b.width,b.height),this.halos?.update(k,x,this.climate.wetness,D,u,A&&Tn(this.ext)),v?.aside(x);const H=!!this.optics&&this.quality==="high";if(this.spray?.update(k,e,u,s,b,x,this.sunVector,H,this.quality),this.spray){const Z=this.spray.flecks;Z.uniforms.shutter.value=B?.0025:.0128,B&&(Z.uniforms.seconds.value+=i.ray.time)}O&&V&&this.mirrors.capture(w,this.scene,this.world,this.ext,O,Math.min(160,this.mirrorFar));const Y=this.adapts&&!B?this.budget.step:0;if(!f&&Math.abs(e.offset)<m.width*.5+4&&this.world.reflect(w,x,y,I,k,Y,u===2),w.shadowMap.autoUpdate=U||u!==0||this.lastMode!==u,H){(p||u!==this.lastMode)&&this.budget.restart();const Z=this.adapts&&(!i||i.broadcast)?this.budget.observe(a,this.frameLimit):0;this.preset==="auto"&&this.budget.short>2&&this.strain<3&&(this.budget.short=0,this.strain++,this.easeScenery(),this.onStrain?.(this.strain));const nt=!u&&this.cropCabin!==!1&&!e.spec.fullScreen&&e.spec.loads?.key!=="renault4"?Ec(d,this.aspect,j):null;this.optics.draw(w,this.scene,x,this.sun,E,{vehicle:e,mode:u,focus:i?.focus||0,aperture:i?.aperture,car:u?k:null,dt:s,blur:this.blur,band:nt,level:Z,reset:!!B||!this.frame||p||i!==this.lastShot,film:B}),this.spray.draw(w,x,this.optics.frames.before.texture),B&&B.add(w,x)}else l?l.road(u,d,x.layers.mask):(w.clear(),w.render(this.scene,x));if(w.shadowMap.autoUpdate=!0,!u){if(O&&!V&&this.mirrors.capture(w,this.scene,this.world,this.ext,O,this.mirrorFar,!0),this.cockpit.lightCabin){const Z=m.id==="santa",nt=E,Q=this.sunVector.clone().applyQuaternion(k.quaternion.clone().invert()),ct=D.cover||0;this.cockpit.lightCabin(Q,nt.sun*.89*(1-.88*ct),this.sun.color,nt.bounce*(Z?.87:1.04)*(1-.69*ct),{car:k,climate:nt,reflection:q,shadow:w.shadowMap.enabled?this.sun.shadow:null}),this.cockpit.scene.environmentRotation.y=S}this.cockpit.update({...D,track:m,s:y,shoulder:d,occupied:d||this.hands!==!1,aspect:l?16/9:this.aspect,shake:n,lateral:e.ay,forward:e.ax,shakeSpeed:e.shake,look:j,background:this.quality==="high"?this.optics?.frames.before:null}),l?l.cabin():this.optics&&this.quality==="high"?this.optics.drawInterior(w,this.cockpit.scene,this.cockpit.camera):(w.clearDepth(),w.render(this.cockpit.scene,this.cockpit.camera))}this.lastShoulder=d,this.lastMode=u,this.lastShot=i,this.frame++}}export{fh as RallyRenderer};
