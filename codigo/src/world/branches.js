// The same botanical model supplies the close geometry and the distant
// silhouettes. All dimensions below are fractions of the mature tree height.
import * as T from 'three'
import {canvas,clamp,geometry,mix,random,TAU} from './core.js'

const N=512
function twig(c,x,y,u,v,radius,fill){
  const k=radius/Math.max(.01,Math.hypot(u-x,v-y))
  const a=(v-y)*k,b=(x-u)*k
  c.fillStyle=fill
  c.beginPath()
  c.moveTo(x-a,y-b)
  c.lineTo(x+a,y+b)
  c.lineTo(u,v)
  c.fill()
}

function rgb(l,r=1,g=1,b=1){
  return `rgb(${Math.round(l*r)},${Math.round(l*g)},${Math.round(l*b)})`
}

// Needles in two ranks, shorter at the tip of each shoot. Draw once, then
// stamp these distinct sprays along secondary and tertiary twigs.
function shoot(r,broad){
  return canvas(120,176,c=>{
    twig(c,60,172,60,14,2.2,'#674f39')
    for(let i=0;i<2;i++){
      const side=i?1:-1
      const count=broad?7:13
      for(let j=0;j<count;j++){
        const f=(j+r()*.7)/count
        const reach=(.46+.47*r())*Math.sqrt(1-f*f)
        const y=170-f*141
        const x=60+side*reach*(broad?42:55)
        const h=y-14-r()*(broad?19:35)
        const lum=111+67*f+52*r()
        twig(c,60,y,x,h,broad?1.26:1.75,rgb(lum*.59,.87,.82,.59))
        if(broad){
          const angle=r()*2.2-.91
          const length=(7+10*r())*(1.18-.37*f)
          const width=length*(.23+.46*r())
          c.save()
          c.translate(x,h);c.rotate(side*angle)
          // Unequal halves along the vein catch different amounts of light.
          c.beginPath();c.moveTo(0,0)
          c.bezierCurveTo(width*1.1,-.08*length,width,-1.03*length,0,-1.63*length)
          c.lineTo(0,0)
          c.fillStyle=rgb(lum,.89,1,.65);c.fill()
          c.beginPath();c.moveTo(0,0)
          c.bezierCurveTo(-width*1.23,-.17*length,-width,-1.15*length,0,-1.63*length)
          c.fillStyle=rgb(lum*(.65+.48*r()),.94,1,.57);c.fill()
          c.restore()
        }else{
          for(let k=0;k<14;k++){
            const t=k/14
            const a=mix(60,x,t),b=mix(y,h,t)
            const s=k%2?-1:1,span=4+r()*8
            twig(c,a,b,a+side*span*(.88+.67*s),b-span*(.82-.61*s),
              1.21+r()*.82,rgb(lum*(.65+.59*r()),.85,.98,.89))
          }
        }
      }
    }
  },false).image
}

let branchMap
export function branchAtlas(){
  if(!branchMap){
    const r=random(3765)
    const leaves=Array.from({length:14},(_,i)=>shoot(r,i>=7))
    branchMap=canvas(4*N,2*N,c=>{
      for(let v=0;v<8;v++){
        const broad=v>3
        c.save();c.translate((v%4)*N+(N/2),Math.floor(v/4)*N)
        c.beginPath();c.rect(-N/2+5,5,N-10,N-10);c.clip()
        const arc=(r()-.5)*68
        const x=k=>arc*(k*k-.35*k)
        const y=k=>505-446*k
        for(let i=0;i<12;i++){
          const a=i/12,b=a+1/12
          twig(c,x(a),y(a),x(b+.076),y(b+.076),(broad?5:7)*(1-a)+1.4,'#695545')
        }
        const count=broad?13:18
        for(let layer=0;layer<2;layer++){
          for(let i=0;i<count;i++){
            if(layer&&r()<.32)continue
            const f=(i+.62*r())/count
            const side=i%2?1:-1
            const spread=broad?.74+.26*Math.sin(f*3.1):.53+.48*Math.cos(2.07*f-.57)
            const reach=side*(166-76*layer)*(.39+.72*r())*spread
            const start=x(f),base=y(f)
            const u=start+reach,h=base-(broad?83:43)*(.52+.9*r())-25*f
            const droop=(broad?-.16:.18)*(h-base)
            const pos=t=>[mix(start,u,t),mix(base,h,t)+4*t*(1-t)*droop]
            const [mx,my]=pos(.5)
            twig(c,start,base,mx,my,2.7,'#53452e')
            twig(c,mx,my,u,h,1.7,'#776548')
            const sideShoots=broad?3:5
            for(let j=0;j<=sideShoots;j++){
              const s=j%2?-1:1
              const k=(j+r()*.72)/sideShoots
              const [bx,by]=pos(k)
              const length=(broad?101:86)*(.55+.55*r())*(1.09-.39*k)
              const width=length*(broad?.72:.46+r()*.22)
              const stem=leaves[(broad?7:0)+Math.floor(r()*7)]
              const angle=side*(Math.atan2(Math.abs(reach),base-h)+s*(.22+.86*r()))
              c.save();c.translate(bx,by);c.rotate(angle)
              c.drawImage(stem,-width*.5,-length*.96,width,length)
              c.restore()
            }
          }
        }
        c.restore()
      }
    },false).image
  }
  const map=new T.CanvasTexture(branchMap)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=1
  return map
}

