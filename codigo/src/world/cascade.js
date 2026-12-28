import * as T from 'three'
import {color,geometry,Instances,clamp,smooth,noise,random,TAU} from './core.js'
import {looseMesh,rockMaterial} from './stone.js'
import {weatherField} from './highlands.js'
import {receiveLamps} from './lamps.js'
import {reflectionLayer} from './probe.js'

// The tiered alpine torrent runs through a sunken flume at the roadside.
// Opaque foam is laid on the moving bed. Thin overhanging streaks break
// up each of the steeper drops and reveal the dark stone behind.
function current(w,lace){
  const water=new T.MeshStandardMaterial({roughness:.27,metalness:.012,
    vertexColors:true,side:T.DoubleSide,transparent:lace,depthWrite:!lace,
    envMapIntensity:.61})
  water.forceSinglePass=true
  water.defines={USE_UV:1}
  water.onBeforeCompile=shader=>{
    receiveLamps(shader,w,.71)
    shader.uniforms.flowNoise={value:weatherField(w)}
    shader.fragmentShader=`
      uniform sampler2D flowNoise;
      float currentAt(vec2 st){
        vec2 i=floor(st),q=fract(st);
        return texture2D(flowNoise,(i+q*q*(3.-2.*q)+.5)/256.).r;
      }
      float jetAt(vec2 st){
        // The texture coordinates follow the falling water. A coarse
        // derivative of the distorted coordinates otherwise averages the
        // visible foam out to a flat grey at the first road bend.
        return textureLod(flowNoise,(st+.5)/256.,0.).r;
      }
    `+shader.fragmentShader
      .replace('#include <color_fragment>',`
        float steep=vColor.r;
        float foam=vColor.g;
        float broken=vColor.b;
        // A broken lip feeds distinct runs of water. The outer strands
        // wander over the stone while the deeper jets remain coherent.
        vec2 st=vUv;
        float undulation=currentAt(st*vec2(2.35,1.66)+1.2);
        st.x+=steep*(.33*(undulation-.5)+.063*sin(st.y*13.+st.x*1.52));
        float bend=currentAt(vec2(st.x*1.95,st.y*2.7));
        float stones=currentAt(vec2(st.x*2.3,st.y*1.83)+1.4*bend);
        vec2 drift=vec2(st.x,st.y-rainClock);
        float wave=currentAt(drift*vec2(4.,4.7));
        vec2 sheet=drift+vec2(.21*wave+.17*bend+.14*stones,.092*bend);
        float strands=currentAt(sheet*vec2(18.,9.2));
        float film=currentAt((drift+vec2(.13*wave+.05*strands,.037*stones))*vec2(44.,24.));
        float rivulet=currentAt((st+vec2(bend*.27,0.))*vec2(4.7,.74));
        float ripple=.23*wave+.39*strands+.38*film;
        float spray=smoothstep(.22,.85,ripple+.25*stones);
        float root=currentAt(vec2(st.x*2.35+.32*stones,st.y*.51));
        float runner=currentAt(drift*vec2(16.1,3.8)+vec2(.52*bend,.37*rivulet));
        float thrum=.19*stones+.42*rivulet+.18*runner+.24*root;
        float gaps=smoothstep(.34,.75,thrum+.14*spray);
        float fringe=.14*stones+.39*root+.28*film+.19*wave;
        float lace=(.67*spray+.53*foam+.23*steep)*smoothstep(.33,.69,thrum);
        float white=clamp(.06*foam+lace*(.44+.36*steep),0.,1.);
        white*=.17+.83*gaps;
        white*=smoothstep(.08,.72,broken+.57*(fringe-.59));
        float jets=currentAt(vec2(st.x*11.+undulation*2.,st.y*1.6));
        float beads=currentAt((drift+vec2(.021*film,.03*strands))*vec2(92.,37.));
        white=clamp(white+steep*spray*(.75*(beads-.5)+.18*jets),0.,1.);
        vec2 chute=vec2(vUv.x,6.65*vUv.y);
        vec2 runoff=chute-vec2(0.,6.65*rainClock);
        float braid=jetAt(runoff*vec2(5.52,2.18));
        float fizz=jetAt(runoff*vec2(24.1,14.4)+3.16*braid);
        float flurry=jetAt(runoff*vec2(63.8,25.9)+vec2(.97*wave,runner));
        float churn=2.83*(.36*braid+.4*fizz+.24*flurry-.5);
        float race=jetAt(vec2(chute.x*2.7+.51*bend,chute.y*.65));
        float gapsInFlow=smoothstep(.18,.84,.42*thrum+.58*race+.09*churn);
        white=clamp(white+steep*.29*churn,0.,1.);
        white*=mix(1.,.026+1.07*gapsInFlow,steep);
        vec3 low=mix(vec3(.009,.022,.021),vec3(.052,.073,.076),ripple);
        vec3 ice=vec3(.65,.734,.78)*(.12+.29*spray+.37*ripple+.22*runner+.23*beads);
        ice*=.37+.69*smoothstep(.27,.69,.76*root+.24*strands+.16*rivulet);
        diffuseColor.rgb=mix(low,ice,white);
        ${lace?`
          diffuseColor.a*=.63*broken*smoothstep(.34,.78,thrum)*(.16+.92*spray);
          diffuseColor.a*=clamp(.65+.81*churn+.3*runner,.0,1.22);
          diffuseColor.a*=smoothstep(.085,.61,root+.13*runner);
          diffuseColor.rgb=mix(ice,vec3(.88,.9,.93),.11*spray);
          if(diffuseColor.a<.077)discard;
        `:`
          // Reveal the dark face behind the water in the thin margins.
          float border=mix(.0,.56,steep);
          if(broken+.84*(fringe-.5)<border)discard;
          diffuseColor.rgb*=mix(1.,.52+1.23*jets+.22*churn,.72*steep);
        `}
      `).replace('#include <normal_fragment_maps>',`
        vec3 froth=vec3(film-.5,wave-.5,strands-.5);
        normal=normalize(normal+froth*(.51+.65*white));
      `).replace('#include <opaque_fragment>',`
        outgoingLight+=diffuseColor.rgb*(.068+white*.13);
        #include <opaque_fragment>
      `)
  }
  water.customProgramCacheKey=()=>lace?'braided falls':'mountain water'
  return water
}

