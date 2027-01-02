import * as T from 'three'
import {group,mesh,block,batch,tube,canvasMap} from '../dacia1300/cabParts.js'
import {common,cloth,column} from './interior.js'
import {finishes,weave,pad,beam,hood,ventSlats,knob,radio,seat,pedals,doorCard,belt,footwell,visors,gaiter,surface} from './upholstery.js'

// The front of the cabin of the Land Cruiser 78: a plain grey dash, upright and
// flat, two seats and two tall levers on the floor. The saloon with its two
// benches comes with the model of Curva Ciega, from tools/carros/lc78.py.
// Metres in the car's own frame, nose at -Z.
const drawn=(w,h,draw)=>typeof document==='undefined'?null:canvasMap(w,h,draw)
const ink='#e9e7dd',FLOOR=.80,wheel=[-.36,1.275,-.235],tilt=-.56
export const lc78Wheel={at:wheel,tilt,style:'lc78'}
export const lc78Knob=[-.035,1.205,-.085]
export const lc78Brake=[-.125,1.120,-.250]

/** Revs on the left, road speed on the right and four small gauges between them. */
export function lc78Dials({width,height,top,revs,petrol,dials:[rev,speed]},redline){
  const px=1536/width
  return drawn(1536,Math.round(height*px),(c,w,h)=>{
    c.fillStyle='#0b0b0c';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    const turn=t=>(-.75+1.5*t)*Math.PI
    const dial=([x,y,radius],count,small,label,unit,size,hot=1)=>{
      const R=radius*px
      c.save();c.translate(w/2+x*px,h/2-y*px)
      c.fillStyle='#050506';c.beginPath();c.arc(0,0,R*1.05,0,7);c.fill()
      c.strokeStyle='#3a3b3d';c.lineWidth=R*.025;c.stroke()
      if(hot<1){c.strokeStyle='#d0321e';c.lineWidth=R*.07;c.beginPath();c.arc(0,0,R*.93,turn(hot)-Math.PI/2,turn(1)-Math.PI/2);c.stroke()}
      for(let i=0;i<=count*small;i++){
        const big=i%small===0,wide=R*(big?.04:.018)
        c.save();c.rotate(turn(i/count/small));c.fillStyle=ink;c.fillRect(-wide/2,-R*.97,wide,R*(big?.16:.09));c.restore()
        if(!big)continue
        const a=turn(i/count/small)
        c.fillStyle=ink;c.font=`bold ${R*size}px Arial, sans-serif`;c.fillText(label(i/small),Math.sin(a)*R*.66,-Math.cos(a)*R*.66)
      }
      c.fillStyle='#aaa89e';c.font=`${R*.12}px Arial, sans-serif`;c.fillText(unit,0,-R*.30)
      return R
    }
    let R=dial(rev,revs/1000,5,i=>i,'x1000 r/min',.20,redline/revs)
    c.fillStyle='#aaa89e';c.font=`bold ${R*.13}px Arial, sans-serif`;c.fillText(petrol?'':'DIESEL',0,R*.42)
    c.restore()
    R=dial(speed,top/20,2,i=>i*20,'km/h',.145)
    c.fillStyle='#1c1c1e';c.fillRect(-R*.36,R*.30,R*.72,R*.18)
    c.fillStyle=ink;c.font=`bold ${R*.145}px Arial, sans-serif`;c.fillText('312 786',0,R*.395)
    c.restore()
    // Fuel, temperature, oil pressure and volts, two over two.
    ;[[-1,-1,'E','F','FUEL',.66],[1,-1,'C','H','TEMP',.46],[-1,1,'L','H','OIL',.55],[1,1,'8','16','VOLT',.60]].forEach(([sx,sy,low,high,name,at])=>{
      const r=.0165*px,t=u=>(-.32+.64*u)*Math.PI
      c.save();c.translate(w/2+sx*.0195*px,h/2+sy*.0215*px+r*.25)
      for(let i=0;i<5;i++){c.save();c.rotate(t(i/4));c.fillStyle=ink;c.fillRect(-r*.035,-r,r*.07,r*(i%2?.17:.30));c.restore()}
      if(name==='TEMP'){c.strokeStyle='#d0321e';c.lineWidth=r*.11;c.beginPath();c.arc(0,0,r*.94,t(.86)-Math.PI/2,t(1)-Math.PI/2);c.stroke()}
      c.fillStyle=ink;c.font=`bold ${r*.30}px Arial, sans-serif`;c.fillText(low,-r*.66,-r*.02);c.fillText(high,r*.66,-r*.02)
      c.fillStyle='#aaa89e';c.font=`${r*.24}px Arial, sans-serif`;c.fillText(name,0,r*.46)
      c.rotate(t(at));c.fillStyle='#f0502c';c.fillRect(-r*.04,-r*.86,r*.08,r*1.0)
      c.fillStyle='#19191b';c.beginPath();c.arc(0,0,r*.15,0,7);c.fill();c.restore()
    })
    // Warning lamps along the foot, unlit.
    ;['#5c2a12','#5c1512','#14401f','#16305c','#5c4a12','#5c1512'].forEach((tone,i)=>{c.fillStyle=tone;c.fillRect(w/2+(-.0345+i*.0120)*px,h*.915,.0085*px,h*.045)})
  })
}

