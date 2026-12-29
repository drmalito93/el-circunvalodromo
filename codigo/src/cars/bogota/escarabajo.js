import * as T from 'three'
import {group,mesh,block,batch,tube,surface,canvasMap} from '../dacia1300/cabParts.js'
import {common,column,cloth} from './interior.js'
import {finishes,weave,pad,beam,knob,seat,pedals,belt,visors,handbrake,gaiter} from './upholstery.js'

// Cabin of the Mexican Beetle of 1997 in Clásico trim, after the brochure
// "Sedan '97": a black padded dash, one clock with violet light, a ribbed panel
// beside it and seats in dark velour. Metres, in the car's frame.
const WHEEL=[-.30,.885,-.22],FACE=-.468,RADIUS=.0535,CLOCK=[-.306,.864]
export const beetleClock={at:[...CLOCK,FACE+.004],size:2*RADIUS,dial:[0,0,RADIUS*.98]}
export const beetleFace=()=>new T.Shape(Array.from({length:64},(_,i)=>new T.Vector2(RADIUS*Math.cos(i*Math.PI/32),RADIUS*Math.sin(i*Math.PI/32))))

/** Speedometer to 160 km/h with the fuel gauge and the lamps in its foot. */
export function beetleDial({width}){
  return canvasMap(1024,1024,(c,w,h)=>{
    const R=RADIUS/width*w,ink='#d3cbff',soft='#8f86d8',top=160,angle=v=>(v/top*1.44-.72)*Math.PI
    c.fillStyle='#0b0a12';c.fillRect(0,0,w,h)
    c.translate(w/2,h/2);c.textAlign='center';c.textBaseline='middle'
    const haze=c.createRadialGradient(0,0,R*.15,0,0,R)
    haze.addColorStop(0,'#1d1740');haze.addColorStop(.75,'#17122f');haze.addColorStop(1,'#08070d')
    c.fillStyle=haze;c.beginPath();c.arc(0,0,R,0,7);c.fill()
    for(let v=0;v<=top;v+=5){
      const big=v%20===0,mid=v%10===0
      c.save();c.rotate(angle(v));c.fillStyle=mid?ink:soft
      c.fillRect(-R*(big?.014:.007),-R*.95,R*(big?.028:.014),R*(big?.15:mid?.11:.07));c.restore()
      if(!big)continue
      c.fillStyle=ink;c.font=`bold ${R*.155}px "Helvetica Neue", Arial, sans-serif`
      c.fillText(v,Math.sin(angle(v))*R*.67,-Math.cos(angle(v))*R*.67)
    }
    c.fillStyle=soft;c.font=`${R*.105}px Arial, sans-serif`;c.fillText('km/h',0,-R*.33)
    // Odometer, and the fuel gauge under it.
    c.fillStyle='#030304';c.fillRect(-R*.27,R*.20,R*.54,R*.145)
    c.fillStyle='#f0eefc';c.font=`${R*.125}px Arial, sans-serif`
    ;[...'028416'].forEach((n,i)=>c.fillText(n,(i-2.5)*R*.087,R*.277))
    c.strokeStyle=ink;c.lineWidth=R*.018;c.beginPath();c.arc(0,R*1.02,R*.50,-Math.PI*.76,-Math.PI*.24);c.stroke()
    for(let i=0;i<5;i++){
      c.save();c.translate(0,R*1.02);c.rotate((-.26+.13*i)*Math.PI);c.fillStyle=i?ink:'#ff5a40';c.fillRect(-R*.011,-R*.58,R*.022,R*(i%2?.07:.11));c.restore()
    }
    c.fillStyle=ink;c.font=`bold ${R*.095}px Arial, sans-serif`;c.fillText('R',-R*.40,R*.80);c.fillText('1/1',R*.40,R*.80)
    c.save();c.translate(0,R*1.02);c.rotate(.13*Math.PI);c.fillStyle='#ff5a30';c.fillRect(-R*.012,-R*.54,R*.024,R*.34);c.restore()
    // Oil, generator, high beam and turn signals, unlit.
    for(const [x,tone] of [[-.40,'#4a1512'],[-.30,'#4a1512'],[.30,'#16244f'],[.40,'#143a20']]){
      c.fillStyle=tone;c.beginPath();c.arc(x*R,R*.44,R*.032,0,7);c.fill()
    }
  })
}

