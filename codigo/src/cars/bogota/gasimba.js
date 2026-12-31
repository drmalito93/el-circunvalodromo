import * as T from 'three'
import {group,mesh,block,batch,tube,surface,canvasMap,seeded} from '../dacia1300/cabParts.js'
import {finishes,beam,gaiter,knob,pad,pedals,doorCard,belt,seat,visors} from './upholstery.js'
import {common} from './interior.js'
import {glyphs} from './gasimbaLetters.js'
import {fittings} from './fittings.js'
import {chokeSwitch} from './chokeSwitch.js'
import {dieselSmoke} from './dieselSmoke.js'

// The International DuraStar 4300 that delivers "Gasimba", a soft drink that does not
// exist. tools/carros/modelar/gasimba.py draws the truck. Here it gets the sign,
// the paint of the shutters, the lettering, and its cabin: grey dash with the
// clocks under a hood, the black console turned to the driver, the two-spoke
// wheel, the long lever and grey vinyl seats.
const {PI,sin,cos,min,max}=Math
// z of a point that stands x metres behind the front axle.
const HALF=2.755,at=x=>x-HALF
const drawn=()=>typeof document!=='undefined'

// ---- the sign: seven letters that jump on an arc, red in a thick white edge,
// with a crown cap over the I and fizz that climbs out of the last letter.
const jump=[[1.10,0,-3],[.98,.05,2],[1.03,-.02,-3],[.96,.03,1],[1.02,-.03,2],[1.02,.04,-2],[1.12,0,4]]
const SIGN=[...'GASIMBA'].map((ch,i)=>({ch,i})),CAP=700
const spread=SIGN.reduce((a,{ch,i})=>a+glyphs[ch][0]*jump[i][0]*.93,0)
// The soda that spills under the letters: it runs along their arc, breaks like a
// small wave at the right end and drips. Each point is [t along the arc from -1
// to 1, units below the foot of the letters].
const spill=[[-1.02,176],[-.90,118],[-.62,74],[-.30,62],[0,58],[.34,60],[.66,56],[.86,16],[.985,-84],[1.075,-96],[1.130,-20],[1.115,96],[1.035,196],[.93,248],
  [.835,262],[.800,300],[.787,392],[.760,428],[.731,392],[.722,300],[.690,254],[.56,228],[.43,236],[.360,268],[.345,338],[.322,362],[.299,338],[.288,268],[.22,230],[.05,204],
  [-.13,212],[-.205,244],[-.228,330],[-.236,452],[-.264,492],[-.293,452],[-.300,330],[-.325,244],[-.42,206],[-.58,196],[-.655,226],[-.680,284],[-.700,304],[-.722,280],[-.738,226],[-.84,206]]
const drops=[[-.262,612,40],[.760,528,34],[.540,336,30],[-.470,300,26],[-.880,318,28],[1.195,-178,38],[1.215,-60,24],[1.110,-206,22],[.995,330,24]]
/** Draws it `wide` units across, centred on x, y, with y down. */
export function sign(c,x,y,wide,{bend=.11,ground='rgba(4,14,56,.55)',fizz=true,tilt=0}={}){
  const k=wide/(spread+260),run=[]
  let left=-spread/2
  for(const {ch,i} of SIGN){
    const [size,lift,turn]=jump[i],w=glyphs[ch][0]*size*.93,m=left+w/2,t=m/(spread/2)
    run.push({path:new Path2D(glyphs[ch][1]),w:glyphs[ch][0],size,x:m,y:spread*bend*t*t-lift*CAP,turn:turn*PI/180+Math.atan(4*bend*t/2)})
    left+=w
  }
  c.save();c.translate(x,y);c.rotate(tilt);c.scale(k,k);c.translate(0,CAP*.17-spread*bend*.42);c.lineJoin='round'
  const foot=t=>spread*bend*t*t,wet=new Path2D(),low=d=>d>70?70+(d-70)*1.42:d,q=spill.map(([t,d])=>[t*spread/2,foot(t)+low(d)])
  q.forEach((b,i)=>{
    const n=q.length,a=q[(i+n-1)%n],e=q[(i+1)%n],f=q[(i+2)%n]
    if(!i)wet.moveTo(...b)
    wet.bezierCurveTo(b[0]+(e[0]-a[0])/6,b[1]+(e[1]-a[1])/6,e[0]-(f[0]-b[0])/6,e[1]-(f[1]-b[1])/6,...e)
  })
  wet.closePath()
  const drop=drops.map(([t,d,r])=>[t*spread/2,foot(t)+low(d),r*1.15])
  const each=draw=>{for(const l of run){c.save();c.translate(l.x,l.y);c.rotate(l.turn);c.scale(l.size,l.size);c.translate(-l.w/2,0);draw(l);c.restore()}}
  const ball=(X,Y,r,fill)=>{c.fillStyle=fill;c.beginPath();c.arc(X,Y,r,0,7);c.fill()}
  // Fizz: bubbles that leave the last letter and grow lighter.
  const bubbles=fizz?[[.545,-.62,86],[.585,-1.02,60],[.532,-1.22,40],[.60,-.36,46],[.622,-.74,30],[-.548,-.10,58],[-.588,-.40,36],[-.60,.02,26]].map(([a,b,r])=>[a*spread,b*CAP+spread*bend,r]):[]
  const cap=run[3],cx=cap.x-24,cy=cap.y-CAP*1.16
  const crown=r=>{c.beginPath();for(let i=0;i<=84;i++){const a=i/84*2*PI,q=r*(1+.075*cos(a*14));c.lineTo(cx+q*cos(a),cy+q*.74*sin(a))}c.closePath()}
  if(ground){
    c.save();c.translate(34,54);c.strokeStyle=c.fillStyle=ground;c.lineWidth=170
    each(({path})=>c.stroke(path));crown(190);c.fill();for(const [a,b,r] of [...bubbles,...drop])ball(a,b,r+22,ground)
    c.lineWidth=88;c.stroke(wet);c.fill(wet)
    c.restore()
  }
  // The spill first, so that the edge of the letters lies over it.
  c.strokeStyle=c.fillStyle='#fff';c.lineWidth=88;c.stroke(wet);c.fill(wet);for(const [a,b,r] of drop)ball(a,b,r+24,'#fff')
  {
    const deep=c.createLinearGradient(0,-60,0,foot(1)+300)
    deep.addColorStop(0,'#ee3438');deep.addColorStop(.45,'#d41d27');deep.addColorStop(1,'#a50f18')
    c.fillStyle=deep;c.fill(wet)
    c.save();c.clip(wet)
    // Dark along the foot, light that slides over the wave, and gas rising in it.
    c.strokeStyle='rgba(96,4,12,.55)';c.lineWidth=56;c.translate(-12,-26);c.stroke(wet);c.translate(12,26)
    c.fillStyle=deep;c.translate(-14,-30);c.fill(wet);c.translate(14,30)
    c.lineCap='round';c.strokeStyle='rgba(255,216,208,.88)';c.lineWidth=20
    const shine=(from,to,d)=>{c.beginPath();for(let i=0;i<=24;i++){const t=from+(to-from)*i/24;c[i?'lineTo':'moveTo'](t*spread/2,foot(t)+d(t))}c.stroke()}
    shine(-.80,-.42,()=>158);shine(-.34,-.30,()=>150);shine(.46,.80,t=>132-max(0,t-.6)*260);shine(1.0,1.075,t=>-34+(t-1)*200)
    const next=seeded(9)
    for(let i=0;i<46;i++){const t=-.9+1.9*next(),r=7+13*next()**2,X=t*spread/2,Y=foot(t)+110+170*next();c.strokeStyle='rgba(255,196,186,.7)';c.lineWidth=5;c.beginPath();c.arc(X,Y,r,0,7);c.stroke()}
    c.restore()
    for(const [a,b,r] of drop){ball(a,b,r,'#cf1f28');ball(a-r*.32,b-r*.34,r*.26,'#ffe3dc')}
  }
  c.strokeStyle='#fff';c.fillStyle='#fff';c.lineWidth=170
  each(({path})=>c.stroke(path));crown(190);c.fill()
  for(const [a,b,r] of bubbles)ball(a,b,r+20,'#fff')
  // A thin dark red line holds the letter against the white.
  c.strokeStyle='#7d0c13';c.lineWidth=34;each(({path})=>c.stroke(path))
  each(({path,w})=>{
    const g=c.createLinearGradient(0,-CAP,0,0)
    g.addColorStop(0,'#ef3a3c');g.addColorStop(.5,'#da1f28');g.addColorStop(1,'#b3121b')
    c.fillStyle=g;c.fill(path)
    c.save();c.clip(path)
    // Shade along the right and the foot, and a wet shine on the shoulder.
    c.strokeStyle='rgba(98,4,12,.55)';c.lineWidth=70;c.translate(-26,-30);c.stroke(path);c.translate(26,30)
    c.fillStyle=g;c.translate(-30,-36);c.fill(path);c.translate(30,36)
    c.strokeStyle='rgba(255,214,206,.85)';c.lineWidth=30;c.lineCap='round'
    c.beginPath();c.moveTo(w*.14,-CAP*.62);c.quadraticCurveTo(w*.15,-CAP*.86,w*.34,-CAP*.90);c.stroke()
    c.restore()
  })
  c.fillStyle='#7d0c13';crown(160);c.fill();c.fillStyle='#e8313a';crown(146);c.fill()
  c.strokeStyle='#ffd9d2';c.lineWidth=16;c.beginPath();c.ellipse(cx,cy,98,70,0,PI*.95,PI*1.6);c.stroke()
  for(const [a,b,r] of bubbles){ball(a,b,r,'#d5222b');ball(a-r*.32,b-r*.34,r*.26,'#ffe3dc')}
  c.restore()
}

