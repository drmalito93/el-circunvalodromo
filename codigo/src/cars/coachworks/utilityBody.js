import {competitionKit} from '../raid/equipment.js'
import {flares} from '../raid/wheels.js'
import {gateFinish} from '../raid/paint.js'
import {CatmullRomCurve3,Vector3} from 'three'
import {seq,pi,mix,smooth,clamp,outline,inset} from '../dacia1300/extSurface.js'
import {face,plate,repeater,transfer} from './hardware.js'

// The petrol single cab has a pressed steel tub welded to the side panels,
// a protected backlight and a drop tailgate. It is not the 1305 Drop Side.
function cargo(b,m,p,gate,e){
  const inner=m.arch,rail=m.steel
  const bulk=.482
  b.box(inner,[0,.82,bulk],[1.458,.386,.034],.013)
  // The competition tub has a genuine cut-out through both skins.
  const gap=p.rearArch[0]+.021,low=p.axle-gap,high=p.axle+gap
  const raised=.903
  const section=(x,w,a,d)=>{
    b.box(rail,[x,.659,(a+d)/2],[w,.052,d-a],.011)
    b.box(inner,[x,.684,(a+d)/2],[w,.026,d-a],.007)
  }
  if(p.raid){
    section(0,.99,.49,2.27)
    for(const s of [-1,1]){
      section(s*.609,.232,.49,low)
      section(s*.609,.232,high,2.27)
    }
  }else{
    b.box(rail,[0,.659,1.386],[1.48,.052,1.795],.021)
    b.box(inner,[0,.684,1.385],[1.437,.026,1.769],.011)
  }
  // Corrugated floor with visibly rolled rib ends and screw heads.
  for(let i=-9;i<=9;i++){
    const x=i*.072
    const strips=p.raid&&Math.abs(i)>6?[[.535,low],[high,2.224]]:[[.535,2.224]]
    for(const [a,d] of strips){
      const path=(u,v)=>{
        const t=Math.min(1,Math.min(v,1-v)*29)
        return [x+.0235*u,.696+smooth(t)*(.0092-.009*clamp((Math.abs(u)-.64)/.36)),mix(a,d,v)]
      }
      b.grid(inner,[-1,-.82,-.63,-.44,.44,.63,.82,1],[0,.01,.024,.047,.944,.979,.991,1],path)
      b.rod(rail,[x+.025,.697,a+.037],[x+.025,.697,d-.027],.0016,5)
    }
    b.box(inner,[x,.856,.502],[.035,.258,.011],.005)
    if(i%3===0)for(const z of [.621,2.148])b.cyl(rail,[x,.706,z],.005,.004,'y',8)
  }
  for(const s of [-1,1]){
    const stations=seq(31,.456,p.tail)
    const rim=(z,t,d)=>[s*(mix(p.ledge(z),.696,t)+d),p.belt(z),z]
    b.grid(inner,stations,3,(z,t)=>rim(z,t,0))
    const panels=p.raid?[[seq(9,.456,low),.683],[seq(15,low,high),raised],[seq(9,high,p.tail),.683]]:[[stations,.683]]
    for(const [range,h] of panels)b.grid(inner,range,8,(z,t)=>[s*(.696+.003*Math.sin(pi*t)),mix(h,p.belt(z),t),z])
    b.box(m.rubber,[s*.704,1.019,1.374],[.018,.012,1.78],.004)
    b.box(inner,[s*.684,.98,1.374],[.028,.051,1.78],.008)
    for(const z of [.565,.824,1.816,2.176]){
      b.box(inner,[s*.68,.833,z],[.034,.292,.061],.013)
      b.box(rail,[s*.668,.887,z],[.019,.026,.057],.004)
      b.line(m.trim,[[s*.665,.893,z-.02],[s*.647,.922,z-.023],[s*.647,.922,z+.023],[s*.665,.893,z+.02]],.0036,6,9)
    }
    // Hide the moving rear tyres in rolled pressings visible in the bed.
    const crown=p.raid?raised:.842
    if(p.raid){
      // A folded U, open underneath. The wheel liner closes its inner face.
      const bend=[[.676,-gap],[.851,-gap],[.879,.008-gap],[.897,.033-gap],[crown,.066-gap],
        [crown,gap-.066],[.897,gap-.033],[.879,gap-.008],[.851,gap],[.676,gap]]
      b.grid(inner,5,bend,(u,[y,d])=>[s*mix(.494,.703,u),y,p.axle+d])
      b.grid(inner,4,bend,(u,[y,d])=>[s*.494,mix(.68,y,u),p.axle+d])
    }else b.box(inner,[s*.618,(.67+crown)/2,p.axle],[.247,crown-.669,.776],.067)
    for(const dx of [.54,.595,.65]){
      b.box(inner,[s*dx,crown,p.axle],[.032,.013,.568],.006)
    }
    b.box(m.rubber,[s*.735,.794,2.255],[.132,.428,.079],.025)
    b.box(inner,[s*.671,.813,2.233],[.093,.393,.097],.014)
    b.rod(rail,[s*.586,1.013,.493],[s*.61,1.448,.43],.012,8)
    b.box(rail,[s*.586,1.032,.496],[.042,.05,.024],.008)
    for(const cx of [s*.111,s*.34,s*.542])b.rod(m.slats,[cx,1.061,.511],[cx,1.41,.456],.0078,7)
    for(const dx of [.487,.598]){
      b.cyl(m.trim,[s*dx,1.027,.509],.006,.007,'z',8)
    }
    const vent=(u,t,d=0)=>p.sideGlass(s,.226+.118*(s<0?u:1-u),.058+.235*t,d+.004)
    inset(b,m.slats,vent,.073,.19,4)
    for(const v of [.15,.37,.59,.81])b.rod(m.grille,vent(.063,v,.002),vent(.937,v,.002),.0032,6)
    // White transfers applied straight onto the paint.
    const key=(u,t,d=0)=>p.sideGlass(s,.171+.219*(s<0?u:1-u),.37+.121*t,d+.0015)
    b.grid(transfer(p.raid?'16V  4×4':'Pick Up',3.4,p.raid?e.accent:'#eeeeea'),4,4,key)
    if(e.roadTrim){
      const four=(u,t)=>{const z=2.032+.149*(s<0?u:1-u),y=.893+.063*t
        return [s*(p.sideWidth(z,y)+.0015),y,z]}
      b.grid(transfer('4x4',2.36),4,4,four)
    }
    const front=p.frontArch[0]-p.axle+.061,back=p.axle-p.rearArch[0]-.066
    if(!p.raid)for(const [a,bz] of [[front,p.door[0]-.019],[p.door[0]+.012,back]]){
      // Broad flat rubbing strip with a chamfer along both edges.
      const lift=[[-.031,-.001],[-.027,.009],[-.018,.013],[.018,.013],[.027,.009],[.031,-.001]]
      const mould=(z,[h,d])=>[s*(p.sideWidth(z,.508+h)+d),.508+h,z]
      b.grid(m.slats,seq(26,a,bz),lift,mould)
      for(const z of [a,bz])b.grid(m.slats,1,lift,(u,[h,d])=>mould(z,[h,d*u]))
    }
    const cap=p.sideWidth(.782,.771)
    b.cyl(m.rubber,[s*(cap+.004),.771,.782],.057,.011,'x',32)
    b.cyl(m.slats,[s*(cap+.016),.771,.782],.046,.021,'x',36)
    b.cyl(m.trim,[s*(cap+.027),.771,.782],.014,.005,'x',16)
    b.box(m.grille,[s*(cap+.031),.771,.782],[.003,.014,.003])
  }
  for(const t of [.06,.36,.66,.95]){
    const y=mix(1.055,1.411,t),z=mix(.511,.456,t)
    b.rod(m.slats,[-.6,y,z],[.6,y,z],.009,8)
  }
  b.line(m.slats,[[-.6,1.015,.509],[-.612,1.38,.447],[-.586,1.437,.441],[-.384,1.453,.44],
    [.384,1.453,.44],[.586,1.437,.441],[.612,1.38,.447],[.6,1.015,.509]],.013,9,47)
  b.box(inner,[0,1.019,.471],[1.436,.026,.057],.011)
  const tail=p.tail
  b.box(inner,[0,.511,tail-.056],[1.531,.24,.093],.012)
  b.box(inner,[0,.565,tail-.003],[1.29,.15,.025],.011)
  b.box(rail,[0,.622,tail-.025],[1.34,.042,.053],.009)
  for(const s of [-1,1]){
    b.box(inner,[s*.711,.789,tail-.05],[.16,.452,.083],.018)
    // One upright lamp per side, flush in the painted corner post. Four
    // moulded fields share a single lens: red, clear, amber and red.
    const lx=s*.721
    b.box(m.ivory,[lx,.79,tail-.012],[.158,.456,.05],.019)
    b.box(m.rubber,[lx,.756,tail+.006],[.143,.359,.034],.017)
    let base=.929
    for(const [lens,h] of [[m.brake,.094],[m.reverse,.086],[m.indicator,.078],[m.tail,.089]]){
      const y=base-h*.5
      base-=h
      const light=face(lx,y,tail+.031,.132,h-.002)
      b.box(lens,[lx,y,tail+.017],[.133,h-.001,.029],.007)
      inset(b,lens,light,.07,.07)
      for(const v of [.25,.5,.75])b.rod(lens,light(.045,v,.001),light(.955,v,.001),.001,5)
    }
    for(const y of [.905,.606])b.cyl(rail,[lx-s*.05,y,tail+.034],.0032,.004,'z',8)
    b.box(m.rubber,[s*.574,.578,tail],[.103,.089,.024],.008)
    b.box(m.reflex,[s*.574,.578,tail+.017],[.081,.067,.026],.011)
    b.box(m.slats,[s*.309,.587,tail+.033],[.071,.102,.097],.012)
    b.box(m.clear,[s*.273,.587,tail+.036],[.006,.071,.057],.003)
    b.cyl(rail,[s*.486,.645,tail+.021],.019,.175,'x',17)
    for(const dx of [-.064,.064]){
      b.box(rail,[s*.486+dx,.606,tail],[.026,.061,.024],.005)
      gate.box(m.arch,[s*.486+dx,.656,tail],[.025,.063,.029],.008)
      gate.cyl(m.trim,[s*.486+dx,.661,tail+.018],.005,.005,'z',7)
    }
    b.box(m.rubber,[s*.629,.968,tail+.009],[.034,.046,.054],.007)
    gate.box(m.trim,[s*.556,.971,tail+.023],[.187,.023,.027],.007)
    gate.cyl(m.chrome,[s*.502,.969,tail+.037],.01,.012,'z',10)
    gate.rod(rail,[s*.567,.961,tail+.011],[s*.661,.961,2.346],.006)
  }
  plate(b,m,1,.584,2.303,0,.495)
  // Stamped outer reveal, reinforced flange and corrugated inner panel.
  const gateFace=(u,v)=>{
    const rx=smooth((Math.min(u,1-u)-.028)*74)
    const ry=smooth((Math.min(v,1-v)-.172)*32)
    return [(u-.5)*1.251,.64+.374*v,tail+.001-.013*rx*ry]
  }
  const gateX=[0,.022,.028,.041,.045,.112,.278,.5,.722,.888,.955,.959,.972,.978,1]
  gate.grid(e.raid?gateFinish(e):m.ivory,gateX,seq(42),gateFace)
  gate.box(inner,[0,.831,tail-.029],[1.252,.362,.037],.008)
  gate.box(inner,[0,1.008,tail-.013],[1.258,.025,.052],.008)
  for(let j=-7;j<=7;j++)gate.box(inner,[j*.081,.825,tail-.05],[.049,.257,.012],.006)
  if(e.raid)return
  const title=e.id==='asistenta'?'ASISTENȚĂ':e.id==='bucegi'?'BUCEGI':'D  A  C  I  A'
  const road=e.roadTrim
  gate.grid(transfer(title,road?6.9:5.35,road?'#d6d8d4':e.accent,'900'),6,4,
    face(0,.837,tail-.0105,road?.69:.642,road?.1:.12))
  if(road)gate.grid(transfer('1.6i',2.5,'#d6d8d4'),3,3,face(.478,.754,tail-.0105,.105,.042))
}

