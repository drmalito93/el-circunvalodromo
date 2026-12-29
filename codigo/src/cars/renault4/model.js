import * as T from 'three'
import {assetBytes,assetURL} from '../../assetBytes.js'

// Renault 4 GTL by maxipub (Sketchfab, CC BY 4.0), rebuilt as a TSE Líder by
// Dr Malito. tools/renault4/pack.py turns the model to face -Z and quantises it.
// Badges, plate and dial. tools/renault4/letreros.py letters the Master's
// and lider.py the white Líder's.
const letters={lider:'/renault4/letreros.webp',master:'/renault4/letreros_master.webp',blanco:'/renault4/letreros_blanco.webp'}
const files={tela:'/renault4/tela.webp',tapete:'/renault4/tapete.webp'}
// Steering wheel, lever, instruments and switches come from the Renault 4 cabin
// of Curva Ciega (CC BY 4.0). tools/renault4/cabina.py fits them to this dash.
const grains={grano_aro:'/renault4/grano_aro.webp',grano_mandos:'/renault4/grano_mandos.webp'}
const faces={
  lider:{tablero:'/renault4/tablero_180.webp',noche:'/renault4/tablero_180_noche.webp'},
  master:{tablero:'/renault4/tablero.webp',noche:'/renault4/tablero_noche.webp'}
}
const sheets={}
let source

async function picture(url,data=false){
  if(typeof document==='undefined')return null
  const map=await new T.TextureLoader().loadAsync(assetURL(url))
  map.flipY=false
  if(!data)map.colorSpace=T.SRGBColorSpace
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.anisotropy=8
  return map
}

async function unpack(){
  const buffer=await assetBytes('/renault4/car.bin','The Renault 4 did not load')
  const size=new DataView(buffer).getUint32(0,true)
  const header=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,4,size)))
  const base=4+size
  for(const p of header.parts){
    const packed=new Uint16Array(buffer,base+p.position,p.vertices*4),facing=new Int8Array(buffer,base+p.normal,p.vertices*4)
    const position=p.points=new Float32Array(p.vertices*3),normal=p.normals=new Float32Array(p.vertices*3)
    for(let i=0;i<p.vertices;i++)for(let k=0;k<3;k++){
      position[i*3+k]=p.low[k]+packed[i*4+k]/65535*p.span
      normal[i*3+k]=facing[i*4+k]/127
    }
    if(p.uv!==undefined){
      const flat=new Uint16Array(buffer,base+p.uv,p.vertices*2)
      p.coords=Float32Array.from(flat,(v,i)=>p.uvLow[i%2]+v/65535*p.uvSpan)
    }
    if(p.shade!==undefined)p.tints=new Uint8Array(buffer,base+p.shade,p.vertices*4)
    p.faces=p.vertices<65536?new Uint16Array(buffer,base+p.index,p.indices):new Uint32Array(buffer,base+p.index,p.indices)
  }
  const images={}
  await Promise.all(Object.entries(files).map(async ([name,url])=>{images[name]=await picture(url)}))
  await Promise.all(Object.entries(grains).map(async ([name,url])=>{images[name]=await picture(url,true)}))
  return {...header,images}
}

// A pine air freshener under the mirror.
export const trinkets={pine:{at:[.01,1.337,-.235],size:.8}}

// The source model is open under the dash. Close it with a floor, a toe board
// and a bulkhead so the road does not show around the pedals.
function bulkhead(interior,m){
  const profile=[[.37,-.62],[.36,-.86],[.5,-1.01],[.72,-.98],[.82,-.72],[.86,-.5]]
  const g=new T.BufferGeometry(),points=[],faces=[]
  for(const [y,z] of profile)points.push(-.62,y,z,.62,y,z)
  for(let i=0;i<profile.length-1;i++)faces.push(2*i,2*i+1,2*i+2,2*i+1,2*i+3,2*i+2)
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setIndex(faces)
  g.computeVertexNormals()
  const o=new T.Mesh(g,m.plastico_4_4_4.clone())
  o.material.side=T.DoubleSide
  o.name='interior bulkhead'
  interior.add(o)
}

// What the bulbs behind the dash light up, and the lamps that come on alone.
const backlit=['tablero','boton','aguja']
const telltales={
  luces:v=>v.lights!==false,
  freno:v=>v.handbrake,
  // Both stay on with the ignition while the engine is not turning.
  aceite:v=>v.rpm<350,
  bateria:v=>v.rpm<350
}

