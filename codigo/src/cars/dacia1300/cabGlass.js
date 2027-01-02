import * as THREE from 'three'
import { deck } from './extPaint.js'
import {noseSweep} from './bonnet.js'
import {screenFrame} from './screenFrame.js'
import {onScreen} from './linkage.js'
import { glazing } from './exposure.js'
import {doorOptics} from './mirrorMount.js'
import {overScenery,weatherGlass} from './mirrorGlass.js'
import { batch, block, canvasMap, group, mesh, seeded, surface, tube } from './cabParts.js'

function bonnet(shell, m, entry) {
  // Viewed from 34 cm to the left of the car's midline. Match the bodywork's paint.
  const bands = [-.797, -.668, -.214, -.201, -.183, -.023, .023, .183, .201, .214, .668, .797]
  const top = (x, t) => [
    .34 + x * (1 - .047 * t * t),
    -.221 - t * .147 - .021 * t * t * t - .025 * x * x + .012 * Math.exp(-((Math.abs(x) - .728) ** 2) / .0008),
    -1.02 - 1.61 * t + (.072*x*x+noseSweep(x)) * t ** 5,
  ]
  if(entry?.roadTrim&&!entry?.estate){
    surface(shell,m.paint,80,22,(u,v)=>top((u-.5)*1.594,v))
  }else if(entry?.estate||entry?.works||entry?.id==='tour'){
    const body=m.paint.clone()
    body.map=deck(false,entry)
    body.color.setHex(0xffffff)
    const panel=surface(shell,body,72,16,(u,v)=>top((u-.5)*1.594,v))
    const {position,uv}=panel.geometry.attributes
    for(let i=0;i<uv.count;i++){
      const z=-.833-1.153*uv.getY(i)
      uv.setXY(i,.5+.5*(position.getX(i)-.34),.5-z/4.8)
    }
  }else for (let i = 1; i < bands.length; i++) {
    const color = [3, 5, 7, 9].includes(i) ? m.lacquer : m.paint
    surface(shell, color, 8, 15, (u, v) => top(THREE.MathUtils.lerp(bands[i - 1], bands[i], u), v))
  }
  for (const x of [-.668, .668])
    tube(shell, m.graphite, .0019, [0, .35, .6, .84, 1].map(t => top(x, t)))
}

function surround(shell, m) {
  screenFrame(shell,m)
  for (const s of [-1, 1]) {
    const corner = .34 + .783 * s
    const side = group(shell, corner + .009 * s, -.211, -.526)
    block(side, m.paint, .051, .03, .84, 0, .014, 0, .006)
    block(side, m.black, .027, .026, .84, 0, .03, 0, .004)
    block(side, m.bright, .006, .004, .84, -.014 * s, .028, 0)
    block(side, m.padded, .064, .334, .84, 0, -.174, 0, .016)
    block(side, m.graphite, .012, .008, .836, -.029 * s, -.061, 0)
    block(side, m.bakelite, .025, .04, .013, -.009 * s, .052, -.108, .004)
    // Thick moulded pull handle with an escutcheon at either end.
    const handle=[[-.032,-.103,-.147],[-.064,-.103,-.138],[-.072,-.128,-.125],[-.075,-.231,-.041],[-.075,-.242,.108],[-.031,-.242,.12]]
    const handRail=handle.map(([x,y,z])=>[x*s,y,z])
    tube(side,m.bakelite,.014,handRail,36,12)
    tube(side,m.graphite,.003,handRail.map(([x,y,z])=>[x-.012*s,y+.003,z]),36,6)
    for(const i of [0,5]){
      const [x,y,z]=handRail[i]
      block(side,m.metal,.011,.036,.038,x,y,z,.004)
      block(side,m.rubber,.008,.032,.034,x-.003*s,y,z,.003)
    }
  }
  block(shell, m.headliner, 1.53, .1, .86, .34, .307, .126, .018)
  block(shell, m.black, 1.512, .026, .035, .34, .263, -.296, .009)
  surface(shell,m.headliner,38,2,(u,v)=>{
    const [x,y,z]=onScreen(u*2-1,1,-.012)
    return [x,y+.01-.002*v,z+v*.143]
  })
  for (const x of [-.07, .72]) block(shell, m.headliner, .51, .022, .14, x, .247, -.272, .011)
}

