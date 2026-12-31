import * as T from 'three'
import {group,mesh,block,tube,canvasMap} from '../dacia1300/cabParts.js'
import {common,cloth,column,furnish} from './interior.js'
import {finishes,weave,pad,beam,hood,ventSlats,knob,surface} from './upholstery.js'

// Cabin and clocks of the eighth Toyota Hilux with the automatic box, after the
// maker's photograph of the one launched in Colombia. The shell comes empty
// from tools/carros/hilux.py. Metres in the car's own frame, nose at -Z.
const drawn=(w,h,draw)=>typeof document==='undefined'?null:canvasMap(w,h,draw)
const wheel=[-.37,1.155,-.46]

/** Rev counter to six thousand and road speed, with blue hearts and a screen between. */
export function hiluxDials({width,height,top,revs,dials:[rev,speed]},redline){
  const px=1536/width
  return drawn(1536,Math.round(height*px),(c,w,h)=>{
    const ink='#f2f5f7',angle=t=>(-.75+1.5*t)*Math.PI
    c.fillStyle='#0b0c0e';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    const dial=([x,y,radius],count,small,label,unit,hot,size)=>{
      const R=radius*px
      c.save();c.translate(w/2+x*px,h/2-y*px)
      c.fillStyle='#050608';c.beginPath();c.arc(0,0,R*1.04,0,7);c.fill()
      const blue=c.createRadialGradient(0,0,R*.08,0,0,R*.5)
      blue.addColorStop(0,'#10264f');blue.addColorStop(.75,'#2a63b8');blue.addColorStop(1,'#77b4f2')
      c.fillStyle=blue;c.beginPath();c.arc(0,0,R*.46,0,7);c.fill()
      if(hot<1){c.strokeStyle='#d8301c';c.lineWidth=R*.07;c.beginPath();c.arc(0,0,R*.94,angle(hot)-Math.PI/2,angle(1)-Math.PI/2);c.stroke()}
      for(let i=0;i<=count*small;i++){
        const a=angle(i/count/small),big=i%small===0,wide=R*(big?.036:.015)
        c.save();c.rotate(a);c.fillStyle=ink;c.fillRect(-wide/2,-R*.98,wide,R*(big?.15:.08));c.restore()
        if(!big)continue
        c.fillStyle=ink;c.font=`${R*size}px Arial, sans-serif`
        c.fillText(label(i/small),Math.sin(a)*R*.68,-Math.cos(a)*R*.68)
      }
      c.fillStyle='#a8adb3';c.font=`${R*.115}px Arial, sans-serif`;c.fillText(unit,0,R*.62)
      c.restore()
    }
    dial(rev,revs/1000,5,i=>i,'x1000 r/min',redline/revs,.21)
    dial(speed,top/20,2,i=>i*20,'km/h',1,.13)
    // Information screen: gear, trip and a row of blocks for the fuel.
    c.fillStyle='#101317';c.fillRect(w/2-.0225*px,h*.17,.045*px,h*.68)
    c.strokeStyle='#4a5057';c.lineWidth=3;c.strokeRect(w/2-.0225*px,h*.17,.045*px,h*.68)
    c.fillStyle='#e9eff5'
    c.font=`bold ${h*.17}px Arial, sans-serif`;c.fillText('D',w/2,h*.31)
    c.font=`${h*.066}px Arial, sans-serif`;c.fillText('11.2 km/L',w/2,h*.47,.040*px);c.fillText('64 210 km',w/2,h*.56,.040*px)
    c.fillStyle='#69b0f5'
    for(let i=0;i<8;i++){c.globalAlpha=i<6?1:.18;c.fillRect(w/2+(-.0165+i*.0042)*px,h*.70,.003*px,h*.055)}
    c.globalAlpha=1
  })
}

