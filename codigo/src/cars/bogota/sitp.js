import * as T from 'three'
import {group,mesh,block,batch,tube,surface,canvasMap} from '../dacia1300/cabParts.js'
import {finishes,beam,gaiter,knob,pad,pedals,seat,ventSlats} from './upholstery.js'
import {common} from './interior.js'
import {busWall,ease,figures} from './busWall.js'
import {plateMap,turnstile} from './buseta.js'

// The blue bus of Bogotá's public transport, on the Chevrolet NQR that Colmotores
// assembles. tools/carros/modelar/sitp.py draws the body after photographs of
// the ones in the street. Here it gets its yellow line, signs, lit boards and
// cabin. The number, the route and the plate are made up, and the emblem of
// the operator is left out.
const {PI,sin,cos,abs,min,max}=Math
const HALF=2.2375,XF=-1.36,XR=6.80,WIDE=1.14,AF=.66,NF=2.7
// The plan of the wall, with the numbers of sitp.py.
const RAKE=[[.40,.045],[.62,.006],[.95,0],[1.20,.022],[1.45,.085],[1.75,.175],[2.2,.325],[2.6,.470],[2.95,.60]]
export const body=busWall({
  HALF,XF,XR,WIDE,AF,NF,AR:.34,NR:4,LOW:.30,TALL:2.56,rake:RAKE,
  lean:[[.40,-.03],[.80,0],[1.45,-.012],[1.9,-.050],[2.4,-.105],[2.95,-.18]],
  narrow:[[.40,.982],[.75,1],[1.6,1],[2.0,.990],[2.5,.966],[2.95,.936]],
  bulge:y=>.030*ease((.800-y)/.035)
})
const {END,us,wall,wrap,sheet}=body
const drawn=()=>typeof document!=='undefined'
const at=x=>x-HALF,FLOOR=.95
const BLUE='#1358bd',YELLOW='#f2a900',WHITE='#f4f5f2'
export const ROUTE=['C92','CIRCUNVALAR']

// ---- paint
function livery(c,side){
  c.fillStyle=BLUE;c.fillRect(-1,0,END+2,4)
  // One line along the side, over the wheels, and another across the bumper.
  c.fillStyle=YELLOW;c.fillRect(us(-1.0),.885,us(6.60)-us(-1.0),.092)
  c.fillRect(END-.80,.655,2,.098)
  const s=side?-1:1
  figures(c,side,'SITP',us(3.05)-s*.44,1.37,.215,.55,WHITE)
  figures(c,side,'Urbano',us(3.05)+s*.42,1.372,.180,.80,WHITE)
}
function paint(groups){
  const maps=drawn()?[0,1].map(side=>sheet(side,livery)):[null,null]
  for(const m of maps)if(m)m.anisotropy=8
  for(const o of [...groups.carroceria.children])if(o.material.name==='Car pintura'){
    const whole=o.geometry,[left,right]=wrap(whole),skin=o.material,other=skin.clone()
    if(maps[0]){skin.color.set(0xffffff);other.color.set(0xffffff);skin.map=maps[0];other.map=maps[1]}
    o.geometry=left
    const twin=new T.Mesh(right,other)
    twin.name=o.name
    twin.castShadow=twin.receiveShadow=true
    groups.carroceria.add(twin)
    // The lining behind the sheet shares its mesh, so it is cut along with it.
    for(const q of groups.carroceria.children.filter(q=>q.geometry===whole)){
      const half=q.clone()
      q.geometry=left;half.geometry=right
      groups.carroceria.add(half)
    }
  }
}
// ---- signs that follow the curve of the wall
export function text(c,line,x,y,wide,tall,ink=WHITE,font='900 100px "Arial Black","Liberation Sans",Arial,sans-serif'){
  c.save();c.translate(x,y);c.font=font;c.textAlign='left';c.textBaseline='alphabetic'
  const m=c.measureText(line),w=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
  c.scale(wide/w,tall/h);c.fillStyle=ink;c.fillText(line,m.actualBoundingBoxLeft-w/2,m.actualBoundingBoxAscent-h/2);c.restore()
}
/** face: -1 left side, 1 right side, 'cola' and 'frente'. x is measured from
 * the front axle on the sides, and from the middle at both ends. */
