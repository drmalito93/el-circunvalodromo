import * as T from 'three'
import {group,mesh,block,tube,canvasMap} from '../dacia1300/cabParts.js'
import {common,cloth,column,furnish} from './interior.js'
import {finishes,weave,pad,beam,hood,roundVent,knob} from './upholstery.js'

// Cabin and clocks of the Captiva Sport made in Ramos Arizpe, after photos of a
// 2012 2.4 LS. The shell comes empty from tools/carros/captiva.py. Metres in
// the car's own frame, nose at -Z.
const drawn=(w,h,draw)=>typeof document==='undefined'?null:canvasMap(w,h,draw)
const wheel=[-.335,1.035,-.4]

// Warning lamps, each drawn in a box from -1 to 1. On this car they never go out.
const red='#ff2a1a',amber='#ffa012'
const lines=(c,...paths)=>{
  c.beginPath()
  for(const [first,...rest] of paths){c.moveTo(...first);for(const p of rest)c.lineTo(...p)}
  c.stroke()
}
const letters=(c,text,y,size,wide=1.8)=>{c.font=`bold ${size}px Arial, sans-serif`;c.fillText(text,0,y,wide)}
const round=(c,r,from=0,to=7)=>{c.beginPath();c.arc(0,0,r,from,to);c.stroke()}
const lamps={
  engine(c){
    lines(c,[[-.62,-.3],[-.3,-.3],[-.12,-.5],[.34,-.5],[.34,-.28],[.58,-.28],[.58,-.05],[.76,-.05],[.76,-.26],[.94,-.26],[.94,.5],[.76,.5],[.76,.28],[.58,.28],[.36,.56],[-.3,.56],[-.62,.28],[-.62,-.3]],
      [[-.62,0],[-.9,0]],[[-.9,-.28],[-.9,.28]],[[.1,-.5],[.1,-.74]],[[-.2,-.74],[.4,-.74]])
  },
  battery(c){
    c.strokeRect(-.85,-.4,1.7,1)
    lines(c,[[-.62,-.45],[-.62,-.65],[-.3,-.65],[-.3,-.45]],[[.3,-.45],[.3,-.65],[.62,-.65],[.62,-.45]],[[-.62,.1],[-.24,.1]],[[.24,.1],[.62,.1]],[[.43,-.09],[.43,.29]])
  },
  oil(c){
    lines(c,[[-.55,-.05],[.2,-.05],[.42,-.22],[.9,-.42],[.3,.48],[-.55,.48],[-.55,-.05]],[[-.55,.08],[-.92,-.18],[-.8,-.34]],[[-.15,-.05],[-.15,-.32]],[[-.38,-.32],[.08,-.32]])
    c.beginPath();c.arc(.88,.12,.12,0,7);c.fill()
  },
  brake(c){round(c,.56);round(c,.86,-.7,.7);round(c,.86,Math.PI-.7,Math.PI+.7);letters(c,'!',.05,.95)},
  airbag(c){
    c.beginPath();c.arc(-.3,-.62,.2,0,7);c.fill()
    c.beginPath();c.arc(.4,-.12,.36,0,7);c.stroke()
    lines(c,[[-.72,-.4],[-.42,.45],[.3,.45],[.62,.85]],[[-.22,-.25],[-.05,.1]])
  },
  heat(c){
    lines(c,[[0,-.85],[0,.2]],[[0,-.7],[.3,-.7]],[[0,-.42],[.3,-.42]],[[0,-.14],[.3,-.14]],
      [[-.9,.45],[-.6,.32],[-.3,.45]],[[.3,.45],[.6,.32],[.9,.45]],[[-.9,.82],[-.45,.68],[0,.82],[.45,.68],[.9,.82]])
    c.beginPath();c.arc(0,.32,.2,0,7);c.fill()
  },
  abs(c){round(c,.6);round(c,.88,-.7,.7);round(c,.88,Math.PI-.7,Math.PI+.7);letters(c,'ABS',.05,.52,.95)},
  tyre(c){
    c.beginPath();c.arc(0,-.02,.72,-.95,Math.PI+.95);c.stroke()
    lines(c,[[-.62,.72],[-.42,.86],[-.2,.72],[0,.86],[.2,.72],[.42,.86],[.62,.72]]);letters(c,'!',0,.95)
  },
  skid(c){
    lines(c,[[-.62,.0],[-.42,-.05],[-.3,-.5],[.3,-.5],[.42,-.05],[.62,0],[.62,.3],[-.62,.3],[-.62,0]],[[-.35,.48],[-.55,.66],[-.25,.78],[-.45,.95]],[[.45,.48],[.25,.66],[.55,.78],[.35,.95]])
  },
  belt(c){
    c.beginPath();c.arc(0,-.62,.24,0,7);c.fill()
    lines(c,[[-.5,.85],[-.5,.1],[-.25,-.2],[.25,-.2],[.5,.1],[.5,.85]],[[.36,-.12],[-.42,.8]])
  }
}

