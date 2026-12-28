import * as T from 'three'
import {DecalGeometry} from 'three/addons/geometries/DecalGeometry.js'
import {group,mesh,block,batch,tube,canvasMap} from '../dacia1300/cabParts.js'
import {headLining} from './cabins.js'
import {windscreenName} from './adornos.js'
import {cloth,common} from './interior.js'
import {finishes,weave,pad,beam,hood,ventSlats,knob,radio,seat,pedals,doorCard,belt,visors,gaiter} from './upholstery.js'

// The flat-bed tow truck. tools/carros/npr.py joins the cab and the bed. Here
// it gets its cabin, its signs and lamps, and the car that rides on the bed.
const ROOF=2.517,TAIL=3.994,SIDE=1.131
// The flat of the bed, and where its tail starts to slope down.
const DECK=1.087,KNEE=2.12,FALL=.0635

/** A left-hand cabin over the engine: flat dash, big wheel and a bench. */
function cabin(groups){
  const m=finishes({...common(),
    dash:{color:0x3b3e43,roughness:.82},vinyl:{color:0x45484d,roughness:.8},
    cloth:cloth(weave('#4b4f57',[['#6d737d',420,4],['#33363c',600,3]]),0x4b4f57),carpet:{color:0x1c1d1f,roughness:.95},roof:{color:0xb3b2ab,roughness:.95}})
  const o=group(groups.interior)
  beam(o,m.dash,[[-3.33,1.47],[-3.31,1.60,.02],[-3.10,1.635,.05],[-2.99,1.61,.03],[-2.905,1.41,.04],[-2.95,1.22,.04],[-3.16,1.13]],-.95,.95,{bow:.05,ends:false,tuck:[-3.12,-3.33]})
  // The wall ahead of the feet, and a clean rubber edge around the windscreen.
  block(o,m.vinyl,1.86,.60,.012,0,1.18,-3.235)
  tube(o,m.rubber,.036,[[-.955,1.645,-3.335],[-.5,1.635,-3.375],[0,1.632,-3.385],[.5,1.635,-3.375],[.955,1.645,-3.335]],24,8)
  for(const s of [-1,1])tube(o,m.rubber,.034,[[s*.952,1.64,-3.325],[s*.918,2.03,-3.10],[s*.872,2.39,-2.90]],12,8)
  // Rubber mats on the step in the floor, and trim on the wall behind.
  block(o,m.carpet,1.86,.012,.42,0,.911,-3.06)
  block(o,m.carpet,1.86,.012,.86,0,1.199,-2.27)
  block(o,m.carpet,1.86,.30,.012,0,1.05,-2.80,0,-.38)
  pad(o,m.vinyl,[1.78,.62,.03],{r:.012,crown:0},0,1.51,-1.845)
  hood(o,m.dash,{x:-.47,y:1.535,z:-2.895,width:.33,height:.125,wall:.016,depth:.15,tilt:-.39,rake:.04,round:.35,below:.95})
  // Face of the middle: vents, heater, radio and the ashtray, all leaning back.
  const face=(y,out=.004)=>-2.99+(1.61-y)*.425+out,lean=-.4
  for(const s of [-1,1])ventSlats(o,m.black,m.black,s*.055,1.565,face(1.565,.012),.098,.05,lean,4)
  block(o,m.black,.215,.062,.008,0,1.498,face(1.498),.004,lean)
  for(let i=-1;i<2;i++)knob(o,m.rubber,m.clear,i*.066,1.498,face(1.498,.008),.018,.015,lean)
  radio(o,m,0,1.436,face(1.436,.008),lean)
  for(const s of [-1,1])ventSlats(o,m.black,m.black,s*.80,1.555,face(1.555,.012),.10,.05,lean,4)
  // Switches of the beacons beside the clocks, with an amber lamp each.
  const amber=new T.MeshStandardMaterial({name:'Car trim beacon lamp',color:0xff9a1c,emissive:0xff7a00,emissiveIntensity:.7})
  for(let i=0;i<3;i++){
    const x=-.235+.042*i-.02
    block(o,m.black,.03,.042,.014,x,1.525,face(1.525,.006),.004,lean)
    block(o,amber,.012,.005,.003,x,1.540,face(1.540,.015),.001,lean)
  }
  pad(o,m.vinyl,[.46,.15,.03],{r:.012,crown:0},.47,1.50,face(1.50,.002),lean)
  block(o,m.black,.08,.02,.008,.47,1.55,face(1.55,.018),.004,lean)
  // Steering column down to the floor, with its stalks.
  tube(o,m.dash,.042,[[-.47,1.575,-2.70],[-.47,1.33,-2.86],[-.47,.93,-3.12]],14,16)
  for(const [s,up] of [[-1,.012],[1,.004]]){
    tube(o,m.black,.005,[[-.47+s*.035,1.57,-2.715],[-.47+s*.12,1.585+up,-2.70],[-.47+s*.165,1.592+up,-2.69]],8,8)
    tube(o,m.black,.008,[[-.47+s*.135,1.587+up,-2.697],[-.47+s*.185,1.595+up,-2.686]],1,10)
  }
  pedals(o,m,-.47,1.02,-3.10)
  // Long gear lever out of the engine cover.
  gaiter(o,m,-.03,1.204,-2.60,.075,.09)
  tube(o,m.metal,.009,[[-.03,1.27,-2.60],[-.03,1.33,-2.60]],1,10)
  seat(o,m,{x:-.47,z:-2.30,y:1.31,wide:.54,back:.60,lean:.18,bolster:.028,cross:6,rest:true})
  seat(o,m,{x:.42,z:-2.30,y:1.31,wide:.94,back:.60,lean:.18,bolster:.014,cross:6})
  for(const s of [-1,1]){
    doorCard(o,m,{s,x:.965,top:1.40,low:.98,from:-3.02,to:-1.93,lean:.02,strip:false})
    belt(o,m,s,[.90,.90],1.24,2.12,-1.90)
  }
  visors(o,m,{x:.45,y:2.355,z:-2.84,wide:.52,tilt:.35})
  headLining(o,m.roof,.84,[[-2.94,2.385],[-2.75,2.425],[-2.3,2.44],[-1.95,2.425],[-1.84,2.39]],x=>.05*(x/.84)**4)
  batch(o)
  for(const part of o.children){
    part.name='interior '+(part.material.name??'')
    part.castShadow=part.receiveShadow=true
  }
}

