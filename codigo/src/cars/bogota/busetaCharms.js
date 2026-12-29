import * as T from 'three'
import {group,mesh,block,batch,tube,surface,canvasMap,seeded} from '../dacia1300/cabParts.js'
import {dangle} from './dice.js'

// What the drivers of the busetas hang and stick everywhere: a valance with
// tassels in the back window, a cheeky sticker, a holy card, the Divino Niño,
// a rosary and dice under the mirror, the tray of notes, the tubes of coins and
// the notices to the passengers. All of it is drawn for this game.
const {PI,sin,cos}=Math
const drawn=(w,h,draw)=>typeof document==='undefined'?null:Object.assign(canvasMap(w,h,draw),{anisotropy:8})
const paint=(name,color,extra)=>new T.MeshStandardMaterial({name:'Charm '+name,color,roughness:.7,...extra})
const shade=o=>{o.traverse(p=>{if(p.isMesh)p.castShadow=p.receiveShadow=true});return o}
/** A printed card or notice: a drawing in front, plain paper behind. */
function print(parent,wide,tall,draw,at,[rx=0,ry=0,rz=0]=[],px=1500,glow=.05){
  const o=group(parent,...at)
  o.rotation.set(rx,ry,rz)
  const map=drawn(Math.round(wide*px),Math.round(tall*px),draw)
  mesh(o,new T.PlaneGeometry(wide,tall),paint('print',0xffffff,{map,roughness:.45,emissive:0xffffff,emissiveMap:map,emissiveIntensity:map?glow:0}),0,0,.0012)
  mesh(o,new T.PlaneGeometry(wide,tall),paint('paper',0xe9e4d6),0,0,-.0004,0,PI)
  return o
}

/** Red velvet with gold braid and pompoms, along the top of the back window.
 * `wall` gives the points of the body and `end` is the middle of the tail. */
export function valance(parent,wall,end,top){
  const o=group(parent),reach=.96,tall=.135
  o.name='cortinilla'
  const red=paint('velvet',0xa30f1a,{roughness:.95,side:T.DoubleSide}),gold=paint('braid',0xe0a92a,{roughness:.55,metalness:.25,side:T.DoubleSide})
  const balls=[0xd3202b,0xf2c21b,0x1d9446].map((c,i)=>paint('pompom '+i,c,{roughness:1}))
  const at=(t,y,out=0)=>{
    // One run from corner to corner across the middle of the tail.
    const s=t<0?-1:1,u=end-Math.abs(t)
    return wall(u,y,s,-.050+.009*sin(t*58)*Math.min(1,(top-y)/.05)+out)
  }
  surface(o,red,150,5,(a,b)=>at((a*2-1)*reach,top-tall*b))
  for(const face of [-.003,.003])surface(o,gold,150,1,(a,b)=>at((a*2-1)*reach,top-tall+.020*(1-b)-.004,face))
  const n=36,step=2*reach/n
  for(let i=0;i<n;i++){
    const t=-reach+(i+.5)*step,low=at(t,top-tall-.034)
    for(const d of [-1,1])tube(o,gold,.0016,[at(t+d*step*.46,top-tall),low],1,4)
    mesh(o,new T.IcosahedronGeometry(.0135,1),balls[i%4===1?1:i%4===3?2:0],low[0],low[1]-.010,low[2])
  }
  batch(o)
}

