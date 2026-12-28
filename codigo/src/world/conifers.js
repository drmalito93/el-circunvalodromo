import {assetBytes} from '../assetBytes.js'
import * as T from 'three'

// Reduced solid trunks plus three oblique views of each crown. A view
// consists of front, middle and rear sections, projected onto the measured
// branch depth across each cell. Their overlap gives parallax in a bend.
// Positions are fractions of mature tree height. High-resolution source
// meshes and their textures are credited in public/ground/credits.txt.
const spans=[.51,.57,.65,.79,1.18,.89]
const localTrees=[.95,1.39,.53,.62,.45,1.25,.66,.46]

function readBatch(bytes,sizes,atlas){
  const view=new DataView(bytes)
  let offset=0
  function section(){
    const n=view.getUint16(offset,true),size=view.getUint16(offset+2,true)
    offset+=4
    const points=new Float32Array(3*n),uv=new Float32Array(2*n),col=new Float32Array(3*n)
    for(let i=0;i<n;i++,offset+=12){
      const shade=view.getUint16(offset+10,true)*.0001
      for(let j=0;j<3;j++){
        points[3*i+j]=view.getInt16(offset+2*j,true)/30000
        col[3*i+j]=shade
      }
      uv[2*i]=view.getInt16(offset+6,true)/4096
      uv[2*i+1]=view.getInt16(offset+8,true)/4096
    }
    const idx=new Uint16Array(bytes,offset,size)
    offset+=2*size
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.BufferAttribute(points,3))
    g.setAttribute('color',new T.BufferAttribute(col,3))
    g.setAttribute('uv',new T.BufferAttribute(uv,2))
    g.setIndex(new T.BufferAttribute(idx,1))
    g.computeVertexNormals()
    g.computeBoundingSphere()
    return g
  }
  const trees=sizes.map(aspect=>{
    const wood=section(),crown=section()
    let foot=1
    for(const i of crown.index.array)foot=Math.min(foot,crown.attributes.position.getY(i))
    return {aspect,foot,wood,crown,layered:true,atlas}
  })
  if(offset!==bytes.byteLength)throw Error('Malformed woodland geometry')
  return trees
}

// The second sheet contains the orchard trees, coppice, young and mature
// spruce, wind-swept and broken leaders. The bake integrates sky visibility
// through the foliage around each branch, independent of the stage sun.
export function readCrowns(bytes,local){
  const tree=readBatch(bytes,spans,0)
  if(local)tree.push(...readBatch(local,localTrees,1))
  return tree
}
export const evergreen=kind=>kind<4||kind===5||kind===8||kind===9||kind===10||kind===13||kind===15

let library
export async function crownLibrary(){
  if(!library){
    library=await Promise.all(['/topography/crowns.bin','/topography/stand.bin'].map(
      url=>assetBytes(url,'Missing woodland geometry')))
  }
  return readCrowns(...library)
}
