import * as T from 'three'
import {group,mesh,block,batch,tube,surface,canvasMap} from '../dacia1300/cabParts.js'
import {finishes,beam,gaiter,knob,pad,pedals,radio,ventSlats} from './upholstery.js'
import {common} from './interior.js'
import {beacons} from './camabaja.js'
import {lettering} from './busetaLetters.js'
import {stencils} from './busetaStencils.js'
import {pods} from './dart.js'
import {charms,rascalSticker,valance} from './busetaCharms.js'
import {neon,pony} from './porcelana.js'
import {dieselSmoke} from './dieselSmoke.js'

// The classic buseta of Bogotá. tools/carros/modelar/buseta.py draws the two
// bodies. Here they get their paint, signs, lamps and cabin: dash and wheel of
// a Chevrolet square body truck, the long lever behind the driver's hip, the
// turnstile, rows of vinyl seats and the route boards in the screen.
// The Dodge P300 is the same bus on another chassis: its grille has a cross,
// and the driver gets the dash and the wheel of the Dodge Dart, all in red.
const {PI,sin,cos,abs,min,max,atan2}=Math
const ease=t=>{t=min(1,max(0,t));return t*t*(3-2*t)}

// ---- the plan of the wall, with the numbers of buseta.py. x runs back from
// the front axle, u round the plan from the middle of the nose.
const HALF=1.825,XF=-.91,XR=5.94,WIDE=1.05,AF=.40,NF=3.4,AR=.32,NR=4.4
const chain=(...p)=>v=>{
  if(v<=p[0][0])return p[0][1]
  for(let i=1;i<p.length;i++)if(v<=p[i][0]){const [a,b]=[p[i-1],p[i]];return a[1]+(b[1]-a[1])*(v-a[0])/(b[0]-a[0])}
  return p.at(-1)[1]
}
const rake=chain([.40,.035],[.75,.004],[1,0],[1.35,.012],[1.55,.040],[2,.125],[2.3,.185],[2.5,.22])
const lean=chain([.40,-.02],[.8,0],[1.5,0],[2,-.045],[2.45,-.10])
const narrow=chain([.40,.985],[.75,1],[1.5,1],[1.9,.988],[2.3,.966],[2.5,.952])
const COUNT=2000
function quarter(a,n,flip){
  // Both ends of the arc run off fast, so the steps are close together there.
  const at=[0]
  let old=null
  for(let i=0;i<=COUNT;i++){
    const t=(i/COUNT)**3,q=PI/2*t/(t+(1-i/COUNT)**3),p=[a*cos(q)**(2/n),WIDE*sin(q)**(2/n)]
    if(old)at.push(at.at(-1)+Math.hypot(p[0]-old[0],p[1]-old[1]))
    old=p
  }
  // From the middle of the face to the side, or back.
  return q=>{const r=Math.cbrt(max(0,q)/max(1e-300,PI/2-q)),k=min(COUNT,r<1e60?r/(1+r)*COUNT:COUNT),i=min(COUNT-1,Math.floor(k)),v=at[i]+(at[i+1]-at[i])*(k-i);return flip?at[COUNT]-v:v}
}
const nose=quarter(AF,NF),tail=quarter(AR,NR,true)
const U0=nose(PI/2),U1=U0+XR-AR-XF-AF,END=U1+tail(0)
const us=x=>x-XF-AF+U0
// The nose stands out in two steps: 30 mm under the glass, 20 more at the lamps.
const bulge=y=>.030*ease((1.452-y)/.032)+.020*ease((1.205-y)/.032)
function around(X,y,Z){
  let x=Z+HALF
  const base=x,out=bulge(y)
  for(let i=0;i<4;i++)x=base-rake(y)*ease((.75-x)/1.5)**.8-lean(y)*ease((x-4.9)/.9)
  if(x<XF+AF)x=XF+AF-(XF+AF-x)/(1+out/AF)
  const w=min(1,abs(X)/narrow(y)/WIDE/(1+out/WIDE*ease((XF+AF-x)/.12)))
  if(x<XF+AF)return nose(atan2(w**(NF/2),max(0,(XF+AF-x)/AF)**(NF/2)))
  if(x>XR-AR)return U1+tail(atan2(w**(NR/2),max(0,(x-XR+AR)/AR)**(NR/2)))
  return us(x)
}
// The other way: a point of the wall, on the side `s` of the car (1 is right).
const flat=q=>Math.max(0,q)
function wall(u,y,s,off=0){
  const base=v=>{
    if(v<U0||v>U1){
      const front=v<U0,run=front?nose:tail,want=front?v:v-U1
      let a=0,b=PI/2
      for(let i=0;i<44;i++){const m=(a+b)/2;if((run(m)<want)===front)a=m;else b=m}
      return front?[XF+AF-AF*flat(cos(a))**(2/NF),WIDE*flat(sin(a))**(2/NF)]:[XR-AR+AR*flat(cos(a))**(2/NR),WIDE*flat(sin(a))**(2/NR)]
    }
    return [XF+AF+v-U0,WIDE]
  }
  const swell=([x,w])=>{const back=flat(XF+AF-x),out=bulge(y);return [x-out*back/AF,w*(1+out/WIDE*ease(back/.12))]}
  const [x,w]=swell(base(u)),e=.004,[xa,wa]=swell(base(max(0,u-e))),[xb,wb]=swell(base(min(END,u+e))),l=Math.hypot(xb-xa,wb-wa)||1
  const X=x+rake(y)*ease((.75-x)/1.5)**.8+lean(y)*ease((x-4.9)/.9)-(wb-wa)/l*off
  return [s*(w*narrow(y)+(xb-xa)/l*off),y,X-HALF]
}

