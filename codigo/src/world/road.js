import * as T from 'three';
import {liaisonLength} from '../liaison.js';
import { bedSample, roadHeight, hollowDepth, damageSites, jointHeight } from '../surface.js';
import { projectorsFor } from './lamps.js';
import {shadeCanopy} from './canopy.js';
import {TyrePaths,traces} from './tyrePaths.js';
import {waterSurvey,pondGLSL} from '../hydrology.js';
import {WetMirror} from './wetMirror.js';
import {trackRoads} from '../circunvalar/scene.js';
import { canvas, color, geometry, mix, noise, random, smooth, point } from './core.js';

// Diffuse scans are sRGB, normal fields and the packed weather mask are linear.
const sets = {
  asphalt: [
    '/road/asphalt_02_diff.webp', '/road/asphalt_02_nor_gl.webp',
    '/road/road_damaged_2_diff.webp', '/road/road_damaged_2_nor_gl.webp',
    '/road/worn_asphalt_diff.webp', '/road/worn_asphalt_nor_gl.webp',
  ],
  // Sealed and loose stretches of one stage.
  mixed: [
    '/road/asphalt_02_diff.webp', '/road/asphalt_02_nor_gl.webp',
    '/road/rocky_trail_diff.webp', '/road/rocky_trail_nor_gl.webp',
    '/road/leaf_scattered_gravel_diff.webp', '/road/leaf_scattered_gravel_nor_gl.webp',
  ],
  gravel: [
    '/road/brown_mud_rocks_01_diff.webp', '/road/brown_mud_rocks_01_nor_gl.webp',
    '/road/rocky_trail_diff.webp', '/road/rocky_trail_nor_gl.webp',
    '/road/leaf_scattered_gravel_diff.webp', '/road/leaf_scattered_gravel_nor_gl.webp',
    '/road/mud_forest_diff.webp', '/road/mud_forest_nor_gl.webp',
  ],
};

function weatherMap() {
  const N=512, pixels=new Uint8Array(N*N*4);
  const rand=random(1312);
  for(let y=0;y<N;y++) for(let x=0;x<N;x++){
    const i=4*(x+y*N),u=x/N,v=y/N;
    let f=0,amp=.49;
    for(let n=4;n<=256;n*=2,amp*=.52) f+=noise(u*n,v*n,n-1)*amp;
    pixels[i]=255*f;
    pixels[i+1]=255*noise(u*8,v*8,7);
    pixels[i+2]=255*noise(u*32,v*32,31);
    pixels[i+3]=255*rand();
  }
  const map=new T.DataTexture(pixels,N,N);
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.minFilter=T.LinearMipmapLinearFilter;
  map.magFilter=T.LinearFilter;
  map.generateMipmaps=true;
  map.needsUpdate=true;
  return map;
}

const declarations = /* glsl */ `
uniform sampler2D repairs, repairNormals, debris, debrisNormals, weather;
uniform float halfWidth,weatherWetness;
#ifdef ANDES
  precision highp sampler2DArray;
  uniform sampler2DArray layers;
  varying vec3 vPave;
#endif
#ifdef SHOULDER
  varying float vVerge;
  // How far a point is from the nearest crack of a slab broken in blocks, in metres.
  float crackDistance(vec2 at){
    vec2 home=floor(at),f=at-home;
    float a=8.,b=8.;
    for(int i=0;i<9;i++){
      vec2 o=vec2(float(i%3)-1.,float(i/3)-1.),c=home+o;
      vec2 r=o+.12+.76*fract(sin(vec2(dot(c,vec2(127.1,311.7)),dot(c,vec2(269.5,183.3))))*437.585)-f;
      float d=dot(r,r);
      if(d<a){b=a;a=d;}else b=min(b,d);
    }
    return sqrt(b)-sqrt(a);
  }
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
`;

