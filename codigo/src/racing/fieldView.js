import * as T from 'three'
import {placeCar} from '../photography.js'
import {silhouetteGeometry} from '../ghost.js'
import {clamp} from '../stages.js'
import {shadows} from '../trafficView.js'

const shade=new T.Matrix4()

// The rivals of a race. Up close each has its whole body, like the driver's
// own car. Further away, and always on a phone, a lighter copy cut from the
// same panels stands in for it, in the same paint.
const near=62
const glass=new T.Color(0x0d1216),metal=new T.Color(0xa9adb0),rubber=new T.Color(0x0b0b0c),lamp=new T.Color(0xe9e4d4),stop=new T.Color(0x9c0d0a)
function plainBody(exterior,car){
  const {panels}=exterior.silhouette(),g=silhouetteGeometry(panels,car.dynamics)
  const ink=g.attributes.ink,color=new Float32Array(ink.count*3),glow=new Float32Array(ink.count)
  const paint=new T.Color(car.livery.colour??'#d8d4c8')
  for(let i=0;i<ink.count;i++){
    const tone=ink.getX(i),wheel=ink.getY(i)>0
    const c=wheel?tone<.3?rubber:metal:tone<0?stop:tone<.12?rubber:tone<.3?glass:tone>.985?lamp:tone>.905?metal:paint
    color.set([c.r,c.g,c.b],i*3)
    glow[i]=wheel?0:tone<0?1:tone>.985?2:0
  }
  g.setAttribute('color',new T.BufferAttribute(color,3))
  g.setAttribute('glow',new T.BufferAttribute(glow,1))
  g.deleteAttribute('ink')
  const state={value:new T.Vector2()}
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.05,side:T.DoubleSide})
  material.name='Rival from afar'
  material.onBeforeCompile=shader=>{
    shader.uniforms.lampState=state
    shader.vertexShader='attribute float glow;\nvarying float vGlow;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vGlow=glow;')
    shader.fragmentShader='uniform vec2 lampState;\nvarying float vGlow;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
      if(vGlow>1.5)totalEmissiveRadiance+=vec3(1.,.9,.72)*lampState.x*1.6;
      else if(vGlow>.5)totalEmissiveRadiance+=vec3(1.,.02,.008)*(lampState.x*.4+lampState.y*2.4);`)
  }
  const mesh=new T.Mesh(g,material)
  mesh.castShadow=mesh.receiveShadow=true
  mesh.visible=false
  return {mesh,state}
}
function release(root){
  root.removeFromParent()
  // Pictures are shared with the driver's own car. Shapes are not.
  root.traverse(o=>{
    o.geometry?.dispose()
    for(const material of [o.material].flat())material?.dispose()
  })
}
export class FieldView{
  constructor(entries,{light=false,own,ownCar}){
    Object.assign(this,{entries,light,own,ownCar})
    this.root=new T.Group()
    this.root.name='Race field'
    this.shades=shadows(entries.length)
    this.root.add(this.shades)
    this.cars=[]
  }
  async load(){
    for(const {car} of this.entries){
      // A phone borrows the shape of the driver's own car when it is the same model.
      const borrowed=this.light&&this.ownCar?.id===car.id
      const body=borrowed?null:await car.exterior()
      const far=plainBody(body??this.own,car)
      if(body&&this.light)release(body.root)
      const full=this.light?null:body
      if(full){full.root.visible=false;this.root.add(full.root)}
      this.root.add(far.mesh)
      this.cars.push({car,full,far,spin:0})
    }
  }
  update(vehicle,dt,climate,mode=2){
    const field=vehicle.traffic
    this.root.visible=!!field?.drivers
    if(!this.root.visible)return
    let shades=0
    // The solver keeps its own turns of the wheels, so a replay runs them back.
    field.drivers.forEach((d,i)=>{
      const car=this.cars[i],{v}=d
      if(!car)return
      const ds=Math.abs(field.between(vehicle.s,v.s)),shown=!d.gone&&ds<950
      const full=shown&&!!car.full&&ds<near
      car.far.mesh.visible=shown&&!full
      if(car.full)car.full.root.visible=full
      if(!shown)return
      const lights=!!(climate.night||climate.street||climate.rain||climate.overcast)
      const body=full?car.full.root:car.far.mesh
      placeCar(body,v)
      if(ds<200){
        body.updateMatrixWorld()
        this.shades.setMatrixAt(shades++,shade.makeScale(v.spec.track*1.5,1,v.spec.wheelbase*1.62).premultiply(body.matrixWorld))
      }
      if(!full){
        car.far.state.value.set(+lights,clamp(v.brake*2.7,0,1))
        return
      }
      car.full.setFinish?.(null,climate.wetness,0,lights)
      const view=v.view
      view.lights=lights
      view.rainClock=vehicle.view.rainClock
      car.full.update(view)
    })
    this.shades.count=shades
    this.shades.instanceMatrix.needsUpdate=true
  }
  dispose(){
    for(const {full,far} of this.cars){
      if(full)release(full.root)
      release(far.mesh)
    }
    this.cars=[]
    this.shades.geometry.dispose();this.shades.material.dispose()
    this.root.removeFromParent()
  }
}
