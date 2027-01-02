import {airGLSL,airUniform} from './horizonte.js'
import * as T from 'three'
import {receiveLamps} from '../world/lamps.js'
import {shadeCanopy} from '../world/canopy.js'
import {sheets} from './sheets.js'
import {layers,photographs as ridge} from './cerros.js'
import {photographs as north} from './norte.js'
import {photographs as calera} from './calera.js'
import {photographs as septima} from './septima.js'
import {photographs as yerbabuena} from './yerbabuena.js'
import {photographs as tocancipa} from './tocancipa.js'
import {eachPage} from './pages.js'
import {naturalGreens} from './greens.js'
import {shadeLand,shadeCuttings,keepsLook} from './fields.js'
import {facadeKinds,shadeFacades} from './facades.js'

// The track's own textures. Those that repeat share two texture arrays, and
// those with cut-outs a third, so a whole block draws in a couple of calls.
const pages={
  a:['/circunvalar/pista/a0.webp','/circunvalar/pista/a1.webp','/circunvalar/pista/a2.webp'],
  b:['/circunvalar/pista/b0.webp','/circunvalar/pista/b1.webp'],
  c:['/circunvalar/pista/c0.webp'],
  // The landmarks, one by one: downtown (tools/circunvalar/hitos.py) and on
  // the Séptima (tools/circunvalar/norte/septima_hitos.py).
  h:['/circunvalar/pista/h0.webp','/circunvalar/pista/h1.webp','/circunvalar/pista/h2.webp'],
  l:['/circunvalar/pista/luces.webp','/circunvalar/pista/luces1.webp','/circunvalar/pista/luces2.webp','/circunvalar/pista/luces3.webp']
}
const single={
  pintura:'/circunvalar/pista/pintura.webp',senales:'/circunvalar/pista/senales.webp',
  fondo0:'/circunvalar/pista/fondo0.webp',fondo1:'/circunvalar/pista/fondo1.webp',fondo2:'/circunvalar/pista/fondo2.webp',
  fondo3:'/circunvalar/pista/fondo3.webp',fondo4:'/circunvalar/pista/fondo4.webp',fondo5:'/circunvalar/pista/fondo5.webp',
  fondo6:'/circunvalar/pista/fondo6.webp',
  i_rmural:'/circunvalar/pista/i_rmural.webp',i_rtoreto:'/circunvalar/pista/i_rtoreto.webp',
  i_rvolqueta:'/circunvalar/pista/i_rvolqueta.webp',
  // Petrol stations (tools/circunvalar/estaciones.py).
  estaciones:'/circunvalar/pista/estaciones.webp'
}
const photographs={...ridge,...north,...calera,...septima,...yerbabuena,...tocancipa}
const sides={a:1024,b:512,c:512,h:512,l:512}

// The hills' own layers begin on a page after the avenue's.
for(const k in layers)pages[k][layers[k].from/{a:16,b:64,c:32}[k]]=layers[k].page
Object.assign(single,{bordes:'/circunvalar/cerros/bordes.webp',rotulos:'/circunvalar/cerros/rotulos.webp',letreros_n:'/circunvalar/norte/letreros.webp',letreros_c:'/circunvalar/calera/letreros.webp',
  letreros_s:'/circunvalar/septima/letreros.webp',letreros_y:'/circunvalar/yerbabuena/letreros.webp',letreros_t:'/circunvalar/tocancipa/letreros.webp',
  // Castillo Marroquín stands beside the Autopista in both lands.
  castillo_muro:'/circunvalar/yerbabuena/castillo_muro.webp',castillo_det:'/circunvalar/yerbabuena/castillo_det.webp'},
  Object.fromEntries(Object.entries(photographs).map(([name,[url]])=>[name,url])))

