import * as T from 'three'
import {batch,group,surface,tube,canvasMap,seeded} from './cabParts.js'
import {fabric,stitching} from './drivingSuit.js'
import {smooth,mix,tau} from './extSurface.js'
const V=T.Vector3
const {sin,cos,exp}=Math
const falloff=x=>exp(-x*x)

// Perforations, rub marks, a dark bound wrist and an embroidered tab.
// One colour map wraps the back, palm and cuff of both leather gloves.
function palmMap(){
  return canvasMap(640,512,(ctx,w,h)=>{
    const rand=seeded(71)
    const ivory='#d5c9b0',leather='#473d34',blue='#253244'
    ctx.fillStyle=ivory;ctx.fillRect(0,0,w,h)
    for(let i=0;i<330;i++){
      const x=rand()*w,y=rand()*h
      const g=ctx.createRadialGradient(x,y,0,x,y,18+67*rand())
      g.addColorStop(0,rand()<.43?'#fff5dc44':'#7c513024')
      g.addColorStop(1,'#67472b00');ctx.fillStyle=g;ctx.fillRect(x-85,y-85,170,170)
    }
    for(const x of [0,w]){
      ctx.fillStyle=leather
      ctx.beginPath();ctx.ellipse(x,402,139,220,0,0,tau);ctx.fill()
    }
    for(let row=0;row<12;row++)for(let i=-6;i<=6;i++){
      const x=321+17*i+row%2*8,y=278+18*row+4*Math.sin(i*.4)
      if(Math.abs(x-320)>121-.18*(y-275))continue
      for(const [dy,c] of [[2.3,'#f0e2c6'],[0,'#574d40'],[-.7,'#292321']]){
        ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y+dy,3.8,4,0,0,tau);ctx.fill()
      }
    }
    for(const x of [166,456])stitching(ctx,x,0,x,h,1.56)
    ctx.fillStyle=blue;ctx.fillRect(0,121,w,87)
    for(const line of [116,127,201,211,239,254])stitching(ctx,0,line,w,line,1.93)
    ctx.fillStyle='#b03220';ctx.fillRect(0,163,w,26)
    ctx.fillStyle='#d5c2a1';ctx.fillRect(0,158,w,4)
    for(let i=0;i<12500;i++){
      ctx.fillStyle=rand()<.72?'#40261421':'#fff5da68'
      ctx.fillRect(rand()*w,rand()*h,rand()*3,rand()*2)
    }
    ctx.fillStyle=blue;ctx.fillRect(240,128,165,73)
    ctx.strokeStyle=ivory;ctx.lineWidth=3;ctx.strokeRect(248,134,148,60)
    ctx.save();ctx.translate(322,164);ctx.rotate(-Math.PI*.5)
    ctx.textAlign='center';ctx.fillStyle=ivory
    ctx.font='italic 900 29px Arial';ctx.scale(.82,1.4)
    ctx.fillText('UAP',0,10,60)
    ctx.restore()
    for(const i of [266,366]){
      ctx.fillStyle='#c42816';ctx.fillRect(i,144,6,40)
      ctx.fillStyle='#e2b438';ctx.fillRect(i+6,144,6,40)
      ctx.fillStyle='#3b6496';ctx.fillRect(i+12,144,6,40)
    }
  })
}
export function gloveLeather(){
  const grain=fabric(856)
  grain.repeat.set(2.4,1.6)
  const opts={bumpMap:grain,bumpScale:.00019,roughness:.562,metalness:.015}
  const leather=new T.MeshStandardMaterial({...opts,color:0xd9ccb1})
  const palm=new T.MeshStandardMaterial({...opts,map:palmMap()})
  const seam=new T.MeshStandardMaterial({color:0x847563,roughness:.789})
  const bind=new T.MeshStandardMaterial({color:0x292c35,roughness:.534})
  const thumb=new T.MeshStandardMaterial({...opts,map:thumbBack()})
  return {leather,palm,seam,bind,thumb}
}

// Coordinates are in the plane of the wheel. The palm is rolled 0.57 rad
// around its tangent. Maintain contact with the curved 19.2 mm resin rim.
const unroll=new T.Quaternion().setFromAxisAngle(new V(0,1,0),.57)
const roll=unroll.clone().invert()
function contact(q){
  const r=Math.hypot(189+q.x,q.y),d=Math.hypot(r-189,q.z)
  if(d<9.5){
    const k=9.5/Math.max(.01,d)
    q.x+= (r-189)*(k-1)*(189+q.x)/r
    q.y+= (r-189)*(k-1)*q.y/r
    q.z*=k
  }
  return q
}
const local=q=>contact(q).applyQuaternion(unroll).multiplyScalar(.001).toArray()

