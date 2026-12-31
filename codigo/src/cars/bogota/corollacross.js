import * as T from 'three'
import {group,mesh,block,tube,surface,canvasMap} from '../dacia1300/cabParts.js'
import {common,cloth,column,furnish} from './interior.js'
import {finishes,weave,pad,beam,hood,ventSlats,knob} from './upholstery.js'

// Cabin and screen cluster of the Corolla Cross Hybrid, after press photographs
// of the SE-G sold in Colombia from 2021. The shell comes without a cabin, from
// tools/carros/corolla_cross.py. Metres in the car's own frame, nose at -Z.
const drawn=(w,h,draw)=>typeof document==='undefined'?null:canvasMap(w,h,draw)
const wheel=[-.36,1.0,-.42]
const {PI,sin,cos,abs,sign}=Math

/** Where the power needle points, from 0 at the foot of its arc to 1 at the
 * top: charging below the line, driving above it. */
export const powerSweep=({hybrid,condition}={})=>{
  if(!hybrid||condition?.failure)return 0
  const p=Math.max(-1,Math.min(1,hybrid.power))
  return p<0?.24+.19*p:.24+.76*p
}

/** Colour screen: power on the left, speed in the middle, fuel and heat on the right. */
export function crossDials({width,height,top,dials:[power,speed]}){
  const px=1536/width
  return drawn(1536,Math.round(height*px),(c,w,h)=>{
    const ink='#f2f5fb',at=(x,y)=>[w/2+x*px,h/2-y*px]
    c.fillStyle='#08090b';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    // Half circle for the speed, blue between two bright lines.
    const [sx,sy]=at(speed[0],speed[1]),R=speed[2]*px
    c.save();c.translate(sx,sy)
    const band=c.createRadialGradient(0,0,R*.68,0,0,R)
    band.addColorStop(0,'#1d1a86');band.addColorStop(.6,'#2f36d6');band.addColorStop(.84,'#2430b8');band.addColorStop(.86,'#5da2ff');band.addColorStop(1,'#3a78f0')
    c.fillStyle=band;c.beginPath();c.arc(0,0,R,PI,0);c.arc(0,0,R*.66,0,PI,true);c.closePath();c.fill()
    c.strokeStyle='#a9cbff';c.lineWidth=R*.012;c.beginPath();c.arc(0,0,R,PI,0);c.stroke()
    for(let i=0;i<=top/10;i++){
      const a=(i*10/top-.5)*PI,big=i%2===0
      c.save();c.rotate(a);c.fillStyle=ink;c.fillRect(-R*.008,-R*.99,R*.016,R*(big?.14:.08));c.restore()
      if(!big)continue
      c.fillStyle=ink;c.font=`bold ${R*.115}px Arial, sans-serif`;c.fillText(i*10,sin(a)*R*.765,-cos(a)*R*.765-R*.01)
    }
    const floor=c.createLinearGradient(0,-R*.22,0,R*.12)
    floor.addColorStop(0,'rgba(20,120,60,0)');floor.addColorStop(1,'rgba(30,150,70,.55)')
    c.fillStyle=floor;c.fillRect(-R*.62,-R*.22,R*1.24,R*.34)
    c.fillStyle='#d6e4ff';c.font=`${R*.085}px Arial, sans-serif`;c.fillText('km/h',0,-R*.56)
    c.fillStyle='#48e05a';c.font=`bold ${R*.10}px Arial, sans-serif`;c.fillText('ECO',-R*.36,-R*.32)
    c.fillStyle=ink;c.font=`${R*.085}px Arial, sans-serif`;c.fillText('Consumo',R*.12,-R*.42)
    c.fillStyle='#48e05a';c.font=`bold ${R*.135}px Arial, sans-serif`;c.fillText('23.4',R*.07,-R*.29);c.font=`${R*.08}px Arial, sans-serif`;c.fillText('km/L',R*.33,-R*.28)
    c.strokeStyle='#48e05a';c.lineWidth=R*.012;c.strokeRect(-R*.56,-R*.155,R*.27,R*.10)
    c.font=`bold ${R*.08}px Arial, sans-serif`;c.fillText('READY',-R*.425,-R*.103)
    c.fillStyle=ink;c.font=`bold ${R*.15}px Arial, sans-serif`;c.fillText('D',-R*.52,R*.05)
    c.font=`${R*.10}px Arial, sans-serif`;c.fillText('14°C',0,R*.05);c.font=`${R*.082}px Arial, sans-serif`;c.fillText('8 412 km',R*.48,R*.055)
    c.restore()
    // Power, as an arc on the left: off, charging, economy and full power.
    const arc=(o,side,from,to,colour)=>{
      // Fractions of the arc, from its foot to its top.
      c.strokeStyle=colour;c.beginPath();c.arc(0,0,o*.93,PI/2+side*from*PI,PI/2+side*to*PI,side<0);c.stroke()
    }
    const [gx,gy]=at(power[0],power[1]),G=power[2]*px
    c.save();c.translate(gx,gy);c.lineWidth=G*.12
    arc(G,1,.05,.24,'#3c7cf4');arc(G,1,.25,.62,'#b9d63a');arc(G,1,.63,1,'#4b6df0')
    c.lineWidth=G*.03;c.strokeStyle='#cfe0ff';c.beginPath();c.arc(0,0,G,PI*.55,PI*1.5);c.stroke()
    c.fillStyle=ink;c.font=`bold ${G*.22}px Arial, sans-serif`
    for(const [text,t,k] of [['CHG',.17,.50],['ECO',.45,.52],['PWR',.86,.52]])c.fillText(text,-sin(t*PI)*G*k,cos(t*PI)*G*k)
    c.fillText('OFF',G*.26,G*.93)
    c.restore()
    // Fuel over the heat of the engine, on the right.
    c.save();c.translate(...at(-power[0]+.002,power[1]));c.lineWidth=G*.12
    arc(G,-1,.55,1,'#3c62ea');arc(G,-1,.06,.36,'#3c62ea');arc(G,-1,.36,.44,'#e0342a')
    c.lineWidth=G*.03;c.strokeStyle='#cfe0ff';for(const [a,b] of [[-PI*.5,-PI*.05],[PI*.06,PI*.44]]){c.beginPath();c.arc(0,0,G,a,b);c.stroke()}
    c.fillStyle=ink
    for(const [text,t] of [['F',.90],['E',.58],['H',.42],['C',.10]])c.fillText(text,sin(t*PI)*G*.68,cos(t*PI)*G*.68)
    c.strokeStyle='#ffffff';c.lineWidth=G*.05
    for(const t of [.83,.24]){c.beginPath();c.moveTo(sin(t*PI)*G*.42,cos(t*PI)*G*.42);c.lineTo(sin(t*PI)*G*.95,cos(t*PI)*G*.95);c.stroke()}
    c.restore()
    c.fillStyle=ink;c.font=`${R*.12}px Arial, sans-serif`;c.fillText('9:07',...at(.047,.034))
  })
}

