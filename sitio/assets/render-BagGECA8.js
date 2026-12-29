import{P as Ye,W as Re,H as ae,S as Ht,Q as pe,E as Ls,c as me,G as Yt,a as mn,V as Z,b as ti,A as Ee,d as At,e as mt,B as Le,M as st,f as re,g as Ut,D as ur,F as ds,h as Me,L as ei,i as _t,j as We,k as Gt,R as oi,T as vo,l as si,m as ni,n as Xt,o as ai,p as oe,q as ii,r as Dn,s as Mt,I as Jt,C as vt,t as te,O as pr,u as yt,v as $t,w as Ct,x as ri,y as ct,z as et,J as Pe,K as lt,N as mr,U as gr,X as _e,Y as Je,Z as xr,_ as gt,$ as vr,a0 as nt,a1 as br,a2 as yr,a3 as at,a4 as H,a5 as Pt,a6 as ot,a7 as ft,a8 as wr,a9 as Mr,aa as kr,ab as An,ac as Oo,ad as Fs,ae as zr,af as Sr,ag as ee,ah as to,ai as Go,aj as Tn,ak as dt,al as St,am as _r,an as Ln,ao as X,ap as W,aq as Q,ar as pt,as as Ve,at as Ie,au as Cr,av as Pr,aw as ci,ax as Dr,ay as Ar,az as Tr,aA as Lr,aB as Fr,aC as qo,aD as jr,aE as Rr,aF as js,aG as Ur,aH as Eo,aI as Br,aJ as li,aK as fi,aL as hi,aM as gn,aN as Nr,aO as di,aP as Bo,aQ as Vr,aR as Ir,aS as qr,aT as Er,aU as Wr,aV as gs,aW as Or,aX as Gr,aY as $r,aZ as Yr,a_ as xn,a$ as ze,b0 as he,b1 as Hr,b2 as Xr,b3 as Kr,b4 as Zr,b5 as Qr,b6 as Jr,b7 as tc,b8 as ec,b9 as Qe,ba as be,bb as Yn,bc as oc,bd as ui,be as bo,bf as pi,bg as sc,bh as nc,bi as ac,bj as ic,bk as mi,bl as rc,bm as Fn,bn as xs,bo as gi,bp as cc,bq as jn,br as lc,bs as Hn,bt as Xn,bu as fc,bv as xi,bw as It,bx as hc,by as dc,bz as uc,bA as vi,bB as pc,bC as mc,bD as gc,bE as vs,bF as xc,bG as vc,bH as bc,bI as yc,bJ as bi,bK as yi,bL as wc,bM as Mc,bN as kc,bO as zc,bP as Sc,bQ as _c,bR as Cc,bS as Pc,bT as Dc,bU as Kn,bV as Ac,bW as Tc,bX as Lc,bY as Fc,bZ as Zn,b_ as Qn,b$ as jc,c0 as Rc,c1 as Uc,c2 as Bc,c3 as Nc,c4 as Vc,c5 as Ic,c6 as qc}from"./index-D06jWAL5.js";import{m as Ec,S as wi}from"./weather-C49nPOON.js";import{l as uo,p as Mi,u as Wc,a as Oc,d as Gc,t as $c,i as ki,b as Yc}from"./survey-DxX9odFO.js";function Jn([e,t],o){function s(n){if(n.geometry&&o(n.geometry),!!n.material)for(const a of Array.isArray(n.material)?n.material:[n.material]){o(a);for(const[i,r]of Object.entries(a))r?.isTexture&&!r.isRenderTargetTexture&&i!=="envMap"&&o(r)}}e.root.traverse(s),t.scene.traverse(s)}class Hc{constructor(t=3){this.limit=Math.max(1,t),this.models=new Map}async load(t){return this.models.get(t)??Promise.all([t.exterior(),t.cockpit()])}select(t,o){const s=this.models;if(s.delete(t),s.set(t,o),s.size<=this.limit)return;const n=s.keys().next().value,a=new Set;Jn(s.get(n),i=>a.add(i)),s.delete(n);for(const i of s.values())Jn(i,r=>a.delete(r));for(const i of a)i.dispose()}}class ta{constructor(t,o,s){this.defaultSize=[t,o],this.eye=new Ye(12,t/o,.055,380),this.target=new Re(t,o,s?{type:ae}:{colorSpace:Ht}),this.target.texture.name="Driving mirror",this.ray=new pe,this.angles=new Ls(0,0,0,"YXZ")}aim(t,{point:o,down:s,out:n=0,fov:a,aspect:i,pixels:r=this.defaultSize},h){const f=this.eye,[l,c]=r,p=i??l/c;(this.target.width!==l||this.target.height!==c)&&this.target.setSize(l,c),(f.fov!==a||f.far!==h||f.aspect!==p)&&(f.aspect=p,f.far=h,f.fov=a,f.updateProjectionMatrix()),f.position.fromArray(o).applyMatrix4(t.matrixWorld),t.getWorldQuaternion(f.quaternion),this.ray.setFromEuler(this.angles.set(-s,Math.PI-n,0)),f.quaternion.multiply(this.ray)}render(t,o){t.setRenderTarget(this.target),t.clear(),t.render(o,this.eye)}}class Xc{constructor(t){this.centre=new ta(456,120,t),this.door=new ta(224,128,t)}pass(t,o,s){if(s||t===0)return 3;const n=o==="high"?3:o==="medium"?5:o==="minimum"?12:8,a=t%n;return a===0?1:a===Math.floor(n/2)?2:0}capture(t,o,s,n,a,i){const{root:r,mirrors:h}=n;if(!a||!h)return;const{frame:f,centre:l,door:c}=h,p=r.visible,d=t.shadowMap.autoUpdate,u=t.getRenderTarget();try{t.shadowMap.autoUpdate=!1,s.rearView(!0),r.visible=!0,f.updateWorldMatrix(!0,!1),a&1&&(this.centre.aim(f,l,i),this.centre.render(t,o)),a&2&&(this.door.aim(f,c,i),this.door.render(t,o))}finally{s.rearView(!1),r.visible=p,t.shadowMap.autoUpdate=d,t.setRenderTarget(u)}}dispose(){this.centre.target.dispose(),this.door.target.dispose()}}class ea{constructor(t,o,s){this.name=t,this.rise=o,this.fall=s,this.up=!1,this.phase=0,this.delay=null}advance(t,o){if(this.up){if(this.phase===1)return!1;this.delay===null&&(o?.("lift"+this.name),this.delay=.075);const s=Math.min(this.delay,t);this.delay-=s,this.phase=Math.min(1,this.phase+(t-s)/this.rise)}else{if(!this.phase)return this.delay=null,!1;this.phase=Math.max(0,this.phase-t/this.fall),this.phase||(this.delay=null,o?.("shut"+this.name))}return!0}get opening(){return this.phase*(2-this.phase)}}class Kc{constructor(){this.hatch=new ea("Hatch",1.02,.58),this.bonnet=new ea("Bonnet",.83,.47),this.active=null}select(t){const o=t===8?this.hatch:t===6?this.bonnet:null;this.active!==o&&(this.active&&(this.active.up=!1),this.active=o,o&&(o.up=!0))}toggle(){this.active&&(this.active.up=!this.active.up)}advance(t,o){if(!(t>0))return!1;const s=this.bonnet.advance(t,o),n=this.hatch.advance(t,o);return s||n}get pose(){return{gate:this.hatch.opening,open:this.bonnet.opening,inspection:this.hatch.up||this.hatch.phase>0}}}function Zc([e,t,o]){const s=new At({transparent:!0,depthWrite:!1,blending:Ee,uniforms:{head:{value:new Z(Math.abs(e),t,o)},bulbs:{value:new mt(1,1)},illumination:{value:0},driver:{value:new Z}},vertexShader:`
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
    `}),n=new Le(3.58,1.61,4.15).translate(0,t-.108,o-1.947);return new st(n,s)}class Rs{constructor(t,o){this.flares=[];const s=this.map=me(128,128,a=>{const i=a.createRadialGradient(64,64,0,64,64,64);for(const[r,h]of[[0,1],[.061,.86],[.14,.54],[.25,.24],[.53,.054],[1,0]])i.addColorStop(r,"rgba(255,255,255,"+h+")");a.fillStyle=i,a.fillRect(0,0,128,128)},!1),n=a=>new ti({map:s,color:a,opacity:.38,depthWrite:!1,transparent:!0,blending:Ee});this.front=n(o.lampGlow?.colour??16770734),this.strength=o.lampGlow?.strength??1,this.stop=n(16717834),this.rear=n(16720401),this.group=new Yt,this.shaft=Zc(o.headlights?.[0]||[.53,.61,-2.012]),this.shaft.layers.set(3),this.group.add(this.shaft);for(const[a,i,r]of o.headlights||[]){const h=new mn(this.front);h.scale.set(1.08,.75,1),this.flares.push({glow:h,source:new Z(a,i,r)}),this.group.add(h)}for(const a of[-1,1])for(const i of[!1,!0]){const r=new mn(i?this.stop:this.rear);r.scale.set(i?.52:.41,i?.397:.32,1);const[h,f,l]=o.rearLights?.[i?"stop":"tail"]||[.589,.599,2.178];this.flares.push({glow:r,source:new Z(a*h,f,l)}),this.group.add(r)}t.add(this.group)}update(t,o,s,n,a,i=!0){const r=this.group;if(r.visible=a===2||a===3,!r.visible)return;o.layers.enable(3),r.position.copy(t.position),r.quaternion.copy(t.quaternion),r.translateY(.442+(n.heave||0)),r.rotateX(n.pitch||0),r.rotateZ(-(n.roll||0)),r.translateY(-.442),r.updateMatrixWorld(!0);const h=this.shaft.material.uniforms,f=r.worldToLocal(h.driver.value.copy(o.position)),l=n.condition?.lamps||0;h.bulbs.value.set(l&1?0:1,l&2?0:1);for(const{glow:p,source:d}of this.flares)p.visible=!(l&(d.x<0?1:2)*(d.z<0?1:4)),p.position.copy(f).sub(d).setLength(.087).add(d);const c=-f.z/Math.max(.05,f.length());this.shaft.visible=i&&(l&3)!==3&&c>.04&&s>.02,h.illumination.value=.32*s*Math.min(1,c*1.4),this.front.opacity=i?Math.max(0,c)*(.22+.28*s)*this.strength:0,this.rear.opacity=i?.265*Math.max(0,-c):0,this.stop.opacity=Math.min(1,(n.brake||0)*2.7)*.81*Math.max(0,-c)}dispose(){this.map.dispose(),this.rear.dispose(),this.front.dispose(),this.stop.dispose(),this.shaft.geometry.dispose(),this.shaft.material.dispose(),this.group.removeFromParent()}}const Qc={};class Jc{constructor(t,o){this.car=o.livery,this.halos=new Rs(t,o),this.halos.strength*=2.2;const s=this.map=me(128,256,(a,i,r)=>{for(let h=0;h<r;h++){const f=h/(r-1),l=i*(.16+.32*f),c=Math.min(1,f/.13),p=(1-f)**1.7,d=a.createLinearGradient(i/2-l,0,i/2+l,0);for(let u=0;u<=8;u++){const m=u/4-1,g=c*p*Math.exp(-3.2*m*m)*(1-m**8);d.addColorStop(u/8,`rgba(255,255,255,${g.toFixed(3)})`)}a.fillStyle=d,a.fillRect(0,h,i,1)}},!1);this.material=new re({map:s,color:o.lampGlow?.colour??16770734,opacity:.75,transparent:!0,depthWrite:!1,blending:Ee,fog:!1}),this.shape=new Ut(1,1).rotateX(-Math.PI/2),this.pools=new Yt,this.pools.name="Light on the floor";const n=(o.headlights||[]).reduce((a,i)=>Math.abs(i[0])>Math.abs(a?.[0]||0)?i:a,null);if(n)for(const a of[-1,1]){const i=new st(this.shape,this.material);i.scale.set(2.3,1,3.1),i.rotation.y=Math.PI,i.position.set(a*Math.abs(n[0]),.006,n[2]-1.62),this.pools.add(i)}t.add(this.pools)}update(t,o,s,n=!0){this.pools.visible=s&&n,s?this.halos.update(t,o,0,Qc,2,!0):this.halos.group.visible=!1}dispose(){this.halos.dispose(),this.map.dispose(),this.material.dispose(),this.shape.dispose(),this.pools.removeFromParent()}}class tl extends ur{constructor(t){super(t),this.type=ae}parse(t){const i=function(z,C){switch(z){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(C||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(C||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(C||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(C||""))}},c=function(z,C,S){C=C||1024;let P=z.pos,A=-1,D=0,F="",T=String.fromCharCode.apply(null,new Uint16Array(z.subarray(P,P+128)));for(;0>(A=T.indexOf(`
`))&&D<C&&P<z.byteLength;)F+=T,D+=T.length,P+=128,T+=String.fromCharCode.apply(null,new Uint16Array(z.subarray(P,P+128)));return-1<A?(z.pos+=D+A+1,F+T.slice(0,A)):!1},p=function(z){const C=/^#\?(\S+)/,S=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,_=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*FORMAT=(\S+)\s*$/,A=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,D={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let F,T;for((z.pos>=z.byteLength||!(F=c(z)))&&i(1,"no header found"),(T=F.match(C))||i(3,"bad initial token"),D.valid|=1,D.programtype=T[1],D.string+=F+`
`;F=c(z),F!==!1;){if(D.string+=F+`
`,F.charAt(0)==="#"){D.comments+=F+`
`;continue}if((T=F.match(S))&&(D.gamma=parseFloat(T[1])),(T=F.match(_))&&(D.exposure=parseFloat(T[1])),(T=F.match(P))&&(D.valid|=2,D.format=T[1]),(T=F.match(A))&&(D.valid|=4,D.height=parseInt(T[1],10),D.width=parseInt(T[2],10)),D.valid&2&&D.valid&4)break}return D.valid&2||i(3,"missing format specifier"),D.valid&4||i(3,"missing image size specifier"),D},d=function(z,C,S){const _=C;if(_<8||_>32767||z[0]!==2||z[1]!==2||z[2]&128)return new Uint8Array(z);_!==(z[2]<<8|z[3])&&i(3,"wrong scanline width");const P=new Uint8Array(4*C*S);P.length||i(4,"unable to allocate buffer space");let A=0,D=0;const F=4*_,T=new Uint8Array(4),R=new Uint8Array(F);let L=S;for(;L>0&&D<z.byteLength;){D+4>z.byteLength&&i(1),T[0]=z[D++],T[1]=z[D++],T[2]=z[D++],T[3]=z[D++],(T[0]!=2||T[1]!=2||(T[2]<<8|T[3])!=_)&&i(3,"bad rgbe scanline format");let j=0,B;for(;j<F&&D<z.byteLength;){B=z[D++];const N=B>128;if(N&&(B-=128),(B===0||j+B>F)&&i(3,"bad scanline data"),N){const V=z[D++];for(let G=0;G<B;G++)R[j++]=V}else R.set(z.subarray(D,D+B),j),j+=B,D+=B}const U=_;for(let N=0;N<U;N++){let V=0;P[A]=R[N+V],V+=_,P[A+1]=R[N+V],V+=_,P[A+2]=R[N+V],V+=_,P[A+3]=R[N+V],A+=4}L--}return P},u=function(z,C,S,_){const P=z[C+3],A=Math.pow(2,P-128)/255;S[_+0]=z[C+0]*A,S[_+1]=z[C+1]*A,S[_+2]=z[C+2]*A,S[_+3]=1},m=function(z,C,S,_){const P=z[C+3],A=Math.pow(2,P-128)/255;S[_+0]=Me.toHalfFloat(Math.min(z[C+0]*A,65504)),S[_+1]=Me.toHalfFloat(Math.min(z[C+1]*A,65504)),S[_+2]=Me.toHalfFloat(Math.min(z[C+2]*A,65504)),S[_+3]=Me.toHalfFloat(1)},g=new Uint8Array(t);g.pos=0;const v=p(g),x=v.width,w=v.height,y=d(g.subarray(g.pos),x,w);let b,k,M;switch(this.type){case ds:M=y.length/4;const z=new Float32Array(M*4);for(let S=0;S<M;S++)u(y,S*4,z,S*4);b=z,k=ds;break;case ae:M=y.length/4;const C=new Uint16Array(M*4);for(let S=0;S<M;S++)m(y,S*4,C,S*4);b=C,k=ae;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:x,height:w,data:b,header:v.string,gamma:v.gamma,exposure:v.exposure,type:k}}setDataType(t){return this.type=t,this}load(t,o,s,n){function a(i,r){switch(i.type){case ds:case ae:i.colorSpace=ei,i.minFilter=_t,i.magFilter=_t,i.generateMipmaps=!1,i.flipY=!0;break}o&&o(i,r)}return super.load(t,a,s,n)}}async function zi(e){const t=await We(e,"Lighting map could not be loaded"),{data:o,width:s,height:n,type:a}=new tl().parse(t),i=new Gt(o,s,n,oi,a);return i.colorSpace=ei,i.minFilter=i.magFilter=_t,i.flipY=!0,i.needsUpdate=!0,i}const Si=`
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
`;function el(e){const t=new st(new ii(5,32,20),new At({uniforms:{workshop:{value:e}},depthWrite:!1,side:Dn,vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w;
      }
    `,fragmentShader:Si+`
      varying vec3 direction;
      void main(){
        gl_FragColor=vec4(room(normalize(direction)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}));return t.frustumCulled=!1,t.renderOrder=-10,t.name="Workshop walls",t}const ol=`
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
`;function sl(e,t,o,s){const n=new Mt({name:"Worn workshop floor",color:6711142,fog:!1,map:t,normalMap:o,normalScale:new mt(.29,.29),metalness:.09,roughness:.7});n.onBeforeCompile=i=>{i.uniforms.axles={value:s},i.uniforms.workshop={value:e},i.vertexShader=`varying vec3 here;
`+i.vertexShader.replace("#include <begin_vertex>",`
      here=(modelMatrix*vec4(position,1.)).xyz;
      #include <begin_vertex>
    `),i.fragmentShader=Si+`varying vec3 here;uniform vec2 axles;
`+i.fragmentShader.replace("#include <shadowmap_pars_fragment>",ol).replace("#include <map_fragment>",`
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
      `)};const a=new st(new Ut(19,19),n);return a.rotation.x=-Math.PI*.5,a.receiveShadow=!0,a}function nl(e){const{width:t,data:o}=e.image,s=new Uint16Array(t*4),n=Math.round(t*.38)*4;for(let a=0;a<o.length;a+=s.length)s.set(o.subarray(a,a+s.length)),o.set(s.subarray(n),a),o.set(s.subarray(0,n),a+s.length-n);for(let a=0;a<o.length;a+=4){const i=Me.fromHalfFloat(o[a+1]),r=i>1.55?Math.pow(1.55/i,.825):1;for(let h=0;h<3;h++){const f=Me.fromHalfFloat(o[a+h]);o[a+h]=Me.toHalfFloat(Math.min(128,f*r*(h===0?.81:h===2?1.27:1.02)))}}e.mapping=ai,e.wrapS=Xt,e.generateMipmaps=!0,e.minFilter=oe,e.needsUpdate=!0}async function al(e){const t=new vo(new si().setURLModifier(ni)),[o,s,n]=await Promise.all([zi("/env/workshop.hdr"),t.loadAsync("/ground/concrete_layers_diff.webp"),t.loadAsync("/ground/concrete_layers_nor_gl.webp")]);nl(o),s.colorSpace=Ht;for(const h of[s,n])h.wrapS=h.wrapT=Xt,h.repeat.setScalar(19/4.2),h.anisotropy=6;const{lift:a,footprint:i}=e.userData,r=new Yt;r.add(el(o),sl(o,s,n,i)),e.add(r),e.userData.room=r,e.userData.photo=o,e.userData.neutral=e.environment,a.visible=!1}function il(e){const t=e?[[-.93,.23],[-.75,-.72],[.29,-.86],[.97,-.15],[.77,.013],[.63,.69],[-.39,.94]]:[[-.92,.25],[-.64,-.67],[.13,-.94],[.78,-.57],[.99,.23],[.48,.78],[-.54,.67]],o=(f,l,c,p)=>t.map(([d,u],m)=>[d*f+c,l+.13*Math.sin(m*3.47)+d*.086+u*.072,u*f+p]),s=o(e?.91:.672,.83,.051,.035),n=o(1,.17,0,0),a=o(e?.923:.797,-.81,-.043,.014),i=[],r=(f,l,c)=>i.push(...f,...l,...c);for(let f=0;f<t.length;f++){const l=(f+1)%t.length;r([0,1.02,0],s[l],s[f]),r([0,-.94,0],a[f],a[l]);for(const[c,p]of[[s,n],[n,a]])r(c[f],c[l],p[f]),r(p[f],c[l],p[l])}const h=new $t;return h.setAttribute("position",new yt(i,3)),h.computeVertexNormals(),h}function rl(){const e=new pr(1),t=e.attributes.position,o=[];for(let s=0;s<t.count;s++){const n=t.getX(s);t.setX(s,n>.9?.18:n<-.9?-1:0),o.push(...n>.9?[10,6.12,2.4]:n<-.9?[.38,.014,.002]:[5.46,1.48,.12])}return e.setAttribute("color",new yt(o,3)),e}function cl(e){e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec4 chipCentre=modelViewMatrix*instanceMatrix[3];
    float distanceToLens=-chipCentre.z;
    transformed*=smoothstep(.095,.92,distanceToLens);
  `)}function Ns(e,t,o){const s=t==="spark",n=t==="glass",a=s?new re({vertexColors:!0,transparent:!0,blending:Ee,depthWrite:!1,toneMapped:!1}):n?new Mt({roughness:.146,metalness:.39,envMapIntensity:1.75,transparent:!0,opacity:.718,depthWrite:!1,flatShading:!0}):new Mt({roughness:.72,metalness:.075,flatShading:!0});a.onBeforeCompile=cl,a.customProgramCacheKey=()=>"chip-focus-1";const i=new Jt(s?rl():il(n),a,o);return i.name=s?"Hot metal flakes":n?"Lens splinters":"Road debris",i.frustumCulled=!1,i.visible=!1,i.receiveShadow=!s,s||(i.setColorAt(0,new vt),i.instanceColor.setUsage(te)),(n||s)&&(i.renderOrder=s?5:3),i.instanceMatrix.setUsage(te),e.add(i),i}const bs=16,oa=()=>Array.from({length:bs},()=>new Ct),Rn=`
  uniform vec4 contactPoint[${bs}];
  uniform vec4 motion[${bs}];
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
`,Un=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
`;function Bn(e,t,o,s,n,a){const i=new ri;i.setIndex(t.index);for(const[h,f]of Object.entries(t.attributes))i.setAttribute(h,f);i.instanceCount=0;const r=new st(i,new At({uniforms:o,transparent:!0,side:ct,depthWrite:!1,forceSinglePass:!0,vertexShader:n,fragmentShader:`
      varying vec2 coord;
      varying float opacity;
      varying float light;
      uniform sampler2D turbulence;
      ${a}`}));return r.frustumCulled=!1,r.visible=!1,r.name=s,r.renderOrder=3,e.add(r),r}function ll(e,t){const o=new Ut(1,1,142,8);return Bn(e,o,t,"Water displaced by bodywork",Rn+`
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
    ${Un}
  }`)}function _i(e,t){const o=[],s=[],n=[],a=et(t);for(let r=0;r<e;r++){const h=a(),f=a(),l=a(),c=a(),p=o.length/3;for(const[d,u]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.push(d,u,0),s.push(h,f,l,c);n.push(p,p+1,p+2,p,p+2,p+3)}const i=new $t;return i.setAttribute("position",new yt(o,3)),i.setAttribute("launch",new yt(s,4)),i.setIndex(n),i}function fl(e,t){return Bn(e,_i(288,801),t,"Aerated jets",`
    attribute vec4 launch;
    varying float seedOffset;`+Rn+`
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
      ${Un}
    }`)}function hl(e,t){return Bn(e,_i(1352,641),t,"River droplets","attribute vec4 launch;"+Rn+`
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
    ${Un}
  }`)}class dl{constructor(t,o){this.points=oa(),this.motion=oa();const s={turbulence:{value:o},contactPoint:{value:this.points},motion:{value:this.motion}};this.layers=[ll(t,s),fl(t,s),hl(t,s)]}update(t,o){let s=0;if(t)for(let n=t.length-1;n>=0&&s<bs;n--){const a=t[n],i=o-a.at;i<0||i>1.48||(this.points[s].set(a.x,a.y,a.z,i),this.motion[s].set(a.vx,a.vz,Math.max(0,-a.vy),a.strength),s++)}for(const n of this.layers)n.visible=s>0,n.geometry.instanceCount=s}dispose(){for(const t of this.layers)t.removeFromParent(),t.geometry.dispose(),t.material.dispose()}}const de=Z,ho=9.81,ul=[8484723,13748150,3485997,6118745],pl=[4995626,9598043,5523254,3288101],ml=[16766846,16771462,12355911,9789479],gl=[13945261,15328218,11736588,3684145],xl=[16766106,9728850,12095586,7951157],vl=[15859706,12180443,13816003,8429989],bl=[6358529,14100486,10424324,16746529],_o=e=>e()*2-1;function yl(e,t,o,s,n){const a=[];let i=0,r=e.clone(),h=t.clone();for(let f=0;f<4;f++){const l={start:i,p:r.clone(),u:h.clone()};a.push(l);let c=.004;for(;i+c<o;){const p=r.x+h.x*c,d=r.z+h.z*c,u=s(p,d)+.01,m=r.y+(h.y-ho*.5*c)*c;if(m<=u&&h.y<ho*c){c=Math.max(.001,c-(m-u)/(h.y-ho*c)),r.addScaledVector(h,c),r.y=s(r.x,r.z)+.01,i+=c,h.y=(ho*c-h.y)*n,h.x*=.54,h.z*=.54;break}c+=lt((m-u)*.064,.023,.14)}if(i===l.start)break;if(f===3||h.y<.34){a.push({start:i,p:r.clone(),u:new de,rest:!0});break}}return a}function wl(e,t){const o=new Pe;_e(o,e,t);const s=new de(e.x,e.y,e.z).applyQuaternion(o.quaternion).add(o.position),n=new de(e.nx,e.ny,e.nz).applyQuaternion(o.quaternion),a=new de(e.v||0,0,-e.u).applyQuaternion(o.quaternion);return e.point&&(s.copy(e.point),e.point.normal&&n.copy(e.point.normal),e.point.velocity&&a.copy(e.point.velocity)),{origin:s,change:n,v:a,frame:o}}function Ml(e,t,o){const{origin:s,change:n,v:a}=wl(e,t),i=t.sample(e.s),r=Math.sin(i.heading),h=-Math.cos(i.heading),f=(x,w)=>{const y=x-i.x,b=w-i.z,k=b*r-y*h;return o&&(e.point?.outside||Math.abs(k)>t.width*.5+.63)?o(x,w):i.y+i.slope*(y*r+b*h)+i.bank*k},l=et(13141*e.id+Math.round(e.at*120)),c=e.material==="bale",p=e.material==="post",d=e.material==="wood"||e.material==="tree"||e.material==="timber"||c,u=e.material==="steel"||e.material==="sign",m=e.glass,g=[],v=Math.max(0,Math.floor(e.stress*30+(e.breakaway?p?6:c?52:34:0)+(m?25:0)+e.delta));for(let x=0;x<Math.min(v,95);x++){const w=m&&x<25,y=!w&&u&&l()<.52,b=w?e.z<0?vl:bl:u?ul:c?ml:p?gl:d?xl:pl,k=new vt(b[Math.floor(l()*b.length)]),M=.007+(y?.006:w?.027:d?.097:.043)*l()**2,z=new de(M*(d?1.95:1),M*(.15+l()*.32),M*(.34+l()*.47));w?z.set(M,8e-4+M*.034,M*.64):c?z.set(M*1.52,.0016,.0023):d?z.set(M*1.61,M*.12,M*.225):u?z.y*=.41:z.multiplyScalar(.72);const C=s.clone().add(new de(_o(l)*.15,_o(l)*.115,_o(l)*.19)),S=a.clone().multiplyScalar(l()*.54),_=Math.min(9,1+.54*e.delta+(e.breakaway?.15*e.closing:0));S.addScaledVector(n,_*(l()-.49)),S.x+=_o(l)*_*.93,S.z+=_o(l)*_*.65,S.y+=.31+l()*(2.45+_*.43),y&&S.multiplyScalar(1.7);const P=y?.094+l()*.32:2.55+l()*2.46,A=yl(C,S,P,f,y?.57:w?.53:.29);g.push({radius:z,chip:k,spark:y,optic:w,life:P,flights:A,spin:31*l()+8})}return g}function kl(e,t){const o={cloud:{value:t},soot:{value:0}},s=new At({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:`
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
    `}),n=new Jt(new Ut,s,42);return n.frustumCulled=!1,n.visible=!1,n.name="Steam from radiator",n.renderOrder=2,e.add(n),n}class Ci{constructor(t,o){this.world=o,this.parts=Ns(t,"chip",480),this.lenses=Ns(t,"glass",128),this.sparks=Ns(t,"spark",256),this.batches=[this.parts,this.lenses,this.sparks],this.map=Ec(),this.steam=kl(t,this.map),o.course?.stream&&(this.river=new dl(t,this.map)),this.cache=new WeakMap,this.axis=new de(1,0,0),this.speed=new de,this.emission=new de,this.slipstream=new de,this.pose=new Pe}update(t,o,s=0){this.river?.update(t.excursion?.splashes,t.elapsed+s);const n=t.condition,a=this.parts,i=this.sparks,r=this.pose;this.steam.visible=!1;for(const y of this.batches)y.visible=!1,y.count=0;if(!n||!n.serial&&!n.radiator)return;const h=t.elapsed+s;for(const y of n.events){const b=h-y.at;if(b<0||b>5.02)continue;this.cache.has(y)||this.cache.set(y,Ml(y,t.track,this.world.ground));const k=this.cache.get(y);for(const M of k){if(b>=M.life)continue;const z=M.spark?i:M.optic?this.lenses:a;if(z.count===z.instanceMatrix.count)continue;const C=M.flights;let S=0;for(;S+1<C.length&&C[S+1].start<=b;)S++;const _=C[S],P=b-_.start;r.position.copy(_.p),_.rest||(r.position.addScaledVector(_.u,P),r.position.y-=ho*.5*P*P);const A=lt((M.life-b)*(M.spark?9:2),0,1);if(M.spark){this.speed.copy(_.u),this.speed.y-=ho*P;const D=(.0015+M.radius.x*.185)*A;r.scale.set(lt(this.speed.length()*.007,.013,.21)*A,D,D),r.quaternion.setFromUnitVectors(this.axis,this.speed.normalize())}else{const D=_.rest?0:b*M.spin;r.rotation.set(D*.712,M.spin+D,D*.428),r.scale.copy(M.radius).multiplyScalar(A),_.rest&&(r.position.y+=M.radius.y*.9-.0092),z.setColorAt(z.count,M.chip)}r.updateMatrix(),z.setMatrixAt(z.count++,r.matrix)}}for(const y of this.batches)y.count&&(y.visible=!0,y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0));const f=lt((n.temperature-114)/25,0,1)*lt(n.motor*1.7,0,1),l=mr(t,s)+f;if(l<.03)return;const c=this.steam;c.visible=!0,c.material.uniforms.soot.value=f;const p=gr(t.spec),d=n.rupture,u=d?lt(d.x,p.x-.28,p.x+.28):p.cap,m=Math.max(0,h-(d?.at??0)),g=Math.hypot(t.u,t.v),v=this.emission.set(u,p.vent,p.z);v.applyQuaternion(o.quaternion).add(o.position);const x=this.slipstream.set(-t.v,0,t.u).applyQuaternion(o.quaternion),w=r.matrix;for(let y=0;y<c.count;y++){const b=(y/c.count+m*.862)%1,k=.039+b*.264,M=b*b/(b+.088)*.76;r.position.copy(v).addScaledVector(x,M),r.position.x+=k*Math.sin(y*12.764+b*1.94),r.position.y+=b*(1.68+Math.sin(y)*.408)+b*b*.58,r.position.z+=k*Math.cos(y*10.4-1.42*b),w.identity().setPosition(r.position),w.elements[0]=.103+1.246*b+g*M*.13,w.elements[1]=.055*h+y*.048;const z=Math.max(0,1-b*(1+.075*g));w.elements[2]=b>m*.862?0:Math.min(.29,.384*l)*z*Math.min(1,11*b),c.setMatrixAt(y,w)}c.instanceMatrix.needsUpdate=!0}dispose(){for(const t of[...this.batches,this.steam])t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),t.dispose();this.river?.dispose(),this.map.dispose()}}function zl(e,t,o=0){if(!Number.isFinite(t)||t>2.12||t<.65)return null;if(e){const n=Math.min(.325,.6-.153*t),a=t<=1.84?.887:Math.min(1,.887+.52*(t-1.84));return[n,a]}const s=Math.max(0,Math.min(.24,.493-.186*t+o*.33));return s>.03?[s,1]:null}function jo(e,t,o=0){if(e.scissorTest=!!t,!t)return;const s=Math.max(0,Math.floor(e.height*(t[0]-o))),n=Math.min(e.height,Math.ceil(e.height*(t[1]+o)));e.scissor.set(0,s,e.width,n-s)}function Sl(e,t,o,s){if(!s)return e.render(t,o);const{width:n,height:a}=e.domElement,i=e.getPixelRatio(),r=Math.floor(s[0]*a);e.setScissor(0,r/i,n/i,(Math.ceil(s[1]*a)-r)/i),e.setScissorTest(!0);try{e.render(t,o)}finally{e.setScissorTest(!1),e.setScissor(0,0,n/i,a/i)}}class _l extends Je{constructor(){super();const t=new Le;t.deleteAttribute("uv");const o=new Mt({side:Dn}),s=new Mt,n=new xr(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);const a=new st(t,o);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const i=new Jt(t,s,6),r=new Pe;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),i.setMatrixAt(0,r.matrix),r.position.set(-5.607,-.754,-.758),r.rotation.set(0,.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),i.setMatrixAt(1,r.matrix),r.position.set(6.167,.857,7.803),r.rotation.set(0,.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),i.setMatrixAt(2,r.matrix),r.position.set(-2.017,.018,6.124),r.rotation.set(0,.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),i.setMatrixAt(3,r.matrix),r.position.set(2.291,-.756,-2.621),r.rotation.set(0,-.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),i.setMatrixAt(4,r.matrix),r.position.set(-2.193,-.369,-5.547),r.rotation.set(0,.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),i.setMatrixAt(5,r.matrix),this.add(i);const h=new st(t,oo(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const f=new st(t,oo(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const l=new st(t,oo(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);const c=new st(t,oo(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);const p=new st(t,oo(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const d=new st(t,oo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(o=>{o.isMesh&&(t.add(o.geometry),t.add(o.material))});for(const o of t)o.dispose()}}function oo(e){return new gt({color:0,emissive:16777215,emissiveIntensity:e})}const{sin:ke,cos:Fe,PI:Nn}=Math,ys=2*Nn,Ze=2694680,$o=15984592,Zt=2236192,Cl=1977408,Pl=[11809569,9982499,12160323,3370360,6432807,2506341,5005117,12627342,3691602,8209968,6058627,3422274,6635858];function Dl(e,t,o){const s=et(e),n=c=>c[Math.floor(s()*c.length)],a=s()<.42,i=t==="start"||t==="finish",r=i?13067545:n(Pl),h=n([4872818,3424600,3353644,5849390,5922138,2763052,2834514]),f=!o&&!i&&s()<.61,l=i?"peak":n(o?["wool","peak","wool","hood","peak","none"]:["peak","none","none","wool","none"]);return{lady:a,jacket:r,trousers:h,knit:f,role:t,marshal:i,headgear:l,length:n(a?[.94,.97,.925,.91]:[.964,.994,1.04,1.025,1.067]),size:a?.856+s()*.133:.955+s()*.223,hat:i?$o:n([Cl,4929322,10629408,3620675,10054692,2564127]),accent:n([15062966,11808278,2309480,4794658,13732903]),face:n([16509400,15518633,16776440,14927797,16113612]),skin:n([11828569,14328956,14593164,14064500]),boots:n([Ze,4468768,1907481]),shade:.92+.11*s(),scarf:o&&s()<.6,belt:s()<.33,glasses:!o&&s()<.39,stache:!a&&s()<.53,hair:n([2627856,3351322,4796965,2104346]),pattern:f?n([1,1,1,3]):0,stripe:s()<.45||i,faceWide:.91+s()*.168,nose:.92+.15*s(),stance:s()}}const ko=[[0,0,0],[0,286,0],[0,557,23]];for(const e of[-1,1])ko.push([e*192,514,0],[e*192,212,0],[e*192,-52,0],[e*95,0,0],[e*95,-439,0],[e*95,-868,0]);ko.push([0,0,0]);class Al{constructor(t){this.level=t,this.pos=[],this.index=[],this.col=[],this.uv=[],this.j=[],this.w=[],this.color=new vt}grid(t,o,s,n){const a=this.pos.length/3,i=ko[s];for(let r=0;r<=o;r++)for(let h=0;h<=t;h++){const[f,l,c,p,d=1,u=.982,m=.971,g=s,v=0]=n(h/t,r/o,h,r);this.pos.push((f+i[0])*.001,(l+i[1])*.001,(c+i[2])*.001);const x=this.color.setHex(p);if(this.col.push(x.r*d,x.g*d,x.b*d),this.uv.push(u,1-m),this.j.push(s,g,0,0),this.w.push(1-v,v,0,0),r<o&&h<t){const w=a+(t+1)*r+h,y=w+t+1;this.index.push(w,w+1,y,y,w+1,y+1)}}}loft(t,o,s,n=12,a=-1,i=0){const r=Math.max(5,Math.round(n*[.385,.64,1][this.level]));this.grid(r,s.length-1,t,(h,f,l,c)=>{const[p,d,u,m=0,g=0,v=1,x=o,w=t,y=0]=s[c],b=(h-.5)*ys,k=i*(.46*Fe(4*b+c*.85)+.32*ke(b*7-c*.23)+.22*Fe(3*b-c*.98)),M=k*Math.min(d,u,16)/16,z=v*(1+k*.025);return[g+ke(b)*(d+M),p+M*.69,m+Fe(b)*(u+M),x,z,a<0?.982:a*.25+.008+.223*h,a<0?.971:.755+.183*(1-f),w,y]})}oval(t,o,s,n,a,i,r,h,f=10){const l=[],c=this.level===2?7:4;for(let p=0;p<=c;p++){const d=Nn*(p/c-.5);l.push([n+r*ke(d),i*Fe(d),h*Fe(d),a,s,.79+.21*ke(d)])}this.loft(t,o,l,f)}panel(t,o,s,n,a,i,r=1){this.grid(1,1,t,(h,f)=>[...f?h?i:a:h?n:s,o,r])}finish(){const t=new $t,o=(s,n,a)=>t.setAttribute(s,new yt(n,a));return o("position",this.pos,3),o("color",this.col,3),o("uv",this.uv,2),t.setAttribute("skinIndex",new vr(this.j,4)),o("skinWeight",this.w,4),t.setIndex(this.index),t.computeVertexNormals(),t}}function Tl(e,t,o){const{lady:s,hat:n,hair:a,headgear:i}=t,r=[10,20,40][e.level],h=[8,16,24][e.level],f=i!=="none",l=238;if(e.grid(r,h,2,(u,m,g,v)=>{const x=(u-.5)*ys,w=o[Number(s)*3920+v*(48/h)*80+g%r*(80/r)]/1.86,y=267*m,b=-41*nt((y-188)*.014),k=1+.075*ke(m*Nn*2),M=w*ke(x)*t.faceWide*k,z=w*Fe(x)*(Math.abs(x)<.35?t.nose:1)+b,C=.51+.49*nt((y-32)/52),S=f?1-.53*nt((y-124)/57):1;return[M,y,z,t.face,t.shade*S*C,.007+.986*u,(384*Number(s)+1+382*(1-m))/1024]}),t.stache&&e.level>0)for(const u of[-1,1])e.oval(2,a,17*u,93,99*t.nose,21,6,6),e.oval(2,a,32*u,89,95*t.nose,9,7,5);if(t.glasses&&e.level){for(const u of[-1,1])e.oval(2,1513241,38*u,146,91*t.nose,36,22,10),e.oval(2,4215388,38*u,149,95*t.nose,33,16,9),e.oval(2,Ze,70*u,147,47,5,4,36);e.oval(2,Ze,0,149,103,10,3.8,4)}if(s&&i!=="hood"&&(e.oval(2,a,0,137,-91,71,81,62,12),e.level>0&&e.oval(2,a,0,80,-107,45,77,39,12)),i==="none")return;const c=i==="wool",p=i==="hood",d=p?t.jacket:n;p&&e.loft(2,d,[[-26,130,103,-42],[46,115,96,-45],[164,103,93,-49],[222,94,83,-49],[260,67,70,-40],[279,4,4,-35]],19,0,3.1),e.loft(2,d,[[169,84,104,-9,0,.5],[172,101,119,-8,0,.64],[185,102,121,-8],[c?202:193,101,120,-8,0,.87],[204,97,115,-8,0,.63],[l,86,103,-11],[265,59,80,-19],[c?283:274,4,3,-23]],20,c?1:0,1.5),c&&t.stripe&&e.loft(2,t.accent,[[188,104,123,-8],[197,103,123,-8]],18),c||e.grid(e.level?16:6,2,2,(u,m)=>{const g=(u-.5)*2.65;return[(100+11*m)*ke(g),178-24*ke(g)**2-7*m,(102+56*m)*Fe(g)-8,d,.61+.39*m]})}function Ll(e,t){const{jacket:o,knit:s,accent:n,pattern:a,marshal:i}=t,r=t.size,h=s?167:177,f=t.lady?1.072:1,l=i?$o:o,c=[[-7,121,84,1,0,.27],[-6,h+24,143,0,0,.49],[4,h+25,144,0,0,.75],[12,h+25,146,0,0,.74],[16,h+25,146,2,0,.5],[21,h+27,147,4],[38,h+26,149,5,0,.83],[56,h+16,137,3,0,.76],[79,h+18,146,3,0,.94,o,1,.04],[104,h+8,137,1,0,.72,o,1,.08],[122,h+9,137,1,0,.91,o,1,.11],[151,h+2,127,0,0,.95,o,1,.23],[224,h-2,130,0,0,1,o,1,.51],[302,h+10,134,3,0,.83,o,1,.84],[328,h+15,141*f,5,0,.92,o,1,.96],[380,194,139*f,7,0,1,o,1,1],[408,199,136*f,3,0,.92,l,1,1],[454,211,124,-1,0,.96,l,1,1],[478,215,119,-4,0,1,o,1,1],[512,196,105,-6,0,1,o,1,1],[539,159,93,-9,0,.95,o,1,1],[570,104,79,-5,0,.62,o,1,1],[575,71,68,-3,0,.46,o,1,1]].map(([u,m,g,...v])=>[u,m*r,g*Math.sqrt(r),...v]),p=r**.67;e.loft(0,t.trousers,[[-103,46*p,59*p,-18,0,.24],[-93,106*p,89*p,-12,0,.33],[-69,153*p,115*p,-11,0,.48],[-33,174*p,123*p,-9,0,.56],[19,177*p,123*p,-12,0,.41],[72,158*p,115*p,-8,0,.32],[84,71*p,58*p,-7,0,.21]],18,2,4.7),e.loft(0,o,c,22,a,s?3.7:6.3),e.loft(1,t.skin,[[237,70,69,-4,0,.48],[275,58,66,2,0,.61],[340,57,58,9,0,.67]],14);const d=t.scarf?n:s?o:t.hat;if(e.loft(1,d,[[234,98,93,13,0,.4],[245,106,99,16,0,.7],[258,101,94,18],[268,99,96,18,0,.67],[277,99,89,21],[t.scarf?314:284,89,83,18],[t.scarf?317:287,64,62,18,0,.44]],18,1,4.2),e.level>0&&!s){e.grid(3,c.length-2,0,(u,m,g,v)=>{const[x,,w,y,,b=1,,k,M]=c[v+1];return[(u-.5)*18,x,y+w+6-3*Math.abs(u-.5),g===1?Ze:n,b*.9,.982,.971,k,M]});for(const u of[-1,1]){const m=u*93*r;e.panel(1,l,[m-47,99,121],[m+47,99,121],[m-47,134,124],[m+47,134,124],.68),e.panel(1,o,[m-52,109,122],[m+52,109,122],[m-52,144,122],[m+52,144,122],1.03),e.level>1&&e.oval(1,Ze,m,117,131,5,5,4,7),Fl(t)&&e.panel(1,Ze,[4*u,10,159],[25*u,10,159],[95*u,268,98],[77*u,269,101],.68)}}}function Fl(e){return e.role==="camera"||e.belt}function jl(e,t,o,s){const n=t.jacket,a=t.knit?54:63,i=Math.sqrt(t.size)*(t.knit?.84:.915),r=t.stripe?$o:n,h=[[-582,32,31,0,0,.45,t.hat,s+1,1],[-567,46,43,0,0,.79,t.hat,s+1,1],[-529,45,46,0,0,.8,t.hat,s+1,1],[-524,55,54,0,0,.48,n,s+1,1],[-499,a,61,0,0,.91,n,s+1,1],[-471,a-4,56,0,0,.74,n,s+1,1],[-443,a+4,65,0,0,.96,n,s+1,1],[-381,a+9,68,0,0,.96,n,s+1,1],[-340,a+5,64,0,0,.87,n,s+1,.89],[-314,a+4,61,-6,0,.73,n,s+1,.69],[-301,a+6,68,-10,0,.89,n,s+1,.48],[-283,a-1,65,-5,0,.7,n,s+1,.22],[-253,a+8,69,-1,0,.95,n,s+1,.05],[-176,a+14,73],[-138,a+15,71,0,0,.8,r],[-106,a+20,77,0,0,.96,r],[-96,a+17,74],[-68,a+17,84],[-29,a+15,80],[4,a+11,76],[28,a-4,63],[41,39,39],[51,0,0]].map(([c,p,d,u=0,m=0,...g])=>[c,p*i,d*i,u,m+o*nt((c+290)/240)*4,...g]);e.loft(s,n,h,14,t.pattern,5.1);const f=s+2,l=t.scarf?t.boots:t.skin;if(e.loft(f,l,[[-133,11,15,12],[-108,25,36,9],[-78,26,43,5],[-43,24,44,5],[-10,27,34],[13,28,30]],12),e.oval(f,l,-24*o,-61,34,15,41,21,8),e.level===2)for(let c=0;c<4;c++)e.oval(f,l,-11*o,-114+Math.abs(c-2)*5,(c-1.5)*18,14,39,10.6,7);else e.oval(f,l,-11*o,-112,2,18,37,35,7)}function Rl(e,t,o,s){const n=t.trousers,a=s+1,i=t.size**.67,r=[[-839,55,62,5,0,.35,n,a,1],[-833,69,82,5,0,.74,n,a,1],[-811,65,80,2,0,.96,n,a,1],[-788,58,72,2,0,.59,n,a,1],[-778,63,76,0,0,.88,n,a,1],[-745,58,69,-1,0,.92,n,a,1],[-673,61,72,-5,0,.94,n,a,1],[-564,69,82,-13,0,.91,n,a,1],[-501,69,79,-4,0,.82,n,a,1],[-474,68,71,2,0,.65,n,a,.82],[-454,71,78,6,0,1,n,a,.68],[-437,70,79,9,0,.96,n,a,.5],[-420,76,78,6,0,.71,n,a,.27],[-397,72,83,4,0,.85,n,a,.1],[-343,75,84,8],[-264,86,99,10],[-156,96,116,7],[-92,99,129,-1,0,.61,n,0,.16],[-42,100,124,-4,0,.4,n,0,.52],[16,97,111,-6,0,.38,n,0,.82],[42,78,88,-8,0,.2,n,0,1]].map(([f,l,c,p=0,d=0,...u])=>[f,l*i,c*i,p,d-o*nt((f+211)/160)*17,...u]);e.loft(s,n,r,15,2,5.6);const h=t.boots;if(e.loft(s+2,h,[[-87,1,1,66,0,.11,Zt],[-85,52,124,61,0,.28,Zt],[-80,57,139,66,0,.54,Zt],[-64,58,141,66,0,.69,Zt],[-59,57,141,66,0,.75,t.knit?$o:h],[-54,56,138,64],[-36,55,137,65],[-21,52,123,53],[-13,50,82,12],[32,51,69,0],[84,50,63,-4]],16),e.level===2)for(let f=0;f<4;f++)e.oval(s+2,6575686,0,-12+f*7,136-f*17,37-f*2.7,3.7,6,7)}function Ul(e,t){if(t.role==="camera"){e.loft(15,Zt,[[-47,1,1],[-45,88,41],[-38,88,43,0,0,.9,9670792],[-33,88,43],[34,88,43],[37,88,43,0,0,.9,12303276],[46,86,42,0,0,.7,12039599],[47,0,0]],14),e.oval(15,Zt,0,46,-7,31,16,24,8);const o=[[27,32,Zt],[39,36,Zt],[51,36,10919300],[55,38,Zt],[86,38,Zt],[91,41,4208694],[102,41,Zt],[105,35,Zt],[101,32,4084579],[103,0,791585]];e.grid(e.level===2?18:10,o.length-1,15,(s,n,a,i)=>{const[r,h,f]=o[i];return[Fe(s*ys)*h,ke(s*ys)*h,r,f]})}t.marshal&&(e.panel(15,Ze,[-94,-117,0],[94,-117,0],[-94,117,0],[94,117,0]),e.panel(15,$o,[-84,-109,-3],[84,-109,-3],[-84,102,-3],[84,102,-3]),e.panel(15,9208438,[-40,89,-6],[40,89,-6],[-40,119,-6],[40,119,-6]),e.panel(15,13216377,[-79,-3,2],[79,-3,2],[-79,9,2],[79,9,2]))}function Bl(e,t,o){const s=new Al(o);Ll(s,e),Tl(s,e,t);for(const n of[-1,1]){const a=n<0?3:9;jl(s,e,n,a),Rl(s,e,n,a+3)}return Ul(s,e),s.finish()}const Tt=Z,zo=Pt,{sin:jt,cos:Qt,atan2:vn,abs:Nl,sqrt:Vl}=Math,Il=(e,t)=>vn(jt(t-e),Qt(t-e)),ql=new Ls(0,0,0,"YXZ");new Tt;const Pi=new Tt,qt=new Tt,so=new Tt,Ko=new Tt,po=new Tt,Vs=new Tt,Is=new Tt,Oe=new Tt,Co=new Tt,qs=new Tt,ce=new Tt,Ue=new zo,He=new zo,bn=new zo,sa=new zo,na=new Tt,aa=new Tt,ws=new Tt,Po=new Tt,ia=new Tt;new zo;const El=e=>new Tt(...ko[e]).multiplyScalar(.001),Ms=ko.map((e,t)=>El(t)),Wl=Ms.map(e=>new zo().makeTranslation(-e.x,-e.y,-e.z));function Ol(){return new br(ko.map(()=>new yr),Wl)}function ks(e,t,o,s){o.setPosition(s),e.bones[t].matrixWorld.copy(o)}function mo(e,t,o,s,n,a,i){Ue.makeRotationFromEuler(ql.set(s,n,a)),Ue.scale(Pi.setScalar(i)),ks(e,t,Ue,o)}function zs(e,t,o,s,n,a,i){qt.subVectors(o,s);const r=qt.length();qt.normalize(),Ko.set(Qt(i),0,-jt(i)),so.crossVectors(Ko,qt),so.lengthSq()<.001&&so.set(jt(i),0,Qt(i)),so.normalize(),Ko.crossVectors(qt,so).normalize(),Ue.makeBasis(Ko,qt,so),Ue.scale(Pi.set(n,r/a,n)),ks(e,t,Ue,o)}function Di(e,t,o,s,n){qt.subVectors(t,e);const a=qt.length();qt.normalize();const i=(o*o-s*s+a*a)/Math.max(.001,2*a);po.addScaledVector(qt,-po.dot(qt)).normalize(),n.copy(e).addScaledVector(qt,i).addScaledVector(po,Vl(Math.max(2e-5,o*o-i*i)))}const Zo=[[.384,0,-.17],[.178,0,0],[-.031,0,0],[-.24,.006,.09],[-.436,.071,.51],[-.541,.182,1.04],[-.497,.306,1.29],[-.306,.327,1.21],[-.093,.246,.94],[.143,.156,.53],[.325,.113,.11],[.414,.062,-.14]],ra=[0,0,0];function Gl(e){const t=e*12,o=Math.floor(t),s=t-o;for(let n=0;n<3;n++){const a=Zo[(o+11)%12][n],i=Zo[o][n],r=Zo[(o+1)%12][n],h=Zo[(o+2)%12][n];ra[n]=i+.5*s*(r-a+s*(2*a-5*i+4*r-h+s*(3*(i-r)+h-a)))}return ra}function $l(e,t,o,s,n,a,i,r,h,f){const l=Qt(i),c=jt(i),p=s.marshal?.114:.096+.031*s.stance,d=.042+.068*s.stance;for(const u of[-1,1]){const m=u<0?6:12,g=(a+(u===1?.5:0))%1,[v,x,w]=Gl(g),y=o*u*ot(p,.082,n),b=o*ot(-d*u,v,n);Oe.set(t.x+y*l+b*c,0,t.z-y*c+b*l);const k=f?h(Oe.x,Oe.z):t.y;Oe.y=k+o*(.084+n*x),Is.copy(Ms[m]).applyMatrix4(e.bones[0].matrixWorld),po.set(c+.117*u*l,0,l-.117*u*c),Di(Is,Oe,.439*o,.429*o,Vs),zs(e,m,Is,Vs,o,.439,i),zs(e,m+1,Vs,Oe,o,.429,i);const M=nt(r.sx*c+r.sz*l,-.5,.5);mo(e,m+2,Oe,w*n-M*(1-n),i+.143*u*(1-n),nt(r.sx*l-r.sz*c,-.42,.42)*(1-n),o)}}function Yl(e,t,o,s,n,a,i,r,h,f,l){const c=t.role==="camera",p=s.marshal,d=Qt(h),u=jt(h);(c||p)&&(ws.set(-.03,.024,.185).applyMatrix4(He),c?(Po.set(-.032,.121,.189).applyMatrix4(bn),Po.lerp(ws,1-l),Ue.copy(bn),ks(e,15,Ue,Po)):(Po.set(.192,.031,.247).applyMatrix4(He),mo(e,15,Po,.61,h-.234,.074,f)));for(const m of[-1,1]){const g=m<0?3:9,v=m*jt(a*at-.078),x=c||p&&m>0,w=i*(t.role==="wave"&&m>0||t.role==="start"&&m<0?1:0),y=H(.03,.78,w);Co.set(.179*m*s.size,.202+.042*y,.006+.027*l*Number(c)).applyMatrix4(He);const b=s.belt&&m===1&&!p&&!c,k=.026*jt(r*1.12+t.seed);if(x)c?ce.set(m*.091,-.07,.004).applyMatrix4(e.bones[15].matrixWorld):ce.set(.073,-.098,-.041).applyMatrix4(e.bones[15].matrixWorld);else{const z=jt(r*5.96+t.step*11),C=b?.148:.232*s.size+.012*s.stance,S=b?-.094:-.327+k*.37,_=b?.149:.114+k;ce.set(m*ot(C,.418+.102*z,y),ot(S,.696+.018*Qt(r*6.23),y),ot(_,.153+.057*Qt(r*5.89),y)).applyMatrix4(He)}ia.set(m*(.154+.042*Qt(a*at)),.095+.185*v,.258+.255*v).applyMatrix4(He),x||ce.lerp(ia,n),qt.subVectors(ce,Co),qt.length()>.557*f&&ce.copy(Co).addScaledVector(qt.normalize(),.557*f);const M=m*(.32+.63*y+.23*n);c?po.set(d*m*.73+u*.45,-1.21,-u*m*.73+d*.45):po.set(d*M-u,-.62-y-.282*n,-u*M-d),Di(Co,ce,.302*f,.264*f,qs),zs(e,g,Co,qs,f,.302,h),zs(e,g+1,qs,ce,f,.264,h),x?mo(e,g+2,ce,c?-2.74:-2.1,h+m*.24,-m*.13,f):(sa.copy(e.bones[g+1].matrixWorld),ks(e,g+2,sa,ce))}}function Hl(e,t,o,s,n,a,i,r,h){const f=a.x-o.x,l=a.z-o.z,c=Math.hypot(f,l),p=t.step*at,d=H(.16,3.8,o.speed),u=(t.step+o.walked/2.5)%1,m=1-H(24,78,c),g=jt(i*.76+p),v=o.look??Il(o.yaw,vn(f,l)),x=o.yaw+nt(v,-.64,.64)*m*(1-d),w=s.length,y=(.018*g+.014*Qt(p))*(1-d)-.021*d*Qt(u*at),b=d*(.055+.036*jt(2*u*at-.25)),M=(h?r(o.x,o.z):o.y)+w*(.929-b+.005*jt(1.7*i+p));aa.set(o.x+Qt(x)*y,M,o.z-jt(x)*y);const z=x-.135*d*jt(u*at);mo(e,0,aa,.063*d,z,-.024*g,w);const C=x+.168*d*jt(u*at)+.039*g,S=.035+.018*g+.276*d;na.set(0,.286,0).applyMatrix4(e.bones[0].matrixWorld),mo(e,1,na,S,C,.02*Qt(p)-.055*d*jt(at*u),w),He.copy(e.bones[1].matrixWorld);const _=x+nt(v+o.yaw-x,-1.08,1.08)*m*(1-.83*d)+.047*g,P=nt(vn(M+w*.7-a.y-.81,c),-.31,.5),A=H(3.2,9,c)*(1-H(45,76,c))*(1-d)*(1-H(.94,1.43,Nl(v)));ws.subVectors(Ms[2],Ms[1]).applyMatrix4(He),mo(e,2,ws,.024+P*m+.026*jt(i*2.32+p)+.082*d,_,.033*g,w),bn.copy(e.bones[2].matrixWorld);const D=(1-d)*(1-H(12,48,c))*H(-.54,.26,jt(i*1.35+p)+.54);$l(e,o,w,s,d,u,x,n.nodes[o.node],r,h),Yl(e,t,o,s,d,u,D,i,x,w,A)}let Es;async function Xl(){return Es||(Es=new Uint8Array(await We("/people/profiles.bin","Missing spectator profiles"))),Es}function Kl(e,t){const o=me(64,64,a=>{const i=a.createRadialGradient(32,32,1,32,32,32);i.addColorStop(0,"rgba(9,7,5,.79)"),i.addColorStop(.36,"rgba(10,9,7,.42)"),i.addColorStop(1,"rgba(13,10,7,0)"),a.fillStyle=i,a.fillRect(0,0,64,64)},!1),s=new re({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),n=new Jt(new Ut(1,1).rotateX(-Math.PI*.5),s,t*3);return n.frustumCulled=!1,n.instanceMatrix.setUsage(te),e.group.add(n),n}function Zl(e,t){const o=e.course.crowd,s=e.course.ground;if(!o.people.length)return;const n=new vo(e.loader).load("/people/terrace.webp");n.colorSpace=Ht,n.anisotropy=4;const a=new Mt({map:n,side:ct,roughness:.846,vertexColors:!0});a.onBeforeCompile=u=>ft(u,e,.85),a.customProgramCacheKey=()=>"rally spectators";const i=new Map,r=wr(o),h=Kl(e,o.people.length),f=o.people.map(u=>{const m=u.role==="wave"?"watch":u.role,g=m==="watch"?u.id%14:m==="camera"?u.group%6:u.id%3,v=m+g;if(!i.has(v)){const M=Dl(u.seed,m,e.forest||e.alpine);i.set(v,{style:M,levels:[0,1,2].map(z=>Bl(M,t,z))})}const{style:x,levels:w}=i.get(v),y={...x,stance:u.step,length:x.length*(.969+.062*(u.pace-4.29)/1.44)},b=new Mr(w[0],a),k=Ol();return b.bindMode=kr,b.bind(k,new Pt),b.name="Roadside "+u.role,b.boundingSphere=new An(new Z,1.44),b.matrixAutoUpdate=!1,b.castShadow=b.receiveShadow=!0,b.layers.enable(Oo),b.visible=!1,e.group.add(b),{p:u,mesh:b,rig:k,kit:y,levels:w}}),l=new Z(0,1,0),c=new Z,p=new Pe;function d(u,m,g,v,x){p.quaternion.setFromUnitVectors(l,c),p.rotateY(x),p.position.set(u,s(u,m)+.024,m),p.scale.set(g,1,v),p.updateMatrix(),h.setMatrixAt(h.count++,p.matrix)}e.moveCrowd=(u,m,g,v)=>{const x=g.audience||r,w=g.rainClock??g.time??0,{distance:y}=Fs(v),b=y==="low"||y==="minimum",k=b?98:y==="medium"?136:172,M=u.position,z=m.position;h.count=0;for(const{p:C,mesh:S,kit:_,rig:P,levels:A}of f){const D=x[C.id];S.boundingSphere.center.set(D.x,D.y+.91,D.z);const F=S.boundingSphere.center.distanceToSquared(M);if(S.visible=F<k*k&&(D.x-z.x)**2+(D.z-z.z)**2>(zr-.26)**2,!S.visible)continue;const T=o.groups[C.group],R=T.nodes[D.node],L=F<576,j=L&&!b?2:F<2916?1:0;if(S.geometry=A[j],Hl(P,C,D,_,T,z,w,s,L),!(F>3969)&&(c.set(-R.sx,1,-R.sz).normalize(),d(D.x,D.z,1.08,.81,D.yaw),L))for(const B of[8,14]){const U=P.bones[B].matrixWorld.elements,N=U[12],V=U[14];U[13]-s(N,V)<.164&&d(N+U[8]*.047,V+U[10]*.047,.31,.565,D.yaw)}}h.visible=h.count>0,h.visible&&(h.instanceMatrix.needsUpdate=!0)},e.disposeCrowd=u=>{for(const{rig:m}of f)m.dispose();for(const{levels:m}of i.values())for(const g of m)g&&u.add(g)}}function Ql(e,t,o){const s=Sr[Fs(o).plants],n=t.position;return e.plantView?.set(n.x,n.y,n.z,s),s}function qe(e,t,o,s,n,{cast:a=!1,receive:i=!0,taper:r}={}){const h=o.onBeforeCompile,f=o.customProgramCacheKey(),l=e.plantView??=new Ct(0,0,0,1),c=o.transparent||o.alphaTest>0,p=r??(c?"":`
    transformed.y=transformed.y*stemCover-.19*(1.-stemCover);
  `);return o.onBeforeCompile=d=>{h.call(o,d),d.uniforms.plantView={value:l},d.uniforms.plantRange={value:s},d.vertexShader=`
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
        `))},o.customProgramCacheKey=()=>f+"-rooted"+p,o.userData.rooted=!0,new ee(e,t,o,s,n,a,i)}function Jl(e){const[t,o,s]=to(e.track),n=-t/o,a=-s/o,i=e.group.children.filter(b=>b.userData.rockShadow);if(!i.length)return;let r=1/0,h=1/0,f=-1/0,l=-1/0,c=1/0,p=-1/0;const d=[];for(const{geometry:b}of i){const k=b.attributes.position.array,M=new Float32Array(k.length);for(let z=0;z<k.length;z+=3){const C=k[z+1],S=k[z]+C*n,_=k[z+2]+C*a;M[z]=S,M[z+1]=_,M[z+2]=C,r=Math.min(r,S),h=Math.min(h,_),f=Math.max(f,S),l=Math.max(l,_),c=Math.min(c,C),p=Math.max(p,C)}d.push({light:M,index:b.index.array})}r=Math.floor(r)-3,h=Math.floor(h)-3;const u=Math.min(1.33,4096/Math.max(f-r+4,l-h+4)),m=Math.ceil((f-r+3)*u),g=Math.ceil((l-h+3)*u);c=Math.floor(c)-4;const v=255/(p-c),x=new Uint8Array(m*g);for(const{light:b,index:k}of d){for(let M=0;M<b.length;M+=3)b[M]=(b[M]-r)*u-.5,b[M+1]=(b[M+1]-h)*u-.5,b[M+2]=(b[M+2]-c)*v;for(let M=0;M<k.length;M+=3){const z=3*k[M],C=3*k[M+1],S=3*k[M+2],_=b[z],P=b[z+1],A=b[z+2],D=Math.ceil(Math.min(_,b[C],b[S])),F=Math.floor(Math.max(_,b[C],b[S])),T=Math.ceil(Math.min(P,b[C+1],b[S+1])),R=Math.floor(Math.max(P,b[C+1],b[S+1]));if(D>F||T>R)continue;const L=b[C]-_,j=b[C+1]-P,B=b[S]-_,U=b[S+1]-P,N=L*U-j*B;if(Math.abs(N)<1e-7)continue;const V=U/N,G=-B/N,q=-j/N,I=L/N,O=b[C+2]-A,Y=b[S+2]-A;for(let E=T;E<=R;E++){let $=(D-_)*V+(E-P)*G,J=(D-_)*q+(E-P)*I;for(let tt=D,K=E*m+tt;tt<=F;tt++,$+=V,J+=q,K++){if($<0||J<0||$+J>1)continue;const rt=Math.round(A+$*O+J*Y);rt>x[K]&&(x[K]=rt)}}}}const w=new Gt(x,m,g,Go);w.name="Hășmaș • solar elevation",w.magFilter=w.minFilter=_t,w.needsUpdate=!0;function y(b,k,M){const z=Math.floor((b+k*n-r)*u),C=Math.floor((M+k*a-h)*u);return z>=0&&z<m&&C>=0&&C<g&&x[C*m+z]>(k+2-c)*v}return e.scarp={map:w,shade:y,uniforms:{scarpDepth:{value:w},scarpFrame:{value:new Ct(r,h,u/m,u/g)},scarpRay:{value:new Ct(n,a,c,255/v)}}},e.scarp}function t1(e,t){t.scarp&&(Object.assign(e.uniforms,t.scarp.uniforms),e.fragmentShader=`
    uniform sampler2D scarpDepth;
    uniform vec4 scarpFrame,scarpRay;
  `+e.fragmentShader.replace("reflectedLight.indirectDiffuse*=1.-loss.r",`
      vec2 scarpUV=(inWood.xz+scarpRay.xy*inWood.y-scarpFrame.xy)*scarpFrame.zw;
      float blocker=scarpRay.z+texture2D(scarpDepth,scarpUV).r*scarpRay.w;
      float rockShade=smoothstep(.88,3.8,blocker-inWood.y);
      loss.g=max(loss.g,.97*rockShade);
      reflectedLight.indirectDiffuse*=1.-loss.r`))}const De=512;function go(e,t,o,s,n,a,i){const r=a/Math.max(.01,Math.hypot(s-t,n-o)),h=(n-o)*r,f=(t-s)*r;e.fillStyle=i,e.beginPath(),e.moveTo(t-h,o-f),e.lineTo(t+h,o+f),e.lineTo(s,n),e.fill()}function Qo(e,t=1,o=1,s=1){return`rgb(${Math.round(e*t)},${Math.round(e*o)},${Math.round(e*s)})`}function e1(e,t){return me(120,176,o=>{go(o,60,172,60,14,2.2,"#674f39");for(let s=0;s<2;s++){const n=s?1:-1,a=t?7:13;for(let i=0;i<a;i++){const r=(i+e()*.7)/a,h=(.46+.47*e())*Math.sqrt(1-r*r),f=170-r*141,l=60+n*h*(t?42:55),c=f-14-e()*(t?19:35),p=111+67*r+52*e();if(go(o,60,f,l,c,t?1.26:1.75,Qo(p*.59,.87,.82,.59)),t){const d=e()*2.2-.91,u=(7+10*e())*(1.18-.37*r),m=u*(.23+.46*e());o.save(),o.translate(l,c),o.rotate(n*d),o.beginPath(),o.moveTo(0,0),o.bezierCurveTo(m*1.1,-.08*u,m,-1.03*u,0,-1.63*u),o.lineTo(0,0),o.fillStyle=Qo(p,.89,1,.65),o.fill(),o.beginPath(),o.moveTo(0,0),o.bezierCurveTo(-m*1.23,-.17*u,-m,-1.15*u,0,-1.63*u),o.fillStyle=Qo(p*(.65+.48*e()),.94,1,.57),o.fill(),o.restore()}else for(let d=0;d<14;d++){const u=d/14,m=ot(60,l,u),g=ot(f,c,u),v=d%2?-1:1,x=4+e()*8;go(o,m,g,m+n*x*(.88+.67*v),g-x*(.82-.61*v),1.21+e()*.82,Qo(p*(.65+.59*e()),.85,.98,.89))}}}},!1).image}let Ws;function o1(){if(!Ws){const t=et(3765),o=Array.from({length:14},(s,n)=>e1(t,n>=7));Ws=me(4*De,2*De,s=>{for(let n=0;n<8;n++){const a=n>3;s.save(),s.translate(n%4*De+De/2,Math.floor(n/4)*De),s.beginPath(),s.rect(-De/2+5,5,De-10,De-10),s.clip();const i=(t()-.5)*68,r=l=>i*(l*l-.35*l),h=l=>505-446*l;for(let l=0;l<12;l++){const c=l/12,p=c+1/12;go(s,r(c),h(c),r(p+.076),h(p+.076),(a?5:7)*(1-c)+1.4,"#695545")}const f=a?13:18;for(let l=0;l<2;l++)for(let c=0;c<f;c++){if(l&&t()<.32)continue;const p=(c+.62*t())/f,d=c%2?1:-1,u=a?.74+.26*Math.sin(p*3.1):.53+.48*Math.cos(2.07*p-.57),m=d*(166-76*l)*(.39+.72*t())*u,g=r(p),v=h(p),x=g+m,w=v-(a?83:43)*(.52+.9*t())-25*p,y=(a?-.16:.18)*(w-v),b=C=>[ot(g,x,C),ot(v,w,C)+4*C*(1-C)*y],[k,M]=b(.5);go(s,g,v,k,M,2.7,"#53452e"),go(s,k,M,x,w,1.7,"#776548");const z=a?3:5;for(let C=0;C<=z;C++){const S=C%2?-1:1,_=(C+t()*.72)/z,[P,A]=b(_),D=(a?101:86)*(.55+.55*t())*(1.09-.39*_),F=D*(a?.72:.46+t()*.22),T=o[(a?7:0)+Math.floor(t()*7)],R=d*(Math.atan2(Math.abs(m),v-w)+S*(.22+.86*t()));s.save(),s.translate(P,A),s.rotate(R),s.drawImage(T,-F*.5,-D*.96,F,D),s.restore()}}s.restore()}},!1).image}const e=new Tn(Ws);return e.colorSpace=Ht,e.anisotropy=1,e}const Ai=[[.47,.127,1,71],[.27,.158,1,82],[.6,.105,1,57],[.09,.195,1,70],[.38,.27,.87,18],[.34,.32,.86,18],[.23,.28,.87,16],[.054,.44,.77,11]];function ca(e){const t=et(3601+e*7919),o=e<4,s=e===7,[n,a,i,r]=Ai[e],h={pos:[],uv:[],col:[],idx:[]},f={pos:[],uv:[],col:[],idx:[]},l=o?.0082:s?.0048:.0087,c=Z,p=new c(0,1,0),d=(t()-.47)*(o?.03:.094);function u(M){return new c(d*M*M+Math.sin(9*M)*.0019*M,M,.007*M*Math.sin(6*M+.7))}function m(M,z,...C){for(let S=0;S<z;S++)M.push(...C)}function g(M,z,C,S,_,P,A,D=0,F=1){const{pos:T,uv:R,col:L,idx:j}=h,B=T.length/3,U=z.clone().sub(M).normalize(),N=new c().crossVectors(U,Math.abs(U.y)>.94?new c(0,0,1):p).normalize(),V=new c().crossVectors(U,N).normalize();for(let G=0;G<=_;G++){const q=G/_,I=at*q,O=N.clone().multiplyScalar(Math.cos(I)).addScaledVector(V,Math.sin(I)),Y=1+Math.sin(4*I)*.089;for(const[E,$,J,tt]of[[M,C,D,P],[z,S,F,A]])T.push(...E.clone().addScaledVector(O,$*Y).toArray()),R.push(q,J),m(L,1,tt,tt,tt);if(G){const E=B+2*G;j.push(E-2,E,E-1),S&&j.push(E-1,E,E+1)}}}function v(M,z,C,S,_,P,A,D,F=2){const{pos:T,uv:R,col:L,idx:j}=f,B=T.length/3,U=Math.floor(t()*4),N=Math.cos(z),V=Math.sin(z),G=Math.sin(P),q=Math.cos(P),I=C*(t()-.47)*.27;for(let O=0;O<=F;O++){const Y=O/F,E=4*Y*(1-Y),$=I*E,J=D*(o?.46+.69*Y:.69+.44*Y),tt=_*.5*(F===1?1:O===0?.81:O===F?.85:1.17);for(const K of[-1,1]){const rt=K*tt;T.push(M.x+N*C*Y-V*(rt*q+$),M.y+Y*S+E*A+rt*G,M.z+V*C*Y+N*(rt*q+$)),R.push((U+.5+K*.49)/4,(o?.5:0)+.005+Y*.49);const it=J*(1+K*G*.16);m(L,1,it,it,it)}if(O){const K=B+2*O;j.push(K-2,K-1,K,K-1,K+1,K)}}}let x=-.052,w=l*1.66,y=.24;const b=[.012,.045,.23,.55,.78,1];for(const M of b){const z=M*i,C=l*(1.005-M)**.81*(M<.04?1.45:1),S=.47+Math.min(M*9,.52)-.46*Math.min(1,Math.max(0,(z-n)/.24));g(u(x),u(z),w,C,8,y,S,x*7,z*7),w=C,x=z,y=S}if(o){for(let z=0;z<Math.floor(n*58);z++){const C=(.23+.94*t())*n,S=z*2.4+t()*.36,_=(.015+.057*t()**2)*(.54+C),P=u(C),A=P.clone().add(new c(Math.cos(S)*_,(t()-.68)*_,Math.sin(S)*_));if(g(P,A,9e-4+t()*.0013,0,3,.65,.82),_>.039){const D=P.clone().lerp(A,.57);g(D,D.clone().add(new c(Math.cos(S+.68)*.024,-.006,Math.sin(S+.68)*.024)),93e-5,0,3,.57,.84)}}const M=t()*at;for(let z=0;z<r;z++){const C=(z+t()*.81)/r,S=n+(1-n)*C,_=u(S),P=M+z*2.4+t()*.77,A=a*(.64+t()*.54)*(1-.91*C)**.71*(.8+.2*Math.sin(11*C+.2)),D=A*(-.56+.73*C+.49*(t()-.49)),F=A*(.49+t()*.49),T=(t()-.5)*1.5,R=(.75+.48*t())*(.72+.65*C),L=Math.cos(P),j=Math.sin(P),B=_.clone().add(new c(A*L*.66,D*.75-.09*A,j*A*.66));z%2===0&&C<.69&&g(_,B,A*.013,0,3,.33,.51),v(_,P,A,D,F,T,-A*.098,R);for(let U=-1;U<2;U+=2){const N=.16+t()*.43,V=_.clone().add(new c(N*A*L,N*D-A*.36*N*(1-N),N*A*j)),G=(.37+t()*.32)*A,q=G*(C*.56-.37-t()*.51);v(V,P+U*(.3+t()*.43),G,q,F*.72,U*(.61+t()*.86),0,R*(.63+t()*.49),1)}}}else for(let M=0;M<r;M++){const z=(M+t()*.63)/r,C=n+(i-n)*z,S=M*2.399+t()*.92,_=(.54+t()*.54)*Math.sqrt(1-.8*z**2),P=a*_,A=(.085+(s?.31:.18)*t())*(1-.46*z),D=u(C),F=D.clone().add(new c(.41*P*Math.cos(S),.48*A,.41*P*Math.sin(S))),T=D.clone().lerp(F,.38);T.y-=P*.088,T.x+=P*.042*Math.sin(S),g(D,T,l*(1-z*.51)*.61,l*.39,4,.54,.67),g(T,F,l*.39,l*.27,4,.67,.78);for(let R=-1;R<=1;R++){const L=S+R*(.58+t()*.81),j=(.37+.34*t())*P,B=F.clone().add(new c(j*Math.cos(L),A*(.41+.36*t()),j*Math.sin(L)));g(F,B,l*.27,l*.076,3,.58,.75);const U=(.76+.53*t())*(.63+.59*z)*(R===0?1.02:.96),N=(s?.228:.155)*(.73+.51*t());for(let V=-1;V<=1;V++){const G=L+V*(.75+t()*.76),q=B.clone().lerp(F,V===0?.67:.35),I=N*(.39+t()*.66),O=N*(.27+t()*.92-.58*Math.abs(V));v(q,G,I,O,N*(.77+.53*t()),(t()-.5)*2.77,.1*N,U*(.89+.31*t()))}(z>.36||s)&&v(B,L+Math.PI,.04,N*.88,N*.89,(t()-.5)*1.28,0,U,1)}}function k({pos:M,idx:z,col:C,uv:S}){return dt(M,z,C,S)}return{wood:k(h),crown:k(f),aspect:o?e===3?.56:.44:s?1.48:1.04}}const s1=[.51,.57,.65,.79,1.18,.89],n1=[.95,1.39,.53,.62,.45,1.25,.66,.46];function la(e,t,o){const s=new DataView(e);let n=0;function a(){const r=s.getUint16(n,!0),h=s.getUint16(n+2,!0);n+=4;const f=new Float32Array(3*r),l=new Float32Array(2*r),c=new Float32Array(3*r);for(let u=0;u<r;u++,n+=12){const m=s.getUint16(n+10,!0)*1e-4;for(let g=0;g<3;g++)f[3*u+g]=s.getInt16(n+2*g,!0)/3e4,c[3*u+g]=m;l[2*u]=s.getInt16(n+6,!0)/4096,l[2*u+1]=s.getInt16(n+8,!0)/4096}const p=new Uint16Array(e,n,h);n+=2*h;const d=new $t;return d.setAttribute("position",new St(f,3)),d.setAttribute("color",new St(c,3)),d.setAttribute("uv",new St(l,2)),d.setIndex(new St(p,1)),d.computeVertexNormals(),d.computeBoundingSphere(),d}const i=t.map(r=>{const h=a(),f=a();let l=1;for(const c of f.index.array)l=Math.min(l,f.attributes.position.getY(c));return{aspect:r,foot:l,wood:h,crown:f,layered:!0,atlas:o}});if(n!==e.byteLength)throw Error("Malformed woodland geometry");return i}function a1(e,t){const o=la(e,s1,0);return t&&o.push(...la(t,n1,1)),o}const yn=e=>e<4||e===5||e===8||e===9||e===10||e===13||e===15;let Os;async function Ti(){return Os||(Os=await Promise.all(["/topography/crowns.bin","/topography/stand.bin"].map(e=>We(e,"Missing woodland geometry")))),a1(...Os)}const i1=[[.31,.164],[.28,.19],[.31,.196],[.065,.219],[.32,.306],[.17,.264],[.26,.31],[.05,.462],[.16,.155],[.054,.185],[.37,.136],[.19,.364],[.31,.212],[.49,.084]];function r1(e,t){const o=to(e.track),s=-o[0]/o[1],n=-o[2]/o[1],a=[];let i=1/0,r=1/0,h=-1/0,f=-1/0;function l(b,k){i=Math.min(i,b),r=Math.min(r,k),h=Math.max(h,b),f=Math.max(f,k)}for(const b of t.values())for(const k of b)a.push(k),l(k.x,k.z);const c=e.buildings||[];for(const b of c)l(b.x,b.z);if(!a.length&&!c.length)return;const p=64;i=Math.floor(i)-p,r=Math.floor(r)-p;const d=Math.min(e.track.layby?3:1.75,4096/Math.max(h-i+p,f-r+p)),u=Math.ceil((h-i+p)*d),m=Math.ceil((f-r+p)*d),g=new Uint8Array(u*m*2);function v(b,k,M,z,C,S,_,P){if(M<=0)return;const A=d*z,D=d*C,F=M*d,T=(b-i)*d-.5+A*.5,R=(k-r)*d-.5+D*.5,L=Math.abs(A)*.5+F,j=Math.abs(D)*.5+F,B=Math.max(0,Math.ceil(T-L)),U=Math.min(u-1,Math.floor(T+L)),N=Math.max(0,Math.ceil(R-j)),V=Math.min(m-1,Math.floor(R+j)),G=A*A+D*D,q=1/(F*F),I=G?(q-1/(F+.5*Math.sqrt(G))**2)/G:0,O=q-I*A*A,Y=q-I*D*D,E=-2*I*A*D,$=1/(1-P);for(let J=N;J<=V;J++){const tt=J-R,K=tt*E,rt=tt*tt*Y;let it=2*(J*u+B)+_;for(let wt=B;wt<=U;wt++,it+=2){const ht=wt-T,Lt=rt+ht*(K+ht*O);if(Lt>=1)continue;const kt=Math.min(1,(1-Lt)*$);g[it]+=Math.round((255-g[it])*S*kt*kt*(3-2*kt))}}}for(const b of a){const{x:k,z:M,h:z,width:C,kind:S}=b,[_,P]=S===15?[.025,.62]:e.trees?.[S]?i1[S]:Ai[S===14?7:S],A=C*P,D=z<4,F=yn(S);v(k,M,1.66*A+.39,0,0,D?.48:F?.38:.47,0,0),D||v(k,M,1.08+A*.42,0,0,.61,0,0);const T=z*(F?.88:.81),R=e.ground(k+s*T,M+n*T)-b.y,L=T/Math.min(1.95,Math.max(.69,1+R/T)),j=s*L,B=n*L,U=_*(F?.88:.85);D||v(k,M,.44,j*U,B*U,.44,1,.62);const N=k+U*j,V=M+U*B;v(N,V,A*(F?.99:1.16)+.29,j*(.87-U),B*(.87-U),F?.79:.86,1,.23),F&&v(k+.64*j,M+.64*B,.54*A+.19,.37*j,.37*B,.59,1,.14)}for(const b of e.rockFeet||[]){const k=Math.min(1,b.top/42);v(b.x,b.z,6+12*k,0,0,.135+.13*k,0,.07)}for(const{x:b,z:k,r:M}of c)v(b,k,M+2.7,0,0,.81,0,.17),v(b,k,M*.84,s*M,n*M,.95,1,.54);const x=new Ct(i,r,d/u,d/m),w=new Gt(g,u,m,Ln);w.magFilter=_t,w.minFilter=oe,w.generateMipmaps=!0,w.needsUpdate=!0,w.name="Canopy • indirect and direct light loss";function y(b,k,M=0){const z=Math.floor((b-i)*d),C=Math.floor((k-r)*d);return z<0||C<0||z>=u||C>=m?0:g[2*(z+u*C)+M]/255}for(const b of a){const k=y(b.x,b.z),M=y(b.x,b.z,1);e.scarp?.shade(b.x,b.y+b.h*.68,b.z)&&b.pigment.multiplyScalar(.72),b.trunk.multiplyScalar(1.16-.46*k),b.pigment.multiplyScalar(b.h<4?1.19-.39*k-.26*M:1.11-.12*k)}return{map:w,frame:x,sample:y}}function Dt(e,t,o=1){t.canopy&&(_r(e,t),e.uniforms.canopyCover={value:t.canopy.map},e.uniforms.canopyFrame={value:t.canopy.frame},e.fragmentShader=`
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
  `),t1(e,t))}function fa(e=!1){const t=[],o=[],s=[],n=[];function a(r,h,f,l,c=-2,p=0){const d=Q(l);t.push(r,h,f),o.push(d.r,d.g,d.b),s.push(c,p)}if(e)for(let r=0;r<2;r++){const h=t.length/3;for(const f of[-1,1])a(.129*f*r,.02,.129*f*(1-r),4344085),a(.19*f*r,.773,.19*f*(1-r),7897906);n.push(h,h+1,h+3,h+3,h+2,h)}else{for(let h=0;h<3;h++){const f=at*h/3,l=t.length/3;a(.014*Math.cos(f),-.05,.014*Math.sin(f),5589034),a(.008*Math.cos(f),.84,.008*Math.sin(f),9209909);const c=(l+2)%6;n.push(l,l+1,c,c,l+1,c+1)}for(let h=0;h<8;h++){const f=.163+h*.089,l=2.38*h,c=Math.sin(l),p=Math.cos(l),d=.32-.097*Math.abs(h-3.63)*.35,u=t.length/3,m=h<3?6447400:h<6?5530922:7897906;a(.033*c-.119*p,f+.021,.033*p+.119*c,4344085,-5,-1),a(.033*c+.119*p,f+.021,.033*p-.119*c,5329692,-3,-1),a(.56*d*c-.136*p,f+.031,.56*d*p+.136*c,m,-5,0),a(.56*d*c+.136*p,f+.035,.56*d*p-.136*c,m,-3,0),a(d*c,f-.077,d*p,9209646,-4,1),a(.49*d*c,f+.094,.49*d*p,8223021,-4,0),a(0,f,0,5067811,-4,-1),n.push(u+6,u,u+5,u+5,u,u+2,u+5,u+2,u+4,u+6,u+5,u+1,u+1,u+5,u+3,u+3,u+5,u+4)}for(const[h,f,l]of[[-.012,.811,0],[.012,.811,0],[-.016,.874,.04],[.016,.874,.04],[-.023,.88,.107],[.023,.88,.107]])a(h,f,l,8483884);const r=t.length/3-6;n.push(r,r+1,r+2,r+2,r+1,r+3,r+2,r+3,r+4,r+4,r+3,r+5)}const i=t.length/3;for(const r of[-1,1])for(const h of[-1,1])a(.178*h,.87+.097*r,.11+.057*r,16763668,h,r);return n.push(i,i+1,i+2,i+2,i+1,i+3),dt(t,n,o,s)}function c1(e){const t=new gt({vertexColors:!0,side:ct});return t.onBeforeCompile=o=>{ft(o,e),Dt(o,e,.57),o.uniforms.cropClock=e.lampUniforms.rainClock,o.vertexShader=`uniform float cropClock; varying vec2 blossom; varying float late;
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
      `)},t}const Li=[[881,1085,-1,36],[1124,1326,1,29],[1459,1644,-1,49],[2368,2477,1,27]],l1=`
  float radius=sqrt(stemCover);
  if(blossom.x> -1.5){
    transformed.y=.87+(transformed.y-.87)*radius;
  }
  transformed.xz*=radius;
  transformed.y*=.87+.13*stemCover;
`;function f1(e,t){return Li.some(([o,s,n,a])=>e>o&&e<s&&t*n>5.63&&t*n<a+2)}function h1(e){const t=et(555419),o=qe(e,fa(),c1(e),165,32,{cast:!0,taper:l1}),s=e.sunflowers={count:0,clearance:1/0};for(const[n,a,i,r]of Li)for(let h=0;h<r/.7;h++){const f=(6.15+h*.7)*i;for(let l=n+t()*.4;l<a;){const c=e.track.sample(l);if(l+=.46/Math.max(.35,1-f*c.curvature),t()<.14)continue;const{x:p,z:d}=X(c,f+.1*(t()-.5),0,.13*(t()-.5)),u=W(.138*p,.132*d);if(u<.22||h*.7>r-6+2.6*u)continue;const m=e.nearest(p,d);if(m.d<5.96||m.lateral*i<0||Math.abs(m.s-c.s)>15)continue;const g=e.ground(p,d),v=1.135+.62*u+.46*t(),x=.78+.42*t(),w=Q(16774094,.64+.48*t());o.add(p,g-.043,d,0,-.671+(t()-.5)*1.23,0,x,v,x,w)&&(s.count++,s.clearance=Math.min(m.d,s.clearance))}}o.finish(fa(!0))}function d1(){const o=et(751),s=new Uint8Array(512*256*4);for(let a=0;a<435;a++){const i=444*o()+34,r=256*(.18+.65*(o()+o())*.5),h=12+19*o(),f=o()*at,l=(.55+.45*o())*(.6+.58*a/435)*(.5+r/256);for(let c=-Math.ceil(h);c<=h;c++)for(let p=-Math.ceil(h);p<=h;p++){const d=Math.floor(i+p),u=Math.floor(r+c),m=Math.atan2(c,p)+f,g=Math.hypot(p,c)/h,v=Math.cos(5*m),x=.755+.14*v+.063*Math.cos(2*m)+.034*Math.cos(28*m);if(g>x)continue;const w=v>.976&&g<x*.92,y=l*(.6+.32*g+(w?.34:0)+.17*o()+.15*v),b=(u*512+d)*4;s[b]=Math.min(255,158*y),s[b+1]=Math.min(255,182*y),s[b+2]=Math.min(255,66*y),s[b+3]=255}}const n=new Gt(s,512,256);return n.colorSpace=Ht,n.generateMipmaps=!0,n.minFilter=oe,n.magFilter=_t,n.needsUpdate=!0,n}function ha(e,t,o,s,n,a,i,r){const h=e.pos.length,f=h/3;for(const[l,c]of[[-1,0],[1,0],[-1,1],[1,1]]){const p=o.clone().addScaledVector(s,n*.5*l);p.y+=c*a,p.x-=s.z*i*c,p.z+=s.x*i*c,e.pos.push(p.x,p.y,p.z);const d=c?1.62:.77;e.col.push(d*r.r,d*r.g,d*r.b),e.uv.push((l+1)*.5,c)}e.idx.push(f,f+1,f+2,f+2,f+1,f+3),Ie(e,t,h,e.pos.length)}const Ge=(e,t)=>e.clone().setY(e.y+t);function u1(e,t,o,s){const{p:n,side:a,width:i,rows:r,begin:h,pitch:f,sections:l}=o,c=e.details,p={pos:[],idx:[],col:[],uv:[]},d=n.heading,u=new Z(Math.cos(d)*a,0,Math.sin(d)*a),m=new Z(-u.z,0,u.x);for(let v=0;v<r;v++){const x=v*f-i*.5;let w=null;const y=h+1.24*s(),b=v%7===5;for(let k=0;k<=l;k++){const M=X(n,(y+4.3*k)*a,0,x);if(M.y=e.ground(M.x,M.z),w){const z=e.course.panel(w,M,1.51,25+8*s(),783);e.vines.pieces.push(z),c.active=z;const C=(S,_)=>{const P=Ge(S,1.61+.28*s()).addScaledVector(m,.13*s()-.065);c.beam(Ge(S,-.18),P,_,_,Q(12032886,.63+.44*s()))};C(w,k===1?.108:.079),k===l&&C(M,.108);for(const S of[.72,1.3])c.beam(Ge(w,S),Ge(M,S),.017,.017,6574656);for(let S=0;S<4;S++){if(s()<(b?.19:.035))continue;const _=w.clone().lerp(M,(S+.44+s()*.26)*.25),P=Ge(_,.75).addScaledVector(m,.37*s()-.19);c.beam(Ge(_,-.011),P,.055,.051,4730908);const A=W(_.x*.114,_.z*.089),D=Q(A<.29?13952683:A<.56?16777192:16769944,.87+.68*s()),F=(b?1.21:1.55)*(.79+.44*s()),T=Ge(P,-.491);for(const R of[-1,1])ha(p,z,T.clone().addScaledVector(m,R*.264),u,1.68,F,R*(.17+.28*s()),D);ha(p,z,T,m,1.53,F*.96,.26*(s()-.5),D)}c.active=null}w=M}}const g=new st(dt(p.pos,p.idx,p.col,p.uv),t);g.name="Vineyard • "+n.s,g.castShadow=g.receiveShadow=g.userData.obstacle=!0,g.layers.enable(pt),Ve(g,p),e.put(g,397,!1,92)}function p1(e){const t=et(18342),o=new gt({vertexColors:!0,map:d1(),alphaTest:.32,side:ct});o.onBeforeCompile=n=>{ft(n,e),Dt(n,e,.57)},o.customProgramCacheKey=()=>"vineyard";const s=[[1910,1,39,13,9],[2096,-1,35,8.6,8],[2104,1,32,8.1,10]].map(([n,a,i,r,h])=>{const f=e.track.sample(n),l=2.69;return{p:f,side:a,rows:i,pitch:l,width:l*(i-1),begin:r,sections:h,u:Math.cos(f.heading),v:Math.sin(f.heading)}});e.vines={pieces:[],inside(n,a,i=0){return s.some(({p:r,side:h,width:f,begin:l,sections:c,u:p,v:d})=>{const u=n-r.x,m=a-r.z;if(Math.abs(u*d-m*p)>f*.5+i+.64)return!1;const g=h*(u*p+m*d);return g>=l-i&&g<=l+c*4.3+.66+i})}};for(const n of s)u1(e,o,n,t)}function ge(e){if(e.cloudField)return e.cloudField;const t=et(9145),o=new Uint8Array(256*256);for(let n=0;n<o.length;n++)o[n]=Math.floor(t()*256);const s=new Gt(o,256,256,Go);return s.wrapS=s.wrapT=Xt,s.magFilter=_t,s.minFilter=oe,s.generateMipmaps=!0,s.needsUpdate=!0,e.cloudField=s}const m1=`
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
`,g1=`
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
`,x1=`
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
`,v1=`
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
`;function Yo(e){if(!e.cover){const t=e.cover=new Gt(e.survey.land,640,640,Ln);t.generateMipmaps=!0,t.minFilter=oe,t.magFilter=_t,t.needsUpdate=!0}return e.cover}function b1(e){const t=e.texture("/topography/balea-cirques.webp",!0);return t.flipY=!1,{cirques:{value:t},crevices:{value:e.texture("/ground/marble_cliff_02_diff.webp")},crevicesN:{value:e.texture("/ground/marble_cliff_02_nor_gl.webp",!0)},terraces:{value:e.texture("/ground/aerial_rocks_02_diff.webp")},heath:{value:e.texture("/ground/aerial_rocks_04_diff.webp")},heathN:{value:e.texture("/ground/aerial_rocks_04_nor_gl.webp",!0)},veins:{value:e.texture("/ground/rock_face_diff.webp")}}}function y1(e,t,o){Object.assign(e.uniforms,o,{cover:{value:Yo(t)},field:{value:ge(t)},atmosphericLight:{value:t.scene.fog.color}}),e.fragmentShader=m1+e.fragmentShader.replace("#include <map_fragment>",g1).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",x1).replace("#include <opaque_fragment>",v1).replace("#include <fog_fragment>","")}function w1(e){const t=new At({fog:!0,uniforms:{...Cr.clone(Pr.fog),ripples:{value:ge(e)},windTime:e.lampUniforms?.rainClock||{value:0},sunRay:{value:new Z(...to(e.track)).normalize()}},vertexShader:`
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
      }`}),o=new Ut(8600,8700).rotateX(-Math.PI/2).translate(0,e.waterLevel,-1675);o.computeBoundingSphere();const s=new st(o,t);s.layers.enable(pt),s.name="Laguna Razim",e.put(s,4700,!0)}function ie(e,t,o=310){const s=[],n=[],a=[],i=[],r=[],h=et(o),f=(m,g,v)=>X(e.track.sample(m),g,v),l=(m,g,v,x)=>{const w=s.length/3;return s.push(m.x,m.y,m.z),a.push(g,v),i.push(x.r,x.g,x.b),w};function c(m,g,v,x,w=1,y=3.6,b=16777215){const k=[m,g,v,x].map(T=>T.isVector3?T:f(...T)),[M,z,C,S]=k,_=h(),P=h(),A=(M.distanceTo(z)+S.distanceTo(C))*.5/y,D=(M.distanceTo(S)+z.distanceTo(C))*.5/y,F=s.length/3;for(const[T,R]of k.entries()){const L=typeof w=="number"?w:w[T];l(R,_+(T===1||T===2?A:0),P+(T>1?D:0),Q(b,L))}n.push(F,F+1,F+2,F,F+2,F+3)}function p(m,g,v=1,x=3.6,w=16777215,y){const b=s.length;c(...m,v,x,w),c(...g.slice().reverse(),v,x,w);for(let k=0;k<4;k++){const M=(k+1)%4;c(m[M],m[k],g[k],g[M],v,x,w)}y&&Ie({parts:r},y,b,s.length)}function d(m,g,v,x,w,y,b,k,M,z){const C=S=>[[S,v,w],[S,x,w],[S,x,y],[S,v,y]];p(C(m),C(g),b,k,M,z)}function u(m,g=221,v=!0){if(!s.length)return;const x=new st(dt(s,n,i,a),m);return r.length&&Ve(x,{parts:r}),x.name=t,x.castShadow=x.receiveShadow=x.userData.obstacle=v,x.layers.enable(pt),x.layers.enable(Oo),e.put(x,g,!1,165),x}return{P:f,vertex:l,quad:c,block:p,slab:d,ix:n,finish:u}}const M1={concrete_layers:"/ground/concrete_layers_diff.webp",old_stone_wall:"/ground/old_stone_wall_diff.webp",marble_cliff_06:"/ground/marble_cliff_06_diff.webp"};function yo(e,t="concrete_layers"){const o=new Mt({side:ct,roughness:.88,vertexColors:!0,map:e.texture(M1[t]),normalMap:e.texture("/ground/concrete_layers_nor_gl.webp",!0),normalScale:new mt(.65,.65)});return o.onBeforeCompile=s=>{ft(s,e,1.3),Dt(s,e,.61)},o}function k1(e){const[t,o]=e.track.bridge,s=.5*(t+o),{track:n,details:a}=e,i=n.width*.5+1.19,r=et(7429),h=ie(e,"Bicaz • river arch"),f=ie(e,"Bicaz • bridge parapets"),l=yo(e),c=yo(e,"old_stone_wall"),p=i+.427;ci(e,p,i-.875,.147,.45);const d=(m,g,v=0)=>[s-.758*m+(6.96+v)*Math.sin(g),m,-2.81+(2.19+v)*Math.cos(g)],u=(m,g,v)=>[d(m,g,.01),d(m,v,.01),d(m,v,.378),d(m,g,.378)];for(let m=0;m<31;m++){const g=Math.PI*(m/31-.5),v=Math.PI*((m+1)/31-.5);h.quad(d(-p,g),d(p,g),d(p,v),d(-p,v),.21,3.54);for(const x of[-1,1]){const w=x*p,y=d(w,g),b=d(w,v);h.quad(y,b,[b[0],w,-.11],[y[0],w,-.11],[.49,.49,.78,.78],3.16,14605256);const k=M=>u(w+x*M,g+.002,v-.002);f.block(k(.037),k(-.21),.89+.43*r())}}for(const m of[-1,1]){const g=m*p,v=m*i;for(const y of[-1,1]){const[b]=d(g,y*Math.PI/2),k=s+y*12.23;h.quad([b,g,-5.7],[b,g,-.11],[k,g,-.11],[k,g,-5.7],[.24,.71,.67,.26],3.16);const[M]=d(-g,y*Math.PI/2);m===1&&h.quad([b,g,-5.7],[M,-g,-5.7],[M,-g,-2.81],[b,g,-2.81],.43,3.04)}const x=9,w=(o-t+2)/x;for(let y=0;y<=x;y++){const b=t-1+y*w,k=n.sample(b),M=y===0||y===x,z=M?.24:.138,C=M?1.136:1.021,S=v+m*z,_=e.course?.box(X(k,S,.083),2*z,2*z,C+.017,k.heading,"stone",M?0:189,M?0:19700);_&&!M&&(_.railFace=2),f.slab(b-z,b+z,S-z,S+z,.083,C,1.14+.26*r(),2.13,16777215,_),f.slab(b-z-.03,b+z+.03,S-z-.026,S+z+.026,C,C+.1,.87,2.13,16777215,_),a.active=_;const P=(T,R,L,j,B,U)=>a.box(X(k,S,R,T),L,j,B,k.heading,U);if(M)for(let T=0;T<5;T++){const R=b+(y?1:-1)*(z+.009),L=.202+T*.146,j=(B,U)=>X(n.sample(R),S+B*m,U);a.face(j(-.19,L),j(.19,L+.126),j(.19,L+.272),j(-.19,L+.146),T%2?3684145:15790295)}else P(-z-.009,.87,.146,.11,.025,4341302),P(-z-.03,.87,.119,.076,.018,m===1?12794137:14803151);if(a.active=null,y===x)break;f.slab(b,b+w-.009,m*(i-.83),m*(i+.467),-.19,.146,.86+.18*r()),f.slab(b,b+w-.009,m*(i-.875),m*(i-.83),-.09,.147,1.53,2.66,y%2?6973540:16381665);const A=n.sample(b+z),D=n.sample(b+w-(y===x-1?.24:.138)),F=(T,R)=>X(T,v+m*.14,R);a.active=e.course?.panel(F(A,.407),F(D,.407),.476,67,9150,"steel"),a.active&&(a.active.railFace=3);for(const T of[.46,.824]){const R=F(A,T),L=F(D,T);a.beam(R,L,.096,.083,Q(4740179,.88+.33*r())),P(z+.039,T,.17,.147,.072,5128500),P(z+.046,T,.317,.055,.039,3683888)}a.active=null}}f.slab(t-.93,o+.93,-p,p,-.22,-.063,.61),h.finish(c,253),f.finish(l,274);for(const[m,g,v]of z1){const x=ie(e,"Bicaz • wall "+m,m),w=ie(e,"Bicaz • coping "+m,m+1),y=Math.ceil((g-m)/1.56),b=v*(n.width/2+.92);for(let k=0;k<y;k++){const M=ot(m,g,k/y),z=ot(m,g,(k+1)/y)-.022,C=n.sample(.5*(M+z)),S=k===0||k===y-1,_=.64+.24*r(),P=(S?.278:.414)+.05*r(),A=e.course?.box(X(C,b,-.084),.466,z-M,P+.187,C.heading,"stone",396,14600);x.slab(M,z,b-.222,b+.222,-.221,P,_,2.42,14604747,A),w.slab(M-.007,z+.007,b-.246,b+.246,P,P+.084,1.37*_,1.89,14933703,A),(k%5===1||S)&&P>.29&&(a.active=A,a.box(X(C,b-v*.228,P-.078),.038,.106,.166,C.heading,3749419),a.box(X(C,b-v*.25,P-.078),.015,.071,.133,C.heading,v>0?12074017:15131081),a.active=null)}x.finish(c,231),w.finish(l,231)}}const z1=[[1182,1253,1],[1282,1337,1],[1354,1439,1],[1447,1506,1],[1523,1627,1],[1657,1741,1],[1776,1836,1],[1840,1898,1],[2021,2103,-1],[2114,2171,-1],[2194,2296,-1],[2331,2363,-1],[2370,2474,-1],[2516,2620,-1],[2633,2686,-1],[2736,2782,-1],[2794,2847,-1]];function Fi(e){const t=new Mt({vertexColors:!0,side:ct,roughness:.89,metalness:0,map:e.texture("/ground/marble_cliff_06_diff.webp"),normalMap:e.texture("/ground/marble_cliff_06_nor_gl.webp",!0),normalScale:new mt(.94,.94)}),o={cracks:{value:e.texture("/ground/marble_cliff_01_diff.webp")},seams:{value:e.texture("/ground/marble_cliff_01_nor_gl.webp",!0)},lichen:{value:e.texture("/ground/mossy_rock_diff.webp")},stonePatch:{value:ge(e)}};return t.onBeforeCompile=s=>{ft(s,e,1.2),Dt(s,e,.57),Object.assign(s.uniforms,o),s.fragmentShader=`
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
      `)},t}const Gs=e=>1-2*Math.abs(.5-e),Jo=[-3.68,-1.62,-.52,.07,.63,1.08,1.94,2.76,3.54,4.14,4.83,5.96,7.44,9.1,10.8,13.55,16.3,18.64,21.4,25.9,30.1,35.9,41.9,47.8,54,62,70,78,87,97,111,126,150];function S1(e){const t=Fi(e),o=e.track,s=et(2474),n=e.ledges=[],a=e.rockFeet=[];for(const i of Dr){const[r,h,f,l,c,p]=i,d=Math.ceil((h-r)/(l<9?.77:1.43)),u=Jo.findIndex(S=>S>=c*1.245),m=u+4,g=[],v=[],x=[],w=[],y=[],b=.74+.48*s(),k=10*s(),M=10*s(),z=f<0;for(let S=0;S<=d;S++){const _=ot(r,h,S/d),P=o.sample(_),A=Ar(_,i),D=Tr(_,i),F=v.length/3,T=Math.sin(.039*_)*.14+f*.173,R=.82+.48*W(.061*_,.87),L=1.77*W(.097*_,-9.6)-.74,j=e.ground(P.x+f*A*Math.cos(P.heading),P.z+f*A*Math.sin(P.heading)),B=nt(j-P.y,-6,9),U=H(2,11,D);let N=null;for(let V=0;V<m;V++){const G=V>u,q=Math.min(1,Math.max(0,Jo[Math.min(V,u)]/Jo[u])),I=V<4?Jo[V]:D*q,O=B+I,Y=_+.247*O*f,E=Gs(W(Y*.092,O*.041+M)),$=Gs(W(Y*.267,O*.086+M)),J=O+.18*_+.51*E,tt=Gs(W(_*.038,J*.299)),K=W(.0395*_,.083*O),rt=W(.66*O,.68*_)-.5,it=H(.52,.92,tt)*.94+.23*$,wt=nt((O+3)*.07);let ht=A+(.43*it+.46*$-.27)*R+rt*.17+.31*(K-.5);ht+=p*Math.max(0,I-4.1)*(.51+1.07*K),ht+=wt*U*(E*2.35+$*1.35+.75*tt-2.27)*nt(I*.14,.12,3.7),ht-=H(2.42,5.33,I)*(1-H(5.52,10,I))*L,ht=Math.max(I>3.6?3.4:4.39,ht);const Lt=Math.abs(P.curvature);Lt>.017&&f*P.curvature>0&&(ht=Math.min(ht,Math.max(A+.2,.88/Lt)));let kt=O+Math.min(1,Math.max(0,I*.24))*(.45*(tt-.5)+.39*rt+1.58*(E-.5));if(G){const bt=V-u;ht=N.offset+[0,1.86,5.6,8.2][bt],kt=N.rise-(bt===3?D+12:bt*.89)}const Et=G?N.drift:nt(I*.091,.22,1)*(.75*($-.5)+.15*rt),xt=X(P,f*ht,0,Et);if(xt.y=P.y+kt,V===u&&(N={offset:ht,rise:kt,drift:Et}),V===5&&(g[S]=xt,S%5===0&&a.push({x:xt.x,z:xt.z,top:D})),G&&V===u+1&&D>12&&s()<.35){const bt=e.nearest(xt.x,xt.z);bt.d>8&&xt.y>bt.y+6&&n.push({x:xt.x,z:xt.z,y:xt.y-1.6,h:3.3+s()*8.6})}v.push(xt.x,xt.y,xt.z);const se=nt(H(-.3,4.5,I)*.47+.53),Bt=(.75+.42*E-.21*it+.28*K)*b*se,xe=W(_*.094,O*.04)*.22;if(y.push(Bt*(.88+xe),Bt*.989,Bt*(1.09-xe)),x.push(k+(.123*_+T*kt*.095),M+(.123*xt.y-.032*_+.11*E)),S&&V){const bt=F+V,Nt=bt-m;z?w.push(Nt-1,bt-1,bt,Nt-1,bt,Nt):w.push(Nt-1,bt,bt-1,Nt-1,Nt,bt)}}}for(const S of[0,d]){const _=v.length/3,P=o.sample(S===0?r:h);for(let D=0;D<m;D++){const F=3*(S*m+D),T=v[F],R=v[F+1],L=v[F+2],j=(T-P.x)*Math.cos(P.heading)+(L-P.z)*Math.sin(P.heading);v.push(T,R,L),x.push(k+j*.123,M+R*.123),y.push(y[F],y[F+1],y[F+2])}const A=_+m-1;for(let D=1;D<m-1;D++)S===0===z?w.push(A,_+D-1,_+D):w.push(A,_+D,_+D-1)}const C=new st(dt(v,w,y,x),t);if(C.name="Hășmaș • limestone "+r,C.castShadow=C.receiveShadow=C.userData.rockShadow=C.userData.obstacle=!0,C.layers.enable(pt),C.layers.enable(Oo),e.put(C,812,!1,290),e.course)for(let S=2;S<=d+1;S+=2){const _=g[S-2],P=g[Math.min(d,S)],A=P.clone().sub(_),D=_.clone().lerp(P,.5);D.y=Math.min(_.y,P.y)-4.5,e.course.box(D,.65+Math.hypot(A.x,A.z),.43,Math.max(8,c*.84),Math.atan2(A.z,A.x),"rock")}}}const fe=4.05,Xe=1.81,_1=3.59,us=(e,t=0)=>[(fe+t)*Math.sin(e),Xe+(_1+t)*Math.cos(e)];function C1(e){const[t,o]=e.track.gallery,s=e.track.sample(t),n=e.track.sample(o),a=new Pt().makeRotationY(-s.heading);a.setPosition(s.x,s.y,s.z).invert();const i=yo(e,"marble_cliff_06");return i.normalMap=e.texture("/ground/marble_cliff_06_nor_gl.webp",!0),i.normalScale.set(.9,.9),i.onBeforeCompile=r=>{ft(r,e,1.43),r.uniforms.bore={value:a},r.uniforms.boreGrade={value:new mt(o-t,(n.y-s.y)/(o-t))},r.fragmentShader=`uniform mat4 bore; uniform vec2 boreGrade;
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
        vec3 vLamp=`)},i}function P1(e){const[t,o]=e.track.gallery,s=ie(e,"Bicaz • rock vault"),n=Math.ceil((o-t)*1.62),a=[[-fe,-.46],[-fe,.67],[-fe,1.21]];for(let l=0;l<=32;l++)a.push(us((l/32-.5)*Math.PI));a.push([fe,1.21],[fe,.67],[fe,-.46]);const i=a.length;for(let l=0;l<=n;l++){const c=ot(t,o,l/n),p=e.track.sample(c),d=H(.98,3.8,Math.min(c-t,o-c));let u=0;for(let m=0;m<i;m++){const[g,v]=a[m];m&&(u+=Math.hypot(g-a[m-1][0],v-a[m-1][1]));const x=W(c*.69,u*1.37),w=W(c*.4+m*.023,3),y=d*(.034*W(c*.37,m*.41)+.012*x-.022),b=X(p,g*(1+y),v+Math.max(0,v-Xe)*y),k=s.vertex(b,c*.169,.169*u,Q(13158079,(.88+.34*x-.34*w)*(.48+.52*H(0,1.6,v))));l&&m&&s.ix.push(k-i-1,k-i,k,k-i-1,k,k-1)}}const r=ie(e,"Bicaz • drainage"),h=e.details;for(const l of[-1,1])for(let c=0;c<34;c++){const p=t+c*2,d=e.track.sample(p+1),u=.065+.82*(1-H(.2,8,Math.min(p-t+1,o-p-1)));r.slab(p,p+1.984,l*3.86,l*4.29,-.16,.122,u),r.quad([p,l*3.855,0],[p+1.98,l*3.855,0],[p+1.98,l*3.855,.109],[p,l*3.855,.109],u*(c%2?.24:1.75)),e.course?.box(X(d,l*4.31,-.34),.9,2.025,4.14,d.heading,"rock"),h.beam(X(d,l*3.82,2.64,-1.02),X(d,l*3.82,2.64,1.01),.045,.043,2631464),c%3===0&&(h.box(X(d,l*3.98,.51),.21,.195,.055,d.heading,1315608),h.box(X(d,l*3.955,.51,-.034),.103,.14,.015,d.heading,l>0?14896919:14803151))}const f=ie(e,"Bicaz • amber glass");for(let l=0;l<6;l++){const c=(l%2?-1:1)*3.68,p=ot(t,o,(l+.5)/6),d=e.track.sample(p);h.box(X(d,c,3.14),.44,.17,.97,d.heading,2499879),h.box(X(d,c*1.04,2.89),.061,.47,.064,d.heading,4078130),f.slab(p-.365,p+.365,c-.164,c+.164,2.986,3.07,1,1,16755796);for(let u=-2;u<=2;u++)h.box(X(d,c,2.982,u*.156),.35,.016,.018,d.heading,4143405)}f.finish(new re({vertexColors:!0,color:new vt(4,4,4)}),165,!1),s.finish(C1(e),195),r.finish(yo(e),158)}function da(e,t,o,s,n){const a=et(847+Math.round(t)),i=(r,h,f)=>[t+o*f,...us(r,h)];for(let r=0;r<31;r++){const h=(r/31-.5)*Math.PI,f=((r+1)/31-.5)*Math.PI;s.quad(i(h,0,0),i(f,0,0),[t,us(f,1.22)[0],7.04],[t,us(h,1.22)[0],7.04],[.67,.67,.91,.91],2.92);const l=r===15,c=l?-.216:-.15-.032*a(),p=d=>[i(h+.002,0,d),i(f-.002,0,d),i(f-.002,l?.669:.53,d),i(h+.002,l?.669:.53,d)];n.block(p(c),p(.22),1.12+.51*a(),2.85,16183260)}n.slab(t-o*.237,t+o*.21,-5.7,5.7,6.83,7.17,1.34),n.slab(t-o*.294,t+o*.23,-5.8,5.8,7.17,7.292,.94);for(const r of[-1,1]){const h=r*fe;s.quad([t,h,-.49],[t,r*5.27,-.49],[t,r*5.27,Xe],[t,h,Xe],[.39,.53,.97,.79],3.1),s.quad([t,h,Xe],[t,r*5.27,Xe],[t,r*5.27,7.04],[t,r*5.26,7.04],.74,3.1);const f=t-o*3.37;s.quad([t,r*5.25,-.6],[f,r*8,-.6],[f,r*8,2.7],[t,r*5.25,7.04],[.34,.37,.77,.94],3.5);for(let c=0;c<5;c++){const p=c*.403-.17;n.slab(t-o*.163,t+o*.22,h,r*(fe+.538),p,p+.391,1.11+.53*a())}n.slab(t-o*.201,t+o*.16,h,r*(fe+.621),1.698,Xe,1.72);const l=t-o*.194;for(let c=0;c<6;c++){const p=.14+.218*c;e.details.face(...[[l,r*4.13,p],[l,r*4.48,p+.19],[l,r*4.48,p+.408],[l,r*4.13,p+.218]].map(d=>n.P(...d)),c%2===0?2105373:15920857)}}}function D1(e){const[t,o]=e.track.gallery,s=ie(e,"Bicaz • tunnel spur"),n=et(2558),a=42;for(let i=0;i<=76;i++){const r=ot(t,o,i/76),h=H(0,12,Math.min(r-t,o-r));for(let f=0;f<=a;f++){const l=ot(-21,21,f/a),c=i<20?1:-1,p=i===0||i===76?0:Math.min(1,Math.min(i,76-i)*.32),d=W(.099*r,.093*l),u=6.72+p*(8+9*d)+h*(5.17+12.6*d+4.18*W(.327*r,l*.298)),m=s.P(r+c*(.11-.97*p+1.77*p*W(l*.33,r*.241)),l,u);h>.39&&n()<.131&&e.ledges.push({x:m.x,z:m.z,y:m.y-2.17,h:5.25+n()*9});const g=s.vertex(m,(l+.24*u)*.128,(u*.8+r*.742)*.128,Q(15592417,.63+.55*W(l*.37,r*.089)));i&&f&&s.ix.push(g-a-2,g-a-1,g,g-a-2,g,g-1)}}s.finish(Fi(e),518).userData.rockShadow=!0}function A1(e,t){const o=ie(e,"Bicaz • distance markers"),s=et(7677),n=-e.track.width/2-.952;for(let a=0;a<14;a++){const i=238+a*6.28,r=e.track.sample(i),h=e.course?.box(X(r,n),.38,.36,.78,r.heading,"stone",132,4650),f=(c,p)=>[[i-p,n-p,c],[i+p,n-p,c],[i+p,n+p,c],[i-p,n+p,c]],l=1.19+s()*.52;o.block(f(-.24,.232),f(.715,.168),l,1.7,16248537,h),o.block(f(.715,.169),f(.779,.128),l*.93,1.7,16775132,h)}o.finish(t,236)}function T1(e){const[t,o]=e.track.gallery,s=ie(e,"Bicaz • portal walls"),n=ie(e,"Bicaz • arch stones"),a=yo(e);P1(e),da(e,t,1,s,n),da(e,o,-1,s,n),D1(e),s.finish(yo(e,"old_stone_wall"),351),n.finish(a,328),A1(e,a)}const Wt="#f2ecd8",$e="#1b1b1b",Ae="#aa201b",ts="#123658",L1="#e6ac2a",ua=["#184889","#f3be2b","#bf2b20"],ji={start:[0,0,2048,236],finish:[0,236,2048,236],dacia:[0,472,1024,236],route:[1024,472,1024,236],flag:[0,708,475,316],stop:[475,708,316,316],go:[791,708,316,316],warning:[1107,708,316,316],ribbon:[1423,708,625,72],club:[1423,780,625,244]};function F1(e){return globalThis.document?.createElement?me(2048,1024,t=>{const o=(d,u,m,g,v)=>{t.fillStyle=v,t.fillRect(d,u,m,g)},s=et(13401);function n(d,u,m,g,v,x=$e,w='bold 144px "Barlow Condensed", Arial'){t.save(),t.font=w;const y=t.measureText(d);t.textBaseline="alphabetic",t.translate(u,m),t.scale(g/y.width,v/(y.actualBoundingBoxAscent||113)),t.fillStyle=x,t.fillText(d,0,0),t.restore()}function a(d,u,m,g,v,x){for(let w=0;w<x;w++)for(let y=0;y<v;y++)(y+w)%2===0&&o(d+m*y/v,u+g*w/x,m/v+.6,g/x+.6,$e)}function i(d,u,m){const[g,v,x,w]=ji[d];t.save(),t.translate(g,v),t.beginPath(),t.rect(0,0,x,w),t.clip(),o(0,0,x,w,u),m(x,w),t.strokeStyle="#2d210f69",t.lineWidth=2,t.strokeRect(4,4,x-8,w-8),t.strokeStyle="#ffffff86",t.strokeRect(7,7,x-14,w-14),t.strokeStyle="#432e1b70",t.lineWidth=1.6,t.setLineDash([6,3]),t.strokeRect(12,12,x-24,w-24),t.restore()}const r='400 134px "Archivo Black", Arial',h=!!e.andes,f=h?"BOGOTÁ":"DACIA",l=h?"RALLY":"RALIUL",c=e.id.startsWith("rally-")?"FRAILEJONES":h?"CIRCUNVALAR":"CARPAȚILOR",p=(e.sign||e.name).toLocaleUpperCase("ro-RO");for(const d of[!1,!0])i(d?"finish":"start",Wt,(u,m)=>{o(18,18,462,m-36,ts),n(f,46,155,405,85,Wt,r),ua.forEach((g,v)=>o(29+v*146,m-38,147,10,g));for(const g of[515,1443])a(g,28,90,180,2,4);n(h?d?"META":"SALIDA":d?"SOSIRE":"START",686,190,676,147,$e,r),o(u-480,23,448,11,Ae),n(l,u-460,101,395,56,Ae,r),n(c,u-468,180,415,63,$e),o(u-480,205,448,9,Ae);for(const g of[19,u-19])for(const v of[20,m-20])t.fillStyle="#95663e",t.beginPath(),t.arc(g,v,8,0,Math.PI*2),t.fill(),t.fillStyle="#31231a",t.beginPath(),t.arc(g,v,5,0,Math.PI*2),t.fill()});i("dacia",ts,()=>{n(f,164,165,696,113,Wt,r),o(39,194,949,12,Wt),o(39,24,949,11,Wt)}),i("route",Wt,()=>{o(21,22,989,12,Ae),n(l,68,128,255,68,Ae,r),n(c,363,128,591,67,ts,r),o(68,164,894,6,Ae),o(68,184,898,10,ts)}),i("club",Wt,()=>{o(14,15,597,211,Ae),n("P.S. "+e.number,160,84,301,52,Wt,r),n(p,33,185,550,78,Wt)}),h?i("flag",Wt,(d,u)=>{o(0,0,d,u*.5+1,"#fcd116"),o(0,u*.5,d,u*.25+1,"#003893"),o(0,u*.75,d,u*.25+1,"#ce1126")}):i("flag",Wt,(d,u)=>ua.forEach((m,g)=>o(Math.floor(g*d/3),0,d/3+1,u,m)));for(const d of["stop","go","warning"])i(d,Wt,()=>{t.beginPath(),t.arc(158,158,135,0,2*Math.PI),t.fillStyle=d==="warning"?L1:"#ce311e",t.fill(),t.strokeStyle=$e,t.lineWidth=6,t.stroke(),t.translate(88,78),t.rotate(-.08),o(0,-5,9,174,$e),d==="go"?o(5,0,135,89,$e):(o(5,0,135,90,"#fff6de"),a(5,0,135,90,6,4),t.strokeRect(5,0,135,90))});i("ribbon",Wt,(d,u)=>{t.transform(1,0,-.52,1,18,0);for(let m=0;m<4;m++)o(d*m/4,0,d/8,u,Ae)});for(let d=0;d<20690;d++){const u=s()<.52;t.globalAlpha=s()**2*.23,o(s()*2048,s()*1024,1+s()**5*17,.6+s()*2.5,u?Wt:"#543e2a")}t.globalAlpha=1},!1):null}function j1(e){const t=e.texture("/ground/canvas.webp",!0),o=new Mt({map:F1(e.track),roughness:.89,side:ct,vertexColors:!0});return o.onBeforeCompile=s=>{ft(s,e,1.22),s.uniforms.weave={value:t},s.vertexShader=`attribute vec2 reverseInk;varying vec2 verso;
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
      `)},o}class R1{constructor(t,o,s){this.w=t,this.material=o,this.pos=[],this.uv=[],this.idx=[],this.col=[],this.back=[],this.panels=[],this.seed=s}put(t,o,s,n,{cols:a=18,rows:i=4,sag:r=0,luff:h=0,fly:f=!1,motion:l=0,plain:c=!1}={}){const p=this.pos.length/3,d=s.x-o.x,u=s.z-o.z,m=Math.hypot(d,u),g=-u/m,v=d/m,[x,w,y,b]=ji[t],k=this.seed+(o.x+o.z*.7)*.612,M=t==="flag"?.09:.18,z=l>0,C=[];for(let S=0;S<=a;S++){const _=S/a,P=(x+5+_*(y-10))/2048,A=(x+y-5-_*(y-10))/2048,D=4*_*(1-_),F=f?_*_:D;for(let T=0;T<=i;T++){const R=T/i,L=1-(w+b-4-R*(b-8))/1024,j=4*R*(1-R),B=3.1*_+k,U=.46*Math.sin(_*54+R*1.23+k)+.39*Math.sin(119*_-R*2.83)+.23*Math.sin(199*_-R*1.78),N=h*(.15+.85*j)*U*D,V=(.5+.5*j)*Math.sin(k+_*7)*D*.34*h,G=o.x+_*d+(N+V)*g,q=o.y+(s.y-o.y)*_+R*n-F*r+.007*U*D,I=o.z+_*u+(N+V)*v,O=1-M*(.36+.69*W(_*14,R*2+k))*(1.17-.6*R),Y=c?1:1-.23*(1-Math.abs(U))*D,E=O*Y;if(this.pos.push(G,q,I),this.col.push(E,E*.977,E*.94),this.uv.push(P,L),this.back.push(t==="flag"||t==="ribbon"?P:A,L),z&&C.push({px:G,py:q,pz:I,alpha:B,u:_,v:R,belly:j,ripple:N,span:D,fall:F}),S>0&&T>0){const $=p+S*(i+1)+T;this.idx.push($-i-2,$-1,$-i-1,$-1,$,$-i-1)}}}z&&this.panels.push({base:p,folds:C,nx:g,nz:v,dx:d,dz:u,fly:f,phase:k,motion:l})}bake(){const t=this.geometry=dt(this.pos,this.idx,this.col,this.uv);t.setAttribute("reverseInk",new yt(this.back,2)),t.attributes.normal.setUsage(te),t.attributes.position.setUsage(te),t.boundingSphere.radius+=1;const o=new st(t,this.material);return o.name="Course flags and timing banners",o.castShadow=o.receiveShadow=o.userData.obstacle=!0,o.layers.enable(pt),this.w.put(o,324,!0),this.update(0),this.pos=this.idx=this.uv=this.back=this.col=null,o}update(t){if(this.last===t)return;this.last=t;const o=this.geometry.attributes.position,s=this.w.climate.wind,n=t*(1.7+.61*s),a=Math.sin(.73*t+this.seed)*.24+.17*Math.sin(1.71*t);for(const{base:i,folds:r,nx:h,nz:f,dx:l,dz:c,fly:p,phase:d,motion:u}of this.panels){let m=i;for(const{px:g,py:v,pz:x,alpha:w,u:y,v:b,belly:k,span:M,fall:z}of r){const C=Math.sin(w+y*2.4-n),S=Math.sin(11.13*y-n*2+d+b*.78),_=Math.sin(21*y+d-3.54*n+b*1.91),P=p?y:M,A=p?.96:.44+.36*k+.2*(1-b),D=u*P*A,F=D*((.56+a)*C+.32*S+.106*_+(p?.5:.23)),T=D*(.41*C+.21*S+.087*_),R=p?(1.07-.43*a+.37*S)*.084*z:0;o.setXYZ(m++,g+h*F-l*R,v+T,x+f*F-c*R)}}o.needsUpdate=!0,this.geometry.computeVertexNormals()}}function U1(e){const t=new Mt({map:e.texture("/ground/straw.webp"),roughness:.96,normalMap:e.texture("/ground/straw_nor.webp",!0),vertexColors:!0,side:ct});return t.normalScale.setScalar(.91),t.onBeforeCompile=o=>ft(o,e,1.3),t}function B1(e,t,o){const s=[],n=[],a=[],i=[],r={},h={p:[],indices:[],col:[]},f=new Lr(.58,.404,1.04,2,.079),{position:l,uv:c,normal:p}=f.attributes,d=et(9941+Math.round(o));function u(g,v,x=1,w=0){const y=X(g,v);y.y=e.ground(y.x,y.z)-.038;const b={...g,heading:g.heading+w,bank:0},k=s.length,M=h.p.length,z=e.course?.box(y,.58,1.04,x*.398,b.heading,"bale",22*x,113*x);e.details.active=z;const C=(S,_,P)=>X(b,S,_,P);for(let S=0;S<x;S++){const _=s.length/3,P=w+(d()-.5)*.084,A=y.x+(d()-.5)*.037,D=y.z+(d()-.5)*.037,F=y.y+.202+S*.394,T=d(),R=d(),L=.81+.32*d(),j=(d()-.5)*.048;Object.assign(b,{heading:g.heading+P,x:A,y:F,z:D});const B=U=>Math.max(0,1-Math.abs(Math.abs(U)-.284)/.073);for(let U=0;U<l.count;U++){const N=l.getX(U),V=l.getY(U),G=l.getZ(U),q=W((N+T)*13+G*4.77,(G+R)*6+V*12)-.5,I=B(G),O=1+q*.12-.061*I,Y=C(N*O,V*O+j*N,-G),E=L*(.96+.21*q+.21*V-.13*I)*(S===0?.81+.91*V:1)*(S<x-1?.89-.4*V:1);s.push(Y.x,Y.y,Y.z);const $=Math.abs(p.getZ(U))>.56;a.push(T+c.getX(U)*($?.76:1.04),R+.46*c.getY(U)),i.push(E*1.03,E,E*.82),n.push(_+U)}for(const U of[-.284,.284]){const N=L>.91?9663044:5917489;for(const V of[-1,1])e.details.beam(C(V*.279,-.143,U),C(V*.279,.143,U),.012,.013,N),e.details.beam(C(V*.279,.144,U),C(V*.228,.195,U),.013,.014,N),e.details.beam(C(V*.279,-.144,U),C(V*.228,-.195,U),.013,.014,N);e.details.beam(C(-.23,.196,U),C(.23,.196,U),.012,.013,N)}for(let U=0;U<123;U++){const N=d()>.5?1:-1,V=d()<.61,G=V?(d()-.5)*.53:N*.254,q=(d()-.5)*.357,I=V?N*.49:(d()-.5)*.93,O=.054+d()**2*.136,Y=C(G,q,I),E=C(G+.12*(d()-.5),q+.116*(d()-.57),I+N*O),$=h.p.length/3,J=(.48+1.02*d())*L,tt=Q(12817746,J);h.p.push(...Y,Y.x+.004,Y.y+.005,Y.z,...E),h.col.push(...tt,...tt,...tt.multiplyScalar(1.11)),h.indices.push($,$+1,$+2)}}Ie(r,z,k,s.length),Ie(h,z,M,h.p.length),e.details.active=null}function m(){f.dispose();const g=new st(dt(s,n,i,a),t);Ve(g,r),g.name="Bound straw",g.castShadow=g.receiveShadow=!0,g.layers.enable(pt),e.put(g,168);const v=new st(dt(h.p,h.indices,h.col),new gt({vertexColors:!0,side:ct}));Ve(v,h),v.receiveShadow=!0,e.put(v,33)}return{stack:u,finish:m}}const N1=(e,t)=>e.edge?Math.max(e.edge(t,-1),e.edge(t,1)):e.width*.5;function V1(e,t,o){const s=N1(e.track,t),n=[],a=[],i=[],r=o?24:1,h=o?2:1,f=s*2/r,l=o?3:84,c=o?f:.134;for(let u=0;u<r;u++)for(let m=0;m<h;m++){const g=(u+m)%2;for(let v=0;v<=l;v++){const x=(u+v/l)*f-s,w=n.length/3;for(let y=0;y<2;y++){const b=t+c*(m+y-h*.5),k=e.andes?Fr(x):qo(x,b,s,e.gravel),M=X(e.track.sample(b),x,k+.005);n.push(M.x,M.y,M.z);const z=.54+.35*W(x*8,b*16);a.push(...Q(g?1644820:15328979,z))}v&&i.push(w-2,w,w-1,w-1,w,w+1)}}const p=new gt({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});p.onBeforeCompile=u=>ft(u,e,1.3);const d=new st(dt(n,i,a),p);d.name=o?"Finish line":"Starting line",d.receiveShadow=!0,e.put(d,146)}function I1(e){const{track:t,details:o}=e,s=j1(e),n=U1(e),a=[],i=(h,f,l=0)=>{const c=X(t.sample(h),f);return c.y=e.ground(c.x,c.z)+l,c},r=(h,f,l=.012)=>e.cables?.run([h,f],l);for(const h of[!1,!0]){let k=function(M,z,C,S=.735,_=1.35){const P=z*((t.edge?.(M,z)??p(z))+1.398);if(d(M,P))return;const A=t.sample(M),D=i(M,P,_),F=new Z(Math.cos(A.heading),0,Math.sin(A.heading)),T=new Z(Math.sin(A.heading),0,-Math.cos(A.heading));o.beam(i(M,P,-.13),D,.061,.071,5982262);const R=D.clone().addScaledVector(no,-S*.5).addScaledVector(T,-.047);o.box(R,S+.036,S+.036,.031,A.heading,4537904);const L=R.clone().addScaledVector(no,-S*.5).addScaledVector(T,-.02);m.put(C,L.clone().addScaledVector(F,-S*.5),L.clone().addScaledVector(F,S*.5),S,{cols:1,rows:1,plain:!0})};const f=h?t.length:9,l=t.sample(f),c=[-1,1].map(M=>t.edge?.(f,M)??t.width*.5),p=M=>c[M<0?0:1],d=(M,z)=>{const C=X(t.sample(M),z);return!!e.survey?.traffic?.(C.x,C.z)},u=M=>d(f,M*(p(M)+1.236))||d(f,M*(p(M)+.7))?.48:1.236,m=new R1(e,s,f*.015),g=B1(e,n,f);a.push({cloth:m,s:f});const v=(M,z,C=0)=>X(l,M,z,C),x=M=>p(M)+u(M),w=M=>x(M)-.15,y=4.64,b=1.04;m.put(h?"finish":"start",v(-w(-1),y-b),v(w(1),y-b),b,{cols:91,rows:10,sag:.248,luff:.051,motion:.126});for(const M of[-1,1]){const z=w(M),C=p(M),S=u(M)<1,_=M*x(M),P=M*.035,A=(j,B=0)=>v(_+j*P*.3,j,B);e.course?.post(A(0),.085,4.87,"timber");for(let j=0;j<18;j++){const U=j*.29-.25,N=j<8?j%2?11021601:15261385:j%2?9667185:10194038,V=.153-.0026*j;o.beam(A(U),A(U+.29+.002),V,V,N)}for(const j of[y-b,y]){const B=v(M*z,j);o.box(A(j),.173,.084,.173,l.heading,4471604);for(const U of[-.034,.034])r(A(j,U),B,.021);o.box(A(j-.15),.145,.037,.145,l.heading,3684150)}for(const j of[-1,1]){const B=f+j*2.35,U=_+M*(e.alpine&&M<0?.94:1.524);if(d(B,U))continue;const N=i(B,U,.24);o.beam(i(B,U,-.18),N,.054,.054,8545347),r(A(y-.15,j*.04),N,.015)}const D=e.forest?1.19:1.42,F=e.alpine?1:-1,T=A(y+.19),R=T.clone().add(X({...l,x:0,y:0,z:0,slope:0},F*D*.901,0,.4*D)),L=A(5.96);o.beam(A(4.77),L,.053,.055,10591112),o.box(L,.078,.091,.077,l.heading,13414252),m.put("flag",T,R,D*.635,{fly:!0,cols:26,rows:9,luff:.132,motion:e.alpine?.34:.27,sag:e.forest?.28:.145}),S||(g.stack(t.sample(f-.67),_,2),g.stack(t.sample(f+.57),_,2,M*.037),g.stack(t.sample(f-1.79),_+M*.07,1,M*.064));for(const j of[-1,1]){const B=j<0,U=h?B?-14.2:3.1:B?-22.1:3.3,N=h?B?3:6:B?6:3,V=3.46,G=M*(C+(e.alpine&&M<0?1.93:2.26));let q;for(let I=0;I<=N;I++){const O=f+U+I*V,Y=t.edge?.(O,M)??C,E=G+M*(Y-C+.139*Math.sin(I*1.67)+.119*W(O,M));if(t.edge&&(S||d(O,E)||d(O,E+M*.5))){q=null;continue}const $=1.021+.102*W(O,1),J=i(O,E,$);o.beam(i(O,E,-.18),J,.067,.067,8676426);const tt=i(O,E,.953);if(o.box(tt,.077,.064,.071,l.heading,14929323),q){const K=M>0,rt=K?tt:q,it=K?q:tt;if(B?h?I===1:I===2||I===4:I===1||I===3){const ht=I===1||I===4?"dacia":"route";m.put(ht,rt.clone().addScaledVector(no,-.747),it.clone().addScaledVector(no,-.747),.77,{cols:27,rows:5,sag:.065,luff:.024,motion:.046})}else m.put("ribbon",rt,it,.069,{cols:17,rows:1,sag:.116,luff:.014,motion:.039})}q=tt}}}if(h)for(const M of[-1,1])k(f-101,M,"warning",.796,1.51),k(f-3.72,M,"stop");else{k(2.42,1,"go",.68,1.25);const M=p(-1),z=i(f-2.85,-M-1.95,.79),C=i(f-2.85,-M-.55,.79);if(z.y=C.y=(z.y+C.y)*.5,!d(f-2.85,-M-1.2)){for(const S of[z,C])o.beam(S.clone().addScaledVector(no,-1.03),S.clone().addScaledVector(no,.59),.052,.052,7428157);m.put("club",z,C,.57,{cols:12,rows:3,sag:.016,luff:.014,motion:.024})}}m.bake(),g.finish(),V1(e,h?f:2.21,h)}e.waveFlags=(h,f)=>{for(const l of a){const c=Math.abs(l.s-h);c>170||l.cloth.update(c<48?f:Math.floor(f*15)/15)}}}const no=new Z(0,1,0),q1=new Z(0,1,0),E1=new Z,wn=new pe,W1=new pe,No=new Z,Mn=new Z,Vo=new Z,fo=new Z;function pa(e,t,o,s){const n=t.seam+o*t.span,a=e.track.sample(n),i=t.side*(e.track.width*.5+1.24),r=X(a,i,.66);No.set(Math.sin(a.heading),0,-Math.cos(a.heading));const h=Mn.set(Math.cos(a.heading),0,Math.sin(a.heading)).multiplyScalar(t.side),f=r.clone().addScaledVector(h,t.span*.83),l=nt(r.y-e.ground(f.x,f.z)-.23,.42,t.span*.92),c=Math.max(0,s-t.at),p=(o>0?1.38:1.55)*(1-Math.exp(-7.3*c)*Math.cos(5.3*c)),d=(Math.asin(l/t.span)+.028)*H(.03,.93,c)+Math.sin(17*c)*.19*Math.exp(-3.2*c),u=new pe().setFromAxisAngle(q1,t.side*o*p),m=new pe().setFromAxisAngle(No,t.side*d);return{base:r,rotation:u.premultiply(m),age:c}}function O1(e,t,o){const{s,t:n,hand:a}=e;let i=0,r,h=1/0;for(const f of t){const{hit:l}=f;if(!(o<l.at))if(l.open){const c=Math.abs(s-l.seam);c<h&&c<l.span-1e-5&&(h=c,r=f)}else{const c=o-l.at;i=Math.max(i,jr(l,s)*(1-Math.exp(-14*c)*Math.cos(23*c)))}}if(!r&&!i)return!1;if(fo.set(0,0,0),Vo.copy(e.centre),No.set(Math.sin(n.heading),0,-Math.cos(n.heading)),Mn.set(Math.cos(n.heading),0,Math.sin(n.heading)),r){const f=r.hit,l=h<1e-5?a:Math.sign(s-f.seam),{base:c,rotation:p,age:d}=l>0?r.a:r.b;fo.copy(Vo).sub(c).applyQuaternion(p).add(c).sub(Vo);const u=(1-h/f.span)**2*H(0,.41,d),m=f.side*u*(.65+.54*l);wn.copy(p).multiply(W1.setFromAxisAngle(No,m)),fo.y+=u*(.13*l-.068)}else{const f=t[0].hit.side;fo.addScaledVector(Mn,i*f),fo.y=-i*i*.55,wn.setFromAxisAngle(No,f*i*1.04)}return!0}function ma(e,t,o){for(const s of e.parts){if(!s)continue;const n=s.g.attributes.position;s.original??=n.array.slice(),n.array.set(s.original)}if(t.length){for(const s of e.rows)if(O1(s,t,o))for(let n=0;n<e.parts.length;n++){const a=e.parts[n];if(!a)continue;const i=a.g.attributes.position.array;for(let r=s.first[n];r<s.last[n];r+=3)E1.fromArray(a.original,r).sub(Vo).applyQuaternion(wn).add(Vo).add(fo).toArray(i,r)}}for(const s of e.parts)s&&(s.g.attributes.position.needsUpdate=!0,s.g.computeVertexNormals(),s.g.computeBoundingSphere(),t.length||(s.original=null))}function G1(e,t){let o=null,s=-1/0,n=-1/0,a=[];return(i=[],r=0)=>{if(!(o===i&&(r===s||r>=n&&s>=n))){if(o!==i||r<s){o=i,n=-1/0;const h=new Set(a);a=[];for(const f of t){const l=i.filter(c=>c.side===f.side&&c.start===f.start&&c.station+3*c.step>=f.from&&c.station-3*c.step<=f.to);if(l.length){h.delete(f),f.hits=l,a.push(f);for(const c of l)n=Math.max(n,c.at+1.42)}}for(const f of h)ma(f,[],r),f.hits=null}s=r;for(const h of a){const f=h.hits.map(l=>l.open?{hit:l,a:pa(e,l,1,r),b:pa(e,l,-1,r)}:{hit:l});ma(h,f,r)}}}}const $1=[[88,-151,.59],[80,-155,.72],[75,-153,.86],[12,-127,.96],[4,-123,1],[0,-114,.97],[0,-83,.87],[3,-75,.78],[9,-70,.83],[57,-29,.61],[68,-18,.47],[70,-12,.34],[70,12,.44],[68,18,.59],[57,29,.7],[9,70,.93],[3,75,.94],[0,83,1],[0,114,1],[4,123,1],[12,127,1],[75,153,.98],[80,155,1],[88,151,.9]];function Y1(e){const t=new Mt({map:e.texture("/ground/rusty_metal_04_diff.webp"),roughness:.59,metalness:.61,envMapIntensity:.97,vertexColors:!0,side:ct});return t.onBeforeCompile=o=>{ft(o,e,1.35),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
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
      `)},t}function $s(){return{p:[],uv:[],col:[],idx:[]}}function Ys(e,t,o,s,n,a){if(!t.p.length)return;const i=new st(dt(t.p,t.idx,t.col,t.uv),o);return i.name=n,i.castShadow=a,i.receiveShadow=!0,a&&i.layers.enable(pt),e.put(i,s,!1,139),{g:i.geometry}}function ga(e,t,o,s,n,a,i){const r=e.p.length/3,h=(f,l,c,p)=>{const d=X(t,o+s*f,l+n,c+a);e.p.push(...d),e.uv.push(c+a,l+n),e.col.push(p,.37,0)};h(-.015,0,0,1.33);for(let f=0;f<6;f++)h(-.001,Math.sin(f*at/6)*i,Math.cos(f*at/6)*i,.78);for(let f=0;f<6;f++)e.idx.push(r,r+1+f,r+1+(f+1)%6)}function H1(e,t,o,s,n,a){const i=t.p.length/3;e.box(X(o,s+a*.018,n-.066),.064,.157,.031,o.heading,3619381),e.box(X(o,s,n),.116,.162,.036,o.heading,3158581);for(const[r,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.p.push(...X(o,s+r*.041,n+h*.059,-.023)),t.uv.push(.53+.036*r,.41+.057*h),t.col.push(1,0,a>0?.48:1);t.idx.push(i,i+1,i+2,i,i+2,i+3)}function X1(e,t,o,s,n,a,i){const{track:r}=e,{count:h,step:f}=Ur(t,o),l=s*(r.width*.5+1.24),c=p=>{const d=t+p*f,u=r.sample(d),m=1-H(0,5.47,Math.min(o-d,d-t)),g=.668+.053*(W(d*.27,s)-.5)-.763*m,v=l+s*(m*.116+.034*W(d*.461,s));return{s:d,t:u,edge:v,h:g}};for(let p=0;p<h;p+=32){const d=$s(),u=$s(),m=$s(),g=[],v=new js(e);v.bucket=()=>m,m.pos=m.p,m.uv=null;const x=()=>[d.p.length,u.p.length,m.p.length],w=Math.min(h,p+32);let y=-1;for(let k=p;k<w;k++)for(let M=0;M<=2;M++){const z=k*2+M,{s:C,t:S,edge:_,h:P}=c(z/2),A={s:C,t:S,centre:X(S,_,P),hand:M===2?-1:1,first:x()};g.push(A);const D=W(C*.067,s)*.82+.18*W(C*.783,s),F=d.p.length/3;for(const[U,[N,V,G]]of $1.entries()){const q=X(S,_+s*N*.001,P+V*.001);if(d.p.push(...q),d.uv.push(C*.54,V*62e-5+.467+s*.178),d.col.push(G,D,0),U&&M){const I=F+U,O=y+U;d.idx.push(I-1,I,O-1,O-1,I,O)}}if(y=F,A.last=x(),M===1||M===2&&k+1!==h||P<.12)continue;const T=_+s*.233,R=P+.031,L=X(S,T,0),j=Math.min(P-.38,e.ground(L.x,L.z)-L.y-.14),B=(U,N,V,G,q)=>v.box(X(S,T+s*U,(R+j)*.5,N),V,R-j,G,S.heading,q);B(0,0,.123,.023,5396309),B(0,-.061,.12,.021,7961462),B(0,.061,.118,.016,6514530),v.box(X(S,_+s*.146,P),.123,.186,.157,S.heading,5593171),v.box(X(S,_+s*.06,P),.017,.055,.132,S.heading,9145219),ga(u,S,_+s*.051,s,P,0,.025);for(const U of[-1,1])for(const N of[-1,1])ga(u,S,_,s,P+U*.097,N*.067,.022);z%8===4&&P>.54&&H1(v,d,S,_+s*.058,P+.219,s),A.last=x()}const b=[Ys(e,d,n,e.range,"Zinc barrier",!0),Ys(e,u,n,47,"Splice bolts",!1),Ys(e,m,a,e.range,"Guardrail posts",!0)];i.push({start:t,side:s,from:t+p*f,to:t+w*f,rows:g,parts:b})}}function K1(e){const t=Rr(e.track);if(e.alpine&&t.push([-146,-28,-1],[e.track.length+34,e.track.length+153,-1]),e.forest&&t.push([-124,-31,-1],[e.track.length+45,e.track.length+111,1]),!t.length)return;const o=Y1(e),s=new gt({vertexColors:!0,side:ct});s.onBeforeCompile=a=>ft(a,e,.64);const n=[];for(const a of t)X1(e,...a,o,s,n);e.moveRails=G1(e,n)}const Do="#ca291c",xa="#164e88",Ft="#f5f2e3",es="#141c22",Ri=[14,15,2];function Z1(e){function t(o,s,n,a,i,r=es){o.font="900 "+i+"px Arial, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillStyle=r,o.fillText(s,n,a,460)}return me(2048,1024,o=>{function s(n,a,i){o.save(),o.translate(n%4*512,Math.floor(n/4)*256),o.fillStyle=a,o.fillRect(0,0,512,256),i(o),o.restore()}for(let n=0;n<2;n++){const{andes:a}=e;s(n,a?"#f0b80e":Ft,i=>{i.fillStyle=a?es:Do,n&&i.transform(-1,0,0,1,512,0),i.beginPath(),i.moveTo(64,0),i.lineTo(260,0),i.lineTo(454,128),i.lineTo(260,256),i.lineTo(64,256),i.lineTo(260,128),i.fill(),i.lineWidth=7,i.strokeStyle="#36372e",i.strokeRect(4,4,504,248)}),s(4+n,a?"#0d6a43":Ft,i=>{i.strokeStyle=a?Ft:es,i.lineWidth=10,i.strokeRect(9,9,494,238);const r=e.id==="bicaz"?["Lacu Roșu","Bicaz-Chei"]:e.id==="dobrogea"?["Tulcea","Agighiol"]:a?e.signs:["Mărișel","Măguri"];t(i,r[n],256,140,Math.min(100,840/r[n].length),a?Ft:es)}),s(6+n,xa,i=>{i.strokeStyle=Ft,i.lineWidth=8,i.strokeRect(10,10,492,236),t(i,n?"Păltiniș":"Bâlea Lac",255,137,94,Ft)})}s(8,"transparent",n=>{n.scale(2,1),n.lineJoin="round",n.fillStyle=Ft,n.strokeStyle=Do,n.lineWidth=20,n.beginPath(),n.moveTo(128,18),n.lineTo(239,227),n.lineTo(17,227),n.closePath(),n.fill(),n.stroke(),t(n,"!",128,157,137)}),s(9,"transparent",n=>{n.scale(2,1),n.fillStyle=Ft,n.strokeStyle=Do,n.lineWidth=22,n.beginPath(),n.arc(128,128,114,0,Math.PI*2),n.fill(),n.stroke(),t(n,"40",128,139,125)}),e.id==="bicaz"&&s(10,xa,n=>{n.strokeStyle=Ft,n.lineWidth=7,n.strokeRect(10,10,492,236),t(n,"Tunel",256,47,51,Ft),t(n,"Lacu Roșu",256,101,46,Ft),t(n,"Cheile Bicazului",256,151,47,Ft),t(n,"Lungime "+(e.gallery[1]-e.gallery[0])+" m",256,209,43,Ft)});for(const[n,a]of Ri.entries())s(a,Ft,i=>{i.fillStyle=Do,i.fillRect(0,0,512,78),i.save(),i.scale(2.4,1),t(i,"7C",107,44,68,Ft),t(i,1800+n*50,107,147,83),t(i,"m",107,220,53),i.restore()});for(let n=0;n<2;n++)s(12+n,Ft,a=>{a.fillStyle=Do,a.fillRect(0,0,512,75),a.save(),a.scale(2,1),t(a,"SECTOR",128,43,50,Ft),t(a,String(n+1),128,173,170),a.restore()})},!1)}function Q1(e){e.sightLines=[];const t=[],o=[],s=[],n={};let a;function i(h,f,l,c,p,d,u=!0,m=0){const g=X(h,f,l,m),v=d===8||d===9;if(u){e.sightLines.push({x:g.x,z:g.z,heading:h.heading,width:c});const b=X(h,f,l,m+.096),k=e.ground(b.x,b.z);(!a||Math.hypot(a.x-b.x,a.z-b.z)>.02)&&(a=e.course?.post({x:b.x,z:b.z,y:k},.05,g.y-k+p*.5,"sign",19+c*p*5,732)),a&&(a.faceWidth=Math.max(a.faceWidth||0,c),a.h=Math.max(a.h,g.y-k+p*.5)),e.details.active=a,e.details.box([b.x,(g.y+k)*.5-.12,b.z],.065,g.y-k+.35,.065,h.heading,9803922),v||e.details.box(X(h,f,l,m+.036),c,p,.058,h.heading,7567220);for(const M of v?[]:[-1,1])e.details.box(X(h,f,l+p*.36*M,m+.074),c*.87,.034,.022,h.heading,10066840),e.details.box(X(h,f,l+p*.36*M,m-.004),.015,.015,.013,h.heading,10067097)}const x=d%4,w=3-Math.floor(d/4),y=t.length/3;for(const[b,k]of[[0,0],[1,0],[1,1],[0,1]]){const M=(b-.5)*c;t.push(g.x+M*Math.cos(h.heading),g.y+(k-.5)*p,g.z+M*Math.sin(h.heading)),s.push((x+.009+.982*b)*.25,(w+.016+.968*k)*.25)}o.push(y,y+1,y+2,y,y+2,y+3),Ie(n,e.details.active,y*3,t.length),e.details.active=null}function r(){const h=globalThis.document?.createElement?Z1(e.track):null,f=new gt({map:h,side:ct,alphaTest:.49});f.onBeforeCompile=c=>ft(c,e,1.9);const l=new st(dt(t,o,null,s),f);Ve(l,n),l.userData.obstacle=!0,l.castShadow=!1,l.receiveShadow=!0,l.layers.enable(Oo),e.group.add(l)}return{put:i,finish:r}}function J1(e){const{track:t,forest:o,alpine:s,details:n}=e,a=t.width/2,i=Q1(e);I1(e);for(let r=0;r<t.splits.length;r++){const h=t.sample(t.splits[r]);i.put(h,(t.edge?.(h.s,1)??a)+1.04,1.44,.65,.82,12+r)}if(e.andes)return i.finish();if(K1(e),s){if(i.put(t.sample(48),a+1.5,2.04,2.3,.77,6),t.gallery){const r=t.sample(t.gallery[0]-38);i.put(r,a+1.31,1.52,.88,.88,9),i.put(r,a+1.31,2.5,1.03,1.03,8)}for(let r=81;r<t.length;r+=47){if(t.falls&&Math.abs(r-t.falls)<11||t.gallery&&r>t.gallery[0]-1&&r<t.gallery[1]+1)continue;const h=t.sample(r),f=-Eo(r)*(a+.99);n.active=e.course?.post(X(h,f),.046,1.89,"post",6,151),n.box(X(h,f,.84),.067,2,.067,h.heading,12893609),n.box(X(h,f,1.68),.07,.42,.07,h.heading,11741208),n.active=null}for(const[r,h]of Ri.entries()){const f=1800+50*r,l=t.points.find(p=>p.y+t.startAltitude>f);if(!l)continue;const c=a+.93;n.active=e.course?.box(X(l,c),.475,.34,.935,l.heading,"stone",140,5e3),n.box(X(l,c,.35),.47,1.12,.33,l.heading,14605256),n.box(X(l,c,.84),.475,.19,.34,l.heading,11415584),i.put(l,c,.55,.457,.76,h,!1,-.181)}}else e.steppe?(i.put(t.sample(48),a+1.77,1.81,2.34,.81,4),i.put(t.sample(2647),a+1.68,1.81,2.47,.85,5)):e.gorge?(i.put(t.sample(54),a+1.67,1.91,2.6,.89,4),i.put(t.sample(278),a+1.53,1.87,2.03,1.32,10),i.put(t.sample(300),a+1.05,1.65,.85,.85,9),i.put(t.sample(2976),a+1.67,1.91,2.6,.89,5)):o?i.put(t.sample(53),a+1.5,1.71,2.3,.77,7):(i.put(t.sample(66),a+1.67,1.91,2.6,.89,4),i.put(t.sample(1680),a+1.67,1.91,2.6,.89,5));for(let r=34-4*(o?34:22);r<t.length+116;r+=o?34:22){if(e.gorge&&(r>235&&r<334||r>1170&&r<2881)||r<34&&r>-31||r>t.length-12&&r<t.length+29||t.falls&&Math.abs(r-t.falls)<13||t.gallery&&r>t.gallery[0]-1&&r<t.gallery[1]+1||t.bridge&&r>t.bridge[0]-6&&r<t.bridge[1]+6)continue;const h=t.sample(r);for(const f of s?[-Eo(r)]:[-1,1]){const l=(a+(o?1.07:.89))*f;if(e.hamlet){const c=X(h,l);if(e.hamlet.clear(c.x,c.z,1.19))continue}n.active=e.course?.post(X(h,l),.077,.864,"post",9,241),n.box(X(h,l,.342),.135,1.05,.094,h.heading,15066327),n.box(X(h,l,.642),.141,.272,.098,h.heading,2435368),n.box(X(h,l,.64,-.054),.08,.099,.022,h.heading,f===1?12920342:14934223),n.active=null}}for(const r of t.notes){if(r.severity>4&&!r.hairpin)continue;const h=r.dir==="left"?1:-1,f=r.hairpin?6:r.severity<3?4:2;for(let l=0;l<f;l++){const c=t.sample(r.s+r.len*(.19+.57*l/(f-1))),p=h*(a+(s?1.35:1.55));i.put(c,p,1.43,.68,.78,h===1?1:0)}r.hairpin&&i.put(t.sample(r.s-32),a+1.13,1.37,.74,.72,8)}i.finish()}const Ce=Object.fromEntries(Object.entries(Br).map(([e,t])=>{if(!uo[e])return[e,t];const o=[...t];return uo[e].names.forEach((s,n)=>o[uo[e].from+n]=s),[e,Array.from(o,s=>s??"")]})),Ui=e=>/^(asfalto|destapado|grava$|roca_via|cemento_)/.test(e),va=(e,t)=>e*32768+t,kn=3,tf=Ce.a.map(e=>Ui(e)?2:["anden","patio","i_qanden"].includes(e)?1:e==="prado"?kn:0),ef=(e,t)=>e.sheet==="a"?tf[t]:e.sheet==="b"?1:0;function of({meshes:e,route:t},o,s){const n=ba(e.filter(a=>a.sheet.startsWith("fondo")||a.tier==="far"&&a.sheet.startsWith("o-")),256,()=>32,o,s);return ba(e.filter(a=>a.tier==="ground"),32,(a,i)=>t.distance(a*32+16,i*32+16)<66?64:16,o,n.height)}function ba(e,t,o,s,n){const a=new Map;function i(c,p){const d=va(c,p);let u=a.get(d);if(!u){const m=o(c,p);u={n:m,step:t/m,h:new Float32Array((m+1)**2).fill(NaN),kind:new Uint8Array((m+1)**2)},a.set(d,u)}return u}const r=(c,p,d,u)=>{if(Math.abs(d-u)<.7)return d>u;const m=s(c,p).y;return Math.abs(d-m)<Math.abs(u-m)};for(const c of e){const{position:p,index:d,layer:u}=c;for(let m=0;m<d.length;m+=3){const g=d[m]*3,v=d[m+1]*3,x=d[m+2]*3,w=p[g],y=p[g+1],b=p[g+2],k=p[v]-w,M=p[v+1]-y,z=p[v+2]-b,C=p[x]-w,S=p[x+1]-y,_=p[x+2]-b,P=k*_-z*C;if(Math.abs(P)<1e-5||Math.abs(P)<.25*Math.hypot(M*_-z*S,P,k*S-M*C))continue;const A=ef(c,u[d[m]]),D=w+Math.min(0,k,C),F=w+Math.max(0,k,C),T=b+Math.min(0,z,_),R=b+Math.max(0,z,_);for(let L=Math.floor((D-.001)/t);L<=Math.floor((F+.001)/t);L++)for(let j=Math.floor((T-.001)/t);j<=Math.floor((R+.001)/t);j++){const{n:B,step:U,h:N,kind:V}=i(L,j),G=Math.max(0,Math.ceil((D-L*t)/U-.001)),q=Math.min(B,Math.floor((F-L*t)/U+.001)),I=Math.max(0,Math.ceil((T-j*t)/U-.001)),O=Math.min(B,Math.floor((R-j*t)/U+.001));for(let Y=I;Y<=O;Y++)for(let E=G;E<=q;E++){const $=L*t+E*U,J=j*t+Y*U,tt=$-w,K=J-b,rt=(tt*_-K*C)/P,it=(k*K-z*tt)/P;if(rt<-.002||it<-.002||rt+it>1.002)continue;const wt=y+rt*M+it*S,ht=E+Y*(B+1);N[ht]===N[ht]&&!r($,J,wt,N[ht])||(N[ht]=wt,V[ht]=A)}}}}for(const[c,{n:p,step:d,h:u}]of a){const m=Math.floor(c/32768+.5),g=c-m*32768;let v=[];for(let x=0;x<u.length;x++)u[x]!==u[x]&&v.push(x);for(;v.length&&v.length<u.length;){const x=[];for(const w of v){const y=w%(p+1),b=(w-y)/(p+1);let k=0,M=0;for(const[z,C]of[[-1,0],[1,0],[0,-1],[0,1]]){if(y+z<0||b+C<0||y+z>p||b+C>p)continue;const S=u[w+z+C*(p+1)];S===S&&(k+=S,M++)}M&&x.push([w,k/M])}if(!x.length)break;for(const[w,y]of x)u[w]=y;v=v.filter(w=>u[w]!==u[w])}for(const x of v){const w=x%(p+1);u[x]=n(m*t+w*d,g*t+(x-w)/(p+1)*d)}}const h=(c,p)=>a.get(va(Math.floor(c/t),Math.floor(p/t)));function f(c,p){const d=h(c,p);if(!d)return n(c,p);const{n:u,step:m,h:g}=d,v=(c-Math.floor(c/t)*t)/m,x=(p-Math.floor(p/t)*t)/m,w=Math.min(u-1,Math.floor(v)),y=Math.min(u-1,Math.floor(x)),b=v-w,k=x-y,M=w+y*(u+1);return(g[M]*(1-b)+g[M+1]*b)*(1-k)+(g[M+u+1]*(1-b)+g[M+u+2]*b)*k}function l(c,p){const d=h(c,p);if(!d)return 0;const{n:u,step:m,kind:g}=d;return g[Math.round((c-Math.floor(c/t)*t)/m)+Math.round((p-Math.floor(p/t)*t)/m)*(u+1)]}return{height:f,kind:l}}const Vt=512,ya=4,os="1.2",sf=/^(ladrillo|ladrillo_hueco|panete|lad_osc|lad_ocr|concreto)$/;function nf(e){const t=[...new Set(Object.values(li))].length,o=new fi(new Uint8Array(Vt*Vt*4*t),Vt,Vt,t);return o.wrapS=o.wrapT=Xt,o.minFilter=oe,o.magFilter=_t,o.generateMipmaps=!0,new hi(e.loader).load("/circunvalar/pista/relieve.webp",s=>{const n=document.createElement("canvas");n.width=n.height=Vt;const a=n.getContext("2d",{willReadFrequently:!0});for(let i=0;i<t;i++)a.drawImage(s,i%ya*Vt,Math.floor(i/ya)*Vt,Vt,Vt,0,0,Vt,Vt),o.image.data.set(a.getImageData(0,0,Vt,Vt).data,i*Vt*Vt*4);o.needsUpdate=!0,o.onUpdate=()=>{o.image.data=null,o.onUpdate=null}}),o}function af(e,t){const o=(t??Ce[e].map((s,n)=>n)).map(s=>{const n=Ce[e][s];return li[n]??(sf.test(n)?-1:-2)});for(;o.length%4;)o.push(-2);return o}function rf(e,t,o){t.facadeRelief??=nf(t);const s=t.texture("/ground/white_plaster_02_diff.webp");Object.assign(e.uniforms,{relief:{value:t.facadeRelief},grain:{value:s},zenith:{value:new vt(t.climate.sky).multiplyScalar(t.climate.street?.35:1)}});const n=Array.from({length:o.length/4},(a,i)=>`vec4(${o.slice(4*i,4*i+4).map(r=>r.toFixed(1)).join()})`);e.fragmentShader=`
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
        here=${os}*t*t;
        found=textureGrad(relief,vec3(spotUV+inward*here,kind),spanX,spanY).r*${os};
        if(here>=found)break;
        before=here;
      }
      for(int i=0;i<4;i++){
        float mid=(before+here)*.5;
        if(mid>=textureGrad(relief,vec3(spotUV+inward*mid,kind),spanX,spanY).r*${os})here=mid;else before=mid;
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
            dark=max(dark,smoothstep(.01,.06,here-up-textureGrad(relief,vec3(spotUV+outward*up,kind),spanX,spanY).r*${os}));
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
  `)}const zn={a:["/circunvalar/pista/a0.webp","/circunvalar/pista/a1.webp","/circunvalar/pista/a2.webp"],b:["/circunvalar/pista/b0.webp","/circunvalar/pista/b1.webp"],c:["/circunvalar/pista/c0.webp"],l:["/circunvalar/pista/luces.webp"]},Bi={pintura:"/circunvalar/pista/pintura.webp",senales:"/circunvalar/pista/senales.webp",fondo0:"/circunvalar/pista/fondo0.webp",fondo1:"/circunvalar/pista/fondo1.webp",fondo2:"/circunvalar/pista/fondo2.webp",fondo3:"/circunvalar/pista/fondo3.webp",fondo4:"/circunvalar/pista/fondo4.webp",fondo5:"/circunvalar/pista/fondo5.webp",fondo6:"/circunvalar/pista/fondo6.webp",i_rmural:"/circunvalar/pista/i_rmural.webp",i_rtoreto:"/circunvalar/pista/i_rtoreto.webp",i_rvolqueta:"/circunvalar/pista/i_rvolqueta.webp"},wa={a:1024,b:512,c:512,l:512};for(const e in uo)zn[e][uo[e].from/{a:16,b:64,c:32}[e]]=uo[e].page;Object.assign(Bi,{bordes:"/circunvalar/cerros/bordes.webp",rotulos:"/circunvalar/cerros/rotulos.webp"},Object.fromEntries(Object.entries(Mi).map(([e,[t]])=>[e,t])));function cf(e,t){const o=wa[t]/({half:2,quarter:4}[e.textures]??1),s=e.trackLayers?.[t]??Ce[t].map((u,m)=>m),n=s.length,a=t==="c",i=new Uint8Array(o*o*4*n),r=new fi(i,o,o,n);if(r.colorSpace=Ht,r.wrapS=r.wrapT=Xt,r.minFilter=oe,r.magFilter=_t,r.generateMipmaps=!0,r.anisotropy=8,!globalThis.document?.createElementNS)return r;const h=wa[t],f=4096/h/(a?2:1),l=f*(4096/h),c=new hi(e.loader),p=[...new Set(s.map(u=>Math.floor(u/l)))].filter(u=>zn[t][u]);let d=p.length;return p.forEach(u=>c.load(zn[t][u],m=>{const g=document.createElement("canvas");g.width=o*(a?2:1),g.height=o;const v=g.getContext("2d",{willReadFrequently:!0}),x=h*(a?2:1);v.imageSmoothingQuality="high";for(let w=0;w<l;w++){const y=s.indexOf(u*l+w);if(y<0)continue;v.drawImage(m,w%f*x,Math.floor(w/f)*h,x,h,0,0,g.width,o);const b=v.getImageData(0,0,g.width,o).data,k=y*o*o*4;if(!a)i.set(b,k);else for(let M=0;M<o;M++)for(let z=0;z<o;z++){const C=4*(z+2*o*M),S=k+4*(z+o*M);i[S]=b[C],i[S+1]=b[C+1],i[S+2]=b[C+2],i[S+3]=b[C+4*o]}}--d===0&&(r.needsUpdate=!0,r.onUpdate=()=>{r.image.data=null,r.onUpdate=null})})),r}const lf=["pasto","prado","bosque","tierra","monte","paramo","hojarasca"],Ni={near:".3*smoothstep(.6,1.,vFogDepth/edge)",far:`.78*smoothstep(900.,4600.,vFogDepth)*
        (1.-smoothstep(plain,plain+90.,(cameraPosition-vViewPosition*mat3(viewMatrix)).y))`};function Ma(e,t,o){e.uniforms.edge=t.edge,e.uniforms.plain={value:2660-t.survey.datum},e.fragmentShader=`uniform float edge,plain;
`+e.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
    #ifdef USE_FOG
      gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,${Ni[o]});
    #endif`)}function ff(e){e.edge={value:2600};const t={},o=new Map,s=(l,c)=>{const p=Ce[l].indexOf(c);return e.trackLayers?.[l]?e.trackLayers[l].indexOf(p):p},n=s("c","semaforo_v"),a=lf.map(l=>s("a",l)).filter(l=>l>=0);a.length||a.push(-1);const i=l=>t[l]??=cf(e,l);function r(l,c,p){const d=l==="c",u=i(l),m=new gt({side:d?ct:gn,alphaTest:d?.42:0,...p&&{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}}),g=e.textures==="full"&&!d&&af(l,e.trackLayers?.[l]),v=l==="a"?e.texture("/ground/leafy_grass_diff.webp"):null;return m.onBeforeCompile=x=>{ft(x,e),Dt(x,e),c&&Ma(x,e,c),x.uniforms.layers={value:u},x.uniforms.sward={value:v},x.vertexShader=`attribute float layer;varying vec3 vPlace;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlace=vec3(uv,layer);`),x.fragmentShader=`precision highp sampler2DArray;uniform sampler2DArray layers;uniform sampler2D sward;varying vec3 vPlace;
`+x.fragmentShader.replace("#include <map_fragment>",`
          float slice=floor(vPlace.z+.5);
          vec4 texel=texture(layers,vec3(vPlace.xy,slice));
          ${l==="a"?`
            // Blades and stones for the ground close to the camera.
            if(slice==${a.map(w=>w.toFixed(1)).join("||slice==")}){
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
        `),g&&rf(x,e,g)},m.customProgramCacheKey=()=>"bogota-track-"+l+c+(l==="a"?a:n)+(g||"")+(g&&e.climate.street?"night":""),m.addEventListener("dispose",()=>{u.dispose(),e.facadeRelief?.dispose()}),m}function h(l,c){const p=e.texture(Bi[l]),d=l.startsWith("fondo")||!!Mi[l];p.flipY=!1,p.anisotropy=8;const u=new gt({map:p,side:d?gn:ct});return d&&u.color.setScalar(1.75),(l==="senales"||l==="bordes"||l==="rotulos")&&(u.alphaTest=.45),l==="bordes"&&Object.assign(u,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),l.startsWith("i_r")&&Object.assign(u,{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),l==="pintura"&&Object.assign(u,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),u.onBeforeCompile=m=>{ft(m,e,l==="senales"?1.9:1),Dt(m,e),c&&Ma(m,e,c)},u.customProgramCacheKey=()=>"bogota-plain-"+(l==="senales")+c,u}function f(){const l=new At({uniforms:{layers:{value:i("l")},density:{value:e.scene.fog.density},power:{value:1.15*e.climate.street}},transparent:!0,depthWrite:!1,blending:Ee,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`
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
        }`});return l.addEventListener("dispose",()=>t.l.dispose()),l}return{asphalt:()=>i("a"),loose:()=>["destapado","destapado_pasto","grava","roca_via"].map(l=>s("a",l)).filter(l=>l>=0),of(l,c){const p=l!=="l"&&c in Ni?c:"",d=c==="mark",u=l+p+(d?"mark":"");return o.has(u)||o.set(u,l==="l"?f():Ce[l]?r(l,p,d):h(l,p)),o.get(u)}}}const ve=2,Hs=30;function hf(e){const{route:t,datum:o}=e.survey,s=Nr.map(([v,x,w])=>({x:v/10,z:x/10,y:w/10-o})).filter(v=>t.distance(v.x,v.z)<160),[n,a,i,r]=t.bounds,h=n-190,f=i-190,l=Math.ceil((a-n+380)/ve),c=Math.ceil((r-i+380)/ve),p=new Float32Array(l*c),d=new Float32Array(l*c),u=new Float32Array(l*c);for(const v of s){const x=e.ground(v.x,v.z),w=Math.max(4,Math.min(12,v.y-x)),y=(v.x-h)/ve-.5,b=(v.z-f)/ve-.5,k=Hs/ve;for(let M=Math.max(0,Math.ceil(b-k));M<=Math.min(c-1,b+k);M++)for(let z=Math.max(0,Math.ceil(y-k));z<=Math.min(l-1,y+k);z++){const C=((z-y)**2+(M-b)**2)*ve*ve,S=1-C/(Hs*Hs);if(S<=0)continue;const _=.85*e.climate.street*(1+C/(w*w))**-1.5*S,P=z+M*l;p[P]+=_,_>d[P]&&(d[P]=_,u[P]=x)}}const m=new Uint16Array(l*c*2);for(let v=0;v<p.length;v++)m[2*v]=Me.toHalfFloat(p[v]),m[2*v+1]=Me.toHalfFloat(u[v]);const g=e.trackTextures=new Gt(m,l,c,Ln,ae);g.name="Street lighting",g.magFilter=g.minFilter=_t,g.needsUpdate=!0,e.lampUniforms.streetMap.value=g,e.lampUniforms.streetFrame.value.set(h,f,1/(ve*l),1/(ve*c)),df(e,s)}function df(e,t){const o=new $t;o.setAttribute("position",new yt(t.flatMap(a=>[a.x,a.y-.12,a.z]),3)),o.computeBoundingSphere();const s=new At({uniforms:{density:{value:e.scene.fog.density},power:{value:e.climate.street}},transparent:!0,depthWrite:!1,blending:Ee,vertexShader:`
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
      }`}),n=new di(o,s);n.name="Circunvalar • street lamps",n.layers.enable(pt),n.renderOrder=3,e.put(n,9e3,!0)}function uf(){const e=[],t=[],o=[],s=[],n=et(77),a=(l,c,p)=>{const d=e.length/3;l.forEach((u,m)=>{e.push(...u),t.push(...c),o.push(...p[m])}),s.push(d,d+1,d+2,d,d+2,d+3)},i=[.085,.064,.043],r=[.034,.026,.018],h=7;for(let l=0;l<h;l++){const c=2*Math.PI*l/h,p=2*Math.PI*(l+1)/h,d=(c+p)/2,u=(m,g,v)=>[Math.cos(m)*g,v,Math.sin(m)*g];a([u(c,.13,-.12),u(p,.13,-.12),u(p,.115,.58),u(c,.115,.58)],[Math.cos(d),.2,Math.sin(d)],[r,r,i,i])}for(const[l,c,p,d]of[[9,-.45,.46,.52],[11,.15,.52,.57],[10,.65,.5,.6],[7,1.15,.42,.62]])for(let u=0;u<l;u++){const m=2*Math.PI*(u+.5*n())/l+c,g=Math.cos(m),v=Math.sin(m),x=c+.2*(n()-.5),w=.047+.013*n(),y=(S,_,P)=>[g*S-v*_,P,v*S+g*_],b=p*Math.cos(x),k=p*Math.sin(x),M=.85+.3*n(),z=[.31*M,.36*M,.21*M],C=[.13*M,.17*M,.085*M];a([y(.05,-w*.5,d),y(.05,w*.5,d),y(b*.62,w,d+k*.8),y(b*.62,-w,d+k*.8)],[-g*Math.sin(x)*.6,.8,-v*Math.sin(x)*.6],[C,C,z,z]),a([y(b*.62,-w,d+k*.8),y(b*.62,w,d+k*.8),y(b,.004,d+k*.93),y(b,-.004,d+k*.93)],[g*.2,.95,v*.2],[z,z,z,z])}const f=new $t;return f.setAttribute("position",new yt(e,3)),f.setAttribute("normal",new yt(t,3)),f.setAttribute("color",new yt(o,3)),f.setIndex(s),f}const ka=192;function pf(e){const{rosettes:t,route:o,datum:s}=e.survey;if(!t)return;const[n,a,i,r,h]=t,f=new Map;for(let v=0;v<n.length;v++){const x=n[v]/100,w=a[v]/100;if(o.distance(x,w)>150)continue;const y=Math.floor(x/ka)+":"+Math.floor(w/ka);f.has(y)||f.set(y,[]),f.get(y).push(v)}if(!f.size)return;const l=uf(),c=new gt({vertexColors:!0,side:ct});c.onBeforeCompile=v=>{ft(v,e),Dt(v,e)},c.customProgramCacheKey=()=>"frailejones";const p=new Pt,d=new pe,u=new Z(0,1,0),m=new vt,g=et(1913);for(const v of f.values()){const x=new Jt(l,c,v.length);x.name="Frailejones",v.forEach((w,y)=>{const b=r[w]/100,k=Math.min(1.9,Math.max(h[w]/100,b*.55));p.compose(new Z(n[w]/100,i[w]/100+2e3-s,a[w]/100),d.setFromAxisAngle(u,g()*6.28),new Z(k,b,k)),x.setMatrixAt(y,p),x.setColorAt(y,m.setScalar(.8+.4*g()))}),x.computeBoundingSphere(),x.castShadow=x.receiveShadow=!0,e.put(x,330,!1,60)}}const mf=new Set(Ce.a.flatMap((e,t)=>Ui(e)?[t]:[])),gf={ground:2600,near:2600,detail:330,mark:420,far:9e3,glow:9e3};function xf(e,t){const o=new $t;return o.setAttribute("position",new St(e.position,3)),o.setAttribute("normal",new St(e.normal,4,!0)),o.setAttribute("uv",new St(e.uv,2)),Ce[e.sheet]&&o.setAttribute("layer",new St(e.layer,1)),o.setIndex(new St(t??e.index,1)),o.computeBoundingSphere(),o}function vf(e,t,o,s){const{track:n}=e,{position:a,normal:i,uv:r,layer:h,index:f}=t,l=new Map,c=[],p=g=>{const v=a[3*g],x=a[3*g+2],w=e.nearest(v,x);if(w.d>16)return null;let y=w.s,b;for(let k=0;k<2;k++)b=n.sample(y),y+=((v-b.x)*Math.sin(b.heading)-(x-b.z)*Math.cos(b.heading))/Math.max(.6,1-b.curvature*w.lateral);return b=n.sample(y),Math.abs(a[3*g+1]-b.y)>3?null:[(v-b.x)*Math.cos(b.heading)+(x-b.z)*Math.sin(b.heading),y]},d=new Map,u=g=>(d.has(g)||d.set(g,p(g)),d.get(g)),m=(g,v)=>{const x=v?g:-1-g;return l.has(x)||(l.set(x,o.position.length/3),o.position.push(a[3*g],a[3*g+1],a[3*g+2]),o.normal.push(i[4*g]/127,i[4*g+1]/127,i[4*g+2]/127),o.uv.push(...v?d.get(g):[a[3*g]+9e3,a[3*g+2]]),o.pave.push(r[2*g],r[2*g+1],s("a",h[g]))),l.get(x)};for(let g=0;g<f.length;g+=3){const v=[f[g],f[g+1],f[g+2]];if(!mf.has(h[v[0]])){c.push(...v);continue}const x=v.map(u),w=x.every(Boolean)&&Math.max(...x.map(y=>y[1]))-Math.min(...x.map(y=>y[1]))<12;o.index.push(...v.map(y=>m(y,w)))}return c}function bf(e,t){const{survey:o}=e,s=of(o,t,o);e.ground=s.height,e.nearest=t,e.farFromRoad=()=>!1,o.paved=(n,a)=>[1,2].includes(s.kind(n,a)),o.traffic=(n,a)=>s.kind(n,a)===2,o.lawn=(n,a)=>s.kind(n,a)===kn,o.green=(n,a)=>[0,kn].includes(s.kind(n,a))&&!(o.truck&&Wc(o.truck,n,a)),(globalThis.document?.createElementNS||e.drawTrack)&&wf(e)}function yf(e){const t={};for(const{sheet:o,layer:s}of e.survey.meshes)if(Ce[o]&&o!=="l"){const n=t[o]??=new Set;for(const a of s)n.add(a)}return Object.fromEntries(Object.entries(t).map(([o,s])=>[o,[...s].sort((n,a)=>n-a)]))}function wf(e){const t=e.trackLayers=e.track.hills?yf(e):{},o=(a,i)=>t[a]?t[a].indexOf(i):i;e.climate.street&&hf(e);const s=ff(e);e.trackMaterials=s;const n=e.asphalt=new Map;for(const a of e.survey.meshes){const i=a.tier==="ground";let r;if(i&&a.sheet==="a"){const c=a.position,p=Math.floor(c[0]/256)+":"+Math.floor(c[2]/256);n.has(p)||n.set(p,{position:[],normal:[],uv:[],pave:[],index:[]});const d=vf(e,a,n.get(p),o);if(!d.length)continue;r=new a.index.constructor(d)}t[a.sheet]&&(a.layer=a.layer.map(c=>o(a.sheet,c)));const h=new st(xf(a,r),s.of(a.sheet,a.tier));h.name="Circunvalar • "+a.tier+" "+a.sheet;const f=a.tier==="glow",l=f||a.tier==="mark"||a.sheet==="pintura";h.castShadow=!l&&(a.tier==="near"||a.tier==="detail"),h.receiveShadow=!f&&a.tier!=="far",l&&(h.renderOrder=1),a.tier!=="detail"&&a.tier!=="mark"&&h.layers.enable(pt),e.put(h,gf[a.tier],a.tier!=="detail"&&a.tier!=="mark",a.tier==="near"?500:1/0,a.tier==="near")}Oc(e),Gc(e),pf(e),e.survey.meshes=null}function Mf(e,t,o){const s=Q(16777215,.95);for(const{position:n,normal:a,uv:i,pave:r,index:h}of e.asphalt?.values()??[]){if(!h.length)continue;const f=new $t,l=n.length/3,c=(d,u,m)=>f.setAttribute(d,new yt(u,m));c("position",n,3),c("normal",a,3),c("uv",i,2),c("pave",r,3),c("color",new Float32Array(l*3).map((d,u)=>[s.r,s.g,s.b][u%3]),3),c("bed",new Float32Array(l*3).map((d,u)=>[0,.43,9][u%3]),3),c("damage",new Float32Array(l*3),3),o&&c("grade",Array.from({length:l*2},(d,u)=>-a[3*(u>>1)+(u&1?2:0)]),2),f.setIndex(h),f.computeBoundingSphere();const p=new st(f,t);p.name="Road surface",p.receiveShadow=!0,e.put(p,2600,!0)}e.asphalt=null}function kf(e){const{walls:t,datum:o}=e.survey,{course:s,track:n}=e,a=1+e.survey.stageIndex,[i,r,h,f,l,c,p,d]=t,{route:u}=e.survey;for(let m=0;m<i.length;m++){if(d[m]&&d[m]!==a)continue;const g=l[m]/100+2e3-o,v=(c[m]-l[m])/100,x={x:i[m]/100,y:g,z:r[m]/100},w={x:h[m]/100,y:g,z:f[m]/100},y=p[m]===3;u.distance(x.x,x.z)>70||(y?s.post(x,Math.max(.04,w.x),v,"steel"):s.panel(x,w,v,0,0,["concrete","steel","stone"][p[m]]))}$c(e)}function zf(e,t,o,s){const{trees:n,route:a,datum:i,hills:r}=e.survey,[h,f,,l,c,p]=n;for(let d=0;d<h.length;d++){const u=h[d]*.1,m=f[d]*.1,g=l[d]*.05,v=p[d];if(a.distance(u,m)>(v>31?42:260)||r&&ki(r,u,m,e.ground(u,m)+g))continue;const x=v>31?-1:v%16>>2,w=v%4,y=o(),b=x===2,k=v>31?y<.5?14:7:b?w<2?0:w<3?1:2:x===3?11:[4,6,12,4][(w+x)%4],M=.6*s(u*.031,m*.037)+.4*o(),z=b?4873541:v>31?M>.6?7307320:5926963:M>.68?7437895:M>.5?5991741:M>.33?4808247:5465930;t({x:u,z:m},k,g,c[d]*.05*(.9+.2*o()),Q(z,.72+.56*o()))}}const Ss=6371624,Ot=8613972,Io=9453869,xo=7624266,Se=2703175,ue=5321765,je=6636846,Be=8478790,_s=3678489,ps=5856083,Vn=2565665,Ne=5058595,In=6906454,Sf=4678247,Vi=14802887,_f=[14012335,13356223,13942947,12175300,15261646,12437414];function Ho(e,t){const o=(i,r,h)=>new Z(t.x+t.cos*i-t.sin*h,t.y+r,t.z+t.sin*i+t.cos*h),s=(i,r,h,f,l,c,p)=>e.box(o(i,r,h),f,l,c,t.heading,p);function n(i,r,h,f,l){e.beam(o(...i),o(...r),h,f,l)}function a(i,r,h,f,l){e.face(o(...i),o(...r),o(...h),f?o(...f):null,l)}return{at:o,box:s,beam:n,face:a}}function Ii(e,t,o,s){const{face:n,beam:a,box:i}=t,{a:r,b:h,h:f,rise:l,hip:c}=e,p=o===Ot,d=r+(p?.71:.58),u=-h-.58,m=h+.62+s,g=d-c,v=f+l,x=s*.34,w=[-g,v,x],y=[g,v,x];for(const b of[u,m]){const k=[-d,f,b],M=[d,f,b];n(k,M,y,w,o),a(k,M,.17,p?.33:.15,p?Ot:ue),e.barn||(i(0,f+.025,b+Math.sign(b)*.109,2*d+.15,.086,.128,ps),i(0,f-.097,b-Math.sign(b)*.04,d*2,.056,.073,_s));const z=Math.floor(2*d/.64);for(let C=0;C<z;C++){const S=d*((C+.5)*2/z-1),_=b-Math.sign(b)*.14,P=.53;a([S,f-.11,_],[S,f-.11+P*l/Math.abs(b-x),_-Math.sign(b)*P],.086,.096,Ne)}}for(const b of[-1,1]){const k=[d*b,f,u],M=[d*b,f,m],z=[g*b,v,x];if(n(k,M,z,null,o),a(k,M,.155,.187,ue),a(k,z,p?.19:.126,.112,p?Ot:Ne),a(M,z,p?.19:.126,.112,p?Ot:Ne),c<1.04){const C=x+(e.seed-.5)*.8,S=d-c*.28;i(b*S,f+.74,C,.14,.95,.76,_s),i(b*(S+.08),f+.74,C,.045,.72,.54,1381652);for(const _ of[-.15,0,.15])i(b*(S+.11),f+.74,C+_,.035,.78,.056,Be)}}if(i(0,f-.044,(u+m)/2,d*2-.07,.09,m-u-.08,ue),i(0,v+.036,x,2*g+.23,p?.31:.138,p?.42:.204,p?Ot:o),p)for(let b=-Math.floor(g);b<=Math.floor(g);b++)a([b,v+.22,x+.06],[b,v-.55,x-.46],.054,.058,Be),a([b,v+.24,x-.06],[b,v-.53,x+.46],.054,.058,Be)}function Cf(e,t,o){const{box:s}=e;return function(a,i,r,h,f,l=!1){const c=a===0||a===2,p=a===2||a===-1?-1:1,d=(v,x,w,y,b,k,M)=>c?s(i+v,r+x,p*(t.b+w),y,b,k,M):s(p*(t.a+w),r+x,i+v,k,b,y,M),u=h*.5,m=f*.5;d(0,0,.046,h+.18,f+.174,.124,o),d(0,0,.117,h+.03,f+.044,.048,3156512),d(0,0,.143,h-.086,f-.09,.019,Se);const g=t.kind==="timber"?12561798:Vi;for(const v of[-1,1])d(0,v*m,.158,h+.12,.071,.074,g),d(v*u,0,.158,.068,f+.046,.074,g);if(d(0,.145*f,.157,h,.05,.058,g),d(0,0,.169,.054,f,.071,g),h>1.41)for(const v of[-1,1])d(v*u*.49,0,.151,.04,f,.044,g);if(d(0,-m-.079,.138,h+.32,.105,.311,12433056),d(0,m+.12,.108,h+.29,.091,.18,o),!!l)for(const v of[-1,1]){const x=v*(u+.136+h*.163);d(x,0,.069,h*.32,f+.112,.069,o);for(const w of[-m*.69,m*.69])d(x,w,.115,h*.31,.076,.034,4668717),d(x-v*h*.096,w,.143,.149,.04,.027,Vn)}}}function Pf(e,t,o,s,n){const{box:a,beam:i}=t,r=e.a+.06,h=e.b+s-.06,f=e.h-.076,l=e.kind==="glazed";a(0,n*.5-.225,e.b+s*.5,2*r,n+.45,s+.19,In),a(0,n+.028,e.b+s*.5,2*r+.11,.108,s+.19,Be),a(0,f-.113,h,2*r+.32,.202,.187,ue);for(const c of[-1,1]){const p=[.85,r*.57,r-.092];for(const g of p){const v=c*g;a(v,(f+n)*.5,h,.137,f-n,.134,o);for(const x of[.18,.29,f-n-.28])a(v,f-x,h,.212,.099,.206,o);if(!l)for(const x of[-1,1])Math.abs(v+x*.49)>r+.05||i([v,f-.714,h],[v+x*.552,f-.125,h],.085,.102,je)}const d=r-.86,u=c*(r+.85)*.5;a(u,n+.955,h,d,.092,.146,o),a(u,n+.16,h,d,.093,.127,ue);const m=Math.floor(d/.154);for(let g=0;g<m;g++){const v=c*(.85+d*(g+.5)/m);a(v,n+.557,h,.107,.743,.048,g%7?o:ue),l||a(v,n+.614,h+.014,.137,.157,.046,o)}if(a(r*c,n+.971,e.b+s/2,.132,.122,s,je),l){const g=f-n-1.08;a(u,n+1+g*.5,h-.089,d,g,.069,Se);const v=Math.ceil(d/.61);for(let x=1;x<v;x++)a(c*(.85+x*d/v),n+1+g*.5,h-.024,.053,g,.063,o);a(u,f-.63,h-.021,d,.058,.068,Vi),a(c*r,n+1+g*.5,e.b+s*.5,.073,g,s,Se)}}}function Df(e,t){const{box:o}=t,s=e.h+e.rise+.49,n=e.a*(e.seed>.47?-.47:.38),a=-.82;o(n,s-1.46,a,.6,2.92,.56,10585459),o(n,s-.16,a,.72,.146,.676,7879715),o(n,s+.011,a,.643,.19,.61,8472371),o(n,s+.153,a,.81,.091,.753,3944489),o(n,s+.219,a,.372,.099,.366,2432537),e.chimney=t.at(n,s+.24,a)}function Af(e,t){const{a:o,b:s,h:n,seed:a,kind:i}=e,{box:r,beam:h}=t,f=i==="timber"||i==="gallery"&&a<.52,l=f?ue:_f[Math.min(5,Math.floor(a*6))],c=f?a<.27?Ot:6249043:i==="dairy"||a<.38?Io:xo,p=i==="glazed"?Sf:f?Be:a>.6?4548181:a>.27?6566697:3690309,d=["glazed","gallery","timber"].includes(i)?1.37:0,u=.41+a*.29;if(r(0,u*.5-.54,0,2*o+.18,u+1.08,2*s+.18,In),r(0,(n+u)/2,0,2*o,n-u,2*s,l),r(0,u+.072,0,2*o+.13,.116,2*s+.13,f?_s:10128762),r(0,n-.16,0,2*o+.18,.135,2*s+.15,f?je:14275517),f)for(const g of[-1,1])for(const v of[-1,1])for(let x=u+.093,w=0;x<n;x+=.205,w++){const y=(w&1)===1;r(g*o,x,v*s,y?.33:.195,.19,y?.195:.34,w%3?je:Ne)}Ii(e,t,c,d),Df(e,t);const m=Cf(t,e,p);for(const g of[-1,1]){const v=i==="lime"||i==="glazed",x=u+(f?1.38:1.42),w=v?1.36:1.22,y=f?.96:v?1.57:1.23;if(m(0,g*o*.59,x,y,w,!d||i==="gallery"),m(2,g*o*.59,x,y*.91,w,!1),i!=="timber"&&i!=="dairy")for(const k of[-1,1])m(g,k*s*.437,x,y*.84,w,i==="lime");else m(g,0,x,y,w,!0);r(g*(o+.15),(n-.09)/2,s-.18,.098,n-.09,.106,ps),h([g*(o+.15),n-.37,s-.18],[g*(o+.15),n-.03,s+.56],.09,.092,ps),h([g*(o+.15),.198,s-.18],[g*(o+.15),.064,s+.16],.102,.1,ps)}if(r(0,u+1.079,s+.051,1.31,2.23,.126,p),r(0,u+1.038,s+.126,1.04,2.08,.109,Ss),r(0,u+1.582,s+.191,.768,.656,.049,Se),r(0,u+1.582,s+.224,.059,.663,.048,p),r(.364,u+.981,s+.244,.157,.042,.062,Vn),d)Pf(e,t,p,d,u);else{const g=u+2.32;h([-1.12,g+.33,s],[1.12,g+.33,s],.16,.124,ue),t.face([-1.21,g,s+.96],[1.21,g,s+.96],[1.21,g+.39,s],[-1.21,g+.39,s],c);for(const v of[-1,1])h([v*.92,g-.48,s],[v*.92,g,s+.88],.083,.095,Ne)}for(let g=0;g<3;g++){const v=u*(3-g)/3;r(0,(v-.18)*.5,s+d+.297*g+.192,1.63+g*.13,v+.18,.398,7696225)}}function Tf(e,t){const{a:o,b:s,h:n,kind:a}=e,{box:i,beam:r}=t,h=a==="loft",f=h||e.seed<.19,l=e.seed>.48?6570545:ue;i(0,-.52,0,2*o+.13,1.41,2*s+.13,In),i(0,n/2+.065,0,2*o,n-.13,2*s,l),Ii(e,t,f?Ot:e.seed>.64?5853257:xo,0);const c=h?.94:1.66,p=n-.32;i(0,p*.5+.115,s+.049,c*2+.24,p,.124,_s);for(const d of[-1,1]){const u=d*c*.5;i(u,p*.5+.119,s+.116,c-.036,p-.13,.094,Ss),r([d*.084,.31,s+.2],[d*(c-.12),p-.19,s+.2],.085,.117,Be);for(const m of[.44,p-.29])i(u,m,s+.199,c-.09,.129,.054,je),i(d*c*.81,m,s+.261,c*.43,.049,.048,Vn);i(d*(c+.102),n*.5,s+.104,.216,n,.231,ue);for(const m of[-s,-s*.52,0,s*.52,s])i(d*o,n*.5,m,.199,n,.219,je);if(r([d*(o+.085),.32,-s+.08],[d*(o+.085),n-.17,-.14],.11,.12,Ne),r([d*(o+.085),.32,s-.08],[d*(o+.085),n-.17,.14],.116,.13,Ne),!h){const m=(o+c)*.5;i(d*m,1.83,s+.069,1.16,.736,.094,je),i(d*m,1.83,s+.135,.98,.568,.064,1513493);for(const g of[-.24,0,.24])i(d*m+g,1.83,s+.198,.047,.571,.093,Be);a==="stable"&&(i(d*(o-1.1),1.25,s+.122,1.386,2.32,.142,Ss),i(d*(o-1.1),1.36,s+.231,1.44,.119,.119,Be),i(d*o,n*.5,s+.05,.24,n,.21,Ne))}}i(0,n-.17,s+.112,c*2+.54,.257,.244,je)}function Lf(e,t){const o=Ho(e.details,t);t.barn?Tf(t,o):Af(t,o)}function Ff(e,t,o,s,n,a){const{a:i,b:r,y:h,heading:f}=o,l=Ho(t,o),{box:c,face:p,beam:d}=l,u=7828322,m=15131082,g=15261646,v=4668203,x=a===Ot,w=x?.27:.14,y=3.08,b=y+(x?2.16:1.75),k=r+1.72,M=-r-.58,z=.47,C=i+.57;e.buildings.push({x:o.x,z:o.z,r:Math.hypot(i,r)+1.2}),e.course.box({...o,y:h-1.6},2*i,2*r,4.78,f,"concrete"),e.course.box({...l.at(0,0,r+.73),y:h-1.41},i*2+.18,1.53,1.91,f,"stone"),c(0,-.55,0,2*i+.13,1.96,2*r+.163,u),c(0,1.735,0,2*i,2.67,2*r,g),c(0,.52,0,2*i+.031,.203,2*r+.036,n),c(0,-.28,r+.7,2*i+.02,1.32,1.5,11117709),c(0,.39,r+.73,2*i+.23,.113,1.58,m);for(const _ of[M,k])if(p([-C,y,_],[C,y,_],[C,b,z],[-C,b,z],a),c(0,y-.048,_,2*C,w,.178,a),c(0,y-.158,_+.011,2*C+.06,.117,.136,n),x)for(let P=-C+.036;P<C;P+=.089){const A=.16+.096*s();c(P,y-.017,_+.088*Math.sign(_),.076,A,.031,Q(12625534,.33+.5*s()))}c(0,b,z,2*C+.13,.158,.246,a),c(i*.46,b-.17,-.37,.54,1.84,.46,g),c(i*.46,b+.72,-.37,.68,.138,.59,7946028),c(i*.46,b+.79,-.37,.46,.057,.36,v);for(const _ of[-1,1]){const P=_*i;p([P,y-.07,M+.4],[P,b,z],[P,y-.07,k-.32],null,g),c(P,y-.079,z,.13,.135,k-M-.65,n);for(const A of[M,k])d([_*C,y-.071,A],[_*C,b+.11,z],.15,.22,n),d([_*(C+.074),y-.094,A],[_*(C+.074),b+.084,z],.046,.043,m);for(let A=-1;A<=1;A++)c(P+_*.027,3.83,z+A*.21,.086,.36-Math.abs(A)*.08,.12,3421743);c(P+_*.042,1.71,0,.104,1.32,.97,n),c(P+_*.109,1.73,0,.062,1.13,.816,Se),c(P+_*.154,1.73,0,.027,1.17,.054,m),c(P+_*.154,1.952,0,.028,.052,.84,m),c(P+_*.143,1.041,0,.217,.078,1.13,m)}const S=r+1.315;for(let _=-3;_<=3;_++){const P=_*(i-.13)/3;c(P,1.69,S,.117,2.6,.137,n),c(P,.619,S,.175,.42,.189,m),c(P,2.665,S,.169,.38,.172,n);for(const A of[-1,1])Math.abs(_+A)<=3&&d([P,2.424,S],[P+A*.377,2.85,S],.09,.076,n);if(!(_===-1||_===0||_===3))for(let A=1;A<=7;A++){const D=P+A/8*(i-.13)/3;c(D,.797,S,.084,.631,.047,A%2?n:m),c(D,.856,S,.146,.114,.064,n)}}c(0,2.899,S,2*i+.11,.168,.143,n),c(0,2.921,S+.08,2*i+.09,.045,.044,m);for(const _ of[-1,1])c(_*(i-.13)*2/3,1.125,S,.6667*(i-.13),.082,.141,n);c(0,1.457,r+.043,1.152,2.07,.103,n),c(0,1.39,r+.109,.906,1.85,.074,4215890),c(0,1.875,r+.152,.718,.66,.042,Se);for(const _ of[-1,1])for(const P of[.41,.773]){const A=i*_*P,D=r+.068;c(A,1.698,D,1.171,1.397,.107,n),c(A,1.713,D+.069,1,1.211,.069,Se),c(A,1.713,D+.115,.062,1.27,.048,m),c(A,1.949,D+.109,1.08,.061,.049,m),c(A,1,D+.013,1.33,.092,.271,m)}for(let _=0;_<3;_++)c(0,.336-.14*_,S+.265+_*.274,1.72+.16*_,.2,.39,u)}function jf(e,t,o,s,n,a){const i=e.details;let r=null;for(let h=-s;h<=s;h++){const f=e.track.sample(t+2.18*h),l=X(f,6.27*o);if(l.y=e.ground(l.x,l.z),r&&h!==0&&h!==1){i.active=e.course.panel(r,l,1.04,52,1240,"wood"),i.box(r.clone().setY(r.y+.446),.125,1.37,.126,f.heading,6574137);for(const c of[.265,.758])i.beam(r.clone().setY(r.y+c),l.clone().setY(l.y+c),.073,.081,6310449);for(let c=0;c<13;c++){const p=r.clone().lerp(l,(c+.51)/13),d=.85+a()*.086;p.y+=d*.5+.055,i.box(p,.051,d,.128,f.heading,Q(n,.62+.49*a()))}i.active=null}r=l}}function Rf(e,t){const o=et(2918),s=[[74,1,16,5.25,2.58,3765653,Ot,6],[1742,-1,18,5.96,2.97,4682881,xo,8],[2698,1,20,5.62,2.74,4684146,Io,6],[2776,-1,14,5.49,2.47,2979488,Ot,8],[2814,-1,18,5.88,2.77,4747888,xo,7],[2853,1,14,5.45,2.53,2647958,Ot,6],[2904,-1,16,5.74,2.71,6322791,Io,7],[2955,1,17,5.21,2.49,3435922,Ot,7],[2998,1,14,5.65,2.76,5011841,xo,6],[3065,-1,18,5.9,2.69,3695002,Ot,9],[3155,1,16,6.17,2.94,6976096,Io,6]];for(const[n,a,i,r,h,f,l,c]of s){const p=e.track.sample(n),d=X(p,i*a),u=p.heading+a*Math.PI/2+.24*(o()-.5),{x:m,z:g}=d,v={x:m,z:g,a:r,b:h,heading:u,cos:Math.cos(u),sin:Math.sin(u)},{at:x}=Ho(t,{...v,y:0});let w=-1/0;for(const y of[-1,0,1])for(const b of[-1,0,1]){const k=x(y*r,0,b*h);w=Math.max(w,e.ground(k.x,k.z))}v.y=w-.147,Ff(e,t,v,o,f,l),jf(e,n,a,c,o()<.54?f:10126420,o)}}function Sn(e){return H(2306,2390,-e)*(1-H(2852,2967,-e))}function Uf(e,t,o,s){if(t>-2306||t<-2967||o.d>148)return!1;const n=o.lateral<0,a=H(n?62:9,n?148:41,o.d),i=(n?.843:.684)*Sn(t)*(1-a)*(s>3?1:.73);return .69*W(e*.031,t*.021)+.31*W(t*.105,e*.127)<i}const Bf=[[[2545,-62],[2576,-17],[2597,-9],[2638,-7.3],[2664,-8.6],[2676,-24],[2686,-55]],[[2699,36],[2707,12.6],[2734,8.7],[2784,6.6],[2805,9],[2825,32]],[[2757,-71],[2775,-32],[2782,-10],[2815,-7.4],[2856,-7.9],[2877,-11],[2892,-29],[2903,-63]],[[2911,-64],[2924,-23],[2947,-8.4],[2986,-7],[3003,-8.1],[3007,-17],[3031,-52]],[[3046,34],[3054,12],[3074,8.1],[3091,8.6],[3104,17.4],[3118,43]],[[3118,-35],[3128,-18],[3140,-10.7],[3151,-9],[3161,-10],[3178,-22]]];function Nf(e){const t=e.details,o=et(294714),s=[],n=()=>o()<.32?7630178:o()<.52?6577748:6116936;for(const a of Bf){let i=null;for(let r=1;r<a.length;r++){const h=([m,g])=>X(e.track.sample(m),g),f=h(a[r-1]),l=h(a[r]),c=Math.max(1,Math.round(f.distanceTo(l)/(2.64+.66*o()))),p=Math.atan2(l.x-f.x,f.z-l.z),d=n(),u=o()<.39;for(let m=r===1?0:1;m<=c;m++){const g=f.clone().lerp(l,m===c?1:(m+.14*(o()-.5))/c);g.x+=.22*(o()-.5),g.z+=.22*(o()-.5),g.y=e.ground(g.x,g.z);const v=1.03+o()*.21,x=g.clone();x.x+=(o()-.5)*.136,x.z+=(o()-.5)*.136,x.y+=v;const w=g.clone();if(w.y-=.22,t.active=i?e.course?.panel(i.q,g,v,22,596):e.course?.post(g,.078,v,"wood",10,358),t.beam(w,x,.128,.136,n()),i){const y=(M,z)=>M.q.clone().lerp(M.tip,z),b=(M,z)=>(M.x+=Math.cos(p)*z,M.z+=Math.sin(p)*z,M),k={q:g,tip:x};for(const M of[.36,.826]){const z=.082*(M>.6?1:-1),C=b(y(i,M),z),S=b(y(k,M),z);t.beam(C.lerp(S,-.028),S.lerp(C,-.04),.048,.119+o()*.037,d)}u&&(m===1||m===c)&&t.beam(b(y(i,.2),.059),b(y(k,.89),.059),.044,.092,d)}t.active=null,i={q:g,tip:x},s.push(g)}}}e.hamlet.rails={posts:s,clear(a,i,r){return i>-2220||i<-3040?!1:s.some(h=>(a-h.x)**2+(i-h.z)**2<r*r+3.46)}}}function Vf(e,t,o,s,n,a,i,r){const{pos:h,idx:f,col:l,uv:c}=e,p=h.length,d=Math.cos(a),u=Math.sin(a),m=24,g=o+s-.075,v=Q(i()<.59?16770733:16773316,1.08+.41*i());function x(y,b,k,M,z,C){h.push(t.x+d*y-u*k,g+b,t.z+u*y+d*k);const S=M*(.31+.69*Math.min(1,1+b/s+.028));l.push(v.r*S,v.g*S,v.b*S),c.push(z,C)}const w=[[-1,.012,.51],[-1,.42,.71],[-1,.83,.96],[-1,.968,.9],[-.94,1,1.06],[-.66,1,.97],[-.64,.985,.61],[-.615,1,1.02],[.615,1,.99],[.64,.985,.61],[.66,1,.98],[.94,1,1.08],[1,.968,.96],[1,.83,1.02],[1,.42,.81],[1,.012,.48]];for(let y=0;y<w.length;y++){const[b,k,M]=w[y];for(let z=0;z<=m;z++){const C=z%m*at/m,S=h.length/3,_=s*k*(1+.012*Math.sin(5*C+11*k)+.014*Math.cos(8*C+b)),P=Math.abs(b)===1,A=_*Math.cos(C),D=_*Math.sin(C),F=n*b+Math.sin(11*C+b*7)*.016;if(x(A,D,F,M*(.95+.13*i()),P?z/m*3:F/s,P?k*2:z/m*4),y&&z){const T=S-1-m;f.push(S-1,S,T-1,T-1,S,T)}}}for(let y=0;y<114;y++){const b=at*i(),k=Math.sin(b),M=Math.cos(b),z=h.length/3,C=(i()*2-1)*n,S=i(),_=i(),P=.032+i()*.099;x(s*M,s*k,C,.95,_,S),x((s+P*.59)*M+k*P,(s+P*.59)*k-M*P,C+i()*.06-.03,1.17,_+.012,S+.135),x(s*M,s*k,C+.021,.86,_+.02,S),f.push(z,z+1,z+2)}Ie(e,r,p,h.length)}function If(e,t){const o=et(83712),s=new Map,n=new gt({map:t,vertexColors:!0,bumpMap:t,bumpScale:.0026,side:ct});n.onBeforeCompile=r=>{ft(r,e),Dt(r,e,.31)};const a=e.bales=[];function i(r,h,f){const l=X(r,f*h,0,9*o()-4.5),{x:c,z:p}=l;if(e.nearest(c,p).d<6.55||e.control?.clear(c,p,1.5))return;const d=e.ground(c,p);if(d<e.waterLevel+2.6||Math.hypot(e.ground(c+1,p)-d,e.ground(c,p+1)-d)>.29||a.some(w=>(w.x-c)**2+(w.z-p)**2<12))return;const u=Math.floor(r.s/116);s.has(u)||s.set(u,{pos:[],idx:[],col:[],uv:[]});const m=.688+o()*.145,g=.594+.12*o(),v=1.84+.5*Math.sin(p*.014)+.27*o(),x=e.course?.box({x:c,y:d,z:p},m*2,g*2,m*1.94,v,"bale",163+64*o(),2730);a.push({x:c,y:d,z:p,radius:m,heading:v,id:x?.id}),Vf(s.get(u),l,d,m,g,v,o,x)}for(const[r,h,f]of[[85,498,-1],[162,789,1],[506,807,-1],[1340,1513,1],[2243,2413,-1],[2470,2720,1]])for(let l=r;l<=h;l+=17+o()*27){const c=e.track.sample(l);o()<.63&&i(c,f,7.86+7.13*o());for(let p=20+o()*18;p<138;p+=16+o()*25)o()>.16&&i(c,f,p)}for(const r of s.values()){const h=dt(r.pos,r.idx,r.col,r.uv),f=new st(h,n);f.name="Bundled straw",f.castShadow=f.receiveShadow=f.userData.obstacle=!0,f.layers.enable(pt),Ve(f,r),e.put(f,462,!1,205)}}const qf=[[61,-24,"gallery",-13,5],[77,-32,"loft",-66],[89,17,"dairy",17,-6],[84,34,"stable",-61],[127,26,"lime",-21,6],[111,37,"loft",12],[121,-19,"timber",18,-3],[176,-25,"church",16,0],[205,-42,"loft",-8],[188,19,"glazed",-11,-7],[210,22,"barn",12],[246,31,"gallery",29,-7],[251,17,"loft",-60],[258,-18,"lime",-7,-3],[276,-25,"barn",31],[318,-30,"stable",-13,2],[333,-44,"timber",-42],[358,63,"loft",-10],[548,-29,"barn",15,-9],[593,65,"loft",-12],[625,22,"timber",-16,-1],[648,29,"stable",22],[668,-18,"glazed",13,8],[692,-33,"barn",-52],[724,25,"dairy",28,8],[740,44,"gallery",-30],[775,-18,"lime",-17,-5],[791,-29,"loft",20],[860,48,"barn",-29],[993,-59,"loft",12],[1094,19,"stable",-22,-5],[1127,32,"timber",1,5],[1166,-27,"gallery",-8,3],[1186,-18,"loft",27],[1226,-19,"dairy",9,-5],[1248,-28,"stable",69],[1342,53,"loft",18],[1534,62,"barn",-7],[1592,26,"timber",23,6],[1616,24,"loft",41],[1672,-19,"gallery",-8,-4],[1690,-30,"barn",-58],[1711,22,"stable",-7,-7],[1723,36,"lime",-30],[1775,17,"glazed",9,1],[1793,24,"loft",64],[1819,-27,"timber",31,-2],[1806,-38,"barn",9],[1855,-20,"lime",-7,1],[1897,27,"dairy",19,7],[1915,40,"stable",-38],[1936,-28,"barn",-10,3],[1945,-44,"gallery",24],[2007,61,"loft",-26],[2100,-31,"timber",-28,8],[2168,56,"stable",-11],[2238,23,"glazed",22,4],[2240,38,"barn",-30],[2281,-17,"dairy",-8,-3],[2296,-33,"loft",11],[2316,26,"timber",-23,-9],[2334,19,"barn",47],[2373,18,"lime",9,3],[2362,37,"stable",-67],[2406,-19,"gallery",18,3],[2428,-27,"loft",-30],[2468,28,"barn",-3,0],[2483,41,"glazed",-53],[2590,-48,"loft",-8]],Ef={gallery:[5.58,3.04,3.34,4.27,1.8],glazed:[5.12,3.59,3.67,3.57,2.1],timber:[4.35,2.95,3.09,4.21,.86],lime:[4.94,3.56,3.7,3.43,2.85],dairy:[4.16,3.32,3.28,3.23,.33],stable:[7.42,3.49,3.15,4.49,2.55],barn:[4.9,3.27,3.39,4.52,.62],loft:[3.15,2.21,2.52,3.42,.24],church:[4.45,8.48,5.85,5.42,2.25]},Xs=(e,t)=>Math.floor(e/24)*16384+Math.floor(t/24),Wf=[];function qn(e,t){return{point:t.entry,heading:e.sample(t.gs).heading+t.side*Math.PI*.5}}function za(e,t){const o=t.x-e.x,s=t.z-e.z,n=Math.hypot(o,s);return{x:e.x,z:e.z,u:o/n,v:s/n,span:n}}function Ks(e,t,o){const s=t-e.x,n=o-e.z,a=Math.abs(s*e.cos+n*e.sin)-e.a,i=-s*e.sin+n*e.cos,r=Math.abs(i)-e.b;return{distance:Math.max(a,r),side:a,front:i}}function Sa(e,t,o){let s=1/0,n=4;for(const a of e.traces){const i=t-a.x,r=o-a.z,h=i*a.v-r*a.u,f=i*a.u+r*a.v,l=Math.max(0,-f,f-a.span),c=h*h+l*l;c>=s||(s=c,n=h)}return{d:Math.sqrt(s),side:n}}function Of(e,t){const o=new Map,s=e.width/2,n=qf.map(([f,l,c,p,d],u)=>{const m=e.sample(f),g=Math.sign(l),v=X(m,l),x=m.heading+g*Math.PI/2+p*Math.PI/180,w=Math.cos(x),y=Math.sin(x),b=c==="barn"||c==="stable"||c==="loft",k=W(u*13.47,6.53),M=c==="church"?0:k-.5,[z,C,S,_,P]=Ef[c].map((q,I)=>q+M*[.91,.54,.34,.68,0][I]),A=t(v.x,v.z),D=d!==void 0,F=f+(d||0),T=e.sample(F),R=c==="church"?4.12:2.79+.41*k,L=X(T,g*(s+R)),j=X(T,g*(s-.17)),B={x:v.x-y*(C+(b?.29:1.04)),z:v.z+w*(C+(b?.29:1.04))},U=D?[za(j,L),za(L,B)]:[],N={x:v.x,z:v.z,y:A,s:f,d:l,angle:p,heading:x,side:g,cos:w,sin:y,kind:c,barn:b,a:z,b:C,h:S,rise:_,hip:P,seed:k,entry:L,start:j,door:B,gs:F,setback:R,traces:U,present:D},V=Math.hypot(z,C)+9,G=D?j:v;for(let q=Math.min(v.x,G.x)-V;q<Math.max(v.x,G.x)+V+24;q+=24)for(let I=Math.min(v.z,G.z)-V;I<Math.max(v.z,G.z)+V+24;I+=24){const O=Xs(q,I);o.has(O)||o.set(O,[]),o.get(O).push(N)}return N}),a=(f,l)=>o.get(Xs(f,l))||Wf;for(const f of n){if(!f.present||f.barn||f.kind==="church"||f.seed<.56&&f.s!==625)continue;const l=qn(e,f).heading;for(const c of f.seed>.67?[1,-1]:[-1,1]){const p=4.78+.83*f.seed,d=3.24+.92*f.seed,u={x:f.entry.x+c*p*Math.cos(l)+d*Math.sin(l),z:f.entry.z+c*p*Math.sin(l)-d*Math.cos(l),heading:l+f.angle*.006};if(!r(u.x,u.z,1.34)){f.well=u;break}}}function i(f,l,c,p){const d=H(1.59,4.86,p.d-s);if(!d)return c;let u=0,m=0,g=0;for(const v of a(f,l)){const{distance:x}=Ks(v,f,l);if(x<=.57)return ot(c,v.y,d);if(x>=6.9)continue;const w=1-H(1.78,6.9,x),y=w/(x-.57)**2;u+=v.y*y,m+=y,g=Math.max(g,w)}return m?ot(c,u/m,d*g):c}function r(f,l,c=0){for(const p of a(f,l))if(p.well&&(f-p.well.x)**2+(l-p.well.z)**2<(1.14+c)**2||Ks(p,f,l).distance<1.6+c||p.present&&Sa(p,f,l).d<1.73+c)return!0;return!1}function h(f,l){let c=4,p=0,d=0,u=1;for(const m of a(f,l)){const{side:g,front:v,distance:x}=Ks(m,f,l);if(m.well){const z=Math.hypot(f-m.well.x,l-m.well.z);u=Math.min(u,.46+.54*H(.42,1.2,z)),d=Math.max(d,.62*(1-H(.97,2.52,z)))}u=Math.min(u,.44+.56*H(-.32,1.73,x));const w=v-m.b,y=Math.max(g,Math.abs(w-1.42)-1.96),b=(1-H(.22,2.65,y))*(m.barn?.91:.64);if(d=Math.max(d,b),!m.present)continue;const k=Sa(m,f,l),M=1-H(1.29,3.22,k.d);M<=p||(c=nt(k.side,-3.9,3.9),p=M)}return[c,p,d,u]}return{sites:n,clear:r,height:i,features:h,near:(f,l)=>o.has(Xs(f,l))}}const Gf=[6636846,8478790,6177843,6570545],_a=[5979693,6508861,5321765,6570545],$f=6249043,Zs=3483420,Qs=2565406,ao=(e,t)=>new Z(e.x,e.y+t,e.z),Ao=[-1,1];function Ca(e,t,o,s,n,a){const i=e.details,r=t.distanceTo(o);if(r<.35)return;const h=Math.atan2(o.z-t.z,o.x-t.x),f=(s()-.47)*.081,l=()=>a[Math.floor(s()*4)],c=n===1?1.26:n===2?1.02:1.04;i.active=e.course?.panel(t,o,c,n===1?52:32,n===1?1380:784);const p=ao(o,c+.16*s());p.x+=f,i.beam(ao(o,-.29),p,.148,.157,l());const d=n===2?[.29,.62,.97]:[.34,c-.144];for(const g of d)i.beam(ao(t,g+.07*s()),ao(o,g+.07*s()),.082+.034*s(),.116+.025*s(),l());if(n!==1){i.active=null;return}const u=Math.max(2,Math.round(r/.208)),m=r/u-.043;for(let g=0;g<u;g++){const v=(g+.5)/u,x=t.clone().lerp(o,v),w=.5*x.y+.5*e.ground(x.x,x.z),y=c+.063*s()+.071*Math.sin(v*3.14);x.x+=Math.sin(h)*.074,x.z-=Math.cos(h)*.074,x.y=w+y*.5-.041;const b=l();i.box(x,m,y,.061,h,b);const k=new Z(Math.cos(h)*m*.5,0,Math.sin(h)*m*.5),M=ao(x,y*.5);i.face(M.clone().sub(k),M.clone().add(k),ao(M,.078),null,b)}i.active=null}function Yf(e,t){if(!globalThis.document?.createElement)return;const o=me(1024,512,(h,f,l)=>{h.fillStyle="#153352",h.fillRect(0,0,f,l),h.lineWidth=2,h.strokeStyle=h.fillStyle="#dee5db",h.textAlign="center",h.font="bold 44px Georgia";for(let c=0;c<t.length;c++){const p=c%8*128,d=(c>>3)*64;h.strokeRect(p+6,d+5,116,54),h.fillText(String(12+c*3+c%5),p+64,d+46)}},!1),s=[],n=[],a=[];for(let h=0;h<t.length;h++){const f=s.length/3;for(const[l,c,p]of[[0,0,0],[1,0,1],[1,1,2],[0,1,3]]){const d=t[h][p];s.push(d.x,d.y,d.z),a.push((h%8+.016+l*.968)/8,1-((h>>3)+.97-c*.94)/8)}n.push(f,f+1,f+2,f,f+2,f+3)}const i=new gt({map:o,side:ct});i.onBeforeCompile=h=>ft(h,e,1.3);const r=new st(dt(s,n,null,a),i);r.receiveShadow=!0,e.put(r,125)}function Hf(e,t,o){const s=et(3662+t.s),n=e.details,{gs:a,side:i,kind:r}=t,h=r==="church"||r==="gallery"||r==="lime",f=h||t.seed>.33&&!t.barn,l=t.barn?0:t.seed<.49?-1:1,c=qn(e.track,t),p=c.point,d=c.heading,u=Math.cos(d),m=Math.sin(d),g=e.ground(p.x,p.z),v=(T,R,L=0)=>new Z(p.x+u*T-m*L,g+R,p.z+m*T+u*L),x=(T,R,L,j,B,U,N)=>n.box(v(T,R,L),j,B,U,d,N),w=(T,R,L,j,B)=>n.face(v(...T),v(...R),v(...L),v(...j),B),y=t.seed<.42?_a:Gf,b=()=>y[Math.floor(s()*4)],k=y[1],M=y[0],z=t.barn?1.91:1.73,C=1.36,S=r==="church"?3.76:h?3.11:f?2.54:1.64,_=h?1.77:t.barn?1.14:1.41;function P(T,R){if(e.course?.post(v(T,0),.143,R,"timber"),x(T,R*.5-.16,0,.24,R+.32,.246,M),x(T,.18,0,.268,.494,.268,Zs),x(T,R-.107,0,.318,.132,.308,k),x(T,R+.01,0,.369,.084,.368,M),!!f){for(const L of[.57,1.93])x(T,L,0,.264,.098,.264,k);for(let L=0;L<4;L++){const j=.77+L*.253,B=v(T,j-.117,.124),U=v(T+.077,j,.124),N=v(T,j+.117,.124),V=v(T-.077,j,.124),G=v(T,j,.147);n.face(B,U,G,null,k),n.face(U,N,G,null,M),n.face(N,V,G,null,k),n.face(V,B,G,null,Zs)}}}function A(T,R,L){const j=T-L*.5,B=T+L*.5;x(T,R,.003,L-.34,.163,.264,k),x(T,R+.166,.003,L+.11,.124,.297,M);for(const U of Ao)w([j,R+.064,U*.476],[B,R+.064,U*.476],[B,R+.483,0],[j,R+.483,0],$f),x(T,R+.038,U*.47,L+.026,.079,.084,Zs);x(T,R+.492,0,L+.187,.083,.086,k);for(const U of Ao){const N=T+U*(L*.5-.31);n.beam(v(N,R-.644),v(N-U*.555,R),.109,.112,M),x(N,R+.445,0,.105,.501,.116,k)}}function D(T,R,L,j,B){const U=Math.cos(L),N=Math.sin(L),V=(I,O,Y)=>v(T+R*(I*U+Y*N),O,Y*U-I*N),G=d-R*L;n.active=e.course?.panel(V(0,0,0),V(j,0,0),B,51,1270);for(const I of[.35,B-.132])n.box(V(j*.5,I,0),j,.124,.114,G,M),n.box(V(.22,I,.086),.48,.06,.062,G,Qs);const q=Math.floor(j/(t.barn?.284:.148));for(let I=0;I<q;I++){const O=(I+.5)/q,Y=B+.12*Math.sin(O*3.14)+.04*s();n.box(V(j*O,(Y+.112)/2,-.048),j/q-.036,Y-.112,.093,G,b())}n.beam(V(.04,.31,.06),V(j-.06,B-.14,.06),.068,.108,k),n.box(V(j-.14,.996,.092),.222,.063,.071,G,Qs),n.active=null}for(const T of Ao)P(T*z,h||T===l?S:1.67);const F=t.seed<.26||t.barn&&t.seed>.67;for(const T of Ao){const R=F?.87+s()*.65:s()*.024;D(T*(z-.134),-T,R,z-.158,_)}if(h&&A(0,S,z*2+.76),l){const T=Math.min(S,2.38);P(l*(z+C),T),f&&A(l*(z+C/2),T,C+.59),D(l*(z+C-.152),-l,t.seed>.83?.49:0,C-.31,_-.09);const R=l*(z+C);x(R,.98,.18,.375,.272,.211,t.seed<.36?4940888:8469033),x(R,1.13,.185,.411,.042,.239,3553077),x(R,1.047,.29,.269,.032,.019,Qs),o.push([v(R-.169,1.29,.14),v(R+.169,1.29,.14),v(R+.169,1.46,.14),v(R-.169,1.46,.14)])}for(const T of Ao){const R=-T*i,L=z+(T===l?C:0),j=v(T*L,0);let U=11.4+5.73*s()+(h?2:0);for(const Y of e.hamlet.sites){if(!Y.present||Y.side!==i)continue;const E=(Y.gs-a)*R;E>0&&(U=Math.min(U,E*.493))}const N=Math.max(1,Math.round((U-L)/2.58));let V=j;const G=t.barn?2:t.kind==="glazed"||h?1:0;for(let Y=1;Y<=N;Y++){const E=a+R*(L+(U-L)*Y/N),$=X(e.track.sample(E),i*(e.track.width*.5+t.setback+.09*(s()-.5)));$.y=e.ground($.x,$.z),Ca(e,V,$,s,G,y),V=$}const q=2.53+.22*s(),I=e.track.sample(a+U*R),O=e.track.width*.5+t.setback;for(let Y=1;Y<=2+Math.floor(t.seed*5.7);Y++){const E=X(I,i*(O+Y*q),0,-R*Y*.18);if(e.hamlet.clear(E.x,E.z,.6)||e.nearest(E.x,E.z).d<6.2)break;E.y=e.ground(E.x,E.z),Ca(e,V,E,s,2,_a),V=E}}}function Xf(e){const t=[];for(const o of e.hamlet.sites)o.present&&Hf(e,o,t);t.length&&Yf(e,t)}function En(e){const t=new DataView(e);let o=0;const s=[],n=()=>{const a=t.getUint16(o,!0);return o+=2,a};for(;o<e.byteLength;){const a=n(),i=n(),r=[n(),n(),n()],h=new Float32Array(a*3),f=new Float32Array(a*3),l=new Float32Array(a*3),c=new Float32Array(a*2);for(let d=0;d<a;d++){let u=0;for(let v=0;v<3;v++){h[d*3+v]=t.getInt16(o+2*v,!0)/32767;const x=t.getInt8(o+v+6)*r[v];f[d*3+v]=x,u+=x*x}const m=1/Math.sqrt(u||1),g=.17+.83*t.getUint8(o+9)/255;for(let v=0;v<3;v++)f[d*3+v]*=m,l[d*3+v]=g;o+=10,c[d*2]=n()/65535,c[d*2+1]=n()/65535}const p=new Uint16Array(e,o,i);o+=i*2,s.push({pos:h,norm:f,col:l,uv:c,idx:p,extent:r})}return s}let Js;async function Kf(){return Js||(Js=En(await We("/topography/stone.bin","Missing outcrops"))),Js}const Zf=[["/ground/rock_face_01_diff.webp","/ground/rock_face_01_nor_gl.webp"],["/ground/rock_face_02_diff.webp","/ground/rock_face_02_nor_gl.webp"],["/ground/boulder_01_diff.webp","/ground/boulder_01_nor_gl.webp"],["/ground/rock_moss_set_01_diff.webp","/ground/rock_moss_set_01_nor_gl.webp"],["/ground/mountainside_diff.webp","/ground/mountainside_nor_gl.webp"]];function wo(e,t){const[o,s]=Zf[t],n=e.texture(o),a=e.texture(s,!0);n.flipY=a.flipY=!1;const i=new Mt({map:n,normalMap:a,vertexColors:!0,normalScale:new mt(.87,.87),roughness:.98-.32*e.climate.wetness,envMapIntensity:.35,side:t<2||t===4?ct:gn});return i.onBeforeCompile=r=>{ft(r,e,.71),Dt(r,e,.81),r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float lum=dot(diffuseColor.rgb,vec3(.3,.55,.15));
      vec3 cool=vec3(.82,.92,1.02)*lum;
      float moss=smoothstep(.002,.047,diffuseColor.g-diffuseColor.b*1.14);
      diffuseColor.rgb=mix(cool,diffuseColor.rgb,.24+.53*moss);
      diffuseColor.rgb*=.87+clamp(lum*1.35,.03,.52);
    `)},i}function Xo({pos:e,norm:t,col:o,uv:s,idx:n}){const a=new $t;return a.setAttribute("position",new St(e,3)),a.setAttribute("normal",new St(t,3)),a.setAttribute("color",new St(o,3)),a.setAttribute("uv",new St(s,2)),a.setIndex(new St(n,1)),a.computeBoundingSphere(),a}function Qf(e,t){const o=new Uint16Array(e.length),s=new Set;let n=0;for(let a=0;a<e.length;a+=3){const i=t[e[a]],r=t[e[a+1]],h=t[e[a+2]],f=Math.min(i,r,h),l=Math.max(i,r,h),c=(f*65536+(i+r+h-f-l))*65536+l;i===r||r===h||i===h||s.has(c)||(s.add(c),o[n++]=e[a],o[n++]=e[a+1],o[n++]=e[a+2])}return o.subarray(0,n)}function Jf(e){const{pos:t}=e,o=new Map,s=new Set,n=[];for(let f=0;f<t.length;f+=3){const l=[t[f],t[f+1],t[f+2]].map(c=>Math.round(c*16384)).join(",");o.has(l)||o.set(l,o.size),n.push(o.get(l))}const a=e.idx=Qf(e.idx,n);function i(f,l){const c=Math.min(f,l)*65536+Math.max(f,l);s.has(c)?s.delete(c):s.add(c)}for(let f=0;f<a.length;f+=3){const l=n[a[f]],c=n[a[f+1]],p=n[a[f+2]];i(l,c),i(c,p),i(p,l)}const r=new Set;for(const f of s)r.add(Math.floor(f/65536)),r.add(f%65536);const h=n.flatMap((f,l)=>r.has(f)?[l*3]:[]);return n.map((f,l)=>{if(r.has(f))return 1;const c=t[l*3],p=t[l*3+1],d=t[l*3+2];let u=.435**2;for(const m of h)u=Math.min(u,(c-t[m])**2+(p-t[m+1])**2+(d-t[m+2])**2);return 1-H(.011,.435,Math.sqrt(u))})}function th(e){const{track:t,stones:o,ground:s}=e,n=et(88245),a=t.width*.5,i=[o[0],o[1],o[9]].map(l=>({...l})),r=i.map(Jf),h=[0,1,4].map(l=>wo(e,l)),f=new Map;for(let l=-29;l<t.length+48;l+=2.9+n()*5.6){const c=e.forest?n()<.52?-1:1:-Eo(l),p=W(l*.014,3);if(!(p<.21))for(let d=0;d<(e.forest?2:3);d++){if(n()>[.91,.73,.45][d]*nt(p+.38))continue;const u=a+[4.74,11.3,25.9][d]+n()*[2.62,7.3,24][d],m=X(t.sample(l),u*c);if(e.cascade?.clear(m.x,m.z,[4,7,14][d])||e.forest&&(e.plots?.clear(m.x,m.z,4)||e.creek?.clear(m.x,m.z)))continue;const g=e.nearest(m.x,m.z),v=g.d-a-1.6;if(v<1.6)continue;const x=d?3:1.6,w=(s(m.x+x,m.z)-s(m.x-x,m.z))/(2*x),y=(s(m.x,m.z+x)-s(m.x,m.z-x))/(2*x),b=Math.hypot(w,y);if(b<(e.forest?.35:.52))continue;const k=w/b,M=y/b,z=Math.min(v*1.12,[5.8,11,19][d])*(.66+.48*n()),C=.81+n()*.31,S=n(),_=S<.33?0:S<.62?1:2,P=Math.floor(l/71)*i.length+_;f.has(P)||f.set(P,{pos:[],col:[],uv:[],idx:[],type:_});const A=f.get(P),D=A.pos.length/3,F=i[_],T=(n()-.5)*.53,R=.62+.42*n(),L=Math.abs(k*g.dx+M*g.dz)/(g.d||1),j=Math.min(z,v*.885)*(e.forest?.73:1);if(e.control?.clear(m.x,m.z,j+1.15))continue;const B=1/Math.sqrt(1+b*b),U=b*B,N=j*(1.17*B+.5*U);if(Math.sqrt(Math.max(0,1-L**2))*j+N>v+.73)continue;const V=F.extent[1]/F.extent[0],G=F.extent[2]/F.extent[0],q=[.505,.37,.14][_],I=Math.sqrt(1-q*q),O=[.065,.016,-.16][_],Y=s(m.x,m.z),E=Math.cos(T),$=Math.sin(T),J=e.alpine&&W(m.x*13,m.z*17)>.5,tt=e.alpine?.74+W(m.x*.62,m.z*.76)*.62:1,K=e.alpine?.44+W(m.x*.327,m.z*.553)*.86:1,rt=e.alpine?(W(m.z*2.7,m.x*4.8)-.5)*.6:0;for(let it=0;it<F.pos.length;it+=3){const wt=F.pos[it],ht=F.pos[it+1],Lt=F.pos[it+2],kt=(ht*V*I-Lt*G*q)*C*tt,Et=r[_][it/3],xt=1-Math.abs(wt-rt),se=j*((Lt*G*I+ht*V*q+O)*(K+xt*rt)-.17*Et),Bt=j*(kt*E+wt*$),xe=j*(wt*E-kt*$)*(J?-1:1),bt=Bt*B-se*U,Nt=m.x-M*xe+k*bt,Rt=m.z+k*xe+M*bt,So=s(Nt,Rt),dr=.82*(Y+Bt*U+se*B-So)+.18*se*Math.min(1.8,1/B),$n=So+dr*(1-Et)-Et*j*.062-.05;A.pos.push(Nt,$n,Rt);const eo=F.col[it]*R*(.81+.19*ht)*(.97-.44*Et)*(.61+.39*H(0,.33,$n-So));if(e.forest){const Bs=nt((W(Nt*.63+Lt*.87,Rt*.61)-.24)*2.3);A.col.push(eo*(.63-.15*Bs),eo*(.66+.11*Bs),eo*(.58-.36*Bs))}else A.col.push(eo*.98,eo,eo*1.09)}if(A.uv.push(...F.uv),J)for(let it=0;it<F.idx.length;it+=3)A.idx.push(D+F.idx[it],D+F.idx[it+2],D+F.idx[it+1]);else for(const it of F.idx)A.idx.push(D+it)}}for(const l of f.values()){const c=new st(dt(l.pos,l.idx,l.col,l.uv),h[l.type]);c.castShadow=c.receiveShadow=!0,c.layers.enable(pt),c.name="Rock face",e.course?.stone.addMesh(c.geometry),e.put(c,324,!1,98)}}function eh(e){const{track:t,alpine:o,forest:s,stones:n}=e;if(e.andes)return;(o||s)&&th(e);const a=et(3571),i=t.width*.5,r=o?[2,3,7]:[3,4,5,6,7,8],h=wo(e,3),f=r.map(l=>new ee(e,Xo(n[l]),l===2?wo(e,2):h,l===2?230:103,l===2?95:59,l===2));for(let l=-22;l<t.length+18;l+=.44+a()*(o?1.67:2.2)){const c=t.sample(l),p=o?(a()<.8?-1:1)*Eo(l):a()<.5?-1:1,d=W(l*.051,p*27);if(a()>(.22+d)*(o?1:s?.92:.43))continue;const u=o&&a()<.25,m=i+1.26+(u?1.58+a()*8.1:a()**1.56*5.7);if(t.gallery&&l>t.gallery[0]-2&&l<t.gallery[1]+2&&m<7.3)continue;const g=u?.63+a()**1.7*2.7:(.058+a()**2*.56)*(s?1.31:1),v=X(c,p*m),x=u?e.nearest(v.x,v.z).d:m,w=Math.min(g,(x-i-.91)*.54);if(w<.06)continue;const y=w*(.37+a()*.45),b=e.ground(v.x,v.z),k=Q(o?14738914:12239242,.64+a()*.64),M=u?0:Math.floor(a()*(r.length-(o?1:0)))+(o?1:0),z=a()*.54-.27,C=a()*at,S=a()*.72-.36,_=w*(.73+.56*a()),P=Math.max(.31,w*.57),A=Math.hypot(e.ground(v.x+P,v.z)-b,e.ground(v.x,v.z+P)-b)/P;if(A>1.17)continue;const D=H(.19,1.24,A);if(!f[M].add(v.x,b-(.09+.45*D)*y,v.z,z,C,S,w,y,_,k.multiplyScalar(1-.24*D))||!e.course||y<.078)continue;const T=b-(.09+.45*D)*y,R=T+y-b;e.course.stone.addStone(v.x,T,v.z,w,y,_,C),R>.399&&e.course.post({x:v.x,y:b-.12,z:v.z},.73*Math.min(w,_),.12+R,"rock")}for(const l of f)l.finish()}function oh(e){const t=[],o=[],s=[],n=[],a=et(1276);for(const p of e.hamlet.sites)if(!(!p.chimney||p.seed<.61))for(let d=0;d<32;d++){const u=t.length/3,m=(d+.5*a())/32,g=a(),v=.73+.54*a();for(const[x,w]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(...p.chimney),o.push(x,w),s.push(m,g,v);n.push(u,u+1,u+2,u,u+2,u+3)}if(!t.length)return;const i=dt(t,n,null,o);i.setAttribute("parcel",new yt(s,3)),i.boundingSphere.radius+=28;const r=128,h=new Uint8Array(r*r);for(let p=0;p<r;p++)for(let d=0;d<r;d++)h[p+d*r]=Math.round(255*(.56*W(p/16,d/16,7)+.33*W(p/8,d/8,15)+.11*W(p/4,d/4,31)));const f=new Gt(h,r,r,Go);f.wrapS=f.wrapT=Xt,f.magFilter=_t,f.minFilter=oe,f.generateMipmaps=!0,f.needsUpdate=!0;const l=new At({uniforms:{billows:{value:f},wind:{value:e.climate.wind},clock:e.lampUniforms.rainClock},depthWrite:!1,transparent:!0,vertexShader:`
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
    `}),c=new st(i,l);c.renderOrder=2,c.name="Hearths",e.group.add(c)}let tn;async function sh(){return tn||(tn=En(await We("/topography/yard.bin","Missing courtyard objects"))),tn}function qi(e,t,o){const s=e.ground(t.x,t.z);return Ho(e.details,{x:t.x,z:t.z,y:s,heading:o,cos:Math.cos(o),sin:Math.sin(o)})}function nh(e,t,o){const s=qi(e,t,t.heading),{box:n,face:a,beam:i,at:r}=s,h=5979693,f=8478790,l=2696737;e.course?.box(r(0,-.55,0),1.46,1.21,1.45,t.heading,"stone"),n(0,.08,0,1.24,1.25,1.21,6906454),n(0,.73,0,1.16,.11,1.12,2367772);for(const c of[-1,1]){n(0,.796,c*.538,1.445,.164,.292,f),n(c*.578,.796,0,.293,.165,.79,f),n(c*.735,1.217,0,.143,2.81,.173,h),n(c*.735,1.667,0,.18,.262,.241,l),n(c*.735,2.301,0,.135,.142,1.431,f);for(const p of[-1,1])i([c*.735,1.947,0],[c*.735,2.32,p*.474],.078,.075,h),i([c*.735,2.81,0],[c*.735,2.21,p*.812],.112,.103,h);a([-1.07,2.203,c*.894],[1.07,2.203,c*.894],[1.07,2.88,0],[-1.07,2.88,0],5853257),n(0,2.16,c*.882,2.143,.106,.08,h)}n(0,2.87,0,2.198,.115,.149,f),n(0,1.66,0,1.92,.133,.137,f),n(.946,1.53,0,.064,.34,.052,l),n(1.054,1.389,0,.267,.059,.058,f);for(let c=0;c<7;c++)n(.148-c*.03,1.66,0,.025,.165,.165,10783582);i([-.042,1.66,.08],[-.045,.76,.08],.021,.021,11638895),o(1,r(-.32,.865,.49),t.heading+.23,.92,1.16)}function ah(e){e.lampUniforms&&oh(e);const t=[];if(e.yards){const n=e.texture("/ground/courtyard.webp");n.flipY=!1;const a=new gt({map:n,side:ct,alphaTest:.32,vertexColors:!0,alphaToCoverage:!0});a.name="Courtyard objects",a.onBeforeCompile=r=>ft(r,e,1.24);const i={...e,hamlet:null};for(const r of e.yards)t.push(new ee(i,Xo(r),a,94,83,!0))}function o(n,a,i,r,h=1){const f=e.yards?.[n];if(!f)return;const[l,c,p]=f.extent.map(d=>d*r/2e3);t[n].add(a.x,a.y+c,a.z,0,-i,0,l,c,p,Q(16775663,h))}function s(n,a=.026){return n.y=e.ground(n.x,n.z)-a,n}for(const n of e.hamlet.sites){if(n.well&&nh(e,n.well,o),!t.length)continue;const a=et(n.s*341),{at:i}=Ho(e.details,n),r=n.seed>.51?-1:1;if(n.barn){if(n.seed<.69){const c=n.kind==="stable"?n.a*.53:n.a-.82;o(2,s(i(r*c,0,n.b+.68)),a()*at,.96+.17*a(),1.42),a()>.65&&o(2,s(i(r*c,0,n.b+1.55)),a()*at,.922,1.14)}(n.kind==="stable"||n.seed>.49)&&o(0,s(i(-r*(n.a+1.16),0,n.b-.78),.056),n.heading+.36*a(),.91+.18*a(),1.67);continue}if(!n.present)continue;const h=qn(e.track,n),f=qi(e,h.point,h.heading),l=n.kind==="church"?9:n.seed<.54?0:4;for(let c=0;c<l;c++){const d=(c%2?1:-1)*(3.74+Math.floor(c*.5)*.51+.067*a()),u=s(f.at(d,0,.37+.091*a()));e.nearest(u.x,u.z).d>4.78&&o(4,u,at*a(),2.13+.65*a(),1.52+.71*a())}if(n.kind!=="church"){if(n.kind==="gallery"||n.kind==="glazed"||n.seed<.27){const c=n.kind!=="dairy"&&n.kind!=="lime";for(const p of[-1,1]){const d=s(i(p*1.52,0,n.b+(c?1.86:.693)),.022),u=1.46+.47*a();o(3,d,a()*at,u,1.25),d.y+=.179*u,o(4,d,a()*at,1.58*u,2.4)}}a()<.67&&o(1,s(i(n.a+.49,0,n.b+.356)),a()*at,1.02,1.34)}}for(const n of t)n.finish()}const _n=[14012335,13356223,13942947,12175300,15261646,12437414],Cn=[9323823,7682864,8802618,6249043,8209969];class Pn extends js{constructor(t){super(t),this.finishes=new Map;const o=(n,a,i,r,h=null)=>{const f=n==="pane"?new Mt({vertexColors:!0,side:ct,roughness:.146,metalness:.37,envMapIntensity:.81}):new gt({vertexColors:!0,side:ct,map:r,normalMap:h,normalScale:new mt(.77,.77)});f.name=n,f.onBeforeCompile=l=>{ft(l,t,.71),Dt(l,t,.26),t.forest||(l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
          outgoingLight+=diffuseColor.rgb*vec3(.078,.088,.103);
          #include <opaque_fragment>
        `))};for(const[l,c]of i)this.finishes.set(l,{type:n,scale:a,mat:f,tint:c})};t.forest||(o("plaster",3.1,_n.map(n=>[n,Q(n,1.96)]),t.texture("/ground/white_plaster_02_diff.webp")),o("thatch",2.45,[[Ot,Q(16772545,1.77)]],t.texture("/ground/thatch_roof_angled_diff.webp"),t.texture("/ground/thatch_roof_angled_nor_gl.webp",!0)),o("gate",1.98,[[Ss,Q(15454898,1.38)]],t.texture("/ground/wooden_gate_diff.webp"),t.texture("/ground/wooden_gate_nor_gl.webp",!0)),o("ceramic",3.09,[[Io,Q(16180955,1.1)]],t.texture("/ground/clay_roof_tiles_03_diff.webp"),t.texture("/ground/clay_roof_tiles_03_nor_gl.webp",!0)),o("tile-old",2.47,[[xo,Q(16767939,1.56)]],t.texture("/ground/roof_tiles_14_diff.webp")),o("pane",2,[[Se,Q(Se,.59)]],null)),o("stone",3.05,[6906454,7696225,10585459].map(n=>[n,Q(14998988)]),t.texture("/ground/old_stone_wall_diff.webp")),o("tile",2.45,Cn.map((n,a)=>[n,Q([16773598,13942712,15848372,15192776,16047820][a])]),t.texture("/ground/clay_roof_tiles_diff.webp"),t.texture("/ground/clay_roof_tiles_nor_gl.webp",!0)),o("shingle",2.5,[[5853257,Q(16244414)],[3683120,Q(13220781)],[6249043,Q(16445152)]],t.texture("/ground/roof_slates_02_diff.webp")),o("wood",1.85,[6570545,5321765,6636846,8478790,5979693,6177843,4402468,5912873,6508861,4548181,6566697,7630178,6577748,6116936].map(n=>[n,Q(n,5.9).lerp(Q(15194310),.42)]),t.texture("/ground/weathered_brown_planks_diff.webp"),t.texture("/ground/weathered_brown_planks_nor_gl.webp",!0))}face(t,o,s,n,a){const i=this.finishes.get(a);if(!i)return this.w.details.face(t,o,s,n,a,this.active);const r=i.type+":"+Math.floor(t.x/360)+":"+Math.floor(t.z/360);this.buckets.has(r)||this.buckets.set(r,{pos:[],col:[],idx:[],uv:[],mat:i.mat});const h=this.buckets.get(r),{pos:f,col:l,idx:c,uv:p}=h,d=f.length,u=o.clone().sub(t).cross(s.clone().sub(t)).normalize(),m=new Z(u.z,0,-u.x).normalize();m.lengthSq()||m.set(1,0,0);const g=u.cross(m);g.y<0&&g.negate();const v=Math.sin(t.z*.58+t.x*.7),x=(y,b)=>{const k=y.clone().sub(t),M=b*(.93+.07*v);f.push(y.x,y.y,y.z),p.push(k.dot(m)/i.scale+v,k.dot(g)/i.scale),l.push(i.tint.r*M,i.tint.g*M,i.tint.b*M)};let w=f.length/3;if(n&&o.y-t.y>2.5&&(i.type==="plaster"||i.type==="wood"))for(const[y,b]of[[0,.5],[.13,1],[.8,1],[.94,.72],[1,.36]])x(t.clone().lerp(o,y),b),x(n.clone().lerp(s,y),b),y<1&&c.push(w,w+2,w+3,w,w+3,w+1),w+=2;else{const y=i.type==="wood"||i.type==="stone"?.61:.91;x(t,y),x(o,o.y>t.y?1:y),x(s,1),c.push(w,w+1,w+2),n&&(x(n,n.y>t.y?1:y),c.push(w,w+2,w+3))}this.active&&Ie(h,this.active,d,f.length)}finish(){for(const t of this.buckets.values()){const o=new st(dt(t.pos,t.idx,t.col,t.uv),t.mat);Ve(o,t),o.layers.enable(pt),o.name="Building • "+t.mat.name,o.castShadow=o.receiveShadow=!0,this.w.put(o,this.w.forest?this.w.range:955)}this.buckets.clear()}}function Ei(e,t,o){const s=e.details,n=Math.cos(o),a=Math.sin(o),i=(f,l,c)=>new Z(t.x+n*f-a*c,t.y+l,t.z+a*f+n*c),r=(f,l,c,p,d,u,m)=>s.box(i(f,l,c),p,d,u,o,m);function h(f,l,c,p,d,u=0){const m=l*.5,g=c*.5,v=i(0,f+p,-g+u),x=i(0,f+p,g-u);for(const w of[-1,1]){const y=i(w*m,f,g),b=i(w*m,f,-g);s.face(y,b,v,x,d),s.beam(y,b,.16,.17,3679257),s.beam(y,x,.15,.13,4861217),s.beam(b,v,.15,.13,4861217),s.face(i(-m,f,w*g),i(m,f,w*g),w>0?x:v,null,u===0?5912873:d)}s.beam(v,x,.15,.16,d)}return{at:i,box:r,roof:h}}function ih(e,t,o){const s=e.rand,{box:n,roof:a,at:i}=Ei(e,t,t.heading),r=o?6570545:e.forest?8478790:_n[Math.floor(s()*_n.length)],h=o?5853257:e.forest?3683120:Cn[Math.floor(s()*Cn.length)],f=3.1+s()*1.4,l=3.24+s()*2.2,c=(o?3.7:3.26)+s()*.8;if(e.course?.box(i(0,-2.48,0),2*f+.13,2*l+.13,c+2.48,t.heading,"timber"),n(0,-.96,0,2*f+.13,3.04,2*l+.13,6906454),n(0,c/2+.24,0,2*f,c-.48,2*l,r),a(c,2*f+1.22,2*l+1.34,f*(.76+s()*.32),h,o?.28:s()>.4?.08:2.41),o){for(let v=0;v<2;v++){const x=v?1:-1;n(x*.97,1.79,l+.055,1.89,2.88,.124,5321765),e.details.beam(i(x*.12,.58,l+.14),i(x*1.76,3.1,l+.14),.106,.094,8411707)}for(const v of[-1,1]){n(v*2.02,1.8,l+.085,.19,3.38,.22,4402468);for(const x of[.78,2.95])n(v*1.61,x,l+.19,.68,.069,.032,2631200);for(const x of[-l,-l*.45,0,l*.45,l])n(v*f,c*.5,x,.21,c,.18,5321765)}n(0,3.42,l+.08,4.52,.25,.23,4402468);return}n(-f*.57,c+1.43,-l*.48,.6,3.85,.56,10585459),n(-f*.57,c+3.36,-l*.48,.74,.18,.68,6568226),n(0,1.51,l+.06,1.17,2.15,.16,4402468),n(0,1.98,l+.16,.77,.66,.05,4149588);const p=s()>.45?4548181:6566697,d=e.forest||f>3.64,u=d?f+.41:1.04,m=d?1.79:1.05,g=e.details;g.face(i(-u,2.8,l+m),i(u,2.8,l+m),i(u,3.24,l-.02),i(-u,3.24,l-.02),h),n(0,2.76,l+m,u*2+.04,.155,.135,5321765),n(0,2.78,l+m+.082,u*2+.1,.079,.065,3619897),d&&n(0,.01,l+.78,2*f+.11,.72,1.57,6906454),n(0,c-.19,0,2*f+.12,.11,2*l+.1,14604231),n(0,.61,0,2*f+.15,.125,2*l+.16,10195325);for(const v of[-1,1]){const x=v*(u-.36);if(g.beam(i(x,3.17,l),i(x,2.71,l+m),.102,.1,5321765),d){for(const y of[x,v*.94])n(y,1.55,l+m-.32,.145,2.46,.145,6636846),n(y,2.57,l+m-.32,.23,.165,.22,6636846);n((x+v*.94)/2,1.17,l+m-.32,Math.abs(x)-.94,.118,.145,5321765);for(let y=1;y<11;y++)n(v*(.94+(Math.abs(x)-.94)*y/11),.75,l+m-.32,.107,.82,.057,6636846)}else g.beam(i(x,2.29,l),i(x,2.83,l+m*.8),.095,.095,5321765);const w=v*f*.63;n(w,1.99,l+.05,1.43,1.56,.12,14802120),n(w,1.99,l+.13,1.26,1.39,.06,3229259),n(w,1.99,l+.18,.088,1.42,.041,15327698),n(w,2.22,l+.18,1.28,.074,.04,15327698),n(w,1.18,l+.13,1.68,.125,.31,13287851),n(w,2.83,l+.1,1.6,.09,.21,14802120);for(const y of[-1,1]){n(w+.98*y,2,l+.072,.49,1.55,.09,p);for(const b of[1.43,2.51])n(w+.98*y,b,l+.136,.48,.074,.04,3879977)}n(v*(f+.11),c/2,l-.18,.096,c,.096,5526608),n(v*(f+.62),c,l*.015,.118,.125,2*l+1.36,4473921);for(let y=-1;y<2;y++)n(v*(f+.06),2,y*l*.62,.13,1.49,1.27,14604231),n(v*(f+.14),2,y*l*.62,.068,1.28,1.13,2965313),n(v*(f+.18),2,y*l*.62,.045,1.31,.087,14209206),n(v*(f+.18),2.22,y*l*.62,.045,.066,1.14,14209206),n(v*(f+.14),1.22,y*l*.62,.3,.11,1.46,11182477)}n(0,.35,l+.47,1.8,.24,.92,9734008),n(0,.18,l+(d?1.72:.8),2,.19,.99,9405047)}function rh(e,t){const{box:o,roof:s,at:n}=Ei(e,t,t.heading),a=e.details,i=5979693,r=3683120;o(0,-.78,0,8.52,3.54,16.3,7696225),o(0,3.45,0,8.24,5.25,16,i);for(let f=0;f<8;f++)o(0,1.1+f*.59,0,8.36,.1,16.09,4139552);s(5.85,10.8,18,5.42,r,2.25);for(const f of[-1,1])for(let l=0;l<5;l++){const c=f*4.29,p=-6.38+l*3;o(c,3.56,p,.11,2.28,1.16,11241316),o(c+f*.09,3.56,p,.12,2.06,1,2238244),o(c+f*.16,3.56,p,.064,2.08,.08,11572329),o(c+f*.16,3.94,p,.064,.08,1.02,11572329)}o(0,6.17,6.2,4.4,11.9,4.4,6177843),o(0,12.25,6.2,5.74,.3,5.74,3547420),o(0,12.02,6.2,5.21,.17,5.21,6636846),o(0,13.07,6.2,4.95,.11,4.95,8478790),o(0,14.48,6.2,5.51,.22,5.51,6636846),o(0,2.52,8.48,2.17,3.32,.19,4402468),o(0,4.39,8.55,2.74,.23,.27,8478790);for(const f of[-1,1]){o(f*1.17,2.52,8.55,.19,3.61,.27,8478790);for(let l=-6;l<=6;l++)o(f*2.39,12.74,6.2+l*.36,.08,.72,.08,6636846),o(l*.36,12.74,6.2+f*2.39,.08,.72,.08,6636846)}o(0,13.43,6.2,4.1,2.18,4.13,2236184);for(let f=-1;f<=1;f++)for(let l=-1;l<=1;l++)o(2.28*f,13.46,6.2+l*2.28,.19,2.31,.19,10846810);const h=(f,l,c,p,d)=>{const u=n(f,l+d,c);for(let m=0;m<8;m++){const g=m*at/8,v=g+at/8;a.face(n(f+Math.cos(g)*p,l,c+Math.sin(g)*p),n(f+Math.cos(v)*p,l,c+Math.sin(v)*p),u,null,r)}};h(0,14.55,6.2,4.66,2.22),h(0,15.2,6.2,2.47,11.8);for(const f of[-1,1])for(const l of[-1,1])h(f*2.17,15.04,6.2+l*2.17,.73,3.38);o(0,27.42,6.2,.13,1.83,.13,12560501),o(0,27.78,6.2,1.34,.13,.13,12560501)}function ch(e,t,o,s){const n=e.details,a=e.track,i=s*(a.width/2+2.85);let r;for(let h=t;h<=o;h+=2.92){const f=a.sample(h),l=X(f,i);l.y=e.ground(l.x,l.z);const c=1.04+e.rand()*.23;if(n.active=r?e.course?.panel(r,l,c):e.course?.post(l,.083,c,"wood",12,330),n.box([l.x,l.y+.46,l.z],.146,c+.28,.143,f.heading,6636846),r){if(o-t<20&&Math.sin(t*.351)>-.45)for(let p=1;p<13;p++){const d=r.clone().lerp(l,p/13);d.y+=.46,d.x-=s*Math.cos(f.heading)*.075,d.z-=s*Math.sin(f.heading)*.075,n.box(d,.059,1.11+.046*Math.sin(h+p*23),.156,f.heading,6636846)}for(const p of[.45,.9]){const d=new Z(0,p,0);n.beam(r.clone().add(d),l.clone().add(d),.066,.136,8478790)}}n.active=null,r=l}}function ms(e,t,o,s){const n=e.details;let a;for(let i=t;i<o;i+=38){if(e.hamlet)for(let c=0;c<5;c++){const p=X(e.track.sample(i),s*7.04);if(!e.hamlet.clear(p.x,p.z,1.25))break;i+=1.75}const r=e.track.sample(i),h=X(r,s*7.04);h.y=e.ground(h.x,h.z);const f=7.1+e.rand()*.4;e.course?.post(h,.132,f,"timber"),n.box([h.x,h.y+f*.5-.3,h.z],.225,f+.74,.212,r.heading,6508861),n.box([h.x,h.y+f-.48,h.z],2.42,.15,.14,r.heading,5654847);const l=[];for(const c of[-1,0,1]){const p=X({...r,...h,bank:0},c,f-(c?.28:0));if(n.box(p,.175,.28,.138,r.heading,6651255),l.push(p),!a)continue;const d=a[c+1],u=[d];for(let m=1;m<=12;m++){const g=d.clone().lerp(p,m/12);g.y-=Math.sin(m/12*Math.PI)*.82,u.push(g)}e.cables.run(u,.021)}a=l}}function Wi(e){const o=new Uint8Array(262144);for(let n=0;n<o.length;n+=4)o.set([108,77,46,255],n);for(let n=0;n<10600;n++){const a=e()*256,i=e()*256,r=.57*Math.sin(at*(3*a+2*i)/256)+.4*Math.cos(at*5*a/256),h=8+e()*41,f=r+(e()-.5)*(n>8700?3.7:1.04),l=Math.sin(f),c=Math.cos(f),p=e()-.5,d=91+e()*154,u=d,m=d*.81+e()*12-5,g=d*.56+e()*17-9;for(let v=0;v<h;v++){const x=v/h,w=Math.floor(a+(l+p*x)*v)&255,b=((Math.floor(i+c*v)&255)*256+w)*4,k=.42+.47*Math.sin(x*Math.PI);o[b]+=(u-o[b])*k,o[b+1]+=(m-o[b+1])*k,o[b+2]+=(g-o[b+2])*k}}const s=new Gt(o,256,256);return s.colorSpace=Ht,s.wrapS=s.wrapT=Xt,s.magFilter=_t,s.minFilter=oe,s.generateMipmaps=!0,s.needsUpdate=!0,s}function lh(e){const t=et(391),o=Wi(t),s=[[1.24,-.45],[1.63,.18],[1.72,.45],[1.61,.62],[1.75,.7],[1.69,1.02],[1.57,1.28],[1.65,1.32],[1.46,1.68],[1.32,1.97],[1.38,2.01],[1.23,2.26],[1,2.63],[.87,2.86],[.92,2.91],[.67,3.17],[.4,3.48],[.2,3.67],[0,3.73]],n=[],a=[],i=[],r=[],h=32;for(let c=0;c<s.length;c++){const[p,d]=s[c];for(let u=0;u<=h;u++){const m=at*(u%h)/h,g=.042*Math.sin(5*m+d)+.029*Math.cos(11*m-d*2)+.031*Math.sin(17*m+5*d),v=p*(1+g),x=d+p*(.047*Math.sin(3*m+1.6*d)+.024*Math.sin(9*m-d)),w=(.85+g*1.6)*(c<2?.36:c===2?.71:[3,6,9,13].includes(c)?.64:1),y=n.length/3;if(n.push(Math.sin(m)*v+.094*Math.sin(d*1.7),x,Math.cos(m)*v*.94),i.push(w,w,w*(c<4?.81:1)),r.push(u/h*5,x*.77),u<h&&c<s.length-1){const b=y+h+1;a.push(y,y+1,b,b,y+1,b+1)}}}for(let c=0;c<450;c++){const p=[2,4,5,7,8,10,11,14,15][Math.floor(t()*9)],d=at*t(),u=Math.sin(d),m=Math.cos(d),[g,v]=s[p],x=n.length/3,w=g*(1+.042*Math.sin(5*d+v)+.029*Math.cos(11*d-v*2)+.031*Math.sin(17*d+5*v)),y=v+g*(.047*Math.sin(3*d+1.6*v)+.024*Math.sin(9*d-v)),b=.013+.061*t(),k=.08+t()*.26,M=t(),z=t(),C=(t()-.5)*.24;for(const[S,_,P,A]of[[-b,-.066,.07,.63],[C,.19,-k,1.1],[b,-.066,.07,.73]])n.push(u*(w+_)+m*S+.094*Math.sin(v*1.7),y+P,m*(w+_)*.94-u*S),r.push(M+S,z+P),i.push(A,A,A);a.push(x,x+1,x+2)}const f=dt(n,a,i,r),l=new gt({map:o,bumpMap:o,bumpScale:.004,vertexColors:!0,side:ct});return new ee(e,f,l,340,155,!0)}function fh(e){const{track:t,rand:o,details:s}=e,n=lh(e);for(let a=25;a<t.length;a+=11+o()*30){const i=t.sample(a),r=X(i,(o()>.5?-1:1)*(14+o()*66));if(e.nearest(r.x,r.z).d<9||e.hamlet?.clear(r.x,r.z,2.4)||e.buildings.some(d=>(r.x-d.x)**2+(r.z-d.z)**2<d.r*d.r))continue;const h=e.ground(r.x,r.z),f=.7+o()*.62,l=f*(1+.14*Math.sin(r.x)),c=o()*at,p=Q(16774879,.84+.34*o());e.hamlet?.rails.clear(r.x,r.z,2.4*f)||(n.add(r.x,h-.17,r.z,0,c,0,l,f,l,p),s.box([r.x,h+2.37*f,r.z],.096,4.79*f,.096,0,6570020))}n.finish()}function hh(e){for(const t of e.hamlet.sites)e.buildings.push({x:t.x,z:t.z,r:Math.hypot(t.a,t.b)+.91}),e.course?.box({...t,y:t.y-2.2},2*t.a,2*t.b,6,t.heading,t.barn?"timber":"concrete"),t.kind==="church"?rh(e,t):Lf(e,t);Xf(e),ah(e);for(const[t,o,s]of[[26,378,1],[522,936,-1],[1053,1284,-1],[1553,1796,1],[1796,2067,1],[2209,2542,-1]])ms(e,t,o,s);for(const[t,o,s]of[[377,438,-1],[918,980,-1],[1418,1521,1],[2038,2086,-1]])ch(e,t,o,s);Nf(e),fh(e)}function dh(e){const t=new Pn(e),o={...e,details:t};for(const s of e.plots.sites){if(s.kind!=="cabin")continue;const n={...s,heading:s.heading+Math.sign(s.side)*Math.PI*.5};e.buildings.push({x:s.x,z:s.z,r:7}),ih(o,n,s.s===117||s.s===2090)}t.finish()}function uh(e){if(e.buildings=[],e.andes){e.survey&&kf(e);return}if(e.steppe){ms(e,-122,712,-1),ms(e,861,1503,1),ms(e,2504,3549,1),If(e,Wi(et(472)));const t=new Pn(e);Rf(e,t),t.finish()}else if(e.forest)dh(e);else if(e.hamlet){const t=new Pn(e);hh({...e,details:t}),t.finish()}}function ph(e){const{track:t,details:o}=e,[s,n]=t.gallery,a=et(7429),i=[],r=[],h=[],f=[],l=(C,S,_)=>X(t.sample(C),S,_),c=C=>5.26+C*.062,p=Math.round((n-s)/6),d=(n-s)/p,u=(C,S,_,P,A,D,F)=>o.box(l(C,S,_),P,A,D,t.sample(C).heading,F),m=(C,S,_,P,A)=>o.beam(l(...C),l(...S),_,P,A),g=(C,S,_,P,A=1,D=[.99,1.04,1.11])=>{const F=l(...C),T=l(...S),R=l(..._),L=l(...P),j=i.length/3,B=.215+a()*.054,U=T.distanceTo(F)*B,N=L.distanceTo(F)*B,V=a(),G=a();for(const[q,I]of[F,T,R,L].entries()){const O=(typeof A=="number"?A:A[q])*(.91+.14*a());h.push(O*D[0],O*D[1],O*D[2]),i.push(I.x,I.y,I.z)}f.push(V,G,V+U,G,V+U,G+N,V,G+N),r.push(j,j+1,j+2,j,j+2,j+3)},v=(C,S,_,P,A=!0)=>{const D=_.map(T=>[C,...T]),F=_.map(T=>[S,...T]);for(let T=0;T<_.length;T++){const R=(T+1)%_.length;g(D[T],F[T],F[R],D[R],P[T])}A&&(g(...D,.79),g(...F,.75))},x=5986128,w=3946804,y=10773293;for(let C=0;C<p;C++){const S=s+C*d,_=S+d,P=C===0||C===p-1,A=(S+_)*.5;e.course?.box(l(A,5.775,-1),1.35,d+.02,6.6,t.sample(A).heading,"concrete"),v(S,_,[[-6.33,c(-6.33)],[7.38,c(7.38)],[7.38,c(7.38)+.57],[-6.33,c(-6.33)+.57]],[[.55,.55,.084,.084],.74,.94,.71],P),v(S,_,[[-6.34,5.34],[-6.09,5.34],[-6.09,5.65],[-6.34,5.65]],[.44,.73,1.2,.82],P);const D=[S,S+.47,(S+_)*.5,_-.47,_],F=5.1,T=[-.58,.19,.64,2.1,4.35,c(F)],R=[.087,.23,.46,.51,.29,.098];for(let L=0;L<4;L++)for(let j=0;j<5;j++){const B=(U,N)=>R[N]*(.42+H(0,1.87,Math.min(D[U]-S,_-D[U]))*.7)*(1+1.23*(1-H(0,6,Math.min(D[U]-s,n-D[U]))));g([D[L+1],F,T[j]],[D[L],F,T[j]],[D[L],F,T[j+1]],[D[L+1],F,T[j+1]],[B(L+1,j),B(L,j),B(L,j+1),B(L+1,j+1)],j===1?[.95,1.04,.87]:void 0)}g([S,6.45,-1],[_,6.45,-1],[_,6.45,c(6.45)],[S,6.45,c(6.45)],.79),v(S,_,[[4.68,-.3],[5.16,-.3],[5.16,.135],[4.68,.125]],[.2,.2,.43,.32],P),v(S,_,[[-5.98,-1.62],[-5.29,-1.62],[-5.29,.19],[-5.98,.19]],[.2,.48,.73,.68],P),m([S,4.635,.008],[_,4.635,.008],.094,.035,2170394),m([S,5.097,.58],[_,5.097,.58],.012,.025,2368290);for(const L of[2.83,2.95])m([S,5.01,L],[_,5.01,L],.072,.075,a()<.36?4797226:x);u(S+3,5.024,2.893,.157,.29,.062,w);for(let L=0;L<6;L++){const j=S+a()*d,B=a()*2.49+.43,U=.017+a()*.088;g([j,5.094,B],[j+U,5.094,B],[j+.71*U,5.094,4.85],[j-.029,5.094,4.85],[.42,.4,.14,.12],[1.09,.92,.79])}u(S+1.46,-6.41,5.44,.47,.12,.19,x),m([S,-6.19,6.13],[_,-6.19,6.13],.044,.053,x),m([S,-6.19,5.84],[_,-6.19,5.84],.033,.036,x),u(S+3,-6.19,5.86,.049,.65,.051,w),C%3===1&&(u(S+3,4.993,2.55,.19,.34,.45,4671812),u(S+3,4.884,2.55,.043,.29,.39,7828838),u(S+3,4.864,2.55,.027,.093,.13,y))}for(let C=0;C<=p;C++){const S=s+C*d,_=C===0||C===p,P=_?.48:.272;if(e.course?.box(l(S,-5.61,-1.56),.66,P*2,6.1,t.sample(S).heading,"concrete"),v(S-P,S+P,[[-5.95,-1.56],[-5.3,-1.56],[-5.23,4.55],[-6.04,4.55]],[.3,[.22,.22,.52,.52],.22,.76]),v(S-P,S+P,[[-6.035,3.54],[-5.23,3.54],[-4.07,4.63],[-6.17,4.63]],[.19,.33,.31,.66]),v(S-P,S+P,[[4.09,5.14],[5.115,3.82],[5.115,5.56],[4.09,5.56]],[.16,.16,.17,.19]),v(S-P,S+P,[[-6.2,c(-6.2)-.43],[5.23,c(5.23)-.43],[5.23,c(5.23)+.01],[-6.2,c(-6.2)+.01]],[[.53,.53,.094,.094],.15,.42,.71]),u(S,-6.19,5.89,.063,.63,.055,w),u(S,5.083,1.486,.033,2.5,.053,2959653),u(S,5.006,2.86,.173,.35,.095,x),u(S,5.036,1.09,.127,.34,.162,2630945),u(S-.089,5.036,1.09,.087,.19,.032,13773067),!_)continue;const A=C===0?-1:1,D=S+P*A,F=D+A*6.4;g([F,7.93,-1.2],[D,6.11,-1.2],[D,6.11,c(6.11)],[F,7.93,1.27],.78),g([D,5.1,-1.2],[S,5.1,-1.2],[S,5.1,c(5.1)],[D,5.1,c(5.1)],.54),g([D,6.11,c(6.11)],[D,7.01,c(7.01)],[F,8.85,1.27],[F,7.93,1.27],.91),g([D,5.1,-1.2],[D,7.01,-1.2],[D,7.01,c(7.01)],[D,5.1,c(5.1)],.66),g([D,5.1,c(5.1)],[D,7.01,c(7.01)],[S,7.01,c(7.01)],[S,5.1,c(5.1)],.84),g([D,7.01,-1.2],[F,8.85,-1.2],[F,8.85,1.27],[D,7.01,c(7.01)],.8),g([S,6.45,-1.2],[D,7.01,-1.2],[D,7.01,c(7.01)],[S,6.45,c(6.45)],.8);for(const T of[-1,1]){const R=T*5.586,L=D+A*.083;u(L,R,1.85,.56,2.1,.056,1579545);for(let j=0;j<4;j++){const B=.85+j*.48,U=(N,V)=>l(L+A*.034,R+T*N,V);o.face(U(-.255,B),U(.255,B+.324),U(.255,B+.538),U(-.255,B+.215),j%2?14801596:14274479)}for(const j of[.873,2.838])u(L+.036*A,R,j,.041,.041,.021,x)}}const b=e.texture("/ground/concrete_layers_diff.webp"),k=e.texture("/ground/concrete_layers_nor_gl.webp",!0),M=new Mt({map:b,normalMap:k,vertexColors:!0,normalScale:new mt(.97,.97),roughness:.82,envMapIntensity:.35,side:ct});M.onBeforeCompile=C=>ft(C,e,1.5);const z=new st(dt(i,r,h,f),M);z.name="DN7C • Avalanche gallery",z.castShadow=z.receiveShadow=!0,z.layers.enable(pt),e.put(z,685)}function Oi(e){const t=[],o=[],s=[],n=[],a=Array.from({length:10},()=>new Ct),i={value:0},r=new Ct,h=new Ct,f=new Z;e.disturbStream=(m,g)=>{if(i.value=0,h.w=0,m?.waterLoad){const{x,z:w}=m.location,y=e.creek.nearest(x,w);if(y){f.set(0,0,-1).applyQuaternion(m.rotation);const b=Math.max(.2,Math.hypot(f.x,f.z));r.set(x,w,f.x/b,f.z/b),h.set(y.flowX,y.flowZ,b,nt(m.waterLoad*5))}}const v=m?.splashes;if(v)for(let x=v.length-1;x>=0&&i.value<a.length;x--){const w=v[x],y=g-w.at;y<0||y>2.32||a[i.value++].set(w.x+y*w.flowX*.78,w.z+y*w.flowZ*.78,y,w.strength)}};const l=e.creek.rows,c=l.map(()=>[]);e.stones&&mh(e,l,c);const p=new Mt({roughness:.23,metalness:.025,side:ct,vertexColors:!0,envMapIntensity:.46});p.onBeforeCompile=m=>{ft(m,e,.29),Dt(m,e,.71),m.uniforms.spills={value:a},m.uniforms.obstacle={value:r},m.uniforms.channel={value:h},m.uniforms.spillCount=i,m.uniforms.riverField={value:ge(e)},Object.assign(m.uniforms,e.shallows?.uniforms||{roadReflection:{value:null},roadMatrix:{value:new Pt},reflectionStrength:{value:0}});const g=`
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
      `)},p.defines={USE_UV:1};const d=24,u=e.gorge?174:l.length;for(let m=0;m<l.length;m++){const g=l[m];for(let v=0;v<=d;v++){const x=(v/d*2-1)*(g.radius+.89),w=g.x+g.dx*x,y=g.z+g.dz*x,b=W(w*1.63,y*1.37);let k=nt((W(w*.51,y*.57)-.57)*2.4)*.26,M=0;for(const{offset:C,length:S,w:_}of c[m]){const P=(g.length-S)/_,D=nt((4.1-P)*.227)*nt(P+1.6)*nt(1-Math.abs(x-C)/(_*(1.46+.15*P)));k+=D*(.9+.3*b),M+=D*(.13-.046*P)}k=nt(k);const z=g.y+(b-.5)*(.047+.097*k+.49*g.steep)+M;if(t.push(w,z,y),o.push(Math.max(0,z-e.ground(w,y)),g.steep,k),n.push(x,g.length),m&&v){const C=t.length/3-1;s.push(C-1,C-d-2,C,C,C-d-2,C-d-1)}}if(m%u===0&&m>0||m===l.length-1){const v=dt(t,s,o,n),x=new st(v,p);x.name=e.gorge?"Bicaz • river":"Păltiniș • stream",x.receiveShadow=!0,e.put(x,e.gorge?324:145),t.splice(0,t.length-(d+1)*3),o.splice(0,o.length-(d+1)*3),n.splice(0,n.length-(d+1)*2),s.length=0}}}function mh(e,t,o){const s=wo(e,3),n={...e,creek:null},a=[4,6,8].map(r=>new ee(n,Xo(e.stones[r]),s,76,42,!0)),i=et(408);for(let r=0;r<t.length;r++){const h=t[r];for(let f=0;f<4;f++){const l=(i()-.5)*1.95,c=(f===1?l:Math.sign(l)*(.73+i()*.55))*h.radius,p=.09+Math.pow(i(),2.03)*(f===1?1.18:f===2?.35:.81),d=h.x+h.dx*c,u=h.z+h.dz*c,m=e.ground(d,u);if(m>h.y+1.57||e.nearest(d,u).d<Gi(e)+p)continue;const g=Q(13355183,.46+.6*i()),v=a[Math.floor(i()*3)],x=i()*.12,w=i()*6.28,y=p*(.58+i()*.48);if(v.add(d,m-.07*p,u,x,w,0,p,y,p*(.6+i()*.77),g),m+y>h.y-.09&&m<h.y+.24)for(let b=Math.max(0,r-1);b<Math.min(t.length,r+5);b++)o[b].push({offset:c,length:h.length,w:.06+p*.87})}}for(const r of a)r.finish()}const Gi=e=>e.track.width*.5+1.19;function gh(e){const{track:t,details:o}=e,[s,n]=t.bridge,a=Gi(e),i=et(3159);ci(e,a+.21,t.width*.5+.478,.158,.57);const r={},h=[],f=[],l=[],c=[],p=(w,y,b)=>X(t.sample(w),y,b),d=(w,y,b,k,M,z,C)=>o.box(p(w,y,b),k,M,z,t.sample(w).heading,C);function u(w,y,b,k,M,z=.9,C=.67){const S=[w,y,b,k].map(R=>p(...R)),_=h.length/3,P=2+i()*1.76,A=i(),D=i(),F=S[0].distanceTo(S[1])/P,T=S[0].distanceTo(S[3])/P;for(let R=0;R<4;R++){const L=S[R],j=Q(M,(R>1?z:C)*(.84+.31*i()));h.push(L.x,L.y,L.z),f.push(j.r,j.g,j.b),l.push(A+(R===1||R===2?F:0),D+(R>1?T:0))}c.push(_,_+1,_+2,_,_+2,_+3)}function m(w,y,b,k,M,z,C=16774367){const S=[[w,b],[y,b],[y,k],[w,k]];for(let _=0;_<4;_++){const P=S[_],A=S[(_+1)%4];u([...P,M],[...A,M],[...A,z],[...P,z],C,1.04,.59)}u(...S.map(_=>[..._,z]),C,1.08,1.06),u(...S.map(_=>[..._,M]),C,.49,.43)}const g=t.width*.5;m(s-1,n+1,-a-.21,a+.21,-.57,-.077);for(const w of[s-1.11,n+1.11]){m(w-1.5,w+1.5,-a-.48,a+.48,-7,-.32,13287851);for(const y of[-1,1]){const b=y*a;e.course?.box(p(w,b,-.38),.58,.76,1.53,t.sample(w).heading,"concrete"),m(w-.38,w+.38,b-.29,b+.29,-.38,1.08,16776434),m(w-.45,w+.45,b-.32,b+.32,1.078,1.153,12040366);const k=w+(w<s?-.395:.395),M=t.sample(w).heading;d(k,b,.627,.452,.831,.026,16181723);for(let z=0;z<3;z++){const C=.257+z*.245,S=k+(w<s?-.019:.019),_=p(S,b-.217*y,C),P=p(S,b+.217*y,C+.186),A=new Z(0,.114,0);o.face(_,P,P.clone().add(A),_.clone().add(A),11478037)}o.box(p(w,b,1.249),.145,.192,.085,M,3681831),d(w-.047,b,1.249,.121,.137,.025,y>0?14956306:16248279)}}for(const w of[-1,1]){const y=w*a;for(let b=0;b<10;b++){const k=s-1+b*2;m(k,k+1.986,w*(g+.49),w*(a+.183),-.12,.158,b%3?16774636:14803667);for(let C=0;C<2;C++){const S=k+C,_=C?3553590:14275518;u([S,w*(g+.478),-.029],[S+.986,w*(g+.478),-.029],[S+.986,w*(g+.478),.153],[S,w*(g+.478),.153],_,1.36,.98)}if(b){const C=k,S=h.length,_=e.course?.box(p(C,y,.158),.17,.166,.92,t.sample(C).heading,"concrete",74,11900);_&&(_.railFace=2),m(C-.083,C+.083,y-.085,y+.085,.158,1.014),Ie(r,_,S,h.length),o.active=_,d(C,y,1.046,.202,.064,.21,6906964),d(C,y,.178,.24,.046,.251,6644562),b%2===0&&d(C,y-w*.096,.835,.035,.126,.069,w>0?14300193:15720143)}const M=k+(b?.083:.27),z=k+2-(b===9?.27:.083);o.active=e.course?.panel(p(M,y,.224),p(z,y,.224),.85,52,7300,"steel"),o.active&&(o.active.railFace=3);for(let C=1;C<=6;C++){const S=k+C*.292;d(S,y,.634,.026,.813,.031,i()<.25?7951410:5658951)}for(const C of[.271,.785,1.043])o.beam(p(M,y,C),p(z,y,C),C>1?.132:.071,C>1?.081:.054,C>1?8666413:7623236),o.beam(p(M,y,C+.035),p(z,y,C+.035),.076,.016,10714713);o.active=null}for(const b of[1.32,a-.66]){const k=w*b;o.beam(p(s,k,-.8),p(n,k,-.8),.079,.77,4669494);for(const M of[-.57,-1.16])o.beam(p(s,k,M),p(n,k,M),.34,.086,5983035)}}const v=new Mt({map:e.texture("/ground/concrete_layers_diff.webp"),normalMap:e.texture("/ground/concrete_layers_nor_gl.webp",!0),vertexColors:!0,side:ct,roughness:.72,envMapIntensity:.35});v.onBeforeCompile=w=>ft(w,e,1.34);const x=new st(dt(h,c,f,l),v);Ve(x,r),x.name="Păltiniș • bridge",x.castShadow=x.receiveShadow=!0,x.layers.enable(pt),e.put(x,172),Oi(e)}function $i(e,t){const o=new Mt({roughness:.27,metalness:.012,vertexColors:!0,side:ct,transparent:t,depthWrite:!t,envMapIntensity:.61});return o.forceSinglePass=!0,o.defines={USE_UV:1},o.onBeforeCompile=s=>{ft(s,e,.71),s.uniforms.flowNoise={value:ge(e)},s.fragmentShader=`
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
      `)},o.customProgramCacheKey=()=>t?"braided falls":"mountain water",o}function xh(e){const{rows:t,pools:o,project:s}=e.cascade,n=[],a=[],i=[],r=[],h=21;let f=-1;for(const c of t){const{u:p,y:d,v:u,grade:m,time:g,width:v,length:x}=c;if(Math.abs(p)<5.36){f=-1;continue}const w=n.length/3,y=H(.12,1,m),b=o.reduce((k,M)=>Math.max(k,1-H(.2,2.18,Math.abs(M.u-p))),0);for(let k=0;k<=h;k++){const M=2*k/h-1,z=1-Math.abs(M),C=W(M*3.1+3.46,x*.57),S=W(M*12.18,x*2.54),_=1-H(.65,1,Math.abs(M)),P=W(.88*M+1.34,.83*x),A=y*(.27*(P-.5)+.081*Math.sin(.82*x+M)),D=s(p-((C-.45)*.41+.3*(P-.33))*y,u+M*(v+.44)+A,d),F=(C-.38)*.33+(S-.5)*.136-.39*(1-_);n.push(D.x,D.y+F,D.z),a.push(M*2.42+A*.28,g);const T=nt(.196+.31*y+.42*C+.92*b+.051*S);if(i.push(y,T,H(0,.31,z)),k&&f>=0){const R=f+k,L=w+k;r.push(R-1,R,L-1,R,L,L-1)}}f=w}const l=new st(dt(n,r,i,a),$i(e,!1));l.name="Alpine torrent",l.receiveShadow=!0,l.layers.enable(pt),e.put(l,431)}function vh(e){const{project:t,profile:o}=e.cascade,s=et(83759),n=[],a=[],i=[],r=[];for(const[f,l]of[[11.75,13.71],[19.64,21.97],[29.99,34.02],[41.81,46.84]]){const c=o(l),p=o(f),d=c.y-p.y,u=Math.sqrt(2*d/9.81);for(let m=0;m<23;m++){const g=.81*(m/11-1)+.079*Math.sin(1.13*m+f)+.038*(s()-.5),v=(s()-.5)*.84,x=.011+.095*s()**1.4,w=.085+1.18*s();for(let y=0;y<=32;y++){const b=y/32,k=4*b*(1-b),M=l-(l-f+w)*b-.14*k*Math.cos(4*m),z=c.v+(p.v-c.v)*b+.22*Math.sin(b*5+m)*k,C=(c.width*(1-b)+p.width*b)*(1+.17*Math.sin(m+b*4)),S=c.y-(d+.17)*b*b+.13,_=n.length/3;for(const P of[-1,0,1]){const A=g*C+v*b+P*x*(1+.9*b+.29*Math.sin(y*2.47+m)),D=t(M+.054*Math.sin(.53*y+m+P),z+A,S);if(n.push(...D),i.push(m*1.71+A*2.58,b*u),a.push(.93,1,(P===0?1:.016)*H(-.1,.08,b)*(1-H(.93,1,b))),y&&P>-1){const F=_+P+1;r.push(F-4,F-3,F-1,F-3,F,F-1)}}}}}const h=new st(dt(n,r,a,i),$i(e,!0));h.name="White water",h.renderOrder=1,e.put(h,325)}function bh(e){const{pools:t,project:o}=e.cascade,s=et(71048),n=[],a=[],i=[],r=[],h=[];for(const p of t)for(let d=0;d<512;d++){const u=(s()-.5)*p.width*1.64,m=o(p.u-.4*s(),p.v+u,p.y+.13),g=o(p.u-1.6*s(),p.v+u+(s()-.5)*3.9,p.y+.66+3.68*s()).sub(m),v=s(),x=d<41,w=x?.52+.81*s():.009+.044*s()**2,y=x?1.46+.47*s():.42+.69*s(),b=n.length/3;for(const[k,M]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(...m),a.push(k,M),r.push(...g),h.push(v,w,y);i.push(b,b+1,b+2,b,b+2,b+3)}const f=dt(n,i,null,a);f.setAttribute("eject",new yt(r,3)),f.setAttribute("parcel",new yt(h,3)),f.boundingSphere.radius+=6;const l=new At({transparent:!0,depthWrite:!1,uniforms:{clock:e.lampUniforms.rainClock},vertexShader:`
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
    `}),c=new st(f,l);c.name="Spindrift",c.renderOrder=2,e.put(c,154)}function yh(e){const{project:t,profile:o}=e.cascade,s=et(131),n=wo(e,2),a=wo(e,3);for(const h of[n,a])h.roughness=.45,h.envMapIntensity=.56;const i=[2,3,5,7].map(h=>new ee({...e,cascade:null},Xo(e.stones[h]),h===2?n:a,h===2?285:148,115,!0));function r(h,f,l,c){const p=o(h);!c&&p.grade>.85&&(f=Math.sign(f)*Math.max(Math.abs(f),p.width+.46+l*1.09));const d=t(h,p.v+f,p.y);if(e.nearest(d.x,d.z).d<e.track.width*.5+1.4+l*1.35)return;const m=e.ground(d.x,d.z),g=c?Math.max(.15,d.y-m+l*(.21+.53*s())):l*(.53+.67*s());if(c&&g>l*2.35)return;const v=l*(.72+.42*s()),x=Q(c?12635344:14278366,.31+.66*s()),w=l>1.17?0:1+Math.floor(s()*3),y=c?m:m-g*.27;i[w].add(d.x,y,d.z,.63*s()-.29,at*s(),.81*s()-.42,l,g,v,x)}for(const h of[-1,1]){for(let f=6.9;f<69;f+=.18+s()*1.08){const l=.21+1.99*s()**1.69;r(f,h*(o(f).width+l*.81+.84*s()-.45),l,!1)}for(let f=9;f<67;f+=.92+2.01*s())o(f).grade<.75&&r(f,h*(.06+s()*.94)*o(f).width,.38+.92*s(),!0)}for(const[h,f,l]of[[11.75,2.89,1.14],[11.28,3.21,1.33],[12.15,3.46,1.28],[12.42,3.61,1.66],[12.01,4.52,1.79],[11.94,-3.18,1.13],[12.55,-3.25,1.32],[12.78,-3.78,1.54],[13.46,-3.14,1.23],[13.26,4.05,1.35],[13.96,2.73,1.44]])r(h,f,l,!1);for(const h of i)h.finish()}function wh(e){const{project:t,frame:o}=e.cascade,s=(n,a,i,r,h,f,l)=>e.details.box(t(n,a,i),r,h,f,o.heading,l);for(const n of[1,-1]){s(n*5.58,0,-.31,1.08,.67,6.17,5328712),s(n*5.63,0,.026,1.09,.135,6.24,9933959),s(n*5.69,0,-1.34,.33,1.89,3.8,1975076);for(const a of[-1,1])s(n*6.02,1.59*a,-1.32,1.32,2.77,.57,6842206),s(n*6.06,1.59*a,.097,1.46,.12,.66,9210238)}}function Mh(e){e.stones&&yh(e),wh(e),xh(e),vh(e),bh(e)}let en;async function kh(){return en||(en=En(await We("/topography/wood.bin","Missing woodland scans"))),en}function zh(){const t=new Uint8Array(262144),o=et(237);for(let n=0;n<256;n++)for(let a=0;a<256;a++){const i=2*n/256-1,r=2*a/256-1,h=Math.hypot(i,r),f=Math.hypot(i+.096,r-.131)+.046*W(4*i,3*r),l=Math.sin(134*f+Math.sin(17*f+Math.cos(7*f)*.46)),c=h>.92+.045*W(7*i,7*r),p=.79+.32*o()+.21*W(i*28,r*1.3)+.21*W(i*2,r*4)-.19*Math.max(0,l)**3-.084*(Math.cos(14*f)+1),d=f>.2&&Math.sin(Math.atan2(r-.131,i+.096)*8+f*.18)>.999,u=nt(p*(d?.53:1)*(c?.38:1),.2,1.3),m=f>.74?1.12:1;t.set([Math.min(255,176*m*u),132*m*u,94*m*u,255],(n+a*256)*4)}const s=new Gt(t,256,256);return s.colorSpace=Ht,s.generateMipmaps=!0,s.magFilter=_t,s.minFilter=oe,s.needsUpdate=!0,s}function Sh(e){const t=et(7241),o=new gt({map:e.texture("/ground/fir_tree_01_bark_diff.webp"),side:ct}),s=new gt({map:zh(),side:ct});for(const l of[o,s])l.onBeforeCompile=c=>ft(c,e,1.15);const n=new Bo(.955,1,1,13,2,!0),{uv:a}=n.attributes;for(let l=0;l<a.count;l++)a.setY(l,a.getY(l)*3.49);const i={...e,plots:null},r=new ee(i,n,o,117,65,!0),h=new ee(i,new Vr(1,13),s,117,65),f=new Z;for(const l of e.plots.sites){if(l.kind!=="stack")continue;const{x:c,y:p,z:d,heading:u,u:m,v:g,side:v,s:x}=l,w=Math.sign(v),y=.133+t()*.053,b=Math.floor(3.1+t()*3.32),k=Math.floor(1.37/y),M=3.54+t()*.76;e.course?.box(l,2*k*y,M+.03,.17+b*y*1.67,u,"timber");for(const C of[-1,1]){const S=C*M*.33;e.details.box([c-g*S,p+.059,d+m*S],2*k*y+.28,.164,.142,u,5389871);const _=k*y+.05;for(const P of[-_,_]){const A=new Z(c+m*P-g*S,p-.08,d+g*P+m*S),D=A.clone().add(new Z(.076*m*Math.sign(P),.81+t()*.37,.076*g*Math.sign(P)));e.details.beam(A,D,.115,.126,7886138)}}const z=[];for(let C=0;C<b;C++){const S=k-C;for(let _=0;_<S;_++){const P=(_-.5*(S-1))*y*1.97,A=M+t()*.32-.11,D=y*(.984+.055*t()),F=(t()-.47)*.34,T=.133+D+C*y*1.67,R=t()*at;f.set(c+m*P-g*F,p+T,d+g*P+m*F);const L=.81+.96*t()+.13*C;r.add(f.x,f.y,f.z,Math.PI*.5,-u,R,D,A,D,Q(13350291,L));for(const j of[-1,1]){const B=f.x-g*j*A*.5005,U=f.z+m*j*A*.5005,N=y*(j<0?.973:.935),V=(.63+.59*t())*(C===0?.8:1);h.add(B,f.y,U,0,-u+(j<0?Math.PI:0),R,N,N,1,Q(14866118,V)),j>0&&t()<.104&&z.push([B-g*.005,f.y,U+m*.005])}}}for(const C of z)e.details.box(C,.068,.025,.016,u,x%2?9907478:13289120);if(x%3===0)for(let C=0;C<2;C++){const S=(k*y+.37+.28*C)*w,_=c+m*S,P=d+g*S,A=e.ground(_,P)+y*.8;r.add(_,A,P,Math.PI*.5,-u+.065*C,t()*at,y*.79,3.8,y*.79,Q(15320485));for(const D of[-1,1])h.add(_+D*1.901*Math.sin(-u+.065*C),A,P+D*1.901*Math.cos(-u+.065*C),0,-u+.065*C,0,y*.76,y*.76,1,Q(14796460))}}r.finish(),h.finish()}function _h(e){const o=[["/ground/tree_stump_01_diff.webp","/ground/tree_stump_01_nor_gl.webp"],["/ground/dead_tree_trunk_02_diff.webp","/ground/dead_tree_trunk_02_nor_gl.webp"]].map(([i,r],h)=>{const f=e.texture(i),l=e.texture(r,!0);f.flipY=l.flipY=!1;const c=new Mt({map:f,normalMap:l,vertexColors:!0,normalScale:new mt(.97,.97),roughness:.67,envMapIntensity:.35});c.onBeforeCompile=d=>ft(d,e,.71);const p=Xo(e.wood[h]);return new ee(e,p,c,72,48,!0)}),s=et(8141),{track:n}=e,a=[116,344,625,969,1212,1501,1837,2104,2280,2501,2637,2961,3068];for(let i=5;i<n.length;i+=1.75+2.71*s()){const r=a.some(l=>Math.abs(i-l)<31);if(!r&&s()>.44)continue;const h=n.sample(i),f=s()<.5?-1:1;for(let l=0;l<(r?3:1);l++){const c=.59+.71*s(),p=s()<(r?.18:.53),d=n.width*.5+1.91+s()**1.45*12+(p?2.36:0),u=X(h,d*f,0,4*s()-2);if(e.plots.clear(u.x,u.z,p?1.86*c:.41*c)||e.nearest(u.x,u.z).d<n.width*.5+1.25+(p?2.3:.7)*c)continue;const m=e.ground(u.x,u.z),g=p?1:0,v=e.wood[g],x=p?-h.heading+Math.PI*.5+(s()-.5)*1.13:s()*at,[w,y,b]=v.extent.map(k=>k*c/2e3);o[g].add(u.x,m+(p?.102:.043)*c,u.z,0,x,0,w,y,b,Q(s()<.48?13952435:16379604,.62+.64*s()),1)}}for(const i of o)i.finish()}function Ch(e){Sh(e),e.wood&&_h(e)}function Ph(e){for(const t of e.control?.bays||[])t.awning&&(t.awning==="double"?(on(e,t,-2.14,-.043,13287843,9848882),on(e,t,1.66,.018,14145222,4214622)):on(e,t,.48,-.115,15131091,6976104))}function on(e,t,o,s,n,a){const i=e.details,r=et(t.s*125+Math.round(100*o)),h=X(t,9.23,0,o);h.y=e.ground(h.x,h.z);const f=t.heading+s,l={...h,heading:f},c=(b,k,M)=>X(l,b,k,M),p=(b,k)=>{const M=c(b,0,k);return M.y=e.ground(M.x,M.z)-.036,M},d=1.49+.12*r(),u=2.24+.084*r(),m=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,k])=>c(d*b,u,d*k)),g=c(.058,3.187+.23*r(),-.046),v=8486520;i.active=e.course?.box(h,2*d,2*d,g.y-h.y,f,"sign",38,828);for(const[b,k]of m.entries()){const M=m[(b+1)%4],z=k.clone().lerp(h,.043),C=p((b===0||b===3?-1:1)*d*.956,(b<2?-1:1)*d*.956);i.beam(C,z,.053,.054,v),i.box(C,.145,.154,.145,f,4736065),i.beam(k,M,.054,.084,v),i.beam(k,g,.049,.051,v);const S=k.clone().lerp(C,.238);i.beam(S,k.clone().lerp(M,.154),.037,.041,v),i.beam(S,k.clone().lerp(m[(b+3)%4],.154),.037,.041,v);const _=.873+.098*r(),P=(F,T)=>{const R=F.clone();return R.y-=T,R},A=21;let D;for(let F=0;F<=A;F++){const T=F/A,R=4*T*(1-T),L=R*(.046+.014*Math.sin(37*T+b*7)+.008*Math.sin(115*T)),j=P(k.clone().lerp(M,T),L*.8),B=P(j.clone().lerp(g,.51),.111*R+L),U=P(j,.22+.013*Math.sin(F*1.77)),N=P(U,.064);if(D){const V=Q(n,_+.062*Math.sin(F*2.39));i.face(D.mid,B,g,null,V),i.face(D.hem,j,B,D.mid,V),i.face(D.edge,U,j,D.hem,V.multiplyScalar(.893)),i.face(D.fold,N,U,D.edge,a)}D={hem:j,mid:B,edge:U,fold:N}}i.beam(k,g,.023,.025,a)}i.active=null;const x=p(-.7,0),w=x.y+.835,y=(b,k,M)=>{const z=c(b,0,M);return z.y=w+k,z};i.active=e.course?.box(x,.78,2.1,1.16,f,"wood",27,524),i.box(y(-.7,0,0),.78,.084,2.1,f,7755315);for(const b of[-.84,.84])for(const k of[-1,1])i.beam(p(-.7-k*.32,b),y(-.7+k*.27,0,b),.075,.064,6047796);for(const b of[-.51,.21]){i.box(y(-.73,.135,b),.56,.161,.638,f,6373926);for(const k of[.11,.213])i.box(y(-1.02,k,b),.037,.067,.65,f,11768669);for(let k=0;k<4;k++){const M=b+.147*(k-1.5),z=.125+.092*r();i.box(y(-.794,.214+z*.5,M),.119,z,.118,f,k===1?6829338:10440475),i.box(y(-.794,.219+z,M),.12,.025,.119,f,11965777),i.box(y(-.855,.228+z*.48,M),.008,.063,.078,f,14339227)}}i.box(y(-.59,.281,.781),.156,.473,.155,f,a),i.box(y(-.59,.552,.781),.133,.075,.133,f,12104613),i.active=null}function Dh(e){const{track:t}=e;t.layby?t.dress?.(e):(J1(e),t.gallery&&!e.gorge&&ph(e),e.cascade&&Mh(e),e.alpine&&Ph(e),e.gorge?(S1(e),T1(e),k1(e),Jl(e),Oi(e)):t.bridge&&gh(e),t.bridge&&e.forest&&Ch(e),uh(e),e.steppe&&(w1(e),h1(e),p1(e)))}const Yi=[[167,1,3],[544,1,5],[808,-1,3],[1414,1,3],[1812,-1,4],[2191,1,4],[2440,1,3],[2602,1,4,"ivory"],[2880,1,5,"double"],[3111,1,4]],Ah={circunvalar:[[46,1,4],[178,1,3],[352,-1,3],[590,1,4],[826,-1,5],[978,1,3],[1290,-1,3],[1552,1,4],[1830,-1,3],[2061,1,4],[2410,-1,3],[2676,1,4],[2925,-1,4],[3175,1,4],[-109,1,4]],balea:Yi.map(([e,t,o])=>[e,t,o]),santa:[[61,1,3],[218,-1,2],[403,-1,3],[678,-1,4],[963,-1,3],[1102,1,4],[1330,-1,3],[1570,-1,2],[1789,1,4],[2006,-1,3],[2288,1,4],[2583,-1,3],[2669,-1,4],[2875,1,4],[3053,1,4],[-109,-1,3]],bicaz:[[129,1,4],[252,-1,3],[561,1,4],[704,1,3],[828,-1,5],[910,1,3],[1117,-1,4],[1323,-1,5],[1571,-1,3],[2007,1,4],[2610,1,3],[2896,1,4]],dobrogea:[[63,-1,4],[223,1,3],[460,-1,2],[591,-1,5],[926,1,5],[1148,1,2],[1336,-1,3],[1501,1,4],[1664,-1,3],[1887,1,4],[2219,1,4],[2372,-1,5],[2746,-1,3],[3221,1,4],[-109,-1,3]],apuseni:[[39,1,3],[148,-1,4],[229,1,3],[445,1,4],[574,-1,4],[765,1,5],[1134,-1,3],[1283,1,3],[1473,-1,4],[1794,1,5],[1922,-1,2],[2139,1,4],[2402,-1,4],[2689,-1,3],[2893,1,4],[3015,1,3],[3169,1,4],[3307,-1,5],[-117,1,3]]};function Th(e){const t=et(e.length+77),o=[];for(let s=60+80*t();s<e.length-150;s+=190+150*t()){const n=e.notes.find(i=>i.s>s-70&&i.s<s+70),a=n?n.dir==="right"?-1:1:t()<.5?-1:1;o.push([Math.round(n?n.s-6:s),a,3+Math.floor(t()*2.4)])}return[...o,[-109,1,4]]}const Pa=.655,we=25,Da=12,Hi=(e,t)=>(e.x-t.x)**2+(e.z-t.z)**2,Lh=[-1,1,we,-we,we-1,we+1,-we-1,-we+1];function Aa(e,t,o,s,n=.47){const a=e.near(t,o);if(!a)return!1;for(const i of a){if(i.y+i.h<s+.076||i.y>s+1.79)continue;const r=t-i.x,h=o-i.z;if(i.radius){if(r*r+h*h<(i.radius+n)**2)return!0}else if(Math.abs(r*i.co+h*i.si)<i.a+n&&Math.abs(h*i.co-r*i.si)<i.b+n)return!0}return!1}function Fh(e,t,o,s){const n=t.ground,a=new Array(we*Da);for(let i=0;i<we;i++){const r=(i-12)*Pa,h=e.edge?.(o+r,s)??e.width*.5,f=e.sample(o+r),l=Math.cos(f.heading),c=Math.sin(f.heading);for(let p=0;p<Da;p++){const d=h+2.285+p*Pa;if(1-s*f.curvature*d<.62)continue;const u=f.x+s*l*d,m=f.z+s*c*d,g=n(u,m);if(t.traffic?.(u,m)||!Number.isFinite(g)||g<f.y-1.6||g>f.y+5||Aa(t,u,m,g))continue;const v=(n(u+.216,m)-n(u-.216,m))/.432,x=(n(u,m+.216)-n(u,m-.216))/.432,w=Math.hypot(v,x);if(w>.68)continue;const y=i+we*p;a[y]={i,j:p,n:y,x:u,y:g,z:m,slope:w,sx:v,sz:x,links:[]}}}for(const i of a)if(i)for(const r of Lh){const h=a[i.n+r];if(!h||Math.abs(h.i-i.i)>1||Math.abs(h.y-i.y)>.414)continue;const f=Hi(i,h);if(f>1.55||Math.abs(i.y-h.y)>.61*Math.sqrt(f))continue;const l=(i.x+h.x)*.5,c=(i.z+h.z)*.5,p=(i.y+h.y)*.5;Math.abs(n(l,c)-p)>.179||Aa(t,l,c,p,.345)||i.links.push(h.n)}return a}function jh(e,t){if(t.room!==void 0)return t.room;let o=0;const s=[t],n=new Set([t.n]),a=[0];for(let i=0;i<s.length;i++){const r=s[i],h=r.x-t.x,f=r.z-t.z;if(h*h+f*f>4.67**2){for(let l=0;l<12;l++)Math.abs(h*Math.cos(l*Math.PI/12)+f*Math.sin(l*Math.PI/12))>4.67&&(o|=1<<l);if(o===4095)return t.room=!0}if(!(a[i]>=10))for(const l of r.links)n.has(l)||(n.add(l),s.push(e[l]),a.push(a[i]+1))}return t.room=!1}function Rh(e,t,o,s,n,a,i){const r=Fh(e,t,o,s),h=et(a),f=[],l=r.filter(p=>p&&p.j<=4&&p.slope<.51&&p.links.length>=3&&Math.abs(p.i-12)<10),c=e.sample(o);for(let p=0;p<n;p++){const d=12+(p-(n-1)*.5)*1.76,u=h()*1.97;let m=1/0,g;for(const v of l){const x=(v.i-d)**2+(v.j-u)**2*1.7+v.slope*3.25+h()*.78;x>=m||f.some(w=>Hi(v,w)<.868**2)||jh(r,v)&&(g=v,m=x)}if(!g||m>46)break;f.push(g)}return{s:o,side:s,nodes:r,homes:f,seed:a,desk:i,x:c.x,z:c.z,y:c.y,ox:s*Math.cos(c.heading),oz:s*Math.sin(c.heading)}}function Uh(e,t){const o=e.id==="balea"?1:-1,s=[[4.8,1,3,"start"],[14.8,o,3],...Ah[e.id]||(e.andes?Th(e):[]),[-10,1,4],[e.length+6.6,o,3,"finish"]],n=[],a=[];for(const[i,r,h,f]of s){const l=i<0?e.length+i:i,c=e.length*8147+(l+41)*57+r*26819;let p;for(const u of f?[0,1.6,-1.6]:[0,6,-6,12,-12,21,-21]){const m=Rh(e,t,l+u,r,h,c,f);if((!p||m.homes.length>p.homes.length)&&(p=m),p.homes.length===h)break}if(p.homes.length<(f?1:2))continue;p.ids=[];const d=et(c+27003);for(let u=0;u<p.homes.length;u++){const m=p.homes[u],g=a.length;p.ids.push(g),a.push({id:g,group:n.length,home:m.n,seed:Math.floor(d()*1e8),yaw:Math.atan2(-p.ox,-p.oz)+r*(.4+d()*.44),role:f&&u===0?f:u===1&&d()<.52?"camera":d()<.48?"wave":"watch",step:d(),pace:4.29+1.44*d(),late:.052+.117*d()})}n.push(p)}return{groups:n,people:a}}function Bh(e){const t=e.survey&&!e.alpine,o=t?new vo(e.loader).load(e.steppe?"/env/steppe-sky.webp":"/env/meadow-sky.webp"):e.survey?null:new vo(e.loader).load("/env/ridges.webp");o&&(o.wrapS=Xt,t||(o.colorSpace=Ht));const s=new At({defines:e.survey?{OPEN_SKY:1}:{},uniforms:{landscape:{value:o},capture:{value:0},breeze:e.lampUniforms.rainClock,skyLight:{value:e.scene.environment},skySun:{value:new Z(...to(e.track)).normalize()},opening:{value:0},night:{value:e.climate.night?1:0},dusk:{value:e.climate.sunAt?1:0},overcast:{value:e.climate.overcast||0},haze:{value:e.scene.fog.color},altitude:{value:e.alpine?.039:.078},climate:{value:e.alpine?.65:e.forest?.84:.08},axis:{value:e.alpine?.19:.25},daylight:{value:e.alpine?0:e.forest?.5:1}},vertexShader:`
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
    `,side:Dn,depthWrite:!1,depthTest:!0,toneMapped:!1});e.survey&&!e.alpine&&(s.defines.PLATEAU=1),e.forest&&!e.track.layby&&(s.defines.FOREST_SUN=1,e.updateSky=()=>{s.uniforms.opening.value=e.climate.opening||0});const n=new st(new ii(1,32,18),s);n.layers.enable(pt),e.captureSky=a=>{s.uniforms.capture.value=a?1:0},n.frustumCulled=!1,n.renderOrder=900,e.group.add(n)}function Xi(e,t,o){if(e.stand)return e.stand(t,o);const s=Math.floor(t/10+320),n=Math.floor((o+864)/10+320);if(s<0||s>=640||n<0||n>=640)return W(t*.002,o*.003);const a=2*(s+n*640),i=e.land[a]/255,r=e.land[a+1]/255;return H(.67,.84,i)*(1-H(.34,.47,r))}const Us=`
  uniform sampler2D heathNoise,localLand;
  float pastureNoise(vec2 p){
    vec2 k=floor(p),f=fract(p);
    return texture2D(heathNoise,(k+.5+f*f*(3.-2.*f))/256.).r;
  }
  float meadowLum(vec3 c){return dot(c,vec3(.25,.62,.13));}
`,Nh=Us+`
  uniform sampler2D pastureDetail,cutHay,hayN,laneBase,laneDetail;
  varying vec4 vYard;
`,Ki=`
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
`,Vh=Ki+`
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
`,Ih=`
  // Soft shafts of sunlight cross the far woods above the hollow.
  float cloud=pastureNoise((hill.xz+rainClock*vec2(.94,.65))*.0021);
  float shadow=smoothstep(.13,.74,.72*cloud+.39*basin);
  outgoingLight*=mix(.62,1.08,shadow);
  #include <opaque_fragment>
`;function qh(e,t){e.map=t.texture("/ground/leafy_grass_diff.webp"),e.normalMap=t.texture("/ground/leafy_grass_nor_gl.webp",!0),e.normalScale.set(.66,.66);const o={pastureDetail:{value:t.texture("/ground/grass_ground_diff.webp")},cutHay:{value:t.texture("/ground/withered_grass_diff.webp")},hayN:{value:t.texture("/ground/withered_grass_nor_gl.webp",!0)},laneBase:{value:t.texture("/ground/grass_path_3_diff.webp")},laneDetail:{value:t.texture("/ground/grass_path_3_nor_gl.webp",!0)},heathNoise:{value:ge(t)},localLand:{value:Yo(t)}};e.onBeforeCompile=s=>{ft(s,t),Dt(s,t),Object.assign(s.uniforms,o),s.vertexShader=`attribute vec4 yard; varying vec4 vYard;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vYard=yard;`),s.fragmentShader=Nh+s.fragmentShader.replace("#include <map_fragment>",Vh).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 bladeNormal=mix(texture2D(normalMap,local).xyz,texture2D(hayN,hayUV).xyz,harvest)*2.-1.;
        bladeNormal=mix(bladeNormal,texture2D(laneDetail,lane).xyz*2.-1.,erosion);
        bladeNormal.xy*=normalScale;
        normal=normalize(tbn*bladeNormal);
      `).replace("#include <opaque_fragment>",Ih)},e.customProgramCacheKey=()=>"gilau-fields"}function Eh(e,t,o,s,n){const a=H(.6,6,s+e.track.startAltitude);return s+.09*n+a*(1.71*n+.62*(W(t*.044,o*.053)-.5))}const Wh=Us+`
  uniform sampler2D bleached,soilDetail,soilN;
  uniform float seaLevel;
`,Oh=`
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
`;function Gh(e,t){e.map=t.texture("/ground/withered_grass_diff.webp"),e.normalMap=t.texture("/ground/withered_grass_nor_gl.webp",!0),e.normalScale.set(.66,.66);const o={bleached:{value:t.texture("/ground/grass_ground_diff.webp")},soilDetail:{value:t.texture("/ground/grass_path_3_diff.webp")},soilN:{value:t.texture("/ground/grass_path_3_nor_gl.webp",!0)},heathNoise:{value:ge(t)},localLand:{value:Yo(t)},seaLevel:{value:t.waterLevel}};e.onBeforeCompile=s=>{ft(s,t),Dt(s,t),Object.assign(s.uniforms,o),s.fragmentShader=Wh+s.fragmentShader.replace("#include <map_fragment>",Oh).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 sampled=mix(texture2D(normalMap,root).xyz,texture2D(soilN,soil).xyz,bare)*2.-1.;
        sampled.xy*=normalScale;
        normal=normalize(tbn*sampled);
      `)},e.customProgramCacheKey=()=>"razim-fields"}const $h=Us+`
  uniform sampler2D debrisMap,mossMap,cragMap,cragN;
  vec3 limestoneAt(sampler2D stone,vec3 p,vec3 blend){
    return texture2D(stone,p.zy).rgb*blend.x+
      texture2D(stone,p.xz).rgb*blend.y+texture2D(stone,p.xy).rgb*blend.z;
  }
`,Yh=`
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
`;function Hh(e,t){e.map=t.texture("/ground/leafy_grass_diff.webp"),e.normalMap=t.texture("/ground/leaves_forest_ground_nor_gl.webp",!0),e.normalScale.set(.79,.79);const o={debrisMap:{value:t.texture("/ground/leaves_forest_ground_diff.webp")},mossMap:{value:t.texture("/ground/mossy_rock_diff.webp")},cragMap:{value:t.texture("/ground/marble_cliff_06_diff.webp")},cragN:{value:t.texture("/ground/marble_cliff_06_nor_gl.webp",!0)},heathNoise:{value:ge(t)},localLand:{value:Yo(t)}};e.onBeforeCompile=s=>{ft(s,t),Dt(s,t),Object.assign(s.uniforms,o),s.fragmentShader=$h+s.fragmentShader.replace("#include <map_fragment>",Yh).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 scan=mix(texture2D(normalMap,root).xyz,limestoneAt(cragN,strataG,blendG),rock)*2.-1.;
        scan.xy*=normalScale;
        normal=normalize(tbn*scan);
      `)}}function Xh(e){return{mineral:{value:e.texture("/ground/forest_leaves_02_diff.webp")},mineralN:{value:e.texture("/ground/forest_leaves_02_nor_gl.webp",!0)},loam:{value:ge(e)}}}function Kh(e,t){Object.assign(e.uniforms,t),e.fragmentShader=`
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
    `)}const Ta={pos:3,col:3,uv:2,norm:3,yard:4};function Zh(e,t,o){if(e===t)return o;const s=e.pos.length/3;for(const n in Ta){const a=t[n],i=e[n];if(!a?.length)continue;const r=Ta[n],h=o*r;for(let f=0;f<r;f++)i.push(a[h+f])}return s}function La(e,t,o,s,n,a,i,r){if(!n&&!i){e.push(t,o,s);return}const h=n?a*n.ratio:0,f=n?n.ids[h+1]:o;if(i){const{ratio:l,ids:c}=i;for(let p=r*l;p<(r+1)*l;p++)e.push(f,c[p+1],c[p])}else e.push(f,s,t);if(n)for(let l=h+1;l<h+n.ratio;l++)e.push(n.ids[l],n.ids[l+1],s)}function Zi(e,t){for(const{i:o,j:s,n,base:a,batch:i}of e.values()){let f=function(u,m){const g=e.get(t(o+u,s+m));if(!g||g.n<=n)return;const v=g.n,x=v/n,w=u+m<0,y=u<0?v:m<0?v*(v+1):0,b=u?v+1:1,k=[];for(let M=0;M<=v;M++){const z=w?M:v-M;M%x===0?k.push(a+(u>0?n:m>0?n*r:0)+z/x*(u?r:1)):k.push(Zh(i,g.batch,g.base+y+z*b))}return{ids:k,ratio:x}};const r=n+1,{idx:h}=i,l=f(-1,0),c=f(0,-1),p=f(1,0),d=f(0,1);for(let u=0;u<n;u++)for(let m=0;m<n;m++){const g=a+m+u*r,v=g+r;La(h,g,v,g+1,m===0&&l,u,u===0&&c,m),La(h,v+1,g+1,v,m===n-1&&p,n-u-1,u===n-1&&d,n-m-1)}}}function Qh(e){const t=e.width*.5,o=e.id==="balea",s=e.id==="santa",n=e.sample(0),a=e.sample(e.length),i=o?Yi.map(([c,p,,d],u)=>({...e.sample(c),s:c,side:p,awning:d,reach:7.85+.48*Math.cos(u*23),span:7.84+Math.sin(u*37)})):[];function r(c){for(const p of i)if(c.lateral*p.side>0&&Math.abs(c.s-p.s)<26)return p}function h(c,p){for(const d of i)if(Math.abs(c-d.x)<42&&Math.abs(p-d.z)<42)return!0;return Math.abs(c-n.x)<55&&Math.abs(p-n.z)<55||Math.abs(c-a.x)<55&&Math.abs(p-a.z)<55}function f(c){const p=r(c);if(p)return Math.max(c.d-t-p.reach,Math.abs(c.s-p.s)-p.span);const d=c.s>e.length*.5,u=c.s-(d?e.length:0),m=c.lateral>0,g=m?s?6.27:6.74:o?3.11:s?4.8:5.86,v=d?18:m?23:19,x=d?29:m?23:24;return Math.max(c.d-t-g,-u-v,u-x)}function l(c,p,d,u){if(!h(c,p))return d;const m=u(c,p),g=m.d-t;if(g<.72)return d;const v=H(.72,1.56,g)*(1-H(.03,o?7:4,f(m))),x=r(m);if(x){const w=Math.max(0,g-1.6),y=m.y-.096+.236*w+.115*Math.sin(m.s*.61+g*.72),b=x.awning?H(1.75,4.1,g)*(1-H(5.48,7.23,Math.abs(m.s-x.s))):0;return ot(d,ot(y,x.y+.47+.024*w,b),v)}return ot(d,m.y-.099+.008*g,v)}return{nearby:h,extent:f,grade:l,bays:i}}const ut=48,zt=(e,t)=>e*32768+t;function Jh(e){const{track:t,alpine:o,forest:s,survey:n}=e,a=[],i=new Map,r=new Map,h=t.layby?100:gs+26;for(let x=-h;x<t.length+h+12;x+=4)a.push(t.sample(x));const f=t.width*.5,l=s&&t.bridge?Or(t):null,c=t.id==="apuseni"&&!t.layby;function p(x,w){const y=zt(x,w);let b=r.get(y);if(b)return b;const k=x*ut,M=w*ut;let z=1/0,C=0,S=0,_=0,P=0;for(let A=0;A<a.length;A+=3){const D=a[A],F=D.x-k,T=D.z-M,R=F*F+T*T;z=Math.min(z,R);const L=1/(R+2500),j=L*L;C+=D.x*j,S+=D.y*j,_+=D.z*j,P+=j}return b={x:C/P,y:S/P,z:_/P,d:Math.sqrt(z)},r.set(y,b),b}function d(x,w){const y=zt(x,w);if(i.has(y))return i.get(y);const b=(x+.5)*16,k=(w+.5)*16,M=[];let z=1/0;for(let S=0;S<a.length;S++){const _=a[S],P=(_.x-b)**2+(_.z-k)**2;P<z&&(z=P)}const C=(Math.sqrt(z)+(o?57:28))**2;for(let S=0;S<a.length-1;S++){const _=a[S];(_.x-b)**2+(_.z-k)**2<C&&M.push(S)}return i.set(y,M),M}function u(x,w){let y=1/0,b=0,k=0;for(const A of d(Math.floor(x/16),Math.floor(w/16))){const D=a[A],F=a[A+1],T=F.x-D.x,R=F.z-D.z,L=nt(((x-D.x)*T+(w-D.z)*R)/(T*T+R*R||1)),j=(x-D.x-L*T)**2+(w-D.z-L*R)**2;j<y&&(y=j,k=A,b=L)}const M=a[k],z=a[k+1],C=x-ot(M.x,z.x,b),S=w-ot(M.z,z.z,b),_=Math.sqrt(y),P=C*(M.z-z.z)+S*(z.x-M.x)<0?-_:_;return{d:_,dx:C,dz:S,lateral:P,y:ot(M.y,z.y,b)+ot(M.bank||0,z.bank||0,b)*P,s:-h+(k+b)*4}}function m(x,w){if(!o){const P=W(x*.016+.46*w*.01,w*.012)-.5;return e.steppe?Eh(e,x,w,n(x,w),P):n(x,w)+3.6*P+1.6*(W(x*.044,w*.053)-.5)}if(n.incise)return n(x,w)+n.incise(x,w);const y=x+32*W(x*.004,w*.003),b=W(y*.009+w*.007,w*.024),k=1-2*Math.abs(b-.48),M=W(x*.015-w*.012,w*.014),z=W(x*.065,w*.065),C=n(x,w),S=H(40,460,C),_=1-Math.abs(2*W(y*.022-w*.015,w*.013+7)-1);return C+(k-.59)*(9+31*S)+(M-.5)*(7+12*S)+(z-.5)*(3.2+6*S)+(_-.59)*S*32}function g(x,w,y){const b=y+31,k=b*b;let M=0,z=0;for(const C of d(Math.floor(x/16),Math.floor(w/16))){const S=a[C],_=x-S.x,P=w-S.z,A=_*_+P*P;if(A>=k)continue;const D=1-A/k,F=D*D*D/((A+55)*(A+55)),T=.72*_-.284*P;M+=F*(S.y+T),z+=F}return M/z}function v(x,w){if(n&&e.farFromRoad(x,w))return m(x,w);const y=Math.floor(x/ut),b=Math.floor(w/ut),k=x/ut-y,M=w/ut-b,z=p(y,b),C=p(y+1,b),S=p(y,b+1),_=p(y+1,b+1),P=ot(ot(z.d,C.d,k),ot(S.d,_.d,k),M),A=P<100?u(x,w):null,D=A?A.d:P,F=D-f,T=ot(ot(z.y,C.y,k),ot(S.y,_.y,k),M),R=x-ot(ot(z.x,C.x,k),ot(S.x,_.x,k),M),L=W(.117*x,.117*w)-.5,j=W(.031*x+22,.031*w)-.5,B=W(.008*x+51,.008*w)-.5,U=W(.002*x,.002*w)-.5;let N=T;if(o){if(N+=Math.max(-205,Math.min(245,.66*R)),N+=(U*134+B*87+j*21+L*4)*H(4,170,D),N+=Math.abs(R)*.16*H(95,480,Math.abs(R)),n){const I=m(x,w),O=ot(ot(z.z,C.z,k),ot(S.z,_.z,k),M),Y=T-n(x-R,O),E=I+Y*(1-H(88,341,D));if(N=ot(N,E,H(24,128,D)),A&&D<77&&F>1.92){const $=g(x,w,D),J=1-Math.abs(2*W(.089*x-.11*w,.077*w+.014*x)-1),tt=L*2.83+(J-.57)*1.32+j*6.6+B*8.46,K=$+tt*H(4,26,D);N=ot(K,N,H(14,77,D))}}}else if(n){const I=T+(U*23+B*26+j*6.4+L*.95)*H(4,67,D);if(N=e.steppe?ot(T+.18*(I-T),m(x,w),H(14,101,D)):ot(I,m(x,w),H(18,114,D)),c&&R<0&&D<97){const O=Sn(w)*H(0,14,-R)*(1-H(53,97,D)),Y=(.18+.09*B+.055*j)*Math.max(0,D-f-2);N=ot(N,Math.min(N,T-Y+1.86*j),O)}}else N+=(U*63+B*(s?48:32)+j*(s?12:5)+L*(s?2.8:.65))*H(2,115,D),N+=H(70,530,D)*(s?105:65),l&&(N=l(x,w,N));if(A&&e.gorge)return $r(A,N,F,L,j,B);if(!A||F>=49)return N;const V=Math.max(0,F-(o?2.02:e.creek?1.83:1.55)),G=nt((A.dx-A.dz*.46)/Math.max(.5,D)*1.45,-1,1);let q=A.y-.095;if(o){const I=G*(G>0?1.02:.78)+.07;if(q+=V*I+H(0,7,V)*(1.7*L+j*3.6+B*4.8),t.gallery&&A.lateral>0){const[O,Y]=t.gallery,E=H(-6,-1,Math.min(A.s-O,Y-A.s));if(E>0){const $=H(7.21,10.22,D),J=Math.max(q,A.y+5.73+1.23*L+j);q=ot(q,ot(A.y-.23,J,$),E*(1-H(11,16,D)))}}if(n){const O=ot(q,N,H(3.13,13.2,F));if(!n.incise||V<.11)return O;const Y=O-.26*x+.11*w,E=.73*w+.46*x,$=W(Y*.46+B,E*.229+j),J=W(Y*.18+.59*$,E*.62+.48*j),tt=W(Y*1.14+.27*J,E*1.47+.86*$),K=($-.48)*1.26+(J-.5)*.81+(tt-.53)*.48,rt=1-Math.abs(2*$-1),it=H(.6,.81,rt)-.26,wt=.61+.46*G,ht=H(.18,3.8,V)*(1-H(21,46,V)),Lt=1.16+.84*W(x*.046,w*.038),kt=K+.71*it+.52*(H(.44,.55,J)-.5);return O+kt*ht*wt*Lt}}else if(s){if(q+=V*(.15+.68*j+.72*B)+H(0,3,V)*(.72*L+j*1.6)-.18*H(.1,1,V),e.creek){const I=Yr(A.s,A.lateral,V);q+=I*(.9+.34*j)+.37*H(.1,1.3,I)*L;const O=H(12,48,F);return ot(q,N,O)}}else q+=V*(.02+.14*B+.1*j)+H(0,3,V)*(.16*L+.46*j)-.24*H(.1,1,V),c&&A.lateral<0&&(q-=V*.19*Sn(w));return ot(q,N,H(o?8:6,49,F))}return{elevation:v,nearest:u,coarse:p}}function Qi(e,t){const o=new Map,s=new vo(e.loader);t.addEventListener("dispose",()=>{for(const n of o.values())n.dispose();o.clear()}),e.texture=(n,a=!1)=>{if(o.has(n))return o.get(n);const i=globalThis.document?.createElementNS?s.load(n):new Gr;return a||(i.colorSpace=Ht),i.wrapS=i.wrapT=Xt,i.anisotropy=4,o.set(n,i),i}}function t0(e){const t=new gt({vertexColors:!0});if(Qi(e,t),e.gorge)return Hh(t,e),t;if(e.steppe)return Gh(t,e),t;if(e.survey&&!e.alpine)return qh(t,e),t;const o=e.forest?e.texture("/ground/mossy_rock_diff.webp"):e.texture("/ground/cliff_side_diff.webp"),s=e.forest?e.texture("/ground/mossy_rock_nor_gl.webp",!0):e.texture("/ground/cliff_side_nor_gl.webp",!0),n=e.forest?null:e.texture("/ground/aerial_grass_rock_diff.webp"),a=e.forest?Xh(e):null,i=e.survey?b1(e):null;return t.map=e.forest?e.texture("/ground/leaves_forest_ground_diff.webp"):e.alpine?n:e.texture("/ground/grass_ground_diff.webp"),t.normalMap=e.forest?e.texture("/ground/leaves_forest_ground_nor_gl.webp",!0):e.alpine?e.texture("/ground/aerial_grass_rock_nor_gl.webp",!0):e.texture("/ground/grass_ground_nor_gl.webp",!0),t.normalScale.setScalar(.81),t.onBeforeCompile=r=>{if(ft(r,e),Dt(r,e),Object.assign(r.uniforms,{bedrock:{value:o},bedrockNormal:{value:s},meadow:{value:n},tintGround:{value:e.forest?new Z(.69,.75,.66):e.alpine?new Z(1.13,1.31,1.35):new Z(1.23,1.56,1.24)}}),i)return y1(r,e,i);if(a)return Kh(r,a);r.fragmentShader=`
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
    `)},t.customProgramCacheKey=()=>e.survey?"carpathian-hills":e.forest?"mossy-cut":"lowland",t}function e0(e,t,o){if(e.track.layby)return;const s=new gt({vertexColors:!0}),n=new Map,a=new Map,i=new vt(e.gorge?4279340:e.forest?4077606:e.alpine?6315573:8747580),r=new vt(e.alpine?6448488:5460038),h=new vt,f=l=>Math.max(1,l.n/4);for(const l of t.values()){const{i:c,j:p,h:d,n:u}=l;if(!e.survey&&u<=2)continue;const m=f(l),g=ut/m,v=u/m,x=zt(Math.floor(c/16),Math.floor(p/16));n.has(x)||n.set(x,{pos:[],idx:[],col:[],norm:[]});const w=n.get(x),{pos:y,col:b,norm:k}=w,M=y.length/3,z=o.get(zt(c,p)),C=z.batch.norm;a.set(zt(c,p),{i:c,j:p,base:M,batch:w,n:m});for(let S=0;S<=m;S++)for(let _=0;_<=m;_++){const P=c*ut+_*g,A=p*ut+S*g,D=(_+S*(u+1))*v;let F=d[D];if((!_||_===m)!=(!S||S===m)){const L=!_||_===m,j=t.get(zt(c+(L?_?1:-1:0),p+(L?0:S?1:-1)));if(j&&f(j)<m){const B=m/f(j),U=(L?S:_)%B,N=v*(L?u+1:1);F=ot(d[D-U*N],d[D+(B-U)*N],U/B)}}const T=(z.base+D)*3;k.push(C[T],C[T+1],C[T+2]);const R=Math.hypot(C[T],C[T+2])/C[T+1];h.copy(i).lerp(r,H(.3,.96,R)),h.multiplyScalar(.63+.43*W(P*.047,A*.047)),y.push(P,F-.07,A),b.push(h.r,h.g,h.b)}}Zi(a,zt);for(const{pos:l,idx:c,col:p,norm:d}of n.values()){const u=new st(dt(l,c,p,null,d),s);u.name="Slope reflection",u.layers.set(pt),e.put(u,e.survey?4600:245,!0)}}function o0(e){const{track:t,alpine:o,forest:s}=e;e.gorge=t.id==="bicaz",e.steppe=t.id==="dobrogea",e.steppe&&(e.waterLevel=.91-t.startAltitude);const n=Jh(e),a=new Map,i=new Map;if(e.andes&&e.survey)return Qi(e,e.trackTextures=new Ir),bf(e,n.nearest);const r=t.layby?null:Qh(t);r&&(e.control=r,r.clear=(_,P,A=0)=>r.nearby(_,P)&&r.extent(n.nearest(_,P))<A);const h=t.id==="apuseni"&&!t.layby;(s||e.gorge)&&t.bridge&&(e.creek=qr(t),s&&(e.plots=Er(t)));const{creek:f}=e,l=new Set,c=new Set,p=new Set;function d(_,P,A){for(let D=Math.floor((P.x-A)/ut);D<=Math.floor((P.x+A)/ut);D++)for(let F=Math.floor((P.z-A)/ut);F<=Math.floor((P.z+A)/ut);F++)_.add(zt(D,F))}for(const _ of e.plots?.sites||[])d(c,_,_.kind==="stack"?7:12);if(r)for(const _ of[0,t.length])d(c,t.sample(_),26);for(const _ of r?.bays||[])d(c,_,19);if(t.falls){e.cascade=Wr(t);for(let _=0;_<e.cascade.rows.length;_+=13)d(p,e.cascade.rows[_].center,5)}e.farFromRoad=()=>!1;const u=h?e.hamlet=Of(t,n.elevation):null;if(u)for(const _ of u.sites)d(c,_,12),_.present&&d(c,_.entry,9);if(f)for(const _ of f.rows)d(l,_,25),d(c,_,6.6);function m(_,P){let A=n.elevation(_,P);if(r&&(A=r.grade(_,P,A,n.nearest)),e.cascade)return e.cascade.carve(_,P,A);if(u&&u.near(_,P))return u.height(_,P,A,n.nearest(_,P));if(!f)return A;const D=l.has(zt(Math.floor(_/ut),Math.floor(P/ut)));if(!D&&!e.plots?.clear(_,P,5))return A;const F=n.nearest(_,P);return e.plots&&(A=e.plots.height(_,P,A,F)),D?f.channel(_,P,A,F):A}const g=e.survey?3590:o?1110:s?385:785,v=t0(e),x=t.sample(0);let w=x.x,y=x.x,b=x.z,k=x.z;const M=t.layby?80:gs+6;for(let _=-M;_<t.length+M+20;_+=12){const P=t.sample(_);w=Math.min(w,P.x),y=Math.max(y,P.x),b=Math.min(b,P.z),k=Math.max(k,P.z)}const z=(_,P)=>Math.max(w-_,_-y,b-P,P-k);e.farFromRoad=(_,P)=>z(_,P)>342;for(let _=Math.floor((w-g)/ut);_<(y+g)/ut;_++)for(let P=Math.floor((b-g)/ut);P<(k+g)/ut;P++){const A=z((_+.5)*ut,(P+.5)*ut),D=e.survey&&A>370?A:n.coarse(_+.5,P+.5).d;if(D>g)continue;const F=o&&e.survey?.incise,T=p.has(zt(_,P))?128:c.has(zt(_,P))||F&&D<27?64:D<48?32:D<86?16:D<(F?612:164)?8:D<(F?1675:e.survey?615:327)?4:D<(F?2580:2070)?2:1;a.set(zt(_,P),{i:_,j:P,n:T,step:ut/T,h:new Float32Array((T+1)*(T+1))})}for(const _ of a.values()){const{i:P,j:A,n:D,step:F,h:T}=_;for(let R=0;R<=D;R++)for(let L=0;L<=D;L++)T[L+R*(D+1)]=m(P*ut+L*F,A*ut+R*F)}function C(_,P){const A=Math.floor(_/ut),D=Math.floor(P/ut),F=a.get(zt(A,D));if(!F)return m(_,P);const{h:T,n:R,step:L}=F,j=(_-A*ut)/L,B=(P-D*ut)/L,U=Math.min(R-1,Math.floor(j)),N=Math.min(R-1,Math.floor(B)),V=j-U,G=B-N,q=U+(R+1)*N;return V+G<=1?T[q]*(1-V-G)+T[q+1]*V+T[q+R+1]*G:T[q+R+2]*(V+G-1)+T[q+1]*(1-G)+T[q+R+1]*(1-V)}for(const _ of a.values()){const{i:P,j:A,n:D,h:F}=_;for(const[T,R]of[[-1,0],[1,0],[0,-1],[0,1]]){const L=a.get(zt(P+T,A+R));if(!L||L.n>=D)continue;const j=D/L.n,B=(T===1?D:0)+(R===1?D*(D+1):0),U=T?D+1:1;for(let N=1;N<D;N++)if(N%j){const V=B+U*(N-N%j);F[B+U*N]=ot(F[V],F[V+U*j],N%j/j)}}}const S=new Map;for(const _ of a.values()){const{i:P,j:A,n:D,step:F,h:T}=_,R=D===1?22:D===2?12:D>=64?2:5,L=zt(Math.floor(P/R),Math.floor(A/R))+R*1e8;i.has(L)||i.set(L,{pos:[],idx:[],col:[],uv:[],norm:[],yard:[]});const j=i.get(L),{pos:B,col:U,uv:N,norm:V,yard:G}=j,q=B.length/3;S.set(zt(P,A),{i:P,j:A,n:D,base:q,batch:j});for(let I=0;I<=D;I++)for(let O=0;O<=D;O++){const Y=O+(D+1)*I,E=P*ut+O*F,$=A*ut+I*F,J=O===0?-1:O===D?1:0,tt=I===0?-1:I===D?1:0;let K=F;J&&(K=Math.min(K,a.get(zt(P+J,A))?.step??K)),tt&&(K=Math.min(K,a.get(zt(P,A+tt))?.step??K)),J&&tt&&(K=Math.min(K,a.get(zt(P+J,A+tt))?.step??K));const rt=J||tt,it=rt?C(E-K,$):T[Y-1],wt=rt?C(E+K,$):T[Y+1],ht=rt?C(E,$-K):T[Y-D-1],Lt=rt?C(E,$+K):T[Y+D+1],kt=(wt-it)/(2*K),Et=(Lt-ht)/(2*K),xt=Math.sqrt(kt*kt+Et*Et),se=1/Math.sqrt(1+xt*xt);V.push(-kt*se,se,-Et*se);let Bt=W(E*.033,$*.033);if(e.cascade){const Rt=e.cascade.relative(E,$);if(Rt){const So=1-H(Rt.width+.42,Rt.width+3.46,Math.abs(Rt.cross)),Gn=H(5.05,6.45,Math.abs(Rt.u))*H(-45,-31,Rt.u)*(1-H(63,80,Rt.u));Bt-=1.88*So*Gn}}e.steppe?Bt=K<=6?Math.min(14,n.nearest(E,$).d):14:!s&&!o&&!e.gorge&&(Bt=.2*Bt+.8*W(Math.floor((E+.4*$)/27),Math.floor(($-.4*E)/73)));const xe=e.survey?xt:H(o?.47:.38,o?1.07:.95,xt+.45*(W(.13*E,.13*$)-.5));let bt=(.79+.41*W(E*.11,$*.11))*(.82+.37*W(E*.011,$*.011));if((o||e.gorge)&&K<3&&xt>.26){const Rt=T[Y]*4-it-wt-ht-Lt;bt*=nt(1+.25*Rt/K,.46,1.21)}const Nt=s?2.45:o?7.3:5.7;N.push((E+T[Y]*.43)/Nt,(-$+T[Y]*.24)/Nt),B.push(E,T[Y],$),U.push(xe,Bt,bt),u&&e.survey&&(u.near(E,$)?G.push(...u.features(E,$)):G.push(4,0,0,1))}}Zi(S,zt);for(const _ of i.values()){const P=dt(_.pos,_.idx,_.col,_.uv,_.norm);_.yard.length&&P.setAttribute("yard",new yt(_.yard,4));const A=new st(P,v);A.receiveShadow=!0,e.put(A,e.survey?5e3:g,!0)}e.ground=C,e.nearest=n.nearest,e0(e,a,S)}const Te=1024,Cs=Te-1,Ps=10,s0=()=>({s:0,x:0,scrub:0,liquid:0,at:0,defined:!1});class Wn{constructor(){const t=this.data=new Float32Array(Te*16);this.rows=new Int32Array(Te),this.map=new Gt(t,Te,4,oi,ds),this.map.wrapS=Xt,this.map.minFilter=this.map.magFilter=xn,this.window=new mt,this.uniforms={tyrePaths:{value:this.map},trackWindow:{value:this.window}},this.previous=Array.from({length:4},s0),this.clear()}twin(){const t=new Wn;return t.uniforms=this.uniforms,t}show(){this.uniforms.tyrePaths.value=this.map,this.uniforms.trackWindow.value=this.window}clear(){this.center=null,this.lastTime=-1,this.data.fill(-1),this.rows.fill(-1e5);for(const t of this.previous)t.defined=!1;this.map.needsUpdate=!0}invalidate(t){const o=t&Cs;if(this.rows[o]!==t){this.rows[o]=t;for(let s=0;s<4;s++){const n=(o+s*Te)*4;this.data[n+1]=-1}}}update(t,o){if(!o.tyres)return;const s=o.time,n=Math.round(t*Ps);if((s<this.lastTime||Math.abs(n-(this.center??n))>Te/2)&&this.clear(),this.window.set(t,s),s===this.lastTime&&n===this.center)return;const a=o.tyres===this.contacts||o.penalty!==void 0&&o.penalty===this.penalty;if(this.penalty=o.penalty,this.contacts=o.tyres,this.center!==null){const r=Math.sign(n-this.center);for(let h=this.center;h!==n;h+=r)this.invalidate(h+r*(Te/2))}const i=this.data;for(let r=0;r<4;r++){const h=o.tyres[r],f=this.previous[r],l=h.station;if(l==null||!Number.isFinite(h.across))continue;const c=h.across,p=l*Ps,d=p-f.s,u=Math.abs((h.vx??0)-h.speed)+Math.abs(h.vy??0)*.72,m=lt((h.normal-.091)*1.46,0,1),g=ze.smoothstep(u,.88,7.1),v=m*(g*(1-h.loose*.57)+h.loose*(.51+.26*h.wet)),x=m*(.38*h.wet+.62*h.water)*lt((o.speed-3)/46,0,1);if(a&&f.defined&&Math.abs(d)<115&&s-f.at<.29&&Math.abs(d)>1e-4){const y=Math.sign(d),b=y>0?Math.floor(f.s)+1:Math.ceil(f.s)-1;for(let k=b;y*(p-k)>=0;k+=y){this.invalidate(k);const M=((k&Cs)+r*Te)*4,z=lt((k-f.s)/d,0,1),C=he(f.x,c,z),S=i[M+1]>=0&&Math.abs(i[M]-C)<.04?i[M+2]:0;i[M]=C,i[M+1]=he(f.at,s,z),i[M+2]=Math.max(S,he(f.scrub,v,z)),i[M+3]=he(f.liquid,x,z)}}f.s=p,f.x=c,f.scrub=v,f.liquid=x,f.at=s,f.defined=!0}this.lastTime=s,this.center=n,this.map.needsUpdate=!0}dispose(){this.map.dispose()}}const n0=`
  uniform highp sampler2D tyrePaths;
  uniform vec2 trackWindow;
  vec3 readPath(vec2 at,float width){
    float along=at.y*${Ps}.;
    float weight=1.-smoothstep(27.,48.,abs(at.y-trackWindow.x));
    vec3 strongest=vec3(0.);
    if(weight<=.001)return strongest;
    int base=int(floor(along));
    float phase=fract(along);
    for(int i=0;i<4;i++){
      vec4 a=texelFetch(tyrePaths,ivec2(base & ${Cs},i),0);
      vec4 b=texelFetch(tyrePaths,ivec2((base+1) & ${Cs},i),0);
      if(min(a.y,b.y)<0.||abs(a.x-b.x)>.46||abs(a.y-b.y)>.41)continue;
      vec4 tap=mix(a,b,phase);
      float age=max(0.,trackWindow.y-tap.y);
      float sx=(a.x-b.x)*${Ps}.;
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
`,a0={asphalt:["/road/asphalt_02_diff.webp","/road/asphalt_02_nor_gl.webp","/road/road_damaged_2_diff.webp","/road/road_damaged_2_nor_gl.webp","/road/worn_asphalt_diff.webp","/road/worn_asphalt_nor_gl.webp"],mixed:["/road/asphalt_02_diff.webp","/road/asphalt_02_nor_gl.webp","/road/rocky_trail_diff.webp","/road/rocky_trail_nor_gl.webp","/road/leaf_scattered_gravel_diff.webp","/road/leaf_scattered_gravel_nor_gl.webp"],gravel:["/road/brown_mud_rocks_01_diff.webp","/road/brown_mud_rocks_01_nor_gl.webp","/road/rocky_trail_diff.webp","/road/rocky_trail_nor_gl.webp","/road/leaf_scattered_gravel_diff.webp","/road/leaf_scattered_gravel_nor_gl.webp","/road/mud_forest_diff.webp","/road/mud_forest_nor_gl.webp"]};function i0(){const t=new Uint8Array(1048576),o=et(1312);for(let n=0;n<512;n++)for(let a=0;a<512;a++){const i=4*(a+n*512),r=a/512,h=n/512;let f=0,l=.49;for(let c=4;c<=256;c*=2,l*=.52)f+=W(r*c,h*c,c-1)*l;t[i]=255*f,t[i+1]=255*W(r*8,h*8,7),t[i+2]=255*W(r*32,h*32,31),t[i+3]=255*o()}const s=new Gt(t,512,512);return s.wrapS=s.wrapT=Xt,s.minFilter=oe,s.magFilter=_t,s.generateMipmaps=!0,s.needsUpdate=!0,s}const r0=`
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
`,c0=`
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
`,l0=`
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
`,f0=`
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
`;function h0(e,t){const o=new vo(e.loader),s=a0[e.andes&&e.track.surface!=="asphalt"?"mixed":e.track.surface].map((f,l)=>{const c=o.load(f);return c.wrapS=c.wrapT=Xt,c.anisotropy=l<2?8:4,l%2===0&&(c.colorSpace=Ht),c}),n=i0();let a;if(t&&!e.track.layby){const{bytes:f,width:l,height:c}=Kr(e.track);a=new Gt(f,l,c,Go),a.minFilter=a.magFilter=_t,a.needsUpdate=!0}const i=e.paths=e.track.layby?null:new Wn,r=new Mt({map:s[0],normalMap:s[1],vertexColors:!0,normalScale:new mt().setScalar(e.forest?.74:.82),roughness:e.forest?.91:.84,metalness:0});r.defines={...r.defines},t&&(r.defines.RAIN=1),e.gravel&&(r.defines.GRAVEL=1),e.steppe&&(r.defines.LOESS=1),e.track.layby&&(r.defines.UNMARKED=1),e.alpine&&(r.defines.CENTRE_LINE=1),e.gorge&&(r.defines.TUNNEL=1),e.andes&&(r.defines.ANDES=1);const h=e.andes?e.trackMaterials.loose():[];return h.length&&(r.defines.LOOSE=h.map(f=>"slice=="+f.toFixed(1)).join("||")),r.onBeforeCompile=f=>{Dt(f,e,.76),i&&Object.assign(f.uniforms,i.uniforms),Object.assign(f.uniforms,e.lampUniforms,{weatherWetness:{value:e.climate.wetness},bridgeSpan:{value:new mt(...e.track.bridge||[1e5,-1e5])},silt:{value:s[6]},siltN:{value:s[7]},gallerySpan:{value:new mt(...e.track.gallery||[1e5,-1e5])},repairs:{value:s[2]},repairNormals:{value:s[3]},debris:{value:s[4]},debrisNormals:{value:s[5]},weather:{value:n},halfWidth:{value:e.andes?60:e.track.width*.5}}),t&&(Object.assign(f.uniforms,t.uniforms),f.vertexShader=`varying vec2 roadGrade;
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
 vPave=pave;`)),a&&(f.uniforms.ponds={value:a}),f.fragmentShader=Zr(e)+r0+(a?Qr:"")+(i?n0:"")+f.fragmentShader.replace("#include <map_fragment>",c0).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=mix(roughness+.13*(fine.b-.5),.29+.17*fine.r,wet);
        #ifdef GRAVEL
          roughnessFactor+=.22*(1.-rut*.52);
          roughnessFactor=mix(roughnessFactor,.24,joint);
        #endif
        roughnessFactor=clamp(mix(roughnessFactor,.093+.048*fine.r,water)+.1*paint,.085,1.);
      `).replace("#include <normal_fragment_maps>",l0).replace("#include <opaque_fragment>",f0+`
#include <opaque_fragment>`)},r.addEventListener("dispose",()=>{i?.dispose(),a?.dispose();for(const f of s.slice(2))f.dispose();n.dispose()}),r}function Ji(e,t,o,s,n){const{bowl:a,rim:i,depth:r,lip:h}=ec(e,t,o,n),f=s-r+h,l=a>0?H(-.002,.005,e.level-f):0;return{y:a>0?Math.max(f,Math.min(s,e.level)):f,bowl:a,rim:i,pool:l}}function Fa(e,t,o,s,n,a){const i=e.slice();for(const r of t)for(let h=-14;h<=14;h++){const f=r[o]+h*r[s]*.12;f>n+.003&&f<a-.003&&!e.some(l=>Math.abs(l-f)<.002)&&i.push(f)}return i.sort((r,h)=>r-h),i.filter((r,h)=>!h||r-i[h-1]>.002)}function d0(e,t,o,s){const n=s-t.length;let a=0,i=0;for(;a+1<t.length||i+1<o.length;)i+1===o.length||a+1<t.length&&t[a]+t[a+1]<=o[i]+o[i+1]?(e.push(n+a,n+a+1,s+i),a++):(e.push(s+i,n+a,s+i+1),i++)}function u0(e,t,o){const{track:s,gravel:n}=e,a=et(Math.round(1024*o.s)),i=s.width*.5;function r(f,l){const c=o.d+Math.cos(f)*l*o.a,p=o.s+Math.sin(f)*l*o.b,d=X(s.sample(p),c,qo(c,p,i,n)),u=Ji(o,c,p,d.y,n);return d.y=u.y,u.pool>.25?null:d}const h=Math.round(24+180*o.depth);for(let f=0;f<h;f++){const l=a()*Math.PI*2,c=r(l,.78+a()**1.5*.92);if(!c)continue;const p=.005+a()**2*.026,d=Q(n?9532502:7829109,.23+a()**2*1.14),u=t.pos.length/3;t.pos.push(c.x,c.y+p*.7,c.z),t.col.push(d.r,d.g,d.b);for(let m=0;m<4;m++){const g=l+m*Math.PI*.5,v=p*(.55+.67*a());t.pos.push(c.x+Math.cos(g)*v,c.y-.002,c.z+Math.sin(g)*v),t.col.push(d.r*.43,d.g*.43,d.b*.43),t.idx.push(u,u+(m+1)%4+1,u+m+1)}}if(!n)for(let f=0;f<5;f++){let l=a()*Math.PI*2;const c=.26+a()*.61;let p;for(let d=0;d<=6;d++){l+=(a()-.5)*.117;const u=r(l,1.02+d*c/6);if(!u)break;const m=t.pos.length/3,g=.008*(1-d/6);for(const v of[-1,1])t.pos.push(u.x+Math.sin(l)*g*v,u.y+.0027,u.z+Math.cos(l)*g*v),t.col.push(.013,.012,.011);p!==void 0&&t.idx.push(p,p+1,m,m,p+1,m+1),p=m}}}function p0(e){const{track:t,gravel:o}=e,s=t.width*.5,n=e.shallows=e.climate.wetness>0?new Hr(t):null,a=h0(e,n);if(e.andes)return Mf(e,a,n);const i=Xr(t,!!n),r=et(1321),h=new gt({vertexColors:!0,side:ct}),f=o?36:14,l=Array.from({length:f+1},(d,u)=>s*(2*u/f-1)),c=[-s-2.4,-s-1.6,-s-.93,-s-.32,...l,s+.32,s+.93,s+1.6,s+2.4];function p(d,u){const m=[],g=[],v=[],x=[],w=[],y=[],b=[],k=i.filter(A=>A.s+A.b*1.72>=d&&A.s-A.b*1.72<=u),M=Fa(Array.from({length:u-d+1},(A,D)=>d+D),k,"s","b",d,u);for(const A of t.bridge||[])for(const D of[-.25,-.15,-.095,-.048,.048,.095,.15,.25])A+D>d&&A+D<u&&M.push(A+D);t.bridge&&M.sort((A,D)=>A-D);const z={pos:[],idx:[],col:[]};let C;for(const A of M){const D=t.sample(A),F=k.filter(L=>Math.abs(L.s-A)<L.b*1.71),T=F.length?Fa(c,F,"d","a",-s,s):c;C&&d0(g,C,T,m.length/3),C=T;for(const L of T){const j=Math.abs(L)<=s?4+(L/s+1)*f*.5:c.indexOf(L),B=X(D,L),U=Math.abs(L)-s,N=Jr(A,L,s,o);if(t.layby){const q=((L+1.44-.13*Math.sin(1.6*A))/1.37)**2+((A-1.08)/4.2)**2;N.level+=.024+.239*(1-H(.34,1.32,q)),N.height*=.27}if(y.push(N.rut,N.level,N.trace),n){const q=Math.cos(D.heading),I=Math.sin(D.heading),O=D.bank-(t.layby?0:.04*L/(s*s));b.push(-q*O-I*D.slope,q*D.slope-I*O)}if(U>0){const q=qo(Math.sign(L)*s,A,s,o),I=t.bridge,O=I?H(-1.5,0,Math.min(A-I[0],I[1]-A)):0,Y=ot(U,.68*U,O);O>0&&B.copy(X(D,Math.sign(L)*(s+Y))),B.y=ot(B.y+q-.028*Y,e.ground(B.x,B.z)-.04,H(.5,2.22,Y)*(1-O))}else B.y+=N.height+tc(t,A);const V=Q(16777215,.82+W(A*.08,j*.65)*.23+W(A*.38,j*.76)*.12);if(U>0&&V.lerp(Q(o?6904384:10196321),H(.45,2.3,U)*.85),o){const q=W(A*.062+L*.11,L*.21-A*.028),I=H(.15,.83,W(A*.017,1));V.multiplyScalar(.96+.12*W(A*.2,j)-.42*q*I)}const G=F.find(q=>Math.abs(L-q.d)<1.68*q.a);if(G){const q=Ji(G,L,A,B.y,o),I=e.ground(B.x,B.z)+.004;B.y=Math.max(Math.min(I,B.y),q.y),w.push(q.bowl,q.rim,q.pool)}else w.push(0,0,0);m.push(B.x,B.y,B.z),v.push(V.r,V.g,V.b),x.push(L,A)}if(!Number.isInteger(A))continue;const R=(o?12:5)*W(A*.14,12);for(let L=0;L<R;L++){const j=r()<.5?1:-1,B=j*(s+.18-r()**2*(o?1.15:.49)),U=Math.min(s,Math.abs(B))*j,N=r()-.5,V=X(D,B,qo(U,A,s,o)+.008,N),G=o&&r()<.65,q=Q(G?r()<.65?9986343:11632950:8747113,.44+r()*.84),I=(.011+r()**2*.038)*(G?1.6:1),O=r()*6.28,Y=Math.sin(O)*I,E=Math.cos(O)*I;if(k.some(J=>Math.hypot((A+N-J.s)/J.b,(B-J.d)/J.a)<1.17))continue;const $=z.pos.length/3;for(const[J,tt,K]of[[-1,0,0],[.1,.56,0],[.05,0,G?.14:.45],[1,0,.03],[-.1,-.46,0]]){const rt=K>0?1:.64;z.pos.push(V.x+Y*J+E*tt,V.y+K*I,V.z+E*J-Y*tt),z.col.push(q.r*rt,q.g*rt,q.b*rt)}z.idx.push($,$+1,$+2,$+1,$+3,$+2,$+3,$+4,$+2,$+4,$,$+2)}}for(const A of k)A.s>=d&&A.s<u&&u0(e,z,A);const S=dt(m,g,v,x);S.setAttribute("bed",new yt(y,3)),n&&S.setAttribute("grade",new yt(b,2)),S.setAttribute("damage",new yt(w,3));const _=new st(S,a);_.name="Road surface",_.receiveShadow=!0,e.put(_,e.range,!0);const P=new st(dt(z.pos,z.idx,z.col),h);P.receiveShadow=!0,e.put(P,42)}for(let d=-82;d<t.length+88;d+=184)p(d,Math.min(t.length+88,d+184));t.layby||(p(-gs,-82),p(t.length+88,t.length+gs)),o||m0(e)}function m0(e){const t=[],o=[],s=[];for(const r of e.track.notes){if(r.severity>4)continue;const h=e.rand,f=r.dir==="right"?1:-1,l=f*(.4+h()*.86),c=r.s-5-h()*9,p=8+Math.round(h()*28);for(let d of[-1,1])for(let u=0;u<=p;u++){const m=u/p,g=d*.694+l*(H(.05,1,m)-.73)+f*.08*m,v=e.track.sample(c+u);for(const y of[-1,1]){const b=g+.088*y,k=X(v,b,.007+qo(b,c+u,e.track.width*.5,!1));t.push(k.x,k.y,k.z),s.push(y>0?1:0,m)}const x=t.length/3-4,w=e.track.potholes?.some(y=>Math.abs(y.s-(c+u-.5))<y.b+.5&&Math.abs(y.d-g)<y.a+.14);u&&!w&&o.push(x,x+1,x+2,x+1,x+3,x+2)}}if(!t.length)return;const n=me(32,128,(r,h,f)=>{for(let l=0;l<f;l++)for(let c=0;c<h;c++){const p=(.46+Math.sin(l*Math.PI/f)*.54)*Math.min(1,l/12,(f-l)/25)*Math.sin(c*Math.PI/h)**.32;r.fillStyle="rgba(16,14,12,"+p*(c%7===0?.34:.9)+")",r.fillRect(c,l,1,1)}},!1),a=new re({map:n,transparent:!0,opacity:.22,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),i=new st(dt(t,o,null,s),a);e.group.add(i)}const g0=[[22,62,87,49],[26,60,88,47],[22,61,89,70],[42,94,82,44],[18,28,100,77],[18,89,79,34],[18,67,99,69],[63,82,91,91],[18,100,68,30],[61,96,65,24],[18,88,88,37],[18,80,96,58],[18,81,93,74],[20,20,100,75],[45,77,73,73],[61,83,81,72]];function Ds(e){if(!e)return new Ut(1,1.42).translate(0,.577,0);const t=new Ut(1,1.42,1,3),o=[1.075,.6,.2,-.12],s=t.attributes.position;for(let n=0;n<s.count;n++)s.setY(n,o[n>>1]);return t}const x0=g0.map(e=>new Ct(...e).multiplyScalar(.01));function v0(e,t,o){o&&(e.uniforms.crownWidths={value:x0});const s=o?`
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
    `)}function b0(e){const t=et(845809),o=[],s=368,{route:n}=e.survey,a=[];if(n){const i=1100+s*.71,[r,h,f,l]=n.bounds.map(c=>Math.floor(c/s));for(let c=r-4;c<=h+4;c++)for(let p=f-4;p<=l+4;p++)n.distance((c+.5)*s,(p+.5)*s)<i&&a.push([c,p])}else for(let i=-4;i<4;i++)for(let r=-11;r<4;r++)a.push([i,r]);for(const[i,r]of a){const h=[],f=i*s,l=r*s,c=41,p=s/c;for(let d=0;d<c;d++)for(let u=0;u<c;u++){const m=f+(u+t())*p,g=l+(d+t())*p,v=n?n.distance(m,g):Math.hypot(m,Math.max(0,g,-g-2600));if(v>(n?1100:1530)||n&&v<250||e.survey.green&&!e.survey.green(m,g))continue;const x=Xi(e.survey,m,g),w=W(.014*m,.017*g),y=H(.3,.86,x+.26*w),b=H(.65,.89,w)*(.27+.6*W(.061*m,.056*g));if(t()>y+b)continue;const k=!n&&v<309?e.nearest(m,g).d:v;if(k<127||t()>(n?H(245,300,k):H(127,203,k)))continue;const M=(8.6+7.61*w+6*x+7*t())*(.78+.22*y),z=Q(e.andes?w>.55?6257214:4941112:w>.58?6055996:5661004,.51+.57*t()),C=e.trees?.length>=14,S=e.andes?t()<.5?4:t()<.6?6:0:C&&t()<.72?t()<.533?8:t()<.68?9:10:t()<.48?0:t()<.67?1:2,_=e.ground(m,g)-.35,P=M*((C?1.03:1.17)+.54*t());e.survey.hills&&ki(e.survey.hills,m,g,_+M)||h.push({x:m,y:_,z:g,h:M,pigment:z,width:P,kind:S,a:t()})}h.length&&o.push(h)}return o}function y0(e,t,o){const s=new Pt;for(const n of b0(e)){const a=Ds(e.trees?.length>=14),i=new Qe(new Float32Array(n.length*2),2);a.setAttribute("cell",i);const r=new Jt(a,o,n.length);for(let h=0;h<n.length;h++){const f=n[h],l=f.width*t[f.kind].aspect;i.setXY(h,f.kind%2*4+Math.floor(f.a*4),Math.floor(f.kind/2)),s.set(l,0,.039*f.h,f.x,0,f.h,0,f.y,0,0,0,f.z,0,0,0,1),r.setMatrixAt(h,s),r.setColorAt(h,f.pigment)}r.computeBoundingSphere(),r.layers.enable(pt),r.name="Mărișel • distant spruce",r.renderOrder=-9,e.put(r,1410,!0)}}function w0(e){const t=[[.42,.82,.59],[2.67,1,.48],[4.4,.74,.72]];let o=0,s=1;function n(r,h){const f=[],l=[],c=[],p=[],{position:d,color:u,uv:m}=r.attributes;for(const[g,v,x]of t){const w=f.length/3,y=Math.cos(g),b=Math.sin(g);for(let k=0;k<d.count;k++){const M=d.getX(k),z=d.getY(k),C=d.getZ(k),_=x*(1-(1-z)**3)+M*1.12,P=C*1.28+.09*z*z,A=y*_-b*P,D=b*_+y*P,F=v*z*(.36+.64*z)-.01;o=Math.max(o,Math.hypot(A,D)),h&&(s=Math.min(s,F)),f.push(A,F,D);const T=.58+.52*H(.06,.84,F);l.push(u.getX(k)*T,u.getY(k)*T,u.getZ(k)*T),c.push(m.getX(k),m.getY(k))}for(const k of r.index.array)p.push(w+k)}return dt(f,p,l,c)}const a=n(e.wood,!1),i=n(e.crown,!0);return{wood:a,crown:i,aspect:2.08*o,foot:s,layered:!0,atlas:e.atlas}}function M0(e,t,o){const s=et(1367),{track:n,ground:a}=e,i=n.width*.5,r=(h,f,l,c,p)=>{const d=X(f,l*c,0,(s()-.5)*7.89),{x:u,z:m}=d;if(n.gallery&&h>n.gallery[0]-4&&h<n.gallery[1]+4&&l<14||h<26&&l<i+5.23||h>n.length-14&&l<i+6.46||e.cascade?.clear(u,m,3.8))return;const g=a(u,m),v=Math.hypot(a(u+1.1,m)-g,a(u,m+1.1)-g)/1.1;if(v>1.16)return;const x=W(m*.028+3*u*.004,g*.01),w=W(u*.068,m*.077)*.6+.4*W(u*.026,m*.019),y=W(u*.18,m*.213),b=w+.21*y-.25*v+.081*s(),k=n.startAltitude+g,M=1-H(1671,1789,k+52*(x-.51));if(p&&M<.23)return;if(l>13&&x>.41&&M>.12&&s()<M**.76&&b>.225){const D=1.28+M*(3.74+12.81*s());if(!o(u,m,.67+.097*D))return;const F=D<4.2?9:s()<.46?3:s()<.78?10:s()<.45?13:1,T=Q(w>.57?5728074:5530714,.76+.62*s());t(d,F,D,D*(.78+.49*s()),T);return}if(p||b<.47||l>71||s()>1-H(1911,2070,k))return;const C=.47+(.49+1.91*(b-.47))*(.47+1.11*s()),S=C*(.41+.34*s());if(!o(u,m,.46+.11*S))return;const _=s()<.61,P=_?15:s()<.51?7:14,A=_?y>.43?4742201:6057543:y>.66?8938802:8557378;t(d,P,S,C*(.71+.39*s()),Q(A,(.81+.55*s())*(_?1.32:1.04)))};for(let h=-53;h<n.length+95;h+=3.27){const f=n.sample(h);for(const l of[-1,1])for(let c=0;c<9;c++){const p=i+1.89+64*s()**1.95;r(h,f,p,l,!1)}if(h<1087)for(let l=0;l<15;l++)r(h,f,66+168*s(),Eo(h),!0)}}const Ro=Z,Ke=48,k0=(e,t)=>Math.floor(e/Ke)*65536+Math.floor(t/Ke),io=.8,tr=.064,er=.32,or=.59,z0=e=>nt(e*tr+er,or,1),ja=`clamp(h*${tr}+${er},${or},1.)`,As=128;function S0(e,t,o,s,n,a){const i=new Je,r=new ui(-4,4,o.height/(o.width*.25),0,.1,8);r.position.z=3;const h=new re({map:n,vertexColors:!0,side:ct,alphaTest:.32,toneMapped:!1}),f=a.map(u=>new re({map:u,vertexColors:!0,side:ct,alphaTest:.48,toneMapped:!1})),l=new re({map:s,vertexColors:!0,side:ct,toneMapped:!1});for(const[u,m]of t.entries())if(m)for(let g=0;g<4;g++){const v=new Yt;v.position.set(-3.5+u%2*4+g,Math.floor(u/2)+.094,0),v.scale.set(1/m.aspect,1/1.42,1);for(const[x,w]of[[m.wood,l],[m.crown,m.layered?f[m.atlas]:h]]){const y=new st(x,w);y.rotation.y=g*at/4,v.add(y)}i.add(v)}const c=e.getRenderTarget(),p=e.getClearColor(new vt),d=e.getClearAlpha();try{e.setRenderTarget(o),e.setClearColor(0,0),e.clear(),e.render(i,r)}finally{e.setRenderTarget(c),e.setClearColor(p,d),h.dispose(),l.dispose();for(const u of f)u.dispose()}}function _0(e,t,o,s,n,a){const i=!!e.andes,r=new gt({map:o,side:ct,vertexColors:!0,transparent:!0,forceSinglePass:!0}),h=new gt({map:s,vertexColors:!0,transparent:!0}),f=new re({map:t.texture,side:ct,transparent:!0,forceSinglePass:!0,depthWrite:i,alphaTest:.31}),l=new Yn({map:t.texture,side:ct,transparent:!0,forceSinglePass:!0,colorWrite:!1,alphaTest:.31}),c=new Yn({depthPacking:oc,map:t.texture,side:ct,alphaTest:.31}),p=g=>v0(g,t,e.trees?.length>=14);c.onBeforeCompile=p,l.onBeforeCompile=g=>{p(g),Object.assign(g.uniforms,a),g.vertexShader=`
      uniform int overlapCount;
      uniform vec3 eye;
      uniform float threshold,forestRange;
      varying float strength;
    `+g.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float reach=distance(instanceMatrix[3].xz,eye.xz);
      float h=instanceMatrix[1].y;
      float zone=threshold*${ja};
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
        float zone=threshold*${ja};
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
        `)),v||ft(g,e,x?.93:1.04)}h.onBeforeCompile=g=>d(g,!1,!1),r.onBeforeCompile=g=>d(g,!1,!0);const u=n.map(g=>{const v=r.clone();return v.map=g,v.onBeforeCompile=r.onBeforeCompile,v.customProgramCacheKey=()=>"canopy-sway"+i,v});f.onBeforeCompile=g=>d(g,!0,!1);const m=f.clone();return m.depthWrite=!0,m.onBeforeCompile=g=>d(g,!0,!1,!0),m.customProgramCacheKey=()=>"canopy-depth-colour-"+i+t.height,h.customProgramCacheKey=()=>"conifer-wood"+i,r.customProgramCacheKey=()=>"canopy-sway"+i,f.customProgramCacheKey=()=>"canopy-distance-"+i+t.height,c.customProgramCacheKey=()=>"canopy-shadow-"+t.height,l.customProgramCacheKey=()=>"canopy-depth-"+i+t.height,{crown:r,layers:u,trunk:h,far:f,outer:m,depth:c,silhouette:l}}function C0(e){const{forest:t,alpine:o,track:s,gorge:n,steppe:a}=e,i=et(579+s.length),r=new Map,h=new Map,f=e.trees?.length>=14,l=s.width*.5,c=(g,v)=>Math.floor(g/3)*65536+Math.floor(v/3);function p(g,v,x){const w=c(g,v);for(let y=-1;y<=1;y++)for(let b=-1;b<=1;b++){const k=h.get(w+65536*y+b);if(k&&k.some(M=>(g-M.x)**2+(v-M.z)**2<x**2))return!1}return h.has(w)||h.set(w,[]),h.get(w).push({x:g,z:v}),!0}function d(g,v,x,w,y){const{x:b,z:k}=g;if(a&&e.bales?.some(L=>(L.x-b)**2+(L.z-k)**2<(x>4?9:2.27))||e.cascade?.clear(b,k,1.86)||e.hamlet?.clear(b,k,x>4?1.67:.7)||s.clearView?.(b,k)||e.creek?.clear(b,k)||e.plots?.clear(b,k,.81))return;for(const L of e.sightLines){const j=L.heading,B=b-L.x,U=k-L.z,N=B*Math.sin(j)-U*Math.cos(j);if(N>1.3||N<-11)continue;const V=B*Math.cos(j)+U*Math.sin(j);if(Math.abs(V)<L.width*.5+Math.min(1.7,w*.53))return}const M=(g.perch??e.ground(b,k))-(n?Math.min(.54,.048+.025*x):.014),z=at*i(),C=(i()-.47)*(yn(v)?.087:.19);let S=w*(.79+.41*i());const _=(.73+.54*i())*(v===7?1.18:1),P=e.nearest(b,k);if(e.hamlet&&(Uf(b,k,P,x)||e.hamlet.rails?.clear(b,k,x>4?1.38:.48)))return;if(a){if(f1(P.s,P.lateral)||e.vines?.inside(b,k,x>4?2.45:.73))return;if(x>4){const{s:L,lateral:j}=P,B=L<730?-7.04:L>837&&L<1510||L>2490?7.04:0;if(B&&Math.abs(j-B)<5.4)return}}if(e.control&&e.control.extent(P)<(x>4?1.52:.26))return;if(n&&g.perch===void 0){if(P.s>317&&P.s<414&&P.d<10)return;if(P.s>1070&&P.s<2900){const L=P.s<1958==P.lateral>0;if(P.d<(L?9.32:6.25))return}}const A=v===7||v===14?1.06:x<6?1.58:2.17;if(P.d<l+A&&!s.layby)return;const D=v===15?e.pine:e.trees?.[v];if(D&&!s.layby){if(e.plots&&x>2)for(const j of e.plots.sites){if(j.kind!=="cabin"||Math.abs(j.s-P.s)>43)continue;const B=b-j.x,U=k-j.z,N=j.y+8.81-M;if(N<D.foot*x||M+x<j.y)continue;const V=Math.abs(B*j.u+U*j.v)-6.21,G=Math.abs(B*j.v-U*j.u)-5.29,q=Math.hypot(Math.max(0,V),Math.max(0,G))-.22-Math.abs(C)*Math.min(N,x),I=Math.min(1,q/(Math.max(w,S)*D.aspect*.5));if(I<.38)return;w*=I,S*=I}const L=P.y-M+3.68;if(Math.min(D.foot,.178)*x<L){const j=P.d-l-.26-Math.abs(C)*nt(L,0,x),B=Math.max(w,S)*D.aspect*.5,U=Math.min(1,j/B);if(U<.42)return;w*=U,S*=U,D.foot<.141&&(x*=Math.sqrt(U))}}const F=k0(b,k);r.has(F)||r.set(F,[]);const T=v===4||v===12,R=Q(yn(v)?15390924:T?16775668:16375749,_*(T?1.7:1.04));v!==7&&v<14&&g.perch===void 0&&x>2.65&&P.d<100&&e.course?.post({x:b,y:M,z:k},nt(.013*x,.062,.36),x*.81,"tree"),r.get(F).push({x:b,y:M,z:k,kind:v,h:x,width:w,depth:S,lean:C,a:z,pigment:y,trunk:R})}const u=o?140:t?99:186;function m(g){if(s.layby||g>=0&&g<=s.length)return s.sample(g);const v=s.sample(nt(g,0,s.length)),x=g-v.s;return v.x+=Math.sin(v.heading)*x,v.z-=Math.cos(v.heading)*x,v}if(e.andes&&e.survey)zf(e,d,i,W);else if(!o)for(let g=-133;g<s.length+163;g+=1.83){const v=m(g);for(const x of[-1,1]){const w=t?16:n?13:a?2:7;for(let y=0;y<w;y++){const b=(y+i())/w,k=l+(t?2.16:4)+b*u,M=X(v,k*x,0,(i()-.5)*(7+b*21)),{x:z,z:C}=M,S=W(.016*z,.018*C),_=W(.064*z,.052*C),P=W(g*.009+x*4,5.23+b);if(t){const U=(.32+.36*_+.47*S)*(.68+.46*P);if(i()>U||P<.235&&k<26)continue}else{const U=e.survey?Xi(e.survey,z,C):0;if(a&&(W(.009*z,.025*C)<.65||_<.63||e.ground(z,C)<e.waterLevel+1.4))continue;const N=nt(2.66*S+.66*_-1.19)*(.56+.63*b);if(i()>Math.min(1,.84*N+.89*U+(n?.23:0)))continue}if(e.buildings.some(U=>(M.x-U.x)**2+(M.z-U.z)**2<(U.r+1.6)**2)||(k<34||k>52&&Math.abs(v.curvature)>.017)&&(g<0||g>s.length?Math.hypot(k,Math.max(0,-100-g,g-s.length-110)):e.nearest(z,C).d)<l+(t?2.21:n?2.56:4.71)||!p(z,C,t?2.41:n?3.58:4.12))continue;if(f&&!s.layby){const U=!t&&b<.23,N=W(z*.021+.36,C*.018),V=U&&e.hamlet?.near(z,C),G=a?0:n?.62+.48*S-.34*(1-b):t?.588+.41*_-.254*P-.105*(1-b):V?.11:U?.25+.33*_:.54+.34*S,q=i(),I=i(),O=q<G,Y=O?I<.19?0:I<.33?1:I<.42?2:I<.52?3:I<.723?8:I<.914?9:I<.986?10:13:I<.116?4:I<(V?.41:.636)?6:I<(V?.87:.76)?11:12,E=nt(.48*i()+.32*N+.18*_+.07*S),$=(t?12.4:n?10.3:7.8)+(t?17:15.8)*E,J=O?Y===3?3.2+E*10:Y===9?$*(.41+.56*i()):$:Y===11?3.3+6.6*E:(V?4.7:6.4)+(t?13:10.73)*E,tt=J*(O?.79+.47*i():Y===4?.94+.62*i():.77+.434*i()),K=.61*W(z*.031,C*.037)+.39*i(),rt=(.668+.714*i())*(t?O?.88:1.37:O?.956:1.29),it=O?Y===13?9070397:K>.62?6977098:K>.43?6123855:5466461:n?K>.78?12041561:K>.59?9479746:K>.395?7705665:5732408:a?K>.7?12696945:K>.53?10789974:9016392:t?K>.72?13258258:K>.535?14128935:K>.41?11903794:7768643:K>.78?11825191:K>.59?12031808:K>.395?9605952:6651975;d(M,Y,J,tt,Q(it,rt));continue}const A=t?i()<.76+.47*_-.13*P:i()<nt(_*1.35-.48),D=A?i()<.16?3:i()<(s.layby?.46:.29)?2:i()<.46?1:0:i()>.32?4:6,F=nt(.39*i()+.46*S+.23*_),T=A?D===3?4+F*10:10.8+20*F:t?5+F*13:4+F*12.4,R=T*(A?.79+.47*i():t?.71+.53*i():.88+.77*i()),L=.59*W(z*.031,C*.037)+.41*i(),j=(.63+.59*i())*(t?1:A?.86:1.09),B=A?Q(_>.47?6519656:6912081,j):Q(L>.77?11825704:L>.57?12359222:L>.4?10263362:7899204,j);d(M,D,T,R,B)}}}if(!e.andes)for(let g=-48;g<s.length+70;g+=o?3.5:1.24){const v=m(g);for(const x of[-1,1]){const w=W(.065*g+x*42,.31);if(i()>(o?.52:t?1.25:n?1.49:a?.245:.84)*w)continue;const y=1+Math.floor(i()*(t?4:n?3:2));for(let b=0;b<y;b++){const k=l+1.41+i()**1.21*(t?9:o?6:8),M=X(v,k*x,0,(i()-.5)*5.7);if((g<10&&g>-10||g>s.length-8&&g<s.length+5)&&k<l+5.9||x>0&&g>33&&g<71&&k<l+4.4||e.buildings.some(T=>(M.x-T.x)**2+(M.z-T.z)**2<(T.r+.6)**2))continue;const z=!o&&i()<(t?.38:n?.31:a?0:.095)&&k>l+3,C=o?.22+.74*i():z?1.29+i()*5.28:.67+3.1*w*i(),S=C*(z?1.42:.93+.69*i()),_=W(M.x*.07,M.z*.07)*.74+.26*i(),P=n?_>.73?10333769:_>.58?8757301:_>.29?6982194:5339187:t&&!s.layby?_>.71?14177815:_>.584?14980916:_>.455?11118385:_>.32?9675338:6521907:_>.77?13668657:_>.61?12627266:_>.37?9871938:7702321,A=f&&W(M.x*1.05,M.z*1.73)>.57?14:7,D=o||!f?1.44:z?1.01:A===14?1.32:t?.798:.602,F=Q(z?7702880:o?8618838:P,(.78+.74*i())*D);d(M,z?C<2.8?5:3:A,C,S,F)}}}if(n){const g=(x,w,y,b)=>{const k=b?1.16+4.4*i()**1.4:6.4+12.3*i(),M=i()<(b?.19:y>.74?.87:.42),z=M?b?3:i()<.46?1:8:b?i()<.28?14:7:i()<.43?6:11;p(x,w,b?1.64:3.26)&&d({x,z:w},z,k,k*(M?.67+.44*i():.84+.73*i()),Q(M?5400648:b?i()<.5?7505977:9219387:8363592,.66+.74*i()))};let v=0;for(const x of e.creek.rows){if(v++%2)continue;const w=W(x.length*.044,.51);for(const y of[-1,1]){if(i()>.3+.77*w)continue;const b=y*(x.radius+.44+i()**1.84*8.46);g(x.x+b*x.dx,x.z+b*x.dz,w,Math.abs(b)<x.radius+2.25||i()<.38)}}for(let x=68;x<s.length-50;x+=1.17){const w=s.sample(x);for(const y of[-1,1]){if(x>1050&&x<2900&&y===(x<1958?1:-1))continue;const b=l+1.87+i()**1.23*19.76,k=X(w,b*y),M=e.ground(k.x,k.z),z=Math.hypot(e.ground(k.x+1,k.z)-M,e.ground(k.x,k.z+1)-M);z<2.1&&W(x*.045,b*.16)>.23&&g(k.x,k.z,z,b<7.2||i()<.51)}}}if(a&&f){const g=et(289512);for(const v of e.buildings){const{s:x,lateral:w}=e.nearest(v.x,v.z),y=s.sample(x),b=Math.sign(w),k=Math.abs(w),M=4.26+g(),z=g()<.54?6:11;for(let C=0;C<5;C++)for(let S=-3;S<=3;S++){if(C<2&&Math.abs(S)<2||g()<.27)continue;const _=k+(C-.6)*M+(g()-.5)*1.25,P=X(y,_*b,0,S*M+g()*1.7),{x:A,z:D}=P;if(e.nearest(A,D).d<9.56||e.ground(A,D)<e.waterLevel+1.3||e.buildings.some(R=>(A-R.x)**2+(D-R.z)**2<(R.r+1.9)**2)||!p(A,D,3.38))continue;const F=3.81+g()*2.57+(C===4?2:0),T=g()<.14?12:z;d(P,T,F,F*(.92+.48*g()),Q(T===12?9019472:g()<.57?6847026:9545280,.83+g()*.52))}}}for(const g of e.ledges||[])p(g.x,g.z,2.4)&&d({x:g.x,z:g.z,perch:g.y},i()>.5?9:1,g.h,g.h*(.62+.23*i()),Q(5467717,.7+.81*i()));if(o&&f&&M0(e,d,p),t&&f&&!s.layby){const g=s.sample(s.length);for(let v=0;v<1480;v++){const x=s.length+112+i()*99,w=(i()-.5)*122,y=X(g,w,0,x-s.length);if(!p(y.x,y.z,2.4))continue;const b=16+14*W(.089*w,.047*x)+i()*11,k=i()<.39?8:i()<.28?10:i()<.7?1:0;d(y,k,b,b*(.46+.38*i()),Q(6453084,.46+.32*i()))}}if(s.layby){for(let g=0;g<305;g++){const v=4.26+Math.pow(i(),1.38)*27,x=.31+i()*39-2*v*.26;if(e.nearest(v,x).d<l+1.18||!p(v,x,1.35))continue;const w=12+15*i(),y=Math.floor(3*i());d({x:v,z:x},y,w,w*(.78+i()*.45),Q(6845520,.78+.53*i()))}for(let g=0;g<89;g++){const v=4.54+Math.pow(i(),1.32)*9.2,x=-2+15.2*i();if(e.nearest(v,x).d<l+.97||!p(v,x,.78))continue;const w=.55+2.86*i()**1.7,y=i()<.24,b=y?6714958:i()<.31?13010995:i()<.52?12233805:8491827;d({x:v,z:x},y?5:f?14:7,w,w*(1.12+.55*i()),Q(b,.81+1.39*i()))}}return r}function P0(e){let t=0;for(const o of e.values())t+=o.length;return Math.max(1,t)}function D0(e){e.alpine&&e.trees?.[9]&&(e.pine=w0(e.trees[9]));const t=C0(e),o=e.pine?[1,3,7,9,10,13]:[7],s=Array.from({length:Math.max(e.trees?.length||0,8)},(n,a)=>e.alpine&&!o.includes(a)?null:e.trees?.[a]??ca(a));return e.trees?.length===14&&s.push(ca(7)),e.pine&&s.push(e.pine),e.woodland={beds:t,models:s,cell:Ke},e.woodland}const Ra=160;function A0(e){const t=new Map;for(const o of e.values())for(const s of o){const n=s.kind===7||s.kind>=14,a=Math.floor(s.x/Ra)+" "+Math.floor(s.z/Ra)+(n?" shrub":"");let i=t.get(a);i||t.set(a,i={shrub:n,trees:[]}),i.trees.push(s)}return[...t.values()]}function T0(e,t,o,s){const n=Ds(e.trees?.length>=14),a=new Pt;return A0(t).map(({shrub:i,trees:r})=>{const h=new $t;h.setIndex(n.index);for(const[u,m]of Object.entries(n.attributes))h.setAttribute(u,m);const f=new Qe(new Float32Array(r.length*2),2);h.setAttribute("cell",f);const l=new Jt(h,s.far,r.length),c=new bo,p=new Ro;let d=0;return r.forEach((u,m)=>{const g=u.width*o[u.kind].aspect,v=-Math.sin(u.lean)*u.h;a.set(g,0,v*Math.cos(u.a),u.x,0,u.h,0,u.y,0,0,-v*Math.sin(u.a),u.z,0,0,0,1),l.setMatrixAt(m,a),l.setColorAt(m,u.pigment),f.setXY(m,u.kind%2*4+Math.round(4*u.a/at)%4,Math.floor(u.kind/2)),d=Math.max(d,g+Math.abs(v)+.42*u.h),c.expandByPoint(p.set(u.x,u.y,u.z)).expandByPoint(p.set(u.x,u.y+u.h,u.z))}),l.boundingSphere=c.expandByScalar(d).getBoundingSphere(new An),l.matrixAutoUpdate=!1,l.layers.enable(pt),l.castShadow=!0,l.customDepthMaterial=s.depth,l.name="Stand of trees",e.group.add(l),{o:l,shrub:i}})}function L0(e){const{beds:t,models:o}=D0(e);e.canopy=r1(e,t);const s=e.texture("/ground/fir_tree_01_bark_diff.webp"),n=[];e.trees&&n.push(e.texture("/ground/canopy.webp")),e.trees?.length>6&&n.push(e.texture("/ground/stand.webp"));for(const D of n)D.anisotropy=1;const a=o1(),i=e.alpine?160:be?128:256,r=new Re(8*i,(o.length>8?16:8)*i,{minFilter:oe,magFilter:_t,generateMipmaps:!0,colorSpace:Ht,depthBuffer:!0}),h={overlapCount:{value:0},clearDepth:{value:0},eye:{value:new Ro},threshold:{value:40},windTime:{value:0},forestRange:{value:1270},skyFill:{value:new vt(1,1,1).multiplyScalar(e.climate.leaf)},canopySun:{value:new Ro(...to(e.track)).normalize()},sunStrength:{value:Math.min(1,e.climate.sun*.24)}},f=_0(e,r,a,s,n,h),l=e.survey&&!e.alpine;if(l&&!e.steppe){const D=f.far.clone();D.depthWrite=!0,D.onBeforeCompile=f.far.onBeforeCompile,D.customProgramCacheKey=f.far.customProgramCacheKey,y0(e,o,D)}e.prepareWoodland=D=>S0(D,o,r,s,a,n),e.disposeWoodland=()=>{r.dispose(),f.depth.dispose(),e.canopy?.map.dispose()};const c=[];function p(D,F,T){const R=new Jt(D,F,T);return R.count=0,R.frustumCulled=!1,R.matrixAutoUpdate=!1,R.instanceMatrix.setUsage(te),R.instanceColor=new Qe(new Float32Array(3*T),3),R.instanceColor.setUsage(te),R.boundingSphere=new An(new Ro,1),c.push(R),e.group.add(R),R}const d=o.map((D,F)=>{if(!D)return;const T=e.andes?480:F===7||F===14?283:228,R=p(D.wood,f.trunk,T);R.receiveShadow=!0;const L=p(D.crown,D.layered?f.layers[D.atlas]:f.crown,T);L.receiveShadow=!0,R.renderOrder=-7;const j=F===14||F===7||F===5||F===15;return L.renderOrder=j?-5.8:F===3||F===11?-5.9:-6,e.mirrorDetail?.register(R,null),e.mirrorDetail?.register(L,null),e.track.layby&&(R.layers.enable(pt),L.layers.enable(pt)),{trunk:R,crown:L}}),u=e.andes?T0(e,t,o,f):null,m=u?1:P0(t),g=Ds(e.trees?.length>=14),v=new Qe(new Float32Array(m*2),2);v.setUsage(te),g.setAttribute("cell",v);const x=p(g,f.outer,m);x.layers.enable(pt);let w;e.captureTrees=D=>{D&&(w=h.threshold.value),h.threshold.value=D&&!e.track.layby?.01:w};const y=Ds(e.trees?.length>=14);y.setAttribute("cell",v);const b=new Jt(y,f.silhouette,1);b.instanceMatrix=x.instanceMatrix,b.boundingSphere=x.boundingSphere,b.count=0,b.matrixAutoUpdate=!1,b.frustumCulled=!1,b.castShadow=!0,b.customDepthMaterial=f.depth,b.renderOrder=-5,b.name="Crown depth and sunlight",e.group.add(b),e.mirrorDetail?.register(b,null);const k=new Jt(g,f.far,1);k.instanceMatrix=x.instanceMatrix,k.instanceColor=x.instanceColor,k.boundingSphere=x.boundingSphere,k.count=0,k.matrixAutoUpdate=!1,k.frustumCulled=!1,k.layers.enable(pt),k.renderOrder=-8,k.name="Crown transitions",e.group.add(k),x.renderOrder=-8.5;const M=new Pe,z=new Ro,C=16,S=new Array(1280*C);let _;function P(D,F){D.setMatrixAt(D.count,M.matrix),D.setColorAt(D.count++,F)}function A(D,F,T){const R=D.position;z.copy(R),h.threshold.value=T,h.forestRange.value=F,F=u?T+io:F+io;for(const q of c)q.count=0,q.boundingSphere.center.copy(R);const L=Math.floor((R.x-F)/Ke),j=Math.floor((R.x+F)/Ke),B=Math.floor((R.z-F)/Ke),U=Math.floor((R.z+F)/Ke);S.fill(null,0,Math.floor(F*C)+1);for(let q=L;q<=j;q++)for(let I=B;I<=U;I++){const O=t.get(q*65536+I);if(O)for(const Y of O){const E=(Y.x-R.x)**2+(Y.z-R.z)**2;if(E>F*F||(Y.kind===7||Y.kind>=14)&&E>(As+io)**2)continue;const $=Math.floor(Math.sqrt(E)*C);Y.next=S[$],S[$]=Y}}function N(q){for(let I=S[q];I;I=I.next){const O=T*z0(I.h)+io;if(q<=O*C){const{trunk:tt,crown:K}=d[I.kind];tt.count<tt.instanceMatrix.count&&(M.position.set(I.x,I.y,I.z),M.rotation.set(0,I.a,I.lean,"YXZ"),M.scale.set(I.width,I.h,I.depth),M.updateMatrix(),P(tt,I.trunk),P(K,I.pigment))}if(u)continue;const Y=o[I.kind],E=I.width*Y.aspect,$=-Math.sin(I.lean)*I.h;M.matrix.set(E,0,$*Math.cos(I.a),I.x,0,I.h,0,I.y,0,0,-$*Math.sin(I.a),I.z,0,0,0,1);const J=Math.round(4*I.a/at)%4;v.setXY(x.count,I.kind%2*4+J,Math.floor(I.kind/2)),P(x,I.pigment)}}const V=Math.ceil((T+io)*C);for(let q=V;q>=0;q--)N(q);k.count=h.overlapCount.value=x.count,k.visible=k.count>0;for(let q=Math.floor(F*C);q>V;q--)N(q);function G(q,I){q.clearUpdateRanges(),q.addUpdateRange(0,I*q.itemSize),q.needsUpdate=!0}u||G(v,x.count),b.count=x.count,b.visible=x.count>0;for(const q of c)q.visible=q.count>0,q.visible&&(G(q.instanceMatrix,q.count),G(q.instanceColor,q.count))}e.updateWoodland=(D,F,T,R,L=0)=>{h.clearDepth.value=L,h.windTime.value=R===void 0?h.windTime.value+D*1.46:R*1.46,h.skyFill.value.setScalar(e.climate.leaf),h.sunStrength.value=Math.min(1,e.climate.sun*.24);const{plants:j}=Fs(T),B=j==="low"||j==="minimum",U=j==="high"||j==="ultra";h.eye.value.copy(F.position);const N=(e.forest?e.track.layby?212:344:e.alpine?442:e.gorge?865:l?1270:415)*({minimum:.6,low:.76,ultra:e.andes?1.35:1}[j]||1);if(u)for(const{o:V,shrub:G}of u){const q=(G?As:N)+V.boundingSphere.radius,I=F.position.distanceToSquared(V.boundingSphere.center);V.visible=I<q*q,V.renderOrder=-8.9+.8*Math.min(1,Math.sqrt(I)/2400)}_===j&&z.distanceToSquared(F.position)<io**2||(_=j,A(F,N,e.andes?{minimum:15,low:27,medium:40,high:52,ultra:72}[j]:B?21:e.track.layby?60:U?44:32))}}function Mo(e=!1){const t=[],o=[],s=[],n=[];for(let a=0;a<(e?1:2);a++)for(let i=0;i<3;i+=e?2:1){const r=i-1,h=(1-r*r)*.19,f=a?h:r,l=a?r:h,c=t.length/3;t.push(f,0,l,f+r*.046,1,l-.066),o.push(.5+.496*r,.003,.5+.496*r,.997),s.push(.39,.42,.45,1.08,1.06,1.04),i&&n.push(c-2,c-1,c,c,c-1,c+1)}return dt(t,n,s,o)}function On(e,t=!1){const o=e.texture("/ground/verge.webp");o.anisotropy=4;const s=new gt({map:o,vertexColors:!0,side:ct,alphaTest:.16,alphaToCoverage:!0});return s.onBeforeCompile=n=>{ft(n,e,1.16),Dt(n,e,.87),Object.assign(n.uniforms,{vergeTime:e.lampUniforms.rainClock,breeze:{value:e.climate.wind},leafChance:{value:t?.032:e.andes&&!e.track.hills?.03:e.forest?.35:e.alpine?.064:.18}}),n.vertexShader=`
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
      `),t&&!e.steppe&&e.survey&&(n.uniforms.heathNoise={value:ge(e)},n.uniforms.localLand={value:Yo(e)},n.fragmentShader=Us+n.fragmentShader.replace("#include <color_fragment>",`
          ${Ki}
          float silk=clamp(.61+1.56*meadowLum(diffuseColor.rgb),.65,1.81);
          diffuseColor.rgb=grass*silk*mix(vec3(1.),vColor.rgb,.64);
        `))},s.customProgramCacheKey=()=>t?e.steppe?"stubble":"standing-hay":"roadside-meadow",s}function F0(e){const{track:t}=e,o=et(165193),s=qe(e,Mo(),On(e,!0),185,56),n=Q(15003069),a=Q(16773078),i=Q(12304287),r=t.width*.5;for(let h=-86;h<t.length+106;h+=1.34){const f=t.sample(h);for(const l of[-1,1])for(let c=0;c<57;c++){const p=(c+o())/57,d=r+4.87+p*(63+61*p),u=X(f,d*l,0,(o()-.5)*(3.57+6*p)),{x:m,z:g}=u,v=W(.051*m+.019*g,.022*g+.009*m),x=W(m*.202,g*.235),w=W(m*.037-57.2,.027*g),y=H(.19,.62,v*.69+x*.31);if(o()>.17+.78*y-.12*p||p>.39&&Math.abs(f.curvature)>.012&&l*f.curvature>0||e.hamlet.clear(m,g,1.1)||e.nearest(m,g).d<r+4.44)continue;const b=e.ground(m,g),k=(.28+.37*y+.17*x+.23*o())*(.73+.43*p),M=(.66+.76*o()+.76*p)*(.78+.36*y),z=n.clone().lerp(a,nt(.65*w+.46*x+o()*.33-.12));z.lerp(i,.11+.53*(1-y)),z.multiplyScalar(.96+.29*o()),s.add(m,b-.087*k,g,0,o()*at,0,M,k,M,z,1)}}s.finish(Mo(!0))}function j0(e){const{track:t,forest:o,alpine:s}=e,n=et(t.length+8423),a=t.width*.5,i=qe(e,Mo(),On(e),107,35),r=Q(e.steppe?12037984:e.gorge||e.andes?8367948:o?10008162:s?11123042:10598756),h=Q(e.steppe?16766865:e.gorge||e.andes?12041562:o?14791008:s?15514985:16766092),f=Q(e.gorge||e.andes?5467708:o?6911817:10128225),l=e.gorge?.166:o?.255:s?.204:.239;for(let c=-52;c<t.length+62;c+=l){const p=t.sample(c);for(const d of[-1,1]){const u=W(c*.039,d),m=W(c*.012,d*76);for(let g=0;g<8;g++){const v=(g+n())/8,x=.44+.26*W(c*.37,7.23*d)+.18*(m-.45),w=a+x+v*v*(o?6.6:s?10.3:8.7);if(t.gallery&&c>t.gallery[0]-1&&c<t.gallery[1]+1&&w<6.56)continue;const y=X(p,d*w,0,(n()-.5)*1.3),b=W(y.x*.62,y.z*.62)*.56+u*.44,k=.07+1.79*(b-.08)+.61*(m-.49)-v*.16;if(n()>nt(k,.11,1))continue;const M=e.ground(y.x,y.z),z=e.ground(y.x+.52,y.z)-M,C=e.ground(y.x,y.z+.52)-M,S=Math.hypot(z,C);if(S>(e.gorge?.72:.54))continue;const _=1-H(.24,.57,S)*.68,P=.49+.47*W(y.x*.32,y.z*.32)+.49*n(),A=H(.41,1.36,w-a),D=(.22+b*.47+.23*n()**2)*P*(.51+A*.63)*_*(e.steppe?.81:o?.88:1)*(e.survey?.lawn?.(y.x,y.z)?.42:1),F=D*(.73+n()*.68),T=nt(W(y.x*.21,y.z*.21)*1.43+n()*.49-(e.steppe?.254:e.gorge||e.andes?.98:o?.73:.51)),R=r.clone().lerp(h,T).lerp(f,.54*v*m);R.multiplyScalar((.76+n()*.61)*(.91+.25*b)),i.add(y.x,M-D*.076-.009,y.z,0,n()*at,0,F,D,F,R,1)}}}i.finish(Mo(!0))}function R0(e){const t=et(319247),o=qe(e,Mo(),On(e,!0),163,63);for(let s=-48;s<e.track.length+64;s+=1.02){const n=e.track.sample(s);for(const a of[-1,1]){const i=W(.021*s,a*27);for(let r=6.9;r<53;r+=.89+.027*r){const h=X(n,(r+(.89+.019*r)*(1.56*t()-.78))*a,0,1.66*t()-.83),{x:f,z:l}=h;if(e.vines?.inside(f,l)&&t()>.13||Math.abs(n.curvature)>.008&&e.nearest(f,l).d<6.12)continue;const c=W(f*.098,l*.072);if(t()*.72>c+.17)continue;const p=e.ground(f,l);if(p<e.waterLevel+.79)continue;const d=.79+.84*t()+.022*r,u=(.226+.394*t())*(.63+.62*c)*(.74+.7*i),m=Q(i>.57?15714938:c>.42?12627287:14270328,.73+t()*.62);o.add(f,p-.035,l,0,.51+t()*2.49,0,d,u,d,m,1)}}}o.finish(Mo(!0))}function U0(e,t){const o=new gt({map:t,alphaTest:.39,alphaToCoverage:!0,side:ct,vertexColors:!0});return o.onBeforeCompile=s=>{Dt(s,e,.85),ft(s,e,.86),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal=normalize(mix((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal,.23));
    `)},o}function sn(e,t){const o=new Le(2,2,2,e,e,e),s=o.attributes.position,n=new Map,a=[],i=[],r=[],h=[];for(let l=0;l<s.count;l++){const c=s.getX(l),p=s.getY(l),d=s.getZ(l),u=Math.round(c*e)+32*Math.round(p*e)+1024*Math.round(d*e);if(!n.has(u)){n.set(u,i.length/3);const m=d+.24*c-.32*p,g=p-.29*d+.17*c,v=W(t+c*1.7+d*.74,1.53*g),x=W(m*6.2+t,g*7.9+c),w=Math.abs(W(3.9*m+t,1.2*g+c)-.48),y=Math.abs(W(c+m,4.2*g+t)-.52),b=Math.max(nt(1-w*8),nt(1-y*11)),k=(.82+.31*v+.105*x-.15*b-.094*p)/Math.pow(c**4+p**4+d**4,.25),M=c*k+.16*p,z=p*k+.14*d-.08*c,C=d*k+.09*p;i.push(M,z,C),h.push(C,z);const S=(.52+.5*nt(p+.4)+.19*x)*(1-.42*b)*(.77+.35*v);r.push(S,S,S)}a.push(n.get(u))}const f=dt(i,Array.from(o.index.array,l=>a[l]),r,h);return o.dispose(),f}function B0(e){const t=e.rand,o=new gt({map:e.texture("/ground/rock_face_diff.webp"),normalMap:e.texture("/ground/rock_face_nor_gl.webp",!0),normalScale:new mt(.91,.91),vertexColors:!0});o.onBeforeCompile=f=>{ft(f,e,.8),f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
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
    `)};const s=new ee(e,sn(4,27),o,660,135,!0),n=new ee(e,sn(8,43),o,375,84,!0),a=new ee(e,sn(2,12),o,113,76,!1),{track:i,alpine:r}=e,h=i.width/2;for(let f=-48;f<i.length+72;f+=.9+t()*2.9){const l=i.sample(f);if(t()<(r?.79:.24)){const b=t()<.8?1:-1,k=X(l,(h+1.6+t()*3.2)*b),M=.09+.51*t()**3;a.add(k.x,e.ground(k.x,k.z),k.z,.12,t()*at,.2,M,M*(.5+t()*.58),M*1.3,Q(15066328,.68+.64*t()))}if(!r||t()>.68)continue;const c=h+5+t()**1.7*54,p=X(l,(t()<.89?1:-1)*c),d=e.nearest(p.x,p.z),u=Math.min(d.d-h-2,(1+t()*7)*(.3+1.13*W(f*.019,1)));if(u<.34)continue;const m=e.ground(p.x,p.z),g=t()<.57,v=Q(g?15131093:16776946,.73+.56*t()),x=d.d-h<15&&u>1.15?n:s,w=Math.floor(W(f*.24,3)*4)*Math.PI*.5,y=Math.min(u,(d.d-h-1.42)*.59);x.add(p.x,m-.22*y,p.z,.19*t(),w-.36-l.heading+t()*.47,-.22+t()*.47,y*.86,y*(g?1.49:.68),y*1.07,v)}a.finish(),s.finish(),n.finish()}function N0(e){const{track:t,forest:o,alpine:s}=e,n=et(1696),a=[],i=[],r=[];for(let c=0;c<16;c++){const p=c*2.39+n()*.3,d=Math.sin(p),u=Math.cos(p),m=.08+n()*.21,g=d*m,v=u*m,x=.22+n()*.52,w=(.66+n()*.51)*(1.12-.5*x),y=a.length/3,b=n()*at,k=.009+n()*.017,M=k*Math.sin(b),z=k*Math.cos(b);a.push(g-M,0,v-z,g+M,0,v+z),a.push(g+x*d*.21-M*.75,w*.62,v+x*u*.21-z*.75,g+x*d*.21+M*.75,w*.62,v+x*u*.21+z*.75),a.push(g+x*d,w,v+x*u),i.push(y,y+1,y+2,y+2,y+1,y+3,y+2,y+3,y+4);const C=n()<.36;for(const S of[.26,.25,.81,.94,1.35])r.push(S*(C?1.26:.79),S,S*(C?1.15:.8))}for(let c=0;c<3;c++){const p=at*n(),d=Math.sin(p),u=Math.cos(p),m=.98+n()*.43,g=a.length/3;for(const[v,x,w,y,b]of[[0,.09,.009,0,.24],[1,.18,.007,.81,1.02],[2,.23,.033,.89,1.85],[3,.31,.002,1,2.1]]){for(const k of[-1,1])a.push(d*x+k*u*w,m*y,u*x-k*d*w),r.push(b*1.38,b,b*.96);if(v){const k=g+2*v;i.push(k-2,k-1,k,k,k-1,k+1)}}}const h=dt(a,i,r),f=new gt({vertexColors:!0,side:ct}),l=qe(e,h,f,33,21);for(let c=-14;c<t.length+12;c+=o?.49:.34){const p=t.sample(c);for(const d of[-1,1]){const u=W(c*.13,d);if(n()>.43+u)continue;const m=n();if(t.gallery&&c>t.gallery[0]-1&&c<t.gallery[1]+1)continue;const g=X(p,(t.width/2+.77+m*1.81)*d,0,n()*.58),v=e.ground(g.x,g.z),x=(.18+n()*.34)*(.58+u)*(.75+m*.55),w=W(c*.24,d*3)+.21*n()>.61,y=Q(e.gorge||e.andes?w?10201154:7836996:w?s?13018465:14006377:o?8687684:10791256,.73+n()*.64);l.add(g.x,v-x*.18,g.z,0,n()*at,0,x,x,x,y,.31)}}l.finish(null)}function V0(e){e.stones?eh(e):B0(e),j0(e),e.hamlet&&F0(e),e.steppe&&R0(e),N0(e),q0(e),L0(e)}function Ua(e,t,o,s=.28){const n=U0(e,e.texture(t));return n.alphaMap=e.texture(o,!0),n.alphaTest=s,n.alphaMap.anisotropy=2,n.map.anisotropy=2,n}function Ba(e){const t=[],o=[],s=[],n=[],a=et(4321),i={fir:[[308,798,668,407],[644,386,978,27],[177,320,440,40]],rowan:[[168,487,1012,17],[1008,1016,268,595]],fern:[[76,979,259,92],[292,808,485,16],[711,922,868,98]],herb:[[505,872,652,316],[681,849,822,417],[834,844,976,372]]};function r(h,f,l,c,p,d,u,m,g,v){const x=i[e],[w,y,b,k]=x[Math.floor(a()*x.length)],M=Math.cos(c),z=Math.sin(c),C=Math.cos(g),S=Math.sin(g),_=e==="fern"||e==="herb"?2:1,P=t.length/3;for(let A=0;A<=_;A++){const D=A/_,F=(.56+D*.49)*v,T=f+d*D+m*4*D*(1-D);for(const R of[-1,1]){const L=R*u*.5;t.push(h+p*D*M+L*z*C,T+L*S,l+p*D*z-L*M*C),e==="rowan"?o.push((w+(b-w)*D)/1024,1-(R<0?y:k)/1024):o.push((R<0?w:b)/1024,1-(y+(k-y)*D)/1024),n.push(F,F,F)}if(A){const R=P+(A-1)*2;s.push(R,R+1,R+2,R+2,R+1,R+3)}}}if(e==="fir")for(let h=0;h<78;h++){const f=(h+a())/78,l=.161+.803*f,c=h*2.399+a()*.62,p=(.148-.118*f)*(.76+a()*.46),d=p*(.35*f-.24-.24*a()),u=(.79+a()*.46)*(1+f*.24);r(0,l,0,c,p,d,p*.68,-p*.087,(a()-.5)*1.44,u);for(let m of[-1,1]){const g=p*.37;r(Math.cos(c)*g,l+d*.47,Math.sin(c)*g,c+m*.41,p*.56,d*.56,p*.46,0,m*(.4+a()*.85),u)}}else if(e==="rowan")for(let h=0;h<41;h++){const f=h*2.4+a()*.35,l=h/41,c=.42*Math.sqrt(1-(2*l-1)**2)*(.73+.34*a()),p=.29+l*.6;r(0,p,0,f,c,.06,.22,.025,.75-a()*1.5,.85);for(let d of[-1,1]){const u=c*.62;r(u*Math.cos(f),p+.06,u*Math.sin(f),f+d*(.45+a()*.54),.16+a()*.12,a()*.12-.05,.14,0,d*a()*1.4,.75+.63*a())}}else{const h=e==="fern";for(let f=0;f<(h?13:14);f++){const l=a(),c=2.4*f+a()*.5,p=(.22+l*(h?.62:.49))*(.58+a()*.5),d=(.92-(h?.77:.52)*l)*(.59+a()*.49),u=(h?.27:.191)*(.81+.42*a());r(0,.01,0,c,p,d,u,.058+l*(h?.26:.1),a()*1.8-.9,.76+a()*.63)}}return dt(t,s,n,o)}function I0(e){const o=new Uint8Array(4096);for(let i=0;i<32;i++)for(let r=0;r<32;r++){const h=((r+.5)/32*2-1)**2+((i+.5)/32*2-1)**2;o.set([255,255,255,Math.round(255*nt(1-h)**2.1)],(i*32+r)*4)}const s=new Gt(o,32,32);s.magFilter=s.minFilter=_t,s.needsUpdate=!0;const n=new re({map:s,color:1445640,transparent:!0,opacity:.36,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),a=new Ut(1,1).rotateX(-Math.PI/2);return qe(e,a,n,64,48,{receive:!1})}function q0(e){const{track:t,forest:o,alpine:s}=e,n=et(t.length*22),a=Ua(e,"/ground/shrub_02_diff.webp","/ground/shrub_02_alpha.webp"),i=qe(e,Ba("herb"),a,64,39),r=Ua(e,"/ground/fern_02_diff.webp","/ground/fern_02_alpha.webp",.22),h=qe(e,Ba("fern"),r,64,39),f=I0(e),l=t.width*.5;for(let c=-22;c<t.length+23;c+=e.steppe?1.32:e.gorge?.593:o?1.01:.95){const p=t.sample(c);for(const d of[-1,1]){const u=W(c*.1,d*3);if(u<.15||n()>.25+u)continue;const m=n()<(e.steppe?.045:e.gorge?.81:o?.73:s?.024:.41),g=l+1.57+n()**1.67*(o?5.36:s?3.9:4.7);if(t.gallery&&c>t.gallery[0]-2&&c<t.gallery[1]+2&&g<6.82)continue;const v=nt(W(c*.061,d*3.4)*1.06+n()*.39-.27),x=!e.gorge&&!e.andes&&v>.67,w=e.gorge||e.andes?new vt().setRGB(.76+v*.56,1.56-.41*v,.72-.27*v):x?new vt().setRGB(2.48,1.06-.65*v,.26):new vt().setRGB(.94+v*1.42,1.42-v*.46,.8-v*.62),y=(.48+u*.64+n()*.31)*(e.steppe?.57:s?.52:o?1.07:.96),b=2+Math.floor(u*5);for(let k=0;k<b;k++){const M=X(p,d*(g+n()*1.12-.56),0,n()*2.94-1.47),z=e.ground(M.x,M.z),C=(.54+n()*.72)*y*(m?1.18:1),S=C*(.82+n()*.45),_=n()*at,P=n()*.27-.13,A=n()*.25-.12,D=.71+n()*.77,F=Math.hypot(e.ground(M.x+.52,M.z)-z,e.ground(M.x,M.z+.52)-z);if(!(F>.46)&&!e.survey?.lawn?.(M.x,M.z)&&((m?h:i).add(M.x,z-(.075+.31*F)*C,M.z,P,_,A,S,C,S,w.clone().multiplyScalar(D)),C>.41)){const T=S*(m?1.31:1.04);f.add(M.x,z+.019,M.z,0,_,0,T,1,T,null,.5)}}}}i.finish(null),h.finish(null),f.finish(null)}function E0(e){const t=(n,a,i=0)=>new Z((n-125)*.75-16+.8*i,a,-n+.6*i),o=[-295,-130,-48,92,171,291,394,489,575].map((n,a)=>{const i=t(n,0);return[n,e(i.x,i.z)+[19,31,42,37,29,33,45,36,19][a]]});function s(n){let a=1;for(;a<o.length-1&&o[a][0]<n;)a++;const[i,r]=o[a-1],[h,f]=o[a],l=(n-i)/(h-i);return ot(r,f,l)-(h-i)*l*(1-l)*.098}for(let n=1;n<o.length;n++){const a=o[n-1][0],i=o[n][0];let r=0;for(let h=a;h<=i;h+=2){const f=s(h);for(const l of[-1,1])for(const c of[-1.6,1.6]){const p=t(h+c,f,l*4.9);r=Math.max(r,e(p.x,p.z)+16-f)}}o[n-1][1]+=r,o[n][1]+=r}return{at:t,height:s,nodes:o}}function W0(e){const{at:t,height:o,nodes:s}=E0(e.ground),n=e.details,a=5725788,i=4602930,r=3224880,h=-Math.atan(.75),f=(u,m)=>e.cables.run(u,m);for(const[u,m]of s){const g=t(u,0),v=e.ground(g.x,g.z)-5.8,x=Math.ceil((m-v)/4.3),w=y=>{const b=y/x,k=ot(2.42,.84,b);return[[-1,-1],[-1,1],[1,1],[1,-1]].map(([M,z])=>t(u+M*k*.8,ot(v,m-.8,b),z*k))};for(let y=0;y<x;y++){const b=w(y),k=w(y+1);for(let M=0;M<4;M++){const z=(M+1)%4;if(n.beam(b[M],k[M],.166,.166,a),n.beam(k[M],k[z],.088,.088,a),n.beam(b[y%2?M:z],k[y%2?z:M],.092,.092,a),n.beam(b[y%2?z:M],k[y%2?M:z],.062,.062,a),y%3===0&&n.box(k[M],.26,.33,.23,h,i),!y){const C=b[M].clone();C.y=e.ground(C.x,C.z)-.61,n.box(C,.92,2.4,.91,h,8683640)}}}for(const y of[-1,1]){const b=t(u+.77,v,y*.245),k=t(u+.77,m+.42,y*.245);n.beam(b,k,.061,.061,r);for(const M of[-1,1]){const z=t(u+.54*M,m-.29,4.52*y),C=t(u+.54*M,m-.29,-4.52*y);n.beam(z,C,.156,.23,a),n.beam(t(u+.58*M,m-3.57,.77*y),t(u+.58*M,m-.29,4.07*y),.178,.18,a);for(let S=0;S<4;S++){const _=t(u+.62*M,m-.31,y*(.66+S*1.17));n.beam(_,_.clone().add(new Z(0,1.06,0)),.047,.048,i)}f([t(u+.62*M,m+.72,y*.65),t(u+.62*M,m+.72,y*4.15)],.057)}n.beam(t(u-1.6,m-.135,y*3.5),t(u+1.6,m-.135,y*3.5),.44,.244,r);for(const M of[-1,1])n.box(t(u+M,m-.12,3.5*y),.53,.39,.39,h,7564635)}for(let y=v;y<m+.46;y+=.46)n.beam(t(u+.77,y,-.248),t(u+.77,y,.248),.029,.035,i);n.box(t(u,m-.45),1.69,.122,8.56,h+Math.PI*.5,a)}for(const u of[-1,1])for(let m=1;m<s.length;m++){const g=s[m-1][0],v=s[m][0];for(const[x,w]of[[0,.057],[.216,.024]]){const y=[];for(let b=0;b<=24;b++){const k=ot(g,v,b/24);y.push(t(k,o(k)-x,u*3.5))}f(y,w)}}const l=(u,m)=>{const g=new Yt,v=new Yt,x=new Yt;g.add(v,x),g.rotation.y=h;const w=L=>new js({lampUniforms:e.lampUniforms,put(j){j.layers.enable(pt),L.add(j)}}),y=w(v),b=w(x);y.box([0,.146,0],.28,.19,2.87,0,r);for(const L of[-1.24,-.93,-.62,.62,.93,1.24]){y.box([0,.071,L],.325,.18,.22,0,a);for(const j of[-1,1])y.box([j*.17,.083,L],.046,.102,.107,0,i)}y.box([-.16*m,-.032,0],.22,.58,.67,0,r),y.finish();const k=13904151,M=15873569,z=2105889,C=15129791,S=(L,j,B,U,N,V,G)=>b.box([L,j,B],U,N,V,0,G),_=(L,j,B,U=r)=>b.beam(L,j,B,B,U);for(const L of[-1,1])_([-.27*m,-.12,L*.21],[0,-2.98,L*.74],.119),_([0,-1.69,L*.47],[.83*L,-3.02,L*1.17],.068);_([-.27*m,-.15,.22],[-.27*m,-.15,-.22],.149),_([-.17*m,-1.11,.41],[-.17*m,-1.11,-.41],.095),S(.03,-2.98,0,1.26,.194,1.91,a);const P=(L,j,B,U)=>[[j-U,L,B],[-j+U,L,B],[-j,L,B-U],[-j,L,-B+U],[-j+U,L,-B],[j-U,L,-B],[j,L,-B+U],[j,L,B-U]],A=[[-3.02,1.06,1.47,.24,C],[-3.14,1.29,1.71,.32,k],[-3.33,1.28,1.71,.31,z],[-3.38,1.279,1.72,.31,2307384],[-4.47,1.334,1.789,.328,M],[-4.59,1.335,1.789,.328,C],[-4.69,1.337,1.786,.329,k],[-5.34,1.275,1.722,.312,9312526],[-5.54,1.015,1.51,.27,a],[-5.61,1,1.49,.27,r]],D=A.map(L=>P(...L));for(let L=0;L<A.length-1;L++){const j=D[L],B=D[L+1],U=L===3;for(let N=0;N<8;N++){const V=(N+1)%8;if(b.face(j[N],j[V],B[V],B[N],U?N%2?3953493:1780532:A[L][4]),U&&(_(j[N],B[N],.067,k),!(N%2))){const G=(q,I)=>q[N].map((O,Y)=>ot(O,q[V][Y],I));for(const q of[.33,.67])_(G(j,q),G(B,q),.036,a)}}}S(0,-5.585,0,1.95,.069,2.98,z);for(const L of[-.77,0,.77])S(L,-5.64,0,.105,.093,2.83,r);for(const L of[-1.09,-.25,.25,1.09])S(0,-5.65,L,2.03,.12,.103,z);for(const L of[-1,1]){S(1.33*L,-4.67,0,.043,.039,2.774,a),S(0,-4.66,1.78*L,1.97,.048,.045,a);for(const j of[-.51,0,.51])_([1.278*L,-3.26,j],[1.317*L,-5.33,j],.044,z);_([1.339*L,-4.64,.108],[1.317*L,-4.99,.108],.046,C)}b.finish();const F=me(128,128,L=>{L.fillStyle="#cc271f",L.fillRect(0,0,128,128),L.fillStyle="#fff4d7",L.font="bold 112px sans-serif",L.textAlign="center",L.fillText(u,64,106)},!1),T=new st(new Ut(.53,.53),new gt({map:F}));T.position.set(0,-5,1.764),T.rotation.x=-.096,T.layers.enable(pt),x.add(T);const R=T.clone();return R.position.z*=-1,R.rotation.set(-.096,Math.PI,0,"YXZ"),x.add(R),g.name="Bâlea • "+u,e.group.add(g),(L,j)=>{g.position.copy(t(L,o(L),m*3.5)),v.rotation.x=Math.atan2(o(L+1.3)-o(L-1.3),3.25),x.rotation.z=.017*Math.sin(j*1.16+u)+.007*Math.sin(L*.26),x.rotation.x=.01*Math.cos(j*.88+L*.14)}},c=l(1,1),p=l(2,-1);let d=0;e.move=(u,m)=>{d=m??d+u;const g=404*Math.sin(.0092*d-.066);c(140+g,d),p(140-g,d)},e.move(0)}const O0=`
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
  }`,G0=`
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
  }`;function $0(e){const t=[],o=[],s=[],n=[],a=[];function i(h,f){for(let l=0;l<h.length;l++){const c=t.length/3,p=h[l],d=h[Math.max(0,l-1)],m=h[Math.min(h.length-1,l+1)].clone().sub(d).normalize();for(const g of[-1,1])p.toArray(t,t.length),m.toArray(o,o.length),s.push(g),n.push(f);l&&a.push(c-2,c-1,c,c,c-1,c+1)}}function r(){if(!a.length)return;const h=new $t,f=(u,m,g)=>h.setAttribute(u,new yt(m,g));f("position",t,3),f("along",o,3),f("across",s,1),f("gauge",n,1),h.setIndex(a),h.computeBoundingSphere();const l=new mt,c=new Ct,p=new At({vertexShader:O0,fragmentShader:G0,uniforms:{pixels:{value:l},cableShade:{value:new vt(2633262)},fogRate:{value:e.climate.density}},transparent:!0,depthWrite:!1,side:ct});p.forceSinglePass=!0;const d=new st(h,p);d.name="Suspended cables",d.layers.enable(pt),d.onBeforeRender=u=>{u.getCurrentViewport(c),l.set(Math.max(1,c.z),Math.max(1,c.w))},e.put(d,660)}return{run:i,finish:r}}function Y0(e){const t=[],o=e.index.array,s=e.attributes.position,n=new Z;for(let a=0;a<o.length;a+=288){const i=Math.min(a+288,o.length),r=new bo;for(let h=a;h<i;h++)r.expandByPoint(n.fromBufferAttribute(s,o[h]));t.push({i:a,end:i,bounds:r})}return t}function H0({beds:e,models:t,cell:o},s){const n=new Pe,a=new WeakMap,i=new pi,r=new Z,h=t.map(l=>{if(!l)return null;const c=new bo;for(const d of[l.wood,l.crown])d.boundingBox||d.computeBoundingBox(),c.union(d.boundingBox);const p=Math.max(-c.min.x,c.max.x,-c.min.z,c.max.z);return{box:c,reach:p,wood:l.wood,crown:l.crown}});let f=0;for(const l of e.values())for(const c of l){const p=h[c.kind];p&&(f=Math.max(f,p.reach*Math.max(c.width,c.depth)+c.h*Math.abs(c.lean)*1.1))}return(l,c,p)=>{const d=Math.floor((l.min.x-f)/o),u=Math.floor((l.max.x+f)/o),m=Math.floor((l.min.z-f)/o),g=Math.floor((l.max.z+f)/o),{x:v,z:x}=c.origin,{x:w,z:y}=c.direction,b=p.distanceTo(c.origin),k=1/Math.max(1e-8,w*w+y*y);for(let M=d;M<=u;M++)for(let z=m;z<=g;z++){const C=e.get(M*65536+z);if(C)for(const S of C){const _=h[S.kind];if(!_)continue;const P=_.reach*Math.max(S.width,S.depth)+S.h*Math.abs(S.lean)*1.1,A=S.x-v,D=S.z-x,F=Math.min(b,Math.max(0,(A*w+D*y)*k));if((A-w*F)**2+(D-y*F)**2>P*P)continue;let T=a.get(S);if(T||(n.position.set(S.x,S.y,S.z),n.rotation.set(0,S.a,S.lean,"YXZ"),n.scale.set(S.width,S.h,S.depth),n.updateMatrix(),T={box:_.box.clone().applyMatrix4(n.matrix),inverse:n.matrix.clone().invert()},a.set(S,T)),!l.intersectsBox(T.box)||!c.intersectsBox(T.box))continue;i.copy(c).applyMatrix4(T.inverse),r.copy(p).applyMatrix4(T.inverse);const R=r.distanceToSquared(i.origin)*(1-.05/b)**2;if(s(_.wood,i,R)||s(_.crown,i,R,F<4?1:2))return!0}}return!1}}function X0(e){const t=new WeakMap,o=new pi,s=new Z,n=new Z,a=new Z,i=new Z,r=new bo,h=e.group.children.filter(p=>p.isMesh&&!p.isInstancedMesh&&p.geometry.index&&(p.userData.obstacle||p.castShadow&&!p.material.transparent));function f(p,d,u,m=1){t.has(p)||t.set(p,Y0(p));const g=p.attributes.position,v=p.index.array;for(const x of t.get(p))if(!(d===o&&!x.bounds.intersectsBox(r))&&d.intersectsBox(x.bounds)){for(let w=x.i;w<x.end;w+=3)if(s.fromBufferAttribute(g,v[w]),n.fromBufferAttribute(g,v[w+1]),a.fromBufferAttribute(g,v[w+2]),!(!d.intersectTriangle(s,n,a,!1,i)||d.origin.distanceToSquared(i)>=u)&&--m===0)return!0}return!1}const l=e.woodland&&H0(e.woodland,f);function c(p,d){const u=d.distanceTo(p);if(u<.12)return!1;const m=(u-.05)**2;o.origin.copy(p),o.direction.subVectors(d,p).normalize();for(let g=.1;g<u-.16;g+=g<2?.36:.74)if(i.copy(p).addScaledVector(o.direction,g),i.y<e.ground(i.x,i.z)+.037)return!0;r.makeEmpty().expandByPoint(p).expandByPoint(d);for(const g of h){const v=g.geometry;if(!(v.boundingSphere&&!r.intersectsSphere(v.boundingSphere))&&f(v,o,m))return!0}return l?l(r,o,d):!1}return c}class K0{constructor(){this.items=[],this.drawn=[],this.shapes=new Set}register(t,o){o&&this.shapes.add(o),this.items.push({mesh:t,main:t.geometry,proxy:o})}enter(){for(const t of this.items){const{mesh:o,proxy:s}=t;o.visible&&(this.drawn.push(t),s?o.geometry=s:o.visible=!1)}}leave(){for(const{mesh:t,main:o}of this.drawn)t.geometry=o,t.visible=!0;this.drawn.length=0}dispose(){for(const t of this.shapes)t.dispose();this.shapes.clear(),this.items.length=0,this.drawn.length=0}}function sr(e,t,o=mi(t),{survey:s,stones:n,wood:a,trees:i,yards:r,faces:h,textures:f="full"}={}){const l=new Yt,c=[];l.name="Stage "+t.name,e.add(l);const p=new si().setURLModifier(ni),d=new Promise((g,v)=>{p.onLoad=g,p.onError=()=>v(new Error("A surface texture could not be decoded"))});p.itemStart("stage");const u={track:t,scene:e,group:l,climate:o,loader:p,textures:f,survey:s,stones:n,wood:a,trees:i,yards:r,alpine:t.id==="balea",forest:t.id==="santa",gorge:t.id==="bicaz",steppe:t.id==="dobrogea",andes:!!t.andes,gravel:t.surface==="gravel"&&!t.andes,buildings:[],sightLines:[],mirrorDetail:new K0,shadowCentre:new mt(.5,.5),range:t.id==="balea"?1020:t.id==="santa"?365:t.id==="bicaz"?538:t.id==="dobrogea"?1230:t.andes?900:730,rand:et(t.length+961),put(g,v,x=!1,w=1/0,y=!1){const b=g.boundingSphere||g.geometry.boundingSphere,k=g.layers.mask&(1<<pt|1<<Oo),M=(w+b.radius)**2,z=g.material.userData?.rooted;c.push({mesh:g,range:v,always:x,block:y,rooted:z,center:b.center,radius:b.radius,nearSq:M,reflected:k}),g.matrixAutoUpdate=!1,l.add(g)}};u.details=new js(u),u.cables=$0(u),sc(u),Bh(u),o0(u),u.course=new nc(u.ground,u.creek),u.course.paved=s?.paved,u.course.traffic=s?.traffic,p0(u),Dh(u),V0(u),u.alpine&&W0(u),u.cables.finish(),u.details.finish(),t.layby||(u.course.crowd=Uh(t,u.course),h&&Zl(u,h)),u.moveProps=ac(u.course),p.itemEnd("stage");let m;return{ready:d,receiveLamps:(g,v)=>ft(g,u,v),fitLighting:u.fitLighting,lamps:u.lampUniforms,shadowCentre:u.shadowCentre,blocked(g,v){return m??=X0(u),m(g,v)},track:t,ground:u.ground,course:u.course,reflectionFar:s?4200:165,prepare(g){u.prepareWoodland?.(g)},capturing(g){u.captureSky(g),u.captureTrees(g)},rearView(g){g&&u.shallows?.reset(),u.captureTrees?.(g),g?u.mirrorDetail.enter():u.mirrorDetail.leave()},paths:u.paths,follow(g){u.paths=g,g?.show()},shallows:u.shallows,reflect(g,v,x,w,y,b=0,k=!0){u.shallows?.capture(g,u,v,x,w,y,b,k)},update(g,v,x,w,y,b,k,M){!b.excursion&&!b.field&&u.paths?.update(g,b),u.moveProps?.(b.wreckage,b.debris),u.disturbStream?.(b.excursion,b.time),u.moveRails?.(b.barriers,b.time),u.moveCrowd?.(x,y,b,w),u.updateSky?.(),u.move?.(v,b.rainClock),u.waveFlags?.(g,b.rainClock),u.aimLights(v,y,b,k,M),u.updateWoodland?.(v,x,w,b.rainClock,k===2&&(b.excursion||b.field)?x.position.distanceTo(y.position)-1.12:0),u.shallows?.reset();const z=Ql(u,x,w),{distance:C}=Fs(w),S=rc[C],_=ic[C];u.edge&&(u.edge.value=_);for(const P of c){const A=(P.block?Math.min(P.range,_):P.range*(P.always?1:P.rooted?z:S))+P.radius,D=x.position.distanceToSquared(P.center);P.mesh.visible=D<A*A,P.reflected&&P.nearSq!==1/0&&(D<P.nearSq?P.mesh.layers.mask|=P.reflected:P.mesh.layers.mask&=~P.reflected)}},dispose(){u.mirrorDetail.dispose(),u.shallows?.dispose(),u.cloudField?.dispose(),u.cover?.dispose(),u.scarp?.map.dispose(),u.trackTextures?.dispose(),u.disposeWoodland?.();const g=new Set;u.disposeCrowd?.(g),l.traverse(v=>{if(!(!v.isMesh&&!v.isPoints)){g.add(v.geometry),g.add(v.material),v.material.map&&g.add(v.material.map);for(const x of Object.values(v.material))x?.isTexture&&!x.isRenderTargetTexture&&g.add(x);for(const x of Object.values(v.material.uniforms||{}))x?.value?.isTexture&&x.value!==e.environment&&!x.value.isRenderTargetTexture&&g.add(x.value);v.material.uniforms?.pattern&&g.add(v.material.uniforms.pattern.value),v.isInstancedMesh&&g.add(v)}});for(const v of g)v.dispose();e.remove(l)}}}const ye=577,Na=(ye-1)*.5;function Z0(e,t){if(e.byteLength!==ye*ye*2)throw Error("Missing terrain heights");const o=new DataView(e);return function(n,a){const i=lt(n/16+Na,0,ye-1),r=lt((a+864)/16+Na,0,ye-1),h=Math.min(Math.floor(i),ye-2),f=Math.min(Math.floor(r),ye-2),l=(f*ye+h)*2,c=l+ye*2,p=he(o.getUint16(l,!0),o.getUint16(l+2,!0),i-h),d=he(o.getUint16(c,!0),o.getUint16(c+2,!0),i-h);return he(p,d,r-f)*.125-t}}function Q0(e){if(e.byteLength!==1024*1024)throw Error("Missing mountain relief");const t=new Uint8Array(e);return function(s,n){const a=s/6+511.5,i=(n+864)/6+511.5,r=Math.min(a,i,1023-a,1023-i);if(r<=0)return 0;const h=Math.floor(a),f=Math.floor(i),l=h+1024*f,c=he(t[l],t[l+1],a-h),p=he(t[l+1024],t[l+1025],a-h);return(he(c,p,i-f)-128)*.25*Math.min(1,r/24)}}const J0={balea:["/topography/balea.bin","/topography/balea-land.bin","/topography/balea-relief.bin"],apuseni:["/topography/apuseni.bin","/topography/apuseni-land.bin"],bicaz:["/topography/bicaz.bin","/topography/bicaz-land.bin"],dobrogea:["/topography/dobrogea.bin","/topography/dobrogea-land.bin"]},nn=new Map;let an;async function td(e,t){return We(e,"Terrain unavailable for "+t)}async function ed(e){if(e.andes)return an?.track!==e&&(an={track:e,survey:await Yc(e)}),an.survey;const t=J0[e.id];if(!(!t||e.layby)){if(!nn.has(e.id)){const[o,s,n]=await Promise.all(t.map(i=>td(i,e.name))),a=Z0(o,e.startAltitude);if(s.byteLength!==640*640*2)throw Error("Missing ground cover");a.land=new Uint8Array(s),n&&(a.incise=Q0(n)),nn.set(e.id,a)}return nn.get(e.id)}}class nr{constructor(t,o,s=!1,n){this.showcase=s;const a=this.count=Math.floor((s?29800:8700)*(.36+.64*o.rain)),i=et(3157),r=new ri;r.setAttribute("position",new yt([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),r.setIndex([0,1,2,2,1,3]),r.setAttribute("drop",new Qe(Float32Array.from({length:4*a},i),4));const h=new Ct(0,0,0,-1),f=new mt;if(n?.gallery){const[p,d]=n.gallery,u=n.sample((p+d)*.5);h.set(u.x,u.z,u.y,(d-p)*.5+.24),f.set(Math.sin(u.heading),-Math.cos(u.heading))}this.uniforms={spanGallery:{value:h},galleryAxis:{value:f},time:{value:0},screen:{value:new mt},wind:{value:o.wind},shutter:{value:s?.015:.016},strength:{value:o.rain},travel:{value:new Z},pan:{value:new Z},lightGain:{value:s?1.52:1.04},lamp:{value:new Pt},lit:{value:1},head:{value:new Z(.55,.617,-2.035)},beams:{value:new mt(1,1)}};const l=new At({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:ct,vertexShader:`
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
        }`});l.forceSinglePass=!0;const c=this.mesh=new st(r,l);c.frustumCulled=!1,c.renderOrder=10,t.add(c)}update(t,o,s,n,a,i,r=!0,h=null,f=!1,l=null){const c=this.uniforms;if(this.mesh.geometry.instanceCount=Math.floor(this.count*(s==="high"?1:s==="medium"?.67:.35)),this.clock=i?.wiper?.clock??(this.clock??0)+o,this.shutter??=c.shutter.value,c.time.value=this.clock+(h?.time||0),c.shutter.value=h?.0015:this.shutter,n.getDrawingBufferSize(c.screen.value),c.travel.value.set(i?.v||0,0,-(i?.u||0)).applyQuaternion(a.quaternion),c.pan.value.set(0,0,0),f){const p=c.pan.value.subVectors(a.position,t.position);p.y+=.786;const d=Math.max(1,p.lengthSq());p.cross(c.travel.value).multiplyScalar(1/d),c.travel.value.set(0,0,0)}if(l){c.lamp.value.copy(l.lampFrame.value),c.head.value.copy(l.headPosition.value);const p=l.bulbsOn.value;c.beams.value.set(p.x,p.y)}else c.lamp.value.compose(a.position,a.quaternion,a.scale).invert(),c.beams.value.set(1,1);c.lit.value=r?1:0}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}function od(){return{id:"santa",layby:!0,name:"Păltiniș • liaison",surface:"asphalt",length:63,width:6.42,potholes:[],notes:[],clearView(t,o){return t<-1.6&&o<-1.82&&t>-11&&o>-13.1},sample(t){const o=Math.min(t+4.4,0),s=Math.max(-.94,o*.049),n=o-s/.049,a=(1-Math.cos(s))/.049+n*Math.sin(s),i=4.4+Math.sin(-s)/.049-n*Math.cos(s)-Math.max(0,t+4.4),r=Math.max(0,-o);return{x:a,z:i,y:57e-5*r*r,heading:s,curvature:t<-4.4?.049:0,bank:0,slope:-.00114*r}}}}const Kt={...cc.santa,lamps:2.62,wind:2.38,sun:.94,sunColor:15067373,sky:14214638,ground:9337186,bounce:.88,environment:.21,fog:8685186,density:.0061,leaf:.69,rain:1};class sd{constructor(){this.camera=new Ye(24,1,.075,445),this.offset=this.target=0,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.clock=this.gap=0,window.addEventListener("pointermove",t=>{this.reduced||(this.target=(t.clientX/innerWidth-.5)*.24)})}async prepare(t,o){const s=this.scene=new Je;s.environment=o,s.environmentIntensity=Kt.environment,s.fog=new Fn(Kt.fog,Kt.density),s.background=s.fog.color;const n=this.sun=new xs(Kt.sunColor,Kt.sun),a=od();n.position.set(...to(a)),n.castShadow=!0,Object.assign(n.shadow.camera,{near:1,far:100,left:-15,right:15,top:15,bottom:-15}),n.shadow.mapSize.set(1536,1536),n.shadow.normalBias=.014,n.shadow.bias=-15e-5,n.shadow.camera.updateProjectionMatrix();const i=new gi(Kt.sky,Kt.ground,Kt.bounce);for(const r of[n,i])r.layers.enable(pt);s.add(n,n.target,i),this.world=sr(s,a,Kt,{trees:await Ti()}),this.rain=new nr(s,Kt,!0),this.probe=new jn(256),await this.world.ready,this.world.prepare(t)}async show(t,o,s,n,a,i){this.ready??=this.prepare(t,n),this.exterior=o,this.optics=a,this.quality=i,s!==this.car&&(this.halos?.dispose(),this.halos=new Rs(this.scene,s),this.car=s);const r=this.model=o.root;this.scene.add(r),r.visible=!0,r.position.set(.03,.001,0),r.rotation.set(0,.01,0),this.offset=this.target=0,this.dirty=!0,await this.ready,this.world.fitLighting(this.car,this.model)}draw(t,o,s){if(this.gap+=s,!this.dirty&&!this.photo&&(this.reduced||this.gap<.029))return;this.photo=!1;const n=Math.min(this.gap,.083);this.gap=0,this.clock+=n,this.offset+=(this.target-this.offset)*(1-Math.exp(-4.2*n));const a=this.camera,i=.502+this.offset,r=9.46,h=o<=1.05,f=Math.max(h?Math.max(4.88,5.32*o):o<1.38?7.12:6.68,3.59*o),l=h?.036:o<1.38?.195:.178,c=h?Math.max(-.012,.12-.164*o):-.026;a.position.set(-Math.sin(i)*r,.791,-Math.cos(i)*r),a.lookAt(0,.731,0),a.fov=ze.radToDeg(2*Math.atan(f/(2*r*o))),a.setViewOffset(o,1,-o*l,-c,o,1),a.updateMatrixWorld();const p={steer:.145,heave:0,time:this.clock*.33};this.world.update(0,n,a,this.quality,this.model,p,3,!0);const d=this.probe.capture(t,this.scene,this.world,this.model.position,this.quality,this.dirty);this.exterior.setFinish?.(d,1,.86,!0),this.exterior.update(p),this.rain.update(a,n,this.quality,t,this.model,null,!0,null,!1,this.world.lamps),this.halos.update(this.model,a,Kt.wetness,p,3,!0),this.world.reflect(t,a,0,this.quality,this.model),t.shadowMap.autoUpdate=this.dirty,this.optics&&this.quality!=="low"?this.optics.draw(t,this.scene,a,this.sun,Kt,{mode:3,focus:9.06,reset:this.dirty}):(t.clear(),t.render(this.scene,a)),t.shadowMap.autoUpdate=!0,this.dirty=!1}}const Va=[[0,0],[-.25,.17],[.25,-.38],[-.375,-.054],[.125,.28],[-.125,-.26],[.375,.054],[-.32,.37],[.32,-.17]];function ar(e,t,o=1){if(!(t>0)||t>.107||!o)return 0;const s=ze.smoothstep(Math.abs(e),2.6,15);return Math.min(2.4,.0128*o*s/t)}const ir=`
  uniform bool activeHistory,seeCar;
  uniform mat4 worldPrevious,bodyPrevious,eyeToBody;
  uniform vec4 bodyBounds;
  bool carAt(vec4 p){
    if(!seeCar||p.z< -85.)return false;
    vec3 loc=(eyeToBody*p).xyz;
    return loc.y>.036&&loc.y<bodyBounds.y&&loc.z>bodyBounds.z&&loc.z<bodyBounds.w&&abs(loc.x)<bodyBounds.x;
  }
`,nd=ir+`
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
  }`,rn=()=>({value:new Pt}),Ia=()=>new Re(1,1,{depthBuffer:!1,type:ae});class ad{constructor(){this.uniforms={history:{value:null},worldPrevious:rn(),bodyPrevious:rn(),eyeToBody:rn(),shutterJitter:{value:new mt},activeHistory:{value:!1},seeCar:{value:!1},bodyBounds:{value:new Ct},reconstruction:{value:0}},this.before=Ia(),this.after=Ia(),this.basis=new Pt,this.body=new Pt,this.lens=new Pt,this.position=new Z,this.orientation=new pe,this.index=0,this.shiftX=0,this.shiftY=0,this.mode=-1}start(t,o,s,n,a,i=!1,r=s,h=n,f=1){const l=this.uniforms;t.updateMatrixWorld();const c=!i&&a===this.lastCar&&o===this.mode&&this.before.width===s&&this.before.height===n&&t.position.distanceToSquared(this.position)<12&&Math.abs(t.quaternion.dot(this.orientation))>.993;l.activeHistory.value=c,l.seeCar.value=!!a,a?.userData.shutterBounds?l.bodyBounds.value.copy(a.userData.shutterBounds):l.bodyBounds.value.set(.926,1.53,-2.21,2.31),this.index=c&&f>0?(this.index+1)%Va.length:0;const[p,d]=Va[this.index],u=f*p/r,m=f*d/h;l.shutterJitter.value.set(c?this.shiftX-u:0,c?this.shiftY-m:0),this.shiftX=u,this.shiftY=m,l.reconstruction.value=1-r/s,this.lens.copy(t.projectionMatrix),t.projectionMatrix.elements[8]+=2*u,t.projectionMatrix.elements[9]+=2*m,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),this.before.setSize(s,n),this.after.setSize(s,n),l.history.value=this.before.texture,c&&(l.worldPrevious.value.multiplyMatrices(this.basis,t.matrixWorld),a&&(a.updateMatrixWorld(),l.eyeToBody.value.copy(a.matrixWorld).invert().multiply(t.matrixWorld),l.bodyPrevious.value.multiplyMatrices(this.basis,this.body).multiply(l.eyeToBody.value)))}complete(t,o,s){this.basis.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s&&this.body.copy(s.matrixWorld),this.position.copy(t.position),this.orientation.copy(t.quaternion),t.projectionMatrix.copy(this.lens),t.projectionMatrixInverse.copy(this.lens).invert(),this.lastCar=s,this.mode=o;const n=this.before;this.before=this.after,this.after=n}dispose(){this.before.dispose(),this.after.dispose()}}function id(e,t,o,s){return!Number.isFinite(e)||!(t>0)?0:Math.min(1.75,Math.abs(e)/t*o*ar(e,o,s))}class rd{constructor(){this.uniforms={wheelGeometry:{value:new Ct},hubMotion:{value:Array.from({length:4},()=>new Ct)},hubProjection:{value:new Pt},rolling:{value:!1}}}update(t,o,s,n,a){const i=this.uniforms;if(i.rolling.value=!1,!o||!s?.tyres||!(n>0)||!a)return;const{track:r,wheelbase:h,wheelRadius:f,tyreWidth:l=.164}=s.spec;i.wheelGeometry.value.set(r*.5,h*.5,f,l*.5);for(let c=0;c<4;c++){const p=id(s.tyres[c].speed,f,n,a),d=s.wheelSteer[c];i.hubMotion.value[c].set(f+s.wheelDrop[c],Math.sin(d),Math.cos(d),p),p>.013&&(i.rolling.value=!0)}i.rolling.value&&i.hubProjection.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(o.matrixWorld)}}const cd=`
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
`;function ld(){const o=new Float32Array(262144),s=et(3541);for(const[i,r]of[[4,.43],[8,.255],[16,.155],[32,.104],[64,.056]]){const h=Float32Array.from({length:i**3},s),f=64/i,l=i*i,c=Array.from({length:64},(d,u)=>{const m=Math.floor(u/f),g=u/f-m;return[m,(m+1)%i,g*g*(3-2*g)]});let p=0;for(const[d,u,m]of c)for(const[g,v,x]of c){const w=d*l+g*i,y=d*l+v*i,b=u*l+g*i,k=u*l+v*i,M=(1-x)*(1-m),z=x*(1-m),C=(1-x)*m,S=x*m;for(const[_,P,A]of c){const D=h[_+w]*M+h[_+y]*z+h[_+b]*C+h[_+k]*S,F=h[P+w]*M+h[P+y]*z+h[P+b]*C+h[P+k]*S;o[p++]+=r*(D+(F-D)*A)}}}const n=Uint8Array.from(o,i=>Math.min(255,Math.max(0,128+398*(i-.5)))),a=new lc(n,64,64,64);return a.format=Go,a.minFilter=a.magFilter=_t,a.wrapR=a.wrapS=a.wrapT=Xt,a.unpackAlignment=1,a.needsUpdate=!0,a}class fd{constructor(){const t=this.buffer=new Re(1,1,{type:ae,depthBuffer:!1,minFilter:xn,magFilter:xn});this.uniforms={air:{value:t.texture},airSize:{value:new mt},banks:{value:ld()},occluder:{value:null},toSun:{value:new Pt},eyeToWorld:{value:new Pt},hazeData:{value:new Ct},fogTint:{value:new vt},sunTint:{value:new vt}}}draw(t,o,s,n,a,i,r,h,f){const l=this.uniforms;if(!a.mist||!n.shadow.map||!t.shadowMap.enabled){l.hazeData.value.set(0,0,0,0);return}const c=a.mist<.001?5:3.5,p=Math.ceil(r/c),d=Math.ceil(h/c);this.buffer.setSize(p,d),jo(this.buffer,f,.026),l.airSize.value.set(p,d),l.occluder.value=n.shadow.map.texture,l.toSun.value.multiplyMatrices(n.shadow.matrix,s.matrixWorld),l.eyeToWorld.value.copy(s.matrixWorld),l.hazeData.value.set(a.mist,a.mistSun,a.mistLift,a.seconds),l.fogTint.value.copy(i.color),l.sunTint.value.copy(n.color),t.setRenderTarget(this.buffer),t.render(o,s)}}const hd=`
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
`,dd=`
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
`,ud=`
  varying vec2 uv0;
  void main(){
    uv0 = uv;
    gl_Position=vec4(position.xy,0.,1.);
  }
`,Wo=`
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
`,pd=Wo+`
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
`,md=Wo+ir+cd+dd+`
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
`,gd=Wo+`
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
`;class qa{constructor(t){const o=new Hn(1,1,Xn);this.samples=Math.min(2,t.capabilities.maxSamples),this.level=0,this.sceneBuffer=new Re(1,1,{samples:this.samples,type:ae,depthTexture:o}),this.shading=new Re(1,1,{depthBuffer:!1}),this.size=new mt,this.frames=new ad,this.wheels=new rd,this.mist=new fd,this.uniforms={...this.mist.uniforms,...this.wheels.uniforms,...this.frames.uniforms,lensShift:{value:new mt},cabin:{value:!1},inspection:{value:!1},radiance:{value:this.sceneBuffer.texture},contact:{value:this.shading.texture},depths:{value:o},texel:{value:new mt},slope:{value:new mt},clipPlanes:{value:new mt},light:{value:new Z},shutter:{value:0},shafts:{value:0},wet:{value:0},focusMetres:{value:0},iris:{value:1}};const s=new Ut(2,2),n=(a,i)=>{const r=new At({vertexShader:ud,fragmentShader:a,uniforms:this.uniforms,depthWrite:!1,depthTest:!1,toneMapped:i}),h=new st(s,r);h.frustumCulled=!1;const f=new Je;return f.add(h),f};this.ambient=n(pd,!1),this.scatter=n(Wo+hd,!1),this.accumulate=n(Wo+nd,!1),this.finish=n(md,!0),this.interior=n(gd,!0),this.interior.children[0].material.transparent=!0}sampling(t){if(t===this.level)return;this.level=t;const o=t?0:this.samples;this.sceneBuffer.samples!==o&&(this.sceneBuffer.dispose(),this.sceneBuffer.samples=o)}draw(t,o,s,n,a,i){const{vehicle:r=null,mode:h,focus:f=0,car:l=null,reset:c=!1,dt:p=0,blur:d=1,band:u=null,level:m=0}=i;this.sampling(m);const g=this.uniforms;g.cabin.value=!1,g.inspection.value=!1,g.radiance.value=this.sceneBuffer.texture,g.depths.value=this.sceneBuffer.depthTexture,t.getDrawingBufferSize(this.size);const{x:v,y:x}=this.size,w=xi(m,v,x),y=Math.round(v*w),b=Math.round(x*w);this.frames.start(s,h,v,x,l,c,y,b,fc(r?.speed)),this.sceneBuffer.setSize(y,b),this.shading.setSize(Math.ceil(v/2),Math.ceil(x/2)),jo(this.sceneBuffer,u,.054),jo(this.frames.after,u,.048),jo(this.shading,u,.01),g.texel.value.set(1/y,1/b),g.lensShift.value.set(s.projectionMatrix.elements[8],s.projectionMatrix.elements[9]),g.slope.value.set(1/s.projectionMatrix.elements[0],1/s.projectionMatrix.elements[5]),g.clipPlanes.value.set(s.near,1-s.near/s.far),g.shutter.value=ar(r?.u??0,p,d),this.wheels.update(s,l,r,p,d),g.wet.value=a.wetness,g.focusMetres.value=f,g.iris.value=i.aperture??1,g.shafts.value=a.shaft,t.setRenderTarget(this.sceneBuffer),t.clear(),t.render(o,s),g.light.value.subVectors(n.position,n.target.position).transformDirection(s.matrixWorldInverse),this.mist.draw(t,this.scatter,s,n,a,o.fog,y,b,u),t.setRenderTarget(this.shading),t.render(this.ambient,s),t.setRenderTarget(this.frames.after),t.render(this.accumulate,s),this.frames.complete(s,h,l),g.texel.value.set(1/v,1/x),g.radiance.value=this.frames.before.texture,t.setRenderTarget(i.film?.frame||null),t.clear(),Sl(t,this.finish,s,u)}drawInterior(t,o,s,n=!1){const a=this.uniforms,i=this.interiorBuffer??=new Re(1,1,{samples:this.samples,type:ae,depthTexture:new Hn(1,1,Xn)}),{x:r,y:h}=t.getDrawingBufferSize(this.size);i.setSize(r,h),this.shading.setSize(Math.ceil(r/2),Math.ceil(h/2)),jo(this.shading,null),a.cabin.value=!0,a.inspection.value=n,a.lensShift.value.set(s.projectionMatrix.elements[8],s.projectionMatrix.elements[9]),a.radiance.value=i.texture,a.depths.value=i.depthTexture,a.texel.value.set(1/r,1/h),a.slope.value.set(1/s.projectionMatrix.elements[0],1/s.projectionMatrix.elements[5]),a.clipPlanes.value.set(s.near,1-s.near/s.far),t.setRenderTarget(i),t.setClearColor(0,0),t.clear(),t.render(o,s),t.setRenderTarget(this.shading),t.render(this.ambient,s),t.setRenderTarget(null),t.render(this.interior,s)}}function xd(e,t){const o=e.target.position,{camera:s,mapSize:n}=e.shadow,a=new Z().crossVectors(s.up,t).normalize(),i=new Z().crossVectors(t,a).normalize();function r(h,f){const l=o.dot(h);o.addScaledVector(h,Math.round(l/f)*f-l)}r(a,(s.right-s.left)/n.x),r(i,(s.top-s.bottom)/n.y),e.position.copy(o).add(t)}function vd(e,t,o){const{camera:s}=e.shadow,n=s.right-s.left,a=s.top-s.bottom,i=new Z().crossVectors(s.up,t).normalize(),r=new Z().crossVectors(t,i).normalize(),h=.05*Math.min(n,a),f=new Z;return(l,c=!1)=>{const p=e.target.position,d=c||l.distanceToSquared(p)>h*h;return d&&(p.copy(l),xd(e,t)),f.subVectors(l,p),o.set(.5+f.dot(i)/n,.5+f.dot(r)/a),d}}function bd(e){const t=It(672,966,e)*(1-It(1009,1212,e)),o=It(1280,1460,e)*(1-It(1460,1635,e)),s=It(1590,1734,e)*(1-It(1755,1870,e)),n=It(1800,2300,e);return Math.min(1,.018+.112*t+.252*o+.58*s+.982*n)}class yd{constructor(t,o,s,n,a){this.scene=s,this.track=t,this.base=o,this.sun=n,this.bounce=a,this.live={...o,seconds:0,opening:0,mist:0,mistLift:0,mistSun:0},this.cold=new vt(o.sunColor),this.warm=new vt(16762484),this.rainFog=new vt(o.fog),this.afterFog=new vt(9931895),this.blue=new vt(o.sky),this.fill=new vt(15000814),this.sample(0)}sample(t,o=0){const s=this.scene.fog,n=this.live,a=this.base;n.seconds=o;const i=this.track.sample(t);if(n.mistLift=i.y,this.track.id==="santa"&&!this.track.layby){const r=n.opening=bd(t),h=Math.sqrt(r),f=It(696,954,t)*(1-It(1082,1357,t)),l=It(1960,2150,t)*(1-It(2310,2440,t));n.sun=a.sun+r*4.37,n.bounce=a.bounce-.27*r,n.environment=a.environment-.114*r,n.shaft=.042+.047*r,n.leaf=a.leaf+.076*r,n.mist=.00123+.0022*f+.0046*r+.0057*l,n.mistSun=.075+1.62*r,this.scene.environmentIntensity=n.environment,s.color.lerpColors(this.rainFog,this.afterFog,h*.91),s.density=a.density*(1-.49*r),this.sun.color.lerpColors(this.cold,this.warm,Math.min(1,h*1.38)),this.sun.intensity=n.sun,this.bounce.intensity=n.bounce,this.bounce.color.lerpColors(this.blue,this.fill,h)}else if(this.track.id==="bicaz"){const r=It(1010,1230,t)*(1-It(2710,2950,t)),h=It(316,336,t)*(1-It(392,411,t));n.opening=.54*(1-h),n.mist=(46e-5+.00117*r)*(1-.97*h),n.mistSun=.89+r*.33}else this.track.id==="apuseni"?(n.opening=.52,n.mist=79e-5,n.mistSun=.95):this.track.id==="balea"&&(n.mist=32e-5,n.mistSun=.28);return n}}function To(e,t){let o=0,s=1;for(;e>0;)s/=t,o+=s*(e%t),e=Math.floor(e/t);return o}function wd(e,t,o,s){if(!e)return{time:0,lensX:0,lensY:0,pixelX:0,pixelY:0};const n=e+1>>1,a=e&1?1:-1,i=Math.PI*To(n,3),r=o>0?a*t/(2e3*o)*Math.sqrt(To(n,5)):0;return{lensX:r*Math.cos(i),lensY:r*Math.sin(i),pixelX:a*(To(n,7)-.5),pixelY:a*(To(n,11)-.5),time:s>0?a*.5*To(n,2)/s:0}}function Md(e,t,o,s,n){e.translateX(t.lensX),e.translateY(t.lensY);const a=e.projectionMatrix.elements;a[8]+=2*t.pixelX/s-a[0]*t.lensX/o,a[9]+=2*t.pixelY/n-a[5]*t.lensY/o,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}const kd=`
  varying vec2 coord;
  void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
`,zd=`
  uniform sampler2D frame;
  uniform float fraction;
  varying vec2 coord;
  void main(){
    gl_FragColor=vec4(texture2D(frame,coord).rgb,fraction);
  }
`,Sd=`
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
`;class _d{constructor(){const t=()=>new Re(1,1,{depthBuffer:!1,type:ae});this.frame=t(),this.image=t(),this.samples=0,this.uniforms={frame:{value:this.frame.texture},film:{value:this.image.texture},sensitivity:{value:1},fraction:{value:1}},this.quad=new Ut(2,2);const o=(s,n)=>{const a=new At({vertexShader:kd,fragmentShader:s,uniforms:this.uniforms,depthTest:!1,depthWrite:!1,transparent:n,toneMapped:!n,blending:n?hc:dc}),i=new Je,r=new st(this.quad,a);return r.frustumCulled=!1,i.add(r),i};this.expose=o(zd,!0),this.display=o(Sd,!1)}size(t,o){(this.frame.width!==t||this.frame.height!==o)&&(this.samples=0,this.frame.setSize(t,o),this.image.setSize(t,o))}add(t,o){t.setRenderTarget(this.image),this.samples||t.clear(),this.uniforms.fraction.value=1/++this.samples,t.render(this.expose,o),t.setRenderTarget(null)}show(t,o,s){this.uniforms.sensitivity.value=Math.pow(2,s),t.setRenderTarget(null),t.clear(),t.render(this.display,o)}dispose(){this.quad.dispose(),this.expose.children[0].material.dispose(),this.display.children[0].material.dispose(),this.frame.dispose(),this.image.dispose()}}const ss=[{name:"Front",angle:-155,elevation:2.4,radius:7.7,focal:45},{name:"Rear",angle:27,elevation:6,radius:7.94,focal:44},{name:"Profile",angle:-88,elevation:1.55,radius:8.9,focal:51},{name:"Overhead",angle:148,elevation:48,radius:13.9,focal:42},{name:"Close-up",angle:-158,elevation:4,height:.62,pan:-1.64,radius:4.7,focal:78}],ns=[{id:"focal",label:"Lens",values:[16,20,24,28,32,35,38,40,42,44,45,48,50,51,55,60,65,70,75,78,80,85,90,100,110,120,135,150],format:e=>e+" mm"},{id:"aperture",label:"Aperture",values:[1.2,1.4,1.8,2,2.8,4,5.6,8,11,16,0],format:e=>e?"ƒ/"+e:"All in focus"},{id:"shutter",label:"Shutter",values:[0,2e3,1e3,500,250,125,80,60,40,30],format:e=>e?"1/"+e:"Freeze"},{id:"ev",label:"Exposure",values:Array.from({length:13},(e,t)=>(t-6)/3),format:e=>(e>0?"+":"")+e.toFixed(1)+" EV"},{id:"roll",label:"Roll",values:Array.from({length:51},(e,t)=>t-25),format:e=>(e>0?"+":"")+e+"°"}],cn=["Car","Near side","Far side","Landscape"];function Cd(e,t){return t===3?90:Math.max(.61,e+(t===1?-.86:t===2?.86:0))}const as=41,Pd=[[1,0,1],[-1,0,1],[1,8,1],[-1,8,1],[1,0,.68],[-1,0,.68],[1,16,1],[-1,16,1],[1,1,.42],[-1,1,.42],[1,25,.64],[-1,25,.64],[1,-3,.34],[-1,-3,.34]];function rr(e,t){const o=t.halfWidth*.83,s=t.halfLength*.818;return[[0,.77,0],[0,.54,s],[0,.54,-s],[0,1.27,.26],[o,.51,s],[-o,.51,s],[o,.51,-s],[-o,.51,-s],[o,.48,0],[-o,.48,0]].map(n=>new Z(...n).applyQuaternion(e.quaternion).add(e.position))}function cr(e,t,o,s=1/0){let n=0;for(let a=0;a<t.length&&n<s;a++)o(e,t[a])&&(n+=a<4?3:1);return n}function Dd(e,t,o,s){if(!s)return;const n=e.v*s,a=-e.u*s;o.translateX(n),o.translateZ(a),o.rotateY(-e.rate*s),t.wheelSpin=e.wheelSpin.map((i,r)=>i+e.tyres[r].speed*s/e.spec.wheelRadius),e.wiper.running&&(t.sweep=lt(t.sweep+s/e.wiper.duration,Math.floor(t.sweep),Math.floor(t.sweep)+1))}class Ad extends uc{constructor(t){super(),this.hdr=t,this.film=t?new _d:null,this.done=0,this.dirty=!0,this.ev=0,this.aperture=2.8,this.shutter=125,this.targetPlane=0,this.setPose(0)}setPose(t){this.index=(t+ss.length)%ss.length,this.replayLens=!1,this.reset(),Object.assign(this,ss[this.index]),this.findAngle=!0,this.depth=!1,this.targetPlane=0,this.invalidate()}fromTripod(t,o,s){const n=o.position.clone().sub(t.target).applyQuaternion(s.quaternion.clone().invert());this.angle=Math.atan2(n.x,n.z)*180/Math.PI,this.radius=n.length(),this.elevation=Math.asin(n.y/this.radius)*180/Math.PI,this.height=t.height,this.pan=t.pan,this.roll=t.roll,this.frameX=t.frameX,this.frameY=t.frameY;const a=o.aspect<1.38?1.38/o.aspect:1;this.focal=t.focal*a,this.replayLens=!0,this.findAngle=!1,this.invalidate()}change(t,o){if(t==="pose"){this.setPose(this.index+o);return}if(t==="focus")this.targetPlane=(this.targetPlane+o+cn.length)%cn.length;else{const s=ns.find(a=>a.id===t);if(!s)return;let n=s.values.indexOf(this[t]);if(n<0){const a=s.values.findIndex(i=>i>this[t]);n=(a<0?s.values.length:a)-(o>0?1:0)}this[t]=s.values[lt(n+o,0,s.values.length-1)]}t==="ev"?this.dirty=!0:this.invalidate()}get progress(){return this.done/as}get controls(){const o=(this.hdr?ns:ns.filter(({id:s})=>!["aperture","shutter"].includes(s))).map(({id:s,label:n,format:a,values:i})=>({id:s,label:n,text:a(s==="focal"?Math.round(this[s]):this[s]),first:this[s]===i[0],last:this[s]===i.at(-1)}));return this.hdr&&o.splice(2,0,{id:"focus",label:"Focus",text:cn[this.targetPlane]}),[{id:"pose",label:"Camera",text:this.replayLens?"Replay":ss[this.index].name},...o]}orbit(t,o,s=!1){s?(this.frameX=lt(this.frameX+t,.108,.892),this.frameY=lt(this.frameY+o,.125,.875)):(this.angle=(this.angle+t*248)%360,this.elevation=lt(this.elevation+o*101,-12,84)),this.invalidate()}dolly(t){this.radius=lt(this.radius*Math.exp(t),2.72,this.replayLens?96:24),this.invalidate()}invalidate(){this.film&&(this.film.samples=0),this.done=0,this.dirty=!0}avoidObstacles(t,o,s,n){const{angle:a,radius:i,elevation:r,focal:h}=this,f=rr(o,s.spec),l=ns[0].values;let c,p=1/0;for(const[d,u,m]of Pd){this.angle=d*a,this.elevation=lt(r+u,-12,84),this.radius=Math.max(2.94,i*m),super.place(t,o,s,n);const g=cr(t.position,f,n.blocked,p);if(g>=p)continue;const v=h*this.radius/i;if(this.focal=l.reduce((x,w)=>Math.abs(x-v)<Math.abs(w-v)?x:w),p=g,c={angle:this.angle,elevation:this.elevation,radius:this.radius,focal:this.focal},g===0)break}Object.assign(this,c)}place(t,o,s,n){this.findAngle&&n?.blocked&&this.avoidObstacles(t,o,s,n),this.findAngle=!1,super.place(t,o,s,n),t.aspect<1.38&&(t.fov=2*Math.atan(Math.tan(t.fov*Math.PI/360)*1.38/t.aspect)*180/Math.PI),this.focusDepth=Cd(t.position.distanceTo(this.target),this.targetPlane)}expose(t,o,s,n,a){const i=this.ray;t.position.sub(o.position),Dd(s,n,o,i.time),t.position.add(o.position),vi(t,this),Md(t,i,this.focusDepth,a.width,a.height)}capture(){this.requested=!0}draw(t,o,s){const n=t.r,a=n.domElement;let i=this.done>=as;if(!(!this.dirty&&!this.requested&&i)){if(!i||!this.hdr){this.film&&this.film.size(a.width,a.height),this.ray=wd(this.done,this.focal,this.aperture,this.shutter);const r=n.toneMappingExposure;this.hdr||(n.toneMappingExposure*=Math.pow(2,this.ev));try{t.draw(o,2,0,0,this)}finally{n.toneMappingExposure=r}this.done=this.hdr?this.film.samples:as,i=this.done>=as}if(this.film?.show(n,t.cam,this.ev),this.dirty=!1,i&&this.requested){this.requested=!1;const r=o.track.name+" "+Math.round(o.s)+"m "+Math.round(this.focal)+"mm";pc(a,r,h=>s(h?"Photo captured":"Capture unavailable"))}}}dispose(){this.film?.dispose()}}const Td={balea:[[384,4.07,1.19],[595,10.5,13],[843,-9,12],[1752,11.3,9.3],[1875,-9,14],[2069,11,15],[2295,-4.36,1.15],[2609,5.63,2.1],[2847,11,12],[3029,-6.2,1.86],[3177,10,7.8]],santa:[[341,-5,.81],[1030,-5.24,2.77],[1270,5.75,2.53],[2292,-4.21,.92],[2652,-5.6,1.35],[2861,4.62,3.8],[3064,-4.77,1.01],[3186,-5.6,2.1]],bicaz:[[324,3.8,.87],[415,-3.96,1.24],[612,-8.4,7],[806,10,6],[1375,4.92,1.13],[1955,-5.24,2.53],[2338,-4.43,1.38],[2700,3.7,.67]],dobrogea:[[160,7.8,1.4],[485,-9,4.5],[1217,7,.8],[1489,-5,1.1],[2170,14,7.7],[2352,11,5.8],[3178,-7,1.74]],apuseni:[[156,5.13,1.31],[622,-7,4.14],[1e3,7.44,6],[1810,4.7,.74],[2415,6.8,1.8],[2676,9.3,4.89],[2917,6.43,2.03],[3167,-6.2,1.37],[3482,5.6,1.21]]},Ea=[4.25,4.14,4.71,3.8,5.42,4.02,4.95,3.91,4.46],Wa=[null,null,3,null,null,1,null,2,null,null,0,null,null,3],Oa=e=>Math.round(e*vs),Uo=(e,t,o)=>e.sample(t.start+(t.end-t.start)*o);function Ld(e){const t=[];let o=e.start;for(const s of[...e.cuts,e.tick]){const n=t.length;for(;o<s;){const a=t.length,i=e.sample(o),r=Math.min(Ea[a%Ea.length],Math.max(3,76/Math.max(1,Math.abs(i.u))));let h=Math.min(s,o+Oa(r));const f=s-h;f>0&&f<Oa(1.86)&&(r+f/vs<5.4?h=s:h=Math.floor((o+s)/2)),t.push({start:o,end:h,index:a,opening:a===n,closing:h===s}),o=h}}return t}const ro=new Z,ln=new Z,Ga=new pe,is=new Z;function Fd(e,t,o){Ga.copy(e.quaternion).invert();let s=0;for(let n=0;n<8;n++){is.set((n&1?1:-1)*(o.halfWidth+.105),n&2?1.46:0,(n&4?1:-1)*(o.halfLength+.048)).applyQuaternion(t.quaternion).add(t.position).sub(e.position).applyQuaternion(Ga);const a=Math.max(Math.abs(is.x)/e.aspect,Math.abs(is.y));s=Math.max(s,a/Math.max(.15,-is.z))}return .846*10.125/s}class jd extends mc{constructor(t,o,s,n=!1){super({station:t,side:o,rise:s,height:.786,pan:-.13,frameY:.51}),this.broadcast=!0,this.wide=n,this.mic={}}place(t,o,s,n){super.place(t,o,s,n);const a=ro.subVectors(t.position,this.target).length(),i=this.wide?.73:1,r=4.46*a/Math.sqrt(1+(a/26)**2),h=Math.min(1,t.aspect*9/16),f=lt(r*i,5,109)*h,l=Fd(t,o,s.spec);this.focal=f/(1+(f/l)**10)**.1,t.fov=2*Math.atan(10.125/this.focal)*180/Math.PI,this.focus=this.wide?0:a,ro.normalize(),ln.set(s.v,0,-s.u).applyQuaternion(o.quaternion);const c=s.track.sample(this.station).heading;this.mic.distance=a,this.mic.radial=ln.dot(ro),this.mic.pan=Math.sign(this.side)*(ro.z*Math.cos(c)-ro.x*Math.sin(c)),this.mic.front=ln.set(0,0,-1).applyQuaternion(o.quaternion).dot(ro),this.mic.listener??={track:s.track,s:this.station,offset:this.side,yaw:-Math.sign(this.side)*Math.PI*.5,cover:gc(s.track,this.station)}}}const Rd=[.48,.06,.94,.28,.7,.001,.999];function Ud(e,t,o,s){const n=new Pe;return Rd.map(a=>(_e(n,Uo(e,t,a),s),rr(n,o)))}function Bd(e,t,o){const s=new Pe,n=[],a=t.end-.001;for(let i=t.start;_e(s,e.sample(i),o),n.push(new Z(0,.786,-.13).applyQuaternion(s.quaternion).add(s.position)),i!==a;i=Math.min(a,i+8));return n}function Nd(e,t){const o=new Z,s=new Z;for(let n=1;n<e.length;n++){o.subVectors(e[n],e[n-1]),s.subVectors(t,e[n-1]);const a=lt(s.dot(o)/Math.max(1e-5,o.lengthSq()),0,1);if(s.addScaledVector(o,-a).lengthSq()<3.05**2)return!0}return!1}function Vd(e,t,o,s,n){const a=Uo(e,t,0),i=Uo(e,t,.999),r=Uo(e,t,.5),[h,f]=[Math.min(a.s,i.s),Math.max(a.s,i.s)],l=s.gallery&&f>s.gallery[0]&&h<s.gallery[1],c=Td[s.id]?.find(([A])=>A>=h&&A<f),p=i.s<a.s?-1:1,d=f-h<7,{index:u,opening:m,closing:g}=t,v=Wa[u%Wa.length];if(!m&&!g&&!c&&!d&&v!==null)return{mode:v};const x=u%2?1:-1,w=s.width*.5,y=c?.[0]??(m?Math.max(a.s+8,i.s-3):d?r.s+7.3*x:g?i.s-8*p:Uo(e,t,[.58,.44,.69,.38][u%4]).s),b=c?.[1]??x*(w+[1.72,.52,1.23,2.36][u%4]),k=c?.[2]??(m?.75:l?1.66:[1.37,.79,3.4,1.59,2.57][u%5]),M=[[y,b,k],[y,-b,k],[y+3.4,x*(w+.5),1.87],[y-3.1,-x*(w+.78),2.71],[r.s,x*(w+.29),3.7],[r.s,-x*(w+.38),3.21],[r.s,0,l?3.96:11.6]];if(m&&a.s<3&&f<40){const A=f<6?6.75:Math.max(18,f-1);M.unshift([A,-w+.09,1.08],[A,w-.12,1.18])}l&&M.unshift([y,4.02,1.51],[r.s,-4.28,1.64]);const z=Ud(e,t,n,s),C=new Z,S=Bd(e,t,s);let _=1/0,P;for(const[A,D,F]of M){const T=new jd(A,D,F,F>4.5);if(T.anchor(C,s,o),Nd(S,C))continue;let R=0;for(const L of z){if(C.distanceToSquared(L[0])<10.89){R=1/0;break}if(o.blocked&&(R+=cr(C,L,o.blocked,_-R)),R>=_)break}if(!(R>=_)&&(_=R,P=T,!R))break}return!P||_>7?{mode:u%2?3:2}:{mode:2,shot:P}}class Id{constructor(t,o){this.tape=t,this.world=o,this.clips=Ld(t)}at(t){const o=this.clips.find(a=>a.end>t)??this.clips.at(-1);if(!o)return{mode:2};const{spec:s,track:n}=this.tape.chapters[0].state;return o.camera??=Vd(this.tape,o,this.world,n,s)}}const lr=2;function qd(e,{wheelRadius:t,tyreWidth:o=.155,track:s,wheelbase:n,pickup:a}){const i=[],r=[],h=[],f=[];function l(p,d){const{position:u,normal:m}=p.attributes,g=new Map,v=new Uint32Array(u.count),x=[],w=i.length/3,y=d<0?120:d<.5?a?19:25:31;for(let M=0;M<u.count;M++){const z=u.getX(M),C=u.getY(M),S=u.getZ(M),_=Math.round(z*y)+512*(Math.round(C*y)+512*Math.round(S*y));let P=g.get(_);P===void 0?(P=i.length/3,g.set(_,P),i.push(z,C,S),r.push(m.getX(M),m.getY(M),m.getZ(M)),h.push(d,0),x.push(1)):(i[P*3]+=z,i[P*3+1]+=C,i[P*3+2]+=S,r[P*3]+=m.getX(M),r[P*3+1]+=m.getY(M),r[P*3+2]+=m.getZ(M),x[P-w]++),v[M]=P}for(let M=0;M<x.length;M++){const z=(M+w)*3;for(let C=0;C<3;C++)i[z+C]/=x[M];Math.hypot(r[z],r[z+1],r[z+2])<1e-5&&(r[z+1]=1)}const b=p.index?.array||null,k=new Set;for(let M=0;M<(b?.length||u.count);M+=3){const z=v[b?b[M]:M],C=v[b?b[M+1]:M+1],S=v[b?b[M+2]:M+2];if(z===C||z===S||C===S)continue;const _=Math.min(z,C,S),P=Math.max(z,C,S),A=z+C+S-P-_,D=(_*65536+A)*65536+P;k.has(D)||(k.add(D),f.push(z,C,S))}}for(const p of e)l(p.geometry,p.tone);for(const p of[-1,1])for(const d of[-1,1])for(const[u,m,g]of[[t,o-.008,.05],[t*.593,o+.005,.53],[t*.216,o+.022,.88]]){const v=new Bo(u,u,m,28).rotateZ(Math.PI/2).translate(p*s*.5,t,d*n*.5),x=h.length;l(v,g);for(let w=x+1;w<h.length;w+=2)h[w]=1;v.dispose()}const c=new $t;return c.setAttribute("position",new yt(i,3)),c.setAttribute("normal",new yt(r,3)),c.setAttribute("ink",new yt(h,2)),c.setIndex(f),c.normalizeNormals(),c.computeBoundingSphere(),c.boundingSphere.radius+=.42,c}const Ed=`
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
  }`,Wd=`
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
  }`;function Od(e){return ze.smoothstep(e,3.8,10.2)*(1-ze.smoothstep(e,65,108))}function Gd(e){const t=Math.abs(e);return ze.lerp(.3,1,ze.smoothstep(t,2.5,9))*(1-ze.smoothstep(t,170,260))}class Ts{constructor(t,o){const{panels:s,ride:n}=t.silhouette();this.geometry=qd(s,o);const a=this.uniforms={hub:{value:new Z(o.track*.5,o.wheelbase*.5,n)},chassis:{value:new Ct},fade:{value:0},stopLight:{value:0}},i=this.root=new Yt;i.name="Personal best",i.visible=!1;for(const r of[!0,!1]){const h=new At({uniforms:a,vertexShader:Ed,fragmentShader:r?"void main(){gl_FragColor=vec4(0.);}":Wd,side:ct,transparent:!0,forceSinglePass:!0,depthWrite:r,colorWrite:!r,depthFunc:r?xc:vc}),f=new st(this.geometry,h);f.renderOrder=r?11:12,f.layers.set(lr),i.add(f)}}update(t,o,s=!1,n=!1){const a=o?o.s-t.s:0,i=!o||s&&n&&Math.abs(a)<4&&Math.abs(o.offset-t.offset)<1.7?0:(s?Gd:Od)(a);this.root.visible=i>0,i&&(_e(this.root,o,t.track),this.uniforms.fade.value=i,this.uniforms.chassis.value.set(o.roll,o.pitch,o.heave,o.steer),this.uniforms.stopLight.value=Math.min(1,o.brake*2.7))}dispose(){this.root.removeFromParent(),this.geometry.dispose(),this.root.children.forEach(t=>t.material.dispose())}}function fr(e,t,o){return Math.abs(t.s-e.s)<2*o.halfLength+.5&&Math.abs(t.offset-e.offset)<2*o.halfWidth+.15}class $d{constructor(t,o,s){this.car=t,this.body=o,this.ghost=new Ts(s,t.dynamics),this.spin=0,o&&(o.root.visible=!1)}addTo(t){t.add(this.ghost.root),this.body&&t.add(this.body.root)}update(t,o,s,n=0,a=!1){const{body:i}=this,r=o&&fr(t,o,this.car.dynamics),h=!!o&&!!i&&!r;this.ghost.update(t,h?null:o,!0,a),i&&(i.root.visible=h&&Math.abs(o.s-t.s)<900,i.root.visible&&(_e(i.root,o,t.track),this.spin=(this.spin+o.speed*s/this.car.dynamics.wheelRadius)%(Math.PI*2),i.setFinish?.(null,n,0,o.lights),i.update({steer:o.steer,brake:lt(o.brake,0,1),roll:o.roll,pitch:o.pitch,heave:o.heave,rainClock:t.view?.rainClock,spin:this.spin,speed:Math.abs(o.speed)*3.6,gear:1})))}dispose(){this.ghost.dispose();const{body:t}=this;t&&(t.root.removeFromParent(),t.root.traverse(o=>{o.geometry?.dispose();for(const s of[o.material].flat())s?.dispose()}))}}const Yd={south:6.5,north:6.3},ne=5.9,co=1;let lo;function $a(){if(lo)return lo;const e=document.createElement("canvas"),t=e.getContext("2d");return e.width=1024,e.height=400,t.fillStyle="#14181b",t.fillRect(0,0,1024,400),t.fillStyle="#ffc329",t.fillRect(14,14,996,372),t.fillStyle="#14181b",t.textAlign="center",t.textBaseline="middle",t.font='italic 800 190px "Barlow Condensed",Impact,sans-serif',t.fillText("RADAR",512,140,940),t.font='800 92px "Barlow Condensed",Impact,sans-serif',t.fillText("RANKING DE LOS VALIENTES",512,300,940),lo=new Tn(e),lo.colorSpace=Ht,lo.anisotropy=8,lo}class Hd{constructor(t,o){const{track:s,course:n}=t;this.root=new Yt,this.root.name="Speed cameras",this.parts=[],this.posts=[],this.lights={},this.course=n;const a=(l,c=!0)=>{const p=new Mt(l);return c&&(p.onBeforeCompile=d=>t.receiveLamps(d)),this.parts.push(p),p},i=a({color:9278873,roughness:.42,metalness:.55}),r=a({color:15001315,roughness:.5}),h=a({color:790547,roughness:.12,metalness:.3}),f=a({map:$a(),roughness:.55});o.lamps&&(f.emissive.set(16777215),f.emissiveMap=$a(),f.emissiveIntensity=.22);for(const[l,{way:c,s:p}]of Object.entries(bc)){const d=yc.find(M=>M.id===l),u=d?.sample(p);if(!u)continue;const m=new Yt,g=(d.datum??0)-(s.datum??0),v=Yd[c];m.position.set(u.x,u.y+g,u.z),m.rotation.y=-u.heading;const x=u.x+Math.cos(u.heading)*v,w=u.z+Math.sin(u.heading)*v,y=t.ground(x,w)-m.position.y-.3,b=(M,z,...C)=>{const S=new st(M,z);return S.position.set(...C),S.castShadow=S.receiveShadow=!0,this.parts.push(M),m.add(S),S};b(new Bo(.075,.12,ne+.35-y,14),i,v,(ne+.35+y)/2,0),b(new Bo(.055,.075,v-co+.1,12).rotateZ(Math.PI/2),i,(v+co)/2,ne,0),b(new Le(.34,.9,.26),r,v-.02,y+1.75,.16);for(const M of[co+.35,co+1.15])b(new Le(.26,.24,.52),r,M,ne-.24,.12),b(new Le(.32,.03,.62),i,M,ne-.1,.14),b(new Bo(.075,.075,.05,18).rotateX(Math.PI/2),h,M,ne-.25,.4);b(new Le(.3,.2,.16),h,co+.75,ne-.25,.2),b(new Le(2.5,1,.05),i,v-1.9,ne-.12,.1),b(new Ut(2.46,.96),f,v-1.9,ne-.12,.13).castShadow=!1;const k=new mn(new ti({color:16777215,map:Xd(),blending:Ee,transparent:!0,depthWrite:!1,fog:!1}));k.position.set(co+.75,ne-.25,.35),k.scale.setScalar(7),k.visible=!1,this.parts.push(k.material),this.lights[c]=k,m.add(k),this.root.add(m),n&&this.posts.push(n.post({x,y:m.position.y+y,z:w},.12,ne-y,"steel"))}}fire(t){this.lights[t]&&(this.lights[t].fired=performance.now())}update(){for(const t of Object.values(this.lights)){const o=t.fired?(performance.now()-t.fired)/1e3:1;t.visible=o<.3,t.material.opacity=1-o/.3}}dispose(){this.root.removeFromParent();for(const t of this.parts)t.dispose();for(const t of this.posts)this.course.drop(t)}}let fn;function Xd(){if(fn)return fn;const e=document.createElement("canvas"),t=e.getContext("2d");e.width=e.height=128;const o=t.createRadialGradient(64,64,0,64,64,64);return o.addColorStop(0,"#fff"),o.addColorStop(.12,"#ffffffd0"),o.addColorStop(.4,"#ffffff30"),o.addColorStop(1,"#fff0"),t.fillStyle=o,t.fillRect(0,0,128,128),fn=new Tn(e)}let Ya;function Kd(){return Ya??=We("/circunvalar/trafico.bin","Missing city traffic").then(Zd).catch(e=>{throw Ya=null,e})}function Zd(e){const t=new DataView(e).getUint32(0,!0),o=4+t,{scale:s,models:n}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));return bi.map(({name:a})=>{const i=n.find(r=>r.name===a);return{...i,scale:s,lods:i.lods.map(r=>({position:new Int16Array(e,o+r.position,r.count*3),normal:new Int8Array(e,o+r.normal,r.count*3),color:new Uint8Array(e,o+r.color,r.count*4),hub:new Int16Array(e,o+r.hub,r.count*2),index:new Uint16Array(e,o+r.index,r.indices)}))}})}const Qd=46,Jd=560,hn=[-1,1],Ha=[1],tu=`
  attribute vec4 skin;
  attribute vec2 hub;
  attribute vec3 tint;
  attribute vec4 state;
  varying vec3 vSkin,vGlow;
  varying float vKind;
`,eu=`
  float spin=state.z;
  mat2 roll=mat2(cos(spin),sin(spin),-sin(spin),cos(spin));
  bool wheel=hub.x>0.;
`;function ou(e){const t=new Mt({roughness:.5,metalness:0,side:ct,envMapIntensity:1});return t.name="City traffic",t.onBeforeCompile=o=>{e(o),o.vertexShader=tu+o.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        ${eu}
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
 totalEmissiveRadiance+=vGlow;`)},t}const Lo=new Pt,Fo=new Ls(0,0,0,"YXZ"),rs=new pe,cs=new Z,Xa=new Z(1,1,1),ls=new vt,fs=new Z;class su{constructor(t,o,s,n=48,a=!0){this.library=t,this.root=new Yt,this.root.name="City traffic",this.dark=s.night?1:s.sunAt?.7:s.rain?.55:0,this.material=ou(i=>o.receiveLamps(i,.75)),this.rich=a,this.meshes=t.map(i=>i.lods.map((r,h)=>{const f=new $t,l=1/i.scale,c=new Float32Array(r.position.length),p=new Float32Array(r.hub.length);r.position.forEach((v,x)=>{c[x]=v*l}),r.hub.forEach((v,x)=>{p[x]=v*l}),f.setAttribute("position",new St(c,3)),f.setAttribute("normal",new St(r.normal,3,!0)),f.setAttribute("skin",new St(r.color,4,!0)),f.setAttribute("hub",new St(p,2)),f.setIndex(new St(r.index,1));const d=h?n:12,u=new Qe(new Float32Array(d*3),3),m=new Qe(new Float32Array(d*4),4);u.setUsage(te),m.setUsage(te),f.setAttribute("tint",u),f.setAttribute("state",m);const g=new Jt(f,this.material,d);return g.instanceMatrix.setUsage(te),g.count=0,g.frustumCulled=!1,g.castShadow=!h,g.receiveShadow=!0,this.root.add(g),g})),this.contact=iu(n),this.glow=ru(n*4+4),this.root.add(this.contact,this.glow),this.cameras=new Hd(o,s),this.root.add(this.cameras.root)}update(t,o,s){if(this.root.visible=!!t,!t)return;this.cameras.update();for(const l of this.meshes)for(const c of l)c.count=0;const n=Math.sin(s*9.4)>-.1,{position:a,color:i}=this.glow.geometry.attributes;let r=0,h=0;const f=(l,c,p,d,u)=>{fs.set(l[0]*c,l[1],l[2]).applyMatrix4(Lo),a.setXYZ(h,fs.x,fs.y,fs.z),i.setXYZ(h++,p,d,u)};for(const l of t.cars){if(!l.active)continue;const c=t.pose(l),p=this.library[l.model];cs.set(c.x,c.y+.01,c.z);const d=cs.distanceTo(o.position);if(d>Jd)continue;const u=l.hurt>0?0:Math.max(-.035,Math.min(.035,-(l.pull??0)*.006)),m=Math.sin(l.yaw),g=Math.cos(l.yaw);if(Fo.set(Math.atan(c.slope*g+c.bank*m),-c.bearing,Math.atan(c.bank*g-c.slope*m)),rs.setFromEuler(Fo),Lo.compose(cs,rs,Xa),r<this.contact.instanceMatrix.count&&d<200){const z=bi[l.model];this.contact.setMatrixAt(r++,nu.copy(Lo).multiply(au.makeScale(z.halfWidth*(z.bike?1.7:2.5),1,z.halfLength*2.3)))}(u||l.lean)&&(Fo.x+=u,Fo.z-=l.lean??0,rs.setFromEuler(Fo),Lo.compose(cs,rs,Xa));const v=this.meshes[l.model],x=d<(this.rich?Qd:26)&&v[0].count<v[0].instanceMatrix.count?v[0]:v[1],w=x.count;if(w>=x.instanceMatrix.count)continue;x.count++,x.setMatrixAt(w,Lo),ls.setHex(l.paint);const y=l.hurt>0?n?2:0:n?l.signal:0,{tint:b,state:k}=x.geometry.attributes;if(b.setXYZ(w,ls.r,ls.g,ls.b),k.setXYZW(w,l.brake,y,-l.spin/p.radius%(Math.PI*2),this.dark),p.beacon&&h+2<=a.count)for(const z of hn){const C=Math.max(0,Math.cos(s*8.5+z*1.1))**5;f(p.beacon,z,1.5*C,.62*C,.06*C)}const M=((o.position.x-c.x)*Math.sin(c.bearing)-(o.position.z-c.z)*Math.cos(c.bearing))/Math.max(1,d);if(!(h+2>a.count)){if(M>.05&&this.dark&&p.head)for(const z of p.head[0]?hn:Ha)f(p.head,z,...[1,.9,.7].map(C=>C*this.dark*Math.min(1,M*1.5)));else if(M<-.05&&p.tail&&(this.dark||l.brake)){const z=Math.min(1,.3*this.dark+.75*l.brake);for(const C of p.tail[0]?hn:Ha)f(p.tail,C,z,.03*z,.01*z)}}}for(const l of this.meshes.flat())l.count&&(l.instanceMatrix.needsUpdate=!0,l.geometry.attributes.tint.needsUpdate=!0,l.geometry.attributes.state.needsUpdate=!0);this.contact.count=r,this.contact.instanceMatrix.needsUpdate=!0,this.glow.geometry.setDrawRange(0,h),a.needsUpdate=i.needsUpdate=!0}dispose(){this.root.removeFromParent(),this.cameras.dispose();for(const t of this.root.children)t.geometry.dispose(),t.dispose?.();this.material.dispose(),this.contact.material.dispose(),this.glow.material.dispose()}}const nu=new Pt,au=new Pt;function iu(e){const t=new Ut(1,1).rotateX(-Math.PI/2).translate(0,.03,0),o=new At({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){vec2 d=smoothstep(vec2(.55),vec2(1.),abs(p));gl_FragColor=vec4(0.,0.,0.,.62*(1.-d.x)*(1.-d.y));}"}),s=new Jt(t,o,e);return s.frustumCulled=!1,s.renderOrder=2,s.count=0,s}function ru(e){const t=new $t;for(const n of["position","color"])t.setAttribute(n,new St(new Float32Array(e*3),3).setUsage(te));t.setDrawRange(0,0);const o=new At({transparent:!0,depthWrite:!1,blending:Ee,vertexShader:`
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
      }`}),s=new di(t,o);return s.frustumCulled=!1,s.renderOrder=3,s}const dn=["minimum","low","medium","high","ultra"],hs=(e,t)=>dn[Math.min(dn.indexOf(e),dn.indexOf(t))];function Ka(e,t=0){const o=t?"low":"medium";return{...e,effects:hs(e.effects,"medium"),plants:hs(e.plants,o),distance:hs(e.distance,o),reflections:hs(e.reflections,"low"),shadows:e.shadows==="high"?"medium":e.shadows}}function cu(e,t,o){const s=o?e:Math.floor(e/2),n=o?Math.floor(t/2):t;return o?[{x:0,y:t-n,w:s,h:n},{x:0,y:0,w:s,h:n}]:[{x:0,y:0,w:s,h:n},{x:e-s,y:0,w:s,h:n}]}const lu=["car","ext","cam","steady","chaseHeading","lastMode","lastShoulder","lastShot","wasFalling","frame","spray","crash","halos","probe","stageCar"],Za=e=>Object.fromEntries(lu.map(t=>[t,e[t]]));class fu{constructor(t,o){this.view=t,this.stacked=o,this.strain=0,this.pane={width:1,height:1}}async load(t){const o=await t.exterior(),{view:s}=this;this.dispose();const n=s.cam.clone();this.second={car:t,ext:o,cam:n,steady:new yi,probe:new jn,frame:0,chaseHeading:null}}fit(t,o){this.panes=cu(t,o,this.stacked);const{w:s,h:n}=this.panes[0];return this.second&&(this.second.cam.aspect=s/n,this.second.cam.updateProjectionMatrix()),s/n}prepare(){const{view:t,second:o}=this,{scene:s,world:n,climate:a}=t;if(this.world!==n&&(this.world=n,this.paths=[n.paths,n.paths?.twin()],o.spray?.dispose(),o.crash?.dispose(),o.halos?.dispose(),o.spray=new wi(s,a,o.car.dynamics),o.crash=new Ci(s,n),o.halos=new Rs(s,o.car),o.stageCar=o.car),o.cam.far=t.cam.far,o.cam.layers.mask=t.cam.layers.mask,o.ext.prepareStage?.(),s.add(o.ext.root),!this.ghosts){this.ghosts=[new Ts(o.ext,o.car.dynamics),new Ts(t.ext,t.car.dynamics)];for(const i of this.ghosts)s.add(i.root)}}lend(t){const{view:o}=this,s=Za(o);Object.assign(o,this.second);try{t()}finally{Object.assign(this.second,Za(o)),Object.assign(o,s)}}forEach(t){t(0),this.lend(()=>t(1))}reset(t=null){const{view:o}=this;this.forEach(s=>{t!==null&&t!==s||(o.spray.clear(),this.paths[s]?.clear(),o.chaseHeading=null,o.frame=0)})}ease(t){const{view:o}=this;if(!o.adapts)return o.scalePixels(1);const{budget:s}=o;o.scalePixels(wc[s.observe(t,o.frameLimit,o.preset!=="auto")]),o.preset==="auto"&&s.short>2&&!this.strain&&(s.short=0,this.strain=1,o.easeScenery())}draw(t,o,s,n=0){const{view:a,second:i,pane:r}=this,{r:h,world:f}=a;this.ease(n);const l=[a.ext.root,i.ext.root],c=[a.halos,i.halos],p=[a.ext,i.ext].map(u=>(u.lampsOut??1)>.4),d=h.getViewport(this.viewport??=new Ct);h.setScissorTest(!0);try{this.forEach(u=>{const{vehicle:m,mode:g,shot:v,result:x}=t[u],w=t[1-u],y=l[1-u],b=this.ghosts[u],{x:k,y:M,w:z,h:C}=this.panes[u];h.setViewport(k,M,z,C),h.setScissor(k,M,z,C),r.width=Math.round(z*h.getPixelRatio()),r.height=Math.round(C*h.getPixelRatio()),f.follow(this.paths[u]),f.fitLighting(a.car,a.ext.root),this.showOther(t[u],w.vehicle,y,b),this.ghosts[1-u].root.visible=!1,this.follower=!!u,this.other={vehicle:w.vehicle,body:y,halos:c[1-u],out:p[1-u]},a.draw(m,v?2:g,x?0:o,s,v)})}finally{h.setScissorTest(!1),h.setViewport(d),f.follow(this.paths[0])}}aside(t){const{vehicle:o,body:s,halos:n,out:a}=this.other;s.visible?n.update(s,t,this.view.climate.wetness,o.view,2,o.lights&&a):n.group.visible=!1}showOther({vehicle:t,car:o,mode:s,shot:n},a,i,r){const h=a.excursion||t.excursion,f=t.s-a.s,l=!n&&s===2&&f>0&&f<o.chase.distance+a.spec.halfLength+.8&&Math.abs(a.offset-t.offset)<2.2,c=!h&&(l||fr(t,a,a.spec));_e(i,a),i.visible=!c&&Math.abs(a.s-t.s)<900;const{s:p,offset:d,yaw:u,steer:m,brake:g}=a,{roll:v,pitch:x,heave:w}=a.view;r.update(t,c?{s:p,offset:d,yaw:u,steer:m,brake:g,roll:v,pitch:x,heave:w}:null,!0,!n&&s!==2),r.root.visible&&(_e(r.root,a),r.uniforms.fade.value=Math.min(.45,r.uniforms.fade.value))}dispose(){const{second:t,view:o}=this;this.ghosts?.forEach(s=>s.dispose()),this.ghosts=null,this.world&&this.world===o.world&&(this.paths[1]?.dispose(),o.world.fitLighting(o.car,o.ext.root)),this.world=null,t&&(t.spray?.dispose(),t.crash?.dispose(),t.halos?.dispose(),t.probe.dispose(),t.ext.root.removeFromParent(),t.ext.root.traverse(s=>{s.geometry?.dispose();for(const n of[s.material].flat())n?.dispose()}),this.second=null)}}const le=Z,un=e=>(e.lampsOut??1)>.4,hu=new pe,du=new Ls;function hr(e,t=!1){const o=new xs(t?16773082:16770750,t?2.45:2.55);o.position.set(-90,120,65);const s=t?4:40;return Object.assign(o.shadow.camera,{near:1,far:t?16:300,left:-s,right:s,top:s,bottom:-s}),o.shadow.camera.updateProjectionMatrix(),o.shadow.mapSize.setScalar(t?1536:2048),o.shadow.normalBias=t?.0019:1.04*(2*s/o.shadow.mapSize.x),o.shadow.bias=t?-4e-6:-75e-6,o.castShadow=!0,e.add(o,o.target,new gi(16776175,9208178,t?1.03:1.55)),o}const Qa={bicaz:"/env/fields.hdr",dobrogea:"/env/steppe.hdr",balea:"/env/rainfront.hdr",santa:"/env/autumn.hdr",apuseni:"/env/fields.hdr",circunvalar:"/env/fields.hdr"},pn=new Map;function Ja(e){return pn.has(e)||pn.set(e,zi(Qa[e]||Qa.circunvalar).then(t=>(t.mapping=ai,t))),pn.get(e)}function uu(e){const t=new Je;t.environment=e,t.environmentIntensity=.72,t.background=new vt("#293039"),t.fog=new Fn(2435632,.026),(t.userData.key=hr(t,!0)).position.set(-3,6,-3);const s=t.userData.rim=new xs(13625599,3.8);s.position.set(1,1,1.8),t.add(s);const n=t.userData.lift=new Yt;t.add(n);const a=t.userData.service=new xs(16773849,1.16);a.position.set(1,-2,-3),a.visible=!1,t.add(a);const i=new Mt({color:3291195,metalness:.08,roughness:.71}),r=t.userData.footprint=new mt;i.onBeforeCompile=f=>{f.uniforms.axles={value:r},f.vertexShader=`varying vec2 bay;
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
    `)};const h=new st(new Ut(200,200),i);h.rotation.x=-Math.PI/2,h.receiveShadow=!0,n.add(h);for(const f of[2.78,2.82]){const l=new st(new qc(f,f+.011,140),new re({color:12766154,transparent:!0,opacity:.22}));l.rotation.x=-Math.PI/2,l.position.y=.003,n.add(l)}return t}function pu(){const e={halfSpan:{value:1.22},extent:{value:2.17}},t=new At({uniforms:e,depthWrite:!1,toneMapped:!1,vertexShader:`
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
      }`}),o=new st(new Ut(80,40),t);return o.visible=!1,o.renderOrder=-2,o}class vu{constructor(t,o=!1){const s=Mc(t,o||be),n=this.r=new kc({canvas:t,context:s,alpha:!0});this.light=o||be,be&&(n.capabilities.maxTextureSize=Math.min(n.capabilities.maxTextureSize,zc())),n.autoClear=!1,n.toneMapping=Sc,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=_c,this.cam=new Ye(63,1,.13,1500),this.cam.layers.enable(lr),this.steady=new yi,this.mirrors=new Xc(n.extensions.has("EXT_color_buffer_float"));const a=new Cc(n),i=new _l;this.studio=uu(a.fromScene(i,.032).texture),this.wall=pu(),this.studio.add(this.wall),this.ready=o||be?Promise.resolve():Ja("santa").then(r=>{this.env=r}),this.title=new sd,a.dispose(),i.dispose(),this.fleet=new Hc(o||be?1:3),this.probe=new jn,this.budget=new Pc,this.adaptive="auto",this.frameLimit=0,this.share=1,this.strain=0,this.orbit=0,this.orbitY=0,this.zoom=1,this.frame=0,this.drag=null,this.lastInteraction=-10,this.headlamps=!1,this.garageClock=0,this.garageSteer=0,this.lampsMoving=0,t.addEventListener("pointerdown",r=>{this.garage&&(this.fixed&&this.fixed!==4&&this.fixed<6&&this.setAngle(0,!0),this.drag=[r.clientX,r.clientY],t.setPointerCapture(r.pointerId))}),t.addEventListener("pointermove",r=>{if(this.drag){if(this.fixed>=6){const h=this.fixed===7?-1:1;this.orbit+=(r.clientX-this.drag[0])*.008*h,this.orbitY=lt(this.orbitY+(r.clientY-this.drag[1])*.006,-.59,.48)}else this.fixed===4?(this.orbit=lt(this.orbit+(r.clientX-this.drag[0])*.002,-.5,.5),this.orbitY=lt(this.orbitY+(r.clientY-this.drag[1])*.002,-.33,.32)):(this.orbit+=(r.clientX-this.drag[0])*.009,this.orbitY=lt(this.orbitY+(r.clientY-this.drag[1])*.007,-.23,.77));this.drag=[r.clientX,r.clientY],this.lastInteraction=performance.now()/1e3}}),t.addEventListener("lostpointercapture",()=>{this.drag=null}),t.addEventListener("wheel",r=>{this.garage&&(r.preventDefault(),this.zoom=lt(this.zoom+r.deltaY*82e-5,this.fixed>=6?.38:.74,1.37))},{passive:!1}),this.resize()}resize(t=this.preset||"high",o=null){this.preset=t,this.budget.reset(),this.share=1;let s=Dc(t,this.custom,this.strain);this.split&&(s=Ka(s)),this.vr&&(s=Kn(s,t==="auto")),this.base=s;const n=s.effects;if(this.easeScenery(),this.vr)return this.quality=n,this.r.shadowMap.enabled=s.shadows!=="off",this.fitShadow();const a=o?.width??innerWidth,i=o?.height??innerHeight;this.quality=n,this.aspect=this.split?this.split.fit(Math.max(1,a),Math.max(1,i)):Math.max(1,a)/Math.max(1,i),this.r.setPixelRatio(this.pixelRatio=o?1:Math.min(window.devicePixelRatio,Math.sqrt(Ac[s.resolution]/(a*i)),s.resolution==="ultra"?2:1.6)),this.r.setSize(Math.max(1,a),Math.max(1,i),!1),this.cam.aspect=this.aspect,this.cam.updateProjectionMatrix(),this.title.dirty=!0,this.cockpit?.resize(this.aspect),this.r.shadowMap.enabled=s.shadows!=="off",this.fitShadow()}easeScenery(){this.vr?this.detail=Kn(this.base,this.preset==="auto",this.vr.strain):this.split?this.detail=Ka(this.base,this.split.strain):this.detail=Tc(this.base,this.preset==="auto"?Math.min(2,this.strain):0)}scalePixels(t){t===this.share||this.vr||(this.share=t,this.r.setPixelRatio(this.pixelRatio*t))}get adapts(){return this.adaptive==="on"||this.adaptive!=="off"&&(this.preset==="auto"||this.quality!=="high")}fitPixels(t,o){if(this.vr||this.split||this.quality==="high")return;if(!this.adapts||o?.film)return this.scalePixels(1);const s=o&&!o.broadcast?this.budget.step:this.budget.observe(t,this.frameLimit,!0),n=innerWidth*this.pixelRatio,a=innerHeight*this.pixelRatio;this.scalePixels(xi(s,Math.max(n,a),Math.min(n,a)))}fitShadow(){const{sun:t,base:o}=this,s=Lc[o.shadows];if(!t||!s||t.shadow.mapSize.x===s)return;const{shadow:n}=t,{camera:a}=n;n.mapSize.setScalar(s),n.normalBias=1.04*(a.right-a.left)/s,n.map?.dispose(),n.map=null,this.frame=0}async setCar(t){if(this.car===t)return;const[o]=await Promise.all([this.fleet.load(t),this.ready]),[s,n]=o;this.ext?.root.removeFromParent(),this.ghost?.dispose(),this.ghost=null,this.title.exterior===this.ext&&(this.title.exterior=null,this.title.model=null),this.fleet.select(t,o),this.ext=s,this.cockpit=n,this.car=t,this.cockpit.scene.environment=this.env,this.cockpit.scene.environmentIntensity=.48,this.cockpit.resize(this.aspect),this.cockpit.setMirror(this.mirrors.centre.target.texture,this.mirrors.door.target.texture)}async setRival(t=null){if(this.rival?.car===t)return;const o=this.rivalTurn=(this.rivalTurn||0)+1;if(this.rival?.dispose(),this.rival=null,!t)return;const s=this.light?null:await t.exterior();o===this.rivalTurn&&(this.rival=new $d(t,s,s||this.ext),this.scene&&this.rival.addTo(this.scene))}async setTraffic(t=!1){this.cityLibrary=t?await Kd():null,!t&&(this.city?.dispose(),this.city=null)}async setSplit(t=null,o=!1){if(this.split?.dispose(),this.split=null,t){const s=new fu(this,o);await s.load(t),this.split=s}this.resize()}async cover(){if(this.light){this.showroom(),this.garage=!1,this.ext.setFinish?.(),this.title.dirty=!0;return}this.garage=!1,this.r.extensions.has("EXT_color_buffer_float")&&(this.optics??=new qa(this.r)),await this.title.show(this.r,this.ext,this.car,this.env,this.optics,this.quality)}drawCover(t){if(this.scalePixels(1),!this.light)return this.title.draw(this.r,this.aspect,t);if(!this.title.dirty&&!this.title.photo)return;const o=this.coverCam??=new Ye(26,1,.05,30),s=this.aspect,n=s>1.05,a=this.car.pickup?7.54:6.88;o.position.set(-5.09,1.52,-8.19),o.lookAt(0,.68,0),o.fov=2*ze.radToDeg(Math.atan(Math.max(n?a/s:5.54/s,3.98)/19.35)),o.setViewOffset(s,1,n?-.178*s:-.015*s,n?.032:-.11,s,1),this.studioFrame(o),this.title.dirty=this.title.photo=!1}still(){return new Ad(!!this.optics&&this.quality==="high")}director(t){return new Id(t,this.world)}preroll(t,o){this.frame=0,this.chaseHeading=null,this.spray.clear(),this.world.paths?.clear();const s=new Fc(t),n=new Pe,a=Math.max(o-vs*3,t.start,t.cuts.findLast(h=>h<=o)??0),i=!!this.optics&&this.quality==="high";let r=a;for(let h=a;h<=o;h=Math.min(o,h+(o-h>144?10:4))){const f=s.atTick(h);if(this.world.paths?.update(f.s,f.view),h>o-156&&(_e(n,f),this.spray.update(n,f,0,(h-r)/vs,this.r.domElement,this.cam,this.sunVector,i,this.quality)),h===o)break;r=h}this.spray.flecks.uniforms.drift.value.set(0,0,0)}prepareStudio(){if(!this.light)return this.workshopLight??=al(this.studio).catch(t=>{console.warn("Using the neutral inspection lights",t)})}showroom(t=!1){this.garage=!0,(!t||this.fixed===8&&!this.car.estate&&!this.car.pickup)&&(this.panels=new Kc,this.fixed=0,this.orbit=-.82,this.orbitY=.015,this.zoom=1,this.pan=0),t||(this.headlamps=!1),this.ext.setFinish?.(null,0,0,this.headlamps),this.lastInteraction=performance.now()/1e3,this.studio.add(this.ext.root),this.studio.userData.footprint.set(this.car.dynamics.track/2,this.car.dynamics.wheelbase/2),this.ext.root.visible=!0,this.ext.root.position.set(0,-.002,0),this.ext.root.rotation.set(0,0,0),this.big=this.car.dynamics.halfLength>2.7?this.measure():null,this.garageSteer=this.fixed?0:.12,this.ext.update({...this.garagePose,rainClock:void 0}),this.ext.update(this.garagePose),this.drawGarage(0)}measure(){const t=new bo,o=new bo;this.ext.root.updateWorldMatrix(!0,!0),this.ext.root.traverseVisible(a=>{!a.isMesh||[a.material].flat().some(i=>i.transparent)||(a.geometry.boundingBox||a.geometry.computeBoundingBox(),t.union(o.copy(a.geometry.boundingBox).applyMatrix4(a.matrixWorld)))});const{min:s,max:n}=t;return{tall:n.y,length:n.z-s.z,width:2*Math.max(n.x,-s.x),middle:(s.z+n.z)/2,tail:n.z}}get garagePose(){return{...this.panels.pose,steer:this.garageSteer,lights:this.headlamps,rainClock:this.garageClock,occupied:!1}}switchLamps(){this.ext.update(this.garagePose),this.headlamps=!this.headlamps,this.ext.setFinish?.(null,0,0,this.headlamps),this.ext.update(this.garagePose),this.lampsMoving=1}setAngle(t,o=!1){this.fixed=t,this.panels.select(t),this.pan=0,o||(this.orbit=[-.82,0,-Math.PI*.5,Math.PI,0,Math.PI-25.6979*Math.PI/180,2.52,Math.PI*.5,Math.PI+.248][t]),this.orbitY=o?-.145:0,this.zoom=1,this.lastInteraction=performance.now()/1e3,this.garageSteer=0,this.ext.update(this.garagePose),document.querySelectorAll(".angles button").forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.act==="angle:"+t)))}studioFrame(t){this.vr||(this.shineLamps(t),this.r.clear(),this.optics&&this.quality==="high"?this.optics.drawInterior(this.r,this.studio,t,!0):this.r.render(this.studio,t))}shineLamps(t){const o=!!this.garage&&this.headlamps;o&&this.lampShow?.car!==this.car.livery&&(this.lampShow?.dispose(),this.lampShow=new Jc(this.studio,this.car)),this.lampShow?.update(this.ext.root,t,o&&un(this.ext),this.fixed!==7)}serviceView(t){const o=this.fixed===6,s=this.serviceCamera??=new Ye(42,1,.022,30),n=this.orbit,a=this.panels.pose,i=a.open;this.ext.update({...t,...a,underside:!o,lights:this.headlamps,rainClock:this.garageClock,occupied:!1}),s.aspect=this.aspect;const r=Math.max(1,1.36/this.aspect),h=o?lt(1.075+this.orbitY,.46,1.53):lt(1.32+this.orbitY,.69,1.555),f=n-Math.PI,{rearEngine:l,pickup:c}=this.car,p=o?((l?1.67:1.88)+.76*(1-i))*r*this.zoom:Math.max(this.big?this.big.width*1.7:3.82,(this.big?this.big.length*1.75:c?7.88:7.27)/this.aspect)*this.zoom,d=p*Math.cos(h),u=o?new le(.029,c?.79:.711,(l?1.476:c?-1.587:-1.46)+this.pan):new le(.02,.261,(this.big?.middle??.052)+this.pan);s.position.set(Math.sin(n)*d,p*Math.sin(h)*(o?1:-1),-Math.cos(n)*d).add(u),s.up.set(0,1,0),o||s.up.set(Math.sin(f),0,-Math.cos(f)),s.lookAt(u),s.setViewOffset(this.aspect*1e3,1e3,(o?-27:this.aspect>1.3?-62:-38)*this.aspect,o?6:9,this.aspect*1e3,1e3),s.updateProjectionMatrix(),this.studioFrame(s)}cargoView(){const t=this.cargoCamera??=new Ye(42,1,.022,30),o=this.panels.pose,s=o.gate;this.ext.update(this.garagePose),t.aspect=this.aspect;const n=lt((1-this.zoom)*1.95,0,1)*s,a=this.car.pickup,i=this.orbit,r=a?lt(.61+.174*n+this.orbitY,.08,1.344):lt(.17+.084*n+this.orbitY,-.12,.555),h=(a?3.46+.085*s:3.69-.08*s)*Math.max(1,1.38/this.aspect)*this.zoom,f=h*Math.cos(r),l=a?new le(this.pan,.913-.146*n,1.442+.067*s):new le(this.pan,.978+.114*s-.298*n,1.726+.068*n);t.position.set(Math.sin(i)*f,h*Math.sin(r),-Math.cos(i)*f).add(l),t.lookAt(l),t.updateProjectionMatrix(),this.studioFrame(t)}drawGarage(t,o=null){if(this.vr)return;this.scalePixels(1),this.garageClock+=t,this.lampsMoving=Math.max(0,this.lampsMoving-t);const s=this.panels.advance(t,this.garageSound)||this.headlamps||this.lampsMoving>0,{key:n,rim:a,lift:i,photo:r,room:h,neutral:f}=this.studio.userData,l=this.fixed===6,c=this.fixed===7;if(this.studio.environmentIntensity=c?.36:l?.42:.653,n.position.set(...c?[-2,-3.6,.6]:l?[-1.8,4,1.3]:[-3,6,-3]),n.intensity=c?3.5:l?2.36:2.45,a.intensity=c?.43:l?1.35:3.64,i.visible=!c,this.studio.userData.service.visible=this.fixed===7,this.wall.visible=this.fixed>0&&this.fixed<4,h&&(i.visible=!1,h.visible=!c&&!this.wall.visible,this.studio.environment=h.visible?r:f,h.visible?(this.studio.environmentIntensity=l?.93:1.04,n.position.set(3.92,5.61,-2.36),n.intensity=l?2.16:1.88,a.position.set(-3.3,1.66,1.7),a.intensity=l?1.52:1.07):a.position.set(1,1,1.8)),this.fixed===8)return n.position.set(-2.12,1.79,4.3),n.intensity=1.58,a.intensity=.61,this.cargoView();if(this.fixed>=6)return this.serviceView(o);if(s&&this.ext.update(this.garagePose),this.fixed===5){const{big:x}=this,w=this.bootView??=Zn();Object.assign(w,Zn(),x&&{height:x.tall*.46,pan:x.tail-1.6,radius:x.tall*1.75,elevation:7,angle:30,roll:0});const y=this.cam;w.place(y,this.ext.root);const b=Math.min(1,this.aspect/.99)*(this.car.estate?.923:this.car.pickup?.845:this.car.rearEngine?1.04:1);y.fov=2*Math.atan(Math.tan(y.fov*Math.PI/360)*this.zoom/b)*180/Math.PI,y.aspect=this.aspect,y.updateProjectionMatrix(),this.studioFrame(y);return}if(this.fixed===4){const x=this.cockpit,w=this.inside??=new Ye(48,1,.022,6);w.position.set(...this.car.cabView??[.244,.152,.55]),w.rotation.set(-.468+this.orbitY,this.orbit,0,"YXZ"),w.fov=lt(2*Math.atan(.696/this.aspect)*180/Math.PI,43.5,78)*this.zoom,w.aspect=this.aspect,w.updateProjectionMatrix(),x.scene.environment=this.env,x.scene.environmentIntensity=.51,x.scene.background=this.env,x.scene.backgroundBlurriness=.026,x.scene.backgroundIntensity=.64,x.lightCabin?.(new le(-2,3,-2),2.13,new vt(16775666),1.58),x.update({steeringAngle:.274,shake:0,lights:this.headlamps,rainClock:this.garageClock}),x.mirror.visible=!1,x.outside&&(x.outside.visible=!1),this.r.clear(),this.optics&&this.quality==="high"?this.optics.drawInterior(this.r,x.scene,w):this.r.render(x.scene,w),x.mirror.visible=!0,x.outside&&(x.outside.visible=!0),x.scene.background=null;return}if(this.fixed){const x=this.car.pickup,{big:w}=this,y=this.fixed===2,b=w&&y?w.middle:0,k=w?w.length/2+3:6,M=(w?Math.max(w.tall*1.32,(y?w.length*1.16:w.width*1.2)/this.aspect):Math.max(x?2.54:2.35,(y?x?5.72:5.4:2.55)/this.aspect))*this.zoom,z=M*this.aspect*.5,C=this.ortho??=new ui;Object.assign(C,{left:-z,right:z,top:M*.5,bottom:-M*.5,near:.1,far:k*2+4}),C.position.set(Math.sin(this.orbit)*k,w?w.tall*.48:x?.768:.68,b-Math.cos(this.orbit)*k),C.lookAt(0,C.position.y,b),C.updateProjectionMatrix(),this.wall.quaternion.copy(C.quaternion),this.wall.position.set(-Math.sin(this.orbit)*(k-2),0,Math.cos(this.orbit)*(k-2));const{halfSpan:S,extent:_}=this.wall.material.uniforms;S.value=(y?this.car.dynamics.wheelbase:this.car.dynamics.track)*.5,_.value=y?w?w.length*.5:x?2.413:this.car.rearEngine?2.022:2.16:1.02,this.shineLamps(C),this.r.clear(),this.r.render(this.studio,C);return}!this.drag&&performance.now()/1e3-this.lastInteraction>4&&(this.orbit+=t*.1);const p=this.orbit,d=.19+this.orbitY,{big:u}=this,m=u?.middle??0,g=this.cam,v=(u?5.1+u.length*.85:this.car.pickup?8.405:this.car.rearEngine?7.41:7.8)*Math.max(1,1.53/this.aspect)*this.zoom;g.position.set(Math.sin(p)*v*Math.cos(d),.84+Math.sin(d)*v,m-Math.cos(p)*v*Math.cos(d)),g.fov=30,g.lookAt(0,u?u.tall*.42:this.car.pickup?.632:.55,m),g.updateProjectionMatrix(),this.studioFrame(g)}async race(t,o=mi(t),s=()=>{}){s("files"),this.garage=!1,this.chaseHeading=null,this.frame=0,this.budget.reset(),this.preset==="auto"&&this.strain>2&&this.resize();const{textures:n}=this.base;if(this.track!==t||this.climate!==o||this.textures!==n){this.textures=n,this.climate=o,this.world?.dispose?.(),this.city?.dispose(),this.city=null,this.sun?.shadow.dispose(),this.crash?.dispose(),this.spray?.dispose(),this.drizzle?.dispose(),this.halos?.dispose();const i=this.scene=new Je,r=t.id==="santa";i.fog=new Fn(o.fog,o.density),i.background=i.fog.color;const[h,f,l,c,p,d,u]=await Promise.all([this.light?this.studio.environment:Ja(t.id),ed(t),Kf(),r?kh():null,Ti(),t.id==="apuseni"?sh():null,t.layby?null:Xl()]);s("world"),be&&await new Promise(g=>setTimeout(g)),i.environment=h,this.cam.far=f?4600:1500,this.mirrorFar=f?4600:380,i.environmentIntensity=o.environment,this.cockpit.scene.environment=i.environment,this.cockpit.scene.environmentIntensity=.24,this.sun=hr(i),this.fitShadow(),this.sun.intensity=o.sun,this.sun.color.set(o.sunColor),this.sunVector=new le(...to(t));const m=i.children.find(g=>g.isHemisphereLight);m.layers.enable(pt),this.sun.layers.enable(pt),m.color.set(o.sky),m.groundColor.set(o.ground),m.intensity=o.bounce,this.r.extensions.has("EXT_color_buffer_float")&&(this.optics??=new qa(this.r)),this.illumination=new yd(t,o,i,this.sun,m),this.world=sr(i,t,this.illumination.live,{survey:f,stones:l,wood:c,trees:p,yards:d,faces:u,textures:n}),this.track=t,this.aimSun=vd(this.sun,this.sunVector,this.world.shadowCentre),this.roadAhead=new le,s("pictures"),await this.world.ready,this.world.prepare(this.r),this.spray=new wi(i,o,this.car.dynamics),this.crash=new Ci(i,this.world),this.halos=null,this.drizzle=o.rain?new nr(i,o,!1,t):null}(!this.halos||this.stageCar!==this.car)&&(this.halos?.dispose(),this.stageCar=this.car,this.world.fitLighting(this.car,this.ext.root),this.halos=new Rs(this.scene,this.car)),this.cockpit.scene.environment=this.scene.environment,this.cockpit.scene.environmentIntensity=.24,this.ext.prepareStage?.(),this.spray.clear(),this.scene.add(this.ext.root),this.ghost&&(this.ghost.root.visible=!1,this.scene.add(this.ghost.root)),this.rival?.addTo(this.scene),this.cityLibrary&&(this.city??=new su(this.cityLibrary,this.world,o,64,!be),this.scene.add(this.city.root)),this.split?.prepare();const a=[this.scene.uuid,this.ext.root.uuid,this.quality,this.rival?.ghost.root.uuid,this.city?.root.uuid,this.split?.second.ext.root.uuid].join();this.warmed!==a&&(this.warmed=a,s("shaders"),await this.warm())}async warm(){const{r:t,scene:o,cam:s}=this,n=this.cockpit.scene,i=!!this.optics&&this.quality==="high"?this.optics.sceneBuffer:null,r=t.getRenderTarget();t.setRenderTarget(i);const h=[t.compileAsync(o,s),t.compileAsync(n,this.cockpit.camera)];if(t.setRenderTarget(r),await Promise.all(h),be||o!==this.scene)return;const f=[],l=[];for(const d of[o,n])d.traverse(u=>{u.visible||(f.push(u),u.visible=!0),u.frustumCulled&&(u.isMesh||u.isPoints||u.isLine)&&(l.push(u),u.frustumCulled=!1)});const c=new Ct;t.getScissor(c);const p=t.getScissorTest();try{i||(t.setScissor(0,0,1,1),t.setScissorTest(!0)),t.setRenderTarget(i),t.render(o,s),t.render(n,this.cockpit.camera)}finally{t.setRenderTarget(r),t.setScissor(c),t.setScissorTest(p);for(const d of f)d.visible=!1;for(const d of l)d.frustumCulled=!0}}draw(t,o,s,n=1,a=null,i=s,r=null,{duel:h=!1,rival:f=null}={}){const{vr:l}=this;if(l&&!l.live)return;this.fitPixels(i,a);const c=!!t.excursion;c&&(a?a.broadcast:!Qn)&&(o=2,a=null);const p=o===Vc,d=Ic(o),u=p!==this.lastShoulder||!Qn;this.wasFalling=c;const{track:m,s:g,yaw:v}=t,{cam:x,r:w,split:y}=this,b=l?.pane??y?.pane??w.domElement,k=this.ext.root,M=k.position;let z=_e(k,t),C=0;if(l){const{x:E,y:$,z:J}=M;C=jc(k,t,l.ahead),z={...z,x:z.x+M.x-E,y:z.y+M.y-$,z:z.z+M.z-J}}r&&!this.ghost&&this.ext.silhouette&&(this.ghost=new Ts(this.ext,this.car.dynamics),this.scene.add(this.ghost.root)),this.ghost?.update(t,!h&&(c||t.field)?null:r,h,d!==2),this.rival?.update(t,f,s,this.climate.wetness,d!==2);const S=z.heading+v+C,_=k.rotation.x,P=k.rotation.z,A=t.view,D=t.lights??!0,F=lt(t.speed/130,0,1),T=lt(t.rate*.063+.108*Math.atan2(t.v,Math.max(3,Math.abs(t.u))),-.106,.106)*n,R=t.impact*Math.sin(t.elapsed*76)*.067+(t.scrape||0)*Math.sin(t.elapsed*123)*.006,L=t.shake*.061+t.bump*Math.sin(t.elapsed*78)*.012,j=(R+t.heave*1.16+L)*n;k.visible=d!==0,this.roadAhead.set(M.x+Math.sin(S)*13,M.y,M.z-Math.cos(S)*13);const B=this.aimSun(this.roadAhead,!this.frame);if((this.chaseHeading==null||this.lastMode!==2||this.lastShot)&&(this.chaseHeading=S),d===2&&a)a.place(x,k,t,this.world,n);else if(c)Rc(x,t,this.world);else if(d===2){const E=Math.atan2(t.v,Math.max(3,Math.abs(t.u))),$=Math.min(1,Math.hypot(t.u,t.v)/6),J=S+.59*E*$;this.chaseHeading+=Math.atan2(Math.sin(J-this.chaseHeading),Math.cos(J-this.chaseHeading))*(1-Math.exp(-4.86*s));const tt=this.chaseHeading,K=this.car.chase.distance+F*.3,rt=m.sample(g-K),it=z.x-Math.sin(tt)*K,wt=z.z+Math.cos(tt)*K,ht=Math.cos(rt.heading),Lt=Math.sin(rt.heading),kt=(it-rt.x)*ht+(wt-rt.z)*Lt,Et=m.width*.5+.26,xt=t.field?0:lt(kt,-Et,Et)-kt,se=(kt+xt)*rt.bank,Bt=Uc(it,rt.y,wt,this.car.chase.height+F*.18);if(x.position.set(it+ht*xt,rt.y+se+Bt+j*.58,wt+Lt*xt),t.field){x.position.y=z.y+Bt+j*.58;const Rt=x.position.y;Bc(x.position,new le(z.x,z.y+.83,z.z),this.world,.65),x.position.y=Rt+this.steady.raise(x.position.y-Rt,s)}const xe=lt(S-tt,-.42,.42)*.54,bt=tt+xe,Nt=t.field?lt(t.field.grade*2.35,-.73,.45):z.slope*3.4;x.lookAt(z.x+Math.sin(bt)*3.4,z.y+(this.car.chase.aim??1.13)+Nt+F*.11,z.z-Math.cos(bt)*3.4),x.rotateZ((P*.23-A.roll*.24+R*.074)*n),x.fov=45+F*6}else{const E=d===1,{origin:$,rail:J}=Nc(t.spec.loads?.key),tt=E?new le(...this.car.hood.eye):new le(...$);E||(p?tt.set(tt.x+J.x,tt.y+J.y,tt.z+J.z):tt.x+=.02),x.position.copy(tt.applyQuaternion(k.quaternion).add(M)),x.position.y+=j;const K=E?this.car.hood.tilt:p?J.pitch:.048;x.rotation.set(_-K+A.pitch*(E||p?.88:.51)*n+j*.28,-S-(E?0:p?J.yaw:T)+L*.087*t.bumpSide*n,P-A.roll*(E||p?.91:.64)*n,"YXZ"),c&&x.quaternion.copy(k.quaternion).multiply(hu.setFromEuler(du.set(-K,E||!p?0:-J.yaw,0))),x.fov=p?J.fov:(E?62:58)+F*3}!a&&x.aspect<1.05&&(x.fov+=Math.min(26,38*(1.05-x.aspect))),this.city?.update(t.traffic,x,A.rainClock),a?this.steady.forget():this.steady.follow(x,M,c?"falling":t.field?"verge":"road",o,s),x.updateProjectionMatrix();const U=a?.film;U?a.expose(x,k,t,A,w.domElement):a&&vi(x,a);const N=this.illumination.sample(g,A.rainClock);A.rearCabin=!!a?.rearCabin;const{reflections:V}=this.detail??={reflections:this.quality},G=D&&un(this.ext);this.world.update(g,y?.follower?0:s,x,this.detail,k,A,d,G);let q=null;(k.visible||p&&this.quality!=="low")&&this.probe&&(q=this.probe.capture(w,this.scene,this.world,M,V,!this.frame||u||d!==this.lastMode));const I=d?0:this.mirrors.pass(this.frame,V,u||this.lastMode!==d);if((k.visible||I)&&this.probe){const E=.21+.86*A.film.rear;this.ext.setFinish?.(q,this.climate.wetness,E,D,A.cover)}this.ext.update(A,!!I),this.crash?.update(t,k,U?a.ray.time:0),this.drizzle?.update(x,s,this.quality,w,k,t,G,U?a.ray:null,a?.broadcast,this.world.lamps),(y||l)&&this.drizzle?.uniforms.screen.value.set(b.width,b.height),this.halos?.update(k,x,this.climate.wetness,A,d,D&&un(this.ext)),y?.aside(x);const O=!!this.optics&&this.quality==="high";if(this.spray?.update(k,t,d,s,b,x,this.sunVector,O,this.quality),this.spray){const E=this.spray.flecks;E.uniforms.shutter.value=U?.0025:.0128,U&&(E.uniforms.seconds.value+=a.ray.time)}const Y=this.adapts&&!U?this.budget.step:0;if(!c&&Math.abs(t.offset)<m.width*.5+4&&this.world.reflect(w,x,g,V,k,Y,d===2),w.shadowMap.autoUpdate=B||d!==0||this.lastMode!==d,O){(u||d!==this.lastMode)&&this.budget.restart();const E=this.adapts&&(!a||a.broadcast)?this.budget.observe(i,this.frameLimit):0;this.preset==="auto"&&this.budget.short>2&&this.strain<3&&(this.budget.short=0,this.strain++,this.easeScenery(),this.onStrain?.(this.strain));const $=!d&&this.cropCabin!==!1&&!t.spec.fullScreen&&t.spec.loads?.key!=="renault4"?zl(p,this.aspect,T):null;this.optics.draw(w,this.scene,x,this.sun,N,{vehicle:t,mode:d,focus:a?.focus||0,aperture:a?.aperture,car:d?k:null,dt:s,blur:this.blur,band:$,level:E,reset:!!U||!this.frame||u||a!==this.lastShot,film:U}),this.spray.draw(w,x,this.optics.frames.before.texture),U&&U.add(w,x)}else l?l.road(d,p,x.layers.mask):(w.clear(),w.render(this.scene,x));if(w.shadowMap.autoUpdate=!0,!d){if(I&&this.mirrors.capture(w,this.scene,this.world,this.ext,I,this.mirrorFar),this.cockpit.lightCabin){const E=m.id==="santa",$=N,J=this.sunVector.clone().applyQuaternion(k.quaternion.clone().invert()),tt=A.cover||0;this.cockpit.lightCabin(J,$.sun*.89*(1-.88*tt),this.sun.color,$.bounce*(E?.87:1.04)*(1-.69*tt),{car:k,climate:$,reflection:q,shadow:w.shadowMap.enabled?this.sun.shadow:null}),this.cockpit.scene.environmentRotation.y=S}this.cockpit.update({...A,track:m,s:g,shoulder:p,occupied:p||this.hands!==!1,aspect:l?16/9:this.aspect,shake:n,lateral:t.ay,forward:t.ax,shakeSpeed:t.shake,look:T,background:this.quality==="high"?this.optics?.frames.before:null}),l?l.cabin():this.optics&&this.quality==="high"?this.optics.drawInterior(w,this.cockpit.scene,this.cockpit.camera):(w.clearDepth(),w.render(this.cockpit.scene,this.cockpit.camera))}this.lastShoulder=p,this.lastMode=d,this.lastShot=a,this.frame++}}export{vu as RallyRenderer};