// Keep a consistent back seam through the knuckle, first and last joints.
// The fingertips unfold away from the back of the wheel before the wrist
// lifts. Both open and closed meshes have the same rings and seam winding.
function finger(parent,m,index,open){
  const y=29.4-index*19.68,x=-y*y*.00252
  const spread=(1.34-index)*open
  const r=[10.4,10.8,10.2,9.3][index]
  const end=index===3?4:0
  const heel=[10,-(1.48-index)*6.8,28]
  const curled=[heel,[16,0,23],[20.7,1,7],[19.1,1,-7],
    [9,0,-17],[-4+end,-2,-18],[-9+end,-4,-12-end]]
  const lifted=[heel,[17,0,23],[24.6,1,8],[28,1,-7],
    [29,1,-24+end],[24,0,-35+end],[17,-1,-43+end*2]]
  const curve=new T.CatmullRomCurve3(curled.map(([a,b,c],i)=>{
    const l=lifted[i]
    return new V(x+mix(a,l[0],open),y+mix(b,l[1],open)+spread*i*.56,mix(c,l[2],open))
  }))
  const n=24,rows=[]
  for(let i=0;i<=n;i++){
    const t=i/n,axis=curve.getTangentAt(t)
    const a=new V(0,1,0).addScaledVector(axis,-axis.y).normalize()
    const b=new V().crossVectors(axis,a)
    const cap=Math.sqrt(Math.max(.00001,1-Math.max(0,(t-.873)/.127,1-t/.161)**2))
    const gathers=1-.091*falloff((t-.376)*32)-.065*falloff((t-.723)*42)
    rows.push({p:curve.getPointAt(t),a,b,
      radius:r*(1.053-.21*t+.105*falloff((t-.38)*11))*gathers*cap})
  }
  function at(i,u){
    const {p,a,b,radius}=rows[i]
    return local(p.clone().addScaledVector(a,radius*cos(u)*.99).addScaledVector(b,radius*sin(u)))
  }
  surface(parent,m.leather,16,n,(u,v,j,i)=>at(i,u*tau))
  tube(parent,m.seam,.00043,rows.slice(2,n).map((_,k)=>at(k+2,.65)),20,5)
}

// Separate the chamois gusset and the lighter, stitched thumb back. The
// leather gathers on the joint and wears smooth where it meets the rim.
function thumbBack(){
  return canvasMap(384,512,(ctx,w,h)=>{
    const rand=seeded(663)
    const dye=ctx.createLinearGradient(0,0,w,0)
    for(const [t,col] of [[0,'#493528'],[.17,'#795539'],[.265,'#8e6243'],
      [.271,'#c7ab8a'],[.41,'#d7c6a9'],[.56,'#dfd2b9'],[.67,'#b89977'],
      [.677,'#784f35'],[.82,'#65432d'],[1,'#493528']])dye.addColorStop(t,col)
    ctx.fillStyle=dye;ctx.fillRect(0,0,w,h)
    for(const x of [104,258]){
      stitching(ctx,x,0,x,h,2.1)
      stitching(ctx,x+(x<140?8:-8),0,x+(x<140?8:-8),h,1.42)
    }
    for(let i=0;i<9600;i++){
      ctx.fillStyle=rand()<.52?'#4b280c22':'#f9f2d955'
      ctx.fillRect(rand()*w,rand()*h,rand()*2.6,rand()*2.7)
    }
    for(let row=0;row<6;row++){
      for(let j=-1;j<2;j++){
        const x=165+22*j+(row%2)*9,y=89+row*22
        for(const [dy,c] of [[2.3,'#f3ddb5'],[0,'#675441'],[-.6,'#392c21']]){
          ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y+dy,3.8,3.1,0,0,tau);ctx.fill()
        }
      }
    }
    const shade=ctx.createLinearGradient(0,275,0,h)
    shade.addColorStop(0,'rgba(63,35,15,0)');shade.addColorStop(1,'rgba(63,35,15,.51)')
    ctx.fillStyle=shade;ctx.fillRect(0,275,w,h-275)
  })
}

