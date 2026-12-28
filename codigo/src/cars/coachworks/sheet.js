import {mix,smooth,clamp,seq,pi,outline,windowCorners} from '../dacia1300/extSurface.js'

const across=[0,.036,.068,.084,.093,.1,.116,.16,.216,.33,.41,.511,.582,.641,.767,.817,.848,.872,.899,.91,.928,.953,.968,.984,.991,.996,.999,1]
const both=a=>[...a.slice(1).reverse().map(v=>-v),...a]
const row=both(across)
const rib=[-1,-.988,-.961,-.919,-.878,-.797,-.688,-.537,-.404,-.32,-.24,-.151,-.086,-.041,-.021,-.011,0,
  .021,.061,.118,.185,.326,.412,.48,.553,.618,.678,.718,.745,.762,.791,.816,.833,.858,.878,.9,.912,.924,.941,.968,.988,1]
const along=[0,.0007,.002,.006,.014,.025,.048,.077,...seq(38,.091,.96),.98,.992,.998,1]
const uvTop=(_u,_t,[x,,z])=>[.5+.5*x,.5-z/4.8]
const sideUV=s=>(_u,_t,[,y,z])=>[.5-s*z/4.8,y/1.132]
const matAt=(m,s)=>m.side[(s+1)/2]
const station=(z,p)=>p.crease(z)
const baseAt=(z,p,arch)=>arch?p.archHeight(z):p.floor(z)

