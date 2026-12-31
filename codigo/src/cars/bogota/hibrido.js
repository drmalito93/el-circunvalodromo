import * as T from 'three'
import {group,mesh,block,batch,tube,surface} from '../dacia1300/cabParts.js'
import {finishes} from './upholstery.js'
import {common} from './interior.js'
import {busWall,ease,figures} from './busWall.js'
import {plateMap,turnstile} from './buseta.js'
import {bench,dash,dots,driversPlace,lever,reader,signWriter,text} from './sitp.js'

// The short hybrid of the Carrera Séptima, on the Volvo B215RH: red, with a
// green nose, doors on the left for the stations and on the right for the kerb.
// tools/carros/modelar/hibrido.py draws the body after photographs of the ones
// in the street. The name on its side, the number, the route and the plate are
// made up, and the emblems of the system and of the builder are left out.
const {PI,sin,cos,abs,min,max}=Math
const HALF=3,XF=-2.65,XR=9.45,WIDE=1.275,AF=.62,NF=2.9
// The plan of the wall, with the numbers of hibrido.py.
const RAKE=[[.36,.060],[.60,.010],[.90,0],[1.25,.030],[1.60,.100],[2.0,.205],[2.5,.345],[3.02,.50]]
export const body=busWall({
  HALF,XF,XR,WIDE,AF,NF,AR:.30,NR:4.4,LOW:.30,TALL:2.72,BOW:-.55,rake:RAKE,
  lean:[[.36,-.05],[.75,0],[1.55,-.010],[2.1,-.045],[2.6,-.090],[3.02,-.14]],
  narrow:[[.36,.985],[.75,1],[1.8,1],[2.2,.992],[2.6,.975],[3.02,.950]],
  bulge:y=>.022*ease((.860-y)/.035)
})
const {END,us,wall,wrap,sheet}=body
const drawn=()=>typeof document!=='undefined'
const at=x=>x-HALF,FLOOR=.95
const RED='#c3121b',SILVER='#aeb2b6',GREEN='#6fbd1f',DARK='#3f8a24',BLACK='#1a1b1d',YELLOW='#f4ac0c',WHITE='#f4f5f2'
export const ROUTE=['M92','CARRERA SÉPTIMA']
const STATION=[[1.30,2.42],[2.86,3.98]],KERB=[[-1.98,-.90],[2.60,3.76],[6.88,8.04]]

