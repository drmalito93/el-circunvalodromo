import * as T from 'three'
import {envelope} from '../circunvalar/arboles.js'

// Widths at root, lower boughs, crown and tip, in percent of the atlas
// cell. Measured from the widest of the four views of each specimen in
// tools/standCheck.js. Each side includes a margin for the mip chain.
// Index order matches the two scanned stands, coppice and dwarf pine.
export const crownWidths=[
  [22,62,87,49],[26,60,88,47],[22,61,89,70],[42,94,82,44],
  [18,28,100,77],[18,89,79,34],[18,67,99,69],[63,82,91,91],
  [18,100,68,30],[61,96,65,24],[18,88,88,37],[18,80,96,58],
  [18,81,93,74],[20,20,100,75],[45,77,73,73],[61,83,81,72]
]

// Use the same tapered strips for the colour pass and its shadow map.
// Rasterising thousands of transparent corners behind the road is expensive.
export function treeCard(layered){
  if(!layered)return new T.PlaneGeometry(1,1.42).translate(0,.577,0)
  const quad=new T.PlaneGeometry(1,1.42,1,3)
  const y=[1.075,.6,.2,-.12]
  const p=quad.attributes.position
  for(let i=0;i<p.count;i++)p.setY(i,y[i>>1])
  return quad
}

const envelopes=crownWidths.map(q=>new T.Vector4(...q).multiplyScalar(.01))
export function orientCard(shader,atlas,layered){
  if(layered)shader.uniforms.crownWidths={value:atlas.models?
    envelopes.map((e,i)=>atlas.models[i]?.atlas===2?envelope(atlas.models[i]):e):envelopes}
  const trim=layered?`
    int kind=int(cell.y)*2+(int(cell.x)/4);
    int row=3-gl_VertexID/2;
    card.x*=crownWidths[kind][row];
    if(kind==14&&row==3)card.y=1.158;
  `:''
  shader.vertexShader='attribute vec2 cell; uniform vec4 crownWidths[16];\n'+shader.vertexShader
    .replace('#include <uv_vertex>',`
      #include <uv_vertex>
      vec3 card=position;
      // Pivot about the root and follow translation only. Facing the
      // camera plane made an entire hillside turn when the driver steered,
      // and the six faces of a reflection probe disagreed at their seams.
      vec2 toLens=cameraPosition.xz-instanceMatrix[3].xz;
      vec2 along=vec2(toLens.y,-toLens.x);
      // Three sets isOrthographic only on lit and colour materials. The
      // depth pass has the projection matrix even on a custom caster.
      if(projectionMatrix[3].w>.5||dot(along,along)<.00001){
        along=vec2(viewMatrix[0].x,viewMatrix[2].x);
        if(dot(along,along)<.00001)along=vec2(1.,0.);
      }
      vec3 right=vec3(along.x,0.,along.y)*inversesqrt(dot(along,along));
      ${trim}
      vMapUv=(vec2(card.x+.5,card.y/1.42+.094)+cell)*vec2(.125,${(atlas.width/(4*atlas.height)).toFixed(5)});
    `)
    .replace('#include <project_vertex>',`
      vec3 world=instanceMatrix[3].xyz;
      // A leaning trunk drifts across the image. Its billboard has no
      // thickness, so keep its depth at the root rather than tilting a
      // whole plane through the neighbouring crowns.
      world.xz+=right.xz*card.x*instanceMatrix[0].x
        +right.xz*card.y*dot(instanceMatrix[2].xz,right.xz);
      world.y+=card.y*instanceMatrix[1].y;
      vec4 mvPosition=viewMatrix*vec4(world,1.);
      gl_Position=projectionMatrix*mvPosition;
    `)
}