// ---- paint. Each side is one strip, folded into a square of two by two.
const LOW=.36,TALL=2.12,FOLD=END/4,GUTTER=.004
const sized=n=>typeof document==='undefined'?null:n
/** Cut the wall at the folds and lay each piece on its square. */
function wrap(source){
  const {position:p,normal:n}=source.attributes,index=source.index,sides=[[],[]]
  const load=i=>{const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i);return [X,Y,Z,n.getX(i),n.getY(i),n.getZ(i),around(X,Y,Z)]}
  const between=(a,b,u)=>{const t=(u-a[6])/(b[6]-a[6]);return a.map((v,k)=>k===6?u:v+(b[k]-v)*t)}
  // The two parts of a polygon on either side of a line through it.
  const split=(poly,inside,cut)=>{
    const near=[],far=[]
    poly.forEach((a,j)=>{
      const b=poly[(j+1)%poly.length],in_=inside(a)
      ;(in_?near:far).push(a)
      if(in_!==inside(b)){const m=cut(a,b);near.push(m);far.push(m)}
    })
    return [near,far]
  }
  // Faces across the middle of the nose or the tail belong to both sides.
  const middle=(a,b)=>{const t=a[0]/(a[0]-b[0]),m=a.map((v,k)=>v+(b[k]-v)*t);m[0]=0;m[6]=around(0,m[1],m[2]);return m}
  for(let i=0;i<index.count;i+=3){
    split([0,1,2].map(k=>load(index.getX(i+k))),a=>a[0]<=0,middle).forEach((half,side)=>{
      let rest=half
      for(let k=0;k<4&&rest.length>2;k++){
        const edge=k<3?(k+1)*FOLD:Infinity,[near,far]=split(rest,a=>a[6]<=edge,(a,b)=>between(a,b,edge))
        for(let j=1;j+1<near.length;j++)for(const v of [near[0],near[j],near[j+1]])sides[side].push([...v,k])
        rest=far
      }
    })
  }
  return sides.map((list,side)=>{
    const g=new T.BufferGeometry(),at=[],facing=[],uv=[]
    for(const [x,y,z,a,b,c,u,k] of list){
      at.push(x,y,z);facing.push(a,b,c)
      // Read from outside, the nose is at the right on the door side.
      const across=(u-k*FOLD)/FOLD,s=side?1-across:across,v=min(1,max(0,(y-LOW)/TALL))
      const tile=side?3-k:k,fit=q=>GUTTER+(1-2*GUTTER)*q
      uv.push((tile%2+fit(s))/2,(1-(tile>>1)+fit(v))/2)
    }
    g.setAttribute('position',new T.Float32BufferAttribute(at,3))
    g.setAttribute('normal',new T.Float32BufferAttribute(facing,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setIndex([...Array(at.length/3).keys()])
    return g
  })
}
/** Paint a side in metres: u to the right from the nose, y up. */
function sheet(side,draw){
  return canvasMap(2048,2048,(c,w,h)=>{
    const half=w/2,k=half*(1-2*GUTTER)/FOLD,q=half*(1-2*GUTTER)/TALL
    for(let tile=0;tile<4;tile++){
      const x=tile%2*half,y=(tile>>1)*half
      c.save();c.beginPath();c.rect(x,y,half,half);c.clip()
      c.translate(x+half*GUTTER-tile*FOLD*k,y+half*(1-GUTTER)+LOW*q)
      c.scale(k,-q)
      if(side){c.translate(END,0);c.scale(-1,1)}
      draw(c,side)
      c.restore()
    }
  })
}
// Outlined lettering, from its left end as it is read.
function words(c,side,name,u,y,tall,{fill,edge,lineWidth=0,slant=0,squeeze=1}={}){
  const {path,wide}=lettering[name],k=tall/720,long=wide*k*squeeze
  c.save();c.translate(u,y);c.scale(side?-1:1,1);c.translate(-long/2,0);c.transform(1,0,slant,1,0,0);c.scale(k*squeeze,-k)
  const p=new Path2D(path)
  if(edge){c.strokeStyle=edge;c.lineWidth=lineWidth;c.lineJoin='round';c.stroke(p)}
  if(fill){c.fillStyle=fill;c.fill(p)}
  c.restore()
}
const figures=(c,side,text,u,y,tall,wide,fill,edge)=>{
  c.save();c.translate(u,y);c.scale(side?-1:1,-1);c.font='900 100px "Arial Black",Arial,sans-serif';c.textAlign='left';c.textBaseline='alphabetic'
  const m=c.measureText(text),w=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
  c.scale(wide/w,tall/h);c.translate(m.actualBoundingBoxLeft-w/2,m.actualBoundingBoxAscent-h/2)
  if(edge){c.strokeStyle=edge;c.lineWidth=9;c.lineJoin='round';c.strokeText(text,0,0)}
  c.fillStyle=fill;c.fillText(text,0,0);c.restore()
}
const area=(c,fill,points)=>{c.fillStyle=fill;c.beginPath();for(const p of points)c.lineTo(...p);c.closePath();c.fill()}
const stroke=(c,colour,width,points,curve)=>{
  c.strokeStyle=colour;c.lineWidth=width;c.lineJoin=c.lineCap='round';c.beginPath()
  if(curve){c.moveTo(points[0],points[1]);for(let i=2;i<points.length;i+=6)c.bezierCurveTo(...points.slice(i,i+6))}
  else for(const p of points)c.lineTo(...p)
  c.stroke()
}
// Edges between two heights that climb with the saloon.
const climb=u=>ease((u-us(1.40))/.22)
const row=(low,high,from,to)=>Array.from({length:61},(_,i)=>{const u=from+(to-from)*i/60;return [u,low+(high-low)*climb(u)]})
function band(c,fill,a,b,from,to){area(c,fill,[...row(...a,from,to),...row(...b,from,to).reverse()])}

const GREEN='#0f4d3d',GOLD='#b98d4c',BROWN='#4b2415',RED='#b8161d',WHITE='#eceae2',CREAM='#efe2bd'
function universo(c,side){
  c.fillStyle=GREEN;c.fillRect(-1,0,END+2,3)
  const from=us(-.50),to=END+.1,back=us(5.60)
  band(c,WHITE,[1.452,1.582],[2.32,2.46],from,back)
  // The ribbed sheet: gold, brown, a green field for the name, and gold.
  band(c,GOLD,[1.29,1.42],[1.452,1.582],from,to)
  band(c,BROWN,[1.20,1.325],[1.29,1.42],from,to)
  band(c,GOLD,[.985,.985],[1.20,1.155],from,to)
  band(c,GREEN,[1.20,1.155],[1.20,1.325],us(1.42),to)
  for(const [low,high] of [[[1.29,1.42],[1.452,1.582]],[[.985,.985],[1.20,1.155]]]){
    const n=5
    for(let i=0;i<n;i++)for(const [k,tone,wide] of [[.12,'rgba(60,34,8,.62)',.0045],[.32,'rgba(255,236,190,.42)',.007]]){
      const t=(i+k)/n
      stroke(c,tone,wide,row(low[0]+(high[0]-low[0])*t,low[1]+(high[1]-low[1])*t,from,to))
    }
  }
  for(const y of [[1.29,1.42],[1.20,1.155]])stroke(c,'rgba(20,8,2,.6)',.005,row(...y,from,to))
  stroke(c,RED,.03,[[from,2.315],[us(1.4),2.315]])
  words(c,side,'universo',us(3.55),1.205,.112,{fill:'#f3ead2',edge:'rgba(20,12,6,.75)',lineWidth:34})
  // Nose: the number of the bus on both sides of the shield.
  figures(c,side,'2304',.66,1.315,.085,.25,'#d9b878','#2a1a0c')
  // Paler bezel round the lamps, and the ribbon along the bumper.
  c.fillStyle='#5f8f6c';c.beginPath();c.roundRect(-1,.838,1.985,.325,.03);c.fill()
  c.fillStyle='#1f8f84';c.fillRect(0,.585,U0+.2,.075)
  stroke(c,GOLD,.007,[[0,.672],[U0+.2,.672]]);stroke(c,GOLD,.007,[[0,.573],[U0+.2,.573]])
  stroke(c,GOLD,.011,[.52,.60, .56,.79,.60,.77,.61,.66, .62,.52,.65,.50,.67,.62, .69,.79,.73,.77,.74,.66, .75,.52,.78,.50,.81,.61],true)
  // The diamond behind the lamps.
  const d=us(-.40),y=.905
  area(c,'#e3a51c',[[d-.075,y],[d,y+.042],[d+.075,y],[d,y-.042]])
  area(c,'#a33015',[[d-.036,y],[d,y+.020],[d+.036,y],[d,y-.020]])
}
const LEAF='#4c8c60',DARK='#0e3a34',FLAME='#e29a1e'
function connalmicros(c,side){
  c.fillStyle=LEAF;c.fillRect(-1,0,END+2,3)
  // Dark frame of the windows, and the tail below its stripe.
  c.fillStyle='#235746';c.fillRect(us(-.52),1.475,END,1)
  const tailEdge=us(5.20)
  area(c,DARK,[[us(4.62),1.03],[END+.1,1.03],[END+.1,0],[us(5.12),0],[us(5.04),.60]])
  const a=us(-.34),b=us(5.02)
  // The red band runs into a point by the door mirror.
  c.fillStyle=RED;c.beginPath();c.moveTo(END+.1,1.47);c.lineTo(a-.06,1.47);c.bezierCurveTo(a+.05,1.24,a+.35,1.16,a+.95,1.13);c.lineTo(END+.1,1.05);c.closePath();c.fill()
  // Cream stripe under it, thin at the back, that sweeps up at the front.
  c.fillStyle=CREAM;c.beginPath();c.moveTo(a-.09,1.47);c.bezierCurveTo(a+.02,1.22,a+.33,1.13,a+.95,1.105);c.lineTo(b,1.09);c.lineTo(b+.10,1.02);c.lineTo(a+1.0,1.028);c.bezierCurveTo(a+.30,1.04,a-.03,1.16,a-.09,1.47);c.closePath();c.fill()
  c.fillStyle=DARK;c.fillRect(a+.85,1.0,b-a-.7,.028)
  // Flames where the stripe ends.
  for(const [tone,k] of [[FLAME,1],['#f6c53a',.72],[CREAM,.46]]){
    c.fillStyle=tone;c.beginPath();c.moveTo(b-.75,1.045)
    c.bezierCurveTo(b-.25,1.06,b+.02,1.06+.05*k,b+.10+.12*k,1.12+.27*k)
    c.bezierCurveTo(b+.20+.10*k,1.18+.10*k,b+.18+.10*k,1.06,b+.04,1.015)
    c.closePath();c.fill()
  }
  c.fillStyle=FLAME;c.beginPath();c.moveTo(b-.02,.99);c.bezierCurveTo(b+.20,.97,b+.24,.86,b+.08,.72);c.bezierCurveTo(b+.14,.83,b+.10,.91,b-.02,.99);c.fill()
  c.fillStyle=CREAM;c.beginPath();c.moveTo(b+.08,.72);c.lineTo(b-.13,.655);c.lineTo(b+.03,.675);c.lineTo(b+.09,.62);c.closePath();c.fill()
  words(c,side,'connalmicros',us(2.95),1.165,.115,{fill:'#4a070c',edge:'#4a070c',lineWidth:70,slant:.22})
  words(c,side,'connalmicros',us(2.95),1.170,.115,{fill:'#f6dfa0',slant:.22})
  words(c,side,'ltda',us(2.95)+(side?-1:1)*.70,1.165,.062,{fill:'#efc65a',slant:.22})
  words(c,side,'servicio',us(1.86),.70,.085,{fill:CREAM})
  // Tail: a star with four long points on the red, inside a map.
  const m=END
  area(c,CREAM,[[us(5.45),1.03],[m-.13,1.045],[m-.035,1.10],[m,1.36],[m+.1,1.36],[m+.1,.84],[m,.84],[m-.035,1.0],[m-.13,1.02],[us(5.45),1.01]])
  area(c,RED,[[m-.034,1.055],[m,1.125],[m+.1,1.125],[m+.1,.985],[m,.985]])
  stroke(c,'#5b0c10',.007,[[m,1.42],[m-.05,1.40],[m-.08,1.435],[m-.13,1.36],[m-.10,1.30],[m-.14,1.22],[m-.09,1.16],[m-.10,1.12]])
  // Bumpers: dark green with two thin lines.
  for(const [p,q] of [[-1,us(-.51)],[us(5.51),END+1]]){
    c.fillStyle=DARK;c.fillRect(p,.40,q-p,.40)
    stroke(c,'#c9675c',.008,[[p,.655],[q,.655]]);stroke(c,CREAM,.006,[[p,.635],[q,.635]])
  }
  area(c,RED,[[us(5.51),.72],[us(5.74),.655],[us(5.51),.60]])
  // Nose: the cream line of both sides meets in a point under the screen.
  c.fillStyle=RED;c.beginPath();c.moveTo(-.01,1.20);c.bezierCurveTo(.35,1.24,.75,1.33,us(-.42),1.47);c.lineTo(-.01,1.47);c.closePath();c.fill()
  stroke(c,CREAM,.030,[0,1.195, .36,1.235,.76,1.325,us(-.40),1.475],true)
  c.fillStyle=DARK;c.beginPath();c.roundRect(-1,.838,1.985,.325,.03);c.fill()
  figures(c,side,'33',.72,1.385,.075,.11,CREAM,'#5c0a10')
}
// One word in heavy condensed letters, centred, with room between them.
function plain(c,side,text,u,y,wide,tall,ink){
  c.save();c.translate(u,y);c.scale(side?-1:1,-1)
  const step=wide/text.length
  ;[...text].forEach((ch,i)=>stretched(c,ch,-wide/2+i*step+step*.1,-tall/2,step*.8,tall,ink,'block'))
  c.restore()
}
const SUN='#f2c313',LIME='#8bb548',PINE='#0d4b3c',IVORY='#eeece4'
/** Universal de Trans.: yellow over two greens, after a scale model. */
function universal(c,side){
  c.fillStyle=LIME;c.fillRect(-1,0,END+2,3)
  c.fillStyle=SUN;c.fillRect(-1,1.475,END+2,2)
  // The dark green rolls along the side and falls away behind the wheel.
  c.fillStyle=PINE;c.beginPath();c.moveTo(-1,0);c.lineTo(-1,1.262);c.lineTo(us(-.55),1.262)
  c.bezierCurveTo(us(-.10),1.20,us(.25),.90,us(1.10),.80)
  c.bezierCurveTo(us(1.90),.73,us(2.50),.90,us(3.20),1.0)
  c.lineTo(us(3.4),1.03);c.lineTo(us(4.9),.99)
  c.bezierCurveTo(us(4.98),.93,us(4.58),.86,us(4.36),.36);c.lineTo(us(4.3),0);c.closePath();c.fill()
  // White field for the name, with a long point in front.
  c.fillStyle=IVORY;c.beginPath();c.moveTo(us(5.62),1.09);c.lineTo(us(3.02),1.09)
  c.bezierCurveTo(us(3.12),1.03,us(3.22),.985,us(3.50),.975);c.lineTo(us(4.6),.955)
  c.bezierCurveTo(us(4.95),.95,us(5.2),.93,us(5.36),.885);c.bezierCurveTo(us(5.42),.96,us(5.50),1.03,us(5.62),1.09);c.closePath();c.fill()
  words(c,side,'universal',us(4.40),1.004,.062,{fill:'#17181b',edge:'#17181b',lineWidth:16,squeeze:1.12})
  // Green bezel with white plates round the lamps, and white bumpers.
  c.fillStyle=LIME;c.beginPath();c.roundRect(-1,.838,1.985,.325,.03);c.fill()
  c.fillStyle=IVORY;c.beginPath();c.roundRect(.462,.872,.485,.256,.035);c.fill()
  bumpers(c,IVORY)
}
function bumpers(c,tone){
  c.fillStyle=tone;c.fillRect(-1,.40,1+us(-.51),.40);c.fillRect(us(5.45),.45,END+1-us(5.45),.36)
}
const COFFEE='#6b3a2c'
/** The Colcar "Pájaro Azul": white, with a brown wing under the bright sheet. */
function pajaro(c,side){
  c.fillStyle=IVORY;c.fillRect(-1,0,END+2,3)
  const end=us(5.67)
  c.fillStyle=COFFEE;c.beginPath();c.moveTo(us(-.44),1.215);c.lineTo(end,1.215);c.lineTo(end,.63);c.lineTo(us(5.05),.645)
  c.bezierCurveTo(us(4.92),.80,us(4.55),.93,us(4.10),.955);c.bezierCurveTo(us(3.0),1.0,us(1.2),1.085,us(-.42),1.10)
  c.quadraticCurveTo(us(-.31),1.15,us(-.44),1.215);c.closePath();c.fill()
  c.fillStyle=IVORY;c.fillRect(us(5.495),.45,1,.36)
  stroke(c,'rgba(40,40,42,.55)',.005,[[us(-.50),.80],[us(-.50),1.45]])
  stroke(c,'rgba(40,40,42,.55)',.006,[[-1,.533],[us(-.51),.533]])
  // Lettering of the maker of the body and of the chassis.
  plain(c,side,'COLCAR',0,1.4225,.86,.032,'#23252a')
  plain(c,side,'DODGE',0,1.262,.20,.036,'#23252a')
  plain(c,side,'DODGE',us(-.33),1.052,.12,.028,'#23252a');plain(c,side,'P300',us(-.33),1.014,.12,.028,'#23252a')
}
// Where the first lamp of each pair sits, round the nose.
const LAMP=around(.60,1,-HALF+XF)
const NAVY='#141d47',PEARL='#f0efea'
/** "La Porcelana": a private one, restored in deep blue under a white top. */
function porcelana(c,side){
  c.fillStyle=NAVY;c.fillRect(-1,0,END+2,3)
  c.fillStyle=PEARL;c.fillRect(us(-.60),1.475,END-2*us(-.60),2);c.fillRect(-1,1.50,END+2,2)
  c.fillStyle='#0c1330'
  c.beginPath();c.roundRect(LAMP-.135,.858,.27+.20,.284,.035);c.fill()
  words(c,side,'particular',us(2.72),1.14,.150,{fill:'#f4f3ee',edge:'#f4f3ee',lineWidth:10})
}
/** Roof seen from above, nose up. Metres: x to the right, z back. */
const roofs={
  universo(c){
    c.fillStyle=RED;c.fillRect(-2,-4,4,9)
    c.fillStyle=GREEN;c.beginPath();c.moveTo(-1.1,-3);c.lineTo(1.1,-3);c.lineTo(1.1,-2.20);c.bezierCurveTo(.7,-1.98,-.7,-1.98,-1.1,-2.20);c.closePath();c.fill()
  },
  connalmicros(c){
    c.fillStyle=RED;c.fillRect(-2,-4,4,9)
    for(const s of [-1,1]){
      c.fillStyle=CREAM
      c.beginPath();c.moveTo(s*1.06,-2.62);c.bezierCurveTo(s*.98,-2.2,s*.90,-1.9,s*.93,-1.25);c.bezierCurveTo(s*.82,-1.9,s*.80,-2.2,s*.62,-2.62);c.closePath();c.fill()
      c.beginPath();c.moveTo(s*1.04,3.95);c.bezierCurveTo(s*.96,3.7,s*.92,3.5,s*.95,3.1);c.bezierCurveTo(s*.86,3.5,s*.84,3.75,s*.70,3.98);c.closePath();c.fill()
    }
  }
}
Object.assign(roofs,{
  universal(c){
    c.fillStyle='#a3a59d';c.fillRect(-2,-4,4,9)
    c.fillStyle=PINE;c.fillRect(-.36,.30-HALF-.36,.72,.72)
  },
  pajaro(c){c.fillStyle='#e9e7df';c.fillRect(-2,-4,4,9)},
  porcelana(c){c.fillStyle=PEARL;c.fillRect(-2,-4,4,9)}
})
const sides={universo,connalmicros,universal,pajaro,porcelana}
export const liveryOf=entry=>({busetaplana:'connalmicros',busetap300:'universal',busetapajaro:'pajaro',busetaporcelana:'porcelana'})[entry.model3d]??'universo'
// The bodies with the low roof are Dodges, but for La Porcelana. Two of them
// wear the bright sheet.
const isDodge=name=>name!=='universo'&&name!=='porcelana',sheeted=name=>name==='universal'||name==='pajaro'
/** What fills the grille behind the cross: silver mesh, or plain dark bars. */
function mesh300(groups,name){
  const map=sized(1)&&canvasMap(1024,372,(c,w,h)=>{
    c.fillStyle='#0b0c0d';c.fillRect(0,0,w,h)
    if(name==='universal'){
      c.strokeStyle='#8f9496';c.lineWidth=5;const s=17
      for(let y=-1;y<h/s/1.0;y++)for(let x=-1;x<w/s/1.9;x++){const X=(x+(y%2?.5:0))*s*1.9,Y=y*s;c.beginPath();c.moveTo(X,Y);c.lineTo(X+s*.95,Y+s);c.lineTo(X+s*1.9,Y);c.stroke()}
    }else for(let y=14;y<h;y+=26){c.fillStyle='#2c2e31';c.fillRect(0,y,w,7)}
  })
  const m=new T.MeshStandardMaterial({name:'Car malla',color:0xffffff,map:map||null,roughness:.45,metalness:name==='universal'?.5:0,side:T.DoubleSide})
  const o=surface(groups.carroceria,m,24,2,(a,b)=>{const x=(a-.5)*.80;return wall(abs(x),.852+.296*b,x<0?1:-1,-.022)})
  o.name='malla'
}
// The enamel of the Dodge shield: red, parted by a bright cross.
function crest300(groups){
  const p=wall(0,1.26,1,.030),red=new T.MeshStandardMaterial({name:'Car esmalte',color:0xb3161c,roughness:.3})
  for(const s of [-1,1])for(const [low,high,a,b] of [[1.264,1.293,.070,.070],[1.227,1.256,.052,.066]]){
    const g=new T.Shape([[.004,low],[a,low],[b,high],[.004,high]].map(([x,y])=>new T.Vector2(x*s,y-1.26))),o=mesh(groups.carroceria,new T.ShapeGeometry(g),red,...p,0,PI)
    o.name='escudo esmalte'
  }
}
// The enamel inside the ring on the nose, one half over the other.
function enamel(groups,name){
  if(name==='porcelana'){pony(groups.carroceria,wall(0,1.027,1,.012));return}
  if(isDodge(name)){mesh300(groups,name);if(name!=='pajaro')crest300(groups);return}
  const p=wall(0,1.315,1,.020),[top,low]=[0x2f7a4a,0xd8a942]
  for(const [from,tone] of [[0,top],[PI,low]]){
    const o=mesh(groups.carroceria,new T.CircleGeometry(.057,24,from,PI),new T.MeshStandardMaterial({name:'Car esmalte',color:tone,roughness:.35}),...p,0,PI)
    o.name='escudo esmalte'
  }
}
function paint(groups,entry,spec){
  enamel(groups,liveryOf(entry))
  const name=liveryOf(entry),maps=sized(1)?[0,1].map(side=>sheet(side,sides[name])):[null,null]
  for(const m of maps)if(m)m.anisotropy=8
  for(const o of [...groups.carroceria.children]){
    if(o.material.name==='Car pintura'){
      const whole=o.geometry,[left,right]=wrap(whole),skin=o.material
      skin.color.set(maps[0]?0xffffff:entry.colour)
      skin.map=maps[0]
      const other=skin.clone()
      other.map=maps[1]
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
    }else if(o.material.name==='Car techo'){
      const {position:p}=o.geometry.attributes,uv=new Float32Array(p.count*2)
      for(let i=0;i<p.count;i++)uv.set([(p.getX(i)+1.1)/2.2,1-(p.getZ(i)+2.9)/7.2],i*2)
      o.geometry.setAttribute('uv',new T.BufferAttribute(uv,2))
      o.material.map=sized(1)&&canvasMap(512,1024,(c,w,h)=>{c.scale(w/2.2,h/7.2);c.translate(1.1,2.9);roofs[name](c)})
      if(!o.material.map)o.material.color.set(name==='porcelana'?PEARL:sheeted(name)?0xa3a59d:RED)
      // The sheet shows its own lining at the edges of the ceiling.
      const under=new T.Mesh(o.geometry,new T.MeshStandardMaterial({name:'Car lining',color:spec.lining,roughness:.9,side:T.BackSide}))
      under.name='interior lining'
      o.material.side=T.FrontSide
      groups.carroceria.add(under)
    }
  }
}

/** Vinyl lettering on the glass, laid on the curve of the wall. */
function sticker(groups,name,s,u,y,wide,tall,colour,off=.004){
  const {path,wide:long}=lettering[name],map=sized(1)&&canvasMap(1024,Math.round(1024*tall/wide),(c,w,h)=>{
    c.fillStyle='#000';c.fillRect(0,0,w,h);c.fillStyle=c.strokeStyle='#fff'
    const k=min(w*.92/long,h/1000);c.translate((w-long*k)/2,h*.74);c.scale(k,k)
    const p=new Path2D(path);c.lineWidth=14;c.fill(p);c.stroke(p)
  })
  if(map)map.colorSpace=T.NoColorSpace
  const m=new T.MeshStandardMaterial({name:'Glass lettering',color:colour,alphaMap:map||null,transparent:true,depthWrite:false,side:T.DoubleSide,roughness:.5})
  // Seen from outside the letters run from the left: on the door side that is
  // towards the tail in front, and towards the nose behind.
  const o=surface(groups.carroceria,m,16,2,(a,b)=>wall(u+(s>0?.5-a:a-.5)*wide,y+(b-.5)*tall,s,off-.012))
  o.name='letrero'
  o.renderOrder=1
}

// ---- the route boards, after the stencilled ones of Bogotá: heavy letters that
// fill the plate from side to side, each line in its own colour. A row is
// [height, ...cells]; a cell is [text, ink, letter, ground] or a stack of rows.
const K='#14151a',G='#16a34a',R='#e0201b',B='#1f4fc4',O='#ff7a14',W='#fbf8ee',Y='#ffd60a',P='#ff3d8b',C='#35c6f0',L='#a4e034'
const boards={
  universo:{main:{ground:K,number:['2304',Y],rows:[
      [1.2,['CHAPINERO',Y]],[.8,['JAVERIANA',W,'block']],
      [1.55,['K.7',L],[[1,['CALLE 92',P]],[.8,['PQUE NACIONAL',W,'block']]]],
      [1,['MONSERRATE',O,'slab']],[1.1,['CIRCUNVALAR',K,,Y]],
      [.9,['EGIPTO',L],['CLL 26',C]],[.8,['CANDELARIA',R]]]},
    small:{ground:'#0f8a3c',rows:[[1,['LA CALERA',Y]],[1,['CHOACHI',W]]]},top:{ground:Y,rows:[[1,['GUADALUPE',R]],[1,['USAQUEN',K]]]}},
  connalmicros:{main:{ground:Y,number:['33',R],rows:[
      [1.25,['GERMANIA',R]],[.8,['LAS AGUAS',K,'block']],
      [1.55,[[1,['LOURDES',G]],[.9,['AV.19',B,'block']]],['K.7',R]],
      [1.05,['MONSERRATE',Y,'slab',R]],[1.05,['CIRCUNVALAR',K]],
      [.75,['LA PERSEVERANCIA',B,'block']],[.95,['EL CHORRO','#0f8a3c'],['USME',R]]]},
    small:{ground:K,rows:[[1,['CHOACHI',Y]],[1,['EL VERJON',L]]]},top:{ground:'#0f8a3c',rows:[[1,['PATIOS',W]],[1,['LA CALERA',Y]]]}}
}
// The other Dodges carry the same boards, with the number of each bus.
boards.universal={...boards.connalmicros,main:{...boards.connalmicros.main,number:['318',R]}}
boards.pajaro={...boards.universo,main:{...boards.universo.main,number:['300',Y]}}
// A word stretched to fill its box, as the cutters of these boards do.
function stretched(c,text,x,y,w,h,ink,letter='stencil'){
  const set=stencils[letter],gap=letter==='block'?26:12
  let long=-gap
  for(const ch of text)long+=ch===' '?230:set[ch][0]+gap
  const k=h/set.cap,wide=min(w/long,k*1.45),left=x+(w-long*wide)/2
  c.save();c.translate(left,y+h);c.scale(wide,k);c.fillStyle=ink
  for(const ch of text){
    if(ch===' '){c.translate(230,0);continue}
    c.fill(new Path2D(set[ch][1]));c.translate(set[ch][0]+gap,0)
  }
  c.restore()
}
const stacked=cell=>Array.isArray(cell[0])
function lines(c,rows,x,y,w,h){
  const all=rows.reduce((a,[tall])=>a+tall,0),size=cell=>stacked(cell)?Math.max(...cell.map(r=>r.slice(1).reduce((a,q)=>a+size(q),0)))*.62:cell[0].length+.6
  for(const [part,...cells] of rows){
    const tall=h*part/all,sum=cells.reduce((a,q)=>a+size(q),0)
    let left=x
    for(const cell of cells){
      const wide=w*size(cell)/sum
      if(stacked(cell))lines(c,cell,left,y,wide,tall)
      else{
        const [text,ink,letter,ground]=cell
        if(ground){c.fillStyle=ground;c.fillRect(left,y+tall*.02,wide,tall*.96)}
        stretched(c,text,left+wide*.022,y+tall*.09,wide*.956,tall*.82,ink,letter)
      }
      left+=wide
    }
    y+=tall
  }
}
function board(parent,wide,tall,arch,draw,at,tilt,turn=0){
  const o=group(parent,...at,tilt,turn,0),s=new T.Shape(),x=wide/2,r=.012
  s.moveTo(-x+r,0);s.lineTo(x-r,0);s.quadraticCurveTo(x,0,x,r);s.lineTo(x,tall-r);s.quadraticCurveTo(x,tall,x-r,tall)
  if(arch){s.lineTo(arch,tall);s.absellipse(0,tall,arch,.062,0,PI,false,0);s.lineTo(-arch,tall)}
  s.lineTo(-x+r,tall);s.quadraticCurveTo(-x,tall,-x,tall-r);s.lineTo(-x,r);s.quadraticCurveTo(-x,0,-x+r,0)
  const high=tall+(arch?.062:0),map=sized(1)&&canvasMap(768,Math.round(768*high/wide),draw)
  if(map)map.anisotropy=8
  const m=new T.MeshStandardMaterial({name:'Route board',color:0xffffff,map:map||null,roughness:.55,emissive:0xffffff,emissiveMap:map||null,emissiveIntensity:.12})
  // Painted on both faces, so the driver and the street read it alike.
  for(const face of [1,-1]){
    const g=new T.ShapeGeometry(s,14),p=g.attributes.position,uv=g.attributes.uv
    for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/wide+.5,p.getY(i)/high)
    const part=mesh(o,g,m,0,0,face*.002,0,face>0?0:PI)
    part.name='tabla'
    part.castShadow=true
  }
  return o
}
function signs(groups,entry){
  if(liveryOf(entry)==='porcelana'){
    // No route: only her name, in violet neon on a black plate.
    const o=group(groups.interior),{path,wide}=lettering.porcelana
    o.name='tablas'
    board(o,.44,.22,0,(c,w,h)=>{
      c.fillStyle='#0b0b12';c.fillRect(0,0,w,h);c.strokeStyle='#dfe2ff';c.lineWidth=h*.022;c.strokeRect(h*.06,h*.06,w-h*.12,h-h*.12)
      const k=w*.84/wide,p=new Path2D(path)
      c.translate(w*.09,h*.66);c.scale(k,k);c.lineJoin='round';c.strokeStyle='#5a48ff';c.lineWidth=95;c.stroke(p);c.fillStyle='#f3f1ff';c.fill(p)
    },[.40,1.595,-2.585],.10,-.06)
    return
  }
  const {main,small,top}=boards[liveryOf(entry)],o=group(groups.interior)
  o.name='tablas'
  // They stand on the dash and lean back with the screen.
  const face=({ground,number,rows})=>(c,w,h)=>{
    const cap=number?h*.062/.467:0
    c.fillStyle=ground;c.fillRect(0,0,w,h)
    if(number)stretched(c,number[0],w*.33,cap*.22,w*.34,cap*.98,number[1])
    lines(c,rows,w*.025,cap*1.32+h*.012,w*.95,h*.976-cap*1.32)
  }
  board(o,.40,.405,.105,face(main),[.40,1.595,-2.585],.10,-.06)
  board(o,.27,.14,0,face(small),[.765,1.595,-2.52],.10,-.34)
  board(o,.27,.14,0,face(top),[.765,1.765,-2.505],.10,-.34)
}

