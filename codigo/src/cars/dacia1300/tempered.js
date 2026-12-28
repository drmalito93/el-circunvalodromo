import * as T from 'three'

// All panes use the same material. Tag each triangle in its original
// frame so a deformed window cannot turn into a different one mid-crash.
export function markPanes(mesh,estate=false,post=.228){
  const g=mesh.geometry,{position,normal}=g.attributes
  const tag=new Float32Array(position.count)
  for(let i=0;i<position.count;i+=3){
    const z=position.getZ(i)
    // 0 is the laminated front screen. 1..4 correspond to the four door
    // windows in wheel order. The back light is 5.
    const side=Math.abs(normal.getX(i))>.66
    // The sloping C-pillar is the dividing line between rear door and
    // cargo glass. A constant Z cut would split the upper triangles.
    const cargo=estate&&z>1.111-.53*(position.getY(i)-.94)
    const left=position.getX(i)<0
    const code=!side?(z>0?5:0):cargo?(left?6:7):(left?1:3)+(z>post?1:0)
    tag.fill(code,i,i+3)
  }
  g.setAttribute('paneSlot',new T.BufferAttribute(tag,1))
}

const glassGLSL=/* glsl */ `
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
`

export function windowStress(glass){
  const quarters={value:new T.Vector2()}
  const doors={value:new T.Vector4(0,0,0,0)},tail={value:new T.Vector2()}
  const compile=glass.onBeforeCompile,key=glass.customProgramCacheKey()
  glass.customProgramCacheKey=()=>key+'-tempered'
  glass.onBeforeCompile=(shader,renderer)=>{
    compile.call(glass,shader,renderer)
    shader.uniforms.doorStrain=doors
    shader.uniforms.tailStrain=tail
    shader.uniforms.quarterStrain=quarters
    shader.vertexShader='attribute float paneSlot; varying float paneIndex;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','paneIndex=paneSlot;\n#include <begin_vertex>')
    shader.fragmentShader=glassGLSL+shader.fragmentShader
      .replace('#include <opaque_fragment>','tempered(outgoingLight,diffuseColor.a,paneUV);\n#include <opaque_fragment>')
  }
  return c=>{
    const f=c?.corners
    doors.value.set(f?.[0].pane||0,f?.[1].pane||0,f?.[2].pane||0,f?.[3].pane||0)
    tail.value.set(c?.rearScreen||0,c?.rearCrack||0)
    quarters.value.set(c?.leftQuarter||0,c?.rightQuarter||0)
  }
}
