import * as T from 'three'
import {geometry,noise,TAU} from './core.js'
import {rallyPrint,swatches} from './rallyPrint.js'
import {receiveLamps} from './lamps.js'
import {reflectionLayer} from './probe.js'

export function paintedCloth(w){
  const weave=w.texture('/ground/canvas.webp',true)
  const mat=new T.MeshStandardMaterial({map:rallyPrint(w.track),roughness:.89,side:T.DoubleSide,vertexColors:true})
  mat.onBeforeCompile=shader=>{
    receiveLamps(shader,w,1.22)
    shader.uniforms.weave={value:weave}
    shader.vertexShader='attribute vec2 reverseInk;varying vec2 verso;\n'+shader.vertexShader
      .replace('#include <uv_vertex>',`#include <uv_vertex>
         verso=reverseInk;`)
    shader.fragmentShader='uniform sampler2D weave;varying vec2 verso;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 st=gl_FrontFacing?vMapUv:verso;
        vec3 printColour=texture2D(map,st).rgb;
        float fibre=texture2D(weave,st*vec2(19.,9.5)).r;
        diffuseColor.rgb*=printColour*(.72+.57*fibre);
      `)
      .replace('#include <opaque_fragment>',`
        outgoingLight+=diffuseColor.rgb*.109;
        #include <opaque_fragment>
      `)
  }
  return mat
}

// A group of woven surfaces formed from horizontal strips. Evaluate
// positions on the CPU near a control so the depth and reflection passes
// see the same folds as the main camera, even in a stopped replay.
export class Textiles {
  constructor(w,mat,seed){
    this.w=w;this.material=mat
    this.pos=[];this.uv=[];this.idx=[];this.col=[];this.back=[]
    this.panels=[];this.seed=seed
  }
  put(name,a,b,height,{cols=18,rows=4,sag=0,luff=0,fly=false,motion=0,plain=false}={}){
    const base=this.pos.length/3,dx=b.x-a.x,dz=b.z-a.z
    const width=Math.hypot(dx,dz),nx=-dz/width,nz=dx/width
    const [x,y,w,h]=swatches[name],phase=this.seed+(a.x+a.z*.7)*.612
    const stains=name==='flag'?.09:.18
    const mobile=motion>0
    const folds=[]
    for(let i=0;i<=cols;i++){
      const u=i/cols,vx=(x+5+u*(w-10))/2048,rx=(x+w-5-u*(w-10))/2048
      const span=4*u*(1-u),fall=fly?u*u:span
      for(let j=0;j<=rows;j++){
        const v=j/rows,vy=1-(y+h-4-v*(h-8))/1024
        const belly=4*v*(1-v)
        const alpha=3.1*u+phase
        const ridge=.46*Math.sin(u*54+v*1.23+phase)+.39*Math.sin(119*u-v*2.83)+.23*Math.sin(199*u-v*1.78)
        const ripple=luff*(.15+.85*belly)*ridge*span
        const wrinkle=(.5+.5*belly)*Math.sin(phase+u*7)*span*.34*luff
        const px=a.x+u*dx+(ripple+wrinkle)*nx
        const py=a.y+(b.y-a.y)*u+v*height-fall*sag+.007*ridge*span
        const pz=a.z+u*dz+(ripple+wrinkle)*nz
        const mud=1-stains*(.36+.69*noise(u*14,v*2+phase))*(1.17-.6*v)
        const glow=plain?1:1-.23*(1-Math.abs(ridge))*span
        const q=mud*glow
        this.pos.push(px,py,pz)
        this.col.push(q,q*.977,q*.94)
        this.uv.push(vx,vy);this.back.push(name==='flag'||name==='ribbon'?vx:rx,vy)
        if(mobile)folds.push({px,py,pz,alpha,u,v,belly,ripple,span,fall})
        if(i>0&&j>0){
          const n=base+i*(rows+1)+j
          this.idx.push(n-rows-2,n-1,n-rows-1,n-1,n,n-rows-1)
        }
      }
    }
    if(mobile)this.panels.push({base,folds,nx,nz,dx,dz,fly,phase,motion})
  }
  bake(){
    const geo=this.geometry=geometry(this.pos,this.idx,this.col,this.uv)
    geo.setAttribute('reverseInk',new T.Float32BufferAttribute(this.back,2))
    geo.attributes.normal.setUsage(T.DynamicDrawUsage)
    geo.attributes.position.setUsage(T.DynamicDrawUsage)
    geo.boundingSphere.radius+=1
    const mesh=new T.Mesh(geo,this.material)
    mesh.name='Course flags and timing banners'
    mesh.castShadow=mesh.receiveShadow=mesh.userData.obstacle=true
    mesh.layers.enable(reflectionLayer)
    this.w.put(mesh,324,true)
    this.update(0)
    this.pos=this.idx=this.uv=this.back=this.col=null
    return mesh
  }
  update(time){
    if(this.last===time)return
    this.last=time
    const p=this.geometry.attributes.position
    const wind=this.w.climate.wind
    const t=time*(1.7+.61*wind),gust=Math.sin(.73*time+this.seed)*.24+.17*Math.sin(1.71*time)
    for(const {base,folds,nx,nz,dx,dz,fly,phase,motion} of this.panels){
      let j=base
      for(const {px,py,pz,alpha,u,v,belly,span,fall} of folds){
        const slow=Math.sin(alpha+u*2.4-t)
        const fast=Math.sin(11.13*u-t*2+phase+v*.78)
        const ripple=Math.sin(21*u+phase-3.54*t+v*1.91)
        const bend=fly?u:span
        const shape=fly?.96:.44+.36*belly+.2*(1-v)
        const amp=motion*bend*shape
        const shift=amp*((.56+gust)*slow+.32*fast+.106*ripple+(fly?.5:.23))
        const lift=amp*(.41*slow+.21*fast+.087*ripple)
        const tuck=fly?(1.07-.43*gust+.37*fast)*.084*fall:0
        p.setXYZ(j++,px+nx*shift-dx*tuck,py+lift,pz+nz*shift-dz*tuck)
      }
    }
    p.needsUpdate=true
    this.geometry.computeVertexNormals()
  }
}