export const signWriter=({END,us,wall})=>function sign(groups,name,face,x,y,wide,tall,px,draw,off=.004){
  const map=drawn()?canvasMap(px,Math.round(px*tall/wide),(c,w,h)=>{c.scale(w/wide,h/tall);draw(c,wide,tall)}):null
  if(map)map.anisotropy=8
  const m=new T.MeshStandardMaterial({name:'Car sign',map,transparent:true,depthWrite:false,roughness:.38,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})
  const o=surface(groups.carroceria,m,14,2,(a,b)=>{
    const v=y+(b-.5)*tall
    if(face==='cola'||face==='frente'){
      const X=x+(a-.5)*wide*(face==='cola'?1:-1)
      return wall(face==='cola'?END-abs(X):abs(X),v,X<0?-1:1,off)
    }
    return wall(us(x)+(face>0?.5-a:a-.5)*wide,v,face,off)
  })
  o.name=name
  o.renderOrder=1
  o.receiveShadow=true
  if(!map)o.visible=false
  return o
}
const sign=signWriter(body)
function signs(groups,entry){
  const number=(c,w,h)=>{
    text(c,entry.number,w/2,h*.36,w*.94,h*.56)
    c.fillStyle=WHITE;c.fillRect(w*.03,h*.71,w*.94,h*.035)
    text(c,'CIRCUNVALÓDROMO',w/2,h*.88,w*.78,h*.13)
  }
  // The plate again on both sides, as the rules for public service ask.
  const plate=(c,w,h)=>{
    c.fillStyle='#f4f4f0';c.beginPath();c.roundRect(0,0,w,h,.02);c.fill()
    c.strokeStyle='#111';c.lineWidth=.007;c.beginPath();c.roundRect(.012,.012,w-.024,h-.024,.014);c.stroke()
    text(c,entry.registration,w/2,h*.43,w*.82,h*.48,'#111');text(c,entry.city??'BOGOTA D.C.',w/2,h*.83,w*.42,h*.11,'#111')
  }
  for(const s of [-1,1]){
    sign(groups,'letrero numero',s,s<0?1.10:1.80,1.385,.50,.25,512,number)
    sign(groups,'letrero placa',s,5.02,1.36,.40,.19,384,plate)
    // Yellow triangle for whoever rides in the blind corner.
    sign(groups,'letrero punto ciego',s,6.565,1.66,.20,.235,256,(c,w,h)=>{
      const tri=(k,tone)=>{const cx=w/2,cy=h*.47;c.fillStyle=tone;c.beginPath();for(const [x,y] of [[0,-.092],[.094,.070],[-.094,.070]])c.lineTo(cx+x*k,cy+y*k);c.closePath();c.fill()}
      c.lineJoin='round';tri(1,YELLOW);c.strokeStyle=YELLOW;c.lineWidth=.012;c.stroke();tri(.88,'#15161a');tri(.80,'#f5dc1e')
      // A bus with a motorcycle by its side.
      c.fillStyle='#15161a';c.beginPath();c.roundRect(w/2-.022,h*.40,.048,.044,.006);c.fill();c.fillRect(w/2-.016,h*.40+.040,.010,.012);c.fillRect(w/2+.010,h*.40+.040,.010,.012)
      c.fillStyle='#f5dc1e';c.fillRect(w/2-.016,h*.40+.007,.036,.015)
      c.fillStyle='#15161a';c.beginPath();c.arc(w/2-.038,h*.40+.022,.007,0,7);c.fill();c.fillRect(w/2-.042,h*.40+.028,.008,.022)
      text(c,'PUNTO CIEGO',w/2,h*.90,w*.90,.022)
    })
  }
  sign(groups,'letrero numero cola','cola',-.50,1.23,.52,.26,512,number)
  const box=(c,w,h)=>{c.strokeStyle=WHITE;c.lineWidth=.006;c.beginPath();c.roundRect(.006,.006,w-.012,h-.012,.018);c.stroke()}
  sign(groups,'letrero conduzco','cola',.52,1.395,.30,.095,384,(c,w,h)=>{box(c,w,h);text(c,'¿Cómo conduzco?',w/2,h*.36,w*.84,h*.34);text(c,entry.number,w/2,h*.74,w*.50,h*.20)})
  sign(groups,'letrero ceda','cola',.52,1.205,.30,.205,384,(c,w,h)=>{
    box(c,w,h);text(c,'CEDA',w/2,h*.22,w*.46,h*.19);text(c,'EL PASO',w/2,h*.47,w*.72,h*.19)
    text(c,'en aproximación',w/2,h*.69,w*.72,h*.13);text(c,'a paraderos',w/2,h*.86,w*.54,h*.12)
  })
  sign(groups,'letrero frente','frente',0,1.255,.50,.062,512,(c,w,h)=>text(c,'SITP Urbano',w/2,h/2,w*.94,h*.80))
}