function windscreen(shell) {
  const map = canvasMap(1536, 480, (ctx, w, h) => {
    const rand = seeded(1970)
    const sky = ctx.createLinearGradient(0, 0, 0, h)
    sky.addColorStop(0, 'rgba(24,43,48,.22)')
    sky.addColorStop(.24, 'rgba(72,113,130,.025)')
    sky.addColorStop(.64, 'rgba(160,190,203,0)')
    sky.addColorStop(.93, 'rgba(211,222,230,.055)')
    sky.addColorStop(1, 'rgba(25,36,36,.12)')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, w, h)
    // Keep the swept area clear. Dust builds up along the unswept edges.
    for (let i = 0; i < 4300; i++) {
      const x = rand() * w, y = rand() * h
      const edge = Math.min(x * .5, (w - x) * .5, y * .82, h - y)
      if (edge > 80 && rand() > .068) continue
      ctx.fillStyle = 'rgba(244,228,199,' + (.024 + rand() * .15) + ')'
      ctx.beginPath()
      ctx.ellipse(x, y, .35 + rand() ** 3 * 1.45, .35 + rand(), -.57, 0, Math.PI * 2)
      ctx.fill()
    }
  })
  const mat = new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false, depthWrite: false })
  glazing(mat)
  surface(shell,mat,40,4,(u,v)=>onScreen(u*2-1,v))
}

export function glassAndTrim(shell, m, entry, hood=shell) {
  if(entry?.family){
    const paint=m.paint
    m.paint=new THREE.MeshPhysicalMaterial({color:paint.color,roughness:.29,metalness:.18,
      clearcoat:.78,clearcoatRoughness:.17})
  }else bonnet(hood, m, entry)
  surround(shell, m)
  windscreen(shell)
}

export function rearview(root, m, family) {
  const mirror = group(root, .28, .214, -.524, .03, -.19)
  tube(mirror, m.bakelite, .005, [[0, .008, -.016], [0, .03, -.015], [0, .05, -.018], [0, .071, -.067]])
  block(mirror, m.black, .212, .064, .013, 0, 0, -.005, .006)
  block(mirror, m.bakelite, .211, .063, .008, 0, 0, .001, .004)
  block(mirror, m.graphite, .205, .056, .002, 0, 0, .005, .001)
  block(mirror, m.black, .028, .007, .01, 0, -.032, -.002, .003)
  const glass = new THREE.MeshBasicMaterial({ color: 0x273033 })
  const geom = new THREE.PlaneGeometry(.201, .201 / 3.8)
  const uv = geom.attributes.uv
  for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i))
  mesh(mirror, geom, glass, 0, 0, .0063)
  batch(mirror)
  const sideGlass=glass.clone()
  const truck=family==='pickup'
  const lens=doorOptics(truck),{width:w,height:h}=lens
  const outside=truck?group(root,-.547,-.036,-.616,.029,.619,-.018):
    group(root,-.527,-.101,-.568,.065,.51,-.059)
  outside.name='Driver door mirror'
  if(truck){
    block(outside,m.bakelite,.153,.219,.054,0,0,-.029,.021)
    block(outside,m.rubber,.147,.21,.019,0,0,.001,.009)
    block(outside,m.black,.14,.196,.011,0,0,.006,.005)
    const arm=[[.014,-.014,-.047],[.036,-.103,-.042],[.045,-.142,-.037],[.077,-.161,-.029],lens.pin]
    tube(outside,m.bakelite,.014,arm,18,12)
    block(outside,m.bakelite,.042,.054,.072,...lens.pin,.012)
    block(outside,m.graphite,.05,.009,.056,.027,-.108,-.034,.004)
  }else{
    block(outside,m.bakelite,.145,.09,.024,0,0,-.01,.012)
    block(outside,m.bright,.142,.087,.013,0,0,.001,.006)
    block(outside,m.black,.136,.081,.009,0,0,.006,.004)
    tube(outside,m.graphite,.008,[[.014,-.011,-.021],[.055,-.052,-.015],[.099,-.096,-.01],lens.pin],12,10)
  }
  const face=block(outside,sideGlass,w,h,.003,0,0,.0116,.0014)
  const dim=face.geometry.attributes.position,region=face.geometry.attributes.uv
  for(let i=0;i<region.count;i++)region.setXY(i,.5-dim.getX(i)/w,.5+dim.getY(i)/h)
  batch(outside)
  function bind(material,texture,tint){
    if(texture===material.map)return
    material.map=texture||null
    material.color.setHex(texture?tint:0x273033)
    material.needsUpdate=true
  }
  return {
    mirror,outside,updateMirror:weatherGlass(sideGlass,outside,lens),
    // `rear` has what each glass needs to find the scenery behind the car.
    setMirror(centre,door,rear) {
      if(rear&&!glass.userData.rear){
        glass.userData.rear=rear.centre.rear
        sideGlass.userData.rear=rear.door.rear
        overScenery(glass)
      }
      bind(glass,centre,0xe2e7e5)
      bind(sideGlass,door,0xc3cdd0)
    },
  }
}