// Late single-cab front panel, rectangular headlamps and over-rider.
function front(b,m,p,fore){
  // Lay out the slats and their reveal from one shared edge. The eyebrow
  // ends before the dipped beams and the narrow painted webs stay exposed.
  const wide=.361
  const smile=(x,v)=>mix(.63+.112*Math.abs(x/wide)**2.5,.769-.017*(x/wide)**2,v)
  const vent=(u,v,d=0)=>{const x=(1-2*u)*wide;return [x,smile(x,v),p.nose-.011-d]}
  inset(b,m.grille,vent,.04,.122,9,38)
  b.line(m.seals,outline(vent,.04,.122,.001,6,25),.0035,6,111,true)
  for(const v of [.208,.414,.623,.828]){
    const x=wide-.026
    b.grid(m.slats,25,5,(u,t)=>[x*(1-2*u),smile(x*(1-2*u),v)+.008*Math.cos(pi*t),p.nose-.014-.016*Math.sin(pi*t)])
  }
  for(const x of [-.206,-.128,-.046,.046,.128,.206])b.rod(m.slats,[x,smile(x,.03),p.nose-.017],[x,smile(x,.97),p.nose-.017],.004,6)
  const shield=(u,v)=>[(.5-u)*.056*Math.sqrt(.1+.90*Math.min(1,2.1*v)),.651+.075*v,p.nose-.039]
  b.grid(m.badge,11,11,shield)
  b.line(m.trim,outline(shield,.07,.07),.0025,6,46,true)
  for(const s of [-1,1]){
    const lens=(u,v,d=0)=>{
      const a=s>0?1-u:u
      // The inner end leans over the grille, the outer one falls away.
      const x=.402+.33*a+.03*Math.max(0,v)**1.6*(1-a)**3-.034*Math.max(0,v)**2.2*a**5
      const y=.651+.012*a+(.143-.012*a+.006*Math.sin(a*pi))*v-.026*v**3*(1-a)**9-.03*v**3*a**12
      return [s*x,y,p.nose-.008-.012*Math.sin(pi*u)*Math.sin(pi*v)-d]
    }
    const panel=(a,d)=>(u,v,l)=>lens(mix(a,d,u),v,l)
    const main=s>0?panel(.3,1):panel(0,.7),turn=s>0?panel(0,.284):panel(.716,1)
    // A shadowed recess behind the two units shows as a fine even gap.
    inset(b,m.grille,(u,v)=>lens(mix(-.013,1.013,u),mix(-.032,1.032,v),-.0035),.05,.13,7,22)
    inset(b,m.head,main,.062,.17,9,24)
    b.line(m.steel,outline(main,.062,.17,-.0005,6,20),.0021,6,96,true)
    // Clear turn signal with an amber bulb in a silvered bowl of its own.
    inset(b,m.trim,(u,v)=>turn(u,v,-.002),.1,.15,6)
    inset(b,m.position,(u,v)=>turn(mix(.055,.945,u),mix(.05,.95,v),.0015),.1,.15,8)
    repeater(b,m,p,s,-1.023,.786)
  }

  // Wrap the body-colour bumper around the wings and sweep the black
  // rubbing strip upwards at each corner.
  const u=[-1,-.988,-.968,-.944,-.91,-.848,-.773,-.534,-.327,0,.327,.534,.773,.848,.91,.944,.968,.988,1]
  const mould=(x,t,d=0)=>{
    const curve=smooth((Math.abs(x)-.828)/.172)
    return [x*(.778+.024*t),.354+.251*t+.031*x*x,p.nose-.078-.023*Math.sin(pi*t)+curve*.127-d]
  }
  fore.grid(m.ivory,u.slice().reverse(),15,(x,t)=>mould(x,t))
  // Fold the shell back to the front panel above and below the beam.
  // Leave the return attached when the lamp guard drops after impact.
  fore.grid(m.ivory,u.slice().reverse(),4,(x,v)=>{
    const [a,y,z]=mould(x,1)
    return [a*(1-.042*v),y+.008*v,mix(z,p.nose+.056,v)]
  })
  fore.grid(m.grille,u,3,(x,v)=>{
    const [a,y,z]=mould(x,0)
    return [a*(1-.087*v),y+.023*v,mix(z,p.nose+.064,v)]
  })
  fore.line(m.rubber,u.map(x=>mould(x,.954,.012)),.021,9,99)
  fore.line(m.steel,u.map(x=>mould(x,.925,.032)),.0022,6,99)
  fore.line(m.rubber,u.map(x=>mould(x,.07,.009)),.009,7,99)
  for(const s of [-1,1]){
    const fog=(u,v,d=0)=>{
      const a=s>0?1-u:u
      return [s*(.442+.208*a+.013*v),.397+.031*a+(.097-.02*a)*v,p.nose-.115-d+.006*a*a]
    }
    inset(fore,m.grille,(u,v)=>fog(mix(-.02,1.02,u),mix(-.055,1.055,v),-.002),.1,.2,5,14)
    inset(fore,m.fog,(u,v)=>fog(u,v,.003+.009*Math.sin(pi*u)*Math.sin(pi*v)),.105,.206,8,17)
    fore.box(m.slats,[s*.191,.427,p.nose-.11],[.344,.061,.018],.009)
    for(let i=0;i<9;i++)fore.box(m.grille,[s*(.034+.039*i),.427,p.nose-.12],[.006,.052,.007])
    fore.box(m.ivory,[s*.771,.506,p.nose+.186],[.079,.242,.334],.033)
    fore.box(m.rubber,[s*.793,.623,p.nose+.181],[.044,.039,.334],.011)
  }
  plate(fore,m,-1,.538,p.nose-.13,0,.497)
  fore.line(m.steel,[[-.413,.35,-2.208],[-.405,.398,-2.249],[-.382,.553,-2.248],[-.323,.617,-2.244],[0,.63,-2.245],
    [.323,.617,-2.244],[.382,.553,-2.248],[.405,.398,-2.249],[.413,.35,-2.208]],.018,9,59)
  fore.rod(m.slats,[-.396,.389,-2.24],[.396,.389,-2.24],.017,9)
}

