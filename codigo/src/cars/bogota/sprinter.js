import * as T from 'three'
import {group,mesh,block,tube,batch,canvasMap} from '../dacia1300/cabParts.js'
import {common,cloth,column} from './interior.js'
import {finishes,weave,pad,beam,hood,ventSlats,roundVent,knob,seat,pedals,doorCard,belt,visors,surface} from './upholstery.js'

// Cabin, clocks and passenger saloon of the second Sprinter: a tall grey dash
// with the lever high on its middle, two seats beside the driver and five
// rows behind an aisle. The body comes from tools/carros/modelar/sprinter.py.
// Metres in the car's own frame, nose at -Z.
const drawn=(w,h,draw)=>typeof document==='undefined'?null:canvasMap(w,h,draw)
const FLOOR=.66,HALF=.885
const {PI,sin,cos,max,min}=Math

/** Road speed on the left and revs on the right, a small clock in each outer corner and a screen between them. */
export function sprinterDials({width,height,top,revs,sweep,dials:[rev,speed]},redline){
  const px=1536/width
  return drawn(1536,Math.round(height*px),(c,w,h)=>{
    const ink='#eef0f1',angle=t=>sweep*(2*t-1)*PI
    c.fillStyle='#0c0d0f';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    const dial=([x,y,radius],count,small,label,unit,hot,size)=>{
      const R=radius*px
      c.save();c.translate(w/2+x*px,h/2-y*px)
      c.fillStyle='#050607';c.beginPath();c.arc(0,0,R*1.05,0,7);c.fill()
      c.strokeStyle='#777b80';c.lineWidth=R*.025;c.beginPath();c.arc(0,0,R*1.05,0,7);c.stroke()
      if(hot<1){c.strokeStyle='#d8301c';c.lineWidth=R*.07;c.beginPath();c.arc(0,0,R*.95,angle(hot)-PI/2,angle(1)-PI/2);c.stroke()}
      for(let i=0;i<=count*small;i++){
        const a=angle(i/count/small),big=i%small===0,wide=R*(big?.034:.015)
        c.save();c.rotate(a);c.fillStyle=ink;c.fillRect(-wide/2,-R*.98,wide,R*(big?.15:.08));c.restore()
        if(!big)continue
        c.fillStyle=ink;c.font=`${R*size}px Arial, sans-serif`
        c.fillText(label(i/small),sin(a)*R*.68,-cos(a)*R*.68)
      }
      c.fillStyle='#a4a8ad';c.font=`${R*.125}px Arial, sans-serif`;c.fillText(unit,0,R*.46)
      c.restore()
    }
    dial(speed,top/20,2,i=>i*20,'km/h',1,.155)
    dial(rev,revs/1000,4,i=>i,'x1000/min',redline/revs,.21)
    // Fuel and water, as short arcs in the outer corners.
    for(const [s,low,high,name,at] of [[-1,'0','1/1','DIESEL',.7],[1,'40','120','°C',.5]]){
      const R=.026*px,turn=t=>s*(-.36+.72*t)*PI*-1
      c.save();c.translate(w/2+s*.1405*px,h/2+.026*px)
      c.strokeStyle='#777b80';c.lineWidth=R*.05;c.beginPath();c.arc(0,0,R*1.1,0,7);c.stroke()
      for(let i=0;i<5;i++){c.save();c.rotate(turn(i/4));c.fillStyle=ink;c.fillRect(-R*.035,-R,R*.07,R*(i%2?.16:.28));c.restore()}
      c.fillStyle=ink;c.font=`${R*.32}px Arial, sans-serif`
      c.fillText(low,sin(turn(0))*R*.58,-cos(turn(0))*R*.40);c.fillText(high,sin(turn(1))*R*.58,-cos(turn(1))*R*.40)
      c.fillStyle='#a4a8ad';c.font=`${R*.26}px Arial, sans-serif`;c.fillText(name,0,R*.62)
      c.rotate(turn(at));c.fillStyle='#f0502c';c.fillRect(-R*.035,-R*.88,R*.07,R*.95)
      c.restore()
    }
    // The screen, in amber on black.
    c.fillStyle='#120a03';c.fillRect(w/2-.0225*px,h*.30,.045*px,h*.50)
    c.fillStyle='#ff9b32'
    c.font=`bold ${h*.115}px Arial, sans-serif`;c.fillText('9:06',w/2,h*.40)
    c.font=`${h*.075}px Arial, sans-serif`;c.fillText('184 315 km',w/2,h*.54,.041*px);c.fillText('315.0',w/2,h*.65);c.fillText('18 °C',w/2,h*.745)
    ;['#7d1c14','#7a4a10','#1b5a2c','#1c3f77','#7a4a10','#7d1c14'].forEach((tone,i)=>{c.fillStyle=tone;c.beginPath();c.arc(w/2+(i-2.5)*.0085*px,h*.19,.0024*px,0,7);c.fill()})
  })
}

