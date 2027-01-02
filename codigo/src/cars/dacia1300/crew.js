import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {batch,clamp,smooth,seq,tau,pi,mix} from './extSurface.js'
import {steeringRatio} from '../../physics.js'
import {gate,steeringGrip,hydraulicAngle} from './movements.js'
import {own} from '../../variant.js'

const V=T.Vector3,up=new V(0,1,0),right=new V(1,0,0)
const center=new V(-.35,1.016,-.195)
const tilt=-.505,radius=.188
const ecru=0xe5ddd0,red=0x9e2015,blue=0x223c65,black=0x0d0e10
const palettes=new Map()

// Each moving limb has one draw. Keep the material response of rivets,
// leather, cloth and lacquer distinct, even behind reflective glass.
function dye(color,roughness=.74,metalness=0){
  const key=color+' '+roughness+' '+metalness
  if(!palettes.has(key))palettes.set(key,new T.MeshStandardMaterial({color,roughness,metalness}))
  return palettes.get(key)
}
function combine(b,mat){
  const parts=b.finish(),all=[]
  for(const item of parts.children){
    const m=item.material,g=item.geometry
    const n=g.attributes.position.count
    const dye=new T.BufferAttribute(new Float32Array(3*n),3)
    const surface=new T.BufferAttribute(new Float32Array(2*n),2)
    for(let i=0;i<n;i++){
      dye.setXYZ(i,m.color.r,m.color.g,m.color.b)
      surface.setXY(i,m.roughness,m.metalness)
    }
    g.setAttribute('color',dye)
    g.setAttribute('uv',surface)
    all.push(g)
  }
  const geo=mergeGeometries(all)
  for(const g of all)g.dispose()
  const o=new T.Mesh(geo,mat)
  o.name=parts.name
  o.receiveShadow=true
  return o
}

function cloth(){
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,envMapIntensity:.51})
  mat.defines={USE_UV:1}
  mat.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=vUv.x;')
      .replace('#include <metalnessmap_fragment>','float metalnessFactor=vUv.y;')
      .replace('#include <opaque_fragment>',`
        float light=mix(.81,.64,smoothstep(.35,.8,vUv.x));
        outgoingLight*=light;
        #include <opaque_fragment>
      `)
  }
  mat.customProgramCacheKey=()=>'Cabin cloth and enamel'
  return mat
}

const leather=dye(black,.48),buckle=dye(0x9d9a8b,.31,.79),tape=dye(0x373231,.67)
function helmet(co,mat){
  const b=batch(co?'Navigator helmet':'Driver helmet')
  const stripe=dye(co?blue:red,.26),edge=dye(co?red:blue,.31)
  const shell=dye(co?0xe1e2d9:0xf3ebd5,.244)
  // Measured in the head frame. Rear crown, brow, cheek and chin all have
  // a different profile. The front opening follows the visor seal.
  const stations=[
    [-.124,.074,.037,-.128],[-.118,.096,.071,-.145],[-.082,.112,.116,-.151],
    [-.04,.119,.131,-.139],[.032,.121,.136,-.134],[.073,.108,.122,-.126],
    [.105,.079,.095,-.096],[.12,.053,.069,-.066],[.13,.002,.003,-.002]
  ]
  function surface(a,k,d=0){
    const [y,r,back,front]=stations[k]
    const x=(r+d)*Math.sin(a),z=Math.cos(a)
    return [x,y,z*((z>0?back:-front)+d)]
  }
  const curve=seq(42,-pi,pi)
  // In Bogotá both helmets carry the flag: red, blue and yellow from the chin up.
  if(own)for(const [color,from,to] of [[0xc8102e,0,3],[0x0b3a97,3,4],[0xfcc80a,4,8]])
    b.grid(dye(color,.25),curve,seq(to-from,from,to).map(Math.round),surface)
  else b.grid(shell,curve,stations.map((_,i)=>i),surface)
  const trim=dye(0x181819,.37)
  b.line(trim,curve.map(a=>surface(a,0,.002)),.006,5,45)
  // Narrow racing stripes turn over the crown and taper down the nape.
  const pin=(x,k,front)=>{
    const [y,r,back,nose]=stations[k]
    const breathing=Math.sqrt(Math.max(0,1-(x/r)**2))
    return [x,y,(front?nose-.002:back+.002)*breathing]
  }
  for(const side of [-1,1]){
    if(!own)for(const [color,start,width] of [[stripe,.004,.014],[edge,.022,.003]]){
      const ids=[0,1,2,3,4,5,6,7,8,9,10,11,12]
      b.grid(color,3,ids,(u,t)=>{
        const x=side*(start+u*width)
        if(t===8)return [x,.132-x*x*3,0]
        return pin(x,t<8?t:16-t,t>8)
      })
    }
    b.cyl(trim,[.12*side,.004,-.016],.018,.006,'x',18)
    b.cyl(buckle,[.124*side,.004,-.016],.009,.004,'x',12)
    b.box(leather,[side*.126,.004,-.016],[.003,.002,.012])
    b.cyl(buckle,[.112*side,-.055,-.023],.004,.016,'x',8)
  }
  const visor=(a,v,d=0)=>{
    const y=mix(-.052,.051,v)+.009*Math.cos(a)-.009*Math.abs(Math.sin(a))
    const curve=1-.054*((v-.49)*2)**2
    return [(.125+d)*Math.sin(a)*curve,y,-(.155+d)*Math.cos(a)*curve-.012]
  }
  const arcs=seq(30,-1.47,1.47)
  b.grid(dye(0x171b1e,.108,.51),arcs,10,(a,v)=>visor(a,v))
  for(const j of [0,1])b.line(leather,arcs.map(a=>visor(a,j,.002)),.006,6,32)
  for(const i of [-2,-1,0,1,2]){
    b.box(leather,[i*.015,-.084,-.151+i*i*.0015],[.009,.019,.005],.002,[0,-i*.122,0])
  }
  if(own)return combine(b,mat)
  b.box(tape,[0,-.045,.133],[.095,.019,.005],.002)
  for(let i=-1;i<=1;i++)b.box(dye([blue,0xe5b742,red][i+1]),[i*.017,-.045,.137],[.016,.01,.003])
  return combine(b,mat)
}