// The eight-inch screen with its keys, all behind one black glass.
const screenFace=()=>drawn(1024,640,(c,w,h)=>{
  c.fillStyle='#050607';c.fillRect(0,0,w,h)
  c.textAlign='center';c.textBaseline='middle'
  const x0=w*.17,y0=h*.09,W=w*.66,H=h*.72
  const sky=c.createLinearGradient(0,y0,0,y0+H);sky.addColorStop(0,'#14304f');sky.addColorStop(1,'#0a141f')
  c.fillStyle=sky;c.fillRect(x0,y0,W,H)
  c.fillStyle='#0a1119';c.fillRect(x0,y0,W,h*.09)
  c.fillStyle='#dfe7ef';c.font='bold 34px Arial, sans-serif';c.fillText('Radio FM',x0+W*.16,y0+h*.047);c.fillText('9:07',x0+W*.9,y0+h*.047)
  c.fillStyle='#ffffff';c.font='bold 118px Arial, sans-serif';c.fillText('97.4',x0+W*.5,y0+H*.42)
  c.fillStyle='#8fb4d8';c.font='32px Arial, sans-serif';c.fillText('MHz  ·  Bogotá',x0+W*.5,y0+H*.61)
  ;['88.9','91.9','97.4','99.1','103.9'].forEach((t,i)=>{
    c.fillStyle=i===2?'#2f7fd0':'#1b2c3f';c.beginPath();c.roundRect(x0+W*(.025+i*.193),y0+H*.76,W*.178,H*.17,8);c.fill()
    c.fillStyle='#eef4fa';c.font='bold 30px Arial, sans-serif';c.fillText(t,x0+W*(.114+i*.193),y0+H*.85)
  })
  c.fillStyle='#c9ced3';c.font='22px Arial, sans-serif'
  ;['HOME','MENU','AUDIO','INFO'].forEach((t,i)=>c.fillText(t,w*.083,h*(.15+i*.15)))
  ;['CH ›','‹ TRACK','PHONE','SETUP'].forEach((t,i)=>c.fillText(t,w*.917,h*(.15+i*.15)))
  c.font='17px Arial, sans-serif';c.fillText('POWER',w*.083,h*.95);c.fillText('TUNE',w*.917,h*.95)
})
const climateFace=()=>drawn(1024,300,(c,w,h)=>{
  c.fillStyle='#060708';c.fillRect(0,0,w,h)
  c.textAlign='center';c.textBaseline='middle';c.fillStyle='#bfe3ff'
  c.font='bold 74px Arial, sans-serif';c.fillText('23.0',w*.40,h*.32)
  c.font='30px Arial, sans-serif';c.fillText('AUTO',w*.60,h*.22);c.fillText('A/C',w*.60,h*.42)
  for(let i=0;i<6;i++){c.globalAlpha=i<3?1:.25;c.fillRect(w*(.525+i*.025),h*.56,14,-10-i*7)}
  c.globalAlpha=1;c.fillStyle='#c9ced3';c.font='22px Arial, sans-serif'
  ;['OFF','A/C','MODE','‹ FAN','FAN ›','REAR'].forEach((t,i)=>{c.fillText(t,w*(.265+i*.094),h*.74);c.fillRect(w*(.235+i*.094),h*.83,w*.06,5)})
})

