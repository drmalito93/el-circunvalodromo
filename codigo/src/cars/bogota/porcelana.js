import * as T from 'three'
import {group,mesh,block,canvasMap} from '../dacia1300/cabParts.js'

// What only "La Porcelana" wears: the running horse in the grille and the blue
// light under the body.
const RUN=[[-.80,.14],[-.75,.24],[-.68,.31],[-.62,.41],[-.57,.34],[-.42,.29],[-.24,.20],[-.02,.15],[.18,.18],[.34,.19],[.45,.14],[.60,.21],[.80,.18],[.94,.05],[.78,.10],[.60,.08],[.49,.02],
  [.50,-.10],[.66,-.19],[.86,-.23],[.93,-.31],[.82,-.31],[.62,-.28],[.42,-.17],[.34,-.16],[.41,-.30],[.30,-.42],[.21,-.42],[.30,-.30],[.20,-.13],[.04,-.09],[-.15,-.11],[-.23,-.14],[-.34,-.29],[-.27,-.43],[-.36,-.43],[-.44,-.29],[-.35,-.11],
  [-.46,-.10],[-.66,-.15],[-.77,-.31],[-.84,-.27],[-.75,-.09],[-.52,.00],[-.48,.08],[-.54,.18],[-.65,.13],[-.74,.07]]
/** The horse, 14 cm long, at a point of the grille. It runs to the left. */
export function pony(parent,[x,y,z]){
  const k=.083,shape=new T.Shape(RUN.map(([a,b])=>new T.Vector2(a*k,b*k)))
  const g=new T.ExtrudeGeometry(shape,{depth:.006,bevelEnabled:true,bevelSize:.0012,bevelThickness:.002,bevelSegments:2})
  const o=mesh(parent,g,new T.MeshStandardMaterial({name:'Car cromo',color:0xdfe2e5,roughness:.16,metalness:.9}),x,y,z,0,Math.PI)
  o.name='caballo'
}
/** Blue tubes under the skirts and the pool of light they throw on the road. */
export function neon(shell){
  const o=group(shell)
  o.name='neon'
  const tube=new T.MeshBasicMaterial({name:'Neon tube',color:0x39a6ff,toneMapped:false})
  for(const s of [-1,1])for(const [from,to] of [[-1.24,1.24],[2.36,3.55]])block(o,tube,.022,.022,to-from,s*.93,.425,(from+to)/2,.006)
  block(o,tube,1.5,.022,.022,0,.40,-2.60,.006);block(o,tube,1.5,.022,.022,0,.47,3.95,.006)
  // The wheel wells catch it too.
  const wells=new Set()
  shell.traverse(p=>{if(p.material?.name==='Car negro'&&p.material.color.getHex()===0x78aacd)wells.add(p.material)})
  for(const m of wells)m.emissive.set(0x0a78ff)
  const wide=4.6,long=9.4,map=typeof document==='undefined'?null:canvasMap(256,512,(c,w,h)=>{
    // Bright along the skirts, softer in the middle, gone a metre outside.
    const img=c.createImageData(w,h)
    for(let i=0;i<h;i++)for(let j=0;j<w;j++){
      const x=Math.abs((j+.5)/w-.5)*wide,z=Math.abs((i+.5)/h-.5)*long,dx=x-.92,dz=z-3.3
      const out=dx>0&&dz>0?Math.hypot(dx,dz):Math.max(dx,dz)
      const v=out>0?Math.max(0,1-out/1.32)**2.4:.50+.50*Math.exp(out/.28),n=(i*w+j)*4
      img.data[n]=18*v;img.data[n+1]=120*v;img.data[n+2]=255*v;img.data[n+3]=255
    }
    c.putImageData(img,0,0)
  })
  const light=new T.MeshBasicMaterial({name:'Neon glow',color:map?0xffffff:0,map,blending:T.AdditiveBlending,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4})
  // It leans with the body, so a corner of it dips under the road when the bus
  // squats. Its depth is taken a little nearer, which keeps it on top.
  light.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
      vec4 nearer=projectionMatrix*vec4(mvPosition.xyz*.955,1.);
      if(nearer.w>.1)gl_Position.z=nearer.z/nearer.w*gl_Position.w;`)
  }
  const pool=new T.Mesh(new T.PlaneGeometry(wide,long),light)
  pool.name='neon pool'
  pool.rotation.x=-Math.PI/2
  pool.position.set(0,.03,.72)
  pool.renderOrder=1
  let laid=false
  return lit=>{
    // Laid at the first update, once the size of the car has been taken.
    if(!laid){laid=true;o.add(pool)}
    light.opacity=.34+.58*lit
    for(const m of wells)m.emissiveIntensity=.35+.55*lit
  }
}