export function papuc(b,m,p,hood,fore,aft,boot,e){
  if(p.raid){
    flares(b,m,p)
    competitionKit(b,m,p,hood,fore,aft,e)
  }
  cargo(b,m,p,boot,e)
  front(b,m,p,fore)
  // Three body-colour mouldings form the rear bumper of the 4x4. The black
  // strip along the top continues forward to the wheel opening.
  const start=p.axle+p.rearArch[0]+.018
  const corner=[[.8,start],[.812,start+.05],[.818,1.95],[.818,2.16],[.813,2.27],[.794,2.335],[.756,2.369],[.69,2.382],[.55,2.388]]
  const path=[...corner.map(([x,z])=>[-x,z]),[0,2.392],...corner.slice().reverse()]
  const curve=new CatmullRomCurve3(path.map(([x,z])=>new Vector3(x,0,z)))
  const rows=seq(96)
  const shell=(t,h,d)=>{
    const a=curve.getPoint(t),n=curve.getTangent(t)
    return [a.x-n.z*d,h,a.z+n.x*d]
  }
  const section=[[.547,-.052],[.545,-.012],[.531,.004],[.486,.013],[.421,.014],[.367,.004],[.341,-.016],[.334,-.061]]
  aft.grid(m.ivory,rows,section,(t,[h,d])=>shell(t,h,d))
  for(const t of [0,1])aft.grid(m.ivory,1,section,(u,[h,d])=>shell(t,h,mix(d,-.055,u)))
  const strip=[[.553,-.05],[.555,.004],[.549,.017],[.537,.021],[.519,.021],[.51,.016],[.507,.005]]
  aft.grid(m.slats,rows,strip,(t,[h,d])=>shell(t,h,d))
  for(const s of [-1,1]){
    aft.line(m.seals,section.slice(1,-1).map(([h,d])=>[s*.586,h,2.387+d+.0005]),.0028,5,14)
    for(const x of [.182,.468])aft.cyl(m.trim,[s*x,.438,2.406],.007,.004,'z',9)
  }
}
