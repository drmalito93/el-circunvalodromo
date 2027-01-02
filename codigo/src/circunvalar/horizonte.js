import * as T from 'three'
import {standalone} from '../phone.js'

// Bogotá past the edge of the surveyed map: the plain as far as the mountains
// to the west, every tall building of the cadastre as a plain box, and the
// street lights. Written by tools/circunvalar/horizonte/arma.py. All of it is
// drawn first and from the far side in, so that whatever stands closer wins
// where the depth buffer is too coarse to tell.
const files={
  bogota:{horizonGround:'/circunvalar/horizonte/bogota-suelo.bin',horizonTowers:'/circunvalar/horizonte/bogota-torres.bin',
    horizonLights:'/circunvalar/horizonte/bogota-luces.bin'},
  septima:{horizonGround:'/circunvalar/horizonte/septima-suelo.bin',horizonTowers:'/circunvalar/horizonte/septima-torres.bin',
    horizonLights:'/circunvalar/horizonte/septima-luces.bin'}
}
// The photograph, west to the right: east, north, width and depth of its corner
// at each origin.
const page={bogota:[4882287.25-4888000,2040000-2069369.98,50000,70000],septima:[4885500-4888000,2040000-2085000,50000,70000]}
export const horizonRange=60000

const landOf=track=>track.land==='septima'?'septima':track.andes&&!track.land?'bogota':null
export function horizonFiles(track,lights,closest=0){
  const land=landOf(track)
  if(!land||closest>9000)return {}
  const {horizonLights,...rest}=files[land]
  return lights?{...rest,horizonLights}:rest
}

function columns(buffer,types){
  const view=new DataView(buffer),start=4+view.getUint32(0,true)
  const head=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,4,start-4)))
  let at=start
  return [head,...types.map(([Kind,key,by=1])=>{
    const list=new Kind(buffer,at,head[key]*by)
    at+=Math.ceil(list.byteLength/4)*4
    return list
  })]
}
export function readHorizon(data,track){
  if(!data.horizonGround)return null
  const place=[[Int16Array,'n'],[Int16Array,'n'],[Uint16Array,'n']],bytes=n=>Array(n).fill([Uint8Array,'n'])
  return {
    land:landOf(track),
    ground:columns(data.horizonGround,[...place,[Uint16Array,'f',3]]),
    towers:columns(data.horizonTowers,[...place,...bytes(5)]),
    lights:data.horizonLights&&columns(data.horizonLights,[...place,...bytes(1)])
  }
}

// How far the eye reaches. The scene's own fog closes in within a few
// kilometres. On a dry day the far side of the plain stays in sight, paler
// with every kilometre.
export const clearAir=(climate,horizon)=>!horizon||climate.density>.0006?climate.density:Math.min(climate.density,climate.night?.0003:.00024)
const reachOf=climate=>climate.density>.0006?1.7/climate.density:climate.night?9500:8600
export const airGLSL='uniform float airReach;\nfloat airVeil(float d){return .975*(1.-exp(-pow(d/airReach,1.2)));}\n'
export const airUniform=climate=>({value:reachOf(climate)})
function air(shader,w){
  shader.uniforms.airReach=airUniform(w.climate)
  shader.fragmentShader=airGLSL+shader.fragmentShader.replace('#include <fog_fragment>',
    '#ifdef USE_FOG\n gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,airVeil(vFogDepth));\n#endif')
}

const spots=([,x,z,y],datum)=>{
  const p=new Float32Array(x.length*3)
  for(let i=0;i<x.length;i++){p[3*i]=2*x[i];p[3*i+1]=y[i]/8-datum;p[3*i+2]=2*z[i]}
  return p
}
const sphere=p=>new T.Box3().setFromArray(p).getBoundingSphere(new T.Sphere())