/** Rev counter and road speed in bright rings, with the fuel gauge above them. */
export function captivaDials({width,height,top,dials:[rev,speed],rings},redline){
  const px=1536/width
  return drawn(1536,Math.round(height*px),(c,w,h)=>{
    const ink='#eef0ee',angle=t=>(-.75+1.5*t)*Math.PI
    c.fillStyle='#111214';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    const dial=([x,y,radius],count,small,label,unit,hot,size)=>{
      const R=radius*px
      c.save();c.translate(w/2+x*px,h/2-y*px)
      c.fillStyle='#08090a';c.beginPath();c.arc(0,0,R*1.05,0,7);c.fill()
      c.strokeStyle=ink;c.lineWidth=R*.025;c.beginPath();c.arc(0,0,R*.93,angle(0)-Math.PI/2,angle(1)-Math.PI/2);c.stroke()
      if(hot<1){c.strokeStyle='#d4361c';c.lineWidth=R*.06;c.beginPath();c.arc(0,0,R*.92,angle(hot)-Math.PI/2,angle(1)-Math.PI/2);c.stroke()}
      for(let i=0;i<=count*small;i++){
        const a=angle(i/count/small),big=i%small===0,wide=R*(big?.035:.016)
        c.save();c.rotate(a);c.fillStyle=ink;c.fillRect(-wide/2,-R*.95,wide,R*(big?.15:.08));c.restore()
        if(!big)continue
        c.fillStyle=ink;c.font=`${R*size}px Arial, sans-serif`
        c.fillText(label(i/small),Math.sin(a)*R*.66,-Math.cos(a)*R*.66)
      }
      c.fillStyle='#a9acb0';c.font=`${R*.12}px Arial, sans-serif`;c.fillText(unit,0,R*.46)
      c.restore()
    }
    dial(rev,8,2,i=>i,'x1000 rpm',redline/8000,.22)
    dial(speed,top/20,2,i=>i*20,'km/h',1,.145)
    // Fuel, a little over half.
    const [x,y,radius]=rings[2],R=radius*px
    c.save();c.translate(w/2+x*px,h/2-y*px)
    c.fillStyle='#08090a';c.beginPath();c.arc(0,0,R,0,7);c.fill()
    c.fillStyle=c.strokeStyle=ink
    for(let i=0;i<5;i++){c.save();c.rotate((i-2)*.52);c.fillRect(-3,-R*.86,6,R*(i%2?.14:.24));c.restore()}
    c.font=`${R*.3}px Arial, sans-serif`;c.fillText('E',-R*.52,R*.02);c.fillText('F',R*.52,R*.02)
    c.fillRect(-R*.16,R*.36,R*.22,R*.3);c.lineWidth=R*.06;c.strokeRect(R*.08,R*.42,R*.1,R*.22)
    c.strokeStyle='#f0502c';c.lineWidth=R*.09;c.beginPath();c.moveTo(0,0);c.lineTo(R*.3,-R*.62);c.stroke()
    c.restore()
    c.fillStyle='#061512';c.fillRect(w/2-.021*px,h*.585,.042*px,h*.2)
    c.fillStyle='#4fe0bd';c.font=`bold ${h*.085}px "Courier New", monospace`
    c.fillText('D  14°C',w/2,h*.637,.039*px);c.fillText('87 412 km',w/2,h*.735,.039*px)
    const lamp=(name,colour,x,y,size)=>{
      const draw=lamps[name],r=size*px/2
      c.save();c.translate(w/2+x*px,h/2-y*px);c.scale(r,r)
      c.strokeStyle=c.fillStyle=colour;c.lineWidth=.17;c.lineJoin=c.lineCap='round'
      draw(c);c.restore()
    }
    // Check Engine has the best seat, at the foot of the rev counter.
    lamp('engine',amber,rev[0],rev[1]-.0325,.0205)
    lamp('tyre',amber,speed[0],speed[1]-.0335,.0145)
    lamp('skid',amber,-.0268,.0055,.0135)
    lamp('belt',red,.0268,.0055,.0135)
    ;[['battery',red],['oil',red],['brake',red],['airbag',red],['heat',red],['abs',amber]].forEach(([name,colour],i)=>lamp(name,colour,(i-2.5)*.0168,-.0455,.0138))
  })
}

