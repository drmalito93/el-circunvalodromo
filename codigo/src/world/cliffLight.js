import * as T from 'three'
import {sunVector} from '../climate.js'

// Light-space depth for the limestone above the moving shadow camera.
// Keep the exact projected profile of the outcrops, including overhangs.
// One metre per texel is enough for the distant penumbra, and fits the
// whole gorge in less memory than a second full-resolution shadow camera.
export function cliffLight(w){
  const [x,y,z]=sunVector(w.track)
  const dx=-x/y,dz=-z/y
  const meshes=w.group.children.filter(o=>o.userData.rockShadow)
  if(!meshes.length)return
  let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity
  let min=Infinity,max=-Infinity
  const projections=[]
  for(const {geometry:g} of meshes){
    const p=g.attributes.position.array
    const light=new Float32Array(p.length)
    for(let i=0;i<p.length;i+=3){
      const h=p[i+1],u=p[i]+h*dx,v=p[i+2]+h*dz
      light[i]=u;light[i+1]=v;light[i+2]=h
      left=Math.min(left,u);top=Math.min(top,v)
      right=Math.max(right,u);bottom=Math.max(bottom,v)
      min=Math.min(min,h);max=Math.max(max,h)
    }
    projections.push({light,index:g.index.array})
  }
  left=Math.floor(left)-3;top=Math.floor(top)-3
  const scale=Math.min(1.33,4096/Math.max(right-left+4,bottom-top+4))
  const width=Math.ceil((right-left+3)*scale),height=Math.ceil((bottom-top+3)*scale)
  min=Math.floor(min)-4
  const level=255/(max-min)
  const data=new Uint8Array(width*height)
  for(const {light:p,index} of projections){
    for(let i=0;i<p.length;i+=3){
      p[i]=(p[i]-left)*scale-.5
      p[i+1]=(p[i+1]-top)*scale-.5
      p[i+2]=(p[i+2]-min)*level
    }
    for(let i=0;i<index.length;i+=3){
      const a=3*index[i],b=3*index[i+1],c=3*index[i+2]
      const x=p[a],z=p[a+1],h=p[a+2]
      const x0=Math.ceil(Math.min(x,p[b],p[c])),x1=Math.floor(Math.max(x,p[b],p[c]))
      const z0=Math.ceil(Math.min(z,p[b+1],p[c+1])),z1=Math.floor(Math.max(z,p[b+1],p[c+1]))
      if(x0>x1||z0>z1)continue
      const ax=p[b]-x,az=p[b+1]-z,bx=p[c]-x,bz=p[c+1]-z
      const det=ax*bz-az*bx
      if(Math.abs(det)<1e-7)continue
      const ux=bz/det,uz=-bx/det,vx=-az/det,vz=ax/det
      const dh=p[b+2]-h,dr=p[c+2]-h
      for(let j=z0;j<=z1;j++){
        let u=(x0-x)*ux+(j-z)*uz,v=(x0-x)*vx+(j-z)*vz
        for(let l=x0,k=j*width+l;l<=x1;l++,u+=ux,v+=vx,k++){
          if(u<0||v<0||u+v>1)continue
          const encoded=Math.round(h+u*dh+v*dr)
          if(encoded>data[k])data[k]=encoded
        }
      }
    }
  }
  const map=new T.DataTexture(data,width,height,T.RedFormat)
  map.name='Hășmaș • solar elevation'
  map.magFilter=map.minFilter=T.LinearFilter
  map.needsUpdate=true
  function shade(x,y,z){
    const u=Math.floor((x+y*dx-left)*scale),v=Math.floor((z+y*dz-top)*scale)
    return u>=0&&u<width&&v>=0&&v<height&&data[v*width+u]>(y+2-min)*level
  }
  w.scarp={map,shade,uniforms:{
    scarpDepth:{value:map},scarpFrame:{value:new T.Vector4(left,top,scale/width,scale/height)},
    scarpRay:{value:new T.Vector4(dx,dz,min,255/level)}
  }}
  return w.scarp
}

export function shadeCliffs(shader,w){
  if(!w.scarp)return
  Object.assign(shader.uniforms,w.scarp.uniforms)
  shader.fragmentShader=`
    uniform sampler2D scarpDepth;
    uniform vec4 scarpFrame,scarpRay;
  `+shader.fragmentShader
    .replace('reflectedLight.indirectDiffuse*=1.-loss.r',`
      vec2 scarpUV=(inWood.xz+scarpRay.xy*inWood.y-scarpFrame.xy)*scarpFrame.zw;
      float blocker=scarpRay.z+texture2D(scarpDepth,scarpUV).r*scarpRay.w;
      float rockShade=smoothstep(.88,3.8,blocker-inWood.y);
      loss.g=max(loss.g,.97*rockShade);
      reflectedLight.indirectDiffuse*=1.-loss.r`)
}
