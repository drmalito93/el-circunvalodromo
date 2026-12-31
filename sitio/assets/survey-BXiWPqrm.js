import{ck as Dr,ad as Cr,w as Se,aO as Ar,am as fr,k as me,aP as Ce,i as _e,c as pr,bM as Tr,S as Fr,V as pe,a3 as te,a6 as ue,z as ee,ai as xe,j as dr,v as Re,aN as Q,cl as Lr,aL as hr,p as Ge,n as vr,a7 as ge,ag as R,a4 as ae,ah as W,af as $e,a0 as oe,_ as Ae,y as ce,a5 as Nr,I as jr,Q as Ur,u as Ir,e as Hr,s as Pr,r as Ue,M as Ee,C as Vr,aj as er,cm as Br,cn as qr,co as Or,ci as rr,bl as mr,cp as gr,ch as We,cq as or,cr as Ie}from"./index-Dc6eNfut.js";function Oo(e,r,t){const o=Dr[Cr(t).plants],a=r.position;return e.plantView?.set(a.x,a.y,a.z,o),o}function ve(e,r,t,o,a,{cast:n=!1,receive:i=!0,taper:u}={}){const f=t.onBeforeCompile,c=t.customProgramCacheKey(),s=e.plantView??=new Se(0,0,0,1),l=t.transparent||t.alphaTest>0,d=u??(l?"":`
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
      ${d}
      #include <project_vertex>
    `),l&&(v.fragmentShader=`varying float stemCover;
`+v.fragmentShader.replace("#include <alphatest_fragment>",`
          diffuseColor.a*=stemCover;
          #include <alphatest_fragment>
        `))},t.customProgramCacheKey=()=>c+"-rooted"+d,t.userData.rooted=!0,new Ar(e,r,t,o,a,n,i)}function Eo(e){const[r,t,o]=fr(e.track),a=-r/t,n=-o/t,i=e.group.children.filter(g=>g.userData.rockShadow);if(!i.length)return;let u=1/0,f=1/0,c=-1/0,s=-1/0,l=1/0,d=-1/0;const v=[];for(const{geometry:g}of i){const y=g.attributes.position.array,_=new Float32Array(y.length);for(let w=0;w<y.length;w+=3){const z=y[w+1],M=y[w]+z*a,S=y[w+2]+z*n;_[w]=M,_[w+1]=S,_[w+2]=z,u=Math.min(u,M),f=Math.min(f,S),c=Math.max(c,M),s=Math.max(s,S),l=Math.min(l,z),d=Math.max(d,z)}v.push({light:_,index:g.index.array})}u=Math.floor(u)-3,f=Math.floor(f)-3;const p=Math.min(1.33,4096/Math.max(c-u+4,s-f+4)),m=Math.ceil((c-u+3)*p),h=Math.ceil((s-f+3)*p);l=Math.floor(l)-4;const b=255/(d-l),x=new Uint8Array(m*h);for(const{light:g,index:y}of v){for(let _=0;_<g.length;_+=3)g[_]=(g[_]-u)*p-.5,g[_+1]=(g[_+1]-f)*p-.5,g[_+2]=(g[_+2]-l)*b;for(let _=0;_<y.length;_+=3){const w=3*y[_],z=3*y[_+1],M=3*y[_+2],S=g[w],C=g[w+1],A=g[w+2],T=Math.ceil(Math.min(S,g[z],g[M])),F=Math.floor(Math.max(S,g[z],g[M])),L=Math.ceil(Math.min(C,g[z+1],g[M+1])),I=Math.floor(Math.max(C,g[z+1],g[M+1]));if(T>F||L>I)continue;const H=g[z]-S,U=g[z+1]-C,P=g[M]-S,j=g[M+1]-C,N=H*j-U*P;if(Math.abs(N)<1e-7)continue;const B=j/N,V=-P/N,E=-U/N,K=H/N,$=g[z+2]-A,Y=g[M+2]-A;for(let O=L;O<=I;O++){let re=(T-S)*B+(O-C)*V,J=(T-S)*E+(O-C)*K;for(let X=T,G=O*m+X;X<=F;X++,re+=B,J+=E,G++){if(re<0||J<0||re+J>1)continue;const ne=Math.round(A+re*$+J*Y);ne>x[G]&&(x[G]=ne)}}}}const k=new me(x,m,h,Ce);k.name="Hășmaș • solar elevation",k.magFilter=k.minFilter=_e,k.needsUpdate=!0;function D(g,y,_){const w=Math.floor((g+y*a-u)*p),z=Math.floor((_+y*n-f)*p);return w>=0&&w<m&&z>=0&&z<h&&x[z*m+w]>(y+2-l)*b}return e.scarp={map:k,shade:D,uniforms:{scarpDepth:{value:k},scarpFrame:{value:new Se(u,f,p/m,p/h)},scarpRay:{value:new Se(a,n,l,255/b)}}},e.scarp}function Er(e,r){r.scarp&&(Object.assign(e.uniforms,r.scarp.uniforms),e.fragmentShader=`
    uniform sampler2D scarpDepth;
    uniform vec4 scarpFrame,scarpRay;
  `+e.fragmentShader.replace("reflectedLight.indirectDiffuse*=1.-loss.r",`
      vec2 scarpUV=(inWood.xz+scarpRay.xy*inWood.y-scarpFrame.xy)*scarpFrame.zw;
      float blocker=scarpRay.z+texture2D(scarpDepth,scarpUV).r*scarpRay.w;
      float rockShade=smoothstep(.88,3.8,blocker-inWood.y);
      loss.g=max(loss.g,.97*rockShade);
      reflectedLight.indirectDiffuse*=1.-loss.r`))}const se=512;function de(e,r,t,o,a,n,i){const u=n/Math.max(.01,Math.hypot(o-r,a-t)),f=(a-t)*u,c=(r-o)*u;e.fillStyle=i,e.beginPath(),e.moveTo(r-f,t-c),e.lineTo(r+f,t+c),e.lineTo(o,a),e.fill()}function we(e,r=1,t=1,o=1){return`rgb(${Math.round(e*r)},${Math.round(e*t)},${Math.round(e*o)})`}function Rr(e,r){return pr(120,176,t=>{de(t,60,172,60,14,2.2,"#674f39");for(let o=0;o<2;o++){const a=o?1:-1,n=r?7:13;for(let i=0;i<n;i++){const u=(i+e()*.7)/n,f=(.46+.47*e())*Math.sqrt(1-u*u),c=170-u*141,s=60+a*f*(r?42:55),l=c-14-e()*(r?19:35),d=111+67*u+52*e();if(de(t,60,c,s,l,r?1.26:1.75,we(d*.59,.87,.82,.59)),r){const v=e()*2.2-.91,p=(7+10*e())*(1.18-.37*u),m=p*(.23+.46*e());t.save(),t.translate(s,l),t.rotate(a*v),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(m*1.1,-.08*p,m,-1.03*p,0,-1.63*p),t.lineTo(0,0),t.fillStyle=we(d,.89,1,.65),t.fill(),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-m*1.23,-.17*p,-m,-1.15*p,0,-1.63*p),t.fillStyle=we(d*(.65+.48*e()),.94,1,.57),t.fill(),t.restore()}else for(let v=0;v<14;v++){const p=v/14,m=ue(60,s,p),h=ue(c,l,p),b=v%2?-1:1,x=4+e()*8;de(t,m,h,m+a*x*(.88+.67*b),h-x*(.82-.61*b),1.21+e()*.82,we(d*(.65+.59*e()),.85,.98,.89))}}}},!1).image}let He;function Ro(){if(!He){const r=ee(3765),t=Array.from({length:14},(o,a)=>Rr(r,a>=7));He=pr(4*se,2*se,o=>{for(let a=0;a<8;a++){const n=a>3;o.save(),o.translate(a%4*se+se/2,Math.floor(a/4)*se),o.beginPath(),o.rect(-se/2+5,5,se-10,se-10),o.clip();const i=(r()-.5)*68,u=s=>i*(s*s-.35*s),f=s=>505-446*s;for(let s=0;s<12;s++){const l=s/12,d=l+1/12;de(o,u(l),f(l),u(d+.076),f(d+.076),(n?5:7)*(1-l)+1.4,"#695545")}const c=n?13:18;for(let s=0;s<2;s++)for(let l=0;l<c;l++){if(s&&r()<.32)continue;const d=(l+.62*r())/c,v=l%2?1:-1,p=n?.74+.26*Math.sin(d*3.1):.53+.48*Math.cos(2.07*d-.57),m=v*(166-76*s)*(.39+.72*r())*p,h=u(d),b=f(d),x=h+m,k=b-(n?83:43)*(.52+.9*r())-25*d,D=(n?-.16:.18)*(k-b),g=z=>[ue(h,x,z),ue(b,k,z)+4*z*(1-z)*D],[y,_]=g(.5);de(o,h,b,y,_,2.7,"#53452e"),de(o,y,_,x,k,1.7,"#776548");const w=n?3:5;for(let z=0;z<=w;z++){const M=z%2?-1:1,S=(z+r()*.72)/w,[C,A]=g(S),T=(n?101:86)*(.55+.55*r())*(1.09-.39*S),F=T*(n?.72:.46+r()*.22),L=t[(n?7:0)+Math.floor(r()*7)],I=v*(Math.atan2(Math.abs(m),b-k)+M*(.22+.86*r()));o.save(),o.translate(C,A),o.rotate(I),o.drawImage(L,-F*.5,-T*.96,F,T),o.restore()}}o.restore()}},!1).image}const e=new Tr(He);return e.colorSpace=Fr,e.anisotropy=1,e}const br=[[.47,.127,1,71],[.27,.158,1,82],[.6,.105,1,57],[.09,.195,1,70],[.38,.27,.87,18],[.34,.32,.86,18],[.23,.28,.87,16],[.054,.44,.77,11]];function Go(e){const r=ee(3601+e*7919),t=e<4,o=e===7,[a,n,i,u]=br[e],f={pos:[],uv:[],col:[],idx:[]},c={pos:[],uv:[],col:[],idx:[]},s=t?.0082:o?.0048:.0087,l=pe,d=new l(0,1,0),v=(r()-.47)*(t?.03:.094);function p(_){return new l(v*_*_+Math.sin(9*_)*.0019*_,_,.007*_*Math.sin(6*_+.7))}function m(_,w,...z){for(let M=0;M<w;M++)_.push(...z)}function h(_,w,z,M,S,C,A,T=0,F=1){const{pos:L,uv:I,col:H,idx:U}=f,P=L.length/3,j=w.clone().sub(_).normalize(),N=new l().crossVectors(j,Math.abs(j.y)>.94?new l(0,0,1):d).normalize(),B=new l().crossVectors(j,N).normalize();for(let V=0;V<=S;V++){const E=V/S,K=te*E,$=N.clone().multiplyScalar(Math.cos(K)).addScaledVector(B,Math.sin(K)),Y=1+Math.sin(4*K)*.089;for(const[O,re,J,X]of[[_,z,T,C],[w,M,F,A]])L.push(...O.clone().addScaledVector($,re*Y).toArray()),I.push(E,J),m(H,1,X,X,X);if(V){const O=P+2*V;U.push(O-2,O,O-1),M&&U.push(O-1,O,O+1)}}}function b(_,w,z,M,S,C,A,T,F=2){const{pos:L,uv:I,col:H,idx:U}=c,P=L.length/3,j=Math.floor(r()*4),N=Math.cos(w),B=Math.sin(w),V=Math.sin(C),E=Math.cos(C),K=z*(r()-.47)*.27;for(let $=0;$<=F;$++){const Y=$/F,O=4*Y*(1-Y),re=K*O,J=T*(t?.46+.69*Y:.69+.44*Y),X=S*.5*(F===1?1:$===0?.81:$===F?.85:1.17);for(const G of[-1,1]){const ne=G*X;L.push(_.x+N*z*Y-B*(ne*E+re),_.y+Y*M+O*A+ne*V,_.z+B*z*Y+N*(ne*E+re)),I.push((j+.5+G*.49)/4,(t?.5:0)+.005+Y*.49);const ie=J*(1+G*V*.16);m(H,1,ie,ie,ie)}if($){const G=P+2*$;U.push(G-2,G-1,G,G-1,G+1,G)}}}let x=-.052,k=s*1.66,D=.24;const g=[.012,.045,.23,.55,.78,1];for(const _ of g){const w=_*i,z=s*(1.005-_)**.81*(_<.04?1.45:1),M=.47+Math.min(_*9,.52)-.46*Math.min(1,Math.max(0,(w-a)/.24));h(p(x),p(w),k,z,8,D,M,x*7,w*7),k=z,x=w,D=M}if(t){for(let w=0;w<Math.floor(a*58);w++){const z=(.23+.94*r())*a,M=w*2.4+r()*.36,S=(.015+.057*r()**2)*(.54+z),C=p(z),A=C.clone().add(new l(Math.cos(M)*S,(r()-.68)*S,Math.sin(M)*S));if(h(C,A,9e-4+r()*.0013,0,3,.65,.82),S>.039){const T=C.clone().lerp(A,.57);h(T,T.clone().add(new l(Math.cos(M+.68)*.024,-.006,Math.sin(M+.68)*.024)),93e-5,0,3,.57,.84)}}const _=r()*te;for(let w=0;w<u;w++){const z=(w+r()*.81)/u,M=a+(1-a)*z,S=p(M),C=_+w*2.4+r()*.77,A=n*(.64+r()*.54)*(1-.91*z)**.71*(.8+.2*Math.sin(11*z+.2)),T=A*(-.56+.73*z+.49*(r()-.49)),F=A*(.49+r()*.49),L=(r()-.5)*1.5,I=(.75+.48*r())*(.72+.65*z),H=Math.cos(C),U=Math.sin(C),P=S.clone().add(new l(A*H*.66,T*.75-.09*A,U*A*.66));w%2===0&&z<.69&&h(S,P,A*.013,0,3,.33,.51),b(S,C,A,T,F,L,-A*.098,I);for(let j=-1;j<2;j+=2){const N=.16+r()*.43,B=S.clone().add(new l(N*A*H,N*T-A*.36*N*(1-N),N*A*U)),V=(.37+r()*.32)*A,E=V*(z*.56-.37-r()*.51);b(B,C+j*(.3+r()*.43),V,E,F*.72,j*(.61+r()*.86),0,I*(.63+r()*.49),1)}}}else for(let _=0;_<u;_++){const w=(_+r()*.63)/u,z=a+(i-a)*w,M=_*2.399+r()*.92,S=(.54+r()*.54)*Math.sqrt(1-.8*w**2),C=n*S,A=(.085+(o?.31:.18)*r())*(1-.46*w),T=p(z),F=T.clone().add(new l(.41*C*Math.cos(M),.48*A,.41*C*Math.sin(M))),L=T.clone().lerp(F,.38);L.y-=C*.088,L.x+=C*.042*Math.sin(M),h(T,L,s*(1-w*.51)*.61,s*.39,4,.54,.67),h(L,F,s*.39,s*.27,4,.67,.78);for(let I=-1;I<=1;I++){const H=M+I*(.58+r()*.81),U=(.37+.34*r())*C,P=F.clone().add(new l(U*Math.cos(H),A*(.41+.36*r()),U*Math.sin(H)));h(F,P,s*.27,s*.076,3,.58,.75);const j=(.76+.53*r())*(.63+.59*w)*(I===0?1.02:.96),N=(o?.228:.155)*(.73+.51*r());for(let B=-1;B<=1;B++){const V=H+B*(.75+r()*.76),E=P.clone().lerp(F,B===0?.67:.35),K=N*(.39+r()*.66),$=N*(.27+r()*.92-.58*Math.abs(B));b(E,V,K,$,N*(.77+.53*r()),(r()-.5)*2.77,.1*N,j*(.89+.31*r()))}(w>.36||o)&&b(P,H+Math.PI,.04,N*.88,N*.89,(r()-.5)*1.28,0,j,1)}}function y({pos:_,idx:w,col:z,uv:M}){return xe(_,w,z,M)}return{wood:y(f),crown:y(c),aspect:t?e===3?.56:.44:o?1.48:1.04}}const Gr=[.51,.57,.65,.79,1.18,.89],$r=[.95,1.39,.53,.62,.45,1.25,.66,.46];function tr(e,r,t){const o=new DataView(e);let a=0;function n(){const u=o.getUint16(a,!0),f=o.getUint16(a+2,!0);a+=4;const c=new Float32Array(3*u),s=new Float32Array(2*u),l=new Float32Array(3*u);for(let p=0;p<u;p++,a+=12){const m=o.getUint16(a+10,!0)*1e-4;for(let h=0;h<3;h++)c[3*p+h]=o.getInt16(a+2*h,!0)/3e4,l[3*p+h]=m;s[2*p]=o.getInt16(a+6,!0)/4096,s[2*p+1]=o.getInt16(a+8,!0)/4096}const d=new Uint16Array(e,a,f);a+=2*f;const v=new Re;return v.setAttribute("position",new Q(c,3)),v.setAttribute("color",new Q(l,3)),v.setAttribute("uv",new Q(s,2)),v.setIndex(new Q(d,1)),v.computeVertexNormals(),v.computeBoundingSphere(),v}const i=r.map(u=>{const f=n(),c=n();let s=1;for(const l of c.index.array)s=Math.min(s,c.attributes.position.getY(l));return{aspect:u,foot:s,wood:f,crown:c,layered:!0,atlas:t}});if(a!==e.byteLength)throw Error("Malformed woodland geometry");return i}function Wr(e,r){const t=tr(e,Gr,0);return r&&t.push(...tr(r,$r,1)),t}const Yr=e=>e<4||e===5||e===8||e===9||e===10||e===13||e===15;let Pe;async function $o(){return Pe||(Pe=await Promise.all(["/topography/crowns.bin","/topography/stand.bin"].map(e=>dr(e,"Missing woodland geometry")))),Wr(...Pe)}const Kr=[[.31,.164],[.28,.19],[.31,.196],[.065,.219],[.32,.306],[.17,.264],[.26,.31],[.05,.462],[.16,.155],[.054,.185],[.37,.136],[.19,.364],[.31,.212],[.49,.084]];function Wo(e,r){const t=fr(e.track),o=-t[0]/t[1],a=-t[2]/t[1],n=[];let i=1/0,u=1/0,f=-1/0,c=-1/0;function s(g,y){i=Math.min(i,g),u=Math.min(u,y),f=Math.max(f,g),c=Math.max(c,y)}for(const g of r.values())for(const y of g)n.push(y),s(y.x,y.z);const l=e.buildings||[];for(const g of l)s(g.x,g.z);if(!n.length&&!l.length)return;const d=64;i=Math.floor(i)-d,u=Math.floor(u)-d;const v=Math.min(e.track.layby?3:1.75,4096/Math.max(f-i+d,c-u+d)),p=Math.ceil((f-i+d)*v),m=Math.ceil((c-u+d)*v),h=new Uint8Array(p*m*2);function b(g,y,_,w,z,M,S,C){if(_<=0)return;const A=v*w,T=v*z,F=_*v,L=(g-i)*v-.5+A*.5,I=(y-u)*v-.5+T*.5,H=Math.abs(A)*.5+F,U=Math.abs(T)*.5+F,P=Math.max(0,Math.ceil(L-H)),j=Math.min(p-1,Math.floor(L+H)),N=Math.max(0,Math.ceil(I-U)),B=Math.min(m-1,Math.floor(I+U)),V=A*A+T*T,E=1/(F*F),K=V?(E-1/(F+.5*Math.sqrt(V))**2)/V:0,$=E-K*A*A,Y=E-K*T*T,O=-2*K*A*T,re=1/(1-C);for(let J=N;J<=B;J++){const X=J-I,G=X*O,ne=X*X*Y;let ie=2*(J*p+P)+S;for(let Ne=P;Ne<=j;Ne++,ie+=2){const Ze=Ne-L,Qe=ne+Ze*(G+Ze*$);if(Qe>=1)continue;const je=Math.min(1,(1-Qe)*re);h[ie]+=Math.round((255-h[ie])*M*je*je*(3-2*je))}}}for(const g of n){const{x:y,z:_,h:w,width:z,kind:M}=g,[S,C]=M===15?[.025,.62]:e.trees?.[M]?Kr[M]:br[M===14?7:M],A=z*C,T=w<4,F=Yr(M);b(y,_,1.66*A+.39,0,0,T?.48:F?.38:.47,0,0),T||b(y,_,1.08+A*.42,0,0,.61,0,0);const L=w*(F?.88:.81),I=e.ground(y+o*L,_+a*L)-g.y,H=L/Math.min(1.95,Math.max(.69,1+I/L)),U=o*H,P=a*H,j=S*(F?.88:.85);T||b(y,_,.44,U*j,P*j,.44,1,.62);const N=y+j*U,B=_+j*P;b(N,B,A*(F?.99:1.16)+.29,U*(.87-j),P*(.87-j),F?.79:.86,1,.23),F&&b(y+.64*U,_+.64*P,.54*A+.19,.37*U,.37*P,.59,1,.14)}for(const g of e.rockFeet||[]){const y=Math.min(1,g.top/42);b(g.x,g.z,6+12*y,0,0,.135+.13*y,0,.07)}for(const{x:g,z:y,r:_}of l)b(g,y,_+2.7,0,0,.81,0,.17),b(g,y,_*.84,o*_,a*_,.95,1,.54);const x=new Se(i,u,v/p,v/m),k=new me(h,p,m,hr);k.magFilter=_e,k.minFilter=Ge,k.generateMipmaps=!0,k.needsUpdate=!0,k.name="Canopy • indirect and direct light loss";function D(g,y,_=0){const w=Math.floor((g-i)*v),z=Math.floor((y-u)*v);return w<0||z<0||w>=p||z>=m?0:h[2*(w+p*z)+_]/255}for(const g of n){const y=D(g.x,g.z),_=D(g.x,g.z,1);e.scarp?.shade(g.x,g.y+g.h*.68,g.z)&&g.pigment.multiplyScalar(.72),g.trunk.multiplyScalar(1.16-.46*y),g.pigment.multiplyScalar(g.h<4?1.19-.39*y-.26*_:1.11-.12*y)}return{map:k,frame:x,sample:D}}function Te(e,r,t=1){r.canopy&&(Lr(e,r),e.uniforms.canopyCover={value:r.canopy.map},e.uniforms.canopyFrame={value:r.canopy.frame},e.fragmentShader=`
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
  `),Er(e,r))}function Ye(e){if(e.cloudField)return e.cloudField;const r=ee(9145),t=new Uint8Array(256*256);for(let a=0;a<t.length;a++)t[a]=Math.floor(r()*256);const o=new me(t,256,256,Ce);return o.wrapS=o.wrapT=vr,o.magFilter=_e,o.minFilter=Ge,o.generateMipmaps=!0,o.needsUpdate=!0,e.cloudField=o}const Jr=`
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
`,Xr=`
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
`,Zr=`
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
`,Qr=`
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
`;function Ke(e){if(!e.cover){const r=e.cover=new me(e.survey.land,640,640,hr);r.generateMipmaps=!0,r.minFilter=Ge,r.magFilter=_e,r.needsUpdate=!0}return e.cover}function Yo(e){const r=e.texture("/topography/balea-cirques.webp",!0);return r.flipY=!1,{cirques:{value:r},crevices:{value:e.texture("/ground/marble_cliff_02_diff.webp")},crevicesN:{value:e.texture("/ground/marble_cliff_02_nor_gl.webp",!0)},terraces:{value:e.texture("/ground/aerial_rocks_02_diff.webp")},heath:{value:e.texture("/ground/aerial_rocks_04_diff.webp")},heathN:{value:e.texture("/ground/aerial_rocks_04_nor_gl.webp",!0)},veins:{value:e.texture("/ground/rock_face_diff.webp")}}}function Ko(e,r,t){Object.assign(e.uniforms,t,{cover:{value:Ke(r)},field:{value:Ye(r)},atmosphericLight:{value:r.scene.fog.color}}),e.fragmentShader=Jr+e.fragmentShader.replace("#include <map_fragment>",Xr).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",Zr).replace("#include <opaque_fragment>",Qr).replace("#include <fog_fragment>","")}const Jo={a:{from:48,names:["monte","paramo","hojarasca","roca","roca_clara","asfalto_choachi","asfalto_liso","asfalto_gris","destapado","destapado_pasto","grava","roca_via","cemento_huella","cemento_piedra","losa_calera"],page:"/circunvalar/cerros/a3.webp"},b:{from:128,names:["strada_galv","strada_metal","pal_ext","reductor","corteza_clara"],page:"/circunvalar/cerros/b2.webp"},c:{from:32,names:["hojarasca_via","charco","malla_verde"],page:"/circunvalar/cerros/c1.webp"}},eo={"-10_-7":"/circunvalar/cerros/z--10_-7.bin","-10_-8":"/circunvalar/cerros/z--10_-8.bin","-11_-7":"/circunvalar/cerros/z--11_-7.bin","-11_-8":"/circunvalar/cerros/z--11_-8.bin","-12_-7":"/circunvalar/cerros/z--12_-7.bin","-12_-8":"/circunvalar/cerros/z--12_-8.bin","-13_-8":"/circunvalar/cerros/z--13_-8.bin","-13_-9":"/circunvalar/cerros/z--13_-9.bin","-14_-11":"/circunvalar/cerros/z--14_-11.bin","-14_-7":"/circunvalar/cerros/z--14_-7.bin","-14_-8":"/circunvalar/cerros/z--14_-8.bin","-14_-9":"/circunvalar/cerros/z--14_-9.bin","-15_-10":"/circunvalar/cerros/z--15_-10.bin","-15_-11":"/circunvalar/cerros/z--15_-11.bin","-15_-12":"/circunvalar/cerros/z--15_-12.bin","-15_-8":"/circunvalar/cerros/z--15_-8.bin","-15_-9":"/circunvalar/cerros/z--15_-9.bin","-1_-1":"/circunvalar/cerros/z--1_-1.bin","-1_-2":"/circunvalar/cerros/z--1_-2.bin","-1_-3":"/circunvalar/cerros/z--1_-3.bin","-1_-4":"/circunvalar/cerros/z--1_-4.bin","-1_-5":"/circunvalar/cerros/z--1_-5.bin","-1_0":"/circunvalar/cerros/z--1_0.bin","-1_1":"/circunvalar/cerros/z--1_1.bin","-1_2":"/circunvalar/cerros/z--1_2.bin","-2_-2":"/circunvalar/cerros/z--2_-2.bin","-2_-3":"/circunvalar/cerros/z--2_-3.bin","-2_-4":"/circunvalar/cerros/z--2_-4.bin","-2_-5":"/circunvalar/cerros/z--2_-5.bin","-2_1":"/circunvalar/cerros/z--2_1.bin","-2_2":"/circunvalar/cerros/z--2_2.bin","-2_3":"/circunvalar/cerros/z--2_3.bin","-2_4":"/circunvalar/cerros/z--2_4.bin","-2_5":"/circunvalar/cerros/z--2_5.bin","-3_-2":"/circunvalar/cerros/z--3_-2.bin","-3_-4":"/circunvalar/cerros/z--3_-4.bin","-3_-5":"/circunvalar/cerros/z--3_-5.bin","-3_4":"/circunvalar/cerros/z--3_4.bin","-3_5":"/circunvalar/cerros/z--3_5.bin","-4_-1":"/circunvalar/cerros/z--4_-1.bin","-4_-2":"/circunvalar/cerros/z--4_-2.bin","-4_-3":"/circunvalar/cerros/z--4_-3.bin","-4_-4":"/circunvalar/cerros/z--4_-4.bin","-4_-5":"/circunvalar/cerros/z--4_-5.bin","-4_-6":"/circunvalar/cerros/z--4_-6.bin","-4_5":"/circunvalar/cerros/z--4_5.bin","-5_-1":"/circunvalar/cerros/z--5_-1.bin","-5_-2":"/circunvalar/cerros/z--5_-2.bin","-5_-3":"/circunvalar/cerros/z--5_-3.bin","-5_-5":"/circunvalar/cerros/z--5_-5.bin","-5_-6":"/circunvalar/cerros/z--5_-6.bin","-5_-7":"/circunvalar/cerros/z--5_-7.bin","-5_0":"/circunvalar/cerros/z--5_0.bin","-5_4":"/circunvalar/cerros/z--5_4.bin","-5_5":"/circunvalar/cerros/z--5_5.bin","-6_-1":"/circunvalar/cerros/z--6_-1.bin","-6_-2":"/circunvalar/cerros/z--6_-2.bin","-6_-6":"/circunvalar/cerros/z--6_-6.bin","-6_-7":"/circunvalar/cerros/z--6_-7.bin","-6_0":"/circunvalar/cerros/z--6_0.bin","-6_1":"/circunvalar/cerros/z--6_1.bin","-6_2":"/circunvalar/cerros/z--6_2.bin","-6_3":"/circunvalar/cerros/z--6_3.bin","-6_4":"/circunvalar/cerros/z--6_4.bin","-7_-1":"/circunvalar/cerros/z--7_-1.bin","-7_-2":"/circunvalar/cerros/z--7_-2.bin","-7_-3":"/circunvalar/cerros/z--7_-3.bin","-7_-4":"/circunvalar/cerros/z--7_-4.bin","-7_-5":"/circunvalar/cerros/z--7_-5.bin","-7_-6":"/circunvalar/cerros/z--7_-6.bin","-7_-7":"/circunvalar/cerros/z--7_-7.bin","-7_-8":"/circunvalar/cerros/z--7_-8.bin","-7_0":"/circunvalar/cerros/z--7_0.bin","-7_3":"/circunvalar/cerros/z--7_3.bin","-7_4":"/circunvalar/cerros/z--7_4.bin","-8_-1":"/circunvalar/cerros/z--8_-1.bin","-8_-2":"/circunvalar/cerros/z--8_-2.bin","-8_-3":"/circunvalar/cerros/z--8_-3.bin","-8_-4":"/circunvalar/cerros/z--8_-4.bin","-8_-5":"/circunvalar/cerros/z--8_-5.bin","-8_-6":"/circunvalar/cerros/z--8_-6.bin","-8_-7":"/circunvalar/cerros/z--8_-7.bin","-8_-8":"/circunvalar/cerros/z--8_-8.bin","-8_0":"/circunvalar/cerros/z--8_0.bin","-9_-7":"/circunvalar/cerros/z--9_-7.bin","-9_-8":"/circunvalar/cerros/z--9_-8.bin","0_-1":"/circunvalar/cerros/z-0_-1.bin","0_-2":"/circunvalar/cerros/z-0_-2.bin","0_-3":"/circunvalar/cerros/z-0_-3.bin","0_-4":"/circunvalar/cerros/z-0_-4.bin","0_-5":"/circunvalar/cerros/z-0_-5.bin","0_0":"/circunvalar/cerros/z-0_0.bin"},ro={"l-0_0":["/circunvalar/cerros/l-0_0.webp",1457.4,-8699.6,-4240,-4240],"l-0_1":["/circunvalar/cerros/l-0_1.webp",1457.4,-4799.6,-4240,-4240],"l-0_2":["/circunvalar/cerros/l-0_2.webp",1457.4,-899.6,-4240,-4240],"l-0_3":["/circunvalar/cerros/l-0_3.webp",1457.4,3000.4,-4240,-4240],"l-0_4":["/circunvalar/cerros/l-0_4.webp",1457.4,6900.4,-4240,-4240],"l-0_5":["/circunvalar/cerros/l-0_5.webp",1457.4,10800.4,-4240,-4240],"l-1_0":["/circunvalar/cerros/l-1_0.webp",-2442.6,-8699.6,-4240,-4240],"l-1_1":["/circunvalar/cerros/l-1_1.webp",-2442.6,-4799.6,-4240,-4240],"l-1_2":["/circunvalar/cerros/l-1_2.webp",-2442.6,-899.6,-4240,-4240],"l-1_3":["/circunvalar/cerros/l-1_3.webp",-2442.6,3000.4,-4240,-4240],"l-1_4":["/circunvalar/cerros/l-1_4.webp",-2442.6,6900.4,-4240,-4240],"l-1_5":["/circunvalar/cerros/l-1_5.webp",-2442.6,10800.4,-4240,-4240],"l-2_0":["/circunvalar/cerros/l-2_0.webp",-6342.6,-8699.6,-4240,-4240],"l-2_1":["/circunvalar/cerros/l-2_1.webp",-6342.6,-4799.6,-4240,-4240],"l-2_2":["/circunvalar/cerros/l-2_2.webp",-6342.6,-899.6,-4240,-4240],"l-2_3":["/circunvalar/cerros/l-2_3.webp",-6342.6,3000.4,-4240,-4240],"l-2_4":["/circunvalar/cerros/l-2_4.webp",-6342.6,6900.4,-4240,-4240],"l-2_5":["/circunvalar/cerros/l-2_5.webp",-6342.6,10800.4,-4240,-4240],"l-3_0":["/circunvalar/cerros/l-3_0.webp",-10242.6,-8699.6,-4240,-4240],"l-3_1":["/circunvalar/cerros/l-3_1.webp",-10242.6,-4799.6,-4240,-4240],"l-3_2":["/circunvalar/cerros/l-3_2.webp",-10242.6,-899.6,-4240,-4240],"l-3_3":["/circunvalar/cerros/l-3_3.webp",-10242.6,3000.4,-4240,-4240],"l-3_4":["/circunvalar/cerros/l-3_4.webp",-10242.6,6900.4,-4240,-4240],"l-3_5":["/circunvalar/cerros/l-3_5.webp",-10242.6,10800.4,-4240,-4240],"l-4_0":["/circunvalar/cerros/l-4_0.webp",-14142.6,-8699.6,-4240,-4240],"l-4_1":["/circunvalar/cerros/l-4_1.webp",-14142.6,-4799.6,-4240,-4240],"l-4_2":["/circunvalar/cerros/l-4_2.webp",-14142.6,-899.6,-4240,-4240],"l-4_3":["/circunvalar/cerros/l-4_3.webp",-14142.6,3000.4,-4240,-4240],"l-4_4":["/circunvalar/cerros/l-4_4.webp",-14142.6,6900.4,-4240,-4240],"l-4_5":["/circunvalar/cerros/l-4_5.webp",-14142.6,10800.4,-4240,-4240],"o-0_8":["/circunvalar/cerros/o-0_8.webp",1303.4,-3753.6,-1032,-1032],"o-0_9":["/circunvalar/cerros/o-0_9.webp",1303.4,-2753.6,-1032,-1032],"o-10_5":["/circunvalar/cerros/o-10_5.webp",-8696.6,-6753.6,-1032,-1032],"o-10_6":["/circunvalar/cerros/o-10_6.webp",-8696.6,-5753.6,-1032,-1032],"o-11_5":["/circunvalar/cerros/o-11_5.webp",-9696.6,-6753.6,-1032,-1032],"o-11_6":["/circunvalar/cerros/o-11_6.webp",-9696.6,-5753.6,-1032,-1032],"o-12_4":["/circunvalar/cerros/o-12_4.webp",-10696.6,-7753.6,-1032,-1032],"o-12_5":["/circunvalar/cerros/o-12_5.webp",-10696.6,-6753.6,-1032,-1032],"o-12_6":["/circunvalar/cerros/o-12_6.webp",-10696.6,-5753.6,-1032,-1032],"o-13_4":["/circunvalar/cerros/o-13_4.webp",-11696.6,-7753.6,-1032,-1032],"o-13_5":["/circunvalar/cerros/o-13_5.webp",-11696.6,-6753.6,-1032,-1032],"o-13_6":["/circunvalar/cerros/o-13_6.webp",-11696.6,-5753.6,-1032,-1032],"o-14_4":["/circunvalar/cerros/o-14_4.webp",-12696.6,-7753.6,-1032,-1032],"o-14_5":["/circunvalar/cerros/o-14_5.webp",-12696.6,-6753.6,-1032,-1032],"o-15_1":["/circunvalar/cerros/o-15_1.webp",-13696.6,-10753.6,-1032,-1032],"o-15_2":["/circunvalar/cerros/o-15_2.webp",-13696.6,-9753.6,-1032,-1032],"o-15_3":["/circunvalar/cerros/o-15_3.webp",-13696.6,-8753.6,-1032,-1032],"o-15_4":["/circunvalar/cerros/o-15_4.webp",-13696.6,-7753.6,-1032,-1032],"o-15_5":["/circunvalar/cerros/o-15_5.webp",-13696.6,-6753.6,-1032,-1032],"o-16_1":["/circunvalar/cerros/o-16_1.webp",-14696.6,-10753.6,-1032,-1032],"o-16_2":["/circunvalar/cerros/o-16_2.webp",-14696.6,-9753.6,-1032,-1032],"o-16_3":["/circunvalar/cerros/o-16_3.webp",-14696.6,-8753.6,-1032,-1032],"o-16_4":["/circunvalar/cerros/o-16_4.webp",-14696.6,-7753.6,-1032,-1032],"o-1_8":["/circunvalar/cerros/o-1_8.webp",303.4,-3753.6,-1032,-1032],"o-1_9":["/circunvalar/cerros/o-1_9.webp",303.4,-2753.6,-1032,-1032],"o-2_10":["/circunvalar/cerros/o-2_10.webp",-696.6,-1753.6,-1032,-1032],"o-2_11":["/circunvalar/cerros/o-2_11.webp",-696.6,-753.6,-1032,-1032],"o-2_8":["/circunvalar/cerros/o-2_8.webp",-696.6,-3753.6,-1032,-1032],"o-2_9":["/circunvalar/cerros/o-2_9.webp",-696.6,-2753.6,-1032,-1032],"o-3_10":["/circunvalar/cerros/o-3_10.webp",-1696.6,-1753.6,-1032,-1032],"o-3_11":["/circunvalar/cerros/o-3_11.webp",-1696.6,-753.6,-1032,-1032],"o-3_17":["/circunvalar/cerros/o-3_17.webp",-1696.6,5246.4,-1032,-1032],"o-3_18":["/circunvalar/cerros/o-3_18.webp",-1696.6,6246.4,-1032,-1032],"o-3_7":["/circunvalar/cerros/o-3_7.webp",-1696.6,-4753.6,-1032,-1032],"o-3_8":["/circunvalar/cerros/o-3_8.webp",-1696.6,-3753.6,-1032,-1032],"o-3_9":["/circunvalar/cerros/o-3_9.webp",-1696.6,-2753.6,-1032,-1032],"o-4_10":["/circunvalar/cerros/o-4_10.webp",-2696.6,-1753.6,-1032,-1032],"o-4_11":["/circunvalar/cerros/o-4_11.webp",-2696.6,-753.6,-1032,-1032],"o-4_17":["/circunvalar/cerros/o-4_17.webp",-2696.6,5246.4,-1032,-1032],"o-4_18":["/circunvalar/cerros/o-4_18.webp",-2696.6,6246.4,-1032,-1032],"o-4_8":["/circunvalar/cerros/o-4_8.webp",-2696.6,-3753.6,-1032,-1032],"o-4_9":["/circunvalar/cerros/o-4_9.webp",-2696.6,-2753.6,-1032,-1032],"o-5_10":["/circunvalar/cerros/o-5_10.webp",-3696.6,-1753.6,-1032,-1032],"o-5_11":["/circunvalar/cerros/o-5_11.webp",-3696.6,-753.6,-1032,-1032],"o-5_12":["/circunvalar/cerros/o-5_12.webp",-3696.6,246.4,-1032,-1032],"o-5_17":["/circunvalar/cerros/o-5_17.webp",-3696.6,5246.4,-1032,-1032],"o-5_18":["/circunvalar/cerros/o-5_18.webp",-3696.6,6246.4,-1032,-1032],"o-5_6":["/circunvalar/cerros/o-5_6.webp",-3696.6,-5753.6,-1032,-1032],"o-5_7":["/circunvalar/cerros/o-5_7.webp",-3696.6,-4753.6,-1032,-1032],"o-5_8":["/circunvalar/cerros/o-5_8.webp",-3696.6,-3753.6,-1032,-1032],"o-5_9":["/circunvalar/cerros/o-5_9.webp",-3696.6,-2753.6,-1032,-1032],"o-6_11":["/circunvalar/cerros/o-6_11.webp",-4696.6,-753.6,-1032,-1032],"o-6_12":["/circunvalar/cerros/o-6_12.webp",-4696.6,246.4,-1032,-1032],"o-6_13":["/circunvalar/cerros/o-6_13.webp",-4696.6,1246.4,-1032,-1032],"o-6_14":["/circunvalar/cerros/o-6_14.webp",-4696.6,2246.4,-1032,-1032],"o-6_15":["/circunvalar/cerros/o-6_15.webp",-4696.6,3246.4,-1032,-1032],"o-6_16":["/circunvalar/cerros/o-6_16.webp",-4696.6,4246.4,-1032,-1032],"o-6_17":["/circunvalar/cerros/o-6_17.webp",-4696.6,5246.4,-1032,-1032],"o-6_18":["/circunvalar/cerros/o-6_18.webp",-4696.6,6246.4,-1032,-1032],"o-6_5":["/circunvalar/cerros/o-6_5.webp",-4696.6,-6753.6,-1032,-1032],"o-6_6":["/circunvalar/cerros/o-6_6.webp",-4696.6,-5753.6,-1032,-1032],"o-6_7":["/circunvalar/cerros/o-6_7.webp",-4696.6,-4753.6,-1032,-1032],"o-7_11":["/circunvalar/cerros/o-7_11.webp",-5696.6,-753.6,-1032,-1032],"o-7_12":["/circunvalar/cerros/o-7_12.webp",-5696.6,246.4,-1032,-1032],"o-7_13":["/circunvalar/cerros/o-7_13.webp",-5696.6,1246.4,-1032,-1032],"o-7_14":["/circunvalar/cerros/o-7_14.webp",-5696.6,2246.4,-1032,-1032],"o-7_15":["/circunvalar/cerros/o-7_15.webp",-5696.6,3246.4,-1032,-1032],"o-7_16":["/circunvalar/cerros/o-7_16.webp",-5696.6,4246.4,-1032,-1032],"o-7_17":["/circunvalar/cerros/o-7_17.webp",-5696.6,5246.4,-1032,-1032],"o-7_5":["/circunvalar/cerros/o-7_5.webp",-5696.6,-6753.6,-1032,-1032],"o-7_6":["/circunvalar/cerros/o-7_6.webp",-5696.6,-5753.6,-1032,-1032],"o-7_7":["/circunvalar/cerros/o-7_7.webp",-5696.6,-4753.6,-1032,-1032],"o-8_10":["/circunvalar/cerros/o-8_10.webp",-6696.6,-1753.6,-1032,-1032],"o-8_11":["/circunvalar/cerros/o-8_11.webp",-6696.6,-753.6,-1032,-1032],"o-8_12":["/circunvalar/cerros/o-8_12.webp",-6696.6,246.4,-1032,-1032],"o-8_5":["/circunvalar/cerros/o-8_5.webp",-6696.6,-6753.6,-1032,-1032],"o-8_7":["/circunvalar/cerros/o-8_7.webp",-6696.6,-4753.6,-1032,-1032],"o-8_8":["/circunvalar/cerros/o-8_8.webp",-6696.6,-3753.6,-1032,-1032],"o-8_9":["/circunvalar/cerros/o-8_9.webp",-6696.6,-2753.6,-1032,-1032],"o-9_11":["/circunvalar/cerros/o-9_11.webp",-7696.6,-753.6,-1032,-1032],"o-9_12":["/circunvalar/cerros/o-9_12.webp",-7696.6,246.4,-1032,-1032],"o-9_5":["/circunvalar/cerros/o-9_5.webp",-7696.6,-6753.6,-1032,-1032],"o-9_6":["/circunvalar/cerros/o-9_6.webp",-7696.6,-5753.6,-1032,-1032],"o-9_9":["/circunvalar/cerros/o-9_9.webp",-7696.6,-2753.6,-1032,-1032],lejos:["/circunvalar/cerros/lejos.webp",1457.4,10800.4,-19840,-23740]},oo={x:-16576,z:-12800,step:32,nx:544,nz:640},to=`
  float leafLight=dot(outgoingLight,vec3(.2126,.7152,.0722));
  float leafGreen=smoothstep(.02,.3,(outgoingLight.g-outgoingLight.b)/max(.0001,outgoingLight.g))
    *smoothstep(1.22,.98,outgoingLight.r/max(.0001,outgoingLight.g));
  vec3 leafTone=leafLight*mix(vec3(.93,1.045,.6),vec3(.96,1.03,.66),smoothstep(.02,.16,leafLight));
  leafTone*=1.+LEAF_LIFT*exp(-leafLight*42.);
  outgoingLight=mix(outgoingLight*(1.+LEAF_LIFT*exp(-leafLight*42.)*leafGreen),leafTone,leafGreen*LEAF_SHARE);
`;function ao(e,r,t=".7",o=".4"){!r.andes||!r.survey||(e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",to.replace("LEAF_SHARE",t).replaceAll("LEAF_LIFT",o)+"#include <opaque_fragment>"))}const no=1.12;function ar(e){const r=e.clone(),t=r.attributes.position;for(let o=0;o<t.count;o++){const a=t.getX(o),n=t.getY(o),i=t.getZ(o),u=Math.atan2(i,a),f=Math.min(1,Math.max(0,n)/no),c=1+.13*Math.sin(2*u+.7)+.09*Math.sin(5*u+2),s=Math.sqrt(Math.max(.02,1-f**2.3))*c;t.setXYZ(o,a*s,n*(1-.16*Math.min(1,Math.hypot(a,i)*1.6)*f),i*s)}return t.needsUpdate=!0,r.computeBoundingSphere(),r}const Xo=e=>({...e,wood:ar(e.wood),crown:ar(e.crown)});function Zo(e,r,t){if(e.stand)return e.stand(r,t);const o=Math.floor(r/10+320),a=Math.floor((t+864)/10+320);if(o<0||o>=640||a<0||a>=640)return R(r*.002,t*.003);const n=2*(o+a*640),i=e.land[n]/255,u=e.land[n+1]/255;return ae(.67,.84,i)*(1-ae(.34,.47,u))}const _r=`
  uniform sampler2D heathNoise,localLand;
  float pastureNoise(vec2 p){
    vec2 k=floor(p),f=fract(p);
    return texture2D(heathNoise,(k+.5+f*f*(3.-2.*f))/256.).r;
  }
  float meadowLum(vec3 c){return dot(c,vec3(.25,.62,.13));}
`,so=_r+`
  uniform sampler2D pastureDetail,cutHay,hayN,laneBase,laneDetail;
  varying vec4 vYard;
`,xr=`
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
`,co=xr+`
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
`,lo=`
  // Soft shafts of sunlight cross the far woods above the hollow.
  float cloud=pastureNoise((hill.xz+rainClock*vec2(.94,.65))*.0021);
  float shadow=smoothstep(.13,.74,.72*cloud+.39*basin);
  outgoingLight*=mix(.62,1.08,shadow);
  #include <opaque_fragment>
`;function Qo(e,r){e.map=r.texture("/ground/leafy_grass_diff.webp"),e.normalMap=r.texture("/ground/leafy_grass_nor_gl.webp",!0),e.normalScale.set(.66,.66);const t={pastureDetail:{value:r.texture("/ground/grass_ground_diff.webp")},cutHay:{value:r.texture("/ground/withered_grass_diff.webp")},hayN:{value:r.texture("/ground/withered_grass_nor_gl.webp",!0)},laneBase:{value:r.texture("/ground/grass_path_3_diff.webp")},laneDetail:{value:r.texture("/ground/grass_path_3_nor_gl.webp",!0)},heathNoise:{value:Ye(r)},localLand:{value:Ke(r)}};e.onBeforeCompile=o=>{ge(o,r),Te(o,r),Object.assign(o.uniforms,t),o.vertexShader=`attribute vec4 yard; varying vec4 vYard;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vYard=yard;`),o.fragmentShader=so+o.fragmentShader.replace("#include <map_fragment>",co).replace("#include <color_fragment>","").replace("#include <normal_fragment_maps>",`
        vec3 bladeNormal=mix(texture2D(normalMap,local).xyz,texture2D(hayN,hayUV).xyz,harvest)*2.-1.;
        bladeNormal=mix(bladeNormal,texture2D(laneDetail,lane).xyz*2.-1.,erosion);
        bladeNormal.xy*=normalScale;
        normal=normalize(tbn*bladeNormal);
      `).replace("#include <opaque_fragment>",lo)},e.customProgramCacheKey=()=>"gilau-fields"}function le(e=!1){const r=[],t=[],o=[],a=[];for(let n=0;n<(e?1:2);n++)for(let i=0;i<3;i+=e?2:1){const u=i-1,f=(1-u*u)*.19,c=n?f:u,s=n?u:f,l=r.length/3;r.push(c,0,s,c+u*.046,1,s-.066),t.push(.5+.496*u,.003,.5+.496*u,.997),o.push(.39,.42,.45,1.08,1.06,1.04),i&&a.push(l-2,l-1,l,l,l-1,l+1)}return xe(r,a,o,t)}function Fe(e,r=!1){const t=e.texture("/ground/verge.webp");t.anisotropy=4;const o=new Ae({map:t,vertexColors:!0,side:ce,alphaTest:.16,alphaToCoverage:!0});return o.onBeforeCompile=a=>{ge(a,e,1.16),Te(a,e,.87),Object.assign(a.uniforms,{vergeTime:e.lampUniforms.rainClock,breeze:{value:e.climate.wind},leafChance:{value:r?.032:e.andes&&!e.track.hills?.03:e.forest?.35:e.alpine?.064:.18}}),a.vertexShader=`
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
      `),r&&!e.steppe&&e.survey&&(a.uniforms.heathNoise={value:Ye(e)},a.uniforms.localLand={value:Ke(e)},a.fragmentShader=_r+a.fragmentShader.replace("#include <color_fragment>",`
          ${xr}
          float silk=clamp(.61+1.56*meadowLum(diffuseColor.rgb),.65,1.81);
          diffuseColor.rgb=grass*silk*mix(vec3(1.),vColor.rgb,.64);
        `)),ao(a,e,".5","1.5")},o.customProgramCacheKey=()=>(r?e.steppe?"stubble":"standing-hay":"roadside-meadow")+!!e.andes,o}function et(e){const{track:r}=e,t=ee(165193),o=ve(e,le(),Fe(e,!0),185,56),a=W(15003069),n=W(16773078),i=W(12304287),u=r.width*.5;for(let f=-86;f<r.length+106;f+=1.34){const c=r.sample(f);for(const s of[-1,1])for(let l=0;l<57;l++){const d=(l+t())/57,v=u+4.87+d*(63+61*d),p=$e(c,v*s,0,(t()-.5)*(3.57+6*d)),{x:m,z:h}=p,b=R(.051*m+.019*h,.022*h+.009*m),x=R(m*.202,h*.235),k=R(m*.037-57.2,.027*h),D=ae(.19,.62,b*.69+x*.31);if(t()>.17+.78*D-.12*d||d>.39&&Math.abs(c.curvature)>.012&&s*c.curvature>0||e.hamlet.clear(m,h,1.1)||e.nearest(m,h).d<u+4.44)continue;const g=e.ground(m,h),y=(.28+.37*D+.17*x+.23*t())*(.73+.43*d),_=(.66+.76*t()+.76*d)*(.78+.36*D),w=a.clone().lerp(n,oe(.65*k+.46*x+t()*.33-.12));w.lerp(i,.11+.53*(1-D)),w.multiplyScalar(.96+.29*t()),o.add(m,g-.087*y,h,0,t()*te,0,_,y,_,w,1)}}o.finish(le(!0))}function rt(e){const{track:r,forest:t,alpine:o}=e,a=ee(r.length+8423),n=r.width*.5,i=ve(e,le(),Fe(e),107,35),u=W(e.steppe?12037984:e.gorge||e.andes?8367948:t?10008162:o?11123042:10598756),f=W(e.steppe?16766865:e.gorge||e.andes?12041562:t?14791008:o?15514985:16766092),c=W(16508318,1.5),s=W(e.gorge||e.andes?5467708:t?6911817:10128225),l=e.gorge?.166:t?.255:o?.204:.239;for(let d=-52;d<r.length+62;d+=l){const v=r.sample(d);for(const p of[-1,1]){const m=R(d*.039,p),h=R(d*.012,p*76);for(let b=0;b<8;b++){const x=(b+a())/8,k=.44+.26*R(d*.37,7.23*p)+.18*(h-.45),D=n+k+x*x*(t?6.6:o?10.3:8.7);if(r.gallery&&d>r.gallery[0]-1&&d<r.gallery[1]+1&&D<6.56)continue;const g=$e(v,p*D,0,(a()-.5)*1.3),y=R(g.x*.62,g.z*.62)*.56+m*.44,_=.07+1.79*(y-.08)+.61*(h-.49)-x*.16;if(a()>oe(_,.11,1))continue;const w=e.survey?.lawn?.(g.x,g.z);if(w&&y<.62)continue;const z=e.ground(g.x,g.z),M=e.ground(g.x+.52,g.z)-z,S=e.ground(g.x,g.z+.52)-z,C=Math.hypot(M,S);if(C>(e.gorge?.72:.54))continue;const A=1-ae(.24,.57,C)*.68,T=.49+.47*R(g.x*.32,g.z*.32)+.49*a(),F=ae(.41,1.36,D-n),L=(.22+y*.47+.23*a()**2)*T*(.51+F*.63)*A*(e.steppe?.81:t?.88:1)*(w?.42:1),I=L*(.73+a()*.68),H=oe(R(g.x*.21,g.z*.21)*1.43+a()*.49-(e.steppe?.254:e.gorge||e.andes?.98:t?.73:.51)),U=u.clone().lerp(f,H).lerp(s,.54*x*h);e.survey?.cover?.(g.x,g.z)===2&&U.lerp(c,.45+.4*y),U.multiplyScalar((.76+a()*.61)*(.91+.25*y)*(w?e.survey.cover?2.1:3:1)),i.add(g.x,z-L*.076-.009,g.z,0,a()*te,0,I,L,I,U,1)}}}i.finish(le(!0))}function ot(e){const r=ee(319247),t=ve(e,le(),Fe(e,!0),163,63);for(let o=-48;o<e.track.length+64;o+=1.02){const a=e.track.sample(o);for(const n of[-1,1]){const i=R(.021*o,n*27);for(let u=6.9;u<53;u+=.89+.027*u){const f=$e(a,(u+(.89+.019*u)*(1.56*r()-.78))*n,0,1.66*r()-.83),{x:c,z:s}=f;if(e.vines?.inside(c,s)&&r()>.13||Math.abs(a.curvature)>.008&&e.nearest(c,s).d<6.12)continue;const l=R(c*.098,s*.072);if(r()*.72>l+.17)continue;const d=e.ground(c,s);if(d<e.waterLevel+.79)continue;const v=.79+.84*r()+.022*u,p=(.226+.394*r())*(.63+.62*l)*(.74+.7*i),m=W(i>.57?15714938:l>.42?12627287:14270328,.73+r()*.62);t.add(c,d-.035,s,0,.51+r()*2.49,0,v,p,v,m,1)}}}t.finish(le(!0))}const wr={x:1457.4,z:10800.4,step:4,nx:4960,nz:5934},Z={pasture:0,wood:1,moor:2,water:4,lawn:5,potato:16},{step:q}=wr,Me={16:1.1,32:.85,48:1};function io(e,r=wr){const{x:t,z:o,nx:a,nz:n}=r,i=new Uint8Array(e);if(i.length!==a*n)throw Error("Missing land cover");const u=(f,c)=>{const s=Math.floor((t-f)/q),l=Math.floor((o-c)/q);return s<0||l<0||s>=a||l>=n?Z.wood:i[s+l*a]};return u.data=i,u.area=r,u}function uo(e){const{cover:r,route:t}=e.survey,[o,a,n,i]=t.bounds,{x:u,z:f,nx:c,nz:s}=r.area,l=2200,d=oe(Math.floor((u-a-l)/q),0,c-1),v=oe(Math.ceil((u-o+l)/q),d+1,c),p=oe(Math.floor((f-i-l)/q),0,s-1),m=oe(Math.ceil((f-n+l)/q),p+1,s),h=v-d,b=m-p,x=new Uint8Array(h*b);for(let D=0;D<b;D++)x.set(r.data.subarray(d+(D+p)*c,v+(D+p)*c),D*h);const k=new me(x,h,b,Ce);return k.unpackAlignment=1,k.needsUpdate=!0,k.name="Land cover",{map:k,corner:new Hr(u-d*q,f-p*q)}}function yr(){const e=ee(4177),r=new Uint8Array(65536).map(()=>e()*256),t=new me(r,256,256,Ce);return t.wrapS=t.wrapT=vr,t.magFilter=t.minFilter=_e,t.needsUpdate=!0,t}function tt(e,r,t,o="#include <map_fragment>"){const a=t==="near"||t==="remote",n=r.landTextures??={...uo(r),grain:yr()};Object.assign(e.uniforms,{landCover:{value:n.map},landCorner:{value:n.corner},landGrain:{value:n.grain},blades:{value:r.texture("/ground/leafy_grass_diff.webp")},hay:{value:r.texture("/ground/withered_grass_diff.webp")}}),e.fragmentShader=`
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
      else if(code>2.&&code!=5.)bare+=share;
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
      float gauge=kind<1.5?${Me[16].toFixed(2)}:kind<2.5?${Me[32].toFixed(2)}:${Me[48].toFixed(2)};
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
  `)}const nr=1.85,sr=(e,r)=>{const t=new Ae({vertexColors:!0,side:ce});return t.onBeforeCompile=o=>{ge(o,e),Te(o,e),o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal=normalize(mix((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal,.45));`)},t.customProgramCacheKey=()=>"hill-crops-"+r,t};function fo(){const e=ee(911),r=[],t=[],o=[],a=(n,i,u,f,c,s,l,d)=>{const v=Math.cos(f),p=Math.sin(f),m=r.length/3,h=.55;r.push(n,i,u,n+v*c*h-p*l,i+s*.9,u+p*c*h+v*l,n+v*c,i+s*.72,u+p*c,n+v*c*h+p*l,i+s*.9,u+p*c*h-v*l);for(const b of[.42,1,1.12,1])t.push(.082*b*d,.142*b*d,.036*b*d);o.push(m,m+1,m+2,m,m+2,m+3)};for(let n=0;n<4;n++){const i=-.56+.375*n+.06*(e()-.5),u=.07*(e()-.5),f=e()*te;for(let c=0;c<10;c++){const s=f+c*2.4,l=c/10,d=.15*(1-l);a(i+d*Math.cos(s),.05+.34*l,u+d*Math.sin(s),s+.5*(e()-.5),.17+.08*e(),.04+.1*e(),.052+.018*e(),.55+.6*l+.3*e())}if(n%2){const c=r.length/3,s=.47+.05*e();r.push(i-.035,s,u,i+.035,s,u-.02,i,s+.03,u+.05);for(let l=0;l<3;l++)t.push(.62,.55,.68);o.push(c,c+1,c+2)}}return xe(r,o,t)}function po(){const e=ee(377),r=[],t=[],o=[];for(let a=0;a<6;a++){const n=-.62+.25*a+.05*(e()-.5),i=.06*(e()-.5);for(let u=0;u<4;u++){const f=u*2.4+e(),c=.05+.17*e(),s=.42+.2*e(),l=Math.cos(f),d=Math.sin(f),v=r.length/3,p=.021;r.push(n-d*p,0,i+l*p,n+d*p,0,i-l*p,n+l*c*.45-d*p,s*.6,i+d*c*.45+l*p,n+l*c*.45+d*p,s*.6,i+d*c*.45-l*p,n+l*c,s,i+d*c);for(const[m,h,b]of[[.24,.28,.17],[.24,.28,.17],[.1,.18,.085],[.1,.18,.085],[.14,.22,.095]])t.push(m,h,b);o.push(v,v+1,v+2,v+2,v+1,v+3,v+2,v+3,v+4)}}return xe(r,o,t)}const ho=112;function vo(e,r){const{cover:t}=e.survey,o=ee(5521),a={16:ve(e,fo(),sr(e,"potato"),78,24),32:ve(e,po(),sr(e,"onion"),78,24)};Le(e,ho,(n,i)=>{const u=t(n,i),f=u&240;if(f!==16&&f!==32)return;const c=(u&15)*Math.PI/16,s=Math.cos(c),l=Math.sin(c),d=Me[f],v=1.5,p=n*s+i*l,m=i*s-n*l;for(let h=Math.floor((p-3)/v);h<=(p+3)/v;h++)for(let b=Math.floor((m-3)/d);b<=(m+3)/d;b++){const x=(h+.5)*v,k=(b+.5)*d,D=x*s-k*l,g=x*l+k*s;if(Math.abs(D-n)>=2||Math.abs(g-i)>=2||o()<.07||!r(D,g,1.6))continue;const y=e.ground(D,g),_=(e.ground(D+s*.7,g+l*.7)-e.ground(D-s*.7,g-l*.7))/1.4;if(Math.abs(_)>.9)continue;const w=(.85+.3*R(D*.06,g*.06))*(.86+.28*o());a[f].add(D,y-.03,g,0,o()<.5?-c:Math.PI-c,0,1,w,.9+.2*o(),W(16777215,.8+.4*o())),Math.abs(_)>.03&&mo(a[f],_,D,g)}});for(const n in a)a[n].finish(null)}function mo(e,r,t,o){const a=e.buckets.get(Math.floor(t/e.chunk)*1e4+Math.floor(o/e.chunk));if(!a)return;const n=a.m.length-16;Math.abs(a.m[n+12]-t)>.01||(a.m[n+1]=r*(a.along??1))}const ke=262;function go({route:e,cover:r}){const{x:t,z:o}=r.area,[a,n,i,u]=e.bounds,f=Math.ceil(ke/q),c=Math.floor((t-n)/q)-f,s=Math.floor((o-u)/q)-f,l=Math.floor((t-a)/q)+f+1-c,d=Math.floor((o-i)/q)+f+1-s,v=new Float32Array(l*d).fill(ke**2);for(const[m,h]of e.spots){const b=Math.floor((t-m)/q)-c,x=Math.floor((o-h)/q)-s;for(let k=x-f;k<=x+f;k++){const D=(o-(k+s+.5)*q-h)**2;for(let g=b-f,y=g+k*l;g<=b+f;g++,y++){const _=D+(t-(g+c+.5)*q-m)**2;_<v[y]&&(v[y]=_)}}}const p=[];for(let m=0;m<v.length;m++)v[m]<ke**2&&p.push(t-(m%l+c+.5)*q,o-(Math.floor(m/l)+s+.5)*q,Math.sqrt(v[m]));return Float32Array.from(p)}function Le(e,r,t){const o=e.survey.squares??=go(e.survey);for(let a=0;a<o.length;a+=3)o[a+2]<r&&t(o[a],o[a+1],o[a+2])}function zr(e){return(r,t,o)=>{if(!e.survey.green(r,t))return!1;const a=e.nearest(r,t);return a.d>e.track.edge(a.s,a.lateral)+o}}function bo(e,r){const{cover:t}=e.survey,o=ee(90417),a=ve(e,le(),Fe(e),118,40),n=W(12835962),i=W(9944412),u=W(16774072,1.75),f=W(16178314,1.6);Le(e,78,(c,s)=>{const l=t(c,s),d=l===Z.moor,v=l===Z.lawn;if(l>1&&!d&&!v)return;const p=d?5:v?3:l?1:5;for(let m=0;m<p;m++){const h=c+4*o()-2,b=s+4*o()-2,x=R(h*.11,b*.11),k=R(h*.031+9,b*.031);if(o()>(d?.62+.5*x:.12+.95*x)||!r(h,b,3.2))continue;const D=d?.42+.42*o()*x+.2*x:(.14+.34*x*x+.12*o())*(v?.55:1),g=d?.55+.5*o():.5+.55*o(),y=d?u.clone().lerp(f,o()):n.clone().lerp(i,x).lerp(u,.2*ae(.55,.9,k));a.add(h,e.ground(h,b)-.06*D,b,0,o()*te,0,g,D,g,y.multiplyScalar(.72+.5*o()),1)}}),a.finish(le(!0))}function at(e,r){const{cover:t}=e.survey,o=ee(22061),a=(n,i)=>t(n,i)===Z.wood;Le(e,ke,(n,i,u)=>{const f=t(n,i);if(f===Z.wood&&o()<(u>96?.2:u>28?.09:0)){const p=n+4*o()-2,m=i+4*o()-2,h=R(p*.017,m*.019),b=a(n+8,i)&&a(n-8,i)&&a(n,i+8)&&a(n,i-8),x=h>.68,k=(b?6.5+7*o()+5*h:3.4+4.5*o())*(x?1.25:1),D=x?o()<.7?1:2:[4,6,12,4][Math.floor(4*o())];r({x:p,z:m},D,k,k*(x?.8:.85+.5*o()),W(x?4873541:h>.5?5991741:5465930,.72+.5*o()));return}if(u>135||f>2||f===Z.wood)return;const c=a(n+4,i)||a(n-4,i)||a(n,i+4)||a(n,i-4),s=R(n*.043,i*.047);if(o()>(c?.3:f===Z.moor?.05+.1*s:.004+.05*ae(.62,.86,s)))return;const l=n+4*o()-2,d=i+4*o()-2;if(!e.survey.green(l,d)||e.nearest(l,d).d<e.track.width/2+4)return;const v=f===Z.moor?.6+1.1*o():.9+(c?2:1.3)*o();r({x:l,z:d},o()<.5?14:7,v,v*(1+.5*o()),W(f===Z.moor?8159045:o()<.4?7307320:5926963,.72+.5*o()))})}function nt(e){const{cover:r}=e.survey,t=ee(1954),o=[],a=[],n=[];Le(e,150,(c,s)=>{r(c,s)===Z.pasture&&n.push([c,s])});const i=zr(e),u=(c,s,l)=>[[l,0],[-l,0],[0,l],[0,-l]].every(([d,v])=>r(c+d,s+v)===Z.pasture),f=(c,s)=>Math.hypot(e.ground(c+2,s)-e.ground(c-2,s),e.ground(c,s+2)-e.ground(c,s-2))/4<.3;for(let c=0;c<n.length*.5&&a.length<e.track.length/260;c++){const[s,l]=n[Math.floor(t()*n.length)];if(!u(s,l,8)||!u(s,l,14)||!f(s,l)||e.nearest(s,l).d<17||a.some(([p,m])=>(p-s)**2+(m-l)**2<150**2))continue;a.push([s,l]);const d=4+Math.floor(t()*7),v=t()*te;for(let p=0,m=0;p<d&&m<60;m++){const h=t()*te,b=26*Math.sqrt(t()),x=s+Math.cos(h)*b,k=l+Math.sin(h)*b;if(r(x,k)!==Z.pasture||!i(x,k,8)||!f(x,k)||o.some(y=>(y.x-x)**2+(y.z-k)**2<3.4**2))continue;const D=t(),g=t()<.13;o.push({x,z:k,y:e.ground(x,k),a:v+(t()-.5)*(t()<.7?1.3:6),pose:D<.6?"grazing":D<.82?"standing":"lying",size:(g?.6:.95)+.1*t()}),p++}}return o}function _o(e){const r=[],t=[],o=[],a=[],n=[],i=[1,1,1],u=e==="lying",f=u?-.62:0;function c(h,b,x,k,D,g=0,y=0){const _=r.length/3;h.forEach(([w,z,M,S,C=0],A)=>{const T=h[Math.max(0,A-1)],F=h[Math.min(h.length-1,A+1)],L=Math.hypot(F[0]-T[0],F[1]-T[1])||1,I=(F[0]-T[0])/L,H=(F[1]-T[1])/L;for(let U=0;U<x;U++){const P=te*U/x,j=Math.cos(P),N=Math.sin(P),B=j>0?j*(1-y*Math.abs(N)*.2):j;r.push(w-H*B*M,z+I*B*M,b+C+N*S);const V=new pe(-H*j/Math.max(M,.01),I*j/Math.max(M,.01),N/Math.max(S,.01)).normalize();t.push(V.x,V.y,V.z);const E=typeof k=="function"?k(A,h.length):k;o.push(...E),a.push(D,g*Math.min(1,A/2))}});for(let w=0;w<h.length-1;w++)for(let z=0;z<x;z++){const M=_+w*x+z,S=_+w*x+(z+1)%x;n.push(M,S,M+x,S,S+x,M+x)}for(const[w,z]of[[0,1],[h.length-1,0]])for(let M=1;M<x-1;M++){const S=_+w*x;n.push(...z?[S,S+M+1,S+M]:[S,S+M,S+M+1])}}const s=h=>h+f;c([[-1.02,s(1.22),.1,.1],[-.97,s(1.17),.25,.21],[-.78,s(1.1),.35,.29],[-.45,s(1.04),.39,.33],[-.05,s(1),.42,.37],[.32,s(1.02),.4,.34],[.62,s(1.05),.36,.26],[.8,s(1.08),.27,.18]],0,14,i,1,0,1);const l=(h,b)=>h>b-3?[.09,.065,.06]:i;e==="grazing"?(c([[.62,1.13,.28,.2],[.86,1.02,.23,.15],[1.08,.8,.19,.12],[1.24,.57,.16,.1],[1.31,.44,.13,.09]],0,10,i,1,.5),c([[1.27,.52,.13,.1],[1.36,.38,.15,.115],[1.42,.24,.115,.09],[1.46,.12,.085,.075],[1.475,.045,.075,.075],[1.48,.02,.04,.05]],0,10,l,1,1)):(c([[.62,s(1.12),.29,.2],[.86,s(1.24),.23,.14],[1.04,s(1.38),.18,.11],[1.16,s(1.47),.15,.1]],0,10,i,1,.4),c([[1.08,s(1.53),.12,.1],[1.22,s(1.5),.15,.115],[1.38,s(1.41),.115,.09],[1.52,s(1.32),.085,.075],[1.6,s(1.27),.075,.075],[1.625,s(1.255),.04,.05]],0,10,l,1,1));const[d,v]=e==="grazing"?[1.24,.53]:[1.12,s(1.55)];for(const h of[-1,1])c([[d,v,.02,.03,h*.09],[d-.02,v+.01,.055,.02,h*.18],[d-.04,v-.01,.05,.015,h*.27],[d-.05,v-.02,.01,.01,h*.32]],0,5,[.06,.05,.05],0,1);const p=(h,b)=>h===b-1?[.05,.04,.035]:[.86,.84,.8];if(u)for(const h of[-1,1])c([[.55,.32,.13,.09,h*.2],[.78,.14,.08,.07,h*.26],[.5,.08,.055,.05,h*.3],[.3,.06,.05,.045,h*.3]],0,7,p,0),c([[-.72,.42,.24,.12,h*.22],[-.45,.2,.15,.1,h*.34],[-.7,.09,.07,.06,h*.42],[-.35,.06,.05,.05,h*.44]],0,7,p,0);else for(const h of[-1,1]){const b=h*.09;c([[.56,.92,.17,.1,h*.17],[.57+b*.4,.68,.1,.075,h*.18],[.56+b*.8,.45,.065,.055,h*.18],[.56+b,.2,.045,.042,h*.18],[.58+b,.09,.055,.05,h*.18],[.6+b,0,.07,.06,h*.18]],0,8,p,0),c([[-.78,1,.27,.12,h*.19],[-.75,.76,.18,.09,h*.21],[-.84-b*.5,.52,.09,.06,h*.2],[-.82-b,.24,.05,.045,h*.2],[-.79-b,.09,.055,.05,h*.2],[-.77-b,0,.07,.06,h*.2]],0,8,p,0)}u||c([[-.7,.72,.1,.12],[-.55,.62,.15,.17],[-.38,.63,.12,.15],[-.22,.7,.05,.07]],0,8,[.62,.38,.33],0),c([[-1.02,s(1.28),.025,.03],[-1.1,s(1.1),.02,.02],[-1.11,s(.8),.018,.018],[-1.1,s(.66),.05,.04],[-1.09,s(u?.63:.5),.012,.012]],0,5,(h,b)=>h>b-3?[.05,.045,.045]:[.8,.78,.74],0);const m=xe(r,n,o,null,t);return m.setAttribute("coat",new Ir(a,2)),m}function xo(e){const r=new Ae({vertexColors:!0}),t=e.landTextures?.grain??yr();return r.onBeforeCompile=o=>{ge(o,e),Te(o,e),o.uniforms.grain={value:t},o.uniforms.herdTime=e.lampUniforms.rainClock,o.vertexShader=`uniform float herdTime;attribute vec2 coat;varying vec4 vHide;varying float vCoat;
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
        diffuseColor.rgb*=.62+.38*smoothstep(.1,.85,vHide.y);`)},r.customProgramCacheKey=()=>"holstein",r}function wo(e){const r=e.herd;if(!r?.length)return;const t=xo(e),o=new Map,a={},n=new Nr,i=new Ur,u=new pe(0,1,0);for(const f of r){const c=f.pose+Math.floor(f.x/160)+":"+Math.floor(f.z/160);o.has(c)||o.set(c,[]),o.get(c).push(f)}for(const f of o.values()){const c=new jr(a[f[0].pose]??=_o(f[0].pose),t,f.length);c.name="Holstein cattle",f.forEach((s,l)=>c.setMatrixAt(l,n.compose(new pe(s.x,s.y-.03,s.z),i.setFromAxisAngle(u,-s.a),new pe(s.size,s.size,s.size)))),c.computeBoundingSphere(),c.castShadow=c.receiveShadow=!0,e.put(c,620,!1,60)}}function st(e){if(!e.survey?.cover)return;const r=zr(e);bo(e,r),vo(e,r),wo(e)}const yo=[114.8,-1382.5],zo=e=>e.distance(...yo)<450,Mo={pintura:{roughness:.3,metalness:.04,side:ce,shadowSide:Ue},mate:{roughness:.75,metalness:.02,side:ce,shadowSide:Ue},metal:{roughness:.3,metalness:.7,side:ce,shadowSide:Ue},luz:{roughness:.2,metalness:0,side:ce},letrero:{roughness:.45,metalness:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2},vidrio:{roughness:.07,metalness:.35,color:1450013,transparent:!0,opacity:.36,depthWrite:!1,side:ce}};function ko(e,r){const t=new DataView(e).getUint32(0,!0),o=4+t,{base:a,paso:n,caja:i,partes:u}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),f=(s,l,d,v,p)=>{const m=new s(e.slice(l,l+d*v*s.BYTES_PER_ELEMENT)),h=new Float32Array(d*v);for(let b=0;b<v;b++)for(let x=0;x<d;x++)h[x*v+b]=p(m[b*d+x],b);return h},c=[a[0],a[1]-r,a[2]];return{box:i.map(([s,l,d])=>({x:s,y:l-r,z:d})),parts:u.map(({k:s,n:l,i:d,o:v})=>({kind:s,position:f(Uint16Array,o+v,l,3,(p,m)=>c[m]+p*n),normal:f(Int8Array,o+v+6*l,l,3,p=>p/127),uv:f(Uint16Array,o+v+9*l,l,2,p=>p/65535),index:new Uint16Array(e.slice(o+v+13*l,o+v+13*l+2*d))}))}}function ct(e){const{truck:r}=e.survey;if(!r)return;const t=e.texture("/circunvalar/camabaja.webp");t.flipY=!1,t.anisotropy=8;for(const{kind:o,position:a,normal:n,uv:i,index:u}of r.parts){const f=new Re;f.setAttribute("position",new Q(a,3)),f.setAttribute("normal",new Q(n,3)),f.setAttribute("uv",new Q(i,2)),f.setIndex(new Q(u,1)),f.computeBoundingSphere();const c=new Pr({name:"Parked truck "+o,map:o==="vidrio"?null:t,...Mo[o]});c.onBeforeCompile=l=>ge(l,e);const s=new Ee(f,c);s.name="Parked truck "+o,s.castShadow=o!=="vidrio"&&o!=="letrero",s.receiveShadow=!0,o==="letrero"&&(s.renderOrder=2),e.put(s,420,!0,160)}}function lt(e){const r=e.survey.truck?.box;r?.forEach((t,o)=>e.course.panel(t,r[(o+1)%4],2.4,0,0,"steel"))}function it({box:e},r,t){const[o,a,,n]=e,i=a.x-o.x,u=a.z-o.z,f=n.x-o.x,c=n.z-o.z,s=((r-o.x)*i+(t-o.z)*u)/(i*i+u*u),l=((r-o.x)*f+(t-o.z)*c)/(f*f+c*c);return s>-.15&&s<1.15&&l>-.05&&l<1.05}function Mr(e,r){const t=new DataView(e).getUint32(0,!0),{paleta:o,piezas:a,cables:n,carros:i}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),u=o.map(d=>new Vr(d).toArray()),f=2690-r;let c=4+t;const s=a.map(({nombre:d,alcance:v,n:p,i:m,lo:h,paso:b,suelta:x})=>{const k=new Uint16Array(e.slice(c,c+6*p)),D=new Uint8Array(e,c+6*p,5*p),g=new Int8Array(e,c+6*p,3*p),y=new Float32Array(3*p),_=new Int8Array(4*p),w=new Float32Array(3*p),z=new Uint8Array(p);for(let S=0;S<p;S++){for(let C=0;C<3;C++)y[3*S+C]=h[C]+k[C*p+S]*b[C]+(C===1&&!x?f:0),_[4*S+C]=g[C*p+S],w[3*S+C]=u[D[3*p+S]][C];z[S]=D[4*p+S]}const M=new Uint16Array(e.slice(c+11*p,c+11*p+2*m));return c+=11*p+2*m,{name:d,reach:v,loose:!!x,position:y,normal:_,color:w,glow:z,index:M}}),l=([d,v,p])=>[d,v+f,p];return{parts:s,drop:f,cables:n.map(({grueso:d,p:v})=>({gauge:d,points:v.map(l)})),paths:{cabin:i.cabina.map(d=>d.map(l)),wagon:i.vagon.map(d=>d.map(l))}}}function So(e){const r=new Ae({name:"Monserrate and Guadalupe",vertexColors:!0,side:ce});return r.onBeforeCompile=t=>{ge(t,e),t.uniforms.floods={value:e.climate.street??0},t.vertexShader=`attribute float glow;varying float vGlow;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vGlow=glow;`),t.fragmentShader=`uniform float floods;varying float vGlow;
`+t.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
        #ifdef USE_FOG
          float lit=vGlow*vGlow*floods*exp(-pow(fogDensity*vFogDepth*.45,2.));
          gl_FragColor.rgb+=diffuseColor.rgb*vec3(1.,.76,.44)*lit*(.62+1.5*smoothstep(600.,2600.,vFogDepth));
        #endif`)},r.customProgramCacheKey=()=>"bogota-hills",r}function cr({position:e,normal:r,color:t,glow:o,index:a}){const n=new Re;return n.setAttribute("position",new Q(e,3)),n.setAttribute("normal",new Q(r,4,!0)),n.setAttribute("color",new Q(t,3)),n.setAttribute("glow",new Q(o,1,!0)),n.setIndex(new Q(a,1)),n.computeBoundingSphere(),n}const ye=150,Ve=16;function Do(e){const r=2*(ye+Ve),t=(e%r+r)%r,o=t<ye+Ve,a=Math.min(1,(o?t:t-ye-Ve)/ye),n=.06,u=(a<n?a*a/(2*n):a>1-n?1-n-(1-a)**2/(2*n):a-n/2)/(1-n);return o?u:1-u}function ut(e){const{hills:r}=e.survey;if(!r)return;const t=So(e),o={};for(const i of r.parts){if(i.loose){o[i.name]=cr(i);continue}const u=new Ee(cr(i),t);u.name="Hills • "+i.name,u.castShadow=u.receiveShadow=i.reach<5e3,i.reach>1e3&&u.layers.enable(er),e.put(u,i.reach,!0)}for(const{gauge:i,points:u}of r.cables)e.cables.run(u.map(f=>new pe(...f)),i);const a=[["cabina","cabin",0],["vagon","wagon",70]].flatMap(([i,u,f])=>r.paths[u].map((c,s)=>{const l=new Ee(o[i],t);return l.name="Hills • "+i+" "+(s+1),l.rotation.order="YZX",l.layers.enable(er),e.group.add(l),d=>{const v=Do(d+f),p=(s?1-v:v)*(c.length-1),m=Math.min(c.length-2,Math.floor(p)),h=p-m,b=c[m],x=c[m+1];l.position.set(...b.map((k,D)=>k+(x[D]-k)*h)),l.rotation.y=Math.atan2(b[2]-x[2],x[0]-b[0]),u==="wagon"&&(l.rotation.z=Math.atan2(x[1]-b[1],Math.hypot(x[0]-b[0],x[2]-b[2])))}}));let n=0;e.move=(i,u)=>{n=u??n+i;for(const f of a)f(n+45)},e.move(0)}const Co=[[-670,-2370,95,485],[-664,-2476,32,456],[-724,-2600,34,430],[-803,-3897,90,580]];function ft({paths:e,drop:r},t,o,a){for(const[f,c,s,l]of Co)if((t-f)**2+(o-c)**2<s*s&&a>l+r)return!0;const n=([f,c],s)=>{const l=x=>[0,1,2].map(k=>(f[x][k]+c[x][k])/2),d=l(0),v=l(f.length-1),p=v[0]-d[0],m=v[2]-d[2],h=p*p+m*m,b=((t-d[0])*p+(o-d[2])*m)/h;return b<-.03||b>s?null:{away:Math.abs((t-d[0])*m-(o-d[2])*p)/Math.sqrt(h),y:f[Math.round(Math.max(0,Math.min(1,b))*(f.length-1))][1]}},i=n(e.wagon,.66),u=n(e.cabin,1.01);return!!(i&&i.away<7.5||u&&u.away<9&&a>u.y-2)}const Ao={suelo:"ground",cerca:"detail",medio:"near",lejos:"far",luz:"glow",marca:"mark"};function be(e,r){const t=new Uint8Array(e),o=4+new DataView(e).getUint32(0,!0);return JSON.parse(new TextDecoder().decode(t.subarray(4,o))).map(n=>{let i=o+n.o;const u=(m,h,b,x=0,k=1)=>{for(let D=0,g=0;D<n.n;D++){const y=t[i+D]|t[i+n.n+D]<<8;g=g+(y>>>1^-(y&1))&65535,m[h+D*b]=x+g*k}i+=2*n.n},f=(m,h,b)=>{for(let x=0,k=0;x<n.n;x++)k=k+t[i+x]&255,m[h+x*b]=k;i+=n.n},c=new Float32Array(n.n*3),s=new Float32Array(n.n*2),l=new Int8Array(n.n*4),d=new Uint8Array(n.n),v=[n.a[0],n.a[1]-r,n.a[2]];for(let m=0;m<3;m++)u(c,m,3,v[m],n.s[m]);for(let m=0;m<3;m++)f(l,m,4);for(let m=0;m<2;m++)u(s,m,2,0,n.u[m]);f(d,0,1);const p=n.n>65535?new Uint32Array(n.i):new Uint16Array(n.i);for(let m=0,h=0;m<n.i;m++){const b=t[i+m]|t[i+n.i+m]<<8|t[i+2*n.i+m]<<16;p[m]=h+=b>>>1^-(b&1)}return{tier:Ao[n.t],sheet:n.k,stage:n.r,position:c,normal:l,uv:s,layer:d,index:p}})}const kr={distance:"/circunvalar/cerros/lejos.bin",relief:"/circunvalar/cerros/relieve.bin",cuts:"/circunvalar/cerros/cortes.bin",hillWalls:"/circunvalar/cerros/choques.bin",hillTrees:"/circunvalar/cerros/arboles.bin",rosettes:"/circunvalar/cerros/frailejones.bin",cover:"/circunvalar/cerros/cobertura.bin"},Be=e=>Object.fromEntries(Object.entries(kr).map(([r,t])=>[r,t.replace("/cerros/","/"+e+"/")])),Je={norte:{...Or,files:Be("norte")},calera:{...qr,files:Be("calera")},septima:{...Br,files:Be("septima")}},To=e=>Je[e.land]?.files??kr,Fo=1e3,lr=(e,r,t)=>Math.max(r-e,e-t,0);function Lo(e,r){const t={};for(const[i,u]of Object.entries(Je[e.land]?.tiles??eo)){const[f,c]=i.split("_").map(Number);r.spots.some(([s,l])=>Math.hypot(lr(s,f*1024,f*1024+1024),lr(l,c*1024,c*1024+1024))<Fo)&&(t["tile"+i]=u)}if(e.land)return{need:t,bands:[],closest:1/0,lights:!1};const o=[rr("S"),rr("N")],a=new Set;let n=1/0;for(const{x:i,z:u}of o)for(let f=0;f<i.length;f+=60)for(const[c,s]of r.spots){const l=Math.hypot(i[f]-c,u[f]-s);n=Math.min(n,l),l<1300&&a.add(Math.floor(u[f]/1024))}return{need:t,bands:gr.filter(i=>a.has(i)),closest:n,lights:!!mr(e).street}}const fe=(e,r)=>{const t=new Int32Array(e),o=t.length/r;return Array.from({length:r},(a,n)=>t.subarray(n*o,(n+1)*o))},De=(e,r)=>{const t=new Set(r);return e.map(o=>o.filter((a,n)=>!t.has(n)))},he=(e,r)=>e?r.map((t,o)=>{const a=new Int32Array(t.length+e[o].length);return a.set(e[o]),a.set(t,e[o].length),a}):r;function ir(e,{x:r,z:t,step:o,nx:a,nz:n},i){const u=new Uint16Array(e);if(u.length!==a*n)throw Error("Missing terrain heights");const f=(c,s)=>{const l=Math.max(0,Math.min(a-1,(c-r)/o)),d=Math.max(0,Math.min(n-1,(s-t)/o)),v=Math.min(Math.floor(l),a-2),p=Math.min(Math.floor(d),n-2),m=v+p*a,h=l-v,b=d-p;return((u[m]*(1-h)+u[m+1]*h)*(1-b)+(u[m+a]*(1-h)+u[m+a+1]*h)*b)*.125-i};return f.covers=(c,s)=>c>r&&c<r+(a-1)*o&&s>t&&s<t+(n-1)*o,f}function Sr(e,r){if(!r)return e;const t=new Set,{index:o}=e;let a=0;for(const n of r)t.add(a+=n);return e.index=o.filter((n,i)=>!t.has(Math.floor(i/3))),e}function No(e,r,t){if(!t[e.sheet])return e;const{position:o,uv:a}=e;if(e.sheet.startsWith("l-")&&t.lejos){const c=[0,1,2].map(s=>o[s]);r.distance(c[0],c[2])>3600&&(e.sheet="lejos")}const[,n,i,u,f]=t[e.sheet];for(let c=0;c<a.length/2;c++)a[2*c]=(o[3*c]-n)/u,a[2*c+1]=(o[3*c+2]-i)/f;return e}function jo(e,r,t){const{datum:o}=r,a=Je[r.land],n=JSON.parse(new TextDecoder().decode(e.cuts)),i=ir(e.relief,a?.relief??oo,o),u=e.hills&&ir(e.hills,We.far,o),f=(c,s)=>u&&!i.covers(c,s)?u(c,s):i(c,s);return Object.assign(f,{datum:o,route:t,stageIndex:-1,hills:e.shrines&&Mr(e.shrines,o),cover:io(e.cover,a?.cover),wild:!0}),f.stand=(c,s)=>f.cover(c,s)===Z.wood?1:0,f.meshes=Object.entries(e).flatMap(([c,s])=>{if(c.startsWith("tile")||c==="distance")return be(s,o).filter(d=>d.position.length).map(d=>No(d,t,a?.photographs??ro));if(c!=="far"&&c!=="glow"&&!/^-?\d+$/.test(c))return[];const l=Object.fromEntries(n[c]??[]);return be(s,o).map((d,v)=>Sr(d,l[v])).filter(d=>d.index.length)}),f.walls=he(e.walls&&De(fe(e.walls,8),n.choques),fe(e.hillWalls,8)),e.fences&&(f.walls=he(f.walls,fe(e.fences,8))),f.trees=he(e.trees&&De(fe(e.trees,6),n.arboles),fe(e.hillTrees,6)),f.rosettes=fe(e.rosettes,6),f}const qe={"-4":"/circunvalar/pista/z-4.bin","-3":"/circunvalar/pista/z-3.bin","-2":"/circunvalar/pista/z-2.bin","-1":"/circunvalar/pista/z-1.bin",0:"/circunvalar/pista/z0.bin",1:"/circunvalar/pista/z1.bin",2:"/circunvalar/pista/z2.bin",3:"/circunvalar/pista/z3.bin",4:"/circunvalar/pista/z4.bin",5:"/circunvalar/pista/z5.bin",far:"/circunvalar/pista/lejos.bin",marks:"/circunvalar/pista/marcas.bin",glow:"/circunvalar/pista/luces.bin",walls:"/circunvalar/pista/choques.bin",trees:"/circunvalar/pista/arboles.bin",fences:"/circunvalar/cercas.bin",truck:"/circunvalar/camabaja.bin",shrines:"/circunvalar/cerros.bin",hills:"/circunvalar/far.bin",land:"/circunvalar/land.bin",mouth:"/circunvalar/cerros/boca.bin",mouthCuts:"/circunvalar/cerros/boca-cortes.bin"},ur={x:413,z:-3287},Uo=e=>!["hills","land"].includes(e);function Io(e,r){const{x:t,z:o,step:a,nx:n,nz:i}=We.far;if(e.byteLength!==n*i*2)throw Error("Missing terrain heights");const u=new Uint16Array(e);return(f,c)=>{const s=oe((f-t)/a,0,n-1),l=oe((c-o)/a,0,i-1),d=Math.min(Math.floor(s),n-2),v=Math.min(Math.floor(l),i-2),p=d+v*n;return ue(ue(u[p],u[p+1],s-d),ue(u[p+n],u[p+n+1],s-d),l-v)*.125-r}}function Xe(e){const r=[];for(let a=-200;a<=e.length+200;a+=32){const{x:n,z:i}=e.sample(a);r.push([n,i])}const t=r.map(a=>a[0]),o=r.map(a=>a[1]);return{spots:r,bounds:[Math.min(...t),Math.max(...t),Math.min(...o),Math.max(...o)],distance(a,n){let i=1/0;for(const[u,f]of r)i=Math.min(i,(a-u)**2+(n-f)**2);return Math.sqrt(i)}}}function Ho(e){const r=Xe(e),[,,t,o]=r.bounds;if(e.hills){const{need:i,bands:u,closest:f,lights:c}=Lo(e,r),s=[...u,...u.length?["walls","trees","hills"]:[],...f<5500?["far","shrines",...c?["glow"]:[]]:[]];return{...i,...To(e),...e.land?{}:{fences:qe.fences},...Object.fromEntries(s.map(l=>[l,qe[l]]))}}const a=gr.filter(i=>i*1024<o+1300&&(i+1)*1024>t-1300),n=mr(e).street?["glow"]:[];return Object.fromEntries([...a,...n,...zo(r)?["truck"]:[],...r.distance(ur.x,ur.z)<900?["mouth","mouthCuts"]:[],"far","shrines","marks","walls","fences","trees","hills","land"].map(i=>[i,qe[i]]))}const Po=e=>new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),ze=new Map;async function pt(e){const r=Object.entries(Ho(e)),t=await Promise.all(r.map(async([o,a])=>{ze.has(a)||ze.set(a,dr(a,"Terrain unavailable for Av. Circunvalar"));try{const n=await ze.get(a);return[o,Uo(o)?await Po(n):n]}catch(n){throw ze.delete(a),n}}));return Vo(Object.fromEntries(t),e)}const Oe=(e,r)=>{const t=new Int32Array(e),o=t.length/r;return Array.from({length:r},(a,n)=>t.subarray(n*o,(n+1)*o))};function Vo(e,r){return r.hills?jo(e,r,Xe(r)):Bo(e,r)}function Bo({hills:e,land:r,far:t,marks:o,walls:a,fences:n,trees:i,truck:u,shrines:f,mouth:c,mouthCuts:s,...l},d){const v=d.datum+(or[Ie(d)]??0),p=Io(e,d.datum);p.datum=v,p.stageIndex=Object.keys(or).indexOf(Ie(d));const m=s?JSON.parse(new TextDecoder().decode(s)):{};p.meshes=Object.entries({...l,far:t}).flatMap(([y,_])=>{const w=Object.fromEntries(m[y]??[]);return be(_,v).map((z,M)=>Sr(z,w[M])).filter(z=>z.index.length)}),c&&p.meshes.push(...be(c,v)),p.meshes.push(...be(o,v).filter(y=>y.stage===Ie(d))),p.truck=u&&ko(u,v),p.hills=f&&Mr(f,v),p.walls=Oe(a,8),p.trees=Oe(i,6),s&&(p.walls=he(De(p.walls,m.choques),m.mas_choques.map(y=>Int32Array.from(y))),p.trees=he(De(p.trees,m.arboles),m.mas_arboles.map(y=>Int32Array.from(y)))),p.walls=he(p.walls,Oe(n,8)),p.route=Xe(d);const h=new Uint8Array(r),{x:b,z:x,step:k,nx:D,nz:g}=We.land;return p.stand=(y,_)=>{const w=Math.floor((y-b)/k),z=Math.floor((_-x)/k);if(w<0||z<0||w>=D||z>=g)return 0;const M=2*(w+z*D);return ae(.67,.84,h[M]/255)*(1-ae(.34,.47,h[M+1]/255))},p}export{Yr as A,rt as B,et as C,ot as D,st as E,Oo as F,pt as G,$o as H,oo as I,kr as J,Po as K,Je as L,tt as a,ro as b,Z as c,ct as d,ut as e,nt as f,Eo as g,at as h,ft as i,Ke as j,_r as k,Jo as l,Qo as m,ao as n,Yo as o,ve as p,Ko as q,Zo as r,Te as s,lt as t,it as u,Wo as v,Ye as w,Ro as x,Go as y,Xo as z};