// ---- shutters. Metres on the canvas: x from the left as it is read, y down.
const FROM=at(1.96),TO=at(7.06),LONG=TO-FROM,LOW=.655,HIGH=3.035,TALL=HIGH-LOW
function shutters(s){
  return canvasMap(2048,1024,(c,w,h)=>{
    c.scale(w/LONG,h/TALL)
    // The sign sits towards the tail on both sides.
    const tail=s<0?1:-1,X=LONG/2+tail*.33,Y=TALL*.45
    const g=c.createRadialGradient(X,Y,.1,X,Y,3.3)
    g.addColorStop(0,'#2f7be0');g.addColorStop(.35,'#1b4fb8');g.addColorStop(1,'#12338a')
    c.fillStyle=g;c.fillRect(0,0,LONG,TALL)
    // Light behind the sign, and drops of a cold bottle all over.
    const next=seeded(s<0?31:77)
    for(let i=0;i<15;i++){
      const a=i/15*2*PI+.2*next(),b=.035+.05*next(),ray=c.createRadialGradient(X,Y,.6,X,Y,3.4)
      ray.addColorStop(0,'rgba(130,200,255,.26)');ray.addColorStop(1,'rgba(130,200,255,0)')
      c.fillStyle=ray;c.beginPath();c.moveTo(X,Y);c.lineTo(X+4*cos(a-b),Y+4*sin(a-b));c.lineTo(X+4*cos(a+b),Y+4*sin(a+b));c.closePath();c.fill()
    }
    for(let i=0;i<520;i++){
      const x=next()*LONG,y=next()*TALL,r=.010+.030*next()**2.4
      c.fillStyle='rgba(8,28,92,.34)';c.beginPath();c.ellipse(x+r*.2,y+r*.25,r,r*1.12,0,0,7);c.fill()
      c.fillStyle='rgba(96,156,236,.42)';c.beginPath();c.ellipse(x,y,r*.92,r*1.04,0,0,7);c.fill()
      c.fillStyle='rgba(225,242,255,.62)';c.beginPath();c.ellipse(x-r*.32,y-r*.38,r*.24,r*.30,0,0,7);c.fill()
    }
    sign(c,X,Y,3.62,{tilt:-.075})
  })
}
/** Sorts the shutters by side and lays each picture on its own. */
function paint(groups){
  const whole=groups.carroceria.children.find(o=>o.material.name==='Car techo')
  if(!whole)return
  const {position:p,normal:n}=whole.geometry.attributes,index=whole.geometry.index
  for(const s of [-1,1]){
    const g=new T.BufferGeometry(),points=[],facing=[],uv=[]
    for(let i=0;i<index.count;i+=3){
      if(Math.sign(p.getX(index.getX(i)))!==s)continue
      for(let k=0;k<3;k++){
        const j=index.getX(i+k),z=p.getZ(j)
        points.push(p.getX(j),p.getY(j),z);facing.push(n.getX(j),n.getY(j),n.getZ(j))
        uv.push(s<0?(z-FROM)/LONG:(TO-z)/LONG,(p.getY(j)-LOW)/TALL)
      }
    }
    g.setAttribute('position',new T.Float32BufferAttribute(points,3))
    g.setAttribute('normal',new T.Float32BufferAttribute(facing,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setIndex([...Array(points.length/3).keys()])
    const m=whole.material.clone()
    if(drawn()){m.map=shutters(s);m.map.anisotropy=8}
    else m.color.set(0x173f9c)
    const o=mesh(groups.carroceria,g,m)
    o.name='persiana'
    o.castShadow=o.receiveShadow=true
  }
  groups.carroceria.remove(whole)
}
// ---- signs on flat parts of the truck
function decal(groups,name,wide,tall,px,draw,place,turn){
  const map=drawn()?canvasMap(px,Math.round(px*tall/wide),(c,w,h)=>{c.scale(w/wide,h/tall);draw(c,wide,tall)}):null
  if(map)map.anisotropy=8
  const o=mesh(groups.carroceria,new T.PlaneGeometry(wide,tall),new T.MeshStandardMaterial({name:'Car sign',map,transparent:true,depthWrite:false,roughness:.38,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),...place,0,turn)
  o.name=name
  o.receiveShadow=true
  if(!map)o.visible=false
}
function write(c,text,x,y,wide,tall,fill='#fff'){
  c.save();c.translate(x,y);c.font='900 100px "Arial Black","Liberation Sans",Arial,sans-serif';c.textAlign='left';c.textBaseline='alphabetic'
  const m=c.measureText(text),w=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
  c.scale(wide/w,tall/h);c.fillStyle=fill;c.fillText(text,m.actualBoundingBoxLeft-w/2,m.actualBoundingBoxAscent-h/2);c.restore()
}
function signs(groups,entry){
  const number=entry.number
  for(const s of [-1,1])decal(groups,'letrero puerta',.68,.54,768,(c,w)=>{
    // The plate again on the doors, as the rules for trucks ask.
    c.fillStyle='#f4f4f0';c.beginPath();c.roundRect(.135,.008,.41,.225,.022);c.fill()
    c.strokeStyle='#111';c.lineWidth=.009;c.beginPath();c.roundRect(.147,.020,.386,.201,.016);c.stroke()
    write(c,entry.registration,w/2,.103,.335,.110,'#111');write(c,entry.city??'BOGOTA D.C.',w/2,.192,.17,.024,'#111')
    sign(c,w/2,.392,.56,{ground:null,bend:.05})
  },[s*1.0245,1.295,at(.885)],s*PI/2)
  for(const s of [-1,1])decal(groups,'letrero numero',.15,.055,192,(c,w,h)=>{c.fillStyle='#f4f4f0';c.fillRect(0,0,w,h);write(c,number,w/2,h/2,w*.84,h*.66,'#111')},[s*1.0245,1.52,at(1.325)],s*PI/2)
  // Over the cab, facing the traffic ahead.
  decal(groups,'letrero frente',2.2,.62,1024,(c,w,h)=>{sign(c,w/2,h*.50,1.55,{bend:.04});write(c,number,.17,.13,.24,.075)},[0,2.885,at(1.826)],PI)
  decal(groups,'letrero cola',2.34,2.56,1024,(c,w,h)=>{
    c.strokeStyle='#cf1f2a';c.lineWidth=.045;c.strokeRect(.05,.115,w-.10,h-.24)
    write(c,'TRANSPORTE DE BEBIDAS',w/2,.062,1.0,.042);write(c,number,w-.22,.062,.20,.05)
    sign(c,w/2+.04,.72,1.84,{bend:.09,tilt:-.10})
    write(c,'¿CÓMO CONDUZCO?',.62,1.50,.78,.055);write(c,'SERVICIO AL CLIENTE',.62,1.585,.78,.042)
  },[0,1.945,at(7.1925)],0)
}

// ---- clocks, laid out by the plates of the maker's parts catalogue: revs and
// road speed in the middle under one arch, four small gauges climbing down on
// each side, the strip of warnings above and the amber screen below. Blue scales, square white figures and short orange hands.
/** Outline of the panel: a flat foot, straight sides and one wide arch. */
export function clusterShape(width,height,grow=0){
  const w=width/2+grow,top=height/2+grow,low=-height/2-grow,spring=-height*.34,n=2.9,p=[]
  for(let i=0;i<=40;i++){const a=i/40*PI,c=cos(a);p.push([Math.sign(c)*Math.abs(c)**(2/n)*w,spring+sin(a)**(2/n)*(top-spring)])}
  const r=.020+grow*.6,corner=(x,s)=>{for(let i=0;i<=6;i++){const a=i/6*PI/2;p.push(s<0?[x+r*(1-cos(a)),low+r*(1-sin(a))]:[x-r*(1-sin(a)),low+r*(1-cos(a))])}}
  corner(-w,-1);corner(w,1)
  return new T.Shape(p.map(q=>new T.Vector2(...q)))
}
/** The moulding round it: the same arch, two feet with switches and the bay of the column. */
function podShape(){
  const p=[],n=2.6,w=.2585,spring=-.030,top=.118,low=-.205,bay=.111,roof=-.120
  for(let i=0;i<=44;i++){const a=i/44*PI,c=cos(a);p.push([Math.sign(c)*Math.abs(c)**(2/n)*w,spring+sin(a)**(2/n)*(top-spring)])}
  const round=(x,y,r,from)=>{for(let i=0;i<=5;i++){const a=from+i/5*PI/2;p.push([x+r*cos(a),y+r*sin(a)])}},back=(x,y,r,from)=>{for(let i=0;i<=6;i++){const a=from-i/6*PI/2;p.push([x+r*cos(a),y+r*sin(a)])}}
  round(-w+.018,low+.018,.018,PI);p.push([-bay-.004,low])
  back(-bay+.040,roof-.040,.040,PI);back(bay-.040,roof-.040,.040,PI/2)
  p.push([bay+.004,low]);round(w-.018,low+.018,.018,-PI/2)
  return new T.Shape(p.map(q=>new T.Vector2(...q)))
}
const icons={
  water(c,r){c.fillRect(-r*.07,-r*.5,r*.14,r*.7);c.beginPath();c.arc(0,r*.28,r*.19,0,7);c.fill();c.fillRect(-r*.5,r*.42,r*1,r*.09)},
  oil(c,r){c.beginPath();c.moveTo(-r*.42,-r*.12);c.lineTo(r*.18,-r*.12);c.lineTo(r*.62,-r*.34);c.lineTo(r*.30,r*.28);c.lineTo(-r*.42,r*.28);c.fill();c.fillRect(-r*.2,-r*.32,r*.22,r*.12)},
  volts(c,r){c.fillRect(-r*.48,-r*.16,r*.96,r*.5);c.fillRect(-r*.36,-r*.32,r*.2,r*.12);c.fillRect(r*.16,-r*.32,r*.2,r*.12)},
  fuel(c,r){c.fillRect(-r*.36,-r*.4,r*.46,r*.75);c.fillRect(-r*.44,r*.33,r*.62,r*.1);c.lineWidth=r*.09;c.beginPath();c.moveTo(r*.12,-r*.05);c.lineTo(r*.32,0);c.lineTo(r*.34,r*.28);c.stroke()},
  air(c,r){c.lineWidth=r*.11;c.beginPath();c.arc(0,0,r*.34,0,7);c.stroke();c.beginPath();c.arc(0,0,r*.12,0,7);c.fill()},
  gear(c,r){c.lineWidth=r*.12;c.beginPath();c.arc(0,0,r*.26,0,7);c.stroke();for(let i=0;i<8;i++){c.save();c.rotate(i*PI/4);c.fillRect(-r*.06,-r*.46,r*.12,r*.16);c.restore()}}
}
// Each small gauge: place, radius, name, scale, where the hand rests, picture.
const gauges=[
  [-.1436,.0287,.0254,'WATER',['40','80','120'],.52,'water'],[-.1964,-.0035,.0254,'OIL °C',['40','90','150'],.46,'oil'],
  [-.1401,-.0311,.0254,'OIL PSI',['0','50','100'],.55,'oil'],[-.1928,-.0639,.0254,'TRANS',['40','90','150'],.40,'gear'],
  [.1436,.0287,.0254,'FUEL',['E','½','F'],.72,'fuel'],[.1964,-.0035,.0254,'VOLTS',['8','13','18'],.60,'volts'],
  [.1401,-.0311,.0254,'AIR 1',['0','75','150'],.80,'air'],[.1928,-.0639,.0254,'AIR 2',['0','75','150'],.82,'air']
]
export function gasimbaDials({width,height,top,sweep,revs,dials:[rev,road]},redline){
  const px=2048/width
  return canvasMap(2048,Math.round(height*px),(c,w,h)=>{
    const X=x=>w/2+x*px,Y=y=>h/2-y*px,ink='#f2f5f7',blue='#2f9fe6'
    const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#35373b');g.addColorStop(1,'#2a2c2f')
    c.fillStyle=g;c.fillRect(0,0,w,h);c.textAlign='center';c.textBaseline='middle'
    // Square figures, wider than they are tall.
    const say=(text,x,y,size,fill=ink,wide=1.22)=>{c.save();c.translate(x,y);c.scale(wide,1);c.fillStyle=fill;c.font=`bold ${size}px "Eurostile Extended","Microgramma","Arial",sans-serif`;c.fillText(text,0,0);c.restore()}
    // The strip of warnings under the arch, dark until one of them lights.
    const curve=(x0,x1,y0,lift)=>{c.moveTo(X(x0),Y(y0));c.quadraticCurveTo(X((x0+x1)/2),Y(y0+lift),X(x1),Y(y0))}
    c.fillStyle='#17181a';c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=px*.0008
    c.beginPath();curve(-.117,.117,.0715,.036);c.lineTo(X(.110),Y(.0535));c.quadraticCurveTo(X(0),Y(.0725),X(-.110),Y(.0535));c.closePath();c.fill();c.stroke()
    c.beginPath();c.moveTo(X(-.027),Y(.066));c.lineTo(X(.027),Y(.066));c.quadraticCurveTo(X(.010),Y(.052),X(.005),Y(.028));c.lineTo(X(-.005),Y(.028));c.quadraticCurveTo(X(-.010),Y(.052),X(-.027),Y(.066));c.fill();c.stroke()
    ;[['WATER IN','FUEL'],['FUEL','FILTER'],['CHECK','ENGINE'],['STOP','ENGINE'],['BRAKE','PRESSURE'],['PARK','BRAKE'],['WAIT TO','START'],['CHECK','TRANS'],['WASHER','FLUID']].forEach((words,i)=>{
      const x=-.088+.022*i,y=.0835-1.05*x*x-.0035
      words.forEach((t,k)=>say(t,X(x),Y(y-.0042*k),px*.0030,['#8a6a22','#8a6a22','#8a6a22','#8c2a22','#c8382c','#c8382c','#8a6a22','#8a6a22','#6f7478'][i],1.05))
    })
    for(const s of [-1,1]){c.save();c.translate(X(s*.1055),Y(.0625));c.scale(s,1);c.fillStyle='#1f5a2c';c.beginPath();c.moveTo(px*.0055,0);c.lineTo(0,-px*.004);c.lineTo(0,-px*.0018);c.lineTo(-px*.005,-px*.0018);c.lineTo(-px*.005,px*.0018);c.lineTo(0,px*.0018);c.lineTo(0,px*.004);c.fill();c.restore()}
    const face=(x,y,r)=>{
      c.save();c.translate(X(x),Y(y));const R=r*px
      const rim=c.createLinearGradient(0,-R*1.14,0,R*1.14);rim.addColorStop(0,'#0b0c0d');rim.addColorStop(.75,'#191b1d');rim.addColorStop(1,'#7b8085')
      c.fillStyle=rim;c.beginPath();c.arc(0,0,R*1.13,0,7);c.fill()
      c.fillStyle='#0c0d0f';c.beginPath();c.arc(0,0,R*1.06,0,7);c.fill()
      return R
    }
    const arc=(R,wide,at,from,to,tone)=>{c.strokeStyle=tone;c.lineWidth=R*wide;c.beginPath();c.arc(0,0,R*at,from-PI/2,to-PI/2);c.stroke()}
    const large=([x,y,r],most,big,small,label,inner,unit,hot)=>{
      const R=face(x,y,r),turn=t=>sweep*(2*t-1)*PI
      arc(R,.11,.955,turn(0),turn(1),blue)
      if(hot<1)arc(R,.11,.955,turn(hot),turn(1),'#e0301e')
      // The scale is cut into the blue band.
      for(let v=0;v<=most+1e-6;v+=small){
        const main=Math.abs(v/big-Math.round(v/big))<1e-6,a=turn(v/most)
        c.save();c.rotate(a);c.fillStyle=main?ink:'#0c0d0f';c.fillRect(-R*(main?.017:.008),-R*1.01,R*(main?.034:.016),R*(main?.17:.10));c.restore()
        if(main)say(label(v),sin(a)*R*.70,-cos(a)*R*.70,R*.185)
      }
      if(inner){
        arc(R,.012,.47,turn(0),turn(1),'#aab2b8')
        for(let m=20;m*1.609<most;m+=20){const a=turn(m*1.609/most);say(m,sin(a)*R*.385,-cos(a)*R*.385,R*.085,'#c9d0d5',1.1)}
      }
      unit.forEach((t,i)=>say(t,0,R*(.60+.19*i),R*(i?.135:.10),'#e4e9ec'))
      c.restore()
    }
    large(rev,revs,500,100,v=>v/100,false,['X100','RPM'],redline/revs)
    large(road,top,20,10,v=>v,true,['mph','km/h'],1)
    for(const [x,y,r,name,scale,t,icon] of gauges){
      const R=face(x,y,r),turn=q=>(-.62+1.02*q)*PI
      arc(R,.09,.94,turn(0),turn(1),blue)
      if(icon==='volts')arc(R,.09,.94,turn(.86),turn(1),'#e8b21e')
      for(let i=0;i<9;i++){c.save();c.rotate(turn(i/8));c.fillStyle=ink;c.fillRect(-R*.025,-R*.99,R*.05,R*(i%4?.13:.24));c.restore()}
      scale.forEach((v,i)=>{const a=turn(i/2);say(v,sin(a)*R*.56,-cos(a)*R*.56,R*.25)})
      c.save();c.translate(R*.10,R*.36);c.fillStyle=c.strokeStyle='#dfe5e8';icons[icon](c,R*.34);c.restore()
      say(name,R*.04,R*.74,R*.21,'#dfe5e8',1.1)
      c.save();c.rotate(turn(t));c.fillStyle='#ff5a30';c.beginPath();c.moveTo(-R*.055,R*.16);c.lineTo(R*.055,R*.16);c.lineTo(R*.025,-R*.80);c.lineTo(-R*.025,-R*.80);c.fill();c.restore()
      c.fillStyle='#1c1d20';c.beginPath();c.arc(0,0,R*.15,0,7);c.fill()
      c.restore()
    }
    // Amber screen, between two blocks of four telltales.
    const [sx,sy,sw,sh]=[0,-.0515,.076,.031]
    c.fillStyle='#0a0a0a';c.beginPath();c.roundRect(X(sx-sw/2)-px*.002,Y(sy+sh/2)-px*.002,sw*px+px*.004,sh*px+px*.004,px*.003);c.fill()
    const lit=c.createLinearGradient(0,Y(sy+sh/2),0,Y(sy-sh/2));lit.addColorStop(0,'#ffb020');lit.addColorStop(1,'#f09208')
    c.fillStyle=lit;c.fillRect(X(sx-sw/2),Y(sy+sh/2),sw*px,sh*px)
    c.fillStyle='#3d2200';c.font=`bold ${.0086*px}px "Courier New",monospace`;c.textAlign='left'
    c.fillText('184306.5 km',X(sx-sw/2+.004),Y(sy+.0075));c.fillText('10:42  18°C',X(sx-sw/2+.004),Y(sy-.0065));c.textAlign='center'
    for(const [x,words] of [[-.0665,['IDLE','PTO','RETARD','CRUISE']],[.0665,['AXLE','DIFF','LOCK','NEUTRAL']]]){
      c.fillStyle='#0b0c0d';c.beginPath();c.roundRect(X(x-.0205),Y(sy+.0145),.041*px,.029*px,px*.002);c.fill()
      words.forEach((t,i)=>{const a=x+(i%2?.0098:-.0098),b=sy+(i<2?.0068:-.0068);c.fillStyle='#1d1f22';c.fillRect(X(a-.0090),Y(b+.0058),.018*px,.0116*px);say(t,X(a),Y(b),px*.0029,'#7f858a',1.05)})
    }
    c.fillStyle='#0d0e10';c.beginPath();c.arc(X(.1436),Y(-.0800),px*.0055,0,7);c.fill();c.fillStyle='#3a3d41';c.beginPath();c.arc(X(.1436),Y(-.0800),px*.0034,0,7);c.fill()
  })
}
// ---- cabin
const FLOOR=1.015
function dash(o,m){
  // One long shelf of grey plastic that swells over the clocks.
  const skin=[[-2.41,1.60],[-2.38,1.700,.02],[-2.20,1.722,.05],[-2.055,1.712,.05],[-2.030,1.62,.04],[-2.045,1.50,.03],[-2.12,1.44]]
  beam(o,m.dash,skin,-.985,.985,{tuck:[-2.10,-2.95]})
  beam(o,m.lower,[[-2.10,1.47],[-2.035,1.445,.02],[-2.06,1.30,.05],[-2.20,1.22]],-.97,.97)
  block(o,m.wall,1.94,.70,.02,0,1.35,-2.33,.004)
  // Hood of the clocks, with the plain grey moulding round it.
  const {at:[bx,by,bz],width,height,tilt}=fittings.gasimba.dials
  const shell=new T.ExtrudeGeometry(Object.assign(podShape(),{holes:[clusterShape(width,height,.001)]}),{depth:.15,steps:4,bevelEnabled:true,bevelSize:.009,bevelThickness:.012,bevelSegments:4,curveSegments:4})
  const lip=shell.attributes.position
  // The brow comes out over the clocks; the foot stays back.
  for(let i=0;i<lip.count;i++)lip.setZ(i,lip.getZ(i)-.045+max(-.075,lip.getY(i)*.45-.043)*max(0,lip.getZ(i)/.15))
  shell.computeVertexNormals()
  mesh(o,shell,m.dash,bx,by,bz,tilt)
  block(o,m.dash,.52,.20,.10,-.5,1.600,-2.110,.03,-.18)
  // A plate of rocker switches in each foot: lamps, dimmer and work light on the left.
  const feet=group(o,bx,by,bz,tilt),rocker=(on,x,y,z,tone)=>{block(on,m.hollow,.0235,.0475,.004,x,y,z,.003);block(on,m.rubber,.0195,.0425,.013,x,y,z+.003,.004,.10);block(on,tone,.009,.0032,.003,x,y+.013,z+.0095,.001)}
  for(const [x,n] of [[-.183,3],[.183,2]]){
    block(feet,m.black,.100,.062,.006,x,-.162,.044,.005)
    for(let i=0;i<n;i++)rocker(feet,x+(i-(n-1)/2)*(n>2?.0285:.052),-.162,.0475,i?m.ivory:m.amber)
  }
  // Vents: tall ones beside the clocks and at both ends.
  const vent=(x,y,z,w,h,turn=0)=>{
    const v=group(o,x,y,z,-.12,turn)
    block(v,m.dash,w+.022,h+.022,.018,0,0,-.004,.008);block(v,m.black,w,h,.006,0,0,.0035,.002)
    const n=Math.round(h/.0125)
    for(let i=0;i<n;i++)block(v,m.lower,w,.0045,.012,0,h*((i+.5)/n-.5),.006,.001,.5)
    block(v,m.lower,.004,h,.006,0,0,.012,.001)
  }
  vent(-.858,1.605,-2.018,.070,.135,.10);vent(.925,1.625,-2.024,.045,.125,-.10)
  // The console: a raised block whose flanks turn away, each with a tall vent.
  const p=group(o,.165,1.572,-1.998,-.10,-.10),[W,H]=[.430,.330]
  block(p,m.dash,.500,.392,.090,0,.002,-.037,.034)
  for(const [s,wide,turn,z] of [[-1,.125,-.30,.022],[1,.105,.42,-.028]]){
    const f=group(p,s*(.243+wide*.42),0,z,0,turn)
    block(f,m.dash,wide,.386,.085,0,.002,-.036,.030)
    const tall=.165,w=.052,y=s<0?.070:.050
    block(f,m.lower,w+.016,tall+.016,.010,0,y,.004,.006);block(f,m.hollow,w,tall,.006,0,y,.0075,.002)
    for(let i=0;i<4;i++)block(f,m.lower,.0042,tall,.008,(i-1.5)*.0135,y,.012,.001)
    for(let i=0;i<3;i++)block(f,m.lower,w,.0038,.006,0,y+(i-1)*.046,.011,.001)
    block(f,m.black,.020,.012,.012,0,y,.018,.003)
    // On the driver's side the lock of the key sits under the vent.
    if(s<0){
      block(f,m.lower,.060,.074,.008,0,-.085,.004,.012)
      mesh(f,new T.CylinderGeometry(.0165,.018,.012,28),m.black,0,-.085,.012,PI/2);mesh(f,new T.CylinderGeometry(.0105,.0105,.010,24),m.metal,0,-.085,.018,PI/2)
      block(f,m.metal,.0035,.014,.026,0,-.085,.032,.001);block(f,m.black,.006,.026,.022,0,-.088,.052,.003)
    }
  }
  block(p,m.black,W,H,.012,0,0,.012,.014)
  // Joints of the plates that hold each instrument.
  for(const [x,y,w,h] of [[-.1075,.120,.190,.064],[-.1075,.050,.190,.062],[-.1075,-.026,.190,.064],[-.1075,-.099,.190,.064],[.108,-.073,.188,.150]]){block(p,m.rubber,w,h,.003,x,y,.0185,.004);block(p,m.black,w-.005,h-.005,.004,x,y,.0190,.003)}
  // Heater: fan, temperature from blue to red, and where the air goes.
  for(let i=0;i<3;i++){
    const x=-.1645+.057*i,y=.118
    mesh(p,new T.CylinderGeometry(.0205,.0215,.006,32),m.rubber,x,y,.0215,PI/2);mesh(p,new T.CylinderGeometry(.0150,.0165,.013,28),m.black,x,y,.029,PI/2)
    block(p,m.black,.0075,.031,.012,x,y,.0385,.003,0,0,[.6,-.2,-.9][i]);block(p,m.ivory,.0016,.010,.001,x+sin(-[.6,-.2,-.9][i])*.0095,y+cos([.6,-.2,-.9][i])*.0095,.0448,0,0,0,[.6,-.2,-.9][i])
    for(let k=0;k<7;k++){const a=(k-3)*.42;block(p,i===1?(k<3?m.scale:k>3?m.hot:m.ivory):m.ivory,.0018,.0042,.001,x+sin(a)*.0245,y+cos(a)*.0245,.0216,0,0,0,-a)}
  }
  // Radio: display, keys, a knob at the left.
  block(p,m.rubber,.180,.052,.012,-.1075,.050,.022,.004);block(p,m.lcd,.066,.018,.003,-.108,.057,.029,.001)
  knob(p,m.black,m.metal,-.180,.055,.027,.0095,.012)
  for(let i=0;i<6;i++)block(p,m.black,.015,.007,.005,-.158+.019*i,.034,.029,.001)
  for(let r=0;r<2;r++)for(let i=0;i<3;i++)block(p,m.black,.0105,.0085,.005,-.058+.014*i,.063-.012*r,.029,.001)
  // Two rows of rocker switches.
  for(let r=0;r<2;r++)for(let i=0;i<6;i++)rocker(p,-.180+.029*i,-.026-.073*r,.0205,r*6+i<8&&i%3===0?m.amber:m.ivory)
  // Deep tray on the right.
  block(p,m.hollow,.182,.118,.004,.108,.084,.019,.004)
  for(const [w,h,x,y] of [[.192,.007,.108,.1455],[.192,.007,.108,.0235],[.007,.128,.0155,.0845],[.007,.128,.2005,.0845]])block(p,m.rubber,w,h,.016,x,y,.022,.002)
  // Yellow valve of the brake over the red one, in their own slot.
  block(p,m.hollow,.050,.128,.003,.044,-.073,.021,.020)
  const valve=(x,y,tone,sides,r)=>{mesh(p,new T.CylinderGeometry(.0075,.0075,.036,14),m.metal,x,y,.034,PI/2);mesh(p,new T.CylinderGeometry(r,r*1.08,.014,sides),tone,x,y,.056,PI/2,sides===4?PI/4:PI/8)}
  valve(.044,-.040,m.yellow,4,.0245);valve(.044,-.104,m.red,8,.0215)
  // Air gauge, lighter and the lamp between them.
  mesh(p,new T.CylinderGeometry(.0245,.0255,.010,32),m.metal,.158,-.040,.022,PI/2);mesh(p,new T.CylinderGeometry(.0215,.0215,.003,32),m.hollow,.158,-.040,.0275,PI/2)
  for(let k=0;k<9;k++){const a=(k-4)*.55;block(p,m.ivory,.0014,.0045,.001,.158+sin(a)*.0175,-.040+cos(a)*.0175,.0295,0,0,0,-a)}
  block(p,m.amber,.0016,.017,.001,.1615,-.034,.0300,0,0,0,-.55)
  knob(p,m.red,m.hollow,.105,-.034,.022,.0080,.016)
  mesh(p,new T.CylinderGeometry(.0145,.0145,.010,24),m.metal,.108,-.104,.022,PI/2);mesh(p,new T.CylinderGeometry(.0110,.0110,.003,24),m.hollow,.108,-.104,.028,PI/2)
  // The top shelf breathes on to the screen through two long ovals.
  for(const x of [-.46,.40]){const g=mesh(o,new T.TorusGeometry(.090,.0045,6,44),m.lower,x,1.7135,-2.235,PI/2+.07);g.scale.set(1.6,.52,1);for(let i=0;i<7;i++)block(o,m.black,.0045,.003,.075*Math.sqrt(1-((i-3)/3.6)**2),x+(i-3)*.036,1.7125,-2.235,0,-.07)}
  // Cup holders that slide out under it, and ash tray.
  const cups=group(o,.27,1.372,-1.940)
  block(cups,m.wall,.235,.030,.155,0,0,0,.014)
  for(const s of [-1,1]){mesh(cups,new T.CylinderGeometry(.042,.036,.050,28,1,true),m.wall,s*.055,-.010,.005);mesh(cups,new T.TorusGeometry(.042,.004,8,30),m.black,s*.055,.0155,.005,PI/2);mesh(cups,new T.CylinderGeometry(.040,.040,.002,28),m.hollow,s*.055,.0152,.005)}
  // The pad before the passenger with the maker's diamond, over the glove box.
  const right=group(o,.722,1.640,-2.016,-.10)
  pad(right,m.dash,[.345,.080,.290],{r:.034,crown:.014},0,-.050,-.012,PI/2)
  for(const s of [-1,1])tube(right,m.lower,.0020,[[s*.160,.026,.026],[s*.090,.026,.0365],[s*.036,.022,.0405],[0,-.012,.0425]],16,6)
  for(const [r0,r1] of [[.024,.032],[0,.013]])mesh(right,new T.RingGeometry(r0,r1,4,1),m.lower,0,.026,.0435).scale.set(.86,1,1)
  block(o,m.wall,.40,.130,.030,.722,1.385,-2.040,.014,.22);block(o,m.black,.075,.018,.012,.722,1.425,-2.018,.004,.22)
}
function driver(o,m){
  block(o,m.floor,1.96,.03,1.34,0,FLOOR-.015,at(1.05),.004)
  for(let i=0;i<9;i++)block(o,m.black,.62,.005,.010,-.5,FLOOR+.002,at(.72)+i*.045,.001)
  pedals(o,m,-.5,1.18,-2.16)
  // Broad black shroud of the column, and its stalks.
  tube(o,m.black,.044,[[-.5,1.660,-1.885],[-.5,1.56,-1.985],[-.5,1.38,-2.12]],8,18)
  block(o,m.black,.115,.080,.13,-.5,1.590,-1.945,.030,.72)
  tube(o,m.black,.0085,[[-.55,1.612,-1.925],[-.665,1.640,-1.915]],1,10);mesh(o,new T.CylinderGeometry(.0135,.0135,.045,16),m.black,-.685,1.643,-1.912,0,0,PI/2)
  tube(o,m.black,.0065,[[-.45,1.608,-1.925],[-.380,1.632,-1.912]],1,8)
}
function lever(groups,m,{knob:[kx,ky,kz],stick:[x,y,z]}){
  const o=groups.palanca=group(groups.interior,x,y,z),end=[kx-x,ky-y,kz-z],on=t=>end.map((v,i)=>v*t+(i===2?.03*sin(t*PI):0))
  o.name='palanca'
  const parts=group(o)
  tube(parts,m.black,.0125,[[0,-.03,0],on(.35),on(.80)],14,14)
  // Moulded grip, wider at the top, with the pattern of the gears on it.
  tube(parts,m.black,.0190,[on(.70),on(.80),on(.93)],10,16)
  mesh(parts,new T.SphereGeometry(.0275,24,16),m.grip,...end).scale.set(1.05,1.0,1.35)
  mesh(parts,new T.CylinderGeometry(.013,.013,.002,20),m.ivory,end[0],end[1]+.0272,end[2])
  tube(parts,m.black,.0045,[on(.74),on(.58).map((v,i)=>v+(i===0?.018:0)),on(.36)],10,8)
  batch(parts)
}
export function gasimbaCabin(groups,make,entry,spec){
  paint(groups)
  signs(groups,entry)
  const m=finishes({...common(),dash:{color:0x8e8d87,roughness:.78},lower:{color:0x77766f,roughness:.8},wall:{color:0x3b3c3d,roughness:.9},floor:{color:0x1a1a1b,roughness:.95},
    vinyl:{color:0x5e6062,roughness:.5},cloth:{color:0x67696b,roughness:.48},roof:{color:0x9a9994,roughness:.95},grip:{color:0x6d6f70,roughness:.5},ivory:{color:0xe6dfc8,roughness:.5},
    hollow:{color:0x060607,roughness:.9},yellow:{color:0xe3c64c,roughness:.5},red:{color:0xc41d24,roughness:.45},
    lcd:{color:0x9fc7a2,emissive:0x7fd28a,emissiveIntensity:.35,roughness:.4},hot:{color:0xc8392e,roughness:.5},scale:{color:0x4a7fd0,emissive:0x2a5fd0,emissiveIntensity:.3},amber:{color:0xff9a1c,emissive:0xff7a00,emissiveIntensity:.6}})
  const card={...m,vinyl:m.dash,cloth:m.lower}
  const o=group(groups.interior)
  dash(o,m)
  driver(o,m)
  // High-backed seat for the driver and a bench for two helpers.
  block(o,m.wall,.40,.16,.42,-.5,FLOOR+.08,-1.50,.02)
  seat(o,m,{x:-.5,z:-1.50,y:1.265,wide:.54,back:.80,lean:.10,bolster:.028,channels:3})
  block(o,m.wall,.86,.17,.40,.36,FLOOR+.085,-1.50,.02)
  const bench=seat(o,m,{x:.36,z:-1.50,y:1.265,wide:.96,back:.58,lean:.10,bolster:.012,channels:6}),head=group(bench,0,.045,.235,.10)
  for(const s of [-1,1])pad(head,m.vinyl,[.27,.19,.10],{r:.040,crown:.006},s*.235,.655,.004)
  // Console over the screen, with its two reading lamps.
  block(o,m.roof,.36,.050,.26,0,2.395,-1.80,.018);for(const s of [-1,1])block(o,m.ivory,.075,.006,.050,s*.095,2.369,-1.78,.002)
  for(const s of [-1,1]){
    doorCard(o,card,{s,x:.985,top:1.575,low:1.03,from:-2.21,to:-1.335,lean:.02,strip:false,insert:m.dash,speaker:false})
    // Pressed into the card, a long drop round the handle and the crescent of the pocket.
    const on=(y,out)=>s*(.985-out-.02*(y-1.03)/.545-.012*sin(PI*(y-1.03)/.545))
    for(const [points,tone] of [[[[-2.09,1.405],[-1.94,1.440],[-1.72,1.515],[-1.52,1.545],[-1.415,1.515],[-1.405,1.440],[-1.50,1.405],[-1.80,1.392]],m.lower],[[[-2.12,1.085],[-1.76,1.075],[-1.44,1.080],[-1.395,1.150],[-1.410,1.265],[-1.500,1.235],[-1.70,1.180],[-1.93,1.180],[-2.10,1.205]],m.wall]]){
      const line=new T.CatmullRomCurve3(points.map(([z,y])=>new T.Vector3(on(y,.010),y,z)),true)
      const g=new T.TubeGeometry(line,70,.0065,6,true);mesh(o,g,m.lower)
      const flat=line.getPoints(48).map(q=>[q.z,q.y]),face=surface(o,tone,48,1,(u,v,i,j)=>{const [z,y]=flat[i%48],cz=-1.72,cy=flat.reduce((a,q)=>a+q[1],0)/49,k=j?1:0;const Y=cy+(y-cy)*k,Z=cz+(z-cz)*k;return [on(Y,.0085),Y,Z]})
      face.material=Object.assign(tone.clone(),{side:T.DoubleSide})
    }
    belt(o,m,s,[.955,.90],1.20,2.16,-1.245)
    // Kick panel in the corner of the footwell, and the sill between floor and door.
    block(o,m.wall,.03,.74,.52,s*.868,1.33,-2.225,.004,0,-s*.62);block(o,m.wall,.07,.09,1.10,s*.965,1.035,-1.70,.012);block(o,m.wall,.10,.66,.14,s*.945,1.31,-2.27,.01)
    // Grab bar on the pillar.
    tube(o,m.black,.012,[[s*.905,1.80,-2.14],[s*.865,1.86,-2.10],[s*.835,2.02,-2.03],[s*.850,2.08,-2.02]],14,10)
  }
  visors(o,m,{x:.44,y:2.325,z:-1.92,wide:.50,tilt:.25})
  gaiter(o,m,spec.stick[0],FLOOR+.002,spec.stick[2],.085,.08)
  batch(o)
  // The cab is round at its front corners: nothing of the dash may stand out.
  const limit=z=>{const t=min(1,max(0,(.675-(z+HALF))/.34));return max(.30,(1-t**2.55)**(1/2.55)*1.018-.040)}
  for(const {geometry:{attributes:{position:p}}} of o.children)for(let i=0;i<p.count;i++){
    const y=p.getY(i),z=p.getZ(i)
    if(z<-2.05&&y>1.02&&y<1.8)p.setX(i,max(-limit(z),min(limit(z),p.getX(i))))
  }
  for(const part of o.children){
    part.name='interior '+part.material.name
    part.castShadow=part.receiveShadow=true
  }
  chokeSwitch(groups.interior,[-.212,1.700,-2.018],-.15,.05)
  lever(groups,m,spec)
}

/** Marker lamps along the body, for the outside only. */
export function gasimbaEquip(shell){
  const smoke=dieselSmoke(shell,[1.035,3.40,at(1.965)],2700,{pull:0}),lamps=new Set()
  shell.traverse(o=>{if(o.material?.name==='Car direccional')lamps.add(o.material)})
  return (view,lit)=>{
    smoke(view)
    for(const m of lamps)m.emissiveIntensity=.10+1.5*min(1,lit)
  }
}
/** Twin tyres behind. The outer rim there is dished, not domed. */
export function gasimbaTwin(rolling,wheel){
  const inner=wheel.clone()
  inner.position.x-=.325
  rolling.add(inner)
  const rims=[...rolling.children].filter(o=>o.material?.name==='Car rin'),steel=rims.reduce((a,o)=>max(a?.material.color.r??0,0)>=o.material.color.r?a:o,null)?.material
  if(!steel)return
  for(const o of rims)o.visible=false
  const skin=dished??=Object.assign(steel.clone(),{side:T.DoubleSide}),dark=hole??=new T.MeshStandardMaterial({name:'Car rin',color:0x141415,roughness:.7})
  const lathe=(points,material)=>{const o=mesh(rolling,new T.LatheGeometry(points.map(([r,x])=>new T.Vector2(r,x)),56).rotateZ(-PI/2),material);o.castShadow=o.receiveShadow=true}
  lathe([[.288,-.12],[.274,-.07],[.262,-.02],[.268,.08],[.280,.112],[.294,.126],[.301,.118]],skin)
  lathe([[.264,-.020],[.250,-.052],[.226,-.070],[.190,-.076],[.112,-.078]],skin)
  lathe([[.112,-.080],[.108,.020],[.100,.052],[.080,.062],[0,.066]],dark)
  for(let i=0;i<10;i++){
    const a=i*PI/5,b=a+PI/10
    mesh(rolling,new T.CircleGeometry(.024,18),dark,-.0675,cos(a)*.212,sin(a)*.212,0,PI/2)
    mesh(rolling,new T.CylinderGeometry(.013,.017,.036,8),dark,-.060,cos(b)*.143,sin(b)*.143,0,0,PI/2)
  }
}
let dished=null,hole=null