// Velour "Punkt Diagonale": violet grey with rows of fine slanted dots.
function velour(){
  if(typeof document==='undefined')return null
  const map=canvasMap(256,256,(c,w,h)=>{
    let seed=97
    const chance=()=>(seed=seed*16807%2147483647)/2147483647
    c.fillStyle='#4d475c';c.fillRect(0,0,w,h)
    for(let i=0;i<5200;i++){
      c.fillStyle=chance()>.5?'rgba(150,140,175,.11)':'rgba(10,8,18,.16)'
      c.fillRect(chance()*w,chance()*h,2,2)
    }
    for(let y=0;y<16;y++)for(let x=0;x<16;x++){
      if((x+y)%2)continue
      c.fillStyle=(x+3*y)%8<2?'#86658a':'#2f2a3d'
      c.save();c.translate((x+.5)*w/16,(y+.5)*h/16);c.rotate(-.8);c.fillRect(-3.4,-1.2,6.8,2.4);c.restore()
    }
  })
  map.wrapS=map.wrapT=T.RepeatWrapping
  return map
}

// Half width inside the doors, a little in from the sheet metal.
const SIDES=[[-.90,.590],[-.70,.594],[-.50,.606],[-.30,.638],[-.10,.656],[.10,.662],[.30,.652],[.50,.642],[.70,.630],[.90,.612],[1.10,.560],[1.30,.48]]
function wide(z){
  let i=SIDES.findIndex(p=>p[0]>=z)
  if(i<1)return SIDES[i?SIDES.length-1:0][1]
  const [a,b]=[SIDES[i-1],SIDES[i]]
  return a[1]+(b[1]-a[1])*(z-a[0])/(b[0]-a[0])
}
const rounded=(x0,x1,y0,y1,r)=>{
  const s=new T.Shape()
  s.moveTo(x0+r,y0);s.lineTo(x1-r,y0);s.absarc(x1-r,y0+r,r,-Math.PI/2,0);s.lineTo(x1,y1-r);s.absarc(x1-r,y1-r,r,0,Math.PI/2)
  s.lineTo(x0+r,y1);s.absarc(x0+r,y1-r,r,Math.PI/2,Math.PI);s.lineTo(x0,y0+r);s.absarc(x0+r,y0+r,r,Math.PI,Math.PI*1.5)
  return s
}
// A frame that stands out of the dash, with a rounded lip.
function frame(o,mat,outer,inner,deep){
  outer.holes.push(new T.Path(inner.getPoints(10).reverse()))
  mesh(o,new T.ExtrudeGeometry(outer,{depth:deep,curveSegments:14,bevelEnabled:true,bevelSize:.0025,bevelOffset:-.0025,bevelThickness:.003,bevelSegments:4}),mat,0,0,FACE-.006)
}

