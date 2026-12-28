import {color,point,random} from './core.js'

// Canvas awnings on the two upper pull-offs on DN7C. Faces belong to
// the same breakable object as their frame. Stands below move separately.
export function makeStalls(w){
  for(const bay of w.control?.bays||[]){
    if(!bay.awning)continue
    if(bay.awning==='double'){
      stall(w,bay,-2.14,-.043,0xcac1a3,0x964832)
      stall(w,bay,1.66,.018,0xd7d6c6,0x404f5e)
    }else stall(w,bay,.48,-.115,0xe6e1d3,0x6a7268)
  }
}

function stall(w,bay,along,angle,linen,trim){
  const m=w.details,r=random(bay.s*125+Math.round(100*along))
  const centre=point(bay,9.23,0,along)
  centre.y=w.ground(centre.x,centre.z)
  const heading=bay.heading+angle
  const pose={...centre,heading}
  const place=(d,h,l)=>point(pose,d,h,l)
  const peg=(d,l)=>{
    const p=place(d,0,l)
    p.y=w.ground(p.x,p.z)-.036
    return p
  }
  const span=1.49+.12*r(),height=2.24+.084*r()
  const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,z])=>place(span*x,height,span*z))
  const peak=place(.058,3.187+.23*r(),-.046)
  const steel=0x817e78
  m.active=w.course?.box(centre,2*span,2*span,peak.y-centre.y,heading,'sign',38,828)
  for(const [i,a] of corners.entries()){
    const b=corners[(i+1)%4]
    const leg=a.clone().lerp(centre,.043)
    const foot=peg((i===0||i===3?-1:1)*span*.956,(i<2?-1:1)*span*.956)
    m.beam(foot,leg,.053,.054,steel)
    m.box(foot,.145,.154,.145,heading,0x484441)
    m.beam(a,b,.054,.084,steel)
    m.beam(a,peak,.049,.051,steel)
    const cross=a.clone().lerp(foot,.238)
    m.beam(cross,a.clone().lerp(b,.154),.037,.041,steel)
    m.beam(cross,a.clone().lerp(corners[(i+3)%4],.154),.037,.041,steel)
    const shade=.873+.098*r()
    const drop=(p,h)=>{const q=p.clone();q.y-=h;return q}
    const count=21
    let prev
    for(let k=0;k<=count;k++){
      const u=k/count,weight=4*u*(1-u)
      const ridge=weight*(.046+.014*Math.sin(37*u+i*7)+.008*Math.sin(115*u))
      const hem=drop(a.clone().lerp(b,u),ridge*.8)
      const mid=drop(hem.clone().lerp(peak,.51),.111*weight+ridge)
      const edge=drop(hem,.22+.013*Math.sin(k*1.77))
      const fold=drop(edge,.064)
      if(prev){
        const tint=color(linen,shade+.062*Math.sin(k*2.39))
        m.face(prev.mid,mid,peak,null,tint)
        m.face(prev.hem,hem,mid,prev.mid,tint)
        m.face(prev.edge,edge,hem,prev.hem,tint.multiplyScalar(.893))
        m.face(prev.fold,fold,edge,prev.edge,trim)
      }
      prev={hem,mid,edge,fold}
    }
    m.beam(a,peak,.023,.025,trim)
  }
  m.active=null
  // Folding trestle, crates, thermos flasks and jars of mountain honey.
  const table=peg(-.7,0),top=table.y+.835
  const at=(d,h,l)=>{const q=place(d,0,l);q.y=top+h;return q}
  m.active=w.course?.box(table,.78,2.1,1.16,heading,'wood',27,524)
  m.box(at(-.7,0,0),.78,.084,2.1,heading,0x765633)
  for(const z of [-.84,.84]){
    for(const dir of [-1,1])m.beam(peg(-.7-dir*.32,z),at(-.7+dir*.27,0,z),.075,.064,0x5c4834)
  }
  for(const z of [-.51,.21]){
    m.box(at(-.73,.135,z),.56,.161,.638,heading,0x614226)
    for(const h of [.11,.213])m.box(at(-1.02,h,z),.037,.067,.65,heading,0xb3935d)
    for(let n=0;n<4;n++){
      const p=z+.147*(n-1.5)
      const h=.125+.092*r()
      m.box(at(-.794,.214+h*.5,p),.119,h,.118,heading,n===1?0x68351a:0x9f4f1b)
      m.box(at(-.794,.219+h,p),.12,.025,.119,heading,0xb69551)
      m.box(at(-.855,.228+h*.48,p),.008,.063,.078,heading,0xdacc9b)
    }
  }
  m.box(at(-.59,.281,.781),.156,.473,.155,heading,trim)
  m.box(at(-.59,.552,.781),.133,.075,.133,heading,0xb8b3a5)
  m.active=null
}