function plain(w,{land,ground}){
  const g=new T.BufferGeometry(),p=spots(ground,w.survey.datum),uv=new Float32Array(p.length/3*2),[x0,z0,wide,deep]=page[land]
  // On the hill roads the model of the hills already covers the east.
  let index=ground[4]
  if(w.track.hills&&land==='bogota'){
    const known=i=>p[3*i]<700&&p[3*i+2]>-12000&&p[3*i+2]<7500,kept=[]
    for(let f=0;f<index.length;f+=3)if(!(known(index[f])&&known(index[f+1])&&known(index[f+2])))kept.push(index[f],index[f+1],index[f+2])
    index=new Uint16Array(kept)
    for(let i=0;i<p.length/3;i++)if(known(i))p[3*i+1]-=18
  }
  for(let i=0;i<p.length/3;i++){uv[2*i]=(p[3*i]-x0)/wide;uv[2*i+1]=(p[3*i+2]-z0)/deep}
  g.setAttribute('position',new T.BufferAttribute(p,3))
  g.setAttribute('uv',new T.BufferAttribute(uv,2))
  g.setIndex(new T.BufferAttribute(index,1))
  g.computeVertexNormals()
  g.boundingSphere=sphere(p)
  const map=new T.TextureLoader(w.loader).load('/circunvalar/horizonte/sabana.webp')
  map.flipY=false;map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const mat=new T.MeshLambertMaterial({map})
  mat.color.setScalar(1.9)
  const street=w.climate.street||0
  mat.onBeforeCompile=shader=>{
    air(shader,w)
    shader.uniforms.street={value:street}
    // At this grazing angle a photograph taken from above lacks the walls and
    // the shade between the houses. After dark the streets light the town.
    shader.fragmentShader='uniform float street;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
      float built=smoothstep(.10,.22,dot(sampledDiffuseColor.rgb,vec3(.3,.5,.2)))*(1.-smoothstep(.0,.035,sampledDiffuseColor.g-sampledDiffuseColor.r));
      diffuseColor.rgb*=mix(1.,.72,built);
      // Quarries and greenhouses, not snow.
      diffuseColor.rgb/=1.+1.5*max(0.,dot(diffuseColor.rgb,vec3(.3,.6,.1))-.16);`)
      .replace('#include <opaque_fragment>',`outgoingLight+=built*street*vec3(.05,.03,.014);
      #include <opaque_fragment>`)
  }
  const o=new T.Mesh(g,mat)
  o.name='Horizon • plain';o.renderOrder=-21
  return o
}

