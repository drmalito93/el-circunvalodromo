import test from 'node:test'
import assert from 'node:assert/strict'
import {own} from '../src/variant.js'
import {garageScreen,brandScreen,home,modesScreen,modeIndex} from '../src/menus.js'
import {phrases} from '../src/spanish.js'
import {brandLogo} from '../src/brandLogos.js'
import {brandOf,modelOf,brandsOf,assembledInColombia} from '../src/brands.js'
import {specialsOf,channel} from '../src/almanejo.js'
import {stages} from '../src/stages.js'
import {cars,firstCar,inLivery} from '../src/cars/index.js'
import {Vehicle,neutralInput} from '../src/physics.js'
import {driverInput} from '../tools/pilot.js'
import {build} from './stageWorld.js'
import {remoteStands} from '../src/world/copse.js'
import {crown} from '../src/surface.js'
import {trackWalls} from '../src/circunvalar/scene.js'
import {climb,inTheWay} from '../src/circunvalar/hills.js'

// Run with VITE_STAGE=circunvalar to cover every stage and its garage.
for(const track of stages.filter(s=>s.andes&&!s.hills))test(track.name,async t=>{
  const world=build(track)

  await t.test('every body finishes on autopilot without touching anything',()=>{
    // The saloon, and three of the others in turn, so each one gets a stage.
    const at=stages.indexOf(track),others=cars.filter(car=>car!==firstCar)
    for(const car of [firstCar,...[0,3,6].map(i=>others[(at+i)%others.length])]){
      const v=new Vehicle(track,car.dynamics,undefined,world.course)
      for(let i=0;i<120*900&&!v.finished&&!v.retired;i++)v.advance(driverInput(v,v.climate.wetness?21:24))
      assert.equal(v.finished,true,car.name)
      assert.equal(v.impactCount,0,car.name)
    }
  })

  await t.test('nothing stands in the carriageway, and its surface is the one drawn',()=>{
    for(const o of world.course.objects){
      const q=world.nearest(o.x,o.z),y=track.sample(q.s).y
      if(q.s<=0||q.s>=track.length||o.y>y+4||o.y+o.h<y)continue
      assert.ok(q.d>track.edge(q.s,q.lateral)-.35,`object at ${q.s}, ${q.lateral}`)
    }
    let rough=0,bare=0
    for(let s=0;s<track.length;s+=2){
      const p=track.sample(s)
      for(const d of [-p.left+.4,-1.5,0,1.5,p.right-.4]){
        const x=p.x+Math.cos(p.heading)*d,z=p.z+Math.sin(p.heading)*d
        if(!world.survey.traffic(x,z)){bare++;continue}
        const gap=Math.abs(world.ground(x,z)-p.y-p.bank*d-crown(d))
        assert.ok(gap<.12,`step of ${gap} at ${s}, ${d}`)
        if(gap>.04)rough++
      }
    }
    // The run-up and the run-out stay on the avenue too.
    const lift=Math.max(...[-20,-10,track.length+10,track.length+20].map(s=>{
      const p=track.sample(s)
      return Math.abs(world.ground(p.x,p.z)-p.y)
    }))
    assert.ok(lift<.15,`step of ${lift} outside timing`)
    assert.ok(bare<4,`${bare} spots without asphalt`)
    assert.ok(rough<track.length*.01,`${rough} uneven spots`)
  })

  await t.test('the other carriageway is paved and drives like the first',()=>{
    let tried=0
    for(let s=300;s<track.length-300&&tried<4;s+=40){
      const spot=[-9,-10,-11,-12,-13,-14,-16,-18].find(d=>[0,5,10,15].every(l=>[-2.4,0,2.4].every(e=>{
        const p=track.sample(s+l),x=p.x+Math.cos(p.heading)*(d+e),z=p.z+Math.sin(p.heading)*(d+e)
        return world.survey.traffic(x,z)&&Math.abs(world.ground(x,z)-p.y)<3&&Math.abs(p.curvature)<.003
      })))
      if(!spot)continue
      tried++
      const v=new Vehicle(track,firstCar.dynamics,undefined,world.course)
      const p=track.sample(s),co=Math.cos(p.heading),si=Math.sin(p.heading)
      const x=p.x+co*spot,z=p.z+si*spot,y=world.ground(x,z)
      v.s=s;v.offset=spot
      v.field={x,z,y,heading:p.heading,grade:0,cross:0,slope:0,bank:0,referenceRate:0,from:s,along:0,missed:false,rough:0,air:0}
      for(let i=0;i<480;i++)v.advance({...neutralInput(),gas:.8})
      assert.ok(v.field&&!v.excursion&&!v.impactCount,`stopped at ${s}, ${spot}`)
      assert.ok(v.u>3,`no grip at ${s}, ${spot}: ${v.u}`)
      assert.ok(v.gravel<.05,`loose ground at ${s}, ${spot}`)
      assert.ok(Math.abs(v.field.y-world.ground(v.field.x,v.field.z))<.1,`not on the ground at ${s}, ${spot}`)
    }
    // A short cut may run where the two are far apart. Its whole run is tried too.
    if(track.id!=='circunvalar'&&!track.source)assert.ok(tried,'no second carriageway found')
  })

  await t.test('spectators keep off both carriageways',()=>{
    const {groups,people}=world.course.crowd
    assert.ok(people.length>12)
    for(const {group,home} of people){
      const {x,z}=groups[group].nodes[home]
      assert.ok(!world.survey.traffic(x,z))
    }
  })

  await t.test('the distant woodland stays away from the whole avenue',()=>{
    // The verges have their own trees. Billboards begin beyond them.
    for(const tree of remoteStands(world).flat())assert.ok(world.nearest(tree.x,tree.z).d>=110)
  })
})

test('the Renault 4 shows both faces of its body panels',{skip:!cars.some(c=>c.id==='renault-4-lider')},async()=>{
  const {readFileSync}=await import('node:fs'),fetched=globalThis.fetch
  globalThis.fetch=async()=>new Response(readFileSync(new URL('../public/renault4/car.bin',import.meta.url)))
  try{
    const {loadModel}=await import('../src/cars/renault4/model.js'),{DoubleSide}=await import('three')
    const {m}=await loadModel({colour:'#6b8496'})
    for(const material of Object.values(m))assert.equal(material.side,DoubleSide,material.name)
  }finally{globalThis.fetch=fetched}
})