// The Delco radio, drawn flat. Its knobs stand on it.
const radioFace=()=>drawn(1024,600,(c,w,h)=>{
  c.fillStyle='#6d6c6a';c.fillRect(0,0,w,h)
  c.strokeStyle='#3d3d3d';c.lineWidth=5;c.strokeRect(4,4,w-8,h-8)
  c.fillStyle='#07090c';c.beginPath();c.roundRect(w*.05,h*.05,w*.9,h*.3,14);c.fill()
  c.fillStyle='#46e3cf';c.textBaseline='middle';c.font='bold 52px "Courier New", monospace'
  c.textAlign='left';c.fillText('99.1 Radioacktiva',w*.17,h*.14,w*.45);c.textAlign='right';c.fillText('9:07',w*.83,h*.14)
  c.textAlign='center'
  ;['88.9','91.9','97.4','99.1','103.9'].forEach((t,i)=>{
    const x=w*(.225+i*.137)
    c.strokeStyle='#46e3cf';c.lineWidth=4
    if(i===3){c.fillRect(x-w*.06,h*.215,w*.12,h*.1);c.fillStyle='#07090c'}else c.strokeRect(x-w*.06,h*.215,w*.12,h*.1)
    c.font='bold 40px "Courier New", monospace';c.fillText(t,x,h*.268);c.fillStyle='#46e3cf'
  })
  const key=(x,y,wide,tall,text)=>{
    c.fillStyle='#17181a';c.fillRect(x,y,wide,tall)
    c.fillStyle='#d4d6d8';c.font='24px Arial, sans-serif';c.fillText(text,x+wide/2,y+tall/2,wide*.9)
  }
  key(w*.03,h*.4,w*.11,h*.075,'FAV');key(w*.86,h*.4,w*.11,h*.075,'CAT')
  key(w*.03,h*.49,w*.11,h*.075,'INFO');key(w*.86,h*.49,w*.11,h*.075,'EJECT')
  key(w*.15,h*.4,w*.7,h*.075,'MENU   –   –   –   –   –   –   EQ')
  c.fillStyle='#050506';c.fillRect(w*.19,h*.51,w*.62,h*.035)
  ;['BAND','SEEK','SEEK'].forEach((t,i)=>key(w*(.03+i*.122),h*.68,w*.115,h*.14,t))
  ;['REV','FWD','AUX'].forEach((t,i)=>key(w*(.615+i*.122),h*.68,w*.115,h*.14,t))
})
// The scales around the three knobs of the heater.
const heaterFace=()=>drawn(1024,300,(c,w,h)=>{
  c.fillStyle='#121315';c.fillRect(0,0,w,h)
  for(const [i,x] of [.18,.5,.82].entries()){
    for(let k=0;k<11;k++){
      const a=(-.72+k*.144)*Math.PI
      c.save();c.translate(w*x,h*.5);c.rotate(a)
      c.fillStyle=i===1?(k<5?'#4f8fe0':'#e0503a'):'#dfe1e3';c.fillRect(-4,-h*.43,8,h*.09);c.restore()
    }
  }
  c.fillStyle='#e88b1c';for(const x of [.335,.665])c.fillRect(w*x-14,h*.2,28,9)
  c.fillStyle='#dfe1e3';c.font='bold 30px Arial, sans-serif';c.textAlign='center';c.fillText('A/C',w*.335,h*.42)
})