// ---- lit boards: amber dots, one lamp to each pixel of a small drawing
export function dots(lines,cols,rows,pitch=8){
  if(!drawn())return null
  const small=document.createElement('canvas');small.width=cols;small.height=rows
  const s=small.getContext('2d',{willReadFrequently:true})
  s.fillStyle='#000';s.fillRect(0,0,cols,rows);s.fillStyle='#fff'
  for(const [line,x,wide] of lines){
    s.save();s.font=`bold ${rows}px Arial,sans-serif`;s.textBaseline='alphabetic'
    const m=s.measureText(line),w=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
    s.translate(x,1);s.scale(wide/w,(rows-2)/h);s.fillText(line,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent);s.restore()
  }
  const on=s.getImageData(0,0,cols,rows).data
  return canvasMap(cols*pitch,rows*pitch,c=>{
    c.fillStyle='#060505';c.fillRect(0,0,cols*pitch,rows*pitch)
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
      const lit=on[(y*cols+x)*4]>120
      c.fillStyle=lit?'#ff9d2e':'#1a120b';c.beginPath();c.arc((x+.5)*pitch,(y+.5)*pitch,pitch*(lit?.47:.30),0,7);c.fill()
    }
  })
}
function boards(groups){
  const o=group(groups.interior),black=new T.MeshStandardMaterial({name:'Car trim board',color:0x0c0c0d,roughness:.7})
  o.name='tablero de ruta'
  const lamp=map=>new T.MeshBasicMaterial({name:'Route lamps',color:map?0xffffff:0xff9d2e,map,toneMapped:false,side:T.DoubleSide})
  // In front it hangs over the screen, inside the glass, for the street to read.
  const front=group(o,0,2.545,-2.985,.10)
  block(front,black,1.62,.230,.055,0,0,.012,.008)
  mesh(front,new T.PlaneGeometry(1.52,.19),lamp(dots([[ROUTE[0],2,29],[ROUTE[1],38,79]],120,15)),0,0,-.0165,0,PI)
  // Behind, only the number of the route, in the upper corner of the glass.
  surface(o,black,2,2,(a,b)=>wall(END-(.36+.50*a),2.375+(b-.5)*.20,1,-.050))
  surface(o,lamp(dots([[ROUTE[0],2,32]],36,14)),4,1,(a,b)=>wall(END-(.38+.46*a),2.375+(b-.5)*.17,1,-.046))
}

