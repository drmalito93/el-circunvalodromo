import {seq,pi,mix,outline,inset} from '../dacia1300/extSurface.js'
import {face,plate,numberScript,roundLamp,rail,lettering,louvres,repeater,indicator} from './hardware.js'
import {papuc} from './utilityBody.js'

function crest(b,m,y,z,w){
  const pt=(u,t,d=0)=>[(.5-u)*w*Math.sqrt(.12+.88*Math.min(1,t*2)),y+w*1.17*(t-.5),z-d]
  b.grid(m.badge,13,16,pt)
  b.line(m.trim,outline(pt,.05,.083,.001,4,11),.0025,6,54,true)
}

const eyes={
  sport:{r:.0705,y:.639,outer:.61,inner:.439},
  eleven:{outer:[.521,.623,.087,.017],inner:[.246,.603,.074,.0145]}
}
function fourEyes(b,m,p){
  for(const s of [-1,1]){
    if(p.sport){
      const e=eyes.sport
      roundLamp(b,m,e.outer*s,e.y,p.nose-.009,e.r,true,0)
      roundLamp(b,m,e.inner*s,e.y,p.nose-.009,e.r,false,0)
    }else{
      const [x,y,r,w]=eyes.eleven.outer,[x2,y2,r2,w2]=eyes.eleven.inner
      roundLamp(b,m,x*s,y,p.nose-.012,r,true,w)
      roundLamp(b,m,x2*s,y2,p.nose-.014,r2,false,w2)
    }
  }
}

// Moulded black panel either side of the grille with a dished hole for each
// lamp. Every cell runs from its hole out to the edge of the moulding, so
// the glass is set back behind real openings.
function lampPanel(b,m,p,s,z){
  const e=eyes.sport,foot=.529,brow=x=>p.top(p.nose,Math.min(Math.abs(x),.63))-.013
  const mid=(e.outer+e.inner)/2,hole=e.r+.0045
  const cell=(cx,x0,x1,round)=>{
    const top=.756
    const reach=a=>{
      const c=Math.cos(a),q=Math.sin(a)
      const k=Math.min(c>0?(x1-cx)/c:c<0?(x0-cx)/c:9,q>0?(top-e.y)/q:q<0?(foot-e.y)/q:9)
      const x=cx+c*k,y=e.y+q*k
      for(const [r,oy] of round?[[.052,top-.052],[.036,foot+.036]]:[]){
        const ox=x1-r
        if(x>ox&&(oy>e.y?y>oy:y<oy)){
          const u=cx-ox,v=e.y-oy,h=u*c+v*q
          return -h+Math.sqrt(Math.max(0,h*h-u*u-v*v+r*r))
        }
      }
      return k
    }
    const corners=[[x0,foot],[x1,foot],[x0,top],[x1,top]].map(([x,y])=>(Math.atan2(y-e.y,x-cx)+2*pi)%(2*pi))
    const turn=[...new Set([...seq(56,0,2*pi),...corners])].sort((a,b)=>a-b)
    const point=(a,t,d)=>{
      const k=mix(hole,reach(a),t),x=cx+Math.cos(a)*k,y=e.y+Math.sin(a)*k
      const lift=y>e.y?(y-e.y)/(top-e.y)*t*(brow(x)-top):0
      return [s*x,y+lift,z-d]
    }
    const face=[[0,-.024],[.001,-.009],[.02,-.0025],[.06,0],[.3,0],[.6,0],[.88,0],[1,0]]
    b.grid(m.slats,turn,face,(a,[t,d])=>point(a,t,d))
    // Folded return at the outside and along the top and foot.
    b.grid(m.slats,turn,[0,-.006,-.03],(a,d)=>{
      const q=point(a,1,d)
      return [q[0],q[1]+(d<-.01?(e.y-q[1])*.02:0),q[2]]
    })
  }
  cell(e.outer,mid,.712,true)
  cell(e.inner,.351,mid,false)
}