// ---- paint
const shape=(c,tone,...p)=>{c.fillStyle=tone;c.beginPath();for(const [u,y] of p)c.lineTo(u,y);c.closePath();c.fill()}
/** A leaf that grows from (u, y) towards `turn`. */
function leaf(c,u,y,long,turn){
  c.save();c.translate(u,y);c.rotate(turn);c.beginPath();c.moveTo(0,0)
  c.quadraticCurveTo(long*.42,long*.40,long,0);c.quadraticCurveTo(long*.42,-long*.40,0,0);c.fill();c.restore()
}
function livery(c,side){
  const X=x=>us(x),bar=(tone,a,b,y0,y1)=>{c.fillStyle=tone;c.fillRect(a,y0,b-a,y1-y0)}
  bar(SILVER,-1,END+1,0,4)
  // The mask under the screen, that climbs the corner in a point.
  shape(c,GREEN,[-1,.858],[X(-2.13),.858],[X(-2.13),1.62],[1.22,1.86],[1.12,1.50],[-1,1.40])
  shape(c,DARK,[X(-2.13),1.62],[X(-2.13),1.72],[1.22,1.96],[1.22,1.86])
  // Red sides, cut on the slant in front and drawn to a point behind.
  shape(c,RED,[X(-2.07),1.9],[X(-2.07),.99],[X(-1.05),.30],[X(7.75),.30],[X(9.10),.80],[X(9.18),1.02],[X(8.02),1.9])
  // The windows run in one black band.
  shape(c,BLACK,[X(-2.10),3.1],[X(-2.10),1.14],[X(-1.62),1.20],[X(-1.25),1.36],[X(-.92),1.70],[X(-.88),1.86],[X(9.14),1.86],[X(9.14),2.935],[X(-2.10),2.935])
  bar(SILVER,X(-2.12),X(1.75),2.935,3.1);bar(RED,X(1.75),X(6.95),2.935,3.1);bar(SILVER,X(6.95),END+1,2.935,3.1)
  for(const [a,b] of [[-1.05,-.62],[8.05,8.50]])bar(GREEN,X(a),X(b),2.935,3.1)
  // One yellow line along the side, over the wheels.
  bar(YELLOW,X(-2.07),X(9.05),.915,.985)
  // Tail: green under the glass, with a slash across the corner.
  shape(c,GREEN,[END-1.30,1.27],[END+1,1.10],[END+1,1.875],[END-1.21,1.875],[X(9.14),2.62],[X(9.14),2.12])
  shape(c,DARK,[X(9.14),2.12],[END-1.30,1.27],[END-1.30,1.12],[X(9.14),1.92])
  bar(YELLOW,END-.80,END+1,.715,.800)
  if(side){
    // The first door is glass from top to bottom. The others are red to the waist.
    bar(BLACK,X(-2.02),X(-.86),.76,2.935);bar(RED,X(-2.02),X(-.86),.44,.76)
    for(const [a,b] of KERB.slice(1)){bar(BLACK,X(a-.03),X(b+.03),1.70,2.0);bar(RED,X(a),X(b),.44,1.70)}
  }else for(const [a,b] of STATION)bar(BLACK,X(a-.03),X(b+.03),1.0,2.935)
  figures(c,side,'TransCircunvalar',us(side?1.66:.08),side?1.40:1.60,.21,side?1.55:1.95,WHITE)
  // White leaves, blown back along the side.
  c.fillStyle=WHITE
  const from=side?4.25:4.75,long=side?2.5:3.1
  for(let i=0;i<17;i++){
    const t=i/16,x=from+long*t,y=1.50+.13*sin(t*7.4+.4)-.10*t
    leaf(c,us(x),y,.13+.05*sin(i*2.3)**2,(i%2?1:-1)*(.5+.4*sin(i*1.7))+(i%3?0:PI*.8))
  }
  for(let i=0;i<7;i++)leaf(c,us(from+long*.62)+.07*cos(i*.9+.2),1.42+.07*sin(i*.9+.2),.17,i*.9+.2)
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
    for(const q of groups.carroceria.children.filter(q=>q.geometry===whole)){
      const half=q.clone()
      q.geometry=left;half.geometry=right
      groups.carroceria.add(half)
    }
  }
}
const sign=signWriter(body)
function signs(groups,entry){
  const number=(c,w,h)=>{
    text(c,entry.number,w/2,h*.36,w*.90,h*.56)
    c.fillStyle=WHITE;c.fillRect(w*.03,h*.71,w*.94,h*.035)
    text(c,'CIRCUNVALÓDROMO',w/2,h*.88,w*.92,h*.13)
  }
  const plate=(c,w,h)=>{
    c.fillStyle='#f4f4f0';c.beginPath();c.roundRect(0,0,w,h,.02);c.fill()
    c.strokeStyle='#111';c.lineWidth=.007;c.beginPath();c.roundRect(.012,.012,w-.024,h-.024,.014);c.stroke()
    text(c,entry.registration,w/2,h*.43,w*.82,h*.48,'#111');text(c,entry.city??'BOGOTA D.C.',w/2,h*.83,w*.42,h*.11,'#111')
  }
  const arrow=(c,w,h)=>{
    c.strokeStyle=WHITE;c.lineWidth=.008;c.strokeRect(.008,.008,w-.016,h-.016);c.fillStyle=WHITE;c.beginPath()
    for(const [x,y] of [[.5,.18],[.82,.52],[.60,.52],[.60,.84],[.40,.84],[.40,.52],[.18,.52]])c.lineTo(w*x,h*y)
    c.closePath();c.fill()
  }
  sign(groups,'letrero numero',-1,-1.18,1.28,.36,.22,384,number)
  sign(groups,'letrero numero',1,.56,1.41,.46,.28,384,number)
  sign(groups,'letrero placa',-1,5.0,.655,.38,.17,384,plate)
  sign(groups,'letrero placa',1,2.10,.655,.38,.17,384,plate)
  sign(groups,'letrero entrada',1,-.58,1.60,.19,.19,128,arrow)
  sign(groups,'letrero numero cola','cola',.66,1.40,.34,.19,384,number)
  sign(groups,'letrero hibrido','cola',0,1.40,.70,.105,512,(c,w,h)=>text(c,'HÍBRIDO',w/2,h/2,w*.94,h*.84))
  sign(groups,'letrero ceda','cola',-.70,1.36,.30,.23,384,(c,w,h)=>{
    c.strokeStyle=WHITE;c.lineWidth=.006;c.beginPath();c.roundRect(.006,.006,w-.012,h-.012,.018);c.stroke()
    text(c,'CEDA',w/2,h*.28,w*.50,h*.24);text(c,'EL PASO',w/2,h*.58,w*.76,h*.22);text(c,'a los buses',w/2,h*.83,w*.60,h*.13)
  })
  sign(groups,'letrero numero frente','frente',.98,.745,.26,.075,256,(c,w,h)=>text(c,entry.number,w/2,h/2,w*.92,h*.82))
}
function boards(groups){
  const o=group(groups.interior),black=new T.MeshStandardMaterial({name:'Car trim board',color:0x0c0c0d,roughness:.7,side:T.DoubleSide})
  o.name='tablero de ruta'
  const lamp=map=>new T.MeshBasicMaterial({name:'Route lamps',color:map?0xffffff:0xff9d2e,map,toneMapped:false,side:T.DoubleSide})
  const line=(tone,cols,back,off,tall)=>surface(o,tone,20,2,(a,b)=>{const X=(a-.5)*1.90*(back?-1:1);return wall(abs(X),2.755+(b-.5)*tall,X<0?-1:1,off)})
  line(black,0,false,-.050,.255)
  // Read from the street, so it runs from the right side of the bus to the left.
  line(lamp(dots([[ROUTE[0],2,30],[ROUTE[1],38,100]],140,16)),0,true,-.044,.215)
  surface(o,black,2,2,(a,b)=>wall(END-(.40+.50*a),2.69+(b-.5)*.21,1,-.050))
  surface(o,lamp(dots([[ROUTE[0],2,32]],36,14)),4,1,(a,b)=>wall(END-(.42+.46*a),2.69+(b-.5)*.18,1,-.046))
  // One more in the first window of each side.
  for(const s of [-1,1]){
    surface(o,black,2,1,(a,b)=>wall(us(.22)+(a-.5)*.43,2.68+(b-.5)*.18,s,-.056))
    surface(o,lamp(dots([[ROUTE[0],2,32]],36,14)),4,1,(a,b)=>wall(us(.22)+(s<0?a-.5:.5-a)*.40,2.68+(b-.5)*.155,s,-.050))
  }
}

