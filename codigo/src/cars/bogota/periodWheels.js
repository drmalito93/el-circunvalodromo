import * as T from 'three'
import {group,mesh,block,surface,canvasMap} from '../dacia1300/cabParts.js'
import {walnut} from './dart.js'

// Steering wheels drawn after photographs of each model. They lie flat, face
// the driver along +Z and share the rim radius that the gloves close on.
const {PI,sin,cos,abs,sign,min,max,hypot}=Math
const turn=degrees=>degrees*PI/180
const on=(degrees,r,z=0)=>[r*cos(turn(degrees)),r*sin(turn(degrees)),z]
const plastic=(name,color,roughness,extra)=>new T.MeshStandardMaterial({name:'Car wheel '+name,color,roughness,side:T.DoubleSide,...extra})

// The rim, with optional finger grips on the far side.
function rim(part,material,reach,grip,{fingers=0,flat=1}={}){
  const middle=reach-grip,around=fingers?fingers*6:80
  surface(part,material,around,16,(u,v)=>{
    const a=u*2*PI,b=v*2*PI
    const far=fingers?max(0,-sin(b)*.75-cos(b)*.45)*grip*.42*(.5+.5*cos(a*fingers)):0
    const r=middle+(grip-far)*cos(b)*flat
    return [r*cos(a),r*sin(a),(grip-far)*sin(b)]
  })
}
// A spoke with a rounded section that follows a curve. `wide` lists the width
// at even steps from the hub to the rim, `thick` the depth.
function arm(part,material,points,wide,thick,{square=3,along=18}={}){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  const width=new T.SplineCurve(wide.map((w,i)=>new T.Vector2(i,w))),p=new T.Vector3(),t=new T.Vector3(),q=new T.Vector2()
  // The first and last rows close the ends.
  surface(part,material,20,along+2,(u,_,i,j)=>{
    const v=min(1,max(0,(j-1)/along)),end=j===0||j===along+2?0:1
    path.getPoint(v,p);path.getTangent(v,t);width.getPoint(v,q)
    const a=u*2*PI,c=cos(a),s=sin(a),e=2/square,l=hypot(t.x,t.y)||1
    const x=end*sign(c)*abs(c)**e*q.y/2,z=end*sign(s)*abs(s)**e*thick/2
    return [p.x+t.y/l*x,p.y-t.x/l*x,p.z+z]
  })
}
// A closed outline with round corners, as even points.
function outline(corners,r,count=112){
  const s=new T.Shape(),n=corners.length,v=corners.map(p=>new T.Vector2(...p))
  v.forEach((p,i)=>{
    const from=v[(i+n-1)%n].clone().sub(p),to=v[(i+1)%n].clone().sub(p),k=min(r,from.length()*.48,to.length()*.48)
    const a=p.clone().add(from.setLength(k)),b=p.clone().add(to.setLength(k))
    s[i?'lineTo':'moveTo'](a.x,a.y)
    s.quadraticCurveTo(p.x,p.y,b.x,b.y)
  })
  s.closePath()
  return s.getSpacedPoints(count)
}
const mirrored=half=>[...half,...half.filter(([x])=>x).reverse().map(([x,y])=>[-x,y])]
const circle=(r,x=0,y=0)=>Array.from({length:73},(_,i)=>new T.Vector2(x+r*cos(i*PI/36),y+r*sin(i*PI/36)))
// A moulded pad: a crowned face, a soft edge of radius `soft` and flared sides.
function cushion(part,material,edge,{front,back,crown=.004,soft=.008,flare=0}){
  const middle=edge.slice(1).reduce((a,p)=>a.add(p),new T.Vector2()).divideScalar(edge.length-1),reach=max(...edge.map(p=>p.distanceTo(middle)))
  const rows=[0,.2,.4,.6,.8,1]
  const profile=[...rows.map(k=>[k,0,0]),...[.25,.5,.75,1].map(k=>[1,sin(k*PI/2),1-cos(k*PI/2)]),[1,1+flare/soft*.5,2],[1,1+flare/soft,3]]
  surface(part,material,edge.length-1,profile.length-1,(u,v)=>{
    const p=edge[Math.round(u*(edge.length-1))],[k,out,down]=profile[Math.round(v*(profile.length-1))]
    const x=p.x-middle.x,y=p.y-middle.y,l=hypot(x,y),s=max(0,l-soft)*k+soft*out
    const dome=crown*(1-min(1,s/reach)**2)
    const z=down<=1?front-crown+dome-soft*down:down===2?(front-crown-soft+back)/2:back
    return [middle.x+x/l*s,middle.y+y/l*s,z]
  })
}
// A thin dark seam where one moulding meets the next.
function seam(part,material,edge,z,size=.0008){
  mesh(part,new T.TubeGeometry(new T.CatmullRomCurve3(edge.slice(1).map(p=>new T.Vector3(p.x,p.y,z)),true),edge.length-1,size,5,true),material)
}
const shrink=(edge,by)=>{
  const middle=edge.slice(1).reduce((a,p)=>a.add(p),new T.Vector2()).divideScalar(edge.length-1)
  return edge.map(p=>p.clone().sub(middle).multiplyScalar(1-by/p.distanceTo(middle)).add(middle))
}
function word(part,lines,width,height,x,y,z,{ink='#c9ccd0',font='bold 92px Arial, sans-serif',rough=.45}={}){
  const map=typeof document==='undefined'?null:canvasMap(512,Math.round(512*height/width),(c,w,h)=>{
    c.textAlign='center';c.textBaseline='middle';c.font=font;c.fillStyle=ink
    const tall=h/lines.length
    lines.forEach((text,i)=>{
      const m=c.measureText(text)
      c.save();c.translate(w/2,tall*(i+.5));c.scale((w-12)/m.width,tall*.92/92);c.fillText(text,0,6);c.restore()
    })
  })
  const o=mesh(part,new T.PlaneGeometry(width,height),new T.MeshStandardMaterial({name:'Car wheel lettering',map,transparent:true,depthWrite:false,
    polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,roughness:rough}),x,y,z)
  if(!map)o.visible=false
}
// Joints of the leather, across the rim at the angles given.
function joints(part,material,reach,grip,angles){
  for(const a of angles){
    const o=mesh(part,new T.TorusGeometry(grip+.0001,.0007,5,28),material,...on(a,reach-grip))
    o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(-sin(turn(a)),cos(turn(a)),0))
  }
}
const column=(part,material,r=.032)=>mesh(part,new T.CylinderGeometry(r,r*1.2,.12,24),material,0,0,-.088,PI/2)

