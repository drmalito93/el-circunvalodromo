import * as T from 'three'
import {receiveLamps} from '../world/lamps.js'
import {shadeCanopy} from '../world/canopy.js'
import {land} from './fields.js'
import {random} from '../world/core.js'

// Espeletia grandiflora: a trunk wrapped in last years' dry leaves and a
// rosette of long, felted ones on top. One metre high and as wide.
function rosette(){
  const position=[],normal=[],colour=[],index=[],r=random(77)
  const quad=(points,n,tones)=>{
    const i=position.length/3
    points.forEach((p,k)=>{position.push(...p);normal.push(...n);colour.push(...tones[k])})
    index.push(i,i+1,i+2,i,i+2,i+3)
  }
  const dry=[.085,.064,.043],drier=[.034,.026,.018],sides=7
  for(let i=0;i<sides;i++){
    const a=2*Math.PI*i/sides,b=2*Math.PI*(i+1)/sides,m=(a+b)/2,at=(t,radius,y)=>[Math.cos(t)*radius,y,Math.sin(t)*radius]
    quad([at(a,.13,-.12),at(b,.13,-.12),at(b,.115,.58),at(a,.115,.58)],[Math.cos(m),.2,Math.sin(m)],[drier,drier,dry,dry])
  }
  // From the drooping outer leaves to the upright ones in the heart.
  for(const [count,rise,length,height] of [[9,-.45,.46,.52],[11,.15,.52,.57],[10,.65,.5,.6],[7,1.15,.42,.62]])for(let i=0;i<count;i++){
    const a=2*Math.PI*(i+.5*r())/count+rise,co=Math.cos(a),si=Math.sin(a),lift=rise+.2*(r()-.5),wide=.047+.013*r()
    const spot=(d,w,y)=>[co*d-si*w,y,si*d+co*w],out=length*Math.cos(lift),up=length*Math.sin(lift)
    const shade=.85+.3*r(),pale=[.31*shade,.36*shade,.21*shade],deep=[.13*shade,.17*shade,.085*shade]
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

const cell=192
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
  const shape=rosette(),material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  material.onBeforeCompile=shader=>{receiveLamps(shader,w);shadeCanopy(shader,w)}
  material.customProgramCacheKey=()=>'frailejones'
  const m=new T.Matrix4(),q=new T.Quaternion(),up=new T.Vector3(0,1,0),tint=new T.Color(),r=random(1913)
  for(const list of cells.values()){
    const mesh=new T.InstancedMesh(shape,material,list.length)
    mesh.name='Frailejones'
    list.forEach((i,k)=>{
      const h=hs[i]/100,wide=Math.min(1.9,Math.max(ws[i]/100,h*.55))
      m.compose(new T.Vector3(xs[i]/100,ys[i]/100+2000-datum,zs[i]/100),q.setFromAxisAngle(up,r()*6.28),new T.Vector3(wide,h,wide))
      mesh.setMatrixAt(k,m)
      mesh.setColorAt(k,tint.setScalar(.8+.4*r()))
    })
    mesh.computeBoundingSphere()
    mesh.castShadow=mesh.receiveShadow=true
    w.put(mesh,330,false,60)
  }
}
