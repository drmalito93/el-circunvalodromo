import * as T from 'three'
import {assetBytes,assetURL} from '../../assetBytes.js'
import {batch} from '../dacia1300/extSurface.js'
import {fitPlate,bogotaPlate} from '../dacia1300/bogotaPlate.js'
import {canvasMap} from '../dacia1300/cabParts.js'
import {steeringWheel} from './steeringWheel.js'
import {fittings} from './fittings.js'
import {loosenWipers,restWipers} from './windscreen.js'

// Everyday cars of Bogotá, most from CC BY models on Sketchfab. The makers are
// named in the credits. The Renault 18, the Leone, the Sprint, the Mazda 323, the two Sentra, the Swift, the Corsa, the buseta, the C70, the Carens, the Sprinter, the International the SITP bus and the hybrid Volvo come from tools/carros/modelar, and
// tools/carros/fiat750z.py turns a Fiat 600 E into the 750Z. tools/carros/npr.py joins a truck and a flat bed. tools/carros/pack.py scales and turns each one, sorts
// its pieces and thins them. Keep every path whole, for the offline copy.
// The Twingo is our own, from tools/carros/twingo. Its special editions share
// one file: each material says which of them hide it or paint it.
const files={
  logan:{car:'/carros/logan/car.bin',pintura6:'/carros/logan/pintura6.webp',t0:'/carros/logan/t0.webp',t6:'/carros/logan/t6.webp'},
  spark:{car:'/carros/spark/car.bin',t2:'/carros/spark/t2.webp',t4:'/carros/spark/t4.webp',t6:'/carros/spark/t6.webp',
    t7:'/carros/spark/t7.webp',t8:'/carros/spark/t8.webp'},
  aveo:{car:'/carros/aveo/car.bin'},
  monza:{car:'/carros/monza/car.bin'},
  fj40:{car:'/carros/fj40/car.bin'},
  fiat147:{car:'/carros/fiat147/car.bin'},
  r18:{car:'/carros/r18/car.bin'},
  leone:{car:'/carros/leone/car.bin'},
  mx5:{car:'/carros/mx5/car.bin',t0:'/carros/mx5/t0.webp',t1:'/carros/mx5/t1.webp',t2:'/carros/mx5/t2.webp',t3:'/carros/mx5/t3.webp'},
  w123:{car:'/carros/w123/car.bin'},
  sprint:{car:'/carros/sprint/car.bin'},
  mazda323:{car:'/carros/mazda323/car.bin'},
  sentra:{car:'/carros/sentra/car.bin'},
  sentracoupe:{car:'/carros/sentracoupe/car.bin'},
  r9:{car:'/carros/r9/car.bin'},
  bmw2002:{car:'/carros/bmw2002/car.bin'},
  twingo:{car:'/carros/twingo/car.bin'},
  picanto:{car:'/carros/picanto/car.bin'},
  picantogt:{car:'/carros/picantogt/car.bin'},
  march:{car:'/carros/march/car.bin',t0:'/carros/march/t0.webp',t1:'/carros/march/t1.webp',
    t2:'/carros/march/t2.webp',t4:'/carros/march/t4.webp',t5:'/carros/march/t5.webp',t8:'/carros/march/t8.webp',
    t9:'/carros/march/t9.webp',t10:'/carros/march/t10.webp',t11:'/carros/march/t11.webp',t12:'/carros/march/t12.webp',
    t13:'/carros/march/t13.webp',t16:'/carros/march/t16.webp'},
  swift:{car:'/carros/swift/car.bin'},
  corsa:{car:'/carros/corsa/car.bin'},
  fiat750z:{car:'/carros/fiat750z/car.bin'},
  escarabajo:{car:'/carros/escarabajo/car.bin'},
  dart:{car:'/carros/dart/car.bin'},
  npr:{car:'/carros/npr/car.bin'},
  buseta:{car:'/carros/buseta/car.bin'},
  busetaporcelana:{car:'/carros/busetaporcelana/car.bin'},
  busetaplana:{car:'/carros/busetaplana/car.bin'},
  busetap300:{car:'/carros/busetap300/car.bin'},
  busetapajaro:{car:'/carros/busetapajaro/car.bin'},
  gasimba:{car:'/carros/gasimba/car.bin'},
  sprinter:{car:'/carros/sprinter/car.bin'},
  sitp:{car:'/carros/sitp/car.bin'},
  hibrido:{car:'/carros/hibrido/car.bin'},
  volqueta:{car:'/carros/volqueta/car.bin'},
  hilux:{car:'/carros/hilux/car.bin'},
  carens:{car:'/carros/carens/car.bin'},
  prado:{car:'/carros/prado/car.bin'},
  niva:{car:'/carros/niva/car.bin',t0:'/carros/niva/t0.webp',t1:'/carros/niva/t1.webp',t2:'/carros/niva/t2.webp'},
  lc78:{car:'/carros/lc78/car.bin',t0:'/carros/lc78/t0.webp'},
  palomo:{car:'/carros/palomo/car.bin',t0:'/carros/palomo/t0.webp'},
  captiva:{car:'/carros/captiva/car.bin'},
  duster:{car:'/carros/duster/car.bin'},
  corollacross:{car:'/carros/corollacross/car.bin'},
  mazda323f:{car:'/carros/mazda323f/car.bin',t2:'/carros/mazda323f/t2.webp',t3:'/carros/mazda323f/t3.webp',t6:'/carros/mazda323f/t6.webp',
    t8:'/carros/mazda323f/t8.webp',t9:'/carros/mazda323f/t9.webp',t10:'/carros/mazda323f/t10.webp',t11:'/carros/mazda323f/t11.webp'}
}
const sources={}