const radioFace=()=>drawn(1024,300,(c,w,h)=>{
  c.fillStyle='#101113';c.fillRect(0,0,w,h)
  c.fillStyle='#160c04';c.fillRect(w*.2,h*.1,w*.6,h*.42)
  c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffa040'
  c.font='bold 84px Arial, sans-serif';c.fillText('FM  97.4',w*.5,h*.32)
  c.font='bold 40px Arial, sans-serif'
  for(let i=0;i<8;i++){
    c.fillStyle='#212226';c.fillRect(w*(.2+i*.0755),h*.64,w*.0675,h*.24)
    c.fillStyle='#e4e6e8';c.fillText(['1','2','3','4','5','6','FM','CD'][i],w*(.234+i*.0755),h*.765)
  }
})
const climateFace=()=>drawn(1024,300,(c,w,h)=>{
  c.fillStyle='#17181a';c.fillRect(0,0,w,h)
  for(let n=0;n<3;n++)for(let k=0;k<9;k++){
    c.save();c.translate(w*(.18+n*.32),h*.5);c.rotate((-.68+k*.17)*PI)
    c.fillStyle=n===1?(k<4?'#4f8fe0':'#e0503a'):'#dfe1e3';c.fillRect(-4,-h*.44,8,h*.09);c.restore()
  }
})
const print=(o,name,map,w,h,x,y,z,glow)=>mesh(o,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({name:'Car trim '+name,map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:glow,roughness:.45}),x,y,z)