// A cartoon fellow with two thin hairs and a red jumper, seen from behind, who waters the
// glass and looks back with a sly grin. White vinyl with black lines,
// y down, 600 by 700.
function rascal(c,w,h){
  c.scale(w/600,h/700);c.lineJoin=c.lineCap='round'
  const line=(width=10)=>{c.lineWidth=width;c.strokeStyle='#15161a';c.stroke()}
  const shape=(fill,draw,width)=>{c.beginPath();draw();c.fillStyle=fill;c.fill();line(width)}
  const fade=(x0,y0,x1,y1,...tones)=>{const g=c.createLinearGradient(x0,y0,x1,y1);tones.forEach((t,i)=>g.addColorStop(i/(tones.length-1),t));return g}
  const skin=fade(120,90,330,330,'#f3c197','#e5a678','#cb8558')
  const pieces=()=>{
    // stream and puddle
    c.beginPath();c.moveTo(306,478);c.bezierCurveTo(385,400,470,446,492,626);c.lineWidth=20;c.strokeStyle='#15161a';c.stroke();c.lineWidth=10;c.strokeStyle='#f6d21f';c.stroke()
    shape('#f6d21f',()=>c.ellipse(488,646,82,17,0,0,7),8)
    for(const [x,y] of [[438,594],[540,588],[556,618]])shape('#f6d21f',()=>c.ellipse(x,y,7,10,.3,0,7),6)
    // grey trousers, wider at the hem, and white shoes
    for(const [l,r,a,b] of [[136,222,112,206],[214,302,232,330]])shape(fade(a,0,b,0,'#34383f','#5b616b','#3a3e46'),()=>{c.moveTo(l,480);c.lineTo(r,480);c.quadraticCurveTo(r+(l<200?-6:14),560,b,626);c.lineTo(a,626);c.quadraticCurveTo(l-(l<200?6:-6),560,l,480)})
    for(const [heel,toe] of [[208,66],[230,376]])shape('#f1efe8',()=>{c.moveTo(heel,656);c.quadraticCurveTo(heel,612,(heel*2+toe)/3,612);c.quadraticCurveTo(toe,630,toe,656);c.closePath()},6)
    // arms bent to the front, then the long striped jumper over them
    const cloth=fade(110,0,330,0,'#8f1016','#d0202a','#98131a')
    for(const s of [-1,1])shape(cloth,()=>{c.moveTo(218+s*52,338);c.bezierCurveTo(218+s*112,356,218+s*136,420,218+s*112,452);c.quadraticCurveTo(218+s*94,470,218+s*70,456)})
    const jumper=()=>{c.moveTo(170,322);c.quadraticCurveTo(218,344,268,322);c.bezierCurveTo(302,344,308,420,312,498);c.quadraticCurveTo(218,520,124,498);c.bezierCurveTo(128,420,136,344,170,322)}
    shape(cloth,jumper)
    c.save();c.beginPath();jumper();c.clip()
    for(const y of [384,436]){c.beginPath();c.moveTo(100,y);c.quadraticCurveTo(218,y+22,340,y);c.lineWidth=20;c.strokeStyle='#f4f1e6';c.stroke()}
    c.restore();c.beginPath();jumper();line()
    // big head turned back, ears out at both sides
    for(const s of [-1,1]){shape(skin,()=>c.ellipse(222+s*114,196,25,33,s*.2,0,7));c.beginPath();c.ellipse(222+s*117,196,11,18,s*.2,s>0?-1.7:1.45,s>0?1.7:4.85);line(4)}
    shape(skin,()=>{c.moveTo(222,78);c.bezierCurveTo(312,78,342,146,330,214);c.bezierCurveTo(320,288,276,334,222,334);c.bezierCurveTo(168,334,124,288,114,214);c.bezierCurveTo(102,146,132,78,222,78)})
    // round eyes that look at the stream, heavy brows, button nose, sly grin
    for(const x of [178,264]){
      shape('#fff',()=>c.ellipse(x,196,25,28,0,0,7),7)
      c.beginPath();c.arc(x+9,204,11,0,7);c.fillStyle='#15161a';c.fill()
    }
    c.beginPath();c.moveTo(148,160);c.lineTo(202,150);c.moveTo(242,140);c.quadraticCurveTo(268,126,294,146);line(12)
    shape(skin,()=>c.ellipse(223,236,21,17,0,0,7),7)
    shape('#fff',()=>{c.moveTo(166,266);c.quadraticCurveTo(224,288,284,256);c.quadraticCurveTo(270,308,226,308);c.quadraticCurveTo(184,304,166,266)},7)
    c.beginPath();c.moveTo(196,277);c.lineTo(200,299);c.moveTo(226,279);c.lineTo(227,308);c.moveTo(256,271);c.lineTo(252,298);line(4)
    c.beginPath();c.arc(283,254,9,-1,1.4);line(6)
    // two thin wavy hairs, and a shine on the bald head
    for(const [x,s] of [[212,-1],[234,1]]){c.beginPath();c.moveTo(x,82);c.bezierCurveTo(x-22,64,x+26,52,x+s*8,36);c.bezierCurveTo(x+s*8-20,22,x+s*18+18,18,x+s*26,4);line(5.5)}
    c.beginPath();c.ellipse(178,116,26,11,-.5,0,7);c.fillStyle='rgba(255,255,255,.75)';c.fill()
  }
  const map=c.canvas,copy=Object.assign(document.createElement('canvas'),{width:map.width,height:map.height}),d=copy.getContext('2d')
  pieces()
  d.drawImage(map,0,0)
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,map.width,map.height)
  // The border is the silhouette pushed out in every direction.
  const r=w*.016
  for(let i=0;i<28;i++)c.drawImage(copy,cos(i/28*2*PI)*r,sin(i/28*2*PI)*r)
  c.globalCompositeOperation='source-in';c.fillStyle='#fbfaf6';c.fillRect(0,0,map.width,map.height)
  c.globalCompositeOperation='source-over';c.drawImage(copy,0,0)
}
/** On the outside of the back glass, at the left as seen from behind. */
export function rascalSticker(parent,wall,u,y,tall=.36){
  const wide=tall*6/7,map=drawn(768,896,rascal)
  const m=new T.MeshStandardMaterial({name:'Glass sticker',color:0xffffff,map,transparent:true,depthWrite:false,alphaTest:.02,roughness:.5,side:T.FrontSide})
  const o=surface(parent,m,10,2,(a,b)=>wall(u+(a-.5)*wide,y+(b-.5)*tall,-1,.002-.010))
  // Without a canvas there is no drawing, so there is no sticker either.
  o.visible=!!map
  o.name='muneco'
  o.renderOrder=2
}

