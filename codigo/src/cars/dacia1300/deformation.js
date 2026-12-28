import * as T from 'three'
import {markPanes,windowStress} from './tempered.js'

// All exterior batches, including the moving bonnet skin, share the same
// rest coordinates. Deform there, before suspension and hinge animation.
// A smooth local displacement keeps adjoining panel gaps and chrome attached.
// Transport the normal with the inverse transpose of the rank-one Jacobian
// I + direction * gradient^T. Flat triangle normals would facet the paint.
const empty=Object.freeze([])
const clamp=x=>Math.max(0,Math.min(x,1))
const chunk=96

function remember(mesh){
  const g=mesh.geometry,{position,normal}=g.attributes
  const p=position.array,n=normal.array
  const blocks=[]
  for(let i=0;i<p.length;i+=3*chunk){
    let x=Infinity,y=Infinity,z=Infinity,r=-Infinity,t=-Infinity,h=-Infinity
    const end=Math.min(i+3*chunk,p.length)
    for(let k=i;k<end;k+=3){
      x=Math.min(x,p[k]);y=Math.min(y,p[k+1]);z=Math.min(z,p[k+2])
      r=Math.max(r,p[k]);t=Math.max(t,p[k+1]);h=Math.max(h,p[k+2])
    }
    blocks.push({x,y,z,r,t,h,i,end})
  }
  return {position,normal,scuff:g.attributes.scuff,p,n,blocks,rest:p.slice(),directions:n.slice(),dirty:false}
}
function restore(part){
  if(!part.dirty)return
  const {p,n,rest,directions,scuff}=part
  p.set(rest);n.set(directions)
  scuff?.array.fill(0)
  changed(part);part.dirty=false
}
function changed(part){
  part.dirty=true
  part.position.needsUpdate=part.normal.needsUpdate=true
  if(part.scuff)part.scuff.needsUpdate=true
}
function press(part,k,compliance=1){
  const {p,n,rest,scuff}=part
  const {x,y,z,nx,ny,nz,depth,width,scar}=k
  // The longitudinal span of a scrape grows with the speed along the wall.
  const drag=clamp(Math.abs(k.along)*.046)*Math.abs(nx)
  const rx=width*(1.025+.32*Math.abs(nx)),ry=width*(.83+.28*Math.abs(ny))
  const rz=width*(1.05+.47*Math.abs(nz))+drag*.478
  const X=1/(rx*rx),Y=1/(ry*ry),Z=1/(rz*rz)
  // A pair of localised kinks runs obliquely off the contact patch.
  // Vary their angle with the impact. Long regular corrugations would
  // otherwise continue right across the boot or through both doors.
  const skew=Math.sin(k.id*3.721+z*2.83+2*x)
  const hand=Math.sign(x||skew)||1
  const sx=hand*(.68-.45*Math.abs(nx)+.21*skew),sy=-.465+.29*skew
  const sz=.954-.79*Math.abs(nz),tx=-.51*hand,ty=.996,tz=.38+.21*skew
  const spanA=1/(.035+.053*width),spanB=1/(.02+.024*width)
  const bendA=depth*(.038+.043*k.stress),bendB=-depth*(.029+.034*k.stress)
  const v0=.122*width*(.72+.53*skew),v1=.136*width*(1+.44*skew)
  let hit=false
  for(const b of part.blocks){
    if(x+rx<b.x||x-rx>b.r||z+rz<b.z||z-rz>b.h||y+ry<b.y||y-ry>b.t)continue
    for(let j=b.i;j<b.end;j+=3){
      const dx=rest[j]-x,dy=rest[j+1]-y,dz=rest[j+2]-z
      const d=dx*dx*X+dy*dy*Y+dz*dz*Z
      if(d>=1)continue
      hit=true
      const a=1-d,f=a*a*a*(1+3*d),df=-24*d*a*a
      const u1=(dx*sx+dy*sy+dz*sz+v0+.41*dy*dz)*spanA
      const u2=(dx*tx+dy*ty+dz*tz-v1-.23*dx*dz)*spanB
      const h1=1/(1+u1*u1),h2=1/(1+u2*u2)
      const bulk=depth+bendA*h1+bendB*h2
      const shift=bulk*f*compliance
      const lift=.255*Math.abs(nz)*clamp((rest[j+1]-.59)*6.8)
      const ax=nx,ay=ny+lift,az=nz
      p[j]+=shift*ax;p[j+1]+=shift*ay;p[j+2]+=shift*az
      const foldA=-2*bendA*f*spanA*h1*h1*u1
      const foldB=-2*bendB*f*spanB*h2*h2*u2
      const gx=compliance*(bulk*df*dx*X+foldA*sx+foldB*(tx-.23*dz))
      const gy=compliance*(bulk*df*dy*Y+foldA*(sy+.41*dz)+foldB*ty)
      const gz=compliance*(bulk*df*dz*Z+foldA*(sz+.41*dy)+foldB*(tz-.23*dx))
      const q=(n[j]*ax+n[j+1]*ay+n[j+2]*az)/Math.max(.34,1+gx*ax+gy*ay+gz*az)
      let u=n[j]-gx*q,v=n[j+1]-gy*q,w=n[j+2]-gz*q
      const length=Math.sqrt(u*u+v*v+w*w)||1
      n[j]=u/length;n[j+1]=v/length;n[j+2]=w/length
      if(scuff){
        const rub=f*scar*(.56+.83*clamp(1-Math.abs(dy)*12.6))
        scuff.array[j/3]=Math.max(scuff.array[j/3],Math.min(1,rub+.61*f*k.stress))
      }
    }
  }
  if(hit)changed(part)
}