test('the hand finds the handbrake between the seats, within reach of the driver',{skip:!own},async()=>{
  const T=await import('three'),{handbrake}=await import('../src/cars/renault4/handbrake.js')
  const {cabinMaterials}=await import('../src/cars/dacia1300/cabParts.js'),{fittings}=await import('../src/cars/bogota/fittings.js')
  const {perch}=await import('../src/drivingViews.js')
  const page=globalThis.document
  const ink=new Proxy({},{get:(o,k)=>k==='createImageData'?(w,h)=>({data:new Uint8ClampedArray(w*h*4)}):()=>ink,set:()=>true})
  globalThis.document={createElement:()=>({getContext:()=>ink})}
  const car=new T.Group(),handle=new T.Vector3()
  try{
    const pull=handbrake(car,cabinMaterials())
    pull(0,handle)
    const low=handle.y
    pull(1,handle)
    // The seats meet at x .014 and their cushions reach .60, far from the pedals at z -.6.
    assert.ok(Math.abs(handle.x-.014)<.01&&handle.y>.62&&handle.z>-.2&&handle.z<.1,handle.toArray().join())
    assert.ok(handle.y>low+.03)
  }finally{globalThis.document=page}
  // Upper arm and forearm add up to .633; the arm ends at the wrist, not at the palm.
  const {armPose}=await import('../src/cars/dacia1300/driver.js')
  const pose=armPose(new T.Group(),1)
  const reach=(key,at)=>{
    const grip=new T.Vector3(...at).sub(new T.Vector3(...perch(key).origin))
    const {shoulder,wrist,hand}=pose(0,{change:0,brake:1,handle:grip,knob:grip})
    assert.ok(hand.distanceTo(grip)<1e-6,key)
    return shoulder.distanceTo(wrist)
  }
  assert.ok(reach('renault4',handle.toArray())<.63)
  for(const [key,spec] of Object.entries(fittings))if(spec.handbrake){
    // The old Toyotas pull theirs out from under the dash, beside the wheel.
    const [x,,z]=spec.handbrake,pull=z<spec.wheel.at[2]&&x>spec.wheel.at[0]+.1&&x<0
    assert.ok(Math.abs(x)<.04||pull,key)
    assert.ok(reach(key,spec.handbrake)<.63,key)
  }
})

test('the Renault 4 lever goes to the slot of each gear',async()=>{
  const {lever}=await import('../src/cars/renault4/lever.js'),{gate}=await import('../src/cars/dacia1300/movements.js')
  const at=Object.fromEntries([1,2,3,4,-1].map(gear=>[gear,lever(gate({gear}),gear).knob])),[x,,z]=lever({longitudinal:0,horizontal:0},0).knob
  // Ahead is -Z: first and third in front, second and fourth straight behind them.
  for(const gear of [1,3])assert.ok(at[gear][2]<z-.02,`${gear} is ahead`)
  for(const gear of [2,4,-1])assert.ok(at[gear][2]>z+.02,`${gear} is back`)
  assert.equal(at[1][0],at[2][0])
  assert.equal(at[3][0],at[4][0])
  assert.ok(at[1][0]<x-.015&&at[3][0]>x+.015&&at[-1][0]>at[4][0]+.015,'three planes, reverse on the right')
})

test('the Renault 4 dash lights up after dark, and its needle follows the dial',{skip:!cars.some(c=>c.id==='renault-4-lider')},async()=>{
  const {readFileSync}=await import('node:fs'),fetched=globalThis.fetch
  globalThis.fetch=async()=>new Response(readFileSync(new URL('../public/renault4/car.bin',import.meta.url)))
  try{
    const {loadModel,dashLamps,needle}=await import('../src/cars/renault4/model.js')
    const {m}=await loadModel({colour:'#6b8496'}),lamps=dashLamps(m),glow=name=>m[name].emissiveIntensity
    lamps({rpm:2000,lights:true},1.2)
    assert.equal(glow('tablero'),0,'dark dash in daylight')
    lamps({rpm:2000,lights:true},.3)
    assert.ok(glow('tablero')>.8&&glow('boton')>.8&&glow('aguja')>.4&&glow('testigo_luces')>.8)
    assert.ok(!glow('testigo_aceite')&&!glow('testigo_freno'))
    lamps({rpm:0,lights:false,handbrake:true},.3)
    assert.ok(!glow('tablero')&&!glow('testigo_luces')&&glow('testigo_aceite')&&glow('testigo_freno'))
    // Straight up halfway round, for either dial.
    for(const top of [160,180])assert.ok(Math.abs(needle(top/2,top)-Math.PI/2)<1e-9)
  }finally{globalThis.fetch=fetched}
})

test('the automatic Gordini leaves first gear on every climb',{skip:!own},()=>{
  const {dynamics}=cars.find(c=>c.id==='renault-12-gordini')
  for(const track of stages.filter(s=>s.andes&&!s.hills))for(const gas of [0,.5,1]){
    const v=new Vehicle(track,dynamics)
    for(let i=0;i<360;i++)v.stage(gas,1/120)
    for(let i=0;i<120*8;i++)v.advance({...driverInput(v,60),gas:1,brake:0})
    assert.ok(v.gear>1,`${track.name}, throttle ${gas}: still in first after 8 s`)
  }
})

test('every clutch holds the engine, so the revs come down after a shift',()=>{
  for(const {id,dynamics:d} of cars){
    const peak=Math.max(...d.torque.map(([,nm])=>nm))
    assert.ok((d.clutchCapacity??145)>=peak*1.2,`${id}: ${d.clutchCapacity??145} N m for ${peak.toFixed(0)}`)
  }
})

test('each Bogotá car has its whole model, furnished and seen from both sides',{skip:!cars.some(c=>c.id==='renault-logan')},async t=>{
  const {readFileSync}=await import('node:fs'),fetched=globalThis.fetch,{DoubleSide,FrontSide,BackSide,Box3,Matrix4,Vector3,Quaternion,Euler}=await import('three')
  const {bogota}=await import('../src/cars/bogota/index.js'),{loadModel}=await import('../src/cars/bogota/model.js')
  globalThis.fetch=async url=>new Response(readFileSync(new URL('../public'+url,import.meta.url)))
  try{
    for(const car of bogota)await t.test(car.name,async()=>{
      assert.ok(cars.some(c=>c.id===car.id))
      assert.equal(new Set(car.liveries.map(l=>l.id)).size,car.liveries.length)
      const {groups,all,pivots,spec}=await loadModel(car.livery),{dynamics:d}=car
      // A lined body shows its paint outside and the lining from within.
      const shell=groups.carroceria.children,lined=m=>spec.lining&&shell.filter(o=>o.material===m)
        .every(o=>shell.some(q=>q.geometry===o.geometry&&q.material.side===BackSide))
      for(const m of all)assert.ok(m.side===DoubleSide||m.side===FrontSide&&lined(m),m.name)
      for(const name of ['carroceria','vidrios','interior','llanta'])assert.ok(groups[name].children.length,name)
      const {min,max}=new Box3().setFromObject(groups.carroceria)
      assert.ok(Math.abs(max.z-min.z-2*d.halfLength)<.13,`length ${max.z-min.z}`)
      // The road model, the drawn wheels and the balance share one set of axles.
      const [track,radius,base]=pivots.llanta
      assert.ok(Math.abs(track*2-d.track)<.006&&Math.abs(radius-d.wheelRadius)<.008&&Math.abs(base*2-d.wheelbase)<.004,JSON.stringify(pivots))
      assert.ok(spec.wheel.at[0]<0&&spec.dials.at[2]<spec.wheel.at[2],'dials ahead of a left-hand wheel')
      // The live reflection lies over the model's own mirror, never behind it.
      const [gx,gy,gz,wide,tall,turn]=spec.glass
      const face=new Matrix4().compose(new Vector3(gx,gy,gz),new Quaternion().setFromEuler(new Euler(-.03,turn,0,'YXZ')),new Vector3(wide,tall,1)).invert()
      for(const o of groups.carroceria.children.filter(o=>o.material.name==='Car espejo')){
        const at=o.geometry.attributes.position,p=new Vector3()
        for(let i=0;i<at.count;i++){
          p.fromBufferAttribute(at,i).applyMatrix4(face)
          if(Math.abs(p.x)<.066&&Math.abs(p.y)<.04&&Math.abs(p.z)<.1)assert.ok(p.z<.0131,`mirror ${(p.z*1000).toFixed(1)} mm`)
        }
      }
    })
  }finally{globalThis.fetch=fetched}
})

