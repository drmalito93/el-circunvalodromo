// Short, close grass around the camera: in the meadows and up to the edge of
// the asphalt. The land is one drawn surface, and up close it read as a
// carpet. Blades of real geometry stand on it, with the colour that the
// surface has under each tuft, so that where they end nothing changes.
//
// The tufts are a square of cells that goes along with the camera. Only the
// cells that come into reach are worked out, a few per frame. Those in front
// go to the graphics card in one draw call, with fewer tufts the further away.
// The idea of grass that travels with the car was seen in Trocha Simulator; the
// code is our own.
import * as T from 'three'
import {noise,random,TAU} from '../world/core.js'
import {shadeCanopy} from '../world/canopy.js'
import {receiveLamps} from '../world/lamps.js'
import {detailOf} from '../detail.js'
import {pocket} from '../phone.js'
import {keepsLook,land,shadeLand} from './fields.js'
import {naturalGreens} from './greens.js'

const side=3
// Cells from one end of the square to the other, and tufts in each.
export const lawnDetail={medium:[22,40],high:[30,76],ultra:[40,92]}
const blades=9
// What share of the tufts stands at a distance, from 0 at the camera to 1 at the rim.
const [full,rest,fewest]=[.1,.85,.16]
const crowding=t=>{const k=Math.min(1,Math.max(0,(t-full)/(rest-full)));return 1-(1-fewest)*k*(2-k)}

// A tuft half a metre wide. Each blade is one triangle that leans outwards.
function tuft(){
  const r=random(8123),foot=[],lean=[],idx=[]
  for(let i=0;i<blades;i++){
    const a=i*2.39996+r(),d=.3*Math.sqrt((i+.5)/blades),turn=r()*TAU,out=.25+.6*r(),tall=.55+.45*r()
    for(const k of [-1,1,0]){
      foot.push(d*Math.cos(a),k?0:tall,d*Math.sin(a))
      // Across the blade at its foot, and where its tip goes.
      lean.push(k?k*Math.cos(turn):Math.cos(a+r()-.5)*out,k?k*Math.sin(turn):Math.sin(a+r()-.5)*out)
    }
    idx.push(3*i,3*i+1,3*i+2)
  }
  const g=new T.InstancedBufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(foot,3))
  g.setAttribute('lean',new T.Float32BufferAttribute(lean,2))
  g.setIndex(idx)
  return g
}

// The very shader of the land, to be run once per vertex instead of once per pixel.
export function landColour(w){
  const shader={uniforms:{},fragmentShader:'//split\n#include <map_fragment>'}
  shadeLand(shader,w,'true')
  const code=shader.fragmentShader
    .replace('vec2 spot=(cameraPosition-vViewPosition*mat3(viewMatrix)).xz;','vec2 spot=root;')
    .replace('float away=length(vViewPosition);','float away=gap;')
    .replace('fwidth(across)','0.')
    .replace('#include <map_fragment>','')
    .replace(/texture2D\((blades|hay),/g,'leaves($1,')
    .replace(/diffuseColor\.rgb=mix\(diffuseColor\.rgb,(ground\*[\d.]+),[^)]*\);/,
      `landTint=$1;landKind=vec4(1.-.45*wood-bare-crop,moor,cut,${w.canopy?'roof':'0.'});`)
  const [head,body]=code.split('//split')
  return {uniforms:shader.uniforms,head:'vec4 leaves(sampler2D m,vec2 p){return textureLod(m,p,5.);}\n'+head,body}
}

