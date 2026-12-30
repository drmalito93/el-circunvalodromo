import * as T from 'three'
import {mesh,block,canvasMap} from '../dacia1300/cabParts.js'

// The cabin comes with the model. The cars that Mexico sent to Colombia had a
// plain radio and turned knobs for the air, not the navigator and the climate
// display of the European Micra: tools/carros/march.py takes those out.
function radio(){
  if(typeof document==='undefined')return null
  return canvasMap(512,278,(c,w,h)=>{
    c.fillStyle='#07090a';c.fillRect(0,0,w,h)
    c.fillStyle='#120a05';c.fillRect(24,24,w-48,150)
    c.fillStyle='#ff8a2e';c.textBaseline='alphabetic'
    c.font='bold 82px Arial, sans-serif';c.textAlign='left';c.fillText('97.9',44,122)
    c.font='bold 30px Arial, sans-serif';c.fillText('FM 1   MHz',236,122);c.fillText('ST',236,78)
    c.textAlign='right';c.fillText('12:16',w-44,78)
    c.fillStyle='#1a1c1e';c.fillRect(70,206,w-140,20)
    c.fillStyle='#c9cccd';c.font='bold 22px Arial, sans-serif';c.textAlign='center';c.fillText('CD   MP3   AUX',w/2,258)
  })
}
export function marchCabin(groups,make){
  const o=groups.interior,map=radio()
  // The engine is left out: close the bay, so the road does not show through the mouth.
  block(o,make('negro',0x0b0b0c),1.0,.42,.02,0,.42,-1.66,.004).name='interior backing'
  const face=mesh(o,new T.PlaneGeometry(.134,.0727),new T.MeshStandardMaterial({name:'Car radio',map,roughness:.35,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.4}),0,.8895,-.5506,-.55)
  face.name='interior radio'
  const knob=mesh(o,new T.CylinderGeometry(.021,.0245,.018,32).rotateX(Math.PI/2),make('interior',0x2b2c2e),0,.7405,-.5010,-.246)
  knob.name='interior air'
  block(knob,make('interior',0xe8e8e6),.0025,.015,.001,0,.011,.0092)
}