test('the wheels drawn after real ones stay within the rim that the gloves hold',async()=>{
  const {steeringWheel}=await import('../src/cars/bogota/steeringWheel.js'),{Vector3}=await import('three')
  for(const style of ['logan','spark','monza','fj40','fiat147','swift','corsa','dart','fiat750z','escarabajo','captiva','carens','duster','sprinter','squarebody','durastar','prado','lc78','hilux','corollacross']){
    const wheel=steeringWheel({style}),p=new Vector3(),names=new Set()
    let reach=0
    wheel.updateMatrixWorld(true)
    wheel.traverse(o=>{
      if(!o.isMesh)return
      names.add(o.material.name)
      const at=o.geometry.attributes.position
      for(let i=0;i<at.count;i++){
        p.fromBufferAttribute(at,i).applyMatrix4(o.matrixWorld)
        assert.ok(Number.isFinite(p.x+p.y+p.z),style)
        reach=Math.max(reach,Math.hypot(p.x,p.y))
      }
    })
    assert.ok(Math.abs(reach-.19)<.001,`${style} reaches ${reach}`)
    assert.ok(names.has('Car wheel hub'),style+' has a cover')
  }
})

test('the pop-up lamps of the 323F stay under the bonnet until the lights come on',{skip:!cars.some(c=>c.id==='mazda-323f')},async t=>{
  const {readFileSync}=await import('node:fs'),fetched=globalThis.fetch,{Box3}=await import('three')
  const {createExterior}=await import('../src/cars/bogota/exterior.js'),car=cars.find(c=>c.id==='mazda-323f')
  globalThis.fetch=async url=>new Response(readFileSync(new URL('../public'+url,import.meta.url)))
  t.after(()=>{globalThis.fetch=fetched})
  const {root,setFinish,update}=await createExterior(car.livery),lids=root.getObjectByName('tapas')
  const lamp=lids.children.find(o=>o.material.name==='Car faro')
  assert.ok(lamp,'each lamp turns with its lid')
  const at=lights=>{
    setFinish(null,0,0,lights)
    update()
    root.updateMatrixWorld(true)
    return new Box3().setFromObject(lamp,true)
  }
  const down=at(0),up=at(1)
  assert.ok(down.max.y<.58,`closed at ${down.max.y}`)
  assert.ok(up.min.y>.57&&up.max.z-up.min.z<.06,`open: ${JSON.stringify(up)}`)
})

test('the Dodge P300 has the low roof, the cross in the grille and the wheel of the Dart, and the Chevrolet the raised one',{skip:!cars.some(c=>c.id==='dodge-p300')},async()=>{
  const {readFileSync}=await import('node:fs'),fetched=globalThis.fetch,{Box3}=await import('three')
  const {loadModel}=await import('../src/cars/bogota/model.js'),{fittings}=await import('../src/cars/bogota/fittings.js')
  const {liveries}=cars.find(c=>c.id==='dodge-p300')
  globalThis.fetch=async url=>new Response(readFileSync(new URL('../public'+url,import.meta.url)))
  try{
    assert.deepEqual(liveries.map(l=>l.model3d),['busetap300','busetapajaro','busetaplana'])
    const height=g=>new Box3().setFromObject(g.carroceria.getObjectByName('Car techo')??g.carroceria).max.y
    const bus=cars.find(c=>c.id==='chevrolet-buseta')
    assert.deepEqual(bus.liveries.map(l=>l.model3d),['buseta','busetaporcelana'])
    const chevrolet=(await loadModel(bus.livery)).groups
    assert.equal(chevrolet.carroceria.getObjectByName('malla'),undefined)
    assert.ok(chevrolet.interior.getObjectByName('tablas')&&fittings.buseta.trinkets.dog)
    assert.equal(new Set(liveries.map(l=>l.registration)).size,3)
    const roof=height(chevrolet)
    for(const l of liveries){
      const {groups}=await loadModel(l)
      assert.notEqual(height(groups),roof)
      assert.ok(groups.carroceria.getObjectByName('malla'),'the mesh behind the cross')
      assert.ok(groups.interior.getObjectByName('tablas'),'the route boards')
      assert.equal(groups.carroceria.children.filter(o=>o.name==='letrero').length,2,'Servicio Ejecutivo')
      assert.equal(fittings[l.model3d].wheel.style,'dart')
      assert.ok(fittings[l.model3d].trinkets.dog)
    }
  }finally{globalThis.fetch=fetched}
})

test('the International DuraStar 4300 carries its own brand, five shutters a side and two hand trucks',{skip:!cars.some(c=>c.id==='international-4300-gasimba')},async()=>{
  const {readFileSync}=await import('node:fs'),fetched=globalThis.fetch,{Box3,Vector3}=await import('three')
  const {loadModel}=await import('../src/cars/bogota/model.js'),{fittings}=await import('../src/cars/bogota/fittings.js')
  const truck=cars.find(c=>c.id==='international-4300-gasimba')
  globalThis.fetch=async url=>new Response(readFileSync(new URL('../public'+url,import.meta.url)))
  try{
    const {groups}=await loadModel(truck.livery),named=n=>groups.carroceria.children.filter(o=>o.name===n)
    assert.equal(named('persiana').length,2)
    for(const o of named('persiana')){
      const box=new Box3().setFromObject(o),size=box.getSize(new Vector3())
      assert.ok(box.min.x>1||box.max.x<-1,'each picture stays on its side')
      assert.ok(size.z>5&&size.y>2.3,JSON.stringify(size))
      const uv=o.geometry.attributes.uv.array
      assert.ok(uv.every(v=>v>-.01&&v<1.01),'the picture covers the shutters once')
    }
    for(const n of ['letrero puerta','letrero numero'])assert.equal(named(n).length,2,n)
    for(const n of ['letrero frente','letrero cola'])assert.equal(named(n).length,1,n)
    assert.ok(groups.interior.getObjectByName('palanca'))
    assert.equal(fittings.gasimba.wheel.style,'durastar')
    // Nothing of the cabin may stand out of the cab.
    const inside=new Box3().setFromObject(groups.interior.getObjectByName('interior Car trim dash'))
    assert.ok(inside.min.z>-2.46&&inside.max.z<-1.2&&inside.max.x<1.02,JSON.stringify(inside))
    const whole=new Box3().setFromObject(groups.carroceria)
    assert.ok(Math.abs(whole.max.y-3.44)<.08&&whole.max.z<2*truck.dynamics.halfLength,JSON.stringify(whole))
  }finally{globalThis.fetch=fetched}
})

