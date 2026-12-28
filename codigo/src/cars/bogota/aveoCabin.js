import * as T from 'three'
import {group,mesh,block,batch,tube,surface,ring,canvasMap} from '../dacia1300/cabParts.js'
import {bowtie} from './badges.js'

// Cabin of the Aveo Family. The source model brings plain seats, doors and
// roof, which get their cloth and trim here. The dash, the console and all the
// fittings are ours, after photographs of a 2004 car: one mid grey, a charcoal
// stack, black round vents and dark cloth. Metres in the car's own frame, nose at -Z.
const {smoothstep}=T.MathUtils
const wheelX=-.411
const drawn=(w,h,draw)=>typeof document==='undefined'?null:canvasMap(w,h,draw)

// Section of the dash from the foot of the windscreen to the knees: height, z.
const top=[[1.006,-1.105],[1.026,-1],[1.031,-.9],[1.026,-.82],[1.012,-.765],[.985,-.735],[.95,-.722],[.905,-.716],[.868,-.716]]
const low=[[.874,-.721],[.83,-.722],[.78,-.728],[.735,-.738],[.69,-.755],[.65,-.785],[.625,-.84],[.62,-.93]]
const spline=rows=>new T.CatmullRomCurve3(rows.map(([y,z])=>new T.Vector3(0,y,z)),false,'centripetal')
const upper=spline(top),lower=spline(low)
function dashAt(curve,x,t){
  const p=curve.getPoint(t),side=smoothstep(Math.abs(x),.5,.76)
  // The ends sweep back to the doors. In front of the passenger it is fuller.
  const lap=smoothstep(x,.12,.24)*(1-smoothstep(x,.56,.7))*smoothstep(p.z,-.86,-.74)
  // Under the glass it draws in, to stay clear of the wings.
  return [x*(1-.2*smoothstep(-p.z,.76,1.04)),p.y-side*.006,p.z+side*.022*smoothstep(p.z,-.95,-.72)+lap*.012]
}
// Inner face of the doors, half width at a height and a depth.
const doorAt=(y,z)=>Math.min(.745,.719+(y-.35)*.09)-Math.max(0,y-.8)*.055-Math.max(0,Math.min(z,.3)+.5)*.024

// Just under the skin at the upper corners of the windscreen, measured there.
const skin=(x,z)=>Math.min(1.403+.52*(z+.36)-.225*(x-.38),1.416-.16*(x-.38))-9*Math.max(0,x-.525)**2-.007

/** A pad with round corners laid over a surface. at(u,v) takes metres. */
function pad(parent,material,at,[cu,cv],[hu,hv],raise,round=5,rows=7,hole=0){
  const turn=48
  return surface(parent,material,turn,rows,(u,v)=>{
    const a=u*Math.PI*2,c=Math.cos(a),s=Math.sin(a),k=(Math.abs(c)**round+Math.abs(s)**round)**(-1/round)
    const r=v===1?1:hole+(.985-hole)*v*rows/(rows-1)
    return at(cu+c*k*r*hu,cv+s*k*r*hv,v===1?-.002:raise*(1-Math.max(0,(r-.8)/.2)**3*.6))
  })
}