// ---- inside
function trim(o,m){
  const strip=(tone,x0,x1,y0,y1,s,off,n)=>surface(o,tone,n,3,(a,b)=>wall(x0+(x1-x0)*a,y0+(y1-y0)*b,s,off))
  for(const s of [-1,1]){
    strip(m.wall,0,us(-2.10),.62,1.42,s,-.075,18)
    // Over the windows it leans in, up to the ceiling.
    surface(o,m.lining,86,3,(a,b)=>wall(END*a,2.89+.16*b,s,-.052-.085*b))
    // Walls from the floor to the windows, between the doors.
    const doors=s<0?STATION:KERB
    let x=s<0?-1.02:-.88
    for(const [a,b] of [...doors.filter(d=>d[0]>x),[9.05]]){
      // Over a wheel the wall stops at the box, or its foot would show in the arch.
      const cuts=[x,...[-.70,.70,5.30,6.70].filter(q=>q>x&&q<a-.03),a-.03]
      for(let i=1;i<cuts.length;i++){const p=cuts[i-1],q=cuts[i],mid=(p+q)/2,over=abs(mid)<.7||abs(mid-6)<.7;strip(m.wall,us(p),us(q),over?1.17:FLOOR-.02,1.885,s,-.040,max(3,Math.round((q-p)*5)))}
      x=b+.03
    }
  }
}
function saloon(o,m){
  const wide=1.215,inner=.70,span=(x0,x1,a,b)=>block(o,m.floor,x1-x0,.03,at(b)-at(a),(x0+x1)/2,FLOOR-.015,(at(a)+at(b))/2)
  const front=-1.05,rear=9.28,wells=[[front,KERB[1][0]],[KERB[1][1],KERB[2][0]],[KERB[2][1],rear]]
  span(-wide,inner,front,rear)
  for(const [a,b] of wells)span(inner,wide,a,b)
  for(const [a,b] of KERB.slice(1)){
    const z=(at(a)+at(b))/2,deep=b-a
    block(o,m.plate,.27,.02,deep,.835,.72,z,.002);block(o,m.plate,.26,.02,deep,1.095,.50,z,.002)
    for(const [x,y] of [[inner,FLOOR],[.965,.73]]){block(o,m.yellow,.030,.012,deep,x-.008,y+.003,z,.003);block(o,m.wall,.012,.24,deep,x+.002,y-.13,z)}
    for(const q of [a,b]){
      block(o,m.wall,.50,.50,.012,.965,.72,at(q)+(q===a?-.004:.004))
      tube(o,m.yellow,.0145,[[inner+.03,FLOOR+.86,at(q)+(q===a?.055:-.055)],[.92,FLOOR+.70,at(q)+(q===a?.055:-.055)],[1.12,FLOOR+.30,at(q)+(q===a?.055:-.055)]],10,10)
    }
  }
  // At the stations the floor runs out to the platform, with a yellow edge.
  for(const [a,b] of STATION)block(o,m.yellow,.09,.010,b-a,-1.165,FLOOR+.004,(at(a)+at(b))/2,.003)
  // Boxes over the wheels.
  for(const x of [0,6])for(const s of [-1,1]){
    block(o,m.cover,.64,.235,1.40,s*.875,FLOOR+.117,at(x),.03)
    block(o,m.black,.012,.27,1.40,s*1.204,FLOOR+.115,at(x))
  }
  // The engine sits under the last row.
  block(o,m.cover,2.42,.20,.82,0,FLOOR+.10,at(8.88),.02)
  for(let i=0;i<5;i++)block(o,m.rubber,.022,.006,9.2,-.10+.05*i,FLOOR+.003,at(3.7))
  const kind={...m,seat:m.first,pad:m.firstPad}
  for(const [i,x] of [-.42,.40,4.55,5.34,6.13,6.92,7.71].entries())bench(o,i<2?kind:m,-.775,at(x),2)
  for(const [i,x] of [.14,.92,1.70,4.32,5.12,5.92].entries())bench(o,i<1?kind:m,.775,at(x),2)
  bench(o,m,0,at(8.72),5)
  const high=2.80
  for(const s of [-1,1]){
    tube(o,m.yellow,.0165,[[s*.30,high-.10,at(-.95)],[s*.30,high,at(-.65)],[s*.30,high,at(8.3)]],22,12)
    for(const x of s<0?[.95,2.64,4.15,5.75,7.35]:[.52,2.30,4.02,5.55,6.65])tube(o,m.yellow,.0165,[[s*.30,FLOOR,at(x)],[s*.30,high,at(x)]],1,12)
    for(let i=0;i<13;i++){const z=at(-.30+.66*i);tube(o,m.black,.009,[[s*.30,high,z],[s*.30,high-.16,z]],1,6);mesh(o,new T.TorusGeometry(.052,.009,6,18),m.black,s*.30,high-.205,z,0,PI/2)}
  }
  // Panels at the doors.
  for(const [s,x] of [[-1,1.20],[-1,4.08],[1,2.50],[1,3.86],[1,6.78]]){
    for(const q of [.48,1.17])tube(o,m.yellow,.0165,[[s*q,FLOOR,at(x)],[s*q,q<1?high:1.95,at(x)]],1,12)
    tube(o,m.yellow,.0145,[[s*.48,FLOOR+.82,at(x)],[s*1.17,FLOOR+.82,at(x)]],1,10)
    block(o,m.cover,.62,.64,.014,s*.825,FLOOR+.42,at(x),.004)
  }
  for(let i=0;i<7;i++)for(const s of [-1,1]){const z=at(-.3+1.35*i);block(o,m.metal,.17,.020,.90,s*.70,3.035,z,.008,0,0,-s*.10);block(o,m.lamp,.13,.012,.86,s*.70,3.022,z,.004,0,0,-s*.10)}
  for(const x of [2.30,4.15,6.65]){block(o,m.yellow,.045,.085,.040,x===4.15?-.36:.36,1.62,at(x),.010);mesh(o,new T.CylinderGeometry(.013,.013,.010,18),m.red,x===4.15?-.36:.36,1.62,at(x)-.022,PI/2)}
  // Map of the line over the station doors.
  block(o,m.map,.010,.16,1.9,-1.135,2.905,at(2.64),.002)
}
export function hybridCabin(groups,make,entry,spec){
  paint(groups)
  const m=finishes({...common(),dash:{color:0x2c2e31,roughness:.8},lower:{color:0x6a6e73,roughness:.78},wall:{color:0x8d9195,roughness:.9},floor:{color:0x55585c,roughness:.95},
    cover:{color:0x7b7f84,roughness:.75},plate:{color:0xffffff,map:plateMap(),roughness:.45,metalness:.45},steel:{color:0x8b8f93,roughness:.45,metalness:.5},
    seat:{color:0xb5281f,roughness:.42},pad:{color:0x9c221b,roughness:.6},first:{color:0x1f56a8,roughness:.42},firstPad:{color:0x1a4788,roughness:.6},vinyl:{color:0x2a2c30,roughness:.6},cloth:{color:0x3a3f49,roughness:.9},
    yellow:{color:0xf4c20d,roughness:.38},red:{color:0xc4201a,roughness:.4},blue:{color:0x1f56a8,roughness:.4},ivory:{color:0xe6e6de,roughness:.5},lining:{color:spec.lining,roughness:.9},hollow:{color:0x101113,roughness:.7},map:{color:0xf0f0ea,roughness:.6},
    teal:{color:0x7e8286,roughness:.45},chrome:{color:0xd5d8da,roughness:.18,metalness:.92},
    lcd:{color:0x9fe0b0,emissive:0x4fe07a,emissiveIntensity:.6,roughness:.4},amber:{color:0xff9a1c,emissive:0xff7a00,emissiveIntensity:.6},lamp:{color:0xf4f7ff,emissive:0xdfe8ff,emissiveIntensity:.55}})
  // The driver's place of the SITP bus, further forward and as wide as this one.
  const o=group(groups.interior),cab=group(o,0,.08,-2.87)
  cab.scale.x=1.1
  dash(cab,m,ROUTE[0],'Usaquén')
  driversPlace(cab,m)
  saloon(o,m)
  trim(o,m)
  turnstile(o,m,.13,FLOOR,at(-.55))
  reader(o,m,.44,FLOOR+1.12,at(-.80))
  batch(o)
  const rake=y=>{let i=1;while(i<RAKE.length-1&&y>RAKE[i][0])i++;const [a,b]=[RAKE[i-1],RAKE[i]];return a[1]+(b[1]-a[1])*min(1,max(0,(y-a[0])/(b[0]-a[0])))}
  for(const {geometry:{attributes:{position:p}}} of o.children)for(let i=0;i<p.count;i++){
    const y=p.getY(i),z=p.getZ(i),x=z+HALF-rake(y),t=min(1,max(0,(XF+AF-x)/AF)),limit=WIDE*(1-t**NF)**(1/NF)-.05
    if(z<-4.75&&y<2.2)p.setX(i,max(-limit,min(limit,p.getX(i))))
  }
  for(const part of o.children){
    part.name='interior '+part.material.name
    part.castShadow=part.receiveShadow=true
  }
  lever(groups,m,spec)
  signs(groups,entry)
  boards(groups)
}