const pavement = /* glsl */ `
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
    float slice=0.,dirt=0.;
    #ifdef ANDES
      slice=floor(vPave.z+.5);
    #endif
    #ifdef LOOSE
      // Packed earth with stones, and drifts of finer gravel between them.
      if(LOOSE){
        dirt=1.;
        patchMix=1.;
        otherUV=mat2(.368,.212,-.212,.368)*ground+.02*(broad.bg-.5);
        debrisMix=.75*smoothstep(.42,.68,broad.r+.25*(fine.g-.5));
      }
    #endif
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
      vec3 laid=texture(layers,vec3(vPave.xy,slice)).rgb;
      #ifdef PAVED
        // Worn asphalt: in the photographs it is lighter and warmer than under this sky.
        if(PAVED)laid*=vec3(1.3,1.225,1.17);
      #endif
      #ifdef HILL_PAVED
        // Up in the hills it has a browner cast: 84 photographs of three roads.
        if(HILL_PAVED){
          #ifdef SINGLE_LINE
            // One yellow line, as in the photographs, where the avenue's surface has two.
            float off=abs(vPave.x-.5)*8.;
            if(slice==SINGLE_LINE&&off<.4){
              float px=max(fwidth(vPave.x)*8.,.004);
              laid=texture(layers,vec3(vPave.x+(vPave.x<.5?-.08:.08),vPave.y,slice)).rgb;
              float line=1.-smoothstep(.07-px*.5,.07+px*.5,off+.012*(fine.g-.5));
              laid=mix(laid,vec3(.5,.235,.03)*(.72+.4*fine.b),line*(.93-.3*smoothstep(.6,.8,fine.r)));
            }
          #endif
          laid*=HILL_TONE;
          #ifdef OLD_ROAD
            // El Verjón: old asphalt without lines, its tar worn off the stones, patched, with earth over the ragged edges.
            if(slice==OLD_ROAD){
              float edge=min(vPave.x,1.-vPave.x)*6.3,bald=smoothstep(.42,.66,broad.r*.6+fine.b*.4);
              laid*=mix(vec3(1.12,1.06,.97),vec3(1.5,1.36,1.16),bald)*(.86+.32*fine.r);
              laid*=1.-.34*smoothstep(.62,.66,broad.g+.12*(fine.g-.5));
              laid=mix(laid,vec3(.105,.078,.05)*(.7+.6*fine.g),smoothstep(.75,.3,edge+.7*(fine.b-.5)+.5*(broad.b-.5)));
            }
          #endif
          #ifdef PATCHED
            // Years of repairs: straight-edged patches, a lane or two wide, most of them darker.
            if(slice==PATCHED&&abs(vPave.x-2.)<1.3){
              vec2 at=vec2((vPave.x-2.)*7.,vPave.y*9.),soft=max(fwidth(at)*.7,.02);
              for(int k=0;k<2;k++){
                float span=k==0?31.:11.,cell=floor(at.y/span);
                vec4 lot=fract(sin(vec4(1.,2.,3.,4.)*(cell*7.31+float(k)*3.7+1.9))*vec4(437.585,229.137,713.941,351.773));
                float from=(cell+.45*lot.x)*span,size=span*(.16+.38*lot.y);
                float left=k==0?floor(lot.z*3.)*3.3-4.95:lot.z*7.5-4.95,wide=k==0?(lot.w>.7?6.6:3.3):.8+1.8*lot.w;
                vec2 in0=smoothstep(-soft,soft,at-vec2(left,from)),in1=smoothstep(-soft,soft,vec2(left+wide,from+size)-at);
                float tone=fract(lot.x*17.3+lot.w*5.1);
                laid*=mix(1.,tone<.2?1.12:tone<.8?.64+.4*(tone-.2):1.,in0.x*in0.y*in1.x*in1.y);
              }
            }
          #endif
          #ifdef AGED_LINE
            // The yellow line of these roads has aged to ochre.
            laid*=mix(vec3(1.),AGED_LINE,smoothstep(.3,.6,1.-laid.b/max(laid.r,.001)));
          #endif
        }
      #endif
      #ifdef SHOULDER
        // The Autopista Norte: pale dusty shoulders outside the edge lines, and cracks sealed with tar.
        if(slice==SHOULDER&&vVerge<50.){
          float side=(vPave.x-2.)*7.,wide=side<0.?1.:2.5;
          float dust=smoothstep(wide+.1,wide-.15,vVerge+.16*(fine.g-.5));
          laid*=mix(vec3(1.),vec3(1.75,1.6,1.44),dust*(.62+.55*broad.g));
          laid*=mix(vec3(1.),vec3(1.1,.98,.8),1.-smoothstep(.1,.55,vVerge+.4*(fine.b-.5)));
          float lane=floor((vVerge-wide)/3.65),block=floor(ground.y/38.+lane*.37);
          vec2 lot=fract(sin(vec2(block*12.99+lane*78.2,block*39.3+lane*11.1))*vec2(437.585,271.31));
          float far=length(vViewPosition);
          if(dust<1.&&far<90.){
            float px=max(fwidth(side),fwidth(ground.y)*.35),tar=0.;
            vec2 bend=.5*(broad.rg-.5)+.16*(fine.rg-.5);
            if(lot.x<.13){
              float inside=smoothstep(.1,.3,fract(ground.y/38.+lane*.37))*smoothstep(1.,.75,fract(ground.y/38.+lane*.37));
              float d=crackDistance(vec2(side,ground.y*.62)*.85+bend*1.6);
              tar=(1.-smoothstep(.016,.03+px,d))*step(.5-.25*inside,broad.b+.25*(lot.y-.5))*step(.05,inside);
            }
            // The joint between two lanes, sealed in a wandering line.
            if(lot.y>.66&&lane>=0.){
              float d=abs(mod(vVerge-wide+.22+.3*(broad.g-.5)+.1*(fine.g-.5)+1.8,3.65)-1.8);
              tar=max(tar,(1.-smoothstep(.018,.034+px,d))*step(1.,lane+step(1.,vVerge-wide)));
            }
            laid*=1.-.52*tar*(1.-smoothstep(45.,90.,far))*(1.-dust);
          }
        }
      #endif
      float mottle=mix(1.,.5+.5*grain/.105,.85*(1.-smoothstep(6.,38.,length(vViewPosition))));
      substrate=laid*mottle*1.12;
      #ifdef LOOSE
        if(dirt>0.){
          vec3 stones=mix(filler,chips*1.15,debrisMix);
          float relief=dot(stones,vec3(.29,.57,.14))/.13;
          float close=1.-smoothstep(10.,60.,length(vViewPosition));
          substrate=laid*mix(1.,.3+.7*relief,.8*close)*1.12;
          #ifdef OLD_ROAD
            // The dirt stretch of El Verjón is brown and packed, not pale.
            substrate=mix(vec3(dot(substrate,vec3(.3,.59,.11))),substrate,.6)*vec3(.62,.56,.5);
          #endif
          #ifdef RAIN
            substrate*=1.-.45*wet;
          #endif
        }
      #endif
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
`;