// Everything in the middle, on one plane that leans back: the free screen, two
// vents with the red triangle between them and the heater, inside a satin U.
function stack(o,m){
  const face=group(o,0,.935,-.618,-.16)
  const s=new T.Shape()
  s.moveTo(-.162,.045);s.lineTo(-.158,-.018);s.quadraticCurveTo(-.150,-.050,-.108,-.098);s.quadraticCurveTo(-.098,-.106,-.080,-.106)
  s.lineTo(.080,-.106);s.quadraticCurveTo(.098,-.106,.108,-.098);s.quadraticCurveTo(.150,-.050,.158,-.018);s.lineTo(.162,.045);s.closePath()
  mesh(face,new T.ExtrudeGeometry(s,{depth:.11,bevelEnabled:true,bevelSize:.004,bevelThickness:.006,bevelSegments:3,curveSegments:16}),m.gloss,0,0,-.116)
  // Satin lip round the foot.
  const lip=[[-.163,.040],[-.159,-.018],[-.147,-.054],[-.110,-.100],[-.085,-.109],[.085,-.109],[.110,-.100],[.147,-.054],[.159,-.018],[.163,.040]]
  tube(face,m.satin,.0055,lip.map(([x,y])=>[x,y,.001]),64,10)
  // Two vents and the switch of the hazard lamps.
  for(const k of [-1,1]){
    ventSlats(face,m.vent,m.black,k*.082,.006,.004,.104,.040,0,3)
    block(face,m.satin,.022,.004,.012,k*.082,.006,.006,.0015)
    block(face,m.black,.018,.052,.006,k*.146,.004,.002,.003,0,0,k*-.12)
  }
  block(face,m.vent,.046,.044,.008,0,.006,.003,.004)
  mesh(face,new T.CircleGeometry(.0125,3),m.red,0,.004,.0078,0,0,PI/2)
  mesh(face,new T.CircleGeometry(.0075,3),m.vent,0,.004,.0081,0,0,PI/2)
  const print=(name,map,w,h,y,z,glow)=>mesh(face,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({name:'Car trim '+name,map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:glow,roughness:.22}),0,y,z)
  print('climate face',climateFace(),.226,.066,-.062,.0068,.22)
  for(const k of [-1,1]){
    mesh(face,new T.TorusGeometry(.0165,.0026,10,40),m.chrome,k*.099,-.052,.010)
    knob(face,m.black,m.gloss,k*.099,-.052,.004,.0152,.014)
  }
  // The screen stands in front of the dash and rises over it.
  pad(face,m.gloss,[.268,.172,.022],{r:.006,crown:0},0,.124,.004)
  tube(face,m.satin,.0022,[[-.134,.040,.012],[-.134,.208,.012]],1,6);tube(face,m.satin,.0022,[[.134,.040,.012],[.134,.208,.012]],1,6)
  print('screen face',screenFace(),.258,.1613,.124,.0153,.34)
  for(const k of [-1,1])knob(face,m.black,m.chrome,k*.108,.066,.0154,.0105,.012)
}

