import * as T from 'three'
import {axial,batch,block,canvasMap,group,mesh,ring,seeded,surface,tube} from './cabParts.js'
import {seq,pi,tau,clamp,smooth,mix} from './extSurface.js'
import {own} from '../../variant.js'
const {cos,sin,abs}=Math
const makePaint=(color,roughness,metalness=0,clearcoat=.76)=>
  new T.MeshPhysicalMaterial({color,roughness,metalness,clearcoat,clearcoatRoughness:.166})
// Radii and heights at the nape, the temples and the chin. The cheek
// projects ahead of the forehead and the lower seal rises at the back.
const sections=[
  [.082,.057,.127,-.112],[.096,.082,.147,-.103],[.109,.112,.156,-.087],
  [.118,.131,.147,-.054],[.123,.14,.137,-.005],[.121,.139,.133,.037],
  [.111,.129,.124,.071],[.092,.109,.106,.099],[.069,.082,.08,.118],
  [.035,.041,.039,.131],[.00001,.00001,.00001,.135]
]

function interpolate(i,t){
  const n=sections.length-1
  const p=t*n,k=Math.min(n-1,Math.floor(p)),a=p-k
  const l=sections[Math.max(0,k-1)][i],u=sections[k][i],v=sections[k+1][i],r=sections[Math.min(n,k+2)][i]
  const d=.5*(v-l),e=.5*(r-u)
  return mix(u,v,a*a*(3-2*a))+a*(1-a)*(d*(1-a)-e*a)
}
function shape(theta,t,d=0){
  const radius=interpolate(0,t),depth=interpolate(cos(theta)>0?1:2,t)
  const chin=.024*cos(theta)*(1-smooth(t*2.7))
  return [(radius+d)*sin(theta),interpolate(3,t)+chin,(depth+d)*cos(theta)]
}

// The flag of Colombia around the whole shell: yellow down to the temples,
// then blue with the name of the country on both sides of the nape, and red to the chin.
function colombian(ctx,w,h){
  const row=t=>Math.round((1-t)*h),blue=row(.445),red=row(.29)
  ctx.fillStyle='#fcc80a';ctx.fillRect(0,0,w,blue)
  ctx.fillStyle='#0b3a97';ctx.fillRect(0,blue,w,red-blue)
  ctx.fillStyle='#c8102e';ctx.fillRect(0,red,w,h-red)
  ctx.fillStyle='#f6f3ea'
  ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font='900 104px Arial'
  for(const u of [.383,.617])ctx.fillText('COLOMBIA',u*w,(blue+red)/2+5,430)
}