// ---- clocks of the square body: four small gauges and two large dials.
export function busetaDials({width,height,top,sweep}){
  const px=1536/width
  return canvasMap(1536,Math.round(height*px),(c,w,h)=>{
    const X=x=>w/2+x*px,Y=y=>h/2-y*px,ink='#f0eee4'
    c.fillStyle='#0a0a0b';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    const face=(x,y,r)=>{
      c.save();c.translate(X(x),Y(y));const R=r*px
      c.fillStyle='#131416';c.beginPath();c.arc(0,0,R*1.07,0,7);c.fill()
      c.strokeStyle='#8d9195';c.lineWidth=R*.028;c.stroke()
      return R
    }
    const tick=(R,a,wide,long)=>{c.save();c.rotate(a);c.fillStyle=ink;c.fillRect(-R*wide/2,-R*.97,R*wide,R*long);c.restore()}
    let R=face(.045,-.002,.058)
    const angle=t=>sweep*(2*t-1)*PI
    for(let v=0;v<=top;v+=10){
      const big=v%20===0
      tick(R,angle(v/top),big?.045:.024,big?.17:.10)
      if(big){c.fillStyle=ink;c.font=`bold ${R*.20}px Arial, sans-serif`;c.fillText(v,sin(angle(v/top))*R*.66,-cos(angle(v/top))*R*.66)}
    }
    c.fillStyle='#b9bab6';c.font=`bold ${R*.13}px Arial, sans-serif`;c.fillText('km/h',0,-R*.27)
    c.fillStyle='#030303';c.fillRect(-R*.32,R*.36,R*.64,R*.19);c.fillStyle=ink;c.font=`bold ${R*.16}px Arial, sans-serif`;c.fillText('738 214',0,R*.46)
    c.restore()
    const gauge=(x,y,r,name,low,high,at)=>{
      const R=face(x,y,r),turn=t=>(-.30+.60*t)*PI
      for(let i=0;i<5;i++)tick(R,turn(i/4),i%2?.04:.075,i%2?.13:.22)
      c.fillStyle=ink;c.font=`bold ${R*.27}px Arial, sans-serif`;c.fillText(low,-R*.60,-R*.02);c.fillText(high,R*.60,-R*.02)
      c.fillStyle='#b9bab6';c.font=`bold ${R*.22}px Arial, sans-serif`;c.fillText(name,0,R*.55)
      c.rotate(turn(at));c.fillStyle='#f0502c';c.fillRect(-R*.03,-R*.84,R*.06,R*.95);c.fillStyle='#050505';c.beginPath();c.arc(0,0,R*.15,0,7);c.fill()
      c.restore()
    }
    gauge(.182,-.002,.058,'FUEL','E','F',.72)
    gauge(-.215,.034,.029,'VOLT','8','18',.55);gauge(-.138,.034,.029,'OIL','0','60',.6)
    gauge(-.215,-.036,.029,'TEMP','C','H',.45);gauge(-.138,-.036,.029,'AIR','0','120',.8)
    ;['#7d1c14','#7a4a10','#1b5a2c','#1c3f77','#1b5a2c'].forEach((tone,i)=>{c.fillStyle=tone;c.fillRect(X(-.062),Y(.040-.018*i),.011*px,.0065*px)})
  })
}

