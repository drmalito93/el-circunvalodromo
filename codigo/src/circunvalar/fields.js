import * as T from 'three'
import {geometry,clamp,smooth,random,color,noise,point,TAU} from '../world/core.js'
import {plantBatch} from '../world/plantVisibility.js'
import {vergeMaterial,clump} from '../world/meadow.js'
import {receiveLamps} from '../world/lamps.js'
import {shadeCanopy} from '../world/canopy.js'
import {pocket} from '../phone.js'
import {openSides} from './orillas.js'

// What grows on the hills, in squares of 4 m, from the aerial photographs and
// four years of Sentinel-2: tools/circunvalar/cobertura.py. Columns run
// towards -x and rows towards -z. From 16 on it is a crop: its kind in the
// high half of the byte and the bearing of its rows, in 16ths of a half turn,
// in the low one. A lawn is grass in town: mown, and without cattle.
export const coverMap={x:1457.4,z:10800.4,step:4,nx:4960,nz:5934}
export const land={pasture:0,wood:1,moor:2,bare:3,water:4,lawn:5,potato:16,onion:32,ploughed:48}
const {step}=coverMap
// Metres between rows. The ground is drawn with the same ones.
const rows={16:1.1,32:.85,48:1}

export function readCover(buffer,area=coverMap){
  const {x:x0,z:z0,nx,nz}=area,data=new Uint8Array(buffer)
  if(data.length!==nx*nz)throw Error('Missing land cover')
  const cover=(x,z)=>{
    const i=Math.floor((x0-x)/step),j=Math.floor((z0-z)/step)
    return i<0||j<0||i>=nx||j>=nz?land.wood:data[i+j*nx]
  }
  cover.data=data
  cover.area=area
  return cover
}

// The part of the map around a stage, for the graphics card.
function coverTexture(w){
  const {cover,route}=w.survey,[west,east,south,north]=route.bounds,{x:x0,z:z0,nx,nz}=cover.area,margin=2200
  const i0=clamp(Math.floor((x0-east-margin)/step),0,nx-1),i1=clamp(Math.ceil((x0-west+margin)/step),i0+1,nx)
  const j0=clamp(Math.floor((z0-north-margin)/step),0,nz-1),j1=clamp(Math.ceil((z0-south+margin)/step),j0+1,nz)
  const width=i1-i0,height=j1-j0,part=new Uint8Array(width*height*2).fill(255)
  for(let j=0;j<height;j++)for(let i=0;i<width;i++)part[2*(i+j*width)]=cover.data[i+i0+(j+j0)*nx]
  // Second channel: how far the edge of the asphalt is, in eighths of a metre.
  const {track}=w,half=track.width/2,around=Math.ceil((half+30)/step)
  for(let s=-400;s<track.length+400;s+=2){
    const q=track.sample(s),i=Math.floor((x0-q.x)/step)-i0,j=Math.floor((z0-q.z)/step)-j0
    for(let b=j-around;b<=j+around;b++)for(let a=i-around;a<=i+around;a++){
      if(a<0||b<0||a>=width||b>=height)continue
      const d=Math.hypot(x0-(a+i0+.5)*step-q.x,z0-(b+j0+.5)*step-q.z),k=2*(a+b*width)+1
      part[k]=Math.min(part[k],Math.max(0,Math.round((d-half+1)*8)))
    }
  }
  const map=new T.DataTexture(part,width,height,T.RGFormat)
  map.unpackAlignment=1
  map.needsUpdate=true
  map.name='Land cover'
  return {map,corner:new T.Vector2(x0-i0*step,z0-j0*step)}
}
function speckle(){
  const r=random(4177),data=new Uint8Array(65536).map(()=>r()*256)
  const map=new T.DataTexture(data,256,256,T.RedFormat)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.magFilter=map.minFilter=T.LinearFilter
  map.needsUpdate=true
  return map
}

/** The descent from Las Monas to Bogota at sunset stays as it was: it is liked as it is. */
export const keepsLook=w=>!!w.track.settled&&w.track.land!=='septima'