test('the SITP bus fits its cabin inside the wall, carries its number and shows the route at both ends',{skip:!cars.some(c=>c.id==='chevrolet-nqr-sitp')},async()=>{
  const {readFileSync}=await import('node:fs'),fetched=globalThis.fetch,{Box3}=await import('three')
  const {loadModel}=await import('../src/cars/bogota/model.js'),{fittings}=await import('../src/cars/bogota/fittings.js'),{body}=await import('../src/cars/bogota/sitp.js')
  const bus=cars.find(c=>c.id==='chevrolet-nqr-sitp')
  globalThis.fetch=async url=>new Response(readFileSync(new URL('../public'+url,import.meta.url)))
  try{
    const {groups}=await loadModel(bus.livery),named=n=>groups.carroceria.children.filter(o=>o.name===n)
    for(const n of ['letrero numero','letrero placa','letrero punto ciego'])assert.equal(named(n).length,2,n)
    assert.equal(groups.interior.getObjectByName('tablero de ruta').children.length,3)
    assert.equal(fittings.sitp.wheel.style,'nqr')
    // The paint and the model share one plan: a point of the wall comes back to its place.
    for(const u of [.3,1.2,3,6,9.2,9.8])for(const y of [.6,1.2,2])assert.ok(Math.abs(body.around(...body.wall(u,y,1))-u)<.02,u+' '+y)
    const inside=new Box3().setFromObject(groups.interior),whole=new Box3().setFromObject(groups.carroceria)
    assert.ok(inside.max.x<1.16&&inside.min.x>-1.16&&inside.min.z>whole.min.z&&inside.max.z<whole.max.z&&inside.max.y<whole.max.y,JSON.stringify([inside,whole]))
    // Low enough for the footbridge with least room of the map.
    assert.ok(whole.max.y<3.75&&whole.max.z-whole.min.z<=2*bus.dynamics.halfLength,JSON.stringify(whole))
  }finally{globalThis.fetch=fetched}
})
test('the hybrid of the Séptima fits its cabin, has doors on both sides and shows its made-up name, number and route',{skip:!cars.some(c=>c.id==='volvo-b215rh-hibrido')},async()=>{
  const {readFileSync}=await import('node:fs'),fetched=globalThis.fetch,{Box3}=await import('three')
  const {loadModel}=await import('../src/cars/bogota/model.js'),{fittings}=await import('../src/cars/bogota/fittings.js'),{body}=await import('../src/cars/bogota/hibrido.js')
  const {sloganOf}=await import('../src/slogans.js'),bus=cars.find(c=>c.id==='volvo-b215rh-hibrido')
  assert.equal(sloganOf(bus),'Híbrido: Funciona con diesel e impuestos')
  globalThis.fetch=async url=>new Response(readFileSync(new URL('../public'+url,import.meta.url)))
  try{
    const {groups}=await loadModel(bus.livery),named=n=>groups.carroceria.children.filter(o=>o.name===n)
    for(const n of ['letrero numero','letrero placa'])assert.equal(named(n).length,2,n)
    assert.ok(groups.interior.getObjectByName('tablero de ruta'))
    assert.equal(fittings.hibrido.wheel.style,'volvobus')
    for(const u of [.3,1.2,3,6,9.2,13])for(const y of [.6,1.2,2])assert.ok(Math.abs(body.around(...body.wall(u,y,1))-u)<.02,u+' '+y)
    const inside=new Box3().setFromObject(groups.interior),whole=new Box3().setFromObject(groups.carroceria)
    assert.ok(inside.max.x<1.27&&inside.min.x>-1.27&&inside.min.z>whole.min.z&&inside.max.z<whole.max.z&&inside.max.y<whole.max.y,JSON.stringify([inside,whole]))
    assert.ok(whole.max.y<3.75&&whole.max.z-whole.min.z<=2*bus.dynamics.halfLength+.05,JSON.stringify(whole))
  }finally{globalThis.fetch=fetched}
})
test('the busetas carry their ornaments, with dice and the sticker only in some',{skip:!cars.some(c=>c.id==='dodge-p300')},async()=>{
  const {readFileSync}=await import('node:fs'),fetched=globalThis.fetch,{Group}=await import('three')
  const {loadModel}=await import('../src/cars/bogota/model.js'),{fittings}=await import('../src/cars/bogota/fittings.js'),{ornaments}=await import('../src/cars/bogota/adornos.js')
  globalThis.fetch=async url=>new Response(readFileSync(new URL('../public'+url,import.meta.url)))
  try{
    const wanted={buseta:[true,true],busetap300:[true,false],busetapajaro:[false,true],busetaplana:[false,false],busetaporcelana:[false,false]}
    for(const l of ['chevrolet-buseta','dodge-p300'].flatMap(id=>{const c=cars.find(c=>c.id===id);return c.liveries??[c.livery]})){
      const {groups}=await loadModel(l),[dice,sticker]=wanted[l.model3d]
      for(const name of ['estampita','divino nino'])assert.ok(groups.interior.getObjectByName(name),l.model3d+' '+name)
      // The private one charges no fare.
      for(const name of ['cortinilla','bandeja','portamonedas','aviso conductor','aviso ninos'])assert.equal(!!groups.interior.getObjectByName(name),l.model3d!=='busetaporcelana',l.model3d+' '+name)
      assert.equal(!!groups.carroceria.getObjectByName('muneco'),sticker,l.model3d+' sticker')
      const cab=new Group(),update=ornaments(cab,fittings[l.model3d].trinkets),rosary=cab.getObjectByName('rosario')
      assert.equal(!!cab.getObjectByName('dados'),dice,l.model3d+' dice')
      update({time:1})
      for(let t=1;t<5;t+=1/60)update({time:t,lateral:4})
      assert.ok(Math.abs(rosary.rotation.z)>.2,'the rosary swings in the bends')
    }
  }finally{globalThis.fetch=fetched}
})

test('La Porcelana is a Chevrolet with a low roof, the horse in the grille and blue light on the road',{skip:!cars.some(c=>c.id==='chevrolet-buseta')},async()=>{
  const {readFileSync}=await import('node:fs'),fetched=globalThis.fetch,{inLivery}=await import('../src/cars/index.js')
  globalThis.fetch=async url=>new Response(readFileSync(new URL('../public'+url,import.meta.url)))
  try{
    const bus=inLivery(cars.find(c=>c.id==='chevrolet-buseta'),'buseta-porcelana'),{fittings}=await import('../src/cars/bogota/fittings.js')
    assert.ok(!bus.livery.publicService,'yellow plates')
    // The tuned diesel of the NPR, and its black smoke.
    const {engines}=await import('../src/engineSynth.js')
    assert.ok(engines[bus.sound.synth].diesel&&engines[bus.sound.synth].turbo&&bus.sound.airBrakes)
    assert.equal(bus.dynamics.ratios.length,5)
    assert.equal(bus.dynamics.mass,cars.find(c=>c.id==='chevrolet-buseta').dynamics.mass)
    assert.notDeepEqual(bus.rearLights,cars.find(c=>c.id==='chevrolet-buseta').rearLights)
    assert.equal(fittings.busetaporcelana.wheel.style,'squarebody')
    const {root,update}=await bus.exterior(),pool=root.getObjectByName('neon pool')
    for(const name of ['caballo','neon','licuadoras'])assert.ok(root.getObjectByName(name),name)
    assert.equal(root.getObjectByName('malla'),undefined)
    const day=pool.material.opacity
    root.updateMatrixWorld(true)
    const y=pool.getWorldPosition(pool.position.clone()).y
    assert.ok(day>.2&&y>0&&y<.06,`on the road: ${y}`)
    const smoke=()=>root.getObjectByName('humo negro')
    update({})
    assert.ok(!smoke(),'clean in the garage')
    const strength=throttle=>{
      for(let t=0;t<2;t+=1/60){root.position.z-=.1;update({rainClock:t,throttle,rpm:1800})}
      let sum=0
      for(let i=0;i<smoke().count;i++)sum+=smoke().instanceMatrix.array[i*16+2]
      return sum
    }
    const idle=strength(0),pull=strength(1)
    assert.ok(pull>8*idle&&idle>0,`${idle} ${pull}`)
    // The exhaust brake holds the smoke in, and lets it go in one blow.
    const coast=(from,to,shut)=>{
      for(let t=from;t<to;t+=1/60){root.position.z-=.1;update({rainClock:t,throttle:0,rpm:1800,shut})}
      let sum=0
      for(let i=0;i<smoke().count;i++)sum+=smoke().instanceMatrix.array[i*16+2]
      return sum
    }
    assert.equal(coast(0,4,1),0)
    const blow=coast(4,4.5,0)
    assert.ok(blow>10*idle,`${idle} ${blow}`)
    assert.ok(coast(4.5,8.5,0)<2*idle)
    update({})
    assert.equal(smoke().count,0)
  }finally{globalThis.fetch=fetched}
})