async function picture(url){
  if(typeof document==='undefined')return null
  const map=await new T.TextureLoader().loadAsync(assetURL(url))
  map.flipY=false
  map.colorSpace=T.SRGBColorSpace
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.anisotropy=8
  return map
}

async function unpack(key){
  const {car,...pictures}=files[key]
  const buffer=await assetBytes(car,'The car did not load')
  const size=new DataView(buffer).getUint32(0,true)
  const header=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,4,size)))
  const base=4+size
  for(const p of header.parts){
    const packed=new Uint16Array(buffer,base+p.position,p.vertices*4),facing=new (p.fine?Int16Array:Int8Array)(buffer,base+p.normal,p.vertices*4),unit=p.fine?32767:127
    const position=p.points=new Float32Array(p.vertices*3),normal=p.normals=new Float32Array(p.vertices*3)
    for(let i=0;i<p.vertices;i++)for(let k=0;k<3;k++){
      position[i*3+k]=p.low[k]+packed[i*4+k]/65535*p.span
      normal[i*3+k]=facing[i*4+k]/unit
    }
    if(p.uv!==undefined){
      const flat=new Uint16Array(buffer,base+p.uv,p.vertices*2)
      p.coords=Float32Array.from(flat,(v,i)=>p.uvLow[i%2]+v/65535*p.uvSpan)
    }
    p.faces=p.vertices<65536?new Uint16Array(buffer,base+p.index,p.indices):new Uint32Array(buffer,base+p.index,p.indices)
  }
  const images={}
  await Promise.all(Object.entries(pictures).map(async ([name,url])=>{images[name]=await picture(url)}))
  return {...header,images}
}

// Gloss, metalness and glow of each kind of piece.
const looks={
  pintura:{roughness:.28,metalness:.04},techo:{roughness:.34,metalness:.02},vidrio:{roughness:.07,metalness:.35},polarizado:{roughness:.3,metalness:0},
  lente:{roughness:.06,metalness:.1},stop:{roughness:.2,metalness:0},direccional:{roughness:.24,metalness:0},
  faro:{roughness:.12,metalness:.35},llanta:{roughness:.88,metalness:0},rin:{roughness:.36,metalness:.62},cromo:{roughness:.2,metalness:.9},
  espejo:{roughness:.05,metalness:1},negro:{roughness:.62,metalness:.05},interior:{roughness:.82,metalness:0},lustre:{roughness:.2,metalness:0}
}
const glow={stop:0xff1206,direccional:0xff6a08,cromo:0}