// Touch screen between two rows of keys lit in blue.
const radioFace=()=>drawn(1024,600,(c,w,h)=>{
  c.fillStyle='#060708';c.fillRect(0,0,w,h)
  c.fillStyle='#0e1a28';c.fillRect(w*.145,h*.09,w*.71,h*.80)
  c.fillStyle='#1a3049';c.fillRect(w*.145,h*.09,w*.71,h*.13)
  c.textBaseline='middle';c.textAlign='left'
  c.fillStyle='#e2edf6';c.font='bold 40px Arial, sans-serif';c.fillText('FM 1',w*.17,h*.157)
  c.textAlign='right';c.fillText('9:07',w*.83,h*.157)
  c.textAlign='center';c.font='bold 118px Arial, sans-serif';c.fillText('99.1',w*.5,h*.42)
  c.font='38px Arial, sans-serif';c.fillText('MHz',w*.5,h*.57)
  ;['88.9','91.9','97.4','99.1','103.9'].forEach((t,i)=>{
    const x=w*(.226+i*.137)
    c.fillStyle=i===3?'#2c74c8':'#1c3a58';c.fillRect(x-w*.062,h*.70,w*.124,h*.13)
    c.fillStyle='#e6f0f8';c.font='34px Arial, sans-serif';c.fillText(t,x,h*.767)
  })
  c.font='bold 25px Arial, sans-serif';c.fillStyle='#5aa9ff'
  for(const [x,names] of [[.072,['▲','▼','+','–','AUDIO','HOME']],[.928,['MODE','SEEK','TRACK','PHONE','CAR','SETUP']]])
    names.forEach((t,i)=>c.fillText(t,w*x,h*(.14+i*.14),w*.1))
})
const climateFace=()=>drawn(1024,150,(c,w,h)=>{
  c.fillStyle='#0b0c0d';c.fillRect(0,0,w,h)
  c.fillStyle='#071524';c.fillRect(w*.27,h*.1,w*.46,h*.42)
  c.textAlign='center';c.textBaseline='middle';c.fillStyle='#7cc0ff';c.font='bold 50px Arial, sans-serif'
  c.fillText('20.0',w*.38,h*.32);c.fillText('AUTO',w*.60,h*.32,w*.16)
  c.font='bold 24px Arial, sans-serif'
  ;['OFF','A/C','↻','▲▼','✻','▦'].forEach((t,i)=>{
    c.fillStyle='#1d1f22';c.fillRect(w*(.272+i*.077),h*.62,w*.07,h*.28)
    c.fillStyle='#e3e6e9';c.fillText(t,w*(.307+i*.077),h*.765,w*.06)
  })
})
const print=(o,name,map,w,h,x,y,z,glow)=>mesh(o,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({name:'Car trim '+name,map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:glow,roughness:.35}),x,y,z)
const panel=(o,mat,points,depth,z)=>{
  const s=new T.Shape(points.map(p=>new T.Vector2(...p)))
  return mesh(o,new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSize:.005,bevelThickness:.006,bevelSegments:3}),mat,0,0,z)
}
const along=(points,steps=10)=>new T.SplineCurve(points.map(p=>new T.Vector2(...p))).getPoints(steps*(points.length-1)).map(p=>[p.x,p.y])

// The face of the dash: a bright blade that sweeps to the passenger's vent, a
// gloss panel under it, the tablet, the heater and a row of switches.
function face_(o,m){
  const face=group(o,0,1.075,-.655,-.16)
  const top=along([[-.165,.128],[.10,.131],[.40,.126],[.60,.112],[.700,.082]]),foot=along([[.690,.052],[.58,.084],[.40,.099],[.10,.104],[-.165,.101]])
  panel(face,m.silver,[...top,...foot],.05,-.054)
  panel(face,m.gloss,[[-.185,.094],[.10,.097],[.39,.092],[.565,.077],[.560,.018],[.41,-.048],[.20,-.098],[-.165,-.098],[-.19,-.06]],.05,-.060)
  // Tablet in its thin bright frame.
  pad(face,m.metal,[.262,.156,.010],{r:.0045,crown:0},.0,.005,.002)
  pad(face,m.gloss,[.256,.150,.010],{r:.0045,crown:0},.0,.005,.0032)
  print(face,'radio face',radioFace(),.248,.143,.0,.005,.0086,.24)
  // Passenger's air bag lamp and the button that starts the engine.
  block(face,m.black,.052,.028,.004,.205,.045,-.003,.004)
  for(let i=0;i<3;i++)block(face,m.red,.005,.007,.002,.192+.013*i,.042,0,0)
  mesh(face,new T.TorusGeometry(.0185,.0025,10,40),m.chrome,-.163,-.062,.004)
  knob(face,m.black,m.metal,-.163,-.062,-.002,.0165,.009)
  // Heater.
  pad(face,m.gloss,[.316,.052,.02],{r:.009,crown:0},-.004,-.140,-.004)
  print(face,'heater face',climateFace(),.300,.044,-.004,-.140,.0064,.2)
  for(const x of [-.112,.104]){
    mesh(face,new T.TorusGeometry(.0205,.0024,8,32),m.chrome,x,-.140,.008)
    knob(face,m.black,m.clear,x,-.140,.0065,.0175,.016)
  }
  // Transfer case and the other switches.
  pad(face,m.black,[.30,.034,.014],{r:.006,crown:0},-.004,-.194,-.002)
  mesh(face,new T.TorusGeometry(.0155,.0015,8,28),m.chrome,-.128,-.194,.006)
  knob(face,m.black,m.clear,-.128,-.194,.004,.0135,.014)
  for(let i=0;i<6;i++)block(face,m.vinyl,.030,.022,.005,-.088+.037*i,-.194,.006,.003)
  // Vent at the passenger's door, in its bright bracket.
  pad(face,m.silver,[.112,.120,.012],{r:.0055,crown:0},.642,.026,-.012)
  ventSlats(face,m.black,m.black,.638,.028,-.002,.088,.098,0,6)
  // Glove box.
  pad(face,m.vinyl,[.47,.150,.04],{r:.014,crown:.003},.44,-.155,-.028,.04)
  block(face,m.black,.075,.024,.006,.36,-.105,-.004,.004,.04)
}