function grassMaterial(w,view){
  const mat=new T.MeshLambertMaterial({side:T.DoubleSide})
  const city=w.track.land==='septima',grazed=!!w.track.grazed
  mat.onBeforeCompile=shader=>{
    const own=landColour(w)
    receiveLamps(shader,w)
    shadeCanopy(shader,w)
    Object.assign(shader.uniforms,own.uniforms,{lawnView:view,lawnTime:w.lampUniforms.rainClock,breeze:{value:w.climate.wind}})
    const canopy=w.canopy?'uniform sampler2D canopyCover;uniform vec4 canopyFrame;':''
    shader.vertexShader=`
      attribute vec2 lean,tilt;
      attribute vec4 place;
      uniform vec4 lawnView;
      uniform float lawnTime,breeze;
      varying vec3 lawnTint;
      vec3 landTint;vec4 landKind;
      ${canopy}
      ${own.head}
      void landAt(vec2 root,float gap){${own.body}}
    `+shader.vertexShader.replace('#include <beginnormal_vertex>',`
      // Lit like the slope it stands on.
      vec3 objectNormal=normalize(vec3(-tilt.x,1.,-tilt.y));
    `).replace('#include <begin_vertex>',`
      float gap=distance(place.xyz,lawnView.xyz),rim=lawnView.w;
      // The further away, the fewer tufts, and the broader.
      float thin=clamp((gap/rim-${full})/${rest-full},0.,1.),crowd=1.-${1-fewest}*thin*(2.-thin);
      float grown=smoothstep(0.,.16,crowd-place.w)*(1.-smoothstep(.8*rim,rim,gap));
      vec4 ahead=viewMatrix*vec4(place.xyz,1.);
      if(grown<=0.||ahead.z>1.5){gl_Position=vec4(0.,0.,2.,1.);return;}
      landAt(place.xz,gap);
      float odd=fract(place.w*57.31),other=fract(place.w*191.7),tip=step(.01,position.y);
      float rank=smoothstep(.45,.85,speck(place.xz*.23+13.));
      float tall=mix(${grazed?'.16+.24*rank*rank':'.22+.3*rank'},.42,clamp(landKind.y,0.,1.));
      tall=mix(tall,${city?'.075':'.24'}+.16*rank,landKind.z)*(.65+.7*odd);
      // Thin in the shade of the trees, and none on earth or ploughed land.
      float share=max(smoothstep(.25,.6,landKind.x),.9*landKind.z)*(1.-.35*smoothstep(.5,.8,landKind.w));
      grown*=smoothstep(0.,.25,share-.9*other);
      if(grown<=.02){gl_Position=vec4(0.,0.,2.,1.);return;}
      tall*=grown;
      float turn=6.2831853*odd;
      mat2 spin=mat2(cos(turn),-sin(turn),sin(turn),cos(turn));
      float spread=1.+.5*smoothstep(0.,rim,gap);
      // A blade is never thinner than a pixel or so.
      float thick=(.008+.006*other+.0011*gap)*mix(1.,1.9,smoothstep(.2*rim,rim,gap));
      vec2 at=spin*position.xz*spread,to=spin*lean;
      float wind=lawnTime*(1.7+breeze*.2)+dot(place.xz,vec2(.71,.34));
      float gust=(.7*sin(wind)+.3*sin(2.7*wind+6.*odd))*(.04+.03*breeze);
      vec3 transformed=place.xyz;
      transformed.xz+=at+to*mix(thick,tall*.62,tip)+tip*tall*gust*vec2(.9,.43);
      transformed.y+=dot(at,tilt)+position.y*tall-.012;
      // Dark at the foot and light at the tip. From afar the blades have to
      // add up to the land behind them.
      float deep=1.-smoothstep(.25*rim,.9*rim,gap);
      lawnTint=landTint*mix(1.,mix(.6,1.85+.9*(other-.5),tip),.35+.65*deep)*mix(vec3(1.),vec3(1.14,1.02,.8),tip*step(.8,other));
    `)
    shader.fragmentShader='varying vec3 lawnTint;\n'+shader.fragmentShader
      .replace('#include <map_fragment>','diffuseColor.rgb=lawnTint;')
      // Both faces of a blade take the light of the slope.
      .replace('#include <normal_fragment_begin>',`
        #include <normal_fragment_begin>
        normal=normalize(vNormal);`)
    naturalGreens(shader,w,'.3','.9')
  }
  mat.customProgramCacheKey=()=>'close-grass-'+city+grazed+!!w.track.scrub+!!w.canopy+!!w.track.settled
  return mat
}

/** Where a tuft may stand: on grass, off the asphalt, off yards, water and walls. */
function soil(w){
  const {cover,green,slab}=w.survey,{track}=w
  // A tuft is half a metre wide and must not come up through a pavement beside it.
  const beside=(x,z)=>slab(x,z)||slab(x-.3,z)||slab(x+.3,z)||slab(x,z-.3)||slab(x,z+.3)
  const grass=code=>code===land.pasture||code===land.moor||code===land.lawn
  return {
    // What a whole cell allows: nothing, anything, or a look at each tuft.
    cell(x,z){
      const near=w.nearest(x,z),out=near.d-track.edge(near.s,near.lateral)
      if(out<-side)return 0
      if(out>9&&![0,1,2,3].some(k=>grass(cover(x+(k&1?1.5:-1.5),z+(k>>1?1.5:-1.5)))))return 0
      return out<side+1?2:1
    },
    fits(x,z,care){
      if(!green(x,z)||beside(x,z))return false
      if(care){
        const near=w.nearest(x,z)
        if(near.d<track.edge(near.s,near.lateral)+.08+.3*noise(near.s*.37,near.lateral<0?7.23:-7.23))return false
      }
      return !(w.control?.clear(x,z,.08)||w.cascade?.clear(x,z,0)||w.hamlet?.clear(x,z,0)||track.clearView?.(x,z)||w.creek?.clear(x,z)||w.plots?.clear(x,z))
    }
  }
}