function enamel(navigator){
  const m=makePaint(0xfffaf3,.294,.063)
  m.map=canvasMap(2048,1024,(ctx,w,h)=>{
    if(own)return colombian(ctx,w,h)
    ctx.fillStyle='#efe6d3';ctx.fillRect(0,0,w,h)
    // Double red bands with a blue hairline turn onto the crown without
    // converging to a point. Use physical distances from the centreline.
    for(let i=0;i<h;i++){
      const radius=interpolate(0,1-(i+.5)/h)
      const off=x=>Math.asin(clamp(x/radius))*w/tau
      for(const [x,r,col] of [[.0037,.0179,navigator?'#223756':'#a22118'],[.0204,.0236,navigator?'#a42219':'#223756'],[.025,.0259,'#a42219']]){
        ctx.fillStyle=col
        const a=off(x),b=off(r)
        if(a===b)continue
        for(const start of [a,w*.5-b,w*.5+a,w-b])ctx.fillRect(start,i,b-a,1)
      }
    }
    const rand=seeded(709)
    const panel=(x,y,w,h,colour)=>{ctx.fillStyle=colour;ctx.fillRect(x,y,w,h)}
    // Small lacquer transfer applied to the back right of the shell.
    ctx.save()
    ctx.translate(navigator?754:1294,685);ctx.rotate(-.049)
    panel(-102,-45,204,90,'#b7b1a1')
    panel(-100,-43,200,86,'#fcf3db')
    panel(-96,-38,192,76,'#1b2b41')
    ;['#164477','#f3b92b','#c53122'].forEach((c,i)=>panel(-88+58*i,-30,58,18,c))
    ctx.fillStyle='#efe9d4'
    ctx.textAlign='center'
    ctx.font='900 30px Arial'
    ctx.scale(1.19,1)
    ctx.fillText('ROMÂNIA',0,22,146)
    ctx.restore()
    for(let j=0;j<620;j++){
      const x=rand()*w,y=rand()*h
      ctx.strokeStyle=rand()<.51?'#fff5dc5a':'#5b452423'
      ctx.lineWidth=.25+rand()
      ctx.beginPath();ctx.moveTo(x,y)
      ctx.quadraticCurveTo(x+.1+rand()*2,y-2,x+rand()*11-5,y-rand()*12-2)
      ctx.stroke()
    }
    for(let i=0;i<6200;i++)panel(rand()*w,rand()*h,rand()*3,rand()*2,'#67421f22')
  })
  return m
}
function visor(shell,m){
  const lens=makePaint(0x15191d,.17,.398,1)
  lens.envMapIntensity=1.84
  const rubber=m.seam
  const point=(u,v,d=0)=>{
    const a=1.509-3.018*u
    const radius=1-.069*((v-.49)*2)**2
    const k=1-smooth((abs(a)-1)*1.967)*.687
    const y=(v-.5)*.094*k+.01*cos(a)-.003
    return [(.128+d)*sin(a)*radius,y,-(.155+d)*cos(a)*radius-.012]
  }
  surface(shell,rubber,52,15,(u,v)=>point(u,v))
  surface(shell,lens,54,18,(u,v)=>point(u,v,.0027))
  for(const v of [0,1]){
    tube(shell,rubber,.0058,seq(44).map(u=>point(u,v,.001)),60,8)
    tube(shell,m.graphite,.0011,seq(39).map(u=>point(u,v,.0069)),52,6)
  }
  for(const s of [-1,1]){
    const hinge=group(shell,s*.119,-.002,-.021,0,s*1.52,0)
    axial(hinge,m.black,.022,.008,0,0,0)
    axial(hinge,m.graphite,.0204,.008,0,0,.005)
    axial(hinge,m.bakelite,.0185,.009,0,0,.007)
    ring(hinge,m.seam,.012,.00113,0,0,.011)
    axial(hinge,m.bright,.009,.005,0,0,.011)
    axial(hinge,m.graphite,.0068,.002,0,0,.0137)
    block(hinge,m.seam,.009,.0016,.00085,0,0,.0149,.0002,0,0,.57)
    for(const a of [-.42,1.66,3.8]){
      const x=.015*cos(a),y=.015*sin(a)
      axial(hinge,m.metal,.00153,.00139,x,y,.0117,.00137,12)
      axial(hinge,m.black,.00069,.00141,x,y,.0121,.00069,9)
    }
    const snaps=group(shell,s*.112,-.050,.028,-.19,s*1.346,0)
    for(const x of [-.015,.009]){
      axial(snaps,m.black,.0058,.012,x,0,-.002)
      axial(snaps,m.bright,.0048,.0124,x,0,-.001)
      axial(snaps,m.graphite,.0022,.0126,x,0,-.00095)
    }
  }
  for(let i=-2;i<=2;i++)
    block(shell,rubber,.011,.021,.005,i*.016,-.087,-.154+.00194*i*i,.002,-.093,-i*.122)
}

export function helmet(parent,m,navigator=false){
  const shell=group(parent)
  shell.name=navigator?'Navigator helmet':'Ivory driver helmet'
  const finish=enamel(navigator)
  surface(shell,finish,96,50,(u,v)=>shape(tau*(u-.5),v))
  for(const [r,h,d,mat] of [[.0061,0,.001,m.seam],[.0012,.036,.0016,m.rubber],[.0024,.019,.0041,m.bakelite]])
    tube(shell,mat,r,seq(72,-pi,pi).map(a=>shape(a,h,d)),96,8)
  visor(shell,m)
  const intercom=group(shell,.106,-.066,.037,.24,1.29,.21)
  axial(intercom,m.seam,.009,.016,0,0,-.008)
  axial(intercom,m.graphite,.007,.006,0,0,.0036)
  axial(intercom,m.bakelite,.005,.012,0,0,.011)
  for(let i=0;i<4;i++)axial(intercom,m.black,.00495,.0011,0,0,.017+.0023*i)
  tube(shell,m.bakelite,.0031,[[.128,-.066,.042],[.135,-.074,.042],[.14,-.095,.043],
    [.132,-.118,.061],[.116,-.14,.093],[.106,-.171,.119],[.089,-.21,.154],[.066,-.226,.177]],36,9)
  batch(shell)
  return shell
}

