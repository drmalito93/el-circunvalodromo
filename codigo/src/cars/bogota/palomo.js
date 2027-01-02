import * as T from 'three'
import {canvasMap} from '../dacia1300/cabParts.js'
import {lc78Brake,lc78Cabin,lc78Dials,lc78Knob,lc78Wheel} from './lc78.js'

// El Palomo, the white FJ73 of Diomedes Díaz. It shares the front of its cabin
// with the long Land Cruiser, moved to where tools/carros/palomo.py leaves the
// body: lower by 11.5 cm, and back by half of what the wheelbase lost.
const DOWN=-.115,BACK=.19
export const fromLong=([x,y,z])=>[x,+(y+DOWN).toFixed(4),+(z+BACK).toFixed(4)]
export const palomoWheel={...lc78Wheel,at:fromLong(lc78Wheel.at)}
export const palomoKnob=fromLong(lc78Knob)
export const palomoBrake=fromLong(lc78Brake)
export const palomoDials=(spec,redline)=>lc78Dials({...spec,petrol:true},redline)

/** LAND CRUISER on both wings and high on the tail, in the thin grey of the time. */
function names(o){
  const map=typeof document==='undefined'?null:canvasMap(512,64,(c,w,h)=>{
    c.clearRect(0,0,w,h)
    c.font='italic bold 54px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle'
    c.fillStyle='#7d8288';c.fillText('LAND CRUISER',w/2,h/2,w-10)
  })
  const ink=new T.MeshStandardMaterial({name:'Car lettering',map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,roughness:.4,metalness:.3})
  for(const s of [-1,1])for(const [width,x,y,z,lean,taper] of [[.25,.8155,.985,-1.02,-.06,.057],[.21,.7155,1.776,1.50,-.14,0]]){
    const mark=new T.Mesh(new T.PlaneGeometry(width,width/8),ink)
    mark.position.set(s*x,y,z)
    mark.rotation.set(lean,s*(Math.PI/2+taper),0,'YXZ')
    o.add(mark)
  }
}
export function palomoCabin(groups,make,entry){
  const cabin=new T.Group()
  cabin.name='interior of the long car'
  cabin.position.set(0,DOWN,BACK)
  groups.interior.add(cabin)
  const own={...groups,interior:cabin}
  lc78Cabin(own,make,entry)
  // The gear lever turns on its own, so it hangs from the group that the game knows.
  if(own.palanca){
    groups.palanca=own.palanca
    groups.palanca.position.add(cabin.position)
    groups.interior.add(groups.palanca)
  }
  names(groups.carroceria)
}