function write(c,text,x,y,wide,tall){
  c.font='bold 200px "Liberation Sans Narrow","Arial Narrow",Arial,sans-serif'
  c.textAlign='left';c.textBaseline='alphabetic'
  const m=c.measureText(text),left=m.actualBoundingBoxLeft,up=m.actualBoundingBoxAscent
  c.save();c.translate(x-wide/2,y-tall/2);c.scale(wide/(left+m.actualBoundingBoxRight),tall/(up+m.actualBoundingBoxDescent))
  c.fillText(text,left,up);c.restore()
}
/** The number of the plate again, on both doors and on the roof of the cab. */
function signs(groups,entry){
  const map=typeof document==='undefined'?null:canvasMap(1024,420,(c,w,h)=>{
    c.fillStyle='#f5f5f1';c.beginPath();c.roundRect(6,6,w-12,h-12,30);c.fill()
    c.strokeStyle='#101010';c.lineWidth=14;c.beginPath();c.roundRect(22,22,w-44,h-44,22);c.stroke()
    c.fillStyle='#101010'
    write(c,entry.registration.replace(' ',''),w/2,h/2,w*.84,h*.58)
  })
  if(map)map.anisotropy=8
  const m=new T.MeshStandardMaterial({name:'Car sign',map,transparent:true,depthWrite:false,roughness:.4,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3})
  const paint=groups.carroceria.children.filter(o=>o.material.name==='Car pintura')
  const onto=(at,turn,size)=>{
    for(const panel of paint){
      const g=new DecalGeometry(panel,new T.Vector3(...at),turn,new T.Vector3(...size))
      if(!g.attributes.position.count)continue
      const o=new T.Mesh(g,m)
      o.name='carroceria sign'
      o.receiveShadow=true
      groups.carroceria.add(o)
    }
  }
  for(const s of [-1,1])onto([s*1,1.33,-2.495],new T.Euler(0,s*Math.PI/2,0),[.49,.2,.12])
  onto([0,ROOF,-2.2],new T.Euler(-Math.PI/2,0,0),[1.2,.492,.2])
}
/** Tail lamps, reflectors and the winch, which the bed came without. */
function tail(groups,make){
  const o=group(groups.carroceria),red=make('stop',0xa3121a),amber=make('direccional',0xd6680e),white=make('cromo',0xe2e2de),black=make('negro',0x141416),steel=make('cromo',0x9a9da1)
  for(const s of [-1,1]){
    block(o,black,.46,.115,.02,s*.80,.70,TAIL,.006)
    block(o,red,.20,.085,.02,s*.88,.70,TAIL+.012,.008)
    block(o,amber,.11,.085,.02,s*.715,.70,TAIL+.012,.008)
    block(o,white,.07,.085,.02,s*.615,.70,TAIL+.012,.008)
    // Mud flaps behind the rear wheels.
    block(o,black,.52,.36,.012,s*.83,.42,2.80,.004)
  }
  // Winch behind the cab, with its drum and rollers.
  block(o,black,.52,.05,.26,0,DECK+.025,-1.38,.008)
  for(const s of [-1,1])block(o,black,.03,.20,.22,s*.20,DECK+.12,-1.38,.01)
  mesh(o,new T.CylinderGeometry(.062,.062,.38,24),steel,0,DECK+.13,-1.38,0,0,Math.PI/2)
  block(o,black,.14,.15,.17,.30,DECK+.10,-1.38,.02)
  batch(o)
  for(const part of [...o.children]){
    part.castShadow=part.receiveShadow=true
    groups.carroceria.add(part)
  }
  groups.carroceria.remove(o)
}
export function camabajaCabin(groups,make,entry){
  cabin(groups)
  signs(groups,entry)
  windscreenName(groups)
  tail(groups,make)
}