function dash(o,m,spec){
  const [wx,,]=spec.wheel.at
  // The top runs forward under the screen and draws in at its corners.
  beam(o,m.dash,[[-1.955,1.20],[-1.945,1.405,.02],[-1.70,1.425,.08],[-1.53,1.415,.05],[-1.475,1.375,.035],[-1.485,1.27,.03]],-HALF,HALF,{bow:.02,ends:false,tuck:[-1.62,-1.95]})
  beam(o,m.lower,[[-1.50,1.29],[-1.462,1.272,.012],[-1.452,1.20,.04],[-1.475,1.06,.05],[-1.56,.985,.05],[-1.76,.96]],-HALF,HALF,{bow:.02,ends:false})
  // Cowl between the dash and the foot of the screen.
  surface(o,m.black,20,2,(u,v)=>{const x=.86*(2*u-1),z=-1.990+.165*(x/.85)**2;return [x,1.398+.090*v,-1.90+(z+1.90)*v]})
  // Bulkhead.
  block(o,m.black,1.72,.56,.02,0,.94,-1.775);block(o,m.black,1.5,.26,.02,0,1.27,-1.90)
  // Trays in the top: one with a lid in the middle and one before each seat.
  block(o,m.black,.40,.006,.17,0,1.4235,-1.70,.003,.06)
  pad(o,m.dash,[.36,.018,.15],{r:.007,crown:.002},0,1.428,-1.70,.06)
  block(o,m.black,.42,.006,.13,.56,1.4215,-1.66,.003,.05)
  for(const x of [-.62,-.2,.2,.62])for(let i=0;i<7;i++)block(o,m.black,.030,.002,.006,x+(i-3)*.036,1.4165,-1.86,0,-.08)
  hood(o,m.dash,{x:wx,y:1.405,z:-1.425,width:.352,height:.146,wall:.018,depth:.17,tilt:-.24,rake:.05,round:.45,below:.92})
  // Middle: two vents, switches, radio, heater and a cubby, on one face that leans.
  const p=group(o,0,1.205,-1.408,-.17)
  pad(p,m.dash,[.392,.47,.16],{r:.030,crown:0},0,.008,-.080)
  pad(p,m.lower,[.350,.43,.02],{r:.010,crown:0},0,.004,-.004)
  for(const s of [-1,1])ventSlats(p,m.black,m.black,s*.086,.168,.010,.150,.062,0,5)
  block(p,m.black,.330,.034,.006,0,.108,.007,.003)
  for(let i=0;i<8;i++){
    if(i===3||i===4)continue
    block(p,m.lower,.034,.026,.006,(i-3.5)*.040,.108,.011,.003)
    block(p,m.clear,.008,.003,.001,(i-3.5)*.040,.114,.0145)
  }
  block(p,m.red,.050,.026,.007,0,.108,.0115,.003)
  print(p,'radio face',radioFace(),.196,.0575,0,.058,.0085,.22)
  block(p,m.black,.204,.064,.004,0,.058,.0055,.002)
  for(const s of [-1,1]){
    block(p,m.black,.052,.058,.004,s*.137,.058,.0055,.003)
    knob(p,m.black,m.metal,s*.081,.064,.009,.0105,.012)
  }
  print(p,'heater face',climateFace(),.300,.088,0,-.022,.0075,.12)
  for(let n=0;n<3;n++)knob(p,m.black,m.clear,-.096+n*.096,-.022,.008,.0235,.018)
  block(p,m.black,.29,.062,.004,0,-.112,.0065,.004)
  block(p,m.lower,.30,.010,.030,0,-.146,.014,.004)
  // The step that carries the gear lever, high on the dash.
  const [sx,sy,sz]=spec.stick
  pad(o,m.dash,[.235,.15,.215],{r:.045,crown:.004},sx,sy-.075,sz-.035,.16)
  mesh(o,new T.LatheGeometry(Array.from({length:12},(_,i)=>new T.Vector2(.058*(1-i/11)**.75+.012+(i%2)*.003,.062*i/11)),24),m.rubber,sx,sy-.004,sz)
  mesh(o,new T.TorusGeometry(.069,.004,8,30),m.black,sx,sy+.001,sz,PI/2)
  // Before the passengers: lidded box, open shelf, and a round vent at each door.
  pad(o,m.lower,[.52,.155,.045],{r:.016,crown:.004},.545,1.165,-1.452,.06)
  block(o,m.black,.09,.022,.010,.545,1.226,-1.4255,.004,.06)
  block(o,m.black,.50,.048,.012,.545,1.315,-1.4815,.006,-.03)
  for(const s of [-1,1])roundVent(o,m.black,m.black,s*.790,1.325,-1.462,.044,-.1)
  // Lamp switch and key, either side of the wheel.
  knob(o,m.black,m.clear,wx-.235,1.235,-1.452,.021,.014)
  pad(o,m.lower,[.40,.13,.04],{r:.014,crown:0},wx,1.135,-1.455,.06)
  column(o,m,...spec.wheel.at)
  tube(o,m.dash,.042,[[wx,1.345,-1.30],[wx,1.22,-1.42],[wx,1.05,-1.60]],10,16)
}