const normals = /* glsl */ `
  vec3 baseN=texture2D(normalMap,primaryUV).xyz*2.-1.;
  vec3 patchN=texture2D(repairNormals,otherUV).xyz*2.-1.;
  vec3 chipN=texture2D(debrisNormals,shoulderUV).xyz*2.-1.;
  vec3 mapN=mix(mix(baseN,patchN,patchMix),chipN,debrisMix);
  #ifdef LOOSE
    // The other two scans of a mixed stage are of stones. They belong to the
    // dirt: on asphalt they looked like cobbles.
    mapN=mix(baseN*vec3(.75,.75,1.),mapN,dirt);
    mapN.xy*=1.+.5*dirt;
  #endif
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
`;

const reflected = /* glsl */ `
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
`;

function roadFinish(w, reflection) {
  const loader=new T.TextureLoader(w.loader);
  const maps=sets[w.andes&&w.track.surface!=='asphalt'?'mixed':w.track.surface].map((path,i)=>{
    const map=loader.load(path);
    map.wrapS=map.wrapT=T.RepeatWrapping;
    map.anisotropy=i<2?8:4;
    if(i%2===0)map.colorSpace=T.SRGBColorSpace;
    return map;
  });
  const weather=weatherMap();
  let ponds;
  if(reflection&&!w.track.layby){
    const {bytes,width,height}=waterSurvey(w.track);
    ponds=new T.DataTexture(bytes,width,height,T.RedFormat);
    ponds.minFilter=ponds.magFilter=T.LinearFilter;
    ponds.needsUpdate=true;
  }
  const wheelPaths=w.paths=w.track.layby?null:new TyrePaths();
  const mat=new T.MeshStandardMaterial({
    map:maps[0],normalMap:maps[1],vertexColors:true,
    normalScale:new T.Vector2().setScalar(w.forest?.74:.82),
    roughness:w.forest?.91:.84,metalness:0,
  });
  mat.defines={...mat.defines};
  if(reflection)mat.defines.RAIN=1;
  if(w.gravel)mat.defines.GRAVEL=1;
  if(w.steppe)mat.defines.LOESS=1;
  if(w.track.layby)mat.defines.UNMARKED=1;
  if(w.alpine)mat.defines.CENTRE_LINE=1;
  if(w.gorge)mat.defines.TUNNEL=1;
  if(w.andes)mat.defines.ANDES=1;
  const loose=w.andes?w.trackMaterials.loose():[];
  const paved=w.andes?w.trackMaterials.paved():[];
  if(paved.length)mat.defines.PAVED=paved.map(n=>'slice=='+n.toFixed(1)).join('||');
  const brown=w.andes?w.trackMaterials.hillPaved():[];
  if(brown.length)Object.assign(mat.defines,{HILL_PAVED:brown.map(n=>'slice=='+n.toFixed(1)).join('||'),
    // The Séptima is paler, worn by the buses, and more so on the old road from the Calle 170 to La Caro.
    HILL_TONE:w.track.land==='septima'?`(slice==${w.trackMaterials.country().toFixed(1)}?vec3(1.8,1.62,1.58):vec3(1.33,1.18,1.09))`:w.track.land==='tocancipa'?'vec3(1.06,.96,.88)':w.track.grazed?'vec3(.95,.885,.83)':w.track.wild?'vec3(1.2,1.12,1.06)':'vec3(1.05,.985,.88)'});
  const single=w.track.wild?w.trackMaterials.country():-1;
  if(single>=0)mat.defines.SINGLE_LINE=single.toFixed(1);
  // Old roads without paint, El Verjón above all.
  const old=w.track.worn?w.trackMaterials.patched():-1;
  if(old>=0)mat.defines.OLD_ROAD=old.toFixed(1);
  if(brown.length&&(w.track.grazed||w.track.land==='septima'))mat.defines.AGED_LINE=w.track.grazed?'vec3(.84,.72,1.35)':'vec3(.78,.77,1.3)';
  if(w.track.land==='tocancipa')mat.defines.SHOULDER=w.trackMaterials.patched().toFixed(1);
  const patched=w.track.land==='septima'?w.trackMaterials.patched():-1;
  if(patched>=0)mat.defines.PATCHED=patched.toFixed(1);
  if(loose.length)mat.defines.LOOSE=loose.map(n=>'slice=='+n.toFixed(1)).join('||');
  mat.onBeforeCompile=shader=>{
    shadeCanopy(shader,w,.76);
    if(wheelPaths)Object.assign(shader.uniforms,wheelPaths.uniforms);
    Object.assign(shader.uniforms,w.lampUniforms,{
      weatherWetness:{value:w.climate.wetness},
      bridgeSpan:{value:new T.Vector2(...(w.track.bridge||[1e5,-1e5]))},
      silt:{value:maps[6]},siltN:{value:maps[7]},
      gallerySpan:{value:new T.Vector2(...(w.track.gallery||[1e5,-1e5]))},
      repairs:{value:maps[2]},repairNormals:{value:maps[3]},
      debris:{value:maps[4]},debrisNormals:{value:maps[5]},
      // The avenue's kerbs and verges are modelled, not painted by the shader.
      weather:{value:weather},halfWidth:{value:w.andes?60:w.track.width*.5},
    });
    if(reflection) {
      Object.assign(shader.uniforms,reflection.uniforms);
      shader.vertexShader='varying vec2 roadGrade;\nattribute vec2 grade;\n'+shader.vertexShader
        .replace('#include <project_vertex>','#include <project_vertex>\n roadGrade=grade;');
    }
    shader.vertexShader='varying vec3 vBed;\nattribute vec3 bed;\nattribute vec3 damage;\nvarying vec3 vDamage;\n'+shader.vertexShader
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n vBed=bed;vDamage=damage;');
    if(w.andes){
      shader.uniforms.layers={value:w.trackMaterials.asphalt()};
      shader.vertexShader='varying vec3 vPave;\nattribute vec3 pave;\n'+shader.vertexShader
        .replace('#include <project_vertex>','#include <project_vertex>\n vPave=pave;');
      if(mat.defines.SHOULDER)shader.vertexShader='varying float vVerge;\nattribute float verge;\n'+shader.vertexShader
        .replace('#include <project_vertex>','#include <project_vertex>\n vVerge=verge;');
    }
    if(ponds)shader.uniforms.ponds={value:ponds};
    shader.fragmentShader=projectorsFor(w)+declarations+(ponds?pondGLSL:'')+(wheelPaths?traces:'')+shader.fragmentShader
      .replace('#include <map_fragment>',pavement)
      .replace('#include <roughnessmap_fragment>',`
        float roughnessFactor=mix(roughness+.13*(fine.b-.5),.29+.17*fine.r,wet);
        #ifdef GRAVEL
          roughnessFactor+=.22*(1.-rut*.52);
          roughnessFactor=mix(roughnessFactor,.24,joint);
        #endif
        roughnessFactor=clamp(mix(roughnessFactor,.093+.048*fine.r,water)+.1*paint,.085,1.);
      `)
      .replace('#include <normal_fragment_maps>',normals)
      .replace('#include <opaque_fragment>',reflected+'\n#include <opaque_fragment>');
  };
  mat.addEventListener('dispose',()=>{
    wheelPaths?.dispose();
    ponds?.dispose();
    for(const tex of maps.slice(2))tex.dispose();
    weather.dispose();
  });
  return mat;
}

