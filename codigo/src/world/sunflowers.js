import * as T from 'three'
import {color,geometry,noise,point,random,TAU} from './core.js'
import {plantBatch} from './plantVisibility.js'
import {receiveLamps} from './lamps.js'
import {shadeCanopy} from './canopy.js'

// The heads face consistently across each field. Seed-bearing disks tilt
// under their own weight, while the stalks and broad leaves bend together.
function sunflower(mirror=false){
  const pos=[],col=[],uv=[],idx=[]
  function vertex(x,y,z,tint,u=-2,v=0){
    const c=color(tint)
    pos.push(x,y,z)
    col.push(c.r,c.g,c.b)
    uv.push(u,v)
  }
  if(mirror){
    // At mirror resolution two crossed leaf fans read as one stalk.
    // Retain every head, with the original tilt, scale and colour.
    for(let d=0;d<2;d++){
      const k=pos.length/3
      for(const s of [-1,1]){
        vertex(.129*s*d,.02,.129*s*(1-d),0x424915)
        vertex(.19*s*d,.773,.19*s*(1-d),0x788332)
      }
      idx.push(k,k+1,k+3,k+3,k+2,k)
    }
  }else{
    for(let i=0;i<3;i++){
      const a=TAU*i/3,k=pos.length/3
      vertex(.014*Math.cos(a),-.05,.014*Math.sin(a),0x55482a)
      vertex(.008*Math.cos(a),.84,.008*Math.sin(a),0x8c8835)
      const n=(k+2)%6
      idx.push(k,k+1,n,n,k+1,n+1)
    }
    for(let i=0;i<8;i++){
      const h=.163+i*.089,a=2.38*i,dx=Math.sin(a),dz=Math.cos(a)
      const length=.32-.097*Math.abs(i-3.63)*.35,k=pos.length/3
      const leaf=i<3?0x626128:i<6?0x54652a:0x788332
      // Fold each leaf at its midrib. Green veins and the serrated outline
      // are laid out in leaf coordinates, so the sun can pick out either half.
      vertex(.033*dx-.119*dz,h+.021,.033*dz+.119*dx,0x424915,-5,-1)
      vertex(.033*dx+.119*dz,h+.021,.033*dz-.119*dx,0x51531c,-3,-1)
      vertex(.56*length*dx-.136*dz,h+.031,.56*length*dz+.136*dx,leaf,-5,0)
      vertex(.56*length*dx+.136*dz,h+.035,.56*length*dz-.136*dx,leaf,-3,0)
      vertex(length*dx,h-.077,length*dz,0x8c872e,-4,1)
      vertex(.49*length*dx,h+.094,.49*length*dz,0x7d792d,-4,0)
      vertex(0,h,0,0x4d5423,-4,-1)
      idx.push(k+6,k,k+5,k+5,k,k+2,k+5,k+2,k+4,k+6,k+5,k+1,k+1,k+5,k+3,k+3,k+5,k+4)
    }
    // Bent neck and the green involucre behind the ray florets.
    for(const [x,y,z] of [[-.012,.811,0],[.012,.811,0],[-.016,.874,.04],[.016,.874,.04],[-.023,.88,.107],[.023,.88,.107]])vertex(x,y,z,0x81742c)
    const k=pos.length/3-6
    idx.push(k,k+1,k+2,k+2,k+1,k+3,k+2,k+3,k+4,k+4,k+3,k+5)
  }
  const head=pos.length/3
  for(const v of [-1,1])for(const u of [-1,1]){
    vertex(.178*u,.87+.097*v,.11+.057*v,0xffcb14,u,v)
  }
  idx.push(head,head+1,head+2,head+2,head+1,head+3)
  return geometry(pos,idx,col,uv)
}
function flowering(w){
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  mat.onBeforeCompile=shader=>{
    receiveLamps(shader,w)
    shadeCanopy(shader,w,.57)
    shader.uniforms.cropClock=w.lampUniforms.rainClock
    shader.vertexShader='uniform float cropClock; varying vec2 blossom; varying float late;\n'+shader.vertexShader
      .replace('#include <begin_vertex>',`
        #include <begin_vertex>
        vec2 st=instanceMatrix[3].xz;
        late=fract(dot(st,vec2(.4213,.2137)));
        blossom=uv;
        float gust=sin(dot(st,vec2(.79,.24))+cropClock*2.7)+.62*sin(cropClock*3.1+st.y*.26);
        float bend=position.y*position.y;
        transformed.x+=bend*(.047*gust+.16*(late-.5));
        transformed.z+=bend*(.027*gust+.037*late);
      `)
    shader.fragmentShader='varying vec2 blossom; varying float late;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`
        #include <color_fragment>
        if(blossom.x< -2.5){
          float side=abs(blossom.x+4.);
          float height=blossom.y;
          float width=1.-pow(abs(height+.15)*.861,1.4);
          float seam=sin(40.*height-17.*side);
          if(side>width*(.96+.037*seam))discard;
          diffuseColor.rgb*=(.88+.12*late+.066*seam+.2*exp(-38.*side));
        }
        if(blossom.x> -1.5){
          float radius=length(blossom);
          float angle=atan(blossom.y,blossom.x);
          float petals=sin(angle*22.+late*4.);
          float edge=.875+.083*petals+.043*sin(angle*11.);
          if(radius>edge)discard;
          vec3 seed=mix(vec3(.073,.035,.008),vec3(.183,.092,.012),smoothstep(.21,.56,radius));
          vec3 rays=mix(vec3(.92,.304,.007),vec3(.997,.68,.052),.43+.23*petals+.34*late);
          vec3 face=mix(seed,rays,smoothstep(.454,.551,radius));
          if(!gl_FrontFacing)face=mix(vec3(.116,.127,.019),rays*.76,smoothstep(.64,.77,radius));
          diffuseColor.rgb=face*(.82+.31*late);
        }
      `)
      .replace('#include <opaque_fragment>',`
        outgoingLight+=diffuseColor.rgb*(blossom.x> -1.5?.22:.083);
        #include <opaque_fragment>
      `)
  }
  return mat
}

const strips=[[881,1085,-1,36],[1124,1326,1,29],[1459,1644,-1,49],[2368,2477,1,27]]
// The yellow discs read from a long way off. Let each one dwindle
// around its own centre without pulling the entire row down the bank.
const taper=`
  float radius=sqrt(stemCover);
  if(blossom.x> -1.5){
    transformed.y=.87+(transformed.y-.87)*radius;
  }
  transformed.xz*=radius;
  transformed.y*=.87+.13*stemCover;
`
export function sunflowerPlot(s,d){
  return strips.some(([a,b,side,width])=>s>a&&s<b&&d*side>5.63&&d*side<width+2)
}
export function growSunflowers(w){
  const r=random(555419),flowers=plantBatch(w,sunflower(),flowering(w),165,32,{cast:true,taper})
  const registry=w.sunflowers={count:0,clearance:Infinity}
  for(const [a,b,side,width] of strips){
    for(let i=0;i<width/.7;i++){
      const d=(6.15+i*.7)*side
      for(let s=a+r()*.4;s<b;){
        const p=w.track.sample(s)
        s+=.46/Math.max(.35,1-d*p.curvature)
        if(r()<.14)continue
        const {x,z}=point(p,d+.1*(r()-.5),0,.13*(r()-.5))
        const dry=noise(.138*x,.132*z)
        if(dry<.22||i*.7>width-6+2.6*dry)continue
        const q=w.nearest(x,z)
        if(q.d<5.96||q.lateral*side<0||Math.abs(q.s-p.s)>15)continue
        const h=w.ground(x,z)
        const height=1.135+.62*dry+.46*r(),scale=.78+.42*r()
        const tint=color(0xfff3ce,.64+.48*r())
        if(flowers.add(x,h-.043,z,0,-.671+(r()-.5)*1.23,0,scale,height,scale,tint)){
          registry.count++
          registry.clearance=Math.min(q.d,registry.clearance)
        }
      }
    }
  }
  flowers.finish(sunflower(true))
}
