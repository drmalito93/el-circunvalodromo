import * as T from 'three'
import {group} from '../dacia1300/cabParts.js'
import {pane,pivots,pivotY,glassHeight,glassHalfSpan,glassTaper} from '../dacia1300/linkage.js'

const glazing=/vidrio|polarizado/
// How far up the sheet the arms turn, as a fraction of its height.
const hub=pivotY/glassHeight
// The opening was measured from the seat, so the arms never drop far below it.
const drop=.045,reach=.3

/** Straight lines cast at the front glass of a model, in the model's metres. */
export function frontGlass(vidrios,{low,high}){
  const slope=(high[1]-low[1])/(high[0]-low[0]),span=Math.max(low[2],high[2])+.15
  const plane=y=>low[1]+(y-low[0])*slope
  // Side windows, lamps and the back glass are most of the triangles. Leave
  // them out, and the rays cost next to nothing.
  const sheets=vidrios.children.filter(o=>glazing.test(o.material.name)).map(({geometry})=>{
    const p=geometry.attributes.position,near=[],faces=geometry.index.array
    const close=i=>Math.abs(p.getX(i))<span&&p.getY(i)>low[0]-.4&&p.getY(i)<high[0]+.3&&Math.abs(p.getZ(i)-plane(p.getY(i)))<reach
    for(let i=0;i<faces.length;i+=3)if(close(faces[i])||close(faces[i+1])||close(faces[i+2]))near.push(faces[i],faces[i+1],faces[i+2])
    const front=new T.BufferGeometry()
    front.setAttribute('position',p)
    front.setIndex(near)
    return new T.Mesh(front,new T.MeshBasicMaterial({side:T.DoubleSide}))
  })
  const ray=new T.Raycaster()
  // The outermost pane that lies near the measured plane of the screen.
  return (from,towards)=>{
    ray.set(from,towards)
    return ray.intersectObjects(sheets,false).findLast(h=>Math.abs(h.point.z-plane(h.point.y))<reach)
  }
}

/** The opening, with its foot moved so that the arms turn on the lower edge
 * of the glass and not halfway up it. */
export function seatScreen(screen,hit){
  const {low,high}=screen,wide=(low[2]+high[2])/(2*glassHalfSpan-glassTaper)*.985
  const ahead=new T.Vector3(0,0,-1),from=new T.Vector3()
  let foot=Infinity,z=0
  for(const x of pivots){
    for(let y=low[0]-drop;y<low[0]+.12;y+=.006){
      const h=hit(from.set((x-.34)*wide,y,high[1]+.25),ahead)
      if(!h)continue
      if(h.point.y<foot){foot=h.point.y;z=h.point.z}
      break
    }
  }
  if(foot===Infinity)return screen
  const under=(edge,top)=>(edge-hub*top)/(1-hub)
  return {high,low:[under(foot,high[0]),under(z,high[1]),low[2]]}
}

// The Dacia's screen runs from y -0.217, z -1.018 by 0.475 up and 0.667 back,
// around x 0.34. Stretch the same sheet over this car's opening.
export function fitScreen(parent,{low,high},origin){
  const o=group(parent)
  const wide=(low[2]+high[2])/(2*glassHalfSpan-glassTaper)*.985,tall=(high[0]-low[0])/.475,deep=(high[1]-low[1])/.667
  o.scale.set(wide,tall,deep)
  o.position.set(-origin[0]-.34*wide,low[0]-origin[1]+.217*tall,low[1]-origin[2]+1.018*deep)
  return o
}

/** The sheet is flatter than most screens. This lays the blades on the real
 * glass instead, moving each point along the driver's line of sight, so they
 * still sweep the rain exactly where the drops are wiped. */