function holyCard(c,w,h){
  c.scale(w/300,h/440)
  c.fillStyle='#d9b04a';c.fillRect(0,0,300,440)
  const sky=c.createRadialGradient(150,170,20,150,190,250)
  sky.addColorStop(0,'#fff3c4');sky.addColorStop(.45,'#f0c987');sky.addColorStop(1,'#5b86b8')
  c.fillStyle=sky;c.fillRect(14,14,272,412)
  c.strokeStyle='rgba(255,246,205,.75)';c.lineWidth=3
  for(let i=0;i<32;i++){const a=i/32*2*PI;c.beginPath();c.moveTo(150+cos(a)*78,130+sin(a)*78);c.lineTo(150+cos(a)*(i%2?118:104),130+sin(a)*(i%2?118:104));c.stroke()}
  const shape=(tone,draw)=>{c.fillStyle=tone;c.beginPath();draw();c.fill()}
  // clouds, blue mantle, rose tunic
  for(const [x,y,r] of [[60,400,44],[112,414,40],[170,412,44],[232,402,46]])shape('#f6f1e6',()=>c.arc(x,y,r,0,7))
  shape('#234f95',()=>{c.moveTo(150,66);c.bezierCurveTo(84,70,96,150,72,220);c.bezierCurveTo(52,300,60,360,72,398);c.lineTo(228,398);c.bezierCurveTo(242,350,246,290,226,220);c.bezierCurveTo(206,150,216,70,150,66)})
  shape('#c8576b',()=>{c.moveTo(126,168);c.lineTo(174,168);c.bezierCurveTo(186,260,188,330,190,396);c.lineTo(110,396);c.bezierCurveTo(112,330,112,250,126,168)})
  c.strokeStyle='#e9c55d';c.lineWidth=4;c.beginPath();c.moveTo(118,88);c.bezierCurveTo(98,170,92,300,104,396);c.moveTo(182,88);c.bezierCurveTo(202,170,208,300,196,396);c.stroke()
  // her face, veil and crown
  shape('#f7f1e4',()=>c.ellipse(150,122,37,46,0,0,7));shape('#e7b893',()=>c.ellipse(150,126,26,34,0,0,7))
  shape('#e7b893',()=>c.rect(140,154,20,20))
  shape('#e9b93a',()=>{c.moveTo(116,84);c.lineTo(110,46);c.lineTo(130,62);c.lineTo(150,36);c.lineTo(170,62);c.lineTo(190,46);c.lineTo(184,84)})
  c.strokeStyle='#5b3522';c.lineWidth=2.6
  for(const s of [-1,1]){c.beginPath();c.arc(150+s*10,122,5,.2*PI,.8*PI);c.stroke();c.beginPath();c.arc(150+s*10,115,7,1.2*PI,1.8*PI);c.stroke()}
  c.strokeStyle='#b0434a';c.beginPath();c.arc(150,136,7,.2*PI,.8*PI);c.stroke()
  // the child on her arm, arms open
  shape('#f7a9bd',()=>{c.moveTo(182,214);c.lineTo(216,214);c.lineTo(228,300);c.lineTo(168,300)})
  c.strokeStyle='#f7a9bd';c.lineWidth=13;c.lineCap='round';c.beginPath();c.moveTo(188,224);c.lineTo(160,204);c.moveTo(210,224);c.lineTo(238,200);c.stroke()
  shape('rgba(255,226,120,.95)',()=>c.arc(199,190,29,0,7));shape('#6b4023',()=>c.arc(199,186,21,0,7));shape('#efc3a0',()=>c.ellipse(199,193,16,18,0,0,7))
  for(const s of [-1,1])shape('#4a2a18',()=>c.arc(199+s*6,192,2,0,7))
  c.strokeStyle='#e7b893';c.lineWidth=14;c.beginPath();c.moveTo(120,262);c.quadraticCurveTo(160,312,216,296);c.stroke()
}
/** The card of the Virgin, from the middle of its paper. */
export const virginCard=(parent,at,turn)=>Object.assign(print(parent,.080,.117,holyCard,at,turn,4200,.10),{name:'estampita'})
/** The Divino Niño: rose tunic, arms up, on a cloud. In centimetres, 15 tall. */
function divineChild(parent,x,y,z,turn){
  const o=group(parent,x,y,z)
  o.name='divino nino';o.scale.setScalar(.01);o.rotation.y=turn
  const m={rose:paint('tunic',0xe9789b,{roughness:.45}),skin:paint('skin',0xe9b795,{roughness:.45}),hair:paint('hair',0x6b3f1f,{roughness:.6}),gold:paint('gold',0xdca93a,{roughness:.3,metalness:.6}),
    cloud:paint('cloud',0xcfe4f1,{roughness:.6}),base:paint('base',0x2c6fa3,{roughness:.4}),dark:paint('eyes',0x2a1710),white:paint('sash',0xf7f2e6)}
  const turned=(mat,points,flat=1)=>{const p=mesh(o,new T.LatheGeometry(new T.SplineCurve(points.map(q=>new T.Vector2(...q))).getPoints(28),28),mat);p.scale.z=flat;return p}
  const ball=(mat,r,a,b,c,sx=1,sy=1,sz=1)=>mesh(o,new T.SphereGeometry(r,18,12),mat,a,b,c).scale.set(sx,sy,sz)
  mesh(o,new T.CylinderGeometry(2.5,2.8,.9,32),m.base,0,.45,0)
  for(let i=0;i<7;i++){const a=i/7*2*PI;ball(m.cloud,1,sin(a)*1.55,1.25,cos(a)*1.45,1,.75,1)}
  for(const s of [-1,1])ball(m.skin,.42,s*.55,1.95,1.05,.8,.6,1.5)
  turned(m.rose,[[0,2],[2.05,2.1],[1.75,4.2],[1.25,6.8],[1.3,8.2],[1.05,9.3],[.5,9.8],[0,9.9]],.78)
  // folds, sash and hem
  for(let i=0;i<11;i++){const a=(i-5)*.42;tube(o,m.rose,.13,[[sin(a)*1.95,2.2,cos(a)*1.52],[sin(a)*1.62,4.6,cos(a)*1.27],[sin(a)*1.22,6.8,cos(a)*.98]],6,6)}
  const belt=mesh(o,new T.TorusGeometry(1.2,.17,8,28),m.white,0,6.95,0,PI/2);belt.scale.y=.8
  tube(o,m.white,.13,[[.35,6.9,1],[.5,5.6,1.2],[.45,4.5,1.42]],6,6)
  const hem=mesh(o,new T.TorusGeometry(2.02,.10,8,32),m.gold,0,2.2,0,PI/2);hem.scale.y=.78
  const neck=mesh(o,new T.TorusGeometry(.56,.10,8,20),m.gold,0,9.75,0,PI/2);neck.scale.y=.85
  mesh(o,new T.CylinderGeometry(.38,.42,.9,14),m.skin,0,10.1,0)
  for(const s of [-1,1]){
    tube(o,m.rose,.52,[[s*.8,8.9,0],[s*1.7,9.5,.25],[s*2.5,10.6,.45]],10,12)
    tube(o,m.skin,.27,[[s*2.4,10.45,.43],[s*2.9,11.5,.55]],3,10)
    ball(m.skin,.36,s*3.02,11.85,.58,.8,1.15,.55)
    for(let i=-1;i<2;i++)tube(o,m.skin,.09,[[s*3.02+i*.17,12.05,.58],[s*3.05+i*.27,12.6,.6]],1,6)
  }
  ball(m.skin,1.22,0,11.5,.08,.9,1.03,.93)
  const random=seeded(4)
  for(let i=0;i<34;i++){
    const a=random()*2*PI,b=random()*1.75,front=cos(a)*sin(b)
    if(front>.45&&b>.75)continue
    ball(m.hair,.42,sin(a)*sin(b)*1.05,11.65+cos(b)*1.05,cos(a)*sin(b)*1.0-.08)
  }
  for(const s of [-1,1]){ball(m.dark,.11,s*.40,11.55,1.16,1,1,.5);tube(o,m.hair,.04,[[s*.22,11.85,1.13],[s*.42,11.92,1.10],[s*.62,11.82,.99]],4,5)}
  tube(o,m.rose,.05,[[-.24,10.98,1.05],[0,10.88,1.12],[.24,10.98,1.05]],5,5)
  ball(m.skin,.11,0,11.28,1.24)
  // three rays behind the head
  for(const a of [-.75,0,.75])for(const k of [-.13,0,.13])tube(o,m.gold,.06,[[sin(a+k)*1.2,11.6+cos(a+k)*1.2,-.45],[sin(a+k*.7)*(k?1.95:2.35),11.6+cos(a+k*.7)*(k?1.95:2.35),-.5]],1,5)
  batch(o)
  return shade(o)
}