const heater=()=>drawn(1024,300,(c,w,h)=>{
  c.fillStyle='#121213';c.fillRect(0,0,w,h);c.textAlign='center';c.textBaseline='middle'
  // Three slots: air, warmth and fan.
  c.fillStyle='#050505';for(const y of [.24,.52,.80])c.fillRect(w*.08,h*(y-.022),w*.66,h*.044)
  const warm=c.createLinearGradient(w*.08,0,w*.74,0);warm.addColorStop(0,'#2f6fc4');warm.addColorStop(.5,'#3a3a3c');warm.addColorStop(1,'#c8321e')
  c.fillStyle=warm;c.fillRect(w*.08,h*.59,w*.66,h*.035)
  c.fillStyle=ink;c.font='bold 34px Arial, sans-serif'
  ;['FACE','B/L','FOOT','DEF'].forEach((t,i)=>c.fillText(t,w*(.12+i*.19),h*.10))
  ;['OFF','1','2','3'].forEach((t,i)=>c.fillText(t,w*(.12+i*.19),h*.93))
  c.fillText('A/C',w*.88,h*.20)
})
const print=(o,name,map,w,h,x,y,z)=>mesh(o,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({name:'Car trim '+name,map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.2,roughness:.55}),x,y,z)

/** The panel that stands up before the seats, from door to door. */
function dash(o,m){
  beam(o,m.dash,[[-.80,1.16],[-.79,1.325,.02],[-.64,1.352,.05],[-.475,1.338,.035],[-.445,1.285,.02],[-.455,1.14,.03],[-.415,1.075,.03],[-.425,1.015,.03],[-.60,.99]],-.735,.735,{bow:.03,ends:false,tuck:[-.68,-.82]})
  block(o,m.black,1.42,.40,.01,0,1.10,-.80)
  // Square box of the clocks, with switches on both sides.
  hood(o,m.dash,{x:wheel[0],y:1.335,z:-.385,width:.322,height:.128,wall:.016,depth:.17,tilt:-.16,rake:.05,round:.10,below:1})
  for(const s of [-1,1])for(let i=0;i<2;i++)block(o,m.black,.030,.021,.010,wheel[0]+s*.215,1.262-.030*i,-.444,.003,.06)
  knob(o,m.black,m.clear,wheel[0]-.245,1.185,-.452,.013,.014)
  // Middle: two vents, the radio, the heater and the ashtray.
  const face=group(o,.055,1.20,-.447,.05)
  block(face,m.black,.285,.255,.014,0,-.010,-.003,.006)
  for(const s of [-1,1])ventSlats(face,m.dash,m.black,s*.069,.083,.010,.122,.052,0,5)
  radio(face,m,0,.018,.010,0,'#e0a63c')
  print(face,'heater face',heater(),.225,.066,0,-.051,.0052)
  for(const [x,y] of [[-.055,-.034],[.005,-.0525],[-.025,-.071]])block(face,m.clear,.009,.013,.010,x,y,.009,.002)
  block(face,m.dash,.118,.026,.010,0,-.109,.005,.004);block(face,m.metal,.034,.005,.005,0,-.103,.011,.002)
  // In front of the passenger, the bar to hold on to and the glove box.
  tube(o,m.black,.0115,[[.285,1.262,-.438],[.290,1.268,-.395],[.330,1.270,-.380],[.480,1.270,-.380],[.630,1.270,-.380],[.670,1.268,-.395],[.675,1.262,-.438]],28,12)
  block(o,m.lower,.410,.118,.012,.480,1.168,-.447,.008,.03)
  block(o,m.black,.062,.022,.008,.480,1.208,-.438,.004,.03)
  for(const s of [-1,1])ventSlats(o,m.dash,m.black,s*.655,1.296,-.446,.088,.046,-.05,4)
  // Handbrake: a T handle that pulls out from under the dash.
  const [x,y,z]=lc78Brake
  tube(o,m.metal,.0065,[[x,y+.025,z-.21],[x,y,z]],1,10)
  pad(o,m.black,[.090,.024,.026],{r:.011,crown:0},x,y,z)
  block(o,m.black,.05,.05,.05,x,y+.022,z-.185,.008)
}

