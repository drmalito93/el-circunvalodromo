import{v as ze,aS as W,T as Or,S as _r,_ as ve,M as ye,x as $r,u as Ye,be as Pe,d as qr,A as Rr,aQ as Wr,e as xr,bi as Gr,ab as Er,cn as Yr,ad as Kr,w as Te,aT as Jr,am as wr,k as ge,aU as Ue,i as Me,c as yr,bP as Qr,V as pe,a3 as te,a6 as ue,z as Q,ai as ke,j as zr,co as Xr,aN as Mr,p as Qe,n as kr,a7 as be,ag as R,a4 as ae,ah as Y,af as Xe,a0 as oe,y as ce,a5 as Zr,I as eo,Q as ro,aD as Sr,s as oo,r as He,C as to,aj as ir,cp as ao,cq as no,cr as so,cs as co,ct as io,cl as lr,bo as Ke,cu as Ar,ck as Ze,cv as ur,cw as Be}from"./index-Daav_Fds.js";const lo={bogota:{horizonGround:"/circunvalar/horizonte/bogota-suelo.bin",horizonTowers:"/circunvalar/horizonte/bogota-torres.bin",horizonLights:"/circunvalar/horizonte/bogota-luces.bin"},septima:{horizonGround:"/circunvalar/horizonte/septima-suelo.bin",horizonTowers:"/circunvalar/horizonte/septima-torres.bin",horizonLights:"/circunvalar/horizonte/septima-luces.bin"}},uo={bogota:[488228725e-2-4888e3,204e4-206936998e-2,5e4,7e4],septima:[-2500,-45e3,5e4,7e4]},Oe=6e4,Cr=e=>e.land==="septima"?"septima":e.andes&&!e.land?"bogota":null;function fr(e,r,t=0){const o=Cr(e);if(!o||t>9e3)return{};const{horizonLights:a,...n}=lo[o];return r?{...n,horizonLights:a}:n}function $e(e,r){const t=new DataView(e),o=4+t.getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,o-4)));let n=o;return[a,...r.map(([u,l,f=1])=>{const c=new u(e,n,a[l]*f);return n+=Math.ceil(c.byteLength/4)*4,c})]}function fo(e,r){if(!e.horizonGround)return null;const t=[[Int16Array,"n"],[Int16Array,"n"],[Uint16Array,"n"]],o=a=>Array(a).fill([Uint8Array,"n"]);return{land:Cr(r),ground:$e(e.horizonGround,[...t,[Uint16Array,"f",3]]),towers:$e(e.horizonTowers,[...t,...o(5)]),lights:e.horizonLights&&$e(e.horizonLights,[...t,...o(1)])}}const _t=(e,r)=>!r||e.density>6e-4?e.density:Math.min(e.density,e.night?3e-4:24e-5),po=e=>e.density>6e-4?1.7/e.density:e.night?9500:8600,Dr=`uniform float airReach;
float airVeil(float d){return .975*(1.-exp(-pow(d/airReach,1.2)));}
`,Fr=e=>({value:po(e)});function Tr(e,r){e.uniforms.airReach=Fr(r.climate),e.fragmentShader=Dr+e.fragmentShader.replace("#include <fog_fragment>",`#ifdef USE_FOG
 gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,airVeil(vFogDepth));
#endif`)}const er=([,e,r,t],o)=>{const a=new Float32Array(e.length*3);for(let n=0;n<e.length;n++)a[3*n]=2*e[n],a[3*n+1]=t[n]/8-o,a[3*n+2]=2*r[n];return a},rr=e=>new Gr().setFromArray(e).getBoundingSphere(new Er);function ho(e,{land:r,ground:t}){const o=new ze,a=er(t,e.survey.datum),n=new Float32Array(a.length/3*2),[u,l,f,c]=uo[r];let s=t[4];if(e.track.hills&&r==="bogota"){const h=v=>a[3*v]<700&&a[3*v+2]>-12e3&&a[3*v+2]<7500,m=[];for(let v=0;v<s.length;v+=3)h(s[v])&&h(s[v+1])&&h(s[v+2])||m.push(s[v],s[v+1],s[v+2]);s=new Uint16Array(m);for(let v=0;v<a.length/3;v++)h(v)&&(a[3*v+1]-=18)}for(let h=0;h<a.length/3;h++)n[2*h]=(a[3*h]-u)/f,n[2*h+1]=(a[3*h+2]-l)/c;o.setAttribute("position",new W(a,3)),o.setAttribute("uv",new W(n,2)),o.setIndex(new W(s,1)),o.computeVertexNormals(),o.boundingSphere=rr(a);const i=new Or(e.loader).load("/circunvalar/horizonte/sabana.webp");i.flipY=!1,i.colorSpace=_r,i.anisotropy=8;const p=new ve({map:i});p.color.setScalar(1.9);const g=e.climate.street||0;p.onBeforeCompile=h=>{Tr(h,e),h.uniforms.street={value:g},h.fragmentShader=`uniform float street;
`+h.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      float built=smoothstep(.10,.22,dot(sampledDiffuseColor.rgb,vec3(.3,.5,.2)))*(1.-smoothstep(.0,.035,sampledDiffuseColor.g-sampledDiffuseColor.r));
      diffuseColor.rgb*=mix(1.,.72,built);
      // Quarries and greenhouses, not snow.
      diffuseColor.rgb/=1.+1.5*max(0.,dot(diffuseColor.rgb,vec3(.3,.6,.1))-.16);`).replace("#include <opaque_fragment>",`outgoingLight+=built*street*vec3(.05,.03,.014);
      #include <opaque_fragment>`)};const d=new ye(o,p);return d.name="Horizon • plain",d.renderOrder=-21,d}function mo(){const e=[],r=[],t=[];for(const[a,n]of[[1,0],[0,1],[-1,0],[0,-1]]){const u=e.length/3;for(const[l,f]of[[-.5,0],[.5,0],[.5,1],[-.5,1]])e.push(a/2-n*l,f,n/2+a*l),r.push(a,0,n);t.push(u,u+2,u+1,u,u+3,u+2)}const o=e.length/3;return e.push(-.5,1,-.5,.5,1,-.5,.5,1,.5,-.5,1,.5),r.push(0,1,0,0,1,0,0,1,0,0,1,0),t.push(o,o+2,o+1,o,o+3,o+2),{p:e,n:r,index:t}}function vo(e,{towers:r}){const[,,,,t,o,a,n,u]=r,l=er(r,e.survey.datum);let f=[...t.keys()];e.textures!=="full"&&(f=f.filter(i=>a[i]>22));const c=new Map;for(const i of f){const p=Math.floor(l[3*i+2]/5e3);c.has(p)||c.set(p,[]),c.get(p).push(i)}const s=go(e);return[...c.values()].map(i=>{const p=new $r,{p:g,n:d,index:h}=mo();p.setAttribute("position",new Ye(g,3)),p.setAttribute("normal",new Ye(d,3)),p.setIndex(h),p.setAttribute("place",new Pe(Float32Array.from(i.flatMap(v=>[l[3*v],l[3*v+1],l[3*v+2]])),3)),p.setAttribute("size",new Pe(Uint8Array.from(i.flatMap(v=>[t[v],a[v],o[v],n[v]])),4)),p.setAttribute("look",new Pe(Uint8Array.from(i.map(v=>u[v])),1)),p.instanceCount=i.length,p.boundingSphere=rr(i.flatMap(v=>[l[3*v],l[3*v+1],l[3*v+2]])),p.boundingSphere.radius+=200;const m=new ye(p,s);return m.name="Horizon • towers",m.renderOrder=-20,m})}function go(e){const r=new ve;return r.onBeforeCompile=t=>{Tr(t,e),t.uniforms.street={value:e.climate.street||0},t.vertexShader=`attribute vec3 place;attribute vec4 size;attribute float look;varying vec3 vWall;varying vec3 vSort;
`+t.vertexShader.replace("#include <beginnormal_vertex>",`
        float turn=size.w*.0122718,ct=cos(turn),st=sin(turn);
        vec3 objectNormal=vec3(normal.x*ct-normal.z*st,normal.y,normal.x*st+normal.z*ct);`).replace("#include <begin_vertex>",`
        vec3 shape=position*size.xyz;
        vec3 transformed=place+vec3(shape.x*ct-shape.z*st,shape.y,shape.x*st+shape.z*ct);
        vWall=vec3(abs(normal.x)>.5?shape.z:shape.x,normal.y>.5?shape.z:shape.y,normal.y);
        vSort=vec3(floor(look/32.),mod(look,32.)/31.,fract(sin(dot(place.xz,vec2(.0127,.0311)))*437.5));`),t.fragmentShader=`uniform float street;varying vec3 vWall;varying vec3 vSort;
float pick(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
`+t.fragmentShader.replace("#include <map_fragment>",`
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
        #include <opaque_fragment>`)},r}function bo(e,{lights:r}){const t=new ze,o=er(r,e.survey.datum);t.setAttribute("position",new W(o,3)),t.setAttribute("look",new W(r[4],1)),t.boundingSphere=rr(o);const a=new qr({uniforms:{airReach:Fr(e.climate),power:{value:e.climate.street},pixels:{value:1080}},transparent:!0,depthWrite:!1,blending:Rr,vertexShader:`${Dr}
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
      }`}),n=new Wr(t,a),u=new xr;return n.name="Horizon • lights",n.onBeforeRender=l=>{const f=l.getRenderTarget();a.uniforms.pixels.value=f?f.height:l.getDrawingBufferSize(u).y,a.uniformsNeedUpdate=!0},n}function xt(e){const{horizon:r}=e.survey;if(r){e.put(ho(e,r),Oe,!0);for(const t of vo(e,r))e.put(t,Oe,!0);r.lights&&e.put(bo(e,r),Oe,!0),e.survey.horizon={land:r.land}}}function wt(e,r,t){const o=Yr[Kr(t).plants],a=r.position;return e.plantView?.set(a.x,a.y,a.z,o),o}function me(e,r,t,o,a,{cast:n=!1,receive:u=!0,taper:l}={}){const f=t.onBeforeCompile,c=t.customProgramCacheKey(),s=e.plantView??=new Te(0,0,0,1),i=t.transparent||t.alphaTest>0,p=l??(i?"":`
    transformed.y=transformed.y*stemCover-.19*(1.-stemCover);
  `);return t.onBeforeCompile=g=>{f.call(t,g),g.uniforms.plantView={value:s},g.uniforms.plantRange={value:o},g.vertexShader=`
      uniform vec4 plantView;
      uniform float plantRange;
      varying float stemCover;
    `+g.vertexShader.replace("#include <project_vertex>",`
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
    `),i&&(g.fragmentShader=`varying float stemCover;
`+g.fragmentShader.replace("#include <alphatest_fragment>",`
          diffuseColor.a*=stemCover;
          #include <alphatest_fragment>
        `))},t.customProgramCacheKey=()=>c+"-rooted"+p,t.userData.rooted=!0,new Jr(e,r,t,o,a,n,u)}function yt(e){const[r,t,o]=wr(e.track),a=-r/t,n=-o/t,u=e.group.children.filter(b=>b.userData.rockShadow);if(!u.length)return;let l=1/0,f=1/0,c=-1/0,s=-1/0,i=1/0,p=-1/0;const g=[];for(const{geometry:b}of u){const y=b.attributes.position.array,x=new Float32Array(y.length);for(let w=0;w<y.length;w+=3){const z=y[w+1],k=y[w]+z*a,A=y[w+2]+z*n;x[w]=k,x[w+1]=A,x[w+2]=z,l=Math.min(l,k),f=Math.min(f,A),c=Math.max(c,k),s=Math.max(s,A),i=Math.min(i,z),p=Math.max(p,z)}g.push({light:x,index:b.index.array})}l=Math.floor(l)-3,f=Math.floor(f)-3;const d=Math.min(1.33,4096/Math.max(c-l+4,s-f+4)),h=Math.ceil((c-l+3)*d),m=Math.ceil((s-f+3)*d);i=Math.floor(i)-4;const v=255/(p-i),_=new Uint8Array(h*m);for(const{light:b,index:y}of g){for(let x=0;x<b.length;x+=3)b[x]=(b[x]-l)*d-.5,b[x+1]=(b[x+1]-f)*d-.5,b[x+2]=(b[x+2]-i)*v;for(let x=0;x<y.length;x+=3){const w=3*y[x],z=3*y[x+1],k=3*y[x+2],A=b[w],C=b[w+1],D=b[w+2],F=Math.ceil(Math.min(A,b[z],b[k])),T=Math.floor(Math.max(A,b[z],b[k])),L=Math.ceil(Math.min(C,b[z+1],b[k+1])),V=Math.floor(Math.max(C,b[z+1],b[k+1]));if(F>T||L>V)continue;const I=b[z]-A,j=b[z+1]-C,P=b[k]-A,N=b[k+1]-C,U=I*N-j*P;if(Math.abs(U)<1e-7)continue;const B=N/U,H=-P/U,q=-j/U,X=I/U,K=b[z+2]-D,J=b[k+2]-D;for(let $=L;$<=V;$++){let re=(F-A)*B+($-C)*H,Z=(F-A)*q+($-C)*X;for(let ee=F,E=$*h+ee;ee<=T;ee++,re+=B,Z+=q,E++){if(re<0||Z<0||re+Z>1)continue;const ne=Math.round(D+re*K+Z*J);ne>_[E]&&(_[E]=ne)}}}}const M=new ge(_,h,m,Ue);M.name="Hășmaș • solar elevation",M.magFilter=M.minFilter=Me,M.needsUpdate=!0;function S(b,y,x){const w=Math.floor((b+y*a-l)*d),z=Math.floor((x+y*n-f)*d);return w>=0&&w<h&&z>=0&&z<m&&_[z*h+w]>(y+2-i)*v}return e.scarp={map:M,shade:S,uniforms:{scarpDepth:{value:M},scarpFrame:{value:new Te(l,f,d/h,d/m)},scarpRay:{value:new Te(a,n,i,255/v)}}},e.scarp}function _o(e,r){r.scarp&&(Object.assign(e.uniforms,r.scarp.uniforms),e.fragmentShader=`
    uniform sampler2D scarpDepth;
    uniform vec4 scarpFrame,scarpRay;
  `+e.fragmentShader.replace("reflectedLight.indirectDiffuse*=1.-loss.r",`
      vec2 scarpUV=(inWood.xz+scarpRay.xy*inWood.y-scarpFrame.xy)*scarpFrame.zw;
      float blocker=scarpRay.z+texture2D(scarpDepth,scarpUV).r*scarpRay.w;
      float rockShade=smoothstep(.88,3.8,blocker-inWood.y);
      loss.g=max(loss.g,.97*rockShade);
      reflectedLight.indirectDiffuse*=1.-loss.r`))}const se=512;function de(e,r,t,o,a,n,u){const l=n/Math.max(.01,Math.hypot(o-r,a-t)),f=(a-t)*l,c=(r-o)*l;e.fillStyle=u,e.beginPath(),e.moveTo(r-f,t-c),e.lineTo(r+f,t+c),e.lineTo(o,a),e.fill()}function Ae(e,r=1,t=1,o=1){return`rgb(${Math.round(e*r)},${Math.round(e*t)},${Math.round(e*o)})`}function xo(e,r){return yr(120,176,t=>{de(t,60,172,60,14,2.2,"#674f39");for(let o=0;o<2;o++){const a=o?1:-1,n=r?7:13;for(let u=0;u<n;u++){const l=(u+e()*.7)/n,f=(.46+.47*e())*Math.sqrt(1-l*l),c=170-l*141,s=60+a*f*(r?42:55),i=c-14-e()*(r?19:35),p=111+67*l+52*e();if(de(t,60,c,s,i,r?1.26:1.75,Ae(p*.59,.87,.82,.59)),r){const g=e()*2.2-.91,d=(7+10*e())*(1.18-.37*l),h=d*(.23+.46*e());t.save(),t.translate(s,i),t.rotate(a*g),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(h*1.1,-.08*d,h,-1.03*d,0,-1.63*d),t.lineTo(0,0),t.fillStyle=Ae(p,.89,1,.65),t.fill(),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-h*1.23,-.17*d,-h,-1.15*d,0,-1.63*d),t.fillStyle=Ae(p*(.65+.48*e()),.94,1,.57),t.fill(),t.restore()}else for(let g=0;g<14;g++){const d=g/14,h=ue(60,s,d),m=ue(c,i,d),v=g%2?-1:1,_=4+e()*8;de(t,h,m,h+a*_*(.88+.67*v),m-_*(.82-.61*v),1.21+e()*.82,Ae(p*(.65+.59*e()),.85,.98,.89))}}}},!1).image}let qe;function zt(){if(!qe){const r=Q(3765),t=Array.from({length:14},(o,a)=>xo(r,a>=7));qe=yr(4*se,2*se,o=>{for(let a=0;a<8;a++){const n=a>3;o.save(),o.translate(a%4*se+se/2,Math.floor(a/4)*se),o.beginPath(),o.rect(-se/2+5,5,se-10,se-10),o.clip();const u=(r()-.5)*68,l=s=>u*(s*s-.35*s),f=s=>505-446*s;for(let s=0;s<12;s++){const i=s/12,p=i+1/12;de(o,l(i),f(i),l(p+.076),f(p+.076),(n?5:7)*(1-i)+1.4,"#695545")}const c=n?13:18;for(let s=0;s<2;s++)for(let i=0;i<c;i++){if(s&&r()<.32)continue;const p=(i+.62*r())/c,g=i%2?1:-1,d=n?.74+.26*Math.sin(p*3.1):.53+.48*Math.cos(2.07*p-.57),h=g*(166-76*s)*(.39+.72*r())*d,m=l(p),v=f(p),_=m+h,M=v-(n?83:43)*(.52+.9*r())-25*p,S=(n?-.16:.18)*(M-v),b=z=>[ue(m,_,z),ue(v,M,z)+4*z*(1-z)*S],[y,x]=b(.5);de(o,m,v,y,x,2.7,"#53452e"),de(o,y,x,_,M,1.7,"#776548");const w=n?3:5;for(let z=0;z<=w;z++){const k=z%2?-1:1,A=(z+r()*.72)/w,[C,D]=b(A),F=(n?101:86)*(.55+.55*r())*(1.09-.39*A),T=F*(n?.72:.46+r()*.22),L=t[(n?7:0)+Math.floor(r()*7)],V=g*(Math.atan2(Math.abs(h),v-M)+k*(.22+.86*r()));o.save(),o.translate(C,D),o.rotate(V),o.drawImage(L,-T*.5,-F*.96,T,F),o.restore()}}o.restore()}},!1).image}const e=new Qr(qe);return e.colorSpace=_r,e.anisotropy=1,e}const Lr=[[.47,.127,1,71],[.27,.158,1,82],[.6,.105,1,57],[.09,.195,1,70],[.38,.27,.87,18],[.34,.32,.86,18],[.23,.28,.87,16],[.054,.44,.77,11]];function Mt(e){const r=Q(3601+e*7919),t=e<4,o=e===7,[a,n,u,l]=Lr[e],f={pos:[],uv:[],col:[],idx:[]},c={pos:[],uv:[],col:[],idx:[]},s=t?.0082:o?.0048:.0087,i=pe,p=new i(0,1,0),g=(r()-.47)*(t?.03:.094);function d(x){return new i(g*x*x+Math.sin(9*x)*.0019*x,x,.007*x*Math.sin(6*x+.7))}function h(x,w,...z){for(let k=0;k<w;k++)x.push(...z)}function m(x,w,z,k,A,C,D,F=0,T=1){const{pos:L,uv:V,col:I,idx:j}=f,P=L.length/3,N=w.clone().sub(x).normalize(),U=new i().crossVectors(N,Math.abs(N.y)>.94?new i(0,0,1):p).normalize(),B=new i().crossVectors(N,U).normalize();for(let H=0;H<=A;H++){const q=H/A,X=te*q,K=U.clone().multiplyScalar(Math.cos(X)).addScaledVector(B,Math.sin(X)),J=1+Math.sin(4*X)*.089;for(const[$,re,Z,ee]of[[x,z,F,C],[w,k,T,D]])L.push(...$.clone().addScaledVector(K,re*J).toArray()),V.push(q,Z),h(I,1,ee,ee,ee);if(H){const $=P+2*H;j.push($-2,$,$-1),k&&j.push($-1,$,$+1)}}}function v(x,w,z,k,A,C,D,F,T=2){const{pos:L,uv:V,col:I,idx:j}=c,P=L.length/3,N=Math.floor(r()*4),U=Math.cos(w),B=Math.sin(w),H=Math.sin(C),q=Math.cos(C),X=z*(r()-.47)*.27;for(let K=0;K<=T;K++){const J=K/T,$=4*J*(1-J),re=X*$,Z=F*(t?.46+.69*J:.69+.44*J),ee=A*.5*(T===1?1:K===0?.81:K===T?.85:1.17);for(const E of[-1,1]){const ne=E*ee;L.push(x.x+U*z*J-B*(ne*q+re),x.y+J*k+$*D+ne*H,x.z+B*z*J+U*(ne*q+re)),V.push((N+.5+E*.49)/4,(t?.5:0)+.005+J*.49);const le=Z*(1+E*H*.16);h(I,1,le,le,le)}if(K){const E=P+2*K;j.push(E-2,E-1,E,E-1,E+1,E)}}}let _=-.052,M=s*1.66,S=.24;const b=[.012,.045,.23,.55,.78,1];for(const x of b){const w=x*u,z=s*(1.005-x)**.81*(x<.04?1.45:1),k=.47+Math.min(x*9,.52)-.46*Math.min(1,Math.max(0,(w-a)/.24));m(d(_),d(w),M,z,8,S,k,_*7,w*7),M=z,_=w,S=k}if(t){for(let w=0;w<Math.floor(a*58);w++){const z=(.23+.94*r())*a,k=w*2.4+r()*.36,A=(.015+.057*r()**2)*(.54+z),C=d(z),D=C.clone().add(new i(Math.cos(k)*A,(r()-.68)*A,Math.sin(k)*A));if(m(C,D,9e-4+r()*.0013,0,3,.65,.82),A>.039){const F=C.clone().lerp(D,.57);m(F,F.clone().add(new i(Math.cos(k+.68)*.024,-.006,Math.sin(k+.68)*.024)),93e-5,0,3,.57,.84)}}const x=r()*te;for(let w=0;w<l;w++){const z=(w+r()*.81)/l,k=a+(1-a)*z,A=d(k),C=x+w*2.4+r()*.77,D=n*(.64+r()*.54)*(1-.91*z)**.71*(.8+.2*Math.sin(11*z+.2)),F=D*(-.56+.73*z+.49*(r()-.49)),T=D*(.49+r()*.49),L=(r()-.5)*1.5,V=(.75+.48*r())*(.72+.65*z),I=Math.cos(C),j=Math.sin(C),P=A.clone().add(new i(D*I*.66,F*.75-.09*D,j*D*.66));w%2===0&&z<.69&&m(A,P,D*.013,0,3,.33,.51),v(A,C,D,F,T,L,-D*.098,V);for(let N=-1;N<2;N+=2){const U=.16+r()*.43,B=A.clone().add(new i(U*D*I,U*F-D*.36*U*(1-U),U*D*j)),H=(.37+r()*.32)*D,q=H*(z*.56-.37-r()*.51);v(B,C+N*(.3+r()*.43),H,q,T*.72,N*(.61+r()*.86),0,V*(.63+r()*.49),1)}}}else for(let x=0;x<l;x++){const w=(x+r()*.63)/l,z=a+(u-a)*w,k=x*2.399+r()*.92,A=(.54+r()*.54)*Math.sqrt(1-.8*w**2),C=n*A,D=(.085+(o?.31:.18)*r())*(1-.46*w),F=d(z),T=F.clone().add(new i(.41*C*Math.cos(k),.48*D,.41*C*Math.sin(k))),L=F.clone().lerp(T,.38);L.y-=C*.088,L.x+=C*.042*Math.sin(k),m(F,L,s*(1-w*.51)*.61,s*.39,4,.54,.67),m(L,T,s*.39,s*.27,4,.67,.78);for(let V=-1;V<=1;V++){const I=k+V*(.58+r()*.81),j=(.37+.34*r())*C,P=T.clone().add(new i(j*Math.cos(I),D*(.41+.36*r()),j*Math.sin(I)));m(T,P,s*.27,s*.076,3,.58,.75);const N=(.76+.53*r())*(.63+.59*w)*(V===0?1.02:.96),U=(o?.228:.155)*(.73+.51*r());for(let B=-1;B<=1;B++){const H=I+B*(.75+r()*.76),q=P.clone().lerp(T,B===0?.67:.35),X=U*(.39+r()*.66),K=U*(.27+r()*.92-.58*Math.abs(B));v(q,H,X,K,U*(.77+.53*r()),(r()-.5)*2.77,.1*U,N*(.89+.31*r()))}(w>.36||o)&&v(P,I+Math.PI,.04,U*.88,U*.89,(r()-.5)*1.28,0,N,1)}}function y({pos:x,idx:w,col:z,uv:k}){return ke(x,w,z,k)}return{wood:y(f),crown:y(c),aspect:t?e===3?.56:.44:o?1.48:1.04}}const wo=[.51,.57,.65,.79,1.18,.89],yo=[.95,1.39,.53,.62,.45,1.25,.66,.46];function pr(e,r,t){const o=new DataView(e);let a=0;function n(){const l=o.getUint16(a,!0),f=o.getUint16(a+2,!0);a+=4;const c=new Float32Array(3*l),s=new Float32Array(2*l),i=new Float32Array(3*l);for(let d=0;d<l;d++,a+=12){const h=o.getUint16(a+10,!0)*1e-4;for(let m=0;m<3;m++)c[3*d+m]=o.getInt16(a+2*m,!0)/3e4,i[3*d+m]=h;s[2*d]=o.getInt16(a+6,!0)/4096,s[2*d+1]=o.getInt16(a+8,!0)/4096}const p=new Uint16Array(e,a,f);a+=2*f;const g=new ze;return g.setAttribute("position",new W(c,3)),g.setAttribute("color",new W(i,3)),g.setAttribute("uv",new W(s,2)),g.setIndex(new W(p,1)),g.computeVertexNormals(),g.computeBoundingSphere(),g}const u=r.map(l=>{const f=n(),c=n();let s=1;for(const i of c.index.array)s=Math.min(s,c.attributes.position.getY(i));return{aspect:l,foot:s,wood:f,crown:c,layered:!0,atlas:t}});if(a!==e.byteLength)throw Error("Malformed woodland geometry");return u}function zo(e,r){const t=pr(e,wo,0);return r&&t.push(...pr(r,yo,1)),t}const Mo=e=>e<4||e===5||e===8||e===9||e===10||e===13||e===15;let Re;async function kt(){return Re||(Re=await Promise.all(["/topography/crowns.bin","/topography/stand.bin"].map(e=>zr(e,"Missing woodland geometry")))),zo(...Re)}const ko=[[.31,.164],[.28,.19],[.31,.196],[.065,.219],[.32,.306],[.17,.264],[.26,.31],[.05,.462],[.16,.155],[.054,.185],[.37,.136],[.19,.364],[.31,.212],[.49,.084]];function St(e,r){const t=wr(e.track),o=-t[0]/t[1],a=-t[2]/t[1],n=[];let u=1/0,l=1/0,f=-1/0,c=-1/0;function s(b,y){u=Math.min(u,b),l=Math.min(l,y),f=Math.max(f,b),c=Math.max(c,y)}for(const b of r.values())for(const y of b)n.push(y),s(y.x,y.z);const i=e.buildings||[];for(const b of i)s(b.x,b.z);if(!n.length&&!i.length)return;const p=64;u=Math.floor(u)-p,l=Math.floor(l)-p;const g=Math.min(e.track.layby?3:1.75,4096/Math.max(f-u+p,c-l+p)),d=Math.ceil((f-u+p)*g),h=Math.ceil((c-l+p)*g),m=new Uint8Array(d*h*2);function v(b,y,x,w,z,k,A,C){if(x<=0)return;const D=g*w,F=g*z,T=x*g,L=(b-u)*g-.5+D*.5,V=(y-l)*g-.5+F*.5,I=Math.abs(D)*.5+T,j=Math.abs(F)*.5+T,P=Math.max(0,Math.ceil(L-I)),N=Math.min(d-1,Math.floor(L+I)),U=Math.max(0,Math.ceil(V-j)),B=Math.min(h-1,Math.floor(V+j)),H=D*D+F*F,q=1/(T*T),X=H?(q-1/(T+.5*Math.sqrt(H))**2)/H:0,K=q-X*D*D,J=q-X*F*F,$=-2*X*D*F,re=1/(1-C);for(let Z=U;Z<=B;Z++){const ee=Z-V,E=ee*$,ne=ee*ee*J;let le=2*(Z*d+P)+A;for(let Ve=P;Ve<=N;Ve++,le+=2){const sr=Ve-L,cr=ne+sr*(E+sr*K);if(cr>=1)continue;const Ie=Math.min(1,(1-cr)*re);m[le]+=Math.round((255-m[le])*k*Ie*Ie*(3-2*Ie))}}}for(const b of n){const{x:y,z:x,h:w,width:z,kind:k}=b,[A,C]=k===15?[.025,.62]:e.trees?.[k]?ko[k]:Lr[k===14?7:k],D=z*C,F=w<4,T=Mo(k);v(y,x,1.66*D+.39,0,0,F?.48:T?.38:.47,0,0),F||v(y,x,1.08+D*.42,0,0,.61,0,0);const L=w*(T?.88:.81),V=e.ground(y+o*L,x+a*L)-b.y,I=L/Math.min(1.95,Math.max(.69,1+V/L)),j=o*I,P=a*I,N=A*(T?.88:.85);F||v(y,x,.44,j*N,P*N,.44,1,.62);const U=y+N*j,B=x+N*P;v(U,B,D*(T?.99:1.16)+.29,j*(.87-N),P*(.87-N),T?.79:.86,1,.23),T&&v(y+.64*j,x+.64*P,.54*D+.19,.37*j,.37*P,.59,1,.14)}for(const b of e.rockFeet||[]){const y=Math.min(1,b.top/42);v(b.x,b.z,6+12*y,0,0,.135+.13*y,0,.07)}for(const{x:b,z:y,r:x}of i)v(b,y,x+2.7,0,0,.81,0,.17),v(b,y,x*.84,o*x,a*x,.95,1,.54);const _=new Te(u,l,g/d,g/h),M=new ge(m,d,h,Mr);M.magFilter=Me,M.minFilter=Qe,M.generateMipmaps=!0,M.needsUpdate=!0,M.name="Canopy • indirect and direct light loss";function S(b,y,x=0){const w=Math.floor((b-u)*g),z=Math.floor((y-l)*g);return w<0||z<0||w>=d||z>=h?0:m[2*(w+d*z)+x]/255}for(const b of n){const y=S(b.x,b.z),x=S(b.x,b.z,1);e.scarp?.shade(b.x,b.y+b.h*.68,b.z)&&b.pigment.multiplyScalar(.72),b.trunk.multiplyScalar(1.16-.46*y),b.pigment.multiplyScalar(b.h<4?1.19-.39*y-.26*x:1.11-.12*y)}return{map:M,frame:_,sample:S}}function Ne(e,r,t=1){r.canopy&&(Xr(e,r),e.uniforms.canopyCover={value:r.canopy.map},e.uniforms.canopyFrame={value:r.canopy.frame},e.fragmentShader=`
    uniform sampler2D canopyCover;
    uniform vec4 canopyFrame;
  `+e.fragmentShader.replace("#include <lights_fragment_end>",`
    #include <lights_fragment_end>
    vec3 inWood=cameraPosition-vViewPosition*mat3(viewMatrix);
    vec2 forestUV=(inWood.xz-canopyFrame.xy)*canopyFrame.zw;
    vec2 loss=texture2D(canopyCover,forestUV).rg*${t.toFixed(3)};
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
  `),_o(e,r))}function or(e){if(e.cloudField)return e.cloudField;const r=Q(9145),t=new Uint8Array(256*256);for(let a=0;a<t.length;a++)t[a]=Math.floor(r()*256);const o=new ge(t,256,256,Ue);return o.wrapS=o.wrapT=kr,o.magFilter=Me,o.minFilter=Qe,o.generateMipmaps=!0,o.needsUpdate=!0,e.cloudField=o}const So=`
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
`,Ao=`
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
`,Co=`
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
`,Do=`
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
`;function tr(e){if(!e.cover){const r=e.cover=new ge(e.survey.land,640,640,Mr);r.generateMipmaps=!0,r.minFilter=Qe,r.magFilter=Me,r.needsUpdate=!0}return e.cover}function At(e){const r=e.texture("/topography/balea-cirques.webp",!0);return r.flipY=!1,{cirques:{value:r},crevices:{value:e.texture("/ground/marble_cliff_02_diff.webp")},crevicesN:{value:e.texture("/ground/marble_cliff_02_nor_gl.webp",!0)},terraces:{value:e.texture("/ground/aerial_rocks_02_diff.webp")},heath:{value:e.texture("/ground/aerial_rocks_04_diff.webp")},heathN:{value:e.texture("/ground/aerial_rocks_04_nor_gl.webp",!0)},veins:{value:e.texture("/ground/rock_face_diff.webp")}}}function Ct(e,r,t){Object.assign(e.uniforms,t,{cover:{value:tr(r)},field:{value:or(r)},atmosphericLight:{value:r.scene.fog.color}}),e.fragmentShader=So+e.fragmentShader.replace("#include <map_fragment>",Ao).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",Co).replace("#include <opaque_fragment>",Do).replace("#include <fog_fragment>","")}const Dt={a:{from:48,names:["monte","paramo","hojarasca","roca","roca_clara","asfalto_choachi","asfalto_liso","asfalto_gris","destapado","destapado_pasto","grava","roca_via","cemento_huella","cemento_piedra","losa_calera","cantera"],page:"/circunvalar/cerros/a3.webp"},b:{from:128,names:["strada_galv","strada_metal","pal_ext","reductor","corteza_clara","tela_verde","concreto_lanzado","anden_calera","arenisca","laja_gris","laja_verde","laja_morada","tabla_roja","pintura_vieja","piedra_rosa","letreros"],page:"/circunvalar/cerros/b2.webp"},c:{from:32,names:["hojarasca_via","charco","malla_verde","firmas"],page:"/circunvalar/cerros/c1.webp"}},Fo={"-10_-7":"/circunvalar/cerros/z--10_-7.bin","-10_-8":"/circunvalar/cerros/z--10_-8.bin","-11_-7":"/circunvalar/cerros/z--11_-7.bin","-11_-8":"/circunvalar/cerros/z--11_-8.bin","-12_-7":"/circunvalar/cerros/z--12_-7.bin","-12_-8":"/circunvalar/cerros/z--12_-8.bin","-13_-8":"/circunvalar/cerros/z--13_-8.bin","-13_-9":"/circunvalar/cerros/z--13_-9.bin","-14_-11":"/circunvalar/cerros/z--14_-11.bin","-14_-7":"/circunvalar/cerros/z--14_-7.bin","-14_-8":"/circunvalar/cerros/z--14_-8.bin","-14_-9":"/circunvalar/cerros/z--14_-9.bin","-15_-10":"/circunvalar/cerros/z--15_-10.bin","-15_-11":"/circunvalar/cerros/z--15_-11.bin","-15_-12":"/circunvalar/cerros/z--15_-12.bin","-15_-8":"/circunvalar/cerros/z--15_-8.bin","-15_-9":"/circunvalar/cerros/z--15_-9.bin","-1_-1":"/circunvalar/cerros/z--1_-1.bin","-1_-2":"/circunvalar/cerros/z--1_-2.bin","-1_-3":"/circunvalar/cerros/z--1_-3.bin","-1_-4":"/circunvalar/cerros/z--1_-4.bin","-1_-5":"/circunvalar/cerros/z--1_-5.bin","-1_0":"/circunvalar/cerros/z--1_0.bin","-1_1":"/circunvalar/cerros/z--1_1.bin","-1_2":"/circunvalar/cerros/z--1_2.bin","-2_-2":"/circunvalar/cerros/z--2_-2.bin","-2_-3":"/circunvalar/cerros/z--2_-3.bin","-2_-4":"/circunvalar/cerros/z--2_-4.bin","-2_-5":"/circunvalar/cerros/z--2_-5.bin","-2_1":"/circunvalar/cerros/z--2_1.bin","-2_2":"/circunvalar/cerros/z--2_2.bin","-2_3":"/circunvalar/cerros/z--2_3.bin","-2_4":"/circunvalar/cerros/z--2_4.bin","-2_5":"/circunvalar/cerros/z--2_5.bin","-3_-2":"/circunvalar/cerros/z--3_-2.bin","-3_-4":"/circunvalar/cerros/z--3_-4.bin","-3_-5":"/circunvalar/cerros/z--3_-5.bin","-3_4":"/circunvalar/cerros/z--3_4.bin","-3_5":"/circunvalar/cerros/z--3_5.bin","-4_-1":"/circunvalar/cerros/z--4_-1.bin","-4_-2":"/circunvalar/cerros/z--4_-2.bin","-4_-3":"/circunvalar/cerros/z--4_-3.bin","-4_-4":"/circunvalar/cerros/z--4_-4.bin","-4_-5":"/circunvalar/cerros/z--4_-5.bin","-4_-6":"/circunvalar/cerros/z--4_-6.bin","-4_5":"/circunvalar/cerros/z--4_5.bin","-5_-1":"/circunvalar/cerros/z--5_-1.bin","-5_-2":"/circunvalar/cerros/z--5_-2.bin","-5_-3":"/circunvalar/cerros/z--5_-3.bin","-5_-5":"/circunvalar/cerros/z--5_-5.bin","-5_-6":"/circunvalar/cerros/z--5_-6.bin","-5_-7":"/circunvalar/cerros/z--5_-7.bin","-5_0":"/circunvalar/cerros/z--5_0.bin","-5_4":"/circunvalar/cerros/z--5_4.bin","-5_5":"/circunvalar/cerros/z--5_5.bin","-6_-1":"/circunvalar/cerros/z--6_-1.bin","-6_-2":"/circunvalar/cerros/z--6_-2.bin","-6_-6":"/circunvalar/cerros/z--6_-6.bin","-6_-7":"/circunvalar/cerros/z--6_-7.bin","-6_0":"/circunvalar/cerros/z--6_0.bin","-6_1":"/circunvalar/cerros/z--6_1.bin","-6_2":"/circunvalar/cerros/z--6_2.bin","-6_3":"/circunvalar/cerros/z--6_3.bin","-6_4":"/circunvalar/cerros/z--6_4.bin","-7_-1":"/circunvalar/cerros/z--7_-1.bin","-7_-2":"/circunvalar/cerros/z--7_-2.bin","-7_-3":"/circunvalar/cerros/z--7_-3.bin","-7_-4":"/circunvalar/cerros/z--7_-4.bin","-7_-5":"/circunvalar/cerros/z--7_-5.bin","-7_-6":"/circunvalar/cerros/z--7_-6.bin","-7_-7":"/circunvalar/cerros/z--7_-7.bin","-7_-8":"/circunvalar/cerros/z--7_-8.bin","-7_0":"/circunvalar/cerros/z--7_0.bin","-7_3":"/circunvalar/cerros/z--7_3.bin","-7_4":"/circunvalar/cerros/z--7_4.bin","-8_-1":"/circunvalar/cerros/z--8_-1.bin","-8_-2":"/circunvalar/cerros/z--8_-2.bin","-8_-3":"/circunvalar/cerros/z--8_-3.bin","-8_-4":"/circunvalar/cerros/z--8_-4.bin","-8_-5":"/circunvalar/cerros/z--8_-5.bin","-8_-6":"/circunvalar/cerros/z--8_-6.bin","-8_-7":"/circunvalar/cerros/z--8_-7.bin","-8_-8":"/circunvalar/cerros/z--8_-8.bin","-8_0":"/circunvalar/cerros/z--8_0.bin","-9_-7":"/circunvalar/cerros/z--9_-7.bin","-9_-8":"/circunvalar/cerros/z--9_-8.bin","0_-1":"/circunvalar/cerros/z-0_-1.bin","0_-2":"/circunvalar/cerros/z-0_-2.bin","0_-3":"/circunvalar/cerros/z-0_-3.bin","0_-4":"/circunvalar/cerros/z-0_-4.bin","0_-5":"/circunvalar/cerros/z-0_-5.bin","0_0":"/circunvalar/cerros/z-0_0.bin"},To={"l-0_0":["/circunvalar/cerros/l-0_0.webp",1457.4,-8699.6,-4240,-4240],"l-0_1":["/circunvalar/cerros/l-0_1.webp",1457.4,-4799.6,-4240,-4240],"l-0_2":["/circunvalar/cerros/l-0_2.webp",1457.4,-899.6,-4240,-4240],"l-0_3":["/circunvalar/cerros/l-0_3.webp",1457.4,3000.4,-4240,-4240],"l-0_4":["/circunvalar/cerros/l-0_4.webp",1457.4,6900.4,-4240,-4240],"l-0_5":["/circunvalar/cerros/l-0_5.webp",1457.4,10800.4,-4240,-4240],"l-1_0":["/circunvalar/cerros/l-1_0.webp",-2442.6,-8699.6,-4240,-4240],"l-1_1":["/circunvalar/cerros/l-1_1.webp",-2442.6,-4799.6,-4240,-4240],"l-1_2":["/circunvalar/cerros/l-1_2.webp",-2442.6,-899.6,-4240,-4240],"l-1_3":["/circunvalar/cerros/l-1_3.webp",-2442.6,3000.4,-4240,-4240],"l-1_4":["/circunvalar/cerros/l-1_4.webp",-2442.6,6900.4,-4240,-4240],"l-1_5":["/circunvalar/cerros/l-1_5.webp",-2442.6,10800.4,-4240,-4240],"l-2_0":["/circunvalar/cerros/l-2_0.webp",-6342.6,-8699.6,-4240,-4240],"l-2_1":["/circunvalar/cerros/l-2_1.webp",-6342.6,-4799.6,-4240,-4240],"l-2_2":["/circunvalar/cerros/l-2_2.webp",-6342.6,-899.6,-4240,-4240],"l-2_3":["/circunvalar/cerros/l-2_3.webp",-6342.6,3000.4,-4240,-4240],"l-2_4":["/circunvalar/cerros/l-2_4.webp",-6342.6,6900.4,-4240,-4240],"l-2_5":["/circunvalar/cerros/l-2_5.webp",-6342.6,10800.4,-4240,-4240],"l-3_0":["/circunvalar/cerros/l-3_0.webp",-10242.6,-8699.6,-4240,-4240],"l-3_1":["/circunvalar/cerros/l-3_1.webp",-10242.6,-4799.6,-4240,-4240],"l-3_2":["/circunvalar/cerros/l-3_2.webp",-10242.6,-899.6,-4240,-4240],"l-3_3":["/circunvalar/cerros/l-3_3.webp",-10242.6,3000.4,-4240,-4240],"l-3_4":["/circunvalar/cerros/l-3_4.webp",-10242.6,6900.4,-4240,-4240],"l-3_5":["/circunvalar/cerros/l-3_5.webp",-10242.6,10800.4,-4240,-4240],"l-4_0":["/circunvalar/cerros/l-4_0.webp",-14142.6,-8699.6,-4240,-4240],"l-4_1":["/circunvalar/cerros/l-4_1.webp",-14142.6,-4799.6,-4240,-4240],"l-4_2":["/circunvalar/cerros/l-4_2.webp",-14142.6,-899.6,-4240,-4240],"l-4_3":["/circunvalar/cerros/l-4_3.webp",-14142.6,3000.4,-4240,-4240],"l-4_4":["/circunvalar/cerros/l-4_4.webp",-14142.6,6900.4,-4240,-4240],"l-4_5":["/circunvalar/cerros/l-4_5.webp",-14142.6,10800.4,-4240,-4240],"o-0_8":["/circunvalar/cerros/o-0_8.webp",1303.4,-3753.6,-1032,-1032],"o-0_9":["/circunvalar/cerros/o-0_9.webp",1303.4,-2753.6,-1032,-1032],"o-10_5":["/circunvalar/cerros/o-10_5.webp",-8696.6,-6753.6,-1032,-1032],"o-10_6":["/circunvalar/cerros/o-10_6.webp",-8696.6,-5753.6,-1032,-1032],"o-11_5":["/circunvalar/cerros/o-11_5.webp",-9696.6,-6753.6,-1032,-1032],"o-11_6":["/circunvalar/cerros/o-11_6.webp",-9696.6,-5753.6,-1032,-1032],"o-12_4":["/circunvalar/cerros/o-12_4.webp",-10696.6,-7753.6,-1032,-1032],"o-12_5":["/circunvalar/cerros/o-12_5.webp",-10696.6,-6753.6,-1032,-1032],"o-12_6":["/circunvalar/cerros/o-12_6.webp",-10696.6,-5753.6,-1032,-1032],"o-13_4":["/circunvalar/cerros/o-13_4.webp",-11696.6,-7753.6,-1032,-1032],"o-13_5":["/circunvalar/cerros/o-13_5.webp",-11696.6,-6753.6,-1032,-1032],"o-13_6":["/circunvalar/cerros/o-13_6.webp",-11696.6,-5753.6,-1032,-1032],"o-14_4":["/circunvalar/cerros/o-14_4.webp",-12696.6,-7753.6,-1032,-1032],"o-14_5":["/circunvalar/cerros/o-14_5.webp",-12696.6,-6753.6,-1032,-1032],"o-15_1":["/circunvalar/cerros/o-15_1.webp",-13696.6,-10753.6,-1032,-1032],"o-15_2":["/circunvalar/cerros/o-15_2.webp",-13696.6,-9753.6,-1032,-1032],"o-15_3":["/circunvalar/cerros/o-15_3.webp",-13696.6,-8753.6,-1032,-1032],"o-15_4":["/circunvalar/cerros/o-15_4.webp",-13696.6,-7753.6,-1032,-1032],"o-15_5":["/circunvalar/cerros/o-15_5.webp",-13696.6,-6753.6,-1032,-1032],"o-16_1":["/circunvalar/cerros/o-16_1.webp",-14696.6,-10753.6,-1032,-1032],"o-16_2":["/circunvalar/cerros/o-16_2.webp",-14696.6,-9753.6,-1032,-1032],"o-16_3":["/circunvalar/cerros/o-16_3.webp",-14696.6,-8753.6,-1032,-1032],"o-16_4":["/circunvalar/cerros/o-16_4.webp",-14696.6,-7753.6,-1032,-1032],"o-1_8":["/circunvalar/cerros/o-1_8.webp",303.4,-3753.6,-1032,-1032],"o-1_9":["/circunvalar/cerros/o-1_9.webp",303.4,-2753.6,-1032,-1032],"o-2_10":["/circunvalar/cerros/o-2_10.webp",-696.6,-1753.6,-1032,-1032],"o-2_11":["/circunvalar/cerros/o-2_11.webp",-696.6,-753.6,-1032,-1032],"o-2_8":["/circunvalar/cerros/o-2_8.webp",-696.6,-3753.6,-1032,-1032],"o-2_9":["/circunvalar/cerros/o-2_9.webp",-696.6,-2753.6,-1032,-1032],"o-3_10":["/circunvalar/cerros/o-3_10.webp",-1696.6,-1753.6,-1032,-1032],"o-3_11":["/circunvalar/cerros/o-3_11.webp",-1696.6,-753.6,-1032,-1032],"o-3_17":["/circunvalar/cerros/o-3_17.webp",-1696.6,5246.4,-1032,-1032],"o-3_18":["/circunvalar/cerros/o-3_18.webp",-1696.6,6246.4,-1032,-1032],"o-3_7":["/circunvalar/cerros/o-3_7.webp",-1696.6,-4753.6,-1032,-1032],"o-3_8":["/circunvalar/cerros/o-3_8.webp",-1696.6,-3753.6,-1032,-1032],"o-3_9":["/circunvalar/cerros/o-3_9.webp",-1696.6,-2753.6,-1032,-1032],"o-4_10":["/circunvalar/cerros/o-4_10.webp",-2696.6,-1753.6,-1032,-1032],"o-4_11":["/circunvalar/cerros/o-4_11.webp",-2696.6,-753.6,-1032,-1032],"o-4_17":["/circunvalar/cerros/o-4_17.webp",-2696.6,5246.4,-1032,-1032],"o-4_18":["/circunvalar/cerros/o-4_18.webp",-2696.6,6246.4,-1032,-1032],"o-4_8":["/circunvalar/cerros/o-4_8.webp",-2696.6,-3753.6,-1032,-1032],"o-4_9":["/circunvalar/cerros/o-4_9.webp",-2696.6,-2753.6,-1032,-1032],"o-5_10":["/circunvalar/cerros/o-5_10.webp",-3696.6,-1753.6,-1032,-1032],"o-5_11":["/circunvalar/cerros/o-5_11.webp",-3696.6,-753.6,-1032,-1032],"o-5_12":["/circunvalar/cerros/o-5_12.webp",-3696.6,246.4,-1032,-1032],"o-5_17":["/circunvalar/cerros/o-5_17.webp",-3696.6,5246.4,-1032,-1032],"o-5_18":["/circunvalar/cerros/o-5_18.webp",-3696.6,6246.4,-1032,-1032],"o-5_6":["/circunvalar/cerros/o-5_6.webp",-3696.6,-5753.6,-1032,-1032],"o-5_7":["/circunvalar/cerros/o-5_7.webp",-3696.6,-4753.6,-1032,-1032],"o-5_8":["/circunvalar/cerros/o-5_8.webp",-3696.6,-3753.6,-1032,-1032],"o-5_9":["/circunvalar/cerros/o-5_9.webp",-3696.6,-2753.6,-1032,-1032],"o-6_11":["/circunvalar/cerros/o-6_11.webp",-4696.6,-753.6,-1032,-1032],"o-6_12":["/circunvalar/cerros/o-6_12.webp",-4696.6,246.4,-1032,-1032],"o-6_13":["/circunvalar/cerros/o-6_13.webp",-4696.6,1246.4,-1032,-1032],"o-6_14":["/circunvalar/cerros/o-6_14.webp",-4696.6,2246.4,-1032,-1032],"o-6_15":["/circunvalar/cerros/o-6_15.webp",-4696.6,3246.4,-1032,-1032],"o-6_16":["/circunvalar/cerros/o-6_16.webp",-4696.6,4246.4,-1032,-1032],"o-6_17":["/circunvalar/cerros/o-6_17.webp",-4696.6,5246.4,-1032,-1032],"o-6_18":["/circunvalar/cerros/o-6_18.webp",-4696.6,6246.4,-1032,-1032],"o-6_5":["/circunvalar/cerros/o-6_5.webp",-4696.6,-6753.6,-1032,-1032],"o-6_6":["/circunvalar/cerros/o-6_6.webp",-4696.6,-5753.6,-1032,-1032],"o-6_7":["/circunvalar/cerros/o-6_7.webp",-4696.6,-4753.6,-1032,-1032],"o-7_11":["/circunvalar/cerros/o-7_11.webp",-5696.6,-753.6,-1032,-1032],"o-7_12":["/circunvalar/cerros/o-7_12.webp",-5696.6,246.4,-1032,-1032],"o-7_13":["/circunvalar/cerros/o-7_13.webp",-5696.6,1246.4,-1032,-1032],"o-7_14":["/circunvalar/cerros/o-7_14.webp",-5696.6,2246.4,-1032,-1032],"o-7_15":["/circunvalar/cerros/o-7_15.webp",-5696.6,3246.4,-1032,-1032],"o-7_16":["/circunvalar/cerros/o-7_16.webp",-5696.6,4246.4,-1032,-1032],"o-7_17":["/circunvalar/cerros/o-7_17.webp",-5696.6,5246.4,-1032,-1032],"o-7_5":["/circunvalar/cerros/o-7_5.webp",-5696.6,-6753.6,-1032,-1032],"o-7_6":["/circunvalar/cerros/o-7_6.webp",-5696.6,-5753.6,-1032,-1032],"o-7_7":["/circunvalar/cerros/o-7_7.webp",-5696.6,-4753.6,-1032,-1032],"o-8_10":["/circunvalar/cerros/o-8_10.webp",-6696.6,-1753.6,-1032,-1032],"o-8_11":["/circunvalar/cerros/o-8_11.webp",-6696.6,-753.6,-1032,-1032],"o-8_12":["/circunvalar/cerros/o-8_12.webp",-6696.6,246.4,-1032,-1032],"o-8_5":["/circunvalar/cerros/o-8_5.webp",-6696.6,-6753.6,-1032,-1032],"o-8_7":["/circunvalar/cerros/o-8_7.webp",-6696.6,-4753.6,-1032,-1032],"o-8_8":["/circunvalar/cerros/o-8_8.webp",-6696.6,-3753.6,-1032,-1032],"o-8_9":["/circunvalar/cerros/o-8_9.webp",-6696.6,-2753.6,-1032,-1032],"o-9_11":["/circunvalar/cerros/o-9_11.webp",-7696.6,-753.6,-1032,-1032],"o-9_12":["/circunvalar/cerros/o-9_12.webp",-7696.6,246.4,-1032,-1032],"o-9_5":["/circunvalar/cerros/o-9_5.webp",-7696.6,-6753.6,-1032,-1032],"o-9_6":["/circunvalar/cerros/o-9_6.webp",-7696.6,-5753.6,-1032,-1032],"o-9_9":["/circunvalar/cerros/o-9_9.webp",-7696.6,-2753.6,-1032,-1032],lejos:["/circunvalar/cerros/lejos.webp",1457.4,10800.4,-19840,-23740]},Lo={x:-16576,z:-12800,step:32,nx:544,nz:640},Uo=`
  float leafLight=dot(outgoingLight,vec3(.2126,.7152,.0722));
  float leafGreen=smoothstep(.02,.3,(outgoingLight.g-outgoingLight.b)/max(.0001,outgoingLight.g))
    *smoothstep(1.22,.98,outgoingLight.r/max(.0001,outgoingLight.g));
  vec3 leafTone=leafLight*mix(vec3(.93,1.045,.6),vec3(.96,1.03,.66),smoothstep(.02,.16,leafLight));
  leafTone*=1.+LEAF_LIFT*exp(-leafLight*42.);
  outgoingLight=mix(outgoingLight*(1.+LEAF_LIFT*exp(-leafLight*42.)*leafGreen),leafTone,leafGreen*LEAF_SHARE);
`;function No(e,r,t=".7",o=".4"){!r.andes||!r.survey||(e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",Uo.replace("LEAF_SHARE",t).replaceAll("LEAF_LIFT",o)+"#include <opaque_fragment>"))}const jo=1.12;function dr(e){const r=e.clone(),t=r.attributes.position;for(let o=0;o<t.count;o++){const a=t.getX(o),n=t.getY(o),u=t.getZ(o),l=Math.atan2(u,a),f=Math.min(1,Math.max(0,n)/jo),c=1+.13*Math.sin(2*l+.7)+.09*Math.sin(5*l+2),s=Math.sqrt(Math.max(.02,1-f**2.3))*c;t.setXYZ(o,a*s,n*(1-.16*Math.min(1,Math.hypot(a,u)*1.6)*f),u*s)}return t.needsUpdate=!0,r.computeBoundingSphere(),r}const Ft=e=>({...e,wood:dr(e.wood),crown:dr(e.crown)});function Tt(e,r,t){if(e.stand)return e.stand(r,t);const o=Math.floor(r/10+320),a=Math.floor((t+864)/10+320);if(o<0||o>=640||a<0||a>=640)return R(r*.002,t*.003);const n=2*(o+a*640),u=e.land[n]/255,l=e.land[n+1]/255;return ae(.67,.84,u)*(1-ae(.34,.47,l))}const Ur=`
  uniform sampler2D heathNoise,localLand;
  float pastureNoise(vec2 p){
    vec2 k=floor(p),f=fract(p);
    return texture2D(heathNoise,(k+.5+f*f*(3.-2.*f))/256.).r;
  }
  float meadowLum(vec3 c){return dot(c,vec3(.25,.62,.13));}
`,Vo=Ur+`
  uniform sampler2D pastureDetail,cutHay,hayN,laneBase,laneDetail;
  varying vec4 vYard;
`,Nr=`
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
`,Io=Nr+`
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
`,Po=`
  // Soft shafts of sunlight cross the far woods above the hollow.
  float cloud=pastureNoise((hill.xz+rainClock*vec2(.94,.65))*.0021);
  float shadow=smoothstep(.13,.74,.72*cloud+.39*basin);
  outgoingLight*=mix(.62,1.08,shadow);
  #include <opaque_fragment>
`;function Lt(e,r){e.map=r.texture("/ground/leafy_grass_diff.webp"),e.normalMap=r.texture("/ground/leafy_grass_nor_gl.webp",!0),e.normalScale.set(.66,.66);const t={pastureDetail:{value:r.texture("/ground/grass_ground_diff.webp")},cutHay:{value:r.texture("/ground/withered_grass_diff.webp")},hayN:{value:r.texture("/ground/withered_grass_nor_gl.webp",!0)},laneBase:{value:r.texture("/ground/grass_path_3_diff.webp")},laneDetail:{value:r.texture("/ground/grass_path_3_nor_gl.webp",!0)},heathNoise:{value:or(r)},localLand:{value:tr(r)}};e.onBeforeCompile=o=>{be(o,r),Ne(o,r),Object.assign(o.uniforms,t),o.vertexShader=`attribute vec4 yard; varying vec4 vYard;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vYard=yard;`),o.fragmentShader=Vo+o.fragmentShader.replace("#include <map_fragment>",Io).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 bladeNormal=mix(texture2D(normalMap,local).xyz,texture2D(hayN,hayUV).xyz,harvest)*2.-1.;
        bladeNormal=mix(bladeNormal,texture2D(laneDetail,lane).xyz*2.-1.,erosion);
        bladeNormal.xy*=normalScale;
        normal=normalize(tbn*bladeNormal);
      `).replace("#include <opaque_fragment>",Po)},e.customProgramCacheKey=()=>"gilau-fields"}function ie(e=!1){const r=[],t=[],o=[],a=[];for(let n=0;n<(e?1:2);n++)for(let u=0;u<3;u+=e?2:1){const l=u-1,f=(1-l*l)*.19,c=n?f:l,s=n?l:f,i=r.length/3;r.push(c,0,s,c+l*.046,1,s-.066),t.push(.5+.496*l,.003,.5+.496*l,.997),o.push(.39,.42,.45,1.08,1.06,1.04),u&&a.push(i-2,i-1,i,i,i-1,i+1)}return ke(r,a,o,t)}function je(e,r=!1){const t=e.texture("/ground/verge.webp");t.anisotropy=4;const o=new ve({map:t,vertexColors:!0,side:ce,alphaTest:.16,alphaToCoverage:!0});return o.onBeforeCompile=a=>{be(a,e,1.16),Ne(a,e,.87),Object.assign(a.uniforms,{vergeTime:e.lampUniforms.rainClock,breeze:{value:e.climate.wind},leafChance:{value:r?.032:e.andes&&!e.track.hills?.03:e.forest?.35:e.alpine?.064:.18}}),a.vertexShader=`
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
        diffuseColor.a*=1.+${r?"1.31":".91"}*smoothstep(3.,29.,laneDistance);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.76,1.,.79),leafy);
      `).replace("#include <normal_fragment_begin>",`
        #include <normal_fragment_begin>
        vec3 up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;
        normal=normalize(mix(${r?"bankNormal":"up"},normal,${r?".088":".23"}));
      `).replace("#include <opaque_fragment>",`
        outgoingLight+=diffuseColor.rgb*vec3(.056,.067,.039);
        #include <opaque_fragment>
      `),r&&!e.steppe&&e.survey&&(a.uniforms.heathNoise={value:or(e)},a.uniforms.localLand={value:tr(e)},a.fragmentShader=Ur+a.fragmentShader.replace("#include <color_fragment>",`
          ${Nr}
          float silk=clamp(.61+1.56*meadowLum(diffuseColor.rgb),.65,1.81);
          diffuseColor.rgb=grass*silk*mix(vec3(1.),vColor.rgb,.64);
        `)),No(a,e,".5","1.5")},o.customProgramCacheKey=()=>(r?e.steppe?"stubble":"standing-hay":"roadside-meadow")+!!e.andes,o}function Ut(e){const{track:r}=e,t=Q(165193),o=me(e,ie(),je(e,!0),185,56),a=Y(15003069),n=Y(16773078),u=Y(12304287),l=r.width*.5;for(let f=-86;f<r.length+106;f+=1.34){const c=r.sample(f);for(const s of[-1,1])for(let i=0;i<57;i++){const p=(i+t())/57,g=l+4.87+p*(63+61*p),d=Xe(c,g*s,0,(t()-.5)*(3.57+6*p)),{x:h,z:m}=d,v=R(.051*h+.019*m,.022*m+.009*h),_=R(h*.202,m*.235),M=R(h*.037-57.2,.027*m),S=ae(.19,.62,v*.69+_*.31);if(t()>.17+.78*S-.12*p||p>.39&&Math.abs(c.curvature)>.012&&s*c.curvature>0||e.hamlet.clear(h,m,1.1)||e.nearest(h,m).d<l+4.44)continue;const b=e.ground(h,m),y=(.28+.37*S+.17*_+.23*t())*(.73+.43*p),x=(.66+.76*t()+.76*p)*(.78+.36*S),w=a.clone().lerp(n,oe(.65*M+.46*_+t()*.33-.12));w.lerp(u,.11+.53*(1-S)),w.multiplyScalar(.96+.29*t()),o.add(h,b-.087*y,m,0,t()*te,0,x,y,x,w,1)}}o.finish(ie(!0))}function Nt(e){const{track:r,forest:t,alpine:o}=e,a=Q(r.length+8423),n=r.width*.5,u=me(e,ie(),je(e),107,35),l=Y(e.steppe?12037984:e.gorge||e.andes?8367948:t?10008162:o?11123042:10598756),f=Y(e.steppe?16766865:e.gorge||e.andes?12041562:t?14791008:o?15514985:16766092),c=Y(16508318,1.5),s=Y(e.gorge||e.andes?5467708:t?6911817:10128225),i=e.gorge?.166:t?.255:o?.204:.239;for(let p=-52;p<r.length+62;p+=i){const g=r.sample(p);for(const d of[-1,1]){const h=R(p*.039,d),m=R(p*.012,d*76);for(let v=0;v<8;v++){const _=(v+a())/8,M=.44+.26*R(p*.37,7.23*d)+.18*(m-.45),S=n+M+_*_*(t?6.6:o?10.3:8.7);if(r.gallery&&p>r.gallery[0]-1&&p<r.gallery[1]+1&&S<6.56)continue;const b=Xe(g,d*S,0,(a()-.5)*1.3),y=R(b.x*.62,b.z*.62)*.56+h*.44,x=.07+1.79*(y-.08)+.61*(m-.49)-_*.16;if(a()>oe(x,.11,1))continue;const w=e.survey?.lawn?.(b.x,b.z)||r.grazed&&S<n+2.6+3*m;if(w&&y<.62)continue;const z=e.ground(b.x,b.z),k=e.ground(b.x+.52,b.z)-z,A=e.ground(b.x,b.z+.52)-z,C=Math.hypot(k,A);if(C>(e.gorge?.72:.54))continue;const D=1-ae(.24,.57,C)*.68,F=.49+.47*R(b.x*.32,b.z*.32)+.49*a(),T=ae(.41,1.36,S-n),L=(.22+y*.47+.23*a()**2)*F*(.51+T*.63)*D*(e.steppe?.81:t?.88:1)*(w?.42:1),V=L*(.73+a()*.68),I=oe(R(b.x*.21,b.z*.21)*1.43+a()*.49-(e.steppe?.254:e.gorge||e.andes?.98:t?.73:.51)),j=l.clone().lerp(f,I).lerp(s,.54*_*m);e.survey?.cover?.(b.x,b.z)===2&&j.lerp(c,.45+.4*y),j.multiplyScalar((.76+a()*.61)*(.91+.25*y)*(w?e.survey.cover?2.1:3:1)),u.add(b.x,z-L*.076-.009,b.z,0,a()*te,0,V,L,V,j,1)}}}u.finish(ie(!0))}function jt(e){const r=Q(319247),t=me(e,ie(),je(e,!0),163,63);for(let o=-48;o<e.track.length+64;o+=1.02){const a=e.track.sample(o);for(const n of[-1,1]){const u=R(.021*o,n*27);for(let l=6.9;l<53;l+=.89+.027*l){const f=Xe(a,(l+(.89+.019*l)*(1.56*r()-.78))*n,0,1.66*r()-.83),{x:c,z:s}=f;if(e.vines?.inside(c,s)&&r()>.13||Math.abs(a.curvature)>.008&&e.nearest(c,s).d<6.12)continue;const i=R(c*.098,s*.072);if(r()*.72>i+.17)continue;const p=e.ground(c,s);if(p<e.waterLevel+.79)continue;const g=.79+.84*r()+.022*l,d=(.226+.394*r())*(.63+.62*i)*(.74+.7*u),h=Y(u>.57?15714938:i>.42?12627287:14270328,.73+r()*.62);t.add(c,p-.035,s,0,.51+r()*2.49,0,g,d,g,h,1)}}}t.finish(ie(!0))}const jr={x:1457.4,z:10800.4,step:4,nx:4960,nz:5934},G={pasture:0,wood:1,moor:2,bare:3,water:4,lawn:5,potato:16},{step:O}=jr,De={16:1.1,32:.85,48:1};function Ho(e,r=jr){const{x:t,z:o,nx:a,nz:n}=r,u=new Uint8Array(e);if(u.length!==a*n)throw Error("Missing land cover");const l=(f,c)=>{const s=Math.floor((t-f)/O),i=Math.floor((o-c)/O);return s<0||i<0||s>=a||i>=n?G.wood:u[s+i*a]};return l.data=u,l.area=r,l}function Bo(e){const{cover:r,route:t}=e.survey,[o,a,n,u]=t.bounds,{x:l,z:f,nx:c,nz:s}=r.area,i=2200,p=oe(Math.floor((l-a-i)/O),0,c-1),g=oe(Math.ceil((l-o+i)/O),p+1,c),d=oe(Math.floor((f-u-i)/O),0,s-1),h=oe(Math.ceil((f-n+i)/O),d+1,s),m=g-p,v=h-d,_=new Uint8Array(m*v);for(let S=0;S<v;S++)_.set(r.data.subarray(p+(S+d)*c,g+(S+d)*c),S*m);const M=new ge(_,m,v,Ue);return M.unpackAlignment=1,M.needsUpdate=!0,M.name="Land cover",{map:M,corner:new xr(l-p*O,f-d*O)}}function Vr(){const e=Q(4177),r=new Uint8Array(65536).map(()=>e()*256),t=new ge(r,256,256,Ue);return t.wrapS=t.wrapT=kr,t.magFilter=t.minFilter=Me,t.needsUpdate=!0,t}function Vt(e,r,t,o="#include <map_fragment>"){const a=t==="near"||t==="remote",n=!r.track.settled&&!r.track.grazed,u=r.landTextures??={...Bo(r),grain:Vr()};Object.assign(e.uniforms,{landCover:{value:u.map},landCorner:{value:u.corner},landGrain:{value:u.grain},blades:{value:r.texture("/ground/leafy_grass_diff.webp")},hay:{value:r.texture("/ground/withered_grass_diff.webp")}}),e.fragmentShader=`
    uniform sampler2D landCover,landGrain,blades,hay;
    uniform vec2 landCorner;
    float speck(vec2 p){vec2 k=floor(p),f=fract(p);return texture2D(landGrain,(k+.5+f*f*(3.-2.*f))/256.).r;}
    float grey(vec3 c){return dot(c,vec3(.25,.62,.13));}
  `+e.fragmentShader.replace(o,`
    ${a?"":`${o}
    if(${t}){`}
    vec2 spot=(cameraPosition-vViewPosition*mat3(viewMatrix)).xz;
    float away=length(vViewPosition);
    float broad=speck(spot*.017),patches=speck(spot*.09+7.),tuft=speck(spot*.62),fine=speck(spot*2.3);
    // Which squares lie around this point. Their edges wander a little.
    vec2 at=(landCorner-spot)/${O.toFixed(1)}-.5+(vec2(speck(spot*.31),speck(spot.yx*.31+40.))-.5)*1.3;
    ivec2 cell=ivec2(floor(at)),last=textureSize(landCover,0)-1;
    vec2 mixing=smoothstep(.15,.85,fract(at));
    float wood=0.,moor=0.,bare=0.,crop=0.,sown=0.,most=0.;
    for(int k=0;k<4;k++){
      ivec2 o=ivec2(k&1,k>>1);
      float share=(o.x==1?mixing.x:1.-mixing.x)*(o.y==1?mixing.y:1.-mixing.y);
      float code=floor(texelFetch(landCover,clamp(cell+o,ivec2(0),last),0).r*255.+.5);
      if(code>15.){crop+=share;if(share>most){most=share;sown=code;}}
      else if(code==1.)wood+=share;
      else if(code==2.)moor+=share;
      else if(code>2.&&code!=5.)bare+=share;
    }
    ${a?`vec3 photo=texture2D(map,vMapUv).rgb,wide=textureLod(map,vMapUv,${t==="remote"?"2.":"3.5"}).rgb;`:"vec3 wide=vec3(.055);"}
    float tone=clamp(grey(wide)/.055,.55,${n?"1.12":"1.7"});
    float leaf=grey(texture2D(blades,spot*.41).rgb)*5.2,leafFar=grey(texture2D(blades,spot*.057+.3).rgb)*5.2;
    float straw=grey(texture2D(hay,spot*.36).rgb)*2.9,strawFar=grey(texture2D(hay,spot*.049).rgb)*2.9;
    float near=1.-smoothstep(18.,95.,away),middle=1.-smoothstep(140.,620.,away);
    float grass=mix(mix(1.,leafFar,.55*middle),leaf*leaf*.95+.05,near*.8);
    float dry=mix(mix(1.,strawFar,.6*middle),straw,near*.75);
    // Grazed meadow: short, with ranker clumps where the cattle leave it.
    vec3 meadow=mix(vec3(.052,.083,.017),vec3(.098,.112,.03),clamp(1.5*broad+.5*patches-.55,0.,1.));
    ${r.track.grazed?"meadow*=mix(vec3(1.2,1.,.42),vec3(1.3,1.,1.5),smoothstep(.35,.75,speck(spot*.03+3.)));":""}
    ${n?"meadow*=mix(vec3(.82,.77,.24),vec3(.62,.69,.2),smoothstep(.3,.7,.65*speck(spot*.033+3.)+.35*speck(spot*.19)));":""}
    meadow*=grass*(.82+.36*patches)*(1.-.3*middle*smoothstep(.62,.86,tuft));
    // Tussock grass of the páramo, yellow above and dark in between.
    float clumps=mix(.55,smoothstep(.25,.72,.6*tuft+.4*fine),middle);
    vec3 tussock=mix(vec3(.066,.066,.024),mix(vec3(.205,.168,.062),vec3(.16,.15,.055),patches),clumps)*dry*(.8+.4*broad);
    vec3 litter=mix(vec3(.034,.05,.016),vec3(.066,.076,.027),patches)*grass*(.7+.6*tuft)${n?"*vec3(.85,.8,.45)":""};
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
    ground+=bare*${r.track.settled?"mix(wide,vec3(.13,.115,.09),.45)":n?"mix(meadow*1.15,vec3(.15,.112,.052),.25+.5*smoothstep(.45,.7,patches))":"mix(wide,vec3(.165,.125,.075),.62)"}*(.7+.6*mix(1.,straw,near*.7));
    // The photograph varies from slope to slope. Its hue is less reliable.
    ground*=mix(tone,1.,.35*crop+.3*moor);
    ${a?`ground=mix(ground,ground*wide/max(.012,grey(wide)),${n?".08":".22"});`:""}
    ${a?`float grit=.8+.26*patches+.3*speck(spot*.21);
    diffuseColor.rgb*=mix(photo*1.75*grit,ground*${Je.toFixed(2)},1.-smoothstep(420.,1500.,away)*${n?".92":".8"});`:`diffuseColor.rgb=mix(diffuseColor.rgb,ground*${Je.toFixed(2)},${n?".93":".8"});
    }`}
  `)}const Je=1.85;function It(e,r,t,o){e.uniforms.strata={value:r.texture("/ground/cliff_side_diff.webp")},e.fragmentShader=`uniform sampler2D strata;
`+e.fragmentShader.replace("#include <color_fragment>",`
    if(${t}||${o}){
      vec3 at=cameraPosition-vViewPosition*mat3(viewMatrix);
      vec3 face=abs(normalize(cross(dFdx(at),dFdy(at))));
      float steep=1.-face.y;
      vec2 along=vec2(at.x+at.z,at.y*1.7);
      float ragged=.5*speck(along*.16+9.)+.32*speck(along*.61)+.18*speck(along*2.1)-.5;
      bool dug=${t};
      float shown=dug?smoothstep(.36,.5,.6+.5*(steep-.3)+1.3*ragged):smoothstep(.5,.62,1.5*steep-.1+1.2*ragged);
      if(dug||shown>0.){
        float wide=.17,turn=face.x/max(.001,face.x+face.z);
        vec3 rock=mix(texture2D(strata,at.xy*wide).rgb,texture2D(strata,at.zy*wide).rgb,smoothstep(.35,.65,turn));
        rock=mix(rock,vec3(grey(rock)),.58)*mix(vec3(1.02,1.,.93),vec3(1.32,1.27,1.14),speck(along*.07));
        if(dug)diffuseColor.rgb=mix(vec3(.074,.066,.028),vec3(.118,.1,.05),speck(at.xz*.4))*${Je.toFixed(2)}
          *(.35+3.4*grey(texture2D(blades,along*.4).rgb));
        diffuseColor.rgb=mix(diffuseColor.rgb,rock,shown);
      }
    }
    #include <color_fragment>`)}const hr=(e,r)=>{const t=new ve({vertexColors:!0,side:ce});return t.onBeforeCompile=o=>{be(o,e),Ne(o,e),o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal=normalize(mix((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal,.45));`)},t.customProgramCacheKey=()=>"hill-crops-"+r,t};function Oo(){const e=Q(911),r=[],t=[],o=[],a=(n,u,l,f,c,s,i,p)=>{const g=Math.cos(f),d=Math.sin(f),h=r.length/3,m=.55;r.push(n,u,l,n+g*c*m-d*i,u+s*.9,l+d*c*m+g*i,n+g*c,u+s*.72,l+d*c,n+g*c*m+d*i,u+s*.9,l+d*c*m-g*i);for(const v of[.42,1,1.12,1])t.push(.082*v*p,.142*v*p,.036*v*p);o.push(h,h+1,h+2,h,h+2,h+3)};for(let n=0;n<4;n++){const u=-.56+.375*n+.06*(e()-.5),l=.07*(e()-.5),f=e()*te;for(let c=0;c<10;c++){const s=f+c*2.4,i=c/10,p=.15*(1-i);a(u+p*Math.cos(s),.05+.34*i,l+p*Math.sin(s),s+.5*(e()-.5),.17+.08*e(),.04+.1*e(),.052+.018*e(),.55+.6*i+.3*e())}if(n%2){const c=r.length/3,s=.47+.05*e();r.push(u-.035,s,l,u+.035,s,l-.02,u,s+.03,l+.05);for(let i=0;i<3;i++)t.push(.62,.55,.68);o.push(c,c+1,c+2)}}return ke(r,o,t)}function $o(){const e=Q(377),r=[],t=[],o=[];for(let a=0;a<6;a++){const n=-.62+.25*a+.05*(e()-.5),u=.06*(e()-.5);for(let l=0;l<4;l++){const f=l*2.4+e(),c=.05+.17*e(),s=.42+.2*e(),i=Math.cos(f),p=Math.sin(f),g=r.length/3,d=.021;r.push(n-p*d,0,u+i*d,n+p*d,0,u-i*d,n+i*c*.45-p*d,s*.6,u+p*c*.45+i*d,n+i*c*.45+p*d,s*.6,u+p*c*.45-i*d,n+i*c,s,u+p*c);for(const[h,m,v]of[[.24,.28,.17],[.24,.28,.17],[.1,.18,.085],[.1,.18,.085],[.14,.22,.095]])t.push(h,m,v);o.push(g,g+1,g+2,g+2,g+1,g+3,g+2,g+3,g+4)}}return ke(r,o,t)}const qo=112;function Ro(e,r){const{cover:t}=e.survey,o=Q(5521),a={16:me(e,Oo(),hr(e,"potato"),78,24),32:me(e,$o(),hr(e,"onion"),78,24)};Se(e,qo,(n,u)=>{const l=t(n,u),f=l&240;if(f!==16&&f!==32)return;const c=(l&15)*Math.PI/16,s=Math.cos(c),i=Math.sin(c),p=De[f],g=1.5,d=n*s+u*i,h=u*s-n*i;for(let m=Math.floor((d-3)/g);m<=(d+3)/g;m++)for(let v=Math.floor((h-3)/p);v<=(h+3)/p;v++){const _=(m+.5)*g,M=(v+.5)*p,S=_*s-M*i,b=_*i+M*s;if(Math.abs(S-n)>=2||Math.abs(b-u)>=2||o()<.07||!r(S,b,1.6))continue;const y=e.ground(S,b),x=(e.ground(S+s*.7,b+i*.7)-e.ground(S-s*.7,b-i*.7))/1.4;if(Math.abs(x)>.9)continue;const w=(.85+.3*R(S*.06,b*.06))*(.86+.28*o());a[f].add(S,y-.03,b,0,o()<.5?-c:Math.PI-c,0,1,w,.9+.2*o(),Y(16777215,.8+.4*o())),Math.abs(x)>.03&&Wo(a[f],x,S,b)}});for(const n in a)a[n].finish(null)}function Wo(e,r,t,o){const a=e.buckets.get(Math.floor(t/e.chunk)*1e4+Math.floor(o/e.chunk));if(!a)return;const n=a.m.length-16;Math.abs(a.m[n+12]-t)>.01||(a.m[n+1]=r*(a.along??1))}const Fe=262;function Go({route:e,cover:r}){const{x:t,z:o}=r.area,[a,n,u,l]=e.bounds,f=Math.ceil(Fe/O),c=Math.floor((t-n)/O)-f,s=Math.floor((o-l)/O)-f,i=Math.floor((t-a)/O)+f+1-c,p=Math.floor((o-u)/O)+f+1-s,g=new Float32Array(i*p).fill(Fe**2);for(const[h,m]of e.spots){const v=Math.floor((t-h)/O)-c,_=Math.floor((o-m)/O)-s;for(let M=_-f;M<=_+f;M++){const S=(o-(M+s+.5)*O-m)**2;for(let b=v-f,y=b+M*i;b<=v+f;b++,y++){const x=S+(t-(b+c+.5)*O-h)**2;x<g[y]&&(g[y]=x)}}}const d=[];for(let h=0;h<g.length;h++)g[h]<Fe**2&&d.push(t-(h%i+c+.5)*O,o-(Math.floor(h/i)+s+.5)*O,Math.sqrt(g[h]));return Float32Array.from(d)}function Se(e,r,t){const o=e.survey.squares??=Go(e.survey);for(let a=0;a<o.length;a+=3)o[a+2]<r&&t(o[a],o[a+1],o[a+2])}function Ir(e){return(r,t,o)=>{if(!e.survey.green(r,t))return!1;const a=e.nearest(r,t);return a.d>e.track.edge(a.s,a.lateral)+o}}function Eo(e,r){const{cover:t}=e.survey,o=Q(90417),a=me(e,ie(),je(e),118,40),n=Y(12835962),u=Y(9944412),l=Y(16774072,1.75),f=Y(16178314,1.6);Se(e,78,(c,s)=>{const i=t(c,s),p=i===G.moor,g=i===G.lawn||e.track.grazed&&i===G.pasture;if(i>1&&!p&&!g)return;const d=p?5:g?3:i?1:5;for(let h=0;h<d;h++){const m=c+4*o()-2,v=s+4*o()-2,_=R(m*.11,v*.11),M=R(m*.031+9,v*.031);if(e.track.grazed&&!p&&_<.7||o()>(p?.62+.5*_:.12+.95*_)||!r(m,v,3.2))continue;const S=p?.42+.42*o()*_+.2*_:(.14+.34*_*_+.12*o())*(g?.55:1)*(e.track.grazed&&!p?.8:1),b=p?.55+.5*o():(.5+.55*o())*(e.track.grazed?.4:1),y=p?l.clone().lerp(f,o()):n.clone().lerp(u,_).lerp(l,.2*ae(.55,.9,M));e.track.grazed&&!p&&y.lerp(l,.3),a.add(m,e.ground(m,v)-.06*S,v,0,o()*te,0,b,S,b,y.multiplyScalar(.72+.5*o()),1)}}),a.finish(ie(!0))}const Yo={CAL:[[0,6568,.5]],VER:[[0,10831,.85]],CHO:[[0,12500,.5],[28500,37342,.6]],LCG:[[600,2400,.3],[2400,8900,.55],[11e3,29e3,.4],[29e3,35e3,.65]],NOR:[[2500,18500,.4],[18500,31e3,.5]]};function Ko(e,r){const{cover:t}=e.survey,{roadAt:o,settled:a}=e.track;if(!o||a)return;const n=Q(40813);Se(e,48,(u,l)=>{const f=t(u,l);if(f>2)return;const c=[[9,0],[-9,0],[0,9],[0,-9],[6,6],[-6,6],[6,-6],[-6,-6]].some(([s,i])=>t(u+s,l+i)===G.bare);for(let s=0;s<(Sr?2:4);s++){const i=u+4*n()-2,p=l+4*n()-2,g=n(),d=n(),h=n(),m=n(),v=n(),_=e.nearest(i,p),M=_.d-e.track.edge(_.s,_.lateral);if(M<2.1||!e.survey.green(i,p))continue;const[S,b]=o(_.s),y=Yo[S]?.find(([k,A])=>b>=k&&b<A)?.[2]??0,x=R(i*.021+5,p*.021),w=!c&&y>0&&M<7&&x<.2+.6*y;if(g>(w?.85:f===G.wood?M<14?.17:.06:S==="VER"&&f===G.moor?.05:0))continue;const z=w?1.7+2.1*d:.9+1.8*d;r({x:i,z:p},h<.5?14:7,Math.min(z,.9+1.1*M),Math.min(z*(1+.5*m),1.75*M-.5),Y(h<.3?9081924:h<.7?8360252:6848572,.9+.6*v))}})}function Pt(e,r){const{cover:t}=e.survey,o=Q(22061),a=(n,u)=>t(n,u)===G.wood;Se(e,Fe,(n,u,l)=>{const f=t(n,u);if(f===G.wood&&o()<(l>96?.2:l>28?.09:0)){const d=n+4*o()-2,h=u+4*o()-2,m=R(d*.017,h*.019),v=a(n+8,u)&&a(n-8,u)&&a(n,u+8)&&a(n,u-8),_=m>.68,M=(v?6.5+7*o()+5*m:3.4+4.5*o())*(_?1.25:1),S=_?o()<.7?1:2:[4,6,12,4][Math.floor(4*o())];r({x:d,z:h},S,M,M*(_?.8:.85+.5*o()),Y(_?4873541:m>.5?5991741:5465930,.72+.5*o()));return}if(l>135||f>2||f===G.wood)return;const c=a(n+4,u)||a(n-4,u)||a(n,u+4)||a(n,u-4),s=R(n*.043,u*.047);if(o()>(c?.3:f===G.moor?.05+.1*s:.004+.05*ae(.62,.86,s)))return;const i=n+4*o()-2,p=u+4*o()-2;if(!e.survey.green(i,p)||e.nearest(i,p).d<e.track.width/2+4)return;const g=f===G.moor?.6+1.1*o():.9+(c?2:1.3)*o();r({x:i,z:p},o()<.5?14:7,g,g*(1+.5*o()),Y(f===G.moor?8159045:o()<.4?7307320:5926963,.72+.5*o()))}),Ko(e,r)}function Ht(e){const{cover:r}=e.survey,t=Q(1954),o=[],a=[],n=[];Se(e,150,(c,s)=>{r(c,s)===G.pasture&&n.push([c,s])});const u=Ir(e),l=(c,s,i)=>[[i,0],[-i,0],[0,i],[0,-i]].every(([p,g])=>r(c+p,s+g)===G.pasture),f=(c,s)=>Math.hypot(e.ground(c+2,s)-e.ground(c-2,s),e.ground(c,s+2)-e.ground(c,s-2))/4<.3;for(let c=0;c<n.length*.5&&a.length<e.track.length/260;c++){const[s,i]=n[Math.floor(t()*n.length)];if(!l(s,i,8)||!l(s,i,14)||!f(s,i)||e.nearest(s,i).d<17||a.some(([d,h])=>(d-s)**2+(h-i)**2<150**2))continue;a.push([s,i]);const p=4+Math.floor(t()*7),g=t()*te;for(let d=0,h=0;d<p&&h<60;h++){const m=t()*te,v=26*Math.sqrt(t()),_=s+Math.cos(m)*v,M=i+Math.sin(m)*v;if(r(_,M)!==G.pasture||!u(_,M,8)||!f(_,M)||o.some(y=>(y.x-_)**2+(y.z-M)**2<3.4**2))continue;const S=t(),b=t()<.13;o.push({x:_,z:M,y:e.ground(_,M),a:g+(t()-.5)*(t()<.7?1.3:6),pose:S<.6?"grazing":S<.82?"standing":"lying",size:(b?.6:.95)+.1*t()}),d++}}return o}function Jo(e){const r=[],t=[],o=[],a=[],n=[],u=[1,1,1],l=e==="lying",f=l?-.62:0;function c(m,v,_,M,S,b=0,y=0){const x=r.length/3;m.forEach(([w,z,k,A,C=0],D)=>{const F=m[Math.max(0,D-1)],T=m[Math.min(m.length-1,D+1)],L=Math.hypot(T[0]-F[0],T[1]-F[1])||1,V=(T[0]-F[0])/L,I=(T[1]-F[1])/L;for(let j=0;j<_;j++){const P=te*j/_,N=Math.cos(P),U=Math.sin(P),B=N>0?N*(1-y*Math.abs(U)*.2):N;r.push(w-I*B*k,z+V*B*k,v+C+U*A);const H=new pe(-I*N/Math.max(k,.01),V*N/Math.max(k,.01),U/Math.max(A,.01)).normalize();t.push(H.x,H.y,H.z);const q=typeof M=="function"?M(D,m.length):M;o.push(...q),a.push(S,b*Math.min(1,D/2))}});for(let w=0;w<m.length-1;w++)for(let z=0;z<_;z++){const k=x+w*_+z,A=x+w*_+(z+1)%_;n.push(k,A,k+_,A,A+_,k+_)}for(const[w,z]of[[0,1],[m.length-1,0]])for(let k=1;k<_-1;k++){const A=x+w*_;n.push(...z?[A,A+k+1,A+k]:[A,A+k,A+k+1])}}const s=m=>m+f;c([[-1.02,s(1.22),.1,.1],[-.97,s(1.17),.25,.21],[-.78,s(1.1),.35,.29],[-.45,s(1.04),.39,.33],[-.05,s(1),.42,.37],[.32,s(1.02),.4,.34],[.62,s(1.05),.36,.26],[.8,s(1.08),.27,.18]],0,14,u,1,0,1);const i=(m,v)=>m>v-3?[.09,.065,.06]:u;e==="grazing"?(c([[.62,1.13,.28,.2],[.86,1.02,.23,.15],[1.08,.8,.19,.12],[1.24,.57,.16,.1],[1.31,.44,.13,.09]],0,10,u,1,.5),c([[1.27,.52,.13,.1],[1.36,.38,.15,.115],[1.42,.24,.115,.09],[1.46,.12,.085,.075],[1.475,.045,.075,.075],[1.48,.02,.04,.05]],0,10,i,1,1)):(c([[.62,s(1.12),.29,.2],[.86,s(1.24),.23,.14],[1.04,s(1.38),.18,.11],[1.16,s(1.47),.15,.1]],0,10,u,1,.4),c([[1.08,s(1.53),.12,.1],[1.22,s(1.5),.15,.115],[1.38,s(1.41),.115,.09],[1.52,s(1.32),.085,.075],[1.6,s(1.27),.075,.075],[1.625,s(1.255),.04,.05]],0,10,i,1,1));const[p,g]=e==="grazing"?[1.24,.53]:[1.12,s(1.55)];for(const m of[-1,1])c([[p,g,.02,.03,m*.09],[p-.02,g+.01,.055,.02,m*.18],[p-.04,g-.01,.05,.015,m*.27],[p-.05,g-.02,.01,.01,m*.32]],0,5,[.06,.05,.05],0,1);const d=(m,v)=>m===v-1?[.05,.04,.035]:[.86,.84,.8];if(l)for(const m of[-1,1])c([[.55,.32,.13,.09,m*.2],[.78,.14,.08,.07,m*.26],[.5,.08,.055,.05,m*.3],[.3,.06,.05,.045,m*.3]],0,7,d,0),c([[-.72,.42,.24,.12,m*.22],[-.45,.2,.15,.1,m*.34],[-.7,.09,.07,.06,m*.42],[-.35,.06,.05,.05,m*.44]],0,7,d,0);else for(const m of[-1,1]){const v=m*.09;c([[.56,.92,.17,.1,m*.17],[.57+v*.4,.68,.1,.075,m*.18],[.56+v*.8,.45,.065,.055,m*.18],[.56+v,.2,.045,.042,m*.18],[.58+v,.09,.055,.05,m*.18],[.6+v,0,.07,.06,m*.18]],0,8,d,0),c([[-.78,1,.27,.12,m*.19],[-.75,.76,.18,.09,m*.21],[-.84-v*.5,.52,.09,.06,m*.2],[-.82-v,.24,.05,.045,m*.2],[-.79-v,.09,.055,.05,m*.2],[-.77-v,0,.07,.06,m*.2]],0,8,d,0)}l||c([[-.7,.72,.1,.12],[-.55,.62,.15,.17],[-.38,.63,.12,.15],[-.22,.7,.05,.07]],0,8,[.62,.38,.33],0),c([[-1.02,s(1.28),.025,.03],[-1.1,s(1.1),.02,.02],[-1.11,s(.8),.018,.018],[-1.1,s(.66),.05,.04],[-1.09,s(l?.63:.5),.012,.012]],0,5,(m,v)=>m>v-3?[.05,.045,.045]:[.8,.78,.74],0);const h=ke(r,n,o,null,t);return h.setAttribute("coat",new Ye(a,2)),h}function Qo(e){const r=new ve({vertexColors:!0}),t=e.landTextures?.grain??Vr();return r.onBeforeCompile=o=>{be(o,e),Ne(o,e),o.uniforms.grain={value:t},o.uniforms.herdTime=e.lampUniforms.rainClock,o.vertexShader=`uniform float herdTime;attribute vec2 coat;varying vec4 vHide;varying float vCoat;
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
        diffuseColor.rgb*=.62+.38*smoothstep(.1,.85,vHide.y);`)},r.customProgramCacheKey=()=>"holstein",r}function Xo(e){const r=e.herd;if(!r?.length)return;const t=Qo(e),o=new Map,a={},n=new Zr,u=new ro,l=new pe(0,1,0);for(const f of r){const c=f.pose+Math.floor(f.x/160)+":"+Math.floor(f.z/160);o.has(c)||o.set(c,[]),o.get(c).push(f)}for(const f of o.values()){const c=new eo(a[f[0].pose]??=Jo(f[0].pose),t,f.length);c.name="Holstein cattle",f.forEach((s,i)=>c.setMatrixAt(i,n.compose(new pe(s.x,s.y-.03,s.z),u.setFromAxisAngle(l,-s.a),new pe(s.size,s.size,s.size)))),c.computeBoundingSphere(),c.castShadow=c.receiveShadow=!0,e.put(c,620,!1,60)}}function Bt(e){if(!e.survey?.cover)return;const r=Ir(e);Eo(e,r),Ro(e,r),Xo(e)}const Zo=[114.8,-1382.5],et=e=>e.distance(...Zo)<450,rt={pintura:{roughness:.3,metalness:.04,side:ce,shadowSide:He},mate:{roughness:.75,metalness:.02,side:ce,shadowSide:He},metal:{roughness:.3,metalness:.7,side:ce,shadowSide:He},luz:{roughness:.2,metalness:0,side:ce},letrero:{roughness:.45,metalness:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2},vidrio:{roughness:.07,metalness:.35,color:1450013,transparent:!0,opacity:.36,depthWrite:!1,side:ce}};function ot(e,r){const t=new DataView(e).getUint32(0,!0),o=4+t,{base:a,paso:n,caja:u,partes:l}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),f=(s,i,p,g,d)=>{const h=new s(e.slice(i,i+p*g*s.BYTES_PER_ELEMENT)),m=new Float32Array(p*g);for(let v=0;v<g;v++)for(let _=0;_<p;_++)m[_*g+v]=d(h[v*p+_],v);return m},c=[a[0],a[1]-r,a[2]];return{box:u.map(([s,i,p])=>({x:s,y:i-r,z:p})),parts:l.map(({k:s,n:i,i:p,o:g})=>({kind:s,position:f(Uint16Array,o+g,i,3,(d,h)=>c[h]+d*n),normal:f(Int8Array,o+g+6*i,i,3,d=>d/127),uv:f(Uint16Array,o+g+9*i,i,2,d=>d/65535),index:new Uint16Array(e.slice(o+g+13*i,o+g+13*i+2*p))}))}}function Ot(e){const{truck:r}=e.survey;if(!r)return;const t=e.texture("/circunvalar/camabaja.webp");t.flipY=!1,t.anisotropy=8;for(const{kind:o,position:a,normal:n,uv:u,index:l}of r.parts){const f=new ze;f.setAttribute("position",new W(a,3)),f.setAttribute("normal",new W(n,3)),f.setAttribute("uv",new W(u,2)),f.setIndex(new W(l,1)),f.computeBoundingSphere();const c=new oo({name:"Parked truck "+o,map:o==="vidrio"?null:t,...rt[o]});c.onBeforeCompile=i=>be(i,e);const s=new ye(f,c);s.name="Parked truck "+o,s.castShadow=o!=="vidrio"&&o!=="letrero",s.receiveShadow=!0,o==="letrero"&&(s.renderOrder=2),e.put(s,420,!0,160)}}function $t(e){const r=e.survey.truck?.box;r?.forEach((t,o)=>e.course.panel(t,r[(o+1)%4],2.4,0,0,"steel"))}function qt({box:e},r,t){const[o,a,,n]=e,u=a.x-o.x,l=a.z-o.z,f=n.x-o.x,c=n.z-o.z,s=((r-o.x)*u+(t-o.z)*l)/(u*u+l*l),i=((r-o.x)*f+(t-o.z)*c)/(f*f+c*c);return s>-.15&&s<1.15&&i>-.05&&i<1.05}function Pr(e,r){const t=new DataView(e).getUint32(0,!0),{paleta:o,piezas:a,cables:n,carros:u}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),l=o.map(p=>new to(p).toArray()),f=2690-r;let c=4+t;const s=a.map(({nombre:p,alcance:g,n:d,i:h,lo:m,paso:v,suelta:_})=>{const M=new Uint16Array(e.slice(c,c+6*d)),S=new Uint8Array(e,c+6*d,5*d),b=new Int8Array(e,c+6*d,3*d),y=new Float32Array(3*d),x=new Int8Array(4*d),w=new Float32Array(3*d),z=new Uint8Array(d);for(let A=0;A<d;A++){for(let C=0;C<3;C++)y[3*A+C]=m[C]+M[C*d+A]*v[C]+(C===1&&!_?f:0),x[4*A+C]=b[C*d+A],w[3*A+C]=l[S[3*d+A]][C];z[A]=S[4*d+A]}const k=new Uint16Array(e.slice(c+11*d,c+11*d+2*h));return c+=11*d+2*h,{name:p,reach:g,loose:!!_,position:y,normal:x,color:w,glow:z,index:k}}),i=([p,g,d])=>[p,g+f,d];return{parts:s,drop:f,cables:n.map(({grueso:p,p:g})=>({gauge:p,points:g.map(i)})),paths:{cabin:u.cabina.map(p=>p.map(i)),wagon:u.vagon.map(p=>p.map(i))}}}function tt(e){const r=new ve({name:"Monserrate and Guadalupe",vertexColors:!0,side:ce});return r.onBeforeCompile=t=>{be(t,e),t.uniforms.floods={value:e.climate.street??0},t.vertexShader=`attribute float glow;varying float vGlow;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vGlow=glow;`),t.fragmentShader=`uniform float floods;varying float vGlow;
`+t.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
        #ifdef USE_FOG
          float lit=vGlow*vGlow*floods*exp(-pow(fogDensity*vFogDepth*.45,2.));
          gl_FragColor.rgb+=diffuseColor.rgb*vec3(1.,.76,.44)*lit*(.62+1.5*smoothstep(600.,2600.,vFogDepth));
        #endif`)},r.customProgramCacheKey=()=>"bogota-hills",r}function mr({position:e,normal:r,color:t,glow:o,index:a}){const n=new ze;return n.setAttribute("position",new W(e,3)),n.setAttribute("normal",new W(r,4,!0)),n.setAttribute("color",new W(t,3)),n.setAttribute("glow",new W(o,1,!0)),n.setIndex(new W(a,1)),n.computeBoundingSphere(),n}const Ce=150,We=16;function at(e){const r=2*(Ce+We),t=(e%r+r)%r,o=t<Ce+We,a=Math.min(1,(o?t:t-Ce-We)/Ce),n=.06,l=(a<n?a*a/(2*n):a>1-n?1-n-(1-a)**2/(2*n):a-n/2)/(1-n);return o?l:1-l}function Rt(e){const{hills:r}=e.survey;if(!r)return;const t=tt(e),o={};for(const u of r.parts){if(u.loose){o[u.name]=mr(u);continue}const l=new ye(mr(u),t);l.name="Hills • "+u.name,l.castShadow=l.receiveShadow=u.reach<5e3,u.reach>1e3&&l.layers.enable(ir),e.put(l,u.reach,!0)}for(const{gauge:u,points:l}of r.cables)e.cables.run(l.map(f=>new pe(...f)),u);const a=[["cabina","cabin",0],["vagon","wagon",70]].flatMap(([u,l,f])=>r.paths[l].map((c,s)=>{const i=new ye(o[u],t);return i.name="Hills • "+u+" "+(s+1),i.rotation.order="YZX",i.layers.enable(ir),e.group.add(i),p=>{const g=at(p+f),d=(s?1-g:g)*(c.length-1),h=Math.min(c.length-2,Math.floor(d)),m=d-h,v=c[h],_=c[h+1];i.position.set(...v.map((M,S)=>M+(_[S]-M)*m)),i.rotation.y=Math.atan2(v[2]-_[2],_[0]-v[0]),l==="wagon"&&(i.rotation.z=Math.atan2(_[1]-v[1],Math.hypot(_[0]-v[0],_[2]-v[2])))}}));let n=0;e.move=(u,l)=>{n=l??n+u;for(const f of a)f(n+45)},e.move(0)}const nt=[[-670,-2370,95,485],[-664,-2476,32,456],[-724,-2600,34,430],[-803,-3897,90,580]];function Wt({paths:e,drop:r},t,o,a){for(const[f,c,s,i]of nt)if((t-f)**2+(o-c)**2<s*s&&a>i+r)return!0;const n=([f,c],s)=>{const i=_=>[0,1,2].map(M=>(f[_][M]+c[_][M])/2),p=i(0),g=i(f.length-1),d=g[0]-p[0],h=g[2]-p[2],m=d*d+h*h,v=((t-p[0])*d+(o-p[2])*h)/m;return v<-.03||v>s?null:{away:Math.abs((t-p[0])*h-(o-p[2])*d)/Math.sqrt(m),y:f[Math.round(Math.max(0,Math.min(1,v))*(f.length-1))][1]}},u=n(e.wagon,.66),l=n(e.cabin,1.01);return!!(u&&u.away<7.5||l&&l.away<9&&a>l.y-2)}const st={suelo:"ground",cerca:"detail",medio:"near",lejos:"far",luz:"glow",marca:"mark"};function we(e,r){const t=new Uint8Array(e),o=4+new DataView(e).getUint32(0,!0);return JSON.parse(new TextDecoder().decode(t.subarray(4,o))).map(n=>{let u=o+n.o;const l=(h,m,v,_=0,M=1)=>{for(let S=0,b=0;S<n.n;S++){const y=t[u+S]|t[u+n.n+S]<<8;b=b+(y>>>1^-(y&1))&65535,h[m+S*v]=_+b*M}u+=2*n.n},f=(h,m,v)=>{for(let _=0,M=0;_<n.n;_++)M=M+t[u+_]&255,h[m+_*v]=M;u+=n.n},c=new Float32Array(n.n*3),s=new Float32Array(n.n*2),i=new Int8Array(n.n*4),p=new Uint8Array(n.n),g=[n.a[0],n.a[1]-r,n.a[2]];for(let h=0;h<3;h++)l(c,h,3,g[h],n.s[h]);for(let h=0;h<3;h++)f(i,h,4);for(let h=0;h<2;h++)l(s,h,2,0,n.u[h]);f(p,0,1);const d=n.n>65535?new Uint32Array(n.i):new Uint16Array(n.i);for(let h=0,m=0;h<n.i;h++){const v=t[u+h]|t[u+n.i+h]<<8|t[u+2*n.i+h]<<16;d[h]=m+=v>>>1^-(v&1)}return{tier:st[n.t],sheet:n.k,stage:n.r,position:c,normal:i,uv:s,layer:p,index:d}})}const Hr={distance:"/circunvalar/cerros/lejos.bin",relief:"/circunvalar/cerros/relieve.bin",cuts:"/circunvalar/cerros/cortes.bin",hillWalls:"/circunvalar/cerros/choques.bin",hillTrees:"/circunvalar/cerros/arboles.bin",rosettes:"/circunvalar/cerros/frailejones.bin",cover:"/circunvalar/cerros/cobertura.bin"},_e=e=>Object.fromEntries(Object.entries(Hr).map(([r,t])=>[r,t.replace("/cerros/","/"+e+"/")])),ar={norte:{...io,files:_e("norte")},calera:{...co,files:_e("calera")},septima:{...so,files:_e("septima")},yerbabuena:{...no,files:_e("yerbabuena")},tocancipa:{...ao,files:_e("tocancipa")}},ct=e=>ar[e.land]?.files??Hr,it=1e3,vr=(e,r,t)=>Math.max(r-e,e-t,0);function lt(e,r){const t={};for(const[u,l]of Object.entries(ar[e.land]?.tiles??Fo)){const[f,c]=u.split("_").map(Number);r.spots.some(([s,i])=>Math.hypot(vr(s,f*1024,f*1024+1024),vr(i,c*1024,c*1024+1024))<it)&&(t["tile"+u]=l)}if(e.land)return{need:t,bands:[],closest:1/0,lights:!1};const o=[lr("S"),lr("N")],a=new Set;let n=1/0;for(const{x:u,z:l}of o)for(let f=0;f<u.length;f+=60)for(const[c,s]of r.spots){const i=Math.hypot(u[f]-c,l[f]-s);n=Math.min(n,i),i<1300&&a.add(Math.floor(l[f]/1024))}return{need:t,bands:Ar.filter(u=>a.has(u)),closest:n,lights:!!Ke(e).street}}const fe=(e,r)=>{const t=new Int32Array(e),o=t.length/r;return Array.from({length:r},(a,n)=>t.subarray(n*o,(n+1)*o))},Le=(e,r)=>{const t=new Set(r);return e.map(o=>o.filter((a,n)=>!t.has(n)))},he=(e,r)=>e?r.map((t,o)=>{const a=new Int32Array(t.length+e[o].length);return a.set(e[o]),a.set(t,e[o].length),a}):r;function gr(e,{x:r,z:t,step:o,nx:a,nz:n},u){const l=new Uint16Array(e);if(l.length!==a*n)throw Error("Missing terrain heights");const f=(c,s)=>{const i=Math.max(0,Math.min(a-1,(c-r)/o)),p=Math.max(0,Math.min(n-1,(s-t)/o)),g=Math.min(Math.floor(i),a-2),d=Math.min(Math.floor(p),n-2),h=g+d*a,m=i-g,v=p-d;return((l[h]*(1-m)+l[h+1]*m)*(1-v)+(l[h+a]*(1-m)+l[h+a+1]*m)*v)*.125-u};return f.covers=(c,s)=>c>r&&c<r+(a-1)*o&&s>t&&s<t+(n-1)*o,f}function Br(e,r){if(!r)return e;const t=new Set,{index:o}=e;let a=0;for(const n of r)t.add(a+=n);return e.index=o.filter((n,u)=>!t.has(Math.floor(u/3))),e}function ut(e,r,t){if(!t[e.sheet])return e;const{position:o,uv:a}=e;if(e.sheet.startsWith("l-")&&t.lejos){const c=[0,1,2].map(s=>o[s]);r.distance(c[0],c[2])>3600&&(e.sheet="lejos")}const[,n,u,l,f]=t[e.sheet];for(let c=0;c<a.length/2;c++)a[2*c]=(o[3*c]-n)/l,a[2*c+1]=(o[3*c+2]-u)/f;return e}function ft(e,r,t){const{datum:o}=r,a=ar[r.land],n=JSON.parse(new TextDecoder().decode(e.cuts)),u=gr(e.relief,a?.relief??Lo,o),l=e.hills&&gr(e.hills,Ze.far,o),f=(c,s)=>l&&!u.covers(c,s)?l(c,s):u(c,s);return Object.assign(f,{datum:o,route:t,stageIndex:-1,hills:e.shrines&&Pr(e.shrines,o),cover:Ho(e.cover,a?.cover),wild:!0}),f.stand=(c,s)=>f.cover(c,s)===G.wood?1:0,f.meshes=Object.entries(e).flatMap(([c,s])=>{if(c.startsWith("tile")||c==="distance")return we(s,o).filter(p=>p.position.length).map(p=>ut(p,t,a?.photographs??To));if(c!=="far"&&c!=="glow"&&!/^-?\d+$/.test(c))return[];const i=Object.fromEntries(n[c]??[]);return we(s,o).map((p,g)=>Br(p,i[g])).filter(p=>p.index.length)}),f.walls=he(e.walls&&Le(fe(e.walls,8),n.choques),fe(e.hillWalls,8)),e.fences&&(f.walls=he(f.walls,fe(e.fences,8))),f.trees=he(e.trees&&Le(fe(e.trees,6),n.arboles),fe(e.hillTrees,6)),f.rosettes=fe(e.rosettes,6),f}const Ge={"-4":"/circunvalar/pista/z-4.bin","-3":"/circunvalar/pista/z-3.bin","-2":"/circunvalar/pista/z-2.bin","-1":"/circunvalar/pista/z-1.bin",0:"/circunvalar/pista/z0.bin",1:"/circunvalar/pista/z1.bin",2:"/circunvalar/pista/z2.bin",3:"/circunvalar/pista/z3.bin",4:"/circunvalar/pista/z4.bin",5:"/circunvalar/pista/z5.bin",far:"/circunvalar/pista/lejos.bin",marks:"/circunvalar/pista/marcas.bin",glow:"/circunvalar/pista/luces.bin",walls:"/circunvalar/pista/choques.bin",trees:"/circunvalar/pista/arboles.bin",fences:"/circunvalar/cercas.bin",truck:"/circunvalar/camabaja.bin",shrines:"/circunvalar/cerros.bin",hills:"/circunvalar/far.bin",land:"/circunvalar/land.bin",mouth:"/circunvalar/cerros/boca.bin",mouthCuts:"/circunvalar/cerros/boca-cortes.bin"},br={x:413,z:-3287},pt=e=>!["hills","land"].includes(e);function dt(e,r){const{x:t,z:o,step:a,nx:n,nz:u}=Ze.far;if(e.byteLength!==n*u*2)throw Error("Missing terrain heights");const l=new Uint16Array(e);return(f,c)=>{const s=oe((f-t)/a,0,n-1),i=oe((c-o)/a,0,u-1),p=Math.min(Math.floor(s),n-2),g=Math.min(Math.floor(i),u-2),d=p+g*n;return ue(ue(l[d],l[d+1],s-p),ue(l[d+n],l[d+n+1],s-p),i-g)*.125-r}}function nr(e){const r=[];for(let a=-200;a<=e.length+200;a+=32){const{x:n,z:u}=e.sample(a);r.push([n,u])}const t=r.map(a=>a[0]),o=r.map(a=>a[1]);return{spots:r,bounds:[Math.min(...t),Math.max(...t),Math.min(...o),Math.max(...o)],distance(a,n){let u=1/0;for(const[l,f]of r)u=Math.min(u,(a-l)**2+(n-f)**2);return Math.sqrt(u)}}}function ht(e){const r=nr(e),[,,t,o]=r.bounds;if(e.hills){const{need:l,bands:f,closest:c,lights:s}=lt(e,r),i=[...f,...f.length?["walls","trees","hills"]:[],...c<5500?["far","shrines",...s?["glow"]:[]]:[]];return{...l,...ct(e),...e.land?{}:{fences:Ge.fences},...fr(e,!!Ke(e).street,e.land?0:c),...Object.fromEntries(i.map(p=>[p,Ge[p]]))}}const a=Ar.filter(l=>l*1024<o+1300&&(l+1)*1024>t-1300),n=Ke(e).street?["glow"]:[];return{...fr(e,n.length),...Object.fromEntries([...a,...n,...et(r)?["truck"]:[],...r.distance(br.x,br.z)<900?["mouth","mouthCuts"]:[],"far","shrines","marks","walls","fences","trees","hills","land"].map(l=>[l,Ge[l]]))}}const mt=e=>new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),xe=new Map;async function Gt(e){const r=Object.entries(ht(e)),t=await Promise.all(r.map(async([o,a])=>{xe.has(a)||xe.set(a,zr(a,"Terrain unavailable for Av. Circunvalar"));try{const n=await xe.get(a);return Sr&&xe.delete(a),[o,pt(o)?await mt(n):n]}catch(n){throw xe.delete(a),n}}));return vt(Object.fromEntries(t),e)}const Ee=(e,r)=>{const t=new Int32Array(e),o=t.length/r;return Array.from({length:r},(a,n)=>t.subarray(n*o,(n+1)*o))};function vt(e,r){const{horizonGround:t,horizonTowers:o,horizonLights:a,...n}=e,u=r.hills?ft(n,r,nr(r)):gt(n,r);return u.horizon=fo(e,r),u}function gt({hills:e,land:r,far:t,marks:o,walls:a,fences:n,trees:u,truck:l,shrines:f,mouth:c,mouthCuts:s,...i},p){const g=p.datum+(ur[Be(p)]??0),d=dt(e,p.datum);d.datum=g,d.stageIndex=Object.keys(ur).indexOf(Be(p));const h=s?JSON.parse(new TextDecoder().decode(s)):{};d.meshes=Object.entries({...i,far:t}).flatMap(([y,x])=>{const w=Object.fromEntries(h[y]??[]);return we(x,g).map((z,k)=>Br(z,w[k])).filter(z=>z.index.length)}),c&&d.meshes.push(...we(c,g)),d.meshes.push(...we(o,g).filter(y=>y.stage===Be(p))),d.truck=l&&ot(l,g),d.hills=f&&Pr(f,g),d.walls=Ee(a,8),d.trees=Ee(u,6),s&&(d.walls=he(Le(d.walls,h.choques),h.mas_choques.map(y=>Int32Array.from(y))),d.trees=he(Le(d.trees,h.arboles),h.mas_arboles.map(y=>Int32Array.from(y)))),d.walls=he(d.walls,Ee(n,8)),d.route=nr(p);const m=new Uint8Array(r),{x:v,z:_,step:M,nx:S,nz:b}=Ze.land;return d.stand=(y,x)=>{const w=Math.floor((y-v)/M),z=Math.floor((x-_)/M);if(w<0||z<0||w>=S||z>=b)return 0;const k=2*(w+z*S);return ae(.67,.84,m[k]/255)*(1-ae(.34,.47,m[k+1]/255))},d}export{St as A,zt as B,Mt as C,Ft as D,Mo as E,Nt as F,Ut as G,jt as H,Bt as I,wt as J,Gt as K,kt as L,_t as M,Oe as N,Lo as O,Hr as P,mt as Q,ar as R,Vt as a,It as b,To as c,Fr as d,Dr as e,G as f,xt as g,Ot as h,Rt as i,Wt as j,Pt as k,Dt as l,Ht as m,No as n,yt as o,me as p,tr as q,Ur as r,Ne as s,$t as t,qt as u,Lt as v,or as w,At as x,Ct as y,Tt as z};