// The photographs from the air have a pixel per metre, or one every four. Up
// close they only tint grass, tussocks, leaf litter and furrows, which are
// drawn here. Far away the photograph takes over. `where` is one of the
// photographs, 'near' or 'remote', or else the condition under which a strip
// beside the road takes on the same ground, so that no seam shows.
export function shadeLand(shader,w,where,anchor='#include <map_fragment>'){
  const photograph=where==='near'||where==='remote'
  // The roads compared with photographs since: their pasture is a yellowish
  // green, of long and short patches. The sky already lends it enough blue.
  // The crews of the Autopista Norte keep its median and verges green.
  const green=w.track.land==='tocancipa'
  const fresh=!w.track.settled&&!w.track.grazed
  const city=w.track.land==='septima'
  // Past Las Monas the verges are damp and green, and bare earth is dark brown.
  const wild=w.track.wild,lush=wild||w.track.worn
  const own=w.landTextures??={...coverTexture(w),grain:speckle()}
  Object.assign(shader.uniforms,{
    landCover:{value:own.map},landCorner:{value:own.corner},landGrain:{value:own.grain},
    blades:{value:w.texture('/ground/leafy_grass_diff.webp')},hay:{value:w.texture('/ground/withered_grass_diff.webp')}
  })
  shader.fragmentShader=`
    uniform sampler2D landCover,landGrain,blades,hay;
    uniform vec2 landCorner;
    float speck(vec2 p){vec2 k=floor(p),f=fract(p);return texture2D(landGrain,(k+.5+f*f*(3.-2.*f))/256.).r;}
    float grey(vec3 c){return dot(c,vec3(.25,.62,.13));}
  `+shader.fragmentShader.replace(anchor,`
    ${photograph?'':`${anchor}
    if(${where}){`}
    vec2 spot=(cameraPosition-vViewPosition*mat3(viewMatrix)).xz;
    float away=length(vViewPosition);
    float broad=speck(spot*.017),patches=speck(spot*.09+7.),tuft=speck(spot*.62),fine=speck(spot*2.3);
    // Which squares lie around this point. Their edges wander a little.
    vec2 at=(landCorner-spot)/${step.toFixed(1)}-.5+(vec2(speck(spot*.31),speck(spot.yx*.31+40.))-.5)*1.3;
    ivec2 cell=ivec2(floor(at)),last=textureSize(landCover,0)-1;
    vec2 mixing=smoothstep(.15,.85,fract(at));
    float wood=0.,moor=0.,bare=0.,crop=0.,lawn=0.,sown=0.,most=0.,margin=0.;
    vec2 bed=(landCorner-spot)/${step.toFixed(1)}-.5;ivec2 under=ivec2(floor(bed));bed=fract(bed);
    for(int k=0;k<4;k++){
      ivec2 o=ivec2(k&1,k>>1);
      float share=(o.x==1?mixing.x:1.-mixing.x)*(o.y==1?mixing.y:1.-mixing.y);
      float code=floor(texelFetch(landCover,clamp(cell+o,ivec2(0),last),0).r*255.+.5);
      margin+=(o.x==1?bed.x:1.-bed.x)*(o.y==1?bed.y:1.-bed.y)*texelFetch(landCover,clamp(under+o,ivec2(0),last),0).g*31.875;
      if(code>15.){crop+=share;if(share>most){most=share;sown=code;}}
      else if(code==1.)wood+=share;
      else if(code==2.)moor+=share;
      else if(code==5.)lawn+=share;
      else if(code>2.)bare+=share;
    }
    ${photograph?`vec3 photo=texture2D(map,vMapUv).rgb,wide=textureLod(map,vMapUv,${where==='remote'?'2.':'3.5'}).rgb;`:'vec3 wide=vec3(.055);'}
    float tone=clamp(grey(wide)/.055,.55,${fresh?'1.12':'1.7'});
    float leaf=grey(texture2D(blades,spot*.41).rgb)*5.2,leafFar=grey(texture2D(blades,spot*.057+.3).rgb)*5.2;
    float straw=grey(texture2D(hay,spot*.36).rgb)*2.9,strawFar=grey(texture2D(hay,spot*.049).rgb)*2.9;
    float near=1.-smoothstep(18.,95.,away),middle=1.-smoothstep(140.,620.,away);
    float grass=mix(mix(1.,leafFar,.55*middle),leaf*leaf*.95+.05,near*.8);
    float dry=mix(mix(1.,strawFar,.6*middle),straw,near*.75);
    // Grazed meadow: short, with ranker clumps where the cattle leave it.
    vec3 meadow=mix(vec3(.052,.083,.017),vec3(.098,.112,.03),clamp(1.5*broad+.5*patches-.55,0.,1.));
    ${w.track.grazed?'meadow*=mix('+(green?'vec3(.95,.95,.5),vec3(1.12,1.,1.3)':'vec3(1.2,1.,.42),vec3(1.3,1.,1.5)')+',smoothstep(.35,.75,speck(spot*.03+3.)));':''}
    ${fresh?'meadow*=mix(vec3(.82,.77,.24),vec3(.62,.69,.2),smoothstep(.3,.7,.65*speck(spot*.033+3.)+.35*speck(spot*.19)));':''}
    meadow*=grass*(.82+.36*patches)*(1.-.3*middle*smoothstep(.62,.86,tuft));
    ${keepsLook(w)?'':`
    // The road crews mow the first metres of the verge: bright short grass in
    // blotches, that dries to straw and dust where the wheels and the heat reach it.
    margin-=1.;
    float cut=1.-smoothstep(4.5,8.5,margin+5.*(speck(spot*.13+21.)-.5));
    vec3 mowed=mix(${city?'vec3(.07,.096,.023),vec3(.103,.122,.032)':'vec3(.088,.097,.022),vec3(.128,.122,.034)'},smoothstep(.3,.75,.6*speck(spot*.11+60.)+.4*tuft));
    mowed=mix(mowed,vec3(.142,.112,.046),smoothstep(.55,.75,1.05-margin*.3+.7*(tuft-.5)+.55*(patches-.5))*${city?'.35':green?'.45':lush?'.3':'.85'});
    ${green?'mowed*=vec3(.74,.76,.8);':lush?'mowed*=vec3(.6,.68,.7);':''}
    ${w.track.grazed?'mowed=mix(mowed,vec3(.168,.128,.058),'+(green?.2:.62)+'*smoothstep(.3,.6,.5*patches+.3*tuft+.35-margin*.05));':''}
    mowed=mix(mowed,vec3(.137,.116,.042),${city?'.3':green?'.35':lush?'.25':'.7'}*smoothstep(.62,.84,.6*patches+.4*speck(spot*.27+11.)));
    ${city?'':`// The lawns of the Parque Nacional stay green up to the asphalt.
    mowed=mix(mowed,mix(vec3(.05,.078,.017),vec3(.083,.106,.026),smoothstep(.3,.75,.5*patches+.5*tuft)),.8*lawn);`}
    mowed*=${city?'1.55':'1.12'};
    ${city?'moor*=1.-cut;wood*=1.-.85*cut;':''}
    meadow=mix(meadow,mowed*(.35+.65*grass)*(.85+.3*fine),cut);
    bare*=1.-.75*cut;tone=mix(tone,1.,cut);
    ${w.canopy?`
    // Little grass grows right under the trees: dark earth with last year's leaves.
    float roof=texture2D(canopyCover,(spot-canopyFrame.xy)*canopyFrame.zw).r;
    vec3 floorTone=mix(vec3(.062,.046,.027),vec3(.13,.096,.052),smoothstep(.25,.8,.55*fine+.45*tuft))*(.5+.5*grass);
    meadow=mix(meadow,floorTone,.8*smoothstep(.5,.78,roof+.35*(patches-.5)+.2*(tuft-.5)));`:''}`}
    // Tussock grass of the páramo, yellow above and dark in between.
    float clumps=mix(.55,smoothstep(.25,.72,.6*tuft+.4*fine),middle);
    vec3 tussock=mix(vec3(.066,.066,.024),mix(vec3(.205,.168,.062),vec3(.16,.15,.055),patches),clumps)*dry*(.8+.4*broad);
    ${w.track.scrub||wild?`// Above Guasca and Choachí low olive scrub closes over the tussocks.
    float bush=smoothstep(.36,.6,.5*speck(spot*.3+11.)+.5*speck(spot*.71+2.));
    tussock=mix(tussock,mix(vec3(.02,.028,.01),vec3(.088,.092,.036),bush)*mix(1.,grass,.6)*(.7+.6*broad),.5+.45*smoothstep(.3,.5,patches));`:''}
    vec3 litter=mix(vec3(.034,.05,.016),vec3(.066,.076,.027),patches)*grass*(.7+.6*tuft)${fresh?'*vec3(.85,.8,.45)':''};
    vec3 field=meadow;
    if(sown>0.&&${photograph}){
      float kind=floor(sown/16.),angle=(sown-16.*kind)*${(Math.PI/16).toFixed(7)};
      float gauge=kind<1.5?${rows[16].toFixed(2)}:kind<2.5?${rows[32].toFixed(2)}:${rows[48].toFixed(2)};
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
    ground+=bare*${w.track.settled?'mix(wide,vec3(.13,.115,.09),.45)':wild?'mix(meadow,vec3(.085,.06,.036),.35+.45*smoothstep(.4,.7,patches))':fresh?'mix(meadow*1.15,vec3(.15,.112,.052),.25+.5*smoothstep(.45,.7,patches))':'mix(wide,vec3(.165,.125,.075),.62)'}*(.7+.6*mix(1.,straw,near*.7));
    // The photograph varies from slope to slope. Its hue is less reliable.
    ground*=mix(tone,1.,.35*crop+.3*moor);
    ${photograph?`ground=mix(ground,ground*wide/max(.012,grey(wide)),${fresh?'.08':'.22'}${keepsLook(w)?'':'*(1.-cut)'});`:''}
    ${photograph?`float grit=.8+.26*patches+.3*speck(spot*.21);
    diffuseColor.rgb*=mix(photo*1.75*grit,ground*${groundGain.toFixed(2)},1.-smoothstep(420.,1500.,away)*${fresh?'.92':'.8'});`:`diffuseColor.rgb=mix(diffuseColor.rgb,ground*${groundGain.toFixed(2)},${keepsLook(w)?'.8':'1.'});
    }`}
  `)
}
const groundGain=1.85