// Grain of cloth and moulded plastic, drawn once in grey. It multiplies the
// colour of the piece, so one drawing serves every edition.
const grains={}
const drawings={
  // Woven dots in slanted rows, as on the seats of the Twingo.
  tejido(c,n){
    c.fillStyle='#a9a9a9';c.fillRect(0,0,n,n)
    const step=n/8
    for(let i=0;i<8;i++)for(let k=0;k<8;k++){
      c.fillStyle=(i+k)%2?'#8f8f8f':'#c4c4c4'
      c.fillRect(i*step,k*step,step,step)
      if((i+k)%2)continue
      c.fillStyle='#ffffff'
      c.beginPath();c.ellipse((i+.5)*step,(k+.5)*step,step*.34,step*.24,-.5,0,7);c.fill()
    }
  },
  lona(c,n){
    c.fillStyle='#d2d2d2';c.fillRect(0,0,n,n)
    for(let i=0;i<16;i++)for(let k=0;k<16;k++){
      c.fillStyle=(i+k)%2?'#f4f4f4':'#b4b4b4'
      c.fillRect(i*n/16+1,k*n/16+1,n/16-2,n/16-2)
    }
  },
  alfombra(c,n){
    c.fillStyle='#8c8c8c';c.fillRect(0,0,n,n)
    speckle(c,n,2600,2.6,.55)
  },
  plastico(c,n){
    c.fillStyle='#f0f0f0';c.fillRect(0,0,n,n)
    speckle(c,n,1500,1.8,.07)
  }
}
function speckle(c,n,count,size,strength){
  let seed=7
  const random=()=>(seed=seed*16807%2147483647)/2147483647
  for(let i=0;i<count;i++){
    const x=random()*n,y=random()*n,r=size*(.5+random()),light=random()>.5
    c.fillStyle=`rgba(${light?'255,255,255':'0,0,0'},${(strength*random()).toFixed(3)})`
    // Again across each edge, so that the tiles join.
    for(const dx of [0,-n,n])for(const dy of [0,-n,n])if(x+dx>-r&&x+dx<n+r&&y+dy>-r&&y+dy<n+r){
      c.beginPath();c.arc(x+dx,y+dy,r,0,7);c.fill()
    }
  }
}
function grain(name){
  if(typeof document==='undefined')return null
  if(!grains[name]){
    const map=canvasMap(256,256,c=>drawings[name](c,256))
    map.wrapS=map.wrapT=T.RepeatWrapping
    map.anisotropy=8
    grains[name]=map
  }
  return grains[name]
}

function materialFor(d,images,{colour,metallic},trim){
  const {kind}=d,paint=kind==='pintura',window=kind==='vidrio',lens=kind==='lente',film=kind==='polarizado',clear=window||lens||film
  const m=new (paint||kind==='techo'?T.MeshPhysicalMaterial:T.MeshStandardMaterial)({
    name:'Car '+kind,color:new T.Color().setRGB(...(d.color.length?d.color:[d.color.r,d.color.g,d.color.b]),T.SRGBColorSpace),map:images[d.map]||null,...looks[kind],
    // Roofs, doors and pillars are single sheets seen from both sides.
    side:T.DoubleSide,shadowSide:T.BackSide,transparent:clear,opacity:window?.24:lens?.2:film?.5:1,depthWrite:!clear
  })
  if(paint){
    m.color.set(colour)
    if(metallic)m.metalness=.42
  }
  if(trim)m.color.setRGB(...trim,T.SRGBColorSpace)
  if(d.grain){
    m.map=grain(d.grain)
    m.bumpMap=m.map
    m.bumpScale=d.grain==='plastico'?.25:.8
  }
  if(paint||kind==='techo'){
    m.envMapIntensity=.62
    m.clearcoat=.6
    m.clearcoatRoughness=.12
  }
  // The scans of the trim are nearly black. Lift them to the tone of plastic.
  if(kind==='interior'&&m.map&&!d.grain)m.color.setScalar(1.75)
  if(window)m.color.set(0x16201d)
  if(lens)m.color.set(0xe8f0f4)
  if(kind==='espejo')m.color.set(0xb9c2c8)
  if(glow[kind]){
    m.emissive.set(glow[kind])
    if(m.map)m.emissiveMap=m.map
    m.emissiveIntensity=0
  }
  return m
}

// Two of the models are open under the dash. Carry the floor up to it, so the
// road does not show around the pedals.
function floor(interior,profile,half=.66){
  const g=new T.BufferGeometry(),points=[],faces=[]
  for(const [y,z] of profile)points.push(-half,y,z,half,y,z)
  for(let i=0;i<profile.length-1;i++)faces.push(2*i,2*i+1,2*i+2,2*i+1,2*i+3,2*i+2)
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setIndex(faces)
  g.computeVertexNormals()
  const o=new T.Mesh(g,new T.MeshStandardMaterial({name:'Car floor',color:0x1b1b1d,roughness:.95,side:T.DoubleSide}))
  o.name='interior floor'
  o.receiveShadow=true
  interior.add(o)
}