// Cut the sheets into layers as each picture arrives. Cut-outs keep their
// coverage in a second tile to the right of the colour.
function textureArray(w,name){
  const side=sides[name]/({half:2,quarter:4}[w.textures]??1),wanted=w.trackLayers?.[name]??sheets[name].map((_,i)=>i),layers=wanted.length,cutout=name==='c'
  const data=new Uint8Array(side*side*4*layers)
  const map=new T.DataArrayTexture(data,side,side,layers)
  map.colorSpace=T.SRGBColorSpace
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.minFilter=T.LinearMipmapLinearFilter
  map.magFilter=T.LinearFilter
  map.generateMipmaps=true
  map.anisotropy=8
  if(!globalThis.document?.createElementNS)return map
  // Half-size layers leave a quarter of the memory in use.
  const tile=sides[name],across=4096/tile/(cutout?2:1),each=across*(4096/tile)
  const files=[...new Set(wanted.map(layer=>Math.floor(layer/each)))].filter(page=>pages[name][page])
  let left=files.length
  eachPage(w.loader,files.map(page=>pages[name][page]),(image,at)=>{
    const page=files[at]
    const canvas=document.createElement('canvas')
    canvas.width=side*(cutout?2:1);canvas.height=side
    const context=canvas.getContext('2d',{willReadFrequently:true}),width=tile*(cutout?2:1)
    context.imageSmoothingQuality='high'
    for(let k=0;k<each;k++){
      const slot=wanted.indexOf(page*each+k)
      if(slot<0)continue
      context.drawImage(image,k%across*width,Math.floor(k/across)*tile,width,tile,0,0,canvas.width,side)
      const pixels=context.getImageData(0,0,canvas.width,side).data,base=slot*side*side*4
      if(!cutout)data.set(pixels,base)
      else for(let y=0;y<side;y++)for(let x=0;x<side;x++){
        const from=4*(x+2*side*y),to=base+4*(x+side*y)
        data[to]=pixels[from];data[to+1]=pixels[from+1];data[to+2]=pixels[from+2]
        data[to+3]=pixels[from+4*side]
      }
    }
    // Safari holds on to the memory of a canvas until it is made small.
    canvas.width=canvas.height=0
    if(--left===0){
      map.needsUpdate=true
      // The copy on the graphics card is the only one needed from here on.
      map.onUpdate=()=>{map.image.data=null;map.onUpdate=null}
    }
  })
  return map
}

const turfs=['pasto','prado','bosque','tierra','monte','paramo','hojarasca']

// Two light veils soften where the city ends. Blocks stop being drawn past
// w.edge, so a little haze gathers on them before that line. And the plain
// fades towards the border of the map. The hills, which stand above it, and
// the sky stay clear.
const hazes={
  near:'.3*smoothstep(.6,1.,vFogDepth/edge)',
  far:`.78*smoothstep(900.,4600.,vFogDepth)*
        (1.-smoothstep(plain,plain+90.,(cameraPosition-vViewPosition*mat3(viewMatrix)).y))`
}
function veil(shader,w,tier){
  // With the rest of the city behind it, the plain has no border to hide.
  if(tier==='far'&&w.survey.horizon){
    shader.uniforms.airReach=airUniform(w.climate)
    shader.fragmentShader=airGLSL+shader.fragmentShader.replace('#include <fog_fragment>',`
      #ifdef USE_FOG
        gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,airVeil(vFogDepth));
      #endif`)
    return
  }
  shader.uniforms.edge=w.edge
  shader.uniforms.plain={value:2660-w.survey.datum}
  shader.fragmentShader='uniform float edge,plain;\n'+shader.fragmentShader.replace('#include <fog_fragment>',`#include <fog_fragment>
    #ifdef USE_FOG
      gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,${hazes[tier]});
    #endif`)
}