// ---- clocks of the N series: revs and road speed, two small gauges between
// them over a green screen, and a row of telltales at the foot.
const busDials=({small=[['TEMP','C','H',.46],['FUEL','E','F',.74]],lines=['412 096 km','AIRE 8.2 bar'],over=.46}={})=>({width,height,top,sweep,revs,dials:[rev,road]},redline)=>{
  const px=1536/width
  return canvasMap(1536,Math.round(height*px),(c,w,h)=>{
    const X=x=>w/2+x*px,Y=y=>h/2-y*px,ink='#eef1f2'
    c.fillStyle='#101113';c.fillRect(0,0,w,h);c.textAlign='center';c.textBaseline='middle'
    const say=(line,x,y,size,fill=ink)=>{c.fillStyle=fill;c.font=`bold ${size}px Arial,sans-serif`;c.fillText(line,x,y)}
    const dial=([x,y,r],most,big,small,label,unit,hot)=>{
      const R=r*px,turn=t=>sweep*(2*t-1)*PI
      c.save();c.translate(X(x),Y(y))
      const g=c.createRadialGradient(0,0,0,0,0,R*1.08);g.addColorStop(0,'#1b1d20');g.addColorStop(.86,'#0a0b0c');g.addColorStop(1,'#33363a')
      c.fillStyle=g;c.beginPath();c.arc(0,0,R*1.08,0,7);c.fill()
      const arc=(from,to,tone)=>{c.strokeStyle=tone;c.lineWidth=R*.055;c.beginPath();c.arc(0,0,R*.955,turn(from)-PI/2,turn(to)-PI/2);c.stroke()}
      if(hot){arc(...hot,'#2f9a49');arc(redline/most,1,'#e23322')}
      for(let v=0;v<=most+1e-6;v+=small){
        const main=abs(v/big-Math.round(v/big))<1e-6,a=turn(v/most)
        c.save();c.rotate(a);c.fillStyle=ink;c.fillRect(-R*(main?.020:.010),-R*.985,R*(main?.040:.020),R*(main?.17:.095));c.restore()
        if(main)say(label(v),sin(a)*R*.68,-cos(a)*R*.68,R*.19)
      }
      say(unit,0,R*.52,R*.125,'#b9bfc2')
      c.restore()
    }
    dial(rev,revs,500,100,v=>v/100,'x100 rpm',[.40,.72])
    dial(road,top,20,5,v=>v,'km/h')
    for(const [i,[name,low,high,t]] of small.entries()){
      const x=i?.027:-.027
      const R=.0235*px
      c.save();c.translate(X(x),Y(.030));c.strokeStyle='#d6dadc';c.lineWidth=R*.07;c.beginPath();c.arc(0,0,R*.9,-PI*.80,-PI*.20);c.stroke()
      say(low,-R*.62,R*.02,R*.32);say(high,R*.62,R*.02,R*.32);say(name,0,R*over,R*(over<0?.30:.24),'#b9bfc2')
      c.rotate((t-.5)*.60*PI);c.fillStyle='#f0502c';c.fillRect(-R*.035,-R*.86,R*.07,R*.92);c.restore()
    }
    // The screen: odometer over the pressure of the air tanks.
    c.fillStyle='#050606';c.beginPath();c.roundRect(X(-.036),Y(-.004),.072*px,.034*px,.003*px);c.fill()
    c.fillStyle='#9db67a';c.fillRect(X(-.0335),Y(-.0065),.067*px,.029*px)
    c.fillStyle='#1c2413';c.font=`bold ${.0088*px}px "Courier New",monospace`;lines.forEach((line,i)=>c.fillText(line,X(0),Y(-.0140-.0128*i)))
    ;['#6d7a1e','#8c2a22','#8a6a22','#1b5a2c','#1c3f77','#8c2a22','#8a6a22'].forEach((tone,i)=>{c.fillStyle=tone;c.beginPath();c.roundRect(X(-.036+.0106*i),Y(-.046),.0084*px,.0066*px,.001*px);c.fill()})
  })
}

export const sitpDials=busDials()
// The hybrid runs on diesel and on taxes, as Juan says of it.
export const hybridDials=busDials({small:[['DIÉSEL','E','F',.58],['IMPTOS.','E','F',.97]],lines:['BATERÍA 74 %','AIRE 8.6 bar'],over:-1.14})