const wheels={
  // First Logan, as sold from 2005: one crowned cover that reaches out over the
  // side arms, and a lower arm that spreads into the rim.
  logan(part,reach){
    const grip=.0158,skin=plastic('rim',0x222427,.52),cover=plastic('hub',0x2b2d31,.64),dark=plastic('dark',0x0d0d0f,.75)
    rim(part,skin,reach,grip)
    for(const s of [-1,1])arm(part,skin,[[s*.1,.007,-.014],[s*.14,.006,-.007],[s*.177,.004,0]],[.044,.044,.052,.098],.02,{along:14})
    arm(part,skin,[[0,-.045,-.022],[0,-.1,-.014],[0,-.14,-.006],[0,-.176,0]],[.05,.044,.043,.048,.066,.118],.02,{along:22})
    const edge=outline(mirrored([[0,.069],[.05,.064],[.092,.039],[.147,.032],[.149,-.018],[.098,-.021],[.074,-.050],[.036,-.071],[0,-.073]]),.02,160)
    cushion(part,cover,edge,{front:.0165,back:-.024,crown:.0175,soft:.006,flare:.001})
    for(const [w,h] of [[.0125,.0165],[.0085,.0112]])seam(part,dark,outline([[0,h],[w,0],[0,-h],[-w,0]],.0015,40).map(v=>v.setY(v.y+.027)),.0162,.0007)
    seam(part,dark,outline(mirrored([[0,.0095],[.019,.0095],[.019,-.0095],[0,-.0095]]),.0095,48).map(v=>v.setY(v.y-.031)),.0156,.0006)
    word(part,['AIR BAG'],.026,.0062,0,-.031,.0162,{ink:'#111214'})
    joints(part,dark,reach,grip,[238,302])
    column(part,dark,.042)
  },
  // Spark of 2005: a large round cover on a ring, and three straight arms.
  spark(part,reach){
    const grip=.0165,skin=plastic('rim',0x232427,.55),cover=plastic('hub',0x2d2e32,.68),dark=plastic('dark',0x101113,.75)
    rim(part,skin,reach,grip)
    for(const a of [0,180,270]){
      arm(part,cover,[on(a,.07,-.018),on(a,.115,-.012),on(a,.15,-.005)],[.053,.053,.053],.018,{square:6})
      arm(part,skin,[on(a,.146,-.0055),on(a,.162,-.002),on(a,.177,0)],[.052,.054,.066,.092],.0195,{square:3,along:10})
    }
    cushion(part,cover,circle(.1,0,-.004),{front:-.002,back:-.034,crown:.0005,soft:.012,flare:.002})
    cushion(part,cover,circle(.0845),{front:.0125,back:-.006,crown:.006,soft:.005})
    seam(part,dark,circle(.0862),.0003,.0014)
    seam(part,dark,circle(.032),.0118,.0007)
    seam(part,dark,outline(mirrored([[0,.0042],[.023,.0042],[.023,-.0042],[0,-.0042]]),.0042,48).map(v=>v.setY(v.y-.054)),.0101,.0005)
    word(part,['AIRBAG'],.034,.0052,0,-.054,.0105,{ink:'#111214'})
    column(part,dark,.045)
    return {tie:[.054,0,0,.0119],relief:cover}
  },
  // Monza SL/E: leather rim, a tall square push between two wings and four
  // arms, the lower pair at a slant.
  monza(part,reach){
    const grip=.0165,skin=plastic('rim',0x1c1d22,.5),cover=plastic('hub',0x212228,.66),dark=plastic('dark',0x060607,.8)
    rim(part,skin,reach,grip)
    for(const s of [-1,1]){
      const x=list=>list.map(([a,b,c])=>[s*a,b,c])
      arm(part,cover,x([[.0885,.04,-.011],[.0895,.0,-.011],[.0935,-.043,-.011],[.1115,-.0785,-.010]]),[.0215,.023,.0245,.027,.0275],.02,{square:7,along:24})
      arm(part,cover,x([[.09,.009,-.013],[.115,.009,-.010],[.137,.009,-.006]]),[.024,.022,.0225],.016,{square:5})
      arm(part,skin,x([[.134,.009,-.0062],[.155,.008,-.002],[.177,.006,0]]),[.024,.029,.05,.1],.0195,{along:12})
      arm(part,skin,x([[.109,-.0745,-.010],[.121,-.0915,-.005],[.130,-.107,-.001]]),[.0285,.031,.041,.07],.0205,{along:12})
    }
    block(part,dark,.158,.1,.02,0,-.012,-.014,.002)
    const edge=outline(mirrored([[0,.0475],[.069,.0455],[.0755,-.071],[0,-.0725]]),.004,160)
    cushion(part,cover,edge,{front:.009,back:-.022,crown:.0045,soft:.0035,flare:.001})
    word(part,['SL/E'],.05,.0125,.037,-.0515,.0088,{ink:'#0a0a0c',font:'900 92px "Arial Black", Arial, sans-serif'})
    joints(part,dark,reach,grip,[36,144,270])
    column(part,dark,.042)
  },
  // 1976-80 Land Cruiser: thin glossy rim with finger grips, three flat metal
  // spokes with a raised bar and a broad pad with the plate in the middle.
  fj40(part,reach){
    const gloss=plastic('rim',0x0d0d0f,.2),cover=plastic('hub',0x1d1e21,.55),spoke=plastic('spokes',0x26272b,.38,{metalness:.25}),dark=plastic('dark',0x070708,.4)
    rim(part,gloss,reach,.0118,{fingers:28})
    for(const a of [3,177,270]){
      const [x,y]=on(a,1)
      arm(part,spoke,[on(a,.045,-.026),on(a,.11,-.018),on(a,.18,-.004)],[.04,.036,.032],.007,{square:7})
      arm(part,gloss,[on(a,.162,-.006),on(a,.1785,0)],[.036,.046],.013,{square:4,along:5})
      const o=group(part,x*.122,y*.122,-.0105,0,0,turn(a))
      o.rotateY(-.17)
      block(o,dark,.040,.013,.004,0,0,0,.0015)
      block(o,spoke,.034,.0075,.004,0,0,.0015,.0015)
    }
    const edge=outline(mirrored([[0,.041],[.045,.041],[.064,.026],[.061,-.002],[.031,-.058],[0,-.064]]),.027)
    cushion(part,cover,edge,{front:.008,back:-.036,crown:.009,soft:.011,flare:.003})
    const plate=outline(mirrored([[0,.0135],[.027,.0135],[.0245,-.0155],[0,-.0155]]),.004,64)
    cushion(part,dark,plate,{front:.0092,back:.004,crown:.0006,soft:.0015})
    word(part,['LAND','CRUISER'],.041,.0205,0,-.001,.0095,{ink:'#d9dbde'})
    column(part,dark,.04)
  },
  // 147 of the eighties: a round push with FIAT pressed in it and two broad
  // arms that hang down, ribbed next to the hub.
  fiat147(part,reach){
    const skin=plastic('rim',0x1a1a1b,.5),cover=plastic('hub',0x202021,.62),dark=plastic('dark',0x0b0b0c,.7)
    rim(part,skin,reach,.0132)
    for(const s of [-1,1]){
      const at=(a,r,z)=>{const [x,y]=on(a,r);return [s*x,y,z]}
      arm(part,cover,[at(-26,.018,-.016),at(-29,.07,-.013),at(-30,.12,-.008),at(-30,.176,-.002)],[.078,.064,.056,.054,.058,.074],.016,{square:5})
      for(const r of [.066,.073,.08]){
        const [x,y]=on(-29,r)
        block(part,dark,.0026,.062,.0186,s*x,y,-.0125,.0008,0,0,s*turn(-29))
      }
    }
    cushion(part,cover,circle(.051,0,.002),{front:.010,back:-.034,crown:.002,soft:.004,flare:.003})
    seam(part,dark,circle(.0475,0,.002),.0083,.0007)
    word(part,['FIAT'],.054,.013,0,.002,.0104,{ink:'#55565a',font:'italic 900 92px Arial, sans-serif'})
    for(let i=0;i<4;i++)mesh(part,new T.CylinderGeometry(.043-.002*i,.043-.002*i,.007,32),cover,0,0,-.034-.0105*i,PI/2)
    column(part,dark,.034)
  },
  // Swift GTi: four arms, each split by a slot, and a wide pad with a
  // sunken panel that carries the name along its lower edge.
  swift(part,reach){
    const skin=plastic('rim',0x222225,.56),cover=plastic('hub',0x29292c,.68),dark=plastic('dark',0x0c0c0d,.75)
    rim(part,skin,reach,.0142)
    for(const s of [-1,1])for(const [a,root] of [[13,[.058,.016]],[-50,[.044,-.034]]]){
      const [ex,ey]=on(a,1),l=hypot(...root)
      const at=(r,side,z)=>{
        const k=min(1,(r-l)/(.17-l)),x=root[0]*(1-k)+ex*.17*k,y=root[1]*(1-k)+ey*.17*k,wide=r>.17?r-.17:0
        return [s*(x+ex*wide-ey*side),y+ey*wide+ex*side,z]
      }
      for(const side of [-1,1])arm(part,skin,[at(l,side*.0125,-.022),at(.1,side*.0125,-.015),at(.14,side*.0132,-.007),at(.176,side*.0185,-.001)],[.0175,.0165,.017,.024,.036],.0145,{square:2.6})
      // The web that closes the slot before the rim.
      arm(part,skin,[at(.143,0,-.0065),at(.16,0,-.0035),at(.177,0,-.001)],[.012,.03,.05,.062],.0128,{square:3,along:8})
    }
    const edge=outline(mirrored([[0,.047],[.072,.047],[.078,0],[.068,-.05],[0,-.05]]),.026)
    cushion(part,cover,edge,{front:.006,back:-.04,crown:.003,soft:.012,flare:.004})
    const panel=outline(mirrored([[0,.036],[.060,.036],[.064,0],[.057,-.039],[0,-.039]]),.014)
    seam(part,dark,panel,.0052,.0012)
    cushion(part,cover,shrink(panel,.001),{front:.0082,back:.002,crown:.0022,soft:.002})
    block(part,dark,.056,.0125,.0012,0,-.0265,.0084,.0004)
    word(part,['SUZUKI'],.045,.0075,0,-.0265,.0093)
    column(part,dark,.038)
  },
  // Corsa of the nineties: a round push, and two arms that arch down from
  // it and spread along the rim.
  corsa(part,reach){
    const skin=plastic('rim',0x26272b,.55),cover=plastic('hub',0x2b2c31,.66),dark=plastic('dark',0x111215,.75)
    rim(part,skin,reach,.0155)
    for(const s of [-1,1]){
      const path=[[0,-.034,-.016],[s*.045,-.0375,-.015],[s*.09,-.047,-.011],[s*.13,-.064,-.006],[s*.1555,-.082,-.001]]
      arm(part,skin,path,[.052,.05,.046,.045,.050,.066,.094],.02,{square:2.8,along:26})
      for(const x of [.094,.101])arm(part,dark,[[s*(x-.0065),-.0262,-.0095],[s*x,-.049,.0008],[s*(x+.0085),-.0735,-.0095]],[.0016,.0016,.0016],.0022,{square:2,along:8})
    }
    cushion(part,skin,circle(.0585,0,.002),{front:-.006,back:-.036,crown:.002,soft:.008,flare:.004})
    cushion(part,cover,circle(.0525,0,.002),{front:.009,back:-.012,crown:.005,soft:.006})
    seam(part,dark,circle(.0195,0,.002),.0086,.0006)
    column(part,dark,.04)
    return {tie:[.027,0,.002,.0068],relief:cover}
  },
  // 750Z: a thin black rim, two flat arms that droop and a round push with
  // the Zastava mark, dark blue in a bright ring.
  fiat750z(part,reach){
    const skin=plastic('rim',0x151516,.36),cover=plastic('hub',0x1c1c1e,.5),dark=plastic('dark',0x0b0b0c,.7),metal=plastic('ring',0xc4c7ca,.25,{metalness:.85}),blue=plastic('mark',0x20386b,.35)
    rim(part,skin,reach,.0108)
    for(const s of [-1,1]){
      const at=(r,z)=>{const [x,y]=on(-14,r);return [s*x,y,z]}
      arm(part,cover,[at(.02,-.030),at(.07,-.026),at(.13,-.013),at(.181,-.001)],[.046,.040,.034,.031,.034],.0085,{square:6,along:22})
    }
    cushion(part,cover,circle(.040),{front:-.004,back:-.05,crown:.003,soft:.007,flare:.004})
    cushion(part,dark,circle(.027),{front:.0035,back:-.012,crown:.002,soft:.004})
    mesh(part,new T.TorusGeometry(.0165,.0013,8,40),metal,0,0,.0040)
    mesh(part,new T.CylinderGeometry(.0162,.0162,.0012,36),blue,0,0,.0036,PI/2)
    for(const x of [-.0062,0,.0062])block(part,metal,.0026,.020-abs(x)*.6,.0012,x,0,.0046,.0004)
    column(part,dark,.034)
  },
  // Mexican Beetle of 1997, with the wheel of the third Golf: four spokes that
  // run into one crowned cover, a rounded horn push in each side opening and
  // the emblem of the maker in relief.
  escarabajo(part,reach){
    const skin=plastic('rim',0x1f2023,.56),cover=plastic('hub',0x2c2d31,.66),dark=plastic('dark',0x0e0e10,.7),push=plastic('push',0x222327,.72)
    rim(part,skin,reach,.0152)
    for(const s of [-1,1]){
      arm(part,skin,[[s*.07,.017,-.016],[s*.115,.018,-.010],[s*.148,.014,-.004],[s*.174,.009,0]],[.064,.056,.050,.054,.074],.022,{square:3.4,along:22})
      arm(part,skin,[[s*.045,-.060,-.018],[s*.080,-.090,-.012],[s*.105,-.115,-.005],[s*.120,-.128,0]],[.050,.046,.046,.054,.074],.021,{square:3.4,along:22})
      cushion(part,push,Array.from({length:61},(_,i)=>new T.Vector2(s*(.083+.031*cos(i*PI/30)+.004*sin(i*PI/30)),-.047+.038*sin(i*PI/30))),{front:.001,back:-.026,crown:.004,soft:.006,flare:.002})
    }
    cushion(part,cover,outline(mirrored([[0,.057],[.06,.053],[.108,.042],[.124,.026],[.117,.003],[.080,-.006],[.055,-.040],[.068,-.074],[.090,-.094],[.076,-.108],[.044,-.084],[0,-.074]]),.013,190),{front:.0125,back:-.026,crown:.008,soft:.007,flare:.002})
    // The crease across the cover, under the emblem.
    mesh(part,new T.TubeGeometry(new T.CatmullRomCurve3([[-.050,-.034,.0105],[-.025,-.0265,.0118],[0,-.024,.0122],[.025,-.0265,.0118],[.050,-.034,.0105]].map(p=>new T.Vector3(...p))),24,.0011,6),dark)
    const at=[0,.014,.0128]
    mesh(part,new T.CylinderGeometry(.0148,.0155,.002,40),dark,...at,PI/2)
    mesh(part,new T.TorusGeometry(.0138,.0010,8,44),cover,at[0],at[1],at[2]+.0012)
    for(const line of [[[-.42,.82],[0,.10],[.42,.82]],[[-.86,.36],[-.47,-.78],[0,.02],[.47,-.78],[.86,.36]]])for(let i=1;i<line.length;i++){
      const [a,b]=[line[i-1],line[i]].map(p=>new T.Vector3(p[0]*.0136,at[1]+p[1]*.0136,at[2]+.0014))
      mesh(part,new T.TubeGeometry(new T.LineCurve3(a,b),1,.0010,6),cover)
    }
    column(part,dark,.036)
  },
  // Captiva Sport: a shield over two arms with keys, and a bright fork that
  // frames the openings and meets the rim at the foot.
  captiva(part,reach){
    const skin=plastic('rim',0x1b1c1e,.5),cover=plastic('hub',0x2a2b2e,.66),dark=plastic('dark',0x0f1012,.6),trim=plastic('trim',0xb9bab8,.32,{metalness:.6})
    rim(part,skin,reach,.0162)
    for(const s of [-1,1]){
      arm(part,cover,[[s*.05,.018,-.018],[s*.1,.022,-.012],[s*.14,.022,-.006],[s*.176,.02,0]],[.066,.062,.058,.062,.088],.022,{square:4})
      arm(part,trim,[[s*.158,-.024,.002],[s*.118,-.022,-.001],[s*.083,-.034,-.003],[s*.058,-.074,-.003],[s*.050,-.112,-.001],[s*.066,-.158,.004]],[.013,.011,.012,.013,.016,.03],.016,{square:3,along:30})
      block(part,dark,.034,.036,.004,s*.111,.021,.0005,.003,0,0,s*.04)
      for(const y of [.03,.0115])block(part,cover,.026,.0125,.003,s*.111,y,.003,.0015,0,0,s*.04)
    }
    cushion(part,trim,outline(mirrored([[0,-.112],[.05,-.112],[.068,-.158],[.04,-.169],[0,-.173]]),.008),{front:.005,back:-.012,crown:.002,soft:.004})
    cushion(part,cover,outline(mirrored([[0,.062],[.055,.057],[.089,.044],[.090,.004],[.071,-.032],[.044,-.112],[0,-.118]]),.017,160),{front:.012,back:-.034,crown:.007,soft:.008,flare:.003})
    seam(part,dark,outline(mirrored([[0,.052],[.05,.048],[.074,.036],[.074,.006],[.058,-.028],[.034,-.088],[0,-.092]]),.014,150),.0098,.0006)
    column(part,dark,.042)
    return {tie:[.046,0,.012,.0118]}
  },
  // Eighth Hilux: a broad cover on two arms with keys, the maker's three ovals
  // and a bright V that opens towards the foot of the rim.
  hilux(part,reach){
    const skin=plastic('rim',0x1b1c1e,.5),cover=plastic('hub',0x232427,.62),dark=plastic('dark',0x0d0e10,.55),trim=plastic('trim',0xbcbfc2,.3,{metalness:.6}),bright=plastic('bright',0xd4d7da,.18,{metalness:.92})
    rim(part,skin,reach,.0165)
    for(const s of [-1,1]){
      arm(part,cover,[[s*.045,.012,-.018],[s*.095,.016,-.012],[s*.14,.014,-.006],[s*.176,.010,0]],[.074,.066,.060,.064,.090],.022,{square:4})
      arm(part,trim,[[s*.052,-.050,-.003],[s*.046,-.088,-.003],[s*.038,-.126,-.001],[s*.040,-.168,.003]],[.016,.022,.030,.046],.016,{square:3,along:24})
      block(part,dark,.046,.040,.004,s*.110,.014,.0002,.003,0,0,-s*.03)
      for(const y of [.0245,.0045])for(const x of [-.011,.011])block(part,cover,.0185,.0150,.003,s*.110+x,y,.0026,.0015,0,0,-s*.03)
    }
    cushion(part,trim,outline(mirrored([[0,-.140],[.030,-.140],[.052,-.176],[0,-.182]]),.006),{front:.003,back:-.012,crown:.001,soft:.004})
    cushion(part,cover,outline(mirrored([[0,.056],[.056,.052],[.080,.036],[.078,-.012],[.058,-.062],[.034,-.082],[0,-.084]]),.018,160),{front:.013,back:-.034,crown:.007,soft:.009,flare:.003})
    const oval=(wide,tall,y,size)=>{
      const o=mesh(part,new T.TorusGeometry(1,size/wide,8,56),bright,0,y,.0136)
      o.scale.set(wide,tall,wide)
    }
    oval(.0265,.0180,.004,.0019);oval(.0092,.0165,.004,.0016);oval(.0195,.0068,.0125,.0016)
    column(part,dark,.042)
  },
  // Land Cruiser of the 70 series before the air bag: a plain rim, a tall pad
  // with the name and two pairs of arms that leave its corners.
  lc78(part,reach){
    const skin=plastic('rim',0x1b1c1d,.5),cover=plastic('hub',0x2a2b2d,.68),dark=plastic('dark',0x0d0d0e,.7)
    rim(part,skin,reach,.0135)
    for(const s of [-1,1]){
      arm(part,cover,[[s*.050,.022,-.020],[s*.095,.026,-.014],[s*.140,.024,-.006],[s*.177,.020,0]],[.040,.036,.035,.040,.062],.018,{square:4})
      arm(part,cover,[[s*.040,-.040,-.020],[s*.066,-.080,-.014],[s*.090,-.116,-.006],[s*.108,-.141,0]],[.036,.032,.031,.036,.058],.018,{square:4})
    }
    const edge=outline(mirrored([[0,.050],[.066,.048],[.074,.010],[.058,-.060],[0,-.062]]),.016,160)
    cushion(part,cover,edge,{front:.010,back:-.034,crown:.005,soft:.008,flare:.003})
    seam(part,dark,outline(mirrored([[0,.036],[.050,.034],[.055,.008],[.044,-.044],[0,-.046]]),.011,140),.0092,.0006)
    word(part,['TOYOTA'],.056,.0098,0,-.004,.0108,{ink:'#b9bbbd',font:'900 92px Arial, sans-serif'})
    column(part,dark,.040)
  },
  // Third Carens: two broad arms that droop, a round push with the maker's
  // oval in a bright ring, and a silver fork at the foot.
  carens(part,reach){
    const skin=plastic('rim',0x1c1d1f,.5),cover=plastic('hub',0x28292c,.66),dark=plastic('dark',0x0d0e10,.6),trim=plastic('trim',0xb4b6b8,.34,{metalness:.6})
    rim(part,skin,reach,.0158)
    for(const s of [-1,1]){
      arm(part,cover,[[s*.045,.010,-.018],[s*.095,.016,-.012],[s*.14,.012,-.006],[s*.176,.006,0]],[.084,.074,.066,.072,.092],.022,{square:4})
      arm(part,trim,[[s*.030,-.052,-.004],[s*.036,-.090,-.004],[s*.046,-.128,-.002],[s*.062,-.166,.003]],[.026,.022,.022,.030],.016,{square:3,along:24})
      block(part,dark,.040,.034,.004,s*.108,.012,.0002,.003,0,0,-s*.03)
      for(const y of [.021,.004])block(part,cover,.032,.0125,.003,s*.108,y,.0026,.0015,0,0,-s*.03)
    }
    cushion(part,dark,outline(mirrored([[0,-.040],[.030,-.044],[.040,-.120],[.022,-.150],[0,-.152]]),.010,120),{front:-.008,back:-.026,crown:.002,soft:.005})
    cushion(part,cover,circle(.072,0,.002),{front:.004,back:-.036,crown:.004,soft:.012,flare:.003})
    mesh(part,new T.TorusGeometry(.0545,.0022,10,72),trim,0,.002,.0078)
    cushion(part,cover,circle(.0525,0,.002),{front:.0125,back:-.004,crown:.004,soft:.005})
    const oval=k=>Array.from({length:73},(_,i)=>new T.Vector2(.0225*k*cos(i*PI/36),.004+.0118*k*sin(i*PI/36)))
    cushion(part,trim,oval(1),{front:.0152,back:.010,crown:.0005,soft:.001})
    cushion(part,dark,oval(.86),{front:.0156,back:.010,crown:.0004,soft:.0008})
    word(part,['KIA'],.027,.0105,0,.0035,.0160,{ink:'#d7dadd',font:'900 92px Arial, sans-serif'})
    column(part,dark,.042)
  },
  // Prado J150: a broad shield with the three ovals, two short arms with keys
  // and a silver fork that runs down to the foot of the rim.
  prado(part,reach){
    const skin=plastic('rim',0x1d1d1e,.5),cover=plastic('hub',0x2a2a2b,.66),dark=plastic('dark',0x0f1011,.6),trim=plastic('trim',0xb4b1a9,.36,{metalness:.5}),bright=plastic('mark',0xd3d6d9,.2,{metalness:.9})
    rim(part,skin,reach,.0160)
    for(const s of [-1,1]){
      arm(part,cover,[[s*.05,.016,-.018],[s*.1,.022,-.011],[s*.14,.022,-.005],[s*.176,.020,0]],[.070,.064,.060,.066,.092],.022,{square:4})
      block(part,trim,.050,.052,.004,s*.1095,.020,.0000,.003,0,0,s*.03)
      block(part,dark,.043,.046,.004,s*.1095,.020,.0016,.003,0,0,s*.03)
      for(const y of [.0325,.0195,.0065])block(part,cover,.036,.0105,.003,s*.1095,y,.0036,.0015,0,0,s*.03)
      arm(part,trim,[[s*.060,-.036,-.004],[s*.056,-.080,-.004],[s*.060,-.125,-.001],[s*.078,-.158,.004]],[.030,.030,.030,.040],.017,{square:3,along:26})
    }
    cushion(part,cover,outline(mirrored([[0,.060],[.060,.056],[.088,.044],[.086,.006],[.068,-.040],[.044,-.074],[0,-.080]]),.016,160),{front:.012,back:-.034,crown:.007,soft:.008,flare:.003})
    seam(part,dark,outline(mirrored([[0,.052],[.055,.048],[.076,.038],[.074,.006],[.058,-.034],[.036,-.064],[0,-.069]]),.014,150),.0100,.0006)
    // The emblem: a wide oval, an upright one and a flat one across the top.
    for(const [a,b,y] of [[.0235,.0158,0],[.0062,.0140,.0010],[.0150,.0058,.0078]]){
      const line=Array.from({length:48},(_,i)=>new T.Vector3(a*cos(i*PI/24),.006+y+b*sin(i*PI/24),.0172))
      mesh(part,new T.TubeGeometry(new T.CatmullRomCurve3(line,true),64,.0013,6,true),bright)
    }
      column(part,dark,.042)
    },
  // Duster of 2012: a broad almond over two arms, a short foot with a black
  // insert, and the diamond in relief on a bright ring.
  duster(part,reach){
    const skin=plastic('rim',0x232427,.52),cover=plastic('hub',0x35373a,.68),dark=plastic('dark',0x0d0e10,.6),gloss=plastic('gloss',0x0b0b0c,.16),metal=plastic('mark',0xcfd2d5,.2,{metalness:.9})
    rim(part,skin,reach,.0162)
    for(const s of [-1,1])arm(part,skin,[[s*.07,.020,-.016],[s*.115,.022,-.011],[s*.150,.018,-.005],[s*.170,.010,0]],[.058,.046,.050,.076],.022,{square:3.4,along:22})
    arm(part,skin,[[0,-.060,-.014],[0,-.105,-.009],[0,-.145,-.004],[0,-.170,0]],[.092,.078,.084,.100],.020,{square:3.6,along:22})
    cushion(part,gloss,outline(mirrored([[0,-.074],[.036,-.074],[.032,-.150],[0,-.153]]),.007,100),{front:.0045,back:-.012,crown:.002,soft:.004})
    cushion(part,cover,outline(mirrored([[0,.066],[.058,.062],[.104,.044],[.130,.016],[.112,-.018],[.066,-.064],[.030,-.086],[0,-.090]]),.026,190),{front:.016,back:-.032,crown:.010,soft:.012,flare:.004})
    mesh(part,new T.TorusGeometry(.0335,.0016,8,56),dark,0,.002,.0150)
    // Two bevelled bands make the diamond, dark in its middle.
    for(const [r,m,z] of [[.0235,metal,.0166],[.0178,dark,.0170],[.0160,metal,.0173],[.0095,dark,.0177]])mesh(part,new T.CylinderGeometry(r*.94,r,.0014,4),m,0,.002,z,PI/2,0,0).scale.set(.76,1,1)
    column(part,dark,.042)
  },
  // Corolla Cross: a thick leather rim, a soft shield in a bright line that
  // runs on down the two legs of the lower spoke, and round pads with keys.
  corollacross(part,reach){
    const skin=plastic('rim',0x1b1c1e,.52),cover=plastic('hub',0x27282b,.66),dark=plastic('dark',0x0f1012,.5),trim=plastic('trim',0xc2c5c8,.28,{metalness:.7}),chrome=plastic('chrome',0xd9dcdf,.14,{metalness:.95})
    rim(part,skin,reach,.0162)
    const face=[[0,.055],[.066,.052],[.088,.040],[.094,.010],[.078,-.036],[.040,-.088],[0,-.094]]
    for(const s of [-1,1]){
      arm(part,cover,[[s*.06,-.004,-.018],[s*.10,.000,-.012],[s*.14,.004,-.006],[s*.176,.008,0]],[.082,.076,.070,.074,.098],.022,{square:4})
      cushion(part,dark,circle(.0215,s*.119,.007),{front:.0035,back:-.006,crown:.001,soft:.003})
      cushion(part,cover,circle(.0085,s*.119,.007),{front:.0050,back:-.004,crown:.0006,soft:.0015})
      for(const y of [.019,-.004])block(part,dark,.0135,.018,.004,s*.148,y+.002,.0015,.002,0,0,s*-.05)
      block(part,dark,.056,.013,.004,s*.124,-.0245,.0005,.002,0,0,s*.05)
      // Lower spoke: one leg on each side, bright on the outside.
      arm(part,cover,[[s*.070,-.040,-.012],[s*.054,-.086,-.009],[s*.046,-.130,-.006],[s*.046,-.170,-.002]],[.034,.030,.030,.040],.020,{square:4,along:22})
      mesh(part,new T.TubeGeometry(new T.CatmullRomCurve3([[0,.0562,.0018],[s*.030,.0555,.0018],[s*.068,.0535,.0018],[s*.092,.040,.0018],[s*.0975,.009,.0014],[s*.082,-.036,.0010],[s*.061,-.085,.0014],[s*.052,-.130,.0045],[s*.049,-.163,.0085]].map(p=>new T.Vector3(...p))),64,.0025,8),trim)
    }
    cushion(part,trim,outline(mirrored([[0,-.158],[.050,-.158],[.052,-.170],[0,-.176]]),.005,100),{front:.009,back:-.010,crown:.001,soft:.003})
    cushion(part,cover,outline(mirrored(face),.016,170),{front:.0125,back:-.034,crown:.008,soft:.010,flare:.003})
    seam(part,dark,outline(mirrored(face.map(([x,y])=>[x*.74,y*.74+.001])),.012,140),.0128,.0005)
    // Three ovals in relief.
    const oval=(a,b,y,r)=>mesh(part,new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:48},(_,i)=>new T.Vector3(a*cos(i*PI/24),y+b*sin(i*PI/24),.0148)),true),96,r,8,true),chrome)
    oval(.0290,.0190,.006,.0021);oval(.0082,.0182,.006,.0017);oval(.0200,.0070,.0150,.0017)
    column(part,dark,.042)
  },
  // Chevrolet and GMC trucks of 1978 to 1987: a round section all the way, two
  // broad flat arms that widen towards a square horn cover, and the gold tie
  // on a black plate with a bright edge.
  squarebody(part,reach){
    const skin=plastic('rim',0x1b1c1e,.6),cover=plastic('hub',0x222326,.68),dark=plastic('dark',0x09090a,.45),metal=plastic('plate',0xc9ccd0,.25,{metalness:.85})
    rim(part,skin,reach,.0135)
    for(const k of [.0045,-.0045])mesh(part,new T.TorusGeometry(reach-.0135+k,.0007,5,96),dark,0,0,.0129)
    cushion(part,cover,outline(mirrored([[0,.030],[.060,.029],[.112,.017],[.181,.004],[.181,-.034],[.112,-.036],[.060,-.044],[0,-.045]]),.010,170),{front:.0015,back:-.030,crown:.004,soft:.008,flare:.002})
    cushion(part,cover,outline(mirrored([[0,.034],[.060,.034],[.061,-.040],[0,-.040]]),.007,120),{front:.0125,back:-.020,crown:.002,soft:.004,flare:.002})
    seam(part,dark,outline(mirrored([[0,.029],[.055,.029],[.056,-.034],[0,-.034]]),.006,120),.0132,.0006)
    block(part,metal,.0440,.0158,.003,0,.010,.0142,.0014)
    block(part,dark,.0415,.0133,.0034,0,.010,.0146,.0012)
    column(part,dark,.036)
    return {tie:[.029,0,.010,.0160]}
  },
  // Chevrolet N series of the 2010s, that is Isuzu: a slim rim, four arms in two
  // pairs and a wide pad with round shoulders, all in the same dark grey.
  nqr(part,reach){
    const skin=plastic('rim',0x232427,.58),cover=plastic('hub',0x35373b,.72),dark=plastic('dark',0x131415,.7)
    rim(part,skin,reach,.0128)
    for(const s of [-1,1]){
      arm(part,cover,[[s*.060,.010,-.018],[s*.120,.018,-.011],[s*.181,.030,-.001]],[.052,.044,.040,.050],.020,{square:4,along:12})
      arm(part,cover,[[s*.045,-.050,-.018],[s*.088,-.100,-.011],[s*.124,-.138,-.001]],[.048,.040,.036,.044],.020,{square:4,along:12})
    }
    cushion(part,cover,outline(mirrored([[0,.062],[.070,.058],[.104,.028],[.098,-.040],[.066,-.078],[0,-.084]]),.024,150),{front:.018,back:-.032,crown:.007,soft:.011,flare:.005})
    seam(part,dark,outline(mirrored([[0,.050],[.062,.046],[.090,.022],[.085,-.034],[.058,-.066],[0,-.071]]),.020,120),.0158,.0006)
    column(part,dark,.042)
    return {tie:[.040,0,-.006,.0205]}
  },
  // Volvo buses of the 2010s: a rim of 45 cm, four arms that leave a tall pad
  // almost level, and the iron mark with its bar across it.
  volvobus(part,reach){
    const skin=plastic('rim',0x1d1e20,.56),cover=plastic('hub',0x2b2d30,.7),dark=plastic('dark',0x111214,.66),bright=plastic('mark',0xc9cdd0,.24,{metalness:.9})
    rim(part,skin,reach,.0150)
    for(const s of [-1,1]){
      arm(part,cover,[[s*.060,.030,-.018],[s*.115,.044,-.011],[s*.176,.056,-.001]],[.046,.038,.034,.046],.020,{square:4,along:12})
      arm(part,cover,[[s*.056,-.046,-.018],[s*.106,-.082,-.011],[s*.152,-.112,-.001]],[.046,.038,.034,.046],.020,{square:4,along:12})
      for(const y of [.030,.012,-.006])block(part,dark,.026,.013,.003,s*.078,y,.0150,.0015)
    }
    cushion(part,cover,outline(mirrored([[0,.076],[.074,.072],[.100,.050],[.094,-.044],[.062,-.092],[0,-.098]]),.022,150),{front:.018,back:-.032,crown:.007,soft:.011,flare:.005})
    seam(part,dark,outline(mirrored([[0,.062],[.052,.058],[.060,.036],[.056,-.036],[.040,-.074],[0,-.080]]),.018,120),.0160,.0006)
    mesh(part,new T.TorusGeometry(.0175,.0026,10,48),bright,0,.004,.0262)
    block(part,bright,.052,.0032,.002,0,.004,.0268,.0008,0,0,.72)
    column(part,dark,.044)
  },
  // International 4300: a thick rim, two broad arms that fall a little towards
  // it, each with its switch, and a deep pad with the diamond under a crease.
  durastar(part,reach){
    const skin=plastic('rim',0x18191a,.55),cover=plastic('hub',0x2b2c2e,.7),dark=plastic('dark',0x0c0c0d,.6),line=plastic('line',0x55575a,.5)
    rim(part,skin,reach,.0135)
    for(const s of [-1,1]){
      arm(part,cover,[[s*.050,-.012,-.018],[s*.110,-.022,-.012],[s*.178,-.030,-.001]],[.082,.072,.074,.096],.024,{square:4,along:14})
      cushion(part,dark,outline([[s*.098,.010],[s*.140,.006],[s*.150,-.036],[s*.103,-.040]],.007,60),{front:.0065,back:-.01,crown:.001,soft:.003})
    }
    cushion(part,cover,outline(mirrored([[0,.068],[.058,.062],[.086,.034],[.092,-.040],[.072,-.064],[0,-.068]]),.020,150),{front:.020,back:-.032,crown:.008,soft:.012,flare:.005})
    // The crease runs down from both sides to the foot of the diamond.
    for(const s of [-1,1])mesh(part,new T.TubeGeometry(new T.CatmullRomCurve3([[s*.070,-.002,.0125],[s*.040,-.002,.0175],[0,-.034,.0195]].map(p=>new T.Vector3(...p))),16,.0011,5),dark)
    for(const [r,m,z] of [[.0235,line,.0202],[.0205,dark,.0205],[.0125,line,.0208],[.0095,dark,.0211]])mesh(part,new T.CircleGeometry(r,4),m,0,.006,z).scale.set(.88,1,1)
    column(part,dark,.040)
  },
  // Second Sprinter: a thick rim, two short arms to each side that leave a
  // slot between them, and a broad cover with the star of the maker.
  sprinter(part,reach){
    const skin=plastic('rim',0x1d1e20,.55),cover=plastic('hub',0x2a2b2e,.68),dark=plastic('dark',0x0e0f10,.65),bright=plastic('star',0xc6c9cc,.24,{metalness:.85})
    rim(part,skin,reach,.0162)
    for(const s of [-1,1]){
      arm(part,cover,[[s*.060,.012,-.018],[s*.105,.014,-.012],[s*.145,.012,-.006],[s*.177,.008,0]],[.058,.050,.048,.056,.080],.021,{square:4})
      arm(part,cover,[[s*.040,-.050,-.018],[s*.068,-.084,-.012],[s*.094,-.116,-.005],[s*.112,-.137,0]],[.050,.045,.045,.052,.074],.021,{square:4})
    }
    cushion(part,cover,outline(mirrored([[0,.062],[.052,.059],[.092,.040],[.096,-.004],[.074,-.052],[.044,-.078],[0,-.082]]),.022,160),{front:.012,back:-.034,crown:.009,soft:.012,flare:.004})
    seam(part,dark,outline(mirrored([[0,.047],[.044,.045],[.074,.031],[.077,-.002],[.059,-.041],[.036,-.060],[0,-.063]]),.018,140),.0146,.0006)
    mesh(part,new T.TorusGeometry(.0195,.0016,8,48),bright,0,-.004,.0216)
    for(let k=0;k<3;k++){
      const a=PI/2+k*2*PI/3,s=new T.Shape([[.0190*cos(a),.0190*sin(a)],[.0030*cos(a+PI/3),.0030*sin(a+PI/3)],[0,0],[.0030*cos(a-PI/3),.0030*sin(a-PI/3)]].map(p=>new T.Vector2(...p)))
      mesh(part,new T.ExtrudeGeometry(s,{depth:.0014,bevelEnabled:false}),bright,0,-.004,.0208)
    }
    column(part,dark,.040)
  },
  // Dart, from the Aspen: a thin rim and one broad padded bar across it, in
  // the colour of the cabin, under a brow. In the Special Edition the brow is
  // of wood with a bright edge.
  dart(part,reach,{colour=0x242322,wood=false}){
    const tint=k=>new T.Color(colour).multiplyScalar(k)
    const skin=plastic('rim',tint(.92),.42),cover=plastic('hub',tint(1),.6),dark=plastic('dark',tint(.55),.7)
    rim(part,skin,reach,.0112,{fingers:36})
    for(const s of [-1,1])arm(part,cover,[[s*.09,-.012,-.02],[s*.13,-.010,-.012],[s*.181,-.006,-.001]],[.05,.052,.056,.066],.02,{square:4,along:10})
    cushion(part,cover,outline(mirrored([[0,.012],[.075,.011],[.152,.014],[.158,-.012],[.140,-.040],[.07,-.054],[0,-.058]]),.016,150),{front:.010,back:-.03,crown:.007,soft:.010,flare:.004})
    const brow=outline(mirrored([[0,.054],[.03,.048],[.09,.026],[.152,.019],[.150,.010],[.075,.008],[0,.008]]),.007,150)
    if(wood){
      cushion(part,plastic('trim',0xc4c7ca,.22,{metalness:.9}),brow,{front:.007,back:-.03,crown:.001,soft:.003})
      const map=walnut()?.clone()
      if(map){map.repeat.set(5,5);map.needsUpdate=true}
      const face=shrink(brow,.0032).slice(1),shape=new T.Shape(face)
      mesh(part,new T.ShapeGeometry(shape),plastic('wood',0xffffff,.34,{map}),0,0,.0076)
      seam(part,dark,shrink(brow,.0085),.0078,.0006)
    }else cushion(part,dark,brow,{front:.005,back:-.03,crown:.001,soft:.004})
    column(part,dark,.036)
  }
}
/** Draw the wheel of one model on `part`. False if there is none. */
export function periodWheel(part,style,reach,trim={}){
  const draw=wheels[style]
  if(!draw)return false
  return draw(part,reach,trim)||{}
}