// Cloth across a seat: a woven middle between plain bolsters.
function cloth(panels){
  return drawn(1024,512,(c,w,h)=>{
    c.fillStyle='#5d6169';c.fillRect(0,0,w,h)
    for(let y=0;y<h;y+=4){c.fillStyle=y%8?'#595d65':'#62666e';c.fillRect(0,y,w,2)}
    for(const [from,to] of panels){
      const x=from*w,wide=(to-from)*w
      c.fillStyle='#3a3b3f';c.fillRect(x,0,wide,h)
      // Small diamonds in soft checks, some lighter than the rest.
      for(let j=0;j<32;j++)for(let i=0;i<wide/16;i++){
        c.fillStyle=(i+j)%2?'#323337':((i>>2)+(j>>2))%2?'#5a5c62':'#46484d'
        c.beginPath();c.moveTo(x+i*16+8,j*16+2);c.lineTo(x+i*16+14,j*16+8);c.lineTo(x+i*16+8,j*16+14);c.lineTo(x+i*16+2,j*16+8);c.fill()
      }
      c.fillStyle='#303136';c.fillRect(x,h*.47,wide,5)
      c.fillStyle='#34363b';c.fillRect(x-5,0,7,h);c.fillRect(x+wide-2,0,7,h)
      c.fillStyle='#71757c';for(let y=0;y<h;y+=16){c.fillRect(x-11,y,2,9);c.fillRect(x+wide+9,y,2,9)}
    }
  })
}
function weave(){
  const map=drawn(256,256,(c,w,h)=>{
    c.fillStyle='#323337';c.fillRect(0,0,w,h)
    for(let j=0;j<16;j++)for(let i=0;i<16;i++)if((i+j)%2===0){
      c.fillStyle=((i>>2)+(j>>2))%2?'#5a5c62':'#46484d'
      c.beginPath();c.moveTo(i*16+8,j*16+2);c.lineTo(i*16+14,j*16+8);c.lineTo(i*16+8,j*16+14);c.lineTo(i*16+2,j*16+8);c.fill()
    }
  })
  if(map){map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(5,2)}
  return map
}
// Walls, floor and roof seen from the side: z runs across, height upwards.
const wall={z:[-1.2,1.8],y:[.25,1.55]}
function lining(){
  return drawn(2048,1024,(c,w,h)=>{
    const X=z=>(z-wall.z[0])/(wall.z[1]-wall.z[0])*w,Y=y=>h-(y-wall.y[0])/(wall.y[1]-wall.y[0])*h
    const band=(a,b,tone)=>{c.fillStyle=tone;c.fillRect(0,Y(b),w,Y(a)-Y(b))}
    band(.25,1.55,'#a9a69d')
    // The windscreen pillars are darker than the roof.
    c.fillStyle='#44474c';c.fillRect(0,Y(1.405),X(-.33),Y(1)-Y(1.405))
    band(.25,1.0,'#64686e')
    band(.25,.36,'#2a2b2e')
    c.fillStyle='#1d1e20'
    // Gaps between the doors and the pillar.
    for(const z of [.315,.395])c.fillRect(X(z),Y(.985),5,Y(.36)-Y(.985))
  })
}
function dressed(o,map,uv){
  const at=o.geometry.attributes.position,out=new Float32Array(at.count*2)
  for(let i=0;i<at.count;i++)out.set(uv(at.getX(i),at.getY(i),at.getZ(i)),i*2)
  o.geometry.setAttribute('uv',new T.BufferAttribute(out,2))
  map.wrapS=map.wrapT=T.RepeatWrapping
  o.material.map=map
  o.material.color.set(0xffffff)
  o.material.needsUpdate=true
}

function vent(parent,m,x,y,z,r,turn=0){
  const o=group(parent,x,y,z,-.1,turn)
  mesh(o,new T.LatheGeometry([[r*1.16,-.014],[r*1.16,.002],[r*1.1,.0065],[r*1.0,.0075],[r*.93,.004],[r*.9,-.012]].map(p=>new T.Vector2(...p)),40),m.gloss,0,0,0,Math.PI/2)
  mesh(o,new T.CircleGeometry(r*.93,32),m.black,0,0,-.011)
  for(let i=-2;i<3;i++){
    const h=i*r*.32,half=Math.sqrt((r*.9)**2-h*h)
    block(o,m.dark,half*2,.0022,.011,0,h,-.003,0,.35)
  }
  block(o,m.dark,.006,r*1.5,.005,0,0,.003,.002)
  block(o,m.dark,.016,.011,.007,0,0,.005,.003)
}
function knob(parent,m,x,y,z,r,lean){
  const o=group(parent,x,y,z,lean)
  mesh(o,new T.CylinderGeometry(r*1.32,r*1.32,.004,36),m.black,0,0,0,Math.PI/2)
  mesh(o,new T.CylinderGeometry(r*.88,r,.018,36),m.dark,0,0,.009,Math.PI/2)
  block(o,m.dark,r*.42,r*1.75,.012,0,0,.019,.003)
  block(o,m.white,.002,r*.6,.001,0,r*.52,.0255)
}