// A narrow contact scrape breaks through lacquer, primer, then bare steel.
// Use local coordinates to keep marks glued to the folded panel in replays.
const abrasion=/* glsl */ `
  if(contactMark>.025){
    vec2 plane=vec2(panelPosition.z+panelPosition.x*.83,panelPosition.y+.041*panelPosition.x);
    vec2 wearUV=plane*vec2(.124,2.1);
    float ragged=texture2D(finishPattern,plane*.57).a;
    float grit=texture2D(finishPattern,wearUV+ragged*.024).a;
    float groove=texture2D(finishPattern,wearUV*vec2(.65,.39)).a;
    float strands=plane.y*233.+3.28*ragged+7.13*sin(plane.x*3.1+plane.y*5.2);
    float h=floor(strands),key=fract(sin(147.1*h)*1758.37);
    float stroke=(1.-smoothstep(.0,.16+.27*key,abs(fract(strands)-.5)))*key;
    float chip=contactMark*(.027+ragged*.74+grit*.43+groove*.47+stroke*.71);
    float opening=smoothstep(.86,1.39,chip);
    float silver=smoothstep(.51,.89,grit*.64+groove*.36+stroke*.39);
    vec3 primer=(reflectedLight.indirectDiffuse*.43+vec3(.039,.039,.037))*(.36+.65*grit);
    vec3 rawMetal=primer*2.15+vec3(.058,.060,.064)+reflectedLight.indirectSpecular*3.5;
    outgoingLight=mix(outgoingLight*(1.-.27*contactMark),mix(primer,rawMetal,silver),opening);
  }
`
function abrade(mat){
  const compile=mat.onBeforeCompile,key=mat.customProgramCacheKey()
  mat.customProgramCacheKey=()=>key+'-scratches'
  mat.onBeforeCompile=(shader,renderer)=>{
    compile.call(mat,shader,renderer)
    shader.vertexShader='attribute float scuff; varying float contactMark;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','contactMark=scuff;\n#include <begin_vertex>')
    shader.fragmentShader='varying float contactMark;\n'+shader.fragmentShader
      .replace('#include <opaque_fragment>',abrasion+'\n#include <opaque_fragment>')
  }
}