// Two satin legs down to the console, the tray, the lever in its gate and the
// arm rest between the seats.
function console_(o,m){
  pad(o,m.dash,[.21,.20,1.05],{r:.03,crown:0},0,.555,-.05)
  pad(o,m.leather,[.19,.09,.34],{r:.03,crown:.007},0,.735,.17)
  block(o,m.black,.17,.17,.10,0,.735,-.63,.01,-.12)
  block(o,m.vent,.158,.036,.01,0,.788,-.572,.004,-.12)
  block(o,m.clear,.016,.007,.004,.045,.788,-.5665,.001,-.12)
  for(const k of [-1,1]){
    tube(o,m.dash,.021,[[k*.098,.815,-.585],[k*.100,.735,-.545],[k*.104,.672,-.44]],20,10)
    tube(o,m.satin,.0085,[[k*.100,.822,-.566],[k*.101,.742,-.527],[k*.104,.690,-.455]],20,10)
    tube(o,m.satin,.0055,[[k*.070,.664,-.43],[k*.066,.664,-.30],[k*.080,.668,-.20],[k*.086,.672,-.13]],24,8)
    mesh(o,new T.CylinderGeometry(.036,.034,.004,28),m.black,k*.038,.664,-.105).scale.x=.9
  }
  block(o,m.gloss,.150,.006,.27,0,.660,-.30,.003)
  const map=drawn(64,320,(c,w,h)=>{
    c.fillStyle='#060708';c.fillRect(0,0,w,h);c.fillStyle='#e4e6e8';c.font='bold 36px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle'
    ;[...'PRNDB'].forEach((t,i)=>c.fillText(t,w/2,h*(.1+i*.2)))
  })
  mesh(o,new T.PlaneGeometry(.018,.09),new T.MeshStandardMaterial({name:'Car trim gate',map,roughness:.5}),-.050,.6638,-.31,-PI/2)
  // Leather boot, narrow at the top, and the padded knob.
  const boot=new T.LatheGeometry([[.044,0],[.040,.018],[.028,.045],[.019,.075],[.015,.098]].map(p=>new T.Vector2(...p)),20)
  mesh(o,boot,m.leather,0,.662,-.31).scale.z=1.25
  tube(o,m.chrome,.0125,[[0,.752,-.309],[0,.764,-.308]],1,16)
  pad(o,m.leather,[.044,.070,.058],{r:.0205,crown:.002},0,.800,-.305,-.1)
}