// Light seats for the saloon: two extruded outlines each, not the stuffed ones.
function rows(o,m){
  const base=[[-.23,.045],[-.245,.10],[-.215,.135],[.10,.115],[.20,.10],[.21,.03],[-.10,.02],[-.23,.045]]
  const back=[[.13,.06],[.115,.16],[.150,.40],[.185,.62],[.205,.76],[.235,.80],[.265,.775],[.262,.60],[.232,.30],[.215,.05],[.13,.06]]
  const place=(x,z,wide,rear)=>{
    const y=FLOOR+.30
    for(const [mat,line,trim] of [[m.cloth,base,.012],[m.cloth,back,.018]]){
      const cx=line.reduce((a,p)=>a+p[0],0)/line.length,cy=line.reduce((a,p)=>a+p[1],0)/line.length
      surface(o,mat,6,line.length-1,(u,v,i,j)=>{
        const k=i===0||i===6?.86:1,[pz,py]=line[j]
        return [x+(i===0?-1:i===6?1:(i-3)/2.15)*(wide/2-(i===0||i===6?0:trim)),y+cy+(py-cy)*k,z+cx+(pz-cx)*k]
      })
      const s=new T.Shape(line.slice(0,-1).map(([a,b])=>new T.Vector2(cx+(a-cx)*.86,cy+(b-cy)*.86)))
      for(const e of [-1,1])mesh(o,new T.ShapeGeometry(s),m.side,x+e*wide/2,y,z,0,-PI/2)
    }
    block(o,m.black,wide*.8,.05,.34,x,y+.02,z,.004)
    for(const e of [-1,1])block(o,m.metal,.03,.30,.30,x+e*wide*.32,FLOOR+.15,z,.004)
    if(!rear)tube(o,m.metal,.010,[[x-wide*.36,y+.74,z+.262],[x-wide*.30,y+.83,z+.262],[x+wide*.30,y+.83,z+.262],[x+wide*.36,y+.74,z+.262]],14,8)
  }
  for(const z of [.18,.90,1.62]){
    place(-.655,z,.43);place(-.215,z,.43);place(.655,z,.43)
  }
  for(let i=0;i<4;i++)place(-.655+i*.4367,2.42,.42,true)
}

function saloon(o,m){
  block(o,m.floor,1.80,.03,4.62,0,FLOOR-.015,.66)
  for(const s of [-1,1]){
    // Panels up to the glass, and the ledge under it.
    surface(o,m.panel,2,4,(u,v)=>[s*(.918-.012*v),FLOOR+.725*v,-.43+3.36*u])
    // The housing of the wheel hides the panel from the road.
    block(o,m.black,.012,.42,1.16,s*.930,.86,1.8325,.002)
    tube(o,m.lower,.016,[[s*.900,1.375,-.40],[s*.900,1.375,2.86]],1,8)
    // Air duct and reading lamps over each side of the aisle.
    surface(o,m.roof,1,6,(u,v)=>[s*(.795-.19*v),2.29+.15*sin(v*PI/2)-.04*v,-.25+2.95*u])
    for(const z of [.05,.77,1.49,2.21]){
      mesh(o,new T.CylinderGeometry(.021,.024,.012,18),m.black,s*.705,2.352,z,0,0,s*.45)
      block(o,m.clear,.05,.005,.10,s*.650,2.372,z,.002,0,0,s*.35)
    }
    // Pillars beside the glass.
    for(const [z,wide] of [[-.445,.10],[2.78,.10]])block(o,m.roof,.030,.90,wide,s*.832,1.84,z,.008,0,0,s*.105)
  }
  // Rail along the aisle, and the inner face of the tail doors.
  tube(o,m.metal,.013,[[.20,2.62,-.22],[.20,2.47,-.17],[.20,2.46,-.05],[.20,2.46,2.50],[.20,2.47,2.62],[.20,2.62,2.67]],20,10)
  for(const s of [-1,1])pad(o,m.panel,[.74,.66,.03],{r:.012,crown:0},s*.385,1.02,2.945)
  rows(o,m)
}

function lever(groups,m,{knob:[kx,ky,kz],stick:[x,y,z]}){
  const o=groups.palanca=group(groups.interior,x,y,z),end=[kx-x,ky-y,kz-z]
  o.name='palanca'
  tube(o,m.metal,.0075,[[0,-.02,0],end.map(v=>v*.5),end.map(v=>v*.9)],8,12)
  const head=mesh(o,new T.SphereGeometry(.0245,22,16),m.black,...end)
  head.scale.set(1,1.25,1)
  const map=drawn(128,128,(c,w,h)=>{
    c.fillStyle='#101012';c.fillRect(0,0,w,h);c.strokeStyle=c.fillStyle='#e8eaec';c.lineWidth=4;c.font='bold 27px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle'
    ;['1','3','5'].forEach((t,i)=>{const X=38+i*30;c.fillText(t,X,26);c.fillText(['2','4','6'][i],X,104);c.beginPath();c.moveTo(X,44);c.lineTo(X,86);c.stroke()})
    c.fillText('R',14,26);c.beginPath();c.moveTo(14,44);c.lineTo(14,65);c.lineTo(98,65);c.stroke()
  })
  mesh(o,new T.CircleGeometry(.0165,28),new T.MeshStandardMaterial({name:'Car trim gate',map,roughness:.5}),end[0],end[1]+.0302,end[2],-PI/2+.25)
}

