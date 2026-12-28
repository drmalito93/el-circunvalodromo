import {material,seq,mix,pi} from './extSurface.js'
import {headlamp} from './bonnet.js'
import {lensInset} from './stampings.js'

// The fluted plate redirects a ray into a silvered paraboloid. Keep the
// optical axis near the direction of travel even where the sheet metal
// wraps around the nose. A moving highlight should cross the bowl rather
// than sliding across a flat photograph of the lens.
const opticalCode=/* glsl */ `
  varying vec2 cutUV;
  varying vec3 forwardEye,upEye;
  uniform samplerCube lampProbe;
  uniform float lampLocal,lampWet;
  vec3 surroundings(vec3 ray,float blur){
    vec3 dir=inverseTransformDirection(normalize(ray),viewMatrix);
    if(lampLocal>.5)return textureCube(lampProbe,dir,1.+blur*10.).rgb;
    #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
      return textureCubeUV(envMap,envMapRotation*dir,blur).rgb*envMapIntensity;
    #else
      return vec3(.34+.23*dir.y);
    #endif
  }
  float thin(float d,float w,float pixel){
    return 1.-smoothstep(w*.72,w+pixel,abs(d));
  }
  // Sink marks, optical zones and fine ribs on the inside of the casting.
  vec3 prisms(vec2 p,float pixel){
    float a=abs(p.x),sy=p.y;
    float high=smoothstep(.31,.345,sy-.71*max(0.,a-.37));
    float low=1.-smoothstep(-.303,-.275,sy+.34*max(0.,a-.28));
    float shoulder=smoothstep(.39,.46,a);
    float field=smoothstep(.14,.16,a);
    float wide=high+low;
    float density=mix(mix(17.,8.,field),mix(22.,11.,shoulder),wide);
    float roll=fract(density*(p.x+.035*p.y*p.x)+.29);
    float rim=thin(roll-.5,.067,pixel*density);
    float weight=1.-smoothstep(.19,.89,pixel*density);
    float rake=mix(.123,.038,field)+wide*mix(.093,.116,shoulder);
    float ridge=thin(sy-.33-.71*max(0.,a-.37),.012,pixel)
      +thin(sy+.29+.34*max(0.,a-.28),.012,pixel);
    float glare=rim*weight*(.22+.47*wide+.55*(1.-field))+ridge*.45;
    return vec3((fract(roll+.5)-.5)*rake*weight*2.7,.048*(low-high)+.08*ridge,glare);
  }
  vec3 sealedBeam(vec3 v,vec3 glass,vec3 source,vec3 indirect){
    vec3 up=normalize(upEye),forward=normalize(forwardEye);
    mat3 basis=mat3(cross(up,forward),up,forward);
    vec3 see=v*basis;
    vec2 p=cutUV*2.-1.;
    float pix=clamp(max(fwidth(p.x),fwidth(p.y)*.65),.002,.6);
    vec3 groove=prisms(p,pix);
    // Two air/glass interfaces. The first is a smooth, very shallow
    // convex cover. The second has different pitches in the three zones.
    vec3 bend=glass*basis;
    vec3 through=refract(-see,bend,.658);
    vec3 back=normalize(bend+vec3(groove.xy,0.));
    vec3 D=refract(through,back,1.52);
    if(D.z>-.035)D=normalize(vec3(-see.xy+groove.xy,-max(.08,see.z)));
    vec3 P=vec3(p*vec2(.119,.067),0.);
    const float f4=.217, depth=.089;
    float a=dot(D.xy,D.xy);
    float b=2.*dot(P.xy,D.xy)-f4*D.z;
    float c=dot(P.xy,P.xy)-f4*depth;
    float t=clamp(-2.*c/max(.0001,b+sqrt(max(0.,b*b-4.*a*c))),0.,.179);
    vec3 section=P+D*t;
    vec3 N=normalize(vec3(-section.xy,.5*f4));
    vec3 bounce=reflect(D,N);
    vec3 reflected=surroundings(basis*bounce,.137+.05*pix);
    vec3 glint=surroundings(reflect(-v,glass),.071);
    // At oblique angles the folded top and bottom lips mask the bowl.
    vec2 edge=abs(section.xy)/vec2(.118,.067);
    float mouth=1.-smoothstep(.974,1.09,max(edge.x,edge.y));
    float rib=groove.z;
    float cutoff=clamp(.65+.45*bounce.z,.32,1.);
    float silver=.76*cutoff*(.92+.19*rib);
    vec3 nickel=vec3(.967,.982,.962);
    vec3 backing=vec3(.008,.009,.009)+indirect*.12;
    vec3 bowl=(reflected*silver+backing)*nickel;
    float shade=clamp(.49+.43*abs(p.x)+.13*abs(p.y),.46,.93);
    vec3 side=mix(vec3(.104,.111,.114),reflected*.34,shade)+glint*.11;
    bowl=mix(side,bowl,mouth);
    // Partially silvered tip of the bulb, displaced correctly behind the lens.
    vec2 bulb=P.xy+D.xy*.034/max(.11,-D.z);
    float radius=length(bulb);
    float cap=1.-smoothstep(.008,.0105+.023*pix,radius);
    float rim=thin(radius-.011,.0007,.041*pix);
    bowl=mix(bowl,vec3(.113,.115,.108)+.31*glint,cap)+.23*rim;
    float incidence=clamp(dot(v,glass),0.,1.);
    float fresnel=.069+.72*pow(1.-incidence,4.2);
    float veil=.012+.021*rib+.007*lampWet;
    float metal=clamp(max(abs(p.x),abs(p.y)),0.,1.);
    float lip=thin(metal-.954,.012,.2*pix);
    float join=1.-.56*smoothstep(.905,.997,metal);
    vec3 cold=mix(bowl*.81*join+veil,glint,fresnel)+(.052*lip+.055*rib)*(.25+.75*mouth);
    // Keep an embossed size mark and alignment dimples just above the sill.
    float stamp=thin(length((p-vec2(-.04,-.59))*vec2(1.82,1.))-.097,.011,pix)
      +thin(length((p-vec2(.24,-.677))*vec2(1.82,1.))-.079,.011,pix);
    cold+=stamp*(.103-.103*smoothstep(.01,.055,pix));
    float hotspot=exp(-dot(bulb,bulb)*1570.);
    float aligned=exp(-dot(see.xy*vec2(1.64,3.54),see.xy*vec2(1.64,3.54)));
    float beam=(.109+.91*aligned)*(.34+.64*mouth)*(.62+.77*rib+.87*hotspot)*join;
    return cold+source*beam;
  }
`
export function pressedLens(){
  const m=material('Fluted headlights',0xbec5c8,.128,.26,{emissive:0xffddaa,emissiveIntensity:0})
  const inputs=m.userData.optics={
    lampProbe:{value:null},lampLocal:{value:0},lampWet:{value:0}
  }
  m.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,inputs)
    shader.vertexShader='varying vec2 cutUV;varying vec3 forwardEye,upEye;\n'+shader.vertexShader
      .replace('#include <begin_vertex>',`
        cutUV=uv;
        forwardEye=mat3(modelViewMatrix)*vec3(.023*sign(position.x),-.017,-1.);
        upEye=mat3(modelViewMatrix)*vec3(0.,1.,-.017);
        #include <begin_vertex>
      `)
    shader.fragmentShader=shader.fragmentShader
      .replace('void main() {',opticalCode+'\nvoid main() {')
      .replace('#include <opaque_fragment>',`
        outgoingLight=sealedBeam(normalize(vViewPosition),normal,totalEmissiveRadiance,
          reflectedLight.indirectDiffuse)+reflectedLight.directSpecular*.76;
        #include <opaque_fragment>
      `)
  }
  return m
}