const NOTES=[['2.000','#7fb2a0','#1d5c4c'],['5.000','#c9a06a','#6f3f16'],['10.000','#c98a86','#7b2328'],['1.000','#d9c081','#6d5313'],['2.000','#86acc9','#1f4a70']]
const note=([value,pale,ink])=>(c,w,h)=>{
  c.fillStyle=pale;c.fillRect(0,0,w,h)
  c.strokeStyle=ink;c.globalAlpha=.3;c.lineWidth=1.5
  for(let i=0;i<16;i++){c.beginPath();for(let x=0;x<=w;x+=6)c.lineTo(x,h*(i+.5)/16+sin(x*.05+i)*5);c.stroke()}
  c.globalAlpha=1;c.lineWidth=4;c.strokeRect(6,6,w-12,h-12)
  c.fillStyle=ink;c.beginPath();c.moveTo(w*.50,h*.80);c.lineTo(w*.64,h*.30);c.lineTo(w*.70,h*.46);c.lineTo(w*.78,h*.24);c.lineTo(w*.92,h*.80);c.fill()
  c.font=`bold ${h*.30}px Arial, sans-serif`;c.textBaseline='middle';c.fillText(value,w*.06,h*.36)
  c.font=`bold ${h*.10}px Arial, sans-serif`;c.fillText('VECIPESOS',w*.07,h*.66);c.fillText('CIRCUNVALÓDROMO',w*.07,h*.82)
}
/** The tray with the takings: folded notes and loose change. */
function tray(parent,x,y,z,tilt){
  const o=group(parent,x,y,z,tilt,.10),black=paint('tray',0x1c1d1f,{roughness:.5}),random=seeded(31)
  o.name='bandeja'
  block(o,black,.25,.005,.13,0,.003,0,.002)
  for(const s of [-1,1]){block(o,black,.25,.018,.005,0,.010,s*.0635,.002);block(o,black,.005,.018,.13,s*.1235,.010,0,.002)}
  const coins=[paint('silver',0xc5c8c9,{roughness:.35,metalness:.7}),paint('brass',0xc99a3c,{roughness:.35,metalness:.7})]
  for(let i=0;i<22;i++)mesh(o,new T.CylinderGeometry(.0105+.002*(i%3),.0105+.002*(i%3),.002,20),coins[i%2],-.105+random()*.21,.0075+.0022*(i%3),-.050+random()*.10,(random()-.5)*.2,0,(random()-.5)*.2)
  batch(o)
  NOTES.forEach((kind,i)=>{
    const map=drawn(384,180,note(kind)),m=paint('note',map?0xffffff:kind[1],{map,side:T.DoubleSide,roughness:.9}),lift=.010+i*.0035,phase=random()*3
    // Limp paper, never quite flat.
    const g=surface(o,m,14,4,(a,b)=>[(a-.5)*.118,.0055*(1+sin(a*5+phase))+.004*b*(i%2),(.5-b)*.056])
    g.position.set(-.05+.028*i,lift,-.018+.011*((i*2)%4));g.rotation.y=(i-2)*.32+.1
    g.name='billete'
  })
  shade(o)
}
/** Four clear tubes with the coins sorted by value. */
function coinTubes(parent,x,y,z){
  const o=group(parent,x,y,z,-.06),dark=paint('holder',0x2b2d30,{roughness:.45}),random=seeded(12)
  o.name='portamonedas'
  block(o,dark,.142,.012,.040,0,-.050,.012,.003);block(o,dark,.142,.010,.040,0,.047,.012,.003);block(o,dark,.142,.108,.004,0,0,-.006,.002)
  const tones=[paint('nickel',0xc9cccd,{roughness:.32,metalness:.7}),paint('steel',0xb0b4b7,{roughness:.32,metalness:.7}),paint('gold coins',0xd0a03c,{roughness:.32,metalness:.7}),paint('copper',0xb9764a,{roughness:.32,metalness:.7})]
  const high=[.055,.034,.070,.048]
  tones.forEach((m,i)=>{
    const X=-.0525+.035*i
    for(let k=0;k*.0032<high[i];k++)mesh(o,new T.CylinderGeometry(.0128,.0128,.0027,20),m,X+(random()-.5)*.0014,-.0425+k*.0032,.012+(random()-.5)*.0014)
  })
  batch(o);shade(o)
  const clear=new T.MeshStandardMaterial({name:'Charm tube',color:0xdfe9ee,transparent:true,opacity:.20,roughness:.1,depthWrite:false,side:T.DoubleSide}),pipes=group(o)
  for(let i=0;i<4;i++)mesh(pipes,new T.CylinderGeometry(.0155,.0155,.088,20,1,true),clear,-.0525+.035*i,-.001,.012)
  batch(pipes)
}

