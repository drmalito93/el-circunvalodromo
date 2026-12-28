import * as T from 'three'
import {batch} from './extSurface.js'
import {sideGlass} from './extBody.js'
import {pressParts} from './deformation.js'

// The same piece of glass sets the reveal, the rain bead scale and the
// projection. The utility mirror is vertical. Keep its horizontal field
// close to the saloon's while showing the blind spot down by the tyre.
const standard={width:.128,height:.073,pin:[.139,-.098,.009],pixels:[224,128],fov:18.5}
const utility={width:.131,height:.186,pin:[.157,-.162,-.007],pixels:[144,204],fov:42.5}
export const doorOptics=truck=>truck?utility:standard

// The cap moves with the dented door. The stem, backing and lens rotate
// together as a rigid unit at the cap, about the fastener under the glass.
export function bendAngles(rotation,side,bend){
  const load=Math.abs(bend)
  return rotation.set(.124*load,-side*bend*(.45+.53*load),-side*.215*load,'YXZ')
}

function fit(shell,m,profile,side,optics){
  const family=!!m.family,truck=profile.pickup
  const base=new T.Vector3(...(family?profile.sideGlass(side,profile.mirrorZ,.051,.013):sideGlass(side,-.627,.036,.013,profile)))
  const foot=batch('Mirror mounting foot')
  foot.blob(m.rubber,base.toArray(),[.019,.027,.046])
  const pad=foot.finish().children[0]
  pad.name='Mirror foot'
  shell.add(pad)
  const dent=pressParts([pad])
  const arm=batch(side<0?'Left door mirror':'Right door mirror')
  const local=(x,y,z)=>family?[side*(x-.728+(truck?.079:profile.eleven?-.022:0)),y-.923,z+.618]:[x*side-base.x,y-base.y,z-base.z]
  const angle=[0,-side*.305,0]
  if(truck){
    arm.rod(m.slats,[.004*side,0,0],local(.849,.971,-.643),.014,9)
    arm.rod(m.slats,local(.849,.971,-.643),local(.843,1.061,-.636),.017,10)
    arm.box(m.rubber,local(.844,1.12,-.64),[.153,.219,.068],.028,angle)
    arm.box(m.slats,local(.841,1.12,-.611),[.148,.211,.024],.012,angle)
    arm.box(m.chrome,local(.838,1.12,-.597),[.131,.186,.011],.005,angle)
  }else{
    arm.rod(m.chrome,[side*.004,0,0],local(.821,1.016,-.64),.012,9)
    arm.box(m.chrome,local(.844,1.045,-.64),[.144,.083,.045],.021,angle)
    arm.box(m.rubber,local(.838,1.045,-.621),[.132,.074,.014],.007,angle)
    arm.box(m.chrome,local(.836,1.045,-.615),[.127,.067,.009],.004,angle)
  }
  const head=arm.finish()
  for(const mesh of head.children){
    if(mesh.material===m.chrome)mesh.geometry.setAttribute('scuff',
      new T.BufferAttribute(new Float32Array(mesh.geometry.attributes.position.count),1))
  }
  shell.add(head)
  const lens=new T.Vector3(...(truck?local(.838,1.12,-.592):local(.833,1.045,-.605)))
  const ray=new T.Vector3()
  let previous,history
  return c=>{
    const bend=c?.corners?.[side<0?0:2]?.mirror||0
    if(bend===previous&&history===c?.strikes)return
    previous=bend
    history=c?.strikes
    dent(c)
    if(history?.length){
      pad.geometry.computeBoundingBox()
      pad.geometry.boundingBox.getCenter(head.position)
    }else head.position.copy(base)
    bendAngles(head.rotation,side,bend)
    if(optics){
      // A turn of the silvered face moves the reflection by twice that angle.
      ray.copy(lens).applyQuaternion(head.quaternion).add(head.position).toArray(optics.point)
      optics.out=.198-2*head.rotation.y
      optics.down=.12+2*head.rotation.x
    }
  }
}

export function mountMirrors(shell,m,profile){
  const {width,height,pixels,fov}=doorOptics(profile.pickup)
  const door={point:[],aspect:width/height,pixels,fov}
  const left=fit(shell,m,profile,-1,door)
  const right=m.classic&&(!m.family||profile.eleven)?null:fit(shell,m,profile,1)
  const centre=m.family?profile.windscreen(-1,0,.957):[0,1.304,-.304]
  return {
    frame:shell,
    centre:{point:m.family?[0,centre[1]-.058,centre[2]+.133]:[0,1.246,-.171],down:m.estate?.064:.078,fov:m.estate?10.7:12.5},
    door,
    update(c){
      left(c)
      right?.(c)
    }
  }
}