function suits(mat){
  const b=batch('Harnesses and road book'),strap=dye(0xaa2116,.65)
  for(const s of [-1,1]){
    const x=.35*s
    const cloth=dye(s>0?0x2a3644:0x353c44)
    const heights=[[.682,.166,.126,.048],[.745,.179,.124,.044],[.91,.191,.132,.066],
      [.993,.205,.117,.075],[1.028,.187,.109,.081],[1.048,.135,.091,.088],[1.061,.071,.066,.094]]
    b.grid(cloth,seq(20,0,tau),heights.map((_,i)=>i),(a,i)=>{
      const [y,w,r,z]=heights[i]
      return [x+Math.sin(a)*w,y,z+Math.cos(a)*r]
    })
    b.cyl(leather,[x,1.069,.074],.073,.118,'y',18,.08)
    b.cyl(dye(ecru),[x,1.054,.082],.077,.019,'y',18,.085)
    for(const side of [-1,1]){
      const arm=x+side*.176
      b.blob(cloth,[arm,.994,.066],[.068,.06,.073],[.03,0,side*.4],13)
      const route=[[.109,1.042,.305],[.097,1.061,.145],[.095,1.061,.063],[.098,1.045,-.012],
        [.096,.979,-.06],[.074,.89,-.075],[.052,.784,-.068],[.028,.735,-.069]]
      b.grid(strap,2,route.map((_,i)=>i),(u,i)=>{
        const [offset,y,z]=route[i]
        return [x+offset*side+(u-.5)*.047,y,z]
      })
      b.box(buckle,[x+side*.077,.91,-.071],[.055,.052,.016],.004,[0,0,-.14*side])
      b.box(strap,[x+side*.077,.91,-.082],[.042,.03,.004])
    }
    b.cyl(buckle,[x,.736,-.069],.032,.027,'z',14)
    b.cyl(leather,[x,.736,-.085],.021,.009,'z',12)
  }
  b.box(dye(0x494740),[.343,.912,-.183],[.254,.306,.02],.006,[-.62,0,0])
  b.box(dye(0xe4ddbb),[.343,.921,-.172],[.242,.288,.012],.003,[-.62,0,0])
  for(let j=0;j<12;j++){
    const t=j*.021-.113
    b.box(tape,[.333,.923+t*.814,-.163-t*.581],[j%3===0?.146:.195,.003,.003])
    b.cyl(buckle,[.224,.923+t*.814,-.163-t*.581],.007,.019,'x',8)
  }
  for(const s of [-1,1]){
    const elbow=[.35+s*.217,.807,.041]
    const hand=[.343+s*.118,.889,-.147]
    b.line(dye(0x2a3644),[[.35+s*.171,1.014,.06],elbow,hand],.052,9,18)
    b.blob(leather,hand,[.042,.052,.031],[-.45,.12,0])
  }
  return combine(b,mat)
}