function screenFace(draw,w=512,h=256){return drawn(w,h,(c)=>draw(c,w,h))}
function radioFace(){
  return screenFace((c,w,h)=>{
    c.fillStyle='#141518';c.fillRect(0,0,w,h)
    c.fillStyle='#0a0a0b';c.fillRect(96,22,320,20)
    c.fillStyle='#26282c';c.fillRect(110,60,292,72)
    c.fillStyle='#101a14';c.fillRect(116,66,280,60)
    c.fillStyle='#8fe08a';c.font='bold 44px "Courier New", monospace';c.textAlign='center';c.textBaseline='middle'
    c.fillText('FM1  97.9',256,98)
    c.font='bold 17px Arial, sans-serif'
    for(let i=0;i<6;i++){
      c.fillStyle='#33353a';c.fillRect(100+i*53,154,46,30)
      c.fillStyle='#d9dbd8';c.fillText(String(i+1),123+i*53,170)
    }
    for(const [i,t] of ['FM/AM','CD','TUNE','SCAN'].entries()){
      c.fillStyle='#33353a';c.fillRect(100+i*80,204,72,30)
      c.fillStyle='#d9dbd8';c.fillText(t,136+i*80,220)
    }
  })
}
function climateFace(){
  return screenFace((c,w,h)=>{
    c.fillStyle='#232427';c.fillRect(0,0,w,h);c.fillStyle='#0f1012';c.beginPath();c.roundRect(0,0,w,h,[20,20,90,90]);c.fill()
    c.textAlign='center';c.textBaseline='middle';c.font='bold 18px Arial, sans-serif'
    for(const [i,[x,cy,far]] of [[94,138,78],[256,88,62],[418,88,66]].entries())for(let k=0;k<11;k++){
      const a=(-.72+1.44*k/10)*Math.PI,px=x+Math.sin(a)*far,py=cy-Math.cos(a)*far
      if(i===0){c.fillStyle=k<5?'#4d8fd6':'#d64a35';c.beginPath();c.arc(px,py,4+Math.abs(k-5)*.7,0,7);c.fill()}
      if(i===1&&k%2===0){c.fillStyle='#e6e6e0';c.fillText(String(k/2||'0'),px,py)}
      if(i===2&&k%2===0){c.fillStyle='#e6e6e0';c.fillRect(px-6,py-5,12,3);c.fillRect(px-6,py+2,12,3)}
    }
  })
}
function clockFace(){
  return screenFace((c,w,h)=>{
    c.fillStyle='#140b06';c.fillRect(0,0,w,h)
    c.fillStyle='#ff9a3c';c.font='bold 170px "Courier New", monospace';c.textAlign='center';c.textBaseline='middle'
    c.fillText('10:19',w/2,h/2+6)
  })
}

/** Two round clocks. Fuel and coolant sit inside the rev counter. */
export function aveoDials({width,height,top:limit,dials:[rev,speed]},redline){
  const px=1536/width
  return drawn(1536,Math.round(height*px),(c,w,h)=>{
    c.fillStyle='#0b0c0e';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    const dial=([x,y,radius],count,small,label,unit,hot)=>{
      const R=radius*px,angle=t=>(-.75+1.5*t)*Math.PI
      c.save();c.translate(w/2+x*px,h/2-y*px)
      c.strokeStyle='#8b8e92';c.lineWidth=R*.05;c.beginPath();c.arc(0,0,R*1.09,0,7);c.stroke()
      if(hot<1){c.strokeStyle='#d4361c';c.lineWidth=R*.07;c.beginPath();c.arc(0,0,R*.96,angle(hot)-Math.PI/2,angle(1)-Math.PI/2);c.stroke()}
      for(let i=0;i<=count*small;i++){
        const a=angle(i/count/small),big=i%small===0,wide=R*(big?.045:.018)
        c.save();c.rotate(a);c.fillStyle='#f1efe6';c.fillRect(-wide/2,-R,wide,R*(big?.15:.08));c.restore()
        if(!big)continue
        c.fillStyle='#f1efe6';c.font=`bold ${R*(count>9?.15:.185)}px Arial, sans-serif`
        c.fillText(label(i/small),Math.sin(a)*R*.7,-Math.cos(a)*R*.7)
      }
      c.fillStyle='#b9bab6';c.font=`${R*.13}px Arial, sans-serif`;c.fillText(unit,0,-R*.34)
      return R
    }
    let R=dial(rev,8,2,i=>i,'x1000 r/min',redline/8000)
    // Low and high marks of the two small gauges, with their needles at rest.
    for(const [s,a,b,share] of [[-1,'E','F',.7],[1,'C','H',.48]]){
      c.strokeStyle='#f1efe6';c.lineWidth=R*.022;c.beginPath();c.arc(s*R*.2,R*.62,R*.24,-Math.PI*.82,-Math.PI*.18);c.stroke()
      c.fillStyle='#f1efe6';c.font=`bold ${R*.12}px Arial, sans-serif`;c.fillText(a,s*R*.2-R*.16,R*.68);c.fillText(b,s*R*.2+R*.16,R*.68)
      c.save();c.translate(s*R*.2,R*.66);c.rotate((share-.5)*Math.PI*.64);c.fillStyle='#f0502c';c.fillRect(-R*.012,-R*.24,R*.024,R*.22);c.restore()
    }
    c.restore()
    R=dial(speed,limit/20,2,i=>i*20,'km/h',1)
    c.fillStyle='#93a58c';c.fillRect(-R*.34,R*.2,R*.68,R*.19)
    c.fillStyle='#10140f';c.font=`bold ${R*.155}px "Courier New", monospace`;c.fillText('084 316',0,R*.305)
    c.restore()
    for(const [i,tone] of ['#1b7a3a','#8a1c14','#8a5a10','#8a1c14','#1c4f97','#8a5a10','#1b7a3a'].entries()){
      c.fillStyle=tone;c.beginPath();c.arc(w/2+(i%2?.006:-.006)*px,h*(.2+.1*i),.0028*px,0,7);c.fill()
    }
  })
}

