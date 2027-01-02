import {BufferAttribute,BufferGeometry} from 'three'

// The cabin as a headset on its own draws it. The model of each car stays as it
// is: these are other lists of triangles over the same points, with fewer for
// the helmets, belts and gloves. The page keeps drawing everything.
export const solidLayer=5,glassLayer=6

// Points closer together than `cell` become one of them, as long as they face
// the same way and share their part of the picture painted on them.
export function thinned(index,{position,normal,uv},cell){
  const first=new Map(),stand=new Map()
  const leader=i=>{
    let to=stand.get(i)
    if(to!==undefined)return to
    const key=[position.getX(i)/cell,position.getY(i)/cell,position.getZ(i)/cell,
      ...normal?[normal.getX(i)*1.2,normal.getY(i)*1.2,normal.getZ(i)*1.2]:[],
      ...uv?[uv.getX(i)*4,uv.getY(i)*4]:[]].map(Math.round).join()
    to=first.get(key)
    if(to===undefined)first.set(key,to=i)
    stand.set(i,to)
    return to
  }
  const kept=[]
  for(let i=0;i<index.length;i+=3){
    const x=leader(index[i]),y=leader(index[i+1]),z=leader(index[i+2])
    if(x!==y&&y!==z&&x!==z)kept.push(x,y,z)
  }
  return kept
}
const listOf=g=>g.index?g.index.array:Uint32Array.from({length:g.attributes.position.count},(_,i)=>i)
function relist(geometry,index){
  const g=new BufferGeometry()
  Object.assign(g,{attributes:geometry.attributes,morphAttributes:geometry.morphAttributes,morphTargetsRelative:geometry.morphTargetsRelative,
    boundingBox:geometry.boundingBox,boundingSphere:geometry.boundingSphere,name:geometry.name,userData:geometry.userData})
  g.setIndex(new BufferAttribute(geometry.attributes.position.count>65535?new Uint32Array(index):new Uint16Array(index),1))
  return g
}
const named=(o,test)=>{for(;o;o=o.parent)if(test.test(o.name))return true;return false}

export class SlimCabin{
  constructor({scene}){
    this.scene=scene
    this.full=new Map()
    scene.updateMatrixWorld(true)
    scene.traverse(o=>{
      if(o.isLight){o.layers.enable(solidLayer);o.layers.enable(glassLayer)}
      // The sleeves move their own points, and come with fewer of them.
      if(!o.isMesh||Array.isArray(o.material)||/sleeve/.test(o.name)||!named(o,/^(Driver|Co-driver)$/))return
      const {geometry:g}=o,index=listOf(g)
      if(g.groups.length||index.length<900)return
      // Hands are close to the eyes, and their fingers open.
      const cell=g.morphAttributes.position?.length||named(o,/glove|grip/i)?.0065:.015
      const kept=thinned(index,g.attributes,cell/(o.matrixWorld.getMaxScaleOnAxis()||1))
      if(kept.length>index.length*.93)return
      this.full.set(o,g)
      o.geometry=o.userData.slim=relist(g,kept)
    })
  }
  // What lets the road through goes over it, and the rest goes before.
  sort(){
    this.scene.traverse(o=>{
      if(!o.material)return
      const clear=Array.isArray(o.material)?o.material.some(m=>m.transparent):o.material.transparent
      o.layers.disable(clear?solidLayer:glassLayer)
      o.layers.enable(clear?glassLayer:solidLayer)
    })
  }
  // Puts every triangle back, unless the car changed that part meanwhile.
  restore(){
    for(const [o,g] of this.full)if(o.geometry===o.userData.slim)o.geometry=g
    this.full.clear()
  }
}