function dash(o,m){
  // Padded top from the screen, the flat band of the instruments and the
  // rolled lower edge.
  const profile=[[-.565,.985],[-.545,1.004],[-.49,1.000,.02],[-.440,.984,.022],[-.434,.950,.018],[-.466,.932,.006],[FACE,.925],[FACE,.792,.004],[-.446,.786,.012],[-.444,.758,.014],[-.47,.742,.01],[-.565,.735]]
  beam(o,m.dash,profile,-.596,.596,{bow:.022,ends:false,tuck:[-.46,-.64]})
  beam(o,m.black,[[-.88,.86],[-.60,.96],[-.55,.96],[-.55,.73],[-.88,.70]],-.47,.47,{ends:false})
  // Demister slots along the glass.
  for(const x of [-.30,.02,.34])block(o,m.rubber,.21,.004,.010,x,1.0035,-.525,.001,.05)

  // Outer grille with upright ribs.
  block(o,m.rubber,.190,.062,.004,-.490,.868,FACE+.001,.001)
  for(let i=0;i<22;i++)block(o,m.dash,.0034,.062,.007,-.581+i*.00867,.868,FACE+.003,.001)
  block(o,m.rubber,.080,.062,.004,.552,.868,FACE+.001,.001)
  for(let i=0;i<9;i++)block(o,m.dash,.0034,.062,.007,.5175+i*.00867,.868,FACE+.003,.001)

  // Hump round the clock and the ribbed panel beside it.
  frame(o,m.dash,rounded(-.384,-.132,.797,.934,.034),rounded(-.372,-.144,.804,.925,.028),.024)
  mesh(o,new T.ShapeGeometry(rounded(-.374,-.142,.802,.927,.028),10),m.black,0,0,FACE+.0015)
  mesh(o,new T.TorusGeometry(RADIUS+.0022,.0032,10,56),m.dash,...CLOCK,FACE+.006)
  mesh(o,new T.TorusGeometry(RADIUS-.0008,.0009,8,56),m.metal,...CLOCK,FACE+.0082)
  for(let i=0;i<11;i++)for(let k=0;k<2;k++)block(o,m.dash,.0036,.024,.005,-.231+i*.0072,.899-k*.027,FACE+.003,.001)
  block(o,m.dash,.080,.036,.006,-.195,.829,FACE+.003,.003)
  knob(o,m.black,m.metal,-.195,.830,FACE+.006,.0095,.013)

  // Centre: switches with the hazard flasher above, the radio below.
  const panel=(x0,x1,y0,y1)=>{
    const g=new T.ExtrudeGeometry(rounded(x0,x1,y0,y1,.005),{depth:.004,bevelEnabled:true,bevelSize:.0015,bevelOffset:-.0015,bevelThickness:.0015,bevelSegments:2,curveSegments:5})
    mesh(o,g,m.trim,0,0,FACE)
  }
  panel(-.122,.072,.874,.927);panel(-.122,.072,.803,.869)
  for(const [x,mat] of [[-.095,m.black],[-.062,m.black],[.040,m.hazard]]){
    block(o,m.rubber,.029,.030,.006,x,.900,FACE+.005,.002)
    block(o,mat,.023,.024,.010,x,.900,FACE+.007,.002,-.12)
  }
  for(const y of [.893,.907])block(o,m.metal,.030,.0016,.001,-.010,y,FACE+.0062)
  // The radio: a lit scale over its keys, between two knobs.
  block(o,m.black,.178,.050,.007,-.025,.836,FACE+.0055,.003)
  mesh(o,new T.PlaneGeometry(.092,.018),m.scale,-.025,.846,FACE+.0094)
  for(let i=0;i<6;i++)block(o,m.dash,.013,.008,.004,-.0625+i*.015,.823,FACE+.0095,.001)
  for(const x of [-.094,.044])knob(o,m.black,m.metal,x,.836,FACE+.008,.0105,.014)

  // Glove box with its round knob.
  panel(.080,.506,.803,.927)
  const lid=rounded(.086,.500,.809,.921,.006).getPoints(6).map(p=>new T.Vector3(p.x,p.y,FACE+.0056))
  mesh(o,new T.TubeGeometry(new T.CatmullRomCurve3(lid,true,'catmullrom',.02),180,.0009,5,true),m.rubber)
  mesh(o,new T.CylinderGeometry(.0125,.010,.012,24),m.metal,.293,.898,FACE+.0115,Math.PI/2)

  // Fresh-air knob under the lip, ashtray and key.
  knob(o,m.hazard,null,.180,.722,-.485,.0085,.014)
  block(o,m.dash,.115,.040,.050,-.025,.722,-.490,.008)
  mesh(o,new T.CylinderGeometry(.013,.016,.030,20),m.black,WHEEL[0]+.052,WHEEL[1]-.055,WHEEL[2]-.135,Math.PI/2-.42,0,.7)
}