export function aveoCabin(groups){
  // The tones that reglas.py gives to the pieces of the source model.
  const toned=tone=>[...groups.interior.children,...groups.carroceria.children].filter(o=>o.material.color.getHexString()===tone)
  const chairs=toned('4c4c50'),rear=toned('48484c'),walls=toned('4a4a4e')
  const front=cloth([[.24,.76]]),bench=cloth([[.1,.44],[.56,.9]]),trim=lining()
  if(trim){
    for(const o of chairs)dressed(o,front,(x,y,z)=>[(Math.abs(x)-.345)/.55+.5,(y*1.35-z)*3.4])
    for(const o of rear)dressed(o,bench,(x,y,z)=>[x/1.42+.5,(y*1.35-z)*3.4])
    for(const o of [...chairs,...rear])o.material.roughness=.95
    for(const o of walls)dressed(o,trim,(x,y,z)=>[(z-wall.z[0])/(wall.z[1]-wall.z[0]),(y-wall.y[0])/(wall.y[1]-wall.y[0])])
  }

  const cabin=group(groups.interior)
  const make=(name,color,roughness,extra)=>new T.MeshStandardMaterial({name:'Car aveo '+name,color,roughness,side:T.DoubleSide,...extra})
  const m={
    dark:make('dash',0x26272a,.74),grey:make('trim',0x62666c,.8),black:make('black',0x0a0a0c,.55),
    gloss:make('gloss',0x131416,.34),pillar:make('pillar',0x44474c,.9),
    silver:make('bright',0x85888d,.42,{metalness:.5}),stack:make('stack',0x232427,.6),
    light:make('roof',0xa9a69d,.95),cloth:make('cloth',0xffffff,.95,{map:weave()}),carpet:make('carpet',0x1d1e20,1),
    white:make('marks',0xe9e9e4,.6),red:make('hazard',0xc3261f,.45)
  }
  const face=(name,map,w,h,parent,x,y,z,lean,glow=.35)=>mesh(parent,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({
    name:'Car aveo '+name,map,roughness:.4,emissive:0xffffff,emissiveMap:map,emissiveIntensity:map?glow:0}),x,y,z,lean)

  // Dash: a padded top and the knee panel, in the same grey.
  const half=.75
  surface(cabin,m.grey,90,30,(u,v)=>dashAt(upper,(u*2-1)*half,v))
  surface(cabin,m.grey,90,24,(u,v)=>dashAt(lower,(u*2-1)*half,v))
  const onDash=(curve,lift=0)=>(x,t,raise)=>{
    const a=dashAt(curve,x,t),b=dashAt(curve,x,Math.min(1,t+.01)),dy=b[1]-a[1],dz=b[2]-a[2],n=Math.hypot(dy,dz)||1
    return [x,a[1]-dz/n*(raise+lift),a[2]-dy/n*(raise+lift)]
  }
  // Air bag lid, glove box with its scooped handle, and the vents.
  pad(cabin,m.black,onDash(upper),[.39,.7],[.2,.202],.0014,7,3,.9)
  pad(cabin,m.grey,onDash(upper),[.39,.7],[.198,.198],.008,7,16)
  pad(cabin,m.black,onDash(lower),[.415,.36],[.193,.24],.0015,8)
  pad(cabin,m.grey,onDash(lower),[.415,.36],[.19,.23],.007,8)
  pad(cabin,m.black,onDash(lower,.006),[.415,.2],[.05,.05],.0015,2)
  pad(cabin,m.grey,onDash(lower,.007),[.415,.215],[.046,.036],.003,2)
  for(const s of [-1,1])vent(cabin,m,s*.645,.935,-.69,.036,-s*.12)
  // Slits for the side windows.
  for(const s of [-1,1])for(let i=0;i<4;i++)block(cabin,m.black,.06-.008*Math.abs(i-1.5),.003,.005,s*.665,1.0215,-.79-i*.011,.001)

  // Hood over the clocks, a closed loop that grows out of the padded top.
  const loop=(u,wide,tall,y)=>{
    const a=u*Math.PI*2,c=Math.cos(a),s=Math.sin(a),k=(Math.abs(c)**3+Math.abs(s)**3)**(-1/3)
    return [wheelX+c*k*wide*(s>0?1-.1*s*s:1),y+s*k*tall]
  }
  const hood=[[-.96,.1,.04,.985],[-.86,.135,.064,1.005],[-.78,.156,.077,1.016],[-.70,.166,.082,1.022],[-.672,.166,.081,1.023],[-.666,.162,.077,1.023],[-.668,.157,.072,1.023],[-.68,.154,.069,1.023],[-.722,.15,.064,1.023]]
  // Charcoal above, the grey of the dash below, and two deep round bezels.
  for(const [material,from] of [[m.dark,0],[m.grey,.5]])surface(cabin,material,40,hood.length-1,(u,v,i,j)=>{
    const [z,w,t,y]=hood[j],up=from?1:1.07,[x,h]=loop(from+u/2,w,t*up,y)
    return [x,h,from?z-.012:z+.012]
  })
  for(const s of [-1,1])mesh(cabin,new T.LatheGeometry([[.0495,-.02],[.051,.006],[.0545,.026],[.0575,.027],[.0595,.022],[.06,-.02]].map(p=>new T.Vector2(...p)),48),m.gloss,wheelX+s*.066,1.024,-.70,Math.PI/2-.1)
  surface(cabin,m.black,72,4,(u,v)=>{const [x,h]=loop(u,.151*v,.065*v,1.023);return [x,h,-.7215]})

  // Column, its two stalks, the ignition and the switches by the door.
  block(cabin,m.dark,.1,.095,.17,wheelX,.915,-.655,.03,-.5)
  for(const s of [-1,1]){
    tube(cabin,m.dark,.0062,[[wheelX+s*.04,.955,-.63],[wheelX+s*.1,.972,-.625],[wheelX+s*.165,.985,-.62]],8,8)
    block(cabin,m.dark,.05,.017,.013,wheelX+s*.172,.986,-.619,.006,0,0,s*.2)
    block(cabin,m.white,.012,.002,.001,wheelX+s*.172,.99,-.612,0)
  }
  mesh(cabin,new T.CylinderGeometry(.015,.017,.022,24),m.silver,wheelX+.066,.9,-.655,Math.PI/2,0,-.5)
  for(let i=0;i<3;i++)block(cabin,i?m.black:m.dark,.032,.022,.01,-.655+i*.038,.845,-.694,.004)

  // Middle stack: a charcoal shield with vents, three round buttons, the radio
  // over an open shelf and the climate controls.
  const stackAt=y=>-.700+(1-Math.min(1,Math.max(0,(y-.56)/.42)))*.034
  const stackHalf=y=>.112+.02*smoothstep(y,.66,.95)
  const column=(material,from,to,extra,lift,foot=0)=>surface(cabin,material,36,28,(u,v)=>{
    const y=from+(to-from)*v,t=u*2-1,e=Math.abs(t)**7,under=foot?Math.max(0,1-(y-from)/foot):0
    return [t*(stackHalf(y)+extra)*(1-.55*(1-Math.sqrt(1-under*under))),y,stackAt(y)+lift-e*.06]
  })
  column(m.grey,.53,.70,.004,-.006)
  column(m.stack,.655,1.0,0,.004,.045)
  // Its top rounds over into the padded shelf and runs on to the clock.
  surface(cabin,m.stack,36,8,(u,v)=>{
    const t=u*2-1,e=Math.abs(t)**7,a=v*Math.PI/2
    return [t*stackHalf(1),.995+Math.sin(a)*.034,stackAt(1)+.004-e*.06*(1-v)-(1-Math.cos(a))*.08]
  })
  surface(cabin,m.stack,28,20,(u,v)=>{
    const t=u*2-1,wide=stackHalf(1)*(1-v**1.5)+.004,rise=.034*Math.sin(Math.min(1,v*2.2+.25)*Math.PI/2)*(1-v**2)
    return [t*wide,1.027+rise*(1-t*t)**.6,-.772-v*.24]
  })
  block(cabin,m.black,.078,.022,.03,0,1.04,-.79,.008)
  face('clock',clockFace(),.05,.017,cabin,0,1.041,-.7735,-.15,.8)
  for(const s of [-1,1])vent(cabin,m,s*.062,.948,-.689,.040)
  for(const x of [-.062,0,.062])mesh(cabin,new T.CylinderGeometry(.0145,.0155,.012,32),x?m.gloss:m.red,x,.881,stackAt(.88)+.008,Math.PI/2-.08)
  mesh(cabin,new T.RingGeometry(.0045,.0068,3,1,Math.PI/2),m.white,0,.8805,stackAt(.88)+.0147,-.08)
  const panel=(y,w,h,lift=.004)=>block(cabin,m.black,w,h,.012,0,y,stackAt(y)+lift,.005,-.08)
  panel(.813,.192,.108)
  face('radio',radioFace(),.182,.052,cabin,0,.836,stackAt(.836)+.0105,-.08,.3)
  for(const s of [-1,1])knob(cabin,m,s*.078,.836,stackAt(.836)+.0105,.0095,-.08)
  block(cabin,m.dark,.186,.004,.014,0,.806,stackAt(.806)+.006,.001,-.08)
  face('climate',climateFace(),.196,.078,cabin,0,.715,stackAt(.715)+.0085,-.08,.2)
  for(const [x,y,size] of [[-.062,.712,.0185],[0,.727,.0145],[.062,.727,.0155]])knob(cabin,m,x,y,stackAt(y)+.009,size,-.08)
  for(const s of [-1,1])mesh(cabin,new T.CylinderGeometry(.006,.0065,.006,20),m.gloss,s*.031,.744,stackAt(.744)+.011,Math.PI/2)
  block(cabin,m.black,.05,.003,.004,.008,.692,stackAt(.692)+.009,.001,-.08)
  block(cabin,m.gloss,.009,.009,.01,-.008,.692,stackAt(.692)+.012,.003,-.08)
  // Drawer with the cup holders, then the tray and the lighter.
  block(cabin,m.black,.186,.024,.012,0,.636,stackAt(.636)-.006,.004,-.08)
  block(cabin,m.grey,.182,.02,.012,0,.636,stackAt(.636)-.002,.005,-.08)
  block(cabin,m.black,.11,.03,.012,-.03,.603,stackAt(.603)-.003,.005,-.08)
  mesh(cabin,new T.CylinderGeometry(.0135,.0145,.012,28),m.silver,.058,.605,stackAt(.605)+.002,Math.PI/2)
  mesh(cabin,new T.CircleGeometry(.010,24),m.black,.058,.605,stackAt(.605)+.0085)

  // Console between the seats, the boot of the lever and the hand brake.
  const spine=new T.CatmullRomCurve3([[.60,-.72],[.572,-.655],[.512,-.60],[.492,-.52],[.487,-.40],[.462,-.27],[.452,-.1],[.452,.12],[.44,.27],[.31,.31]].map(([y,z])=>new T.Vector3(0,y,z)),false,'centripetal')
  surface(cabin,m.grey,30,60,(u,v)=>{
    const p=spine.getPoint(v),t=u*2-1,e=Math.abs(t),wide=.083+.036*(1-smoothstep(p.z,-.70,-.53))
    // The middle half is the top, the outer quarters are the sides.
    return e<.6?[wide*t/.6*.97,p.y-.012*(e/.6)**6,p.z]:[Math.sign(t)*wide*(1+.1*(e-.6)),p.y-.012-(p.y-.32)*((e-.6)/.4),p.z]
  })
  block(cabin,m.black,.118,.008,.17,0,.488,-.425,.004,.04)
  block(cabin,m.black,.11,.01,.085,0,.502,-.565,.004,.22)
  surface(cabin,m.black,40,14,(u,v)=>{
    const a=u*Math.PI*2,r=(.052*(1-v)**1.3+.011)*(1+.05*Math.sin(v*22)*(1-v)),k=(Math.abs(Math.cos(a))**4+Math.abs(Math.sin(a))**4)**(-.25*(1-v))
    return [Math.cos(a)*r*k,.49+v*.105,-.42+Math.sin(a)*r*k*1.2]
  })
  ring(cabin,m.gloss,.0125,.004,0,.597,-.42,24).rotation.x=Math.PI/2
  for(const z of [-.16]){
    ring(cabin,m.dark,.036,.005,0,.4585,z,36).rotation.x=Math.PI/2
    mesh(cabin,new T.CircleGeometry(.034,32),m.black,0,.4582,z,-Math.PI/2)
  }
  block(cabin,m.black,.05,.012,.2,.0,.456,.1,.005)
  tube(cabin,m.gloss,.0125,[[0,.468,.19],[0,.49,.1],[0,.512,.0],[0,.52,-.045]],12,14)
  mesh(cabin,new T.CylinderGeometry(.006,.006,.012,16),m.silver,0,.5215,-.063,Math.PI/2)

  // Kick panels, over the painted wheel arches.
  for(const s of [-1,1]){
    const kick=new T.CatmullRomCurve3([[.748,-.70],[.685,-.755],[.60,-.80],[.575,-.90],[.572,-1.02]].map(([x,z])=>new T.Vector3(x,0,z)),false,'centripetal')
    surface(cabin,m.carpet,16,6,(u,v)=>{const p=kick.getPoint(u);return [s*p.x,.31+v*.56,p.z]})
  }
  // Pedals, foot rest and mats.
  for(const [x,w] of [[-.52,.05],[-.415,.06],[-.31,.045]]){
    block(cabin,m.black,w,.07,.012,x,.42,-.9,.004,-.5)
    tube(cabin,m.black,.006,[[x,.44,-.91],[x,.55,-.96],[x,.68,-.95]],8,6)
  }
  for(const s of [-1,1])block(cabin,m.carpet,.44,.012,.5,s*.36,.325,-.52,.005)

  // Doors: cloth half moon, arm rest, high round handle, winder and speaker.
  for(const s of [-1,1]){
    const on=lift=>(z,y,raise)=>[s*(doorAt(y,z)-raise-lift),y,z]
    for(const [c,wide,back] of [[-.13,.31,0],[.70,.25,1]]){
      // A half moon, flat along its lower edge.
      const moon=(material,grow,raise,lift)=>surface(cabin,material,40,7,(u,v)=>{
        const a=u*Math.PI,r=v===1?1:v*1.14
        return on(lift)(c+Math.cos(a)*(wide+grow)*r,.69-grow+Math.sin(a)**.8*(.175+2*grow)*r,v===1?-.002:raise)
      })
      moon(m.black,.006,.002,0);moon(m.cloth,0,.009,0)
      surface(cabin,m.grey,24,5,(u,v)=>{const a=u*Math.PI,r=v===1?1:v*1.2;return on(0)(c+Math.cos(a)*.085*r,.684+Math.sin(a)*.065*r,v===1?0:.013)})
      // Arm rest with a grip.
      const arm=c+(back?-.02:.03)
      surface(cabin,m.gloss,32,14,(u,v)=>{
        const t=u*2-1,a=v*Math.PI*2,r=(1-Math.abs(t)**5*.75),z=arm+t*(back?.16:.21),y=.668+Math.sin(a)*.024*r
        return [s*(doorAt(y,z)-.022*r-Math.cos(a)*.032*r),y+.012*t*t,z]
      })
      const hx=z=>s*(doorAt(.88,z)-.004),hz=c-(back?.17:.27)
      const turn=-s*Math.PI/2
      const cup=group(cabin,hx(hz),.882,hz,0,turn)
      mesh(cup,new T.CylinderGeometry(.034,.034,.008,32),m.gloss,0,0,0,Math.PI/2)
      mesh(cup,new T.CircleGeometry(.028,32),m.black,0,0,.0045)
      block(cup,m.gloss,.015,.046,.012,s*.004,0,.008,.004)
      // Winder on its round boss, with the crank hanging down.
      const wz=c-(back?.17:.27),w=group(cabin,s*(doorAt(.70,wz)-.003),.70,wz,0,turn)
      mesh(w,new T.CylinderGeometry(.078,.08,.007,40),m.grey,0,0,0,Math.PI/2)
      ring(w,m.dark,.0795,.0016,0,0,.003,40)
      mesh(w,new T.CylinderGeometry(.013,.015,.014,24),m.grey,0,.03,.009,Math.PI/2)
      block(w,m.grey,.02,.088,.011,0,-.008,.02,.005)
      mesh(w,new T.CylinderGeometry(.0105,.012,.026,18),m.grey,0,-.047,.034,Math.PI/2)
    }
    // Speaker and pocket at the foot of the front door.
    const o=group(cabin,s*(doorAt(.48,-.47)-.004),.48,-.47,0,-s*Math.PI/2)
    mesh(o,new T.CylinderGeometry(.078,.082,.01,40),m.grey,0,0,0,Math.PI/2)
    for(let i=1;i<6;i++)ring(o,m.black,i*.0125,.0018,0,0,.0055,32)
    block(cabin,m.grey,.035,.1,.46,s*(doorAt(.45,.02)-.012),.452,.02,.012,0,0,s*.08)
    // Lining of the windscreen pillar, over the wide black band of the glass.
    const outer=[[.655,1.045,-.965],[.648,1.105,-.85],[.624,1.165,-.735],[.604,1.21,-.64],[.565,1.29,-.505],[.528,1.35,-.40],[.505,1.395,-.35]]
    const inner=[[.632,1.035,-.985],[.616,1.085,-.892],[.594,1.15,-.775],[.569,1.215,-.665],[.53,1.283,-.55],[.488,1.345,-.468],[.44,1.385,-.42]]
    const a=new T.CatmullRomCurve3(outer.map(p=>new T.Vector3(...p))),b=new T.CatmullRomCurve3(inner.map(p=>new T.Vector3(...p)))
    surface(cabin,m.pillar,8,24,(u,v)=>{
      const p=a.getPoint(v).lerp(b.getPoint(v),u),bow=Math.sin(u*Math.PI)*.012
      const x=p.x-.004-bow,z=p.z+.012+bow
      return [s*x,z>-.5?Math.min(p.y-.004,skin(x,z)):p.y-.004,z]
    })
  }
  // Header rail and the two sun visors, folded up against it.
  surface(cabin,m.light,40,8,(u,v)=>{
    const x=(u*2-1)*.45,e=(x/.555)**2
    const y=1.418-e*.045-.044*v-.006*Math.sin(v*Math.PI),z=-.372-.09*v+e*.008+.004
    return [x,Math.abs(x)>.3?Math.min(y,skin(Math.abs(x),z)):y,z]
  })
  for(const s of [-1,1]){
    block(cabin,m.light,.34,.012,.13,s*.285,1.374,-.385,.006,-.42,0,-s*.06)
    surface(cabin,m.pillar,10,10,(u,v)=>{const x=.445+.105*u,z=-.32-.14*v;return [s*x,skin(x,z)-.003,z]})
    block(cabin,m.dark,.05,.002,.02,s*.285,1.3665,-.385,.001,-.42,0,-s*.06)
  }
  block(cabin,m.light,.1,.014,.07,0,1.418,-.31,.006,.1)
  block(cabin,m.white,.06,.004,.04,0,1.41,-.31,.002,.1)
  // Straps over the doors.
  for(const [s,z] of [[1,-.02],[-1,.68],[1,.68]])tube(cabin,m.light,.007,[[s*.545,1.372,z-.09],[s*.535,1.345,z-.06],[s*.535,1.345,z+.06],[s*.545,1.372,z+.09]],16,8)

  batch(cabin)
  for(const o of cabin.children){
    o.name='interior '+o.material.name
    o.castShadow=o.receiveShadow=true
  }
}