function rim(mat,raid){
  const b=batch('Steering rim')
  b.add(leather,new T.TorusGeometry(radius,raid?.0152:.0092,8,56))
  b.cyl(leather,[0,0,0],.041,.051,'z',24)
  b.cyl(buckle,[0,0,.03],.031,.008,'z',24)
  b.cyl(leather,[0,0,.037],.027,.007,'z',24)
  if(raid){
    b.add(dye(0xfab425),new T.TorusGeometry(radius,.0158,9,7,.13).rotateZ(pi/2-.065))
    const alloy=dye(0x28282a,.36,.33)
    for(const a of [-.088,-pi+.088,-pi/2]){
      const at=(d,z)=>[d*Math.cos(a),d*Math.sin(a),z]
      b.box(alloy,at(.111,.003),[.159,.041,.008],.003,[0,0,a])
      for(const d of [.073,.106,.139])b.cyl(leather,at(d,.003),.011,.009,'z',10)
    }
    return combine(b,mat)
  }
  const steel=dye(0xbab9af,.28,.71)
  for(const s of [-1,1]){
    const a=pi*.177
    b.box(steel,[s*.101*Math.cos(a),-.101*Math.sin(a),.008],[.167,.025,.004],.002,[0,0,-s*a])
    for(let i=0;i<5;i++){
      const d=.057+i*.026
      b.cyl(leather,[s*d*Math.cos(a),-d*Math.sin(a),.008],.0078,.007,'z',10)
    }
  }
  return combine(b,mat)
}

// Feed the wheel between the hands on long lock. Their release phases
// alternate so one hand always has purchase, including when unwinding.
const feed={}
export function grip(angle,side,hand,otherHand){
  const {free,polar}=steeringGrip(angle,side,feed,otherHand)
  const r=radius+.012*free
  hand.set(r*Math.cos(polar),r*Math.sin(polar),.052*free).applyAxisAngle(right,tilt).add(center)
  return free
}

// Two segment elbow solve with a pole on the door or next to the lever.
// Orient each tapered sleeve from its shoulder down its own long axis.
function sleeve(side,upper,mat){
  const b=batch((side<0?'Left ':'Right ')+(upper?'sleeve':'forearm'))
  const cotton=dye(0x2d3747)
  const r=upper?.057:.048
  const stripes=upper?[[.167,ecru,.059],[.246,red,.031]]:[[.81,ecru,.037],[.846,red,.041]]
  const rows=upper?[[0,1.08],[.14,1.11],[.31,1.035],[.53,.929],[.78,1.02],[.88,.93],[1,.85]]:
    [[0,1.07],[.13,1.04],[.29,1.09],[.43,.97],[.48,1.03],[.63,.93],[.76,.92],[.92,.74],[1,.72]]
  b.grid(cotton,seq(12,0,tau),rows.map((_,i)=>i),(a,i)=>{
    const [y,scale]=rows[i],fold=.94+.085*Math.sin(a*4+7*y)+.037*Math.sin(a*5-15*y)
    return [Math.sin(a)*r*scale*fold,y,Math.cos(a)*r*scale]
  })
  for(const [t,col,size] of stripes)b.cyl(dye(col),[0,t,0],r*(upper?1.12:.9),size,'y',14)
  if(upper)b.blob(cotton,[0,.99,0],[.052,.23,.053])
  else b.cyl(leather,[0,.92,0],.039,.111,'y',12,.043)
  return combine(b,mat)
}

function glove(side,mat){
  const b=batch(side<0?'Left glove':'Right glove')
  b.blob(leather,[0,0,.019],[.035,.051,.028],null,14)
  b.blob(tape,[0,0,.04],[.028,.036,.009])
  b.box(dye(ecru),[0,-.013,.051],[.032,.006,.003])
  b.line(leather,[[-side*.015,-.029,.023],[-side*.037,-.009,.013],[-side*.033,.008,-.01]],.014,7,9)
  for(let i=0;i<4;i++){
    const y=.032-.018*i
    b.line(leather,[[.012*side,y,.029],[.028*side,y,.013],[.017*side,y,-.021],[-.008*side,y,-.022]],.0095,6,9)
  }
  return combine(b,mat)
}

function competitionBrake(mat){
  const b=batch('Hydraulic brake')
  b.box(buckle,[0,.134,0],[.026,.268,.027],.005)
  b.cyl(leather,[0,.313,0],.02,.148,'y',14)
  b.cyl(dye(red),[0,.385,0],.021,.014,'y',14)
  const lever=combine(b,mat)
  lever.position.set(-.034,.529,.03)
  return lever
}

