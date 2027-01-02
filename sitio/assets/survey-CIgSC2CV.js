import{t as ze,aT as G,T as Pt,l as wt,W as ve,M as ye,bl as Ot,v as qt,s as Ye,bg as Ve,b as Rt,A as Wt,aO as Gt,d as yt,aS as Et,a8 as Yt,cq as Kt,aa as Jt,u as Te,aU as Xt,aj as zt,i as ge,aV as Xe,g as Me,c as Mt,bf as Qt,V as de,$ as re,a3 as ue,x as X,af as ke,h as kt,cr as Zt,aL as Qe,n as Ze,m as St,a4 as be,ad as R,a0 as ae,ae as Y,ac as et,Y as oe,w as ce,a1 as eo,I as to,au as oo,aB as ro,q as ao,p as Ie,C as no,ag as ut,cs as so,ct as co,cu as io,cv as lo,cw as uo,co as ft,br as Ke,cx as Ct,cn as tt,ca as fo,cy as dt,cz as Be}from"./index-Bw2Rcqns.js";const po={bogota:{horizonGround:"/circunvalar/horizonte/bogota-suelo.bin",horizonTowers:"/circunvalar/horizonte/bogota-torres.bin",horizonLights:"/circunvalar/horizonte/bogota-luces.bin"},septima:{horizonGround:"/circunvalar/horizonte/septima-suelo.bin",horizonTowers:"/circunvalar/horizonte/septima-torres.bin",horizonLights:"/circunvalar/horizonte/septima-luces.bin"}},ho={bogota:[488228725e-2-4888e3,204e4-206936998e-2,5e4,7e4],septima:[-2500,-45e3,5e4,7e4]},He=6e4,At=e=>e.land==="septima"?"septima":e.andes&&!e.land?"bogota":null;function pt(e,t,r=0){const o=At(e);if(!o||r>9e3)return{};const{horizonLights:a,...n}=po[o];return t?{...n,horizonLights:a}:n}function Pe(e,t){const r=new DataView(e),o=4+r.getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,o-4)));let n=o;return[a,...t.map(([u,c,f=1])=>{const i=new u(e,n,a[c]*f);return n+=Math.ceil(i.byteLength/4)*4,i})]}function mo(e,t){if(!e.horizonGround)return null;const r=[[Int16Array,"n"],[Int16Array,"n"],[Uint16Array,"n"]],o=a=>Array(a).fill([Uint8Array,"n"]);return{land:At(t),ground:Pe(e.horizonGround,[...r,[Uint16Array,"f",3]]),towers:Pe(e.horizonTowers,[...r,...o(5)]),lights:e.horizonLights&&Pe(e.horizonLights,[...r,...o(1)])}}const Sr=(e,t)=>!t||e.density>6e-4?e.density:Math.min(e.density,e.night?3e-4:24e-5),vo=e=>e.density>6e-4?1.7/e.density:e.night?9500:8600,Dt=`uniform float airReach;
float airVeil(float d){return .975*(1.-exp(-pow(d/airReach,1.2)));}
`,Ft=e=>({value:vo(e)});function Tt(e,t){e.uniforms.airReach=Ft(t.climate),e.fragmentShader=Dt+e.fragmentShader.replace("#include <fog_fragment>",`#ifdef USE_FOG
 gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,airVeil(vFogDepth));
#endif`)}const ot=([,e,t,r],o)=>{const a=new Float32Array(e.length*3);for(let n=0;n<e.length;n++)a[3*n]=2*e[n],a[3*n+1]=r[n]/8-o,a[3*n+2]=2*t[n];return a},rt=e=>new Et().setFromArray(e).getBoundingSphere(new Yt);function go(e,{land:t,ground:r}){const o=new ze,a=ot(r,e.survey.datum),n=new Float32Array(a.length/3*2),[u,c,f,i]=ho[t];let s=r[4];if(e.track.hills&&t==="bogota"){const h=g=>a[3*g]<700&&a[3*g+2]>-12e3&&a[3*g+2]<7500,m=[];for(let g=0;g<s.length;g+=3)h(s[g])&&h(s[g+1])&&h(s[g+2])||m.push(s[g],s[g+1],s[g+2]);s=new Uint16Array(m);for(let g=0;g<a.length/3;g++)h(g)&&(a[3*g+1]-=18)}for(let h=0;h<a.length/3;h++)n[2*h]=(a[3*h]-u)/f,n[2*h+1]=(a[3*h+2]-c)/i;o.setAttribute("position",new G(a,3)),o.setAttribute("uv",new G(n,2)),o.setIndex(new G(s,1)),o.computeVertexNormals(),o.boundingSphere=rt(a);const l=new Pt(e.loader).load("/circunvalar/horizonte/sabana.webp");l.flipY=!1,l.colorSpace=wt,l.anisotropy=8;const d=new ve({map:l});d.color.setScalar(1.9);const v=e.climate.street||0;d.onBeforeCompile=h=>{Tt(h,e),h.uniforms.street={value:v},h.fragmentShader=`uniform float street;
`+h.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      float built=smoothstep(.10,.22,dot(sampledDiffuseColor.rgb,vec3(.3,.5,.2)))*(1.-smoothstep(.0,.035,sampledDiffuseColor.g-sampledDiffuseColor.r));
      diffuseColor.rgb*=mix(1.,.72,built);
      // Quarries and greenhouses, not snow.
      diffuseColor.rgb/=1.+1.5*max(0.,dot(diffuseColor.rgb,vec3(.3,.6,.1))-.16);`).replace("#include <opaque_fragment>",`outgoingLight+=built*street*vec3(.05,.03,.014);
      #include <opaque_fragment>`)};const p=new ye(o,d);return p.name="Horizon • plain",p.renderOrder=-21,p}function bo(){const e=[],t=[],r=[];for(const[a,n]of[[1,0],[0,1],[-1,0],[0,-1]]){const u=e.length/3;for(const[c,f]of[[-.5,0],[.5,0],[.5,1],[-.5,1]])e.push(a/2-n*c,f,n/2+a*c),t.push(a,0,n);r.push(u,u+2,u+1,u,u+3,u+2)}const o=e.length/3;return e.push(-.5,1,-.5,.5,1,-.5,.5,1,.5,-.5,1,.5),t.push(0,1,0,0,1,0,0,1,0,0,1,0),r.push(o,o+2,o+1,o,o+3,o+2),{p:e,n:t,index:r}}function xo(e,{towers:t}){const[,,,,r,o,a,n,u]=t,c=ot(t,e.survey.datum);let f=[...r.keys()];e.textures!=="full"&&(f=f.filter(l=>a[l]>(Ot?30:22)));const i=new Map;for(const l of f){const d=Math.floor(c[3*l+2]/5e3);i.has(d)||i.set(d,[]),i.get(d).push(l)}const s=_o(e);return[...i.values()].map(l=>{const d=new qt,{p:v,n:p,index:h}=bo();d.setAttribute("position",new Ye(v,3)),d.setAttribute("normal",new Ye(p,3)),d.setIndex(h),d.setAttribute("place",new Ve(Float32Array.from(l.flatMap(g=>[c[3*g],c[3*g+1],c[3*g+2]])),3)),d.setAttribute("size",new Ve(Uint8Array.from(l.flatMap(g=>[r[g],a[g],o[g],n[g]])),4)),d.setAttribute("look",new Ve(Uint8Array.from(l.map(g=>u[g])),1)),d.instanceCount=l.length,d.boundingSphere=rt(l.flatMap(g=>[c[3*g],c[3*g+1],c[3*g+2]])),d.boundingSphere.radius+=200;const m=new ye(d,s);return m.name="Horizon • towers",m.renderOrder=-20,m.userData.distant=-1/0,m})}function _o(e){const t=new ve;return t.onBeforeCompile=r=>{Tt(r,e),r.uniforms.street={value:e.climate.street||0},r.vertexShader=`attribute vec3 place;attribute vec4 size;attribute float look;varying vec3 vWall;varying vec3 vSort;
`+r.vertexShader.replace("#include <beginnormal_vertex>",`
        float turn=size.w*.0122718,ct=cos(turn),st=sin(turn);
        vec3 objectNormal=vec3(normal.x*ct-normal.z*st,normal.y,normal.x*st+normal.z*ct);`).replace("#include <begin_vertex>",`
        vec3 shape=position*size.xyz;
        vec3 transformed=place+vec3(shape.x*ct-shape.z*st,shape.y,shape.x*st+shape.z*ct);
        vWall=vec3(abs(normal.x)>.5?shape.z:shape.x,normal.y>.5?shape.z:shape.y,normal.y);
        vSort=vec3(floor(look/32.),mod(look,32.)/31.,fract(sin(dot(place.xz,vec2(.0127,.0311)))*437.5));`),r.fragmentShader=`uniform float street;varying vec3 vWall;varying vec3 vSort;
float pick(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
`+r.fragmentShader.replace("#include <map_fragment>",`
        // Brick, cream, white, glass and concrete, as in the rest of the city.
        float kind=vSort.x,tone=vSort.y;
        vec3 wall=kind<.5?mix(vec3(.30,.125,.065),vec3(.42,.20,.11),tone):kind<1.5?mix(vec3(.42,.33,.21),vec3(.55,.46,.32),tone):
          kind<2.5?mix(vec3(.42,.42,.40),vec3(.66,.65,.61),tone):kind<3.5?mix(vec3(.07,.12,.17),vec3(.13,.2,.25),tone):mix(vec3(.22,.21,.2),vec3(.34,.32,.3),tone);
        vec3 cover=mix(vec3(.2,.19,.18),wall,.25);
        vec2 cell=vec2(vWall.x/3.3,vWall.y/2.95),at=fract(cell);
        vec2 blur=fwidth(cell);
        if(kind>4.5){
          // A row of houses, each with its own colour and its own roof.
          vec2 plot=vWall.z>.5?vWall.xy/vec2(7.,15.):vec2(vWall.x/7.,0.),wide=fwidth(plot);
          float own=pick(floor(plot)+vSort.z*53.),apart=1.-smoothstep(.45,1.1,max(wide.x,wide.y));
          vec3 mean=vec3(.31,.235,.19);
          wall=mix(mean,own<.4?vec3(.33,.16,.09):own<.62?vec3(.47,.39,.27):own<.82?vec3(.5,.49,.46):vec3(.25,.24,.23),apart);
          cover=mix(vec3(.27,.205,.17),own<.36?vec3(.31,.135,.08):own<.7?vec3(.25,.24,.23):own<.86?vec3(.42,.41,.39):vec3(.14,.135,.13),apart);
        }
        float sharp=1.-smoothstep(.3,.8,max(blur.x,blur.y)),upright=step(vWall.z,.5);
        float span=kind>2.5&&kind<3.5?.82:.52;
        vec2 soft=clamp(blur,.02,.4);
        float pane=smoothstep(-soft.y,soft.y,at.y-.28)*smoothstep(-soft.y,soft.y,.8-at.y)*smoothstep(-soft.x,soft.x,at.x-.5+span*.5)*smoothstep(-soft.x,soft.x,.5+span*.5-at.x);
        pane=mix(span*.52,pane,sharp)*upright;
        diffuseColor.rgb=mix(wall,vec3(.045,.06,.075),pane);
        // Too far to tell the windows apart, blocks of them still differ.
        vec2 many=exp2(ceil(log2(max(blur*2.2,vec2(1.)))));
        float block=pick(floor(cell/many)*many+vSort.z*37.);
        diffuseColor.rgb*=mix(.74+.4*block,1.,sharp);
        if(vWall.z>.5)diffuseColor.rgb=cover*(kind>4.5?mix(.8+.3*block,1.,sharp):1.);
        float lit=mix(step(.66,block)*.42,step(.73,pick(floor(cell)+vSort.z*91.)),sharp)*pane*(.35+vSort.z);`).replace("#include <opaque_fragment>",`outgoingLight+=lit*street*mix(vec3(1.5,.92,.46),vec3(1.2,1.15,1.),fract(vSort.z*7.));
        #include <opaque_fragment>`)},t}function wo(e,{lights:t}){const r=new ze,o=ot(t,e.survey.datum);r.setAttribute("position",new G(o,3)),r.setAttribute("look",new G(t[4],1)),r.boundingSphere=rt(o);const a=new Rt({uniforms:{airReach:Ft(e.climate),power:{value:e.climate.street},pixels:{value:1080}},transparent:!0,depthWrite:!1,blending:Wt,vertexShader:`${Dt}
      attribute float look;
      uniform float power,pixels;
      varying vec3 vLight;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        float d=-eye.z,kind=floor(look/64.),r=mod(look,64.)/63.;
        gl_Position=projectionMatrix*eye;
        gl_PointSize=pixels/1080.*clamp(5200./max(d,1.),1.7,4.);
        // White along the avenues, and some of the old sodium lamps in the barrios.
        vec3 tint=kind<1.5?vec3(1.,.88,.68):mix(vec3(1.,.55,.2),vec3(1.,.82,.58),step(.45,r));
        vLight=tint*(kind<1.5?1.25:kind<2.5?.8:.5)*(.55+.9*r)*power*(1.-airVeil(d*.55));
      }`,fragmentShader:`
      varying vec3 vLight;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        gl_FragColor=vec4(vLight*smoothstep(1.,.1,dot(p,p)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),n=new Gt(r,a),u=new yt;return n.name="Horizon • lights",n.onBeforeRender=c=>{const f=c.getRenderTarget();a.uniforms.pixels.value=f?f.height:c.getDrawingBufferSize(u).y,a.uniformsNeedUpdate=!0},n}function Cr(e){const{horizon:t}=e.survey;if(t){e.put(go(e,t),He,!0);for(const r of xo(e,t))e.put(r,He,!0);t.lights&&e.put(wo(e,t),He,!0),e.survey.horizon={land:t.land}}}function Ar(e,t,r){const o=Kt[Jt(r).plants],a=t.position;return e.plantView?.set(a.x,a.y,a.z,o),o}function me(e,t,r,o,a,{cast:n=!1,receive:u=!0,taper:c}={}){const f=r.onBeforeCompile,i=r.customProgramCacheKey(),s=e.plantView??=new Te(0,0,0,1),l=r.transparent||r.alphaTest>0,d=c??(l?"":`
    transformed.y=transformed.y*stemCover-.19*(1.-stemCover);
  `);return r.onBeforeCompile=v=>{f.call(r,v),v.uniforms.plantView={value:s},v.uniforms.plantRange={value:o},v.vertexShader=`
      uniform vec4 plantView;
      uniform float plantRange;
      varying float stemCover;
    `+v.vertexShader.replace("#include <project_vertex>",`
      vec3 foot=instanceMatrix[3].xyz;
      float stagger=fract(dot(foot.xz,vec2(.7397,.6154)));
      float end=plantView.w*plantRange*(.905+.085*stagger);
      float distanceToPlant=distance(foot,plantView.xyz);
      if(distanceToPlant>=end){
        gl_Position=vec4(0.,0.,2.,1.);
        return;
      }
      stemCover=1.-smoothstep(.59*end,end,distanceToPlant);
      ${d}
      #include <project_vertex>
    `),l&&(v.fragmentShader=`varying float stemCover;
`+v.fragmentShader.replace("#include <alphatest_fragment>",`
          diffuseColor.a*=stemCover;
          #include <alphatest_fragment>
        `))},r.customProgramCacheKey=()=>i+"-rooted"+d,r.userData.rooted=!0,new Xt(e,t,r,o,a,n,u)}function Dr(e){const[t,r,o]=zt(e.track),a=-t/r,n=-o/r,u=e.group.children.filter(b=>b.userData.rockShadow);if(!u.length)return;let c=1/0,f=1/0,i=-1/0,s=-1/0,l=1/0,d=-1/0;const v=[];for(const{geometry:b}of u){const y=b.attributes.position.array,x=new Float32Array(y.length);for(let _=0;_<y.length;_+=3){const z=y[_+1],k=y[_]+z*a,S=y[_+2]+z*n;x[_]=k,x[_+1]=S,x[_+2]=z,c=Math.min(c,k),f=Math.min(f,S),i=Math.max(i,k),s=Math.max(s,S),l=Math.min(l,z),d=Math.max(d,z)}v.push({light:x,index:b.index.array})}c=Math.floor(c)-3,f=Math.floor(f)-3;const p=Math.min(1.33,4096/Math.max(i-c+4,s-f+4)),h=Math.ceil((i-c+3)*p),m=Math.ceil((s-f+3)*p);l=Math.floor(l)-4;const g=255/(d-l),w=new Uint8Array(h*m);for(const{light:b,index:y}of v){for(let x=0;x<b.length;x+=3)b[x]=(b[x]-c)*p-.5,b[x+1]=(b[x+1]-f)*p-.5,b[x+2]=(b[x+2]-l)*g;for(let x=0;x<y.length;x+=3){const _=3*y[x],z=3*y[x+1],k=3*y[x+2],S=b[_],A=b[_+1],D=b[_+2],F=Math.ceil(Math.min(S,b[z],b[k])),T=Math.floor(Math.max(S,b[z],b[k])),L=Math.ceil(Math.min(A,b[z+1],b[k+1])),j=Math.floor(Math.max(A,b[z+1],b[k+1]));if(F>T||L>j)continue;const I=b[z]-S,U=b[z+1]-A,B=b[k]-S,$=b[k+1]-A,N=I*$-U*B;if(Math.abs(N)<1e-7)continue;const P=$/N,H=-B/N,q=-U/N,Q=I/N,K=b[z+2]-D,J=b[k+2]-D;for(let O=L;O<=j;O++){let te=(F-S)*P+(O-A)*H,Z=(F-S)*q+(O-A)*Q;for(let ee=F,E=O*h+ee;ee<=T;ee++,te+=P,Z+=q,E++){if(te<0||Z<0||te+Z>1)continue;const ne=Math.round(D+te*K+Z*J);ne>w[E]&&(w[E]=ne)}}}}const M=new ge(w,h,m,Xe);M.name="Hășmaș • solar elevation",M.magFilter=M.minFilter=Me,M.needsUpdate=!0;function C(b,y,x){const _=Math.floor((b+y*a-c)*p),z=Math.floor((x+y*n-f)*p);return _>=0&&_<h&&z>=0&&z<m&&w[z*h+_]>(y+2-l)*g}return e.scarp={map:M,shade:C,uniforms:{scarpDepth:{value:M},scarpFrame:{value:new Te(c,f,p/h,p/m)},scarpRay:{value:new Te(a,n,l,255/g)}}},e.scarp}function yo(e,t){t.scarp&&(Object.assign(e.uniforms,t.scarp.uniforms),e.fragmentShader=`
    uniform sampler2D scarpDepth;
    uniform vec4 scarpFrame,scarpRay;
  `+e.fragmentShader.replace("reflectedLight.indirectDiffuse*=1.-loss.r",`
      vec2 scarpUV=(inWood.xz+scarpRay.xy*inWood.y-scarpFrame.xy)*scarpFrame.zw;
      float blocker=scarpRay.z+texture2D(scarpDepth,scarpUV).r*scarpRay.w;
      float rockShade=smoothstep(.88,3.8,blocker-inWood.y);
      loss.g=max(loss.g,.97*rockShade);
      reflectedLight.indirectDiffuse*=1.-loss.r`))}const se=512;function pe(e,t,r,o,a,n,u){const c=n/Math.max(.01,Math.hypot(o-t,a-r)),f=(a-r)*c,i=(t-o)*c;e.fillStyle=u,e.beginPath(),e.moveTo(t-f,r-i),e.lineTo(t+f,r+i),e.lineTo(o,a),e.fill()}function Ce(e,t=1,r=1,o=1){return`rgb(${Math.round(e*t)},${Math.round(e*r)},${Math.round(e*o)})`}function zo(e,t){return Mt(120,176,r=>{pe(r,60,172,60,14,2.2,"#674f39");for(let o=0;o<2;o++){const a=o?1:-1,n=t?7:13;for(let u=0;u<n;u++){const c=(u+e()*.7)/n,f=(.46+.47*e())*Math.sqrt(1-c*c),i=170-c*141,s=60+a*f*(t?42:55),l=i-14-e()*(t?19:35),d=111+67*c+52*e();if(pe(r,60,i,s,l,t?1.26:1.75,Ce(d*.59,.87,.82,.59)),t){const v=e()*2.2-.91,p=(7+10*e())*(1.18-.37*c),h=p*(.23+.46*e());r.save(),r.translate(s,l),r.rotate(a*v),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(h*1.1,-.08*p,h,-1.03*p,0,-1.63*p),r.lineTo(0,0),r.fillStyle=Ce(d,.89,1,.65),r.fill(),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(-h*1.23,-.17*p,-h,-1.15*p,0,-1.63*p),r.fillStyle=Ce(d*(.65+.48*e()),.94,1,.57),r.fill(),r.restore()}else for(let v=0;v<14;v++){const p=v/14,h=ue(60,s,p),m=ue(i,l,p),g=v%2?-1:1,w=4+e()*8;pe(r,h,m,h+a*w*(.88+.67*g),m-w*(.82-.61*g),1.21+e()*.82,Ce(d*(.65+.59*e()),.85,.98,.89))}}}},!1).image}let Oe;function Fr(){if(!Oe){const t=X(3765),r=Array.from({length:14},(o,a)=>zo(t,a>=7));Oe=Mt(4*se,2*se,o=>{for(let a=0;a<8;a++){const n=a>3;o.save(),o.translate(a%4*se+se/2,Math.floor(a/4)*se),o.beginPath(),o.rect(-se/2+5,5,se-10,se-10),o.clip();const u=(t()-.5)*68,c=s=>u*(s*s-.35*s),f=s=>505-446*s;for(let s=0;s<12;s++){const l=s/12,d=l+1/12;pe(o,c(l),f(l),c(d+.076),f(d+.076),(n?5:7)*(1-l)+1.4,"#695545")}const i=n?13:18;for(let s=0;s<2;s++)for(let l=0;l<i;l++){if(s&&t()<.32)continue;const d=(l+.62*t())/i,v=l%2?1:-1,p=n?.74+.26*Math.sin(d*3.1):.53+.48*Math.cos(2.07*d-.57),h=v*(166-76*s)*(.39+.72*t())*p,m=c(d),g=f(d),w=m+h,M=g-(n?83:43)*(.52+.9*t())-25*d,C=(n?-.16:.18)*(M-g),b=z=>[ue(m,w,z),ue(g,M,z)+4*z*(1-z)*C],[y,x]=b(.5);pe(o,m,g,y,x,2.7,"#53452e"),pe(o,y,x,w,M,1.7,"#776548");const _=n?3:5;for(let z=0;z<=_;z++){const k=z%2?-1:1,S=(z+t()*.72)/_,[A,D]=b(S),F=(n?101:86)*(.55+.55*t())*(1.09-.39*S),T=F*(n?.72:.46+t()*.22),L=r[(n?7:0)+Math.floor(t()*7)],j=v*(Math.atan2(Math.abs(h),g-M)+k*(.22+.86*t()));o.save(),o.translate(A,D),o.rotate(j),o.drawImage(L,-T*.5,-F*.96,T,F),o.restore()}}o.restore()}},!1).image}const e=new Qt(Oe);return e.colorSpace=wt,e.anisotropy=1,e}const Lt=[[.47,.127,1,71],[.27,.158,1,82],[.6,.105,1,57],[.09,.195,1,70],[.38,.27,.87,18],[.34,.32,.86,18],[.23,.28,.87,16],[.054,.44,.77,11]];function Tr(e){const t=X(3601+e*7919),r=e<4,o=e===7,[a,n,u,c]=Lt[e],f={pos:[],uv:[],col:[],idx:[]},i={pos:[],uv:[],col:[],idx:[]},s=r?.0082:o?.0048:.0087,l=de,d=new l(0,1,0),v=(t()-.47)*(r?.03:.094);function p(x){return new l(v*x*x+Math.sin(9*x)*.0019*x,x,.007*x*Math.sin(6*x+.7))}function h(x,_,...z){for(let k=0;k<_;k++)x.push(...z)}function m(x,_,z,k,S,A,D,F=0,T=1){const{pos:L,uv:j,col:I,idx:U}=f,B=L.length/3,$=_.clone().sub(x).normalize(),N=new l().crossVectors($,Math.abs($.y)>.94?new l(0,0,1):d).normalize(),P=new l().crossVectors($,N).normalize();for(let H=0;H<=S;H++){const q=H/S,Q=re*q,K=N.clone().multiplyScalar(Math.cos(Q)).addScaledVector(P,Math.sin(Q)),J=1+Math.sin(4*Q)*.089;for(const[O,te,Z,ee]of[[x,z,F,A],[_,k,T,D]])L.push(...O.clone().addScaledVector(K,te*J).toArray()),j.push(q,Z),h(I,1,ee,ee,ee);if(H){const O=B+2*H;U.push(O-2,O,O-1),k&&U.push(O-1,O,O+1)}}}function g(x,_,z,k,S,A,D,F,T=2){const{pos:L,uv:j,col:I,idx:U}=i,B=L.length/3,$=Math.floor(t()*4),N=Math.cos(_),P=Math.sin(_),H=Math.sin(A),q=Math.cos(A),Q=z*(t()-.47)*.27;for(let K=0;K<=T;K++){const J=K/T,O=4*J*(1-J),te=Q*O,Z=F*(r?.46+.69*J:.69+.44*J),ee=S*.5*(T===1?1:K===0?.81:K===T?.85:1.17);for(const E of[-1,1]){const ne=E*ee;L.push(x.x+N*z*J-P*(ne*q+te),x.y+J*k+O*D+ne*H,x.z+P*z*J+N*(ne*q+te)),j.push(($+.5+E*.49)/4,(r?.5:0)+.005+J*.49);const le=Z*(1+E*H*.16);h(I,1,le,le,le)}if(K){const E=B+2*K;U.push(E-2,E-1,E,E-1,E+1,E)}}}let w=-.052,M=s*1.66,C=.24;const b=[.012,.045,.23,.55,.78,1];for(const x of b){const _=x*u,z=s*(1.005-x)**.81*(x<.04?1.45:1),k=.47+Math.min(x*9,.52)-.46*Math.min(1,Math.max(0,(_-a)/.24));m(p(w),p(_),M,z,8,C,k,w*7,_*7),M=z,w=_,C=k}if(r){for(let _=0;_<Math.floor(a*58);_++){const z=(.23+.94*t())*a,k=_*2.4+t()*.36,S=(.015+.057*t()**2)*(.54+z),A=p(z),D=A.clone().add(new l(Math.cos(k)*S,(t()-.68)*S,Math.sin(k)*S));if(m(A,D,9e-4+t()*.0013,0,3,.65,.82),S>.039){const F=A.clone().lerp(D,.57);m(F,F.clone().add(new l(Math.cos(k+.68)*.024,-.006,Math.sin(k+.68)*.024)),93e-5,0,3,.57,.84)}}const x=t()*re;for(let _=0;_<c;_++){const z=(_+t()*.81)/c,k=a+(1-a)*z,S=p(k),A=x+_*2.4+t()*.77,D=n*(.64+t()*.54)*(1-.91*z)**.71*(.8+.2*Math.sin(11*z+.2)),F=D*(-.56+.73*z+.49*(t()-.49)),T=D*(.49+t()*.49),L=(t()-.5)*1.5,j=(.75+.48*t())*(.72+.65*z),I=Math.cos(A),U=Math.sin(A),B=S.clone().add(new l(D*I*.66,F*.75-.09*D,U*D*.66));_%2===0&&z<.69&&m(S,B,D*.013,0,3,.33,.51),g(S,A,D,F,T,L,-D*.098,j);for(let $=-1;$<2;$+=2){const N=.16+t()*.43,P=S.clone().add(new l(N*D*I,N*F-D*.36*N*(1-N),N*D*U)),H=(.37+t()*.32)*D,q=H*(z*.56-.37-t()*.51);g(P,A+$*(.3+t()*.43),H,q,T*.72,$*(.61+t()*.86),0,j*(.63+t()*.49),1)}}}else for(let x=0;x<c;x++){const _=(x+t()*.63)/c,z=a+(u-a)*_,k=x*2.399+t()*.92,S=(.54+t()*.54)*Math.sqrt(1-.8*_**2),A=n*S,D=(.085+(o?.31:.18)*t())*(1-.46*_),F=p(z),T=F.clone().add(new l(.41*A*Math.cos(k),.48*D,.41*A*Math.sin(k))),L=F.clone().lerp(T,.38);L.y-=A*.088,L.x+=A*.042*Math.sin(k),m(F,L,s*(1-_*.51)*.61,s*.39,4,.54,.67),m(L,T,s*.39,s*.27,4,.67,.78);for(let j=-1;j<=1;j++){const I=k+j*(.58+t()*.81),U=(.37+.34*t())*A,B=T.clone().add(new l(U*Math.cos(I),D*(.41+.36*t()),U*Math.sin(I)));m(T,B,s*.27,s*.076,3,.58,.75);const $=(.76+.53*t())*(.63+.59*_)*(j===0?1.02:.96),N=(o?.228:.155)*(.73+.51*t());for(let P=-1;P<=1;P++){const H=I+P*(.75+t()*.76),q=B.clone().lerp(T,P===0?.67:.35),Q=N*(.39+t()*.66),K=N*(.27+t()*.92-.58*Math.abs(P));g(q,H,Q,K,N*(.77+.53*t()),(t()-.5)*2.77,.1*N,$*(.89+.31*t()))}(_>.36||o)&&g(B,I+Math.PI,.04,N*.88,N*.89,(t()-.5)*1.28,0,$,1)}}function y({pos:x,idx:_,col:z,uv:k}){return ke(x,_,z,k)}return{wood:y(f),crown:y(i),aspect:r?e===3?.56:.44:o?1.48:1.04}}const Mo=[[-1919.9,4558.6,-1931.9,4512.1,2625.3],[-1934.5,4576.4,-1938,4638.1,2627.5]],ko=.15;function So(e){if(!e.survey||e.survey.cover||e.survey.datum===void 0)return"";const t=r=>r.toFixed(2);return Mo.map(([r,o,a,n,u])=>{const c=Math.hypot(a-r,n-o),f=(a-r)/c,i=(n-o)/c;return`{
    vec2 into=inWood.xz-vec2(${t(r)},${t(o)});
    float along=dot(into,vec2(${f.toFixed(5)},${i.toFixed(5)})),across=abs(dot(into,vec2(${(-i).toFixed(5)},${f.toFixed(5)})));
    if(along>-1.&&along<${t(c+1)}&&across<9.&&inWood.y<${t(u-e.survey.datum)}){
      float deep=min(along,${t(c)}-along);
      float left=mix(1.,${ko},smoothstep(-1.,13.,deep));
      reflectedLight.indirectDiffuse*=left;reflectedLight.indirectSpecular*=left;
      reflectedLight.directDiffuse*=left;reflectedLight.directSpecular*=left;
    }}`}).join(`
`)}const Co=[.51,.57,.65,.79,1.18,.89],Ao=[.95,1.39,.53,.62,.45,1.25,.66,.46];function ht(e,t,r){const o=new DataView(e);let a=0;function n(){const c=o.getUint16(a,!0),f=o.getUint16(a+2,!0);a+=4;const i=new Float32Array(3*c),s=new Float32Array(2*c),l=new Float32Array(3*c);for(let p=0;p<c;p++,a+=12){const h=o.getUint16(a+10,!0)*1e-4;for(let m=0;m<3;m++)i[3*p+m]=o.getInt16(a+2*m,!0)/3e4,l[3*p+m]=h;s[2*p]=o.getInt16(a+6,!0)/4096,s[2*p+1]=o.getInt16(a+8,!0)/4096}const d=new Uint16Array(e,a,f);a+=2*f;const v=new ze;return v.setAttribute("position",new G(i,3)),v.setAttribute("color",new G(l,3)),v.setAttribute("uv",new G(s,2)),v.setIndex(new G(d,1)),v.computeVertexNormals(),v.computeBoundingSphere(),v}const u=t.map(c=>{const f=n(),i=n();let s=1;for(const l of i.index.array)s=Math.min(s,i.attributes.position.getY(l));return{aspect:c,foot:s,wood:f,crown:i,layered:!0,atlas:r}});if(a!==e.byteLength)throw Error("Malformed woodland geometry");return u}function Do(e,t){const r=ht(e,Co,0);return t&&r.push(...ht(t,Ao,1)),r}const Fo=e=>e<4||e===5||e===8||e===9||e===10||e===13||e===15;let qe;async function Lr(){return qe||(qe=await Promise.all(["/topography/crowns.bin","/topography/stand.bin"].map(e=>kt(e,"Missing woodland geometry")))),Do(...qe)}const To=[[.31,.164],[.28,.19],[.31,.196],[.065,.219],[.32,.306],[.17,.264],[.26,.31],[.05,.462],[.16,.155],[.054,.185],[.37,.136],[.19,.364],[.31,.212],[.49,.084]];function Nr(e,t){const r=zt(e.track),o=-r[0]/r[1],a=-r[2]/r[1],n=[];let u=1/0,c=1/0,f=-1/0,i=-1/0;function s(b,y){u=Math.min(u,b),c=Math.min(c,y),f=Math.max(f,b),i=Math.max(i,y)}for(const b of t.values())for(const y of b)n.push(y),s(y.x,y.z);const l=e.buildings||[];for(const b of l)s(b.x,b.z);if(!n.length&&!l.length)return;const d=64;u=Math.floor(u)-d,c=Math.floor(c)-d;const v=Math.min(e.track.layby?3:1.75,4096/Math.max(f-u+d,i-c+d)),p=Math.ceil((f-u+d)*v),h=Math.ceil((i-c+d)*v),m=new Uint8Array(p*h*2);function g(b,y,x,_,z,k,S,A){if(x<=0)return;const D=v*_,F=v*z,T=x*v,L=(b-u)*v-.5+D*.5,j=(y-c)*v-.5+F*.5,I=Math.abs(D)*.5+T,U=Math.abs(F)*.5+T,B=Math.max(0,Math.ceil(L-I)),$=Math.min(p-1,Math.floor(L+I)),N=Math.max(0,Math.ceil(j-U)),P=Math.min(h-1,Math.floor(j+U)),H=D*D+F*F,q=1/(T*T),Q=H?(q-1/(T+.5*Math.sqrt(H))**2)/H:0,K=q-Q*D*D,J=q-Q*F*F,O=-2*Q*D*F,te=1/(1-A);for(let Z=N;Z<=P;Z++){const ee=Z-j,E=ee*O,ne=ee*ee*J;let le=2*(Z*p+B)+S;for(let Ue=B;Ue<=$;Ue++,le+=2){const it=Ue-L,lt=ne+it*(E+it*K);if(lt>=1)continue;const je=Math.min(1,(1-lt)*te);m[le]+=Math.round((255-m[le])*k*je*je*(3-2*je))}}}for(const b of n){const{x:y,z:x,h:_,width:z,kind:k}=b,[S,A]=k===15?[.025,.62]:e.trees?.[k]?To[k]:Lt[k===14?7:k],D=z*A,F=_<4,T=Fo(k);g(y,x,1.66*D+.39,0,0,F?.48:T?.38:.47,0,0),F||g(y,x,1.08+D*.42,0,0,.61,0,0);const L=_*(T?.88:.81),j=e.ground(y+o*L,x+a*L)-b.y,I=L/Math.min(1.95,Math.max(.69,1+j/L)),U=o*I,B=a*I,$=S*(T?.88:.85);F||g(y,x,.44,U*$,B*$,.44,1,.62);const N=y+$*U,P=x+$*B;g(N,P,D*(T?.99:1.16)+.29,U*(.87-$),B*(.87-$),T?.79:.86,1,.23),T&&g(y+.64*U,x+.64*B,.54*D+.19,.37*U,.37*B,.59,1,.14)}for(const b of e.rockFeet||[]){const y=Math.min(1,b.top/42);g(b.x,b.z,6+12*y,0,0,.135+.13*y,0,.07)}for(const{x:b,z:y,r:x}of l)g(b,y,x+2.7,0,0,.81,0,.17),g(b,y,x*.84,o*x,a*x,.95,1,.54);const w=new Te(u,c,v/p,v/h),M=new ge(m,p,h,Qe);M.magFilter=Me,M.minFilter=Ze,M.generateMipmaps=!0,M.needsUpdate=!0,M.name="Canopy • indirect and direct light loss";function C(b,y,x=0){const _=Math.floor((b-u)*v),z=Math.floor((y-c)*v);return _<0||z<0||_>=p||z>=h?0:m[2*(_+p*z)+x]/255}for(const b of n){const y=C(b.x,b.z),x=C(b.x,b.z,1);e.scarp?.shade(b.x,b.y+b.h*.68,b.z)&&b.pigment.multiplyScalar(.72),b.trunk.multiplyScalar(1.16-.46*y),b.pigment.multiplyScalar(b.h<4?1.19-.39*y-.26*x:1.11-.12*y)}return{map:M,frame:w,sample:C}}function Ne(e,t,r=1){t.canopy&&(Zt(e,t),e.uniforms.canopyCover={value:t.canopy.map},e.uniforms.canopyFrame={value:t.canopy.frame},e.fragmentShader=`
    uniform sampler2D canopyCover;
    uniform vec4 canopyFrame;
  `+e.fragmentShader.replace("#include <lights_fragment_end>",`
    #include <lights_fragment_end>
    vec3 inWood=cameraPosition-vViewPosition*mat3(viewMatrix);
    vec2 forestUV=(inWood.xz-canopyFrame.xy)*canopyFrame.zw;
    vec2 loss=texture2D(canopyCover,forestUV).rg*${r.toFixed(3)};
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
    ${So(t)}
  `),yo(e,t))}function at(e){if(e.cloudField)return e.cloudField;const t=X(9145),r=new Uint8Array(256*256);for(let a=0;a<r.length;a++)r[a]=Math.floor(t()*256);const o=new ge(r,256,256,Xe);return o.wrapS=o.wrapT=St,o.magFilter=Me,o.minFilter=Ze,o.generateMipmaps=!0,o.needsUpdate=!0,e.cloudField=o}const Lo=`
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
`,No=`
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
`,$o=`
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
`,Uo=`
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
`;function nt(e){if(!e.cover){const t=e.cover=new ge(e.survey.land,640,640,Qe);t.generateMipmaps=!0,t.minFilter=Ze,t.magFilter=Me,t.needsUpdate=!0}return e.cover}function $r(e){const t=e.texture("/topography/balea-cirques.webp",!0);return t.flipY=!1,{cirques:{value:t},crevices:{value:e.texture("/ground/marble_cliff_02_diff.webp")},crevicesN:{value:e.texture("/ground/marble_cliff_02_nor_gl.webp",!0)},terraces:{value:e.texture("/ground/aerial_rocks_02_diff.webp")},heath:{value:e.texture("/ground/aerial_rocks_04_diff.webp")},heathN:{value:e.texture("/ground/aerial_rocks_04_nor_gl.webp",!0)},veins:{value:e.texture("/ground/rock_face_diff.webp")}}}function Ur(e,t,r){Object.assign(e.uniforms,r,{cover:{value:nt(t)},field:{value:at(t)},atmosphericLight:{value:t.scene.fog.color}}),e.fragmentShader=Lo+e.fragmentShader.replace("#include <map_fragment>",No).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",$o).replace("#include <opaque_fragment>",Uo).replace("#include <fog_fragment>","")}const jr={a:{from:48,names:["monte","paramo","hojarasca","roca","roca_clara","asfalto_choachi","asfalto_liso","asfalto_gris","destapado","destapado_pasto","grava","roca_via","cemento_huella","cemento_piedra","losa_calera","cantera"],page:"/circunvalar/cerros/a3.webp"},b:{from:128,names:["strada_galv","strada_metal","pal_ext","reductor","corteza_clara","tela_verde","concreto_lanzado","anden_calera","arenisca","laja_gris","laja_verde","laja_morada","tabla_roja","pintura_vieja","piedra_rosa","letreros"],page:"/circunvalar/cerros/b2.webp"},c:{from:32,names:["hojarasca_via","charco","malla_verde","firmas"],page:"/circunvalar/cerros/c1.webp"}},jo={"-10_-7":"/circunvalar/cerros/z--10_-7.bin","-10_-8":"/circunvalar/cerros/z--10_-8.bin","-11_-7":"/circunvalar/cerros/z--11_-7.bin","-11_-8":"/circunvalar/cerros/z--11_-8.bin","-12_-7":"/circunvalar/cerros/z--12_-7.bin","-12_-8":"/circunvalar/cerros/z--12_-8.bin","-13_-8":"/circunvalar/cerros/z--13_-8.bin","-13_-9":"/circunvalar/cerros/z--13_-9.bin","-14_-11":"/circunvalar/cerros/z--14_-11.bin","-14_-7":"/circunvalar/cerros/z--14_-7.bin","-14_-8":"/circunvalar/cerros/z--14_-8.bin","-14_-9":"/circunvalar/cerros/z--14_-9.bin","-15_-10":"/circunvalar/cerros/z--15_-10.bin","-15_-11":"/circunvalar/cerros/z--15_-11.bin","-15_-12":"/circunvalar/cerros/z--15_-12.bin","-15_-8":"/circunvalar/cerros/z--15_-8.bin","-15_-9":"/circunvalar/cerros/z--15_-9.bin","-1_-1":"/circunvalar/cerros/z--1_-1.bin","-1_-2":"/circunvalar/cerros/z--1_-2.bin","-1_-3":"/circunvalar/cerros/z--1_-3.bin","-1_-4":"/circunvalar/cerros/z--1_-4.bin","-1_-5":"/circunvalar/cerros/z--1_-5.bin","-1_0":"/circunvalar/cerros/z--1_0.bin","-1_1":"/circunvalar/cerros/z--1_1.bin","-1_2":"/circunvalar/cerros/z--1_2.bin","-2_-2":"/circunvalar/cerros/z--2_-2.bin","-2_-3":"/circunvalar/cerros/z--2_-3.bin","-2_-4":"/circunvalar/cerros/z--2_-4.bin","-2_-5":"/circunvalar/cerros/z--2_-5.bin","-2_1":"/circunvalar/cerros/z--2_1.bin","-2_2":"/circunvalar/cerros/z--2_2.bin","-2_3":"/circunvalar/cerros/z--2_3.bin","-2_4":"/circunvalar/cerros/z--2_4.bin","-2_5":"/circunvalar/cerros/z--2_5.bin","-3_-2":"/circunvalar/cerros/z--3_-2.bin","-3_-4":"/circunvalar/cerros/z--3_-4.bin","-3_-5":"/circunvalar/cerros/z--3_-5.bin","-3_4":"/circunvalar/cerros/z--3_4.bin","-3_5":"/circunvalar/cerros/z--3_5.bin","-4_-1":"/circunvalar/cerros/z--4_-1.bin","-4_-2":"/circunvalar/cerros/z--4_-2.bin","-4_-3":"/circunvalar/cerros/z--4_-3.bin","-4_-4":"/circunvalar/cerros/z--4_-4.bin","-4_-5":"/circunvalar/cerros/z--4_-5.bin","-4_-6":"/circunvalar/cerros/z--4_-6.bin","-4_5":"/circunvalar/cerros/z--4_5.bin","-5_-1":"/circunvalar/cerros/z--5_-1.bin","-5_-2":"/circunvalar/cerros/z--5_-2.bin","-5_-3":"/circunvalar/cerros/z--5_-3.bin","-5_-5":"/circunvalar/cerros/z--5_-5.bin","-5_-6":"/circunvalar/cerros/z--5_-6.bin","-5_-7":"/circunvalar/cerros/z--5_-7.bin","-5_0":"/circunvalar/cerros/z--5_0.bin","-5_4":"/circunvalar/cerros/z--5_4.bin","-5_5":"/circunvalar/cerros/z--5_5.bin","-6_-1":"/circunvalar/cerros/z--6_-1.bin","-6_-2":"/circunvalar/cerros/z--6_-2.bin","-6_-6":"/circunvalar/cerros/z--6_-6.bin","-6_-7":"/circunvalar/cerros/z--6_-7.bin","-6_0":"/circunvalar/cerros/z--6_0.bin","-6_1":"/circunvalar/cerros/z--6_1.bin","-6_2":"/circunvalar/cerros/z--6_2.bin","-6_3":"/circunvalar/cerros/z--6_3.bin","-6_4":"/circunvalar/cerros/z--6_4.bin","-7_-1":"/circunvalar/cerros/z--7_-1.bin","-7_-2":"/circunvalar/cerros/z--7_-2.bin","-7_-3":"/circunvalar/cerros/z--7_-3.bin","-7_-4":"/circunvalar/cerros/z--7_-4.bin","-7_-5":"/circunvalar/cerros/z--7_-5.bin","-7_-6":"/circunvalar/cerros/z--7_-6.bin","-7_-7":"/circunvalar/cerros/z--7_-7.bin","-7_-8":"/circunvalar/cerros/z--7_-8.bin","-7_0":"/circunvalar/cerros/z--7_0.bin","-7_3":"/circunvalar/cerros/z--7_3.bin","-7_4":"/circunvalar/cerros/z--7_4.bin","-8_-1":"/circunvalar/cerros/z--8_-1.bin","-8_-2":"/circunvalar/cerros/z--8_-2.bin","-8_-3":"/circunvalar/cerros/z--8_-3.bin","-8_-4":"/circunvalar/cerros/z--8_-4.bin","-8_-5":"/circunvalar/cerros/z--8_-5.bin","-8_-6":"/circunvalar/cerros/z--8_-6.bin","-8_-7":"/circunvalar/cerros/z--8_-7.bin","-8_-8":"/circunvalar/cerros/z--8_-8.bin","-8_0":"/circunvalar/cerros/z--8_0.bin","-9_-7":"/circunvalar/cerros/z--9_-7.bin","-9_-8":"/circunvalar/cerros/z--9_-8.bin","0_-1":"/circunvalar/cerros/z-0_-1.bin","0_-2":"/circunvalar/cerros/z-0_-2.bin","0_-3":"/circunvalar/cerros/z-0_-3.bin","0_-4":"/circunvalar/cerros/z-0_-4.bin","0_-5":"/circunvalar/cerros/z-0_-5.bin","0_0":"/circunvalar/cerros/z-0_0.bin"},Vo={"l-0_0":["/circunvalar/cerros/l-0_0.webp",1457.4,-8699.6,-4240,-4240],"l-0_1":["/circunvalar/cerros/l-0_1.webp",1457.4,-4799.6,-4240,-4240],"l-0_2":["/circunvalar/cerros/l-0_2.webp",1457.4,-899.6,-4240,-4240],"l-0_3":["/circunvalar/cerros/l-0_3.webp",1457.4,3000.4,-4240,-4240],"l-0_4":["/circunvalar/cerros/l-0_4.webp",1457.4,6900.4,-4240,-4240],"l-0_5":["/circunvalar/cerros/l-0_5.webp",1457.4,10800.4,-4240,-4240],"l-1_0":["/circunvalar/cerros/l-1_0.webp",-2442.6,-8699.6,-4240,-4240],"l-1_1":["/circunvalar/cerros/l-1_1.webp",-2442.6,-4799.6,-4240,-4240],"l-1_2":["/circunvalar/cerros/l-1_2.webp",-2442.6,-899.6,-4240,-4240],"l-1_3":["/circunvalar/cerros/l-1_3.webp",-2442.6,3000.4,-4240,-4240],"l-1_4":["/circunvalar/cerros/l-1_4.webp",-2442.6,6900.4,-4240,-4240],"l-1_5":["/circunvalar/cerros/l-1_5.webp",-2442.6,10800.4,-4240,-4240],"l-2_0":["/circunvalar/cerros/l-2_0.webp",-6342.6,-8699.6,-4240,-4240],"l-2_1":["/circunvalar/cerros/l-2_1.webp",-6342.6,-4799.6,-4240,-4240],"l-2_2":["/circunvalar/cerros/l-2_2.webp",-6342.6,-899.6,-4240,-4240],"l-2_3":["/circunvalar/cerros/l-2_3.webp",-6342.6,3000.4,-4240,-4240],"l-2_4":["/circunvalar/cerros/l-2_4.webp",-6342.6,6900.4,-4240,-4240],"l-2_5":["/circunvalar/cerros/l-2_5.webp",-6342.6,10800.4,-4240,-4240],"l-3_0":["/circunvalar/cerros/l-3_0.webp",-10242.6,-8699.6,-4240,-4240],"l-3_1":["/circunvalar/cerros/l-3_1.webp",-10242.6,-4799.6,-4240,-4240],"l-3_2":["/circunvalar/cerros/l-3_2.webp",-10242.6,-899.6,-4240,-4240],"l-3_3":["/circunvalar/cerros/l-3_3.webp",-10242.6,3000.4,-4240,-4240],"l-3_4":["/circunvalar/cerros/l-3_4.webp",-10242.6,6900.4,-4240,-4240],"l-3_5":["/circunvalar/cerros/l-3_5.webp",-10242.6,10800.4,-4240,-4240],"l-4_0":["/circunvalar/cerros/l-4_0.webp",-14142.6,-8699.6,-4240,-4240],"l-4_1":["/circunvalar/cerros/l-4_1.webp",-14142.6,-4799.6,-4240,-4240],"l-4_2":["/circunvalar/cerros/l-4_2.webp",-14142.6,-899.6,-4240,-4240],"l-4_3":["/circunvalar/cerros/l-4_3.webp",-14142.6,3000.4,-4240,-4240],"l-4_4":["/circunvalar/cerros/l-4_4.webp",-14142.6,6900.4,-4240,-4240],"l-4_5":["/circunvalar/cerros/l-4_5.webp",-14142.6,10800.4,-4240,-4240],"o-0_8":["/circunvalar/cerros/o-0_8.webp",1303.4,-3753.6,-1032,-1032],"o-0_9":["/circunvalar/cerros/o-0_9.webp",1303.4,-2753.6,-1032,-1032],"o-10_5":["/circunvalar/cerros/o-10_5.webp",-8696.6,-6753.6,-1032,-1032],"o-10_6":["/circunvalar/cerros/o-10_6.webp",-8696.6,-5753.6,-1032,-1032],"o-11_5":["/circunvalar/cerros/o-11_5.webp",-9696.6,-6753.6,-1032,-1032],"o-11_6":["/circunvalar/cerros/o-11_6.webp",-9696.6,-5753.6,-1032,-1032],"o-12_4":["/circunvalar/cerros/o-12_4.webp",-10696.6,-7753.6,-1032,-1032],"o-12_5":["/circunvalar/cerros/o-12_5.webp",-10696.6,-6753.6,-1032,-1032],"o-12_6":["/circunvalar/cerros/o-12_6.webp",-10696.6,-5753.6,-1032,-1032],"o-13_4":["/circunvalar/cerros/o-13_4.webp",-11696.6,-7753.6,-1032,-1032],"o-13_5":["/circunvalar/cerros/o-13_5.webp",-11696.6,-6753.6,-1032,-1032],"o-13_6":["/circunvalar/cerros/o-13_6.webp",-11696.6,-5753.6,-1032,-1032],"o-14_4":["/circunvalar/cerros/o-14_4.webp",-12696.6,-7753.6,-1032,-1032],"o-14_5":["/circunvalar/cerros/o-14_5.webp",-12696.6,-6753.6,-1032,-1032],"o-15_1":["/circunvalar/cerros/o-15_1.webp",-13696.6,-10753.6,-1032,-1032],"o-15_2":["/circunvalar/cerros/o-15_2.webp",-13696.6,-9753.6,-1032,-1032],"o-15_3":["/circunvalar/cerros/o-15_3.webp",-13696.6,-8753.6,-1032,-1032],"o-15_4":["/circunvalar/cerros/o-15_4.webp",-13696.6,-7753.6,-1032,-1032],"o-15_5":["/circunvalar/cerros/o-15_5.webp",-13696.6,-6753.6,-1032,-1032],"o-16_1":["/circunvalar/cerros/o-16_1.webp",-14696.6,-10753.6,-1032,-1032],"o-16_2":["/circunvalar/cerros/o-16_2.webp",-14696.6,-9753.6,-1032,-1032],"o-16_3":["/circunvalar/cerros/o-16_3.webp",-14696.6,-8753.6,-1032,-1032],"o-16_4":["/circunvalar/cerros/o-16_4.webp",-14696.6,-7753.6,-1032,-1032],"o-1_8":["/circunvalar/cerros/o-1_8.webp",303.4,-3753.6,-1032,-1032],"o-1_9":["/circunvalar/cerros/o-1_9.webp",303.4,-2753.6,-1032,-1032],"o-2_10":["/circunvalar/cerros/o-2_10.webp",-696.6,-1753.6,-1032,-1032],"o-2_11":["/circunvalar/cerros/o-2_11.webp",-696.6,-753.6,-1032,-1032],"o-2_8":["/circunvalar/cerros/o-2_8.webp",-696.6,-3753.6,-1032,-1032],"o-2_9":["/circunvalar/cerros/o-2_9.webp",-696.6,-2753.6,-1032,-1032],"o-3_10":["/circunvalar/cerros/o-3_10.webp",-1696.6,-1753.6,-1032,-1032],"o-3_11":["/circunvalar/cerros/o-3_11.webp",-1696.6,-753.6,-1032,-1032],"o-3_17":["/circunvalar/cerros/o-3_17.webp",-1696.6,5246.4,-1032,-1032],"o-3_18":["/circunvalar/cerros/o-3_18.webp",-1696.6,6246.4,-1032,-1032],"o-3_7":["/circunvalar/cerros/o-3_7.webp",-1696.6,-4753.6,-1032,-1032],"o-3_8":["/circunvalar/cerros/o-3_8.webp",-1696.6,-3753.6,-1032,-1032],"o-3_9":["/circunvalar/cerros/o-3_9.webp",-1696.6,-2753.6,-1032,-1032],"o-4_10":["/circunvalar/cerros/o-4_10.webp",-2696.6,-1753.6,-1032,-1032],"o-4_11":["/circunvalar/cerros/o-4_11.webp",-2696.6,-753.6,-1032,-1032],"o-4_17":["/circunvalar/cerros/o-4_17.webp",-2696.6,5246.4,-1032,-1032],"o-4_18":["/circunvalar/cerros/o-4_18.webp",-2696.6,6246.4,-1032,-1032],"o-4_8":["/circunvalar/cerros/o-4_8.webp",-2696.6,-3753.6,-1032,-1032],"o-4_9":["/circunvalar/cerros/o-4_9.webp",-2696.6,-2753.6,-1032,-1032],"o-5_10":["/circunvalar/cerros/o-5_10.webp",-3696.6,-1753.6,-1032,-1032],"o-5_11":["/circunvalar/cerros/o-5_11.webp",-3696.6,-753.6,-1032,-1032],"o-5_12":["/circunvalar/cerros/o-5_12.webp",-3696.6,246.4,-1032,-1032],"o-5_17":["/circunvalar/cerros/o-5_17.webp",-3696.6,5246.4,-1032,-1032],"o-5_18":["/circunvalar/cerros/o-5_18.webp",-3696.6,6246.4,-1032,-1032],"o-5_6":["/circunvalar/cerros/o-5_6.webp",-3696.6,-5753.6,-1032,-1032],"o-5_7":["/circunvalar/cerros/o-5_7.webp",-3696.6,-4753.6,-1032,-1032],"o-5_8":["/circunvalar/cerros/o-5_8.webp",-3696.6,-3753.6,-1032,-1032],"o-5_9":["/circunvalar/cerros/o-5_9.webp",-3696.6,-2753.6,-1032,-1032],"o-6_11":["/circunvalar/cerros/o-6_11.webp",-4696.6,-753.6,-1032,-1032],"o-6_12":["/circunvalar/cerros/o-6_12.webp",-4696.6,246.4,-1032,-1032],"o-6_13":["/circunvalar/cerros/o-6_13.webp",-4696.6,1246.4,-1032,-1032],"o-6_14":["/circunvalar/cerros/o-6_14.webp",-4696.6,2246.4,-1032,-1032],"o-6_15":["/circunvalar/cerros/o-6_15.webp",-4696.6,3246.4,-1032,-1032],"o-6_16":["/circunvalar/cerros/o-6_16.webp",-4696.6,4246.4,-1032,-1032],"o-6_17":["/circunvalar/cerros/o-6_17.webp",-4696.6,5246.4,-1032,-1032],"o-6_18":["/circunvalar/cerros/o-6_18.webp",-4696.6,6246.4,-1032,-1032],"o-6_5":["/circunvalar/cerros/o-6_5.webp",-4696.6,-6753.6,-1032,-1032],"o-6_6":["/circunvalar/cerros/o-6_6.webp",-4696.6,-5753.6,-1032,-1032],"o-6_7":["/circunvalar/cerros/o-6_7.webp",-4696.6,-4753.6,-1032,-1032],"o-7_11":["/circunvalar/cerros/o-7_11.webp",-5696.6,-753.6,-1032,-1032],"o-7_12":["/circunvalar/cerros/o-7_12.webp",-5696.6,246.4,-1032,-1032],"o-7_13":["/circunvalar/cerros/o-7_13.webp",-5696.6,1246.4,-1032,-1032],"o-7_14":["/circunvalar/cerros/o-7_14.webp",-5696.6,2246.4,-1032,-1032],"o-7_15":["/circunvalar/cerros/o-7_15.webp",-5696.6,3246.4,-1032,-1032],"o-7_16":["/circunvalar/cerros/o-7_16.webp",-5696.6,4246.4,-1032,-1032],"o-7_17":["/circunvalar/cerros/o-7_17.webp",-5696.6,5246.4,-1032,-1032],"o-7_5":["/circunvalar/cerros/o-7_5.webp",-5696.6,-6753.6,-1032,-1032],"o-7_6":["/circunvalar/cerros/o-7_6.webp",-5696.6,-5753.6,-1032,-1032],"o-7_7":["/circunvalar/cerros/o-7_7.webp",-5696.6,-4753.6,-1032,-1032],"o-8_10":["/circunvalar/cerros/o-8_10.webp",-6696.6,-1753.6,-1032,-1032],"o-8_11":["/circunvalar/cerros/o-8_11.webp",-6696.6,-753.6,-1032,-1032],"o-8_12":["/circunvalar/cerros/o-8_12.webp",-6696.6,246.4,-1032,-1032],"o-8_5":["/circunvalar/cerros/o-8_5.webp",-6696.6,-6753.6,-1032,-1032],"o-8_7":["/circunvalar/cerros/o-8_7.webp",-6696.6,-4753.6,-1032,-1032],"o-8_8":["/circunvalar/cerros/o-8_8.webp",-6696.6,-3753.6,-1032,-1032],"o-8_9":["/circunvalar/cerros/o-8_9.webp",-6696.6,-2753.6,-1032,-1032],"o-9_11":["/circunvalar/cerros/o-9_11.webp",-7696.6,-753.6,-1032,-1032],"o-9_12":["/circunvalar/cerros/o-9_12.webp",-7696.6,246.4,-1032,-1032],"o-9_5":["/circunvalar/cerros/o-9_5.webp",-7696.6,-6753.6,-1032,-1032],"o-9_6":["/circunvalar/cerros/o-9_6.webp",-7696.6,-5753.6,-1032,-1032],"o-9_9":["/circunvalar/cerros/o-9_9.webp",-7696.6,-2753.6,-1032,-1032],lejos:["/circunvalar/cerros/lejos.webp",1457.4,10800.4,-19840,-23740]},Io={x:-16576,z:-12800,step:32,nx:544,nz:640},Bo=`
  float leafLight=dot(outgoingLight,vec3(.2126,.7152,.0722));
  float leafGreen=smoothstep(.02,.3,(outgoingLight.g-outgoingLight.b)/max(.0001,outgoingLight.g))
    *smoothstep(1.22,.98,outgoingLight.r/max(.0001,outgoingLight.g));
  vec3 leafTone=leafLight*mix(LEAF_TONE,smoothstep(.02,.16,leafLight));
  leafTone*=1.+LEAF_LIFT*exp(-leafLight*42.);
  outgoingLight=mix(outgoingLight*(1.+LEAF_LIFT*exp(-leafLight*42.)*leafGreen),leafTone,leafGreen*LEAF_SHARE);
`;function Ho(e,t,r,o){if(!t.andes||!t.survey)return;const a=!t.survey.cover&&!r;r??=a?".72":".7",o??=a?".5":".4",e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",Bo.replace("LEAF_TONE",a?"vec3(.96,1.03,.66),vec3(.99,1.02,.69)":"vec3(.93,1.045,.6),vec3(.96,1.03,.66)").replace("LEAF_SHARE",r).replaceAll("LEAF_LIFT",o)+"#include <opaque_fragment>")}const Po=1.12;function mt(e){const t=e.clone(),r=t.attributes.position;for(let o=0;o<r.count;o++){const a=r.getX(o),n=r.getY(o),u=r.getZ(o),c=Math.atan2(u,a),f=Math.min(1,Math.max(0,n)/Po),i=1+.13*Math.sin(2*c+.7)+.09*Math.sin(5*c+2),s=Math.sqrt(Math.max(.02,1-f**2.3))*i;r.setXYZ(o,a*s,n*(1-.16*Math.min(1,Math.hypot(a,u)*1.6)*f),u*s)}return r.needsUpdate=!0,t.computeBoundingSphere(),t}const Vr=e=>({...e,wood:mt(e.wood),crown:mt(e.crown)});function Ir(e,t,r){if(e.stand)return e.stand(t,r);const o=Math.floor(t/10+320),a=Math.floor((r+864)/10+320);if(o<0||o>=640||a<0||a>=640)return R(t*.002,r*.003);const n=2*(o+a*640),u=e.land[n]/255,c=e.land[n+1]/255;return ae(.67,.84,u)*(1-ae(.34,.47,c))}const Nt=`
  uniform sampler2D heathNoise,localLand;
  float pastureNoise(vec2 p){
    vec2 k=floor(p),f=fract(p);
    return texture2D(heathNoise,(k+.5+f*f*(3.-2.*f))/256.).r;
  }
  float meadowLum(vec3 c){return dot(c,vec3(.25,.62,.13));}
`,Oo=Nt+`
  uniform sampler2D pastureDetail,cutHay,hayN,laneBase,laneDetail;
  varying vec4 vYard;
`,$t=`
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
`,qo=$t+`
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
`,Ro=`
  // Soft shafts of sunlight cross the far woods above the hollow.
  float cloud=pastureNoise((hill.xz+rainClock*vec2(.94,.65))*.0021);
  float shadow=smoothstep(.13,.74,.72*cloud+.39*basin);
  outgoingLight*=mix(.62,1.08,shadow);
  #include <opaque_fragment>
`;function Br(e,t){e.map=t.texture("/ground/leafy_grass_diff.webp"),e.normalMap=t.texture("/ground/leafy_grass_nor_gl.webp",!0),e.normalScale.set(.66,.66);const r={pastureDetail:{value:t.texture("/ground/grass_ground_diff.webp")},cutHay:{value:t.texture("/ground/withered_grass_diff.webp")},hayN:{value:t.texture("/ground/withered_grass_nor_gl.webp",!0)},laneBase:{value:t.texture("/ground/grass_path_3_diff.webp")},laneDetail:{value:t.texture("/ground/grass_path_3_nor_gl.webp",!0)},heathNoise:{value:at(t)},localLand:{value:nt(t)}};e.onBeforeCompile=o=>{be(o,t),Ne(o,t),Object.assign(o.uniforms,r),o.vertexShader=`attribute vec4 yard; varying vec4 vYard;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vYard=yard;`),o.fragmentShader=Oo+o.fragmentShader.replace("#include <map_fragment>",qo).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 bladeNormal=mix(texture2D(normalMap,local).xyz,texture2D(hayN,hayUV).xyz,harvest)*2.-1.;
        bladeNormal=mix(bladeNormal,texture2D(laneDetail,lane).xyz*2.-1.,erosion);
        bladeNormal.xy*=normalScale;
        normal=normalize(tbn*bladeNormal);
      `).replace("#include <opaque_fragment>",Ro)},e.customProgramCacheKey=()=>"gilau-fields"}function ie(e=!1){const t=[],r=[],o=[],a=[];for(let n=0;n<(e?1:2);n++)for(let u=0;u<3;u+=e?2:1){const c=u-1,f=(1-c*c)*.19,i=n?f:c,s=n?c:f,l=t.length/3;t.push(i,0,s,i+c*.046,1,s-.066),r.push(.5+.496*c,.003,.5+.496*c,.997),o.push(.39,.42,.45,1.08,1.06,1.04),u&&a.push(l-2,l-1,l,l,l-1,l+1)}return ke(t,a,o,r)}function $e(e,t=!1){const r=e.texture("/ground/verge.webp");r.anisotropy=4;const o=new ve({map:r,vertexColors:!0,side:ce,alphaTest:.16,alphaToCoverage:!0});return o.onBeforeCompile=a=>{be(a,e,1.16),Ne(a,e,.87),Object.assign(a.uniforms,{vergeTime:e.lampUniforms.rainClock,breeze:{value:e.climate.wind},leafChance:{value:t?.032:e.andes&&!e.track.hills?.03:e.forest?.35:e.alpine?.064:.18}}),a.vertexShader=`
      uniform float vergeTime,breeze,leafChance;
      varying vec3 bankNormal;
      varying float leafy;
    `+a.vertexShader.replace("#include <uv_vertex>",`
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
    `),a.fragmentShader=`varying vec3 bankNormal; varying float leafy;
`+a.fragmentShader.replace("#include <map_fragment>",`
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
      `),t&&!e.steppe&&e.survey&&(a.uniforms.heathNoise={value:at(e)},a.uniforms.localLand={value:nt(e)},a.fragmentShader=Nt+a.fragmentShader.replace("#include <color_fragment>",`
          ${$t}
          float silk=clamp(.61+1.56*meadowLum(diffuseColor.rgb),.65,1.81);
          diffuseColor.rgb=grass*silk*mix(vec3(1.),vColor.rgb,.64);
        `)),Ho(a,e,".5","1.5")},o.customProgramCacheKey=()=>(t?e.steppe?"stubble":"standing-hay":"roadside-meadow")+!!e.andes,o}function Hr(e){const{track:t}=e,r=X(165193),o=me(e,ie(),$e(e,!0),185,56),a=Y(15003069),n=Y(16773078),u=Y(12304287),c=t.width*.5;for(let f=-86;f<t.length+106;f+=1.34){const i=t.sample(f);for(const s of[-1,1])for(let l=0;l<57;l++){const d=(l+r())/57,v=c+4.87+d*(63+61*d),p=et(i,v*s,0,(r()-.5)*(3.57+6*d)),{x:h,z:m}=p,g=R(.051*h+.019*m,.022*m+.009*h),w=R(h*.202,m*.235),M=R(h*.037-57.2,.027*m),C=ae(.19,.62,g*.69+w*.31);if(r()>.17+.78*C-.12*d||d>.39&&Math.abs(i.curvature)>.012&&s*i.curvature>0||e.hamlet.clear(h,m,1.1)||e.nearest(h,m).d<c+4.44)continue;const b=e.ground(h,m),y=(.28+.37*C+.17*w+.23*r())*(.73+.43*d),x=(.66+.76*r()+.76*d)*(.78+.36*C),_=a.clone().lerp(n,oe(.65*M+.46*w+r()*.33-.12));_.lerp(u,.11+.53*(1-C)),_.multiplyScalar(.96+.29*r()),o.add(h,b-.087*y,m,0,r()*re,0,x,y,x,_,1)}}o.finish(ie(!0))}function Pr(e){const{track:t,forest:r,alpine:o}=e,a=X(t.length+8423),n=t.width*.5,u=me(e,ie(),$e(e),107,35),c=Y(e.steppe?12037984:e.gorge||e.andes?8367948:r?10008162:o?11123042:10598756),f=Y(e.steppe?16766865:e.gorge||e.andes?12041562:r?14791008:o?15514985:16766092),i=Y(16508318,1.5),s=Y(e.gorge||e.andes?5467708:r?6911817:10128225),l=e.gorge?.166:r?.255:o?.204:.239;for(let d=-52;d<t.length+62;d+=l){const v=t.sample(d);for(const p of[-1,1]){const h=R(d*.039,p),m=R(d*.012,p*76);for(let g=0;g<8;g++){const w=(g+a())/8,M=.44+.26*R(d*.37,7.23*p)+.18*(m-.45),C=n+M+w*w*(r?6.6:o?10.3:8.7);if(t.gallery&&d>t.gallery[0]-1&&d<t.gallery[1]+1&&C<6.56)continue;const b=et(v,p*C,0,(a()-.5)*1.3),y=R(b.x*.62,b.z*.62)*.56+h*.44,x=.07+1.79*(y-.08)+.61*(m-.49)-w*.16;if(a()>oe(x,.11,1))continue;const _=e.survey?.lawn?.(b.x,b.z)||t.land==="septima"||t.grazed&&C<n+2.6+3*m||t.worn&&e.survey.cover(b.x,b.z)===0||e.survey?.cover?.(b.x,b.z)===5;if(_&&y<(t.land==="septima"?.8:.62))continue;const z=e.ground(b.x,b.z),k=e.ground(b.x+.52,b.z)-z,S=e.ground(b.x,b.z+.52)-z,A=Math.hypot(k,S);if(A>(e.gorge?.72:.54))continue;const D=1-ae(.24,.57,A)*.68,F=.49+.47*R(b.x*.32,b.z*.32)+.49*a(),T=ae(.41,1.36,C-n),L=(.22+y*.47+.23*a()**2)*F*(.51+T*.63)*D*(e.steppe?.81:r?.88:1)*(_?.42:1),j=L*(.73+a()*.68),I=oe(R(b.x*.21,b.z*.21)*1.43+a()*.49-(e.steppe?.254:e.gorge||e.andes?.98:r?.73:.51)),U=c.clone().lerp(f,I).lerp(s,.54*w*m);e.survey?.cover?.(b.x,b.z)===2&&U.lerp(i,.45+.4*y),U.multiplyScalar((.76+a()*.61)*(.91+.25*y)*(_?e.survey.cover?2.1:3:1)),u.add(b.x,z-L*.076-.009,b.z,0,a()*re,0,j,L,j,U,1)}}}u.finish(ie(!0))}function Or(e){const t=X(319247),r=me(e,ie(),$e(e,!0),163,63);for(let o=-48;o<e.track.length+64;o+=1.02){const a=e.track.sample(o);for(const n of[-1,1]){const u=R(.021*o,n*27);for(let c=6.9;c<53;c+=.89+.027*c){const f=et(a,(c+(.89+.019*c)*(1.56*t()-.78))*n,0,1.66*t()-.83),{x:i,z:s}=f;if(e.vines?.inside(i,s)&&t()>.13||Math.abs(a.curvature)>.008&&e.nearest(i,s).d<6.12)continue;const l=R(i*.098,s*.072);if(t()*.72>l+.17)continue;const d=e.ground(i,s);if(d<e.waterLevel+.79)continue;const v=.79+.84*t()+.022*c,p=(.226+.394*t())*(.63+.62*l)*(.74+.7*u),h=Y(u>.57?15714938:l>.42?12627287:14270328,.73+t()*.62);r.add(i,d-.035,s,0,.51+t()*2.49,0,v,p,v,h,1)}}}r.finish(ie(!0))}const Wo={NOR:[[2110,2950,1,3],[2190,2260,1,6.5],[2205,2300,-1,7.5],[2250,2950,-1,3],[2290,2400,1,6.5],[2580,2640,-1,7],[2885,2990,1,5.5],[3440,3680,1,6.1],[3440,4070,1,3],[3440,4120,-1,3],[3470,3620,-1,6.5],[3690,3770,1,6.3],[3780,3850,-1,6.5],[3880,3975,-1,6.3],[3985,4065,-1,7],[4e3,4080,1,7],[4095,4260,1,6.5],[4275,4385,1,6.5],[4480,4530,-1,7.5],[4790,4840,-1,8.5],[5180,5290,1,3.5],[5735,5795,-1,4],[6060,6165,-1,6.5],[6115,6185,1,3.5],[6170,6260,-1,3.9],[6960,7120,-1,5],[7150,7210,-1,3.5],[7150,7265,1,3.5],[7290,7375,1,3.5],[7370,7450,-1,4.6],[7590,7655,1,3.5],[7970,8085,1,3.5],[8180,8420,1,3.5],[8590,8745,1,3.5],[8765,8865,-1,4.9],[8795,8875,1,5],[9195,9285,1,3.5],[9260,9335,-1,4.2],[9590,9685,1,6.5],[9625,9725,-1,8],[9700,9810,1,8.5],[9885,9960,-1,5.5],[10380,10440,-1,7.5],[10680,10745,-1,8.5],[11675,11765,-1,3.6],[11780,11865,1,3.5],[12590,12625,-1,8],[12590,12690,1,7],[12680,12785,-1,8.5],[12795,12960,-1,8.5],[13385,13480,-1,7.5],[14110,14170,1,3.5],[14190,14305,1,3.5],[14370,14475,-1,3.5],[14375,14470,-1,10.5],[14700,14775,1,3.9],[14985,15095,1,3.5],[15585,15655,1,4.5],[15995,16085,1,3.5],[16020,16135,-1,3.5],[16395,16480,1,3.5],[16690,16795,1,3.5],[16985,17045,1,3.5],[16990,17860,-1,3],[17090,17180,1,6.5],[17300,17490,1,8.5],[17560,18250,1,3],[18830,21900,-1,3],[20940,21040,-1,7.5],[21045,21100,-1,7],[22260,23470,-1,3],[27210,27330,-1,7],[27600,28880,1,3],[27690,27850,-1,7],[28020,28230,-1,5.9],[28100,28250,-1,3],[28110,28200,1,7.5],[31095,31145,-1,4.1],[31095,31160,1,4.3],[31655,31700,1,6.5],[32205,32250,-1,6.5],[32370,32420,1,8.5],[33095,33260,-1,6.5],[33690,33760,1,6.5],[34285,34360,1,7.5],[34470,34625,-1,6.1],[34890,35e3,1,6.1],[40015,40065,1,4.3],[40205,40265,1,4.6],[41195,41255,1,3.8],[41385,41435,1,4],[41505,41605,1,4.3],[41675,41735,1,4.1],[42035,42095,1,4.3],[42115,42195,1,5]],CHO:[[15303,15309,1,3],[15893,15899,-1,3],[16108,16114,-1,3],[16974,17012,-1,10],[16988,17080,1,7],[17108,17114,-1,3],[18108,18114,1,3],[18885,19075,1,3.8],[19150,19240,1,3.6],[19408,19414,1,3],[19413,19419,-1,3],[20798,20804,-1,3],[21713,21719,-1,3],[22508,22514,-1,3],[22962,22998,-1,12],[22985,23045,1,3.7],[24010,24075,1,3.3],[24185,24235,1,3.3],[24725,24775,1,4.9],[25053,25059,1,3],[25908,25914,1,3],[27018,27024,1,3],[27023,27029,-1,3],[28043,28049,1,3],[29013,29019,1,3],[29285,29345,1,3.7],[29310,29316,-1,3],[30183,30189,1,3],[31638,31644,1,3],[32265,32345,1,3.5],[32480,32535,1,3.9],[32510,32516,1,3],[32514,32520,-1,3],[33152,33183,-1,9],[33202,33241,-1,4],[33241,33274,-1,12],[33690,33770,1,5.9],[33910,33916,1,3],[34410,34416,1,3],[34410,34450,1,4.9],[35190,35290,1,5.5]],VER:[[30,145,-1,8],[60,100,1,8],[86,112,1,8],[235,395,-1,8],[900,990,-1,8],[1225,1290,1,8],[1335,1440,-1,8],[2020,2110,1,8],[2130,2300,-1,8],[2462,2504,-1,8],[3130,3230,1,8],[3130,3430,-1,8],[3330,3430,1,8],[3458,3500,1,8],[3540,3640,1,8],[3540,3740,-1,8],[3700,3740,1,8],[4310,4430,-1,8],[4600,4740,-1,8],[4930,5160,-1,8],[4960,5160,1,8],[6390,6480,-1,8],[6500,6590,-1,8],[6720,6810,-1,8],[8690,8900,-1,8],[9230,9340,-1,8],[9450,9530,1,8],[9450,9660,-1,8],[10310,10380,-1,8]]},Ut={x:1457.4,z:10800.4,step:4,nx:4960,nz:5934},W={pasture:0,wood:1,moor:2,bare:3,water:4,lawn:5,potato:16},{step:V}=Ut,De={16:1.1,32:.85,48:1};function Go(e,t=Ut){const{x:r,z:o,nx:a,nz:n}=t,u=new Uint8Array(e);if(u.length!==a*n)throw Error("Missing land cover");const c=(f,i)=>{const s=Math.floor((r-f)/V),l=Math.floor((o-i)/V);return s<0||l<0||s>=a||l>=n?W.wood:u[s+l*a]};return c.data=u,c.area=t,c}function Eo(e){const{cover:t,route:r}=e.survey,[o,a,n,u]=r.bounds,{x:c,z:f,nx:i,nz:s}=t.area,l=2200,d=oe(Math.floor((c-a-l)/V),0,i-1),v=oe(Math.ceil((c-o+l)/V),d+1,i),p=oe(Math.floor((f-u-l)/V),0,s-1),h=oe(Math.ceil((f-n+l)/V),p+1,s),m=v-d,g=h-p,w=new Uint8Array(m*g*2).fill(255);for(let x=0;x<g;x++)for(let _=0;_<m;_++)w[2*(_+x*m)]=t.data[_+d+(x+p)*i];const{track:M}=e,C=M.width/2,b=Math.ceil((C+30)/V);for(let x=-400;x<M.length+400;x+=2){const _=M.sample(x),z=Math.floor((c-_.x)/V)-d,k=Math.floor((f-_.z)/V)-p;for(let S=k-b;S<=k+b;S++)for(let A=z-b;A<=z+b;A++){if(A<0||S<0||A>=m||S>=g)continue;const D=Math.hypot(c-(A+d+.5)*V-_.x,f-(S+p+.5)*V-_.z),F=2*(A+S*m)+1;w[F]=Math.min(w[F],Math.max(0,Math.round((D-C+1)*8)))}}const y=new ge(w,m,g,Qe);return y.unpackAlignment=1,y.needsUpdate=!0,y.name="Land cover",{map:y,corner:new yt(c-d*V,f-p*V)}}function jt(){const e=X(4177),t=new Uint8Array(65536).map(()=>e()*256),r=new ge(t,256,256,Xe);return r.wrapS=r.wrapT=St,r.magFilter=r.minFilter=Me,r.needsUpdate=!0,r}const Re=e=>!!e.track.settled&&e.track.land!=="septima";function qr(e,t,r,o="#include <map_fragment>"){const a=r==="near"||r==="remote",n=t.track.land==="tocancipa",u=!t.track.settled&&!t.track.grazed,c=t.track.land==="septima",f=t.track.wild,i=f||t.track.worn,s=t.landTextures??={...Eo(t),grain:jt()};Object.assign(e.uniforms,{landCover:{value:s.map},landCorner:{value:s.corner},landGrain:{value:s.grain},blades:{value:t.texture("/ground/leafy_grass_diff.webp")},hay:{value:t.texture("/ground/withered_grass_diff.webp")}}),e.fragmentShader=`
    uniform sampler2D landCover,landGrain,blades,hay;
    uniform vec2 landCorner;
    float speck(vec2 p){vec2 k=floor(p),f=fract(p);return texture2D(landGrain,(k+.5+f*f*(3.-2.*f))/256.).r;}
    float grey(vec3 c){return dot(c,vec3(.25,.62,.13));}
  `+e.fragmentShader.replace(o,`
    ${a?"":`${o}
    if(${r}){`}
    vec2 spot=(cameraPosition-vViewPosition*mat3(viewMatrix)).xz;
    float away=length(vViewPosition);
    float broad=speck(spot*.017),patches=speck(spot*.09+7.),tuft=speck(spot*.62),fine=speck(spot*2.3);
    // Which squares lie around this point. Their edges wander a little.
    vec2 at=(landCorner-spot)/${V.toFixed(1)}-.5+(vec2(speck(spot*.31),speck(spot.yx*.31+40.))-.5)*1.3;
    ivec2 cell=ivec2(floor(at)),last=textureSize(landCover,0)-1;
    vec2 mixing=smoothstep(.15,.85,fract(at));
    float wood=0.,moor=0.,bare=0.,crop=0.,lawn=0.,sown=0.,most=0.,margin=0.;
    vec2 bed=(landCorner-spot)/${V.toFixed(1)}-.5;ivec2 under=ivec2(floor(bed));bed=fract(bed);
    for(int k=0;k<4;k++){
      ivec2 o=ivec2(k&1,k>>1);
      float share=(o.x==1?mixing.x:1.-mixing.x)*(o.y==1?mixing.y:1.-mixing.y);
      float code=floor(texelFetch(landCover,clamp(cell+o,ivec2(0),last),0).r*255.+.5);
      margin+=(o.x==1?bed.x:1.-bed.x)*(o.y==1?bed.y:1.-bed.y)*texelFetch(landCover,clamp(under+o,ivec2(0),last),0).g*31.875;
      if(code>15.){crop+=share;if(share>most){most=share;sown=code;}}
      else if(code==1.)wood+=share;
      else if(code==2.)moor+=share;
      else if(code==5.)lawn+=share;
      else if(code>2.)bare+=share;
    }
    ${a?`vec3 photo=texture2D(map,vMapUv).rgb,wide=textureLod(map,vMapUv,${r==="remote"?"2.":"3.5"}).rgb;`:"vec3 wide=vec3(.055);"}
    float tone=clamp(grey(wide)/.055,.55,${u?"1.12":"1.7"});
    float leaf=grey(texture2D(blades,spot*.41).rgb)*5.2,leafFar=grey(texture2D(blades,spot*.057+.3).rgb)*5.2;
    float straw=grey(texture2D(hay,spot*.36).rgb)*2.9,strawFar=grey(texture2D(hay,spot*.049).rgb)*2.9;
    float near=1.-smoothstep(18.,95.,away),middle=1.-smoothstep(140.,620.,away);
    float grass=mix(mix(1.,leafFar,.55*middle),leaf*leaf*.95+.05,near*.8);
    float dry=mix(mix(1.,strawFar,.6*middle),straw,near*.75);
    // Grazed meadow: short, with ranker clumps where the cattle leave it.
    vec3 meadow=mix(vec3(.052,.083,.017),vec3(.098,.112,.03),clamp(1.5*broad+.5*patches-.55,0.,1.));
    ${t.track.grazed?"meadow*=mix("+(n?"vec3(.95,.95,.5),vec3(1.12,1.,1.3)":"vec3(1.2,1.,.42),vec3(1.3,1.,1.5)")+",smoothstep(.35,.75,speck(spot*.03+3.)));":""}
    ${u?"meadow*=mix(vec3(.82,.77,.24),vec3(.62,.69,.2),smoothstep(.3,.7,.65*speck(spot*.033+3.)+.35*speck(spot*.19)));":""}
    meadow*=grass*(.82+.36*patches)*(1.-.3*middle*smoothstep(.62,.86,tuft));
    ${Re(t)?"":`
    // The road crews mow the first metres of the verge: bright short grass in
    // blotches, that dries to straw and dust where the wheels and the heat reach it.
    margin-=1.;
    float cut=1.-smoothstep(4.5,8.5,margin+5.*(speck(spot*.13+21.)-.5));
    vec3 mowed=mix(${c?"vec3(.07,.096,.023),vec3(.103,.122,.032)":"vec3(.088,.097,.022),vec3(.128,.122,.034)"},smoothstep(.3,.75,.6*speck(spot*.11+60.)+.4*tuft));
    mowed=mix(mowed,vec3(.142,.112,.046),smoothstep(.55,.75,1.05-margin*.3+.7*(tuft-.5)+.55*(patches-.5))*${c?".35":n?".45":i?".3":".85"});
    ${n?"mowed*=vec3(.74,.76,.8);":i?"mowed*=vec3(.6,.68,.7);":""}
    ${t.track.grazed?"mowed=mix(mowed,vec3(.168,.128,.058),"+(n?.2:.62)+"*smoothstep(.3,.6,.5*patches+.3*tuft+.35-margin*.05));":""}
    mowed=mix(mowed,vec3(.137,.116,.042),${c?".3":n?".35":i?".25":".7"}*smoothstep(.62,.84,.6*patches+.4*speck(spot*.27+11.)));
    ${c?"":`// The lawns of the Parque Nacional stay green up to the asphalt.
    mowed=mix(mowed,mix(vec3(.05,.078,.017),vec3(.083,.106,.026),smoothstep(.3,.75,.5*patches+.5*tuft)),.8*lawn);`}
    mowed*=${c?"1.55":"1.12"};
    ${c?"moor*=1.-cut;wood*=1.-.85*cut;":""}
    meadow=mix(meadow,mowed*(.35+.65*grass)*(.85+.3*fine),cut);
    bare*=1.-.75*cut;tone=mix(tone,1.,cut);
    ${t.canopy?`
    // Little grass grows right under the trees: dark earth with last year's leaves.
    float roof=texture2D(canopyCover,(spot-canopyFrame.xy)*canopyFrame.zw).r;
    vec3 floorTone=mix(vec3(.062,.046,.027),vec3(.13,.096,.052),smoothstep(.25,.8,.55*fine+.45*tuft))*(.5+.5*grass);
    meadow=mix(meadow,floorTone,.8*smoothstep(.5,.78,roof+.35*(patches-.5)+.2*(tuft-.5)));`:""}`}
    // Tussock grass of the páramo, yellow above and dark in between.
    float clumps=mix(.55,smoothstep(.25,.72,.6*tuft+.4*fine),middle);
    vec3 tussock=mix(vec3(.066,.066,.024),mix(vec3(.205,.168,.062),vec3(.16,.15,.055),patches),clumps)*dry*(.8+.4*broad);
    ${t.track.scrub||f?`// Above Guasca and Choachí low olive scrub closes over the tussocks.
    float bush=smoothstep(.36,.6,.5*speck(spot*.3+11.)+.5*speck(spot*.71+2.));
    tussock=mix(tussock,mix(vec3(.02,.028,.01),vec3(.088,.092,.036),bush)*mix(1.,grass,.6)*(.7+.6*broad),.5+.45*smoothstep(.3,.5,patches));`:""}
    vec3 litter=mix(vec3(.034,.05,.016),vec3(.066,.076,.027),patches)*grass*(.7+.6*tuft)${u?"*vec3(.85,.8,.45)":""};
    vec3 field=meadow;
    if(sown>0.&&${a}){
      float kind=floor(sown/16.),angle=(sown-16.*kind)*${(Math.PI/16).toFixed(7)};
      float gauge=kind<1.5?${De[16].toFixed(2)}:kind<2.5?${De[32].toFixed(2)}:${De[48].toFixed(2)};
      float across=dot(spot,vec2(-sin(angle),cos(angle)))/gauge,along=dot(spot,vec2(cos(angle),sin(angle)));
      float blur=clamp(1.4-fwidth(across)*2.2,0.,1.);
      float ridge=.5-.5*cos(6.2831853*across)*blur;
      // Every few rows the stand is a bit thicker, which shows from afar.
      float swathe=speck(vec2(across*.21,along*.012)),gap=speck(vec2(across*1.7,along*.55));
      vec3 soil=mix(vec3(.036,.025,.016),vec3(.08,.056,.036),.6*ridge+.4*fine)*(.75+.5*dry*.5);
      vec3 green=kind<1.5?mix(vec3(.042,.076,.019),vec3(.075,.112,.028),gap):mix(vec3(.045,.083,.036),vec3(.07,.11,.05),gap);
      // Next to the camera the plants themselves cover the ridges.
      float grown=kind>2.5?.05*gap:smoothstep(.36,.8,ridge+.35*(gap-.5))*mix(.35,1.,smoothstep(12.,60.,away));
      field=mix(soil,green*(.75+.5*leaf*.5),grown)*(.78+.44*swathe);
    }
    vec3 ground=meadow*max(0.,1.-wood-moor-bare-crop)+tussock*moor+litter*wood+field*crop;
    // Yards and paths keep the colour of the photograph, with grit on it.
    ground+=bare*${t.track.settled?"mix(wide,vec3(.13,.115,.09),.45)":f?"mix(meadow,vec3(.085,.06,.036),.35+.45*smoothstep(.4,.7,patches))":u?"mix(meadow*1.15,vec3(.15,.112,.052),.25+.5*smoothstep(.45,.7,patches))":"mix(wide,vec3(.165,.125,.075),.62)"}*(.7+.6*mix(1.,straw,near*.7));
    // The photograph varies from slope to slope. Its hue is less reliable.
    ground*=mix(tone,1.,.35*crop+.3*moor);
    ${a?`ground=mix(ground,ground*wide/max(.012,grey(wide)),${u?".08":".22"}${Re(t)?"":"*(1.-cut)"});`:""}
    ${a?`float grit=.8+.26*patches+.3*speck(spot*.21);
    diffuseColor.rgb*=mix(photo*1.75*grit,ground*${Je.toFixed(2)},1.-smoothstep(420.,1500.,away)*${u?".92":".8"});`:`diffuseColor.rgb=mix(diffuseColor.rgb,ground*${Je.toFixed(2)},${Re(t)?".8":"1."});
    }`}
  `)}const Je=1.85;function Rr(e,t,r,o){e.uniforms.strata={value:t.texture("/ground/cliff_side_diff.webp")},e.fragmentShader=`uniform sampler2D strata;
`+e.fragmentShader.replace("#include <color_fragment>",`
    if(${r}||${o}){
      vec3 at=cameraPosition-vViewPosition*mat3(viewMatrix);
      vec3 face=abs(normalize(cross(dFdx(at),dFdy(at))));
      ${t.track.wild?`// The smooth normal hides the triangles of the slope.
      face=abs(normalize(mix(face,abs(normalize(vNormal)*mat3(viewMatrix)),.8)));`:""}
      float steep=1.-face.y;
      vec2 along=vec2(at.x+at.z,at.y*1.7);
      float ragged=.5*speck(along*.16+9.)+.32*speck(along*.61)+.18*speck(along*2.1)-.5;
      bool dug=${r};
      float shown=dug?smoothstep(.36,.5,.6+.5*(steep-.3)+1.3*ragged):smoothstep(.5,.62,1.5*steep-.1+1.2*ragged);
      if(dug||shown>0.){
        float wide=.17,turn=face.x/max(.001,face.x+face.z);
        vec3 rock=mix(texture2D(strata,at.xy*wide).rgb,texture2D(strata,at.zy*wide).rgb,smoothstep(.35,.65,turn));
        rock=mix(rock,vec3(grey(rock)),.58)*mix(vec3(1.02,1.,.93),vec3(1.32,1.27,1.14),speck(along*.07));
        ${t.track.scrub?`// Dark wet sandstone, with moss and ferns hanging over it.
        rock=mix(vec3(grey(rock))*vec3(1.55,1.52,1.4),vec3(.045,.06,.02)*(.5+3.*grey(texture2D(blades,along*.4).rgb)),.9*smoothstep(.42,.62,.6*speck(along*vec2(.33,.14)+31.)+.4*speck(along*.8)));`:""}
        ${t.track.land==="septima"?`// Blasted brown rock, dry and dusty.
        rock*=vec3(1.75,1.62,1.42);`:""}
        ${t.track.wild?`// Bedded grey sandstone with ochre stains, and moss in the joints.
        rock=mix(vec3(grey(rock))*mix(vec3(1.3,1.22,1.05),vec3(1.6,1.28,.82),smoothstep(.5,.75,speck(along*vec2(.11,.35)+17.))),vec3(.04,.055,.018)*(.5+3.*grey(texture2D(blades,along*.4).rgb)),.85*smoothstep(.5,.68,.6*speck(along*vec2(.33,.14)+31.)+.4*speck(along*.8)));`:""}
        ${t.track.wild?`// Below the rock the cuttings are bare brown earth with roots and dead leaves.
        rock=mix(mix(vec3(.15,.105,.066),vec3(.085,.06,.037),speck(along*.9))*(.45+2.6*grey(texture2D(hay,along*.3).rgb)),rock,smoothstep(.34,.5,steep+.5*(speck(along*.12+51.)-.5)));`:""}
        if(dug)diffuseColor.rgb=${t.track.wild?"mix(vec3(.05,.052,.02),vec3(.082,.058,.034),speck(at.xz*.4))":"mix(vec3(.074,.066,.028),vec3(.118,.1,.05),speck(at.xz*.4))"}*${Je.toFixed(2)}
          *(.35+3.4*grey(texture2D(blades,along*.4).rgb));
        diffuseColor.rgb=mix(diffuseColor.rgb,rock,shown);
      }
    }
    #include <color_fragment>`)}const vt=(e,t)=>{const r=new ve({vertexColors:!0,side:ce});return r.onBeforeCompile=o=>{be(o,e),Ne(o,e),o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal=normalize(mix((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal,.45));`)},r.customProgramCacheKey=()=>"hill-crops-"+t,r};function Yo(){const e=X(911),t=[],r=[],o=[],a=(n,u,c,f,i,s,l,d)=>{const v=Math.cos(f),p=Math.sin(f),h=t.length/3,m=.55;t.push(n,u,c,n+v*i*m-p*l,u+s*.9,c+p*i*m+v*l,n+v*i,u+s*.72,c+p*i,n+v*i*m+p*l,u+s*.9,c+p*i*m-v*l);for(const g of[.42,1,1.12,1])r.push(.082*g*d,.142*g*d,.036*g*d);o.push(h,h+1,h+2,h,h+2,h+3)};for(let n=0;n<4;n++){const u=-.56+.375*n+.06*(e()-.5),c=.07*(e()-.5),f=e()*re;for(let i=0;i<10;i++){const s=f+i*2.4,l=i/10,d=.15*(1-l);a(u+d*Math.cos(s),.05+.34*l,c+d*Math.sin(s),s+.5*(e()-.5),.17+.08*e(),.04+.1*e(),.052+.018*e(),.55+.6*l+.3*e())}if(n%2){const i=t.length/3,s=.47+.05*e();t.push(u-.035,s,c,u+.035,s,c-.02,u,s+.03,c+.05);for(let l=0;l<3;l++)r.push(.62,.55,.68);o.push(i,i+1,i+2)}}return ke(t,o,r)}function Ko(){const e=X(377),t=[],r=[],o=[];for(let a=0;a<6;a++){const n=-.62+.25*a+.05*(e()-.5),u=.06*(e()-.5);for(let c=0;c<4;c++){const f=c*2.4+e(),i=.05+.17*e(),s=.42+.2*e(),l=Math.cos(f),d=Math.sin(f),v=t.length/3,p=.021;t.push(n-d*p,0,u+l*p,n+d*p,0,u-l*p,n+l*i*.45-d*p,s*.6,u+d*i*.45+l*p,n+l*i*.45+d*p,s*.6,u+d*i*.45-l*p,n+l*i,s,u+d*i);for(const[h,m,g]of[[.24,.28,.17],[.24,.28,.17],[.1,.18,.085],[.1,.18,.085],[.14,.22,.095]])r.push(h,m,g);o.push(v,v+1,v+2,v+2,v+1,v+3,v+2,v+3,v+4)}}return ke(t,o,r)}const Jo=112;function Xo(e,t){const{cover:r}=e.survey,o=X(5521),a={16:me(e,Yo(),vt(e,"potato"),78,24),32:me(e,Ko(),vt(e,"onion"),78,24)};Se(e,Jo,(n,u)=>{const c=r(n,u),f=c&240;if(f!==16&&f!==32)return;const i=(c&15)*Math.PI/16,s=Math.cos(i),l=Math.sin(i),d=De[f],v=1.5,p=n*s+u*l,h=u*s-n*l;for(let m=Math.floor((p-3)/v);m<=(p+3)/v;m++)for(let g=Math.floor((h-3)/d);g<=(h+3)/d;g++){const w=(m+.5)*v,M=(g+.5)*d,C=w*s-M*l,b=w*l+M*s;if(Math.abs(C-n)>=2||Math.abs(b-u)>=2||o()<.07||!t(C,b,1.6))continue;const y=e.ground(C,b),x=(e.ground(C+s*.7,b+l*.7)-e.ground(C-s*.7,b-l*.7))/1.4;if(Math.abs(x)>.9)continue;const _=(.85+.3*R(C*.06,b*.06))*(.86+.28*o());a[f].add(C,y-.03,b,0,o()<.5?-i:Math.PI-i,0,1,_,.9+.2*o(),Y(16777215,.8+.4*o())),Math.abs(x)>.03&&Qo(a[f],x,C,b)}});for(const n in a)a[n].finish(null)}function Qo(e,t,r,o){const a=e.buckets.get(Math.floor(r/e.chunk)*1e4+Math.floor(o/e.chunk));if(!a)return;const n=a.m.length-16;Math.abs(a.m[n+12]-r)>.01||(a.m[n+1]=t*(a.along??1))}const Fe=262;function Zo({route:e,cover:t}){const{x:r,z:o}=t.area,[a,n,u,c]=e.bounds,f=Math.ceil(Fe/V),i=Math.floor((r-n)/V)-f,s=Math.floor((o-c)/V)-f,l=Math.floor((r-a)/V)+f+1-i,d=Math.floor((o-u)/V)+f+1-s,v=new Float32Array(l*d).fill(Fe**2);for(const[h,m]of e.spots){const g=Math.floor((r-h)/V)-i,w=Math.floor((o-m)/V)-s;for(let M=w-f;M<=w+f;M++){const C=(o-(M+s+.5)*V-m)**2;for(let b=g-f,y=b+M*l;b<=g+f;b++,y++){const x=C+(r-(b+i+.5)*V-h)**2;x<v[y]&&(v[y]=x)}}}const p=[];for(let h=0;h<v.length;h++)v[h]<Fe**2&&p.push(r-(h%l+i+.5)*V,o-(Math.floor(h/l)+s+.5)*V,Math.sqrt(v[h]));return Float32Array.from(p)}function Se(e,t,r){const o=e.survey.squares??=Zo(e.survey);for(let a=0;a<o.length;a+=3)o[a+2]<t&&r(o[a],o[a+1],o[a+2])}function Vt(e){return(t,r,o)=>{if(!e.survey.green(t,r))return!1;const a=e.nearest(t,r);return a.d>e.track.edge(a.s,a.lateral)+o}}function er(e,t){const{cover:r}=e.survey,o=X(90417),a=e.track.grazed||e.track.worn,n=me(e,ie(),$e(e),118,40),u=Y(12835962),c=Y(9944412),f=Y(16774072,1.75),i=Y(16178314,1.6);Se(e,78,(s,l)=>{const d=r(s,l),v=d===W.moor,p=e.track.land==="septima",h=d===W.lawn||(p||a)&&d===W.pasture;if(d>1&&!v&&!h)return;const m=v?5:h?3:d?1:5;for(let g=0;g<m;g++){const w=s+4*o()-2,M=l+4*o()-2,C=R(w*.11,M*.11),b=R(w*.031+9,M*.031);if(a&&!v&&C<.7||C<(p?.86:d===W.lawn?.8:0)||o()>(v?.62+.5*C:.12+.95*C)||!t(w,M,3.2))continue;const y=v?.42+.42*o()*C+.2*C:(.14+.34*C*C+.12*o())*(h?.55:1)*(a&&!v?.8:1),x=v?.55+.5*o():(.5+.55*o())*(a?.4:1),_=v?f.clone().lerp(i,o()):u.clone().lerp(c,C).lerp(f,.2*ae(.55,.9,b));a&&!v&&_.lerp(f,.3),n.add(w,e.ground(w,M)-.06*y,M,0,o()*re,0,x,y,x,_.multiplyScalar(.72+.5*o()),1)}}),n.finish(ie(!0))}const tr={CAL:[[0,6568,.5]],VER:[[3130,3430,.2],[3540,3740,.25],[4600,4740,.5],[4930,5160,.15],[9230,9340,.3],[9450,9660,.3],[0,10831,.85]],CHO:[[0,9e3,.5],[9e3,14900,.8],[14900,18600,.6],[18600,37342,.75]],LCG:[[600,2400,.3],[2400,8900,.55],[11e3,29e3,.4],[29e3,35e3,.65]],NOR:[[2500,18500,.4],[18500,31e3,.5],[31e3,39280,.4],[39280,43400,.9]]};function or(e,t){const{cover:r}=e.survey,{roadAt:o,settled:a}=e.track;if(!o||a)return;const n=X(40813);Se(e,48,(u,c)=>{const f=r(u,c);if(f>2)return;const i=[[9,0],[-9,0],[0,9],[0,-9],[6,6],[-6,6],[6,-6],[-6,-6]].some(([s,l])=>r(u+s,c+l)===W.bare);for(let s=0;s<(ro?2:4);s++){const l=u+4*n()-2,d=c+4*n()-2,v=n(),p=n(),h=n(),m=n(),g=n(),w=e.nearest(l,d),M=w.d-e.track.edge(w.s,w.lateral);if(M<2.1||!e.survey.green(l,d))continue;const[C,b,y]=o(w.s);if(C==="NOR"&&M<3||Wo[C]?.some(([S,A,D,F])=>b>=S&&b<A&&M<F&&w.lateral*y*D>0))continue;const x=tr[C]?.find(([S,A])=>b>=S&&b<A)?.[2]??0,_=R(l*.021+5,d*.021),z=!i&&x>0&&M<7&&_<.2+.6*x;if(v>(z?.85:f===W.wood?M<14?.17:.06:C==="VER"&&f===W.moor?.05:0))continue;const k=z?1.7+2.1*p:.9+1.8*p;t({x:l,z:d},h<.5?14:7,Math.min(k,.9+1.1*M),Math.min(k*(1+.5*m),1.75*M-.5),Y(h<.3?9081924:h<.7?8360252:6848572,(e.track.wild?.62:.9)+.6*g))}})}function Wr(e,t){const{cover:r}=e.survey,o=X(22061),a=e.track.scrub||e.track.wild,n=(u,c)=>r(u,c)===W.wood;Se(e,Fe,(u,c,f)=>{const i=r(u,c);if(i===W.wood&&o()<(f>96?.2:f>28?.09:0)){const h=u+4*o()-2,m=c+4*o()-2,g=R(h*.017,m*.019),w=n(u+8,c)&&n(u-8,c)&&n(u,c+8)&&n(u,c-8),M=g>.68,C=(w?6.5+7*o()+5*g:3.4+4.5*o())*(M?1.25:1),b=M?o()<.7?1:2:[4,6,12,4][Math.floor(4*o())];t({x:h,z:m},b,C,C*(M?.8:.85+.5*o()),Y(M?4873541:g>.5?5991741:5465930,.72+.5*o()));return}if(f>135||i>2||i===W.wood)return;const s=n(u+4,c)||n(u-4,c)||n(u,c+4)||n(u,c-4),l=R(u*.043,c*.047);if(o()>(s?.3:i===W.moor?a?.16+.14*l:.05+.1*l:.004+.05*ae(.62,.86,l)))return;const d=u+4*o()-2,v=c+4*o()-2;if(!e.survey.green(d,v)||e.nearest(d,v).d<e.track.width/2+4)return;const p=i===W.moor?a?.9+1.9*o():.6+1.1*o():.9+(s?2:1.3)*o();t({x:d,z:v},o()<.5?14:7,p,p*(1+.5*o()),Y(i===W.moor?a?6714172:8159045:o()<.4?7307320:5926963,.72+.5*o()))}),or(e,t)}function Gr(e){const{cover:t}=e.survey,r=X(1954),o=[],a=[],n=[];Se(e,150,(i,s)=>{t(i,s)===W.pasture&&n.push([i,s])});const u=Vt(e),c=(i,s,l)=>[[l,0],[-l,0],[0,l],[0,-l]].every(([d,v])=>t(i+d,s+v)===W.pasture),f=(i,s)=>Math.hypot(e.ground(i+2,s)-e.ground(i-2,s),e.ground(i,s+2)-e.ground(i,s-2))/4<.3;for(let i=0;i<n.length*.5&&a.length<e.track.length/260;i++){const[s,l]=n[Math.floor(r()*n.length)];if(!c(s,l,8)||!c(s,l,14)||!f(s,l)||e.nearest(s,l).d<17||a.some(([p,h])=>(p-s)**2+(h-l)**2<150**2))continue;a.push([s,l]);const d=4+Math.floor(r()*7),v=r()*re;for(let p=0,h=0;p<d&&h<60;h++){const m=r()*re,g=26*Math.sqrt(r()),w=s+Math.cos(m)*g,M=l+Math.sin(m)*g;if(t(w,M)!==W.pasture||!u(w,M,8)||!f(w,M)||o.some(y=>(y.x-w)**2+(y.z-M)**2<3.4**2))continue;const C=r(),b=r()<.13;o.push({x:w,z:M,y:e.ground(w,M),a:v+(r()-.5)*(r()<.7?1.3:6),pose:C<.6?"grazing":C<.82?"standing":"lying",size:(b?.6:.95)+.1*r()}),p++}}return o}function rr(e){const t=[],r=[],o=[],a=[],n=[],u=[1,1,1],c=e==="lying",f=c?-.62:0;function i(m,g,w,M,C,b=0,y=0){const x=t.length/3;m.forEach(([_,z,k,S,A=0],D)=>{const F=m[Math.max(0,D-1)],T=m[Math.min(m.length-1,D+1)],L=Math.hypot(T[0]-F[0],T[1]-F[1])||1,j=(T[0]-F[0])/L,I=(T[1]-F[1])/L;for(let U=0;U<w;U++){const B=re*U/w,$=Math.cos(B),N=Math.sin(B),P=$>0?$*(1-y*Math.abs(N)*.2):$;t.push(_-I*P*k,z+j*P*k,g+A+N*S);const H=new de(-I*$/Math.max(k,.01),j*$/Math.max(k,.01),N/Math.max(S,.01)).normalize();r.push(H.x,H.y,H.z);const q=typeof M=="function"?M(D,m.length):M;o.push(...q),a.push(C,b*Math.min(1,D/2))}});for(let _=0;_<m.length-1;_++)for(let z=0;z<w;z++){const k=x+_*w+z,S=x+_*w+(z+1)%w;n.push(k,S,k+w,S,S+w,k+w)}for(const[_,z]of[[0,1],[m.length-1,0]])for(let k=1;k<w-1;k++){const S=x+_*w;n.push(...z?[S,S+k+1,S+k]:[S,S+k,S+k+1])}}const s=m=>m+f;i([[-1.02,s(1.22),.1,.1],[-.97,s(1.17),.25,.21],[-.78,s(1.1),.35,.29],[-.45,s(1.04),.39,.33],[-.05,s(1),.42,.37],[.32,s(1.02),.4,.34],[.62,s(1.05),.36,.26],[.8,s(1.08),.27,.18]],0,14,u,1,0,1);const l=(m,g)=>m>g-3?[.09,.065,.06]:u;e==="grazing"?(i([[.62,1.13,.28,.2],[.86,1.02,.23,.15],[1.08,.8,.19,.12],[1.24,.57,.16,.1],[1.31,.44,.13,.09]],0,10,u,1,.5),i([[1.27,.52,.13,.1],[1.36,.38,.15,.115],[1.42,.24,.115,.09],[1.46,.12,.085,.075],[1.475,.045,.075,.075],[1.48,.02,.04,.05]],0,10,l,1,1)):(i([[.62,s(1.12),.29,.2],[.86,s(1.24),.23,.14],[1.04,s(1.38),.18,.11],[1.16,s(1.47),.15,.1]],0,10,u,1,.4),i([[1.08,s(1.53),.12,.1],[1.22,s(1.5),.15,.115],[1.38,s(1.41),.115,.09],[1.52,s(1.32),.085,.075],[1.6,s(1.27),.075,.075],[1.625,s(1.255),.04,.05]],0,10,l,1,1));const[d,v]=e==="grazing"?[1.24,.53]:[1.12,s(1.55)];for(const m of[-1,1])i([[d,v,.02,.03,m*.09],[d-.02,v+.01,.055,.02,m*.18],[d-.04,v-.01,.05,.015,m*.27],[d-.05,v-.02,.01,.01,m*.32]],0,5,[.06,.05,.05],0,1);const p=(m,g)=>m===g-1?[.05,.04,.035]:[.86,.84,.8];if(c)for(const m of[-1,1])i([[.55,.32,.13,.09,m*.2],[.78,.14,.08,.07,m*.26],[.5,.08,.055,.05,m*.3],[.3,.06,.05,.045,m*.3]],0,7,p,0),i([[-.72,.42,.24,.12,m*.22],[-.45,.2,.15,.1,m*.34],[-.7,.09,.07,.06,m*.42],[-.35,.06,.05,.05,m*.44]],0,7,p,0);else for(const m of[-1,1]){const g=m*.09;i([[.56,.92,.17,.1,m*.17],[.57+g*.4,.68,.1,.075,m*.18],[.56+g*.8,.45,.065,.055,m*.18],[.56+g,.2,.045,.042,m*.18],[.58+g,.09,.055,.05,m*.18],[.6+g,0,.07,.06,m*.18]],0,8,p,0),i([[-.78,1,.27,.12,m*.19],[-.75,.76,.18,.09,m*.21],[-.84-g*.5,.52,.09,.06,m*.2],[-.82-g,.24,.05,.045,m*.2],[-.79-g,.09,.055,.05,m*.2],[-.77-g,0,.07,.06,m*.2]],0,8,p,0)}c||i([[-.7,.72,.1,.12],[-.55,.62,.15,.17],[-.38,.63,.12,.15],[-.22,.7,.05,.07]],0,8,[.62,.38,.33],0),i([[-1.02,s(1.28),.025,.03],[-1.1,s(1.1),.02,.02],[-1.11,s(.8),.018,.018],[-1.1,s(.66),.05,.04],[-1.09,s(c?.63:.5),.012,.012]],0,5,(m,g)=>m>g-3?[.05,.045,.045]:[.8,.78,.74],0);const h=ke(t,n,o,null,r);return h.setAttribute("coat",new Ye(a,2)),h}function ar(e){const t=new ve({vertexColors:!0}),r=e.landTextures?.grain??jt();return t.onBeforeCompile=o=>{be(o,e),Ne(o,e),o.uniforms.grain={value:r},o.uniforms.herdTime=e.lampUniforms.rainClock,o.vertexShader=`uniform float herdTime;attribute vec2 coat;varying vec4 vHide;varying float vCoat;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        float own=fract(dot(instanceMatrix[3].xz,vec2(.137,.311)));
        vHide=vec4(position,own);vCoat=coat.x;
        // They pull at the grass and look around, each in its own time.
        float beat=herdTime*(.7+.5*own)+own*40.;
        transformed.x+=coat.y*.05*sin(beat*.9)*smoothstep(-.2,.6,sin(beat*.21));
        transformed.z+=coat.y*.09*sin(beat*.37);`),o.fragmentShader=`uniform sampler2D grain;varying vec4 vHide;varying float vCoat;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        // Black patches on white, no two cows alike.
        vec2 p=vHide.xy*vec2(1.5,1.7)+vec2(vHide.w*211.,sign(vHide.z)*7.+vHide.w*97.);
        vec2 k=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        float patch0=texture2D(grain,(k+.5+f)/256.).r;
        p=p*2.7+31.;k=floor(p);f=fract(p);f=f*f*(3.-2.*f);
        patch0+=.28*(texture2D(grain,(k+.5+f)/256.).r-.5);
        // The two flanks meet along the back.
        float black=smoothstep(.0,.05,patch0-mix(.3,.62,fract(vHide.w*13.7)));
        diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.74,.72,.67),vec3(.017,.015,.015),black*vCoat);
        diffuseColor.rgb*=.62+.38*smoothstep(.1,.85,vHide.y);`)},t.customProgramCacheKey=()=>"holstein",t}function nr(e){const t=e.herd;if(!t?.length)return;const r=ar(e),o=new Map,a={},n=new eo,u=new oo,c=new de(0,1,0);for(const f of t){const i=f.pose+Math.floor(f.x/160)+":"+Math.floor(f.z/160);o.has(i)||o.set(i,[]),o.get(i).push(f)}for(const f of o.values()){const i=new to(a[f[0].pose]??=rr(f[0].pose),r,f.length);i.name="Holstein cattle",f.forEach((s,l)=>i.setMatrixAt(l,n.compose(new de(s.x,s.y-.03,s.z),u.setFromAxisAngle(c,-s.a),new de(s.size,s.size,s.size)))),i.computeBoundingSphere(),i.castShadow=i.receiveShadow=!0,e.put(i,620,!1,60)}}function Er(e){if(!e.survey?.cover)return;const t=Vt(e);er(e,t),Xo(e,t),nr(e)}const sr=[114.8,-1382.5],cr=e=>e.distance(...sr)<450,ir={pintura:{roughness:.3,metalness:.04,side:ce,shadowSide:Ie},mate:{roughness:.75,metalness:.02,side:ce,shadowSide:Ie},metal:{roughness:.3,metalness:.7,side:ce,shadowSide:Ie},luz:{roughness:.2,metalness:0,side:ce},letrero:{roughness:.45,metalness:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2},vidrio:{roughness:.07,metalness:.35,color:1450013,transparent:!0,opacity:.36,depthWrite:!1,side:ce}};function lr(e,t){const r=new DataView(e).getUint32(0,!0),o=4+r,{base:a,paso:n,caja:u,partes:c}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,r))),f=(s,l,d,v,p)=>{const h=new s(e.slice(l,l+d*v*s.BYTES_PER_ELEMENT)),m=new Float32Array(d*v);for(let g=0;g<v;g++)for(let w=0;w<d;w++)m[w*v+g]=p(h[g*d+w],g);return m},i=[a[0],a[1]-t,a[2]];return{box:u.map(([s,l,d])=>({x:s,y:l-t,z:d})),parts:c.map(({k:s,n:l,i:d,o:v})=>({kind:s,position:f(Uint16Array,o+v,l,3,(p,h)=>i[h]+p*n),normal:f(Int8Array,o+v+6*l,l,3,p=>p/127),uv:f(Uint16Array,o+v+9*l,l,2,p=>p/65535),index:new Uint16Array(e.slice(o+v+13*l,o+v+13*l+2*d))}))}}function Yr(e){const{truck:t}=e.survey;if(!t)return;const r=e.texture("/circunvalar/camabaja.webp");r.flipY=!1,r.anisotropy=8;for(const{kind:o,position:a,normal:n,uv:u,index:c}of t.parts){const f=new ze;f.setAttribute("position",new G(a,3)),f.setAttribute("normal",new G(n,3)),f.setAttribute("uv",new G(u,2)),f.setIndex(new G(c,1)),f.computeBoundingSphere();const i=new ao({name:"Parked truck "+o,map:o==="vidrio"?null:r,...ir[o]});i.onBeforeCompile=l=>be(l,e);const s=new ye(f,i);s.name="Parked truck "+o,s.castShadow=o!=="vidrio"&&o!=="letrero",s.receiveShadow=!0,o==="letrero"&&(s.renderOrder=2),e.put(s,420,!0,160)}}function Kr(e){const t=e.survey.truck?.box;t?.forEach((r,o)=>e.course.panel(r,t[(o+1)%4],2.4,0,0,"steel"))}function Jr({box:e},t,r){const[o,a,,n]=e,u=a.x-o.x,c=a.z-o.z,f=n.x-o.x,i=n.z-o.z,s=((t-o.x)*u+(r-o.z)*c)/(u*u+c*c),l=((t-o.x)*f+(r-o.z)*i)/(f*f+i*i);return s>-.15&&s<1.15&&l>-.05&&l<1.05}function It(e,t){const r=new DataView(e).getUint32(0,!0),{paleta:o,piezas:a,cables:n,carros:u}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,r))),c=o.map(d=>new no(d).toArray()),f=2690-t;let i=4+r;const s=a.map(({nombre:d,alcance:v,n:p,i:h,lo:m,paso:g,suelta:w})=>{const M=new Uint16Array(e.slice(i,i+6*p)),C=new Uint8Array(e,i+6*p,5*p),b=new Int8Array(e,i+6*p,3*p),y=new Float32Array(3*p),x=new Int8Array(4*p),_=new Float32Array(3*p),z=new Uint8Array(p);for(let S=0;S<p;S++){for(let A=0;A<3;A++)y[3*S+A]=m[A]+M[A*p+S]*g[A]+(A===1&&!w?f:0),x[4*S+A]=b[A*p+S],_[3*S+A]=c[C[3*p+S]][A];z[S]=C[4*p+S]}const k=new Uint16Array(e.slice(i+11*p,i+11*p+2*h));return i+=11*p+2*h,{name:d,reach:v,loose:!!w,position:y,normal:x,color:_,glow:z,index:k}}),l=([d,v,p])=>[d,v+f,p];return{parts:s,drop:f,cables:n.map(({grueso:d,p:v})=>({gauge:d,points:v.map(l)})),paths:{cabin:u.cabina.map(d=>d.map(l)),wagon:u.vagon.map(d=>d.map(l))}}}function ur(e){const t=new ve({name:"Monserrate and Guadalupe",vertexColors:!0,side:ce});return t.onBeforeCompile=r=>{be(r,e),r.uniforms.floods={value:e.climate.street??0},r.vertexShader=`attribute float glow;varying float vGlow;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vGlow=glow;`),r.fragmentShader=`uniform float floods;varying float vGlow;
`+r.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
        #ifdef USE_FOG
          float lit=vGlow*vGlow*floods*exp(-pow(fogDensity*vFogDepth*.45,2.));
          gl_FragColor.rgb+=diffuseColor.rgb*vec3(1.,.76,.44)*lit*(.62+1.5*smoothstep(600.,2600.,vFogDepth));
        #endif`)},t.customProgramCacheKey=()=>"bogota-hills",t}function gt({position:e,normal:t,color:r,glow:o,index:a}){const n=new ze;return n.setAttribute("position",new G(e,3)),n.setAttribute("normal",new G(t,4,!0)),n.setAttribute("color",new G(r,3)),n.setAttribute("glow",new G(o,1,!0)),n.setIndex(new G(a,1)),n.computeBoundingSphere(),n}const Ae=150,We=16;function fr(e){const t=2*(Ae+We),r=(e%t+t)%t,o=r<Ae+We,a=Math.min(1,(o?r:r-Ae-We)/Ae),n=.06,c=(a<n?a*a/(2*n):a>1-n?1-n-(1-a)**2/(2*n):a-n/2)/(1-n);return o?c:1-c}function Xr(e){const{hills:t}=e.survey;if(!t)return;const r=ur(e),o={};for(const u of t.parts){if(u.loose){o[u.name]=gt(u);continue}const c=new ye(gt(u),r);c.name="Hills • "+u.name,c.castShadow=c.receiveShadow=u.reach<5e3,u.reach>1e3&&c.layers.enable(ut),e.put(c,u.reach,!0)}for(const{gauge:u,points:c}of t.cables)e.cables.run(c.map(f=>new de(...f)),u);const a=[["cabina","cabin",0],["vagon","wagon",70]].flatMap(([u,c,f])=>t.paths[c].map((i,s)=>{const l=new ye(o[u],r);return l.name="Hills • "+u+" "+(s+1),l.rotation.order="YZX",l.layers.enable(ut),e.group.add(l),d=>{const v=fr(d+f),p=(s?1-v:v)*(i.length-1),h=Math.min(i.length-2,Math.floor(p)),m=p-h,g=i[h],w=i[h+1];l.position.set(...g.map((M,C)=>M+(w[C]-M)*m)),l.rotation.y=Math.atan2(g[2]-w[2],w[0]-g[0]),c==="wagon"&&(l.rotation.z=Math.atan2(w[1]-g[1],Math.hypot(w[0]-g[0],w[2]-g[2])))}}));let n=0;e.move=(u,c)=>{n=c??n+u;for(const f of a)f(n+45)},e.move(0)}const dr=[[-670,-2370,95,485],[-664,-2476,32,456],[-724,-2600,34,430],[-803,-3897,90,580]];function Qr({paths:e,drop:t},r,o,a){for(const[f,i,s,l]of dr)if((r-f)**2+(o-i)**2<s*s&&a>l+t)return!0;const n=([f,i],s)=>{const l=w=>[0,1,2].map(M=>(f[w][M]+i[w][M])/2),d=l(0),v=l(f.length-1),p=v[0]-d[0],h=v[2]-d[2],m=p*p+h*h,g=((r-d[0])*p+(o-d[2])*h)/m;return g<-.03||g>s?null:{away:Math.abs((r-d[0])*h-(o-d[2])*p)/Math.sqrt(m),y:f[Math.round(Math.max(0,Math.min(1,g))*(f.length-1))][1]}},u=n(e.wagon,.66),c=n(e.cabin,1.01);return!!(u&&u.away<7.5||c&&c.away<9&&a>c.y-2)}const pr={suelo:"ground",cerca:"detail",medio:"near",lejos:"far",luz:"glow",marca:"mark"};function we(e,t){const r=new Uint8Array(e),o=4+new DataView(e).getUint32(0,!0);return JSON.parse(new TextDecoder().decode(r.subarray(4,o))).map(n=>{let u=o+n.o;const c=(h,m,g,w=0,M=1)=>{for(let C=0,b=0;C<n.n;C++){const y=r[u+C]|r[u+n.n+C]<<8;b=b+(y>>>1^-(y&1))&65535,h[m+C*g]=w+b*M}u+=2*n.n},f=(h,m,g)=>{for(let w=0,M=0;w<n.n;w++)M=M+r[u+w]&255,h[m+w*g]=M;u+=n.n},i=new Float32Array(n.n*3),s=new Float32Array(n.n*2),l=new Int8Array(n.n*4),d=new Uint8Array(n.n),v=[n.a[0],n.a[1]-t,n.a[2]];for(let h=0;h<3;h++)c(i,h,3,v[h],n.s[h]);for(let h=0;h<3;h++)f(l,h,4);for(let h=0;h<2;h++)c(s,h,2,0,n.u[h]);f(d,0,1);const p=n.n>65535?new Uint32Array(n.i):new Uint16Array(n.i);for(let h=0,m=0;h<n.i;h++){const g=r[u+h]|r[u+n.i+h]<<8|r[u+2*n.i+h]<<16;p[h]=m+=g>>>1^-(g&1)}return{tier:pr[n.t],sheet:n.k,stage:n.r,position:i,normal:l,uv:s,layer:d,index:p}})}const Bt={distance:"/circunvalar/cerros/lejos.bin",relief:"/circunvalar/cerros/relieve.bin",cuts:"/circunvalar/cerros/cortes.bin",hillWalls:"/circunvalar/cerros/choques.bin",hillTrees:"/circunvalar/cerros/arboles.bin",rosettes:"/circunvalar/cerros/frailejones.bin",cover:"/circunvalar/cerros/cobertura.bin"},xe=e=>Object.fromEntries(Object.entries(Bt).map(([t,r])=>[t,r.replace("/cerros/","/"+e+"/")])),st={norte:{...uo,files:xe("norte")},calera:{...lo,files:xe("calera")},septima:{...io,files:xe("septima")},yerbabuena:{...co,files:xe("yerbabuena")},tocancipa:{...so,files:xe("tocancipa")}},hr=e=>st[e.land]?.files??Bt,mr=1e3,bt=(e,t,r)=>Math.max(t-e,e-r,0);function vr(e,t){const r={};for(const[u,c]of Object.entries(st[e.land]?.tiles??jo)){const[f,i]=u.split("_").map(Number);t.spots.some(([s,l])=>Math.hypot(bt(s,f*1024,f*1024+1024),bt(l,i*1024,i*1024+1024))<mr)&&(r["tile"+u]=c)}if(e.land)return{need:r,bands:[],closest:1/0,lights:!1};const o=[ft("S"),ft("N")],a=new Set;let n=1/0;for(const{x:u,z:c}of o)for(let f=0;f<u.length;f+=60)for(const[i,s]of t.spots){const l=Math.hypot(u[f]-i,c[f]-s);n=Math.min(n,l),l<1300&&a.add(Math.floor(c[f]/1024))}return{need:r,bands:Ct.filter(u=>a.has(u)),closest:n,lights:!!Ke(e).street}}const fe=(e,t)=>{const r=new Int32Array(e),o=r.length/t;return Array.from({length:t},(a,n)=>r.subarray(n*o,(n+1)*o))},Le=(e,t)=>{const r=new Set(t);return e.map(o=>o.filter((a,n)=>!r.has(n)))},he=(e,t)=>e?t.map((r,o)=>{const a=new Int32Array(r.length+e[o].length);return a.set(e[o]),a.set(r,e[o].length),a}):t;function xt(e,{x:t,z:r,step:o,nx:a,nz:n},u){const c=new Uint16Array(e);if(c.length!==a*n)throw Error("Missing terrain heights");const f=(i,s)=>{const l=Math.max(0,Math.min(a-1,(i-t)/o)),d=Math.max(0,Math.min(n-1,(s-r)/o)),v=Math.min(Math.floor(l),a-2),p=Math.min(Math.floor(d),n-2),h=v+p*a,m=l-v,g=d-p;return((c[h]*(1-m)+c[h+1]*m)*(1-g)+(c[h+a]*(1-m)+c[h+a+1]*m)*g)*.125-u};return f.covers=(i,s)=>i>t&&i<t+(a-1)*o&&s>r&&s<r+(n-1)*o,f}function Ht(e,t){if(!t)return e;const r=new Set,{index:o}=e;let a=0;for(const n of t)r.add(a+=n);return e.index=o.filter((n,u)=>!r.has(Math.floor(u/3))),e}function gr(e,t,r){if(!r[e.sheet])return e;const{position:o,uv:a}=e;if(e.sheet.startsWith("l-")&&r.lejos){const i=[0,1,2].map(s=>o[s]);t.distance(i[0],i[2])>3600&&(e.sheet="lejos")}const[,n,u,c,f]=r[e.sheet];for(let i=0;i<a.length/2;i++)a[2*i]=(o[3*i]-n)/c,a[2*i+1]=(o[3*i+2]-u)/f;return e}function br(e,t,r){const{datum:o}=t,a=st[t.land],n=JSON.parse(new TextDecoder().decode(e.cuts)),u=xt(e.relief,a?.relief??Io,o),c=e.hills&&xt(e.hills,tt.far,o),f=(i,s)=>c&&!u.covers(i,s)?c(i,s):u(i,s);return Object.assign(f,{datum:o,route:r,stageIndex:-1,hills:e.shrines&&It(e.shrines,o),cover:Go(e.cover,a?.cover),wild:!0}),f.stand=(i,s)=>f.cover(i,s)===W.wood?1:0,f.meshes=Object.entries(e).flatMap(([i,s])=>{if(i.startsWith("tile")||i==="distance")return we(s,o).filter(d=>d.position.length).map(d=>gr(d,r,a?.photographs??Vo));if(i!=="far"&&i!=="glow"&&!/^-?\d+$/.test(i))return[];const l=Object.fromEntries(n[i]??[]);return we(s,o).map((d,v)=>Ht(d,l[v])).filter(d=>d.index.length)}),f.walls=he(e.walls&&Le(fe(e.walls,8),n.choques),fe(e.hillWalls,8)),e.fences&&(f.walls=he(f.walls,fe(e.fences,8))),f.trees=he(e.trees&&Le(fe(e.trees,6),n.arboles),fe(e.hillTrees,6)),f.rosettes=fe(e.rosettes,6),f}const Ge={"-4":"/circunvalar/pista/z-4.bin","-3":"/circunvalar/pista/z-3.bin","-2":"/circunvalar/pista/z-2.bin","-1":"/circunvalar/pista/z-1.bin",0:"/circunvalar/pista/z0.bin",1:"/circunvalar/pista/z1.bin",2:"/circunvalar/pista/z2.bin",3:"/circunvalar/pista/z3.bin",4:"/circunvalar/pista/z4.bin",5:"/circunvalar/pista/z5.bin",far:"/circunvalar/pista/lejos.bin",marks:"/circunvalar/pista/marcas.bin",glow:"/circunvalar/pista/luces.bin",walls:"/circunvalar/pista/choques.bin",trees:"/circunvalar/pista/arboles.bin",fences:"/circunvalar/cercas.bin",truck:"/circunvalar/camabaja.bin",shrines:"/circunvalar/cerros.bin",hills:"/circunvalar/far.bin",land:"/circunvalar/land.bin",mouth:"/circunvalar/cerros/boca.bin",mouthCuts:"/circunvalar/cerros/boca-cortes.bin"},_t={x:413,z:-3287},xr=e=>!["hills","land"].includes(e);function _r(e,t){const{x:r,z:o,step:a,nx:n,nz:u}=tt.far;if(e.byteLength!==n*u*2)throw Error("Missing terrain heights");const c=new Uint16Array(e);return(f,i)=>{const s=oe((f-r)/a,0,n-1),l=oe((i-o)/a,0,u-1),d=Math.min(Math.floor(s),n-2),v=Math.min(Math.floor(l),u-2),p=d+v*n;return ue(ue(c[p],c[p+1],s-d),ue(c[p+n],c[p+n+1],s-d),l-v)*.125-t}}function ct(e){const t=[];for(let a=-200;a<=e.length+200;a+=32){const{x:n,z:u}=e.sample(a);t.push([n,u])}const r=t.map(a=>a[0]),o=t.map(a=>a[1]);return{spots:t,bounds:[Math.min(...r),Math.max(...r),Math.min(...o),Math.max(...o)],distance(a,n){let u=1/0;for(const[c,f]of t)u=Math.min(u,(a-c)**2+(n-f)**2);return Math.sqrt(u)}}}function wr(e){const t=ct(e),[,,r,o]=t.bounds;if(e.hills){const{need:c,bands:f,closest:i,lights:s}=vr(e,t),l=[...f,...f.length?["walls","trees","hills"]:[],...i<5500?["far","shrines",...s?["glow"]:[]]:[]];return{...c,...hr(e),...e.land?{}:{fences:Ge.fences},...pt(e,!!Ke(e).street,e.land?0:i),...Object.fromEntries(l.map(d=>[d,Ge[d]]))}}const a=Ct.filter(c=>c*1024<o+1300&&(c+1)*1024>r-1300),n=Ke(e).street?["glow"]:[];return{...pt(e,n.length),...Object.fromEntries([...a,...n,...cr(t)?["truck"]:[],...t.distance(_t.x,_t.z)<900?["mouth","mouthCuts"]:[],"far","shrines","marks","walls","fences","trees","hills","land"].map(c=>[c,Ge[c]]))}}const yr=e=>new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),_e=new Map;async function Zr(e){const t=Object.entries(wr(e)),r=await Promise.all(t.map(async([o,a])=>{_e.has(a)||_e.set(a,kt(a,"Terrain unavailable for Av. Circunvalar"));try{const n=await _e.get(a);return fo&&_e.delete(a),[o,xr(o)?await yr(n):n]}catch(n){throw _e.delete(a),n}}));return zr(Object.fromEntries(r),e)}const Ee=(e,t)=>{const r=new Int32Array(e),o=r.length/t;return Array.from({length:t},(a,n)=>r.subarray(n*o,(n+1)*o))};function zr(e,t){const{horizonGround:r,horizonTowers:o,horizonLights:a,...n}=e,u=t.hills?br(n,t,ct(t)):Mr(n,t);return u.horizon=mo(e,t),u}function Mr({hills:e,land:t,far:r,marks:o,walls:a,fences:n,trees:u,truck:c,shrines:f,mouth:i,mouthCuts:s,...l},d){const v=d.datum+(dt[Be(d)]??0),p=_r(e,d.datum);p.datum=v,p.stageIndex=Object.keys(dt).indexOf(Be(d));const h=s?JSON.parse(new TextDecoder().decode(s)):{};p.meshes=Object.entries({...l,far:r}).flatMap(([y,x])=>{const _=Object.fromEntries(h[y]??[]);return we(x,v).map((z,k)=>Ht(z,_[k])).filter(z=>z.index.length)}),i&&p.meshes.push(...we(i,v)),p.meshes.push(...we(o,v).filter(y=>y.stage===Be(d))),p.truck=c&&lr(c,v),p.hills=f&&It(f,v),p.walls=Ee(a,8),p.trees=Ee(u,6),s&&(p.walls=he(Le(p.walls,h.choques),h.mas_choques.map(y=>Int32Array.from(y))),p.trees=he(Le(p.trees,h.arboles),h.mas_arboles.map(y=>Int32Array.from(y)))),p.walls=he(p.walls,Ee(n,8)),p.route=ct(d);const m=new Uint8Array(t),{x:g,z:w,step:M,nx:C,nz:b}=tt.land;return p.stand=(y,x)=>{const _=Math.floor((y-g)/M),z=Math.floor((x-w)/M);if(_<0||z<0||_>=C||z>=b)return 0;const k=2*(_+z*C);return ae(.67,.84,m[k]/255)*(1-ae(.34,.47,m[k+1]/255))},p}export{Ir as A,Nr as B,Fr as C,Tr as D,Vr as E,Fo as F,Pr as G,Hr as H,Or as I,Er as J,Ar as K,Zr as L,Lr as M,Sr as N,He as O,Io as P,Bt as Q,yr as R,st as S,qr as a,Rr as b,Vo as c,Ft as d,Dt as e,W as f,Cr as g,Yr as h,Xr as i,Qr as j,Re as k,jr as l,Wr as m,Ho as n,Gr as o,me as p,Dr as q,nt as r,Ne as s,Kr as t,Jr as u,Nt as v,at as w,Br as x,$r as y,Ur as z};
