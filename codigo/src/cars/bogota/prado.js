import * as T from 'three'
import {group,mesh,block,tube,canvasMap} from '../dacia1300/cabParts.js'
import {common,cloth,column,furnish} from './interior.js'
import {walnut} from './dart.js'
import {finishes,weave,pad,beam,hood,ventSlats,knob,surface} from './upholstery.js'

// Cabin and clocks of the Prado J150 of 2010 to 2013, after photos of two of
// them: dark dash, silver stack, wood and beige leather. The shell comes empty
// from tools/carros/prado.py. Metres in the car's own frame, nose at -Z.
const drawn=(w,h,draw)=>typeof document==='undefined'?null:canvasMap(w,h,draw)
const wheel=[-.365,1.17,-.31]

/** Two lit dials with white figures and a blue inner ring, and a small gauge over each. */
export function pradoDials({width,height,top,revs,dials:[rev,speed]},redline){
  const px=1536/width
  return drawn(1536,Math.round(height*px),(c,w,h)=>{
    const ink='#f4f7f8',angle=t=>(-.75+1.5*t)*Math.PI
    c.fillStyle='#0a0b0c';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    const dial=([x,y,radius],count,small,label,unit,hot,size)=>{
      const R=radius*px
      c.save();c.translate(w/2+x*px,h/2-y*px)
      const face=c.createRadialGradient(0,0,R*.3,0,0,R)
      face.addColorStop(0,'#04070a');face.addColorStop(.55,'#0a2230');face.addColorStop(.62,'#05080b');face.addColorStop(1,'#030405')
      c.fillStyle=face;c.beginPath();c.arc(0,0,R*1.03,0,7);c.fill()
      c.strokeStyle='#5fb8d8';c.lineWidth=R*.012;c.beginPath();c.arc(0,0,R*.56,0,7);c.stroke()
      if(hot<1){c.strokeStyle='#e0301c';c.lineWidth=R*.07;c.beginPath();c.arc(0,0,R*.94,angle(hot)-Math.PI/2,angle(1)-Math.PI/2);c.stroke()}
      for(let i=0;i<=count*small;i++){
        const a=angle(i/count/small),big=i%small===0,wide=R*(big?.036:.016)
        c.save();c.rotate(a);c.fillStyle=ink;c.fillRect(-wide/2,-R*.98,wide,R*(big?.15:.08));c.restore()
        if(!big)continue
        c.fillStyle=ink;c.font=`bold ${R*size}px Arial, sans-serif`
        c.fillText(label(i/small),Math.sin(a)*R*.70,-Math.cos(a)*R*.70)
      }
      c.fillStyle='#9fb4bd';c.font=`${R*.115}px Arial, sans-serif`;c.fillText(unit,0,R*.42)
      c.restore()
    }
    dial(rev,revs/1000,5,i=>i,'x1000 r/min',redline/revs,.21)
    dial(speed,top/20,2,i=>i*20,'km/h',1,.145)
    // Fuel and temperature, over the screen between the dials.
    for(const [side,low,high,at] of [[-1,'E','F',.72],[1,'C','H',.48]]){
      const R=.0145*px,turn=t=>(-.4+.8*t)*Math.PI
      c.save();c.translate(w/2+side*.0175*px,h*.25)
      for(let i=0;i<5;i++){c.save();c.rotate(turn(i/4));c.fillStyle=ink;c.fillRect(-R*.035,-R,R*.07,R*(i%2?.18:.3));c.restore()}
      c.fillStyle=ink;c.font=`bold ${R*.34}px Arial, sans-serif`;c.fillText(low,-R*.62,R*.42);c.fillText(high,R*.62,R*.42)
      c.rotate(turn(at));c.fillStyle='#f0502c';c.fillRect(-R*.04,-R*.85,R*.08,R*.95);c.restore()
    }
    c.fillStyle='#06141b';c.fillRect(w/2-.024*px,h*.43,.048*px,h*.33)
    c.fillStyle='#a9e4f6';c.font=`bold ${h*.10}px Arial, sans-serif`;c.fillText('D   4×4',w/2,h*.50,.044*px)
    c.font=`${h*.072}px Arial, sans-serif`;c.fillText('9.8 km/L',w/2,h*.61,.044*px);c.fillText('148 320 km',w/2,h*.70,.044*px)
    // Lamps that stay on: the glow plugs are out, the differential is free.
    ;['#1b5a2c','#7a4a10','#7d1c14','#7a4a10'].forEach((tone,i)=>{c.fillStyle=tone;c.beginPath();c.arc(w/2+(i-1.5)*.012*px,h*.85,h*.022,0,7);c.fill()})
  })
}

