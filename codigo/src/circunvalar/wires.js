import * as T from 'three'
import {sheets} from './sheets.js'

// Power cables and fence wires. The map draws them as tubes one to four
// centimetres thick: past thirty metres they are thinner than a pixel and
// break up into dots. Here each length becomes a ribbon that faces the camera,
// never thinner than a pixel and fainter the thinner it would be.

// Colour of the flat swatches they are painted with, by sixteenth of the layer.
const swatches={
  paleta:{2:0x191c19,3:0x191c19,6:0x5a5d5a,7:0x5a5d5a},
  pal_ext:{4:0x393b38,5:0x949a9d,7:0x7a4929,12:0x7b7973,13:0x5b3822,14:0x111411},
  strada_metal:Object.fromEntries(Array.from({length:16},(_,i)=>[i,0x9b9a96])),
  strada_galv:Object.fromEntries(Array.from({length:16},(_,i)=>[i,0xb7bcc3]))
}
const thick=.05,short=2
export const fields=10   // start, end, half width, colour

/** Takes the wires out of a mesh: a list of lengths, and the triangles that stay. */
export function takeWires({sheet,tier,position:p,uv,layer,index}){
  if(sheet!=='b'||tier!=='detail')return null
  const colours=new Map(Object.entries(swatches).map(([n,c])=>[sheets.b.indexOf(n),c]))
  const out=[],rest=[],at=new Map(),c=new T.Color()
  for(let f=0;f<index.length;f+=3){
    const t=[index[f],index[f+1],index[f+2]],swatch=colours.get(layer[t[0]])
    const u=uv[2*t[0]],hue=swatch?.[Math.floor((u-Math.floor(u))*16)]
    let wire=hue!==undefined&&Math.abs(uv[2*t[1]]-u)<.03&&Math.abs(uv[2*t[2]]-u)<.03
    if(wire){
      const d=t.map((v,i)=>{const o=t[(i+1)%3];return Math.hypot(p[3*v]-p[3*o],p[3*v+1]-p[3*o+1],p[3*v+2]-p[3*o+2])})
      const least=d.indexOf(Math.min(...d)),long=Math.max(...d),half=d[least]/2
      wire=long>short&&2*half<thick
      if(wire){
        const a=t[least],b=t[(least+1)%3],e=t[(least+2)%3]
        const line=[0,1,2].map(k=>(p[3*a+k]+p[3*b+k])/2).concat([0,1,2].map(k=>p[3*e+k]))
        wire=Math.abs(line[1]-line[4])<.5*long
        if(wire){
          // The other faces of the same tube give the same length again.
          const mid=[0,1,2].map(k=>(line[k]+line[3+k])),near=(o,i,j)=>Math.hypot(out[o+i]-line[j],out[o+i+1]-line[j+1],out[o+i+2]-line[j+2])<.1
          let seen=false
          for(let n=0;n<8&&!seen;n++){
            const key=mid.map((v,k)=>Math.floor(v+(n>>k&1?.1:-.1))).join()
            seen=!!at.get(key)?.some(o=>near(o,0,0)&&near(o,3,3)||near(o,0,3)&&near(o,3,0))
          }
          if(!seen){
            const key=mid.map(Math.floor).join()
            if(!at.has(key))at.set(key,[])
            at.get(key).push(out.length)
          }
          if(!seen){c.setHex(hue);out.push(...line,Math.max(half,.006),c.r,c.g,c.b)}
        }
      }
    }
    if(!wire)rest.push(...t)
  }
  return out.length?{out,rest}:null
}

/** The same mesh with only those triangles, without the points nobody uses any more. */
export function keepOnly(mesh,triangles){
  const ids=new Map(),index=triangles.map(v=>{
    if(!ids.has(v))ids.set(v,ids.size)
    return ids.get(v)
  }),from=[...ids.keys()]
  const pick=(data,size)=>{
    const out=new data.constructor(from.length*size)
    from.forEach((v,i)=>{for(let k=0;k<size;k++)out[i*size+k]=data[v*size+k]})
    return out
  }
  return {...mesh,position:pick(mesh.position,3),normal:pick(mesh.normal,4),uv:pick(mesh.uv,2),layer:pick(mesh.layer,1),
    index:new (from.length>65535?Uint32Array:Uint16Array)(index)}
}