/** Build a private copy. Dents and the cabin light patch their own materials. */
export async function loadModel(entry){
  const key=entry.model3d
  // A failed download can be retried from the garage.
  const source=await (sources[key]??=unpack(key).catch(e=>{sources[key]=null;throw e}))
  const m={},all=[]
  for(const [id,d] of Object.entries(source.materials)){
    const trim=d.editions?.[entry.edition||'normal']
    if(trim===false)continue
    const o=materialFor(d,source.images,entry,trim)
    all.push(o)
    m[id]=o
  }
  const of=kind=>all.filter(o=>o.name==='Car '+kind)
  const groups={}
  for(const name of ['carroceria','vidrios','interior','limpiabrisas','llanta','tapas','faros']){
    groups[name]=new T.Group()
    groups[name].name=name
  }
  for(const p of source.parts){
    if(!m[p.material])continue
    if(!groups[p.part]){
      groups[p.part]=new T.Group()
      groups[p.part].name=p.part
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.BufferAttribute(p.points.slice(),3))
    g.setAttribute('normal',new T.BufferAttribute(p.normals.slice(),3))
    if(p.coords)g.setAttribute('uv',new T.BufferAttribute(p.coords,2))
    g.setIndex(new T.BufferAttribute(p.faces,1))
    const o=new T.Mesh(g,m[p.material])
    o.name=p.part+' '+o.material.name
    o.castShadow=!o.material.transparent
    o.receiveShadow=true
    groups[p.part].add(o)
  }
  const {editions,...common}=fittings[key],spec={...common,...editions?.[entry.edition]}
  // The body is a single sheet. Its inner face takes the colour of the trim,
  // or stays in the paint, as in the oldest cars.
  if(spec.lining){
    const inside=new T.MeshStandardMaterial({name:'Car lining',color:spec.lining==='pintura'?entry.colour:spec.lining,roughness:spec.lining==='pintura'?.4:.9,side:T.BackSide})
    for(const o of [...groups.carroceria.children])if(o.material.name==='Car pintura'){
      // The lids of the lamps share this paint and show their underside.
      o.material=o.material.clone()
      o.material.side=T.FrontSide
      all.push(o.material)
      // A pale trim would show as a bright edge around the doors of a dark car,
      // so below this height it can turn to shadow.
      if(spec.shade){
        const at=o.geometry.attributes.position,tone=new Uint8Array(at.count*3)
        for(let i=0;i<at.count;i++)tone.fill(at.getY(i)<spec.shade?16:255,3*i,3*i+3)
        o.geometry.setAttribute('color',new T.BufferAttribute(tone,3,true))
        inside.vertexColors=true
      }
      const lined=new T.Mesh(o.geometry,inside)
      lined.name='interior lining'
      lined.receiveShadow=true
      groups.carroceria.add(lined)
    }
  }
  // Pieces that the source lacks, in the same materials as the rest.
  await spec.furnish?.(groups,(kind,colour)=>{
    const o=materialFor({kind,color:new T.Color(colour).getRGB({},T.SRGBColorSpace),map:null},{},entry.colour)
    all.push(o)
    return o
  },entry,spec)
  if(key==='fj40')loosenWipers(groups)
  restWipers(key,groups.limpiabrisas,spec.screen)
  if(spec.floor)floor(groups.interior,spec.floor,spec.floorHalf)
  groups.volante??=steeringWheel({...spec.wheel,trim:entry.cabin&&{colour:entry.cabin,wood:entry.edition==='se'}})
  groups.volante.position.set(...spec.wheel.at)
  groups.volante.rotation.x=spec.wheel.tilt
  // The mirror and what hangs from it. The cockpit has a live mirror instead.
  const {dados,retrovisor}=groups
  if(retrovisor)groups.interior.add(retrovisor)
  // A lever that comes with the model turns about its foot.
  if(source.pivots.palanca){
    groups.palanca.position.set(...source.pivots.palanca)
    groups.interior.add(groups.palanca)
  }
  if(dados)dados.position.set(...source.pivots.dados)
  return {groups,of,all,spec,pivots:source.pivots}
}

/** Front and rear plates with the same face as the other cars. */
export function plates(entry,places){
  const face=()=>new T.MeshStandardMaterial({name:'Car plate',map:typeof document==='undefined'?null:bogotaPlate(entry.registration,entry.publicService,entry.city),roughness:.42,metalness:.12})
  const plate=face(),m={rubber:new T.MeshStandardMaterial({name:'Car plate frame',color:0x15161a,roughness:.7}),plate,rearPlate:plate}
  const o=new T.Group()
  o.name='placas'
  for(const [end,[x,y,z,lean=0]] of [[-1,places.front],[1,places.rear]]){
    const b=batch('placa')
    fitPlate(b,m,0,0,0,end)
    const holder=b.finish()
    holder.position.set(x,y,z)
    holder.rotation.x=lean
    o.add(holder)
  }
  return o
}