function floor(o,m){
  const mat=m.carpet,front=-.95,step=-.62
  surface(o,mat,8,6,(u,v)=>[-.52+1.04*u,.28+.55*v,front+.20*(1-v)**2])
  for(const s of [-1,1]){
    surface(o,mat,6,6,(u,v)=>[s*(.49+.02*v),.27+.55*v,front+(step-front)*u])
    surface(o,mat,6,6,(u,v)=>[s*(.49+.02*v+(.11-.02*v)*u),.27+.55*v,step-.03*u])
    surface(o,mat,4,6,(u,v)=>{const z=-.645+.155*u;return [s*(wide(z)-.004),.27+.55*v,z]})
    surface(o,mat,18,4,(u,v)=>{const z=step+1.60*u;return [s*(wide(z)+.004),.24+.14*v,z]})
  }
  surface(o,mat,8,14,(u,v)=>{const z=step+1.60*v;return [(2*u-1)*wide(z),.275+.12*Math.max(0,(v-.72)/.28),z]})
  surface(o,mat,8,2,(u,v)=>[-.49+.98*u,.275,front+.18+(step-front-.18)*v])
  // The backbone, higher than in most cars.
  pad(o,mat,[.17,.20,1.50],{r:.055,crown:0},0,.320,.02)
  for(const s of [-1,1]){
    block(o,m.rubber,.33,.007,.44,s*.31,.281,-.42,.002)
    for(let i=0;i<13;i++)block(o,m.black,.29,.003,.010,s*.31,.286,-.60+i*.030)
  }
  pedals(o,m,WHEEL[0]+.02,.44,-.70)
  gaiter(o,m,0,.415,-.17,.048,.05)
  handbrake(o,m,0,.425,.20)
  // The two heater levers beside it.
  for(const s of [-1,1]){
    tube(o,m.metal,.0045,[[s*.032,.42,.12],[s*.032,.475,.075]],1,8)
    mesh(o,new T.SphereGeometry(.0095,14,10),s<0?m.hazard:m.black,s*.032,.480,.072)
  }
}

function sides(o,m){
  for(const s of [-1,1]){
    const wall=(y,z,out=0)=>s*(wide(z)-.004*((y-.5)/.4)**2-out)
    const sheet=(mat,from,to,y0,y1,out=0)=>{
      const uv=surface(o,mat,14,8,(u,v)=>{const z=from+(to-from)*u,y=y0+(y1-y0)*v;return [wall(y,z,out),y,z]}).geometry.attributes.uv
      for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*(to-from)*5,uv.getY(i)*(y1-y0)*5)
    }
    // Door and rear quarter: vinyl with a band of the seat cloth.
    for(const [from,to] of [[-.500,.322],[.342,1.02]]){
      sheet(m.vinyl,from,to,.30,.935)
      sheet(m.cloth,from+.05,to-.05,.60,.86,.004)
      for(const y of [.60,.86])tube(o,m.black,.0026,Array.from({length:7},(_,i)=>{const z=from+.05+(to-from-.10)*i/6;return [wall(y,z,.005),y,z]}),14,6)
      tube(o,m.dash,.012,Array.from({length:7},(_,i)=>{const z=from+(to-from)*i/6;return [wall(.935,z,.014),.938,z]}),16,8)
    }
    // Arm rest that doubles as the pull, catch, winder and pocket.
    pad(o,m.vinyl,[.055,.045,.34],{r:.019,crown:0},wall(.63,.03,.030),.630,.03)
    tube(o,m.vinyl,.013,[[wall(.64,-.14,.030),.640,-.13],[wall(.70,-.21,.030),.70,-.205],[wall(.75,-.24,.006),.755,-.235]],14,10)
    block(o,m.black,.010,.040,.105,wall(.79,-.27,.007),.790,-.27,.004)
    block(o,m.metal,.007,.013,.072,wall(.79,-.27,.015),.790,-.265,.003)
    mesh(o,new T.CylinderGeometry(.016,.018,.018,20),m.black,wall(.53,-.29,.010),.53,-.29,0,0,Math.PI/2)
    tube(o,m.black,.0055,[[wall(.53,-.29,.020),.53,-.29],[wall(.56,-.27,.026),.565,-.265],[wall(.59,-.25,.028),.592,-.245]],8,8)
    mesh(o,new T.SphereGeometry(.012,14,10),m.black,wall(.59,-.25,.040),.594,-.244)
    pad(o,m.vinyl,[.030,.12,.46],{r:.013,crown:0},wall(.39,-.08,.013),.390,-.08)
    pad(o,m.vinyl,[.050,.042,.30],{r:.018,crown:0},wall(.66,.70,.024),.660,.70)
    // Boxes over the rear wheels.
    surface(o,m.carpet,20,3,(u,v)=>{const a=Math.PI*(1.08-1.16*u);return [s*(.465+.17*v),.313+.345*Math.sin(a),1.2-.345*Math.cos(a)]})
    mesh(o,new T.CircleGeometry(.345,28,-.1,Math.PI+.2),m.carpet,s*.465,.313,1.2,0,Math.PI/2)
    belt(o,m,s,[.625,.560],.38,1.20,.345)
  }
}