function sport(b,m,p,hood,fore,aft,boot){
  // The black moulding has three parts. Its centre stands a little proud,
  // with five broad slats and the painted panel visible through the gaps.
  const face0=p.nose-.034,brow=x=>p.top(p.nose,x)-.013
  const well=(u,v)=>[(.5-u)*.71,mix(.531,brow(0)-.004,v),p.nose-.0035]
  b.grid(m.grille,24,9,well)
  for(const s of [-1,1]){
    lampPanel(b,m,p,s,face0)
    b.box(m.ivory,[s*.317,.642,p.nose-.009],[.034,.17,.008],.002)
    b.box(m.slats,[s*.348,.6415,face0-.004],[.016,.226,.034],.005)
  }
  for(const s of [-1,1])b.box(m.ivory,[s*.152,.736,p.nose-.009],[.3,.011,.008],.002)
  for(let i=0;i<5;i++){
    const y=.5475+.0445*i
    b.box(m.slats,[0,y,face0-.008],[.694,i===4?.029:.0255,.024],.006,[-.11,0,0])
  }
  b.box(m.slats,[0,.541,face0-.003],[.7,.022,.03],.006)
  b.box(m.slats,[0,brow(0)-.009,face0-.003],[.7,.018,.03],.006)
  for(const x of [-.171,0,.171])b.box(m.slats,[x,.641,face0+.004],[.011,.2,.012],.002)
  crest(b,m,.668,face0-.024,.05)
  fourEyes(b,m,p)
  for(const s of [-1,1]){
    for(const [x,y] of [[.381,.737],[.525,.541],[.682,.561]])b.cyl(m.steel,[s*x,y,face0-.001],.0035,.003,'z',8)
    // Indicators sit in windows cut through the chrome blade.
    indicator(fore,m,s,.602,.478,p.nose-.09,.157,.044)
    fore.box(m.rubber,[s*.402,.474,p.nose-.099],[.163,.05,.036],.012)
    louvres(b,m,s*.42,.383,p.nose-.004,2,.079,.012,.02)
    repeater(b,m,p,s,-1.588,.588)
    repeater(b,m,p,s,1.842,.642,m.tail)
    // Amber and clear above, full-width red below, set into the painted
    // rear panel with a narrow black surround.
    const x=s*.531,z=p.tail+.012,y=.676
    b.box(m.rubber,[x,y,z],[.343,.203,.063],.014)
    b.box(m.garnet,[x,y,z+.029],[.33,.19,.018],.008)
    b.box(m.reverse,[x-s*.09,y+.05,z+.042],[.143,.083,.022],.007)
    b.box(m.indicator,[x+s*.074,y+.05,z+.042],[.177,.083,.024],.008)
    b.box(m.brake,[x+s*.081,y-.045,z+.042],[.162,.092,.026],.008)
    b.box(m.tail,[x-s*.081,y-.045,z+.042],[.16,.092,.026],.008)
    b.box(m.reflex,[x+s*.105,y-.048,z+.056],[.095,.058,.005],.0025)
    b.box(m.rubber,[x,y+.005,z+.05],[.33,.007,.012],.002)
    for(const i of [-1,1])for(const v of [-.045,.05])
      b.cyl(m.steel,[x+s*i*.145,y+v,z+.056],.004,.003,'z',8)
  }
  // Moulded rubber lip on the trailing edge. Its ends fold down over the
  // corners of the lid, beside the two name plates.
  const half=.652
  const lip=[[-.115,.001],[-.05,.021],[-.004,.043],[.029,.052],[.04,.047],[.04,.012],[.03,-.012],[.006,-.022]]
  const ridge=(x,[dz,h])=>[x,p.top(p.tail+Math.min(0,dz),x)+h,p.tail+dz]
  boot.grid(m.rubber,seq(41,-half,half),lip,ridge)
  for(const s of [-1,1]){
    boot.grid(m.rubber,3,lip,(t,q)=>{
      const [x,y,z]=ridge(s*half,q)
      return [x-s*.004*t,mix(y,p.top(p.tail,x)-.02,t),z]
    })
    boot.box(m.rubber,[s*(half-.017),.829,p.tail+.017],[.037,.121,.036],.011)
  }
  lettering(boot,m,'DACIA 1410',-.476,.824,p.tail+.008,.252,.037)
  lettering(boot,m,'SPORT',.522,.824,p.tail+.008,.119,.033,1,true)
  boot.cyl(m.chrome,[0,.828,p.tail+.013],.017,.024,'z')
  boot.box(m.grille,[0,.828,p.tail+.025],[.002,.012,.002])
  plate(b,m,1,.668,p.tail+.016,-.112,.452)
  b.cyl(m.arch,[.238,.672,p.tail+.004],.069,.012,'z',30)
  b.cyl(m.grille,[.238,.672,p.tail+.009],.057,.009,'z',30)
  b.cyl(m.rubber,[.244,.668,p.tail+.014],.036,.008,'z',26)
  rail(fore,m,p,-1,.478,p.nose-.04)
  rail(aft,m,p,1,.533,p.tail+.05)
  aft.blob(m.chrome,[-.11,.591,p.tail+.083],[.042,.017,.021])
  plate(fore,m,-1,.379,p.nose-.081)
}