function box(){
  // Four walls and a roof. x and z run from -.5 to .5 and y from 0 to 1.
  const p=[],n=[],index=[]
  for(const [a,b] of [[1,0],[0,1],[-1,0],[0,-1]]){
    const at=p.length/3
    for(const [s,y] of [[-.5,0],[.5,0],[.5,1],[-.5,1]]){p.push(a/2-b*s,y,b/2+a*s);n.push(a,0,b)}
    index.push(at,at+2,at+1,at,at+3,at+2)
  }
  const at=p.length/3
  p.push(-.5,1,-.5,.5,1,-.5,.5,1,.5,-.5,1,.5);n.push(...[0,1,0,0,1,0,0,1,0,0,1,0])
  index.push(at,at+2,at+1,at,at+3,at+2)
  return {p,n,index}
}
function skyline(w,{towers}){
  const [,,,,wide,deep,high,turn,look]=towers
  const p=spots(towers,w.survey.datum)
  let all=[...wide.keys()]
  // Phones and the lower settings make do with the taller ones.
  if(w.textures!=='full')all=all.filter(i=>high[i]>(standalone?30:22))
  // In bands from south to north, so that those behind the camera are left out.
  const bands=new Map()
  for(const i of all){
    const k=Math.floor(p[3*i+2]/5000)
    if(!bands.has(k))bands.set(k,[])
    bands.get(k).push(i)
  }
  const mat=facades(w)
  return [...bands.values()].map(keep=>{
    const g=new T.InstancedBufferGeometry(),{p:corner,n,index}=box()
    g.setAttribute('position',new T.Float32BufferAttribute(corner,3))
    g.setAttribute('normal',new T.Float32BufferAttribute(n,3))
    g.setIndex(index)
    g.setAttribute('place',new T.InstancedBufferAttribute(Float32Array.from(keep.flatMap(i=>[p[3*i],p[3*i+1],p[3*i+2]])),3))
    g.setAttribute('size',new T.InstancedBufferAttribute(Uint8Array.from(keep.flatMap(i=>[wide[i],high[i],deep[i],turn[i]])),4))
    g.setAttribute('look',new T.InstancedBufferAttribute(Uint8Array.from(keep.map(i=>look[i])),1))
    g.instanceCount=keep.length
    g.boundingSphere=sphere(keep.flatMap(i=>[p[3*i],p[3*i+1],p[3*i+2]]))
    g.boundingSphere.radius+=200
    const o=new T.Mesh(g,mat)
    o.name='Horizon • towers';o.renderOrder=-20
    o.userData.distant=-Infinity
    return o
  })
}
function facades(w){
  const mat=new T.MeshLambertMaterial()
  mat.onBeforeCompile=shader=>{
    air(shader,w)
    shader.uniforms.street={value:w.climate.street||0}
    shader.vertexShader='attribute vec3 place;attribute vec4 size;attribute float look;varying vec3 vWall;varying vec3 vSort;\n'+shader.vertexShader
      .replace('#include <beginnormal_vertex>',`
        float turn=size.w*.0122718,ct=cos(turn),st=sin(turn);
        vec3 objectNormal=vec3(normal.x*ct-normal.z*st,normal.y,normal.x*st+normal.z*ct);`)
      .replace('#include <begin_vertex>',`
        vec3 shape=position*size.xyz;
        vec3 transformed=place+vec3(shape.x*ct-shape.z*st,shape.y,shape.x*st+shape.z*ct);
        vWall=vec3(abs(normal.x)>.5?shape.z:shape.x,normal.y>.5?shape.z:shape.y,normal.y);
        vSort=vec3(floor(look/32.),mod(look,32.)/31.,fract(sin(dot(place.xz,vec2(.0127,.0311)))*437.5));`)
    shader.fragmentShader='uniform float street;varying vec3 vWall;varying vec3 vSort;\nfloat pick(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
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
        float lit=mix(step(.66,block)*.42,step(.73,pick(floor(cell)+vSort.z*91.)),sharp)*pane*(.35+vSort.z);`)
      .replace('#include <opaque_fragment>',`outgoingLight+=lit*street*mix(vec3(1.5,.92,.46),vec3(1.2,1.15,1.),fract(vSort.z*7.));
        #include <opaque_fragment>`)
  }
  return mat
}

function lamps(w,{lights}){
  const g=new T.BufferGeometry(),p=spots(lights,w.survey.datum)
  g.setAttribute('position',new T.BufferAttribute(p,3))
  g.setAttribute('look',new T.BufferAttribute(lights[4],1))
  g.boundingSphere=sphere(p)
  const mat=new T.ShaderMaterial({
    uniforms:{airReach:airUniform(w.climate),power:{value:w.climate.street},pixels:{value:1080}},
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`${airGLSL}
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
      }`,
    fragmentShader:`
      varying vec3 vLight;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        gl_FragColor=vec4(vLight*smoothstep(1.,.1,dot(p,p)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  const o=new T.Points(g,mat),size=new T.Vector2()
  o.name='Horizon • lights'
  o.onBeforeRender=r=>{
    const target=r.getRenderTarget()
    mat.uniforms.pixels.value=target?target.height:r.getDrawingBufferSize(size).y
    mat.uniformsNeedUpdate=true
  }
  return o
}

export function drawHorizon(w){
  const {horizon}=w.survey
  if(!horizon)return
  w.put(plain(w,horizon),horizonRange,true)
  for(const o of skyline(w,horizon))w.put(o,horizonRange,true)
  if(horizon.lights)w.put(lamps(w,horizon),horizonRange,true)
  w.survey.horizon={land:horizon.land}
}