// The outer shoulder of the optical plate is more rounded than the
// inboard end. A rubber seat, rolled metal retainer and ridged perimeter
// surround the glass. The contour and each inset share the same vertices.
export function fitHeadlight(b,m,s){
  function side(v,inner){
    const high=v>.5
    const rx=inner?.096:high?.189:.119
    const ry=inner?.19:high?.4:.223
    const a=1-Math.min(1,Math.min(v,1-v)/ry)
    return mix(rx*(1-Math.sqrt(Math.max(0,1-a*a))),lensInset(v,inner),.69)
  }
  const along=seq(24),rows=seq(32,-pi*.5,pi*.5).map(a=>.5+.5*Math.sin(a))
  const plate=(u,v)=>[mix(side(v,s<0),1-side(v,s>0),u),v]
  const at=(u,v,flange=0,depth=0)=>{
    const [x,y]=plate(u,v)
    const lx=headlamp.offset+.006*(y-.5)+s*(.5-x)*(.247-.011*y+flange*2)
    const ly=headlamp.height+(y-.5)*(.137+flange*2)+.004*(lx-headlamp.offset)
    const crown=(.0089*(1-4*(x-.5)**2)+.0031*(1-4*(y-.5)**2))
    // The headlamp bowl is aimed ahead, even at the swept-back outer end.
    return [s*lx,ly,headlamp.depth+.012-crown-depth-.082*(lx-headlamp.offset)+.069*(ly-headlamp.height)]
  }
  b.grid(m.head,along,rows,(u,v)=>at(u,v),plate)
  const rim=[...along.map(t=>[t,0]),...rows.slice(1).map(t=>[1,t]),
    ...along.slice(0,-1).reverse().map(t=>[t,1]),...rows.slice(0,-1).reverse().map(t=>[0,t])]
  function edge(mat,profile){
    b.grid(mat,rim,profile,([u,v],[f,d])=>at(u,v,f,d))
  }
  edge(m.trim,[[.0001,-.005],[.0002,.0007],[.0014,.002],[.003,.0004],[.003,-.002]])
  edge(m.steel,[[.003,-.002],[.004,-.001],[.006,-.0021],[.0067,-.009]])
  edge(m.rubber,[[.006,-.007],[.008,-.0035],[.011,-.002],[.015,-.004],[.019,-.009],[.025,-.025]])
}