// ---- cabin
export function dash(o,m){
  // Black padded top over a pale metal lower half, as in the truck.
  beam(o,m.dash,[[-2.655,1.44],[-2.65,1.575,.02],[-2.44,1.600,.05],[-2.33,1.585,.03],[-2.318,1.52,.03],[-2.335,1.40,.03],[-2.38,1.375]],-.17,.985,{tuck:[-2.36,-3.0]})
  beam(o,m.dash,[[-2.655,1.44],[-2.65,1.575,.02],[-2.44,1.655,.05],[-2.322,1.664,.018],[-2.318,1.646,.01],[-2.385,1.640,.01],[-2.415,1.40]],-.985,-.17,{tuck:[-2.36,-3.0]})
  beam(o,m.lower,[[-2.39,1.41],[-2.325,1.40,.02],[-2.300,1.345,.05],[-2.330,1.25,.05],[-2.42,1.19]],-.945,.945)
  // The flat bezel with its bright edge: clocks, then a stack at the right.
  const b=group(o,-.5,1.550,-2.345,-.30)
  block(b,m.black,.60,.018,.05,.022,.083,.010,.004);block(b,m.black,.60,.018,.05,.022,-.083,.010,.004)
  block(b,m.black,.018,.17,.05,-.279,0,.010,.004)
  for(const [w,h,x,y] of [[.612,.0045,.022,.0925],[.612,.0045,.022,-.0925],[.0045,.188,-.286,0],[.0045,.188,.328,0]])block(b,m.metal,w,h,.006,x,y,.036,.001)
  const stack=group(o,-.200,1.550,-2.335,-.30)
  block(stack,m.black,.070,.185,.02,0,0,-.004,.004)
  for(let i=0;i<4;i++)block(stack,m.rubber,.056,.005,.012,0,.074-i*.011,.008,.001)
  block(stack,m.face,.056,.044,.004,0,.008,.007,.002)
  for(let i=0;i<3;i++)block(stack,m.metal,.010,.016,.010,-.018+.018*i,-.002+.006*i,.012,.002)
  for(const y of [-.040,-.070])knob(stack,m.rubber,m.metal,0,y,.006,.0115,.016)
  // Before the passenger: vent, radio of the driver and the glove box.
  const right=group(o,.40,1.475,-2.312,-.06)
  block(right,m.metal,.225,.082,.010,-.25,.045,0,.012);block(right,m.black,.200,.058,.006,-.25,.045,.005,.006)
  for(let i=0;i<4;i++)block(right,m.rubber,.194,.004,.012,-.25,.025+i*.0135,.009,.001,.4)
  radio(o,m,.15,1.415,-2.302,-.05,'#e6c67a')
  block(right,m.dash,.40,.100,.012,.20,-.005,.004,.008);block(right,m.metal,.11,.020,.010,.20,.026,.013,.004)
  ventSlats(o,m.metal,m.black,-.885,1.545,-2.338,.075,.05,-.2,4)
  // Four switches of the lamps, added one by one over the years.
  for(let i=0;i<4;i++){block(o,m.black,.022,.034,.012,-.03+.032*i,1.335,-2.292,.003,.1);block(o,i%2?m.red:m.amber,.010,.006,.003,-.03+.032*i,1.345,-2.285,.001,.1)}
  // Bulkhead and side walls under the dash.
  block(o,m.wall,1.62,.66,.02,0,1.19,-2.64,.004)
  for(const s of [-1,1])block(o,m.wall,.02,.66,.34,s*.90,1.19,-2.45,.004,0,-s*.42)
}
/** The switch of the exhaust brake: a chrome toggle with a red lamp over it. */
function chokeSwitch(parent,m){
  const o=group(parent,-.118,1.547,-2.317,-.18)
  o.name='ahogo'
  o.scale.setScalar(1.35)
  block(o,m.metal,.026,.050,.006,0,.004,0,.003);block(o,m.black,.021,.045,.006,0,.004,.002,.003)
  const lamp=mesh(o,new T.SphereGeometry(.0052,16,10),new T.MeshStandardMaterial({name:'Car testigo ahogo',color:0x7a1009,emissive:0xff2a12,emissiveIntensity:0,roughness:.3}),0,.018,.005)
  lamp.name='ahogo lamp'
  const toggle=group(o,0,-.004,.004)
  toggle.name='ahogo toggle'
  mesh(toggle,new T.CylinderGeometry(.0034,.0024,.022,14).translate(0,.011,0),m.chrome,0,0,0,PI/2)
}
/** Dash of the Dodge Dart, widened to the bus: its four black pods round the
 * clock under a padded brow, with the vent and the glove box on the right. */
