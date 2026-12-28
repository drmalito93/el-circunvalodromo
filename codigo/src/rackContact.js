import {Vector3 as V,Quaternion} from 'three'

// Gutter rails are as wide as the roof. Testing only their eight corners
// misses a roof edge that passes through the middle of the basket. Use all
// 15 separating axes of the two boxes in vehicle coordinates. This runs
// only after the load has come off and while it is still close to the car.
const unit=[new V(1,0,0),new V(0,1,0),new V(0,0,1)]
const rails=unit.map(v=>v.clone())
const rackToCar=new Quaternion(),centre=new V(),gap=new V(),normal=new V()
const cross=new V(),contact=new V(),support=new V()
export const basketSize=[.561,.106,.723]
let nearest
function separate(axis,shape){
  const reach=shape[0]*Math.abs(axis.x)+shape[1]*Math.abs(axis.y)+shape[2]*Math.abs(axis.z)
  const projection=gap.dot(axis)
  let depth=reach-Math.abs(projection)
  for(let i=0;i<3;i++)depth+=basketSize[i]*Math.abs(axis.dot(rails[i]))
  if(depth<=0)return true
  if(depth<nearest){
    normal.copy(axis).multiplyScalar(projection<0?-1:1)
    nearest=depth
  }
  return false
}

function touches(shape){
  nearest=Infinity
  gap.set(centre.x,centre.y-shape[3],centre.z-shape[4])
  for(const a of unit)if(separate(a,shape))return false
  for(const b of rails)if(separate(b,shape))return false
  for(const a of unit)for(const b of rails){
    cross.crossVectors(a,b)
    if(cross.lengthSq()>1e-8&&separate(cross.normalize(),shape))return false
  }
  return true
}

export function separateRack(body,car,q,inverse,shapes,hit){
  if(car.distanceToSquared(body.x)>16)return false
  rackToCar.multiplyQuaternions(inverse,body.q)
  for(let i=0;i<3;i++)rails[i].copy(unit[i]).applyQuaternion(rackToCar)
  centre.copy(body.x).sub(car).applyQuaternion(inverse)
  let touched=false
  for(const shape of shapes){
    if(!touches(shape))continue
    centre.addScaledVector(normal,nearest+.0005)
    body.x.copy(centre).applyQuaternion(q).add(car)
    // Take the centre of the touching face/edge at near-parallel angles
    // instead of jumping between opposite corners on successive steps.
    contact.set(0,0,0)
    for(let i=0;i<3;i++){
      const sign=Math.min(1,Math.max(-1,normal.dot(rails[i])*18))
      contact.addScaledVector(rails[i],-basketSize[i]*sign)
    }
    support.copy(contact).add(centre).applyQuaternion(q).add(car)
    hit(normal.applyQuaternion(q),contact.applyQuaternion(q),support)
    touched=true
  }
  return touched
}