test('each special edition of the Twingo shows its own marks',{skip:!cars.some(c=>c.id==='renault-twingo')},async()=>{
  const {readFileSync}=await import('node:fs'),fetched=globalThis.fetch
  const {loadModel}=await import('../src/cars/bogota/model.js'),{liveries}=cars.find(c=>c.id==='renault-twingo')
  globalThis.fetch=async url=>new Response(readFileSync(new URL('../public'+url,import.meta.url)))
  try{
    const parts=async edition=>{
      const {groups,all}=await loadModel(liveries.find(l=>l.edition===edition))
      return {meshes:Object.values(groups).reduce((n,g)=>n+g.children.length,0),colours:new Set(all.map(m=>m.color.getHexString()))}
    }
    const normal=await parts(undefined),soho=await parts('soho'),xbox=await parts('xbox')
    assert.ok(soho.colours.has('e86e1c')&&!normal.colours.has('e86e1c')&&!xbox.colours.has('e86e1c'),'orange only on the SoHo')
    assert.ok(xbox.colours.has('7eb03a')&&!normal.colours.has('7eb03a')&&!soho.colours.has('7eb03a'),'green only on the Xbox')
    assert.ok(xbox.meshes>normal.meshes,'the Xbox adds its badges')
  }finally{globalThis.fetch=fetched}
})