// Two turning beacons on the roof. In each amber dome a mirror goes round
// a bulb: the beam sweeps over the road, and flares when it meets the eye.
const beaconTurns=1.6
function beacons(shell){
  const o=group(shell,0,ROOF,-2.86)
  o.name='licuadoras'
  const black=new T.MeshStandardMaterial({name:'Beacon base',color:0x151517,roughness:.6})
  const dome=new T.MeshStandardMaterial({name:'Beacon dome',color:0xff8a10,emissive:0xff6a00,emissiveIntensity:.35,roughness:.12,transparent:true,opacity:.62,depthWrite:false})
  const chrome=new T.MeshStandardMaterial({name:'Beacon mirror',color:0xf3e6d0,roughness:.12,metalness:.95,emissive:0xffa030,emissiveIntensity:.9,side:T.DoubleSide})
  const bulb=new T.MeshBasicMaterial({name:'Beacon bulb',color:0xffd58a,toneMapped:false})
  const light={blending:T.AdditiveBlending,transparent:true,depthWrite:false,toneMapped:false,fog:false}
  const glow=typeof document==='undefined'?null:canvasMap(128,128,(c,w,h)=>{
    const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2)
    g.addColorStop(0,'rgba(255,214,140,1)');g.addColorStop(.18,'rgba(255,150,30,.75)');g.addColorStop(.5,'rgba(255,110,0,.18)');g.addColorStop(1,'rgba(255,90,0,0)')
    c.fillStyle=g;c.fillRect(0,0,w,h)
  })
  // The beam: a flat cone, brightest at the lens and gone at its far end.
  const ray=new T.BufferGeometry(),far=3.4,points=[],shades=[],faces=[],n=10
  for(const [r,k] of [[.09,.55],[1.1,.2],[far,0]])for(let i=0;i<=n;i++){
    const a=(i/n-.5)*.42,edge=1-Math.abs(i/n-.5)*2
    points.push(Math.sin(a)*r,0,-Math.cos(a)*r)
    shades.push(k*edge,k*edge*.52,k*edge*.06)
  }
  for(let j=0;j<2;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;faces.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}
  ray.setAttribute('position',new T.Float32BufferAttribute(points,3))
  ray.setAttribute('color',new T.Float32BufferAttribute(shades,3))
  ray.setIndex(faces)
  block(o,black,1.36,.035,.16,0,.0175,0,.012)
  for(const s of [-1,1])block(o,black,.05,.03,.20,s*.6,.005,0,.008)
  const heads=[-1,1].map(s=>{
    const head=group(o,s*.5,.035,0)
    mesh(head,new T.CylinderGeometry(.088,.094,.03,32),black,0,.015,0)
    const profile=[[.082,0],[.082,.09],[.074,.128],[.05,.152],[0,.16]].map(([x,y])=>new T.Vector2(x,y))
    mesh(head,new T.LatheGeometry(profile,32),dome,0,.03,0).renderOrder=2
    const rotor=group(head,0,.03,0)
    // Half a bowl behind the bulb.
    mesh(rotor,new T.SphereGeometry(.052,20,12,0,Math.PI),chrome,0,.068,.006)
    mesh(rotor,new T.SphereGeometry(.013,12,10),bulb,0,.068,-.004)
    const beam=mesh(rotor,ray,new T.MeshBasicMaterial({name:'Beacon beam',vertexColors:true,side:T.DoubleSide,...light}),0,.068,0)
    beam.renderOrder=3
    const flare=new T.Sprite(new T.SpriteMaterial({name:'Beacon flare',map:glow,color:0xffa53a,...light}))
    flare.position.set(0,.10,0)
    flare.renderOrder=4
    head.add(flare)
    for(const part of [beam,flare])part.castShadow=part.receiveShadow=false
    const eye=new T.Vector3(),ahead=new T.Vector3()
    // Seen from this camera, how squarely does the mirror face it?
    flare.onBeforeRender=(renderer,scene,camera)=>{
      head.getWorldPosition(eye)
      eye.sub(ahead.setFromMatrixPosition(camera.matrixWorld)).setY(0).normalize()
      ahead.setFromMatrixColumn(rotor.matrixWorld,2).setY(0).normalize()
      flare.material.opacity=flare.userData.strength*(.12+.88*Math.max(0,eye.dot(ahead))**14)
    }
    flare.userData.strength=.6
    return {rotor,beam,flare,s}
  })
  return (time,lit)=>{
    for(const {rotor,beam,flare,s} of heads){
      rotor.rotation.y=(s<0?0:2.1)-time*beaconTurns*2*Math.PI
      beam.material.opacity=.22+.78*lit
      flare.userData.strength=.55+.45*lit
      flare.scale.setScalar(.55+.75*lit)
    }
    dome.emissiveIntensity=.35+.9*lit
  }
}
/** Amber markers along both sides, on the cab and on the bed. */
function markers(shell){
  const amber=new T.MeshStandardMaterial({name:'Side marker',color:0xff8c12,emissive:0xff7000,emissiveIntensity:.3,roughness:.25})
  const base=new T.MeshStandardMaterial({name:'Side marker base',color:0x141416,roughness:.7})
  const o=group(shell)
  o.name='luces laterales'
  for(const s of [-1,1])for(const [y,z,x=SIDE] of [[1.045,-1.25],[1.045,-.2],[1.045,.85],[1.045,1.9],[.87,3.0],[.82,3.78]]){
    block(o,base,.012,.056,.13,s*x,y,z,.004)
    block(o,amber,.02,.036,.105,s*(x+.008),y,z,.007)
  }
  batch(o)
  return lit=>{amber.emissiveIntensity=.3+2.4*lit}
}

