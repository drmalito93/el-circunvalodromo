import * as T from 'three'
import {receiveLamps} from '../world/lamps.js'
import {shadeCanopy} from '../world/canopy.js'
import {keepsLook,land} from './fields.js'
import {random} from '../world/core.js'

// Espeletia grandiflora: a trunk wrapped in last years' dry leaves and a
// rosette of long, felted ones on top. One metre high and as wide.
// The plain one, of a fifth of the faces, is drawn for every plant; the leaves
// of the other are added to it around the camera. `whole` has it all at once.
function rosette(full,whole=false){
  const position=[],normal=[],colour=[],index=[],r=random(77)
  const quad=(points,n,tones)=>{
    const i=position.length/3
    points.forEach((p,k)=>{position.push(...p);normal.push(...n);colour.push(...tones[k])})
    index.push(i,i+1,i+2,i,i+2,i+3)
  }
  const dry=[.085,.064,.043],drier=[.034,.026,.018],sides=whole?7:5
  if(whole||!full)for(let i=0;i<sides;i++){
    const a=2*Math.PI*i/sides,b=2*Math.PI*(i+1)/sides,m=(a+b)/2,at=(t,radius,y)=>[Math.cos(t)*radius,y,Math.sin(t)*radius]
    quad([at(a,.13,-.12),at(b,.13,-.12),at(b,.115,.58),at(a,.115,.58)],[Math.cos(m),.2,Math.sin(m)],[drier,drier,dry,dry])
  }
  // From the drooping outer leaves to the upright ones in the heart.
  const whorls=full?[[9,-.45,.46,.52],[11,.15,.52,.57],[10,.65,.5,.6],[7,1.15,.42,.62]]:[[4,-.3,.45,.53],[5,.3,.5,.57],[4,.95,.46,.6]]
  for(const [count,rise,length,height] of whorls)for(let i=0;i<count;i++){
    const a=2*Math.PI*(i+.5*r())/count+rise,co=Math.cos(a),si=Math.sin(a),lift=rise+.2*(r()-.5),wide=full?.047+.013*r():.085
    const spot=(d,w,y)=>[co*d-si*w,y,si*d+co*w],out=length*Math.cos(lift),up=length*Math.sin(lift)
    const shade=.85+.3*r(),pale=[.31*shade,.36*shade,.21*shade],deep=[.13*shade,.17*shade,.085*shade]
    if(!full){
      quad([spot(.04,-wide*.4,height),spot(.04,wide*.4,height),spot(out*.9,wide*.55,height+up*.9),spot(out*.9,-wide*.55,height+up*.9)],
        [-co*Math.sin(lift)*.5,.85,-si*Math.sin(lift)*.5],[deep,deep,pale,pale])
      continue
    }
    quad([spot(.05,-wide*.5,height),spot(.05,wide*.5,height),spot(out*.62,wide,height+up*.8),spot(out*.62,-wide,height+up*.8)],
      [-co*Math.sin(lift)*.6,.8,-si*Math.sin(lift)*.6],[deep,deep,pale,pale])
    quad([spot(out*.62,-wide,height+up*.8),spot(out*.62,wide,height+up*.8),spot(out,.004,height+up*.93),spot(out,-.004,height+up*.93)],
      [co*.2,.95,si*.2],[pale,pale,pale,pale])
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(position,3))
  g.setAttribute('normal',new T.Float32BufferAttribute(normal,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colour,3))
  g.setIndex(index)
  return g
}

const cell=192,close=48
export function growFrailejones(w){
  const {rosettes,route,datum,cover}=w.survey
  if(!rosettes)return
  const [xs,zs,ys,hs,ws]=rosettes,cells=new Map()
  for(let i=0;i<xs.length;i++){
    const x=xs[i]/100,z=zs[i]/100
    if(route.distance(x,z)>150)continue
    // They belong to the páramo. Grazed and sown land has none.
    const grows=cover?.(x,z)
    if(grows===land.pasture||grows>=land.potato)continue
    const key=Math.floor(x/cell)+':'+Math.floor(z/cell)
    if(!cells.has(key))cells.set(key,[])
    cells.get(key).push(i)
  }
  if(!cells.size)return
  const settled=keepsLook(w),shape=rosette(settled,settled),leaves=settled?null:rosette(true),material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  material.onBeforeCompile=shader=>{receiveLamps(shader,w);shadeCanopy(shader,w)}
  material.customProgramCacheKey=()=>'frailejones'
  const m=new T.Matrix4(),q=new T.Quaternion(),up=new T.Vector3(0,1,0),tint=new T.Color(),r=random(1913)
  const stand=(shape,plants,range,shade)=>{
    const mesh=new T.InstancedMesh(shape,material,plants.length)
    mesh.name='Frailejones'
    plants.forEach(([place,tone],k)=>{mesh.setMatrixAt(k,m.fromArray(place));mesh.setColorAt(k,tint.setScalar(tone))})
    mesh.computeBoundingSphere()
    mesh.castShadow=shade;mesh.receiveShadow=true
    w.put(mesh,range,false,shade?60:20)
  }
  for(const list of cells.values()){
    const patches=new Map()
    const plants=list.map(i=>{
      const h=hs[i]/100,wide=Math.min(1.9,Math.max(ws[i]/100,h*.55)),x=xs[i]/100,z=zs[i]/100
      m.compose(new T.Vector3(x,ys[i]/100+2000-datum,z),q.setFromAxisAngle(up,r()*6.28),new T.Vector3(wide,h,wide))
      const plant=[m.toArray(),.8+.4*r()],key=Math.floor(x/close)+':'+Math.floor(z/close)
      if(!patches.has(key))patches.set(key,[])
      patches.get(key).push(plant)
      return plant
    })
    stand(shape,plants,330,true)
    if(leaves)for(const patch of patches.values())stand(leaves,patch,28,false)
  }
}
