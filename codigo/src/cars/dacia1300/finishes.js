import * as T from 'three'
import {screenEdge,pivots,pivotY,bladeStart,bladeEnd,lead,glassHeight} from './linkage.js'
import {noise,random} from '../../noise.js'

// Red and green hold the micro-normal of the beads, blue is their coverage.
// Alpha is a separate, tiling multiscale deposit mask for grit and road film.
let commonPattern
function enamelDetail(){
  if(commonPattern)return commonPattern
  const n=512,pixels=new Uint8Array(n*n*4),r=random(1777)
  const index=(x,y)=>4*((x&(n-1))+n*(y&(n-1)))
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    let dirt=0
    for(let i=8;i<=256;i*=2){
      dirt+=noise(x*i/n,y*i/n,i-1)*(.18-i*.0005)
    }
    const a=index(x,y)
    pixels[a]=pixels[a+1]=128
    pixels[a+3]=Math.min(255,(dirt+.14*r())*255)
  }
  for(let i=0;i<5300;i++){
    const u=r()*n,v=r()*n
    const radius=.56+2.99*r()**5
    const h=radius*(1+r()**4*1.6)
    for(let y=Math.floor(v-h);y<=v+h;y++)for(let x=Math.floor(u-radius);x<=u+radius;x++){
      const dx=(x-u)/radius,dy=(y-v)/h
      const rr=dx*dx+dy*dy
      if(rr>=1)continue
      const a=index(x,y)
      pixels[a]=128+121*dx
      pixels[a+1]=128+104*dy
      pixels[a+2]=Math.min(255,450*(1-rr))
    }
  }
  const map=new T.DataTexture(pixels,n,n)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.generateMipmaps=true
  map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter
  map.needsUpdate=true
  commonPattern=map
  return map
}

const varyings=`
  varying vec3 panelPosition;
  varying vec3 panelNormal;
`
const uniforms=`
  uniform samplerCube forestProbe;
  uniform sampler2D finishPattern;
  uniform float localLight,wetFilm,soil,roofShade;
  uniform vec4 archSoil,archWater;
  uniform vec4 rubberPass;
  #ifdef CLEAR_PANE
    uniform float rearView;
    // Time since either blade last passed this point. Use the same
    // developed pane coordinates and linkage offset as the front blades.
    float passage(vec2 pt,float pivot){
      vec2 d=pt-vec2(pivot,${pivotY});
      float r=sqrt(max(.0,dot(d,d)-${lead*lead}));
      if(r<=${bladeStart}||r>=${bladeEnd})return 40.;
      float theta=atan(d.y,d.x)-atan(${lead},r);
      if(theta<.051||theta>1.769)return 40.;
      float t=acos(clamp(1.-(theta-.051)/.859,-1.,1.))*.15915494;
      float phase=fract(rubberPass.x);
      float elapsed=rubberPass.y,period=rubberPass.z;
      // The motor parks at whole turns. The pause between cycles counts
      // toward the return of water on the unwiped part of the glass.
      if(phase<t)return elapsed+t*period;
      return (phase-(phase>=1.-t?1.-t:t))*period;
    }
  #endif
`