/** A whole car, wheels and plates included, standing on the bed. */
async function passenger(shell,entry){
  const [{loadModel,plates},{badges}]=await Promise.all([import('./model.js'),import('./badges.js')])
  const {groups,spec,pivots}=await loadModel(entry),car=group(shell)
  car.name='carga'
  const {carroceria,vidrios,interior,limpiabrisas,volante,tapas,faros,llanta,dados}=groups
  car.add(carroceria,vidrios,interior,limpiabrisas,volante,tapas,faros,plates(entry,spec.places),badges(spec.badges))
  if(dados)car.add(dados)
  const [track,radius,base]=pivots.llanta
  // Straps over the tyres hold it down.
  const strap=new T.MeshStandardMaterial({name:'Tie-down strap',color:0xd9641a,roughness:.85,side:T.DoubleSide})
  for(const s of [-1,1])for(const end of [-1,1]){
    const wheel=llanta.clone()
    wheel.position.set(track*s,radius,base*end)
    if(s<0)wheel.rotation.y=Math.PI
    car.add(wheel)
    mesh(car,new T.CylinderGeometry(radius+.004,radius+.004,.05,28,1,true,Math.PI*.12,Math.PI*.76),strap,track*s,radius,base*end,0,0,Math.PI/2)
    for(const way of [-1,1])block(car,strap,.05,.003,.24,track*s,.075,base*end+way*(radius*.86+.09),0,way*.5)
  }
  const length=2*base,z=DECK_FRONT+base
  const height=at=>DECK-Math.max(0,at-KNEE)*FALL
  const front=height(z-base),rear=height(z+base)
  car.position.set(0,(front+rear)/2,z)
  car.rotation.x=(front-rear)/length
  return car
}
// Where the front axle of the load stands.
const DECK_FRONT=-.30

/** What the truck carries outside. The cockpit does without it. */
export async function equip(shell,entry){
  const spin=beacons(shell),glow=markers(shell)
  if(entry.cargo)await passenger(shell,entry.cargo)
  return (view,lit)=>{
    spin(view.rainClock??performance.now()/1000,Math.min(1,lit))
    glow(Math.min(1,lit))
  }
}
/** The second tyre of each pair behind, inside the first. */
export function twin(rolling,wheel){
  const inner=wheel.clone()
  inner.position.x-=.262
  rolling.add(inner)
}