// Split panels in the sheet before triangulation. Both edges share an
// analytic normal. The dark returns under the lid stay on the hinge.
export function pressDeck(b,part,m,p,end,skinsOnly=false){
  const front=end<0,zEnd=front?p.nose:p.tail
  const w=front?p.bonnet[0]:p.boot[0]
  const endZ=key=>{
    if(!front)return p.windscreen(1,key,0)[2]-.003
    return p.bonnet[1]
  }
  const joint=w/p.ledge(p.back[0])
  const pt=(key,t)=>{
    const z=mix(zEnd,endZ(front?key:key*joint),t)
    const x=w*key
    return [x,p.top(z,x),z]
  }
  // Face the light-space normal outwards on both halves. Double-sided
  // lighting flips a back face at the fragment, but the shadow receiver's
  // normal bias is applied earlier, at the vertex.
  const path=front?along.slice().reverse():along
  const norm=(x,y,z)=>{
    const d=.00046
    return [p.top(z,x+d)-p.top(z,x-d),-2*d,p.top(z+d,x)-p.top(z-d,x)].map(q=>-q)
  }
  const map=(k,t)=>pt(k,t)
  part.grid(m.deck,row,path,map,uvTop,norm)
  for(const s of [-1,1]){
    const rail=(u,t)=>{
      const fixed=front?0:w/p.ledge(p.back[0])
      const z=mix(zEnd,endZ(s*mix(fixed,1,u)),t)
      const x=s*mix(front&&p.shut?w:w+.0016,p.ledge(z),u)
      return [x,p.top(z,x),z]
    }
    const clam=front&&p.shut
    ;(clam?part:b).grid(m.deck,s<0?seq(12,1,0):12,path,rail,uvTop,norm)
    if(clam)continue
    b.line(m.seals,along.map(t=>rail(0,t)),.0029,5,59)
    part.grid(m.rubber,[0,.25,1],along,(u,t)=>{
      const [x,y,z]=map(s,t)
      return [x-s*.002*u,y-.019*u,z]
    })
    b.grid(m.grille,1,along,(u,t)=>{
      const [x,y,z]=rail(0,t)
      return [x+s*.003*u,y-.048*u,z]
    })
  }
  if(front){
    // Scuttle, return lip and twin banks of demister slots.
    const edge=p.bonnet[1]
    b.grid(m.deck,row,seq(11,1,0),(u,t)=>{
      const z=mix(edge+.001,p.windscreen(-1,u,0)[2]+.002,t),x=u*p.ledge(z)
      return [x,p.top(z,x),z]
    },uvTop,norm)
    b.line(m.seals,row.map(u=>map(u,1)),.002,6,44)
    part.grid(m.seals,row,1,(u,t)=>{
      const [x,y,z]=map(u,1)
      return [x,y-.012*t,z]
    })
    b.grid(m.ivory,row,1,(u,t)=>{
      const x=u*w
      return [x,p.top(edge,x)-.053*t,edge+.002]
    })
    for(const s of [-1,1])for(let i=0;i<22;i++){
      const x=s*(.033+i*.0188),a=edge+.038,z=edge+(p.eleven?.061:.107)
      b.rod(m.grille,[x,p.top(a,x)+.0005,a],[x,p.top(z,x)+.0005,z],.0035,6)
    }
  }else if(!p.eleven){
    b.box(m.grille,[0,p.sport?.7:.648,p.tail-.323],[1.317,.123,.628],.017)
  }
  if(skinsOnly)return
  // Body ends close against the outside edge of each rolled wing.
  const parting=front?p.eleven?.69:.727:p.eleven?.806:.776
  const panel=(u,y)=>[u*p.sideWidth(zEnd,y),y,zEnd]
  const paintEnd=(_a,_b,[x,y])=>[.5+x*.5,y]
  b.grid(m.ends,front?row.slice().reverse():row,23,(u,t)=>panel(u,mix(p.floor(zEnd),parting,t)),paintEnd)
  const lip=(u,t)=>{
    const bottom=panel(u,parting),x=u*p.ledge(zEnd)
    const h=mix(parting,p.top(zEnd,x),t)
    return [mix(bottom[0],x,smooth(t)),h,zEnd]
  }
  if(!front&&p.sport){
    const seam=.861
    for(const a of [[-1,-seam],[seam,1]])b.grid(m.ends,seq(9,...a),12,lip,paintEnd)
    part.grid(m.ends,seq(41,-seam,seam),12,lip,paintEnd)
    part.line(m.rubber,seq(35,-seam,seam).map(u=>panel(u,parting)),.0025)
  }else if(front&&p.pickup){
    // The late bonnet reaches down to the lamps and the top of the grille.
    const split=x=>.7765+.0225*smooth((Math.abs(x)-.352)/.075)
    const at=x=>clamp((split(x)-parting)/(p.top(zEnd,x)-parting))
    const facing=row.slice().reverse()
    b.grid(m.ends,facing,9,(u,t)=>lip(u,t*(Math.abs(u*p.ledge(zEnd))>w?1:at(u*p.ledge(zEnd)))),paintEnd)
    const lead=seq(56,1,-1)
    part.grid(m.ends,lead,6,(u,t)=>{
      const x=u*w
      return [x,mix(split(x)+.003,p.top(zEnd,x),t),zEnd]
    },paintEnd)
    b.line(m.seals,seq(80,-1,1).map(u=>[u*w,split(u*w)+.0012,zEnd-.0012]),.0021,5,97)
    for(const s of [-1,1])b.line(m.seals,[[s*w,split(w),zEnd-.001],[s*w,p.top(zEnd,w),zEnd-.001]],.0021,5,4)
  }else b.grid(m.ends,front?row.slice().reverse():row,12,lip,paintEnd)
  if(!front||!p.shut&&!p.pickup)b.line(m.seals,seq(42,-.97,.97).map(u=>[u*w,p.top(zEnd,u*w)-.006,zEnd+.002*end]),.0028,5,49)
}
function wing(b,m,p,s,lo,hi,arch=false,lid=null){
  const pt=(z,y,d=0)=>[s*(p.sideWidth(z,y)+d),y,z]
  const skin=matAt(m,s)
  const samples=arch?seq(40,0,pi).map(a=>mix(lo,hi,.5-.5*Math.cos(a))):
    [...new Set([...seq(Math.ceil((hi-lo)/.036),lo,hi),...p.stations.map(r=>r[0]).filter(z=>z>lo&&z<hi),
      ...p.door.flatMap(z=>seq(14,z-.127,z+.127)).filter(z=>z>lo&&z<hi)])].sort((a,b)=>a-b)
  const yAt=z=>baseAt(z,p,arch)
  const normal=(_,y,z)=>[s,(p.sideWidth(z,y-.0008)-p.sideWidth(z,y+.0008))*625,
    (p.sideWidth(z-.0008,y)-p.sideWidth(z+.0008,y))*625]
  const columns=s>0?samples.slice().reverse():samples
  // A cut above the swage must not turn the lower half of the wing
  // back down into the wheel opening. Keep the cross-section monotone.
  const height=(z,t)=>{
    const y=yAt(z),crease=station(z,p)
    const split=p.raid&&arch?Math.max(crease,y+.012):crease
    return t<0?mix(split,y,-t):mix(split,p.belt(z),t)
  }
  if(lid){
    // Clamshell edge. The rolled top of the wing lifts with the lid.
    const at=z=>(p.shut-station(z,p))/(p.belt(z)-station(z,p))
    b.grid(skin,columns,rib,(z,t)=>pt(z,height(z,t<0?t:t*at(z))),sideUV(s),normal)
    lid.grid(skin,columns,seq(18),(z,t)=>pt(z,mix(p.shut+.0025,p.belt(z),t)),sideUV(s),normal)
    lid.grid(m.rubber,columns,1,(z,t)=>pt(z,p.shut+.0025+.004*t,-.021*t))
    b.line(m.seals,samples.map(z=>pt(z,p.shut+.0005,-.0015)),.0036,6,samples.length+9)
  }else b.grid(skin,columns,rib,(z,t)=>pt(z,height(z,t)),sideUV(s),normal)
  if(!arch){
    b.grid(m.arch,samples,[0,.12,.43,.69,1],(z,t)=>{
      const kick=smooth((t-.17)/.81)*(.092+.043*smooth((Math.abs(z)-.618)/.196))
      return [s*mix(p.sideWidth(z,yAt(z)),.444,t),yAt(z)-.012*smooth(t*9)+kick,z]
    })
    return
  }
  const path=[pt(lo,p.floor(lo)),...samples.map(z=>pt(z,yAt(z))),pt(hi,p.floor(hi))]
  b.line(m.arch,path,.0052,7,82)
  b.line(m.rubber,path.map(([x,y,z])=>[x-.014*s,y-.005,z]),.0095,6,79)
  const depths=[0,.046,.128,.26,.45,.65,.82,1],tub=p.pickup&&lo>0
  const inner=tub?.499:p.eleven?.394:.444
  const well=(z,t)=>{
    const y=yAt(z)
    const crown=y+smooth((t-.05)/.67)*(tub?.072:.088+.068*(y-.31)/.32)
    return [s*mix(p.sideWidth(z,y),inner,t),p.raid?Math.min(crown,p.belt(z)-.034):crown,z]
  }
  b.grid(m.grille,samples,depths,well)
  b.grid(m.grille,samples,1,(z,t)=>[s*inner,mix(well(z,1)[1],p.floor(z)-.015,t),z])
  for(const z of [lo,hi])b.grid(m.grille,depths,1,(t,v)=>{
    const [x,y]=well(z,t)
    return [mix(s*mix(p.sideWidth(z,p.floor(z)),inner,t),x,v),mix(p.floor(z)-.015,y,v),z]
  })
  if(!p.raid&&(!m.classic||p.pickup)){
    const y=p.pickup?.28:.222
    b.box(m.rubber,[s*p.track*.5,y,hi+.011],[.204,.251,.014],.006,[-.12,0,0])
    for(const i of [-1,0,1])b.cyl(m.trim,[s*(p.track*.5+.068*i),y+.061,hi+.021],.006,.007,'z',9)
    if(!m.classic)b.box(m.red,[s*p.track*.5,y-.081,hi+.034],[.171,.018,.004])
  }
}

