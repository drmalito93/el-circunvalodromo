import{P as $e,W as Re,H as se,S as $t,Q as Me,E as Fs,D as pr,F as ds,a as xe,L as ii,b as Ct,c as _e,d as It,R as ri,T as bo,e as ci,f as li,g as Ht,G as Qt,h as fi,i as te,M as ot,j as hi,k as zt,B as po,l as yt,V as gt,m as Ut,n as he,A as Qe,I as ae,C as vt,o as Ft,O as mr,p as Mt,q as qt,r as Dt,s as Ls,t as nt,u as et,v as Ee,w as K,x as at,y as ze,z as Dn,J as dt,K as An,N as E,U as zo,X as Se,Y as gr,Z as vr,_ as ke,$ as je,a0 as xr,a1 as xt,a2 as br,a3 as it,a4 as yr,a5 as wr,a6 as rt,a7 as $,a8 as Lt,a9 as tt,aa as ft,ab as Mr,ac as zr,ad as kr,ae as Tn,af as Go,ag as Rs,ah as _r,ai as Ce,aj as Sr,ak as Jt,al as Je,am as jn,an as ut,ao as Cr,ap as Fn,aq as X,ar as Q,as as pt,at as Ne,au as Ve,av as Pr,aw as Dr,ax as ui,ay as Ar,az as Tr,aA as jr,aB as Fr,aC as Lr,aD as Eo,aE as Rr,aF as Ur,aG as Us,aH as qr,aI as Wo,aJ as vn,aK as Br,aL as Nr,aM as Bo,aN as Vr,aO as Ir,aP as Er,aQ as Wr,aR as Or,aS as vs,aT as Gr,aU as Yr,aV as $r,aW as Hr,aX as xn,aY as ye,aZ as le,a_ as Xr,a$ as Kr,b0 as Zr,b1 as Qr,b2 as Jr,b3 as tc,b4 as ec,b5 as oc,b6 as me,b7 as Kn,b8 as sc,b9 as di,ba as qs,bb as pi,bc as nc,bd as ac,be as ic,bf as rc,bg as Ln,bh as cc,bi as Vs,bj as mi,bk as bn,bl as gi,bm as Rn,bn as xs,bo as vi,bp as lc,bq as Un,br as fc,bs as Zn,bt as Qn,bu as hc,bv as xi,bw as Nt,bx as uc,by as dc,bz as pc,bA as bi,bB as mc,bC as gc,bD as vc,bE as bs,bF as xc,bG as bc,bH as yc,bI as wc,bJ as yi,bK as wi,bL as Mc,bM as zc,bN as kc,bO as _c,bP as Sc,bQ as Cc,bR as Pc,bS as Dc,bT as Ac,bU as Tc,bV as jc,bW as Fc,bX as Lc,bY as Rc,bZ as Jn,b_ as Uc,b$ as qc,c0 as Bc,c1 as Nc,c2 as Vc,c3 as Ic}from"./index-CkCoN6fI.js";function ta([e,t],o){function s(n){if(n.geometry&&o(n.geometry),!!n.material)for(const i of Array.isArray(n.material)?n.material:[n.material]){o(i);for(const[a,r]of Object.entries(i))r?.isTexture&&!r.isRenderTargetTexture&&a!=="envMap"&&o(r)}}e.root.traverse(s),t.scene.traverse(s)}class Ec{constructor(t=3){this.limit=Math.max(1,t),this.models=new Map}async load(t){return this.models.get(t)??Promise.all([t.exterior(),t.cockpit()])}select(t,o){const s=this.models;if(s.delete(t),s.set(t,o),s.size<=this.limit)return;const n=s.keys().next().value,i=new Set;ta(s.get(n),a=>i.add(a)),s.delete(n);for(const a of s.values())ta(a,r=>i.delete(r));for(const a of i)a.dispose()}}class ea{constructor(t,o,s){this.defaultSize=[t,o],this.eye=new $e(12,t/o,.055,380),this.target=new Re(t,o,s?{type:se}:{colorSpace:$t}),this.target.texture.name="Driving mirror",this.ray=new Me,this.angles=new Fs(0,0,0,"YXZ")}aim(t,{point:o,down:s,out:n=0,fov:i,aspect:a,pixels:r=this.defaultSize},f){const l=this.eye,[h,c]=r,u=a??h/c;(this.target.width!==h||this.target.height!==c)&&this.target.setSize(h,c),(l.fov!==i||l.far!==f||l.aspect!==u)&&(l.aspect=u,l.far=f,l.fov=i,l.updateProjectionMatrix()),l.position.fromArray(o).applyMatrix4(t.matrixWorld),t.getWorldQuaternion(l.quaternion),this.ray.setFromEuler(this.angles.set(-s,Math.PI-n,0)),l.quaternion.multiply(this.ray)}render(t,o){t.setRenderTarget(this.target),t.clear(),t.render(o,this.eye)}}class Wc{constructor(t){this.centre=new ea(456,120,t),this.door=new ea(224,128,t)}pass(t,o,s){if(s||t===0)return 3;const n=o==="high"?3:o==="medium"?5:o==="minimum"?12:8,i=t%n;return i===0?1:i===Math.floor(n/2)?2:0}capture(t,o,s,n,i,a){const{root:r,mirrors:f}=n;if(!i||!f)return;const{frame:l,centre:h,door:c}=f,u=r.visible,d=t.shadowMap.autoUpdate,p=t.getRenderTarget();try{t.shadowMap.autoUpdate=!1,s.rearView(!0),r.visible=!0,l.updateWorldMatrix(!0,!1),i&1&&(this.centre.aim(l,h,a),this.centre.render(t,o)),i&2&&(this.door.aim(l,c,a),this.door.render(t,o))}finally{s.rearView(!1),r.visible=u,t.shadowMap.autoUpdate=d,t.setRenderTarget(p)}}dispose(){this.centre.target.dispose(),this.door.target.dispose()}}class oa{constructor(t,o,s){this.name=t,this.rise=o,this.fall=s,this.up=!1,this.phase=0,this.delay=null}advance(t,o){if(this.up){if(this.phase===1)return!1;this.delay===null&&(o?.("lift"+this.name),this.delay=.075);const s=Math.min(this.delay,t);this.delay-=s,this.phase=Math.min(1,this.phase+(t-s)/this.rise)}else{if(!this.phase)return this.delay=null,!1;this.phase=Math.max(0,this.phase-t/this.fall),this.phase||(this.delay=null,o?.("shut"+this.name))}return!0}get opening(){return this.phase*(2-this.phase)}}class Oc{constructor(){this.hatch=new oa("Hatch",1.02,.58),this.bonnet=new oa("Bonnet",.83,.47),this.active=null}select(t){const o=t===8?this.hatch:t===6?this.bonnet:null;this.active!==o&&(this.active&&(this.active.up=!1),this.active=o,o&&(o.up=!0))}toggle(){this.active&&(this.active.up=!this.active.up)}advance(t,o){if(!(t>0))return!1;const s=this.bonnet.advance(t,o),n=this.hatch.advance(t,o);return s||n}get pose(){return{gate:this.hatch.opening,open:this.bonnet.opening,inspection:this.hatch.up||this.hatch.phase>0}}}class Gc extends pr{constructor(t){super(t),this.type=se}parse(t){const a=function(S,C){switch(S){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(C||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(C||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(C||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(C||""))}},c=function(S,C,_){C=C||1024;let P=S.pos,A=-1,D=0,F="",T=String.fromCharCode.apply(null,new Uint16Array(S.subarray(P,P+128)));for(;0>(A=T.indexOf(`
`))&&D<C&&P<S.byteLength;)F+=T,D+=T.length,P+=128,T+=String.fromCharCode.apply(null,new Uint16Array(S.subarray(P,P+128)));return-1<A?(S.pos+=D+A+1,F+T.slice(0,A)):!1},u=function(S){const C=/^#\?(\S+)/,_=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,k=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*FORMAT=(\S+)\s*$/,A=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,D={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let F,T;for((S.pos>=S.byteLength||!(F=c(S)))&&a(1,"no header found"),(T=F.match(C))||a(3,"bad initial token"),D.valid|=1,D.programtype=T[1],D.string+=F+`
`;F=c(S),F!==!1;){if(D.string+=F+`
`,F.charAt(0)==="#"){D.comments+=F+`
`;continue}if((T=F.match(_))&&(D.gamma=parseFloat(T[1])),(T=F.match(k))&&(D.exposure=parseFloat(T[1])),(T=F.match(P))&&(D.valid|=2,D.format=T[1]),(T=F.match(A))&&(D.valid|=4,D.height=parseInt(T[1],10),D.width=parseInt(T[2],10)),D.valid&2&&D.valid&4)break}return D.valid&2||a(3,"missing format specifier"),D.valid&4||a(3,"missing image size specifier"),D},d=function(S,C,_){const k=C;if(k<8||k>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);k!==(S[2]<<8|S[3])&&a(3,"wrong scanline width");const P=new Uint8Array(4*C*_);P.length||a(4,"unable to allocate buffer space");let A=0,D=0;const F=4*k,T=new Uint8Array(4),R=new Uint8Array(F);let j=_;for(;j>0&&D<S.byteLength;){D+4>S.byteLength&&a(1),T[0]=S[D++],T[1]=S[D++],T[2]=S[D++],T[3]=S[D++],(T[0]!=2||T[1]!=2||(T[2]<<8|T[3])!=k)&&a(3,"bad rgbe scanline format");let L=0,q;for(;L<F&&D<S.byteLength;){q=S[D++];const B=q>128;if(B&&(q-=128),(q===0||L+q>F)&&a(3,"bad scanline data"),B){const V=S[D++];for(let Y=0;Y<q;Y++)R[L++]=V}else R.set(S.subarray(D,D+q),L),L+=q,D+=q}const U=k;for(let B=0;B<U;B++){let V=0;P[A]=R[B+V],V+=k,P[A+1]=R[B+V],V+=k,P[A+2]=R[B+V],V+=k,P[A+3]=R[B+V],A+=4}j--}return P},p=function(S,C,_,k){const P=S[C+3],A=Math.pow(2,P-128)/255;_[k+0]=S[C+0]*A,_[k+1]=S[C+1]*A,_[k+2]=S[C+2]*A,_[k+3]=1},m=function(S,C,_,k){const P=S[C+3],A=Math.pow(2,P-128)/255;_[k+0]=xe.toHalfFloat(Math.min(S[C+0]*A,65504)),_[k+1]=xe.toHalfFloat(Math.min(S[C+1]*A,65504)),_[k+2]=xe.toHalfFloat(Math.min(S[C+2]*A,65504)),_[k+3]=xe.toHalfFloat(1)},g=new Uint8Array(t);g.pos=0;const v=u(g),x=v.width,w=v.height,y=d(g.subarray(g.pos),x,w);let b,z,M;switch(this.type){case ds:M=y.length/4;const S=new Float32Array(M*4);for(let _=0;_<M;_++)p(y,_*4,S,_*4);b=S,z=ds;break;case se:M=y.length/4;const C=new Uint16Array(M*4);for(let _=0;_<M;_++)m(y,_*4,C,_*4);b=C,z=se;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:x,height:w,data:b,header:v.string,gamma:v.gamma,exposure:v.exposure,type:z}}setDataType(t){return this.type=t,this}load(t,o,s,n){function i(a,r){switch(a.type){case ds:case se:a.colorSpace=ii,a.minFilter=Ct,a.magFilter=Ct,a.generateMipmaps=!1,a.flipY=!0;break}o&&o(a,r)}return super.load(t,i,s,n)}}async function Mi(e){const t=await _e(e,"Lighting map could not be loaded"),{data:o,width:s,height:n,type:i}=new Gc().parse(t),a=new It(o,s,n,ri,i);return a.colorSpace=ii,a.minFilter=a.magFilter=Ct,a.flipY=!0,a.needsUpdate=!0,a}const zi=`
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
`;function Yc(e){const t=new ot(new hi(5,32,20),new zt({uniforms:{workshop:{value:e}},depthWrite:!1,side:po,vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w;
      }
    `,fragmentShader:zi+`
      varying vec3 direction;
      void main(){
        gl_FragColor=vec4(room(normalize(direction)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}));return t.frustumCulled=!1,t.renderOrder=-10,t.name="Workshop walls",t}const $c=`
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
`;function Hc(e,t,o,s){const n=new yt({name:"Worn workshop floor",color:6711142,fog:!1,map:t,normalMap:o,normalScale:new gt(.29,.29),metalness:.09,roughness:.7});n.onBeforeCompile=a=>{a.uniforms.axles={value:s},a.uniforms.workshop={value:e},a.vertexShader=`varying vec3 here;
`+a.vertexShader.replace("#include <begin_vertex>",`
      here=(modelMatrix*vec4(position,1.)).xyz;
      #include <begin_vertex>
    `),a.fragmentShader=zi+`varying vec3 here;uniform vec2 axles;
`+a.fragmentShader.replace("#include <shadowmap_pars_fragment>",$c).replace("#include <map_fragment>",`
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
      `)};const i=new ot(new Ut(19,19),n);return i.rotation.x=-Math.PI*.5,i.receiveShadow=!0,i}function Xc(e){const{width:t,data:o}=e.image,s=new Uint16Array(t*4),n=Math.round(t*.38)*4;for(let i=0;i<o.length;i+=s.length)s.set(o.subarray(i,i+s.length)),o.set(s.subarray(n),i),o.set(s.subarray(0,n),i+s.length-n);for(let i=0;i<o.length;i+=4){const a=xe.fromHalfFloat(o[i+1]),r=a>1.55?Math.pow(1.55/a,.825):1;for(let f=0;f<3;f++){const l=xe.fromHalfFloat(o[i+f]);o[i+f]=xe.toHalfFloat(Math.min(128,l*r*(f===0?.81:f===2?1.27:1.02)))}}e.mapping=fi,e.wrapS=Ht,e.generateMipmaps=!0,e.minFilter=te,e.needsUpdate=!0}async function Kc(e){const t=new bo(new ci().setURLModifier(li)),[o,s,n]=await Promise.all([Mi("/env/workshop.hdr"),t.loadAsync("/ground/concrete_layers_diff.webp"),t.loadAsync("/ground/concrete_layers_nor_gl.webp")]);Xc(o),s.colorSpace=$t;for(const f of[s,n])f.wrapS=f.wrapT=Ht,f.repeat.setScalar(19/4.2),f.anisotropy=6;const{lift:i,footprint:a}=e.userData,r=new Qt;r.add(Yc(o),Hc(o,s,n,a)),e.add(r),e.userData.room=r,e.userData.photo=o,e.userData.neutral=e.environment,i.visible=!1}function Zc(e){const t=e?[[-.93,.23],[-.75,-.72],[.29,-.86],[.97,-.15],[.77,.013],[.63,.69],[-.39,.94]]:[[-.92,.25],[-.64,-.67],[.13,-.94],[.78,-.57],[.99,.23],[.48,.78],[-.54,.67]],o=(l,h,c,u)=>t.map(([d,p],m)=>[d*l+c,h+.13*Math.sin(m*3.47)+d*.086+p*.072,p*l+u]),s=o(e?.91:.672,.83,.051,.035),n=o(1,.17,0,0),i=o(e?.923:.797,-.81,-.043,.014),a=[],r=(l,h,c)=>a.push(...l,...h,...c);for(let l=0;l<t.length;l++){const h=(l+1)%t.length;r([0,1.02,0],s[h],s[l]),r([0,-.94,0],i[l],i[h]);for(const[c,u]of[[s,n],[n,i]])r(c[l],c[h],u[l]),r(u[l],c[h],u[h])}const f=new qt;return f.setAttribute("position",new Mt(a,3)),f.computeVertexNormals(),f}function Qc(){const e=new mr(1),t=e.attributes.position,o=[];for(let s=0;s<t.count;s++){const n=t.getX(s);t.setX(s,n>.9?.18:n<-.9?-1:0),o.push(...n>.9?[10,6.12,2.4]:n<-.9?[.38,.014,.002]:[5.46,1.48,.12])}return e.setAttribute("color",new Mt(o,3)),e}function Jc(e){e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec4 chipCentre=modelViewMatrix*instanceMatrix[3];
    float distanceToLens=-chipCentre.z;
    transformed*=smoothstep(.095,.92,distanceToLens);
  `)}function Is(e,t,o){const s=t==="spark",n=t==="glass",i=s?new he({vertexColors:!0,transparent:!0,blending:Qe,depthWrite:!1,toneMapped:!1}):n?new yt({roughness:.146,metalness:.39,envMapIntensity:1.75,transparent:!0,opacity:.718,depthWrite:!1,flatShading:!0}):new yt({roughness:.72,metalness:.075,flatShading:!0});i.onBeforeCompile=Jc,i.customProgramCacheKey=()=>"chip-focus-1";const a=new ae(s?Qc():Zc(n),i,o);return a.name=s?"Hot metal flakes":n?"Lens splinters":"Road debris",a.frustumCulled=!1,a.visible=!1,a.receiveShadow=!s,s||(a.setColorAt(0,new vt),a.instanceColor.setUsage(Ft)),(n||s)&&(a.renderOrder=s?5:3),a.instanceMatrix.setUsage(Ft),e.add(a),a}const ys=16,sa=()=>Array.from({length:ys},()=>new Dt),qn=`
  uniform vec4 contactPoint[${ys}];
  uniform vec4 motion[${ys}];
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
`,Bn=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
`;function Nn(e,t,o,s,n,i){const a=new Ls;a.setIndex(t.index);for(const[f,l]of Object.entries(t.attributes))a.setAttribute(f,l);a.instanceCount=0;const r=new ot(a,new zt({uniforms:o,transparent:!0,side:nt,depthWrite:!1,forceSinglePass:!0,vertexShader:n,fragmentShader:`
      varying vec2 coord;
      varying float opacity;
      varying float light;
      uniform sampler2D turbulence;
      ${i}`}));return r.frustumCulled=!1,r.visible=!1,r.name=s,r.renderOrder=3,e.add(r),r}function tl(e,t){const o=new Ut(1,1,142,8);return Nn(e,o,t,"Water displaced by bodywork",qn+`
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
    ${Bn}
  }`)}function ki(e,t){const o=[],s=[],n=[],i=et(t);for(let r=0;r<e;r++){const f=i(),l=i(),h=i(),c=i(),u=o.length/3;for(const[d,p]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.push(d,p,0),s.push(f,l,h,c);n.push(u,u+1,u+2,u,u+2,u+3)}const a=new qt;return a.setAttribute("position",new Mt(o,3)),a.setAttribute("launch",new Mt(s,4)),a.setIndex(n),a}function el(e,t){return Nn(e,ki(288,801),t,"Aerated jets",`
    attribute vec4 launch;
    varying float seedOffset;`+qn+`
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
      ${Bn}
    }`)}function ol(e,t){return Nn(e,ki(1352,641),t,"River droplets","attribute vec4 launch;"+qn+`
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
    ${Bn}
  }`)}class sl{constructor(t,o){this.points=sa(),this.motion=sa();const s={turbulence:{value:o},contactPoint:{value:this.points},motion:{value:this.motion}};this.layers=[tl(t,s),el(t,s),ol(t,s)]}update(t,o){let s=0;if(t)for(let n=t.length-1;n>=0&&s<ys;n--){const i=t[n],a=o-i.at;a<0||a>1.48||(this.points[s].set(i.x,i.y,i.z,a),this.motion[s].set(i.vx,i.vz,Math.max(0,-i.vy),i.strength),s++)}for(const n of this.layers)n.visible=s>0,n.geometry.instanceCount=s}dispose(){for(const t of this.layers)t.removeFromParent(),t.geometry.dispose(),t.material.dispose()}}function _i(e,t=0){const o=Math.abs(e.vx||0),s=Math.abs(e.speed),n=.45*o+.55*s,i=at((e.normal-.09)*1.45,0,1.08),a=at(Math.abs(e.vy||0)/6+Math.abs(o-s)/13,0,1),r=e.wash??0,f=at(.65*e.water+.52*t+.48*r,0,1),l=at((e.wet-.13)*(.94-.28*e.loose),0,1),h=Math.min(1.52,l*.78+f*(.69+.38*a)+.34*r),c=e.loose*(.12+.55*a+.14*e.shoulder),u=i*at((n-1.6)/14,0,1)*at(n,2,34),d=u*(121+107*f+41*r)*h,p=u*37*c;return{drops:d,solids:p,pool:f,speed:n,touch:i,sliding:a,flux:h,wash:r}}const nl=`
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
`,al=`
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
`,Pe=12288,oo=K;class il{constructor(t,o){this.scene=t,this.spec=o,this.layer=new Ee,this.previous=new oo,this.eye=new oo,this.point=new oo,this.vector=new oo;const s=new Ls;s.setAttribute("position",new Mt([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),s.setIndex([0,1,2,2,1,3]);const n=a=>{const r=new ze(new Float32Array(Pe*4),4).setUsage(Ft);return s.setAttribute(a,r),r};this.origin=n("origin"),this.impulse=n("impulse"),this.finish=n("finish"),this.uniforms={pixels:{value:new gt},seconds:{value:0},shutter:{value:.0128},drift:{value:new oo},resolved:{value:null},manualDepth:{value:!1},source:{value:new oo(0,1,0)}};const i=new zt({vertexShader:nl,fragmentShader:al,uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:nt,forceSinglePass:!0});this.mesh=new ot(s,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.quota=new Float64Array(4),this.clear()}clear(){this.clock=this.written=0,this.random=et(504711),this.mesh.geometry.instanceCount=0,this.quota.fill(0),this.fresh=!0,this.dormant=1,this.mesh.visible=!1}emit(t,o,s,n,i,a){const r=o.tyres[s],f=this.random,l=f()*(n.drops+n.solids)<n.solids,h=this.written++%Pe,c=Math.sign(r.speed||r.vx||1),u=r.sin||0,d=r.cos??1,p=r.side,m=f()<.68?p:-p,g=m*(.031+.064*f()),v=c*(.081+.136*f()),x=(r.front?-.5:.5)*this.spec.wheelbase,w=n.pool>.19&&f()<n.pool*.52,y=.038+.024*f()+(w?.02:.38*Math.abs(v)),b=this.point.set(r.arm+g*d-v*u,o.wheelDrop[s]+y,x+g*u+v*d);b.applyQuaternion(t.quaternion).addScaledVector(t.position,i).addScaledVector(this.previous,1-i);const z=n.speed,M=m*(.12+f()**1.9*(w?.35:.153)*z+n.pool*f()*2.2+n.wash*2.7*f()),S=(l?.53:.68)*z*(.54+.98*f())*c,C=(.37+Math.min(z,31)*(.012+.134*f()**1.67))*(w?1.67:1)*(l?.74:1),_=this.vector.set(o.v*.56+M*d-u*S,C,-o.u+M*u+d*S);_.applyQuaternion(t.quaternion);const k=at(.19*C+.037,.081,.485)*(.77+.27*f()),P=l?-(.006+.012*f()):.0016+.0047*f()**2,A=l?.51+.33*f():(.21+.4*f())*(.76+.34*n.pool+.09*n.wash);this.origin.setXYZW(h,b.x,b.y,b.z,this.clock-a*(1-i)),this.impulse.setXYZW(h,_.x,_.y,_.z,k),this.finish.setXYZW(h,P,f(),A,f())}update(t,o,s,n,i,a,r,f,l){const h=this.uniforms;this.mesh.parent!==(f?this.layer:this.scene)&&((f?this.layer:this.scene).add(this.mesh),this.mesh.material.depthTest=!f,h.manualDepth.value=f,f||(h.resolved.value=null)),(this.fresh||this.previous.distanceToSquared(t.position)>64)&&(this.clear(),this.previous.copy(t.position),this.eye.copy(n.position),this.fresh=!1),this.clock+=s;const c=this.written,u=l==="low"?.19:l==="medium"?.53:1;if(s>0&&!o.excursion){h.drift.value.subVectors(n.position,this.eye).multiplyScalar(1/s).clampLength(0,55);for(let d=0;d<4;d++){const p=_i(o.tyres[d],o.film?.water[d]),m=(p.drops+p.solids)*s*u;if(!m)continue;const g=this.quota[d],v=g+m,x=Math.floor(v);this.quota[d]=v-x;for(let w=1;w<=x;w++)this.emit(t,o,d,p,(w-g)/m,s)}}if(this.written>c){const d=c%Pe,p=this.written-c;this.dormant=0;for(const m of[this.origin,this.impulse,this.finish])m.clearUpdateRanges(),m.addUpdateRange(d*4,4*Math.min(p,Pe-d)),d+p>Pe&&m.addUpdateRange(0,4*Math.min(Pe,d+p-Pe)),m.needsUpdate=!0}else this.dormant+=s;this.mesh.visible=this.dormant<.51,this.mesh.geometry.instanceCount=Math.min(this.written,Pe),this.eye.copy(n.position),this.previous.copy(t.position),h.seconds.value=this.clock,h.pixels.value.set(i,a),h.source.value.copy(r).normalize()}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const rl=`
  attribute vec4 launch,surface,jet;
  varying vec2 grain;
  varying float depth,power,glow,edge;
  uniform vec3 source;
  float hash(float a){return fract(sin(a)*4147.137);}
  void main(){
    float age=launch.w;
    float t=clamp(age/${Dn},0.,1.);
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
`,cl=`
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
`,na=4*Math.ceil(120*Dn);class ll{constructor(t){const o=new Ls,s=new Ut(1,1,1,5);o.setIndex(s.index),o.setAttribute("position",s.attributes.position),o.setAttribute("uv",s.attributes.uv);for(const i of["launch","surface","jet"])this[i]=new ze(new Float32Array(na*4),4).setUsage(Ft),o.setAttribute(i,this[i]);const n=new zt({vertexShader:rl,fragmentShader:cl,uniforms:t,transparent:!0,depthWrite:!1,forceSinglePass:!0,side:nt});this.mesh=new ot(o,n),this.mesh.name="Standing water thrown by tyres",this.mesh.frustumCulled=this.mesh.visible=!1}update(t,o,s,n){const i=this.mesh,a=o?.film?.surges;if(!s||!a?.length){i.visible=!1;return}let r=0;for(let f=a.length-1;f>=0&&r<na;f--){const l=a[f],h=o.elapsed-l.at;if(h>=Dn)break;h<0||l.pressure<.016||(this.launch.setXYZW(r,l.x,l.y,l.z,h),this.surface.setXYZW(r,Math.sin(l.angle),Math.cos(l.angle),l.cross,l.pitch),this.jet.setXYZW(r,l.side*l.out,l.run,l.span,l.pressure),r++)}i.geometry.instanceCount=r,i.visible=!!r,r&&(i.parent!==t&&t.add(i),i.material.depthTest=!n,this.launch.needsUpdate=this.surface.needsUpdate=this.jet.needsUpdate=!0)}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}function Si(){const t=new Uint8Array(16384);for(let s=0;s<128;s++)for(let n=0;n<128;n++){let i=0,a=.47;for(let r=4;r<=128;r*=2)i+=a*E(n*r/128,s*r/128,r-1),a*=.54;t[n+s*128]=Math.round(255*at(i,0,1))}const o=new It(t,128,128,zo);return o.wrapS=o.wrapT=Ht,o.magFilter=Ct,o.minFilter=te,o.generateMipmaps=!0,o.needsUpdate=!0,o}class Ci{constructor(t,o,s){const n=this.count=o.loess?1024:512;this.flecks=new il(t,s),this.quota=new Float64Array(4),this.climate=o,this.spec=s,this.items=Array.from({length:n},()=>({p:new K,v:new K,up:new K,age:2}));const i=new qt;this.pos=new dt(new Float32Array(n*3),3).setUsage(Ft),this.variation=new dt(new Float32Array(n*4),4).setUsage(Ft),this.plane=new dt(new Float32Array(n*4),4).setUsage(Ft),i.setAttribute("position",this.pos),i.setAttribute("motion",this.variation),i.setAttribute("floorPlane",this.plane),this.map=Si(),this.uniforms={mask:{value:this.map},resolution:{value:600},air:{value:0},...this.flecks.uniforms,dust:{value:new vt(o.loess?15652522:11967351)},water:{value:new vt(10003366)}},this.wave=new ll(this.uniforms);const a=new zt({transparent:!0,depthWrite:!1,uniforms:this.uniforms,vertexShader:`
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
        }`});this.mesh=new An(i,a),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,t.add(this.mesh),this.clear()}clear(){this.next=0,this.quota.fill(0),this.rand=et(42033),this.flecks.clear(),this.wave.mesh.visible=!1;for(const t of this.items)t.age=2;this.pos.array.fill(0),this.pos.needsUpdate=!0,this.variation.array.fill(0),this.variation.needsUpdate=!0}emit(t,o,s,n,i){const a=this.rand,r=Math.abs(o.u),f=Math.sign(o.u),l=this.items[this.next++%this.count],h=s<2?-1:1,c=s%2?-1:1,u=o.waterByWheel?.[s]??0,d=c<0,p=a()<.165,m=o.wheelDrop?.[s]||0,g=i?1:.76,v=o.tyres[s].wash||0,x=1+.42*u+.51*v;l.p.set(h*(this.spec.track*.5+.16*a()-.065),.064+.073*a()+m,-c*this.spec.wheelbase*.5+f*(.134+.18*a())),l.p.applyQuaternion(t.quaternion).add(t.position),l.up.set(0,1,0).applyQuaternion(t.quaternion),l.ground=l.up.dot(t.position)+m;const w=p?.65+a()*2.9:.44+a()*1.08;l.v.set((d?.41:.75)*o.v+h*(.57+a()*w)*x,(.1+a()**1.5*(p?3.15:1.35))*x*g,f*r*(p?.22*a():-.32*a())),l.v.applyQuaternion(t.quaternion),l.age=0,l.fleck=p,l.duration=p?.21+.23*a():i?.46+.45*a():.79+.52*a(),l.size=p?-(.006+a()**2*.029):(.29+.48*a())*x,l.wet=(i?1:-1)*(.013+a());const y=p?.15+a()*.25:.061+.085*a();if(l.amount=y*n*(d?1:.65)*Math.min(1.7,x),this.climate.loess&&!i&&!p){const b=at(r/27+Math.abs(o.v)*.11,.22,1.72);l.duration*=2.38,l.size*=1.38+1.36*b,l.v.y+=b*(.75+2.35*a()),l.amount*=1.78+1.07*b}}update(t,o,s,n,i,a,r,f,l){const h=!this.mesh.visible;if(this.mesh.visible=s===2||s===3,this.flecks.update(t,o,n,a,i.width,i.height,r,f,l),this.wave.update(this.flecks.mesh.parent,o,this.mesh.visible,f),this.mesh.parent!==this.flecks.mesh.parent&&(this.flecks.mesh.parent.add(this.mesh),this.mesh.material.depthTest=!f),!this.mesh.visible)this.flecks.mesh.visible=!1;else if(h)for(const c of[this.flecks.origin,this.flecks.impulse,this.flecks.finish])c.clearUpdateRanges(),c.needsUpdate=!0;this.uniforms.resolution.value=i.height,this.uniforms.air.value=o?.wiper?.clock??this.uniforms.air.value+n;for(let c=0;!o.excursion&&c<4;c++){const u=o.tyres[c],d=_i(u,o.film?.water[c]),p=at((d.speed-1.6)/13,0,1)*d.touch,m=at(u.loose+d.sliding*.12,0,1)*(1-u.wet*.9),g=(m+d.flux)*p;if(!(g<=.01))for(this.quota[c]+=n*Math.min(87,4.6*d.speed)*Math.sqrt(g);this.quota[c]>=1;)this.quota[c]--,this.emit(t,o,c,g,this.rand()*(m+d.flux)<d.flux)}this.active=!1;for(let c=0;c<this.count;c++){const u=this.items[c];if(u.age>=1)continue;this.active=!0;const d=Math.min(n,(1-u.age)*u.duration);u.age=Math.min(1,u.age+n/u.duration);const p=this.climate.loess&&u.wet<0&&!u.fleck;u.v.multiplyScalar(Math.exp(-d*(u.fleck?1.44:p?1.34:1.96))),u.fleck?u.v.y-=d*9.81:p?(u.v.x-=d*(.68+.21*Math.sin(u.p.z*.12))*this.climate.wind,u.v.y+=d*(.47+.19*Math.sin(u.p.x*.31))):u.v.x+=d*.32*this.climate.wind,u.p.addScaledVector(u.v,d),this.pos.setXYZ(c,u.p.x,u.p.y,u.p.z),this.plane.setXYZW(c,u.up.x,u.up.y,u.up.z,u.p.dot(u.up)-u.ground),this.variation.setXYZW(c,u.age,u.size,u.wet,u.amount)}this.variation.needsUpdate=this.pos.needsUpdate=this.plane.needsUpdate=!0}draw(t,o,s){!this.flecks.mesh.visible&&!this.wave.mesh.visible&&!(this.mesh.visible&&this.active)||this.uniforms.manualDepth.value&&(this.uniforms.resolved.value=s,t.render(this.flecks.layer,o))}dispose(){this.flecks.dispose(),this.wave.dispose(),this.mesh.removeFromParent(),this.map.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const fe=K,uo=9.81,fl=[8484723,13748150,3485997,6118745],hl=[4995626,9598043,5523254,3288101],ul=[16766846,16771462,12355911,9789479],dl=[13945261,15328218,11736588,3684145],pl=[16766106,9728850,12095586,7951157],ml=[15859706,12180443,13816003,8429989],gl=[6358529,14100486,10424324,16746529],Co=e=>e()*2-1;function vl(e,t,o,s,n){const i=[];let a=0,r=e.clone(),f=t.clone();for(let l=0;l<4;l++){const h={start:a,p:r.clone(),u:f.clone()};i.push(h);let c=.004;for(;a+c<o;){const u=r.x+f.x*c,d=r.z+f.z*c,p=s(u,d)+.01,m=r.y+(f.y-uo*.5*c)*c;if(m<=p&&f.y<uo*c){c=Math.max(.001,c-(m-p)/(f.y-uo*c)),r.addScaledVector(f,c),r.y=s(r.x,r.z)+.01,a+=c,f.y=(uo*c-f.y)*n,f.x*=.54,f.z*=.54;break}c+=at((m-p)*.064,.023,.14)}if(a===h.start)break;if(l===3||f.y<.34){i.push({start:a,p:r.clone(),u:new fe,rest:!0});break}}return i}function xl(e,t){const o=new Se;ke(o,e,t);const s=new fe(e.x,e.y,e.z).applyQuaternion(o.quaternion).add(o.position),n=new fe(e.nx,e.ny,e.nz).applyQuaternion(o.quaternion),i=new fe(e.v||0,0,-e.u).applyQuaternion(o.quaternion);return e.point&&(s.copy(e.point),e.point.normal&&n.copy(e.point.normal),e.point.velocity&&i.copy(e.point.velocity)),{origin:s,change:n,v:i,frame:o}}function bl(e,t,o){const{origin:s,change:n,v:i}=xl(e,t),a=t.sample(e.s),r=Math.sin(a.heading),f=-Math.cos(a.heading),l=(x,w)=>{const y=x-a.x,b=w-a.z,z=b*r-y*f;return o&&(e.point?.outside||Math.abs(z)>t.width*.5+.63)?o(x,w):a.y+a.slope*(y*r+b*f)+a.bank*z},h=et(13141*e.id+Math.round(e.at*120)),c=e.material==="bale",u=e.material==="post",d=e.material==="wood"||e.material==="tree"||e.material==="timber"||c,p=e.material==="steel"||e.material==="sign",m=e.glass,g=[],v=Math.max(0,Math.floor(e.stress*30+(e.breakaway?u?6:c?52:34:0)+(m?25:0)+e.delta));for(let x=0;x<Math.min(v,95);x++){const w=m&&x<25,y=!w&&p&&h()<.52,b=w?e.z<0?ml:gl:p?fl:c?ul:u?dl:d?pl:hl,z=new vt(b[Math.floor(h()*b.length)]),M=.007+(y?.006:w?.027:d?.097:.043)*h()**2,S=new fe(M*(d?1.95:1),M*(.15+h()*.32),M*(.34+h()*.47));w?S.set(M,8e-4+M*.034,M*.64):c?S.set(M*1.52,.0016,.0023):d?S.set(M*1.61,M*.12,M*.225):p?S.y*=.41:S.multiplyScalar(.72);const C=s.clone().add(new fe(Co(h)*.15,Co(h)*.115,Co(h)*.19)),_=i.clone().multiplyScalar(h()*.54),k=Math.min(9,1+.54*e.delta+(e.breakaway?.15*e.closing:0));_.addScaledVector(n,k*(h()-.49)),_.x+=Co(h)*k*.93,_.z+=Co(h)*k*.65,_.y+=.31+h()*(2.45+k*.43),y&&_.multiplyScalar(1.7);const P=y?.094+h()*.32:2.55+h()*2.46,A=vl(C,_,P,l,y?.57:w?.53:.29);g.push({radius:S,chip:z,spark:y,optic:w,life:P,flights:A,spin:31*h()+8})}return g}function yl(e,t){const o={cloud:{value:t},soot:{value:0}},s=new zt({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:`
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
    `}),n=new ae(new Ut,s,42);return n.frustumCulled=!1,n.visible=!1,n.name="Steam from radiator",n.renderOrder=2,e.add(n),n}class Pi{constructor(t,o){this.world=o,this.parts=Is(t,"chip",480),this.lenses=Is(t,"glass",128),this.sparks=Is(t,"spark",256),this.batches=[this.parts,this.lenses,this.sparks],this.map=Si(),this.steam=yl(t,this.map),o.course?.stream&&(this.river=new sl(t,this.map)),this.cache=new WeakMap,this.axis=new fe(1,0,0),this.speed=new fe,this.emission=new fe,this.slipstream=new fe,this.pose=new Se}update(t,o,s=0){this.river?.update(t.excursion?.splashes,t.elapsed+s);const n=t.condition,i=this.parts,a=this.sparks,r=this.pose;this.steam.visible=!1;for(const y of this.batches)y.visible=!1,y.count=0;if(!n||!n.serial&&!n.radiator)return;const f=t.elapsed+s;for(const y of n.events){const b=f-y.at;if(b<0||b>5.02)continue;this.cache.has(y)||this.cache.set(y,bl(y,t.track,this.world.ground));const z=this.cache.get(y);for(const M of z){if(b>=M.life)continue;const S=M.spark?a:M.optic?this.lenses:i;if(S.count===S.instanceMatrix.count)continue;const C=M.flights;let _=0;for(;_+1<C.length&&C[_+1].start<=b;)_++;const k=C[_],P=b-k.start;r.position.copy(k.p),k.rest||(r.position.addScaledVector(k.u,P),r.position.y-=uo*.5*P*P);const A=at((M.life-b)*(M.spark?9:2),0,1);if(M.spark){this.speed.copy(k.u),this.speed.y-=uo*P;const D=(.0015+M.radius.x*.185)*A;r.scale.set(at(this.speed.length()*.007,.013,.21)*A,D,D),r.quaternion.setFromUnitVectors(this.axis,this.speed.normalize())}else{const D=k.rest?0:b*M.spin;r.rotation.set(D*.712,M.spin+D,D*.428),r.scale.copy(M.radius).multiplyScalar(A),k.rest&&(r.position.y+=M.radius.y*.9-.0092),S.setColorAt(S.count,M.chip)}r.updateMatrix(),S.setMatrixAt(S.count++,r.matrix)}}for(const y of this.batches)y.count&&(y.visible=!0,y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0));const l=at((n.temperature-114)/25,0,1)*at(n.motor*1.7,0,1),h=gr(t,s)+l;if(h<.03)return;const c=this.steam;c.visible=!0,c.material.uniforms.soot.value=l;const u=vr(t.spec),d=n.rupture,p=d?at(d.x,u.x-.28,u.x+.28):u.cap,m=Math.max(0,f-(d?.at??0)),g=Math.hypot(t.u,t.v),v=this.emission.set(p,u.vent,u.z);v.applyQuaternion(o.quaternion).add(o.position);const x=this.slipstream.set(-t.v,0,t.u).applyQuaternion(o.quaternion),w=r.matrix;for(let y=0;y<c.count;y++){const b=(y/c.count+m*.862)%1,z=.039+b*.264,M=b*b/(b+.088)*.76;r.position.copy(v).addScaledVector(x,M),r.position.x+=z*Math.sin(y*12.764+b*1.94),r.position.y+=b*(1.68+Math.sin(y)*.408)+b*b*.58,r.position.z+=z*Math.cos(y*10.4-1.42*b),w.identity().setPosition(r.position),w.elements[0]=.103+1.246*b+g*M*.13,w.elements[1]=.055*f+y*.048;const S=Math.max(0,1-b*(1+.075*g));w.elements[2]=b>m*.862?0:Math.min(.29,.384*h)*S*Math.min(1,11*b),c.setMatrixAt(y,w)}c.instanceMatrix.needsUpdate=!0}dispose(){for(const t of[...this.batches,this.steam])t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),t.dispose();this.river?.dispose(),this.map.dispose()}}function wl(e,t,o=0){if(!Number.isFinite(t)||t>2.12||t<.65)return null;if(e){const n=Math.min(.325,.6-.153*t),i=t<=1.84?.887:Math.min(1,.887+.52*(t-1.84));return[n,i]}const s=Math.max(0,Math.min(.24,.493-.186*t+o*.33));return s>.03?[s,1]:null}function Ro(e,t,o=0){if(e.scissorTest=!!t,!t)return;const s=Math.max(0,Math.floor(e.height*(t[0]-o))),n=Math.min(e.height,Math.ceil(e.height*(t[1]+o)));e.scissor.set(0,s,e.width,n-s)}function Ml(e,t,o,s){if(!s)return e.render(t,o);const{width:n,height:i}=e.domElement,a=e.getPixelRatio(),r=Math.floor(s[0]*i);e.setScissor(0,r/a,n/a,(Math.ceil(s[1]*i)-r)/a),e.setScissorTest(!0);try{e.render(t,o)}finally{e.setScissorTest(!1),e.setScissor(0,0,n/a,i/a)}}class zl extends Ee{constructor(){super();const t=new je;t.deleteAttribute("uv");const o=new yt({side:po}),s=new yt,n=new xr(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);const i=new ot(t,o);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);const a=new ae(t,s,6),r=new Se;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),a.setMatrixAt(0,r.matrix),r.position.set(-5.607,-.754,-.758),r.rotation.set(0,.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),a.setMatrixAt(1,r.matrix),r.position.set(6.167,.857,7.803),r.rotation.set(0,.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),a.setMatrixAt(2,r.matrix),r.position.set(-2.017,.018,6.124),r.rotation.set(0,.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),a.setMatrixAt(3,r.matrix),r.position.set(2.291,-.756,-2.621),r.rotation.set(0,-.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),a.setMatrixAt(4,r.matrix),r.position.set(-2.193,-.369,-5.547),r.rotation.set(0,.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),a.setMatrixAt(5,r.matrix),this.add(a);const f=new ot(t,so(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const l=new ot(t,so(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const h=new ot(t,so(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const c=new ot(t,so(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);const u=new ot(t,so(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const d=new ot(t,so(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(o=>{o.isMesh&&(t.add(o.geometry),t.add(o.material))});for(const o of t)o.dispose()}}function so(e){return new xt({color:0,emissive:16777215,emissiveIntensity:e})}const{sin:be,cos:Fe,PI:Vn}=Math,ws=2*Vn,Ze=2694680,Yo=15984592,Kt=2236192,kl=1977408,_l=[11809569,9982499,12160323,3370360,6432807,2506341,5005117,12627342,3691602,8209968,6058627,3422274,6635858];function Sl(e,t,o){const s=et(e),n=c=>c[Math.floor(s()*c.length)],i=s()<.42,a=t==="start"||t==="finish",r=a?13067545:n(_l),f=n([4872818,3424600,3353644,5849390,5922138,2763052,2834514]),l=!o&&!a&&s()<.61,h=a?"peak":n(o?["wool","peak","wool","hood","peak","none"]:["peak","none","none","wool","none"]);return{lady:i,jacket:r,trousers:f,knit:l,role:t,marshal:a,headgear:h,length:n(i?[.94,.97,.925,.91]:[.964,.994,1.04,1.025,1.067]),size:i?.856+s()*.133:.955+s()*.223,hat:a?Yo:n([kl,4929322,10629408,3620675,10054692,2564127]),accent:n([15062966,11808278,2309480,4794658,13732903]),face:n([16509400,15518633,16776440,14927797,16113612]),skin:n([11828569,14328956,14593164,14064500]),boots:n([Ze,4468768,1907481]),shade:.92+.11*s(),scarf:o&&s()<.6,belt:s()<.33,glasses:!o&&s()<.39,stache:!i&&s()<.53,hair:n([2627856,3351322,4796965,2104346]),pattern:l?n([1,1,1,3]):0,stripe:s()<.45||a,faceWide:.91+s()*.168,nose:.92+.15*s(),stance:s()}}const ko=[[0,0,0],[0,286,0],[0,557,23]];for(const e of[-1,1])ko.push([e*192,514,0],[e*192,212,0],[e*192,-52,0],[e*95,0,0],[e*95,-439,0],[e*95,-868,0]);ko.push([0,0,0]);class Cl{constructor(t){this.level=t,this.pos=[],this.index=[],this.col=[],this.uv=[],this.j=[],this.w=[],this.color=new vt}grid(t,o,s,n){const i=this.pos.length/3,a=ko[s];for(let r=0;r<=o;r++)for(let f=0;f<=t;f++){const[l,h,c,u,d=1,p=.982,m=.971,g=s,v=0]=n(f/t,r/o,f,r);this.pos.push((l+a[0])*.001,(h+a[1])*.001,(c+a[2])*.001);const x=this.color.setHex(u);if(this.col.push(x.r*d,x.g*d,x.b*d),this.uv.push(p,1-m),this.j.push(s,g,0,0),this.w.push(1-v,v,0,0),r<o&&f<t){const w=i+(t+1)*r+f,y=w+t+1;this.index.push(w,w+1,y,y,w+1,y+1)}}}loft(t,o,s,n=12,i=-1,a=0){const r=Math.max(5,Math.round(n*[.385,.64,1][this.level]));this.grid(r,s.length-1,t,(f,l,h,c)=>{const[u,d,p,m=0,g=0,v=1,x=o,w=t,y=0]=s[c],b=(f-.5)*ws,z=a*(.46*Fe(4*b+c*.85)+.32*be(b*7-c*.23)+.22*Fe(3*b-c*.98)),M=z*Math.min(d,p,16)/16,S=v*(1+z*.025);return[g+be(b)*(d+M),u+M*.69,m+Fe(b)*(p+M),x,S,i<0?.982:i*.25+.008+.223*f,i<0?.971:.755+.183*(1-l),w,y]})}oval(t,o,s,n,i,a,r,f,l=10){const h=[],c=this.level===2?7:4;for(let u=0;u<=c;u++){const d=Vn*(u/c-.5);h.push([n+r*be(d),a*Fe(d),f*Fe(d),i,s,.79+.21*be(d)])}this.loft(t,o,h,l)}panel(t,o,s,n,i,a,r=1){this.grid(1,1,t,(f,l)=>[...l?f?a:i:f?n:s,o,r])}finish(){const t=new qt,o=(s,n,i)=>t.setAttribute(s,new Mt(n,i));return o("position",this.pos,3),o("color",this.col,3),o("uv",this.uv,2),t.setAttribute("skinIndex",new br(this.j,4)),o("skinWeight",this.w,4),t.setIndex(this.index),t.computeVertexNormals(),t}}function Pl(e,t,o){const{lady:s,hat:n,hair:i,headgear:a}=t,r=[10,20,40][e.level],f=[8,16,24][e.level],l=a!=="none",h=238;if(e.grid(r,f,2,(p,m,g,v)=>{const x=(p-.5)*ws,w=o[Number(s)*3920+v*(48/f)*80+g%r*(80/r)]/1.86,y=267*m,b=-41*it((y-188)*.014),z=1+.075*be(m*Vn*2),M=w*be(x)*t.faceWide*z,S=w*Fe(x)*(Math.abs(x)<.35?t.nose:1)+b,C=.51+.49*it((y-32)/52),_=l?1-.53*it((y-124)/57):1;return[M,y,S,t.face,t.shade*_*C,.007+.986*p,(384*Number(s)+1+382*(1-m))/1024]}),t.stache&&e.level>0)for(const p of[-1,1])e.oval(2,i,17*p,93,99*t.nose,21,6,6),e.oval(2,i,32*p,89,95*t.nose,9,7,5);if(t.glasses&&e.level){for(const p of[-1,1])e.oval(2,1513241,38*p,146,91*t.nose,36,22,10),e.oval(2,4215388,38*p,149,95*t.nose,33,16,9),e.oval(2,Ze,70*p,147,47,5,4,36);e.oval(2,Ze,0,149,103,10,3.8,4)}if(s&&a!=="hood"&&(e.oval(2,i,0,137,-91,71,81,62,12),e.level>0&&e.oval(2,i,0,80,-107,45,77,39,12)),a==="none")return;const c=a==="wool",u=a==="hood",d=u?t.jacket:n;u&&e.loft(2,d,[[-26,130,103,-42],[46,115,96,-45],[164,103,93,-49],[222,94,83,-49],[260,67,70,-40],[279,4,4,-35]],19,0,3.1),e.loft(2,d,[[169,84,104,-9,0,.5],[172,101,119,-8,0,.64],[185,102,121,-8],[c?202:193,101,120,-8,0,.87],[204,97,115,-8,0,.63],[h,86,103,-11],[265,59,80,-19],[c?283:274,4,3,-23]],20,c?1:0,1.5),c&&t.stripe&&e.loft(2,t.accent,[[188,104,123,-8],[197,103,123,-8]],18),c||e.grid(e.level?16:6,2,2,(p,m)=>{const g=(p-.5)*2.65;return[(100+11*m)*be(g),178-24*be(g)**2-7*m,(102+56*m)*Fe(g)-8,d,.61+.39*m]})}function Dl(e,t){const{jacket:o,knit:s,accent:n,pattern:i,marshal:a}=t,r=t.size,f=s?167:177,l=t.lady?1.072:1,h=a?Yo:o,c=[[-7,121,84,1,0,.27],[-6,f+24,143,0,0,.49],[4,f+25,144,0,0,.75],[12,f+25,146,0,0,.74],[16,f+25,146,2,0,.5],[21,f+27,147,4],[38,f+26,149,5,0,.83],[56,f+16,137,3,0,.76],[79,f+18,146,3,0,.94,o,1,.04],[104,f+8,137,1,0,.72,o,1,.08],[122,f+9,137,1,0,.91,o,1,.11],[151,f+2,127,0,0,.95,o,1,.23],[224,f-2,130,0,0,1,o,1,.51],[302,f+10,134,3,0,.83,o,1,.84],[328,f+15,141*l,5,0,.92,o,1,.96],[380,194,139*l,7,0,1,o,1,1],[408,199,136*l,3,0,.92,h,1,1],[454,211,124,-1,0,.96,h,1,1],[478,215,119,-4,0,1,o,1,1],[512,196,105,-6,0,1,o,1,1],[539,159,93,-9,0,.95,o,1,1],[570,104,79,-5,0,.62,o,1,1],[575,71,68,-3,0,.46,o,1,1]].map(([p,m,g,...v])=>[p,m*r,g*Math.sqrt(r),...v]),u=r**.67;e.loft(0,t.trousers,[[-103,46*u,59*u,-18,0,.24],[-93,106*u,89*u,-12,0,.33],[-69,153*u,115*u,-11,0,.48],[-33,174*u,123*u,-9,0,.56],[19,177*u,123*u,-12,0,.41],[72,158*u,115*u,-8,0,.32],[84,71*u,58*u,-7,0,.21]],18,2,4.7),e.loft(0,o,c,22,i,s?3.7:6.3),e.loft(1,t.skin,[[237,70,69,-4,0,.48],[275,58,66,2,0,.61],[340,57,58,9,0,.67]],14);const d=t.scarf?n:s?o:t.hat;if(e.loft(1,d,[[234,98,93,13,0,.4],[245,106,99,16,0,.7],[258,101,94,18],[268,99,96,18,0,.67],[277,99,89,21],[t.scarf?314:284,89,83,18],[t.scarf?317:287,64,62,18,0,.44]],18,1,4.2),e.level>0&&!s){e.grid(3,c.length-2,0,(p,m,g,v)=>{const[x,,w,y,,b=1,,z,M]=c[v+1];return[(p-.5)*18,x,y+w+6-3*Math.abs(p-.5),g===1?Ze:n,b*.9,.982,.971,z,M]});for(const p of[-1,1]){const m=p*93*r;e.panel(1,h,[m-47,99,121],[m+47,99,121],[m-47,134,124],[m+47,134,124],.68),e.panel(1,o,[m-52,109,122],[m+52,109,122],[m-52,144,122],[m+52,144,122],1.03),e.level>1&&e.oval(1,Ze,m,117,131,5,5,4,7),Al(t)&&e.panel(1,Ze,[4*p,10,159],[25*p,10,159],[95*p,268,98],[77*p,269,101],.68)}}}function Al(e){return e.role==="camera"||e.belt}function Tl(e,t,o,s){const n=t.jacket,i=t.knit?54:63,a=Math.sqrt(t.size)*(t.knit?.84:.915),r=t.stripe?Yo:n,f=[[-582,32,31,0,0,.45,t.hat,s+1,1],[-567,46,43,0,0,.79,t.hat,s+1,1],[-529,45,46,0,0,.8,t.hat,s+1,1],[-524,55,54,0,0,.48,n,s+1,1],[-499,i,61,0,0,.91,n,s+1,1],[-471,i-4,56,0,0,.74,n,s+1,1],[-443,i+4,65,0,0,.96,n,s+1,1],[-381,i+9,68,0,0,.96,n,s+1,1],[-340,i+5,64,0,0,.87,n,s+1,.89],[-314,i+4,61,-6,0,.73,n,s+1,.69],[-301,i+6,68,-10,0,.89,n,s+1,.48],[-283,i-1,65,-5,0,.7,n,s+1,.22],[-253,i+8,69,-1,0,.95,n,s+1,.05],[-176,i+14,73],[-138,i+15,71,0,0,.8,r],[-106,i+20,77,0,0,.96,r],[-96,i+17,74],[-68,i+17,84],[-29,i+15,80],[4,i+11,76],[28,i-4,63],[41,39,39],[51,0,0]].map(([c,u,d,p=0,m=0,...g])=>[c,u*a,d*a,p,m+o*it((c+290)/240)*4,...g]);e.loft(s,n,f,14,t.pattern,5.1);const l=s+2,h=t.scarf?t.boots:t.skin;if(e.loft(l,h,[[-133,11,15,12],[-108,25,36,9],[-78,26,43,5],[-43,24,44,5],[-10,27,34],[13,28,30]],12),e.oval(l,h,-24*o,-61,34,15,41,21,8),e.level===2)for(let c=0;c<4;c++)e.oval(l,h,-11*o,-114+Math.abs(c-2)*5,(c-1.5)*18,14,39,10.6,7);else e.oval(l,h,-11*o,-112,2,18,37,35,7)}function jl(e,t,o,s){const n=t.trousers,i=s+1,a=t.size**.67,r=[[-839,55,62,5,0,.35,n,i,1],[-833,69,82,5,0,.74,n,i,1],[-811,65,80,2,0,.96,n,i,1],[-788,58,72,2,0,.59,n,i,1],[-778,63,76,0,0,.88,n,i,1],[-745,58,69,-1,0,.92,n,i,1],[-673,61,72,-5,0,.94,n,i,1],[-564,69,82,-13,0,.91,n,i,1],[-501,69,79,-4,0,.82,n,i,1],[-474,68,71,2,0,.65,n,i,.82],[-454,71,78,6,0,1,n,i,.68],[-437,70,79,9,0,.96,n,i,.5],[-420,76,78,6,0,.71,n,i,.27],[-397,72,83,4,0,.85,n,i,.1],[-343,75,84,8],[-264,86,99,10],[-156,96,116,7],[-92,99,129,-1,0,.61,n,0,.16],[-42,100,124,-4,0,.4,n,0,.52],[16,97,111,-6,0,.38,n,0,.82],[42,78,88,-8,0,.2,n,0,1]].map(([l,h,c,u=0,d=0,...p])=>[l,h*a,c*a,u,d-o*it((l+211)/160)*17,...p]);e.loft(s,n,r,15,2,5.6);const f=t.boots;if(e.loft(s+2,f,[[-87,1,1,66,0,.11,Kt],[-85,52,124,61,0,.28,Kt],[-80,57,139,66,0,.54,Kt],[-64,58,141,66,0,.69,Kt],[-59,57,141,66,0,.75,t.knit?Yo:f],[-54,56,138,64],[-36,55,137,65],[-21,52,123,53],[-13,50,82,12],[32,51,69,0],[84,50,63,-4]],16),e.level===2)for(let l=0;l<4;l++)e.oval(s+2,6575686,0,-12+l*7,136-l*17,37-l*2.7,3.7,6,7)}function Fl(e,t){if(t.role==="camera"){e.loft(15,Kt,[[-47,1,1],[-45,88,41],[-38,88,43,0,0,.9,9670792],[-33,88,43],[34,88,43],[37,88,43,0,0,.9,12303276],[46,86,42,0,0,.7,12039599],[47,0,0]],14),e.oval(15,Kt,0,46,-7,31,16,24,8);const o=[[27,32,Kt],[39,36,Kt],[51,36,10919300],[55,38,Kt],[86,38,Kt],[91,41,4208694],[102,41,Kt],[105,35,Kt],[101,32,4084579],[103,0,791585]];e.grid(e.level===2?18:10,o.length-1,15,(s,n,i,a)=>{const[r,f,l]=o[a];return[Fe(s*ws)*f,be(s*ws)*f,r,l]})}t.marshal&&(e.panel(15,Ze,[-94,-117,0],[94,-117,0],[-94,117,0],[94,117,0]),e.panel(15,Yo,[-84,-109,-3],[84,-109,-3],[-84,102,-3],[84,102,-3]),e.panel(15,9208438,[-40,89,-6],[40,89,-6],[-40,119,-6],[40,119,-6]),e.panel(15,13216377,[-79,-3,2],[79,-3,2],[-79,9,2],[79,9,2]))}function Ll(e,t,o){const s=new Cl(o);Dl(s,e),Pl(s,e,t);for(const n of[-1,1]){const i=n<0?3:9;Tl(s,e,n,i),jl(s,e,n,i+3)}return Fl(s,e),s.finish()}const At=K,_o=Lt,{sin:jt,cos:Zt,atan2:yn,abs:Rl,sqrt:Ul}=Math,ql=(e,t)=>yn(jt(t-e),Zt(t-e)),Bl=new Fs(0,0,0,"YXZ");new At;const Di=new At,Vt=new At,no=new At,Ko=new At,mo=new At,Es=new At,Ws=new At,Oe=new At,Po=new At,Os=new At,ie=new At,Ue=new _o,He=new _o,wn=new _o,aa=new _o,ia=new At,ra=new At,Ms=new At,Do=new At,ca=new At;new _o;const Nl=e=>new At(...ko[e]).multiplyScalar(.001),zs=ko.map((e,t)=>Nl(t)),Vl=zs.map(e=>new _o().makeTranslation(-e.x,-e.y,-e.z));function Il(){return new yr(ko.map(()=>new wr),Vl)}function ks(e,t,o,s){o.setPosition(s),e.bones[t].matrixWorld.copy(o)}function go(e,t,o,s,n,i,a){Ue.makeRotationFromEuler(Bl.set(s,n,i)),Ue.scale(Di.setScalar(a)),ks(e,t,Ue,o)}function _s(e,t,o,s,n,i,a){Vt.subVectors(o,s);const r=Vt.length();Vt.normalize(),Ko.set(Zt(a),0,-jt(a)),no.crossVectors(Ko,Vt),no.lengthSq()<.001&&no.set(jt(a),0,Zt(a)),no.normalize(),Ko.crossVectors(Vt,no).normalize(),Ue.makeBasis(Ko,Vt,no),Ue.scale(Di.set(n,r/i,n)),ks(e,t,Ue,o)}function Ai(e,t,o,s,n){Vt.subVectors(t,e);const i=Vt.length();Vt.normalize();const a=(o*o-s*s+i*i)/Math.max(.001,2*i);mo.addScaledVector(Vt,-mo.dot(Vt)).normalize(),n.copy(e).addScaledVector(Vt,a).addScaledVector(mo,Ul(Math.max(2e-5,o*o-a*a)))}const Zo=[[.384,0,-.17],[.178,0,0],[-.031,0,0],[-.24,.006,.09],[-.436,.071,.51],[-.541,.182,1.04],[-.497,.306,1.29],[-.306,.327,1.21],[-.093,.246,.94],[.143,.156,.53],[.325,.113,.11],[.414,.062,-.14]],la=[0,0,0];function El(e){const t=e*12,o=Math.floor(t),s=t-o;for(let n=0;n<3;n++){const i=Zo[(o+11)%12][n],a=Zo[o][n],r=Zo[(o+1)%12][n],f=Zo[(o+2)%12][n];la[n]=a+.5*s*(r-i+s*(2*i-5*a+4*r-f+s*(3*(a-r)+f-i)))}return la}function Wl(e,t,o,s,n,i,a,r,f,l){const h=Zt(a),c=jt(a),u=s.marshal?.114:.096+.031*s.stance,d=.042+.068*s.stance;for(const p of[-1,1]){const m=p<0?6:12,g=(i+(p===1?.5:0))%1,[v,x,w]=El(g),y=o*p*tt(u,.082,n),b=o*tt(-d*p,v,n);Oe.set(t.x+y*h+b*c,0,t.z-y*c+b*h);const z=l?f(Oe.x,Oe.z):t.y;Oe.y=z+o*(.084+n*x),Ws.copy(zs[m]).applyMatrix4(e.bones[0].matrixWorld),mo.set(c+.117*p*h,0,h-.117*p*c),Ai(Ws,Oe,.439*o,.429*o,Es),_s(e,m,Ws,Es,o,.439,a),_s(e,m+1,Es,Oe,o,.429,a);const M=it(r.sx*c+r.sz*h,-.5,.5);go(e,m+2,Oe,w*n-M*(1-n),a+.143*p*(1-n),it(r.sx*h-r.sz*c,-.42,.42)*(1-n),o)}}function Ol(e,t,o,s,n,i,a,r,f,l,h){const c=t.role==="camera",u=s.marshal,d=Zt(f),p=jt(f);(c||u)&&(Ms.set(-.03,.024,.185).applyMatrix4(He),c?(Do.set(-.032,.121,.189).applyMatrix4(wn),Do.lerp(Ms,1-h),Ue.copy(wn),ks(e,15,Ue,Do)):(Do.set(.192,.031,.247).applyMatrix4(He),go(e,15,Do,.61,f-.234,.074,l)));for(const m of[-1,1]){const g=m<0?3:9,v=m*jt(i*rt-.078),x=c||u&&m>0,w=a*(t.role==="wave"&&m>0||t.role==="start"&&m<0?1:0),y=$(.03,.78,w);Po.set(.179*m*s.size,.202+.042*y,.006+.027*h*Number(c)).applyMatrix4(He);const b=s.belt&&m===1&&!u&&!c,z=.026*jt(r*1.12+t.seed);if(x)c?ie.set(m*.091,-.07,.004).applyMatrix4(e.bones[15].matrixWorld):ie.set(.073,-.098,-.041).applyMatrix4(e.bones[15].matrixWorld);else{const S=jt(r*5.96+t.step*11),C=b?.148:.232*s.size+.012*s.stance,_=b?-.094:-.327+z*.37,k=b?.149:.114+z;ie.set(m*tt(C,.418+.102*S,y),tt(_,.696+.018*Zt(r*6.23),y),tt(k,.153+.057*Zt(r*5.89),y)).applyMatrix4(He)}ca.set(m*(.154+.042*Zt(i*rt)),.095+.185*v,.258+.255*v).applyMatrix4(He),x||ie.lerp(ca,n),Vt.subVectors(ie,Po),Vt.length()>.557*l&&ie.copy(Po).addScaledVector(Vt.normalize(),.557*l);const M=m*(.32+.63*y+.23*n);c?mo.set(d*m*.73+p*.45,-1.21,-p*m*.73+d*.45):mo.set(d*M-p,-.62-y-.282*n,-p*M-d),Ai(Po,ie,.302*l,.264*l,Os),_s(e,g,Po,Os,l,.302,f),_s(e,g+1,Os,ie,l,.264,f),x?go(e,g+2,ie,c?-2.74:-2.1,f+m*.24,-m*.13,l):(aa.copy(e.bones[g+1].matrixWorld),ks(e,g+2,aa,ie))}}function Gl(e,t,o,s,n,i,a,r,f){const l=i.x-o.x,h=i.z-o.z,c=Math.hypot(l,h),u=t.step*rt,d=$(.16,3.8,o.speed),p=(t.step+o.walked/2.5)%1,m=1-$(24,78,c),g=jt(a*.76+u),v=o.look??ql(o.yaw,yn(l,h)),x=o.yaw+it(v,-.64,.64)*m*(1-d),w=s.length,y=(.018*g+.014*Zt(u))*(1-d)-.021*d*Zt(p*rt),b=d*(.055+.036*jt(2*p*rt-.25)),M=(f?r(o.x,o.z):o.y)+w*(.929-b+.005*jt(1.7*a+u));ra.set(o.x+Zt(x)*y,M,o.z-jt(x)*y);const S=x-.135*d*jt(p*rt);go(e,0,ra,.063*d,S,-.024*g,w);const C=x+.168*d*jt(p*rt)+.039*g,_=.035+.018*g+.276*d;ia.set(0,.286,0).applyMatrix4(e.bones[0].matrixWorld),go(e,1,ia,_,C,.02*Zt(u)-.055*d*jt(rt*p),w),He.copy(e.bones[1].matrixWorld);const k=x+it(v+o.yaw-x,-1.08,1.08)*m*(1-.83*d)+.047*g,P=it(yn(M+w*.7-i.y-.81,c),-.31,.5),A=$(3.2,9,c)*(1-$(45,76,c))*(1-d)*(1-$(.94,1.43,Rl(v)));Ms.subVectors(zs[2],zs[1]).applyMatrix4(He),go(e,2,Ms,.024+P*m+.026*jt(a*2.32+u)+.082*d,k,.033*g,w),wn.copy(e.bones[2].matrixWorld);const D=(1-d)*(1-$(12,48,c))*$(-.54,.26,jt(a*1.35+u)+.54);Wl(e,o,w,s,d,p,x,n.nodes[o.node],r,f),Ol(e,t,o,s,d,p,D,a,x,w,A)}let Gs;async function Yl(){return Gs||(Gs=new Uint8Array(await _e("/people/profiles.bin","Missing spectator profiles"))),Gs}function $l(e,t){const o=Ce(64,64,i=>{const a=i.createRadialGradient(32,32,1,32,32,32);a.addColorStop(0,"rgba(9,7,5,.79)"),a.addColorStop(.36,"rgba(10,9,7,.42)"),a.addColorStop(1,"rgba(13,10,7,0)"),i.fillStyle=a,i.fillRect(0,0,64,64)},!1),s=new he({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),n=new ae(new Ut(1,1).rotateX(-Math.PI*.5),s,t*3);return n.frustumCulled=!1,n.instanceMatrix.setUsage(Ft),e.group.add(n),n}function Hl(e,t){const o=e.course.crowd,s=e.course.ground;if(!o.people.length)return;const n=new bo(e.loader).load("/people/terrace.webp");n.colorSpace=$t,n.anisotropy=4;const i=new yt({map:n,side:nt,roughness:.846,vertexColors:!0});i.onBeforeCompile=p=>ft(p,e,.85),i.customProgramCacheKey=()=>"rally spectators";const a=new Map,r=Mr(o),f=$l(e,o.people.length),l=o.people.map(p=>{const m=p.role==="wave"?"watch":p.role,g=m==="watch"?p.id%14:m==="camera"?p.group%6:p.id%3,v=m+g;if(!a.has(v)){const M=Sl(p.seed,m,e.forest||e.alpine);a.set(v,{style:M,levels:[0,1,2].map(S=>Ll(M,t,S))})}const{style:x,levels:w}=a.get(v),y={...x,stance:p.step,length:x.length*(.969+.062*(p.pace-4.29)/1.44)},b=new zr(w[0],i),z=Il();return b.bindMode=kr,b.bind(z,new Lt),b.name="Roadside "+p.role,b.boundingSphere=new Tn(new K,1.44),b.matrixAutoUpdate=!1,b.castShadow=b.receiveShadow=!0,b.layers.enable(Go),b.visible=!1,e.group.add(b),{p,mesh:b,rig:z,kit:y,levels:w}}),h=new K(0,1,0),c=new K,u=new Se;function d(p,m,g,v,x){u.quaternion.setFromUnitVectors(h,c),u.rotateY(x),u.position.set(p,s(p,m)+.024,m),u.scale.set(g,1,v),u.updateMatrix(),f.setMatrixAt(f.count++,u.matrix)}e.moveCrowd=(p,m,g,v)=>{const x=g.audience||r,w=g.rainClock??g.time??0,{distance:y}=Rs(v),b=y==="low"||y==="minimum",z=b?98:y==="medium"?136:172,M=p.position,S=m.position;f.count=0;for(const{p:C,mesh:_,kit:k,rig:P,levels:A}of l){const D=x[C.id];_.boundingSphere.center.set(D.x,D.y+.91,D.z);const F=_.boundingSphere.center.distanceToSquared(M);if(_.visible=F<z*z&&(D.x-S.x)**2+(D.z-S.z)**2>(_r-.26)**2,!_.visible)continue;const T=o.groups[C.group],R=T.nodes[D.node],j=F<576,L=j&&!b?2:F<2916?1:0;if(_.geometry=A[L],Gl(P,C,D,k,T,S,w,s,j),!(F>3969)&&(c.set(-R.sx,1,-R.sz).normalize(),d(D.x,D.z,1.08,.81,D.yaw),j))for(const q of[8,14]){const U=P.bones[q].matrixWorld.elements,B=U[12],V=U[14];U[13]-s(B,V)<.164&&d(B+U[8]*.047,V+U[10]*.047,.31,.565,D.yaw)}}f.visible=f.count>0,f.visible&&(f.instanceMatrix.needsUpdate=!0)},e.disposeCrowd=p=>{for(const{rig:m}of l)m.dispose();for(const{levels:m}of a.values())for(const g of m)g&&p.add(g)}}function Xl(e,t,o){const s=Sr[Rs(o).plants],n=t.position;return e.plantView?.set(n.x,n.y,n.z,s),s}function Ie(e,t,o,s,n,{cast:i=!1,receive:a=!0,taper:r}={}){const f=o.onBeforeCompile,l=o.customProgramCacheKey(),h=e.plantView??=new Dt(0,0,0,1),c=o.transparent||o.alphaTest>0,u=r??(c?"":`
    transformed.y=transformed.y*stemCover-.19*(1.-stemCover);
  `);return o.onBeforeCompile=d=>{f.call(o,d),d.uniforms.plantView={value:h},d.uniforms.plantRange={value:s},d.vertexShader=`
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
      ${u}
      #include <project_vertex>
    `),c&&(d.fragmentShader=`varying float stemCover;
`+d.fragmentShader.replace("#include <alphatest_fragment>",`
          diffuseColor.a*=stemCover;
          #include <alphatest_fragment>
        `))},o.customProgramCacheKey=()=>l+"-rooted"+u,o.userData.rooted=!0,new Jt(e,t,o,s,n,i,a)}function Kl(e){const[t,o,s]=Je(e.track),n=-t/o,i=-s/o,a=e.group.children.filter(b=>b.userData.rockShadow);if(!a.length)return;let r=1/0,f=1/0,l=-1/0,h=-1/0,c=1/0,u=-1/0;const d=[];for(const{geometry:b}of a){const z=b.attributes.position.array,M=new Float32Array(z.length);for(let S=0;S<z.length;S+=3){const C=z[S+1],_=z[S]+C*n,k=z[S+2]+C*i;M[S]=_,M[S+1]=k,M[S+2]=C,r=Math.min(r,_),f=Math.min(f,k),l=Math.max(l,_),h=Math.max(h,k),c=Math.min(c,C),u=Math.max(u,C)}d.push({light:M,index:b.index.array})}r=Math.floor(r)-3,f=Math.floor(f)-3;const p=Math.min(1.33,4096/Math.max(l-r+4,h-f+4)),m=Math.ceil((l-r+3)*p),g=Math.ceil((h-f+3)*p);c=Math.floor(c)-4;const v=255/(u-c),x=new Uint8Array(m*g);for(const{light:b,index:z}of d){for(let M=0;M<b.length;M+=3)b[M]=(b[M]-r)*p-.5,b[M+1]=(b[M+1]-f)*p-.5,b[M+2]=(b[M+2]-c)*v;for(let M=0;M<z.length;M+=3){const S=3*z[M],C=3*z[M+1],_=3*z[M+2],k=b[S],P=b[S+1],A=b[S+2],D=Math.ceil(Math.min(k,b[C],b[_])),F=Math.floor(Math.max(k,b[C],b[_])),T=Math.ceil(Math.min(P,b[C+1],b[_+1])),R=Math.floor(Math.max(P,b[C+1],b[_+1]));if(D>F||T>R)continue;const j=b[C]-k,L=b[C+1]-P,q=b[_]-k,U=b[_+1]-P,B=j*U-L*q;if(Math.abs(B)<1e-7)continue;const V=U/B,Y=-q/B,I=-L/B,N=j/B,O=b[C+2]-A,G=b[_+2]-A;for(let W=T;W<=R;W++){let H=(D-k)*V+(W-P)*Y,J=(D-k)*I+(W-P)*N;for(let st=D,Z=W*m+st;st<=F;st++,H+=V,J+=I,Z++){if(H<0||J<0||H+J>1)continue;const lt=Math.round(A+H*O+J*G);lt>x[Z]&&(x[Z]=lt)}}}}const w=new It(x,m,g,zo);w.name="Hășmaș • solar elevation",w.magFilter=w.minFilter=Ct,w.needsUpdate=!0;function y(b,z,M){const S=Math.floor((b+z*n-r)*p),C=Math.floor((M+z*i-f)*p);return S>=0&&S<m&&C>=0&&C<g&&x[C*m+S]>(z+2-c)*v}return e.scarp={map:w,shade:y,uniforms:{scarpDepth:{value:w},scarpFrame:{value:new Dt(r,f,p/m,p/g)},scarpRay:{value:new Dt(n,i,c,255/v)}}},e.scarp}function Zl(e,t){t.scarp&&(Object.assign(e.uniforms,t.scarp.uniforms),e.fragmentShader=`
    uniform sampler2D scarpDepth;
    uniform vec4 scarpFrame,scarpRay;
  `+e.fragmentShader.replace("reflectedLight.indirectDiffuse*=1.-loss.r",`
      vec2 scarpUV=(inWood.xz+scarpRay.xy*inWood.y-scarpFrame.xy)*scarpFrame.zw;
      float blocker=scarpRay.z+texture2D(scarpDepth,scarpUV).r*scarpRay.w;
      float rockShade=smoothstep(.88,3.8,blocker-inWood.y);
      loss.g=max(loss.g,.97*rockShade);
      reflectedLight.indirectDiffuse*=1.-loss.r`))}const De=512;function vo(e,t,o,s,n,i,a){const r=i/Math.max(.01,Math.hypot(s-t,n-o)),f=(n-o)*r,l=(t-s)*r;e.fillStyle=a,e.beginPath(),e.moveTo(t-f,o-l),e.lineTo(t+f,o+l),e.lineTo(s,n),e.fill()}function Qo(e,t=1,o=1,s=1){return`rgb(${Math.round(e*t)},${Math.round(e*o)},${Math.round(e*s)})`}function Ql(e,t){return Ce(120,176,o=>{vo(o,60,172,60,14,2.2,"#674f39");for(let s=0;s<2;s++){const n=s?1:-1,i=t?7:13;for(let a=0;a<i;a++){const r=(a+e()*.7)/i,f=(.46+.47*e())*Math.sqrt(1-r*r),l=170-r*141,h=60+n*f*(t?42:55),c=l-14-e()*(t?19:35),u=111+67*r+52*e();if(vo(o,60,l,h,c,t?1.26:1.75,Qo(u*.59,.87,.82,.59)),t){const d=e()*2.2-.91,p=(7+10*e())*(1.18-.37*r),m=p*(.23+.46*e());o.save(),o.translate(h,c),o.rotate(n*d),o.beginPath(),o.moveTo(0,0),o.bezierCurveTo(m*1.1,-.08*p,m,-1.03*p,0,-1.63*p),o.lineTo(0,0),o.fillStyle=Qo(u,.89,1,.65),o.fill(),o.beginPath(),o.moveTo(0,0),o.bezierCurveTo(-m*1.23,-.17*p,-m,-1.15*p,0,-1.63*p),o.fillStyle=Qo(u*(.65+.48*e()),.94,1,.57),o.fill(),o.restore()}else for(let d=0;d<14;d++){const p=d/14,m=tt(60,h,p),g=tt(l,c,p),v=d%2?-1:1,x=4+e()*8;vo(o,m,g,m+n*x*(.88+.67*v),g-x*(.82-.61*v),1.21+e()*.82,Qo(u*(.65+.59*e()),.85,.98,.89))}}}},!1).image}let Ys;function Jl(){if(!Ys){const t=et(3765),o=Array.from({length:14},(s,n)=>Ql(t,n>=7));Ys=Ce(4*De,2*De,s=>{for(let n=0;n<8;n++){const i=n>3;s.save(),s.translate(n%4*De+De/2,Math.floor(n/4)*De),s.beginPath(),s.rect(-De/2+5,5,De-10,De-10),s.clip();const a=(t()-.5)*68,r=h=>a*(h*h-.35*h),f=h=>505-446*h;for(let h=0;h<12;h++){const c=h/12,u=c+1/12;vo(s,r(c),f(c),r(u+.076),f(u+.076),(i?5:7)*(1-c)+1.4,"#695545")}const l=i?13:18;for(let h=0;h<2;h++)for(let c=0;c<l;c++){if(h&&t()<.32)continue;const u=(c+.62*t())/l,d=c%2?1:-1,p=i?.74+.26*Math.sin(u*3.1):.53+.48*Math.cos(2.07*u-.57),m=d*(166-76*h)*(.39+.72*t())*p,g=r(u),v=f(u),x=g+m,w=v-(i?83:43)*(.52+.9*t())-25*u,y=(i?-.16:.18)*(w-v),b=C=>[tt(g,x,C),tt(v,w,C)+4*C*(1-C)*y],[z,M]=b(.5);vo(s,g,v,z,M,2.7,"#53452e"),vo(s,z,M,x,w,1.7,"#776548");const S=i?3:5;for(let C=0;C<=S;C++){const _=C%2?-1:1,k=(C+t()*.72)/S,[P,A]=b(k),D=(i?101:86)*(.55+.55*t())*(1.09-.39*k),F=D*(i?.72:.46+t()*.22),T=o[(i?7:0)+Math.floor(t()*7)],R=d*(Math.atan2(Math.abs(m),v-w)+_*(.22+.86*t()));s.save(),s.translate(P,A),s.rotate(R),s.drawImage(T,-F*.5,-D*.96,F,D),s.restore()}}s.restore()}},!1).image}const e=new jn(Ys);return e.colorSpace=$t,e.anisotropy=1,e}const Ti=[[.47,.127,1,71],[.27,.158,1,82],[.6,.105,1,57],[.09,.195,1,70],[.38,.27,.87,18],[.34,.32,.86,18],[.23,.28,.87,16],[.054,.44,.77,11]];function fa(e){const t=et(3601+e*7919),o=e<4,s=e===7,[n,i,a,r]=Ti[e],f={pos:[],uv:[],col:[],idx:[]},l={pos:[],uv:[],col:[],idx:[]},h=o?.0082:s?.0048:.0087,c=K,u=new c(0,1,0),d=(t()-.47)*(o?.03:.094);function p(M){return new c(d*M*M+Math.sin(9*M)*.0019*M,M,.007*M*Math.sin(6*M+.7))}function m(M,S,...C){for(let _=0;_<S;_++)M.push(...C)}function g(M,S,C,_,k,P,A,D=0,F=1){const{pos:T,uv:R,col:j,idx:L}=f,q=T.length/3,U=S.clone().sub(M).normalize(),B=new c().crossVectors(U,Math.abs(U.y)>.94?new c(0,0,1):u).normalize(),V=new c().crossVectors(U,B).normalize();for(let Y=0;Y<=k;Y++){const I=Y/k,N=rt*I,O=B.clone().multiplyScalar(Math.cos(N)).addScaledVector(V,Math.sin(N)),G=1+Math.sin(4*N)*.089;for(const[W,H,J,st]of[[M,C,D,P],[S,_,F,A]])T.push(...W.clone().addScaledVector(O,H*G).toArray()),R.push(I,J),m(j,1,st,st,st);if(Y){const W=q+2*Y;L.push(W-2,W,W-1),_&&L.push(W-1,W,W+1)}}}function v(M,S,C,_,k,P,A,D,F=2){const{pos:T,uv:R,col:j,idx:L}=l,q=T.length/3,U=Math.floor(t()*4),B=Math.cos(S),V=Math.sin(S),Y=Math.sin(P),I=Math.cos(P),N=C*(t()-.47)*.27;for(let O=0;O<=F;O++){const G=O/F,W=4*G*(1-G),H=N*W,J=D*(o?.46+.69*G:.69+.44*G),st=k*.5*(F===1?1:O===0?.81:O===F?.85:1.17);for(const Z of[-1,1]){const lt=Z*st;T.push(M.x+B*C*G-V*(lt*I+H),M.y+G*_+W*A+lt*Y,M.z+V*C*G+B*(lt*I+H)),R.push((U+.5+Z*.49)/4,(o?.5:0)+.005+G*.49);const ct=J*(1+Z*Y*.16);m(j,1,ct,ct,ct)}if(O){const Z=q+2*O;L.push(Z-2,Z-1,Z,Z-1,Z+1,Z)}}}let x=-.052,w=h*1.66,y=.24;const b=[.012,.045,.23,.55,.78,1];for(const M of b){const S=M*a,C=h*(1.005-M)**.81*(M<.04?1.45:1),_=.47+Math.min(M*9,.52)-.46*Math.min(1,Math.max(0,(S-n)/.24));g(p(x),p(S),w,C,8,y,_,x*7,S*7),w=C,x=S,y=_}if(o){for(let S=0;S<Math.floor(n*58);S++){const C=(.23+.94*t())*n,_=S*2.4+t()*.36,k=(.015+.057*t()**2)*(.54+C),P=p(C),A=P.clone().add(new c(Math.cos(_)*k,(t()-.68)*k,Math.sin(_)*k));if(g(P,A,9e-4+t()*.0013,0,3,.65,.82),k>.039){const D=P.clone().lerp(A,.57);g(D,D.clone().add(new c(Math.cos(_+.68)*.024,-.006,Math.sin(_+.68)*.024)),93e-5,0,3,.57,.84)}}const M=t()*rt;for(let S=0;S<r;S++){const C=(S+t()*.81)/r,_=n+(1-n)*C,k=p(_),P=M+S*2.4+t()*.77,A=i*(.64+t()*.54)*(1-.91*C)**.71*(.8+.2*Math.sin(11*C+.2)),D=A*(-.56+.73*C+.49*(t()-.49)),F=A*(.49+t()*.49),T=(t()-.5)*1.5,R=(.75+.48*t())*(.72+.65*C),j=Math.cos(P),L=Math.sin(P),q=k.clone().add(new c(A*j*.66,D*.75-.09*A,L*A*.66));S%2===0&&C<.69&&g(k,q,A*.013,0,3,.33,.51),v(k,P,A,D,F,T,-A*.098,R);for(let U=-1;U<2;U+=2){const B=.16+t()*.43,V=k.clone().add(new c(B*A*j,B*D-A*.36*B*(1-B),B*A*L)),Y=(.37+t()*.32)*A,I=Y*(C*.56-.37-t()*.51);v(V,P+U*(.3+t()*.43),Y,I,F*.72,U*(.61+t()*.86),0,R*(.63+t()*.49),1)}}}else for(let M=0;M<r;M++){const S=(M+t()*.63)/r,C=n+(a-n)*S,_=M*2.399+t()*.92,k=(.54+t()*.54)*Math.sqrt(1-.8*S**2),P=i*k,A=(.085+(s?.31:.18)*t())*(1-.46*S),D=p(C),F=D.clone().add(new c(.41*P*Math.cos(_),.48*A,.41*P*Math.sin(_))),T=D.clone().lerp(F,.38);T.y-=P*.088,T.x+=P*.042*Math.sin(_),g(D,T,h*(1-S*.51)*.61,h*.39,4,.54,.67),g(T,F,h*.39,h*.27,4,.67,.78);for(let R=-1;R<=1;R++){const j=_+R*(.58+t()*.81),L=(.37+.34*t())*P,q=F.clone().add(new c(L*Math.cos(j),A*(.41+.36*t()),L*Math.sin(j)));g(F,q,h*.27,h*.076,3,.58,.75);const U=(.76+.53*t())*(.63+.59*S)*(R===0?1.02:.96),B=(s?.228:.155)*(.73+.51*t());for(let V=-1;V<=1;V++){const Y=j+V*(.75+t()*.76),I=q.clone().lerp(F,V===0?.67:.35),N=B*(.39+t()*.66),O=B*(.27+t()*.92-.58*Math.abs(V));v(I,Y,N,O,B*(.77+.53*t()),(t()-.5)*2.77,.1*B,U*(.89+.31*t()))}(S>.36||s)&&v(q,j+Math.PI,.04,B*.88,B*.89,(t()-.5)*1.28,0,U,1)}}function z({pos:M,idx:S,col:C,uv:_}){return ut(M,S,C,_)}return{wood:z(f),crown:z(l),aspect:o?e===3?.56:.44:s?1.48:1.04}}const t1=[.51,.57,.65,.79,1.18,.89],e1=[.95,1.39,.53,.62,.45,1.25,.66,.46];function ha(e,t,o){const s=new DataView(e);let n=0;function i(){const r=s.getUint16(n,!0),f=s.getUint16(n+2,!0);n+=4;const l=new Float32Array(3*r),h=new Float32Array(2*r),c=new Float32Array(3*r);for(let p=0;p<r;p++,n+=12){const m=s.getUint16(n+10,!0)*1e-4;for(let g=0;g<3;g++)l[3*p+g]=s.getInt16(n+2*g,!0)/3e4,c[3*p+g]=m;h[2*p]=s.getInt16(n+6,!0)/4096,h[2*p+1]=s.getInt16(n+8,!0)/4096}const u=new Uint16Array(e,n,f);n+=2*f;const d=new qt;return d.setAttribute("position",new dt(l,3)),d.setAttribute("color",new dt(c,3)),d.setAttribute("uv",new dt(h,2)),d.setIndex(new dt(u,1)),d.computeVertexNormals(),d.computeBoundingSphere(),d}const a=t.map(r=>{const f=i(),l=i();let h=1;for(const c of l.index.array)h=Math.min(h,l.attributes.position.getY(c));return{aspect:r,foot:h,wood:f,crown:l,layered:!0,atlas:o}});if(n!==e.byteLength)throw Error("Malformed woodland geometry");return a}function o1(e,t){const o=ha(e,t1,0);return t&&o.push(...ha(t,e1,1)),o}const Mn=e=>e<4||e===5||e===8||e===9||e===10||e===13||e===15;let $s;async function ji(){return $s||($s=await Promise.all(["/topography/crowns.bin","/topography/stand.bin"].map(e=>_e(e,"Missing woodland geometry")))),o1(...$s)}const s1=[[.31,.164],[.28,.19],[.31,.196],[.065,.219],[.32,.306],[.17,.264],[.26,.31],[.05,.462],[.16,.155],[.054,.185],[.37,.136],[.19,.364],[.31,.212],[.49,.084]];function n1(e,t){const o=Je(e.track),s=-o[0]/o[1],n=-o[2]/o[1],i=[];let a=1/0,r=1/0,f=-1/0,l=-1/0;function h(b,z){a=Math.min(a,b),r=Math.min(r,z),f=Math.max(f,b),l=Math.max(l,z)}for(const b of t.values())for(const z of b)i.push(z),h(z.x,z.z);const c=e.buildings||[];for(const b of c)h(b.x,b.z);if(!i.length&&!c.length)return;const u=64;a=Math.floor(a)-u,r=Math.floor(r)-u;const d=Math.min(e.track.layby?3:1.75,4096/Math.max(f-a+u,l-r+u)),p=Math.ceil((f-a+u)*d),m=Math.ceil((l-r+u)*d),g=new Uint8Array(p*m*2);function v(b,z,M,S,C,_,k,P){if(M<=0)return;const A=d*S,D=d*C,F=M*d,T=(b-a)*d-.5+A*.5,R=(z-r)*d-.5+D*.5,j=Math.abs(A)*.5+F,L=Math.abs(D)*.5+F,q=Math.max(0,Math.ceil(T-j)),U=Math.min(p-1,Math.floor(T+j)),B=Math.max(0,Math.ceil(R-L)),V=Math.min(m-1,Math.floor(R+L)),Y=A*A+D*D,I=1/(F*F),N=Y?(I-1/(F+.5*Math.sqrt(Y))**2)/Y:0,O=I-N*A*A,G=I-N*D*D,W=-2*N*A*D,H=1/(1-P);for(let J=B;J<=V;J++){const st=J-R,Z=st*W,lt=st*st*G;let ct=2*(J*p+q)+k;for(let wt=q;wt<=U;wt++,ct+=2){const ht=wt-T,Pt=lt+ht*(Z+ht*O);if(Pt>=1)continue;const St=Math.min(1,(1-Pt)*H);g[ct]+=Math.round((255-g[ct])*_*St*St*(3-2*St))}}}for(const b of i){const{x:z,z:M,h:S,width:C,kind:_}=b,[k,P]=_===15?[.025,.62]:e.trees?.[_]?s1[_]:Ti[_===14?7:_],A=C*P,D=S<4,F=Mn(_);v(z,M,1.66*A+.39,0,0,D?.48:F?.38:.47,0,0),D||v(z,M,1.08+A*.42,0,0,.61,0,0);const T=S*(F?.88:.81),R=e.ground(z+s*T,M+n*T)-b.y,j=T/Math.min(1.95,Math.max(.69,1+R/T)),L=s*j,q=n*j,U=k*(F?.88:.85);D||v(z,M,.44,L*U,q*U,.44,1,.62);const B=z+U*L,V=M+U*q;v(B,V,A*(F?.99:1.16)+.29,L*(.87-U),q*(.87-U),F?.79:.86,1,.23),F&&v(z+.64*L,M+.64*q,.54*A+.19,.37*L,.37*q,.59,1,.14)}for(const b of e.rockFeet||[]){const z=Math.min(1,b.top/42);v(b.x,b.z,6+12*z,0,0,.135+.13*z,0,.07)}for(const{x:b,z,r:M}of c)v(b,z,M+2.7,0,0,.81,0,.17),v(b,z,M*.84,s*M,n*M,.95,1,.54);const x=new Dt(a,r,d/p,d/m),w=new It(g,p,m,Fn);w.magFilter=Ct,w.minFilter=te,w.generateMipmaps=!0,w.needsUpdate=!0,w.name="Canopy • indirect and direct light loss";function y(b,z,M=0){const S=Math.floor((b-a)*d),C=Math.floor((z-r)*d);return S<0||C<0||S>=p||C>=m?0:g[2*(S+p*C)+M]/255}for(const b of i){const z=y(b.x,b.z),M=y(b.x,b.z,1);e.scarp?.shade(b.x,b.y+b.h*.68,b.z)&&b.pigment.multiplyScalar(.72),b.trunk.multiplyScalar(1.16-.46*z),b.pigment.multiplyScalar(b.h<4?1.19-.39*z-.26*M:1.11-.12*z)}return{map:w,frame:x,sample:y}}function Rt(e,t,o=1){t.canopy&&(Cr(e,t),e.uniforms.canopyCover={value:t.canopy.map},e.uniforms.canopyFrame={value:t.canopy.frame},e.fragmentShader=`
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
  `),Zl(e,t))}function ua(e=!1){const t=[],o=[],s=[],n=[];function i(r,f,l,h,c=-2,u=0){const d=Q(h);t.push(r,f,l),o.push(d.r,d.g,d.b),s.push(c,u)}if(e)for(let r=0;r<2;r++){const f=t.length/3;for(const l of[-1,1])i(.129*l*r,.02,.129*l*(1-r),4344085),i(.19*l*r,.773,.19*l*(1-r),7897906);n.push(f,f+1,f+3,f+3,f+2,f)}else{for(let f=0;f<3;f++){const l=rt*f/3,h=t.length/3;i(.014*Math.cos(l),-.05,.014*Math.sin(l),5589034),i(.008*Math.cos(l),.84,.008*Math.sin(l),9209909);const c=(h+2)%6;n.push(h,h+1,c,c,h+1,c+1)}for(let f=0;f<8;f++){const l=.163+f*.089,h=2.38*f,c=Math.sin(h),u=Math.cos(h),d=.32-.097*Math.abs(f-3.63)*.35,p=t.length/3,m=f<3?6447400:f<6?5530922:7897906;i(.033*c-.119*u,l+.021,.033*u+.119*c,4344085,-5,-1),i(.033*c+.119*u,l+.021,.033*u-.119*c,5329692,-3,-1),i(.56*d*c-.136*u,l+.031,.56*d*u+.136*c,m,-5,0),i(.56*d*c+.136*u,l+.035,.56*d*u-.136*c,m,-3,0),i(d*c,l-.077,d*u,9209646,-4,1),i(.49*d*c,l+.094,.49*d*u,8223021,-4,0),i(0,l,0,5067811,-4,-1),n.push(p+6,p,p+5,p+5,p,p+2,p+5,p+2,p+4,p+6,p+5,p+1,p+1,p+5,p+3,p+3,p+5,p+4)}for(const[f,l,h]of[[-.012,.811,0],[.012,.811,0],[-.016,.874,.04],[.016,.874,.04],[-.023,.88,.107],[.023,.88,.107]])i(f,l,h,8483884);const r=t.length/3-6;n.push(r,r+1,r+2,r+2,r+1,r+3,r+2,r+3,r+4,r+4,r+3,r+5)}const a=t.length/3;for(const r of[-1,1])for(const f of[-1,1])i(.178*f,.87+.097*r,.11+.057*r,16763668,f,r);return n.push(a,a+1,a+2,a+2,a+1,a+3),ut(t,n,o,s)}function a1(e){const t=new xt({vertexColors:!0,side:nt});return t.onBeforeCompile=o=>{ft(o,e),Rt(o,e,.57),o.uniforms.cropClock=e.lampUniforms.rainClock,o.vertexShader=`uniform float cropClock; varying vec2 blossom; varying float late;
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
      `)},t}const Fi=[[881,1085,-1,36],[1124,1326,1,29],[1459,1644,-1,49],[2368,2477,1,27]],i1=`
  float radius=sqrt(stemCover);
  if(blossom.x> -1.5){
    transformed.y=.87+(transformed.y-.87)*radius;
  }
  transformed.xz*=radius;
  transformed.y*=.87+.13*stemCover;
`;function r1(e,t){return Fi.some(([o,s,n,i])=>e>o&&e<s&&t*n>5.63&&t*n<i+2)}function c1(e){const t=et(555419),o=Ie(e,ua(),a1(e),165,32,{cast:!0,taper:i1}),s=e.sunflowers={count:0,clearance:1/0};for(const[n,i,a,r]of Fi)for(let f=0;f<r/.7;f++){const l=(6.15+f*.7)*a;for(let h=n+t()*.4;h<i;){const c=e.track.sample(h);if(h+=.46/Math.max(.35,1-l*c.curvature),t()<.14)continue;const{x:u,z:d}=X(c,l+.1*(t()-.5),0,.13*(t()-.5)),p=E(.138*u,.132*d);if(p<.22||f*.7>r-6+2.6*p)continue;const m=e.nearest(u,d);if(m.d<5.96||m.lateral*a<0||Math.abs(m.s-c.s)>15)continue;const g=e.ground(u,d),v=1.135+.62*p+.46*t(),x=.78+.42*t(),w=Q(16774094,.64+.48*t());o.add(u,g-.043,d,0,-.671+(t()-.5)*1.23,0,x,v,x,w)&&(s.count++,s.clearance=Math.min(m.d,s.clearance))}}o.finish(ua(!0))}function l1(){const o=et(751),s=new Uint8Array(512*256*4);for(let i=0;i<435;i++){const a=444*o()+34,r=256*(.18+.65*(o()+o())*.5),f=12+19*o(),l=o()*rt,h=(.55+.45*o())*(.6+.58*i/435)*(.5+r/256);for(let c=-Math.ceil(f);c<=f;c++)for(let u=-Math.ceil(f);u<=f;u++){const d=Math.floor(a+u),p=Math.floor(r+c),m=Math.atan2(c,u)+l,g=Math.hypot(u,c)/f,v=Math.cos(5*m),x=.755+.14*v+.063*Math.cos(2*m)+.034*Math.cos(28*m);if(g>x)continue;const w=v>.976&&g<x*.92,y=h*(.6+.32*g+(w?.34:0)+.17*o()+.15*v),b=(p*512+d)*4;s[b]=Math.min(255,158*y),s[b+1]=Math.min(255,182*y),s[b+2]=Math.min(255,66*y),s[b+3]=255}}const n=new It(s,512,256);return n.colorSpace=$t,n.generateMipmaps=!0,n.minFilter=te,n.magFilter=Ct,n.needsUpdate=!0,n}function da(e,t,o,s,n,i,a,r){const f=e.pos.length,l=f/3;for(const[h,c]of[[-1,0],[1,0],[-1,1],[1,1]]){const u=o.clone().addScaledVector(s,n*.5*h);u.y+=c*i,u.x-=s.z*a*c,u.z+=s.x*a*c,e.pos.push(u.x,u.y,u.z);const d=c?1.62:.77;e.col.push(d*r.r,d*r.g,d*r.b),e.uv.push((h+1)*.5,c)}e.idx.push(l,l+1,l+2,l+2,l+1,l+3),Ve(e,t,f,e.pos.length)}const Ge=(e,t)=>e.clone().setY(e.y+t);function f1(e,t,o,s){const{p:n,side:i,width:a,rows:r,begin:f,pitch:l,sections:h}=o,c=e.details,u={pos:[],idx:[],col:[],uv:[]},d=n.heading,p=new K(Math.cos(d)*i,0,Math.sin(d)*i),m=new K(-p.z,0,p.x);for(let v=0;v<r;v++){const x=v*l-a*.5;let w=null;const y=f+1.24*s(),b=v%7===5;for(let z=0;z<=h;z++){const M=X(n,(y+4.3*z)*i,0,x);if(M.y=e.ground(M.x,M.z),w){const S=e.course.panel(w,M,1.51,25+8*s(),783);e.vines.pieces.push(S),c.active=S;const C=(_,k)=>{const P=Ge(_,1.61+.28*s()).addScaledVector(m,.13*s()-.065);c.beam(Ge(_,-.18),P,k,k,Q(12032886,.63+.44*s()))};C(w,z===1?.108:.079),z===h&&C(M,.108);for(const _ of[.72,1.3])c.beam(Ge(w,_),Ge(M,_),.017,.017,6574656);for(let _=0;_<4;_++){if(s()<(b?.19:.035))continue;const k=w.clone().lerp(M,(_+.44+s()*.26)*.25),P=Ge(k,.75).addScaledVector(m,.37*s()-.19);c.beam(Ge(k,-.011),P,.055,.051,4730908);const A=E(k.x*.114,k.z*.089),D=Q(A<.29?13952683:A<.56?16777192:16769944,.87+.68*s()),F=(b?1.21:1.55)*(.79+.44*s()),T=Ge(P,-.491);for(const R of[-1,1])da(u,S,T.clone().addScaledVector(m,R*.264),p,1.68,F,R*(.17+.28*s()),D);da(u,S,T,m,1.53,F*.96,.26*(s()-.5),D)}c.active=null}w=M}}const g=new ot(ut(u.pos,u.idx,u.col,u.uv),t);g.name="Vineyard • "+n.s,g.castShadow=g.receiveShadow=g.userData.obstacle=!0,g.layers.enable(pt),Ne(g,u),e.put(g,397,!1,92)}function h1(e){const t=et(18342),o=new xt({vertexColors:!0,map:l1(),alphaTest:.32,side:nt});o.onBeforeCompile=n=>{ft(n,e),Rt(n,e,.57)},o.customProgramCacheKey=()=>"vineyard";const s=[[1910,1,39,13,9],[2096,-1,35,8.6,8],[2104,1,32,8.1,10]].map(([n,i,a,r,f])=>{const l=e.track.sample(n),h=2.69;return{p:l,side:i,rows:a,pitch:h,width:h*(a-1),begin:r,sections:f,u:Math.cos(l.heading),v:Math.sin(l.heading)}});e.vines={pieces:[],inside(n,i,a=0){return s.some(({p:r,side:f,width:l,begin:h,sections:c,u,v:d})=>{const p=n-r.x,m=i-r.z;if(Math.abs(p*d-m*u)>l*.5+a+.64)return!1;const g=f*(p*u+m*d);return g>=h-a&&g<=h+c*4.3+.66+a})}};for(const n of s)f1(e,o,n,t)}function de(e){if(e.cloudField)return e.cloudField;const t=et(9145),o=new Uint8Array(256*256);for(let n=0;n<o.length;n++)o[n]=Math.floor(t()*256);const s=new It(o,256,256,zo);return s.wrapS=s.wrapT=Ht,s.magFilter=Ct,s.minFilter=te,s.generateMipmaps=!0,s.needsUpdate=!0,e.cloudField=s}const u1=`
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
`,p1=`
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
`,m1=`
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
`;function $o(e){if(!e.cover){const t=e.cover=new It(e.survey.land,640,640,Fn);t.generateMipmaps=!0,t.minFilter=te,t.magFilter=Ct,t.needsUpdate=!0}return e.cover}function g1(e){const t=e.texture("/topography/balea-cirques.webp",!0);return t.flipY=!1,{cirques:{value:t},crevices:{value:e.texture("/ground/marble_cliff_02_diff.webp")},crevicesN:{value:e.texture("/ground/marble_cliff_02_nor_gl.webp",!0)},terraces:{value:e.texture("/ground/aerial_rocks_02_diff.webp")},heath:{value:e.texture("/ground/aerial_rocks_04_diff.webp")},heathN:{value:e.texture("/ground/aerial_rocks_04_nor_gl.webp",!0)},veins:{value:e.texture("/ground/rock_face_diff.webp")}}}function v1(e,t,o){Object.assign(e.uniforms,o,{cover:{value:$o(t)},field:{value:de(t)},atmosphericLight:{value:t.scene.fog.color}}),e.fragmentShader=u1+e.fragmentShader.replace("#include <map_fragment>",d1).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",p1).replace("#include <opaque_fragment>",m1).replace("#include <fog_fragment>","")}function x1(e){const t=new zt({fog:!0,uniforms:{...Pr.clone(Dr.fog),ripples:{value:de(e)},windTime:e.lampUniforms?.rainClock||{value:0},sunRay:{value:new K(...Je(e.track)).normalize()}},vertexShader:`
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
      }`}),o=new Ut(8600,8700).rotateX(-Math.PI/2).translate(0,e.waterLevel,-1675);o.computeBoundingSphere();const s=new ot(o,t);s.layers.enable(pt),s.name="Laguna Razim",e.put(s,4700,!0)}function ne(e,t,o=310){const s=[],n=[],i=[],a=[],r=[],f=et(o),l=(m,g,v)=>X(e.track.sample(m),g,v),h=(m,g,v,x)=>{const w=s.length/3;return s.push(m.x,m.y,m.z),i.push(g,v),a.push(x.r,x.g,x.b),w};function c(m,g,v,x,w=1,y=3.6,b=16777215){const z=[m,g,v,x].map(T=>T.isVector3?T:l(...T)),[M,S,C,_]=z,k=f(),P=f(),A=(M.distanceTo(S)+_.distanceTo(C))*.5/y,D=(M.distanceTo(_)+S.distanceTo(C))*.5/y,F=s.length/3;for(const[T,R]of z.entries()){const j=typeof w=="number"?w:w[T];h(R,k+(T===1||T===2?A:0),P+(T>1?D:0),Q(b,j))}n.push(F,F+1,F+2,F,F+2,F+3)}function u(m,g,v=1,x=3.6,w=16777215,y){const b=s.length;c(...m,v,x,w),c(...g.slice().reverse(),v,x,w);for(let z=0;z<4;z++){const M=(z+1)%4;c(m[M],m[z],g[z],g[M],v,x,w)}y&&Ve({parts:r},y,b,s.length)}function d(m,g,v,x,w,y,b,z,M,S){const C=_=>[[_,v,w],[_,x,w],[_,x,y],[_,v,y]];u(C(m),C(g),b,z,M,S)}function p(m,g=221,v=!0){if(!s.length)return;const x=new ot(ut(s,n,a,i),m);return r.length&&Ne(x,{parts:r}),x.name=t,x.castShadow=x.receiveShadow=x.userData.obstacle=v,x.layers.enable(pt),x.layers.enable(Go),e.put(x,g,!1,165),x}return{P:l,vertex:h,quad:c,block:u,slab:d,ix:n,finish:p}}const b1={concrete_layers:"/ground/concrete_layers_diff.webp",old_stone_wall:"/ground/old_stone_wall_diff.webp",marble_cliff_06:"/ground/marble_cliff_06_diff.webp"};function yo(e,t="concrete_layers"){const o=new yt({side:nt,roughness:.88,vertexColors:!0,map:e.texture(b1[t]),normalMap:e.texture("/ground/concrete_layers_nor_gl.webp",!0),normalScale:new gt(.65,.65)});return o.onBeforeCompile=s=>{ft(s,e,1.3),Rt(s,e,.61)},o}function y1(e){const[t,o]=e.track.bridge,s=.5*(t+o),{track:n,details:i}=e,a=n.width*.5+1.19,r=et(7429),f=ne(e,"Bicaz • river arch"),l=ne(e,"Bicaz • bridge parapets"),h=yo(e),c=yo(e,"old_stone_wall"),u=a+.427;ui(e,u,a-.875,.147,.45);const d=(m,g,v=0)=>[s-.758*m+(6.96+v)*Math.sin(g),m,-2.81+(2.19+v)*Math.cos(g)],p=(m,g,v)=>[d(m,g,.01),d(m,v,.01),d(m,v,.378),d(m,g,.378)];for(let m=0;m<31;m++){const g=Math.PI*(m/31-.5),v=Math.PI*((m+1)/31-.5);f.quad(d(-u,g),d(u,g),d(u,v),d(-u,v),.21,3.54);for(const x of[-1,1]){const w=x*u,y=d(w,g),b=d(w,v);f.quad(y,b,[b[0],w,-.11],[y[0],w,-.11],[.49,.49,.78,.78],3.16,14605256);const z=M=>p(w+x*M,g+.002,v-.002);l.block(z(.037),z(-.21),.89+.43*r())}}for(const m of[-1,1]){const g=m*u,v=m*a;for(const y of[-1,1]){const[b]=d(g,y*Math.PI/2),z=s+y*12.23;f.quad([b,g,-5.7],[b,g,-.11],[z,g,-.11],[z,g,-5.7],[.24,.71,.67,.26],3.16);const[M]=d(-g,y*Math.PI/2);m===1&&f.quad([b,g,-5.7],[M,-g,-5.7],[M,-g,-2.81],[b,g,-2.81],.43,3.04)}const x=9,w=(o-t+2)/x;for(let y=0;y<=x;y++){const b=t-1+y*w,z=n.sample(b),M=y===0||y===x,S=M?.24:.138,C=M?1.136:1.021,_=v+m*S,k=e.course?.box(X(z,_,.083),2*S,2*S,C+.017,z.heading,"stone",M?0:189,M?0:19700);k&&!M&&(k.railFace=2),l.slab(b-S,b+S,_-S,_+S,.083,C,1.14+.26*r(),2.13,16777215,k),l.slab(b-S-.03,b+S+.03,_-S-.026,_+S+.026,C,C+.1,.87,2.13,16777215,k),i.active=k;const P=(T,R,j,L,q,U)=>i.box(X(z,_,R,T),j,L,q,z.heading,U);if(M)for(let T=0;T<5;T++){const R=b+(y?1:-1)*(S+.009),j=.202+T*.146,L=(q,U)=>X(n.sample(R),_+q*m,U);i.face(L(-.19,j),L(.19,j+.126),L(.19,j+.272),L(-.19,j+.146),T%2?3684145:15790295)}else P(-S-.009,.87,.146,.11,.025,4341302),P(-S-.03,.87,.119,.076,.018,m===1?12794137:14803151);if(i.active=null,y===x)break;l.slab(b,b+w-.009,m*(a-.83),m*(a+.467),-.19,.146,.86+.18*r()),l.slab(b,b+w-.009,m*(a-.875),m*(a-.83),-.09,.147,1.53,2.66,y%2?6973540:16381665);const A=n.sample(b+S),D=n.sample(b+w-(y===x-1?.24:.138)),F=(T,R)=>X(T,v+m*.14,R);i.active=e.course?.panel(F(A,.407),F(D,.407),.476,67,9150,"steel"),i.active&&(i.active.railFace=3);for(const T of[.46,.824]){const R=F(A,T),j=F(D,T);i.beam(R,j,.096,.083,Q(4740179,.88+.33*r())),P(S+.039,T,.17,.147,.072,5128500),P(S+.046,T,.317,.055,.039,3683888)}i.active=null}}l.slab(t-.93,o+.93,-u,u,-.22,-.063,.61),f.finish(c,253),l.finish(h,274);for(const[m,g,v]of w1){const x=ne(e,"Bicaz • wall "+m,m),w=ne(e,"Bicaz • coping "+m,m+1),y=Math.ceil((g-m)/1.56),b=v*(n.width/2+.92);for(let z=0;z<y;z++){const M=tt(m,g,z/y),S=tt(m,g,(z+1)/y)-.022,C=n.sample(.5*(M+S)),_=z===0||z===y-1,k=.64+.24*r(),P=(_?.278:.414)+.05*r(),A=e.course?.box(X(C,b,-.084),.466,S-M,P+.187,C.heading,"stone",396,14600);x.slab(M,S,b-.222,b+.222,-.221,P,k,2.42,14604747,A),w.slab(M-.007,S+.007,b-.246,b+.246,P,P+.084,1.37*k,1.89,14933703,A),(z%5===1||_)&&P>.29&&(i.active=A,i.box(X(C,b-v*.228,P-.078),.038,.106,.166,C.heading,3749419),i.box(X(C,b-v*.25,P-.078),.015,.071,.133,C.heading,v>0?12074017:15131081),i.active=null)}x.finish(c,231),w.finish(h,231)}}const w1=[[1182,1253,1],[1282,1337,1],[1354,1439,1],[1447,1506,1],[1523,1627,1],[1657,1741,1],[1776,1836,1],[1840,1898,1],[2021,2103,-1],[2114,2171,-1],[2194,2296,-1],[2331,2363,-1],[2370,2474,-1],[2516,2620,-1],[2633,2686,-1],[2736,2782,-1],[2794,2847,-1]];function Li(e){const t=new yt({vertexColors:!0,side:nt,roughness:.89,metalness:0,map:e.texture("/ground/marble_cliff_06_diff.webp"),normalMap:e.texture("/ground/marble_cliff_06_nor_gl.webp",!0),normalScale:new gt(.94,.94)}),o={cracks:{value:e.texture("/ground/marble_cliff_01_diff.webp")},seams:{value:e.texture("/ground/marble_cliff_01_nor_gl.webp",!0)},lichen:{value:e.texture("/ground/mossy_rock_diff.webp")},stonePatch:{value:de(e)}};return t.onBeforeCompile=s=>{ft(s,e,1.2),Rt(s,e,.57),Object.assign(s.uniforms,o),s.fragmentShader=`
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
      `)},t}const Hs=e=>1-2*Math.abs(.5-e),Jo=[-3.68,-1.62,-.52,.07,.63,1.08,1.94,2.76,3.54,4.14,4.83,5.96,7.44,9.1,10.8,13.55,16.3,18.64,21.4,25.9,30.1,35.9,41.9,47.8,54,62,70,78,87,97,111,126,150];function M1(e){const t=Li(e),o=e.track,s=et(2474),n=e.ledges=[],i=e.rockFeet=[];for(const a of Ar){const[r,f,l,h,c,u]=a,d=Math.ceil((f-r)/(h<9?.77:1.43)),p=Jo.findIndex(_=>_>=c*1.245),m=p+4,g=[],v=[],x=[],w=[],y=[],b=.74+.48*s(),z=10*s(),M=10*s(),S=l<0;for(let _=0;_<=d;_++){const k=tt(r,f,_/d),P=o.sample(k),A=Tr(k,a),D=jr(k,a),F=v.length/3,T=Math.sin(.039*k)*.14+l*.173,R=.82+.48*E(.061*k,.87),j=1.77*E(.097*k,-9.6)-.74,L=e.ground(P.x+l*A*Math.cos(P.heading),P.z+l*A*Math.sin(P.heading)),q=it(L-P.y,-6,9),U=$(2,11,D);let B=null;for(let V=0;V<m;V++){const Y=V>p,I=Math.min(1,Math.max(0,Jo[Math.min(V,p)]/Jo[p])),N=V<4?Jo[V]:D*I,O=q+N,G=k+.247*O*l,W=Hs(E(G*.092,O*.041+M)),H=Hs(E(G*.267,O*.086+M)),J=O+.18*k+.51*W,st=Hs(E(k*.038,J*.299)),Z=E(.0395*k,.083*O),lt=E(.66*O,.68*k)-.5,ct=$(.52,.92,st)*.94+.23*H,wt=it((O+3)*.07);let ht=A+(.43*ct+.46*H-.27)*R+lt*.17+.31*(Z-.5);ht+=u*Math.max(0,N-4.1)*(.51+1.07*Z),ht+=wt*U*(W*2.35+H*1.35+.75*st-2.27)*it(N*.14,.12,3.7),ht-=$(2.42,5.33,N)*(1-$(5.52,10,N))*j,ht=Math.max(N>3.6?3.4:4.39,ht);const Pt=Math.abs(P.curvature);Pt>.017&&l*P.curvature>0&&(ht=Math.min(ht,Math.max(A+.2,.88/Pt)));let St=O+Math.min(1,Math.max(0,N*.24))*(.45*(st-.5)+.39*lt+1.58*(W-.5));if(Y){const kt=V-p;ht=B.offset+[0,1.86,5.6,8.2][kt],St=B.rise-(kt===3?D+12:kt*.89)}const Ot=Y?B.drift:it(N*.091,.22,1)*(.75*(H-.5)+.15*lt),bt=X(P,l*ht,0,Ot);if(bt.y=P.y+St,V===p&&(B={offset:ht,rise:St,drift:Ot}),V===5&&(g[_]=bt,_%5===0&&i.push({x:bt.x,z:bt.z,top:D})),Y&&V===p+1&&D>12&&s()<.35){const kt=e.nearest(bt.x,bt.z);kt.d>8&&bt.y>kt.y+6&&n.push({x:bt.x,z:bt.z,y:bt.y-1.6,h:3.3+s()*8.6})}v.push(bt.x,bt.y,bt.z);const ee=it($(-.3,4.5,N)*.47+.53),Bt=(.75+.42*W-.21*ct+.28*Z)*b*ee,We=E(k*.094,O*.04)*.22;if(y.push(Bt*(.88+We),Bt*.989,Bt*(1.09-We)),x.push(z+(.123*k+T*St*.095),M+(.123*bt.y-.032*k+.11*W)),_&&V){const kt=F+V,Gt=kt-m;S?w.push(Gt-1,kt-1,kt,Gt-1,kt,Gt):w.push(Gt-1,kt,kt-1,Gt-1,Gt,kt)}}}for(const _ of[0,d]){const k=v.length/3,P=o.sample(_===0?r:f);for(let D=0;D<m;D++){const F=3*(_*m+D),T=v[F],R=v[F+1],j=v[F+2],L=(T-P.x)*Math.cos(P.heading)+(j-P.z)*Math.sin(P.heading);v.push(T,R,j),x.push(z+L*.123,M+R*.123),y.push(y[F],y[F+1],y[F+2])}const A=k+m-1;for(let D=1;D<m-1;D++)_===0===S?w.push(A,k+D-1,k+D):w.push(A,k+D,k+D-1)}const C=new ot(ut(v,w,y,x),t);if(C.name="Hășmaș • limestone "+r,C.castShadow=C.receiveShadow=C.userData.rockShadow=C.userData.obstacle=!0,C.layers.enable(pt),C.layers.enable(Go),e.put(C,812,!1,290),e.course)for(let _=2;_<=d+1;_+=2){const k=g[_-2],P=g[Math.min(d,_)],A=P.clone().sub(k),D=k.clone().lerp(P,.5);D.y=Math.min(k.y,P.y)-4.5,e.course.box(D,.65+Math.hypot(A.x,A.z),.43,Math.max(8,c*.84),Math.atan2(A.z,A.x),"rock")}}}const ce=4.05,Xe=1.81,z1=3.59,ps=(e,t=0)=>[(ce+t)*Math.sin(e),Xe+(z1+t)*Math.cos(e)];function k1(e){const[t,o]=e.track.gallery,s=e.track.sample(t),n=e.track.sample(o),i=new Lt().makeRotationY(-s.heading);i.setPosition(s.x,s.y,s.z).invert();const a=yo(e,"marble_cliff_06");return a.normalMap=e.texture("/ground/marble_cliff_06_nor_gl.webp",!0),a.normalScale.set(.9,.9),a.onBeforeCompile=r=>{ft(r,e,1.43),r.uniforms.bore={value:i},r.uniforms.boreGrade={value:new gt(o-t,(n.y-s.y)/(o-t))},r.fragmentShader=`uniform mat4 bore; uniform vec2 boreGrade;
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
        vec3 vLamp=`)},a}function _1(e){const[t,o]=e.track.gallery,s=ne(e,"Bicaz • rock vault"),n=Math.ceil((o-t)*1.62),i=[[-ce,-.46],[-ce,.67],[-ce,1.21]];for(let h=0;h<=32;h++)i.push(ps((h/32-.5)*Math.PI));i.push([ce,1.21],[ce,.67],[ce,-.46]);const a=i.length;for(let h=0;h<=n;h++){const c=tt(t,o,h/n),u=e.track.sample(c),d=$(.98,3.8,Math.min(c-t,o-c));let p=0;for(let m=0;m<a;m++){const[g,v]=i[m];m&&(p+=Math.hypot(g-i[m-1][0],v-i[m-1][1]));const x=E(c*.69,p*1.37),w=E(c*.4+m*.023,3),y=d*(.034*E(c*.37,m*.41)+.012*x-.022),b=X(u,g*(1+y),v+Math.max(0,v-Xe)*y),z=s.vertex(b,c*.169,.169*p,Q(13158079,(.88+.34*x-.34*w)*(.48+.52*$(0,1.6,v))));h&&m&&s.ix.push(z-a-1,z-a,z,z-a-1,z,z-1)}}const r=ne(e,"Bicaz • drainage"),f=e.details;for(const h of[-1,1])for(let c=0;c<34;c++){const u=t+c*2,d=e.track.sample(u+1),p=.065+.82*(1-$(.2,8,Math.min(u-t+1,o-u-1)));r.slab(u,u+1.984,h*3.86,h*4.29,-.16,.122,p),r.quad([u,h*3.855,0],[u+1.98,h*3.855,0],[u+1.98,h*3.855,.109],[u,h*3.855,.109],p*(c%2?.24:1.75)),e.course?.box(X(d,h*4.31,-.34),.9,2.025,4.14,d.heading,"rock"),f.beam(X(d,h*3.82,2.64,-1.02),X(d,h*3.82,2.64,1.01),.045,.043,2631464),c%3===0&&(f.box(X(d,h*3.98,.51),.21,.195,.055,d.heading,1315608),f.box(X(d,h*3.955,.51,-.034),.103,.14,.015,d.heading,h>0?14896919:14803151))}const l=ne(e,"Bicaz • amber glass");for(let h=0;h<6;h++){const c=(h%2?-1:1)*3.68,u=tt(t,o,(h+.5)/6),d=e.track.sample(u);f.box(X(d,c,3.14),.44,.17,.97,d.heading,2499879),f.box(X(d,c*1.04,2.89),.061,.47,.064,d.heading,4078130),l.slab(u-.365,u+.365,c-.164,c+.164,2.986,3.07,1,1,16755796);for(let p=-2;p<=2;p++)f.box(X(d,c,2.982,p*.156),.35,.016,.018,d.heading,4143405)}l.finish(new he({vertexColors:!0,color:new vt(4,4,4)}),165,!1),s.finish(k1(e),195),r.finish(yo(e),158)}function pa(e,t,o,s,n){const i=et(847+Math.round(t)),a=(r,f,l)=>[t+o*l,...ps(r,f)];for(let r=0;r<31;r++){const f=(r/31-.5)*Math.PI,l=((r+1)/31-.5)*Math.PI;s.quad(a(f,0,0),a(l,0,0),[t,ps(l,1.22)[0],7.04],[t,ps(f,1.22)[0],7.04],[.67,.67,.91,.91],2.92);const h=r===15,c=h?-.216:-.15-.032*i(),u=d=>[a(f+.002,0,d),a(l-.002,0,d),a(l-.002,h?.669:.53,d),a(f+.002,h?.669:.53,d)];n.block(u(c),u(.22),1.12+.51*i(),2.85,16183260)}n.slab(t-o*.237,t+o*.21,-5.7,5.7,6.83,7.17,1.34),n.slab(t-o*.294,t+o*.23,-5.8,5.8,7.17,7.292,.94);for(const r of[-1,1]){const f=r*ce;s.quad([t,f,-.49],[t,r*5.27,-.49],[t,r*5.27,Xe],[t,f,Xe],[.39,.53,.97,.79],3.1),s.quad([t,f,Xe],[t,r*5.27,Xe],[t,r*5.27,7.04],[t,r*5.26,7.04],.74,3.1);const l=t-o*3.37;s.quad([t,r*5.25,-.6],[l,r*8,-.6],[l,r*8,2.7],[t,r*5.25,7.04],[.34,.37,.77,.94],3.5);for(let c=0;c<5;c++){const u=c*.403-.17;n.slab(t-o*.163,t+o*.22,f,r*(ce+.538),u,u+.391,1.11+.53*i())}n.slab(t-o*.201,t+o*.16,f,r*(ce+.621),1.698,Xe,1.72);const h=t-o*.194;for(let c=0;c<6;c++){const u=.14+.218*c;e.details.face(...[[h,r*4.13,u],[h,r*4.48,u+.19],[h,r*4.48,u+.408],[h,r*4.13,u+.218]].map(d=>n.P(...d)),c%2===0?2105373:15920857)}}}function S1(e){const[t,o]=e.track.gallery,s=ne(e,"Bicaz • tunnel spur"),n=et(2558),i=42;for(let a=0;a<=76;a++){const r=tt(t,o,a/76),f=$(0,12,Math.min(r-t,o-r));for(let l=0;l<=i;l++){const h=tt(-21,21,l/i),c=a<20?1:-1,u=a===0||a===76?0:Math.min(1,Math.min(a,76-a)*.32),d=E(.099*r,.093*h),p=6.72+u*(8+9*d)+f*(5.17+12.6*d+4.18*E(.327*r,h*.298)),m=s.P(r+c*(.11-.97*u+1.77*u*E(h*.33,r*.241)),h,p);f>.39&&n()<.131&&e.ledges.push({x:m.x,z:m.z,y:m.y-2.17,h:5.25+n()*9});const g=s.vertex(m,(h+.24*p)*.128,(p*.8+r*.742)*.128,Q(15592417,.63+.55*E(h*.37,r*.089)));a&&l&&s.ix.push(g-i-2,g-i-1,g,g-i-2,g,g-1)}}s.finish(Li(e),518).userData.rockShadow=!0}function C1(e,t){const o=ne(e,"Bicaz • distance markers"),s=et(7677),n=-e.track.width/2-.952;for(let i=0;i<14;i++){const a=238+i*6.28,r=e.track.sample(a),f=e.course?.box(X(r,n),.38,.36,.78,r.heading,"stone",132,4650),l=(c,u)=>[[a-u,n-u,c],[a+u,n-u,c],[a+u,n+u,c],[a-u,n+u,c]],h=1.19+s()*.52;o.block(l(-.24,.232),l(.715,.168),h,1.7,16248537,f),o.block(l(.715,.169),l(.779,.128),h*.93,1.7,16775132,f)}o.finish(t,236)}function P1(e){const[t,o]=e.track.gallery,s=ne(e,"Bicaz • portal walls"),n=ne(e,"Bicaz • arch stones"),i=yo(e);_1(e),pa(e,t,1,s,n),pa(e,o,-1,s,n),S1(e),s.finish(yo(e,"old_stone_wall"),351),n.finish(i,328),C1(e,i)}const Et="#f2ecd8",Ye="#1b1b1b",Ae="#aa201b",ts="#123658",D1="#e6ac2a",ma=["#184889","#f3be2b","#bf2b20"],Ri={start:[0,0,2048,236],finish:[0,236,2048,236],dacia:[0,472,1024,236],route:[1024,472,1024,236],flag:[0,708,475,316],stop:[475,708,316,316],go:[791,708,316,316],warning:[1107,708,316,316],ribbon:[1423,708,625,72],club:[1423,780,625,244]};function A1(e){return globalThis.document?.createElement?Ce(2048,1024,t=>{const o=(d,p,m,g,v)=>{t.fillStyle=v,t.fillRect(d,p,m,g)},s=et(13401);function n(d,p,m,g,v,x=Ye,w='bold 144px "Barlow Condensed", Arial'){t.save(),t.font=w;const y=t.measureText(d);t.textBaseline="alphabetic",t.translate(p,m),t.scale(g/y.width,v/(y.actualBoundingBoxAscent||113)),t.fillStyle=x,t.fillText(d,0,0),t.restore()}function i(d,p,m,g,v,x){for(let w=0;w<x;w++)for(let y=0;y<v;y++)(y+w)%2===0&&o(d+m*y/v,p+g*w/x,m/v+.6,g/x+.6,Ye)}function a(d,p,m){const[g,v,x,w]=Ri[d];t.save(),t.translate(g,v),t.beginPath(),t.rect(0,0,x,w),t.clip(),o(0,0,x,w,p),m(x,w),t.strokeStyle="#2d210f69",t.lineWidth=2,t.strokeRect(4,4,x-8,w-8),t.strokeStyle="#ffffff86",t.strokeRect(7,7,x-14,w-14),t.strokeStyle="#432e1b70",t.lineWidth=1.6,t.setLineDash([6,3]),t.strokeRect(12,12,x-24,w-24),t.restore()}const r='400 134px "Archivo Black", Arial',f=!!e.andes,l=f?"BOGOTÁ":"DACIA",h=f?"RALLY":"RALIUL",c=f?"CIRCUNVALAR":"CARPAȚILOR",u=(e.sign||e.name).toLocaleUpperCase("ro-RO");for(const d of[!1,!0])a(d?"finish":"start",Et,(p,m)=>{o(18,18,462,m-36,ts),n(l,46,155,405,85,Et,r),ma.forEach((g,v)=>o(29+v*146,m-38,147,10,g));for(const g of[515,1443])i(g,28,90,180,2,4);n(f?d?"META":"SALIDA":d?"SOSIRE":"START",686,190,676,147,Ye,r),o(p-480,23,448,11,Ae),n(h,p-460,101,395,56,Ae,r),n(c,p-468,180,415,63,Ye),o(p-480,205,448,9,Ae);for(const g of[19,p-19])for(const v of[20,m-20])t.fillStyle="#95663e",t.beginPath(),t.arc(g,v,8,0,Math.PI*2),t.fill(),t.fillStyle="#31231a",t.beginPath(),t.arc(g,v,5,0,Math.PI*2),t.fill()});a("dacia",ts,()=>{n(l,164,165,696,113,Et,r),o(39,194,949,12,Et),o(39,24,949,11,Et)}),a("route",Et,()=>{o(21,22,989,12,Ae),n(h,68,128,255,68,Ae,r),n(c,363,128,591,67,ts,r),o(68,164,894,6,Ae),o(68,184,898,10,ts)}),a("club",Et,()=>{o(14,15,597,211,Ae),n("P.S. "+e.number,160,84,301,52,Et,r),n(u,33,185,550,78,Et)}),f?a("flag",Et,(d,p)=>{o(0,0,d,p*.5+1,"#fcd116"),o(0,p*.5,d,p*.25+1,"#003893"),o(0,p*.75,d,p*.25+1,"#ce1126")}):a("flag",Et,(d,p)=>ma.forEach((m,g)=>o(Math.floor(g*d/3),0,d/3+1,p,m)));for(const d of["stop","go","warning"])a(d,Et,()=>{t.beginPath(),t.arc(158,158,135,0,2*Math.PI),t.fillStyle=d==="warning"?D1:"#ce311e",t.fill(),t.strokeStyle=Ye,t.lineWidth=6,t.stroke(),t.translate(88,78),t.rotate(-.08),o(0,-5,9,174,Ye),d==="go"?o(5,0,135,89,Ye):(o(5,0,135,90,"#fff6de"),i(5,0,135,90,6,4),t.strokeRect(5,0,135,90))});a("ribbon",Et,(d,p)=>{t.transform(1,0,-.52,1,18,0);for(let m=0;m<4;m++)o(d*m/4,0,d/8,p,Ae)});for(let d=0;d<20690;d++){const p=s()<.52;t.globalAlpha=s()**2*.23,o(s()*2048,s()*1024,1+s()**5*17,.6+s()*2.5,p?Et:"#543e2a")}t.globalAlpha=1},!1):null}function T1(e){const t=e.texture("/ground/canvas.webp",!0),o=new yt({map:A1(e.track),roughness:.89,side:nt,vertexColors:!0});return o.onBeforeCompile=s=>{ft(s,e,1.22),s.uniforms.weave={value:t},s.vertexShader=`attribute vec2 reverseInk;varying vec2 verso;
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
      `)},o}class j1{constructor(t,o,s){this.w=t,this.material=o,this.pos=[],this.uv=[],this.idx=[],this.col=[],this.back=[],this.panels=[],this.seed=s}put(t,o,s,n,{cols:i=18,rows:a=4,sag:r=0,luff:f=0,fly:l=!1,motion:h=0,plain:c=!1}={}){const u=this.pos.length/3,d=s.x-o.x,p=s.z-o.z,m=Math.hypot(d,p),g=-p/m,v=d/m,[x,w,y,b]=Ri[t],z=this.seed+(o.x+o.z*.7)*.612,M=t==="flag"?.09:.18,S=h>0,C=[];for(let _=0;_<=i;_++){const k=_/i,P=(x+5+k*(y-10))/2048,A=(x+y-5-k*(y-10))/2048,D=4*k*(1-k),F=l?k*k:D;for(let T=0;T<=a;T++){const R=T/a,j=1-(w+b-4-R*(b-8))/1024,L=4*R*(1-R),q=3.1*k+z,U=.46*Math.sin(k*54+R*1.23+z)+.39*Math.sin(119*k-R*2.83)+.23*Math.sin(199*k-R*1.78),B=f*(.15+.85*L)*U*D,V=(.5+.5*L)*Math.sin(z+k*7)*D*.34*f,Y=o.x+k*d+(B+V)*g,I=o.y+(s.y-o.y)*k+R*n-F*r+.007*U*D,N=o.z+k*p+(B+V)*v,O=1-M*(.36+.69*E(k*14,R*2+z))*(1.17-.6*R),G=c?1:1-.23*(1-Math.abs(U))*D,W=O*G;if(this.pos.push(Y,I,N),this.col.push(W,W*.977,W*.94),this.uv.push(P,j),this.back.push(t==="flag"||t==="ribbon"?P:A,j),S&&C.push({px:Y,py:I,pz:N,alpha:q,u:k,v:R,belly:L,ripple:B,span:D,fall:F}),_>0&&T>0){const H=u+_*(a+1)+T;this.idx.push(H-a-2,H-1,H-a-1,H-1,H,H-a-1)}}}S&&this.panels.push({base:u,folds:C,nx:g,nz:v,dx:d,dz:p,fly:l,phase:z,motion:h})}bake(){const t=this.geometry=ut(this.pos,this.idx,this.col,this.uv);t.setAttribute("reverseInk",new Mt(this.back,2)),t.attributes.normal.setUsage(Ft),t.attributes.position.setUsage(Ft),t.boundingSphere.radius+=1;const o=new ot(t,this.material);return o.name="Course flags and timing banners",o.castShadow=o.receiveShadow=o.userData.obstacle=!0,o.layers.enable(pt),this.w.put(o,324,!0),this.update(0),this.pos=this.idx=this.uv=this.back=this.col=null,o}update(t){if(this.last===t)return;this.last=t;const o=this.geometry.attributes.position,s=this.w.climate.wind,n=t*(1.7+.61*s),i=Math.sin(.73*t+this.seed)*.24+.17*Math.sin(1.71*t);for(const{base:a,folds:r,nx:f,nz:l,dx:h,dz:c,fly:u,phase:d,motion:p}of this.panels){let m=a;for(const{px:g,py:v,pz:x,alpha:w,u:y,v:b,belly:z,span:M,fall:S}of r){const C=Math.sin(w+y*2.4-n),_=Math.sin(11.13*y-n*2+d+b*.78),k=Math.sin(21*y+d-3.54*n+b*1.91),P=u?y:M,A=u?.96:.44+.36*z+.2*(1-b),D=p*P*A,F=D*((.56+i)*C+.32*_+.106*k+(u?.5:.23)),T=D*(.41*C+.21*_+.087*k),R=u?(1.07-.43*i+.37*_)*.084*S:0;o.setXYZ(m++,g+f*F-h*R,v+T,x+l*F-c*R)}}o.needsUpdate=!0,this.geometry.computeVertexNormals()}}function F1(e){const t=new yt({map:e.texture("/ground/straw.webp"),roughness:.96,normalMap:e.texture("/ground/straw_nor.webp",!0),vertexColors:!0,side:nt});return t.normalScale.setScalar(.91),t.onBeforeCompile=o=>ft(o,e,1.3),t}function L1(e,t,o){const s=[],n=[],i=[],a=[],r={},f={p:[],indices:[],col:[]},l=new Fr(.58,.404,1.04,2,.079),{position:h,uv:c,normal:u}=l.attributes,d=et(9941+Math.round(o));function p(g,v,x=1,w=0){const y=X(g,v);y.y=e.ground(y.x,y.z)-.038;const b={...g,heading:g.heading+w,bank:0},z=s.length,M=f.p.length,S=e.course?.box(y,.58,1.04,x*.398,b.heading,"bale",22*x,113*x);e.details.active=S;const C=(_,k,P)=>X(b,_,k,P);for(let _=0;_<x;_++){const k=s.length/3,P=w+(d()-.5)*.084,A=y.x+(d()-.5)*.037,D=y.z+(d()-.5)*.037,F=y.y+.202+_*.394,T=d(),R=d(),j=.81+.32*d(),L=(d()-.5)*.048;Object.assign(b,{heading:g.heading+P,x:A,y:F,z:D});const q=U=>Math.max(0,1-Math.abs(Math.abs(U)-.284)/.073);for(let U=0;U<h.count;U++){const B=h.getX(U),V=h.getY(U),Y=h.getZ(U),I=E((B+T)*13+Y*4.77,(Y+R)*6+V*12)-.5,N=q(Y),O=1+I*.12-.061*N,G=C(B*O,V*O+L*B,-Y),W=j*(.96+.21*I+.21*V-.13*N)*(_===0?.81+.91*V:1)*(_<x-1?.89-.4*V:1);s.push(G.x,G.y,G.z);const H=Math.abs(u.getZ(U))>.56;i.push(T+c.getX(U)*(H?.76:1.04),R+.46*c.getY(U)),a.push(W*1.03,W,W*.82),n.push(k+U)}for(const U of[-.284,.284]){const B=j>.91?9663044:5917489;for(const V of[-1,1])e.details.beam(C(V*.279,-.143,U),C(V*.279,.143,U),.012,.013,B),e.details.beam(C(V*.279,.144,U),C(V*.228,.195,U),.013,.014,B),e.details.beam(C(V*.279,-.144,U),C(V*.228,-.195,U),.013,.014,B);e.details.beam(C(-.23,.196,U),C(.23,.196,U),.012,.013,B)}for(let U=0;U<123;U++){const B=d()>.5?1:-1,V=d()<.61,Y=V?(d()-.5)*.53:B*.254,I=(d()-.5)*.357,N=V?B*.49:(d()-.5)*.93,O=.054+d()**2*.136,G=C(Y,I,N),W=C(Y+.12*(d()-.5),I+.116*(d()-.57),N+B*O),H=f.p.length/3,J=(.48+1.02*d())*j,st=Q(12817746,J);f.p.push(...G,G.x+.004,G.y+.005,G.z,...W),f.col.push(...st,...st,...st.multiplyScalar(1.11)),f.indices.push(H,H+1,H+2)}}Ve(r,S,z,s.length),Ve(f,S,M,f.p.length),e.details.active=null}function m(){l.dispose();const g=new ot(ut(s,n,a,i),t);Ne(g,r),g.name="Bound straw",g.castShadow=g.receiveShadow=!0,g.layers.enable(pt),e.put(g,168);const v=new ot(ut(f.p,f.indices,f.col),new xt({vertexColors:!0,side:nt}));Ne(v,f),v.receiveShadow=!0,e.put(v,33)}return{stack:p,finish:m}}const R1=(e,t)=>e.edge?Math.max(e.edge(t,-1),e.edge(t,1)):e.width*.5;function U1(e,t,o){const s=R1(e.track,t),n=[],i=[],a=[],r=o?24:1,f=o?2:1,l=s*2/r,h=o?3:84,c=o?l:.134;for(let p=0;p<r;p++)for(let m=0;m<f;m++){const g=(p+m)%2;for(let v=0;v<=h;v++){const x=(p+v/h)*l-s,w=n.length/3;for(let y=0;y<2;y++){const b=t+c*(m+y-f*.5),z=e.andes?Lr(x):Eo(x,b,s,e.gravel),M=X(e.track.sample(b),x,z+.005);n.push(M.x,M.y,M.z);const S=.54+.35*E(x*8,b*16);i.push(...Q(g?1644820:15328979,S))}v&&a.push(w-2,w,w-1,w-1,w,w+1)}}const u=new xt({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});u.onBeforeCompile=p=>ft(p,e,1.3);const d=new ot(ut(n,a,i),u);d.name=o?"Finish line":"Starting line",d.receiveShadow=!0,e.put(d,146)}function q1(e){const{track:t,details:o}=e,s=T1(e),n=F1(e),i=[],a=(f,l,h=0)=>{const c=X(t.sample(f),l);return c.y=e.ground(c.x,c.z)+h,c},r=(f,l,h=.012)=>e.cables?.run([f,l],h);for(const f of[!1,!0]){let z=function(M,S,C,_=.735,k=1.35){const P=S*((t.edge?.(M,S)??u(S))+1.398);if(d(M,P))return;const A=t.sample(M),D=a(M,P,k),F=new K(Math.cos(A.heading),0,Math.sin(A.heading)),T=new K(Math.sin(A.heading),0,-Math.cos(A.heading));o.beam(a(M,P,-.13),D,.061,.071,5982262);const R=D.clone().addScaledVector(ao,-_*.5).addScaledVector(T,-.047);o.box(R,_+.036,_+.036,.031,A.heading,4537904);const j=R.clone().addScaledVector(ao,-_*.5).addScaledVector(T,-.02);m.put(C,j.clone().addScaledVector(F,-_*.5),j.clone().addScaledVector(F,_*.5),_,{cols:1,rows:1,plain:!0})};const l=f?t.length:9,h=t.sample(l),c=[-1,1].map(M=>t.edge?.(l,M)??t.width*.5),u=M=>c[M<0?0:1],d=(M,S)=>{const C=X(t.sample(M),S);return!!e.survey?.traffic?.(C.x,C.z)},p=M=>d(l,M*(u(M)+1.236))||d(l,M*(u(M)+.7))?.48:1.236,m=new j1(e,s,l*.015),g=L1(e,n,l);i.push({cloth:m,s:l});const v=(M,S,C=0)=>X(h,M,S,C),x=M=>u(M)+p(M),w=M=>x(M)-.15,y=4.64,b=1.04;m.put(f?"finish":"start",v(-w(-1),y-b),v(w(1),y-b),b,{cols:91,rows:10,sag:.248,luff:.051,motion:.126});for(const M of[-1,1]){const S=w(M),C=u(M),_=p(M)<1,k=M*x(M),P=M*.035,A=(L,q=0)=>v(k+L*P*.3,L,q);e.course?.post(A(0),.085,4.87,"timber");for(let L=0;L<18;L++){const U=L*.29-.25,B=L<8?L%2?11021601:15261385:L%2?9667185:10194038,V=.153-.0026*L;o.beam(A(U),A(U+.29+.002),V,V,B)}for(const L of[y-b,y]){const q=v(M*S,L);o.box(A(L),.173,.084,.173,h.heading,4471604);for(const U of[-.034,.034])r(A(L,U),q,.021);o.box(A(L-.15),.145,.037,.145,h.heading,3684150)}for(const L of[-1,1]){const q=l+L*2.35,U=k+M*(e.alpine&&M<0?.94:1.524);if(d(q,U))continue;const B=a(q,U,.24);o.beam(a(q,U,-.18),B,.054,.054,8545347),r(A(y-.15,L*.04),B,.015)}const D=e.forest?1.19:1.42,F=e.alpine?1:-1,T=A(y+.19),R=T.clone().add(X({...h,x:0,y:0,z:0,slope:0},F*D*.901,0,.4*D)),j=A(5.96);o.beam(A(4.77),j,.053,.055,10591112),o.box(j,.078,.091,.077,h.heading,13414252),m.put("flag",T,R,D*.635,{fly:!0,cols:26,rows:9,luff:.132,motion:e.alpine?.34:.27,sag:e.forest?.28:.145}),_||(g.stack(t.sample(l-.67),k,2),g.stack(t.sample(l+.57),k,2,M*.037),g.stack(t.sample(l-1.79),k+M*.07,1,M*.064));for(const L of[-1,1]){const q=L<0,U=f?q?-14.2:3.1:q?-22.1:3.3,B=f?q?3:6:q?6:3,V=3.46,Y=M*(C+(e.alpine&&M<0?1.93:2.26));let I;for(let N=0;N<=B;N++){const O=l+U+N*V,G=t.edge?.(O,M)??C,W=Y+M*(G-C+.139*Math.sin(N*1.67)+.119*E(O,M));if(t.edge&&(_||d(O,W)||d(O,W+M*.5))){I=null;continue}const H=1.021+.102*E(O,1),J=a(O,W,H);o.beam(a(O,W,-.18),J,.067,.067,8676426);const st=a(O,W,.953);if(o.box(st,.077,.064,.071,h.heading,14929323),I){const Z=M>0,lt=Z?st:I,ct=Z?I:st;if(q?f?N===1:N===2||N===4:N===1||N===3){const ht=N===1||N===4?"dacia":"route";m.put(ht,lt.clone().addScaledVector(ao,-.747),ct.clone().addScaledVector(ao,-.747),.77,{cols:27,rows:5,sag:.065,luff:.024,motion:.046})}else m.put("ribbon",lt,ct,.069,{cols:17,rows:1,sag:.116,luff:.014,motion:.039})}I=st}}}if(f)for(const M of[-1,1])z(l-101,M,"warning",.796,1.51),z(l-3.72,M,"stop");else{z(2.42,1,"go",.68,1.25);const M=u(-1),S=a(l-2.85,-M-1.95,.79),C=a(l-2.85,-M-.55,.79);if(S.y=C.y=(S.y+C.y)*.5,!d(l-2.85,-M-1.2)){for(const _ of[S,C])o.beam(_.clone().addScaledVector(ao,-1.03),_.clone().addScaledVector(ao,.59),.052,.052,7428157);m.put("club",S,C,.57,{cols:12,rows:3,sag:.016,luff:.014,motion:.024})}}m.bake(),g.finish(),U1(e,f?l:2.21,f)}e.waveFlags=(f,l)=>{for(const h of i){const c=Math.abs(h.s-f);c>170||h.cloth.update(c<48?l:Math.floor(l*15)/15)}}}const ao=new K(0,1,0),B1=new K(0,1,0),N1=new K,zn=new Me,V1=new Me,No=new K,kn=new K,Vo=new K,ho=new K;function ga(e,t,o,s){const n=t.seam+o*t.span,i=e.track.sample(n),a=t.side*(e.track.width*.5+1.24),r=X(i,a,.66);No.set(Math.sin(i.heading),0,-Math.cos(i.heading));const f=kn.set(Math.cos(i.heading),0,Math.sin(i.heading)).multiplyScalar(t.side),l=r.clone().addScaledVector(f,t.span*.83),h=it(r.y-e.ground(l.x,l.z)-.23,.42,t.span*.92),c=Math.max(0,s-t.at),u=(o>0?1.38:1.55)*(1-Math.exp(-7.3*c)*Math.cos(5.3*c)),d=(Math.asin(h/t.span)+.028)*$(.03,.93,c)+Math.sin(17*c)*.19*Math.exp(-3.2*c),p=new Me().setFromAxisAngle(B1,t.side*o*u),m=new Me().setFromAxisAngle(No,t.side*d);return{base:r,rotation:p.premultiply(m),age:c}}function I1(e,t,o){const{s,t:n,hand:i}=e;let a=0,r,f=1/0;for(const l of t){const{hit:h}=l;if(!(o<h.at))if(h.open){const c=Math.abs(s-h.seam);c<f&&c<h.span-1e-5&&(f=c,r=l)}else{const c=o-h.at;a=Math.max(a,Rr(h,s)*(1-Math.exp(-14*c)*Math.cos(23*c)))}}if(!r&&!a)return!1;if(ho.set(0,0,0),Vo.copy(e.centre),No.set(Math.sin(n.heading),0,-Math.cos(n.heading)),kn.set(Math.cos(n.heading),0,Math.sin(n.heading)),r){const l=r.hit,h=f<1e-5?i:Math.sign(s-l.seam),{base:c,rotation:u,age:d}=h>0?r.a:r.b;ho.copy(Vo).sub(c).applyQuaternion(u).add(c).sub(Vo);const p=(1-f/l.span)**2*$(0,.41,d),m=l.side*p*(.65+.54*h);zn.copy(u).multiply(V1.setFromAxisAngle(No,m)),ho.y+=p*(.13*h-.068)}else{const l=t[0].hit.side;ho.addScaledVector(kn,a*l),ho.y=-a*a*.55,zn.setFromAxisAngle(No,l*a*1.04)}return!0}function va(e,t,o){for(const s of e.parts){if(!s)continue;const n=s.g.attributes.position;s.original??=n.array.slice(),n.array.set(s.original)}if(t.length){for(const s of e.rows)if(I1(s,t,o))for(let n=0;n<e.parts.length;n++){const i=e.parts[n];if(!i)continue;const a=i.g.attributes.position.array;for(let r=s.first[n];r<s.last[n];r+=3)N1.fromArray(i.original,r).sub(Vo).applyQuaternion(zn).add(Vo).add(ho).toArray(a,r)}}for(const s of e.parts)s&&(s.g.attributes.position.needsUpdate=!0,s.g.computeVertexNormals(),s.g.computeBoundingSphere(),t.length||(s.original=null))}function E1(e,t){let o=null,s=-1/0,n=-1/0,i=[];return(a=[],r=0)=>{if(!(o===a&&(r===s||r>=n&&s>=n))){if(o!==a||r<s){o=a,n=-1/0;const f=new Set(i);i=[];for(const l of t){const h=a.filter(c=>c.side===l.side&&c.start===l.start&&c.station+3*c.step>=l.from&&c.station-3*c.step<=l.to);if(h.length){f.delete(l),l.hits=h,i.push(l);for(const c of h)n=Math.max(n,c.at+1.42)}}for(const l of f)va(l,[],r),l.hits=null}s=r;for(const f of i){const l=f.hits.map(h=>h.open?{hit:h,a:ga(e,h,1,r),b:ga(e,h,-1,r)}:{hit:h});va(f,l,r)}}}}const W1=[[88,-151,.59],[80,-155,.72],[75,-153,.86],[12,-127,.96],[4,-123,1],[0,-114,.97],[0,-83,.87],[3,-75,.78],[9,-70,.83],[57,-29,.61],[68,-18,.47],[70,-12,.34],[70,12,.44],[68,18,.59],[57,29,.7],[9,70,.93],[3,75,.94],[0,83,1],[0,114,1],[4,123,1],[12,127,1],[75,153,.98],[80,155,1],[88,151,.9]];function O1(e){const t=new yt({map:e.texture("/ground/rusty_metal_04_diff.webp"),roughness:.59,metalness:.61,envMapIntensity:.97,vertexColors:!0,side:nt});return t.onBeforeCompile=o=>{ft(o,e,1.35),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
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
      `)},t}function Xs(){return{p:[],uv:[],col:[],idx:[]}}function Ks(e,t,o,s,n,i){if(!t.p.length)return;const a=new ot(ut(t.p,t.idx,t.col,t.uv),o);return a.name=n,a.castShadow=i,a.receiveShadow=!0,i&&a.layers.enable(pt),e.put(a,s,!1,139),{g:a.geometry}}function xa(e,t,o,s,n,i,a){const r=e.p.length/3,f=(l,h,c,u)=>{const d=X(t,o+s*l,h+n,c+i);e.p.push(...d),e.uv.push(c+i,h+n),e.col.push(u,.37,0)};f(-.015,0,0,1.33);for(let l=0;l<6;l++)f(-.001,Math.sin(l*rt/6)*a,Math.cos(l*rt/6)*a,.78);for(let l=0;l<6;l++)e.idx.push(r,r+1+l,r+1+(l+1)%6)}function G1(e,t,o,s,n,i){const a=t.p.length/3;e.box(X(o,s+i*.018,n-.066),.064,.157,.031,o.heading,3619381),e.box(X(o,s,n),.116,.162,.036,o.heading,3158581);for(const[r,f]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.p.push(...X(o,s+r*.041,n+f*.059,-.023)),t.uv.push(.53+.036*r,.41+.057*f),t.col.push(1,0,i>0?.48:1);t.idx.push(a,a+1,a+2,a,a+2,a+3)}function Y1(e,t,o,s,n,i,a){const{track:r}=e,{count:f,step:l}=qr(t,o),h=s*(r.width*.5+1.24),c=u=>{const d=t+u*l,p=r.sample(d),m=1-$(0,5.47,Math.min(o-d,d-t)),g=.668+.053*(E(d*.27,s)-.5)-.763*m,v=h+s*(m*.116+.034*E(d*.461,s));return{s:d,t:p,edge:v,h:g}};for(let u=0;u<f;u+=32){const d=Xs(),p=Xs(),m=Xs(),g=[],v=new Us(e);v.bucket=()=>m,m.pos=m.p,m.uv=null;const x=()=>[d.p.length,p.p.length,m.p.length],w=Math.min(f,u+32);let y=-1;for(let z=u;z<w;z++)for(let M=0;M<=2;M++){const S=z*2+M,{s:C,t:_,edge:k,h:P}=c(S/2),A={s:C,t:_,centre:X(_,k,P),hand:M===2?-1:1,first:x()};g.push(A);const D=E(C*.067,s)*.82+.18*E(C*.783,s),F=d.p.length/3;for(const[U,[B,V,Y]]of W1.entries()){const I=X(_,k+s*B*.001,P+V*.001);if(d.p.push(...I),d.uv.push(C*.54,V*62e-5+.467+s*.178),d.col.push(Y,D,0),U&&M){const N=F+U,O=y+U;d.idx.push(N-1,N,O-1,O-1,N,O)}}if(y=F,A.last=x(),M===1||M===2&&z+1!==f||P<.12)continue;const T=k+s*.233,R=P+.031,j=X(_,T,0),L=Math.min(P-.38,e.ground(j.x,j.z)-j.y-.14),q=(U,B,V,Y,I)=>v.box(X(_,T+s*U,(R+L)*.5,B),V,R-L,Y,_.heading,I);q(0,0,.123,.023,5396309),q(0,-.061,.12,.021,7961462),q(0,.061,.118,.016,6514530),v.box(X(_,k+s*.146,P),.123,.186,.157,_.heading,5593171),v.box(X(_,k+s*.06,P),.017,.055,.132,_.heading,9145219),xa(p,_,k+s*.051,s,P,0,.025);for(const U of[-1,1])for(const B of[-1,1])xa(p,_,k,s,P+U*.097,B*.067,.022);S%8===4&&P>.54&&G1(v,d,_,k+s*.058,P+.219,s),A.last=x()}const b=[Ks(e,d,n,e.range,"Zinc barrier",!0),Ks(e,p,n,47,"Splice bolts",!1),Ks(e,m,i,e.range,"Guardrail posts",!0)];a.push({start:t,side:s,from:t+u*l,to:t+w*l,rows:g,parts:b})}}function $1(e){const t=Ur(e.track);if(e.alpine&&t.push([-146,-28,-1],[e.track.length+34,e.track.length+153,-1]),e.forest&&t.push([-124,-31,-1],[e.track.length+45,e.track.length+111,1]),!t.length)return;const o=O1(e),s=new xt({vertexColors:!0,side:nt});s.onBeforeCompile=i=>ft(i,e,.64);const n=[];for(const i of t)Y1(e,...i,o,s,n);e.moveRails=E1(e,n)}const Ao="#ca291c",ba="#164e88",Tt="#f5f2e3",es="#141c22",Ui=[14,15,2];function H1(e){function t(o,s,n,i,a,r=es){o.font="900 "+a+"px Arial, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillStyle=r,o.fillText(s,n,i,460)}return Ce(2048,1024,o=>{function s(n,i,a){o.save(),o.translate(n%4*512,Math.floor(n/4)*256),o.fillStyle=i,o.fillRect(0,0,512,256),a(o),o.restore()}for(let n=0;n<2;n++){const{andes:i}=e;s(n,i?"#f0b80e":Tt,a=>{a.fillStyle=i?es:Ao,n&&a.transform(-1,0,0,1,512,0),a.beginPath(),a.moveTo(64,0),a.lineTo(260,0),a.lineTo(454,128),a.lineTo(260,256),a.lineTo(64,256),a.lineTo(260,128),a.fill(),a.lineWidth=7,a.strokeStyle="#36372e",a.strokeRect(4,4,504,248)}),s(4+n,i?"#0d6a43":Tt,a=>{a.strokeStyle=i?Tt:es,a.lineWidth=10,a.strokeRect(9,9,494,238);const r=e.id==="bicaz"?["Lacu Roșu","Bicaz-Chei"]:e.id==="dobrogea"?["Tulcea","Agighiol"]:i?e.signs:["Mărișel","Măguri"];t(a,r[n],256,140,Math.min(100,840/r[n].length),i?Tt:es)}),s(6+n,ba,a=>{a.strokeStyle=Tt,a.lineWidth=8,a.strokeRect(10,10,492,236),t(a,n?"Păltiniș":"Bâlea Lac",255,137,94,Tt)})}s(8,"transparent",n=>{n.scale(2,1),n.lineJoin="round",n.fillStyle=Tt,n.strokeStyle=Ao,n.lineWidth=20,n.beginPath(),n.moveTo(128,18),n.lineTo(239,227),n.lineTo(17,227),n.closePath(),n.fill(),n.stroke(),t(n,"!",128,157,137)}),s(9,"transparent",n=>{n.scale(2,1),n.fillStyle=Tt,n.strokeStyle=Ao,n.lineWidth=22,n.beginPath(),n.arc(128,128,114,0,Math.PI*2),n.fill(),n.stroke(),t(n,"40",128,139,125)}),e.id==="bicaz"&&s(10,ba,n=>{n.strokeStyle=Tt,n.lineWidth=7,n.strokeRect(10,10,492,236),t(n,"Tunel",256,47,51,Tt),t(n,"Lacu Roșu",256,101,46,Tt),t(n,"Cheile Bicazului",256,151,47,Tt),t(n,"Lungime "+(e.gallery[1]-e.gallery[0])+" m",256,209,43,Tt)});for(const[n,i]of Ui.entries())s(i,Tt,a=>{a.fillStyle=Ao,a.fillRect(0,0,512,78),a.save(),a.scale(2.4,1),t(a,"7C",107,44,68,Tt),t(a,1800+n*50,107,147,83),t(a,"m",107,220,53),a.restore()});for(let n=0;n<2;n++)s(12+n,Tt,i=>{i.fillStyle=Ao,i.fillRect(0,0,512,75),i.save(),i.scale(2,1),t(i,"SECTOR",128,43,50,Tt),t(i,String(n+1),128,173,170),i.restore()})},!1)}function X1(e){e.sightLines=[];const t=[],o=[],s=[],n={};let i;function a(f,l,h,c,u,d,p=!0,m=0){const g=X(f,l,h,m),v=d===8||d===9;if(p){e.sightLines.push({x:g.x,z:g.z,heading:f.heading,width:c});const b=X(f,l,h,m+.096),z=e.ground(b.x,b.z);(!i||Math.hypot(i.x-b.x,i.z-b.z)>.02)&&(i=e.course?.post({x:b.x,z:b.z,y:z},.05,g.y-z+u*.5,"sign",19+c*u*5,732)),i&&(i.faceWidth=Math.max(i.faceWidth||0,c),i.h=Math.max(i.h,g.y-z+u*.5)),e.details.active=i,e.details.box([b.x,(g.y+z)*.5-.12,b.z],.065,g.y-z+.35,.065,f.heading,9803922),v||e.details.box(X(f,l,h,m+.036),c,u,.058,f.heading,7567220);for(const M of v?[]:[-1,1])e.details.box(X(f,l,h+u*.36*M,m+.074),c*.87,.034,.022,f.heading,10066840),e.details.box(X(f,l,h+u*.36*M,m-.004),.015,.015,.013,f.heading,10067097)}const x=d%4,w=3-Math.floor(d/4),y=t.length/3;for(const[b,z]of[[0,0],[1,0],[1,1],[0,1]]){const M=(b-.5)*c;t.push(g.x+M*Math.cos(f.heading),g.y+(z-.5)*u,g.z+M*Math.sin(f.heading)),s.push((x+.009+.982*b)*.25,(w+.016+.968*z)*.25)}o.push(y,y+1,y+2,y,y+2,y+3),Ve(n,e.details.active,y*3,t.length),e.details.active=null}function r(){const f=globalThis.document?.createElement?H1(e.track):null,l=new xt({map:f,side:nt,alphaTest:.49});l.onBeforeCompile=c=>ft(c,e,1.9);const h=new ot(ut(t,o,null,s),l);Ne(h,n),h.userData.obstacle=!0,h.castShadow=!1,h.receiveShadow=!0,h.layers.enable(Go),e.group.add(h)}return{put:a,finish:r}}function K1(e){const{track:t,forest:o,alpine:s,details:n}=e,i=t.width/2,a=X1(e);q1(e);for(let r=0;r<t.splits.length;r++){const f=t.sample(t.splits[r]);a.put(f,(t.edge?.(f.s,1)??i)+1.04,1.44,.65,.82,12+r)}if(e.andes)return a.finish();if($1(e),s){if(a.put(t.sample(48),i+1.5,2.04,2.3,.77,6),t.gallery){const r=t.sample(t.gallery[0]-38);a.put(r,i+1.31,1.52,.88,.88,9),a.put(r,i+1.31,2.5,1.03,1.03,8)}for(let r=81;r<t.length;r+=47){if(t.falls&&Math.abs(r-t.falls)<11||t.gallery&&r>t.gallery[0]-1&&r<t.gallery[1]+1)continue;const f=t.sample(r),l=-Wo(r)*(i+.99);n.active=e.course?.post(X(f,l),.046,1.89,"post",6,151),n.box(X(f,l,.84),.067,2,.067,f.heading,12893609),n.box(X(f,l,1.68),.07,.42,.07,f.heading,11741208),n.active=null}for(const[r,f]of Ui.entries()){const l=1800+50*r,h=t.points.find(u=>u.y+t.startAltitude>l);if(!h)continue;const c=i+.93;n.active=e.course?.box(X(h,c),.475,.34,.935,h.heading,"stone",140,5e3),n.box(X(h,c,.35),.47,1.12,.33,h.heading,14605256),n.box(X(h,c,.84),.475,.19,.34,h.heading,11415584),a.put(h,c,.55,.457,.76,f,!1,-.181)}}else e.steppe?(a.put(t.sample(48),i+1.77,1.81,2.34,.81,4),a.put(t.sample(2647),i+1.68,1.81,2.47,.85,5)):e.gorge?(a.put(t.sample(54),i+1.67,1.91,2.6,.89,4),a.put(t.sample(278),i+1.53,1.87,2.03,1.32,10),a.put(t.sample(300),i+1.05,1.65,.85,.85,9),a.put(t.sample(2976),i+1.67,1.91,2.6,.89,5)):o?a.put(t.sample(53),i+1.5,1.71,2.3,.77,7):(a.put(t.sample(66),i+1.67,1.91,2.6,.89,4),a.put(t.sample(1680),i+1.67,1.91,2.6,.89,5));for(let r=34-4*(o?34:22);r<t.length+116;r+=o?34:22){if(e.gorge&&(r>235&&r<334||r>1170&&r<2881)||r<34&&r>-31||r>t.length-12&&r<t.length+29||t.falls&&Math.abs(r-t.falls)<13||t.gallery&&r>t.gallery[0]-1&&r<t.gallery[1]+1||t.bridge&&r>t.bridge[0]-6&&r<t.bridge[1]+6)continue;const f=t.sample(r);for(const l of s?[-Wo(r)]:[-1,1]){const h=(i+(o?1.07:.89))*l;if(e.hamlet){const c=X(f,h);if(e.hamlet.clear(c.x,c.z,1.19))continue}n.active=e.course?.post(X(f,h),.077,.864,"post",9,241),n.box(X(f,h,.342),.135,1.05,.094,f.heading,15066327),n.box(X(f,h,.642),.141,.272,.098,f.heading,2435368),n.box(X(f,h,.64,-.054),.08,.099,.022,f.heading,l===1?12920342:14934223),n.active=null}}for(const r of t.notes){if(r.severity>4&&!r.hairpin)continue;const f=r.dir==="left"?1:-1,l=r.hairpin?6:r.severity<3?4:2;for(let h=0;h<l;h++){const c=t.sample(r.s+r.len*(.19+.57*h/(l-1))),u=f*(i+(s?1.35:1.55));a.put(c,u,1.43,.68,.78,f===1?1:0)}r.hairpin&&a.put(t.sample(r.s-32),i+1.13,1.37,.74,.72,8)}a.finish()}const to={a:["pasto","bosque","tierra","anden","i_qanden","asfalto_lat","patio","ladrillo_hueco","asfalto_uni","asfalto_dual","asfalto_doble","baranda","piedra","concreto_muro","ladrillo","mural2","muro_graf","seto","cierre","i_qlanz","f_balcon","f_cinta","f_pilares","f_ventana","i_colegio","i_egmuro","i_mampos","i_qmuro","i_qpiedra","mural1","amarillo_negro","i_egfrente","i_extpiedra","i_plaza","i_sierras","i_taqfrente"],b:["concreto","paleta","f_beige","f_blanco","f_casa_azul0","f_casa_azul1","f_casa_blanca0","f_casa_blanca1","f_casa_ladr0","f_casa_ladr1","f_casa_ocre0","f_casa_ocre1","f_casa_rosa0","f_casa_rosa1","f_casa_verde0","f_casa_verde1","f_colonial0","f_colonial1","f_gris","f_pb_comercio","f_pb_torre","f_pb_vidrio","f_vidrio","i_cal","i_ext","i_fenicia","i_taq","i_torre60","panete","i_qaren","poste_azul","i_qamar","i_qblanco","i_qlad","i_qlav","i_rcafe","i_rocre","i_rcarro","ciu_atrio","ciu_bacata","ciu_balcon","ciu_blanco","ciu_borde","ciu_casa","ciu_colpatria","ciu_concr","ciu_davi","ciu_gris","ciu_ladr","ciu_naranja","ciu_nucleo","ciu_techo","ciu_vidrio","teja","i_crema","i_cupula","eternit","terraza","i_egala","i_egmural","i_egpiedra","i_egportal","i_egtorre","i_extcrema","i_extvano","i_iglado","i_lama","i_sierral","i_taqtorre","i_verde","corteza","i_qcinta","i_qgran","i_qmadera","i_qvent","i_rbeige","lampara","semaforo","semaforo_v"],c:["i_baranda5","i_cerca","malla","panel_blanco","reja_negra","reja","yuca","reja_amarilla","concertina","i_hiedra","i_qenred","senal_dorso","ciu_aviso","i_balaustre","i_extletra","i_lama_a","i_qgraf","i_qlet","i_qsen58"],l:["luz_f_balcon","luz_f_beige","luz_f_blanco","luz_f_casa_azul0","luz_f_casa_azul1","luz_f_casa_blanca0","luz_f_casa_blanca1","luz_f_casa_ladr0","luz_f_casa_ladr1","luz_f_casa_ocre0","luz_f_casa_ocre1","luz_f_casa_rosa0","luz_f_casa_rosa1","luz_f_casa_verde0","luz_f_casa_verde1","luz_f_cinta","luz_f_colonial0","luz_f_colonial1","luz_f_gris","luz_f_pilares","luz_f_ventana","luz_f_vidrio","luz_i_colegio","luz_i_ext","luz_i_fenicia","luz_ciu_atrio","luz_ciu_bacata","luz_ciu_balcon","luz_ciu_blanco","luz_ciu_casa","luz_ciu_colpatria","luz_ciu_davi","luz_ciu_gris","luz_ciu_ladr","luz_ciu_nucleo","luz_ciu_vidrio","luz_fondo0","luz_fondo1","luz_fondo2","luz_fondo3","luz_fondo4","luz_fondo5","luz_fondo6","luz_i_egtorre","luz_i_extvano","luz_i_iglado","luz_i_sierras","luz_i_taqfrente","luz_i_taqtorre","luz_i_qcinta","luz_i_qvent"]},Z1=[-4,-3,-2,-1,0,1,2,3,4,5],Q1=[[7082,-36822,26907],[7193,-36667,26918],[6962,-36510,26929],[7054,-36357,26897],[5007,-32653,27160],[3531,-32647,27246],[6319,-32628,26824],[4648,-32545,27178],[6117,-32366,26824],[3500,-32348,27261],[5852,-32166,26827],[5547,-32040,26829],[3608,-32028,27277],[5215,-31972,26829],[4881,-31883,26828],[3707,-31702,27286],[4620,-31642,26828],[3834,-31389,27286],[4672,-31300,26827],[3887,-31044,27277],[4723,-30962,26828],[2125,-30777,27107],[3732,-30730,27254],[2404,-30692,27116],[1830,-30620,27109],[4657,-30616,26830],[3508,-30474,27225],[2645,-30458,27140],[1548,-30432,27129],[4448,-30340,26833],[1274,-30235,27142],[3257,-30234,27195],[2906,-30226,27167],[4223,-30083,26837],[1033,-3e4,27146],[3954,-29866,26841],[-111,-29793,27168],[818,-29740,27155],[193,-29696,27167],[3673,-29681,26842],[-391,-29662,27172],[515,-29562,27164],[3455,-29432,26843],[-591,-29391,27176],[-869,-29182,27171],[3212,-29158,26845],[-1211,-29150,27147],[-1548,-29148,27115],[2877,-29079,26845],[-1858,-29036,27078],[2547,-28996,26846],[-2156,-28879,27037],[2236,-28844,26849],[1563,-28827,26864],[1904,-28756,26855],[1237,-28742,26873],[-2408,-28671,26995],[926,-28605,26882],[-645,-28428,26929],[-296,-28425,26920],[665,-28393,26892],[-2558,-28383,26956],[36,-28345,26911],[-972,-28322,26938],[363,-28294,26901],[-1291,-28205,26944],[-1606,-28064,26938],[-2573,-28058,26928],[-2406,-27803,26902],[-2123,-27622,26876],[-1829,-27443,26856],[-1492,-27374,26843],[-1182,-27233,26835],[-872,-27092,26830],[-561,-26954,26824],[29,-26491,26816],[-420,-26369,26865],[-305,-26080,26902],[-161,-25765,26937],[100,-25534,26966],[286,-25249,26995],[460,-24951,27025],[577,-24629,27051],[699,-24321,27075],[938,-24091,27104],[1187,-23856,27134],[1429,-23629,27164],[1745,-23541,27197],[2068,-23416,27226],[2254,-23124,27259],[2321,-22786,27278],[2249,-22451,27281],[2274,-22132,27278],[2449,-21847,27272],[2547,-21512,27265],[2399,-21203,27259],[2366,-20873,27256],[2119,-20625,27247],[1892,-20412,27241],[1866,-20084,27235],[1862,-19744,27229],[1878,-19409,27223],[1961,-19084,27216],[2076,-18763,27210],[1999,-18423,27204],[1786,-18157,27196],[1702,-17859,27191],[1791,-17533,27187],[1761,-17187,27180],[1633,-16869,27173],[1493,-16559,27166],[1369,-16246,27161],[1335,-15920,27156],[1320,-15576,27150],[1444,-15251,27144],[1454,-14900,27138],[1300,-14589,27131],[1145,-14288,27125],[1050,-13974,27118],[1028,-13637,27110],[1011,-13298,27103],[989,-12956,27097],[847,-12633,27090],[545,-12460,27085],[238,-12315,27079],[31,-12086,27075],[-102,-11774,27069],[-215,-11459,27062],[-250,-11126,27056],[-363,-10795,27048],[-585,-10530,27041],[403,-10451,26900],[-702,-10207,27035],[-865,-9908,27031],[-972,-9604,27030],[-864,-9295,27029],[-718,-8986,27019],[-644,-8642,27016],[-757,-8306,27010],[-1e3,-8057,27001],[-1356,-7975,26991],[-1288,-7863,26993],[-1577,-7688,26986],[-1859,-7517,26980],[-1867,-7512,26980],[-2147,-7322,26973],[-2419,-7120,26969],[-2687,-6912,26964],[-2938,-6687,26956],[1440,-6556,26273],[1744,-6550,26249],[-3221,-6478,26955],[1173,-6301,26297],[1742,-6190,26229],[-3344,-6159,26951],[1255,-5868,26318],[-3487,-5859,26957],[1750,-5834,26211],[-3749,-5638,26953],[1012,-5501,26345],[1801,-5478,26187],[-4039,-5459,26948],[580,-5360,26372],[-4260,-5184,26946],[1854,-5121,26159],[366,-5006,26404],[-4343,-4847,26952],[1906,-4764,26138],[195,-4579,26428],[-4412,-4522,26948],[1964,-4408,26129],[-2176,-4306,26595],[-4595,-4267,26944],[-2529,-4263,26608],[123,-4171,26459],[-2101,-4140,26556],[-4892,-4106,26943],[-2453,-4103,26579],[-1774,-4077,26587],[-5232,-4067,26944],[2020,-4051,26125],[-1330,-4041,26562],[-5563,-4022,26941],[-877,-4005,26537],[-2742,-3865,26628],[-1750,-3851,26522],[-5758,-3842,26939],[-491,-3822,26513],[-3010,-3785,26650],[-1328,-3779,26497],[256,-3729,26481],[1530,-3697,26224],[2068,-3691,26112],[-2655,-3675,26619],[-899,-3617,26461],[-5626,-3580,26942],[-124,-3534,26498],[-3204,-3477,26687],[1711,-3452,26195],[-5355,-3392,26942],[1288,-3384,26254],[-544,-3372,26425],[2124,-3337,26140],[-5057,-3233,26936],[-2915,-3167,26721],[-4744,-3111,26926],[-181,-3088,26386],[1485,-3050,26165],[2151,-3013,26144],[1011,-3012,26283],[-4425,-2994,26914],[-4106,-2867,26901],[2154,-2866,26157],[-2587,-2865,26763],[153,-2795,26350],[622,-2788,26314],[1711,-2711,26140],[-3807,-2693,26889],[2147,-2610,26162],[-2727,-2483,26814],[-3176,-2457,26855],[-3609,-2405,26879],[2144,-2248,26180],[-3362,-2164,26873],[2131,-1886,26213],[-3213,-1857,26866],[-3064,-1552,26859],[2007,-1532,26247],[-1042,-1467,26694],[-1370,-1322,26715],[-719,-1299,26660],[844,-1290,26378],[1857,-1246,26274],[1213,-1235,26335],[-2977,-1213,26847],[1570,-1171,26301],[-1646,-1122,26742],[523,-1087,26416],[-542,-1004,26625],[-2739,-958,26829],[-1917,-916,26775],[-2506,-764,26815],[335,-762,26445],[-2200,-757,26801],[-360,-716,26594],[161,-485,26477],[-192,-420,26564],[-97,-82,26534],[139,175,26505],[67,200,26507],[244,491,26482],[516,730,26472],[386,796,26472],[640,1358,26475],[600,1364,26475],[686,1694,26470],[645,1699,26470],[722,2033,26464],[681,2037,26464],[765,2371,26456],[724,2376,26456],[802,2707,26447],[761,2711,26447],[741,3014,26436],[780,3027,26436],[583,3269,26429],[611,3299,26429],[312,3452,26432],[334,3486,26432],[18,3636,26436],[43,3668,26436],[-181,3953,26445],[-142,3966,26445],[-281,4280,26449],[-242,4291,26449],[-390,4594,26452],[-352,4610,26452],[-547,4877,26457],[-513,4901,26457],[-743,5154,26477],[-710,5178,26477],[-844,5274,26485],[-945,5431,26512],[-911,5454,26512],[-1107,6120,26595],[-1148,6122,26595],[-1072,6461,26646],[-1113,6464,26646],[-1049,6798,26663],[-1090,6799,26663],[-1120,7126,26650],[-1079,7131,26650],[-1171,7462,26614],[-1130,7467,26614],[-1511,8427,26513],[-1720,8654,26507],[-1685,8674,26507],[-1848,8989,26497],[-1808,9001,26497],[-2157,11781,26414],[-2244,12115,26375],[-2278,13135,26269],[-2290,13394,26245],[-2250,13401,26245],[-2359,13721,26234],[-2319,13732,26234],[-2444,14050,26233],[-2404,14061,26233],[-2533,14379,26242],[-2493,14389,26242],[-2618,14708,26270],[-2578,14718,26270],[-2702,15037,26286],[-2662,15048,26286],[-2950,16025,26306],[-2910,16036,26306],[-3022,16363,26312],[-2982,16371,26312],[-7410,16654,26549],[-3094,16684,26328],[-7395,16692,26549],[-3056,16698,26328],[-7696,16896,26580],[-7661,16917,26580],[-5943,16934,26513],[-3240,16971,26339],[-3207,16995,26339],[-3452,17219,26351],[-3423,17249,26351],[-3707,17434,26371],[-3681,17466,26371],[-3972,17630,26405],[-4579,17646,26468],[-3951,17665,26405],[-4589,17686,26468],[-4256,17701,26438],[-8226,17718,26680],[-4259,17742,26438],[-8385,17747,26695],[-8203,17752,26680],[-8521,17852,26711],[-8506,17890,26711],[-8840,17973,26739],[-8825,18011,26739],[-9152,18157,26767],[-9124,18188,26767],[-9246,18248,26777],[-9378,18442,26795],[-9341,18460,26795],[-9515,18758,26821],[-9477,18774,26821],[-9658,19052,26843],[-9623,19074,26843],[-9860,19318,26862],[-9827,19343,26862],[-10064,19602,26880],[-10028,19622,26880],[-10182,19939,26897],[-10142,19949,26897],[-10265,20269,26903],[-10226,20279,26903],[-10348,20599,26901],[-10308,20609,26901],[-10429,20929,26896],[-10389,20939,26896],[-10521,21243,26889],[-10484,21259,26889],[-10666,21545,26877],[-10630,21564,26877],[-10826,21851,26866],[-10788,21867,26866],[-10931,22186,26854],[-10891,22196,26854],[-11012,22510,26841],[-10973,22523,26841],[-11138,22812,26831],[-11102,22832,26831],[-11319,23090,26826],[-11286,23114,26826],[-11506,23375,26821],[-11472,23398,26821],[-11698,23656,26814],[-11664,23679,26814],[-11910,24036,26802],[-12001,24283,26786],[-11962,24296,26786],[-12106,24599,26769],[-12068,24616,26769],[-12264,24846,26757],[-12239,24878,26757],[-12533,25044,26747],[-12510,25079,26747],[-12818,25229,26738],[-12795,25263,26738],[-13102,25416,26744],[-13080,25450,26744],[-13386,25602,26739],[-14353,25612,26710],[-13978,25632,26720],[-13364,25636,26739],[-14342,25651,26710],[-13987,25672,26720],[-14668,25887,26705],[-14630,25904,26705],[-14618,26264,26730],[-14655,26282,26730],[-13542,27055,26666],[-13563,27091,26666],[-13302,27275,26639],[-13335,27300,26639],[-13125,27559,26610],[-13160,27580,26610],[-12928,27844,26577],[-12958,27872,26577],[-12691,28087,26540],[-12721,28115,26540],[-12459,28338,26535],[-12488,28367,26535],[-12225,28584,26537],[-12255,28612,26537],[-11990,28829,26535],[-12021,28856,26535],[-11837,29104,26532],[-11878,29110,26532],[-11923,29395,26543],[-11887,29414,26543],[-12126,29601,26539],[-12107,29638,26539],[-12430,29690,26534],[-12422,29731,26534],[-12774,29784,26521],[-12758,29821,26521],[-13069,30005,26486],[-13039,30032,26486],[-13261,30306,26489],[-13225,30325,26489],[-13570,30913,26536],[-13533,30931,26536],[-13724,31216,26565],[-13688,31234,26565],[-13878,31519,26581],[-13841,31538,26581],[-14032,31824,26586],[-13995,31842,26586],[-14185,32126,26587],[-14148,32144,26587],[-14335,32430,26585],[-14299,32449,26585],[-14488,32736,26586],[-14451,32754,26586],[-14639,33040,26588],[-14602,33058,26588],[-14791,33344,26589],[-14754,33362,26589],[-14941,33649,26591],[-14904,33667,26591],[-15090,33955,26589],[-15054,33973,26589],[-15214,34288,26577],[-15174,34297,26577],[-15235,34638,26566],[-15194,34639,26566],[-15391,35629,26518],[-15351,35639,26518],[-15475,35958,26491],[-15436,35969,26491],[-15788,36911,26401],[-15752,36930,26401],[-15945,37213,26382],[-15909,37232,26382],[-16199,37859,26350],[-16159,37867,26350],[-16239,38205,26332],[-16198,38207,26332],[-16216,38889,26274],[-16257,38891,26274],[-16249,39227,26245],[-16208,39227,26245],[-16258,39563,26212],[-16217,39565,26212],[-16267,39903,26179],[-16226,39905,26179],[-16307,40231,26147],[-16266,40239,26147],[-16389,40548,26115],[-16350,40562,26115],[-16502,40869,26082],[-16463,40883,26082],[-16698,41191,26051],[-16566,41255,26030],[-16115,41354,25960],[-16915,41447,26046],[-16616,41501,26018],[-16298,41592,25949],[-16077,41644,25940],[-16491,41877,25945],[-16269,41922,25937],[-17539,42157,26127],[-16659,42173,25946],[-17509,42185,26127],[-16821,42477,25952],[-16603,42512,25947],[-16977,42779,25960],[-16759,42814,25957],[-17119,43045,25969],[-16880,43088,25966],[-18775,43341,26221],[-18740,43361,26221],[-17273,43395,25982],[-17053,43427,25979],[-17412,43705,25992],[-17196,43736,25986],[-17558,44013,25993],[-17341,44044,25990],[-17696,44323,25995],[-17484,44353,25994],[-17839,44632,25992],[-17629,44660,25991],[-17982,44940,25987],[-17774,44968,25987],[-19277,45199,26236],[-19308,45208,26236],[-18126,45249,25982],[-17917,45277,25981],[-19249,45295,26238],[-19280,45303,26238],[-19226,45393,26240],[-19257,45400,26240],[-19304,45414,26342],[-19204,45491,26242],[-19235,45498,26242],[-18273,45556,25979],[-18059,45586,25976],[-19244,45775,26363],[-18409,45824,25977],[-19323,45858,26258],[-19355,45859,26258],[-18203,45895,25975],[-19355,45957,26250],[-19323,45958,26250],[-19359,46057,26241],[-19327,46058,26241],[-19369,46124,26383],[-19362,46157,26233],[-19330,46158,26233],[-18567,46169,25978],[-18350,46203,25976],[-19370,46255,26224],[-19338,46259,26224],[-19388,46351,26216],[-19357,46359,26216],[-19589,46417,26404],[-18710,46478,25977],[-19375,46498,26241],[-18496,46510,25976],[-19338,46514,26241],[-19812,46691,26425],[-18861,46783,25976],[-19515,46802,26214],[-18641,46818,25974],[-19478,46821,26214],[-19968,47021,26452],[-19013,47086,25975],[-19677,47098,26190],[-19642,47118,26190],[-18792,47123,25972],[-20253,47257,26477],[-19165,47391,25973],[-19845,47393,26168],[-19809,47414,26168],[-18946,47428,25971],[-20561,47446,26503],[-20013,47688,26150],[-19317,47695,25972],[-19978,47709,26150],[-19099,47732,25969],[-20182,47983,26127],[-19472,47998,25972],[-20147,48004,26127],[-19254,48035,25969],[-19629,48300,25977],[-20347,48301,26102],[-20307,48312,26102],[-19408,48339,25973],[-19790,48561,25987],[-19563,48642,25979],[-20186,48681,26041],[-20370,48682,26066],[-19714,48947,25984],[-20017,48970,25999],[-20268,49005,26030],[-19839,49178,25986],[-20106,49201,26003],[-20208,49331,26002],[-20740,50744,25988],[-20703,50762,25988]],ya={circunvalar:-.005,"javeriana-candelaria":-.049,"candelaria-javeriana":.043,"calle92-javeriana":-.011,"javeriana-calle92":.04,"norte-sur":-.012,"sur-norte":.042},wa=(e,t)=>e*32768+t,J1=to.a.map(e=>e.startsWith("asfalto")?2:["anden","patio","i_qanden"].includes(e)?1:0),t2=(e,t)=>e.sheet==="a"?J1[t]:1;function e2({meshes:e,route:t},o,s){const n=Ma(e.filter(i=>i.sheet.startsWith("fondo")),256,()=>32,o,s);return Ma(e.filter(i=>i.tier==="ground"),32,(i,a)=>t.distance(i*32+16,a*32+16)<66?64:16,o,n.height)}function Ma(e,t,o,s,n){const i=new Map;function a(c,u){const d=wa(c,u);let p=i.get(d);if(!p){const m=o(c,u);p={n:m,step:t/m,h:new Float32Array((m+1)**2).fill(NaN),kind:new Uint8Array((m+1)**2)},i.set(d,p)}return p}const r=(c,u,d,p)=>{if(Math.abs(d-p)<.7)return d>p;const m=s(c,u).y;return Math.abs(d-m)<Math.abs(p-m)};for(const c of e){const{position:u,index:d,layer:p}=c;for(let m=0;m<d.length;m+=3){const g=d[m]*3,v=d[m+1]*3,x=d[m+2]*3,w=u[g],y=u[g+1],b=u[g+2],z=u[v]-w,M=u[v+1]-y,S=u[v+2]-b,C=u[x]-w,_=u[x+1]-y,k=u[x+2]-b,P=z*k-S*C;if(Math.abs(P)<1e-5||Math.abs(P)<.25*Math.hypot(M*k-S*_,P,z*_-M*C))continue;const A=t2(c,p[d[m]]),D=w+Math.min(0,z,C),F=w+Math.max(0,z,C),T=b+Math.min(0,S,k),R=b+Math.max(0,S,k);for(let j=Math.floor((D-.001)/t);j<=Math.floor((F+.001)/t);j++)for(let L=Math.floor((T-.001)/t);L<=Math.floor((R+.001)/t);L++){const{n:q,step:U,h:B,kind:V}=a(j,L),Y=Math.max(0,Math.ceil((D-j*t)/U-.001)),I=Math.min(q,Math.floor((F-j*t)/U+.001)),N=Math.max(0,Math.ceil((T-L*t)/U-.001)),O=Math.min(q,Math.floor((R-L*t)/U+.001));for(let G=N;G<=O;G++)for(let W=Y;W<=I;W++){const H=j*t+W*U,J=L*t+G*U,st=H-w,Z=J-b,lt=(st*k-Z*C)/P,ct=(z*Z-S*st)/P;if(lt<-.002||ct<-.002||lt+ct>1.002)continue;const wt=y+lt*M+ct*_,ht=W+G*(q+1);B[ht]===B[ht]&&!r(H,J,wt,B[ht])||(B[ht]=wt,V[ht]=A)}}}}for(const[c,{n:u,step:d,h:p}]of i){const m=Math.floor(c/32768+.5),g=c-m*32768;let v=[];for(let x=0;x<p.length;x++)p[x]!==p[x]&&v.push(x);for(;v.length&&v.length<p.length;){const x=[];for(const w of v){const y=w%(u+1),b=(w-y)/(u+1);let z=0,M=0;for(const[S,C]of[[-1,0],[1,0],[0,-1],[0,1]]){if(y+S<0||b+C<0||y+S>u||b+C>u)continue;const _=p[w+S+C*(u+1)];_===_&&(z+=_,M++)}M&&x.push([w,z/M])}if(!x.length)break;for(const[w,y]of x)p[w]=y;v=v.filter(w=>p[w]!==p[w])}for(const x of v){const w=x%(u+1);p[x]=n(m*t+w*d,g*t+(x-w)/(u+1)*d)}}const f=(c,u)=>i.get(wa(Math.floor(c/t),Math.floor(u/t)));function l(c,u){const d=f(c,u);if(!d)return n(c,u);const{n:p,step:m,h:g}=d,v=(c-Math.floor(c/t)*t)/m,x=(u-Math.floor(u/t)*t)/m,w=Math.min(p-1,Math.floor(v)),y=Math.min(p-1,Math.floor(x)),b=v-w,z=x-y,M=w+y*(p+1);return(g[M]*(1-b)+g[M+1]*b)*(1-z)+(g[M+p+1]*(1-b)+g[M+p+2]*b)*z}function h(c,u){const d=f(c,u);if(!d)return 0;const{n:p,step:m,kind:g}=d;return g[Math.round((c-Math.floor(c/t)*t)/m)+Math.round((u-Math.floor(u/t)*t)/m)*(p+1)]}return{height:l,kind:h}}const za={a:["/circunvalar/pista/a0.webp","/circunvalar/pista/a1.webp","/circunvalar/pista/a2.webp"],b:["/circunvalar/pista/b0.webp","/circunvalar/pista/b1.webp"],c:["/circunvalar/pista/c0.webp"],l:["/circunvalar/pista/luces.webp"]},o2={pintura:"/circunvalar/pista/pintura.webp",senales:"/circunvalar/pista/senales.webp",fondo0:"/circunvalar/pista/fondo0.webp",fondo1:"/circunvalar/pista/fondo1.webp",fondo2:"/circunvalar/pista/fondo2.webp",fondo3:"/circunvalar/pista/fondo3.webp",fondo4:"/circunvalar/pista/fondo4.webp",fondo5:"/circunvalar/pista/fondo5.webp",fondo6:"/circunvalar/pista/fondo6.webp",i_rmural:"/circunvalar/pista/i_rmural.webp",i_rtoreto:"/circunvalar/pista/i_rtoreto.webp",i_rvolqueta:"/circunvalar/pista/i_rvolqueta.webp"},ka={a:1024,b:512,c:512,l:512};function s2(e,t){const o=ka[t]/({half:2,quarter:4}[e.textures]??1),s=to[t].length,n=t==="c",i=new Uint8Array(o*o*4*s),a=new Br(i,o,o,s);if(a.colorSpace=$t,a.wrapS=a.wrapT=Ht,a.minFilter=te,a.magFilter=Ct,a.generateMipmaps=!0,a.anisotropy=8,!globalThis.document?.createElementNS)return a;const r=ka[t],f=4096/r/(n?2:1),l=f*(4096/r),h=new Nr(e.loader);let c=za[t].length;return za[t].forEach((u,d)=>h.load(u,p=>{const m=document.createElement("canvas");m.width=o*(n?2:1),m.height=o;const g=m.getContext("2d",{willReadFrequently:!0}),v=r*(n?2:1);g.imageSmoothingQuality="high";for(let x=0;x<l&&d*l+x<s;x++){g.drawImage(p,x%f*v,Math.floor(x/f)*r,v,r,0,0,m.width,o);const w=g.getImageData(0,0,m.width,o).data,y=(d*l+x)*o*o*4;if(!n)i.set(w,y);else for(let b=0;b<o;b++)for(let z=0;z<o;z++){const M=4*(z+2*o*b),S=y+4*(z+o*b);i[S]=w[M],i[S+1]=w[M+1],i[S+2]=w[M+2],i[S+3]=w[M+4*o]}}--c===0&&(a.needsUpdate=!0,a.onUpdate=()=>{a.image.data=null,a.onUpdate=null})})),a}const n2=to.c.indexOf("semaforo_v"),a2=["pasto","bosque","tierra"].map(e=>to.a.indexOf(e)),qi={near:".3*smoothstep(.6,1.,vFogDepth/edge)",far:`.78*smoothstep(900.,4600.,vFogDepth)*
        (1.-smoothstep(plain,plain+90.,(cameraPosition-vViewPosition*mat3(viewMatrix)).y))`};function _a(e,t,o){e.uniforms.edge=t.edge,e.uniforms.plain={value:2660-t.survey.datum},e.fragmentShader=`uniform float edge,plain;
`+e.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
    #ifdef USE_FOG
      gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,${qi[o]});
    #endif`)}function i2(e){e.edge={value:2600};const t={},o=new Map,s=r=>t[r]??=s2(e,r);function n(r,f){const l=r==="c",h=s(r),c=new xt({side:l?nt:vn,alphaTest:l?.42:0}),u=r==="a"?e.texture("/ground/leafy_grass_diff.webp"):null;return c.onBeforeCompile=d=>{ft(d,e),Rt(d,e),f&&_a(d,e,f),d.uniforms.layers={value:h},d.uniforms.sward={value:u},d.vertexShader=`attribute float layer;varying vec3 vPlace;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlace=vec3(uv,layer);`),d.fragmentShader=`precision highp sampler2DArray;uniform sampler2DArray layers;uniform sampler2D sward;varying vec3 vPlace;
`+d.fragmentShader.replace("#include <map_fragment>",`
          float slice=floor(vPlace.z+.5);
          vec4 texel=texture(layers,vec3(vPlace.xy,slice));
          ${r==="a"?`
            // Blades and stones for the ground close to the camera.
            if(slice==${a2.map(p=>p.toFixed(1)).join("||slice==")}){
              vec3 spot=cameraPosition-vViewPosition*mat3(viewMatrix);
              float close=1.-smoothstep(9.,46.,length(vViewPosition));
              vec3 blades=texture2D(sward,spot.xz*.37).rgb;
              texel.rgb*=mix(1.,.45+4.4*dot(blades,vec3(.25,.62,.13)),close*.8);
              texel.rgb*=1.32;
            }`:""}
          diffuseColor*=texel;
          ${l?`
            // Coverage shrinks with every mip level. Keep thin bars solid.
            diffuseColor.a*=1.+.6*smoothstep(12.,70.,length(vViewPosition));`:""}
        `).replace("#include <opaque_fragment>",`
          ${l?`if(slice==${n2.toFixed(1)}&&texel.g>texel.r*1.3)outgoingLight+=texel.rgb*2.6;`:""}
          #include <opaque_fragment>
        `)},c.customProgramCacheKey=()=>"bogota-track-"+r+f,c.addEventListener("dispose",()=>h.dispose()),c}function i(r,f){const l=e.texture(o2[r]),h=r.startsWith("fondo");l.flipY=!1,l.anisotropy=8;const c=new xt({map:l,side:h?vn:nt});return h&&c.color.setScalar(1.75),r==="senales"&&(c.alphaTest=.45),r.startsWith("i_r")&&Object.assign(c,{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),r==="pintura"&&Object.assign(c,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),c.onBeforeCompile=u=>{ft(u,e,r==="senales"?1.9:1),Rt(u,e),f&&_a(u,e,f)},c.customProgramCacheKey=()=>"bogota-plain-"+(r==="senales")+f,c}function a(){const r=new zt({uniforms:{layers:{value:s("l")},density:{value:e.scene.fog.density},power:{value:1.15*e.climate.street}},transparent:!0,depthWrite:!1,blending:Qe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`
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
        }`});return r.addEventListener("dispose",()=>t.l.dispose()),r}return{asphalt:()=>s("a"),of(r,f){const l=r!=="l"&&f in qi?f:"",h=r+l;return o.has(h)||o.set(h,r==="l"?a():to[r]?n(r,l):i(r,l)),o.get(h)}}}const pe=2,Zs=30;function r2(e){const{route:t,datum:o}=e.survey,s=Q1.map(([v,x,w])=>({x:v/10,z:x/10,y:w/10-o})).filter(v=>t.distance(v.x,v.z)<160),[n,i,a,r]=t.bounds,f=n-190,l=a-190,h=Math.ceil((i-n+380)/pe),c=Math.ceil((r-a+380)/pe),u=new Float32Array(h*c),d=new Float32Array(h*c),p=new Float32Array(h*c);for(const v of s){const x=e.ground(v.x,v.z),w=Math.max(4,Math.min(12,v.y-x)),y=(v.x-f)/pe-.5,b=(v.z-l)/pe-.5,z=Zs/pe;for(let M=Math.max(0,Math.ceil(b-z));M<=Math.min(c-1,b+z);M++)for(let S=Math.max(0,Math.ceil(y-z));S<=Math.min(h-1,y+z);S++){const C=((S-y)**2+(M-b)**2)*pe*pe,_=1-C/(Zs*Zs);if(_<=0)continue;const k=.85*e.climate.street*(1+C/(w*w))**-1.5*_,P=S+M*h;u[P]+=k,k>d[P]&&(d[P]=k,p[P]=x)}}const m=new Uint16Array(h*c*2);for(let v=0;v<u.length;v++)m[2*v]=xe.toHalfFloat(u[v]),m[2*v+1]=xe.toHalfFloat(p[v]);const g=e.trackTextures=new It(m,h,c,Fn,se);g.name="Street lighting",g.magFilter=g.minFilter=Ct,g.needsUpdate=!0,e.lampUniforms.streetMap.value=g,e.lampUniforms.streetFrame.value.set(f,l,1/(pe*h),1/(pe*c)),c2(e,s)}function c2(e,t){const o=new qt;o.setAttribute("position",new Mt(t.flatMap(i=>[i.x,i.y-.12,i.z]),3)),o.computeBoundingSphere();const s=new zt({uniforms:{density:{value:e.scene.fog.density},power:{value:e.climate.street}},transparent:!0,depthWrite:!1,blending:Qe,vertexShader:`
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
      }`}),n=new An(o,s);n.name="Circunvalar • street lamps",n.layers.enable(pt),n.renderOrder=3,e.put(n,9e3,!0)}const l2=[114.8,-1382.5],f2=e=>e.distance(...l2)<450,h2={pintura:{roughness:.3,metalness:.04,side:nt,shadowSide:po},mate:{roughness:.75,metalness:.02,side:nt,shadowSide:po},metal:{roughness:.3,metalness:.7,side:nt,shadowSide:po},luz:{roughness:.2,metalness:0,side:nt},letrero:{roughness:.45,metalness:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2},vidrio:{roughness:.07,metalness:.35,color:1450013,transparent:!0,opacity:.36,depthWrite:!1,side:nt}};function u2(e,t){const o=new DataView(e).getUint32(0,!0),s=4+o,{base:n,paso:i,caja:a,partes:r}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,o))),f=(h,c,u,d,p)=>{const m=new h(e.slice(c,c+u*d*h.BYTES_PER_ELEMENT)),g=new Float32Array(u*d);for(let v=0;v<d;v++)for(let x=0;x<u;x++)g[x*d+v]=p(m[v*u+x],v);return g},l=[n[0],n[1]-t,n[2]];return{box:a.map(([h,c,u])=>({x:h,y:c-t,z:u})),parts:r.map(({k:h,n:c,i:u,o:d})=>({kind:h,position:f(Uint16Array,s+d,c,3,(p,m)=>l[m]+p*i),normal:f(Int8Array,s+d+6*c,c,3,p=>p/127),uv:f(Uint16Array,s+d+9*c,c,2,p=>p/65535),index:new Uint16Array(e.slice(s+d+13*c,s+d+13*c+2*u))}))}}function d2(e){const{truck:t}=e.survey;if(!t)return;const o=e.texture("/circunvalar/camabaja.webp");o.flipY=!1,o.anisotropy=8;for(const{kind:s,position:n,normal:i,uv:a,index:r}of t.parts){const f=new qt;f.setAttribute("position",new dt(n,3)),f.setAttribute("normal",new dt(i,3)),f.setAttribute("uv",new dt(a,2)),f.setIndex(new dt(r,1)),f.computeBoundingSphere();const l=new yt({name:"Parked truck "+s,map:s==="vidrio"?null:o,...h2[s]});l.onBeforeCompile=c=>ft(c,e);const h=new ot(f,l);h.name="Parked truck "+s,h.castShadow=s!=="vidrio"&&s!=="letrero",h.receiveShadow=!0,s==="letrero"&&(h.renderOrder=2),e.put(h,420,!0,160)}}function p2(e){const t=e.survey.truck?.box;t?.forEach((o,s)=>e.course.panel(o,t[(s+1)%4],2.4,0,0,"steel"))}function m2({box:e},t,o){const[s,n,,i]=e,a=n.x-s.x,r=n.z-s.z,f=i.x-s.x,l=i.z-s.z,h=((t-s.x)*a+(o-s.z)*r)/(a*a+r*r),c=((t-s.x)*f+(o-s.z)*l)/(f*f+l*l);return h>-.15&&h<1.15&&c>-.05&&c<1.05}function g2(e,t){const o=new DataView(e).getUint32(0,!0),{paleta:s,piezas:n,cables:i,carros:a}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,o))),r=s.map(u=>new vt(u).toArray()),f=2690-t;let l=4+o;const h=n.map(({nombre:u,alcance:d,n:p,i:m,lo:g,paso:v,suelta:x})=>{const w=new Uint16Array(e.slice(l,l+6*p)),y=new Uint8Array(e,l+6*p,5*p),b=new Int8Array(e,l+6*p,3*p),z=new Float32Array(3*p),M=new Int8Array(4*p),S=new Float32Array(3*p),C=new Uint8Array(p);for(let k=0;k<p;k++){for(let P=0;P<3;P++)z[3*k+P]=g[P]+w[P*p+k]*v[P]+(P===1&&!x?f:0),M[4*k+P]=b[P*p+k],S[3*k+P]=r[y[3*p+k]][P];C[k]=y[4*p+k]}const _=new Uint16Array(e.slice(l+11*p,l+11*p+2*m));return l+=11*p+2*m,{name:u,reach:d,loose:!!x,position:z,normal:M,color:S,glow:C,index:_}}),c=([u,d,p])=>[u,d+f,p];return{parts:h,drop:f,cables:i.map(({grueso:u,p:d})=>({gauge:u,points:d.map(c)})),paths:{cabin:a.cabina.map(u=>u.map(c)),wagon:a.vagon.map(u=>u.map(c))}}}function v2(e){const t=new xt({name:"Monserrate and Guadalupe",vertexColors:!0,side:nt});return t.onBeforeCompile=o=>{ft(o,e),o.uniforms.floods={value:e.climate.street??0},o.vertexShader=`attribute float glow;varying float vGlow;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vGlow=glow;`),o.fragmentShader=`uniform float floods;varying float vGlow;
`+o.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
        #ifdef USE_FOG
          float lit=vGlow*vGlow*floods*exp(-pow(fogDensity*vFogDepth*.45,2.));
          gl_FragColor.rgb+=diffuseColor.rgb*vec3(1.,.76,.44)*lit*(.62+1.5*smoothstep(600.,2600.,vFogDepth));
        #endif`)},t.customProgramCacheKey=()=>"bogota-hills",t}function Sa({position:e,normal:t,color:o,glow:s,index:n}){const i=new qt;return i.setAttribute("position",new dt(e,3)),i.setAttribute("normal",new dt(t,4,!0)),i.setAttribute("color",new dt(o,3)),i.setAttribute("glow",new dt(s,1,!0)),i.setIndex(new dt(n,1)),i.computeBoundingSphere(),i}const os=150,Qs=16;function x2(e){const t=2*(os+Qs),o=(e%t+t)%t,s=o<os+Qs,n=Math.min(1,(s?o:o-os-Qs)/os),i=.06,r=(n<i?n*n/(2*i):n>1-i?1-i-(1-n)**2/(2*i):n-i/2)/(1-i);return s?r:1-r}function b2(e){const{hills:t}=e.survey;if(!t)return;const o=v2(e),s={};for(const a of t.parts){if(a.loose){s[a.name]=Sa(a);continue}const r=new ot(Sa(a),o);r.name="Hills • "+a.name,r.castShadow=r.receiveShadow=a.reach<5e3,a.reach>1e3&&r.layers.enable(pt),e.put(r,a.reach,!0)}for(const{gauge:a,points:r}of t.cables)e.cables.run(r.map(f=>new K(...f)),a);const n=[["cabina","cabin",0],["vagon","wagon",70]].flatMap(([a,r,f])=>t.paths[r].map((l,h)=>{const c=new ot(s[a],o);return c.name="Hills • "+a+" "+(h+1),c.rotation.order="YZX",c.layers.enable(pt),e.group.add(c),u=>{const d=x2(u+f),p=(h?1-d:d)*(l.length-1),m=Math.min(l.length-2,Math.floor(p)),g=p-m,v=l[m],x=l[m+1];c.position.set(...v.map((w,y)=>w+(x[y]-w)*g)),c.rotation.y=Math.atan2(v[2]-x[2],x[0]-v[0]),r==="wagon"&&(c.rotation.z=Math.atan2(x[1]-v[1],Math.hypot(x[0]-v[0],x[2]-v[2])))}}));let i=0;e.move=(a,r)=>{i=r??i+a;for(const f of n)f(i+45)},e.move(0)}const y2=[[-670,-2370,95,485],[-664,-2476,32,456],[-724,-2600,34,430],[-803,-3897,90,580]];function Bi({paths:e,drop:t},o,s,n){for(const[f,l,h,c]of y2)if((o-f)**2+(s-l)**2<h*h&&n>c+t)return!0;const i=([f,l],h)=>{const c=x=>[0,1,2].map(w=>(f[x][w]+l[x][w])/2),u=c(0),d=c(f.length-1),p=d[0]-u[0],m=d[2]-u[2],g=p*p+m*m,v=((o-u[0])*p+(s-u[2])*m)/g;return v<-.03||v>h?null:{away:Math.abs((o-u[0])*m-(s-u[2])*p)/Math.sqrt(g),y:f[Math.round(Math.max(0,Math.min(1,v))*(f.length-1))][1]}},a=i(e.wagon,.66),r=i(e.cabin,1.01);return!!(a&&a.away<7.5||r&&r.away<9&&n>r.y-2)}const w2=new Set(to.a.flatMap((e,t)=>e.startsWith("asfalto")?[t]:[])),M2={ground:2600,near:2600,detail:330,far:9e3,glow:9e3};function z2(e,t){const o=new qt;return o.setAttribute("position",new dt(e.position,3)),o.setAttribute("normal",new dt(e.normal,4,!0)),o.setAttribute("uv",new dt(e.uv,2)),to[e.sheet]&&o.setAttribute("layer",new dt(e.layer,1)),o.setIndex(new dt(t??e.index,1)),o.computeBoundingSphere(),o}function k2(e,t,o){const{track:s}=e,{position:n,normal:i,uv:a,layer:r,index:f}=t,l=new Map,h=[],c=m=>{const g=n[3*m],v=n[3*m+2],x=e.nearest(g,v);if(x.d>16)return null;let w=x.s,y;for(let b=0;b<2;b++)y=s.sample(w),w+=((g-y.x)*Math.sin(y.heading)-(v-y.z)*Math.cos(y.heading))/Math.max(.6,1-y.curvature*x.lateral);return y=s.sample(w),Math.abs(n[3*m+1]-y.y)>3?null:[(g-y.x)*Math.cos(y.heading)+(v-y.z)*Math.sin(y.heading),w]},u=new Map,d=m=>(u.has(m)||u.set(m,c(m)),u.get(m)),p=(m,g)=>{const v=g?m:-1-m;return l.has(v)||(l.set(v,o.position.length/3),o.position.push(n[3*m],n[3*m+1],n[3*m+2]),o.normal.push(i[4*m]/127,i[4*m+1]/127,i[4*m+2]/127),o.uv.push(...g?u.get(m):[n[3*m]+9e3,n[3*m+2]]),o.pave.push(a[2*m],a[2*m+1],r[m])),l.get(v)};for(let m=0;m<f.length;m+=3){const g=[f[m],f[m+1],f[m+2]];if(!w2.has(r[g[0]])){h.push(...g);continue}const v=g.map(d),x=v.every(Boolean)&&Math.max(...v.map(w=>w[1]))-Math.min(...v.map(w=>w[1]))<12;o.index.push(...g.map(w=>p(w,x)))}return h}function _2(e,t){const{survey:o}=e,s=e2(o,t,o);e.ground=s.height,e.nearest=t,e.farFromRoad=()=>!1,o.paved=(n,i)=>s.kind(n,i)>0,o.traffic=(n,i)=>s.kind(n,i)>1,o.green=(n,i)=>s.kind(n,i)===0&&!(o.truck&&m2(o.truck,n,i)),(globalThis.document?.createElementNS||e.drawTrack)&&S2(e)}function S2(e){e.climate.street&&r2(e);const t=i2(e);e.trackMaterials=t;const o=e.asphalt=new Map;for(const s of e.survey.meshes){const n=s.tier==="ground";let i;if(n&&s.sheet==="a"){const l=s.position,h=Math.floor(l[0]/256)+":"+Math.floor(l[2]/256);o.has(h)||o.set(h,{position:[],normal:[],uv:[],pave:[],index:[]});const c=k2(e,s,o.get(h));if(!c.length)continue;i=new s.index.constructor(c)}const a=new ot(z2(s,i),t.of(s.sheet,s.tier));a.name="Circunvalar • "+s.tier+" "+s.sheet;const r=s.tier==="glow",f=r||s.sheet==="pintura";a.castShadow=!f&&(s.tier==="near"||s.tier==="detail"),a.receiveShadow=!r&&s.tier!=="far",f&&(a.renderOrder=1),s.tier!=="detail"&&a.layers.enable(pt),e.put(a,M2[s.tier],s.tier!=="detail",s.tier==="near"?500:1/0,s.tier==="near")}d2(e),b2(e),e.survey.meshes=null}function C2(e,t,o){const s=Q(16777215,.95);for(const{position:n,normal:i,uv:a,pave:r,index:f}of e.asphalt?.values()??[]){if(!f.length)continue;const l=new qt,h=n.length/3,c=(d,p,m)=>l.setAttribute(d,new Mt(p,m));c("position",n,3),c("normal",i,3),c("uv",a,2),c("pave",r,3),c("color",new Float32Array(h*3).map((d,p)=>[s.r,s.g,s.b][p%3]),3),c("bed",new Float32Array(h*3).map((d,p)=>[0,.43,9][p%3]),3),c("damage",new Float32Array(h*3),3),o&&c("grade",Array.from({length:h*2},(d,p)=>-i[3*(p>>1)+(p&1?2:0)]),2),l.setIndex(f),l.computeBoundingSphere();const u=new ot(l,t);u.name="Road surface",u.receiveShadow=!0,e.put(u,2600,!0)}e.asphalt=null}function P2(e){const{walls:t,datum:o}=e.survey,{course:s,track:n}=e,i=1+e.survey.stageIndex,[a,r,f,l,h,c,u,d]=t,{route:p}=e.survey;for(let m=0;m<a.length;m++){if(d[m]&&d[m]!==i)continue;const g=h[m]/100+2e3-o,v=(c[m]-h[m])/100,x={x:a[m]/100,y:g,z:r[m]/100},w={x:f[m]/100,y:g,z:l[m]/100},y=u[m]===3;p.distance(x.x,x.z)>70||(y?s.post(x,Math.max(.04,w.x),v,"steel"):s.panel(x,w,v,0,0,["concrete","steel","stone"][u[m]]))}p2(e)}function D2(e,t,o,s){const{trees:n,route:i,datum:a,hills:r}=e.survey,[f,l,,h,c,u]=n;for(let d=0;d<f.length;d++){const p=f[d]*.1,m=l[d]*.1,g=h[d]*.05,v=u[d];if(i.distance(p,m)>(v>31?42:260)||r&&Bi(r,p,m,e.ground(p,m)+g))continue;const x=v>31?-1:v%16>>2,w=v%4,y=o(),b=x===2,z=v>31?y<.5?14:7:b?w<2?0:w<3?1:2:x===3?11:[4,6,12,4][(w+x)%4],M=.6*s(p*.031,m*.037)+.4*o(),S=b?5466445:v>31?M>.6?8757301:6982194:M>.68?8229191:M>.5?6455358:M>.33?5206072:5928528;t({x:p,z:m},z,g,c[d]*.05*(.9+.2*o()),Q(S,.72+.56*o()))}}const Ss=6371624,Wt=8613972,Io=9453869,xo=7624266,we=2703175,ue=5321765,Le=6636846,qe=8478790,Cs=3678489,ms=5856083,In=2565665,Be=5058595,En=6906454,A2=4678247,Ni=14802887,T2=[14012335,13356223,13942947,12175300,15261646,12437414];function Ho(e,t){const o=(a,r,f)=>new K(t.x+t.cos*a-t.sin*f,t.y+r,t.z+t.sin*a+t.cos*f),s=(a,r,f,l,h,c,u)=>e.box(o(a,r,f),l,h,c,t.heading,u);function n(a,r,f,l,h){e.beam(o(...a),o(...r),f,l,h)}function i(a,r,f,l,h){e.face(o(...a),o(...r),o(...f),l?o(...l):null,h)}return{at:o,box:s,beam:n,face:i}}function Vi(e,t,o,s){const{face:n,beam:i,box:a}=t,{a:r,b:f,h:l,rise:h,hip:c}=e,u=o===Wt,d=r+(u?.71:.58),p=-f-.58,m=f+.62+s,g=d-c,v=l+h,x=s*.34,w=[-g,v,x],y=[g,v,x];for(const b of[p,m]){const z=[-d,l,b],M=[d,l,b];n(z,M,y,w,o),i(z,M,.17,u?.33:.15,u?Wt:ue),e.barn||(a(0,l+.025,b+Math.sign(b)*.109,2*d+.15,.086,.128,ms),a(0,l-.097,b-Math.sign(b)*.04,d*2,.056,.073,Cs));const S=Math.floor(2*d/.64);for(let C=0;C<S;C++){const _=d*((C+.5)*2/S-1),k=b-Math.sign(b)*.14,P=.53;i([_,l-.11,k],[_,l-.11+P*h/Math.abs(b-x),k-Math.sign(b)*P],.086,.096,Be)}}for(const b of[-1,1]){const z=[d*b,l,p],M=[d*b,l,m],S=[g*b,v,x];if(n(z,M,S,null,o),i(z,M,.155,.187,ue),i(z,S,u?.19:.126,.112,u?Wt:Be),i(M,S,u?.19:.126,.112,u?Wt:Be),c<1.04){const C=x+(e.seed-.5)*.8,_=d-c*.28;a(b*_,l+.74,C,.14,.95,.76,Cs),a(b*(_+.08),l+.74,C,.045,.72,.54,1381652);for(const k of[-.15,0,.15])a(b*(_+.11),l+.74,C+k,.035,.78,.056,qe)}}if(a(0,l-.044,(p+m)/2,d*2-.07,.09,m-p-.08,ue),a(0,v+.036,x,2*g+.23,u?.31:.138,u?.42:.204,u?Wt:o),u)for(let b=-Math.floor(g);b<=Math.floor(g);b++)i([b,v+.22,x+.06],[b,v-.55,x-.46],.054,.058,qe),i([b,v+.24,x-.06],[b,v-.53,x+.46],.054,.058,qe)}function j2(e,t,o){const{box:s}=e;return function(i,a,r,f,l,h=!1){const c=i===0||i===2,u=i===2||i===-1?-1:1,d=(v,x,w,y,b,z,M)=>c?s(a+v,r+x,u*(t.b+w),y,b,z,M):s(u*(t.a+w),r+x,a+v,z,b,y,M),p=f*.5,m=l*.5;d(0,0,.046,f+.18,l+.174,.124,o),d(0,0,.117,f+.03,l+.044,.048,3156512),d(0,0,.143,f-.086,l-.09,.019,we);const g=t.kind==="timber"?12561798:Ni;for(const v of[-1,1])d(0,v*m,.158,f+.12,.071,.074,g),d(v*p,0,.158,.068,l+.046,.074,g);if(d(0,.145*l,.157,f,.05,.058,g),d(0,0,.169,.054,l,.071,g),f>1.41)for(const v of[-1,1])d(v*p*.49,0,.151,.04,l,.044,g);if(d(0,-m-.079,.138,f+.32,.105,.311,12433056),d(0,m+.12,.108,f+.29,.091,.18,o),!!h)for(const v of[-1,1]){const x=v*(p+.136+f*.163);d(x,0,.069,f*.32,l+.112,.069,o);for(const w of[-m*.69,m*.69])d(x,w,.115,f*.31,.076,.034,4668717),d(x-v*f*.096,w,.143,.149,.04,.027,In)}}}function F2(e,t,o,s,n){const{box:i,beam:a}=t,r=e.a+.06,f=e.b+s-.06,l=e.h-.076,h=e.kind==="glazed";i(0,n*.5-.225,e.b+s*.5,2*r,n+.45,s+.19,En),i(0,n+.028,e.b+s*.5,2*r+.11,.108,s+.19,qe),i(0,l-.113,f,2*r+.32,.202,.187,ue);for(const c of[-1,1]){const u=[.85,r*.57,r-.092];for(const g of u){const v=c*g;i(v,(l+n)*.5,f,.137,l-n,.134,o);for(const x of[.18,.29,l-n-.28])i(v,l-x,f,.212,.099,.206,o);if(!h)for(const x of[-1,1])Math.abs(v+x*.49)>r+.05||a([v,l-.714,f],[v+x*.552,l-.125,f],.085,.102,Le)}const d=r-.86,p=c*(r+.85)*.5;i(p,n+.955,f,d,.092,.146,o),i(p,n+.16,f,d,.093,.127,ue);const m=Math.floor(d/.154);for(let g=0;g<m;g++){const v=c*(.85+d*(g+.5)/m);i(v,n+.557,f,.107,.743,.048,g%7?o:ue),h||i(v,n+.614,f+.014,.137,.157,.046,o)}if(i(r*c,n+.971,e.b+s/2,.132,.122,s,Le),h){const g=l-n-1.08;i(p,n+1+g*.5,f-.089,d,g,.069,we);const v=Math.ceil(d/.61);for(let x=1;x<v;x++)i(c*(.85+x*d/v),n+1+g*.5,f-.024,.053,g,.063,o);i(p,l-.63,f-.021,d,.058,.068,Ni),i(c*r,n+1+g*.5,e.b+s*.5,.073,g,s,we)}}}function L2(e,t){const{box:o}=t,s=e.h+e.rise+.49,n=e.a*(e.seed>.47?-.47:.38),i=-.82;o(n,s-1.46,i,.6,2.92,.56,10585459),o(n,s-.16,i,.72,.146,.676,7879715),o(n,s+.011,i,.643,.19,.61,8472371),o(n,s+.153,i,.81,.091,.753,3944489),o(n,s+.219,i,.372,.099,.366,2432537),e.chimney=t.at(n,s+.24,i)}function R2(e,t){const{a:o,b:s,h:n,seed:i,kind:a}=e,{box:r,beam:f}=t,l=a==="timber"||a==="gallery"&&i<.52,h=l?ue:T2[Math.min(5,Math.floor(i*6))],c=l?i<.27?Wt:6249043:a==="dairy"||i<.38?Io:xo,u=a==="glazed"?A2:l?qe:i>.6?4548181:i>.27?6566697:3690309,d=["glazed","gallery","timber"].includes(a)?1.37:0,p=.41+i*.29;if(r(0,p*.5-.54,0,2*o+.18,p+1.08,2*s+.18,En),r(0,(n+p)/2,0,2*o,n-p,2*s,h),r(0,p+.072,0,2*o+.13,.116,2*s+.13,l?Cs:10128762),r(0,n-.16,0,2*o+.18,.135,2*s+.15,l?Le:14275517),l)for(const g of[-1,1])for(const v of[-1,1])for(let x=p+.093,w=0;x<n;x+=.205,w++){const y=(w&1)===1;r(g*o,x,v*s,y?.33:.195,.19,y?.195:.34,w%3?Le:Be)}Vi(e,t,c,d),L2(e,t);const m=j2(t,e,u);for(const g of[-1,1]){const v=a==="lime"||a==="glazed",x=p+(l?1.38:1.42),w=v?1.36:1.22,y=l?.96:v?1.57:1.23;if(m(0,g*o*.59,x,y,w,!d||a==="gallery"),m(2,g*o*.59,x,y*.91,w,!1),a!=="timber"&&a!=="dairy")for(const z of[-1,1])m(g,z*s*.437,x,y*.84,w,a==="lime");else m(g,0,x,y,w,!0);r(g*(o+.15),(n-.09)/2,s-.18,.098,n-.09,.106,ms),f([g*(o+.15),n-.37,s-.18],[g*(o+.15),n-.03,s+.56],.09,.092,ms),f([g*(o+.15),.198,s-.18],[g*(o+.15),.064,s+.16],.102,.1,ms)}if(r(0,p+1.079,s+.051,1.31,2.23,.126,u),r(0,p+1.038,s+.126,1.04,2.08,.109,Ss),r(0,p+1.582,s+.191,.768,.656,.049,we),r(0,p+1.582,s+.224,.059,.663,.048,u),r(.364,p+.981,s+.244,.157,.042,.062,In),d)F2(e,t,u,d,p);else{const g=p+2.32;f([-1.12,g+.33,s],[1.12,g+.33,s],.16,.124,ue),t.face([-1.21,g,s+.96],[1.21,g,s+.96],[1.21,g+.39,s],[-1.21,g+.39,s],c);for(const v of[-1,1])f([v*.92,g-.48,s],[v*.92,g,s+.88],.083,.095,Be)}for(let g=0;g<3;g++){const v=p*(3-g)/3;r(0,(v-.18)*.5,s+d+.297*g+.192,1.63+g*.13,v+.18,.398,7696225)}}function U2(e,t){const{a:o,b:s,h:n,kind:i}=e,{box:a,beam:r}=t,f=i==="loft",l=f||e.seed<.19,h=e.seed>.48?6570545:ue;a(0,-.52,0,2*o+.13,1.41,2*s+.13,En),a(0,n/2+.065,0,2*o,n-.13,2*s,h),Vi(e,t,l?Wt:e.seed>.64?5853257:xo,0);const c=f?.94:1.66,u=n-.32;a(0,u*.5+.115,s+.049,c*2+.24,u,.124,Cs);for(const d of[-1,1]){const p=d*c*.5;a(p,u*.5+.119,s+.116,c-.036,u-.13,.094,Ss),r([d*.084,.31,s+.2],[d*(c-.12),u-.19,s+.2],.085,.117,qe);for(const m of[.44,u-.29])a(p,m,s+.199,c-.09,.129,.054,Le),a(d*c*.81,m,s+.261,c*.43,.049,.048,In);a(d*(c+.102),n*.5,s+.104,.216,n,.231,ue);for(const m of[-s,-s*.52,0,s*.52,s])a(d*o,n*.5,m,.199,n,.219,Le);if(r([d*(o+.085),.32,-s+.08],[d*(o+.085),n-.17,-.14],.11,.12,Be),r([d*(o+.085),.32,s-.08],[d*(o+.085),n-.17,.14],.116,.13,Be),!f){const m=(o+c)*.5;a(d*m,1.83,s+.069,1.16,.736,.094,Le),a(d*m,1.83,s+.135,.98,.568,.064,1513493);for(const g of[-.24,0,.24])a(d*m+g,1.83,s+.198,.047,.571,.093,qe);i==="stable"&&(a(d*(o-1.1),1.25,s+.122,1.386,2.32,.142,Ss),a(d*(o-1.1),1.36,s+.231,1.44,.119,.119,qe),a(d*o,n*.5,s+.05,.24,n,.21,Be))}}a(0,n-.17,s+.112,c*2+.54,.257,.244,Le)}function q2(e,t){const o=Ho(e.details,t);t.barn?U2(t,o):R2(t,o)}function B2(e,t,o,s,n,i){const{a,b:r,y:f,heading:l}=o,h=Ho(t,o),{box:c,face:u,beam:d}=h,p=7828322,m=15131082,g=15261646,v=4668203,x=i===Wt,w=x?.27:.14,y=3.08,b=y+(x?2.16:1.75),z=r+1.72,M=-r-.58,S=.47,C=a+.57;e.buildings.push({x:o.x,z:o.z,r:Math.hypot(a,r)+1.2}),e.course.box({...o,y:f-1.6},2*a,2*r,4.78,l,"concrete"),e.course.box({...h.at(0,0,r+.73),y:f-1.41},a*2+.18,1.53,1.91,l,"stone"),c(0,-.55,0,2*a+.13,1.96,2*r+.163,p),c(0,1.735,0,2*a,2.67,2*r,g),c(0,.52,0,2*a+.031,.203,2*r+.036,n),c(0,-.28,r+.7,2*a+.02,1.32,1.5,11117709),c(0,.39,r+.73,2*a+.23,.113,1.58,m);for(const k of[M,z])if(u([-C,y,k],[C,y,k],[C,b,S],[-C,b,S],i),c(0,y-.048,k,2*C,w,.178,i),c(0,y-.158,k+.011,2*C+.06,.117,.136,n),x)for(let P=-C+.036;P<C;P+=.089){const A=.16+.096*s();c(P,y-.017,k+.088*Math.sign(k),.076,A,.031,Q(12625534,.33+.5*s()))}c(0,b,S,2*C+.13,.158,.246,i),c(a*.46,b-.17,-.37,.54,1.84,.46,g),c(a*.46,b+.72,-.37,.68,.138,.59,7946028),c(a*.46,b+.79,-.37,.46,.057,.36,v);for(const k of[-1,1]){const P=k*a;u([P,y-.07,M+.4],[P,b,S],[P,y-.07,z-.32],null,g),c(P,y-.079,S,.13,.135,z-M-.65,n);for(const A of[M,z])d([k*C,y-.071,A],[k*C,b+.11,S],.15,.22,n),d([k*(C+.074),y-.094,A],[k*(C+.074),b+.084,S],.046,.043,m);for(let A=-1;A<=1;A++)c(P+k*.027,3.83,S+A*.21,.086,.36-Math.abs(A)*.08,.12,3421743);c(P+k*.042,1.71,0,.104,1.32,.97,n),c(P+k*.109,1.73,0,.062,1.13,.816,we),c(P+k*.154,1.73,0,.027,1.17,.054,m),c(P+k*.154,1.952,0,.028,.052,.84,m),c(P+k*.143,1.041,0,.217,.078,1.13,m)}const _=r+1.315;for(let k=-3;k<=3;k++){const P=k*(a-.13)/3;c(P,1.69,_,.117,2.6,.137,n),c(P,.619,_,.175,.42,.189,m),c(P,2.665,_,.169,.38,.172,n);for(const A of[-1,1])Math.abs(k+A)<=3&&d([P,2.424,_],[P+A*.377,2.85,_],.09,.076,n);if(!(k===-1||k===0||k===3))for(let A=1;A<=7;A++){const D=P+A/8*(a-.13)/3;c(D,.797,_,.084,.631,.047,A%2?n:m),c(D,.856,_,.146,.114,.064,n)}}c(0,2.899,_,2*a+.11,.168,.143,n),c(0,2.921,_+.08,2*a+.09,.045,.044,m);for(const k of[-1,1])c(k*(a-.13)*2/3,1.125,_,.6667*(a-.13),.082,.141,n);c(0,1.457,r+.043,1.152,2.07,.103,n),c(0,1.39,r+.109,.906,1.85,.074,4215890),c(0,1.875,r+.152,.718,.66,.042,we);for(const k of[-1,1])for(const P of[.41,.773]){const A=a*k*P,D=r+.068;c(A,1.698,D,1.171,1.397,.107,n),c(A,1.713,D+.069,1,1.211,.069,we),c(A,1.713,D+.115,.062,1.27,.048,m),c(A,1.949,D+.109,1.08,.061,.049,m),c(A,1,D+.013,1.33,.092,.271,m)}for(let k=0;k<3;k++)c(0,.336-.14*k,_+.265+k*.274,1.72+.16*k,.2,.39,p)}function N2(e,t,o,s,n,i){const a=e.details;let r=null;for(let f=-s;f<=s;f++){const l=e.track.sample(t+2.18*f),h=X(l,6.27*o);if(h.y=e.ground(h.x,h.z),r&&f!==0&&f!==1){a.active=e.course.panel(r,h,1.04,52,1240,"wood"),a.box(r.clone().setY(r.y+.446),.125,1.37,.126,l.heading,6574137);for(const c of[.265,.758])a.beam(r.clone().setY(r.y+c),h.clone().setY(h.y+c),.073,.081,6310449);for(let c=0;c<13;c++){const u=r.clone().lerp(h,(c+.51)/13),d=.85+i()*.086;u.y+=d*.5+.055,a.box(u,.051,d,.128,l.heading,Q(n,.62+.49*i()))}a.active=null}r=h}}function V2(e,t){const o=et(2918),s=[[74,1,16,5.25,2.58,3765653,Wt,6],[1742,-1,18,5.96,2.97,4682881,xo,8],[2698,1,20,5.62,2.74,4684146,Io,6],[2776,-1,14,5.49,2.47,2979488,Wt,8],[2814,-1,18,5.88,2.77,4747888,xo,7],[2853,1,14,5.45,2.53,2647958,Wt,6],[2904,-1,16,5.74,2.71,6322791,Io,7],[2955,1,17,5.21,2.49,3435922,Wt,7],[2998,1,14,5.65,2.76,5011841,xo,6],[3065,-1,18,5.9,2.69,3695002,Wt,9],[3155,1,16,6.17,2.94,6976096,Io,6]];for(const[n,i,a,r,f,l,h,c]of s){const u=e.track.sample(n),d=X(u,a*i),p=u.heading+i*Math.PI/2+.24*(o()-.5),{x:m,z:g}=d,v={x:m,z:g,a:r,b:f,heading:p,cos:Math.cos(p),sin:Math.sin(p)},{at:x}=Ho(t,{...v,y:0});let w=-1/0;for(const y of[-1,0,1])for(const b of[-1,0,1]){const z=x(y*r,0,b*f);w=Math.max(w,e.ground(z.x,z.z))}v.y=w-.147,B2(e,t,v,o,l,h),N2(e,n,i,c,o()<.54?l:10126420,o)}}function _n(e){return $(2306,2390,-e)*(1-$(2852,2967,-e))}function I2(e,t,o,s){if(t>-2306||t<-2967||o.d>148)return!1;const n=o.lateral<0,i=$(n?62:9,n?148:41,o.d),a=(n?.843:.684)*_n(t)*(1-i)*(s>3?1:.73);return .69*E(e*.031,t*.021)+.31*E(t*.105,e*.127)<a}const E2=[[[2545,-62],[2576,-17],[2597,-9],[2638,-7.3],[2664,-8.6],[2676,-24],[2686,-55]],[[2699,36],[2707,12.6],[2734,8.7],[2784,6.6],[2805,9],[2825,32]],[[2757,-71],[2775,-32],[2782,-10],[2815,-7.4],[2856,-7.9],[2877,-11],[2892,-29],[2903,-63]],[[2911,-64],[2924,-23],[2947,-8.4],[2986,-7],[3003,-8.1],[3007,-17],[3031,-52]],[[3046,34],[3054,12],[3074,8.1],[3091,8.6],[3104,17.4],[3118,43]],[[3118,-35],[3128,-18],[3140,-10.7],[3151,-9],[3161,-10],[3178,-22]]];function W2(e){const t=e.details,o=et(294714),s=[],n=()=>o()<.32?7630178:o()<.52?6577748:6116936;for(const i of E2){let a=null;for(let r=1;r<i.length;r++){const f=([m,g])=>X(e.track.sample(m),g),l=f(i[r-1]),h=f(i[r]),c=Math.max(1,Math.round(l.distanceTo(h)/(2.64+.66*o()))),u=Math.atan2(h.x-l.x,l.z-h.z),d=n(),p=o()<.39;for(let m=r===1?0:1;m<=c;m++){const g=l.clone().lerp(h,m===c?1:(m+.14*(o()-.5))/c);g.x+=.22*(o()-.5),g.z+=.22*(o()-.5),g.y=e.ground(g.x,g.z);const v=1.03+o()*.21,x=g.clone();x.x+=(o()-.5)*.136,x.z+=(o()-.5)*.136,x.y+=v;const w=g.clone();if(w.y-=.22,t.active=a?e.course?.panel(a.q,g,v,22,596):e.course?.post(g,.078,v,"wood",10,358),t.beam(w,x,.128,.136,n()),a){const y=(M,S)=>M.q.clone().lerp(M.tip,S),b=(M,S)=>(M.x+=Math.cos(u)*S,M.z+=Math.sin(u)*S,M),z={q:g,tip:x};for(const M of[.36,.826]){const S=.082*(M>.6?1:-1),C=b(y(a,M),S),_=b(y(z,M),S);t.beam(C.lerp(_,-.028),_.lerp(C,-.04),.048,.119+o()*.037,d)}p&&(m===1||m===c)&&t.beam(b(y(a,.2),.059),b(y(z,.89),.059),.044,.092,d)}t.active=null,a={q:g,tip:x},s.push(g)}}}e.hamlet.rails={posts:s,clear(i,a,r){return a>-2220||a<-3040?!1:s.some(f=>(i-f.x)**2+(a-f.z)**2<r*r+3.46)}}}function O2(e,t,o,s,n,i,a,r){const{pos:f,idx:l,col:h,uv:c}=e,u=f.length,d=Math.cos(i),p=Math.sin(i),m=24,g=o+s-.075,v=Q(a()<.59?16770733:16773316,1.08+.41*a());function x(y,b,z,M,S,C){f.push(t.x+d*y-p*z,g+b,t.z+p*y+d*z);const _=M*(.31+.69*Math.min(1,1+b/s+.028));h.push(v.r*_,v.g*_,v.b*_),c.push(S,C)}const w=[[-1,.012,.51],[-1,.42,.71],[-1,.83,.96],[-1,.968,.9],[-.94,1,1.06],[-.66,1,.97],[-.64,.985,.61],[-.615,1,1.02],[.615,1,.99],[.64,.985,.61],[.66,1,.98],[.94,1,1.08],[1,.968,.96],[1,.83,1.02],[1,.42,.81],[1,.012,.48]];for(let y=0;y<w.length;y++){const[b,z,M]=w[y];for(let S=0;S<=m;S++){const C=S%m*rt/m,_=f.length/3,k=s*z*(1+.012*Math.sin(5*C+11*z)+.014*Math.cos(8*C+b)),P=Math.abs(b)===1,A=k*Math.cos(C),D=k*Math.sin(C),F=n*b+Math.sin(11*C+b*7)*.016;if(x(A,D,F,M*(.95+.13*a()),P?S/m*3:F/s,P?z*2:S/m*4),y&&S){const T=_-1-m;l.push(_-1,_,T-1,T-1,_,T)}}}for(let y=0;y<114;y++){const b=rt*a(),z=Math.sin(b),M=Math.cos(b),S=f.length/3,C=(a()*2-1)*n,_=a(),k=a(),P=.032+a()*.099;x(s*M,s*z,C,.95,k,_),x((s+P*.59)*M+z*P,(s+P*.59)*z-M*P,C+a()*.06-.03,1.17,k+.012,_+.135),x(s*M,s*z,C+.021,.86,k+.02,_),l.push(S,S+1,S+2)}Ve(e,r,u,f.length)}function G2(e,t){const o=et(83712),s=new Map,n=new xt({map:t,vertexColors:!0,bumpMap:t,bumpScale:.0026,side:nt});n.onBeforeCompile=r=>{ft(r,e),Rt(r,e,.31)};const i=e.bales=[];function a(r,f,l){const h=X(r,l*f,0,9*o()-4.5),{x:c,z:u}=h;if(e.nearest(c,u).d<6.55||e.control?.clear(c,u,1.5))return;const d=e.ground(c,u);if(d<e.waterLevel+2.6||Math.hypot(e.ground(c+1,u)-d,e.ground(c,u+1)-d)>.29||i.some(w=>(w.x-c)**2+(w.z-u)**2<12))return;const p=Math.floor(r.s/116);s.has(p)||s.set(p,{pos:[],idx:[],col:[],uv:[]});const m=.688+o()*.145,g=.594+.12*o(),v=1.84+.5*Math.sin(u*.014)+.27*o(),x=e.course?.box({x:c,y:d,z:u},m*2,g*2,m*1.94,v,"bale",163+64*o(),2730);i.push({x:c,y:d,z:u,radius:m,heading:v,id:x?.id}),O2(s.get(p),h,d,m,g,v,o,x)}for(const[r,f,l]of[[85,498,-1],[162,789,1],[506,807,-1],[1340,1513,1],[2243,2413,-1],[2470,2720,1]])for(let h=r;h<=f;h+=17+o()*27){const c=e.track.sample(h);o()<.63&&a(c,l,7.86+7.13*o());for(let u=20+o()*18;u<138;u+=16+o()*25)o()>.16&&a(c,l,u)}for(const r of s.values()){const f=ut(r.pos,r.idx,r.col,r.uv),l=new ot(f,n);l.name="Bundled straw",l.castShadow=l.receiveShadow=l.userData.obstacle=!0,l.layers.enable(pt),Ne(l,r),e.put(l,462,!1,205)}}const Y2=[[61,-24,"gallery",-13,5],[77,-32,"loft",-66],[89,17,"dairy",17,-6],[84,34,"stable",-61],[127,26,"lime",-21,6],[111,37,"loft",12],[121,-19,"timber",18,-3],[176,-25,"church",16,0],[205,-42,"loft",-8],[188,19,"glazed",-11,-7],[210,22,"barn",12],[246,31,"gallery",29,-7],[251,17,"loft",-60],[258,-18,"lime",-7,-3],[276,-25,"barn",31],[318,-30,"stable",-13,2],[333,-44,"timber",-42],[358,63,"loft",-10],[548,-29,"barn",15,-9],[593,65,"loft",-12],[625,22,"timber",-16,-1],[648,29,"stable",22],[668,-18,"glazed",13,8],[692,-33,"barn",-52],[724,25,"dairy",28,8],[740,44,"gallery",-30],[775,-18,"lime",-17,-5],[791,-29,"loft",20],[860,48,"barn",-29],[993,-59,"loft",12],[1094,19,"stable",-22,-5],[1127,32,"timber",1,5],[1166,-27,"gallery",-8,3],[1186,-18,"loft",27],[1226,-19,"dairy",9,-5],[1248,-28,"stable",69],[1342,53,"loft",18],[1534,62,"barn",-7],[1592,26,"timber",23,6],[1616,24,"loft",41],[1672,-19,"gallery",-8,-4],[1690,-30,"barn",-58],[1711,22,"stable",-7,-7],[1723,36,"lime",-30],[1775,17,"glazed",9,1],[1793,24,"loft",64],[1819,-27,"timber",31,-2],[1806,-38,"barn",9],[1855,-20,"lime",-7,1],[1897,27,"dairy",19,7],[1915,40,"stable",-38],[1936,-28,"barn",-10,3],[1945,-44,"gallery",24],[2007,61,"loft",-26],[2100,-31,"timber",-28,8],[2168,56,"stable",-11],[2238,23,"glazed",22,4],[2240,38,"barn",-30],[2281,-17,"dairy",-8,-3],[2296,-33,"loft",11],[2316,26,"timber",-23,-9],[2334,19,"barn",47],[2373,18,"lime",9,3],[2362,37,"stable",-67],[2406,-19,"gallery",18,3],[2428,-27,"loft",-30],[2468,28,"barn",-3,0],[2483,41,"glazed",-53],[2590,-48,"loft",-8]],$2={gallery:[5.58,3.04,3.34,4.27,1.8],glazed:[5.12,3.59,3.67,3.57,2.1],timber:[4.35,2.95,3.09,4.21,.86],lime:[4.94,3.56,3.7,3.43,2.85],dairy:[4.16,3.32,3.28,3.23,.33],stable:[7.42,3.49,3.15,4.49,2.55],barn:[4.9,3.27,3.39,4.52,.62],loft:[3.15,2.21,2.52,3.42,.24],church:[4.45,8.48,5.85,5.42,2.25]},Js=(e,t)=>Math.floor(e/24)*16384+Math.floor(t/24),H2=[];function Wn(e,t){return{point:t.entry,heading:e.sample(t.gs).heading+t.side*Math.PI*.5}}function Ca(e,t){const o=t.x-e.x,s=t.z-e.z,n=Math.hypot(o,s);return{x:e.x,z:e.z,u:o/n,v:s/n,span:n}}function tn(e,t,o){const s=t-e.x,n=o-e.z,i=Math.abs(s*e.cos+n*e.sin)-e.a,a=-s*e.sin+n*e.cos,r=Math.abs(a)-e.b;return{distance:Math.max(i,r),side:i,front:a}}function Pa(e,t,o){let s=1/0,n=4;for(const i of e.traces){const a=t-i.x,r=o-i.z,f=a*i.v-r*i.u,l=a*i.u+r*i.v,h=Math.max(0,-l,l-i.span),c=f*f+h*h;c>=s||(s=c,n=f)}return{d:Math.sqrt(s),side:n}}function X2(e,t){const o=new Map,s=e.width/2,n=Y2.map(([l,h,c,u,d],p)=>{const m=e.sample(l),g=Math.sign(h),v=X(m,h),x=m.heading+g*Math.PI/2+u*Math.PI/180,w=Math.cos(x),y=Math.sin(x),b=c==="barn"||c==="stable"||c==="loft",z=E(p*13.47,6.53),M=c==="church"?0:z-.5,[S,C,_,k,P]=$2[c].map((I,N)=>I+M*[.91,.54,.34,.68,0][N]),A=t(v.x,v.z),D=d!==void 0,F=l+(d||0),T=e.sample(F),R=c==="church"?4.12:2.79+.41*z,j=X(T,g*(s+R)),L=X(T,g*(s-.17)),q={x:v.x-y*(C+(b?.29:1.04)),z:v.z+w*(C+(b?.29:1.04))},U=D?[Ca(L,j),Ca(j,q)]:[],B={x:v.x,z:v.z,y:A,s:l,d:h,angle:u,heading:x,side:g,cos:w,sin:y,kind:c,barn:b,a:S,b:C,h:_,rise:k,hip:P,seed:z,entry:j,start:L,door:q,gs:F,setback:R,traces:U,present:D},V=Math.hypot(S,C)+9,Y=D?L:v;for(let I=Math.min(v.x,Y.x)-V;I<Math.max(v.x,Y.x)+V+24;I+=24)for(let N=Math.min(v.z,Y.z)-V;N<Math.max(v.z,Y.z)+V+24;N+=24){const O=Js(I,N);o.has(O)||o.set(O,[]),o.get(O).push(B)}return B}),i=(l,h)=>o.get(Js(l,h))||H2;for(const l of n){if(!l.present||l.barn||l.kind==="church"||l.seed<.56&&l.s!==625)continue;const h=Wn(e,l).heading;for(const c of l.seed>.67?[1,-1]:[-1,1]){const u=4.78+.83*l.seed,d=3.24+.92*l.seed,p={x:l.entry.x+c*u*Math.cos(h)+d*Math.sin(h),z:l.entry.z+c*u*Math.sin(h)-d*Math.cos(h),heading:h+l.angle*.006};if(!r(p.x,p.z,1.34)){l.well=p;break}}}function a(l,h,c,u){const d=$(1.59,4.86,u.d-s);if(!d)return c;let p=0,m=0,g=0;for(const v of i(l,h)){const{distance:x}=tn(v,l,h);if(x<=.57)return tt(c,v.y,d);if(x>=6.9)continue;const w=1-$(1.78,6.9,x),y=w/(x-.57)**2;p+=v.y*y,m+=y,g=Math.max(g,w)}return m?tt(c,p/m,d*g):c}function r(l,h,c=0){for(const u of i(l,h))if(u.well&&(l-u.well.x)**2+(h-u.well.z)**2<(1.14+c)**2||tn(u,l,h).distance<1.6+c||u.present&&Pa(u,l,h).d<1.73+c)return!0;return!1}function f(l,h){let c=4,u=0,d=0,p=1;for(const m of i(l,h)){const{side:g,front:v,distance:x}=tn(m,l,h);if(m.well){const S=Math.hypot(l-m.well.x,h-m.well.z);p=Math.min(p,.46+.54*$(.42,1.2,S)),d=Math.max(d,.62*(1-$(.97,2.52,S)))}p=Math.min(p,.44+.56*$(-.32,1.73,x));const w=v-m.b,y=Math.max(g,Math.abs(w-1.42)-1.96),b=(1-$(.22,2.65,y))*(m.barn?.91:.64);if(d=Math.max(d,b),!m.present)continue;const z=Pa(m,l,h),M=1-$(1.29,3.22,z.d);M<=u||(c=it(z.side,-3.9,3.9),u=M)}return[c,u,d,p]}return{sites:n,clear:r,height:a,features:f,near:(l,h)=>o.has(Js(l,h))}}const K2=[6636846,8478790,6177843,6570545],Da=[5979693,6508861,5321765,6570545],Z2=6249043,en=3483420,on=2565406,io=(e,t)=>new K(e.x,e.y+t,e.z),To=[-1,1];function Aa(e,t,o,s,n,i){const a=e.details,r=t.distanceTo(o);if(r<.35)return;const f=Math.atan2(o.z-t.z,o.x-t.x),l=(s()-.47)*.081,h=()=>i[Math.floor(s()*4)],c=n===1?1.26:n===2?1.02:1.04;a.active=e.course?.panel(t,o,c,n===1?52:32,n===1?1380:784);const u=io(o,c+.16*s());u.x+=l,a.beam(io(o,-.29),u,.148,.157,h());const d=n===2?[.29,.62,.97]:[.34,c-.144];for(const g of d)a.beam(io(t,g+.07*s()),io(o,g+.07*s()),.082+.034*s(),.116+.025*s(),h());if(n!==1){a.active=null;return}const p=Math.max(2,Math.round(r/.208)),m=r/p-.043;for(let g=0;g<p;g++){const v=(g+.5)/p,x=t.clone().lerp(o,v),w=.5*x.y+.5*e.ground(x.x,x.z),y=c+.063*s()+.071*Math.sin(v*3.14);x.x+=Math.sin(f)*.074,x.z-=Math.cos(f)*.074,x.y=w+y*.5-.041;const b=h();a.box(x,m,y,.061,f,b);const z=new K(Math.cos(f)*m*.5,0,Math.sin(f)*m*.5),M=io(x,y*.5);a.face(M.clone().sub(z),M.clone().add(z),io(M,.078),null,b)}a.active=null}function Q2(e,t){if(!globalThis.document?.createElement)return;const o=Ce(1024,512,(f,l,h)=>{f.fillStyle="#153352",f.fillRect(0,0,l,h),f.lineWidth=2,f.strokeStyle=f.fillStyle="#dee5db",f.textAlign="center",f.font="bold 44px Georgia";for(let c=0;c<t.length;c++){const u=c%8*128,d=(c>>3)*64;f.strokeRect(u+6,d+5,116,54),f.fillText(String(12+c*3+c%5),u+64,d+46)}},!1),s=[],n=[],i=[];for(let f=0;f<t.length;f++){const l=s.length/3;for(const[h,c,u]of[[0,0,0],[1,0,1],[1,1,2],[0,1,3]]){const d=t[f][u];s.push(d.x,d.y,d.z),i.push((f%8+.016+h*.968)/8,1-((f>>3)+.97-c*.94)/8)}n.push(l,l+1,l+2,l,l+2,l+3)}const a=new xt({map:o,side:nt});a.onBeforeCompile=f=>ft(f,e,1.3);const r=new ot(ut(s,n,null,i),a);r.receiveShadow=!0,e.put(r,125)}function J2(e,t,o){const s=et(3662+t.s),n=e.details,{gs:i,side:a,kind:r}=t,f=r==="church"||r==="gallery"||r==="lime",l=f||t.seed>.33&&!t.barn,h=t.barn?0:t.seed<.49?-1:1,c=Wn(e.track,t),u=c.point,d=c.heading,p=Math.cos(d),m=Math.sin(d),g=e.ground(u.x,u.z),v=(T,R,j=0)=>new K(u.x+p*T-m*j,g+R,u.z+m*T+p*j),x=(T,R,j,L,q,U,B)=>n.box(v(T,R,j),L,q,U,d,B),w=(T,R,j,L,q)=>n.face(v(...T),v(...R),v(...j),v(...L),q),y=t.seed<.42?Da:K2,b=()=>y[Math.floor(s()*4)],z=y[1],M=y[0],S=t.barn?1.91:1.73,C=1.36,_=r==="church"?3.76:f?3.11:l?2.54:1.64,k=f?1.77:t.barn?1.14:1.41;function P(T,R){if(e.course?.post(v(T,0),.143,R,"timber"),x(T,R*.5-.16,0,.24,R+.32,.246,M),x(T,.18,0,.268,.494,.268,en),x(T,R-.107,0,.318,.132,.308,z),x(T,R+.01,0,.369,.084,.368,M),!!l){for(const j of[.57,1.93])x(T,j,0,.264,.098,.264,z);for(let j=0;j<4;j++){const L=.77+j*.253,q=v(T,L-.117,.124),U=v(T+.077,L,.124),B=v(T,L+.117,.124),V=v(T-.077,L,.124),Y=v(T,L,.147);n.face(q,U,Y,null,z),n.face(U,B,Y,null,M),n.face(B,V,Y,null,z),n.face(V,q,Y,null,en)}}}function A(T,R,j){const L=T-j*.5,q=T+j*.5;x(T,R,.003,j-.34,.163,.264,z),x(T,R+.166,.003,j+.11,.124,.297,M);for(const U of To)w([L,R+.064,U*.476],[q,R+.064,U*.476],[q,R+.483,0],[L,R+.483,0],Z2),x(T,R+.038,U*.47,j+.026,.079,.084,en);x(T,R+.492,0,j+.187,.083,.086,z);for(const U of To){const B=T+U*(j*.5-.31);n.beam(v(B,R-.644),v(B-U*.555,R),.109,.112,M),x(B,R+.445,0,.105,.501,.116,z)}}function D(T,R,j,L,q){const U=Math.cos(j),B=Math.sin(j),V=(N,O,G)=>v(T+R*(N*U+G*B),O,G*U-N*B),Y=d-R*j;n.active=e.course?.panel(V(0,0,0),V(L,0,0),q,51,1270);for(const N of[.35,q-.132])n.box(V(L*.5,N,0),L,.124,.114,Y,M),n.box(V(.22,N,.086),.48,.06,.062,Y,on);const I=Math.floor(L/(t.barn?.284:.148));for(let N=0;N<I;N++){const O=(N+.5)/I,G=q+.12*Math.sin(O*3.14)+.04*s();n.box(V(L*O,(G+.112)/2,-.048),L/I-.036,G-.112,.093,Y,b())}n.beam(V(.04,.31,.06),V(L-.06,q-.14,.06),.068,.108,z),n.box(V(L-.14,.996,.092),.222,.063,.071,Y,on),n.active=null}for(const T of To)P(T*S,f||T===h?_:1.67);const F=t.seed<.26||t.barn&&t.seed>.67;for(const T of To){const R=F?.87+s()*.65:s()*.024;D(T*(S-.134),-T,R,S-.158,k)}if(f&&A(0,_,S*2+.76),h){const T=Math.min(_,2.38);P(h*(S+C),T),l&&A(h*(S+C/2),T,C+.59),D(h*(S+C-.152),-h,t.seed>.83?.49:0,C-.31,k-.09);const R=h*(S+C);x(R,.98,.18,.375,.272,.211,t.seed<.36?4940888:8469033),x(R,1.13,.185,.411,.042,.239,3553077),x(R,1.047,.29,.269,.032,.019,on),o.push([v(R-.169,1.29,.14),v(R+.169,1.29,.14),v(R+.169,1.46,.14),v(R-.169,1.46,.14)])}for(const T of To){const R=-T*a,j=S+(T===h?C:0),L=v(T*j,0);let U=11.4+5.73*s()+(f?2:0);for(const G of e.hamlet.sites){if(!G.present||G.side!==a)continue;const W=(G.gs-i)*R;W>0&&(U=Math.min(U,W*.493))}const B=Math.max(1,Math.round((U-j)/2.58));let V=L;const Y=t.barn?2:t.kind==="glazed"||f?1:0;for(let G=1;G<=B;G++){const W=i+R*(j+(U-j)*G/B),H=X(e.track.sample(W),a*(e.track.width*.5+t.setback+.09*(s()-.5)));H.y=e.ground(H.x,H.z),Aa(e,V,H,s,Y,y),V=H}const I=2.53+.22*s(),N=e.track.sample(i+U*R),O=e.track.width*.5+t.setback;for(let G=1;G<=2+Math.floor(t.seed*5.7);G++){const W=X(N,a*(O+G*I),0,-R*G*.18);if(e.hamlet.clear(W.x,W.z,.6)||e.nearest(W.x,W.z).d<6.2)break;W.y=e.ground(W.x,W.z),Aa(e,V,W,s,2,Da),V=W}}}function tf(e){const t=[];for(const o of e.hamlet.sites)o.present&&J2(e,o,t);t.length&&Q2(e,t)}function On(e){const t=new DataView(e);let o=0;const s=[],n=()=>{const i=t.getUint16(o,!0);return o+=2,i};for(;o<e.byteLength;){const i=n(),a=n(),r=[n(),n(),n()],f=new Float32Array(i*3),l=new Float32Array(i*3),h=new Float32Array(i*3),c=new Float32Array(i*2);for(let d=0;d<i;d++){let p=0;for(let v=0;v<3;v++){f[d*3+v]=t.getInt16(o+2*v,!0)/32767;const x=t.getInt8(o+v+6)*r[v];l[d*3+v]=x,p+=x*x}const m=1/Math.sqrt(p||1),g=.17+.83*t.getUint8(o+9)/255;for(let v=0;v<3;v++)l[d*3+v]*=m,h[d*3+v]=g;o+=10,c[d*2]=n()/65535,c[d*2+1]=n()/65535}const u=new Uint16Array(e,o,a);o+=a*2,s.push({pos:f,norm:l,col:h,uv:c,idx:u,extent:r})}return s}let sn;async function ef(){return sn||(sn=On(await _e("/topography/stone.bin","Missing outcrops"))),sn}const of=[["/ground/rock_face_01_diff.webp","/ground/rock_face_01_nor_gl.webp"],["/ground/rock_face_02_diff.webp","/ground/rock_face_02_nor_gl.webp"],["/ground/boulder_01_diff.webp","/ground/boulder_01_nor_gl.webp"],["/ground/rock_moss_set_01_diff.webp","/ground/rock_moss_set_01_nor_gl.webp"],["/ground/mountainside_diff.webp","/ground/mountainside_nor_gl.webp"]];function wo(e,t){const[o,s]=of[t],n=e.texture(o),i=e.texture(s,!0);n.flipY=i.flipY=!1;const a=new yt({map:n,normalMap:i,vertexColors:!0,normalScale:new gt(.87,.87),roughness:.98-.32*e.climate.wetness,envMapIntensity:.35,side:t<2||t===4?nt:vn});return a.onBeforeCompile=r=>{ft(r,e,.71),Rt(r,e,.81),r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float lum=dot(diffuseColor.rgb,vec3(.3,.55,.15));
      vec3 cool=vec3(.82,.92,1.02)*lum;
      float moss=smoothstep(.002,.047,diffuseColor.g-diffuseColor.b*1.14);
      diffuseColor.rgb=mix(cool,diffuseColor.rgb,.24+.53*moss);
      diffuseColor.rgb*=.87+clamp(lum*1.35,.03,.52);
    `)},a}function Xo({pos:e,norm:t,col:o,uv:s,idx:n}){const i=new qt;return i.setAttribute("position",new dt(e,3)),i.setAttribute("normal",new dt(t,3)),i.setAttribute("color",new dt(o,3)),i.setAttribute("uv",new dt(s,2)),i.setIndex(new dt(n,1)),i.computeBoundingSphere(),i}function sf(e,t){const o=new Uint16Array(e.length),s=new Set;let n=0;for(let i=0;i<e.length;i+=3){const a=t[e[i]],r=t[e[i+1]],f=t[e[i+2]],l=Math.min(a,r,f),h=Math.max(a,r,f),c=(l*65536+(a+r+f-l-h))*65536+h;a===r||r===f||a===f||s.has(c)||(s.add(c),o[n++]=e[i],o[n++]=e[i+1],o[n++]=e[i+2])}return o.subarray(0,n)}function nf(e){const{pos:t}=e,o=new Map,s=new Set,n=[];for(let l=0;l<t.length;l+=3){const h=[t[l],t[l+1],t[l+2]].map(c=>Math.round(c*16384)).join(",");o.has(h)||o.set(h,o.size),n.push(o.get(h))}const i=e.idx=sf(e.idx,n);function a(l,h){const c=Math.min(l,h)*65536+Math.max(l,h);s.has(c)?s.delete(c):s.add(c)}for(let l=0;l<i.length;l+=3){const h=n[i[l]],c=n[i[l+1]],u=n[i[l+2]];a(h,c),a(c,u),a(u,h)}const r=new Set;for(const l of s)r.add(Math.floor(l/65536)),r.add(l%65536);const f=n.flatMap((l,h)=>r.has(l)?[h*3]:[]);return n.map((l,h)=>{if(r.has(l))return 1;const c=t[h*3],u=t[h*3+1],d=t[h*3+2];let p=.435**2;for(const m of f)p=Math.min(p,(c-t[m])**2+(u-t[m+1])**2+(d-t[m+2])**2);return 1-$(.011,.435,Math.sqrt(p))})}function af(e){const{track:t,stones:o,ground:s}=e,n=et(88245),i=t.width*.5,a=[o[0],o[1],o[9]].map(h=>({...h})),r=a.map(nf),f=[0,1,4].map(h=>wo(e,h)),l=new Map;for(let h=-29;h<t.length+48;h+=2.9+n()*5.6){const c=e.forest?n()<.52?-1:1:-Wo(h),u=E(h*.014,3);if(!(u<.21))for(let d=0;d<(e.forest?2:3);d++){if(n()>[.91,.73,.45][d]*it(u+.38))continue;const p=i+[4.74,11.3,25.9][d]+n()*[2.62,7.3,24][d],m=X(t.sample(h),p*c);if(e.cascade?.clear(m.x,m.z,[4,7,14][d])||e.forest&&(e.plots?.clear(m.x,m.z,4)||e.creek?.clear(m.x,m.z)))continue;const g=e.nearest(m.x,m.z),v=g.d-i-1.6;if(v<1.6)continue;const x=d?3:1.6,w=(s(m.x+x,m.z)-s(m.x-x,m.z))/(2*x),y=(s(m.x,m.z+x)-s(m.x,m.z-x))/(2*x),b=Math.hypot(w,y);if(b<(e.forest?.35:.52))continue;const z=w/b,M=y/b,S=Math.min(v*1.12,[5.8,11,19][d])*(.66+.48*n()),C=.81+n()*.31,_=n(),k=_<.33?0:_<.62?1:2,P=Math.floor(h/71)*a.length+k;l.has(P)||l.set(P,{pos:[],col:[],uv:[],idx:[],type:k});const A=l.get(P),D=A.pos.length/3,F=a[k],T=(n()-.5)*.53,R=.62+.42*n(),j=Math.abs(z*g.dx+M*g.dz)/(g.d||1),L=Math.min(S,v*.885)*(e.forest?.73:1);if(e.control?.clear(m.x,m.z,L+1.15))continue;const q=1/Math.sqrt(1+b*b),U=b*q,B=L*(1.17*q+.5*U);if(Math.sqrt(Math.max(0,1-j**2))*L+B>v+.73)continue;const V=F.extent[1]/F.extent[0],Y=F.extent[2]/F.extent[0],I=[.505,.37,.14][k],N=Math.sqrt(1-I*I),O=[.065,.016,-.16][k],G=s(m.x,m.z),W=Math.cos(T),H=Math.sin(T),J=e.alpine&&E(m.x*13,m.z*17)>.5,st=e.alpine?.74+E(m.x*.62,m.z*.76)*.62:1,Z=e.alpine?.44+E(m.x*.327,m.z*.553)*.86:1,lt=e.alpine?(E(m.z*2.7,m.x*4.8)-.5)*.6:0;for(let ct=0;ct<F.pos.length;ct+=3){const wt=F.pos[ct],ht=F.pos[ct+1],Pt=F.pos[ct+2],St=(ht*V*N-Pt*Y*I)*C*st,Ot=r[k][ct/3],bt=1-Math.abs(wt-lt),ee=L*((Pt*Y*N+ht*V*I+O)*(Z+bt*lt)-.17*Ot),Bt=L*(St*W+wt*H),We=L*(wt*W-St*H)*(J?-1:1),kt=Bt*q-ee*U,Gt=m.x-M*We+z*kt,Yt=m.z+z*We+M*kt,So=s(Gt,Yt),dr=.82*(G+Bt*U+ee*q-So)+.18*ee*Math.min(1.8,1/q),Xn=So+dr*(1-Ot)-Ot*L*.062-.05;A.pos.push(Gt,Xn,Yt);const eo=F.col[ct]*R*(.81+.19*ht)*(.97-.44*Ot)*(.61+.39*$(0,.33,Xn-So));if(e.forest){const Ns=it((E(Gt*.63+Pt*.87,Yt*.61)-.24)*2.3);A.col.push(eo*(.63-.15*Ns),eo*(.66+.11*Ns),eo*(.58-.36*Ns))}else A.col.push(eo*.98,eo,eo*1.09)}if(A.uv.push(...F.uv),J)for(let ct=0;ct<F.idx.length;ct+=3)A.idx.push(D+F.idx[ct],D+F.idx[ct+2],D+F.idx[ct+1]);else for(const ct of F.idx)A.idx.push(D+ct)}}for(const h of l.values()){const c=new ot(ut(h.pos,h.idx,h.col,h.uv),f[h.type]);c.castShadow=c.receiveShadow=!0,c.layers.enable(pt),c.name="Rock face",e.course?.stone.addMesh(c.geometry),e.put(c,324,!1,98)}}function rf(e){const{track:t,alpine:o,forest:s,stones:n}=e;if(e.andes)return;(o||s)&&af(e);const i=et(3571),a=t.width*.5,r=o?[2,3,7]:[3,4,5,6,7,8],f=wo(e,3),l=r.map(h=>new Jt(e,Xo(n[h]),h===2?wo(e,2):f,h===2?230:103,h===2?95:59,h===2));for(let h=-22;h<t.length+18;h+=.44+i()*(o?1.67:2.2)){const c=t.sample(h),u=o?(i()<.8?-1:1)*Wo(h):i()<.5?-1:1,d=E(h*.051,u*27);if(i()>(.22+d)*(o?1:s?.92:.43))continue;const p=o&&i()<.25,m=a+1.26+(p?1.58+i()*8.1:i()**1.56*5.7);if(t.gallery&&h>t.gallery[0]-2&&h<t.gallery[1]+2&&m<7.3)continue;const g=p?.63+i()**1.7*2.7:(.058+i()**2*.56)*(s?1.31:1),v=X(c,u*m),x=p?e.nearest(v.x,v.z).d:m,w=Math.min(g,(x-a-.91)*.54);if(w<.06)continue;const y=w*(.37+i()*.45),b=e.ground(v.x,v.z),z=Q(o?14738914:12239242,.64+i()*.64),M=p?0:Math.floor(i()*(r.length-(o?1:0)))+(o?1:0),S=i()*.54-.27,C=i()*rt,_=i()*.72-.36,k=w*(.73+.56*i()),P=Math.max(.31,w*.57),A=Math.hypot(e.ground(v.x+P,v.z)-b,e.ground(v.x,v.z+P)-b)/P;if(A>1.17)continue;const D=$(.19,1.24,A);if(!l[M].add(v.x,b-(.09+.45*D)*y,v.z,S,C,_,w,y,k,z.multiplyScalar(1-.24*D))||!e.course||y<.078)continue;const T=b-(.09+.45*D)*y,R=T+y-b;e.course.stone.addStone(v.x,T,v.z,w,y,k,C),R>.399&&e.course.post({x:v.x,y:b-.12,z:v.z},.73*Math.min(w,k),.12+R,"rock")}for(const h of l)h.finish()}function cf(e){const t=[],o=[],s=[],n=[],i=et(1276);for(const u of e.hamlet.sites)if(!(!u.chimney||u.seed<.61))for(let d=0;d<32;d++){const p=t.length/3,m=(d+.5*i())/32,g=i(),v=.73+.54*i();for(const[x,w]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(...u.chimney),o.push(x,w),s.push(m,g,v);n.push(p,p+1,p+2,p,p+2,p+3)}if(!t.length)return;const a=ut(t,n,null,o);a.setAttribute("parcel",new Mt(s,3)),a.boundingSphere.radius+=28;const r=128,f=new Uint8Array(r*r);for(let u=0;u<r;u++)for(let d=0;d<r;d++)f[u+d*r]=Math.round(255*(.56*E(u/16,d/16,7)+.33*E(u/8,d/8,15)+.11*E(u/4,d/4,31)));const l=new It(f,r,r,zo);l.wrapS=l.wrapT=Ht,l.magFilter=Ct,l.minFilter=te,l.generateMipmaps=!0,l.needsUpdate=!0;const h=new zt({uniforms:{billows:{value:l},wind:{value:e.climate.wind},clock:e.lampUniforms.rainClock},depthWrite:!1,transparent:!0,vertexShader:`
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
    `}),c=new ot(a,h);c.renderOrder=2,c.name="Hearths",e.group.add(c)}let nn;async function lf(){return nn||(nn=On(await _e("/topography/yard.bin","Missing courtyard objects"))),nn}function Ii(e,t,o){const s=e.ground(t.x,t.z);return Ho(e.details,{x:t.x,z:t.z,y:s,heading:o,cos:Math.cos(o),sin:Math.sin(o)})}function ff(e,t,o){const s=Ii(e,t,t.heading),{box:n,face:i,beam:a,at:r}=s,f=5979693,l=8478790,h=2696737;e.course?.box(r(0,-.55,0),1.46,1.21,1.45,t.heading,"stone"),n(0,.08,0,1.24,1.25,1.21,6906454),n(0,.73,0,1.16,.11,1.12,2367772);for(const c of[-1,1]){n(0,.796,c*.538,1.445,.164,.292,l),n(c*.578,.796,0,.293,.165,.79,l),n(c*.735,1.217,0,.143,2.81,.173,f),n(c*.735,1.667,0,.18,.262,.241,h),n(c*.735,2.301,0,.135,.142,1.431,l);for(const u of[-1,1])a([c*.735,1.947,0],[c*.735,2.32,u*.474],.078,.075,f),a([c*.735,2.81,0],[c*.735,2.21,u*.812],.112,.103,f);i([-1.07,2.203,c*.894],[1.07,2.203,c*.894],[1.07,2.88,0],[-1.07,2.88,0],5853257),n(0,2.16,c*.882,2.143,.106,.08,f)}n(0,2.87,0,2.198,.115,.149,l),n(0,1.66,0,1.92,.133,.137,l),n(.946,1.53,0,.064,.34,.052,h),n(1.054,1.389,0,.267,.059,.058,l);for(let c=0;c<7;c++)n(.148-c*.03,1.66,0,.025,.165,.165,10783582);a([-.042,1.66,.08],[-.045,.76,.08],.021,.021,11638895),o(1,r(-.32,.865,.49),t.heading+.23,.92,1.16)}function hf(e){e.lampUniforms&&cf(e);const t=[];if(e.yards){const n=e.texture("/ground/courtyard.webp");n.flipY=!1;const i=new xt({map:n,side:nt,alphaTest:.32,vertexColors:!0,alphaToCoverage:!0});i.name="Courtyard objects",i.onBeforeCompile=r=>ft(r,e,1.24);const a={...e,hamlet:null};for(const r of e.yards)t.push(new Jt(a,Xo(r),i,94,83,!0))}function o(n,i,a,r,f=1){const l=e.yards?.[n];if(!l)return;const[h,c,u]=l.extent.map(d=>d*r/2e3);t[n].add(i.x,i.y+c,i.z,0,-a,0,h,c,u,Q(16775663,f))}function s(n,i=.026){return n.y=e.ground(n.x,n.z)-i,n}for(const n of e.hamlet.sites){if(n.well&&ff(e,n.well,o),!t.length)continue;const i=et(n.s*341),{at:a}=Ho(e.details,n),r=n.seed>.51?-1:1;if(n.barn){if(n.seed<.69){const c=n.kind==="stable"?n.a*.53:n.a-.82;o(2,s(a(r*c,0,n.b+.68)),i()*rt,.96+.17*i(),1.42),i()>.65&&o(2,s(a(r*c,0,n.b+1.55)),i()*rt,.922,1.14)}(n.kind==="stable"||n.seed>.49)&&o(0,s(a(-r*(n.a+1.16),0,n.b-.78),.056),n.heading+.36*i(),.91+.18*i(),1.67);continue}if(!n.present)continue;const f=Wn(e.track,n),l=Ii(e,f.point,f.heading),h=n.kind==="church"?9:n.seed<.54?0:4;for(let c=0;c<h;c++){const d=(c%2?1:-1)*(3.74+Math.floor(c*.5)*.51+.067*i()),p=s(l.at(d,0,.37+.091*i()));e.nearest(p.x,p.z).d>4.78&&o(4,p,rt*i(),2.13+.65*i(),1.52+.71*i())}if(n.kind!=="church"){if(n.kind==="gallery"||n.kind==="glazed"||n.seed<.27){const c=n.kind!=="dairy"&&n.kind!=="lime";for(const u of[-1,1]){const d=s(a(u*1.52,0,n.b+(c?1.86:.693)),.022),p=1.46+.47*i();o(3,d,i()*rt,p,1.25),d.y+=.179*p,o(4,d,i()*rt,1.58*p,2.4)}}i()<.67&&o(1,s(a(n.a+.49,0,n.b+.356)),i()*rt,1.02,1.34)}}for(const n of t)n.finish()}const Sn=[14012335,13356223,13942947,12175300,15261646,12437414],Cn=[9323823,7682864,8802618,6249043,8209969];class Pn extends Us{constructor(t){super(t),this.finishes=new Map;const o=(n,i,a,r,f=null)=>{const l=n==="pane"?new yt({vertexColors:!0,side:nt,roughness:.146,metalness:.37,envMapIntensity:.81}):new xt({vertexColors:!0,side:nt,map:r,normalMap:f,normalScale:new gt(.77,.77)});l.name=n,l.onBeforeCompile=h=>{ft(h,t,.71),Rt(h,t,.26),t.forest||(h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
          outgoingLight+=diffuseColor.rgb*vec3(.078,.088,.103);
          #include <opaque_fragment>
        `))};for(const[h,c]of a)this.finishes.set(h,{type:n,scale:i,mat:l,tint:c})};t.forest||(o("plaster",3.1,Sn.map(n=>[n,Q(n,1.96)]),t.texture("/ground/white_plaster_02_diff.webp")),o("thatch",2.45,[[Wt,Q(16772545,1.77)]],t.texture("/ground/thatch_roof_angled_diff.webp"),t.texture("/ground/thatch_roof_angled_nor_gl.webp",!0)),o("gate",1.98,[[Ss,Q(15454898,1.38)]],t.texture("/ground/wooden_gate_diff.webp"),t.texture("/ground/wooden_gate_nor_gl.webp",!0)),o("ceramic",3.09,[[Io,Q(16180955,1.1)]],t.texture("/ground/clay_roof_tiles_03_diff.webp"),t.texture("/ground/clay_roof_tiles_03_nor_gl.webp",!0)),o("tile-old",2.47,[[xo,Q(16767939,1.56)]],t.texture("/ground/roof_tiles_14_diff.webp")),o("pane",2,[[we,Q(we,.59)]],null)),o("stone",3.05,[6906454,7696225,10585459].map(n=>[n,Q(14998988)]),t.texture("/ground/old_stone_wall_diff.webp")),o("tile",2.45,Cn.map((n,i)=>[n,Q([16773598,13942712,15848372,15192776,16047820][i])]),t.texture("/ground/clay_roof_tiles_diff.webp"),t.texture("/ground/clay_roof_tiles_nor_gl.webp",!0)),o("shingle",2.5,[[5853257,Q(16244414)],[3683120,Q(13220781)],[6249043,Q(16445152)]],t.texture("/ground/roof_slates_02_diff.webp")),o("wood",1.85,[6570545,5321765,6636846,8478790,5979693,6177843,4402468,5912873,6508861,4548181,6566697,7630178,6577748,6116936].map(n=>[n,Q(n,5.9).lerp(Q(15194310),.42)]),t.texture("/ground/weathered_brown_planks_diff.webp"),t.texture("/ground/weathered_brown_planks_nor_gl.webp",!0))}face(t,o,s,n,i){const a=this.finishes.get(i);if(!a)return this.w.details.face(t,o,s,n,i,this.active);const r=a.type+":"+Math.floor(t.x/360)+":"+Math.floor(t.z/360);this.buckets.has(r)||this.buckets.set(r,{pos:[],col:[],idx:[],uv:[],mat:a.mat});const f=this.buckets.get(r),{pos:l,col:h,idx:c,uv:u}=f,d=l.length,p=o.clone().sub(t).cross(s.clone().sub(t)).normalize(),m=new K(p.z,0,-p.x).normalize();m.lengthSq()||m.set(1,0,0);const g=p.cross(m);g.y<0&&g.negate();const v=Math.sin(t.z*.58+t.x*.7),x=(y,b)=>{const z=y.clone().sub(t),M=b*(.93+.07*v);l.push(y.x,y.y,y.z),u.push(z.dot(m)/a.scale+v,z.dot(g)/a.scale),h.push(a.tint.r*M,a.tint.g*M,a.tint.b*M)};let w=l.length/3;if(n&&o.y-t.y>2.5&&(a.type==="plaster"||a.type==="wood"))for(const[y,b]of[[0,.5],[.13,1],[.8,1],[.94,.72],[1,.36]])x(t.clone().lerp(o,y),b),x(n.clone().lerp(s,y),b),y<1&&c.push(w,w+2,w+3,w,w+3,w+1),w+=2;else{const y=a.type==="wood"||a.type==="stone"?.61:.91;x(t,y),x(o,o.y>t.y?1:y),x(s,1),c.push(w,w+1,w+2),n&&(x(n,n.y>t.y?1:y),c.push(w,w+2,w+3))}this.active&&Ve(f,this.active,d,l.length)}finish(){for(const t of this.buckets.values()){const o=new ot(ut(t.pos,t.idx,t.col,t.uv),t.mat);Ne(o,t),o.layers.enable(pt),o.name="Building • "+t.mat.name,o.castShadow=o.receiveShadow=!0,this.w.put(o,this.w.forest?this.w.range:955)}this.buckets.clear()}}function Ei(e,t,o){const s=e.details,n=Math.cos(o),i=Math.sin(o),a=(l,h,c)=>new K(t.x+n*l-i*c,t.y+h,t.z+i*l+n*c),r=(l,h,c,u,d,p,m)=>s.box(a(l,h,c),u,d,p,o,m);function f(l,h,c,u,d,p=0){const m=h*.5,g=c*.5,v=a(0,l+u,-g+p),x=a(0,l+u,g-p);for(const w of[-1,1]){const y=a(w*m,l,g),b=a(w*m,l,-g);s.face(y,b,v,x,d),s.beam(y,b,.16,.17,3679257),s.beam(y,x,.15,.13,4861217),s.beam(b,v,.15,.13,4861217),s.face(a(-m,l,w*g),a(m,l,w*g),w>0?x:v,null,p===0?5912873:d)}s.beam(v,x,.15,.16,d)}return{at:a,box:r,roof:f}}function uf(e,t,o){const s=e.rand,{box:n,roof:i,at:a}=Ei(e,t,t.heading),r=o?6570545:e.forest?8478790:Sn[Math.floor(s()*Sn.length)],f=o?5853257:e.forest?3683120:Cn[Math.floor(s()*Cn.length)],l=3.1+s()*1.4,h=3.24+s()*2.2,c=(o?3.7:3.26)+s()*.8;if(e.course?.box(a(0,-2.48,0),2*l+.13,2*h+.13,c+2.48,t.heading,"timber"),n(0,-.96,0,2*l+.13,3.04,2*h+.13,6906454),n(0,c/2+.24,0,2*l,c-.48,2*h,r),i(c,2*l+1.22,2*h+1.34,l*(.76+s()*.32),f,o?.28:s()>.4?.08:2.41),o){for(let v=0;v<2;v++){const x=v?1:-1;n(x*.97,1.79,h+.055,1.89,2.88,.124,5321765),e.details.beam(a(x*.12,.58,h+.14),a(x*1.76,3.1,h+.14),.106,.094,8411707)}for(const v of[-1,1]){n(v*2.02,1.8,h+.085,.19,3.38,.22,4402468);for(const x of[.78,2.95])n(v*1.61,x,h+.19,.68,.069,.032,2631200);for(const x of[-h,-h*.45,0,h*.45,h])n(v*l,c*.5,x,.21,c,.18,5321765)}n(0,3.42,h+.08,4.52,.25,.23,4402468);return}n(-l*.57,c+1.43,-h*.48,.6,3.85,.56,10585459),n(-l*.57,c+3.36,-h*.48,.74,.18,.68,6568226),n(0,1.51,h+.06,1.17,2.15,.16,4402468),n(0,1.98,h+.16,.77,.66,.05,4149588);const u=s()>.45?4548181:6566697,d=e.forest||l>3.64,p=d?l+.41:1.04,m=d?1.79:1.05,g=e.details;g.face(a(-p,2.8,h+m),a(p,2.8,h+m),a(p,3.24,h-.02),a(-p,3.24,h-.02),f),n(0,2.76,h+m,p*2+.04,.155,.135,5321765),n(0,2.78,h+m+.082,p*2+.1,.079,.065,3619897),d&&n(0,.01,h+.78,2*l+.11,.72,1.57,6906454),n(0,c-.19,0,2*l+.12,.11,2*h+.1,14604231),n(0,.61,0,2*l+.15,.125,2*h+.16,10195325);for(const v of[-1,1]){const x=v*(p-.36);if(g.beam(a(x,3.17,h),a(x,2.71,h+m),.102,.1,5321765),d){for(const y of[x,v*.94])n(y,1.55,h+m-.32,.145,2.46,.145,6636846),n(y,2.57,h+m-.32,.23,.165,.22,6636846);n((x+v*.94)/2,1.17,h+m-.32,Math.abs(x)-.94,.118,.145,5321765);for(let y=1;y<11;y++)n(v*(.94+(Math.abs(x)-.94)*y/11),.75,h+m-.32,.107,.82,.057,6636846)}else g.beam(a(x,2.29,h),a(x,2.83,h+m*.8),.095,.095,5321765);const w=v*l*.63;n(w,1.99,h+.05,1.43,1.56,.12,14802120),n(w,1.99,h+.13,1.26,1.39,.06,3229259),n(w,1.99,h+.18,.088,1.42,.041,15327698),n(w,2.22,h+.18,1.28,.074,.04,15327698),n(w,1.18,h+.13,1.68,.125,.31,13287851),n(w,2.83,h+.1,1.6,.09,.21,14802120);for(const y of[-1,1]){n(w+.98*y,2,h+.072,.49,1.55,.09,u);for(const b of[1.43,2.51])n(w+.98*y,b,h+.136,.48,.074,.04,3879977)}n(v*(l+.11),c/2,h-.18,.096,c,.096,5526608),n(v*(l+.62),c,h*.015,.118,.125,2*h+1.36,4473921);for(let y=-1;y<2;y++)n(v*(l+.06),2,y*h*.62,.13,1.49,1.27,14604231),n(v*(l+.14),2,y*h*.62,.068,1.28,1.13,2965313),n(v*(l+.18),2,y*h*.62,.045,1.31,.087,14209206),n(v*(l+.18),2.22,y*h*.62,.045,.066,1.14,14209206),n(v*(l+.14),1.22,y*h*.62,.3,.11,1.46,11182477)}n(0,.35,h+.47,1.8,.24,.92,9734008),n(0,.18,h+(d?1.72:.8),2,.19,.99,9405047)}function df(e,t){const{box:o,roof:s,at:n}=Ei(e,t,t.heading),i=e.details,a=5979693,r=3683120;o(0,-.78,0,8.52,3.54,16.3,7696225),o(0,3.45,0,8.24,5.25,16,a);for(let l=0;l<8;l++)o(0,1.1+l*.59,0,8.36,.1,16.09,4139552);s(5.85,10.8,18,5.42,r,2.25);for(const l of[-1,1])for(let h=0;h<5;h++){const c=l*4.29,u=-6.38+h*3;o(c,3.56,u,.11,2.28,1.16,11241316),o(c+l*.09,3.56,u,.12,2.06,1,2238244),o(c+l*.16,3.56,u,.064,2.08,.08,11572329),o(c+l*.16,3.94,u,.064,.08,1.02,11572329)}o(0,6.17,6.2,4.4,11.9,4.4,6177843),o(0,12.25,6.2,5.74,.3,5.74,3547420),o(0,12.02,6.2,5.21,.17,5.21,6636846),o(0,13.07,6.2,4.95,.11,4.95,8478790),o(0,14.48,6.2,5.51,.22,5.51,6636846),o(0,2.52,8.48,2.17,3.32,.19,4402468),o(0,4.39,8.55,2.74,.23,.27,8478790);for(const l of[-1,1]){o(l*1.17,2.52,8.55,.19,3.61,.27,8478790);for(let h=-6;h<=6;h++)o(l*2.39,12.74,6.2+h*.36,.08,.72,.08,6636846),o(h*.36,12.74,6.2+l*2.39,.08,.72,.08,6636846)}o(0,13.43,6.2,4.1,2.18,4.13,2236184);for(let l=-1;l<=1;l++)for(let h=-1;h<=1;h++)o(2.28*l,13.46,6.2+h*2.28,.19,2.31,.19,10846810);const f=(l,h,c,u,d)=>{const p=n(l,h+d,c);for(let m=0;m<8;m++){const g=m*rt/8,v=g+rt/8;i.face(n(l+Math.cos(g)*u,h,c+Math.sin(g)*u),n(l+Math.cos(v)*u,h,c+Math.sin(v)*u),p,null,r)}};f(0,14.55,6.2,4.66,2.22),f(0,15.2,6.2,2.47,11.8);for(const l of[-1,1])for(const h of[-1,1])f(l*2.17,15.04,6.2+h*2.17,.73,3.38);o(0,27.42,6.2,.13,1.83,.13,12560501),o(0,27.78,6.2,1.34,.13,.13,12560501)}function pf(e,t,o,s){const n=e.details,i=e.track,a=s*(i.width/2+2.85);let r;for(let f=t;f<=o;f+=2.92){const l=i.sample(f),h=X(l,a);h.y=e.ground(h.x,h.z);const c=1.04+e.rand()*.23;if(n.active=r?e.course?.panel(r,h,c):e.course?.post(h,.083,c,"wood",12,330),n.box([h.x,h.y+.46,h.z],.146,c+.28,.143,l.heading,6636846),r){if(o-t<20&&Math.sin(t*.351)>-.45)for(let u=1;u<13;u++){const d=r.clone().lerp(h,u/13);d.y+=.46,d.x-=s*Math.cos(l.heading)*.075,d.z-=s*Math.sin(l.heading)*.075,n.box(d,.059,1.11+.046*Math.sin(f+u*23),.156,l.heading,6636846)}for(const u of[.45,.9]){const d=new K(0,u,0);n.beam(r.clone().add(d),h.clone().add(d),.066,.136,8478790)}}n.active=null,r=h}}function gs(e,t,o,s){const n=e.details;let i;for(let a=t;a<o;a+=38){if(e.hamlet)for(let c=0;c<5;c++){const u=X(e.track.sample(a),s*7.04);if(!e.hamlet.clear(u.x,u.z,1.25))break;a+=1.75}const r=e.track.sample(a),f=X(r,s*7.04);f.y=e.ground(f.x,f.z);const l=7.1+e.rand()*.4;e.course?.post(f,.132,l,"timber"),n.box([f.x,f.y+l*.5-.3,f.z],.225,l+.74,.212,r.heading,6508861),n.box([f.x,f.y+l-.48,f.z],2.42,.15,.14,r.heading,5654847);const h=[];for(const c of[-1,0,1]){const u=X({...r,...f,bank:0},c,l-(c?.28:0));if(n.box(u,.175,.28,.138,r.heading,6651255),h.push(u),!i)continue;const d=i[c+1],p=[d];for(let m=1;m<=12;m++){const g=d.clone().lerp(u,m/12);g.y-=Math.sin(m/12*Math.PI)*.82,p.push(g)}e.cables.run(p,.021)}i=h}}function Wi(e){const o=new Uint8Array(262144);for(let n=0;n<o.length;n+=4)o.set([108,77,46,255],n);for(let n=0;n<10600;n++){const i=e()*256,a=e()*256,r=.57*Math.sin(rt*(3*i+2*a)/256)+.4*Math.cos(rt*5*i/256),f=8+e()*41,l=r+(e()-.5)*(n>8700?3.7:1.04),h=Math.sin(l),c=Math.cos(l),u=e()-.5,d=91+e()*154,p=d,m=d*.81+e()*12-5,g=d*.56+e()*17-9;for(let v=0;v<f;v++){const x=v/f,w=Math.floor(i+(h+u*x)*v)&255,b=((Math.floor(a+c*v)&255)*256+w)*4,z=.42+.47*Math.sin(x*Math.PI);o[b]+=(p-o[b])*z,o[b+1]+=(m-o[b+1])*z,o[b+2]+=(g-o[b+2])*z}}const s=new It(o,256,256);return s.colorSpace=$t,s.wrapS=s.wrapT=Ht,s.magFilter=Ct,s.minFilter=te,s.generateMipmaps=!0,s.needsUpdate=!0,s}function mf(e){const t=et(391),o=Wi(t),s=[[1.24,-.45],[1.63,.18],[1.72,.45],[1.61,.62],[1.75,.7],[1.69,1.02],[1.57,1.28],[1.65,1.32],[1.46,1.68],[1.32,1.97],[1.38,2.01],[1.23,2.26],[1,2.63],[.87,2.86],[.92,2.91],[.67,3.17],[.4,3.48],[.2,3.67],[0,3.73]],n=[],i=[],a=[],r=[],f=32;for(let c=0;c<s.length;c++){const[u,d]=s[c];for(let p=0;p<=f;p++){const m=rt*(p%f)/f,g=.042*Math.sin(5*m+d)+.029*Math.cos(11*m-d*2)+.031*Math.sin(17*m+5*d),v=u*(1+g),x=d+u*(.047*Math.sin(3*m+1.6*d)+.024*Math.sin(9*m-d)),w=(.85+g*1.6)*(c<2?.36:c===2?.71:[3,6,9,13].includes(c)?.64:1),y=n.length/3;if(n.push(Math.sin(m)*v+.094*Math.sin(d*1.7),x,Math.cos(m)*v*.94),a.push(w,w,w*(c<4?.81:1)),r.push(p/f*5,x*.77),p<f&&c<s.length-1){const b=y+f+1;i.push(y,y+1,b,b,y+1,b+1)}}}for(let c=0;c<450;c++){const u=[2,4,5,7,8,10,11,14,15][Math.floor(t()*9)],d=rt*t(),p=Math.sin(d),m=Math.cos(d),[g,v]=s[u],x=n.length/3,w=g*(1+.042*Math.sin(5*d+v)+.029*Math.cos(11*d-v*2)+.031*Math.sin(17*d+5*v)),y=v+g*(.047*Math.sin(3*d+1.6*v)+.024*Math.sin(9*d-v)),b=.013+.061*t(),z=.08+t()*.26,M=t(),S=t(),C=(t()-.5)*.24;for(const[_,k,P,A]of[[-b,-.066,.07,.63],[C,.19,-z,1.1],[b,-.066,.07,.73]])n.push(p*(w+k)+m*_+.094*Math.sin(v*1.7),y+P,m*(w+k)*.94-p*_),r.push(M+_,S+P),a.push(A,A,A);i.push(x,x+1,x+2)}const l=ut(n,i,a,r),h=new xt({map:o,bumpMap:o,bumpScale:.004,vertexColors:!0,side:nt});return new Jt(e,l,h,340,155,!0)}function gf(e){const{track:t,rand:o,details:s}=e,n=mf(e);for(let i=25;i<t.length;i+=11+o()*30){const a=t.sample(i),r=X(a,(o()>.5?-1:1)*(14+o()*66));if(e.nearest(r.x,r.z).d<9||e.hamlet?.clear(r.x,r.z,2.4)||e.buildings.some(d=>(r.x-d.x)**2+(r.z-d.z)**2<d.r*d.r))continue;const f=e.ground(r.x,r.z),l=.7+o()*.62,h=l*(1+.14*Math.sin(r.x)),c=o()*rt,u=Q(16774879,.84+.34*o());e.hamlet?.rails.clear(r.x,r.z,2.4*l)||(n.add(r.x,f-.17,r.z,0,c,0,h,l,h,u),s.box([r.x,f+2.37*l,r.z],.096,4.79*l,.096,0,6570020))}n.finish()}function vf(e){for(const t of e.hamlet.sites)e.buildings.push({x:t.x,z:t.z,r:Math.hypot(t.a,t.b)+.91}),e.course?.box({...t,y:t.y-2.2},2*t.a,2*t.b,6,t.heading,t.barn?"timber":"concrete"),t.kind==="church"?df(e,t):q2(e,t);tf(e),hf(e);for(const[t,o,s]of[[26,378,1],[522,936,-1],[1053,1284,-1],[1553,1796,1],[1796,2067,1],[2209,2542,-1]])gs(e,t,o,s);for(const[t,o,s]of[[377,438,-1],[918,980,-1],[1418,1521,1],[2038,2086,-1]])pf(e,t,o,s);W2(e),gf(e)}function xf(e){const t=new Pn(e),o={...e,details:t};for(const s of e.plots.sites){if(s.kind!=="cabin")continue;const n={...s,heading:s.heading+Math.sign(s.side)*Math.PI*.5};e.buildings.push({x:s.x,z:s.z,r:7}),uf(o,n,s.s===117||s.s===2090)}t.finish()}function bf(e){if(e.buildings=[],e.andes){e.survey&&P2(e);return}if(e.steppe){gs(e,-122,712,-1),gs(e,861,1503,1),gs(e,2504,3549,1),G2(e,Wi(et(472)));const t=new Pn(e);V2(e,t),t.finish()}else if(e.forest)xf(e);else if(e.hamlet){const t=new Pn(e);vf({...e,details:t}),t.finish()}}function yf(e){const{track:t,details:o}=e,[s,n]=t.gallery,i=et(7429),a=[],r=[],f=[],l=[],h=(C,_,k)=>X(t.sample(C),_,k),c=C=>5.26+C*.062,u=Math.round((n-s)/6),d=(n-s)/u,p=(C,_,k,P,A,D,F)=>o.box(h(C,_,k),P,A,D,t.sample(C).heading,F),m=(C,_,k,P,A)=>o.beam(h(...C),h(..._),k,P,A),g=(C,_,k,P,A=1,D=[.99,1.04,1.11])=>{const F=h(...C),T=h(..._),R=h(...k),j=h(...P),L=a.length/3,q=.215+i()*.054,U=T.distanceTo(F)*q,B=j.distanceTo(F)*q,V=i(),Y=i();for(const[I,N]of[F,T,R,j].entries()){const O=(typeof A=="number"?A:A[I])*(.91+.14*i());f.push(O*D[0],O*D[1],O*D[2]),a.push(N.x,N.y,N.z)}l.push(V,Y,V+U,Y,V+U,Y+B,V,Y+B),r.push(L,L+1,L+2,L,L+2,L+3)},v=(C,_,k,P,A=!0)=>{const D=k.map(T=>[C,...T]),F=k.map(T=>[_,...T]);for(let T=0;T<k.length;T++){const R=(T+1)%k.length;g(D[T],F[T],F[R],D[R],P[T])}A&&(g(...D,.79),g(...F,.75))},x=5986128,w=3946804,y=10773293;for(let C=0;C<u;C++){const _=s+C*d,k=_+d,P=C===0||C===u-1,A=(_+k)*.5;e.course?.box(h(A,5.775,-1),1.35,d+.02,6.6,t.sample(A).heading,"concrete"),v(_,k,[[-6.33,c(-6.33)],[7.38,c(7.38)],[7.38,c(7.38)+.57],[-6.33,c(-6.33)+.57]],[[.55,.55,.084,.084],.74,.94,.71],P),v(_,k,[[-6.34,5.34],[-6.09,5.34],[-6.09,5.65],[-6.34,5.65]],[.44,.73,1.2,.82],P);const D=[_,_+.47,(_+k)*.5,k-.47,k],F=5.1,T=[-.58,.19,.64,2.1,4.35,c(F)],R=[.087,.23,.46,.51,.29,.098];for(let j=0;j<4;j++)for(let L=0;L<5;L++){const q=(U,B)=>R[B]*(.42+$(0,1.87,Math.min(D[U]-_,k-D[U]))*.7)*(1+1.23*(1-$(0,6,Math.min(D[U]-s,n-D[U]))));g([D[j+1],F,T[L]],[D[j],F,T[L]],[D[j],F,T[L+1]],[D[j+1],F,T[L+1]],[q(j+1,L),q(j,L),q(j,L+1),q(j+1,L+1)],L===1?[.95,1.04,.87]:void 0)}g([_,6.45,-1],[k,6.45,-1],[k,6.45,c(6.45)],[_,6.45,c(6.45)],.79),v(_,k,[[4.68,-.3],[5.16,-.3],[5.16,.135],[4.68,.125]],[.2,.2,.43,.32],P),v(_,k,[[-5.98,-1.62],[-5.29,-1.62],[-5.29,.19],[-5.98,.19]],[.2,.48,.73,.68],P),m([_,4.635,.008],[k,4.635,.008],.094,.035,2170394),m([_,5.097,.58],[k,5.097,.58],.012,.025,2368290);for(const j of[2.83,2.95])m([_,5.01,j],[k,5.01,j],.072,.075,i()<.36?4797226:x);p(_+3,5.024,2.893,.157,.29,.062,w);for(let j=0;j<6;j++){const L=_+i()*d,q=i()*2.49+.43,U=.017+i()*.088;g([L,5.094,q],[L+U,5.094,q],[L+.71*U,5.094,4.85],[L-.029,5.094,4.85],[.42,.4,.14,.12],[1.09,.92,.79])}p(_+1.46,-6.41,5.44,.47,.12,.19,x),m([_,-6.19,6.13],[k,-6.19,6.13],.044,.053,x),m([_,-6.19,5.84],[k,-6.19,5.84],.033,.036,x),p(_+3,-6.19,5.86,.049,.65,.051,w),C%3===1&&(p(_+3,4.993,2.55,.19,.34,.45,4671812),p(_+3,4.884,2.55,.043,.29,.39,7828838),p(_+3,4.864,2.55,.027,.093,.13,y))}for(let C=0;C<=u;C++){const _=s+C*d,k=C===0||C===u,P=k?.48:.272;if(e.course?.box(h(_,-5.61,-1.56),.66,P*2,6.1,t.sample(_).heading,"concrete"),v(_-P,_+P,[[-5.95,-1.56],[-5.3,-1.56],[-5.23,4.55],[-6.04,4.55]],[.3,[.22,.22,.52,.52],.22,.76]),v(_-P,_+P,[[-6.035,3.54],[-5.23,3.54],[-4.07,4.63],[-6.17,4.63]],[.19,.33,.31,.66]),v(_-P,_+P,[[4.09,5.14],[5.115,3.82],[5.115,5.56],[4.09,5.56]],[.16,.16,.17,.19]),v(_-P,_+P,[[-6.2,c(-6.2)-.43],[5.23,c(5.23)-.43],[5.23,c(5.23)+.01],[-6.2,c(-6.2)+.01]],[[.53,.53,.094,.094],.15,.42,.71]),p(_,-6.19,5.89,.063,.63,.055,w),p(_,5.083,1.486,.033,2.5,.053,2959653),p(_,5.006,2.86,.173,.35,.095,x),p(_,5.036,1.09,.127,.34,.162,2630945),p(_-.089,5.036,1.09,.087,.19,.032,13773067),!k)continue;const A=C===0?-1:1,D=_+P*A,F=D+A*6.4;g([F,7.93,-1.2],[D,6.11,-1.2],[D,6.11,c(6.11)],[F,7.93,1.27],.78),g([D,5.1,-1.2],[_,5.1,-1.2],[_,5.1,c(5.1)],[D,5.1,c(5.1)],.54),g([D,6.11,c(6.11)],[D,7.01,c(7.01)],[F,8.85,1.27],[F,7.93,1.27],.91),g([D,5.1,-1.2],[D,7.01,-1.2],[D,7.01,c(7.01)],[D,5.1,c(5.1)],.66),g([D,5.1,c(5.1)],[D,7.01,c(7.01)],[_,7.01,c(7.01)],[_,5.1,c(5.1)],.84),g([D,7.01,-1.2],[F,8.85,-1.2],[F,8.85,1.27],[D,7.01,c(7.01)],.8),g([_,6.45,-1.2],[D,7.01,-1.2],[D,7.01,c(7.01)],[_,6.45,c(6.45)],.8);for(const T of[-1,1]){const R=T*5.586,j=D+A*.083;p(j,R,1.85,.56,2.1,.056,1579545);for(let L=0;L<4;L++){const q=.85+L*.48,U=(B,V)=>h(j+A*.034,R+T*B,V);o.face(U(-.255,q),U(.255,q+.324),U(.255,q+.538),U(-.255,q+.215),L%2?14801596:14274479)}for(const L of[.873,2.838])p(j+.036*A,R,L,.041,.041,.021,x)}}const b=e.texture("/ground/concrete_layers_diff.webp"),z=e.texture("/ground/concrete_layers_nor_gl.webp",!0),M=new yt({map:b,normalMap:z,vertexColors:!0,normalScale:new gt(.97,.97),roughness:.82,envMapIntensity:.35,side:nt});M.onBeforeCompile=C=>ft(C,e,1.5);const S=new ot(ut(a,r,f,l),M);S.name="DN7C • Avalanche gallery",S.castShadow=S.receiveShadow=!0,S.layers.enable(pt),e.put(S,685)}function Oi(e){const t=[],o=[],s=[],n=[],i=Array.from({length:10},()=>new Dt),a={value:0},r=new Dt,f=new Dt,l=new K;e.disturbStream=(m,g)=>{if(a.value=0,f.w=0,m?.waterLoad){const{x,z:w}=m.location,y=e.creek.nearest(x,w);if(y){l.set(0,0,-1).applyQuaternion(m.rotation);const b=Math.max(.2,Math.hypot(l.x,l.z));r.set(x,w,l.x/b,l.z/b),f.set(y.flowX,y.flowZ,b,it(m.waterLoad*5))}}const v=m?.splashes;if(v)for(let x=v.length-1;x>=0&&a.value<i.length;x--){const w=v[x],y=g-w.at;y<0||y>2.32||i[a.value++].set(w.x+y*w.flowX*.78,w.z+y*w.flowZ*.78,y,w.strength)}};const h=e.creek.rows,c=h.map(()=>[]);e.stones&&wf(e,h,c);const u=new yt({roughness:.23,metalness:.025,side:nt,vertexColors:!0,envMapIntensity:.46});u.onBeforeCompile=m=>{ft(m,e,.29),Rt(m,e,.71),m.uniforms.spills={value:i},m.uniforms.obstacle={value:r},m.uniforms.channel={value:f},m.uniforms.spillCount=a,m.uniforms.riverField={value:de(e)},Object.assign(m.uniforms,e.shallows?.uniforms||{roadReflection:{value:null},roadMatrix:{value:new Lt},reflectionStrength:{value:0}});const g=`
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
      `)},u.defines={USE_UV:1};const d=24,p=e.gorge?174:h.length;for(let m=0;m<h.length;m++){const g=h[m];for(let v=0;v<=d;v++){const x=(v/d*2-1)*(g.radius+.89),w=g.x+g.dx*x,y=g.z+g.dz*x,b=E(w*1.63,y*1.37);let z=it((E(w*.51,y*.57)-.57)*2.4)*.26,M=0;for(const{offset:C,length:_,w:k}of c[m]){const P=(g.length-_)/k,D=it((4.1-P)*.227)*it(P+1.6)*it(1-Math.abs(x-C)/(k*(1.46+.15*P)));z+=D*(.9+.3*b),M+=D*(.13-.046*P)}z=it(z);const S=g.y+(b-.5)*(.047+.097*z+.49*g.steep)+M;if(t.push(w,S,y),o.push(Math.max(0,S-e.ground(w,y)),g.steep,z),n.push(x,g.length),m&&v){const C=t.length/3-1;s.push(C-1,C-d-2,C,C,C-d-2,C-d-1)}}if(m%p===0&&m>0||m===h.length-1){const v=ut(t,s,o,n),x=new ot(v,u);x.name=e.gorge?"Bicaz • river":"Păltiniș • stream",x.receiveShadow=!0,e.put(x,e.gorge?324:145),t.splice(0,t.length-(d+1)*3),o.splice(0,o.length-(d+1)*3),n.splice(0,n.length-(d+1)*2),s.length=0}}}function wf(e,t,o){const s=wo(e,3),n={...e,creek:null},i=[4,6,8].map(r=>new Jt(n,Xo(e.stones[r]),s,76,42,!0)),a=et(408);for(let r=0;r<t.length;r++){const f=t[r];for(let l=0;l<4;l++){const h=(a()-.5)*1.95,c=(l===1?h:Math.sign(h)*(.73+a()*.55))*f.radius,u=.09+Math.pow(a(),2.03)*(l===1?1.18:l===2?.35:.81),d=f.x+f.dx*c,p=f.z+f.dz*c,m=e.ground(d,p);if(m>f.y+1.57||e.nearest(d,p).d<Gi(e)+u)continue;const g=Q(13355183,.46+.6*a()),v=i[Math.floor(a()*3)],x=a()*.12,w=a()*6.28,y=u*(.58+a()*.48);if(v.add(d,m-.07*u,p,x,w,0,u,y,u*(.6+a()*.77),g),m+y>f.y-.09&&m<f.y+.24)for(let b=Math.max(0,r-1);b<Math.min(t.length,r+5);b++)o[b].push({offset:c,length:f.length,w:.06+u*.87})}}for(const r of i)r.finish()}const Gi=e=>e.track.width*.5+1.19;function Mf(e){const{track:t,details:o}=e,[s,n]=t.bridge,i=Gi(e),a=et(3159);ui(e,i+.21,t.width*.5+.478,.158,.57);const r={},f=[],l=[],h=[],c=[],u=(w,y,b)=>X(t.sample(w),y,b),d=(w,y,b,z,M,S,C)=>o.box(u(w,y,b),z,M,S,t.sample(w).heading,C);function p(w,y,b,z,M,S=.9,C=.67){const _=[w,y,b,z].map(R=>u(...R)),k=f.length/3,P=2+a()*1.76,A=a(),D=a(),F=_[0].distanceTo(_[1])/P,T=_[0].distanceTo(_[3])/P;for(let R=0;R<4;R++){const j=_[R],L=Q(M,(R>1?S:C)*(.84+.31*a()));f.push(j.x,j.y,j.z),l.push(L.r,L.g,L.b),h.push(A+(R===1||R===2?F:0),D+(R>1?T:0))}c.push(k,k+1,k+2,k,k+2,k+3)}function m(w,y,b,z,M,S,C=16774367){const _=[[w,b],[y,b],[y,z],[w,z]];for(let k=0;k<4;k++){const P=_[k],A=_[(k+1)%4];p([...P,M],[...A,M],[...A,S],[...P,S],C,1.04,.59)}p(..._.map(k=>[...k,S]),C,1.08,1.06),p(..._.map(k=>[...k,M]),C,.49,.43)}const g=t.width*.5;m(s-1,n+1,-i-.21,i+.21,-.57,-.077);for(const w of[s-1.11,n+1.11]){m(w-1.5,w+1.5,-i-.48,i+.48,-7,-.32,13287851);for(const y of[-1,1]){const b=y*i;e.course?.box(u(w,b,-.38),.58,.76,1.53,t.sample(w).heading,"concrete"),m(w-.38,w+.38,b-.29,b+.29,-.38,1.08,16776434),m(w-.45,w+.45,b-.32,b+.32,1.078,1.153,12040366);const z=w+(w<s?-.395:.395),M=t.sample(w).heading;d(z,b,.627,.452,.831,.026,16181723);for(let S=0;S<3;S++){const C=.257+S*.245,_=z+(w<s?-.019:.019),k=u(_,b-.217*y,C),P=u(_,b+.217*y,C+.186),A=new K(0,.114,0);o.face(k,P,P.clone().add(A),k.clone().add(A),11478037)}o.box(u(w,b,1.249),.145,.192,.085,M,3681831),d(w-.047,b,1.249,.121,.137,.025,y>0?14956306:16248279)}}for(const w of[-1,1]){const y=w*i;for(let b=0;b<10;b++){const z=s-1+b*2;m(z,z+1.986,w*(g+.49),w*(i+.183),-.12,.158,b%3?16774636:14803667);for(let C=0;C<2;C++){const _=z+C,k=C?3553590:14275518;p([_,w*(g+.478),-.029],[_+.986,w*(g+.478),-.029],[_+.986,w*(g+.478),.153],[_,w*(g+.478),.153],k,1.36,.98)}if(b){const C=z,_=f.length,k=e.course?.box(u(C,y,.158),.17,.166,.92,t.sample(C).heading,"concrete",74,11900);k&&(k.railFace=2),m(C-.083,C+.083,y-.085,y+.085,.158,1.014),Ve(r,k,_,f.length),o.active=k,d(C,y,1.046,.202,.064,.21,6906964),d(C,y,.178,.24,.046,.251,6644562),b%2===0&&d(C,y-w*.096,.835,.035,.126,.069,w>0?14300193:15720143)}const M=z+(b?.083:.27),S=z+2-(b===9?.27:.083);o.active=e.course?.panel(u(M,y,.224),u(S,y,.224),.85,52,7300,"steel"),o.active&&(o.active.railFace=3);for(let C=1;C<=6;C++){const _=z+C*.292;d(_,y,.634,.026,.813,.031,a()<.25?7951410:5658951)}for(const C of[.271,.785,1.043])o.beam(u(M,y,C),u(S,y,C),C>1?.132:.071,C>1?.081:.054,C>1?8666413:7623236),o.beam(u(M,y,C+.035),u(S,y,C+.035),.076,.016,10714713);o.active=null}for(const b of[1.32,i-.66]){const z=w*b;o.beam(u(s,z,-.8),u(n,z,-.8),.079,.77,4669494);for(const M of[-.57,-1.16])o.beam(u(s,z,M),u(n,z,M),.34,.086,5983035)}}const v=new yt({map:e.texture("/ground/concrete_layers_diff.webp"),normalMap:e.texture("/ground/concrete_layers_nor_gl.webp",!0),vertexColors:!0,side:nt,roughness:.72,envMapIntensity:.35});v.onBeforeCompile=w=>ft(w,e,1.34);const x=new ot(ut(f,c,l,h),v);Ne(x,r),x.name="Păltiniș • bridge",x.castShadow=x.receiveShadow=!0,x.layers.enable(pt),e.put(x,172),Oi(e)}function Yi(e,t){const o=new yt({roughness:.27,metalness:.012,vertexColors:!0,side:nt,transparent:t,depthWrite:!t,envMapIntensity:.61});return o.forceSinglePass=!0,o.defines={USE_UV:1},o.onBeforeCompile=s=>{ft(s,e,.71),s.uniforms.flowNoise={value:de(e)},s.fragmentShader=`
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
      `)},o.customProgramCacheKey=()=>t?"braided falls":"mountain water",o}function zf(e){const{rows:t,pools:o,project:s}=e.cascade,n=[],i=[],a=[],r=[],f=21;let l=-1;for(const c of t){const{u,y:d,v:p,grade:m,time:g,width:v,length:x}=c;if(Math.abs(u)<5.36){l=-1;continue}const w=n.length/3,y=$(.12,1,m),b=o.reduce((z,M)=>Math.max(z,1-$(.2,2.18,Math.abs(M.u-u))),0);for(let z=0;z<=f;z++){const M=2*z/f-1,S=1-Math.abs(M),C=E(M*3.1+3.46,x*.57),_=E(M*12.18,x*2.54),k=1-$(.65,1,Math.abs(M)),P=E(.88*M+1.34,.83*x),A=y*(.27*(P-.5)+.081*Math.sin(.82*x+M)),D=s(u-((C-.45)*.41+.3*(P-.33))*y,p+M*(v+.44)+A,d),F=(C-.38)*.33+(_-.5)*.136-.39*(1-k);n.push(D.x,D.y+F,D.z),i.push(M*2.42+A*.28,g);const T=it(.196+.31*y+.42*C+.92*b+.051*_);if(a.push(y,T,$(0,.31,S)),z&&l>=0){const R=l+z,j=w+z;r.push(R-1,R,j-1,R,j,j-1)}}l=w}const h=new ot(ut(n,r,a,i),Yi(e,!1));h.name="Alpine torrent",h.receiveShadow=!0,h.layers.enable(pt),e.put(h,431)}function kf(e){const{project:t,profile:o}=e.cascade,s=et(83759),n=[],i=[],a=[],r=[];for(const[l,h]of[[11.75,13.71],[19.64,21.97],[29.99,34.02],[41.81,46.84]]){const c=o(h),u=o(l),d=c.y-u.y,p=Math.sqrt(2*d/9.81);for(let m=0;m<23;m++){const g=.81*(m/11-1)+.079*Math.sin(1.13*m+l)+.038*(s()-.5),v=(s()-.5)*.84,x=.011+.095*s()**1.4,w=.085+1.18*s();for(let y=0;y<=32;y++){const b=y/32,z=4*b*(1-b),M=h-(h-l+w)*b-.14*z*Math.cos(4*m),S=c.v+(u.v-c.v)*b+.22*Math.sin(b*5+m)*z,C=(c.width*(1-b)+u.width*b)*(1+.17*Math.sin(m+b*4)),_=c.y-(d+.17)*b*b+.13,k=n.length/3;for(const P of[-1,0,1]){const A=g*C+v*b+P*x*(1+.9*b+.29*Math.sin(y*2.47+m)),D=t(M+.054*Math.sin(.53*y+m+P),S+A,_);if(n.push(...D),a.push(m*1.71+A*2.58,b*p),i.push(.93,1,(P===0?1:.016)*$(-.1,.08,b)*(1-$(.93,1,b))),y&&P>-1){const F=k+P+1;r.push(F-4,F-3,F-1,F-3,F,F-1)}}}}}const f=new ot(ut(n,r,i,a),Yi(e,!0));f.name="White water",f.renderOrder=1,e.put(f,325)}function _f(e){const{pools:t,project:o}=e.cascade,s=et(71048),n=[],i=[],a=[],r=[],f=[];for(const u of t)for(let d=0;d<512;d++){const p=(s()-.5)*u.width*1.64,m=o(u.u-.4*s(),u.v+p,u.y+.13),g=o(u.u-1.6*s(),u.v+p+(s()-.5)*3.9,u.y+.66+3.68*s()).sub(m),v=s(),x=d<41,w=x?.52+.81*s():.009+.044*s()**2,y=x?1.46+.47*s():.42+.69*s(),b=n.length/3;for(const[z,M]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(...m),i.push(z,M),r.push(...g),f.push(v,w,y);a.push(b,b+1,b+2,b,b+2,b+3)}const l=ut(n,a,null,i);l.setAttribute("eject",new Mt(r,3)),l.setAttribute("parcel",new Mt(f,3)),l.boundingSphere.radius+=6;const h=new zt({transparent:!0,depthWrite:!1,uniforms:{clock:e.lampUniforms.rainClock},vertexShader:`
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
    `}),c=new ot(l,h);c.name="Spindrift",c.renderOrder=2,e.put(c,154)}function Sf(e){const{project:t,profile:o}=e.cascade,s=et(131),n=wo(e,2),i=wo(e,3);for(const f of[n,i])f.roughness=.45,f.envMapIntensity=.56;const a=[2,3,5,7].map(f=>new Jt({...e,cascade:null},Xo(e.stones[f]),f===2?n:i,f===2?285:148,115,!0));function r(f,l,h,c){const u=o(f);!c&&u.grade>.85&&(l=Math.sign(l)*Math.max(Math.abs(l),u.width+.46+h*1.09));const d=t(f,u.v+l,u.y);if(e.nearest(d.x,d.z).d<e.track.width*.5+1.4+h*1.35)return;const m=e.ground(d.x,d.z),g=c?Math.max(.15,d.y-m+h*(.21+.53*s())):h*(.53+.67*s());if(c&&g>h*2.35)return;const v=h*(.72+.42*s()),x=Q(c?12635344:14278366,.31+.66*s()),w=h>1.17?0:1+Math.floor(s()*3),y=c?m:m-g*.27;a[w].add(d.x,y,d.z,.63*s()-.29,rt*s(),.81*s()-.42,h,g,v,x)}for(const f of[-1,1]){for(let l=6.9;l<69;l+=.18+s()*1.08){const h=.21+1.99*s()**1.69;r(l,f*(o(l).width+h*.81+.84*s()-.45),h,!1)}for(let l=9;l<67;l+=.92+2.01*s())o(l).grade<.75&&r(l,f*(.06+s()*.94)*o(l).width,.38+.92*s(),!0)}for(const[f,l,h]of[[11.75,2.89,1.14],[11.28,3.21,1.33],[12.15,3.46,1.28],[12.42,3.61,1.66],[12.01,4.52,1.79],[11.94,-3.18,1.13],[12.55,-3.25,1.32],[12.78,-3.78,1.54],[13.46,-3.14,1.23],[13.26,4.05,1.35],[13.96,2.73,1.44]])r(f,l,h,!1);for(const f of a)f.finish()}function Cf(e){const{project:t,frame:o}=e.cascade,s=(n,i,a,r,f,l,h)=>e.details.box(t(n,i,a),r,f,l,o.heading,h);for(const n of[1,-1]){s(n*5.58,0,-.31,1.08,.67,6.17,5328712),s(n*5.63,0,.026,1.09,.135,6.24,9933959),s(n*5.69,0,-1.34,.33,1.89,3.8,1975076);for(const i of[-1,1])s(n*6.02,1.59*i,-1.32,1.32,2.77,.57,6842206),s(n*6.06,1.59*i,.097,1.46,.12,.66,9210238)}}function Pf(e){e.stones&&Sf(e),Cf(e),zf(e),kf(e),_f(e)}let an;async function Df(){return an||(an=On(await _e("/topography/wood.bin","Missing woodland scans"))),an}function Af(){const t=new Uint8Array(262144),o=et(237);for(let n=0;n<256;n++)for(let i=0;i<256;i++){const a=2*n/256-1,r=2*i/256-1,f=Math.hypot(a,r),l=Math.hypot(a+.096,r-.131)+.046*E(4*a,3*r),h=Math.sin(134*l+Math.sin(17*l+Math.cos(7*l)*.46)),c=f>.92+.045*E(7*a,7*r),u=.79+.32*o()+.21*E(a*28,r*1.3)+.21*E(a*2,r*4)-.19*Math.max(0,h)**3-.084*(Math.cos(14*l)+1),d=l>.2&&Math.sin(Math.atan2(r-.131,a+.096)*8+l*.18)>.999,p=it(u*(d?.53:1)*(c?.38:1),.2,1.3),m=l>.74?1.12:1;t.set([Math.min(255,176*m*p),132*m*p,94*m*p,255],(n+i*256)*4)}const s=new It(t,256,256);return s.colorSpace=$t,s.generateMipmaps=!0,s.magFilter=Ct,s.minFilter=te,s.needsUpdate=!0,s}function Tf(e){const t=et(7241),o=new xt({map:e.texture("/ground/fir_tree_01_bark_diff.webp"),side:nt}),s=new xt({map:Af(),side:nt});for(const h of[o,s])h.onBeforeCompile=c=>ft(c,e,1.15);const n=new Bo(.955,1,1,13,2,!0),{uv:i}=n.attributes;for(let h=0;h<i.count;h++)i.setY(h,i.getY(h)*3.49);const a={...e,plots:null},r=new Jt(a,n,o,117,65,!0),f=new Jt(a,new Vr(1,13),s,117,65),l=new K;for(const h of e.plots.sites){if(h.kind!=="stack")continue;const{x:c,y:u,z:d,heading:p,u:m,v:g,side:v,s:x}=h,w=Math.sign(v),y=.133+t()*.053,b=Math.floor(3.1+t()*3.32),z=Math.floor(1.37/y),M=3.54+t()*.76;e.course?.box(h,2*z*y,M+.03,.17+b*y*1.67,p,"timber");for(const C of[-1,1]){const _=C*M*.33;e.details.box([c-g*_,u+.059,d+m*_],2*z*y+.28,.164,.142,p,5389871);const k=z*y+.05;for(const P of[-k,k]){const A=new K(c+m*P-g*_,u-.08,d+g*P+m*_),D=A.clone().add(new K(.076*m*Math.sign(P),.81+t()*.37,.076*g*Math.sign(P)));e.details.beam(A,D,.115,.126,7886138)}}const S=[];for(let C=0;C<b;C++){const _=z-C;for(let k=0;k<_;k++){const P=(k-.5*(_-1))*y*1.97,A=M+t()*.32-.11,D=y*(.984+.055*t()),F=(t()-.47)*.34,T=.133+D+C*y*1.67,R=t()*rt;l.set(c+m*P-g*F,u+T,d+g*P+m*F);const j=.81+.96*t()+.13*C;r.add(l.x,l.y,l.z,Math.PI*.5,-p,R,D,A,D,Q(13350291,j));for(const L of[-1,1]){const q=l.x-g*L*A*.5005,U=l.z+m*L*A*.5005,B=y*(L<0?.973:.935),V=(.63+.59*t())*(C===0?.8:1);f.add(q,l.y,U,0,-p+(L<0?Math.PI:0),R,B,B,1,Q(14866118,V)),L>0&&t()<.104&&S.push([q-g*.005,l.y,U+m*.005])}}}for(const C of S)e.details.box(C,.068,.025,.016,p,x%2?9907478:13289120);if(x%3===0)for(let C=0;C<2;C++){const _=(z*y+.37+.28*C)*w,k=c+m*_,P=d+g*_,A=e.ground(k,P)+y*.8;r.add(k,A,P,Math.PI*.5,-p+.065*C,t()*rt,y*.79,3.8,y*.79,Q(15320485));for(const D of[-1,1])f.add(k+D*1.901*Math.sin(-p+.065*C),A,P+D*1.901*Math.cos(-p+.065*C),0,-p+.065*C,0,y*.76,y*.76,1,Q(14796460))}}r.finish(),f.finish()}function jf(e){const o=[["/ground/tree_stump_01_diff.webp","/ground/tree_stump_01_nor_gl.webp"],["/ground/dead_tree_trunk_02_diff.webp","/ground/dead_tree_trunk_02_nor_gl.webp"]].map(([a,r],f)=>{const l=e.texture(a),h=e.texture(r,!0);l.flipY=h.flipY=!1;const c=new yt({map:l,normalMap:h,vertexColors:!0,normalScale:new gt(.97,.97),roughness:.67,envMapIntensity:.35});c.onBeforeCompile=d=>ft(d,e,.71);const u=Xo(e.wood[f]);return new Jt(e,u,c,72,48,!0)}),s=et(8141),{track:n}=e,i=[116,344,625,969,1212,1501,1837,2104,2280,2501,2637,2961,3068];for(let a=5;a<n.length;a+=1.75+2.71*s()){const r=i.some(h=>Math.abs(a-h)<31);if(!r&&s()>.44)continue;const f=n.sample(a),l=s()<.5?-1:1;for(let h=0;h<(r?3:1);h++){const c=.59+.71*s(),u=s()<(r?.18:.53),d=n.width*.5+1.91+s()**1.45*12+(u?2.36:0),p=X(f,d*l,0,4*s()-2);if(e.plots.clear(p.x,p.z,u?1.86*c:.41*c)||e.nearest(p.x,p.z).d<n.width*.5+1.25+(u?2.3:.7)*c)continue;const m=e.ground(p.x,p.z),g=u?1:0,v=e.wood[g],x=u?-f.heading+Math.PI*.5+(s()-.5)*1.13:s()*rt,[w,y,b]=v.extent.map(z=>z*c/2e3);o[g].add(p.x,m+(u?.102:.043)*c,p.z,0,x,0,w,y,b,Q(s()<.48?13952435:16379604,.62+.64*s()),1)}}for(const a of o)a.finish()}function Ff(e){Tf(e),e.wood&&jf(e)}function Lf(e){for(const t of e.control?.bays||[])t.awning&&(t.awning==="double"?(rn(e,t,-2.14,-.043,13287843,9848882),rn(e,t,1.66,.018,14145222,4214622)):rn(e,t,.48,-.115,15131091,6976104))}function rn(e,t,o,s,n,i){const a=e.details,r=et(t.s*125+Math.round(100*o)),f=X(t,9.23,0,o);f.y=e.ground(f.x,f.z);const l=t.heading+s,h={...f,heading:l},c=(b,z,M)=>X(h,b,z,M),u=(b,z)=>{const M=c(b,0,z);return M.y=e.ground(M.x,M.z)-.036,M},d=1.49+.12*r(),p=2.24+.084*r(),m=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,z])=>c(d*b,p,d*z)),g=c(.058,3.187+.23*r(),-.046),v=8486520;a.active=e.course?.box(f,2*d,2*d,g.y-f.y,l,"sign",38,828);for(const[b,z]of m.entries()){const M=m[(b+1)%4],S=z.clone().lerp(f,.043),C=u((b===0||b===3?-1:1)*d*.956,(b<2?-1:1)*d*.956);a.beam(C,S,.053,.054,v),a.box(C,.145,.154,.145,l,4736065),a.beam(z,M,.054,.084,v),a.beam(z,g,.049,.051,v);const _=z.clone().lerp(C,.238);a.beam(_,z.clone().lerp(M,.154),.037,.041,v),a.beam(_,z.clone().lerp(m[(b+3)%4],.154),.037,.041,v);const k=.873+.098*r(),P=(F,T)=>{const R=F.clone();return R.y-=T,R},A=21;let D;for(let F=0;F<=A;F++){const T=F/A,R=4*T*(1-T),j=R*(.046+.014*Math.sin(37*T+b*7)+.008*Math.sin(115*T)),L=P(z.clone().lerp(M,T),j*.8),q=P(L.clone().lerp(g,.51),.111*R+j),U=P(L,.22+.013*Math.sin(F*1.77)),B=P(U,.064);if(D){const V=Q(n,k+.062*Math.sin(F*2.39));a.face(D.mid,q,g,null,V),a.face(D.hem,L,q,D.mid,V),a.face(D.edge,U,L,D.hem,V.multiplyScalar(.893)),a.face(D.fold,B,U,D.edge,i)}D={hem:L,mid:q,edge:U,fold:B}}a.beam(z,g,.023,.025,i)}a.active=null;const x=u(-.7,0),w=x.y+.835,y=(b,z,M)=>{const S=c(b,0,M);return S.y=w+z,S};a.active=e.course?.box(x,.78,2.1,1.16,l,"wood",27,524),a.box(y(-.7,0,0),.78,.084,2.1,l,7755315);for(const b of[-.84,.84])for(const z of[-1,1])a.beam(u(-.7-z*.32,b),y(-.7+z*.27,0,b),.075,.064,6047796);for(const b of[-.51,.21]){a.box(y(-.73,.135,b),.56,.161,.638,l,6373926);for(const z of[.11,.213])a.box(y(-1.02,z,b),.037,.067,.65,l,11768669);for(let z=0;z<4;z++){const M=b+.147*(z-1.5),S=.125+.092*r();a.box(y(-.794,.214+S*.5,M),.119,S,.118,l,z===1?6829338:10440475),a.box(y(-.794,.219+S,M),.12,.025,.119,l,11965777),a.box(y(-.855,.228+S*.48,M),.008,.063,.078,l,14339227)}}a.box(y(-.59,.281,.781),.156,.473,.155,l,i),a.box(y(-.59,.552,.781),.133,.075,.133,l,12104613),a.active=null}function Rf(e){const{track:t}=e;t.layby?t.dress?.(e):(K1(e),t.gallery&&!e.gorge&&yf(e),e.cascade&&Pf(e),e.alpine&&Lf(e),e.gorge?(M1(e),P1(e),y1(e),Kl(e),Oi(e)):t.bridge&&Mf(e),t.bridge&&e.forest&&Ff(e),bf(e),e.steppe&&(x1(e),c1(e),h1(e)))}const $i=[[167,1,3],[544,1,5],[808,-1,3],[1414,1,3],[1812,-1,4],[2191,1,4],[2440,1,3],[2602,1,4,"ivory"],[2880,1,5,"double"],[3111,1,4]],Uf={circunvalar:[[46,1,4],[178,1,3],[352,-1,3],[590,1,4],[826,-1,5],[978,1,3],[1290,-1,3],[1552,1,4],[1830,-1,3],[2061,1,4],[2410,-1,3],[2676,1,4],[2925,-1,4],[3175,1,4],[-109,1,4]],balea:$i.map(([e,t,o])=>[e,t,o]),santa:[[61,1,3],[218,-1,2],[403,-1,3],[678,-1,4],[963,-1,3],[1102,1,4],[1330,-1,3],[1570,-1,2],[1789,1,4],[2006,-1,3],[2288,1,4],[2583,-1,3],[2669,-1,4],[2875,1,4],[3053,1,4],[-109,-1,3]],bicaz:[[129,1,4],[252,-1,3],[561,1,4],[704,1,3],[828,-1,5],[910,1,3],[1117,-1,4],[1323,-1,5],[1571,-1,3],[2007,1,4],[2610,1,3],[2896,1,4]],dobrogea:[[63,-1,4],[223,1,3],[460,-1,2],[591,-1,5],[926,1,5],[1148,1,2],[1336,-1,3],[1501,1,4],[1664,-1,3],[1887,1,4],[2219,1,4],[2372,-1,5],[2746,-1,3],[3221,1,4],[-109,-1,3]],apuseni:[[39,1,3],[148,-1,4],[229,1,3],[445,1,4],[574,-1,4],[765,1,5],[1134,-1,3],[1283,1,3],[1473,-1,4],[1794,1,5],[1922,-1,2],[2139,1,4],[2402,-1,4],[2689,-1,3],[2893,1,4],[3015,1,3],[3169,1,4],[3307,-1,5],[-117,1,3]]};function qf(e){const t=et(e.length+77),o=[];for(let s=60+80*t();s<e.length-150;s+=190+150*t()){const n=e.notes.find(a=>a.s>s-70&&a.s<s+70),i=n?n.dir==="right"?-1:1:t()<.5?-1:1;o.push([Math.round(n?n.s-6:s),i,3+Math.floor(t()*2.4)])}return[...o,[-109,1,4]]}const Ta=.655,ve=25,ja=12,Hi=(e,t)=>(e.x-t.x)**2+(e.z-t.z)**2,Bf=[-1,1,ve,-ve,ve-1,ve+1,-ve-1,-ve+1];function Fa(e,t,o,s,n=.47){const i=e.near(t,o);if(!i)return!1;for(const a of i){if(a.y+a.h<s+.076||a.y>s+1.79)continue;const r=t-a.x,f=o-a.z;if(a.radius){if(r*r+f*f<(a.radius+n)**2)return!0}else if(Math.abs(r*a.co+f*a.si)<a.a+n&&Math.abs(f*a.co-r*a.si)<a.b+n)return!0}return!1}function Nf(e,t,o,s){const n=t.ground,i=new Array(ve*ja);for(let a=0;a<ve;a++){const r=(a-12)*Ta,f=e.edge?.(o+r,s)??e.width*.5,l=e.sample(o+r),h=Math.cos(l.heading),c=Math.sin(l.heading);for(let u=0;u<ja;u++){const d=f+2.285+u*Ta;if(1-s*l.curvature*d<.62)continue;const p=l.x+s*h*d,m=l.z+s*c*d,g=n(p,m);if(t.traffic?.(p,m)||!Number.isFinite(g)||g<l.y-1.6||g>l.y+5||Fa(t,p,m,g))continue;const v=(n(p+.216,m)-n(p-.216,m))/.432,x=(n(p,m+.216)-n(p,m-.216))/.432,w=Math.hypot(v,x);if(w>.68)continue;const y=a+ve*u;i[y]={i:a,j:u,n:y,x:p,y:g,z:m,slope:w,sx:v,sz:x,links:[]}}}for(const a of i)if(a)for(const r of Bf){const f=i[a.n+r];if(!f||Math.abs(f.i-a.i)>1||Math.abs(f.y-a.y)>.414)continue;const l=Hi(a,f);if(l>1.55||Math.abs(a.y-f.y)>.61*Math.sqrt(l))continue;const h=(a.x+f.x)*.5,c=(a.z+f.z)*.5,u=(a.y+f.y)*.5;Math.abs(n(h,c)-u)>.179||Fa(t,h,c,u,.345)||a.links.push(f.n)}return i}function Vf(e,t){if(t.room!==void 0)return t.room;let o=0;const s=[t],n=new Set([t.n]),i=[0];for(let a=0;a<s.length;a++){const r=s[a],f=r.x-t.x,l=r.z-t.z;if(f*f+l*l>4.67**2){for(let h=0;h<12;h++)Math.abs(f*Math.cos(h*Math.PI/12)+l*Math.sin(h*Math.PI/12))>4.67&&(o|=1<<h);if(o===4095)return t.room=!0}if(!(i[a]>=10))for(const h of r.links)n.has(h)||(n.add(h),s.push(e[h]),i.push(i[a]+1))}return t.room=!1}function If(e,t,o,s,n,i,a){const r=Nf(e,t,o,s),f=et(i),l=[],h=r.filter(u=>u&&u.j<=4&&u.slope<.51&&u.links.length>=3&&Math.abs(u.i-12)<10),c=e.sample(o);for(let u=0;u<n;u++){const d=12+(u-(n-1)*.5)*1.76,p=f()*1.97;let m=1/0,g;for(const v of h){const x=(v.i-d)**2+(v.j-p)**2*1.7+v.slope*3.25+f()*.78;x>=m||l.some(w=>Hi(v,w)<.868**2)||Vf(r,v)&&(g=v,m=x)}if(!g||m>46)break;l.push(g)}return{s:o,side:s,nodes:r,homes:l,seed:i,desk:a,x:c.x,z:c.z,y:c.y,ox:s*Math.cos(c.heading),oz:s*Math.sin(c.heading)}}function Ef(e,t){const o=e.id==="balea"?1:-1,s=[[4.8,1,3,"start"],[14.8,o,3],...Uf[e.id]||(e.andes?qf(e):[]),[-10,1,4],[e.length+6.6,o,3,"finish"]],n=[],i=[];for(const[a,r,f,l]of s){const h=a<0?e.length+a:a,c=e.length*8147+(h+41)*57+r*26819;let u;for(const p of l?[0,1.6,-1.6]:[0,6,-6,12,-12,21,-21]){const m=If(e,t,h+p,r,f,c,l);if((!u||m.homes.length>u.homes.length)&&(u=m),u.homes.length===f)break}if(u.homes.length<(l?1:2))continue;u.ids=[];const d=et(c+27003);for(let p=0;p<u.homes.length;p++){const m=u.homes[p],g=i.length;u.ids.push(g),i.push({id:g,group:n.length,home:m.n,seed:Math.floor(d()*1e8),yaw:Math.atan2(-u.ox,-u.oz)+r*(.4+d()*.44),role:l&&p===0?l:p===1&&d()<.52?"camera":d()<.48?"wave":"watch",step:d(),pace:4.29+1.44*d(),late:.052+.117*d()})}n.push(u)}return{groups:n,people:i}}function Wf(e){const t=e.survey&&!e.alpine,o=t?new bo(e.loader).load(e.steppe?"/env/steppe-sky.webp":"/env/meadow-sky.webp"):e.survey?null:new bo(e.loader).load("/env/ridges.webp");o&&(o.wrapS=Ht,t||(o.colorSpace=$t));const s=new zt({defines:e.survey?{OPEN_SKY:1}:{},uniforms:{landscape:{value:o},capture:{value:0},breeze:e.lampUniforms.rainClock,skyLight:{value:e.scene.environment},skySun:{value:new K(...Je(e.track)).normalize()},opening:{value:0},night:{value:e.climate.night?1:0},dusk:{value:e.climate.sunAt?1:0},overcast:{value:e.climate.overcast||0},haze:{value:e.scene.fog.color},altitude:{value:e.alpine?.039:.078},climate:{value:e.alpine?.65:e.forest?.84:.08},axis:{value:e.alpine?.19:.25},daylight:{value:e.alpine?0:e.forest?.5:1}},vertexShader:`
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
    `,side:po,depthWrite:!1,depthTest:!0,toneMapped:!1});e.survey&&!e.alpine&&(s.defines.PLATEAU=1),e.forest&&!e.track.layby&&(s.defines.FOREST_SUN=1,e.updateSky=()=>{s.uniforms.opening.value=e.climate.opening||0});const n=new ot(new hi(1,32,18),s);n.layers.enable(pt),e.captureSky=i=>{s.uniforms.capture.value=i?1:0},n.frustumCulled=!1,n.renderOrder=900,e.group.add(n)}function Xi(e,t,o){if(e.stand)return e.stand(t,o);const s=Math.floor(t/10+320),n=Math.floor((o+864)/10+320);if(s<0||s>=640||n<0||n>=640)return E(t*.002,o*.003);const i=2*(s+n*640),a=e.land[i]/255,r=e.land[i+1]/255;return $(.67,.84,a)*(1-$(.34,.47,r))}const Bs=`
  uniform sampler2D heathNoise,localLand;
  float pastureNoise(vec2 p){
    vec2 k=floor(p),f=fract(p);
    return texture2D(heathNoise,(k+.5+f*f*(3.-2.*f))/256.).r;
  }
  float meadowLum(vec3 c){return dot(c,vec3(.25,.62,.13));}
`,Of=Bs+`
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
`,Gf=Ki+`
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
`,Yf=`
  // Soft shafts of sunlight cross the far woods above the hollow.
  float cloud=pastureNoise((hill.xz+rainClock*vec2(.94,.65))*.0021);
  float shadow=smoothstep(.13,.74,.72*cloud+.39*basin);
  outgoingLight*=mix(.62,1.08,shadow);
  #include <opaque_fragment>
`;function $f(e,t){e.map=t.texture("/ground/leafy_grass_diff.webp"),e.normalMap=t.texture("/ground/leafy_grass_nor_gl.webp",!0),e.normalScale.set(.66,.66);const o={pastureDetail:{value:t.texture("/ground/grass_ground_diff.webp")},cutHay:{value:t.texture("/ground/withered_grass_diff.webp")},hayN:{value:t.texture("/ground/withered_grass_nor_gl.webp",!0)},laneBase:{value:t.texture("/ground/grass_path_3_diff.webp")},laneDetail:{value:t.texture("/ground/grass_path_3_nor_gl.webp",!0)},heathNoise:{value:de(t)},localLand:{value:$o(t)}};e.onBeforeCompile=s=>{ft(s,t),Rt(s,t),Object.assign(s.uniforms,o),s.vertexShader=`attribute vec4 yard; varying vec4 vYard;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vYard=yard;`),s.fragmentShader=Of+s.fragmentShader.replace("#include <map_fragment>",Gf).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 bladeNormal=mix(texture2D(normalMap,local).xyz,texture2D(hayN,hayUV).xyz,harvest)*2.-1.;
        bladeNormal=mix(bladeNormal,texture2D(laneDetail,lane).xyz*2.-1.,erosion);
        bladeNormal.xy*=normalScale;
        normal=normalize(tbn*bladeNormal);
      `).replace("#include <opaque_fragment>",Yf)},e.customProgramCacheKey=()=>"gilau-fields"}function Hf(e,t,o,s,n){const i=$(.6,6,s+e.track.startAltitude);return s+.09*n+i*(1.71*n+.62*(E(t*.044,o*.053)-.5))}const Xf=Bs+`
  uniform sampler2D bleached,soilDetail,soilN;
  uniform float seaLevel;
`,Kf=`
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
`;function Zf(e,t){e.map=t.texture("/ground/withered_grass_diff.webp"),e.normalMap=t.texture("/ground/withered_grass_nor_gl.webp",!0),e.normalScale.set(.66,.66);const o={bleached:{value:t.texture("/ground/grass_ground_diff.webp")},soilDetail:{value:t.texture("/ground/grass_path_3_diff.webp")},soilN:{value:t.texture("/ground/grass_path_3_nor_gl.webp",!0)},heathNoise:{value:de(t)},localLand:{value:$o(t)},seaLevel:{value:t.waterLevel}};e.onBeforeCompile=s=>{ft(s,t),Rt(s,t),Object.assign(s.uniforms,o),s.fragmentShader=Xf+s.fragmentShader.replace("#include <map_fragment>",Kf).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 sampled=mix(texture2D(normalMap,root).xyz,texture2D(soilN,soil).xyz,bare)*2.-1.;
        sampled.xy*=normalScale;
        normal=normalize(tbn*sampled);
      `)},e.customProgramCacheKey=()=>"razim-fields"}const Qf=Bs+`
  uniform sampler2D debrisMap,mossMap,cragMap,cragN;
  vec3 limestoneAt(sampler2D stone,vec3 p,vec3 blend){
    return texture2D(stone,p.zy).rgb*blend.x+
      texture2D(stone,p.xz).rgb*blend.y+texture2D(stone,p.xy).rgb*blend.z;
  }
`,Jf=`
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
`;function t0(e,t){e.map=t.texture("/ground/leafy_grass_diff.webp"),e.normalMap=t.texture("/ground/leaves_forest_ground_nor_gl.webp",!0),e.normalScale.set(.79,.79);const o={debrisMap:{value:t.texture("/ground/leaves_forest_ground_diff.webp")},mossMap:{value:t.texture("/ground/mossy_rock_diff.webp")},cragMap:{value:t.texture("/ground/marble_cliff_06_diff.webp")},cragN:{value:t.texture("/ground/marble_cliff_06_nor_gl.webp",!0)},heathNoise:{value:de(t)},localLand:{value:$o(t)}};e.onBeforeCompile=s=>{ft(s,t),Rt(s,t),Object.assign(s.uniforms,o),s.fragmentShader=Qf+s.fragmentShader.replace("#include <map_fragment>",Jf).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 scan=mix(texture2D(normalMap,root).xyz,limestoneAt(cragN,strataG,blendG),rock)*2.-1.;
        scan.xy*=normalScale;
        normal=normalize(tbn*scan);
      `)}}function e0(e){return{mineral:{value:e.texture("/ground/forest_leaves_02_diff.webp")},mineralN:{value:e.texture("/ground/forest_leaves_02_nor_gl.webp",!0)},loam:{value:de(e)}}}function o0(e,t){Object.assign(e.uniforms,t),e.fragmentShader=`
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
    `)}const La={pos:3,col:3,uv:2,norm:3,yard:4};function s0(e,t,o){if(e===t)return o;const s=e.pos.length/3;for(const n in La){const i=t[n],a=e[n];if(!i?.length)continue;const r=La[n],f=o*r;for(let l=0;l<r;l++)a.push(i[f+l])}return s}function Ra(e,t,o,s,n,i,a,r){if(!n&&!a){e.push(t,o,s);return}const f=n?i*n.ratio:0,l=n?n.ids[f+1]:o;if(a){const{ratio:h,ids:c}=a;for(let u=r*h;u<(r+1)*h;u++)e.push(l,c[u+1],c[u])}else e.push(l,s,t);if(n)for(let h=f+1;h<f+n.ratio;h++)e.push(n.ids[h],n.ids[h+1],s)}function Zi(e,t){for(const{i:o,j:s,n,base:i,batch:a}of e.values()){let l=function(p,m){const g=e.get(t(o+p,s+m));if(!g||g.n<=n)return;const v=g.n,x=v/n,w=p+m<0,y=p<0?v:m<0?v*(v+1):0,b=p?v+1:1,z=[];for(let M=0;M<=v;M++){const S=w?M:v-M;M%x===0?z.push(i+(p>0?n:m>0?n*r:0)+S/x*(p?r:1)):z.push(s0(a,g.batch,g.base+y+S*b))}return{ids:z,ratio:x}};const r=n+1,{idx:f}=a,h=l(-1,0),c=l(0,-1),u=l(1,0),d=l(0,1);for(let p=0;p<n;p++)for(let m=0;m<n;m++){const g=i+m+p*r,v=g+r;Ra(f,g,v,g+1,m===0&&h,p,p===0&&c,m),Ra(f,v+1,g+1,v,m===n-1&&u,n-p-1,p===n-1&&d,n-m-1)}}}function n0(e){const t=e.width*.5,o=e.id==="balea",s=e.id==="santa",n=e.sample(0),i=e.sample(e.length),a=o?$i.map(([c,u,,d],p)=>({...e.sample(c),s:c,side:u,awning:d,reach:7.85+.48*Math.cos(p*23),span:7.84+Math.sin(p*37)})):[];function r(c){for(const u of a)if(c.lateral*u.side>0&&Math.abs(c.s-u.s)<26)return u}function f(c,u){for(const d of a)if(Math.abs(c-d.x)<42&&Math.abs(u-d.z)<42)return!0;return Math.abs(c-n.x)<55&&Math.abs(u-n.z)<55||Math.abs(c-i.x)<55&&Math.abs(u-i.z)<55}function l(c){const u=r(c);if(u)return Math.max(c.d-t-u.reach,Math.abs(c.s-u.s)-u.span);const d=c.s>e.length*.5,p=c.s-(d?e.length:0),m=c.lateral>0,g=m?s?6.27:6.74:o?3.11:s?4.8:5.86,v=d?18:m?23:19,x=d?29:m?23:24;return Math.max(c.d-t-g,-p-v,p-x)}function h(c,u,d,p){if(!f(c,u))return d;const m=p(c,u),g=m.d-t;if(g<.72)return d;const v=$(.72,1.56,g)*(1-$(.03,o?7:4,l(m))),x=r(m);if(x){const w=Math.max(0,g-1.6),y=m.y-.096+.236*w+.115*Math.sin(m.s*.61+g*.72),b=x.awning?$(1.75,4.1,g)*(1-$(5.48,7.23,Math.abs(m.s-x.s))):0;return tt(d,tt(y,x.y+.47+.024*w,b),v)}return tt(d,m.y-.099+.008*g,v)}return{nearby:f,extent:l,grade:h,bays:a}}const mt=48,_t=(e,t)=>e*32768+t;function a0(e){const{track:t,alpine:o,forest:s,survey:n}=e,i=[],a=new Map,r=new Map,f=t.layby?100:vs+26;for(let x=-f;x<t.length+f+12;x+=4)i.push(t.sample(x));const l=t.width*.5,h=s&&t.bridge?Gr(t):null,c=t.id==="apuseni"&&!t.layby;function u(x,w){const y=_t(x,w);let b=r.get(y);if(b)return b;const z=x*mt,M=w*mt;let S=1/0,C=0,_=0,k=0,P=0;for(let A=0;A<i.length;A+=3){const D=i[A],F=D.x-z,T=D.z-M,R=F*F+T*T;S=Math.min(S,R);const j=1/(R+2500),L=j*j;C+=D.x*L,_+=D.y*L,k+=D.z*L,P+=L}return b={x:C/P,y:_/P,z:k/P,d:Math.sqrt(S)},r.set(y,b),b}function d(x,w){const y=_t(x,w);if(a.has(y))return a.get(y);const b=(x+.5)*16,z=(w+.5)*16,M=[];let S=1/0;for(let _=0;_<i.length;_++){const k=i[_],P=(k.x-b)**2+(k.z-z)**2;P<S&&(S=P)}const C=(Math.sqrt(S)+(o?57:28))**2;for(let _=0;_<i.length-1;_++){const k=i[_];(k.x-b)**2+(k.z-z)**2<C&&M.push(_)}return a.set(y,M),M}function p(x,w){let y=1/0,b=0,z=0;for(const A of d(Math.floor(x/16),Math.floor(w/16))){const D=i[A],F=i[A+1],T=F.x-D.x,R=F.z-D.z,j=it(((x-D.x)*T+(w-D.z)*R)/(T*T+R*R||1)),L=(x-D.x-j*T)**2+(w-D.z-j*R)**2;L<y&&(y=L,z=A,b=j)}const M=i[z],S=i[z+1],C=x-tt(M.x,S.x,b),_=w-tt(M.z,S.z,b),k=Math.sqrt(y),P=C*(M.z-S.z)+_*(S.x-M.x)<0?-k:k;return{d:k,dx:C,dz:_,lateral:P,y:tt(M.y,S.y,b)+tt(M.bank||0,S.bank||0,b)*P,s:-f+(z+b)*4}}function m(x,w){if(!o){const P=E(x*.016+.46*w*.01,w*.012)-.5;return e.steppe?Hf(e,x,w,n(x,w),P):n(x,w)+3.6*P+1.6*(E(x*.044,w*.053)-.5)}if(n.incise)return n(x,w)+n.incise(x,w);const y=x+32*E(x*.004,w*.003),b=E(y*.009+w*.007,w*.024),z=1-2*Math.abs(b-.48),M=E(x*.015-w*.012,w*.014),S=E(x*.065,w*.065),C=n(x,w),_=$(40,460,C),k=1-Math.abs(2*E(y*.022-w*.015,w*.013+7)-1);return C+(z-.59)*(9+31*_)+(M-.5)*(7+12*_)+(S-.5)*(3.2+6*_)+(k-.59)*_*32}function g(x,w,y){const b=y+31,z=b*b;let M=0,S=0;for(const C of d(Math.floor(x/16),Math.floor(w/16))){const _=i[C],k=x-_.x,P=w-_.z,A=k*k+P*P;if(A>=z)continue;const D=1-A/z,F=D*D*D/((A+55)*(A+55)),T=.72*k-.284*P;M+=F*(_.y+T),S+=F}return M/S}function v(x,w){if(n&&e.farFromRoad(x,w))return m(x,w);const y=Math.floor(x/mt),b=Math.floor(w/mt),z=x/mt-y,M=w/mt-b,S=u(y,b),C=u(y+1,b),_=u(y,b+1),k=u(y+1,b+1),P=tt(tt(S.d,C.d,z),tt(_.d,k.d,z),M),A=P<100?p(x,w):null,D=A?A.d:P,F=D-l,T=tt(tt(S.y,C.y,z),tt(_.y,k.y,z),M),R=x-tt(tt(S.x,C.x,z),tt(_.x,k.x,z),M),j=E(.117*x,.117*w)-.5,L=E(.031*x+22,.031*w)-.5,q=E(.008*x+51,.008*w)-.5,U=E(.002*x,.002*w)-.5;let B=T;if(o){if(B+=Math.max(-205,Math.min(245,.66*R)),B+=(U*134+q*87+L*21+j*4)*$(4,170,D),B+=Math.abs(R)*.16*$(95,480,Math.abs(R)),n){const N=m(x,w),O=tt(tt(S.z,C.z,z),tt(_.z,k.z,z),M),G=T-n(x-R,O),W=N+G*(1-$(88,341,D));if(B=tt(B,W,$(24,128,D)),A&&D<77&&F>1.92){const H=g(x,w,D),J=1-Math.abs(2*E(.089*x-.11*w,.077*w+.014*x)-1),st=j*2.83+(J-.57)*1.32+L*6.6+q*8.46,Z=H+st*$(4,26,D);B=tt(Z,B,$(14,77,D))}}}else if(n){const N=T+(U*23+q*26+L*6.4+j*.95)*$(4,67,D);if(B=e.steppe?tt(T+.18*(N-T),m(x,w),$(14,101,D)):tt(N,m(x,w),$(18,114,D)),c&&R<0&&D<97){const O=_n(w)*$(0,14,-R)*(1-$(53,97,D)),G=(.18+.09*q+.055*L)*Math.max(0,D-l-2);B=tt(B,Math.min(B,T-G+1.86*L),O)}}else B+=(U*63+q*(s?48:32)+L*(s?12:5)+j*(s?2.8:.65))*$(2,115,D),B+=$(70,530,D)*(s?105:65),h&&(B=h(x,w,B));if(A&&e.gorge)return $r(A,B,F,j,L,q);if(!A||F>=49)return B;const V=Math.max(0,F-(o?2.02:e.creek?1.83:1.55)),Y=it((A.dx-A.dz*.46)/Math.max(.5,D)*1.45,-1,1);let I=A.y-.095;if(o){const N=Y*(Y>0?1.02:.78)+.07;if(I+=V*N+$(0,7,V)*(1.7*j+L*3.6+q*4.8),t.gallery&&A.lateral>0){const[O,G]=t.gallery,W=$(-6,-1,Math.min(A.s-O,G-A.s));if(W>0){const H=$(7.21,10.22,D),J=Math.max(I,A.y+5.73+1.23*j+L);I=tt(I,tt(A.y-.23,J,H),W*(1-$(11,16,D)))}}if(n){const O=tt(I,B,$(3.13,13.2,F));if(!n.incise||V<.11)return O;const G=O-.26*x+.11*w,W=.73*w+.46*x,H=E(G*.46+q,W*.229+L),J=E(G*.18+.59*H,W*.62+.48*L),st=E(G*1.14+.27*J,W*1.47+.86*H),Z=(H-.48)*1.26+(J-.5)*.81+(st-.53)*.48,lt=1-Math.abs(2*H-1),ct=$(.6,.81,lt)-.26,wt=.61+.46*Y,ht=$(.18,3.8,V)*(1-$(21,46,V)),Pt=1.16+.84*E(x*.046,w*.038),St=Z+.71*ct+.52*($(.44,.55,J)-.5);return O+St*ht*wt*Pt}}else if(s){if(I+=V*(.15+.68*L+.72*q)+$(0,3,V)*(.72*j+L*1.6)-.18*$(.1,1,V),e.creek){const N=Hr(A.s,A.lateral,V);I+=N*(.9+.34*L)+.37*$(.1,1.3,N)*j;const O=$(12,48,F);return tt(I,B,O)}}else I+=V*(.02+.14*q+.1*L)+$(0,3,V)*(.16*j+.46*L)-.24*$(.1,1,V),c&&A.lateral<0&&(I-=V*.19*_n(w));return tt(I,B,$(o?8:6,49,F))}return{elevation:v,nearest:p,coarse:u}}function Qi(e,t){const o=new Map,s=new bo(e.loader);t.addEventListener("dispose",()=>{for(const n of o.values())n.dispose();o.clear()}),e.texture=(n,i=!1)=>{if(o.has(n))return o.get(n);const a=globalThis.document?.createElementNS?s.load(n):new Yr;return i||(a.colorSpace=$t),a.wrapS=a.wrapT=Ht,a.anisotropy=4,o.set(n,a),a}}function i0(e){const t=new xt({vertexColors:!0});if(Qi(e,t),e.gorge)return t0(t,e),t;if(e.steppe)return Zf(t,e),t;if(e.survey&&!e.alpine)return $f(t,e),t;const o=e.forest?e.texture("/ground/mossy_rock_diff.webp"):e.texture("/ground/cliff_side_diff.webp"),s=e.forest?e.texture("/ground/mossy_rock_nor_gl.webp",!0):e.texture("/ground/cliff_side_nor_gl.webp",!0),n=e.forest?null:e.texture("/ground/aerial_grass_rock_diff.webp"),i=e.forest?e0(e):null,a=e.survey?g1(e):null;return t.map=e.forest?e.texture("/ground/leaves_forest_ground_diff.webp"):e.alpine?n:e.texture("/ground/grass_ground_diff.webp"),t.normalMap=e.forest?e.texture("/ground/leaves_forest_ground_nor_gl.webp",!0):e.alpine?e.texture("/ground/aerial_grass_rock_nor_gl.webp",!0):e.texture("/ground/grass_ground_nor_gl.webp",!0),t.normalScale.setScalar(.81),t.onBeforeCompile=r=>{if(ft(r,e),Rt(r,e),Object.assign(r.uniforms,{bedrock:{value:o},bedrockNormal:{value:s},meadow:{value:n},tintGround:{value:e.forest?new K(.69,.75,.66):e.alpine?new K(1.13,1.31,1.35):new K(1.23,1.56,1.24)}}),a)return v1(r,e,a);if(i)return o0(r,i);r.fragmentShader=`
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
    `)},t.customProgramCacheKey=()=>e.survey?"carpathian-hills":e.forest?"mossy-cut":"lowland",t}function r0(e,t,o){if(e.track.layby)return;const s=new xt({vertexColors:!0}),n=new Map,i=new Map,a=new vt(e.gorge?4279340:e.forest?4077606:e.alpine?6315573:8747580),r=new vt(e.alpine?6448488:5460038),f=new vt,l=h=>Math.max(1,h.n/4);for(const h of t.values()){const{i:c,j:u,h:d,n:p}=h;if(!e.survey&&p<=2)continue;const m=l(h),g=mt/m,v=p/m,x=_t(Math.floor(c/16),Math.floor(u/16));n.has(x)||n.set(x,{pos:[],idx:[],col:[],norm:[]});const w=n.get(x),{pos:y,col:b,norm:z}=w,M=y.length/3,S=o.get(_t(c,u)),C=S.batch.norm;i.set(_t(c,u),{i:c,j:u,base:M,batch:w,n:m});for(let _=0;_<=m;_++)for(let k=0;k<=m;k++){const P=c*mt+k*g,A=u*mt+_*g,D=(k+_*(p+1))*v;let F=d[D];if((!k||k===m)!=(!_||_===m)){const j=!k||k===m,L=t.get(_t(c+(j?k?1:-1:0),u+(j?0:_?1:-1)));if(L&&l(L)<m){const q=m/l(L),U=(j?_:k)%q,B=v*(j?p+1:1);F=tt(d[D-U*B],d[D+(q-U)*B],U/q)}}const T=(S.base+D)*3;z.push(C[T],C[T+1],C[T+2]);const R=Math.hypot(C[T],C[T+2])/C[T+1];f.copy(a).lerp(r,$(.3,.96,R)),f.multiplyScalar(.63+.43*E(P*.047,A*.047)),y.push(P,F-.07,A),b.push(f.r,f.g,f.b)}}Zi(i,_t);for(const{pos:h,idx:c,col:u,norm:d}of n.values()){const p=new ot(ut(h,c,u,null,d),s);p.name="Slope reflection",p.layers.set(pt),e.put(p,e.survey?4600:245,!0)}}function c0(e){const{track:t,alpine:o,forest:s}=e;e.gorge=t.id==="bicaz",e.steppe=t.id==="dobrogea",e.steppe&&(e.waterLevel=.91-t.startAltitude);const n=a0(e),i=new Map,a=new Map;if(e.andes&&e.survey)return Qi(e,e.trackTextures=new Ir),_2(e,n.nearest);const r=t.layby?null:n0(t);r&&(e.control=r,r.clear=(k,P,A=0)=>r.nearby(k,P)&&r.extent(n.nearest(k,P))<A);const f=t.id==="apuseni"&&!t.layby;(s||e.gorge)&&t.bridge&&(e.creek=Er(t),s&&(e.plots=Wr(t)));const{creek:l}=e,h=new Set,c=new Set,u=new Set;function d(k,P,A){for(let D=Math.floor((P.x-A)/mt);D<=Math.floor((P.x+A)/mt);D++)for(let F=Math.floor((P.z-A)/mt);F<=Math.floor((P.z+A)/mt);F++)k.add(_t(D,F))}for(const k of e.plots?.sites||[])d(c,k,k.kind==="stack"?7:12);if(r)for(const k of[0,t.length])d(c,t.sample(k),26);for(const k of r?.bays||[])d(c,k,19);if(t.falls){e.cascade=Or(t);for(let k=0;k<e.cascade.rows.length;k+=13)d(u,e.cascade.rows[k].center,5)}e.farFromRoad=()=>!1;const p=f?e.hamlet=X2(t,n.elevation):null;if(p)for(const k of p.sites)d(c,k,12),k.present&&d(c,k.entry,9);if(l)for(const k of l.rows)d(h,k,25),d(c,k,6.6);function m(k,P){let A=n.elevation(k,P);if(r&&(A=r.grade(k,P,A,n.nearest)),e.cascade)return e.cascade.carve(k,P,A);if(p&&p.near(k,P))return p.height(k,P,A,n.nearest(k,P));if(!l)return A;const D=h.has(_t(Math.floor(k/mt),Math.floor(P/mt)));if(!D&&!e.plots?.clear(k,P,5))return A;const F=n.nearest(k,P);return e.plots&&(A=e.plots.height(k,P,A,F)),D?l.channel(k,P,A,F):A}const g=e.survey?3590:o?1110:s?385:785,v=i0(e),x=t.sample(0);let w=x.x,y=x.x,b=x.z,z=x.z;const M=t.layby?80:vs+6;for(let k=-M;k<t.length+M+20;k+=12){const P=t.sample(k);w=Math.min(w,P.x),y=Math.max(y,P.x),b=Math.min(b,P.z),z=Math.max(z,P.z)}const S=(k,P)=>Math.max(w-k,k-y,b-P,P-z);e.farFromRoad=(k,P)=>S(k,P)>342;for(let k=Math.floor((w-g)/mt);k<(y+g)/mt;k++)for(let P=Math.floor((b-g)/mt);P<(z+g)/mt;P++){const A=S((k+.5)*mt,(P+.5)*mt),D=e.survey&&A>370?A:n.coarse(k+.5,P+.5).d;if(D>g)continue;const F=o&&e.survey?.incise,T=u.has(_t(k,P))?128:c.has(_t(k,P))||F&&D<27?64:D<48?32:D<86?16:D<(F?612:164)?8:D<(F?1675:e.survey?615:327)?4:D<(F?2580:2070)?2:1;i.set(_t(k,P),{i:k,j:P,n:T,step:mt/T,h:new Float32Array((T+1)*(T+1))})}for(const k of i.values()){const{i:P,j:A,n:D,step:F,h:T}=k;for(let R=0;R<=D;R++)for(let j=0;j<=D;j++)T[j+R*(D+1)]=m(P*mt+j*F,A*mt+R*F)}function C(k,P){const A=Math.floor(k/mt),D=Math.floor(P/mt),F=i.get(_t(A,D));if(!F)return m(k,P);const{h:T,n:R,step:j}=F,L=(k-A*mt)/j,q=(P-D*mt)/j,U=Math.min(R-1,Math.floor(L)),B=Math.min(R-1,Math.floor(q)),V=L-U,Y=q-B,I=U+(R+1)*B;return V+Y<=1?T[I]*(1-V-Y)+T[I+1]*V+T[I+R+1]*Y:T[I+R+2]*(V+Y-1)+T[I+1]*(1-Y)+T[I+R+1]*(1-V)}for(const k of i.values()){const{i:P,j:A,n:D,h:F}=k;for(const[T,R]of[[-1,0],[1,0],[0,-1],[0,1]]){const j=i.get(_t(P+T,A+R));if(!j||j.n>=D)continue;const L=D/j.n,q=(T===1?D:0)+(R===1?D*(D+1):0),U=T?D+1:1;for(let B=1;B<D;B++)if(B%L){const V=q+U*(B-B%L);F[q+U*B]=tt(F[V],F[V+U*L],B%L/L)}}}const _=new Map;for(const k of i.values()){const{i:P,j:A,n:D,step:F,h:T}=k,R=D===1?22:D===2?12:D>=64?2:5,j=_t(Math.floor(P/R),Math.floor(A/R))+R*1e8;a.has(j)||a.set(j,{pos:[],idx:[],col:[],uv:[],norm:[],yard:[]});const L=a.get(j),{pos:q,col:U,uv:B,norm:V,yard:Y}=L,I=q.length/3;_.set(_t(P,A),{i:P,j:A,n:D,base:I,batch:L});for(let N=0;N<=D;N++)for(let O=0;O<=D;O++){const G=O+(D+1)*N,W=P*mt+O*F,H=A*mt+N*F,J=O===0?-1:O===D?1:0,st=N===0?-1:N===D?1:0;let Z=F;J&&(Z=Math.min(Z,i.get(_t(P+J,A))?.step??Z)),st&&(Z=Math.min(Z,i.get(_t(P,A+st))?.step??Z)),J&&st&&(Z=Math.min(Z,i.get(_t(P+J,A+st))?.step??Z));const lt=J||st,ct=lt?C(W-Z,H):T[G-1],wt=lt?C(W+Z,H):T[G+1],ht=lt?C(W,H-Z):T[G-D-1],Pt=lt?C(W,H+Z):T[G+D+1],St=(wt-ct)/(2*Z),Ot=(Pt-ht)/(2*Z),bt=Math.sqrt(St*St+Ot*Ot),ee=1/Math.sqrt(1+bt*bt);V.push(-St*ee,ee,-Ot*ee);let Bt=E(W*.033,H*.033);if(e.cascade){const Yt=e.cascade.relative(W,H);if(Yt){const So=1-$(Yt.width+.42,Yt.width+3.46,Math.abs(Yt.cross)),Hn=$(5.05,6.45,Math.abs(Yt.u))*$(-45,-31,Yt.u)*(1-$(63,80,Yt.u));Bt-=1.88*So*Hn}}e.steppe?Bt=Z<=6?Math.min(14,n.nearest(W,H).d):14:!s&&!o&&!e.gorge&&(Bt=.2*Bt+.8*E(Math.floor((W+.4*H)/27),Math.floor((H-.4*W)/73)));const We=e.survey?bt:$(o?.47:.38,o?1.07:.95,bt+.45*(E(.13*W,.13*H)-.5));let kt=(.79+.41*E(W*.11,H*.11))*(.82+.37*E(W*.011,H*.011));if((o||e.gorge)&&Z<3&&bt>.26){const Yt=T[G]*4-ct-wt-ht-Pt;kt*=it(1+.25*Yt/Z,.46,1.21)}const Gt=s?2.45:o?7.3:5.7;B.push((W+T[G]*.43)/Gt,(-H+T[G]*.24)/Gt),q.push(W,T[G],H),U.push(We,Bt,kt),p&&e.survey&&(p.near(W,H)?Y.push(...p.features(W,H)):Y.push(4,0,0,1))}}Zi(_,_t);for(const k of a.values()){const P=ut(k.pos,k.idx,k.col,k.uv,k.norm);k.yard.length&&P.setAttribute("yard",new Mt(k.yard,4));const A=new ot(P,v);A.receiveShadow=!0,e.put(A,e.survey?5e3:g,!0)}e.ground=C,e.nearest=n.nearest,r0(e,i,_)}const Te=1024,Ps=Te-1,Ds=10,l0=()=>({s:0,x:0,scrub:0,liquid:0,at:0,defined:!1});class Gn{constructor(){const t=this.data=new Float32Array(Te*16);this.rows=new Int32Array(Te),this.map=new It(t,Te,4,ri,ds),this.map.wrapS=Ht,this.map.minFilter=this.map.magFilter=xn,this.window=new gt,this.uniforms={tyrePaths:{value:this.map},trackWindow:{value:this.window}},this.previous=Array.from({length:4},l0),this.clear()}twin(){const t=new Gn;return t.uniforms=this.uniforms,t}show(){this.uniforms.tyrePaths.value=this.map,this.uniforms.trackWindow.value=this.window}clear(){this.center=null,this.lastTime=-1,this.data.fill(-1),this.rows.fill(-1e5);for(const t of this.previous)t.defined=!1;this.map.needsUpdate=!0}invalidate(t){const o=t&Ps;if(this.rows[o]!==t){this.rows[o]=t;for(let s=0;s<4;s++){const n=(o+s*Te)*4;this.data[n+1]=-1}}}update(t,o){if(!o.tyres)return;const s=o.time,n=Math.round(t*Ds);if((s<this.lastTime||Math.abs(n-(this.center??n))>Te/2)&&this.clear(),this.window.set(t,s),s===this.lastTime&&n===this.center)return;const i=o.tyres===this.contacts||o.penalty!==void 0&&o.penalty===this.penalty;if(this.penalty=o.penalty,this.contacts=o.tyres,this.center!==null){const r=Math.sign(n-this.center);for(let f=this.center;f!==n;f+=r)this.invalidate(f+r*(Te/2))}const a=this.data;for(let r=0;r<4;r++){const f=o.tyres[r],l=this.previous[r],h=f.station;if(h==null||!Number.isFinite(f.across))continue;const c=f.across,u=h*Ds,d=u-l.s,p=Math.abs((f.vx??0)-f.speed)+Math.abs(f.vy??0)*.72,m=at((f.normal-.091)*1.46,0,1),g=ye.smoothstep(p,.88,7.1),v=m*(g*(1-f.loose*.57)+f.loose*(.51+.26*f.wet)),x=m*(.38*f.wet+.62*f.water)*at((o.speed-3)/46,0,1);if(i&&l.defined&&Math.abs(d)<115&&s-l.at<.29&&Math.abs(d)>1e-4){const y=Math.sign(d),b=y>0?Math.floor(l.s)+1:Math.ceil(l.s)-1;for(let z=b;y*(u-z)>=0;z+=y){this.invalidate(z);const M=((z&Ps)+r*Te)*4,S=at((z-l.s)/d,0,1),C=le(l.x,c,S),_=a[M+1]>=0&&Math.abs(a[M]-C)<.04?a[M+2]:0;a[M]=C,a[M+1]=le(l.at,s,S),a[M+2]=Math.max(_,le(l.scrub,v,S)),a[M+3]=le(l.liquid,x,S)}}l.s=u,l.x=c,l.scrub=v,l.liquid=x,l.at=s,l.defined=!0}this.lastTime=s,this.center=n,this.map.needsUpdate=!0}dispose(){this.map.dispose()}}const f0=`
  uniform highp sampler2D tyrePaths;
  uniform vec2 trackWindow;
  vec3 readPath(vec2 at,float width){
    float along=at.y*${Ds}.;
    float weight=1.-smoothstep(27.,48.,abs(at.y-trackWindow.x));
    vec3 strongest=vec3(0.);
    if(weight<=.001)return strongest;
    int base=int(floor(along));
    float phase=fract(along);
    for(int i=0;i<4;i++){
      vec4 a=texelFetch(tyrePaths,ivec2(base & ${Ps},i),0);
      vec4 b=texelFetch(tyrePaths,ivec2((base+1) & ${Ps},i),0);
      if(min(a.y,b.y)<0.||abs(a.x-b.x)>.46||abs(a.y-b.y)>.41)continue;
      vec4 tap=mix(a,b,phase);
      float age=max(0.,trackWindow.y-tap.y);
      float sx=(a.x-b.x)*${Ds}.;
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
`,h0={asphalt:["/road/asphalt_02_diff.webp","/road/asphalt_02_nor_gl.webp","/road/road_damaged_2_diff.webp","/road/road_damaged_2_nor_gl.webp","/road/worn_asphalt_diff.webp","/road/worn_asphalt_nor_gl.webp"],gravel:["/road/brown_mud_rocks_01_diff.webp","/road/brown_mud_rocks_01_nor_gl.webp","/road/rocky_trail_diff.webp","/road/rocky_trail_nor_gl.webp","/road/leaf_scattered_gravel_diff.webp","/road/leaf_scattered_gravel_nor_gl.webp","/road/mud_forest_diff.webp","/road/mud_forest_nor_gl.webp"]};function u0(){const t=new Uint8Array(1048576),o=et(1312);for(let n=0;n<512;n++)for(let i=0;i<512;i++){const a=4*(i+n*512),r=i/512,f=n/512;let l=0,h=.49;for(let c=4;c<=256;c*=2,h*=.52)l+=E(r*c,f*c,c-1)*h;t[a]=255*l,t[a+1]=255*E(r*8,f*8,7),t[a+2]=255*E(r*32,f*32,31),t[a+3]=255*o()}const s=new It(t,512,512);return s.wrapS=s.wrapT=Ht,s.minFilter=te,s.magFilter=Ct,s.generateMipmaps=!0,s.needsUpdate=!0,s}const d0=`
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
`,p0=`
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
      vec3 laid=texture(layers,vec3(vPave.xy,floor(vPave.z+.5))).rgb;
      float mottle=mix(1.,.5+.5*grain/.105,.85*(1.-smoothstep(6.,38.,length(vViewPosition))));
      substrate=laid*mottle*1.12;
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
`,m0=`
  vec3 baseN=texture2D(normalMap,primaryUV).xyz*2.-1.;
  vec3 patchN=texture2D(repairNormals,otherUV).xyz*2.-1.;
  vec3 chipN=texture2D(debrisNormals,shoulderUV).xyz*2.-1.;
  vec3 mapN=mix(mix(baseN,patchN,patchMix),chipN,debrisMix);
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
`,g0=`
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
`;function v0(e,t){const o=new bo(e.loader),s=h0[e.track.surface].map((f,l)=>{const h=o.load(f);return h.wrapS=h.wrapT=Ht,h.anisotropy=l<2?8:4,l%2===0&&(h.colorSpace=$t),h}),n=u0();let i;if(t&&!e.track.layby){const{bytes:f,width:l,height:h}=Zr(e.track);i=new It(f,l,h,zo),i.minFilter=i.magFilter=Ct,i.needsUpdate=!0}const a=e.paths=e.track.layby?null:new Gn,r=new yt({map:s[0],normalMap:s[1],vertexColors:!0,normalScale:new gt().setScalar(e.forest?.74:.82),roughness:e.forest?.91:.84,metalness:0});return r.defines={...r.defines},t&&(r.defines.RAIN=1),e.gravel&&(r.defines.GRAVEL=1),e.steppe&&(r.defines.LOESS=1),e.track.layby&&(r.defines.UNMARKED=1),e.alpine&&(r.defines.CENTRE_LINE=1),e.gorge&&(r.defines.TUNNEL=1),e.andes&&(r.defines.ANDES=1),r.onBeforeCompile=f=>{Rt(f,e,.76),a&&Object.assign(f.uniforms,a.uniforms),Object.assign(f.uniforms,e.lampUniforms,{weatherWetness:{value:e.climate.wetness},bridgeSpan:{value:new gt(...e.track.bridge||[1e5,-1e5])},silt:{value:s[6]},siltN:{value:s[7]},gallerySpan:{value:new gt(...e.track.gallery||[1e5,-1e5])},repairs:{value:s[2]},repairNormals:{value:s[3]},debris:{value:s[4]},debrisNormals:{value:s[5]},weather:{value:n},halfWidth:{value:e.andes?60:e.track.width*.5}}),t&&(Object.assign(f.uniforms,t.uniforms),f.vertexShader=`varying vec2 roadGrade;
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
 vPave=pave;`)),i&&(f.uniforms.ponds={value:i}),f.fragmentShader=Qr(e)+d0+(i?Jr:"")+(a?f0:"")+f.fragmentShader.replace("#include <map_fragment>",p0).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=mix(roughness+.13*(fine.b-.5),.29+.17*fine.r,wet);
        #ifdef GRAVEL
          roughnessFactor+=.22*(1.-rut*.52);
          roughnessFactor=mix(roughnessFactor,.24,joint);
        #endif
        roughnessFactor=clamp(mix(roughnessFactor,.093+.048*fine.r,water)+.1*paint,.085,1.);
      `).replace("#include <normal_fragment_maps>",m0).replace("#include <opaque_fragment>",g0+`
#include <opaque_fragment>`)},r.addEventListener("dispose",()=>{a?.dispose(),i?.dispose();for(const f of s.slice(2))f.dispose();n.dispose()}),r}function Ji(e,t,o,s,n){const{bowl:i,rim:a,depth:r,lip:f}=oc(e,t,o,n),l=s-r+f,h=i>0?$(-.002,.005,e.level-l):0;return{y:i>0?Math.max(l,Math.min(s,e.level)):l,bowl:i,rim:a,pool:h}}function Ua(e,t,o,s,n,i){const a=e.slice();for(const r of t)for(let f=-14;f<=14;f++){const l=r[o]+f*r[s]*.12;l>n+.003&&l<i-.003&&!e.some(h=>Math.abs(h-l)<.002)&&a.push(l)}return a.sort((r,f)=>r-f),a.filter((r,f)=>!f||r-a[f-1]>.002)}function x0(e,t,o,s){const n=s-t.length;let i=0,a=0;for(;i+1<t.length||a+1<o.length;)a+1===o.length||i+1<t.length&&t[i]+t[i+1]<=o[a]+o[a+1]?(e.push(n+i,n+i+1,s+a),i++):(e.push(s+a,n+i,s+a+1),a++)}function b0(e,t,o){const{track:s,gravel:n}=e,i=et(Math.round(1024*o.s)),a=s.width*.5;function r(l,h){const c=o.d+Math.cos(l)*h*o.a,u=o.s+Math.sin(l)*h*o.b,d=X(s.sample(u),c,Eo(c,u,a,n)),p=Ji(o,c,u,d.y,n);return d.y=p.y,p.pool>.25?null:d}const f=Math.round(24+180*o.depth);for(let l=0;l<f;l++){const h=i()*Math.PI*2,c=r(h,.78+i()**1.5*.92);if(!c)continue;const u=.005+i()**2*.026,d=Q(n?9532502:7829109,.23+i()**2*1.14),p=t.pos.length/3;t.pos.push(c.x,c.y+u*.7,c.z),t.col.push(d.r,d.g,d.b);for(let m=0;m<4;m++){const g=h+m*Math.PI*.5,v=u*(.55+.67*i());t.pos.push(c.x+Math.cos(g)*v,c.y-.002,c.z+Math.sin(g)*v),t.col.push(d.r*.43,d.g*.43,d.b*.43),t.idx.push(p,p+(m+1)%4+1,p+m+1)}}if(!n)for(let l=0;l<5;l++){let h=i()*Math.PI*2;const c=.26+i()*.61;let u;for(let d=0;d<=6;d++){h+=(i()-.5)*.117;const p=r(h,1.02+d*c/6);if(!p)break;const m=t.pos.length/3,g=.008*(1-d/6);for(const v of[-1,1])t.pos.push(p.x+Math.sin(h)*g*v,p.y+.0027,p.z+Math.cos(h)*g*v),t.col.push(.013,.012,.011);u!==void 0&&t.idx.push(u,u+1,m,m,u+1,m+1),u=m}}}function y0(e){const{track:t,gravel:o}=e,s=t.width*.5,n=e.shallows=e.climate.wetness>0?new Xr(t):null,i=v0(e,n);if(e.andes)return C2(e,i,n);const a=Kr(t,!!n),r=et(1321),f=new xt({vertexColors:!0,side:nt}),l=o?36:14,h=Array.from({length:l+1},(d,p)=>s*(2*p/l-1)),c=[-s-2.4,-s-1.6,-s-.93,-s-.32,...h,s+.32,s+.93,s+1.6,s+2.4];function u(d,p){const m=[],g=[],v=[],x=[],w=[],y=[],b=[],z=a.filter(A=>A.s+A.b*1.72>=d&&A.s-A.b*1.72<=p),M=Ua(Array.from({length:p-d+1},(A,D)=>d+D),z,"s","b",d,p);for(const A of t.bridge||[])for(const D of[-.25,-.15,-.095,-.048,.048,.095,.15,.25])A+D>d&&A+D<p&&M.push(A+D);t.bridge&&M.sort((A,D)=>A-D);const S={pos:[],idx:[],col:[]};let C;for(const A of M){const D=t.sample(A),F=z.filter(j=>Math.abs(j.s-A)<j.b*1.71),T=F.length?Ua(c,F,"d","a",-s,s):c;C&&x0(g,C,T,m.length/3),C=T;for(const j of T){const L=Math.abs(j)<=s?4+(j/s+1)*l*.5:c.indexOf(j),q=X(D,j),U=Math.abs(j)-s,B=tc(A,j,s,o);if(t.layby){const I=((j+1.44-.13*Math.sin(1.6*A))/1.37)**2+((A-1.08)/4.2)**2;B.level+=.024+.239*(1-$(.34,1.32,I)),B.height*=.27}if(y.push(B.rut,B.level,B.trace),n){const I=Math.cos(D.heading),N=Math.sin(D.heading),O=D.bank-(t.layby?0:.04*j/(s*s));b.push(-I*O-N*D.slope,I*D.slope-N*O)}if(U>0){const I=Eo(Math.sign(j)*s,A,s,o),N=t.bridge,O=N?$(-1.5,0,Math.min(A-N[0],N[1]-A)):0,G=tt(U,.68*U,O);O>0&&q.copy(X(D,Math.sign(j)*(s+G))),q.y=tt(q.y+I-.028*G,e.ground(q.x,q.z)-.04,$(.5,2.22,G)*(1-O))}else q.y+=B.height+ec(t,A);const V=Q(16777215,.82+E(A*.08,L*.65)*.23+E(A*.38,L*.76)*.12);if(U>0&&V.lerp(Q(o?6904384:10196321),$(.45,2.3,U)*.85),o){const I=E(A*.062+j*.11,j*.21-A*.028),N=$(.15,.83,E(A*.017,1));V.multiplyScalar(.96+.12*E(A*.2,L)-.42*I*N)}const Y=F.find(I=>Math.abs(j-I.d)<1.68*I.a);if(Y){const I=Ji(Y,j,A,q.y,o),N=e.ground(q.x,q.z)+.004;q.y=Math.max(Math.min(N,q.y),I.y),w.push(I.bowl,I.rim,I.pool)}else w.push(0,0,0);m.push(q.x,q.y,q.z),v.push(V.r,V.g,V.b),x.push(j,A)}if(!Number.isInteger(A))continue;const R=(o?12:5)*E(A*.14,12);for(let j=0;j<R;j++){const L=r()<.5?1:-1,q=L*(s+.18-r()**2*(o?1.15:.49)),U=Math.min(s,Math.abs(q))*L,B=r()-.5,V=X(D,q,Eo(U,A,s,o)+.008,B),Y=o&&r()<.65,I=Q(Y?r()<.65?9986343:11632950:8747113,.44+r()*.84),N=(.011+r()**2*.038)*(Y?1.6:1),O=r()*6.28,G=Math.sin(O)*N,W=Math.cos(O)*N;if(z.some(J=>Math.hypot((A+B-J.s)/J.b,(q-J.d)/J.a)<1.17))continue;const H=S.pos.length/3;for(const[J,st,Z]of[[-1,0,0],[.1,.56,0],[.05,0,Y?.14:.45],[1,0,.03],[-.1,-.46,0]]){const lt=Z>0?1:.64;S.pos.push(V.x+G*J+W*st,V.y+Z*N,V.z+W*J-G*st),S.col.push(I.r*lt,I.g*lt,I.b*lt)}S.idx.push(H,H+1,H+2,H+1,H+3,H+2,H+3,H+4,H+2,H+4,H,H+2)}}for(const A of z)A.s>=d&&A.s<p&&b0(e,S,A);const _=ut(m,g,v,x);_.setAttribute("bed",new Mt(y,3)),n&&_.setAttribute("grade",new Mt(b,2)),_.setAttribute("damage",new Mt(w,3));const k=new ot(_,i);k.name="Road surface",k.receiveShadow=!0,e.put(k,e.range,!0);const P=new ot(ut(S.pos,S.idx,S.col),f);P.receiveShadow=!0,e.put(P,42)}for(let d=-82;d<t.length+88;d+=184)u(d,Math.min(t.length+88,d+184));t.layby||(u(-vs,-82),u(t.length+88,t.length+vs)),o||w0(e)}function w0(e){const t=[],o=[],s=[];for(const r of e.track.notes){if(r.severity>4)continue;const f=e.rand,l=r.dir==="right"?1:-1,h=l*(.4+f()*.86),c=r.s-5-f()*9,u=8+Math.round(f()*28);for(let d of[-1,1])for(let p=0;p<=u;p++){const m=p/u,g=d*.694+h*($(.05,1,m)-.73)+l*.08*m,v=e.track.sample(c+p);for(const y of[-1,1]){const b=g+.088*y,z=X(v,b,.007+Eo(b,c+p,e.track.width*.5,!1));t.push(z.x,z.y,z.z),s.push(y>0?1:0,m)}const x=t.length/3-4,w=e.track.potholes?.some(y=>Math.abs(y.s-(c+p-.5))<y.b+.5&&Math.abs(y.d-g)<y.a+.14);p&&!w&&o.push(x,x+1,x+2,x+1,x+3,x+2)}}if(!t.length)return;const n=Ce(32,128,(r,f,l)=>{for(let h=0;h<l;h++)for(let c=0;c<f;c++){const u=(.46+Math.sin(h*Math.PI/l)*.54)*Math.min(1,h/12,(l-h)/25)*Math.sin(c*Math.PI/f)**.32;r.fillStyle="rgba(16,14,12,"+u*(c%7===0?.34:.9)+")",r.fillRect(c,h,1,1)}},!1),i=new he({map:n,transparent:!0,opacity:.22,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),a=new ot(ut(t,o,null,s),i);e.group.add(a)}const M0=[[22,62,87,49],[26,60,88,47],[22,61,89,70],[42,94,82,44],[18,28,100,77],[18,89,79,34],[18,67,99,69],[63,82,91,91],[18,100,68,30],[61,96,65,24],[18,88,88,37],[18,80,96,58],[18,81,93,74],[20,20,100,75],[45,77,73,73],[61,83,81,72]];function As(e){if(!e)return new Ut(1,1.42).translate(0,.577,0);const t=new Ut(1,1.42,1,3),o=[1.075,.6,.2,-.12],s=t.attributes.position;for(let n=0;n<s.count;n++)s.setY(n,o[n>>1]);return t}const z0=M0.map(e=>new Dt(...e).multiplyScalar(.01));function k0(e,t,o){o&&(e.uniforms.crownWidths={value:z0});const s=o?`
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
    `)}function _0(e){const t=et(845809),o=[],s=368,{route:n}=e.survey,i=[];if(n){const a=1100+s*.71,[r,f,l,h]=n.bounds.map(c=>Math.floor(c/s));for(let c=r-4;c<=f+4;c++)for(let u=l-4;u<=h+4;u++)n.distance((c+.5)*s,(u+.5)*s)<a&&i.push([c,u])}else for(let a=-4;a<4;a++)for(let r=-11;r<4;r++)i.push([a,r]);for(const[a,r]of i){const f=[],l=a*s,h=r*s,c=41,u=s/c;for(let d=0;d<c;d++)for(let p=0;p<c;p++){const m=l+(p+t())*u,g=h+(d+t())*u,v=n?n.distance(m,g):Math.hypot(m,Math.max(0,g,-g-2600));if(v>(n?1100:1530)||n&&v<250||e.survey.green&&!e.survey.green(m,g))continue;const x=Xi(e.survey,m,g),w=E(.014*m,.017*g),y=$(.3,.86,x+.26*w),b=$(.65,.89,w)*(.27+.6*E(.061*m,.056*g));if(t()>y+b)continue;const z=!n&&v<309?e.nearest(m,g).d:v;if(z<127||t()>(n?$(245,300,z):$(127,203,z)))continue;const M=(8.6+7.61*w+6*x+7*t())*(.78+.22*y),S=Q(e.andes?w>.55?6257214:4941112:w>.58?6055996:5661004,.51+.57*t()),C=e.trees?.length>=14,_=e.andes?t()<.5?4:t()<.6?6:0:C&&t()<.72?t()<.533?8:t()<.68?9:10:t()<.48?0:t()<.67?1:2,k=e.ground(m,g)-.35,P=M*((C?1.03:1.17)+.54*t());e.survey.hills&&Bi(e.survey.hills,m,g,k+M)||f.push({x:m,y:k,z:g,h:M,pigment:S,width:P,kind:_,a:t()})}f.length&&o.push(f)}return o}function S0(e,t,o){const s=new Lt;for(const n of _0(e)){const i=As(e.trees?.length>=14),a=new ze(new Float32Array(n.length*2),2);i.setAttribute("cell",a);const r=new ae(i,o,n.length);for(let f=0;f<n.length;f++){const l=n[f],h=l.width*t[l.kind].aspect;a.setXY(f,l.kind%2*4+Math.floor(l.a*4),Math.floor(l.kind/2)),s.set(h,0,.039*l.h,l.x,0,l.h,0,l.y,0,0,0,l.z,0,0,0,1),r.setMatrixAt(f,s),r.setColorAt(f,l.pigment)}r.computeBoundingSphere(),r.layers.enable(pt),r.name="Mărișel • distant spruce",r.renderOrder=-9,e.put(r,1410,!0)}}function C0(e){const t=[[.42,.82,.59],[2.67,1,.48],[4.4,.74,.72]];let o=0,s=1;function n(r,f){const l=[],h=[],c=[],u=[],{position:d,color:p,uv:m}=r.attributes;for(const[g,v,x]of t){const w=l.length/3,y=Math.cos(g),b=Math.sin(g);for(let z=0;z<d.count;z++){const M=d.getX(z),S=d.getY(z),C=d.getZ(z),k=x*(1-(1-S)**3)+M*1.12,P=C*1.28+.09*S*S,A=y*k-b*P,D=b*k+y*P,F=v*S*(.36+.64*S)-.01;o=Math.max(o,Math.hypot(A,D)),f&&(s=Math.min(s,F)),l.push(A,F,D);const T=.58+.52*$(.06,.84,F);h.push(p.getX(z)*T,p.getY(z)*T,p.getZ(z)*T),c.push(m.getX(z),m.getY(z))}for(const z of r.index.array)u.push(w+z)}return ut(l,u,h,c)}const i=n(e.wood,!1),a=n(e.crown,!0);return{wood:i,crown:a,aspect:2.08*o,foot:s,layered:!0,atlas:e.atlas}}function P0(e,t,o){const s=et(1367),{track:n,ground:i}=e,a=n.width*.5,r=(f,l,h,c,u)=>{const d=X(l,h*c,0,(s()-.5)*7.89),{x:p,z:m}=d;if(n.gallery&&f>n.gallery[0]-4&&f<n.gallery[1]+4&&h<14||f<26&&h<a+5.23||f>n.length-14&&h<a+6.46||e.cascade?.clear(p,m,3.8))return;const g=i(p,m),v=Math.hypot(i(p+1.1,m)-g,i(p,m+1.1)-g)/1.1;if(v>1.16)return;const x=E(m*.028+3*p*.004,g*.01),w=E(p*.068,m*.077)*.6+.4*E(p*.026,m*.019),y=E(p*.18,m*.213),b=w+.21*y-.25*v+.081*s(),z=n.startAltitude+g,M=1-$(1671,1789,z+52*(x-.51));if(u&&M<.23)return;if(h>13&&x>.41&&M>.12&&s()<M**.76&&b>.225){const D=1.28+M*(3.74+12.81*s());if(!o(p,m,.67+.097*D))return;const F=D<4.2?9:s()<.46?3:s()<.78?10:s()<.45?13:1,T=Q(w>.57?5728074:5530714,.76+.62*s());t(d,F,D,D*(.78+.49*s()),T);return}if(u||b<.47||h>71||s()>1-$(1911,2070,z))return;const C=.47+(.49+1.91*(b-.47))*(.47+1.11*s()),_=C*(.41+.34*s());if(!o(p,m,.46+.11*_))return;const k=s()<.61,P=k?15:s()<.51?7:14,A=k?y>.43?4742201:6057543:y>.66?8938802:8557378;t(d,P,_,C*(.71+.39*s()),Q(A,(.81+.55*s())*(k?1.32:1.04)))};for(let f=-53;f<n.length+95;f+=3.27){const l=n.sample(f);for(const h of[-1,1])for(let c=0;c<9;c++){const u=a+1.89+64*s()**1.95;r(f,l,u,h,!1)}if(f<1087)for(let h=0;h<15;h++)r(f,l,66+168*s(),Wo(f),!0)}}const Uo=K,Ke=48,D0=(e,t)=>Math.floor(e/Ke)*65536+Math.floor(t/Ke),ro=.8,tr=.064,er=.32,or=.59,A0=e=>it(e*tr+er,or,1),qa=`clamp(h*${tr}+${er},${or},1.)`,Ts=128;function T0(e,t,o,s,n,i){const a=new Ee,r=new di(-4,4,o.height/(o.width*.25),0,.1,8);r.position.z=3;const f=new he({map:n,vertexColors:!0,side:nt,alphaTest:.32,toneMapped:!1}),l=i.map(p=>new he({map:p,vertexColors:!0,side:nt,alphaTest:.48,toneMapped:!1})),h=new he({map:s,vertexColors:!0,side:nt,toneMapped:!1});for(const[p,m]of t.entries())if(m)for(let g=0;g<4;g++){const v=new Qt;v.position.set(-3.5+p%2*4+g,Math.floor(p/2)+.094,0),v.scale.set(1/m.aspect,1/1.42,1);for(const[x,w]of[[m.wood,h],[m.crown,m.layered?l[m.atlas]:f]]){const y=new ot(x,w);y.rotation.y=g*rt/4,v.add(y)}a.add(v)}const c=e.getRenderTarget(),u=e.getClearColor(new vt),d=e.getClearAlpha();try{e.setRenderTarget(o),e.setClearColor(0,0),e.clear(),e.render(a,r)}finally{e.setRenderTarget(c),e.setClearColor(u,d),f.dispose(),h.dispose();for(const p of l)p.dispose()}}function j0(e,t,o,s,n,i){const a=!!e.andes,r=new xt({map:o,side:nt,vertexColors:!0,transparent:!0,forceSinglePass:!0}),f=new xt({map:s,vertexColors:!0,transparent:!0}),l=new he({map:t.texture,side:nt,transparent:!0,forceSinglePass:!0,depthWrite:a,alphaTest:.31}),h=new Kn({map:t.texture,side:nt,transparent:!0,forceSinglePass:!0,colorWrite:!1,alphaTest:.31}),c=new Kn({depthPacking:sc,map:t.texture,side:nt,alphaTest:.31}),u=g=>k0(g,t,e.trees?.length>=14);c.onBeforeCompile=u,h.onBeforeCompile=g=>{u(g),Object.assign(g.uniforms,i),g.vertexShader=`
      uniform int overlapCount;
      uniform vec3 eye;
      uniform float threshold,forestRange;
      varying float strength;
    `+g.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float reach=distance(instanceMatrix[3].xz,eye.xz);
      float h=instanceMatrix[1].y;
      float zone=threshold*${qa};
      // Solid cards have already written their own depth.
      if(${a}||gl_InstanceID>=overlapCount||reach<.69*zone){
        gl_Position=vec4(0.,0.,2.,1.);
        return;
      }
      int species=int(cell.y)*2+(int(cell.x)/4);
      float limit=(species==7||species>=14)?${Ts.toFixed(1)}:forestRange;
      strength=smoothstep(.57*zone,.9226*zone,reach)*(1.-smoothstep(.79*limit,limit,reach));
    `),g.fragmentShader=`varying float strength;
`+g.fragmentShader.replace("#include <alphatest_fragment>",`
        diffuseColor.a*=strength;
        #include <alphatest_fragment>
      `)};function d(g,v,x,w=!1){const y=w?"gl_InstanceID<overlapCount":v?"lod<=0.":"lod>=1.";v&&(u(g),g.vertexShader=`varying vec4 support;
`+g.vertexShader.replace("vMapUv=(vec2(card.x",`
          // The stem is often narrower than the last mip's coverage.
          float scaleX=instanceMatrix[0].x;
          support.xyz=vec3(card.x*scaleX,card.y,instanceMatrix[1].y);
          vMapUv=(vec2(card.x`),g.fragmentShader=`varying vec4 support;
`+g.fragmentShader),Object.assign(g.uniforms,i);const b=`
      varying float lod;
      ${w?"uniform int overlapCount;":""}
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
    `:"",S=x||v?`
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
        float zone=threshold*${qa};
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
          float limit=(species==7||species>=14)?${Ts.toFixed(1)}:forestRange;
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
        ${S}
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
        `)),v||ft(g,e,x?.93:1.04)}f.onBeforeCompile=g=>d(g,!1,!1),r.onBeforeCompile=g=>d(g,!1,!0);const p=n.map(g=>{const v=r.clone();return v.map=g,v.onBeforeCompile=r.onBeforeCompile,v.customProgramCacheKey=()=>"canopy-sway"+a,v});l.onBeforeCompile=g=>d(g,!0,!1);const m=l.clone();return m.depthWrite=!0,m.onBeforeCompile=g=>d(g,!0,!1,!0),m.customProgramCacheKey=()=>"canopy-depth-colour-"+a+t.height,f.customProgramCacheKey=()=>"conifer-wood"+a,r.customProgramCacheKey=()=>"canopy-sway"+a,l.customProgramCacheKey=()=>"canopy-distance-"+a+t.height,c.customProgramCacheKey=()=>"canopy-shadow-"+t.height,h.customProgramCacheKey=()=>"canopy-depth-"+a+t.height,{crown:r,layers:p,trunk:f,far:l,outer:m,depth:c,silhouette:h}}function F0(e){const{forest:t,alpine:o,track:s,gorge:n,steppe:i}=e,a=et(579+s.length),r=new Map,f=new Map,l=e.trees?.length>=14,h=s.width*.5,c=(g,v)=>Math.floor(g/3)*65536+Math.floor(v/3);function u(g,v,x){const w=c(g,v);for(let y=-1;y<=1;y++)for(let b=-1;b<=1;b++){const z=f.get(w+65536*y+b);if(z&&z.some(M=>(g-M.x)**2+(v-M.z)**2<x**2))return!1}return f.has(w)||f.set(w,[]),f.get(w).push({x:g,z:v}),!0}function d(g,v,x,w,y){const{x:b,z}=g;if(i&&e.bales?.some(j=>(j.x-b)**2+(j.z-z)**2<(x>4?9:2.27))||e.cascade?.clear(b,z,1.86)||e.hamlet?.clear(b,z,x>4?1.67:.7)||s.clearView?.(b,z)||e.creek?.clear(b,z)||e.plots?.clear(b,z,.81))return;for(const j of e.sightLines){const L=j.heading,q=b-j.x,U=z-j.z,B=q*Math.sin(L)-U*Math.cos(L);if(B>1.3||B<-11)continue;const V=q*Math.cos(L)+U*Math.sin(L);if(Math.abs(V)<j.width*.5+Math.min(1.7,w*.53))return}const M=(g.perch??e.ground(b,z))-(n?Math.min(.54,.048+.025*x):.014),S=rt*a(),C=(a()-.47)*(Mn(v)?.087:.19);let _=w*(.79+.41*a());const k=(.73+.54*a())*(v===7?1.18:1),P=e.nearest(b,z);if(e.hamlet&&(I2(b,z,P,x)||e.hamlet.rails?.clear(b,z,x>4?1.38:.48)))return;if(i){if(r1(P.s,P.lateral)||e.vines?.inside(b,z,x>4?2.45:.73))return;if(x>4){const{s:j,lateral:L}=P,q=j<730?-7.04:j>837&&j<1510||j>2490?7.04:0;if(q&&Math.abs(L-q)<5.4)return}}if(e.control&&e.control.extent(P)<(x>4?1.52:.26))return;if(n&&g.perch===void 0){if(P.s>317&&P.s<414&&P.d<10)return;if(P.s>1070&&P.s<2900){const j=P.s<1958==P.lateral>0;if(P.d<(j?9.32:6.25))return}}const A=v===7||v===14?1.06:x<6?1.58:2.17;if(P.d<h+A&&!s.layby)return;const D=v===15?e.pine:e.trees?.[v];if(D&&!s.layby){if(e.plots&&x>2)for(const L of e.plots.sites){if(L.kind!=="cabin"||Math.abs(L.s-P.s)>43)continue;const q=b-L.x,U=z-L.z,B=L.y+8.81-M;if(B<D.foot*x||M+x<L.y)continue;const V=Math.abs(q*L.u+U*L.v)-6.21,Y=Math.abs(q*L.v-U*L.u)-5.29,I=Math.hypot(Math.max(0,V),Math.max(0,Y))-.22-Math.abs(C)*Math.min(B,x),N=Math.min(1,I/(Math.max(w,_)*D.aspect*.5));if(N<.38)return;w*=N,_*=N}const j=P.y-M+3.68;if(Math.min(D.foot,.178)*x<j){const L=P.d-h-.26-Math.abs(C)*it(j,0,x),q=Math.max(w,_)*D.aspect*.5,U=Math.min(1,L/q);if(U<.42)return;w*=U,_*=U,D.foot<.141&&(x*=Math.sqrt(U))}}const F=D0(b,z);r.has(F)||r.set(F,[]);const T=v===4||v===12,R=Q(Mn(v)?15390924:T?16775668:16375749,k*(T?1.7:1.04));v!==7&&v<14&&g.perch===void 0&&x>2.65&&P.d<100&&e.course?.post({x:b,y:M,z},it(.013*x,.062,.36),x*.81,"tree"),r.get(F).push({x:b,y:M,z,kind:v,h:x,width:w,depth:_,lean:C,a:S,pigment:y,trunk:R})}const p=o?140:t?99:186;function m(g){if(s.layby||g>=0&&g<=s.length)return s.sample(g);const v=s.sample(it(g,0,s.length)),x=g-v.s;return v.x+=Math.sin(v.heading)*x,v.z-=Math.cos(v.heading)*x,v}if(e.andes&&e.survey)D2(e,d,a,E);else if(!o)for(let g=-133;g<s.length+163;g+=1.83){const v=m(g);for(const x of[-1,1]){const w=t?16:n?13:i?2:7;for(let y=0;y<w;y++){const b=(y+a())/w,z=h+(t?2.16:4)+b*p,M=X(v,z*x,0,(a()-.5)*(7+b*21)),{x:S,z:C}=M,_=E(.016*S,.018*C),k=E(.064*S,.052*C),P=E(g*.009+x*4,5.23+b);if(t){const U=(.32+.36*k+.47*_)*(.68+.46*P);if(a()>U||P<.235&&z<26)continue}else{const U=e.survey?Xi(e.survey,S,C):0;if(i&&(E(.009*S,.025*C)<.65||k<.63||e.ground(S,C)<e.waterLevel+1.4))continue;const B=it(2.66*_+.66*k-1.19)*(.56+.63*b);if(a()>Math.min(1,.84*B+.89*U+(n?.23:0)))continue}if(e.buildings.some(U=>(M.x-U.x)**2+(M.z-U.z)**2<(U.r+1.6)**2)||(z<34||z>52&&Math.abs(v.curvature)>.017)&&(g<0||g>s.length?Math.hypot(z,Math.max(0,-100-g,g-s.length-110)):e.nearest(S,C).d)<h+(t?2.21:n?2.56:4.71)||!u(S,C,t?2.41:n?3.58:4.12))continue;if(l&&!s.layby){const U=!t&&b<.23,B=E(S*.021+.36,C*.018),V=U&&e.hamlet?.near(S,C),Y=i?0:n?.62+.48*_-.34*(1-b):t?.588+.41*k-.254*P-.105*(1-b):V?.11:U?.25+.33*k:.54+.34*_,I=a(),N=a(),O=I<Y,G=O?N<.19?0:N<.33?1:N<.42?2:N<.52?3:N<.723?8:N<.914?9:N<.986?10:13:N<.116?4:N<(V?.41:.636)?6:N<(V?.87:.76)?11:12,W=it(.48*a()+.32*B+.18*k+.07*_),H=(t?12.4:n?10.3:7.8)+(t?17:15.8)*W,J=O?G===3?3.2+W*10:G===9?H*(.41+.56*a()):H:G===11?3.3+6.6*W:(V?4.7:6.4)+(t?13:10.73)*W,st=J*(O?.79+.47*a():G===4?.94+.62*a():.77+.434*a()),Z=.61*E(S*.031,C*.037)+.39*a(),lt=(.668+.714*a())*(t?O?.88:1.37:O?.956:1.29),ct=O?G===13?9070397:Z>.62?6977098:Z>.43?6123855:5466461:n?Z>.78?12041561:Z>.59?9479746:Z>.395?7705665:5732408:i?Z>.7?12696945:Z>.53?10789974:9016392:t?Z>.72?13258258:Z>.535?14128935:Z>.41?11903794:7768643:Z>.78?11825191:Z>.59?12031808:Z>.395?9605952:6651975;d(M,G,J,st,Q(ct,lt));continue}const A=t?a()<.76+.47*k-.13*P:a()<it(k*1.35-.48),D=A?a()<.16?3:a()<(s.layby?.46:.29)?2:a()<.46?1:0:a()>.32?4:6,F=it(.39*a()+.46*_+.23*k),T=A?D===3?4+F*10:10.8+20*F:t?5+F*13:4+F*12.4,R=T*(A?.79+.47*a():t?.71+.53*a():.88+.77*a()),j=.59*E(S*.031,C*.037)+.41*a(),L=(.63+.59*a())*(t?1:A?.86:1.09),q=A?Q(k>.47?6519656:6912081,L):Q(j>.77?11825704:j>.57?12359222:j>.4?10263362:7899204,L);d(M,D,T,R,q)}}}if(!e.andes)for(let g=-48;g<s.length+70;g+=o?3.5:1.24){const v=m(g);for(const x of[-1,1]){const w=E(.065*g+x*42,.31);if(a()>(o?.52:t?1.25:n?1.49:i?.245:.84)*w)continue;const y=1+Math.floor(a()*(t?4:n?3:2));for(let b=0;b<y;b++){const z=h+1.41+a()**1.21*(t?9:o?6:8),M=X(v,z*x,0,(a()-.5)*5.7);if((g<10&&g>-10||g>s.length-8&&g<s.length+5)&&z<h+5.9||x>0&&g>33&&g<71&&z<h+4.4||e.buildings.some(T=>(M.x-T.x)**2+(M.z-T.z)**2<(T.r+.6)**2))continue;const S=!o&&a()<(t?.38:n?.31:i?0:.095)&&z>h+3,C=o?.22+.74*a():S?1.29+a()*5.28:.67+3.1*w*a(),_=C*(S?1.42:.93+.69*a()),k=E(M.x*.07,M.z*.07)*.74+.26*a(),P=n?k>.73?10333769:k>.58?8757301:k>.29?6982194:5339187:t&&!s.layby?k>.71?14177815:k>.584?14980916:k>.455?11118385:k>.32?9675338:6521907:k>.77?13668657:k>.61?12627266:k>.37?9871938:7702321,A=l&&E(M.x*1.05,M.z*1.73)>.57?14:7,D=o||!l?1.44:S?1.01:A===14?1.32:t?.798:.602,F=Q(S?7702880:o?8618838:P,(.78+.74*a())*D);d(M,S?C<2.8?5:3:A,C,_,F)}}}if(n){const g=(x,w,y,b)=>{const z=b?1.16+4.4*a()**1.4:6.4+12.3*a(),M=a()<(b?.19:y>.74?.87:.42),S=M?b?3:a()<.46?1:8:b?a()<.28?14:7:a()<.43?6:11;u(x,w,b?1.64:3.26)&&d({x,z:w},S,z,z*(M?.67+.44*a():.84+.73*a()),Q(M?5400648:b?a()<.5?7505977:9219387:8363592,.66+.74*a()))};let v=0;for(const x of e.creek.rows){if(v++%2)continue;const w=E(x.length*.044,.51);for(const y of[-1,1]){if(a()>.3+.77*w)continue;const b=y*(x.radius+.44+a()**1.84*8.46);g(x.x+b*x.dx,x.z+b*x.dz,w,Math.abs(b)<x.radius+2.25||a()<.38)}}for(let x=68;x<s.length-50;x+=1.17){const w=s.sample(x);for(const y of[-1,1]){if(x>1050&&x<2900&&y===(x<1958?1:-1))continue;const b=h+1.87+a()**1.23*19.76,z=X(w,b*y),M=e.ground(z.x,z.z),S=Math.hypot(e.ground(z.x+1,z.z)-M,e.ground(z.x,z.z+1)-M);S<2.1&&E(x*.045,b*.16)>.23&&g(z.x,z.z,S,b<7.2||a()<.51)}}}if(i&&l){const g=et(289512);for(const v of e.buildings){const{s:x,lateral:w}=e.nearest(v.x,v.z),y=s.sample(x),b=Math.sign(w),z=Math.abs(w),M=4.26+g(),S=g()<.54?6:11;for(let C=0;C<5;C++)for(let _=-3;_<=3;_++){if(C<2&&Math.abs(_)<2||g()<.27)continue;const k=z+(C-.6)*M+(g()-.5)*1.25,P=X(y,k*b,0,_*M+g()*1.7),{x:A,z:D}=P;if(e.nearest(A,D).d<9.56||e.ground(A,D)<e.waterLevel+1.3||e.buildings.some(R=>(A-R.x)**2+(D-R.z)**2<(R.r+1.9)**2)||!u(A,D,3.38))continue;const F=3.81+g()*2.57+(C===4?2:0),T=g()<.14?12:S;d(P,T,F,F*(.92+.48*g()),Q(T===12?9019472:g()<.57?6847026:9545280,.83+g()*.52))}}}for(const g of e.ledges||[])u(g.x,g.z,2.4)&&d({x:g.x,z:g.z,perch:g.y},a()>.5?9:1,g.h,g.h*(.62+.23*a()),Q(5467717,.7+.81*a()));if(o&&l&&P0(e,d,u),t&&l&&!s.layby){const g=s.sample(s.length);for(let v=0;v<1480;v++){const x=s.length+112+a()*99,w=(a()-.5)*122,y=X(g,w,0,x-s.length);if(!u(y.x,y.z,2.4))continue;const b=16+14*E(.089*w,.047*x)+a()*11,z=a()<.39?8:a()<.28?10:a()<.7?1:0;d(y,z,b,b*(.46+.38*a()),Q(6453084,.46+.32*a()))}}if(s.layby){for(let g=0;g<305;g++){const v=4.26+Math.pow(a(),1.38)*27,x=.31+a()*39-2*v*.26;if(e.nearest(v,x).d<h+1.18||!u(v,x,1.35))continue;const w=12+15*a(),y=Math.floor(3*a());d({x:v,z:x},y,w,w*(.78+a()*.45),Q(6845520,.78+.53*a()))}for(let g=0;g<89;g++){const v=4.54+Math.pow(a(),1.32)*9.2,x=-2+15.2*a();if(e.nearest(v,x).d<h+.97||!u(v,x,.78))continue;const w=.55+2.86*a()**1.7,y=a()<.24,b=y?6714958:a()<.31?13010995:a()<.52?12233805:8491827;d({x:v,z:x},y?5:l?14:7,w,w*(1.12+.55*a()),Q(b,.81+1.39*a()))}}return r}function L0(e){let t=0;for(const o of e.values())t+=o.length;return Math.max(1,t)}function R0(e){e.alpine&&e.trees?.[9]&&(e.pine=C0(e.trees[9]));const t=F0(e),o=e.pine?[1,3,7,9,10,13]:[7],s=Array.from({length:Math.max(e.trees?.length||0,8)},(n,i)=>e.alpine&&!o.includes(i)?null:e.trees?.[i]??fa(i));return e.trees?.length===14&&s.push(fa(7)),e.pine&&s.push(e.pine),e.woodland={beds:t,models:s,cell:Ke},e.woodland}const Ba=160;function U0(e){const t=new Map;for(const o of e.values())for(const s of o){const n=s.kind===7||s.kind>=14,i=Math.floor(s.x/Ba)+" "+Math.floor(s.z/Ba)+(n?" shrub":"");let a=t.get(i);a||t.set(i,a={shrub:n,trees:[]}),a.trees.push(s)}return[...t.values()]}function q0(e,t,o,s){const n=As(e.trees?.length>=14),i=new Lt;return U0(t).map(({shrub:a,trees:r})=>{const f=new qt;f.setIndex(n.index);for(const[p,m]of Object.entries(n.attributes))f.setAttribute(p,m);const l=new ze(new Float32Array(r.length*2),2);f.setAttribute("cell",l);const h=new ae(f,s.far,r.length),c=new qs,u=new Uo;let d=0;return r.forEach((p,m)=>{const g=p.width*o[p.kind].aspect,v=-Math.sin(p.lean)*p.h;i.set(g,0,v*Math.cos(p.a),p.x,0,p.h,0,p.y,0,0,-v*Math.sin(p.a),p.z,0,0,0,1),h.setMatrixAt(m,i),h.setColorAt(m,p.pigment),l.setXY(m,p.kind%2*4+Math.round(4*p.a/rt)%4,Math.floor(p.kind/2)),d=Math.max(d,g+Math.abs(v)+.42*p.h),c.expandByPoint(u.set(p.x,p.y,p.z)).expandByPoint(u.set(p.x,p.y+p.h,p.z))}),h.boundingSphere=c.expandByScalar(d).getBoundingSphere(new Tn),h.matrixAutoUpdate=!1,h.layers.enable(pt),h.castShadow=!0,h.customDepthMaterial=s.depth,h.name="Stand of trees",e.group.add(h),{o:h,shrub:a}})}function B0(e){const{beds:t,models:o}=R0(e);e.canopy=n1(e,t);const s=e.texture("/ground/fir_tree_01_bark_diff.webp"),n=[];e.trees&&n.push(e.texture("/ground/canopy.webp")),e.trees?.length>6&&n.push(e.texture("/ground/stand.webp"));for(const D of n)D.anisotropy=1;const i=Jl(),a=e.alpine?160:me?128:256,r=new Re(8*a,(o.length>8?16:8)*a,{minFilter:te,magFilter:Ct,generateMipmaps:!0,colorSpace:$t,depthBuffer:!0}),f={overlapCount:{value:0},clearDepth:{value:0},eye:{value:new Uo},threshold:{value:40},windTime:{value:0},forestRange:{value:1270},skyFill:{value:new vt(1,1,1).multiplyScalar(e.climate.leaf)},canopySun:{value:new Uo(...Je(e.track)).normalize()},sunStrength:{value:Math.min(1,e.climate.sun*.24)}},l=j0(e,r,i,s,n,f),h=e.survey&&!e.alpine;if(h&&!e.steppe){const D=l.far.clone();D.depthWrite=!0,D.onBeforeCompile=l.far.onBeforeCompile,D.customProgramCacheKey=l.far.customProgramCacheKey,S0(e,o,D)}e.prepareWoodland=D=>T0(D,o,r,s,i,n),e.disposeWoodland=()=>{r.dispose(),l.depth.dispose(),e.canopy?.map.dispose()};const c=[];function u(D,F,T){const R=new ae(D,F,T);return R.count=0,R.frustumCulled=!1,R.matrixAutoUpdate=!1,R.instanceMatrix.setUsage(Ft),R.instanceColor=new ze(new Float32Array(3*T),3),R.instanceColor.setUsage(Ft),R.boundingSphere=new Tn(new Uo,1),c.push(R),e.group.add(R),R}const d=o.map((D,F)=>{if(!D)return;const T=e.andes?480:F===7||F===14?283:228,R=u(D.wood,l.trunk,T);R.receiveShadow=!0;const j=u(D.crown,D.layered?l.layers[D.atlas]:l.crown,T);j.receiveShadow=!0,R.renderOrder=-7;const L=F===14||F===7||F===5||F===15;return j.renderOrder=L?-5.8:F===3||F===11?-5.9:-6,e.mirrorDetail?.register(R,null),e.mirrorDetail?.register(j,null),e.track.layby&&(R.layers.enable(pt),j.layers.enable(pt)),{trunk:R,crown:j}}),p=e.andes?q0(e,t,o,l):null,m=p?1:L0(t),g=As(e.trees?.length>=14),v=new ze(new Float32Array(m*2),2);v.setUsage(Ft),g.setAttribute("cell",v);const x=u(g,l.outer,m);x.layers.enable(pt);let w;e.captureTrees=D=>{D&&(w=f.threshold.value),f.threshold.value=D&&!e.track.layby?.01:w};const y=As(e.trees?.length>=14);y.setAttribute("cell",v);const b=new ae(y,l.silhouette,1);b.instanceMatrix=x.instanceMatrix,b.boundingSphere=x.boundingSphere,b.count=0,b.matrixAutoUpdate=!1,b.frustumCulled=!1,b.castShadow=!0,b.customDepthMaterial=l.depth,b.renderOrder=-5,b.name="Crown depth and sunlight",e.group.add(b),e.mirrorDetail?.register(b,null);const z=new ae(g,l.far,1);z.instanceMatrix=x.instanceMatrix,z.instanceColor=x.instanceColor,z.boundingSphere=x.boundingSphere,z.count=0,z.matrixAutoUpdate=!1,z.frustumCulled=!1,z.layers.enable(pt),z.renderOrder=-8,z.name="Crown transitions",e.group.add(z),x.renderOrder=-8.5;const M=new Se,S=new Uo,C=16,_=new Array(1280*C);let k;function P(D,F){D.setMatrixAt(D.count,M.matrix),D.setColorAt(D.count++,F)}function A(D,F,T){const R=D.position;S.copy(R),f.threshold.value=T,f.forestRange.value=F,F=p?T+ro:F+ro;for(const I of c)I.count=0,I.boundingSphere.center.copy(R);const j=Math.floor((R.x-F)/Ke),L=Math.floor((R.x+F)/Ke),q=Math.floor((R.z-F)/Ke),U=Math.floor((R.z+F)/Ke);_.fill(null,0,Math.floor(F*C)+1);for(let I=j;I<=L;I++)for(let N=q;N<=U;N++){const O=t.get(I*65536+N);if(O)for(const G of O){const W=(G.x-R.x)**2+(G.z-R.z)**2;if(W>F*F||(G.kind===7||G.kind>=14)&&W>(Ts+ro)**2)continue;const H=Math.floor(Math.sqrt(W)*C);G.next=_[H],_[H]=G}}function B(I){for(let N=_[I];N;N=N.next){const O=T*A0(N.h)+ro;if(I<=O*C){const{trunk:st,crown:Z}=d[N.kind];st.count<st.instanceMatrix.count&&(M.position.set(N.x,N.y,N.z),M.rotation.set(0,N.a,N.lean,"YXZ"),M.scale.set(N.width,N.h,N.depth),M.updateMatrix(),P(st,N.trunk),P(Z,N.pigment))}if(p)continue;const G=o[N.kind],W=N.width*G.aspect,H=-Math.sin(N.lean)*N.h;M.matrix.set(W,0,H*Math.cos(N.a),N.x,0,N.h,0,N.y,0,0,-H*Math.sin(N.a),N.z,0,0,0,1);const J=Math.round(4*N.a/rt)%4;v.setXY(x.count,N.kind%2*4+J,Math.floor(N.kind/2)),P(x,N.pigment)}}const V=Math.ceil((T+ro)*C);for(let I=V;I>=0;I--)B(I);z.count=f.overlapCount.value=x.count,z.visible=z.count>0;for(let I=Math.floor(F*C);I>V;I--)B(I);function Y(I,N){I.clearUpdateRanges(),I.addUpdateRange(0,N*I.itemSize),I.needsUpdate=!0}p||Y(v,x.count),b.count=x.count,b.visible=x.count>0;for(const I of c)I.visible=I.count>0,I.visible&&(Y(I.instanceMatrix,I.count),Y(I.instanceColor,I.count))}e.updateWoodland=(D,F,T,R,j=0)=>{f.clearDepth.value=j,f.windTime.value=R===void 0?f.windTime.value+D*1.46:R*1.46,f.skyFill.value.setScalar(e.climate.leaf),f.sunStrength.value=Math.min(1,e.climate.sun*.24);const{plants:L}=Rs(T),q=L==="low"||L==="minimum",U=L==="high"||L==="ultra";f.eye.value.copy(F.position);const B=(e.forest?e.track.layby?212:344:e.alpine?442:e.gorge?865:h?1270:415)*({minimum:.6,low:.76,ultra:e.andes?1.35:1}[L]||1);if(p)for(const{o:V,shrub:Y}of p){const I=(Y?Ts:B)+V.boundingSphere.radius,N=F.position.distanceToSquared(V.boundingSphere.center);V.visible=N<I*I,V.renderOrder=-8.9+.8*Math.min(1,Math.sqrt(N)/2400)}k===L&&S.distanceToSquared(F.position)<ro**2||(k=L,A(F,B,e.andes?{minimum:15,low:27,medium:40,high:52,ultra:72}[L]:q?21:e.track.layby?60:U?44:32))}}function Mo(e=!1){const t=[],o=[],s=[],n=[];for(let i=0;i<(e?1:2);i++)for(let a=0;a<3;a+=e?2:1){const r=a-1,f=(1-r*r)*.19,l=i?f:r,h=i?r:f,c=t.length/3;t.push(l,0,h,l+r*.046,1,h-.066),o.push(.5+.496*r,.003,.5+.496*r,.997),s.push(.39,.42,.45,1.08,1.06,1.04),a&&n.push(c-2,c-1,c,c,c-1,c+1)}return ut(t,n,s,o)}function Yn(e,t=!1){const o=e.texture("/ground/verge.webp");o.anisotropy=4;const s=new xt({map:o,vertexColors:!0,side:nt,alphaTest:.16,alphaToCoverage:!0});return s.onBeforeCompile=n=>{ft(n,e,1.16),Rt(n,e,.87),Object.assign(n.uniforms,{vergeTime:e.lampUniforms.rainClock,breeze:{value:e.climate.wind},leafChance:{value:t?.032:e.forest?.35:e.alpine?.064:.18}}),n.vertexShader=`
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
      `),t&&!e.steppe&&e.survey&&(n.uniforms.heathNoise={value:de(e)},n.uniforms.localLand={value:$o(e)},n.fragmentShader=Bs+n.fragmentShader.replace("#include <color_fragment>",`
          ${Ki}
          float silk=clamp(.61+1.56*meadowLum(diffuseColor.rgb),.65,1.81);
          diffuseColor.rgb=grass*silk*mix(vec3(1.),vColor.rgb,.64);
        `))},s.customProgramCacheKey=()=>t?e.steppe?"stubble":"standing-hay":"roadside-meadow",s}function N0(e){const{track:t}=e,o=et(165193),s=Ie(e,Mo(),Yn(e,!0),185,56),n=Q(15003069),i=Q(16773078),a=Q(12304287),r=t.width*.5;for(let f=-86;f<t.length+106;f+=1.34){const l=t.sample(f);for(const h of[-1,1])for(let c=0;c<57;c++){const u=(c+o())/57,d=r+4.87+u*(63+61*u),p=X(l,d*h,0,(o()-.5)*(3.57+6*u)),{x:m,z:g}=p,v=E(.051*m+.019*g,.022*g+.009*m),x=E(m*.202,g*.235),w=E(m*.037-57.2,.027*g),y=$(.19,.62,v*.69+x*.31);if(o()>.17+.78*y-.12*u||u>.39&&Math.abs(l.curvature)>.012&&h*l.curvature>0||e.hamlet.clear(m,g,1.1)||e.nearest(m,g).d<r+4.44)continue;const b=e.ground(m,g),z=(.28+.37*y+.17*x+.23*o())*(.73+.43*u),M=(.66+.76*o()+.76*u)*(.78+.36*y),S=n.clone().lerp(i,it(.65*w+.46*x+o()*.33-.12));S.lerp(a,.11+.53*(1-y)),S.multiplyScalar(.96+.29*o()),s.add(m,b-.087*z,g,0,o()*rt,0,M,z,M,S,1)}}s.finish(Mo(!0))}function V0(e){const{track:t,forest:o,alpine:s}=e,n=et(t.length+8423),i=t.width*.5,a=Ie(e,Mo(),Yn(e),107,35),r=Q(e.steppe?12037984:e.gorge||e.andes?8367948:o?10008162:s?11123042:10598756),f=Q(e.steppe?16766865:e.gorge||e.andes?12041562:o?14791008:s?15514985:16766092),l=Q(e.gorge||e.andes?5467708:o?6911817:10128225),h=e.gorge?.166:o?.255:s?.204:.239;for(let c=-52;c<t.length+62;c+=h){const u=t.sample(c);for(const d of[-1,1]){const p=E(c*.039,d),m=E(c*.012,d*76);for(let g=0;g<8;g++){const v=(g+n())/8,x=.44+.26*E(c*.37,7.23*d)+.18*(m-.45),w=i+x+v*v*(o?6.6:s?10.3:8.7);if(t.gallery&&c>t.gallery[0]-1&&c<t.gallery[1]+1&&w<6.56)continue;const y=X(u,d*w,0,(n()-.5)*1.3),b=E(y.x*.62,y.z*.62)*.56+p*.44,z=.07+1.79*(b-.08)+.61*(m-.49)-v*.16;if(n()>it(z,.11,1))continue;const M=e.ground(y.x,y.z),S=e.ground(y.x+.52,y.z)-M,C=e.ground(y.x,y.z+.52)-M,_=Math.hypot(S,C);if(_>(e.gorge?.72:.54))continue;const k=1-$(.24,.57,_)*.68,P=.49+.47*E(y.x*.32,y.z*.32)+.49*n(),A=$(.41,1.36,w-i),D=(.22+b*.47+.23*n()**2)*P*(.51+A*.63)*k*(e.steppe?.81:o?.88:1),F=D*(.73+n()*.68),T=it(E(y.x*.21,y.z*.21)*1.43+n()*.49-(e.steppe?.254:e.gorge||e.andes?.98:o?.73:.51)),R=r.clone().lerp(f,T).lerp(l,.54*v*m);R.multiplyScalar((.76+n()*.61)*(.91+.25*b)),a.add(y.x,M-D*.076-.009,y.z,0,n()*rt,0,F,D,F,R,1)}}}a.finish(Mo(!0))}function I0(e){const t=et(319247),o=Ie(e,Mo(),Yn(e,!0),163,63);for(let s=-48;s<e.track.length+64;s+=1.02){const n=e.track.sample(s);for(const i of[-1,1]){const a=E(.021*s,i*27);for(let r=6.9;r<53;r+=.89+.027*r){const f=X(n,(r+(.89+.019*r)*(1.56*t()-.78))*i,0,1.66*t()-.83),{x:l,z:h}=f;if(e.vines?.inside(l,h)&&t()>.13||Math.abs(n.curvature)>.008&&e.nearest(l,h).d<6.12)continue;const c=E(l*.098,h*.072);if(t()*.72>c+.17)continue;const u=e.ground(l,h);if(u<e.waterLevel+.79)continue;const d=.79+.84*t()+.022*r,p=(.226+.394*t())*(.63+.62*c)*(.74+.7*a),m=Q(a>.57?15714938:c>.42?12627287:14270328,.73+t()*.62);o.add(l,u-.035,h,0,.51+t()*2.49,0,d,p,d,m,1)}}}o.finish(Mo(!0))}function E0(e,t){const o=new xt({map:t,alphaTest:.39,alphaToCoverage:!0,side:nt,vertexColors:!0});return o.onBeforeCompile=s=>{Rt(s,e,.85),ft(s,e,.86),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal=normalize(mix((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal,.23));
    `)},o}function cn(e,t){const o=new je(2,2,2,e,e,e),s=o.attributes.position,n=new Map,i=[],a=[],r=[],f=[];for(let h=0;h<s.count;h++){const c=s.getX(h),u=s.getY(h),d=s.getZ(h),p=Math.round(c*e)+32*Math.round(u*e)+1024*Math.round(d*e);if(!n.has(p)){n.set(p,a.length/3);const m=d+.24*c-.32*u,g=u-.29*d+.17*c,v=E(t+c*1.7+d*.74,1.53*g),x=E(m*6.2+t,g*7.9+c),w=Math.abs(E(3.9*m+t,1.2*g+c)-.48),y=Math.abs(E(c+m,4.2*g+t)-.52),b=Math.max(it(1-w*8),it(1-y*11)),z=(.82+.31*v+.105*x-.15*b-.094*u)/Math.pow(c**4+u**4+d**4,.25),M=c*z+.16*u,S=u*z+.14*d-.08*c,C=d*z+.09*u;a.push(M,S,C),f.push(C,S);const _=(.52+.5*it(u+.4)+.19*x)*(1-.42*b)*(.77+.35*v);r.push(_,_,_)}i.push(n.get(p))}const l=ut(a,Array.from(o.index.array,h=>i[h]),r,f);return o.dispose(),l}function W0(e){const t=e.rand,o=new xt({map:e.texture("/ground/rock_face_diff.webp"),normalMap:e.texture("/ground/rock_face_nor_gl.webp",!0),normalScale:new gt(.91,.91),vertexColors:!0});o.onBeforeCompile=l=>{ft(l,e,.8),l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`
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
    `)};const s=new Jt(e,cn(4,27),o,660,135,!0),n=new Jt(e,cn(8,43),o,375,84,!0),i=new Jt(e,cn(2,12),o,113,76,!1),{track:a,alpine:r}=e,f=a.width/2;for(let l=-48;l<a.length+72;l+=.9+t()*2.9){const h=a.sample(l);if(t()<(r?.79:.24)){const b=t()<.8?1:-1,z=X(h,(f+1.6+t()*3.2)*b),M=.09+.51*t()**3;i.add(z.x,e.ground(z.x,z.z),z.z,.12,t()*rt,.2,M,M*(.5+t()*.58),M*1.3,Q(15066328,.68+.64*t()))}if(!r||t()>.68)continue;const c=f+5+t()**1.7*54,u=X(h,(t()<.89?1:-1)*c),d=e.nearest(u.x,u.z),p=Math.min(d.d-f-2,(1+t()*7)*(.3+1.13*E(l*.019,1)));if(p<.34)continue;const m=e.ground(u.x,u.z),g=t()<.57,v=Q(g?15131093:16776946,.73+.56*t()),x=d.d-f<15&&p>1.15?n:s,w=Math.floor(E(l*.24,3)*4)*Math.PI*.5,y=Math.min(p,(d.d-f-1.42)*.59);x.add(u.x,m-.22*y,u.z,.19*t(),w-.36-h.heading+t()*.47,-.22+t()*.47,y*.86,y*(g?1.49:.68),y*1.07,v)}i.finish(),s.finish(),n.finish()}function O0(e){const{track:t,forest:o,alpine:s}=e,n=et(1696),i=[],a=[],r=[];for(let c=0;c<16;c++){const u=c*2.39+n()*.3,d=Math.sin(u),p=Math.cos(u),m=.08+n()*.21,g=d*m,v=p*m,x=.22+n()*.52,w=(.66+n()*.51)*(1.12-.5*x),y=i.length/3,b=n()*rt,z=.009+n()*.017,M=z*Math.sin(b),S=z*Math.cos(b);i.push(g-M,0,v-S,g+M,0,v+S),i.push(g+x*d*.21-M*.75,w*.62,v+x*p*.21-S*.75,g+x*d*.21+M*.75,w*.62,v+x*p*.21+S*.75),i.push(g+x*d,w,v+x*p),a.push(y,y+1,y+2,y+2,y+1,y+3,y+2,y+3,y+4);const C=n()<.36;for(const _ of[.26,.25,.81,.94,1.35])r.push(_*(C?1.26:.79),_,_*(C?1.15:.8))}for(let c=0;c<3;c++){const u=rt*n(),d=Math.sin(u),p=Math.cos(u),m=.98+n()*.43,g=i.length/3;for(const[v,x,w,y,b]of[[0,.09,.009,0,.24],[1,.18,.007,.81,1.02],[2,.23,.033,.89,1.85],[3,.31,.002,1,2.1]]){for(const z of[-1,1])i.push(d*x+z*p*w,m*y,p*x-z*d*w),r.push(b*1.38,b,b*.96);if(v){const z=g+2*v;a.push(z-2,z-1,z,z,z-1,z+1)}}}const f=ut(i,a,r),l=new xt({vertexColors:!0,side:nt}),h=Ie(e,f,l,33,21);for(let c=-14;c<t.length+12;c+=o?.49:.34){const u=t.sample(c);for(const d of[-1,1]){const p=E(c*.13,d);if(n()>.43+p)continue;const m=n();if(t.gallery&&c>t.gallery[0]-1&&c<t.gallery[1]+1)continue;const g=X(u,(t.width/2+.77+m*1.81)*d,0,n()*.58),v=e.ground(g.x,g.z),x=(.18+n()*.34)*(.58+p)*(.75+m*.55),w=E(c*.24,d*3)+.21*n()>.61,y=Q(e.gorge||e.andes?w?10201154:7836996:w?s?13018465:14006377:o?8687684:10791256,.73+n()*.64);h.add(g.x,v-x*.18,g.z,0,n()*rt,0,x,x,x,y,.31)}}h.finish(null)}function G0(e){e.stones?rf(e):W0(e),V0(e),e.hamlet&&N0(e),e.steppe&&I0(e),O0(e),$0(e),B0(e)}function Na(e,t,o,s=.28){const n=E0(e,e.texture(t));return n.alphaMap=e.texture(o,!0),n.alphaTest=s,n.alphaMap.anisotropy=2,n.map.anisotropy=2,n}function Va(e){const t=[],o=[],s=[],n=[],i=et(4321),a={fir:[[308,798,668,407],[644,386,978,27],[177,320,440,40]],rowan:[[168,487,1012,17],[1008,1016,268,595]],fern:[[76,979,259,92],[292,808,485,16],[711,922,868,98]],herb:[[505,872,652,316],[681,849,822,417],[834,844,976,372]]};function r(f,l,h,c,u,d,p,m,g,v){const x=a[e],[w,y,b,z]=x[Math.floor(i()*x.length)],M=Math.cos(c),S=Math.sin(c),C=Math.cos(g),_=Math.sin(g),k=e==="fern"||e==="herb"?2:1,P=t.length/3;for(let A=0;A<=k;A++){const D=A/k,F=(.56+D*.49)*v,T=l+d*D+m*4*D*(1-D);for(const R of[-1,1]){const j=R*p*.5;t.push(f+u*D*M+j*S*C,T+j*_,h+u*D*S-j*M*C),e==="rowan"?o.push((w+(b-w)*D)/1024,1-(R<0?y:z)/1024):o.push((R<0?w:b)/1024,1-(y+(z-y)*D)/1024),n.push(F,F,F)}if(A){const R=P+(A-1)*2;s.push(R,R+1,R+2,R+2,R+1,R+3)}}}if(e==="fir")for(let f=0;f<78;f++){const l=(f+i())/78,h=.161+.803*l,c=f*2.399+i()*.62,u=(.148-.118*l)*(.76+i()*.46),d=u*(.35*l-.24-.24*i()),p=(.79+i()*.46)*(1+l*.24);r(0,h,0,c,u,d,u*.68,-u*.087,(i()-.5)*1.44,p);for(let m of[-1,1]){const g=u*.37;r(Math.cos(c)*g,h+d*.47,Math.sin(c)*g,c+m*.41,u*.56,d*.56,u*.46,0,m*(.4+i()*.85),p)}}else if(e==="rowan")for(let f=0;f<41;f++){const l=f*2.4+i()*.35,h=f/41,c=.42*Math.sqrt(1-(2*h-1)**2)*(.73+.34*i()),u=.29+h*.6;r(0,u,0,l,c,.06,.22,.025,.75-i()*1.5,.85);for(let d of[-1,1]){const p=c*.62;r(p*Math.cos(l),u+.06,p*Math.sin(l),l+d*(.45+i()*.54),.16+i()*.12,i()*.12-.05,.14,0,d*i()*1.4,.75+.63*i())}}else{const f=e==="fern";for(let l=0;l<(f?13:14);l++){const h=i(),c=2.4*l+i()*.5,u=(.22+h*(f?.62:.49))*(.58+i()*.5),d=(.92-(f?.77:.52)*h)*(.59+i()*.49),p=(f?.27:.191)*(.81+.42*i());r(0,.01,0,c,u,d,p,.058+h*(f?.26:.1),i()*1.8-.9,.76+i()*.63)}}return ut(t,s,n,o)}function Y0(e){const o=new Uint8Array(4096);for(let a=0;a<32;a++)for(let r=0;r<32;r++){const f=((r+.5)/32*2-1)**2+((a+.5)/32*2-1)**2;o.set([255,255,255,Math.round(255*it(1-f)**2.1)],(a*32+r)*4)}const s=new It(o,32,32);s.magFilter=s.minFilter=Ct,s.needsUpdate=!0;const n=new he({map:s,color:1445640,transparent:!0,opacity:.36,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),i=new Ut(1,1).rotateX(-Math.PI/2);return Ie(e,i,n,64,48,{receive:!1})}function $0(e){const{track:t,forest:o,alpine:s}=e,n=et(t.length*22),i=Na(e,"/ground/shrub_02_diff.webp","/ground/shrub_02_alpha.webp"),a=Ie(e,Va("herb"),i,64,39),r=Na(e,"/ground/fern_02_diff.webp","/ground/fern_02_alpha.webp",.22),f=Ie(e,Va("fern"),r,64,39),l=Y0(e),h=t.width*.5;for(let c=-22;c<t.length+23;c+=e.steppe?1.32:e.gorge?.593:o?1.01:.95){const u=t.sample(c);for(const d of[-1,1]){const p=E(c*.1,d*3);if(p<.15||n()>.25+p)continue;const m=n()<(e.steppe?.045:e.gorge?.81:o?.73:s?.024:.41),g=h+1.57+n()**1.67*(o?5.36:s?3.9:4.7);if(t.gallery&&c>t.gallery[0]-2&&c<t.gallery[1]+2&&g<6.82)continue;const v=it(E(c*.061,d*3.4)*1.06+n()*.39-.27),x=!e.gorge&&!e.andes&&v>.67,w=e.gorge||e.andes?new vt().setRGB(.76+v*.56,1.56-.41*v,.72-.27*v):x?new vt().setRGB(2.48,1.06-.65*v,.26):new vt().setRGB(.94+v*1.42,1.42-v*.46,.8-v*.62),y=(.48+p*.64+n()*.31)*(e.steppe?.57:s?.52:o?1.07:.96),b=2+Math.floor(p*5);for(let z=0;z<b;z++){const M=X(u,d*(g+n()*1.12-.56),0,n()*2.94-1.47),S=e.ground(M.x,M.z),C=(.54+n()*.72)*y*(m?1.18:1),_=C*(.82+n()*.45),k=n()*rt,P=n()*.27-.13,A=n()*.25-.12,D=.71+n()*.77,F=Math.hypot(e.ground(M.x+.52,M.z)-S,e.ground(M.x,M.z+.52)-S);if(!(F>.46)&&((m?f:a).add(M.x,S-(.075+.31*F)*C,M.z,P,k,A,_,C,_,w.clone().multiplyScalar(D)),C>.41)){const T=_*(m?1.31:1.04);l.add(M.x,S+.019,M.z,0,k,0,T,1,T,null,.5)}}}}a.finish(null),f.finish(null),l.finish(null)}function H0(e){const t=(n,i,a=0)=>new K((n-125)*.75-16+.8*a,i,-n+.6*a),o=[-295,-130,-48,92,171,291,394,489,575].map((n,i)=>{const a=t(n,0);return[n,e(a.x,a.z)+[19,31,42,37,29,33,45,36,19][i]]});function s(n){let i=1;for(;i<o.length-1&&o[i][0]<n;)i++;const[a,r]=o[i-1],[f,l]=o[i],h=(n-a)/(f-a);return tt(r,l,h)-(f-a)*h*(1-h)*.098}for(let n=1;n<o.length;n++){const i=o[n-1][0],a=o[n][0];let r=0;for(let f=i;f<=a;f+=2){const l=s(f);for(const h of[-1,1])for(const c of[-1.6,1.6]){const u=t(f+c,l,h*4.9);r=Math.max(r,e(u.x,u.z)+16-l)}}o[n-1][1]+=r,o[n][1]+=r}return{at:t,height:s,nodes:o}}function X0(e){const{at:t,height:o,nodes:s}=H0(e.ground),n=e.details,i=5725788,a=4602930,r=3224880,f=-Math.atan(.75),l=(p,m)=>e.cables.run(p,m);for(const[p,m]of s){const g=t(p,0),v=e.ground(g.x,g.z)-5.8,x=Math.ceil((m-v)/4.3),w=y=>{const b=y/x,z=tt(2.42,.84,b);return[[-1,-1],[-1,1],[1,1],[1,-1]].map(([M,S])=>t(p+M*z*.8,tt(v,m-.8,b),S*z))};for(let y=0;y<x;y++){const b=w(y),z=w(y+1);for(let M=0;M<4;M++){const S=(M+1)%4;if(n.beam(b[M],z[M],.166,.166,i),n.beam(z[M],z[S],.088,.088,i),n.beam(b[y%2?M:S],z[y%2?S:M],.092,.092,i),n.beam(b[y%2?S:M],z[y%2?M:S],.062,.062,i),y%3===0&&n.box(z[M],.26,.33,.23,f,a),!y){const C=b[M].clone();C.y=e.ground(C.x,C.z)-.61,n.box(C,.92,2.4,.91,f,8683640)}}}for(const y of[-1,1]){const b=t(p+.77,v,y*.245),z=t(p+.77,m+.42,y*.245);n.beam(b,z,.061,.061,r);for(const M of[-1,1]){const S=t(p+.54*M,m-.29,4.52*y),C=t(p+.54*M,m-.29,-4.52*y);n.beam(S,C,.156,.23,i),n.beam(t(p+.58*M,m-3.57,.77*y),t(p+.58*M,m-.29,4.07*y),.178,.18,i);for(let _=0;_<4;_++){const k=t(p+.62*M,m-.31,y*(.66+_*1.17));n.beam(k,k.clone().add(new K(0,1.06,0)),.047,.048,a)}l([t(p+.62*M,m+.72,y*.65),t(p+.62*M,m+.72,y*4.15)],.057)}n.beam(t(p-1.6,m-.135,y*3.5),t(p+1.6,m-.135,y*3.5),.44,.244,r);for(const M of[-1,1])n.box(t(p+M,m-.12,3.5*y),.53,.39,.39,f,7564635)}for(let y=v;y<m+.46;y+=.46)n.beam(t(p+.77,y,-.248),t(p+.77,y,.248),.029,.035,a);n.box(t(p,m-.45),1.69,.122,8.56,f+Math.PI*.5,i)}for(const p of[-1,1])for(let m=1;m<s.length;m++){const g=s[m-1][0],v=s[m][0];for(const[x,w]of[[0,.057],[.216,.024]]){const y=[];for(let b=0;b<=24;b++){const z=tt(g,v,b/24);y.push(t(z,o(z)-x,p*3.5))}l(y,w)}}const h=(p,m)=>{const g=new Qt,v=new Qt,x=new Qt;g.add(v,x),g.rotation.y=f;const w=j=>new Us({lampUniforms:e.lampUniforms,put(L){L.layers.enable(pt),j.add(L)}}),y=w(v),b=w(x);y.box([0,.146,0],.28,.19,2.87,0,r);for(const j of[-1.24,-.93,-.62,.62,.93,1.24]){y.box([0,.071,j],.325,.18,.22,0,i);for(const L of[-1,1])y.box([L*.17,.083,j],.046,.102,.107,0,a)}y.box([-.16*m,-.032,0],.22,.58,.67,0,r),y.finish();const z=13904151,M=15873569,S=2105889,C=15129791,_=(j,L,q,U,B,V,Y)=>b.box([j,L,q],U,B,V,0,Y),k=(j,L,q,U=r)=>b.beam(j,L,q,q,U);for(const j of[-1,1])k([-.27*m,-.12,j*.21],[0,-2.98,j*.74],.119),k([0,-1.69,j*.47],[.83*j,-3.02,j*1.17],.068);k([-.27*m,-.15,.22],[-.27*m,-.15,-.22],.149),k([-.17*m,-1.11,.41],[-.17*m,-1.11,-.41],.095),_(.03,-2.98,0,1.26,.194,1.91,i);const P=(j,L,q,U)=>[[L-U,j,q],[-L+U,j,q],[-L,j,q-U],[-L,j,-q+U],[-L+U,j,-q],[L-U,j,-q],[L,j,-q+U],[L,j,q-U]],A=[[-3.02,1.06,1.47,.24,C],[-3.14,1.29,1.71,.32,z],[-3.33,1.28,1.71,.31,S],[-3.38,1.279,1.72,.31,2307384],[-4.47,1.334,1.789,.328,M],[-4.59,1.335,1.789,.328,C],[-4.69,1.337,1.786,.329,z],[-5.34,1.275,1.722,.312,9312526],[-5.54,1.015,1.51,.27,i],[-5.61,1,1.49,.27,r]],D=A.map(j=>P(...j));for(let j=0;j<A.length-1;j++){const L=D[j],q=D[j+1],U=j===3;for(let B=0;B<8;B++){const V=(B+1)%8;if(b.face(L[B],L[V],q[V],q[B],U?B%2?3953493:1780532:A[j][4]),U&&(k(L[B],q[B],.067,z),!(B%2))){const Y=(I,N)=>I[B].map((O,G)=>tt(O,I[V][G],N));for(const I of[.33,.67])k(Y(L,I),Y(q,I),.036,i)}}}_(0,-5.585,0,1.95,.069,2.98,S);for(const j of[-.77,0,.77])_(j,-5.64,0,.105,.093,2.83,r);for(const j of[-1.09,-.25,.25,1.09])_(0,-5.65,j,2.03,.12,.103,S);for(const j of[-1,1]){_(1.33*j,-4.67,0,.043,.039,2.774,i),_(0,-4.66,1.78*j,1.97,.048,.045,i);for(const L of[-.51,0,.51])k([1.278*j,-3.26,L],[1.317*j,-5.33,L],.044,S);k([1.339*j,-4.64,.108],[1.317*j,-4.99,.108],.046,C)}b.finish();const F=Ce(128,128,j=>{j.fillStyle="#cc271f",j.fillRect(0,0,128,128),j.fillStyle="#fff4d7",j.font="bold 112px sans-serif",j.textAlign="center",j.fillText(p,64,106)},!1),T=new ot(new Ut(.53,.53),new xt({map:F}));T.position.set(0,-5,1.764),T.rotation.x=-.096,T.layers.enable(pt),x.add(T);const R=T.clone();return R.position.z*=-1,R.rotation.set(-.096,Math.PI,0,"YXZ"),x.add(R),g.name="Bâlea • "+p,e.group.add(g),(j,L)=>{g.position.copy(t(j,o(j),m*3.5)),v.rotation.x=Math.atan2(o(j+1.3)-o(j-1.3),3.25),x.rotation.z=.017*Math.sin(L*1.16+p)+.007*Math.sin(j*.26),x.rotation.x=.01*Math.cos(L*.88+j*.14)}},c=h(1,1),u=h(2,-1);let d=0;e.move=(p,m)=>{d=m??d+p;const g=404*Math.sin(.0092*d-.066);c(140+g,d),u(140-g,d)},e.move(0)}const K0=`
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
  }`,Z0=`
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
  }`;function Q0(e){const t=[],o=[],s=[],n=[],i=[];function a(f,l){for(let h=0;h<f.length;h++){const c=t.length/3,u=f[h],d=f[Math.max(0,h-1)],m=f[Math.min(f.length-1,h+1)].clone().sub(d).normalize();for(const g of[-1,1])u.toArray(t,t.length),m.toArray(o,o.length),s.push(g),n.push(l);h&&i.push(c-2,c-1,c,c,c-1,c+1)}}function r(){if(!i.length)return;const f=new qt,l=(p,m,g)=>f.setAttribute(p,new Mt(m,g));l("position",t,3),l("along",o,3),l("across",s,1),l("gauge",n,1),f.setIndex(i),f.computeBoundingSphere();const h=new gt,c=new Dt,u=new zt({vertexShader:K0,fragmentShader:Z0,uniforms:{pixels:{value:h},cableShade:{value:new vt(2633262)},fogRate:{value:e.climate.density}},transparent:!0,depthWrite:!1,side:nt});u.forceSinglePass=!0;const d=new ot(f,u);d.name="Suspended cables",d.layers.enable(pt),d.onBeforeRender=p=>{p.getCurrentViewport(c),h.set(Math.max(1,c.z),Math.max(1,c.w))},e.put(d,660)}return{run:a,finish:r}}function J0(e){const t=[],o=e.index.array,s=e.attributes.position,n=new K;for(let i=0;i<o.length;i+=288){const a=Math.min(i+288,o.length),r=new qs;for(let f=i;f<a;f++)r.expandByPoint(n.fromBufferAttribute(s,o[f]));t.push({i,end:a,bounds:r})}return t}function th({beds:e,models:t,cell:o},s){const n=new Se,i=new WeakMap,a=new pi,r=new K,f=t.map(h=>{if(!h)return null;const c=new qs;for(const d of[h.wood,h.crown])d.boundingBox||d.computeBoundingBox(),c.union(d.boundingBox);const u=Math.max(-c.min.x,c.max.x,-c.min.z,c.max.z);return{box:c,reach:u,wood:h.wood,crown:h.crown}});let l=0;for(const h of e.values())for(const c of h){const u=f[c.kind];u&&(l=Math.max(l,u.reach*Math.max(c.width,c.depth)+c.h*Math.abs(c.lean)*1.1))}return(h,c,u)=>{const d=Math.floor((h.min.x-l)/o),p=Math.floor((h.max.x+l)/o),m=Math.floor((h.min.z-l)/o),g=Math.floor((h.max.z+l)/o),{x:v,z:x}=c.origin,{x:w,z:y}=c.direction,b=u.distanceTo(c.origin),z=1/Math.max(1e-8,w*w+y*y);for(let M=d;M<=p;M++)for(let S=m;S<=g;S++){const C=e.get(M*65536+S);if(C)for(const _ of C){const k=f[_.kind];if(!k)continue;const P=k.reach*Math.max(_.width,_.depth)+_.h*Math.abs(_.lean)*1.1,A=_.x-v,D=_.z-x,F=Math.min(b,Math.max(0,(A*w+D*y)*z));if((A-w*F)**2+(D-y*F)**2>P*P)continue;let T=i.get(_);if(T||(n.position.set(_.x,_.y,_.z),n.rotation.set(0,_.a,_.lean,"YXZ"),n.scale.set(_.width,_.h,_.depth),n.updateMatrix(),T={box:k.box.clone().applyMatrix4(n.matrix),inverse:n.matrix.clone().invert()},i.set(_,T)),!h.intersectsBox(T.box)||!c.intersectsBox(T.box))continue;a.copy(c).applyMatrix4(T.inverse),r.copy(u).applyMatrix4(T.inverse);const R=r.distanceToSquared(a.origin)*(1-.05/b)**2;if(s(k.wood,a,R)||s(k.crown,a,R,F<4?1:2))return!0}}return!1}}function eh(e){const t=new WeakMap,o=new pi,s=new K,n=new K,i=new K,a=new K,r=new qs,f=e.group.children.filter(u=>u.isMesh&&!u.isInstancedMesh&&u.geometry.index&&(u.userData.obstacle||u.castShadow&&!u.material.transparent));function l(u,d,p,m=1){t.has(u)||t.set(u,J0(u));const g=u.attributes.position,v=u.index.array;for(const x of t.get(u))if(!(d===o&&!x.bounds.intersectsBox(r))&&d.intersectsBox(x.bounds)){for(let w=x.i;w<x.end;w+=3)if(s.fromBufferAttribute(g,v[w]),n.fromBufferAttribute(g,v[w+1]),i.fromBufferAttribute(g,v[w+2]),!(!d.intersectTriangle(s,n,i,!1,a)||d.origin.distanceToSquared(a)>=p)&&--m===0)return!0}return!1}const h=e.woodland&&th(e.woodland,l);function c(u,d){const p=d.distanceTo(u);if(p<.12)return!1;const m=(p-.05)**2;o.origin.copy(u),o.direction.subVectors(d,u).normalize();for(let g=.1;g<p-.16;g+=g<2?.36:.74)if(a.copy(u).addScaledVector(o.direction,g),a.y<e.ground(a.x,a.z)+.037)return!0;r.makeEmpty().expandByPoint(u).expandByPoint(d);for(const g of f){const v=g.geometry;if(!(v.boundingSphere&&!r.intersectsSphere(v.boundingSphere))&&l(v,o,m))return!0}return h?h(r,o,d):!1}return c}class oh{constructor(){this.items=[],this.drawn=[],this.shapes=new Set}register(t,o){o&&this.shapes.add(o),this.items.push({mesh:t,main:t.geometry,proxy:o})}enter(){for(const t of this.items){const{mesh:o,proxy:s}=t;o.visible&&(this.drawn.push(t),s?o.geometry=s:o.visible=!1)}}leave(){for(const{mesh:t,main:o}of this.drawn)t.geometry=o,t.visible=!0;this.drawn.length=0}dispose(){for(const t of this.shapes)t.dispose();this.shapes.clear(),this.items.length=0,this.drawn.length=0}}function sr(e,t,o=Ln(t),{survey:s,stones:n,wood:i,trees:a,yards:r,faces:f,textures:l="full"}={}){const h=new Qt,c=[];h.name="Stage "+t.name,e.add(h);const u=new ci().setURLModifier(li),d=new Promise((g,v)=>{u.onLoad=g,u.onError=()=>v(new Error("A surface texture could not be decoded"))});u.itemStart("stage");const p={track:t,scene:e,group:h,climate:o,loader:u,textures:l,survey:s,stones:n,wood:i,trees:a,yards:r,alpine:t.id==="balea",forest:t.id==="santa",gorge:t.id==="bicaz",steppe:t.id==="dobrogea",andes:!!t.andes,gravel:t.surface==="gravel",buildings:[],sightLines:[],mirrorDetail:new oh,shadowCentre:new gt(.5,.5),range:t.id==="balea"?1020:t.id==="santa"?365:t.id==="bicaz"?538:t.id==="dobrogea"?1230:t.andes?900:730,rand:et(t.length+961),put(g,v,x=!1,w=1/0,y=!1){const b=g.boundingSphere||g.geometry.boundingSphere,z=g.layers.mask&(1<<pt|1<<Go),M=(w+b.radius)**2,S=g.material.userData?.rooted;c.push({mesh:g,range:v,always:x,block:y,rooted:S,center:b.center,radius:b.radius,nearSq:M,reflected:z}),g.matrixAutoUpdate=!1,h.add(g)}};p.details=new Us(p),p.cables=Q0(p),nc(p),Wf(p),c0(p),p.course=new ac(p.ground,p.creek),p.course.paved=s?.paved,p.course.traffic=s?.traffic,y0(p),Rf(p),G0(p),p.alpine&&X0(p),p.cables.finish(),p.details.finish(),t.layby||(p.course.crowd=Ef(t,p.course),f&&Hl(p,f)),p.moveProps=ic(p.course),u.itemEnd("stage");let m;return{ready:d,receiveLamps:(g,v)=>ft(g,p,v),fitLighting:p.fitLighting,lamps:p.lampUniforms,shadowCentre:p.shadowCentre,blocked(g,v){return m??=eh(p),m(g,v)},track:t,ground:p.ground,course:p.course,reflectionFar:s?4200:165,prepare(g){p.prepareWoodland?.(g)},capturing(g){p.captureSky(g),p.captureTrees(g)},rearView(g){g&&p.shallows?.reset(),p.captureTrees?.(g),g?p.mirrorDetail.enter():p.mirrorDetail.leave()},paths:p.paths,follow(g){p.paths=g,g?.show()},shallows:p.shallows,reflect(g,v,x,w,y,b=0,z=!0){p.shallows?.capture(g,p,v,x,w,y,b,z)},update(g,v,x,w,y,b,z,M){!b.excursion&&!b.field&&p.paths?.update(g,b),p.moveProps?.(b.wreckage,b.debris),p.disturbStream?.(b.excursion,b.time),p.moveRails?.(b.barriers,b.time),p.moveCrowd?.(x,y,b,w),p.updateSky?.(),p.move?.(v,b.rainClock),p.waveFlags?.(g,b.rainClock),p.aimLights(v,y,b,z,M),p.updateWoodland?.(v,x,w,b.rainClock,z===2&&(b.excursion||b.field)?x.position.distanceTo(y.position)-1.12:0),p.shallows?.reset();const S=Xl(p,x,w),{distance:C}=Rs(w),_=cc[C],k=rc[C];p.edge&&(p.edge.value=k);for(const P of c){const A=(P.block?Math.min(P.range,k):P.range*(P.always?1:P.rooted?S:_))+P.radius,D=x.position.distanceToSquared(P.center);P.mesh.visible=D<A*A,P.reflected&&P.nearSq!==1/0&&(D<P.nearSq?P.mesh.layers.mask|=P.reflected:P.mesh.layers.mask&=~P.reflected)}},dispose(){p.mirrorDetail.dispose(),p.shallows?.dispose(),p.cloudField?.dispose(),p.cover?.dispose(),p.scarp?.map.dispose(),p.trackTextures?.dispose(),p.disposeWoodland?.();const g=new Set;p.disposeCrowd?.(g),h.traverse(v=>{if(!(!v.isMesh&&!v.isPoints)){g.add(v.geometry),g.add(v.material),v.material.map&&g.add(v.material.map);for(const x of Object.values(v.material))x?.isTexture&&!x.isRenderTargetTexture&&g.add(x);for(const x of Object.values(v.material.uniforms||{}))x?.value?.isTexture&&x.value!==e.environment&&!x.value.isRenderTargetTexture&&g.add(x.value);v.material.uniforms?.pattern&&g.add(v.material.uniforms.pattern.value),v.isInstancedMesh&&g.add(v)}});for(const v of g)v.dispose();e.remove(h)}}}const sh={suelo:"ground",cerca:"detail",medio:"near",lejos:"far",luz:"glow"};function Ia(e,t){const o=new Uint8Array(e),s=4+new DataView(e).getUint32(0,!0);return JSON.parse(new TextDecoder().decode(o.subarray(4,s))).map(i=>{let a=s+i.o;const r=(m,g,v,x=0,w=1)=>{for(let y=0,b=0;y<i.n;y++){const z=o[a+y]|o[a+i.n+y]<<8;b=b+(z>>>1^-(z&1))&65535,m[g+y*v]=x+b*w}a+=2*i.n},f=(m,g,v)=>{for(let x=0,w=0;x<i.n;x++)w=w+o[a+x]&255,m[g+x*v]=w;a+=i.n},l=new Float32Array(i.n*3),h=new Float32Array(i.n*2),c=new Int8Array(i.n*4),u=new Uint8Array(i.n),d=[i.a[0],i.a[1]-t,i.a[2]];for(let m=0;m<3;m++)r(l,m,3,d[m],i.s[m]);for(let m=0;m<3;m++)f(c,m,4);for(let m=0;m<2;m++)r(h,m,2,0,i.u[m]);f(u,0,1);const p=i.n>65535?new Uint32Array(i.i):new Uint16Array(i.i);for(let m=0,g=0;m<i.i;m++){const v=o[a+m]|o[a+i.i+m]<<8|o[a+2*i.i+m]<<16;p[m]=g+=v>>>1^-(v&1)}return{tier:sh[i.t],sheet:i.k,stage:i.r,position:l,normal:c,uv:h,layer:u,index:p}})}const nh={"-4":"/circunvalar/pista/z-4.bin","-3":"/circunvalar/pista/z-3.bin","-2":"/circunvalar/pista/z-2.bin","-1":"/circunvalar/pista/z-1.bin",0:"/circunvalar/pista/z0.bin",1:"/circunvalar/pista/z1.bin",2:"/circunvalar/pista/z2.bin",3:"/circunvalar/pista/z3.bin",4:"/circunvalar/pista/z4.bin",5:"/circunvalar/pista/z5.bin",far:"/circunvalar/pista/lejos.bin",marks:"/circunvalar/pista/marcas.bin",glow:"/circunvalar/pista/luces.bin",walls:"/circunvalar/pista/choques.bin",trees:"/circunvalar/pista/arboles.bin",truck:"/circunvalar/camabaja.bin",shrines:"/circunvalar/cerros.bin",hills:"/circunvalar/far.bin",land:"/circunvalar/land.bin"},ah=e=>!["hills","land"].includes(e);function ih(e,t){const{x:o,z:s,step:n,nx:i,nz:a}=mi.far;if(e.byteLength!==i*a*2)throw Error("Missing terrain heights");const r=new Uint16Array(e);return(f,l)=>{const h=it((f-o)/n,0,i-1),c=it((l-s)/n,0,a-1),u=Math.min(Math.floor(h),i-2),d=Math.min(Math.floor(c),a-2),p=u+d*i;return tt(tt(r[p],r[p+1],h-u),tt(r[p+i],r[p+i+1],h-u),c-d)*.125-t}}function nr(e){const t=[];for(let n=-200;n<=e.length+200;n+=32){const{x:i,z:a}=e.sample(n);t.push([i,a])}const o=t.map(n=>n[0]),s=t.map(n=>n[1]);return{bounds:[Math.min(...o),Math.max(...o),Math.min(...s),Math.max(...s)],distance(n,i){let a=1/0;for(const[r,f]of t)a=Math.min(a,(n-r)**2+(i-f)**2);return Math.sqrt(a)}}}function rh(e){const t=nr(e),[,,o,s]=t.bounds,n=Z1.filter(a=>a*1024<s+1300&&(a+1)*1024>o-1300),i=Ln(e).street?["glow"]:[];return Object.fromEntries([...n,...i,...f2(t)?["truck"]:[],"far","shrines","marks","walls","trees","hills","land"].map(a=>[a,nh[a]]))}const ch=e=>new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),ss=new Map;async function lh(e){const t=Object.entries(rh(e)),o=await Promise.all(t.map(async([s,n])=>{ss.has(n)||ss.set(n,_e(n,"Terrain unavailable for Av. Circunvalar"));try{const i=await ss.get(n);return[s,ah(s)?await ch(i):i]}catch(i){throw ss.delete(n),i}}));return fh(Object.fromEntries(o),e)}const Ea=(e,t)=>{const o=new Int32Array(e),s=o.length/t;return Array.from({length:t},(n,i)=>o.subarray(i*s,(i+1)*s))};function fh({hills:e,land:t,far:o,marks:s,walls:n,trees:i,truck:a,shrines:r,...f},l){const h=l.datum+ya[Vs(l)],c=ih(e,l.datum);c.datum=h,c.stageIndex=Object.keys(ya).indexOf(Vs(l)),c.meshes=[...Object.values(f),o].flatMap(x=>Ia(x,h)),c.meshes.push(...Ia(s,h).filter(x=>x.stage===Vs(l))),c.truck=a&&u2(a,h),c.hills=r&&g2(r,h),c.walls=Ea(n,8),c.trees=Ea(i,6),c.route=nr(l);const u=new Uint8Array(t),{x:d,z:p,step:m,nx:g,nz:v}=mi.land;return c.stand=(x,w)=>{const y=Math.floor((x-d)/m),b=Math.floor((w-p)/m);if(y<0||b<0||y>=g||b>=v)return 0;const z=2*(y+b*g);return $(.67,.84,u[z]/255)*(1-$(.34,.47,u[z+1]/255))},c}const ge=577,Wa=(ge-1)*.5;function hh(e,t){if(e.byteLength!==ge*ge*2)throw Error("Missing terrain heights");const o=new DataView(e);return function(n,i){const a=at(n/16+Wa,0,ge-1),r=at((i+864)/16+Wa,0,ge-1),f=Math.min(Math.floor(a),ge-2),l=Math.min(Math.floor(r),ge-2),h=(l*ge+f)*2,c=h+ge*2,u=le(o.getUint16(h,!0),o.getUint16(h+2,!0),a-f),d=le(o.getUint16(c,!0),o.getUint16(c+2,!0),a-f);return le(u,d,r-l)*.125-t}}function uh(e){if(e.byteLength!==1024*1024)throw Error("Missing mountain relief");const t=new Uint8Array(e);return function(s,n){const i=s/6+511.5,a=(n+864)/6+511.5,r=Math.min(i,a,1023-i,1023-a);if(r<=0)return 0;const f=Math.floor(i),l=Math.floor(a),h=f+1024*l,c=le(t[h],t[h+1],i-f),u=le(t[h+1024],t[h+1025],i-f);return(le(c,u,a-l)-128)*.25*Math.min(1,r/24)}}const dh={balea:["/topography/balea.bin","/topography/balea-land.bin","/topography/balea-relief.bin"],apuseni:["/topography/apuseni.bin","/topography/apuseni-land.bin"],bicaz:["/topography/bicaz.bin","/topography/bicaz-land.bin"],dobrogea:["/topography/dobrogea.bin","/topography/dobrogea-land.bin"]},ln=new Map;let fn;async function ph(e,t){return _e(e,"Terrain unavailable for "+t)}async function mh(e){if(e.andes)return fn?.track!==e&&(fn={track:e,survey:await lh(e)}),fn.survey;const t=dh[e.id];if(!(!t||e.layby)){if(!ln.has(e.id)){const[o,s,n]=await Promise.all(t.map(a=>ph(a,e.name))),i=hh(o,e.startAltitude);if(s.byteLength!==640*640*2)throw Error("Missing ground cover");i.land=new Uint8Array(s),n&&(i.incise=uh(n)),ln.set(e.id,i)}return ln.get(e.id)}}class ar{constructor(t,o,s=!1,n){this.showcase=s;const i=this.count=Math.floor((s?29800:8700)*(.36+.64*o.rain)),a=et(3157),r=new Ls;r.setAttribute("position",new Mt([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),r.setIndex([0,1,2,2,1,3]),r.setAttribute("drop",new ze(Float32Array.from({length:4*i},a),4));const f=new Dt(0,0,0,-1),l=new gt;if(n?.gallery){const[u,d]=n.gallery,p=n.sample((u+d)*.5);f.set(p.x,p.z,p.y,(d-u)*.5+.24),l.set(Math.sin(p.heading),-Math.cos(p.heading))}this.uniforms={spanGallery:{value:f},galleryAxis:{value:l},time:{value:0},screen:{value:new gt},wind:{value:o.wind},shutter:{value:s?.015:.016},strength:{value:o.rain},travel:{value:new K},pan:{value:new K},lightGain:{value:s?1.52:1.04},lamp:{value:new Lt},lit:{value:1},head:{value:new K(.55,.617,-2.035)},beams:{value:new gt(1,1)}};const h=new zt({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:nt,vertexShader:`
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
        }`});h.forceSinglePass=!0;const c=this.mesh=new ot(r,h);c.frustumCulled=!1,c.renderOrder=10,t.add(c)}update(t,o,s,n,i,a,r=!0,f=null,l=!1,h=null){const c=this.uniforms;if(this.mesh.geometry.instanceCount=Math.floor(this.count*(s==="high"?1:s==="medium"?.67:.35)),this.clock=a?.wiper?.clock??(this.clock??0)+o,this.shutter??=c.shutter.value,c.time.value=this.clock+(f?.time||0),c.shutter.value=f?.0015:this.shutter,n.getDrawingBufferSize(c.screen.value),c.travel.value.set(a?.v||0,0,-(a?.u||0)).applyQuaternion(i.quaternion),c.pan.value.set(0,0,0),l){const u=c.pan.value.subVectors(i.position,t.position);u.y+=.786;const d=Math.max(1,u.lengthSq());u.cross(c.travel.value).multiplyScalar(1/d),c.travel.value.set(0,0,0)}if(h){c.lamp.value.copy(h.lampFrame.value),c.head.value.copy(h.headPosition.value);const u=h.bulbsOn.value;c.beams.value.set(u.x,u.y)}else c.lamp.value.compose(i.position,i.quaternion,i.scale).invert(),c.beams.value.set(1,1);c.lit.value=r?1:0}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}function gh([e,t,o]){const s=new zt({transparent:!0,depthWrite:!1,blending:Qe,uniforms:{head:{value:new K(Math.abs(e),t,o)},bulbs:{value:new gt(1,1)},illumination:{value:0},driver:{value:new K}},vertexShader:`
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
    `}),n=new je(3.58,1.61,4.15).translate(0,t-.108,o-1.947);return new ot(n,s)}class $n{constructor(t,o){this.flares=[];const s=this.map=Ce(128,128,i=>{const a=i.createRadialGradient(64,64,0,64,64,64);for(const[r,f]of[[0,1],[.061,.86],[.14,.54],[.25,.24],[.53,.054],[1,0]])a.addColorStop(r,"rgba(255,255,255,"+f+")");i.fillStyle=a,i.fillRect(0,0,128,128)},!1),n=i=>new gi({map:s,color:i,opacity:.38,depthWrite:!1,transparent:!0,blending:Qe});this.front=n(o.lampGlow?.colour??16770734),this.strength=o.lampGlow?.strength??1,this.stop=n(16717834),this.rear=n(16720401),this.group=new Qt,this.shaft=gh(o.headlights?.[0]||[.53,.61,-2.012]),this.shaft.layers.set(3),this.group.add(this.shaft);for(const[i,a,r]of o.headlights||[]){const f=new bn(this.front);f.scale.set(1.08,.75,1),this.flares.push({glow:f,source:new K(i,a,r)}),this.group.add(f)}for(const i of[-1,1])for(const a of[!1,!0]){const r=new bn(a?this.stop:this.rear);r.scale.set(a?.52:.41,a?.397:.32,1);const[f,l,h]=o.rearLights?.[a?"stop":"tail"]||[.589,.599,2.178];this.flares.push({glow:r,source:new K(i*f,l,h)}),this.group.add(r)}t.add(this.group)}update(t,o,s,n,i,a=!0){const r=this.group;if(r.visible=i===2||i===3,!r.visible)return;o.layers.enable(3),r.position.copy(t.position),r.quaternion.copy(t.quaternion),r.translateY(.442+(n.heave||0)),r.rotateX(n.pitch||0),r.rotateZ(-(n.roll||0)),r.translateY(-.442),r.updateMatrixWorld(!0);const f=this.shaft.material.uniforms,l=r.worldToLocal(f.driver.value.copy(o.position)),h=n.condition?.lamps||0;f.bulbs.value.set(h&1?0:1,h&2?0:1);for(const{glow:u,source:d}of this.flares)u.visible=!(h&(d.x<0?1:2)*(d.z<0?1:4)),u.position.copy(l).sub(d).setLength(.087).add(d);const c=-l.z/Math.max(.05,l.length());this.shaft.visible=a&&(h&3)!==3&&c>.04&&s>.02,f.illumination.value=.32*s*Math.min(1,c*1.4),this.front.opacity=a?Math.max(0,c)*(.22+.28*s)*this.strength:0,this.rear.opacity=a?.265*Math.max(0,-c):0,this.stop.opacity=Math.min(1,(n.brake||0)*2.7)*.81*Math.max(0,-c)}dispose(){this.map.dispose(),this.rear.dispose(),this.front.dispose(),this.stop.dispose(),this.shaft.geometry.dispose(),this.shaft.material.dispose(),this.group.removeFromParent()}}function vh(){return{id:"santa",layby:!0,name:"Păltiniș • liaison",surface:"asphalt",length:63,width:6.42,potholes:[],notes:[],clearView(t,o){return t<-1.6&&o<-1.82&&t>-11&&o>-13.1},sample(t){const o=Math.min(t+4.4,0),s=Math.max(-.94,o*.049),n=o-s/.049,i=(1-Math.cos(s))/.049+n*Math.sin(s),a=4.4+Math.sin(-s)/.049-n*Math.cos(s)-Math.max(0,t+4.4),r=Math.max(0,-o);return{x:i,z:a,y:57e-5*r*r,heading:s,curvature:t<-4.4?.049:0,bank:0,slope:-.00114*r}}}}const Xt={...lc.santa,lamps:2.62,wind:2.38,sun:.94,sunColor:15067373,sky:14214638,ground:9337186,bounce:.88,environment:.21,fog:8685186,density:.0061,leaf:.69,rain:1};class xh{constructor(){this.camera=new $e(24,1,.075,445),this.offset=this.target=0,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.clock=this.gap=0,window.addEventListener("pointermove",t=>{this.reduced||(this.target=(t.clientX/innerWidth-.5)*.24)})}async prepare(t,o){const s=this.scene=new Ee;s.environment=o,s.environmentIntensity=Xt.environment,s.fog=new Rn(Xt.fog,Xt.density),s.background=s.fog.color;const n=this.sun=new xs(Xt.sunColor,Xt.sun),i=vh();n.position.set(...Je(i)),n.castShadow=!0,Object.assign(n.shadow.camera,{near:1,far:100,left:-15,right:15,top:15,bottom:-15}),n.shadow.mapSize.set(1536,1536),n.shadow.normalBias=.014,n.shadow.bias=-15e-5,n.shadow.camera.updateProjectionMatrix();const a=new vi(Xt.sky,Xt.ground,Xt.bounce);for(const r of[n,a])r.layers.enable(pt);s.add(n,n.target,a),this.world=sr(s,i,Xt,{trees:await ji()}),this.rain=new ar(s,Xt,!0),this.probe=new Un(256),await this.world.ready,this.world.prepare(t)}async show(t,o,s,n,i,a){this.ready??=this.prepare(t,n),this.exterior=o,this.optics=i,this.quality=a,s!==this.car&&(this.halos?.dispose(),this.halos=new $n(this.scene,s),this.car=s);const r=this.model=o.root;this.scene.add(r),r.visible=!0,r.position.set(.03,.001,0),r.rotation.set(0,.01,0),this.offset=this.target=0,this.dirty=!0,await this.ready,this.world.fitLighting(this.car,this.model)}draw(t,o,s){if(this.gap+=s,!this.dirty&&!this.photo&&(this.reduced||this.gap<.029))return;this.photo=!1;const n=Math.min(this.gap,.083);this.gap=0,this.clock+=n,this.offset+=(this.target-this.offset)*(1-Math.exp(-4.2*n));const i=this.camera,a=.502+this.offset,r=9.46,f=o<=1.05,l=Math.max(f?Math.max(4.88,5.32*o):o<1.38?7.12:6.68,3.59*o),h=f?.036:o<1.38?.195:.178,c=f?Math.max(-.012,.12-.164*o):-.026;i.position.set(-Math.sin(a)*r,.791,-Math.cos(a)*r),i.lookAt(0,.731,0),i.fov=ye.radToDeg(2*Math.atan(l/(2*r*o))),i.setViewOffset(o,1,-o*h,-c,o,1),i.updateMatrixWorld();const u={steer:.145,heave:0,time:this.clock*.33};this.world.update(0,n,i,this.quality,this.model,u,3,!0);const d=this.probe.capture(t,this.scene,this.world,this.model.position,this.quality,this.dirty);this.exterior.setFinish?.(d,1,.86,!0),this.exterior.update(u),this.rain.update(i,n,this.quality,t,this.model,null,!0,null,!1,this.world.lamps),this.halos.update(this.model,i,Xt.wetness,u,3,!0),this.world.reflect(t,i,0,this.quality,this.model),t.shadowMap.autoUpdate=this.dirty,this.optics&&this.quality!=="low"?this.optics.draw(t,this.scene,i,this.sun,Xt,{mode:3,focus:9.06,reset:this.dirty}):(t.clear(),t.render(this.scene,i)),t.shadowMap.autoUpdate=!0,this.dirty=!1}}const Oa=[[0,0],[-.25,.17],[.25,-.38],[-.375,-.054],[.125,.28],[-.125,-.26],[.375,.054],[-.32,.37],[.32,-.17]];function ir(e,t,o=1){if(!(t>0)||t>.107||!o)return 0;const s=ye.smoothstep(Math.abs(e),2.6,15);return Math.min(2.4,.0128*o*s/t)}const rr=`
  uniform bool activeHistory,seeCar;
  uniform mat4 worldPrevious,bodyPrevious,eyeToBody;
  uniform vec4 bodyBounds;
  bool carAt(vec4 p){
    if(!seeCar||p.z< -85.)return false;
    vec3 loc=(eyeToBody*p).xyz;
    return loc.y>.036&&loc.y<bodyBounds.y&&loc.z>bodyBounds.z&&loc.z<bodyBounds.w&&abs(loc.x)<bodyBounds.x;
  }
`,bh=rr+`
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
  }`,hn=()=>({value:new Lt}),Ga=()=>new Re(1,1,{depthBuffer:!1,type:se});class yh{constructor(){this.uniforms={history:{value:null},worldPrevious:hn(),bodyPrevious:hn(),eyeToBody:hn(),shutterJitter:{value:new gt},activeHistory:{value:!1},seeCar:{value:!1},bodyBounds:{value:new Dt},reconstruction:{value:0}},this.before=Ga(),this.after=Ga(),this.basis=new Lt,this.body=new Lt,this.lens=new Lt,this.position=new K,this.orientation=new Me,this.index=0,this.shiftX=0,this.shiftY=0,this.mode=-1}start(t,o,s,n,i,a=!1,r=s,f=n,l=1){const h=this.uniforms;t.updateMatrixWorld();const c=!a&&i===this.lastCar&&o===this.mode&&this.before.width===s&&this.before.height===n&&t.position.distanceToSquared(this.position)<12&&Math.abs(t.quaternion.dot(this.orientation))>.993;h.activeHistory.value=c,h.seeCar.value=!!i,i?.userData.shutterBounds?h.bodyBounds.value.copy(i.userData.shutterBounds):h.bodyBounds.value.set(.926,1.53,-2.21,2.31),this.index=c&&l>0?(this.index+1)%Oa.length:0;const[u,d]=Oa[this.index],p=l*u/r,m=l*d/f;h.shutterJitter.value.set(c?this.shiftX-p:0,c?this.shiftY-m:0),this.shiftX=p,this.shiftY=m,h.reconstruction.value=1-r/s,this.lens.copy(t.projectionMatrix),t.projectionMatrix.elements[8]+=2*p,t.projectionMatrix.elements[9]+=2*m,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),this.before.setSize(s,n),this.after.setSize(s,n),h.history.value=this.before.texture,c&&(h.worldPrevious.value.multiplyMatrices(this.basis,t.matrixWorld),i&&(i.updateMatrixWorld(),h.eyeToBody.value.copy(i.matrixWorld).invert().multiply(t.matrixWorld),h.bodyPrevious.value.multiplyMatrices(this.basis,this.body).multiply(h.eyeToBody.value)))}complete(t,o,s){this.basis.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s&&this.body.copy(s.matrixWorld),this.position.copy(t.position),this.orientation.copy(t.quaternion),t.projectionMatrix.copy(this.lens),t.projectionMatrixInverse.copy(this.lens).invert(),this.lastCar=s,this.mode=o;const n=this.before;this.before=this.after,this.after=n}dispose(){this.before.dispose(),this.after.dispose()}}function wh(e,t,o,s){return!Number.isFinite(e)||!(t>0)?0:Math.min(1.75,Math.abs(e)/t*o*ir(e,o,s))}class Mh{constructor(){this.uniforms={wheelGeometry:{value:new Dt},hubMotion:{value:Array.from({length:4},()=>new Dt)},hubProjection:{value:new Lt},rolling:{value:!1}}}update(t,o,s,n,i){const a=this.uniforms;if(a.rolling.value=!1,!o||!s?.tyres||!(n>0)||!i)return;const{track:r,wheelbase:f,wheelRadius:l,tyreWidth:h=.164}=s.spec;a.wheelGeometry.value.set(r*.5,f*.5,l,h*.5);for(let c=0;c<4;c++){const u=wh(s.tyres[c].speed,l,n,i),d=s.wheelSteer[c];a.hubMotion.value[c].set(l+s.wheelDrop[c],Math.sin(d),Math.cos(d),u),u>.013&&(a.rolling.value=!0)}a.rolling.value&&a.hubProjection.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(o.matrixWorld)}}const zh=`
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
`;function kh(){const o=new Float32Array(262144),s=et(3541);for(const[a,r]of[[4,.43],[8,.255],[16,.155],[32,.104],[64,.056]]){const f=Float32Array.from({length:a**3},s),l=64/a,h=a*a,c=Array.from({length:64},(d,p)=>{const m=Math.floor(p/l),g=p/l-m;return[m,(m+1)%a,g*g*(3-2*g)]});let u=0;for(const[d,p,m]of c)for(const[g,v,x]of c){const w=d*h+g*a,y=d*h+v*a,b=p*h+g*a,z=p*h+v*a,M=(1-x)*(1-m),S=x*(1-m),C=(1-x)*m,_=x*m;for(const[k,P,A]of c){const D=f[k+w]*M+f[k+y]*S+f[k+b]*C+f[k+z]*_,F=f[P+w]*M+f[P+y]*S+f[P+b]*C+f[P+z]*_;o[u++]+=r*(D+(F-D)*A)}}}const n=Uint8Array.from(o,a=>Math.min(255,Math.max(0,128+398*(a-.5)))),i=new fc(n,64,64,64);return i.format=zo,i.minFilter=i.magFilter=Ct,i.wrapR=i.wrapS=i.wrapT=Ht,i.unpackAlignment=1,i.needsUpdate=!0,i}class _h{constructor(){const t=this.buffer=new Re(1,1,{type:se,depthBuffer:!1,minFilter:xn,magFilter:xn});this.uniforms={air:{value:t.texture},airSize:{value:new gt},banks:{value:kh()},occluder:{value:null},toSun:{value:new Lt},eyeToWorld:{value:new Lt},hazeData:{value:new Dt},fogTint:{value:new vt},sunTint:{value:new vt}}}draw(t,o,s,n,i,a,r,f,l){const h=this.uniforms;if(!i.mist||!n.shadow.map||!t.shadowMap.enabled){h.hazeData.value.set(0,0,0,0);return}const c=i.mist<.001?5:3.5,u=Math.ceil(r/c),d=Math.ceil(f/c);this.buffer.setSize(u,d),Ro(this.buffer,l,.026),h.airSize.value.set(u,d),h.occluder.value=n.shadow.map.texture,h.toSun.value.multiplyMatrices(n.shadow.matrix,s.matrixWorld),h.eyeToWorld.value.copy(s.matrixWorld),h.hazeData.value.set(i.mist,i.mistSun,i.mistLift,i.seconds),h.fogTint.value.copy(a.color),h.sunTint.value.copy(n.color),t.setRenderTarget(this.buffer),t.render(o,s)}}const Sh=`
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
`,Ch=`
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
`,Ph=`
  varying vec2 uv0;
  void main(){
    uv0 = uv;
    gl_Position=vec4(position.xy,0.,1.);
  }
`,Oo=`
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
`,Dh=Oo+`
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
`,Ah=Oo+rr+zh+Ch+`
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
`,Th=Oo+`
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
`;class Ya{constructor(t){const o=new Zn(1,1,Qn);this.samples=Math.min(2,t.capabilities.maxSamples),this.level=0,this.sceneBuffer=new Re(1,1,{samples:this.samples,type:se,depthTexture:o}),this.shading=new Re(1,1,{depthBuffer:!1}),this.size=new gt,this.frames=new yh,this.wheels=new Mh,this.mist=new _h,this.uniforms={...this.mist.uniforms,...this.wheels.uniforms,...this.frames.uniforms,lensShift:{value:new gt},cabin:{value:!1},inspection:{value:!1},radiance:{value:this.sceneBuffer.texture},contact:{value:this.shading.texture},depths:{value:o},texel:{value:new gt},slope:{value:new gt},clipPlanes:{value:new gt},light:{value:new K},shutter:{value:0},shafts:{value:0},wet:{value:0},focusMetres:{value:0},iris:{value:1}};const s=new Ut(2,2),n=(i,a)=>{const r=new zt({vertexShader:Ph,fragmentShader:i,uniforms:this.uniforms,depthWrite:!1,depthTest:!1,toneMapped:a}),f=new ot(s,r);f.frustumCulled=!1;const l=new Ee;return l.add(f),l};this.ambient=n(Dh,!1),this.scatter=n(Oo+Sh,!1),this.accumulate=n(Oo+bh,!1),this.finish=n(Ah,!0),this.interior=n(Th,!0),this.interior.children[0].material.transparent=!0}sampling(t){if(t===this.level)return;this.level=t;const o=t?0:this.samples;this.sceneBuffer.samples!==o&&(this.sceneBuffer.dispose(),this.sceneBuffer.samples=o)}draw(t,o,s,n,i,a){const{vehicle:r=null,mode:f,focus:l=0,car:h=null,reset:c=!1,dt:u=0,blur:d=1,band:p=null,level:m=0}=a;this.sampling(m);const g=this.uniforms;g.cabin.value=!1,g.inspection.value=!1,g.radiance.value=this.sceneBuffer.texture,g.depths.value=this.sceneBuffer.depthTexture,t.getDrawingBufferSize(this.size);const{x:v,y:x}=this.size,w=xi(m,v,x),y=Math.round(v*w),b=Math.round(x*w);this.frames.start(s,f,v,x,h,c,y,b,hc(r?.speed)),this.sceneBuffer.setSize(y,b),this.shading.setSize(Math.ceil(v/2),Math.ceil(x/2)),Ro(this.sceneBuffer,p,.054),Ro(this.frames.after,p,.048),Ro(this.shading,p,.01),g.texel.value.set(1/y,1/b),g.lensShift.value.set(s.projectionMatrix.elements[8],s.projectionMatrix.elements[9]),g.slope.value.set(1/s.projectionMatrix.elements[0],1/s.projectionMatrix.elements[5]),g.clipPlanes.value.set(s.near,1-s.near/s.far),g.shutter.value=ir(r?.u??0,u,d),this.wheels.update(s,h,r,u,d),g.wet.value=i.wetness,g.focusMetres.value=l,g.iris.value=a.aperture??1,g.shafts.value=i.shaft,t.setRenderTarget(this.sceneBuffer),t.clear(),t.render(o,s),g.light.value.subVectors(n.position,n.target.position).transformDirection(s.matrixWorldInverse),this.mist.draw(t,this.scatter,s,n,i,o.fog,y,b,p),t.setRenderTarget(this.shading),t.render(this.ambient,s),t.setRenderTarget(this.frames.after),t.render(this.accumulate,s),this.frames.complete(s,f,h),g.texel.value.set(1/v,1/x),g.radiance.value=this.frames.before.texture,t.setRenderTarget(a.film?.frame||null),t.clear(),Ml(t,this.finish,s,p)}drawInterior(t,o,s,n=!1){const i=this.uniforms,a=this.interiorBuffer??=new Re(1,1,{samples:this.samples,type:se,depthTexture:new Zn(1,1,Qn)}),{x:r,y:f}=t.getDrawingBufferSize(this.size);a.setSize(r,f),this.shading.setSize(Math.ceil(r/2),Math.ceil(f/2)),Ro(this.shading,null),i.cabin.value=!0,i.inspection.value=n,i.lensShift.value.set(s.projectionMatrix.elements[8],s.projectionMatrix.elements[9]),i.radiance.value=a.texture,i.depths.value=a.depthTexture,i.texel.value.set(1/r,1/f),i.slope.value.set(1/s.projectionMatrix.elements[0],1/s.projectionMatrix.elements[5]),i.clipPlanes.value.set(s.near,1-s.near/s.far),t.setRenderTarget(a),t.setClearColor(0,0),t.clear(),t.render(o,s),t.setRenderTarget(this.shading),t.render(this.ambient,s),t.setRenderTarget(null),t.render(this.interior,s)}}function jh(e,t){const o=e.target.position,{camera:s,mapSize:n}=e.shadow,i=new K().crossVectors(s.up,t).normalize(),a=new K().crossVectors(t,i).normalize();function r(f,l){const h=o.dot(f);o.addScaledVector(f,Math.round(h/l)*l-h)}r(i,(s.right-s.left)/n.x),r(a,(s.top-s.bottom)/n.y),e.position.copy(o).add(t)}function Fh(e,t,o){const{camera:s}=e.shadow,n=s.right-s.left,i=s.top-s.bottom,a=new K().crossVectors(s.up,t).normalize(),r=new K().crossVectors(t,a).normalize(),f=.05*Math.min(n,i),l=new K;return(h,c=!1)=>{const u=e.target.position,d=c||h.distanceToSquared(u)>f*f;return d&&(u.copy(h),jh(e,t)),l.subVectors(h,u),o.set(.5+l.dot(a)/n,.5+l.dot(r)/i),d}}function Lh(e){const t=Nt(672,966,e)*(1-Nt(1009,1212,e)),o=Nt(1280,1460,e)*(1-Nt(1460,1635,e)),s=Nt(1590,1734,e)*(1-Nt(1755,1870,e)),n=Nt(1800,2300,e);return Math.min(1,.018+.112*t+.252*o+.58*s+.982*n)}class Rh{constructor(t,o,s,n,i){this.scene=s,this.track=t,this.base=o,this.sun=n,this.bounce=i,this.live={...o,seconds:0,opening:0,mist:0,mistLift:0,mistSun:0},this.cold=new vt(o.sunColor),this.warm=new vt(16762484),this.rainFog=new vt(o.fog),this.afterFog=new vt(9931895),this.blue=new vt(o.sky),this.fill=new vt(15000814),this.sample(0)}sample(t,o=0){const s=this.scene.fog,n=this.live,i=this.base;n.seconds=o;const a=this.track.sample(t);if(n.mistLift=a.y,this.track.id==="santa"&&!this.track.layby){const r=n.opening=Lh(t),f=Math.sqrt(r),l=Nt(696,954,t)*(1-Nt(1082,1357,t)),h=Nt(1960,2150,t)*(1-Nt(2310,2440,t));n.sun=i.sun+r*4.37,n.bounce=i.bounce-.27*r,n.environment=i.environment-.114*r,n.shaft=.042+.047*r,n.leaf=i.leaf+.076*r,n.mist=.00123+.0022*l+.0046*r+.0057*h,n.mistSun=.075+1.62*r,this.scene.environmentIntensity=n.environment,s.color.lerpColors(this.rainFog,this.afterFog,f*.91),s.density=i.density*(1-.49*r),this.sun.color.lerpColors(this.cold,this.warm,Math.min(1,f*1.38)),this.sun.intensity=n.sun,this.bounce.intensity=n.bounce,this.bounce.color.lerpColors(this.blue,this.fill,f)}else if(this.track.id==="bicaz"){const r=Nt(1010,1230,t)*(1-Nt(2710,2950,t)),f=Nt(316,336,t)*(1-Nt(392,411,t));n.opening=.54*(1-f),n.mist=(46e-5+.00117*r)*(1-.97*f),n.mistSun=.89+r*.33}else this.track.id==="apuseni"?(n.opening=.52,n.mist=79e-5,n.mistSun=.95):this.track.id==="balea"&&(n.mist=32e-5,n.mistSun=.28);return n}}function jo(e,t){let o=0,s=1;for(;e>0;)s/=t,o+=s*(e%t),e=Math.floor(e/t);return o}function Uh(e,t,o,s){if(!e)return{time:0,lensX:0,lensY:0,pixelX:0,pixelY:0};const n=e+1>>1,i=e&1?1:-1,a=Math.PI*jo(n,3),r=o>0?i*t/(2e3*o)*Math.sqrt(jo(n,5)):0;return{lensX:r*Math.cos(a),lensY:r*Math.sin(a),pixelX:i*(jo(n,7)-.5),pixelY:i*(jo(n,11)-.5),time:s>0?i*.5*jo(n,2)/s:0}}function qh(e,t,o,s,n){e.translateX(t.lensX),e.translateY(t.lensY);const i=e.projectionMatrix.elements;i[8]+=2*t.pixelX/s-i[0]*t.lensX/o,i[9]+=2*t.pixelY/n-i[5]*t.lensY/o,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}const Bh=`
  varying vec2 coord;
  void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
`,Nh=`
  uniform sampler2D frame;
  uniform float fraction;
  varying vec2 coord;
  void main(){
    gl_FragColor=vec4(texture2D(frame,coord).rgb,fraction);
  }
`,Vh=`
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
`;class Ih{constructor(){const t=()=>new Re(1,1,{depthBuffer:!1,type:se});this.frame=t(),this.image=t(),this.samples=0,this.uniforms={frame:{value:this.frame.texture},film:{value:this.image.texture},sensitivity:{value:1},fraction:{value:1}},this.quad=new Ut(2,2);const o=(s,n)=>{const i=new zt({vertexShader:Bh,fragmentShader:s,uniforms:this.uniforms,depthTest:!1,depthWrite:!1,transparent:n,toneMapped:!n,blending:n?uc:dc}),a=new Ee,r=new ot(this.quad,i);return r.frustumCulled=!1,a.add(r),a};this.expose=o(Nh,!0),this.display=o(Vh,!1)}size(t,o){(this.frame.width!==t||this.frame.height!==o)&&(this.samples=0,this.frame.setSize(t,o),this.image.setSize(t,o))}add(t,o){t.setRenderTarget(this.image),this.samples||t.clear(),this.uniforms.fraction.value=1/++this.samples,t.render(this.expose,o),t.setRenderTarget(null)}show(t,o,s){this.uniforms.sensitivity.value=Math.pow(2,s),t.setRenderTarget(null),t.clear(),t.render(this.display,o)}dispose(){this.quad.dispose(),this.expose.children[0].material.dispose(),this.display.children[0].material.dispose(),this.frame.dispose(),this.image.dispose()}}const ns=[{name:"Front",angle:-155,elevation:2.4,radius:7.7,focal:45},{name:"Rear",angle:27,elevation:6,radius:7.94,focal:44},{name:"Profile",angle:-88,elevation:1.55,radius:8.9,focal:51},{name:"Overhead",angle:148,elevation:48,radius:13.9,focal:42},{name:"Close-up",angle:-158,elevation:4,height:.62,pan:-1.64,radius:4.7,focal:78}],as=[{id:"focal",label:"Lens",values:[16,20,24,28,32,35,38,40,42,44,45,48,50,51,55,60,65,70,75,78,80,85,90,100,110,120,135,150],format:e=>e+" mm"},{id:"aperture",label:"Aperture",values:[1.2,1.4,1.8,2,2.8,4,5.6,8,11,16,0],format:e=>e?"ƒ/"+e:"All in focus"},{id:"shutter",label:"Shutter",values:[0,2e3,1e3,500,250,125,80,60,40,30],format:e=>e?"1/"+e:"Freeze"},{id:"ev",label:"Exposure",values:Array.from({length:13},(e,t)=>(t-6)/3),format:e=>(e>0?"+":"")+e.toFixed(1)+" EV"},{id:"roll",label:"Roll",values:Array.from({length:51},(e,t)=>t-25),format:e=>(e>0?"+":"")+e+"°"}],un=["Car","Near side","Far side","Landscape"];function Eh(e,t){return t===3?90:Math.max(.61,e+(t===1?-.86:t===2?.86:0))}const is=41,Wh=[[1,0,1],[-1,0,1],[1,8,1],[-1,8,1],[1,0,.68],[-1,0,.68],[1,16,1],[-1,16,1],[1,1,.42],[-1,1,.42],[1,25,.64],[-1,25,.64],[1,-3,.34],[-1,-3,.34]];function cr(e,t){const o=t.halfWidth*.83,s=t.halfLength*.818;return[[0,.77,0],[0,.54,s],[0,.54,-s],[0,1.27,.26],[o,.51,s],[-o,.51,s],[o,.51,-s],[-o,.51,-s],[o,.48,0],[-o,.48,0]].map(n=>new K(...n).applyQuaternion(e.quaternion).add(e.position))}function lr(e,t,o,s=1/0){let n=0;for(let i=0;i<t.length&&n<s;i++)o(e,t[i])&&(n+=i<4?3:1);return n}function Oh(e,t,o,s){if(!s)return;const n=e.v*s,i=-e.u*s;o.translateX(n),o.translateZ(i),o.rotateY(-e.rate*s),t.wheelSpin=e.wheelSpin.map((a,r)=>a+e.tyres[r].speed*s/e.spec.wheelRadius),e.wiper.running&&(t.sweep=at(t.sweep+s/e.wiper.duration,Math.floor(t.sweep),Math.floor(t.sweep)+1))}class Gh extends pc{constructor(t){super(),this.hdr=t,this.film=t?new Ih:null,this.done=0,this.dirty=!0,this.ev=0,this.aperture=2.8,this.shutter=125,this.targetPlane=0,this.setPose(0)}setPose(t){this.index=(t+ns.length)%ns.length,this.replayLens=!1,this.reset(),Object.assign(this,ns[this.index]),this.findAngle=!0,this.depth=!1,this.targetPlane=0,this.invalidate()}fromTripod(t,o,s){const n=o.position.clone().sub(t.target).applyQuaternion(s.quaternion.clone().invert());this.angle=Math.atan2(n.x,n.z)*180/Math.PI,this.radius=n.length(),this.elevation=Math.asin(n.y/this.radius)*180/Math.PI,this.height=t.height,this.pan=t.pan,this.roll=t.roll,this.frameX=t.frameX,this.frameY=t.frameY;const i=o.aspect<1.38?1.38/o.aspect:1;this.focal=t.focal*i,this.replayLens=!0,this.findAngle=!1,this.invalidate()}change(t,o){if(t==="pose"){this.setPose(this.index+o);return}if(t==="focus")this.targetPlane=(this.targetPlane+o+un.length)%un.length;else{const s=as.find(i=>i.id===t);if(!s)return;let n=s.values.indexOf(this[t]);if(n<0){const i=s.values.findIndex(a=>a>this[t]);n=(i<0?s.values.length:i)-(o>0?1:0)}this[t]=s.values[at(n+o,0,s.values.length-1)]}t==="ev"?this.dirty=!0:this.invalidate()}get progress(){return this.done/is}get controls(){const o=(this.hdr?as:as.filter(({id:s})=>!["aperture","shutter"].includes(s))).map(({id:s,label:n,format:i,values:a})=>({id:s,label:n,text:i(s==="focal"?Math.round(this[s]):this[s]),first:this[s]===a[0],last:this[s]===a.at(-1)}));return this.hdr&&o.splice(2,0,{id:"focus",label:"Focus",text:un[this.targetPlane]}),[{id:"pose",label:"Camera",text:this.replayLens?"Replay":ns[this.index].name},...o]}orbit(t,o,s=!1){s?(this.frameX=at(this.frameX+t,.108,.892),this.frameY=at(this.frameY+o,.125,.875)):(this.angle=(this.angle+t*248)%360,this.elevation=at(this.elevation+o*101,-12,84)),this.invalidate()}dolly(t){this.radius=at(this.radius*Math.exp(t),2.72,this.replayLens?96:24),this.invalidate()}invalidate(){this.film&&(this.film.samples=0),this.done=0,this.dirty=!0}avoidObstacles(t,o,s,n){const{angle:i,radius:a,elevation:r,focal:f}=this,l=cr(o,s.spec),h=as[0].values;let c,u=1/0;for(const[d,p,m]of Wh){this.angle=d*i,this.elevation=at(r+p,-12,84),this.radius=Math.max(2.94,a*m),super.place(t,o,s,n);const g=lr(t.position,l,n.blocked,u);if(g>=u)continue;const v=f*this.radius/a;if(this.focal=h.reduce((x,w)=>Math.abs(x-v)<Math.abs(w-v)?x:w),u=g,c={angle:this.angle,elevation:this.elevation,radius:this.radius,focal:this.focal},g===0)break}Object.assign(this,c)}place(t,o,s,n){this.findAngle&&n?.blocked&&this.avoidObstacles(t,o,s,n),this.findAngle=!1,super.place(t,o,s,n),t.aspect<1.38&&(t.fov=2*Math.atan(Math.tan(t.fov*Math.PI/360)*1.38/t.aspect)*180/Math.PI),this.focusDepth=Eh(t.position.distanceTo(this.target),this.targetPlane)}expose(t,o,s,n,i){const a=this.ray;t.position.sub(o.position),Oh(s,n,o,a.time),t.position.add(o.position),bi(t,this),qh(t,a,this.focusDepth,i.width,i.height)}capture(){this.requested=!0}draw(t,o,s){const n=t.r,i=n.domElement;let a=this.done>=is;if(!(!this.dirty&&!this.requested&&a)){if(!a||!this.hdr){this.film&&this.film.size(i.width,i.height),this.ray=Uh(this.done,this.focal,this.aperture,this.shutter);const r=n.toneMappingExposure;this.hdr||(n.toneMappingExposure*=Math.pow(2,this.ev));try{t.draw(o,2,0,0,this)}finally{n.toneMappingExposure=r}this.done=this.hdr?this.film.samples:is,a=this.done>=is}if(this.film?.show(n,t.cam,this.ev),this.dirty=!1,a&&this.requested){this.requested=!1;const r=o.track.name+" "+Math.round(o.s)+"m "+Math.round(this.focal)+"mm";mc(i,r,f=>s(f?"Photo captured":"Capture unavailable"))}}}dispose(){this.film?.dispose()}}const Yh={balea:[[384,4.07,1.19],[595,10.5,13],[843,-9,12],[1752,11.3,9.3],[1875,-9,14],[2069,11,15],[2295,-4.36,1.15],[2609,5.63,2.1],[2847,11,12],[3029,-6.2,1.86],[3177,10,7.8]],santa:[[341,-5,.81],[1030,-5.24,2.77],[1270,5.75,2.53],[2292,-4.21,.92],[2652,-5.6,1.35],[2861,4.62,3.8],[3064,-4.77,1.01],[3186,-5.6,2.1]],bicaz:[[324,3.8,.87],[415,-3.96,1.24],[612,-8.4,7],[806,10,6],[1375,4.92,1.13],[1955,-5.24,2.53],[2338,-4.43,1.38],[2700,3.7,.67]],dobrogea:[[160,7.8,1.4],[485,-9,4.5],[1217,7,.8],[1489,-5,1.1],[2170,14,7.7],[2352,11,5.8],[3178,-7,1.74]],apuseni:[[156,5.13,1.31],[622,-7,4.14],[1e3,7.44,6],[1810,4.7,.74],[2415,6.8,1.8],[2676,9.3,4.89],[2917,6.43,2.03],[3167,-6.2,1.37],[3482,5.6,1.21]]},$a=[4.25,4.14,4.71,3.8,5.42,4.02,4.95,3.91,4.46],Ha=[null,null,3,null,null,1,null,2,null,null,0,null,null,3],Xa=e=>Math.round(e*bs),qo=(e,t,o)=>e.sample(t.start+(t.end-t.start)*o);function $h(e){const t=[];let o=e.start;for(const s of[...e.cuts,e.tick]){const n=t.length;for(;o<s;){const i=t.length,a=e.sample(o),r=Math.min($a[i%$a.length],Math.max(3,76/Math.max(1,Math.abs(a.u))));let f=Math.min(s,o+Xa(r));const l=s-f;l>0&&l<Xa(1.86)&&(r+l/bs<5.4?f=s:f=Math.floor((o+s)/2)),t.push({start:o,end:f,index:i,opening:i===n,closing:f===s}),o=f}}return t}const co=new K,dn=new K,Ka=new Me,rs=new K;function Hh(e,t,o){Ka.copy(e.quaternion).invert();let s=0;for(let n=0;n<8;n++){rs.set((n&1?1:-1)*(o.halfWidth+.105),n&2?1.46:0,(n&4?1:-1)*(o.halfLength+.048)).applyQuaternion(t.quaternion).add(t.position).sub(e.position).applyQuaternion(Ka);const i=Math.max(Math.abs(rs.x)/e.aspect,Math.abs(rs.y));s=Math.max(s,i/Math.max(.15,-rs.z))}return .846*10.125/s}class Xh extends gc{constructor(t,o,s,n=!1){super({station:t,side:o,rise:s,height:.786,pan:-.13,frameY:.51}),this.broadcast=!0,this.wide=n,this.mic={}}place(t,o,s,n){super.place(t,o,s,n);const i=co.subVectors(t.position,this.target).length(),a=this.wide?.73:1,r=4.46*i/Math.sqrt(1+(i/26)**2),f=Math.min(1,t.aspect*9/16),l=at(r*a,5,109)*f,h=Hh(t,o,s.spec);this.focal=l/(1+(l/h)**10)**.1,t.fov=2*Math.atan(10.125/this.focal)*180/Math.PI,this.focus=this.wide?0:i,co.normalize(),dn.set(s.v,0,-s.u).applyQuaternion(o.quaternion);const c=s.track.sample(this.station).heading;this.mic.distance=i,this.mic.radial=dn.dot(co),this.mic.pan=Math.sign(this.side)*(co.z*Math.cos(c)-co.x*Math.sin(c)),this.mic.front=dn.set(0,0,-1).applyQuaternion(o.quaternion).dot(co),this.mic.listener??={track:s.track,s:this.station,offset:this.side,yaw:-Math.sign(this.side)*Math.PI*.5,cover:vc(s.track,this.station)}}}const Kh=[.48,.06,.94,.28,.7,.001,.999];function Zh(e,t,o,s){const n=new Se;return Kh.map(i=>(ke(n,qo(e,t,i),s),cr(n,o)))}function Qh(e,t,o){const s=new Se,n=[],i=t.end-.001;for(let a=t.start;ke(s,e.sample(a),o),n.push(new K(0,.786,-.13).applyQuaternion(s.quaternion).add(s.position)),a!==i;a=Math.min(i,a+8));return n}function Jh(e,t){const o=new K,s=new K;for(let n=1;n<e.length;n++){o.subVectors(e[n],e[n-1]),s.subVectors(t,e[n-1]);const i=at(s.dot(o)/Math.max(1e-5,o.lengthSq()),0,1);if(s.addScaledVector(o,-i).lengthSq()<3.05**2)return!0}return!1}function tu(e,t,o,s,n){const i=qo(e,t,0),a=qo(e,t,.999),r=qo(e,t,.5),[f,l]=[Math.min(i.s,a.s),Math.max(i.s,a.s)],h=s.gallery&&l>s.gallery[0]&&f<s.gallery[1],c=Yh[s.id]?.find(([A])=>A>=f&&A<l),u=a.s<i.s?-1:1,d=l-f<7,{index:p,opening:m,closing:g}=t,v=Ha[p%Ha.length];if(!m&&!g&&!c&&!d&&v!==null)return{mode:v};const x=p%2?1:-1,w=s.width*.5,y=c?.[0]??(m?Math.max(i.s+8,a.s-3):d?r.s+7.3*x:g?a.s-8*u:qo(e,t,[.58,.44,.69,.38][p%4]).s),b=c?.[1]??x*(w+[1.72,.52,1.23,2.36][p%4]),z=c?.[2]??(m?.75:h?1.66:[1.37,.79,3.4,1.59,2.57][p%5]),M=[[y,b,z],[y,-b,z],[y+3.4,x*(w+.5),1.87],[y-3.1,-x*(w+.78),2.71],[r.s,x*(w+.29),3.7],[r.s,-x*(w+.38),3.21],[r.s,0,h?3.96:11.6]];if(m&&i.s<3&&l<40){const A=l<6?6.75:Math.max(18,l-1);M.unshift([A,-w+.09,1.08],[A,w-.12,1.18])}h&&M.unshift([y,4.02,1.51],[r.s,-4.28,1.64]);const S=Zh(e,t,n,s),C=new K,_=Qh(e,t,s);let k=1/0,P;for(const[A,D,F]of M){const T=new Xh(A,D,F,F>4.5);if(T.anchor(C,s,o),Jh(_,C))continue;let R=0;for(const j of S){if(C.distanceToSquared(j[0])<10.89){R=1/0;break}if(o.blocked&&(R+=lr(C,j,o.blocked,k-R)),R>=k)break}if(!(R>=k)&&(k=R,P=T,!R))break}return!P||k>7?{mode:p%2?3:2}:{mode:2,shot:P}}class eu{constructor(t,o){this.tape=t,this.world=o,this.clips=$h(t)}at(t){const o=this.clips.find(i=>i.end>t)??this.clips.at(-1);if(!o)return{mode:2};const{spec:s,track:n}=this.tape.chapters[0].state;return o.camera??=tu(this.tape,o,this.world,n,s)}}const fr=2;function ou(e,{wheelRadius:t,tyreWidth:o=.155,track:s,wheelbase:n,pickup:i}){const a=[],r=[],f=[],l=[];function h(u,d){const{position:p,normal:m}=u.attributes,g=new Map,v=new Uint32Array(p.count),x=[],w=a.length/3,y=d<0?120:d<.5?i?19:25:31;for(let M=0;M<p.count;M++){const S=p.getX(M),C=p.getY(M),_=p.getZ(M),k=Math.round(S*y)+512*(Math.round(C*y)+512*Math.round(_*y));let P=g.get(k);P===void 0?(P=a.length/3,g.set(k,P),a.push(S,C,_),r.push(m.getX(M),m.getY(M),m.getZ(M)),f.push(d,0),x.push(1)):(a[P*3]+=S,a[P*3+1]+=C,a[P*3+2]+=_,r[P*3]+=m.getX(M),r[P*3+1]+=m.getY(M),r[P*3+2]+=m.getZ(M),x[P-w]++),v[M]=P}for(let M=0;M<x.length;M++){const S=(M+w)*3;for(let C=0;C<3;C++)a[S+C]/=x[M];Math.hypot(r[S],r[S+1],r[S+2])<1e-5&&(r[S+1]=1)}const b=u.index?.array||null,z=new Set;for(let M=0;M<(b?.length||p.count);M+=3){const S=v[b?b[M]:M],C=v[b?b[M+1]:M+1],_=v[b?b[M+2]:M+2];if(S===C||S===_||C===_)continue;const k=Math.min(S,C,_),P=Math.max(S,C,_),A=S+C+_-P-k,D=(k*65536+A)*65536+P;z.has(D)||(z.add(D),l.push(S,C,_))}}for(const u of e)h(u.geometry,u.tone);for(const u of[-1,1])for(const d of[-1,1])for(const[p,m,g]of[[t,o-.008,.05],[t*.593,o+.005,.53],[t*.216,o+.022,.88]]){const v=new Bo(p,p,m,28).rotateZ(Math.PI/2).translate(u*s*.5,t,d*n*.5),x=f.length;h(v,g);for(let w=x+1;w<f.length;w+=2)f[w]=1;v.dispose()}const c=new qt;return c.setAttribute("position",new Mt(a,3)),c.setAttribute("normal",new Mt(r,3)),c.setAttribute("ink",new Mt(f,2)),c.setIndex(l),c.normalizeNormals(),c.computeBoundingSphere(),c.boundingSphere.radius+=.42,c}const su=`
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
  }`;function au(e){return ye.smoothstep(e,3.8,10.2)*(1-ye.smoothstep(e,65,108))}function iu(e){const t=Math.abs(e);return ye.lerp(.3,1,ye.smoothstep(t,2.5,9))*(1-ye.smoothstep(t,170,260))}class js{constructor(t,o){const{panels:s,ride:n}=t.silhouette();this.geometry=ou(s,o);const i=this.uniforms={hub:{value:new K(o.track*.5,o.wheelbase*.5,n)},chassis:{value:new Dt},fade:{value:0},stopLight:{value:0}},a=this.root=new Qt;a.name="Personal best",a.visible=!1;for(const r of[!0,!1]){const f=new zt({uniforms:i,vertexShader:su,fragmentShader:r?"void main(){gl_FragColor=vec4(0.);}":nu,side:nt,transparent:!0,forceSinglePass:!0,depthWrite:r,colorWrite:!r,depthFunc:r?xc:bc}),l=new ot(this.geometry,f);l.renderOrder=r?11:12,l.layers.set(fr),a.add(l)}}update(t,o,s=!1,n=!1){const i=o?o.s-t.s:0,a=!o||s&&n&&Math.abs(i)<4&&Math.abs(o.offset-t.offset)<1.7?0:(s?iu:au)(i);this.root.visible=a>0,a&&(ke(this.root,o,t.track),this.uniforms.fade.value=a,this.uniforms.chassis.value.set(o.roll,o.pitch,o.heave,o.steer),this.uniforms.stopLight.value=Math.min(1,o.brake*2.7))}dispose(){this.root.removeFromParent(),this.geometry.dispose(),this.root.children.forEach(t=>t.material.dispose())}}function hr(e,t,o){return Math.abs(t.s-e.s)<2*o.halfLength+.5&&Math.abs(t.offset-e.offset)<2*o.halfWidth+.15}class ru{constructor(t,o,s){this.car=t,this.body=o,this.ghost=new js(s,t.dynamics),this.spin=0,o&&(o.root.visible=!1)}addTo(t){t.add(this.ghost.root),this.body&&t.add(this.body.root)}update(t,o,s,n=0,i=!1){const{body:a}=this,r=o&&hr(t,o,this.car.dynamics),f=!!o&&!!a&&!r;this.ghost.update(t,f?null:o,!0,i),a&&(a.root.visible=f&&Math.abs(o.s-t.s)<900,a.root.visible&&(ke(a.root,o,t.track),this.spin=(this.spin+o.speed*s/this.car.dynamics.wheelRadius)%(Math.PI*2),a.setFinish?.(null,n,0,o.lights),a.update({steer:o.steer,brake:at(o.brake,0,1),roll:o.roll,pitch:o.pitch,heave:o.heave,spin:this.spin,speed:Math.abs(o.speed)*3.6,gear:1})))}dispose(){this.ghost.dispose();const{body:t}=this;t&&(t.root.removeFromParent(),t.root.traverse(o=>{o.geometry?.dispose();for(const s of[o.material].flat())s?.dispose()}))}}const cu={south:6.5,north:6.3},oe=5.9,lo=1;let fo;function Za(){if(fo)return fo;const e=document.createElement("canvas"),t=e.getContext("2d");return e.width=1024,e.height=400,t.fillStyle="#14181b",t.fillRect(0,0,1024,400),t.fillStyle="#ffc329",t.fillRect(14,14,996,372),t.fillStyle="#14181b",t.textAlign="center",t.textBaseline="middle",t.font='italic 800 190px "Barlow Condensed",Impact,sans-serif',t.fillText("RADAR",512,140,940),t.font='800 92px "Barlow Condensed",Impact,sans-serif',t.fillText("RANKING DE LOS VALIENTES",512,300,940),fo=new jn(e),fo.colorSpace=$t,fo.anisotropy=8,fo}class lu{constructor(t,o){const{track:s,course:n}=t;this.root=new Qt,this.root.name="Speed cameras",this.parts=[],this.posts=[],this.lights={},this.course=n;const i=(h,c=!0)=>{const u=new yt(h);return c&&(u.onBeforeCompile=d=>t.receiveLamps(d)),this.parts.push(u),u},a=i({color:9278873,roughness:.42,metalness:.55}),r=i({color:15001315,roughness:.5}),f=i({color:790547,roughness:.12,metalness:.3}),l=i({map:Za(),roughness:.55});o.lamps&&(l.emissive.set(16777215),l.emissiveMap=Za(),l.emissiveIntensity=.22);for(const[h,{way:c,s:u}]of Object.entries(yc)){const d=wc.find(M=>M.id===h),p=d?.sample(u);if(!p)continue;const m=new Qt,g=(d.datum??0)-(s.datum??0),v=cu[c];m.position.set(p.x,p.y+g,p.z),m.rotation.y=-p.heading;const x=p.x+Math.cos(p.heading)*v,w=p.z+Math.sin(p.heading)*v,y=t.ground(x,w)-m.position.y-.3,b=(M,S,...C)=>{const _=new ot(M,S);return _.position.set(...C),_.castShadow=_.receiveShadow=!0,this.parts.push(M),m.add(_),_};b(new Bo(.075,.12,oe+.35-y,14),a,v,(oe+.35+y)/2,0),b(new Bo(.055,.075,v-lo+.1,12).rotateZ(Math.PI/2),a,(v+lo)/2,oe,0),b(new je(.34,.9,.26),r,v-.02,y+1.75,.16);for(const M of[lo+.35,lo+1.15])b(new je(.26,.24,.52),r,M,oe-.24,.12),b(new je(.32,.03,.62),a,M,oe-.1,.14),b(new Bo(.075,.075,.05,18).rotateX(Math.PI/2),f,M,oe-.25,.4);b(new je(.3,.2,.16),f,lo+.75,oe-.25,.2),b(new je(2.5,1,.05),a,v-1.9,oe-.12,.1),b(new Ut(2.46,.96),l,v-1.9,oe-.12,.13).castShadow=!1;const z=new bn(new gi({color:16777215,map:fu(),blending:Qe,transparent:!0,depthWrite:!1,fog:!1}));z.position.set(lo+.75,oe-.25,.35),z.scale.setScalar(7),z.visible=!1,this.parts.push(z.material),this.lights[c]=z,m.add(z),this.root.add(m),n&&this.posts.push(n.post({x,y:m.position.y+y,z:w},.12,oe-y,"steel"))}}fire(t){this.lights[t]&&(this.lights[t].fired=performance.now())}update(){for(const t of Object.values(this.lights)){const o=t.fired?(performance.now()-t.fired)/1e3:1;t.visible=o<.3,t.material.opacity=1-o/.3}}dispose(){this.root.removeFromParent();for(const t of this.parts)t.dispose();for(const t of this.posts)this.course.drop(t)}}let pn;function fu(){if(pn)return pn;const e=document.createElement("canvas"),t=e.getContext("2d");e.width=e.height=128;const o=t.createRadialGradient(64,64,0,64,64,64);return o.addColorStop(0,"#fff"),o.addColorStop(.12,"#ffffffd0"),o.addColorStop(.4,"#ffffff30"),o.addColorStop(1,"#fff0"),t.fillStyle=o,t.fillRect(0,0,128,128),pn=new jn(e)}let Qa;function hu(){return Qa??=_e("/circunvalar/trafico.bin","Missing city traffic").then(uu).catch(e=>{throw Qa=null,e})}function uu(e){const t=new DataView(e).getUint32(0,!0),o=4+t,{scale:s,models:n}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));return yi.map(({name:i})=>{const a=n.find(r=>r.name===i);return{...a,scale:s,lods:a.lods.map(r=>({position:new Int16Array(e,o+r.position,r.count*3),normal:new Int8Array(e,o+r.normal,r.count*3),color:new Uint8Array(e,o+r.color,r.count*4),hub:new Int16Array(e,o+r.hub,r.count*2),index:new Uint16Array(e,o+r.index,r.indices)}))}})}const du=46,pu=560,Ja=[-1,1],ti=[1],mu=`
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
`;function vu(e){const t=new yt({roughness:.5,metalness:0,side:nt,envMapIntensity:1});return t.name="City traffic",t.onBeforeCompile=o=>{e(o),o.vertexShader=mu+o.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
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
        if(vKind>3.5&&vKind<4.5)vGlow=vec3(1.,.9,.72)*state.w*2.4;
        else if(vKind>4.5&&vKind<5.5)vGlow=vec3(1.,.02,.008)*(state.w*.42+state.x*2.6);
        if(vKind>3.5&&flash>0.)vGlow=vec3(1.,.3,.01)*2.6;`),o.fragmentShader=`varying vec3 vSkin,vGlow;
varying float vKind;
`+o.fragmentShader.replace("*diffuseColor.rgb*0.750","*diffuseColor.rgb*(.12+.63*max(0.,dot(normal,normalize(vViewPosition))))").replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb*=vSkin;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vKind<.5?.3:vKind<1.5?.82:vKind<2.5?.07:vKind<3.5?.26:.2;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vKind>2.5&&vKind<3.5?.85:0.;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vGlow;`)},t}const Fo=new Lt,Lo=new Fs(0,0,0,"YXZ"),cs=new Me,ls=new K,ei=new K(1,1,1),fs=new vt,hs=new K;class xu{constructor(t,o,s,n=48,i=!0){this.library=t,this.root=new Qt,this.root.name="City traffic",this.dark=s.night?1:s.sunAt?.7:s.rain?.55:0,this.material=vu(a=>o.receiveLamps(a,.75)),this.rich=i,this.meshes=t.map(a=>a.lods.map((r,f)=>{const l=new qt,h=1/a.scale,c=new Float32Array(r.position.length),u=new Float32Array(r.hub.length);r.position.forEach((v,x)=>{c[x]=v*h}),r.hub.forEach((v,x)=>{u[x]=v*h}),l.setAttribute("position",new dt(c,3)),l.setAttribute("normal",new dt(r.normal,3,!0)),l.setAttribute("skin",new dt(r.color,4,!0)),l.setAttribute("hub",new dt(u,2)),l.setIndex(new dt(r.index,1));const d=f?n:12,p=new ze(new Float32Array(d*3),3),m=new ze(new Float32Array(d*4),4);p.setUsage(Ft),m.setUsage(Ft),l.setAttribute("tint",p),l.setAttribute("state",m);const g=new ae(l,this.material,d);return g.instanceMatrix.setUsage(Ft),g.count=0,g.frustumCulled=!1,g.castShadow=!f,g.receiveShadow=!0,this.root.add(g),g})),this.contact=wu(n),this.glow=Mu(n*4),this.root.add(this.contact,this.glow),this.cameras=new lu(o,s),this.root.add(this.cameras.root)}update(t,o,s){if(this.root.visible=!!t,!t)return;this.cameras.update();for(const h of this.meshes)for(const c of h)c.count=0;const n=Math.sin(s*9.4)>-.1,{position:i,color:a}=this.glow.geometry.attributes;let r=0,f=0;const l=(h,c,u,d,p)=>{hs.set(h[0]*c,h[1],h[2]).applyMatrix4(Fo),i.setXYZ(f,hs.x,hs.y,hs.z),a.setXYZ(f++,u,d,p)};for(const h of t.cars){if(!h.active)continue;const c=t.pose(h),u=this.library[h.model];ls.set(c.x,c.y+.01,c.z);const d=ls.distanceTo(o.position);if(d>pu)continue;const p=h.hurt>0?0:Math.max(-.035,Math.min(.035,-(h.pull??0)*.006)),m=Math.sin(h.yaw),g=Math.cos(h.yaw);if(Lo.set(Math.atan(c.slope*g+c.bank*m),-c.bearing,Math.atan(c.bank*g-c.slope*m)),cs.setFromEuler(Lo),Fo.compose(ls,cs,ei),r<this.contact.instanceMatrix.count&&d<200){const S=yi[h.model];this.contact.setMatrixAt(r++,bu.copy(Fo).multiply(yu.makeScale(S.halfWidth*(S.bike?1.7:2.5),1,S.halfLength*2.3)))}(p||h.lean)&&(Lo.x+=p,Lo.z-=h.lean??0,cs.setFromEuler(Lo),Fo.compose(ls,cs,ei));const v=this.meshes[h.model],x=d<(this.rich?du:26)&&v[0].count<v[0].instanceMatrix.count?v[0]:v[1],w=x.count;if(w>=x.instanceMatrix.count)continue;x.count++,x.setMatrixAt(w,Fo),fs.setHex(h.paint);const y=h.hurt>0?n?2:0:n?h.signal:0,{tint:b,state:z}=x.geometry.attributes;b.setXYZ(w,fs.r,fs.g,fs.b),z.setXYZW(w,h.brake,y,-h.spin/u.radius%(Math.PI*2),this.dark);const M=((o.position.x-c.x)*Math.sin(c.bearing)-(o.position.z-c.z)*Math.cos(c.bearing))/Math.max(1,d);if(!(f+2>i.count)){if(M>.05&&this.dark&&u.head)for(const S of u.head[0]?Ja:ti)l(u.head,S,...[1,.9,.7].map(C=>C*this.dark*Math.min(1,M*1.5)));else if(M<-.05&&u.tail&&(this.dark||h.brake)){const S=Math.min(1,.3*this.dark+.75*h.brake);for(const C of u.tail[0]?Ja:ti)l(u.tail,C,S,.03*S,.01*S)}}}for(const h of this.meshes.flat())h.count&&(h.instanceMatrix.needsUpdate=!0,h.geometry.attributes.tint.needsUpdate=!0,h.geometry.attributes.state.needsUpdate=!0);this.contact.count=r,this.contact.instanceMatrix.needsUpdate=!0,this.glow.geometry.setDrawRange(0,f),i.needsUpdate=a.needsUpdate=!0}dispose(){this.root.removeFromParent(),this.cameras.dispose();for(const t of this.root.children)t.geometry.dispose(),t.dispose?.();this.material.dispose(),this.contact.material.dispose(),this.glow.material.dispose()}}const bu=new Lt,yu=new Lt;function wu(e){const t=new Ut(1,1).rotateX(-Math.PI/2).translate(0,.03,0),o=new zt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){vec2 d=smoothstep(vec2(.55),vec2(1.),abs(p));gl_FragColor=vec4(0.,0.,0.,.62*(1.-d.x)*(1.-d.y));}"}),s=new ae(t,o,e);return s.frustumCulled=!1,s.renderOrder=2,s.count=0,s}function Mu(e){const t=new qt;for(const n of["position","color"])t.setAttribute(n,new dt(new Float32Array(e*3),3).setUsage(Ft));t.setDrawRange(0,0);const o=new zt({transparent:!0,depthWrite:!1,blending:Qe,vertexShader:`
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
      }`}),s=new An(t,o);return s.frustumCulled=!1,s.renderOrder=3,s}const mn=["minimum","low","medium","high","ultra"],us=(e,t)=>mn[Math.min(mn.indexOf(e),mn.indexOf(t))];function oi(e,t=0){const o=t?"low":"medium";return{...e,effects:us(e.effects,"medium"),plants:us(e.plants,o),distance:us(e.distance,o),reflections:us(e.reflections,"low"),shadows:e.shadows==="high"?"medium":e.shadows}}function zu(e,t,o){const s=o?e:Math.floor(e/2),n=o?Math.floor(t/2):t;return o?[{x:0,y:t-n,w:s,h:n},{x:0,y:0,w:s,h:n}]:[{x:0,y:0,w:s,h:n},{x:e-s,y:0,w:s,h:n}]}const ku=["car","ext","cam","steady","chaseHeading","lastMode","lastShoulder","lastShot","wasFalling","frame","spray","crash","halos","probe","stageCar"],si=e=>Object.fromEntries(ku.map(t=>[t,e[t]]));class _u{constructor(t,o){this.view=t,this.stacked=o,this.strain=0,this.pane={width:1,height:1}}async load(t){const o=await t.exterior(),{view:s}=this;this.dispose();const n=s.cam.clone();this.second={car:t,ext:o,cam:n,steady:new wi,probe:new Un,frame:0,chaseHeading:null}}fit(t,o){this.panes=zu(t,o,this.stacked);const{w:s,h:n}=this.panes[0];return this.second&&(this.second.cam.aspect=s/n,this.second.cam.updateProjectionMatrix()),s/n}prepare(){const{view:t,second:o}=this,{scene:s,world:n,climate:i}=t;if(this.world!==n&&(this.world=n,this.paths=[n.paths,n.paths?.twin()],o.spray?.dispose(),o.crash?.dispose(),o.halos?.dispose(),o.spray=new Ci(s,i,o.car.dynamics),o.crash=new Pi(s,n),o.halos=new $n(s,o.car),o.stageCar=o.car),o.cam.far=t.cam.far,o.cam.layers.mask=t.cam.layers.mask,o.ext.prepareStage?.(),s.add(o.ext.root),!this.ghosts){this.ghosts=[new js(o.ext,o.car.dynamics),new js(t.ext,t.car.dynamics)];for(const a of this.ghosts)s.add(a.root)}}lend(t){const{view:o}=this,s=si(o);Object.assign(o,this.second);try{t()}finally{Object.assign(this.second,si(o)),Object.assign(o,s)}}forEach(t){t(0),this.lend(()=>t(1))}reset(t=null){const{view:o}=this;this.forEach(s=>{t!==null&&t!==s||(o.spray.clear(),this.paths[s]?.clear(),o.chaseHeading=null,o.frame=0)})}ease(t){const{view:o}=this;if(!o.adapts)return o.scalePixels(1);const{budget:s}=o;o.scalePixels(Mc[s.observe(t,o.frameLimit,o.preset!=="auto")]),o.preset==="auto"&&s.short>2&&!this.strain&&(s.short=0,this.strain=1,o.easeScenery())}draw(t,o,s,n=0){const{view:i,second:a,pane:r}=this,{r:f,world:l}=i;this.ease(n);const h=[i.ext.root,a.ext.root],c=[i.halos,a.halos],u=f.getViewport(this.viewport??=new Dt);f.setScissorTest(!0);try{this.forEach(d=>{const{vehicle:p,mode:m,shot:g,result:v}=t[d],x=t[1-d],w=h[1-d],y=this.ghosts[d],{x:b,y:z,w:M,h:S}=this.panes[d];f.setViewport(b,z,M,S),f.setScissor(b,z,M,S),r.width=Math.round(M*f.getPixelRatio()),r.height=Math.round(S*f.getPixelRatio()),l.follow(this.paths[d]),l.fitLighting(i.car,i.ext.root),this.showOther(t[d],x.vehicle,w,y),this.ghosts[1-d].root.visible=!1,this.follower=!!d,this.other={vehicle:x.vehicle,body:w,halos:c[1-d]},i.draw(p,g?2:m,v?0:o,s,g)})}finally{f.setScissorTest(!1),f.setViewport(u),l.follow(this.paths[0])}}aside(t){const{vehicle:o,body:s,halos:n}=this.other;s.visible?n.update(s,t,this.view.climate.wetness,o.view,2,o.lights):n.group.visible=!1}showOther({vehicle:t,car:o,mode:s,shot:n},i,a,r){const f=i.excursion||t.excursion,l=t.s-i.s,h=!n&&s===2&&l>0&&l<o.chase.distance+i.spec.halfLength+.8&&Math.abs(i.offset-t.offset)<2.2,c=!f&&(h||hr(t,i,i.spec));ke(a,i),a.visible=!c&&Math.abs(i.s-t.s)<900;const{s:u,offset:d,yaw:p,steer:m,brake:g}=i,{roll:v,pitch:x,heave:w}=i.view;r.update(t,c?{s:u,offset:d,yaw:p,steer:m,brake:g,roll:v,pitch:x,heave:w}:null,!0,!n&&s!==2),r.root.visible&&(ke(r.root,i),r.uniforms.fade.value=Math.min(.45,r.uniforms.fade.value))}dispose(){const{second:t,view:o}=this;this.ghosts?.forEach(s=>s.dispose()),this.ghosts=null,this.world&&this.world===o.world&&(this.paths[1]?.dispose(),o.world.fitLighting(o.car,o.ext.root)),this.world=null,t&&(t.spray?.dispose(),t.crash?.dispose(),t.halos?.dispose(),t.probe.dispose(),t.ext.root.removeFromParent(),t.ext.root.traverse(s=>{s.geometry?.dispose();for(const n of[s.material].flat())n?.dispose()}),this.second=null)}}const re=K,Su=new Me,Cu=new Fs;function ur(e,t=!1){const o=new xs(t?16773082:16770750,t?2.45:2.55);o.position.set(-90,120,65);const s=t?4:40;return Object.assign(o.shadow.camera,{near:1,far:t?16:300,left:-s,right:s,top:s,bottom:-s}),o.shadow.camera.updateProjectionMatrix(),o.shadow.mapSize.setScalar(t?1536:2048),o.shadow.normalBias=t?.0019:1.04*(2*s/o.shadow.mapSize.x),o.shadow.bias=t?-4e-6:-75e-6,o.castShadow=!0,e.add(o,o.target,new vi(16776175,9208178,t?1.03:1.55)),o}const ni={bicaz:"/env/fields.hdr",dobrogea:"/env/steppe.hdr",balea:"/env/rainfront.hdr",santa:"/env/autumn.hdr",apuseni:"/env/fields.hdr",circunvalar:"/env/fields.hdr"},gn=new Map;function ai(e){return gn.has(e)||gn.set(e,Mi(ni[e]||ni.circunvalar).then(t=>(t.mapping=fi,t))),gn.get(e)}function Pu(e){const t=new Ee;t.environment=e,t.environmentIntensity=.72,t.background=new vt("#293039"),t.fog=new Rn(2435632,.026),(t.userData.key=ur(t,!0)).position.set(-3,6,-3);const s=t.userData.rim=new xs(13625599,3.8);s.position.set(1,1,1.8),t.add(s);const n=t.userData.lift=new Qt;t.add(n);const i=t.userData.service=new xs(16773849,1.16);i.position.set(1,-2,-3),i.visible=!1,t.add(i);const a=new yt({color:3291195,metalness:.08,roughness:.71}),r=t.userData.footprint=new gt;a.onBeforeCompile=l=>{l.uniforms.axles={value:r},l.vertexShader=`varying vec2 bay;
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
    `)};const f=new ot(new Ut(200,200),a);f.rotation.x=-Math.PI/2,f.receiveShadow=!0,n.add(f);for(const l of[2.78,2.82]){const h=new ot(new Ic(l,l+.011,140),new he({color:12766154,transparent:!0,opacity:.22}));h.rotation.x=-Math.PI/2,h.position.y=.003,n.add(h)}return t}function Du(){const e={halfSpan:{value:1.22},extent:{value:2.17}},t=new zt({uniforms:e,depthWrite:!1,toneMapped:!1,vertexShader:`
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
      }`}),o=new ot(new Ut(80,40),t);return o.visible=!1,o.renderOrder=-2,o}class Tu{constructor(t,o=!1){const s=zc(t,o||me),n=this.r=new kc({canvas:t,context:s,alpha:!0});this.light=o||me,me&&(n.capabilities.maxTextureSize=Math.min(n.capabilities.maxTextureSize,_c())),n.autoClear=!1,n.toneMapping=Sc,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=Cc,this.cam=new $e(63,1,.13,1500),this.cam.layers.enable(fr),this.steady=new wi,this.mirrors=new Wc(n.extensions.has("EXT_color_buffer_float"));const i=new Pc(n),a=new zl;this.studio=Pu(i.fromScene(a,.032).texture),this.wall=Du(),this.studio.add(this.wall),this.ready=o||me?Promise.resolve():ai("santa").then(r=>{this.env=r}),this.title=new xh,i.dispose(),a.dispose(),this.fleet=new Ec(o||me?1:3),this.probe=new Un,this.budget=new Dc,this.adaptive="auto",this.frameLimit=0,this.share=1,this.strain=0,this.orbit=0,this.orbitY=0,this.zoom=1,this.frame=0,this.drag=null,this.lastInteraction=-10,t.addEventListener("pointerdown",r=>{this.garage&&(this.fixed&&this.fixed!==4&&this.fixed<6&&this.setAngle(0,!0),this.drag=[r.clientX,r.clientY],t.setPointerCapture(r.pointerId))}),t.addEventListener("pointermove",r=>{if(this.drag){if(this.fixed>=6){const f=this.fixed===7?-1:1;this.orbit+=(r.clientX-this.drag[0])*.008*f,this.orbitY=at(this.orbitY+(r.clientY-this.drag[1])*.006,-.59,.48)}else this.fixed===4?(this.orbit=at(this.orbit+(r.clientX-this.drag[0])*.002,-.5,.5),this.orbitY=at(this.orbitY+(r.clientY-this.drag[1])*.002,-.33,.32)):(this.orbit+=(r.clientX-this.drag[0])*.009,this.orbitY=at(this.orbitY+(r.clientY-this.drag[1])*.007,-.23,.77));this.drag=[r.clientX,r.clientY],this.lastInteraction=performance.now()/1e3}}),t.addEventListener("lostpointercapture",()=>{this.drag=null}),t.addEventListener("wheel",r=>{this.garage&&(r.preventDefault(),this.zoom=at(this.zoom+r.deltaY*82e-5,this.fixed>=6?.38:.74,1.37))},{passive:!1}),this.resize()}resize(t=this.preset||"high",o=null){this.preset=t,this.budget.reset(),this.share=1;let s=Ac(t,this.custom,this.strain);this.split&&(s=oi(s)),this.base=s;const n=s.effects;this.easeScenery();const i=o?.width??innerWidth,a=o?.height??innerHeight;this.quality=n,this.aspect=this.split?this.split.fit(Math.max(1,i),Math.max(1,a)):Math.max(1,i)/Math.max(1,a),this.r.setPixelRatio(this.pixelRatio=o?1:Math.min(window.devicePixelRatio,Math.sqrt(Tc[s.resolution]/(i*a)),s.resolution==="ultra"?2:1.6)),this.r.setSize(Math.max(1,i),Math.max(1,a),!1),this.cam.aspect=this.aspect,this.cam.updateProjectionMatrix(),this.title.dirty=!0,this.cockpit?.resize(this.aspect),this.r.shadowMap.enabled=s.shadows!=="off",this.fitShadow()}easeScenery(){this.split?this.detail=oi(this.base,this.split.strain):this.detail=jc(this.base,this.preset==="auto"?Math.min(2,this.strain):0)}scalePixels(t){t!==this.share&&(this.share=t,this.r.setPixelRatio(this.pixelRatio*t))}get adapts(){return this.adaptive==="on"||this.adaptive!=="off"&&(this.preset==="auto"||this.quality!=="high")}fitPixels(t,o){if(this.split||this.quality==="high")return;if(!this.adapts||o?.film)return this.scalePixels(1);const s=o&&!o.broadcast?this.budget.step:this.budget.observe(t,this.frameLimit,!0),n=innerWidth*this.pixelRatio,i=innerHeight*this.pixelRatio;this.scalePixels(xi(s,Math.max(n,i),Math.min(n,i)))}fitShadow(){const{sun:t,base:o}=this,s=Fc[o.shadows];if(!t||!s||t.shadow.mapSize.x===s)return;const{shadow:n}=t,{camera:i}=n;n.mapSize.setScalar(s),n.normalBias=1.04*(i.right-i.left)/s,n.map?.dispose(),n.map=null,this.frame=0}async setCar(t){if(this.car===t)return;const[o]=await Promise.all([this.fleet.load(t),this.ready]),[s,n]=o;this.ext?.root.removeFromParent(),this.ghost?.dispose(),this.ghost=null,this.title.exterior===this.ext&&(this.title.exterior=null,this.title.model=null),this.fleet.select(t,o),this.ext=s,this.cockpit=n,this.car=t,this.cockpit.scene.environment=this.env,this.cockpit.scene.environmentIntensity=.48,this.cockpit.resize(this.aspect),this.cockpit.setMirror(this.mirrors.centre.target.texture,this.mirrors.door.target.texture)}async setRival(t=null){if(this.rival?.car===t)return;const o=this.rivalTurn=(this.rivalTurn||0)+1;if(this.rival?.dispose(),this.rival=null,!t)return;const s=this.light?null:await t.exterior();o===this.rivalTurn&&(this.rival=new ru(t,s,s||this.ext),this.scene&&this.rival.addTo(this.scene))}async setTraffic(t=!1){this.cityLibrary=t?await hu():null,!t&&(this.city?.dispose(),this.city=null)}async setSplit(t=null,o=!1){if(this.split?.dispose(),this.split=null,t){const s=new _u(this,o);await s.load(t),this.split=s}this.resize()}async cover(){if(this.light){this.showroom(),this.garage=!1,this.title.dirty=!0;return}this.garage=!1,this.r.extensions.has("EXT_color_buffer_float")&&(this.optics??=new Ya(this.r)),await this.title.show(this.r,this.ext,this.car,this.env,this.optics,this.quality)}drawCover(t){if(this.scalePixels(1),!this.light)return this.title.draw(this.r,this.aspect,t);if(!this.title.dirty&&!this.title.photo)return;const o=this.coverCam??=new $e(26,1,.05,30),s=this.aspect,n=s>1.05,i=this.car.pickup?7.54:6.88;o.position.set(-5.09,1.52,-8.19),o.lookAt(0,.68,0),o.fov=2*ye.radToDeg(Math.atan(Math.max(n?i/s:5.54/s,3.98)/19.35)),o.setViewOffset(s,1,n?-.178*s:-.015*s,n?.032:-.11,s,1),this.studioFrame(o),this.title.dirty=this.title.photo=!1}still(){return new Gh(!!this.optics&&this.quality==="high")}director(t){return new eu(t,this.world)}preroll(t,o){this.frame=0,this.chaseHeading=null,this.spray.clear(),this.world.paths?.clear();const s=new Lc(t),n=new Se,i=Math.max(o-bs*3,t.start,t.cuts.findLast(f=>f<=o)??0),a=!!this.optics&&this.quality==="high";let r=i;for(let f=i;f<=o;f=Math.min(o,f+(o-f>144?10:4))){const l=s.atTick(f);if(this.world.paths?.update(l.s,l.view),f>o-156&&(ke(n,l),this.spray.update(n,l,0,(f-r)/bs,this.r.domElement,this.cam,this.sunVector,a,this.quality)),f===o)break;r=f}this.spray.flecks.uniforms.drift.value.set(0,0,0)}prepareStudio(){if(!this.light)return this.workshopLight??=Kc(this.studio).catch(t=>{console.warn("Using the neutral inspection lights",t)})}showroom(t=!1){this.garage=!0,(!t||this.fixed===8&&!this.car.estate&&!this.car.pickup)&&(this.panels=new Oc,this.fixed=0,this.orbit=-.82,this.orbitY=.015,this.zoom=1,this.pan=0),this.ext.setFinish?.(),this.lastInteraction=performance.now()/1e3,this.studio.add(this.ext.root),this.studio.userData.footprint.set(this.car.dynamics.track/2,this.car.dynamics.wheelbase/2),this.ext.root.visible=!0,this.ext.root.position.set(0,-.002,0),this.ext.root.rotation.set(0,0,0),this.ext.update({...this.panels.pose,steer:this.fixed?0:.12,occupied:!1}),this.drawGarage(0)}setAngle(t,o=!1){this.fixed=t,this.panels.select(t),this.pan=0,o||(this.orbit=[-.82,0,-Math.PI*.5,Math.PI,0,Math.PI-25.6979*Math.PI/180,2.52,Math.PI*.5,Math.PI+.248][t]),this.orbitY=o?-.145:0,this.zoom=1,this.lastInteraction=performance.now()/1e3,this.ext.update({...this.panels.pose,steer:0,occupied:!1}),document.querySelectorAll(".angles button").forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.act==="angle:"+t)))}studioFrame(t){this.r.clear(),this.optics&&this.quality==="high"?this.optics.drawInterior(this.r,this.studio,t,!0):this.r.render(this.studio,t)}serviceView(t){const o=this.fixed===6,s=this.serviceCamera??=new $e(42,1,.022,30),n=this.orbit,i=this.panels.pose,a=i.open;this.ext.update({...t,...i,underside:!o,occupied:!1}),s.aspect=this.aspect;const r=Math.max(1,1.36/this.aspect),f=o?at(1.075+this.orbitY,.46,1.53):at(1.32+this.orbitY,.69,1.555),l=n-Math.PI,{rearEngine:h,pickup:c}=this.car,u=o?((h?1.67:1.88)+.76*(1-a))*r*this.zoom:Math.max(3.82,(c?7.88:7.27)/this.aspect)*this.zoom,d=u*Math.cos(f),p=o?new re(.029,c?.79:.711,(h?1.476:c?-1.587:-1.46)+this.pan):new re(.02,.261,.052+this.pan);s.position.set(Math.sin(n)*d,u*Math.sin(f)*(o?1:-1),-Math.cos(n)*d).add(p),s.up.set(0,1,0),o||s.up.set(Math.sin(l),0,-Math.cos(l)),s.lookAt(p),s.setViewOffset(this.aspect*1e3,1e3,(o?-27:this.aspect>1.3?-62:-38)*this.aspect,o?6:9,this.aspect*1e3,1e3),s.updateProjectionMatrix(),this.studioFrame(s)}cargoView(){const t=this.cargoCamera??=new $e(42,1,.022,30),o=this.panels.pose,s=o.gate;this.ext.update({...o,occupied:!1}),t.aspect=this.aspect;const n=at((1-this.zoom)*1.95,0,1)*s,i=this.car.pickup,a=this.orbit,r=i?at(.61+.174*n+this.orbitY,.08,1.344):at(.17+.084*n+this.orbitY,-.12,.555),f=(i?3.46+.085*s:3.69-.08*s)*Math.max(1,1.38/this.aspect)*this.zoom,l=f*Math.cos(r),h=i?new re(this.pan,.913-.146*n,1.442+.067*s):new re(this.pan,.978+.114*s-.298*n,1.726+.068*n);t.position.set(Math.sin(a)*l,f*Math.sin(r),-Math.cos(a)*l).add(h),t.lookAt(h),t.updateProjectionMatrix(),this.studioFrame(t)}drawGarage(t,o=null){this.scalePixels(1);const s=this.panels.advance(t,this.garageSound),{key:n,rim:i,lift:a,photo:r,room:f,neutral:l}=this.studio.userData,h=this.fixed===6,c=this.fixed===7;if(this.studio.environmentIntensity=c?.36:h?.42:.653,n.position.set(...c?[-2,-3.6,.6]:h?[-1.8,4,1.3]:[-3,6,-3]),n.intensity=c?3.5:h?2.36:2.45,i.intensity=c?.43:h?1.35:3.64,a.visible=!c,this.studio.userData.service.visible=this.fixed===7,this.wall.visible=this.fixed>0&&this.fixed<4,f&&(a.visible=!1,f.visible=!c&&!this.wall.visible,this.studio.environment=f.visible?r:l,f.visible?(this.studio.environmentIntensity=h?.93:1.04,n.position.set(3.92,5.61,-2.36),n.intensity=h?2.16:1.88,i.position.set(-3.3,1.66,1.7),i.intensity=h?1.52:1.07):i.position.set(1,1,1.8)),this.fixed===8)return n.position.set(-2.12,1.79,4.3),n.intensity=1.58,i.intensity=.61,this.cargoView();if(this.fixed>=6)return this.serviceView(o);if(s&&this.ext.update({...this.panels.pose,steer:0,occupied:!1}),this.fixed===5){const g=this.bootView??=Rc(),v=this.cam;g.place(v,this.ext.root);const x=Math.min(1,this.aspect/.99)*(this.car.estate?.923:this.car.pickup?.845:this.car.rearEngine?1.04:1);v.fov=2*Math.atan(Math.tan(v.fov*Math.PI/360)*this.zoom/x)*180/Math.PI,v.aspect=this.aspect,v.updateProjectionMatrix(),this.studioFrame(v);return}if(this.fixed===4){const g=this.cockpit,v=this.inside??=new $e(48,1,.022,6);v.position.set(.244,.152,.55),v.rotation.set(-.468+this.orbitY,this.orbit,0,"YXZ"),v.fov=at(2*Math.atan(.696/this.aspect)*180/Math.PI,43.5,78)*this.zoom,v.aspect=this.aspect,v.updateProjectionMatrix(),g.scene.environment=this.env,g.scene.environmentIntensity=.51,g.scene.background=this.env,g.scene.backgroundBlurriness=.026,g.scene.backgroundIntensity=.64,g.lightCabin?.(new re(-2,3,-2),2.13,new vt(16775666),1.58),g.update({steeringAngle:.274,shake:0}),g.mirror.visible=!1,g.outside&&(g.outside.visible=!1),this.r.clear(),this.optics&&this.quality==="high"?this.optics.drawInterior(this.r,g.scene,v):this.r.render(g.scene,v),g.mirror.visible=!0,g.outside&&(g.outside.visible=!0),g.scene.background=null;return}if(this.fixed){const g=this.car.pickup,v=Math.max(g?2.54:2.35,(this.fixed===2?g?5.72:5.4:2.55)/this.aspect)*this.zoom,x=v*this.aspect*.5,w=this.ortho??=new di;Object.assign(w,{left:-x,right:x,top:v*.5,bottom:-v*.5,near:.1,far:16}),w.position.set(Math.sin(this.orbit)*6,g?.768:.68,-Math.cos(this.orbit)*6),w.lookAt(0,w.position.y,0),w.updateProjectionMatrix(),this.wall.quaternion.copy(w.quaternion),this.wall.position.set(-Math.sin(this.orbit)*4,0,Math.cos(this.orbit)*4);const{halfSpan:y,extent:b}=this.wall.material.uniforms;y.value=(this.fixed===2?this.car.dynamics.wheelbase:this.car.dynamics.track)*.5,b.value=this.fixed===2?g?2.413:this.car.rearEngine?2.022:2.16:1.02,this.r.clear(),this.r.render(this.studio,w);return}!this.drag&&performance.now()/1e3-this.lastInteraction>4&&(this.orbit+=t*.1);const u=this.orbit,d=.19+this.orbitY,p=this.cam,m=(this.car.pickup?8.405:this.car.rearEngine?7.41:7.8)*Math.max(1,1.53/this.aspect)*this.zoom;p.position.set(Math.sin(u)*m*Math.cos(d),.84+Math.sin(d)*m,-Math.cos(u)*m*Math.cos(d)),p.fov=30,p.lookAt(0,this.car.pickup?.632:.55,0),p.updateProjectionMatrix(),this.studioFrame(p)}async race(t,o=Ln(t),s=()=>{}){s("files"),this.garage=!1,this.chaseHeading=null,this.frame=0,this.budget.reset(),this.preset==="auto"&&this.strain>2&&this.resize();const{textures:n}=this.base;if(this.track!==t||this.climate!==o||this.textures!==n){this.textures=n,this.climate=o,this.world?.dispose?.(),this.city?.dispose(),this.city=null,this.sun?.shadow.dispose(),this.crash?.dispose(),this.spray?.dispose(),this.drizzle?.dispose(),this.halos?.dispose();const a=this.scene=new Ee,r=t.id==="santa";a.fog=new Rn(o.fog,o.density),a.background=a.fog.color;const[f,l,h,c,u,d,p]=await Promise.all([this.light?this.studio.environment:ai(t.id),mh(t),ef(),r?Df():null,ji(),t.id==="apuseni"?lf():null,t.layby?null:Yl()]);s("world"),me&&await new Promise(g=>setTimeout(g)),a.environment=f,this.cam.far=l?4600:1500,this.mirrorFar=l?4600:380,a.environmentIntensity=o.environment,this.cockpit.scene.environment=a.environment,this.cockpit.scene.environmentIntensity=.24,this.sun=ur(a),this.fitShadow(),this.sun.intensity=o.sun,this.sun.color.set(o.sunColor),this.sunVector=new re(...Je(t));const m=a.children.find(g=>g.isHemisphereLight);m.layers.enable(pt),this.sun.layers.enable(pt),m.color.set(o.sky),m.groundColor.set(o.ground),m.intensity=o.bounce,this.r.extensions.has("EXT_color_buffer_float")&&(this.optics??=new Ya(this.r)),this.illumination=new Rh(t,o,a,this.sun,m),this.world=sr(a,t,this.illumination.live,{survey:l,stones:h,wood:c,trees:u,yards:d,faces:p,textures:n}),this.track=t,this.aimSun=Fh(this.sun,this.sunVector,this.world.shadowCentre),this.roadAhead=new re,s("pictures"),await this.world.ready,this.world.prepare(this.r),this.spray=new Ci(a,o,this.car.dynamics),this.crash=new Pi(a,this.world),this.halos=null,this.drizzle=o.rain?new ar(a,o,!1,t):null}(!this.halos||this.stageCar!==this.car)&&(this.halos?.dispose(),this.stageCar=this.car,this.world.fitLighting(this.car,this.ext.root),this.halos=new $n(this.scene,this.car)),this.cockpit.scene.environment=this.scene.environment,this.cockpit.scene.environmentIntensity=.24,this.ext.prepareStage?.(),this.spray.clear(),this.scene.add(this.ext.root),this.ghost&&(this.ghost.root.visible=!1,this.scene.add(this.ghost.root)),this.rival?.addTo(this.scene),this.cityLibrary&&(this.city??=new xu(this.cityLibrary,this.world,o,64,!me),this.scene.add(this.city.root)),this.split?.prepare();const i=[this.scene.uuid,this.ext.root.uuid,this.quality,this.rival?.ghost.root.uuid,this.city?.root.uuid,this.split?.second.ext.root.uuid].join();this.warmed!==i&&(this.warmed=i,s("shaders"),await this.warm())}async warm(){const{r:t,scene:o,cam:s}=this,n=this.cockpit.scene,a=!!this.optics&&this.quality==="high"?this.optics.sceneBuffer:null,r=t.getRenderTarget();t.setRenderTarget(a);const f=[t.compileAsync(o,s),t.compileAsync(n,this.cockpit.camera)];if(t.setRenderTarget(r),await Promise.all(f),me||o!==this.scene)return;const l=[],h=[];for(const d of[o,n])d.traverse(p=>{p.visible||(l.push(p),p.visible=!0),p.frustumCulled&&(p.isMesh||p.isPoints||p.isLine)&&(h.push(p),p.frustumCulled=!1)});const c=new Dt;t.getScissor(c);const u=t.getScissorTest();try{a||(t.setScissor(0,0,1,1),t.setScissorTest(!0)),t.setRenderTarget(a),t.render(o,s),t.render(n,this.cockpit.camera)}finally{t.setRenderTarget(r),t.setScissor(c),t.setScissorTest(u);for(const d of l)d.visible=!1;for(const d of h)d.frustumCulled=!0}}draw(t,o,s,n=1,i=null,a=s,r=null,{duel:f=!1,rival:l=null}={}){this.fitPixels(a,i);const h=!!t.excursion;h&&(i?i.broadcast:!Jn)&&(o=2,i=null);const c=o===Nc,u=Vc(o),d=c!==this.lastShoulder||!Jn;this.wasFalling=h;const{track:p,s:m,yaw:g}=t,{cam:v,r:x,split:w}=this,y=w?.pane??x.domElement,b=this.ext.root,z=ke(b,t),M=b.position;r&&!this.ghost&&this.ext.silhouette&&(this.ghost=new js(this.ext,this.car.dynamics),this.scene.add(this.ghost.root)),this.ghost?.update(t,!f&&(h||t.field)?null:r,f,u!==2),this.rival?.update(t,l,s,this.climate.wetness,u!==2);const S=z.heading+g,C=b.rotation.x,_=b.rotation.z,k=t.view,P=t.lights??!0,A=at(t.speed/130,0,1),D=at(t.rate*.063+.108*Math.atan2(t.v,Math.max(3,Math.abs(t.u))),-.106,.106)*n,F=t.impact*Math.sin(t.elapsed*76)*.067+(t.scrape||0)*Math.sin(t.elapsed*123)*.006,T=t.shake*.061+t.bump*Math.sin(t.elapsed*78)*.012,R=(F+t.heave*1.16+T)*n;b.visible=u!==0,this.roadAhead.set(M.x+Math.sin(S)*13,M.y,M.z-Math.cos(S)*13);const j=this.aimSun(this.roadAhead,!this.frame);if((this.chaseHeading==null||this.lastMode!==2||this.lastShot)&&(this.chaseHeading=S),u===2&&i)i.place(v,b,t,this.world,n);else if(h)Uc(v,t,this.world);else if(u===2){const N=Math.atan2(t.v,Math.max(3,Math.abs(t.u))),O=Math.min(1,Math.hypot(t.u,t.v)/6),G=S+.59*N*O;this.chaseHeading+=Math.atan2(Math.sin(G-this.chaseHeading),Math.cos(G-this.chaseHeading))*(1-Math.exp(-4.86*s));const W=this.chaseHeading,H=this.car.chase.distance+A*.3,J=p.sample(m-H),st=z.x-Math.sin(W)*H,Z=z.z+Math.cos(W)*H,lt=Math.cos(J.heading),ct=Math.sin(J.heading),wt=(st-J.x)*lt+(Z-J.z)*ct,ht=p.width*.5+.26,Pt=t.field?0:at(wt,-ht,ht)-wt,St=(wt+Pt)*J.bank;if(v.position.set(st+lt*Pt,J.y+St+this.car.chase.height+A*.18+R*.58,Z+ct*Pt),t.field){v.position.y=z.y+this.car.chase.height+A*.18+R*.58;const Bt=v.position.y;qc(v.position,new re(z.x,z.y+.83,z.z),this.world,.65),v.position.y=Bt+this.steady.raise(v.position.y-Bt,s)}const Ot=at(S-W,-.42,.42)*.54,bt=W+Ot,ee=t.field?at(t.field.grade*2.35,-.73,.45):z.slope*3.4;v.lookAt(z.x+Math.sin(bt)*3.4,z.y+1.13+ee+A*.11,z.z-Math.cos(bt)*3.4),v.rotateZ((_*.23-k.roll*.24+F*.074)*n),v.fov=45+A*6}else{const N=u===1,{origin:O,rail:G}=Bc(t.spec.loads?.key),W=N?new re(...this.car.hood.eye):new re(...O);N||(c?W.set(W.x+G.x,W.y+G.y,W.z+G.z):W.x+=.02),v.position.copy(W.applyQuaternion(b.quaternion).add(M)),v.position.y+=R;const H=N?this.car.hood.tilt:c?G.pitch:.048;v.rotation.set(C-H+k.pitch*(N||c?.88:.51)*n+R*.28,-S-(N?0:c?G.yaw:D)+T*.087*t.bumpSide*n,_-k.roll*(N||c?.91:.64)*n,"YXZ"),h&&v.quaternion.copy(b.quaternion).multiply(Su.setFromEuler(Cu.set(-H,N||!c?0:-G.yaw,0))),v.fov=c?G.fov:(N?62:58)+A*3}!i&&v.aspect<1.05&&(v.fov+=Math.min(26,38*(1.05-v.aspect))),this.city?.update(t.traffic,v,k.rainClock),i?this.steady.forget():this.steady.follow(v,M,h?"falling":t.field?"verge":"road",o,s),v.updateProjectionMatrix();const L=i?.film;L?i.expose(v,b,t,k,x.domElement):i&&bi(v,i);const q=this.illumination.sample(m,k.rainClock);k.rearCabin=!!i?.rearCabin;const{reflections:U}=this.detail??={reflections:this.quality};this.world.update(m,w?.follower?0:s,v,this.detail,b,k,u,P);let B=null;(b.visible||c&&this.quality!=="low")&&this.probe&&(B=this.probe.capture(x,this.scene,this.world,M,U,!this.frame||d||u!==this.lastMode));const V=u?0:this.mirrors.pass(this.frame,U,d||this.lastMode!==u);if((b.visible||V)&&this.probe){const N=.21+.86*k.film.rear;this.ext.setFinish?.(B,this.climate.wetness,N,P,k.cover)}this.ext.update(k,!!V),this.crash?.update(t,b,L?i.ray.time:0),this.drizzle?.update(v,s,this.quality,x,b,t,P,L?i.ray:null,i?.broadcast,this.world.lamps),w&&this.drizzle?.uniforms.screen.value.set(y.width,y.height),this.halos?.update(b,v,this.climate.wetness,k,u,P),w?.aside(v);const Y=!!this.optics&&this.quality==="high";if(this.spray?.update(b,t,u,s,y,v,this.sunVector,Y,this.quality),this.spray){const N=this.spray.flecks;N.uniforms.shutter.value=L?.0025:.0128,L&&(N.uniforms.seconds.value+=i.ray.time)}const I=this.adapts&&!L?this.budget.step:0;if(!h&&Math.abs(t.offset)<p.width*.5+4&&this.world.reflect(x,v,m,U,b,I,u===2),x.shadowMap.autoUpdate=j||u!==0||this.lastMode!==u,Y){(d||u!==this.lastMode)&&this.budget.restart();const N=this.adapts&&(!i||i.broadcast)?this.budget.observe(a,this.frameLimit):0;this.preset==="auto"&&this.budget.short>2&&this.strain<3&&(this.budget.short=0,this.strain++,this.easeScenery(),this.onStrain?.(this.strain));const O=!u&&this.cropCabin!==!1&&!t.spec.fullScreen&&t.spec.loads?.key!=="renault4"?wl(c,this.aspect,D):null;this.optics.draw(x,this.scene,v,this.sun,q,{vehicle:t,mode:u,focus:i?.focus||0,aperture:i?.aperture,car:u?b:null,dt:s,blur:this.blur,band:O,level:N,reset:!!L||!this.frame||d||i!==this.lastShot,film:L}),this.spray.draw(x,v,this.optics.frames.before.texture),L&&L.add(x,v)}else x.clear(),x.render(this.scene,v);if(x.shadowMap.autoUpdate=!0,!u){if(V&&this.mirrors.capture(x,this.scene,this.world,this.ext,V,this.mirrorFar),this.cockpit.lightCabin){const N=p.id==="santa",O=q,G=this.sunVector.clone().applyQuaternion(b.quaternion.clone().invert()),W=k.cover||0;this.cockpit.lightCabin(G,O.sun*.89*(1-.88*W),this.sun.color,O.bounce*(N?.87:1.04)*(1-.69*W),{car:b,climate:O,reflection:B,shadow:x.shadowMap.enabled?this.sun.shadow:null}),this.cockpit.scene.environmentRotation.y=S}this.cockpit.update({...k,track:p,s:m,shoulder:c,occupied:c||this.hands!==!1,aspect:this.aspect,shake:n,lateral:t.ay,forward:t.ax,shakeSpeed:t.shake,look:D,background:this.quality==="high"?this.optics?.frames.before:null}),this.optics&&this.quality==="high"?this.optics.drawInterior(x,this.cockpit.scene,this.cockpit.camera):(x.clearDepth(),x.render(this.cockpit.scene,this.cockpit.camera))}this.lastShoulder=c,this.lastMode=u,this.lastShot=i,this.frame++}}export{Tu as RallyRenderer};
