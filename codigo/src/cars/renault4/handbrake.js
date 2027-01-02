import * as T from 'three'
import {batch,block,group,mesh,tube} from '../dacia1300/cabParts.js'

// Car coordinates. The cushions leave four centimetres between them, so the
// stem is thin down there and the grip sits above the seats, clear for a hand.
const pivot=[.014,.445,.155]
const grip=new T.Vector3(0,.196,-.215)

/** Lever between the seats. The function returned raises it and leaves in
 * `handle` the place of the palm, both in the coordinates of `car`. */
export function handbrake(car,m){
  const mount=group(car,...pivot)
  mount.name='Handbrake mount'
  block(mount,m.black,.030,.05,.11,0,-.018,-.004,.006)
  for(const s of [-1,1])block(mount,m.graphite,.003,.052,.062,s*.0125,.024,0,.001)
  batch(mount)
  const lever=group(car,...pivot)
  lever.name='Handbrake'
  tube(lever,m.graphite,.0085,[[0,0,.012],[0,.055,-.035],[0,.135,-.095],[0,.172,-.135],[0,.182,-.165]],28,10)
  tube(lever,m.bakelite,.0155,[[0,.180,-.150],[0,.190,-.190],[0,.203,-.245],[0,.212,-.283]],18,16)
  mesh(lever,new T.SphereGeometry(.0155,16,10),m.bakelite,0,.212,-.283)
  mesh(lever,new T.CylinderGeometry(.0068,.0068,.018,16),m.bright,0,.2155,-.2995,-Math.PI/2+.24)
  batch(lever)
  return (reach,handle)=>{
    lever.rotation.x=.24*reach
    handle?.copy(grip).applyQuaternion(lever.quaternion).add(lever.position)
  }
}
