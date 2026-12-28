import * as T from 'three'
import {random,noise,geometry} from './core.js'

// A little wood smoke in occupied houses. Each puff is born inside the
// flue, lifts in the hot column and is gradually carried away by the breeze.
export function makeSmoke(w){
  const pos=[],uv=[],seed=[],idx=[],r=random(1276)
  for(const p of w.hamlet.sites){
    if(!p.chimney||p.seed<.61)continue
    for(let i=0;i<32;i++){
      const n=pos.length/3,phase=(i+.5*r())/32,u=r(),thick=.73+.54*r()
      for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
        pos.push(...p.chimney)
        uv.push(x,y)
        seed.push(phase,u,thick)
      }
      idx.push(n,n+1,n+2,n,n+2,n+3)
    }
  }
  if(!pos.length)return
  const g=geometry(pos,idx,null,uv)
  g.setAttribute('parcel',new T.Float32BufferAttribute(seed,3))
  g.boundingSphere.radius+=28
  const n=128,grain=new Uint8Array(n*n)
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    grain[i+j*n]=Math.round(255*(.56*noise(i/16,j/16,7)+.33*noise(i/8,j/8,15)+.11*noise(i/4,j/4,31)))
  }
  const map=new T.DataTexture(grain,n,n,T.RedFormat)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.magFilter=T.LinearFilter
  map.minFilter=T.LinearMipmapLinearFilter
  map.generateMipmaps=true
  map.needsUpdate=true
  const mat=new T.ShaderMaterial({
    uniforms:{billows:{value:map},wind:{value:w.climate.wind},clock:w.lampUniforms.rainClock},
    depthWrite:false,transparent:true,
    vertexShader:`
      attribute vec3 parcel;
      varying vec4 flow;
      varying vec2 point;
      uniform float wind,clock;
      void main(){
        float t=fract(parcel.x+clock*.098);
        float heat=1.-exp2(-4.3*t);
        float drift=wind*10.2*t*(1.-exp2(-3.6*t));
        vec3 p=position+vec3(drift,heat*4.38+2.9*t,.176*drift);
        float turn=position.x+.78*clock-2.41*t;
        p+=vec3(cos(1.7*turn),.6*sin(.64*turn),sin(turn))*.86*heat;
        p.xz+=heat*.44*vec2(sin(parcel.y*11.),cos(parcel.y*11.));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float radius=(.16+1.86*heat+1.95*t)*parcel.z;
        mv.xy+=radius*uv;
        gl_Position=projectionMatrix*mv;
        point=uv;
        float density=(1.-smoothstep(.032,.93,t))*(1.-smoothstep(100.,310.,-mv.z));
        flow=vec4(density*parcel.z,t,parcel.y,turn);
      }
    `,
    fragmentShader:`
      varying vec4 flow;
      varying vec2 point;
      uniform sampler2D billows;
      void main(){
        vec2 st=point*.214+vec2(flow.z,flow.w*.012);
        float d=texture2D(billows,st).r;
        float edge=max(0.,1.1-dot(point,point)-d*.37);
        float density=flow.x*.082*smoothstep(.04,.77,d)*edge*edge;
        gl_FragColor=vec4(mix(vec3(.33,.31,.3),vec3(.71,.65,.56),flow.y+d*.37),density);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  })
  const smoke=new T.Mesh(g,mat)
  smoke.renderOrder=2
  smoke.name='Hearths'
  w.group.add(smoke)
}