// Console: cups, the lever in its silver gate and the padded box behind it.
function console_(o,m){
  pad(o,m.dash,[.215,.24,.92],{r:.03,crown:0},0,.71,-.16)
  pad(o,m.seat,[.205,.11,.36],{r:.032,crown:.01},0,.885,.13)
  for(const x of [-.052,.052]){
    mesh(o,new T.TorusGeometry(.040,.004,10,36),m.silver,x,.832,-.50,Math.PI/2)
    mesh(o,new T.CylinderGeometry(.038,.035,.004,32),m.black,x,.8315,-.50)
  }
  pad(o,m.silver,[.110,.012,.200],{r:.005,crown:0},.0,.832,-.310)
  block(o,m.gloss,.086,.008,.172,.0,.8355,-.310,.003)
  const map=drawn(64,320,(c,w,h)=>{
    c.fillStyle='#08080a';c.fillRect(0,0,w,h);c.font='bold 38px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle'
    ;[...'PRNDS'].forEach((t,i)=>{c.fillStyle=t==='D'?'#ff7a40':'#e4e6e8';c.fillText(t,w/2,h*(.1+i*.2))})
  })
  mesh(o,new T.PlaneGeometry(.022,.120),new T.MeshStandardMaterial({name:'Car trim gate',map,roughness:.6}),-.028,.8401,-.310,-Math.PI/2)
  tube(o,m.chrome,.0085,[[.012,.836,-.310],[.012,.885,-.303],[.012,.915,-.297]],8,14)
  pad(o,m.silver,[.044,.080,.050],{r:.019,crown:.002},.012,.945,-.294,-.14)
  pad(o,m.black,[.047,.030,.054],{r:.014,crown:.002},.012,.980,-.299,-.14)
  for(const z of [-.36,-.325])block(o,m.black,.030,.008,.026,-.082,.833,z,.002)
}