function doorTrim(b,m,p,s){
  const pos=(z,y,d=0)=>[s*(p.sideWidth(z,y)+d),y,z]
  const bottom=p.floor(0)+(p.sill||.061)
  const start=p.front[0],post=p.post[0],end=p.quarter?.[0]
  const joins=[[start,p.belt(start)],[start-.048,p.crease(start)+.061],[start-.059,p.crease(start)-.021],
    [start-.048,bottom+.056],[start-.019,bottom],[post-.031,bottom],[post+.008,bottom+.028],
    [post+.022,p.crease(post)],[post,p.belt(post)]]
  const trace=pairs=>{
    const v=[]
    for(let i=1;i<pairs.length;i++){
      const [a,y]=pairs[i-1],[z,h]=pairs[i]
      const n=Math.ceil(Math.hypot(a-z,y-h)*53)
      for(let j=0;j<n;j++)v.push(pos(mix(a,z,j/n),mix(y,h,j/n),.0014))
    }
    v.push(pos(...pairs.at(-1),.0014))
    b.line(m.seals,v,.0027,5,v.length+3)
  }
  trace(joins)
  // The trailing edge of the rear door follows the wheel arch.
  if(p.eleven)trace([[post-.016,bottom],[.655,bottom],[.697,bottom+.034],[.724,.35],[.768,.466],[.808,.579],[.832,.69],[.833,.79],[end+.023,p.belt(end)]])
  for(const z of p.door){
    const y=p.handle,x=p.sideWidth(z,y+.016)
    const material=p.pickup?m.slats:m.chrome
    b.blob(m.grille,[s*(p.sideWidth(z,y)+.001),y,z],[.005,.023,.078])
    if(p.sport){
      const recess=(u,v,d)=>pos(z+.171*(u-.5),y+.05*(v-.5),d)
      b.line(m.arch,outline(recess,.18,.38,.0012),.0025,5,39,true)
    }
    if(p.pickup){
      b.box(m.rubber,[s*(x+.008),y,z],[.022,.048,.166],.009)
      b.box(m.slats,[s*(x+.028),y+.005,z],[.024,.029,.132],.009)
    }else{
      b.box(material,[s*(x+.028),y+.009,z],[.018,.021,.166],.009)
      for(const d of [-.076,.076]){
        b.box(m.rubber,[s*(p.sideWidth(z+d,y)+.006),y+.007,z+d],[.023,.024,.021],.005)
        b.box(material,[s*(x+.017),y+.008,z+d],[.034,.024,.017],.006)
      }
    }
    if(z===p.door[0]){
      const [xk,yh,zh]=pos(z+.047,y-.04,.006)
      b.cyl(m.chrome,[xk,yh,zh],.014,.016,'x',19)
      b.box(m.rubber,[xk+s*.0085,yh,zh],[.003,.014,.002])
    }
  }
}

