import * as T from 'three'
import {canvasMap} from '../dacia1300/cabParts.js'

// Marks that the source models lack, or wore from the car's other names.
export function bowtie(width,colour=0xe8b838){
  const a=width/2,h=width*.17,k=width*.16,s=new T.Shape()
  s.moveTo(-a,-h*.62);s.lineTo(-k,-h*.62);s.lineTo(-k,-h);s.lineTo(k*1.15,-h);s.lineTo(k*1.15,-h*.62);s.lineTo(a*.86,-h*.62)
  s.lineTo(a,h*.62);s.lineTo(k,h*.62);s.lineTo(k,h);s.lineTo(-k*1.15,h);s.lineTo(-k*1.15,h*.62);s.lineTo(-a*.86,h*.62);s.closePath()
  const g=new T.ExtrudeGeometry(s,{depth:.004,bevelEnabled:true,bevelSize:.0015,bevelThickness:.0015,bevelSegments:2})
  return new T.Mesh(g,new T.MeshStandardMaterial({name:'Car bow tie',color:colour,roughness:.3,metalness:.35}))
}
function lettering({text,width,height=width*.1875,colour='#d4d7da'}){
  const map=typeof document==='undefined'?null:canvasMap(512,Math.round(512*height/width),(c,w,h)=>{
    c.clearRect(0,0,w,h)
    c.font='bold 92px Arial, sans-serif'
    c.textAlign='left';c.textBaseline='alphabetic'
    const m=c.measureText(text),wide=m.actualBoundingBoxLeft+m.actualBoundingBoxRight
    const tall=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
    c.scale((w-8)/wide,(h-8)/tall)
    c.fillStyle=colour
    c.fillText(text,m.actualBoundingBoxLeft+4*wide/(w-8),m.actualBoundingBoxAscent+4*tall/(h-8))
  })
  return new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshStandardMaterial({name:'Car lettering',map,transparent:true,
    depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,roughness:.4,metalness:.2}))
}
export function badges(list=[]){
  const o=new T.Group()
  o.name='emblemas'
  for(const b of list){
    const mark=b.text?lettering(b):bowtie(b.width,b.colour)
    const [x,y,z,lean=0,turn=0]=b.at
    mark.position.set(x,y,z)
    mark.rotation.set(lean,z<0?Math.PI:turn,0,'YXZ')
    o.add(mark)
  }
  return o
}