const screenFace=()=>drawn(1024,600,(c,w,h)=>{
  c.fillStyle='#071019';c.fillRect(0,0,w,h)
  c.fillStyle='#10283c';c.fillRect(0,0,w,h*.15)
  c.textBaseline='middle';c.textAlign='left';c.fillStyle='#dcecf6';c.font='bold 46px Arial, sans-serif';c.fillText('FM 1   ST',w*.04,h*.08)
  c.textAlign='right';c.fillText('9:07',w*.96,h*.08)
  c.textAlign='center';c.font='bold 150px Arial, sans-serif';c.fillText('97.9',w*.46,h*.42);c.font='46px Arial, sans-serif';c.fillText('MHz',w*.75,h*.47)
  ;['88.9','91.9','97.9','99.1','102.9','104.4'].forEach((t,i)=>{
    c.fillStyle=i===2?'#2b84bd':'#17364d';c.fillRect(w*(.03+i*.158),h*.72,w*.148,h*.2)
    c.fillStyle='#eef6fa';c.font='bold 42px Arial, sans-serif';c.fillText(t,w*(.104+i*.158),h*.825)
  })
})
const climateFace=()=>drawn(1024,250,(c,w,h)=>{
  c.fillStyle='#0e0f11';c.fillRect(0,0,w,h)
  c.fillStyle='#04110f';c.fillRect(w*.2,h*.08,w*.6,h*.36)
  c.textAlign='center';c.textBaseline='middle';c.fillStyle='#7fe6d4';c.font='bold 66px Arial, sans-serif'
  c.fillText('20.0',w*.29,h*.27);c.fillText('AUTO',w*.5,h*.27);c.fillText('20.0',w*.71,h*.27)
  ;['OFF','A/C','DUAL','↻','FRONT','REAR'].forEach((t,i)=>{
    c.fillStyle='#1c1e21';c.fillRect(w*(.17+i*.112),h*.54,w*.104,h*.36)
    c.fillStyle='#e1e4e7';c.font='bold 30px Arial, sans-serif';c.fillText(t,w*(.222+i*.112),h*.72,w*.095)
  })
})
const playerFace=()=>drawn(1024,560,(c,w,h)=>{
  c.fillStyle='#131416';c.fillRect(0,0,w,h)
  c.fillStyle='#020202';c.fillRect(w*.14,h*.10,w*.72,h*.05)
  c.textAlign='center';c.textBaseline='middle';c.font='bold 34px Arial, sans-serif'
  ;[['AM','FM','DISC','AUX'],['SEEK ◂','▸ TRACK','AUDIO','TEXT']].forEach((row,j)=>row.forEach((t,i)=>{
    c.fillStyle='#212326';c.fillRect(w*(.22+i*.142),h*(.26+j*.16),w*.132,h*.13)
    c.fillStyle='#dadde0';c.fillText(t,w*(.286+i*.142),h*(.327+j*.16),w*.12)
  }))
  // Switches of the full-time four-wheel drive.
  c.fillStyle='#08090a';c.fillRect(0,h*.62,w,h*.02)
  for(const [x,t] of [[.17,'CENTER'],[.83,'A-TRC']]){
    c.fillStyle='#212326';c.fillRect(w*(x-.09),h*.72,w*.18,h*.18);c.fillStyle='#dadde0';c.fillText(t,w*x,h*.81,w*.16)
  }
  c.fillText('H4',w*.40,h*.72);c.fillText('L4',w*.60,h*.72)
})
const print=(o,name,map,w,h,x,y,z,glow)=>mesh(o,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({name:'Car trim '+name,map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:glow,roughness:.45}),x,y,z)
function plate(corners,r){
  const s=new T.Shape(),v=corners.map(p=>new T.Vector2(...p)),n=v.length
  v.forEach((p,i)=>{
    const toward=q=>q.clone().sub(p).setLength(r).add(p),a=toward(v[(i+n-1)%n]),b=toward(v[(i+1)%n])
    s[i?'lineTo':'moveTo'](a.x,a.y);s.quadraticCurveTo(p.x,p.y,b.x,b.y)
  })
  s.closePath()
  return s
}