function dartDash(o,m){
  beam(o,m.dash,[[-2.655,1.44],[-2.65,1.575,.02],[-2.44,1.600,.05],[-2.33,1.585,.03],[-2.318,1.52,.03],[-2.335,1.40,.03],[-2.38,1.375]],-.13,.985,{tuck:[-2.36,-3.0]})
  beam(o,m.dash,[[-2.655,1.44],[-2.65,1.60,.02],[-2.44,1.690,.05],[-2.286,1.696,.018],[-2.280,1.676,.01],[-2.352,1.668,.01],[-2.385,1.41]],-.985,-.12,{tuck:[-2.36,-3.0]})
  beam(o,m.lower,[[-2.39,1.42],[-2.325,1.40,.02],[-2.300,1.345,.05],[-2.330,1.25,.05],[-2.42,1.19]],-.945,.945)
  // The half with the heater and the radio turns towards the driver.
  block(o,m.black,.262,.258,.07,-.252,1.552,-2.357,.008,.09,-.17)
  block(o,m.black,.215,.10,.03,-.49,1.585,-2.368,.006,-.12)
  block(o,m.black,.205,.225,.02,-.713,1.552,-2.366,.006,-.09,.02)
  const carry=group(o,-.113,.7215,-1.682)
  carry.name='interior pods'
  pods(carry,m.chrome)
  for(const [x,y] of [[-.315,1.502],[-.285,1.502]])knob(o,m.rubber,m.metal,x,y,-2.303,.0095,.018)
  const right=group(o,.40,1.475,-2.312,-.06)
  block(right,m.black,.085,.115,.010,-.40,.020,.002,.012)
  block(right,m.dash,.52,.108,.014,-.01,.012,.004,.010)
  for(const [w,h,x,y] of [[.51,.0035,-.01,.063],[.51,.0035,-.01,-.039]])block(right,m.metal,w,h,.004,x,y,.012,.001)
  mesh(right,new T.CylinderGeometry(.015,.015,.010,28),m.chrome,-.01,.030,.014,PI/2)
  ventSlats(o,m.metal,m.black,-.885,1.545,-2.338,.075,.05,-.2,4)
  for(let i=0;i<4;i++){block(o,m.black,.022,.034,.012,.02+.032*i,1.335,-2.292,.003,.1);block(o,i%2?m.red:m.amber,.010,.006,.003,.02+.032*i,1.345,-2.285,.001,.1)}
  block(o,m.wall,1.62,.66,.02,0,1.19,-2.64,.004)
  for(const s of [-1,1])block(o,m.wall,.02,.66,.34,s*.90,1.19,-2.45,.004,0,-s*.42)
}
function driversPlace(o,m,skin){
  const floor=.86
  block(o,m.floor,1.98,.03,1.62,0,floor-.015,-1.86,.004)
  pedals(o,m,-.5,1.02,-2.32)
  tube(o,m.black,.030,[[-.5,1.55,-2.19],[-.5,1.38,-2.33],[-.5,.92,-2.45]],8,14)
  for(const [x,y] of [[-.64,1.575],[-.375,1.57]])tube(o,m.black,.0055,[[-.5,1.56,-2.20],[x,y,-2.17]],1,8)
  // Engine cover between the driver and the door, quilted in vinyl.
  const hump=group(o,.13,floor,-2.06)
  pad(hump,skin.vinyl,[.50,.30,.80],{r:.06,crown:.012,channels:3,cross:4},0,.15,0)
  for(const s of [-1,1])block(hump,m.metal,.010,.022,.72,s*.253,.03,0,.003)
  // The seat stands on a box over the wheel.
  block(o,m.wall,.46,.17,.46,-.52,floor+.085,-1.58,.02)
  pad(o,skin.vinyl,[.52,.13,.50],{r:.05,bolster:.018,channels:5},-.5,1.09,-1.60,.05)
  const back=group(o,-.5,1.14,-1.335,.13)
  pad(back,skin.vinyl,[.52,.12,.66],{r:.05,bolster:.022,channels:5},0,.33,0,-PI/2)
  block(back,skin.cover,.40,.17,.150,0,.60,.004,.05)
  // Chrome rail behind the driver, with a panel.
  for(const x of [-.96,-.24])tube(o,m.chrome,.016,[[x,floor,-1.10],[x,2.32,-1.10]],1,12)
  tube(o,m.chrome,.014,[[-.96,1.72,-1.10],[-.24,1.72,-1.10]],1,10)
  block(o,skin.vinyl,.70,.66,.018,-.60,1.33,-1.10,.006)
  gaiter(o,m,-.15,floor+.002,-1.53,.085,.075)
  block(o,m.metal,.24,.008,.24,-.15,floor+.002,-1.53,.003)
}
/** The long lever: a copper tube with a bend and a worn black grip. */
export function lever(groups,m,{knob:[kx,ky,kz],stick:[x,y,z]}){
  const o=groups.palanca=group(groups.interior,x,y,z),at=[kx-x,ky-y,kz-z],grip=t=>at.map((v,i)=>v*t+(i===2?.035*sin(t*PI):0))
  o.name='palanca'
  const parts=group(o)
  tube(parts,m.copper,.0125,[[0,-.03,0],grip(.3),grip(.6),grip(.84)],18,14)
  tube(parts,m.black,.0165,[grip(.74),grip(.85),grip(.94)],8,14)
  mesh(parts,new T.SphereGeometry(.029,24,16),m.black,...at).scale.set(1,1.12,1)
  mesh(parts,new T.CylinderGeometry(.012,.012,.003,20),m.ivory,at[0],at[1]+.031,at[2])
  batch(parts)
}
// The turnstile that counted every fare, on its painted foot.
function turnstile(parent,m,x,y,z){
  const o=group(parent,x,y,z)
  o.name='registradora'
  mesh(o,new T.CylinderGeometry(.055,.115,.46,4,1),m.teal,0,.23,0,0,PI/4)
  block(o,m.teal,.24,.025,.24,0,.0125,0,.006);block(o,m.metal,.27,.010,.27,0,.004,0,.003)
  mesh(o,new T.CylinderGeometry(.026,.026,.50,20),m.teal,0,.71,0)
  for(const h of [.50,.93])mesh(o,new T.CylinderGeometry(.045,.045,.055,24),m.chrome,0,h,0)
  block(o,m.black,.10,.045,.03,0,.445,.075,.005)
  for(let i=0;i<4;i++){
    const a=i*PI/2+.5,p=(r,h)=>[cos(a)*r,h,sin(a)*r]
    tube(o,m.chrome,.0145,[p(.03,.50),p(.20,.485),p(.32,.54),p(.345,.715),p(.32,.89),p(.20,.945),p(.03,.93)],34,10)
  }
}
function bench(o,skin,m,x,z,seats,floor){
  const wide=.41
  for(let i=0;i<seats;i++){
    const at=x+(i-(seats-1)/2)*wide
    block(o,skin.vinyl,wide-.012,.12,.42,at,floor+.42,z,.03,.05)
    const back=group(o,at,floor+.44,z+.20,.16)
    block(back,skin.vinyl,wide-.012,.62,.085,0,.32,0,.03)
    // White cover over the top, as the passengers behind see it too.
    block(back,skin.cover,wide*.56,.225,.104,0,.525,0,.03)
    tube(back,m.black,.010,[[-wide/2+.012,.06,.048],[-wide/2+.012,.60,.048],[wide/2-.012,.60,.048],[wide/2-.012,.06,.048]],24,6)
  }
  const w=seats*wide
  for(const s of [-1,1])tube(o,m.chrome,.012,[[x+s*(w/2-.05),floor,z],[x+s*(w/2-.05),floor+.37,z]],1,8)
  if(seats<3)tube(o,m.chrome,.012,[[x-w/2+.04,floor+1.04,z+.33],[x+w/2-.04,floor+1.04,z+.33]],1,8)
}
function saloon(o,m,skin,raised){
  const floor=.87
  block(o,m.floor,1.98,.03,5.16,0,floor-.015,1.52,.004)
  // Diamond plate at the entrance and a runner along the aisle.
  surface(o,m.plate,1,1,(u,v)=>[-.20+1.15*u,floor+.004,-.40-1.0*v]).name='interior plate'
  block(o,m.runner,.31,.008,4.05,0,floor+.004,1.68,.002)
  // Steps down to the door.
  block(o,m.wall,.44,.02,.74,.80,.66,-.87,.004)
  for(let i=0;i<5;i++){
    bench(o,skin,m,-.575,-.62+i*.80,2,floor)
    if(i)bench(o,skin,m,.575,-.62+i*.80,2,floor)
  }
  bench(o,skin,m,0,3.52,4,floor)
  // Hand rails under the ceiling, their posts, and the panel by the door.
  const high=raised?2.40:2.42,low=raised?2.27:2.42
  for(const s of [-1,1]){
    tube(o,m.chrome,.0145,[[s*.24,low,-1.10],[s*.24,low,-.55],[s*.24,high,0],[s*.24,high,3.4]],28,10)
    for(const z of [.80,2.40])tube(o,m.chrome,.0145,[[s*.24,floor,z],[s*.24,high,z]],1,10)
  }
  tube(o,m.chrome,.0145,[[.30,floor,-.42],[.30,low+.03,-.42]],1,10)
  tube(o,m.chrome,.0145,[[.30,1.62,-.42],[.94,1.62,-.42]],1,10)
  block(o,skin.vinyl,.62,.60,.018,.63,1.28,-.42,.006)
  for(const z of [-.9,.9,2.6])for(const s of [-1,1]){
    block(o,m.metal,.15,.018,.085,s*.50,(z<0&&raised?2.415:raised?2.585:2.565),z,.006)
    block(o,m.lamp,.125,.022,.062,s*.50,(z<0&&raised?2.408:raised?2.578:2.558),z,.008)
  }
}
const seats={universo:{vinyl:0x4a2b20,cover:0xb9a78c},connalmicros:{vinyl:0x1d4a3a,cover:0xd8d4cb},universal:{vinyl:0xa8161c,cover:0xe9e5dc},pajaro:{vinyl:0xa8161c,cover:0xe9e5dc},porcelana:{vinyl:0x1b2446,cover:0xe6e4de}}
function plateMap(){
  if(!sized(1))return null
  const map=canvasMap(256,256,(c,w)=>{
    c.fillStyle='#8f8e89';c.fillRect(0,0,w,w);c.fillStyle='#c4c3bd'
    const n=8,s=w/n
    for(let i=0;i<n;i++)for(let k=0;k<n;k++){c.save();c.translate((i+.5)*s,(k+.5)*s);c.rotate((i+k)%2?PI/4:-PI/4);c.beginPath();c.ellipse(0,0,s*.40,s*.11,0,0,7);c.fill();c.restore()}
  })
  map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(4,4)
  return map
}
export function busetaCabin(groups,make,entry,spec){
  const name=liveryOf(entry),dodge=isDodge(name),red=sheeted(name)
  paint(groups,entry,spec)
  if(name==='porcelana')for(const o of groups.llanta.children)if(o.material.name==='Car rin')Object.assign(o.material,{roughness:.07,metalness:.96})
  const m=finishes({...common(),dash:{color:red?0x5e1015:0x17181a,roughness:.72},lower:{color:red?0x8c151b:0xc9c0a4,roughness:.55},wall:{color:0x24282a,roughness:.9},floor:{color:0x33302b,roughness:.95},
    runner:{color:red?0x6d1218:name==='universo'?0x5b4630:name==='porcelana'?0x1d2747:0xb8691b,roughness:.8},plate:{color:0xffffff,map:plateMap(),roughness:.45,metalness:.45},chrome:{color:0xd5d8da,roughness:.16,metalness:.92},
    teal:{color:0x1d7a86,roughness:.4},copper:{color:0xb5713c,roughness:.32,metalness:.65},ivory:{color:0xe6dfc8,roughness:.5},face:{color:0x2b2c2e,roughness:.4},
    amber:{color:0xff9a1c,emissive:0xff7a00,emissiveIntensity:.7},red:{color:0xd2251c,emissive:0xc01208,emissiveIntensity:.4},lamp:{color:0xffc46a,emissive:0xff9a30,emissiveIntensity:.55}})
  const skin=finishes({vinyl:{color:seats[name].vinyl,roughness:.42},cover:{color:seats[name].cover,roughness:.6}})
  // Nobody pays a fare in the private one.
  const fares=name!=='porcelana'
  const o=group(groups.interior)
  if(dodge){
    dartDash(o,m)
    // Trim on the inside of the wall, behind the bright sheet of the band.
    const trim=new T.MeshStandardMaterial({name:'Car lining',color:spec.lining,roughness:.9,side:T.DoubleSide})
    if(red)for(const [s,a,b] of [[-1,-.50,5.66],[1,-.50,.50],[1,1.42,5.66]])surface(o,trim,40,1,(u,v)=>wall(us(a+(b-a)*u),1.08+.425*v,s,-.016))
  }
  else{
    dash(o,m)
    // Behind the side markers the wall is open.
    if(!fares){
      const trim=new T.MeshStandardMaterial({name:'Car lining',color:spec.lining,roughness:.9,side:T.DoubleSide})
      for(const s of [-1,1])surface(o,trim,4,1,(u,v)=>wall(us(-.50+.09*u),.94+.17*v,s,-.012))
    }
  }
  driversPlace(o,m,skin)
  if(fares)turnstile(o,m,.20,.87,-1.02)
  saloon(o,m,skin,name==='universo')
  batch(o)
  for(const part of o.children){
    part.name='interior '+part.material.name
    part.castShadow=part.receiveShadow=true
  }
  if(name==='porcelana')chokeSwitch(groups.interior,m)
  lever(groups,m,spec)
  signs(groups,entry)
  if(name==='universo')sticker(groups,'promotora',1,.52,2.215,.60,.155,0xe3c891)
  else if(dodge){
    sticker(groups,'servicioAlto',-1,END-.50,2.175,.72,.175,0xf3c9d4)
    sticker(groups,'ejecutivo',1,END-.50,2.175,.72,.175,0xf3c9d4)
  }
  charms(groups.interior,wall,{dodge,fares})
  if(fares)valance(groups.interior,wall,END,dodge?2.315:2.345)
  if(name==='universo'||name==='pajaro')rascalSticker(groups.carroceria,wall,END-.70,dodge?1.72:1.82)
}