function arm(parent,side,mat){
  const upper=sleeve(side,true,mat),lower=sleeve(side,false,mat),palm=glove(side,mat)
  parent.add(upper,lower,palm)
  const shoulder=new V(-.35+.186*side,.996,.069)
  const elbow=new V(),axis=new V(),hand=new V(),end=new V(),vector=new V()
  const stick=new V()
  function place(o,a,b){
    vector.subVectors(b,a)
    o.position.copy(a)
    o.scale.y=vector.length()
    o.quaternion.setFromUnitVectors(up,vector.normalize())
  }
  return (angle,motion)=>{
    const loose=grip(angle,side,hand,Math.max(motion.change,motion.brake))
    const lever=side>0?Math.max(motion.change,motion.brake):0
    if(lever>0){
      stick.set(motion.horizontal*.028,.817,-.099+motion.longitudinal*.032)
      hand.lerp(stick,motion.change)
      if(motion.lever){
        stick.set(0,.315,0).applyQuaternion(motion.lever.quaternion).add(motion.lever.position)
      }else stick.set(-.056,.733,.004)
      hand.lerp(stick,motion.brake)
    }
    const polar=Math.atan2(hand.y-center.y,side*(hand.x-center.x))
    palm.position.copy(hand)
    palm.rotation.set(tilt*(1-lever),-side*(.21*loose+lever*.99),side*polar*(1-lever),'XZY')
    end.copy(hand)
    end.x+=side*.019
    end.y-=.036
    end.z+=.039
    axis.subVectors(end,shoulder)
    const reach=axis.length()
    axis.normalize()
    const mid=.5*(reach+(.269**2-.253**2)/Math.max(reach,.01))
    const depth=Math.sqrt(Math.max(.0001,.269**2-mid*mid))
    elbow.set(side*.28,-1,.37)
    elbow.addScaledVector(axis,-elbow.dot(axis)).normalize().multiplyScalar(depth)
    elbow.add(shoulder).addScaledVector(axis,mid)
    place(upper,shoulder,elbow)
    place(lower,elbow,end)
  }
}

export function fitCrew(shell,raid=false){
  const mat=cloth()
  const crew=new T.Group(),column=new T.Group(),wheel=rim(mat,raid)
  crew.name='Rally crew'
  column.name='Column axis'
  column.position.copy(center)
  column.rotation.x=tilt
  column.add(wheel)
  const heads=[helmet(false,mat),helmet(true,mat)]
  crew.add(suits(mat),...heads)
  const arms=[arm(crew,-1,mat),arm(crew,1,mat)]
  shell.add(column,crew)
  const motion={}
  if(raid){
    motion.lever=competitionBrake(mat)
    shell.add(motion.lever)
  }
  return view=>{
    const {steer=0,steeringAngle=steer*steeringRatio,
      time=0,speed=0,roll=0,pitch=0,heave=0,lateral=0,forward=0,shakeSpeed=0,
      turnRate=0,occupied=true}=view
    crew.visible=occupied
    wheel.rotation.z=-steeringAngle
    if(motion.lever||occupied)gate(view,motion)
    if(motion.lever)motion.lever.rotation.x=hydraulicAngle(motion.brake)
    if(!occupied)return
    for(const apply of arms)apply(steeringAngle,motion)
    const lean=T.MathUtils.clamp(lateral*.0039+roll*.17,-.038,.038)
    const nod=T.MathUtils.clamp(forward*.0033,-.03,.024)
    const bounce=T.MathUtils.clamp(.012*shakeSpeed+.53*heave,-.013,.016)
    const look=T.MathUtils.clamp(steer*.68+turnRate*.19,-.49,.49)
    const reading=smooth((Math.sin(time*1.98+.46)+.34)*1.32)*(1-.66*smooth(Math.abs(turnRate)))
    const glance=.025*Math.sin(time*2.7)*clamp(speed/20)
    const driver=heads[0],nav=heads[1]
    driver.position.set(-.35-lean,1.174-bounce,.058+nod)
    driver.rotation.set(-.074+pitch*.7+nod,-look+glance,lean*2.4,'YXZ')
    nav.position.set(.35-lean*.77,1.17-bounce*.78-reading*.012,.069+nod-.043*reading)
    nav.rotation.set(-.08-.53*reading+pitch,.07-.24*look+.038*Math.cos(time*2),lean*1.69,'YXZ')
  }
}