// Radial, tangential and column coordinates in mm, measured from the
// centre of the rim. Widen into the heel of the hand, then flatten the
// distal pad against the *inside* of the wheel. The wrist rolls separately.
function thumb(hand,m,open){
  const curve=new T.CatmullRomCurve3([
    [-8,-38,51],[-10,-24,49],[-11,-8,44],[-9.4,8,35],[-9.6,20,28.6],
    [-12.7,31,20.1],[-14.3,40.5,15.8],[-15,49.5,13.4]
  ].map(p=>new V(...p)))
  const n=44,rows=[]
  for(let i=0;i<=n;i++){
    const t=i/n,p=curve.getPointAt(t),axis=curve.getTangentAt(t)
    const reach=smooth((t-.29)/.71)*open
    p.x-=17*reach
    p.y+=5*reach
    p.z+=9*reach
    const a=new V(1,0,0).addScaledVector(axis,-axis.x).normalize()
    const b=new V().crossVectors(a,axis)
    rows.push({p,a,b})
  }
  surface(hand,m.thumb,28,n,(u,t,j,i)=>{
    const {p,a,b}=rows[i]
    const theta=(u-.5)*tau+.38+.29*sin(3*t)
    const across=sin(theta),back=cos(theta)
    const pad=smooth(t/.214)*(1-smooth((t-.286)/.398))
    const tip=Math.max(0,(t-.904)/.096)
    const cap=Math.sqrt(Math.max(.00002,1-tip*tip))
    const joint=t-.681+.024*across
    const fold=1.34*falloff(joint*16)-.98*falloff((joint+.038)*64)
      -.84*falloff((joint-.048)*69)-.36*falloff((joint-.078)*82)
    const web=1.4*falloff((t-.365+.097*across)*26)
    const size=cap*(.45+.55*smooth(t/.181))
    const width=size*(10.49+9.8*pad+fold+.7*falloff((t-.86)*15))
    const depth=size*(9.63+5.4*pad+fold-web)
    const q=p.clone().addScaledVector(a,width*across)
      .addScaledVector(b,depth*back*(1-.022*back))
    return local(q)
  })
}

function palmSurface(u,t){
  const a=(u-.5)*tau
  const z=-9+135*t
  const y=-.78*Math.max(0,z-8)-.14*Math.max(0,z-54)
  const back=cos(a),across=sin(a)
  const band=falloff((z-88)*.185)
  const size=1-.16*falloff((z-66)*.049)+.146*band+.071*smooth((z-90)/31)
  const base=1-.87*(1-smooth(t/.152))
  const drape=.91*falloff((z-55)*.067)+.47*falloff((z-95)*.094)
  const wrinkle=sin(z*.37+across*2+cos(a*3))+.65*sin(z*.49+3*a)
  const x=21+5.3*sin(t*2.7)-10*across**2*(1-t)
  const depth=21.4+11*smooth((z-19)/83)+2*band
  const height=44-7.5*smooth(z/81)+1.4*band
  const knuckles=2.2*sin(12*across+.36)*falloff((z-16)*.08)*Math.max(0,back)
  const ridges=knuckles+wrinkle*drape
  const dx=back*(base*depth*size+ridges)
  const indexFold=falloff((u-.674)*11)*falloff((z-19)*.054)
  const dy=across*(base*height*size+ridges)+8.7*indexFold
  return local(new V(x+dx,y+dy,z-.175*dy+.103*dx+5.1*indexFold).applyQuaternion(roll))
}

function pattern(m,open){
  const hand=new T.Group()
  surface(hand,m.palm,44,52,palmSurface)
  // The ribbed inner gaiter closes against the end of the sleeve, even
  // at full wrist flexion. Only the bound edge is exposed at rest.
  surface(hand,m.bind,44,7,(u,v)=>{
    const [x,y,z]=palmSurface(u,1)
    const t=1-v*v
    return [mix(.024,x,t),mix(-.112,y,t),mix(.144,z,t)+.008*sin(v*Math.PI)]
  })
  for(let i=0;i<4;i++)finger(hand,m,i,open)
  thumb(hand,m,open)
  const edge=(u,start,end,n)=>Array.from({length:n+1},(_,i)=>palmSurface(u,mix(start,end,i/n)))
  for(const u of [.259,.716])tube(hand,m.seam,.00071,edge(u,.104,u>.5?.393:.98,17),30,6)
  for(const v of [.53,.582,.78,.984]){
    const line=Array.from({length:51},(_,i)=>palmSurface(i/50,v))
    tube(hand,v>.77||v<.55?m.bind:m.seam,v>.98?.0027:.00116,line,50,6)
  }
  batch(hand)
  return hand
}

function tailor(m){
  const shape=pattern(m,0),relaxed=pattern(m,1)
  shape.children.forEach((part,i)=>{
    const g=part.geometry,other=relaxed.children[i].geometry
    if(part.material===m.thumb)part.name='Thumb'
    if(part.material===m.leather)part.name='Fingers'
    if(part.name||part.material===m.seam){
      g.morphAttributes.position=[other.attributes.position]
      g.morphAttributes.normal=[other.attributes.normal]
      part.updateMorphTargets()
    }
  })
  return shape
}

export function drivingGlove(parent,side,m){
  m.pattern??=tailor(m)
  const hand=m.pattern.clone()
  hand.name=side<0?'Left driving glove':'Right driving glove'
  hand.scale.x=side
  parent.add(hand)
  return hand
}