function wireMaterial(reach){
  const pixel={value:.002},mat=new T.MeshLambertMaterial({transparent:true,depthWrite:false,side:T.DoubleSide})
  mat.onBeforeCompile=shader=>{
    shader.uniforms.pixel=pixel
    shader.vertexShader=`attribute vec3 start,end,hue;attribute float half_;uniform float pixel;varying vec3 vHue;varying vec2 vWire;
`+shader.vertexShader
      .replace('#include <beginnormal_vertex>','vec3 objectNormal=vec3(0.,1.,0.);')
      .replace('#include <begin_vertex>','vec3 transformed=mix(start,end,position.x);')
      .replace('#include <project_vertex>',`
        vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);
        vec3 across=cross(normalize((modelViewMatrix*vec4(end-start,0.)).xyz),normalize(mvPosition.xyz));
        across/=max(length(across),1e-4);
        float least=max(0.,-mvPosition.z)*pixel*.8,wide=max(half_,least);
        mvPosition.xyz+=across*wide*position.y*1.3;
        vHue=hue;
        vWire=vec2(position.y*1.3,min(1.,half_/max(least,1e-5))*(1.-smoothstep(${(reach*.6).toFixed(1)},${reach.toFixed(1)},-mvPosition.z)));
        gl_Position=projectionMatrix*mvPosition;`)
    shader.fragmentShader='varying vec3 vHue;varying vec2 vWire;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`diffuseColor.rgb*=vHue*.55;   // round, lit from above and dark below
        float soft=fwidth(vWire.x);
        diffuseColor.a*=pow(vWire.y,.85)*(1.-smoothstep(1.-.5*soft,1.+.5*soft,abs(vWire.x)));`)
  }
  mat.customProgramCacheKey=()=>'wires'
  return {mat,pixel}
}

/** Draws the lengths taken from every mesh, in squares of 256 m. */
export function stringWires(w,lines,reach=420){
  const squares=new Map()
  for(const list of lines)for(let i=0;i<list.length;i+=fields){
    const key=Math.floor(list[i]/256)+':'+Math.floor(list[i+2]/256)
    if(!squares.has(key))squares.set(key,[])
    for(let k=0;k<fields;k++)squares.get(key).push(list[i+k])
  }
  const {mat,pixel}=wireMaterial(reach),size=new T.Vector2()
  for(const list of squares.values()){
    const g=new T.InstancedBufferGeometry(),data=new T.InstancedInterleavedBuffer(new Float32Array(list),fields)
    g.setAttribute('position',new T.Float32BufferAttribute([0,-1,0,1,-1,0,1,1,0,0,1,0],3))
    g.setIndex([0,1,2,0,2,3])
    for(const [name,n,at] of [['start',3,0],['end',3,3],['half_',1,6],['hue',3,7]])g.setAttribute(name,new T.InterleavedBufferAttribute(data,n,at))
    g.instanceCount=list.length/fields
    const box=new T.Box3(),v=new T.Vector3()
    for(let i=0;i<list.length;i+=fields){box.expandByPoint(v.fromArray(list,i));box.expandByPoint(v.fromArray(list,i+3))}
    g.boundingBox=box;g.boundingSphere=box.getBoundingSphere(new T.Sphere())
    const mesh=new T.Mesh(g,mat)
    mesh.name='Circunvalar • wires'
    mesh.onBeforeRender=(renderer,_,camera)=>{
      const height=renderer.getRenderTarget()?.height??renderer.getDrawingBufferSize(size).y
      pixel.value=1/(camera.projectionMatrix.elements[5]*height)
    }
    w.put(mesh,reach,false)
  }
}