function chute(w){
  const {rows,pools,project}=w.cascade
  const p=[],uv=[],col=[],idx=[],count=21
  let base=-1
  for(const row of rows){
    const {u,y,v,grade,time,width,length}=row
    if(Math.abs(u)<5.36){base=-1;continue}
    const start=p.length/3,steep=smooth(.12,1,grade)
    const plunge=pools.reduce((f,k)=>Math.max(f,1-smooth(.2,2.18,Math.abs(k.u-u))),0)
    for(let i=0;i<=count;i++){
      const k=2*i/count-1
      const center=1-Math.abs(k)
      const stain=noise(k*3.1+3.46,length*.57)
      const crystal=noise(k*12.18,length*2.54)
      const edge=1-smooth(.65,1,Math.abs(k))
      const ledge=noise(.88*k+1.34,.83*length)
      const ribbon=steep*(.27*(ledge-.5)+.081*Math.sin(.82*length+k))
      const q=project(u-((stain-.45)*.41+.3*(ledge-.33))*steep,
        v+k*(width+.44)+ribbon,y)
      const dy=(stain-.38)*.33+(crystal-.5)*.136-.39*(1-edge)
      p.push(q.x,q.y+dy,q.z)
      uv.push(k*2.42+ribbon*.28,time)
      const foam=clamp(.196+.31*steep+.42*stain+.92*plunge+.051*crystal)
      col.push(steep,foam,smooth(0,.31,center))
      if(i&&base>=0){
        const a=base+i,b=start+i
        idx.push(a-1,a,b-1,a,b,b-1)
      }
    }
    base=start
  }
  const main=new T.Mesh(geometry(p,idx,col,uv),current(w,false))
  main.name='Alpine torrent'
  main.receiveShadow=true
  main.layers.enable(reflectionLayer)
  w.put(main,431)
}