const surface=/* glsl */ `
  #ifdef CLEAR_PANE
  if(rearView>.5){
    // Inside the car the backlight is mostly transmissive. A bead bends
    // the transmitted ray into the sky below its centre, into the road
    // at its crown. Keep the pattern glued to the moving hatch itself.
    vec3 n=abs(panelNormal);
    vec2 knot=n.x>n.z?panelPosition.zy:panelPosition.xy;
    knot.y*=length(n.yz)/max(.61,n.z);
    vec4 drops=texture2D(finishPattern,knot*1.65);
    vec4 runs=texture2D(finishPattern,knot*vec2(.83,.64));
    float rain=wetFilm*(.67+.33*min(1.,rubberPass.w));
    float bead=rain*min(1.,drops.b+runs.b*.62);
    vec2 bend=(drops.xy-.502)*drops.b+(runs.xy-.502)*runs.b*.68;
    vec3 outside=normalize(-normalize(vViewPosition)+vec3(bend*vec2(1.7,-2.5),0.))*mat3(viewMatrix);
    vec3 transmitted=localLight>.01?textureCube(forestProbe,outside,.31).rgb:
      mix(vec3(.02),vec3(.39,.46,.51),smoothstep(-.18,.32,outside.y));
    float glint=smoothstep(.04,.31,-bend.y);
    float dirt=soil*smoothstep(.47,.74,drops.a*.3+runs.a*.7);
    vec2 rimUV=min(paneUV,1.-paneUV);
    float seal=1.-smoothstep(.0,.052,min(rimUV.x*2.7,rimUV.y));
    vec3 base=vec3(.014,.019,.023)+vec3(.058,.041,.027)*dirt;
    vec3 lens=transmitted*.83+vec3(.25,.28,.31)*glint;
    outgoingLight=mix(base,lens,bead)*(1.-.7*seal);
    diffuseColor.a=min(.95,.165+.19*dirt+.17*seal+.76*bead);
  }else
  #endif
  if(localLight>.01){
    vec3 loc=panelPosition;
    vec3 blend=abs(normalize(panelNormal));
    vec2 knot=blend.y>max(blend.x,blend.z)?loc.xz:blend.z>blend.x?loc.xy:loc.zy;
    vec4 print=texture2D(finishPattern,knot*1.65);
    vec4 coarseDirt=texture2D(finishPattern,knot*.47);
    vec3 viewDir=normalize(vViewPosition);
    float incidence=clamp(dot(viewDir,normal),0.,1.);
    float fresnel=pow(1.-incidence,3.54);
    vec3 ray=reflect(-viewDir,normal)*mat3(viewMatrix);
    float moisture=wetFilm;
    #ifdef CLEAR_PANE
      float front=step(loc.z,-.24)*smoothstep(.42,.74,blend.z);
      float swept=0.;
      if(front>.5){
        vec2 plane=vec2(.34+(.5-paneUV.x)*${2*.775*screenEdge},
          (.051+paneUV.y*.885)*${glassHeight/.962});
        float last=min(passage(plane,${pivots[0]}),passage(plane,${pivots[1]}));
        swept=exp(-last*(.11+rubberPass.w*.88));
        moisture*=1.-swept*.939;
      }
    #endif
    vec2 ripple=moisture*((print.xy-.502)*print.b*.83+(coarseDirt.xy-.502)*coarseDirt.b*.19);
    ray.xy+=ripple;
    vec3 sky=textureCube(forestProbe,ray,PROBE_BLUR).rgb;
    float micro=texture2D(finishPattern,knot*3.48).a;
    float grime=coarseDirt.a*.47+print.a*.31+micro*.22;
    float dust=soil*clamp(4.5*(grime-.41),0.,1.);
    float water=moisture*(print.b*.78+coarseDirt.b*.32);
    float highlight=water*smoothstep(-.02,.34,ripple.y);
    #ifdef CLEAR_PANE
      vec2 uv=panelPosition.xy*vec2(8.7,1.08);
      float streak=texture2D(finishPattern,uv).a-.5;
      float rearPane=smoothstep(.75,1.04,loc.z)*smoothstep(.41,.69,blend.z);
      float strength=mix(.26,.162,rearPane)+.49*sqrt(fresnel);
      float mist=moisture*(.044+.043*front)*smoothstep(.42,1.5,loc.y);
      vec3 reflection=(sky+mist)*vec3(.86,.95,1.04);
      #ifdef FLIP_SIDED
        outgoingLight=vec3(.016,.017,.019);
        diffuseColor.a=.26;
      #else
        vec3 tinted=vec3(.007,.011,.014);
        vec3 haze=vec3(.019,.017,.014)*dust;
        float scatter=.92+.29*grime+streak*.32*wetFilm;
        float glassGrain=texture2D(finishPattern,knot*4.74).a-.52;
        float film=(front+.09)*moisture*(.024+.048*glassGrain+.017*streak);
        float drizzle=smoothstep(.54,.77,streak+.48+glassGrain*.41);
        film+=.006*drizzle*moisture+.004*swept*wetFilm;
        float horizon=smoothstep(-.19,.67,ray.y);
        float weathering=.48+.31*grime+.28*glassGrain+.12*drizzle;
        reflection+=vec3(.143,.186,.234)*weathering*horizon*rearPane;
        outgoingLight=mix(tinted,reflection*scatter,strength)+haze+vec3(highlight*.27+film);
        float seal=(1.-smoothstep(.0,.062,min(min(paneUV.x,1.-paneUV.x),min(paneUV.y,1.-paneUV.y))));
        outgoingLight*=1.-.39*seal;
        diffuseColor.a=clamp(.48+.42*fresnel+.096*moisture+water*.21-.186*rearPane-.047*swept,.32,.97);
      #endif
    #else
      outgoingLight*=1.-.7*roofShade;
      float lower=1.-smoothstep(.19,.89,loc.y);
      float wheelDistance=length(vec2(abs(loc.z)-1.22,loc.y-.31));
      float splatter=(1.-smoothstep(.28,.65,wheelDistance))*smoothstep(.53,.73,abs(loc.x));
      vec2 streakUV=knot*vec2(.34,2.1);
      float tracks=texture2D(finishPattern,streakUV).a;
      float grit=smoothstep(.55,.74,micro*.61+tracks*.39);
      float film=(lower*(.44*grime+.31*tracks)+splatter*.28)*(1.+.45*grit);
      film+=grit*(.088+lower*.39+splatter*.31)+.03*dust;
      // In each side panel the stream of grit starts at its respective
      // contact patch, widens and rises behind that wheel. The lower
      // corners of the boot pick up the rear wheel wake.
      float rear=smoothstep(.57,1.13,loc.z);
      float right=smoothstep(-.28,.28,loc.x);
      vec2 source=mix(archSoil.xy,archSoil.zw,right);
      vec2 fresh=mix(archWater.xy,archWater.zw,right);
      float dirt=mix(source.x,source.y,rear);
      float spray=mix(fresh.x,fresh.y,rear);
      float trail=loc.z+1.22-2.44*rear;
      float side=smoothstep(.47,.807,abs(loc.x));
      float fans=side*smoothstep(-.37,.39,trail)*exp(-.56*max(0.,trail));
      float deck=smoothstep(1.38,2.1,loc.z);
      float high=.47+.22*dirt+.17*fans+.078*grime;
      float tailMist=deck*(.52+.39*abs(loc.x))*(1.-smoothstep(.27,.96,loc.y));
      float settled=1.-smoothstep(.187,high,loc.y);
      vec2 fire=vec2(.65*loc.z+.62*loc.x,loc.y-.57*trail);
      float fleck=texture2D(finishPattern,fire*vec2(1.43,5.1)).a;
      float clots=smoothstep(.57,.74,.56*fleck+.44*micro+.13*grime);
      float deposit=(fans+splatter*.82)*(.26+settled*.55+.6*clots)*settled;
      deposit+=tailMist*(.63+.57*clots);
      float cover=clamp(film*soil+deposit*min(1.16,dirt+.21*spray),0.,.94);
      vec3 mud=mix(vec3(.047,.031,.019),vec3(.13,.092,.059),tracks)*(1.-wetFilm*.52);
      float reflectivity=(.058+.25*fresnel+.076*water)*(1.-cover*.83);
      #ifdef METAL_TRIM
        // Chrome on the wraparound rear bumper picks up the ground, sky
        // and the shadow from the lip of the boot immediately above it.
        float bumper=smoothstep(1.97,2.1,loc.z)*(1.-smoothstep(.48,.57,loc.y));
        float shelf=smoothstep(.03,.96,blend.y)*bumper;
        float recess=1.-smoothstep(2.081,2.237,loc.z+.019*side);
        vec3 silver=sky*mix(vec3(.82,.84,.83),vec3(.51,.68,.94),smoothstep(.0,.54,ray.y));
        vec3 nickel=outgoingLight*.30+silver*(.66+.23*fresnel);
        vec3 tint=vec3(.58,.68,.82)*(.96+.15*grime);
        nickel*=mix(vec3(1.),tint,shelf)*(1.-.78*recess*shelf);
        nickel+=vec3(.004,.006,.009)*smoothstep(.2,.8,ray.y);
        outgoingLight=mix(outgoingLight*.61+sky*(.49+.21*fresnel),nickel,bumper);
      #else
        float age=.95-.11*wetFilm+.09*grime;
        float skyMask=.77+.34*smoothstep(.004,.39,dot(sky,vec3(.26,.64,.1)));
        #ifdef SOLID_ENAMEL
          // A neutral lacquer over a saturated non-metallic pigment. Keep
          // the local reflection sharp and let grazing angles carry the sky.
          reflectivity=(.027+.34*fresnel+.066*water)*(1.-cover*.83);
        #endif
        outgoingLight=outgoingLight*age*skyMask+sky*reflectivity;
      #endif
      mud*=.64+.57*clots+grime*.19;
      mud*=1.-.39*spray;
      outgoingLight=mix(outgoingLight,mud*(.38+grime)+sky*spray*.051,cover);
      outgoingLight+=vec3(highlight*(.12+.11*fresnel));
    #endif
  }
`

