// Development page for camabaja.py. Takes the tow truck as the garage builds
// it, with its load, plates and signs, and hands over still geometry.
import * as T from 'three'
import {cars,inLivery} from '../../src/cars/index.js'

const dropped=/Hula|Air freshener|Beacon (beam|flare|bulb)|needle/
window.take=async()=>{
  await document.fonts.ready
  const {root}=await inLivery(cars.find(c=>c.id==='chevrolet-npr-camabaja'),'npr-blanco').exterior()
  root.updateMatrixWorld(true)
  const crew=root.getObjectByName('Seating position')
  crew.removeFromParent()
  const parts=[],images=[]
  root.traverseVisible(o=>{
    if(!o.isMesh||dropped.test(o.material.name))return
    let g=o.geometry.clone().applyMatrix4(o.matrixWorld)
    if(!g.index)g.setIndex([...Array(g.attributes.position.count).keys()])
    const m=o.material,index=Array.from(g.index.array)
    if(o.matrixWorld.determinant()<0)for(let i=0;i<index.length;i+=3)[index[i],index[i+1]]=[index[i+1],index[i]]
    let image=-1
    const map=m.map||m.alphaMap
    if(map?.image&&!m.bumpMap){
      const source=map.image
      image=images.findIndex(e=>e.source===source)
      if(image<0){
        const c=document.createElement('canvas')
        c.width=source.width;c.height=source.height
        c.getContext('2d').drawImage(source,0,0)
        image=images.push({source,flip:map.flipY,mask:!m.map,data:c.toDataURL()})-1
      }
    }
    parts.push({name:o.name,material:m.name,color:m.color.getHex(T.SRGBColorSpace),roughness:m.roughness??1,metalness:m.metalness??0,
      opacity:m.transparent?m.opacity:1,transparent:m.transparent,side:m.side,image,load:!!up(o,'carga'),
      position:Array.from(g.attributes.position.array),normal:Array.from(g.attributes.normal.array),
      uv:image>=0?Array.from(g.attributes.uv.array):null,index})
  })
  return {parts,images:images.map(({flip,mask,data})=>({flip,mask,data}))}
}
const up=(o,name)=>{for(;o;o=o.parent)if(o.name===name)return o}
window.ready=true