// Seven-segment figures: top, upper right, lower right, foot, lower left,
// upper left and middle, one bit each.
const digits=[63,6,91,79,102,109,125,7,127,111]
function figure(c,n,x,y,w,h,t){
  const half=h/2,bars=[[t,0,w-2*t,t],[w-t,t*.6,t,half-t*.9],[w-t,half+t*.3,t,half-t*.9],[t,h-t,w-2*t,t],
    [0,half+t*.3,t,half-t*.9],[0,t*.6,t,half-t*.9],[t,half-t/2,w-2*t,t]]
  c.save();c.translate(x+h*.09,y);c.transform(1,0,-.09,1,0,0)
  bars.forEach(([a,b,e,f],i)=>{
    c.globalAlpha=digits[n]>>i&1?1:.05
    c.fillRect(a,b,e,f)
  })
  c.restore()
}
/** The lit display in the middle of the dash. It has no rev counter. */
export function display({at,width,height,tilt,digital}){
  const face=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({name:'Car display',color:0xffffff}))
  face.name='tablero'
  face.position.set(...at)
  face.rotation.x=tilt
  let shown=null,context=null
  const draw=n=>{
    const c=context,h=c.canvas.height
    c.fillStyle='#050a08';c.fillRect(0,0,c.canvas.width,h)
    c.fillStyle=digital
    const text=String(n).padStart(3,' ')
    for(let i=0;i<3;i++)if(text[i]!==' ')figure(c,+text[i],150+i*88,h*.08,66,h*.62,13)
    c.font='bold 40px Arial, sans-serif';c.textAlign='left';c.textBaseline='alphabetic'
    c.fillText('km/h',420,h*.7)
    // Fuel on the right, as a row of blocks.
    c.fillText('E',560,h*.7);c.fillText('F',728,h*.7)
    for(let i=0;i<8;i++){
      c.globalAlpha=i<6?1:.12
      c.fillRect(560+i*24.5,h*.08,18,h*.3)
    }
    c.globalAlpha=1
  }
  if(typeof document!=='undefined')face.material.map=canvasMap(768,Math.round(768*height/width),c=>{context=c;draw(0)})
  return {object:face,set(rpm,speed){
    const n=Math.min(199,Math.round(Math.abs(speed)))
    if(n===shown||!context)return
    shown=n
    draw(n)
    face.material.map.needsUpdate=true
  }}
}
// A flat panel with round corners, mapped like a plane.
function plate(width,height,r){
  const x=width/2,y=height/2,s=new T.Shape()
  s.moveTo(r-x,-y);s.lineTo(x-r,-y);s.quadraticCurveTo(x,-y,x,r-y);s.lineTo(x,y-r);s.quadraticCurveTo(x,y,x-r,y)
  s.lineTo(r-x,y);s.quadraticCurveTo(-x,y,-x,y-r);s.lineTo(-x,r-y);s.quadraticCurveTo(-x,-y,r-x,-y)
  return flat(s,width,height)
}
// Any outline, mapped like a plane of this size.
function flat(s,width,height){
  const g=new T.ShapeGeometry(s,16),at=g.attributes.position,uv=g.attributes.uv
  for(let i=0;i<at.count;i++)uv.setXY(i,at.getX(i)/width+.5,at.getY(i)/height+.5)
  return g
}