/** Four-spoke wheel with a deep round air bag lid, about its own axis. */
export function aveoWheel(o){
  const skin=new T.MeshStandardMaterial({name:'Car wheel rim',color:0x18191b,roughness:.55})
  const cover=new T.MeshStandardMaterial({name:'Car wheel hub',color:0x202124,roughness:.66,side:T.DoubleSide})
  const seam=new T.MeshStandardMaterial({name:'Car wheel seam',color:0x0c0c0e,roughness:.8})
  const part=group(o)
  mesh(part,new T.TorusGeometry(.1745,.0155,14,72),skin)
  const dome=(material,w,h,z,deep)=>surface(part,material,56,10,(u,v)=>{
    const a=u*Math.PI*2,c=Math.cos(a),s=Math.sin(a),k=(Math.abs(c)**2.7+Math.abs(s)**2.7)**(-1/2.7)
    return [c*k*v*w*(s<0?1+s*.22:1),-.01+s*k*v*h,z+deep*(1-v**6)]
  })
  dome(cover,.086,.076,-.034,.026);dome(seam,.074,.064,-.010,.0035);dome(cover,.0725,.0625,-.010,.0065)
  for(const [angle,wide] of [[.12,.042],[Math.PI-.12,.042],[-1.08,.032],[Math.PI+1.08,.032]]){
    const c=Math.cos(angle),s=Math.sin(angle)
    surface(part,cover,8,14,(u,v)=>{
      const r=.06+.112*v,t=(u*2-1)*(wide*(.62+.5*(2*v-1)**2))/1,lift=-.02+.016*v-.007*(u*2-1)**2
      return [c*r-s*t,-.008*(1-v)+s*r+c*t,lift]
    })
  }
  const mark=bowtie(.036)
  mark.position.set(0,-.008,-.004)
  part.add(mark)
  mesh(part,new T.CylinderGeometry(.036,.044,.12,24),cover,0,0,-.085,Math.PI/2)
  batch(part)
  for(const q of part.children)q.castShadow=q.receiveShadow=true
  return o
}