function cavity(h,d,s,base,forest){
  const {bowl,rim,depth,lip}=hollowDepth(h,d,s,forest);
  const bed=base-depth+lip;
  const pool=bowl>0?smooth(-.002,.005,h.level-bed):0;
  const y=bowl>0?Math.max(bed,Math.min(base,h.level)):bed;
  return {y,bowl,rim,pool};
}

// Keep the metre grid everywhere except around the broken surface. Adjacent
// rows may differ in resolution, so connect the closest advancing edges.
function subdivide(base,holes,axis,span,lo,hi){
  const values=base.slice();
  for(const h of holes){
    for(let i=-14;i<=14;i++){
      const q=h[axis]+i*h[span]*.12;
      if(q>lo+.003&&q<hi-.003&&!base.some(x=>Math.abs(x-q)<.002))values.push(q);
    }
  }
  values.sort((a,b)=>a-b);
  return values.filter((x,i)=>!i||x-values[i-1]>.002);
}

function joinRows(idx,a,b,offset){
  const start=offset-a.length;
  let i=0,j=0;
  while(i+1<a.length||j+1<b.length){
    if(j+1===b.length||(i+1<a.length&&a[i]+a[i+1]<=b[j]+b[j+1])){
      idx.push(start+i,start+i+1,offset+j);
      i++;
    }else{
      idx.push(offset+j,start+i,offset+j+1);
      j++;
    }
  }
}

