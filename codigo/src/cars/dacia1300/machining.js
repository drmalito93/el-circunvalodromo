import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {batch,clamp,tau} from './extSurface.js'
import {noise,random} from '../../noise.js'

// Each part carries a linear albedo, roughness and metal fraction. Bake
// them into vertex attributes so the whole machine can share a draw.
export const alloy=(colour,roughness=.45,metalness=.6)=>({
  colour:new T.Color(colour),roughness,metalness
})
export const rubber=alloy(0x171719,.77,.007),iron=alloy(0x474542,.56,.52)
export const bright=alloy(0xd0cdc4,.285,.86),galvanised=alloy(0x989893,.4,.72)
export const casting=alloy(0x8e8f89,.55,.69),graphite=alloy(0x25282a,.43,.54)
export const baked=alloy(0x786052,.64,.59),brass=alloy(0xb28949,.35,.72)
export const cavity=alloy(0x090a0d,.91,.01),red=alloy(0x9c2118,.44,.17)
export const enamel=alloy(0x15191b,.247,.25),ceramic=alloy(0xddd4b8,.443,.03)

let wear
function wearMap(){
  if(wear)return wear
  const w=256,p=new Uint8Array(w*w*4),r=random(1019)
  for(let i=0;i<w*w;i++){
    const u=i%w/w,v=Math.floor(i/w)/w
    let grain=r()*.21
    for(let n=4;n<129;n*=2)grain+=noise(u*n,v*n,n-1)*.134
    p[i*4]=clamp(grain)*255;p[i*4+1]=r()*255
    p[i*4+2]=clamp((grain-.56)*5)*255;p[i*4+3]=255
  }
  wear=new T.DataTexture(p,w,w)
  wear.wrapS=wear.wrapT=T.RepeatWrapping
  wear.generateMipmaps=true
  wear.minFilter=T.LinearMipmapLinearFilter;wear.magFilter=T.LinearFilter
  wear.needsUpdate=true
  return wear
}