// Satin panel in the middle: three humps for the vents, a waist and a foot.
function stack(o,m){
  const face=group(o,0,.965,-.515,-.17)
  const s=new T.Shape()
  s.moveTo(-.112,-.235);s.lineTo(-.118,-.075);s.bezierCurveTo(-.124,-.02,-.168,.03,-.168,.105)
  s.absarc(-.103,.142,.066,Math.PI*1.02,Math.PI*.33,true)
  s.absarc(0,.150,.066,Math.PI*.76,Math.PI*.24,true)
  s.absarc(.103,.142,.066,Math.PI*.67,-Math.PI*.02,true)
  s.bezierCurveTo(.168,.03,.124,-.02,.118,-.075);s.lineTo(.112,-.235);s.closePath()
  mesh(face,new T.ExtrudeGeometry(s,{depth:.12,bevelEnabled:true,bevelSize:.007,bevelThickness:.01,bevelSegments:4,curveSegments:14}),m.satin,0,0,-.13)
  for(const [x,y] of [[-.103,.142],[0,.150],[.103,.142]]){
    roundVent(face,m.black,m.black,x,y,.006,.039)
    mesh(face,new T.TorusGeometry(.0425,.0042,10,48),m.chrome,x,y,.003)
    block(face,m.chrome,.022,.005,.006,x,y,.009,.0015)
  }
  const print=(name,map,w,h,y,z,glow)=>mesh(face,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({name:'Car trim '+name,map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:glow,roughness:.5}),0,y,z)
  print('radio face',radioFace(),.212,.124,.022,.0015,.16)
  for(const [x,y,r] of [[-.095,.066,.008],[.095,.064,.0125]]){
    mesh(face,new T.TorusGeometry(r+.001,.0014,8,28),m.chrome,x,y,.004)
    knob(face,m.black,m.metal,x,y,.002,r,.013)
  }
  mesh(face,new T.TorusGeometry(.0235,.0024,10,40),m.chrome,0,-.009,.006)
  knob(face,m.black,m.black,0,-.009,.002,.0215,.013)
  // Joint with the lower half, the switches and the red hazard button.
  block(face,m.black,.236,.0025,.004,0,-.0755,.0005,.001)
  block(face,m.black,.196,.022,.006,0,-.098,.001,.004)
  mesh(face,new T.CylinderGeometry(.0165,.0165,.008,32),m.red,0,-.098,.004,Math.PI/2)
  mesh(face,new T.TorusGeometry(.017,.0014,8,32),m.black,0,-.098,.007)
  block(face,m.black,.206,.068,.004,0,-.151,.001,.008)
  print('heater face',heaterFace(),.196,.0574,-.151,.0036,.12)
  for(const x of [-.0627,0,.0627]){
    mesh(face,new T.TorusGeometry(.0185,.0016,8,32),m.chrome,x,-.151,.005)
    knob(face,m.black,m.clear,x,-.151,.004,.0165,.014)
  }
  block(face,m.black,.19,.036,.02,0,-.213,-.004,.006)
}

// Console between the seats, with bright rails and the automatic lever.
function console_(o,m){
  pad(o,m.dash,[.215,.16,.86],{r:.03,crown:0},0,.635,-.06)
  pad(o,m.vinyl,[.2,.07,.32],{r:.026,crown:.006},0,.745,.2)
  for(const s of [-1,1])tube(o,m.satin,.0125,[[s*.112,.745,-.5],[s*.114,.722,-.4],[s*.112,.716,-.25],[s*.108,.714,-.08]],24,10)
  block(o,m.black,.176,.008,.3,0,.716,-.27,.003)
  block(o,m.chrome,.062,.006,.15,.01,.7205,-.275,.003)
  block(o,m.black,.044,.007,.13,.01,.7215,-.275,.002)
  const map=drawn(64,320,(c,w,h)=>{
    c.fillStyle='#0b0b0c';c.fillRect(0,0,w,h);c.fillStyle='#e4e6e8';c.font='bold 34px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle'
    ;[...'PRNDM'].forEach((t,i)=>c.fillText(t,w/2,h*(.1+i*.2)))
  })
  mesh(o,new T.PlaneGeometry(.022,.11),new T.MeshStandardMaterial({name:'Car trim gate',map,roughness:.6}),-.04,.7212,-.275,-Math.PI/2)
  tube(o,m.chrome,.0085,[[.01,.715,-.275],[.01,.765,-.268],[.01,.79,-.262]],8,14)
  pad(o,m.black,[.05,.062,.066],{r:.021,crown:.002},.01,.815,-.262,-.12)
}

