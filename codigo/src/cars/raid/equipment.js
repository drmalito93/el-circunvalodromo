import {roundLamp} from '../coachworks/hardware.js'
import {mix,seq,pi} from '../dacia1300/extSurface.js'

const sides=[-1,1]
function bar(b,m,e){
  // Aim points are at the apex of each convex lens after the nose is
  // formed. The headlight rig and bloom both read this same array.
  const z=-2.281
  b.box(m.steel,[0,.639,-2.244],[.755,.013,.067],.004)
  for(const [x,y] of e.headlights.slice(2)){
    const outer=Math.abs(x)>.2
    b.cyl(m.rubber,[x,y,z+.035],.065,.047,'z',24,.085)
    b.cyl(m.slats,[x,y,z+.06],.033,.026,'z',24,.065)
    b.cyl(m.steel,[x,y,z+.072],.018,.012,'z',16)
    b.line(m.rubber,[[x,y,z+.076],[x,y-.025,z+.09],[x,.634,-2.2],[x,.616,-2.169]],.004,6,12)
    b.box(m.steel,[x,.651,-2.237],[.048,.042,.044],.004)
    b.cyl(m.trim,[x,.65,-2.237],.009,.063,'x',6)
    b.cyl(m.trim,[x,.646,-2.266],.006,.023,'y',6)
    roundLamp(b,m,x,y,z,.074,!outer,.008)
    for(const i of [-1,1])
      b.box(m.steel,[x+i*.083,y,z+.022],[.007,.014,.025],.002)
  }
  for(const s of sides)b.rod(m.steel,[s*.318,.64,-2.238],[s*.282,.567,-2.182],.015,8)
}

function noseGuard(b,m){
  const edge=[[-2.253,.392,.413],[-2.256,.367,.413],[-2.241,.341,.416],[-2.044,.242,.452],
    [-1.968,.213,.464],[-1.85,.204,.464],[-1.325,.204,.372],[-1.268,.213,.353]]
  const section=(u,[z,y,w])=>[u*w,y+.009*u**8,z]
  b.grid(m.trim,seq(18,1,-1),edge,section)
  for(const s of sides){
    b.grid(m.steel,edge,1,(k,t)=>{
      const [x,y,z]=section(s,k)
      return [x-.017*s*t,y+.036*t,z+.007*t]
    })
    for(const x of [.196,.364]){
      b.cyl(m.steel,[s*x,.369,-2.256],.012,.013,'z',10)
      b.cyl(m.trim,[s*x,.369,-2.263],.006,.008,'z',6)
    }
    for(const x of [.079,.263]){
      const channel=edge.slice(2,-1)
      b.grid(m.steel,[-.015,-.007,.007,.015],channel,(d,[z,y])=>[s*x+d,y-.002,z-.002])
    }
    b.rod(m.steel,[s*.324,.208,-1.785],[s*.441,.381,-1.785],.025,8)
    b.rod(m.steel,[s*.34,.223,-1.306],[s*.443,.367,-1.306],.025,8)
  }
  for(const x of [-.092,-.041,.01,.061,.112])
    b.box(m.grille,[x,.369,-2.258],[.035,.013,.005],.002)
  // Soft shackle passes through the left slot and folds under gravity.
  b.box(m.steel,[-.467,.406,-2.199],[.08,.034,.048],.006)
  b.line(m.red,[[-.492,.405,-2.199],[-.493,.396,-2.248],[-.481,.347,-2.271],
    [-.459,.314,-2.267],[-.435,.338,-2.268],[-.444,.394,-2.24],[-.442,.405,-2.2]],.0125,8,21)
  b.box(m.rubber,[-.463,.403,-2.223],[.069,.026,.031],.006)
}

function rearEye(b,m){
  b.rod(m.steel,[.45,.444,2.214],[.446,.32,2.336],.021,10)
  b.box(m.steel,[.446,.321,2.332],[.071,.036,.102],.006)
  b.cyl(m.trim,[.448,.314,2.374],.012,.091,'x',6)
  b.line(m.red,[[.419,.314,2.374],[.414,.284,2.388],[.414,.253,2.392],[.446,.243,2.394],
    [.479,.253,2.392],[.478,.284,2.388],[.476,.314,2.374]],.01,8,19)
}

// Fasteners at the rear edge move with the forward-hinged panel. The
// slope comes from the actual bonnet, including its pressed shoulders.
export function bonnetPins(b,m,p){
  for(const s of sides){
    const x=s*.511,z=-1.263,y=p.top(z,x)
    b.cyl(m.rubber,[x,y+.003,z],.034,.009,'y',21)
    b.cyl(m.trim,[x,y+.007,z],.031,.006,'y',24)
    b.cyl(m.steel,[x,y+.011,z],.01,.018,'y',12)
    b.line(m.trim,[[x-.014,y+.018,z],[x+.016,y+.018,z],[x+.038,y+.016,z-.006],
      [x+.032,y+.015,z-.013],[x+.001,y+.016,z-.005],[x-.014,y+.016,z-.006]],.0019,4,14)
    for(const d of sides)b.cyl(m.steel,[x,y+.011,z+d*.022],.003,.003,'y',6)
    const points=seq(16).map(t=>{
      const a=s*(.492+.116*t),d=z-.051*Math.sin(pi*t)+.073*t
      return [a,p.top(d,a)+.005+.012*(1-t)**3,d]
    })
    b.line(m.steel,points,.0015,4,18)
    b.cyl(m.trim,points.at(-1),.006,.011,'y',8)
  }
}

function airScoop(b,m,p){
  const section=[[-.206,0],[-.188,.673],[-.171,.891],[-.148,.959],[0,1],[.148,.959],[.171,.891],[.188,.673],[.206,0]]
  const mouth=-.218
  const pt=([x,h],t)=>{
    const z=mix(mouth,.091,t)
    const [a,y,d]=p.roof(z,x/.6264)
    return [a,y+.003+h*.068*(1-t**1.45),d-.01*h*(1-t)]
  }
  b.grid(m.ivory,section,seq(12),pt)
  b.grid(m.grille,section,3,([x,h],t)=>pt([x,h*t],.009))
  b.line(m.steel,section.map(k=>pt(k,0)),.003,6,18)
  for(const s of sides){
    b.rod(m.steel,pt([s*.104,0],0),pt([s*.104,.976],0),.005,6)
    b.rod(m.rubber,pt([s*.206,0],0),pt([s*.206,0],1),.004,5)
  }
}

export function competitionKit(body,m,p,hood,fore,aft,e){
  bar(fore,m,e)
  noseGuard(fore,m)
  bonnetPins(hood,m,p)
  airScoop(body,m,p)
  rearEye(aft,m)
}
