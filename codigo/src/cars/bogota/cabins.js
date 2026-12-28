import * as T from 'three'
import {mesh} from '../dacia1300/cabParts.js'

// Roof lining a couple of centimetres under the skin. crown lists [z, height]
// along the middle and drop is how far the roof falls at x. The ends bow back
// at the front and forward at the rear, like the screens they meet.
export function headLining(parent,material,half,crown,drop,front=.04){
  const across=12,sheet=new T.PlaneGeometry(2*half,1,across,crown.length-1),at=sheet.attributes.position
  for(let i=0;i<at.count;i++){
    const x=at.getX(i),row=Math.floor(i/(across+1)),[z,y]=crown[row]
    const bow=row===0?front:row===crown.length-1?-.04:0
    at.setXYZ(i,x,y-drop(x),z+bow*(x/half)**2)
  }
  sheet.computeVertexNormals()
  return mesh(parent,sheet,material)
}