export function beetleCabin(groups){
  const page=typeof document!=='undefined',scale=page?canvasMap(512,100,(c,w,h)=>{
    c.fillStyle='#0a0d0b';c.fillRect(0,0,w,h);c.fillStyle='#9be08c';c.textAlign='center'
    c.font='bold 26px Arial, sans-serif'
    '88 92 96 100 104 108'.split(' ').forEach((t,i)=>c.fillText(t,46+i*84,36))
    '53 60 80 100 130 160'.split(' ').forEach((t,i)=>c.fillText(t,46+i*84,90))
    c.fillRect(20,49,w-40,3);c.fillStyle='#ff6038';c.fillRect(318,8,5,84)
  }):null
  const m=finishes({...common(),
    dash:{color:0x17171a,roughness:.68},trim:{color:0x212126,roughness:.5},vinyl:{color:0x1e1d21,roughness:.6},cloth:cloth(velour(),0x4d475c),
    carpet:cloth(weave('#1a1a1d',[['#2a2a2e',500,2]]),0x1a1a1d),roof:{color:0xb4b1a8,roughness:.95},hazard:{color:0xa3151a,roughness:.4},
    scale:{map:scale,emissive:0xffffff,emissiveMap:scale,emissiveIntensity:.3,roughness:.4}})
  const o=group(groups.interior)
  dash(o,m)
  column(o,m,...WHEEL)
  floor(o,m)
  sides(o,m)
  // Front seats with head rests; the bench, its back and the shelf behind.
  for(const s of [-1,1])seat(o,m,{x:s*.305,z:.24,y:.485,wide:.49,back:.56,lean:.25,bolster:.016,rest:true})
  pad(o,m.vinyl,[1.05,.22,.46],{r:.05,crown:.004},0,.455,.80,.10)
  pad(o,m.cloth,[1.0,.05,.40],{r:.02,crown:.012},0,.570,.80,.10)
  const back=group(o,0,.55,1.00,.26-Math.PI/2)
  pad(back,m.vinyl,[1.05,.11,.48],{r:.045,crown:.004},0,0,.24)
  pad(back,m.cloth,[1.0,.04,.41],{r:.018,crown:.012},0,.05,.245)
  for(const s of [-1,1])tube(back,m.black,.002,[[s*.17,.0735,.05],[s*.17,.0745,.24],[s*.17,.0735,.44]],10,6)
  // Well behind the bench, closed up to the tail glass.
  surface(o,m.carpet,12,6,(u,v)=>{
    const half=.53-.14*v
    return [half*(2*u-1),1.000+.075*v,1.10+.325*v-.10*(2*u-1)**2*v]
  })
  visors(o,m,{x:.255,y:1.345,z:-.262,wide:.35,tilt:-.30})
  // The mirror hangs from the frame of the screen.
  tube(o,m.black,.0055,[[0,1.352,-.330],[0,1.312,-.318]],1,8)
  // The lining narrows to the screens at both ends, under a roof that rounds
  // off faster towards the tail: [z, height, half width, fall at the sides].
  const crown=[[-.345,1.333,.43,1.3],[-.30,1.372,.47,1.35],[-.20,1.416,.515,1.45],[0,1.455,.535,1.5],[.20,1.473,.54,1.5],[.40,1.478,.54,1.5],[.60,1.470,.535,1.65],[.80,1.441,.51,1.8],[.90,1.415,.49,2],[1.00,1.378,.46,2.2],[1.09,1.334,.425,2.5],[1.14,1.308,.40,2.7]]
  surface(o,m.roof,14,crown.length-1,(u,v,i,j)=>{
    const [z,y,half,fall]=crown[j],x=half*(2*u-1)
    return [x,y-fall*x**4,z]
  })
  batch(o)
  for(const part of o.children){
    part.name='interior '+(part.material.name??'')
    part.castShadow=part.receiveShadow=true
  }
}