// Broken edges shed a small fan of crushed stone and hairline fractures.
// Batch them with the existing shoulder grit and keep them off standing water.
function looseAggregate(w,grit,h){
  const {track,gravel:forest}=w;
  const r=random(Math.round(1024*h.s)),half=track.width*.5;
  function place(angle,radius){
    const d=h.d+Math.cos(angle)*radius*h.a;
    const s=h.s+Math.sin(angle)*radius*h.b;
    const q=point(track.sample(s),d,roadHeight(d,s,half,forest));
    const cut=cavity(h,d,s,q.y,forest);
    q.y=cut.y;
    return cut.pool>.25?null:q;
  }
  const stones=Math.round(24+180*h.depth);
  for(let i=0;i<stones;i++){
    const angle=r()*Math.PI*2;
    const q=place(angle,.78+r()**1.5*.92);
    if(!q)continue;
    const size=.005+r()**2*.026;
    const c=color(forest?0x917456:0x777675,.23+r()**2*1.14);
    const start=grit.pos.length/3;
    grit.pos.push(q.x,q.y+size*.7,q.z);
    grit.col.push(c.r,c.g,c.b);
    for(let j=0;j<4;j++){
      const a=angle+j*Math.PI*.5;
      const span=size*(.55+.67*r());
      grit.pos.push(q.x+Math.cos(a)*span,q.y-.002,q.z+Math.sin(a)*span);
      grit.col.push(c.r*.43,c.g*.43,c.b*.43);
      grit.idx.push(start,start+(j+1)%4+1,start+j+1);
    }
  }
  if(forest)return;
  for(let i=0;i<5;i++){
    let theta=r()*Math.PI*2;
    const reach=.26+r()*.61;
    let previous;
    for(let j=0;j<=6;j++){
      theta+=(r()-.5)*.117;
      const q=place(theta,1.02+j*reach/6);
      if(!q)break;
      const index=grit.pos.length/3;
      const width=.008*(1-j/6);
      for(const sign of [-1,1]){
        grit.pos.push(q.x+Math.sin(theta)*width*sign,q.y+.0027,q.z+Math.cos(theta)*width*sign);
        grit.col.push(.013,.012,.011);
      }
      if(previous!==undefined)grit.idx.push(previous,previous+1,index,index,previous+1,index+1);
      previous=index;
    }
  }
}