/** A dial face for the hood of the dash, with a needle for each dial. */
export function dials(spec,redline=6000){
  const {at,width,tilt,top,height:h=width*.46}=spec
  // Each dial as [x, y, radius] from the middle, the rev counter first. A dial
  // printed on the model adds where its needle starts and ends, in half turns
  // to the left of the top, and how much of it a raised centre hides.
  const spots=spec.dials||[-1,1].map(s=>[s*width*.255,0,h*.47]),r=(spots[0]||spots[1])[2]
  const o=new T.Group()
  o.name='tablero'
  const map=typeof document==='undefined'||spec.bare?null:spec.face?spec.face(spec,redline):spec.style==='three'?three(spec):spec.dials?period(spec,redline):cluster(top,redline)
  const face=new T.Mesh(spec.shape?flat(spec.shape(),width,h):spec.corner?plate(width,h,spec.corner):new T.PlaneGeometry(width,h),new T.MeshStandardMaterial({name:'Car dials',map,roughness:.45,emissive:0xffffff,
    emissiveMap:map,emissiveIntensity:spec.glow??.32}))
  const red=new T.MeshBasicMaterial({name:'Car needle',color:spec.hand??0xf0502c,toneMapped:false}),cap=new T.MeshStandardMaterial({color:spec.hub??0x111113,roughness:.4})
  // Some cabins bring their own clocks, and only lack the needles.
  if(!spec.bare)o.add(face)
  const needles=spots.map(spot=>{
    if(!spot)return null
    const [x,y,own,,,hidden]=spot
    const n=new T.Group()
    if(hidden){
      const hand=new T.Mesh(new T.PlaneGeometry(own*.05,own*(.9-hidden)),red)
      hand.position.y=own*(.9+hidden)/2
      n.add(hand);n.position.set(x,y,.0016);o.add(n)
      return n
    }
    const long=spec.needle??1,hand=new T.Mesh(new T.PlaneGeometry(r*.05,r*.92*long),red)
    hand.position.y=r*.36*long
    const hub=new T.Mesh(new T.CircleGeometry(r*.13,20),cap)
    hub.position.z=.0006
    n.add(hand,hub)
    n.position.set(x,y,.0016)
    o.add(n)
    return n
  })
  // Bright rings stand proud of the panel.
  if(spec.rings){
    const chrome=new T.MeshStandardMaterial({name:'Car dial rings',color:0xc6c9cd,roughness:.22,metalness:.9})
    for(const [x,y,radius] of spec.rings){
      const ring=new T.Mesh(new T.TorusGeometry(radius,radius*.045,8,48),chrome)
      ring.position.set(x,y,.0012)
      o.add(ring)
    }
  }
  o.position.set(...at)
  o.rotation.x=tilt
  const half=spec.sweep??.75
  const sweep=(i,t)=>{
    const [,,,from=half,to=-half]=spots[i]
    return (from+(to-from)*Math.min(1,Math.max(0,t)))*Math.PI
  }
  return {object:o,set(rpm,speed,view){
    if(needles[0])needles[0].rotation.z=sweep(0,spec.first?spec.first(view):rpm/(spec.revs||8000))
    needles[1].rotation.z=sweep(1,Math.abs(speed)/top)
  }}
}
// Clocks of the eighties: small dials on one black panel, the road speed on
// the left, warning lamps and gauges around them.
function period({width,height,top,revs=8000,dials:[rev,speed],style,small=[[-.1285,-.004,.02],[0,.0145,.018],[.1285,-.004,.02]]},redline){
  const px=1536/width
  return canvasMap(1536,Math.round(height*px),(c,w,h)=>{
    const X=x=>w/2+x*px,Y=y=>h/2-y*px,ink='#f1efe6'
    c.fillStyle='#0b0c0e';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    const dial=([x,y,radius],count,small,label,unit,hot)=>{
      const R=radius*px,angle=t=>(-.75+1.5*t)*Math.PI
      c.save();c.translate(X(x),Y(y))
      if(hot<1){
        c.strokeStyle='#d4361c';c.lineWidth=R*.07;c.beginPath();c.arc(0,0,R*.96,angle(hot)-Math.PI/2,angle(1)-Math.PI/2);c.stroke()
      }
      if(style==='arc'){
        c.strokeStyle=ink;c.lineWidth=R*.05;c.beginPath();c.arc(0,0,R*.97,angle(0)-Math.PI/2,angle(Math.min(1,hot))-Math.PI/2);c.stroke()
      }
      for(let i=0;i<=count*small;i++){
        const a=angle(i/count/small),big=i%small===0,wide=R*(big?.045:.02)
        c.save();c.rotate(a);c.fillStyle=ink;c.fillRect(-wide/2,-R,wide,R*(big?.17:.1));c.restore()
        if(!big)continue
        c.fillStyle=ink;c.font=`bold ${R*(style==='roadster'?.165:.21)}px Arial, sans-serif`
        c.fillText(label(i/small),Math.sin(a)*R*.66,-Math.cos(a)*R*.66)
      }
      c.fillStyle='#b9bab6';c.font=`${R*(style==='roadster'?.115:.16)}px Arial, sans-serif`;c.fillText(unit,0,R*.5)
      c.restore()
    }
    const step=top/20
    dial(speed,step,2,i=>i*20,'km/h',1)
    dial(rev,revs/1000,2,i=>i,'x1000 r/min',redline/revs)
    // A scale from low to high, with a needle that rests past the middle.
    // Three small round clocks beside and between the large ones.
    if(style==='roadster'){
      const round=(x,y,radius,name,low,high,at)=>{
        const R=radius*px,angle=t=>(-.33+.66*t)*Math.PI
        c.save();c.translate(X(x),Y(y))
        for(let i=0;i<9;i++){
          c.save();c.rotate(angle(i/8));c.fillStyle=ink;c.fillRect(-R*(i%4?.02:.045),-R*.96,R*(i%4?.04:.09),R*(i%4?.13:.24));c.restore()
        }
        c.fillStyle=ink;c.font=`bold ${R*.3}px Arial, sans-serif`
        c.fillText(low,-R*.52,R*.05);c.fillText(high,R*.52,R*.05)
        c.fillStyle='#b9bab6';c.font=`${R*.27}px Arial, sans-serif`;c.fillText(name,0,R*.62)
        c.rotate(angle(at));c.fillStyle='#f0502c';c.fillRect(-R*.035,-R*.86,R*.07,R*.98)
        c.fillStyle='#15161a';c.beginPath();c.arc(0,0,R*.16,0,7);c.fill()
        c.restore()
      }
      const [left,middle,right]=small
      round(...left,'TEMP','C','H',.45);round(...middle,'OIL','0','6',.6);round(...right,'FUEL','E','F',.8)
      return
    }
    // Fuel and temperature share the clock on the left, over a row of lamps.
    if(style==='trio'){
      const R=.047*px
      c.save();c.translate(X(-.104),Y(0))
      for(const [side,low,high,name,at] of [[-1,'0','1/1','FUEL',.78],[1,'C','H','TEMP',.5]]){
        const angle=t=>side*(Math.PI*.86-Math.PI*.72*t)
        for(let i=0;i<5;i++){c.save();c.rotate(angle(i/4));c.fillStyle=ink;c.fillRect(-R*.02,-R*.95,R*.04,R*(i%2?.12:.2));c.restore()}
        c.fillStyle=ink;c.font=`bold ${R*.17}px Arial, sans-serif`
        c.fillText(low,Math.sin(angle(0))*R*.6,-Math.cos(angle(0))*R*.6);c.fillText(high,Math.sin(angle(1))*R*.6,-Math.cos(angle(1))*R*.6)
        c.fillStyle='#b9bab6';c.font=`${R*.13}px Arial, sans-serif`;c.fillText(name,side*R*.46,0)
        c.save();c.rotate(angle(at));c.fillStyle='#f0502c';c.fillRect(-R*.025,-R*.84,R*.05,R*.8);c.restore()
      }
      c.fillStyle='#15161a';c.beginPath();c.arc(0,0,R*.15,0,7);c.fill()
      ;['#7d1c14','#7a4a10','#1b5a2c','#1c3f77'].forEach((tone,i)=>{c.fillStyle=tone;c.beginPath();c.arc((i-1.5)*R*.24,R*.72,R*.07,0,7);c.fill()})
      c.restore()
      c.fillStyle='#e9e7de';c.fillRect(X(-.015),Y(-.0125),.030*px,.0075*px)
      c.fillStyle='#15161a';c.font=`bold ${.0066*px}px Arial, sans-serif`;c.fillText('049 702',X(0),Y(-.0162))
      return
    }
    const gauge=(x,y,size,name)=>{
      c.save();c.translate(X(x),Y(y));const s=size*px
      c.fillStyle=ink;for(let i=0;i<5;i++)c.fillRect(-s*.5,s*(.42-.21*i)-2,s*(i%2?.12:.22),4)
      c.strokeStyle='#e8662c';c.lineWidth=s*.05;c.beginPath();c.moveTo(s*.42,s*.2);c.lineTo(-s*.18,-s*.12);c.stroke()
      c.font=`bold ${s*.2}px Arial, sans-serif`;c.fillText(name,s*.2,s*.42);c.restore()
    }
    if(style==='arc'){
      for(const [x,y,name] of [[-.225,.026,'VOLT'],[-.225,-.026,'FUEL'],[.215,.026,'OIL'],[.215,-.026,'TEMP']])gauge(x,y,.036,name)
      c.fillStyle='#e9e7de';c.fillRect(X(-.022),Y(-.012),.044*px,.010*px)
      c.fillStyle='#15161a';c.font=`bold ${.009*px}px Arial, sans-serif`;c.fillText('049989',X(0),Y(-.0165))
    }else{
      gauge(-.017,-.006,.030,'');gauge(.017,-.006,.030,'')
      const lamps=['#7d1c14','#7d1c14','#7d1c14','#7a4a10','#7a4a10','#1b5a2c','#1b5a2c','#1c3f77','#7a4a10','#7d1c14']
      lamps.forEach((tone,i)=>{c.fillStyle=tone;c.fillRect(X(-.14+.0305*i),Y(.0425),.012*px,.0065*px)})
      c.fillStyle='#b9bab6';c.font=`bold ${.007*px}px Arial, sans-serif`;c.fillText('RENAULT',X(0),Y(-.036))
    }
  })
}
// The road speed alone in the middle, between fuel and temperature, with a row
// of warning lamps under them. No rev counter, as in most small cars.
function three({width,height,top,dials:[,[mx,my,radius]]}){
  const px=1536/width
  return canvasMap(1536,Math.round(height*px),(c,w,h)=>{
    const X=x=>w/2+x*px,Y=y=>h/2-y*px,ink='#efeee8',soft='#9da0a2'
    c.fillStyle='#0d0e10';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    const marks=(R,count,angle,long,small)=>{
      for(let i=0;i<=count;i++){
        const big=i%2===0
        c.save();c.rotate(angle(i/count));c.fillStyle=big?ink:soft
        c.fillRect(-R*(big?small:small*.6)/2,-R,R*(big?small:small*.6),R*(big?long:long*.6));c.restore()
      }
    }
    c.save();c.translate(X(mx),Y(my))
    const R=radius*px,angle=t=>(-.75+1.5*t)*Math.PI
    c.strokeStyle=soft;c.lineWidth=R*.018;c.beginPath();c.arc(0,0,R,angle(0)-Math.PI/2,angle(1)-Math.PI/2);c.stroke()
    marks(R,top/10,angle,.15,.03)
    c.fillStyle=ink;c.font=`bold ${R*.17}px Arial, sans-serif`
    for(let v=0;v<=top;v+=20)c.fillText(v,Math.sin(angle(v/top))*R*.7,-Math.cos(angle(v/top))*R*.7)
    c.fillStyle=soft;c.font=`${R*.13}px Arial, sans-serif`;c.fillText('km/h',0,-R*.3)
    c.fillStyle='#050506';c.fillRect(-R*.3,R*.42,R*.6,R*.17)
    c.fillStyle=ink;c.font=`bold ${R*.14}px Arial, sans-serif`;c.fillText('184302',0,R*.51)
    c.restore()
    for(const [x,low,high,name,at] of [[-1,'E','F','FUEL',.7],[1,'C','H','TEMP',.45]]){
      const r=.031*px,turn=t=>(-.4+.8*t)*Math.PI
      c.save();c.translate(X(x*.1),Y(my))
      c.strokeStyle=soft;c.lineWidth=r*.04;c.beginPath();c.arc(0,0,r,turn(0)-Math.PI/2,turn(1)-Math.PI/2);c.stroke()
      marks(r,8,turn,.2,.06)
      c.fillStyle=ink;c.font=`bold ${r*.26}px Arial, sans-serif`;c.fillText(low,-r*.62,r*.16);c.fillText(high,r*.62,r*.16)
      c.fillStyle=soft;c.font=`${r*.22}px Arial, sans-serif`;c.fillText(name,0,r*.5)
      c.rotate(turn(at));c.fillStyle='#f0502c';c.fillRect(-r*.03,-r*.85,r*.06,r);c.fillStyle='#17181b';c.beginPath();c.arc(0,0,r*.13,0,7);c.fill()
      c.restore()
    }
    const lamps=['#7d1c14','#7d1c14','#7a4a10','#1b5a2c','#1b5a2c','#1c3f77','#7a4a10','#7d1c14']
    lamps.forEach((tone,i)=>{c.fillStyle=tone;c.fillRect(X((i<4?-.136+.022*i:-.018+.022*i)),Y(-.049),.013*px,.006*px)})
  })
}
function cluster(top,redline){
  return canvasMap(1024,471,(c,w,h)=>{
    c.fillStyle='#0c0d0f';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    const dial=(cx,count,small,label,unit,hot)=>{
      const R=h*.45,cy=h/2,angle=t=>(-.75+1.5*t)*Math.PI
      c.strokeStyle='#4a4c50';c.lineWidth=5;c.beginPath();c.arc(cx,cy,R,0,7);c.stroke()
      if(hot<1){
        c.strokeStyle='#d4361c';c.lineWidth=16;c.beginPath();c.arc(cx,cy,R-17,angle(hot)-Math.PI/2,angle(1)-Math.PI/2);c.stroke()
      }
      for(let i=0;i<=count*small;i++){
        const a=angle(i/count/small),big=i%small===0
        c.save();c.translate(cx,cy);c.rotate(a);c.fillStyle=big?'#f4f2ea':'#a9aaa8'
        c.fillRect(big?-3.5:-1.5,-R+8,big?7:3,big?30:17);c.restore()
        if(!big)continue
        c.fillStyle='#f4f2ea';c.font='bold 35px Arial, sans-serif'
        c.fillText(label(i/small),cx+Math.sin(a)*(R-64),cy-Math.cos(a)*(R-64))
      }
      c.fillStyle='#b9bab6';c.font='24px Arial, sans-serif';c.fillText(unit,cx,cy+R*.44)
    }
    dial(w*.245,8,4,i=>i,'x1000 r/min',redline/8000)
    dial(w*.755,top/20,2,i=>i*20,'km/h',1)
  })
}