// The van of a company that runs between towns: broad ribbons down each side, the
// name over the windows and the route behind the screen. The company does not
// exist. The paint of the flanks is worn twice, the second time with the drawing.
const COMPANY='EXPRESO CIRCUNVALÓDROMO',SIDE={z:-2.5,y:.60,long:5.5,tall:2.0}
function ribbons(s){
  return drawn(2048,745,(c,w,h)=>{
    c.clearRect(0,0,w,h)
    const X=z=>(s<0?z-SIDE.z:SIDE.long+SIDE.z-z)/SIDE.long*w,Y=y=>h-(y-SIDE.y)/SIDE.tall*h
    const ribbon=(tone,low,wide)=>{
      const top=z=>low+wide+.46*Math.max(0,(z-1.0)/1.9)**2,foot=z=>low+.40*Math.max(0,(z-1.25)/1.65)**2.2
      c.fillStyle=tone;c.beginPath();c.moveTo(X(-1.55),Y(low+wide*.55))
      for(let z=-1.5;z<=3;z+=.1)c.lineTo(X(z),Y(top(z)-wide*.45*Math.max(0,(-.6-z)/.95)))
      for(let z=3;z>=-1.55;z-=.1)c.lineTo(X(z),Y(foot(z)))
      c.closePath();c.fill()
    }
    ribbon('#0f6b46',.905,.150);ribbon('#f0b51f',1.075,.050);ribbon('#c4231d',1.145,.030)
    c.textAlign='center';c.textBaseline='middle';c.fillStyle='#0f6b46'
    c.font='italic 900 74px Arial, sans-serif';c.fillText(COMPANY,X(1.30),Y(2.435),2.9/SIDE.long*w)
    c.font='bold 26px Arial, sans-serif';c.fillStyle='#33363a';c.fillText('SERVICIO INTERMUNICIPAL',X(.55),Y(.835),1.4/SIDE.long*w);c.fillText('315',X(-.95),Y(1.23))
  })
}
function company(groups){
  const paint=groups.carroceria.children.filter(o=>o.material.name==='Car pintura')
  const coats=[-1,1].map(s=>{
    // Seen from outside only: the lining covers the inner face.
    const coat=new T.MeshPhysicalMaterial({name:'Car ribbons',map:ribbons(s),transparent:true,depthWrite:false,side:T.FrontSide,
      polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,roughness:.28,metalness:.04,clearcoat:.6,clearcoatRoughness:.12,envMapIntensity:.62})
    return coat
  })
  for(const {geometry:g} of paint){
    const p=g.attributes.position,n=g.attributes.normal,faces=g.index.array
    for(const [i,s] of [-1,1].entries()){
      const coat=coats[i],keep=[],uv=new Float32Array(p.count*2)
      for(let i=0;i<p.count;i++){
        // The drawing starts at the nose on the left side and at the tail on the right.
        const u=(p.getZ(i)-SIDE.z)/SIDE.long
        uv[2*i]=s<0?u:1-u;uv[2*i+1]=(p.getY(i)-SIDE.y)/SIDE.tall
      }
      for(let i=0;i<faces.length;i+=3){
        const f=[faces[i],faces[i+1],faces[i+2]]
        if(f.every(k=>p.getX(k)*s>.55&&n.getX(k)*s>.45))keep.push(...f)
      }
      if(!keep.length)continue
      const side=new T.BufferGeometry()
      side.setAttribute('position',p);side.setAttribute('normal',n);side.setAttribute('uv',new T.BufferAttribute(uv,2));side.setIndex(keep)
      const o=new T.Mesh(side,coat)
      o.name='carroceria franjas';o.receiveShadow=true
      groups.carroceria.add(o)
    }
  }
  // Route board behind the screen, before the passengers.
  const route=drawn(1024,240,(c,w,h)=>{
    c.fillStyle='#f4f2ea';c.fillRect(0,0,w,h);c.fillStyle='#b3201b';c.fillRect(0,0,w,h*.2)
    c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffffff';c.font='bold 34px Arial, sans-serif';c.fillText(COMPANY,w/2,h*.11)
    c.fillStyle='#14161a';c.font='900 118px Arial, sans-serif';c.fillText('BOGOTÁ - CHOACHÍ',w/2,h*.62,w*.94)
  })
  const board=group(groups.interior,.42,1.512,-1.80,-.20)
  mesh(board,new T.PlaneGeometry(.52,.122),new T.MeshStandardMaterial({name:'Car route',map:route,roughness:.7}),0,0,-.004,0,PI)
  block(board,new T.MeshStandardMaterial({name:'Car route back',color:0x2a2b2e,roughness:.8}),.524,.126,.004,0,0,0)
}