export function makeRoad(w){
  const {track,gravel:forest}=w;
  const half=track.width*.5;
  const reflection=w.shallows=w.climate.wetness>0?new WetMirror(track):null;
  const road=roadFinish(w,reflection);
  if(w.andes)return trackRoads(w,road,reflection);
  const damage=damageSites(track,!!reflection);
  const rand=random(1321);
  const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  const N=forest?36:14;
  const roadColumns=Array.from({length:N+1},(_,i)=>half*(2*i/N-1));
  const across=[-half-2.4,-half-1.6,-half-.93,-half-.32,...roadColumns,
    half+.32,half+.93,half+1.6,half+2.4];
  function strip(s0,s1) {
    const pos=[],idx=[],col=[],uv=[],wear=[],storage=[],grade=[];
    const holes=damage.filter(h=>h.s+h.b*1.72>=s0&&h.s-h.b*1.72<=s1);
    const rows=subdivide(Array.from({length:s1-s0+1},(_,i)=>s0+i),holes,'s','b',s0,s1);
    for(const joint of track.bridge||[]){
      for(const delta of [-.25,-.15,-.095,-.048,.048,.095,.15,.25]){
        if(joint+delta>s0&&joint+delta<s1)rows.push(joint+delta);
      }
    }
    if(track.bridge)rows.sort((a,b)=>a-b);
    const grit={pos:[],idx:[],col:[]};
    let previous;
    for(const s of rows){
      const p=track.sample(s);
      const local=holes.filter(h=>Math.abs(h.s-s)<h.b*1.71);
      const columns=local.length?subdivide(across,local,'d','a',-half,half):across;
      if(previous)joinRows(idx,previous,columns,pos.length/3);
      previous=columns;
      for(const d of columns){
        // Keep the original shade field continuous through the refined rows.
        const i=Math.abs(d)<=half?4+(d/half+1)*N*.5:across.indexOf(d);
        const q=point(p,d);
        const t=Math.abs(d)-half;
        const bed=bedSample(s,d,half,forest);
        if(track.layby){
          const bowl=((d+1.44-.13*Math.sin(1.6*s))/1.37)**2+((s-1.08)/4.2)**2;
          bed.level+=.024+.239*(1.-smooth(.34,1.32,bowl));
          bed.height*=.27;
        }
        storage.push(bed.rut,bed.level,bed.trace);
        if(reflection){
          const co=Math.cos(p.heading),sn=Math.sin(p.heading);
          const bank=p.bank-(track.layby?0:.04*d/(half*half));
          grade.push(-co*bank-sn*p.slope,co*p.slope-sn*bank);
        }
        if(t>0) {
          const base=roadHeight(Math.sign(d)*half,s,half,forest);
          const span=track.bridge;
          const deck=span?smooth(-1.5,0,Math.min(s-span[0],span[1]-s)):0;
          const edge=mix(t,.68*t,deck);
          if(deck>0){
            q.copy(point(p,Math.sign(d)*(half+edge)));
          }
          q.y=mix(q.y+base-.028*edge,w.ground(q.x,q.z)-.04,smooth(.5,2.22,edge)*(1-deck));
        } else q.y+=bed.height+jointHeight(track,s);
        const c=color(0xffffff,.82+noise(s*.08,i*.65)*.23+noise(s*.38,i*.76)*.12);
        if(t>0)c.lerp(color(forest?0x695a40:0x9b9561),smooth(.45,2.3,t)*.85);
        if(forest){
          const shade=noise(s*.062+d*.11,d*.21-s*.028);
          const canopy=smooth(.15,.83,noise(s*.017,1));
          c.multiplyScalar(.96+.12*noise(s*.2,i)-.42*shade*canopy);
        }
        const h=local.find(h=>Math.abs(d-h.d)<1.68*h.a);
        if(h){
          const cut=cavity(h,d,s,q.y,forest);
          const floor=w.ground(q.x,q.z)+.004;
          q.y=Math.max(Math.min(floor,q.y),cut.y);
          wear.push(cut.bowl,cut.rim,cut.pool);
        }else wear.push(0,0,0);
        pos.push(q.x,q.y,q.z);col.push(c.r,c.g,c.b);uv.push(d,s);
      }
      if(!Number.isInteger(s))continue;
      // A few curled leaves and angular flakes just above the scanned gravel.
      const count=(forest?12:5)*noise(s*.14,12);
      for(let j=0;j<count;j++){
        const side=rand()<.5?1:-1;
        const d=side*(half+.18-rand()**2*(forest?1.15:.49));
        const dd=Math.min(half,Math.abs(d))*side;
        const offset=rand()-.5;
        const center=point(p,d,roadHeight(dd,s,half,forest)+.008,offset);
        const leaf=forest&&rand()<.65;
        const tint=color(leaf?(rand()<.65?0x986127:0xb18136):0x857869,.44+rand()*.84);
        const r=(.011+rand()**2*.038)*(leaf?1.6:1);
        const angle=rand()*6.28,dx=Math.sin(angle)*r,dz=Math.cos(angle)*r;
        if(holes.some(h=>Math.hypot((s+offset-h.s)/h.b,(d-h.d)/h.a)<1.17))continue;
        const b=grit.pos.length/3;
        for(const [a,k,y] of [[-1,0,0],[.1,.56,0],[.05,0,leaf?.14:.45],[1,0,.03],[-.1,-.46,0]]) {
          const l=y>0?1:.64;
          grit.pos.push(center.x+dx*a+dz*k,center.y+y*r,center.z+dz*a-dx*k);
          grit.col.push(tint.r*l,tint.g*l,tint.b*l);
        }
        grit.idx.push(b,b+1,b+2,b+1,b+3,b+2,b+3,b+4,b+2,b+4,b,b+2);
      }
    }
    for(const h of holes)if(h.s>=s0&&h.s<s1)looseAggregate(w,grit,h);
    const geo=geometry(pos,idx,col,uv);
    geo.setAttribute('bed',new T.Float32BufferAttribute(storage,3));
    if(reflection)geo.setAttribute('grade',new T.Float32BufferAttribute(grade,2));
    geo.setAttribute('damage',new T.Float32BufferAttribute(wear,3));
    const mesh=new T.Mesh(geo,road);
    mesh.name='Road surface';
    mesh.receiveShadow=true;
    w.put(mesh,w.range,true);
    const flakes=new T.Mesh(geometry(grit.pos,grit.idx,grit.col),material);
    flakes.receiveShadow=true;
    w.put(flakes,42);
  }
  for(let s=-82;s<track.length+88;s+=184)strip(s,Math.min(track.length+88,s+184));
  if(!track.layby){
    strip(-liaisonLength,-82);
    strip(track.length+88,track.length+liaisonLength);
  }
  if(!forest)rubber(w);
}