function overfalls(w){
  const {project,profile}=w.cascade
  const r=random(83759)
  const p=[],col=[],uv=[],idx=[]
  for(const [low,high] of [[11.75,13.71],[19.64,21.97],[29.99,34.02],[41.81,46.84]]){
    const lip=profile(high),pool=profile(low)
    const height=lip.y-pool.y
    const time=Math.sqrt(2*height/9.81)
    for(let i=0;i<23;i++){
      const x=.81*(i/11-1)+.079*Math.sin(1.13*i+low)+.038*(r()-.5)
      const spread=(r()-.5)*.84
      const half=.011+.095*r()**1.4
      const out=.085+1.18*r()
      for(let j=0;j<=32;j++){
        const f=j/32,b=4*f*(1-f)
        const u=high-(high-low+out)*f-.14*b*Math.cos(4*i)
        const v=lip.v+(pool.v-lip.v)*f+.22*Math.sin(f*5+i)*b
        const width=(lip.width*(1-f)+pool.width*f)*(1+.17*Math.sin(i+f*4))
        const y=lip.y-(height+.17)*f*f+.13
        const start=p.length/3
        for(const k of [-1,0,1]){
          const section=x*width+spread*f+k*half*(1+.9*f+.29*Math.sin(j*2.47+i))
          const q=project(u+.054*Math.sin(.53*j+i+k),v+section,y)
          p.push(...q)
          uv.push(i*1.71+section*2.58,f*time)
          col.push(.93,1,(k===0?1:.016)*smooth(-.1,.08,f)*(1-smooth(.93,1,f)))
          if(j&&k>-1){
            const a=start+k+1
            idx.push(a-4,a-3,a-1,a-3,a,a-1)
          }
        }
      }
    }
  }
  const veils=new T.Mesh(geometry(p,idx,col,uv),current(w,true))
  veils.name='White water'
  veils.renderOrder=1
  w.put(veils,325)
}