function brokenGlass(m){
  const output={value:new T.Vector4(1,1,1,1)}
  const front=[m.head,m.spot,m.beam,m.amber,m.clear,m.position,m.fog].filter(Boolean)
  for(const mat of [...front,m.indicator,m.brake,m.tail,m.reverse,m.reflex]){
    const compile=mat.onBeforeCompile,key=mat.customProgramCacheKey()
    const pair=front.includes(mat)?'xy':'zw'
    mat.customProgramCacheKey=()=>key+'-fractured-'+pair
    mat.onBeforeCompile=(shader,renderer)=>{
      compile.call(mat,shader,renderer)
      shader.uniforms.liveLamp=output
      shader.vertexShader='varying vec3 glassPoint;\n'+shader.vertexShader
        .replace('#include <begin_vertex>','glassPoint=position;\n#include <begin_vertex>')
      shader.fragmentShader='varying vec3 glassPoint;uniform vec4 liveLamp;\n'+shader.fragmentShader
        .replace('#include <opaque_fragment>',`
          vec2 pair=liveLamp.${pair};
          if((glassPoint.x<0.?pair.x:pair.y)<.5){
            vec2 st=(glassPoint.xy+glassPoint.zz*.24)*vec2(78.,52.);
            vec2 facet=floor(st+sin(st.yx*2.))*vec2(.87,1.71);
            float splinter=fract(sin(dot(facet,vec2(71.4,57.6)))*741.9);
            float edge=smoothstep(.74,1.,splinter);
            outgoingLight=mix(vec3(.006,.006,.005),.16*diffuseColor.rgb+vec3(.044)+.4*reflectedLight.indirectSpecular,edge);
          }
          #include <opaque_fragment>
        `)
    }
  }
  return (mask=0)=>output.value.set(mask&1?0:1,mask&2?0:1,mask&4?0:1,mask&8?0:1)
}
export function crumple(meshes,m){
  const lamps=brokenGlass(m),windows=windowStress(m.windows)
  for(const o of meshes)if(o.material===m.windows)markPanes(o,m.estate,m.family==='eleven'?.127:m.family==='sport'?.369:.228)
  const metal=new Set([m.deck,m.ends,...(m.estate?[m.hatch]:[]),m.ivory,m.arch,...m.side,m.bumper,m.chrome])
  for(const mat of metal)abrade(mat)
  for(const o of meshes)if(metal.has(o.material))
    o.geometry.setAttribute('scuff',new T.BufferAttribute(new Float32Array(o.geometry.attributes.position.count),1))
  let mask=0
  const crease=pressParts(meshes)
  return c=>{
    if((c?.lamps||0)!==mask){mask=c?.lamps||0;lamps(mask)}
    crease(c)
    windows(c)
  }
}

export function pressParts(meshes,compliance=1){
  let parts,history=empty
  return c=>{
    const impacts=c?.strikes||empty
    if(impacts===history||!impacts.length&&!history.length)return
    if(!parts)parts=meshes.map(remember)
    // New contacts can be applied in-place. A rewind, a restart or an
    // enlarged existing dent rebuilds from the original manufacturing shape.
    const append=history.length<=impacts.length&&history.every((p,i)=>p===impacts[i])
    if(!append)for(const part of parts)restore(part)
    for(let j=append?history.length:0;j<impacts.length;j++)
      for(const part of parts)press(part,impacts[j],compliance)
    history=impacts
  }
}

// The close camera has a perspective-corrected version of the bonnet.
// Pull its projection back to physical body metres before applying the
// identical crease field, then reapply the cabin projection.
export function bonnetDamage(group){
  let history=empty,parts
  return c=>{
    const impacts=c?.strikes||empty
    if(impacts===history||!impacts.length&&!history.length)return
    if(!parts){
      const surfaces=group.children.filter(o=>{
        if(!o.geometry)return false
        o.geometry.computeBoundingBox()
        return o.geometry.boundingBox.min.z< -1.32
      })
      parts=surfaces.map(o=>{
        const attr=o.geometry.attributes.position
        const original=attr.array.slice()
        for(let i=0;i<attr.count;i++){
          const t=Math.max(0,(-attr.getZ(i)-1.02)/1.61)
          attr.setXYZ(i,attr.getX(i)-.34,.901-.131*t,-.833-1.153*t)
        }
        const data=remember(o)
        attr.array.set(original)
        return {original,data}
      })
    }
    for(const {original,data} of parts){
      data.p.set(data.rest)
      data.n.set(data.directions)
      for(const k of impacts)if(k.z<-.12)press(data,k)
      for(let i=0;i<data.p.length;i+=3){
        data.p[i]=original[i]+(data.p[i]-data.rest[i])
        data.p[i+1]=original[i+1]+(data.p[i+1]-data.rest[i+1])
        data.p[i+2]=original[i+2]+1.39*(data.p[i+2]-data.rest[i+2])
      }
      changed(data)
    }
    history=impacts
  }
}