export function layOnGlass(screen,origin,eye,hit){
  const from=new T.Vector3(...origin).add(eye),p=new T.Vector3(),way=new T.Vector3()
  const columns=20,rows=10,left=-.76,right=1.03,top=.72
  const grid=new Float32Array((columns+1)*(rows+1)).fill(NaN)
  screen.updateMatrix()
  for(let j=0;j<=rows;j++)for(let i=0;i<=columns;i++){
    p.set(...pane(left+(right-left)*i/columns,top*j/rows)).applyMatrix4(screen.matrix).add(from).sub(eye)
    way.copy(p).sub(from)
    const far=way.length(),h=hit(from,way.divideScalar(far))
    if(h)grid[j*(columns+1)+i]=h.distance/far
  }
  // Below the edge, and behind a pillar, carry on from the nearest glass.
  const known=[...grid.keys()].filter(k=>!Number.isNaN(grid[k]))
  if(!known.length)return pane
  const filled=grid.map((v,k)=>{
    if(!Number.isNaN(v))return v
    const i=k%(columns+1),j=Math.floor(k/(columns+1))
    let best=Infinity,value=1
    for(const n of known){
      const d=(n%(columns+1)-i)**2+(Math.floor(n/(columns+1))-j)**2
      if(d<best){best=d;value=grid[n]}
    }
    return value
  })
  const inverse=screen.matrix.clone().invert(),clamp=T.MathUtils.clamp
  const at=(i,j)=>filled[j*(columns+1)+i]
  return (x,y,d=0)=>{
    const u=clamp((x-left)/(right-left)*columns,0,columns-1e-6),v=clamp(y/top*rows,0,rows-1e-6)
    const i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j
    const s=(at(i,j)*(1-a)+at(i+1,j)*a)*(1-b)+(at(i,j+1)*(1-a)+at(i+1,j+1)*a)*b
    const flat=pane(x,y),raised=pane(x,y,d)
    p.set(...flat).applyMatrix4(screen.matrix).sub(eye).multiplyScalar(s).add(eye).applyMatrix4(inverse)
    return [p.x+raised[0]-flat[0],p.y+raised[1]-flat[1],p.z+raised[2]-flat[2]]
  }
}

// How far the parked arms of each model stand off the glass, in millimetres,
// by height. The second list, where the pair differs, is for the right side
// (x over `split`).
const arms=mm=>({left:[[0,mm]]})
const bus={left:[[1.46,4],[1.6,15],[1.75,33],[1.9,35]]}
const parked={
  buseta:bus,busetaporcelana:bus,busetap300:bus,busetapajaro:bus,busetaplana:bus,
  volqueta:{left:[[1.7,4],[1.77,13],[1.85,26],[1.92,35]]},
  gasimba:{left:[[1.72,5],[1.8,18],[1.9,28],[2,26]],right:[[1.72,5],[1.8,17],[1.9,30],[1.95,52],[2,58]],split:.25},
  fiat147:{left:[[0,0]],right:[[.9,6],[.96,18]],split:.15},
  r9:{left:[[.95,0],[1,17]],right:[[0,2]],split:.05},
  bmw2002:{left:[[0,2]],right:[[.93,12],[1,24]],split:.15},
  w123:{left:[[.955,-8],[.975,-27]]},
  sprint:arms(7),swift:arms(7),corsa:arms(7),mazda323:arms(7),sentra:arms(7),sentracoupe:arms(7),
  r18:arms(8),leone:arms(8),sitp:arms(10),hibrido:arms(10),fiat750z:arms(9),mazda323f:arms(9),hilux:arms(5)
}
/** Rest the arms of the model itself on the glass. They show from outside. */
export function restWipers(key,limpiabrisas,{low,high}){
  const rest=parked[key]
  if(!rest)return
  const y=high[0]-low[0],z=high[1]-low[1],length=Math.hypot(y,z),down=-z/length,back=y/length
  for(const {geometry} of limpiabrisas.children){
    const p=geometry.attributes.position
    for(let i=0;i<p.count;i++){
      if(p.getZ(i)>high[1]+.1)continue
      const points=rest.right&&p.getX(i)>rest.split?rest.right:rest.left,at=p.getY(i)
      let k=0
      while(k<points.length-1&&at>points[k+1][0])k++
      const [y0,a]=points[k],[y1,b]=points[k+1]||[y0+1,a]
      const mm=a+(b-a)*T.MathUtils.clamp((at-y0)/(y1-y0),0,1)
      p.setY(i,at+down*mm/1000)
      p.setZ(i,p.getZ(i)+back*mm/1000)
    }
  }
}

/** Three pieces of the FJ40's arms came joined to its body, so they stayed in
 * front of the driver while the live pair moved. Hand them to the arms. */
export function loosenWipers({carroceria,limpiabrisas}){
  const low=[-.6,1.42,-.32],high=[.24,1.54,-.258],kept=[]
  for(const o of carroceria.children.filter(o=>o.material.name==='Car interior')){
    const p=o.geometry.attributes.position,faces=o.geometry.index.array,moved=[]
    const inside=i=>low.every((v,k)=>p.getComponent(i,k)>v&&p.getComponent(i,k)<high[k])
    kept.length=0
    for(let i=0;i<faces.length;i+=3){
      const face=faces.slice(i,i+3)
      ;(face.every(inside)?moved:kept).push(...face)
    }
    if(!moved.length)continue
    const arms=new T.Mesh(o.geometry.clone(),o.material)
    arms.geometry.setIndex(moved)
    arms.name='limpiabrisas '+o.material.name
    arms.castShadow=arms.receiveShadow=true
    limpiabrisas.add(arms)
    o.geometry.setIndex(kept.slice())
  }
}