// Brake marks drift into the quicker line through each tighter bend.
function rubber(w){
  const pos=[],idx=[],uv=[];
  for(const n of w.track.notes){
    if(n.severity>4)continue;
    const r=w.rand;
    const side=n.dir==='right'?1:-1;
    const line=side*(.4+r()*.86);
    const start=n.s-5-r()*9;
    const length=8+Math.round(r()*28);
    for(let tire of [-1,1]){
      for(let j=0;j<=length;j++){
        const f=j/length;
        const centre=tire*.694+line*(smooth(.05,1,f)-.73)+side*.08*f;
        const q=w.track.sample(start+j);
        for(const k of [-1,1]){
          const d=centre+.088*k;
          const p=point(q,d,.007+roadHeight(d,start+j,w.track.width*.5,false));
          pos.push(p.x,p.y,p.z);uv.push(k>0?1:0,f);
        }
        const i=pos.length/3-4;
        // The contact patch leaves no suspended skid mark across a cavity.
        const broken=w.track.potholes?.some(h=>
          Math.abs(h.s-(start+j-.5))<h.b+.5&&Math.abs(h.d-centre)<h.a+.14);
        if(j&&!broken)idx.push(i,i+1,i+2,i+1,i+3,i+2);
      }
    }
  }
  if(!pos.length)return;
  const map=canvas(32,128,(c,W,H)=>{
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){
      const tone=(.46+Math.sin(j*Math.PI/H)*.54)*Math.min(1,j/12,(H-j)/25)*Math.sin(i*Math.PI/W)**.32;
      c.fillStyle='rgba(16,14,12,'+tone*(i%7===0?.34:.9)+')';
      c.fillRect(i,j,1,1);
    }
  },false);
  const mat=new T.MeshBasicMaterial({map,transparent:true,opacity:.22,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
  const o=new T.Mesh(geometry(pos,idx,null,uv),mat);
  w.group.add(o);
}