// The show car stays dry in the studio. The stage and title use the same
// paint and glass with a live local probe and a separate road-film amount.
export function finishKit(m){
  const u={
    forestProbe:{value:null},finishPattern:{value:enamelDetail()},
    archSoil:{value:new T.Vector4()},archWater:{value:new T.Vector4()},rubberPass:{value:new T.Vector4(0,30,1,1)},
    localLight:{value:0},wetFilm:{value:0},soil:{value:0},roofShade:{value:0},rearView:{value:0}
  }
  for(const mat of [m.deck,m.ends,...(m.estate?[m.hatch]:[]),m.ivory,m.arch,...m.side,m.bumper,m.chrome,m.windows]){
    const pane=mat===m.windows
    const trim=mat===m.chrome||mat===m.bumper
    const oldCompile=mat.onBeforeCompile
    const oldKey=mat.customProgramCacheKey()
    const classic=m.classic&&!pane&&!trim
    mat.customProgramCacheKey=()=>oldKey+(pane?'wetWindow':trim?'wetTrim':classic?'solidEnamel':'wetEnamel')
    mat.onBeforeCompile=(shader,renderer)=>{
      oldCompile.call(mat,shader,renderer)
      Object.assign(shader.uniforms,u)
      shader.vertexShader=varyings+shader.vertexShader.replace('#include <begin_vertex>',`
        panelPosition=position;panelNormal=normal;
        #include <begin_vertex>
      `)
      const mode=(pane?'#define CLEAR_PANE\n':trim?'#define METAL_TRIM\n':classic?'#define SOLID_ENAMEL\n':'')+
        '#define PROBE_BLUR '+(pane?'.22':trim?'.43':classic?'.69':'1.42')+'\n'
      shader.fragmentShader=mode+varyings+uniforms+shader.fragmentShader
        .replace('#include <opaque_fragment>',surface+'\n#include <opaque_fragment>')
    }
  }
  function setFinish(probe=null,wetness=0,soil=0,lamps=true,cover=0){
    for(const lens of [m.head,m.beam,m.spot,m.position,m.fog]){
      const optics=lens?.userData.optics
      if(!optics)continue
      optics.lampProbe.value=probe
      optics.lampLocal.value=probe?1:0
      optics.lampWet.value=wetness
    }
    u.forestProbe.value=probe
    u.localLight.value=probe?1:0
    u.wetFilm.value=wetness
    u.soil.value=m.classic?Math.max(0,soil-.18):soil
    u.roofShade.value=cover
    const lit=lamps?1:0
    m.head.emissiveIntensity=lit*(probe?4.05:2.4)
    m.spot.emissiveIntensity=lit*(probe?3.68:1.67)
    m.beam.emissiveIntensity=lit*(probe?4.8:2.8)
    if(m.position)m.position.emissiveIntensity=lit*(probe?.62:.35)
    if(m.fog)m.fog.emissiveIntensity=0
    m.tail.userData.lit=lit*(probe?.95:.11)
  }
  setFinish.contact=({sweep=0,parkedFor=30,period=1,rain=1,speed=0,film,cover=0,rearCabin=false})=>{
    u.rearView.value=rearCabin?1:0
    u.rubberPass.value.set(sweep,parkedFor,period,Math.min(1.45,rain*(1-cover)*(1+speed*.01)))
    if(film){
      u.archSoil.value.fromArray(film.arch)
      u.archWater.value.fromArray(film.water)
    }else{
      u.archSoil.value.setScalar(m.classic?.015:.23)
      u.archWater.value.setScalar(0)
    }
  }
  return setFinish
}