test('only the Special Edition of the Dart wears vinyl, velour and wood, and its converter helps it off the line',{skip:!cars.some(c=>c.id==='dodge-dart')},async()=>{
  const {readFileSync}=await import('node:fs'),fetched=globalThis.fetch
  const {loadModel}=await import('../src/cars/bogota/model.js'),of=id=>cars.find(c=>c.id===id)
  const six=of('dodge-dart'),v8=of('dodge-dart-special-edition')
  globalThis.fetch=async url=>new Response(readFileSync(new URL('../public'+url,import.meta.url)))
  try{
    const look=async car=>{
      const {groups,spec}=await loadModel(car.livery),names=new Set()
      for(const g of Object.values(groups))g.traverse(o=>o.isMesh&&names.add(o.material.name))
      return {names,spec}
    }
    const plain=await look(six),special=await look(v8)
    for(const name of ['Car vinyl top','Car velour','Car walnut','Car walnut lid','Car wheel wood','Car lever knob']){
      assert.ok(special.names.has(name),name)
      assert.ok(!plain.names.has(name),name+' on the plain one')
    }
    // Four on the floor, or three on the column.
    assert.ok(plain.spec.lever&&!special.spec.lever&&special.spec.knob)
    assert.deepEqual([six.dynamics.ratios.length,v8.dynamics.ratios.length],[4,3])
  }finally{globalThis.fetch=fetched}
  const reach=dynamics=>{
    const v=new Vehicle(stages.find(s=>s.andes),dynamics)
    for(let i=0;i<120*3;i++)v.advance({...driverInput(v,60),gas:1,brake:0})
    return v.u
  }
  assert.ok(reach(v8.dynamics)>reach({...v8.dynamics,converter:undefined})+.3)
})
test('the C70 dump truck is white from the start, with its two signs, a tall stack and twin tyres',{skip:!cars.some(c=>c.id==='chevrolet-c70')},async t=>{
  const {readFileSync}=await import('node:fs'),fetched=globalThis.fetch,{Box3}=await import('three')
  globalThis.fetch=async url=>new Response(readFileSync(new URL('../public'+url,import.meta.url)))
  t.after(()=>{globalThis.fetch=fetched})
  const {createExterior}=await import('../src/cars/bogota/exterior.js'),{sticker,tailgate}=await import('../src/cars/bogota/volquetaLetters.js')
  const car=cars.find(c=>c.id==='chevrolet-c70')
  assert.equal(car.livery.id,'volqueta-blanco')
  assert.ok(car.liveries.every(l=>l.publicService))
  // One outline or more for each letter of the two signs.
  assert.ok(sticker.path.length>1000&&tailgate.path.split('M').length>'UNPEDAGOGORE-EDUCATIVO'.length)
  const body=await createExterior(car.livery),gate=body.root.getObjectByName('letrero compuerta'),tyre=body.root.getObjectByName('Rear left')
  const {loadModel}=await import('../src/cars/bogota/model.js'),{groups}=await loadModel(car.livery)
  const has=name=>Object.values(groups).some(g=>g.getObjectByName(name))
  assert.ok(has('dados')||body.root.getObjectByName('dados'))
  assert.ok(has('estampita')||body.root.getObjectByName('estampita'))
  assert.ok(gate&&gate.position.z>2.9&&gate.position.y<1.5)
  assert.ok(body.root.getObjectByName('licuadoras'))
  assert.equal(tyre.children[0].children.filter(o=>o.isGroup).length,1)
  assert.ok(new Box3().setFromObject(body.root).max.y>2.95)
})
test('the tow truck repeats its white plate on doors and roof, turns its beacons and carries a car',{skip:!cars.some(c=>c.id==='chevrolet-npr-camabaja')},async t=>{
  const {readFileSync}=await import('node:fs'),fetched=globalThis.fetch,{Box3,Vector3}=await import('three')
  const {createExterior}=await import('../src/cars/bogota/exterior.js'),car=cars.find(c=>c.id==='chevrolet-npr-camabaja')
  globalThis.fetch=async url=>new Response(readFileSync(new URL('../public'+url,import.meta.url)))
  t.after(()=>{globalThis.fetch=fetched})
  for(const livery of car.liveries)assert.ok(livery.publicService&&livery.cargo,livery.id)
  const {root,setFinish,update}=await createExterior(car.livery)
  root.updateMatrixWorld(true)
  const signs=[],spots=[0,0,0]
  root.traverse(o=>{if(o.name==='carroceria sign')signs.push(new Box3().setFromObject(o,true).getCenter(new Vector3()))})
  for(const {x,y} of signs)spots[y>2.3?2:x<0?0:1]++
  assert.ok(spots.every(n=>n>0),`signs left, right and on the roof: ${spots}`)
  // The load stands on the bed, inside its rails, clear of the cab.
  const load=new Box3().setFromObject(root.getObjectByName('carga'),true)
  assert.ok(load.min.y>.9&&load.min.y<1.1,`load at ${load.min.y}`)
  assert.ok(load.min.x>-1.1&&load.max.x<1.1&&load.min.z>-1.4&&load.max.z<4.1,JSON.stringify(load))
  const marks=[]
  root.traverse(o=>{if(o.material?.name==='Side marker')marks.push(o.material)})
  setFinish(null,0,0,0)
  update()
  const dark=marks[0].emissiveIntensity
  setFinish(null,0,0,1)
  update()
  assert.ok(marks[0].emissiveIntensity>dark+1,'side lamps come on')
  const rotors=[]
  root.getObjectByName('licuadoras').traverse(o=>{if(o.material?.name==='Beacon beam')rotors.push(o.parent)})
  assert.equal(rotors.length,2)
  const before=rotors.map(r=>r.rotation.y)
  await new Promise(done=>setTimeout(done,40))
  update()
  rotors.forEach((r,i)=>assert.notEqual(r.rotation.y,before[i]))
})
test('the cabin of the tow truck fits its body, and its needle, wheel and lever move',{skip:!cars.some(c=>c.id==='chevrolet-npr-camabaja')},async t=>{
  const {readFileSync}=await import('node:fs'),fetched=globalThis.fetch,{Box3,Raycaster,Vector3}=await import('three')
  const {loadModel,dials}=await import('../src/cars/bogota/model.js'),car=cars.find(c=>c.id==='chevrolet-npr-camabaja')
  globalThis.fetch=async url=>new Response(readFileSync(new URL('../public'+url,import.meta.url)))
  t.after(()=>{globalThis.fetch=fetched})
  const {groups,spec}=await loadModel(car.livery)
  for(const g of Object.values(groups))g.updateMatrixWorld(true)
  const inside=new Box3().setFromObject(groups.interior,true),shell=new Box3().setFromObject(groups.carroceria,true)
  assert.ok(inside.min.x>-1.02&&inside.max.x<1.02&&inside.max.y<shell.max.y&&inside.min.z>-3.5&&inside.max.z<-1.8,JSON.stringify(inside))
  // The gloves close on a rim of .19, and the gear lever has a knob on top.
  const rim=new Box3().setFromObject(groups.volante.children.find(o=>o.name==='volante grip'),true)
  assert.ok(Math.abs((rim.max.x-rim.min.x)/2-.19)<.004)
  const lever=new Box3().setFromObject(groups.palanca,true)
  assert.ok(Math.abs(lever.max.y-spec.knob[1])<.05)
  // The dancer stands on the dash, not in it.
  const [x,y,z]=spec.trinkets.dancer.at,dash=new Raycaster(new Vector3(x,2,z),new Vector3(0,-1,0)).intersectObject(groups.interior,true)[0].point.y
  assert.ok(Math.abs(dash-y)<.005,`dash at ${dash}`)
  const clocks=dials(spec.dials),needle=()=>clocks.object.children.at(-1).rotation.z
  clocks.set(0,0)
  const rest=needle()
  clocks.set(0,80)
  assert.ok(Math.abs(needle())<1e-9&&rest>1.8,'80 km/h stands upright on a dial to 160')
})
test('the parked tow truck stands clear of the road, and a car can run into it',{skip:!own},()=>{
  const near=[]
  for(const track of stages.filter(s=>s.andes&&!s.hills)){
    const {survey,course,ground}=build(track,false),truck=survey.truck
    if(!truck)continue
    const gap=Math.min(...truck.box.map(p=>survey.route.distance(p.x,p.z)))
    if(gap>40)continue
    near.push(track.id)
    assert.ok(gap>8,track.id)
    for(const p of truck.box)assert.ok(Math.abs(p.y-ground(p.x,p.z))<.2,track.id+' off the ground')
    trackWalls({survey,course,track})
    const {x,z}=truck.box[0]
    assert.ok(course.near(x,z)?.some(o=>o.material==='steel'&&o.h===2.4),track.id)
    assert.equal(survey.green((truck.box[0].x+truck.box[2].x)/2,(truck.box[0].z+truck.box[2].z)/2),false)
  }
  assert.deepEqual(near.sort(),['circunvalar','javeriana-candelaria','norte-sur'])
})
test('the funicular climbs on open ground into its tunnel, and the cabins clear the hill and the woods',{skip:!own},()=>{
  const world=build(stages.find(s=>s.id==='circunvalar')),{hills}=world.survey
  // The slope as drawn: the highest triangle of the ground over a point.
  const slopes=world.survey.meshes.filter(m=>m.tier==='ground'||m.sheet.startsWith('fondo'))
  const top=(x,z)=>{
    let best=-Infinity
    for(const {position:p,index} of slopes)for(let f=0;f<index.length;f+=3){
      const a=3*index[f],b=3*index[f+1],c=3*index[f+2],ax=p[a],az=p[a+2]
      if(x<Math.min(ax,p[b],p[c])||x>Math.max(ax,p[b],p[c])||z<Math.min(az,p[b+2],p[c+2])||z>Math.max(az,p[b+2],p[c+2]))continue
      const bx=p[b]-ax,bz=p[b+2]-az,cx=p[c]-ax,cz=p[c+2]-az,area=bx*cz-bz*cx
      const u=((x-ax)*cz-(z-az)*cx)/area,v=(bx*(z-az)-bz*(x-ax))/area
      if(u>=0&&v>=0&&u+v<=1)best=Math.max(best,p[a+1]+u*(p[b+1]-p[a+1])+v*(p[c+1]-p[a+1]))
    }
    return best
  }
  for(const path of hills.paths.wagon)for(let i=0;i<path.length;i+=4){
    const [x,y,z]=path[i],over=y-top(x,z),up=i/(path.length-1)
    if(up<.6)assert.ok(over>.4&&over<6,`wagon ${over} m over the ground at ${up}`)
    if(up>.7&&up<.9)assert.ok(over<-12,`tunnel only ${-over} m deep at ${up}`)
  }
  for(const path of hills.paths.cabin)for(const [x,y,z] of path.slice(3,-5))assert.ok(y>world.ground(x,z)+2,`cabin at ${x}, ${z}`)
  for(const tree of remoteStands(world).flat())assert.ok(!inTheWay(hills,tree.x,tree.z,tree.y+tree.h))
  // Both cars leave one end, meet halfway and wait at the other.
  assert.equal(climb(0),0)
  assert.ok(Math.abs(climb(75)-.5)<1e-6)
  assert.ok(Math.abs(climb(155)-1)<1e-6&&climb(170)<1&&climb(331)<1e-6)
  for(let t=0;t<332;t++)assert.ok(Math.abs(climb(t+1)-climb(t))<.0075)
})