/** Beacon and marker lamps, for the outside only. */
export function busetaEquip(shell,entry){
  const name=liveryOf(entry),top={universo:2.52,pajaro:2.66,porcelana:2.668}[name],spin=top?beacons(shell,[0,top,name==='porcelana'?-1.22:-1.96],[0],false):null,lamps=new Set()
  const glow=name==='porcelana'&&neon(shell),smoke=name==='porcelana'&&dieselSmoke(shell,[-.545,2.70,4.20],3500)
  shell.traverse(o=>{if(o.material?.name==='Car direccional')lamps.add(o.material)})
  return (view,lit)=>{
    glow&&glow(min(1,lit))
    smoke&&smoke(view)
    spin?.(view.rainClock??performance.now()/1000,min(1,lit))
    for(const m of lamps)m.emissiveIntensity=.12+1.5*min(1,lit)
  }
}
/** Twin tyres behind. The outer rim there is dished, not domed. */
export function busetaTwin(rolling,wheel){
  const tone=hex=>wheel.children.find(o=>o.material.name==='Car rin'&&o.material.color.getHex()===hex)?.material
  const inner=wheel.clone()
  inner.position.x-=.235
  rolling.add(inner)
  const steel=tone(0xced0d3)??wheel.children.find(o=>o.material.name==='Car rin')?.material,green=tone(0x0e4a3a),lip=tone(0xe8dec8)
  for(const o of [...rolling.children])if(o.material?.name==='Car rin')o.visible=false
  const lathe=(points,material,n=48)=>{
    const g=new T.LatheGeometry(points.map(([r,x])=>new T.Vector2(r,x)),n).rotateZ(-PI/2),o=mesh(rolling,g,material)
    o.castShadow=o.receiveShadow=true
  }
  if(!steel)return
  const skin=dished??=Object.assign(steel.clone(),{side:T.DoubleSide}),dark=hole??=new T.MeshStandardMaterial({name:'Car rin',color:0x101011,roughness:.7})
  lathe([[.205,-.09],[.196,-.05],[.192,.05],[.206,.092],[.219,.098],[.223,.092]],lip??skin)
  lathe([[.194,.030],[.185,-.012],[.165,-.034],[.105,-.040],[.092,-.028],[.086,.030],[.070,.046],[0,.050]],green??skin)
  // Five polished spokes on the green disc of the first Dodge.
  if(green)for(let i=0;i<5;i++){const a=i*2*PI/5;mesh(rolling,new T.BoxGeometry(.022,.10,.040),skin,-.030,cos(a)*.138,sin(a)*.138,a)}
  for(let i=0;i<8;i++){
    const a=i*PI/4
    mesh(rolling,new T.CircleGeometry(.018,16),dark,-.0345,cos(a)*.142,sin(a)*.142,0,PI/2)
    mesh(rolling,new T.CylinderGeometry(.009,.010,.026,8),skin,-.026,cos(a+PI/8)*.113,sin(a+PI/8)*.113,0,0,PI/2)
  }
}
let dished=null,hole=null
