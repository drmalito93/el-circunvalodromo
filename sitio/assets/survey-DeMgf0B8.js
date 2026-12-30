import{cd as Dr,ad as Cr,w as Ce,aK as Ar,am as dr,k as ge,aL as Ne,i as we,c as hr,bG as Tr,S as Fr,V as he,a3 as ne,a6 as de,z as Z,ai as ye,j as vr,v as We,aJ as Q,ce as Nr,aH as mr,p as Ge,n as gr,a7 as be,ag as R,a4 as se,ah as E,af as Ee,a0 as ae,_ as Ue,y as ie,a5 as Ur,I as jr,Q as Lr,u as Vr,e as Hr,s as Pr,r as Ie,M as Re,C as Ir,aj as er,ca as rr,bh as br,cf as _r,cc as Ye,cg as or,ch as Be}from"./index-CSUBYPHT.js";function Vo(e,r,t){const o=Dr[Cr(t).plants],a=r.position;return e.plantView?.set(a.x,a.y,a.z,o),o}function me(e,r,t,o,a,{cast:n=!1,receive:u=!0,taper:l}={}){const f=t.onBeforeCompile,i=t.customProgramCacheKey(),s=e.plantView??=new Ce(0,0,0,1),c=t.transparent||t.alphaTest>0,p=l??(c?"":`
    transformed.y=transformed.y*stemCover-.19*(1.-stemCover);
  `);return t.onBeforeCompile=v=>{f.call(t,v),v.uniforms.plantView={value:s},v.uniforms.plantRange={value:o},v.vertexShader=`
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
      ${p}
      #include <project_vertex>
    `),c&&(v.fragmentShader=`varying float stemCover;
`+v.fragmentShader.replace("#include <alphatest_fragment>",`
          diffuseColor.a*=stemCover;
          #include <alphatest_fragment>
        `))},t.customProgramCacheKey=()=>i+"-rooted"+p,t.userData.rooted=!0,new Ar(e,r,t,o,a,n,u)}function Ho(e){const[r,t,o]=dr(e.track),a=-r/t,n=-o/t,u=e.group.children.filter(g=>g.userData.rockShadow);if(!u.length)return;let l=1/0,f=1/0,i=-1/0,s=-1/0,c=1/0,p=-1/0;const v=[];for(const{geometry:g}of u){const z=g.attributes.position.array,_=new Float32Array(z.length);for(let x=0;x<z.length;x+=3){const y=z[x+1],M=z[x]+y*a,S=z[x+2]+y*n;_[x]=M,_[x+1]=S,_[x+2]=y,l=Math.min(l,M),f=Math.min(f,S),i=Math.max(i,M),s=Math.max(s,S),c=Math.min(c,y),p=Math.max(p,y)}v.push({light:_,index:g.index.array})}l=Math.floor(l)-3,f=Math.floor(f)-3;const h=Math.min(1.33,4096/Math.max(i-l+4,s-f+4)),m=Math.ceil((i-l+3)*h),d=Math.ceil((s-f+3)*h);c=Math.floor(c)-4;const b=255/(p-c),w=new Uint8Array(m*d);for(const{light:g,index:z}of v){for(let _=0;_<g.length;_+=3)g[_]=(g[_]-l)*h-.5,g[_+1]=(g[_+1]-f)*h-.5,g[_+2]=(g[_+2]-c)*b;for(let _=0;_<z.length;_+=3){const x=3*z[_],y=3*z[_+1],M=3*z[_+2],S=g[x],C=g[x+1],A=g[x+2],F=Math.ceil(Math.min(S,g[y],g[M])),T=Math.floor(Math.max(S,g[y],g[M])),N=Math.ceil(Math.min(C,g[y+1],g[M+1])),L=Math.floor(Math.max(C,g[y+1],g[M+1]));if(F>T||N>L)continue;const V=g[y]-S,H=g[y+1]-C,P=g[M]-S,j=g[M+1]-C,U=V*j-H*P;if(Math.abs(U)<1e-7)continue;const B=j/U,I=-P/U,$=-H/U,K=V/U,G=g[y+2]-A,Y=g[M+2]-A;for(let O=N;O<=L;O++){let re=(F-S)*B+(O-C)*I,J=(F-S)*$+(O-C)*K;for(let X=F,W=O*m+X;X<=T;X++,re+=B,J+=$,W++){if(re<0||J<0||re+J>1)continue;const ce=Math.round(A+re*G+J*Y);ce>w[W]&&(w[W]=ce)}}}}const k=new ge(w,m,d,Ne);k.name="Hășmaș • solar elevation",k.magFilter=k.minFilter=we,k.needsUpdate=!0;function D(g,z,_){const x=Math.floor((g+z*a-l)*h),y=Math.floor((_+z*n-f)*h);return x>=0&&x<m&&y>=0&&y<d&&w[y*m+x]>(z+2-c)*b}return e.scarp={map:k,shade:D,uniforms:{scarpDepth:{value:k},scarpFrame:{value:new Ce(l,f,h/m,h/d)},scarpRay:{value:new Ce(a,n,c,255/b)}}},e.scarp}function Br(e,r){r.scarp&&(Object.assign(e.uniforms,r.scarp.uniforms),e.fragmentShader=`
    uniform sampler2D scarpDepth;
    uniform vec4 scarpFrame,scarpRay;
  `+e.fragmentShader.replace("reflectedLight.indirectDiffuse*=1.-loss.r",`
      vec2 scarpUV=(inWood.xz+scarpRay.xy*inWood.y-scarpFrame.xy)*scarpFrame.zw;
      float blocker=scarpRay.z+texture2D(scarpDepth,scarpUV).r*scarpRay.w;
      float rockShade=smoothstep(.88,3.8,blocker-inWood.y);
      loss.g=max(loss.g,.97*rockShade);
      reflectedLight.indirectDiffuse*=1.-loss.r`))}const le=512;function ve(e,r,t,o,a,n,u){const l=n/Math.max(.01,Math.hypot(o-r,a-t)),f=(a-t)*l,i=(r-o)*l;e.fillStyle=u,e.beginPath(),e.moveTo(r-f,t-i),e.lineTo(r+f,t+i),e.lineTo(o,a),e.fill()}function ze(e,r=1,t=1,o=1){return`rgb(${Math.round(e*r)},${Math.round(e*t)},${Math.round(e*o)})`}function qr(e,r){return hr(120,176,t=>{ve(t,60,172,60,14,2.2,"#674f39");for(let o=0;o<2;o++){const a=o?1:-1,n=r?7:13;for(let u=0;u<n;u++){const l=(u+e()*.7)/n,f=(.46+.47*e())*Math.sqrt(1-l*l),i=170-l*141,s=60+a*f*(r?42:55),c=i-14-e()*(r?19:35),p=111+67*l+52*e();if(ve(t,60,i,s,c,r?1.26:1.75,ze(p*.59,.87,.82,.59)),r){const v=e()*2.2-.91,h=(7+10*e())*(1.18-.37*l),m=h*(.23+.46*e());t.save(),t.translate(s,c),t.rotate(a*v),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(m*1.1,-.08*h,m,-1.03*h,0,-1.63*h),t.lineTo(0,0),t.fillStyle=ze(p,.89,1,.65),t.fill(),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-m*1.23,-.17*h,-m,-1.15*h,0,-1.63*h),t.fillStyle=ze(p*(.65+.48*e()),.94,1,.57),t.fill(),t.restore()}else for(let v=0;v<14;v++){const h=v/14,m=de(60,s,h),d=de(i,c,h),b=v%2?-1:1,w=4+e()*8;ve(t,m,d,m+a*w*(.88+.67*b),d-w*(.82-.61*b),1.21+e()*.82,ze(p*(.65+.59*e()),.85,.98,.89))}}}},!1).image}let qe;function Po(){if(!qe){const r=Z(3765),t=Array.from({length:14},(o,a)=>qr(r,a>=7));qe=hr(4*le,2*le,o=>{for(let a=0;a<8;a++){const n=a>3;o.save(),o.translate(a%4*le+le/2,Math.floor(a/4)*le),o.beginPath(),o.rect(-le/2+5,5,le-10,le-10),o.clip();const u=(r()-.5)*68,l=s=>u*(s*s-.35*s),f=s=>505-446*s;for(let s=0;s<12;s++){const c=s/12,p=c+1/12;ve(o,l(c),f(c),l(p+.076),f(p+.076),(n?5:7)*(1-c)+1.4,"#695545")}const i=n?13:18;for(let s=0;s<2;s++)for(let c=0;c<i;c++){if(s&&r()<.32)continue;const p=(c+.62*r())/i,v=c%2?1:-1,h=n?.74+.26*Math.sin(p*3.1):.53+.48*Math.cos(2.07*p-.57),m=v*(166-76*s)*(.39+.72*r())*h,d=l(p),b=f(p),w=d+m,k=b-(n?83:43)*(.52+.9*r())-25*p,D=(n?-.16:.18)*(k-b),g=y=>[de(d,w,y),de(b,k,y)+4*y*(1-y)*D],[z,_]=g(.5);ve(o,d,b,z,_,2.7,"#53452e"),ve(o,z,_,w,k,1.7,"#776548");const x=n?3:5;for(let y=0;y<=x;y++){const M=y%2?-1:1,S=(y+r()*.72)/x,[C,A]=g(S),F=(n?101:86)*(.55+.55*r())*(1.09-.39*S),T=F*(n?.72:.46+r()*.22),N=t[(n?7:0)+Math.floor(r()*7)],L=v*(Math.atan2(Math.abs(m),b-k)+M*(.22+.86*r()));o.save(),o.translate(C,A),o.rotate(L),o.drawImage(N,-T*.5,-F*.96,T,F),o.restore()}}o.restore()}},!1).image}const e=new Tr(qe);return e.colorSpace=Fr,e.anisotropy=1,e}const xr=[[.47,.127,1,71],[.27,.158,1,82],[.6,.105,1,57],[.09,.195,1,70],[.38,.27,.87,18],[.34,.32,.86,18],[.23,.28,.87,16],[.054,.44,.77,11]];function Io(e){const r=Z(3601+e*7919),t=e<4,o=e===7,[a,n,u,l]=xr[e],f={pos:[],uv:[],col:[],idx:[]},i={pos:[],uv:[],col:[],idx:[]},s=t?.0082:o?.0048:.0087,c=he,p=new c(0,1,0),v=(r()-.47)*(t?.03:.094);function h(_){return new c(v*_*_+Math.sin(9*_)*.0019*_,_,.007*_*Math.sin(6*_+.7))}function m(_,x,...y){for(let M=0;M<x;M++)_.push(...y)}function d(_,x,y,M,S,C,A,F=0,T=1){const{pos:N,uv:L,col:V,idx:H}=f,P=N.length/3,j=x.clone().sub(_).normalize(),U=new c().crossVectors(j,Math.abs(j.y)>.94?new c(0,0,1):p).normalize(),B=new c().crossVectors(j,U).normalize();for(let I=0;I<=S;I++){const $=I/S,K=ne*$,G=U.clone().multiplyScalar(Math.cos(K)).addScaledVector(B,Math.sin(K)),Y=1+Math.sin(4*K)*.089;for(const[O,re,J,X]of[[_,y,F,C],[x,M,T,A]])N.push(...O.clone().addScaledVector(G,re*Y).toArray()),L.push($,J),m(V,1,X,X,X);if(I){const O=P+2*I;H.push(O-2,O,O-1),M&&H.push(O-1,O,O+1)}}}function b(_,x,y,M,S,C,A,F,T=2){const{pos:N,uv:L,col:V,idx:H}=i,P=N.length/3,j=Math.floor(r()*4),U=Math.cos(x),B=Math.sin(x),I=Math.sin(C),$=Math.cos(C),K=y*(r()-.47)*.27;for(let G=0;G<=T;G++){const Y=G/T,O=4*Y*(1-Y),re=K*O,J=F*(t?.46+.69*Y:.69+.44*Y),X=S*.5*(T===1?1:G===0?.81:G===T?.85:1.17);for(const W of[-1,1]){const ce=W*X;N.push(_.x+U*y*Y-B*(ce*$+re),_.y+Y*M+O*A+ce*I,_.z+B*y*Y+U*(ce*$+re)),L.push((j+.5+W*.49)/4,(t?.5:0)+.005+Y*.49);const fe=J*(1+W*I*.16);m(V,1,fe,fe,fe)}if(G){const W=P+2*G;H.push(W-2,W-1,W,W-1,W+1,W)}}}let w=-.052,k=s*1.66,D=.24;const g=[.012,.045,.23,.55,.78,1];for(const _ of g){const x=_*u,y=s*(1.005-_)**.81*(_<.04?1.45:1),M=.47+Math.min(_*9,.52)-.46*Math.min(1,Math.max(0,(x-a)/.24));d(h(w),h(x),k,y,8,D,M,w*7,x*7),k=y,w=x,D=M}if(t){for(let x=0;x<Math.floor(a*58);x++){const y=(.23+.94*r())*a,M=x*2.4+r()*.36,S=(.015+.057*r()**2)*(.54+y),C=h(y),A=C.clone().add(new c(Math.cos(M)*S,(r()-.68)*S,Math.sin(M)*S));if(d(C,A,9e-4+r()*.0013,0,3,.65,.82),S>.039){const F=C.clone().lerp(A,.57);d(F,F.clone().add(new c(Math.cos(M+.68)*.024,-.006,Math.sin(M+.68)*.024)),93e-5,0,3,.57,.84)}}const _=r()*ne;for(let x=0;x<l;x++){const y=(x+r()*.81)/l,M=a+(1-a)*y,S=h(M),C=_+x*2.4+r()*.77,A=n*(.64+r()*.54)*(1-.91*y)**.71*(.8+.2*Math.sin(11*y+.2)),F=A*(-.56+.73*y+.49*(r()-.49)),T=A*(.49+r()*.49),N=(r()-.5)*1.5,L=(.75+.48*r())*(.72+.65*y),V=Math.cos(C),H=Math.sin(C),P=S.clone().add(new c(A*V*.66,F*.75-.09*A,H*A*.66));x%2===0&&y<.69&&d(S,P,A*.013,0,3,.33,.51),b(S,C,A,F,T,N,-A*.098,L);for(let j=-1;j<2;j+=2){const U=.16+r()*.43,B=S.clone().add(new c(U*A*V,U*F-A*.36*U*(1-U),U*A*H)),I=(.37+r()*.32)*A,$=I*(y*.56-.37-r()*.51);b(B,C+j*(.3+r()*.43),I,$,T*.72,j*(.61+r()*.86),0,L*(.63+r()*.49),1)}}}else for(let _=0;_<l;_++){const x=(_+r()*.63)/l,y=a+(u-a)*x,M=_*2.399+r()*.92,S=(.54+r()*.54)*Math.sqrt(1-.8*x**2),C=n*S,A=(.085+(o?.31:.18)*r())*(1-.46*x),F=h(y),T=F.clone().add(new c(.41*C*Math.cos(M),.48*A,.41*C*Math.sin(M))),N=F.clone().lerp(T,.38);N.y-=C*.088,N.x+=C*.042*Math.sin(M),d(F,N,s*(1-x*.51)*.61,s*.39,4,.54,.67),d(N,T,s*.39,s*.27,4,.67,.78);for(let L=-1;L<=1;L++){const V=M+L*(.58+r()*.81),H=(.37+.34*r())*C,P=T.clone().add(new c(H*Math.cos(V),A*(.41+.36*r()),H*Math.sin(V)));d(T,P,s*.27,s*.076,3,.58,.75);const j=(.76+.53*r())*(.63+.59*x)*(L===0?1.02:.96),U=(o?.228:.155)*(.73+.51*r());for(let B=-1;B<=1;B++){const I=V+B*(.75+r()*.76),$=P.clone().lerp(T,B===0?.67:.35),K=U*(.39+r()*.66),G=U*(.27+r()*.92-.58*Math.abs(B));b($,I,K,G,U*(.77+.53*r()),(r()-.5)*2.77,.1*U,j*(.89+.31*r()))}(x>.36||o)&&b(P,V+Math.PI,.04,U*.88,U*.89,(r()-.5)*1.28,0,j,1)}}function z({pos:_,idx:x,col:y,uv:M}){return ye(_,x,y,M)}return{wood:z(f),crown:z(i),aspect:t?e===3?.56:.44:o?1.48:1.04}}const Or=[.51,.57,.65,.79,1.18,.89],$r=[.95,1.39,.53,.62,.45,1.25,.66,.46];function tr(e,r,t){const o=new DataView(e);let a=0;function n(){const l=o.getUint16(a,!0),f=o.getUint16(a+2,!0);a+=4;const i=new Float32Array(3*l),s=new Float32Array(2*l),c=new Float32Array(3*l);for(let h=0;h<l;h++,a+=12){const m=o.getUint16(a+10,!0)*1e-4;for(let d=0;d<3;d++)i[3*h+d]=o.getInt16(a+2*d,!0)/3e4,c[3*h+d]=m;s[2*h]=o.getInt16(a+6,!0)/4096,s[2*h+1]=o.getInt16(a+8,!0)/4096}const p=new Uint16Array(e,a,f);a+=2*f;const v=new We;return v.setAttribute("position",new Q(i,3)),v.setAttribute("color",new Q(c,3)),v.setAttribute("uv",new Q(s,2)),v.setIndex(new Q(p,1)),v.computeVertexNormals(),v.computeBoundingSphere(),v}const u=r.map(l=>{const f=n(),i=n();let s=1;for(const c of i.index.array)s=Math.min(s,i.attributes.position.getY(c));return{aspect:l,foot:s,wood:f,crown:i,layered:!0,atlas:t}});if(a!==e.byteLength)throw Error("Malformed woodland geometry");return u}function Rr(e,r){const t=tr(e,Or,0);return r&&t.push(...tr(r,$r,1)),t}const Wr=e=>e<4||e===5||e===8||e===9||e===10||e===13||e===15;let Oe;async function Bo(){return Oe||(Oe=await Promise.all(["/topography/crowns.bin","/topography/stand.bin"].map(e=>vr(e,"Missing woodland geometry")))),Rr(...Oe)}const Gr=[[.31,.164],[.28,.19],[.31,.196],[.065,.219],[.32,.306],[.17,.264],[.26,.31],[.05,.462],[.16,.155],[.054,.185],[.37,.136],[.19,.364],[.31,.212],[.49,.084]];function qo(e,r){const t=dr(e.track),o=-t[0]/t[1],a=-t[2]/t[1],n=[];let u=1/0,l=1/0,f=-1/0,i=-1/0;function s(g,z){u=Math.min(u,g),l=Math.min(l,z),f=Math.max(f,g),i=Math.max(i,z)}for(const g of r.values())for(const z of g)n.push(z),s(z.x,z.z);const c=e.buildings||[];for(const g of c)s(g.x,g.z);if(!n.length&&!c.length)return;const p=64;u=Math.floor(u)-p,l=Math.floor(l)-p;const v=Math.min(e.track.layby?3:1.75,4096/Math.max(f-u+p,i-l+p)),h=Math.ceil((f-u+p)*v),m=Math.ceil((i-l+p)*v),d=new Uint8Array(h*m*2);function b(g,z,_,x,y,M,S,C){if(_<=0)return;const A=v*x,F=v*y,T=_*v,N=(g-u)*v-.5+A*.5,L=(z-l)*v-.5+F*.5,V=Math.abs(A)*.5+T,H=Math.abs(F)*.5+T,P=Math.max(0,Math.ceil(N-V)),j=Math.min(h-1,Math.floor(N+V)),U=Math.max(0,Math.ceil(L-H)),B=Math.min(m-1,Math.floor(L+H)),I=A*A+F*F,$=1/(T*T),K=I?($-1/(T+.5*Math.sqrt(I))**2)/I:0,G=$-K*A*A,Y=$-K*F*F,O=-2*K*A*F,re=1/(1-C);for(let J=U;J<=B;J++){const X=J-L,W=X*O,ce=X*X*Y;let fe=2*(J*h+P)+S;for(let He=P;He<=j;He++,fe+=2){const Qe=He-N,Ze=ce+Qe*(W+Qe*G);if(Ze>=1)continue;const Pe=Math.min(1,(1-Ze)*re);d[fe]+=Math.round((255-d[fe])*M*Pe*Pe*(3-2*Pe))}}}for(const g of n){const{x:z,z:_,h:x,width:y,kind:M}=g,[S,C]=M===15?[.025,.62]:e.trees?.[M]?Gr[M]:xr[M===14?7:M],A=y*C,F=x<4,T=Wr(M);b(z,_,1.66*A+.39,0,0,F?.48:T?.38:.47,0,0),F||b(z,_,1.08+A*.42,0,0,.61,0,0);const N=x*(T?.88:.81),L=e.ground(z+o*N,_+a*N)-g.y,V=N/Math.min(1.95,Math.max(.69,1+L/N)),H=o*V,P=a*V,j=S*(T?.88:.85);F||b(z,_,.44,H*j,P*j,.44,1,.62);const U=z+j*H,B=_+j*P;b(U,B,A*(T?.99:1.16)+.29,H*(.87-j),P*(.87-j),T?.79:.86,1,.23),T&&b(z+.64*H,_+.64*P,.54*A+.19,.37*H,.37*P,.59,1,.14)}for(const g of e.rockFeet||[]){const z=Math.min(1,g.top/42);b(g.x,g.z,6+12*z,0,0,.135+.13*z,0,.07)}for(const{x:g,z,r:_}of c)b(g,z,_+2.7,0,0,.81,0,.17),b(g,z,_*.84,o*_,a*_,.95,1,.54);const w=new Ce(u,l,v/h,v/m),k=new ge(d,h,m,mr);k.magFilter=we,k.minFilter=Ge,k.generateMipmaps=!0,k.needsUpdate=!0,k.name="Canopy • indirect and direct light loss";function D(g,z,_=0){const x=Math.floor((g-u)*v),y=Math.floor((z-l)*v);return x<0||y<0||x>=h||y>=m?0:d[2*(x+h*y)+_]/255}for(const g of n){const z=D(g.x,g.z),_=D(g.x,g.z,1);e.scarp?.shade(g.x,g.y+g.h*.68,g.z)&&g.pigment.multiplyScalar(.72),g.trunk.multiplyScalar(1.16-.46*z),g.pigment.multiplyScalar(g.h<4?1.19-.39*z-.26*_:1.11-.12*z)}return{map:k,frame:w,sample:D}}function je(e,r,t=1){r.canopy&&(Nr(e,r),e.uniforms.canopyCover={value:r.canopy.map},e.uniforms.canopyFrame={value:r.canopy.frame},e.fragmentShader=`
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
  `),Br(e,r))}function Ke(e){if(e.cloudField)return e.cloudField;const r=Z(9145),t=new Uint8Array(256*256);for(let a=0;a<t.length;a++)t[a]=Math.floor(r()*256);const o=new ge(t,256,256,Ne);return o.wrapS=o.wrapT=gr,o.magFilter=we,o.minFilter=Ge,o.generateMipmaps=!0,o.needsUpdate=!0,e.cloudField=o}const Er=`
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
`,Yr=`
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
`,Kr=`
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
`,Jr=`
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
`;function Je(e){if(!e.cover){const r=e.cover=new ge(e.survey.land,640,640,mr);r.generateMipmaps=!0,r.minFilter=Ge,r.magFilter=we,r.needsUpdate=!0}return e.cover}function Oo(e){const r=e.texture("/topography/balea-cirques.webp",!0);return r.flipY=!1,{cirques:{value:r},crevices:{value:e.texture("/ground/marble_cliff_02_diff.webp")},crevicesN:{value:e.texture("/ground/marble_cliff_02_nor_gl.webp",!0)},terraces:{value:e.texture("/ground/aerial_rocks_02_diff.webp")},heath:{value:e.texture("/ground/aerial_rocks_04_diff.webp")},heathN:{value:e.texture("/ground/aerial_rocks_04_nor_gl.webp",!0)},veins:{value:e.texture("/ground/rock_face_diff.webp")}}}function $o(e,r,t){Object.assign(e.uniforms,t,{cover:{value:Je(r)},field:{value:Ke(r)},atmosphericLight:{value:r.scene.fog.color}}),e.fragmentShader=Er+e.fragmentShader.replace("#include <map_fragment>",Yr).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",Kr).replace("#include <opaque_fragment>",Jr).replace("#include <fog_fragment>","")}const Ro={a:{from:48,names:["monte","paramo","hojarasca","roca","roca_clara","asfalto_choachi","asfalto_liso","asfalto_gris","destapado","destapado_pasto","grava","roca_via","cemento_huella","cemento_piedra","losa_calera"],page:"/circunvalar/cerros/a3.webp"},b:{from:128,names:["strada_galv","strada_metal","pal_ext","reductor","corteza_clara"],page:"/circunvalar/cerros/b2.webp"},c:{from:32,names:["hojarasca_via","charco","malla_verde"],page:"/circunvalar/cerros/c1.webp"}},Xr={"-10_-7":"/circunvalar/cerros/z--10_-7.bin","-10_-8":"/circunvalar/cerros/z--10_-8.bin","-11_-7":"/circunvalar/cerros/z--11_-7.bin","-11_-8":"/circunvalar/cerros/z--11_-8.bin","-12_-7":"/circunvalar/cerros/z--12_-7.bin","-12_-8":"/circunvalar/cerros/z--12_-8.bin","-13_-8":"/circunvalar/cerros/z--13_-8.bin","-13_-9":"/circunvalar/cerros/z--13_-9.bin","-14_-11":"/circunvalar/cerros/z--14_-11.bin","-14_-7":"/circunvalar/cerros/z--14_-7.bin","-14_-8":"/circunvalar/cerros/z--14_-8.bin","-14_-9":"/circunvalar/cerros/z--14_-9.bin","-15_-10":"/circunvalar/cerros/z--15_-10.bin","-15_-11":"/circunvalar/cerros/z--15_-11.bin","-15_-12":"/circunvalar/cerros/z--15_-12.bin","-15_-8":"/circunvalar/cerros/z--15_-8.bin","-15_-9":"/circunvalar/cerros/z--15_-9.bin","-1_-1":"/circunvalar/cerros/z--1_-1.bin","-1_-2":"/circunvalar/cerros/z--1_-2.bin","-1_-3":"/circunvalar/cerros/z--1_-3.bin","-1_-4":"/circunvalar/cerros/z--1_-4.bin","-1_-5":"/circunvalar/cerros/z--1_-5.bin","-1_0":"/circunvalar/cerros/z--1_0.bin","-1_1":"/circunvalar/cerros/z--1_1.bin","-1_2":"/circunvalar/cerros/z--1_2.bin","-2_-2":"/circunvalar/cerros/z--2_-2.bin","-2_-3":"/circunvalar/cerros/z--2_-3.bin","-2_-4":"/circunvalar/cerros/z--2_-4.bin","-2_-5":"/circunvalar/cerros/z--2_-5.bin","-2_1":"/circunvalar/cerros/z--2_1.bin","-2_2":"/circunvalar/cerros/z--2_2.bin","-2_3":"/circunvalar/cerros/z--2_3.bin","-2_4":"/circunvalar/cerros/z--2_4.bin","-2_5":"/circunvalar/cerros/z--2_5.bin","-3_-2":"/circunvalar/cerros/z--3_-2.bin","-3_-4":"/circunvalar/cerros/z--3_-4.bin","-3_-5":"/circunvalar/cerros/z--3_-5.bin","-3_4":"/circunvalar/cerros/z--3_4.bin","-3_5":"/circunvalar/cerros/z--3_5.bin","-4_-1":"/circunvalar/cerros/z--4_-1.bin","-4_-2":"/circunvalar/cerros/z--4_-2.bin","-4_-3":"/circunvalar/cerros/z--4_-3.bin","-4_-4":"/circunvalar/cerros/z--4_-4.bin","-4_-5":"/circunvalar/cerros/z--4_-5.bin","-4_-6":"/circunvalar/cerros/z--4_-6.bin","-4_5":"/circunvalar/cerros/z--4_5.bin","-5_-1":"/circunvalar/cerros/z--5_-1.bin","-5_-2":"/circunvalar/cerros/z--5_-2.bin","-5_-3":"/circunvalar/cerros/z--5_-3.bin","-5_-5":"/circunvalar/cerros/z--5_-5.bin","-5_-6":"/circunvalar/cerros/z--5_-6.bin","-5_-7":"/circunvalar/cerros/z--5_-7.bin","-5_0":"/circunvalar/cerros/z--5_0.bin","-5_4":"/circunvalar/cerros/z--5_4.bin","-5_5":"/circunvalar/cerros/z--5_5.bin","-6_-1":"/circunvalar/cerros/z--6_-1.bin","-6_-2":"/circunvalar/cerros/z--6_-2.bin","-6_-6":"/circunvalar/cerros/z--6_-6.bin","-6_-7":"/circunvalar/cerros/z--6_-7.bin","-6_0":"/circunvalar/cerros/z--6_0.bin","-6_1":"/circunvalar/cerros/z--6_1.bin","-6_2":"/circunvalar/cerros/z--6_2.bin","-6_3":"/circunvalar/cerros/z--6_3.bin","-6_4":"/circunvalar/cerros/z--6_4.bin","-7_-1":"/circunvalar/cerros/z--7_-1.bin","-7_-2":"/circunvalar/cerros/z--7_-2.bin","-7_-3":"/circunvalar/cerros/z--7_-3.bin","-7_-4":"/circunvalar/cerros/z--7_-4.bin","-7_-5":"/circunvalar/cerros/z--7_-5.bin","-7_-6":"/circunvalar/cerros/z--7_-6.bin","-7_-7":"/circunvalar/cerros/z--7_-7.bin","-7_-8":"/circunvalar/cerros/z--7_-8.bin","-7_0":"/circunvalar/cerros/z--7_0.bin","-7_3":"/circunvalar/cerros/z--7_3.bin","-7_4":"/circunvalar/cerros/z--7_4.bin","-8_-1":"/circunvalar/cerros/z--8_-1.bin","-8_-2":"/circunvalar/cerros/z--8_-2.bin","-8_-3":"/circunvalar/cerros/z--8_-3.bin","-8_-4":"/circunvalar/cerros/z--8_-4.bin","-8_-5":"/circunvalar/cerros/z--8_-5.bin","-8_-6":"/circunvalar/cerros/z--8_-6.bin","-8_-7":"/circunvalar/cerros/z--8_-7.bin","-8_-8":"/circunvalar/cerros/z--8_-8.bin","-8_0":"/circunvalar/cerros/z--8_0.bin","-9_-7":"/circunvalar/cerros/z--9_-7.bin","-9_-8":"/circunvalar/cerros/z--9_-8.bin","0_-1":"/circunvalar/cerros/z-0_-1.bin","0_-2":"/circunvalar/cerros/z-0_-2.bin","0_-3":"/circunvalar/cerros/z-0_-3.bin","0_-4":"/circunvalar/cerros/z-0_-4.bin","0_-5":"/circunvalar/cerros/z-0_-5.bin","0_0":"/circunvalar/cerros/z-0_0.bin"},ar={"l-0_0":["/circunvalar/cerros/l-0_0.webp",1457.4,-8699.6,-4240,-4240],"l-0_1":["/circunvalar/cerros/l-0_1.webp",1457.4,-4799.6,-4240,-4240],"l-0_2":["/circunvalar/cerros/l-0_2.webp",1457.4,-899.6,-4240,-4240],"l-0_3":["/circunvalar/cerros/l-0_3.webp",1457.4,3000.4,-4240,-4240],"l-0_4":["/circunvalar/cerros/l-0_4.webp",1457.4,6900.4,-4240,-4240],"l-0_5":["/circunvalar/cerros/l-0_5.webp",1457.4,10800.4,-4240,-4240],"l-1_0":["/circunvalar/cerros/l-1_0.webp",-2442.6,-8699.6,-4240,-4240],"l-1_1":["/circunvalar/cerros/l-1_1.webp",-2442.6,-4799.6,-4240,-4240],"l-1_2":["/circunvalar/cerros/l-1_2.webp",-2442.6,-899.6,-4240,-4240],"l-1_3":["/circunvalar/cerros/l-1_3.webp",-2442.6,3000.4,-4240,-4240],"l-1_4":["/circunvalar/cerros/l-1_4.webp",-2442.6,6900.4,-4240,-4240],"l-1_5":["/circunvalar/cerros/l-1_5.webp",-2442.6,10800.4,-4240,-4240],"l-2_0":["/circunvalar/cerros/l-2_0.webp",-6342.6,-8699.6,-4240,-4240],"l-2_1":["/circunvalar/cerros/l-2_1.webp",-6342.6,-4799.6,-4240,-4240],"l-2_2":["/circunvalar/cerros/l-2_2.webp",-6342.6,-899.6,-4240,-4240],"l-2_3":["/circunvalar/cerros/l-2_3.webp",-6342.6,3000.4,-4240,-4240],"l-2_4":["/circunvalar/cerros/l-2_4.webp",-6342.6,6900.4,-4240,-4240],"l-2_5":["/circunvalar/cerros/l-2_5.webp",-6342.6,10800.4,-4240,-4240],"l-3_0":["/circunvalar/cerros/l-3_0.webp",-10242.6,-8699.6,-4240,-4240],"l-3_1":["/circunvalar/cerros/l-3_1.webp",-10242.6,-4799.6,-4240,-4240],"l-3_2":["/circunvalar/cerros/l-3_2.webp",-10242.6,-899.6,-4240,-4240],"l-3_3":["/circunvalar/cerros/l-3_3.webp",-10242.6,3000.4,-4240,-4240],"l-3_4":["/circunvalar/cerros/l-3_4.webp",-10242.6,6900.4,-4240,-4240],"l-3_5":["/circunvalar/cerros/l-3_5.webp",-10242.6,10800.4,-4240,-4240],"l-4_0":["/circunvalar/cerros/l-4_0.webp",-14142.6,-8699.6,-4240,-4240],"l-4_1":["/circunvalar/cerros/l-4_1.webp",-14142.6,-4799.6,-4240,-4240],"l-4_2":["/circunvalar/cerros/l-4_2.webp",-14142.6,-899.6,-4240,-4240],"l-4_3":["/circunvalar/cerros/l-4_3.webp",-14142.6,3000.4,-4240,-4240],"l-4_4":["/circunvalar/cerros/l-4_4.webp",-14142.6,6900.4,-4240,-4240],"l-4_5":["/circunvalar/cerros/l-4_5.webp",-14142.6,10800.4,-4240,-4240],"o-0_8":["/circunvalar/cerros/o-0_8.webp",1303.4,-3753.6,-1032,-1032],"o-0_9":["/circunvalar/cerros/o-0_9.webp",1303.4,-2753.6,-1032,-1032],"o-10_5":["/circunvalar/cerros/o-10_5.webp",-8696.6,-6753.6,-1032,-1032],"o-10_6":["/circunvalar/cerros/o-10_6.webp",-8696.6,-5753.6,-1032,-1032],"o-11_5":["/circunvalar/cerros/o-11_5.webp",-9696.6,-6753.6,-1032,-1032],"o-11_6":["/circunvalar/cerros/o-11_6.webp",-9696.6,-5753.6,-1032,-1032],"o-12_4":["/circunvalar/cerros/o-12_4.webp",-10696.6,-7753.6,-1032,-1032],"o-12_5":["/circunvalar/cerros/o-12_5.webp",-10696.6,-6753.6,-1032,-1032],"o-12_6":["/circunvalar/cerros/o-12_6.webp",-10696.6,-5753.6,-1032,-1032],"o-13_4":["/circunvalar/cerros/o-13_4.webp",-11696.6,-7753.6,-1032,-1032],"o-13_5":["/circunvalar/cerros/o-13_5.webp",-11696.6,-6753.6,-1032,-1032],"o-13_6":["/circunvalar/cerros/o-13_6.webp",-11696.6,-5753.6,-1032,-1032],"o-14_4":["/circunvalar/cerros/o-14_4.webp",-12696.6,-7753.6,-1032,-1032],"o-14_5":["/circunvalar/cerros/o-14_5.webp",-12696.6,-6753.6,-1032,-1032],"o-15_1":["/circunvalar/cerros/o-15_1.webp",-13696.6,-10753.6,-1032,-1032],"o-15_2":["/circunvalar/cerros/o-15_2.webp",-13696.6,-9753.6,-1032,-1032],"o-15_3":["/circunvalar/cerros/o-15_3.webp",-13696.6,-8753.6,-1032,-1032],"o-15_4":["/circunvalar/cerros/o-15_4.webp",-13696.6,-7753.6,-1032,-1032],"o-15_5":["/circunvalar/cerros/o-15_5.webp",-13696.6,-6753.6,-1032,-1032],"o-16_1":["/circunvalar/cerros/o-16_1.webp",-14696.6,-10753.6,-1032,-1032],"o-16_2":["/circunvalar/cerros/o-16_2.webp",-14696.6,-9753.6,-1032,-1032],"o-16_3":["/circunvalar/cerros/o-16_3.webp",-14696.6,-8753.6,-1032,-1032],"o-16_4":["/circunvalar/cerros/o-16_4.webp",-14696.6,-7753.6,-1032,-1032],"o-1_8":["/circunvalar/cerros/o-1_8.webp",303.4,-3753.6,-1032,-1032],"o-1_9":["/circunvalar/cerros/o-1_9.webp",303.4,-2753.6,-1032,-1032],"o-2_10":["/circunvalar/cerros/o-2_10.webp",-696.6,-1753.6,-1032,-1032],"o-2_11":["/circunvalar/cerros/o-2_11.webp",-696.6,-753.6,-1032,-1032],"o-2_8":["/circunvalar/cerros/o-2_8.webp",-696.6,-3753.6,-1032,-1032],"o-2_9":["/circunvalar/cerros/o-2_9.webp",-696.6,-2753.6,-1032,-1032],"o-3_10":["/circunvalar/cerros/o-3_10.webp",-1696.6,-1753.6,-1032,-1032],"o-3_11":["/circunvalar/cerros/o-3_11.webp",-1696.6,-753.6,-1032,-1032],"o-3_17":["/circunvalar/cerros/o-3_17.webp",-1696.6,5246.4,-1032,-1032],"o-3_18":["/circunvalar/cerros/o-3_18.webp",-1696.6,6246.4,-1032,-1032],"o-3_7":["/circunvalar/cerros/o-3_7.webp",-1696.6,-4753.6,-1032,-1032],"o-3_8":["/circunvalar/cerros/o-3_8.webp",-1696.6,-3753.6,-1032,-1032],"o-3_9":["/circunvalar/cerros/o-3_9.webp",-1696.6,-2753.6,-1032,-1032],"o-4_10":["/circunvalar/cerros/o-4_10.webp",-2696.6,-1753.6,-1032,-1032],"o-4_11":["/circunvalar/cerros/o-4_11.webp",-2696.6,-753.6,-1032,-1032],"o-4_17":["/circunvalar/cerros/o-4_17.webp",-2696.6,5246.4,-1032,-1032],"o-4_18":["/circunvalar/cerros/o-4_18.webp",-2696.6,6246.4,-1032,-1032],"o-4_8":["/circunvalar/cerros/o-4_8.webp",-2696.6,-3753.6,-1032,-1032],"o-4_9":["/circunvalar/cerros/o-4_9.webp",-2696.6,-2753.6,-1032,-1032],"o-5_10":["/circunvalar/cerros/o-5_10.webp",-3696.6,-1753.6,-1032,-1032],"o-5_11":["/circunvalar/cerros/o-5_11.webp",-3696.6,-753.6,-1032,-1032],"o-5_12":["/circunvalar/cerros/o-5_12.webp",-3696.6,246.4,-1032,-1032],"o-5_17":["/circunvalar/cerros/o-5_17.webp",-3696.6,5246.4,-1032,-1032],"o-5_18":["/circunvalar/cerros/o-5_18.webp",-3696.6,6246.4,-1032,-1032],"o-5_6":["/circunvalar/cerros/o-5_6.webp",-3696.6,-5753.6,-1032,-1032],"o-5_7":["/circunvalar/cerros/o-5_7.webp",-3696.6,-4753.6,-1032,-1032],"o-5_8":["/circunvalar/cerros/o-5_8.webp",-3696.6,-3753.6,-1032,-1032],"o-5_9":["/circunvalar/cerros/o-5_9.webp",-3696.6,-2753.6,-1032,-1032],"o-6_11":["/circunvalar/cerros/o-6_11.webp",-4696.6,-753.6,-1032,-1032],"o-6_12":["/circunvalar/cerros/o-6_12.webp",-4696.6,246.4,-1032,-1032],"o-6_13":["/circunvalar/cerros/o-6_13.webp",-4696.6,1246.4,-1032,-1032],"o-6_14":["/circunvalar/cerros/o-6_14.webp",-4696.6,2246.4,-1032,-1032],"o-6_15":["/circunvalar/cerros/o-6_15.webp",-4696.6,3246.4,-1032,-1032],"o-6_16":["/circunvalar/cerros/o-6_16.webp",-4696.6,4246.4,-1032,-1032],"o-6_17":["/circunvalar/cerros/o-6_17.webp",-4696.6,5246.4,-1032,-1032],"o-6_18":["/circunvalar/cerros/o-6_18.webp",-4696.6,6246.4,-1032,-1032],"o-6_5":["/circunvalar/cerros/o-6_5.webp",-4696.6,-6753.6,-1032,-1032],"o-6_6":["/circunvalar/cerros/o-6_6.webp",-4696.6,-5753.6,-1032,-1032],"o-6_7":["/circunvalar/cerros/o-6_7.webp",-4696.6,-4753.6,-1032,-1032],"o-7_11":["/circunvalar/cerros/o-7_11.webp",-5696.6,-753.6,-1032,-1032],"o-7_12":["/circunvalar/cerros/o-7_12.webp",-5696.6,246.4,-1032,-1032],"o-7_13":["/circunvalar/cerros/o-7_13.webp",-5696.6,1246.4,-1032,-1032],"o-7_14":["/circunvalar/cerros/o-7_14.webp",-5696.6,2246.4,-1032,-1032],"o-7_15":["/circunvalar/cerros/o-7_15.webp",-5696.6,3246.4,-1032,-1032],"o-7_16":["/circunvalar/cerros/o-7_16.webp",-5696.6,4246.4,-1032,-1032],"o-7_17":["/circunvalar/cerros/o-7_17.webp",-5696.6,5246.4,-1032,-1032],"o-7_5":["/circunvalar/cerros/o-7_5.webp",-5696.6,-6753.6,-1032,-1032],"o-7_6":["/circunvalar/cerros/o-7_6.webp",-5696.6,-5753.6,-1032,-1032],"o-7_7":["/circunvalar/cerros/o-7_7.webp",-5696.6,-4753.6,-1032,-1032],"o-8_10":["/circunvalar/cerros/o-8_10.webp",-6696.6,-1753.6,-1032,-1032],"o-8_11":["/circunvalar/cerros/o-8_11.webp",-6696.6,-753.6,-1032,-1032],"o-8_12":["/circunvalar/cerros/o-8_12.webp",-6696.6,246.4,-1032,-1032],"o-8_5":["/circunvalar/cerros/o-8_5.webp",-6696.6,-6753.6,-1032,-1032],"o-8_7":["/circunvalar/cerros/o-8_7.webp",-6696.6,-4753.6,-1032,-1032],"o-8_8":["/circunvalar/cerros/o-8_8.webp",-6696.6,-3753.6,-1032,-1032],"o-8_9":["/circunvalar/cerros/o-8_9.webp",-6696.6,-2753.6,-1032,-1032],"o-9_11":["/circunvalar/cerros/o-9_11.webp",-7696.6,-753.6,-1032,-1032],"o-9_12":["/circunvalar/cerros/o-9_12.webp",-7696.6,246.4,-1032,-1032],"o-9_5":["/circunvalar/cerros/o-9_5.webp",-7696.6,-6753.6,-1032,-1032],"o-9_6":["/circunvalar/cerros/o-9_6.webp",-7696.6,-5753.6,-1032,-1032],"o-9_9":["/circunvalar/cerros/o-9_9.webp",-7696.6,-2753.6,-1032,-1032],lejos:["/circunvalar/cerros/lejos.webp",1457.4,10800.4,-19840,-23740]},Qr={x:-16576,z:-12800,step:32,nx:544,nz:640};function Wo(e,r,t){if(e.stand)return e.stand(r,t);const o=Math.floor(r/10+320),a=Math.floor((t+864)/10+320);if(o<0||o>=640||a<0||a>=640)return R(r*.002,t*.003);const n=2*(o+a*640),u=e.land[n]/255,l=e.land[n+1]/255;return se(.67,.84,u)*(1-se(.34,.47,l))}const wr=`
  uniform sampler2D heathNoise,localLand;
  float pastureNoise(vec2 p){
    vec2 k=floor(p),f=fract(p);
    return texture2D(heathNoise,(k+.5+f*f*(3.-2.*f))/256.).r;
  }
  float meadowLum(vec3 c){return dot(c,vec3(.25,.62,.13));}
`,Zr=wr+`
  uniform sampler2D pastureDetail,cutHay,hayN,laneBase,laneDetail;
  varying vec4 vYard;
`,yr=`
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
`,eo=yr+`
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
`,ro=`
  // Soft shafts of sunlight cross the far woods above the hollow.
  float cloud=pastureNoise((hill.xz+rainClock*vec2(.94,.65))*.0021);
  float shadow=smoothstep(.13,.74,.72*cloud+.39*basin);
  outgoingLight*=mix(.62,1.08,shadow);
  #include <opaque_fragment>
`;function Go(e,r){e.map=r.texture("/ground/leafy_grass_diff.webp"),e.normalMap=r.texture("/ground/leafy_grass_nor_gl.webp",!0),e.normalScale.set(.66,.66);const t={pastureDetail:{value:r.texture("/ground/grass_ground_diff.webp")},cutHay:{value:r.texture("/ground/withered_grass_diff.webp")},hayN:{value:r.texture("/ground/withered_grass_nor_gl.webp",!0)},laneBase:{value:r.texture("/ground/grass_path_3_diff.webp")},laneDetail:{value:r.texture("/ground/grass_path_3_nor_gl.webp",!0)},heathNoise:{value:Ke(r)},localLand:{value:Je(r)}};e.onBeforeCompile=o=>{be(o,r),je(o,r),Object.assign(o.uniforms,t),o.vertexShader=`attribute vec4 yard; varying vec4 vYard;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vYard=yard;`),o.fragmentShader=Zr+o.fragmentShader.replace("#include <map_fragment>",eo).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 bladeNormal=mix(texture2D(normalMap,local).xyz,texture2D(hayN,hayUV).xyz,harvest)*2.-1.;
        bladeNormal=mix(bladeNormal,texture2D(laneDetail,lane).xyz*2.-1.,erosion);
        bladeNormal.xy*=normalScale;
        normal=normalize(tbn*bladeNormal);
      `).replace("#include <opaque_fragment>",ro)},e.customProgramCacheKey=()=>"gilau-fields"}function ue(e=!1){const r=[],t=[],o=[],a=[];for(let n=0;n<(e?1:2);n++)for(let u=0;u<3;u+=e?2:1){const l=u-1,f=(1-l*l)*.19,i=n?f:l,s=n?l:f,c=r.length/3;r.push(i,0,s,i+l*.046,1,s-.066),t.push(.5+.496*l,.003,.5+.496*l,.997),o.push(.39,.42,.45,1.08,1.06,1.04),u&&a.push(c-2,c-1,c,c,c-1,c+1)}return ye(r,a,o,t)}function Le(e,r=!1){const t=e.texture("/ground/verge.webp");t.anisotropy=4;const o=new Ue({map:t,vertexColors:!0,side:ie,alphaTest:.16,alphaToCoverage:!0});return o.onBeforeCompile=a=>{be(a,e,1.16),je(a,e,.87),Object.assign(a.uniforms,{vergeTime:e.lampUniforms.rainClock,breeze:{value:e.climate.wind},leafChance:{value:r?.032:e.andes&&!e.track.hills?.03:e.forest?.35:e.alpine?.064:.18}}),a.vertexShader=`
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
      `),r&&!e.steppe&&e.survey&&(a.uniforms.heathNoise={value:Ke(e)},a.uniforms.localLand={value:Je(e)},a.fragmentShader=wr+a.fragmentShader.replace("#include <color_fragment>",`
          ${yr}
          float silk=clamp(.61+1.56*meadowLum(diffuseColor.rgb),.65,1.81);
          diffuseColor.rgb=grass*silk*mix(vec3(1.),vColor.rgb,.64);
        `))},o.customProgramCacheKey=()=>r?e.steppe?"stubble":"standing-hay":"roadside-meadow",o}function Eo(e){const{track:r}=e,t=Z(165193),o=me(e,ue(),Le(e,!0),185,56),a=E(15003069),n=E(16773078),u=E(12304287),l=r.width*.5;for(let f=-86;f<r.length+106;f+=1.34){const i=r.sample(f);for(const s of[-1,1])for(let c=0;c<57;c++){const p=(c+t())/57,v=l+4.87+p*(63+61*p),h=Ee(i,v*s,0,(t()-.5)*(3.57+6*p)),{x:m,z:d}=h,b=R(.051*m+.019*d,.022*d+.009*m),w=R(m*.202,d*.235),k=R(m*.037-57.2,.027*d),D=se(.19,.62,b*.69+w*.31);if(t()>.17+.78*D-.12*p||p>.39&&Math.abs(i.curvature)>.012&&s*i.curvature>0||e.hamlet.clear(m,d,1.1)||e.nearest(m,d).d<l+4.44)continue;const g=e.ground(m,d),z=(.28+.37*D+.17*w+.23*t())*(.73+.43*p),_=(.66+.76*t()+.76*p)*(.78+.36*D),x=a.clone().lerp(n,ae(.65*k+.46*w+t()*.33-.12));x.lerp(u,.11+.53*(1-D)),x.multiplyScalar(.96+.29*t()),o.add(m,g-.087*z,d,0,t()*ne,0,_,z,_,x,1)}}o.finish(ue(!0))}function Yo(e){const{track:r,forest:t,alpine:o}=e,a=Z(r.length+8423),n=r.width*.5,u=me(e,ue(),Le(e),107,35),l=E(e.steppe?12037984:e.gorge||e.andes?8367948:t?10008162:o?11123042:10598756),f=E(e.steppe?16766865:e.gorge||e.andes?12041562:t?14791008:o?15514985:16766092),i=E(16508318,1.5),s=E(e.gorge||e.andes?5467708:t?6911817:10128225),c=e.gorge?.166:t?.255:o?.204:.239;for(let p=-52;p<r.length+62;p+=c){const v=r.sample(p);for(const h of[-1,1]){const m=R(p*.039,h),d=R(p*.012,h*76);for(let b=0;b<8;b++){const w=(b+a())/8,k=.44+.26*R(p*.37,7.23*h)+.18*(d-.45),D=n+k+w*w*(t?6.6:o?10.3:8.7);if(r.gallery&&p>r.gallery[0]-1&&p<r.gallery[1]+1&&D<6.56)continue;const g=Ee(v,h*D,0,(a()-.5)*1.3),z=R(g.x*.62,g.z*.62)*.56+m*.44,_=.07+1.79*(z-.08)+.61*(d-.49)-w*.16;if(a()>ae(_,.11,1))continue;const x=e.ground(g.x,g.z),y=e.ground(g.x+.52,g.z)-x,M=e.ground(g.x,g.z+.52)-x,S=Math.hypot(y,M);if(S>(e.gorge?.72:.54))continue;const C=1-se(.24,.57,S)*.68,A=.49+.47*R(g.x*.32,g.z*.32)+.49*a(),F=se(.41,1.36,D-n),T=(.22+z*.47+.23*a()**2)*A*(.51+F*.63)*C*(e.steppe?.81:t?.88:1)*(e.survey?.lawn?.(g.x,g.z)?.42:1),N=T*(.73+a()*.68),L=ae(R(g.x*.21,g.z*.21)*1.43+a()*.49-(e.steppe?.254:e.gorge||e.andes?.98:t?.73:.51)),V=l.clone().lerp(f,L).lerp(s,.54*w*d);e.survey?.cover?.(g.x,g.z)===2&&V.lerp(i,.45+.4*z),V.multiplyScalar((.76+a()*.61)*(.91+.25*z)),u.add(g.x,x-T*.076-.009,g.z,0,a()*ne,0,N,T,N,V,1)}}}u.finish(ue(!0))}function Ko(e){const r=Z(319247),t=me(e,ue(),Le(e,!0),163,63);for(let o=-48;o<e.track.length+64;o+=1.02){const a=e.track.sample(o);for(const n of[-1,1]){const u=R(.021*o,n*27);for(let l=6.9;l<53;l+=.89+.027*l){const f=Ee(a,(l+(.89+.019*l)*(1.56*r()-.78))*n,0,1.66*r()-.83),{x:i,z:s}=f;if(e.vines?.inside(i,s)&&r()>.13||Math.abs(a.curvature)>.008&&e.nearest(i,s).d<6.12)continue;const c=R(i*.098,s*.072);if(r()*.72>c+.17)continue;const p=e.ground(i,s);if(p<e.waterLevel+.79)continue;const v=.79+.84*r()+.022*l,h=(.226+.394*r())*(.63+.62*c)*(.74+.7*u),m=E(u>.57?15714938:c>.42?12627287:14270328,.73+r()*.62);t.add(i,p-.035,s,0,.51+r()*2.49,0,v,h,v,m,1)}}}t.finish(ue(!0))}const oo={x:1457.4,z:10800.4,step:4,nx:4960,nz:5934},ee={pasture:0,wood:1,moor:2,potato:16},{x:oe,z:te,step:q,nx:pe,nz:Ae}=oo,Se={16:1.1,32:.85,48:1};function to(e){const r=new Uint8Array(e);if(r.length!==pe*Ae)throw Error("Missing land cover");const t=(o,a)=>{const n=Math.floor((oe-o)/q),u=Math.floor((te-a)/q);return n<0||u<0||n>=pe||u>=Ae?ee.wood:r[n+u*pe]};return t.data=r,t}function ao(e){const{cover:r,route:t}=e.survey,[o,a,n,u]=t.bounds,l=2200,f=ae(Math.floor((oe-a-l)/q),0,pe-1),i=ae(Math.ceil((oe-o+l)/q),f+1,pe),s=ae(Math.floor((te-u-l)/q),0,Ae-1),c=ae(Math.ceil((te-n+l)/q),s+1,Ae),p=i-f,v=c-s,h=new Uint8Array(p*v);for(let d=0;d<v;d++)h.set(r.data.subarray(f+(d+s)*pe,i+(d+s)*pe),d*p);const m=new ge(h,p,v,Ne);return m.unpackAlignment=1,m.needsUpdate=!0,m.name="Land cover",{map:m,corner:new Hr(oe-f*q,te-s*q)}}function zr(){const e=Z(4177),r=new Uint8Array(65536).map(()=>e()*256),t=new ge(r,256,256,Ne);return t.wrapS=t.wrapT=gr,t.magFilter=t.minFilter=we,t.needsUpdate=!0,t}function Jo(e,r,t,o="#include <map_fragment>"){const a=t==="near"||t==="remote",n=r.landTextures??={...ao(r),grain:zr()};Object.assign(e.uniforms,{landCover:{value:n.map},landCorner:{value:n.corner},landGrain:{value:n.grain},blades:{value:r.texture("/ground/leafy_grass_diff.webp")},hay:{value:r.texture("/ground/withered_grass_diff.webp")}}),e.fragmentShader=`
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
    vec2 at=(landCorner-spot)/${q.toFixed(1)}-.5+(vec2(speck(spot*.31),speck(spot.yx*.31+40.))-.5)*1.3;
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
      else if(code>2.)bare+=share;
    }
    ${a?`vec3 photo=texture2D(map,vMapUv).rgb,wide=textureLod(map,vMapUv,${t==="remote"?"2.":"3.5"}).rgb;`:"vec3 wide=vec3(.055);"}
    float tone=clamp(grey(wide)/.055,.55,1.7);
    float leaf=grey(texture2D(blades,spot*.41).rgb)*5.2,leafFar=grey(texture2D(blades,spot*.057+.3).rgb)*5.2;
    float straw=grey(texture2D(hay,spot*.36).rgb)*2.9,strawFar=grey(texture2D(hay,spot*.049).rgb)*2.9;
    float near=1.-smoothstep(18.,95.,away),middle=1.-smoothstep(140.,620.,away);
    float grass=mix(mix(1.,leafFar,.55*middle),leaf*leaf*.95+.05,near*.8);
    float dry=mix(mix(1.,strawFar,.6*middle),straw,near*.75);
    // Grazed meadow: short, with ranker clumps where the cattle leave it.
    vec3 meadow=mix(vec3(.052,.083,.017),vec3(.098,.112,.03),clamp(1.5*broad+.5*patches-.55,0.,1.));
    meadow*=grass*(.82+.36*patches)*(1.-.3*middle*smoothstep(.62,.86,tuft));
    // Tussock grass of the páramo, yellow above and dark in between.
    float clumps=mix(.55,smoothstep(.25,.72,.6*tuft+.4*fine),middle);
    vec3 tussock=mix(vec3(.066,.066,.024),mix(vec3(.205,.168,.062),vec3(.16,.15,.055),patches),clumps)*dry*(.8+.4*broad);
    vec3 litter=mix(vec3(.034,.05,.016),vec3(.066,.076,.027),patches)*grass*(.7+.6*tuft);
    vec3 field=meadow;
    if(sown>0.&&${a}){
      float kind=floor(sown/16.),angle=(sown-16.*kind)*${(Math.PI/16).toFixed(7)};
      float gauge=kind<1.5?${Se[16].toFixed(2)}:kind<2.5?${Se[32].toFixed(2)}:${Se[48].toFixed(2)};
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
    ground+=bare*mix(wide,vec3(.13,.115,.09),.45)*(.7+.6*mix(1.,straw,near*.7));
    // The photograph varies from slope to slope. Its hue is less reliable.
    ground*=mix(tone,1.,.35*crop+.3*moor);
    ${a?"ground=mix(ground,ground*wide/max(.012,grey(wide)),.22);":""}
    ${a?`float grit=.8+.26*patches+.3*speck(spot*.21);
    diffuseColor.rgb*=mix(photo*1.75*grit,ground*${nr.toFixed(2)},1.-smoothstep(420.,1500.,away)*.8);`:`diffuseColor.rgb=mix(diffuseColor.rgb,ground*${nr.toFixed(2)},.8);
    }`}
  `)}const nr=1.85,sr=(e,r)=>{const t=new Ue({vertexColors:!0,side:ie});return t.onBeforeCompile=o=>{be(o,e),je(o,e),o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal=normalize(mix((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal,.45));`)},t.customProgramCacheKey=()=>"hill-crops-"+r,t};function no(){const e=Z(911),r=[],t=[],o=[],a=(n,u,l,f,i,s,c,p)=>{const v=Math.cos(f),h=Math.sin(f),m=r.length/3,d=.55;r.push(n,u,l,n+v*i*d-h*c,u+s*.9,l+h*i*d+v*c,n+v*i,u+s*.72,l+h*i,n+v*i*d+h*c,u+s*.9,l+h*i*d-v*c);for(const b of[.42,1,1.12,1])t.push(.082*b*p,.142*b*p,.036*b*p);o.push(m,m+1,m+2,m,m+2,m+3)};for(let n=0;n<4;n++){const u=-.56+.375*n+.06*(e()-.5),l=.07*(e()-.5),f=e()*ne;for(let i=0;i<10;i++){const s=f+i*2.4,c=i/10,p=.15*(1-c);a(u+p*Math.cos(s),.05+.34*c,l+p*Math.sin(s),s+.5*(e()-.5),.17+.08*e(),.04+.1*e(),.052+.018*e(),.55+.6*c+.3*e())}if(n%2){const i=r.length/3,s=.47+.05*e();r.push(u-.035,s,l,u+.035,s,l-.02,u,s+.03,l+.05);for(let c=0;c<3;c++)t.push(.62,.55,.68);o.push(i,i+1,i+2)}}return ye(r,o,t)}function so(){const e=Z(377),r=[],t=[],o=[];for(let a=0;a<6;a++){const n=-.62+.25*a+.05*(e()-.5),u=.06*(e()-.5);for(let l=0;l<4;l++){const f=l*2.4+e(),i=.05+.17*e(),s=.42+.2*e(),c=Math.cos(f),p=Math.sin(f),v=r.length/3,h=.021;r.push(n-p*h,0,u+c*h,n+p*h,0,u-c*h,n+c*i*.45-p*h,s*.6,u+p*i*.45+c*h,n+c*i*.45+p*h,s*.6,u+p*i*.45-c*h,n+c*i,s,u+p*i);for(const[m,d,b]of[[.24,.28,.17],[.24,.28,.17],[.1,.18,.085],[.1,.18,.085],[.14,.22,.095]])t.push(m,d,b);o.push(v,v+1,v+2,v+2,v+1,v+3,v+2,v+3,v+4)}}return ye(r,o,t)}const co=112;function lo(e,r){const{cover:t}=e.survey,o=Z(5521),a={16:me(e,no(),sr(e,"potato"),78,24),32:me(e,so(),sr(e,"onion"),78,24)};Ve(e,co,(n,u)=>{const l=t(n,u),f=l&240;if(f!==16&&f!==32)return;const i=(l&15)*Math.PI/16,s=Math.cos(i),c=Math.sin(i),p=Se[f],v=1.5,h=n*s+u*c,m=u*s-n*c;for(let d=Math.floor((h-3)/v);d<=(h+3)/v;d++)for(let b=Math.floor((m-3)/p);b<=(m+3)/p;b++){const w=(d+.5)*v,k=(b+.5)*p,D=w*s-k*c,g=w*c+k*s;if(Math.abs(D-n)>=2||Math.abs(g-u)>=2||o()<.07||!r(D,g,1.6))continue;const z=e.ground(D,g),_=(e.ground(D+s*.7,g+c*.7)-e.ground(D-s*.7,g-c*.7))/1.4;if(Math.abs(_)>.9)continue;const x=(.85+.3*R(D*.06,g*.06))*(.86+.28*o());a[f].add(D,z-.03,g,0,o()<.5?-i:Math.PI-i,0,1,x,.9+.2*o(),E(16777215,.8+.4*o())),Math.abs(_)>.03&&io(a[f],_,D,g)}});for(const n in a)a[n].finish(null)}function io(e,r,t,o){const a=e.buckets.get(Math.floor(t/e.chunk)*1e4+Math.floor(o/e.chunk));if(!a)return;const n=a.m.length-16;Math.abs(a.m[n+12]-t)>.01||(a.m[n+1]=r*(a.along??1))}const De=262;function uo({route:e}){const[r,t,o,a]=e.bounds,n=Math.ceil(De/q),u=Math.floor((oe-t)/q)-n,l=Math.floor((te-a)/q)-n,f=Math.floor((oe-r)/q)+n+1-u,i=Math.floor((te-o)/q)+n+1-l,s=new Float32Array(f*i).fill(De**2);for(const[p,v]of e.spots){const h=Math.floor((oe-p)/q)-u,m=Math.floor((te-v)/q)-l;for(let d=m-n;d<=m+n;d++){const b=(te-(d+l+.5)*q-v)**2;for(let w=h-n,k=w+d*f;w<=h+n;w++,k++){const D=b+(oe-(w+u+.5)*q-p)**2;D<s[k]&&(s[k]=D)}}}const c=[];for(let p=0;p<s.length;p++)s[p]<De**2&&c.push(oe-(p%f+u+.5)*q,te-(Math.floor(p/f)+l+.5)*q,Math.sqrt(s[p]));return Float32Array.from(c)}function Ve(e,r,t){const o=e.survey.squares??=uo(e.survey);for(let a=0;a<o.length;a+=3)o[a+2]<r&&t(o[a],o[a+1],o[a+2])}function Mr(e){return(r,t,o)=>{if(!e.survey.green(r,t))return!1;const a=e.nearest(r,t);return a.d>e.track.edge(a.s,a.lateral)+o}}function fo(e,r){const{cover:t}=e.survey,o=Z(90417),a=me(e,ue(),Le(e),118,40),n=E(12835962),u=E(9944412),l=E(16774072,1.75),f=E(16178314,1.6);Ve(e,78,(i,s)=>{const c=t(i,s),p=c===ee.moor;if(c>1&&!p)return;const v=p?5:c?1:5;for(let h=0;h<v;h++){const m=i+4*o()-2,d=s+4*o()-2,b=R(m*.11,d*.11),w=R(m*.031+9,d*.031);if(o()>(p?.62+.5*b:.12+.95*b)||!r(m,d,3.2))continue;const k=p?.42+.42*o()*b+.2*b:.14+.34*b*b+.12*o(),D=p?.55+.5*o():.5+.55*o(),g=p?l.clone().lerp(f,o()):n.clone().lerp(u,b).lerp(l,.2*se(.55,.9,w));a.add(m,e.ground(m,d)-.06*k,d,0,o()*ne,0,D,k,D,g.multiplyScalar(.72+.5*o()),1)}}),a.finish(ue(!0))}function Xo(e,r){const{cover:t}=e.survey,o=Z(22061),a=(n,u)=>t(n,u)===ee.wood;Ve(e,De,(n,u,l)=>{const f=t(n,u);if(f===ee.wood&&o()<(l>96?.2:l>28?.09:0)){const h=n+4*o()-2,m=u+4*o()-2,d=R(h*.017,m*.019),b=a(n+8,u)&&a(n-8,u)&&a(n,u+8)&&a(n,u-8),w=d>.68,k=(b?6.5+7*o()+5*d:3.4+4.5*o())*(w?1.25:1),D=w?o()<.7?1:2:[4,6,12,4][Math.floor(4*o())];r({x:h,z:m},D,k,k*(w?.8:.85+.5*o()),E(w?4873541:d>.5?5991741:5465930,.72+.5*o()));return}if(l>135||f>2||f===ee.wood)return;const i=a(n+4,u)||a(n-4,u)||a(n,u+4)||a(n,u-4),s=R(n*.043,u*.047);if(o()>(i?.3:f===ee.moor?.05+.1*s:.004+.05*se(.62,.86,s)))return;const c=n+4*o()-2,p=u+4*o()-2;if(!e.survey.green(c,p)||e.nearest(c,p).d<e.track.width/2+4)return;const v=f===ee.moor?.6+1.1*o():.9+(i?2:1.3)*o();r({x:c,z:p},o()<.5?14:7,v,v*(1+.5*o()),E(f===ee.moor?8159045:o()<.4?7307320:5926963,.72+.5*o()))})}function Qo(e){const{cover:r}=e.survey,t=Z(1954),o=[],a=[],n=[];Ve(e,150,(i,s)=>{r(i,s)===ee.pasture&&n.push([i,s])});const u=Mr(e),l=(i,s,c)=>[[c,0],[-c,0],[0,c],[0,-c]].every(([p,v])=>r(i+p,s+v)===ee.pasture),f=(i,s)=>Math.hypot(e.ground(i+2,s)-e.ground(i-2,s),e.ground(i,s+2)-e.ground(i,s-2))/4<.3;for(let i=0;i<n.length*.5&&a.length<e.track.length/260;i++){const[s,c]=n[Math.floor(t()*n.length)];if(!l(s,c,8)||!l(s,c,14)||!f(s,c)||e.nearest(s,c).d<17||a.some(([h,m])=>(h-s)**2+(m-c)**2<150**2))continue;a.push([s,c]);const p=4+Math.floor(t()*7),v=t()*ne;for(let h=0,m=0;h<p&&m<60;m++){const d=t()*ne,b=26*Math.sqrt(t()),w=s+Math.cos(d)*b,k=c+Math.sin(d)*b;if(r(w,k)!==ee.pasture||!u(w,k,8)||!f(w,k)||o.some(z=>(z.x-w)**2+(z.z-k)**2<3.4**2))continue;const D=t(),g=t()<.13;o.push({x:w,z:k,y:e.ground(w,k),a:v+(t()-.5)*(t()<.7?1.3:6),pose:D<.6?"grazing":D<.82?"standing":"lying",size:(g?.6:.95)+.1*t()}),h++}}return o}function po(e){const r=[],t=[],o=[],a=[],n=[],u=[1,1,1],l=e==="lying",f=l?-.62:0;function i(d,b,w,k,D,g=0,z=0){const _=r.length/3;d.forEach(([x,y,M,S,C=0],A)=>{const F=d[Math.max(0,A-1)],T=d[Math.min(d.length-1,A+1)],N=Math.hypot(T[0]-F[0],T[1]-F[1])||1,L=(T[0]-F[0])/N,V=(T[1]-F[1])/N;for(let H=0;H<w;H++){const P=ne*H/w,j=Math.cos(P),U=Math.sin(P),B=j>0?j*(1-z*Math.abs(U)*.2):j;r.push(x-V*B*M,y+L*B*M,b+C+U*S);const I=new he(-V*j/Math.max(M,.01),L*j/Math.max(M,.01),U/Math.max(S,.01)).normalize();t.push(I.x,I.y,I.z);const $=typeof k=="function"?k(A,d.length):k;o.push(...$),a.push(D,g*Math.min(1,A/2))}});for(let x=0;x<d.length-1;x++)for(let y=0;y<w;y++){const M=_+x*w+y,S=_+x*w+(y+1)%w;n.push(M,S,M+w,S,S+w,M+w)}for(const[x,y]of[[0,1],[d.length-1,0]])for(let M=1;M<w-1;M++){const S=_+x*w;n.push(...y?[S,S+M+1,S+M]:[S,S+M,S+M+1])}}const s=d=>d+f;i([[-1.02,s(1.22),.1,.1],[-.97,s(1.17),.25,.21],[-.78,s(1.1),.35,.29],[-.45,s(1.04),.39,.33],[-.05,s(1),.42,.37],[.32,s(1.02),.4,.34],[.62,s(1.05),.36,.26],[.8,s(1.08),.27,.18]],0,14,u,1,0,1);const c=(d,b)=>d>b-3?[.09,.065,.06]:u;e==="grazing"?(i([[.62,1.13,.28,.2],[.86,1.02,.23,.15],[1.08,.8,.19,.12],[1.24,.57,.16,.1],[1.31,.44,.13,.09]],0,10,u,1,.5),i([[1.27,.52,.13,.1],[1.36,.38,.15,.115],[1.42,.24,.115,.09],[1.46,.12,.085,.075],[1.475,.045,.075,.075],[1.48,.02,.04,.05]],0,10,c,1,1)):(i([[.62,s(1.12),.29,.2],[.86,s(1.24),.23,.14],[1.04,s(1.38),.18,.11],[1.16,s(1.47),.15,.1]],0,10,u,1,.4),i([[1.08,s(1.53),.12,.1],[1.22,s(1.5),.15,.115],[1.38,s(1.41),.115,.09],[1.52,s(1.32),.085,.075],[1.6,s(1.27),.075,.075],[1.625,s(1.255),.04,.05]],0,10,c,1,1));const[p,v]=e==="grazing"?[1.24,.53]:[1.12,s(1.55)];for(const d of[-1,1])i([[p,v,.02,.03,d*.09],[p-.02,v+.01,.055,.02,d*.18],[p-.04,v-.01,.05,.015,d*.27],[p-.05,v-.02,.01,.01,d*.32]],0,5,[.06,.05,.05],0,1);const h=(d,b)=>d===b-1?[.05,.04,.035]:[.86,.84,.8];if(l)for(const d of[-1,1])i([[.55,.32,.13,.09,d*.2],[.78,.14,.08,.07,d*.26],[.5,.08,.055,.05,d*.3],[.3,.06,.05,.045,d*.3]],0,7,h,0),i([[-.72,.42,.24,.12,d*.22],[-.45,.2,.15,.1,d*.34],[-.7,.09,.07,.06,d*.42],[-.35,.06,.05,.05,d*.44]],0,7,h,0);else for(const d of[-1,1]){const b=d*.09;i([[.56,.92,.17,.1,d*.17],[.57+b*.4,.68,.1,.075,d*.18],[.56+b*.8,.45,.065,.055,d*.18],[.56+b,.2,.045,.042,d*.18],[.58+b,.09,.055,.05,d*.18],[.6+b,0,.07,.06,d*.18]],0,8,h,0),i([[-.78,1,.27,.12,d*.19],[-.75,.76,.18,.09,d*.21],[-.84-b*.5,.52,.09,.06,d*.2],[-.82-b,.24,.05,.045,d*.2],[-.79-b,.09,.055,.05,d*.2],[-.77-b,0,.07,.06,d*.2]],0,8,h,0)}l||i([[-.7,.72,.1,.12],[-.55,.62,.15,.17],[-.38,.63,.12,.15],[-.22,.7,.05,.07]],0,8,[.62,.38,.33],0),i([[-1.02,s(1.28),.025,.03],[-1.1,s(1.1),.02,.02],[-1.11,s(.8),.018,.018],[-1.1,s(.66),.05,.04],[-1.09,s(l?.63:.5),.012,.012]],0,5,(d,b)=>d>b-3?[.05,.045,.045]:[.8,.78,.74],0);const m=ye(r,n,o,null,t);return m.setAttribute("coat",new Vr(a,2)),m}function ho(e){const r=new Ue({vertexColors:!0}),t=e.landTextures?.grain??zr();return r.onBeforeCompile=o=>{be(o,e),je(o,e),o.uniforms.grain={value:t},o.uniforms.herdTime=e.lampUniforms.rainClock,o.vertexShader=`uniform float herdTime;attribute vec2 coat;varying vec4 vHide;varying float vCoat;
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
        diffuseColor.rgb*=.62+.38*smoothstep(.1,.85,vHide.y);`)},r.customProgramCacheKey=()=>"holstein",r}function vo(e){const r=e.herd;if(!r?.length)return;const t=ho(e),o=new Map,a={},n=new Ur,u=new Lr,l=new he(0,1,0);for(const f of r){const i=f.pose+Math.floor(f.x/160)+":"+Math.floor(f.z/160);o.has(i)||o.set(i,[]),o.get(i).push(f)}for(const f of o.values()){const i=new jr(a[f[0].pose]??=po(f[0].pose),t,f.length);i.name="Holstein cattle",f.forEach((s,c)=>i.setMatrixAt(c,n.compose(new he(s.x,s.y-.03,s.z),u.setFromAxisAngle(l,-s.a),new he(s.size,s.size,s.size)))),i.computeBoundingSphere(),i.castShadow=i.receiveShadow=!0,e.put(i,620,!1,60)}}function Zo(e){if(!e.survey?.cover)return;const r=Mr(e);fo(e,r),lo(e,r),vo(e)}const mo=[114.8,-1382.5],go=e=>e.distance(...mo)<450,bo={pintura:{roughness:.3,metalness:.04,side:ie,shadowSide:Ie},mate:{roughness:.75,metalness:.02,side:ie,shadowSide:Ie},metal:{roughness:.3,metalness:.7,side:ie,shadowSide:Ie},luz:{roughness:.2,metalness:0,side:ie},letrero:{roughness:.45,metalness:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2},vidrio:{roughness:.07,metalness:.35,color:1450013,transparent:!0,opacity:.36,depthWrite:!1,side:ie}};function _o(e,r){const t=new DataView(e).getUint32(0,!0),o=4+t,{base:a,paso:n,caja:u,partes:l}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),f=(s,c,p,v,h)=>{const m=new s(e.slice(c,c+p*v*s.BYTES_PER_ELEMENT)),d=new Float32Array(p*v);for(let b=0;b<v;b++)for(let w=0;w<p;w++)d[w*v+b]=h(m[b*p+w],b);return d},i=[a[0],a[1]-r,a[2]];return{box:u.map(([s,c,p])=>({x:s,y:c-r,z:p})),parts:l.map(({k:s,n:c,i:p,o:v})=>({kind:s,position:f(Uint16Array,o+v,c,3,(h,m)=>i[m]+h*n),normal:f(Int8Array,o+v+6*c,c,3,h=>h/127),uv:f(Uint16Array,o+v+9*c,c,2,h=>h/65535),index:new Uint16Array(e.slice(o+v+13*c,o+v+13*c+2*p))}))}}function et(e){const{truck:r}=e.survey;if(!r)return;const t=e.texture("/circunvalar/camabaja.webp");t.flipY=!1,t.anisotropy=8;for(const{kind:o,position:a,normal:n,uv:u,index:l}of r.parts){const f=new We;f.setAttribute("position",new Q(a,3)),f.setAttribute("normal",new Q(n,3)),f.setAttribute("uv",new Q(u,2)),f.setIndex(new Q(l,1)),f.computeBoundingSphere();const i=new Pr({name:"Parked truck "+o,map:o==="vidrio"?null:t,...bo[o]});i.onBeforeCompile=c=>be(c,e);const s=new Re(f,i);s.name="Parked truck "+o,s.castShadow=o!=="vidrio"&&o!=="letrero",s.receiveShadow=!0,o==="letrero"&&(s.renderOrder=2),e.put(s,420,!0,160)}}function rt(e){const r=e.survey.truck?.box;r?.forEach((t,o)=>e.course.panel(t,r[(o+1)%4],2.4,0,0,"steel"))}function ot({box:e},r,t){const[o,a,,n]=e,u=a.x-o.x,l=a.z-o.z,f=n.x-o.x,i=n.z-o.z,s=((r-o.x)*u+(t-o.z)*l)/(u*u+l*l),c=((r-o.x)*f+(t-o.z)*i)/(f*f+i*i);return s>-.15&&s<1.15&&c>-.05&&c<1.05}function kr(e,r){const t=new DataView(e).getUint32(0,!0),{paleta:o,piezas:a,cables:n,carros:u}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),l=o.map(p=>new Ir(p).toArray()),f=2690-r;let i=4+t;const s=a.map(({nombre:p,alcance:v,n:h,i:m,lo:d,paso:b,suelta:w})=>{const k=new Uint16Array(e.slice(i,i+6*h)),D=new Uint8Array(e,i+6*h,5*h),g=new Int8Array(e,i+6*h,3*h),z=new Float32Array(3*h),_=new Int8Array(4*h),x=new Float32Array(3*h),y=new Uint8Array(h);for(let S=0;S<h;S++){for(let C=0;C<3;C++)z[3*S+C]=d[C]+k[C*h+S]*b[C]+(C===1&&!w?f:0),_[4*S+C]=g[C*h+S],x[3*S+C]=l[D[3*h+S]][C];y[S]=D[4*h+S]}const M=new Uint16Array(e.slice(i+11*h,i+11*h+2*m));return i+=11*h+2*m,{name:p,reach:v,loose:!!w,position:z,normal:_,color:x,glow:y,index:M}}),c=([p,v,h])=>[p,v+f,h];return{parts:s,drop:f,cables:n.map(({grueso:p,p:v})=>({gauge:p,points:v.map(c)})),paths:{cabin:u.cabina.map(p=>p.map(c)),wagon:u.vagon.map(p=>p.map(c))}}}function xo(e){const r=new Ue({name:"Monserrate and Guadalupe",vertexColors:!0,side:ie});return r.onBeforeCompile=t=>{be(t,e),t.uniforms.floods={value:e.climate.street??0},t.vertexShader=`attribute float glow;varying float vGlow;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vGlow=glow;`),t.fragmentShader=`uniform float floods;varying float vGlow;
`+t.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
        #ifdef USE_FOG
          float lit=vGlow*vGlow*floods*exp(-pow(fogDensity*vFogDepth*.45,2.));
          gl_FragColor.rgb+=diffuseColor.rgb*vec3(1.,.76,.44)*lit*(.62+1.5*smoothstep(600.,2600.,vFogDepth));
        #endif`)},r.customProgramCacheKey=()=>"bogota-hills",r}function cr({position:e,normal:r,color:t,glow:o,index:a}){const n=new We;return n.setAttribute("position",new Q(e,3)),n.setAttribute("normal",new Q(r,4,!0)),n.setAttribute("color",new Q(t,3)),n.setAttribute("glow",new Q(o,1,!0)),n.setIndex(new Q(a,1)),n.computeBoundingSphere(),n}const Me=150,$e=16;function wo(e){const r=2*(Me+$e),t=(e%r+r)%r,o=t<Me+$e,a=Math.min(1,(o?t:t-Me-$e)/Me),n=.06,l=(a<n?a*a/(2*n):a>1-n?1-n-(1-a)**2/(2*n):a-n/2)/(1-n);return o?l:1-l}function tt(e){const{hills:r}=e.survey;if(!r)return;const t=xo(e),o={};for(const u of r.parts){if(u.loose){o[u.name]=cr(u);continue}const l=new Re(cr(u),t);l.name="Hills • "+u.name,l.castShadow=l.receiveShadow=u.reach<5e3,u.reach>1e3&&l.layers.enable(er),e.put(l,u.reach,!0)}for(const{gauge:u,points:l}of r.cables)e.cables.run(l.map(f=>new he(...f)),u);const a=[["cabina","cabin",0],["vagon","wagon",70]].flatMap(([u,l,f])=>r.paths[l].map((i,s)=>{const c=new Re(o[u],t);return c.name="Hills • "+u+" "+(s+1),c.rotation.order="YZX",c.layers.enable(er),e.group.add(c),p=>{const v=wo(p+f),h=(s?1-v:v)*(i.length-1),m=Math.min(i.length-2,Math.floor(h)),d=h-m,b=i[m],w=i[m+1];c.position.set(...b.map((k,D)=>k+(w[D]-k)*d)),c.rotation.y=Math.atan2(b[2]-w[2],w[0]-b[0]),l==="wagon"&&(c.rotation.z=Math.atan2(w[1]-b[1],Math.hypot(w[0]-b[0],w[2]-b[2])))}}));let n=0;e.move=(u,l)=>{n=l??n+u;for(const f of a)f(n+45)},e.move(0)}const yo=[[-670,-2370,95,485],[-664,-2476,32,456],[-724,-2600,34,430],[-803,-3897,90,580]];function at({paths:e,drop:r},t,o,a){for(const[f,i,s,c]of yo)if((t-f)**2+(o-i)**2<s*s&&a>c+r)return!0;const n=([f,i],s)=>{const c=w=>[0,1,2].map(k=>(f[w][k]+i[w][k])/2),p=c(0),v=c(f.length-1),h=v[0]-p[0],m=v[2]-p[2],d=h*h+m*m,b=((t-p[0])*h+(o-p[2])*m)/d;return b<-.03||b>s?null:{away:Math.abs((t-p[0])*m-(o-p[2])*h)/Math.sqrt(d),y:f[Math.round(Math.max(0,Math.min(1,b))*(f.length-1))][1]}},u=n(e.wagon,.66),l=n(e.cabin,1.01);return!!(u&&u.away<7.5||l&&l.away<9&&a>l.y-2)}const zo={suelo:"ground",cerca:"detail",medio:"near",lejos:"far",luz:"glow",marca:"mark"};function xe(e,r){const t=new Uint8Array(e),o=4+new DataView(e).getUint32(0,!0);return JSON.parse(new TextDecoder().decode(t.subarray(4,o))).map(n=>{let u=o+n.o;const l=(m,d,b,w=0,k=1)=>{for(let D=0,g=0;D<n.n;D++){const z=t[u+D]|t[u+n.n+D]<<8;g=g+(z>>>1^-(z&1))&65535,m[d+D*b]=w+g*k}u+=2*n.n},f=(m,d,b)=>{for(let w=0,k=0;w<n.n;w++)k=k+t[u+w]&255,m[d+w*b]=k;u+=n.n},i=new Float32Array(n.n*3),s=new Float32Array(n.n*2),c=new Int8Array(n.n*4),p=new Uint8Array(n.n),v=[n.a[0],n.a[1]-r,n.a[2]];for(let m=0;m<3;m++)l(i,m,3,v[m],n.s[m]);for(let m=0;m<3;m++)f(c,m,4);for(let m=0;m<2;m++)l(s,m,2,0,n.u[m]);f(p,0,1);const h=n.n>65535?new Uint32Array(n.i):new Uint16Array(n.i);for(let m=0,d=0;m<n.i;m++){const b=t[u+m]|t[u+n.i+m]<<8|t[u+2*n.i+m]<<16;h[m]=d+=b>>>1^-(b&1)}return{tier:zo[n.t],sheet:n.k,stage:n.r,position:i,normal:c,uv:s,layer:p,index:h}})}const Mo={distance:"/circunvalar/cerros/lejos.bin",relief:"/circunvalar/cerros/relieve.bin",cuts:"/circunvalar/cerros/cortes.bin",hillWalls:"/circunvalar/cerros/choques.bin",hillTrees:"/circunvalar/cerros/arboles.bin",rosettes:"/circunvalar/cerros/frailejones.bin",cover:"/circunvalar/cerros/cobertura.bin"},ko=1e3,lr=(e,r,t)=>Math.max(r-e,e-t,0);function So(e,r){const t={};for(const[u,l]of Object.entries(Xr)){const[f,i]=u.split("_").map(Number);r.spots.some(([s,c])=>Math.hypot(lr(s,f*1024,f*1024+1024),lr(c,i*1024,i*1024+1024))<ko)&&(t["tile"+u]=l)}const o=[rr("S"),rr("N")],a=new Set;let n=1/0;for(const{x:u,z:l}of o)for(let f=0;f<u.length;f+=60)for(const[i,s]of r.spots){const c=Math.hypot(u[f]-i,l[f]-s);n=Math.min(n,c),c<1300&&a.add(Math.floor(l[f]/1024))}return{need:t,bands:_r.filter(u=>a.has(u)),closest:n,lights:!!br(e).street}}const _e=(e,r)=>{const t=new Int32Array(e),o=t.length/r;return Array.from({length:r},(a,n)=>t.subarray(n*o,(n+1)*o))},Te=(e,r)=>{const t=new Set(r);return e.map(o=>o.filter((a,n)=>!t.has(n)))},Fe=(e,r)=>e?r.map((t,o)=>{const a=new Int32Array(t.length+e[o].length);return a.set(e[o]),a.set(t,e[o].length),a}):r;function ir(e,{x:r,z:t,step:o,nx:a,nz:n},u){const l=new Uint16Array(e);if(l.length!==a*n)throw Error("Missing terrain heights");const f=(i,s)=>{const c=Math.max(0,Math.min(a-1,(i-r)/o)),p=Math.max(0,Math.min(n-1,(s-t)/o)),v=Math.min(Math.floor(c),a-2),h=Math.min(Math.floor(p),n-2),m=v+h*a,d=c-v,b=p-h;return((l[m]*(1-d)+l[m+1]*d)*(1-b)+(l[m+a]*(1-d)+l[m+a+1]*d)*b)*.125-u};return f.covers=(i,s)=>i>r&&i<r+(a-1)*o&&s>t&&s<t+(n-1)*o,f}function Sr(e,r){if(!r)return e;const t=new Set,{index:o}=e;let a=0;for(const n of r)t.add(a+=n);return e.index=o.filter((n,u)=>!t.has(Math.floor(u/3))),e}function Do(e,r){if(!ar[e.sheet])return e;const{position:t,uv:o}=e;if(e.sheet.startsWith("l-")){const f=[0,1,2].map(i=>t[i]);r.distance(f[0],f[2])>3600&&(e.sheet="lejos")}const[,a,n,u,l]=ar[e.sheet];for(let f=0;f<o.length/2;f++)o[2*f]=(t[3*f]-a)/u,o[2*f+1]=(t[3*f+2]-n)/l;return e}function Co(e,r,t){const{datum:o}=r,a=JSON.parse(new TextDecoder().decode(e.cuts)),n=ir(e.relief,Qr,o),u=e.hills&&ir(e.hills,Ye.far,o),l=(f,i)=>u&&!n.covers(f,i)?u(f,i):n(f,i);return Object.assign(l,{datum:o,route:t,stageIndex:-1,hills:e.shrines&&kr(e.shrines,o),cover:to(e.cover),wild:!0}),l.stand=(f,i)=>l.cover(f,i)===ee.wood?1:0,l.meshes=Object.entries(e).flatMap(([f,i])=>{if(f.startsWith("tile")||f==="distance")return xe(i,o).filter(c=>c.position.length).map(c=>Do(c,t));if(f!=="far"&&f!=="glow"&&!/^-?\d+$/.test(f))return[];const s=Object.fromEntries(a[f]??[]);return xe(i,o).map((c,p)=>Sr(c,s[p])).filter(c=>c.index.length)}),l.walls=Fe(e.walls&&Te(_e(e.walls,8),a.choques),_e(e.hillWalls,8)),l.trees=Fe(e.trees&&Te(_e(e.trees,6),a.arboles),_e(e.hillTrees,6)),l.rosettes=_e(e.rosettes,6),l}const ur={"-4":"/circunvalar/pista/z-4.bin","-3":"/circunvalar/pista/z-3.bin","-2":"/circunvalar/pista/z-2.bin","-1":"/circunvalar/pista/z-1.bin",0:"/circunvalar/pista/z0.bin",1:"/circunvalar/pista/z1.bin",2:"/circunvalar/pista/z2.bin",3:"/circunvalar/pista/z3.bin",4:"/circunvalar/pista/z4.bin",5:"/circunvalar/pista/z5.bin",far:"/circunvalar/pista/lejos.bin",marks:"/circunvalar/pista/marcas.bin",glow:"/circunvalar/pista/luces.bin",walls:"/circunvalar/pista/choques.bin",trees:"/circunvalar/pista/arboles.bin",truck:"/circunvalar/camabaja.bin",shrines:"/circunvalar/cerros.bin",hills:"/circunvalar/far.bin",land:"/circunvalar/land.bin",mouth:"/circunvalar/cerros/boca.bin",mouthCuts:"/circunvalar/cerros/boca-cortes.bin"},fr={x:413,z:-3287},Ao=e=>!["hills","land"].includes(e);function To(e,r){const{x:t,z:o,step:a,nx:n,nz:u}=Ye.far;if(e.byteLength!==n*u*2)throw Error("Missing terrain heights");const l=new Uint16Array(e);return(f,i)=>{const s=ae((f-t)/a,0,n-1),c=ae((i-o)/a,0,u-1),p=Math.min(Math.floor(s),n-2),v=Math.min(Math.floor(c),u-2),h=p+v*n;return de(de(l[h],l[h+1],s-p),de(l[h+n],l[h+n+1],s-p),c-v)*.125-r}}function Xe(e){const r=[];for(let a=-200;a<=e.length+200;a+=32){const{x:n,z:u}=e.sample(a);r.push([n,u])}const t=r.map(a=>a[0]),o=r.map(a=>a[1]);return{spots:r,bounds:[Math.min(...t),Math.max(...t),Math.min(...o),Math.max(...o)],distance(a,n){let u=1/0;for(const[l,f]of r)u=Math.min(u,(a-l)**2+(n-f)**2);return Math.sqrt(u)}}}function Fo(e){const r=Xe(e),[,,t,o]=r.bounds;if(e.hills){const{need:u,bands:l,closest:f,lights:i}=So(e,r),s=[...l,...l.length?["walls","trees","hills"]:[],...f<5500?["far","shrines",...i?["glow"]:[]]:[]];return{...u,...Mo,...Object.fromEntries(s.map(c=>[c,ur[c]]))}}const a=_r.filter(u=>u*1024<o+1300&&(u+1)*1024>t-1300),n=br(e).street?["glow"]:[];return Object.fromEntries([...a,...n,...go(r)?["truck"]:[],...r.distance(fr.x,fr.z)<900?["mouth","mouthCuts"]:[],"far","shrines","marks","walls","trees","hills","land"].map(u=>[u,ur[u]]))}const No=e=>new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),ke=new Map;async function nt(e){const r=Object.entries(Fo(e)),t=await Promise.all(r.map(async([o,a])=>{ke.has(a)||ke.set(a,vr(a,"Terrain unavailable for Av. Circunvalar"));try{const n=await ke.get(a);return[o,Ao(o)?await No(n):n]}catch(n){throw ke.delete(a),n}}));return Uo(Object.fromEntries(t),e)}const pr=(e,r)=>{const t=new Int32Array(e),o=t.length/r;return Array.from({length:r},(a,n)=>t.subarray(n*o,(n+1)*o))};function Uo(e,r){return r.hills?Co(e,r,Xe(r)):jo(e,r)}function jo({hills:e,land:r,far:t,marks:o,walls:a,trees:n,truck:u,shrines:l,mouth:f,mouthCuts:i,...s},c){const p=c.datum+or[Be(c)],v=To(e,c.datum);v.datum=p,v.stageIndex=Object.keys(or).indexOf(Be(c));const h=i?JSON.parse(new TextDecoder().decode(i)):{};v.meshes=Object.entries({...s,far:t}).flatMap(([g,z])=>{const _=Object.fromEntries(h[g]??[]);return xe(z,p).map((x,y)=>Sr(x,_[y])).filter(x=>x.index.length)}),f&&v.meshes.push(...xe(f,p)),v.meshes.push(...xe(o,p).filter(g=>g.stage===Be(c))),v.truck=u&&_o(u,p),v.hills=l&&kr(l,p),v.walls=pr(a,8),v.trees=pr(n,6),i&&(v.walls=Fe(Te(v.walls,h.choques),h.mas_choques.map(g=>Int32Array.from(g))),v.trees=Fe(Te(v.trees,h.arboles),h.mas_arboles.map(g=>Int32Array.from(g)))),v.route=Xe(c);const m=new Uint8Array(r),{x:d,z:b,step:w,nx:k,nz:D}=Ye.land;return v.stand=(g,z)=>{const _=Math.floor((g-d)/w),x=Math.floor((z-b)/w);if(_<0||x<0||_>=k||x>=D)return 0;const y=2*(_+x*k);return se(.67,.84,m[y]/255)*(1-se(.34,.47,m[y+1]/255))},v}export{Eo as A,Ko as B,Zo as C,Vo as D,nt as E,Bo as F,Qr as G,Mo as H,No as I,Jo as a,ar as b,ee as c,et as d,tt as e,Qo as f,Ho as g,Xo as h,at as i,Je as j,wr as k,Ro as l,Go as m,Oo as n,$o as o,me as p,Wo as q,qo as r,je as s,rt as t,ot as u,Po as v,Ke as w,Io as x,Wr as y,Yo as z};