test('the pine and the dancer of the tow truck move on their own and with the road',async()=>{
  const {ornaments}=await import('../src/cars/bogota/adornos.js'),{fittings}=await import('../src/cars/bogota/fittings.js'),{Group,Vector3}=await import('three')
  const cab=new Group(),update=ornaments(cab,fittings.npr.trinkets),pine=cab.getObjectByName('pino'),dancer=cab.getObjectByName('bailarina')
  const top=()=>{
    cab.updateMatrixWorld(true)
    let head
    dancer.traverse(o=>{if(o.material?.name==='Hula hair')head=o})
    return head.localToWorld(new Vector3(0,1,0))
  }
  const run=(from,to,view)=>{
    let far=0
    for(let t=from;t<to;t+=1/60){update({time:t,...view});far=Math.max(far,top().distanceTo(rest))}
    return far
  }
  update({time:1})
  const rest=top()
  const idle=run(1,4,{})
  assert.ok(idle>.003&&idle<.03,`she dances on the spot: ${idle}`)
  assert.ok(Math.abs(pine.rotation.z)<1e-6)
  // A left-hand bend throws both to the same side, and they stay in reach.
  run(4,8,{lateral:4})
  const bend=top().x-rest.x
  assert.ok(Math.abs(pine.rotation.z)>.2)
  run(8,12,{lateral:-4})
  assert.ok(Math.abs(top().x-rest.x-bend)>.01,'she leans the other way')
  const low=pine.children[0].getWorldPosition(new Vector3())
  assert.ok(Math.sign(low.x)===Math.sign(top().x-rest.x),'both lean the same way')
  // Standing before the start the race clock reads zero, and she still moves.
  update({time:0})
  const before=top()
  await new Promise(done=>setTimeout(done,60))
  update({time:0})
  assert.ok(top().distanceTo(before)>1e-5)
})
test('pines, dancers and the nodding dog ride in the cars that asked for them',{skip:!own},async t=>{
  const {readFileSync}=await import('node:fs'),fetched=globalThis.fetch
  globalThis.fetch=async url=>new Response(readFileSync(new URL('../public'+url,import.meta.url)))
  t.after(()=>{globalThis.fetch=fetched})
  const wanted={'renault-4-lider':'pino','renault-4-master':'pino','fiat-750z':'pino','chevrolet-corsa':'pino','chevrolet-sprint':'bailarina',
    'dodge-dart':'bailarina','dodge-dart-special-edition':'bailarina','kia-picanto-taxi':'perrito'}
  for(const [id,name] of Object.entries(wanted)){
    const {root}=await cars.find(c=>c.id===id).exterior()
    for(const each of ['pino','bailarina','perrito'])assert.equal(!!root.getObjectByName(each),each===name,id+' '+each)
  }
})
test('no part of any car asks for corner colours that it does not have',{skip:!own},async t=>{
  // Such a part is drawn black, whatever its material: it happened to the chrome of the Renault 4.
  const {readFileSync}=await import('node:fs'),fetched=globalThis.fetch
  globalThis.fetch=async url=>new Response(readFileSync(new URL('../public'+url,import.meta.url)))
  t.after(()=>{globalThis.fetch=fetched})
  // The rally cars paint their finish on a canvas, which only a browser has.
  for(const car of cars.filter(c=>!['1300-17','1300-break','renault-12-gordini'].includes(c.id))){
    const {root}=await car.exterior()
    root.traverse(o=>{
      if(o.isMesh)for(const m of [o.material].flat())assert.ok(!m.vertexColors||o.geometry.attributes.color,`${car.id}: ${o.name} ${m.name}`)
    })
  }
})
test('the head of the dog nods by itself and with the brakes, within its neck',async()=>{
  const {ornaments}=await import('../src/cars/bogota/adornos.js'),{fittings}=await import('../src/cars/bogota/fittings.js'),{Group}=await import('three')
  const cab=new Group(),update=ornaments(cab,fittings.picanto.trinkets),head=cab.getObjectByName('perrito').children.at(-1)
  const run=(from,to,view)=>{
    let low=9,high=-9
    for(let t=from;t<to;t+=1/60){update({time:t,...view});low=Math.min(low,head.rotation.x);high=Math.max(high,head.rotation.x)}
    return [low,high]
  }
  const [low,high]=run(1,4,{})
  assert.ok(high-low>.2&&high-low<.4,`idle nod ${low} ${high}`)
  const braking=run(4,5,{forward:-8})
  assert.ok(braking[1]>high+.1,`dips under the brakes: ${braking}`)
  for(const extreme of [{forward:-40,heave:.3},{lateral:40},{forward:40,heave:-.3}])for(const v of run(5,9,extreme))assert.ok(Math.abs(v)<.6)
})
test('the garage offers no view from under the car',{skip:!own},()=>{
  for(const car of cars){
    const html=garageScreen(car,cars)
    assert.ok(html.includes('angle:0')&&!html.includes('angle:7'),car.name)
  }
})

test('the red Renault 4 and some Leones carry the equipment of the Dacias',{skip:!own||!cars.some(c=>c.id==='subaru-leone')},async t=>{
  for(const id of ['renault-4-lider','renault-4-master']){
    const car=cars.find(c=>c.id===id),red=car.liveries.filter(l=>l.lampBar)
    assert.deepEqual(red.map(l=>l.name),['Rojo'])
    // Two headlamps, and four more that light the road.
    assert.equal(inLivery(car,red[0].id).headlights.length,6)
    for(const l of car.liveries)if(!l.lampBar)assert.equal(l.headlights.length,2)
  }
  const leone=cars.find(c=>c.id==='subaru-leone')
  assert.deepEqual(leone.liveries.filter(l=>l.rack).map(l=>l.name),['Rojo','Azul','Dorado'])
  // Canvas that swallows every drawing call.
  const paint=new Proxy({},{get:(o,k)=>k in o?o[k]:()=>({addColorStop(){},data:new Uint8ClampedArray(4)}),set:(o,k,v)=>(o[k]=v,true)})
  const previous=globalThis.document
  globalThis.document={createElement:()=>({getContext:()=>paint})}
  t.after(()=>{if(previous)globalThis.document=previous;else delete globalThis.document})
  const {Box3,Group,Quaternion,Vector3}=await import('three')
  const {lampBar}=await import('../src/cars/renault4/lampBar.js'),{roofRack}=await import('../src/cars/bogota/roofRack.js')
  const {fittings}=await import('../src/cars/bogota/fittings.js')
  const bar=new Box3().setFromObject(lampBar().group)
  // Over the number plate and between the headlamps.
  assert.ok(bar.min.y>.45&&bar.max.x<.36&&bar.min.x>-.36,JSON.stringify(bar))
  const root=new Group(),shell=new Group()
  root.add(shell)
  const pose=roofRack(shell,root,fittings.leone.rack),basket=root.getObjectByName('Break roof carrier')
  assert.equal(basket.parent,shell)
  // The roof is 1.435 m high.
  assert.ok(new Box3().setFromObject(basket).max.y>1.6)
  // Torn off in a crash, the basket leaves the shell.
  pose(shell,{body:{x:new Vector3(4,1,0),q:new Quaternion()}})
  assert.equal(basket.parent,root)
})

test('the Leone keeps its rear axle in on wet ground at any speed, and only there',{skip:!own||!cars.some(c=>c.id==='subaru-leone')},async()=>{
  const {RallyTape}=await import('../src/replay.js'),{packLine}=await import('../src/timing.js')
  const {refuse}=await import('../server/check.js'),{limits}=await import('../server/limits.js')
  const leone=cars.find(c=>c.id==='subaru-leone'),of=id=>stages.find(s=>s.id===id)
  const run=(car,id,seconds)=>{
    const v=new Vehicle(of(id),car.dynamics)
    let coupled=0,ticks=0
    for(;ticks<120*seconds;ticks++){
      v.advance(driverInput(v,24))
      if(v.drive.coupled&&v.u>45/3.6)coupled++
    }
    return {v,coupled}
  }
  const {v,coupled}=run(leone,'calle92-javeriana',40)
  assert.ok(coupled>120*20,`${coupled}`)
  // The handbrake lets go of it.
  v.advance({...neutralInput(),hand:true})
  assert.equal(v.drive.coupled,false)
  assert.equal(run(leone,'norte-sur',40).coupled,0)
  // Loose ground brings it in. Back on dry tarmac it comes out in two seconds.
  const dry=new Vehicle(of('norte-sur'),leone.dynamics),{selectDrive}=await import('../src/driveline.js')
  dry.u=20
  dry.tyres[0].loose=1
  assert.equal(selectDrive(dry,false,1/120),'4x4')
  dry.tyres[0].loose=0
  assert.equal(selectDrive(dry,false,1),'4x4')
  assert.equal(selectDrive(dry,false,1),'front')
  // The Land Cruiser still lets go at 40 km/h.
  assert.equal(run(cars.find(c=>c.dynamics.driven==='4x4'&&!c.dynamics.onTheMove),'calle92-javeriana',40).coupled,0)
  // The board accepts a quick run in the rain.
  const track=of('calle92-javeriana'),car=new Vehicle(track,leone.dynamics),tape=new RallyTape()
  for(let i=0;!car.finished&&i<120*900;i++)tape.advance(car,driverInput(car,28))
  assert.ok(car.finished)
  assert.equal(refuse(packLine(tape).points,Math.round(car.time*1000),limits.stages[track.recordsId||track.id]),undefined)
})