export function crossCabin(groups){
  const m=finishes({...common(),
    dash:{color:0x2f3034,roughness:.78},vinyl:{color:0x323337,roughness:.76},panel:{color:0x3a3b40,roughness:.7},leather:{color:0x1b1c1e,roughness:.5},
    satin:{color:0xb7babd,roughness:.32,metalness:.65},chrome:{color:0xd0d3d6,roughness:.18,metalness:.92},gloss:{color:0x050607,roughness:.12,metalness:.1},vent:{color:0x17181a,roughness:.6},
    lamp:{color:0x6d7075,roughness:.3},red:{color:0xd2181c,roughness:.35},cloth:{color:0x232427,roughness:.55},
    carpet:cloth(weave('#161718',[['#242527',500,2]]),0x161718),roof:{color:0x2b2c30,roughness:.95}})
  const half=.775
  furnish(groups,{half,wheel,belt:1.095,rearRise:.055,front:-1.10,door:[-.80,.20],rear:1.20,lever:[0,.60,-.31],
    seat:{x:.36,z:.09,y:.60,wide:.53,back:.62,lean:.24,bolster:.036,cross:0,rest:true},bench:{y:.62,z:.96,wide:1.30},shelf:[1.075,1.60,.44],shelfHalf:.60,post:[.665,1.40,.285],
    visor:{x:.32,y:1.478,z:-.215,wide:.37,tilt:-.2},card:{strip:false,winder:false,insert:m.panel},
    roof:{half:.60,crown:[[-.37,1.468],[-.2,1.512],[0,1.546],[.3,1.566],[.6,1.566],[1.0,1.552],[1.4,1.518],[1.66,1.482]],drop:x=>.05*x**2+.20*x**4}},m,o=>{
    // Soft top, a step at the satin line and the padded face under it.
    beam(o,m.dash,[[-1.17,.86],[-1.16,1.068,.02],[-.95,1.090,.1],[-.72,1.072,.05],[-.665,1.045,.03],[-.668,1.006,.008],[-.690,1.000,.006],[-.690,.988,.006],[-.648,.980,.03],[-.612,.93,.05],[-.622,.865,.03],[-.650,.79,.05],[-.70,.72,.03],[-.84,.66]],-half,half,{bow:.05,ends:false,tuck:[-.86,-1.16]})
    block(o,m.black,1.3,.22,.01,0,.98,-1.135)
    // The satin line and its stitched seam run from the screen to the door.
    const run=(y,z,x0,x1,r,mat)=>tube(o,mat,r,Array.from({length:12},(_,i)=>{const x=x0+(x1-x0)*i/11;return [x,y,z-.05*abs(x/half)**4]}),24,8)
    run(.994,-.679,.16,.73,.0048,m.satin);run(.994,-.679,-.73,-.55,.0048,m.satin)
    run(.905,-.6085,.17,.75,.0016,m.black)
    // Glove box.
    pad(o,m.vinyl,[.46,.17,.04],{r:.016,crown:.003},.44,.735,-.668,.22)
    block(o,m.black,.085,.014,.008,.44,.770,-.6385,.004,.22)
    pad(o,m.vinyl,[.40,.12,.04],{r:.016,crown:0},-.47,.765,-.668,.22)
    hood(o,m.dash,{x:wheel[0],y:1.036,z:-.575,width:.328,height:.146,wall:.013,depth:.2,tilt:-.14,rake:.05,round:.42,below:.9})
    // The satin edge that frames the clocks.
    {
      const frame=group(o,wheel[0],1.036,-.575,-.14),n=2/(2+4*(1-.42)),ring=[]
      for(let i=0;i<64;i++){
        const a=i/64*2*PI,c=cos(a),q=sin(a),y=sign(q)*abs(q)**n*.0735*(q<0?.94:1)
        ring.push(new T.Vector3(sign(c)*abs(c)**n*.1645,y,Math.max(-.5,y/.146)*.05+.0085))
      }
      mesh(frame,new T.TubeGeometry(new T.CatmullRomCurve3(ring,true),128,.0032,8,true),m.satin)
      block(frame,m.black,.34,.15,.004,0,0,-.128)
    }
    stack(o,m)
    console_(o,m)
    // Vents at the ends in bright wedges, and the speakers by the screen.
    for(const k of [-1,1]){
      const wedge=group(o,k*.676,.968,-.640,-.12,k*.2)
      pad(wedge,m.black,[.146,.062,.03],{r:.012,crown:0},0,0,-.020)
      ventSlats(wedge,m.vent,m.black,0,0,.006,.118,.042,0,3)
      block(wedge,m.satin,.022,.004,.012,0,0,.010,.0015)
      const edge=[[.072,.030],[-.070,.030],[-.074,.024],[-.050,-.026],[-.042,-.030],[.072,-.030]].map(([x,y])=>new T.Vector3(k*x,y,.003))
      const line=new T.CurvePath();for(let i=1;i<edge.length;i++)line.add(new T.LineCurve3(edge[i-1],edge[i]))
      mesh(wedge,new T.TubeGeometry(line,70,.0040,8),m.satin)
      for(let i=0;i<5;i++)block(o,m.black,.11-.012*i,.003,.006,k*.60,1.090,-.93+.016*i,.001)
    }
    // Start button beside the column, and the switches on the other side.
    mesh(o,new T.TorusGeometry(.0165,.0024,10,36),m.chrome,-.165,.862,-.617,-.1)
    knob(o,m.black,m.clear,-.165,.862,-.622,.0145,.008,-.1)
    for(let i=0;i<3;i++)block(o,m.black,.028,.022,.008,-.665+.034*i,.875,-.640,.003,-.1)
    // Doors: the diagonal pull, the handle in its cup and the switches.
    for(const k of [-1,1])for(const [from,to] of [[-.62,.12],[.36,1.08]]){
      const mid=(from+to)/2
      pad(o,m.satin,[.022,.022,.27],{r:.009,crown:0},k*(half-.080),.845,mid-.10,.92)
      pad(o,m.dash,[.030,.034,.30],{r:.013,crown:0},k*(half-.066),.845,mid-.095,.92)
      block(o,m.black,.014,.058,.115,k*(half-.055),.985,from+.12,.006)
      pad(o,m.satin,[.016,.018,.092],{r:.007,crown:0},k*(half-.070),.978,from+.13,.12)
      pad(o,m.vinyl,[.075,.05,.34],{r:.02,crown:0},k*(half-.055),.80,mid+.10)
      block(o,m.gloss,.045,.006,.13,k*(half-.064),.827,mid+.03,.002)
    }
    // Dark trim over the windscreen pillars, the middle ones and the tail.
    for(const k of [-1,1]){
      const inner=[[.722,1.085,-1.02],[.700,1.180,-.86],[.678,1.285,-.68],[.645,1.385,-.50],[.590,1.468,-.33]]
      surface(o,m.roof,16,6,(u,v)=>{
        const t=u*4,i=Math.min(3,Math.floor(t)),f=t-i,p=inner[i].map((q,j)=>q+(inner[i+1][j]-q)*f),a=(v-.5)*2.4
        const out=Math.max(0,sin(a))
        return [k*(p[0]-.012*cos(a)+.030*out),p[1]-.036*sin(a)+.012*out,p[2]+.034*sin(a)+.030*out]
      })
      surface(o,m.roof,2,8,(u,v)=>[k*(.752-.13*v**1.3),1.10+.42*v,.19+.05*v+u*(.17-.03*v)])
      surface(o,m.roof,6,8,(u,v)=>{const z=1.36-.20*v+u*(.44+.10*v);return [k*(.735-.13*v**1.3-.12*u*u),1.14+.36*v,z]})
      const side=z=>.775-.06*Math.max(0,(z-1.2)/.45)**2*(z<1.6?1:0)-(z>=1.6?.0474+.5*(z-1.6)**1.5:0)
      surface(o,m.panel,18,8,(u,v)=>{const z=1.18+.80*u;return [k*(side(z)-.03*v),.55+.61*v,z]})
    }
    surface(o,m.panel,12,6,(u,v)=>{const x=-.62+1.24*u;return [x,.55+.62*v,2.0-.08*(x/.62)**2-.05*v]})
    surface(o,m.carpet,2,2,(u,v)=>[-.72+1.44*u,.62,1.2+.82*v])
    // Lining over the tail gate, and the console of the reading lamps.
    surface(o,m.roof,10,2,(u,v)=>{const x=-.60+1.2*u;return [x,1.482-.06*x*x+.015*v,1.65+.12*v]})
    pad(o,m.roof,[.20,.028,.15],{r:.012,crown:.002},0,1.486,-.245,-.2)
    for(const k of [-1,1])block(o,m.lamp,.05,.004,.045,k*.048,1.4725,-.235,.002,-.2)
    // Head rests of the bench.
    for(const k of [-1,0,1]){
      pad(o,m.vinyl,[.24,.12,.08],{r:.034,crown:.004},k*.42,1.265,1.41)
      for(const e of [-1,1])tube(o,m.metal,.005,[[k*.42+e*.05,1.15,1.39],[k*.42+e*.05,1.23,1.405]],1,8)
    }
    column(o,m,...wheel)
  })
}