// Cuttings beside the road. The bare patches were flat pictures with straight
// edges, stretched down the slope. Here the steepness of the ground and a noise
// decide where the earth shows, across those edges, and the strata are drawn
// upright from both sides. `earth` and `turf` are conditions of the shader.
// Call it after shadeLand, whose noise it shares.
export function shadeCuttings(shader,w,earth,turf){
  shader.uniforms.strata={value:w.texture('/ground/cliff_side_diff.webp')}
  shader.fragmentShader='uniform sampler2D strata;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
    if(${earth}||${turf}){
      vec3 at=cameraPosition-vViewPosition*mat3(viewMatrix);
      vec3 face=abs(normalize(cross(dFdx(at),dFdy(at))));
      ${w.track.wild?`// The smooth normal hides the triangles of the slope.
      face=abs(normalize(mix(face,abs(normalize(vNormal)*mat3(viewMatrix)),.8)));`:''}
      float steep=1.-face.y;
      vec2 along=vec2(at.x+at.z,at.y*1.7);
      float ragged=.5*speck(along*.16+9.)+.32*speck(along*.61)+.18*speck(along*2.1)-.5;
      bool dug=${earth};
      float shown=dug?smoothstep(.36,.5,.6+.5*(steep-.3)+1.3*ragged):smoothstep(.5,.62,1.5*steep-.1+1.2*ragged);
      if(dug||shown>0.){
        float wide=.17,turn=face.x/max(.001,face.x+face.z);
        vec3 rock=mix(texture2D(strata,at.xy*wide).rgb,texture2D(strata,at.zy*wide).rgb,smoothstep(.35,.65,turn));
        rock=mix(rock,vec3(grey(rock)),.58)*mix(vec3(1.02,1.,.93),vec3(1.32,1.27,1.14),speck(along*.07));
        ${w.track.scrub?`// Dark wet sandstone, with moss and ferns hanging over it.
        rock=mix(vec3(grey(rock))*vec3(1.55,1.52,1.4),vec3(.045,.06,.02)*(.5+3.*grey(texture2D(blades,along*.4).rgb)),.9*smoothstep(.42,.62,.6*speck(along*vec2(.33,.14)+31.)+.4*speck(along*.8)));`:''}
        ${w.track.land==='septima'?`// Blasted brown rock, dry and dusty.
        rock*=vec3(1.75,1.62,1.42);`:''}
        ${w.track.wild?`// Bedded grey sandstone with ochre stains, and moss in the joints.
        rock=mix(vec3(grey(rock))*mix(vec3(1.3,1.22,1.05),vec3(1.6,1.28,.82),smoothstep(.5,.75,speck(along*vec2(.11,.35)+17.))),vec3(.04,.055,.018)*(.5+3.*grey(texture2D(blades,along*.4).rgb)),.85*smoothstep(.5,.68,.6*speck(along*vec2(.33,.14)+31.)+.4*speck(along*.8)));`:''}
        ${w.track.wild?`// Below the rock the cuttings are bare brown earth with roots and dead leaves.
        rock=mix(mix(vec3(.15,.105,.066),vec3(.085,.06,.037),speck(along*.9))*(.45+2.6*grey(texture2D(hay,along*.3).rgb)),rock,smoothstep(.34,.5,steep+.5*(speck(along*.12+51.)-.5)));`:''}
        if(dug)diffuseColor.rgb=${w.track.wild?'mix(vec3(.05,.052,.02),vec3(.082,.058,.034),speck(at.xz*.4))':'mix(vec3(.074,.066,.028),vec3(.118,.1,.05),speck(at.xz*.4))'}*${groundGain.toFixed(2)}
          *(.35+3.4*grey(texture2D(blades,along*.4).rgb));
        diffuseColor.rgb=mix(diffuseColor.rgb,rock,shown);
      }
    }
    #include <color_fragment>`)
}