export function captivaCabin(groups){
  const m=finishes({...common(),
    dash:{color:0x232427,roughness:.8},vinyl:{color:0x1f2023,roughness:.82},satin:{color:0x7b7a77,roughness:.42,metalness:.35},panel:{color:0x2b2c2f,roughness:.9},silver:{color:0xb4b3ab,roughness:.42,metalness:.3},
    chrome:{color:0xd0d3d6,roughness:.18,metalness:.92},red:{color:0xc5161c,roughness:.35},
    cloth:cloth(weave('#6b6c6e',[['#8a8b8d',900,1],['#4b4c4e',900,1]]),0x6b6c6e),carpet:cloth(weave('#161718',[['#242527',500,2]]),0x161718),roof:{color:0xa9a7a0,roughness:.95}})
  const half=.735
  furnish(groups,{half,wheel,belt:1.085,rearRise:.05,front:-1.02,door:[-.86,.2],rear:1.22,lever:[0,.69,-.27],
    seat:{x:.355,z:.03,y:.67,wide:.53,back:.62,lean:.24,bolster:.036,cross:0,rest:true},bench:{y:.7,z:.9,wide:1.3},shelf:[1.1,1.56,.5],shelfHalf:.62,post:[.62,1.42,.27],
    visor:{x:.3,y:1.556,z:-.215,wide:.34,tilt:-.2},card:{strip:false,winder:false,insert:m.panel},
    roof:{half:.56,crown:[[-.28,1.578],[-.1,1.63],[.3,1.672],[.7,1.675],[1.1,1.652],[1.5,1.6],[1.7,1.56]],drop:x=>.35*x**4}},m,o=>{
    beam(o,m.dash,[[-1.13,.88],[-1.11,1.075,.02],[-.9,1.13,.08],[-.68,1.12,.06],[-.585,1.07,.05],[-.575,.985,.03],[-.56,.95,.02],[-.565,.82,.03],[-.63,.76,.03],[-.8,.74]],-.735,.735,{bow:.06,ends:false,tuck:[-.78,-1.12]})
    // Close the way to the engine bay under the screen.
    block(o,m.black,1.3,.2,.01,0,1.01,-1.165)
    hood(o,m.dash,{x:wheel[0],y:1.105,z:-.525,width:.315,height:.132,wall:.016,depth:.2,tilt:-.14,rake:.06,round:.62,below:.92})
    stack(o,m)
    console_(o,m)
    // The pale blade in front of the passenger, over the glove box.
    pad(o,m.silver,[.5,.036,.03],{r:.012,crown:0},.435,.968,-.566)
    pad(o,m.vinyl,[.46,.145,.03],{r:.012,crown:0},.435,.868,-.556,.04)
    block(o,m.black,.075,.036,.008,.435,.905,-.5385,.006,.04)
    for(const s of [-1,1]){
      roundVent(o,m.black,m.black,s*.652,1.048,-.592,.036,-.1)
      mesh(o,new T.TorusGeometry(.039,.004,10,40),m.chrome,s*.652,1.048,-.594,-.1)
    }
    // Lamp switch beside the column, and the four blades and pulls of the doors.
    knob(o,m.black,m.clear,-.6,.93,-.566,.018,.014)
    for(const s of [-1,1])for(const [from,to] of [[-.62,.12],[.28,1.1]]){
      const mid=(from+to)/2
      pad(o,m.silver,[.022,.042,to-from],{r:.009,crown:0},s*(half-.055),.985,mid)
      block(o,m.chrome,.012,.02,.085,s*(half-.07),.985,from+.12,.004)
      const [y,z]=[.865,mid+.1],x=s*(half-.105)
      for(const e of [-1,1]){
        block(o,m.silver,.016,.014,.19,x,y+e*.034,z,.006)
        block(o,m.silver,.016,.08,.014,x,y,z+e*.092,.006)
        block(o,m.vinyl,.07,.02,.03,x+s*.035,y,z+e*.088,.006)
      }
    }
    column(o,m,...wheel)
  })
}
