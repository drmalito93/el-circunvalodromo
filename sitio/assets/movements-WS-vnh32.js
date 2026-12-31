import{v as Ue,C as je,aQ as de,t as De,u as Ve,s as Ze,y as Ge,M as Ke,e as be,w as ke,cQ as Xe,cG as Me,cI as D,cA as Ye}from"./index-AnBSYDDF.js";const nt=.94,Fe=[-.174,.439],ze=.074,X=.115,T=.574,_=.046,Ie=Math.hypot(.475,.667),V=t=>.051+.859*(1-Math.cos(t*2*Math.PI)),Qe=.775,He=.042,Pe=t=>Qe-He*t,at=(t,n,s=0)=>Te(.34+t*Pe(n),n*Ie,s);function Te(t,n,s=0){const r=n/Ie,o=(t-.34)/Pe(r);return[t,-.217+.475*r+.8146*s,-1.018+.667*r+.048*o*o-.58*s]}function ot(t,n,s){const r=t-s,o=n-ze,i=r*r+o*o-_*_;return i<X*X||i>T*T?-1:Math.atan2(o,r)-Math.atan2(_,Math.sqrt(i))}function rt(t,n,s){return s.low=Math.min(V(t),V(n)),s.high=Math.max(V(t),V(n)),Math.floor(n)>Math.floor(t)&&(s.low=V(0)),Math.floor(n+.5)>Math.floor(t+.5)&&(s.high=V(.5)),s}function st(t,n){const s=new Ue,r=[],o=[],i=[],a=new je;function e(g,l,b,I,P=I){const S=i.length;for(const[m,v,M]of g)for(const[w,Y]of[[-1,-1],[1,-1],[1,1],[-1,1]])i.push([m,v+w*l*.5,M+Y*b*.5]),a.set(w>0?P:I),r.push(a.r,a.g,a.b);const A=(m,v,M,w)=>o.push(S+m,S+v,S+M,S+M,S+w,S+m),k=4*(g.length-1);for(let m=0;m<k;m+=4)for(let v=0;v<4;v++){const M=m+v,w=m+(v+1)%4;A(M,w,w+4,M+4)}A(0,3,2,1),A(k,k+1,k+2,k+3)}const c=10198942,p=15657696,f=1119514,u=(X+T)*.5;e([[-.011,0,.012],[.019,0,.012]],.025,.028,3487289,c),e([[-.006,0,.027],[.007,0,.027]],.013,.007,c,p),e([[0,0,.021],[.079,.004,.026],[.126,.013,.024]],.016,.009,5461589,c),e([[.084,.005,.028],[.17,.022,.026],[.252,.035,.025],[u,_,.026]],.008,.005,c,p);const x=T-X,z=Array.from({length:11},(g,l)=>[X+x*l*.1,_,.004]);e(z,.0063,.008,f,f),e(z.map(([g,l])=>[g,l,.009]),.004,.0038,5263444,c);for(const g of[-1,1]){const l=(b,I)=>[u+b*g,_,I];e([l(0,.026),l(.055,.025),l(.118,.017)],.0052,.004,6974313,p),e([l(.035,.01),l(.114,.018),l(.198,.01)],.0046,.003,3289654,c);for(const b of[.035,.116,.195])e([l(b-.004,.013),l(b+.004,.013)],.009,.008,f,c)}e([[u-.011,_,.019],[u+.011,_,.019]],.014,.016,2961460,7895418);const h=new de(new Float32Array(i.length*6),3).setUsage(De);s.setAttribute("position",h),s.setAttribute("color",new Ve([...r,...r],3)),s.setIndex([...o,...o.map(g=>g+i.length)]);const y=new Ze({vertexColors:!0,metalness:.48,roughness:.36,side:Ge}),Z=new Ke(s,y);Z.name="Twin windscreen wipers",Z.frustumCulled=!1,t.add(Z);let L;function U(g=0){const l=V(g);if(l===L)return;L=l;const b=Math.cos(l),I=Math.sin(l);let P=0;for(const S of Fe)for(const[A,k,m]of i){const[v,M,w]=n(S+A*b-k*I,ze+A*I+k*b,m);h.setXYZ(P++,v,M,w)}h.needsUpdate=!0,s.computeVertexNormals()}return U(),U}function We(t,n=!1,s=.228){const r=t.geometry,{position:o,normal:i}=r.attributes,a=new Float32Array(o.count);for(let e=0;e<o.count;e+=3){const c=o.getZ(e),p=Math.abs(i.getX(e))>.66,f=n&&c>1.111-.53*(o.getY(e)-.94),u=o.getX(e)<0,x=p?f?u?6:7:(u?1:3)+(c>s?1:0):c>0?5:0;a.fill(x,e,e+3)}r.setAttribute("paneSlot",new de(a,1))}const Ee=`
varying float paneIndex;
uniform vec4 doorStrain;
uniform vec2 tailStrain;
uniform vec2 quarterStrain;

vec2 grainId(vec2 loc){
  vec3 p=fract(vec3(loc.xyx)*vec3(.11369,.13787,.14142));
  p+=dot(p,p.yzx+19.19);
  return fract((p.xx+p.yz)*p.zy);
}

// Worley cell edges give the little angular chunks of toughened glass.
// The cells and the radial runs stay fixed on the pane as it fragments.
vec3 granulate(vec2 p){
  vec2 tile=floor(p),local=fract(p),id=vec2(0.);
  vec2 edges=vec2(8.);
  for(int j=-1;j<=1;j++){
    for(int i=-1;i<=1;i++){
      vec2 n=vec2(float(i),float(j));
      vec2 h=grainId(tile+n);
      vec2 d=n+.07+.86*h-local;
      float r=dot(d,d);
      if(r<edges.x){
        edges=vec2(r,edges.x);
        id=h;
      }else if(r<edges.y)edges.y=r;
    }
  }
  return vec3(sqrt(edges.y)-sqrt(edges.x),id);
}

void tempered(inout vec3 colour,inout float alpha,vec2 uv){
  bool cargo=paneIndex>5.5;
  bool rear=paneIndex>4.5&&!cargo;
  float strain=cargo?(paneIndex<6.5?quarterStrain.x:quarterStrain.y):
     rear?tailStrain.x:paneIndex<.5?0.:
     paneIndex<1.5?doorStrain.x:paneIndex<2.5?doorStrain.y:
     paneIndex<3.5?doorStrain.z:doorStrain.w;
  if(strain<.108)return;
  vec2 middle=rear?vec2(.5+tailStrain.y*.686,.116):
     vec2(mix(.17,.8,step(.5,mod(paneIndex,2.))),.18);
  if(!rear&&paneIndex<2.5)middle.x=1.-middle.x;
  if(cargo)middle=vec2(paneIndex<6.5?.7:.3,.27);
  vec2 p=(uv-middle)*(rear?vec2(1.37,.57):cargo?vec2(.706,.39):vec2(.811,.41));
  float d=length(p);
  float limit=strain*(rear?1.13:.76);
  if(d>limit+.175)return;
  vec2 cells=p*41.+paneIndex*7.;
  vec3 facets=granulate(cells);
  float angle=atan(p.y,p.x+.0001);
  float reach=sin(5.*angle+.42*cos(angle*8.)+.31*sin(11.*d+6.*angle));
  float fractureZone=limit-d+.084*reach+.06*facets.y;
  float veil=smoothstep(-.044,.045,fractureZone);
  float hard=smoothstep(.22,.6,strain);
  float split=abs(fract(angle*2.22817+.061*sin(15.*d+angle*7.)+.12*cos(3.*angle))-.5)*d;
  float radius=abs(fract(d*16.+.284*sin(5.*angle)+.143*reach)-.5);
  float px=max(1e-4,fwidth(p.y)+fwidth(p.x));
  float spokes=(1.-smoothstep(.00037,.001+px*2.,split))*.69;
  float arcs=(1.-smoothstep(.004,.012+px*13.,radius))*.41;
  float edge=(1.-smoothstep(.007,.062+min(.21,px*23.),facets.x))*hard;
  float rim=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
  float loss=smoothstep(.61,.97,strain);
  if(rim>.015+.057*facets.y&&d<limit*(.88*loss+.17*(facets.z-.5)*hard)&&loss>.005)discard;
  float glint=pow(facets.z,11.);
  vec3 ice=vec3(.164,.221,.24)*(.25+.68*facets.y+1.9*glint);
  float crack=veil*clamp(max(spokes,arcs)+edge*(.57+.36*facets.z),.0,1.);
  float broken=hard*veil;
  colour=mix(colour*(1.-.33*broken),ice,.33*broken);
  colour+=crack*vec3(.34,.39,.41)*(.27+.5*facets.y+glint*1.88);
  alpha=mix(alpha,.96,clamp(crack+broken*.39,0.,1.));
}
`;function $e(t){const n={value:new be},s={value:new ke(0,0,0,0)},r={value:new be},o=t.onBeforeCompile,i=t.customProgramCacheKey();return t.customProgramCacheKey=()=>i+"-tempered",t.onBeforeCompile=(a,e)=>{o.call(t,a,e),a.uniforms.doorStrain=s,a.uniforms.tailStrain=r,a.uniforms.quarterStrain=n,a.vertexShader=`attribute float paneSlot; varying float paneIndex;
`+a.vertexShader.replace("#include <begin_vertex>",`paneIndex=paneSlot;
#include <begin_vertex>`),a.fragmentShader=Ee+a.fragmentShader.replace("#include <opaque_fragment>",`tempered(outgoingLight,diffuseColor.a,paneUV);
#include <opaque_fragment>`)},a=>{const e=a?.corners;s.value.set(e?.[0].pane||0,e?.[1].pane||0,e?.[2].pane||0,e?.[3].pane||0),r.value.set(a?.rearScreen||0,a?.rearCrack||0),n.value.set(a?.leftQuarter||0,a?.rightQuarter||0)}}const W=Object.freeze([]),fe=t=>Math.max(0,Math.min(t,1)),we=96;function Ae(t){const n=t.geometry,{position:s,normal:r}=n.attributes,o=s.array,i=r.array,a=[];for(let e=0;e<o.length;e+=3*we){let c=1/0,p=1/0,f=1/0,u=-1/0,x=-1/0,z=-1/0;const h=Math.min(e+3*we,o.length);for(let y=e;y<h;y+=3)c=Math.min(c,o[y]),p=Math.min(p,o[y+1]),f=Math.min(f,o[y+2]),u=Math.max(u,o[y]),x=Math.max(x,o[y+1]),z=Math.max(z,o[y+2]);a.push({x:c,y:p,z:f,r:u,t:x,h:z,i:e,end:h})}return{position:s,normal:r,scuff:n.attributes.scuff,p:o,n:i,blocks:a,rest:o.slice(),directions:i.slice(),dirty:!1}}function Ne(t){if(!t.dirty)return;const{p:n,n:s,rest:r,directions:o,scuff:i}=t;n.set(r),s.set(o),i?.array.fill(0),ue(t),t.dirty=!1}function ue(t){t.dirty=!0,t.position.needsUpdate=t.normal.needsUpdate=!0,t.scuff&&(t.scuff.needsUpdate=!0)}function Ce(t,n,s=1){const{p:r,n:o,rest:i,scuff:a}=t,{x:e,y:c,z:p,nx:f,ny:u,nz:x,depth:z,width:h,scar:y}=n,Z=fe(Math.abs(n.along)*.046)*Math.abs(f),L=h*(1.025+.32*Math.abs(f)),U=h*(.83+.28*Math.abs(u)),g=h*(1.05+.47*Math.abs(x))+Z*.478,l=1/(L*L),b=1/(U*U),I=1/(g*g),P=Math.sin(n.id*3.721+p*2.83+2*e),S=Math.sign(e||P)||1,A=S*(.68-.45*Math.abs(f)+.21*P),k=-.465+.29*P,m=.954-.79*Math.abs(x),v=-.51*S,M=.996,w=.38+.21*P,Y=1/(.035+.053*h),pe=1/(.02+.024*h),ge=z*(.038+.043*n.stress),he=-z*(.029+.034*n.stress),qe=.122*h*(.72+.53*P),Be=.136*h*(1+.44*P);let me=!1;for(const q of t.blocks)if(!(e+L<q.x||e-L>q.r||p+g<q.z||p-g>q.h||c+U<q.y||c-U>q.t))for(let d=q.i;d<q.end;d+=3){const j=i[d]-e,B=i[d+1]-c,C=i[d+2]-p,F=j*j*l+B*B*b+C*C*I;if(F>=1)continue;me=!0;const G=1-F,K=G*G*G*(1+3*F),E=-24*F*G*G,$=(j*A+B*k+C*m+qe+.41*B*C)*Y,N=(j*v+B*M+C*w-Be-.23*j*C)*pe,O=1/(1+$*$),R=1/(1+N*N),Q=z+ge*O+he*R,J=Q*K*s,_e=.255*Math.abs(x)*fe((i[d+1]-.59)*6.8),ee=f,te=u+_e,ne=x;r[d]+=J*ee,r[d+1]+=J*te,r[d+2]+=J*ne;const ae=-2*ge*K*Y*O*O*$,oe=-2*he*K*pe*R*R*N,ve=s*(Q*E*j*l+ae*A+oe*(v-.23*C)),xe=s*(Q*E*B*b+ae*(k+.41*C)+oe*M),ye=s*(Q*E*C*I+ae*(m+.41*B)+oe*(w-.23*j)),re=(o[d]*ee+o[d+1]*te+o[d+2]*ne)/Math.max(.34,1+ve*ee+xe*te+ye*ne);let se=o[d]-ve*re,ie=o[d+1]-xe*re,ce=o[d+2]-ye*re;const le=Math.sqrt(se*se+ie*ie+ce*ce)||1;if(o[d]=se/le,o[d+1]=ie/le,o[d+2]=ce/le,a){const Le=K*y*(.56+.83*fe(1-Math.abs(B)*12.6));a.array[d/3]=Math.max(a.array[d/3],Math.min(1,Le+.61*K*n.stress))}}me&&ue(t)}const Oe=`
  if(contactMark>.025){
    vec2 plane=vec2(panelPosition.z+panelPosition.x*.83,panelPosition.y+.041*panelPosition.x);
    vec2 wearUV=plane*vec2(.124,2.1);
    float ragged=texture2D(finishPattern,plane*.57).a;
    float grit=texture2D(finishPattern,wearUV+ragged*.024).a;
    float groove=texture2D(finishPattern,wearUV*vec2(.65,.39)).a;
    float strands=plane.y*233.+3.28*ragged+7.13*sin(plane.x*3.1+plane.y*5.2);
    float h=floor(strands),key=fract(sin(147.1*h)*1758.37);
    float stroke=(1.-smoothstep(.0,.16+.27*key,abs(fract(strands)-.5)))*key;
    float chip=contactMark*(.027+ragged*.74+grit*.43+groove*.47+stroke*.71);
    float opening=smoothstep(.86,1.39,chip);
    float silver=smoothstep(.51,.89,grit*.64+groove*.36+stroke*.39);
    vec3 primer=(reflectedLight.indirectDiffuse*.43+vec3(.039,.039,.037))*(.36+.65*grit);
    vec3 rawMetal=primer*2.15+vec3(.058,.060,.064)+reflectedLight.indirectSpecular*3.5;
    outgoingLight=mix(outgoingLight*(1.-.27*contactMark),mix(primer,rawMetal,silver),opening);
  }
`;function Re(t){const n=t.onBeforeCompile,s=t.customProgramCacheKey();t.customProgramCacheKey=()=>s+"-scratches",t.onBeforeCompile=(r,o)=>{n.call(t,r,o),r.vertexShader=`attribute float scuff; varying float contactMark;
`+r.vertexShader.replace("#include <begin_vertex>",`contactMark=scuff;
#include <begin_vertex>`),r.fragmentShader=`varying float contactMark;
`+r.fragmentShader.replace("#include <opaque_fragment>",Oe+`
#include <opaque_fragment>`)}}function Je(t){const n={value:new ke(1,1,1,1)},s=[t.head,t.spot,t.beam,t.amber,t.clear,t.position,t.fog].filter(Boolean);for(const r of[...s,t.indicator,t.brake,t.tail,t.reverse,t.reflex]){const o=r.onBeforeCompile,i=r.customProgramCacheKey(),a=s.includes(r)?"xy":"zw";r.customProgramCacheKey=()=>i+"-fractured-"+a,r.onBeforeCompile=(e,c)=>{o.call(r,e,c),e.uniforms.liveLamp=n,e.vertexShader=`varying vec3 glassPoint;
`+e.vertexShader.replace("#include <begin_vertex>",`glassPoint=position;
#include <begin_vertex>`),e.fragmentShader=`varying vec3 glassPoint;uniform vec4 liveLamp;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
          vec2 pair=liveLamp.${a};
          if((glassPoint.x<0.?pair.x:pair.y)<.5){
            vec2 st=(glassPoint.xy+glassPoint.zz*.24)*vec2(78.,52.);
            vec2 facet=floor(st+sin(st.yx*2.))*vec2(.87,1.71);
            float splinter=fract(sin(dot(facet,vec2(71.4,57.6)))*741.9);
            float edge=smoothstep(.74,1.,splinter);
            outgoingLight=mix(vec3(.006,.006,.005),.16*diffuseColor.rgb+vec3(.044)+.4*reflectedLight.indirectSpecular,edge);
          }
          #include <opaque_fragment>
        `)}}return(r=0)=>n.value.set(r&1?0:1,r&2?0:1,r&4?0:1,r&8?0:1)}function it(t,n){const s=Je(n),r=$e(n.windows);for(const e of t)e.material===n.windows&&We(e,n.estate,n.family==="eleven"?.127:n.family==="sport"?.369:.228);const o=new Set([n.deck,n.ends,...n.estate?[n.hatch]:[],n.ivory,n.arch,...n.side,n.bumper,n.chrome]);for(const e of o)Re(e);for(const e of t)o.has(e.material)&&e.geometry.setAttribute("scuff",new de(new Float32Array(e.geometry.attributes.position.count),1));let i=0;const a=et(t);return e=>{(e?.lamps||0)!==i&&(i=e?.lamps||0,s(i)),a(e),r(e)}}function et(t,n=1){let s,r=W;return o=>{const i=o?.strikes||W;if(i===r||!i.length&&!r.length)return;s||(s=t.map(Ae));const a=r.length<=i.length&&r.every((e,c)=>e===i[c]);if(!a)for(const e of s)Ne(e);for(let e=a?r.length:0;e<i.length;e++)for(const c of s)Ce(c,i[e],n);r=i}}function ct(t){let n=W,s;return r=>{const o=r?.strikes||W;if(!(o===n||!o.length&&!n.length)){s||(s=t.children.filter(a=>a.geometry?(a.geometry.computeBoundingBox(),a.geometry.boundingBox.min.z<-1.32):!1).map(a=>{const e=a.geometry.attributes.position,c=e.array.slice();for(let f=0;f<e.count;f++){const u=Math.max(0,(-e.getZ(f)-1.02)/1.61);e.setXYZ(f,e.getX(f)-.34,.901-.131*u,-.833-1.153*u)}const p=Ae(a);return e.array.set(c),{original:c,data:p}}));for(const{original:i,data:a}of s){a.p.set(a.rest),a.n.set(a.directions);for(const e of o)e.z<-.12&&Ce(a,e);for(let e=0;e<a.p.length;e+=3)a.p[e]=i[e]+(a.p[e]-a.rest[e]),a.p[e+1]=i[e+1]+(a.p[e+1]-a.rest[e+1]),a.p[e+2]=i[e+2]+1.39*(a.p[e+2]-a.rest[e+2]);ue(a)}n=o}}}function lt(t,n,s={},r=0){return s.polar=(n<0?Ye-.21:.21)-t,s.free=0,s}const Se=t=>t<0||t===5?1.96:t>2?1:-1,H=t=>t<0||t%2===0?1:-1;function ft(t,n={}){const s=t.gear||1,r=t.oldGear||s,o=1-Xe((t.shiftWait||0)/.45),i=Se(r),a=Se(s);return n.horizontal=Me(i,a,D((o-.43)/.125)),n.longitudinal=i===a?Me(H(r),H(s),D((o-.314)/.34)):H(r)*(1-D((o-.301)/.139))+H(s)*D((o-.546)/.135),n.change=D(o/.323)*D((1-o)/.334),n.brake=D(t.brakeReach??(t.handbrake?1:0)),n}const dt=t=>-.059+.291*t;export{ze as a,X as b,T as c,Fe as d,it as e,ft as f,Ie as g,dt as h,ct as i,Te as j,lt as k,_ as l,Qe as m,He as n,at as o,et as p,ot as q,rt as r,nt as s,Pe as t,V as u,st as w};