export function growLawn(w){
  if(pocket||!w.survey?.cover||keepsLook(w))return
  const view={value:new T.Vector4(0,-1e4,0,1)},material=grassMaterial(w,view),ground=soil(w)
  const mesh=new T.Mesh(tuft(),material)
  mesh.name='Close grass'
  mesh.frustumCulled=false
  mesh.matrixAutoUpdate=false
  mesh.receiveShadow=true
  mesh.visible=false
  w.group.add(mesh)
  let n=0,each=0,cells,place,tilt,level,order
  function resize(plants){
    level=plants
    n=0
    mesh.visible=false
    const size=lawnDetail[plants]
    if(!size)return
    ;[n,each]=size
    const geometry=tuft(),buffer=k=>new T.InstancedBufferAttribute(new Float32Array(k*n*n*each*.6|0),k).setUsage(T.DynamicDrawUsage)
    mesh.geometry.dispose()
    mesh.geometry=geometry
    geometry.setAttribute('place',place=buffer(4))
    geometry.setAttribute('tilt',tilt=buffer(2))
    cells=Array.from({length:n*n},()=>({key:null,count:0,y:0,place:new Float32Array(4*each),tilt:new Float32Array(2*each)}))
    // Nearest first, so what is missing after a jump is the far end.
    order=[]
    for(let j=0;j<n;j++)for(let i=0;i<n;i++)order.push([i-n/2,j-n/2,Math.hypot(i-n/2+.5,j-n/2+.5)*side])
    order.sort((a,b)=>a[2]-b[2])
  }
  function sow(cell,i,j){
    const r=random((i*73856093^j*19349663)>>>0),x0=i*side,z0=j*side
    const kind=ground.cell(x0+side/2,z0+side/2)
    cell.key=i*65536+j;cell.count=0
    if(!kind)return
    for(let k=0;k<each;k++){
      const x=x0+side*r(),z=z0+side*r(),rank=(k+r())/each
      if(!ground.fits(x,z,kind===2))continue
      const y=w.ground(x,z),u=(w.ground(x+.4,z)-y)/.4,v=(w.ground(x,z+.4)-y)/.4
      if(u*u+v*v>.6)continue
      cell.place.set([x,y,z,rank],4*cell.count)
      cell.tilt.set([u,v],2*cell.count++)
    }
  }
  const ahead=new T.Vector3()
  let first=true
  w.updateLawn=(camera,quality)=>{
    const {plants}=detailOf(quality)
    if(plants!==level)resize(plants)
    if(!n)return
    const {x,y,z}=camera.position,rim=(n/2-1)*side
    view.value.set(x,y,z,rim)
    camera.getWorldDirection(ahead)
    const flat=Math.hypot(ahead.x,ahead.z)||1,ax=ahead.x/flat,az=ahead.z/flat,steep=Math.abs(ahead.y)>.7
    const ci=Math.round(x/side),cj=Math.round(z/side),until=performance.now()+2
    let count=0,late=false
    const room=place.count
    for(const [a,b,gap] of order){
      const i=ci+a,j=cj+b,cell=cells[(i%n+n)%n+((j%n+n)%n)*n]
      if(cell.key!==i*65536+j){
        // The whole square at once the first time, and then a few cells a frame.
        if(late)continue
        sow(cell,i,j)
        late=!first&&performance.now()>until
      }
      if(!cell.count||!steep&&gap>6&&((i+.5)*side-x)*ax+((j+.5)*side-z)*az<-3)continue
      // Ranks go up within a cell: the shader would drop the rest.
      const most=crowding(Math.max(0,gap-side)/rim)
      let m=cell.count
      while(m&&cell.place[4*m-1]>most)m--
      m=Math.min(m,room-count)
      if(!m)continue
      place.array.set(m===each?cell.place:cell.place.subarray(0,4*m),4*count)
      tilt.array.set(m===each?cell.tilt:cell.tilt.subarray(0,2*m),2*count)
      count+=m
    }
    first=false
    mesh.visible=count>0
    mesh.geometry.instanceCount=count
    place.clearUpdateRanges();tilt.clearUpdateRanges()
    place.addUpdateRange(0,4*count);tilt.addUpdateRange(0,2*count)
    place.needsUpdate=tilt.needsUpdate=true
  }
}