export function hiluxCabin(groups){
  const m=finishes({...common(),
    dash:{color:0x222326,roughness:.8},vinyl:{color:0x27282b,roughness:.82},panel:{color:0x2c2d31,roughness:.88},silver:{color:0xb2b5b8,roughness:.36,metalness:.5},gloss:{color:0x0b0c0e,roughness:.16,metalness:.1},
    chrome:{color:0xd0d3d6,roughness:.18,metalness:.92},red:{color:0xd2181c,roughness:.35},seat:{color:0x25282c,roughness:.56},
    cloth:{color:0x2a2d32,roughness:.55},carpet:cloth(weave('#1a1a1c',[['#28282b',500,2]]),0x1a1a1c),roof:{color:0xb9b9b5,roughness:.95}})
  const half=.775
  furnish(groups,{half,wheel,belt:1.205,rearRise:.01,front:-1.12,door:[-.84,.12],rear:.93,lever:[0,.74,-.30],
    seat:{x:.375,z:-.02,y:.80,wide:.54,back:.62,lean:.24,bolster:.038,cross:3,rest:true},bench:{y:.80,z:.525,wide:1.40},shelf:[1.315,.985,.10],shelfHalf:.66,post:[.665,1.53,.10],
    visor:{x:.32,y:1.694,z:-.36,wide:.36,tilt:-.2},card:{strip:false,winder:false,insert:m.panel},
    roof:{half:.57,crown:[[-.47,1.700],[-.28,1.742],[.05,1.768],[.45,1.772],[.80,1.764],[.96,1.735],[1.00,1.705]],drop:x=>.06*x**2+.20*x**4}},m,o=>{
    beam(o,m.dash,[[-1.27,1.00],[-1.255,1.192,.02],[-1.02,1.222,.1],[-.76,1.216,.05],[-.690,1.198,.03],[-.705,1.150,.02],[-.745,1.02,.04],[-.712,.94,.03],[-.72,.84,.04],[-.86,.78,.03],[-1.00,.77]],-.775,.775,{bow:.05,ends:false,tuck:[-.96,-1.27]})
    // Close the way to the engine bay under the screen.
    surface(o,m.black,8,2,(u,v)=>[(-.74+1.48*u)*(1-.06*v),1.185+.035*v,-.90-.37*v])
    surface(o,m.black,8,2,(u,v)=>[-.70+1.40*u,.97+.262*v,-1.258])
    hood(o,m.dash,{x:wheel[0],y:1.205,z:-.615,width:.32,height:.134,wall:.019,depth:.22,tilt:-.14,rake:.06,round:.6,below:.92})
    face_(o,m)
    console_(o,m)
    // Low vents and the hazard switch, sunk in the top of the dash.
    pad(o,m.black,[.40,.052,.05],{r:.012,crown:0},.02,1.222,-.712,-.28)
    for(const s of [-1,1])ventSlats(o,m.black,m.black,.02+s*.125,1.224,-.6825,.128,.036,-.28,4)
    pad(o,m.gloss,[.110,.040,.012],{r:.005,crown:0},.02,1.224,-.6865,-.28)
    block(o,m.red,.014,.010,.004,.02,1.222,-.6795,.001,-.28)
    // Knee panel, the driver's vent and the switch by the column.
    pad(o,m.vinyl,[.44,.16,.05],{r:.016,crown:0},-.47,.93,-.700,.05)
    pad(o,m.silver,[.104,.120,.014],{r:.006,crown:0},-.668,1.115,-.668,-.16)
    ventSlats(o,m.black,m.black,-.664,1.117,-.6575,.082,.098,-.16,6)
    for(let i=0;i<3;i++)block(o,m.black,.026,.02,.006,-.700+.034*i,1.022,-.690,.003,-.1)
    // Pale trim on the pillars, with the grab handles that a tall car needs.
    for(const s of [-1,1]){
      const inner=[[.700,1.222,-1.215],[.700,1.335,-1.050],[.672,1.470,-.850],[.630,1.605,-.640],[.600,1.688,-.485]]
      const at=t=>{const i=Math.min(3,Math.floor(t)),k=t-i;return inner[i].map((q,j)=>q+(inner[i+1][j]-q)*k)}
      surface(o,m.roof,16,6,(u,v)=>{
        const p=at(u*4),a=(v-.5)*2.4
        return [s*(p[0]-.012*Math.cos(a)),p[1]-.034*Math.sin(a),p[2]+.030*Math.sin(a)]
      })
      const grip=[1.05,1.35,2,2.65,2.95].map((t,i)=>{const p=at(t),out=i===0||i===4?.010:.046;return [s*(p[0]-out),p[1]-.006,p[2]+.012]})
      tube(o,m.roof,.0125,grip,20,10)
      mesh(o,new T.CylinderGeometry(.030,.030,.006,28),m.black,s*.735,1.235,-.800,0,0,Math.PI/2-s*.3)
      surface(o,m.roof,2,8,(u,v)=>[s*(.752-.128*v**1.2),1.215+.50*v,.030+.045*v+u*(.140-.03*v)])
      surface(o,m.roof,2,8,(u,v)=>[s*(.748-.130*v**1.2),1.225+.49*v,.985-u*(.150-.05*v)])
    }
    // Wall behind the bench, up to the rear glass.
    surface(o,m.panel,12,4,(u,v)=>[-.76+1.52*u,.55+.79*v,1.022])
    for(const s of [-1,1]){
      pad(o,m.seat,[.25,.14,.085],{r:.034,crown:.004},s*.40,1.455,.905)
      for(const e of [-1,1])tube(o,m.metal,.005,[[s*.40+e*.05,1.32,.89],[s*.40+e*.05,1.40,.902]],1,8)
    }
    pad(o,m.roof,[.19,.03,.16],{r:.012,crown:.002},0,1.722,-.33,-.2)
    for(const s of [-1,1])block(o,m.clear,.05,.004,.045,s*.045,1.7075,-.322,.002,-.2)
    // Bright pulls of the four doors, and the window switches of the driver.
    for(const s of [-1,1])for(const [from,to] of [[-.74,.04],[.18,.86]]){
      pad(o,m.silver,[.020,.046,.27],{r:.009,crown:0},s*(half-.066),1.085,(from+to)/2+.04)
      block(o,m.black,.014,.062,.135,s*(half-.060),1.085,from+.13,.005)
      block(o,m.chrome,.012,.022,.090,s*(half-.070),1.085,from+.13,.004)
    }
    pad(o,m.gloss,[.066,.010,.21],{r:.0045,crown:0},-(half-.098),1.012,-.33)
    for(let i=0;i<4;i++)block(o,m.black,.022,.010,.030,-(half-.098)+(i%2?.013:-.013),1.020,-.355+.045*(i>>1),.003)
    column(o,m,...wheel)
  })
}