function machineFinish(){
  const mat=new T.MeshStandardMaterial({name:'Oiled castings and stampings',vertexColors:true,side:T.DoubleSide})
  mat.onBeforeCompile=shader=>{
    shader.uniforms.patina={value:wearMap()}
    const both='varying vec3 millP;varying vec2 metalFinish;\n'
    shader.vertexShader=both+shader.vertexShader.replace('#include <begin_vertex>',`
      millP=position;metalFinish=uv;
      #include <begin_vertex>
    `)
    shader.fragmentShader=both+'uniform sampler2D patina;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`
        #include <color_fragment>
        vec2 face=vec2(millP.x+millP.y*.79,millP.z+millP.y*.537);
        vec3 wear=texture2D(patina,face*vec2(4.2,3.8)).rgb;
        float oxide=texture2D(patina,face*.98).b;
        float soil=oxide*(.41+.36*metalFinish.x);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.62,.44,.34),soil)
          *(.84+.32*wear.r+.217*(wear.g-.5));
      `).replace('#include <roughnessmap_fragment>',`
        float roughnessFactor=clamp(metalFinish.x+.193*soil+.18*(wear.g-.5),.17,.97);
      `).replace('#include <metalnessmap_fragment>',`
        float metalnessFactor=metalFinish.y*(1.-soil*.58);
      `)
  }
  return mat
}

export function foundry(name,foldPitch){
  const b=batch(name,foldPitch)
  function bolt(where,r=.007,axis='y',mat=galvanised,washer=false){
    if(washer)b.cyl(iron,where,r*1.41,r*.45,axis,10)
    b.cyl(mat,where,r,r*1.29,axis,6)
  }
  function ring(mat,where,r,width,axis='y',segments=20){
    const g=new T.TorusGeometry(r,width,5,segments)
    if(axis==='y')g.rotateX(Math.PI/2)
    if(axis==='x')g.rotateY(Math.PI/2)
    b.add(mat,g,where)
  }
  function sleeve(mat,x,z,y,top,r,n=18){
    b.cyl(mat,[x,(top+y)*.5,z],r,Math.abs(top-y),'y',n)
  }
  function pipe(mat,pts,r=.018,steps=22,n=10){
    b.line(mat,pts,r,n,steps)
  }
  function ribs(x,y,z,w,h,d,count,axis,mat){
    for(let i=0;i<count;i++){
      const q=i/(count-1)-.5
      const size=[w,h,d],where=[x,y,z]
      where[axis]+=size[axis]*q
      size[axis]*=.37/(count-1)
      b.box(mat,where,size)
    }
  }
  function helix(mat,mid,r,wire,h,n,detail=13){
    const points=[]
    for(let i=0;i<=Math.ceil(n*detail);i++){
      const p=i/Math.ceil(n*detail),angle=tau*n*p
      const taper=1-.12*Math.max(0,Math.abs(p-.5)*8-3)
      points.push([mid[0]+r*taper*Math.cos(angle),mid[1]+(p-.5)*h,mid[2]+r*taper*Math.sin(angle)])
    }
    b.line(mat,points,wire,6,points.length)
  }
  // Rasterise the ambient horizon once, in local space, while assembling
  // the car. Real shadows handle the key light. Concave castings, pressed
  // ribs and hoses remain legible even when the sun is behind the body.
  function finish(shade=1,horizon=null){
    const parts=b.finish(),list=[]
    for(const obj of parts.children){
      const g=obj.geometry,{position,uv}=g.attributes,m=obj.material
      const {r,g:green,b:blue}=m.colour
      const colors=new Uint16Array(position.count*3)
      for(let i=0;i<position.count;i++){
        const gain=65535*clamp(typeof shade==='number'?shade:
          shade(position.getX(i),position.getY(i),position.getZ(i)))
        colors[3*i]=r*gain
        colors[3*i+1]=green*gain
        colors[3*i+2]=blue*gain
        uv.setXY(i,m.roughness,m.metalness)
      }
      g.setAttribute('color',new T.BufferAttribute(colors,3,true))
      list.push(g)
    }
    const geo=mergeGeometries(list)
    for(const g of list)g.dispose()
    if(horizon)bakeCavities(geo,horizon)
    const result=new T.Mesh(geo,machineFinish())
    result.name=name
    result.castShadow=true;result.receiveShadow=true
    return result
  }
  return {...b,bolt,ring,sleeve,pipe,ribs,helix,finish}
}

// Multi-direction local depth maps, accumulated into vertex colour.
// Only geometry within the part is baked. Moving arms never leave
// phantom shadows on the floor when its wheels move.
function bakeCavities(g,side){
  g.computeBoundingBox()
  const centre=g.boundingBox.getCenter(new T.Vector3())
  const span=g.boundingBox.getSize(new T.Vector3()).length()
  const {position,normal,color}=g.attributes,n=position.count
  const px=new Float32Array(n),py=new Float32Array(n),pz=new Float32Array(n)
  const total=new Float32Array(n),dark=new Float32Array(n)
  const size=256,scale=(size-4)/span
  const depth=new Float32Array(size*size)
  const origin=new T.Vector3(),v=new T.Vector3()
  for(let dir=0;dir<7;dir++){
    const a=dir*Math.PI/3
    const l=new T.Vector3(dir?Math.sin(a):0,dir?side*.585:side,dir?Math.cos(a):0).normalize()
    const u=new T.Vector3(Math.cos(a),0,-Math.sin(a)),w=new T.Vector3().crossVectors(l,u)
    depth.fill(-Infinity)
    for(let i=0;i<n;i++){
      origin.fromBufferAttribute(position,i).sub(centre)
      px[i]=origin.dot(u)*scale+size*.5
      py[i]=origin.dot(w)*scale+size*.5
      pz[i]=origin.dot(l)
    }
    for(let i=0;i<n;i+=3){
      const x=px[i],y=py[i],z=pz[i],ax=px[i+1]-x,ay=py[i+1]-y,bx=px[i+2]-x,by=py[i+2]-y
      const det=ax*by-bx*ay
      if(Math.abs(det)<.01)continue
      const minU=Math.ceil(x+Math.min(0,ax,bx)),maxU=x+Math.max(0,ax,bx)
      const minV=Math.ceil(y+Math.min(0,ay,by)),maxV=y+Math.max(0,ay,by)
      for(let t=minV;t<=maxV;t++)for(let s=minU;s<=maxU;s++){
        const f=((s-x)*by-(t-y)*bx)/det
        if(f<0||f>1)continue
        const h=((t-y)*ax-(s-x)*ay)/det
        if(h<0||h+f>1)continue
        const p=t*size+s
        depth[p]=Math.max(depth[p],z+f*(pz[i+1]-z)+h*(pz[i+2]-z))
      }
    }
    for(let i=0;i<n;i++){
      const g=Math.abs(v.fromBufferAttribute(normal,i).dot(l))+.1
      total[i]+=g
      const d=depth[Math.round(px[i])+Math.round(py[i])*size]-pz[i]
      if(d>Math.max(.003,.71/scale/g))dark[i]+=g*(1-.5*clamp(d/.28))
    }
  }
  for(let i=0;i<n;i++){
    const gain=1-.83*dark[i]/total[i]
    color.setXYZ(i,color.getX(i)*gain,color.getY(i)*gain,color.getZ(i)*gain)
  }
}