export function sheet(b,m,p,hood,boot){
  pressDeck(b,hood,m,p,-1)
  if(!p.pickup)pressDeck(b,boot,m,p,1)
  const front=p.frontArch[0],back=p.rearArch[0],a=p.axle
  for(const s of [-1,1]){
    const lid=p.shut?hood:null,scuttle=p.front[0]-.041
    wing(b,m,p,s,p.nose,-a-front,false,lid)
    wing(b,m,p,s,-a-front,-a+front,true,lid)
    if(lid){
      wing(b,m,p,s,-a+front,scuttle,false,lid)
      wing(b,m,p,s,scuttle,a-back)
    }else wing(b,m,p,s,-a+front,a-back)
    wing(b,m,p,s,a-back,a+back,true)
    wing(b,m,p,s,a+back,p.tail)
    doorTrim(b,m,p,s)
    b.grid(m.seat,seq(30,p.front[0],p.back[0]),2,(z,t)=>[
      s*(p.ledge(z)-.014-.077*t),p.belt(z)-.412*t-.008,z])
  }
}

export function glazing(b,m,p){
  const {tip,roof,sideGlass,post,quarter,back}=p
  b.grid(m.deck,row,seq(41,back[1],p.front[1]),(u,z)=>roof(z,u),uvTop)
  for(const s of [-1,1]){
    const wall=(z,t,d)=>sideGlass(s,z,t,d)
    const A=t=>tip(-1,t),B=t=>A(t)+.036+.012*t
    const C=t=>mix(...post,t)-.028,D=t=>C(t)+.063
    const E=t=>quarter?mix(...quarter,t)-.012*Math.sin(pi*t):tip(1,t)-.062
    const F=t=>tip(1,t)
    const windows=p.pickup?[[B,C]]:[[B,C],[D,E]]
    const pillars=p.pickup?[[A,B],[C,F]]:[[A,B],[C,D],[E,F]]
    for(const [a,d] of pillars)b.grid(m.ivory,s>0?seq(8,1,0):8,16,(u,t)=>wall(mix(a(t),d(t),u),t))
    for(const [a,d] of windows){
      for(const bank of [[0,.047],[.928,1]])b.grid(m.ivory,s>0?seq(13,1,0):13,bank,(u,t)=>wall(mix(a(t),d(t),u),t))
      const pane=(u,v,l)=>{
        const t=mix(.046,.929,v)
        return wall(mix(a(t),d(t),s<0?u:1-u),t,l)
      }
      b.grid(m.windows,16,12,(u,v)=>pane(u,v,-.003))
      windowCorners(b,m,pane,.068,.112)
      b.line(m.rubber,outline(pane,.068,.112,.002,5,12),p.pickup?.013:.0096,7,86,true)
      if(p.pickup)b.line(m.slats,outline(pane,.068,.112,.0095,5,12),.0029,5,86,true)
    }
    b.line(m.slats,seq(37,B(0),p.pickup?C(0):E(0)).map(z=>wall(z,.041,.005)),.0046,6)
    b.line(m.seals,seq(14).map(t=>wall(C(t)+.028,t,.002)),.0036,6)
    b.line(m.arch,[...seq(13,0,.972).map(t=>wall(A(t),t,.002)),
      ...seq(26,A(1),F(1)-.047).map(z=>wall(z,1,.003)),
      ...seq(6,1,.912).map(t=>wall(F(t)-.049*smooth((t-.912)/.088),t,.003))],.0054,6,72)
    if(p.eleven){
      const x=t=>D(t)+.333-.055*t
      b.line(m.chrome,seq(12,.045,.926).map(t=>wall(x(t),t,.003)),.0069,7)
      b.line(m.seals,seq(12,.045,.926).map(t=>wall(x(t)+.009,t,.002)),.0047)
      b.line(m.seals,seq(12).map(t=>wall(.887-.022*t,t,.001)),.003,5)
    }

  }
  for(const end of [-1,1]){
    const rear=end>0,utility=p.pickup&&rear
    const edge=utility?.844:rear?.926:.94
    const low=utility?.162:rear?.066:.057,high=utility?.884:.942
    const patch=(u,t,d)=>p.windscreen(end,u*end,t,d)
    for(const a of [[-1,-edge],[edge,1]])b.grid(m.ivory,seq(6,...a),16,(u,t)=>patch(u,t,0))
    for(const v of [[0,low+.002],[high-.002,1]])b.grid(m.ivory,seq(42,-edge,edge),seq(5,...v),(u,t)=>patch(u,t,0))
    const glass=(u,v,d)=>patch((2*u-1)*edge,mix(low,high,v),d)
    b.grid(m.windows,36,19,(u,v)=>glass(u,v,-.002))
    const rx=p.eleven?.061:.044,ry=.134
    windowCorners(b,m,glass,rx,ry)
    b.line(m.rubber,outline(glass,rx,ry,.001,5,17),.0123,7,108,true)
    if(!p.sport)b.line(p.pickup?m.slats:m.chrome,outline(glass,rx,ry,.0115,5,17),.003,5,105,true)
    if(!rear||!p.pickup)b.grid(m.grille,26,1,(u,t)=>{
      const [x,y,z]=patch(u*2-1,0,0)
      return [x,y-.336*t,z-end*.117*t]
    })
  }
}