// The yoke of the jacket is widest at the armhole. Add a raised fold at
// the sleeve seam, tucks feeding into the armpit and a padded epaulette.
function shoulder(parent,s,cloth,m){
  const section=[
    [-.321,.132,.055,.103,.08],[-.273,.143,.067,.109,.081],
    [-.236,.151,.062,.109,.091],[-.2,.15,.062,.111,.089],
    [-.183,.147,.061,.116,.085],[-.162,.137,.054,.107,.079],
    [-.149,.128,.045,.099,.063],[-.141,.121,.023,.092,.043],
    [-.137,.11,.004,.079,.011]
  ]
  const surfacePoint=(u,v,d=0)=>{
    const a=pi*(u*2-1),k=v*(section.length-1)
    const j=Math.min(section.length-2,Math.floor(k)),t=k-j
    const [y,x,w,z,r]=section[j].map((p,i)=>mix(p,section[j+1][i],t))
    const fold=sin(a*5-v*7.3)*.0028+.0016*cos(a*7+v*9.72)+sin(a*4+v*44)*.0019
    const radius=fold*(1-smooth(v-.5))+d
    return [s*x+sin(a)*(w+radius),y-.012*s*sin(a)*smooth(v),z+(r+radius)*cos(a)]
  }
  surface(parent,cloth,54,32,(u,v)=>surfacePoint(u,v))
  for(const u of [.575,.583,.692])
    tube(parent,cloth,.00134,seq(20,.04,.89).map(t=>surfacePoint(s>0?u:1-u,t,.0009)),24,6)
  // Two seams on the jacket continue under the shoulder belt.
  const pad=group(parent,s*.125,-.149,.087,-.052,.085*s,-.162*s)
  block(pad,cloth,.111,.013,.1,0,0,0,.005)
  block(pad,cloth,.112,.005,.062,0,.007,0,.002)
  axial(pad,m.graphite,.007,.004,-s*.041,.012,0).rotation.x=0
}

// Suited torso, neck roll and two wide red shoulder belts with bound edges.
export function harness(parent,m,suit){
  const shoulders=group(parent)
  shoulders.name='Driver harness'
  const cloth=suit.chest
  const shape=[[-.566,.159,.133,.095],[-.475,.174,.144,.102],[-.328,.186,.142,.094],
    [-.231,.194,.129,.092],[-.177,.179,.104,.094],[-.146,.146,.086,.093],[-.14,.094,.069,.089]]
  surface(shoulders,cloth,48,shape.length-1,(u,v,i,j)=>{
    const [y,w,d,z]=shape[j],a=tau*u
    const ridge=.003*sin(a*7+j*.7)+.0018*sin(a*12-j*.7)
    return [(w+ridge)*sin(a),y,z+(d+ridge)*cos(a)]
  })
  mesh(shoulders,new T.CylinderGeometry(.062,.079,.123,32),m.rubber,0,-.124,.069,-.35)
  mesh(shoulders,new T.CylinderGeometry(.081,.091,.042,32),cloth,0,-.141,.088,-.156)
  ring(shoulders,cloth,.077,.012,0,-.127,.086).rotation.x=1.39
  const strap=suit.webbing
  strap.side=T.DoubleSide
  for(const s of [-1,1]){
    shoulder(shoulders,s,cloth,m)
    const curve=new T.CatmullRomCurve3([
      [.055,-.512,-.053],[.073,-.393,-.061],[.086,-.27,-.052],
      [.11,-.174,-.013],[.105,-.141,.023],[.105,-.124,.086],[.103,-.131,.161],
      [.104,-.158,.229],[.106,-.181,.283],[.103,-.266,.352],[.096,-.379,.423],
    ].map(([x,y,z])=>new T.Vector3(s*x,y,z)))
    function belt(u,v,d=0){
      const p=curve.getPointAt(v)
      const a=2*u-1
      p.x+=a*.029
      p.y+=d-.006*a*s-.0015*a*a
      p.z-=.006*a*s
      return p.toArray()
    }
    surface(shoulders,strap,6,36,(u,v)=>belt(u,v))
    for(const u of [0,1])tube(shoulders,strap,.002,seq(36).map(v=>belt(u,v)),36,7)
    const lock=group(shoulders,.105*s,-.157,.217,-.419,0,-.064*s)
    for(const y of [-.023,0,.023])block(lock,m.metal,.069,.006,.007,0,0,y,.0018)
    for(const x of [-.033,.033])block(lock,m.graphite,.006,.007,.052,x,0,0,.002)
    block(lock,strap,.057,.009,.027,0,.002,.003,.0014,-.085)
  }
  block(shoulders,m.padded,.433,.518,.117,0,-.44,.244,.045,.112)
  batch(shoulders)
  return shoulders
}
