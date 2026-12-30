import{P as We,W as Te,H as oe,S as Qt,Q as de,E as _s,c as Ie,G as Gt,a as cn,V as K,b as $a,A as qe,d as Pt,e as mt,B as Ae,M as ot,f as ne,g as Lt,D as ar,F as is,h as be,L as Ya,i as Nt,j as He,k as ue,R as Xa,T as po,l as Ha,m as Ka,n as Jt,o as Za,p as Se,q as Qa,r as kn,s as Mt,I as Kt,C as xt,t as Zt,O as ir,u as yt,v as $t,w as Ot,x as Ja,y as at,z as st,J as _e,K as rt,N as rr,U as cr,X as ke,Y as Ke,Z as lr,_ as vt,$ as fr,a0 as nt,a1 as hr,a2 as dr,a3 as it,a4 as O,a5 as Ct,a6 as et,a7 as ft,a8 as ur,a9 as pr,aa as mr,ab as zn,ac as Vo,ad as Sn,ae as gr,af as Y,ag as E,ah as Z,ai as ht,aj as ut,ak as Be,al as Ue,am as No,an as xr,ao as vr,ap as ti,aq as br,ar as yr,as as wr,at as Mr,au as kr,av as Bo,aw as zr,ax as Sr,ay as Cs,az as _r,aA as Uo,aB as Cr,aC as ei,aD as oi,aE as si,aF as ln,aG as Pr,aH as Ar,aI as ni,aJ as Ft,aK as ae,aL as _n,aM as To,aN as Dr,aO as jr,aP as Tr,aQ as Fr,aR as Lr,aS as fs,aT as Rr,aU as Br,aV as Ur,aW as Ir,aX as fn,aY as we,aZ as le,a_ as qr,a$ as Vr,b0 as Nr,b1 as Er,b2 as Wr,b3 as Or,b4 as Gr,b5 as $r,b6 as Xe,b7 as ge,b8 as Vn,b9 as Yr,ba as ai,bb as mo,bc as ii,bd as Xr,be as Hr,bf as Kr,bg as Zr,bh as ri,bi as Qr,bj as Cn,bk as hs,bl as ci,bm as Jr,bn as Pn,bo as tc,bp as Nn,bq as En,br as ec,bs as li,bt as qt,bu as oc,bv as sc,bw as nc,bx as fi,by as ac,bz as ic,bA as rc,bB as ds,bC as cc,bD as lc,bE as fc,bF as hc,bG as hi,bH as di,bI as ui,bJ as dc,bK as uc,bL as pc,bM as mc,bN as gc,bO as xc,bP as vc,bQ as bc,bR as yc,bS as Wn,bT as wc,bU as Mc,bV as kc,bW as zc,bX as On,bY as Gn,bZ as Sc,b_ as _c,b$ as Cc,c0 as Pc,c1 as Ac,c2 as Dc,c3 as jc,c4 as Tc}from"./index-CSUBYPHT.js";import{m as Fc,S as pi}from"./weather-HeGXy9at.js";import{p as Io,s as Rt,w as Ze,l as lo,a as Ds,b as hn,c as dn,u as Lc,d as Rc,e as Bc,t as Uc,i as mi,h as Ic,f as qc,g as Vc,j as gi,k as xi,m as Nc,n as Ec,o as Wc,q as vi,r as Oc,v as Gc,x as $n,y as Yn,z as $c,A as Yc,B as Xc,C as Hc,D as Kc,E as Zc,F as bi}from"./survey-DeMgf0B8.js";function Xn([e,t],o){function s(n){if(n.geometry&&o(n.geometry),!!n.material)for(const i of Array.isArray(n.material)?n.material:[n.material]){o(i);for(const[a,r]of Object.entries(i))r?.isTexture&&!r.isRenderTargetTexture&&a!=="envMap"&&o(r)}}e.root.traverse(s),t.scene.traverse(s)}class Qc{constructor(t=3){this.limit=Math.max(1,t),this.models=new Map}async load(t){return this.models.get(t)??Promise.all([t.exterior(),t.cockpit()])}select(t,o){const s=this.models;if(s.delete(t),s.set(t,o),s.size<=this.limit)return;const n=s.keys().next().value,i=new Set;Xn(s.get(n),a=>i.add(a)),s.delete(n);for(const a of s.values())Xn(a,r=>i.delete(r));for(const a of i)a.dispose()}}class Hn{constructor(t,o,s){this.defaultSize=[t,o],this.eye=new We(12,t/o,.055,380),this.target=new Te(t,o,s?{type:oe}:{colorSpace:Qt}),this.target.texture.name="Driving mirror",this.ray=new de,this.angles=new _s(0,0,0,"YXZ")}aim(t,{point:o,down:s,out:n=0,fov:i,aspect:a,pixels:r=this.defaultSize},h){const c=this.eye,[l,f]=r,p=a??l/f;(this.target.width!==l||this.target.height!==f)&&this.target.setSize(l,f),(c.fov!==i||c.far!==h||c.aspect!==p)&&(c.aspect=p,c.far=h,c.fov=i,c.updateProjectionMatrix()),c.position.fromArray(o).applyMatrix4(t.matrixWorld),t.getWorldQuaternion(c.quaternion),this.ray.setFromEuler(this.angles.set(-s,Math.PI-n,0)),c.quaternion.multiply(this.ray)}render(t,o){t.setRenderTarget(this.target),t.clear(),t.render(o,this.eye)}}class Jc{constructor(t){this.centre=new Hn(456,120,t),this.door=new Hn(224,128,t)}pass(t,o,s){if(s||t===0)return 3;const n=o==="high"?3:o==="medium"?5:o==="minimum"?12:8,i=t%n;return i===0?1:i===Math.floor(n/2)?2:0}capture(t,o,s,n,i,a){const{root:r,mirrors:h}=n;if(!i||!h)return;const{frame:c,centre:l,door:f}=h,p=r.visible,d=t.shadowMap.autoUpdate,u=t.getRenderTarget();try{t.shadowMap.autoUpdate=!1,s.rearView(!0),r.visible=!0,c.updateWorldMatrix(!0,!1),i&1&&(this.centre.aim(c,l,a),this.centre.render(t,o)),i&2&&(this.door.aim(c,f,a),this.door.render(t,o))}finally{s.rearView(!1),r.visible=p,t.shadowMap.autoUpdate=d,t.setRenderTarget(u)}}dispose(){this.centre.target.dispose(),this.door.target.dispose()}}class Kn{constructor(t,o,s){this.name=t,this.rise=o,this.fall=s,this.up=!1,this.phase=0,this.delay=null}advance(t,o){if(this.up){if(this.phase===1)return!1;this.delay===null&&(o?.("lift"+this.name),this.delay=.075);const s=Math.min(this.delay,t);this.delay-=s,this.phase=Math.min(1,this.phase+(t-s)/this.rise)}else{if(!this.phase)return this.delay=null,!1;this.phase=Math.max(0,this.phase-t/this.fall),this.phase||(this.delay=null,o?.("shut"+this.name))}return!0}get opening(){return this.phase*(2-this.phase)}}class tl{constructor(){this.hatch=new Kn("Hatch",1.02,.58),this.bonnet=new Kn("Bonnet",.83,.47),this.active=null}select(t){const o=t===8?this.hatch:t===6?this.bonnet:null;this.active!==o&&(this.active&&(this.active.up=!1),this.active=o,o&&(o.up=!0))}toggle(){this.active&&(this.active.up=!this.active.up)}advance(t,o){if(!(t>0))return!1;const s=this.bonnet.advance(t,o),n=this.hatch.advance(t,o);return s||n}get pose(){return{gate:this.hatch.opening,open:this.bonnet.opening,inspection:this.hatch.up||this.hatch.phase>0}}}function el([e,t,o]){const s=new Pt({transparent:!0,depthWrite:!1,blending:qe,uniforms:{head:{value:new K(Math.abs(e),t,o)},bulbs:{value:new mt(1,1)},illumination:{value:0},driver:{value:new K}},vertexShader:`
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
    `}),n=new Ae(3.58,1.61,4.15).translate(0,t-.108,o-1.947);return new ot(n,s)}class Ps{constructor(t,o){this.flares=[];const s=this.map=Ie(128,128,i=>{const a=i.createRadialGradient(64,64,0,64,64,64);for(const[r,h]of[[0,1],[.061,.86],[.14,.54],[.25,.24],[.53,.054],[1,0]])a.addColorStop(r,"rgba(255,255,255,"+h+")");i.fillStyle=a,i.fillRect(0,0,128,128)},!1),n=i=>new $a({map:s,color:i,opacity:.38,depthWrite:!1,transparent:!0,blending:qe});this.front=n(o.lampGlow?.colour??16770734),this.strength=o.lampGlow?.strength??1,this.stop=n(16717834),this.rear=n(16720401),this.group=new Gt,this.shaft=el(o.headlights?.[0]||[.53,.61,-2.012]),this.shaft.layers.set(3),this.group.add(this.shaft);for(const[i,a,r]of o.headlights||[]){const h=new cn(this.front);h.scale.set(1.08,.75,1),this.flares.push({glow:h,source:new K(i,a,r)}),this.group.add(h)}for(const i of[-1,1])for(const a of[!1,!0]){const r=new cn(a?this.stop:this.rear);r.scale.set(a?.52:.41,a?.397:.32,1);const[h,c,l]=o.rearLights?.[a?"stop":"tail"]||[.589,.599,2.178];this.flares.push({glow:r,source:new K(i*h,c,l)}),this.group.add(r)}t.add(this.group)}update(t,o,s,n,i,a=!0){const r=this.group;if(r.visible=i===2||i===3,!r.visible)return;o.layers.enable(3),r.position.copy(t.position),r.quaternion.copy(t.quaternion),r.translateY(.442+(n.heave||0)),r.rotateX(n.pitch||0),r.rotateZ(-(n.roll||0)),r.translateY(-.442),r.updateMatrixWorld(!0);const h=this.shaft.material.uniforms,c=r.worldToLocal(h.driver.value.copy(o.position)),l=n.condition?.lamps||0;h.bulbs.value.set(l&1?0:1,l&2?0:1);for(const{glow:p,source:d}of this.flares)p.visible=!(l&(d.x<0?1:2)*(d.z<0?1:4)),p.position.copy(c).sub(d).setLength(.087).add(d);const f=-c.z/Math.max(.05,c.length());this.shaft.visible=a&&(l&3)!==3&&f>.04&&s>.02,h.illumination.value=.32*s*Math.min(1,f*1.4),this.front.opacity=a?Math.max(0,f)*(.22+.28*s)*this.strength:0,this.rear.opacity=a?.265*Math.max(0,-f):0,this.stop.opacity=Math.min(1,(n.brake||0)*2.7)*.81*Math.max(0,-f)}dispose(){this.map.dispose(),this.rear.dispose(),this.front.dispose(),this.stop.dispose(),this.shaft.geometry.dispose(),this.shaft.material.dispose(),this.group.removeFromParent()}}const ol={};class sl{constructor(t,o){this.car=o.livery,this.halos=new Ps(t,o),this.halos.strength*=2.2;const s=this.map=Ie(128,256,(i,a,r)=>{for(let h=0;h<r;h++){const c=h/(r-1),l=a*(.16+.32*c),f=Math.min(1,c/.13),p=(1-c)**1.7,d=i.createLinearGradient(a/2-l,0,a/2+l,0);for(let u=0;u<=8;u++){const m=u/4-1,g=f*p*Math.exp(-3.2*m*m)*(1-m**8);d.addColorStop(u/8,`rgba(255,255,255,${g.toFixed(3)})`)}i.fillStyle=d,i.fillRect(0,h,a,1)}},!1);this.material=new ne({map:s,color:o.lampGlow?.colour??16770734,opacity:.75,transparent:!0,depthWrite:!1,blending:qe,fog:!1}),this.shape=new Lt(1,1).rotateX(-Math.PI/2),this.pools=new Gt,this.pools.name="Light on the floor";const n=(o.headlights||[]).reduce((i,a)=>Math.abs(a[0])>Math.abs(i?.[0]||0)?a:i,null);if(n)for(const i of[-1,1]){const a=new ot(this.shape,this.material);a.scale.set(2.3,1,3.1),a.rotation.y=Math.PI,a.position.set(i*Math.abs(n[0]),.006,n[2]-1.62),this.pools.add(a)}t.add(this.pools)}update(t,o,s,n=!0){this.pools.visible=s&&n,s?this.halos.update(t,o,0,ol,2,!0):this.halos.group.visible=!1}dispose(){this.halos.dispose(),this.map.dispose(),this.material.dispose(),this.shape.dispose(),this.pools.removeFromParent()}}class nl extends ar{constructor(t){super(t),this.type=oe}parse(t){const a=function(_,C){switch(_){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(C||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(C||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(C||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(C||""))}},f=function(_,C,S){C=C||1024;let P=_.pos,D=-1,A=0,F="",j=String.fromCharCode.apply(null,new Uint16Array(_.subarray(P,P+128)));for(;0>(D=j.indexOf(`
`))&&A<C&&P<_.byteLength;)F+=j,A+=j.length,P+=128,j+=String.fromCharCode.apply(null,new Uint16Array(_.subarray(P,P+128)));return-1<D?(_.pos+=A+D+1,F+j.slice(0,D)):!1},p=function(_){const C=/^#\?(\S+)/,S=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,z=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*FORMAT=(\S+)\s*$/,D=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,A={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let F,j;for((_.pos>=_.byteLength||!(F=f(_)))&&a(1,"no header found"),(j=F.match(C))||a(3,"bad initial token"),A.valid|=1,A.programtype=j[1],A.string+=F+`
`;F=f(_),F!==!1;){if(A.string+=F+`
`,F.charAt(0)==="#"){A.comments+=F+`
`;continue}if((j=F.match(S))&&(A.gamma=parseFloat(j[1])),(j=F.match(z))&&(A.exposure=parseFloat(j[1])),(j=F.match(P))&&(A.valid|=2,A.format=j[1]),(j=F.match(D))&&(A.valid|=4,A.height=parseInt(j[1],10),A.width=parseInt(j[2],10)),A.valid&2&&A.valid&4)break}return A.valid&2||a(3,"missing format specifier"),A.valid&4||a(3,"missing image size specifier"),A},d=function(_,C,S){const z=C;if(z<8||z>32767||_[0]!==2||_[1]!==2||_[2]&128)return new Uint8Array(_);z!==(_[2]<<8|_[3])&&a(3,"wrong scanline width");const P=new Uint8Array(4*C*S);P.length||a(4,"unable to allocate buffer space");let D=0,A=0;const F=4*z,j=new Uint8Array(4),R=new Uint8Array(F);let T=S;for(;T>0&&A<_.byteLength;){A+4>_.byteLength&&a(1),j[0]=_[A++],j[1]=_[A++],j[2]=_[A++],j[3]=_[A++],(j[0]!=2||j[1]!=2||(j[2]<<8|j[3])!=z)&&a(3,"bad rgbe scanline format");let L=0,U;for(;L<F&&A<_.byteLength;){U=_[A++];const I=U>128;if(I&&(U-=128),(U===0||L+U>F)&&a(3,"bad scanline data"),I){const q=_[A++];for(let $=0;$<U;$++)R[L++]=q}else R.set(_.subarray(A,A+U),L),L+=U,A+=U}const B=z;for(let I=0;I<B;I++){let q=0;P[D]=R[I+q],q+=z,P[D+1]=R[I+q],q+=z,P[D+2]=R[I+q],q+=z,P[D+3]=R[I+q],D+=4}T--}return P},u=function(_,C,S,z){const P=_[C+3],D=Math.pow(2,P-128)/255;S[z+0]=_[C+0]*D,S[z+1]=_[C+1]*D,S[z+2]=_[C+2]*D,S[z+3]=1},m=function(_,C,S,z){const P=_[C+3],D=Math.pow(2,P-128)/255;S[z+0]=be.toHalfFloat(Math.min(_[C+0]*D,65504)),S[z+1]=be.toHalfFloat(Math.min(_[C+1]*D,65504)),S[z+2]=be.toHalfFloat(Math.min(_[C+2]*D,65504)),S[z+3]=be.toHalfFloat(1)},g=new Uint8Array(t);g.pos=0;const v=p(g),x=v.width,y=v.height,b=d(g.subarray(g.pos),x,y);let w,k,M;switch(this.type){case is:M=b.length/4;const _=new Float32Array(M*4);for(let S=0;S<M;S++)u(b,S*4,_,S*4);w=_,k=is;break;case oe:M=b.length/4;const C=new Uint16Array(M*4);for(let S=0;S<M;S++)m(b,S*4,C,S*4);w=C,k=oe;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:x,height:y,data:w,header:v.string,gamma:v.gamma,exposure:v.exposure,type:k}}setDataType(t){return this.type=t,this}load(t,o,s,n){function i(a,r){switch(a.type){case is:case oe:a.colorSpace=Ya,a.minFilter=Nt,a.magFilter=Nt,a.generateMipmaps=!1,a.flipY=!0;break}o&&o(a,r)}return super.load(t,i,s,n)}}async function yi(e){const t=await He(e,"Lighting map could not be loaded"),{data:o,width:s,height:n,type:i}=new nl().parse(t),a=new ue(o,s,n,Xa,i);return a.colorSpace=Ya,a.minFilter=a.magFilter=Nt,a.flipY=!0,a.needsUpdate=!0,a}const wi=`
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
`;function al(e){const t=new ot(new Qa(5,32,20),new Pt({uniforms:{workshop:{value:e}},depthWrite:!1,side:kn,vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w;
      }
    `,fragmentShader:wi+`
      varying vec3 direction;
      void main(){
        gl_FragColor=vec4(room(normalize(direction)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}));return t.frustumCulled=!1,t.renderOrder=-10,t.name="Workshop walls",t}const il=`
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
`;function rl(e,t,o,s){const n=new Mt({name:"Worn workshop floor",color:6711142,fog:!1,map:t,normalMap:o,normalScale:new mt(.29,.29),metalness:.09,roughness:.7});n.onBeforeCompile=a=>{a.uniforms.axles={value:s},a.uniforms.workshop={value:e},a.vertexShader=`varying vec3 here;
`+a.vertexShader.replace("#include <begin_vertex>",`
      here=(modelMatrix*vec4(position,1.)).xyz;
      #include <begin_vertex>
    `),a.fragmentShader=wi+`varying vec3 here;uniform vec2 axles;
`+a.fragmentShader.replace("#include <shadowmap_pars_fragment>",il).replace("#include <map_fragment>",`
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
      `)};const i=new ot(new Lt(19,19),n);return i.rotation.x=-Math.PI*.5,i.receiveShadow=!0,i}function cl(e){const{width:t,data:o}=e.image,s=new Uint16Array(t*4),n=Math.round(t*.38)*4;for(let i=0;i<o.length;i+=s.length)s.set(o.subarray(i,i+s.length)),o.set(s.subarray(n),i),o.set(s.subarray(0,n),i+s.length-n);for(let i=0;i<o.length;i+=4){const a=be.fromHalfFloat(o[i+1]),r=a>1.55?Math.pow(1.55/a,.825):1;for(let h=0;h<3;h++){const c=be.fromHalfFloat(o[i+h]);o[i+h]=be.toHalfFloat(Math.min(128,c*r*(h===0?.81:h===2?1.27:1.02)))}}e.mapping=Za,e.wrapS=Jt,e.generateMipmaps=!0,e.minFilter=Se,e.needsUpdate=!0}async function ll(e){const t=new po(new Ha().setURLModifier(Ka)),[o,s,n]=await Promise.all([yi("/env/workshop.hdr"),t.loadAsync("/ground/concrete_layers_diff.webp"),t.loadAsync("/ground/concrete_layers_nor_gl.webp")]);cl(o),s.colorSpace=Qt;for(const h of[s,n])h.wrapS=h.wrapT=Jt,h.repeat.setScalar(19/4.2),h.anisotropy=6;const{lift:i,footprint:a}=e.userData,r=new Gt;r.add(al(o),rl(o,s,n,a)),e.add(r),e.userData.room=r,e.userData.photo=o,e.userData.neutral=e.environment,i.visible=!1}function fl(e){const t=e?[[-.93,.23],[-.75,-.72],[.29,-.86],[.97,-.15],[.77,.013],[.63,.69],[-.39,.94]]:[[-.92,.25],[-.64,-.67],[.13,-.94],[.78,-.57],[.99,.23],[.48,.78],[-.54,.67]],o=(c,l,f,p)=>t.map(([d,u],m)=>[d*c+f,l+.13*Math.sin(m*3.47)+d*.086+u*.072,u*c+p]),s=o(e?.91:.672,.83,.051,.035),n=o(1,.17,0,0),i=o(e?.923:.797,-.81,-.043,.014),a=[],r=(c,l,f)=>a.push(...c,...l,...f);for(let c=0;c<t.length;c++){const l=(c+1)%t.length;r([0,1.02,0],s[l],s[c]),r([0,-.94,0],i[c],i[l]);for(const[f,p]of[[s,n],[n,i]])r(f[c],f[l],p[c]),r(p[c],f[l],p[l])}const h=new $t;return h.setAttribute("position",new yt(a,3)),h.computeVertexNormals(),h}function hl(){const e=new ir(1),t=e.attributes.position,o=[];for(let s=0;s<t.count;s++){const n=t.getX(s);t.setX(s,n>.9?.18:n<-.9?-1:0),o.push(...n>.9?[10,6.12,2.4]:n<-.9?[.38,.014,.002]:[5.46,1.48,.12])}return e.setAttribute("color",new yt(o,3)),e}function dl(e){e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec4 chipCentre=modelViewMatrix*instanceMatrix[3];
    float distanceToLens=-chipCentre.z;
    transformed*=smoothstep(.095,.92,distanceToLens);
  `)}function js(e,t,o){const s=t==="spark",n=t==="glass",i=s?new ne({vertexColors:!0,transparent:!0,blending:qe,depthWrite:!1,toneMapped:!1}):n?new Mt({roughness:.146,metalness:.39,envMapIntensity:1.75,transparent:!0,opacity:.718,depthWrite:!1,flatShading:!0}):new Mt({roughness:.72,metalness:.075,flatShading:!0});i.onBeforeCompile=dl,i.customProgramCacheKey=()=>"chip-focus-1";const a=new Kt(s?hl():fl(n),i,o);return a.name=s?"Hot metal flakes":n?"Lens splinters":"Road debris",a.frustumCulled=!1,a.visible=!1,a.receiveShadow=!s,s||(a.setColorAt(0,new xt),a.instanceColor.setUsage(Zt)),(n||s)&&(a.renderOrder=s?5:3),a.instanceMatrix.setUsage(Zt),e.add(a),a}const us=16,Zn=()=>Array.from({length:us},()=>new Ot),An=`
  uniform vec4 contactPoint[${us}];
  uniform vec4 motion[${us}];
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
`,Dn=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
`;function jn(e,t,o,s,n,i){const a=new Ja;a.setIndex(t.index);for(const[h,c]of Object.entries(t.attributes))a.setAttribute(h,c);a.instanceCount=0;const r=new ot(a,new Pt({uniforms:o,transparent:!0,side:at,depthWrite:!1,forceSinglePass:!0,vertexShader:n,fragmentShader:`
      varying vec2 coord;
      varying float opacity;
      varying float light;
      uniform sampler2D turbulence;
      ${i}`}));return r.frustumCulled=!1,r.visible=!1,r.name=s,r.renderOrder=3,e.add(r),r}function ul(e,t){const o=new Lt(1,1,142,8);return jn(e,o,t,"Water displaced by bodywork",An+`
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
    ${Dn}
  }`)}function Mi(e,t){const o=[],s=[],n=[],i=st(t);for(let r=0;r<e;r++){const h=i(),c=i(),l=i(),f=i(),p=o.length/3;for(const[d,u]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.push(d,u,0),s.push(h,c,l,f);n.push(p,p+1,p+2,p,p+2,p+3)}const a=new $t;return a.setAttribute("position",new yt(o,3)),a.setAttribute("launch",new yt(s,4)),a.setIndex(n),a}function pl(e,t){return jn(e,Mi(288,801),t,"Aerated jets",`
    attribute vec4 launch;
    varying float seedOffset;`+An+`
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
      ${Dn}
    }`)}function ml(e,t){return jn(e,Mi(1352,641),t,"River droplets","attribute vec4 launch;"+An+`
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
    ${Dn}
  }`)}class gl{constructor(t,o){this.points=Zn(),this.motion=Zn();const s={turbulence:{value:o},contactPoint:{value:this.points},motion:{value:this.motion}};this.layers=[ul(t,s),pl(t,s),ml(t,s)]}update(t,o){let s=0;if(t)for(let n=t.length-1;n>=0&&s<us;n--){const i=t[n],a=o-i.at;a<0||a>1.48||(this.points[s].set(i.x,i.y,i.z,a),this.motion[s].set(i.vx,i.vz,Math.max(0,-i.vy),i.strength),s++)}for(const n of this.layers)n.visible=s>0,n.geometry.instanceCount=s}dispose(){for(const t of this.layers)t.removeFromParent(),t.geometry.dispose(),t.material.dispose()}}const fe=K,co=9.81,xl=[8484723,13748150,3485997,6118745],vl=[4995626,9598043,5523254,3288101],bl=[16766846,16771462,12355911,9789479],yl=[13945261,15328218,11736588,3684145],wl=[16766106,9728850,12095586,7951157],Ml=[15859706,12180443,13816003,8429989],kl=[6358529,14100486,10424324,16746529],wo=e=>e()*2-1;function zl(e,t,o,s,n){const i=[];let a=0,r=e.clone(),h=t.clone();for(let c=0;c<4;c++){const l={start:a,p:r.clone(),u:h.clone()};i.push(l);let f=.004;for(;a+f<o;){const p=r.x+h.x*f,d=r.z+h.z*f,u=s(p,d)+.01,m=r.y+(h.y-co*.5*f)*f;if(m<=u&&h.y<co*f){f=Math.max(.001,f-(m-u)/(h.y-co*f)),r.addScaledVector(h,f),r.y=s(r.x,r.z)+.01,a+=f,h.y=(co*f-h.y)*n,h.x*=.54,h.z*=.54;break}f+=rt((m-u)*.064,.023,.14)}if(a===l.start)break;if(c===3||h.y<.34){i.push({start:a,p:r.clone(),u:new fe,rest:!0});break}}return i}function Sl(e,t){const o=new _e;ke(o,e,t);const s=new fe(e.x,e.y,e.z).applyQuaternion(o.quaternion).add(o.position),n=new fe(e.nx,e.ny,e.nz).applyQuaternion(o.quaternion),i=new fe(e.v||0,0,-e.u).applyQuaternion(o.quaternion);return e.point&&(s.copy(e.point),e.point.normal&&n.copy(e.point.normal),e.point.velocity&&i.copy(e.point.velocity)),{origin:s,change:n,v:i,frame:o}}function _l(e,t,o){const{origin:s,change:n,v:i}=Sl(e,t),a=t.sample(e.s),r=Math.sin(a.heading),h=-Math.cos(a.heading),c=(x,y)=>{const b=x-a.x,w=y-a.z,k=w*r-b*h;return o&&(e.point?.outside||Math.abs(k)>t.width*.5+.63)?o(x,y):a.y+a.slope*(b*r+w*h)+a.bank*k},l=st(13141*e.id+Math.round(e.at*120)),f=e.material==="bale",p=e.material==="post",d=e.material==="wood"||e.material==="tree"||e.material==="timber"||f,u=e.material==="steel"||e.material==="sign",m=e.glass,g=[],v=Math.max(0,Math.floor(e.stress*30+(e.breakaway?p?6:f?52:34:0)+(m?25:0)+e.delta));for(let x=0;x<Math.min(v,95);x++){const y=m&&x<25,b=!y&&u&&l()<.52,w=y?e.z<0?Ml:kl:u?xl:f?bl:p?yl:d?wl:vl,k=new xt(w[Math.floor(l()*w.length)]),M=.007+(b?.006:y?.027:d?.097:.043)*l()**2,_=new fe(M*(d?1.95:1),M*(.15+l()*.32),M*(.34+l()*.47));y?_.set(M,8e-4+M*.034,M*.64):f?_.set(M*1.52,.0016,.0023):d?_.set(M*1.61,M*.12,M*.225):u?_.y*=.41:_.multiplyScalar(.72);const C=s.clone().add(new fe(wo(l)*.15,wo(l)*.115,wo(l)*.19)),S=i.clone().multiplyScalar(l()*.54),z=Math.min(9,1+.54*e.delta+(e.breakaway?.15*e.closing:0));S.addScaledVector(n,z*(l()-.49)),S.x+=wo(l)*z*.93,S.z+=wo(l)*z*.65,S.y+=.31+l()*(2.45+z*.43),b&&S.multiplyScalar(1.7);const P=b?.094+l()*.32:2.55+l()*2.46,D=zl(C,S,P,c,b?.57:y?.53:.29);g.push({radius:_,chip:k,spark:b,optic:y,life:P,flights:D,spin:31*l()+8})}return g}function Cl(e,t){const o={cloud:{value:t},soot:{value:0}},s=new Pt({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:`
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
    `}),n=new Kt(new Lt,s,42);return n.frustumCulled=!1,n.visible=!1,n.name="Steam from radiator",n.renderOrder=2,e.add(n),n}class ki{constructor(t,o){this.world=o,this.parts=js(t,"chip",480),this.lenses=js(t,"glass",128),this.sparks=js(t,"spark",256),this.batches=[this.parts,this.lenses,this.sparks],this.map=Fc(),this.steam=Cl(t,this.map),o.course?.stream&&(this.river=new gl(t,this.map)),this.cache=new WeakMap,this.axis=new fe(1,0,0),this.speed=new fe,this.emission=new fe,this.slipstream=new fe,this.pose=new _e}update(t,o,s=0){this.river?.update(t.excursion?.splashes,t.elapsed+s);const n=t.condition,i=this.parts,a=this.sparks,r=this.pose;this.steam.visible=!1;for(const b of this.batches)b.visible=!1,b.count=0;if(!n||!n.serial&&!n.radiator)return;const h=t.elapsed+s;for(const b of n.events){const w=h-b.at;if(w<0||w>5.02)continue;this.cache.has(b)||this.cache.set(b,_l(b,t.track,this.world.ground));const k=this.cache.get(b);for(const M of k){if(w>=M.life)continue;const _=M.spark?a:M.optic?this.lenses:i;if(_.count===_.instanceMatrix.count)continue;const C=M.flights;let S=0;for(;S+1<C.length&&C[S+1].start<=w;)S++;const z=C[S],P=w-z.start;r.position.copy(z.p),z.rest||(r.position.addScaledVector(z.u,P),r.position.y-=co*.5*P*P);const D=rt((M.life-w)*(M.spark?9:2),0,1);if(M.spark){this.speed.copy(z.u),this.speed.y-=co*P;const A=(.0015+M.radius.x*.185)*D;r.scale.set(rt(this.speed.length()*.007,.013,.21)*D,A,A),r.quaternion.setFromUnitVectors(this.axis,this.speed.normalize())}else{const A=z.rest?0:w*M.spin;r.rotation.set(A*.712,M.spin+A,A*.428),r.scale.copy(M.radius).multiplyScalar(D),z.rest&&(r.position.y+=M.radius.y*.9-.0092),_.setColorAt(_.count,M.chip)}r.updateMatrix(),_.setMatrixAt(_.count++,r.matrix)}}for(const b of this.batches)b.count&&(b.visible=!0,b.instanceMatrix.needsUpdate=!0,b.instanceColor&&(b.instanceColor.needsUpdate=!0));const c=rt((n.temperature-114)/25,0,1)*rt(n.motor*1.7,0,1),l=rr(t,s)+c;if(l<.03)return;const f=this.steam;f.visible=!0,f.material.uniforms.soot.value=c;const p=cr(t.spec),d=n.rupture,u=d?rt(d.x,p.x-.28,p.x+.28):p.cap,m=Math.max(0,h-(d?.at??0)),g=Math.hypot(t.u,t.v),v=this.emission.set(u,p.vent,p.z);v.applyQuaternion(o.quaternion).add(o.position);const x=this.slipstream.set(-t.v,0,t.u).applyQuaternion(o.quaternion),y=r.matrix;for(let b=0;b<f.count;b++){const w=(b/f.count+m*.862)%1,k=.039+w*.264,M=w*w/(w+.088)*.76;r.position.copy(v).addScaledVector(x,M),r.position.x+=k*Math.sin(b*12.764+w*1.94),r.position.y+=w*(1.68+Math.sin(b)*.408)+w*w*.58,r.position.z+=k*Math.cos(b*10.4-1.42*w),y.identity().setPosition(r.position),y.elements[0]=.103+1.246*w+g*M*.13,y.elements[1]=.055*h+b*.048;const _=Math.max(0,1-w*(1+.075*g));y.elements[2]=w>m*.862?0:Math.min(.29,.384*l)*_*Math.min(1,11*w),f.setMatrixAt(b,y)}f.instanceMatrix.needsUpdate=!0}dispose(){for(const t of[...this.batches,this.steam])t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),t.dispose();this.river?.dispose(),this.map.dispose()}}function Pl(e,t,o=0){if(!Number.isFinite(t)||t>2.12||t<.65)return null;if(e){const n=Math.min(.325,.6-.153*t),i=t<=1.84?.887:Math.min(1,.887+.52*(t-1.84));return[n,i]}const s=Math.max(0,Math.min(.24,.493-.186*t+o*.33));return s>.03?[s,1]:null}function Ao(e,t,o=0){if(e.scissorTest=!!t,!t)return;const s=Math.max(0,Math.floor(e.height*(t[0]-o))),n=Math.min(e.height,Math.ceil(e.height*(t[1]+o)));e.scissor.set(0,s,e.width,n-s)}function Al(e,t,o,s){if(!s)return e.render(t,o);const{width:n,height:i}=e.domElement,a=e.getPixelRatio(),r=Math.floor(s[0]*i);e.setScissor(0,r/a,n/a,(Math.ceil(s[1]*i)-r)/a),e.setScissorTest(!0);try{e.render(t,o)}finally{e.setScissorTest(!1),e.setScissor(0,0,n/a,i/a)}}class Dl extends Ke{constructor(){super();const t=new Ae;t.deleteAttribute("uv");const o=new Mt({side:kn}),s=new Mt,n=new lr(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);const i=new ot(t,o);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);const a=new Kt(t,s,6),r=new _e;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),a.setMatrixAt(0,r.matrix),r.position.set(-5.607,-.754,-.758),r.rotation.set(0,.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),a.setMatrixAt(1,r.matrix),r.position.set(6.167,.857,7.803),r.rotation.set(0,.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),a.setMatrixAt(2,r.matrix),r.position.set(-2.017,.018,6.124),r.rotation.set(0,.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),a.setMatrixAt(3,r.matrix),r.position.set(2.291,-.756,-2.621),r.rotation.set(0,-.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),a.setMatrixAt(4,r.matrix),r.position.set(-2.193,-.369,-5.547),r.rotation.set(0,.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),a.setMatrixAt(5,r.matrix),this.add(a);const h=new ot(t,Je(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const c=new ot(t,Je(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const l=new ot(t,Je(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);const f=new ot(t,Je(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const p=new ot(t,Je(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const d=new ot(t,Je(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(o=>{o.isMesh&&(t.add(o.geometry),t.add(o.material))});for(const o of t)o.dispose()}}function Je(e){return new vt({color:0,emissive:16777215,emissiveIntensity:e})}const{sin:ye,cos:De,PI:Tn}=Math,ps=2*Tn,Ye=2694680,Eo=15984592,Xt=2236192,jl=1977408,Tl=[11809569,9982499,12160323,3370360,6432807,2506341,5005117,12627342,3691602,8209968,6058627,3422274,6635858];function Fl(e,t,o){const s=st(e),n=f=>f[Math.floor(s()*f.length)],i=s()<.42,a=t==="start"||t==="finish",r=a?13067545:n(Tl),h=n([4872818,3424600,3353644,5849390,5922138,2763052,2834514]),c=!o&&!a&&s()<.61,l=a?"peak":n(o?["wool","peak","wool","hood","peak","none"]:["peak","none","none","wool","none"]);return{lady:i,jacket:r,trousers:h,knit:c,role:t,marshal:a,headgear:l,length:n(i?[.94,.97,.925,.91]:[.964,.994,1.04,1.025,1.067]),size:i?.856+s()*.133:.955+s()*.223,hat:a?Eo:n([jl,4929322,10629408,3620675,10054692,2564127]),accent:n([15062966,11808278,2309480,4794658,13732903]),face:n([16509400,15518633,16776440,14927797,16113612]),skin:n([11828569,14328956,14593164,14064500]),boots:n([Ye,4468768,1907481]),shade:.92+.11*s(),scarf:o&&s()<.6,belt:s()<.33,glasses:!o&&s()<.39,stache:!i&&s()<.53,hair:n([2627856,3351322,4796965,2104346]),pattern:c?n([1,1,1,3]):0,stripe:s()<.45||a,faceWide:.91+s()*.168,nose:.92+.15*s(),stance:s()}}const vo=[[0,0,0],[0,286,0],[0,557,23]];for(const e of[-1,1])vo.push([e*192,514,0],[e*192,212,0],[e*192,-52,0],[e*95,0,0],[e*95,-439,0],[e*95,-868,0]);vo.push([0,0,0]);class Ll{constructor(t){this.level=t,this.pos=[],this.index=[],this.col=[],this.uv=[],this.j=[],this.w=[],this.color=new xt}grid(t,o,s,n){const i=this.pos.length/3,a=vo[s];for(let r=0;r<=o;r++)for(let h=0;h<=t;h++){const[c,l,f,p,d=1,u=.982,m=.971,g=s,v=0]=n(h/t,r/o,h,r);this.pos.push((c+a[0])*.001,(l+a[1])*.001,(f+a[2])*.001);const x=this.color.setHex(p);if(this.col.push(x.r*d,x.g*d,x.b*d),this.uv.push(u,1-m),this.j.push(s,g,0,0),this.w.push(1-v,v,0,0),r<o&&h<t){const y=i+(t+1)*r+h,b=y+t+1;this.index.push(y,y+1,b,b,y+1,b+1)}}}loft(t,o,s,n=12,i=-1,a=0){const r=Math.max(5,Math.round(n*[.385,.64,1][this.level]));this.grid(r,s.length-1,t,(h,c,l,f)=>{const[p,d,u,m=0,g=0,v=1,x=o,y=t,b=0]=s[f],w=(h-.5)*ps,k=a*(.46*De(4*w+f*.85)+.32*ye(w*7-f*.23)+.22*De(3*w-f*.98)),M=k*Math.min(d,u,16)/16,_=v*(1+k*.025);return[g+ye(w)*(d+M),p+M*.69,m+De(w)*(u+M),x,_,i<0?.982:i*.25+.008+.223*h,i<0?.971:.755+.183*(1-c),y,b]})}oval(t,o,s,n,i,a,r,h,c=10){const l=[],f=this.level===2?7:4;for(let p=0;p<=f;p++){const d=Tn*(p/f-.5);l.push([n+r*ye(d),a*De(d),h*De(d),i,s,.79+.21*ye(d)])}this.loft(t,o,l,c)}panel(t,o,s,n,i,a,r=1){this.grid(1,1,t,(h,c)=>[...c?h?a:i:h?n:s,o,r])}finish(){const t=new $t,o=(s,n,i)=>t.setAttribute(s,new yt(n,i));return o("position",this.pos,3),o("color",this.col,3),o("uv",this.uv,2),t.setAttribute("skinIndex",new fr(this.j,4)),o("skinWeight",this.w,4),t.setIndex(this.index),t.computeVertexNormals(),t}}function Rl(e,t,o){const{lady:s,hat:n,hair:i,headgear:a}=t,r=[10,20,40][e.level],h=[8,16,24][e.level],c=a!=="none",l=238;if(e.grid(r,h,2,(u,m,g,v)=>{const x=(u-.5)*ps,y=o[Number(s)*3920+v*(48/h)*80+g%r*(80/r)]/1.86,b=267*m,w=-41*nt((b-188)*.014),k=1+.075*ye(m*Tn*2),M=y*ye(x)*t.faceWide*k,_=y*De(x)*(Math.abs(x)<.35?t.nose:1)+w,C=.51+.49*nt((b-32)/52),S=c?1-.53*nt((b-124)/57):1;return[M,b,_,t.face,t.shade*S*C,.007+.986*u,(384*Number(s)+1+382*(1-m))/1024]}),t.stache&&e.level>0)for(const u of[-1,1])e.oval(2,i,17*u,93,99*t.nose,21,6,6),e.oval(2,i,32*u,89,95*t.nose,9,7,5);if(t.glasses&&e.level){for(const u of[-1,1])e.oval(2,1513241,38*u,146,91*t.nose,36,22,10),e.oval(2,4215388,38*u,149,95*t.nose,33,16,9),e.oval(2,Ye,70*u,147,47,5,4,36);e.oval(2,Ye,0,149,103,10,3.8,4)}if(s&&a!=="hood"&&(e.oval(2,i,0,137,-91,71,81,62,12),e.level>0&&e.oval(2,i,0,80,-107,45,77,39,12)),a==="none")return;const f=a==="wool",p=a==="hood",d=p?t.jacket:n;p&&e.loft(2,d,[[-26,130,103,-42],[46,115,96,-45],[164,103,93,-49],[222,94,83,-49],[260,67,70,-40],[279,4,4,-35]],19,0,3.1),e.loft(2,d,[[169,84,104,-9,0,.5],[172,101,119,-8,0,.64],[185,102,121,-8],[f?202:193,101,120,-8,0,.87],[204,97,115,-8,0,.63],[l,86,103,-11],[265,59,80,-19],[f?283:274,4,3,-23]],20,f?1:0,1.5),f&&t.stripe&&e.loft(2,t.accent,[[188,104,123,-8],[197,103,123,-8]],18),f||e.grid(e.level?16:6,2,2,(u,m)=>{const g=(u-.5)*2.65;return[(100+11*m)*ye(g),178-24*ye(g)**2-7*m,(102+56*m)*De(g)-8,d,.61+.39*m]})}function Bl(e,t){const{jacket:o,knit:s,accent:n,pattern:i,marshal:a}=t,r=t.size,h=s?167:177,c=t.lady?1.072:1,l=a?Eo:o,f=[[-7,121,84,1,0,.27],[-6,h+24,143,0,0,.49],[4,h+25,144,0,0,.75],[12,h+25,146,0,0,.74],[16,h+25,146,2,0,.5],[21,h+27,147,4],[38,h+26,149,5,0,.83],[56,h+16,137,3,0,.76],[79,h+18,146,3,0,.94,o,1,.04],[104,h+8,137,1,0,.72,o,1,.08],[122,h+9,137,1,0,.91,o,1,.11],[151,h+2,127,0,0,.95,o,1,.23],[224,h-2,130,0,0,1,o,1,.51],[302,h+10,134,3,0,.83,o,1,.84],[328,h+15,141*c,5,0,.92,o,1,.96],[380,194,139*c,7,0,1,o,1,1],[408,199,136*c,3,0,.92,l,1,1],[454,211,124,-1,0,.96,l,1,1],[478,215,119,-4,0,1,o,1,1],[512,196,105,-6,0,1,o,1,1],[539,159,93,-9,0,.95,o,1,1],[570,104,79,-5,0,.62,o,1,1],[575,71,68,-3,0,.46,o,1,1]].map(([u,m,g,...v])=>[u,m*r,g*Math.sqrt(r),...v]),p=r**.67;e.loft(0,t.trousers,[[-103,46*p,59*p,-18,0,.24],[-93,106*p,89*p,-12,0,.33],[-69,153*p,115*p,-11,0,.48],[-33,174*p,123*p,-9,0,.56],[19,177*p,123*p,-12,0,.41],[72,158*p,115*p,-8,0,.32],[84,71*p,58*p,-7,0,.21]],18,2,4.7),e.loft(0,o,f,22,i,s?3.7:6.3),e.loft(1,t.skin,[[237,70,69,-4,0,.48],[275,58,66,2,0,.61],[340,57,58,9,0,.67]],14);const d=t.scarf?n:s?o:t.hat;if(e.loft(1,d,[[234,98,93,13,0,.4],[245,106,99,16,0,.7],[258,101,94,18],[268,99,96,18,0,.67],[277,99,89,21],[t.scarf?314:284,89,83,18],[t.scarf?317:287,64,62,18,0,.44]],18,1,4.2),e.level>0&&!s){e.grid(3,f.length-2,0,(u,m,g,v)=>{const[x,,y,b,,w=1,,k,M]=f[v+1];return[(u-.5)*18,x,b+y+6-3*Math.abs(u-.5),g===1?Ye:n,w*.9,.982,.971,k,M]});for(const u of[-1,1]){const m=u*93*r;e.panel(1,l,[m-47,99,121],[m+47,99,121],[m-47,134,124],[m+47,134,124],.68),e.panel(1,o,[m-52,109,122],[m+52,109,122],[m-52,144,122],[m+52,144,122],1.03),e.level>1&&e.oval(1,Ye,m,117,131,5,5,4,7),Ul(t)&&e.panel(1,Ye,[4*u,10,159],[25*u,10,159],[95*u,268,98],[77*u,269,101],.68)}}}function Ul(e){return e.role==="camera"||e.belt}function Il(e,t,o,s){const n=t.jacket,i=t.knit?54:63,a=Math.sqrt(t.size)*(t.knit?.84:.915),r=t.stripe?Eo:n,h=[[-582,32,31,0,0,.45,t.hat,s+1,1],[-567,46,43,0,0,.79,t.hat,s+1,1],[-529,45,46,0,0,.8,t.hat,s+1,1],[-524,55,54,0,0,.48,n,s+1,1],[-499,i,61,0,0,.91,n,s+1,1],[-471,i-4,56,0,0,.74,n,s+1,1],[-443,i+4,65,0,0,.96,n,s+1,1],[-381,i+9,68,0,0,.96,n,s+1,1],[-340,i+5,64,0,0,.87,n,s+1,.89],[-314,i+4,61,-6,0,.73,n,s+1,.69],[-301,i+6,68,-10,0,.89,n,s+1,.48],[-283,i-1,65,-5,0,.7,n,s+1,.22],[-253,i+8,69,-1,0,.95,n,s+1,.05],[-176,i+14,73],[-138,i+15,71,0,0,.8,r],[-106,i+20,77,0,0,.96,r],[-96,i+17,74],[-68,i+17,84],[-29,i+15,80],[4,i+11,76],[28,i-4,63],[41,39,39],[51,0,0]].map(([f,p,d,u=0,m=0,...g])=>[f,p*a,d*a,u,m+o*nt((f+290)/240)*4,...g]);e.loft(s,n,h,14,t.pattern,5.1);const c=s+2,l=t.scarf?t.boots:t.skin;if(e.loft(c,l,[[-133,11,15,12],[-108,25,36,9],[-78,26,43,5],[-43,24,44,5],[-10,27,34],[13,28,30]],12),e.oval(c,l,-24*o,-61,34,15,41,21,8),e.level===2)for(let f=0;f<4;f++)e.oval(c,l,-11*o,-114+Math.abs(f-2)*5,(f-1.5)*18,14,39,10.6,7);else e.oval(c,l,-11*o,-112,2,18,37,35,7)}function ql(e,t,o,s){const n=t.trousers,i=s+1,a=t.size**.67,r=[[-839,55,62,5,0,.35,n,i,1],[-833,69,82,5,0,.74,n,i,1],[-811,65,80,2,0,.96,n,i,1],[-788,58,72,2,0,.59,n,i,1],[-778,63,76,0,0,.88,n,i,1],[-745,58,69,-1,0,.92,n,i,1],[-673,61,72,-5,0,.94,n,i,1],[-564,69,82,-13,0,.91,n,i,1],[-501,69,79,-4,0,.82,n,i,1],[-474,68,71,2,0,.65,n,i,.82],[-454,71,78,6,0,1,n,i,.68],[-437,70,79,9,0,.96,n,i,.5],[-420,76,78,6,0,.71,n,i,.27],[-397,72,83,4,0,.85,n,i,.1],[-343,75,84,8],[-264,86,99,10],[-156,96,116,7],[-92,99,129,-1,0,.61,n,0,.16],[-42,100,124,-4,0,.4,n,0,.52],[16,97,111,-6,0,.38,n,0,.82],[42,78,88,-8,0,.2,n,0,1]].map(([c,l,f,p=0,d=0,...u])=>[c,l*a,f*a,p,d-o*nt((c+211)/160)*17,...u]);e.loft(s,n,r,15,2,5.6);const h=t.boots;if(e.loft(s+2,h,[[-87,1,1,66,0,.11,Xt],[-85,52,124,61,0,.28,Xt],[-80,57,139,66,0,.54,Xt],[-64,58,141,66,0,.69,Xt],[-59,57,141,66,0,.75,t.knit?Eo:h],[-54,56,138,64],[-36,55,137,65],[-21,52,123,53],[-13,50,82,12],[32,51,69,0],[84,50,63,-4]],16),e.level===2)for(let c=0;c<4;c++)e.oval(s+2,6575686,0,-12+c*7,136-c*17,37-c*2.7,3.7,6,7)}function Vl(e,t){if(t.role==="camera"){e.loft(15,Xt,[[-47,1,1],[-45,88,41],[-38,88,43,0,0,.9,9670792],[-33,88,43],[34,88,43],[37,88,43,0,0,.9,12303276],[46,86,42,0,0,.7,12039599],[47,0,0]],14),e.oval(15,Xt,0,46,-7,31,16,24,8);const o=[[27,32,Xt],[39,36,Xt],[51,36,10919300],[55,38,Xt],[86,38,Xt],[91,41,4208694],[102,41,Xt],[105,35,Xt],[101,32,4084579],[103,0,791585]];e.grid(e.level===2?18:10,o.length-1,15,(s,n,i,a)=>{const[r,h,c]=o[a];return[De(s*ps)*h,ye(s*ps)*h,r,c]})}t.marshal&&(e.panel(15,Ye,[-94,-117,0],[94,-117,0],[-94,117,0],[94,117,0]),e.panel(15,Eo,[-84,-109,-3],[84,-109,-3],[-84,102,-3],[84,102,-3]),e.panel(15,9208438,[-40,89,-6],[40,89,-6],[-40,119,-6],[40,119,-6]),e.panel(15,13216377,[-79,-3,2],[79,-3,2],[-79,9,2],[79,9,2]))}function Nl(e,t,o){const s=new Ll(o);Bl(s,e),Rl(s,e,t);for(const n of[-1,1]){const i=n<0?3:9;Il(s,e,n,i),ql(s,e,n,i+3)}return Vl(s,e),s.finish()}const At=K,bo=Ct,{sin:jt,cos:Ht,atan2:un,abs:El,sqrt:Wl}=Math,Ol=(e,t)=>un(jt(t-e),Ht(t-e)),Gl=new _s(0,0,0,"YXZ");new At;const zi=new At,Vt=new At,to=new At,Go=new At,fo=new At,Ts=new At,Fs=new At,Ve=new At,Mo=new At,Ls=new At,ie=new At,Fe=new bo,Oe=new bo,pn=new bo,Qn=new bo,Jn=new At,ta=new At,ms=new At,ko=new At,ea=new At;new bo;const $l=e=>new At(...vo[e]).multiplyScalar(.001),gs=vo.map((e,t)=>$l(t)),Yl=gs.map(e=>new bo().makeTranslation(-e.x,-e.y,-e.z));function Xl(){return new hr(vo.map(()=>new dr),Yl)}function xs(e,t,o,s){o.setPosition(s),e.bones[t].matrixWorld.copy(o)}function ho(e,t,o,s,n,i,a){Fe.makeRotationFromEuler(Gl.set(s,n,i)),Fe.scale(zi.setScalar(a)),xs(e,t,Fe,o)}function vs(e,t,o,s,n,i,a){Vt.subVectors(o,s);const r=Vt.length();Vt.normalize(),Go.set(Ht(a),0,-jt(a)),to.crossVectors(Go,Vt),to.lengthSq()<.001&&to.set(jt(a),0,Ht(a)),to.normalize(),Go.crossVectors(Vt,to).normalize(),Fe.makeBasis(Go,Vt,to),Fe.scale(zi.set(n,r/i,n)),xs(e,t,Fe,o)}function Si(e,t,o,s,n){Vt.subVectors(t,e);const i=Vt.length();Vt.normalize();const a=(o*o-s*s+i*i)/Math.max(.001,2*i);fo.addScaledVector(Vt,-fo.dot(Vt)).normalize(),n.copy(e).addScaledVector(Vt,a).addScaledVector(fo,Wl(Math.max(2e-5,o*o-a*a)))}const $o=[[.384,0,-.17],[.178,0,0],[-.031,0,0],[-.24,.006,.09],[-.436,.071,.51],[-.541,.182,1.04],[-.497,.306,1.29],[-.306,.327,1.21],[-.093,.246,.94],[.143,.156,.53],[.325,.113,.11],[.414,.062,-.14]],oa=[0,0,0];function Hl(e){const t=e*12,o=Math.floor(t),s=t-o;for(let n=0;n<3;n++){const i=$o[(o+11)%12][n],a=$o[o][n],r=$o[(o+1)%12][n],h=$o[(o+2)%12][n];oa[n]=a+.5*s*(r-i+s*(2*i-5*a+4*r-h+s*(3*(a-r)+h-i)))}return oa}function Kl(e,t,o,s,n,i,a,r,h,c){const l=Ht(a),f=jt(a),p=s.marshal?.114:.096+.031*s.stance,d=.042+.068*s.stance;for(const u of[-1,1]){const m=u<0?6:12,g=(i+(u===1?.5:0))%1,[v,x,y]=Hl(g),b=o*u*et(p,.082,n),w=o*et(-d*u,v,n);Ve.set(t.x+b*l+w*f,0,t.z-b*f+w*l);const k=c?h(Ve.x,Ve.z):t.y;Ve.y=k+o*(.084+n*x),Fs.copy(gs[m]).applyMatrix4(e.bones[0].matrixWorld),fo.set(f+.117*u*l,0,l-.117*u*f),Si(Fs,Ve,.439*o,.429*o,Ts),vs(e,m,Fs,Ts,o,.439,a),vs(e,m+1,Ts,Ve,o,.429,a);const M=nt(r.sx*f+r.sz*l,-.5,.5);ho(e,m+2,Ve,y*n-M*(1-n),a+.143*u*(1-n),nt(r.sx*l-r.sz*f,-.42,.42)*(1-n),o)}}function Zl(e,t,o,s,n,i,a,r,h,c,l){const f=t.role==="camera",p=s.marshal,d=Ht(h),u=jt(h);(f||p)&&(ms.set(-.03,.024,.185).applyMatrix4(Oe),f?(ko.set(-.032,.121,.189).applyMatrix4(pn),ko.lerp(ms,1-l),Fe.copy(pn),xs(e,15,Fe,ko)):(ko.set(.192,.031,.247).applyMatrix4(Oe),ho(e,15,ko,.61,h-.234,.074,c)));for(const m of[-1,1]){const g=m<0?3:9,v=m*jt(i*it-.078),x=f||p&&m>0,y=a*(t.role==="wave"&&m>0||t.role==="start"&&m<0?1:0),b=O(.03,.78,y);Mo.set(.179*m*s.size,.202+.042*b,.006+.027*l*Number(f)).applyMatrix4(Oe);const w=s.belt&&m===1&&!p&&!f,k=.026*jt(r*1.12+t.seed);if(x)f?ie.set(m*.091,-.07,.004).applyMatrix4(e.bones[15].matrixWorld):ie.set(.073,-.098,-.041).applyMatrix4(e.bones[15].matrixWorld);else{const _=jt(r*5.96+t.step*11),C=w?.148:.232*s.size+.012*s.stance,S=w?-.094:-.327+k*.37,z=w?.149:.114+k;ie.set(m*et(C,.418+.102*_,b),et(S,.696+.018*Ht(r*6.23),b),et(z,.153+.057*Ht(r*5.89),b)).applyMatrix4(Oe)}ea.set(m*(.154+.042*Ht(i*it)),.095+.185*v,.258+.255*v).applyMatrix4(Oe),x||ie.lerp(ea,n),Vt.subVectors(ie,Mo),Vt.length()>.557*c&&ie.copy(Mo).addScaledVector(Vt.normalize(),.557*c);const M=m*(.32+.63*b+.23*n);f?fo.set(d*m*.73+u*.45,-1.21,-u*m*.73+d*.45):fo.set(d*M-u,-.62-b-.282*n,-u*M-d),Si(Mo,ie,.302*c,.264*c,Ls),vs(e,g,Mo,Ls,c,.302,h),vs(e,g+1,Ls,ie,c,.264,h),x?ho(e,g+2,ie,f?-2.74:-2.1,h+m*.24,-m*.13,c):(Qn.copy(e.bones[g+1].matrixWorld),xs(e,g+2,Qn,ie))}}function Ql(e,t,o,s,n,i,a,r,h){const c=i.x-o.x,l=i.z-o.z,f=Math.hypot(c,l),p=t.step*it,d=O(.16,3.8,o.speed),u=(t.step+o.walked/2.5)%1,m=1-O(24,78,f),g=jt(a*.76+p),v=o.look??Ol(o.yaw,un(c,l)),x=o.yaw+nt(v,-.64,.64)*m*(1-d),y=s.length,b=(.018*g+.014*Ht(p))*(1-d)-.021*d*Ht(u*it),w=d*(.055+.036*jt(2*u*it-.25)),M=(h?r(o.x,o.z):o.y)+y*(.929-w+.005*jt(1.7*a+p));ta.set(o.x+Ht(x)*b,M,o.z-jt(x)*b);const _=x-.135*d*jt(u*it);ho(e,0,ta,.063*d,_,-.024*g,y);const C=x+.168*d*jt(u*it)+.039*g,S=.035+.018*g+.276*d;Jn.set(0,.286,0).applyMatrix4(e.bones[0].matrixWorld),ho(e,1,Jn,S,C,.02*Ht(p)-.055*d*jt(it*u),y),Oe.copy(e.bones[1].matrixWorld);const z=x+nt(v+o.yaw-x,-1.08,1.08)*m*(1-.83*d)+.047*g,P=nt(un(M+y*.7-i.y-.81,f),-.31,.5),D=O(3.2,9,f)*(1-O(45,76,f))*(1-d)*(1-O(.94,1.43,El(v)));ms.subVectors(gs[2],gs[1]).applyMatrix4(Oe),ho(e,2,ms,.024+P*m+.026*jt(a*2.32+p)+.082*d,z,.033*g,y),pn.copy(e.bones[2].matrixWorld);const A=(1-d)*(1-O(12,48,f))*O(-.54,.26,jt(a*1.35+p)+.54);Kl(e,o,y,s,d,u,x,n.nodes[o.node],r,h),Zl(e,t,o,s,d,u,A,a,x,y,D)}let Rs;async function Jl(){return Rs||(Rs=new Uint8Array(await He("/people/profiles.bin","Missing spectator profiles"))),Rs}function t1(e,t){const o=Ie(64,64,i=>{const a=i.createRadialGradient(32,32,1,32,32,32);a.addColorStop(0,"rgba(9,7,5,.79)"),a.addColorStop(.36,"rgba(10,9,7,.42)"),a.addColorStop(1,"rgba(13,10,7,0)"),i.fillStyle=a,i.fillRect(0,0,64,64)},!1),s=new ne({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),n=new Kt(new Lt(1,1).rotateX(-Math.PI*.5),s,t*3);return n.frustumCulled=!1,n.instanceMatrix.setUsage(Zt),e.group.add(n),n}function e1(e,t){const o=e.course.crowd,s=e.course.ground;if(!o.people.length)return;const n=new po(e.loader).load("/people/terrace.webp");n.colorSpace=Qt,n.anisotropy=4;const i=new Mt({map:n,side:at,roughness:.846,vertexColors:!0});i.onBeforeCompile=u=>ft(u,e,.85),i.customProgramCacheKey=()=>"rally spectators";const a=new Map,r=ur(o),h=t1(e,o.people.length),c=o.people.map(u=>{const m=u.role==="wave"?"watch":u.role,g=m==="watch"?u.id%14:m==="camera"?u.group%6:u.id%3,v=m+g;if(!a.has(v)){const M=Fl(u.seed,m,e.forest||e.alpine);a.set(v,{style:M,levels:[0,1,2].map(_=>Nl(M,t,_))})}const{style:x,levels:y}=a.get(v),b={...x,stance:u.step,length:x.length*(.969+.062*(u.pace-4.29)/1.44)},w=new pr(y[0],i),k=Xl();return w.bindMode=mr,w.bind(k,new Ct),w.name="Roadside "+u.role,w.boundingSphere=new zn(new K,1.44),w.matrixAutoUpdate=!1,w.castShadow=w.receiveShadow=!0,w.layers.enable(Vo),w.visible=!1,e.group.add(w),{p:u,mesh:w,rig:k,kit:b,levels:y}}),l=new K(0,1,0),f=new K,p=new _e;function d(u,m,g,v,x){p.quaternion.setFromUnitVectors(l,f),p.rotateY(x),p.position.set(u,s(u,m)+.024,m),p.scale.set(g,1,v),p.updateMatrix(),h.setMatrixAt(h.count++,p.matrix)}e.moveCrowd=(u,m,g,v)=>{const x=g.audience||r,y=g.rainClock??g.time??0,{distance:b}=Sn(v),w=b==="low"||b==="minimum",k=w?98:b==="medium"?136:172,M=u.position,_=m.position;h.count=0;for(const{p:C,mesh:S,kit:z,rig:P,levels:D}of c){const A=x[C.id];S.boundingSphere.center.set(A.x,A.y+.91,A.z);const F=S.boundingSphere.center.distanceToSquared(M);if(S.visible=F<k*k&&(A.x-_.x)**2+(A.z-_.z)**2>(gr-.26)**2,!S.visible)continue;const j=o.groups[C.group],R=j.nodes[A.node],T=F<576,L=T&&!w?2:F<2916?1:0;if(S.geometry=D[L],Ql(P,C,A,z,j,_,y,s,T),!(F>3969)&&(f.set(-R.sx,1,-R.sz).normalize(),d(A.x,A.z,1.08,.81,A.yaw),T))for(const U of[8,14]){const B=P.bones[U].matrixWorld.elements,I=B[12],q=B[14];B[13]-s(I,q)<.164&&d(I+B[8]*.047,q+B[10]*.047,.31,.565,A.yaw)}}h.visible=h.count>0,h.visible&&(h.instanceMatrix.needsUpdate=!0)},e.disposeCrowd=u=>{for(const{rig:m}of c)m.dispose();for(const{levels:m}of a.values())for(const g of m)g&&u.add(g)}}function sa(e=!1){const t=[],o=[],s=[],n=[];function i(r,h,c,l,f=-2,p=0){const d=Z(l);t.push(r,h,c),o.push(d.r,d.g,d.b),s.push(f,p)}if(e)for(let r=0;r<2;r++){const h=t.length/3;for(const c of[-1,1])i(.129*c*r,.02,.129*c*(1-r),4344085),i(.19*c*r,.773,.19*c*(1-r),7897906);n.push(h,h+1,h+3,h+3,h+2,h)}else{for(let h=0;h<3;h++){const c=it*h/3,l=t.length/3;i(.014*Math.cos(c),-.05,.014*Math.sin(c),5589034),i(.008*Math.cos(c),.84,.008*Math.sin(c),9209909);const f=(l+2)%6;n.push(l,l+1,f,f,l+1,f+1)}for(let h=0;h<8;h++){const c=.163+h*.089,l=2.38*h,f=Math.sin(l),p=Math.cos(l),d=.32-.097*Math.abs(h-3.63)*.35,u=t.length/3,m=h<3?6447400:h<6?5530922:7897906;i(.033*f-.119*p,c+.021,.033*p+.119*f,4344085,-5,-1),i(.033*f+.119*p,c+.021,.033*p-.119*f,5329692,-3,-1),i(.56*d*f-.136*p,c+.031,.56*d*p+.136*f,m,-5,0),i(.56*d*f+.136*p,c+.035,.56*d*p-.136*f,m,-3,0),i(d*f,c-.077,d*p,9209646,-4,1),i(.49*d*f,c+.094,.49*d*p,8223021,-4,0),i(0,c,0,5067811,-4,-1),n.push(u+6,u,u+5,u+5,u,u+2,u+5,u+2,u+4,u+6,u+5,u+1,u+1,u+5,u+3,u+3,u+5,u+4)}for(const[h,c,l]of[[-.012,.811,0],[.012,.811,0],[-.016,.874,.04],[.016,.874,.04],[-.023,.88,.107],[.023,.88,.107]])i(h,c,l,8483884);const r=t.length/3-6;n.push(r,r+1,r+2,r+2,r+1,r+3,r+2,r+3,r+4,r+4,r+3,r+5)}const a=t.length/3;for(const r of[-1,1])for(const h of[-1,1])i(.178*h,.87+.097*r,.11+.057*r,16763668,h,r);return n.push(a,a+1,a+2,a+2,a+1,a+3),ht(t,n,o,s)}function o1(e){const t=new vt({vertexColors:!0,side:at});return t.onBeforeCompile=o=>{ft(o,e),Rt(o,e,.57),o.uniforms.cropClock=e.lampUniforms.rainClock,o.vertexShader=`uniform float cropClock; varying vec2 blossom; varying float late;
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
      `)},t}const _i=[[881,1085,-1,36],[1124,1326,1,29],[1459,1644,-1,49],[2368,2477,1,27]],s1=`
  float radius=sqrt(stemCover);
  if(blossom.x> -1.5){
    transformed.y=.87+(transformed.y-.87)*radius;
  }
  transformed.xz*=radius;
  transformed.y*=.87+.13*stemCover;
`;function n1(e,t){return _i.some(([o,s,n,i])=>e>o&&e<s&&t*n>5.63&&t*n<i+2)}function a1(e){const t=st(555419),o=Io(e,sa(),o1(e),165,32,{cast:!0,taper:s1}),s=e.sunflowers={count:0,clearance:1/0};for(const[n,i,a,r]of _i)for(let h=0;h<r/.7;h++){const c=(6.15+h*.7)*a;for(let l=n+t()*.4;l<i;){const f=e.track.sample(l);if(l+=.46/Math.max(.35,1-c*f.curvature),t()<.14)continue;const{x:p,z:d}=Y(f,c+.1*(t()-.5),0,.13*(t()-.5)),u=E(.138*p,.132*d);if(u<.22||h*.7>r-6+2.6*u)continue;const m=e.nearest(p,d);if(m.d<5.96||m.lateral*a<0||Math.abs(m.s-f.s)>15)continue;const g=e.ground(p,d),v=1.135+.62*u+.46*t(),x=.78+.42*t(),y=Z(16774094,.64+.48*t());o.add(p,g-.043,d,0,-.671+(t()-.5)*1.23,0,x,v,x,y)&&(s.count++,s.clearance=Math.min(m.d,s.clearance))}}o.finish(sa(!0))}function i1(){const o=st(751),s=new Uint8Array(512*256*4);for(let i=0;i<435;i++){const a=444*o()+34,r=256*(.18+.65*(o()+o())*.5),h=12+19*o(),c=o()*it,l=(.55+.45*o())*(.6+.58*i/435)*(.5+r/256);for(let f=-Math.ceil(h);f<=h;f++)for(let p=-Math.ceil(h);p<=h;p++){const d=Math.floor(a+p),u=Math.floor(r+f),m=Math.atan2(f,p)+c,g=Math.hypot(p,f)/h,v=Math.cos(5*m),x=.755+.14*v+.063*Math.cos(2*m)+.034*Math.cos(28*m);if(g>x)continue;const y=v>.976&&g<x*.92,b=l*(.6+.32*g+(y?.34:0)+.17*o()+.15*v),w=(u*512+d)*4;s[w]=Math.min(255,158*b),s[w+1]=Math.min(255,182*b),s[w+2]=Math.min(255,66*b),s[w+3]=255}}const n=new ue(s,512,256);return n.colorSpace=Qt,n.generateMipmaps=!0,n.minFilter=Se,n.magFilter=Nt,n.needsUpdate=!0,n}function na(e,t,o,s,n,i,a,r){const h=e.pos.length,c=h/3;for(const[l,f]of[[-1,0],[1,0],[-1,1],[1,1]]){const p=o.clone().addScaledVector(s,n*.5*l);p.y+=f*i,p.x-=s.z*a*f,p.z+=s.x*a*f,e.pos.push(p.x,p.y,p.z);const d=f?1.62:.77;e.col.push(d*r.r,d*r.g,d*r.b),e.uv.push((l+1)*.5,f)}e.idx.push(c,c+1,c+2,c+2,c+1,c+3),Ue(e,t,h,e.pos.length)}const Ne=(e,t)=>e.clone().setY(e.y+t);function r1(e,t,o,s){const{p:n,side:i,width:a,rows:r,begin:h,pitch:c,sections:l}=o,f=e.details,p={pos:[],idx:[],col:[],uv:[]},d=n.heading,u=new K(Math.cos(d)*i,0,Math.sin(d)*i),m=new K(-u.z,0,u.x);for(let v=0;v<r;v++){const x=v*c-a*.5;let y=null;const b=h+1.24*s(),w=v%7===5;for(let k=0;k<=l;k++){const M=Y(n,(b+4.3*k)*i,0,x);if(M.y=e.ground(M.x,M.z),y){const _=e.course.panel(y,M,1.51,25+8*s(),783);e.vines.pieces.push(_),f.active=_;const C=(S,z)=>{const P=Ne(S,1.61+.28*s()).addScaledVector(m,.13*s()-.065);f.beam(Ne(S,-.18),P,z,z,Z(12032886,.63+.44*s()))};C(y,k===1?.108:.079),k===l&&C(M,.108);for(const S of[.72,1.3])f.beam(Ne(y,S),Ne(M,S),.017,.017,6574656);for(let S=0;S<4;S++){if(s()<(w?.19:.035))continue;const z=y.clone().lerp(M,(S+.44+s()*.26)*.25),P=Ne(z,.75).addScaledVector(m,.37*s()-.19);f.beam(Ne(z,-.011),P,.055,.051,4730908);const D=E(z.x*.114,z.z*.089),A=Z(D<.29?13952683:D<.56?16777192:16769944,.87+.68*s()),F=(w?1.21:1.55)*(.79+.44*s()),j=Ne(P,-.491);for(const R of[-1,1])na(p,_,j.clone().addScaledVector(m,R*.264),u,1.68,F,R*(.17+.28*s()),A);na(p,_,j,m,1.53,F*.96,.26*(s()-.5),A)}f.active=null}y=M}}const g=new ot(ht(p.pos,p.idx,p.col,p.uv),t);g.name="Vineyard • "+n.s,g.castShadow=g.receiveShadow=g.userData.obstacle=!0,g.layers.enable(ut),Be(g,p),e.put(g,397,!1,92)}function c1(e){const t=st(18342),o=new vt({vertexColors:!0,map:i1(),alphaTest:.32,side:at});o.onBeforeCompile=n=>{ft(n,e),Rt(n,e,.57)},o.customProgramCacheKey=()=>"vineyard";const s=[[1910,1,39,13,9],[2096,-1,35,8.6,8],[2104,1,32,8.1,10]].map(([n,i,a,r,h])=>{const c=e.track.sample(n),l=2.69;return{p:c,side:i,rows:a,pitch:l,width:l*(a-1),begin:r,sections:h,u:Math.cos(c.heading),v:Math.sin(c.heading)}});e.vines={pieces:[],inside(n,i,a=0){return s.some(({p:r,side:h,width:c,begin:l,sections:f,u:p,v:d})=>{const u=n-r.x,m=i-r.z;if(Math.abs(u*d-m*p)>c*.5+a+.64)return!1;const g=h*(u*p+m*d);return g>=l-a&&g<=l+f*4.3+.66+a})}};for(const n of s)r1(e,o,n,t)}function l1(e){const t=new Pt({fog:!0,uniforms:{...xr.clone(vr.fog),ripples:{value:Ze(e)},windTime:e.lampUniforms?.rainClock||{value:0},sunRay:{value:new K(...No(e.track)).normalize()}},vertexShader:`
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
      }`}),o=new Lt(8600,8700).rotateX(-Math.PI/2).translate(0,e.waterLevel,-1675);o.computeBoundingSphere();const s=new ot(o,t);s.layers.enable(ut),s.name="Laguna Razim",e.put(s,4700,!0)}function se(e,t,o=310){const s=[],n=[],i=[],a=[],r=[],h=st(o),c=(m,g,v)=>Y(e.track.sample(m),g,v),l=(m,g,v,x)=>{const y=s.length/3;return s.push(m.x,m.y,m.z),i.push(g,v),a.push(x.r,x.g,x.b),y};function f(m,g,v,x,y=1,b=3.6,w=16777215){const k=[m,g,v,x].map(j=>j.isVector3?j:c(...j)),[M,_,C,S]=k,z=h(),P=h(),D=(M.distanceTo(_)+S.distanceTo(C))*.5/b,A=(M.distanceTo(S)+_.distanceTo(C))*.5/b,F=s.length/3;for(const[j,R]of k.entries()){const T=typeof y=="number"?y:y[j];l(R,z+(j===1||j===2?D:0),P+(j>1?A:0),Z(w,T))}n.push(F,F+1,F+2,F,F+2,F+3)}function p(m,g,v=1,x=3.6,y=16777215,b){const w=s.length;f(...m,v,x,y),f(...g.slice().reverse(),v,x,y);for(let k=0;k<4;k++){const M=(k+1)%4;f(m[M],m[k],g[k],g[M],v,x,y)}b&&Ue({parts:r},b,w,s.length)}function d(m,g,v,x,y,b,w,k,M,_){const C=S=>[[S,v,y],[S,x,y],[S,x,b],[S,v,b]];p(C(m),C(g),w,k,M,_)}function u(m,g=221,v=!0){if(!s.length)return;const x=new ot(ht(s,n,a,i),m);return r.length&&Be(x,{parts:r}),x.name=t,x.castShadow=x.receiveShadow=x.userData.obstacle=v,x.layers.enable(ut),x.layers.enable(Vo),e.put(x,g,!1,165),x}return{P:c,vertex:l,quad:f,block:p,slab:d,ix:n,finish:u}}const f1={concrete_layers:"/ground/concrete_layers_diff.webp",old_stone_wall:"/ground/old_stone_wall_diff.webp",marble_cliff_06:"/ground/marble_cliff_06_diff.webp"};function go(e,t="concrete_layers"){const o=new Mt({side:at,roughness:.88,vertexColors:!0,map:e.texture(f1[t]),normalMap:e.texture("/ground/concrete_layers_nor_gl.webp",!0),normalScale:new mt(.65,.65)});return o.onBeforeCompile=s=>{ft(s,e,1.3),Rt(s,e,.61)},o}function h1(e){const[t,o]=e.track.bridge,s=.5*(t+o),{track:n,details:i}=e,a=n.width*.5+1.19,r=st(7429),h=se(e,"Bicaz • river arch"),c=se(e,"Bicaz • bridge parapets"),l=go(e),f=go(e,"old_stone_wall"),p=a+.427;ti(e,p,a-.875,.147,.45);const d=(m,g,v=0)=>[s-.758*m+(6.96+v)*Math.sin(g),m,-2.81+(2.19+v)*Math.cos(g)],u=(m,g,v)=>[d(m,g,.01),d(m,v,.01),d(m,v,.378),d(m,g,.378)];for(let m=0;m<31;m++){const g=Math.PI*(m/31-.5),v=Math.PI*((m+1)/31-.5);h.quad(d(-p,g),d(p,g),d(p,v),d(-p,v),.21,3.54);for(const x of[-1,1]){const y=x*p,b=d(y,g),w=d(y,v);h.quad(b,w,[w[0],y,-.11],[b[0],y,-.11],[.49,.49,.78,.78],3.16,14605256);const k=M=>u(y+x*M,g+.002,v-.002);c.block(k(.037),k(-.21),.89+.43*r())}}for(const m of[-1,1]){const g=m*p,v=m*a;for(const b of[-1,1]){const[w]=d(g,b*Math.PI/2),k=s+b*12.23;h.quad([w,g,-5.7],[w,g,-.11],[k,g,-.11],[k,g,-5.7],[.24,.71,.67,.26],3.16);const[M]=d(-g,b*Math.PI/2);m===1&&h.quad([w,g,-5.7],[M,-g,-5.7],[M,-g,-2.81],[w,g,-2.81],.43,3.04)}const x=9,y=(o-t+2)/x;for(let b=0;b<=x;b++){const w=t-1+b*y,k=n.sample(w),M=b===0||b===x,_=M?.24:.138,C=M?1.136:1.021,S=v+m*_,z=e.course?.box(Y(k,S,.083),2*_,2*_,C+.017,k.heading,"stone",M?0:189,M?0:19700);z&&!M&&(z.railFace=2),c.slab(w-_,w+_,S-_,S+_,.083,C,1.14+.26*r(),2.13,16777215,z),c.slab(w-_-.03,w+_+.03,S-_-.026,S+_+.026,C,C+.1,.87,2.13,16777215,z),i.active=z;const P=(j,R,T,L,U,B)=>i.box(Y(k,S,R,j),T,L,U,k.heading,B);if(M)for(let j=0;j<5;j++){const R=w+(b?1:-1)*(_+.009),T=.202+j*.146,L=(U,B)=>Y(n.sample(R),S+U*m,B);i.face(L(-.19,T),L(.19,T+.126),L(.19,T+.272),L(-.19,T+.146),j%2?3684145:15790295)}else P(-_-.009,.87,.146,.11,.025,4341302),P(-_-.03,.87,.119,.076,.018,m===1?12794137:14803151);if(i.active=null,b===x)break;c.slab(w,w+y-.009,m*(a-.83),m*(a+.467),-.19,.146,.86+.18*r()),c.slab(w,w+y-.009,m*(a-.875),m*(a-.83),-.09,.147,1.53,2.66,b%2?6973540:16381665);const D=n.sample(w+_),A=n.sample(w+y-(b===x-1?.24:.138)),F=(j,R)=>Y(j,v+m*.14,R);i.active=e.course?.panel(F(D,.407),F(A,.407),.476,67,9150,"steel"),i.active&&(i.active.railFace=3);for(const j of[.46,.824]){const R=F(D,j),T=F(A,j);i.beam(R,T,.096,.083,Z(4740179,.88+.33*r())),P(_+.039,j,.17,.147,.072,5128500),P(_+.046,j,.317,.055,.039,3683888)}i.active=null}}c.slab(t-.93,o+.93,-p,p,-.22,-.063,.61),h.finish(f,253),c.finish(l,274);for(const[m,g,v]of d1){const x=se(e,"Bicaz • wall "+m,m),y=se(e,"Bicaz • coping "+m,m+1),b=Math.ceil((g-m)/1.56),w=v*(n.width/2+.92);for(let k=0;k<b;k++){const M=et(m,g,k/b),_=et(m,g,(k+1)/b)-.022,C=n.sample(.5*(M+_)),S=k===0||k===b-1,z=.64+.24*r(),P=(S?.278:.414)+.05*r(),D=e.course?.box(Y(C,w,-.084),.466,_-M,P+.187,C.heading,"stone",396,14600);x.slab(M,_,w-.222,w+.222,-.221,P,z,2.42,14604747,D),y.slab(M-.007,_+.007,w-.246,w+.246,P,P+.084,1.37*z,1.89,14933703,D),(k%5===1||S)&&P>.29&&(i.active=D,i.box(Y(C,w-v*.228,P-.078),.038,.106,.166,C.heading,3749419),i.box(Y(C,w-v*.25,P-.078),.015,.071,.133,C.heading,v>0?12074017:15131081),i.active=null)}x.finish(f,231),y.finish(l,231)}}const d1=[[1182,1253,1],[1282,1337,1],[1354,1439,1],[1447,1506,1],[1523,1627,1],[1657,1741,1],[1776,1836,1],[1840,1898,1],[2021,2103,-1],[2114,2171,-1],[2194,2296,-1],[2331,2363,-1],[2370,2474,-1],[2516,2620,-1],[2633,2686,-1],[2736,2782,-1],[2794,2847,-1]];function Ci(e){const t=new Mt({vertexColors:!0,side:at,roughness:.89,metalness:0,map:e.texture("/ground/marble_cliff_06_diff.webp"),normalMap:e.texture("/ground/marble_cliff_06_nor_gl.webp",!0),normalScale:new mt(.94,.94)}),o={cracks:{value:e.texture("/ground/marble_cliff_01_diff.webp")},seams:{value:e.texture("/ground/marble_cliff_01_nor_gl.webp",!0)},lichen:{value:e.texture("/ground/mossy_rock_diff.webp")},stonePatch:{value:Ze(e)}};return t.onBeforeCompile=s=>{ft(s,e,1.2),Rt(s,e,.57),Object.assign(s.uniforms,o),s.fragmentShader=`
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
      `)},t}const Bs=e=>1-2*Math.abs(.5-e),Yo=[-3.68,-1.62,-.52,.07,.63,1.08,1.94,2.76,3.54,4.14,4.83,5.96,7.44,9.1,10.8,13.55,16.3,18.64,21.4,25.9,30.1,35.9,41.9,47.8,54,62,70,78,87,97,111,126,150];function u1(e){const t=Ci(e),o=e.track,s=st(2474),n=e.ledges=[],i=e.rockFeet=[];for(const a of br){const[r,h,c,l,f,p]=a,d=Math.ceil((h-r)/(l<9?.77:1.43)),u=Yo.findIndex(S=>S>=f*1.245),m=u+4,g=[],v=[],x=[],y=[],b=[],w=.74+.48*s(),k=10*s(),M=10*s(),_=c<0;for(let S=0;S<=d;S++){const z=et(r,h,S/d),P=o.sample(z),D=yr(z,a),A=wr(z,a),F=v.length/3,j=Math.sin(.039*z)*.14+c*.173,R=.82+.48*E(.061*z,.87),T=1.77*E(.097*z,-9.6)-.74,L=e.ground(P.x+c*D*Math.cos(P.heading),P.z+c*D*Math.sin(P.heading)),U=nt(L-P.y,-6,9),B=O(2,11,A);let I=null;for(let q=0;q<m;q++){const $=q>u,N=Math.min(1,Math.max(0,Yo[Math.min(q,u)]/Yo[u])),V=q<4?Yo[q]:A*N,G=U+V,H=z+.247*G*c,W=Bs(E(H*.092,G*.041+M)),X=Bs(E(H*.267,G*.086+M)),J=G+.18*z+.51*W,tt=Bs(E(z*.038,J*.299)),Q=E(.0395*z,.083*G),lt=E(.66*G,.68*z)-.5,ct=O(.52,.92,tt)*.94+.23*X,St=nt((G+3)*.07);let pt=D+(.43*ct+.46*X-.27)*R+lt*.17+.31*(Q-.5);pt+=p*Math.max(0,V-4.1)*(.51+1.07*Q),pt+=St*B*(W*2.35+X*1.35+.75*tt-2.27)*nt(V*.14,.12,3.7),pt-=O(2.42,5.33,V)*(1-O(5.52,10,V))*T,pt=Math.max(V>3.6?3.4:4.39,pt);const _t=Math.abs(P.curvature);_t>.017&&c*P.curvature>0&&(pt=Math.min(pt,Math.max(D+.2,.88/_t)));let kt=G+Math.min(1,Math.max(0,V*.24))*(.45*(tt-.5)+.39*lt+1.58*(W-.5));if($){const bt=q-u;pt=I.offset+[0,1.86,5.6,8.2][bt],kt=I.rise-(bt===3?A+12:bt*.89)}const wt=$?I.drift:nt(V*.091,.22,1)*(.75*(X-.5)+.15*lt),gt=Y(P,c*pt,0,wt);if(gt.y=P.y+kt,q===u&&(I={offset:pt,rise:kt,drift:wt}),q===5&&(g[S]=gt,S%5===0&&i.push({x:gt.x,z:gt.z,top:A})),$&&q===u+1&&A>12&&s()<.35){const bt=e.nearest(gt.x,gt.z);bt.d>8&&gt.y>bt.y+6&&n.push({x:gt.x,z:gt.z,y:gt.y-1.6,h:3.3+s()*8.6})}v.push(gt.x,gt.y,gt.z);const te=nt(O(-.3,4.5,V)*.47+.53),Bt=(.75+.42*W-.21*ct+.28*Q)*w*te,pe=E(z*.094,G*.04)*.22;if(b.push(Bt*(.88+pe),Bt*.989,Bt*(1.09-pe)),x.push(k+(.123*z+j*kt*.095),M+(.123*gt.y-.032*z+.11*W)),S&&q){const bt=F+q,Ut=bt-m;_?y.push(Ut-1,bt-1,bt,Ut-1,bt,Ut):y.push(Ut-1,bt,bt-1,Ut-1,Ut,bt)}}}for(const S of[0,d]){const z=v.length/3,P=o.sample(S===0?r:h);for(let A=0;A<m;A++){const F=3*(S*m+A),j=v[F],R=v[F+1],T=v[F+2],L=(j-P.x)*Math.cos(P.heading)+(T-P.z)*Math.sin(P.heading);v.push(j,R,T),x.push(k+L*.123,M+R*.123),b.push(b[F],b[F+1],b[F+2])}const D=z+m-1;for(let A=1;A<m-1;A++)S===0===_?y.push(D,z+A-1,z+A):y.push(D,z+A,z+A-1)}const C=new ot(ht(v,y,b,x),t);if(C.name="Hășmaș • limestone "+r,C.castShadow=C.receiveShadow=C.userData.rockShadow=C.userData.obstacle=!0,C.layers.enable(ut),C.layers.enable(Vo),e.put(C,812,!1,290),e.course)for(let S=2;S<=d+1;S+=2){const z=g[S-2],P=g[Math.min(d,S)],D=P.clone().sub(z),A=z.clone().lerp(P,.5);A.y=Math.min(z.y,P.y)-4.5,e.course.box(A,.65+Math.hypot(D.x,D.z),.43,Math.max(8,f*.84),Math.atan2(D.z,D.x),"rock")}}}const ce=4.05,Ge=1.81,p1=3.59,rs=(e,t=0)=>[(ce+t)*Math.sin(e),Ge+(p1+t)*Math.cos(e)];function m1(e){const[t,o]=e.track.gallery,s=e.track.sample(t),n=e.track.sample(o),i=new Ct().makeRotationY(-s.heading);i.setPosition(s.x,s.y,s.z).invert();const a=go(e,"marble_cliff_06");return a.normalMap=e.texture("/ground/marble_cliff_06_nor_gl.webp",!0),a.normalScale.set(.9,.9),a.onBeforeCompile=r=>{ft(r,e,1.43),r.uniforms.bore={value:i},r.uniforms.boreGrade={value:new mt(o-t,(n.y-s.y)/(o-t))},r.fragmentShader=`uniform mat4 bore; uniform vec2 boreGrade;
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
        vec3 vLamp=`)},a}function g1(e){const[t,o]=e.track.gallery,s=se(e,"Bicaz • rock vault"),n=Math.ceil((o-t)*1.62),i=[[-ce,-.46],[-ce,.67],[-ce,1.21]];for(let l=0;l<=32;l++)i.push(rs((l/32-.5)*Math.PI));i.push([ce,1.21],[ce,.67],[ce,-.46]);const a=i.length;for(let l=0;l<=n;l++){const f=et(t,o,l/n),p=e.track.sample(f),d=O(.98,3.8,Math.min(f-t,o-f));let u=0;for(let m=0;m<a;m++){const[g,v]=i[m];m&&(u+=Math.hypot(g-i[m-1][0],v-i[m-1][1]));const x=E(f*.69,u*1.37),y=E(f*.4+m*.023,3),b=d*(.034*E(f*.37,m*.41)+.012*x-.022),w=Y(p,g*(1+b),v+Math.max(0,v-Ge)*b),k=s.vertex(w,f*.169,.169*u,Z(13158079,(.88+.34*x-.34*y)*(.48+.52*O(0,1.6,v))));l&&m&&s.ix.push(k-a-1,k-a,k,k-a-1,k,k-1)}}const r=se(e,"Bicaz • drainage"),h=e.details;for(const l of[-1,1])for(let f=0;f<34;f++){const p=t+f*2,d=e.track.sample(p+1),u=.065+.82*(1-O(.2,8,Math.min(p-t+1,o-p-1)));r.slab(p,p+1.984,l*3.86,l*4.29,-.16,.122,u),r.quad([p,l*3.855,0],[p+1.98,l*3.855,0],[p+1.98,l*3.855,.109],[p,l*3.855,.109],u*(f%2?.24:1.75)),e.course?.box(Y(d,l*4.31,-.34),.9,2.025,4.14,d.heading,"rock"),h.beam(Y(d,l*3.82,2.64,-1.02),Y(d,l*3.82,2.64,1.01),.045,.043,2631464),f%3===0&&(h.box(Y(d,l*3.98,.51),.21,.195,.055,d.heading,1315608),h.box(Y(d,l*3.955,.51,-.034),.103,.14,.015,d.heading,l>0?14896919:14803151))}const c=se(e,"Bicaz • amber glass");for(let l=0;l<6;l++){const f=(l%2?-1:1)*3.68,p=et(t,o,(l+.5)/6),d=e.track.sample(p);h.box(Y(d,f,3.14),.44,.17,.97,d.heading,2499879),h.box(Y(d,f*1.04,2.89),.061,.47,.064,d.heading,4078130),c.slab(p-.365,p+.365,f-.164,f+.164,2.986,3.07,1,1,16755796);for(let u=-2;u<=2;u++)h.box(Y(d,f,2.982,u*.156),.35,.016,.018,d.heading,4143405)}c.finish(new ne({vertexColors:!0,color:new xt(4,4,4)}),165,!1),s.finish(m1(e),195),r.finish(go(e),158)}function aa(e,t,o,s,n){const i=st(847+Math.round(t)),a=(r,h,c)=>[t+o*c,...rs(r,h)];for(let r=0;r<31;r++){const h=(r/31-.5)*Math.PI,c=((r+1)/31-.5)*Math.PI;s.quad(a(h,0,0),a(c,0,0),[t,rs(c,1.22)[0],7.04],[t,rs(h,1.22)[0],7.04],[.67,.67,.91,.91],2.92);const l=r===15,f=l?-.216:-.15-.032*i(),p=d=>[a(h+.002,0,d),a(c-.002,0,d),a(c-.002,l?.669:.53,d),a(h+.002,l?.669:.53,d)];n.block(p(f),p(.22),1.12+.51*i(),2.85,16183260)}n.slab(t-o*.237,t+o*.21,-5.7,5.7,6.83,7.17,1.34),n.slab(t-o*.294,t+o*.23,-5.8,5.8,7.17,7.292,.94);for(const r of[-1,1]){const h=r*ce;s.quad([t,h,-.49],[t,r*5.27,-.49],[t,r*5.27,Ge],[t,h,Ge],[.39,.53,.97,.79],3.1),s.quad([t,h,Ge],[t,r*5.27,Ge],[t,r*5.27,7.04],[t,r*5.26,7.04],.74,3.1);const c=t-o*3.37;s.quad([t,r*5.25,-.6],[c,r*8,-.6],[c,r*8,2.7],[t,r*5.25,7.04],[.34,.37,.77,.94],3.5);for(let f=0;f<5;f++){const p=f*.403-.17;n.slab(t-o*.163,t+o*.22,h,r*(ce+.538),p,p+.391,1.11+.53*i())}n.slab(t-o*.201,t+o*.16,h,r*(ce+.621),1.698,Ge,1.72);const l=t-o*.194;for(let f=0;f<6;f++){const p=.14+.218*f;e.details.face(...[[l,r*4.13,p],[l,r*4.48,p+.19],[l,r*4.48,p+.408],[l,r*4.13,p+.218]].map(d=>n.P(...d)),f%2===0?2105373:15920857)}}}function x1(e){const[t,o]=e.track.gallery,s=se(e,"Bicaz • tunnel spur"),n=st(2558),i=42;for(let a=0;a<=76;a++){const r=et(t,o,a/76),h=O(0,12,Math.min(r-t,o-r));for(let c=0;c<=i;c++){const l=et(-21,21,c/i),f=a<20?1:-1,p=a===0||a===76?0:Math.min(1,Math.min(a,76-a)*.32),d=E(.099*r,.093*l),u=6.72+p*(8+9*d)+h*(5.17+12.6*d+4.18*E(.327*r,l*.298)),m=s.P(r+f*(.11-.97*p+1.77*p*E(l*.33,r*.241)),l,u);h>.39&&n()<.131&&e.ledges.push({x:m.x,z:m.z,y:m.y-2.17,h:5.25+n()*9});const g=s.vertex(m,(l+.24*u)*.128,(u*.8+r*.742)*.128,Z(15592417,.63+.55*E(l*.37,r*.089)));a&&c&&s.ix.push(g-i-2,g-i-1,g,g-i-2,g,g-1)}}s.finish(Ci(e),518).userData.rockShadow=!0}function v1(e,t){const o=se(e,"Bicaz • distance markers"),s=st(7677),n=-e.track.width/2-.952;for(let i=0;i<14;i++){const a=238+i*6.28,r=e.track.sample(a),h=e.course?.box(Y(r,n),.38,.36,.78,r.heading,"stone",132,4650),c=(f,p)=>[[a-p,n-p,f],[a+p,n-p,f],[a+p,n+p,f],[a-p,n+p,f]],l=1.19+s()*.52;o.block(c(-.24,.232),c(.715,.168),l,1.7,16248537,h),o.block(c(.715,.169),c(.779,.128),l*.93,1.7,16775132,h)}o.finish(t,236)}function b1(e){const[t,o]=e.track.gallery,s=se(e,"Bicaz • portal walls"),n=se(e,"Bicaz • arch stones"),i=go(e);g1(e),aa(e,t,1,s,n),aa(e,o,-1,s,n),x1(e),s.finish(go(e,"old_stone_wall"),351),n.finish(i,328),v1(e,i)}const Et="#f2ecd8",Ee="#1b1b1b",Ce="#aa201b",Xo="#123658",y1="#e6ac2a",ia=["#184889","#f3be2b","#bf2b20"],Pi={start:[0,0,2048,236],finish:[0,236,2048,236],dacia:[0,472,1024,236],route:[1024,472,1024,236],flag:[0,708,475,316],stop:[475,708,316,316],go:[791,708,316,316],warning:[1107,708,316,316],ribbon:[1423,708,625,72],club:[1423,780,625,244]};function w1(e){return globalThis.document?.createElement?Ie(2048,1024,t=>{const o=(d,u,m,g,v)=>{t.fillStyle=v,t.fillRect(d,u,m,g)},s=st(13401);function n(d,u,m,g,v,x=Ee,y='bold 144px "Barlow Condensed", Arial'){t.save(),t.font=y;const b=t.measureText(d);t.textBaseline="alphabetic",t.translate(u,m),t.scale(g/b.width,v/(b.actualBoundingBoxAscent||113)),t.fillStyle=x,t.fillText(d,0,0),t.restore()}function i(d,u,m,g,v,x){for(let y=0;y<x;y++)for(let b=0;b<v;b++)(b+y)%2===0&&o(d+m*b/v,u+g*y/x,m/v+.6,g/x+.6,Ee)}function a(d,u,m){const[g,v,x,y]=Pi[d];t.save(),t.translate(g,v),t.beginPath(),t.rect(0,0,x,y),t.clip(),o(0,0,x,y,u),m(x,y),t.strokeStyle="#2d210f69",t.lineWidth=2,t.strokeRect(4,4,x-8,y-8),t.strokeStyle="#ffffff86",t.strokeRect(7,7,x-14,y-14),t.strokeStyle="#432e1b70",t.lineWidth=1.6,t.setLineDash([6,3]),t.strokeRect(12,12,x-24,y-24),t.restore()}const r='400 134px "Archivo Black", Arial',h=!!e.andes,c=h?"BOGOTÁ":"DACIA",l=h?"RALLY":"RALIUL",f=e.id.startsWith("rally-")?"FRAILEJONES":h?"CIRCUNVALAR":"CARPAȚILOR",p=(e.sign||e.name).toLocaleUpperCase("ro-RO");for(const d of[!1,!0])a(d?"finish":"start",Et,(u,m)=>{o(18,18,462,m-36,Xo),n(c,46,155,405,85,Et,r),ia.forEach((g,v)=>o(29+v*146,m-38,147,10,g));for(const g of[515,1443])i(g,28,90,180,2,4);n(h?d?"META":"SALIDA":d?"SOSIRE":"START",686,190,676,147,Ee,r),o(u-480,23,448,11,Ce),n(l,u-460,101,395,56,Ce,r),n(f,u-468,180,415,63,Ee),o(u-480,205,448,9,Ce);for(const g of[19,u-19])for(const v of[20,m-20])t.fillStyle="#95663e",t.beginPath(),t.arc(g,v,8,0,Math.PI*2),t.fill(),t.fillStyle="#31231a",t.beginPath(),t.arc(g,v,5,0,Math.PI*2),t.fill()});a("dacia",Xo,()=>{n(c,164,165,696,113,Et,r),o(39,194,949,12,Et),o(39,24,949,11,Et)}),a("route",Et,()=>{o(21,22,989,12,Ce),n(l,68,128,255,68,Ce,r),n(f,363,128,591,67,Xo,r),o(68,164,894,6,Ce),o(68,184,898,10,Xo)}),a("club",Et,()=>{o(14,15,597,211,Ce),n("P.S. "+e.number,160,84,301,52,Et,r),n(p,33,185,550,78,Et)}),h?a("flag",Et,(d,u)=>{o(0,0,d,u*.5+1,"#fcd116"),o(0,u*.5,d,u*.25+1,"#003893"),o(0,u*.75,d,u*.25+1,"#ce1126")}):a("flag",Et,(d,u)=>ia.forEach((m,g)=>o(Math.floor(g*d/3),0,d/3+1,u,m)));for(const d of["stop","go","warning"])a(d,Et,()=>{t.beginPath(),t.arc(158,158,135,0,2*Math.PI),t.fillStyle=d==="warning"?y1:"#ce311e",t.fill(),t.strokeStyle=Ee,t.lineWidth=6,t.stroke(),t.translate(88,78),t.rotate(-.08),o(0,-5,9,174,Ee),d==="go"?o(5,0,135,89,Ee):(o(5,0,135,90,"#fff6de"),i(5,0,135,90,6,4),t.strokeRect(5,0,135,90))});a("ribbon",Et,(d,u)=>{t.transform(1,0,-.52,1,18,0);for(let m=0;m<4;m++)o(d*m/4,0,d/8,u,Ce)});for(let d=0;d<20690;d++){const u=s()<.52;t.globalAlpha=s()**2*.23,o(s()*2048,s()*1024,1+s()**5*17,.6+s()*2.5,u?Et:"#543e2a")}t.globalAlpha=1},!1):null}function M1(e){const t=e.texture("/ground/canvas.webp",!0),o=new Mt({map:w1(e.track),roughness:.89,side:at,vertexColors:!0});return o.onBeforeCompile=s=>{ft(s,e,1.22),s.uniforms.weave={value:t},s.vertexShader=`attribute vec2 reverseInk;varying vec2 verso;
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
      `)},o}class k1{constructor(t,o,s){this.w=t,this.material=o,this.pos=[],this.uv=[],this.idx=[],this.col=[],this.back=[],this.panels=[],this.seed=s}put(t,o,s,n,{cols:i=18,rows:a=4,sag:r=0,luff:h=0,fly:c=!1,motion:l=0,plain:f=!1}={}){const p=this.pos.length/3,d=s.x-o.x,u=s.z-o.z,m=Math.hypot(d,u),g=-u/m,v=d/m,[x,y,b,w]=Pi[t],k=this.seed+(o.x+o.z*.7)*.612,M=t==="flag"?.09:.18,_=l>0,C=[];for(let S=0;S<=i;S++){const z=S/i,P=(x+5+z*(b-10))/2048,D=(x+b-5-z*(b-10))/2048,A=4*z*(1-z),F=c?z*z:A;for(let j=0;j<=a;j++){const R=j/a,T=1-(y+w-4-R*(w-8))/1024,L=4*R*(1-R),U=3.1*z+k,B=.46*Math.sin(z*54+R*1.23+k)+.39*Math.sin(119*z-R*2.83)+.23*Math.sin(199*z-R*1.78),I=h*(.15+.85*L)*B*A,q=(.5+.5*L)*Math.sin(k+z*7)*A*.34*h,$=o.x+z*d+(I+q)*g,N=o.y+(s.y-o.y)*z+R*n-F*r+.007*B*A,V=o.z+z*u+(I+q)*v,G=1-M*(.36+.69*E(z*14,R*2+k))*(1.17-.6*R),H=f?1:1-.23*(1-Math.abs(B))*A,W=G*H;if(this.pos.push($,N,V),this.col.push(W,W*.977,W*.94),this.uv.push(P,T),this.back.push(t==="flag"||t==="ribbon"?P:D,T),_&&C.push({px:$,py:N,pz:V,alpha:U,u:z,v:R,belly:L,ripple:I,span:A,fall:F}),S>0&&j>0){const X=p+S*(a+1)+j;this.idx.push(X-a-2,X-1,X-a-1,X-1,X,X-a-1)}}}_&&this.panels.push({base:p,folds:C,nx:g,nz:v,dx:d,dz:u,fly:c,phase:k,motion:l})}bake(){const t=this.geometry=ht(this.pos,this.idx,this.col,this.uv);t.setAttribute("reverseInk",new yt(this.back,2)),t.attributes.normal.setUsage(Zt),t.attributes.position.setUsage(Zt),t.boundingSphere.radius+=1;const o=new ot(t,this.material);return o.name="Course flags and timing banners",o.castShadow=o.receiveShadow=o.userData.obstacle=!0,o.layers.enable(ut),this.w.put(o,324,!0),this.update(0),this.pos=this.idx=this.uv=this.back=this.col=null,o}update(t){if(this.last===t)return;this.last=t;const o=this.geometry.attributes.position,s=this.w.climate.wind,n=t*(1.7+.61*s),i=Math.sin(.73*t+this.seed)*.24+.17*Math.sin(1.71*t);for(const{base:a,folds:r,nx:h,nz:c,dx:l,dz:f,fly:p,phase:d,motion:u}of this.panels){let m=a;for(const{px:g,py:v,pz:x,alpha:y,u:b,v:w,belly:k,span:M,fall:_}of r){const C=Math.sin(y+b*2.4-n),S=Math.sin(11.13*b-n*2+d+w*.78),z=Math.sin(21*b+d-3.54*n+w*1.91),P=p?b:M,D=p?.96:.44+.36*k+.2*(1-w),A=u*P*D,F=A*((.56+i)*C+.32*S+.106*z+(p?.5:.23)),j=A*(.41*C+.21*S+.087*z),R=p?(1.07-.43*i+.37*S)*.084*_:0;o.setXYZ(m++,g+h*F-l*R,v+j,x+c*F-f*R)}}o.needsUpdate=!0,this.geometry.computeVertexNormals()}}function z1(e){const t=new Mt({map:e.texture("/ground/straw.webp"),roughness:.96,normalMap:e.texture("/ground/straw_nor.webp",!0),vertexColors:!0,side:at});return t.normalScale.setScalar(.91),t.onBeforeCompile=o=>ft(o,e,1.3),t}function S1(e,t,o){const s=[],n=[],i=[],a=[],r={},h={p:[],indices:[],col:[]},c=new Mr(.58,.404,1.04,2,.079),{position:l,uv:f,normal:p}=c.attributes,d=st(9941+Math.round(o));function u(g,v,x=1,y=0){const b=Y(g,v);b.y=e.ground(b.x,b.z)-.038;const w={...g,heading:g.heading+y,bank:0},k=s.length,M=h.p.length,_=e.course?.box(b,.58,1.04,x*.398,w.heading,"bale",22*x,113*x);e.details.active=_;const C=(S,z,P)=>Y(w,S,z,P);for(let S=0;S<x;S++){const z=s.length/3,P=y+(d()-.5)*.084,D=b.x+(d()-.5)*.037,A=b.z+(d()-.5)*.037,F=b.y+.202+S*.394,j=d(),R=d(),T=.81+.32*d(),L=(d()-.5)*.048;Object.assign(w,{heading:g.heading+P,x:D,y:F,z:A});const U=B=>Math.max(0,1-Math.abs(Math.abs(B)-.284)/.073);for(let B=0;B<l.count;B++){const I=l.getX(B),q=l.getY(B),$=l.getZ(B),N=E((I+j)*13+$*4.77,($+R)*6+q*12)-.5,V=U($),G=1+N*.12-.061*V,H=C(I*G,q*G+L*I,-$),W=T*(.96+.21*N+.21*q-.13*V)*(S===0?.81+.91*q:1)*(S<x-1?.89-.4*q:1);s.push(H.x,H.y,H.z);const X=Math.abs(p.getZ(B))>.56;i.push(j+f.getX(B)*(X?.76:1.04),R+.46*f.getY(B)),a.push(W*1.03,W,W*.82),n.push(z+B)}for(const B of[-.284,.284]){const I=T>.91?9663044:5917489;for(const q of[-1,1])e.details.beam(C(q*.279,-.143,B),C(q*.279,.143,B),.012,.013,I),e.details.beam(C(q*.279,.144,B),C(q*.228,.195,B),.013,.014,I),e.details.beam(C(q*.279,-.144,B),C(q*.228,-.195,B),.013,.014,I);e.details.beam(C(-.23,.196,B),C(.23,.196,B),.012,.013,I)}for(let B=0;B<123;B++){const I=d()>.5?1:-1,q=d()<.61,$=q?(d()-.5)*.53:I*.254,N=(d()-.5)*.357,V=q?I*.49:(d()-.5)*.93,G=.054+d()**2*.136,H=C($,N,V),W=C($+.12*(d()-.5),N+.116*(d()-.57),V+I*G),X=h.p.length/3,J=(.48+1.02*d())*T,tt=Z(12817746,J);h.p.push(...H,H.x+.004,H.y+.005,H.z,...W),h.col.push(...tt,...tt,...tt.multiplyScalar(1.11)),h.indices.push(X,X+1,X+2)}}Ue(r,_,k,s.length),Ue(h,_,M,h.p.length),e.details.active=null}function m(){c.dispose();const g=new ot(ht(s,n,a,i),t);Be(g,r),g.name="Bound straw",g.castShadow=g.receiveShadow=!0,g.layers.enable(ut),e.put(g,168);const v=new ot(ht(h.p,h.indices,h.col),new vt({vertexColors:!0,side:at}));Be(v,h),v.receiveShadow=!0,e.put(v,33)}return{stack:u,finish:m}}const _1=(e,t)=>e.edge?Math.max(e.edge(t,-1),e.edge(t,1)):e.width*.5;function C1(e,t,o){const s=_1(e.track,t),n=[],i=[],a=[],r=o?24:1,h=o?2:1,c=s*2/r,l=o?3:84,f=o?c:.134;for(let u=0;u<r;u++)for(let m=0;m<h;m++){const g=(u+m)%2;for(let v=0;v<=l;v++){const x=(u+v/l)*c-s,y=n.length/3;for(let b=0;b<2;b++){const w=t+f*(m+b-h*.5),k=e.andes?kr(x):Bo(x,w,s,e.gravel),M=Y(e.track.sample(w),x,k+.005);n.push(M.x,M.y,M.z);const _=.54+.35*E(x*8,w*16);i.push(...Z(g?1644820:15328979,_))}v&&a.push(y-2,y,y-1,y-1,y,y+1)}}const p=new vt({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});p.onBeforeCompile=u=>ft(u,e,1.3);const d=new ot(ht(n,a,i),p);d.name=o?"Finish line":"Starting line",d.receiveShadow=!0,e.put(d,146)}function P1(e){const{track:t,details:o}=e,s=M1(e),n=z1(e),i=[],a=(h,c,l=0)=>{const f=Y(t.sample(h),c);return f.y=e.ground(f.x,f.z)+l,f},r=(h,c,l=.012)=>e.cables?.run([h,c],l);for(const h of[!1,!0]){let k=function(M,_,C,S=.735,z=1.35){const P=_*((t.edge?.(M,_)??p(_))+1.398);if(d(M,P))return;const D=t.sample(M),A=a(M,P,z),F=new K(Math.cos(D.heading),0,Math.sin(D.heading)),j=new K(Math.sin(D.heading),0,-Math.cos(D.heading));o.beam(a(M,P,-.13),A,.061,.071,5982262);const R=A.clone().addScaledVector(eo,-S*.5).addScaledVector(j,-.047);o.box(R,S+.036,S+.036,.031,D.heading,4537904);const T=R.clone().addScaledVector(eo,-S*.5).addScaledVector(j,-.02);m.put(C,T.clone().addScaledVector(F,-S*.5),T.clone().addScaledVector(F,S*.5),S,{cols:1,rows:1,plain:!0})};const c=h?t.length:9,l=t.sample(c),f=[-1,1].map(M=>t.edge?.(c,M)??t.width*.5),p=M=>f[M<0?0:1],d=(M,_)=>{const C=Y(t.sample(M),_);return!!e.survey?.traffic?.(C.x,C.z)},u=M=>d(c,M*(p(M)+1.236))||d(c,M*(p(M)+.7))?.48:1.236,m=new k1(e,s,c*.015),g=S1(e,n,c);i.push({cloth:m,s:c});const v=(M,_,C=0)=>Y(l,M,_,C),x=M=>p(M)+u(M),y=M=>x(M)-.15,b=4.64,w=1.04;m.put(h?"finish":"start",v(-y(-1),b-w),v(y(1),b-w),w,{cols:91,rows:10,sag:.248,luff:.051,motion:.126});for(const M of[-1,1]){const _=y(M),C=p(M),S=u(M)<1,z=M*x(M),P=M*.035,D=(L,U=0)=>v(z+L*P*.3,L,U);e.course?.post(D(0),.085,4.87,"timber");for(let L=0;L<18;L++){const B=L*.29-.25,I=L<8?L%2?11021601:15261385:L%2?9667185:10194038,q=.153-.0026*L;o.beam(D(B),D(B+.29+.002),q,q,I)}for(const L of[b-w,b]){const U=v(M*_,L);o.box(D(L),.173,.084,.173,l.heading,4471604);for(const B of[-.034,.034])r(D(L,B),U,.021);o.box(D(L-.15),.145,.037,.145,l.heading,3684150)}for(const L of[-1,1]){const U=c+L*2.35,B=z+M*(e.alpine&&M<0?.94:1.524);if(d(U,B))continue;const I=a(U,B,.24);o.beam(a(U,B,-.18),I,.054,.054,8545347),r(D(b-.15,L*.04),I,.015)}const A=e.forest?1.19:1.42,F=e.alpine?1:-1,j=D(b+.19),R=j.clone().add(Y({...l,x:0,y:0,z:0,slope:0},F*A*.901,0,.4*A)),T=D(5.96);o.beam(D(4.77),T,.053,.055,10591112),o.box(T,.078,.091,.077,l.heading,13414252),m.put("flag",j,R,A*.635,{fly:!0,cols:26,rows:9,luff:.132,motion:e.alpine?.34:.27,sag:e.forest?.28:.145}),S||(g.stack(t.sample(c-.67),z,2),g.stack(t.sample(c+.57),z,2,M*.037),g.stack(t.sample(c-1.79),z+M*.07,1,M*.064));for(const L of[-1,1]){const U=L<0,B=h?U?-14.2:3.1:U?-22.1:3.3,I=h?U?3:6:U?6:3,q=3.46,$=M*(C+(e.alpine&&M<0?1.93:2.26));let N;for(let V=0;V<=I;V++){const G=c+B+V*q,H=t.edge?.(G,M)??C,W=$+M*(H-C+.139*Math.sin(V*1.67)+.119*E(G,M));if(t.edge&&(S||d(G,W)||d(G,W+M*.5))){N=null;continue}const X=1.021+.102*E(G,1),J=a(G,W,X);o.beam(a(G,W,-.18),J,.067,.067,8676426);const tt=a(G,W,.953);if(o.box(tt,.077,.064,.071,l.heading,14929323),N){const Q=M>0,lt=Q?tt:N,ct=Q?N:tt;if(U?h?V===1:V===2||V===4:V===1||V===3){const pt=V===1||V===4?"dacia":"route";m.put(pt,lt.clone().addScaledVector(eo,-.747),ct.clone().addScaledVector(eo,-.747),.77,{cols:27,rows:5,sag:.065,luff:.024,motion:.046})}else m.put("ribbon",lt,ct,.069,{cols:17,rows:1,sag:.116,luff:.014,motion:.039})}N=tt}}}if(h)for(const M of[-1,1])k(c-101,M,"warning",.796,1.51),k(c-3.72,M,"stop");else{k(2.42,1,"go",.68,1.25);const M=p(-1),_=a(c-2.85,-M-1.95,.79),C=a(c-2.85,-M-.55,.79);if(_.y=C.y=(_.y+C.y)*.5,!d(c-2.85,-M-1.2)){for(const S of[_,C])o.beam(S.clone().addScaledVector(eo,-1.03),S.clone().addScaledVector(eo,.59),.052,.052,7428157);m.put("club",_,C,.57,{cols:12,rows:3,sag:.016,luff:.014,motion:.024})}}m.bake(),g.finish(),C1(e,h?c:2.21,h)}e.waveFlags=(h,c)=>{for(const l of i){const f=Math.abs(l.s-h);f>170||l.cloth.update(f<48?c:Math.floor(c*15)/15)}}}const eo=new K(0,1,0),A1=new K(0,1,0),D1=new K,mn=new de,j1=new de,Fo=new K,gn=new K,Lo=new K,ro=new K;function ra(e,t,o,s){const n=t.seam+o*t.span,i=e.track.sample(n),a=t.side*(e.track.width*.5+1.24),r=Y(i,a,.66);Fo.set(Math.sin(i.heading),0,-Math.cos(i.heading));const h=gn.set(Math.cos(i.heading),0,Math.sin(i.heading)).multiplyScalar(t.side),c=r.clone().addScaledVector(h,t.span*.83),l=nt(r.y-e.ground(c.x,c.z)-.23,.42,t.span*.92),f=Math.max(0,s-t.at),p=(o>0?1.38:1.55)*(1-Math.exp(-7.3*f)*Math.cos(5.3*f)),d=(Math.asin(l/t.span)+.028)*O(.03,.93,f)+Math.sin(17*f)*.19*Math.exp(-3.2*f),u=new de().setFromAxisAngle(A1,t.side*o*p),m=new de().setFromAxisAngle(Fo,t.side*d);return{base:r,rotation:u.premultiply(m),age:f}}function T1(e,t,o){const{s,t:n,hand:i}=e;let a=0,r,h=1/0;for(const c of t){const{hit:l}=c;if(!(o<l.at))if(l.open){const f=Math.abs(s-l.seam);f<h&&f<l.span-1e-5&&(h=f,r=c)}else{const f=o-l.at;a=Math.max(a,zr(l,s)*(1-Math.exp(-14*f)*Math.cos(23*f)))}}if(!r&&!a)return!1;if(ro.set(0,0,0),Lo.copy(e.centre),Fo.set(Math.sin(n.heading),0,-Math.cos(n.heading)),gn.set(Math.cos(n.heading),0,Math.sin(n.heading)),r){const c=r.hit,l=h<1e-5?i:Math.sign(s-c.seam),{base:f,rotation:p,age:d}=l>0?r.a:r.b;ro.copy(Lo).sub(f).applyQuaternion(p).add(f).sub(Lo);const u=(1-h/c.span)**2*O(0,.41,d),m=c.side*u*(.65+.54*l);mn.copy(p).multiply(j1.setFromAxisAngle(Fo,m)),ro.y+=u*(.13*l-.068)}else{const c=t[0].hit.side;ro.addScaledVector(gn,a*c),ro.y=-a*a*.55,mn.setFromAxisAngle(Fo,c*a*1.04)}return!0}function ca(e,t,o){for(const s of e.parts){if(!s)continue;const n=s.g.attributes.position;s.original??=n.array.slice(),n.array.set(s.original)}if(t.length){for(const s of e.rows)if(T1(s,t,o))for(let n=0;n<e.parts.length;n++){const i=e.parts[n];if(!i)continue;const a=i.g.attributes.position.array;for(let r=s.first[n];r<s.last[n];r+=3)D1.fromArray(i.original,r).sub(Lo).applyQuaternion(mn).add(Lo).add(ro).toArray(a,r)}}for(const s of e.parts)s&&(s.g.attributes.position.needsUpdate=!0,s.g.computeVertexNormals(),s.g.computeBoundingSphere(),t.length||(s.original=null))}function F1(e,t){let o=null,s=-1/0,n=-1/0,i=[];return(a=[],r=0)=>{if(!(o===a&&(r===s||r>=n&&s>=n))){if(o!==a||r<s){o=a,n=-1/0;const h=new Set(i);i=[];for(const c of t){const l=a.filter(f=>f.side===c.side&&f.start===c.start&&f.station+3*f.step>=c.from&&f.station-3*f.step<=c.to);if(l.length){h.delete(c),c.hits=l,i.push(c);for(const f of l)n=Math.max(n,f.at+1.42)}}for(const c of h)ca(c,[],r),c.hits=null}s=r;for(const h of i){const c=h.hits.map(l=>l.open?{hit:l,a:ra(e,l,1,r),b:ra(e,l,-1,r)}:{hit:l});ca(h,c,r)}}}}const L1=[[88,-151,.59],[80,-155,.72],[75,-153,.86],[12,-127,.96],[4,-123,1],[0,-114,.97],[0,-83,.87],[3,-75,.78],[9,-70,.83],[57,-29,.61],[68,-18,.47],[70,-12,.34],[70,12,.44],[68,18,.59],[57,29,.7],[9,70,.93],[3,75,.94],[0,83,1],[0,114,1],[4,123,1],[12,127,1],[75,153,.98],[80,155,1],[88,151,.9]];function R1(e){const t=new Mt({map:e.texture("/ground/rusty_metal_04_diff.webp"),roughness:.59,metalness:.61,envMapIntensity:.97,vertexColors:!0,side:at});return t.onBeforeCompile=o=>{ft(o,e,1.35),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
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
      `)},t}function Us(){return{p:[],uv:[],col:[],idx:[]}}function Is(e,t,o,s,n,i){if(!t.p.length)return;const a=new ot(ht(t.p,t.idx,t.col,t.uv),o);return a.name=n,a.castShadow=i,a.receiveShadow=!0,i&&a.layers.enable(ut),e.put(a,s,!1,139),{g:a.geometry}}function la(e,t,o,s,n,i,a){const r=e.p.length/3,h=(c,l,f,p)=>{const d=Y(t,o+s*c,l+n,f+i);e.p.push(...d),e.uv.push(f+i,l+n),e.col.push(p,.37,0)};h(-.015,0,0,1.33);for(let c=0;c<6;c++)h(-.001,Math.sin(c*it/6)*a,Math.cos(c*it/6)*a,.78);for(let c=0;c<6;c++)e.idx.push(r,r+1+c,r+1+(c+1)%6)}function B1(e,t,o,s,n,i){const a=t.p.length/3;e.box(Y(o,s+i*.018,n-.066),.064,.157,.031,o.heading,3619381),e.box(Y(o,s,n),.116,.162,.036,o.heading,3158581);for(const[r,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.p.push(...Y(o,s+r*.041,n+h*.059,-.023)),t.uv.push(.53+.036*r,.41+.057*h),t.col.push(1,0,i>0?.48:1);t.idx.push(a,a+1,a+2,a,a+2,a+3)}function U1(e,t,o,s,n,i,a){const{track:r}=e,{count:h,step:c}=_r(t,o),l=s*(r.width*.5+1.24),f=p=>{const d=t+p*c,u=r.sample(d),m=1-O(0,5.47,Math.min(o-d,d-t)),g=.668+.053*(E(d*.27,s)-.5)-.763*m,v=l+s*(m*.116+.034*E(d*.461,s));return{s:d,t:u,edge:v,h:g}};for(let p=0;p<h;p+=32){const d=Us(),u=Us(),m=Us(),g=[],v=new Cs(e);v.bucket=()=>m,m.pos=m.p,m.uv=null;const x=()=>[d.p.length,u.p.length,m.p.length],y=Math.min(h,p+32);let b=-1;for(let k=p;k<y;k++)for(let M=0;M<=2;M++){const _=k*2+M,{s:C,t:S,edge:z,h:P}=f(_/2),D={s:C,t:S,centre:Y(S,z,P),hand:M===2?-1:1,first:x()};g.push(D);const A=E(C*.067,s)*.82+.18*E(C*.783,s),F=d.p.length/3;for(const[B,[I,q,$]]of L1.entries()){const N=Y(S,z+s*I*.001,P+q*.001);if(d.p.push(...N),d.uv.push(C*.54,q*62e-5+.467+s*.178),d.col.push($,A,0),B&&M){const V=F+B,G=b+B;d.idx.push(V-1,V,G-1,G-1,V,G)}}if(b=F,D.last=x(),M===1||M===2&&k+1!==h||P<.12)continue;const j=z+s*.233,R=P+.031,T=Y(S,j,0),L=Math.min(P-.38,e.ground(T.x,T.z)-T.y-.14),U=(B,I,q,$,N)=>v.box(Y(S,j+s*B,(R+L)*.5,I),q,R-L,$,S.heading,N);U(0,0,.123,.023,5396309),U(0,-.061,.12,.021,7961462),U(0,.061,.118,.016,6514530),v.box(Y(S,z+s*.146,P),.123,.186,.157,S.heading,5593171),v.box(Y(S,z+s*.06,P),.017,.055,.132,S.heading,9145219),la(u,S,z+s*.051,s,P,0,.025);for(const B of[-1,1])for(const I of[-1,1])la(u,S,z,s,P+B*.097,I*.067,.022);_%8===4&&P>.54&&B1(v,d,S,z+s*.058,P+.219,s),D.last=x()}const w=[Is(e,d,n,e.range,"Zinc barrier",!0),Is(e,u,n,47,"Splice bolts",!1),Is(e,m,i,e.range,"Guardrail posts",!0)];a.push({start:t,side:s,from:t+p*c,to:t+y*c,rows:g,parts:w})}}function I1(e){const t=Sr(e.track);if(e.alpine&&t.push([-146,-28,-1],[e.track.length+34,e.track.length+153,-1]),e.forest&&t.push([-124,-31,-1],[e.track.length+45,e.track.length+111,1]),!t.length)return;const o=R1(e),s=new vt({vertexColors:!0,side:at});s.onBeforeCompile=i=>ft(i,e,.64);const n=[];for(const i of t)U1(e,...i,o,s,n);e.moveRails=F1(e,n)}const zo="#ca291c",fa="#164e88",Dt="#f5f2e3",Ho="#141c22",Ai=[14,15,2];function q1(e){function t(o,s,n,i,a,r=Ho){o.font="900 "+a+"px Arial, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillStyle=r,o.fillText(s,n,i,460)}return Ie(2048,1024,o=>{function s(n,i,a){o.save(),o.translate(n%4*512,Math.floor(n/4)*256),o.fillStyle=i,o.fillRect(0,0,512,256),a(o),o.restore()}for(let n=0;n<2;n++){const{andes:i}=e;s(n,i?"#f0b80e":Dt,a=>{a.fillStyle=i?Ho:zo,n&&a.transform(-1,0,0,1,512,0),a.beginPath(),a.moveTo(64,0),a.lineTo(260,0),a.lineTo(454,128),a.lineTo(260,256),a.lineTo(64,256),a.lineTo(260,128),a.fill(),a.lineWidth=7,a.strokeStyle="#36372e",a.strokeRect(4,4,504,248)}),s(4+n,i?"#0d6a43":Dt,a=>{a.strokeStyle=i?Dt:Ho,a.lineWidth=10,a.strokeRect(9,9,494,238);const r=e.id==="bicaz"?["Lacu Roșu","Bicaz-Chei"]:e.id==="dobrogea"?["Tulcea","Agighiol"]:i?e.signs:["Mărișel","Măguri"];t(a,r[n],256,140,Math.min(100,840/r[n].length),i?Dt:Ho)}),s(6+n,fa,a=>{a.strokeStyle=Dt,a.lineWidth=8,a.strokeRect(10,10,492,236),t(a,n?"Păltiniș":"Bâlea Lac",255,137,94,Dt)})}s(8,"transparent",n=>{n.scale(2,1),n.lineJoin="round",n.fillStyle=Dt,n.strokeStyle=zo,n.lineWidth=20,n.beginPath(),n.moveTo(128,18),n.lineTo(239,227),n.lineTo(17,227),n.closePath(),n.fill(),n.stroke(),t(n,"!",128,157,137)}),s(9,"transparent",n=>{n.scale(2,1),n.fillStyle=Dt,n.strokeStyle=zo,n.lineWidth=22,n.beginPath(),n.arc(128,128,114,0,Math.PI*2),n.fill(),n.stroke(),t(n,"40",128,139,125)}),e.id==="bicaz"&&s(10,fa,n=>{n.strokeStyle=Dt,n.lineWidth=7,n.strokeRect(10,10,492,236),t(n,"Tunel",256,47,51,Dt),t(n,"Lacu Roșu",256,101,46,Dt),t(n,"Cheile Bicazului",256,151,47,Dt),t(n,"Lungime "+(e.gallery[1]-e.gallery[0])+" m",256,209,43,Dt)});for(const[n,i]of Ai.entries())s(i,Dt,a=>{a.fillStyle=zo,a.fillRect(0,0,512,78),a.save(),a.scale(2.4,1),t(a,"7C",107,44,68,Dt),t(a,1800+n*50,107,147,83),t(a,"m",107,220,53),a.restore()});for(let n=0;n<2;n++)s(12+n,Dt,i=>{i.fillStyle=zo,i.fillRect(0,0,512,75),i.save(),i.scale(2,1),t(i,"SECTOR",128,43,50,Dt),t(i,String(n+1),128,173,170),i.restore()})},!1)}function V1(e){e.sightLines=[];const t=[],o=[],s=[],n={};let i;function a(h,c,l,f,p,d,u=!0,m=0){const g=Y(h,c,l,m),v=d===8||d===9;if(u){e.sightLines.push({x:g.x,z:g.z,heading:h.heading,width:f});const w=Y(h,c,l,m+.096),k=e.ground(w.x,w.z);(!i||Math.hypot(i.x-w.x,i.z-w.z)>.02)&&(i=e.course?.post({x:w.x,z:w.z,y:k},.05,g.y-k+p*.5,"sign",19+f*p*5,732)),i&&(i.faceWidth=Math.max(i.faceWidth||0,f),i.h=Math.max(i.h,g.y-k+p*.5)),e.details.active=i,e.details.box([w.x,(g.y+k)*.5-.12,w.z],.065,g.y-k+.35,.065,h.heading,9803922),v||e.details.box(Y(h,c,l,m+.036),f,p,.058,h.heading,7567220);for(const M of v?[]:[-1,1])e.details.box(Y(h,c,l+p*.36*M,m+.074),f*.87,.034,.022,h.heading,10066840),e.details.box(Y(h,c,l+p*.36*M,m-.004),.015,.015,.013,h.heading,10067097)}const x=d%4,y=3-Math.floor(d/4),b=t.length/3;for(const[w,k]of[[0,0],[1,0],[1,1],[0,1]]){const M=(w-.5)*f;t.push(g.x+M*Math.cos(h.heading),g.y+(k-.5)*p,g.z+M*Math.sin(h.heading)),s.push((x+.009+.982*w)*.25,(y+.016+.968*k)*.25)}o.push(b,b+1,b+2,b,b+2,b+3),Ue(n,e.details.active,b*3,t.length),e.details.active=null}function r(){const h=globalThis.document?.createElement?q1(e.track):null,c=new vt({map:h,side:at,alphaTest:.49});c.onBeforeCompile=f=>ft(f,e,1.9);const l=new ot(ht(t,o,null,s),c);Be(l,n),l.userData.obstacle=!0,l.castShadow=!1,l.receiveShadow=!0,l.layers.enable(Vo),e.group.add(l)}return{put:a,finish:r}}function N1(e){const{track:t,forest:o,alpine:s,details:n}=e,i=t.width/2,a=V1(e);P1(e);for(let r=0;r<t.splits.length;r++){const h=t.sample(t.splits[r]);a.put(h,(t.edge?.(h.s,1)??i)+1.04,1.44,.65,.82,12+r)}if(e.andes)return a.finish();if(I1(e),s){if(a.put(t.sample(48),i+1.5,2.04,2.3,.77,6),t.gallery){const r=t.sample(t.gallery[0]-38);a.put(r,i+1.31,1.52,.88,.88,9),a.put(r,i+1.31,2.5,1.03,1.03,8)}for(let r=81;r<t.length;r+=47){if(t.falls&&Math.abs(r-t.falls)<11||t.gallery&&r>t.gallery[0]-1&&r<t.gallery[1]+1)continue;const h=t.sample(r),c=-Uo(r)*(i+.99);n.active=e.course?.post(Y(h,c),.046,1.89,"post",6,151),n.box(Y(h,c,.84),.067,2,.067,h.heading,12893609),n.box(Y(h,c,1.68),.07,.42,.07,h.heading,11741208),n.active=null}for(const[r,h]of Ai.entries()){const c=1800+50*r,l=t.points.find(p=>p.y+t.startAltitude>c);if(!l)continue;const f=i+.93;n.active=e.course?.box(Y(l,f),.475,.34,.935,l.heading,"stone",140,5e3),n.box(Y(l,f,.35),.47,1.12,.33,l.heading,14605256),n.box(Y(l,f,.84),.475,.19,.34,l.heading,11415584),a.put(l,f,.55,.457,.76,h,!1,-.181)}}else e.steppe?(a.put(t.sample(48),i+1.77,1.81,2.34,.81,4),a.put(t.sample(2647),i+1.68,1.81,2.47,.85,5)):e.gorge?(a.put(t.sample(54),i+1.67,1.91,2.6,.89,4),a.put(t.sample(278),i+1.53,1.87,2.03,1.32,10),a.put(t.sample(300),i+1.05,1.65,.85,.85,9),a.put(t.sample(2976),i+1.67,1.91,2.6,.89,5)):o?a.put(t.sample(53),i+1.5,1.71,2.3,.77,7):(a.put(t.sample(66),i+1.67,1.91,2.6,.89,4),a.put(t.sample(1680),i+1.67,1.91,2.6,.89,5));for(let r=34-4*(o?34:22);r<t.length+116;r+=o?34:22){if(e.gorge&&(r>235&&r<334||r>1170&&r<2881)||r<34&&r>-31||r>t.length-12&&r<t.length+29||t.falls&&Math.abs(r-t.falls)<13||t.gallery&&r>t.gallery[0]-1&&r<t.gallery[1]+1||t.bridge&&r>t.bridge[0]-6&&r<t.bridge[1]+6)continue;const h=t.sample(r);for(const c of s?[-Uo(r)]:[-1,1]){const l=(i+(o?1.07:.89))*c;if(e.hamlet){const f=Y(h,l);if(e.hamlet.clear(f.x,f.z,1.19))continue}n.active=e.course?.post(Y(h,l),.077,.864,"post",9,241),n.box(Y(h,l,.342),.135,1.05,.094,h.heading,15066327),n.box(Y(h,l,.642),.141,.272,.098,h.heading,2435368),n.box(Y(h,l,.64,-.054),.08,.099,.022,h.heading,c===1?12920342:14934223),n.active=null}}for(const r of t.notes){if(r.severity>4&&!r.hairpin)continue;const h=r.dir==="left"?1:-1,c=r.hairpin?6:r.severity<3?4:2;for(let l=0;l<c;l++){const f=t.sample(r.s+r.len*(.19+.57*l/(c-1))),p=h*(i+(s?1.35:1.55));a.put(f,p,1.43,.68,.78,h===1?1:0)}r.hairpin&&a.put(t.sample(r.s-32),i+1.13,1.37,.74,.72,8)}a.finish()}const ze=Object.fromEntries(Object.entries(Cr).map(([e,t])=>{if(!lo[e])return[e,t];const o=[...t];return lo[e].names.forEach((s,n)=>o[lo[e].from+n]=s),[e,Array.from(o,s=>s??"")]})),Di=e=>/^(asfalto|destapado|grava$|roca_via|cemento_|losa_)/.test(e),qs=(e,t)=>e*32768+t,xn=3,E1=ze.a.map(e=>Di(e)?2:["anden","patio","i_qanden"].includes(e)?1:e==="prado"?xn:0),W1=(e,t)=>e.sheet==="a"?E1[t]:e.sheet==="b"?1:0;function O1({meshes:e,route:t},o,s){const n=e.filter(r=>r.tier==="far"&&r.sheet.startsWith("o-")),i=e.filter(r=>r.tier==="far"&&/^l(-|ejos$)/.test(r.sheet)),a=Vs([...e.filter(r=>r.sheet.startsWith("fondo")),...n],256,()=>32,o,i.length?Vs(i,1024,()=>64,o,s).height:s,i);return Vs(e.filter(r=>r.tier==="ground"),32,(r,h)=>t.distance(r*32+16,h*32+16)<66?64:16,o,a.height,n)}function Vs(e,t,o,s,n,i=[]){const a=new Map;function r(p,d){const u=qs(p,d);let m=a.get(u);if(!m){const g=o(p,d);m={n:g,step:t/g,h:new Float32Array((g+1)**2).fill(NaN),kind:new Uint8Array((g+1)**2)},a.set(u,m)}return m}const h=(p,d,u,m)=>{if(Math.abs(u-m)<.7)return u>m;const g=s(p,d).y;return Math.abs(u-g)<Math.abs(m-g)};for(const p of[...e,...i]){if(p===i[0])for(const v of a.values())v.open=v.h.map(x=>x===x?0:1);const{position:d,index:u,layer:m}=p,g=i.includes(p);for(let v=0;v<u.length;v+=3){const x=u[v]*3,y=u[v+1]*3,b=u[v+2]*3,w=d[x],k=d[x+1],M=d[x+2],_=d[y]-w,C=d[y+1]-k,S=d[y+2]-M,z=d[b]-w,P=d[b+1]-k,D=d[b+2]-M,A=_*D-S*z;if(Math.abs(A)<1e-5||Math.abs(A)<.25*Math.hypot(C*D-S*P,A,_*P-C*z))continue;const F=W1(p,m[u[v]]),j=w+Math.min(0,_,z),R=w+Math.max(0,_,z),T=M+Math.min(0,S,D),L=M+Math.max(0,S,D);for(let U=Math.floor((j-.001)/t);U<=Math.floor((R+.001)/t);U++)for(let B=Math.floor((T-.001)/t);B<=Math.floor((L+.001)/t);B++){if(g&&!a.has(qs(U,B)))continue;const{n:I,step:q,h:$,kind:N,open:V}=r(U,B),G=Math.max(0,Math.ceil((j-U*t)/q-.001)),H=Math.min(I,Math.floor((R-U*t)/q+.001)),W=Math.max(0,Math.ceil((T-B*t)/q-.001)),X=Math.min(I,Math.floor((L-B*t)/q+.001));for(let J=W;J<=X;J++)for(let tt=G;tt<=H;tt++){const Q=U*t+tt*q,lt=B*t+J*q,ct=Q-w,St=lt-M,pt=(ct*D-St*z)/A,_t=(_*St-S*ct)/A;if(pt<-.002||_t<-.002||pt+_t>1.002)continue;const kt=k+pt*C+_t*P,wt=tt+J*(I+1);(g?!V[wt]||$[wt]>=kt:$[wt]===$[wt]&&!h(Q,lt,kt,$[wt]))||($[wt]=kt,N[wt]=F)}}}}for(const[p,{n:d,step:u,h:m}]of a){const g=Math.floor(p/32768+.5),v=p-g*32768;let x=[];for(let y=0;y<m.length;y++)m[y]!==m[y]&&x.push(y);for(;x.length&&x.length<m.length;){const y=[];for(const b of x){const w=b%(d+1),k=(b-w)/(d+1);let M=0,_=0;for(const[C,S]of[[-1,0],[1,0],[0,-1],[0,1]]){if(w+C<0||k+S<0||w+C>d||k+S>d)continue;const z=m[b+C+S*(d+1)];z===z&&(M+=z,_++)}_&&y.push([b,M/_])}if(!y.length)break;for(const[b,w]of y)m[b]=w;x=x.filter(b=>m[b]!==m[b])}for(const y of x){const b=y%(d+1);m[y]=n(g*t+b*u,v*t+(y-b)/(d+1)*u)}}const c=(p,d)=>a.get(qs(Math.floor(p/t),Math.floor(d/t)));function l(p,d){const u=c(p,d);if(!u)return n(p,d);const{n:m,step:g,h:v}=u,x=(p-Math.floor(p/t)*t)/g,y=(d-Math.floor(d/t)*t)/g,b=Math.min(m-1,Math.floor(x)),w=Math.min(m-1,Math.floor(y)),k=x-b,M=y-w,_=b+w*(m+1);return(v[_]*(1-k)+v[_+1]*k)*(1-M)+(v[_+m+1]*(1-k)+v[_+m+2]*k)*M}function f(p,d){const u=c(p,d);if(!u)return 0;const{n:m,step:g,kind:v}=u;return v[Math.round((p-Math.floor(p/t)*t)/g)+Math.round((d-Math.floor(d/t)*t)/g)*(m+1)]}return{height:l,kind:f}}const It=512,ha=4,Ko="1.2",G1=/^(ladrillo|ladrillo_hueco|panete|lad_osc|lad_ocr|concreto)$/;function $1(e){const t=[...new Set(Object.values(ei))].length,o=new oi(new Uint8Array(It*It*4*t),It,It,t);return o.wrapS=o.wrapT=Jt,o.minFilter=Se,o.magFilter=Nt,o.generateMipmaps=!0,new si(e.loader).load("/circunvalar/pista/relieve.webp",s=>{const n=document.createElement("canvas");n.width=n.height=It;const i=n.getContext("2d",{willReadFrequently:!0});for(let a=0;a<t;a++)i.drawImage(s,a%ha*It,Math.floor(a/ha)*It,It,It,0,0,It,It),o.image.data.set(i.getImageData(0,0,It,It).data,a*It*It*4);o.needsUpdate=!0,o.onUpdate=()=>{o.image.data=null,o.onUpdate=null}}),o}function Y1(e,t){const o=(t??ze[e].map((s,n)=>n)).map(s=>{const n=ze[e][s];return ei[n]??(G1.test(n)?-1:-2)});for(;o.length%4;)o.push(-2);return o}function X1(e,t,o){t.facadeRelief??=$1(t);const s=t.texture("/ground/white_plaster_02_diff.webp");Object.assign(e.uniforms,{relief:{value:t.facadeRelief},grain:{value:s},zenith:{value:new xt(t.climate.sky).multiplyScalar(t.climate.street?.35:1)}});const n=Array.from({length:o.length/4},(i,a)=>`vec4(${o.slice(4*a,4*a+4).map(r=>r.toFixed(1)).join()})`);e.fragmentShader=`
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
  `)}const vn={a:["/circunvalar/pista/a0.webp","/circunvalar/pista/a1.webp","/circunvalar/pista/a2.webp"],b:["/circunvalar/pista/b0.webp","/circunvalar/pista/b1.webp"],c:["/circunvalar/pista/c0.webp"],l:["/circunvalar/pista/luces.webp"]},ji={pintura:"/circunvalar/pista/pintura.webp",senales:"/circunvalar/pista/senales.webp",fondo0:"/circunvalar/pista/fondo0.webp",fondo1:"/circunvalar/pista/fondo1.webp",fondo2:"/circunvalar/pista/fondo2.webp",fondo3:"/circunvalar/pista/fondo3.webp",fondo4:"/circunvalar/pista/fondo4.webp",fondo5:"/circunvalar/pista/fondo5.webp",fondo6:"/circunvalar/pista/fondo6.webp",i_rmural:"/circunvalar/pista/i_rmural.webp",i_rtoreto:"/circunvalar/pista/i_rtoreto.webp",i_rvolqueta:"/circunvalar/pista/i_rvolqueta.webp"},da={a:1024,b:512,c:512,l:512};for(const e in lo)vn[e][lo[e].from/{a:16,b:64,c:32}[e]]=lo[e].page;Object.assign(ji,{bordes:"/circunvalar/cerros/bordes.webp",rotulos:"/circunvalar/cerros/rotulos.webp"},Object.fromEntries(Object.entries(hn).map(([e,[t]])=>[e,t])));function H1(e,t){const o=da[t]/({half:2,quarter:4}[e.textures]??1),s=e.trackLayers?.[t]??ze[t].map((u,m)=>m),n=s.length,i=t==="c",a=new Uint8Array(o*o*4*n),r=new oi(a,o,o,n);if(r.colorSpace=Qt,r.wrapS=r.wrapT=Jt,r.minFilter=Se,r.magFilter=Nt,r.generateMipmaps=!0,r.anisotropy=8,!globalThis.document?.createElementNS)return r;const h=da[t],c=4096/h/(i?2:1),l=c*(4096/h),f=new si(e.loader),p=[...new Set(s.map(u=>Math.floor(u/l)))].filter(u=>vn[t][u]);let d=p.length;return p.forEach(u=>f.load(vn[t][u],m=>{const g=document.createElement("canvas");g.width=o*(i?2:1),g.height=o;const v=g.getContext("2d",{willReadFrequently:!0}),x=h*(i?2:1);v.imageSmoothingQuality="high";for(let y=0;y<l;y++){const b=s.indexOf(u*l+y);if(b<0)continue;v.drawImage(m,y%c*x,Math.floor(y/c)*h,x,h,0,0,g.width,o);const w=v.getImageData(0,0,g.width,o).data,k=b*o*o*4;if(!i)a.set(w,k);else for(let M=0;M<o;M++)for(let _=0;_<o;_++){const C=4*(_+2*o*M),S=k+4*(_+o*M);a[S]=w[C],a[S+1]=w[C+1],a[S+2]=w[C+2],a[S+3]=w[C+4*o]}}--d===0&&(r.needsUpdate=!0,r.onUpdate=()=>{r.image.data=null,r.onUpdate=null})})),r}const ua=["pasto","prado","bosque","tierra","monte","paramo","hojarasca"],Ti={near:".3*smoothstep(.6,1.,vFogDepth/edge)",far:`.78*smoothstep(900.,4600.,vFogDepth)*
        (1.-smoothstep(plain,plain+90.,(cameraPosition-vViewPosition*mat3(viewMatrix)).y))`};function pa(e,t,o){e.uniforms.edge=t.edge,e.uniforms.plain={value:2660-t.survey.datum},e.fragmentShader=`uniform float edge,plain;
`+e.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
    #ifdef USE_FOG
      gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,${Ti[o]});
    #endif`)}function K1(e){e.edge={value:2600};const t={},o=new Map,s=(l,f)=>{const p=ze[l].indexOf(f);return e.trackLayers?.[l]?e.trackLayers[l].indexOf(p):p},n=s("c","semaforo_v"),i=ua.map(l=>s("a",l)).filter(l=>l>=0);i.length||i.push(-1);const a=l=>t[l]??=H1(e,l);function r(l,f,p){const d=l==="c",u=a(l),m=new vt({side:d?at:ln,alphaTest:d?.42:0,...p&&{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}}),g=e.textures==="full"&&!d&&Y1(l,e.trackLayers?.[l]),v=l==="a"?e.texture("/ground/leafy_grass_diff.webp"):null,x=l==="a"&&e.survey.cover?ua.filter(y=>y!=="tierra").map(y=>s("a",y)).filter(y=>y>=0):[];return m.onBeforeCompile=y=>{ft(y,e),Rt(y,e),f&&pa(y,e,f),y.uniforms.layers={value:u},y.uniforms.sward={value:v},y.vertexShader=`attribute float layer;varying vec3 vPlace;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlace=vec3(uv,layer);`),y.fragmentShader=`precision highp sampler2DArray;uniform sampler2DArray layers;uniform sampler2D sward;varying vec3 vPlace;
`+y.fragmentShader.replace("#include <map_fragment>",`
          float slice=floor(vPlace.z+.5);
          vec4 texel=texture(layers,vec3(vPlace.xy,slice));
          ${l==="a"?`
            // Blades and stones for the ground close to the camera.
            if(slice==${i.map(b=>b.toFixed(1)).join("||slice==")}){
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
        `),g&&X1(y,e,g),x.length&&Ds(y,e,x.map(b=>"slice=="+b.toFixed(1)).join("||"),"diffuseColor*=texel;")},m.customProgramCacheKey=()=>"bogota-track-"+l+f+(l==="a"?i:n)+(g||"")+(g&&e.climate.street?"night":"")+(x.length?"land"+x:""),m.addEventListener("dispose",()=>{u.dispose(),e.facadeRelief?.dispose()}),m}function h(l,f){const p=e.texture(ji[l]),d=l.startsWith("fondo")||!!hn[l];p.flipY=!1,p.anisotropy=8;const u=new vt({map:p,side:d?ln:at}),m=l==="bordes"&&!!e.survey.cover,g=!!hn[l]&&!!e.survey.cover;return d&&!g&&u.color.setScalar(1.75),(l==="senales"||l==="bordes"||l==="rotulos")&&(u.alphaTest=.45),l==="bordes"&&Object.assign(u,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),l.startsWith("i_r")&&Object.assign(u,{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),l==="pintura"&&Object.assign(u,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),u.onBeforeCompile=v=>{ft(v,e,l==="senales"?1.9:1),Rt(v,e),g&&Ds(v,e,l.startsWith("o-")?"near":"remote"),m&&Ds(v,e,"vMapUv.y<5./6."),f&&pa(v,e,f)},u.customProgramCacheKey=()=>"bogota-plain-"+(l==="senales")+f+(m?"fringe":g?l.startsWith("o-")?"land":"remote":""),u}function c(){const l=new Pt({uniforms:{layers:{value:a("l")},density:{value:e.scene.fog.density},power:{value:1.15*e.climate.street}},transparent:!0,depthWrite:!1,blending:qe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`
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
        }`});return l.addEventListener("dispose",()=>t.l.dispose()),l}return{asphalt:()=>a("a"),loose:()=>["destapado","destapado_pasto","grava","roca_via"].map(l=>s("a",l)).filter(l=>l>=0),of(l,f){const p=l!=="l"&&f in Ti?f:"",d=f==="mark",u=l+p+(d?"mark":"");return o.has(u)||o.set(u,l==="l"?c():ze[l]?r(l,p,d):h(l,p)),o.get(u)}}}const me=2,Ns=30;function Z1(e){const{route:t,datum:o}=e.survey,s=Pr.map(([v,x,y])=>({x:v/10,z:x/10,y:y/10-o})).filter(v=>t.distance(v.x,v.z)<160),[n,i,a,r]=t.bounds,h=n-190,c=a-190,l=Math.ceil((i-n+380)/me),f=Math.ceil((r-a+380)/me),p=new Float32Array(l*f),d=new Float32Array(l*f),u=new Float32Array(l*f);for(const v of s){const x=e.ground(v.x,v.z),y=Math.max(4,Math.min(12,v.y-x)),b=(v.x-h)/me-.5,w=(v.z-c)/me-.5,k=Ns/me;for(let M=Math.max(0,Math.ceil(w-k));M<=Math.min(f-1,w+k);M++)for(let _=Math.max(0,Math.ceil(b-k));_<=Math.min(l-1,b+k);_++){const C=((_-b)**2+(M-w)**2)*me*me,S=1-C/(Ns*Ns);if(S<=0)continue;const z=.85*e.climate.street*(1+C/(y*y))**-1.5*S,P=_+M*l;p[P]+=z,z>d[P]&&(d[P]=z,u[P]=x)}}const m=new Uint16Array(l*f*2);for(let v=0;v<p.length;v++)m[2*v]=be.toHalfFloat(p[v]),m[2*v+1]=be.toHalfFloat(u[v]);const g=e.trackTextures=new ue(m,l,f,Ar,oe);g.name="Street lighting",g.magFilter=g.minFilter=Nt,g.needsUpdate=!0,e.lampUniforms.streetMap.value=g,e.lampUniforms.streetFrame.value.set(h,c,1/(me*l),1/(me*f)),Q1(e,s)}function Q1(e,t){const o=new $t;o.setAttribute("position",new yt(t.flatMap(i=>[i.x,i.y-.12,i.z]),3)),o.computeBoundingSphere();const s=new Pt({uniforms:{density:{value:e.scene.fog.density},power:{value:e.climate.street}},transparent:!0,depthWrite:!1,blending:qe,vertexShader:`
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
      }`}),n=new ni(o,s);n.name="Circunvalar • street lamps",n.layers.enable(ut),n.renderOrder=3,e.put(n,9e3,!0)}function J1(){const e=[],t=[],o=[],s=[],n=st(77),i=(l,f,p)=>{const d=e.length/3;l.forEach((u,m)=>{e.push(...u),t.push(...f),o.push(...p[m])}),s.push(d,d+1,d+2,d,d+2,d+3)},a=[.085,.064,.043],r=[.034,.026,.018],h=7;for(let l=0;l<h;l++){const f=2*Math.PI*l/h,p=2*Math.PI*(l+1)/h,d=(f+p)/2,u=(m,g,v)=>[Math.cos(m)*g,v,Math.sin(m)*g];i([u(f,.13,-.12),u(p,.13,-.12),u(p,.115,.58),u(f,.115,.58)],[Math.cos(d),.2,Math.sin(d)],[r,r,a,a])}for(const[l,f,p,d]of[[9,-.45,.46,.52],[11,.15,.52,.57],[10,.65,.5,.6],[7,1.15,.42,.62]])for(let u=0;u<l;u++){const m=2*Math.PI*(u+.5*n())/l+f,g=Math.cos(m),v=Math.sin(m),x=f+.2*(n()-.5),y=.047+.013*n(),b=(S,z,P)=>[g*S-v*z,P,v*S+g*z],w=p*Math.cos(x),k=p*Math.sin(x),M=.85+.3*n(),_=[.31*M,.36*M,.21*M],C=[.13*M,.17*M,.085*M];i([b(.05,-y*.5,d),b(.05,y*.5,d),b(w*.62,y,d+k*.8),b(w*.62,-y,d+k*.8)],[-g*Math.sin(x)*.6,.8,-v*Math.sin(x)*.6],[C,C,_,_]),i([b(w*.62,-y,d+k*.8),b(w*.62,y,d+k*.8),b(w,.004,d+k*.93),b(w,-.004,d+k*.93)],[g*.2,.95,v*.2],[_,_,_,_])}const c=new $t;return c.setAttribute("position",new yt(e,3)),c.setAttribute("normal",new yt(t,3)),c.setAttribute("color",new yt(o,3)),c.setIndex(s),c}const ma=192;function tf(e){const{rosettes:t,route:o,datum:s,cover:n}=e.survey;if(!t)return;const[i,a,r,h,c]=t,l=new Map;for(let x=0;x<i.length;x++){const y=i[x]/100,b=a[x]/100;if(o.distance(y,b)>150)continue;const w=n?.(y,b);if(w===dn.pasture||w>=dn.potato)continue;const k=Math.floor(y/ma)+":"+Math.floor(b/ma);l.has(k)||l.set(k,[]),l.get(k).push(x)}if(!l.size)return;const f=J1(),p=new vt({vertexColors:!0,side:at});p.onBeforeCompile=x=>{ft(x,e),Rt(x,e)},p.customProgramCacheKey=()=>"frailejones";const d=new Ct,u=new de,m=new K(0,1,0),g=new xt,v=st(1913);for(const x of l.values()){const y=new Kt(f,p,x.length);y.name="Frailejones",x.forEach((b,w)=>{const k=h[b]/100,M=Math.min(1.9,Math.max(c[b]/100,k*.55));d.compose(new K(i[b]/100,r[b]/100+2e3-s,a[b]/100),u.setFromAxisAngle(m,v()*6.28),new K(M,k,M)),y.setMatrixAt(w,d),y.setColorAt(w,g.setScalar(.8+.4*v()))}),y.computeBoundingSphere(),y.castShadow=y.receiveShadow=!0,e.put(y,330,!1,60)}}const ef=new Set(ze.a.flatMap((e,t)=>Di(e)?[t]:[])),of={ground:2600,near:2600,detail:330,mark:420,far:9e3,glow:9e3};function sf(e,t){const o=new $t;return o.setAttribute("position",new Ft(e.position,3)),o.setAttribute("normal",new Ft(e.normal,4,!0)),o.setAttribute("uv",new Ft(e.uv,2)),ze[e.sheet]&&o.setAttribute("layer",new Ft(e.layer,1)),o.setIndex(new Ft(t??e.index,1)),o.computeBoundingSphere(),o}function nf(e,t,o,s){const{track:n}=e,{position:i,normal:a,uv:r,layer:h,index:c}=t,l=new Map,f=[],p=g=>{const v=i[3*g],x=i[3*g+2],y=e.nearest(v,x);if(y.d>16)return null;let b=y.s,w;for(let k=0;k<2;k++)w=n.sample(b),b+=((v-w.x)*Math.sin(w.heading)-(x-w.z)*Math.cos(w.heading))/Math.max(.6,1-w.curvature*y.lateral);return w=n.sample(b),Math.abs(i[3*g+1]-w.y)>3?null:[(v-w.x)*Math.cos(w.heading)+(x-w.z)*Math.sin(w.heading),b]},d=new Map,u=g=>(d.has(g)||d.set(g,p(g)),d.get(g)),m=(g,v)=>{const x=v?g:-1-g;return l.has(x)||(l.set(x,o.position.length/3),o.position.push(i[3*g],i[3*g+1],i[3*g+2]),o.normal.push(a[4*g]/127,a[4*g+1]/127,a[4*g+2]/127),o.uv.push(...v?d.get(g):[i[3*g]+9e3,i[3*g+2]]),o.pave.push(r[2*g],r[2*g+1],s("a",h[g]))),l.get(x)};for(let g=0;g<c.length;g+=3){const v=[c[g],c[g+1],c[g+2]];if(!ef.has(h[v[0]])){f.push(...v);continue}const x=v.map(u),y=x.every(Boolean)&&Math.max(...x.map(b=>b[1]))-Math.min(...x.map(b=>b[1]))<12;o.index.push(...v.map(b=>m(b,y)))}return f}function af(e,t){const{survey:o}=e,s=O1(o,t,o);e.ground=s.height,e.nearest=t,e.farFromRoad=()=>!1,o.paved=(n,i)=>[1,2].includes(s.kind(n,i)),o.traffic=(n,i)=>s.kind(n,i)===2,o.lawn=(n,i)=>s.kind(n,i)===xn,o.green=(n,i)=>[0,xn].includes(s.kind(n,i))&&!(o.truck&&Lc(o.truck,n,i)),(globalThis.document?.createElementNS||e.drawTrack)&&cf(e)}function rf(e){const t={};for(const{sheet:o,layer:s}of e.survey.meshes)if(ze[o]&&o!=="l"){const n=t[o]??=new Set;for(const i of s)n.add(i)}return Object.fromEntries(Object.entries(t).map(([o,s])=>[o,[...s].sort((n,i)=>n-i)]))}function cf(e){const t=e.trackLayers=e.track.hills?rf(e):{},o=(i,a)=>t[i]?t[i].indexOf(a):a;e.climate.street&&Z1(e);const s=K1(e);e.trackMaterials=s;const n=e.asphalt=new Map;for(const i of e.survey.meshes){const a=i.tier==="ground";let r;if(a&&i.sheet==="a"){const f=i.position,p=Math.floor(f[0]/256)+":"+Math.floor(f[2]/256);n.has(p)||n.set(p,{position:[],normal:[],uv:[],pave:[],index:[]});const d=nf(e,i,n.get(p),o);if(!d.length)continue;r=new i.index.constructor(d)}t[i.sheet]&&(i.layer=i.layer.map(f=>o(i.sheet,f)));const h=new ot(sf(i,r),s.of(i.sheet,i.tier));h.name="Circunvalar • "+i.tier+" "+i.sheet;const c=i.tier==="glow",l=c||i.tier==="mark"||i.sheet==="pintura";h.castShadow=!l&&(i.tier==="near"||i.tier==="detail"),h.receiveShadow=!c&&i.tier!=="far",l&&(h.renderOrder=1),i.tier!=="detail"&&i.tier!=="mark"&&h.layers.enable(ut),e.put(h,of[i.tier],i.tier!=="detail"&&i.tier!=="mark",i.tier==="near"?500:1/0,i.tier==="near")}Rc(e),Bc(e),tf(e),e.survey.meshes=null}function lf(e,t,o){const s=Z(16777215,.95);for(const{position:n,normal:i,uv:a,pave:r,index:h}of e.asphalt?.values()??[]){if(!h.length)continue;const c=new $t,l=n.length/3,f=(d,u,m)=>c.setAttribute(d,new yt(u,m));f("position",n,3),f("normal",i,3),f("uv",a,2),f("pave",r,3),f("color",new Float32Array(l*3).map((d,u)=>[s.r,s.g,s.b][u%3]),3),f("bed",new Float32Array(l*3).map((d,u)=>[0,.43,9][u%3]),3),f("damage",new Float32Array(l*3),3),o&&f("grade",Array.from({length:l*2},(d,u)=>-i[3*(u>>1)+(u&1?2:0)]),2),c.setIndex(h),c.computeBoundingSphere();const p=new ot(c,t);p.name="Road surface",p.receiveShadow=!0,e.put(p,2600,!0)}e.asphalt=null}function ff(e){const{walls:t,datum:o}=e.survey,{course:s,track:n}=e,i=1+e.survey.stageIndex,[a,r,h,c,l,f,p,d]=t,{route:u}=e.survey;for(let m=0;m<a.length;m++){if(d[m]&&d[m]!==i)continue;const g=l[m]/100+2e3-o,v=(f[m]-l[m])/100,x={x:a[m]/100,y:g,z:r[m]/100},y={x:h[m]/100,y:g,z:c[m]/100},b=p[m]===3;u.distance(x.x,x.z)>70||(b?s.post(x,Math.max(.04,y.x),v,"steel"):s.panel(x,y,v,0,0,["concrete","steel","stone"][p[m]]))}Uc(e)}function hf(e,t,o,s){const{trees:n,route:i,hills:a,cover:r}=e.survey,[h,c,,l,f,p]=n;for(let d=0;d<h.length;d++){const u=h[d]*.1,m=c[d]*.1,g=l[d]*.05,v=p[d];if(i.distance(u,m)>(v>31?42:260)||a&&mi(a,u,m,e.ground(u,m)+g)||r&&r(u,m)>=dn.potato)continue;const x=v>31?-1:v%16>>2,y=v%4,b=o(),w=x===2,k=v>31?b<.5?14:7:w?y<2?0:y<3?1:2:x===3?11:[4,6,12,4][(y+x)%4],M=.6*s(u*.031,m*.037)+.4*o(),_=w?4873541:v>31?M>.6?7307320:5926963:M>.68?7437895:M>.5?5991741:M>.33?4808247:5465930;t({x:u,z:m},k,g,f[d]*.05*(.9+.2*o()),Z(_,.72+.56*o()))}if(r){Ic(e,t),e.herd=qc(e);for(const{x:d,y:u,z:m,size:g}of e.herd)e.course.post({x:d,y:u,z:m},.55*g,1.4*g,"tree")}}const bs=6371624,Wt=8613972,Ro=9453869,uo=7624266,Me=2703175,he=5321765,je=6636846,Le=8478790,ys=3678489,cs=5856083,Fn=2565665,Re=5058595,Ln=6906454,df=4678247,Fi=14802887,uf=[14012335,13356223,13942947,12175300,15261646,12437414];function Wo(e,t){const o=(a,r,h)=>new K(t.x+t.cos*a-t.sin*h,t.y+r,t.z+t.sin*a+t.cos*h),s=(a,r,h,c,l,f,p)=>e.box(o(a,r,h),c,l,f,t.heading,p);function n(a,r,h,c,l){e.beam(o(...a),o(...r),h,c,l)}function i(a,r,h,c,l){e.face(o(...a),o(...r),o(...h),c?o(...c):null,l)}return{at:o,box:s,beam:n,face:i}}function Li(e,t,o,s){const{face:n,beam:i,box:a}=t,{a:r,b:h,h:c,rise:l,hip:f}=e,p=o===Wt,d=r+(p?.71:.58),u=-h-.58,m=h+.62+s,g=d-f,v=c+l,x=s*.34,y=[-g,v,x],b=[g,v,x];for(const w of[u,m]){const k=[-d,c,w],M=[d,c,w];n(k,M,b,y,o),i(k,M,.17,p?.33:.15,p?Wt:he),e.barn||(a(0,c+.025,w+Math.sign(w)*.109,2*d+.15,.086,.128,cs),a(0,c-.097,w-Math.sign(w)*.04,d*2,.056,.073,ys));const _=Math.floor(2*d/.64);for(let C=0;C<_;C++){const S=d*((C+.5)*2/_-1),z=w-Math.sign(w)*.14,P=.53;i([S,c-.11,z],[S,c-.11+P*l/Math.abs(w-x),z-Math.sign(w)*P],.086,.096,Re)}}for(const w of[-1,1]){const k=[d*w,c,u],M=[d*w,c,m],_=[g*w,v,x];if(n(k,M,_,null,o),i(k,M,.155,.187,he),i(k,_,p?.19:.126,.112,p?Wt:Re),i(M,_,p?.19:.126,.112,p?Wt:Re),f<1.04){const C=x+(e.seed-.5)*.8,S=d-f*.28;a(w*S,c+.74,C,.14,.95,.76,ys),a(w*(S+.08),c+.74,C,.045,.72,.54,1381652);for(const z of[-.15,0,.15])a(w*(S+.11),c+.74,C+z,.035,.78,.056,Le)}}if(a(0,c-.044,(u+m)/2,d*2-.07,.09,m-u-.08,he),a(0,v+.036,x,2*g+.23,p?.31:.138,p?.42:.204,p?Wt:o),p)for(let w=-Math.floor(g);w<=Math.floor(g);w++)i([w,v+.22,x+.06],[w,v-.55,x-.46],.054,.058,Le),i([w,v+.24,x-.06],[w,v-.53,x+.46],.054,.058,Le)}function pf(e,t,o){const{box:s}=e;return function(i,a,r,h,c,l=!1){const f=i===0||i===2,p=i===2||i===-1?-1:1,d=(v,x,y,b,w,k,M)=>f?s(a+v,r+x,p*(t.b+y),b,w,k,M):s(p*(t.a+y),r+x,a+v,k,w,b,M),u=h*.5,m=c*.5;d(0,0,.046,h+.18,c+.174,.124,o),d(0,0,.117,h+.03,c+.044,.048,3156512),d(0,0,.143,h-.086,c-.09,.019,Me);const g=t.kind==="timber"?12561798:Fi;for(const v of[-1,1])d(0,v*m,.158,h+.12,.071,.074,g),d(v*u,0,.158,.068,c+.046,.074,g);if(d(0,.145*c,.157,h,.05,.058,g),d(0,0,.169,.054,c,.071,g),h>1.41)for(const v of[-1,1])d(v*u*.49,0,.151,.04,c,.044,g);if(d(0,-m-.079,.138,h+.32,.105,.311,12433056),d(0,m+.12,.108,h+.29,.091,.18,o),!!l)for(const v of[-1,1]){const x=v*(u+.136+h*.163);d(x,0,.069,h*.32,c+.112,.069,o);for(const y of[-m*.69,m*.69])d(x,y,.115,h*.31,.076,.034,4668717),d(x-v*h*.096,y,.143,.149,.04,.027,Fn)}}}function mf(e,t,o,s,n){const{box:i,beam:a}=t,r=e.a+.06,h=e.b+s-.06,c=e.h-.076,l=e.kind==="glazed";i(0,n*.5-.225,e.b+s*.5,2*r,n+.45,s+.19,Ln),i(0,n+.028,e.b+s*.5,2*r+.11,.108,s+.19,Le),i(0,c-.113,h,2*r+.32,.202,.187,he);for(const f of[-1,1]){const p=[.85,r*.57,r-.092];for(const g of p){const v=f*g;i(v,(c+n)*.5,h,.137,c-n,.134,o);for(const x of[.18,.29,c-n-.28])i(v,c-x,h,.212,.099,.206,o);if(!l)for(const x of[-1,1])Math.abs(v+x*.49)>r+.05||a([v,c-.714,h],[v+x*.552,c-.125,h],.085,.102,je)}const d=r-.86,u=f*(r+.85)*.5;i(u,n+.955,h,d,.092,.146,o),i(u,n+.16,h,d,.093,.127,he);const m=Math.floor(d/.154);for(let g=0;g<m;g++){const v=f*(.85+d*(g+.5)/m);i(v,n+.557,h,.107,.743,.048,g%7?o:he),l||i(v,n+.614,h+.014,.137,.157,.046,o)}if(i(r*f,n+.971,e.b+s/2,.132,.122,s,je),l){const g=c-n-1.08;i(u,n+1+g*.5,h-.089,d,g,.069,Me);const v=Math.ceil(d/.61);for(let x=1;x<v;x++)i(f*(.85+x*d/v),n+1+g*.5,h-.024,.053,g,.063,o);i(u,c-.63,h-.021,d,.058,.068,Fi),i(f*r,n+1+g*.5,e.b+s*.5,.073,g,s,Me)}}}function gf(e,t){const{box:o}=t,s=e.h+e.rise+.49,n=e.a*(e.seed>.47?-.47:.38),i=-.82;o(n,s-1.46,i,.6,2.92,.56,10585459),o(n,s-.16,i,.72,.146,.676,7879715),o(n,s+.011,i,.643,.19,.61,8472371),o(n,s+.153,i,.81,.091,.753,3944489),o(n,s+.219,i,.372,.099,.366,2432537),e.chimney=t.at(n,s+.24,i)}function xf(e,t){const{a:o,b:s,h:n,seed:i,kind:a}=e,{box:r,beam:h}=t,c=a==="timber"||a==="gallery"&&i<.52,l=c?he:uf[Math.min(5,Math.floor(i*6))],f=c?i<.27?Wt:6249043:a==="dairy"||i<.38?Ro:uo,p=a==="glazed"?df:c?Le:i>.6?4548181:i>.27?6566697:3690309,d=["glazed","gallery","timber"].includes(a)?1.37:0,u=.41+i*.29;if(r(0,u*.5-.54,0,2*o+.18,u+1.08,2*s+.18,Ln),r(0,(n+u)/2,0,2*o,n-u,2*s,l),r(0,u+.072,0,2*o+.13,.116,2*s+.13,c?ys:10128762),r(0,n-.16,0,2*o+.18,.135,2*s+.15,c?je:14275517),c)for(const g of[-1,1])for(const v of[-1,1])for(let x=u+.093,y=0;x<n;x+=.205,y++){const b=(y&1)===1;r(g*o,x,v*s,b?.33:.195,.19,b?.195:.34,y%3?je:Re)}Li(e,t,f,d),gf(e,t);const m=pf(t,e,p);for(const g of[-1,1]){const v=a==="lime"||a==="glazed",x=u+(c?1.38:1.42),y=v?1.36:1.22,b=c?.96:v?1.57:1.23;if(m(0,g*o*.59,x,b,y,!d||a==="gallery"),m(2,g*o*.59,x,b*.91,y,!1),a!=="timber"&&a!=="dairy")for(const k of[-1,1])m(g,k*s*.437,x,b*.84,y,a==="lime");else m(g,0,x,b,y,!0);r(g*(o+.15),(n-.09)/2,s-.18,.098,n-.09,.106,cs),h([g*(o+.15),n-.37,s-.18],[g*(o+.15),n-.03,s+.56],.09,.092,cs),h([g*(o+.15),.198,s-.18],[g*(o+.15),.064,s+.16],.102,.1,cs)}if(r(0,u+1.079,s+.051,1.31,2.23,.126,p),r(0,u+1.038,s+.126,1.04,2.08,.109,bs),r(0,u+1.582,s+.191,.768,.656,.049,Me),r(0,u+1.582,s+.224,.059,.663,.048,p),r(.364,u+.981,s+.244,.157,.042,.062,Fn),d)mf(e,t,p,d,u);else{const g=u+2.32;h([-1.12,g+.33,s],[1.12,g+.33,s],.16,.124,he),t.face([-1.21,g,s+.96],[1.21,g,s+.96],[1.21,g+.39,s],[-1.21,g+.39,s],f);for(const v of[-1,1])h([v*.92,g-.48,s],[v*.92,g,s+.88],.083,.095,Re)}for(let g=0;g<3;g++){const v=u*(3-g)/3;r(0,(v-.18)*.5,s+d+.297*g+.192,1.63+g*.13,v+.18,.398,7696225)}}function vf(e,t){const{a:o,b:s,h:n,kind:i}=e,{box:a,beam:r}=t,h=i==="loft",c=h||e.seed<.19,l=e.seed>.48?6570545:he;a(0,-.52,0,2*o+.13,1.41,2*s+.13,Ln),a(0,n/2+.065,0,2*o,n-.13,2*s,l),Li(e,t,c?Wt:e.seed>.64?5853257:uo,0);const f=h?.94:1.66,p=n-.32;a(0,p*.5+.115,s+.049,f*2+.24,p,.124,ys);for(const d of[-1,1]){const u=d*f*.5;a(u,p*.5+.119,s+.116,f-.036,p-.13,.094,bs),r([d*.084,.31,s+.2],[d*(f-.12),p-.19,s+.2],.085,.117,Le);for(const m of[.44,p-.29])a(u,m,s+.199,f-.09,.129,.054,je),a(d*f*.81,m,s+.261,f*.43,.049,.048,Fn);a(d*(f+.102),n*.5,s+.104,.216,n,.231,he);for(const m of[-s,-s*.52,0,s*.52,s])a(d*o,n*.5,m,.199,n,.219,je);if(r([d*(o+.085),.32,-s+.08],[d*(o+.085),n-.17,-.14],.11,.12,Re),r([d*(o+.085),.32,s-.08],[d*(o+.085),n-.17,.14],.116,.13,Re),!h){const m=(o+f)*.5;a(d*m,1.83,s+.069,1.16,.736,.094,je),a(d*m,1.83,s+.135,.98,.568,.064,1513493);for(const g of[-.24,0,.24])a(d*m+g,1.83,s+.198,.047,.571,.093,Le);i==="stable"&&(a(d*(o-1.1),1.25,s+.122,1.386,2.32,.142,bs),a(d*(o-1.1),1.36,s+.231,1.44,.119,.119,Le),a(d*o,n*.5,s+.05,.24,n,.21,Re))}}a(0,n-.17,s+.112,f*2+.54,.257,.244,je)}function bf(e,t){const o=Wo(e.details,t);t.barn?vf(t,o):xf(t,o)}function yf(e,t,o,s,n,i){const{a,b:r,y:h,heading:c}=o,l=Wo(t,o),{box:f,face:p,beam:d}=l,u=7828322,m=15131082,g=15261646,v=4668203,x=i===Wt,y=x?.27:.14,b=3.08,w=b+(x?2.16:1.75),k=r+1.72,M=-r-.58,_=.47,C=a+.57;e.buildings.push({x:o.x,z:o.z,r:Math.hypot(a,r)+1.2}),e.course.box({...o,y:h-1.6},2*a,2*r,4.78,c,"concrete"),e.course.box({...l.at(0,0,r+.73),y:h-1.41},a*2+.18,1.53,1.91,c,"stone"),f(0,-.55,0,2*a+.13,1.96,2*r+.163,u),f(0,1.735,0,2*a,2.67,2*r,g),f(0,.52,0,2*a+.031,.203,2*r+.036,n),f(0,-.28,r+.7,2*a+.02,1.32,1.5,11117709),f(0,.39,r+.73,2*a+.23,.113,1.58,m);for(const z of[M,k])if(p([-C,b,z],[C,b,z],[C,w,_],[-C,w,_],i),f(0,b-.048,z,2*C,y,.178,i),f(0,b-.158,z+.011,2*C+.06,.117,.136,n),x)for(let P=-C+.036;P<C;P+=.089){const D=.16+.096*s();f(P,b-.017,z+.088*Math.sign(z),.076,D,.031,Z(12625534,.33+.5*s()))}f(0,w,_,2*C+.13,.158,.246,i),f(a*.46,w-.17,-.37,.54,1.84,.46,g),f(a*.46,w+.72,-.37,.68,.138,.59,7946028),f(a*.46,w+.79,-.37,.46,.057,.36,v);for(const z of[-1,1]){const P=z*a;p([P,b-.07,M+.4],[P,w,_],[P,b-.07,k-.32],null,g),f(P,b-.079,_,.13,.135,k-M-.65,n);for(const D of[M,k])d([z*C,b-.071,D],[z*C,w+.11,_],.15,.22,n),d([z*(C+.074),b-.094,D],[z*(C+.074),w+.084,_],.046,.043,m);for(let D=-1;D<=1;D++)f(P+z*.027,3.83,_+D*.21,.086,.36-Math.abs(D)*.08,.12,3421743);f(P+z*.042,1.71,0,.104,1.32,.97,n),f(P+z*.109,1.73,0,.062,1.13,.816,Me),f(P+z*.154,1.73,0,.027,1.17,.054,m),f(P+z*.154,1.952,0,.028,.052,.84,m),f(P+z*.143,1.041,0,.217,.078,1.13,m)}const S=r+1.315;for(let z=-3;z<=3;z++){const P=z*(a-.13)/3;f(P,1.69,S,.117,2.6,.137,n),f(P,.619,S,.175,.42,.189,m),f(P,2.665,S,.169,.38,.172,n);for(const D of[-1,1])Math.abs(z+D)<=3&&d([P,2.424,S],[P+D*.377,2.85,S],.09,.076,n);if(!(z===-1||z===0||z===3))for(let D=1;D<=7;D++){const A=P+D/8*(a-.13)/3;f(A,.797,S,.084,.631,.047,D%2?n:m),f(A,.856,S,.146,.114,.064,n)}}f(0,2.899,S,2*a+.11,.168,.143,n),f(0,2.921,S+.08,2*a+.09,.045,.044,m);for(const z of[-1,1])f(z*(a-.13)*2/3,1.125,S,.6667*(a-.13),.082,.141,n);f(0,1.457,r+.043,1.152,2.07,.103,n),f(0,1.39,r+.109,.906,1.85,.074,4215890),f(0,1.875,r+.152,.718,.66,.042,Me);for(const z of[-1,1])for(const P of[.41,.773]){const D=a*z*P,A=r+.068;f(D,1.698,A,1.171,1.397,.107,n),f(D,1.713,A+.069,1,1.211,.069,Me),f(D,1.713,A+.115,.062,1.27,.048,m),f(D,1.949,A+.109,1.08,.061,.049,m),f(D,1,A+.013,1.33,.092,.271,m)}for(let z=0;z<3;z++)f(0,.336-.14*z,S+.265+z*.274,1.72+.16*z,.2,.39,u)}function wf(e,t,o,s,n,i){const a=e.details;let r=null;for(let h=-s;h<=s;h++){const c=e.track.sample(t+2.18*h),l=Y(c,6.27*o);if(l.y=e.ground(l.x,l.z),r&&h!==0&&h!==1){a.active=e.course.panel(r,l,1.04,52,1240,"wood"),a.box(r.clone().setY(r.y+.446),.125,1.37,.126,c.heading,6574137);for(const f of[.265,.758])a.beam(r.clone().setY(r.y+f),l.clone().setY(l.y+f),.073,.081,6310449);for(let f=0;f<13;f++){const p=r.clone().lerp(l,(f+.51)/13),d=.85+i()*.086;p.y+=d*.5+.055,a.box(p,.051,d,.128,c.heading,Z(n,.62+.49*i()))}a.active=null}r=l}}function Mf(e,t){const o=st(2918),s=[[74,1,16,5.25,2.58,3765653,Wt,6],[1742,-1,18,5.96,2.97,4682881,uo,8],[2698,1,20,5.62,2.74,4684146,Ro,6],[2776,-1,14,5.49,2.47,2979488,Wt,8],[2814,-1,18,5.88,2.77,4747888,uo,7],[2853,1,14,5.45,2.53,2647958,Wt,6],[2904,-1,16,5.74,2.71,6322791,Ro,7],[2955,1,17,5.21,2.49,3435922,Wt,7],[2998,1,14,5.65,2.76,5011841,uo,6],[3065,-1,18,5.9,2.69,3695002,Wt,9],[3155,1,16,6.17,2.94,6976096,Ro,6]];for(const[n,i,a,r,h,c,l,f]of s){const p=e.track.sample(n),d=Y(p,a*i),u=p.heading+i*Math.PI/2+.24*(o()-.5),{x:m,z:g}=d,v={x:m,z:g,a:r,b:h,heading:u,cos:Math.cos(u),sin:Math.sin(u)},{at:x}=Wo(t,{...v,y:0});let y=-1/0;for(const b of[-1,0,1])for(const w of[-1,0,1]){const k=x(b*r,0,w*h);y=Math.max(y,e.ground(k.x,k.z))}v.y=y-.147,yf(e,t,v,o,c,l),wf(e,n,i,f,o()<.54?c:10126420,o)}}function bn(e){return O(2306,2390,-e)*(1-O(2852,2967,-e))}function kf(e,t,o,s){if(t>-2306||t<-2967||o.d>148)return!1;const n=o.lateral<0,i=O(n?62:9,n?148:41,o.d),a=(n?.843:.684)*bn(t)*(1-i)*(s>3?1:.73);return .69*E(e*.031,t*.021)+.31*E(t*.105,e*.127)<a}const zf=[[[2545,-62],[2576,-17],[2597,-9],[2638,-7.3],[2664,-8.6],[2676,-24],[2686,-55]],[[2699,36],[2707,12.6],[2734,8.7],[2784,6.6],[2805,9],[2825,32]],[[2757,-71],[2775,-32],[2782,-10],[2815,-7.4],[2856,-7.9],[2877,-11],[2892,-29],[2903,-63]],[[2911,-64],[2924,-23],[2947,-8.4],[2986,-7],[3003,-8.1],[3007,-17],[3031,-52]],[[3046,34],[3054,12],[3074,8.1],[3091,8.6],[3104,17.4],[3118,43]],[[3118,-35],[3128,-18],[3140,-10.7],[3151,-9],[3161,-10],[3178,-22]]];function Sf(e){const t=e.details,o=st(294714),s=[],n=()=>o()<.32?7630178:o()<.52?6577748:6116936;for(const i of zf){let a=null;for(let r=1;r<i.length;r++){const h=([m,g])=>Y(e.track.sample(m),g),c=h(i[r-1]),l=h(i[r]),f=Math.max(1,Math.round(c.distanceTo(l)/(2.64+.66*o()))),p=Math.atan2(l.x-c.x,c.z-l.z),d=n(),u=o()<.39;for(let m=r===1?0:1;m<=f;m++){const g=c.clone().lerp(l,m===f?1:(m+.14*(o()-.5))/f);g.x+=.22*(o()-.5),g.z+=.22*(o()-.5),g.y=e.ground(g.x,g.z);const v=1.03+o()*.21,x=g.clone();x.x+=(o()-.5)*.136,x.z+=(o()-.5)*.136,x.y+=v;const y=g.clone();if(y.y-=.22,t.active=a?e.course?.panel(a.q,g,v,22,596):e.course?.post(g,.078,v,"wood",10,358),t.beam(y,x,.128,.136,n()),a){const b=(M,_)=>M.q.clone().lerp(M.tip,_),w=(M,_)=>(M.x+=Math.cos(p)*_,M.z+=Math.sin(p)*_,M),k={q:g,tip:x};for(const M of[.36,.826]){const _=.082*(M>.6?1:-1),C=w(b(a,M),_),S=w(b(k,M),_);t.beam(C.lerp(S,-.028),S.lerp(C,-.04),.048,.119+o()*.037,d)}u&&(m===1||m===f)&&t.beam(w(b(a,.2),.059),w(b(k,.89),.059),.044,.092,d)}t.active=null,a={q:g,tip:x},s.push(g)}}}e.hamlet.rails={posts:s,clear(i,a,r){return a>-2220||a<-3040?!1:s.some(h=>(i-h.x)**2+(a-h.z)**2<r*r+3.46)}}}function _f(e,t,o,s,n,i,a,r){const{pos:h,idx:c,col:l,uv:f}=e,p=h.length,d=Math.cos(i),u=Math.sin(i),m=24,g=o+s-.075,v=Z(a()<.59?16770733:16773316,1.08+.41*a());function x(b,w,k,M,_,C){h.push(t.x+d*b-u*k,g+w,t.z+u*b+d*k);const S=M*(.31+.69*Math.min(1,1+w/s+.028));l.push(v.r*S,v.g*S,v.b*S),f.push(_,C)}const y=[[-1,.012,.51],[-1,.42,.71],[-1,.83,.96],[-1,.968,.9],[-.94,1,1.06],[-.66,1,.97],[-.64,.985,.61],[-.615,1,1.02],[.615,1,.99],[.64,.985,.61],[.66,1,.98],[.94,1,1.08],[1,.968,.96],[1,.83,1.02],[1,.42,.81],[1,.012,.48]];for(let b=0;b<y.length;b++){const[w,k,M]=y[b];for(let _=0;_<=m;_++){const C=_%m*it/m,S=h.length/3,z=s*k*(1+.012*Math.sin(5*C+11*k)+.014*Math.cos(8*C+w)),P=Math.abs(w)===1,D=z*Math.cos(C),A=z*Math.sin(C),F=n*w+Math.sin(11*C+w*7)*.016;if(x(D,A,F,M*(.95+.13*a()),P?_/m*3:F/s,P?k*2:_/m*4),b&&_){const j=S-1-m;c.push(S-1,S,j-1,j-1,S,j)}}}for(let b=0;b<114;b++){const w=it*a(),k=Math.sin(w),M=Math.cos(w),_=h.length/3,C=(a()*2-1)*n,S=a(),z=a(),P=.032+a()*.099;x(s*M,s*k,C,.95,z,S),x((s+P*.59)*M+k*P,(s+P*.59)*k-M*P,C+a()*.06-.03,1.17,z+.012,S+.135),x(s*M,s*k,C+.021,.86,z+.02,S),c.push(_,_+1,_+2)}Ue(e,r,p,h.length)}function Cf(e,t){const o=st(83712),s=new Map,n=new vt({map:t,vertexColors:!0,bumpMap:t,bumpScale:.0026,side:at});n.onBeforeCompile=r=>{ft(r,e),Rt(r,e,.31)};const i=e.bales=[];function a(r,h,c){const l=Y(r,c*h,0,9*o()-4.5),{x:f,z:p}=l;if(e.nearest(f,p).d<6.55||e.control?.clear(f,p,1.5))return;const d=e.ground(f,p);if(d<e.waterLevel+2.6||Math.hypot(e.ground(f+1,p)-d,e.ground(f,p+1)-d)>.29||i.some(y=>(y.x-f)**2+(y.z-p)**2<12))return;const u=Math.floor(r.s/116);s.has(u)||s.set(u,{pos:[],idx:[],col:[],uv:[]});const m=.688+o()*.145,g=.594+.12*o(),v=1.84+.5*Math.sin(p*.014)+.27*o(),x=e.course?.box({x:f,y:d,z:p},m*2,g*2,m*1.94,v,"bale",163+64*o(),2730);i.push({x:f,y:d,z:p,radius:m,heading:v,id:x?.id}),_f(s.get(u),l,d,m,g,v,o,x)}for(const[r,h,c]of[[85,498,-1],[162,789,1],[506,807,-1],[1340,1513,1],[2243,2413,-1],[2470,2720,1]])for(let l=r;l<=h;l+=17+o()*27){const f=e.track.sample(l);o()<.63&&a(f,c,7.86+7.13*o());for(let p=20+o()*18;p<138;p+=16+o()*25)o()>.16&&a(f,c,p)}for(const r of s.values()){const h=ht(r.pos,r.idx,r.col,r.uv),c=new ot(h,n);c.name="Bundled straw",c.castShadow=c.receiveShadow=c.userData.obstacle=!0,c.layers.enable(ut),Be(c,r),e.put(c,462,!1,205)}}const Pf=[[61,-24,"gallery",-13,5],[77,-32,"loft",-66],[89,17,"dairy",17,-6],[84,34,"stable",-61],[127,26,"lime",-21,6],[111,37,"loft",12],[121,-19,"timber",18,-3],[176,-25,"church",16,0],[205,-42,"loft",-8],[188,19,"glazed",-11,-7],[210,22,"barn",12],[246,31,"gallery",29,-7],[251,17,"loft",-60],[258,-18,"lime",-7,-3],[276,-25,"barn",31],[318,-30,"stable",-13,2],[333,-44,"timber",-42],[358,63,"loft",-10],[548,-29,"barn",15,-9],[593,65,"loft",-12],[625,22,"timber",-16,-1],[648,29,"stable",22],[668,-18,"glazed",13,8],[692,-33,"barn",-52],[724,25,"dairy",28,8],[740,44,"gallery",-30],[775,-18,"lime",-17,-5],[791,-29,"loft",20],[860,48,"barn",-29],[993,-59,"loft",12],[1094,19,"stable",-22,-5],[1127,32,"timber",1,5],[1166,-27,"gallery",-8,3],[1186,-18,"loft",27],[1226,-19,"dairy",9,-5],[1248,-28,"stable",69],[1342,53,"loft",18],[1534,62,"barn",-7],[1592,26,"timber",23,6],[1616,24,"loft",41],[1672,-19,"gallery",-8,-4],[1690,-30,"barn",-58],[1711,22,"stable",-7,-7],[1723,36,"lime",-30],[1775,17,"glazed",9,1],[1793,24,"loft",64],[1819,-27,"timber",31,-2],[1806,-38,"barn",9],[1855,-20,"lime",-7,1],[1897,27,"dairy",19,7],[1915,40,"stable",-38],[1936,-28,"barn",-10,3],[1945,-44,"gallery",24],[2007,61,"loft",-26],[2100,-31,"timber",-28,8],[2168,56,"stable",-11],[2238,23,"glazed",22,4],[2240,38,"barn",-30],[2281,-17,"dairy",-8,-3],[2296,-33,"loft",11],[2316,26,"timber",-23,-9],[2334,19,"barn",47],[2373,18,"lime",9,3],[2362,37,"stable",-67],[2406,-19,"gallery",18,3],[2428,-27,"loft",-30],[2468,28,"barn",-3,0],[2483,41,"glazed",-53],[2590,-48,"loft",-8]],Af={gallery:[5.58,3.04,3.34,4.27,1.8],glazed:[5.12,3.59,3.67,3.57,2.1],timber:[4.35,2.95,3.09,4.21,.86],lime:[4.94,3.56,3.7,3.43,2.85],dairy:[4.16,3.32,3.28,3.23,.33],stable:[7.42,3.49,3.15,4.49,2.55],barn:[4.9,3.27,3.39,4.52,.62],loft:[3.15,2.21,2.52,3.42,.24],church:[4.45,8.48,5.85,5.42,2.25]},Es=(e,t)=>Math.floor(e/24)*16384+Math.floor(t/24),Df=[];function Rn(e,t){return{point:t.entry,heading:e.sample(t.gs).heading+t.side*Math.PI*.5}}function ga(e,t){const o=t.x-e.x,s=t.z-e.z,n=Math.hypot(o,s);return{x:e.x,z:e.z,u:o/n,v:s/n,span:n}}function Ws(e,t,o){const s=t-e.x,n=o-e.z,i=Math.abs(s*e.cos+n*e.sin)-e.a,a=-s*e.sin+n*e.cos,r=Math.abs(a)-e.b;return{distance:Math.max(i,r),side:i,front:a}}function xa(e,t,o){let s=1/0,n=4;for(const i of e.traces){const a=t-i.x,r=o-i.z,h=a*i.v-r*i.u,c=a*i.u+r*i.v,l=Math.max(0,-c,c-i.span),f=h*h+l*l;f>=s||(s=f,n=h)}return{d:Math.sqrt(s),side:n}}function jf(e,t){const o=new Map,s=e.width/2,n=Pf.map(([c,l,f,p,d],u)=>{const m=e.sample(c),g=Math.sign(l),v=Y(m,l),x=m.heading+g*Math.PI/2+p*Math.PI/180,y=Math.cos(x),b=Math.sin(x),w=f==="barn"||f==="stable"||f==="loft",k=E(u*13.47,6.53),M=f==="church"?0:k-.5,[_,C,S,z,P]=Af[f].map((N,V)=>N+M*[.91,.54,.34,.68,0][V]),D=t(v.x,v.z),A=d!==void 0,F=c+(d||0),j=e.sample(F),R=f==="church"?4.12:2.79+.41*k,T=Y(j,g*(s+R)),L=Y(j,g*(s-.17)),U={x:v.x-b*(C+(w?.29:1.04)),z:v.z+y*(C+(w?.29:1.04))},B=A?[ga(L,T),ga(T,U)]:[],I={x:v.x,z:v.z,y:D,s:c,d:l,angle:p,heading:x,side:g,cos:y,sin:b,kind:f,barn:w,a:_,b:C,h:S,rise:z,hip:P,seed:k,entry:T,start:L,door:U,gs:F,setback:R,traces:B,present:A},q=Math.hypot(_,C)+9,$=A?L:v;for(let N=Math.min(v.x,$.x)-q;N<Math.max(v.x,$.x)+q+24;N+=24)for(let V=Math.min(v.z,$.z)-q;V<Math.max(v.z,$.z)+q+24;V+=24){const G=Es(N,V);o.has(G)||o.set(G,[]),o.get(G).push(I)}return I}),i=(c,l)=>o.get(Es(c,l))||Df;for(const c of n){if(!c.present||c.barn||c.kind==="church"||c.seed<.56&&c.s!==625)continue;const l=Rn(e,c).heading;for(const f of c.seed>.67?[1,-1]:[-1,1]){const p=4.78+.83*c.seed,d=3.24+.92*c.seed,u={x:c.entry.x+f*p*Math.cos(l)+d*Math.sin(l),z:c.entry.z+f*p*Math.sin(l)-d*Math.cos(l),heading:l+c.angle*.006};if(!r(u.x,u.z,1.34)){c.well=u;break}}}function a(c,l,f,p){const d=O(1.59,4.86,p.d-s);if(!d)return f;let u=0,m=0,g=0;for(const v of i(c,l)){const{distance:x}=Ws(v,c,l);if(x<=.57)return et(f,v.y,d);if(x>=6.9)continue;const y=1-O(1.78,6.9,x),b=y/(x-.57)**2;u+=v.y*b,m+=b,g=Math.max(g,y)}return m?et(f,u/m,d*g):f}function r(c,l,f=0){for(const p of i(c,l))if(p.well&&(c-p.well.x)**2+(l-p.well.z)**2<(1.14+f)**2||Ws(p,c,l).distance<1.6+f||p.present&&xa(p,c,l).d<1.73+f)return!0;return!1}function h(c,l){let f=4,p=0,d=0,u=1;for(const m of i(c,l)){const{side:g,front:v,distance:x}=Ws(m,c,l);if(m.well){const _=Math.hypot(c-m.well.x,l-m.well.z);u=Math.min(u,.46+.54*O(.42,1.2,_)),d=Math.max(d,.62*(1-O(.97,2.52,_)))}u=Math.min(u,.44+.56*O(-.32,1.73,x));const y=v-m.b,b=Math.max(g,Math.abs(y-1.42)-1.96),w=(1-O(.22,2.65,b))*(m.barn?.91:.64);if(d=Math.max(d,w),!m.present)continue;const k=xa(m,c,l),M=1-O(1.29,3.22,k.d);M<=p||(f=nt(k.side,-3.9,3.9),p=M)}return[f,p,d,u]}return{sites:n,clear:r,height:a,features:h,near:(c,l)=>o.has(Es(c,l))}}const Tf=[6636846,8478790,6177843,6570545],va=[5979693,6508861,5321765,6570545],Ff=6249043,Os=3483420,Gs=2565406,oo=(e,t)=>new K(e.x,e.y+t,e.z),So=[-1,1];function ba(e,t,o,s,n,i){const a=e.details,r=t.distanceTo(o);if(r<.35)return;const h=Math.atan2(o.z-t.z,o.x-t.x),c=(s()-.47)*.081,l=()=>i[Math.floor(s()*4)],f=n===1?1.26:n===2?1.02:1.04;a.active=e.course?.panel(t,o,f,n===1?52:32,n===1?1380:784);const p=oo(o,f+.16*s());p.x+=c,a.beam(oo(o,-.29),p,.148,.157,l());const d=n===2?[.29,.62,.97]:[.34,f-.144];for(const g of d)a.beam(oo(t,g+.07*s()),oo(o,g+.07*s()),.082+.034*s(),.116+.025*s(),l());if(n!==1){a.active=null;return}const u=Math.max(2,Math.round(r/.208)),m=r/u-.043;for(let g=0;g<u;g++){const v=(g+.5)/u,x=t.clone().lerp(o,v),y=.5*x.y+.5*e.ground(x.x,x.z),b=f+.063*s()+.071*Math.sin(v*3.14);x.x+=Math.sin(h)*.074,x.z-=Math.cos(h)*.074,x.y=y+b*.5-.041;const w=l();a.box(x,m,b,.061,h,w);const k=new K(Math.cos(h)*m*.5,0,Math.sin(h)*m*.5),M=oo(x,b*.5);a.face(M.clone().sub(k),M.clone().add(k),oo(M,.078),null,w)}a.active=null}function Lf(e,t){if(!globalThis.document?.createElement)return;const o=Ie(1024,512,(h,c,l)=>{h.fillStyle="#153352",h.fillRect(0,0,c,l),h.lineWidth=2,h.strokeStyle=h.fillStyle="#dee5db",h.textAlign="center",h.font="bold 44px Georgia";for(let f=0;f<t.length;f++){const p=f%8*128,d=(f>>3)*64;h.strokeRect(p+6,d+5,116,54),h.fillText(String(12+f*3+f%5),p+64,d+46)}},!1),s=[],n=[],i=[];for(let h=0;h<t.length;h++){const c=s.length/3;for(const[l,f,p]of[[0,0,0],[1,0,1],[1,1,2],[0,1,3]]){const d=t[h][p];s.push(d.x,d.y,d.z),i.push((h%8+.016+l*.968)/8,1-((h>>3)+.97-f*.94)/8)}n.push(c,c+1,c+2,c,c+2,c+3)}const a=new vt({map:o,side:at});a.onBeforeCompile=h=>ft(h,e,1.3);const r=new ot(ht(s,n,null,i),a);r.receiveShadow=!0,e.put(r,125)}function Rf(e,t,o){const s=st(3662+t.s),n=e.details,{gs:i,side:a,kind:r}=t,h=r==="church"||r==="gallery"||r==="lime",c=h||t.seed>.33&&!t.barn,l=t.barn?0:t.seed<.49?-1:1,f=Rn(e.track,t),p=f.point,d=f.heading,u=Math.cos(d),m=Math.sin(d),g=e.ground(p.x,p.z),v=(j,R,T=0)=>new K(p.x+u*j-m*T,g+R,p.z+m*j+u*T),x=(j,R,T,L,U,B,I)=>n.box(v(j,R,T),L,U,B,d,I),y=(j,R,T,L,U)=>n.face(v(...j),v(...R),v(...T),v(...L),U),b=t.seed<.42?va:Tf,w=()=>b[Math.floor(s()*4)],k=b[1],M=b[0],_=t.barn?1.91:1.73,C=1.36,S=r==="church"?3.76:h?3.11:c?2.54:1.64,z=h?1.77:t.barn?1.14:1.41;function P(j,R){if(e.course?.post(v(j,0),.143,R,"timber"),x(j,R*.5-.16,0,.24,R+.32,.246,M),x(j,.18,0,.268,.494,.268,Os),x(j,R-.107,0,.318,.132,.308,k),x(j,R+.01,0,.369,.084,.368,M),!!c){for(const T of[.57,1.93])x(j,T,0,.264,.098,.264,k);for(let T=0;T<4;T++){const L=.77+T*.253,U=v(j,L-.117,.124),B=v(j+.077,L,.124),I=v(j,L+.117,.124),q=v(j-.077,L,.124),$=v(j,L,.147);n.face(U,B,$,null,k),n.face(B,I,$,null,M),n.face(I,q,$,null,k),n.face(q,U,$,null,Os)}}}function D(j,R,T){const L=j-T*.5,U=j+T*.5;x(j,R,.003,T-.34,.163,.264,k),x(j,R+.166,.003,T+.11,.124,.297,M);for(const B of So)y([L,R+.064,B*.476],[U,R+.064,B*.476],[U,R+.483,0],[L,R+.483,0],Ff),x(j,R+.038,B*.47,T+.026,.079,.084,Os);x(j,R+.492,0,T+.187,.083,.086,k);for(const B of So){const I=j+B*(T*.5-.31);n.beam(v(I,R-.644),v(I-B*.555,R),.109,.112,M),x(I,R+.445,0,.105,.501,.116,k)}}function A(j,R,T,L,U){const B=Math.cos(T),I=Math.sin(T),q=(V,G,H)=>v(j+R*(V*B+H*I),G,H*B-V*I),$=d-R*T;n.active=e.course?.panel(q(0,0,0),q(L,0,0),U,51,1270);for(const V of[.35,U-.132])n.box(q(L*.5,V,0),L,.124,.114,$,M),n.box(q(.22,V,.086),.48,.06,.062,$,Gs);const N=Math.floor(L/(t.barn?.284:.148));for(let V=0;V<N;V++){const G=(V+.5)/N,H=U+.12*Math.sin(G*3.14)+.04*s();n.box(q(L*G,(H+.112)/2,-.048),L/N-.036,H-.112,.093,$,w())}n.beam(q(.04,.31,.06),q(L-.06,U-.14,.06),.068,.108,k),n.box(q(L-.14,.996,.092),.222,.063,.071,$,Gs),n.active=null}for(const j of So)P(j*_,h||j===l?S:1.67);const F=t.seed<.26||t.barn&&t.seed>.67;for(const j of So){const R=F?.87+s()*.65:s()*.024;A(j*(_-.134),-j,R,_-.158,z)}if(h&&D(0,S,_*2+.76),l){const j=Math.min(S,2.38);P(l*(_+C),j),c&&D(l*(_+C/2),j,C+.59),A(l*(_+C-.152),-l,t.seed>.83?.49:0,C-.31,z-.09);const R=l*(_+C);x(R,.98,.18,.375,.272,.211,t.seed<.36?4940888:8469033),x(R,1.13,.185,.411,.042,.239,3553077),x(R,1.047,.29,.269,.032,.019,Gs),o.push([v(R-.169,1.29,.14),v(R+.169,1.29,.14),v(R+.169,1.46,.14),v(R-.169,1.46,.14)])}for(const j of So){const R=-j*a,T=_+(j===l?C:0),L=v(j*T,0);let B=11.4+5.73*s()+(h?2:0);for(const H of e.hamlet.sites){if(!H.present||H.side!==a)continue;const W=(H.gs-i)*R;W>0&&(B=Math.min(B,W*.493))}const I=Math.max(1,Math.round((B-T)/2.58));let q=L;const $=t.barn?2:t.kind==="glazed"||h?1:0;for(let H=1;H<=I;H++){const W=i+R*(T+(B-T)*H/I),X=Y(e.track.sample(W),a*(e.track.width*.5+t.setback+.09*(s()-.5)));X.y=e.ground(X.x,X.z),ba(e,q,X,s,$,b),q=X}const N=2.53+.22*s(),V=e.track.sample(i+B*R),G=e.track.width*.5+t.setback;for(let H=1;H<=2+Math.floor(t.seed*5.7);H++){const W=Y(V,a*(G+H*N),0,-R*H*.18);if(e.hamlet.clear(W.x,W.z,.6)||e.nearest(W.x,W.z).d<6.2)break;W.y=e.ground(W.x,W.z),ba(e,q,W,s,2,va),q=W}}}function Bf(e){const t=[];for(const o of e.hamlet.sites)o.present&&Rf(e,o,t);t.length&&Lf(e,t)}function Bn(e){const t=new DataView(e);let o=0;const s=[],n=()=>{const i=t.getUint16(o,!0);return o+=2,i};for(;o<e.byteLength;){const i=n(),a=n(),r=[n(),n(),n()],h=new Float32Array(i*3),c=new Float32Array(i*3),l=new Float32Array(i*3),f=new Float32Array(i*2);for(let d=0;d<i;d++){let u=0;for(let v=0;v<3;v++){h[d*3+v]=t.getInt16(o+2*v,!0)/32767;const x=t.getInt8(o+v+6)*r[v];c[d*3+v]=x,u+=x*x}const m=1/Math.sqrt(u||1),g=.17+.83*t.getUint8(o+9)/255;for(let v=0;v<3;v++)c[d*3+v]*=m,l[d*3+v]=g;o+=10,f[d*2]=n()/65535,f[d*2+1]=n()/65535}const p=new Uint16Array(e,o,a);o+=a*2,s.push({pos:h,norm:c,col:l,uv:f,idx:p,extent:r})}return s}let $s;async function Uf(){return $s||($s=Bn(await He("/topography/stone.bin","Missing outcrops"))),$s}const If=[["/ground/rock_face_01_diff.webp","/ground/rock_face_01_nor_gl.webp"],["/ground/rock_face_02_diff.webp","/ground/rock_face_02_nor_gl.webp"],["/ground/boulder_01_diff.webp","/ground/boulder_01_nor_gl.webp"],["/ground/rock_moss_set_01_diff.webp","/ground/rock_moss_set_01_nor_gl.webp"],["/ground/mountainside_diff.webp","/ground/mountainside_nor_gl.webp"]];function xo(e,t){const[o,s]=If[t],n=e.texture(o),i=e.texture(s,!0);n.flipY=i.flipY=!1;const a=new Mt({map:n,normalMap:i,vertexColors:!0,normalScale:new mt(.87,.87),roughness:.98-.32*e.climate.wetness,envMapIntensity:.35,side:t<2||t===4?at:ln});return a.onBeforeCompile=r=>{ft(r,e,.71),Rt(r,e,.81),r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float lum=dot(diffuseColor.rgb,vec3(.3,.55,.15));
      vec3 cool=vec3(.82,.92,1.02)*lum;
      float moss=smoothstep(.002,.047,diffuseColor.g-diffuseColor.b*1.14);
      diffuseColor.rgb=mix(cool,diffuseColor.rgb,.24+.53*moss);
      diffuseColor.rgb*=.87+clamp(lum*1.35,.03,.52);
    `)},a}function Oo({pos:e,norm:t,col:o,uv:s,idx:n}){const i=new $t;return i.setAttribute("position",new Ft(e,3)),i.setAttribute("normal",new Ft(t,3)),i.setAttribute("color",new Ft(o,3)),i.setAttribute("uv",new Ft(s,2)),i.setIndex(new Ft(n,1)),i.computeBoundingSphere(),i}function qf(e,t){const o=new Uint16Array(e.length),s=new Set;let n=0;for(let i=0;i<e.length;i+=3){const a=t[e[i]],r=t[e[i+1]],h=t[e[i+2]],c=Math.min(a,r,h),l=Math.max(a,r,h),f=(c*65536+(a+r+h-c-l))*65536+l;a===r||r===h||a===h||s.has(f)||(s.add(f),o[n++]=e[i],o[n++]=e[i+1],o[n++]=e[i+2])}return o.subarray(0,n)}function Vf(e){const{pos:t}=e,o=new Map,s=new Set,n=[];for(let c=0;c<t.length;c+=3){const l=[t[c],t[c+1],t[c+2]].map(f=>Math.round(f*16384)).join(",");o.has(l)||o.set(l,o.size),n.push(o.get(l))}const i=e.idx=qf(e.idx,n);function a(c,l){const f=Math.min(c,l)*65536+Math.max(c,l);s.has(f)?s.delete(f):s.add(f)}for(let c=0;c<i.length;c+=3){const l=n[i[c]],f=n[i[c+1]],p=n[i[c+2]];a(l,f),a(f,p),a(p,l)}const r=new Set;for(const c of s)r.add(Math.floor(c/65536)),r.add(c%65536);const h=n.flatMap((c,l)=>r.has(c)?[l*3]:[]);return n.map((c,l)=>{if(r.has(c))return 1;const f=t[l*3],p=t[l*3+1],d=t[l*3+2];let u=.435**2;for(const m of h)u=Math.min(u,(f-t[m])**2+(p-t[m+1])**2+(d-t[m+2])**2);return 1-O(.011,.435,Math.sqrt(u))})}function Nf(e){const{track:t,stones:o,ground:s}=e,n=st(88245),i=t.width*.5,a=[o[0],o[1],o[9]].map(l=>({...l})),r=a.map(Vf),h=[0,1,4].map(l=>xo(e,l)),c=new Map;for(let l=-29;l<t.length+48;l+=2.9+n()*5.6){const f=e.forest?n()<.52?-1:1:-Uo(l),p=E(l*.014,3);if(!(p<.21))for(let d=0;d<(e.forest?2:3);d++){if(n()>[.91,.73,.45][d]*nt(p+.38))continue;const u=i+[4.74,11.3,25.9][d]+n()*[2.62,7.3,24][d],m=Y(t.sample(l),u*f);if(e.cascade?.clear(m.x,m.z,[4,7,14][d])||e.forest&&(e.plots?.clear(m.x,m.z,4)||e.creek?.clear(m.x,m.z)))continue;const g=e.nearest(m.x,m.z),v=g.d-i-1.6;if(v<1.6)continue;const x=d?3:1.6,y=(s(m.x+x,m.z)-s(m.x-x,m.z))/(2*x),b=(s(m.x,m.z+x)-s(m.x,m.z-x))/(2*x),w=Math.hypot(y,b);if(w<(e.forest?.35:.52))continue;const k=y/w,M=b/w,_=Math.min(v*1.12,[5.8,11,19][d])*(.66+.48*n()),C=.81+n()*.31,S=n(),z=S<.33?0:S<.62?1:2,P=Math.floor(l/71)*a.length+z;c.has(P)||c.set(P,{pos:[],col:[],uv:[],idx:[],type:z});const D=c.get(P),A=D.pos.length/3,F=a[z],j=(n()-.5)*.53,R=.62+.42*n(),T=Math.abs(k*g.dx+M*g.dz)/(g.d||1),L=Math.min(_,v*.885)*(e.forest?.73:1);if(e.control?.clear(m.x,m.z,L+1.15))continue;const U=1/Math.sqrt(1+w*w),B=w*U,I=L*(1.17*U+.5*B);if(Math.sqrt(Math.max(0,1-T**2))*L+I>v+.73)continue;const q=F.extent[1]/F.extent[0],$=F.extent[2]/F.extent[0],N=[.505,.37,.14][z],V=Math.sqrt(1-N*N),G=[.065,.016,-.16][z],H=s(m.x,m.z),W=Math.cos(j),X=Math.sin(j),J=e.alpine&&E(m.x*13,m.z*17)>.5,tt=e.alpine?.74+E(m.x*.62,m.z*.76)*.62:1,Q=e.alpine?.44+E(m.x*.327,m.z*.553)*.86:1,lt=e.alpine?(E(m.z*2.7,m.x*4.8)-.5)*.6:0;for(let ct=0;ct<F.pos.length;ct+=3){const St=F.pos[ct],pt=F.pos[ct+1],_t=F.pos[ct+2],kt=(pt*q*V-_t*$*N)*C*tt,wt=r[z][ct/3],gt=1-Math.abs(St-lt),te=L*((_t*$*V+pt*q*N+G)*(Q+gt*lt)-.17*wt),Bt=L*(kt*W+St*X),pe=L*(St*W-kt*X)*(J?-1:1),bt=Bt*U-te*B,Ut=m.x-M*pe+k*bt,Tt=m.z+k*pe+M*bt,yo=s(Ut,Tt),nr=.82*(H+Bt*B+te*U-yo)+.18*te*Math.min(1.8,1/U),qn=yo+nr*(1-wt)-wt*L*.062-.05;D.pos.push(Ut,qn,Tt);const Qe=F.col[ct]*R*(.81+.19*pt)*(.97-.44*wt)*(.61+.39*O(0,.33,qn-yo));if(e.forest){const As=nt((E(Ut*.63+_t*.87,Tt*.61)-.24)*2.3);D.col.push(Qe*(.63-.15*As),Qe*(.66+.11*As),Qe*(.58-.36*As))}else D.col.push(Qe*.98,Qe,Qe*1.09)}if(D.uv.push(...F.uv),J)for(let ct=0;ct<F.idx.length;ct+=3)D.idx.push(A+F.idx[ct],A+F.idx[ct+2],A+F.idx[ct+1]);else for(const ct of F.idx)D.idx.push(A+ct)}}for(const l of c.values()){const f=new ot(ht(l.pos,l.idx,l.col,l.uv),h[l.type]);f.castShadow=f.receiveShadow=!0,f.layers.enable(ut),f.name="Rock face",e.course?.stone.addMesh(f.geometry),e.put(f,324,!1,98)}}function Ef(e){const{track:t,alpine:o,forest:s,stones:n}=e;if(e.andes)return;(o||s)&&Nf(e);const i=st(3571),a=t.width*.5,r=o?[2,3,7]:[3,4,5,6,7,8],h=xo(e,3),c=r.map(l=>new ae(e,Oo(n[l]),l===2?xo(e,2):h,l===2?230:103,l===2?95:59,l===2));for(let l=-22;l<t.length+18;l+=.44+i()*(o?1.67:2.2)){const f=t.sample(l),p=o?(i()<.8?-1:1)*Uo(l):i()<.5?-1:1,d=E(l*.051,p*27);if(i()>(.22+d)*(o?1:s?.92:.43))continue;const u=o&&i()<.25,m=a+1.26+(u?1.58+i()*8.1:i()**1.56*5.7);if(t.gallery&&l>t.gallery[0]-2&&l<t.gallery[1]+2&&m<7.3)continue;const g=u?.63+i()**1.7*2.7:(.058+i()**2*.56)*(s?1.31:1),v=Y(f,p*m),x=u?e.nearest(v.x,v.z).d:m,y=Math.min(g,(x-a-.91)*.54);if(y<.06)continue;const b=y*(.37+i()*.45),w=e.ground(v.x,v.z),k=Z(o?14738914:12239242,.64+i()*.64),M=u?0:Math.floor(i()*(r.length-(o?1:0)))+(o?1:0),_=i()*.54-.27,C=i()*it,S=i()*.72-.36,z=y*(.73+.56*i()),P=Math.max(.31,y*.57),D=Math.hypot(e.ground(v.x+P,v.z)-w,e.ground(v.x,v.z+P)-w)/P;if(D>1.17)continue;const A=O(.19,1.24,D);if(!c[M].add(v.x,w-(.09+.45*A)*b,v.z,_,C,S,y,b,z,k.multiplyScalar(1-.24*A))||!e.course||b<.078)continue;const j=w-(.09+.45*A)*b,R=j+b-w;e.course.stone.addStone(v.x,j,v.z,y,b,z,C),R>.399&&e.course.post({x:v.x,y:w-.12,z:v.z},.73*Math.min(y,z),.12+R,"rock")}for(const l of c)l.finish()}function Wf(e){const t=[],o=[],s=[],n=[],i=st(1276);for(const p of e.hamlet.sites)if(!(!p.chimney||p.seed<.61))for(let d=0;d<32;d++){const u=t.length/3,m=(d+.5*i())/32,g=i(),v=.73+.54*i();for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(...p.chimney),o.push(x,y),s.push(m,g,v);n.push(u,u+1,u+2,u,u+2,u+3)}if(!t.length)return;const a=ht(t,n,null,o);a.setAttribute("parcel",new yt(s,3)),a.boundingSphere.radius+=28;const r=128,h=new Uint8Array(r*r);for(let p=0;p<r;p++)for(let d=0;d<r;d++)h[p+d*r]=Math.round(255*(.56*E(p/16,d/16,7)+.33*E(p/8,d/8,15)+.11*E(p/4,d/4,31)));const c=new ue(h,r,r,_n);c.wrapS=c.wrapT=Jt,c.magFilter=Nt,c.minFilter=Se,c.generateMipmaps=!0,c.needsUpdate=!0;const l=new Pt({uniforms:{billows:{value:c},wind:{value:e.climate.wind},clock:e.lampUniforms.rainClock},depthWrite:!1,transparent:!0,vertexShader:`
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
    `}),f=new ot(a,l);f.renderOrder=2,f.name="Hearths",e.group.add(f)}let Ys;async function Of(){return Ys||(Ys=Bn(await He("/topography/yard.bin","Missing courtyard objects"))),Ys}function Ri(e,t,o){const s=e.ground(t.x,t.z);return Wo(e.details,{x:t.x,z:t.z,y:s,heading:o,cos:Math.cos(o),sin:Math.sin(o)})}function Gf(e,t,o){const s=Ri(e,t,t.heading),{box:n,face:i,beam:a,at:r}=s,h=5979693,c=8478790,l=2696737;e.course?.box(r(0,-.55,0),1.46,1.21,1.45,t.heading,"stone"),n(0,.08,0,1.24,1.25,1.21,6906454),n(0,.73,0,1.16,.11,1.12,2367772);for(const f of[-1,1]){n(0,.796,f*.538,1.445,.164,.292,c),n(f*.578,.796,0,.293,.165,.79,c),n(f*.735,1.217,0,.143,2.81,.173,h),n(f*.735,1.667,0,.18,.262,.241,l),n(f*.735,2.301,0,.135,.142,1.431,c);for(const p of[-1,1])a([f*.735,1.947,0],[f*.735,2.32,p*.474],.078,.075,h),a([f*.735,2.81,0],[f*.735,2.21,p*.812],.112,.103,h);i([-1.07,2.203,f*.894],[1.07,2.203,f*.894],[1.07,2.88,0],[-1.07,2.88,0],5853257),n(0,2.16,f*.882,2.143,.106,.08,h)}n(0,2.87,0,2.198,.115,.149,c),n(0,1.66,0,1.92,.133,.137,c),n(.946,1.53,0,.064,.34,.052,l),n(1.054,1.389,0,.267,.059,.058,c);for(let f=0;f<7;f++)n(.148-f*.03,1.66,0,.025,.165,.165,10783582);a([-.042,1.66,.08],[-.045,.76,.08],.021,.021,11638895),o(1,r(-.32,.865,.49),t.heading+.23,.92,1.16)}function $f(e){e.lampUniforms&&Wf(e);const t=[];if(e.yards){const n=e.texture("/ground/courtyard.webp");n.flipY=!1;const i=new vt({map:n,side:at,alphaTest:.32,vertexColors:!0,alphaToCoverage:!0});i.name="Courtyard objects",i.onBeforeCompile=r=>ft(r,e,1.24);const a={...e,hamlet:null};for(const r of e.yards)t.push(new ae(a,Oo(r),i,94,83,!0))}function o(n,i,a,r,h=1){const c=e.yards?.[n];if(!c)return;const[l,f,p]=c.extent.map(d=>d*r/2e3);t[n].add(i.x,i.y+f,i.z,0,-a,0,l,f,p,Z(16775663,h))}function s(n,i=.026){return n.y=e.ground(n.x,n.z)-i,n}for(const n of e.hamlet.sites){if(n.well&&Gf(e,n.well,o),!t.length)continue;const i=st(n.s*341),{at:a}=Wo(e.details,n),r=n.seed>.51?-1:1;if(n.barn){if(n.seed<.69){const f=n.kind==="stable"?n.a*.53:n.a-.82;o(2,s(a(r*f,0,n.b+.68)),i()*it,.96+.17*i(),1.42),i()>.65&&o(2,s(a(r*f,0,n.b+1.55)),i()*it,.922,1.14)}(n.kind==="stable"||n.seed>.49)&&o(0,s(a(-r*(n.a+1.16),0,n.b-.78),.056),n.heading+.36*i(),.91+.18*i(),1.67);continue}if(!n.present)continue;const h=Rn(e.track,n),c=Ri(e,h.point,h.heading),l=n.kind==="church"?9:n.seed<.54?0:4;for(let f=0;f<l;f++){const d=(f%2?1:-1)*(3.74+Math.floor(f*.5)*.51+.067*i()),u=s(c.at(d,0,.37+.091*i()));e.nearest(u.x,u.z).d>4.78&&o(4,u,it*i(),2.13+.65*i(),1.52+.71*i())}if(n.kind!=="church"){if(n.kind==="gallery"||n.kind==="glazed"||n.seed<.27){const f=n.kind!=="dairy"&&n.kind!=="lime";for(const p of[-1,1]){const d=s(a(p*1.52,0,n.b+(f?1.86:.693)),.022),u=1.46+.47*i();o(3,d,i()*it,u,1.25),d.y+=.179*u,o(4,d,i()*it,1.58*u,2.4)}}i()<.67&&o(1,s(a(n.a+.49,0,n.b+.356)),i()*it,1.02,1.34)}}for(const n of t)n.finish()}const yn=[14012335,13356223,13942947,12175300,15261646,12437414],wn=[9323823,7682864,8802618,6249043,8209969];class Mn extends Cs{constructor(t){super(t),this.finishes=new Map;const o=(n,i,a,r,h=null)=>{const c=n==="pane"?new Mt({vertexColors:!0,side:at,roughness:.146,metalness:.37,envMapIntensity:.81}):new vt({vertexColors:!0,side:at,map:r,normalMap:h,normalScale:new mt(.77,.77)});c.name=n,c.onBeforeCompile=l=>{ft(l,t,.71),Rt(l,t,.26),t.forest||(l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
          outgoingLight+=diffuseColor.rgb*vec3(.078,.088,.103);
          #include <opaque_fragment>
        `))};for(const[l,f]of a)this.finishes.set(l,{type:n,scale:i,mat:c,tint:f})};t.forest||(o("plaster",3.1,yn.map(n=>[n,Z(n,1.96)]),t.texture("/ground/white_plaster_02_diff.webp")),o("thatch",2.45,[[Wt,Z(16772545,1.77)]],t.texture("/ground/thatch_roof_angled_diff.webp"),t.texture("/ground/thatch_roof_angled_nor_gl.webp",!0)),o("gate",1.98,[[bs,Z(15454898,1.38)]],t.texture("/ground/wooden_gate_diff.webp"),t.texture("/ground/wooden_gate_nor_gl.webp",!0)),o("ceramic",3.09,[[Ro,Z(16180955,1.1)]],t.texture("/ground/clay_roof_tiles_03_diff.webp"),t.texture("/ground/clay_roof_tiles_03_nor_gl.webp",!0)),o("tile-old",2.47,[[uo,Z(16767939,1.56)]],t.texture("/ground/roof_tiles_14_diff.webp")),o("pane",2,[[Me,Z(Me,.59)]],null)),o("stone",3.05,[6906454,7696225,10585459].map(n=>[n,Z(14998988)]),t.texture("/ground/old_stone_wall_diff.webp")),o("tile",2.45,wn.map((n,i)=>[n,Z([16773598,13942712,15848372,15192776,16047820][i])]),t.texture("/ground/clay_roof_tiles_diff.webp"),t.texture("/ground/clay_roof_tiles_nor_gl.webp",!0)),o("shingle",2.5,[[5853257,Z(16244414)],[3683120,Z(13220781)],[6249043,Z(16445152)]],t.texture("/ground/roof_slates_02_diff.webp")),o("wood",1.85,[6570545,5321765,6636846,8478790,5979693,6177843,4402468,5912873,6508861,4548181,6566697,7630178,6577748,6116936].map(n=>[n,Z(n,5.9).lerp(Z(15194310),.42)]),t.texture("/ground/weathered_brown_planks_diff.webp"),t.texture("/ground/weathered_brown_planks_nor_gl.webp",!0))}face(t,o,s,n,i){const a=this.finishes.get(i);if(!a)return this.w.details.face(t,o,s,n,i,this.active);const r=a.type+":"+Math.floor(t.x/360)+":"+Math.floor(t.z/360);this.buckets.has(r)||this.buckets.set(r,{pos:[],col:[],idx:[],uv:[],mat:a.mat});const h=this.buckets.get(r),{pos:c,col:l,idx:f,uv:p}=h,d=c.length,u=o.clone().sub(t).cross(s.clone().sub(t)).normalize(),m=new K(u.z,0,-u.x).normalize();m.lengthSq()||m.set(1,0,0);const g=u.cross(m);g.y<0&&g.negate();const v=Math.sin(t.z*.58+t.x*.7),x=(b,w)=>{const k=b.clone().sub(t),M=w*(.93+.07*v);c.push(b.x,b.y,b.z),p.push(k.dot(m)/a.scale+v,k.dot(g)/a.scale),l.push(a.tint.r*M,a.tint.g*M,a.tint.b*M)};let y=c.length/3;if(n&&o.y-t.y>2.5&&(a.type==="plaster"||a.type==="wood"))for(const[b,w]of[[0,.5],[.13,1],[.8,1],[.94,.72],[1,.36]])x(t.clone().lerp(o,b),w),x(n.clone().lerp(s,b),w),b<1&&f.push(y,y+2,y+3,y,y+3,y+1),y+=2;else{const b=a.type==="wood"||a.type==="stone"?.61:.91;x(t,b),x(o,o.y>t.y?1:b),x(s,1),f.push(y,y+1,y+2),n&&(x(n,n.y>t.y?1:b),f.push(y,y+2,y+3))}this.active&&Ue(h,this.active,d,c.length)}finish(){for(const t of this.buckets.values()){const o=new ot(ht(t.pos,t.idx,t.col,t.uv),t.mat);Be(o,t),o.layers.enable(ut),o.name="Building • "+t.mat.name,o.castShadow=o.receiveShadow=!0,this.w.put(o,this.w.forest?this.w.range:955)}this.buckets.clear()}}function Bi(e,t,o){const s=e.details,n=Math.cos(o),i=Math.sin(o),a=(c,l,f)=>new K(t.x+n*c-i*f,t.y+l,t.z+i*c+n*f),r=(c,l,f,p,d,u,m)=>s.box(a(c,l,f),p,d,u,o,m);function h(c,l,f,p,d,u=0){const m=l*.5,g=f*.5,v=a(0,c+p,-g+u),x=a(0,c+p,g-u);for(const y of[-1,1]){const b=a(y*m,c,g),w=a(y*m,c,-g);s.face(b,w,v,x,d),s.beam(b,w,.16,.17,3679257),s.beam(b,x,.15,.13,4861217),s.beam(w,v,.15,.13,4861217),s.face(a(-m,c,y*g),a(m,c,y*g),y>0?x:v,null,u===0?5912873:d)}s.beam(v,x,.15,.16,d)}return{at:a,box:r,roof:h}}function Yf(e,t,o){const s=e.rand,{box:n,roof:i,at:a}=Bi(e,t,t.heading),r=o?6570545:e.forest?8478790:yn[Math.floor(s()*yn.length)],h=o?5853257:e.forest?3683120:wn[Math.floor(s()*wn.length)],c=3.1+s()*1.4,l=3.24+s()*2.2,f=(o?3.7:3.26)+s()*.8;if(e.course?.box(a(0,-2.48,0),2*c+.13,2*l+.13,f+2.48,t.heading,"timber"),n(0,-.96,0,2*c+.13,3.04,2*l+.13,6906454),n(0,f/2+.24,0,2*c,f-.48,2*l,r),i(f,2*c+1.22,2*l+1.34,c*(.76+s()*.32),h,o?.28:s()>.4?.08:2.41),o){for(let v=0;v<2;v++){const x=v?1:-1;n(x*.97,1.79,l+.055,1.89,2.88,.124,5321765),e.details.beam(a(x*.12,.58,l+.14),a(x*1.76,3.1,l+.14),.106,.094,8411707)}for(const v of[-1,1]){n(v*2.02,1.8,l+.085,.19,3.38,.22,4402468);for(const x of[.78,2.95])n(v*1.61,x,l+.19,.68,.069,.032,2631200);for(const x of[-l,-l*.45,0,l*.45,l])n(v*c,f*.5,x,.21,f,.18,5321765)}n(0,3.42,l+.08,4.52,.25,.23,4402468);return}n(-c*.57,f+1.43,-l*.48,.6,3.85,.56,10585459),n(-c*.57,f+3.36,-l*.48,.74,.18,.68,6568226),n(0,1.51,l+.06,1.17,2.15,.16,4402468),n(0,1.98,l+.16,.77,.66,.05,4149588);const p=s()>.45?4548181:6566697,d=e.forest||c>3.64,u=d?c+.41:1.04,m=d?1.79:1.05,g=e.details;g.face(a(-u,2.8,l+m),a(u,2.8,l+m),a(u,3.24,l-.02),a(-u,3.24,l-.02),h),n(0,2.76,l+m,u*2+.04,.155,.135,5321765),n(0,2.78,l+m+.082,u*2+.1,.079,.065,3619897),d&&n(0,.01,l+.78,2*c+.11,.72,1.57,6906454),n(0,f-.19,0,2*c+.12,.11,2*l+.1,14604231),n(0,.61,0,2*c+.15,.125,2*l+.16,10195325);for(const v of[-1,1]){const x=v*(u-.36);if(g.beam(a(x,3.17,l),a(x,2.71,l+m),.102,.1,5321765),d){for(const b of[x,v*.94])n(b,1.55,l+m-.32,.145,2.46,.145,6636846),n(b,2.57,l+m-.32,.23,.165,.22,6636846);n((x+v*.94)/2,1.17,l+m-.32,Math.abs(x)-.94,.118,.145,5321765);for(let b=1;b<11;b++)n(v*(.94+(Math.abs(x)-.94)*b/11),.75,l+m-.32,.107,.82,.057,6636846)}else g.beam(a(x,2.29,l),a(x,2.83,l+m*.8),.095,.095,5321765);const y=v*c*.63;n(y,1.99,l+.05,1.43,1.56,.12,14802120),n(y,1.99,l+.13,1.26,1.39,.06,3229259),n(y,1.99,l+.18,.088,1.42,.041,15327698),n(y,2.22,l+.18,1.28,.074,.04,15327698),n(y,1.18,l+.13,1.68,.125,.31,13287851),n(y,2.83,l+.1,1.6,.09,.21,14802120);for(const b of[-1,1]){n(y+.98*b,2,l+.072,.49,1.55,.09,p);for(const w of[1.43,2.51])n(y+.98*b,w,l+.136,.48,.074,.04,3879977)}n(v*(c+.11),f/2,l-.18,.096,f,.096,5526608),n(v*(c+.62),f,l*.015,.118,.125,2*l+1.36,4473921);for(let b=-1;b<2;b++)n(v*(c+.06),2,b*l*.62,.13,1.49,1.27,14604231),n(v*(c+.14),2,b*l*.62,.068,1.28,1.13,2965313),n(v*(c+.18),2,b*l*.62,.045,1.31,.087,14209206),n(v*(c+.18),2.22,b*l*.62,.045,.066,1.14,14209206),n(v*(c+.14),1.22,b*l*.62,.3,.11,1.46,11182477)}n(0,.35,l+.47,1.8,.24,.92,9734008),n(0,.18,l+(d?1.72:.8),2,.19,.99,9405047)}function Xf(e,t){const{box:o,roof:s,at:n}=Bi(e,t,t.heading),i=e.details,a=5979693,r=3683120;o(0,-.78,0,8.52,3.54,16.3,7696225),o(0,3.45,0,8.24,5.25,16,a);for(let c=0;c<8;c++)o(0,1.1+c*.59,0,8.36,.1,16.09,4139552);s(5.85,10.8,18,5.42,r,2.25);for(const c of[-1,1])for(let l=0;l<5;l++){const f=c*4.29,p=-6.38+l*3;o(f,3.56,p,.11,2.28,1.16,11241316),o(f+c*.09,3.56,p,.12,2.06,1,2238244),o(f+c*.16,3.56,p,.064,2.08,.08,11572329),o(f+c*.16,3.94,p,.064,.08,1.02,11572329)}o(0,6.17,6.2,4.4,11.9,4.4,6177843),o(0,12.25,6.2,5.74,.3,5.74,3547420),o(0,12.02,6.2,5.21,.17,5.21,6636846),o(0,13.07,6.2,4.95,.11,4.95,8478790),o(0,14.48,6.2,5.51,.22,5.51,6636846),o(0,2.52,8.48,2.17,3.32,.19,4402468),o(0,4.39,8.55,2.74,.23,.27,8478790);for(const c of[-1,1]){o(c*1.17,2.52,8.55,.19,3.61,.27,8478790);for(let l=-6;l<=6;l++)o(c*2.39,12.74,6.2+l*.36,.08,.72,.08,6636846),o(l*.36,12.74,6.2+c*2.39,.08,.72,.08,6636846)}o(0,13.43,6.2,4.1,2.18,4.13,2236184);for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++)o(2.28*c,13.46,6.2+l*2.28,.19,2.31,.19,10846810);const h=(c,l,f,p,d)=>{const u=n(c,l+d,f);for(let m=0;m<8;m++){const g=m*it/8,v=g+it/8;i.face(n(c+Math.cos(g)*p,l,f+Math.sin(g)*p),n(c+Math.cos(v)*p,l,f+Math.sin(v)*p),u,null,r)}};h(0,14.55,6.2,4.66,2.22),h(0,15.2,6.2,2.47,11.8);for(const c of[-1,1])for(const l of[-1,1])h(c*2.17,15.04,6.2+l*2.17,.73,3.38);o(0,27.42,6.2,.13,1.83,.13,12560501),o(0,27.78,6.2,1.34,.13,.13,12560501)}function Hf(e,t,o,s){const n=e.details,i=e.track,a=s*(i.width/2+2.85);let r;for(let h=t;h<=o;h+=2.92){const c=i.sample(h),l=Y(c,a);l.y=e.ground(l.x,l.z);const f=1.04+e.rand()*.23;if(n.active=r?e.course?.panel(r,l,f):e.course?.post(l,.083,f,"wood",12,330),n.box([l.x,l.y+.46,l.z],.146,f+.28,.143,c.heading,6636846),r){if(o-t<20&&Math.sin(t*.351)>-.45)for(let p=1;p<13;p++){const d=r.clone().lerp(l,p/13);d.y+=.46,d.x-=s*Math.cos(c.heading)*.075,d.z-=s*Math.sin(c.heading)*.075,n.box(d,.059,1.11+.046*Math.sin(h+p*23),.156,c.heading,6636846)}for(const p of[.45,.9]){const d=new K(0,p,0);n.beam(r.clone().add(d),l.clone().add(d),.066,.136,8478790)}}n.active=null,r=l}}function ls(e,t,o,s){const n=e.details;let i;for(let a=t;a<o;a+=38){if(e.hamlet)for(let f=0;f<5;f++){const p=Y(e.track.sample(a),s*7.04);if(!e.hamlet.clear(p.x,p.z,1.25))break;a+=1.75}const r=e.track.sample(a),h=Y(r,s*7.04);h.y=e.ground(h.x,h.z);const c=7.1+e.rand()*.4;e.course?.post(h,.132,c,"timber"),n.box([h.x,h.y+c*.5-.3,h.z],.225,c+.74,.212,r.heading,6508861),n.box([h.x,h.y+c-.48,h.z],2.42,.15,.14,r.heading,5654847);const l=[];for(const f of[-1,0,1]){const p=Y({...r,...h,bank:0},f,c-(f?.28:0));if(n.box(p,.175,.28,.138,r.heading,6651255),l.push(p),!i)continue;const d=i[f+1],u=[d];for(let m=1;m<=12;m++){const g=d.clone().lerp(p,m/12);g.y-=Math.sin(m/12*Math.PI)*.82,u.push(g)}e.cables.run(u,.021)}i=l}}function Ui(e){const o=new Uint8Array(262144);for(let n=0;n<o.length;n+=4)o.set([108,77,46,255],n);for(let n=0;n<10600;n++){const i=e()*256,a=e()*256,r=.57*Math.sin(it*(3*i+2*a)/256)+.4*Math.cos(it*5*i/256),h=8+e()*41,c=r+(e()-.5)*(n>8700?3.7:1.04),l=Math.sin(c),f=Math.cos(c),p=e()-.5,d=91+e()*154,u=d,m=d*.81+e()*12-5,g=d*.56+e()*17-9;for(let v=0;v<h;v++){const x=v/h,y=Math.floor(i+(l+p*x)*v)&255,w=((Math.floor(a+f*v)&255)*256+y)*4,k=.42+.47*Math.sin(x*Math.PI);o[w]+=(u-o[w])*k,o[w+1]+=(m-o[w+1])*k,o[w+2]+=(g-o[w+2])*k}}const s=new ue(o,256,256);return s.colorSpace=Qt,s.wrapS=s.wrapT=Jt,s.magFilter=Nt,s.minFilter=Se,s.generateMipmaps=!0,s.needsUpdate=!0,s}function Kf(e){const t=st(391),o=Ui(t),s=[[1.24,-.45],[1.63,.18],[1.72,.45],[1.61,.62],[1.75,.7],[1.69,1.02],[1.57,1.28],[1.65,1.32],[1.46,1.68],[1.32,1.97],[1.38,2.01],[1.23,2.26],[1,2.63],[.87,2.86],[.92,2.91],[.67,3.17],[.4,3.48],[.2,3.67],[0,3.73]],n=[],i=[],a=[],r=[],h=32;for(let f=0;f<s.length;f++){const[p,d]=s[f];for(let u=0;u<=h;u++){const m=it*(u%h)/h,g=.042*Math.sin(5*m+d)+.029*Math.cos(11*m-d*2)+.031*Math.sin(17*m+5*d),v=p*(1+g),x=d+p*(.047*Math.sin(3*m+1.6*d)+.024*Math.sin(9*m-d)),y=(.85+g*1.6)*(f<2?.36:f===2?.71:[3,6,9,13].includes(f)?.64:1),b=n.length/3;if(n.push(Math.sin(m)*v+.094*Math.sin(d*1.7),x,Math.cos(m)*v*.94),a.push(y,y,y*(f<4?.81:1)),r.push(u/h*5,x*.77),u<h&&f<s.length-1){const w=b+h+1;i.push(b,b+1,w,w,b+1,w+1)}}}for(let f=0;f<450;f++){const p=[2,4,5,7,8,10,11,14,15][Math.floor(t()*9)],d=it*t(),u=Math.sin(d),m=Math.cos(d),[g,v]=s[p],x=n.length/3,y=g*(1+.042*Math.sin(5*d+v)+.029*Math.cos(11*d-v*2)+.031*Math.sin(17*d+5*v)),b=v+g*(.047*Math.sin(3*d+1.6*v)+.024*Math.sin(9*d-v)),w=.013+.061*t(),k=.08+t()*.26,M=t(),_=t(),C=(t()-.5)*.24;for(const[S,z,P,D]of[[-w,-.066,.07,.63],[C,.19,-k,1.1],[w,-.066,.07,.73]])n.push(u*(y+z)+m*S+.094*Math.sin(v*1.7),b+P,m*(y+z)*.94-u*S),r.push(M+S,_+P),a.push(D,D,D);i.push(x,x+1,x+2)}const c=ht(n,i,a,r),l=new vt({map:o,bumpMap:o,bumpScale:.004,vertexColors:!0,side:at});return new ae(e,c,l,340,155,!0)}function Zf(e){const{track:t,rand:o,details:s}=e,n=Kf(e);for(let i=25;i<t.length;i+=11+o()*30){const a=t.sample(i),r=Y(a,(o()>.5?-1:1)*(14+o()*66));if(e.nearest(r.x,r.z).d<9||e.hamlet?.clear(r.x,r.z,2.4)||e.buildings.some(d=>(r.x-d.x)**2+(r.z-d.z)**2<d.r*d.r))continue;const h=e.ground(r.x,r.z),c=.7+o()*.62,l=c*(1+.14*Math.sin(r.x)),f=o()*it,p=Z(16774879,.84+.34*o());e.hamlet?.rails.clear(r.x,r.z,2.4*c)||(n.add(r.x,h-.17,r.z,0,f,0,l,c,l,p),s.box([r.x,h+2.37*c,r.z],.096,4.79*c,.096,0,6570020))}n.finish()}function Qf(e){for(const t of e.hamlet.sites)e.buildings.push({x:t.x,z:t.z,r:Math.hypot(t.a,t.b)+.91}),e.course?.box({...t,y:t.y-2.2},2*t.a,2*t.b,6,t.heading,t.barn?"timber":"concrete"),t.kind==="church"?Xf(e,t):bf(e,t);Bf(e),$f(e);for(const[t,o,s]of[[26,378,1],[522,936,-1],[1053,1284,-1],[1553,1796,1],[1796,2067,1],[2209,2542,-1]])ls(e,t,o,s);for(const[t,o,s]of[[377,438,-1],[918,980,-1],[1418,1521,1],[2038,2086,-1]])Hf(e,t,o,s);Sf(e),Zf(e)}function Jf(e){const t=new Mn(e),o={...e,details:t};for(const s of e.plots.sites){if(s.kind!=="cabin")continue;const n={...s,heading:s.heading+Math.sign(s.side)*Math.PI*.5};e.buildings.push({x:s.x,z:s.z,r:7}),Yf(o,n,s.s===117||s.s===2090)}t.finish()}function th(e){if(e.buildings=[],e.andes){e.survey&&ff(e);return}if(e.steppe){ls(e,-122,712,-1),ls(e,861,1503,1),ls(e,2504,3549,1),Cf(e,Ui(st(472)));const t=new Mn(e);Mf(e,t),t.finish()}else if(e.forest)Jf(e);else if(e.hamlet){const t=new Mn(e);Qf({...e,details:t}),t.finish()}}function eh(e){const{track:t,details:o}=e,[s,n]=t.gallery,i=st(7429),a=[],r=[],h=[],c=[],l=(C,S,z)=>Y(t.sample(C),S,z),f=C=>5.26+C*.062,p=Math.round((n-s)/6),d=(n-s)/p,u=(C,S,z,P,D,A,F)=>o.box(l(C,S,z),P,D,A,t.sample(C).heading,F),m=(C,S,z,P,D)=>o.beam(l(...C),l(...S),z,P,D),g=(C,S,z,P,D=1,A=[.99,1.04,1.11])=>{const F=l(...C),j=l(...S),R=l(...z),T=l(...P),L=a.length/3,U=.215+i()*.054,B=j.distanceTo(F)*U,I=T.distanceTo(F)*U,q=i(),$=i();for(const[N,V]of[F,j,R,T].entries()){const G=(typeof D=="number"?D:D[N])*(.91+.14*i());h.push(G*A[0],G*A[1],G*A[2]),a.push(V.x,V.y,V.z)}c.push(q,$,q+B,$,q+B,$+I,q,$+I),r.push(L,L+1,L+2,L,L+2,L+3)},v=(C,S,z,P,D=!0)=>{const A=z.map(j=>[C,...j]),F=z.map(j=>[S,...j]);for(let j=0;j<z.length;j++){const R=(j+1)%z.length;g(A[j],F[j],F[R],A[R],P[j])}D&&(g(...A,.79),g(...F,.75))},x=5986128,y=3946804,b=10773293;for(let C=0;C<p;C++){const S=s+C*d,z=S+d,P=C===0||C===p-1,D=(S+z)*.5;e.course?.box(l(D,5.775,-1),1.35,d+.02,6.6,t.sample(D).heading,"concrete"),v(S,z,[[-6.33,f(-6.33)],[7.38,f(7.38)],[7.38,f(7.38)+.57],[-6.33,f(-6.33)+.57]],[[.55,.55,.084,.084],.74,.94,.71],P),v(S,z,[[-6.34,5.34],[-6.09,5.34],[-6.09,5.65],[-6.34,5.65]],[.44,.73,1.2,.82],P);const A=[S,S+.47,(S+z)*.5,z-.47,z],F=5.1,j=[-.58,.19,.64,2.1,4.35,f(F)],R=[.087,.23,.46,.51,.29,.098];for(let T=0;T<4;T++)for(let L=0;L<5;L++){const U=(B,I)=>R[I]*(.42+O(0,1.87,Math.min(A[B]-S,z-A[B]))*.7)*(1+1.23*(1-O(0,6,Math.min(A[B]-s,n-A[B]))));g([A[T+1],F,j[L]],[A[T],F,j[L]],[A[T],F,j[L+1]],[A[T+1],F,j[L+1]],[U(T+1,L),U(T,L),U(T,L+1),U(T+1,L+1)],L===1?[.95,1.04,.87]:void 0)}g([S,6.45,-1],[z,6.45,-1],[z,6.45,f(6.45)],[S,6.45,f(6.45)],.79),v(S,z,[[4.68,-.3],[5.16,-.3],[5.16,.135],[4.68,.125]],[.2,.2,.43,.32],P),v(S,z,[[-5.98,-1.62],[-5.29,-1.62],[-5.29,.19],[-5.98,.19]],[.2,.48,.73,.68],P),m([S,4.635,.008],[z,4.635,.008],.094,.035,2170394),m([S,5.097,.58],[z,5.097,.58],.012,.025,2368290);for(const T of[2.83,2.95])m([S,5.01,T],[z,5.01,T],.072,.075,i()<.36?4797226:x);u(S+3,5.024,2.893,.157,.29,.062,y);for(let T=0;T<6;T++){const L=S+i()*d,U=i()*2.49+.43,B=.017+i()*.088;g([L,5.094,U],[L+B,5.094,U],[L+.71*B,5.094,4.85],[L-.029,5.094,4.85],[.42,.4,.14,.12],[1.09,.92,.79])}u(S+1.46,-6.41,5.44,.47,.12,.19,x),m([S,-6.19,6.13],[z,-6.19,6.13],.044,.053,x),m([S,-6.19,5.84],[z,-6.19,5.84],.033,.036,x),u(S+3,-6.19,5.86,.049,.65,.051,y),C%3===1&&(u(S+3,4.993,2.55,.19,.34,.45,4671812),u(S+3,4.884,2.55,.043,.29,.39,7828838),u(S+3,4.864,2.55,.027,.093,.13,b))}for(let C=0;C<=p;C++){const S=s+C*d,z=C===0||C===p,P=z?.48:.272;if(e.course?.box(l(S,-5.61,-1.56),.66,P*2,6.1,t.sample(S).heading,"concrete"),v(S-P,S+P,[[-5.95,-1.56],[-5.3,-1.56],[-5.23,4.55],[-6.04,4.55]],[.3,[.22,.22,.52,.52],.22,.76]),v(S-P,S+P,[[-6.035,3.54],[-5.23,3.54],[-4.07,4.63],[-6.17,4.63]],[.19,.33,.31,.66]),v(S-P,S+P,[[4.09,5.14],[5.115,3.82],[5.115,5.56],[4.09,5.56]],[.16,.16,.17,.19]),v(S-P,S+P,[[-6.2,f(-6.2)-.43],[5.23,f(5.23)-.43],[5.23,f(5.23)+.01],[-6.2,f(-6.2)+.01]],[[.53,.53,.094,.094],.15,.42,.71]),u(S,-6.19,5.89,.063,.63,.055,y),u(S,5.083,1.486,.033,2.5,.053,2959653),u(S,5.006,2.86,.173,.35,.095,x),u(S,5.036,1.09,.127,.34,.162,2630945),u(S-.089,5.036,1.09,.087,.19,.032,13773067),!z)continue;const D=C===0?-1:1,A=S+P*D,F=A+D*6.4;g([F,7.93,-1.2],[A,6.11,-1.2],[A,6.11,f(6.11)],[F,7.93,1.27],.78),g([A,5.1,-1.2],[S,5.1,-1.2],[S,5.1,f(5.1)],[A,5.1,f(5.1)],.54),g([A,6.11,f(6.11)],[A,7.01,f(7.01)],[F,8.85,1.27],[F,7.93,1.27],.91),g([A,5.1,-1.2],[A,7.01,-1.2],[A,7.01,f(7.01)],[A,5.1,f(5.1)],.66),g([A,5.1,f(5.1)],[A,7.01,f(7.01)],[S,7.01,f(7.01)],[S,5.1,f(5.1)],.84),g([A,7.01,-1.2],[F,8.85,-1.2],[F,8.85,1.27],[A,7.01,f(7.01)],.8),g([S,6.45,-1.2],[A,7.01,-1.2],[A,7.01,f(7.01)],[S,6.45,f(6.45)],.8);for(const j of[-1,1]){const R=j*5.586,T=A+D*.083;u(T,R,1.85,.56,2.1,.056,1579545);for(let L=0;L<4;L++){const U=.85+L*.48,B=(I,q)=>l(T+D*.034,R+j*I,q);o.face(B(-.255,U),B(.255,U+.324),B(.255,U+.538),B(-.255,U+.215),L%2?14801596:14274479)}for(const L of[.873,2.838])u(T+.036*D,R,L,.041,.041,.021,x)}}const w=e.texture("/ground/concrete_layers_diff.webp"),k=e.texture("/ground/concrete_layers_nor_gl.webp",!0),M=new Mt({map:w,normalMap:k,vertexColors:!0,normalScale:new mt(.97,.97),roughness:.82,envMapIntensity:.35,side:at});M.onBeforeCompile=C=>ft(C,e,1.5);const _=new ot(ht(a,r,h,c),M);_.name="DN7C • Avalanche gallery",_.castShadow=_.receiveShadow=!0,_.layers.enable(ut),e.put(_,685)}function Ii(e){const t=[],o=[],s=[],n=[],i=Array.from({length:10},()=>new Ot),a={value:0},r=new Ot,h=new Ot,c=new K;e.disturbStream=(m,g)=>{if(a.value=0,h.w=0,m?.waterLoad){const{x,z:y}=m.location,b=e.creek.nearest(x,y);if(b){c.set(0,0,-1).applyQuaternion(m.rotation);const w=Math.max(.2,Math.hypot(c.x,c.z));r.set(x,y,c.x/w,c.z/w),h.set(b.flowX,b.flowZ,w,nt(m.waterLoad*5))}}const v=m?.splashes;if(v)for(let x=v.length-1;x>=0&&a.value<i.length;x--){const y=v[x],b=g-y.at;b<0||b>2.32||i[a.value++].set(y.x+b*y.flowX*.78,y.z+b*y.flowZ*.78,b,y.strength)}};const l=e.creek.rows,f=l.map(()=>[]);e.stones&&oh(e,l,f);const p=new Mt({roughness:.23,metalness:.025,side:at,vertexColors:!0,envMapIntensity:.46});p.onBeforeCompile=m=>{ft(m,e,.29),Rt(m,e,.71),m.uniforms.spills={value:i},m.uniforms.obstacle={value:r},m.uniforms.channel={value:h},m.uniforms.spillCount=a,m.uniforms.riverField={value:Ze(e)},Object.assign(m.uniforms,e.shallows?.uniforms||{roadReflection:{value:null},roadMatrix:{value:new Ct},reflectionStrength:{value:0}});const g=`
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
      `)},p.defines={USE_UV:1};const d=24,u=e.gorge?174:l.length;for(let m=0;m<l.length;m++){const g=l[m];for(let v=0;v<=d;v++){const x=(v/d*2-1)*(g.radius+.89),y=g.x+g.dx*x,b=g.z+g.dz*x,w=E(y*1.63,b*1.37);let k=nt((E(y*.51,b*.57)-.57)*2.4)*.26,M=0;for(const{offset:C,length:S,w:z}of f[m]){const P=(g.length-S)/z,A=nt((4.1-P)*.227)*nt(P+1.6)*nt(1-Math.abs(x-C)/(z*(1.46+.15*P)));k+=A*(.9+.3*w),M+=A*(.13-.046*P)}k=nt(k);const _=g.y+(w-.5)*(.047+.097*k+.49*g.steep)+M;if(t.push(y,_,b),o.push(Math.max(0,_-e.ground(y,b)),g.steep,k),n.push(x,g.length),m&&v){const C=t.length/3-1;s.push(C-1,C-d-2,C,C,C-d-2,C-d-1)}}if(m%u===0&&m>0||m===l.length-1){const v=ht(t,s,o,n),x=new ot(v,p);x.name=e.gorge?"Bicaz • river":"Păltiniș • stream",x.receiveShadow=!0,e.put(x,e.gorge?324:145),t.splice(0,t.length-(d+1)*3),o.splice(0,o.length-(d+1)*3),n.splice(0,n.length-(d+1)*2),s.length=0}}}function oh(e,t,o){const s=xo(e,3),n={...e,creek:null},i=[4,6,8].map(r=>new ae(n,Oo(e.stones[r]),s,76,42,!0)),a=st(408);for(let r=0;r<t.length;r++){const h=t[r];for(let c=0;c<4;c++){const l=(a()-.5)*1.95,f=(c===1?l:Math.sign(l)*(.73+a()*.55))*h.radius,p=.09+Math.pow(a(),2.03)*(c===1?1.18:c===2?.35:.81),d=h.x+h.dx*f,u=h.z+h.dz*f,m=e.ground(d,u);if(m>h.y+1.57||e.nearest(d,u).d<qi(e)+p)continue;const g=Z(13355183,.46+.6*a()),v=i[Math.floor(a()*3)],x=a()*.12,y=a()*6.28,b=p*(.58+a()*.48);if(v.add(d,m-.07*p,u,x,y,0,p,b,p*(.6+a()*.77),g),m+b>h.y-.09&&m<h.y+.24)for(let w=Math.max(0,r-1);w<Math.min(t.length,r+5);w++)o[w].push({offset:f,length:h.length,w:.06+p*.87})}}for(const r of i)r.finish()}const qi=e=>e.track.width*.5+1.19;function sh(e){const{track:t,details:o}=e,[s,n]=t.bridge,i=qi(e),a=st(3159);ti(e,i+.21,t.width*.5+.478,.158,.57);const r={},h=[],c=[],l=[],f=[],p=(y,b,w)=>Y(t.sample(y),b,w),d=(y,b,w,k,M,_,C)=>o.box(p(y,b,w),k,M,_,t.sample(y).heading,C);function u(y,b,w,k,M,_=.9,C=.67){const S=[y,b,w,k].map(R=>p(...R)),z=h.length/3,P=2+a()*1.76,D=a(),A=a(),F=S[0].distanceTo(S[1])/P,j=S[0].distanceTo(S[3])/P;for(let R=0;R<4;R++){const T=S[R],L=Z(M,(R>1?_:C)*(.84+.31*a()));h.push(T.x,T.y,T.z),c.push(L.r,L.g,L.b),l.push(D+(R===1||R===2?F:0),A+(R>1?j:0))}f.push(z,z+1,z+2,z,z+2,z+3)}function m(y,b,w,k,M,_,C=16774367){const S=[[y,w],[b,w],[b,k],[y,k]];for(let z=0;z<4;z++){const P=S[z],D=S[(z+1)%4];u([...P,M],[...D,M],[...D,_],[...P,_],C,1.04,.59)}u(...S.map(z=>[...z,_]),C,1.08,1.06),u(...S.map(z=>[...z,M]),C,.49,.43)}const g=t.width*.5;m(s-1,n+1,-i-.21,i+.21,-.57,-.077);for(const y of[s-1.11,n+1.11]){m(y-1.5,y+1.5,-i-.48,i+.48,-7,-.32,13287851);for(const b of[-1,1]){const w=b*i;e.course?.box(p(y,w,-.38),.58,.76,1.53,t.sample(y).heading,"concrete"),m(y-.38,y+.38,w-.29,w+.29,-.38,1.08,16776434),m(y-.45,y+.45,w-.32,w+.32,1.078,1.153,12040366);const k=y+(y<s?-.395:.395),M=t.sample(y).heading;d(k,w,.627,.452,.831,.026,16181723);for(let _=0;_<3;_++){const C=.257+_*.245,S=k+(y<s?-.019:.019),z=p(S,w-.217*b,C),P=p(S,w+.217*b,C+.186),D=new K(0,.114,0);o.face(z,P,P.clone().add(D),z.clone().add(D),11478037)}o.box(p(y,w,1.249),.145,.192,.085,M,3681831),d(y-.047,w,1.249,.121,.137,.025,b>0?14956306:16248279)}}for(const y of[-1,1]){const b=y*i;for(let w=0;w<10;w++){const k=s-1+w*2;m(k,k+1.986,y*(g+.49),y*(i+.183),-.12,.158,w%3?16774636:14803667);for(let C=0;C<2;C++){const S=k+C,z=C?3553590:14275518;u([S,y*(g+.478),-.029],[S+.986,y*(g+.478),-.029],[S+.986,y*(g+.478),.153],[S,y*(g+.478),.153],z,1.36,.98)}if(w){const C=k,S=h.length,z=e.course?.box(p(C,b,.158),.17,.166,.92,t.sample(C).heading,"concrete",74,11900);z&&(z.railFace=2),m(C-.083,C+.083,b-.085,b+.085,.158,1.014),Ue(r,z,S,h.length),o.active=z,d(C,b,1.046,.202,.064,.21,6906964),d(C,b,.178,.24,.046,.251,6644562),w%2===0&&d(C,b-y*.096,.835,.035,.126,.069,y>0?14300193:15720143)}const M=k+(w?.083:.27),_=k+2-(w===9?.27:.083);o.active=e.course?.panel(p(M,b,.224),p(_,b,.224),.85,52,7300,"steel"),o.active&&(o.active.railFace=3);for(let C=1;C<=6;C++){const S=k+C*.292;d(S,b,.634,.026,.813,.031,a()<.25?7951410:5658951)}for(const C of[.271,.785,1.043])o.beam(p(M,b,C),p(_,b,C),C>1?.132:.071,C>1?.081:.054,C>1?8666413:7623236),o.beam(p(M,b,C+.035),p(_,b,C+.035),.076,.016,10714713);o.active=null}for(const w of[1.32,i-.66]){const k=y*w;o.beam(p(s,k,-.8),p(n,k,-.8),.079,.77,4669494);for(const M of[-.57,-1.16])o.beam(p(s,k,M),p(n,k,M),.34,.086,5983035)}}const v=new Mt({map:e.texture("/ground/concrete_layers_diff.webp"),normalMap:e.texture("/ground/concrete_layers_nor_gl.webp",!0),vertexColors:!0,side:at,roughness:.72,envMapIntensity:.35});v.onBeforeCompile=y=>ft(y,e,1.34);const x=new ot(ht(h,f,c,l),v);Be(x,r),x.name="Păltiniș • bridge",x.castShadow=x.receiveShadow=!0,x.layers.enable(ut),e.put(x,172),Ii(e)}function Vi(e,t){const o=new Mt({roughness:.27,metalness:.012,vertexColors:!0,side:at,transparent:t,depthWrite:!t,envMapIntensity:.61});return o.forceSinglePass=!0,o.defines={USE_UV:1},o.onBeforeCompile=s=>{ft(s,e,.71),s.uniforms.flowNoise={value:Ze(e)},s.fragmentShader=`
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
      `)},o.customProgramCacheKey=()=>t?"braided falls":"mountain water",o}function nh(e){const{rows:t,pools:o,project:s}=e.cascade,n=[],i=[],a=[],r=[],h=21;let c=-1;for(const f of t){const{u:p,y:d,v:u,grade:m,time:g,width:v,length:x}=f;if(Math.abs(p)<5.36){c=-1;continue}const y=n.length/3,b=O(.12,1,m),w=o.reduce((k,M)=>Math.max(k,1-O(.2,2.18,Math.abs(M.u-p))),0);for(let k=0;k<=h;k++){const M=2*k/h-1,_=1-Math.abs(M),C=E(M*3.1+3.46,x*.57),S=E(M*12.18,x*2.54),z=1-O(.65,1,Math.abs(M)),P=E(.88*M+1.34,.83*x),D=b*(.27*(P-.5)+.081*Math.sin(.82*x+M)),A=s(p-((C-.45)*.41+.3*(P-.33))*b,u+M*(v+.44)+D,d),F=(C-.38)*.33+(S-.5)*.136-.39*(1-z);n.push(A.x,A.y+F,A.z),i.push(M*2.42+D*.28,g);const j=nt(.196+.31*b+.42*C+.92*w+.051*S);if(a.push(b,j,O(0,.31,_)),k&&c>=0){const R=c+k,T=y+k;r.push(R-1,R,T-1,R,T,T-1)}}c=y}const l=new ot(ht(n,r,a,i),Vi(e,!1));l.name="Alpine torrent",l.receiveShadow=!0,l.layers.enable(ut),e.put(l,431)}function ah(e){const{project:t,profile:o}=e.cascade,s=st(83759),n=[],i=[],a=[],r=[];for(const[c,l]of[[11.75,13.71],[19.64,21.97],[29.99,34.02],[41.81,46.84]]){const f=o(l),p=o(c),d=f.y-p.y,u=Math.sqrt(2*d/9.81);for(let m=0;m<23;m++){const g=.81*(m/11-1)+.079*Math.sin(1.13*m+c)+.038*(s()-.5),v=(s()-.5)*.84,x=.011+.095*s()**1.4,y=.085+1.18*s();for(let b=0;b<=32;b++){const w=b/32,k=4*w*(1-w),M=l-(l-c+y)*w-.14*k*Math.cos(4*m),_=f.v+(p.v-f.v)*w+.22*Math.sin(w*5+m)*k,C=(f.width*(1-w)+p.width*w)*(1+.17*Math.sin(m+w*4)),S=f.y-(d+.17)*w*w+.13,z=n.length/3;for(const P of[-1,0,1]){const D=g*C+v*w+P*x*(1+.9*w+.29*Math.sin(b*2.47+m)),A=t(M+.054*Math.sin(.53*b+m+P),_+D,S);if(n.push(...A),a.push(m*1.71+D*2.58,w*u),i.push(.93,1,(P===0?1:.016)*O(-.1,.08,w)*(1-O(.93,1,w))),b&&P>-1){const F=z+P+1;r.push(F-4,F-3,F-1,F-3,F,F-1)}}}}}const h=new ot(ht(n,r,i,a),Vi(e,!0));h.name="White water",h.renderOrder=1,e.put(h,325)}function ih(e){const{pools:t,project:o}=e.cascade,s=st(71048),n=[],i=[],a=[],r=[],h=[];for(const p of t)for(let d=0;d<512;d++){const u=(s()-.5)*p.width*1.64,m=o(p.u-.4*s(),p.v+u,p.y+.13),g=o(p.u-1.6*s(),p.v+u+(s()-.5)*3.9,p.y+.66+3.68*s()).sub(m),v=s(),x=d<41,y=x?.52+.81*s():.009+.044*s()**2,b=x?1.46+.47*s():.42+.69*s(),w=n.length/3;for(const[k,M]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(...m),i.push(k,M),r.push(...g),h.push(v,y,b);a.push(w,w+1,w+2,w,w+2,w+3)}const c=ht(n,a,null,i);c.setAttribute("eject",new yt(r,3)),c.setAttribute("parcel",new yt(h,3)),c.boundingSphere.radius+=6;const l=new Pt({transparent:!0,depthWrite:!1,uniforms:{clock:e.lampUniforms.rainClock},vertexShader:`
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
    `}),f=new ot(c,l);f.name="Spindrift",f.renderOrder=2,e.put(f,154)}function rh(e){const{project:t,profile:o}=e.cascade,s=st(131),n=xo(e,2),i=xo(e,3);for(const h of[n,i])h.roughness=.45,h.envMapIntensity=.56;const a=[2,3,5,7].map(h=>new ae({...e,cascade:null},Oo(e.stones[h]),h===2?n:i,h===2?285:148,115,!0));function r(h,c,l,f){const p=o(h);!f&&p.grade>.85&&(c=Math.sign(c)*Math.max(Math.abs(c),p.width+.46+l*1.09));const d=t(h,p.v+c,p.y);if(e.nearest(d.x,d.z).d<e.track.width*.5+1.4+l*1.35)return;const m=e.ground(d.x,d.z),g=f?Math.max(.15,d.y-m+l*(.21+.53*s())):l*(.53+.67*s());if(f&&g>l*2.35)return;const v=l*(.72+.42*s()),x=Z(f?12635344:14278366,.31+.66*s()),y=l>1.17?0:1+Math.floor(s()*3),b=f?m:m-g*.27;a[y].add(d.x,b,d.z,.63*s()-.29,it*s(),.81*s()-.42,l,g,v,x)}for(const h of[-1,1]){for(let c=6.9;c<69;c+=.18+s()*1.08){const l=.21+1.99*s()**1.69;r(c,h*(o(c).width+l*.81+.84*s()-.45),l,!1)}for(let c=9;c<67;c+=.92+2.01*s())o(c).grade<.75&&r(c,h*(.06+s()*.94)*o(c).width,.38+.92*s(),!0)}for(const[h,c,l]of[[11.75,2.89,1.14],[11.28,3.21,1.33],[12.15,3.46,1.28],[12.42,3.61,1.66],[12.01,4.52,1.79],[11.94,-3.18,1.13],[12.55,-3.25,1.32],[12.78,-3.78,1.54],[13.46,-3.14,1.23],[13.26,4.05,1.35],[13.96,2.73,1.44]])r(h,c,l,!1);for(const h of a)h.finish()}function ch(e){const{project:t,frame:o}=e.cascade,s=(n,i,a,r,h,c,l)=>e.details.box(t(n,i,a),r,h,c,o.heading,l);for(const n of[1,-1]){s(n*5.58,0,-.31,1.08,.67,6.17,5328712),s(n*5.63,0,.026,1.09,.135,6.24,9933959),s(n*5.69,0,-1.34,.33,1.89,3.8,1975076);for(const i of[-1,1])s(n*6.02,1.59*i,-1.32,1.32,2.77,.57,6842206),s(n*6.06,1.59*i,.097,1.46,.12,.66,9210238)}}function lh(e){e.stones&&rh(e),ch(e),nh(e),ah(e),ih(e)}let Xs;async function fh(){return Xs||(Xs=Bn(await He("/topography/wood.bin","Missing woodland scans"))),Xs}function hh(){const t=new Uint8Array(262144),o=st(237);for(let n=0;n<256;n++)for(let i=0;i<256;i++){const a=2*n/256-1,r=2*i/256-1,h=Math.hypot(a,r),c=Math.hypot(a+.096,r-.131)+.046*E(4*a,3*r),l=Math.sin(134*c+Math.sin(17*c+Math.cos(7*c)*.46)),f=h>.92+.045*E(7*a,7*r),p=.79+.32*o()+.21*E(a*28,r*1.3)+.21*E(a*2,r*4)-.19*Math.max(0,l)**3-.084*(Math.cos(14*c)+1),d=c>.2&&Math.sin(Math.atan2(r-.131,a+.096)*8+c*.18)>.999,u=nt(p*(d?.53:1)*(f?.38:1),.2,1.3),m=c>.74?1.12:1;t.set([Math.min(255,176*m*u),132*m*u,94*m*u,255],(n+i*256)*4)}const s=new ue(t,256,256);return s.colorSpace=Qt,s.generateMipmaps=!0,s.magFilter=Nt,s.minFilter=Se,s.needsUpdate=!0,s}function dh(e){const t=st(7241),o=new vt({map:e.texture("/ground/fir_tree_01_bark_diff.webp"),side:at}),s=new vt({map:hh(),side:at});for(const l of[o,s])l.onBeforeCompile=f=>ft(f,e,1.15);const n=new To(.955,1,1,13,2,!0),{uv:i}=n.attributes;for(let l=0;l<i.count;l++)i.setY(l,i.getY(l)*3.49);const a={...e,plots:null},r=new ae(a,n,o,117,65,!0),h=new ae(a,new Dr(1,13),s,117,65),c=new K;for(const l of e.plots.sites){if(l.kind!=="stack")continue;const{x:f,y:p,z:d,heading:u,u:m,v:g,side:v,s:x}=l,y=Math.sign(v),b=.133+t()*.053,w=Math.floor(3.1+t()*3.32),k=Math.floor(1.37/b),M=3.54+t()*.76;e.course?.box(l,2*k*b,M+.03,.17+w*b*1.67,u,"timber");for(const C of[-1,1]){const S=C*M*.33;e.details.box([f-g*S,p+.059,d+m*S],2*k*b+.28,.164,.142,u,5389871);const z=k*b+.05;for(const P of[-z,z]){const D=new K(f+m*P-g*S,p-.08,d+g*P+m*S),A=D.clone().add(new K(.076*m*Math.sign(P),.81+t()*.37,.076*g*Math.sign(P)));e.details.beam(D,A,.115,.126,7886138)}}const _=[];for(let C=0;C<w;C++){const S=k-C;for(let z=0;z<S;z++){const P=(z-.5*(S-1))*b*1.97,D=M+t()*.32-.11,A=b*(.984+.055*t()),F=(t()-.47)*.34,j=.133+A+C*b*1.67,R=t()*it;c.set(f+m*P-g*F,p+j,d+g*P+m*F);const T=.81+.96*t()+.13*C;r.add(c.x,c.y,c.z,Math.PI*.5,-u,R,A,D,A,Z(13350291,T));for(const L of[-1,1]){const U=c.x-g*L*D*.5005,B=c.z+m*L*D*.5005,I=b*(L<0?.973:.935),q=(.63+.59*t())*(C===0?.8:1);h.add(U,c.y,B,0,-u+(L<0?Math.PI:0),R,I,I,1,Z(14866118,q)),L>0&&t()<.104&&_.push([U-g*.005,c.y,B+m*.005])}}}for(const C of _)e.details.box(C,.068,.025,.016,u,x%2?9907478:13289120);if(x%3===0)for(let C=0;C<2;C++){const S=(k*b+.37+.28*C)*y,z=f+m*S,P=d+g*S,D=e.ground(z,P)+b*.8;r.add(z,D,P,Math.PI*.5,-u+.065*C,t()*it,b*.79,3.8,b*.79,Z(15320485));for(const A of[-1,1])h.add(z+A*1.901*Math.sin(-u+.065*C),D,P+A*1.901*Math.cos(-u+.065*C),0,-u+.065*C,0,b*.76,b*.76,1,Z(14796460))}}r.finish(),h.finish()}function uh(e){const o=[["/ground/tree_stump_01_diff.webp","/ground/tree_stump_01_nor_gl.webp"],["/ground/dead_tree_trunk_02_diff.webp","/ground/dead_tree_trunk_02_nor_gl.webp"]].map(([a,r],h)=>{const c=e.texture(a),l=e.texture(r,!0);c.flipY=l.flipY=!1;const f=new Mt({map:c,normalMap:l,vertexColors:!0,normalScale:new mt(.97,.97),roughness:.67,envMapIntensity:.35});f.onBeforeCompile=d=>ft(d,e,.71);const p=Oo(e.wood[h]);return new ae(e,p,f,72,48,!0)}),s=st(8141),{track:n}=e,i=[116,344,625,969,1212,1501,1837,2104,2280,2501,2637,2961,3068];for(let a=5;a<n.length;a+=1.75+2.71*s()){const r=i.some(l=>Math.abs(a-l)<31);if(!r&&s()>.44)continue;const h=n.sample(a),c=s()<.5?-1:1;for(let l=0;l<(r?3:1);l++){const f=.59+.71*s(),p=s()<(r?.18:.53),d=n.width*.5+1.91+s()**1.45*12+(p?2.36:0),u=Y(h,d*c,0,4*s()-2);if(e.plots.clear(u.x,u.z,p?1.86*f:.41*f)||e.nearest(u.x,u.z).d<n.width*.5+1.25+(p?2.3:.7)*f)continue;const m=e.ground(u.x,u.z),g=p?1:0,v=e.wood[g],x=p?-h.heading+Math.PI*.5+(s()-.5)*1.13:s()*it,[y,b,w]=v.extent.map(k=>k*f/2e3);o[g].add(u.x,m+(p?.102:.043)*f,u.z,0,x,0,y,b,w,Z(s()<.48?13952435:16379604,.62+.64*s()),1)}}for(const a of o)a.finish()}function ph(e){dh(e),e.wood&&uh(e)}function mh(e){for(const t of e.control?.bays||[])t.awning&&(t.awning==="double"?(Hs(e,t,-2.14,-.043,13287843,9848882),Hs(e,t,1.66,.018,14145222,4214622)):Hs(e,t,.48,-.115,15131091,6976104))}function Hs(e,t,o,s,n,i){const a=e.details,r=st(t.s*125+Math.round(100*o)),h=Y(t,9.23,0,o);h.y=e.ground(h.x,h.z);const c=t.heading+s,l={...h,heading:c},f=(w,k,M)=>Y(l,w,k,M),p=(w,k)=>{const M=f(w,0,k);return M.y=e.ground(M.x,M.z)-.036,M},d=1.49+.12*r(),u=2.24+.084*r(),m=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([w,k])=>f(d*w,u,d*k)),g=f(.058,3.187+.23*r(),-.046),v=8486520;a.active=e.course?.box(h,2*d,2*d,g.y-h.y,c,"sign",38,828);for(const[w,k]of m.entries()){const M=m[(w+1)%4],_=k.clone().lerp(h,.043),C=p((w===0||w===3?-1:1)*d*.956,(w<2?-1:1)*d*.956);a.beam(C,_,.053,.054,v),a.box(C,.145,.154,.145,c,4736065),a.beam(k,M,.054,.084,v),a.beam(k,g,.049,.051,v);const S=k.clone().lerp(C,.238);a.beam(S,k.clone().lerp(M,.154),.037,.041,v),a.beam(S,k.clone().lerp(m[(w+3)%4],.154),.037,.041,v);const z=.873+.098*r(),P=(F,j)=>{const R=F.clone();return R.y-=j,R},D=21;let A;for(let F=0;F<=D;F++){const j=F/D,R=4*j*(1-j),T=R*(.046+.014*Math.sin(37*j+w*7)+.008*Math.sin(115*j)),L=P(k.clone().lerp(M,j),T*.8),U=P(L.clone().lerp(g,.51),.111*R+T),B=P(L,.22+.013*Math.sin(F*1.77)),I=P(B,.064);if(A){const q=Z(n,z+.062*Math.sin(F*2.39));a.face(A.mid,U,g,null,q),a.face(A.hem,L,U,A.mid,q),a.face(A.edge,B,L,A.hem,q.multiplyScalar(.893)),a.face(A.fold,I,B,A.edge,i)}A={hem:L,mid:U,edge:B,fold:I}}a.beam(k,g,.023,.025,i)}a.active=null;const x=p(-.7,0),y=x.y+.835,b=(w,k,M)=>{const _=f(w,0,M);return _.y=y+k,_};a.active=e.course?.box(x,.78,2.1,1.16,c,"wood",27,524),a.box(b(-.7,0,0),.78,.084,2.1,c,7755315);for(const w of[-.84,.84])for(const k of[-1,1])a.beam(p(-.7-k*.32,w),b(-.7+k*.27,0,w),.075,.064,6047796);for(const w of[-.51,.21]){a.box(b(-.73,.135,w),.56,.161,.638,c,6373926);for(const k of[.11,.213])a.box(b(-1.02,k,w),.037,.067,.65,c,11768669);for(let k=0;k<4;k++){const M=w+.147*(k-1.5),_=.125+.092*r();a.box(b(-.794,.214+_*.5,M),.119,_,.118,c,k===1?6829338:10440475),a.box(b(-.794,.219+_,M),.12,.025,.119,c,11965777),a.box(b(-.855,.228+_*.48,M),.008,.063,.078,c,14339227)}}a.box(b(-.59,.281,.781),.156,.473,.155,c,i),a.box(b(-.59,.552,.781),.133,.075,.133,c,12104613),a.active=null}function gh(e){const{track:t}=e;t.layby?t.dress?.(e):(N1(e),t.gallery&&!e.gorge&&eh(e),e.cascade&&lh(e),e.alpine&&mh(e),e.gorge?(u1(e),b1(e),h1(e),Vc(e),Ii(e)):t.bridge&&sh(e),t.bridge&&e.forest&&ph(e),th(e),e.steppe&&(l1(e),a1(e),c1(e)))}const Ni=[[167,1,3],[544,1,5],[808,-1,3],[1414,1,3],[1812,-1,4],[2191,1,4],[2440,1,3],[2602,1,4,"ivory"],[2880,1,5,"double"],[3111,1,4]],xh={circunvalar:[[46,1,4],[178,1,3],[352,-1,3],[590,1,4],[826,-1,5],[978,1,3],[1290,-1,3],[1552,1,4],[1830,-1,3],[2061,1,4],[2410,-1,3],[2676,1,4],[2925,-1,4],[3175,1,4],[-109,1,4]],balea:Ni.map(([e,t,o])=>[e,t,o]),santa:[[61,1,3],[218,-1,2],[403,-1,3],[678,-1,4],[963,-1,3],[1102,1,4],[1330,-1,3],[1570,-1,2],[1789,1,4],[2006,-1,3],[2288,1,4],[2583,-1,3],[2669,-1,4],[2875,1,4],[3053,1,4],[-109,-1,3]],bicaz:[[129,1,4],[252,-1,3],[561,1,4],[704,1,3],[828,-1,5],[910,1,3],[1117,-1,4],[1323,-1,5],[1571,-1,3],[2007,1,4],[2610,1,3],[2896,1,4]],dobrogea:[[63,-1,4],[223,1,3],[460,-1,2],[591,-1,5],[926,1,5],[1148,1,2],[1336,-1,3],[1501,1,4],[1664,-1,3],[1887,1,4],[2219,1,4],[2372,-1,5],[2746,-1,3],[3221,1,4],[-109,-1,3]],apuseni:[[39,1,3],[148,-1,4],[229,1,3],[445,1,4],[574,-1,4],[765,1,5],[1134,-1,3],[1283,1,3],[1473,-1,4],[1794,1,5],[1922,-1,2],[2139,1,4],[2402,-1,4],[2689,-1,3],[2893,1,4],[3015,1,3],[3169,1,4],[3307,-1,5],[-117,1,3]]};function vh(e){const t=st(e.length+77),o=[];for(let s=60+80*t();s<e.length-150;s+=190+150*t()){const n=e.notes.find(a=>a.s>s-70&&a.s<s+70),i=n?n.dir==="right"?-1:1:t()<.5?-1:1;o.push([Math.round(n?n.s-6:s),i,3+Math.floor(t()*2.4)])}return[...o,[-109,1,4]]}const ya=.655,ve=25,wa=12,Ei=(e,t)=>(e.x-t.x)**2+(e.z-t.z)**2,bh=[-1,1,ve,-ve,ve-1,ve+1,-ve-1,-ve+1];function Ma(e,t,o,s,n=.47){const i=e.near(t,o);if(!i)return!1;for(const a of i){if(a.y+a.h<s+.076||a.y>s+1.79)continue;const r=t-a.x,h=o-a.z;if(a.radius){if(r*r+h*h<(a.radius+n)**2)return!0}else if(Math.abs(r*a.co+h*a.si)<a.a+n&&Math.abs(h*a.co-r*a.si)<a.b+n)return!0}return!1}function yh(e,t,o,s){const n=t.ground,i=new Array(ve*wa);for(let a=0;a<ve;a++){const r=(a-12)*ya,h=e.edge?.(o+r,s)??e.width*.5,c=e.sample(o+r),l=Math.cos(c.heading),f=Math.sin(c.heading);for(let p=0;p<wa;p++){const d=h+2.285+p*ya;if(1-s*c.curvature*d<.62)continue;const u=c.x+s*l*d,m=c.z+s*f*d,g=n(u,m);if(t.traffic?.(u,m)||!Number.isFinite(g)||g<c.y-1.6||g>c.y+5||Ma(t,u,m,g))continue;const v=(n(u+.216,m)-n(u-.216,m))/.432,x=(n(u,m+.216)-n(u,m-.216))/.432,y=Math.hypot(v,x);if(y>.68)continue;const b=a+ve*p;i[b]={i:a,j:p,n:b,x:u,y:g,z:m,slope:y,sx:v,sz:x,links:[]}}}for(const a of i)if(a)for(const r of bh){const h=i[a.n+r];if(!h||Math.abs(h.i-a.i)>1||Math.abs(h.y-a.y)>.414)continue;const c=Ei(a,h);if(c>1.55||Math.abs(a.y-h.y)>.61*Math.sqrt(c))continue;const l=(a.x+h.x)*.5,f=(a.z+h.z)*.5,p=(a.y+h.y)*.5;Math.abs(n(l,f)-p)>.179||Ma(t,l,f,p,.345)||a.links.push(h.n)}return i}function wh(e,t){if(t.room!==void 0)return t.room;let o=0;const s=[t],n=new Set([t.n]),i=[0];for(let a=0;a<s.length;a++){const r=s[a],h=r.x-t.x,c=r.z-t.z;if(h*h+c*c>4.67**2){for(let l=0;l<12;l++)Math.abs(h*Math.cos(l*Math.PI/12)+c*Math.sin(l*Math.PI/12))>4.67&&(o|=1<<l);if(o===4095)return t.room=!0}if(!(i[a]>=10))for(const l of r.links)n.has(l)||(n.add(l),s.push(e[l]),i.push(i[a]+1))}return t.room=!1}function Mh(e,t,o,s,n,i,a){const r=yh(e,t,o,s),h=st(i),c=[],l=r.filter(p=>p&&p.j<=4&&p.slope<.51&&p.links.length>=3&&Math.abs(p.i-12)<10),f=e.sample(o);for(let p=0;p<n;p++){const d=12+(p-(n-1)*.5)*1.76,u=h()*1.97;let m=1/0,g;for(const v of l){const x=(v.i-d)**2+(v.j-u)**2*1.7+v.slope*3.25+h()*.78;x>=m||c.some(y=>Ei(v,y)<.868**2)||wh(r,v)&&(g=v,m=x)}if(!g||m>46)break;c.push(g)}return{s:o,side:s,nodes:r,homes:c,seed:i,desk:a,x:f.x,z:f.z,y:f.y,ox:s*Math.cos(f.heading),oz:s*Math.sin(f.heading)}}function kh(e,t){const o=e.id==="balea"?1:-1,s=[[4.8,1,3,"start"],[14.8,o,3],...xh[e.id]||(e.andes?vh(e):[]),[-10,1,4],[e.length+6.6,o,3,"finish"]],n=[],i=[];for(const[a,r,h,c]of s){const l=a<0?e.length+a:a,f=e.length*8147+(l+41)*57+r*26819;let p;for(const u of c?[0,1.6,-1.6]:[0,6,-6,12,-12,21,-21]){const m=Mh(e,t,l+u,r,h,f,c);if((!p||m.homes.length>p.homes.length)&&(p=m),p.homes.length===h)break}if(p.homes.length<(c?1:2))continue;p.ids=[];const d=st(f+27003);for(let u=0;u<p.homes.length;u++){const m=p.homes[u],g=i.length;p.ids.push(g),i.push({id:g,group:n.length,home:m.n,seed:Math.floor(d()*1e8),yaw:Math.atan2(-p.ox,-p.oz)+r*(.4+d()*.44),role:c&&u===0?c:u===1&&d()<.52?"camera":d()<.48?"wave":"watch",step:d(),pace:4.29+1.44*d(),late:.052+.117*d()})}n.push(p)}return{groups:n,people:i}}function zh(e){const t=e.survey&&!e.alpine,o=t?new po(e.loader).load(e.steppe?"/env/steppe-sky.webp":"/env/meadow-sky.webp"):e.survey?null:new po(e.loader).load("/env/ridges.webp");o&&(o.wrapS=Jt,t||(o.colorSpace=Qt));const s=new Pt({defines:e.survey?{OPEN_SKY:1}:{},uniforms:{landscape:{value:o},capture:{value:0},breeze:e.lampUniforms.rainClock,skyLight:{value:e.scene.environment},skySun:{value:new K(...No(e.track)).normalize()},opening:{value:0},night:{value:e.climate.night?1:0},dusk:{value:e.climate.sunAt?1:0},overcast:{value:e.climate.overcast||0},haze:{value:e.scene.fog.color},altitude:{value:e.alpine?.039:.078},climate:{value:e.alpine?.65:e.forest?.84:.08},axis:{value:e.alpine?.19:.25},daylight:{value:e.alpine?0:e.forest?.5:1}},vertexShader:`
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
    `,side:kn,depthWrite:!1,depthTest:!0,toneMapped:!1});e.survey&&!e.alpine&&(s.defines.PLATEAU=1),e.forest&&!e.track.layby&&(s.defines.FOREST_SUN=1,e.updateSky=()=>{s.uniforms.opening.value=e.climate.opening||0});const n=new ot(new Qa(1,32,18),s);n.layers.enable(ut),e.captureSky=i=>{s.uniforms.capture.value=i?1:0},n.frustumCulled=!1,n.renderOrder=900,e.group.add(n)}function Sh(e,t,o,s,n){const i=O(.6,6,s+e.track.startAltitude);return s+.09*n+i*(1.71*n+.62*(E(t*.044,o*.053)-.5))}const _h=xi+`
  uniform sampler2D bleached,soilDetail,soilN;
  uniform float seaLevel;
`,Ch=`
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
`;function Ph(e,t){e.map=t.texture("/ground/withered_grass_diff.webp"),e.normalMap=t.texture("/ground/withered_grass_nor_gl.webp",!0),e.normalScale.set(.66,.66);const o={bleached:{value:t.texture("/ground/grass_ground_diff.webp")},soilDetail:{value:t.texture("/ground/grass_path_3_diff.webp")},soilN:{value:t.texture("/ground/grass_path_3_nor_gl.webp",!0)},heathNoise:{value:Ze(t)},localLand:{value:gi(t)},seaLevel:{value:t.waterLevel}};e.onBeforeCompile=s=>{ft(s,t),Rt(s,t),Object.assign(s.uniforms,o),s.fragmentShader=_h+s.fragmentShader.replace("#include <map_fragment>",Ch).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 sampled=mix(texture2D(normalMap,root).xyz,texture2D(soilN,soil).xyz,bare)*2.-1.;
        sampled.xy*=normalScale;
        normal=normalize(tbn*sampled);
      `)},e.customProgramCacheKey=()=>"razim-fields"}const Ah=xi+`
  uniform sampler2D debrisMap,mossMap,cragMap,cragN;
  vec3 limestoneAt(sampler2D stone,vec3 p,vec3 blend){
    return texture2D(stone,p.zy).rgb*blend.x+
      texture2D(stone,p.xz).rgb*blend.y+texture2D(stone,p.xy).rgb*blend.z;
  }
`,Dh=`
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
`;function jh(e,t){e.map=t.texture("/ground/leafy_grass_diff.webp"),e.normalMap=t.texture("/ground/leaves_forest_ground_nor_gl.webp",!0),e.normalScale.set(.79,.79);const o={debrisMap:{value:t.texture("/ground/leaves_forest_ground_diff.webp")},mossMap:{value:t.texture("/ground/mossy_rock_diff.webp")},cragMap:{value:t.texture("/ground/marble_cliff_06_diff.webp")},cragN:{value:t.texture("/ground/marble_cliff_06_nor_gl.webp",!0)},heathNoise:{value:Ze(t)},localLand:{value:gi(t)}};e.onBeforeCompile=s=>{ft(s,t),Rt(s,t),Object.assign(s.uniforms,o),s.fragmentShader=Ah+s.fragmentShader.replace("#include <map_fragment>",Dh).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 scan=mix(texture2D(normalMap,root).xyz,limestoneAt(cragN,strataG,blendG),rock)*2.-1.;
        scan.xy*=normalScale;
        normal=normalize(tbn*scan);
      `)}}function Th(e){return{mineral:{value:e.texture("/ground/forest_leaves_02_diff.webp")},mineralN:{value:e.texture("/ground/forest_leaves_02_nor_gl.webp",!0)},loam:{value:Ze(e)}}}function Fh(e,t){Object.assign(e.uniforms,t),e.fragmentShader=`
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
    `)}const ka={pos:3,col:3,uv:2,norm:3,yard:4};function Lh(e,t,o){if(e===t)return o;const s=e.pos.length/3;for(const n in ka){const i=t[n],a=e[n];if(!i?.length)continue;const r=ka[n],h=o*r;for(let c=0;c<r;c++)a.push(i[h+c])}return s}function za(e,t,o,s,n,i,a,r){if(!n&&!a){e.push(t,o,s);return}const h=n?i*n.ratio:0,c=n?n.ids[h+1]:o;if(a){const{ratio:l,ids:f}=a;for(let p=r*l;p<(r+1)*l;p++)e.push(c,f[p+1],f[p])}else e.push(c,s,t);if(n)for(let l=h+1;l<h+n.ratio;l++)e.push(n.ids[l],n.ids[l+1],s)}function Wi(e,t){for(const{i:o,j:s,n,base:i,batch:a}of e.values()){let c=function(u,m){const g=e.get(t(o+u,s+m));if(!g||g.n<=n)return;const v=g.n,x=v/n,y=u+m<0,b=u<0?v:m<0?v*(v+1):0,w=u?v+1:1,k=[];for(let M=0;M<=v;M++){const _=y?M:v-M;M%x===0?k.push(i+(u>0?n:m>0?n*r:0)+_/x*(u?r:1)):k.push(Lh(a,g.batch,g.base+b+_*w))}return{ids:k,ratio:x}};const r=n+1,{idx:h}=a,l=c(-1,0),f=c(0,-1),p=c(1,0),d=c(0,1);for(let u=0;u<n;u++)for(let m=0;m<n;m++){const g=i+m+u*r,v=g+r;za(h,g,v,g+1,m===0&&l,u,u===0&&f,m),za(h,v+1,g+1,v,m===n-1&&p,n-u-1,u===n-1&&d,n-m-1)}}}function Rh(e){const t=e.width*.5,o=e.id==="balea",s=e.id==="santa",n=e.sample(0),i=e.sample(e.length),a=o?Ni.map(([f,p,,d],u)=>({...e.sample(f),s:f,side:p,awning:d,reach:7.85+.48*Math.cos(u*23),span:7.84+Math.sin(u*37)})):[];function r(f){for(const p of a)if(f.lateral*p.side>0&&Math.abs(f.s-p.s)<26)return p}function h(f,p){for(const d of a)if(Math.abs(f-d.x)<42&&Math.abs(p-d.z)<42)return!0;return Math.abs(f-n.x)<55&&Math.abs(p-n.z)<55||Math.abs(f-i.x)<55&&Math.abs(p-i.z)<55}function c(f){const p=r(f);if(p)return Math.max(f.d-t-p.reach,Math.abs(f.s-p.s)-p.span);const d=f.s>e.length*.5,u=f.s-(d?e.length:0),m=f.lateral>0,g=m?s?6.27:6.74:o?3.11:s?4.8:5.86,v=d?18:m?23:19,x=d?29:m?23:24;return Math.max(f.d-t-g,-u-v,u-x)}function l(f,p,d,u){if(!h(f,p))return d;const m=u(f,p),g=m.d-t;if(g<.72)return d;const v=O(.72,1.56,g)*(1-O(.03,o?7:4,c(m))),x=r(m);if(x){const y=Math.max(0,g-1.6),b=m.y-.096+.236*y+.115*Math.sin(m.s*.61+g*.72),w=x.awning?O(1.75,4.1,g)*(1-O(5.48,7.23,Math.abs(m.s-x.s))):0;return et(d,et(b,x.y+.47+.024*y,w),v)}return et(d,m.y-.099+.008*g,v)}return{nearby:h,extent:c,grade:l,bays:a}}const dt=48,zt=(e,t)=>e*32768+t;function Bh(e){const{track:t,alpine:o,forest:s,survey:n}=e,i=[],a=new Map,r=new Map,h=t.layby?100:fs+26;for(let x=-h;x<t.length+h+12;x+=4)i.push(t.sample(x));const c=t.width*.5,l=s&&t.bridge?Rr(t):null,f=t.id==="apuseni"&&!t.layby;function p(x,y){const b=zt(x,y);let w=r.get(b);if(w)return w;const k=x*dt,M=y*dt;let _=1/0,C=0,S=0,z=0,P=0;for(let D=0;D<i.length;D+=3){const A=i[D],F=A.x-k,j=A.z-M,R=F*F+j*j;_=Math.min(_,R);const T=1/(R+2500),L=T*T;C+=A.x*L,S+=A.y*L,z+=A.z*L,P+=L}return w={x:C/P,y:S/P,z:z/P,d:Math.sqrt(_)},r.set(b,w),w}function d(x,y){const b=zt(x,y);if(a.has(b))return a.get(b);const w=(x+.5)*16,k=(y+.5)*16,M=[];let _=1/0;for(let S=0;S<i.length;S++){const z=i[S],P=(z.x-w)**2+(z.z-k)**2;P<_&&(_=P)}const C=(Math.sqrt(_)+(o?57:28))**2;for(let S=0;S<i.length-1;S++){const z=i[S];(z.x-w)**2+(z.z-k)**2<C&&M.push(S)}return a.set(b,M),M}function u(x,y){let b=1/0,w=0,k=0;for(const D of d(Math.floor(x/16),Math.floor(y/16))){const A=i[D],F=i[D+1],j=F.x-A.x,R=F.z-A.z,T=nt(((x-A.x)*j+(y-A.z)*R)/(j*j+R*R||1)),L=(x-A.x-T*j)**2+(y-A.z-T*R)**2;L<b&&(b=L,k=D,w=T)}const M=i[k],_=i[k+1],C=x-et(M.x,_.x,w),S=y-et(M.z,_.z,w),z=Math.sqrt(b),P=C*(M.z-_.z)+S*(_.x-M.x)<0?-z:z;return{d:z,dx:C,dz:S,lateral:P,y:et(M.y,_.y,w)+et(M.bank||0,_.bank||0,w)*P,s:-h+(k+w)*4}}function m(x,y){if(!o){const P=E(x*.016+.46*y*.01,y*.012)-.5;return e.steppe?Sh(e,x,y,n(x,y),P):n(x,y)+3.6*P+1.6*(E(x*.044,y*.053)-.5)}if(n.incise)return n(x,y)+n.incise(x,y);const b=x+32*E(x*.004,y*.003),w=E(b*.009+y*.007,y*.024),k=1-2*Math.abs(w-.48),M=E(x*.015-y*.012,y*.014),_=E(x*.065,y*.065),C=n(x,y),S=O(40,460,C),z=1-Math.abs(2*E(b*.022-y*.015,y*.013+7)-1);return C+(k-.59)*(9+31*S)+(M-.5)*(7+12*S)+(_-.5)*(3.2+6*S)+(z-.59)*S*32}function g(x,y,b){const w=b+31,k=w*w;let M=0,_=0;for(const C of d(Math.floor(x/16),Math.floor(y/16))){const S=i[C],z=x-S.x,P=y-S.z,D=z*z+P*P;if(D>=k)continue;const A=1-D/k,F=A*A*A/((D+55)*(D+55)),j=.72*z-.284*P;M+=F*(S.y+j),_+=F}return M/_}function v(x,y){if(n&&e.farFromRoad(x,y))return m(x,y);const b=Math.floor(x/dt),w=Math.floor(y/dt),k=x/dt-b,M=y/dt-w,_=p(b,w),C=p(b+1,w),S=p(b,w+1),z=p(b+1,w+1),P=et(et(_.d,C.d,k),et(S.d,z.d,k),M),D=P<100?u(x,y):null,A=D?D.d:P,F=A-c,j=et(et(_.y,C.y,k),et(S.y,z.y,k),M),R=x-et(et(_.x,C.x,k),et(S.x,z.x,k),M),T=E(.117*x,.117*y)-.5,L=E(.031*x+22,.031*y)-.5,U=E(.008*x+51,.008*y)-.5,B=E(.002*x,.002*y)-.5;let I=j;if(o){if(I+=Math.max(-205,Math.min(245,.66*R)),I+=(B*134+U*87+L*21+T*4)*O(4,170,A),I+=Math.abs(R)*.16*O(95,480,Math.abs(R)),n){const V=m(x,y),G=et(et(_.z,C.z,k),et(S.z,z.z,k),M),H=j-n(x-R,G),W=V+H*(1-O(88,341,A));if(I=et(I,W,O(24,128,A)),D&&A<77&&F>1.92){const X=g(x,y,A),J=1-Math.abs(2*E(.089*x-.11*y,.077*y+.014*x)-1),tt=T*2.83+(J-.57)*1.32+L*6.6+U*8.46,Q=X+tt*O(4,26,A);I=et(Q,I,O(14,77,A))}}}else if(n){const V=j+(B*23+U*26+L*6.4+T*.95)*O(4,67,A);if(I=e.steppe?et(j+.18*(V-j),m(x,y),O(14,101,A)):et(V,m(x,y),O(18,114,A)),f&&R<0&&A<97){const G=bn(y)*O(0,14,-R)*(1-O(53,97,A)),H=(.18+.09*U+.055*L)*Math.max(0,A-c-2);I=et(I,Math.min(I,j-H+1.86*L),G)}}else I+=(B*63+U*(s?48:32)+L*(s?12:5)+T*(s?2.8:.65))*O(2,115,A),I+=O(70,530,A)*(s?105:65),l&&(I=l(x,y,I));if(D&&e.gorge)return Ur(D,I,F,T,L,U);if(!D||F>=49)return I;const q=Math.max(0,F-(o?2.02:e.creek?1.83:1.55)),$=nt((D.dx-D.dz*.46)/Math.max(.5,A)*1.45,-1,1);let N=D.y-.095;if(o){const V=$*($>0?1.02:.78)+.07;if(N+=q*V+O(0,7,q)*(1.7*T+L*3.6+U*4.8),t.gallery&&D.lateral>0){const[G,H]=t.gallery,W=O(-6,-1,Math.min(D.s-G,H-D.s));if(W>0){const X=O(7.21,10.22,A),J=Math.max(N,D.y+5.73+1.23*T+L);N=et(N,et(D.y-.23,J,X),W*(1-O(11,16,A)))}}if(n){const G=et(N,I,O(3.13,13.2,F));if(!n.incise||q<.11)return G;const H=G-.26*x+.11*y,W=.73*y+.46*x,X=E(H*.46+U,W*.229+L),J=E(H*.18+.59*X,W*.62+.48*L),tt=E(H*1.14+.27*J,W*1.47+.86*X),Q=(X-.48)*1.26+(J-.5)*.81+(tt-.53)*.48,lt=1-Math.abs(2*X-1),ct=O(.6,.81,lt)-.26,St=.61+.46*$,pt=O(.18,3.8,q)*(1-O(21,46,q)),_t=1.16+.84*E(x*.046,y*.038),kt=Q+.71*ct+.52*(O(.44,.55,J)-.5);return G+kt*pt*St*_t}}else if(s){if(N+=q*(.15+.68*L+.72*U)+O(0,3,q)*(.72*T+L*1.6)-.18*O(.1,1,q),e.creek){const V=Ir(D.s,D.lateral,q);N+=V*(.9+.34*L)+.37*O(.1,1.3,V)*T;const G=O(12,48,F);return et(N,I,G)}}else N+=q*(.02+.14*U+.1*L)+O(0,3,q)*(.16*T+.46*L)-.24*O(.1,1,q),f&&D.lateral<0&&(N-=q*.19*bn(y));return et(N,I,O(o?8:6,49,F))}return{elevation:v,nearest:u,coarse:p}}function Oi(e,t){const o=new Map,s=new po(e.loader);t.addEventListener("dispose",()=>{for(const n of o.values())n.dispose();o.clear()}),e.texture=(n,i=!1)=>{if(o.has(n))return o.get(n);const a=globalThis.document?.createElementNS?s.load(n):new Br;return i||(a.colorSpace=Qt),a.wrapS=a.wrapT=Jt,a.anisotropy=4,o.set(n,a),a}}function Uh(e){const t=new vt({vertexColors:!0});if(Oi(e,t),e.gorge)return jh(t,e),t;if(e.steppe)return Ph(t,e),t;if(e.survey&&!e.alpine)return Nc(t,e),t;const o=e.forest?e.texture("/ground/mossy_rock_diff.webp"):e.texture("/ground/cliff_side_diff.webp"),s=e.forest?e.texture("/ground/mossy_rock_nor_gl.webp",!0):e.texture("/ground/cliff_side_nor_gl.webp",!0),n=e.forest?null:e.texture("/ground/aerial_grass_rock_diff.webp"),i=e.forest?Th(e):null,a=e.survey?Ec(e):null;return t.map=e.forest?e.texture("/ground/leaves_forest_ground_diff.webp"):e.alpine?n:e.texture("/ground/grass_ground_diff.webp"),t.normalMap=e.forest?e.texture("/ground/leaves_forest_ground_nor_gl.webp",!0):e.alpine?e.texture("/ground/aerial_grass_rock_nor_gl.webp",!0):e.texture("/ground/grass_ground_nor_gl.webp",!0),t.normalScale.setScalar(.81),t.onBeforeCompile=r=>{if(ft(r,e),Rt(r,e),Object.assign(r.uniforms,{bedrock:{value:o},bedrockNormal:{value:s},meadow:{value:n},tintGround:{value:e.forest?new K(.69,.75,.66):e.alpine?new K(1.13,1.31,1.35):new K(1.23,1.56,1.24)}}),a)return Wc(r,e,a);if(i)return Fh(r,i);r.fragmentShader=`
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
    `)},t.customProgramCacheKey=()=>e.survey?"carpathian-hills":e.forest?"mossy-cut":"lowland",t}function Ih(e,t,o){if(e.track.layby)return;const s=new vt({vertexColors:!0}),n=new Map,i=new Map,a=new xt(e.gorge?4279340:e.forest?4077606:e.alpine?6315573:8747580),r=new xt(e.alpine?6448488:5460038),h=new xt,c=l=>Math.max(1,l.n/4);for(const l of t.values()){const{i:f,j:p,h:d,n:u}=l;if(!e.survey&&u<=2)continue;const m=c(l),g=dt/m,v=u/m,x=zt(Math.floor(f/16),Math.floor(p/16));n.has(x)||n.set(x,{pos:[],idx:[],col:[],norm:[]});const y=n.get(x),{pos:b,col:w,norm:k}=y,M=b.length/3,_=o.get(zt(f,p)),C=_.batch.norm;i.set(zt(f,p),{i:f,j:p,base:M,batch:y,n:m});for(let S=0;S<=m;S++)for(let z=0;z<=m;z++){const P=f*dt+z*g,D=p*dt+S*g,A=(z+S*(u+1))*v;let F=d[A];if((!z||z===m)!=(!S||S===m)){const T=!z||z===m,L=t.get(zt(f+(T?z?1:-1:0),p+(T?0:S?1:-1)));if(L&&c(L)<m){const U=m/c(L),B=(T?S:z)%U,I=v*(T?u+1:1);F=et(d[A-B*I],d[A+(U-B)*I],B/U)}}const j=(_.base+A)*3;k.push(C[j],C[j+1],C[j+2]);const R=Math.hypot(C[j],C[j+2])/C[j+1];h.copy(a).lerp(r,O(.3,.96,R)),h.multiplyScalar(.63+.43*E(P*.047,D*.047)),b.push(P,F-.07,D),w.push(h.r,h.g,h.b)}}Wi(i,zt);for(const{pos:l,idx:f,col:p,norm:d}of n.values()){const u=new ot(ht(l,f,p,null,d),s);u.name="Slope reflection",u.layers.set(ut),e.put(u,e.survey?4600:245,!0)}}function qh(e){const{track:t,alpine:o,forest:s}=e;e.gorge=t.id==="bicaz",e.steppe=t.id==="dobrogea",e.steppe&&(e.waterLevel=.91-t.startAltitude);const n=Bh(e),i=new Map,a=new Map;if(e.andes&&e.survey)return Oi(e,e.trackTextures=new jr),af(e,n.nearest);const r=t.layby?null:Rh(t);r&&(e.control=r,r.clear=(z,P,D=0)=>r.nearby(z,P)&&r.extent(n.nearest(z,P))<D);const h=t.id==="apuseni"&&!t.layby;(s||e.gorge)&&t.bridge&&(e.creek=Tr(t),s&&(e.plots=Fr(t)));const{creek:c}=e,l=new Set,f=new Set,p=new Set;function d(z,P,D){for(let A=Math.floor((P.x-D)/dt);A<=Math.floor((P.x+D)/dt);A++)for(let F=Math.floor((P.z-D)/dt);F<=Math.floor((P.z+D)/dt);F++)z.add(zt(A,F))}for(const z of e.plots?.sites||[])d(f,z,z.kind==="stack"?7:12);if(r)for(const z of[0,t.length])d(f,t.sample(z),26);for(const z of r?.bays||[])d(f,z,19);if(t.falls){e.cascade=Lr(t);for(let z=0;z<e.cascade.rows.length;z+=13)d(p,e.cascade.rows[z].center,5)}e.farFromRoad=()=>!1;const u=h?e.hamlet=jf(t,n.elevation):null;if(u)for(const z of u.sites)d(f,z,12),z.present&&d(f,z.entry,9);if(c)for(const z of c.rows)d(l,z,25),d(f,z,6.6);function m(z,P){let D=n.elevation(z,P);if(r&&(D=r.grade(z,P,D,n.nearest)),e.cascade)return e.cascade.carve(z,P,D);if(u&&u.near(z,P))return u.height(z,P,D,n.nearest(z,P));if(!c)return D;const A=l.has(zt(Math.floor(z/dt),Math.floor(P/dt)));if(!A&&!e.plots?.clear(z,P,5))return D;const F=n.nearest(z,P);return e.plots&&(D=e.plots.height(z,P,D,F)),A?c.channel(z,P,D,F):D}const g=e.survey?3590:o?1110:s?385:785,v=Uh(e),x=t.sample(0);let y=x.x,b=x.x,w=x.z,k=x.z;const M=t.layby?80:fs+6;for(let z=-M;z<t.length+M+20;z+=12){const P=t.sample(z);y=Math.min(y,P.x),b=Math.max(b,P.x),w=Math.min(w,P.z),k=Math.max(k,P.z)}const _=(z,P)=>Math.max(y-z,z-b,w-P,P-k);e.farFromRoad=(z,P)=>_(z,P)>342;for(let z=Math.floor((y-g)/dt);z<(b+g)/dt;z++)for(let P=Math.floor((w-g)/dt);P<(k+g)/dt;P++){const D=_((z+.5)*dt,(P+.5)*dt),A=e.survey&&D>370?D:n.coarse(z+.5,P+.5).d;if(A>g)continue;const F=o&&e.survey?.incise,j=p.has(zt(z,P))?128:f.has(zt(z,P))||F&&A<27?64:A<48?32:A<86?16:A<(F?612:164)?8:A<(F?1675:e.survey?615:327)?4:A<(F?2580:2070)?2:1;i.set(zt(z,P),{i:z,j:P,n:j,step:dt/j,h:new Float32Array((j+1)*(j+1))})}for(const z of i.values()){const{i:P,j:D,n:A,step:F,h:j}=z;for(let R=0;R<=A;R++)for(let T=0;T<=A;T++)j[T+R*(A+1)]=m(P*dt+T*F,D*dt+R*F)}function C(z,P){const D=Math.floor(z/dt),A=Math.floor(P/dt),F=i.get(zt(D,A));if(!F)return m(z,P);const{h:j,n:R,step:T}=F,L=(z-D*dt)/T,U=(P-A*dt)/T,B=Math.min(R-1,Math.floor(L)),I=Math.min(R-1,Math.floor(U)),q=L-B,$=U-I,N=B+(R+1)*I;return q+$<=1?j[N]*(1-q-$)+j[N+1]*q+j[N+R+1]*$:j[N+R+2]*(q+$-1)+j[N+1]*(1-$)+j[N+R+1]*(1-q)}for(const z of i.values()){const{i:P,j:D,n:A,h:F}=z;for(const[j,R]of[[-1,0],[1,0],[0,-1],[0,1]]){const T=i.get(zt(P+j,D+R));if(!T||T.n>=A)continue;const L=A/T.n,U=(j===1?A:0)+(R===1?A*(A+1):0),B=j?A+1:1;for(let I=1;I<A;I++)if(I%L){const q=U+B*(I-I%L);F[U+B*I]=et(F[q],F[q+B*L],I%L/L)}}}const S=new Map;for(const z of i.values()){const{i:P,j:D,n:A,step:F,h:j}=z,R=A===1?22:A===2?12:A>=64?2:5,T=zt(Math.floor(P/R),Math.floor(D/R))+R*1e8;a.has(T)||a.set(T,{pos:[],idx:[],col:[],uv:[],norm:[],yard:[]});const L=a.get(T),{pos:U,col:B,uv:I,norm:q,yard:$}=L,N=U.length/3;S.set(zt(P,D),{i:P,j:D,n:A,base:N,batch:L});for(let V=0;V<=A;V++)for(let G=0;G<=A;G++){const H=G+(A+1)*V,W=P*dt+G*F,X=D*dt+V*F,J=G===0?-1:G===A?1:0,tt=V===0?-1:V===A?1:0;let Q=F;J&&(Q=Math.min(Q,i.get(zt(P+J,D))?.step??Q)),tt&&(Q=Math.min(Q,i.get(zt(P,D+tt))?.step??Q)),J&&tt&&(Q=Math.min(Q,i.get(zt(P+J,D+tt))?.step??Q));const lt=J||tt,ct=lt?C(W-Q,X):j[H-1],St=lt?C(W+Q,X):j[H+1],pt=lt?C(W,X-Q):j[H-A-1],_t=lt?C(W,X+Q):j[H+A+1],kt=(St-ct)/(2*Q),wt=(_t-pt)/(2*Q),gt=Math.sqrt(kt*kt+wt*wt),te=1/Math.sqrt(1+gt*gt);q.push(-kt*te,te,-wt*te);let Bt=E(W*.033,X*.033);if(e.cascade){const Tt=e.cascade.relative(W,X);if(Tt){const yo=1-O(Tt.width+.42,Tt.width+3.46,Math.abs(Tt.cross)),In=O(5.05,6.45,Math.abs(Tt.u))*O(-45,-31,Tt.u)*(1-O(63,80,Tt.u));Bt-=1.88*yo*In}}e.steppe?Bt=Q<=6?Math.min(14,n.nearest(W,X).d):14:!s&&!o&&!e.gorge&&(Bt=.2*Bt+.8*E(Math.floor((W+.4*X)/27),Math.floor((X-.4*W)/73)));const pe=e.survey?gt:O(o?.47:.38,o?1.07:.95,gt+.45*(E(.13*W,.13*X)-.5));let bt=(.79+.41*E(W*.11,X*.11))*(.82+.37*E(W*.011,X*.011));if((o||e.gorge)&&Q<3&&gt>.26){const Tt=j[H]*4-ct-St-pt-_t;bt*=nt(1+.25*Tt/Q,.46,1.21)}const Ut=s?2.45:o?7.3:5.7;I.push((W+j[H]*.43)/Ut,(-X+j[H]*.24)/Ut),U.push(W,j[H],X),B.push(pe,Bt,bt),u&&e.survey&&(u.near(W,X)?$.push(...u.features(W,X)):$.push(4,0,0,1))}}Wi(S,zt);for(const z of a.values()){const P=ht(z.pos,z.idx,z.col,z.uv,z.norm);z.yard.length&&P.setAttribute("yard",new yt(z.yard,4));const D=new ot(P,v);D.receiveShadow=!0,e.put(D,e.survey?5e3:g,!0)}e.ground=C,e.nearest=n.nearest,Ih(e,i,S)}const Pe=1024,ws=Pe-1,Ms=10,Vh=()=>({s:0,x:0,scrub:0,liquid:0,at:0,defined:!1});class Un{constructor(){const t=this.data=new Float32Array(Pe*16);this.rows=new Int32Array(Pe),this.map=new ue(t,Pe,4,Xa,is),this.map.wrapS=Jt,this.map.minFilter=this.map.magFilter=fn,this.window=new mt,this.uniforms={tyrePaths:{value:this.map},trackWindow:{value:this.window}},this.previous=Array.from({length:4},Vh),this.clear()}twin(){const t=new Un;return t.uniforms=this.uniforms,t}show(){this.uniforms.tyrePaths.value=this.map,this.uniforms.trackWindow.value=this.window}clear(){this.center=null,this.lastTime=-1,this.data.fill(-1),this.rows.fill(-1e5);for(const t of this.previous)t.defined=!1;this.map.needsUpdate=!0}invalidate(t){const o=t&ws;if(this.rows[o]!==t){this.rows[o]=t;for(let s=0;s<4;s++){const n=(o+s*Pe)*4;this.data[n+1]=-1}}}update(t,o){if(!o.tyres)return;const s=o.time,n=Math.round(t*Ms);if((s<this.lastTime||Math.abs(n-(this.center??n))>Pe/2)&&this.clear(),this.window.set(t,s),s===this.lastTime&&n===this.center)return;const i=o.tyres===this.contacts||o.penalty!==void 0&&o.penalty===this.penalty;if(this.penalty=o.penalty,this.contacts=o.tyres,this.center!==null){const r=Math.sign(n-this.center);for(let h=this.center;h!==n;h+=r)this.invalidate(h+r*(Pe/2))}const a=this.data;for(let r=0;r<4;r++){const h=o.tyres[r],c=this.previous[r],l=h.station;if(l==null||!Number.isFinite(h.across))continue;const f=h.across,p=l*Ms,d=p-c.s,u=Math.abs((h.vx??0)-h.speed)+Math.abs(h.vy??0)*.72,m=rt((h.normal-.091)*1.46,0,1),g=we.smoothstep(u,.88,7.1),v=m*(g*(1-h.loose*.57)+h.loose*(.51+.26*h.wet)),x=m*(.38*h.wet+.62*h.water)*rt((o.speed-3)/46,0,1);if(i&&c.defined&&Math.abs(d)<115&&s-c.at<.29&&Math.abs(d)>1e-4){const b=Math.sign(d),w=b>0?Math.floor(c.s)+1:Math.ceil(c.s)-1;for(let k=w;b*(p-k)>=0;k+=b){this.invalidate(k);const M=((k&ws)+r*Pe)*4,_=rt((k-c.s)/d,0,1),C=le(c.x,f,_),S=a[M+1]>=0&&Math.abs(a[M]-C)<.04?a[M+2]:0;a[M]=C,a[M+1]=le(c.at,s,_),a[M+2]=Math.max(S,le(c.scrub,v,_)),a[M+3]=le(c.liquid,x,_)}}c.s=p,c.x=f,c.scrub=v,c.liquid=x,c.at=s,c.defined=!0}this.lastTime=s,this.center=n,this.map.needsUpdate=!0}dispose(){this.map.dispose()}}const Nh=`
  uniform highp sampler2D tyrePaths;
  uniform vec2 trackWindow;
  vec3 readPath(vec2 at,float width){
    float along=at.y*${Ms}.;
    float weight=1.-smoothstep(27.,48.,abs(at.y-trackWindow.x));
    vec3 strongest=vec3(0.);
    if(weight<=.001)return strongest;
    int base=int(floor(along));
    float phase=fract(along);
    for(int i=0;i<4;i++){
      vec4 a=texelFetch(tyrePaths,ivec2(base & ${ws},i),0);
      vec4 b=texelFetch(tyrePaths,ivec2((base+1) & ${ws},i),0);
      if(min(a.y,b.y)<0.||abs(a.x-b.x)>.46||abs(a.y-b.y)>.41)continue;
      vec4 tap=mix(a,b,phase);
      float age=max(0.,trackWindow.y-tap.y);
      float sx=(a.x-b.x)*${Ms}.;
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
`,Eh={asphalt:["/road/asphalt_02_diff.webp","/road/asphalt_02_nor_gl.webp","/road/road_damaged_2_diff.webp","/road/road_damaged_2_nor_gl.webp","/road/worn_asphalt_diff.webp","/road/worn_asphalt_nor_gl.webp"],mixed:["/road/asphalt_02_diff.webp","/road/asphalt_02_nor_gl.webp","/road/rocky_trail_diff.webp","/road/rocky_trail_nor_gl.webp","/road/leaf_scattered_gravel_diff.webp","/road/leaf_scattered_gravel_nor_gl.webp"],gravel:["/road/brown_mud_rocks_01_diff.webp","/road/brown_mud_rocks_01_nor_gl.webp","/road/rocky_trail_diff.webp","/road/rocky_trail_nor_gl.webp","/road/leaf_scattered_gravel_diff.webp","/road/leaf_scattered_gravel_nor_gl.webp","/road/mud_forest_diff.webp","/road/mud_forest_nor_gl.webp"]};function Wh(){const t=new Uint8Array(1048576),o=st(1312);for(let n=0;n<512;n++)for(let i=0;i<512;i++){const a=4*(i+n*512),r=i/512,h=n/512;let c=0,l=.49;for(let f=4;f<=256;f*=2,l*=.52)c+=E(r*f,h*f,f-1)*l;t[a]=255*c,t[a+1]=255*E(r*8,h*8,7),t[a+2]=255*E(r*32,h*32,31),t[a+3]=255*o()}const s=new ue(t,512,512);return s.wrapS=s.wrapT=Jt,s.minFilter=Se,s.magFilter=Nt,s.generateMipmaps=!0,s.needsUpdate=!0,s}const Oh=`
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
`,Gh=`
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
`,$h=`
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
`,Yh=`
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
`;function Xh(e,t){const o=new po(e.loader),s=Eh[e.andes&&e.track.surface!=="asphalt"?"mixed":e.track.surface].map((c,l)=>{const f=o.load(c);return f.wrapS=f.wrapT=Jt,f.anisotropy=l<2?8:4,l%2===0&&(f.colorSpace=Qt),f}),n=Wh();let i;if(t&&!e.track.layby){const{bytes:c,width:l,height:f}=Nr(e.track);i=new ue(c,l,f,_n),i.minFilter=i.magFilter=Nt,i.needsUpdate=!0}const a=e.paths=e.track.layby?null:new Un,r=new Mt({map:s[0],normalMap:s[1],vertexColors:!0,normalScale:new mt().setScalar(e.forest?.74:.82),roughness:e.forest?.91:.84,metalness:0});r.defines={...r.defines},t&&(r.defines.RAIN=1),e.gravel&&(r.defines.GRAVEL=1),e.steppe&&(r.defines.LOESS=1),e.track.layby&&(r.defines.UNMARKED=1),e.alpine&&(r.defines.CENTRE_LINE=1),e.gorge&&(r.defines.TUNNEL=1),e.andes&&(r.defines.ANDES=1);const h=e.andes?e.trackMaterials.loose():[];return h.length&&(r.defines.LOOSE=h.map(c=>"slice=="+c.toFixed(1)).join("||")),r.onBeforeCompile=c=>{Rt(c,e,.76),a&&Object.assign(c.uniforms,a.uniforms),Object.assign(c.uniforms,e.lampUniforms,{weatherWetness:{value:e.climate.wetness},bridgeSpan:{value:new mt(...e.track.bridge||[1e5,-1e5])},silt:{value:s[6]},siltN:{value:s[7]},gallerySpan:{value:new mt(...e.track.gallery||[1e5,-1e5])},repairs:{value:s[2]},repairNormals:{value:s[3]},debris:{value:s[4]},debrisNormals:{value:s[5]},weather:{value:n},halfWidth:{value:e.andes?60:e.track.width*.5}}),t&&(Object.assign(c.uniforms,t.uniforms),c.vertexShader=`varying vec2 roadGrade;
attribute vec2 grade;
`+c.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 roadGrade=grade;`)),c.vertexShader=`varying vec3 vBed;
attribute vec3 bed;
attribute vec3 damage;
varying vec3 vDamage;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBed=bed;vDamage=damage;`),e.andes&&(c.uniforms.layers={value:e.trackMaterials.asphalt()},c.vertexShader=`varying vec3 vPave;
attribute vec3 pave;
`+c.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vPave=pave;`)),i&&(c.uniforms.ponds={value:i}),c.fragmentShader=Er(e)+Oh+(i?Wr:"")+(a?Nh:"")+c.fragmentShader.replace("#include <map_fragment>",Gh).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=mix(roughness+.13*(fine.b-.5),.29+.17*fine.r,wet);
        #ifdef GRAVEL
          roughnessFactor+=.22*(1.-rut*.52);
          roughnessFactor=mix(roughnessFactor,.24,joint);
        #endif
        roughnessFactor=clamp(mix(roughnessFactor,.093+.048*fine.r,water)+.1*paint,.085,1.);
      `).replace("#include <normal_fragment_maps>",$h).replace("#include <opaque_fragment>",Yh+`
#include <opaque_fragment>`)},r.addEventListener("dispose",()=>{a?.dispose(),i?.dispose();for(const c of s.slice(2))c.dispose();n.dispose()}),r}function Gi(e,t,o,s,n){const{bowl:i,rim:a,depth:r,lip:h}=$r(e,t,o,n),c=s-r+h,l=i>0?O(-.002,.005,e.level-c):0;return{y:i>0?Math.max(c,Math.min(s,e.level)):c,bowl:i,rim:a,pool:l}}function Sa(e,t,o,s,n,i){const a=e.slice();for(const r of t)for(let h=-14;h<=14;h++){const c=r[o]+h*r[s]*.12;c>n+.003&&c<i-.003&&!e.some(l=>Math.abs(l-c)<.002)&&a.push(c)}return a.sort((r,h)=>r-h),a.filter((r,h)=>!h||r-a[h-1]>.002)}function Hh(e,t,o,s){const n=s-t.length;let i=0,a=0;for(;i+1<t.length||a+1<o.length;)a+1===o.length||i+1<t.length&&t[i]+t[i+1]<=o[a]+o[a+1]?(e.push(n+i,n+i+1,s+a),i++):(e.push(s+a,n+i,s+a+1),a++)}function Kh(e,t,o){const{track:s,gravel:n}=e,i=st(Math.round(1024*o.s)),a=s.width*.5;function r(c,l){const f=o.d+Math.cos(c)*l*o.a,p=o.s+Math.sin(c)*l*o.b,d=Y(s.sample(p),f,Bo(f,p,a,n)),u=Gi(o,f,p,d.y,n);return d.y=u.y,u.pool>.25?null:d}const h=Math.round(24+180*o.depth);for(let c=0;c<h;c++){const l=i()*Math.PI*2,f=r(l,.78+i()**1.5*.92);if(!f)continue;const p=.005+i()**2*.026,d=Z(n?9532502:7829109,.23+i()**2*1.14),u=t.pos.length/3;t.pos.push(f.x,f.y+p*.7,f.z),t.col.push(d.r,d.g,d.b);for(let m=0;m<4;m++){const g=l+m*Math.PI*.5,v=p*(.55+.67*i());t.pos.push(f.x+Math.cos(g)*v,f.y-.002,f.z+Math.sin(g)*v),t.col.push(d.r*.43,d.g*.43,d.b*.43),t.idx.push(u,u+(m+1)%4+1,u+m+1)}}if(!n)for(let c=0;c<5;c++){let l=i()*Math.PI*2;const f=.26+i()*.61;let p;for(let d=0;d<=6;d++){l+=(i()-.5)*.117;const u=r(l,1.02+d*f/6);if(!u)break;const m=t.pos.length/3,g=.008*(1-d/6);for(const v of[-1,1])t.pos.push(u.x+Math.sin(l)*g*v,u.y+.0027,u.z+Math.cos(l)*g*v),t.col.push(.013,.012,.011);p!==void 0&&t.idx.push(p,p+1,m,m,p+1,m+1),p=m}}}function Zh(e){const{track:t,gravel:o}=e,s=t.width*.5,n=e.shallows=e.climate.wetness>0?new qr(t):null,i=Xh(e,n);if(e.andes)return lf(e,i,n);const a=Vr(t,!!n),r=st(1321),h=new vt({vertexColors:!0,side:at}),c=o?36:14,l=Array.from({length:c+1},(d,u)=>s*(2*u/c-1)),f=[-s-2.4,-s-1.6,-s-.93,-s-.32,...l,s+.32,s+.93,s+1.6,s+2.4];function p(d,u){const m=[],g=[],v=[],x=[],y=[],b=[],w=[],k=a.filter(D=>D.s+D.b*1.72>=d&&D.s-D.b*1.72<=u),M=Sa(Array.from({length:u-d+1},(D,A)=>d+A),k,"s","b",d,u);for(const D of t.bridge||[])for(const A of[-.25,-.15,-.095,-.048,.048,.095,.15,.25])D+A>d&&D+A<u&&M.push(D+A);t.bridge&&M.sort((D,A)=>D-A);const _={pos:[],idx:[],col:[]};let C;for(const D of M){const A=t.sample(D),F=k.filter(T=>Math.abs(T.s-D)<T.b*1.71),j=F.length?Sa(f,F,"d","a",-s,s):f;C&&Hh(g,C,j,m.length/3),C=j;for(const T of j){const L=Math.abs(T)<=s?4+(T/s+1)*c*.5:f.indexOf(T),U=Y(A,T),B=Math.abs(T)-s,I=Or(D,T,s,o);if(t.layby){const N=((T+1.44-.13*Math.sin(1.6*D))/1.37)**2+((D-1.08)/4.2)**2;I.level+=.024+.239*(1-O(.34,1.32,N)),I.height*=.27}if(b.push(I.rut,I.level,I.trace),n){const N=Math.cos(A.heading),V=Math.sin(A.heading),G=A.bank-(t.layby?0:.04*T/(s*s));w.push(-N*G-V*A.slope,N*A.slope-V*G)}if(B>0){const N=Bo(Math.sign(T)*s,D,s,o),V=t.bridge,G=V?O(-1.5,0,Math.min(D-V[0],V[1]-D)):0,H=et(B,.68*B,G);G>0&&U.copy(Y(A,Math.sign(T)*(s+H))),U.y=et(U.y+N-.028*H,e.ground(U.x,U.z)-.04,O(.5,2.22,H)*(1-G))}else U.y+=I.height+Gr(t,D);const q=Z(16777215,.82+E(D*.08,L*.65)*.23+E(D*.38,L*.76)*.12);if(B>0&&q.lerp(Z(o?6904384:10196321),O(.45,2.3,B)*.85),o){const N=E(D*.062+T*.11,T*.21-D*.028),V=O(.15,.83,E(D*.017,1));q.multiplyScalar(.96+.12*E(D*.2,L)-.42*N*V)}const $=F.find(N=>Math.abs(T-N.d)<1.68*N.a);if($){const N=Gi($,T,D,U.y,o),V=e.ground(U.x,U.z)+.004;U.y=Math.max(Math.min(V,U.y),N.y),y.push(N.bowl,N.rim,N.pool)}else y.push(0,0,0);m.push(U.x,U.y,U.z),v.push(q.r,q.g,q.b),x.push(T,D)}if(!Number.isInteger(D))continue;const R=(o?12:5)*E(D*.14,12);for(let T=0;T<R;T++){const L=r()<.5?1:-1,U=L*(s+.18-r()**2*(o?1.15:.49)),B=Math.min(s,Math.abs(U))*L,I=r()-.5,q=Y(A,U,Bo(B,D,s,o)+.008,I),$=o&&r()<.65,N=Z($?r()<.65?9986343:11632950:8747113,.44+r()*.84),V=(.011+r()**2*.038)*($?1.6:1),G=r()*6.28,H=Math.sin(G)*V,W=Math.cos(G)*V;if(k.some(J=>Math.hypot((D+I-J.s)/J.b,(U-J.d)/J.a)<1.17))continue;const X=_.pos.length/3;for(const[J,tt,Q]of[[-1,0,0],[.1,.56,0],[.05,0,$?.14:.45],[1,0,.03],[-.1,-.46,0]]){const lt=Q>0?1:.64;_.pos.push(q.x+H*J+W*tt,q.y+Q*V,q.z+W*J-H*tt),_.col.push(N.r*lt,N.g*lt,N.b*lt)}_.idx.push(X,X+1,X+2,X+1,X+3,X+2,X+3,X+4,X+2,X+4,X,X+2)}}for(const D of k)D.s>=d&&D.s<u&&Kh(e,_,D);const S=ht(m,g,v,x);S.setAttribute("bed",new yt(b,3)),n&&S.setAttribute("grade",new yt(w,2)),S.setAttribute("damage",new yt(y,3));const z=new ot(S,i);z.name="Road surface",z.receiveShadow=!0,e.put(z,e.range,!0);const P=new ot(ht(_.pos,_.idx,_.col),h);P.receiveShadow=!0,e.put(P,42)}for(let d=-82;d<t.length+88;d+=184)p(d,Math.min(t.length+88,d+184));t.layby||(p(-fs,-82),p(t.length+88,t.length+fs)),o||Qh(e)}function Qh(e){const t=[],o=[],s=[];for(const r of e.track.notes){if(r.severity>4)continue;const h=e.rand,c=r.dir==="right"?1:-1,l=c*(.4+h()*.86),f=r.s-5-h()*9,p=8+Math.round(h()*28);for(let d of[-1,1])for(let u=0;u<=p;u++){const m=u/p,g=d*.694+l*(O(.05,1,m)-.73)+c*.08*m,v=e.track.sample(f+u);for(const b of[-1,1]){const w=g+.088*b,k=Y(v,w,.007+Bo(w,f+u,e.track.width*.5,!1));t.push(k.x,k.y,k.z),s.push(b>0?1:0,m)}const x=t.length/3-4,y=e.track.potholes?.some(b=>Math.abs(b.s-(f+u-.5))<b.b+.5&&Math.abs(b.d-g)<b.a+.14);u&&!y&&o.push(x,x+1,x+2,x+1,x+3,x+2)}}if(!t.length)return;const n=Ie(32,128,(r,h,c)=>{for(let l=0;l<c;l++)for(let f=0;f<h;f++){const p=(.46+Math.sin(l*Math.PI/c)*.54)*Math.min(1,l/12,(c-l)/25)*Math.sin(f*Math.PI/h)**.32;r.fillStyle="rgba(16,14,12,"+p*(f%7===0?.34:.9)+")",r.fillRect(f,l,1,1)}},!1),i=new ne({map:n,transparent:!0,opacity:.22,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),a=new ot(ht(t,o,null,s),i);e.group.add(a)}const Jh=[[22,62,87,49],[26,60,88,47],[22,61,89,70],[42,94,82,44],[18,28,100,77],[18,89,79,34],[18,67,99,69],[63,82,91,91],[18,100,68,30],[61,96,65,24],[18,88,88,37],[18,80,96,58],[18,81,93,74],[20,20,100,75],[45,77,73,73],[61,83,81,72]];function ks(e){if(!e)return new Lt(1,1.42).translate(0,.577,0);const t=new Lt(1,1.42,1,3),o=[1.075,.6,.2,-.12],s=t.attributes.position;for(let n=0;n<s.count;n++)s.setY(n,o[n>>1]);return t}const t0=Jh.map(e=>new Ot(...e).multiplyScalar(.01));function e0(e,t,o){o&&(e.uniforms.crownWidths={value:t0});const s=o?`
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
    `)}function o0(e){const t=st(845809),o=[],s=368,{route:n}=e.survey,i=[];if(n){const a=1100+s*.71,[r,h,c,l]=n.bounds.map(f=>Math.floor(f/s));for(let f=r-4;f<=h+4;f++)for(let p=c-4;p<=l+4;p++)n.distance((f+.5)*s,(p+.5)*s)<a&&i.push([f,p])}else for(let a=-4;a<4;a++)for(let r=-11;r<4;r++)i.push([a,r]);for(const[a,r]of i){const h=[],c=a*s,l=r*s,f=41,p=s/f;for(let d=0;d<f;d++)for(let u=0;u<f;u++){const m=c+(u+t())*p,g=l+(d+t())*p,v=n?n.distance(m,g):Math.hypot(m,Math.max(0,g,-g-2600));if(v>(n?1100:1530)||n&&v<250||e.survey.green&&!e.survey.green(m,g))continue;const x=vi(e.survey,m,g),y=E(.014*m,.017*g),b=O(.3,.86,x+.26*y),w=O(.65,.89,y)*(.27+.6*E(.061*m,.056*g));if(t()>(e.survey.cover?x>.5?.92:.012:b+w))continue;const k=!n&&v<309?e.nearest(m,g).d:v;if(k<127||t()>(n?O(245,300,k):O(127,203,k)))continue;const M=(8.6+7.61*y+6*x+7*t())*(.78+.22*b),_=Z(e.andes?y>.55?6257214:4941112:y>.58?6055996:5661004,.51+.57*t()),C=e.trees?.length>=14,S=e.andes?t()<.5?4:t()<.6?6:0:C&&t()<.72?t()<.533?8:t()<.68?9:10:t()<.48?0:t()<.67?1:2,z=e.ground(m,g)-.35,P=M*((C?1.03:1.17)+.54*t());e.survey.hills&&mi(e.survey.hills,m,g,z+M)||h.push({x:m,y:z,z:g,h:M,pigment:_,width:P,kind:S,a:t()})}h.length&&o.push(h)}return o}function s0(e,t,o){const s=new Ct;for(const n of o0(e)){const i=ks(e.trees?.length>=14),a=new Xe(new Float32Array(n.length*2),2);i.setAttribute("cell",a);const r=new Kt(i,o,n.length);for(let h=0;h<n.length;h++){const c=n[h],l=c.width*t[c.kind].aspect;a.setXY(h,c.kind%2*4+Math.floor(c.a*4),Math.floor(c.kind/2)),s.set(l,0,.039*c.h,c.x,0,c.h,0,c.y,0,0,0,c.z,0,0,0,1),r.setMatrixAt(h,s),r.setColorAt(h,c.pigment)}r.computeBoundingSphere(),r.layers.enable(ut),r.name="Mărișel • distant spruce",r.renderOrder=-9,e.put(r,1410,!0)}}function n0(e){const t=[[.42,.82,.59],[2.67,1,.48],[4.4,.74,.72]];let o=0,s=1;function n(r,h){const c=[],l=[],f=[],p=[],{position:d,color:u,uv:m}=r.attributes;for(const[g,v,x]of t){const y=c.length/3,b=Math.cos(g),w=Math.sin(g);for(let k=0;k<d.count;k++){const M=d.getX(k),_=d.getY(k),C=d.getZ(k),z=x*(1-(1-_)**3)+M*1.12,P=C*1.28+.09*_*_,D=b*z-w*P,A=w*z+b*P,F=v*_*(.36+.64*_)-.01;o=Math.max(o,Math.hypot(D,A)),h&&(s=Math.min(s,F)),c.push(D,F,A);const j=.58+.52*O(.06,.84,F);l.push(u.getX(k)*j,u.getY(k)*j,u.getZ(k)*j),f.push(m.getX(k),m.getY(k))}for(const k of r.index.array)p.push(y+k)}return ht(c,p,l,f)}const i=n(e.wood,!1),a=n(e.crown,!0);return{wood:i,crown:a,aspect:2.08*o,foot:s,layered:!0,atlas:e.atlas}}function a0(e,t,o){const s=st(1367),{track:n,ground:i}=e,a=n.width*.5,r=(h,c,l,f,p)=>{const d=Y(c,l*f,0,(s()-.5)*7.89),{x:u,z:m}=d;if(n.gallery&&h>n.gallery[0]-4&&h<n.gallery[1]+4&&l<14||h<26&&l<a+5.23||h>n.length-14&&l<a+6.46||e.cascade?.clear(u,m,3.8))return;const g=i(u,m),v=Math.hypot(i(u+1.1,m)-g,i(u,m+1.1)-g)/1.1;if(v>1.16)return;const x=E(m*.028+3*u*.004,g*.01),y=E(u*.068,m*.077)*.6+.4*E(u*.026,m*.019),b=E(u*.18,m*.213),w=y+.21*b-.25*v+.081*s(),k=n.startAltitude+g,M=1-O(1671,1789,k+52*(x-.51));if(p&&M<.23)return;if(l>13&&x>.41&&M>.12&&s()<M**.76&&w>.225){const A=1.28+M*(3.74+12.81*s());if(!o(u,m,.67+.097*A))return;const F=A<4.2?9:s()<.46?3:s()<.78?10:s()<.45?13:1,j=Z(y>.57?5728074:5530714,.76+.62*s());t(d,F,A,A*(.78+.49*s()),j);return}if(p||w<.47||l>71||s()>1-O(1911,2070,k))return;const C=.47+(.49+1.91*(w-.47))*(.47+1.11*s()),S=C*(.41+.34*s());if(!o(u,m,.46+.11*S))return;const z=s()<.61,P=z?15:s()<.51?7:14,D=z?b>.43?4742201:6057543:b>.66?8938802:8557378;t(d,P,S,C*(.71+.39*s()),Z(D,(.81+.55*s())*(z?1.32:1.04)))};for(let h=-53;h<n.length+95;h+=3.27){const c=n.sample(h);for(const l of[-1,1])for(let f=0;f<9;f++){const p=a+1.89+64*s()**1.95;r(h,c,p,l,!1)}if(h<1087)for(let l=0;l<15;l++)r(h,c,66+168*s(),Uo(h),!0)}}const Do=K,$e=48,i0=(e,t)=>Math.floor(e/$e)*65536+Math.floor(t/$e),so=.8,$i=.064,Yi=.32,Xi=.59,r0=e=>nt(e*$i+Yi,Xi,1),_a=`clamp(h*${$i}+${Yi},${Xi},1.)`,zs=128;function c0(e,t,o,s,n,i){const a=new Ke,r=new ai(-4,4,o.height/(o.width*.25),0,.1,8);r.position.z=3;const h=new ne({map:n,vertexColors:!0,side:at,alphaTest:.32,toneMapped:!1}),c=i.map(u=>new ne({map:u,vertexColors:!0,side:at,alphaTest:.48,toneMapped:!1})),l=new ne({map:s,vertexColors:!0,side:at,toneMapped:!1});for(const[u,m]of t.entries())if(m)for(let g=0;g<4;g++){const v=new Gt;v.position.set(-3.5+u%2*4+g,Math.floor(u/2)+.094,0),v.scale.set(1/m.aspect,1/1.42,1);for(const[x,y]of[[m.wood,l],[m.crown,m.layered?c[m.atlas]:h]]){const b=new ot(x,y);b.rotation.y=g*it/4,v.add(b)}a.add(v)}const f=e.getRenderTarget(),p=e.getClearColor(new xt),d=e.getClearAlpha();try{e.setRenderTarget(o),e.setClearColor(0,0),e.clear(),e.render(a,r)}finally{e.setRenderTarget(f),e.setClearColor(p,d),h.dispose(),l.dispose();for(const u of c)u.dispose()}}function l0(e,t,o,s,n,i){const a=!!e.andes,r=new vt({map:o,side:at,vertexColors:!0,transparent:!0,forceSinglePass:!0}),h=new vt({map:s,vertexColors:!0,transparent:!0}),c=new ne({map:t.texture,side:at,transparent:!0,forceSinglePass:!0,depthWrite:a,alphaTest:.31}),l=new Vn({map:t.texture,side:at,transparent:!0,forceSinglePass:!0,colorWrite:!1,alphaTest:.31}),f=new Vn({depthPacking:Yr,map:t.texture,side:at,alphaTest:.31}),p=g=>e0(g,t,e.trees?.length>=14);f.onBeforeCompile=p,l.onBeforeCompile=g=>{p(g),Object.assign(g.uniforms,i),g.vertexShader=`
      uniform int overlapCount;
      uniform vec3 eye;
      uniform float threshold,forestRange;
      varying float strength;
    `+g.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float reach=distance(instanceMatrix[3].xz,eye.xz);
      float h=instanceMatrix[1].y;
      float zone=threshold*${_a};
      // Solid cards have already written their own depth.
      if(${a}||gl_InstanceID>=overlapCount||reach<.69*zone){
        gl_Position=vec4(0.,0.,2.,1.);
        return;
      }
      int species=int(cell.y)*2+(int(cell.x)/4);
      float limit=(species==7||species>=14)?${zs.toFixed(1)}:forestRange;
      strength=smoothstep(.57*zone,.9226*zone,reach)*(1.-smoothstep(.79*limit,limit,reach));
    `),g.fragmentShader=`varying float strength;
`+g.fragmentShader.replace("#include <alphatest_fragment>",`
        diffuseColor.a*=strength;
        #include <alphatest_fragment>
      `)};function d(g,v,x,y=!1){const b=y?"gl_InstanceID<overlapCount":v?"lod<=0.":"lod>=1.";v&&(p(g),g.vertexShader=`varying vec4 support;
`+g.vertexShader.replace("vMapUv=(vec2(card.x",`
          // The stem is often narrower than the last mip's coverage.
          float scaleX=instanceMatrix[0].x;
          support.xyz=vec3(card.x*scaleX,card.y,instanceMatrix[1].y);
          vMapUv=(vec2(card.x`),g.fragmentShader=`varying vec4 support;
`+g.fragmentShader),Object.assign(g.uniforms,i);const w=`
      varying float lod;
      ${y?"uniform int overlapCount;":""}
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
    `:"",_=x||v?`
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
    `:"";g.vertexShader=w+g.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec3 rootToEye=instanceMatrix[3].xyz-eye;
        float reach=length(rootToEye.xz);
        float h=${v?"instanceMatrix[1].y":"length(instanceMatrix[1].xyz)"};
        float zone=threshold*${_a};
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
          float limit=(species==7||species>=14)?${zs.toFixed(1)}:forestRange;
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
        ${k}
        ${_}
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
        ${a?`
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
          float block=(1.-getShadowMask())*(1.-lod)*(.16+.48*sunStrength)${a?"*.6":""};
          outgoingLight=diffuseColor.rgb*(1.-block*vec3(1.09,1.,.87));
          #include <opaque_fragment>
        `)),v||ft(g,e,x?.93:1.04)}h.onBeforeCompile=g=>d(g,!1,!1),r.onBeforeCompile=g=>d(g,!1,!0);const u=n.map(g=>{const v=r.clone();return v.map=g,v.onBeforeCompile=r.onBeforeCompile,v.customProgramCacheKey=()=>"canopy-sway"+a,v});c.onBeforeCompile=g=>d(g,!0,!1);const m=c.clone();return m.depthWrite=!0,m.onBeforeCompile=g=>d(g,!0,!1,!0),m.customProgramCacheKey=()=>"canopy-depth-colour-"+a+t.height,h.customProgramCacheKey=()=>"conifer-wood"+a,r.customProgramCacheKey=()=>"canopy-sway"+a,c.customProgramCacheKey=()=>"canopy-distance-"+a+t.height,f.customProgramCacheKey=()=>"canopy-shadow-"+t.height,l.customProgramCacheKey=()=>"canopy-depth-"+a+t.height,{crown:r,layers:u,trunk:h,far:c,outer:m,depth:f,silhouette:l}}function f0(e){const{forest:t,alpine:o,track:s,gorge:n,steppe:i}=e,a=st(579+s.length),r=new Map,h=new Map,c=e.trees?.length>=14,l=s.width*.5,f=(g,v)=>Math.floor(g/3)*65536+Math.floor(v/3);function p(g,v,x){const y=f(g,v);for(let b=-1;b<=1;b++)for(let w=-1;w<=1;w++){const k=h.get(y+65536*b+w);if(k&&k.some(M=>(g-M.x)**2+(v-M.z)**2<x**2))return!1}return h.has(y)||h.set(y,[]),h.get(y).push({x:g,z:v}),!0}function d(g,v,x,y,b){const{x:w,z:k}=g;if(i&&e.bales?.some(T=>(T.x-w)**2+(T.z-k)**2<(x>4?9:2.27))||e.cascade?.clear(w,k,1.86)||e.hamlet?.clear(w,k,x>4?1.67:.7)||s.clearView?.(w,k)||e.creek?.clear(w,k)||e.plots?.clear(w,k,.81))return;for(const T of e.sightLines){const L=T.heading,U=w-T.x,B=k-T.z,I=U*Math.sin(L)-B*Math.cos(L);if(I>1.3||I<-11)continue;const q=U*Math.cos(L)+B*Math.sin(L);if(Math.abs(q)<T.width*.5+Math.min(1.7,y*.53))return}const M=(g.perch??e.ground(w,k))-(n?Math.min(.54,.048+.025*x):.014),_=it*a(),C=(a()-.47)*(Yn(v)?.087:.19);let S=y*(.79+.41*a());const z=(.73+.54*a())*(v===7?1.18:1),P=e.nearest(w,k);if(e.hamlet&&(kf(w,k,P,x)||e.hamlet.rails?.clear(w,k,x>4?1.38:.48)))return;if(i){if(n1(P.s,P.lateral)||e.vines?.inside(w,k,x>4?2.45:.73))return;if(x>4){const{s:T,lateral:L}=P,U=T<730?-7.04:T>837&&T<1510||T>2490?7.04:0;if(U&&Math.abs(L-U)<5.4)return}}if(e.control&&e.control.extent(P)<(x>4?1.52:.26))return;if(n&&g.perch===void 0){if(P.s>317&&P.s<414&&P.d<10)return;if(P.s>1070&&P.s<2900){const T=P.s<1958==P.lateral>0;if(P.d<(T?9.32:6.25))return}}const D=v===7||v===14?1.06:x<6?1.58:2.17;if(P.d<l+D&&!s.layby)return;const A=v===15?e.pine:e.trees?.[v];if(A&&!s.layby){if(e.plots&&x>2)for(const L of e.plots.sites){if(L.kind!=="cabin"||Math.abs(L.s-P.s)>43)continue;const U=w-L.x,B=k-L.z,I=L.y+8.81-M;if(I<A.foot*x||M+x<L.y)continue;const q=Math.abs(U*L.u+B*L.v)-6.21,$=Math.abs(U*L.v-B*L.u)-5.29,N=Math.hypot(Math.max(0,q),Math.max(0,$))-.22-Math.abs(C)*Math.min(I,x),V=Math.min(1,N/(Math.max(y,S)*A.aspect*.5));if(V<.38)return;y*=V,S*=V}const T=P.y-M+3.68;if(Math.min(A.foot,.178)*x<T){const L=P.d-l-.26-Math.abs(C)*nt(T,0,x),U=Math.max(y,S)*A.aspect*.5,B=Math.min(1,L/U);if(B<.42)return;y*=B,S*=B,A.foot<.141&&(x*=Math.sqrt(B))}}const F=i0(w,k);r.has(F)||r.set(F,[]);const j=v===4||v===12,R=Z(Yn(v)?15390924:j?16775668:16375749,z*(j?1.7:1.04));v!==7&&v<14&&g.perch===void 0&&x>2.65&&P.d<100&&e.course?.post({x:w,y:M,z:k},nt(.013*x,.062,.36),x*.81,"tree"),r.get(F).push({x:w,y:M,z:k,kind:v,h:x,width:y,depth:S,lean:C,a:_,pigment:b,trunk:R})}const u=o?140:t?99:186;function m(g){if(s.layby||g>=0&&g<=s.length)return s.sample(g);const v=s.sample(nt(g,0,s.length)),x=g-v.s;return v.x+=Math.sin(v.heading)*x,v.z-=Math.cos(v.heading)*x,v}if(e.andes&&e.survey)hf(e,d,a,E);else if(!o)for(let g=-133;g<s.length+163;g+=1.83){const v=m(g);for(const x of[-1,1]){const y=t?16:n?13:i?2:7;for(let b=0;b<y;b++){const w=(b+a())/y,k=l+(t?2.16:4)+w*u,M=Y(v,k*x,0,(a()-.5)*(7+w*21)),{x:_,z:C}=M,S=E(.016*_,.018*C),z=E(.064*_,.052*C),P=E(g*.009+x*4,5.23+w);if(t){const B=(.32+.36*z+.47*S)*(.68+.46*P);if(a()>B||P<.235&&k<26)continue}else{const B=e.survey?vi(e.survey,_,C):0;if(i&&(E(.009*_,.025*C)<.65||z<.63||e.ground(_,C)<e.waterLevel+1.4))continue;const I=nt(2.66*S+.66*z-1.19)*(.56+.63*w);if(a()>Math.min(1,.84*I+.89*B+(n?.23:0)))continue}if(e.buildings.some(B=>(M.x-B.x)**2+(M.z-B.z)**2<(B.r+1.6)**2)||(k<34||k>52&&Math.abs(v.curvature)>.017)&&(g<0||g>s.length?Math.hypot(k,Math.max(0,-100-g,g-s.length-110)):e.nearest(_,C).d)<l+(t?2.21:n?2.56:4.71)||!p(_,C,t?2.41:n?3.58:4.12))continue;if(c&&!s.layby){const B=!t&&w<.23,I=E(_*.021+.36,C*.018),q=B&&e.hamlet?.near(_,C),$=i?0:n?.62+.48*S-.34*(1-w):t?.588+.41*z-.254*P-.105*(1-w):q?.11:B?.25+.33*z:.54+.34*S,N=a(),V=a(),G=N<$,H=G?V<.19?0:V<.33?1:V<.42?2:V<.52?3:V<.723?8:V<.914?9:V<.986?10:13:V<.116?4:V<(q?.41:.636)?6:V<(q?.87:.76)?11:12,W=nt(.48*a()+.32*I+.18*z+.07*S),X=(t?12.4:n?10.3:7.8)+(t?17:15.8)*W,J=G?H===3?3.2+W*10:H===9?X*(.41+.56*a()):X:H===11?3.3+6.6*W:(q?4.7:6.4)+(t?13:10.73)*W,tt=J*(G?.79+.47*a():H===4?.94+.62*a():.77+.434*a()),Q=.61*E(_*.031,C*.037)+.39*a(),lt=(.668+.714*a())*(t?G?.88:1.37:G?.956:1.29),ct=G?H===13?9070397:Q>.62?6977098:Q>.43?6123855:5466461:n?Q>.78?12041561:Q>.59?9479746:Q>.395?7705665:5732408:i?Q>.7?12696945:Q>.53?10789974:9016392:t?Q>.72?13258258:Q>.535?14128935:Q>.41?11903794:7768643:Q>.78?11825191:Q>.59?12031808:Q>.395?9605952:6651975;d(M,H,J,tt,Z(ct,lt));continue}const D=t?a()<.76+.47*z-.13*P:a()<nt(z*1.35-.48),A=D?a()<.16?3:a()<(s.layby?.46:.29)?2:a()<.46?1:0:a()>.32?4:6,F=nt(.39*a()+.46*S+.23*z),j=D?A===3?4+F*10:10.8+20*F:t?5+F*13:4+F*12.4,R=j*(D?.79+.47*a():t?.71+.53*a():.88+.77*a()),T=.59*E(_*.031,C*.037)+.41*a(),L=(.63+.59*a())*(t?1:D?.86:1.09),U=D?Z(z>.47?6519656:6912081,L):Z(T>.77?11825704:T>.57?12359222:T>.4?10263362:7899204,L);d(M,A,j,R,U)}}}if(!e.andes)for(let g=-48;g<s.length+70;g+=o?3.5:1.24){const v=m(g);for(const x of[-1,1]){const y=E(.065*g+x*42,.31);if(a()>(o?.52:t?1.25:n?1.49:i?.245:.84)*y)continue;const b=1+Math.floor(a()*(t?4:n?3:2));for(let w=0;w<b;w++){const k=l+1.41+a()**1.21*(t?9:o?6:8),M=Y(v,k*x,0,(a()-.5)*5.7);if((g<10&&g>-10||g>s.length-8&&g<s.length+5)&&k<l+5.9||x>0&&g>33&&g<71&&k<l+4.4||e.buildings.some(j=>(M.x-j.x)**2+(M.z-j.z)**2<(j.r+.6)**2))continue;const _=!o&&a()<(t?.38:n?.31:i?0:.095)&&k>l+3,C=o?.22+.74*a():_?1.29+a()*5.28:.67+3.1*y*a(),S=C*(_?1.42:.93+.69*a()),z=E(M.x*.07,M.z*.07)*.74+.26*a(),P=n?z>.73?10333769:z>.58?8757301:z>.29?6982194:5339187:t&&!s.layby?z>.71?14177815:z>.584?14980916:z>.455?11118385:z>.32?9675338:6521907:z>.77?13668657:z>.61?12627266:z>.37?9871938:7702321,D=c&&E(M.x*1.05,M.z*1.73)>.57?14:7,A=o||!c?1.44:_?1.01:D===14?1.32:t?.798:.602,F=Z(_?7702880:o?8618838:P,(.78+.74*a())*A);d(M,_?C<2.8?5:3:D,C,S,F)}}}if(n){const g=(x,y,b,w)=>{const k=w?1.16+4.4*a()**1.4:6.4+12.3*a(),M=a()<(w?.19:b>.74?.87:.42),_=M?w?3:a()<.46?1:8:w?a()<.28?14:7:a()<.43?6:11;p(x,y,w?1.64:3.26)&&d({x,z:y},_,k,k*(M?.67+.44*a():.84+.73*a()),Z(M?5400648:w?a()<.5?7505977:9219387:8363592,.66+.74*a()))};let v=0;for(const x of e.creek.rows){if(v++%2)continue;const y=E(x.length*.044,.51);for(const b of[-1,1]){if(a()>.3+.77*y)continue;const w=b*(x.radius+.44+a()**1.84*8.46);g(x.x+w*x.dx,x.z+w*x.dz,y,Math.abs(w)<x.radius+2.25||a()<.38)}}for(let x=68;x<s.length-50;x+=1.17){const y=s.sample(x);for(const b of[-1,1]){if(x>1050&&x<2900&&b===(x<1958?1:-1))continue;const w=l+1.87+a()**1.23*19.76,k=Y(y,w*b),M=e.ground(k.x,k.z),_=Math.hypot(e.ground(k.x+1,k.z)-M,e.ground(k.x,k.z+1)-M);_<2.1&&E(x*.045,w*.16)>.23&&g(k.x,k.z,_,w<7.2||a()<.51)}}}if(i&&c){const g=st(289512);for(const v of e.buildings){const{s:x,lateral:y}=e.nearest(v.x,v.z),b=s.sample(x),w=Math.sign(y),k=Math.abs(y),M=4.26+g(),_=g()<.54?6:11;for(let C=0;C<5;C++)for(let S=-3;S<=3;S++){if(C<2&&Math.abs(S)<2||g()<.27)continue;const z=k+(C-.6)*M+(g()-.5)*1.25,P=Y(b,z*w,0,S*M+g()*1.7),{x:D,z:A}=P;if(e.nearest(D,A).d<9.56||e.ground(D,A)<e.waterLevel+1.3||e.buildings.some(R=>(D-R.x)**2+(A-R.z)**2<(R.r+1.9)**2)||!p(D,A,3.38))continue;const F=3.81+g()*2.57+(C===4?2:0),j=g()<.14?12:_;d(P,j,F,F*(.92+.48*g()),Z(j===12?9019472:g()<.57?6847026:9545280,.83+g()*.52))}}}for(const g of e.ledges||[])p(g.x,g.z,2.4)&&d({x:g.x,z:g.z,perch:g.y},a()>.5?9:1,g.h,g.h*(.62+.23*a()),Z(5467717,.7+.81*a()));if(o&&c&&a0(e,d,p),t&&c&&!s.layby){const g=s.sample(s.length);for(let v=0;v<1480;v++){const x=s.length+112+a()*99,y=(a()-.5)*122,b=Y(g,y,0,x-s.length);if(!p(b.x,b.z,2.4))continue;const w=16+14*E(.089*y,.047*x)+a()*11,k=a()<.39?8:a()<.28?10:a()<.7?1:0;d(b,k,w,w*(.46+.38*a()),Z(6453084,.46+.32*a()))}}if(s.layby){for(let g=0;g<305;g++){const v=4.26+Math.pow(a(),1.38)*27,x=.31+a()*39-2*v*.26;if(e.nearest(v,x).d<l+1.18||!p(v,x,1.35))continue;const y=12+15*a(),b=Math.floor(3*a());d({x:v,z:x},b,y,y*(.78+a()*.45),Z(6845520,.78+.53*a()))}for(let g=0;g<89;g++){const v=4.54+Math.pow(a(),1.32)*9.2,x=-2+15.2*a();if(e.nearest(v,x).d<l+.97||!p(v,x,.78))continue;const y=.55+2.86*a()**1.7,b=a()<.24,w=b?6714958:a()<.31?13010995:a()<.52?12233805:8491827;d({x:v,z:x},b?5:c?14:7,y,y*(1.12+.55*a()),Z(w,.81+1.39*a()))}}return r}function h0(e){let t=0;for(const o of e.values())t+=o.length;return Math.max(1,t)}function d0(e){e.alpine&&e.trees?.[9]&&(e.pine=n0(e.trees[9]));const t=f0(e),o=e.pine?[1,3,7,9,10,13]:[7],s=Array.from({length:Math.max(e.trees?.length||0,8)},(n,i)=>e.alpine&&!o.includes(i)?null:e.trees?.[i]??$n(i));return e.trees?.length===14&&s.push($n(7)),e.pine&&s.push(e.pine),e.woodland={beds:t,models:s,cell:$e},e.woodland}const Ca=160;function u0(e){const t=new Map;for(const o of e.values())for(const s of o){const n=s.kind===7||s.kind>=14,i=Math.floor(s.x/Ca)+" "+Math.floor(s.z/Ca)+(n?" shrub":"");let a=t.get(i);a||t.set(i,a={shrub:n,trees:[]}),a.trees.push(s)}return[...t.values()]}function p0(e,t,o,s){const n=ks(e.trees?.length>=14),i=new Ct;return u0(t).map(({shrub:a,trees:r})=>{const h=new $t;h.setIndex(n.index);for(const[u,m]of Object.entries(n.attributes))h.setAttribute(u,m);const c=new Xe(new Float32Array(r.length*2),2);h.setAttribute("cell",c);const l=new Kt(h,s.far,r.length),f=new mo,p=new Do;let d=0;return r.forEach((u,m)=>{const g=u.width*o[u.kind].aspect,v=-Math.sin(u.lean)*u.h;i.set(g,0,v*Math.cos(u.a),u.x,0,u.h,0,u.y,0,0,-v*Math.sin(u.a),u.z,0,0,0,1),l.setMatrixAt(m,i),l.setColorAt(m,u.pigment),c.setXY(m,u.kind%2*4+Math.round(4*u.a/it)%4,Math.floor(u.kind/2)),d=Math.max(d,g+Math.abs(v)+.42*u.h),f.expandByPoint(p.set(u.x,u.y,u.z)).expandByPoint(p.set(u.x,u.y+u.h,u.z))}),l.boundingSphere=f.expandByScalar(d).getBoundingSphere(new zn),l.matrixAutoUpdate=!1,l.layers.enable(ut),l.castShadow=!0,l.customDepthMaterial=s.depth,l.name="Stand of trees",e.group.add(l),{o:l,shrub:a}})}function m0(e){const{beds:t,models:o}=d0(e);e.canopy=Oc(e,t);const s=e.texture("/ground/fir_tree_01_bark_diff.webp"),n=[];e.trees&&n.push(e.texture("/ground/canopy.webp")),e.trees?.length>6&&n.push(e.texture("/ground/stand.webp"));for(const A of n)A.anisotropy=1;const i=Gc(),a=e.alpine?160:ge?128:256,r=new Te(8*a,(o.length>8?16:8)*a,{minFilter:Se,magFilter:Nt,generateMipmaps:!0,colorSpace:Qt,depthBuffer:!0}),h={overlapCount:{value:0},clearDepth:{value:0},eye:{value:new Do},threshold:{value:40},windTime:{value:0},forestRange:{value:1270},skyFill:{value:new xt(1,1,1).multiplyScalar(e.climate.leaf)},canopySun:{value:new Do(...No(e.track)).normalize()},sunStrength:{value:Math.min(1,e.climate.sun*.24)}},c=l0(e,r,i,s,n,h),l=e.survey&&!e.alpine;if(l&&!e.steppe){const A=c.far.clone();A.depthWrite=!0,A.onBeforeCompile=c.far.onBeforeCompile,A.customProgramCacheKey=c.far.customProgramCacheKey,s0(e,o,A)}e.prepareWoodland=A=>c0(A,o,r,s,i,n),e.disposeWoodland=()=>{r.dispose(),c.depth.dispose(),e.canopy?.map.dispose()};const f=[];function p(A,F,j){const R=new Kt(A,F,j);return R.count=0,R.frustumCulled=!1,R.matrixAutoUpdate=!1,R.instanceMatrix.setUsage(Zt),R.instanceColor=new Xe(new Float32Array(3*j),3),R.instanceColor.setUsage(Zt),R.boundingSphere=new zn(new Do,1),f.push(R),e.group.add(R),R}const d=o.map((A,F)=>{if(!A)return;const j=e.andes?480:F===7||F===14?283:228,R=p(A.wood,c.trunk,j);R.receiveShadow=!0;const T=p(A.crown,A.layered?c.layers[A.atlas]:c.crown,j);T.receiveShadow=!0,R.renderOrder=-7;const L=F===14||F===7||F===5||F===15;return T.renderOrder=L?-5.8:F===3||F===11?-5.9:-6,e.mirrorDetail?.register(R,null),e.mirrorDetail?.register(T,null),e.track.layby&&(R.layers.enable(ut),T.layers.enable(ut)),{trunk:R,crown:T}}),u=e.andes?p0(e,t,o,c):null,m=u?1:h0(t),g=ks(e.trees?.length>=14),v=new Xe(new Float32Array(m*2),2);v.setUsage(Zt),g.setAttribute("cell",v);const x=p(g,c.outer,m);x.layers.enable(ut);let y;e.captureTrees=A=>{A&&(y=h.threshold.value),h.threshold.value=A&&!e.track.layby?.01:y};const b=ks(e.trees?.length>=14);b.setAttribute("cell",v);const w=new Kt(b,c.silhouette,1);w.instanceMatrix=x.instanceMatrix,w.boundingSphere=x.boundingSphere,w.count=0,w.matrixAutoUpdate=!1,w.frustumCulled=!1,w.castShadow=!0,w.customDepthMaterial=c.depth,w.renderOrder=-5,w.name="Crown depth and sunlight",e.group.add(w),e.mirrorDetail?.register(w,null);const k=new Kt(g,c.far,1);k.instanceMatrix=x.instanceMatrix,k.instanceColor=x.instanceColor,k.boundingSphere=x.boundingSphere,k.count=0,k.matrixAutoUpdate=!1,k.frustumCulled=!1,k.layers.enable(ut),k.renderOrder=-8,k.name="Crown transitions",e.group.add(k),x.renderOrder=-8.5;const M=new _e,_=new Do,C=16,S=new Array(1280*C);let z;function P(A,F){A.setMatrixAt(A.count,M.matrix),A.setColorAt(A.count++,F)}function D(A,F,j){const R=A.position;_.copy(R),h.threshold.value=j,h.forestRange.value=F,F=u?j+so:F+so;for(const N of f)N.count=0,N.boundingSphere.center.copy(R);const T=Math.floor((R.x-F)/$e),L=Math.floor((R.x+F)/$e),U=Math.floor((R.z-F)/$e),B=Math.floor((R.z+F)/$e);S.fill(null,0,Math.floor(F*C)+1);for(let N=T;N<=L;N++)for(let V=U;V<=B;V++){const G=t.get(N*65536+V);if(G)for(const H of G){const W=(H.x-R.x)**2+(H.z-R.z)**2;if(W>F*F||(H.kind===7||H.kind>=14)&&W>(zs+so)**2)continue;const X=Math.floor(Math.sqrt(W)*C);H.next=S[X],S[X]=H}}function I(N){for(let V=S[N];V;V=V.next){const G=j*r0(V.h)+so;if(N<=G*C){const{trunk:tt,crown:Q}=d[V.kind];tt.count<tt.instanceMatrix.count&&(M.position.set(V.x,V.y,V.z),M.rotation.set(0,V.a,V.lean,"YXZ"),M.scale.set(V.width,V.h,V.depth),M.updateMatrix(),P(tt,V.trunk),P(Q,V.pigment))}if(u)continue;const H=o[V.kind],W=V.width*H.aspect,X=-Math.sin(V.lean)*V.h;M.matrix.set(W,0,X*Math.cos(V.a),V.x,0,V.h,0,V.y,0,0,-X*Math.sin(V.a),V.z,0,0,0,1);const J=Math.round(4*V.a/it)%4;v.setXY(x.count,V.kind%2*4+J,Math.floor(V.kind/2)),P(x,V.pigment)}}const q=Math.ceil((j+so)*C);for(let N=q;N>=0;N--)I(N);k.count=h.overlapCount.value=x.count,k.visible=k.count>0;for(let N=Math.floor(F*C);N>q;N--)I(N);function $(N,V){N.clearUpdateRanges(),N.addUpdateRange(0,V*N.itemSize),N.needsUpdate=!0}u||$(v,x.count),w.count=x.count,w.visible=x.count>0;for(const N of f)N.visible=N.count>0,N.visible&&($(N.instanceMatrix,N.count),$(N.instanceColor,N.count))}e.updateWoodland=(A,F,j,R,T=0)=>{h.clearDepth.value=T,h.windTime.value=R===void 0?h.windTime.value+A*1.46:R*1.46,h.skyFill.value.setScalar(e.climate.leaf),h.sunStrength.value=Math.min(1,e.climate.sun*.24);const{plants:L}=Sn(j),U=L==="low"||L==="minimum",B=L==="high"||L==="ultra";h.eye.value.copy(F.position);const I=(e.forest?e.track.layby?212:344:e.alpine?442:e.gorge?865:l?1270:415)*({minimum:.6,low:.76,ultra:e.andes?1.35:1}[L]||1);if(u)for(const{o:q,shrub:$}of u){const N=($?zs:I)+q.boundingSphere.radius,V=F.position.distanceToSquared(q.boundingSphere.center);q.visible=V<N*N,q.renderOrder=-8.9+.8*Math.min(1,Math.sqrt(V)/2400)}z===L&&_.distanceToSquared(F.position)<so**2||(z=L,D(F,I,e.andes?{minimum:15,low:27,medium:40,high:52,ultra:72}[L]:U?21:e.track.layby?60:B?44:32))}}function g0(e,t){const o=new vt({map:t,alphaTest:.39,alphaToCoverage:!0,side:at,vertexColors:!0});return o.onBeforeCompile=s=>{Rt(s,e,.85),ft(s,e,.86),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal=normalize(mix((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal,.23));
    `)},o}function Ks(e,t){const o=new Ae(2,2,2,e,e,e),s=o.attributes.position,n=new Map,i=[],a=[],r=[],h=[];for(let l=0;l<s.count;l++){const f=s.getX(l),p=s.getY(l),d=s.getZ(l),u=Math.round(f*e)+32*Math.round(p*e)+1024*Math.round(d*e);if(!n.has(u)){n.set(u,a.length/3);const m=d+.24*f-.32*p,g=p-.29*d+.17*f,v=E(t+f*1.7+d*.74,1.53*g),x=E(m*6.2+t,g*7.9+f),y=Math.abs(E(3.9*m+t,1.2*g+f)-.48),b=Math.abs(E(f+m,4.2*g+t)-.52),w=Math.max(nt(1-y*8),nt(1-b*11)),k=(.82+.31*v+.105*x-.15*w-.094*p)/Math.pow(f**4+p**4+d**4,.25),M=f*k+.16*p,_=p*k+.14*d-.08*f,C=d*k+.09*p;a.push(M,_,C),h.push(C,_);const S=(.52+.5*nt(p+.4)+.19*x)*(1-.42*w)*(.77+.35*v);r.push(S,S,S)}i.push(n.get(u))}const c=ht(a,Array.from(o.index.array,l=>i[l]),r,h);return o.dispose(),c}function x0(e){const t=e.rand,o=new vt({map:e.texture("/ground/rock_face_diff.webp"),normalMap:e.texture("/ground/rock_face_nor_gl.webp",!0),normalScale:new mt(.91,.91),vertexColors:!0});o.onBeforeCompile=c=>{ft(c,e,.8),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`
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
    `)};const s=new ae(e,Ks(4,27),o,660,135,!0),n=new ae(e,Ks(8,43),o,375,84,!0),i=new ae(e,Ks(2,12),o,113,76,!1),{track:a,alpine:r}=e,h=a.width/2;for(let c=-48;c<a.length+72;c+=.9+t()*2.9){const l=a.sample(c);if(t()<(r?.79:.24)){const w=t()<.8?1:-1,k=Y(l,(h+1.6+t()*3.2)*w),M=.09+.51*t()**3;i.add(k.x,e.ground(k.x,k.z),k.z,.12,t()*it,.2,M,M*(.5+t()*.58),M*1.3,Z(15066328,.68+.64*t()))}if(!r||t()>.68)continue;const f=h+5+t()**1.7*54,p=Y(l,(t()<.89?1:-1)*f),d=e.nearest(p.x,p.z),u=Math.min(d.d-h-2,(1+t()*7)*(.3+1.13*E(c*.019,1)));if(u<.34)continue;const m=e.ground(p.x,p.z),g=t()<.57,v=Z(g?15131093:16776946,.73+.56*t()),x=d.d-h<15&&u>1.15?n:s,y=Math.floor(E(c*.24,3)*4)*Math.PI*.5,b=Math.min(u,(d.d-h-1.42)*.59);x.add(p.x,m-.22*b,p.z,.19*t(),y-.36-l.heading+t()*.47,-.22+t()*.47,b*.86,b*(g?1.49:.68),b*1.07,v)}i.finish(),s.finish(),n.finish()}function v0(e){const{track:t,forest:o,alpine:s}=e,n=st(1696),i=[],a=[],r=[];for(let f=0;f<16;f++){const p=f*2.39+n()*.3,d=Math.sin(p),u=Math.cos(p),m=.08+n()*.21,g=d*m,v=u*m,x=.22+n()*.52,y=(.66+n()*.51)*(1.12-.5*x),b=i.length/3,w=n()*it,k=.009+n()*.017,M=k*Math.sin(w),_=k*Math.cos(w);i.push(g-M,0,v-_,g+M,0,v+_),i.push(g+x*d*.21-M*.75,y*.62,v+x*u*.21-_*.75,g+x*d*.21+M*.75,y*.62,v+x*u*.21+_*.75),i.push(g+x*d,y,v+x*u),a.push(b,b+1,b+2,b+2,b+1,b+3,b+2,b+3,b+4);const C=n()<.36;for(const S of[.26,.25,.81,.94,1.35])r.push(S*(C?1.26:.79),S,S*(C?1.15:.8))}for(let f=0;f<3;f++){const p=it*n(),d=Math.sin(p),u=Math.cos(p),m=.98+n()*.43,g=i.length/3;for(const[v,x,y,b,w]of[[0,.09,.009,0,.24],[1,.18,.007,.81,1.02],[2,.23,.033,.89,1.85],[3,.31,.002,1,2.1]]){for(const k of[-1,1])i.push(d*x+k*u*y,m*b,u*x-k*d*y),r.push(w*1.38,w,w*.96);if(v){const k=g+2*v;a.push(k-2,k-1,k,k,k-1,k+1)}}}const h=ht(i,a,r),c=new vt({vertexColors:!0,side:at}),l=Io(e,h,c,33,21);for(let f=-14;f<t.length+12;f+=o?.49:.34){const p=t.sample(f);for(const d of[-1,1]){const u=E(f*.13,d);if(n()>.43+u)continue;const m=n();if(t.gallery&&f>t.gallery[0]-1&&f<t.gallery[1]+1)continue;const g=Y(p,(t.width/2+.77+m*1.81)*d,0,n()*.58),v=e.ground(g.x,g.z),x=(.18+n()*.34)*(.58+u)*(.75+m*.55),y=E(f*.24,d*3)+.21*n()>.61,b=Z(e.gorge||e.andes?y?10201154:7836996:y?s?13018465:14006377:o?8687684:10791256,.73+n()*.64);l.add(g.x,v-x*.18,g.z,0,n()*it,0,x,x,x,b,.31)}}l.finish(null)}function b0(e){e.stones?Ef(e):x0(e),$c(e),e.hamlet&&Yc(e),e.steppe&&Xc(e),v0(e),w0(e),m0(e),Hc(e)}function Pa(e,t,o,s=.28){const n=g0(e,e.texture(t));return n.alphaMap=e.texture(o,!0),n.alphaTest=s,n.alphaMap.anisotropy=2,n.map.anisotropy=2,n}function Aa(e){const t=[],o=[],s=[],n=[],i=st(4321),a={fir:[[308,798,668,407],[644,386,978,27],[177,320,440,40]],rowan:[[168,487,1012,17],[1008,1016,268,595]],fern:[[76,979,259,92],[292,808,485,16],[711,922,868,98]],herb:[[505,872,652,316],[681,849,822,417],[834,844,976,372]]};function r(h,c,l,f,p,d,u,m,g,v){const x=a[e],[y,b,w,k]=x[Math.floor(i()*x.length)],M=Math.cos(f),_=Math.sin(f),C=Math.cos(g),S=Math.sin(g),z=e==="fern"||e==="herb"?2:1,P=t.length/3;for(let D=0;D<=z;D++){const A=D/z,F=(.56+A*.49)*v,j=c+d*A+m*4*A*(1-A);for(const R of[-1,1]){const T=R*u*.5;t.push(h+p*A*M+T*_*C,j+T*S,l+p*A*_-T*M*C),e==="rowan"?o.push((y+(w-y)*A)/1024,1-(R<0?b:k)/1024):o.push((R<0?y:w)/1024,1-(b+(k-b)*A)/1024),n.push(F,F,F)}if(D){const R=P+(D-1)*2;s.push(R,R+1,R+2,R+2,R+1,R+3)}}}if(e==="fir")for(let h=0;h<78;h++){const c=(h+i())/78,l=.161+.803*c,f=h*2.399+i()*.62,p=(.148-.118*c)*(.76+i()*.46),d=p*(.35*c-.24-.24*i()),u=(.79+i()*.46)*(1+c*.24);r(0,l,0,f,p,d,p*.68,-p*.087,(i()-.5)*1.44,u);for(let m of[-1,1]){const g=p*.37;r(Math.cos(f)*g,l+d*.47,Math.sin(f)*g,f+m*.41,p*.56,d*.56,p*.46,0,m*(.4+i()*.85),u)}}else if(e==="rowan")for(let h=0;h<41;h++){const c=h*2.4+i()*.35,l=h/41,f=.42*Math.sqrt(1-(2*l-1)**2)*(.73+.34*i()),p=.29+l*.6;r(0,p,0,c,f,.06,.22,.025,.75-i()*1.5,.85);for(let d of[-1,1]){const u=f*.62;r(u*Math.cos(c),p+.06,u*Math.sin(c),c+d*(.45+i()*.54),.16+i()*.12,i()*.12-.05,.14,0,d*i()*1.4,.75+.63*i())}}else{const h=e==="fern";for(let c=0;c<(h?13:14);c++){const l=i(),f=2.4*c+i()*.5,p=(.22+l*(h?.62:.49))*(.58+i()*.5),d=(.92-(h?.77:.52)*l)*(.59+i()*.49),u=(h?.27:.191)*(.81+.42*i());r(0,.01,0,f,p,d,u,.058+l*(h?.26:.1),i()*1.8-.9,.76+i()*.63)}}return ht(t,s,n,o)}function y0(e){const o=new Uint8Array(4096);for(let a=0;a<32;a++)for(let r=0;r<32;r++){const h=((r+.5)/32*2-1)**2+((a+.5)/32*2-1)**2;o.set([255,255,255,Math.round(255*nt(1-h)**2.1)],(a*32+r)*4)}const s=new ue(o,32,32);s.magFilter=s.minFilter=Nt,s.needsUpdate=!0;const n=new ne({map:s,color:1445640,transparent:!0,opacity:.36,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),i=new Lt(1,1).rotateX(-Math.PI/2);return Io(e,i,n,64,48,{receive:!1})}function w0(e){const{track:t,forest:o,alpine:s}=e,n=st(t.length*22),i=Pa(e,"/ground/shrub_02_diff.webp","/ground/shrub_02_alpha.webp"),a=Io(e,Aa("herb"),i,64,39),r=Pa(e,"/ground/fern_02_diff.webp","/ground/fern_02_alpha.webp",.22),h=Io(e,Aa("fern"),r,64,39),c=y0(e),l=t.width*.5;for(let f=-22;f<t.length+23;f+=e.steppe?1.32:e.gorge?.593:o?1.01:.95){const p=t.sample(f);for(const d of[-1,1]){const u=E(f*.1,d*3);if(u<.15||n()>.25+u)continue;const m=n()<(e.steppe?.045:e.gorge?.81:o?.73:s?.024:.41),g=l+1.57+n()**1.67*(o?5.36:s?3.9:4.7);if(t.gallery&&f>t.gallery[0]-2&&f<t.gallery[1]+2&&g<6.82)continue;const v=nt(E(f*.061,d*3.4)*1.06+n()*.39-.27),x=!e.gorge&&!e.andes&&v>.67,y=e.gorge||e.andes?new xt().setRGB(.76+v*.56,1.56-.41*v,.72-.27*v):x?new xt().setRGB(2.48,1.06-.65*v,.26):new xt().setRGB(.94+v*1.42,1.42-v*.46,.8-v*.62),b=(.48+u*.64+n()*.31)*(e.steppe?.57:s?.52:o?1.07:.96),w=2+Math.floor(u*5);for(let k=0;k<w;k++){const M=Y(p,d*(g+n()*1.12-.56),0,n()*2.94-1.47),_=e.ground(M.x,M.z),C=(.54+n()*.72)*b*(m?1.18:1),S=C*(.82+n()*.45),z=n()*it,P=n()*.27-.13,D=n()*.25-.12,A=.71+n()*.77,F=Math.hypot(e.ground(M.x+.52,M.z)-_,e.ground(M.x,M.z+.52)-_);if(!(F>.46)&&!e.survey?.lawn?.(M.x,M.z)&&((m?h:a).add(M.x,_-(.075+.31*F)*C,M.z,P,z,D,S,C,S,y.clone().multiplyScalar(A)),C>.41)){const j=S*(m?1.31:1.04);c.add(M.x,_+.019,M.z,0,z,0,j,1,j,null,.5)}}}}a.finish(null),h.finish(null),c.finish(null)}function M0(e){const t=(n,i,a=0)=>new K((n-125)*.75-16+.8*a,i,-n+.6*a),o=[-295,-130,-48,92,171,291,394,489,575].map((n,i)=>{const a=t(n,0);return[n,e(a.x,a.z)+[19,31,42,37,29,33,45,36,19][i]]});function s(n){let i=1;for(;i<o.length-1&&o[i][0]<n;)i++;const[a,r]=o[i-1],[h,c]=o[i],l=(n-a)/(h-a);return et(r,c,l)-(h-a)*l*(1-l)*.098}for(let n=1;n<o.length;n++){const i=o[n-1][0],a=o[n][0];let r=0;for(let h=i;h<=a;h+=2){const c=s(h);for(const l of[-1,1])for(const f of[-1.6,1.6]){const p=t(h+f,c,l*4.9);r=Math.max(r,e(p.x,p.z)+16-c)}}o[n-1][1]+=r,o[n][1]+=r}return{at:t,height:s,nodes:o}}function k0(e){const{at:t,height:o,nodes:s}=M0(e.ground),n=e.details,i=5725788,a=4602930,r=3224880,h=-Math.atan(.75),c=(u,m)=>e.cables.run(u,m);for(const[u,m]of s){const g=t(u,0),v=e.ground(g.x,g.z)-5.8,x=Math.ceil((m-v)/4.3),y=b=>{const w=b/x,k=et(2.42,.84,w);return[[-1,-1],[-1,1],[1,1],[1,-1]].map(([M,_])=>t(u+M*k*.8,et(v,m-.8,w),_*k))};for(let b=0;b<x;b++){const w=y(b),k=y(b+1);for(let M=0;M<4;M++){const _=(M+1)%4;if(n.beam(w[M],k[M],.166,.166,i),n.beam(k[M],k[_],.088,.088,i),n.beam(w[b%2?M:_],k[b%2?_:M],.092,.092,i),n.beam(w[b%2?_:M],k[b%2?M:_],.062,.062,i),b%3===0&&n.box(k[M],.26,.33,.23,h,a),!b){const C=w[M].clone();C.y=e.ground(C.x,C.z)-.61,n.box(C,.92,2.4,.91,h,8683640)}}}for(const b of[-1,1]){const w=t(u+.77,v,b*.245),k=t(u+.77,m+.42,b*.245);n.beam(w,k,.061,.061,r);for(const M of[-1,1]){const _=t(u+.54*M,m-.29,4.52*b),C=t(u+.54*M,m-.29,-4.52*b);n.beam(_,C,.156,.23,i),n.beam(t(u+.58*M,m-3.57,.77*b),t(u+.58*M,m-.29,4.07*b),.178,.18,i);for(let S=0;S<4;S++){const z=t(u+.62*M,m-.31,b*(.66+S*1.17));n.beam(z,z.clone().add(new K(0,1.06,0)),.047,.048,a)}c([t(u+.62*M,m+.72,b*.65),t(u+.62*M,m+.72,b*4.15)],.057)}n.beam(t(u-1.6,m-.135,b*3.5),t(u+1.6,m-.135,b*3.5),.44,.244,r);for(const M of[-1,1])n.box(t(u+M,m-.12,3.5*b),.53,.39,.39,h,7564635)}for(let b=v;b<m+.46;b+=.46)n.beam(t(u+.77,b,-.248),t(u+.77,b,.248),.029,.035,a);n.box(t(u,m-.45),1.69,.122,8.56,h+Math.PI*.5,i)}for(const u of[-1,1])for(let m=1;m<s.length;m++){const g=s[m-1][0],v=s[m][0];for(const[x,y]of[[0,.057],[.216,.024]]){const b=[];for(let w=0;w<=24;w++){const k=et(g,v,w/24);b.push(t(k,o(k)-x,u*3.5))}c(b,y)}}const l=(u,m)=>{const g=new Gt,v=new Gt,x=new Gt;g.add(v,x),g.rotation.y=h;const y=T=>new Cs({lampUniforms:e.lampUniforms,put(L){L.layers.enable(ut),T.add(L)}}),b=y(v),w=y(x);b.box([0,.146,0],.28,.19,2.87,0,r);for(const T of[-1.24,-.93,-.62,.62,.93,1.24]){b.box([0,.071,T],.325,.18,.22,0,i);for(const L of[-1,1])b.box([L*.17,.083,T],.046,.102,.107,0,a)}b.box([-.16*m,-.032,0],.22,.58,.67,0,r),b.finish();const k=13904151,M=15873569,_=2105889,C=15129791,S=(T,L,U,B,I,q,$)=>w.box([T,L,U],B,I,q,0,$),z=(T,L,U,B=r)=>w.beam(T,L,U,U,B);for(const T of[-1,1])z([-.27*m,-.12,T*.21],[0,-2.98,T*.74],.119),z([0,-1.69,T*.47],[.83*T,-3.02,T*1.17],.068);z([-.27*m,-.15,.22],[-.27*m,-.15,-.22],.149),z([-.17*m,-1.11,.41],[-.17*m,-1.11,-.41],.095),S(.03,-2.98,0,1.26,.194,1.91,i);const P=(T,L,U,B)=>[[L-B,T,U],[-L+B,T,U],[-L,T,U-B],[-L,T,-U+B],[-L+B,T,-U],[L-B,T,-U],[L,T,-U+B],[L,T,U-B]],D=[[-3.02,1.06,1.47,.24,C],[-3.14,1.29,1.71,.32,k],[-3.33,1.28,1.71,.31,_],[-3.38,1.279,1.72,.31,2307384],[-4.47,1.334,1.789,.328,M],[-4.59,1.335,1.789,.328,C],[-4.69,1.337,1.786,.329,k],[-5.34,1.275,1.722,.312,9312526],[-5.54,1.015,1.51,.27,i],[-5.61,1,1.49,.27,r]],A=D.map(T=>P(...T));for(let T=0;T<D.length-1;T++){const L=A[T],U=A[T+1],B=T===3;for(let I=0;I<8;I++){const q=(I+1)%8;if(w.face(L[I],L[q],U[q],U[I],B?I%2?3953493:1780532:D[T][4]),B&&(z(L[I],U[I],.067,k),!(I%2))){const $=(N,V)=>N[I].map((G,H)=>et(G,N[q][H],V));for(const N of[.33,.67])z($(L,N),$(U,N),.036,i)}}}S(0,-5.585,0,1.95,.069,2.98,_);for(const T of[-.77,0,.77])S(T,-5.64,0,.105,.093,2.83,r);for(const T of[-1.09,-.25,.25,1.09])S(0,-5.65,T,2.03,.12,.103,_);for(const T of[-1,1]){S(1.33*T,-4.67,0,.043,.039,2.774,i),S(0,-4.66,1.78*T,1.97,.048,.045,i);for(const L of[-.51,0,.51])z([1.278*T,-3.26,L],[1.317*T,-5.33,L],.044,_);z([1.339*T,-4.64,.108],[1.317*T,-4.99,.108],.046,C)}w.finish();const F=Ie(128,128,T=>{T.fillStyle="#cc271f",T.fillRect(0,0,128,128),T.fillStyle="#fff4d7",T.font="bold 112px sans-serif",T.textAlign="center",T.fillText(u,64,106)},!1),j=new ot(new Lt(.53,.53),new vt({map:F}));j.position.set(0,-5,1.764),j.rotation.x=-.096,j.layers.enable(ut),x.add(j);const R=j.clone();return R.position.z*=-1,R.rotation.set(-.096,Math.PI,0,"YXZ"),x.add(R),g.name="Bâlea • "+u,e.group.add(g),(T,L)=>{g.position.copy(t(T,o(T),m*3.5)),v.rotation.x=Math.atan2(o(T+1.3)-o(T-1.3),3.25),x.rotation.z=.017*Math.sin(L*1.16+u)+.007*Math.sin(T*.26),x.rotation.x=.01*Math.cos(L*.88+T*.14)}},f=l(1,1),p=l(2,-1);let d=0;e.move=(u,m)=>{d=m??d+u;const g=404*Math.sin(.0092*d-.066);f(140+g,d),p(140-g,d)},e.move(0)}const z0=`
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
  }`,S0=`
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
  }`;function _0(e){const t=[],o=[],s=[],n=[],i=[];function a(h,c){for(let l=0;l<h.length;l++){const f=t.length/3,p=h[l],d=h[Math.max(0,l-1)],m=h[Math.min(h.length-1,l+1)].clone().sub(d).normalize();for(const g of[-1,1])p.toArray(t,t.length),m.toArray(o,o.length),s.push(g),n.push(c);l&&i.push(f-2,f-1,f,f,f-1,f+1)}}function r(){if(!i.length)return;const h=new $t,c=(u,m,g)=>h.setAttribute(u,new yt(m,g));c("position",t,3),c("along",o,3),c("across",s,1),c("gauge",n,1),h.setIndex(i),h.computeBoundingSphere();const l=new mt,f=new Ot,p=new Pt({vertexShader:z0,fragmentShader:S0,uniforms:{pixels:{value:l},cableShade:{value:new xt(2633262)},fogRate:{value:e.climate.density}},transparent:!0,depthWrite:!1,side:at});p.forceSinglePass=!0;const d=new ot(h,p);d.name="Suspended cables",d.layers.enable(ut),d.onBeforeRender=u=>{u.getCurrentViewport(f),l.set(Math.max(1,f.z),Math.max(1,f.w))},e.put(d,660)}return{run:a,finish:r}}function C0(e){const t=[],o=e.index.array,s=e.attributes.position,n=new K;for(let i=0;i<o.length;i+=288){const a=Math.min(i+288,o.length),r=new mo;for(let h=i;h<a;h++)r.expandByPoint(n.fromBufferAttribute(s,o[h]));t.push({i,end:a,bounds:r})}return t}function P0({beds:e,models:t,cell:o},s){const n=new _e,i=new WeakMap,a=new ii,r=new K,h=t.map(l=>{if(!l)return null;const f=new mo;for(const d of[l.wood,l.crown])d.boundingBox||d.computeBoundingBox(),f.union(d.boundingBox);const p=Math.max(-f.min.x,f.max.x,-f.min.z,f.max.z);return{box:f,reach:p,wood:l.wood,crown:l.crown}});let c=0;for(const l of e.values())for(const f of l){const p=h[f.kind];p&&(c=Math.max(c,p.reach*Math.max(f.width,f.depth)+f.h*Math.abs(f.lean)*1.1))}return(l,f,p)=>{const d=Math.floor((l.min.x-c)/o),u=Math.floor((l.max.x+c)/o),m=Math.floor((l.min.z-c)/o),g=Math.floor((l.max.z+c)/o),{x:v,z:x}=f.origin,{x:y,z:b}=f.direction,w=p.distanceTo(f.origin),k=1/Math.max(1e-8,y*y+b*b);for(let M=d;M<=u;M++)for(let _=m;_<=g;_++){const C=e.get(M*65536+_);if(C)for(const S of C){const z=h[S.kind];if(!z)continue;const P=z.reach*Math.max(S.width,S.depth)+S.h*Math.abs(S.lean)*1.1,D=S.x-v,A=S.z-x,F=Math.min(w,Math.max(0,(D*y+A*b)*k));if((D-y*F)**2+(A-b*F)**2>P*P)continue;let j=i.get(S);if(j||(n.position.set(S.x,S.y,S.z),n.rotation.set(0,S.a,S.lean,"YXZ"),n.scale.set(S.width,S.h,S.depth),n.updateMatrix(),j={box:z.box.clone().applyMatrix4(n.matrix),inverse:n.matrix.clone().invert()},i.set(S,j)),!l.intersectsBox(j.box)||!f.intersectsBox(j.box))continue;a.copy(f).applyMatrix4(j.inverse),r.copy(p).applyMatrix4(j.inverse);const R=r.distanceToSquared(a.origin)*(1-.05/w)**2;if(s(z.wood,a,R)||s(z.crown,a,R,F<4?1:2))return!0}}return!1}}function A0(e){const t=new WeakMap,o=new ii,s=new K,n=new K,i=new K,a=new K,r=new mo,h=e.group.children.filter(p=>p.isMesh&&!p.isInstancedMesh&&p.geometry.index&&(p.userData.obstacle||p.castShadow&&!p.material.transparent));function c(p,d,u,m=1){t.has(p)||t.set(p,C0(p));const g=p.attributes.position,v=p.index.array;for(const x of t.get(p))if(!(d===o&&!x.bounds.intersectsBox(r))&&d.intersectsBox(x.bounds)){for(let y=x.i;y<x.end;y+=3)if(s.fromBufferAttribute(g,v[y]),n.fromBufferAttribute(g,v[y+1]),i.fromBufferAttribute(g,v[y+2]),!(!d.intersectTriangle(s,n,i,!1,a)||d.origin.distanceToSquared(a)>=u)&&--m===0)return!0}return!1}const l=e.woodland&&P0(e.woodland,c);function f(p,d){const u=d.distanceTo(p);if(u<.12)return!1;const m=(u-.05)**2;o.origin.copy(p),o.direction.subVectors(d,p).normalize();for(let g=.1;g<u-.16;g+=g<2?.36:.74)if(a.copy(p).addScaledVector(o.direction,g),a.y<e.ground(a.x,a.z)+.037)return!0;r.makeEmpty().expandByPoint(p).expandByPoint(d);for(const g of h){const v=g.geometry;if(!(v.boundingSphere&&!r.intersectsSphere(v.boundingSphere))&&c(v,o,m))return!0}return l?l(r,o,d):!1}return f}class D0{constructor(){this.items=[],this.drawn=[],this.shapes=new Set}register(t,o){o&&this.shapes.add(o),this.items.push({mesh:t,main:t.geometry,proxy:o})}enter(){for(const t of this.items){const{mesh:o,proxy:s}=t;o.visible&&(this.drawn.push(t),s?o.geometry=s:o.visible=!1)}}leave(){for(const{mesh:t,main:o}of this.drawn)t.geometry=o,t.visible=!0;this.drawn.length=0}dispose(){for(const t of this.shapes)t.dispose();this.shapes.clear(),this.items.length=0,this.drawn.length=0}}function Hi(e,t,o=ri(t),{survey:s,stones:n,wood:i,trees:a,yards:r,faces:h,textures:c="full"}={}){const l=new Gt,f=[];l.name="Stage "+t.name,e.add(l);const p=new Ha().setURLModifier(Ka),d=new Promise((g,v)=>{p.onLoad=g,p.onError=()=>v(new Error("A surface texture could not be decoded"))});p.itemStart("stage");const u={track:t,scene:e,group:l,climate:o,loader:p,textures:c,survey:s,stones:n,wood:i,trees:a,yards:r,alpine:t.id==="balea",forest:t.id==="santa",gorge:t.id==="bicaz",steppe:t.id==="dobrogea",andes:!!t.andes,gravel:t.surface==="gravel"&&!t.andes,buildings:[],sightLines:[],mirrorDetail:new D0,shadowCentre:new mt(.5,.5),range:t.id==="balea"?1020:t.id==="santa"?365:t.id==="bicaz"?538:t.id==="dobrogea"?1230:t.andes?900:730,rand:st(t.length+961),put(g,v,x=!1,y=1/0,b=!1){const w=g.boundingSphere||g.geometry.boundingSphere,k=g.layers.mask&(1<<ut|1<<Vo),M=(y+w.radius)**2,_=g.material.userData?.rooted;f.push({mesh:g,range:v,always:x,block:b,rooted:_,center:w.center,radius:w.radius,nearSq:M,reflected:k}),g.matrixAutoUpdate=!1,l.add(g)}};u.details=new Cs(u),u.cables=_0(u),Xr(u),zh(u),qh(u),u.course=new Hr(u.ground,u.creek),u.course.paved=s?.paved,u.course.traffic=s?.traffic,Zh(u),gh(u),b0(u),u.alpine&&k0(u),u.cables.finish(),u.details.finish(),t.layby||(u.course.crowd=kh(t,u.course),h&&e1(u,h)),u.moveProps=Kr(u.course),p.itemEnd("stage");let m;return{ready:d,receiveLamps:(g,v)=>ft(g,u,v),fitLighting:u.fitLighting,lamps:u.lampUniforms,shadowCentre:u.shadowCentre,blocked(g,v){return m??=A0(u),m(g,v)},track:t,ground:u.ground,course:u.course,reflectionFar:s?4200:165,prepare(g){u.prepareWoodland?.(g)},capturing(g){u.captureSky(g),u.captureTrees(g)},rearView(g){g&&u.shallows?.reset(),u.captureTrees?.(g),g?u.mirrorDetail.enter():u.mirrorDetail.leave()},paths:u.paths,follow(g){u.paths=g,g?.show()},shallows:u.shallows,reflect(g,v,x,y,b,w=0,k=!0){u.shallows?.capture(g,u,v,x,y,b,w,k)},update(g,v,x,y,b,w,k,M){!w.excursion&&!w.field&&u.paths?.update(g,w),u.moveProps?.(w.wreckage,w.debris),u.disturbStream?.(w.excursion,w.time),u.moveRails?.(w.barriers,w.time),u.moveCrowd?.(x,b,w,y),u.updateSky?.(),u.move?.(v,w.rainClock),u.waveFlags?.(g,w.rainClock),u.aimLights(v,b,w,k,M),u.updateWoodland?.(v,x,y,w.rainClock,k===2&&(w.excursion||w.field)?x.position.distanceTo(b.position)-1.12:0),u.shallows?.reset();const _=Kc(u,x,y),{distance:C}=Sn(y),S=Qr[C],z=Zr[C];u.edge&&(u.edge.value=z);for(const P of f){const D=(P.block?Math.min(P.range,z):P.range*(P.always?1:P.rooted?_:S))+P.radius,A=x.position.distanceToSquared(P.center);P.mesh.visible=A<D*D,P.reflected&&P.nearSq!==1/0&&(A<P.nearSq?P.mesh.layers.mask|=P.reflected:P.mesh.layers.mask&=~P.reflected)}},dispose(){u.mirrorDetail.dispose(),u.shallows?.dispose(),u.cloudField?.dispose(),u.cover?.dispose(),u.scarp?.map.dispose(),u.trackTextures?.dispose(),u.disposeWoodland?.();const g=new Set;u.disposeCrowd?.(g),l.traverse(v=>{if(!(!v.isMesh&&!v.isPoints)){g.add(v.geometry),g.add(v.material),v.material.map&&g.add(v.material.map);for(const x of Object.values(v.material))x?.isTexture&&!x.isRenderTargetTexture&&g.add(x);for(const x of Object.values(v.material.uniforms||{}))x?.value?.isTexture&&x.value!==e.environment&&!x.value.isRenderTargetTexture&&g.add(x.value);v.material.uniforms?.pattern&&g.add(v.material.uniforms.pattern.value),v.isInstancedMesh&&g.add(v)}});for(const v of g)v.dispose();e.remove(l)}}}const xe=577,Da=(xe-1)*.5;function j0(e,t){if(e.byteLength!==xe*xe*2)throw Error("Missing terrain heights");const o=new DataView(e);return function(n,i){const a=rt(n/16+Da,0,xe-1),r=rt((i+864)/16+Da,0,xe-1),h=Math.min(Math.floor(a),xe-2),c=Math.min(Math.floor(r),xe-2),l=(c*xe+h)*2,f=l+xe*2,p=le(o.getUint16(l,!0),o.getUint16(l+2,!0),a-h),d=le(o.getUint16(f,!0),o.getUint16(f+2,!0),a-h);return le(p,d,r-c)*.125-t}}function T0(e){if(e.byteLength!==1024*1024)throw Error("Missing mountain relief");const t=new Uint8Array(e);return function(s,n){const i=s/6+511.5,a=(n+864)/6+511.5,r=Math.min(i,a,1023-i,1023-a);if(r<=0)return 0;const h=Math.floor(i),c=Math.floor(a),l=h+1024*c,f=le(t[l],t[l+1],i-h),p=le(t[l+1024],t[l+1025],i-h);return(le(f,p,a-c)-128)*.25*Math.min(1,r/24)}}const F0={balea:["/topography/balea.bin","/topography/balea-land.bin","/topography/balea-relief.bin"],apuseni:["/topography/apuseni.bin","/topography/apuseni-land.bin"],bicaz:["/topography/bicaz.bin","/topography/bicaz-land.bin"],dobrogea:["/topography/dobrogea.bin","/topography/dobrogea-land.bin"]},Zs=new Map;let Qs;async function L0(e,t){return He(e,"Terrain unavailable for "+t)}async function R0(e){if(e.andes)return Qs?.track!==e&&(Qs={track:e,survey:await Zc(e)}),Qs.survey;const t=F0[e.id];if(!(!t||e.layby)){if(!Zs.has(e.id)){const[o,s,n]=await Promise.all(t.map(a=>L0(a,e.name))),i=j0(o,e.startAltitude);if(s.byteLength!==640*640*2)throw Error("Missing ground cover");i.land=new Uint8Array(s),n&&(i.incise=T0(n)),Zs.set(e.id,i)}return Zs.get(e.id)}}class Ki{constructor(t,o,s=!1,n){this.showcase=s;const i=this.count=Math.floor((s?29800:8700)*(.36+.64*o.rain)),a=st(3157),r=new Ja;r.setAttribute("position",new yt([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),r.setIndex([0,1,2,2,1,3]),r.setAttribute("drop",new Xe(Float32Array.from({length:4*i},a),4));const h=new Ot(0,0,0,-1),c=new mt;if(n?.gallery){const[p,d]=n.gallery,u=n.sample((p+d)*.5);h.set(u.x,u.z,u.y,(d-p)*.5+.24),c.set(Math.sin(u.heading),-Math.cos(u.heading))}this.uniforms={spanGallery:{value:h},galleryAxis:{value:c},time:{value:0},screen:{value:new mt},wind:{value:o.wind},shutter:{value:s?.015:.016},strength:{value:o.rain},travel:{value:new K},pan:{value:new K},lightGain:{value:s?1.52:1.04},lamp:{value:new Ct},lit:{value:1},head:{value:new K(.55,.617,-2.035)},beams:{value:new mt(1,1)}};const l=new Pt({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:at,vertexShader:`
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
        }`});l.forceSinglePass=!0;const f=this.mesh=new ot(r,l);f.frustumCulled=!1,f.renderOrder=10,t.add(f)}update(t,o,s,n,i,a,r=!0,h=null,c=!1,l=null){const f=this.uniforms;if(this.mesh.geometry.instanceCount=Math.floor(this.count*(s==="high"?1:s==="medium"?.67:.35)),this.clock=a?.wiper?.clock??(this.clock??0)+o,this.shutter??=f.shutter.value,f.time.value=this.clock+(h?.time||0),f.shutter.value=h?.0015:this.shutter,n.getDrawingBufferSize(f.screen.value),f.travel.value.set(a?.v||0,0,-(a?.u||0)).applyQuaternion(i.quaternion),f.pan.value.set(0,0,0),c){const p=f.pan.value.subVectors(i.position,t.position);p.y+=.786;const d=Math.max(1,p.lengthSq());p.cross(f.travel.value).multiplyScalar(1/d),f.travel.value.set(0,0,0)}if(l){f.lamp.value.copy(l.lampFrame.value),f.head.value.copy(l.headPosition.value);const p=l.bulbsOn.value;f.beams.value.set(p.x,p.y)}else f.lamp.value.compose(i.position,i.quaternion,i.scale).invert(),f.beams.value.set(1,1);f.lit.value=r?1:0}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}function B0(){return{id:"santa",layby:!0,name:"Păltiniș • liaison",surface:"asphalt",length:63,width:6.42,potholes:[],notes:[],clearView(t,o){return t<-1.6&&o<-1.82&&t>-11&&o>-13.1},sample(t){const o=Math.min(t+4.4,0),s=Math.max(-.94,o*.049),n=o-s/.049,i=(1-Math.cos(s))/.049+n*Math.sin(s),a=4.4+Math.sin(-s)/.049-n*Math.cos(s)-Math.max(0,t+4.4),r=Math.max(0,-o);return{x:i,z:a,y:57e-5*r*r,heading:s,curvature:t<-4.4?.049:0,bank:0,slope:-.00114*r}}}}const Yt={...Jr.santa,lamps:2.62,wind:2.38,sun:.94,sunColor:15067373,sky:14214638,ground:9337186,bounce:.88,environment:.21,fog:8685186,density:.0061,leaf:.69,rain:1};class U0{constructor(){this.camera=new We(24,1,.075,445),this.offset=this.target=0,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.clock=this.gap=0,window.addEventListener("pointermove",t=>{this.reduced||(this.target=(t.clientX/innerWidth-.5)*.24)})}async prepare(t,o){const s=this.scene=new Ke;s.environment=o,s.environmentIntensity=Yt.environment,s.fog=new Cn(Yt.fog,Yt.density),s.background=s.fog.color;const n=this.sun=new hs(Yt.sunColor,Yt.sun),i=B0();n.position.set(...No(i)),n.castShadow=!0,Object.assign(n.shadow.camera,{near:1,far:100,left:-15,right:15,top:15,bottom:-15}),n.shadow.mapSize.set(1536,1536),n.shadow.normalBias=.014,n.shadow.bias=-15e-5,n.shadow.camera.updateProjectionMatrix();const a=new ci(Yt.sky,Yt.ground,Yt.bounce);for(const r of[n,a])r.layers.enable(ut);s.add(n,n.target,a),this.world=Hi(s,i,Yt,{trees:await bi()}),this.rain=new Ki(s,Yt,!0),this.probe=new Pn(256),await this.world.ready,this.world.prepare(t)}async show(t,o,s,n,i,a){this.ready??=this.prepare(t,n),this.exterior=o,this.optics=i,this.quality=a,s!==this.car&&(this.halos?.dispose(),this.halos=new Ps(this.scene,s),this.car=s);const r=this.model=o.root;this.scene.add(r),r.visible=!0,r.position.set(.03,.001,0),r.rotation.set(0,.01,0),this.offset=this.target=0,this.dirty=!0,await this.ready,this.world.fitLighting(this.car,this.model)}draw(t,o,s){if(this.gap+=s,!this.dirty&&!this.photo&&(this.reduced||this.gap<.029))return;this.photo=!1;const n=Math.min(this.gap,.083);this.gap=0,this.clock+=n,this.offset+=(this.target-this.offset)*(1-Math.exp(-4.2*n));const i=this.camera,a=.502+this.offset,r=9.46,h=o<=1.05,c=Math.max(h?Math.max(4.88,5.32*o):o<1.38?7.12:6.68,3.59*o),l=h?.036:o<1.38?.195:.178,f=h?Math.max(-.012,.12-.164*o):-.026;i.position.set(-Math.sin(a)*r,.791,-Math.cos(a)*r),i.lookAt(0,.731,0),i.fov=we.radToDeg(2*Math.atan(c/(2*r*o))),i.setViewOffset(o,1,-o*l,-f,o,1),i.updateMatrixWorld();const p={steer:.145,heave:0,time:this.clock*.33};this.world.update(0,n,i,this.quality,this.model,p,3,!0);const d=this.probe.capture(t,this.scene,this.world,this.model.position,this.quality,this.dirty);this.exterior.setFinish?.(d,1,.86,!0),this.exterior.update(p),this.rain.update(i,n,this.quality,t,this.model,null,!0,null,!1,this.world.lamps),this.halos.update(this.model,i,Yt.wetness,p,3,!0),this.world.reflect(t,i,0,this.quality,this.model),t.shadowMap.autoUpdate=this.dirty,this.optics&&this.quality!=="low"?this.optics.draw(t,this.scene,i,this.sun,Yt,{mode:3,focus:9.06,reset:this.dirty}):(t.clear(),t.render(this.scene,i)),t.shadowMap.autoUpdate=!0,this.dirty=!1}}const ja=[[0,0],[-.25,.17],[.25,-.38],[-.375,-.054],[.125,.28],[-.125,-.26],[.375,.054],[-.32,.37],[.32,-.17]];function Zi(e,t,o=1){if(!(t>0)||t>.107||!o)return 0;const s=we.smoothstep(Math.abs(e),2.6,15);return Math.min(2.4,.0128*o*s/t)}const Qi=`
  uniform bool activeHistory,seeCar;
  uniform mat4 worldPrevious,bodyPrevious,eyeToBody;
  uniform vec4 bodyBounds;
  bool carAt(vec4 p){
    if(!seeCar||p.z< -85.)return false;
    vec3 loc=(eyeToBody*p).xyz;
    return loc.y>.036&&loc.y<bodyBounds.y&&loc.z>bodyBounds.z&&loc.z<bodyBounds.w&&abs(loc.x)<bodyBounds.x;
  }
`,I0=Qi+`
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
  }`,Js=()=>({value:new Ct}),Ta=()=>new Te(1,1,{depthBuffer:!1,type:oe});class q0{constructor(){this.uniforms={history:{value:null},worldPrevious:Js(),bodyPrevious:Js(),eyeToBody:Js(),shutterJitter:{value:new mt},activeHistory:{value:!1},seeCar:{value:!1},bodyBounds:{value:new Ot},reconstruction:{value:0}},this.before=Ta(),this.after=Ta(),this.basis=new Ct,this.body=new Ct,this.lens=new Ct,this.position=new K,this.orientation=new de,this.index=0,this.shiftX=0,this.shiftY=0,this.mode=-1}start(t,o,s,n,i,a=!1,r=s,h=n,c=1){const l=this.uniforms;t.updateMatrixWorld();const f=!a&&i===this.lastCar&&o===this.mode&&this.before.width===s&&this.before.height===n&&t.position.distanceToSquared(this.position)<12&&Math.abs(t.quaternion.dot(this.orientation))>.993;l.activeHistory.value=f,l.seeCar.value=!!i,i?.userData.shutterBounds?l.bodyBounds.value.copy(i.userData.shutterBounds):l.bodyBounds.value.set(.926,1.53,-2.21,2.31),this.index=f&&c>0?(this.index+1)%ja.length:0;const[p,d]=ja[this.index],u=c*p/r,m=c*d/h;l.shutterJitter.value.set(f?this.shiftX-u:0,f?this.shiftY-m:0),this.shiftX=u,this.shiftY=m,l.reconstruction.value=1-r/s,this.lens.copy(t.projectionMatrix),t.projectionMatrix.elements[8]+=2*u,t.projectionMatrix.elements[9]+=2*m,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),this.before.setSize(s,n),this.after.setSize(s,n),l.history.value=this.before.texture,f&&(l.worldPrevious.value.multiplyMatrices(this.basis,t.matrixWorld),i&&(i.updateMatrixWorld(),l.eyeToBody.value.copy(i.matrixWorld).invert().multiply(t.matrixWorld),l.bodyPrevious.value.multiplyMatrices(this.basis,this.body).multiply(l.eyeToBody.value)))}complete(t,o,s){this.basis.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s&&this.body.copy(s.matrixWorld),this.position.copy(t.position),this.orientation.copy(t.quaternion),t.projectionMatrix.copy(this.lens),t.projectionMatrixInverse.copy(this.lens).invert(),this.lastCar=s,this.mode=o;const n=this.before;this.before=this.after,this.after=n}dispose(){this.before.dispose(),this.after.dispose()}}function V0(e,t,o,s){return!Number.isFinite(e)||!(t>0)?0:Math.min(1.75,Math.abs(e)/t*o*Zi(e,o,s))}class N0{constructor(){this.uniforms={wheelGeometry:{value:new Ot},hubMotion:{value:Array.from({length:4},()=>new Ot)},hubProjection:{value:new Ct},rolling:{value:!1}}}update(t,o,s,n,i){const a=this.uniforms;if(a.rolling.value=!1,!o||!s?.tyres||!(n>0)||!i)return;const{track:r,wheelbase:h,wheelRadius:c,tyreWidth:l=.164}=s.spec;a.wheelGeometry.value.set(r*.5,h*.5,c,l*.5);for(let f=0;f<4;f++){const p=V0(s.tyres[f].speed,c,n,i),d=s.wheelSteer[f];a.hubMotion.value[f].set(c+s.wheelDrop[f],Math.sin(d),Math.cos(d),p),p>.013&&(a.rolling.value=!0)}a.rolling.value&&a.hubProjection.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(o.matrixWorld)}}const E0=`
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
`;function W0(){const o=new Float32Array(262144),s=st(3541);for(const[a,r]of[[4,.43],[8,.255],[16,.155],[32,.104],[64,.056]]){const h=Float32Array.from({length:a**3},s),c=64/a,l=a*a,f=Array.from({length:64},(d,u)=>{const m=Math.floor(u/c),g=u/c-m;return[m,(m+1)%a,g*g*(3-2*g)]});let p=0;for(const[d,u,m]of f)for(const[g,v,x]of f){const y=d*l+g*a,b=d*l+v*a,w=u*l+g*a,k=u*l+v*a,M=(1-x)*(1-m),_=x*(1-m),C=(1-x)*m,S=x*m;for(const[z,P,D]of f){const A=h[z+y]*M+h[z+b]*_+h[z+w]*C+h[z+k]*S,F=h[P+y]*M+h[P+b]*_+h[P+w]*C+h[P+k]*S;o[p++]+=r*(A+(F-A)*D)}}}const n=Uint8Array.from(o,a=>Math.min(255,Math.max(0,128+398*(a-.5)))),i=new tc(n,64,64,64);return i.format=_n,i.minFilter=i.magFilter=Nt,i.wrapR=i.wrapS=i.wrapT=Jt,i.unpackAlignment=1,i.needsUpdate=!0,i}class O0{constructor(){const t=this.buffer=new Te(1,1,{type:oe,depthBuffer:!1,minFilter:fn,magFilter:fn});this.uniforms={air:{value:t.texture},airSize:{value:new mt},banks:{value:W0()},occluder:{value:null},toSun:{value:new Ct},eyeToWorld:{value:new Ct},hazeData:{value:new Ot},fogTint:{value:new xt},sunTint:{value:new xt}}}draw(t,o,s,n,i,a,r,h,c){const l=this.uniforms;if(!i.mist||!n.shadow.map||!t.shadowMap.enabled){l.hazeData.value.set(0,0,0,0);return}const f=i.mist<.001?5:3.5,p=Math.ceil(r/f),d=Math.ceil(h/f);this.buffer.setSize(p,d),Ao(this.buffer,c,.026),l.airSize.value.set(p,d),l.occluder.value=n.shadow.map.texture,l.toSun.value.multiplyMatrices(n.shadow.matrix,s.matrixWorld),l.eyeToWorld.value.copy(s.matrixWorld),l.hazeData.value.set(i.mist,i.mistSun,i.mistLift,i.seconds),l.fogTint.value.copy(a.color),l.sunTint.value.copy(n.color),t.setRenderTarget(this.buffer),t.render(o,s)}}const G0=`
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
`,$0=`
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
`,Y0=`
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
`,X0=qo+`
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
`,H0=qo+Qi+E0+$0+`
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
`,K0=qo+`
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
`;class Fa{constructor(t){const o=new Nn(1,1,En);this.samples=Math.min(2,t.capabilities.maxSamples),this.level=0,this.sceneBuffer=new Te(1,1,{samples:this.samples,type:oe,depthTexture:o}),this.shading=new Te(1,1,{depthBuffer:!1}),this.size=new mt,this.frames=new q0,this.wheels=new N0,this.mist=new O0,this.uniforms={...this.mist.uniforms,...this.wheels.uniforms,...this.frames.uniforms,lensShift:{value:new mt},cabin:{value:!1},inspection:{value:!1},radiance:{value:this.sceneBuffer.texture},contact:{value:this.shading.texture},depths:{value:o},texel:{value:new mt},slope:{value:new mt},clipPlanes:{value:new mt},light:{value:new K},shutter:{value:0},shafts:{value:0},wet:{value:0},focusMetres:{value:0},iris:{value:1}};const s=new Lt(2,2),n=(i,a)=>{const r=new Pt({vertexShader:Y0,fragmentShader:i,uniforms:this.uniforms,depthWrite:!1,depthTest:!1,toneMapped:a}),h=new ot(s,r);h.frustumCulled=!1;const c=new Ke;return c.add(h),c};this.ambient=n(X0,!1),this.scatter=n(qo+G0,!1),this.accumulate=n(qo+I0,!1),this.finish=n(H0,!0),this.interior=n(K0,!0),this.interior.children[0].material.transparent=!0}sampling(t){if(t===this.level)return;this.level=t;const o=t?0:this.samples;this.sceneBuffer.samples!==o&&(this.sceneBuffer.dispose(),this.sceneBuffer.samples=o)}draw(t,o,s,n,i,a){const{vehicle:r=null,mode:h,focus:c=0,car:l=null,reset:f=!1,dt:p=0,blur:d=1,band:u=null,level:m=0}=a;this.sampling(m);const g=this.uniforms;g.cabin.value=!1,g.inspection.value=!1,g.radiance.value=this.sceneBuffer.texture,g.depths.value=this.sceneBuffer.depthTexture,t.getDrawingBufferSize(this.size);const{x:v,y:x}=this.size,y=li(m,v,x),b=Math.round(v*y),w=Math.round(x*y);this.frames.start(s,h,v,x,l,f,b,w,ec(r?.speed)),this.sceneBuffer.setSize(b,w),this.shading.setSize(Math.ceil(v/2),Math.ceil(x/2)),Ao(this.sceneBuffer,u,.054),Ao(this.frames.after,u,.048),Ao(this.shading,u,.01),g.texel.value.set(1/b,1/w),g.lensShift.value.set(s.projectionMatrix.elements[8],s.projectionMatrix.elements[9]),g.slope.value.set(1/s.projectionMatrix.elements[0],1/s.projectionMatrix.elements[5]),g.clipPlanes.value.set(s.near,1-s.near/s.far),g.shutter.value=Zi(r?.u??0,p,d),this.wheels.update(s,l,r,p,d),g.wet.value=i.wetness,g.focusMetres.value=c,g.iris.value=a.aperture??1,g.shafts.value=i.shaft,t.setRenderTarget(this.sceneBuffer),t.clear(),t.render(o,s),g.light.value.subVectors(n.position,n.target.position).transformDirection(s.matrixWorldInverse),this.mist.draw(t,this.scatter,s,n,i,o.fog,b,w,u),t.setRenderTarget(this.shading),t.render(this.ambient,s),t.setRenderTarget(this.frames.after),t.render(this.accumulate,s),this.frames.complete(s,h,l),g.texel.value.set(1/v,1/x),g.radiance.value=this.frames.before.texture,t.setRenderTarget(a.film?.frame||null),t.clear(),Al(t,this.finish,s,u)}drawInterior(t,o,s,n=!1){const i=this.uniforms,a=this.interiorBuffer??=new Te(1,1,{samples:this.samples,type:oe,depthTexture:new Nn(1,1,En)}),{x:r,y:h}=t.getDrawingBufferSize(this.size);a.setSize(r,h),this.shading.setSize(Math.ceil(r/2),Math.ceil(h/2)),Ao(this.shading,null),i.cabin.value=!0,i.inspection.value=n,i.lensShift.value.set(s.projectionMatrix.elements[8],s.projectionMatrix.elements[9]),i.radiance.value=a.texture,i.depths.value=a.depthTexture,i.texel.value.set(1/r,1/h),i.slope.value.set(1/s.projectionMatrix.elements[0],1/s.projectionMatrix.elements[5]),i.clipPlanes.value.set(s.near,1-s.near/s.far),t.setRenderTarget(a),t.setClearColor(0,0),t.clear(),t.render(o,s),t.setRenderTarget(this.shading),t.render(this.ambient,s),t.setRenderTarget(null),t.render(this.interior,s)}}function Z0(e,t){const o=e.target.position,{camera:s,mapSize:n}=e.shadow,i=new K().crossVectors(s.up,t).normalize(),a=new K().crossVectors(t,i).normalize();function r(h,c){const l=o.dot(h);o.addScaledVector(h,Math.round(l/c)*c-l)}r(i,(s.right-s.left)/n.x),r(a,(s.top-s.bottom)/n.y),e.position.copy(o).add(t)}function Q0(e,t,o){const{camera:s}=e.shadow,n=s.right-s.left,i=s.top-s.bottom,a=new K().crossVectors(s.up,t).normalize(),r=new K().crossVectors(t,a).normalize(),h=.05*Math.min(n,i),c=new K;return(l,f=!1)=>{const p=e.target.position,d=f||l.distanceToSquared(p)>h*h;return d&&(p.copy(l),Z0(e,t)),c.subVectors(l,p),o.set(.5+c.dot(a)/n,.5+c.dot(r)/i),d}}function J0(e){const t=qt(672,966,e)*(1-qt(1009,1212,e)),o=qt(1280,1460,e)*(1-qt(1460,1635,e)),s=qt(1590,1734,e)*(1-qt(1755,1870,e)),n=qt(1800,2300,e);return Math.min(1,.018+.112*t+.252*o+.58*s+.982*n)}class td{constructor(t,o,s,n,i){this.scene=s,this.track=t,this.base=o,this.sun=n,this.bounce=i,this.live={...o,seconds:0,opening:0,mist:0,mistLift:0,mistSun:0},this.cold=new xt(o.sunColor),this.warm=new xt(16762484),this.rainFog=new xt(o.fog),this.afterFog=new xt(9931895),this.blue=new xt(o.sky),this.fill=new xt(15000814),this.sample(0)}sample(t,o=0){const s=this.scene.fog,n=this.live,i=this.base;n.seconds=o;const a=this.track.sample(t);if(n.mistLift=a.y,this.track.id==="santa"&&!this.track.layby){const r=n.opening=J0(t),h=Math.sqrt(r),c=qt(696,954,t)*(1-qt(1082,1357,t)),l=qt(1960,2150,t)*(1-qt(2310,2440,t));n.sun=i.sun+r*4.37,n.bounce=i.bounce-.27*r,n.environment=i.environment-.114*r,n.shaft=.042+.047*r,n.leaf=i.leaf+.076*r,n.mist=.00123+.0022*c+.0046*r+.0057*l,n.mistSun=.075+1.62*r,this.scene.environmentIntensity=n.environment,s.color.lerpColors(this.rainFog,this.afterFog,h*.91),s.density=i.density*(1-.49*r),this.sun.color.lerpColors(this.cold,this.warm,Math.min(1,h*1.38)),this.sun.intensity=n.sun,this.bounce.intensity=n.bounce,this.bounce.color.lerpColors(this.blue,this.fill,h)}else if(this.track.id==="bicaz"){const r=qt(1010,1230,t)*(1-qt(2710,2950,t)),h=qt(316,336,t)*(1-qt(392,411,t));n.opening=.54*(1-h),n.mist=(46e-5+.00117*r)*(1-.97*h),n.mistSun=.89+r*.33}else this.track.id==="apuseni"?(n.opening=.52,n.mist=79e-5,n.mistSun=.95):this.track.id==="balea"&&(n.mist=32e-5,n.mistSun=.28);return n}}function _o(e,t){let o=0,s=1;for(;e>0;)s/=t,o+=s*(e%t),e=Math.floor(e/t);return o}function ed(e,t,o,s){if(!e)return{time:0,lensX:0,lensY:0,pixelX:0,pixelY:0};const n=e+1>>1,i=e&1?1:-1,a=Math.PI*_o(n,3),r=o>0?i*t/(2e3*o)*Math.sqrt(_o(n,5)):0;return{lensX:r*Math.cos(a),lensY:r*Math.sin(a),pixelX:i*(_o(n,7)-.5),pixelY:i*(_o(n,11)-.5),time:s>0?i*.5*_o(n,2)/s:0}}function od(e,t,o,s,n){e.translateX(t.lensX),e.translateY(t.lensY);const i=e.projectionMatrix.elements;i[8]+=2*t.pixelX/s-i[0]*t.lensX/o,i[9]+=2*t.pixelY/n-i[5]*t.lensY/o,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}const sd=`
  varying vec2 coord;
  void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
`,nd=`
  uniform sampler2D frame;
  uniform float fraction;
  varying vec2 coord;
  void main(){
    gl_FragColor=vec4(texture2D(frame,coord).rgb,fraction);
  }
`,ad=`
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
`;class id{constructor(){const t=()=>new Te(1,1,{depthBuffer:!1,type:oe});this.frame=t(),this.image=t(),this.samples=0,this.uniforms={frame:{value:this.frame.texture},film:{value:this.image.texture},sensitivity:{value:1},fraction:{value:1}},this.quad=new Lt(2,2);const o=(s,n)=>{const i=new Pt({vertexShader:sd,fragmentShader:s,uniforms:this.uniforms,depthTest:!1,depthWrite:!1,transparent:n,toneMapped:!n,blending:n?oc:sc}),a=new Ke,r=new ot(this.quad,i);return r.frustumCulled=!1,a.add(r),a};this.expose=o(nd,!0),this.display=o(ad,!1)}size(t,o){(this.frame.width!==t||this.frame.height!==o)&&(this.samples=0,this.frame.setSize(t,o),this.image.setSize(t,o))}add(t,o){t.setRenderTarget(this.image),this.samples||t.clear(),this.uniforms.fraction.value=1/++this.samples,t.render(this.expose,o),t.setRenderTarget(null)}show(t,o,s){this.uniforms.sensitivity.value=Math.pow(2,s),t.setRenderTarget(null),t.clear(),t.render(this.display,o)}dispose(){this.quad.dispose(),this.expose.children[0].material.dispose(),this.display.children[0].material.dispose(),this.frame.dispose(),this.image.dispose()}}const Zo=[{name:"Front",angle:-155,elevation:2.4,radius:7.7,focal:45},{name:"Rear",angle:27,elevation:6,radius:7.94,focal:44},{name:"Profile",angle:-88,elevation:1.55,radius:8.9,focal:51},{name:"Overhead",angle:148,elevation:48,radius:13.9,focal:42},{name:"Close-up",angle:-158,elevation:4,height:.62,pan:-1.64,radius:4.7,focal:78}],Qo=[{id:"focal",label:"Lens",values:[16,20,24,28,32,35,38,40,42,44,45,48,50,51,55,60,65,70,75,78,80,85,90,100,110,120,135,150],format:e=>e+" mm"},{id:"aperture",label:"Aperture",values:[1.2,1.4,1.8,2,2.8,4,5.6,8,11,16,0],format:e=>e?"ƒ/"+e:"All in focus"},{id:"shutter",label:"Shutter",values:[0,2e3,1e3,500,250,125,80,60,40,30],format:e=>e?"1/"+e:"Freeze"},{id:"ev",label:"Exposure",values:Array.from({length:13},(e,t)=>(t-6)/3),format:e=>(e>0?"+":"")+e.toFixed(1)+" EV"},{id:"roll",label:"Roll",values:Array.from({length:51},(e,t)=>t-25),format:e=>(e>0?"+":"")+e+"°"}],tn=["Car","Near side","Far side","Landscape"];function rd(e,t){return t===3?90:Math.max(.61,e+(t===1?-.86:t===2?.86:0))}const Jo=41,cd=[[1,0,1],[-1,0,1],[1,8,1],[-1,8,1],[1,0,.68],[-1,0,.68],[1,16,1],[-1,16,1],[1,1,.42],[-1,1,.42],[1,25,.64],[-1,25,.64],[1,-3,.34],[-1,-3,.34]];function Ji(e,t){const o=t.halfWidth*.83,s=t.halfLength*.818;return[[0,.77,0],[0,.54,s],[0,.54,-s],[0,1.27,.26],[o,.51,s],[-o,.51,s],[o,.51,-s],[-o,.51,-s],[o,.48,0],[-o,.48,0]].map(n=>new K(...n).applyQuaternion(e.quaternion).add(e.position))}function tr(e,t,o,s=1/0){let n=0;for(let i=0;i<t.length&&n<s;i++)o(e,t[i])&&(n+=i<4?3:1);return n}function ld(e,t,o,s){if(!s)return;const n=e.v*s,i=-e.u*s;o.translateX(n),o.translateZ(i),o.rotateY(-e.rate*s),t.wheelSpin=e.wheelSpin.map((a,r)=>a+e.tyres[r].speed*s/e.spec.wheelRadius),e.wiper.running&&(t.sweep=rt(t.sweep+s/e.wiper.duration,Math.floor(t.sweep),Math.floor(t.sweep)+1))}class fd extends nc{constructor(t){super(),this.hdr=t,this.film=t?new id:null,this.done=0,this.dirty=!0,this.ev=0,this.aperture=2.8,this.shutter=125,this.targetPlane=0,this.setPose(0)}setPose(t){this.index=(t+Zo.length)%Zo.length,this.replayLens=!1,this.reset(),Object.assign(this,Zo[this.index]),this.findAngle=!0,this.depth=!1,this.targetPlane=0,this.invalidate()}fromTripod(t,o,s){const n=o.position.clone().sub(t.target).applyQuaternion(s.quaternion.clone().invert());this.angle=Math.atan2(n.x,n.z)*180/Math.PI,this.radius=n.length(),this.elevation=Math.asin(n.y/this.radius)*180/Math.PI,this.height=t.height,this.pan=t.pan,this.roll=t.roll,this.frameX=t.frameX,this.frameY=t.frameY;const i=o.aspect<1.38?1.38/o.aspect:1;this.focal=t.focal*i,this.replayLens=!0,this.findAngle=!1,this.invalidate()}change(t,o){if(t==="pose"){this.setPose(this.index+o);return}if(t==="focus")this.targetPlane=(this.targetPlane+o+tn.length)%tn.length;else{const s=Qo.find(i=>i.id===t);if(!s)return;let n=s.values.indexOf(this[t]);if(n<0){const i=s.values.findIndex(a=>a>this[t]);n=(i<0?s.values.length:i)-(o>0?1:0)}this[t]=s.values[rt(n+o,0,s.values.length-1)]}t==="ev"?this.dirty=!0:this.invalidate()}get progress(){return this.done/Jo}get controls(){const o=(this.hdr?Qo:Qo.filter(({id:s})=>!["aperture","shutter"].includes(s))).map(({id:s,label:n,format:i,values:a})=>({id:s,label:n,text:i(s==="focal"?Math.round(this[s]):this[s]),first:this[s]===a[0],last:this[s]===a.at(-1)}));return this.hdr&&o.splice(2,0,{id:"focus",label:"Focus",text:tn[this.targetPlane]}),[{id:"pose",label:"Camera",text:this.replayLens?"Replay":Zo[this.index].name},...o]}orbit(t,o,s=!1){s?(this.frameX=rt(this.frameX+t,.108,.892),this.frameY=rt(this.frameY+o,.125,.875)):(this.angle=(this.angle+t*248)%360,this.elevation=rt(this.elevation+o*101,-12,84)),this.invalidate()}dolly(t){this.radius=rt(this.radius*Math.exp(t),2.72,this.replayLens?96:24),this.invalidate()}invalidate(){this.film&&(this.film.samples=0),this.done=0,this.dirty=!0}avoidObstacles(t,o,s,n){const{angle:i,radius:a,elevation:r,focal:h}=this,c=Ji(o,s.spec),l=Qo[0].values;let f,p=1/0;for(const[d,u,m]of cd){this.angle=d*i,this.elevation=rt(r+u,-12,84),this.radius=Math.max(2.94,a*m),super.place(t,o,s,n);const g=tr(t.position,c,n.blocked,p);if(g>=p)continue;const v=h*this.radius/a;if(this.focal=l.reduce((x,y)=>Math.abs(x-v)<Math.abs(y-v)?x:y),p=g,f={angle:this.angle,elevation:this.elevation,radius:this.radius,focal:this.focal},g===0)break}Object.assign(this,f)}place(t,o,s,n){this.findAngle&&n?.blocked&&this.avoidObstacles(t,o,s,n),this.findAngle=!1,super.place(t,o,s,n),t.aspect<1.38&&(t.fov=2*Math.atan(Math.tan(t.fov*Math.PI/360)*1.38/t.aspect)*180/Math.PI),this.focusDepth=rd(t.position.distanceTo(this.target),this.targetPlane)}expose(t,o,s,n,i){const a=this.ray;t.position.sub(o.position),ld(s,n,o,a.time),t.position.add(o.position),fi(t,this),od(t,a,this.focusDepth,i.width,i.height)}capture(){this.requested=!0}draw(t,o,s){const n=t.r,i=n.domElement;let a=this.done>=Jo;if(!(!this.dirty&&!this.requested&&a)){if(!a||!this.hdr){this.film&&this.film.size(i.width,i.height),this.ray=ed(this.done,this.focal,this.aperture,this.shutter);const r=n.toneMappingExposure;this.hdr||(n.toneMappingExposure*=Math.pow(2,this.ev));try{t.draw(o,2,0,0,this)}finally{n.toneMappingExposure=r}this.done=this.hdr?this.film.samples:Jo,a=this.done>=Jo}if(this.film?.show(n,t.cam,this.ev),this.dirty=!1,a&&this.requested){this.requested=!1;const r=o.track.name+" "+Math.round(o.s)+"m "+Math.round(this.focal)+"mm";ac(i,r,h=>s(h?"Photo captured":"Capture unavailable"))}}}dispose(){this.film?.dispose()}}const hd={balea:[[384,4.07,1.19],[595,10.5,13],[843,-9,12],[1752,11.3,9.3],[1875,-9,14],[2069,11,15],[2295,-4.36,1.15],[2609,5.63,2.1],[2847,11,12],[3029,-6.2,1.86],[3177,10,7.8]],santa:[[341,-5,.81],[1030,-5.24,2.77],[1270,5.75,2.53],[2292,-4.21,.92],[2652,-5.6,1.35],[2861,4.62,3.8],[3064,-4.77,1.01],[3186,-5.6,2.1]],bicaz:[[324,3.8,.87],[415,-3.96,1.24],[612,-8.4,7],[806,10,6],[1375,4.92,1.13],[1955,-5.24,2.53],[2338,-4.43,1.38],[2700,3.7,.67]],dobrogea:[[160,7.8,1.4],[485,-9,4.5],[1217,7,.8],[1489,-5,1.1],[2170,14,7.7],[2352,11,5.8],[3178,-7,1.74]],apuseni:[[156,5.13,1.31],[622,-7,4.14],[1e3,7.44,6],[1810,4.7,.74],[2415,6.8,1.8],[2676,9.3,4.89],[2917,6.43,2.03],[3167,-6.2,1.37],[3482,5.6,1.21]]},La=[4.25,4.14,4.71,3.8,5.42,4.02,4.95,3.91,4.46],Ra=[null,null,3,null,null,1,null,2,null,null,0,null,null,3],Ba=e=>Math.round(e*ds),jo=(e,t,o)=>e.sample(t.start+(t.end-t.start)*o);function dd(e){const t=[];let o=e.start;for(const s of[...e.cuts,e.tick]){const n=t.length;for(;o<s;){const i=t.length,a=e.sample(o),r=Math.min(La[i%La.length],Math.max(3,76/Math.max(1,Math.abs(a.u))));let h=Math.min(s,o+Ba(r));const c=s-h;c>0&&c<Ba(1.86)&&(r+c/ds<5.4?h=s:h=Math.floor((o+s)/2)),t.push({start:o,end:h,index:i,opening:i===n,closing:h===s}),o=h}}return t}const no=new K,en=new K,Ua=new de,ts=new K;function ud(e,t,o){Ua.copy(e.quaternion).invert();let s=0;for(let n=0;n<8;n++){ts.set((n&1?1:-1)*(o.halfWidth+.105),n&2?1.46:0,(n&4?1:-1)*(o.halfLength+.048)).applyQuaternion(t.quaternion).add(t.position).sub(e.position).applyQuaternion(Ua);const i=Math.max(Math.abs(ts.x)/e.aspect,Math.abs(ts.y));s=Math.max(s,i/Math.max(.15,-ts.z))}return .846*10.125/s}class pd extends ic{constructor(t,o,s,n=!1){super({station:t,side:o,rise:s,height:.786,pan:-.13,frameY:.51}),this.broadcast=!0,this.wide=n,this.mic={}}place(t,o,s,n){super.place(t,o,s,n);const i=no.subVectors(t.position,this.target).length(),a=this.wide?.73:1,r=4.46*i/Math.sqrt(1+(i/26)**2),h=Math.min(1,t.aspect*9/16),c=rt(r*a,5,109)*h,l=ud(t,o,s.spec);this.focal=c/(1+(c/l)**10)**.1,t.fov=2*Math.atan(10.125/this.focal)*180/Math.PI,this.focus=this.wide?0:i,no.normalize(),en.set(s.v,0,-s.u).applyQuaternion(o.quaternion);const f=s.track.sample(this.station).heading;this.mic.distance=i,this.mic.radial=en.dot(no),this.mic.pan=Math.sign(this.side)*(no.z*Math.cos(f)-no.x*Math.sin(f)),this.mic.front=en.set(0,0,-1).applyQuaternion(o.quaternion).dot(no),this.mic.listener??={track:s.track,s:this.station,offset:this.side,yaw:-Math.sign(this.side)*Math.PI*.5,cover:rc(s.track,this.station)}}}const md=[.48,.06,.94,.28,.7,.001,.999];function gd(e,t,o,s){const n=new _e;return md.map(i=>(ke(n,jo(e,t,i),s),Ji(n,o)))}function xd(e,t,o){const s=new _e,n=[],i=t.end-.001;for(let a=t.start;ke(s,e.sample(a),o),n.push(new K(0,.786,-.13).applyQuaternion(s.quaternion).add(s.position)),a!==i;a=Math.min(i,a+8));return n}function vd(e,t){const o=new K,s=new K;for(let n=1;n<e.length;n++){o.subVectors(e[n],e[n-1]),s.subVectors(t,e[n-1]);const i=rt(s.dot(o)/Math.max(1e-5,o.lengthSq()),0,1);if(s.addScaledVector(o,-i).lengthSq()<3.05**2)return!0}return!1}function bd(e,t,o,s,n){const i=jo(e,t,0),a=jo(e,t,.999),r=jo(e,t,.5),[h,c]=[Math.min(i.s,a.s),Math.max(i.s,a.s)],l=s.gallery&&c>s.gallery[0]&&h<s.gallery[1],f=hd[s.id]?.find(([D])=>D>=h&&D<c),p=a.s<i.s?-1:1,d=c-h<7,{index:u,opening:m,closing:g}=t,v=Ra[u%Ra.length];if(!m&&!g&&!f&&!d&&v!==null)return{mode:v};const x=u%2?1:-1,y=s.width*.5,b=f?.[0]??(m?Math.max(i.s+8,a.s-3):d?r.s+7.3*x:g?a.s-8*p:jo(e,t,[.58,.44,.69,.38][u%4]).s),w=f?.[1]??x*(y+[1.72,.52,1.23,2.36][u%4]),k=f?.[2]??(m?.75:l?1.66:[1.37,.79,3.4,1.59,2.57][u%5]),M=[[b,w,k],[b,-w,k],[b+3.4,x*(y+.5),1.87],[b-3.1,-x*(y+.78),2.71],[r.s,x*(y+.29),3.7],[r.s,-x*(y+.38),3.21],[r.s,0,l?3.96:11.6]];if(m&&i.s<3&&c<40){const D=c<6?6.75:Math.max(18,c-1);M.unshift([D,-y+.09,1.08],[D,y-.12,1.18])}l&&M.unshift([b,4.02,1.51],[r.s,-4.28,1.64]);const _=gd(e,t,n,s),C=new K,S=xd(e,t,s);let z=1/0,P;for(const[D,A,F]of M){const j=new pd(D,A,F,F>4.5);if(j.anchor(C,s,o),vd(S,C))continue;let R=0;for(const T of _){if(C.distanceToSquared(T[0])<10.89){R=1/0;break}if(o.blocked&&(R+=tr(C,T,o.blocked,z-R)),R>=z)break}if(!(R>=z)&&(z=R,P=j,!R))break}return!P||z>7?{mode:u%2?3:2}:{mode:2,shot:P}}class yd{constructor(t,o){this.tape=t,this.world=o,this.clips=dd(t)}at(t){const o=this.clips.find(i=>i.end>t)??this.clips.at(-1);if(!o)return{mode:2};const{spec:s,track:n}=this.tape.chapters[0].state;return o.camera??=bd(this.tape,o,this.world,n,s)}}const er=2;function wd(e,{wheelRadius:t,tyreWidth:o=.155,track:s,wheelbase:n,pickup:i}){const a=[],r=[],h=[],c=[];function l(p,d){const{position:u,normal:m}=p.attributes,g=new Map,v=new Uint32Array(u.count),x=[],y=a.length/3,b=d<0?120:d<.5?i?19:25:31;for(let M=0;M<u.count;M++){const _=u.getX(M),C=u.getY(M),S=u.getZ(M),z=Math.round(_*b)+512*(Math.round(C*b)+512*Math.round(S*b));let P=g.get(z);P===void 0?(P=a.length/3,g.set(z,P),a.push(_,C,S),r.push(m.getX(M),m.getY(M),m.getZ(M)),h.push(d,0),x.push(1)):(a[P*3]+=_,a[P*3+1]+=C,a[P*3+2]+=S,r[P*3]+=m.getX(M),r[P*3+1]+=m.getY(M),r[P*3+2]+=m.getZ(M),x[P-y]++),v[M]=P}for(let M=0;M<x.length;M++){const _=(M+y)*3;for(let C=0;C<3;C++)a[_+C]/=x[M];Math.hypot(r[_],r[_+1],r[_+2])<1e-5&&(r[_+1]=1)}const w=p.index?.array||null,k=new Set;for(let M=0;M<(w?.length||u.count);M+=3){const _=v[w?w[M]:M],C=v[w?w[M+1]:M+1],S=v[w?w[M+2]:M+2];if(_===C||_===S||C===S)continue;const z=Math.min(_,C,S),P=Math.max(_,C,S),D=_+C+S-P-z,A=(z*65536+D)*65536+P;k.has(A)||(k.add(A),c.push(_,C,S))}}for(const p of e)l(p.geometry,p.tone);for(const p of[-1,1])for(const d of[-1,1])for(const[u,m,g]of[[t,o-.008,.05],[t*.593,o+.005,.53],[t*.216,o+.022,.88]]){const v=new To(u,u,m,28).rotateZ(Math.PI/2).translate(p*s*.5,t,d*n*.5),x=h.length;l(v,g);for(let y=x+1;y<h.length;y+=2)h[y]=1;v.dispose()}const f=new $t;return f.setAttribute("position",new yt(a,3)),f.setAttribute("normal",new yt(r,3)),f.setAttribute("ink",new yt(h,2)),f.setIndex(c),f.normalizeNormals(),f.computeBoundingSphere(),f.boundingSphere.radius+=.42,f}const Md=`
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
  }`,kd=`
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
  }`;function zd(e){return we.smoothstep(e,3.8,10.2)*(1-we.smoothstep(e,65,108))}function Sd(e){const t=Math.abs(e);return we.lerp(.3,1,we.smoothstep(t,2.5,9))*(1-we.smoothstep(t,170,260))}class Ss{constructor(t,o){const{panels:s,ride:n}=t.silhouette();this.geometry=wd(s,o);const i=this.uniforms={hub:{value:new K(o.track*.5,o.wheelbase*.5,n)},chassis:{value:new Ot},fade:{value:0},stopLight:{value:0}},a=this.root=new Gt;a.name="Personal best",a.visible=!1;for(const r of[!0,!1]){const h=new Pt({uniforms:i,vertexShader:Md,fragmentShader:r?"void main(){gl_FragColor=vec4(0.);}":kd,side:at,transparent:!0,forceSinglePass:!0,depthWrite:r,colorWrite:!r,depthFunc:r?cc:lc}),c=new ot(this.geometry,h);c.renderOrder=r?11:12,c.layers.set(er),a.add(c)}}update(t,o,s=!1,n=!1){const i=o?o.s-t.s:0,a=!o||s&&n&&Math.abs(i)<4&&Math.abs(o.offset-t.offset)<1.7?0:(s?Sd:zd)(i);this.root.visible=a>0,a&&(ke(this.root,o,t.track),this.uniforms.fade.value=a,this.uniforms.chassis.value.set(o.roll,o.pitch,o.heave,o.steer),this.uniforms.stopLight.value=Math.min(1,o.brake*2.7))}dispose(){this.root.removeFromParent(),this.geometry.dispose(),this.root.children.forEach(t=>t.material.dispose())}}function or(e,t,o){return Math.abs(t.s-e.s)<2*o.halfLength+.5&&Math.abs(t.offset-e.offset)<2*o.halfWidth+.15}class _d{constructor(t,o,s){this.car=t,this.body=o,this.ghost=new Ss(s,t.dynamics),this.spin=0,o&&(o.root.visible=!1)}addTo(t){t.add(this.ghost.root),this.body&&t.add(this.body.root)}update(t,o,s,n=0,i=!1){const{body:a}=this,r=o&&or(t,o,this.car.dynamics),h=!!o&&!!a&&!r;this.ghost.update(t,h?null:o,!0,i),a&&(a.root.visible=h&&Math.abs(o.s-t.s)<900,a.root.visible&&(ke(a.root,o,t.track),this.spin=(this.spin+o.speed*s/this.car.dynamics.wheelRadius)%(Math.PI*2),a.setFinish?.(null,n,0,o.lights),a.update({steer:o.steer,brake:rt(o.brake,0,1),roll:o.roll,pitch:o.pitch,heave:o.heave,rainClock:t.view?.rainClock,spin:this.spin,speed:Math.abs(o.speed)*3.6,gear:1})))}dispose(){this.ghost.dispose();const{body:t}=this;t&&(t.root.removeFromParent(),t.root.traverse(o=>{o.geometry?.dispose();for(const s of[o.material].flat())s?.dispose()}))}}const Cd={south:6.5,north:6.3},ee=5.9,ao=1;let io;function Ia(){if(io)return io;const e=document.createElement("canvas"),t=e.getContext("2d");return e.width=1024,e.height=400,t.fillStyle="#14181b",t.fillRect(0,0,1024,400),t.fillStyle="#ffc329",t.fillRect(14,14,996,372),t.fillStyle="#14181b",t.textAlign="center",t.textBaseline="middle",t.font='italic 800 190px "Barlow Condensed",Impact,sans-serif',t.fillText("RADAR",512,140,940),t.font='800 92px "Barlow Condensed",Impact,sans-serif',t.fillText("RANKING DE LOS VALIENTES",512,300,940),io=new hi(e),io.colorSpace=Qt,io.anisotropy=8,io}class Pd{constructor(t,o){const{track:s,course:n}=t;this.root=new Gt,this.root.name="Speed cameras",this.parts=[],this.posts=[],this.lights={},this.course=n;const i=(l,f=!0)=>{const p=new Mt(l);return f&&(p.onBeforeCompile=d=>t.receiveLamps(d)),this.parts.push(p),p},a=i({color:9278873,roughness:.42,metalness:.55}),r=i({color:15001315,roughness:.5}),h=i({color:790547,roughness:.12,metalness:.3}),c=i({map:Ia(),roughness:.55});o.lamps&&(c.emissive.set(16777215),c.emissiveMap=Ia(),c.emissiveIntensity=.22);for(const[l,{way:f,s:p}]of Object.entries(fc)){const d=hc.find(M=>M.id===l),u=d?.sample(p);if(!u)continue;const m=new Gt,g=(d.datum??0)-(s.datum??0),v=Cd[f];m.position.set(u.x,u.y+g,u.z),m.rotation.y=-u.heading;const x=u.x+Math.cos(u.heading)*v,y=u.z+Math.sin(u.heading)*v,b=t.ground(x,y)-m.position.y-.3,w=(M,_,...C)=>{const S=new ot(M,_);return S.position.set(...C),S.castShadow=S.receiveShadow=!0,this.parts.push(M),m.add(S),S};w(new To(.075,.12,ee+.35-b,14),a,v,(ee+.35+b)/2,0),w(new To(.055,.075,v-ao+.1,12).rotateZ(Math.PI/2),a,(v+ao)/2,ee,0),w(new Ae(.34,.9,.26),r,v-.02,b+1.75,.16);for(const M of[ao+.35,ao+1.15])w(new Ae(.26,.24,.52),r,M,ee-.24,.12),w(new Ae(.32,.03,.62),a,M,ee-.1,.14),w(new To(.075,.075,.05,18).rotateX(Math.PI/2),h,M,ee-.25,.4);w(new Ae(.3,.2,.16),h,ao+.75,ee-.25,.2),w(new Ae(2.5,1,.05),a,v-1.9,ee-.12,.1),w(new Lt(2.46,.96),c,v-1.9,ee-.12,.13).castShadow=!1;const k=new cn(new $a({color:16777215,map:Ad(),blending:qe,transparent:!0,depthWrite:!1,fog:!1}));k.position.set(ao+.75,ee-.25,.35),k.scale.setScalar(7),k.visible=!1,this.parts.push(k.material),this.lights[f]=k,m.add(k),this.root.add(m),n&&this.posts.push(n.post({x,y:m.position.y+b,z:y},.12,ee-b,"steel"))}}fire(t){this.lights[t]&&(this.lights[t].fired=performance.now())}update(){for(const t of Object.values(this.lights)){const o=t.fired?(performance.now()-t.fired)/1e3:1;t.visible=o<.3,t.material.opacity=1-o/.3}}dispose(){this.root.removeFromParent();for(const t of this.parts)t.dispose();for(const t of this.posts)this.course.drop(t)}}let on;function Ad(){if(on)return on;const e=document.createElement("canvas"),t=e.getContext("2d");e.width=e.height=128;const o=t.createRadialGradient(64,64,0,64,64,64);return o.addColorStop(0,"#fff"),o.addColorStop(.12,"#ffffffd0"),o.addColorStop(.4,"#ffffff30"),o.addColorStop(1,"#fff0"),t.fillStyle=o,t.fillRect(0,0,128,128),on=new hi(e)}let qa;function Dd(){return qa??=He("/circunvalar/trafico.bin","Missing city traffic").then(jd).catch(e=>{throw qa=null,e})}function jd(e){const t=new DataView(e).getUint32(0,!0),o=4+t,{scale:s,models:n}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));return di.map(({name:i})=>{const a=n.find(r=>r.name===i);return{...a,scale:s,lods:a.lods.map(r=>({position:new Int16Array(e,o+r.position,r.count*3),normal:new Int8Array(e,o+r.normal,r.count*3),color:new Uint8Array(e,o+r.color,r.count*4),hub:new Int16Array(e,o+r.hub,r.count*2),index:new Uint16Array(e,o+r.index,r.indices)}))}})}const Td=46,Fd=560,sn=[-1,1],Va=[1],Ld=`
  attribute vec4 skin;
  attribute vec2 hub;
  attribute vec3 tint;
  attribute vec4 state;
  varying vec3 vSkin,vGlow;
  varying float vKind;
`,Rd=`
  float spin=state.z;
  mat2 roll=mat2(cos(spin),sin(spin),-sin(spin),cos(spin));
  bool wheel=hub.x>0.;
`;function Bd(e){const t=new Mt({roughness:.5,metalness:0,side:at,envMapIntensity:1});return t.name="City traffic",t.onBeforeCompile=o=>{e(o),o.vertexShader=Ld+o.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        ${Rd}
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
 totalEmissiveRadiance+=vGlow;`)},t}const Co=new Ct,Po=new _s(0,0,0,"YXZ"),es=new de,os=new K,Na=new K(1,1,1),ss=new xt,ns=new K;class Ud{constructor(t,o,s,n=48,i=!0){this.library=t,this.root=new Gt,this.root.name="City traffic",this.dark=s.night?1:s.sunAt?.7:s.rain?.55:0,this.material=Bd(a=>o.receiveLamps(a,.75)),this.rich=i,this.meshes=t.map(a=>a.lods.map((r,h)=>{const c=new $t,l=1/a.scale,f=new Float32Array(r.position.length),p=new Float32Array(r.hub.length);r.position.forEach((v,x)=>{f[x]=v*l}),r.hub.forEach((v,x)=>{p[x]=v*l}),c.setAttribute("position",new Ft(f,3)),c.setAttribute("normal",new Ft(r.normal,3,!0)),c.setAttribute("skin",new Ft(r.color,4,!0)),c.setAttribute("hub",new Ft(p,2)),c.setIndex(new Ft(r.index,1));const d=h?n:12,u=new Xe(new Float32Array(d*3),3),m=new Xe(new Float32Array(d*4),4);u.setUsage(Zt),m.setUsage(Zt),c.setAttribute("tint",u),c.setAttribute("state",m);const g=new Kt(c,this.material,d);return g.instanceMatrix.setUsage(Zt),g.count=0,g.frustumCulled=!1,g.castShadow=!h,g.receiveShadow=!0,this.root.add(g),g})),this.contact=Vd(n),this.glow=Nd(n*4+4),this.root.add(this.contact,this.glow),this.cameras=new Pd(o,s),this.root.add(this.cameras.root)}update(t,o,s){if(this.root.visible=!!t,!t)return;this.cameras.update();for(const l of this.meshes)for(const f of l)f.count=0;const n=Math.sin(s*9.4)>-.1,{position:i,color:a}=this.glow.geometry.attributes;let r=0,h=0;const c=(l,f,p,d,u)=>{ns.set(l[0]*f,l[1],l[2]).applyMatrix4(Co),i.setXYZ(h,ns.x,ns.y,ns.z),a.setXYZ(h++,p,d,u)};for(const l of t.cars){if(!l.active)continue;const f=t.pose(l),p=this.library[l.model];os.set(f.x,f.y+.01,f.z);const d=os.distanceTo(o.position);if(d>Fd)continue;const u=l.hurt>0?0:Math.max(-.035,Math.min(.035,-(l.pull??0)*.006)),m=Math.sin(l.yaw),g=Math.cos(l.yaw);if(Po.set(Math.atan(f.slope*g+f.bank*m),-f.bearing,Math.atan(f.bank*g-f.slope*m)),es.setFromEuler(Po),Co.compose(os,es,Na),r<this.contact.instanceMatrix.count&&d<200){const _=di[l.model];this.contact.setMatrixAt(r++,Id.copy(Co).multiply(qd.makeScale(_.halfWidth*(_.bike?1.7:2.5),1,_.halfLength*2.3)))}(u||l.lean)&&(Po.x+=u,Po.z-=l.lean??0,es.setFromEuler(Po),Co.compose(os,es,Na));const v=this.meshes[l.model],x=d<(this.rich?Td:26)&&v[0].count<v[0].instanceMatrix.count?v[0]:v[1],y=x.count;if(y>=x.instanceMatrix.count)continue;x.count++,x.setMatrixAt(y,Co),ss.setHex(l.paint);const b=l.hurt>0?n?2:0:n?l.signal:0,{tint:w,state:k}=x.geometry.attributes;if(w.setXYZ(y,ss.r,ss.g,ss.b),k.setXYZW(y,l.brake,b,-l.spin/p.radius%(Math.PI*2),this.dark),p.beacon&&h+2<=i.count)for(const _ of sn){const C=Math.max(0,Math.cos(s*8.5+_*1.1))**5;c(p.beacon,_,1.5*C,.62*C,.06*C)}const M=((o.position.x-f.x)*Math.sin(f.bearing)-(o.position.z-f.z)*Math.cos(f.bearing))/Math.max(1,d);if(!(h+2>i.count)){if(M>.05&&this.dark&&p.head)for(const _ of p.head[0]?sn:Va)c(p.head,_,...[1,.9,.7].map(C=>C*this.dark*Math.min(1,M*1.5)));else if(M<-.05&&p.tail&&(this.dark||l.brake)){const _=Math.min(1,.3*this.dark+.75*l.brake);for(const C of p.tail[0]?sn:Va)c(p.tail,C,_,.03*_,.01*_)}}}for(const l of this.meshes.flat())l.count&&(l.instanceMatrix.needsUpdate=!0,l.geometry.attributes.tint.needsUpdate=!0,l.geometry.attributes.state.needsUpdate=!0);this.contact.count=r,this.contact.instanceMatrix.needsUpdate=!0,this.glow.geometry.setDrawRange(0,h),i.needsUpdate=a.needsUpdate=!0}dispose(){this.root.removeFromParent(),this.cameras.dispose();for(const t of this.root.children)t.geometry.dispose(),t.dispose?.();this.material.dispose(),this.contact.material.dispose(),this.glow.material.dispose()}}const Id=new Ct,qd=new Ct;function Vd(e){const t=new Lt(1,1).rotateX(-Math.PI/2).translate(0,.03,0),o=new Pt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){vec2 d=smoothstep(vec2(.55),vec2(1.),abs(p));gl_FragColor=vec4(0.,0.,0.,.62*(1.-d.x)*(1.-d.y));}"}),s=new Kt(t,o,e);return s.frustumCulled=!1,s.renderOrder=2,s.count=0,s}function Nd(e){const t=new $t;for(const n of["position","color"])t.setAttribute(n,new Ft(new Float32Array(e*3),3).setUsage(Zt));t.setDrawRange(0,0);const o=new Pt({transparent:!0,depthWrite:!1,blending:qe,vertexShader:`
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
      }`}),s=new ni(t,o);return s.frustumCulled=!1,s.renderOrder=3,s}const nn=["minimum","low","medium","high","ultra"],as=(e,t)=>nn[Math.min(nn.indexOf(e),nn.indexOf(t))];function Ea(e,t=0){const o=t?"low":"medium";return{...e,effects:as(e.effects,"medium"),plants:as(e.plants,o),distance:as(e.distance,o),reflections:as(e.reflections,"low"),shadows:e.shadows==="high"?"medium":e.shadows}}function Ed(e,t,o){const s=o?e:Math.floor(e/2),n=o?Math.floor(t/2):t;return o?[{x:0,y:t-n,w:s,h:n},{x:0,y:0,w:s,h:n}]:[{x:0,y:0,w:s,h:n},{x:e-s,y:0,w:s,h:n}]}const Wd=["car","ext","cam","steady","chaseHeading","lastMode","lastShoulder","lastShot","wasFalling","frame","spray","crash","halos","probe","stageCar"],Wa=e=>Object.fromEntries(Wd.map(t=>[t,e[t]]));class Od{constructor(t,o){this.view=t,this.stacked=o,this.strain=0,this.pane={width:1,height:1}}async load(t){const o=await t.exterior(),{view:s}=this;this.dispose();const n=s.cam.clone();this.second={car:t,ext:o,cam:n,steady:new ui,probe:new Pn,frame:0,chaseHeading:null}}fit(t,o){this.panes=Ed(t,o,this.stacked);const{w:s,h:n}=this.panes[0];return this.second&&(this.second.cam.aspect=s/n,this.second.cam.updateProjectionMatrix()),s/n}prepare(){const{view:t,second:o}=this,{scene:s,world:n,climate:i}=t;if(this.world!==n&&(this.world=n,this.paths=[n.paths,n.paths?.twin()],o.spray?.dispose(),o.crash?.dispose(),o.halos?.dispose(),o.spray=new pi(s,i,o.car.dynamics),o.crash=new ki(s,n),o.halos=new Ps(s,o.car),o.stageCar=o.car),o.cam.far=t.cam.far,o.cam.layers.mask=t.cam.layers.mask,o.ext.prepareStage?.(),s.add(o.ext.root),!this.ghosts){this.ghosts=[new Ss(o.ext,o.car.dynamics),new Ss(t.ext,t.car.dynamics)];for(const a of this.ghosts)s.add(a.root)}}lend(t){const{view:o}=this,s=Wa(o);Object.assign(o,this.second);try{t()}finally{Object.assign(this.second,Wa(o)),Object.assign(o,s)}}forEach(t){t(0),this.lend(()=>t(1))}reset(t=null){const{view:o}=this;this.forEach(s=>{t!==null&&t!==s||(o.spray.clear(),this.paths[s]?.clear(),o.chaseHeading=null,o.frame=0)})}ease(t){const{view:o}=this;if(!o.adapts)return o.scalePixels(1);const{budget:s}=o;o.scalePixels(dc[s.observe(t,o.frameLimit,o.preset!=="auto")]),o.preset==="auto"&&s.short>2&&!this.strain&&(s.short=0,this.strain=1,o.easeScenery())}draw(t,o,s,n=0){const{view:i,second:a,pane:r}=this,{r:h,world:c}=i;this.ease(n);const l=[i.ext.root,a.ext.root],f=[i.halos,a.halos],p=[i.ext,a.ext].map(u=>(u.lampsOut??1)>.4),d=h.getViewport(this.viewport??=new Ot);h.setScissorTest(!0);try{this.forEach(u=>{const{vehicle:m,mode:g,shot:v,result:x}=t[u],y=t[1-u],b=l[1-u],w=this.ghosts[u],{x:k,y:M,w:_,h:C}=this.panes[u];h.setViewport(k,M,_,C),h.setScissor(k,M,_,C),r.width=Math.round(_*h.getPixelRatio()),r.height=Math.round(C*h.getPixelRatio()),c.follow(this.paths[u]),c.fitLighting(i.car,i.ext.root),this.showOther(t[u],y.vehicle,b,w),this.ghosts[1-u].root.visible=!1,this.follower=!!u,this.other={vehicle:y.vehicle,body:b,halos:f[1-u],out:p[1-u]},i.draw(m,v?2:g,x?0:o,s,v)})}finally{h.setScissorTest(!1),h.setViewport(d),c.follow(this.paths[0])}}aside(t){const{vehicle:o,body:s,halos:n,out:i}=this.other;s.visible?n.update(s,t,this.view.climate.wetness,o.view,2,o.lights&&i):n.group.visible=!1}showOther({vehicle:t,car:o,mode:s,shot:n},i,a,r){const h=i.excursion||t.excursion,c=t.s-i.s,l=!n&&s===2&&c>0&&c<o.chase.distance+i.spec.halfLength+.8&&Math.abs(i.offset-t.offset)<2.2,f=!h&&(l||or(t,i,i.spec));ke(a,i),a.visible=!f&&Math.abs(i.s-t.s)<900;const{s:p,offset:d,yaw:u,steer:m,brake:g}=i,{roll:v,pitch:x,heave:y}=i.view;r.update(t,f?{s:p,offset:d,yaw:u,steer:m,brake:g,roll:v,pitch:x,heave:y}:null,!0,!n&&s!==2),r.root.visible&&(ke(r.root,i),r.uniforms.fade.value=Math.min(.45,r.uniforms.fade.value))}dispose(){const{second:t,view:o}=this;this.ghosts?.forEach(s=>s.dispose()),this.ghosts=null,this.world&&this.world===o.world&&(this.paths[1]?.dispose(),o.world.fitLighting(o.car,o.ext.root)),this.world=null,t&&(t.spray?.dispose(),t.crash?.dispose(),t.halos?.dispose(),t.probe.dispose(),t.ext.root.removeFromParent(),t.ext.root.traverse(s=>{s.geometry?.dispose();for(const n of[s.material].flat())n?.dispose()}),this.second=null)}}const re=K,an=e=>(e.lampsOut??1)>.4,Gd=new de,$d=new _s;function sr(e,t=!1){const o=new hs(t?16773082:16770750,t?2.45:2.55);o.position.set(-90,120,65);const s=t?4:40;return Object.assign(o.shadow.camera,{near:1,far:t?16:300,left:-s,right:s,top:s,bottom:-s}),o.shadow.camera.updateProjectionMatrix(),o.shadow.mapSize.setScalar(t?1536:2048),o.shadow.normalBias=t?.0019:1.04*(2*s/o.shadow.mapSize.x),o.shadow.bias=t?-4e-6:-75e-6,o.castShadow=!0,e.add(o,o.target,new ci(16776175,9208178,t?1.03:1.55)),o}const Oa={bicaz:"/env/fields.hdr",dobrogea:"/env/steppe.hdr",balea:"/env/rainfront.hdr",santa:"/env/autumn.hdr",apuseni:"/env/fields.hdr",circunvalar:"/env/fields.hdr"},rn=new Map;function Ga(e){return rn.has(e)||rn.set(e,yi(Oa[e]||Oa.circunvalar).then(t=>(t.mapping=Za,t))),rn.get(e)}function Yd(e){const t=new Ke;t.environment=e,t.environmentIntensity=.72,t.background=new xt("#293039"),t.fog=new Cn(2435632,.026),(t.userData.key=sr(t,!0)).position.set(-3,6,-3);const s=t.userData.rim=new hs(13625599,3.8);s.position.set(1,1,1.8),t.add(s);const n=t.userData.lift=new Gt;t.add(n);const i=t.userData.service=new hs(16773849,1.16);i.position.set(1,-2,-3),i.visible=!1,t.add(i);const a=new Mt({color:3291195,metalness:.08,roughness:.71}),r=t.userData.footprint=new mt;a.onBeforeCompile=c=>{c.uniforms.axles={value:r},c.vertexShader=`varying vec2 bay;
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
    `)};const h=new ot(new Lt(200,200),a);h.rotation.x=-Math.PI/2,h.receiveShadow=!0,n.add(h);for(const c of[2.78,2.82]){const l=new ot(new Tc(c,c+.011,140),new ne({color:12766154,transparent:!0,opacity:.22}));l.rotation.x=-Math.PI/2,l.position.y=.003,n.add(l)}return t}function Xd(){const e={halfSpan:{value:1.22},extent:{value:2.17}},t=new Pt({uniforms:e,depthWrite:!1,toneMapped:!1,vertexShader:`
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
      }`}),o=new ot(new Lt(80,40),t);return o.visible=!1,o.renderOrder=-2,o}class Qd{constructor(t,o=!1){const s=uc(t,o||ge),n=this.r=new pc({canvas:t,context:s,alpha:!0});this.light=o||ge,ge&&(n.capabilities.maxTextureSize=Math.min(n.capabilities.maxTextureSize,mc())),n.autoClear=!1,n.toneMapping=gc,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=xc,this.cam=new We(63,1,.13,1500),this.cam.layers.enable(er),this.steady=new ui,this.mirrors=new Jc(n.extensions.has("EXT_color_buffer_float"));const i=new vc(n),a=new Dl;this.studio=Yd(i.fromScene(a,.032).texture),this.wall=Xd(),this.studio.add(this.wall),this.ready=o||ge?Promise.resolve():Ga("santa").then(r=>{this.env=r}),this.title=new U0,i.dispose(),a.dispose(),this.fleet=new Qc(o||ge?1:3),this.probe=new Pn,this.budget=new bc,this.adaptive="auto",this.frameLimit=0,this.share=1,this.strain=0,this.orbit=0,this.orbitY=0,this.zoom=1,this.frame=0,this.drag=null,this.lastInteraction=-10,this.headlamps=!1,this.garageClock=0,this.garageSteer=0,this.lampsMoving=0,t.addEventListener("pointerdown",r=>{this.garage&&(this.fixed&&this.fixed!==4&&this.fixed<6&&this.setAngle(0,!0),this.drag=[r.clientX,r.clientY],t.setPointerCapture(r.pointerId))}),t.addEventListener("pointermove",r=>{if(this.drag){if(this.fixed>=6){const h=this.fixed===7?-1:1;this.orbit+=(r.clientX-this.drag[0])*.008*h,this.orbitY=rt(this.orbitY+(r.clientY-this.drag[1])*.006,-.59,.48)}else this.fixed===4?(this.orbit=rt(this.orbit+(r.clientX-this.drag[0])*.002,-.5,.5),this.orbitY=rt(this.orbitY+(r.clientY-this.drag[1])*.002,-.33,.32)):(this.orbit+=(r.clientX-this.drag[0])*.009,this.orbitY=rt(this.orbitY+(r.clientY-this.drag[1])*.007,-.23,.77));this.drag=[r.clientX,r.clientY],this.lastInteraction=performance.now()/1e3}}),t.addEventListener("lostpointercapture",()=>{this.drag=null}),t.addEventListener("wheel",r=>{this.garage&&(r.preventDefault(),this.zoom=rt(this.zoom+r.deltaY*82e-5,this.fixed>=6?.38:.74,1.37))},{passive:!1}),this.resize()}resize(t=this.preset||"high",o=null){this.preset=t,this.budget.reset(),this.share=1;let s=yc(t,this.custom,this.strain);this.split&&(s=Ea(s)),this.vr&&(s=Wn(s,t==="auto")),this.base=s;const n=s.effects;if(this.easeScenery(),this.vr)return this.quality=n,this.r.shadowMap.enabled=s.shadows!=="off",this.fitShadow();const i=o?.width??innerWidth,a=o?.height??innerHeight;this.quality=n,this.aspect=this.split?this.split.fit(Math.max(1,i),Math.max(1,a)):Math.max(1,i)/Math.max(1,a),this.r.setPixelRatio(this.pixelRatio=o?1:Math.min(window.devicePixelRatio,Math.sqrt(wc[s.resolution]/(i*a)),s.resolution==="ultra"?2:1.6)),this.r.setSize(Math.max(1,i),Math.max(1,a),!1),this.cam.aspect=this.aspect,this.cam.updateProjectionMatrix(),this.title.dirty=!0,this.cockpit?.resize(this.aspect),this.r.shadowMap.enabled=s.shadows!=="off",this.fitShadow()}easeScenery(){this.vr?this.detail=Wn(this.base,this.preset==="auto",this.vr.strain):this.split?this.detail=Ea(this.base,this.split.strain):this.detail=Mc(this.base,this.preset==="auto"?Math.min(2,this.strain):0)}scalePixels(t){t===this.share||this.vr||(this.share=t,this.r.setPixelRatio(this.pixelRatio*t))}get adapts(){return this.adaptive==="on"||this.adaptive!=="off"&&(this.preset==="auto"||this.quality!=="high")}fitPixels(t,o){if(this.vr||this.split||this.quality==="high")return;if(!this.adapts||o?.film)return this.scalePixels(1);const s=o&&!o.broadcast?this.budget.step:this.budget.observe(t,this.frameLimit,!0),n=innerWidth*this.pixelRatio,i=innerHeight*this.pixelRatio;this.scalePixels(li(s,Math.max(n,i),Math.min(n,i)))}fitShadow(){const{sun:t,base:o}=this,s=kc[o.shadows];if(!t||!s||t.shadow.mapSize.x===s)return;const{shadow:n}=t,{camera:i}=n;n.mapSize.setScalar(s),n.normalBias=1.04*(i.right-i.left)/s,n.map?.dispose(),n.map=null,this.frame=0}async setCar(t){if(this.car===t)return;const[o]=await Promise.all([this.fleet.load(t),this.ready]),[s,n]=o;this.ext?.root.removeFromParent(),this.ghost?.dispose(),this.ghost=null,this.title.exterior===this.ext&&(this.title.exterior=null,this.title.model=null),this.fleet.select(t,o),this.ext=s,this.cockpit=n,this.car=t,this.cockpit.scene.environment=this.env,this.cockpit.scene.environmentIntensity=.48,this.cockpit.resize(this.aspect),this.cockpit.setMirror(this.mirrors.centre.target.texture,this.mirrors.door.target.texture)}async setRival(t=null){if(this.rival?.car===t)return;const o=this.rivalTurn=(this.rivalTurn||0)+1;if(this.rival?.dispose(),this.rival=null,!t)return;const s=this.light?null:await t.exterior();o===this.rivalTurn&&(this.rival=new _d(t,s,s||this.ext),this.scene&&this.rival.addTo(this.scene))}async setTraffic(t=!1){this.cityLibrary=t?await Dd():null,!t&&(this.city?.dispose(),this.city=null)}async setSplit(t=null,o=!1){if(this.split?.dispose(),this.split=null,t){const s=new Od(this,o);await s.load(t),this.split=s}this.resize()}async cover(){if(this.light){this.showroom(),this.garage=!1,this.ext.setFinish?.(),this.title.dirty=!0;return}this.garage=!1,this.r.extensions.has("EXT_color_buffer_float")&&(this.optics??=new Fa(this.r)),await this.title.show(this.r,this.ext,this.car,this.env,this.optics,this.quality)}drawCover(t){if(this.scalePixels(1),!this.light)return this.title.draw(this.r,this.aspect,t);if(!this.title.dirty&&!this.title.photo)return;const o=this.coverCam??=new We(26,1,.05,30),s=this.aspect,n=s>1.05,i=this.car.pickup?7.54:6.88;o.position.set(-5.09,1.52,-8.19),o.lookAt(0,.68,0),o.fov=2*we.radToDeg(Math.atan(Math.max(n?i/s:5.54/s,3.98)/19.35)),o.setViewOffset(s,1,n?-.178*s:-.015*s,n?.032:-.11,s,1),this.studioFrame(o),this.title.dirty=this.title.photo=!1}still(){return new fd(!!this.optics&&this.quality==="high")}director(t){return new yd(t,this.world)}preroll(t,o){this.frame=0,this.chaseHeading=null,this.spray.clear(),this.world.paths?.clear();const s=new zc(t),n=new _e,i=Math.max(o-ds*3,t.start,t.cuts.findLast(h=>h<=o)??0),a=!!this.optics&&this.quality==="high";let r=i;for(let h=i;h<=o;h=Math.min(o,h+(o-h>144?10:4))){const c=s.atTick(h);if(this.world.paths?.update(c.s,c.view),h>o-156&&(ke(n,c),this.spray.update(n,c,0,(h-r)/ds,this.r.domElement,this.cam,this.sunVector,a,this.quality)),h===o)break;r=h}this.spray.flecks.uniforms.drift.value.set(0,0,0)}prepareStudio(){if(!this.light)return this.workshopLight??=ll(this.studio).catch(t=>{console.warn("Using the neutral inspection lights",t)})}showroom(t=!1){this.garage=!0,(!t||this.fixed===8&&!this.car.estate&&!this.car.pickup)&&(this.panels=new tl,this.fixed=0,this.orbit=-.82,this.orbitY=.015,this.zoom=1,this.pan=0),t||(this.headlamps=!1),this.ext.setFinish?.(null,0,0,this.headlamps),this.lastInteraction=performance.now()/1e3,this.studio.add(this.ext.root),this.studio.userData.footprint.set(this.car.dynamics.track/2,this.car.dynamics.wheelbase/2),this.ext.root.visible=!0,this.ext.root.position.set(0,-.002,0),this.ext.root.rotation.set(0,0,0),this.big=this.car.dynamics.halfLength>2.7?this.measure():null,this.garageSteer=this.fixed?0:.12,this.ext.update({...this.garagePose,rainClock:void 0}),this.ext.update(this.garagePose),this.drawGarage(0)}measure(){const t=new mo,o=new mo;this.ext.root.updateWorldMatrix(!0,!0),this.ext.root.traverseVisible(i=>{!i.isMesh||[i.material].flat().some(a=>a.transparent)||(i.geometry.boundingBox||i.geometry.computeBoundingBox(),t.union(o.copy(i.geometry.boundingBox).applyMatrix4(i.matrixWorld)))});const{min:s,max:n}=t;return{tall:n.y,length:n.z-s.z,width:2*Math.max(n.x,-s.x),middle:(s.z+n.z)/2,tail:n.z}}get garagePose(){return{...this.panels.pose,steer:this.garageSteer,lights:this.headlamps,rainClock:this.garageClock,occupied:!1}}switchLamps(){this.ext.update(this.garagePose),this.headlamps=!this.headlamps,this.ext.setFinish?.(null,0,0,this.headlamps),this.ext.update(this.garagePose),this.lampsMoving=1}setAngle(t,o=!1){this.fixed=t,this.panels.select(t),this.pan=0,o||(this.orbit=[-.82,0,-Math.PI*.5,Math.PI,0,Math.PI-25.6979*Math.PI/180,2.52,Math.PI*.5,Math.PI+.248][t]),this.orbitY=o?-.145:0,this.zoom=1,this.lastInteraction=performance.now()/1e3,this.garageSteer=0,this.ext.update(this.garagePose),document.querySelectorAll(".angles button").forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.act==="angle:"+t)))}studioFrame(t){this.vr||(this.shineLamps(t),this.r.clear(),this.optics&&this.quality==="high"?this.optics.drawInterior(this.r,this.studio,t,!0):this.r.render(this.studio,t))}shineLamps(t){const o=!!this.garage&&this.headlamps;o&&this.lampShow?.car!==this.car.livery&&(this.lampShow?.dispose(),this.lampShow=new sl(this.studio,this.car)),this.lampShow?.update(this.ext.root,t,o&&an(this.ext),this.fixed!==7)}serviceView(t){const o=this.fixed===6,s=this.serviceCamera??=new We(42,1,.022,30),n=this.orbit,i=this.panels.pose,a=i.open;this.ext.update({...t,...i,underside:!o,lights:this.headlamps,rainClock:this.garageClock,occupied:!1}),s.aspect=this.aspect;const r=Math.max(1,1.36/this.aspect),h=o?rt(1.075+this.orbitY,.46,1.53):rt(1.32+this.orbitY,.69,1.555),c=n-Math.PI,{rearEngine:l,pickup:f}=this.car,p=o?((l?1.67:1.88)+.76*(1-a))*r*this.zoom:Math.max(this.big?this.big.width*1.7:3.82,(this.big?this.big.length*1.75:f?7.88:7.27)/this.aspect)*this.zoom,d=p*Math.cos(h),u=o?new re(.029,f?.79:.711,(l?1.476:f?-1.587:-1.46)+this.pan):new re(.02,.261,(this.big?.middle??.052)+this.pan);s.position.set(Math.sin(n)*d,p*Math.sin(h)*(o?1:-1),-Math.cos(n)*d).add(u),s.up.set(0,1,0),o||s.up.set(Math.sin(c),0,-Math.cos(c)),s.lookAt(u),s.setViewOffset(this.aspect*1e3,1e3,(o?-27:this.aspect>1.3?-62:-38)*this.aspect,o?6:9,this.aspect*1e3,1e3),s.updateProjectionMatrix(),this.studioFrame(s)}cargoView(){const t=this.cargoCamera??=new We(42,1,.022,30),o=this.panels.pose,s=o.gate;this.ext.update(this.garagePose),t.aspect=this.aspect;const n=rt((1-this.zoom)*1.95,0,1)*s,i=this.car.pickup,a=this.orbit,r=i?rt(.61+.174*n+this.orbitY,.08,1.344):rt(.17+.084*n+this.orbitY,-.12,.555),h=(i?3.46+.085*s:3.69-.08*s)*Math.max(1,1.38/this.aspect)*this.zoom,c=h*Math.cos(r),l=i?new re(this.pan,.913-.146*n,1.442+.067*s):new re(this.pan,.978+.114*s-.298*n,1.726+.068*n);t.position.set(Math.sin(a)*c,h*Math.sin(r),-Math.cos(a)*c).add(l),t.lookAt(l),t.updateProjectionMatrix(),this.studioFrame(t)}drawGarage(t,o=null){if(this.vr)return;this.scalePixels(1),this.garageClock+=t,this.lampsMoving=Math.max(0,this.lampsMoving-t);const s=this.panels.advance(t,this.garageSound)||this.headlamps||this.lampsMoving>0,{key:n,rim:i,lift:a,photo:r,room:h,neutral:c}=this.studio.userData,l=this.fixed===6,f=this.fixed===7;if(this.studio.environmentIntensity=f?.36:l?.42:.653,n.position.set(...f?[-2,-3.6,.6]:l?[-1.8,4,1.3]:[-3,6,-3]),n.intensity=f?3.5:l?2.36:2.45,i.intensity=f?.43:l?1.35:3.64,a.visible=!f,this.studio.userData.service.visible=this.fixed===7,this.wall.visible=this.fixed>0&&this.fixed<4,h&&(a.visible=!1,h.visible=!f&&!this.wall.visible,this.studio.environment=h.visible?r:c,h.visible?(this.studio.environmentIntensity=l?.93:1.04,n.position.set(3.92,5.61,-2.36),n.intensity=l?2.16:1.88,i.position.set(-3.3,1.66,1.7),i.intensity=l?1.52:1.07):i.position.set(1,1,1.8)),this.fixed===8)return n.position.set(-2.12,1.79,4.3),n.intensity=1.58,i.intensity=.61,this.cargoView();if(this.fixed>=6)return this.serviceView(o);if(s&&this.ext.update(this.garagePose),this.fixed===5){const{big:x}=this,y=this.bootView??=On();Object.assign(y,On(),x&&{height:x.tall*.46,pan:x.tail-1.6,radius:x.tall*1.75,elevation:7,angle:30,roll:0});const b=this.cam;y.place(b,this.ext.root);const w=Math.min(1,this.aspect/.99)*(this.car.estate?.923:this.car.pickup?.845:this.car.rearEngine?1.04:1);b.fov=2*Math.atan(Math.tan(b.fov*Math.PI/360)*this.zoom/w)*180/Math.PI,b.aspect=this.aspect,b.updateProjectionMatrix(),this.studioFrame(b);return}if(this.fixed===4){const x=this.cockpit,y=this.inside??=new We(48,1,.022,6);y.position.set(...this.car.cabView??[.244,.152,.55]),y.rotation.set(-.468+this.orbitY,this.orbit,0,"YXZ"),y.fov=rt(2*Math.atan(.696/this.aspect)*180/Math.PI,43.5,78)*this.zoom,y.aspect=this.aspect,y.updateProjectionMatrix(),x.scene.environment=this.env,x.scene.environmentIntensity=.51,x.scene.background=this.env,x.scene.backgroundBlurriness=.026,x.scene.backgroundIntensity=.64,x.lightCabin?.(new re(-2,3,-2),2.13,new xt(16775666),1.58),x.update({steeringAngle:.274,shake:0,lights:this.headlamps,rainClock:this.garageClock}),x.mirror.visible=!1,x.outside&&(x.outside.visible=!1),this.r.clear(),this.optics&&this.quality==="high"?this.optics.drawInterior(this.r,x.scene,y):this.r.render(x.scene,y),x.mirror.visible=!0,x.outside&&(x.outside.visible=!0),x.scene.background=null;return}if(this.fixed){const x=this.car.pickup,{big:y}=this,b=this.fixed===2,w=y&&b?y.middle:0,k=y?y.length/2+3:6,M=(y?Math.max(y.tall*1.32,(b?y.length*1.16:y.width*1.2)/this.aspect):Math.max(x?2.54:2.35,(b?x?5.72:5.4:2.55)/this.aspect))*this.zoom,_=M*this.aspect*.5,C=this.ortho??=new ai;Object.assign(C,{left:-_,right:_,top:M*.5,bottom:-M*.5,near:.1,far:k*2+4}),C.position.set(Math.sin(this.orbit)*k,y?y.tall*.48:x?.768:.68,w-Math.cos(this.orbit)*k),C.lookAt(0,C.position.y,w),C.updateProjectionMatrix(),this.wall.quaternion.copy(C.quaternion),this.wall.position.set(-Math.sin(this.orbit)*(k-2),0,Math.cos(this.orbit)*(k-2));const{halfSpan:S,extent:z}=this.wall.material.uniforms;S.value=(b?this.car.dynamics.wheelbase:this.car.dynamics.track)*.5,z.value=b?y?y.length*.5:x?2.413:this.car.rearEngine?2.022:2.16:1.02,this.shineLamps(C),this.r.clear(),this.r.render(this.studio,C);return}!this.drag&&performance.now()/1e3-this.lastInteraction>4&&(this.orbit+=t*.1);const p=this.orbit,d=.19+this.orbitY,{big:u}=this,m=u?.middle??0,g=this.cam,v=(u?5.1+u.length*.85:this.car.pickup?8.405:this.car.rearEngine?7.41:7.8)*Math.max(1,1.53/this.aspect)*this.zoom;g.position.set(Math.sin(p)*v*Math.cos(d),.84+Math.sin(d)*v,m-Math.cos(p)*v*Math.cos(d)),g.fov=30,g.lookAt(0,u?u.tall*.42:this.car.pickup?.632:.55,m),g.updateProjectionMatrix(),this.studioFrame(g)}async race(t,o=ri(t),s=()=>{}){s("files"),this.garage=!1,this.chaseHeading=null,this.frame=0,this.budget.reset(),this.preset==="auto"&&this.strain>2&&this.resize();const{textures:n}=this.base;if(this.track!==t||this.climate!==o||this.textures!==n){this.textures=n,this.climate=o,this.world?.dispose?.(),this.city?.dispose(),this.city=null,this.sun?.shadow.dispose(),this.crash?.dispose(),this.spray?.dispose(),this.drizzle?.dispose(),this.halos?.dispose();const a=this.scene=new Ke,r=t.id==="santa";a.fog=new Cn(o.fog,o.density),a.background=a.fog.color;const[h,c,l,f,p,d,u]=await Promise.all([this.light?this.studio.environment:Ga(t.id),R0(t),Uf(),r?fh():null,bi(),t.id==="apuseni"?Of():null,t.layby?null:Jl()]);s("world"),ge&&await new Promise(g=>setTimeout(g)),a.environment=h,this.cam.far=c?4600:1500,this.mirrorFar=c?4600:380,a.environmentIntensity=o.environment,this.cockpit.scene.environment=a.environment,this.cockpit.scene.environmentIntensity=.24,this.sun=sr(a),this.fitShadow(),this.sun.intensity=o.sun,this.sun.color.set(o.sunColor),this.sunVector=new re(...No(t));const m=a.children.find(g=>g.isHemisphereLight);m.layers.enable(ut),this.sun.layers.enable(ut),m.color.set(o.sky),m.groundColor.set(o.ground),m.intensity=o.bounce,this.r.extensions.has("EXT_color_buffer_float")&&(this.optics??=new Fa(this.r)),this.illumination=new td(t,o,a,this.sun,m),this.world=Hi(a,t,this.illumination.live,{survey:c,stones:l,wood:f,trees:p,yards:d,faces:u,textures:n}),this.track=t,this.aimSun=Q0(this.sun,this.sunVector,this.world.shadowCentre),this.roadAhead=new re,s("pictures"),await this.world.ready,this.world.prepare(this.r),this.spray=new pi(a,o,this.car.dynamics),this.crash=new ki(a,this.world),this.halos=null,this.drizzle=o.rain?new Ki(a,o,!1,t):null}(!this.halos||this.stageCar!==this.car)&&(this.halos?.dispose(),this.stageCar=this.car,this.world.fitLighting(this.car,this.ext.root),this.halos=new Ps(this.scene,this.car)),this.cockpit.scene.environment=this.scene.environment,this.cockpit.scene.environmentIntensity=.24,this.ext.prepareStage?.(),this.spray.clear(),this.scene.add(this.ext.root),this.ghost&&(this.ghost.root.visible=!1,this.scene.add(this.ghost.root)),this.rival?.addTo(this.scene),this.cityLibrary&&(this.city??=new Ud(this.cityLibrary,this.world,o,64,!ge),this.scene.add(this.city.root)),this.split?.prepare();const i=[this.scene.uuid,this.ext.root.uuid,this.quality,this.rival?.ghost.root.uuid,this.city?.root.uuid,this.split?.second.ext.root.uuid].join();this.warmed!==i&&(this.warmed=i,s("shaders"),await this.warm())}async warm(){const{r:t,scene:o,cam:s}=this,n=this.cockpit.scene,a=!!this.optics&&this.quality==="high"?this.optics.sceneBuffer:null,r=t.getRenderTarget();t.setRenderTarget(a);const h=[t.compileAsync(o,s),t.compileAsync(n,this.cockpit.camera)];if(t.setRenderTarget(r),await Promise.all(h),ge||o!==this.scene)return;const c=[],l=[];for(const d of[o,n])d.traverse(u=>{u.visible||(c.push(u),u.visible=!0),u.frustumCulled&&(u.isMesh||u.isPoints||u.isLine)&&(l.push(u),u.frustumCulled=!1)});const f=new Ot;t.getScissor(f);const p=t.getScissorTest();try{a||(t.setScissor(0,0,1,1),t.setScissorTest(!0)),t.setRenderTarget(a),t.render(o,s),t.render(n,this.cockpit.camera)}finally{t.setRenderTarget(r),t.setScissor(f),t.setScissorTest(p);for(const d of c)d.visible=!1;for(const d of l)d.frustumCulled=!0}}draw(t,o,s,n=1,i=null,a=s,r=null,{duel:h=!1,rival:c=null}={}){const{vr:l}=this;if(l&&!l.live)return;this.fitPixels(a,i);const f=!!t.excursion;f&&(i?i.broadcast:!Gn)&&(o=2,i=null);const p=o===Dc,d=jc(o),u=p!==this.lastShoulder||!Gn;this.wasFalling=f;const{track:m,s:g,yaw:v}=t,{cam:x,r:y,split:b}=this,w=l?.pane??b?.pane??y.domElement,k=this.ext.root,M=k.position;let _=ke(k,t),C=0;if(l){const{x:W,y:X,z:J}=M;C=Sc(k,t,l.ahead),_={..._,x:_.x+M.x-W,y:_.y+M.y-X,z:_.z+M.z-J}}r&&!this.ghost&&this.ext.silhouette&&(this.ghost=new Ss(this.ext,this.car.dynamics),this.scene.add(this.ghost.root)),this.ghost?.update(t,!h&&(f||t.field)?null:r,h,d!==2),this.rival?.update(t,c,s,this.climate.wetness,d!==2);const S=_.heading+v+C,z=k.rotation.x,P=k.rotation.z,D=t.view,A=t.lights??!0,F=rt(t.speed/130,0,1),j=rt(t.rate*.063+.108*Math.atan2(t.v,Math.max(3,Math.abs(t.u))),-.106,.106)*n,R=t.impact*Math.sin(t.elapsed*76)*.067+(t.scrape||0)*Math.sin(t.elapsed*123)*.006,T=t.shake*.061+t.bump*Math.sin(t.elapsed*78)*.012,L=(R+t.heave*1.16+T)*n;k.visible=d!==0,this.roadAhead.set(M.x+Math.sin(S)*13,M.y,M.z-Math.cos(S)*13);const U=this.aimSun(this.roadAhead,!this.frame);if((this.chaseHeading==null||this.lastMode!==2||this.lastShot)&&(this.chaseHeading=S),d===2&&i)i.place(x,k,t,this.world,n);else if(f)_c(x,t,this.world);else if(d===2){const W=Math.atan2(t.v,Math.max(3,Math.abs(t.u))),X=Math.min(1,Math.hypot(t.u,t.v)/6),J=S+.59*W*X;this.chaseHeading+=Math.atan2(Math.sin(J-this.chaseHeading),Math.cos(J-this.chaseHeading))*(1-Math.exp(-4.86*s));const tt=this.chaseHeading,Q=this.car.chase.distance+F*.3,lt=m.sample(g-Q),ct=_.x-Math.sin(tt)*Q,St=_.z+Math.cos(tt)*Q,pt=Math.cos(lt.heading),_t=Math.sin(lt.heading),kt=(ct-lt.x)*pt+(St-lt.z)*_t,wt=m.width*.5+.26,gt=t.field?0:rt(kt,-wt,wt)-kt,te=(kt+gt)*lt.bank,Bt=Cc(ct,lt.y,St,this.car.chase.height+F*.18);if(x.position.set(ct+pt*gt,lt.y+te+Bt+L*.58,St+_t*gt),t.field){x.position.y=_.y+Bt+L*.58;const Tt=x.position.y;Pc(x.position,new re(_.x,_.y+.83,_.z),this.world,.65),x.position.y=Tt+this.steady.raise(x.position.y-Tt,s)}const pe=rt(S-tt,-.42,.42)*.54,bt=tt+pe,Ut=t.field?rt(t.field.grade*2.35,-.73,.45):_.slope*3.4;x.lookAt(_.x+Math.sin(bt)*3.4,_.y+(this.car.chase.aim??1.13)+Ut+F*.11,_.z-Math.cos(bt)*3.4),x.rotateZ((P*.23-D.roll*.24+R*.074)*n),x.fov=45+F*6}else{const W=d===1,{origin:X,rail:J}=Ac(t.spec.loads?.key),tt=W?new re(...this.car.hood.eye):new re(...X);W||(p?tt.set(tt.x+J.x,tt.y+J.y,tt.z+J.z):tt.x+=.02),x.position.copy(tt.applyQuaternion(k.quaternion).add(M)),x.position.y+=L;const Q=W?this.car.hood.tilt:p?J.pitch:.048;x.rotation.set(z-Q+D.pitch*(W||p?.88:.51)*n+L*.28,-S-(W?0:p?J.yaw:j)+T*.087*t.bumpSide*n,P-D.roll*(W||p?.91:.64)*n,"YXZ"),f&&x.quaternion.copy(k.quaternion).multiply(Gd.setFromEuler($d.set(-Q,W||!p?0:-J.yaw,0))),x.fov=p?J.fov:(W?62:58)+F*3}!i&&x.aspect<1.05&&(x.fov+=Math.min(26,38*(1.05-x.aspect))),this.city?.update(t.traffic,x,D.rainClock),i?this.steady.forget():this.steady.follow(x,M,f?"falling":t.field?"verge":"road",o,s),x.updateProjectionMatrix();const B=i?.film;B?i.expose(x,k,t,D,y.domElement):i&&fi(x,i);const I=this.illumination.sample(g,D.rainClock);D.rearCabin=!!i?.rearCabin;const{reflections:q}=this.detail??={reflections:this.quality},$=A&&an(this.ext);this.world.update(g,b?.follower?0:s,x,this.detail,k,D,d,$);let N=null;(k.visible||p&&this.quality!=="low")&&this.probe&&(N=this.probe.capture(y,this.scene,this.world,M,q,!this.frame||u||d!==this.lastMode));const V=d?0:this.mirrors.pass(this.frame,q,u||this.lastMode!==d);if((k.visible||V)&&this.probe){const W=.21+.86*D.film.rear;this.ext.setFinish?.(N,this.climate.wetness,W,A,D.cover)}this.ext.update(D,!!V),this.crash?.update(t,k,B?i.ray.time:0),this.drizzle?.update(x,s,this.quality,y,k,t,$,B?i.ray:null,i?.broadcast,this.world.lamps),(b||l)&&this.drizzle?.uniforms.screen.value.set(w.width,w.height),this.halos?.update(k,x,this.climate.wetness,D,d,A&&an(this.ext)),b?.aside(x);const G=!!this.optics&&this.quality==="high";if(this.spray?.update(k,t,d,s,w,x,this.sunVector,G,this.quality),this.spray){const W=this.spray.flecks;W.uniforms.shutter.value=B?.0025:.0128,B&&(W.uniforms.seconds.value+=i.ray.time)}const H=this.adapts&&!B?this.budget.step:0;if(!f&&Math.abs(t.offset)<m.width*.5+4&&this.world.reflect(y,x,g,q,k,H,d===2),y.shadowMap.autoUpdate=U||d!==0||this.lastMode!==d,G){(u||d!==this.lastMode)&&this.budget.restart();const W=this.adapts&&(!i||i.broadcast)?this.budget.observe(a,this.frameLimit):0;this.preset==="auto"&&this.budget.short>2&&this.strain<3&&(this.budget.short=0,this.strain++,this.easeScenery(),this.onStrain?.(this.strain));const X=!d&&this.cropCabin!==!1&&!t.spec.fullScreen&&t.spec.loads?.key!=="renault4"?Pl(p,this.aspect,j):null;this.optics.draw(y,this.scene,x,this.sun,I,{vehicle:t,mode:d,focus:i?.focus||0,aperture:i?.aperture,car:d?k:null,dt:s,blur:this.blur,band:X,level:W,reset:!!B||!this.frame||u||i!==this.lastShot,film:B}),this.spray.draw(y,x,this.optics.frames.before.texture),B&&B.add(y,x)}else l?l.road(d,p,x.layers.mask):(y.clear(),y.render(this.scene,x));if(y.shadowMap.autoUpdate=!0,!d){if(V&&this.mirrors.capture(y,this.scene,this.world,this.ext,V,this.mirrorFar),this.cockpit.lightCabin){const W=m.id==="santa",X=I,J=this.sunVector.clone().applyQuaternion(k.quaternion.clone().invert()),tt=D.cover||0;this.cockpit.lightCabin(J,X.sun*.89*(1-.88*tt),this.sun.color,X.bounce*(W?.87:1.04)*(1-.69*tt),{car:k,climate:X,reflection:N,shadow:y.shadowMap.enabled?this.sun.shadow:null}),this.cockpit.scene.environmentRotation.y=S}this.cockpit.update({...D,track:m,s:g,shoulder:p,occupied:p||this.hands!==!1,aspect:l?16/9:this.aspect,shake:n,lateral:t.ay,forward:t.ax,shakeSpeed:t.shake,look:j,background:this.quality==="high"?this.optics?.frames.before:null}),l?l.cabin():this.optics&&this.quality==="high"?this.optics.drawInterior(y,this.cockpit.scene,this.cockpit.camera):(y.clearDepth(),y.render(this.cockpit.scene,this.cockpit.camera))}this.lastShoulder=p,this.lastMode=d,this.lastShot=i,this.frame++}}export{Qd as RallyRenderer};
