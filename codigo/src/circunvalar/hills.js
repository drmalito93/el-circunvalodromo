import * as T from 'three'
import {receiveLamps} from '../world/lamps.js'
import {reflectionLayer} from '../world/probe.js'

// Monserrate and Guadalupe: the church and the shrine above the avenue, the
// funicular with its tunnel and the cable cars from the ticket office. The
// shapes come from Bogotown (MIT); tools/circunvalar/cerros.mjs sets them on
// the hills of the track.
export function unpackHills(buffer,datum){
  const size=new DataView(buffer).getUint32(0,true)
  const {paleta,piezas,cables,carros}=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,4,size)))
  const shades=paleta.map(c=>new T.Color(c).toArray()),drop=2690-datum
  let at=4+size
  const parts=piezas.map(({nombre,alcance,n,i,lo,paso,suelta})=>{
    const spots=new Uint16Array(buffer.slice(at,at+6*n)),bytes=new Uint8Array(buffer,at+6*n,5*n),turns=new Int8Array(buffer,at+6*n,3*n)
    const position=new Float32Array(3*n),normal=new Int8Array(4*n),color=new Float32Array(3*n),glow=new Uint8Array(n)
    for(let v=0;v<n;v++){
      for(let c=0;c<3;c++){
        position[3*v+c]=lo[c]+spots[c*n+v]*paso[c]+(c===1&&!suelta?drop:0)
        normal[4*v+c]=turns[c*n+v]
        color[3*v+c]=shades[bytes[3*n+v]][c]
      }
      glow[v]=bytes[4*n+v]
    }
    const index=new Uint16Array(buffer.slice(at+11*n,at+11*n+2*i))
    at+=11*n+2*i
    return {name:nombre,reach:alcance,loose:!!suelta,position,normal,color,glow,index}
  })
  const lower=([x,y,z])=>[x,y+drop,z]
  return {parts,drop,cables:cables.map(({grueso,p})=>({gauge:grueso,points:p.map(lower)})),
    paths:{cabin:carros.cabina.map(p=>p.map(lower)),wagon:carros.vagon.map(p=>p.map(lower))}}
}

function material(w){
  const m=new T.MeshLambertMaterial({name:'Monserrate and Guadalupe',vertexColors:true,side:T.DoubleSide})
  m.onBeforeCompile=shader=>{
    receiveLamps(shader,w)
    shader.uniforms.floods={value:w.climate.street??0}
    shader.vertexShader='attribute float glow;varying float vGlow;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\n vGlow=glow;')
    // Floodlights from below after dark. Like the windows of the city, the lit
    // walls carry further through the haze than the hill around them, and they
    // gain what a church a few pixels wide would lose.
    shader.fragmentShader='uniform float floods;varying float vGlow;\n'+shader.fragmentShader
      .replace('#include <fog_fragment>',`#include <fog_fragment>
        #ifdef USE_FOG
          float lit=vGlow*vGlow*floods*exp(-pow(fogDensity*vFogDepth*.45,2.));
          gl_FragColor.rgb+=diffuseColor.rgb*vec3(1.,.76,.44)*lit*(.62+1.5*smoothstep(600.,2600.,vFogDepth));
        #endif`)
  }
  m.customProgramCacheKey=()=>'bogota-hills'
  return m
}
function geometry({position,normal,color,glow,index}){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.BufferAttribute(position,3))
  g.setAttribute('normal',new T.BufferAttribute(normal,4,true))
  g.setAttribute('color',new T.BufferAttribute(color,3))
  g.setAttribute('glow',new T.BufferAttribute(glow,1,true))
  g.setIndex(new T.BufferAttribute(index,1))
  g.computeBoundingSphere()
  return g
}

// A trip takes two and a half minutes, then the doors stay open for a while.
const trip=150,stop=16
/** How far up the line the first car is, from 0 to 1. The other one mirrors it. */
export function climb(clock){
  const lap=2*(trip+stop),t=(clock%lap+lap)%lap,up=t<trip+stop
  const s=Math.min(1,(up?t:t-trip-stop)/trip),ease=.06
  const run=s<ease?s*s/(2*ease):s>1-ease?1-ease-(1-s)**2/(2*ease):s-ease/2
  const f=run/(1-ease)
  return up?f:1-f
}

export function drawHills(w){
  const {hills}=w.survey
  if(!hills)return
  const m=material(w),loose={}
  for(const part of hills.parts){
    if(part.loose){loose[part.name]=geometry(part);continue}
    const o=new T.Mesh(geometry(part),m)
    o.name='Hills • '+part.name
    o.castShadow=o.receiveShadow=part.reach<5000
    if(part.reach>1000)o.layers.enable(reflectionLayer)
    w.put(o,part.reach,true)
  }
  for(const {gauge,points} of hills.cables)w.cables.run(points.map(p=>new T.Vector3(...p)),gauge)
  const cars=[['cabina','cabin',0],['vagon','wagon',70]].flatMap(([shape,line,delay])=>hills.paths[line].map((path,i)=>{
    const o=new T.Mesh(loose[shape],m)
    o.name='Hills • '+shape+' '+(i+1)
    o.rotation.order='YZX'
    o.layers.enable(reflectionLayer)
    w.group.add(o)
    return clock=>{
      const f=climb(clock+delay),at=(i?1-f:f)*(path.length-1),k=Math.min(path.length-2,Math.floor(at)),t=at-k,a=path[k],b=path[k+1]
      o.position.set(...a.map((v,c)=>v+(b[c]-v)*t))
      o.rotation.y=Math.atan2(a[2]-b[2],b[0]-a[0])
      // The wagon leans with the rails. The cabin hangs level.
      if(line==='wagon')o.rotation.z=Math.atan2(b[1]-a[1],Math.hypot(b[0]-a[0],b[2]-a[2]))
    }
  }))
  let time=0
  w.move=(dt,clock)=>{
    time=clock??time+dt
    for(const place of cars)place(time+45)
  }
  w.move(0)
}

// Summits kept open, as they are seen from the city: centre, radius and the
// height above 2690 m that no crown may pass.
const summits=[[-670,-2370,95,485],[-664,-2476,32,456],[-724,-2600,34,430],[-803,-3897,90,580]]
/** True where a tree reaching up to `top` would stand on the rails, in the way of the cabins or before the church. */
export function inTheWay({paths,drop},x,z,top){
  for(const [a,b,r,y] of summits)if((x-a)**2+(z-b)**2<r*r&&top>y+drop)return true
  const beside=([p,q],end)=>{
    // Both cars of a line run along the same straight axis.
    const mid=k=>[0,1,2].map(c=>(p[k][c]+q[k][c])/2),a=mid(0),b=mid(p.length-1)
    const dx=b[0]-a[0],dz=b[2]-a[2],l=dx*dx+dz*dz,t=((x-a[0])*dx+(z-a[2])*dz)/l
    return t<-.03||t>end?null:{away:Math.abs((x-a[0])*dz-(z-a[2])*dx)/Math.sqrt(l),y:p[Math.round(Math.max(0,Math.min(1,t))*(p.length-1))][1]}
  }
  const rails=beside(paths.wagon,.66),air=beside(paths.cabin,1.01)
  return !!(rails&&rails.away<7.5||air&&air.away<9&&top>air.y-2)
}