/** The gear lever turns with the gears. The one of the transfer case stays in 2H. */
function levers(groups,o,m){
  const foot=[lc78Knob[0]+.035,FLOOR+.045,-.285],stick=(parent,end,r)=>{
    const [x,y,z]=end
    tube(parent,m.black,.0085,[[0,-.03,0],[x*.25,y*.45,z*.12],[x*.8,y*.86,z*.78],end],18,12)
    mesh(parent,new T.SphereGeometry(r,22,16),m.knob,...end).scale.set(1,1.12,1)
    mesh(parent,new T.CylinderGeometry(r*.52,r*.52,.002,18),m.clear,x,y+r*1.10,z)
  }
  const lever=groups.palanca=group(groups.interior,...foot)
  lever.name='palanca'
  const parts=group(lever)
  stick(parts,lc78Knob.map((v,i)=>v-foot[i]),.0255)
  batch(parts)
  for(const part of parts.children)part.name='interior '+part.material.name
  gaiter(o,m,foot[0],FLOOR+.018,foot[2],.085,.105)
  const second=group(o,.125,FLOOR+.045,-.235)
  stick(second,[.015,.285,.10],.021)
  gaiter(o,m,.125,FLOOR+.018,-.235,.055,.085)
}

export function lc78Cabin(groups){
  const m=finishes({...common(),
    dash:{color:0x4b4d50,roughness:.84},lower:{color:0x414346,roughness:.84},vinyl:{color:0x55575a,roughness:.72},knob:{color:0x0c0c0d,roughness:.3},
    cloth:cloth(weave('#5a5d61',[['#4a4d52',620,3],['#73777c',320,2]]),0x5a5d61),carpet:{color:0x2b2c2d,roughness:.95},roof:{color:0xa29e94,roughness:.95},visor:{color:0x77736a,roughness:.95}})
  const o=group(groups.interior)
  dash(o,m)
  footwell(o,m,{half:.685,top:1.18,low:FLOOR+.005,front:-.80,back:-.40})
  // Ribbed rubber over the floor and the hump of the gearbox.
  surface(o,m.carpet,40,2,(u,v,i)=>[-.70+1.40*u,FLOOR+.008+(i%2)*.004,-.78+1.26*v])
  // The saloon stands a step higher behind the seats.
  for(const s of [-1,1]){
    block(o,m.carpet,.02,.27,1.30,s*.695,FLOOR+.11,-.18,.004)
    block(o,m.carpet,.38,.235,.02,s*.515,FLOOR+.11,.462,.004)
  }
  pad(o,m.carpet,[.34,.055,.66],{r:.022,crown:.004},.045,FLOOR+.012,-.38)
  pedals(o,m,wheel[0],FLOOR+.17,-.60)
  levers(groups,o,m)
  for(const s of [-1,1]){
    seat(o,m,{x:s*.37,z:.16,y:1.085,wide:.49,back:.56,lean:.20,bolster:.020,channels:5,rest:true})
    block(o,m.black,.40,.19,.40,s*.37,FLOOR+.10,.17,.01)
    doorCard(o,m,{s,x:.680,top:1.318,low:1.03,from:-.70,to:.235,lean:-.072,strip:false,insert:m.lower,speaker:false})
    belt(o,m,s,[.700,.655],1.28,1.72,.355)
    // Bar on the pillar, to climb in.
    tube(o,m.black,.010,[[s*.700,1.43,-.655],[s*.672,1.47,-.620],[s*.650,1.61,-.540],[s*.655,1.65,-.525]],16,10)
  }
  // Box between the seats.
  pad(o,m.lower,[.20,.20,.38],{r:.02,crown:0},0,FLOOR+.11,.20)
  pad(o,m.vinyl,[.205,.045,.385],{r:.018,crown:.006},0,FLOOR+.225,.20)
  visors(o,{...m,roof:m.visor},{x:.335,y:1.842,z:-.415,wide:.40,tilt:.18})
  // Stem of the mirror, and its back.
  tube(o,m.black,.006,[[0,1.845,-.485],[0,1.775,-.463]],1,8)
  pad(o,m.black,[.235,.062,.020],{r:.009,crown:0},0,1.752,-.458,-.05)
  column(o,m,...wheel)
  batch(o)
  for(const part of o.children){
    part.name='interior '+part.material.name
    part.castShadow=part.receiveShadow=true
  }
}