export function trackMaterials(w){
  w.edge={value:2600}
  const arrays={},made=new Map()
  // Where a texture ended up, or nowhere if this stage does without it.
  const slot=(name,layer)=>{
    const at=sheets[name].indexOf(layer)
    return w.trackLayers?.[name]?w.trackLayers[name].indexOf(at):at
  }
  const landGreens=keepsLook(w)?[]:['.3','.9']
  const needles=w.track.settled?-1:slot('c','hojarasca_via')
  const turf=turfs.map(n=>slot('a',n)).filter(at=>at>=0)
  if(!turf.length)turf.push(-1)
  const sheet=name=>arrays[name]??=textureArray(w,name)
  function layered(name,tier,laid){
    const cutout=name==='c',map=sheet(name)
    const mat=new T.MeshLambertMaterial({side:cutout?T.DoubleSide:T.FrontSide,alphaTest:cutout?.42:0,
      ...laid&&{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}})
    // Phones and the lower settings keep the flat pictures.
    const kinds=w.textures==='full'&&!cutout&&name!=='h'&&facadeKinds(name,w.trackLayers?.[name])
    const sward=name==='a'?w.texture('/ground/leafy_grass_diff.webp'):null
    // In the hills the strips beside the road run on into the land around them.
    const strips=name==='a'&&w.survey.cover?turfs.filter(n=>n!=='tierra').map(n=>slot('a',n)).filter(at=>at>=0):[]
    const mown=name==='a'&&!w.survey.cover?['pasto','prado'].map(n=>slot('a',n)).filter(at=>at>=0):[]
    const worn=name==='a'&&w.track.land==='septima'?slot('a','anden'):-1
    const bare=name==='a'&&(w.track.wild||['septima','tocancipa'].includes(w.track.land))?slot('a','grava'):-1
    mat.onBeforeCompile=shader=>{
      receiveLamps(shader,w)
      shadeCanopy(shader,w)
      if(tier)veil(shader,w,tier)
      shader.uniforms.layers={value:map}
      shader.uniforms.sward={value:sward}
      shader.vertexShader='attribute float layer;varying vec3 vPlace;\n'+shader.vertexShader
        .replace('#include <begin_vertex>','#include <begin_vertex>\n vPlace=vec3(uv,layer);')
      shader.fragmentShader='precision highp sampler2DArray;uniform sampler2DArray layers;uniform sampler2D sward;varying vec3 vPlace;\n'+
        shader.fragmentShader.replace('#include <map_fragment>',`
          float slice=floor(vPlace.z+.5);
          vec4 texel=texture(layers,vec3(vPlace.xy,slice));
          ${name==='a'?`
            // Blades and stones for the ground close to the camera.
            if(slice==${turf.map(n=>n.toFixed(1)).join('||slice==')}){
              vec3 spot=cameraPosition-vViewPosition*mat3(viewMatrix);
              float close=1.-smoothstep(9.,46.,length(vViewPosition));
              vec3 blades=texture2D(sward,spot.xz*.37).rgb;
              texel.rgb*=mix(1.,.45+4.4*dot(blades,vec3(.25,.62,.13)),close*${mown.length?`(slice==${mown.map(n=>n.toFixed(1)).join('||slice==')}?.45:.8)`:'.8'});
              texel.rgb*=1.32;
              ${mown.length?`if(slice==${slot('a','bosque').toFixed(1)})texel.rgb*=1.35;   // undergrowth of the avenue
`:''}              ${mown.length?`
              // The city mows the verges of the avenue: brighter grass, drier in patches.
              if(slice==${mown.map(n=>n.toFixed(1)).join('||slice==')}){
                float worn=smoothstep(.7,1.5,texture2D(sward,spot.xz*.021).g/.11);
                texel.rgb*=${w.climate.street?'mix(vec3(1.15,1.3,1.05),vec3(1.2,1.25,1.1),worn)':'mix(vec3(1.38,1.88,.72),vec3(1.95,1.98,.95),worn)'};
              }`:''}
            }`:''}
          ${worn>=0?`
            // Pavements of the Séptima: old grey concrete in slabs of a metre, stained by the traffic.
            if(slice==${worn.toFixed(1)}){
              texel=texture(layers,vec3(vPlace.xy*.5,slice));
              float stain=texture2D(sward,vPlace.xy*.043).g+texture2D(sward,vPlace.yx*.0117+.37).g;
              texel.rgb=mix(texel.rgb,vec3(dot(texel.rgb,vec3(.3,.59,.11))),.45)*vec3(.7,.67,.61)*clamp(.72+2.*stain,.72,1.12);
            }`:''}
          ${cutout&&needles>=0?`
            // Pine needles swept to the kerb: a dusty brown, not a rust red.
            if(slice==${needles.toFixed(1)})texel.rgb=mix(texel.rgb,vec3(dot(texel.rgb,vec3(.3,.59,.11))),.45)*vec3(.88,.86,.84);`:''}
          ${laid&&w.track.land==='septima'?`
            // White road paint stays white. Only the yellow keeps its colour.
            texel.rgb*=mix(vec3(1.),vec3(1.5,1.5,1.72),1.-smoothstep(.45,.7,(texel.r-texel.b)/max(.01,texel.r)));
            // The orange line of the bus lane has faded to salmon.
            if(texel.r>.6&&texel.g<.35*texel.r)texel.rgb=vec3(.85,.3,.15);`:''}
          ${bare>=0?`
            // Dirt bays of the Séptima and cuttings of the Autopista Norte: brown earth, not pale sand.
            if(slice==${bare.toFixed(1)})texel.rgb=mix(texel.rgb,vec3(dot(texel.rgb,vec3(.3,.59,.11))),.3)*${w.track.land==='septima'?'vec3(.46,.42,.39)':'vec3(.56,.47,.38)'};`:''}
          diffuseColor*=texel;
          ${cutout?`
            // Coverage shrinks with every mip level. Keep thin bars solid.
            diffuseColor.a*=1.+.6*smoothstep(12.,70.,length(vViewPosition));`:''}
        `)
      if(kinds)shadeFacades(shader,w,kinds)
      const grown=name==='a'&&turfs.filter(n=>n!=='tierra').map(n=>slot('a',n)).filter(at=>at>=0)
      // In the hills these strips run on into the land: one green for both, or the seam shows.
      const [share,lift]=strips.length&&!keepsLook(w)?landGreens:['.5','1.5']
      if(grown?.length)naturalGreens(shader,w,`(${grown.map(n=>'slice=='+n.toFixed(1)).join('||')}?${share}:0.)`,lift)
      if(strips.length)shadeLand(shader,w,strips.map(n=>'slice=='+n.toFixed(1)).join('||'),'diffuseColor*=texel;')
      // The normals of these strips are averaged with kerbs and walls, and darkened them along a
      // straight line against the land. They take the slope of their own triangle.
      if(strips.length&&!keepsLook(w))shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
        #include <normal_fragment_begin>
        if(${strips.map(n=>'slice=='+n.toFixed(1)).join('||')}){
          vec3 level=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
          normal=level*sign(dot(level,normal)+.0001);
        }`)
      if(strips.length&&!w.track.settled){
        const among=names=>'('+(names.map(n=>slot('a',n)).filter(at=>at>=0).map(n=>'slice=='+n.toFixed(1)).join('||')||'false')+')'
        shadeCuttings(shader,w,among(['tierra','roca','roca_clara']),among(['pasto','prado','bosque','monte','paramo','hojarasca']))
      }else if(strips.length&&w.track.land==='septima')shadeCuttings(shader,w,'slice=='+slot('a','roca').toFixed(1),'false')
    }
    mat.customProgramCacheKey=()=>(mown.length&&w.climate.street?'mown-night-':mown.length?'mown-':'')+'bogota-track-'+(w.track.scrub?'scrub-':w.track.wild?'wild-':w.track.grazed?(w.track.land==='tocancipa'?'autopista-':'grazed-'):w.track.settled?(w.track.land==='septima'?'septima-':'settled-'):'')+(worn>=0?'worn-':'')+(laid?'mark-':'')+name+tier+(w.survey.horizon?'wide':'')+(name==='a'?turf:needles)+(kinds||'')+(kinds&&w.climate.street?'night':'')+(strips.length?'land'+strips+(w.track.settled?'':'cut'):'')
    mat.addEventListener('dispose',()=>{map.dispose();w.facadeRelief?.dispose()})
    return mat
  }
  // The reservoir: dark, still water that mirrors the sky, with a light chop.
  function water(){
    const mat=new T.MeshStandardMaterial({color:0x182a27,roughness:.16,metalness:0,envMapIntensity:1.6})
    mat.onBeforeCompile=shader=>{
      shader.uniforms.waterClock=w.lampUniforms.rainClock
      shader.fragmentShader='uniform float waterClock;\n'+shader.fragmentShader.replace('#include <normal_fragment_maps>',`
        vec3 spot=cameraPosition-vViewPosition*mat3(viewMatrix);
        float away=length(vViewPosition),calm=1./(1.+away*.006);
        vec2 chop=vec2(sin(spot.x*.9+spot.z*.37+waterClock*1.3)+sin(spot.x*.31-spot.z*.77-waterClock*.8),
          sin(spot.z*1.1-spot.x*.43+waterClock*1.1)+sin(spot.z*.27+spot.x*.69+waterClock*.7));
        normal=normalize((viewMatrix*vec4(chop.x*.022*calm,1.,chop.y*.022*calm,0.)).xyz);`)
    }
    mat.customProgramCacheKey=()=>'reservoir'
    return mat
  }
  function plain(name,tier){
    const map=w.texture(single[name]),flat=name.startsWith('fondo')||!!photographs[name]
    map.flipY=false
    map.anisotropy=8
    const mat=new T.MeshLambertMaterial({map,side:flat?T.FrontSide:T.DoubleSide})
    // Photographs from the air come out darker than the sunlit slope.
    // The fringes of the strips, all but the row of bare earth.
    const soft=name==='bordes'&&!!w.survey.cover
    const drawn=!!photographs[name]&&!!w.survey.cover
    if(flat&&!drawn)mat.color.setScalar(1.75)
    if(name==='senales'||name==='bordes'||name==='rotulos'||name==='estaciones')mat.alphaTest=.45
    if(name==='bordes')Object.assign(mat,{polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
    if(name.startsWith('i_r'))Object.assign(mat,{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4})
    // Road paint: under the sky alone it read as grey-blue, darker than in the photographs.
    if(name==='pintura')mat.color.setRGB(...w.survey.cover?[1.75,1.62,1.45]:[2.35,2.18,1.95])
    if(name==='pintura')Object.assign(mat,{transparent:true,depthWrite:false,
      polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4})
    // Seen from behind, a road sign is bare metal, not its picture the wrong way round.
    const plate=name==='rotulos'||name.startsWith('letreros')
    const bare=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n if(!gl_FrontFacing)diffuseColor.rgb=vec3(.21,.22,.22);')}
    mat.onBeforeCompile=shader=>{receiveLamps(shader,w,name==='senales'?1.9:1);shadeCanopy(shader,w);if(plate)bare(shader);if(drawn)shadeLand(shader,w,name.startsWith('o-')?'near':'remote');if(soft)shadeLand(shader,w,'vMapUv.y<5./6.');if(soft&&!w.track.settled)shadeCuttings(shader,w,'(vMapUv.y>=5./6.)','false');if(drawn||name==='bordes')naturalGreens(shader,w,...landGreens);if(tier)veil(shader,w,tier)}
    mat.customProgramCacheKey=()=>'bogota-plain-'+(w.track.scrub?'scrub-':w.track.wild?'wild-':w.track.grazed?(w.track.land==='tocancipa'?'autopista-':'grazed-'):w.track.settled?(w.track.land==='septima'?'septima-':'settled-'):'')+(name==='senales')+(plate?'plate':'')+(name==='bordes')+tier+(soft?'fringe'+(w.track.settled?'':'cut'):drawn?name.startsWith('o-')?'land':'remote':'')
    return mat
  }
  // Lit windows are added to the facade behind them. A distant tower averages its
  // few lit panes with the dark ones, so the light lost to minification is
  // returned. Lamps also carry further through haze than the walls around them.
  function windows(){
    const mat=new T.ShaderMaterial({
      uniforms:{layers:{value:sheet('l')},density:{value:w.scene.fog.density},power:{value:1.15*w.climate.street}},
      transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,
      vertexShader:`
        attribute float layer;
        varying vec3 vPlace;
        varying float vDepth;
        void main(){
          vPlace=vec3(uv,layer);
          vec4 eye=modelViewMatrix*vec4(position,1.);
          vDepth=-eye.z;
          gl_Position=projectionMatrix*eye;
        }`,
      fragmentShader:`
        precision highp sampler2DArray;
        uniform sampler2DArray layers;
        uniform float density,power;
        varying vec3 vPlace;
        varying float vDepth;
        void main(){
          vec2 across=dFdx(vPlace.xy)*512.,along=dFdy(vPlace.xy)*512.;
          float level=clamp(.5*log2(max(max(dot(across,across),dot(along,along)),1.)),0.,6.);
          vec3 light=texture(layers,vec3(vPlace.xy,floor(vPlace.z+.5)),-1.2).rgb;
          light*=(1.+.6*level)*mix(vec3(1.),vec3(1.,.87,.66),min(level*.4,1.));
          gl_FragColor=vec4(light*power*exp(-pow(density*vDepth*.45,2.)),1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    })
    mat.addEventListener('dispose',()=>arrays.l.dispose())
    return mat
  }
  return {
    asphalt:()=>sheet('a'),
    paved:()=>w.survey.cover?[]:['asfalto_uni','asfalto_dual','asfalto_doble','asfalto_lat'].map(n=>slot('a',n)).filter(at=>at>=0),
    // One descent keeps the look it is liked for.
    // The old two-lane road beyond the Calle 170, with its painted lines.
    country:()=>slot('a','asfalto_choachi'),
    hillPaved:()=>!w.survey.cover||keepsLook(w)?[]:['asfalto_choachi','asfalto_liso','asfalto_gris','losa_calera'].map(n=>slot('a',n)).filter(at=>at>=0),
    patched:()=>slot('a','asfalto_gris'),
    loose:()=>['destapado','destapado_pasto','grava','roca_via'].map(n=>slot('a',n)).filter(at=>at>=0),
    of(name,tier){
      const haze=name!=='l'&&tier in hazes?tier:'',laid=tier==='mark',key=name+haze+(laid?'mark':'')
      if(!made.has(key))made.set(key,name==='l'?windows():name==='agua'?water():sheets[name]?layered(name,haze,laid):plain(name,haze))
      return made.get(key)
    }
  }
}