export const treeProfile=[
  // Bare lower bole, crown radius, leader, number of major limbs
  [.47,.127,1,71], [.27,.158,1,82], [.60,.105,1,57], [.09,.195,1,70],
  [.38,.27,.87,18], [.34,.32,.86,18], [.23,.28,.87,16], [.054,.44,.77,11]
]

export function treeShape(kind){
  const r=random(3601+kind*7919),fir=kind<4,scrub=kind===7
  const [foot,spread,height,count]=treeProfile[kind]
  const wood={pos:[],uv:[],col:[],idx:[]}
  const crown={pos:[],uv:[],col:[],idx:[]}
  const width=fir?.0082:scrub?.0048:.0087
  const V=T.Vector3
  const axis=new V(0,1,0)
  const bend=(r()-.47)*(fir?.03:.094)
  function center(t){
    return new V(bend*t*t+Math.sin(9*t)*.0019*t,t,.007*t*Math.sin(6*t+.7))
  }
  function light(out,n,...values){
    for(let i=0;i<n;i++)out.push(...values)
  }
  function tube(a,b,base,end,n,lit,top,u0=0,u1=1){
    const {pos,uv,col,idx}=wood,q=pos.length/3
    const d=b.clone().sub(a).normalize()
    const right=new V().crossVectors(d,Math.abs(d.y)>.94?new V(0,0,1):axis).normalize()
    const front=new V().crossVectors(d,right).normalize()
    for(let i=0;i<=n;i++){
      const t=i/n,angle=TAU*t
      const side=right.clone().multiplyScalar(Math.cos(angle)).addScaledVector(front,Math.sin(angle))
      const face=1+Math.sin(4*angle)*.089
      for(const [p,size,k,shade] of [[a,base,u0,lit],[b,end,u1,top]]){
        pos.push(...p.clone().addScaledVector(side,size*face).toArray())
        uv.push(t,k)
        light(col,1,shade,shade,shade)
      }
      if(i){
        const j=q+2*i
        idx.push(j-2,j,j-1)
        if(end)idx.push(j-1,j,j+1)
      }
    }
  }
  function branch(origin,az,len,lift,w,bank,dip,brightness,steps=2){
    const {pos,uv,col,idx}=crown,q=pos.length/3
    const slot=Math.floor(r()*4)
    const x=Math.cos(az),z=Math.sin(az),s=Math.sin(bank),c=Math.cos(bank)
    const swing=len*(r()-.47)*.27
    for(let i=0;i<=steps;i++){
      const t=i/steps,k=4*t*(1-t)
      const curve=swing*k
      const lum=brightness*(fir?.46+.69*t:.69+.44*t)
      const half=w*.5*(steps===1?1:i===0?.81:i===steps?.85:1.17)
      for(const side of [-1,1]){
        const v=side*half
        pos.push(origin.x+x*len*t-z*(v*c+curve),origin.y+t*lift+k*dip+v*s,origin.z+z*len*t+x*(v*c+curve))
        uv.push((slot+.5+side*.49)/4, (fir?.5:0)+.005+t*.49)
        const edge=lum*(1+side*s*.16)
        light(col,1,edge,edge,edge)
      }
      if(i){
        const j=q+2*i
        idx.push(j-2,j-1,j,j-1,j+1,j)
      }
    }
  }
  let y=-.052,rad=width*1.66,shade=.24
  const rings=[.012,.045,.23,.55,.78,1]
  for(const t of rings){
    const h=t*height
    const tip=width*(1.005-t)**.81*(t<.04?1.45:1)
    const lit=.47+Math.min(t*9,.52)-.46*Math.min(1,Math.max(0,(h-foot)/.24))
    tube(center(y),center(h),rad,tip,8,shade,lit,y*7,h*7)
    rad=tip;y=h;shade=lit
  }
  if(fir){
    // Mature spruce shed the shaded lower boughs. Broken stubs and short
    // forks are important at eye level when a stand is viewed from the road.
    for(let i=0;i<Math.floor(foot*58);i++){
      const t=(.23+.94*r())*foot
      const a=i*2.4+r()*.36
      const reach=(.015+.057*r()**2)*(.54+t)
      const o=center(t)
      const tip=o.clone().add(new V(Math.cos(a)*reach,(r()-.68)*reach,Math.sin(a)*reach))
      tube(o,tip,.0009+r()*.0013,0,3,.65,.82)
      if(reach>.039){
        const start=o.clone().lerp(tip,.57)
        tube(start,start.clone().add(new V(Math.cos(a+.68)*.024,-.006,Math.sin(a+.68)*.024)),.00093,0,3,.57,.84)
      }
    }
    const phase=r()*TAU
    for(let i=0;i<count;i++){
      const f=(i+r()*.81)/count
      const t=foot+(1-foot)*f
      const base=center(t),az=phase+i*2.4+r()*.77
      const reach=spread*(.64+r()*.54)*(1-.91*f)**.71*(.8+.2*Math.sin(11*f+.2))
      const lift=reach*(-.56+.73*f+.49*(r()-.49))
      const b=reach*(.49+r()*.49)
      const bank=(r()-.5)*1.5
      const lit=(.75+.48*r())*(.72+.65*f)
      const x=Math.cos(az),z=Math.sin(az)
      const end=base.clone().add(new V(reach*x*.66,lift*.75-.09*reach,z*reach*.66))
      if(i%2===0&&f<.69)tube(base,end,reach*.013,0,3,.33,.51)
      branch(base,az,reach,lift,b,bank,-reach*.098,lit)
      // Curtains of pendant shoots hang from the shaded sides of each limb.
      for(let j=-1;j<2;j+=2){
        const l=.16+r()*.43
        const u=base.clone().add(new V(l*reach*x,l*lift-reach*.36*l*(1-l),l*reach*z))
        const len=(.37+r()*.32)*reach
        const rise=len*(f*.56-.37-r()*.51)
        branch(u,az+j*(.3+r()*.43),len,rise,b*.72,j*(.61+r()*.86),0,lit*(.63+r()*.49),1)
      }
    }
  }else{
    for(let i=0;i<count;i++){
      const f=(i+r()*.63)/count
      const t=foot+(height-foot)*f
      const az=i*2.399+r()*.92
      const k=(.54+r()*.54)*Math.sqrt(1-.8*f**2)
      const length=spread*k,lift=(.085+(scrub?.31:.18)*r())*(1-.46*f)
      const root=center(t)
      const middle=root.clone().add(new V(.41*length*Math.cos(az),.48*lift,.41*length*Math.sin(az)))
      const elbow=root.clone().lerp(middle,.38)
      elbow.y-=length*.088
      elbow.x+=length*.042*Math.sin(az)
      tube(root,elbow,width*(1-f*.51)*.61,width*.39,4,.54,.67)
      tube(elbow,middle,width*.39,width*.27,4,.67,.78)
      for(let j=-1;j<=1;j++){
        const angle=az+j*(.58+r()*.81)
        const d=(.37+.34*r())*length
        const tip=middle.clone().add(new V(d*Math.cos(angle),lift*(.41+.36*r()),d*Math.sin(angle)))
        tube(middle,tip,width*.27,width*.076,3,.58,.75)
        const lit=(.76+.53*r())*(.63+.59*f)*(j===0?1.02:.96)
        const size=(scrub?.228:.155)*(.73+.51*r())
        for(let m=-1;m<=1;m++){
          const a=angle+m*(.75+r()*.76)
          const base=tip.clone().lerp(middle,m===0?.67:.35)
          const reach=size*(.39+r()*.66)
          const delta=size*(.27+r()*.92-.58*Math.abs(m))
          branch(base,a,reach,delta,size*(.77+.53*r()),(r()-.5)*2.77,.1*size,lit*(.89+.31*r()))
        }
        if(f>.36||scrub)branch(tip,angle+Math.PI,.04,size*.88,size*.89,(r()-.5)*1.28,0,lit,1)
      }
    }
  }
  function mesh({pos,idx,col,uv}){
    return geometry(pos,idx,col,uv)
  }
  return {wood:mesh(wood),crown:mesh(crown),aspect:fir?(kind===3?.56:.44):scrub?1.48:1.04}
}
