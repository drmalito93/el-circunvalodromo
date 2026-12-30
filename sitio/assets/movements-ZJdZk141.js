import{e as ge,w as xe,aK as ye,cH as Pe,cx as he,cz as k,cr as qe}from"./index-ew1OKNp3.js";function Ce(t,a=!1,s=.228){const o=t.geometry,{position:r,normal:i}=o.attributes,n=new Float32Array(r.count);for(let e=0;e<r.count;e+=3){const c=r.getZ(e),d=Math.abs(i.getX(e))>.66,f=a&&c>1.111-.53*(r.getY(e)-.94),p=r.getX(e)<0,u=d?f?p?6:7:(p?1:3)+(c>s?1:0):c>0?5:0;n.fill(u,e,e+3)}o.setAttribute("paneSlot",new ye(n,1))}const Be=`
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
`;function Le(t){const a={value:new ge},s={value:new xe(0,0,0,0)},o={value:new ge},r=t.onBeforeCompile,i=t.customProgramCacheKey();return t.customProgramCacheKey=()=>i+"-tempered",t.onBeforeCompile=(n,e)=>{r.call(t,n,e),n.uniforms.doorStrain=s,n.uniforms.tailStrain=o,n.uniforms.quarterStrain=a,n.vertexShader=`attribute float paneSlot; varying float paneIndex;
`+n.vertexShader.replace("#include <begin_vertex>",`paneIndex=paneSlot;
#include <begin_vertex>`),n.fragmentShader=Be+n.fragmentShader.replace("#include <opaque_fragment>",`tempered(outgoingLight,diffuseColor.a,paneUV);
#include <opaque_fragment>`)},n=>{const e=n?.corners;s.value.set(e?.[0].pane||0,e?.[1].pane||0,e?.[2].pane||0,e?.[3].pane||0),o.value.set(n?.rearScreen||0,n?.rearCrack||0),a.value.set(n?.leftQuarter||0,n?.rightQuarter||0)}}const L=Object.freeze([]),O=t=>Math.max(0,Math.min(t,1)),me=96;function be(t){const a=t.geometry,{position:s,normal:o}=a.attributes,r=s.array,i=o.array,n=[];for(let e=0;e<r.length;e+=3*me){let c=1/0,d=1/0,f=1/0,p=-1/0,u=-1/0,y=-1/0;const g=Math.min(e+3*me,r.length);for(let h=e;h<g;h+=3)c=Math.min(c,r[h]),d=Math.min(d,r[h+1]),f=Math.min(f,r[h+2]),p=Math.max(p,r[h]),u=Math.max(u,r[h+1]),y=Math.max(y,r[h+2]);n.push({x:c,y:d,z:f,r:p,t:u,h:y,i:e,end:g})}return{position:s,normal:o,scuff:a.attributes.scuff,p:r,n:i,blocks:n,rest:r.slice(),directions:i.slice(),dirty:!1}}function _e(t){if(!t.dirty)return;const{p:a,n:s,rest:o,directions:r,scuff:i}=t;a.set(o),s.set(r),i?.array.fill(0),R(t),t.dirty=!1}function R(t){t.dirty=!0,t.position.needsUpdate=t.normal.needsUpdate=!0,t.scuff&&(t.scuff.needsUpdate=!0)}function ke(t,a,s=1){const{p:o,n:r,rest:i,scuff:n}=t,{x:e,y:c,z:d,nx:f,ny:p,nz:u,depth:y,width:g,scar:h}=a,Se=O(Math.abs(a.along)*.046)*Math.abs(f),z=g*(1.025+.32*Math.abs(f)),I=g*(.83+.28*Math.abs(p)),P=g*(1.05+.47*Math.abs(u))+Se*.478,T=1/(z*z),E=1/(I*I),J=1/(P*P),S=Math.sin(a.id*3.721+d*2.83+2*e),N=Math.sign(e||S)||1,ee=N*(.68-.45*Math.abs(f)+.21*S),te=-.465+.29*S,ne=.954-.79*Math.abs(u),ae=-.51*N,re=.996,oe=.38+.21*S,se=1/(.035+.053*g),ie=1/(.02+.024*g),ce=y*(.038+.043*a.stress),le=-y*(.029+.034*a.stress),Me=.122*g*(.72+.53*S),we=.136*g*(1+.44*S);let fe=!1;for(const v of t.blocks)if(!(e+z<v.x||e-z>v.r||d+P<v.z||d-P>v.h||c+I<v.y||c-I>v.t))for(let l=v.i;l<v.end;l+=3){const b=i[l]-e,x=i[l+1]-c,m=i[l+2]-d,q=b*b*T+x*x*E+m*m*J;if(q>=1)continue;fe=!0;const M=1-q,w=M*M*M*(1+3*q),_=-24*q*M*M,A=(b*ee+x*te+m*ne+Me+.41*x*m)*se,j=(b*ae+x*re+m*oe-we-.23*b*m)*ie,K=1/(1+A*A),U=1/(1+j*j),C=y+ce*K+le*U,V=C*w*s,ze=.255*Math.abs(u)*O((i[l+1]-.59)*6.8),Z=f,D=p+ze,X=u;o[l]+=V*Z,o[l+1]+=V*D,o[l+2]+=V*X;const G=-2*ce*w*se*K*K*A,Y=-2*le*w*ie*U*U*j,de=s*(C*_*b*T+G*ee+Y*(ae-.23*m)),pe=s*(C*_*x*E+G*(te+.41*m)+Y*re),ue=s*(C*_*m*J+G*(ne+.41*x)+Y*(oe-.23*b)),F=(r[l]*Z+r[l+1]*D+r[l+2]*X)/Math.max(.34,1+de*Z+pe*D+ue*X);let H=r[l]-de*F,Q=r[l+1]-pe*F,W=r[l+2]-ue*F;const $=Math.sqrt(H*H+Q*Q+W*W)||1;if(r[l]=H/$,r[l+1]=Q/$,r[l+2]=W/$,n){const Ie=w*h*(.56+.83*O(1-Math.abs(x)*12.6));n.array[l/3]=Math.max(n.array[l/3],Math.min(1,Ie+.61*w*a.stress))}}fe&&R(t)}const Ae=`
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
`;function je(t){const a=t.onBeforeCompile,s=t.customProgramCacheKey();t.customProgramCacheKey=()=>s+"-scratches",t.onBeforeCompile=(o,r)=>{a.call(t,o,r),o.vertexShader=`attribute float scuff; varying float contactMark;
`+o.vertexShader.replace("#include <begin_vertex>",`contactMark=scuff;
#include <begin_vertex>`),o.fragmentShader=`varying float contactMark;
`+o.fragmentShader.replace("#include <opaque_fragment>",Ae+`
#include <opaque_fragment>`)}}function Ke(t){const a={value:new xe(1,1,1,1)},s=[t.head,t.spot,t.beam,t.amber,t.clear,t.position,t.fog].filter(Boolean);for(const o of[...s,t.indicator,t.brake,t.tail,t.reverse,t.reflex]){const r=o.onBeforeCompile,i=o.customProgramCacheKey(),n=s.includes(o)?"xy":"zw";o.customProgramCacheKey=()=>i+"-fractured-"+n,o.onBeforeCompile=(e,c)=>{r.call(o,e,c),e.uniforms.liveLamp=a,e.vertexShader=`varying vec3 glassPoint;
`+e.vertexShader.replace("#include <begin_vertex>",`glassPoint=position;
#include <begin_vertex>`),e.fragmentShader=`varying vec3 glassPoint;uniform vec4 liveLamp;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
          vec2 pair=liveLamp.${n};
          if((glassPoint.x<0.?pair.x:pair.y)<.5){
            vec2 st=(glassPoint.xy+glassPoint.zz*.24)*vec2(78.,52.);
            vec2 facet=floor(st+sin(st.yx*2.))*vec2(.87,1.71);
            float splinter=fract(sin(dot(facet,vec2(71.4,57.6)))*741.9);
            float edge=smoothstep(.74,1.,splinter);
            outgoingLight=mix(vec3(.006,.006,.005),.16*diffuseColor.rgb+vec3(.044)+.4*reflectedLight.indirectSpecular,edge);
          }
          #include <opaque_fragment>
        `)}}return(o=0)=>a.value.set(o&1?0:1,o&2?0:1,o&4?0:1,o&8?0:1)}function Ze(t,a){const s=Ke(a),o=Le(a.windows);for(const e of t)e.material===a.windows&&Ce(e,a.estate,a.family==="eleven"?.127:a.family==="sport"?.369:.228);const r=new Set([a.deck,a.ends,...a.estate?[a.hatch]:[],a.ivory,a.arch,...a.side,a.bumper,a.chrome]);for(const e of r)je(e);for(const e of t)r.has(e.material)&&e.geometry.setAttribute("scuff",new ye(new Float32Array(e.geometry.attributes.position.count),1));let i=0;const n=Ue(t);return e=>{(e?.lamps||0)!==i&&(i=e?.lamps||0,s(i)),n(e),o(e)}}function Ue(t,a=1){let s,o=L;return r=>{const i=r?.strikes||L;if(i===o||!i.length&&!o.length)return;s||(s=t.map(be));const n=o.length<=i.length&&o.every((e,c)=>e===i[c]);if(!n)for(const e of s)_e(e);for(let e=n?o.length:0;e<i.length;e++)for(const c of s)ke(c,i[e],a);o=i}}function De(t){let a=L,s;return o=>{const r=o?.strikes||L;if(!(r===a||!r.length&&!a.length)){s||(s=t.children.filter(n=>n.geometry?(n.geometry.computeBoundingBox(),n.geometry.boundingBox.min.z<-1.32):!1).map(n=>{const e=n.geometry.attributes.position,c=e.array.slice();for(let f=0;f<e.count;f++){const p=Math.max(0,(-e.getZ(f)-1.02)/1.61);e.setXYZ(f,e.getX(f)-.34,.901-.131*p,-.833-1.153*p)}const d=be(n);return e.array.set(c),{original:c,data:d}}));for(const{original:i,data:n}of s){n.p.set(n.rest),n.n.set(n.directions);for(const e of r)e.z<-.12&&ke(n,e);for(let e=0;e<n.p.length;e+=3)n.p[e]=i[e]+(n.p[e]-n.rest[e]),n.p[e+1]=i[e+1]+(n.p[e+1]-n.rest[e+1]),n.p[e+2]=i[e+2]+1.39*(n.p[e+2]-n.rest[e+2]);R(n)}a=r}}}function Xe(t,a,s={},o=0){return s.polar=(a<0?qe-.21:.21)-t,s.free=0,s}const ve=t=>t<0||t===5?1.96:t>2?1:-1,B=t=>t<0||t%2===0?1:-1;function Ge(t,a={}){const s=t.gear||1,o=t.oldGear||s,r=1-Pe((t.shiftWait||0)/.45),i=ve(o),n=ve(s);return a.horizontal=he(i,n,k((r-.43)/.125)),a.longitudinal=i===n?he(B(o),B(s),k((r-.314)/.34)):B(o)*(1-k((r-.301)/.139))+B(s)*k((r-.546)/.135),a.change=k(r/.323)*k((1-r)/.334),a.brake=k(t.brakeReach??(t.handbrake?1:0)),a}const Ye=t=>-.059+.291*t;export{De as b,Ze as c,Ge as g,Ye as h,Ue as p,Xe as s};
