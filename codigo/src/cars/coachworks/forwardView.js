import {bonnetPins} from '../raid/equipment.js'
import {DoubleSide,Group} from 'three'
import {shellFor} from './profiles.js'
import {pressDeck} from './sheet.js'
import {shapeEnds} from './hardware.js'
import {batch} from '../dacia1300/extSurface.js'
import {pressParts} from '../dacia1300/deformation.js'
import {deck} from '../dacia1300/extPaint.js'
import {onScreen} from '../dacia1300/linkage.js'

// Near pass for the long-door coupé, 1100 and single cab. Keep the
// moving panel, wings and scuttle in the exterior's rest coordinates.
// Only the parent maps this shorter physical aperture into the near
// camera. A dent or a loose catch never drags the wings up with the lid.
export function forwardView(assembly,m,entry){
  const p=shellFor(entry)
  const colour=m.paint.clone()
  colour.name=entry.model+' windscreen view'
  colour.side=DoubleSide
  if(!entry.roadTrim){
    colour.map=deck(false,entry)
    colour.color.setHex(0xffffff)
  }
  const dark=m.seam.clone()
  dark.side=DoubleSide
  const body=batch('Fixed front wings'),door=batch('Moving front panel')
  const mat={deck:colour,ivory:colour,grille:dark,seals:dark,rubber:dark}
  pressDeck(body,door,mat,p,-1,true)
  if(p.raid)bonnetPins(door,{rubber:dark,steel:dark,trim:m.metal},p)
  const wings=body.finish(),lid=door.finish()
  const parts=[...wings.children,...lid.children]
  for(const mesh of parts){
    shapeEnds(mesh,p)
    mesh.geometry.computeBoundingSphere()
    mesh.castShadow=false
  }
  const crease=pressParts(parts)
  const pivot=new Group()
  pivot.name='Cabin bonnet hinge'
  pivot.position.set(0,p.bonnet[3],p.bonnet[2])
  lid.position.copy(pivot.position).negate()
  pivot.add(lid)
  assembly.add(wings,pivot)
  const [x,y,z]=onScreen(0,0),[,foot,back]=p.windscreen(-1,0,0)
  const stretch=1.61/(back-p.nose)
  const width=(onScreen(1,0)[0]-x)/p.ledge(p.front[0])
  assembly.position.set(x,y-foot-.006,z-back*stretch)
  assembly.scale.set(width,1,stretch)
  return c=>{
    crease(c)
    pivot.rotation.x=-(c?.lid||0)
  }
}