// ---- cabin. The driver's place is laid out about the wheel, like that of the
// buseta, 82 cm further forward.
export function dash(o,m,line=ROUTE[0],stop='Parque Nacional'){
  // A long shelf of dark plastic that swells over the clocks.
  beam(o,m.dash,[[-2.63,1.42],[-2.62,1.520,.02],[-2.44,1.555,.05],[-2.315,1.540,.03],[-2.300,1.47,.03],[-2.320,1.38,.03],[-2.38,1.34]],-.15,1.06)
  beam(o,m.dash,[[-2.63,1.42],[-2.62,1.560,.02],[-2.45,1.668,.05],[-2.285,1.690,.020],[-2.275,1.672,.012],[-2.375,1.656,.01],[-2.405,1.41]],-1.06,-.11)
  beam(o,m.lower,[[-2.40,1.43],[-2.315,1.41,.02],[-2.290,1.345,.05],[-2.330,1.22,.05],[-2.44,1.15]],-1.04,1.04)
  // Hood of the clocks, and the flank that turns towards the driver.
  const b=group(o,-.5,1.570,-2.345,-.30)
  for(const y of [-.096,.096])block(b,m.dash,.49,.022,.075,0,y,.020,.008)
  for(const s of [-1,1])block(b,m.dash,.022,.205,.075,s*.236,0,.020,.008)
  const p=group(o,-.118,1.520,-2.330,-.16,-.42)
  block(p,m.dash,.27,.34,.10,0,0,-.040,.026);block(p,m.black,.235,.305,.008,0,0,.012,.012)
  // On board computer of the fleet: the route, the next stop and the time.
  const map=drawn()?canvasMap(512,300,(c,w,h)=>{
    c.fillStyle='#0b2447';c.fillRect(0,0,w,h);c.fillStyle='#1358bd';c.fillRect(0,0,w,64)
    c.textBaseline='middle';c.fillStyle='#fff';c.font='bold 40px Arial,sans-serif';c.textAlign='left';c.fillText(line,18,34);c.textAlign='right';c.fillText('10:42',w-18,34)
    c.textAlign='left';c.font='26px Arial,sans-serif';c.fillStyle='#9fc2ee';c.fillText('Próxima parada',18,104)
    c.fillStyle='#fff';c.font='bold 38px Arial,sans-serif';c.fillText(stop,18,150)
    c.fillStyle='#36c26b';c.fillRect(18,204,300,70);c.fillStyle='#d8432e';c.fillRect(334,204,160,70)
    c.fillStyle='#fff';c.font='bold 28px Arial,sans-serif';c.textAlign='center';c.fillText('A tiempo +1',168,240);c.fillText('SOS',414,240)
  }):null
  block(p,m.rubber,.180,.118,.016,0,.075,.022,.008)
  mesh(p,new T.PlaneGeometry(.160,.096),new T.MeshStandardMaterial({name:'Car trim computer',color:map?0xffffff:0x1358bd,map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:map?.5:0,roughness:.35}),0,.075,.0305)
  // Heater knobs, two rows of rockers and the yellow valve of the brake.
  for(let i=0;i<3;i++)knob(p,m.rubber,m.ivory,-.064+.064*i,-.022,.017,.0155,.018)
  for(let r=0;r<2;r++)for(let i=0;i<5;i++){
    const x=-.088+.030*i,y=-.066-.046*r
    block(p,m.hollow,.0245,.038,.004,x,y,.0165,.003);block(p,m.rubber,.0205,.034,.012,x,y,.020,.004,.10);block(p,(r*5+i)%4?m.ivory:m.amber,.009,.003,.003,x,y+.010,.0262,.001)
  }
  mesh(p,new T.CylinderGeometry(.007,.007,.034,14),m.metal,.088,-.088,.030,PI/2);mesh(p,new T.CylinderGeometry(.0225,.0245,.014,4),m.yellow,.088,-.088,.050,PI/2,PI/4)
  // Vents, and the tray and the lid before the empty right half.
  ventSlats(o,m.lower,m.black,-.875,1.545,-2.330,.085,.075,-.2,5)
  for(const x of [.24,.86])ventSlats(o,m.lower,m.black,x,1.475,-2.292,.120,.052,-.06,4)
  block(o,m.black,.40,.062,.010,.55,1.470,-2.302,.010,-.06);block(o,m.dash,.385,.050,.010,.55,1.470,-2.296,.008,-.06);block(o,m.black,.075,.012,.008,.55,1.486,-2.289,.003,-.06)
  // Bulkhead and side walls under the dash.
  block(o,m.wall,1.90,.70,.02,0,1.16,-2.62,.004)
  // Defroster slots under the screen.
  for(const x of [-.55,.50])for(let i=0;i<9;i++)block(o,m.black,.030,.003,.075,x+(i-4)*.042,x<0?1.632:1.548,-2.53,.001,x<0?-.42:-.15)
}
export function driversPlace(o,m){
  const floor=.87
  pedals(o,m,-.5,1.03,-2.30)
  tube(o,m.black,.042,[[-.5,1.565,-2.18],[-.5,1.40,-2.31],[-.5,.92,-2.45]],8,18)
  block(o,m.black,.110,.080,.13,-.5,1.525,-2.225,.028,.62)
  for(const s of [-1,1]){tube(o,m.black,.0065,[[-.5+s*.05,1.555,-2.205],[-.5+s*.155,1.590,-2.185]],1,8);mesh(o,new T.CylinderGeometry(.0105,.0105,.045,14),m.black,-.5+s*.172,1.595,-2.182,0,0,PI/2)}
  // Engine cover between the driver and the door, in grey rubber.
  const hump=group(o,.13,floor,-2.02)
  pad(hump,m.cover,[.56,.30,.90],{r:.07,crown:.014},0,.15,0)
  for(const z of [-.30,.30])for(const s of [-1,1])block(hump,m.metal,.018,.045,.030,s*.276,.10,z,.004)
  // Sprung seat on its bellows.
  block(o,m.black,.42,.05,.44,-.52,floor+.03,-1.58,.012);for(let i=0;i<4;i++)block(o,m.rubber,.34,.022,.36,-.52,floor+.068+.026*i,-1.58,.010)
  seat(o,m,{x:-.5,z:-1.58,y:1.10,wide:.52,back:.66,lean:.13,bolster:.030,channels:5,rest:true})
  // Screen behind the driver: yellow posts, a grey panel and clear plastic.
  for(const x of [-1.02,-.22])tube(o,m.yellow,.0165,[[x,floor,-1.08],[x,2.62,-1.08]],1,12)
  for(const y of [1.02,1.72,2.50])tube(o,m.yellow,.0145,[[-1.02,y,-1.08],[-.22,y,-1.08]],1,10)
  block(o,m.cover,.78,.68,.014,-.62,1.37,-1.08,.004)
  gaiter(o,m,-.15,floor+.002,-1.53,.085,.075)
  // Fire extinguisher by the engine cover.
  mesh(o,new T.CylinderGeometry(.052,.052,.27,24),m.red,.34,floor+.14,-1.30);mesh(o,new T.SphereGeometry(.052,20,10,0,7,0,PI/2),m.red,.34,floor+.275,-1.30).scale.set(1,.6,1);block(o,m.black,.028,.045,.075,.34,floor+.325,-1.285,.005)
}
/** The lever: straight black steel out of its boot, with a pattern on the knob. */
export function lever(groups,m,{knob:[kx,ky,kz],stick:[x,y,z]}){
  const o=groups.palanca=group(groups.interior,x,y,z),end=[kx-x,ky-y,kz-z],on=t=>end.map((v,i)=>v*t+(i===2?.03*sin(t*PI):0))
  o.name='palanca'
  const parts=group(o)
  tube(parts,m.black,.0115,[[0,-.03,0],on(.35),on(.90)],14,14)
  mesh(parts,new T.SphereGeometry(.0275,24,16),m.black,...end).scale.set(1,1.12,1)
  mesh(parts,new T.CylinderGeometry(.0135,.0135,.002,20),m.ivory,end[0],end[1]+.0305,end[2])
  batch(parts)
}
// A moulded seat of red plastic. The back has a slot at the top that serves the
// passenger behind as a handle.
let shellShape=null
function shell(o,m,x,y,z){
  shellShape??=(()=>{
    const s=new T.Shape(),w=.200,h=.62
    s.moveTo(-w,0);s.lineTo(w,0);s.lineTo(w,h*.62);s.quadraticCurveTo(w*.97,h*.95,w*.62,h);s.lineTo(-w*.62,h);s.quadraticCurveTo(-w*.97,h*.95,-w,h*.62);s.closePath()
    const slot=new T.Path();slot.moveTo(-.095,h*.80);slot.quadraticCurveTo(0,h*.76,.095,h*.80);slot.lineTo(.085,h*.89);slot.quadraticCurveTo(0,h*.92,-.085,h*.89);slot.closePath()
    s.holes.push(slot)
    const g=new T.ExtrudeGeometry(s,{depth:.018,bevelEnabled:true,bevelSize:.007,bevelThickness:.009,bevelSegments:2,curveSegments:6})
    return g
  })()
  block(o,m.seat,.405,.035,.40,x,y,z,.016,.07);block(o,m.seat,.40,.05,.035,x,y-.022,z-.186,.014)
  const back=group(o,x,y+.005,z+.165,.17)
  mesh(back,shellShape.clone(),m.seat)
  block(back,m.seat,.40,.05,.05,0,.004,.012,.016)
  // Vinyl on the seat and on the back, in the same red.
  block(o,m.pad,.33,.018,.31,x,y+.022,z-.005,.008,.07);block(back,m.pad,.29,.34,.018,0,.27,.006,.008)
}
export function bench(o,m,x,z,seats){
  const wide=.425,y=FLOOR+.42
  for(let i=0;i<seats;i++)shell(o,m,x+(i-(seats-1)/2)*wide,y,z)
  const w=seats*wide
  for(const s of [-1,1]){
    tube(o,m.steel,.014,[[x+s*(w/2-.10),FLOOR,z+.05],[x+s*(w/2-.10),y-.03,z+.05]],1,8)
    tube(o,m.steel,.012,[[x+s*(w/2-.10),y-.035,z-.17],[x+s*(w/2-.10),y-.035,z+.17]],1,8)
  }
}
// Reader of the travel cards, on a post by the turnstile.
export function reader(o,m,x,y,z){
  tube(o,m.yellow,.0165,[[x,FLOOR,z],[x,y-.08,z]],1,12)
  block(o,m.hollow,.155,.235,.085,x,y,z,.018,.22);block(o,m.blue,.135,.105,.006,x,y-.048,z-.037-.012,.010,.22)
  block(o,m.lcd,.105,.050,.006,x,y+.055,z-.044+.012,.004,.22)
}
// Panels over the sheet, wherever its hinges, lamps or gutter would show.
function trim(o,m){
  const strip=(tone,x0,x1,y0,y1,s,off,n)=>surface(o,tone,n,3,(a,b)=>wall(x0+(x1-x0)*a,y0+(y1-y0)*b,s,off))
  for(const s of [-1,1]){
    strip(m.wall,0,us(-.42),.62,1.42,s,-.075,18)
    strip(m.lining,us(-.80),END-.42,2.715,2.872,s,-.046,60)
    strip(m.lining,0,us(-.80),2.735,2.875,s,-.055,18)
    strip(m.wall,us(-1.05),us(-.42),FLOOR-.02,1.555,s,-.040,8)
    strip(m.wall,us(-.42),s<0?us(.32):us(.52),FLOOR-.02,1.56,s,-.036,8)
  }
  strip(m.lining,END-.95,END,2.715,2.86,1,-.055,12);strip(m.lining,END-.95,END,2.715,2.86,-1,-.055,12)
}
const DOORS=[[.56,1.34],[5.56,6.34]]
function saloon(o,m){
  // Grey floor with a well at each door, edged in yellow.
  const wide=1.085,inner=.60,span=(x0,x1,a,b)=>block(o,m.floor,x1-x0,.03,at(b)-at(a),(x0+x1)/2,FLOOR-.015,(at(a)+at(b))/2)
  span(-wide,inner,-1.12,6.68)
  for(const [a,b] of [[-1.12,DOORS[0][0]],[DOORS[0][1],DOORS[1][0]],[DOORS[1][1],6.68]])span(inner,wide,a,b)
  for(const [a,b] of DOORS){
    const z=(at(a)+at(b))/2,deep=b-a
    block(o,m.plate,.245,.02,deep,.715,.695,z,.002);block(o,m.plate,.275,.02,deep,.965,.455,z,.002)
    for(const [x,y] of [[inner,FLOOR],[.837,.705]]){block(o,m.yellow,.030,.012,deep,x-.008,y+.003,z,.003);block(o,m.wall,.012,.25,deep,x+.002,y-.13,z)}
    for(const q of [a,b])block(o,m.wall,.50,.52,.012,.845,.70,at(q)+(q===a?-.004:.004))
    // Rails that slope down the steps, on both edges of the door.
    for(const q of [a+.055,b-.055])tube(o,m.yellow,.0145,[[inner+.03,FLOOR+.86,at(q)],[.80,FLOOR+.70,at(q)],[1.00,FLOOR+.30,at(q)]],10,10)
  }
  // Ribbed rubber along the aisle.
  for(let i=0;i<5;i++)block(o,m.rubber,.022,.006,5.6,-.10+.05*i,FLOOR+.003,1.55)
  const left=[-1.30,-.50,.30,1.10,1.90,2.70,3.46],right=[-.24,.55,1.34,2.13,2.90]
  for(const z of left)bench(o,m,-.655,z,2)
  for(const z of right)bench(o,m,.655,z,2)
  bench(o,m,-.40,4.10,3)
  // Yellow rails under the ceiling with their posts.
  const high=2.74
  for(const s of [-1,1]){
    tube(o,m.yellow,.0165,[[s*.205,high-.10,-1.08],[s*.205,high,-.80],[s*.205,high,3.9]],22,12)
    for(const z of s<0?[-.50,1.10,2.70]:[.18,1.76,3.22])tube(o,m.yellow,.0165,[[s*.205,FLOOR,z+.22],[s*.205,high,z+.22]],1,12)
    for(let i=0;i<7;i++){const z=-.30+.62*i;tube(o,m.black,.009,[[s*.205,high,z],[s*.205,high-.16,z]],1,6);mesh(o,new T.TorusGeometry(.052,.009,6,18),m.black,s*.205,high-.205,z,0,PI/2)}
  }
  // Panels at the doors, that stop at the hip of whoever sits behind.
  for(const z of [-.80,3.27]){
    for(const x of [.40,1.06])tube(o,m.yellow,.0165,[[x,FLOOR,z],[x,x<1?high:1.95,z]],1,12)
    tube(o,m.yellow,.0145,[[.40,FLOOR+.82,z],[1.06,FLOOR+.82,z]],1,10)
    block(o,m.cover,.60,.66,.014,.73,FLOOR+.42,z,.004)
  }
  // Lamps along the ceiling.
  for(const z of [-1.5,-.1,1.3,2.7])for(const s of [-1,1]){block(o,m.metal,.17,.020,.62,s*.62,2.905,z,.008,0,0,-s*.10);block(o,m.lamp,.13,.012,.58,s*.62,2.893,z,.004,0,0,-s*.10)}
  // Cord and button to ask for the stop.
  for(const z of [.40,1.98,3.44]){block(o,m.yellow,.045,.085,.040,.27,1.62+FLOOR-.95,z+(z>3?0:0),.010);mesh(o,new T.CylinderGeometry(.013,.013,.010,18),m.red,.27,1.62+FLOOR-.95,z-.022,PI/2)}
}
export function sitpCabin(groups,make,entry,spec){
  paint(groups)
  const m=finishes({...common(),dash:{color:0x34363a,roughness:.8},lower:{color:0x54575b,roughness:.78},wall:{color:0x4a4d50,roughness:.9},floor:{color:0x5d6063,roughness:.95},
    cover:{color:0x6b6e72,roughness:.75},plate:{color:0xffffff,map:plateMap(),roughness:.45,metalness:.45},steel:{color:0x8b8f93,roughness:.45,metalness:.5},
    seat:{color:0xb5281f,roughness:.42},pad:{color:0x9c221b,roughness:.6},vinyl:{color:0x2a2c30,roughness:.6},cloth:{color:0x3a3f49,roughness:.9},
    yellow:{color:0xf4c20d,roughness:.38},red:{color:0xc4201a,roughness:.4},blue:{color:0x1358bd,roughness:.4},ivory:{color:0xe6e6de,roughness:.5},lining:{color:spec.lining,roughness:.9},hollow:{color:0x101113,roughness:.7},
    // The turnstile of the buseta, painted grey.
    teal:{color:0x7e8286,roughness:.45},chrome:{color:0xd5d8da,roughness:.18,metalness:.92},
    lcd:{color:0x9fe0b0,emissive:0x4fe07a,emissiveIntensity:.6,roughness:.4},amber:{color:0xff9a1c,emissive:0xff7a00,emissiveIntensity:.6},lamp:{color:0xf4f7ff,emissive:0xdfe8ff,emissiveIntensity:.55}})
  const o=group(groups.interior),cab=group(o,0,.08,-.82)
  dash(cab,m)
  driversPlace(cab,m)
  saloon(o,m)
  trim(o,m)
  turnstile(o,m,.055,FLOOR,-.80)
  reader(o,m,.40,FLOOR+1.12,-.98)
  batch(o)
  // The nose is round: nothing of the dash may stand out of it.
  const rake=y=>{let i=1;while(i<RAKE.length-1&&y>RAKE[i][0])i++;const [a,b]=[RAKE[i-1],RAKE[i]];return a[1]+(b[1]-a[1])*min(1,max(0,(y-a[0])/(b[0]-a[0])))}
  for(const {geometry:{attributes:{position:p}}} of o.children)for(let i=0;i<p.count;i++){
    const y=p.getY(i),z=p.getZ(i),x=z+HALF-rake(y),t=min(1,max(0,(XF+AF-x)/AF)),limit=WIDE*(1-t**NF)**(1/NF)-.05
    if(z<-2.7&&y<2.2)p.setX(i,max(-limit,min(limit,p.getX(i))))
  }
  for(const part of o.children){
    part.name='interior '+part.material.name
    part.castShadow=part.receiveShadow=true
  }
  lever(groups,m,spec)
  signs(groups,entry)
  boards(groups)
}

/** Marker lamps along the body, for the outside only. */
export function sitpEquip(shell){
  const lamps=new Set()
  shell.traverse(o=>{if(o.material?.name==='Car direccional')lamps.add(o.material)})
  return (view,lit)=>{for(const m of lamps)m.emissiveIntensity=.10+1.5*min(1,lit)}
}