export function sprinterCabin(groups,make,entry,spec){
  if(entry.edition==='intermunicipal')company(groups)
  const m=finishes({...common(),
    dash:{color:0x303236,roughness:.84},lower:{color:0x4a4c51,roughness:.84},vinyl:{color:0x3a3c40,roughness:.82},panel:{color:0x85878a,roughness:.9},side:{color:0x35373b,roughness:.8},
    floor:{color:0x2b2c2e,roughness:.92},red:{color:0xc4201c,roughness:.4},
    cloth:cloth(weave('#3b4048',[['#59616d',700,2],['#2a2d33',700,2],['#7c8794',120,1]]),0x3b4048),carpet:cloth(weave('#1c1d1f',[['#2a2b2e',500,2]]),0x1c1d1f),roof:{color:0xb7b6b0,roughness:.95}})
  const o=group(groups.interior),[wx]=spec.wheel.at
  dash(o,m,spec)
  block(o,m.floor,1.80,.03,1.32,0,FLOOR-.014,-1.11)
  for(let i=0;i<8;i++)block(o,m.black,.50,.004,.010,wx,FLOOR+.003,-1.50+i*.05)
  pedals(o,m,wx,FLOOR+.17,-1.56)
  // Driver's seat on its box, and the double one beside it.
  block(o,m.vinyl,.42,.24,.42,wx,FLOOR+.12,-.70,.03)
  seat(o,m,{x:wx,z:-.72,y:.985,wide:.53,back:.64,lean:.18,bolster:.036,cross:0,rest:true})
  block(o,m.vinyl,.84,.24,.40,.415,FLOOR+.12,-.70,.03)
  for(const x of [.205,.635])seat(o,m,{x,z:-.72,y:.985,wide:.44,back:.62,lean:.16,bolster:.014,rest:true})
  tube(o,m.metal,.009,[[wx+.24,.95,-.62],[wx+.24,1.00,-.80]],1,10)
  tube(o,m.black,.0135,[[wx+.24,.98,-.74],[wx+.24,1.015,-.86]],1,12)
  for(const s of [-1,1]){
    doorCard(o,m,{s,x:HALF+.012,top:1.335,low:FLOOR+.02,from:-1.46,to:-.46,lean:.02,strip:false,insert:m.panel,winder:false})
    belt(o,m,s,[.875,.835],.80,2.02,-.425)
    // Grab handle on the pillar of the screen, and the pull of the door.
    tube(o,m.black,.012,[[s*.800,1.62,-1.545],[s*.765,1.66,-1.50],[s*.745,1.84,-1.33],[s*.765,1.89,-1.29]],14,10)
    block(o,m.metal,.012,.022,.095,s*.868,1.215,-1.18,.004)
  }
  // Shelf over the screen, with the lamps of the cab under it.
  pad(o,m.roof,[1.38,.040,.26],{r:.018,crown:0},0,2.205,-.955,-.06)
  pad(o,m.roof,[1.38,.085,.03],{r:.012,crown:0},0,2.250,-.832)
  for(const s of [-1,1])block(o,m.clear,.06,.005,.05,s*.05,2.183,-.94,.002,-.06)
  visors(o,m,{x:.40,y:2.105,z:-1.10,wide:.50,tilt:-.50})
  saloon(o,m)
  batch(o)
  for(const part of o.children){
    part.name='interior '+(part.material.name??'')
    part.castShadow=part.receiveShadow=true
  }
  lever(groups,m,spec)
}