function rearSaloon(b,m,p,hood,fore,aft,boot){
  // The early rear-engined body has a deep pressed V across the nose. Its
  // lid overhangs a hollow painted panel between the lamps, with no grille.
  fourEyes(b,m,p)
  const n=p.nose,t=p.tail,wide=.626
  const brow=(x,d,h)=>[x,p.top(n,x)+h,n-d*(1-.35*Math.abs(x/wide)**6)]
  const fold=[[-.012,.001],[.012,.002],[.026,-.003],[.034,-.013],[.031,-.026],[.013,-.031],[-.006,-.031]]
  hood.grid(m.ivory,seq(48,wide,-wide),fold,(x,[d,h])=>brow(x,d,h))
  b.line(m.seals,seq(44,-wide,wide).map(x=>brow(x,.004,-.036)),.0045,6,55)
  crest(b,m,.628,n-.012,.064)
  for(const s of [-1,1]){
    const x=s*.575
    b.cyl(m.chrome,[x,.477,n-.006],.041,.022,'z',28)
    b.cyl(m.rubber,[x,.477,n-.0175],.0372,.003,'z',28)
    b.grid(m.position,seq(30,0,2*pi),[0,.3,.55,.75,.9,1],(a,t)=>[x+Math.cos(a)*.0345*t,.477+Math.sin(a)*.0345*t,
      n-.018-.017*Math.sqrt(1-t*t*.99)],(a,t)=>[.5-.5*Math.cos(a)*t,.5+.5*Math.sin(a)*t])
    repeater(b,m,p,s,-1.137,.682,m.reflex)
    // The rear cluster narrows toward the outer wing.
    const slot=(a,h,lift=0)=>[s*(.386+.292*a),.757+(h-.5)*(.119-.034*a)+.004*a,t+.013+lift]
    inset(b,m.rubber,slot,.081,.162,5)
    b.line(m.rubber,outline(slot,.081,.162,0),.009,7,49,true)
    b.line(m.trim,outline(slot,.081,.162,.005),.003,6,44,true)
    for(const [a,d,mat] of [[.026,.226,m.reflex],[.236,.42,m.tail],[.426,.61,m.brake],[.622,.981,m.indicator]]){
      const shape=(u,v)=>slot(mix(a,d,u),.065+.87*v,.006+.008*Math.sin(pi*u)*Math.sin(pi*v))
      inset(b,mat,shape,.05,.11,4)
    }
    for(const a of [.028,.231,.972])b.cyl(m.trim,slot(a,.5,.009),.004,.003,'z',8)
    b.box(m.grille,[s*.53,.757,t],[.282,.089,.026],.011)
    // Shallow embossed fields either side of the number plate.
    const field=(u,v,d=0)=>[s*(.29+.31*u),.492+.166*v,t+.001+d]
    b.line(m.arch,outline(field,.09,.17,0,5,10),.0035,6,70,true)
    // The reversing lamp of the period hangs below the bumper.
    if(s>0){
      aft.box(m.steel,[.522,.351,t+.028],[.024,.07,.012],.003)
      aft.box(m.trim,[.522,.319,t+.039],[.103,.055,.041],.012)
      aft.box(m.reverse,[.522,.319,t+.059],[.089,.041,.012],.006)
    }
    if(!m.classic){
      fore.rod(m.trim,[s*.485,.349,n-.102],[s*.57,.34,n-.125],.014)
      fore.blob(m.steel,[s*.57,.34,n-.116],[.073,.073,.043])
      roundLamp(fore,m,s*.57,.34,n-.139,.06,false,.009)
    }
  }
  // 56 cooling slots are on the moving cover, following its curvature. The
  // row bows back at the ends and sits in a slightly raised field.
  const [from,length,pitch]=p.louvres
  const row=(x,v)=>from+v*length+.034*(x/.56)**2
  for(let i=0;i<56;i++){
    const x=(i-27.5)*pitch
    const slot=(u,v)=>{const a=x+.0128*(u-.5),z=row(x,v)
      return [a,p.top(z,a)+.0018,z]}
    inset(boot,m.grille,slot,.42,.043,2,2)
    boot.rod(m.arch,slot(0,0),slot(0,1),.0017,5)
  }
  const center=t-.112
  const mark=face(0,0,0,.272,.036)
  const badge=(u,v,d)=>{const [x,h]=mark(u,v),z=center-h
    return [x,p.top(z,x)+d,z]}
  boot.line(m.trim,outline(badge,.022,.087,.003),.0026,6,46,true)
  const name=numberScript('D A C I A')
  inset(boot,name,(u,v)=>badge(u,v,.0038),.025,.083,3)
  // Rolled trailing edge of the engine cover above its shut line.
  boot.line(m.arch,seq(36,-.606,.606).map(x=>[x,p.top(t,x)-.007,t+.002]),.0085,7,44)
  b.line(m.seals,seq(30,-.61,.61).map(x=>[x,.806,t+.003]),.0036,6,36)
  b.cyl(m.chrome,[0,.785,t+.012],.013,.022,'z')
  b.box(m.grille,[0,.786,t+.024],[.002,.009,.002])
  // Separate plated numerals, without a backing plate.
  const digit=(x,strokes)=>{for(const [a,c] of strokes)b.rod(m.chrome,[x+a[0],.627+a[1],t+.009],[x+c[0],.627+c[1],t+.009],.0035,6)}
  const one=[[[0,-.017],[0,.017]],[[-.009,.009],[0,.017]]]
  digit(.405,one);digit(.432,one)
  for(const x of [.47,.515])b.line(m.chrome,seq(16).slice(0,16).map(a=>[x+.0195*Math.cos(a*2*pi),.627+.0165*Math.sin(a*2*pi),t+.009]),.0034,6,24,true)
  b.rod(m.chrome,[.392,.627,t+.008],[.533,.627,t+.008],.0016,5)
  const recess=(u,v,d=0)=>[.432*(u-.5),.505+.256*v,t+.001+d]
  b.line(m.arch,outline(recess,.07,.11,0,5,10),.0045,6,80,true)
  plate(b,m,1,.6,t+.022,0,.42)
  rail(fore,m,p,-1,.388,n-.05)
  rail(aft,m,p,1,.428,t+.049)
  plate(fore,m,-1,.337,n-.097,0,.457)
}

export function fittingsFor(b,m,p,hood,fore,aft,boot,e){
  if(p.pickup)papuc(b,m,p,hood,fore,aft,boot,e)
  else if(p.eleven)rearSaloon(b,m,p,hood,fore,aft,boot)
  else sport(b,m,p,hood,fore,aft,boot)
}