test('the main menu links to the author on X and Instagram and to GameHunt',{skip:!own},()=>{
  const links=[...home(firstCar).matchAll(/<a href="([^"]+)" target="_blank"/g)].map(m=>m[1])
  assert.deepEqual(links,['https://www.youtube.com/@Almanejo','https://x.com/isjuanma','https://www.instagram.com/isjuanma/',
    'https://gamehunt.lol/g/el-circunvalo-dromo-by-dr-malito-36d8?utm_source=badge'])
})

test('the garage lists every car under its maker',{skip:!own},()=>{
  const makers=brandsOf(cars)
  assert.deepEqual(makers.flatMap(maker=>maker.cars),cars)
  const page=brandScreen(cars[0],cars)
  for(const {name} of makers)assert.ok(page.includes(`data-act="brand:${name}"`),name)
  for(const car of cars){
    const shown=[...garageScreen(car,cars).matchAll(/data-act="model:([^"]+)"/g)].map(m=>m[1])
    assert.deepEqual(shown,cars.filter(c=>brandOf(c)===brandOf(car)).map(c=>c.id))
    // Names go into quoted attributes.
    assert.ok(!car.name.includes('"')&&modelOf(car),car.name)
  }
})
test('the private Picanto is a GT-Line with the 1.25, apart from the taxi',{skip:!own},async()=>{
  const {readFileSync}=await import('node:fs'),fetched=globalThis.fetch,{loadModel}=await import('../src/cars/bogota/model.js')
  const [own,taxi]=['kia-picanto-gt-line','kia-picanto-taxi'].map(id=>cars.find(car=>car.id===id))
  globalThis.fetch=async url=>new Response(readFileSync(new URL('../public'+url,import.meta.url)))
  try{
    const parts=async car=>{
      const names=new Set(),{groups}=await loadModel(car.livery)
      for(const g of Object.values(groups))g.traverse(o=>o.isMesh&&names.add(o.material.name))
      return names
    }
    const mine=await parts(own),his=await parts(taxi)
    // Red trim and red seams on one, the sign and the meter on the other.
    for(const name of ['Car lustre','Car wheel seam','Car trim piping'])assert.ok(mine.has(name)&&!his.has(name),name)
    for(const name of ['Car sign','Car sign lamp','Car meter'])assert.ok(his.has(name)&&!mine.has(name),name)
  }finally{globalThis.fetch=fetched}
  assert.ok(!own.livery.publicService&&own.sound.cylinders===4&&taxi.sound.cylinders===3)
  const power=car=>Math.max(...car.dynamics.torque.map(([rpm,nm])=>nm*rpm*Math.PI/30/745.7))
  assert.ok(Math.abs(power(own)-83)<1,`${power(own)} hp`)
})
test('the cars assembled in Colombia carry the badge',{skip:!own},()=>{
  const without=cars.filter(car=>!garageScreen(car,cars).includes('class="assembled"')).map(car=>car.id)
  assert.deepEqual(without.sort(),['1300-17','1300-break','bmw-2002','chevrolet-captiva-sport','international-4300-gasimba','kia-carens','kia-picanto-gt-line','kia-picanto-taxi','lada-niva','mazda-323f','mazda-mx5','mercedes-sprinter','mercedes-w123','nissan-march','nissan-sentra','nissan-sentra-coupe','subaru-leone','toyota-corolla-cross','toyota-fj40','toyota-fj73-palomo','toyota-hilux','toyota-land-cruiser-78','toyota-prado','volkswagen-escarabajo','volvo-b215rh-hibrido'])
  assert.ok(assembledInColombia({id:'mazda-323-hatchback',name:'Mazda 323 Hatchback'}))
})
test('the Especiales Almanejo have a badge, a button of their own and a place with their maker',{skip:!own},()=>{
  const badge=car=>/id="almanejoBadge"([^>]*)>/.exec(garageScreen(car,cars))?.[1],lider=cars.find(car=>car.id==='renault-4-lider')
  const list=specialsOf(cars)
  assert.ok(list.some(car=>car.id===lider.id&&car.livery.id==='azul-aviacion'))
  for(const car of list){
    assert.ok(badge(car).includes(channel)&&!badge(car).includes('hidden'),car.id)
    const page=garageScreen(car,cars,0,undefined,true)
    assert.deepEqual([...page.matchAll(/data-act="model:([^"]+)"/g)].map(m=>m[1]),list.map(c=>c.id))
  }
  // Only the blue one, and not the blue Master.
  assert.match(badge(inLivery(lider,'rojo-lider')),/hidden/)
  assert.equal(badge(cars.find(car=>car.id==='renault-4-master')),undefined)
  assert.equal(brandScreen(lider,cars).match(/data-act="([^"]+)" data-option/)[1],'specials')
  assert.ok(home(lider).includes(`class="production"`)&&home(lider).includes(channel))
})
test('every maker in the garage has its emblem',{skip:!own},()=>{
  for(const {name} of brandsOf(cars))assert.match(brandLogo(name),/<path d="M/i,name)
})

test('the menu has one button to play alone, next to Multiplayer, and it opens the five game modes',{skip:!own},()=>{
  const acts=html=>[...html.matchAll(/data-act="([^"]*)" data-option/g)].map(m=>m[1])
  assert.deepEqual(acts(home(firstCar)),['local','duels','garage','board','settings'])
  const page=modesScreen()
  assert.deepEqual(acts(page),['trial','rally','roam:hesi','roam:free','cup'])
  assert.deepEqual(acts(page).map(modeIndex),[0,1,2,3,4])
  assert.equal([...page.matchAll(/src="[^"]*\/circunvalar\/stages\/[^"]+\.webp"/g)].length,5)
  assert.deepEqual(['Play locally','Time trial','Rally Frailejones','NO VECI','Free Roam'].map(name=>phrases[name]||name),
    ['Jugar en local','Contrarreloj','Rally Frailejones','NO VECI','Vuelta libre'])
  for(const [,about] of page.matchAll(/<small>([^<]+)<\/small>/g))assert.ok(phrases[about],about)
})

test('every plate carries the city of its years',{skip:!own},()=>{
  const wrong=[]
  for(const car of cars){
    if(car.id.startsWith('renault-4'))continue // Painted on its own sheet.
    const year=parseInt(car.era,10)
    // The two photographed plates are later than the cars, and El Palomo lived in Valledupar; the MX-5's is of 1992.
    const known={'palomo-blanco':'VALLEDUPAR','sentracoupe-rojo':'BOGOTA D.C.','buseta-porcelana':'STFE DE BOGOTA'}
    for(const l of car.liveries){
      const city=known[l.id]??(car.id==='mazda-mx5'||year>1991&&year<2001?'STFE DE BOGOTA':year<1992?'BOGOTA D.E.':'BOGOTA D.C.')
      if(l.city!==city)wrong.push([l.id,l.city,city])
    }
  }
  assert.deepEqual(wrong,[])
})