// The stack: a silver frame with the vents and the screen, the heater standing
// out under it between two big knobs, and two silver legs down to the console.
function stack(o,m){
  const face=group(o,0,1.115,-.430,-.24)
  const frame=plate([[-.150,.158],[.150,.158],[.163,-.085],[-.163,-.085]],.018)
  mesh(face,new T.ExtrudeGeometry(frame,{depth:.12,bevelEnabled:true,bevelSize:.006,bevelThickness:.009,bevelSegments:4}),m.silver,0,0,-.13)
  pad(face,m.black,[.262,.080,.012],{r:.005,crown:0},0,.108,-.003)
  for(const s of [-1,1])ventSlats(face,m.black,m.black,s*.070,.108,.007,.104,.066,0,6)
  for(const x of [-.0065,.0065])mesh(face,new T.CylinderGeometry(.012,.012,.007,20),m.rubber,x,.108,.004,0,0,Math.PI/2)
  pad(face,m.black,[.206,.122,.012],{r:.005,crown:0},0,-.002,-.001)
  print(face,'screen face',screenFace(),.182,.1066,0,-.002,.0056,.22)
  for(const s of [-1,1])for(let i=0;i<4;i++){
    if(s>0&&i===3){block(face,m.red,.026,.022,.006,s*.1275,.042-i*.029,.0015,.003);continue}
    block(face,m.metal,.027,.024,.006,s*.1275,.042-i*.029,.0015,.003)
  }
  const pod=group(face,0,-.118,.012,.10)
  pad(pod,m.dash,[.345,.080,.10],{r:.024,crown:0},0,0,-.048)
  pad(pod,m.black,[.305,.066,.012],{r:.005,crown:0},0,0,-.001)
  print(pod,'heater face',climateFace(),.232,.0566,0,0,.0056,.2)
  for(const s of [-1,1]){
    mesh(pod,new T.TorusGeometry(.0285,.003,10,40),m.chrome,s*.137,0,.006)
    knob(pod,m.metal,m.black,s*.137,0,.003,.026,.020)
  }
  const foot=group(o,0,.915,-.408,-.06)
  pad(foot,m.dash,[.232,.30,.12],{r:.012,crown:0},0,-.02,-.066)
  print(foot,'player face',playerFace(),.186,.1535,0,.018,-.0045,.12)
  knob(foot,m.black,m.clear,0,-.035,-.004,.0165,.014)
  for(const s of [-1,1])pad(foot,m.silver,[.030,.33,.11],{r:.011,crown:0},s*.116,-.035,-.045,0,0,s*.05)
}

// Wood along the console, the lever in its bright gate and the padded box.
function console_(o,m){
  pad(o,m.dash,[.245,.20,.95],{r:.025,crown:0},0,.70,.05)
  pad(o,m.vinyl,[.225,.13,.36],{r:.035,crown:.008},0,.855,.30)
  pad(o,m.wood,[.205,.014,.40],{r:.006,crown:0},0,.801,-.135)
  for(const s of [-1,1])tube(o,m.silver,.0085,[[s*.110,.800,-.36],[s*.111,.804,-.25],[s*.111,.804,.08]],10,10)
  block(o,m.chrome,.098,.008,.165,.012,.8085,-.165,.004)
  block(o,m.black,.080,.009,.148,.012,.8095,-.165,.003)
  const map=drawn(64,320,(c,w,h)=>{
    c.fillStyle='#0b0b0c';c.fillRect(0,0,w,h);c.fillStyle='#e4e6e8';c.font='bold 38px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle'
    ;[...'PRNDS'].forEach((t,i)=>c.fillText(t,w/2,h*(.1+i*.2)))
  })
  mesh(o,new T.PlaneGeometry(.018,.118),new T.MeshStandardMaterial({name:'Car trim gate',map,roughness:.6}),-.017,.8145,-.165,-Math.PI/2)
  // Leather boot, a bright collar and a knob with a wooden crown.
  mesh(o,new T.CylinderGeometry(.013,.034,.085,20,5),m.black,.018,.853,-.165)
  mesh(o,new T.CylinderGeometry(.0125,.0125,.012,20),m.chrome,.018,.900,-.163)
  pad(o,m.black,[.044,.062,.052],{r:.019,crown:.002},.018,.933,-.160,-.12)
  pad(o,m.wood,[.041,.022,.050],{r:.0105,crown:.003},.018,.963,-.158,-.12)
  pad(o,m.black,[.10,.012,.085],{r:.005,crown:0},.012,.806,-.015)
}