// --- Plants -----------------------------------------------------------------

const leafy=(w,name)=>{
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  mat.onBeforeCompile=shader=>{
    receiveLamps(shader,w)
    shadeCanopy(shader,w)
    // Thin leaves are lit from both sides.
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
      #include <normal_fragment_begin>
      normal=normalize(mix((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal,.45));`)
  }
  mat.customProgramCacheKey=()=>'hill-crops-'+name
  return mat
}
// A stretch of row, a metre and a half along x. The potato is a low bush of
// broad leaves, in flower here and there.
function potatoes(){
  const r=random(911),pos=[],col=[],idx=[]
  const leaf=(x,y,z,a,length,lift,wide,shade)=>{
    const dx=Math.cos(a),dz=Math.sin(a),k=pos.length/3,mid=.55
    pos.push(x,y,z,x+dx*length*mid-dz*wide,y+lift*.9,z+dz*length*mid+dx*wide,x+dx*length,y+lift*.72,z+dz*length,
      x+dx*length*mid+dz*wide,y+lift*.9,z+dz*length*mid-dx*wide)
    for(const s of [.42,1,1.12,1])col.push(.082*s*shade,.142*s*shade,.036*s*shade)
    idx.push(k,k+1,k+2,k,k+2,k+3)
  }
  for(let p=0;p<4;p++){
    const x=-.56+.375*p+.06*(r()-.5),z=.07*(r()-.5),turn=r()*TAU
    for(let i=0;i<10;i++){
      const a=turn+i*2.4,level=i/10,out=.15*(1-level)
      leaf(x+out*Math.cos(a),.05+.34*level,z+out*Math.sin(a),a+.5*(r()-.5),.17+.08*r(),.04+.1*r(),.052+.018*r(),.55+.6*level+.3*r())
    }
    if(p%2){
      const k=pos.length/3,y=.47+.05*r()
      pos.push(x-.035,y,z,x+.035,y,z-.02,x,y+.03,z+.05)
      for(let i=0;i<3;i++)col.push(.62,.55,.68)
      idx.push(k,k+1,k+2)
    }
  }
  return geometry(pos,idx,col)
}
// Long onion, cebolla junca: sheaves of upright bluish tubes.
function onions(){
  const r=random(377),pos=[],col=[],idx=[]
  for(let p=0;p<6;p++){
    const x=-.62+.25*p+.05*(r()-.5),z=.06*(r()-.5)
    for(let i=0;i<4;i++){
      const a=i*2.4+r(),lean=.05+.17*r(),h=.42+.2*r(),dx=Math.cos(a),dz=Math.sin(a),k=pos.length/3,wide=.021
      pos.push(x-dz*wide,0,z+dx*wide,x+dz*wide,0,z-dx*wide,x+dx*lean*.45-dz*wide,h*.6,z+dz*lean*.45+dx*wide,
        x+dx*lean*.45+dz*wide,h*.6,z+dz*lean*.45-dx*wide,x+dx*lean,h,z+dz*lean)
      for(const [a,b,c] of [[.24,.28,.17],[.24,.28,.17],[.1,.18,.085],[.1,.18,.085],[.14,.22,.095]])col.push(a,b,c)
      idx.push(k,k+1,k+2,k+2,k+1,k+3,k+2,k+3,k+4)
    }
  }
  return geometry(pos,idx,col)
}
const cropReach=112
function crops(w,free){
  const {cover}=w.survey,r=random(5521)
  const batch={16:plantBatch(w,potatoes(),leafy(w,'potato'),78,24),32:plantBatch(w,onions(),leafy(w,'onion'),78,24)}
  eachSquare(w,cropReach,(x,z)=>{
    const code=cover(x,z),kind=code&240
    if(kind!==16&&kind!==32)return
    const angle=(code&15)*Math.PI/16,co=Math.cos(angle),si=Math.sin(angle),gauge=rows[kind],long=1.5
    // Rows and stretches keep to one lattice over the whole field.
    const u=x*co+z*si,v=z*co-x*si
    for(let i=Math.floor((u-3)/long);i<=(u+3)/long;i++)for(let j=Math.floor((v-3)/gauge);j<=(v+3)/gauge;j++){
      const a=(i+.5)*long,b=(j+.5)*gauge,px=a*co-b*si,pz=a*si+b*co
      if(Math.abs(px-x)>=2||Math.abs(pz-z)>=2||r()<.07||!free(px,pz,1.6))continue
      const h=w.ground(px,pz),rise=(w.ground(px+co*.7,pz+si*.7)-w.ground(px-co*.7,pz-si*.7))/1.4
      if(Math.abs(rise)>.9)continue
      const size=(.85+.3*noise(px*.06,pz*.06))*(.86+.28*r())
      batch[kind].add(px,h-.03,pz,0,r()<.5?-angle:Math.PI-angle,0,1,size,.9+.2*r(),color(0xffffff,.8+.4*r()))
      if(Math.abs(rise)>.03)lean(batch[kind],rise,px,pz)
    }
  })
  for(const k in batch)batch[k].finish(null)
}
// Tilt the last plant added along its own x axis, to follow the slope.
function lean(batch,rise,x,z){
  const b=batch.buckets.get(Math.floor(x/batch.chunk)*10000+Math.floor(z/batch.chunk))
  if(!b)return
  const at=b.m.length-16
  if(Math.abs(b.m[at+12]-x)>.01)return
  // The matrix points along the row or against it.
  b.m[at+1]=rise*(b.along??1)
}

// Every square of the land cover near the road, with its
// distance to it. Worked out once per stage.
const farthest=262
function squares({route,cover}){
  const {x:x0,z:z0}=cover.area,[west,east,south,north]=route.bounds,cells=Math.ceil(farthest/step)
  const i0=Math.floor((x0-east)/step)-cells,j0=Math.floor((z0-north)/step)-cells
  const width=Math.floor((x0-west)/step)+cells+1-i0,height=Math.floor((z0-south)/step)+cells+1-j0
  const near=new Float32Array(width*height).fill(farthest**2)
  for(const [sx,sz] of route.spots){
    const ci=Math.floor((x0-sx)/step)-i0,cj=Math.floor((z0-sz)/step)-j0
    for(let j=cj-cells;j<=cj+cells;j++){
      const dz=(z0-(j+j0+.5)*step-sz)**2
      for(let i=ci-cells,k=i+j*width;i<=ci+cells;i++,k++){
        const d=dz+(x0-(i+i0+.5)*step-sx)**2
        if(d<near[k])near[k]=d
      }
    }
  }
  const list=[]
  for(let k=0;k<near.length;k++)if(near[k]<farthest**2)list.push(x0-(k%width+i0+.5)*step,z0-(Math.floor(k/width)+j0+.5)*step,Math.sqrt(near[k]))
  return Float32Array.from(list)
}
export function eachSquare(w,reach,visit){
  const list=w.survey.squares??=squares(w.survey)
  for(let k=0;k<list.length;k+=3)if(list[k+2]<reach)visit(list[k],list[k+1],list[k+2])
}
/** Whether something may stand at a place: off the road and its verge, off other roads and yards. */
function clearing(w){
  return (x,z,gap)=>{
    if(!w.survey.green(x,z))return false
    const near=w.nearest(x,z)
    return near.d>w.track.edge(near.s,near.lateral)+gap
  }
}

function sward(w,free){
  const {cover}=w.survey,r=random(90417),eaten=w.track.grazed||w.track.worn
  const blades=plantBatch(w,clump(),vergeMaterial(w),118,40)
  const fresh=color(0xc3dc7a),rank=color(0x97bd5c),straw=color(0xfff3b8,1.75),gold=color(0xf6dc8a,1.6)
  eachSquare(w,78,(x,z)=>{
    const code=cover(x,z),moor=code===land.moor,city=w.track.land==='septima',lawn=code===land.lawn||(city||eaten)&&code===land.pasture
    if(code>1&&!moor&&!lawn)return
    const count=moor?5:lawn?3:code?1:5
    for(let i=0;i<count;i++){
      const px=x+4*r()-2,pz=z+4*r()-2,thick=noise(px*.11,pz*.11),old=noise(px*.031+9,pz*.031)
      // Cattle leave the ranker clumps, and nothing of the rest stands up.
      if(eaten&&!moor&&thick<.7)continue
      // The city mows its medians and verges.
      if(thick<(city?.86:code===land.lawn?.8:0))continue
      if(r()>(moor?.62+.5*thick:.12+.95*thick)||!free(px,pz,3.2))continue
      const h=moor?.42+.42*r()*thick+.2*thick:(.14+.34*thick*thick+.12*r())*(lawn?.55:1)*(eaten&&!moor?.8:1)
      const width=moor?.55+.5*r():(.5+.55*r())*(eaten?.4:1)
      const tint=moor?straw.clone().lerp(gold,r()):fresh.clone().lerp(rank,thick).lerp(straw,.2*smooth(.55,.9,old))
      if(eaten&&!moor)tint.lerp(straw,.3)
      blades.add(px,w.ground(px,pz)-.06*h,pz,0,r()*TAU,0,width,h,width,tint.multiplyScalar(.72+.5*r()),1)
    }
  })
  blades.finish(clump(true))
}

// --- Trees and shrubs, handed to the woodland --------------------------------

// Where the photographs show a hedge or a thicket against the road, and on what
// share of both sides. The páramo in between stays open.
const hedged={CAL:[[0,6568,.5]],VER:[[3130,3430,.2],[3540,3740,.25],[4600,4740,.5],[4930,5160,.15],[9230,9340,.3],[9450,9660,.3],[0,10831,.85]],CHO:[[0,9000,.5],[9000,14900,.8],[14900,18600,.6],[18600,37342,.75]],
  LCG:[[600,2400,.3],[2400,8900,.55],[11000,29000,.4],[29000,35000,.65]],
  NOR:[[2500,18500,.4],[18500,31000,.5],[31000,39280,.4],[39280,43400,.9]]}
function thickets(w,plant){
  const {cover}=w.survey,{roadAt,settled}=w.track
  if(!roadAt||settled)return
  const r=random(40813)
  eachSquare(w,48,(x,z)=>{
    const code=cover(x,z)
    if(code>2)return
    // Houses keep their front open, and so do the yards around them.
    const yard=[[9,0],[-9,0],[0,9],[0,-9],[6,6],[-6,6],[6,-6],[-6,-6]].some(([a,b])=>cover(x+a,z+b)===land.bare)
    for(let i=0;i<(pocket?2:4);i++){
      const px=x+4*r()-2,pz=z+4*r()-2,pick=r(),size=r(),kind=r(),wide=r(),shade=r()
      const near=w.nearest(px,pz),off=near.d-w.track.edge(near.s,near.lateral)
      // The road signs stand in the first two metres.
      if(off<2.1||!w.survey.green(px,pz))continue
      // The photographs show this verge mown, and walls, pavements and rails without shrubs in front.
      const [road,at,way]=roadAt(near.s)
      if(road==='NOR'&&off<3||openSides[road]?.some(([a,b,side,reach])=>at>=a&&at<b&&off<reach&&near.lateral*way*side>0))continue
      const share=hedged[road]?.find(([a,b])=>at>=a&&at<b)?.[2]??0
      // Long runs with gaps: the noise is of the place, so every stage that
      // passes by shows the same ones.
      const run=noise(px*.021+5,pz*.021),hedge=!yard&&share>0&&off<7&&run<.2+.6*share
      if(pick>(hedge?.85:code===land.wood?(off<14?.17:.06):road==='VER'&&code===land.moor?.05:0))continue
      const tall=hedge?1.7+2.1*size:.9+1.8*size
      plant({x:px,z:pz},kind<.5?14:7,Math.min(tall,.9+1.1*off),// Slim enough next to the road to keep off it.
        Math.min(tall*(1+.5*wide),1.75*off-.5),
        color(kind<.3?0x8a9444:kind<.7?0x7f913c:0x68803c,(w.track.wild?.62:.9)+.6*shade))
    }
  })
}

/** Woods past the surveyed ones beside the road, and shrubs over pasture and páramo. */
export function hillWoods(w,plant){
  const {cover}=w.survey,r=random(22061),brush=w.track.scrub||w.track.wild
  const wood=(x,z)=>cover(x,z)===land.wood
  eachSquare(w,farthest,(x,z,d)=>{
    const code=cover(x,z)
    if(code===land.wood&&r()<(d>96?.2:d>28?.09:0)){
      const px=x+4*r()-2,pz=z+4*r()-2,stand=noise(px*.017,pz*.019)
      const inner=wood(x+8,z)&&wood(x-8,z)&&wood(x,z+8)&&wood(x,z-8)
      const pine=stand>.68,h=(inner?6.5+7*r()+5*stand:3.4+4.5*r())*(pine?1.25:1)
      const kind=pine?(r()<.7?1:2):[4,6,12,4][Math.floor(4*r())]
      plant({x:px,z:pz},kind,h,h*(pine?.8:.85+.5*r()),color(pine?0x4a5d45:stand>.5?0x5b6d3d:0x53674a,.72+.5*r()))
      return
    }
    if(d>135||code>2||code===land.wood)return
    // Shrubs gather along hedges and in hollows, and stay thin in between.
    const edge=wood(x+4,z)||wood(x-4,z)||wood(x,z+4)||wood(x,z-4),group=noise(x*.043,z*.047)
    if(r()>(edge?.3:code===land.moor?(brush?.16+.14*group:.05+.1*group):.004+.05*smooth(.62,.86,group)))return
    const px=x+4*r()-2,pz=z+4*r()-2
    if(!w.survey.green(px,pz)||w.nearest(px,pz).d<w.track.width/2+4)return
    const h=code===land.moor?(brush?.9+1.9*r():.6+1.1*r()):.9+(edge?2:1.3)*r()
    plant({x:px,z:pz},r()<.5?14:7,h,h*(1+.5*r()),color(code===land.moor?(brush?0x66733c:0x7c7f45):r()<.4?0x6f8038:0x5a7033,.72+.5*r()))
  })
  // Last, so that everything above keeps its place and shape.
  thickets(w,plant)
}

// --- Cattle -----------------------------------------------------------------

/** Where the herds stand. Small groups on open, gentle pasture, off the verge. */
export function planHerd(w){
  const {cover}=w.survey,r=random(1954),list=[],groups=[],open=[]
  eachSquare(w,150,(x,z)=>{if(cover(x,z)===land.pasture)open.push([x,z])})
  const free=clearing(w),meadow=(x,z,d)=>[[d,0],[-d,0],[0,d],[0,-d]].every(([a,b])=>cover(x+a,z+b)===land.pasture)
  const gentle=(x,z)=>Math.hypot(w.ground(x+2,z)-w.ground(x-2,z),w.ground(x,z+2)-w.ground(x,z-2))/4<.3
  for(let tries=0;tries<open.length*.5&&groups.length<w.track.length/260;tries++){
    const [x,z]=open[Math.floor(r()*open.length)]
    if(!meadow(x,z,8)||!meadow(x,z,14)||!gentle(x,z)||w.nearest(x,z).d<17)continue
    if(groups.some(([a,b])=>(a-x)**2+(b-z)**2<150**2))continue
    groups.push([x,z])
    const count=4+Math.floor(r()*7),bearing=r()*TAU
    for(let i=0,k=0;i<count&&k<60;k++){
      const a=r()*TAU,d=26*Math.sqrt(r()),px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d
      if(cover(px,pz)!==land.pasture||!free(px,pz,8)||!gentle(px,pz))continue
      if(list.some(c=>(c.x-px)**2+(c.z-pz)**2<3.4**2))continue
      const pose=r(),calf=r()<.13
      // A herd mostly grazes the same way.
      list.push({x:px,z:pz,y:w.ground(px,pz),a:bearing+(r()-.5)*(r()<.7?1.3:6),pose:pose<.6?'grazing':pose<.82?'standing':'lying',size:(calf?.6:.95)+.1*r()})
      i++
    }
  }
  return list
}

// Holstein cow, nose along +x and hoofs at zero. Tubes with elliptical rings
// make up the trunk, neck, head and legs.
function cow(pose){
  const pos=[],norm=[],col=[],part=[],idx=[]
  const hide=[1,1,1],lying=pose==='lying',drop=lying?-.62:0
  // Rings: x, y, half height across the path, half width. `sway` marks what moves with the head.
  function tube(rings,z,sides,tone,coat,sway=0,squash=0){
    const start=pos.length/3
    rings.forEach(([x,y,h,wide,side=0],i)=>{
      const a=rings[Math.max(0,i-1)],b=rings[Math.min(rings.length-1,i+1)]
      const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,tx=(b[0]-a[0])/l,ty=(b[1]-a[1])/l
      for(let k=0;k<sides;k++){
        const t=TAU*k/sides,up=Math.cos(t),out=Math.sin(t)
        // A flat back and a rounder belly.
        const lift=up>0?up*(1-squash*Math.abs(out)*.2):up
        pos.push(x-ty*lift*h,y+tx*lift*h,z+side+out*wide)
        const n=new T.Vector3(-ty*up/Math.max(h,.01),tx*up/Math.max(h,.01),out/Math.max(wide,.01)).normalize()
        norm.push(n.x,n.y,n.z)
        const c=typeof tone==='function'?tone(i,rings.length):tone
        col.push(...c);part.push(coat,sway*Math.min(1,i/2))
      }
    })
    for(let i=0;i<rings.length-1;i++)for(let k=0;k<sides;k++){
      const a=start+i*sides+k,b=start+i*sides+(k+1)%sides
      idx.push(a,b,a+sides,b,b+sides,a+sides)
    }
    for(const [i,flip] of [[0,1],[rings.length-1,0]])for(let k=1;k<sides-1;k++){
      const a=start+i*sides
      idx.push(...flip?[a,a+k+1,a+k]:[a,a+k,a+k+1])
    }
  }
  const y=v=>v+drop
  // Trunk, from the pin bones to the brisket.
  tube([[-1.02,y(1.22),.1,.1],[-.97,y(1.17),.25,.21],[-.78,y(1.1),.35,.29],[-.45,y(1.04),.39,.33],[-.05,y(1),.42,.37],[.32,y(1.02),.4,.34],[.62,y(1.05),.36,.26],[.8,y(1.08),.27,.18]],0,14,hide,1,0,1)
  const face=(i,n)=>i>n-3?[.09,.065,.06]:hide
  if(pose==='grazing'){
    tube([[.62,1.13,.28,.2],[.86,1.02,.23,.15],[1.08,.8,.19,.12],[1.24,.57,.16,.1],[1.31,.44,.13,.09]],0,10,hide,1,.5)
    tube([[1.27,.52,.13,.1],[1.36,.38,.15,.115],[1.42,.24,.115,.09],[1.46,.12,.085,.075],[1.475,.045,.075,.075],[1.48,.02,.04,.05]],0,10,face,1,1)
  }else{
    tube([[.62,y(1.12),.29,.2],[.86,y(1.24),.23,.14],[1.04,y(1.38),.18,.11],[1.16,y(1.47),.15,.1]],0,10,hide,1,.4)
    tube([[1.08,y(1.53),.12,.1],[1.22,y(1.5),.15,.115],[1.38,y(1.41),.115,.09],[1.52,y(1.32),.085,.075],[1.6,y(1.27),.075,.075],[1.625,y(1.255),.04,.05]],0,10,face,1,1)
  }
  const [ex,ey]=pose==='grazing'?[1.24,.53]:[1.12,y(1.55)]
  for(const s of [-1,1]){
    tube([[ex,ey,.02,.03,s*.09],[ex-.02,ey+.01,.055,.02,s*.18],[ex-.04,ey-.01,.05,.015,s*.27],[ex-.05,ey-.02,.01,.01,s*.32]],0,5,[.06,.05,.05],0,1)
  }
  const hoof=(i,n)=>i===n-1?[.05,.04,.035]:[.86,.84,.8]
  if(lying){
    // Legs folded under the body.
    for(const s of [-1,1]){
      tube([[.55,.32,.13,.09,s*.2],[.78,.14,.08,.07,s*.26],[.5,.08,.055,.05,s*.3],[.3,.06,.05,.045,s*.3]],0,7,hoof,0)
      tube([[-.72,.42,.24,.12,s*.22],[-.45,.2,.15,.1,s*.34],[-.7,.09,.07,.06,s*.42],[-.35,.06,.05,.05,s*.44]],0,7,hoof,0)
    }
  }else for(const s of [-1,1]){
    const step=s*.09
    tube([[.56,.92,.17,.1,s*.17],[.57+step*.4,.68,.1,.075,s*.18],[.56+step*.8,.45,.065,.055,s*.18],[.56+step,.2,.045,.042,s*.18],[.58+step,.09,.055,.05,s*.18],[.6+step,0,.07,.06,s*.18]],0,8,hoof,0)
    tube([[-.78,1,.27,.12,s*.19],[-.75,.76,.18,.09,s*.21],[-.84-step*.5,.52,.09,.06,s*.2],[-.82-step,.24,.05,.045,s*.2],[-.79-step,.09,.055,.05,s*.2],[-.77-step,0,.07,.06,s*.2]],0,8,hoof,0)
  }
  if(!lying)tube([[-.7,.72,.1,.12],[-.55,.62,.15,.17],[-.38,.63,.12,.15],[-.22,.7,.05,.07]],0,8,[.62,.38,.33],0)
  tube([[-1.02,y(1.28),.025,.03],[-1.1,y(1.1),.02,.02],[-1.11,y(.8),.018,.018],[-1.1,y(.66),.05,.04],[-1.09,y(lying?.63:.5),.012,.012]],0,5,(i,n)=>i>n-3?[.05,.045,.045]:[.8,.78,.74],0)
  const g=geometry(pos,idx,col,null,norm)
  g.setAttribute('coat',new T.Float32BufferAttribute(part,2))
  return g
}
function coatMaterial(w){
  const mat=new T.MeshLambertMaterial({vertexColors:true})
  const own=w.landTextures?.grain??speckle()
  mat.onBeforeCompile=shader=>{
    receiveLamps(shader,w)
    shadeCanopy(shader,w)
    shader.uniforms.grain={value:own}
    shader.uniforms.herdTime=w.lampUniforms.rainClock
    shader.vertexShader='uniform float herdTime;attribute vec2 coat;varying vec4 vHide;varying float vCoat;\n'+shader.vertexShader
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        float own=fract(dot(instanceMatrix[3].xz,vec2(.137,.311)));
        vHide=vec4(position,own);vCoat=coat.x;
        // They pull at the grass and look around, each in its own time.
        float beat=herdTime*(.7+.5*own)+own*40.;
        transformed.x+=coat.y*.05*sin(beat*.9)*smoothstep(-.2,.6,sin(beat*.21));
        transformed.z+=coat.y*.09*sin(beat*.37);`)
    shader.fragmentShader='uniform sampler2D grain;varying vec4 vHide;varying float vCoat;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        // Black patches on white, no two cows alike.
        vec2 p=vHide.xy*vec2(1.5,1.7)+vec2(vHide.w*211.,sign(vHide.z)*7.+vHide.w*97.);
        vec2 k=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        float patch0=texture2D(grain,(k+.5+f)/256.).r;
        p=p*2.7+31.;k=floor(p);f=fract(p);f=f*f*(3.-2.*f);
        patch0+=.28*(texture2D(grain,(k+.5+f)/256.).r-.5);
        // The two flanks meet along the back.
        float black=smoothstep(.0,.05,patch0-mix(.3,.62,fract(vHide.w*13.7)));
        diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.74,.72,.67),vec3(.017,.015,.015),black*vCoat);
        diffuseColor.rgb*=.62+.38*smoothstep(.1,.85,vHide.y);`)
  }
  mat.customProgramCacheKey=()=>'holstein'
  return mat
}
function drawHerd(w){
  const herd=w.herd
  if(!herd?.length)return
  const mat=coatMaterial(w),cells=new Map(),shapes={},m=new T.Matrix4(),q=new T.Quaternion(),up=new T.Vector3(0,1,0)
  for(const c of herd){
    const key=c.pose+Math.floor(c.x/160)+':'+Math.floor(c.z/160)
    if(!cells.has(key))cells.set(key,[])
    cells.get(key).push(c)
  }
  for(const list of cells.values()){
    const mesh=new T.InstancedMesh(shapes[list[0].pose]??=cow(list[0].pose),mat,list.length)
    mesh.name='Holstein cattle'
    list.forEach((c,i)=>mesh.setMatrixAt(i,m.compose(new T.Vector3(c.x,c.y-.03,c.z),q.setFromAxisAngle(up,-c.a),new T.Vector3(c.size,c.size,c.size))))
    mesh.computeBoundingSphere()
    mesh.castShadow=mesh.receiveShadow=true
    w.put(mesh,620,false,60)
  }
}

export function growFields(w){
  if(!w.survey?.cover)return
  const free=clearing(w)
  sward(w,free)
  crops(w,free)
  drawHerd(w)
}