/** Dash lighting. `ambient` is the light of the sky inside the cabin. */
export function dashLamps(m){
  return (view,ambient=1.2)=>{
    const dark=1-T.MathUtils.smoothstep(ambient,.42,1.15),on=view.lights===false?0:1
    for(const name of backlit)m[name].emissiveIntensity=on*(name==='aguja'?.55:.95)*dark
    for(const [name,lit] of Object.entries(telltales))m['testigo_'+name].emissiveIntensity=lit(view)?.55+.45*dark:0
  }
}

/** Build a private copy. Dents and the cabin light patch their own materials. */
export async function loadModel({id,colour,master=false}){
  // A failed download can be retried from the garage.
  const sheet=master?'master':id==='blanco-perla'?'blanco':'lider'
  const sheetOf=(key,url)=>sheets[key]??=picture(url).catch(e=>{sheets[key]=null;throw e})
  const face=master?'master':'lider'
  const [{parts,materials,images:shared,pivots,wheelTilt,needleTilt},letreros,tablero,noche]=await Promise.all([
    source??=unpack().catch(e=>{source=null;throw e}),
    sheetOf(sheet,letters[sheet]),sheetOf(face+' dials',faces[face].tablero),sheetOf(face+' night',faces[face].noche)])
  const images={...shared,letreros,tablero}
  const m={}
  for(const [name,d] of Object.entries(materials)){
    const paint=name==='pintura',glass=d.opacity<1
    m[name]=new (paint?T.MeshPhysicalMaterial:T.MeshStandardMaterial)({
      name:'Renault 4 '+name,color:new T.Color().setRGB(...d.color),metalness:d.metalness,
      roughness:name==='espejos'?.08:d.roughness,map:images[d.map]||null,alphaTest:d.cutout?.5:0,
      // Roof, pillars and doors are single sheets, seen from the seats, in the
      // mirrors and on the look back as often as from outside.
      side:T.DoubleSide,shadowSide:T.BackSide,transparent:glass,opacity:d.opacity,depthWrite:!glass
    })
    if(d.grain){
      m[name].normalMap=images[d.grain]
      m[name].normalScale.setScalar(.7)
    }
    if(paint){
      m[name].envMapIntensity=.62
      m[name].clearcoat=.6
      m[name].clearcoatRoughness=.12
    }
  }
  m.pintura.color.set(colour)
  for(const name of ['stop','direccionales_traseras','faros'])m[name].emissive.set(name==='stop'?0xff1206:name==='faros'?0xfff0d2:0xff6a08)
  m.faros.emissiveMap=m.faros.map
  for(const name of ['stop','direccionales_traseras','faros'])m[name].emissiveIntensity=0
  for(const name of [...backlit,...Object.keys(telltales).map(k=>'testigo_'+k)]){
    m[name].emissive.set(name==='aguja'?0xff6a10:0xffffff)
    if(name!=='aguja')m[name].emissiveMap=noche
    m[name].emissiveIntensity=0
  }
  // Pieces of the Curva Ciega cabin carry baked light at their corners and share
  // chrome and rubber with the body, which has none and would come out black.
  const plain=new Set(parts.filter(p=>!p.tints).map(p=>p.material)),baked={}
  const finish=p=>{
    if(!p.tints)return m[p.material]
    const own=baked[p.material]??=plain.has(p.material)?m[p.material].clone():m[p.material]
    own.vertexColors=true
    return own
  }
  const groups={}
  for(const p of parts){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.BufferAttribute(p.points.slice(),3))
    g.setAttribute('normal',new T.BufferAttribute(p.normals.slice(),3))
    if(p.coords)g.setAttribute('uv',new T.BufferAttribute(p.coords,2))
    // Light that the pieces keep from each other.
    if(p.tints)g.setAttribute('color',new T.BufferAttribute(p.tints,4,true))
    g.setIndex(new T.BufferAttribute(p.faces,1))
    const o=new T.Mesh(g,finish(p))
    o.name=p.part+' '+p.material
    o.castShadow=!m[p.material].transparent
    o.receiveShadow=true
    const group=groups[p.part]??=new T.Group()
    group.name=p.part
    group.add(o)
  }
  bulkhead(groups.interior,m)
  groups.volante.position.set(...pivots.volante)
  groups.volante.rotation.x=wheelTilt
  groups.aguja.position.set(...pivots.aguja)
  groups.aguja.rotation.x=needleTilt
  return {groups,m,pivots,wheelTilt}
}

// The needle rests pointing right. 312 degrees of dial, up to 180 km/h or the
// Master's 160, start 156 degrees left of the top. Speed is in km/h.
export const needle=(speed,top=180)=>(246-Math.min(top,Math.abs(speed))*312/top)*Math.PI/180