function spray(w){
  const {pools,project}=w.cascade
  const r=random(71048),pos=[],uv=[],idx=[],speed=[],birth=[]
  for(const p of pools){
    for(let i=0;i<512;i++){
      const x=(r()-.5)*p.width*1.64
      const a=project(p.u-.4*r(),p.v+x,p.y+.13)
      const o=project(p.u-1.6*r(),p.v+x+(r()-.5)*3.9,p.y+.66+3.68*r()).sub(a)
      const gap=r(),mist=i<41
      const size=mist?.52+.81*r():.009+.044*r()**2
      const life=mist?1.46+.47*r():.42+.69*r()
      const n=pos.length/3
      for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
        pos.push(...a)
        uv.push(u,v)
        speed.push(...o)
        birth.push(gap,size,life)
      }
      idx.push(n,n+1,n+2,n,n+2,n+3)
    }
  }
  const g=geometry(pos,idx,null,uv)
  g.setAttribute('eject',new T.Float32BufferAttribute(speed,3))
  g.setAttribute('parcel',new T.Float32BufferAttribute(birth,3))
  g.boundingSphere.radius+=6
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{clock:w.lampUniforms.rainClock},
    vertexShader:`
      uniform float clock;
      attribute vec3 eject,parcel;
      varying vec3 puff;
      void main(){
        float t=fract(clock/parcel.z+parcel.x);
        float sec=t*parcel.z;
        float atom=step(.24,parcel.y);
        vec3 p=position+eject*sec*mix(1.,.51,atom);
        p.y-=sec*sec*mix(4.905,.47,atom);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        mv.xy+=uv*parcel.y*mix(vec2(.72,1.43),vec2(1.11,1.),atom);
        gl_Position=projectionMatrix*mv;
        float fade=smoothstep(0.,.14,t)*(1.-smoothstep(.54,1.,t));
        puff=vec3(uv,fade*mix(.68,.104,atom));
      }
    `,
    fragmentShader:`
      varying vec3 puff;
      void main(){
        float f=max(0.,1.-dot(puff.xy,puff.xy));
        gl_FragColor=vec4(.74,.808,.86,f*f*puff.z);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  })
  const cloud=new T.Mesh(g,mat)
  cloud.name='Spindrift'
  cloud.renderOrder=2
  w.put(cloud,154)
}

function boulders(w){
  const {project,profile}=w.cascade
  const r=random(131),bank=rockMaterial(w,2),pebbles=rockMaterial(w,3)
  for(const mat of [bank,pebbles]){
    mat.roughness=.45
    mat.envMapIntensity=.56
  }
  // These are the wet rocks within the exclusion zone for regular scree.
  const rocks=[2,3,5,7].map(n=>new Instances({...w,cascade:null},looseMesh(w.stones[n]),
    n===2?bank:pebbles,n===2?285:148,115,true))
  function lay(u,across,radius,inWater){
    const row=profile(u)
    // On a steep face the bank can protrude through the falling water
    // while the sheet below hides its foot. Bed stones in the flank here.
    if(!inWater&&row.grade>.85){
      across=Math.sign(across)*Math.max(Math.abs(across),row.width+.46+radius*1.09)
    }
    const p=project(u,row.v+across,row.y)
    const d=w.nearest(p.x,p.z).d
    if(d<w.track.width*.5+1.4+radius*1.35)return
    const base=w.ground(p.x,p.z)
    const height=inWater?Math.max(.15,p.y-base+radius*(.21+.53*r())):radius*(.53+.67*r())
    if(inWater&&height>radius*2.35)return
    const depth=radius*(.72+.42*r())
    const tint=color(inWater?0xc0ccd0:0xd9dede,.31+.66*r())
    const pick=radius>1.17?0:1+Math.floor(r()*3)
    const h=inWater?base:base-height*.27
    rocks[pick].add(p.x,h,p.z,.63*r()-.29,TAU*r(),.81*r()-.42,radius,height,depth,tint)
  }
  for(const side of [-1,1]){
    for(let u=6.9;u<69;u+=.18+r()*1.08){
      const size=.21+1.99*r()**1.69
      lay(u,side*(profile(u).width+size*.81+.84*r()-.45),size,false)
    }
    for(let u=9;u<67;u+=.92+2.01*r()){
      if(profile(u).grade<.75)lay(u,side*(.06+r()*.94)*profile(u).width,.38+.92*r(),true)
    }
  }
  // Shelves of rock buttress the brink and both banks of the lower pool.
  for(const [u,c,size] of [[11.75,2.89,1.14],[11.28,3.21,1.33],[12.15,3.46,1.28],
    [12.42,3.61,1.66],[12.01,4.52,1.79],[11.94,-3.18,1.13],[12.55,-3.25,1.32],
    [12.78,-3.78,1.54],[13.46,-3.14,1.23],[13.26,4.05,1.35],[13.96,2.73,1.44]]){
    lay(u,c,size,false)
  }
  for(const b of rocks)b.finish()
}

function culvert(w){
  const {project,frame}=w.cascade
  const wall=(u,v,h,a,b,c,finish)=>w.details.box(project(u,v,h),a,b,c,frame.heading,finish)
  for(const side of [1,-1]){
    wall(side*5.58,0,-.31,1.08,.67,6.17,0x514f48)
    wall(side*5.63,0,.026,1.09,.135,6.24,0x979487)
    wall(side*5.69,0,-1.34,.33,1.89,3.8,0x1e2324)
    for(const k of [-1,1]){
      wall(side*6.02,1.59*k,-1.32,1.32,2.77,.57,0x68675e)
      wall(side*6.06,1.59*k,.097,1.46,.12,.66,0x8c897e)
    }
  }
}

export function makeCascade(w){
  if(w.stones)boulders(w)
  culvert(w)
  chute(w)
  overfalls(w)
  spray(w)
}