export function pradoCabin(groups){
  const grain=walnut()?.clone()
  if(grain){grain.repeat.set(1.4,1.4);grain.needsUpdate=true}
  const m=finishes({...common(),
    dash:{color:0x2b2a2a,roughness:.82},vinyl:{color:0xa79a83,roughness:.62},cloth:{color:0xb3a68e,roughness:.55},dark:{color:0x302f2f,roughness:.8},
    silver:{color:0xb1ada4,roughness:.42,metalness:.35},chrome:{color:0xd0d3d6,roughness:.18,metalness:.92},red:{color:0xc5161c,roughness:.35},
    wood:{color:grain?0xffffff:0x4a2815,map:grain,roughness:.22},carpet:{color:0x4c463c,roughness:.98},roof:{color:0xb8b0a0,roughness:.95}})
  const half=.765
  furnish(groups,{half,wheel,belt:1.235,rearRise:.01,sill:.42,front:-.92,door:[-.76,.32],rear:.95,lever:[.018,.86,-.165],
    seat:{x:.375,z:.15,y:.80,wide:.55,back:.64,lean:.24,bolster:.034,cross:0,rest:true},bench:{y:.80,z:1.03,wide:1.28},shelf:[1.20,1.80,.88],shelfHalf:.70,post:[.655,1.55,.39],
    visor:{x:.31,y:1.708,z:-.235,wide:.36,tilt:-.18},card:{strip:false,winder:false,insert:m.cloth},
    roof:{half:.60,crown:[[-.27,1.722],[-.1,1.752],[.3,1.784],[.8,1.796],[1.5,1.802],[2.0,1.790],[2.12,1.765]],drop:x=>.32*x**4}},m,o=>{
    // A deep padded top that swells over the glove box.
    beam(o,m.dash,[[-1.03,1.02],[-1.015,1.225,.02],[-.82,1.268,.08],[-.60,1.262,.08],[-.468,1.195,.08],[-.440,1.115,.05],[-.468,1.060,.02],[-.462,1.035,.01],[-.455,1.02,.01],[-.475,.875,.04],[-.62,.835,.03],[-.78,.82]],-.755,.755,{bow:.05,ends:false,tuck:[-.68,-1.02]})
    block(o,m.black,1.3,.24,.01,0,1.13,-1.045)
    hood(o,m.dash,{x:wheel[0],y:1.224,z:-.432,width:.318,height:.130,wall:.016,depth:.19,tilt:-.14,rake:.06,round:.55,below:.92})
    stack(o,m)
    console_(o,m)
    // Strip of wood in front of the passenger, over the lock of the glove box.
    tube(o,m.wood,.0125,[[.185,1.055,-.452],[.42,1.051,-.450],[.62,1.049,-.462],[.735,1.047,-.482]],24,12)
    block(o,m.black,.085,.036,.008,.43,.985,-.4515,.006,.05)
    knob(o,m.metal,null,.445,.985,-.449,.008,.004)
    for(const s of [-1,1]){
      const vent=group(o,s*.640,1.158,-.482,-.30,-s*.10)
      pad(vent,m.black,[.128,.102,.020],{r:.009,crown:0},0,0,-.008)
      ventSlats(vent,m.black,m.black,0,-.008,.006,.106,.068,0,5)
      ventSlats(vent,m.black,m.black,0,.042,.005,.080,.014,0,1)
    }
    // Start button and the switches beside the column.
    mesh(o,new T.TorusGeometry(.0165,.0018,8,32),m.chrome,-.178,1.075,-.432,-.1)
    knob(o,m.black,m.clear,-.178,1.075,-.436,.0155,.006,-.1)
    for(let i=0;i<3;i++)block(o,m.black,.030,.020,.008,-.60+.038*i,1.005,-.452,.003,.05)
    // Doors: dark top, a slanted silver pull and a pad with the window switches.
    for(const s of [-1,1])for(const [from,to] of [[-.62,.24],[.40,.93]]){
      const x=s*(half-.052),mid=(from+to)/2
      surface(o,m.dark,10,4,(u,v)=>[s*(half-.030-.012*(1-v)),1.145+.092*v,from-.10+(to-from+.16)*u])
      tube(o,m.silver,.0125,[[x+s*.012,1.215,from+.22],[x-s*.022,1.175,from+.245],[x-s*.032,1.075,from+.295],[x-s*.012,.985,from+.325]],16,12)
      block(o,m.black,.012,.034,.095,x+s*.008,1.185,from+.12,.005)
      block(o,m.chrome,.010,.014,.070,x-s*.004,1.187,from+.115,.004)
      block(o,m.wood,.012,.022,(to-from)*.40,x-s*.004,1.128,mid+.19,.005)
      for(let i=0;i<(s<0&&from<0?2:1);i++)block(o,m.black,.034,.010,.036,x-s*.045,1.012,mid-.02-.045*i,.003)
    }
    column(o,m,...wheel)
  })
}

/** What stands behind the grille and beside the rear wheels, so the road does not show through. */
export function pradoFront(groups,make){
  const o=groups.carroceria,dark=make('negro',0x0a0a0b)
  block(o,dark,1.52,.52,.02,0,.86,-1.62,.004).name='front backing'
  // The rear arches are open towards the seats.
  for(const s of [-1,1])block(o,dark,.012,.80,.98,s*.655,.80,1.42,.002).name='arch backing'
}