const fitted=(c,text,x,y,wide,tall,ink,weight='900')=>{
  c.font=`${weight} ${tall}px Arial, "Liberation Sans", sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=ink
  const k=Math.min(1,wide/c.measureText(text).width);c.save();c.translate(x,y);c.scale(k,1);c.fillText(text,0,0);c.restore()
}
function noTalking(c,w,h){
  c.fillStyle='#f7cf1d';c.fillRect(0,0,w,h);c.strokeStyle='#15161a';c.lineWidth=h*.045;c.strokeRect(h*.07,h*.07,w-h*.14,h-h*.14)
  fitted(c,'POR SU SEGURIDAD',w/2,h*.24,w*.8,h*.15,'#b3161c')
  fitted(c,'NO HABLE CON',w/2,h*.48,w*.86,h*.26,'#15161a');fitted(c,'EL CONDUCTOR',w/2,h*.76,w*.86,h*.26,'#15161a')
}
function everyChildPays(c,w,h){
  c.fillStyle='#f4f3ee';c.fillRect(0,0,w,h)
  c.fillStyle='#c4141c';for(const y of [.03,.80]){c.beginPath();c.roundRect(w*.03,h*y,w*.94,h*.17,h*.04);c.fill()}
  fitted(c,'SEÑOR PASAJERO',w/2,h*.118,w*.84,h*.125,'#fff');fitted(c,'PAGA SU PASAJE COMPLETO',w/2,h*.888,w*.88,h*.095,'#fff')
  fitted(c,'TODO NIÑO O NIÑA',w/2,h*.295,w*.90,h*.135,'#17181b');fitted(c,'MAYOR DE 4 AÑOS',w/2,h*.435,w*.80,h*.105,'#17181b')
  fitted(c,'SENTADO, PARADO, ACOSTADO,',w/2,h*.555,w*.88,h*.068,'#1b2c5e');fitted(c,'DE CABEZA, EN LAS PIERNAS',w/2,h*.640,w*.88,h*.068,'#1b2c5e');fitted(c,'O FLOTANDO',w/2,h*.725,w*.88,h*.068,'#1b2c5e')
}
function childrenPay(c,w,h){
  c.fillStyle='#c4141c';c.fillRect(0,0,w,h);c.strokeStyle='#fff';c.lineWidth=h*.05;c.strokeRect(h*.08,h*.08,w-h*.16,h-h*.16)
  fitted(c,'TODO NIÑO',w/2,h*.34,w*.84,h*.32,'#fff');fitted(c,'PAGA',w/2,h*.68,w*.84,h*.34,'#ffd52e')
}
/** What stays put in the cabin. The Dodge has another dash in front. */
export function charms(parent,wall,{dodge,fares=true}){
  const o=group(parent)
  o.name='adornos'
  // The card is wedged into the rubber of the driver's screen, by the post.
  const card=wall(.135,1.765,-1,-.040),foot=wall(.135,1.71,-1,-.040)
  virginCard(o,card,[-Math.atan2(card[2]-foot[2],.055),.12,.05])
  // The driver's half of the Dodge dash is taller and would hide it beside the dog.
  if(dodge)divineChild(o,-.83,1.689,-2.41,.45)
  else divineChild(o,-.068,1.590,-2.515,.12)
  if(!fares)return
  tray(o,.235,1.5955,-2.405,.10)
  coinTubes(o,dodge?.0:-.062,dodge?1.500:1.480,dodge?-2.286:-2.292)
  // To the passengers: behind the driver, on the dash by the door, on the panel
  // they meet as they climb in, and over the windows.
  print(o,.40,.165,noTalking,[-.60,1.50,-1.0885]).name='aviso conductor'
  print(o,.27,.075*1.3,noTalking,[.66,1.330,-2.2965],[-.10],2600).name='aviso conductor'
  print(o,.19,.0975,childrenPay,[.405,1.330,-2.2965],[-.10],2600).name='aviso ninos'
  print(o,.36,.27,everyChildPays,[.63,1.43,-.4315],[0,PI]).name='aviso ninos'
}

/** Wooden beads in a loop that ends in a medal and a cross. */
export function rosary(parent,{at,size=1}){
  const hung=group(parent,...at),beads=group(hung)
  hung.name='rosario';hung.scale.setScalar(size)
  const wood=paint('beads',0x6e3f1f,{roughness:.4}),big=paint('big beads',0x3f2110,{roughness:.35}),metal=paint('medal',0xc9ccce,{roughness:.28,metalness:.85}),cord=paint('cord',0x2a1a10)
  const loop=new T.CatmullRomCurve3([[0,.012,-.012],[-.024,-.03,-.004],[-.030,-.09,.002],[-.018,-.15,.004],[0,-.178,.004],[.018,-.15,.004],[.030,-.09,.002],[.024,-.03,-.004],[0,.012,-.012]].map(p=>new T.Vector3(...p)))
  mesh(beads,new T.TubeGeometry(loop,60,.0008,5),cord)
  for(let i=0;i<54;i++){const p=loop.getPointAt((i+.5)/54),tens=i%11===5;mesh(beads,new T.SphereGeometry(tens?.0046:.0034,10,8),tens?big:wood,p.x,p.y,p.z)}
  mesh(beads,new T.CylinderGeometry(.0085,.0085,.002,20),metal,0,-.186,.004,PI/2)
  for(let i=0;i<5;i++)mesh(beads,new T.SphereGeometry(i%4?.0034:.0046,10,8),i%4?wood:big,0,-.200-.0085*i,.004)
  block(beads,big,.008,.050,.0055,0,-.268,.004,.0015);block(beads,big,.032,.008,.0055,0,-.258,.004,.0015)
  block(beads,metal,.0022,.026,.002,0,-.264,.0078,.0008);block(beads,metal,.018,.0022,.002,0,-.257,.0078,.0008)
  batch(beads);shade(hung)
  const swing=dangle(hung,.24)
  return (view,time)=>swing({...view,time})
}
const PIPS=[[],[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[1,-1],[-1,1],[1,1]],[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]]
/** A pair of plush dice on strings of different length. */
export function plushDice(parent,{at,size=1}){
  const hung=group(parent,...at),cord=paint('dice cord',0xf0ebdd)
  hung.name='dados';hung.scale.setScalar(size)
  for(const [s,drop,cloth,dot] of [[-1,.150,0xc8161e,0xfaf7ee],[1,.180,0xf6efd8,0xc8161e]]){
    const die=group(hung,s*.034,-drop-.030,s*.010,.35*s,.6*s,.28),plush=paint('plush',cloth,{roughness:1}),spot=paint('pips',dot,{roughness:.9}),half=.029
    block(die,plush,half*2,half*2,half*2,0,0,0,.009)
    // Opposite faces add up to seven.
    ;[[1,0,0,PI/2,0],[6,0,PI,0,0],[2,0,0,0,0],[5,0,PI,0,1],[3,0,PI/2,0,0],[4,0,-PI/2,0,0]].forEach(([n,,ry],i)=>{
      const face=group(die)
      if(i<2)face.rotation.x=i?PI/2:-PI/2
      else face.rotation.y=ry
      for(const [a,b] of PIPS[n])mesh(face,new T.CircleGeometry(.0052,16),spot,a*.0145,b*.0145,half+.0006)
    })
    batch(die)
    tube(hung,cord,.0012,[[s*.006,.012,-.010],[s*.022,-drop*.5,s*.006],[s*.034,-drop+.004,s*.010]],8,5)
  }
  shade(hung)
  const swing=dangle(hung,.19)
  return (view,time)=>swing({...view,time})
}
